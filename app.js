/* PAADASALAI CORE ENGINE
   Shared authentication, 8-course multi-module curriculum, progress tracking & certification store
*/
(function () {
  const KEYS = {
    USERS: "paadasalai_users_v2",
    SESSION: "paadasalai_session_v2",
    PROGRESS: "paadasalai_progress_v2",
    CERTS: "paadasalai_certs_v2"
  };

  const CERT_THRESHOLD = 80; // 80% completion required for certification

  const COURSES = {
    python: {
      id: "python",
      code: "PY",
      title: "Python Programming",
      shortTitle: "Python",
      category: "Programming",
      level: "Beginner",
      fee: 499,
      cardTheme: "card-sage",
      desc: "Master Python syntax, data structures, control flow, functions, and real-world file handling.",
      modules: [
        {
          id: "py-1",
          title: "Syntax, Variables & I/O",
          duration: "15 min",
          summary: "Python uses clean indentation instead of braces and infers variable types dynamically at runtime.",
          points: [
            "Variables are created immediately on assignment (name = 'Paadasalai').",
            "Use f-strings (f'Hello {name}') for readable string formatting.",
            "Built-in input() reads user text; print() displays formatted output."
          ],
          code: `student = "Aashid"\nscore = 94\nprint(f"{student} scored {score}% in Python!")`,
          output: `Aashid scored 94% in Python!`,
          quiz: { prompt: "Fill in the built-in Python function used to output text:", before: "", after: '("Hello Paadasalai")', answer: "print", hint: "5-letter built-in function: print" }
        },
        {
          id: "py-2",
          title: "Conditionals & Loops",
          duration: "20 min",
          summary: "Control program flow with if/elif/else branching and iterate cleanly using for and while loops.",
          points: [
            "Indentation (4 spaces) defines the body of every conditional and loop.",
            "range(start, stop) generates integer sequences cleanly.",
            "Use break to exit early and continue to skip to the next iteration."
          ],
          code: `marks = [88, 95, 72]\nfor m in marks:\n    grade = "A+" if m >= 90 else "A" if m >= 80 else "B"\n    print(m, "->", grade)`,
          output: `88 -> A\n95 -> A+\n72 -> B`,
          quiz: { prompt: "Fill in Python's 'else if' keyword:", before: "if x > 90:\n    pass\n", after: " x > 80:\n    pass", answer: "elif", hint: "Shortened form of else if: elif" }
        },
        {
          id: "py-3",
          title: "Lists, Tuples & Dictionaries",
          duration: "25 min",
          summary: "Store ordered collections in lists, immutable records in tuples, and fast key-value lookups in dictionaries.",
          points: [
            "Lists use [ ] and support .append(), slicing, and comprehensions.",
            "Dictionaries use {key: value} for O(1) average lookup speed.",
            "Tuples use ( ) for fixed data that should not be modified."
          ],
          code: `skills = ["HTML", "CSS"]\nskills.append("Python")\nprofile = {"name": "Meena", "skills": skills}\nprint(profile["name"], "->", len(profile["skills"]), "skills")`,
          output: `Meena -> 3 skills`,
          quiz: { prompt: "Fill in the list method that adds an element to the end:", before: 'items = [1, 2]\nitems.', after: '(3)', answer: "append", hint: "Use .append()" }
        },
        {
          id: "py-4",
          title: "Functions & Modules",
          duration: "20 min",
          summary: "Break complex programs into reusable functions with parameters, default arguments, and return values.",
          points: [
            "Define functions with the def keyword.",
            "Return values back to callers using return.",
            "Import standard library modules like math, json, and datetime."
          ],
          code: `def cert_ready(done, total):\n    pct = (done / total) * 100\n    return pct >= 80\n\nprint("Eligible:", cert_ready(4, 5))`,
          output: `Eligible: True`,
          quiz: { prompt: "Fill in the keyword used to define a Python function:", before: "", after: " greet(user):\n    return user", answer: "def", hint: "3-letter keyword: def" }
        },
        {
          id: "py-5",
          title: "File Handling & Exceptions",
          duration: "25 min",
          summary: "Read and write files safely using context managers (with open) and handle runtime errors with try/except.",
          points: [
            "with open('data.txt', 'r') automatically closes the file handle.",
            "try / except prevents unexpected crashes on missing files or bad input.",
            "Use the json module to save and load structured dictionaries."
          ],
          code: `try:\n    value = int("95")\n    print("Parsed score:", value)\nexcept ValueError:\n    print("Invalid number format")`,
          output: `Parsed score: 95`,
          quiz: { prompt: "Fill in the keyword that catches an error after a try block:", before: "try:\n    x = 1 / 0\n", after: " ZeroDivisionError:\n    print('Error')", answer: "except", hint: "Python uses except (not catch)." }
        }
      ]
    },

    js: {
      id: "js",
      code: "JS",
      title: "JavaScript ES6+",
      shortTitle: "JavaScript",
      category: "Programming",
      level: "Beginner",
      fee: 499,
      cardTheme: "card-sky",
      desc: "Build interactive browser applications with ES6 syntax, arrays, DOM events, storage, and async APIs.",
      modules: [
        {
          id: "js-1",
          title: "Variables, Types & Template Literals",
          duration: "15 min",
          summary: "Modern JavaScript uses block-scoped const and let declarations along with backtick template strings.",
          points: [
            "Default to const; switch to let only when reassignment is needed.",
            "Template literals (`Hi ${name}`) replace messy string concatenation.",
            "Always prefer strict equality (===) over loose equality (==)."
          ],
          code: `const platform = "Paadasalai";\nlet completed = 3;\ncompleted += 1;\nconsole.log(\`\${platform}: \${completed} modules done\`);`,
          output: `Paadasalai: 4 modules done`,
          sandboxHtml: `<!DOCTYPE html><html><body style="font-family:sans-serif;padding:20px;"><h2 id="out">Click to run JS</h2><button onclick="document.getElementById('out').textContent='Paadasalai ES6 Active!'" style="padding:10px 16px;background:#176b55;color:#fff;border:0;border-radius:8px;cursor:pointer;">Run Script</button></body></html>`,
          quiz: { prompt: "Fill in the keyword for a block-scoped constant:", before: "", after: ' site = "Paadasalai";', answer: "const", hint: "Use const." }
        },
        {
          id: "js-2",
          title: "Functions & Arrow Syntax",
          duration: "20 min",
          summary: "Arrow functions offer clean, concise syntax for callbacks, event handlers, and array transformations.",
          points: [
            "Single-expression arrow functions return automatically without braces.",
            "Default parameters handle missing arguments cleanly.",
            "Functions are first-class values and can be passed as arguments."
          ],
          code: `const calcPct = (done, total) => Math.round((done / total) * 100);\nconsole.log("Progress:", calcPct(4, 5) + "%");`,
          output: `Progress: 80%`,
          quiz: { prompt: "Fill in the ES6 arrow function operator:", before: "const square = n ", after: " n * n;", answer: "=>", hint: "Equals followed by greater-than: =>" }
        },
        {
          id: "js-3",
          title: "Arrays, Objects & Higher-Order Methods",
          duration: "25 min",
          summary: "Transform and filter datasets cleanly with .map(), .filter(), .reduce(), and destructuring.",
          points: [
            ".filter() keeps only elements matching a boolean test.",
            ".map() transforms every item into a new array of equal length.",
            "Object destructuring ({ name, role } = user) keeps code concise."
          ],
          code: `const scores = [65, 82, 91, 78];\nconst high = scores.filter(s => s >= 80);\nconsole.log("Top scores:", high);`,
          output: `Top scores: [82, 91]`,
          quiz: { prompt: "Fill in the array method that returns items matching a condition:", before: "const passed = marks.", after: "(m => m >= 50);", answer: "filter", hint: "Use .filter()" }
        },
        {
          id: "js-4",
          title: "DOM Selection & Event Listeners",
          duration: "25 min",
          summary: "Select HTML elements with querySelector and react to clicks, typing, and form submissions in real time.",
          points: [
            "document.querySelector('#id') finds the first matching element.",
            "addEventListener('click', fn) separates JS behavior from HTML.",
            "element.classList.toggle('active') updates styles smoothly."
          ],
          code: `const btn = document.querySelector("#enroll");\nbtn.addEventListener("click", () => {\n  btn.textContent = "Enrolled ✓";\n});`,
          output: `Button text updates to "Enrolled ✓" on click`,
          sandboxHtml: `<!DOCTYPE html><html><body style="font-family:sans-serif;padding:20px;"><button id="enroll" style="padding:10px 18px;background:#176b55;color:#fff;border:0;border-radius:8px;cursor:pointer;">Enroll Now</button><script>const btn=document.querySelector('#enroll');btn.addEventListener('click',()=>{btn.textContent='Enrolled ✓';btn.style.background='#0b4939';});<\/script></body></html>`,
          quiz: { prompt: "Fill in the DOM method to listen for click events:", before: "btn.", after: '("click", onClick);', answer: "addEventListener", hint: "Standard method: addEventListener" }
        },
        {
          id: "js-5",
          title: "LocalStorage & Async Fetch API",
          duration: "25 min",
          summary: "Persist user state in the browser with localStorage and fetch remote JSON data using async/await.",
          points: [
            "Use JSON.stringify() before saving objects to localStorage.",
            "async/await makes asynchronous network code read sequentially.",
            "Always wrap fetch() inside try/catch for network resilience."
          ],
          code: `async function getProfile(url) {\n  const res = await fetch(url);\n  return await res.json();\n}`,
          output: `Resolves parsed JSON profile object`,
          quiz: { prompt: "Fill in the keyword used inside async functions to pause for a Promise:", before: "const data = ", after: " res.json();", answer: "await", hint: "5-letter keyword: await" }
        }
      ]
    },

    "html-css": {
      id: "html-css",
      code: "WEB",
      title: "HTML5 & CSS3 Mastery",
      shortTitle: "HTML & CSS",
      category: "Core Web",
      level: "Beginner",
      fee: 399,
      cardTheme: "card-mint",
      desc: "Build semantic, accessible webpages and style responsive layouts with Flexbox, Grid, and CSS variables.",
      hasStandaloneLessons: true,
      modules: [
        {
          id: "web-1",
          title: "HTML5 Boilerplate & Semantic Structure",
          duration: "15 min",
          summary: "Structure webpages with semantic landmarks (<header>, <main>, <section>, <article>, <footer>) for accessibility and SEO.",
          points: [
            "<!DOCTYPE html> ensures modern standards-mode rendering.",
            "Include <meta name='viewport' content='width=device-width, initial-scale=1'> for mobile.",
            "Use one <h1> per page and logical heading nesting (h2 -> h3)."
          ],
          code: `<!doctype html>\n<html lang="en">\n<body>\n  <header><h1>Paadasalai</h1></header>\n  <main><p>Semantic HTML5 page.</p></main>\n</body>\n</html>`,
          output: `Renders semantic header and main content region`,
          sandboxHtml: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><header><h1 style="color:#176b55;">Paadasalai</h1></header><main><p>Semantic HTML5 structure ready!</p></main></body></html>`,
          quiz: { prompt: "Fill in the tag that holds all visible webpage content:", before: "<html><head></head><", after: "><h1>Hello</h1></body></html>", answer: "body", hint: "Use the <body> tag." }
        },
        {
          id: "web-2",
          title: "Links, Images, Tables & Forms",
          duration: "25 min",
          summary: "Connect pages with hyperlinks, embed accessible media, display tabular records, and collect validated user input.",
          points: [
            "Always add descriptive alt text on <img> elements.",
            "Pair <label for='id'> with matching <input id='id'>.",
            "Use target='_blank' rel='noopener' for external tabs."
          ],
          code: `<a href="lessons/03-links-images.html">Module 03</a>\n<img src="https://placehold.co/300x100" alt="Course preview">`,
          output: `Clickable link and accessible placeholder image`,
          quiz: { prompt: "Fill in the attribute for accessible fallback image text:", before: '<img src="hero.png" ', after: '="Platform banner">', answer: "alt", hint: "3-letter attribute: alt" }
        },
        {
          id: "web-3",
          title: "CSS Selectors, Cascade & Box Model",
          duration: "20 min",
          summary: "Control spacing and sizing accurately using content, padding, border, margin, and box-sizing: border-box.",
          points: [
            "box-sizing: border-box keeps padding inside declared element widths.",
            "Prefer reusable class selectors (.card) over ID selectors.",
            "CSS custom properties (--accent) centralize theme colors."
          ],
          code: `.card {\n  box-sizing: border-box;\n  padding: 20px;\n  border: 2px solid #176b55;\n  border-radius: 10px;\n}`,
          output: `Clean bordered card with 20px inner spacing`,
          quiz: { prompt: "Fill in the property that adds space INSIDE an element's border:", before: ".box { ", after: ": 16px; border: 1px solid #ccc; }", answer: "padding", hint: "Margin is outside; padding is inside." }
        },
        {
          id: "web-4",
          title: "Flexbox 1D Layouts",
          duration: "20 min",
          summary: "Align navigation bars, toolbars, and flexible card rows effortlessly along a single axis with Flexbox.",
          points: [
            "justify-content aligns items along the main axis.",
            "align-items aligns items along the cross axis.",
            "gap adds consistent spacing without margin hacks."
          ],
          code: `.row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}`,
          output: `Evenly spaced horizontal flex row`,
          sandboxHtml: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><div style="display:flex;gap:12px;"><div style="flex:1;padding:16px;background:#176b55;color:#fff;border-radius:8px;text-align:center;">Flex 1</div><div style="flex:1;padding:16px;background:#176b55;color:#fff;border-radius:8px;text-align:center;">Flex 2</div><div style="flex:1;padding:16px;background:#176b55;color:#fff;border-radius:8px;text-align:center;">Flex 3</div></div></body></html>`,
          quiz: { prompt: "Fill in the CSS property used to activate Flexbox:", before: ".nav { ", after: ": flex; gap: 1rem; }", answer: "display", hint: "Use display: flex." }
        },
        {
          id: "web-5",
          title: "CSS Grid & Responsive Media Queries",
          duration: "25 min",
          summary: "Design two-dimensional grids and adapt layouts smoothly across desktop, tablet, and mobile viewports.",
          points: [
            "grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)) auto-wraps cards.",
            "Use @media (max-width: 768px) to refine layouts on smaller screens.",
            "Use clamp() for fluid typography that scales smoothly."
          ],
          code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}`,
          output: `Responsive multi-column CSS grid`,
          quiz: { prompt: "Fill in the CSS display value for two-dimensional row/column layouts:", before: ".gallery { display: ", after: "; gap: 16px; }", answer: "grid", hint: "Use display: grid." }
        }
      ]
    },

    sql: {
      id: "sql",
      code: "SQL",
      title: "SQL & Relational Databases",
      shortTitle: "SQL",
      category: "Databases",
      level: "Beginner",
      fee: 499,
      cardTheme: "card-peach",
      desc: "Write fast SQL queries, design normalized tables, aggregate metrics, and join multi-table records.",
      modules: [
        {
          id: "sql-1",
          title: "SELECT, WHERE & ORDER BY",
          duration: "15 min",
          summary: "Retrieve specific columns from relational tables, filter records with conditions, and sort query results.",
          points: [
            "SELECT specifies target columns; avoid SELECT * in production queries.",
            "WHERE filters rows using =, >, <, IN, BETWEEN, and LIKE.",
            "ORDER BY col DESC sorts from highest to lowest."
          ],
          code: `SELECT student_name, mark\nFROM exam_results\nWHERE mark >= 85\nORDER BY mark DESC;`,
          output: `Meena | 95\nArun  | 88`,
          quiz: { prompt: "Fill in the SQL clause that filters rows by condition:", before: "SELECT name FROM users ", after: " active = 1;", answer: "WHERE", hint: "5-letter clause: WHERE" }
        },
        {
          id: "sql-2",
          title: "Aggregates & GROUP BY",
          duration: "20 min",
          summary: "Summarize datasets into counts, totals, and averages grouped by category.",
          points: [
            "COUNT(*), SUM(), AVG(), MIN(), and MAX() aggregate numeric columns.",
            "GROUP BY collapses rows sharing a category value.",
            "HAVING filters grouped results after aggregation."
          ],
          code: `SELECT course, COUNT(*) AS learners, AVG(score) AS avg_score\nFROM enrollments\nGROUP BY course\nHAVING AVG(score) >= 80;`,
          output: `Python | 120 | 87.5\nSQL    |  95 | 84.0`,
          quiz: { prompt: "Fill in the SQL function that computes an average:", before: "SELECT ", after: "(salary) FROM employees;", answer: "AVG", hint: "3-letter function: AVG" }
        },
        {
          id: "sql-3",
          title: "INNER, LEFT & RIGHT JOINs",
          duration: "25 min",
          summary: "Combine normalized tables cleanly using primary and foreign key relationships.",
          points: [
            "INNER JOIN keeps only rows with matching keys in both tables.",
            "LEFT JOIN keeps every row from the left table, filling NULL where unmatched.",
            "Table aliases (e.g., s, c) keep multi-table queries concise."
          ],
          code: `SELECT s.name, c.title\nFROM students s\nINNER JOIN enrollments e ON s.id = e.student_id\nINNER JOIN courses c ON e.course_id = c.id;`,
          output: `Aashid | Python Programming\nMeena  | SQL & Databases`,
          quiz: { prompt: "Fill in the keyword used to combine rows from two tables:", before: "SELECT * FROM orders LEFT ", after: " customers ON orders.cid = customers.id;", answer: "JOIN", hint: "4-letter keyword: JOIN" }
        },
        {
          id: "sql-4",
          title: "Subqueries & Window Functions",
          duration: "25 min",
          summary: "Solve analytical questions like finding top earners or per-department rankings cleanly.",
          points: [
            "Nested subqueries compare rows against computed aggregates like MAX().",
            "ROW_NUMBER() and RANK() compute rankings without collapsing rows."
          ],
          code: `SELECT name, salary\nFROM employees\nWHERE salary = (SELECT MAX(salary) FROM employees);`,
          output: `Returns employee(s) earning the maximum salary`,
          quiz: { prompt: "Fill in the aggregate function that finds the largest value:", before: "SELECT ", after: "(salary) FROM employees;", answer: "MAX", hint: "3-letter function: MAX" }
        },
        {
          id: "sql-5",
          title: "Schema Design, INSERT & UPDATE",
          duration: "20 min",
          summary: "Create tables with primary/foreign keys and modify records safely using parameterized statements.",
          points: [
            "PRIMARY KEY guarantees unique, non-null row identifiers.",
            "Always include a WHERE clause with UPDATE or DELETE."
          ],
          code: `CREATE TABLE certificates (\n  cert_id VARCHAR(32) PRIMARY KEY,\n  student_name VARCHAR(100) NOT NULL,\n  issued_on DATE\n);`,
          output: `Table 'certificates' created successfully`,
          quiz: { prompt: "Fill in the SQL command used to add a new row:", before: "", after: " INTO courses (id, title) VALUES (1, 'SQL');", answer: "INSERT", hint: "Use INSERT INTO." }
        }
      ]
    },

    "c-embedded": {
      id: "c-embedded",
      code: "EMB",
      title: "C & Embedded Systems",
      shortTitle: "C & Embedded",
      category: "Systems & Hardware",
      level: "Intermediate",
      fee: 599,
      cardTheme: "card-lavender",
      desc: "Master C pointers, bitwise register masks, microcontroller timers, interrupts, and hardware I/O.",
      modules: [
        {
          id: "c-1",
          title: "C Fundamentals & Fixed-Width Types",
          duration: "20 min",
          summary: "C compiles directly to efficient machine code with explicit control over memory size and signedness.",
          points: [
            "Use exact-width types (uint8_t, uint16_t) in embedded firmware.",
            "Execution starts in int main(void).",
            "Header files (.h) separate function declarations from implementation."
          ],
          code: `#include <stdio.h>\nint main(void) {\n    unsigned int mv = 3300;\n    printf("Rail: %u mV\\n", mv);\n    return 0;\n}`,
          output: `Rail: 3300 mV`,
          quiz: { prompt: "Fill in the printf format specifier for a signed decimal integer:", before: 'printf("Val: ', after: '\\n", x);', answer: "%d", hint: "Starts with % followed by d." }
        },
        {
          id: "c-2",
          title: "Pointers & Memory Addressing",
          duration: "25 min",
          summary: "Pointers hold memory addresses, enabling zero-copy array access and direct memory-mapped register control.",
          points: [
            "& retrieves a variable's memory address.",
            "* dereferences a pointer to read or write the target value.",
            "Always initialize pointers and check for NULL before dereferencing."
          ],
          code: `int adc_raw = 512;\nint *ptr = &adc_raw;\n*ptr = 1023;\nprintf("ADC: %d\\n", adc_raw);`,
          output: `ADC: 1023`,
          quiz: { prompt: "Fill in the address-of operator in C:", before: "int x = 5; int *p = ", after: "x;", answer: "&", hint: "Ampersand (&)." }
        },
        {
          id: "c-3",
          title: "Bitwise Operations & Register Masks",
          duration: "25 min",
          summary: "Configure individual GPIO pins and peripheral control bits cleanly without disturbing neighboring bits.",
          points: [
            "Set bit n: REG |= (1 << n).",
            "Clear bit n: REG &= ~(1 << n).",
            "Toggle bit n: REG ^= (1 << n)."
          ],
          code: `unsigned char P1 = 0x00;\nP1 |= (1 << 2);   // Set P1.2 HIGH\nP1 ^= (1 << 2);   // Toggle P1.2`,
          output: `P1 transitions 0x00 -> 0x04 -> 0x00`,
          quiz: { prompt: "Fill in the bitwise operator that SETS a bit to 1:", before: "PORTB ", after: " (1 << 4);", answer: "|=", hint: "Bitwise OR assignment: |=" }
        },
        {
          id: "c-4",
          title: "Hardware Timers & Baud Rate Setup",
          duration: "25 min",
          summary: "Generate deterministic delays, PWM signals, and serial UART timing using hardware timer registers.",
          points: [
            "Hardware timers offload counting from the CPU core.",
            "Auto-reload modes (e.g., 8051 Timer 1 Mode 2) give accurate UART baud rates."
          ],
          code: `// 8051 Timer 1 Mode 2 for 9600 baud @ 11.0592 MHz\nTMOD = 0x20;\nTH1  = 0xFD;\nTR1  = 1;`,
          output: `UART configured at 9600 bps`,
          quiz: { prompt: "Fill in the hex reload value for 9600 baud at 11.0592 MHz (TH1 = 0x??):", before: "TH1 = ", after: ";", answer: "0xFD", hint: "256 - 3 = 253 = 0xFD" }
        },
        {
          id: "c-5",
          title: "Interrupts & Volatile Qualifiers",
          duration: "20 min",
          summary: "Respond instantly to external pins or timer overflows using Interrupt Service Routines (ISRs).",
          points: [
            "Declare ISR-shared flags volatile so the compiler never caches stale values.",
            "Keep ISRs minimal: set a flag and process heavy logic in main()."
          ],
          code: `volatile unsigned char tick_flag = 0;\n\nvoid Timer0_ISR(void) {\n    tick_flag = 1;\n}`,
          output: `Main loop reliably sees tick_flag updates`,
          quiz: { prompt: "Fill in the C qualifier required on variables modified inside an ISR:", before: "", after: " unsigned char ready = 0;", answer: "volatile", hint: "8-letter keyword: volatile" }
        }
      ]
    },

    react: {
      id: "react",
      code: "RCT",
      title: "React Frontend Architecture",
      shortTitle: "React",
      category: "Frontend",
      level: "Intermediate",
      fee: 599,
      cardTheme: "card-sand",
      desc: "Build modern component-based UIs using JSX, props, hooks (useState, useEffect), and state architecture.",
      modules: [
        {
          id: "rc-1",
          title: "JSX & Functional Components",
          duration: "15 min",
          summary: "React decomposes interfaces into small, composable JavaScript functions returning JSX.",
          points: [
            "Component names start with a capital letter.",
            "Use className instead of class in JSX markup.",
            "Embed dynamic JS expressions inside curly braces { }."
          ],
          code: `function Welcome({ user }) {\n  return <h2 className="title">Welcome, {user}!</h2>;\n}`,
          output: `Renders <h2>Welcome, Aashid!</h2>`,
          quiz: { prompt: "Fill in the JSX attribute used for CSS classes:", before: '<div ', after: '="card">Item</div>', answer: "className", hint: "CamelCase version: className" }
        },
        {
          id: "rc-2",
          title: "Props & Dynamic List Rendering",
          duration: "20 min",
          summary: "Pass data top-down via props and render collections cleanly using .map() with stable keys.",
          points: [
            "Props are read-only inputs to a component.",
            "Every mapped child needs a unique key prop for efficient diffing."
          ],
          code: `function TrackList({ tracks }) {\n  return tracks.map(t => <li key={t.id}>{t.title}</li>);\n}`,
          output: `Renders keyed list of course tracks`,
          quiz: { prompt: "Fill in the special prop required on elements inside .map():", before: "<li ", after: "={item.id}>{item.name}</li>", answer: "key", hint: "3-letter prop: key" }
        },
        {
          id: "rc-3",
          title: "State Management with useState",
          duration: "25 min",
          summary: "Give components reactive memory using useState so the UI updates automatically on user interaction.",
          points: [
            "const [value, setValue] = useState(initial) returns state + setter.",
            "Always update state immutably (never push directly onto state arrays)."
          ],
          code: `const [done, setDone] = useState(0);\n<button onClick={() => setDone(d => d + 1)}>Done: {done}</button>`,
          output: `Increments counter smoothly on click`,
          quiz: { prompt: "Fill in the hook used for local component state:", before: "const [open, setOpen] = ", after: "(false);", answer: "useState", hint: "Hook name: useState" }
        },
        {
          id: "rc-4",
          title: "Side Effects with useEffect",
          duration: "25 min",
          summary: "Synchronize React components with external APIs, timers, or localStorage via useEffect.",
          points: [
            "Dependency array [] runs once on mount.",
            "Return a cleanup function to clear timers or listeners on unmount."
          ],
          code: `useEffect(() => {\n  document.title = \`Completed \${done} modules\`;\n}, [done]);`,
          output: `Updates browser tab title whenever 'done' changes`,
          quiz: { prompt: "Fill in the hook used to synchronize side effects:", before: "", after: "(() => { loadData(); }, []);", answer: "useEffect", hint: "Hook name: useEffect" }
        },
        {
          id: "rc-5",
          title: "Controlled Forms & Conditional UI",
          duration: "20 min",
          summary: "Drive form inputs from React state and render loading, error, or unlocked states conditionally.",
          points: [
            "Controlled inputs bind value={state} and onChange={e => setState(e.target.value)}.",
            "Use ternary (ok ? <A /> : <B />) or && for clean conditional rendering."
          ],
          code: `{pct >= 80 ? <CertButton /> : <p>Complete more modules</p>}`,
          output: `Displays CertButton once progress hits 80%`,
          quiz: { prompt: "Fill in the prop that captures typing in a controlled <input>:", before: '<input value={name} ', after: '={e => setName(e.target.value)} />', answer: "onChange", hint: "CamelCase event prop: onChange" }
        }
      ]
    },

    "data-science": {
      id: "data-science",
      code: "AI",
      title: "Data Science & AI",
      shortTitle: "Data Science & AI",
      category: "AI & Data",
      level: "Intermediate",
      fee: 699,
      cardTheme: "card-cream",
      desc: "Analyze data and build predictive models with NumPy, Pandas, Matplotlib, and Scikit-Learn.",
      modules: [
        {
          id: "ai-1",
          title: "NumPy Arrays & Vectorization",
          duration: "20 min",
          summary: "Perform high-speed vectorized math across arrays and matrices without slow Python loops.",
          points: [
            "ndarray operations execute in compiled C routines.",
            "Broadcasting applies scalars or smaller arrays across shapes automatically."
          ],
          code: `import numpy as np\nvals = np.array([80, 88, 94, 98])\nprint("Mean:", np.mean(vals), "Std:", round(np.std(vals), 2))`,
          output: `Mean: 90.0 Std: 6.78`,
          quiz: { prompt: "Fill in the standard import alias for NumPy:", before: "import numpy as ", after: "", answer: "np", hint: "2 letters: np" }
        },
        {
          id: "ai-2",
          title: "Pandas DataFrames & Cleaning",
          duration: "25 min",
          summary: "Load CSV datasets, handle missing values, filter rows, and compute grouped aggregations.",
          points: [
            "pd.read_csv() imports structured tables in one line.",
            "df.fillna() handles missing data; df.groupby() summarizes categories."
          ],
          code: `import pandas as pd\ndf = pd.DataFrame({"track": ["Web", "AI", "Web"], "score": [90, 95, 86]})\nprint(df.groupby("track")["score"].mean())`,
          output: `AI: 95.0\nWeb: 88.0`,
          quiz: { prompt: "Fill in the standard import alias for Pandas:", before: "import pandas as ", after: "", answer: "pd", hint: "2 letters: pd" }
        },
        {
          id: "ai-3",
          title: "Data Visualization with Matplotlib",
          duration: "20 min",
          summary: "Build publication-ready line plots, bar charts, and multi-panel figures to communicate insights.",
          points: [
            "Use plt.subplots() for clean figure/axes control.",
            "Always include axis labels, legends, and units."
          ],
          code: `import matplotlib.pyplot as plt\nplt.plot([1, 2, 3, 4], [25, 50, 75, 100], marker="o")\nplt.ylabel("Progress (%)")\nplt.show()`,
          output: `Renders upward progress line chart`,
          quiz: { prompt: "Fill in the Matplotlib function that displays a figure:", before: "plt.plot(x, y)\nplt.", after: "()", answer: "show", hint: "4 letters: show" }
        },
        {
          id: "ai-4",
          title: "Supervised ML with Scikit-Learn",
          duration: "25 min",
          summary: "Train and evaluate classification and regression models cleanly using train/test splits.",
          points: [
            "Always separate training and test sets to measure real generalization.",
            "Standard estimator API: .fit(X_train, y_train) then .predict(X_test)."
          ],
          code: `from sklearn.ensemble import RandomForestClassifier\nclf = RandomForestClassifier(n_estimators=100, random_state=42)\nclf.fit(X_train, y_train)`,
          output: `Model fitted on training dataset`,
          quiz: { prompt: "Fill in the Scikit-Learn method used to train a model:", before: "model.", after: "(X_train, y_train)", answer: "fit", hint: "3 letters: fit" }
        },
        {
          id: "ai-5",
          title: "Model Evaluation & Metrics",
          duration: "20 min",
          summary: "Evaluate predictive performance using accuracy, precision, recall, F1-score, and RMSE.",
          points: [
            "Use F1-score instead of raw accuracy on imbalanced datasets.",
            "Use cross-validation to reduce evaluation variance."
          ],
          code: `from sklearn.metrics import accuracy_score\nacc = accuracy_score(y_test, y_pred)\nprint(f"Test Accuracy: {acc*100:.1f}%")`,
          output: `Test Accuracy: 93.4%`,
          quiz: { prompt: "Fill in the method that generates predictions on unseen data:", before: "preds = model.", after: "(X_test)", answer: "predict", hint: "7-letter method: predict" }
        }
      ]
    },

    git: {
      id: "git",
      code: "GIT",
      title: "Git & GitHub Collaboration",
      shortTitle: "Git & GitHub",
      category: "Dev Tools",
      level: "Beginner",
      fee: 299,
      cardTheme: "card-teal",
      desc: "Ship code professionally using commits, branches, pull requests, conflict resolution, and GitHub Pages.",
      modules: [
        {
          id: "git-1",
          title: "Init, Status, Stage & Commit",
          duration: "15 min",
          summary: "Record clean, atomic snapshots of your codebase history with clear commit messages.",
          points: [
            "git status inspects modified and untracked files.",
            "git add stages files; git commit saves them to history."
          ],
          code: `git status\ngit add index.html style.css\ngit commit -m "Add progress tracker and auth"`,
          output: `[main 4a8f12c] Add progress tracker and auth`,
          quiz: { prompt: "Fill in the Git command that saves staged changes to history:", before: "git ", after: ' -m "Initial commit"', answer: "commit", hint: "6 letters: commit" }
        },
        {
          id: "git-2",
          title: "Branching & Switching",
          duration: "15 min",
          summary: "Isolate features and experiments on branches so main remains deployable at all times.",
          points: [
            "git checkout -b feature/auth creates and switches in one step.",
            "Delete merged branches to keep repositories clean."
          ],
          code: `git checkout -b feature/certificate-checkout\ngit push -u origin feature/certificate-checkout`,
          output: `Switched to a new branch 'feature/certificate-checkout'`,
          quiz: { prompt: "Fill in the flag that creates a new branch with git checkout:", before: "git checkout ", after: " feature/login", answer: "-b", hint: "Dash + b: -b" }
        },
        {
          id: "git-3",
          title: "Pull Requests & Code Reviews",
          duration: "20 min",
          summary: "Collaborate safely across teams by reviewing diffs and enforcing branch protection rules.",
          points: [
            "Keep PRs small and scoped to one clear change.",
            "Pull latest main frequently to minimize drift."
          ],
          code: `git checkout main\ngit pull origin main`,
          output: `Already up to date.`,
          quiz: { prompt: "Fill in the command to fetch and merge remote changes:", before: "git ", after: " origin main", answer: "pull", hint: "Opposite of push: pull" }
        },
        {
          id: "git-4",
          title: "Resolving Merge Conflicts",
          duration: "20 min",
          summary: "Cleanly reconcile competing edits to the same file without losing teammate contributions.",
          points: [
            "Delete all <<<<<<<, =======, and >>>>>>> conflict markers.",
            "Test the merged file before committing the resolution."
          ],
          code: `git add lessons/03-links-images.html\ngit commit -m "Resolve merge conflict in Module 03"`,
          output: `Conflict resolved cleanly`,
          quiz: { prompt: "What symbols must always be removed before committing a conflict fix?", before: "Remove all conflict ", after: " (<<<<<<<, =======, >>>>>>>)", answer: "markers", hint: "7-letter word: markers" }
        },
        {
          id: "git-5",
          title: "Deploying with GitHub Pages",
          duration: "15 min",
          summary: "Publish static web applications automatically on every push to main via GitHub Actions.",
          points: [
            "Place index.html in the repository root.",
            "Verify every deployment run turns green in the Actions tab."
          ],
          code: `https://<username>.github.io/Paadasalai/`,
          output: `Live HTTPS site deployed automatically`,
          quiz: { prompt: "Fill in the root filename GitHub Pages serves by default:", before: "Root homepage file: ", after: "", answer: "index.html", hint: "Standard web entry file: index.html" }
        }
      ]
    }
  };

  /* ---------- Storage Helpers ---------- */
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Authentication ---------- */
  function getUsers() {
    return readJSON(KEYS.USERS, []);
  }

  function getCurrentUser() {
    const email = localStorage.getItem(KEYS.SESSION);
    if (!email) return null;
    return getUsers().find((u) => u.email === email) || null;
  }

  function getActiveBucketKey() {
    const user = getCurrentUser();
    return user ? user.email : "__guest__";
  }

  function mergeGuestProgress(targetEmail) {
    const allProg = readJSON(KEYS.PROGRESS, {});
    const guest = allProg["__guest__"];
    if (!guest) return;
    if (!allProg[targetEmail]) allProg[targetEmail] = {};
    Object.keys(guest).forEach((courseId) => {
      const merged = new Set([...(allProg[targetEmail][courseId] || []), ...(guest[courseId] || [])]);
      allProg[targetEmail][courseId] = [...merged];
    });
    writeJSON(KEYS.PROGRESS, allProg);
  }

  function signUp({ name, email, password, goal }) {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (!cleanName || cleanName.length < 2) return { ok: false, error: "Please enter your full name (at least 2 characters)." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: "Please enter a valid email address." };
    if (!password || password.length < 6) return { ok: false, error: "Password must be at least 6 characters long." };

    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists. Please log in instead." };
    }

    const newUser = {
      name: cleanName,
      email: cleanEmail,
      password,
      goal: goal || "Full-Stack Developer",
      joinedAt: new Date().toISOString()
    };
    users.push(newUser);
    writeJSON(KEYS.USERS, users);
    localStorage.setItem(KEYS.SESSION, cleanEmail);
    mergeGuestProgress(cleanEmail);
    return { ok: true, user: newUser };
  }

  function login({ email, password }) {
    const cleanEmail = email.trim().toLowerCase();
    const users = getUsers();
    const found = users.find((u) => u.email === cleanEmail && u.password === password);
    if (!found) {
      return { ok: false, error: "Invalid email or password. Try again or create a new account." };
    }
    localStorage.setItem(KEYS.SESSION, found.email);
    mergeGuestProgress(found.email);
    return { ok: true, user: found };
  }

  function loginDemo() {
    const demoEmail = "demo@paadasalai.edu";
    const users = getUsers();
    if (!users.some((u) => u.email === demoEmail)) {
      users.push({
        name: "Aashid Demo",
        email: demoEmail,
        password: "password123",
        goal: "Full-Stack & Embedded Engineer",
        joinedAt: new Date().toISOString()
      });
      writeJSON(KEYS.USERS, users);
      const allProg = readJSON(KEYS.PROGRESS, {});
      allProg[demoEmail] = {
        python: ["py-1", "py-2", "py-3", "py-4"], // 80% ready for cert
        js: ["js-1", "js-2"],
        "html-css": ["web-1", "web-2", "web-3", "web-4", "web-5"],
        sql: ["sql-1"]
      };
      writeJSON(KEYS.PROGRESS, allProg);
    }
    localStorage.setItem(KEYS.SESSION, demoEmail);
    return { ok: true, user: getCurrentUser() };
  }

  function logout() {
    localStorage.removeItem(KEYS.SESSION);
    window.location.href = "index.html";
  }

  /* ---------- Per-User Course Progress & Certification Eligibility ---------- */
  function getCourseProgress(courseId) {
    const course = COURSES[courseId];
    if (!course) return null;
    const allProg = readJSON(KEYS.PROGRESS, {});
    const bucket = allProg[getActiveBucketKey()] || {};
    const doneIds = new Set(bucket[courseId] || []);
    const total = course.modules.length;
    const completed = course.modules.filter((m) => doneIds.has(m.id)).length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    const requiredModules = Math.ceil((CERT_THRESHOLD / 100) * total);
    const remainingForCert = Math.max(0, requiredModules - completed);
    const eligible = pct >= CERT_THRESHOLD;

    return {
      courseId,
      doneIds,
      completed,
      total,
      pct,
      thresholdPct: CERT_THRESHOLD,
      requiredModules,
      remainingForCert,
      eligible
    };
  }

  function setModuleDone(courseId, moduleId, isDone) {
    const allProg = readJSON(KEYS.PROGRESS, {});
    const key = getActiveBucketKey();
    if (!allProg[key]) allProg[key] = {};
    const set = new Set(allProg[key][courseId] || []);
    if (isDone) set.add(moduleId);
    else set.delete(moduleId);
    allProg[key][courseId] = [...set];
    writeJSON(KEYS.PROGRESS, allProg);
    return getCourseProgress(courseId);
  }

  function toggleModuleDone(courseId, moduleId) {
    const prog = getCourseProgress(courseId);
    return setModuleDone(courseId, moduleId, !prog.doneIds.has(moduleId));
  }

  function getOverallStats() {
    const ids = Object.keys(COURSES);
    let totalModules = 0;
    let totalCompleted = 0;
    let eligibleCourses = 0;
    ids.forEach((id) => {
      const p = getCourseProgress(id);
      totalModules += p.total;
      totalCompleted += p.completed;
      if (p.eligible) eligibleCourses++;
    });
    return {
      totalCourses: ids.length,
      totalModules,
      totalCompleted,
      overallPct: totalModules ? Math.round((totalCompleted / totalModules) * 100) : 0,
      eligibleCourses,
      issuedCerts: getUserCertificates().length
    };
  }

  /* ---------- Certificates Store ---------- */
  function getUserCertificates() {
    const allCerts = readJSON(KEYS.CERTS, {});
    return allCerts[getActiveBucketKey()] || [];
  }

  function getCertificateForCourse(courseId) {
    return getUserCertificates().find((c) => c.courseId === courseId) || null;
  }

  function issueCertificate({ courseId, fullName, email, institution, paymentMethod, amountPaid }) {
    const course = COURSES[courseId];
    const prog = getCourseProgress(courseId);
    const allCerts = readJSON(KEYS.CERTS, {});
    const key = getActiveBucketKey();
    if (!allCerts[key]) allCerts[key] = [];

    const existingIdx = allCerts[key].findIndex((c) => c.courseId === courseId);
    const cert = {
      credentialId: `PAADA-${new Date().getFullYear()}-${course.code}-${Math.floor(100000 + Math.random() * 900000)}`,
      courseId,
      courseTitle: course.title,
      fullName: fullName.trim(),
      email: email.trim(),
      institution: (institution || "Paadasalai Academy").trim(),
      completionPct: prog.pct,
      modulesCompleted: `${prog.completed}/${prog.total}`,
      paymentMethod,
      amountPaid,
      issuedDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    };

    if (existingIdx >= 0) allCerts[key][existingIdx] = cert;
    else allCerts[key].push(cert);

    writeJSON(KEYS.CERTS, allCerts);
    return cert;
  }

  /* ---------- Shared Header Auth Widget ---------- */
  function renderAuthControls(containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const user = getCurrentUser();
    if (!user) {
      el.innerHTML = `
        <a href="certificate.html" class="w3-pill-btn w3-btn-light">Certificates</a>
        <a href="auth.html?mode=login" class="w3-pill-btn w3-btn-light">Log In</a>
        <a href="auth.html?mode=signup" class="w3-pill-btn w3-btn-green">Sign Up Free</a>
      `;
    } else {
      const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
      el.innerHTML = `
        <a href="certificate.html" class="w3-pill-btn w3-btn-gold">Certificates</a>
        <div class="user-chip" title="${escapeHtml(user.email)}">
          <span class="user-avatar">${escapeHtml(initials)}</span>
          <span class="user-name">${escapeHtml(user.name.split(" ")[0])}</span>
        </div>
        <button type="button" class="w3-pill-btn w3-btn-light" id="paada-logout-btn">Log Out</button>
      `;
      document.getElementById("paada-logout-btn").addEventListener("click", logout);
    }
  }

  window.Paadasalai = {
    COURSES,
    CERT_THRESHOLD,
    escapeHtml,
    getCurrentUser,
    signUp,
    login,
    loginDemo,
    logout,
    getCourseProgress,
    setModuleDone,
    toggleModuleDone,
    getOverallStats,
    getUserCertificates,
    getCertificateForCourse,
    issueCertificate,
    renderAuthControls
  };
})();
