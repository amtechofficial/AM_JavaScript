import { BugChallenge } from '../types';

export const BUG_CHALLENGES: BugChallenge[] = [
  {
    id: 'bug-1',
    level: 'beginner',
    title: 'Assignment in Condition',
    topic: 'Operators',
    description:
      'The access check always prints "Access granted" even when role is "guest". Find and fix the subtle operator bug.',
    expectedOutput: 'Access denied',
    brokenCode: `const role = "guest";\nif (role = "admin") {\n  console.log("Access granted");\n} else {\n  console.log("Access denied");\n}`,
    hints: [
      'Look carefully at the single = inside the if condition.',
      'Use === to compare values instead of assigning them.',
    ],
    solutionCode: `const role = "guest";\nif (role === "admin") {\n  console.log("Access granted");\n} else {\n  console.log("Access denied");\n}`,
    explanation:
      'A single = attempts to assign "admin" to role (which crashes on const, or returns a truthy string on let). Use === for strict equality comparisons.',
    xp: 25,
    tests: [
      {
        id: 'b1-1',
        label: 'Prints "Access denied" for guest role',
        testCode: `logs.some(l => l.trim() === 'Access denied')`,
        failHint: 'Change = to === so role is compared to "admin".',
      },
      {
        id: 'b1-2',
        label: 'Uses strict equality (===)',
        testCode: `source.includes('===')`,
        failHint: 'Use === inside the if condition.',
      },
    ],
  },
  {
    id: 'bug-2',
    level: 'beginner',
    title: 'String Concatenation Trap',
    topic: 'Data Types',
    description:
      'A shopping cart is charging "10025" instead of 125! Fix the type bug so the total prints 125.',
    expectedOutput: '125',
    brokenCode: `const itemPrice = "100";\nconst shipping = 25;\nconst total = itemPrice + shipping;\nconsole.log(total);`,
    hints: [
      'itemPrice is a string ("100"), not a number.',
      'Convert itemPrice using Number(itemPrice) before adding.',
    ],
    solutionCode: `const itemPrice = "100";\nconst shipping = 25;\nconst total = Number(itemPrice) + shipping;\nconsole.log(total);`,
    explanation:
      'The + operator performs string concatenation if either side is a string. Converting user/API numeric strings with Number() prevents silent pricing bugs.',
    xp: 25,
    tests: [
      {
        id: 'b2-1',
        label: 'Logs 125',
        testCode: `logs.some(l => l.trim() === '125')`,
        failHint: 'Convert itemPrice to a number before adding shipping.',
      },
    ],
  },
  {
    id: 'bug-3',
    level: 'beginner',
    title: 'Off-By-One Loop Crash',
    topic: 'Arrays & Loops',
    description:
      'This loop prints an extra undefined at the end because it walks past the last valid array index. Fix the loop boundary.',
    expectedOutput: 'HTML\nCSS\nJS',
    brokenCode: `const skills = ["HTML", "CSS", "JS"];\nfor (let i = 0; i <= skills.length; i++) {\n  console.log(skills[i]);\n}`,
    hints: [
      'Arrays are 0-indexed: valid indices for length 3 are 0, 1, and 2.',
      'Change <= to < in the loop condition.',
    ],
    solutionCode: `const skills = ["HTML", "CSS", "JS"];\nfor (let i = 0; i < skills.length; i++) {\n  console.log(skills[i]);\n}`,
    explanation:
      'When i equals skills.length (3), skills[3] is undefined. Always use i < arr.length when iterating zero-based arrays.',
    xp: 25,
    tests: [
      {
        id: 'b3-1',
        label: 'Prints exactly HTML, CSS, JS with no undefined',
        testCode: `logs.join('|') === 'HTML|CSS|JS'`,
        failHint: 'Change i <= skills.length to i < skills.length.',
      },
    ],
  },
  {
    id: 'bug-4',
    level: 'intermediate',
    title: 'Missing Return Statement',
    topic: 'Functions',
    description:
      'The arrow function with curly braces logs undefined instead of returning the doubled number. Repair it.',
    expectedOutput: '16\n24',
    brokenCode: `const double = (n) => {\n  n * 2;\n};\nconsole.log(double(8));\nconsole.log(double(12));`,
    hints: [
      'Block-bodied arrow functions { ... } require an explicit return keyword.',
      'Either add return n * 2; or remove the curly braces.',
    ],
    solutionCode: `const double = (n) => {\n  return n * 2;\n};\nconsole.log(double(8));\nconsole.log(double(12));`,
    explanation:
      'Only concise single-expression arrow functions return implicitly. Once you wrap the body in { }, you must explicitly write return.',
    xp: 30,
    tests: [
      {
        id: 'b4-1',
        label: 'Logs 16 then 24',
        testCode: `logs[0] === '16' && logs[1] === '24'`,
        failHint: 'Add return before n * 2 (or remove the curly braces).',
      },
    ],
  },
  {
    id: 'bug-5',
    level: 'intermediate',
    title: 'Numeric Sort Disaster',
    topic: 'Array Methods',
    description:
      'JavaScript sorted scores alphabetically so 100 comes before 25! Fix .sort() so it outputs ascending numeric order without mutating the original array.',
    expectedOutput: '[5,25,40,100]',
    brokenCode: `const scores = [40, 100, 5, 25];\nconst sorted = scores.sort();\nconsole.log(sorted);`,
    hints: [
      'By default, .sort() converts numbers to strings and sorts lexicographically.',
      'Pass a comparator function: (a, b) => a - b.',
    ],
    solutionCode: `const scores = [40, 100, 5, 25];\nconst sorted = [...scores].sort((a, b) => a - b);\nconsole.log(sorted);`,
    explanation:
      'Without a compare function, "100" < "25" because "1" precedes "2" in UTF-16. Passing (a, b) => a - b sorts mathematically, and [...scores] avoids mutating the source array.',
    xp: 35,
    tests: [
      {
        id: 'b5-1',
        label: 'Outputs [5,25,40,100]',
        testCode: `logs.some(l => l.replace(/\\s/g, '') === '[5,25,40,100]')`,
        failHint: 'Pass (a, b) => a - b to .sort().',
      },
    ],
  },
  {
    id: 'bug-6',
    level: 'intermediate',
    title: 'Broken reduce Accumulator',
    topic: 'Higher-Order Functions',
    description:
      'A checkout total calculator returns NaN because reduce is missing the accumulator return and initial value.',
    expectedOutput: '450',
    brokenCode: `const prices = [120, 180, 150];\nconst total = prices.reduce((acc, price) => {\n  acc + price;\n});\nconsole.log(total);`,
    hints: [
      'The callback inside reduce must return the new accumulator.',
      'Pass 0 as the initial value as the second argument to reduce.',
    ],
    solutionCode: `const prices = [120, 180, 150];\nconst total = prices.reduce((acc, price) => {\n  return acc + price;\n}, 0);\nconsole.log(total);`,
    explanation:
      'Forgetting return in a block callback sets acc to undefined on the next iteration, turning arithmetic into NaN.',
    xp: 35,
    tests: [
      {
        id: 'b6-1',
        label: 'Logs 450',
        testCode: `logs.some(l => l.trim() === '450')`,
        failHint: 'Return acc + price and supply 0 as the initial accumulator.',
      },
    ],
  },
  {
    id: 'bug-7',
    level: 'advanced',
    title: 'Missing await on Promise',
    topic: 'Async/Await',
    description:
      'This async loader logs "[object Promise]" / "{}" instead of the student name from /api/student. Fix the async flow.',
    expectedOutput: 'Aarav Patel',
    isAsync: true,
    brokenCode: `async function loadStudent() {\n  const response = fetch("/api/student");\n  const data = response.json();\n  console.log(data.name);\n}\nloadStudent();`,
    hints: [
      'Both fetch() and response.json() return Promises.',
      'Put await before both fetch() and response.json().',
    ],
    solutionCode: `async function loadStudent() {\n  const response = await fetch("/api/student");\n  const data = await response.json();\n  console.log(data.name);\n}\nloadStudent();`,
    explanation:
      'Calling .json() on a pending Promise fails because response has not resolved yet. Awaiting both promises resolves the HTTP response and then parses the JSON body.',
    xp: 40,
    tests: [
      {
        id: 'b7-1',
        label: 'Logs "Aarav Patel"',
        testCode: `logs.some(l => l.trim() === 'Aarav Patel')`,
        failHint: 'Await both fetch("/api/student") and response.json().',
      },
    ],
  },
  {
    id: 'bug-8',
    level: 'advanced',
    title: 'var Closure Loop Bug',
    topic: 'Closures & Scope',
    description:
      'Three queued timers all print 3 instead of 0, 1, 2 because var shares a single variable across every iteration. Fix it cleanly.',
    expectedOutput: '0\n1\n2',
    isAsync: true,
    brokenCode: `for (var i = 0; i < 3; i++) {\n  setTimeout(() => {\n    console.log(i);\n  }, 15 * (i + 1));\n}`,
    hints: [
      'In a for loop, var creates one function-scoped binding shared by all callbacks.',
      'Switch var to let so each iteration gets its own block-scoped i.',
    ],
    solutionCode: `for (let i = 0; i < 3; i++) {\n  setTimeout(() => {\n    console.log(i);\n  }, 15 * (i + 1));\n}`,
    explanation:
      'Changing var to let creates a fresh lexical binding for every loop iteration, so each closure remembers its own index (0, 1, 2).',
    xp: 40,
    tests: [
      {
        id: 'b8-1',
        label: 'Prints 0, 1, 2 in order',
        testCode: `logs.join(',') === '0,1,2'`,
        failHint: 'Replace var i with let i so each callback captures its own value.',
      },
      {
        id: 'b8-2',
        label: 'Removes var from loop',
        testCode: `!/\\bvar\\b/.test(source)`,
        failHint: 'Replace var with let.',
      },
    ],
  },
  {
    id: 'bug-9',
    level: 'advanced',
    title: 'Forgot JSON.stringify in Storage',
    topic: 'Local Storage',
    description:
      'Saving an array directly into localStorage stores "[object Object],[object Object]" and crashes JSON.parse(). Fix serialization and deserialization.',
    expectedOutput: 'Build UI',
    brokenCode: `const tasks = [{ title: "Build UI", done: false }];\nlocalStorage.setItem("items", tasks);\nconst loaded = JSON.parse(localStorage.getItem("items"));\nconsole.log(loaded[0].title);`,
    hints: [
      'localStorage can only store plain strings.',
      'Wrap tasks in JSON.stringify(tasks) before calling setItem.',
    ],
    solutionCode: `const tasks = [{ title: "Build UI", done: false }];\nlocalStorage.setItem("items", JSON.stringify(tasks));\nconst loaded = JSON.parse(localStorage.getItem("items"));\nconsole.log(loaded[0].title);`,
    explanation:
      'Web Storage always coerces values to strings. Serializing with JSON.stringify() preserves structured objects and arrays for JSON.parse() on reload.',
    xp: 40,
    tests: [
      {
        id: 'b9-1',
        label: 'Logs "Build UI" cleanly',
        testCode: `logs.some(l => l.trim() === 'Build UI')`,
        failHint: 'Call JSON.stringify(tasks) when saving to localStorage.',
      },
      {
        id: 'b9-2',
        label: 'Uses JSON.stringify()',
        testCode: `source.includes('JSON.stringify')`,
        failHint: 'Serialize the tasks array using JSON.stringify().',
      },
    ],
  },
];
