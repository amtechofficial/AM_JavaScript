const KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
  'do', 'switch', 'case', 'break', 'continue', 'default', 'try', 'catch',
  'finally', 'throw', 'new', 'typeof', 'instanceof', 'in', 'of', 'async',
  'await', 'class', 'extends', 'super', 'this', 'import', 'export', 'from',
  'delete', 'void',
]);

const BOOLEANS = new Set(['true', 'false', 'null', 'undefined', 'NaN', 'Infinity']);

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/**
 * Lightweight single-pass JavaScript syntax highlighter.
 * Returns safe escaped HTML with token span classes.
 */
export function highlightJS(code: string): string {
  let out = '';
  let i = 0;
  const len = code.length;

  while (i < len) {
    const ch = code[i];
    const next = code[i + 1];

    // Single-line comment
    if (ch === '/' && next === '/') {
      let end = i + 2;
      while (end < len && code[end] !== '\n') end++;
      out += `<span class="tok-cmt">${escapeHtml(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }

    // Block comment
    if (ch === '/' && next === '*') {
      let end = i + 2;
      while (end < len && !(code[end] === '*' && code[end + 1] === '/')) end++;
      end = Math.min(end + 2, len);
      out += `<span class="tok-cmt">${escapeHtml(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }

    // Strings & template literals
    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      let end = i + 1;
      while (end < len) {
        if (code[end] === '\\') {
          end += 2;
          continue;
        }
        if (code[end] === quote) {
          end++;
          break;
        }
        end++;
      }
      out += `<span class="tok-str">${escapeHtml(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }

    // Numbers
    if (ch >= '0' && ch <= '9') {
      let end = i + 1;
      while (end < len && /[0-9._]/.test(code[end])) end++;
      out += `<span class="tok-num">${escapeHtml(code.slice(i, end))}</span>`;
      i = end;
      continue;
    }

    // Identifiers, keywords, booleans, function calls
    if (/[a-zA-Z_$]/.test(ch)) {
      let end = i + 1;
      while (end < len && /[a-zA-Z0-9_$]/.test(code[end])) end++;
      const word = code.slice(i, end);
      let look = end;
      while (look < len && code[look] === ' ') look++;

      if (KEYWORDS.has(word)) {
        out += `<span class="tok-kw">${word}</span>`;
      } else if (BOOLEANS.has(word)) {
        out += `<span class="tok-bool">${word}</span>`;
      } else if (code[look] === '(') {
        out += `<span class="tok-fn">${escapeHtml(word)}</span>`;
      } else {
        out += escapeHtml(word);
      }
      i = end;
      continue;
    }

    // Arrow and common operators
    if ('=<>!+-*/%&|?:'.includes(ch)) {
      out += `<span class="tok-op">${escapeHtml(ch)}</span>`;
      i++;
      continue;
    }

    out += escapeHtml(ch);
    i++;
  }

  // Ensure trailing newline renders properly in backdrop pre
  if (code.endsWith('\n')) {
    out += ' ';
  }

  return out;
}
