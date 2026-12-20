import { Level } from '../types';

export const LEVELS_WORLD_2: Level[] = [
  {
    id: 9,
    worldId: 2,
    title: 'Arrays',
    shortDesc: 'Store ordered lists, access by index, and add or remove items.',
    scenario:
      'A course platform tracks enrolled modules in order. You need to inspect items, append new lessons, and slice out highlights without losing sequence.',
    expectedSummary: 'Index arrays cleanly and manipulate elements with push, pop, and slice.',
    visualId: 'arrays',
    completionXp: 50,
    concept: {
      summary:
        'Arrays hold ordered collections accessed by zero-based index (0, 1, 2...). .push() adds to the end, .pop() removes from the end, and .slice() returns a shallow copy without mutating the original.',
      analogy:
        'Think of an array like numbered lockers in a hallway starting at locker #0.',
      whyItMatters:
        'Lists of users, messages, products, tasks, and API records are all represented as arrays.',
      exampleCode: `const topics = ["HTML", "CSS", "JS"];\ntopics.push("React");\nconsole.log(topics[0], topics.length);`,
      exampleOutput: `HTML 4`,
    },
    challenges: [
      {
        id: 'l9-guided',
        difficulty: 'guided',
        title: 'First and Last Element',
        prompt: 'Log the first item and last item of stack separated by a space (HTML React).',
        expectedOutput: 'HTML React',
        starterCode: `const stack = ["HTML", "CSS", "JS", "React"];\n// Log first and last element using index and .length\n`,
        hints: ['Last index is always stack.length - 1.'],
        solutionCode: `const stack = ["HTML", "CSS", "JS", "React"];\nconsole.log(stack[0], stack[stack.length - 1]);`,
        solutionExplanation:
          'Using array.length - 1 works dynamically regardless of how many items are added or removed.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "HTML React"',
            testCode: `logs.some(l => l.trim() === 'HTML React')`,
            failHint: 'Print stack[0] and stack[stack.length - 1].',
          },
          {
            id: 't2',
            label: 'Uses .length or .at(-1)',
            testCode: `source.includes('.length') || source.includes('.at(-1)')`,
            failHint: 'Access the last item dynamically instead of hardcoding index 3.',
          },
        ],
      },
      {
        id: 'l9-easy',
        difficulty: 'easy',
        title: 'Append to Queue',
        prompt: 'Add "DOM" to the end of modules using .push(), then log the array length (3).',
        expectedOutput: '3',
        starterCode: `const modules = ["Loops", "Functions"];\n// Push "DOM" and log modules.length\n`,
        hints: ['modules.push("DOM"); console.log(modules.length);'],
        solutionCode: `const modules = ["Loops", "Functions"];\nmodules.push("DOM");\nconsole.log(modules.length);`,
        solutionExplanation:
          'Even though modules is declared with const, its contents can change because const locks the reference, not the array interior.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses push()',
            testCode: `source.includes('.push(')`,
            failHint: 'Add "DOM" with modules.push("DOM").',
          },
          {
            id: 't2',
            label: 'Logs 3',
            testCode: `logs.some(l => l.trim() === '3')`,
            failHint: 'Log modules.length after pushing.',
          },
        ],
      },
      {
        id: 'l9-medium',
        difficulty: 'medium',
        title: 'Safe Sublist with slice',
        prompt: 'Create topTwo containing the first 2 items of leaderboard without mutating leaderboard. Log topTwo and leaderboard.length (5).',
        expectedOutput: '["Asha","Vikram"]\n5',
        starterCode: `const leaderboard = ["Asha", "Vikram", "Neha", "Dev", "Zara"];\n// Use .slice(0, 2)\n`,
        hints: ['slice(start, end) excludes end and never modifies the original array.'],
        solutionCode: `const leaderboard = ["Asha", "Vikram", "Neha", "Dev", "Zara"];\nconst topTwo = leaderboard.slice(0, 2);\nconsole.log(topTwo);\nconsole.log(leaderboard.length);`,
        solutionExplanation:
          '.slice() returns a fresh array leaving the source intact—crucial for predictable state management.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs ["Asha","Vikram"] and preserves length 5',
            testCode: `logs[0]?.replace(/\\s/g, '') === '["Asha","Vikram"]' && logs[1]?.trim() === '5'`,
            failHint: 'Use leaderboard.slice(0, 2) so the original array still has 5 items.',
          },
        ],
      },
      {
        id: 'l9-advanced',
        difficulty: 'advanced',
        title: 'Reverse Without Mutating',
        prompt: 'Log a reversed copy of nums ([4,3,2,1]) AND verify the original nums is still [1,2,3,4].',
        expectedOutput: '[4,3,2,1]\n[1,2,3,4]',
        starterCode: `const nums = [1, 2, 3, 4];\n// Reverse a COPY of nums (e.g. [...nums].reverse())\n`,
        hints: ['Spread [...nums] first so .reverse() only mutates the copy.'],
        solutionCode: `const nums = [1, 2, 3, 4];\nconst rev = [...nums].reverse();\nconsole.log(rev);\nconsole.log(nums);`,
        solutionExplanation:
          'Array.prototype.reverse() mutates in place. Copying via [...nums] or .slice() prevents surprising side effects.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs reversed copy then original array',
            testCode: `logs[0]?.replace(/\\s/g, '') === '[4,3,2,1]' && logs[1]?.replace(/\\s/g, '') === '[1,2,3,4]'`,
            failHint: 'Copy nums before reversing so nums remains [1,2,3,4].',
          },
        ],
      },
    ],
  },
  {
    id: 10,
    worldId: 2,
    title: 'Array Methods',
    shortDesc: 'Transform, filter, search, and summarize data with map, filter, and reduce.',
    scenario:
      'Your analytics script receives student scores and cart items. Transform them declaratively with zero manual index counters.',
    expectedSummary: 'Chain .map(), .filter(), .find(), and .reduce() cleanly.',
    visualId: 'hof',
    completionXp: 50,
    concept: {
      summary:
        '.map() transforms every item into a new array of equal length. .filter() keeps only items matching a test. .reduce() collapses an array into a single value such as a sum or object.',
      analogy:
        'Imagine a factory conveyor belt: .filter() removes defective parts, .map() paints each good part, and .reduce() counts the final box total.',
      whyItMatters:
        'Modern frontend frameworks (React, Vue, Svelte) rely on .map() and .filter() on almost every screen.',
      exampleCode: `const nums = [1, 2, 3, 4];\nconst evensDoubled = nums.filter(n => n % 2 === 0).map(n => n * 2);\nconsole.log(evensDoubled); // [4, 8]`,
      exampleOutput: `[4,8]`,
    },
    challenges: [
      {
        id: 'l10-guided',
        difficulty: 'guided',
        title: 'Square Every Number',
        prompt: 'Use .map() to square every number in nums ([2, 3, 4]) and log [4,9,16].',
        expectedOutput: '[4,9,16]',
        starterCode: `const nums = [2, 3, 4];\n// Use nums.map(...)\n`,
        hints: ['const squared = nums.map(n => n * n);'],
        solutionCode: `const nums = [2, 3, 4];\nconst squared = nums.map(n => n * n);\nconsole.log(squared);`,
        solutionExplanation:
          '.map() calls your callback on every element and collects the returned results into a brand-new array.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses .map()',
            testCode: `source.includes('.map(')`,
            failHint: 'Transform nums using .map().',
          },
          {
            id: 't2',
            label: 'Logs [4,9,16]',
            testCode: `logs.some(l => l.replace(/\\s/g, '') === '[4,9,16]')`,
            failHint: 'Each item should be multiplied by itself.',
          },
        ],
      },
      {
        id: 'l10-easy',
        difficulty: 'easy',
        title: 'Filter Passing Scores',
        prompt: 'Use .filter() to keep only scores >= 60 and log the resulting array.',
        expectedOutput: '[72,88,60]',
        starterCode: `const scores = [45, 72, 58, 88, 60];\n// Filter scores >= 60\n`,
        hints: ['const passing = scores.filter(s => s >= 60);'],
        solutionCode: `const scores = [45, 72, 58, 88, 60];\nconst passing = scores.filter(s => s >= 60);\nconsole.log(passing);`,
        solutionExplanation:
          'Using >= ensures boundary score 60 is included in the passing list.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses .filter()',
            testCode: `source.includes('.filter(')`,
            failHint: 'Filter scores with .filter().',
          },
          {
            id: 't2',
            label: 'Logs [72,88,60]',
            testCode: `logs.some(l => l.replace(/\\s/g, '') === '[72,88,60]')`,
            failHint: 'Include scores greater than or equal to 60.',
          },
        ],
      },
      {
        id: 'l10-medium',
        difficulty: 'medium',
        title: 'Calculate Cart Total',
        prompt: 'Use .reduce() to sum the price property of all items in cart and log 1050.',
        expectedOutput: '1050',
        starterCode: `const cart = [\n  { item: "Mouse", price: 450 },\n  { item: "Keyboard", price: 500 },\n  { item: "Pad", price: 100 }\n];\n// Sum prices with .reduce()\n`,
        hints: ['cart.reduce((sum, entry) => sum + entry.price, 0)'],
        solutionCode: `const cart = [\n  { item: "Mouse", price: 450 },\n  { item: "Keyboard", price: 500 },\n  { item: "Pad", price: 100 }\n];\nconst total = cart.reduce((sum, entry) => sum + entry.price, 0);\nconsole.log(total);`,
        solutionExplanation:
          'Always pass an explicit initial value (0) when reducing an array of objects to a number.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses .reduce()',
            testCode: `source.includes('.reduce(')`,
            failHint: 'Aggregate the total using .reduce().',
          },
          {
            id: 't2',
            label: 'Logs 1050',
            testCode: `logs.some(l => l.trim() === '1050')`,
            failHint: '450 + 500 + 100 equals 1050.',
          },
        ],
      },
      {
        id: 'l10-advanced',
        difficulty: 'advanced',
        title: 'Chain Filter, Map, and Sort',
        prompt:
          'From students, keep those with score >= 80, extract their names, sort them alphabetically, and log the array.',
        expectedOutput: '["Ananya","Meera","Rohan"]',
        starterCode: `const students = [\n  { name: "Rohan", score: 85 },\n  { name: "Tara", score: 72 },\n  { name: "Meera", score: 94 },\n  { name: "Ananya", score: 80 }\n];\n// Chain filter -> map -> sort\n`,
        hints: [
          'students.filter(s => s.score >= 80).map(s => s.name).sort()',
        ],
        solutionCode: `const students = [\n  { name: "Rohan", score: 85 },\n  { name: "Tara", score: 72 },\n  { name: "Meera", score: 94 },\n  { name: "Ananya", score: 80 }\n];\nconst honors = students\n  .filter(s => s.score >= 80)\n  .map(s => s.name)\n  .sort();\nconsole.log(honors);`,
        solutionExplanation:
          'Chaining readable transformations expresses WHAT you want instead of HOW to loop.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs ["Ananya","Meera","Rohan"]',
            testCode: `logs.some(l => l.replace(/\\s/g, '') === '["Ananya","Meera","Rohan"]')`,
            failHint: 'Keep >= 80, map to name, and sort alphabetically.',
          },
          {
            id: 't2',
            label: 'Uses filter and map',
            testCode: `source.includes('.filter(') && source.includes('.map(')`,
            failHint: 'Chain .filter() and .map() together.',
          },
        ],
      },
    ],
  },
  {
    id: 11,
    worldId: 2,
    title: 'Objects and Properties',
    shortDesc: 'Model real-world entities with key-value pairs and methods.',
    scenario:
      'Every user profile, course record, and API response is structured as an object. Learn to read, update, inspect keys, and call methods.',
    expectedSummary: 'Build structured objects, mutate properties safely, and inspect keys/values.',
    visualId: 'objects',
    completionXp: 50,
    concept: {
      summary:
        'Objects group related data as key-value pairs. Use dot notation (user.name) for known keys, bracket notation (user[key]) for dynamic keys, and Object.keys() / Object.values() to inspect contents.',
      analogy:
        'Think of an object like a student ID card where each field label (name, id, branch) points directly to a value.',
      whyItMatters:
        'JSON APIs send almost everything as objects and arrays of objects.',
      exampleCode: `const user = { name: "Nisha", xp: 100 };\nuser.xp += 50;\nconsole.log(Object.keys(user), user.xp);`,
      exampleOutput: `["name","xp"] 150`,
    },
    challenges: [
      {
        id: 'l11-guided',
        difficulty: 'guided',
        title: 'Create a Course Object',
        prompt:
          'Create an object course with title: "JS World" and lessons: 24, then log course.title.',
        expectedOutput: 'JS World',
        starterCode: `// Create object course with title and lessons\n`,
        hints: ['const course = { title: "JS World", lessons: 24 };'],
        solutionCode: `const course = { title: "JS World", lessons: 24 };\nconsole.log(course.title);`,
        solutionExplanation:
          'Object literals wrap key: value pairs inside curly braces { }.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "JS World"',
            testCode: `logs.some(l => l.trim() === 'JS World')`,
            failHint: 'Log course.title.',
          },
          {
            id: 't2',
            label: 'Uses object syntax with title and lessons',
            testCode: `source.includes('title') && source.includes('lessons') && source.includes('{')`,
            failHint: 'Include both title and lessons properties on course.',
          },
        ],
      },
      {
        id: 'l11-easy',
        difficulty: 'easy',
        title: 'Dynamic Key Lookup',
        prompt:
          'Given const field = "role", read that property from member using bracket notation and log "Developer".',
        expectedOutput: 'Developer',
        starterCode: `const member = { name: "Arjun", role: "Developer" };\nconst field = "role";\n// Log member using bracket notation [field]\n`,
        hints: ['member.field looks for literal key "field"; use member[field].'],
        solutionCode: `const member = { name: "Arjun", role: "Developer" };\nconst field = "role";\nconsole.log(member[field]);`,
        solutionExplanation:
          'Bracket notation evaluates the variable inside [ ] first, returning member["role"].',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Developer"',
            testCode: `logs.some(l => l.trim() === 'Developer')`,
            failHint: 'Use console.log(member[field]);',
          },
          {
            id: 't2',
            label: 'Uses bracket notation',
            testCode: `source.includes('[field]')`,
            failHint: 'Access the dynamic key using member[field].',
          },
        ],
      },
      {
        id: 'l11-medium',
        difficulty: 'medium',
        title: 'Object Method with this',
        prompt:
          'Add an addXp(amount) method to player that increases this.xp by amount. Call player.addXp(50) and log player.xp (150).',
        expectedOutput: '150',
        starterCode: `const player = {\n  name: "Ria",\n  xp: 100,\n  addXp(amount) {\n    // update this.xp\n  }\n};\nplayer.addXp(50);\nconsole.log(player.xp);`,
        hints: ['Write this.xp += amount; inside addXp(amount).'],
        solutionCode: `const player = {\n  name: "Ria",\n  xp: 100,\n  addXp(amount) {\n    this.xp += amount;\n  }\n};\nplayer.addXp(50);\nconsole.log(player.xp);`,
        solutionExplanation:
          'Inside a regular object method, this refers to the object before the dot (player).',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 150',
            testCode: `logs.some(l => l.trim() === '150')`,
            failHint: 'Increase this.xp by amount inside addXp.',
          },
          {
            id: 't2',
            label: 'Uses this.xp',
            testCode: `source.includes('this.xp')`,
            failHint: 'Modify the object property using this.xp.',
          },
        ],
      },
      {
        id: 'l11-advanced',
        difficulty: 'advanced',
        title: 'Word Frequency Counter',
        prompt:
          'Count how many times each word appears in words using an object, and log the resulting object.',
        expectedOutput: '{"js":3,"css":1,"html":2}',
        starterCode: `const words = ["js", "html", "js", "css", "html", "js"];\nconst counts = {};\n// Count each word into counts\n\nconsole.log(counts);`,
        hints: ['counts[w] = (counts[w] || 0) + 1;'],
        solutionCode: `const words = ["js", "html", "js", "css", "html", "js"];\nconst counts = {};\nfor (const w of words) {\n  counts[w] = (counts[w] || 0) + 1;\n}\nconsole.log(counts);`,
        solutionExplanation:
          'The (counts[w] || 0) + 1 idiom cleanly initializes missing keys at 0 before incrementing.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Counts js: 3, html: 2, css: 1',
            testCode: `rawLogs.some(args => { const o = args[0]; return o && o.js === 3 && o.html === 2 && o.css === 1; })`,
            failHint: 'Log the counts object with js: 3, html: 2, and css: 1.',
          },
        ],
      },
    ],
  },
  {
    id: 12,
    worldId: 2,
    title: 'Destructuring and Spread',
    shortDesc: 'Unpack objects and arrays concisely and clone state immutably.',
    scenario:
      'Modern JavaScript teams avoid repetitive property access and accidental mutations using destructuring, spread (...), and rest parameters.',
    expectedSummary: 'Extract values with destructuring and merge/clone safely with spread.',
    completionXp: 50,
    concept: {
      summary:
        'Destructuring unpacks object properties or array elements directly into local variables. The spread operator (...) expands items into a new array or object copy, making immutable updates effortless.',
      analogy:
        'Destructuring is like unpacking a toolbox straight onto your bench so every tool you need is within reach.',
      whyItMatters:
        'Every React component, API handler, and config merger uses destructuring and spread daily.',
      exampleCode: `const user = { name: "Adi", role: "Lead" };\nconst { name } = user;\nconst updated = { ...user, xp: 300 };\nconsole.log(name, updated.xp);`,
      exampleOutput: `Adi 300`,
    },
    challenges: [
      {
        id: 'l12-guided',
        difficulty: 'guided',
        title: 'Unpack Object Fields',
        prompt:
          'Use object destructuring to extract title and year from book, then log "Clean Code (2008)".',
        expectedOutput: 'Clean Code (2008)',
        starterCode: `const book = { title: "Clean Code", year: 2008, pages: 464 };\n// Destructure title and year here\n\nconsole.log(\`\${title} (\${year})\`);`,
        hints: ['const { title, year } = book;'],
        solutionCode: `const book = { title: "Clean Code", year: 2008, pages: 464 };\nconst { title, year } = book;\nconsole.log(\`\${title} (\${year})\`);`,
        solutionExplanation:
          'Destructuring matches variable names directly to property keys on the right-hand object.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses object destructuring',
            testCode: `/const\\s*\\{[^}]*title[^}]*\\}\\s*=/.test(source) || /let\\s*\\{[^}]*title[^}]*\\}\\s*=/.test(source)`,
            failHint: 'Extract title and year using const { title, year } = book;',
          },
          {
            id: 't2',
            label: 'Logs "Clean Code (2008)"',
            testCode: `logs.some(l => l.trim() === 'Clean Code (2008)')`,
            failHint: 'Make sure title and year are extracted cleanly.',
          },
        ],
      },
      {
        id: 'l12-easy',
        difficulty: 'easy',
        title: 'Merge Arrays with Spread',
        prompt:
          'Combine frontend and backend into fullstack using the spread operator (...), then log fullstack.',
        expectedOutput: '["HTML","JS","Node","SQL"]',
        starterCode: `const frontend = ["HTML", "JS"];\nconst backend = ["Node", "SQL"];\n// Combine with [...frontend, ...backend]\n`,
        hints: ['const fullstack = [...frontend, ...backend];'],
        solutionCode: `const frontend = ["HTML", "JS"];\nconst backend = ["Node", "SQL"];\nconst fullstack = [...frontend, ...backend];\nconsole.log(fullstack);`,
        solutionExplanation:
          'Spread unpacks both arrays into a brand-new array without modifying either original.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses spread operator (...)',
            testCode: `source.includes('...')`,
            failHint: 'Merge using [...frontend, ...backend].',
          },
          {
            id: 't2',
            label: 'Logs ["HTML","JS","Node","SQL"]',
            testCode: `logs.some(l => l.replace(/\\s/g, '') === '["HTML","JS","Node","SQL"]')`,
            failHint: 'Ensure frontend items come before backend items.',
          },
        ],
      },
      {
        id: 'l12-medium',
        difficulty: 'medium',
        title: 'Immutable Settings Update',
        prompt:
          'Create nextConfig by spreading baseConfig and overriding theme to "dark". Log nextConfig.theme and baseConfig.theme.',
        expectedOutput: 'dark\nlight',
        starterCode: `const baseConfig = { theme: "light", fontSize: 14 };\n// Create nextConfig without mutating baseConfig\n`,
        hints: ['const nextConfig = { ...baseConfig, theme: "dark" };'],
        solutionCode: `const baseConfig = { theme: "light", fontSize: 14 };\nconst nextConfig = { ...baseConfig, theme: "dark" };\nconsole.log(nextConfig.theme);\nconsole.log(baseConfig.theme);`,
        solutionExplanation:
          'Later properties override earlier ones, leaving baseConfig completely untouched.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs dark then light',
            testCode: `logs[0] === 'dark' && logs[1] === 'light'`,
            failHint: 'nextConfig.theme should be dark while baseConfig.theme remains light.',
          },
          {
            id: 't2',
            label: 'Uses spread syntax',
            testCode: `source.includes('...baseConfig')`,
            failHint: 'Copy baseConfig with ...baseConfig.',
          },
        ],
      },
      {
        id: 'l12-advanced',
        difficulty: 'advanced',
        title: 'Rest Parameters Sum',
        prompt:
          'Write sumAll(...nums) using rest parameters so it accepts ANY number of arguments. Log sumAll(10, 20, 30) and sumAll(5, 15).',
        expectedOutput: '60\n20',
        starterCode: `function sumAll(...nums) {\n  // Return sum of all passed numbers\n}\nconsole.log(sumAll(10, 20, 30));\nconsole.log(sumAll(5, 15));`,
        hints: ['Inside sumAll, nums is a real array—use nums.reduce((a, b) => a + b, 0).'],
        solutionCode: `function sumAll(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconsole.log(sumAll(10, 20, 30));\nconsole.log(sumAll(5, 15));`,
        solutionExplanation:
          'Rest syntax (...nums) collects an indefinite list of arguments into a proper array.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs 60 and 20',
            testCode: `logs[0] === '60' && logs[1] === '20'`,
            failHint: 'sumAll(10,20,30) -> 60 and sumAll(5,15) -> 20.',
          },
          {
            id: 't2',
            label: 'Uses rest parameter',
            testCode: `source.includes('...nums') || source.includes('...')`,
            failHint: 'Use rest parameters (...nums) in the function signature.',
          },
        ],
      },
    ],
  },
  {
    id: 13,
    worldId: 2,
    title: 'Higher-Order Functions',
    shortDesc: 'Pass functions as arguments and return customized functions.',
    scenario:
      'Instead of duplicating logic, build flexible multiplier factories, predicate filters, and reusable function pipelines.',
    expectedSummary: 'Accept callbacks and return functions from other functions.',
    visualId: 'hof',
    completionXp: 50,
    concept: {
      summary:
        'Because functions are first-class values in JavaScript, a higher-order function can accept another function as an argument or return a brand-new function.',
      analogy:
        'Like a power drill with interchangeable bits—the drill stays the same, while the callback bit determines what job it performs.',
      whyItMatters:
        'Higher-order functions enable clean middleware, event handlers, decorators, and custom array helpers.',
      exampleCode: `const makeAdder = (x) => (y) => x + y;\nconst add10 = makeAdder(10);\nconsole.log(add10(5)); // 15`,
      exampleOutput: `15`,
    },
    challenges: [
      {
        id: 'l13-guided',
        difficulty: 'guided',
        title: 'Run a Callback Twice',
        prompt: 'Write applyTwice(fn, value) that calls fn on value, then calls fn again on that result. Log applyTwice(x => x + 3, 4).',
        expectedOutput: '10',
        starterCode: `function applyTwice(fn, value) {\n  // return fn(fn(value))\n}\nconsole.log(applyTwice(x => x + 3, 4));`,
        hints: ['Simply write: return fn(fn(value));'],
        solutionCode: `function applyTwice(fn, value) {\n  return fn(fn(value));\n}\nconsole.log(applyTwice(x => x + 3, 4));`,
        solutionExplanation:
          'applyTwice works for any function you hand it: 4 -> 7 -> 10.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 10',
            testCode: `logs.some(l => l.trim() === '10')`,
            failHint: 'fn(4) is 7, and fn(7) is 10.',
          },
        ],
      },
      {
        id: 'l13-easy',
        difficulty: 'easy',
        title: 'Multiplier Factory',
        prompt: 'Create makeMultiplier(factor) returning a function (n) => n * factor. Log triple(6) where triple = makeMultiplier(3).',
        expectedOutput: '18',
        starterCode: `function makeMultiplier(factor) {\n  // return a function that multiplies n by factor\n}\nconst triple = makeMultiplier(3);\nconsole.log(triple(6));`,
        hints: ['return (n) => n * factor;'],
        solutionCode: `function makeMultiplier(factor) {\n  return (n) => n * factor;\n}\nconst triple = makeMultiplier(3);\nconsole.log(triple(6));`,
        solutionExplanation:
          'The returned function remembers factor even after makeMultiplier has finished executing.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs 18',
            testCode: `logs.some(l => l.trim() === '18')`,
            failHint: 'triple(6) should return 18.',
          },
        ],
      },
      {
        id: 'l13-medium',
        difficulty: 'medium',
        title: 'Build Your Own myFilter',
        prompt: 'Implement myFilter(arr, predicate) using a loop (do NOT call .filter). Log myFilter([1,2,3,4,5], n => n > 3).',
        expectedOutput: '[4,5]',
        starterCode: `function myFilter(arr, predicate) {\n  const out = [];\n  // Loop through arr, push item if predicate(item) is true\n  return out;\n}\nconsole.log(myFilter([1, 2, 3, 4, 5], n => n > 3));`,
        hints: ['for (const item of arr) { if (predicate(item)) out.push(item); }'],
        solutionCode: `function myFilter(arr, predicate) {\n  const out = [];\n  for (const item of arr) {\n    if (predicate(item)) out.push(item);\n  }\n  return out;\n}\nconsole.log(myFilter([1, 2, 3, 4, 5], n => n > 3));`,
        solutionExplanation:
          'Rebuilding .filter() demystifies how callbacks work under the hood.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs [4,5]',
            testCode: `logs.some(l => l.replace(/\\s/g, '') === '[4,5]')`,
            failHint: 'Only items matching n > 3 (4 and 5) should be pushed.',
          },
          {
            id: 't2',
            label: 'Does not cheat with built-in .filter()',
            testCode: `!source.includes('.filter(')`,
            failHint: 'Implement the filtering logic with a loop and predicate(item).',
          },
        ],
      },
      {
        id: 'l13-advanced',
        difficulty: 'advanced',
        title: 'Function Composition',
        prompt: 'Write compose(f, g) returning (x) => f(g(x)). Combine double and addOne so console.log(doubleAfterAdd(4)) outputs 10.',
        expectedOutput: '10',
        starterCode: `const compose = (f, g) => (x) => {\n  // apply g first, then f\n};\nconst double = x => x * 2;\nconst addOne = x => x + 1;\nconst doubleAfterAdd = compose(double, addOne);\nconsole.log(doubleAfterAdd(4));`,
        hints: ['return f(g(x)); — addOne(4) gives 5, double(5) gives 10.'],
        solutionCode: `const compose = (f, g) => (x) => f(g(x));\nconst double = x => x * 2;\nconst addOne = x => x + 1;\nconst doubleAfterAdd = compose(double, addOne);\nconsole.log(doubleAfterAdd(4));`,
        solutionExplanation:
          'Function composition lets you snap tiny pure functions together like building blocks.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs 10',
            testCode: `logs.some(l => l.trim() === '10')`,
            failHint: 'Apply g(x) first (4+1=5), then f(5)=10.',
          },
        ],
      },
    ],
  },
  {
    id: 14,
    worldId: 2,
    title: 'DOM Manipulation',
    shortDesc: 'Select, update, style, and create HTML elements with JavaScript.',
    scenario:
      'Your Coding Studio provides a live sandboxed document containing #title, #card, #count, #btn, and #list. Update it dynamically with standard DOM APIs.',
    expectedSummary: 'Select elements, change textContent, toggle classes, and append children.',
    visualId: 'dom',
    completionXp: 50,
    concept: {
      summary:
        'The DOM (Document Object Model) represents HTML as a live tree of JavaScript objects. Methods like document.querySelector(), element.textContent, element.classList, and document.createElement() let you update the UI live.',
      analogy:
        'If HTML is the blueprint of a house, the DOM is the real 3D structure you can repaint, furnish, or expand while people live inside.',
      whyItMatters:
        'This is the bridge between JavaScript logic and everything users actually see on a web page.',
      exampleCode: `const title = document.querySelector("#title");\ntitle.textContent = "AMTECH Live";\ntitle.classList.add("active");`,
      exampleOutput: `DOM updated: #title text is "AMTECH Live"`,
    },
    challenges: [
      {
        id: 'l14-guided',
        difficulty: 'guided',
        title: 'Update Heading Text',
        prompt:
          'Select #title using document.querySelector("#title") (or getElementById), change its textContent to "DOM Mastered", and log title.textContent.',
        expectedOutput: 'DOM Mastered',
        starterCode: `const title = document.getElementById("title");\n// Set title.textContent = "DOM Mastered"\n\nconsole.log(title.textContent);`,
        hints: ['Assign title.textContent = "DOM Mastered";'],
        solutionCode: `const title = document.getElementById("title");\ntitle.textContent = "DOM Mastered";\nconsole.log(title.textContent);`,
        solutionExplanation:
          'Prefer textContent over innerHTML for plain text—it is faster and avoids XSS injection risks.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: '#title textContent is "DOM Mastered"',
            testCode: `dom.title.textContent === 'DOM Mastered'`,
            failHint: 'Update title.textContent directly.',
          },
          {
            id: 't2',
            label: 'Logs updated textContent',
            testCode: `logs.some(l => l.trim() === 'DOM Mastered')`,
            failHint: 'Keep console.log(title.textContent) after updating it.',
          },
        ],
      },
      {
        id: 'l14-easy',
        difficulty: 'easy',
        title: 'Toggle CSS Class',
        prompt:
          'Add class "highlighted" to #card using classList.add() and log card.classList.contains("highlighted").',
        expectedOutput: 'true',
        starterCode: `const card = document.querySelector("#card");\n// Add "highlighted" class and check with contains()\n`,
        hints: ['card.classList.add("highlighted");'],
        solutionCode: `const card = document.querySelector("#card");\ncard.classList.add("highlighted");\nconsole.log(card.classList.contains("highlighted"));`,
        solutionExplanation:
          'classList manages CSS classes cleanly without clobbering existing classes on the element.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: '#card contains class "highlighted"',
            testCode: `dom.card.classList.contains('highlighted')`,
            failHint: 'Call card.classList.add("highlighted").',
          },
          {
            id: 't2',
            label: 'Logs true',
            testCode: `logs.some(l => l.trim() === 'true')`,
            failHint: 'Log card.classList.contains("highlighted").',
          },
        ],
      },
      {
        id: 'l14-medium',
        difficulty: 'medium',
        title: 'Create and Append Element',
        prompt:
          'Create an <li> element with textContent "Learn DOM", append it to #list, and log list.children.length (1).',
        expectedOutput: '1',
        starterCode: `const list = document.getElementById("list");\n// Create <li>, set textContent, appendChild to list\n`,
        hints: [
          'const li = document.createElement("li"); li.textContent = "Learn DOM"; list.appendChild(li);',
        ],
        solutionCode: `const list = document.getElementById("list");\nconst li = document.createElement("li");\nli.textContent = "Learn DOM";\nlist.appendChild(li);\nconsole.log(list.children.length);`,
        solutionExplanation:
          'createElement builds a detached DOM node in memory; appendChild mounts it into the visible document tree.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: '#list has an <li> child with text "Learn DOM"',
            testCode: `listNode.children.length === 1 && listNode.children[0].tagName === 'LI' && listNode.children[0].textContent === 'Learn DOM'`,
            failHint: 'Create an li, set textContent to "Learn DOM", and append it to #list.',
          },
        ],
      },
      {
        id: 'l14-advanced',
        difficulty: 'advanced',
        title: 'Render Array into List',
        prompt:
          'Loop through items (["Plan", "Code", "Ship"]), create an <li> for each, append them to #list, and log the final child count (3).',
        expectedOutput: '3',
        starterCode: `const items = ["Plan", "Code", "Ship"];\nconst list = document.getElementById("list");\n// Render each item as an <li> inside list\n`,
        hints: ['Use for...of or forEach to createElement("li") and appendChild for each string.'],
        solutionCode: `const items = ["Plan", "Code", "Ship"];\nconst list = document.getElementById("list");\nfor (const text of items) {\n  const li = document.createElement("li");\n  li.textContent = text;\n  list.appendChild(li);\n}\nconsole.log(list.children.length);`,
        solutionExplanation:
          'Data-driven DOM rendering turns arrays directly into UI elements—the exact core pattern behind every modern web app.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Renders 3 <li> items matching Plan, Code, Ship',
            testCode: `listNode.children.map(c => c.textContent).join('|') === 'Plan|Code|Ship'`,
            failHint: 'Create one <li> per item in order and append to #list.',
          },
          {
            id: 't2',
            label: 'Logs 3',
            testCode: `logs.some(l => l.trim() === '3')`,
            failHint: 'Log list.children.length after the loop.',
          },
        ],
      },
    ],
  },
  {
    id: 15,
    worldId: 2,
    title: 'Events and Event Handling',
    shortDesc: 'Respond to clicks, bubbling, propagation, and user actions.',
    scenario:
      'Wire interactive event listeners on #btn and #card, track clicks accurately, and control event bubbling with stopPropagation().',
    expectedSummary: 'Register listeners with addEventListener and manage event bubbling.',
    visualId: 'bubbling',
    completionXp: 50,
    concept: {
      summary:
        'Events notify your code when users click, type, or submit forms. addEventListener() attaches handlers, and events bubble upward from target child to parent unless event.stopPropagation() stops them.',
      analogy:
        'Event bubbling is like ripples climbing up from a pebble dropped on the bottom floor—every parent container hears the click unless told to stop.',
      whyItMatters:
        'Understanding bubbling lets you build event delegation for huge lists and avoid double-firing nested click handlers.',
      exampleCode: `const btn = document.getElementById("btn");\nbtn.addEventListener("click", () => console.log("Clicked!"));\nbtn.click();`,
      exampleOutput: `Clicked!`,
    },
    challenges: [
      {
        id: 'l15-guided',
        difficulty: 'guided',
        title: 'Attach Click Listener',
        prompt: 'Attach a click listener to #btn that logs "Button clicked", then trigger btn.click().',
        expectedOutput: 'Button clicked',
        starterCode: `const btn = document.getElementById("btn");\n// Register click event listener and call btn.click()\n`,
        hints: ['btn.addEventListener("click", () => console.log("Button clicked"));'],
        solutionCode: `const btn = document.getElementById("btn");\nbtn.addEventListener("click", () => {\n  console.log("Button clicked");\n});\nbtn.click();`,
        solutionExplanation:
          'addEventListener keeps JavaScript cleanly separated from HTML and allows multiple handlers on the same element.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses addEventListener',
            testCode: `source.includes('addEventListener')`,
            failHint: 'Attach the handler via btn.addEventListener("click", ...).',
          },
          {
            id: 't2',
            label: 'Logs "Button clicked"',
            testCode: `logs.some(l => l.trim() === 'Button clicked')`,
            failHint: 'Trigger btn.click() so the handler runs.',
          },
        ],
      },
      {
        id: 'l15-easy',
        difficulty: 'easy',
        title: 'Live Click Counter',
        prompt:
          'Each click on #btn should increment a counter and update #count textContent. Trigger btn.click() twice and log countEl.textContent ("2").',
        expectedOutput: '2',
        starterCode: `const btn = document.getElementById("btn");\nconst countEl = document.getElementById("count");\nlet count = 0;\n// Wire listener, click twice, log countEl.textContent\n`,
        hints: ['Inside listener: count++; countEl.textContent = String(count);'],
        solutionCode: `const btn = document.getElementById("btn");\nconst countEl = document.getElementById("count");\nlet count = 0;\nbtn.addEventListener("click", () => {\n  count++;\n  countEl.textContent = String(count);\n});\nbtn.click();\nbtn.click();\nconsole.log(countEl.textContent);`,
        solutionExplanation:
          'State (count) drives the DOM (countEl.textContent)—a foundational UI pattern.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: '#count displays "2" after two clicks',
            testCode: `dom.count.textContent === '2'`,
            failHint: 'Update countEl.textContent inside the click listener and call btn.click() twice.',
          },
        ],
      },
      {
        id: 'l15-medium',
        difficulty: 'medium',
        title: 'Observe Event Bubbling',
        prompt:
          'Attach click listeners to #btn (logs "child") and parent #card (logs "parent"). Click #btn and verify both fire in bubble order.',
        expectedOutput: 'child\nparent',
        starterCode: `const card = document.getElementById("card");\nconst btn = document.getElementById("btn");\n// Attach click handlers on both, then click btn\n`,
        hints: ['Because #btn sits inside #card, clicking #btn fires "child" then bubbles to "parent".'],
        solutionCode: `const card = document.getElementById("card");\nconst btn = document.getElementById("btn");\nbtn.addEventListener("click", () => console.log("child"));\ncard.addEventListener("click", () => console.log("parent"));\nbtn.click();`,
        solutionExplanation:
          'DOM events bubble upward from the innermost clicked element up through its ancestors.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "child" then "parent"',
            testCode: `logs[0] === 'child' && logs[1] === 'parent'`,
            failHint: 'Make sure #btn logs "child", #card logs "parent", and call btn.click().',
          },
        ],
      },
      {
        id: 'l15-advanced',
        difficulty: 'advanced',
        title: 'Stop Propagation',
        prompt:
          'Same setup, but call e.stopPropagation() inside #btn listener so #card never fires. Only "child" should log.',
        expectedOutput: 'child',
        starterCode: `const card = document.getElementById("card");\nconst btn = document.getElementById("btn");\nbtn.addEventListener("click", (e) => {\n  // Stop bubbling here\n  console.log("child");\n});\ncard.addEventListener("click", () => console.log("parent"));\nbtn.click();`,
        hints: ['Call e.stopPropagation(); inside the #btn listener.'],
        solutionCode: `const card = document.getElementById("card");\nconst btn = document.getElementById("btn");\nbtn.addEventListener("click", (e) => {\n  e.stopPropagation();\n  console.log("child");\n});\ncard.addEventListener("click", () => console.log("parent"));\nbtn.click();`,
        solutionExplanation:
          'stopPropagation() halts upward bubbling—useful when a nested button (like Delete) sits inside a clickable card.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Logs only "child"',
            testCode: `logs.length === 1 && logs[0] === 'child'`,
            failHint: 'Call e.stopPropagation() so the parent handler does not run.',
          },
        ],
      },
    ],
  },
  {
    id: 16,
    worldId: 2,
    title: 'Debugging and Error Handling',
    shortDesc: 'Catch runtime errors gracefully with try, catch, finally, and throw.',
    scenario:
      'World 02 Finale! Corrupted JSON and invalid user input happen constantly in production. Shield your app with structured error handling.',
    expectedSummary: 'Handle exceptions cleanly using try/catch/finally and throw meaningful errors.',
    completionXp: 50,
    concept: {
      summary:
        'try runs risky code; catch intercepts any thrown error so the app recovers gracefully; finally runs cleanup regardless of success or failure. throw creates your own descriptive Error objects.',
      analogy:
        'try/catch is a safety harness: if a line slips, catch catches the fall cleanly instead of crashing the whole program.',
      whyItMatters:
        'Resilient web apps display helpful recovery messages instead of blank white screens.',
      exampleCode: `try {\n  JSON.parse("{broken");\n} catch (err) {\n  console.log("Recovered:", err.name);\n}`,
      exampleOutput: `Recovered: SyntaxError`,
    },
    challenges: [
      {
        id: 'l16-guided',
        difficulty: 'guided',
        title: 'Catch Invalid JSON',
        prompt:
          'Wrap JSON.parse("{bad}") in try/catch and log "Invalid JSON" inside the catch block.',
        expectedOutput: 'Invalid JSON',
        starterCode: `// Wrap JSON.parse("{bad}") safely in try / catch\n`,
        hints: ['try { JSON.parse("{bad}"); } catch (err) { console.log("Invalid JSON"); }'],
        solutionCode: `try {\n  JSON.parse("{bad}");\n} catch (err) {\n  console.log("Invalid JSON");\n}`,
        solutionExplanation:
          'Without try/catch, JSON.parse throws an uncaught SyntaxError and stops script execution.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses try and catch',
            testCode: `source.includes('try') && source.includes('catch')`,
            failHint: 'Wrap JSON.parse inside a try / catch block.',
          },
          {
            id: 't2',
            label: 'Logs "Invalid JSON"',
            testCode: `logs.some(l => l.trim() === 'Invalid JSON')`,
            failHint: 'Print "Invalid JSON" inside catch.',
          },
        ],
      },
      {
        id: 'l16-easy',
        difficulty: 'easy',
        title: 'Throw Custom Error',
        prompt:
          'Write divide(a, b) that throws new Error("Cannot divide by zero") if b === 0. Call it in try/catch with divide(10, 0) and log err.message.',
        expectedOutput: 'Cannot divide by zero',
        starterCode: `function divide(a, b) {\n  if (b === 0) {\n    // throw new Error(...)\n  }\n  return a / b;\n}\ntry {\n  console.log(divide(10, 0));\n} catch (err) {\n  console.log(err.message);\n}`,
        hints: ['throw new Error("Cannot divide by zero");'],
        solutionCode: `function divide(a, b) {\n  if (b === 0) {\n    throw new Error("Cannot divide by zero");\n  }\n  return a / b;\n}\ntry {\n  console.log(divide(10, 0));\n} catch (err) {\n  console.log(err.message);\n}`,
        solutionExplanation:
          'Throwing clear Error objects makes failures self-documenting and easy to handle upstream.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Logs "Cannot divide by zero"',
            testCode: `logs.some(l => l.trim() === 'Cannot divide by zero')`,
            failHint: 'Throw new Error("Cannot divide by zero") when b === 0.',
          },
        ],
      },
      {
        id: 'l16-medium',
        difficulty: 'medium',
        title: 'Cleanup with finally',
        prompt:
          'Use try/catch/finally so "caught" logs on error and "cleanup" ALWAYS logs afterwards.',
        expectedOutput: 'caught\ncleanup',
        starterCode: `try {\n  throw new Error("boom");\n} catch (err) {\n  // log "caught"\n}\n// add finally block logging "cleanup"\n`,
        hints: ['finally { console.log("cleanup"); }'],
        solutionCode: `try {\n  throw new Error("boom");\n} catch (err) {\n  console.log("caught");\n} finally {\n  console.log("cleanup");\n}`,
        solutionExplanation:
          'finally is ideal for hiding loading spinners or closing connections whether a request succeeded or failed.',
        xp: 20,
        tests: [
          {
            id: 't1',
            label: 'Uses finally block',
            testCode: `source.includes('finally')`,
            failHint: 'Add a finally { ... } block.',
          },
          {
            id: 't2',
            label: 'Logs "caught" then "cleanup"',
            testCode: `logs[0] === 'caught' && logs[1] === 'cleanup'`,
            failHint: 'Log caught inside catch and cleanup inside finally.',
          },
        ],
      },
      {
        id: 'l16-advanced',
        difficulty: 'advanced',
        title: 'Safe JSON Parser Helper',
        prompt:
          'Write safeParse(text, fallback) that returns parsed JSON or fallback if parsing fails. Log safeParse(\'{"ok":true}\', {}) and safeParse("oops", "default").',
        expectedOutput: '{"ok":true}\ndefault',
        starterCode: `function safeParse(text, fallback) {\n  // try JSON.parse, return fallback on error\n}\nconsole.log(safeParse('{"ok":true}', {}));\nconsole.log(safeParse("oops", "default"));`,
        hints: ['try { return JSON.parse(text); } catch { return fallback; }'],
        solutionCode: `function safeParse(text, fallback) {\n  try {\n    return JSON.parse(text);\n  } catch {\n    return fallback;\n  }\n}\nconsole.log(safeParse('{"ok":true}', {}));\nconsole.log(safeParse("oops", "default"));`,
        solutionExplanation:
          'safeParse is a real production utility used across localStorage wrappers and API clients.',
        xp: 30,
        tests: [
          {
            id: 't1',
            label: 'Returns parsed object then fallback "default"',
            testCode: `logs[0]?.replace(/\\s/g, '') === '{"ok":true}' && logs[1] === 'default'`,
            failHint: 'Return JSON.parse(text) inside try and fallback inside catch.',
          },
        ],
      },
    ],
  },
];
