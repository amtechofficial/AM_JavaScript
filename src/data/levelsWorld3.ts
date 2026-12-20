import { Level } from '../types';

export const LEVELS_WORLD_3: Level[] = [
  {
    id: 17,
    worldId: 3,
    title: 'Callbacks',
    shortDesc: 'Coordinate asynchronous steps and understand delayed execution.',
    scenario:
      'Timers, event handlers, and older Node APIs run code later by invoking a callback function once work completes.',
    expectedSummary: 'Pass completion callbacks and handle asynchronous ordering cleanly.',
    visualId: 'callstack',
    completionXp: 50,
    concept: {
      summary:
        'A callback is a function passed into another function to be called later—either immediately (sync, like Array.map) or after a task finishes (async, like setTimeout).',
      analogy:
        'Like leaving your phone number at a busy restaurant: you go sit down, and they call you back when your table is ready.',
      whyItMatters:
        'Callbacks are the historical foundation of asynchronous JavaScript—understanding them makes Promises and async/await click instantly.',
      exampleCode: `function fetchUser(cb) {\n  setTimeout(() => cb("Riya"), 20);\n}\nfetchUser((name) => console.log("Loaded:", name));`,
      exampleOutput: `Loaded: Riya`,
    },
    challenges: [
      {
        id: 'l17-guided',
        difficulty: 'guided',
        title: 'Invoke a Completion Callback',
        prompt:
          'Complete runTask(label, callback) so it logs label and then calls callback(). Call it with "Build" and () => console.log("Done").',
        expectedOutput: 'Build\nDone',
        starterCode: `function runTask(label, callback) {\n  console.log(label);\n  // Call callback here\n}\nrunTask("Build", () => console.log("Done"));`,
        hints: ['Invoke callback(); on the second line inside runTask.'],
        solutionCode: `function runTask(label, callback) {\n  console.log(label);\n  callback();\n}\nrunTask("Build", () => console.log("Done"));`,
        solutionExplanation:
          'Passing a function lets the caller customize what happens right after runTask finishes.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Build" then "Done"',
            testCode: `logs[0] === 'Build' && logs[1] === 'Done'`,
            failHint: 'Call callback() inside runTask.',
          },
        ],
      },
      {
        id: 'l17-easy',
        difficulty: 'easy',
        title: 'Non-Blocking Timer Order',
        prompt:
          'Log "first", schedule setTimeout to log "third" after 30ms, and immediately log "second". Observe the real event loop order.',
        expectedOutput: 'first\nsecond\nthird',
        isAsync: true,
        starterCode: `console.log("first");\n// Use setTimeout to log "third" after 30ms\n\nconsole.log("second");`,
        hints: ['setTimeout(() => console.log("third"), 30);'],
        solutionCode: `console.log("first");\nsetTimeout(() => console.log("third"), 30);\nconsole.log("second");`,
        solutionExplanation:
          'JavaScript never freezes on setTimeout—synchronous lines finish first, and the timer callback runs later via the event loop.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs first, second, third',
            testCode: `logs.join(',') === 'first,second,third'`,
            failHint: 'Put console.log("third") inside setTimeout(..., 30).',
          },
        ],
      },
      {
        id: 'l17-medium',
        difficulty: 'medium',
        title: 'Error-First Callback Pattern',
        prompt:
          'In loadAge(input, cb), if input < 0 call cb("Invalid age", null); otherwise call cb(null, input). Test with -5 and log the error.',
        expectedOutput: 'Invalid age',
        starterCode: `function loadAge(input, cb) {\n  if (input < 0) {\n    // call cb with error\n    return;\n  }\n  cb(null, input);\n}\nloadAge(-5, (err, age) => {\n  if (err) console.log(err);\n  else console.log(age);\n});`,
        hints: ['Call cb("Invalid age", null); inside the if block.'],
        solutionCode: `function loadAge(input, cb) {\n  if (input < 0) {\n    cb("Invalid age", null);\n    return;\n  }\n  cb(null, input);\n}\nloadAge(-5, (err, age) => {\n  if (err) console.log(err);\n  else console.log(age);\n});`,
        solutionExplanation:
          'Passing (error, result) became the classic Node.js convention so callers always handle failure explicitly.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Invalid age"',
            testCode: `logs.some(l => l.trim() === 'Invalid age')`,
            failHint: 'Invoke cb("Invalid age", null) when input < 0.',
          },
        ],
      },
      {
        id: 'l17-advanced',
        difficulty: 'advanced',
        title: 'Sequential Async Callbacks',
        prompt:
          'Run step1, then inside its callback run step2, logging "Step 1" followed by "Step 2".',
        expectedOutput: 'Step 1\nStep 2',
        isAsync: true,
        starterCode: `function step1(done) {\n  setTimeout(() => { console.log("Step 1"); done(); }, 25);\n}\nfunction step2(done) {\n  setTimeout(() => { console.log("Step 2"); done(); }, 15);\n}\n// Chain step1 -> step2 using callbacks\n`,
        hints: ['step1(() => { step2(() => {}); });'],
        solutionCode: `function step1(done) {\n  setTimeout(() => { console.log("Step 1"); done(); }, 25);\n}\nfunction step2(done) {\n  setTimeout(() => { console.log("Step 2"); done(); }, 15);\n}\nstep1(() => {\n  step2(() => {});\n});`,
        solutionExplanation:
          'Nesting callbacks guarantees order even when step2 is faster—though deep nesting leads to "callback hell," which Promises solve next.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs "Step 1" before "Step 2"',
            testCode: `logs[0] === 'Step 1' && logs[1] === 'Step 2'`,
            failHint: 'Start step2 inside the callback passed to step1.',
          },
        ],
      },
    ],
  },
  {
    id: 18,
    worldId: 3,
    title: 'Promises',
    shortDesc: 'Represent future values with pending, fulfilled, and rejected states.',
    scenario:
      'Escape nested callback pyramids by wrapping asynchronous outcomes into clean, chainable Promises with .then(), .catch(), and Promise.all().',
    expectedSummary: 'Create Promises, chain .then() transformations, and catch rejections.',
    visualId: 'promises',
    completionXp: 50,
    concept: {
      summary:
        'A Promise is an object representing an eventual value. It starts pending, then settles to either fulfilled (resolve) or rejected (reject). Chain .then() to transform results and .catch() for errors.',
      analogy:
        'A Promise is an order receipt from a café: it is not your coffee yet, but it guarantees you will either get your drink or a refund.',
      whyItMatters:
        'Fetch, timers, animation APIs, and modern SDKs all return Promises.',
      exampleCode: `Promise.resolve(10)\n  .then(x => x * 2)\n  .then(x => console.log(x)); // 20`,
      exampleOutput: `20`,
    },
    challenges: [
      {
        id: 'l18-guided',
        difficulty: 'guided',
        title: 'Create and Consume a Promise',
        prompt: 'Create a Promise that resolves with "Ready" and log that value inside .then().',
        expectedOutput: 'Ready',
        isAsync: true,
        starterCode: `const p = new Promise((resolve) => {\n  // call resolve("Ready")\n});\np.then((val) => console.log(val));`,
        hints: ['Call resolve("Ready"); inside the Promise executor.'],
        solutionCode: `const p = new Promise((resolve) => {\n  resolve("Ready");\n});\np.then((val) => console.log(val));`,
        solutionExplanation:
          'Calling resolve(value) transitions the Promise from pending to fulfilled and triggers .then(value).',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Ready"',
            testCode: `logs.some(l => l.trim() === 'Ready')`,
            failHint: 'Call resolve("Ready") inside new Promise(...).',
          },
        ],
      },
      {
        id: 'l18-easy',
        difficulty: 'easy',
        title: 'Chain .then() Steps',
        prompt: 'Start from Promise.resolve(5), double it in the first .then(), add 3 in the second .then(), and log 13.',
        expectedOutput: '13',
        isAsync: true,
        starterCode: `Promise.resolve(5)\n  // .then(x => x * 2)\n  // .then(x => x + 3)\n  .then((res) => console.log(res));`,
        hints: ['Each .then() passes its returned value into the next .then().'],
        solutionCode: `Promise.resolve(5)\n  .then(x => x * 2)\n  .then(x => x + 3)\n  .then(res => console.log(res));`,
        solutionExplanation:
          'Flat Promise chains read top-to-bottom instead of marching rightward like nested callbacks.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 13',
            testCode: `logs.some(l => l.trim() === '13')`,
            failHint: '5 * 2 = 10, then 10 + 3 = 13.',
          },
        ],
      },
      {
        id: 'l18-medium',
        difficulty: 'medium',
        title: 'Handle Promise Rejection',
        prompt: 'Create a rejected Promise using Promise.reject("Network down") and handle it with .catch() to log "Caught: Network down".',
        expectedOutput: 'Caught: Network down',
        isAsync: true,
        starterCode: `Promise.reject("Network down")\n  // handle with .catch(...)\n`,
        hints: ['.catch(err => console.log("Caught: " + err))'],
        solutionCode: `Promise.reject("Network down")\n  .catch(err => console.log(\`Caught: \${err}\`));`,
        solutionExplanation:
          'Unhandled rejections crash Node processes or flood browser consoles—always attach .catch().',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Caught: Network down"',
            testCode: `logs.some(l => l.trim() === 'Caught: Network down')`,
            failHint: 'Use .catch() to print "Caught: " + err.',
          },
        ],
      },
      {
        id: 'l18-advanced',
        difficulty: 'advanced',
        title: 'Run Tasks in Parallel',
        prompt: 'Use Promise.all() to wait for p1 (10) and p2 (25) together, then log their sum (35).',
        expectedOutput: '35',
        isAsync: true,
        starterCode: `const p1 = Promise.resolve(10);\nconst p2 = new Promise(r => setTimeout(() => r(25), 25));\n// Use Promise.all([p1, p2])\n`,
        hints: ['Promise.all([p1, p2]).then(([a, b]) => console.log(a + b));'],
        solutionCode: `const p1 = Promise.resolve(10);\nconst p2 = new Promise(r => setTimeout(() => r(25), 25));\nPromise.all([p1, p2]).then(([a, b]) => {\n  console.log(a + b);\n});`,
        solutionExplanation:
          'Promise.all() runs independent operations concurrently and resolves with an array of results in original order.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Uses Promise.all()',
            testCode: `source.includes('Promise.all')`,
            failHint: 'Combine p1 and p2 with Promise.all([p1, p2]).',
          },
          {
            id: 't2',
            label: 'Logs 35',
            testCode: `logs.some(l => l.trim() === '35')`,
            failHint: 'Add the two resolved numbers (10 + 25 = 35).',
          },
        ],
      },
    ],
  },
  {
    id: 19,
    worldId: 3,
    title: 'Async/Await',
    shortDesc: 'Write asynchronous Promise flows that read like clean synchronous code.',
    scenario:
      'Modern JavaScript prefers async/await with try/catch so multi-step asynchronous logic stays effortless to read and debug.',
    expectedSummary: 'Declare async functions, await Promises, and handle rejections via try/catch.',
    visualId: 'asyncawait',
    completionXp: 50,
    concept: {
      summary:
        'Marking a function async makes it return a Promise and enables await inside it. await pauses only that function until the Promise settles, keeping the rest of the browser responsive.',
      analogy:
        'async/await is like putting clean chapter markers on a Promise chain—same engine underneath, dramatically easier for humans to read.',
      whyItMatters:
        'Almost every modern web API workflow uses async/await over raw .then() chains.',
      exampleCode: `async function run() {\n  const val = await Promise.resolve("OK");\n  console.log(val);\n}\nrun();`,
      exampleOutput: `OK`,
    },
    challenges: [
      {
        id: 'l19-guided',
        difficulty: 'guided',
        title: 'Await a Delayed Value',
        prompt: 'Inside async function run(), await getData() and log its resolved text ("Synced").',
        expectedOutput: 'Synced',
        isAsync: true,
        starterCode: `const getData = () => new Promise(r => setTimeout(() => r("Synced"), 20));\nasync function run() {\n  // await getData() and log result\n}\nrun();`,
        hints: ['const result = await getData(); console.log(result);'],
        solutionCode: `const getData = () => new Promise(r => setTimeout(() => r("Synced"), 20));\nasync function run() {\n  const result = await getData();\n  console.log(result);\n}\nrun();`,
        solutionExplanation:
          'Without await, console.log(getData()) prints a pending Promise object instead of "Synced".',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses await keyword',
            testCode: `source.includes('await')`,
            failHint: 'Use await before getData().',
          },
          {
            id: 't2',
            label: 'Logs "Synced"',
            testCode: `logs.some(l => l.trim() === 'Synced')`,
            failHint: 'Log the resolved value of getData().',
          },
        ],
      },
      {
        id: 'l19-easy',
        difficulty: 'easy',
        title: 'Sequential Await Steps',
        prompt: 'Await stepA() (returns 10), then pass it to stepB(n) (returns n * 4), and log 40.',
        expectedOutput: '40',
        isAsync: true,
        starterCode: `const stepA = async () => 10;\nconst stepB = async (n) => n * 4;\nasync function main() {\n  // await stepA then stepB\n}\nmain();`,
        hints: ['const a = await stepA(); const b = await stepB(a); console.log(b);'],
        solutionCode: `const stepA = async () => 10;\nconst stepB = async (n) => n * 4;\nasync function main() {\n  const a = await stepA();\n  const b = await stepB(a);\n  console.log(b);\n}\nmain();`,
        solutionExplanation:
          'When stepB depends on stepA’s output, sequential awaits express that dependency clearly.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 40',
            testCode: `logs.some(l => l.trim() === '40')`,
            failHint: 'Pass the awaited result of stepA() into stepB().',
          },
        ],
      },
      {
        id: 'l19-medium',
        difficulty: 'medium',
        title: 'Try/Catch Around Await',
        prompt: 'Wrap await riskyOp() in try/catch and log "Handled: Auth failed" when it rejects.',
        expectedOutput: 'Handled: Auth failed',
        isAsync: true,
        starterCode: `const riskyOp = () => Promise.reject(new Error("Auth failed"));\nasync function run() {\n  // Use try / catch around await riskyOp()\n}\nrun();`,
        hints: ['catch (err) { console.log(`Handled: ${err.message}`); }'],
        solutionCode: `const riskyOp = () => Promise.reject(new Error("Auth failed"));\nasync function run() {\n  try {\n    await riskyOp();\n  } catch (err) {\n    console.log(\`Handled: \${err.message}\`);\n  }\n}\nrun();`,
        solutionExplanation:
          'try/catch naturally catches rejections thrown by awaited Promises.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Handled: Auth failed"',
            testCode: `logs.some(l => l.trim() === 'Handled: Auth failed')`,
            failHint: 'Catch err and log "Handled: " + err.message.',
          },
        ],
      },
      {
        id: 'l19-advanced',
        difficulty: 'advanced',
        title: 'Parallel Async/Await',
        prompt: 'Use await Promise.all([getA(), getB()]) to fetch both simultaneously and log their combined string "AMTECH JS".',
        expectedOutput: 'AMTECH JS',
        isAsync: true,
        starterCode: `const getA = () => new Promise(r => setTimeout(() => r("AMTECH"), 20));\nconst getB = () => new Promise(r => setTimeout(() => r("JS"), 20));\nasync function run() {\n  // Use await Promise.all([getA(), getB()])\n}\nrun();`,
        hints: ['const [a, b] = await Promise.all([getA(), getB()]); console.log(a, b);'],
        solutionCode: `const getA = () => new Promise(r => setTimeout(() => r("AMTECH"), 20));\nconst getB = () => new Promise(r => setTimeout(() => r("JS"), 20));\nasync function run() {\n  const [a, b] = await Promise.all([getA(), getB()]);\n  console.log(\`\${a} \${b}\`);\n}\nrun();`,
        solutionExplanation:
          'Destructuring the result of await Promise.all(...) runs independent async requests at the same time—cutting total latency in half.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Uses Promise.all with await',
            testCode: `source.includes('Promise.all') && source.includes('await')`,
            failHint: 'Await Promise.all([getA(), getB()]).',
          },
          {
            id: 't2',
            label: 'Logs "AMTECH JS"',
            testCode: `logs.some(l => l.trim() === 'AMTECH JS')`,
            failHint: 'Log the two resolved strings separated by a space.',
          },
        ],
      },
    ],
  },
  {
    id: 20,
    worldId: 3,
    title: 'Fetch API and JSON',
    shortDesc: 'Request data from API endpoints and parse JSON responses safely.',
    scenario:
      'Your sandbox provides realistic mock endpoints: /api/student, /api/students, /api/weather, /api/courses, and /api/fail (returns 404). Fetch and process them cleanly.',
    expectedSummary: 'Call fetch(), check response.ok, parse JSON, and transform results.',
    visualId: 'asyncawait',
    completionXp: 50,
    concept: {
      summary:
        'fetch(url) returns a Promise resolving to a Response. Remember two critical steps: check response.ok (since HTTP 404/500 does NOT reject fetch!) and await response.json() to parse the body.',
      analogy:
        'Like opening a delivered parcel: first check the shipping label (response.ok), then unwrap the box (response.json()).',
      whyItMatters:
        'Virtually every dynamic web app communicates with backend services over HTTP + JSON.',
      exampleCode: `const res = await fetch("/api/student");\nconst data = await res.json();\nconsole.log(data.name);`,
      exampleOutput: `Aarav Patel`,
    },
    challenges: [
      {
        id: 'l20-guided',
        difficulty: 'guided',
        title: 'Fetch Student Profile',
        prompt: 'Fetch "/api/student", parse the JSON, and log the student name ("Aarav Patel").',
        expectedOutput: 'Aarav Patel',
        isAsync: true,
        starterCode: `async function load() {\n  const res = await fetch("/api/student");\n  // parse json and log data.name\n}\nload();`,
        hints: ['const data = await res.json(); console.log(data.name);'],
        solutionCode: `async function load() {\n  const res = await fetch("/api/student");\n  const data = await res.json();\n  console.log(data.name);\n}\nload();`,
        solutionExplanation:
          'res.json() parses the JSON text stream into a real JavaScript object asynchronously.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Aarav Patel"',
            testCode: `logs.some(l => l.trim() === 'Aarav Patel')`,
            failHint: 'Await res.json() and log data.name.',
          },
        ],
      },
      {
        id: 'l20-easy',
        difficulty: 'easy',
        title: 'Check response.ok on 404',
        prompt: 'Fetch "/api/fail". If !res.ok, throw new Error("HTTP " + res.status) and log the error message in catch ("HTTP 404").',
        expectedOutput: 'HTTP 404',
        isAsync: true,
        starterCode: `async function load() {\n  try {\n    const res = await fetch("/api/fail");\n    // check if (!res.ok) throw ...\n  } catch (err) {\n    console.log(err.message);\n  }\n}\nload();`,
        hints: ['if (!res.ok) throw new Error(`HTTP ${res.status}`);'],
        solutionCode: `async function load() {\n  try {\n    const res = await fetch("/api/fail");\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  } catch (err) {\n    console.log(err.message);\n  }\n}\nload();`,
        solutionExplanation:
          'fetch() only rejects on network failures—not HTTP 404/500 responses—so checking res.ok is essential.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "HTTP 404"',
            testCode: `logs.some(l => l.trim() === 'HTTP 404')`,
            failHint: 'Check if (!res.ok) and throw an Error containing HTTP ${res.status}.',
          },
        ],
      },
      {
        id: 'l20-medium',
        difficulty: 'medium',
        title: 'Filter API List',
        prompt: 'Fetch "/api/students", keep students with score >= 90, and log their names as an array.',
        expectedOutput: '["Riya","Meera"]',
        isAsync: true,
        starterCode: `async function loadTop() {\n  const res = await fetch("/api/students");\n  const students = await res.json();\n  // Filter score >= 90 and map to name\n}\nloadTop();`,
        hints: ['const top = students.filter(s => s.score >= 90).map(s => s.name);'],
        solutionCode: `async function loadTop() {\n  const res = await fetch("/api/students");\n  const students = await res.json();\n  const top = students.filter(s => s.score >= 90).map(s => s.name);\n  console.log(top);\n}\nloadTop();`,
        solutionExplanation:
          'Combining async fetch with array methods lets you shape raw API responses straight into UI-ready data.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs ["Riya","Meera"]',
            testCode: `logs.some(l => l.replace(/\\s/g, '') === '["Riya","Meera"]')`,
            failHint: 'Keep students with score >= 90 and map to s.name.',
          },
        ],
      },
      {
        id: 'l20-advanced',
        difficulty: 'advanced',
        title: 'Serialize & Parse JSON',
        prompt: 'Convert payload to a JSON string using JSON.stringify(), parse it back with JSON.parse(), and log the parsed object’s city ("Pune").',
        expectedOutput: 'Pune',
        starterCode: `const payload = { city: "Pune", active: true };\n// Stringify -> parse -> log parsed.city\n`,
        hints: ['const raw = JSON.stringify(payload); const parsed = JSON.parse(raw);'],
        solutionCode: `const payload = { city: "Pune", active: true };\nconst raw = JSON.stringify(payload);\nconst parsed = JSON.parse(raw);\nconsole.log(parsed.city);`,
        solutionExplanation:
          'JSON.stringify converts JS objects into transportable text; JSON.parse reconstructs them into live objects.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Uses JSON.stringify and JSON.parse',
            testCode: `source.includes('JSON.stringify') && source.includes('JSON.parse')`,
            failHint: 'Round-trip payload using JSON.stringify and JSON.parse.',
          },
          {
            id: 't2',
            label: 'Logs "Pune"',
            testCode: `logs.some(l => l.trim() === 'Pune')`,
            failHint: 'Log parsed.city.',
          },
        ],
      },
    ],
  },
  {
    id: 21,
    worldId: 3,
    title: 'ES6+ Concepts',
    shortDesc: 'Write crisp modern JavaScript with ?., ??, Set, and Map.',
    scenario:
      'Clean up deeply nested checks, handle missing values accurately, and deduplicate arrays in one line using modern ES6+ features.',
    expectedSummary: 'Apply optional chaining, nullish coalescing, Set, and Map.',
    completionXp: 50,
    concept: {
      summary:
        'Optional chaining (?.) safely reads nested properties that may be undefined. Nullish coalescing (??) falls back only for null/undefined (not 0 or ""). Set stores unique values automatically.',
      analogy:
        '?. is a cautious door check—if a room does not exist, it returns undefined instead of crashing into the wall.',
      whyItMatters:
        'Modern codebases rely on these concise operators to eliminate defensive boilerplate.',
      exampleCode: `const count = 0;\nconsole.log(count ?? 10); // 0 (unlike ||)\nconsole.log([...new Set([1, 1, 2, 3])]);`,
      exampleOutput: `0\n[1,2,3]`,
    },
    challenges: [
      {
        id: 'l21-guided',
        difficulty: 'guided',
        title: 'Safe Nested Read',
        prompt: 'Use optional chaining (?.) to safely read user?.profile?.city without throwing an error, and log it (undefined).',
        expectedOutput: 'undefined',
        starterCode: `const user = { name: "Kiran" };\n// Use ?. to read user?.profile?.city\n`,
        hints: ['console.log(user?.profile?.city);'],
        solutionCode: `const user = { name: "Kiran" };\nconsole.log(user?.profile?.city);`,
        solutionExplanation:
          'Without ?., reading user.profile.city throws TypeError: Cannot read properties of undefined.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses optional chaining (?.)',
            testCode: `source.includes('?.')`,
            failHint: 'Use ?. to safely traverse profile and city.',
          },
          {
            id: 't2',
            label: 'Logs undefined without crashing',
            testCode: `logs.some(l => l.trim() === 'undefined')`,
            failHint: 'Log user?.profile?.city.',
          },
        ],
      },
      {
        id: 'l21-easy',
        difficulty: 'easy',
        title: 'Preserve Zero with ??',
        prompt: 'Use nullish coalescing (??) so retries = 0 stays 0 (not 3), and log it.',
        expectedOutput: '0',
        starterCode: `const retries = 0;\n// Use ?? instead of ||\nconst finalRetries = retries || 3;\nconsole.log(finalRetries);`,
        hints: ['Replace || with ?? so 0 is treated as a valid value.'],
        solutionCode: `const retries = 0;\nconst finalRetries = retries ?? 3;\nconsole.log(finalRetries);`,
        solutionExplanation:
          '|| treats 0, "", and false as missing. ?? only replaces null or undefined.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses ?? operator',
            testCode: `source.includes('??')`,
            failHint: 'Replace || with ??.',
          },
          {
            id: 't2',
            label: 'Logs 0',
            testCode: `logs.some(l => l.trim() === '0')`,
            failHint: '0 ?? 3 evaluates to 0.',
          },
        ],
      },
      {
        id: 'l21-medium',
        difficulty: 'medium',
        title: 'Deduplicate with Set',
        prompt: 'Remove duplicate tags using new Set() and log the unique array.',
        expectedOutput: '["js","css","html"]',
        starterCode: `const tags = ["js", "css", "js", "html", "css"];\n// Log unique tags as an array using Set\n`,
        hints: ['const unique = [...new Set(tags)];'],
        solutionCode: `const tags = ["js", "css", "js", "html", "css"];\nconst unique = [...new Set(tags)];\nconsole.log(unique);`,
        solutionExplanation:
          'Set preserves insertion order while automatically dropping duplicate values.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses Set',
            testCode: `source.includes('new Set')`,
            failHint: 'Deduplicate using [...new Set(tags)].',
          },
          {
            id: 't2',
            label: 'Logs ["js","css","html"]',
            testCode: `logs.some(l => l.replace(/\\s/g, '') === '["js","css","html"]')`,
            failHint: 'Spread the Set back into an array and log it.',
          },
        ],
      },
      {
        id: 'l21-advanced',
        difficulty: 'advanced',
        title: 'Key-Value Lookup with Map',
        prompt: 'Create a Map storing "JS" -> 101 and "TS" -> 202. Log map.get("TS") and map.size.',
        expectedOutput: '202\n2',
        starterCode: `const courses = new Map();\n// Set "JS" -> 101 and "TS" -> 202\n`,
        hints: ['courses.set("JS", 101); courses.set("TS", 202);'],
        solutionCode: `const courses = new Map();\ncourses.set("JS", 101);\ncourses.set("TS", 202);\nconsole.log(courses.get("TS"));\nconsole.log(courses.size);`,
        solutionExplanation:
          'Map supports any key type, preserves order, and gives O(1) .size tracking.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs 202 then 2',
            testCode: `logs[0] === '202' && logs[1] === '2'`,
            failHint: 'Log courses.get("TS") then courses.size.',
          },
        ],
      },
    ],
  },
  {
    id: 22,
    worldId: 3,
    title: 'Closures and Execution Context',
    shortDesc: 'Protect private state using lexical scope and closures.',
    scenario:
      'Build encapsulated counters, memoizers, and private wallets where internal variables stay unreachable from outside tampering.',
    expectedSummary: 'Leverage closures to preserve private lexical state across function calls.',
    visualId: 'callstack',
    completionXp: 50,
    concept: {
      summary:
        'A closure is created when an inner function remembers variables from its outer function even after the outer function has returned. That outer lexical environment stays alive as private state.',
      analogy:
        'Like a backpack carried by a returned function: it packs up the variables it needs from home and keeps them private wherever it goes.',
      whyItMatters:
        'Closures power React hooks, private module state, debouncing, and rate limiters.',
      exampleCode: `function makeCounter() {\n  let n = 0;\n  return () => ++n;\n}\nconst next = makeCounter();\nconsole.log(next(), next()); // 1 2`,
      exampleOutput: `1 2`,
    },
    challenges: [
      {
        id: 'l22-guided',
        difficulty: 'guided',
        title: 'Private Counter',
        prompt: 'Complete createCounter() so each call returns the incremented private count. Log 1, 2, 3.',
        expectedOutput: '1\n2\n3',
        starterCode: `function createCounter() {\n  let count = 0;\n  return function() {\n    // increment and return count\n  };\n}\nconst counter = createCounter();\nconsole.log(counter());\nconsole.log(counter());\nconsole.log(counter());`,
        hints: ['count++; return count;'],
        solutionCode: `function createCounter() {\n  let count = 0;\n  return function() {\n    count++;\n    return count;\n  };\n}\nconst counter = createCounter();\nconsole.log(counter());\nconsole.log(counter());\nconsole.log(counter());`,
        solutionExplanation:
          'count cannot be mutated directly from outside—only through the returned closure function.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 1, 2, 3',
            testCode: `logs.join(',') === '1,2,3'`,
            failHint: 'Increment and return count inside the returned function.',
          },
        ],
      },
      {
        id: 'l22-easy',
        difficulty: 'easy',
        title: 'Private Bank Balance',
        prompt: 'Implement deposit(amount) and getBalance() closing over balance = 100. Deposit 50 and log getBalance() (150).',
        expectedOutput: '150',
        starterCode: `function createWallet(initial) {\n  let balance = initial;\n  return {\n    deposit(amount) {\n      // add to balance\n    },\n    getBalance() {\n      // return balance\n    }\n  };\n}\nconst wallet = createWallet(100);\nwallet.deposit(50);\nconsole.log(wallet.getBalance());`,
        hints: ['balance += amount; and return balance;'],
        solutionCode: `function createWallet(initial) {\n  let balance = initial;\n  return {\n    deposit(amount) {\n      balance += amount;\n    },\n    getBalance() {\n      return balance;\n    }\n  };\n}\nconst wallet = createWallet(100);\nwallet.deposit(50);\nconsole.log(wallet.getBalance());`,
        solutionExplanation:
          'Both methods share the same closed-over balance variable, keeping it cleanly encapsulated.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 150',
            testCode: `logs.some(l => l.trim() === '150')`,
            failHint: 'Update balance in deposit and return it in getBalance.',
          },
        ],
      },
      {
        id: 'l22-medium',
        difficulty: 'medium',
        title: 'Run-Once Guard',
        prompt: 'Write once(fn) so fn runs only on the very first call. Call init() twice and log "Booted" only once.',
        expectedOutput: 'Booted',
        starterCode: `function once(fn) {\n  let called = false;\n  return function() {\n    // Only invoke fn if !called\n  };\n}\nconst init = once(() => console.log("Booted"));\ninit();\ninit();`,
        hints: ['if (!called) { called = true; return fn(); }'],
        solutionCode: `function once(fn) {\n  let called = false;\n  return function() {\n    if (!called) {\n      called = true;\n      return fn();\n    }\n  };\n}\nconst init = once(() => console.log("Booted"));\ninit();\ninit();`,
        solutionExplanation:
          'The closure remembers called = true across invocations so initialization runs safely just once.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Booted" exactly once',
            testCode: `logs.length === 1 && logs[0] === 'Booted'`,
            failHint: 'Flip called = true on the first invocation.',
          },
        ],
      },
      {
        id: 'l22-advanced',
        difficulty: 'advanced',
        title: 'Independent Closure Instances',
        prompt: 'Prove two counters keep separate private state: increment c1 twice and c2 once, logging "2 1".',
        expectedOutput: '2 1',
        starterCode: `function makeCounter() {\n  let n = 0;\n  return () => ++n;\n}\nconst c1 = makeCounter();\nconst c2 = makeCounter();\n// Call c1 twice, c2 once, log their values separated by space\n`,
        hints: ['c1(); const a = c1(); const b = c2(); console.log(a, b);'],
        solutionCode: `function makeCounter() {\n  let n = 0;\n  return () => ++n;\n}\nconst c1 = makeCounter();\nconst c2 = makeCounter();\nc1();\nconst a = c1();\nconst b = c2();\nconsole.log(a, b);`,
        solutionExplanation:
          'Every call to makeCounter() creates a brand-new lexical environment, so c1 and c2 never interfere.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs "2 1"',
            testCode: `logs.some(l => l.trim() === '2 1')`,
            failHint: 'Call c1 twice (2) and c2 once (1), then console.log both.',
          },
        ],
      },
    ],
  },
  {
    id: 23,
    worldId: 3,
    title: 'Local Storage',
    shortDesc: 'Persist user preferences and app data across browser refreshes.',
    scenario:
      'Use the isolated sandbox localStorage API to store strings, serialize objects with JSON, remove keys, and read back saved state safely.',
    expectedSummary: 'Save, load, parse, and clear persistent browser data.',
    completionXp: 50,
    concept: {
      summary:
        'localStorage persists key-value string pairs inside the browser even after the page closes. Always use JSON.stringify() when saving objects/arrays and JSON.parse() when reading them back.',
      analogy:
        'Like a persistent sticky note inside the user’s browser locker that stays there after refresh.',
      whyItMatters:
        'Your Level 24 Final Project uses localStorage to keep student tasks saved across reloads.',
      exampleCode: `localStorage.setItem("theme", "dark");\nconsole.log(localStorage.getItem("theme")); // dark`,
      exampleOutput: `dark`,
    },
    challenges: [
      {
        id: 'l23-guided',
        difficulty: 'guided',
        title: 'Save and Read a String',
        prompt: 'Store "AMTECH" under key "brand" using localStorage.setItem(), then read and log it with getItem().',
        expectedOutput: 'AMTECH',
        starterCode: `// Save "AMTECH" under "brand" and log it back\n`,
        hints: ['localStorage.setItem("brand", "AMTECH"); console.log(localStorage.getItem("brand"));'],
        solutionCode: `localStorage.setItem("brand", "AMTECH");\nconsole.log(localStorage.getItem("brand"));`,
        solutionExplanation:
          'setItem writes a key-value string; getItem returns the stored value or null if missing.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Stores "AMTECH" under key "brand"',
            testCode: `storage.brand === 'AMTECH'`,
            failHint: 'Call localStorage.setItem("brand", "AMTECH").',
          },
          {
            id: 't2',
            label: 'Logs "AMTECH"',
            testCode: `logs.some(l => l.trim() === 'AMTECH')`,
            failHint: 'Log localStorage.getItem("brand").',
          },
        ],
      },
      {
        id: 'l23-easy',
        difficulty: 'easy',
        title: 'Store an Object with JSON',
        prompt: 'Save prefs ({ theme: "dark", sound: false }) under "prefs" using JSON.stringify, parse it back, and log parsed.theme.',
        expectedOutput: 'dark',
        starterCode: `const prefs = { theme: "dark", sound: false };\n// Save with JSON.stringify, load with JSON.parse, log theme\n`,
        hints: ['localStorage.setItem("prefs", JSON.stringify(prefs));'],
        solutionCode: `const prefs = { theme: "dark", sound: false };\nlocalStorage.setItem("prefs", JSON.stringify(prefs));\nconst loaded = JSON.parse(localStorage.getItem("prefs"));\nconsole.log(loaded.theme);`,
        solutionExplanation:
          'Serializing via JSON preserves booleans, numbers, arrays, and nested objects cleanly.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Saves valid JSON under "prefs"',
            testCode: `Boolean(storage.prefs && JSON.parse(storage.prefs).theme === 'dark')`,
            failHint: 'Save JSON.stringify(prefs) under key "prefs".',
          },
          {
            id: 't2',
            label: 'Logs "dark"',
            testCode: `logs.some(l => l.trim() === 'dark')`,
            failHint: 'Parse and log loaded.theme.',
          },
        ],
      },
      {
        id: 'l23-medium',
        difficulty: 'medium',
        title: 'Remove a Stored Key',
        prompt: 'Save "temp" -> "123", remove it with removeItem("temp"), and log localStorage.getItem("temp") (null).',
        expectedOutput: 'null',
        starterCode: `localStorage.setItem("temp", "123");\n// Remove "temp" and log getItem("temp")\n`,
        hints: ['localStorage.removeItem("temp");'],
        solutionCode: `localStorage.setItem("temp", "123");\nlocalStorage.removeItem("temp");\nconsole.log(localStorage.getItem("temp"));`,
        solutionExplanation:
          'Reading a removed or missing key from localStorage always returns null.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Removes key "temp" and logs null',
            testCode: `storage.temp === undefined && logs.some(l => l.trim() === 'null')`,
            failHint: 'Call localStorage.removeItem("temp") and log getItem("temp").',
          },
        ],
      },
      {
        id: 'l23-advanced',
        difficulty: 'advanced',
        title: 'Append to Persisted Task List',
        prompt:
          'Read tasks from "tasks" (default to []), add "Ship app", save back as JSON, and log the updated array length (1).',
        expectedOutput: '1',
        starterCode: `const tasks = JSON.parse(localStorage.getItem("tasks")) || [];\n// Push "Ship app", save back to "tasks", log tasks.length\n`,
        hints: ['localStorage.setItem("tasks", JSON.stringify(tasks));'],
        solutionCode: `const tasks = JSON.parse(localStorage.getItem("tasks")) || [];\ntasks.push("Ship app");\nlocalStorage.setItem("tasks", JSON.stringify(tasks));\nconsole.log(tasks.length);`,
        solutionExplanation:
          'Read -> mutate -> serialize back is the exact persistence loop used in your Final Project!',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Persists ["Ship app"] in localStorage',
            testCode: `Boolean(storage.tasks && JSON.parse(storage.tasks).includes('Ship app'))`,
            failHint: 'Save the updated array with JSON.stringify.',
          },
          {
            id: 't2',
            label: 'Logs 1',
            testCode: `logs.some(l => l.trim() === '1')`,
            failHint: 'Log tasks.length after pushing.',
          },
        ],
      },
    ],
  },
  {
    id: 24,
    worldId: 3,
    title: 'Final Interactive Web Application',
    shortDesc: 'Ship a complete Task Manager using DOM, Events, Arrays, Objects, and Local Storage.',
    scenario:
      'Put everything together inside the dedicated Final Project Lab: live preview, HTML/CSS/JS tabs, and automated behavioral verification.',
    expectedSummary: 'Build add, toggle, delete, filter, and localStorage persistence.',
    completionXp: 100,
    isFinalProject: true,
    concept: {
      summary:
        'A real interactive web app connects state (an array of task objects), persistence (localStorage), events (click/submit), and rendering (updating the DOM whenever state changes).',
      analogy:
        'State is your single source of truth; the UI is simply a reflection of that state.',
      whyItMatters:
        'This exact architecture scales all the way to production React, Vue, and full-stack apps.',
      exampleCode: `function save() {\n  localStorage.setItem("amtech_tasks", JSON.stringify(tasks));\n}`,
      exampleOutput: `Live Interactive Task Manager`,
    },
    challenges: [],
  },
];
