import { Level } from '../types';

export const LEVELS_WORLD_1: Level[] = [
  {
    id: 1,
    worldId: 1,
    title: 'Meet JavaScript',
    shortDesc: 'Send output to the console and speak directly to the browser engine.',
    scenario:
      'You just booted into the AMTECH Coding Studio. Your first mission is to verify your runtime by printing messages and simple expressions to the live console.',
    expectedSummary: 'Output exact text and computed results using console.log().',
    visualId: 'datatypes',
    completionXp: 50,
    concept: {
      summary:
        'JavaScript is the programming language that makes web pages think and respond. console.log() prints values to the output panel so you can inspect what your code actually produces.',
      analogy:
        'Think of console.log() like a diagnostic readout screen inside a spacecraft cockpit—it lets you see exact values at any moment while your program runs.',
      whyItMatters:
        'Every real developer uses the console daily to test assumptions, verify data from servers, and trace bugs before users ever see them.',
      exampleCode: `console.log("Hello, AMTECH!");\nconsole.log(20 + 25);\nconsole.log("Score:", 100);`,
      exampleOutput: `Hello, AMTECH!\n45\nScore: 100`,
    },
    challenges: [
      {
        id: 'l1-guided',
        difficulty: 'guided',
        title: 'First Transmission',
        prompt: 'Use console.log() to print the message: Hello JavaScript',
        expectedOutput: 'Hello JavaScript',
        starterCode: `// Print "Hello JavaScript" below using console.log\nconsole.log("");`,
        hints: [
          'Place the exact text inside the double quotes.',
          'Check capitalization: Hello JavaScript',
        ],
        solutionCode: `console.log("Hello JavaScript");`,
        solutionExplanation:
          'Passing a string literal inside console.log(...) tells JavaScript to evaluate the text and send it straight to the output stream.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Hello JavaScript"',
            testCode: `logs.some(l => l.trim() === 'Hello JavaScript')`,
            failHint: 'Make sure the console prints exactly: Hello JavaScript',
          },
        ],
      },
      {
        id: 'l1-easy',
        difficulty: 'easy',
        title: 'Multi-Line Boot Sequence',
        prompt:
          'Print three separate lines to the console: "Ready", "Set", and "Code".',
        expectedOutput: 'Ready\nSet\nCode',
        starterCode: `// Log three separate messages in order\n`,
        hints: [
          'Call console.log() three times—once for each word.',
          'Check that the order is Ready, then Set, then Code.',
        ],
        solutionCode: `console.log("Ready");\nconsole.log("Set");\nconsole.log("Code");`,
        solutionExplanation:
          'Each console.log() call emits one output entry in top-to-bottom execution order.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Outputs 3 lines',
            testCode: `logs.length >= 3`,
            failHint: 'Call console.log() three times to print each word on its own line.',
          },
          {
            id: 't2',
            label: 'Order is Ready, Set, Code',
            testCode: `logs[0]?.trim() === 'Ready' && logs[1]?.trim() === 'Set' && logs[2]?.trim() === 'Code'`,
            failHint: 'Verify exact spelling and order: Ready, Set, Code.',
          },
        ],
      },
      {
        id: 'l1-medium',
        difficulty: 'medium',
        title: 'Live Expression Evaluator',
        prompt:
          'Compute and log the total number of seconds in 2 hours (2 * 60 * 60). Do not hardcode 7200—let JavaScript calculate it.',
        expectedOutput: '7200',
        starterCode: `// Let JavaScript compute 2 * 60 * 60 and print the result\n`,
        hints: [
          'You can pass an arithmetic expression directly inside console.log().',
          'Try: console.log(2 * 60 * 60);',
        ],
        solutionCode: `console.log(2 * 60 * 60);`,
        solutionExplanation:
          'JavaScript evaluates the expression inside the parentheses first (7200), then hands the resulting number to console.log().',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Outputs 7200',
            testCode: `logs.some(l => l.trim() === '7200')`,
            failHint: 'Multiply 2 * 60 * 60 inside console.log().',
          },
          {
            id: 't2',
            label: 'Computes the expression instead of hardcoding',
            testCode: `source.includes('*')`,
            failHint: 'Use the multiplication operator (*) so JavaScript calculates it dynamically.',
          },
        ],
      },
      {
        id: 'l1-advanced',
        difficulty: 'advanced',
        title: 'Multi-Argument Status Line',
        prompt:
          'Use a single console.log() call with multiple comma-separated arguments to print "Level 1 XP: 50".',
        expectedOutput: 'Level 1 XP: 50',
        starterCode: `// Pass multiple values separated by commas into console.log\n`,
        hints: [
          'console.log("a", 1) automatically joins values with a single space.',
          'Try passing "Level", 1, "XP:", and 50.',
        ],
        solutionCode: `console.log("Level", 1, "XP:", 50);`,
        solutionExplanation:
          'console.log() accepts any number of arguments and separates them with spaces when printing—super handy for quick inspection of mixed text and numbers.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs "Level 1 XP: 50"',
            testCode: `logs.some(l => l.trim() === 'Level 1 XP: 50')`,
            failHint: 'Verify spacing and punctuation: Level 1 XP: 50',
          },
          {
            id: 't2',
            label: 'Uses multiple comma-separated arguments',
            testCode: `rawLogs.some(args => args.length >= 2)`,
            failHint: 'Pass at least two arguments separated by a comma inside console.log().',
          },
        ],
      },
    ],
  },
  {
    id: 2,
    worldId: 1,
    title: 'Variables — let, const, var',
    shortDesc: 'Store, label, and update values safely in memory.',
    scenario:
      'A campus event registration app needs to track a fixed event name while updating the current seat count as students check in.',
    expectedSummary: 'Choose const for fixed values and let for values that change.',
    visualId: 'declarations',
    completionXp: 50,
    concept: {
      summary:
        'Variables are named containers in memory. Use const when the binding should never be reassigned, and let when the value will change. Avoid var in modern code because it ignores block scope.',
      analogy:
        'const is a sealed engraved plaque (the reference stays fixed). let is a dry-erase whiteboard you can update whenever new data arrives.',
      whyItMatters:
        'Picking const by default prevents accidental overwrites in large codebases and makes your intent unmistakable to teammates.',
      exampleCode: `const appName = "AMTECH";\nlet seatsLeft = 40;\nseatsLeft = seatsLeft - 1;\nconsole.log(appName, seatsLeft);`,
      exampleOutput: `AMTECH 39`,
    },
    challenges: [
      {
        id: 'l2-guided',
        difficulty: 'guided',
        title: 'Seal Your Track Name',
        prompt:
          'Create a const variable named track with the value "JavaScript", then log it.',
        expectedOutput: 'JavaScript',
        starterCode: `// Declare const track = "JavaScript" and log it\n`,
        hints: [
          'Syntax: const track = "JavaScript";',
          'Then call console.log(track);',
        ],
        solutionCode: `const track = "JavaScript";\nconsole.log(track);`,
        solutionExplanation:
          'const locks the variable binding to "JavaScript", preventing accidental reassignment later in the program.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses const to declare track',
            testCode: `/\\bconst\\s+track\\b/.test(source)`,
            failHint: 'Use the const keyword to declare track.',
          },
          {
            id: 't2',
            label: 'Logs "JavaScript"',
            testCode: `logs.some(l => l.trim() === 'JavaScript')`,
            failHint: 'Log the variable track using console.log(track).',
          },
        ],
      },
      {
        id: 'l2-easy',
        difficulty: 'easy',
        title: 'Live Score Update',
        prompt:
          'Declare a let variable score starting at 10. Reassign it to add 25, then log the updated score (35).',
        expectedOutput: '35',
        starterCode: `let score = 10;\n// Add 25 to score and log the result\n`,
        hints: [
          'Use score = score + 25; or score += 25;',
          'Log score after updating it.',
        ],
        solutionCode: `let score = 10;\nscore += 25;\nconsole.log(score);`,
        solutionExplanation:
          'Because score was declared with let, we can update it with += and read the new value (35).',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Declares score with let',
            testCode: `/\\blet\\s+score\\b/.test(source)`,
            failHint: 'Keep score declared with let so it can be reassigned.',
          },
          {
            id: 't2',
            label: 'Logs 35',
            testCode: `logs.some(l => l.trim() === '35')`,
            failHint: 'Update score from 10 to 35 and log it.',
          },
        ],
      },
      {
        id: 'l2-medium',
        difficulty: 'medium',
        title: 'Swap Two Values',
        prompt:
          'Given let a = "red" and let b = "blue", swap their values without hardcoding strings directly into the swap, then log a and b (blue red).',
        expectedOutput: 'blue red',
        starterCode: `let a = "red";\nlet b = "blue";\n// Swap a and b below\n\nconsole.log(a, b);`,
        hints: [
          'Use a temporary variable: const temp = a; a = b; b = temp;',
          'Or use ES6 destructuring swap: [a, b] = [b, a];',
        ],
        solutionCode: `let a = "red";\nlet b = "blue";\n[a, b] = [b, a];\nconsole.log(a, b);`,
        solutionExplanation:
          'Both the temp-variable pattern and array destructuring [a, b] = [b, a] swap values cleanly without losing either original value.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "blue red"',
            testCode: `logs.some(l => l.trim() === 'blue red')`,
            failHint: 'After swapping, console.log(a, b) should print: blue red',
          },
          {
            id: 't2',
            label: 'Swaps programmatically (no hardcoded reassignment)',
            testCode: `!/a\\s*=\\s*['"]blue['"]/.test(source) && !/b\\s*=\\s*['"]red['"]/.test(source)`,
            failHint: 'Avoid setting a = "blue" directly—use a temporary variable or [a, b] = [b, a].',
          },
        ],
      },
      {
        id: 'l2-advanced',
        difficulty: 'advanced',
        title: 'Block Scope Fix',
        prompt:
          'Fix the code below so it prints "inside" from inside the block and "outside" from outside—using let instead of var.',
        expectedOutput: 'inside\noutside',
        starterCode: `var mode = "outside";\nif (true) {\n  var mode = "inside";\n  console.log(mode);\n}\nconsole.log(mode);`,
        hints: [
          'Replace var with let so the inner mode stays scoped to the if block.',
          'var leaks out of if blocks; let creates a separate block-scoped binding.',
        ],
        solutionCode: `let mode = "outside";\nif (true) {\n  let mode = "inside";\n  console.log(mode);\n}\nconsole.log(mode);`,
        solutionExplanation:
          'var is function-scoped, so redeclaring it inside an if block overwrites the outer variable. Switching to let isolates the inner block cleanly.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Does not use var',
            testCode: `!/\\bvar\\b/.test(source)`,
            failHint: 'Replace var declarations with let.',
          },
          {
            id: 't2',
            label: 'Logs "inside" then "outside"',
            testCode: `logs[0]?.trim() === 'inside' && logs[1]?.trim() === 'outside'`,
            failHint: 'The inner console.log should print "inside", and the outer one "outside".',
          },
        ],
      },
    ],
  },
  {
    id: 3,
    worldId: 1,
    title: 'Data Types',
    shortDesc: 'Distinguish strings, numbers, booleans, null, undefined, and objects.',
    scenario:
      'Form inputs often arrive as text instead of numbers. Your validation module must inspect types using typeof and convert values accurately.',
    expectedSummary: 'Identify JavaScript primitive types and convert between strings and numbers.',
    visualId: 'datatypes',
    completionXp: 50,
    concept: {
      summary:
        'JavaScript has seven primitive types (string, number, boolean, null, undefined, symbol, bigint) plus objects (including arrays and functions). The typeof operator reveals what kind of value you hold.',
      analogy:
        'Data types are like labeled storage bins—you should not try to do math on a text label when you need a real number.',
      whyItMatters:
        'Type mismatches cause classic web bugs like "10" + 5 producing "105" instead of 15.',
      exampleCode: `console.log(typeof "AMTECH"); // "string"\nconsole.log(typeof 42);       // "number"\nconsole.log(typeof true);     // "boolean"\nconsole.log(Number("42") + 8); // 50`,
      exampleOutput: `string\nnumber\nboolean\n50`,
    },
    challenges: [
      {
        id: 'l3-guided',
        difficulty: 'guided',
        title: 'Inspect Four Types',
        prompt:
          'Log the typeof for a string, a number, and a boolean—each on its own line.',
        expectedOutput: 'string\nnumber\nboolean',
        starterCode: `const title = "JS World";\nconst level = 3;\nconst active = true;\n\n// Log typeof title, typeof level, and typeof active\n`,
        hints: ['Use console.log(typeof title); for each variable.'],
        solutionCode: `const title = "JS World";\nconst level = 3;\nconst active = true;\n\nconsole.log(typeof title);\nconsole.log(typeof level);\nconsole.log(typeof active);`,
        solutionExplanation:
          'typeof returns a lowercase string naming the runtime type of the value.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs string, number, and boolean',
            testCode: `logs[0] === 'string' && logs[1] === 'number' && logs[2] === 'boolean'`,
            failHint: 'Print typeof title, typeof level, and typeof active in that order.',
          },
        ],
      },
      {
        id: 'l3-easy',
        difficulty: 'easy',
        title: 'Fix Text Addition',
        prompt:
          'Convert rawPrice ("250") into a real number, add tax (45), and log 295.',
        expectedOutput: '295',
        starterCode: `const rawPrice = "250";\nconst tax = 45;\n// Convert rawPrice to a number before adding tax\nconsole.log(rawPrice + tax);`,
        hints: ['Use Number(rawPrice) or parseInt(rawPrice, 10).'],
        solutionCode: `const rawPrice = "250";\nconst tax = 45;\nconsole.log(Number(rawPrice) + tax);`,
        solutionExplanation:
          'When + sees a string, JavaScript concatenates instead of adding. Wrapping rawPrice in Number() forces numeric addition (295).',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 295 (not "25045")',
            testCode: `logs.some(l => l.trim() === '295')`,
            failHint: 'Convert rawPrice with Number(rawPrice) before adding tax.',
          },
        ],
      },
      {
        id: 'l3-medium',
        difficulty: 'medium',
        title: 'Truthy vs Falsy Audit',
        prompt:
          'Log Boolean() of each of these values in order: "", "hi", 0, 1.',
        expectedOutput: 'false\ntrue\nfalse\ntrue',
        starterCode: `const samples = ["", "hi", 0, 1];\n// Log Boolean(value) for each item in samples\n`,
        hints: [
          'You can call Boolean(samples[0]) through samples[3], or loop with for...of.',
          'Empty string "" and 0 are falsy; non-empty strings and 1 are truthy.',
        ],
        solutionCode: `const samples = ["", "hi", 0, 1];\nfor (const item of samples) {\n  console.log(Boolean(item));\n}`,
        solutionExplanation:
          'JavaScript treats "", 0, null, undefined, NaN, and false as falsy. Everything else converts to true.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs false, true, false, true',
            testCode: `logs.join(',') === 'false,true,false,true'`,
            failHint: 'Print Boolean() for each element in order.',
          },
        ],
      },
      {
        id: 'l3-advanced',
        difficulty: 'advanced',
        title: 'The Famous null Quirk',
        prompt:
          'Log a clean message confirming whether emptyVal is strictly null using === (print true), and also print what typeof null returns.',
        expectedOutput: 'true\nobject',
        starterCode: `const emptyVal = null;\n// 1. Check strictly if emptyVal === null\n// 2. Log typeof emptyVal\n`,
        hints: [
          'First line: console.log(emptyVal === null);',
          'Second line: console.log(typeof emptyVal);',
        ],
        solutionCode: `const emptyVal = null;\nconsole.log(emptyVal === null);\nconsole.log(typeof emptyVal);`,
        solutionExplanation:
          'Due to a historic quirk from 1995, typeof null returns "object". Always check value === null directly when testing for null.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs true then object',
            testCode: `logs[0] === 'true' && logs[1] === 'object'`,
            failHint: 'First log emptyVal === null, then log typeof emptyVal.',
          },
          {
            id: 't2',
            label: 'Uses typeof and strict equality',
            testCode: `source.includes('===') && source.includes('typeof')`,
            failHint: 'Use both === and typeof in your solution.',
          },
        ],
      },
    ],
  },
  {
    id: 4,
    worldId: 1,
    title: 'Operators and Expressions',
    shortDesc: 'Compute values, compare strictly, and combine logical conditions.',
    scenario:
      'An e-commerce checkout calculates subtotal, discount, remainder groups, and free-shipping eligibility in real time.',
    expectedSummary: 'Apply arithmetic, modulo, strict equality, and logical operators accurately.',
    visualId: 'conditionals',
    completionXp: 50,
    concept: {
      summary:
        'Operators let you transform and test data. Arithmetic operators (+ - * / % **) crunch numbers, strict equality (===) compares value AND type, and logical operators (&& || !) combine rules.',
      analogy:
        'Think of === as a strict ID scanner that checks both photo and card type, whereas == guesses and lets mismatched types slip through.',
      whyItMatters:
        'Almost every business rule—pricing, discounts, permissions, game physics—boils down to combining clean expressions.',
      exampleCode: `const total = 120;\nconst isMember = true;\nconst freeShip = total >= 100 && isMember;\nconsole.log(freeShip, 17 % 5); // true 2`,
      exampleOutput: `true 2`,
    },
    challenges: [
      {
        id: 'l4-guided',
        difficulty: 'guided',
        title: 'Remainder Check',
        prompt:
          '29 students split into teams of 4. Use the modulo operator (%) to log how many students remain unassigned.',
        expectedOutput: '1',
        starterCode: `const students = 29;\nconst teamSize = 4;\n// Log the remainder\n`,
        hints: ['Use students % teamSize inside console.log().'],
        solutionCode: `const students = 29;\nconst teamSize = 4;\nconsole.log(students % teamSize);`,
        solutionExplanation:
          '29 divided by 4 is 7 full teams (28 students), leaving a remainder of 1.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 1',
            testCode: `logs.some(l => l.trim() === '1')`,
            failHint: '29 % 4 evaluates to 1.',
          },
          {
            id: 't2',
            label: 'Uses % operator',
            testCode: `source.includes('%')`,
            failHint: 'Use the modulo operator % instead of hardcoding 1.',
          },
        ],
      },
      {
        id: 'l4-easy',
        difficulty: 'easy',
        title: 'Strict Equality Guard',
        prompt:
          'Compare 5 and "5" using both == and ===, logging the loose result first and the strict result second.',
        expectedOutput: 'true\nfalse',
        starterCode: `// Compare 5 with "5" using == and ===\n`,
        hints: ['First log 5 == "5", then log 5 === "5".'],
        solutionCode: `console.log(5 == "5");\nconsole.log(5 === "5");`,
        solutionExplanation:
          '== coerces "5" into a number and returns true. === checks type too and correctly returns false.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs true then false',
            testCode: `logs[0] === 'true' && logs[1] === 'false'`,
            failHint: 'Log 5 == "5" first, then 5 === "5".',
          },
        ],
      },
      {
        id: 'l4-medium',
        difficulty: 'medium',
        title: 'Free Shipping Rule',
        prompt:
          'A user gets free shipping if cartTotal >= 500 OR hasPass is true, AND isBlocked is false. Log the boolean result for the given inputs (should be true).',
        expectedOutput: 'true',
        starterCode: `const cartTotal = 320;\nconst hasPass = true;\nconst isBlocked = false;\n// Combine conditions using ||, &&, and !\n`,
        hints: [
          'Wrap the OR group in parentheses: (cartTotal >= 500 || hasPass) && !isBlocked',
        ],
        solutionCode: `const cartTotal = 320;\nconst hasPass = true;\nconst isBlocked = false;\nconst freeShipping = (cartTotal >= 500 || hasPass) && !isBlocked;\nconsole.log(freeShipping);`,
        solutionExplanation:
          'Parentheses ensure || evaluates before &&. Without them, operator precedence can produce unexpected results.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs true',
            testCode: `logs[0] === 'true'`,
            failHint: 'Evaluate (cartTotal >= 500 || hasPass) && !isBlocked and log it.',
          },
          {
            id: 't2',
            label: 'Uses logical operators',
            testCode: `source.includes('||') && source.includes('&&') && source.includes('!')`,
            failHint: 'Combine the variables using ||, &&, and !.',
          },
        ],
      },
      {
        id: 'l4-advanced',
        difficulty: 'advanced',
        title: 'Discounted Final Total',
        prompt:
          'Apply a 15% discount to subtotal (1200) and then add 18% GST tax on the discounted price. Log the rounded final amount using Math.round().',
        expectedOutput: '1204',
        starterCode: `const subtotal = 1200;\n// 1. Apply 15% discount\n// 2. Add 18% tax on the discounted price\n// 3. Log Math.round(finalTotal)\n`,
        hints: [
          'Discounted price = subtotal * 0.85 (which is 1020).',
          'With 18% tax = discounted * 1.18 (1203.6 -> rounds to 1204).',
        ],
        solutionCode: `const subtotal = 1200;\nconst discounted = subtotal * 0.85;\nconst finalTotal = discounted * 1.18;\nconsole.log(Math.round(finalTotal));`,
        solutionExplanation:
          'Chaining clear intermediate variables keeps tax/discount math readable and bug-free.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs 1204',
            testCode: `logs.some(l => l.trim() === '1204')`,
            failHint: '1200 * 0.85 = 1020, and 1020 * 1.18 = 1203.6, which rounds to 1204.',
          },
          {
            id: 't2',
            label: 'Uses Math.round()',
            testCode: `source.includes('Math.round')`,
            failHint: 'Wrap the final total in Math.round().',
          },
        ],
      },
    ],
  },
  {
    id: 5,
    worldId: 1,
    title: 'Strings and Template Literals',
    shortDesc: 'Format dynamic text cleanly with backticks and string methods.',
    scenario:
      'Your student portal generates personalized certificates, clean URL slugs, and formatted email previews from messy user input.',
    expectedSummary: 'Transform text with trim/toLowerCase/replace and build template literals.',
    completionXp: 50,
    concept: {
      summary:
        'Template literals use backticks (`...`) and ${expression} placeholders to embed variables directly inside strings. Built-in methods like .trim(), .toUpperCase(), .slice(), and .replaceAll() reshape text without mutating the original string.',
      analogy:
        'Template literals are like mail-merge templates where JavaScript fills in the blanks cleanly on the fly.',
      whyItMatters:
        'Web apps spend huge effort cleaning user input, formatting messages, and building URLs—strings are everywhere.',
      exampleCode: `const name = "  Riya  ";\nconst clean = name.trim();\nconsole.log(\`Welcome, \${clean.toUpperCase()}!\`);`,
      exampleOutput: `Welcome, RIYA!`,
    },
    challenges: [
      {
        id: 'l5-guided',
        difficulty: 'guided',
        title: 'Personalized Greeting',
        prompt:
          'Use a template literal (backticks) to log: "Hello, Kabir! You earned 120 XP."',
        expectedOutput: 'Hello, Kabir! You earned 120 XP.',
        starterCode: `const student = "Kabir";\nconst xp = 120;\n// Log using backticks and \${}\n`,
        hints: [
          'Use backticks: `Hello, ${student}! You earned ${xp} XP.`',
        ],
        solutionCode: `const student = "Kabir";\nconst xp = 120;\nconsole.log(\`Hello, \${student}! You earned \${xp} XP.\`);`,
        solutionExplanation:
          'Template literals interpolate variables cleanly inside ${...} without messy + concatenation.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses template literal syntax',
            testCode: `source.includes('\`') && source.includes('\${')`,
            failHint: 'Use backticks and ${} interpolation instead of string concatenation.',
          },
          {
            id: 't2',
            label: 'Logs exact greeting',
            testCode: `logs.some(l => l.trim() === 'Hello, Kabir! You earned 120 XP.')`,
            failHint: 'Check punctuation and capitalization: Hello, Kabir! You earned 120 XP.',
          },
        ],
      },
      {
        id: 'l5-easy',
        difficulty: 'easy',
        title: 'Normalize Email Input',
        prompt:
          'Trim whitespace and convert rawEmail to lowercase, then log the cleaned email.',
        expectedOutput: 'student@amtech.edu',
        starterCode: `const rawEmail = "   Student@AMTECH.EDU  ";\n// Clean and log rawEmail\n`,
        hints: ['Chain .trim().toLowerCase() on rawEmail.'],
        solutionCode: `const rawEmail = "   Student@AMTECH.EDU  ";\nconsole.log(rawEmail.trim().toLowerCase());`,
        solutionExplanation:
          'Because .trim() returns a new string, you can chain .toLowerCase() directly onto its result.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "student@amtech.edu"',
            testCode: `logs.some(l => l.trim() === 'student@amtech.edu')`,
            failHint: 'Use rawEmail.trim().toLowerCase() to clean spaces and casing.',
          },
        ],
      },
      {
        id: 'l5-medium',
        difficulty: 'medium',
        title: 'URL Slug Builder',
        prompt:
          'Convert the headline into a URL-safe slug: trimmed, lowercase, with spaces replaced by hyphens (-).',
        expectedOutput: 'learn-javascript-fast',
        starterCode: `const headline = "  Learn JavaScript Fast  ";\n// Log: learn-javascript-fast\n`,
        hints: [
          'First trim() and toLowerCase().',
          'Then chain .replaceAll(" ", "-") or .split(" ").join("-").',
        ],
        solutionCode: `const headline = "  Learn JavaScript Fast  ";\nconst slug = headline.trim().toLowerCase().replaceAll(" ", "-");\nconsole.log(slug);`,
        solutionExplanation:
          'Method chaining builds a clean text-processing pipeline from left to right.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "learn-javascript-fast"',
            testCode: `logs.some(l => l.trim() === 'learn-javascript-fast')`,
            failHint: 'Trim, lowercase, and replace every space with a hyphen.',
          },
        ],
      },
      {
        id: 'l5-advanced',
        difficulty: 'advanced',
        title: 'Card Number Masker',
        prompt:
          'Mask the first 12 digits of card with asterisks (*) and keep only the last 4 visible using .slice() and .padStart().',
        expectedOutput: '************9012',
        starterCode: `const card = "4111222233339012";\n// Mask everything except the last 4 digits\n`,
        hints: [
          'Extract the last 4 digits with card.slice(-4).',
          'Pad the start to card.length (16) using .padStart(card.length, "*").',
        ],
        solutionCode: `const card = "4111222233339012";\nconst masked = card.slice(-4).padStart(card.length, "*");\nconsole.log(masked);`,
        solutionExplanation:
          '.slice(-4) pulls the tail cleanly regardless of card length, and .padStart() fills the front with mask characters.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs "************9012"',
            testCode: `logs.some(l => l.trim() === '************9012')`,
            failHint: 'Result should have 12 asterisks followed by 9012.',
          },
          {
            id: 't2',
            label: 'Uses slice()',
            testCode: `source.includes('slice')`,
            failHint: 'Use card.slice(-4) instead of hardcoding the masked string.',
          },
        ],
      },
    ],
  },
  {
    id: 6,
    worldId: 1,
    title: 'Conditional Statements',
    shortDesc: 'Branch program execution with if, else if, else, and ternary logic.',
    scenario:
      'A university grading engine assigns letter grades, flags attendance warnings, and switches status messages based on student scores.',
    expectedSummary: 'Write clean branching logic covering every boundary condition.',
    visualId: 'conditionals',
    completionXp: 50,
    concept: {
      summary:
        'Conditionals let your code choose different paths based on true/false expressions. Order conditions from most specific to broadest so earlier checks do not swallow later branches.',
      analogy:
        'Like a train track switch—depending on the signal, your program routes execution down one exact track and skips the others.',
      whyItMatters:
        'Without conditionals, software can only run the same script every time. Decision-making creates interactivity.',
      exampleCode: `const score = 84;\nif (score >= 90) {\n  console.log("A");\n} else if (score >= 75) {\n  console.log("B");\n} else {\n  console.log("C");\n}`,
      exampleOutput: `B`,
    },
    challenges: [
      {
        id: 'l6-guided',
        difficulty: 'guided',
        title: 'Pass or Retry',
        prompt:
          'Check if score >= 50. If true, log "Pass"; otherwise log "Retry".',
        expectedOutput: 'Pass',
        starterCode: `const score = 72;\n// Write an if / else statement\n`,
        hints: [
          'if (score >= 50) { console.log("Pass"); } else { console.log("Retry"); }',
        ],
        solutionCode: `const score = 72;\nif (score >= 50) {\n  console.log("Pass");\n} else {\n  console.log("Retry");\n}`,
        solutionExplanation:
          'Only one branch runs: because 72 >= 50 is true, JavaScript prints "Pass" and skips the else block.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses conditional branching',
            testCode: `/\\bif\\s*\\(|\\?/.test(source)`,
            failHint: 'Use an if/else statement or ternary operator.',
          },
          {
            id: 't2',
            label: 'Logs "Pass" for score 72',
            testCode: `logs.some(l => l.trim() === 'Pass')`,
            failHint: 'Since score is 72, the output should be Pass.',
          },
        ],
      },
      {
        id: 'l6-easy',
        difficulty: 'easy',
        title: 'Even or Odd Classifier',
        prompt:
          'Use the modulo operator and a ternary operator (? :) to log "Odd" for num = 17 (or "Even" if divisible by 2).',
        expectedOutput: 'Odd',
        starterCode: `const num = 17;\n// Use a ternary: num % 2 === 0 ? "Even" : "Odd"\n`,
        hints: ['Store or log: num % 2 === 0 ? "Even" : "Odd"'],
        solutionCode: `const num = 17;\nconsole.log(num % 2 === 0 ? "Even" : "Odd");`,
        solutionExplanation:
          'The ternary operator condenses a simple two-way value choice into a single clean expression.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Odd"',
            testCode: `logs.some(l => l.trim() === 'Odd')`,
            failHint: '17 % 2 is 1, so it should log Odd.',
          },
          {
            id: 't2',
            label: 'Uses ternary operator',
            testCode: `source.includes('?') && source.includes(':')`,
            failHint: 'Use the ternary operator (? :) for this concise check.',
          },
        ],
      },
      {
        id: 'l6-medium',
        difficulty: 'medium',
        title: 'Multi-Tier Grader',
        prompt:
          'Write an if / else if / else ladder for marks = 88: >=90 "A", >=80 "B", >=70 "C", else "D". Log the letter.',
        expectedOutput: 'B',
        starterCode: `const marks = 88;\n// Grade marks and log A, B, C, or D\n`,
        hints: [
          'Check highest threshold (>= 90) first so 88 hits the >= 80 branch.',
        ],
        solutionCode: `const marks = 88;\nif (marks >= 90) {\n  console.log("A");\n} else if (marks >= 80) {\n  console.log("B");\n} else if (marks >= 70) {\n  console.log("C");\n} else {\n  console.log("D");\n}`,
        solutionExplanation:
          'JavaScript stops at the first matching condition in an else-if ladder.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "B"',
            testCode: `logs.some(l => l.trim() === 'B')`,
            failHint: 'For marks = 88, log B.',
          },
          {
            id: 't2',
            label: 'Uses else if chain',
            testCode: `source.includes('else if')`,
            failHint: 'Use else if branches to handle A, B, C, and D.',
          },
        ],
      },
      {
        id: 'l6-advanced',
        difficulty: 'advanced',
        title: 'Leap Year Logic',
        prompt:
          'A year is a leap year if divisible by 400, OR (divisible by 4 AND not divisible by 100). Log the boolean result for year = 2024 and year = 1900.',
        expectedOutput: 'true\nfalse',
        starterCode: `function isLeap(year) {\n  // Return true or false\n}\nconsole.log(isLeap(2024));\nconsole.log(isLeap(1900));`,
        hints: [
          'return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);',
        ],
        solutionCode: `function isLeap(year) {\n  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);\n}\nconsole.log(isLeap(2024));\nconsole.log(isLeap(1900));`,
        solutionExplanation:
          '1900 is divisible by 100 but not 400, so it is NOT a leap year. 2024 is divisible by 4 and not 100, so it IS.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs true for 2024 and false for 1900',
            testCode: `logs[0] === 'true' && logs[1] === 'false'`,
            failHint: '2024 should print true; 1900 should print false.',
          },
          {
            id: 't2',
            label: 'Checks divisibility by 400, 100, and 4',
            testCode: `source.includes('400') && source.includes('100') && source.includes('%')`,
            failHint: 'Include the century rule (% 100 and % 400).',
          },
        ],
      },
    ],
  },
  {
    id: 7,
    worldId: 1,
    title: 'Loops and Iteration',
    shortDesc: 'Automate repetitive tasks with for, while, and for...of loops.',
    scenario:
      'Instead of copying the same line 100 times, you will iterate through sequences, accumulate totals, and filter patterns automatically.',
    expectedSummary: 'Write loops that initialize, check conditions, update cleanly, and terminate.',
    visualId: 'loops',
    completionXp: 50,
    concept: {
      summary:
        'A loop repeats a block of code while a condition remains true. Use for loops when you know the count, while loops when waiting on a condition, and for...of when reading items in an array or string.',
      analogy:
        'Like a metronome running one beat at a time—initialize, check if beats remain, run the code, advance the counter, repeat until done.',
      whyItMatters:
        'Loops power everything from rendering product feeds to running game frames and processing thousands of records in milliseconds.',
      exampleCode: `let sum = 0;\nfor (let i = 1; i <= 5; i++) {\n  sum += i;\n}\nconsole.log(sum); // 15`,
      exampleOutput: `15`,
    },
    challenges: [
      {
        id: 'l7-guided',
        difficulty: 'guided',
        title: 'Count 1 to 5',
        prompt: 'Use a for loop to print the numbers 1, 2, 3, 4, and 5.',
        expectedOutput: '1\n2\n3\n4\n5',
        starterCode: `// Loop from i = 1 to i <= 5 and log i\n`,
        hints: ['for (let i = 1; i <= 5; i++) { console.log(i); }'],
        solutionCode: `for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}`,
        solutionExplanation:
          'The loop starts at 1, checks i <= 5 before each pass, logs i, and increments i with i++.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses a loop',
            testCode: `/\\b(for|while)\\b/.test(source)`,
            failHint: 'Write a for or while loop rather than 5 separate console.log lines.',
          },
          {
            id: 't2',
            label: 'Logs 1 through 5',
            testCode: `logs.join(',') === '1,2,3,4,5'`,
            failHint: 'Output should be 1, 2, 3, 4, 5 on separate lines.',
          },
        ],
      },
      {
        id: 'l7-easy',
        difficulty: 'easy',
        title: 'Sum of Multiples',
        prompt: 'Using a loop, compute and log the sum of all even numbers from 2 to 20 inclusive (110).',
        expectedOutput: '110',
        starterCode: `let total = 0;\n// Add even numbers 2, 4, ..., 20 to total\n\nconsole.log(total);`,
        hints: ['Step by 2: for (let i = 2; i <= 20; i += 2) { total += i; }'],
        solutionCode: `let total = 0;\nfor (let i = 2; i <= 20; i += 2) {\n  total += i;\n}\nconsole.log(total);`,
        solutionExplanation:
          'Stepping i by 2 guarantees only even numbers are visited—cleaner and twice as fast.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 110',
            testCode: `logs.some(l => l.trim() === '110')`,
            failHint: '2+4+6+8+10+12+14+16+18+20 equals 110.',
          },
          {
            id: 't2',
            label: 'Uses a loop',
            testCode: `/\\b(for|while)\\b/.test(source)`,
            failHint: 'Calculate the sum using a loop.',
          },
        ],
      },
      {
        id: 'l7-medium',
        difficulty: 'medium',
        title: 'Countdown with while',
        prompt: 'Use a while loop to count down from 3 to 1, then log "Launch!".',
        expectedOutput: '3\n2\n1\nLaunch!',
        starterCode: `let t = 3;\n// Count down while t > 0, then log "Launch!"\n`,
        hints: ['Remember to decrement t-- inside the while loop so it terminates!'],
        solutionCode: `let t = 3;\nwhile (t > 0) {\n  console.log(t);\n  t--;\n}\nconsole.log("Launch!");`,
        solutionExplanation:
          'Every while loop needs a state update that moves it toward becoming false.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses a while loop',
            testCode: `/\\bwhile\\b/.test(source)`,
            failHint: 'Use a while loop for the countdown.',
          },
          {
            id: 't2',
            label: 'Outputs 3, 2, 1, Launch!',
            testCode: `logs.join('|') === '3|2|1|Launch!'`,
            failHint: 'Check exact order: 3, 2, 1, then Launch!',
          },
        ],
      },
      {
        id: 'l7-advanced',
        difficulty: 'advanced',
        title: 'Classic FizzBuzz (1–15)',
        prompt:
          'Loop from 1 to 15. Log "FizzBuzz" for multiples of both 3 and 5, "Fizz" for 3, "Buzz" for 5, otherwise the number.',
        expectedOutput: '1, 2, Fizz, 4, Buzz, ... FizzBuzz',
        starterCode: `for (let i = 1; i <= 15; i++) {\n  // Check divisibility by 15 first!\n}\n`,
        hints: [
          'Check i % 15 === 0 (or i % 3 === 0 && i % 5 === 0) before checking 3 or 5 individually.',
        ],
        solutionCode: `for (let i = 1; i <= 15; i++) {\n  if (i % 15 === 0) console.log("FizzBuzz");\n  else if (i % 3 === 0) console.log("Fizz");\n  else if (i % 5 === 0) console.log("Buzz");\n  else console.log(i);\n}`,
        solutionExplanation:
          'Checking the combined condition (15) first avoids accidentally printing only "Fizz" for 15.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Prints 15 lines matching FizzBuzz',
            testCode: `logs.join(',') === '1,2,Fizz,4,Buzz,Fizz,7,8,Fizz,Buzz,11,Fizz,13,14,FizzBuzz'`,
            failHint: 'Verify line 3 is Fizz, 5 is Buzz, and 15 is FizzBuzz.',
          },
        ],
      },
    ],
  },
  {
    id: 8,
    worldId: 1,
    title: 'Functions and Scope',
    shortDesc: 'Package reusable logic into named and arrow functions with clean scope.',
    scenario:
      'World 01 Finale! You are organizing utility logic into clean, testable functions that accept parameters, return values, and keep internal variables safely scoped.',
    expectedSummary: 'Declare functions, pass parameters, return values, and respect local scope.',
    visualId: 'callstack',
    completionXp: 50,
    concept: {
      summary:
        'Functions turn repeated logic into reusable building blocks. They take input parameters, run inside their own local scope (pushed onto the call stack), and hand back a result with return.',
      analogy:
        'Think of a function like a coffee machine: give it beans and water (arguments), it runs an internal process, and hands back espresso (return value).',
      whyItMatters:
        'Returning values instead of only calling console.log() lets you compose functions together to build real applications.',
      exampleCode: `const square = (n) => n * n;\nconsole.log(square(6)); // 36\nconsole.log(square(9)); // 81`,
      exampleOutput: `36\n81`,
    },
    challenges: [
      {
        id: 'l8-guided',
        difficulty: 'guided',
        title: 'Write a Greeting Function',
        prompt:
          'Create a function greet(name) that RETURNS "Hello, <name>!". Call it with "Maya" and log the result.',
        expectedOutput: 'Hello, Maya!',
        starterCode: `function greet(name) {\n  // return a greeting string\n}\nconsole.log(greet("Maya"));`,
        hints: ['Use return `Hello, ${name}!`; inside greet.'],
        solutionCode: `function greet(name) {\n  return \`Hello, \${name}!\`;\n}\nconsole.log(greet("Maya"));`,
        solutionExplanation:
          'Returning the string makes greet() reusable anywhere—not just for printing to the console.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses return inside function',
            testCode: `source.includes('return')`,
            failHint: 'Use the return keyword inside greet().',
          },
          {
            id: 't2',
            label: 'Logs "Hello, Maya!"',
            testCode: `logs.some(l => l.trim() === 'Hello, Maya!')`,
            failHint: 'Make sure greet("Maya") returns "Hello, Maya!".',
          },
        ],
      },
      {
        id: 'l8-easy',
        difficulty: 'easy',
        title: 'Arrow Function Converter',
        prompt:
          'Write an arrow function cToF that converts Celsius to Fahrenheit (c * 9 / 5 + 32). Log cToF(0) and cToF(100).',
        expectedOutput: '32\n212',
        starterCode: `// Define arrow function cToF = (c) => ...\n\nconsole.log(cToF(0));\nconsole.log(cToF(100));`,
        hints: ['const cToF = (c) => (c * 9) / 5 + 32;'],
        solutionCode: `const cToF = (c) => (c * 9) / 5 + 32;\nconsole.log(cToF(0));\nconsole.log(cToF(100));`,
        solutionExplanation:
          'Single-expression arrow functions implicitly return the computed result—ideal for clean math helpers.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses arrow function syntax',
            testCode: `source.includes('=>')`,
            failHint: 'Define cToF using => arrow function syntax.',
          },
          {
            id: 't2',
            label: 'Logs 32 and 212',
            testCode: `logs[0] === '32' && logs[1] === '212'`,
            failHint: '0°C is 32°F and 100°C is 212°F.',
          },
        ],
      },
      {
        id: 'l8-medium',
        difficulty: 'medium',
        title: 'Default Parameters',
        prompt:
          'Write calculatePrice(price, taxRate = 0.1) returning price + price * taxRate. Log calculatePrice(100) and calculatePrice(100, 0.2).',
        expectedOutput: '110\n120',
        starterCode: `// Add default parameter taxRate = 0.1\nfunction calculatePrice(price, taxRate = 0.1) {\n  \n}\nconsole.log(calculatePrice(100));\nconsole.log(calculatePrice(100, 0.2));`,
        hints: ['return price + price * taxRate;'],
        solutionCode: `function calculatePrice(price, taxRate = 0.1) {\n  return price + price * taxRate;\n}\nconsole.log(calculatePrice(100));\nconsole.log(calculatePrice(100, 0.2));`,
        solutionExplanation:
          'Default parameters supply a clean fallback whenever the caller omits an optional argument.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 110 then 120',
            testCode: `logs[0] === '110' && logs[1] === '120'`,
            failHint: 'With default 0.1 tax, 100 -> 110. With 0.2 tax, 100 -> 120.',
          },
        ],
      },
      {
        id: 'l8-advanced',
        difficulty: 'advanced',
        title: 'Factorial Helper',
        prompt:
          'Write a function factorial(n) that computes n! (e.g. 5! = 5*4*3*2*1 = 120) and log factorial(5) and factorial(0) (which is 1).',
        expectedOutput: '120\n1',
        starterCode: `function factorial(n) {\n  // Compute n! using a loop or recursion\n}\nconsole.log(factorial(5));\nconsole.log(factorial(0));`,
        hints: [
          'Start result = 1, loop i from 2 to n multiplying result *= i, then return result.',
          'When n is 0, the loop does not run so result stays 1.',
        ],
        solutionCode: `function factorial(n) {\n  let result = 1;\n  for (let i = 2; i <= n; i++) {\n    result *= i;\n  }\n  return result;\n}\nconsole.log(factorial(5));\nconsole.log(factorial(0));`,
        solutionExplanation:
          'Both iterative and recursive solutions work seamlessly—initializing result = 1 automatically handles the base case factorial(0) === 1.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs 120 and 1',
            testCode: `logs[0] === '120' && logs[1] === '1'`,
            failHint: 'factorial(5) should return 120 and factorial(0) should return 1.',
          },
          {
            id: 't2',
            label: 'Defines a reusable function',
            testCode: `source.includes('factorial') && source.includes('return')`,
            failHint: 'Keep your computation inside factorial(n) and return the result.',
          },
        ],
      },
    ],
  },
];
