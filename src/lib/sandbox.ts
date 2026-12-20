import { ConsoleEntry, ExecutionResult, ProjectFiles, TestCase, TestResult } from '../types';

/**
 * Generates the isolated iframe srcdoc runner script.
 * Runs inside `<iframe sandbox="allow-scripts">` — NO allow-same-origin,
 * so student code cannot access host cookies, host localStorage, parent DOM,
 * or any privileged application state.
 */
function buildRunnerHtml(nonce: string, code: string, tests: TestCase[], isAsync: boolean): string {
  const payload = JSON.stringify({ nonce, code, tests, isAsync }).replace(/<\/script/gi, '<\\/script');

  return `<!doctype html>
<html>
<head><meta charset="utf-8" /></head>
<body>
<script>
(function() {
  var payload = ${payload};
  var nonce = payload.nonce;
  var logs = [];
  var rawLogs = [];
  var startTime = performance.now();

  function formatVal(v) {
    if (v === undefined) return 'undefined';
    if (v === null) return 'null';
    if (typeof v === 'string') return v;
    if (typeof v === 'function') return '[Function: ' + (v.name || 'anonymous') + ']';
    if (v instanceof Error) return v.name + ': ' + v.message;
    try {
      return JSON.stringify(v);
    } catch (e) {
      return String(v);
    }
  }

  function pushLog(type, args) {
    var list = Array.prototype.slice.call(args);
    rawLogs.push(list);
    logs.push({ type: type, text: list.map(formatVal).join(' ') });
  }

  var safeConsole = {
    log: function() { pushLog('log', arguments); },
    info: function() { pushLog('info', arguments); },
    warn: function() { pushLog('warn', arguments); },
    error: function() { pushLog('error', arguments); },
    table: function(data) { pushLog('log', [data]); }
  };

  // Sandboxed in-memory localStorage mock (isolated per execution)
  var memStore = Object.create(null);
  var sandboxStorage = {
    getItem: function(k) { return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null; },
    setItem: function(k, v) { memStore[String(k)] = String(v); },
    removeItem: function(k) { delete memStore[String(k)]; },
    clear: function() { memStore = Object.create(null); },
    key: function(i) { return Object.keys(memStore)[i] || null; },
    get length() { return Object.keys(memStore).length; }
  };

  // Deterministic mocked fetch endpoints for Fetch/JSON lessons (no external network access)
  var mockEndpoints = {
    '/api/student': { id: 101, name: 'Aarav Patel', track: 'JavaScript', xp: 450 },
    '/api/students': [
      { id: 1, name: 'Riya', score: 92 },
      { id: 2, name: 'Kabir', score: 84 },
      { id: 3, name: 'Meera', score: 96 }
    ],
    '/api/courses': [
      { code: 'JS101', title: 'Foundations', credits: 3 },
      { code: 'JS201', title: 'Logic & DOM', credits: 4 },
      { code: 'JS301', title: 'Async Web', credits: 4 }
    ],
    '/api/weather': { city: 'Mumbai', tempC: 29, condition: 'Clear' },
    '/api/tasks': [
      { id: 1, title: 'Read docs', done: true },
      { id: 2, title: 'Build app', done: false }
    ]
  };

  function sandboxFetch(url, options) {
    return new Promise(function(resolve, reject) {
      setTimeout(function() {
        var key = String(url || '');
        if (key.indexOf('https://') === 0 || key.indexOf('http://') === 0) {
          try {
            var u = new URL(key);
            key = u.pathname;
          } catch (e) {}
        }
        if (key.indexOf('/fail') !== -1 || key.indexOf('/error') !== -1) {
          resolve({
            ok: false,
            status: 404,
            statusText: 'Not Found',
            json: function() { return Promise.resolve({ error: 'Not Found' }); },
            text: function() { return Promise.resolve('Not Found'); }
          });
          return;
        }
        var data = Object.prototype.hasOwnProperty.call(mockEndpoints, key)
          ? mockEndpoints[key]
          : { url: key, message: 'Sample response', method: (options && options.method) || 'GET' };
        var cloned = JSON.parse(JSON.stringify(data));
        resolve({
          ok: true,
          status: 200,
          statusText: 'OK',
          json: function() { return Promise.resolve(cloned); },
          text: function() { return Promise.resolve(JSON.stringify(cloned)); }
        });
      }, 20);
    });
  }

  // Lightweight sandboxed DOM for DOM & Event levels
  function makeMockNode(tag, id) {
    var listeners = {};
    var classes = [];
    var node = {
      tagName: (tag || 'DIV').toUpperCase(),
      id: id || '',
      textContent: '',
      innerHTML: '',
      value: '',
      style: {},
      children: [],
      attributes: {},
      parentElement: null,
      classList: {
        add: function(c) { if (classes.indexOf(c) === -1) classes.push(c); },
        remove: function(c) { classes = classes.filter(function(x) { return x !== c; }); },
        contains: function(c) { return classes.indexOf(c) !== -1; },
        toggle: function(c) {
          if (classes.indexOf(c) !== -1) { classes = classes.filter(function(x) { return x !== c; }); return false; }
          classes.push(c); return true;
        },
        toArray: function() { return classes.slice(); }
      },
      setAttribute: function(k, v) { node.attributes[k] = String(v); },
      getAttribute: function(k) { return Object.prototype.hasOwnProperty.call(node.attributes, k) ? node.attributes[k] : null; },
      appendChild: function(child) {
        child.parentElement = node;
        node.children.push(child);
        return child;
      },
      remove: function() {
        if (node.parentElement) {
          node.parentElement.children = node.parentElement.children.filter(function(c) { return c !== node; });
        }
      },
      addEventListener: function(type, fn) {
        if (!listeners[type]) listeners[type] = [];
        listeners[type].push(fn);
      },
      dispatchEvent: function(evt) {
        var eventObj = typeof evt === 'string' ? { type: evt, target: node, currentTarget: node, bubbles: true, stopped: false, prevented: false } : evt;
        if (!eventObj.target) eventObj.target = node;
        eventObj.currentTarget = node;
        eventObj.preventDefault = function() { eventObj.prevented = true; };
        eventObj.stopPropagation = function() { eventObj.stopped = true; };
        var list = listeners[eventObj.type] || [];
        for (var i = 0; i < list.length; i++) {
          list[i].call(node, eventObj);
        }
        if (eventObj.bubbles !== false && !eventObj.stopped && node.parentElement) {
          node.parentElement.dispatchEvent(eventObj);
        }
      },
      click: function() { node.dispatchEvent({ type: 'click', bubbles: true }); },
      _listeners: listeners
    };
    return node;
  }

  var root = makeMockNode('body', 'app');
  var titleNode = makeMockNode('h1', 'title'); titleNode.textContent = 'Welcome';
  var cardNode = makeMockNode('div', 'card'); cardNode.classList.add('panel');
  var countNode = makeMockNode('span', 'count'); countNode.textContent = '0';
  var btnNode = makeMockNode('button', 'btn'); btnNode.textContent = 'Click';
  var listNode = makeMockNode('ul', 'list');
  var inputNode = makeMockNode('input', 'task-input'); inputNode.value = '';
  cardNode.appendChild(titleNode);
  cardNode.appendChild(countNode);
  cardNode.appendChild(btnNode);
  root.appendChild(cardNode);
  root.appendChild(listNode);
  root.appendChild(inputNode);

  var byId = {
    'app': root,
    'title': titleNode,
    'card': cardNode,
    'count': countNode,
    'btn': btnNode,
    'list': listNode,
    'task-input': inputNode
  };

  function findBySelector(sel) {
    if (!sel) return null;
    if (sel[0] === '#') return byId[sel.slice(1)] || null;
    if (sel === 'body') return root;
    var all = Object.values(byId).concat(listNode.children);
    for (var i = 0; i < all.length; i++) {
      var n = all[i];
      if (sel[0] === '.' && n.classList.contains(sel.slice(1))) return n;
      if (n.tagName.toLowerCase() === sel.toLowerCase()) return n;
    }
    return null;
  }

  function findAllBySelector(sel) {
    var results = [];
    var seen = [];
    function walk(node) {
      if (seen.indexOf(node) !== -1) return;
      seen.push(node);
      if (sel[0] === '#' && node.id === sel.slice(1)) results.push(node);
      else if (sel[0] === '.' && node.classList.contains(sel.slice(1))) results.push(node);
      else if (node.tagName.toLowerCase() === sel.toLowerCase()) results.push(node);
      for (var i = 0; i < node.children.length; i++) walk(node.children[i]);
    }
    walk(root);
    return results;
  }

  var mockDocument = {
    body: root,
    getElementById: function(id) { return byId[id] || null; },
    querySelector: findBySelector,
    querySelectorAll: findAllBySelector,
    createElement: function(tag) { return makeMockNode(tag, ''); }
  };

  // Expose mock setTimeout slightly faster if student passes large delays in learning exercises
  var realSetTimeout = window.setTimeout;
  function safeTimeout(fn, ms) {
    var clamped = typeof ms === 'number' ? Math.min(Math.max(ms, 0), 250) : 0;
    return realSetTimeout(fn, clamped);
  }

  function finish(runtimeError) {
    var testResults = [];
    var plainLogs = logs.map(function(l) { return l.text; });
    var ctx = {
      logs: plainLogs,
      logEntries: logs,
      rawLogs: rawLogs,
      source: payload.code.trim(),
      storage: memStore,
      localStorage: sandboxStorage,
      document: mockDocument,
      dom: byId,
      listNode: listNode
    };

    for (var i = 0; i < payload.tests.length; i++) {
      var t = payload.tests[i];
      if (runtimeError) {
        testResults.push({
          id: t.id,
          label: t.label,
          pass: false,
          detail: 'Blocked by runtime error: ' + runtimeError,
          failHint: t.failHint
        });
        continue;
      }
      try {
        var fn = new Function('logs', 'rawLogs', 'source', 'storage', 'localStorage', 'document', 'dom', 'listNode', 'logEntries', 'return (' + t.testCode + ')');
        var res = fn(ctx.logs, ctx.rawLogs, ctx.source, ctx.storage, ctx.localStorage, ctx.document, ctx.dom, ctx.listNode, ctx.logEntries);
        if (typeof res === 'boolean') {
          testResults.push({ id: t.id, label: t.label, pass: res, failHint: t.failHint });
        } else if (res && typeof res === 'object') {
          testResults.push({
            id: t.id,
            label: t.label,
            pass: Boolean(res.pass),
            detail: res.detail,
            failHint: t.failHint
          });
        } else {
          testResults.push({ id: t.id, label: t.label, pass: Boolean(res), failHint: t.failHint });
        }
      } catch (e) {
        testResults.push({
          id: t.id,
          label: t.label,
          pass: false,
          detail: e.message || String(e),
          failHint: t.failHint
        });
      }
    }

    var allPassed = !runtimeError && testResults.length > 0 && testResults.every(function(r) { return r.pass; });
    parent.postMessage({
      __amtech: true,
      nonce: nonce,
      logs: logs,
      error: runtimeError || null,
      testResults: testResults,
      allPassed: allPassed,
      durationMs: Math.round(performance.now() - startTime)
    }, '*');
  }

  try {
    // Run student code with shadowed globals (no access to parent/network/real storage)
    if (payload.isAsync) {
      var AsyncFn = Object.getPrototypeOf(async function(){}).constructor;
      var runAsync = new AsyncFn('console', 'localStorage', 'fetch', 'document', 'setTimeout', payload.code);
      Promise.resolve(runAsync(safeConsole, sandboxStorage, sandboxFetch, mockDocument, safeTimeout))
        .then(function() {
          realSetTimeout(function() { finish(null); }, 180);
        })
        .catch(function(err) {
          finish(err ? (err.name + ': ' + err.message) : 'Async execution error');
        });
    } else {
      var runSync = new Function('console', 'localStorage', 'fetch', 'document', 'setTimeout', payload.code);
      runSync(safeConsole, sandboxStorage, sandboxFetch, mockDocument, safeTimeout);
      // Brief wait only if code called console inside a promise/microtask
      realSetTimeout(function() { finish(null); }, 40);
    }
  } catch (err) {
    finish(err ? (err.name + ': ' + err.message) : 'Runtime error');
  }
})();
</script>
</body>
</html>`;
}

/**
 * Execute JavaScript code inside an isolated sandboxed iframe with a hard timeout.
 */
export function executeInSandbox(
  code: string,
  tests: TestCase[] = [],
  options: { isAsync?: boolean; timeoutMs?: number } = {}
): Promise<ExecutionResult> {
  const { isAsync = false, timeoutMs = 2000 } = options;
  const nonce = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;

  return new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden', 'true');

    let settled = false;
    let timer: number | undefined;

    const cleanup = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      window.removeEventListener('message', handleMessage);
      if (iframe.parentNode) {
        iframe.parentNode.removeChild(iframe);
      }
    };

    const handleMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.__amtech !== true || data.nonce !== nonce) return;
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        logs: (data.logs as ConsoleEntry[]) || [],
        error: data.error || undefined,
        testResults: (data.testResults as TestResult[]) || [],
        allPassed: Boolean(data.allPassed),
        durationMs: typeof data.durationMs === 'number' ? data.durationMs : 0,
      });
    };

    window.addEventListener('message', handleMessage);

    timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        logs: [],
        error: `Execution timed out after ${timeoutMs}ms. Check for an infinite loop or unresolved promise.`,
        timedOut: true,
        testResults: tests.map((t) => ({
          id: t.id,
          label: t.label,
          pass: false,
          detail: 'Execution timed out',
          failHint: t.failHint,
        })),
        allPassed: false,
        durationMs: timeoutMs,
      });
    }, timeoutMs);

    iframe.srcdoc = buildRunnerHtml(nonce, code, tests, isAsync);
    document.body.appendChild(iframe);
  });
}

/**
 * Builds an isolated HTML document for the Level 24 Final Project Live Preview.
 * Uses an in-memory localStorage fallback inside the sandboxed iframe so preview
 * interactions work cleanly without touching host storage.
 */
export function buildProjectPreviewDoc(files: ProjectFiles, verifyNonce?: string): string {
  const safeJs = files.js.replace(/<\/script/gi, '<\\/script');
  const safeCss = files.css.replace(/<\/style/gi, '<\\/style');
  const verifyScript = verifyNonce
    ? `<script>
(function() {
  window.setTimeout(function() {
    var results = [];
    function check(id, label, pass, detail, failHint) {
      results.push({ id: id, label: label, pass: Boolean(pass), detail: detail, failHint: failHint });
    }
    try {
      var input = document.getElementById('task-input') || document.querySelector('input[type="text"], input');
      var addBtn = document.getElementById('add-btn') || document.querySelector('button[type="submit"], #task-form button');
      var list = document.getElementById('task-list') || document.querySelector('ul');
      var filterDone = document.querySelector('[data-filter="completed"]');
      var filterActive = document.querySelector('[data-filter="active"]');
      var filterAll = document.querySelector('[data-filter="all"]');

      check('dom', 'Task input, button, and list exist', Boolean(input && addBtn && list), '', 'Keep the #task-input, #add-btn, and #task-list elements in HTML.');

      if (input && addBtn && list) {
        var initialCount = list.children.length;
        input.value = 'Verify Task Alpha';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        addBtn.click();
        var afterAdd = list.children.length;
        check('add', 'Adding a task renders a new item', afterAdd === initialCount + 1 && list.textContent.indexOf('Verify Task Alpha') !== -1, 'Items before: ' + initialCount + ', after: ' + afterAdd, 'Read input.value on submit/click, push a task object, save to localStorage, and re-render.');

        var savedRaw = '';
        try { savedRaw = window.__sandboxStorage.getItem('amtech_tasks') || window.__sandboxStorage.getItem('tasks') || ''; } catch (e) {}
        var hasStorage = false;
        try {
          var keys = Object.keys(window.__sandboxStore);
          hasStorage = keys.some(function(k) { return String(window.__sandboxStore[k]).indexOf('Verify Task Alpha') !== -1; });
        } catch (e) {}
        check('storage', 'Tasks persist in localStorage', hasStorage, '', 'Call localStorage.setItem("amtech_tasks", JSON.stringify(tasks)) whenever tasks change.');

        // Toggle completion
        var addedItem = list.children[list.children.length - 1];
        var toggleEl = addedItem && (addedItem.querySelector('input[type="checkbox"]') || addedItem.querySelector('.toggle-btn') || addedItem.querySelector('span'));
        var toggled = false;
        if (toggleEl) {
          toggleEl.click();
          var reloadedItem = list.children[list.children.length - 1];
          toggled = Boolean(
            (reloadedItem && reloadedItem.className && reloadedItem.className.indexOf('completed') !== -1) ||
            (reloadedItem && reloadedItem.querySelector('input[type="checkbox"]:checked')) ||
            (Object.keys(window.__sandboxStore).some(function(k) { return String(window.__sandboxStore[k]).indexOf('"completed":true') !== -1 || String(window.__sandboxStore[k]).indexOf('"done":true') !== -1; }))
          );
        }
        check('toggle', 'Marking a task completed updates state', toggled, '', 'Toggle task.completed on click/change, save to localStorage, and apply a .completed class.');

        // Filtering
        var filterOk = false;
        if (filterDone && filterActive && filterAll) {
          filterActive.click();
          var activeText = list.textContent;
          filterDone.click();
          var doneText = list.textContent;
          filterAll.click();
          filterOk = activeText.indexOf('Verify Task Alpha') === -1 && doneText.indexOf('Verify Task Alpha') !== -1;
        }
        check('filter', 'Filter buttons switch between All, Active, and Completed', filterOk, '', 'Filter tasks by currentFilter ("all" | "active" | "completed") before rendering.');

        // Delete
        var beforeDel = list.children.length;
        var delTarget = list.children[list.children.length - 1];
        var delBtn = delTarget && (delTarget.querySelector('.delete-btn') || delTarget.querySelector('button[data-action="delete"]') || Array.prototype.slice.call(delTarget.querySelectorAll('button')).pop());
        var delOk = false;
        if (delBtn) {
          delBtn.click();
          delOk = list.children.length === beforeDel - 1;
        }
        check('delete', 'Deleting a task removes it from the list', delOk, '', 'Remove the task from the tasks array using .filter(), save to localStorage, and re-render.');
      }
    } catch (e) {
      check('runtime', 'No runtime errors in task app', false, e.message, 'Fix the JavaScript error shown in the preview console.');
    }

    parent.postMessage({ __amtechProject: true, nonce: ${JSON.stringify(verifyNonce)}, results: results }, '*');
  }, 120);
})();
</script>`
    : '';

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
${safeCss}
</style>
<script>
(function() {
  var store = Object.create(null);
  window.__sandboxStore = store;
  var shim = {
    getItem: function(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem: function(k, v) { store[String(k)] = String(v); },
    removeItem: function(k) { delete store[String(k)]; },
    clear: function() { for (var k in store) delete store[k]; },
    key: function(i) { return Object.keys(store)[i] || null; },
    get length() { return Object.keys(store).length; }
  };
  window.__sandboxStorage = shim;
  try {
    Object.defineProperty(window, 'localStorage', { value: shim, configurable: true });
  } catch (e) {}
  window.addEventListener('error', function(e) {
    var box = document.getElementById('__err_box');
    if (box) { box.style.display = 'block'; box.textContent = 'Error: ' + e.message; }
  });
})();
</script>
</head>
<body>
${files.html}
<div id="__err_box" style="display:none;position:fixed;bottom:10px;left:10px;right:10px;background:#3a1017;color:#ffd0d5;border:1px solid #ff5c69;padding:8px 12px;border-radius:8px;font-family:monospace;font-size:12px;"></div>
<script>
try {
${safeJs}
} catch (err) {
  var box = document.getElementById('__err_box');
  if (box) { box.style.display = 'block'; box.textContent = err.name + ': ' + err.message; }
}
</script>
${verifyScript}
</body>
</html>`;
}

export function verifyProjectInSandbox(files: ProjectFiles): Promise<TestResult[]> {
  const nonce = `proj_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  return new Promise((resolve) => {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.style.display = 'none';

    let settled = false;
    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener('message', onMsg);
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    };

    const onMsg = (event: MessageEvent) => {
      const data = event.data;
      if (!data || !data.__amtechProject || data.nonce !== nonce) return;
      if (settled) return;
      settled = true;
      cleanup();
      resolve((data.results as TestResult[]) || []);
    };

    window.addEventListener('message', onMsg);
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve([
        {
          id: 'timeout',
          label: 'Project verification timed out',
          pass: false,
          detail: 'Check for infinite loops in your script.',
          failHint: 'Make sure event handlers and render() terminate cleanly.',
        },
      ]);
    }, 2500);

    iframe.srcdoc = buildProjectPreviewDoc(files, nonce);
    document.body.appendChild(iframe);
  });
}
