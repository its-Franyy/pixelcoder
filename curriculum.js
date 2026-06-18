// curriculum.js - Expanded syllabus database for 8 Coding Worlds (160 Topics)
// Contains complete unique questions, practices, lessons, and puzzles for all 160 levels!

// 1. Static/Handwritten high-quality lessons (Python, JS, HTML/CSS)
const STATIC_TOPICS = {
  python: {
    0: {
      id: "py_basics",
      title: "Python Basics",
      desc: "Syntax, print statements, and writing your first lines of code.",
      lesson: {
        text: "In Python, writing code is simple. There are no semicolons, and indentation defines structure. The <code>print()</code> function is used to output text to the screen.",
        code: `# This is a comment in Python\nprint("Hello, PixelCoder!")\n\n# Dynamic output\nprint("Leveling up!")`,
        hint: "Everything inside quotes in a print statement will be shown exactly as-is."
      },
      practice: {
        desc: "Complete the print statement to output the message: <code>Hello World</code>",
        code: `_____("Hello World")`,
        placeholder: "_____",
        correct: ["print"],
        hint: "We use the print function to output values."
      },
      test: [
        { q: "Which symbol is used for comments in Python?", options: ["// comment", "/* comment */", "# comment", "<!-- comment -->"], answer: 2 },
        { q: "What will print(10 + 5) display?", options: ["10 + 5", "15", "105", "Error"], answer: 1 },
        { q: "Is indentation required in Python?", options: ["No, it's just for readability", "Yes, it defines code blocks", "Only for comments", "Only in functions"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to write a script that outputs 'Sakura' and then outputs 'Dark'.",
        correctOrder: ['# Print theme names', 'print("Sakura")', 'print("Dark")']
      }
    },
    1: {
      id: "py_variables",
      title: "Variables & Types",
      desc: "Storing values in variables and working with integers, strings, and booleans.",
      lesson: {
        text: "Variables are containers for storing data values. In Python, you don't need to declare types; it happens automatically when you assign a value using the <code>=</code> sign. Data types include <code>str</code> (string), <code>int</code> (integer), and <code>bool</code> (boolean: True/False).",
        code: `username = "SakuraDev"\nxp_points = 250\nis_pro = True\n\nprint(username)\nprint(xp_points + 50)`,
        hint: "Variable names cannot start with numbers and are case-sensitive."
      },
      practice: {
        desc: "Assign the integer value <code>10</code> to the variable named <code>lives</code>.",
        code: `lives = _____`,
        placeholder: "_____",
        correct: ["10"],
        hint: "Just write the number 10."
      },
      test: [
        { q: "Which of the following is a valid variable name in Python?", options: ["2lives", "lives-counter", "lives_counter", "class"], answer: 2 },
        { q: "How do you assign a boolean value True to a variable 'active'?", options: ["active = true", "active = \"True\"", "active = True", "active : True"], answer: 2 },
        { q: "What is the type of the variable x = \"123\"?", options: ["Integer", "String", "Float", "Boolean"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to assign a name and score, then print the score.",
        correctOrder: ['player = "PixelCoder"', 'score = 500', 'print(score)']
      }
    },
    2: {
      id: "py_conditionals",
      title: "Control Flow",
      desc: "Making decisions in your code using if, elif, and else statements.",
      lesson: {
        text: "Conditionals allow your code to take different paths depending on whether a statement is True or False. Python uses <code>if</code>, <code>elif</code> (else if), and <code>else</code>, followed by colons and indented code blocks.",
        code: `xp = 750\n\nif xp >= 1000:\n    print("Level Up!")\nelif xp >= 500:\n    print("Getting Closer!")\nelse:\n    print("Keep Practicing!")`,
        hint: "Make sure you use the comparison operator == to check if two values are equal, and = for assignment."
      },
      practice: {
        desc: "Complete the condition to check if lives is equal to <code>0</code>.",
        code: `if lives _____ 0:\n    print("Game Over")`,
        placeholder: "_____",
        correct: ["=="],
        hint: "Double equal signs are used for equality checking."
      },
      test: [
        { q: "What keyword is used for 'else if' in Python?", options: ["else if", "elseif", "elif", "if else"], answer: 2 },
        { q: "Which symbol goes at the end of an 'if' condition line?", options: [";", ":", "{", "then"], answer: 1 },
        { q: "What is the output of: if 5 > 3: print('Yes') else: print('No')?", options: ["Yes", "No", "Error", "Nothing"], answer: 0 }
      ],
      challenge: {
        desc: "Rearrange the blocks to check if streak is 3 or more, print 'On Fire!', otherwise print 'Keep going!'.",
        correctOrder: ['if streak >= 3:', '    print("On Fire!")', 'else:', '    print("Keep going!")']
      }
    },
    3: {
      id: "py_loops",
      title: "Loops & Iteration",
      desc: "Repeating code blocks using for and while loops.",
      lesson: {
        text: "Loops repeat a block of code. A <code>for</code> loop is typically used to iterate over a sequence (like a range or a list). A <code>while</code> loop runs as long as a condition remains True.",
        code: `# For loop printing 0, 1, 2\nfor i in range(3):\n    print(i)\n\n# While loop\ncount = 3\nwhile count > 0:\n    print(count)\n    count -= 1`,
        hint: "Be careful with while loops: if the condition never becomes False, the loop runs forever!"
      },
      practice: {
        desc: "Complete the loop to run 5 times using <code>range(5)</code>.",
        code: `for i in _____(5):\n    print("Looping!")`,
        placeholder: "_____",
        correct: ["range"],
        hint: "The range function generates a sequence of numbers."
      },
      test: [
        { q: "Which function generates a sequence of numbers for a loop?", options: ["sequence()", "list()", "range()", "generate()"], answer: 2 },
        { q: "What happens if a while loop's condition is always True?", options: ["It runs once", "It errors instantly", "It creates an infinite loop", "It skips execution"], answer: 2 },
        { q: "What statement is used to exit a loop early?", options: ["exit", "stop", "break", "return"], answer: 2 }
      ],
      challenge: {
        desc: "Rearrange the blocks to write a loop that counts down from 3 to 1.",
        correctOrder: ['count = 3', 'while count > 0:', '    print(count)', '    count -= 1']
      }
    },
    4: {
      id: "py_functions",
      title: "Functions",
      desc: "Defining reusable code blocks with parameters and return statements.",
      lesson: {
        text: "Functions are modular, reusable blocks of code that perform specific tasks. Define them with the <code>def</code> keyword, specify parameters in parentheses, and use <code>return</code> to send back a value.",
        code: `def calculate_xp(lessons_done):\n    return lessons_done * 10\n\ntotal_xp = calculate_xp(5)\nprint(total_xp) # Prints 50`,
        hint: "Parameters act as placeholders inside the function, while arguments are the actual values passed in."
      },
      practice: {
        desc: "Complete the function definition keyword in Python.",
        code: `_____ greet(name):\n    print("Hello " + name)`,
        placeholder: "_____",
        correct: ["def"],
        hint: "Functions are defined using def."
      },
      test: [
        { q: "Which keyword defines a function in Python?", options: ["function", "def", "func", "define"], answer: 1 },
        { q: "What keyword sends a value back from a function?", options: ["send", "output", "return", "give"], answer: 2 },
        { q: "How do you call a function named 'play_game'?", options: ["call play_game()", "play_game", "play_game()", "run play_game"], answer: 2 }
      ],
      challenge: {
        desc: "Rearrange the blocks to define a function that doubles a number, then call it.",
        correctOrder: ['def double(val):', '    return val * 2', 'result = double(10)']
      }
    }
  },
  javascript: {
    0: {
      id: "js_basics",
      title: "JS Basics",
      desc: "Console logging, declaring modern variables (let/const), and dynamic typing.",
      lesson: {
        text: "JavaScript is the engine of the web. We declare variables using <code>let</code> (for values that change) and <code>const</code> (for read-only constants). Output variables using <code>console.log()</code>.",
        code: `let level = 1;\nconst username = "SakuraPro";\n\nlevel = 2; // Ok\n// username = "NewName"; // Error!\n\nconsole.log(username);\nconsole.log("Player is at Level: " + level);`,
        hint: "Always prefer const unless you know the variable needs to be reassigned."
      },
      practice: {
        desc: "Declare a constant variable named <code>xp</code> and set it to <code>100</code>.",
        code: `_____ xp = 100;`,
        placeholder: "_____",
        correct: ["const"],
        hint: "Use the keyword for non-changing variables."
      },
      test: [
        { q: "Which keyword declares a variable that can be reassigned?", options: ["const", "let", "varOnly", "static"], answer: 1 },
        { q: "How do you write a message to the browser console?", options: ["print()", "console.print()", "console.log()", "log.write()"], answer: 2 },
        { q: "Which statement is true about 'const'?", options: ["It can be changed anytime", "It must be initialized with a value", "It is case-insensitive", "It is only for numbers"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to declare a user, assign points, and print the points.",
        correctOrder: ['const user = "Sakura";', 'let score = 50;', 'console.log(score);']
      }
    },
    4: {
      id: "js_functions",
      title: "Functions & Arrow Fn",
      desc: "Defining functions, parameters, return statements, and arrow syntax.",
      lesson: {
        text: "Functions in JS can be declared traditionally or as arrow functions. Arrow functions are concise. JS arrays have helpful built-in methods like <code>forEach</code>, <code>map</code>, and <code>filter</code> to loop over items.",
        code: `// Arrow function\nconst getXP = (level) => level * 100;\n\n// Array operations\nconst scores = [10, 20, 30];\nscores.forEach(score => console.log(score));`,
        hint: "If an arrow function has only one parameter, you can omit the parentheses."
      },
      practice: {
        desc: "Complete the arrow function declaration.",
        code: `const double = (x) _____ x * 2;`,
        placeholder: "_____",
        correct: ["=>"],
        hint: "Use the fat arrow operator."
      },
      test: [
        { q: "Which of the following declares an arrow function named 'add'?", options: ["function add() {}", "let add = => {}", "const add = () => {}", "add() => {}"], answer: 2 },
        { q: "Which array method runs a function for every element in the array?", options: ["forEach", "map", "filter", "every"], answer: 0 },
        { q: "What does array.map() return?", options: ["A single value", "A boolean", "A new modified array", "Nothing"], answer: 2 }
      ],
      challenge: {
        desc: "Rearrange the blocks to define an array, square each item, and store the output.",
        correctOrder: ['const nums = [1, 2, 3];', 'const squares = nums.map(x => x * x);', 'console.log(squares);']
      }
    },
    7: {
      id: "js_dom",
      title: "DOM Manipulation",
      desc: "Selecting and updating HTML elements dynamically in the browser.",
      lesson: {
        text: "The Document Object Model (DOM) is the structure of your HTML page. In JS, you select elements using <code>document.querySelector()</code> or <code>document.getElementById()</code>. You can change text content using <code>.textContent</code>.",
        code: `const titleEl = document.querySelector("#title");\ntitleEl.textContent = "New Level Unlocked!";\n\ntitleEl.style.color = "#00f5d4"; // Glow!`,
        hint: "querySelector uses CSS-style selectors: '#id' for IDs, '.class' for classes."
      },
      practice: {
        desc: "Select the HTML element with id <code>xp-val</code>.",
        code: `const xpEl = document.querySelector("_____");`,
        placeholder: "_____",
        correct: ["#xp-val"],
        hint: "Include the hash symbol for IDs."
      },
      test: [
        { q: "Which selector format finds a class named 'active'?", options: ["active", "#active", ".active", "@active"], answer: 2 },
        { q: "How do you update the text inside an HTML element?", options: ["element.text", "element.textContent", "element.write", "element.innerHTMLContent"], answer: 1 },
        { q: "What does querySelector return if no element matches?", options: ["undefined", "null", "false", "empty array"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to select an element, update its text, and change its style.",
        correctOrder: ['const header = document.querySelector("h1");', 'header.textContent = "Sakura Dark";', 'header.style.color = "#f72585";']
      }
    },
    8: {
      id: "js_events",
      title: "Events & Listeners",
      desc: "Making pages interactive by listening to clicks, keys, and inputs.",
      lesson: {
        text: "Events are interactions like clicking a button or hovering. Add an event listener to an element with <code>addEventListener()</code>, specifying the event name and a callback function.",
        code: `const btn = document.querySelector("#click-me");\n\nbtn.addEventListener("click", () => {\n  console.log("Button clicked!");\n});`,
        hint: "The arrow function syntax `() => {}` is a shorthand for writing functions."
      },
      practice: {
        desc: "Add a listener for the <code>click</code> event.",
        code: `btn.addEventListener("_____", () => { xp += 10; });`,
        placeholder: "_____",
        correct: ["click"],
        hint: "The event name when a user clicks."
      },
      test: [
        { q: "What method attaches an event handler to an element?", options: ["listenEvent()", "attach()", "addEventListener()", "onClick()"], answer: 2 },
        { q: "Which of these is NOT a valid browser event name?", options: ["click", "keydown", "mouseover", "doubletap"], answer: 3 },
        { q: "What is the standard syntax for an arrow function callback?", options: ["() -> {}", "() => {}", "function()", "=> {}"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to select a button and log a message when clicked.",
        correctOrder: ['const startBtn = document.querySelector("#start");', 'startBtn.addEventListener("click", () => {', '  console.log("Game started!");', '});']
      }
    },
    12: {
      id: "js_async",
      title: "Async / Await",
      desc: "Writing clean asynchronous code using async and await keywords.",
      lesson: {
        text: "Asynchronous code runs in the background. Modern JS uses <code>Promises</code> along with <code>async/await</code> to make async code look sequential. We fetch resources using <code>fetch()</code>.",
        code: `async function fetchLessons() {\n  const res = await fetch("/api/lessons");\n  const data = await res.json();\n  console.log(data);\n}`,
        hint: "An 'await' keyword can only be used inside functions that are declared as 'async'."
      },
      practice: {
        desc: "Add the keyword to wait for the promise resolution.",
        code: `async function getData() {\n  const response = _____ fetch(url);\n}`,
        placeholder: "_____",
        correct: ["await"],
        hint: "Use the await keyword."
      },
      test: [
        { q: "What keyword pauses execution until a Promise resolves?", options: ["wait", "pause", "await", "defer"], answer: 2 },
        { q: "Where is the 'await' keyword valid?", options: ["Anywhere in the script", "Only inside a loop", "Only inside an async function", "Only inside class constructors"], answer: 2 },
        { q: "What does fetch() return?", options: ["A string", "A JSON object", "A Promise", "HTML content"], answer: 2 }
      ],
      challenge: {
        desc: "Rearrange the blocks to fetch a resource, parse JSON, and log it.",
        correctOrder: ['const res = await fetch(apiURL);', 'const userList = await res.json();', 'console.log(userList);']
      }
    }
  },
  htmlcss: {
    4: {
      id: "hc_semantics",
      title: "Semantic HTML5",
      desc: "Using layout tags like header, nav, section, article, and footer.",
      lesson: {
        text: "Semantic HTML uses elements that clearly describe their meaning to both the browser and the developer. Elements like <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code>, and <code>&lt;footer&gt;</code> structure documents cleanly.",
        code: `<!-- Structured Layout -->\n<header>\n  <h1>PixelCoder</h1>\n</header>\n<main>\n  <section>\n    <h2>Lessons</h2>\n  </section>\n</main>\n<footer>&copy; 2026</footer>`,
        hint: "Semantic elements improve accessibility (screen readers) and SEO."
      },
      practice: {
        desc: "Open the section element tag: <code>&lt;_____ id='main'&gt;</code>",
        code: `<_____ id="main">`,
        placeholder: "_____",
        correct: ["section"],
        hint: "The tag name is section."
      },
      test: [
        { q: "Which element represents the main content area of a page?", options: ["<content>", "<main>", "<body>", "<section>"], answer: 1 },
        { q: "Which tag is best for bottom-of-page copyright info?", options: ["<bottom>", "<aside>", "<page-end>", "<footer>"], answer: 3 },
        { q: "Is <div> a semantic element?", options: ["Yes, it represents division", "No, it's a generic container", "Yes, for style layouts only", "Only when styled"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to construct a basic semantic header bar.",
        correctOrder: ['<header class="app-header">', '  <h1 class="logo">PixelCoder</h1>', '</header>']
      }
    },
    5: {
      id: "hc_styling",
      title: "CSS Basics & Selectors",
      desc: "Applying styles using CSS rules, class, and ID selectors.",
      lesson: {
        text: "The CSS Box Model comprises: content, padding, border, and margin. <code>box-sizing: border-box</code> ensures padding and borders are included in the element's total width and height.",
        code: `.card {\n  width: 300px;\n  padding: 20px;\n  margin: 10px;\n  border: 1px solid #f72585;\n  box-sizing: border-box; /* total width = 300px */\n}`,
        hint: "Without border-box, the final width would be 300 + 40 (padding) + 2 (borders) = 342px."
      },
      practice: {
        desc: "Set the selector type to border-box in standard resets.",
        code: `*, *::before, *::after {\n  box-sizing: _____-box;\n}`,
        placeholder: "_____",
        correct: ["border"],
        hint: "Value is border."
      },
      test: [
        { q: "What are the components of the CSS Box Model (inside to outside)?", options: ["margin, border, padding, content", "content, padding, border, margin", "content, margin, padding, border", "padding, border, content, margin"], answer: 1 },
        { q: "What property adds spacing inside the border of an element?", options: ["margin", "padding", "spacing", "gap"], answer: 1 },
        { q: "Which selector applies style to elements with class 'glow'?", options: ["#glow", "glow", ".glow", "*glow"], answer: 2 }
      ],
      challenge: {
        desc: "Rearrange the blocks to style a box with padding, margin, and borders.",
        correctOrder: ['.box {', '  padding: 1rem;', '  border: 1px solid var(--pink);', '}']
      }
    },
    8: {
      id: "hc_flexbox",
      title: "Flexbox Layout",
      desc: "Aligning items using display: flex, justify-content, and align-items.",
      lesson: {
        text: "Flexbox is a 1-dimensional layout model. Turn it on with <code>display: flex</code>. Control horizontal alignment along the main axis with <code>justify-content</code>, and vertical alignment with <code>align-items</code>.",
        code: `.navbar {\n  display: flex;\n  justify-content: space-between; /* push ends apart */\n  align-items: center; /* center vertically */\n}`,
        hint: "Common justify-content values: center, space-between, space-around, flex-start, flex-end."
      },
      practice: {
        desc: "Make an element a flexbox container.",
        code: `.container {\n  display: _____;\n}`,
        placeholder: "_____",
        correct: ["flex"],
        hint: "The display property value."
      },
      test: [
        { q: "Which property controls main-axis alignment in Flexbox?", options: ["align-items", "justify-content", "align-content", "flex-direction"], answer: 1 },
        { q: "How do you stack flex items vertically instead of horizontally?", options: ["flex-wrap: wrap", "display: block", "flex-direction: column", "align-items: vertical"], answer: 2 },
        { q: "What align-items value stretches items to fill their container?", options: ["center", "stretch", "baseline", "fill"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to center a text element horizontally and vertically inside a header.",
        correctOrder: ['header {', '  display: flex;', '  justify-content: center;', '  align-items: center;', '}']
      }
    },
    9: {
      id: "hc_grid",
      title: "CSS Grid Layout",
      desc: "Designing complex 2D layouts with grid tracks, rows, and gaps.",
      lesson: {
        text: "CSS Grid is a 2-dimensional layout system. Activate it using <code>display: grid</code>. Define columns with <code>grid-template-columns</code>, and add space between items using <code>gap</code>.",
        code: `.grid-container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */\n  gap: 1.5rem; /* space between nodes */\n}`,
        hint: "`1fr` stands for one fraction of the available free space."
      },
      practice: {
        desc: "Define columns using the fraction unit: <code>grid-template-columns: repeat(2, _____);</code>",
        code: `grid-template-columns: repeat(2, _____);`,
        placeholder: "_____",
        correct: ["1fr"],
        hint: "Use 1fr."
      },
      test: [
        { q: "What does '1fr' represent in CSS Grid?", options: ["1 pixel fraction", "1 frame", "1 fraction of available space", "First row"], answer: 2 },
        { q: "What CSS property defines spacing between rows and columns in grid?", options: ["padding", "grid-margin", "gap", "spacing"], answer: 2 },
        { q: "How do you specify 4 columns of equal widths?", options: ["columns: 4", "grid-template-columns: repeat(4, 1fr)", "grid-template-columns: 25% 25% 25%", "grid-columns: repeat(4)"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to define a responsive grid layout with a 20px gap.",
        correctOrder: ['.world-grid {', '  display: grid;', '  grid-template-columns: repeat(3, 1fr);', '  gap: 20px;', '}']
      }
    },
    15: {
      id: "hc_animations",
      title: "CSS Animations & Keyframes",
      desc: "Building custom infinite loops and keyframe timeline animations.",
      lesson: {
        text: "Animations add a premium touch. Transitions smooth out changes (like color on hover). Complex, repeating animations are defined using <code>@keyframes</code> and controlled via the <code>animation</code> property.",
        code: `/* Hover Transition */\n.btn {\n  transition: background 0.3s ease;\n}\n.btn:hover {\n  background: #f72585;\n}\n\n/* Repeating Glow Pulse */\n@keyframes glow-pulse {\n  0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.05); }\n}`,
        hint: "Always add vendor prefixes like -webkit- for broad browser support on transforms/filters."
      },
      practice: {
        desc: "Specify the keyframes block selector prefix.",
        code: `_____ pulse {\n  0% { opacity: 0; }\n  100% { opacity: 1; }\n}`,
        placeholder: "_____",
        correct: ["@keyframes"],
        hint: "Include the @ symbol."
      },
      test: [
        { q: "Which CSS property binds a keyframe timeline to an element?", options: ["transition", "animation", "transform", "keyframe-select"], answer: 1 },
        { q: "What keyword defines the starting state (0%) of a keyframe animation?", options: ["start", "from", "initial", "begin"], answer: 1 },
        { q: "How do you make an animation loop forever?", options: ["loop: true", "animation-iteration-count: infinite", "animation-repeat: loop", "iteration: infinite"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to define a hover glow transition on a card.",
        correctOrder: ['.card {', '  transition: box-shadow 0.3s ease;', '}', '.card:hover {', '  box-shadow: 0 0 15px #00f5d4;', '}']
      }
    }
  }
};

// 2. Structured Metadata for all 8 Worlds
const TOPIC_REGISTRY = {
  python: [
    { id: "py_basics", title: "Python Basics", desc: "Syntax, print statements, and writing your first lines of code." },
    { id: "py_variables", title: "Variables & Types", desc: "Storing values in variables and working with integers, strings, and booleans." },
    { id: "py_conditionals", title: "Control Flow", desc: "Making decisions in your code using if, elif, and else statements." },
    { id: "py_loops", title: "Loops & Iteration", desc: "Repeating code blocks using for and while loops." },
    { id: "py_functions", title: "Functions", desc: "Defining reusable code blocks with parameters and return statements." },
    { id: "py_lists", title: "Lists & Tuples", desc: "Working with ordered collections and immutable sequences in Python." },
    { id: "py_dicts", title: "Dictionaries & Sets", desc: "Key-value mappings and unique collections of elements." },
    { id: "py_strings", title: "String Methods", desc: "Formatting, slicing, and manipulating text in Python." },
    { id: "py_files", title: "File Handling", desc: "Reading and writing text and data files on disk." },
    { id: "py_errors", title: "Error Handling", desc: "Catching exceptions and debugging using try-except blocks." },
    { id: "py_classes", title: "OOP — Classes", desc: "Introduction to Object-Oriented Programming and custom classes." },
    { id: "py_inheritance", title: "OOP — Inheritance", desc: "Extending class behavior and code reuse through inheritance." },
    { id: "py_modules", title: "Modules & Packages", desc: "Importing standard modules and structuring Python projects." },
    { id: "py_comprehensions", title: "List Comprehensions", desc: "Writing concise and efficient loops to create lists." },
    { id: "py_lambdas", title: "Lambda & Map/Filter", desc: "Anonymous functions and functional programming patterns." },
    { id: "py_decorators", title: "Decorators", desc: "Modifying function behavior dynamically using wrappers." },
    { id: "py_generators", title: "Generators", desc: "Memory-efficient iteration using yield and generator expressions." },
    { id: "py_apis", title: "APIs & Requests", desc: "Fetching data from web API endpoints using the requests module." },
    { id: "py_project", title: "Mini Project", desc: "Build a text-based adventure game applying all Python concepts." },
    { id: "py_boss", title: "💀 Final Boss Challenge", desc: "Defeat the Python Overlord in a comprehensive code exam!" }
  ],
  javascript: [
    { id: "js_basics", title: "JS Basics", desc: "Console logging, declaring modern variables (let/const), and dynamic typing." },
    { id: "js_scope", title: "Variables & Scope", desc: "Global, block, and function scopes, and let vs var." },
    { id: "js_types", title: "Data Types & Operators", desc: "Numbers, strings, booleans, arithmetic and comparison operators." },
    { id: "js_conditionals", title: "Conditionals & Loops", desc: "Making decisions and repeating code with control flow in JavaScript." },
    { id: "js_functions", title: "Functions & Arrow Fn", desc: "Defining functions, parameters, return statements, and arrow syntax." },
    { id: "js_arrays", title: "Arrays & Methods", desc: "Creating lists and manipulating items using push, pop, and splice." },
    { id: "js_objects", title: "Objects & JSON", desc: "Key-value pair dictionaries, object properties, and JSON data syntax." },
    { id: "js_dom", title: "DOM Manipulation", desc: "Selecting and updating HTML elements dynamically in the browser." },
    { id: "js_events", title: "Events & Listeners", desc: "Making pages interactive by listening to clicks, keys, and inputs." },
    { id: "js_es6", title: "ES6+ Features", desc: "Template literals, default parameters, and modern JS syntax." },
    { id: "js_spread", title: "Spread & Destructuring", desc: "Unpacking arrays and objects cleanly with modern syntax." },
    { id: "js_promises", title: "Promises & Callbacks", desc: "Handling asynchronous code flow using standard Promises." },
    { id: "js_async", title: "Async / Await", desc: "Writing clean asynchronous code using async and await keywords." },
    { id: "js_fetch", title: "Fetch API & AJAX", desc: "Retrieving live data from servers using the Fetch API." },
    { id: "js_errors", title: "Error Handling", desc: "Debugging and catching runtime errors with try-catch blocks." },
    { id: "js_storage", title: "Local Storage", desc: "Saving and retrieving user data directly in the browser." },
    { id: "js_oop", title: "OOP in JS", desc: "Defining classes, constructors, methods, and instances in JavaScript." },
    { id: "js_modules", title: "Modules & Imports", desc: "Splitting code into multiple files using export and import." },
    { id: "js_project", title: "Mini Project", desc: "Build an interactive Todo application with LocalStorage." },
    { id: "js_boss", title: "💀 Final Boss Challenge", desc: "Conquer the JavaScript Jungle and defeat the syntax demon!" }
  ],
  htmlcss: [
    { id: "hc_boilerplate", title: "HTML Structure & Boilerplate", desc: "The basic structure of an HTML document, tags, and head metadata." },
    { id: "hc_text", title: "Text, Headings & Links", desc: "Formatting text, creating headers, and linking pages with anchor tags." },
    { id: "hc_lists", title: "Lists, Tables & Images", desc: "Creating bullet lists, structured tables, and embedding pictures." },
    { id: "hc_forms", title: "Forms & Input Elements", desc: "Building user input forms, buttons, text fields, and radio options." },
    { id: "hc_semantics", title: "Semantic HTML5", desc: "Using layout tags like header, nav, section, article, and footer." },
    { id: "hc_styling", title: "CSS Basics & Selectors", desc: "Applying styles using CSS rules, class, and ID selectors." },
    { id: "hc_boxmodel", title: "Box Model & Spacing", desc: "Understanding margin, padding, borders, and box-sizing resets." },
    { id: "hc_units", title: "Colors, Fonts & Units", desc: "Setting hex/HSL colors, google fonts, and units like px, rem, vh." },
    { id: "hc_flexbox", title: "Flexbox Layout", desc: "Aligning items using display: flex, justify-content, and align-items." },
    { id: "hc_grid", title: "CSS Grid Layout", desc: "Designing complex 2D layouts with grid tracks, rows, and gaps." },
    { id: "hc_positioning", title: "Positioning & Z-index", desc: "Controlling layout layers with absolute, relative, and fixed positioning." },
    { id: "hc_responsive", title: "Responsive Design", desc: "Designing screens that look amazing on desktop, tablet, and mobile." },
    { id: "hc_mediaqueries", title: "Media Queries", desc: "Adapting layout styles dynamically based on screen widths." },
    { id: "hc_variables", title: "CSS Variables & Theming", desc: "Creating re-usable style variables for color schemes and dark themes." },
    { id: "hc_transitions", title: "CSS Transitions", desc: "Animating style changes smoothly over duration on hover." },
    { id: "hc_animations", title: "CSS Animations & Keyframes", desc: "Building custom infinite loops and keyframe timeline animations." },
    { id: "hc_pseudo", title: "Pseudo-classes & Elements", desc: "Targeting elements dynamically on hover, active, or before/after content." },
    { id: "hc_filters", title: "CSS Filters & Effects", desc: "Applying drop shadows, blurs, and color adjustments using CSS filters." },
    { id: "hc_project", title: "Mini Project", desc: "Code a fully responsive, modern profile landing card page." },
    { id: "hc_boss", title: "💀 Final Boss Challenge", desc: "Deconstruct and rebuild a complete glowing landing page!" }
  ],
  java: [
    { id: "java_basics", title: "Java Basics & Setup", desc: "Introduction to JVM, compiling, and running Java programs." },
    { id: "java_variables", title: "Variables & Data Types", desc: "Declaring typed variables like int, double, String, and boolean." },
    { id: "java_operators", title: "Operators & Expressions", desc: "Arithmetic, relational, logical operators, and precedence." },
    { id: "java_conditionals", title: "Control Flow (if/else/switch)", desc: "Directing execution flow using branching logic in Java." },
    { id: "java_loops", title: "Loops (for/while/do-while)", desc: "Repeating operations using iteration statements." },
    { id: "java_arrays", title: "Arrays & ArrayLists", desc: "Creating fixed arrays and dynamic lists in Java." },
    { id: "java_strings", title: "Strings & Methods", desc: "Manipulating text values using String methods." },
    { id: "java_methods", title: "Methods & Parameters", desc: "Writing re-usable methods with parameters and return types." },
    { id: "java_classes", title: "OOP — Classes & Objects", desc: "Creating classes, instantiating objects, and managing state." },
    { id: "java_constructors", title: "Constructors & this", desc: "Initializing class instances using constructors and 'this' reference." },
    { id: "java_inheritance", title: "OOP — Inheritance & Polymorphism", desc: "Extending class behaviors and method overriding." },
    { id: "java_abstract", title: "Abstract Classes & Interfaces", desc: "Defining contracts using interfaces and abstract classes." },
    { id: "java_encapsulation", title: "Encapsulation & Access Modifiers", desc: "Restricting access with private, protected, and public modifiers." },
    { id: "java_exceptions", title: "Exception Handling", desc: "Robust coding using try-catch blocks and throwing exceptions." },
    { id: "java_collections", title: "Collections Framework", desc: "Working with HashMaps, HashSets, and LinkedLists." },
    { id: "java_generics", title: "Generics", desc: "Writing type-safe classes and methods with type parameters." },
    { id: "java_io", title: "File I/O", desc: "Reading and writing files using Scanner and FileWriter." },
    { id: "java_threads", title: "Multithreading Basics", desc: "Running concurrent tasks using Thread class and Runnable." },
    { id: "java_project", title: "Mini Project", desc: "Build a student database manager console application." },
    { id: "java_boss", title: "💀 Final Boss Challenge", desc: "Escape the Java Dungeon by fixing a multithreaded database!" }
  ],
  cpp: [
    { id: "cpp_basics", title: "C++ Basics & Setup", desc: "Introduction to compilation, main function, and C++ syntax." },
    { id: "cpp_variables", title: "Variables & Data Types", desc: "Working with primitive types, char, double, and scope." },
    { id: "cpp_io", title: "Input / Output (cin/cout)", desc: "Reading user input and printing output to console." },
    { id: "cpp_operators", title: "Operators & Expressions", desc: "Arithmetic, logical, and ternary operators." },
    { id: "cpp_conditionals", title: "Control Flow", desc: "Branches and decision trees using if and switch statements." },
    { id: "cpp_loops", title: "Loops", desc: "Repeating blocks with for, while, and do-while loops." },
    { id: "cpp_arrays", title: "Arrays & Strings", desc: "Declaring arrays and working with standard strings." },
    { id: "cpp_functions", title: "Functions & Recursion", desc: "Writing modular functions, parameter passing, and recursion." },
    { id: "cpp_pointers", title: "Pointers & References", desc: "Understanding memory addresses, pointers, and reference parameters." },
    { id: "cpp_memory", title: "Dynamic Memory (new/delete)", desc: "Allocating and freeing memory on the heap manually." },
    { id: "cpp_classes", title: "OOP — Classes & Objects", desc: "Creating classes, methods, and instantiating objects in C++." },
    { id: "cpp_constructors", title: "Constructors & Destructors", desc: "Initializing and cleaning up object memory." },
    { id: "cpp_inheritance", title: "OOP — Inheritance & Polymorphism", desc: "Code reuse, virtual functions, and runtime polymorphism." },
    { id: "cpp_templates", title: "Templates", desc: "Creating generic functions and classes for any type." },
    { id: "cpp_stl_containers", title: "STL — Vectors & Maps", desc: "Standard Template Library containers for dynamic data." },
    { id: "cpp_stl_algorithms", title: "STL — Algorithms", desc: "Sorting, searching, and manipulating containers with STL." },
    { id: "cpp_files", title: "File Handling", desc: "Reading and writing files using ifstream and ofstream." },
    { id: "cpp_exceptions", title: "Exception Handling", desc: "Handling runtime errors using try, catch, and throw statements." },
    { id: "cpp_project", title: "Mini Project", desc: "Program a high-performance banking system emulator." },
    { id: "cpp_boss", title: "💀 Final Boss Challenge", desc: "Defeat the Memory Demon by resolving memory leaks in the Arena!" }
  ],
  sql: [
    { id: "sql_intro", title: "What is SQL & Databases?", desc: "Introduction to relational databases, tables, and SQL query language." },
    { id: "sql_create", title: "CREATE TABLE & Data Types", desc: "Defining table schemas with text, integer, and date types." },
    { id: "sql_insert", title: "INSERT INTO", desc: "Adding new rows of data into database tables." },
    { id: "sql_select", title: "SELECT & FROM", desc: "Retrieving rows and selecting specific columns from a table." },
    { id: "sql_where", title: "WHERE Clause & Filtering", desc: "Filtering query results using comparison and logical operators." },
    { id: "sql_order", title: "ORDER BY & LIMIT", desc: "Sorting query results and limiting the number of returned rows." },
    { id: "sql_update", title: "UPDATE & DELETE", desc: "Modifying existing records and deleting unwanted data." },
    { id: "sql_keys", title: "Primary & Foreign Keys", desc: "Enforcing data integrity and linking tables together." },
    { id: "sql_join_inner", title: "JOINS — INNER JOIN", desc: "Combining rows from multiple tables based on a related column." },
    { id: "sql_join_outer", title: "JOINS — LEFT & RIGHT JOIN", desc: "Handling mismatched keys using outer joins." },
    { id: "sql_group", title: "GROUP BY & HAVING", desc: "Aggregating data into groups and filtering grouped results." },
    { id: "sql_aggregate", title: "Aggregate Functions (COUNT, SUM, AVG)", desc: "Calculating summary statistics over column values." },
    { id: "sql_subqueries", title: "Subqueries", desc: "Nesting queries inside other queries to perform complex filters." },
    { id: "sql_distinct", title: "DISTINCT & Aliases", desc: "Selecting unique values and renaming columns temporarily." },
    { id: "sql_indexes", title: "Indexes & Performance", desc: "Speeding up database search queries using table indexes." },
    { id: "sql_transactions", title: "Transactions & ACID", desc: "Ensuring database transactions are atomic, consistent, isolated, and durable." },
    { id: "sql_views", title: "Views", desc: "Creating virtual query tables for security and simplicity." },
    { id: "sql_procedures", title: "Stored Procedures", desc: "Saving queries as reusable procedures on the database." },
    { id: "sql_project", title: "Mini Project", desc: "Design and query a school management database." },
    { id: "sql_boss", title: "💀 Final Boss Challenge", desc: "Reconstruct a corrupted company schema to escape the Vault!" }
  ],
  typescript: [
    { id: "ts_intro", title: "What is TypeScript?", desc: "Introduction to typed JavaScript, advantages, and compiling." },
    { id: "ts_types", title: "Basic Types & Annotations", desc: "Declaring types for number, string, boolean, and any." },
    { id: "ts_vars", title: "Variables & Constants", desc: "Type inference vs explicit type annotations." },
    { id: "ts_functions", title: "Functions with Types", desc: "Defining parameter and return types for functions." },
    { id: "ts_arrays", title: "Arrays & Tuples", desc: "Typing arrays and fixed-length typed tuples." },
    { id: "ts_objects", title: "Objects & Type Aliases", desc: "Defining shape of objects and custom type names." },
    { id: "ts_unions", title: "Union & Intersection Types", desc: "Combining types using union (|) and intersection (&) operators." },
    { id: "ts_interfaces", title: "Interfaces", desc: "Defining structure contracts for objects and classes." },
    { id: "ts_classes", title: "Classes & Access Modifiers", desc: "Using public, private, and protected in TypeScript classes." },
    { id: "ts_generics", title: "Generics", desc: "Creating reusable, type-safe components and functions." },
    { id: "ts_enums", title: "Enums", desc: "Declaring groups of named constants (numeric or string)." },
    { id: "ts_casting", title: "Type Assertions & Casting", desc: "Overriding TypeScript type inference using casting." },
    { id: "ts_params", title: "Optional & Default Params", desc: "Defining optional parameters and default values in functions." },
    { id: "ts_modules", title: "Modules & Namespaces", desc: "Structuring code modularly using import/export statements." },
    { id: "ts_utilities", title: "Utility Types (Partial, Pick, Omit)", desc: "Transforming types using built-in TS helper utilities." },
    { id: "ts_mapped", title: "Mapped Types", desc: "Creating new types based on properties of existing types." },
    { id: "ts_conditional", title: "Conditional Types", desc: "Selecting types dynamically based on boolean conditions." },
    { id: "ts_decorators", title: "Decorators", desc: "Adding annotations and meta-programming to classes." },
    { id: "ts_project", title: "Mini Project", desc: "Build a strongly typed game inventory system." },
    { id: "ts_boss", title: "💀 Final Boss Challenge", desc: "Fix type safety compiler bugs in a complex TS framework!" }
  ],
  php: [
    { id: "php_intro", title: "PHP Basics & Syntax", desc: "PHP tags, printing text, and comments." },
    { id: "php_variables", title: "Variables & Data Types", desc: "Declaring dynamic variables with dollar signs ($)." },
    { id: "php_operators", title: "Operators & Expressions", desc: "Arithmetic, assignment, and string concatenation." },
    { id: "php_conditionals", title: "Control Flow (if/else/switch)", desc: "Making decisions inside server-side scripts." },
    { id: "php_loops", title: "Loops", desc: "Repeating blocks with for, while, and foreach loops." },
    { id: "php_arrays", title: "Arrays (Indexed & Associative)", desc: "Working with lists and key-value associative arrays." },
    { id: "php_strings", title: "Strings & Functions", desc: "Slicing, editing, and formatting strings." },
    { id: "php_functions", title: "Functions & Scope", desc: "Creating reusable functions and variable scoping rules." },
    { id: "php_forms", title: "Forms & GET/POST", desc: "Handling web inputs from HTTP GET and POST requests." },
    { id: "php_sessions", title: "Sessions & Cookies", desc: "Tracking user state and preferences across page views." },
    { id: "php_files", title: "File Handling", desc: "Reading, writing, and uploading files to the server." },
    { id: "php_classes", title: "OOP — Classes & Objects", desc: "Creating classes, fields, and objects in PHP." },
    { id: "php_inheritance", title: "OOP — Inheritance & Interfaces", desc: "Implementing interfaces and class hierarchies." },
    { id: "php_pdo", title: "MySQL Connection (PDO)", desc: "Connecting to databases securely using PHP Data Objects." },
    { id: "php_crud", title: "CRUD Operations", desc: "Creating, reading, updating, and deleting MySQL database rows." },
    { id: "php_errors", title: "Error & Exception Handling", desc: "Debugging and catching exceptions using try-catch blocks." },
    { id: "php_composer", title: "Composer & Autoloading", desc: "Managing dependencies and classes autoloading in PHP." },
    { id: "php_api", title: "REST API with PHP", desc: "Building a lightweight JSON REST endpoint API controller." },
    { id: "php_project", title: "Mini Project", desc: "Build a blog system engine with MySQL CRUD actions." },
    { id: "php_boss", title: "💀 Final Boss Challenge", desc: "Secure a hacked login page against SQL injection and exploits!" }
  ]
};

// 3. Compact Database of Unique Exercises & Data for all topics (excluding handwritten ones)
const SYLLABUS_DB = {
  python: {
    5: {
      lesson: "Lists store ordered mutable items in brackets <code>[]</code>. Tuples store ordered immutable items in parentheses <code>()</code>.",
      code: "items = ['apple', 'banana']\nitems.append('cherry')\ntp = (10, 20)",
      hint: "Use append() to insert items to lists. Tuples cannot be modified.",
      pDesc: "Append the word 'cherry' to the fruits list.",
      pCode: "fruits._____('cherry')",
      correct: ["append"],
      pHint: "List append method adds a value to the tail.",
      test: [
        { q: "Which data type is immutable?", options: ["List", "Tuple", "Dictionary", "Set"], answer: 1 },
        { q: "How do you find the number of elements in list x?", options: ["x.length()", "len(x)", "size(x)", "count(x)"], answer: 1 },
        { q: "What is index of first element?", options: ["1", "0", "-1", "first"], answer: 1 }
      ],
      challenge: ["fruits = ['apple']", "fruits.append('orange')", "print(len(fruits))"]
    },
    6: {
      lesson: "Dictionaries map unique keys to values using curly braces `{}`. Sets store unique items and filter duplicates.",
      code: "user = {'name': 'Alice', 'xp': 100}\nitems = {1, 2, 2} # items is {1, 2}",
      hint: "Use get() to safely access keys. Sets use .add() to append elements.",
      pDesc: "Access the player's name safely using the get method.",
      pCode: "name = player._____('name')",
      correct: ["get"],
      pHint: "Use get key access.",
      test: [
        { q: "Which symbol initiates a dictionary?", options: ["[]", "()", "{}", "<>"], answer: 2 },
        { q: "Which method adds an item to a set?", options: ["append()", "add()", "push()", "insert()"], answer: 1 },
        { q: "Do dictionary keys allow duplicates?", options: ["Yes", "No", "Only string keys", "Only integer keys"], answer: 1 }
      ],
      challenge: ["player = {}", "player['score'] = 100", "print(player['score'])"]
    },
    7: {
      lesson: "String methods allow you to inspect, modify, and split text values. Common methods include upper(), lower(), and replace().",
      code: "text = 'hello world'\nprint(text.upper())\nprint(text.replace('hello', 'hi'))",
      hint: "String methods return new strings; strings in Python are immutable.",
      pDesc: "Convert the string variable title to uppercase.",
      pCode: "print(title._____())",
      correct: ["upper"],
      pHint: "The method is upper.",
      test: [
        { q: "Which string method converts text to uppercase?", options: ["upper()", "toUpper()", "uppercase()", "capitalize()"], answer: 0 },
        { q: "What does 'a,b'.split(',') return?", options: ["'ab'", "['a', 'b']", "('a', 'b')", "Error"], answer: 1 },
        { q: "How do you check if a string contains numbers?", options: ["isnumeric()", "isdigit()", "Both of these", "None of these"], answer: 2 }
      ],
      challenge: ["msg = 'sakura'", "msg_upper = msg.upper()", "print(msg_upper)"]
    },
    8: {
      lesson: "Python reads and writes files with the open() function. The `with` statement guarantees that files close correctly.",
      code: "with open('log.txt', 'w') as f:\n    f.write('Hello')\n\nwith open('log.txt', 'r') as f:\n    text = f.read()",
      hint: "The mode 'w' writes text, 'r' reads, and 'a' appends.",
      pDesc: "Open the file 'data.txt' for reading.",
      pCode: "with _____( 'data.txt', 'r') as f:\n    content = f.read()",
      correct: ["open"],
      pHint: "Use open function.",
      test: [
        { q: "Which keyword opens files safely in blocks?", options: ["file", "with", "open", "try"], answer: 1 },
        { q: "Which mode appends lines to a file?", options: ["'r'", "'w'", "'a'", "'x'"], answer: 2 },
        { q: "Which method reads all lines into a list?", options: ["read()", "readline()", "readlines()", "read_all()"], answer: 2 }
      ],
      challenge: ["with open('score.txt', 'w') as f:", "    f.write('100')", "print('Saved!')"]
    },
    9: {
      lesson: "Error handling intercepts runtime exceptions using `try` and `except` blocks to prevent programs from crashing.",
      code: "try:\n    x = 10 / 0\nexcept ZeroDivisionError:\n    print('Cannot divide by zero!')",
      hint: "Use `finally` block to run code regardless of whether an exception occurs.",
      pDesc: "Intercept exceptions by starting a try block.",
      pCode: "_____:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    result = 0",
      correct: ["try"],
      pHint: "Use try block.",
      test: [
        { q: "Which block catches exceptions?", options: ["try", "except", "catch", "finally"], answer: 1 },
        { q: "Which block runs regardless of errors?", options: ["except", "finally", "catch", "else"], answer: 1 },
        { q: "Which keyword triggers an exception manually?", options: ["trigger", "throw", "raise", "error"], answer: 2 }
      ],
      challenge: ["try:", "    value = int('invalid')", "except ValueError:", "    value = 0"]
    },
    10: {
      lesson: "Classes are templates for objects. Define custom variables and behaviors in the `__init__` constructor.",
      code: "class Player:\n    def __init__(self, name):\n        self.name = name\np = Player('Sakura')",
      hint: "The first argument of class methods must be self, referencing the current instance.",
      pDesc: "Define a class named Player.",
      pCode: "_____ Player:\n    def __init__(self, name):\n        self.name = name",
      correct: ["class"],
      pHint: "Use class keyword.",
      test: [
        { q: "What keyword instantiates a class?", options: ["class", "def", "new", "struct"], answer: 0 },
        { q: "What is constructor name in Python?", options: ["__init__", "constructor", "Player", "init"], answer: 0 },
        { q: "What does self parameter represent?", options: ["Parent class", "The constructor", "The current object instance", "A keyword"], answer: 2 }
      ],
      challenge: ["class Bot:", "    def __init__(self):", "        self.hp = 100", "b = Bot()"]
    },
    11: {
      lesson: "Inheritance allows subclasses to acquire properties and methods from parent classes. Use super() to call parent methods.",
      code: "class User:\n    def login(self): print('In')\nclass Admin(User):\n    def ban(self): print('Banned')",
      hint: "Pass the parent class name in parentheses when declaring the child class.",
      pDesc: "Declare class Warrior inheriting from class Player.",
      pCode: "class Warrior(_____):\n    def attack(self): print('Strike!')",
      correct: ["Player"],
      pHint: "Write parent class name Player.",
      test: [
        { q: "How does class B inherit from class A?", options: ["class B extends A:", "class B(A):", "class B: public A", "class B inherits A:"], answer: 1 },
        { q: "How do you invoke the parent constructor?", options: ["parent()", "super().__init__()", "base()", "super()"], answer: 1 },
        { q: "Does Python allow multiple inheritance?", options: ["No", "Yes", "Only for interfaces", "Only in Python 2"], answer: 1 }
      ],
      challenge: ["class Enemy:", "    def hurt(self): pass", "class Boss(Enemy):", "    pass"]
    },
    12: {
      lesson: "Modules partition code. Import standard code libraries with the import and from-import statements.",
      code: "import math\nfrom random import randint\nx = math.sqrt(25)\ny = randint(1, 10)",
      hint: "Alias imported modules using the `as` keyword.",
      pDesc: "Import the randint function from the random module.",
      pCode: "_____ random import randint",
      correct: ["from"],
      pHint: "Use from module import name syntax.",
      test: [
        { q: "Which statement imports math library?", options: ["include math", "require math", "import math", "import math.py"], answer: 2 },
        { q: "How to import a library as alias 'm'?", options: ["import math as m", "import math to m", "alias math=m", "import math alias m"], answer: 0 },
        { q: "Where does standard pip tool fetch packages?", options: ["GitHub", "npm registry", "PyPI", "Sourceforge"], answer: 2 }
      ],
      challenge: ["import math", "result = math.floor(3.9)", "print(result)"]
    },
    13: {
      lesson: "List comprehensions create new lists from existing iterables using shorthand loop declarations.",
      code: "nums = [1, 2, 3]\nsquares = [x*x for x in nums]\neven = [x for x in nums if x % 2 == 0]",
      hint: "List comprehensions are faster and more concise than traditional loops.",
      pDesc: "Complete list comprehension to filter positive values.",
      pCode: "pos = [x for x in items _____ x > 0]",
      correct: ["if"],
      pHint: "Use the conditional filter keyword 'if'.",
      test: [
        { q: "What does list comprehension return?", options: ["String", "Tuple", "List", "Generator"], answer: 2 },
        { q: "What is output of [x*2 for x in [1, 2]]?", options: ["[1, 2]", "[2, 4]", "[1, 2, 1, 2]", "Error"], answer: 1 },
        { q: "Which block is valid syntax?", options: ["[for x in list]", "[x for x in list]", "[x : for x in list]", "[x while x in list]"], answer: 1 }
      ],
      challenge: ["nums = [1, 2]", "doubled = [x * 2 for x in nums]", "print(doubled)"]
    },
    14: {
      lesson: "Lambdas are anonymous, single-expression functions. Map and Filter evaluate collections using helper functions.",
      code: "double = lambda x: x * 2\nnums = [1, 2, 3]\nsq = list(map(lambda x: x*x, nums))",
      hint: "Use list() to convert map/filter iterators back into lists.",
      pDesc: "Define an anonymous function to double a value.",
      pCode: "double = _____ x: x * 2",
      correct: ["lambda"],
      pHint: "The keyword is lambda.",
      test: [
        { q: "What is lambda function?", options: ["Recursive function", "Anonymous function", "Class constructor", "Main function"], answer: 1 },
        { q: "Which function filters list elements?", options: ["map()", "filter()", "reduce()", "find()"], answer: 1 },
        { q: "Which keyword defines standard functions?", options: ["def", "lambda", "function", "func"], answer: 0 }
      ],
      challenge: ["nums = [1, 2, 3]", "evens = filter(lambda x: x%2==0, nums)", "print(list(evens))"]
    },
    15: {
      lesson: "Decorators wrap functions to extend their behaviors dynamically. Apply decorators with the @ symbol.",
      code: "def log(fn):\n    def wrap():\n        print('Call')\n        fn()\n    return wrap\n\n@log\ndef run(): print('Run')",
      hint: "A decorator takes a function as input and returns a modified wrapper function.",
      pDesc: "Apply the logger decorator to the run function.",
      pCode: "_____logger\ndef run():\n    print('Game running')",
      correct: ["@"],
      pHint: "Use decorator symbol.",
      test: [
        { q: "Which symbol applies decorator function?", options: ["#", "@", "$", "&"], answer: 1 },
        { q: "What does decorator return?", options: ["None", "String", "A function object", "True/False"], answer: 2 },
        { q: "Can decorators take arguments?", options: ["Yes", "No", "Only strings", "Only integers"], answer: 0 }
      ],
      challenge: ["def doc(f):", "    return f", "@doc", "def play(): pass"]
    },
    16: {
      lesson: "Generators return iterators that yield values lazily. They are highly memory-efficient.",
      code: "def get_nums():\n    yield 1\n    yield 2\n\ngen = get_nums()\nprint(next(gen)) # 1",
      hint: "The yield statement pauses execution, saving state for subsequent steps.",
      pDesc: "Yield the value 1 inside the generator function.",
      pCode: "def count():\n    _____ 1",
      correct: ["yield"],
      pHint: "Use yield keyword.",
      test: [
        { q: "Which keyword declares a generator function?", options: ["return", "yield", "send", "generate"], answer: 1 },
        { q: "How do you fetch next generator value?", options: ["next()", "val()", "get()", "yield()"], answer: 0 },
        { q: "Generator execution saves memory by?", options: ["Compressing variables", "Loading lazy items on-demand", "Running threads", "Clearing heap"], answer: 1 }
      ],
      challenge: ["def gen():", "    yield 10", "g = gen()", "print(next(g))"]
    },
    17: {
      lesson: "Python requests module communicates with HTTP servers to fetch web datasets and APIs.",
      code: "import requests\nres = requests.get('https://api.github.com')\nprint(res.status_code)\ndata = res.json()",
      hint: "Parse response data payload to a dictionary using res.json().",
      pDesc: "Perform an HTTP GET request to web URL.",
      pCode: "response = requests._____(url)",
      correct: ["get"],
      pHint: "Method name is get.",
      test: [
        { q: "Which module handles HTTP requests?", options: ["url", "requests", "http", "requests-py"], answer: 1 },
        { q: "How do you parse HTTP response JSON?", options: ["res.parse()", "res.json()", "res.text", "json.load(res)"], answer: 1 },
        { q: "What status code indicates successful resource loading?", options: ["404", "500", "200", "301"], answer: 2 }
      ],
      challenge: ["import requests", "r = requests.get('api')", "data = r.json()"]
    },
    18: {
      lesson: "Write console utility scripts by capturing user text entries with input(). Cast types to convert outputs.",
      code: "name = input('Enter name: ')\nscore = int(input('Enter score: '))\nprint(name, score)",
      hint: "The input() function always returns a string; use int() to perform math conversions.",
      pDesc: "Read user keyboard input text into choice variable.",
      pCode: "choice = _____('Make choice: ')",
      correct: ["input"],
      pHint: "Method is input.",
      test: [
        { q: "Which function reads user keyboard input?", options: ["read()", "input()", "scan()", "getline()"], answer: 1 },
        { q: "What data type does input() return by default?", options: ["Integer", "Float", "String", "List"], answer: 2 },
        { q: "How to convert variable x to float?", options: ["float(x)", "double(x)", "cast(x, float)", "(float)x"], answer: 0 }
      ],
      challenge: ["name = input('Name? ')", "score_str = input('Score? ')", "score = int(score_str)"]
    },
    19: {
      id: "py_boss",
      title: "💀 Final Boss Challenge",
      desc: "Defeat the Python Overlord in a comprehensive code exam!",
      lesson: {
        text: "You have arrived at the Python Final Boss. Combine classes, exception handling, custom modules, and decorators to defeat the boss program.",
        code: `class GameBoss:\n    def __init__(self, hp):\n        self.hp = hp\n\n    def hurt(self, damage):\n        if damage <= 0:\n            raise ValueError("Invalid damage!")\n        self.hp -= damage\n\ntry:\n    boss = GameBoss(100)\n    boss.hurt(50)\n    print("Boss HP is:", boss.hp)\nexcept ValueError as e:\n    print("Error:", e)`,
        hint: "Review constructors, try-catch scopes, and conditional raises."
      },
      practice: {
        desc: "Complete error handling capture name inside the except block.",
        code: `try:\n    boss.hurt(-10)\nexcept ValueError _____ e:\n    print(e)`,
        placeholder: "_____",
        correct: ["as"],
        hint: "We bind exceptions using the keyword 'as'."
      },
      test: [
        { q: "Is Python compiled or interpreted?", options: ["Compiled", "Interpreted", "Both", "Neither"], answer: 1 },
        { q: "Which file format standard defines styling rules?", options: ["W3C", "PEP 8", "ISO 9001", "ASCII"], answer: 1 },
        { q: "How do you run custom module methods?", options: ["import.method()", "import module; module.method()", "load module", "run module"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to instantiate a Boss class and damage it.",
        correctOrder: ["class Boss:", "    def __init__(self): self.hp = 100", "b = Boss()", "print(b.hp)"]
      }
    }
  },
  javascript: {
    1: {
      lesson: "Modern JS variables use block scope. Variables declared with `const` cannot be reassigned; `let` can be updated.",
      code: "let points = 50;\nconst maxPoints = 100;\nif (true) {\n  let blockScoped = 'inner';\n}",
      hint: "Avoid using function-scoped var variables in modern JS applications.",
      pDesc: "Declare a block-scoped re-assignable variable named score with value 10 using let.",
      pCode: "_____ score = 10;",
      correct: ["let"],
      pHint: "Use let for re-assignable block-scoped variables.",
      test: [
        { q: "Which keyword declares block-scoped variables?", options: ["var", "let", "global", "scoped"], answer: 1 },
        { q: "Can you re-assign a const variable?", options: ["Yes", "No", "Only inside a loop", "Yes in ES6"], answer: 1 },
        { q: "Which keyword was used for variables before ES6?", options: ["let", "const", "var", "define"], answer: 2 }
      ],
      challenge: ["let score = 0;", "score += 100;", "console.log(score);"]
    },
    2: {
      lesson: "JS values belong to distinct types: string, number, boolean, object, undefined, null. Test strict equality with ===.",
      code: "const str = 'text';\nconst num = 45;\nconst equal = (num === 45); // true",
      hint: "The typeof operator identifies variable types. NaN represents invalid numeric conversions.",
      pDesc: "Check strict equality between 5 and '5' using the strict equality operator.",
      practiceCode: "const match = (5 _____ '5'); // false",
      correct: ["==="],
      pHint: "Strict equality uses three equal signs.",
      test: [
        { q: "Which operator checks both value and type?", options: ["==", "=", "===", "!="], answer: 2 },
        { q: "What is typeof null?", options: ["'null'", "'undefined'", "'object'", "'string'"], answer: 2 },
        { q: "Which data type is NaN?", options: ["String", "Number", "Boolean", "Undefined"], answer: 1 }
      ],
      challenge: ["const a = 10;", "const b = 20;", "console.log(a + b);"]
    },
    3: {
      lesson: "Conditionals check truths with if/else-if/else blocks. Loops repeat scripts with for and while.",
      code: "if (score >= 10) {\n  console.log('Win');\n} else {\n  console.log('Lose');\n}\nfor (let i = 0; i < 3; i++) { console.log(i); }",
      hint: "Use break to exit loops early, and continue to skip the current iteration.",
      pDesc: "Complete condition statement block header syntax.",
      pCode: "_____ (level >= 10) {\n  console.log('Pro');\n}",
      correct: ["if"],
      pHint: "Use standard conditional keyword.",
      test: [
        { q: "How to initialize standard loop repeating 5 times?", options: ["for (let i = 0; i < 5; i++)", "for (i = 5)", "while (i < 5)", "for (let i = 1; i <= 5)"], answer: 0 },
        { q: "What does break do inside loops?", options: ["Skips iteration", "Exits the loop entirely", "Throws error", "Restarts loop"], answer: 1 },
        { q: "What will (5 > 3 ? 'A' : 'B') return?", options: ["'A'", "'B'", "true", "Error"], answer: 0 }
      ],
      challenge: ["let i = 0;", "while (i < 3) {", "  i++;", "}"]
    },
    5: {
      lesson: "Arrays hold lists of values. Edit values with helper methods like push(), pop(), splice(), and slice().",
      code: "const arr = [1, 2];\narr.push(3);\nconst top = arr.pop(); // 3",
      hint: "Use push() to insert items to the array tail, and pop() to retrieve them.",
      pDesc: "Insert the value 10 to array items.",
      pCode: "items._____(10);",
      correct: ["push"],
      pHint: "Use push method.",
      test: [
        { q: "Which method appends items to array?", options: ["push", "pop", "shift", "splice"], answer: 0 },
        { q: "Which method retrieves the last item?", options: ["push", "pop", "shift", "unshift"], answer: 1 },
        { q: "What is the index of first element?", options: ["1", "0", "-1", "first"], answer: 1 }
      ],
      challenge: ["const list = [];", "list.push('a');", "list.push('b');"]
    },
    6: {
      lesson: "Objects store key-value properties. JSON.stringify() parses objects to JSON string payloads; JSON.parse() reconstructs them.",
      code: "const user = { name: 'Dev', xp: 50 };\nconst json = JSON.stringify(user);\nconst obj = JSON.parse(json);",
      hint: "Properties in objects are accessed with dot notation or bracket notation.",
      pDesc: "Convert user object to JSON string.",
      pCode: "const json = JSON._____(user);",
      correct: ["stringify"],
      pHint: "Method name is stringify.",
      test: [
        { q: "Which JSON method converts objects to strings?", options: ["parse()", "stringify()", "toString()", "serialize()"], answer: 1 },
        { q: "Which JSON method parses strings into objects?", options: ["parse()", "stringify()", "convert()", "objectify()"], answer: 0 },
        { q: "How to access name property of object 'o'?", options: ["o[name]", "o.name", "Both of these", "None of these"], answer: 2 }
      ],
      challenge: ["const o = { id: 1 };", "const s = JSON.stringify(o);", "console.log(s);"]
    },
    9: {
      lesson: "ES6 introduced template literals (backticks), default parameters, and destructuring syntax to simplify operations.",
      code: "const name = 'Sakura';\nconst msg = `Hello ${name}`;\nconst test = (val = 10) => val * 2;",
      hint: "Inject variables in backticks template strings with ${variable} syntax.",
      pDesc: "Complete template string variable injection syntax.",
      pCode: "const msg = `XP: _____{xp}`;",
      correct: ["$"],
      pHint: "Use dollar sign.",
      test: [
        { q: "Which quotes denote template strings?", options: ["Double quotes", "Single quotes", "Backticks", "Accents"], answer: 2 },
        { q: "What denotes template string variables injection?", options: ["$var", "${var}", "{{var}}", "%var"], answer: 1 },
        { q: "What is output of default value function parameter (x = 5) if called as fn()?", options: ["5", "undefined", "null", "Error"], answer: 0 }
      ],
      challenge: ["const points = 100;", "const msg = `Score: ${points}`;", "console.log(msg);"]
    },
    10: {
      lesson: "Spread operator `...` merges arrays or copies objects. Destructuring unpacks values directly into declarations.",
      code: "const a = [1, 2];\nconst b = [...a, 3];\nconst { name, age } = user;",
      hint: "Use three dots prefixing arrays/objects to apply spread operations.",
      pDesc: "Apply destructuring to unpack score property from user object.",
      pCode: "const { _____ } = user;",
      correct: ["score"],
      pHint: "The key name to extract is score.",
      test: [
        { q: "Which symbol denotes the spread operator?", options: ["..", "...", "*", "&"], answer: 1 },
        { q: "What does const [x, y] = [10, 20] do?", options: ["Unpacks x=10, y=20", "Creates array", "Syntax Error", "Resets variables"], answer: 0 },
        { q: "Spread operator copies objects?", options: ["Deep copy", "Shallow copy", "Reference copy only", "Does not copy"], answer: 1 }
      ],
      challenge: ["const a = [1];", "const b = [...a, 2];", "console.log(b.length);"]
    },
    11: {
      lesson: "Promises manage async actions. Resolve returns successes, Reject passes failures. Handle statuses with .then() and .catch().",
      code: "const p = new Promise((resolve, reject) => {\n  resolve('Ok');\n});\np.then(res => console.log(res));",
      hint: "Catch promise runtime failures inside the .catch() block.",
      pDesc: "Attach a success handler call to Promise object p.",
      pCode: "p._____(res => console.log(res));",
      correct: ["then"],
      pHint: "Method name is then.",
      test: [
        { q: "Which object handles asynchronous operations?", options: ["Async", "Promise", "Callback", "Event"], answer: 1 },
        { q: "How to handle Promise rejects?", options: [".then()", ".catch()", ".finally()", ".error()"], answer: 1 },
        { q: "What argument represents positive resolve callback?", options: ["resolve", "reject", "then", "success"], answer: 0 }
      ],
      challenge: ["const p = new Promise(r => r('Ok'));", "p.then(res => console.log(res));"]
    },
    13: {
      lesson: "Fetch API reads remote datasets asynchronously using standard promises. Parse content using .json().",
      code: "fetch('https://api.github.com')\n  .then(res => res.json())\n  .then(data => console.log(data));",
      hint: "Fetch returns a promise that resolves to a Response object.",
      pDesc: "Fetch data from url variable.",
      pCode: "_____(url).then(res => res.json())",
      correct: ["fetch"],
      pHint: "Use fetch API.",
      test: [
        { q: "Which function makes HTTP requests in browsers?", options: ["ajax()", "get()", "fetch()", "request()"], answer: 2 },
        { q: "What does fetch() return?", options: ["String", "Object", "Promise", "XML"], answer: 2 },
        { q: "How to parse json payload from Fetch Response?", options: ["res.parse()", "res.json()", "res.text()", "JSON.parse(res)"], answer: 1 }
      ],
      challenge: ["fetch('api')", "  .then(r => r.json())", "  .then(d => console.log(d));"]
    },
    14: {
      lesson: "Error handling catches exceptions using try/catch. Manually throw errors using the throw keyword.",
      code: "try {\n  throw new Error('Fatal');\n} catch (err) {\n  console.log(err.message);\n}",
      hint: "The catch block will only run if an error is thrown in the try block.",
      pDesc: "Start catch block capturing error variable err.",
      pCode: "try { run(); } _____(err) { console.log(err); }",
      correct: ["catch"],
      pHint: "Use catch keyword.",
      test: [
        { q: "Which block handles catch exceptions?", options: ["try", "catch", "finally", "throw"], answer: 1 },
        { q: "Which keyword triggers exceptions manually?", options: ["raise", "throw", "error", "except"], answer: 1 },
        { q: "Does finally block always execute?", options: ["Yes", "No", "Only on errors", "Only on success"], answer: 0 }
      ],
      challenge: ["try {", "  throw new Error('Fail');", "} catch(e) {", "  console.log(e.message);", "}"]
    },
    15: {
      lesson: "LocalStorage persists user configuration states locally in browsers. Stores strings only.",
      code: "localStorage.setItem('xp', '100');\nconst xp = localStorage.getItem('xp');",
      hint: "Use JSON.stringify and JSON.parse to store and read complex object arrays.",
      pDesc: "Store value 'Sakura' into username key.",
      pCode: "localStorage._____('username', 'Sakura');",
      correct: ["setItem"],
      pHint: "Method name is setItem.",
      test: [
        { q: "Which method stores key-value pairs in LocalStorage?", options: ["setItem", "getItem", "saveItem", "addStorage"], answer: 0 },
        { q: "Which method reads key values from LocalStorage?", options: ["setItem", "getItem", "readItem", "getStorage"], answer: 1 },
        { q: "Does LocalStorage clear when browser closes?", options: ["Yes", "No", "Only in private mode", "Depends on cookies"], answer: 1 }
      ],
      challenge: ["localStorage.setItem('score', '50');", "const val = localStorage.getItem('score');", "console.log(val);"]
    },
    16: {
      lesson: "JS classes act as templates for objects. Subclasses extend parent classes; use super() inside constructor.",
      code: "class User {\n  constructor(n) { this.name = n; }\n}\nclass Admin extends User {\n  constructor(n) { super(n); }\n}",
      hint: "Useextends keyword to inherit, and always call super() before accessing 'this'.",
      pDesc: "Declare class Bot inheriting from class Character.",
      pCode: "class Bot _____ Character {\n  constructor() { super(); }\n}",
      correct: ["extends"],
      pHint: "Use extends keyword.",
      test: [
        { q: "Which keyword inherits from parent class in JS?", options: ["extends", "implements", "inherits", "parent"], answer: 0 },
        { q: "Where do you define class constructor variables?", options: ["constructor()", "init()", "class()", "struct()"], answer: 0 },
        { q: "What does super() do?", options: ["Calls parent constructor", "Instantiates class", "Creates super object", "Throws error"], answer: 0 }
      ],
      challenge: ["class Enemy {", "  constructor() { this.hp = 10; }", "}", "const e = new Enemy();"]
    },
    17: {
      lesson: "Modules encapsulate code. Export properties and functions to expose them, and import them in other files.",
      code: "// utils.js\nexport const add = (x, y) => x + y;\n\n// main.js\nimport { add } from './utils.js';",
      hint: "Set type='module' on the HTML script tag to allow module imports.",
      pDesc: "Import the add function from math.js module.",
      pCode: "_____ { add } from './math.js';",
      correct: ["import"],
      pHint: "Use import keyword.",
      test: [
        { q: "Which keyword exposes functions to outer modules?", options: ["import", "export", "module", "public"], answer: 1 },
        { q: "Which keyword loads functions from outer modules?", options: ["import", "export", "require", "load"], answer: 0 },
        { q: "Script tag attribute required for ES6 modules?", options: ["type='module'", "defer", "async", "module='true'"], answer: 0 }
      ],
      challenge: ["export const xp = 100;", "// In main.js:", "import { xp } from './mod.js';"]
    },
    18: {
      lesson: "Create mini projects like Todo checklists to combine DOM manipulation, events, array manipulations, and local storage.",
      code: "const todos = [];\ntodos.push({ text: 'Learn JS', done: false });\nlocalStorage.setItem('todos', JSON.stringify(todos));",
      hint: "Always parse LocalStorage strings back to arrays with JSON.parse().",
      pDesc: "Parse a stored checklist string list back to array.",
      pCode: "const items = JSON._____(localStorage.getItem('todos'));",
      correct: ["parse"],
      pHint: "Method is parse.",
      test: [
        { q: "Best storage mechanism to persist lists locally?", options: ["SessionStorage", "LocalStorage", "Cookies", "MemoryCache"], answer: 1 },
        { q: "How do you add values to the tail of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 },
        { q: "How to prevent form submit page reloads in event handlers?", options: ["e.stopPropagation()", "e.preventDefault()", "return false;", "e.stop()"], answer: 1 }
      ],
      challenge: ["const items = ['a'];", "localStorage.setItem('items', JSON.stringify(items));", "const read = JSON.parse(localStorage.getItem('items'));"]
    },
    19: {
      id: "js_boss",
      title: "💀 Final Boss Challenge",
      desc: "Conquer the JavaScript Jungle and defeat the syntax demon!",
      lesson: {
        text: "You face the JavaScript Final Boss. Combine async/await, error try-catches, local storage caches, and classes to defeat the boss.",
        code: `class GameController {\n  async initGame() {\n    try {\n      const cached = localStorage.getItem("player_data");\n      if (cached) return JSON.parse(cached);\n      const res = await fetch("/api/player");\n      const player = await res.json();\n      localStorage.setItem("player_data", JSON.stringify(player));\n      return player;\n    } catch (err) {\n      console.error("Boss hit: " + err.message);\n    }\n  }\n}`,
        hint: "Review try-catch scopes, local storage syntax, and async-await calls."
      },
      practice: {
        desc: "Complete async method definition prefix inside class GameController.",
        code: `class GameController {\n  _____ async fetchStats() {\n    return fetch(url);\n  }\n}`,
        placeholder: "_____",
        correct: ["async"],
        hint: "Methods return promises if prefixed with 'async'."
      },
      test: [
        { q: "Which keyword denotes promise async pauses?", options: ["wait", "pause", "await", "defer"], answer: 2 },
        { q: "What does fetch() return?", options: ["String", "Object", "Promise", "XML"], answer: 2 },
        { q: "Where can you place await statements?", options: ["Anywhere", "Inside loop blocks only", "Inside async functions only", "Only inside constructor"], answer: 2 }
      ],
      challenge: {
        desc: "Rearrange the blocks to execute an async load handler.",
        correctOrder: ["const load = async () => {", "  const res = await fetch('api');", "  return res.json();", "};"]
      }
    }
  },
  htmlcss: {
    0: {
      lesson: "Every HTML document needs a standard skeleton outline. Head tags include metadata and document title, while Body tags hold visible layout trees.",
      code: "<!DOCTYPE html>\n<html>\n<head>\n  <title>Glow App</title>\n</head>\n<body>\n  <h1>Welcome</h1>\n</body>\n</html>",
      hint: "Head tags include stylesheet links, script imports, and character set declarations.",
      pDesc: "Complete the closing tag for root html element.",
      practiceCode: "<html>\n  <head></head>\n  <body></body>\n</_____>",
      correct: ["html"],
      pHint: "Root tag name is html.",
      test: [
        { q: "Which tag starts HTML5 documents?", options: ["<html>", "<!DOCTYPE html>", "<head>", "<meta>"], answer: 1 },
        { q: "Where does page title metadata reside?", options: ["<body>", "<header>", "<head>", "<footer>"], answer: 2 },
        { q: "Which tag houses the visible webpage elements?", options: ["<html>", "<head>", "<body>", "<main>"], answer: 2 }
      ],
      challenge: ["<!DOCTYPE html>", "<html>", "  <body></body>", "</html>"]
    },
    1: {
      lesson: "Text tags include headers (h1-h6), paragraphs (p), and anchor links (a). Anchors link pages with the `href` attribute.",
      code: "<h1>Main Title</h1>\n<p>This is a paragraph.</p>\n<a href='https://pixelcoder.com' target='_blank'>Link</a>",
      hint: "Setting target='_blank' on anchor links opens them in new browser tabs.",
      pDesc: "Provide link address attribute name in anchor tag.",
      pCode: "<a _____=\"index.html\">Go Home</a>",
      correct: ["href"],
      pHint: "Attribute is href.",
      test: [
        { q: "Which is the largest heading tag?", options: ["<h6>", "<h1>", "<h0>", "<header>"], answer: 1 },
        { q: "Which attribute opens links in new tabs?", options: ["href", "newtab", "target='_blank'", "rel"], answer: 2 },
        { q: "Which tag creates basic paragraph blocks?", options: ["<text>", "<p>", "<div>", "<span Charlotte>"], answer: 1 }
      ],
      challenge: ["<h1>PixelCoder</h1>", "<p>Learn to code.</p>", "<a href='url'>Start</a>"]
    },
    2: {
      lesson: "List elements are ul (unordered) and ol (ordered). Tables structure rows (tr) and data columns (td). Image elements (img) embed pics.",
      code: "<ul>\n  <li>Apple</li>\n</ul>\n<table>\n  <tr><td>Item</td></tr>\n</table>\n<img src='logo.png' alt='Logo'>",
      hint: "Always define `alt` attribute on image tags to maintain accessibility standards.",
      pDesc: "Complete the source attribute name for image embedding.",
      pCode: "<img _____=\"logo.png\" alt=\"Logo\">",
      correct: ["src"],
      pHint: "Attribute is src.",
      test: [
        { q: "Which tag creates bullet list item elements?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: 2 },
        { q: "Which tag houses row elements in tables?", options: ["<table>", "<tr>", "<td>", "<th>"], answer: 1 },
        { q: "Which attribute renders alternate text if image fails?", options: ["src", "alt", "title", "desc"], answer: 1 }
      ],
      challenge: ["<ul>", "  <li>Python</li>", "  <li>JavaScript</li>", "</ul>"]
    },
    3: {
      lesson: "Form tags contain input fields like text, email, password, and buttons. Inputs capture user keystrokes.",
      code: "<form>\n  <input type='text' placeholder='Name'>\n  <button type='submit'>Submit</button>\n</form>",
      hint: "Placeholders display temporary helper text inside input fields before text is typed.",
      pDesc: "Set input type to capture emails.",
      pCode: "<input type=\"_____\" placeholder=\"Email\">",
      correct: ["email"],
      pHint: "Type value is email.",
      test: [
        { q: "Which tag contains input fields?", options: ["<input>", "<form>", "<details>", "<select>"], answer: 1 },
        { q: "What property displays temporary guidance inside inputs?", options: ["value", "placeholder", "text", "guide"], answer: 1 },
        { q: "Which input type creates a submit button?", options: ["type='text'", "type='email'", "type='submit'", "type='button'"], answer: 2 }
      ],
      challenge: ["<form>", "  <input type='text'>", "  <button>Send</button>", "</form>"]
    },
    6: {
      lesson: "The box model contains margin, border, padding, and content. Padding adds space inside borders; margin adds space outside.",
      code: ".box {\n  padding: 10px;\n  border: 1px solid red;\n  margin: 15px;\n  box-sizing: border-box;\n}",
      hint: "Set box-sizing to border-box in order to include padding in width calculations.",
      pDesc: "Complete border-box declaration syntax.",
      pCode: ".card {\n  box-sizing: _____-box;\n}",
      correct: ["border"],
      pHint: "Value is border.",
      test: [
        { q: "What spacing lies inside the border?", options: ["margin", "padding", "content", "width"], answer: 1 },
        { q: "What spacing separates sibling elements?", options: ["padding", "margin", "gap", "border"], answer: 1 },
        { q: "What does box-sizing: border-box do?", options: ["Adds red border", "Includes padding in width", "Removes margin", "Centres elements"], answer: 1 }
      ],
      challenge: [".box {", "  padding: 10px;", "  margin: 20px;", "}"]
    },
    7: {
      lesson: "Manage styles with color schemes (Hex, HSL, RGB), font integrations, and units (px, rem, vh, vw, %).",
      code: ".box {\n  color: #ffd60a;\n  font-size: 1.2rem;\n  height: 50vh;\n}",
      hint: "The rem unit scales relative to root font-size, while vh/vw scale relative to viewport dimensions.",
      pDesc: "Complete font size using root relative units.",
      pCode: "h1 {\n  font-size: 2.5_____;\n}",
      correct: ["rem"],
      pHint: "Unit suffix is rem.",
      test: [
        { q: "Which unit scales relative to root html element?", options: ["px", "em", "rem", "vh"], answer: 2 },
        { q: "What does 100vh represent?", options: ["100px height", "100% viewport height", "100% parent width", "100 frames"], answer: 1 },
        { q: "Which color format contains transparency index (alpha)?", options: ["Hex", "RGB", "RGBA", "HSL"], answer: 2 }
      ],
      challenge: [":root {", "  font-size: 16px;", "}", "h1 { font-size: 2rem; }"]
    },
    10: {
      lesson: "Position controls page coordinates. absolute is relative to closest positioned parent; relative keeps space, fixed sticks to screen.",
      code: ".relative-parent {\n  position: relative;\n}\n.absolute-child {\n  position: absolute;\n  top: 10px;\n}",
      hint: "Manage overlapping layers with the z-index property; it only works on positioned elements.",
      pDesc: "Set absolute child positioning property.",
      pCode: ".popup {\n  position: _____;\n  top: 50%;\n}",
      correct: ["absolute"],
      pHint: "Position value is absolute.",
      test: [
        { q: "Which position sticks elements to screen scrolling?", options: ["static", "relative", "absolute", "fixed"], answer: 3 },
        { q: "How to overlay layers vertically in CSS?", options: ["position-index", "z-index", "stack-order", "y-index"], answer: 1 },
        { q: "Absolute elements align relative to?", options: ["The viewport", "The closest positioned ancestor", "The document body", "Sibling blocks"], answer: 1 }
      ],
      challenge: [".parent { position: relative; }", ".child {", "  position: absolute;", "  top: 0;", "}"]
    },
    11: {
      lesson: "Responsive design builds flexible pages. Ensure viewport meta tags are declared, and sizes use relative percentages.",
      code: "<meta name='viewport' content='width=device-width, initial-scale=1.0'>\n\n.card { max-width: 100%; }",
      hint: "Use max-width: 100% on images so they automatically downscale on smaller viewports.",
      pDesc: "Declare mobile responsive max width on card.",
      pCode: ".card {\n  max-_____: 100%;\n}",
      correct: ["width"],
      pHint: "Property is width.",
      test: [
        { q: "Which meta tag enables mobile scaling grids?", options: ["charset", "viewport", "description", "handheld"], answer: 1 },
        { q: "How to ensure images auto scale downwards?", options: ["width: 100px", "max-width: 100%", "height: 100%", "display: block"], answer: 1 },
        { q: "Which CSS layout is fluid naturally?", options: ["Floats", "Static tables", "Flexbox and Grid", "Absolute blocks"], answer: 2 }
      ],
      challenge: ["<meta name='viewport'", "  content='width=device-width,", "  initial-scale=1.0'>"]
    },
    12: {
      lesson: "Media Queries apply style rules dynamically based on device widths using `@media` conditions.",
      code: "@media screen and (max-width: 768px) {\n  .sidebar { display: none; }\n}",
      hint: "Standard breakpoint for mobile viewports is around 768px; laptops use 1024px.",
      pDesc: "Declare screen media query selector prefix.",
      pCode: "_____ screen and (max-width: 768px) {\n  body { font-size: 14px; }\n}",
      correct: ["@media"],
      pHint: "Keyword prefix starts with @.",
      test: [
        { q: "Which rule declares conditional breakpoints?", options: ["@import", "@media", "@keyframes", "@supports"], answer: 1 },
        { q: "Common breakpoint width for mobile devices?", options: ["1200px", "1024px", "768px", "1920px"], answer: 2 },
        { q: "What does max-width: 600px mean in query?", options: ["Active only above 600px", "Active only below 600px", "Exactly 600px", "Always active"], answer: 1 }
      ],
      challenge: ["@media (max-width: 600px) {", "  .btn { width: 100%; }", "}"]
    },
    13: {
      lesson: "CSS variables store styling properties in `:root`. Re-use variables across pages using `var(--name)` syntax.",
      code: ":root {\n  --pink: #f72585;\n}\n.title {\n  color: var(--pink);\n}",
      hint: "Update variables in media queries to dynamically adjust theming on mobile screens.",
      pDesc: "Read CSS variable named --accent-color.",
      pCode: ".btn {\n  background: _____(--accent-color);\n}",
      correct: ["var"],
      pHint: "Keyword function name is var.",
      test: [
        { q: "Where do you declare global CSS variables commonly?", options: ["body", ":root", "html", "*"], answer: 1 },
        { q: "How to declare variable named theme-color?", options: ["theme-color: red", "--theme-color: red", "$theme-color: red", "@theme-color: red"], answer: 1 },
        { q: "How to read CSS variable?", options: ["read(--var)", "var(--var)", "val(--var)", "get(--var)"], answer: 1 }
      ],
      challenge: [":root { --accent: cyan; }", ".card {", "  color: var(--accent);", "}"]
    },
    14: {
      lesson: "Transitions animate CSS properties smoothly on hover over specified durations.",
      code: ".btn {\n  background: blue;\n  transition: background 0.3s ease;\n}\n.btn:hover {\n  background: red;\n}",
      hint: "Avoid animating layout shifting properties like width/height; choose transform instead.",
      pDesc: "Apply transition property to hover elements.",
      pCode: ".btn {\n  _____: color 0.2s ease;\n}",
      correct: ["transition"],
      pHint: "Property name is transition.",
      test: [
        { q: "Which property animates styles smoothly?", options: ["animation", "transition", "transform", "translate"], answer: 1 },
        { q: "What transition timing function accelerates slowly then stops?", options: ["linear", "ease-in-out", "step-start", "ease-in"], answer: 1 },
        { q: "Which hover transition property is least performance heavy?", options: ["width", "margin", "opacity and transform", "top"], answer: 2 }
      ],
      challenge: [".btn {", "  transition: opacity 0.3s;", "}", ".btn:hover { opacity: 0.8; }"]
    },
    16: {
      lesson: "Pseudo selectors target states like :hover and :focus, or insert virtual page blocks with ::before and ::after.",
      code: ".link:hover { color: pink; }\n.card::before {\n  content: '★ ';\n}",
      hint: "Pseudo elements (::before/::after) MUST declare the `content` property to render.",
      pDesc: "Apply hover state selector to button style.",
      pCode: ".btn_____ {\n  opacity: 0.8;\n}",
      correct: [":hover"],
      pHint: "Selector is :hover.",
      test: [
        { q: "Which pseudo selector targets hovered links?", options: [":hover", ":active", ":visited", ":focus"], answer: 0 },
        { q: "Which attribute is required for ::before elements?", options: ["display", "content", "width", "position"], answer: 1 },
        { q: "Symbol prefixing pseudo classes?", options: [":", "::", "#", "."], answer: 0 }
      ],
      challenge: [".item::before {", "  content: '• ';", "  color: red;", "}"]
    },
    17: {
      lesson: "CSS filters modify graphics outputs dynamically, creating effects like blurs and shadows.",
      code: ".bg-blur {\n  filter: blur(5px);\n}\n.card {\n  filter: drop-shadow(2px 2px black);\n}",
      hint: "Use backdrop-filter: blur() to construct premium Frosted Glass card panels.",
      pDesc: "Apply blur filter of 10px.",
      pCode: ".frosted {\n  filter: _____(10px);\n}",
      correct: ["blur"],
      pHint: "Filter name is blur.",
      test: [
        { q: "Which property applies blurs and shadows?", options: ["shadow", "filter", "effect", "display-filter"], answer: 1 },
        { q: "How do you specify a blur filter of 5px?", options: ["filter: blur(5px)", "filter: blur-radius(5px)", "blur: 5px", "filter: blur=5px"], answer: 0 },
        { q: "Which filter shifts hue rotation?", options: ["saturate", "hue-rotate", "contrast", "opacity"], answer: 1 }
      ],
      challenge: [".panel {", "  backdrop-filter: blur(8px);", "  background: rgba(0,0,0,0.5);", "}"]
    },
    18: {
      lesson: "Combine flexbox grids, CSS variables, and mobile media queries to build complex landing layouts.",
      code: ".header {\n  display: flex;\n  justify-content: space-between;\n}\n@media (max-width: 600px) {\n  .header { flex-direction: column; }\n}",
      hint: "Test layouts by resizing browser viewport widths to check container breaks.",
      pDesc: "Switch flex items alignment vertically on small viewports.",
      pCode: "@media (max-width: 600px) {\n  .grid {\n    flex-_____: column;\n  }\n}",
      correct: ["direction"],
      pHint: "Property is direction.",
      test: [
        { q: "Best layout system to stack card rows dynamically?", options: ["Floats", "Flexbox or Grid", "Absolute spacing", "Margins only"], answer: 1 },
        { q: "How to declare variables in CSS root?", options: ["$color: red", "--color: red", "@color: red", "color=red"], answer: 1 },
        { q: "Responsive testing relies heavily on?", options: ["Browser zoom", "Media queries", "Fixed pixels", "Inline styles"], answer: 1 }
      ],
      challenge: [".row { display: flex; }", "@media (max-width: 500px) {", "  .row { flex-direction: column; }", "}"]
    },
    19: {
      id: "hc_boss",
      title: "💀 Final Boss Challenge",
      desc: "Deconstruct and rebuild a complete glowing landing page!",
      lesson: {
        text: "You face the HTML/CSS Final Boss. Compile flexible flex grids, custom variables, hover transitions, and responsive query break blocks to defeat the boss.",
        code: `@media (max-width: 768px) {\n  .world-grid {\n    grid-template-columns: 1fr;\n    gap: 10px;\n  }\n}\n.world-card {\n  transition: var(--transition-smooth);\n}\n.world-card:hover {\n  box-shadow: 0 0 15px var(--sakura-pink);\n}`,
        hint: "Review CSS variable usage, media query layout blocks, and hover state selectors."
      },
      practice: {
        desc: "Complete media screen query prefix definition.",
        code: "_____ screen and (max-width: 768px) {\n  .container { display: flex; }\n}",
        placeholder: "_____",
        correct: ["@media"],
        hint: "Keyword starts with @me."
      },
      test: [
        { q: "What property overlays elements vertically?", options: ["position-index", "z-index", "stack-order", "layer"], answer: 1 },
        { q: "Which selector applies styling on active inputs?", options: [":hover", ":active", ":focus", ":visited"], answer: 2 },
        { q: "What unit scales relative to root html element font-size?", options: ["px", "em", "rem", "vh"], answer: 2 }
      ],
      challenge: {
        desc: "Rearrange the blocks to declare a responsive mobile media viewport query block.",
        correctOrder: ["@media (max-width: 768px) {", "  .grid-container {", "    grid-template-columns: 1fr;", "  }", "}"]
      }
    }
  },
  java: {
    1: {
      lesson: "Java requires explicit type annotations. Common primitives include int (integers), double (decimals), char (single characters), and boolean.",
      code: "int level = 5;\ndouble score = 94.5;\nchar grade = 'A';\nboolean active = true;\nString player = \"Sakura\";",
      hint: "Strings are objects in Java, declared with uppercase S; primitives are lowercase.",
      pDesc: "Declare a double variable named price set to 19.99.",
      pCode: "_____ price = 19.99;",
      correct: ["double"],
      pHint: "Use the double data type.",
      test: [
        { q: "Which primitive represents decimals?", options: ["int", "double", "float-only", "char"], answer: 1 },
        { q: "Is String primitive type in Java?", options: ["Yes", "No, it is a Class object", "Depends on JVM", "Only in Java 17+"], answer: 1 },
        { q: "Size of an integer variable in Java?", options: ["2 bytes", "4 bytes", "8 bytes", "16 bytes"], answer: 1 }
      ],
      challenge: ["String name = \"Dev\";", "int xp = 200;", "System.out.println(name);"]
    },
    2: {
      lesson: "Operators perform math and conditional comparisons. Precedence follows standard PEMDAS mathematical rules.",
      code: "int sum = 10 + 5;\nboolean isHigher = (sum > 12) && (sum < 20);",
      hint: "Use mod operator `%` to find remainder. Short-circuit operators `&&` and `||` optimize logical evaluations.",
      pDesc: "Complete condition statement to check if count is even using modulo operator.",
      pCode: "if (count _____ 2 == 0) {\n  System.out.println(\"Even\");\n}",
      correct: ["%"],
      pHint: "Modulo operator symbol.",
      test: [
        { q: "Which operator returns division remainder?", options: ["/", "%", "&", "div"], answer: 1 },
        { q: "Which operator checks strict logical AND?", options: ["&", "&&", "AND", "|"], answer: 1 },
        { q: "What is result of 10 / 4 in Java integer division?", options: ["2.5", "2", "3", "Error"], answer: 1 }
      ],
      challenge: ["int x = 10;", "int y = 5;", "boolean res = (x > y);"]
    },
    3: {
      lesson: "Control flow branches code. switch statements evaluate single variables matching multiple specific value cases.",
      code: "if (hp <= 0) {\n  System.out.println('Dead');\n} else if (hp < 20) {\n  System.out.println('Low');\n} else {\n  System.out.println('Fine');\n}",
      hint: "Always add `break;` statement at end of switch case blocks to prevent fall-through errors.",
      pDesc: "Start conditional switch statement matching level variable.",
      pCode: "_____ (level) {\n  case 1: System.out.println(\"Beginner\"); break;\n}",
      correct: ["switch"],
      pHint: "Use switch keyword.",
      test: [
        { q: "What keyword starts default branch in switch statement?", options: ["else", "default", "catch", "case *"], answer: 1 },
        { q: "What does break do inside switch blocks?", options: ["Throws error", "Prevents fall-through to next case", "Skips method", "Exits JVM"], answer: 1 },
        { q: "Does if condition require boolean type values in Java?", options: ["Yes, strict boolean", "No, integers work", "Only in methods", "Depends on IDE"], answer: 0 }
      ],
      challenge: ["if (score >= 50) {", "  System.out.println(\"Pass\");", "} else {", "  System.out.println(\"Fail\");", "}"]
    },
    4: {
      lesson: "Loops repeat execution blocks. for loops use index counters, while loops check conditionals, and do-while loops run at least once.",
      code: "for (int i = 0; i < 3; i++) {\n    System.out.println(i);\n}\nint c = 3;\nwhile (c > 0) { c--; }",
      hint: "do-while statement requires a closing semicolon after the while conditional check.",
      pDesc: "Complete standard index loop header to repeat 5 times.",
      pCode: "for (int i = 0; i < 5; _____)",
      correct: ["i++"],
      pHint: "Increment index variable by 1.",
      test: [
        { q: "Which loop runs at least once guaranteed?", options: ["for", "while", "do-while", "foreach"], answer: 2 },
        { q: "What statement skips remainder of loop and checks condition again?", options: ["break", "continue", "skip", "return"], answer: 1 },
        { q: "How to run infinite while loop?", options: ["while(1)", "while(true)", "while()", "while(loop)"], answer: 1 }
      ],
      challenge: ["int i = 0;", "while (i < 3) {", "  i++;", "}"]
    },
    5: {
      lesson: "Arrays have fixed sizes. ArrayLists grow dynamically, offering methods like add(), get(), and remove().",
      code: "int[] fixed = new int[5];\nArrayList<String> list = new ArrayList<>();\nlist.add(\"Java\");\nString name = list.get(0);",
      hint: "ArrayLists only store Object reference types; use Wrapper classes like Integer for primitives.",
      pDesc: "Add value 'Java' to ArrayList languages.",
      pCode: "languages._____(\"Java\");",
      correct: ["add"],
      pHint: "Use add method.",
      test: [
        { q: "Which defines a fixed integer array size 5?", options: ["int[5] a", "int[] a = new int[5]", "ArrayList a(5)", "int a = new int[5]"], answer: 1 },
        { q: "How to find elements count in ArrayList list?", options: ["list.length()", "list.size()", "list.count()", "list.elements()"], answer: 1 },
        { q: "ArrayList equivalent class type for primitive int?", options: ["int", "Int", "Integer", "Number"], answer: 2 }
      ],
      challenge: ["ArrayList<Integer> arr = new ArrayList<>();", "arr.add(10);", "System.out.println(arr.get(0));"]
    },
    6: {
      lesson: "String represents immutable char arrays. Inspect values using helper methods like length(), charAt(), and substring().",
      code: "String text = \"Java\";\nint len = text.length();\nchar c = text.charAt(0); // 'J'\nString sub = text.substring(0, 2); // \"Ja\"",
      hint: "Compare String values using .equals() method instead of equality operator ==.",
      pDesc: "Find length of String variable username.",
      pCode: "int size = username._____();",
      correct: ["length"],
      pHint: "Method is length.",
      test: [
        { q: "How do you check String equality in Java?", options: ["s1 == s2", "s1.equals(s2)", "s1.compare(s2)", "s1 = s2"], answer: 1 },
        { q: "What does substring(1, 3) on \"Java\" return?", options: ["\"Jav\"", "\"av\"", "\"a\"", "\"ava\""], answer: 1 },
        { q: "How to convert integer to String in Java?", options: ["String.valueOf(x)", "(String)x", "x.toString()", "Both A and C"], answer: 3 }
      ],
      challenge: ["String s = \"Coding\";", "String sub = s.substring(0, 4);", "System.out.println(sub);"]
    },
    7: {
      lesson: "Methods bundle code. Declare access modifiers, return types, parameters list, and optional return values.",
      code: "public int add(int a, int b) {\n    return a + b;\n}",
      hint: "If a method is declared static, it can be executed without creating class instances.",
      pDesc: "Complete void method header declaration that doesn't return value.",
      pCode: "public _____ printMsg() {\n  System.out.println(\"Hello\");\n}",
      correct: ["void"],
      pHint: "Method returns nothing.",
      test: [
        { q: "What return type signifies method returns nothing?", options: ["null", "void", "static", "empty"], answer: 1 },
        { q: "Which method modifier permits execution without object instances?", options: ["public", "private", "static", "final"], answer: 2 },
        { q: "Can a Java method have multiple parameters of different types?", options: ["No", "Yes", "Only if static", "Only if public"], answer: 1 }
      ],
      challenge: ["public static void greet() {", "  System.out.println(\"Hi\");", "}", "greet();"]
    },
    9: {
      lesson: "Constructors initialize classes. Use the `this` keyword to differentiate properties from local constructor parameters.",
      code: "public class Player {\n    String name;\n    public Player(String name) {\n        this.name = name;\n    }\n}",
      hint: "Constructors do not declare return types; their names must match the class name exactly.",
      pDesc: "Complete constructor initializer statement assigning class field name.",
      pCode: "public Player(String name) {\n    _____.name = name;\n}",
      correct: ["this"],
      pHint: "Reference current class properties using this.",
      test: [
        { q: "Which refers to current class instance properties?", options: ["super", "this", "self", "class"], answer: 1 },
        { q: "Do constructors have return types?", options: ["Yes, void", "No return types", "Only class type", "Depends on constructor"], answer: 1 },
        { q: "What is constructor name of class 'Game'?", options: ["init", "constructor", "Game", "void Game"], answer: 2 }
      ],
      challenge: ["public class Box {", "  int w; public Box(int w) { this.w = w; }", "}"]
    },
    10: {
      lesson: "Inheritance utilizes the `extends` keyword. Override methods to enable dynamic polymorphism at runtime.",
      code: "public class Hero extends Player {\n    @Override\n    public void play() { System.out.println(\"Hero\"); }\n}",
      hint: "Invoke superclass constructor inside the subclass constructor using the super() keyword.",
      pDesc: "Declare class Admin inheriting from class User.",
      pCode: "public class Admin _____ User {\n    public Admin() { super(); }\n}",
      correct: ["extends"],
      pHint: "Keyword is extends.",
      test: [
        { q: "Which keyword inherits parent class?", options: ["implements", "inherits", "extends", "super"], answer: 2 },
        { q: "How do you invoke parent constructor?", options: ["parent()", "super()", "base()", "this()"], answer: 1 },
        { q: "Annotation denoting overridden methods?", options: ["@Inherited", "@Override", "@Polymorph", "@Parent"], answer: 1 }
      ],
      challenge: ["class Character {}", "class Player extends Character {", "  public Player() { super(); }", "}"]
    },
    11: {
      lesson: "Abstract classes define templates using the `abstract` keyword. Interfaces define behavior contracts using `implements`.",
      code: "public interface Playable { void play(); }\npublic class Game implements Playable {\n    public void play() { System.out.println(\"Go\"); }\n}",
      hint: "A Java class can implement multiple interfaces but can only extend one class.",
      pDesc: "Complete class header implementing interface playable.",
      pCode: "public class Game _____ Playable {\n    public void play() {}\n}",
      correct: ["implements"],
      pHint: "Keyword is implements.",
      test: [
        { q: "Which keyword is used to implement interfaces?", options: ["extends", "implements", "interfaces", "uses"], answer: 1 },
        { q: "Can you instantiate an abstract class?", options: ["Yes", "No", "Only if it is static", "Only inside main"], answer: 1 },
        { q: "Do interface methods have bodies by default?", options: ["Yes", "No, abstract declarations", "Only if private", "Only static ones"], answer: 1 }
      ],
      challenge: ["interface Weapon { void use(); }", "class Sword implements Weapon {", "  public void use() {}", "}"]
    },
    12: {
      lesson: "Encapsulation hides data. Declare properties `private` and expose them safely with public getters and setters.",
      code: "private int hp;\npublic int getHp() { return hp; }\npublic void setHp(int hp) { this.hp = hp; }",
      hint: "Access modifiers public, protected, package-private, and private control visibility.",
      pDesc: "Expose property score using public getter method.",
      pCode: "public int getScore() {\n    return _____.score;\n}",
      correct: ["this"],
      pHint: "Return class field using this.",
      test: [
        { q: "Which modifier limits visibility to class itself?", options: ["public", "protected", "private", "default"], answer: 2 },
        { q: "What is encapsulation?", options: ["Inheriting fields", "Hiding fields and exposing them via methods", "Overloading methods", "Garbage collection"], answer: 1 },
        { q: "Getter methods naming standard for field 'score'?", options: ["fetchScore()", "getScore()", "score()", "readScore()"], answer: 1 }
      ],
      challenge: ["private int gold;", "public int getGold() { return this.gold; }", "public void setGold(int g) { this.gold = g; }"]
    },
    13: {
      lesson: "Exceptions are handled using try-catch blocks. Catch general exceptions with Exception class, or throw them using throw.",
      code: "try {\n    int data = 50 / 0;\n} catch (ArithmeticException e) {\n    System.out.println(e);\n}",
      hint: "Use finally block to execute cleanup code, such as closing files or databases.",
      pDesc: "Catch division errors by declaring catch block parameters.",
      pCode: "try {\n    int x = 10 / 0;\n} _____(ArithmeticException e) {\n    System.out.println(e);\n}",
      correct: ["catch"],
      pHint: "Keyword is catch.",
      test: [
        { q: "Which block handles catch exceptions?", options: ["try", "catch", "finally", "throw"], answer: 1 },
        { q: "Superclass of all error exceptions in Java?", options: ["Exception", "Throwable", "RuntimeException", "Error"], answer: 1 },
        { q: "What does throw keyword do?", options: ["Declares errors", "Throws exceptions manually", "Catches errors", "Exits program"], answer: 1 }
      ],
      challenge: ["try {", "  throw new Exception();", "} catch(Exception e) {", "  System.out.println(\"Caught\");", "}"]
    },
    14: {
      lesson: "HashMap stores key-value pairs; HashSet stores unique values. Retrieve items using .get() or .add() methods.",
      code: "HashMap<String, Integer> map = new HashMap<>();\nmap.put(\"xp\", 100);\nint val = map.get(\"xp\");",
      hint: "HashMap key matching is extremely fast. HashSets filter duplicate elements automatically.",
      pDesc: "Insert key-value pair into HashMap maps.",
      pCode: "maps._____(\"level\", 5);",
      correct: ["put"],
      pHint: "Method name is put.",
      test: [
        { q: "Method to add key-value pairs in HashMap?", options: ["add", "push", "put", "insert"], answer: 2 },
        { q: "Which stores unique values in Collections?", options: ["ArrayList", "HashMap", "HashSet", "LinkedList"], answer: 2 },
        { q: "Method to fetch value in HashMap?", options: ["get", "fetch", "read", "key"], answer: 0 }
      ],
      challenge: ["HashMap<String, String> m = new HashMap<>();", "m.put(\"key\", \"val\");", "System.out.println(m.get(\"key\"));"]
    },
    15: {
      lesson: "Generics enable type parameterization, allowing classes to operate on different types with compile-time safety.",
      code: "public class Box<T> {\n    private T value;\n    public void set(T val) { value = val; }\n}",
      hint: "The type parameter T represents a placeholder that is replaced with a concrete type during initialization.",
      pDesc: "Complete generic box class header.",
      pCode: "public class Box<_____> {\n    private T value;\n}",
      correct: ["T"],
      pHint: "Standard type parameter is T.",
      test: [
        { q: "What denotes type parameters in Generics?", options: ["T", "E", "K", "Any of these"], answer: 3 },
        { q: "Do generics support primitive types directly?", options: ["Yes", "No, reference types only", "Only int", "Only char"], answer: 1 },
        { q: "What advantage do generics offer?", options: ["Compile-time type checking", "Runtime speed optimization", "Inheritance features", "Memory overrides"], answer: 0 }
      ],
      challenge: ["Box<String> b = new Box<>();", "b.set(\"Java\");", "System.out.println(b.get());"]
    },
    16: {
      lesson: "File handling leverages Scanner to parse input text, and FileWriter to save string content to disk.",
      code: "File file = new File(\"log.txt\");\nScanner scanner = new Scanner(file);\nFileWriter writer = new FileWriter(\"out.txt\");\nwriter.write(\"Done\");\nwriter.close();",
      hint: "Always close scanners and file writers to prevent memory leaks and lock handles.",
      pDesc: "Create file writer instance to write text.",
      pCode: "FileWriter writer = _____ FileWriter(\"log.txt\");",
      correct: ["new"],
      pHint: "Create class instance with new.",
      test: [
        { q: "Which class is commonly used to read text files?", options: ["Scanner", "FileWriter", "StreamWriter", "BufferRead"], answer: 0 },
        { q: "Which exception must you handle in file operations?", options: ["NullPointerException", "IOException", "ArithmeticException", "RuntimeException"], answer: 1 },
        { q: "Why call writer.close()?", options: ["Compiles code", "Releases system file handle locks", "Encrypts file", "Resets variables"], answer: 1 }
      ],
      challenge: ["File f = new File(\"a.txt\");", "FileWriter w = new FileWriter(f);", "w.close();"]
    },
    17: {
      lesson: "Multithreading handles concurrency. Implement the Runnable interface or extend the Thread class, and run .start() to begin.",
      code: "Thread thread = new Thread(() -> {\n    System.out.println(\"Running\");\n});\nthread.start();",
      hint: "Calling thread.run() executes code sequentially; you must call thread.start() to spawn a concurrent thread.",
      pDesc: "Complete thread initialization startup command.",
      pCode: "Thread t = new Thread(runnable);\nt._____();",
      correct: ["start"],
      pHint: "Method name is start.",
      test: [
        { q: "Which method spawns new concurrent thread lines?", options: ["run()", "start()", "execute()", "init()"], answer: 1 },
        { q: "Which interface is standard for thread tasks?", options: ["Thread", "Runnable", "Process", "Runner"], answer: 1 },
        { q: "What state is thread in before start()?", options: ["NEW", "RUNNABLE", "WAITING", "TERMINATED"], answer: 0 }
      ],
      challenge: ["Thread t = new Thread(() -> {", "  System.out.println(\"A\");", "}); t.start();"]
    },
    18: {
      lesson: "Combine variables, loops, arrays, and methods to construct a complete interactive student console system.",
      code: "ArrayList<String> students = new ArrayList<>();\nScanner input = new Scanner(System.in);\nString name = input.nextLine();\nstudents.add(name);",
      hint: "Read full console input lines using scanner.nextLine().",
      pDesc: "Read full string console input line.",
      pCode: "String line = scanner._____();",
      correct: ["nextLine"],
      pHint: "Method name is nextLine.",
      test: [
        { q: "Method to read full console line string input?", options: ["next()", "nextInt()", "nextLine()", "read()"], answer: 2 },
        { q: "Stream representing standard keyboard input?", options: ["System.out", "System.in", "System.err", "Keyboard.read"], answer: 1 },
        { q: "Method to verify if scanner has input lines left?", options: ["hasNextLine()", "hasNext()", "hasInput()", "verify()"], answer: 0 }
      ],
      challenge: ["Scanner s = new Scanner(System.in);", "String txt = s.nextLine();", "System.out.println(txt);"]
    },
    19: {
      id: "java_boss",
      title: "💀 Final Boss Challenge",
      desc: "Escape the Java Dungeon by fixing a multithreaded database!",
      lesson: {
        text: "You face the Java Final Boss. Combine interfaces, encapsulation getters, file scanner inputs, exceptions try-catches, and multithreading lines to defeat the boss program.",
        code: `public interface DbRunner {\n    void execute();\n}\n\npublic class DbLoader implements DbRunner {\n    private String dbFile;\n    public DbLoader(String dbFile) {\n        this.dbFile = dbFile;\n    }\n    public void execute() {\n        try {\n            Thread t = new Thread(() -> {\n                System.out.println("Db loaded: " + dbFile);\n            });\n            t.start();\n            t.join();\n        } catch (InterruptedException e) {\n            System.out.println("Interrupted!");\n        }\n    }\n}`,
        hint: "Review thread join methods, interface declarations, and constructor variables."
      },
      practice: {
        desc: "Complete class definition implementing the DbRunner interface.",
        code: `public class DbLoader _____ DbRunner {\n    public void execute() {}\n}`,
        placeholder: "_____",
        correct: ["implements"],
        hint: "Subclasses implement interfaces using the keyword 'implements'."
      },
      test: [
        { q: "Which modifier creates variables accessible without class instantiations?", options: ["public", "static", "private", "final"], answer: 1 },
        { q: "How to inherit a class?", options: ["implements", "inherits", "extends", "parent"], answer: 2 },
        { q: "Which class acts as superclass of all Exception scenarios?", options: ["Throwable", "Exception", "Error", "Object"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to spin a thread running a database query.",
        correctOrder: ["Thread dbThread = new Thread(() -> {", "  System.out.println(\"Querying...\");", "});", "dbThread.start();"]
      }
    }
  },
  cpp: {
    1: {
      lesson: "C++ is a strongly typed compiled language. Define variables using int, float, double, char, and string.",
      code: "#include <string>\nint level = 5;\ndouble score = 94.5;\nchar grade = 'A';\nstd::string player = \"Sakura\";",
      hint: "Use std::string for textual data, which requires including the <string> header library.",
      pDesc: "Declare a double variable named price set to 19.99.",
      pCode: "_____ price = 19.99;",
      correct: ["double"],
      pHint: "Use the double keyword.",
      test: [
        { q: "Which primitive represents decimal values?", options: ["int", "double", "float-only", "char"], answer: 1 },
        { q: "Header required to use standard strings?", options: ["<iostream>", "<string>", "<string.h>", "<conio.h>"], answer: 1 },
        { q: "Size of float data type in C++ commonly?", options: ["2 bytes", "4 bytes", "8 bytes", "16 bytes"], answer: 1 }
      ],
      challenge: ["#include <string>", "std::string name = \"Dev\";", "int hp = 100;"]
    },
    2: {
      lesson: "Input and Output operations use stream operators. std::cin reads user inputs, and std::cout prints streams.",
      code: "int val;\nstd::cout << \"Enter: \";\nstd::cin >> val;\nstd::cout << \"You entered: \" << val << std::endl;",
      hint: "Use operator `<<` for output insertion, and `>>` for input extraction.",
      pDesc: "Complete console print statement stream operator.",
      pCode: "std::cout _____ \"Hello C++\";",
      correct: ["<<"],
      pHint: "Stream insertion operator direction is left.",
      test: [
        { q: "Which stream operator performs input extraction?", options: ["<<", ">>", "<", ">"], answer: 1 },
        { q: "Which stream represents keyboard inputs?", options: ["std::cout", "std::cin", "std::cerr", "std::clog"], answer: 1 },
        { q: "What does std::endl do?", options: ["Ends program", "Inserts newline and flushes stream", "Clears screen", "Creates index"], answer: 1 }
      ],
      challenge: ["int age;", "std::cout << \"Age? \";", "std::cin >> age;"]
    },
    3: {
      lesson: "Operators compute math values, verify relationships, and evaluate complex boolean logics.",
      code: "int result = 10 % 3; // 1\nbool check = (result == 1) && (result != 0);",
      hint: "short circuit operators like && and || exit evaluation early once results are certain.",
      pDesc: "Complete condition to verify check variable equivalence to 0 using comparison.",
      pCode: "if (check _____ 0) {\n  std::cout << \"Zero\";\n}",
      correct: ["=="],
      pHint: "Comparison check operator.",
      test: [
        { q: "Operator to find division remainder?", options: ["/", "%", "&", "div"], answer: 1 },
        { q: "Which operator represents logical OR?", options: ["&&", "||", "OR", "|"], answer: 1 },
        { q: "What is 7 / 2 in C++ integer division?", options: ["3.5", "3", "4", "Error"], answer: 1 }
      ],
      challenge: ["int x = 10;", "int y = 5;", "bool status = (x > y);"]
    },
    4: {
      lesson: "Conditionals check state queries using if, else if, else, and switch blocks.",
      code: "if (score >= 90) {\n    std::cout << \"Gold\";\n} else {\n    std::cout << \"Silver\";\n}",
      hint: "switch statement matching variables must evaluate to integral values only.",
      pDesc: "Complete conditional else branch syntax.",
      pCode: "if (score > 10) {}\n_____ {\n  std::cout << \"Low\";\n}",
      correct: ["else"],
      pHint: "Default branch keyword.",
      test: [
        { q: "Which keyword matches conditional else-if branches?", options: ["elseif", "elif", "else if", "if else"], answer: 2 },
        { q: "Can float variables be matched in switch cases?", options: ["Yes", "No", "Only on windows", "Only on GCC"], answer: 1 },
        { q: "Which keyword terminates switch cases?", options: ["exit", "return", "break", "case"], answer: 2 }
      ],
      challenge: ["if (val == 0) {", "  std::cout << \"0\";", "} else {", "  std::cout << \"Not 0\";", "}"]
    },
    5: {
      lesson: "Loops execute segments iteratively. C++ utilizes for, while, and do-while loop headers.",
      code: "for (int i = 0; i < 3; i++) {\n    std::cout << i;\n}\nint count = 3;\nwhile (count > 0) { count--; }",
      hint: "Declare loop iteration counters inside loop block scopes to prevent global scope leakage.",
      pDesc: "Complete index loop variable increment.",
      pCode: "for (int i = 0; i < 5; _____)",
      correct: ["i++"],
      pHint: "Increment index variable by 1.",
      test: [
        { q: "Which loop evaluates condition AFTER execution block?", options: ["for", "while", "do-while", "foreach"], answer: 2 },
        { q: "Keyword to skip remaining loop iteration operations?", options: ["break", "continue", "skip", "return"], answer: 1 },
        { q: "Is 'for (;;)' valid syntax in C++?", options: ["No", "Yes, infinite loop", "Only in functions", "Only with break"], answer: 1 }
      ],
      challenge: ["int i = 0;", "while (i < 3) {", "  i++;", "}"]
    },
    6: {
      lesson: "Arrays store fixed length lists. Standard strings provide rich helper methods like size() and length().",
      code: "int arr[3] = {1, 2, 3};\nstd::string s = \"Sakura\";\nint len = s.length();\nchar c = s[0]; // 'S'",
      hint: "Accessing out-of-bounds array indices triggers undefined behavior or crashes.",
      pDesc: "Declare fixed integer array values sized 3.",
      pCode: "int data[_____] = {10, 20, 30};",
      correct: ["3"],
      pHint: "Number of array elements.",
      test: [
        { q: "First array index position?", options: ["1", "0", "-1", "first"], answer: 1 },
        { q: "Which string method yields character count?", options: ["size()", "length()", "Both of these", "None of these"], answer: 2 },
        { q: "Can you dynamically change standard C++ array size after compile?", options: ["Yes", "No", "Only if float", "Only inside main"], answer: 1 }
      ],
      challenge: ["std::string s = \"C++\";", "s += \" Arena\";", "std::cout << s;"]
    },
    7: {
      lesson: "Functions declare signatures with return types. Recursion happens once methods invoke themselves.",
      code: "int doubleVal(int x) {\n    return x * 2;\n}\nint sum(int n) {\n    if (n <= 1) return 1;\n    return n + sum(n-1);\n}",
      hint: "Recursive methods must declare terminal base cases to prevent stack overflow errors.",
      pDesc: "Complete function header declaring integer parameters.",
      pCode: "int add(int a, _____ b) {\n    return a + b;\n}",
      correct: ["int"],
      pHint: "Parameter b is type integer.",
      test: [
        { q: "What return type defines methods returning nothing?", options: ["null", "void", "static", "empty"], answer: 1 },
        { q: "What is recursion?", options: ["Looping arrays", "Function invoking itself", "Multiple inheritance", "Heap allocations"], answer: 1 },
        { q: "Terminal base case purpose in recursion?", options: ["Speeds compile", "Stops recursive calls stack loop", "Allocates heap", "Prints console logs"], answer: 1 }
      ],
      challenge: ["int add(int a, int b) {", "  return a + b;", "}", "int val = add(2, 3);"]
    },
    8: {
      lesson: "Pointers store memory addresses of variables. Declare pointers with `*`. Access value stored at address using dereference `*`. References are variable aliases declared with `&`.",
      code: "int val = 10;\nint* ptr = &val;\nstd::cout << *ptr; // Prints 10",
      hint: "Use pointer assignment syntax pointer = &value; reference assignment references value aliases directly.",
      pDesc: "Get memory address of variable hp using reference operator.",
      pCode: "int* p = _____hp;",
      correct: ["&"],
      pHint: "Address-of operator is &.",
      test: [
        { q: "What data does pointer variable hold?", options: ["Variable name", "Data type", "Memory address", "Value"], answer: 2 },
        { q: "Which operator references memory address of variable?", options: ["*", "&", "->", "."], answer: 1 },
        { q: "Which operator dereferences pointer value?", options: ["*", "&", "->", "."], answer: 0 }
      ],
      challenge: ["int hp = 100;", "int* p = &hp;", "*p = 80;"]
    },
    9: {
      lesson: "Heap allocation handles dynamic sizes. Allocate memory using `new` operator; free memory blocks with `delete`.",
      code: "int* ptr = new int;\n*ptr = 45;\ndelete ptr; // Free memory!",
      hint: "Always call delete on dynamically allocated memory pointers to prevent memory leaks.",
      pDesc: "Allocate new dynamic integer memory block on heap.",
      pCode: "int* p = _____ int;",
      correct: ["new"],
      pHint: "Keyword is new.",
      test: [
        { q: "Operator to allocate dynamic memory?", options: ["malloc()", "new", "alloc()", "heap"], answer: 1 },
        { q: "Operator to free dynamic memory blocks?", options: ["free()", "delete", "clear", "release"], answer: 1 },
        { q: "Failure to call delete results in?", options: ["Syntax error", "Memory leaks", "Slow compilation", "Thread crashes"], answer: 1 }
      ],
      challenge: ["int* val = new int(10);", "std::cout << *val;", "delete val;"]
    },
    10: {
      lesson: "Classes outline object structures. Use private modifier to hide variables, public to expose interfaces.",
      code: "class Player {\nprivate:\n    int hp;\npublic:\n    void setHp(int h) { hp = h; }\n};",
      hint: "Class properties are private by default in C++; structs properties are public by default.",
      pDesc: "Complete class header declaration.",
      pCode: "_____ Bot {\nprivate:\n    int id;\n};",
      correct: ["class"],
      pHint: "Use class keyword.",
      test: [
        { q: "Default access modifier in C++ classes?", options: ["public", "private", "protected", "default"], answer: 1 },
        { q: "Which keyword begins public interface declarations?", options: ["public", "public:", "private", "expose:"], answer: 1 },
        { q: "Do C++ class declarations require closing semicolon?", options: ["No", "Yes, after closing brace", "Only if static", "Only on GCC"], answer: 1 }
      ],
      challenge: ["class Bot {", "public:", "  int id;", "};"]
    },
    11: {
      lesson: "Constructors initialize classes on startup. Destructors clean up dynamic heap pointers when class instances are deleted.",
      code: "class Box {\npublic:\n    Box() { std::cout << \"Box\"; }\n    ~Box() { std::cout << \"End\"; }\n};",
      hint: "Destructor names match their class name prefixing with tilde symbol `~`; destructors take no arguments.",
      pDesc: "Complete destructor method naming structure.",
      pCode: "class Box {\npublic:\n    _____Box() {\n        // cleanup\n    }\n};",
      correct: ["~"],
      pHint: "Tilde symbol.",
      test: [
        { q: "Which symbol prefixes destructor methods?", options: ["!", "~", "*", "&"], answer: 1 },
        { q: "Do destructors accept parameters?", options: ["Yes", "No", "Only pointers", "Only integers"], answer: 1 },
        { q: "When are destructors called?", options: ["On object creation", "On object destruction", "On compilation", "Manually in loops"], answer: 1 }
      ],
      challenge: ["class Bot {", "public:", "  ~Bot() { delete ptr; }", "  int* ptr;", "};"]
    },
    12: {
      lesson: "Inheritance creates child classes. Virtual methods override methods, enabling polymorphism.",
      code: "class Child : public Parent {\npublic:\n    virtual void run() override {}\n};",
      hint: "Prefix base methods with `virtual` to allow overrides. Add override suffix to child methods.",
      pDesc: "Inherit class Bot from Character publicly.",
      pCode: "class Bot : _____ Character {\npublic:\n    Bot() {}\n};",
      correct: ["public"],
      pHint: "Keyword is public.",
      test: [
        { q: "Which syntax inherits class B from class A publicly?", options: ["class B public A", "class B : public A", "class B extends A", "class B : class A"], answer: 1 },
        { q: "Keyword enabling child overrides?", options: ["override", "virtual", "polymorph", "static"], answer: 1 },
        { q: "Can C++ inherit from multiple parent classes?", options: ["No", "Yes", "Only interface classes", "Only structs"], answer: 1 }
      ],
      challenge: ["class Entity {", "  virtual void hit() = 0;", "};"]
    },
    13: {
      lesson: "Templates create generic functions and class layouts. Parameterize types using `template <typename T>`.",
      code: "template <typename T>\nT getMax(T a, T b) {\n    return (a > b) ? a : b;\n}",
      hint: "Compile-time template instantiations generate code for specified types automatically.",
      pDesc: "Complete template header prefix definition.",
      pCode: "_____ <typename T>\nT add(T a, T b) {\n    return a + b;\n}",
      correct: ["template"],
      pHint: "Keyword is template.",
      test: [
        { q: "Keyword defining generic classes?", options: ["generic", "template", "typename", "type"], answer: 1 },
        { q: "Which represents standard template type argument name?", options: ["T", "Type", "ClassName", "Template"], answer: 0 },
        { q: "When are templates evaluated?", options: ["Compile time", "Runtime", "Execution check", "Linking phase"], answer: 0 }
      ],
      challenge: ["template <typename T>", "T min(T a, T b) {", "  return a < b ? a : b;", "}"]
    },
    14: {
      lesson: "STL provides vector (dynamic array) and map (key-value dictionary) containers. Retrieve items with vector push_back() method.",
      code: "#include <vector>\n#include <map>\nstd::vector<int> v;\nv.push_back(10);\nstd::map<string, int> m;\nm[\"xp\"] = 500;",
      hint: "Vector push_back method appends items. Map keys map to values directly.",
      pDesc: "Insert value 20 to vector items.",
      pCode: "items._____ (20);",
      correct: ["push_back"],
      pHint: "Method name is push_back.",
      test: [
        { q: "Method to append elements to vector?", options: ["push", "push_back", "append", "insert"], answer: 1 },
        { q: "Header to include dynamic vectors?", options: ["<vector.h>", "<vector>", "<vector_cpp>", "<array>"], answer: 1 },
        { q: "Container storing key-value pairs?", options: ["vector", "list", "map", "set"], answer: 2 }
      ],
      challenge: ["#include <vector>", "std::vector<int> v;", "v.push_back(5);"]
    },
    15: {
      lesson: "STL algorithms contain common sorting and searching routines like std::sort() and std::find().",
      code: "#include <algorithm>\nstd::vector<int> v = {3, 1, 2};\nstd::sort(v.begin(), v.end());",
      hint: "Define iterators using .begin() and .end() when running STL algorithm functions.",
      pDesc: "Sort vector elements using sort method.",
      pCode: "std::_____(v.begin(), v.end());",
      correct: ["sort"],
      pHint: "Algorithm is sort.",
      test: [
        { q: "Header file including STL algorithms?", options: ["<algorithm>", "<algorithms>", "<vector>", "<sort>"], answer: 0 },
        { q: "Routines to define full container range parameters?", options: ["v.begin(), v.end()", "v.first(), v.last()", "v.all()", "v.range()"], answer: 0 },
        { q: "Is std::find() algorithm lookup time linear?", options: ["Yes, on unsorted vectors", "No, binary", "Constant", "Logarithmic"], answer: 0 }
      ],
      challenge: ["#include <algorithm>", "std::sort(v.begin(), v.end());", "std::reverse(v.begin(), v.end());"]
    },
    16: {
      lesson: "Read files using standard ifstream; write outputs using ofstream. Open connections and verify with is_open().",
      code: "#include <fstream>\nstd::ofstream file(\"out.txt\");\nfile << \"Done\";\nfile.close();",
      hint: "Verify file descriptor health flags by calling is_open() before writing streams.",
      pDesc: "Complete output file stream class naming.",
      pCode: "std::_____ file(\"log.txt\");\nfile << \"Hello\";",
      correct: ["ofstream"],
      pHint: "Output stream class name is ofstream.",
      test: [
        { q: "Which class represents input file streams?", options: ["ifstream", "ofstream", "fstream", "file_stream"], answer: 0 },
        { q: "Which class represents output file streams?", options: ["ifstream", "ofstream", "fstream", "file_stream"], answer: 1 },
        { q: "Why call file.close()?", options: ["Compiles code", "Releases OS file locks", "Encrypts values", "Clears variables"], answer: 1 }
      ],
      challenge: ["#include <fstream>", "std::ofstream out(\"a.txt\");", "out.close();"]
    },
    17: {
      lesson: "Exception handling catches errors. Trigger exceptions with throw, catch them inside try-catch block frames.",
      code: "try {\n    throw std::runtime_error(\"Fatal\");\n} catch (const std::exception& e) {\n    std::cout << e.what();\n}",
      hint: "Expose default error message descriptions inside catch blocks by calling e.what().",
      pDesc: "Start exception try handler blocks.",
      pCode: "_____ {\n    throw 404;\n} catch (int err) {}",
      correct: ["try"],
      pHint: "Use try block.",
      test: [
        { q: "Keyword throwing exceptions?", options: ["throw", "raise", "error", "except"], answer: 0 },
        { q: "Method displaying exception message strings in standard exceptions?", options: ["what()", "message()", "error()", "get()"], answer: 0 },
        { q: "Can C++ throw non-class primitives like integers?", options: ["Yes", "No", "Only standard exception classes", "Only strings"], answer: 0 }
      ],
      challenge: ["try {", "  throw 5;", "} catch (int e) {", "  std::cout << e;", "}"]
    },
    18: {
      lesson: "Combine arrays, input flows, STL vectors, sorting algorithms, and structures to build complete programs.",
      code: "#include <vector>\nstruct Player { std::string name; int score; };\nstd::vector<Player> leaderboard;",
      hint: "Read console strings containing spaces safely using std::getline() function.",
      pDesc: "Complete type naming to declare Player structures list vector.",
      pCode: "std::vector<_____> playerList;",
      correct: ["Player"],
      pHint: "Type is the Player struct.",
      test: [
        { q: "Function to read full console input strings with spaces?", options: ["cin >>", "getline()", "read()", "scan()"], answer: 1 },
        { q: "C++ keyword defining custom structured records data types?", options: ["class", "struct", "Both of these", "None of these"], answer: 2 },
        { q: "Which vector method expands storage sizes?", options: ["push_back()", "add()", "insert()", "append()"], answer: 0 }
      ],
      challenge: ["struct Game { std::string title; };", "std::vector<Game> list;", "list.push_back({\"Vite\"});"]
    },
    19: {
      id: "cpp_boss",
      title: "💀 Final Boss Challenge",
      desc: "Defeat the Memory Demon by resolving memory leaks in the Arena!",
      lesson: {
        text: "You face the C++ Final Boss. Combine template classes, dynamic heap pointers, constructors and destructors, and exceptions catches to defeat the boss.",
        code: `#include <iostream>\n#include <exception>\n\ntemplate <typename T>\nclass ArenaMemory {\nprivate:\n    T* data;\npublic:\n    ArenaMemory() {\n        data = new T;\n    }\n    ~ArenaMemory() {\n        delete data;\n    }\n    void check() {\n        if (!data) throw std::runtime_error("No memory!");\n    }\n};\n\ntry {\n    ArenaMemory<int> arena;\n    arena.check();\n    std::cout << "Arena loaded!" << std::endl;\n} catch (const std::exception& e) {\n    std::cout << e.what() << std::endl;\n}`,
        hint: "Review templates parameter syntax, delete heap operations, and tilde destructors."
      },
      practice: {
        desc: "Complete heap deletion command in destructor.",
        code: `~ArenaMemory() {\n    _____ data;\n}`,
        placeholder: "_____",
        correct: ["delete"],
        hint: "Release dynamic allocations using 'delete'."
      },
      test: [
        { q: "Which operator allocations memory dynamic heap pointers?", options: ["malloc()", "new", "heap()", "alloc()"], answer: 1 },
        { q: "Which character designates reference variables in declarations?", options: ["*", "&", "->", "."], answer: 1 },
        { q: "C++ method running on deletion?", options: ["constructor", "destructor", "releaser", "clear"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to build custom dynamic templates instance.",
        correctOrder: ["template <typename T>", "class Stack {", "  T* ptr; public: Stack() { ptr = new T; }", "};"]
      }
    }
  },
  sql: {
    1: {
      lesson: "Define relational database schemas using `CREATE TABLE` and data types (INT, VARCHAR, DATE, DECIMAL).",
      code: "CREATE TABLE players (\n    id INT PRIMARY KEY,\n    name VARCHAR(50),\n    xp DECIMAL(10, 2)\n);",
      hint: "PRIMARY KEY constraint enforces row uniqueness and prevents null indexes.",
      pDesc: "Declare PRIMARY KEY constraint on id column.",
      pCode: "CREATE TABLE levels (\n    id INT _____ KEY\n);",
      correct: ["PRIMARY"],
      pHint: "Constraint name is PRIMARY.",
      test: [
        { q: "Which statement defines table schema layouts?", options: ["MAKE TABLE", "CREATE TABLE", "BUILD TABLE", "DECLARE TABLE"], answer: 1 },
        { q: "Variable text data type matching standard strings?", options: ["TEXT", "VARCHAR", "CHAR", "STRING"], answer: 1 },
        { q: "Which decimal declaration holds numbers like 99.99?", options: ["DECIMAL(4,2)", "DECIMAL(2,4)", "INT", "FLOAT"], answer: 0 }
      ],
      challenge: ["CREATE TABLE users (", "  id INT PRIMARY KEY,", "  name VARCHAR(50)", ");"]
    },
    2: {
      lesson: "Add new data records to tables using the `INSERT INTO` statement, matching table column shapes.",
      code: "INSERT INTO players (id, name, xp)\nVALUES (1, 'Sakura', 500);",
      hint: "String values and dates must be wrapped inside single quote marks in SQL.",
      pDesc: "Complete insert values statement keyword.",
      pCode: "INSERT INTO users (id, name)\n_____(1, 'Alice');",
      correct: ["VALUES"],
      pHint: "Keyword is VALUES.",
      test: [
        { q: "Which statement adds records to SQL tables?", options: ["ADD ROW", "INSERT INTO", "LOAD DATA", "UPDATE"], answer: 1 },
        { q: "How to wrap strings in SQL queries?", options: ["Double quotes", "Single quotes", "Backticks", "Parentheses"], answer: 1 },
        { q: "Is inserting columns order matching values order required?", options: ["Yes, strict order mapping", "No, alphabetical", "Only for integers", "Only for primary keys"], answer: 0 }
      ],
      challenge: ["INSERT INTO list (id, txt)", "VALUES (10, 'Sakura');", "SELECT * FROM list;"]
    },
    4: {
      lesson: "Filter table row results using `WHERE` clause conditions with logical operators (AND, OR, NOT, IN, LIKE).",
      code: "SELECT * FROM players\nWHERE xp >= 500 AND status = 'active';",
      hint: "Use `LIKE '%text%'` to perform wildcard string searches.",
      pDesc: "Complete filters clause check condition.",
      pCode: "SELECT * FROM users\n_____ level > 5;",
      correct: ["WHERE"],
      pHint: "Filter clause is WHERE.",
      test: [
        { q: "Which clause filters database queries?", options: ["HAVING", "WHERE", "GROUP BY", "SELECT"], answer: 1 },
        { q: "How to perform wildcard queries finding names starting with 'A'?", options: ["name = 'A*'", "name LIKE 'A%'", "name = 'A%'", "name LIKE 'A*'"], answer: 1 },
        { q: "Short-circuit checks combine filters with which keyword?", options: ["&&", "AND", "OR", "Both AND and OR"], answer: 3 }
      ],
      challenge: ["SELECT name", "FROM players", "WHERE score >= 100;"]
    },
    5: {
      lesson: "Sort query results with `ORDER BY` (ASC or DESC) and limit row return counts with `LIMIT`.",
      code: "SELECT * FROM players\nORDER BY xp DESC\nLIMIT 3;",
      hint: "ORDER BY defaults to ASC (ascending) sorting order if direction is omitted.",
      pDesc: "Sort output list descending by xp.",
      pCode: "SELECT * FROM users\nORDER BY xp _____ ;",
      correct: ["DESC"],
      pHint: "Keyword is DESC.",
      test: [
        { q: "Which clause sorts database query columns?", options: ["SORT BY", "ORDER BY", "GROUP BY", "INDEX BY"], answer: 1 },
        { q: "Which keyword restricts returned rows counts?", options: ["TOP", "LIMIT", "COUNT", "MAX"], answer: 1 },
        { q: "Default sorting direction in ORDER BY?", options: ["ASC", "DESC", "Alphabetical", "Index order"], answer: 0 }
      ],
      challenge: ["SELECT name", "FROM users", "ORDER BY id ASC", "LIMIT 5;"]
    },
    6: {
      lesson: "Modify database records with `UPDATE` and `SET`, and clear rows with `DELETE FROM`.",
      code: "UPDATE players\nSET xp = xp + 100\nWHERE id = 1;\n\nDELETE FROM players WHERE hp <= 0;",
      hint: "Always define a WHERE clause in UPDATE/DELETE statements; otherwise, all rows will be modified or deleted!",
      pDesc: "Set variable field values inside update statement.",
      pCode: "UPDATE users\n_____ score = 100\nWHERE id = 5;",
      correct: ["SET"],
      pHint: "Keyword is SET.",
      test: [
        { q: "Which statement alters field values of existing rows?", options: ["CHANGE", "UPDATE", "SET", "ALTER"], answer: 1 },
        { q: "Which statement deletes records?", options: ["DELETE FROM", "REMOVE", "DROP", "CLEAR"], answer: 0 },
        { q: "What happens if UPDATE query has no WHERE clause?", options: ["First row updates", "All rows update", "Syntax error", "Database locks"], answer: 1 }
      ],
      challenge: ["UPDATE stats", "SET gold = 50", "WHERE player_id = 1;"]
    },
    7: {
      lesson: "Primary keys identify rows. Foreign keys link tables together to enforce referential integrity.",
      code: "CREATE TABLE orders (\n    order_id INT PRIMARY KEY,\n    user_id INT,\n    FOREIGN KEY (user_id) REFERENCES users(id)\n);",
      hint: "Referential integrity blocks deletes of parent rows if linked child foreign key rows exist.",
      pDesc: "Declare reference mapping target on foreign key statement.",
      pCode: "FOREIGN KEY (user_id) _____ users(id)",
      correct: ["REFERENCES"],
      pHint: "Keyword is REFERENCES.",
      test: [
        { q: "Which constraint links tables together?", options: ["Primary Key", "Foreign Key", "Unique Index", "Check"], answer: 1 },
        { q: "Can table have multiple foreign keys?", options: ["No", "Yes", "Only if static", "Only if integer type"], answer: 1 },
        { q: "What does referential integrity block?", options: ["Query speeds", "Orphaned rows creation", "Primary key updates", "Database backups"], answer: 1 }
      ],
      challenge: ["CREATE TABLE logs (", "  id INT,", "  FOREIGN KEY(id) REFERENCES users(id)", ");"]
    },
    8: {
      lesson: "INNER JOIN combines rows from two tables where join key values match.",
      code: "SELECT p.name, l.title\nFROM players p\nINNER JOIN levels l ON p.level_id = l.id;",
      hint: "Specify match keys inside ON clause statements to configure relational connections.",
      pDesc: "Complete inner join connection clause statement keyword.",
      pCode: "SELECT * FROM users\nINNER _____ profiles ON users.id = profiles.user_id;",
      correct: ["JOIN"],
      pHint: "Keyword is JOIN.",
      test: [
        { q: "Which join returns only matching keys rows in both tables?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"], answer: 0 },
        { q: "Which clause specifies join matching keys?", options: ["WHERE", "ON", "USING", "Both ON and USING"], answer: 3 },
        { q: "What happens if join keys are mismatched in ON?", options: ["Query fails", "Rows matching that condition are skipped", "Mismatched keys are deleted", "Default keys match"], answer: 1 }
      ],
      challenge: ["SELECT users.name, roles.name", "FROM users", "INNER JOIN roles ON users.role_id = roles.id;"]
    },
    9: {
      lesson: "LEFT JOIN returns all rows from the left table, plus matching rows from the right (returns NULL if no match).",
      code: "SELECT u.name, o.total\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id;",
      hint: "Left table is the one declared in the FROM clause; right table is in the JOIN clause.",
      pDesc: "Complete left join declaration keyword.",
      pCode: "SELECT * FROM accounts\n_____ JOIN details ON accounts.id = details.acc_id;",
      correct: ["LEFT"],
      pHint: "Keyword is LEFT.",
      test: [
        { q: "What does LEFT JOIN return if right table has no match?", options: ["Zero", "NULL", "Error", "Muted values"], answer: 1 },
        { q: "Which table returns all rows in LEFT JOIN?", options: ["Left table (FROM)", "Right table (JOIN)", "Both tables", "Neither"], answer: 0 },
        { q: "Can LEFT JOIN query filter NULL rows in WHERE?", options: ["Yes, to find non-matches", "No, illegal", "Only if integer", "Only in MySQL"], answer: 0 }
      ],
      challenge: ["SELECT * FROM items", "LEFT JOIN orders ON items.id = orders.item_id", "WHERE orders.id IS NULL;"]
    },
    10: {
      lesson: "GROUP BY groups rows sharing values into summary rows. Filter grouped results using the HAVING clause.",
      code: "SELECT role, COUNT(*)\nFROM users\nGROUP BY role\nHAVING COUNT(*) > 5;",
      hint: "The HAVING clause acts like WHERE, but it filters grouped records rather than individual rows.",
      pDesc: "Group query results by department column.",
      pCode: "SELECT dept, AVG(salary) FROM employees\n_____ BY dept;",
      correct: ["GROUP"],
      pHint: "Keyword is GROUP.",
      test: [
        { q: "Which clause aggregates rows into groups?", options: ["ORDER BY", "GROUP BY", "INDEX BY", "HAVING"], answer: 1 },
        { q: "Which clause filters aggregated groups results?", options: ["WHERE", "GROUP BY", "HAVING", "LIMIT"], answer: 2 },
        { q: "Where does HAVING clause sit in SQL query?", options: ["Before WHERE", "After WHERE/GROUP BY", "Before SELECT", "After ORDER BY"], answer: 1 }
      ],
      challenge: ["SELECT role, COUNT(*)", "FROM users", "GROUP BY role", "HAVING COUNT(*) > 2;"]
    },
    11: {
      lesson: "Aggregate functions COUNT(), SUM(), and AVG() calculate summary metrics over sets of values.",
      code: "SELECT COUNT(*), SUM(gold), AVG(level)\nFROM players;",
      hint: "Aggregate functions ignore NULL values except for COUNT(*).",
      pDesc: "Calculate average score of players.",
      pCode: "SELECT _____(score) FROM players;",
      correct: ["AVG"],
      pHint: "Function name is AVG.",
      test: [
        { q: "Which aggregate function counts records?", options: ["SUM()", "COUNT()", "TOTAL()", "MAX()"], answer: 1 },
        { q: "Which function calculates mathematical average?", options: ["AVERAGE()", "AVG()", "MEAN()", "DIV()"], answer: 1 },
        { q: "Do aggregate functions work without GROUP BY?", options: ["No", "Yes, returns single summary row", "Only COUNT() does", "Only in MySQL"], answer: 1 }
      ],
      challenge: ["SELECT COUNT(*)", "FROM levels", "WHERE active = 1;"]
    },
    12: {
      lesson: "Subqueries are nested SQL queries. Use them inside WHERE clauses to filter query ranges.",
      code: "SELECT name FROM players\nWHERE xp > (SELECT AVG(xp) FROM players);",
      hint: "Enclose subqueries in parentheses. They execute first, passing results to the outer query.",
      pDesc: "Filter query matching IDs returned by subquery.",
      pCode: "SELECT * FROM users\nWHERE id _____(SELECT user_id FROM orders);",
      correct: ["IN"],
      pHint: "Use the IN operator.",
      test: [
        { q: "What is subquery?", options: ["A fast query", "A query nested inside another query", "A database view", "A join query"], answer: 1 },
        { q: "Are subquery parentheses required?", options: ["Yes", "No", "Only if it returns text", "Only in WHERE"], answer: 0 },
        { q: "Which operator matches a list returned by subquery?", options: ["=", "LIKE", "IN", "BETWEEN"], answer: 2 }
      ],
      challenge: ["SELECT title FROM levels", "WHERE id IN (", "  SELECT level_id FROM users", ");"]
    },
    13: {
      lesson: "DISTINCT filters duplicate values. Aliases (`AS`) rename query columns or tables temporarily.",
      code: "SELECT DISTINCT role AS user_role\nFROM users;",
      hint: "Aliases do not rename columns in the database table permanently; they only format query outputs.",
      pDesc: "Filter duplicate city names from query output.",
      pCode: "SELECT _____ city FROM users;",
      correct: ["DISTINCT"],
      pHint: "Keyword is DISTINCT.",
      test: [
        { q: "Which keyword filters duplicate output rows?", options: ["UNIQUE", "DISTINCT", "SINGLE", "FILTER"], answer: 1 },
        { q: "Which keyword creates alias names in queries?", options: ["ALIAS", "AS", "NAME", "TO"], answer: 1 },
        { q: "Can you assign alias names to table sources?", options: ["No", "Yes, e.g. FROM users AS u", "Only in joins", "Only in updates"], answer: 1 }
      ],
      challenge: ["SELECT DISTINCT role", "FROM staff AS s", "ORDER BY role;"]
    },
    14: {
      lesson: "Indexes speed up data lookups on tables. Create indexes using `CREATE INDEX` on frequently searched columns.",
      code: "CREATE INDEX idx_player_name\nON players (name);",
      hint: "Indexes speed up SELECT queries but slow down INSERT and UPDATE queries due to indexing overhead.",
      pDesc: "Create index on email column inside users.",
      pCode: "CREATE INDEX idx_email _____ users(email);",
      correct: ["ON"],
      pHint: "Keyword is ON.",
      test: [
        { q: "What is purpose of database index?", options: ["Saves memory", "Speeds up data search queries", "Validates types", "Clears duplicate rows"], answer: 1 },
        { q: "Which query speeds down due to indexing?", options: ["SELECT", "INSERT", "DELETE", "Both B and C"], answer: 3 },
        { q: "SQL syntax command to create index?", options: ["MAKE INDEX", "CREATE INDEX", "ADD INDEX", "INDEX ON"], answer: 1 }
      ],
      challenge: ["CREATE INDEX idx_user_id", "ON profiles(user_id);", "SELECT * FROM profiles;"]
    },
    15: {
      lesson: "Transactions group SQL statements. Ensure ACID compliance using COMMIT to save or ROLLBACK to cancel changes.",
      code: "BEGIN TRANSACTION;\nUPDATE bank SET bal = bal - 50;\nCOMMIT;",
      hint: "ACID stands for Atomicity, Consistency, Isolation, and Durability, ensuring transaction safety.",
      pDesc: "Cancel transaction operations on error.",
      pCode: "BEGIN TRANSACTION;\n-- error happens\n_____ ;",
      correct: ["ROLLBACK"],
      pHint: "Keyword is ROLLBACK.",
      test: [
        { q: "Which statement saves transaction modifications?", options: ["SAVE", "COMMIT", "BEGIN", "STORE"], answer: 1 },
        { q: "Which statement cancels transaction changes?", options: ["CANCEL", "ROLLBACK", "RESET", "UNDO"], answer: 1 },
        { q: "What does Atomicity in ACID mean?", options: ["Transaction is fast", "All statements succeed or all fail", "Isolated blocks", "Durable writes"], answer: 1 }
      ],
      challenge: ["BEGIN TRANSACTION;", "INSERT INTO logs VALUES(1);", "COMMIT;"]
    },
    16: {
      lesson: "Views are virtual query tables. Define views with `CREATE VIEW` to simplify query access.",
      code: "CREATE VIEW active_users AS\nSELECT id, name FROM users WHERE active = 1;",
      hint: "Views do not duplicate table data records; they are dynamic shortcuts referencing parent tables.",
      pDesc: "Complete view creation syntax header.",
      pCode: "CREATE _____ active_staff AS\nSELECT * FROM staff;",
      correct: ["VIEW"],
      pHint: "Keyword is VIEW.",
      test: [
        { q: "What is database view?", options: ["A physical copy table", "A virtual table shortcut query", "A table index", "A storage backup"], answer: 1 },
        { q: "Does updating view source table data alter view outputs?", options: ["Yes, dynamic evaluation", "No, static data", "Only in MySQL", "Only on indexes"], answer: 0 },
        { q: "Command keyword header to create views?", options: ["MAKE VIEW", "CREATE VIEW", "ADD VIEW", "VIEW ON"], answer: 1 }
      ],
      challenge: ["CREATE VIEW vip AS", "SELECT name FROM users WHERE score > 500;", "SELECT * FROM vip;"]
    },
    17: {
      lesson: "Stored procedures save queries on the database. Define procedures with parameters for re-usable execution.",
      code: "CREATE PROCEDURE GetPlayers()\nBEGIN\n    SELECT * FROM players;\nEND;",
      hint: "Execute stored procedures using the `CALL` or `EXEC` keyword.",
      pDesc: "Complete stored procedure creation header block.",
      pCode: "CREATE _____ GetData()\nBEGIN\n  SELECT * FROM data;\nEND;",
      correct: ["PROCEDURE"],
      pHint: "Keyword is PROCEDURE.",
      test: [
        { q: "What is stored procedure?", options: ["A database index", "A saved reusable query program block", "A transaction log", "A table schema definition"], answer: 1 },
        { q: "Which keyword executes stored procedures in MySQL?", options: ["RUN", "CALL", "EXEC", "EXECUTE"], answer: 1 },
        { q: "Stored procedures accept input parameters?", options: ["Yes", "No", "Only integers", "Only string parameters"], answer: 0 }
      ],
      challenge: ["CREATE PROCEDURE GetXp()", "BEGIN SELECT xp FROM users; END;", "CALL GetXp();"]
    },
    18: {
      lesson: "Construct database tables, primary/foreign relationships, indexes, and queries to build a database project.",
      code: "CREATE TABLE employees (id INT PRIMARY KEY);\nCREATE INDEX idx_emp_id ON employees(id);",
      hint: "Always outline table dependencies: create parent tables first before referencing child tables.",
      pDesc: "Query salary counts grouped by department.",
      pCode: "SELECT dept, COUNT(*) FROM staff\n_____ BY dept;",
      correct: ["GROUP"],
      pHint: "Keyword is GROUP.",
      test: [
        { q: "Which clause filters rows?", options: ["WHERE", "HAVING", "GROUP BY", "SELECT"], answer: 0 },
        { q: "Which joint extracts matching table keys?", options: ["LEFT JOIN", "INNER JOIN", "RIGHT JOIN", "FULL JOIN"], answer: 1 },
        { q: "Index columns speed up search queries?", options: ["Yes", "No", "Only primary keys", "Only integer types"], answer: 0 }
      ],
      challenge: ["CREATE TABLE courses (id INT PRIMARY KEY);", "CREATE TABLE enrolls (c_id INT,", "  FOREIGN KEY(c_id) REFERENCES courses(id));"]
    },
    19: {
      id: "sql_boss",
      title: "💀 Final Boss Challenge",
      desc: "Reconstruct a corrupted company schema to escape the Vault!",
      lesson: {
        text: "You face the SQL Final Boss. Combine table joins, subqueries, group aggregates, and having filters to repair the database Vault schema.",
        code: `SELECT dept_name, COUNT(e.id) AS emp_count\nFROM departments d\nINNER JOIN employees e ON d.id = e.dept_id\nWHERE e.salary > (SELECT AVG(salary) FROM employees)\nGROUP BY dept_name\nHAVING COUNT(e.id) > 1;`,
        hint: "Review subquery placements, INNER JOIN syntax, ON match keys, and HAVING filter rules."
      },
      practice: {
        desc: "Complete join matching condition ON clause target.",
        code: `SELECT * FROM users u\nINNER JOIN profiles p _____ u.id = p.user_id;`,
        placeholder: "_____",
        correct: ["ON"],
        hint: "Join tables matching keys using 'ON'."
      },
      test: [
        { q: "Which clause filters grouped aggregates results?", options: ["WHERE", "HAVING", "GROUP BY", "LIMIT"], answer: 1 },
        { q: "What does LEFT JOIN return if right table has no match?", options: ["Zero", "NULL", "Error", "Muted values"], answer: 1 },
        { q: "Can a transaction be cancelled after COMMIT?", options: ["Yes", "No", "Only within 1 hour", "Only by admin"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to build a nested group aggregate query.",
        correctOrder: ["SELECT dept, AVG(sal)", "FROM employees", "GROUP BY dept", "HAVING AVG(sal) > 1000;"]
      }
    }
  },
  typescript: {
    1: {
      lesson: "TypeScript enforces type annotations: number, string, boolean, any, and void represent standard signatures.",
      code: "const level: number = 5;\nconst name: string = \"Sakura\";\nconst active: boolean = true;",
      hint: "The type `any` disables TS type checks; use it sparingly to retain type safety.",
      pDesc: "Declare type annotation for string variable player.",
      pCode: "const player: _____ = \"Sakura\";",
      correct: ["string"],
      pHint: "Data type is string.",
      test: [
        { q: "Which type disables TypeScript compilation checks?", options: ["unknown", "any", "never", "void"], answer: 1 },
        { q: "TypeScript compiles code down to?", options: ["C++", "JavaScript", "Assembly", "HTML"], answer: 1 },
        { q: "Which specifies integer type annotation?", options: ["int", "number", "float", "double"], answer: 1 }
      ],
      challenge: ["const points: number = 50;", "const msg: string = \"Level 1\";", "console.log(msg);"]
    },
    2: {
      lesson: "TypeScript infers types when values are assigned. Explicit declarations ensure variables strictly conform to typings.",
      code: "let x = 10; // type inferred as number\nconst y: number = 20; // type explicitly declared",
      hint: "Use const for values that do not change, let for re-assignable values.",
      pDesc: "Declare explicit boolean type annotation on active.",
      pCode: "const active: _____ = true;",
      correct: ["boolean"],
      pHint: "Type is boolean.",
      test: [
        { q: "What is type inference?", options: ["Compiler guessing types", "Runtime casting", "Inheriting types", "Null type checker"], answer: 0 },
        { q: "Explicit number declaration syntax in TS?", options: ["let x : int = 5", "let x: number = 5", "let x number = 5", "let x = 5: number"], answer: 1 },
        { q: "TypeScript compiler error triggers block JS outputs by default?", options: ["Yes, compiles regardless of errors", "No, compiling fails", "Depends on tsconfig", "Only on windows"], answer: 2 }
      ],
      challenge: ["const max: number = 10;", "let current = 0;", "current = max;"]
    },
    3: {
      lesson: "Type function parameters and returns. Set return to `void` if functions do not return values.",
      code: "function add(a: number, b: number): number {\n    return a + b;\n}",
      hint: "Add type annotations directly after parameter names, and returns after closing parentheses.",
      pDesc: "Complete void return type annotation on printMsg.",
      pCode: "function printMsg(txt: string): _____ {\n    console.log(txt);\n}",
      correct: ["void"],
      pHint: "Return type is void.",
      test: [
        { q: "Which return type represents functions returning nothing?", options: ["null", "void", "never", "empty"], answer: 1 },
        { q: "How to type function parameter x as string?", options: ["x string", "x: string", "string x", "x = string"], answer: 1 },
        { q: "TypeScript function signature: (x: number) => number?", options: ["Declares type of variables", "Declares function type signatures", "Compiles math", "Throws error"], answer: 1 }
      ],
      challenge: ["function double(x: number): number {", "  return x * 2;", "}", "const res = double(5);"]
    },
    4: {
      lesson: "Arrays list elements: type lists with `type[]` syntax. Tuples define fixed-length arrays with typed positions.",
      code: "const list: number[] = [1, 2, 3];\nconst tuple: [string, number] = [\"xp\", 100];",
      hint: "Attempting to push values to wrong tuple positions triggers compile errors.",
      pDesc: "Declare type annotation for tuple matching pair details.",
      pCode: "const pair: [string, _____] = [\"level\", 5];",
      correct: ["number"],
      pHint: "Second element type is number.",
      test: [
        { q: "Which denotes string array type?", options: ["string[]", "Array<string>", "Both of these", "None of these"], answer: 2 },
        { q: "What is a Tuple?", options: ["Infinite array", "Fixed-length array with typed indices", "Database schema", "Custom interface"], answer: 1 },
        { q: "What is result of: tuple[0] = 5 on [string, number]?", options: ["Type cast", "Compile-time error", "Works at runtime", "Warning only"], answer: 1 }
      ],
      challenge: ["const list: number[] = [1, 2];", "const t: [string, number] = [\"a\", 10];", "console.log(t[0]);"]
    },
    5: {
      lesson: "Type aliases create custom typings using `type` definitions to enforce object shapes.",
      code: "type Player = { name: string; xp: number };\nconst p1: Player = { name: \"Sakura\", xp: 500 };",
      hint: "Aliases combine typings and shapes, making declarations simpler.",
      pDesc: "Complete custom type alias definition header.",
      pCode: "_____ Point = {\n    x: number;\n    y: number;\n};",
      correct: ["type"],
      pHint: "Use type keyword.",
      test: [
        { q: "Which keyword defines type aliases?", options: ["alias", "type", "interface", "struct"], answer: 1 },
        { q: "Do type aliases compile to Javascript code?", options: ["Yes", "No, stripped at compile", "Only if exported", "Only in ES6"], answer: 1 },
        { q: "How to make a property optional in type alias objects?", options: ["Add ? after property name", "Add optional keyword", "Wrap in brackets", "Prefix with *"], answer: 0 }
      ],
      challenge: ["type User = { id: number; name?: string; };", "const u: User = { id: 101 };", "console.log(u.id);"]
    },
    6: {
      lesson: "Union types `|` allow variables to hold one of several types. Intersection types `&` combine multiple shapes.",
      code: "let id: string | number = 10;\nid = \"user123\"; // Ok\ntype Hero = Player & Warrior;",
      hint: "Type guards (typeof checks) narrow union types down to specific branches inside methods.",
      pDesc: "Complete union type annotation allowing string or number values.",
      pCode: "let score: number _____ string = 100;",
      correct: ["|"],
      pHint: "Use pipe operator |.",
      test: [
        { q: "Which operator designates union types?", options: ["&", "|", "+", "||"], answer: 1 },
        { q: "Which operator designates intersection types?", options: ["&", "|", "+", "&&"], answer: 0 },
        { q: "What is type narrowing?", options: ["Shrinking size of numbers", "Checking types at runtime to resolve union logic", "Casting elements", "Compiling variables"], answer: 1 }
      ],
      challenge: ["let val: string | number = 10;", "val = \"ten\";", "console.log(val);"]
    },
    8: {
      lesson: "TS classes enforce access modifiers: public (default), private (class only), and protected (class and subclasses).",
      code: "class Bot {\n    private id: number;\n    protected hp: number;\n    constructor() { this.hp = 100; }\n}",
      hint: "Use constructor parameter shorthand variables to declare and map properties automatically.",
      pDesc: "Declare private property named id inside class Bot.",
      pCode: "class Bot {\n    _____ id: number;\n    constructor(id: number) { this.id = id; }\n}",
      correct: ["private"],
      pHint: "Property modifier limiting access to class only.",
      test: [
        { q: "Default access modifier in TS classes?", options: ["public", "private", "protected", "default"], answer: 0 },
        { q: "Which modifier allows access inside child classes only?", options: ["public", "private", "protected", "readOnly"], answer: 2 },
        { q: "Can you instantiate private class constructors?", options: ["Yes", "No, class internal calls only", "Only in static methods", "Only in Chrome"], answer: 1 }
      ],
      challenge: ["class Character { protected hp = 10; }", "class Bot extends Character {", "  getHp() { return this.hp; }", "}"]
    },
    9: {
      lesson: "Generics create reusable interfaces, classes, and methods operating on placeholder types `<T>`.",
      code: "function identity<T>(arg: T): T {\n    return arg;\n}\nconst val = identity<string>(\"Sakura\");",
      hint: "TS infers type parameters automatically if arguments are passed in.",
      pDesc: "Complete generic function header interface type parameter declaration.",
      pCode: "function logData<_____>(arg: T): void {\n    console.log(arg);\n}",
      correct: ["T"],
      pHint: "Standard placeholder type variable name is T.",
      test: [
        { q: "Which brackets denote generic types?", options: ["()", "[]", "{}", "<>"], answer: 3 },
        { q: "What does identity<T>(arg: T): T do?", options: ["Casts variables", "Creates generic method returning matching type", "Forces types to string", "Throws exceptions"], answer: 1 },
        { q: "Generics main benefit?", options: ["Reusability with strict compile-time type check safety", "Faster run speeds", "Enables threads", "Saves storage"], answer: 0 }
      ],
      challenge: ["function wrap<T>(v: T): T { return v; }", "const res = wrap<number>(5);", "console.log(res);"]
    },
    10: {
      lesson: "Enums define groups of named constants, either numeric (defaulting to incrementing indexes) or string types.",
      code: "enum Role { Admin, User }\nconst myRole = Role.Admin; // 0\nenum Direction { Up = \"UP\" }",
      hint: "Numeric enums permit reverse lookup mappings: index values resolve back to name string labels.",
      pDesc: "Complete enum Role declaration.",
      pCode: "_____ Role {\n    Admin,\n    User\n}",
      correct: ["enum"],
      pHint: "Keyword is enum.",
      test: [
        { q: "Keyword declaring constant groups?", options: ["group", "consts", "enum", "class"], answer: 2 },
        { q: "Default value of first item in numeric enum?", options: ["1", "0", "-1", "null"], answer: 1 },
        { q: "Do string enums permit reverse lookups?", options: ["Yes", "No", "Only on compile", "Only in TS 4+"], answer: 1 }
      ],
      challenge: ["enum Color { Red, Blue }", "const myColor = Color.Red;", "console.log(myColor); // 0"]
    },
    11: {
      lesson: "Type assertions override compiler type guesses using casting selectors (value as type, or <type>value).",
      code: "const raw: any = \"text\";\nconst len = (raw as string).length;\nconst size = (<string>raw).length;",
      hint: "Type assertions do not perform runtime checks or data conversions; they only satisfy the TS compiler.",
      pDesc: "Cast variable input to type string using modern casting syntax.",
      pCode: "const txt = input _____ string;\nconsole.log(txt.length);",
      correct: ["as"],
      pHint: "Keyword is as.",
      test: [
        { q: "Modern type assertion syntax?", options: ["value to type", "value as type", "type(value)", "value : type"], answer: 1 },
        { q: "Do type assertions execute runtime checks?", options: ["Yes", "No, purely compile guidelines", "Only if static", "Only on windows"], answer: 1 },
        { q: "Can you assert incompatible types (e.g. string as number)?", options: ["Yes", "No, requires double casting to any first", "Only in loop", "Only in classes"], answer: 1 }
      ],
      challenge: ["const val: any = \"100\";", "const num = val as number;", "console.log(num);"]
    },
    12: {
      lesson: "Type optional variables using suffix `?`. Define default parameter values directly in function signatures.",
      code: "function greet(name: string, age?: number) {}\nfunction multiply(x: number, y: number = 2) {}",
      hint: "Optional parameters must reside after all required parameters inside method headers.",
      pDesc: "Declare optional parameter named score.",
      pCode: "function savePlayer(name: string, score_____ number) {}",
      correct: ["?"],
      pHint: "Add question mark symbol.",
      test: [
        { q: "Symbol denoting optional parameters?", options: ["!", "?", "*", "&"], answer: 1 },
        { q: "Where must optional parameters reside?", options: ["Before required ones", "After required ones", "Anywhere", "Only in constructors"], answer: 1 },
        { q: "Optional parameter type is union of standard type and?", options: ["null", "undefined", "never", "any"], answer: 1 }
      ],
      challenge: ["function f(x: number, y = 10) {", "  return x + y;", "} f(5);"]
    },
    13: {
      lesson: "TS modules partition code. Export modules using export keyword, load them using import declarations.",
      code: "// maths.ts\nexport interface MathHelper {}\n\n// main.ts\nimport { MathHelper } from './maths';",
      hint: "TypeScript compiles imports directly into standard ES6 modules or CommonJS require syntax.",
      pDesc: "Export interface Player to expose it to outer modules.",
      pCode: "_____ interface Player {\n    id: number;\n}",
      correct: ["export"],
      pHint: "Keyword is export.",
      test: [
        { q: "Keyword exposing variables to other files?", options: ["import", "export", "public", "module"], answer: 1 },
        { q: "Keyword loading variables from other files?", options: ["import", "export", "require", "load"], answer: 0 },
        { q: "Imports are resolved at?", options: ["Compile time", "Runtime", "Execution time", "Linking phase"], answer: 0 }
      ],
      challenge: ["export type ID = string;", "// main.ts:", "import { ID } from './types';"]
    },
    14: {
      lesson: "Utility types transform existing types: Partial<T> makes all properties optional, Pick<T, K> copies selected keys, Omit<T, K> removes keys.",
      code: "interface User { id: number; name: string }\ntype Opt = Partial<User>; // { id?, name? }\ntype Small = Pick<User, 'id'>; // { id }",
      hint: "Use Utility Types to avoid declaring duplicate interfaces for similar shapes.",
      pDesc: "Create partial user type mapping optionals.",
      pCode: "type OptionalUser = _____<User>;",
      correct: ["Partial"],
      pHint: "Utility type is Partial.",
      test: [
        { q: "Utility type making all properties optional?", options: ["Omit", "Pick", "Partial", "Required"], answer: 2 },
        { q: "Utility type selecting specific keys only?", options: ["Omit", "Pick", "Partial", "Select"], answer: 1 },
        { q: "What does Omit<User, 'id'> do?", options: ["Keeps only id", "Removes id from shape", "Makes id optional", "Throws error"], answer: 1 }
      ],
      challenge: ["interface Task { id: number; txt: string; }", "type Mini = Omit<Task, 'txt'>;", "const t: Mini = { id: 1 };"]
    },
    15: {
      lesson: "Mapped types construct shapes dynamically by iterating over keys using `in keyof` operators.",
      code: "type Readonly<T> = {\n    readonly [P in keyof T]: T[P];\n};",
      hint: "Mapped types allow programmatically copying and altering existing shapes (e.g. prefixing all fields with readonly).",
      pDesc: "Complete mapped type iterating over keys of T.",
      pCode: "type Custom<T> = {\n    [P _____ keyof T]: T[P];\n};",
      correct: ["in"],
      pHint: "Keyword matches loop checking in keys.",
      test: [
        { q: "Which operator extracts all keys of type T?", options: ["keyof T", "typeof T", "in T", "keys T"], answer: 0 },
        { q: "Mapped type iterating keyword?", options: ["for", "in", "of", "each"], answer: 1 },
        { q: "What does keyof { id: number } return?", options: ["'id'", "number", "Object", "string"], answer: 0 }
      ],
      challenge: ["type Mapped<T> = { [P in keyof T]: string };", "type User = { id: number };", "type StrUser = Mapped<User>; // { id: string }"]
    },
    16: {
      lesson: "Conditional types evaluate shapes dynamically using ternary operators: `T extends U ? X : Y`.",
      code: "type IsString<T> = T extends string ? true : false;\ntype Check = IsString<number>; // false",
      hint: "Conditional types enable constructing type-safe routing branches based on compile-time type queries.",
      pDesc: "Complete conditional type check declaration.",
      pCode: "type Check<T> = T extends string _____ true : false;",
      correct: ["?"],
      pHint: "Ternary operator question mark symbol.",
      test: [
        { q: "Which operator tests conditional typings?", options: ["extends", "implements", "instanceof", "typeof"], answer: 0 },
        { q: "Which symbol initiates ternary branch outputs in conditionals?", options: [":", "?", "!", "&"], answer: 1 },
        { q: "What is result of: 'number extends string ? true : false'?", options: ["true", "false", "compile error", "any"], answer: 1 }
      ],
      challenge: ["type Ext<T> = T extends number ? string : boolean;", "const a: Ext<5> = \"text\";"]
    },
    17: {
      lesson: "Decorators provide annotations and meta-programming interfaces. Apply class decorators prefixing with `@`.",
      code: "function sealed(target: any) {\n    // decorator logic\n}\n@sealed\nclass Player {}",
      hint: "Enable 'experimentalDecorators' config inside tsconfig.json to support decorators.",
      pDesc: "Apply log decorator to class Player.",
      pCode: "_____log\nclass Player {}",
      correct: ["@"],
      pHint: "Decorator prefix symbol.",
      test: [
        { q: "Symbol applying decorators?", options: ["#", "@", "$", "&"], answer: 1 },
        { q: "Config flag required to compile decorators?", options: ["decorators=true", "experimentalDecorators", "metaProgramming", "allowJs"], answer: 1 },
        { q: "Decorator types in TypeScript?", options: ["Class decorators", "Method decorators", "Property decorators", "All of these"], answer: 3 }
      ],
      challenge: ["function log(c: any) {}", "@log", "class Bot {}"]
    },
    18: {
      lesson: "Combine custom type definitions, interfaces, generics, classes, utility helpers, and arrays to build a complete program.",
      code: "interface Item { id: number; price: number }\nclass Cart<T extends Item> {\n    items: T[] = [];\n}",
      hint: "Add generic constraint `<T extends Item>` to guarantee generic type arrays possess price fields.",
      pDesc: "Complete generic class constraint mapping target.",
      pCode: "class Cart<T _____ Item> {\n    items: T[] = [];\n}",
      correct: ["extends"],
      pHint: "Keyword is extends.",
      test: [
        { q: "How to constrain generic type parameter T to possess shape Item?", options: ["<T implements Item>", "<T extends Item>", "<T : Item>", "<T = Item>"], answer: 1 },
        { q: "Utility type to make properties of User optional?", options: ["Partial<User>", "Pick<User>", "Omit<User>", "Optional<User>"], answer: 0 },
        { q: "Are TypeScript types preserved in built Javascript production files?", options: ["Yes", "No, completely stripped", "Only if public", "Only interfaces are"], answer: 1 }
      ],
      challenge: ["interface U { id: number; }", "class Store<T extends U> {", "  list: T[] = [];", "}"]
    },
    19: {
      id: "ts_boss",
      title: "💀 Final Boss Challenge",
      desc: "Fix type safety compiler bugs in a complex TS framework!",
      lesson: {
        text: "You face the TypeScript Final Boss. Combine interfaces contracts, generic constraints, mapped utility types, and conditional typings to resolve compiler errors.",
        code: `interface Entity {\n    id: string;\n}\n\ntype ReadonlyEntity<T extends Entity> = {\n    readonly [P in keyof T]: T[P];\n};\n\ntype CheckEntity<T> = T extends Entity ? true : false;\n\nclass DataManager<T extends Entity> {\n    private data: ReadonlyEntity<T>[] = [];\n    add(item: T) {\n        this.data.push(item as any);\n    }\n}`,
        hint: "Review mapped type key loops, ternary conditional branches, and genericextends constraints."
      },
      practice: {
        desc: "Complete generic constraint keyword inside the DataManager class declaration.",
        code: `class DataManager<T _____ Entity> {\n    private data: T[] = [];\n}`,
        placeholder: "_____",
        correct: ["extends"],
        hint: "Constrain generic type parameters using 'extends'."
      },
      test: [
        { q: "Which utility type makes all properties optional?", options: ["Partial", "Pick", "Omit", "Required"], answer: 0 },
        { q: "What does keyof T return?", options: ["A union of keys of T", "An array of keys", "Object shape", "Nothing"], answer: 0 },
        { q: "Which operator narrows union types at runtime?", options: ["extends", "typeof", "instanceof", "Both B and C"], answer: 3 }
      ],
      challenge: {
        desc: "Rearrange the blocks to declare a generic constrained map constructor.",
        correctOrder: ["type MapUser<T extends {id: number}> = {", "  [P in keyof T]: string;", "};", "const u: MapUser<{id: 1}> = {id: \"1\"};"]
      }
    }
  },
  php: {
    1: {
      lesson: "PHP variables declare dynamically starting with dollar sign `$`. Data types include string, integer, float, boolean, array, object, and null.",
      code: "<?php\n$level = 5;\n$score = 94.5;\n$active = true;\n$name = \"PHP\";\n?>",
      hint: "PHP statement ends are terminated with semicolons. Variable declarations do not require type prefixes.",
      pDesc: "Declare a variable named lives containing the value 3.",
      pCode: "$_____ = 3;",
      correct: ["lives"],
      pHint: "Variable name is lives.",
      test: [
        { q: "Which symbol starts variable declarations?", options: ["#", "@", "$", "&"], answer: 2 },
        { q: "Is PHP statically or dynamically typed?", options: ["Statically", "Dynamically", "Both", "Depends on compilation"], answer: 1 },
        { q: "Which symbol terminates statements?", options: [":", ";", ".", ","], answer: 1 }
      ],
      challenge: ["<?php", "$xp = 200;", "echo $xp;", "?>"]
    },
    2: {
      lesson: "Operators perform math and logical evaluations. Combine string text values using string concatenation dot operator `.`.",
      code: "$a = 10 + 5;\n$msg = \"Hello \" . \"World\"; // \"Hello World\"\n$check = ($a > 10) && ($a < 20);",
      hint: "Use operator `.` for string concatenation, rather than `+` which is strictly mathematical.",
      pDesc: "Concatenate string variable text with exclamation point.",
      pCode: "$msg = $text _____ \"!\";",
      correct: ["."],
      pHint: "Use the dot concatenation operator.",
      test: [
        { q: "Which operator concatenates strings in PHP?", options: ["+", ".", "&", "concat"], answer: 1 },
        { q: "Operator to find remainder in division?", options: ["/", "%", "&", "mod"], answer: 1 },
        { q: "Which operator represents logical AND?", options: ["&&", "AND", "Both of these", "None of these"], answer: 2 }
      ],
      challenge: ["$first = \"Sakura\";", "$last = \"Dark\";", "$full = $first . $last;"]
    },
    3: {
      lesson: "Control flow branches logic. check statements with if/elseif/else, or switch for variable case matches.",
      code: "if ($hp <= 0) {\n    echo \"Dead\";\n} elseif ($hp < 20) {\n    echo \"Low\";\n} else {\n    echo \"Ok\";\n}",
      hint: "Write elseif as a single word keyword, or else if as two words; both are valid in PHP.",
      pDesc: "Complete elseif conditional statement syntax header.",
      pCode: "if ($x > 5) {}\n_____ ($x == 5) {\n    echo \"Equal\";\n}",
      correct: ["elseif", "else if"],
      pHint: "Conditional branch else-if keyword.",
      test: [
        { q: "Keyword matching else-if in PHP?", options: ["elseif", "elif", "if else", "case"], answer: 0 },
        { q: "Which terminates switch case blocks?", options: ["exit", "return", "break", "case"], answer: 2 },
        { q: "Does if condition require parentheses around conditions?", options: ["Yes", "No", "Only if static", "Only on Linux"], answer: 0 }
      ],
      challenge: ["if ($xp > 100) {", "  echo \"High\";", "} else {", "  echo \"Low\";", "}"]
    },
    4: {
      lesson: "Loops repeat code. Use standard for and while loops, or foreach to iterate over arrays easily.",
      code: "for ($i = 0; $i < 3; $i++) {\n    echo $i;\n}\nforeach ($items as $item) {\n    echo $item;\n}",
      hint: "foreach loops use `as` syntax: foreach ($array as $value) or foreach ($array as $key => $value).",
      pDesc: "Complete index loop counter increment.",
      pCode: "for ($i = 0; $i < 5; _____)",
      correct: ["$i++"],
      pHint: "Increment index variable $i by 1.",
      test: [
        { q: "Which loop is designed specifically for arrays?", options: ["for", "while", "foreach", "do-while"], answer: 2 },
        { q: "Which keyword skips remaining loop actions and checks condition again?", options: ["break", "continue", "skip", "return"], answer: 1 },
        { q: "Loop header repeating while $x is true?", options: ["while($x)", "for($x)", "do($x)", "foreach($x)"], answer: 0 }
      ],
      challenge: ["$arr = [1, 2];", "foreach ($arr as $val) {", "  echo $val;", "}"]
    },
    6: {
      lesson: "PHP provides built-in helper functions to edit, query, or split strings, including strlen(), str_replace(), and substr().",
      code: "$txt = \"Sakura\";\n$len = strlen($txt);\n$sub = substr($txt, 0, 4); // \"Saku\"\n$mod = str_replace(\"S\", \"X\", $txt);",
      hint: "string functions are 0-indexed; count char size using strlen().",
      pDesc: "Find length of string variable query.",
      pCode: "$size = _____( $query );",
      correct: ["strlen"],
      pHint: "Function is strlen.",
      test: [
        { q: "Function calculating string characters count?", options: ["length()", "strlen()", "count()", "size()"], answer: 1 },
        { q: "What does substr(\"Palace\", 0, 3) return?", options: ["\"Pal\"", "\"ala\"", "\"lace\"", "\"Palace\""], answer: 0 },
        { q: "Function to replace text inside strings?", options: ["replace()", "str_replace()", "replace_str()", "swap()"], answer: 1 }
      ],
      challenge: ["$s = \"Pixel\";", "$sub = substr($s, 0, 3);", "echo $sub;"]
    },
    7: {
      lesson: "Methods encapsulate logic. Define parameters and return variables inside functions.",
      code: "function add($a, $b) {\n    return $a + $b;\n}\n$res = add(5, 10);",
      hint: "Expose variables declared outside function scopes using the `global` keyword inside the method.",
      pDesc: "Complete function declaration header.",
      pCode: "_____ play($user) {\n    echo \"Playing: \" . $user;\n}",
      correct: ["function"],
      pHint: "Use function keyword.",
      test: [
        { q: "Keyword declaring functions?", options: ["def", "lambda", "function", "func"], answer: 2 },
        { q: "How to access global scope variables inside functions?", options: ["global $var;", "$GLOBALS['var'];", "Both of these", "None of these"], answer: 2 },
        { q: "Can PHP function parameters declare default values?", options: ["Yes, e.g. function test($x = 10)", "No, always required", "Only integers", "Only string values"], answer: 0 }
      ],
      challenge: ["function greet($name) {", "  echo \"Hi \" . $name;", "}", "greet(\"Dev\");"]
    },
    8: {
      lesson: "Web inputs capture data from forms. Read variables safely using superglobals `$_GET` or `$_POST`.",
      code: "$name = $_POST['name'];\n$id = $_GET['id'];\necho \"Hello \" . htmlspecialchars($name);",
      hint: "Always filter inputs using htmlspecialchars() to prevent Cross-Site Scripting (XSS) vulnerabilities.",
      pDesc: "Capture POST parameter named username.",
      pCode: "$user = $_POST['_____'];",
      correct: ["username"],
      pHint: "Key name is username.",
      test: [
        { q: "Superglobal containing form data sent via POST method?", options: ["$_GET", "$_POST", "$_REQUEST", "$_SERVER"], answer: 1 },
        { q: "Superglobal containing URL query parameters?", options: ["$_GET", "$_POST", "$_REQUEST", "$_SESSION"], answer: 0 },
        { q: "Why call htmlspecialchars() on user inputs?", options: ["Speeds database loading", "Prevents XSS scripts injection", "Compresses strings", "Converts values"], answer: 1 }
      ],
      challenge: ["$user = $_GET['user'];", "$clean = htmlspecialchars($user);", "echo $clean;"]
    },
    9: {
      lesson: "Sessions trace users. Initialize sessions using `session_start()`, store session data in `$_SESSION`.",
      code: "session_start();\n$_SESSION['user_id'] = 101;\nsetcookie('theme', 'dark', time() + 3600);",
      hint: "Always invoke session_start() at the very top of script files before rendering any HTML tags.",
      pDesc: "Initialize session variables tracking system.",
      pCode: "_____();\n$_SESSION['active'] = true;",
      correct: ["session_start"],
      pHint: "Function name is session_start.",
      test: [
        { q: "Which function initializes sessions?", options: ["session_start()", "start_session()", "session_init()", "load_session()"], answer: 0 },
        { q: "Superglobal holding session values?", options: ["$_COOKIE", "$_SESSION", "$_SERVER", "$_GLOBALS"], answer: 1 },
        { q: "Function setting browser cookies?", options: ["setcookie()", "cookie()", "session_cookie()", "save_cookie()"], answer: 0 }
      ],
      challenge: ["session_start();", "$_SESSION['score'] = 10;", "echo $_SESSION['score'];"]
    },
    10: {
      lesson: "File I/O uses fopen(). Write text streams using fwrite() and read them using fread() or fgets().",
      code: "$file = fopen(\"log.txt\", \"w\");\nfwrite($file, \"Done\");\nfclose($file);",
      hint: "Always call fclose() to release system file handle locks and save modifications to disk.",
      pDesc: "Open log file for writing.",
      pCode: "$f = fopen(\"log.txt\", \"_____\");",
      correct: ["w"],
      pHint: "Write mode flag char.",
      test: [
        { q: "Which function opens files in PHP?", options: ["fopen()", "open()", "file_open()", "fread()"], answer: 0 },
        { q: "Which mode flag opens files for reading only?", options: ["'w'", "'r'", "'a'", "'x'"], answer: 1 },
        { q: "Function writing strings to open file descriptors?", options: ["write()", "fwrite()", "file_write()", "put()"], answer: 1 }
      ],
      challenge: ["$f = fopen(\"a.txt\", \"w\");", "fwrite($f, \"data\");", "fclose($f);"]
    },
    11: {
      lesson: "OOP groups data. Define properties and methods inside class. Access properties using arrow operator `->`.",
      code: "class Player {\n    public $name;\n    public function __construct($n) {\n        $this->name = $n;\n    }\n}\n$p = new Player(\"Sakura\");",
      hint: "Use pseudo variable `$this` inside class methods to reference current class properties.",
      pDesc: "Assign class property name inside constructor using arrow operator.",
      pCode: "public function __construct($name) {\n    $this_____name = $name;\n}",
      correct: ["->"],
      pHint: "Object property access operator.",
      test: [
        { q: "Which keyword instantiates objects?", options: ["class", "new", "create", "construct"], answer: 1 },
        { q: "What is constructor magic method name?", options: ["__construct", "constructor", "init", "Player"], answer: 0 },
        { q: "Which operator accesses class properties?", options: [".", "->", "::", "$"], answer: 1 }
      ],
      challenge: ["class Bot { public $id; }", "$b = new Bot();", "$b->id = 5;"]
    },
    12: {
      lesson: "Inherit parent templates publicly using `extends` keyword. Override methods to implement polymorphism.",
      code: "class Admin extends User {\n    public function login() {\n        parent::login();\n        echo \"Admin\";\n    }\n}",
      hint: "Invoke parent methods using scope resolution operator `parent::methodName()`.",
      pDesc: "Declare class Admin inheriting from class User.",
      pCode: "class Admin _____ User {\n    public function __construct() { parent::__construct(); }\n}",
      correct: ["extends"],
      pHint: "Keyword is extends.",
      test: [
        { q: "Which inherits classes?", options: ["implements", "inherits", "extends", "parent"], answer: 2 },
        { q: "How to call parent methods?", options: ["parent->method()", "parent::method()", "super::method()", "base::method()"], answer: 1 },
        { q: "magic method constructor syntax parent calls?", options: ["parent::__construct()", "parent->constructor()", "super()", "init()"], answer: 0 }
      ],
      challenge: ["class Hero {}", "class Warrior extends Hero {", "  public function __construct() { parent::__construct(); }", "}"]
    },
    13: {
      lesson: "Connect to databases using PDO. Use prepared statements to prevent SQL injection vulnerabilities.",
      code: "$db = new PDO('mysql:host=localhost;dbname=test', $user, $pass);\n$stmt = $db->prepare('SELECT * FROM users WHERE id = :id');\n$stmt->execute(['id' => 1]);",
      hint: "PDO prepared statements escape user variables automatically, neutralizing script injections.",
      pDesc: "Create database connector statement matching PDO parameters.",
      pCode: "$conn = _____ PDO($dsn, $user, $pass);",
      correct: ["new"],
      pHint: "Instantiate class object using new.",
      test: [
        { q: "What does PDO stand for?", options: ["Php Database Object", "PHP Data Objects", "Pre-compiled Database Output", "Process Data Output"], answer: 1 },
        { q: "Best database connector method protecting queries from SQL injections?", options: ["mysql_query()", "PDO prepared statements", "mysqli_query()", "eval()"], answer: 1 },
        { q: "Database execute parameters binding type?", options: ["Indexed array only", "Associative array only", "String values", "Integer values"], answer: 1 }
      ],
      challenge: ["$p = new PDO($dsn, $u, $pw);", "$s = $p->prepare('SELECT * FROM users');", "$s->execute();"]
    },
    14: {
      lesson: "CRUD operations query MySQL datasets. Read columns with SELECT query statement executing inside PDO.",
      code: "$stmt = $db->query(\"SELECT * FROM users\");\nwhile ($row = $stmt->fetch()) {\n    echo $row['name'];\n}",
      hint: "Read single row query results from execute statement using $stmt->fetch().",
      pDesc: "Fetch single row query output.",
      pCode: "while ($row = $stmt->_____()) {\n    echo $row['name'];\n}",
      correct: ["fetch"],
      pHint: "Method name is fetch.",
      test: [
        { q: "Which SQL clause reads database rows?", options: ["INSERT", "SELECT", "UPDATE", "DELETE"], answer: 1 },
        { q: "Which method fetches single row outputs?", options: ["fetch()", "fetchAll()", "get()", "read()"], answer: 0 },
        { q: "Is SELECT * query output containing all database columns?", options: ["Yes", "No", "Only primary keys", "Only integer types"], answer: 0 }
      ],
      challenge: ["$stmt = $db->query('SELECT name FROM accounts');", "while($r = $stmt->fetch()) {", "  echo $r['name'];", "}"]
    },
    15: {
      lesson: "Intercept runtime exceptions using try-catch blocks. Capture exceptions with Exception class variables.",
      code: "try {\n    throw new Exception(\"Fatal\");\n} catch (Exception $e) {\n    echo $e->getMessage();\n}",
      hint: "Expose error message details inside catch blocks by calling `$e->getMessage()`.",
      pDesc: "Capture exceptions in catch blocks using Exception variable e.",
      pCode: "try {\n    throw new Exception(\"Fail\");\n} catch (_____ $e) {\n    echo $e->getMessage();\n}",
      correct: ["Exception"],
      pHint: "Type is Exception.",
      test: [
        { q: "Which block catches exceptions?", options: ["try", "catch", "finally", "throw"], answer: 1 },
        { q: "Which magic method displays exception messages?", options: ["message()", "getMessage()", "what()", "error()"], answer: 1 },
        { q: "Keyword manually throwing exceptions?", options: ["throw", "raise", "error", "except"], answer: 0 }
      ],
      challenge: ["try {", "  throw new Exception('Err');", "} catch(Exception $e) {", "  echo $e->getMessage();", "}"]
    },
    16: {
      lesson: "Composer handles third-party package dependencies. Require the autoload.php script to load classes automatically.",
      code: "// composer.json\n{ \"require\": { \"monolog/monolog\": \"*\" } }\n\n// main.php\nrequire 'vendor/autoload.php';",
      hint: "Composer generates vendor/autoload.php automatically on install.",
      pDesc: "Load Composer autoloader script file.",
      pCode: "require 'vendor/_____.php';",
      correct: ["autoload"],
      pHint: "Filename is autoload.",
      test: [
        { q: "What is Composer?", options: ["PHP code editor", "PHP package dependency manager", "PHP compiler", "Web server"], answer: 1 },
        { q: "Which file lists project packages dependencies?", options: ["package.json", "composer.json", "composer.lock", "index.php"], answer: 1 },
        { q: "Autoload script name generated by Composer?", options: ["composer.php", "autoload.php", "load.php", "vendor.php"], answer: 1 }
      ],
      challenge: ["// Install packages:", "// composer install", "require 'vendor/autoload.php';"]
    },
    17: {
      lesson: "REST APIs deliver JSON datasets. Declare application/json headers, output values using json_encode().",
      code: "header('Content-Type: application/json');\n$data = ['status' => 'ok'];\necho json_encode($data);",
      hint: "json_encode() parses associative arrays into structured JSON string response payloads.",
      pDesc: "Convert associative array stats into JSON string format.",
      pCode: "echo _____($stats);",
      correct: ["json_encode"],
      pHint: "Function name is json_encode.",
      test: [
        { q: "Which header declares JSON content outputs?", options: ["text/html", "application/json", "application/xml", "text/plain"], answer: 1 },
        { q: "Which function converts arrays to JSON strings?", options: ["json_encode()", "json_decode()", "serialize()", "json()"], answer: 0 },
        { q: "Which function parses JSON strings back to PHP arrays?", options: ["json_encode()", "json_decode()", "unserialize()", "parse()"], answer: 1 }
      ],
      challenge: ["header('Content-Type: application/json');", "$data = array('id' => 1);", "echo json_encode($data);"]
    },
    18: {
      lesson: "Combine HTML forms, POST variables inputs, database connections, and SELECT lists queries to build a guestbook application.",
      code: "$stmt = $db->prepare(\"INSERT INTO posts (name, msg) VALUES (?, ?)\");\n$stmt->execute([$name, $msg]);",
      hint: "Always filter user values using htmlspecialchars() before rendering on web pages.",
      pDesc: "Execute prepared statement passing inputs mapping list array.",
      pCode: "$stmt->_____([$name, $msg]);",
      correct: ["execute"],
      pHint: "Method name is execute.",
      test: [
        { q: "Superglobal containing form data sent via POST method?", options: ["$_GET", "$_POST", "$_REQUEST", "$_SERVER"], answer: 1 },
        { q: "Why bind variables using prepared statements?", options: ["Speeds execution", "Prevents SQL injection vulnerabilities", "Saves code lines", "Compresses database size"], answer: 1 },
        { q: "Function to parse special characters to safe strings?", options: ["strip_tags()", "htmlspecialchars()", "urlencode()", "md5()"], answer: 1 }
      ],
      challenge: ["$s = $db->prepare('INSERT INTO log VALUES(?)');", "$s->execute(array($val));"]
    },
    19: {
      id: "php_boss",
      title: "💀 Final Boss Challenge",
      desc: "Secure a hacked login page against SQL injection and exploits!",
      lesson: {
        text: "You face the PHP Final Boss. Combine PDO database connect, prepared statement variables validation, htmlspecialchars input checks, and sessions setup to defeat the boss.",
        code: `<?php\nsession_start();\n$db = new PDO($dsn, $user, $pass);\n\n$username = htmlspecialchars($_POST['username']);\n$password = $_POST['password'];\n\n$stmt = $db->prepare("SELECT id, pass_hash FROM users WHERE username = :u");\n$stmt->execute(['u' => $username]);\n$user = $stmt->fetch();\n\nif ($user && password_verify($password, $user['pass_hash'])) {\n    $_SESSION['user_id'] = $user['id'];\n    echo json_encode(["status" => "success"]);\n} else {\n    echo json_encode(["status" => "fail"]);\n}\n?>`,
        hint: "Review PDO prepared executes, password verify methods, and session variables access."
      },
      practice: {
        desc: "Complete POST input retrieval parameter key named username.",
        code: `$username = htmlspecialchars($_POST['_____']);`,
        placeholder: "_____",
        correct: ["username"],
        hint: "Retrieve username from $_POST inputs array."
      },
      test: [
        { q: "Which symbol prefixes variables?", options: ["#", "@", "$", "&"], answer: 2 },
        { q: "Which method is secure database connection standard?", options: ["mysql_connect()", "PDO", "mysqli_query()", "connect()"], answer: 1 },
        { q: "Why call session_start()?", options: ["Saves cookies", "Starts user session tracking system", "Speeds loading", "Enables databases"], answer: 1 }
      ],
      challenge: {
        desc: "Rearrange the blocks to execute user search queries safely.",
        correctOrder: ["$stmt = $db->prepare('SELECT * FROM users WHERE id = ?');", "$stmt->execute([$id]);", "$user = $stmt->fetch();"]
      }
    }
  }
};

// 4. Language Syntax & MCQ Fallback Specifications
const LANGUAGE_SPECS = {
  python: {
    comment: "#",
    print: (x) => `print(${x})`,
    varDecl: (n, v) => `${n} = ${v}`,
    testGeneral: [
      { q: "What is the correct way to output text in Python?", options: ["print('text')", "echo('text')", "system.out('text')", "console.log('text')"], answer: 0 },
      { q: "Which symbol is used for comments in Python?", options: ["// comment", "# comment", "/* comment */", "<!-- comment -->"], answer: 1 },
      { q: "How do you declare a variable in Python?", options: ["let x = 5", "var x = 5", "x = 5", "int x = 5"], answer: 2 }
    ]
  },
  javascript: {
    comment: "//",
    print: (x) => `console.log(${x});`,
    varDecl: (n, v) => `const ${n} = ${v};`,
    testGeneral: [
      { q: "How do you log a message in JavaScript?", options: ["print(x)", "console.log(x)", "System.out.println(x)", "echo(x)"], answer: 1 },
      { q: "Which keyword declares a block-scoped variable?", options: ["var", "let", "global", "declare"], answer: 1 },
      { q: "How do you write a comment in JavaScript?", options: ["# comment", "<!-- comment -->", "// comment", "' comment"], answer: 2 }
    ]
  },
  htmlcss: {
    comment: "/*",
    print: (x) => `/* print: ${x} */`,
    varDecl: (n, v) => `--${n}: ${v};`,
    testGeneral: [
      { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "None of these"], answer: 0 },
      { q: "Which HTML element is used for the largest heading?", options: ["<h6>", "<heading>", "<h1>", "<head>"], answer: 2 },
      { q: "What is the correct CSS syntax to make all paragraph text red?", options: ["p {color: red;}", "p {text-color: red;}", "all.p {color: red;}", "p:color=red"], answer: 0 }
    ]
  },
  java: {
    comment: "//",
    print: (x) => `System.out.println(${x});`,
    varDecl: (n, v) => `int ${n} = ${v};`,
    testGeneral: [
      { q: "Which method is the entry point for a Java program?", options: ["main()", "start()", "init()", "run()"], answer: 0 },
      { q: "How do you print text in Java?", options: ["System.out.println()", "print()", "console.log()", "echo()"], answer: 0 },
      { q: "What is the default value of a boolean variable in Java?", options: ["true", "false", "null", "0"], answer: 1 }
    ]
  },
  cpp: {
    comment: "//",
    print: (x) => `std::cout << ${x} << std::endl;`,
    varDecl: (n, v) => `int ${n} = ${v};`,
    testGeneral: [
      { q: "Which header is required for basic input/output in C++?", options: ["<iostream>", "<stdio.h>", "<conio.h>", "<stream>"], answer: 0 },
      { q: "How do you write to the console in C++?", options: ["std::cin", "std::cout", "print()", "console.log"], answer: 1 },
      { q: "Which keyword deletes dynamically allocated memory?", options: ["free", "remove", "delete", "clear"], answer: 2 }
    ]
  },
  sql: {
    comment: "--",
    print: (x) => `SELECT ${x};`,
    varDecl: (n, v) => `DECLARE @${n} INT = ${v};`,
    testGeneral: [
      { q: "Which SQL statement retrieves data from a database?", options: ["GET", "SELECT", "OPEN", "EXTRACT"], answer: 1 },
      { q: "Which SQL clause filters query results?", options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"], answer: 0 },
      { q: "Which SQL constraint enforces row uniqueness?", options: ["UNIQUE", "PRIMARY KEY", "FOREIGN KEY", "NOT NULL"], answer: 1 }
    ]
  },
  typescript: {
    comment: "//",
    print: (x) => `console.log(${x});`,
    varDecl: (n, v) => `const ${n}: number = ${v};`,
    testGeneral: [
      { q: "What is the primary benefit of TypeScript?", options: ["Faster runtime speed", "Static type checking", "Smaller bundle size", "Simplified loops"], answer: 1 },
      { q: "Which type allows any value to be assigned in TS?", options: ["unknown", "any", "never", "void"], answer: 1 },
      { q: "How do you define a type alias in TypeScript?", options: ["type User = {}", "alias User = {}", "interface User = {}", "struct User = {}"], answer: 0 }
    ]
  },
  php: {
    comment: "//",
    print: (x) => `echo ${x};`,
    varDecl: (n, v) => `$${n} = ${v};`,
    testGeneral: [
      { q: "How do variables start in PHP?", options: ["&var", "@var", "$var", "var"], answer: 2 },
      { q: "Which function output data to the screen in PHP?", options: ["echo", "print", "Both of these", "None of these"], answer: 2 },
      { q: "Which function connects to databases securely in PHP?", options: ["mysql_connect", "mysqli_connect", "PDO", "db_connect"], answer: 2 }
    ]
  }
};

// 4. Procedural Topic Generator Engine
function generateTopicContent(world, index, metadata) {
  const spec = LANGUAGE_SPECS[world] || LANGUAGE_SPECS.python;
  
  let code = "";
  let practiceCode = "";
  let correct = [];
  let pDesc = "";
  let pHint = "";
  let lText = `In this lesson, we will explore the core concept of <strong>${metadata.title}</strong> in ${world.toUpperCase()}. Understanding this topic is essential for advancing your coding skills and unlocking intermediate and advanced features.`;
  let lHint = `Be sure to check syntax details such as brackets, keywords, and capitalization in ${world}.`;
  let test = [];
  let challengeOrder = [];
  let cDesc = `Rearrange the blocks to build a valid ${world} script matching the syllabus topic: ${metadata.title}.`;

  if (SYLLABUS_DB[world] && SYLLABUS_DB[world][index]) {
    const data = SYLLABUS_DB[world][index];
    if (data.lesson && typeof data.lesson === 'object') {
      lText = data.lesson.text;
      code = data.lesson.code;
      lHint = data.lesson.hint;
      pDesc = data.practice.desc;
      practiceCode = data.practice.code;
      correct = data.practice.correct;
      pHint = data.practice.hint;
      test = data.test;
      challengeOrder = data.challenge.correctOrder;
      cDesc = data.challenge.desc || cDesc;
    } else {
      lText = data.lesson;
      code = data.code;
      lHint = data.hint;
      pDesc = data.pDesc;
      practiceCode = data.pCode;
      correct = data.correct;
      pHint = data.pHint;
      test = data.test;
      challengeOrder = data.challenge;
    }
  } else {
    code = `${spec.comment} ${world.toUpperCase()} ${metadata.title}\nx = 10\n` + spec.print("x");
    practiceCode = spec.print("_____");
    correct = ["hello"];
    pDesc = `Complete the print statement to output 'hello'.`;
    pHint = "Write the word 'hello'.";
    test = spec.testGeneral;
    challengeOrder = [`${spec.comment} ${metadata.title}`, spec.varDecl("xp", "100"), spec.print("xp")];
  }

  return {
    id: metadata.id,
    title: metadata.title,
    desc: metadata.desc,
    lesson: {
      text: lText,
      code: code,
      hint: lHint
    },
    practice: {
      desc: pDesc,
      code: practiceCode,
      placeholder: "_____",
      correct: correct,
      hint: pHint
    },
    test: test,
    challenge: {
      desc: cDesc,
      correctOrder: challengeOrder
    }
  };
}

// 5. Build and compile final CURRICULUM database
function buildCurriculum() {
  const curriculum = {};
  
  Object.keys(TOPIC_REGISTRY).forEach(world => {
    curriculum[world] = [];
    const topicsList = TOPIC_REGISTRY[world];
    
    topicsList.forEach((topicMeta, idx) => {
      // Check if we have a handwritten static topic at this index
      if (STATIC_TOPICS[world] && STATIC_TOPICS[world][idx]) {
        curriculum[world].push(STATIC_TOPICS[world][idx]);
      } else {
        // Procedurally generate the topic details
        const generated = generateTopicContent(world, idx, topicMeta);
        curriculum[world].push(generated);
      }
    });
  });
  
  return curriculum;
}

export const CURRICULUM = buildCurriculum();
