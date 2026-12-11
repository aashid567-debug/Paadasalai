/* PAADASALAI CORE ENGINE v3
   12 Courses (60 Modules + 12 Final Exams) | 0-100% Progress Track (80% Cert)
   Auth, Certificates, Support/Roadmap Store & Universal Accessibility/Dyslexia Engine
*/
(function () {
  const KEYS = {
    USERS: "paadasalai_users_v3",
    SESSION: "paadasalai_session_v3",
    PROGRESS: "paadasalai_progress_v3",
    EXAMS: "paadasalai_exams_v3",
    CERTS: "paadasalai_certs_v3",
    A11Y: "paadasalai_a11y_v3",
    SUPPORT: "paadasalai_support_v3",
    VOTES: "paadasalai_votes_v3"
  };

  const CERT_THRESHOLD = 80; // 80% unlocks certification; 100% = all 5 modules (80%) + Final Exam (20%)

  /* ---------- Crisp Accessible SVG Cover Art Generator (Never Breaks / Works Offline) ---------- */
  const ART_CONFIG = {
    python:       { c1: "#176b55", c2: "#0e3b2f", accent: "#f5d16c", badge: "PY",  icon: "🐍", sub: "Scripts • Automation • Logic" },
    js:           { c1: "#0369a1", c2: "#0c4a6e", accent: "#fde047", badge: "JS",  icon: "⚡", sub: "ES6+ • DOM • Async APIs" },
    java:         { c1: "#b45309", c2: "#78350f", accent: "#fed7aa", badge: "JAV", icon: "☕", sub: "OOP • Streams • Threads" },
    "cpp-dsa":    { c1: "#4338ca", c2: "#312e81", accent: "#a5b4fc", badge: "C++", icon: "🧩", sub: "STL • Trees • Algorithms" },
    "html-css":   { c1: "#0f766e", c2: "#134e4a", accent: "#99f6e4", badge: "WEB", icon: "🎨", sub: "HTML5 • Flexbox • Grid" },
    react:        { c1: "#0284c7", c2: "#1e3a8a", accent: "#7dd3fc", badge: "RCT", icon: "⚛️", sub: "JSX • Hooks • Components" },
    sql:          { c1: "#c2410c", c2: "#7c2d12", accent: "#fdba74", badge: "SQL", icon: "🗄️", sub: "Queries • Joins • Schemas" },
    "data-science":{ c1: "#6d28d9", c2: "#4c1d95", accent: "#ddd6fe", badge: "AI",  icon: "📊", sub: "NumPy • Pandas • ML" },
    "c-embedded": { c1: "#334155", c2: "#0f172a", accent: "#38bdf8", badge: "EMB", icon: "🔌", sub: "Pointers • Timers • ISRs" },
    iot:          { c1: "#047857", c2: "#064e3b", accent: "#6ee7b7", badge: "IoT", icon: "📡", sub: "ESP32 • MQTT • Smart Grids" },
    "cloud-sec":  { c1: "#1d4ed8", c2: "#1e3a5f", accent: "#93c5fd", badge: "CLD", icon: "🛡️", sub: "Cloud • OWASP • DevOps" },
    git:          { c1: "#be123c", c2: "#881337", accent: "#fda4af", badge: "GIT", icon: "🌿", sub: "Branches • PRs • Pages" }
  };

  function getCourseThumbUrl(courseId, title) {
    const a = ART_CONFIG[courseId] || ART_CONFIG.python;
    const safeTitle = (title || courseId).replace(/&/g, "&amp;");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 300" role="img" aria-label="${safeTitle} course illustration">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${a.c1}"/>
          <stop offset="100%" stop-color="${a.c2}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="300" fill="url(#g)"/>
      <circle cx="545" cy="55" r="110" fill="#ffffff" fill-opacity="0.08"/>
      <circle cx="585" cy="245" r="85" fill="${a.accent}" fill-opacity="0.16"/>
      <rect x="34" y="34" width="78" height="34" rx="17" fill="${a.accent}"/>
      <text x="73" y="57" text-anchor="middle" font-family="system-ui,sans-serif" font-size="16" font-weight="900" fill="#102d27">${a.badge}</text>
      <rect x="440" y="76" width="164" height="148" rx="24" fill="#ffffff" fill-opacity="0.12" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2"/>
      <text x="522" y="168" text-anchor="middle" font-size="72">${a.icon}</text>
      <text x="36" y="152" font-family="system-ui,sans-serif" font-size="34" font-weight="900" fill="#ffffff">${safeTitle}</text>
      <text x="36" y="190" font-family="system-ui,sans-serif" font-size="18" font-weight="600" fill="${a.accent}">${a.sub.replace(/&/g, "&amp;")}</text>
      <rect x="36" y="226" width="140" height="8" rx="4" fill="#ffffff" fill-opacity="0.25"/>
      <rect x="36" y="226" width="96" height="8" rx="4" fill="${a.accent}"/>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  /* Helper to expand concise module specs into rich Video, Transcript, Study Materials & Quiz objects */
  function buildModule(courseTitle, idx, m) {
    const num = idx + 1;
    const transcript = [
      { time: "00:00", text: `Welcome to Module ${num} of ${courseTitle}: ${m.title}. ${m.summary}` },
      { time: "00:35", text: `Key concept one: ${m.points[0]}` },
      { time: "01:15", text: `Key concept two: ${m.points[1] || m.points[0]}` },
      { time: "01:55", text: `Let's examine the code implementation carefully. Notice how it produces: ${m.output.replace(/\n/g, " | ")}.` },
      { time: "02:30", text: `Before moving on, review the downloadable study notes and verify your understanding with the Module ${num} quiz.` }
    ];
    const studyNotes = m.studyNotes || [
      `Core Principle: ${m.summary}`,
      ...m.points.map((p, i) => `Rule ${i + 1}: ${p}`),
      `Practice Tip: Modify the values in the code block, predict the output first, then verify.`
    ];
    return { ...m, transcript, studyNotes };
  }

  function makeCourse(cfg) {
    return {
      ...cfg,
      thumb: getCourseThumbUrl(cfg.id, cfg.shortTitle),
      modules: cfg.modules.map((m, i) => buildModule(cfg.title, i, m))
    };
  }

  /* ---------- All 12 Complete Courses (5 Modules + 4-Question Final Exam Each) ---------- */
  const COURSES = {
    python: makeCourse({
      id: "python", code: "PY", title: "Python Programming", shortTitle: "Python",
      category: "Programming", level: "Beginner", fee: 499, cardTheme: "card-sage",
      desc: "Master Python syntax, control flow, data structures, functions, and file handling.",
      modules: [
        { id: "py-1", title: "Syntax, Variables & I/O", duration: "12 min", summary: "Python uses clean indentation and dynamic typing for fast, readable programs.", points: ["Assign variables directly without declaring types.", "Use f-strings (f'Hello {name}') for formatted text.", "Use print() for output and input() for user text."], code: `student = "Aashid"\nscore = 94\nprint(f"{student} scored {score}% in Python!")`, output: `Aashid scored 94% in Python!`, quiz: { prompt: "Fill in the built-in Python function used to display output:", before: "", after: '("Hello Paadasalai")', answer: "print", hint: "5-letter function: print" } },
        { id: "py-2", title: "Conditionals & Loops", duration: "16 min", summary: "Branch program logic with if/elif/else and automate repetition with for and while loops.", points: ["4-space indentation defines every block.", "range(start, stop) generates numeric sequences.", "break exits a loop; continue skips to the next step."], code: `for m in [88, 95, 72]:\n    grade = "A+" if m >= 90 else "A" if m >= 80 else "B"\n    print(m, "->", grade)`, output: `88 -> A\n95 -> A+\n72 -> B`, quiz: { prompt: "Fill in Python's 'else if' keyword:", before: "if x > 90:\n    pass\n", after: " x > 80:\n    pass", answer: "elif", hint: "4 letters: elif" } },
        { id: "py-3", title: "Lists, Tuples & Dictionaries", duration: "20 min", summary: "Organize structured data in ordered lists, immutable tuples, and key-value dictionaries.", points: ["Lists use [ ] and grow with .append().", "Dictionaries use {key: value} for instant O(1) lookups.", "Tuples use ( ) for fixed collections."], code: `skills = ["Python", "SQL"]\nskills.append("AI")\nprint({"count": len(skills), "top": skills[0]})`, output: `{'count': 3, 'top': 'Python'}`, quiz: { prompt: "Fill in the list method that adds an item to the end:", before: "skills.", after: '("IoT")', answer: "append", hint: "Use .append()" } },
        { id: "py-4", title: "Functions & Standard Library", duration: "18 min", summary: "Encapsulate reusable logic in functions with parameters, defaults, and return values.", points: ["Declare functions using the def keyword.", "Use return to send results back to the caller.", "Import standard modules like math, json, and datetime."], code: `def is_eligible(pct):\n    return pct >= 80\nprint("Cert Ready:", is_eligible(85))`, output: `Cert Ready: True`, quiz: { prompt: "Fill in the keyword used to define a Python function:", before: "", after: " add(a, b):\n    return a + b", answer: "def", hint: "3 letters: def" } },
        { id: "py-5", title: "Files & Exception Handling", duration: "20 min", summary: "Read/write files safely with context managers and prevent crashes with try/except.", points: ["with open('notes.txt') closes files automatically.", "try/except catches specific errors like ValueError.", "Use json.dump() and json.load() for structured files."], code: `try:\n    val = int("98")\n    print("Parsed:", val)\nexcept ValueError:\n    print("Invalid number")`, output: `Parsed: 98`, quiz: { prompt: "Fill in the keyword that catches errors after try:", before: "try:\n    x = 1/0\n", after: " ZeroDivisionError:\n    pass", answer: "except", hint: "Python uses except." } }
      ],
      finalExam: [
        { q: "Which keyword defines a function in Python?", options: ["func", "def", "function", "lambda_def"], ans: 1 },
        { q: "What data structure stores key-value pairs in Python?", options: ["List", "Tuple", "Dictionary", "Set"], ans: 2 },
        { q: "Which statement safely opens and auto-closes a file?", options: ["with open('a.txt') as f:", "open_auto('a.txt')", "file.lock('a.txt')", "try open('a.txt')"], ans: 0 },
        { q: "What is the output of len([10, 20, 30])?", options: ["2", "3", "30", "Error"], ans: 1 }
      ]
    }),

    java: makeCourse({
      id: "java", code: "JAV", title: "Java Programming", shortTitle: "Java",
      category: "Programming", level: "Beginner", fee: 549, cardTheme: "card-cream",
      desc: "Build robust object-oriented applications with classes, inheritance, exceptions, streams, and threads.",
      modules: [
        { id: "jv-1", title: "JVM, Classes & Objects", duration: "18 min", summary: "Java compiles to platform-independent bytecode executed on the JVM using strict OOP principles.", points: ["Every executable class needs public static void main(String[] args).", "Constructors initialize object fields when calling new.", "Encapsulation keeps fields private with public getters/setters."], code: `public class Learner {\n  String name = "Aashid";\n  public static void main(String[] args) {\n    System.out.println("Welcome, " + new Learner().name);\n  }\n}`, output: `Welcome, Aashid`, quiz: { prompt: "Fill in the keyword used to instantiate a new object in Java:", before: "Learner s = ", after: " Learner();", answer: "new", hint: "3 letters: new" } },
        { id: "jv-2", title: "Inheritance & Polymorphism", duration: "22 min", summary: "Reuse behavior across hierarchies using extends and customize methods with @Override.", points: ["A subclass inherits fields and methods via extends.", "Method overriding enables runtime polymorphism.", "Interfaces define capability contracts implemented with implements."], code: `class Vehicle { int rate() { return 5; } }\nclass ElectricCar extends Vehicle {\n  @Override int rate() { return 3; }\n}`, output: `ElectricCar overrides rate() -> 3`, quiz: { prompt: "Fill in the keyword a subclass uses to inherit from a superclass:", before: "class Car ", after: " Vehicle {}", answer: "extends", hint: "7 letters: extends" } },
        { id: "jv-3", title: "Exception Handling & Custom Errors", duration: "18 min", summary: "Handle runtime anomalies cleanly using try, catch, finally, throw, and custom Exception classes.", points: ["finally executes whether an exception occurred or not.", "throw explicitly raises an exception object; throws declares it.", "Extend Exception to define domain-specific validation errors."], code: `try {\n  if (age < 18) throw new IllegalArgumentException("Underage");\n} catch (Exception e) {\n  System.out.println(e.getMessage());\n} finally {\n  System.out.println("Check done");\n}`, output: `Underage\nCheck done`, quiz: { prompt: "Fill in the block that always executes after try/catch:", before: "try {} catch (Exception e) {} ", after: " { cleanup(); }", answer: "finally", hint: "7 letters: finally" } },
        { id: "jv-4", title: "Byte/Character Streams & Serialization", duration: "20 min", summary: "Read and write files using Java I/O streams and persist objects with java.io.Serializable.", points: ["InputStream/OutputStream handle raw bytes; Reader/Writer handle text.", "Implement Serializable to save object state via ObjectOutputStream.", "Mark sensitive fields transient to exclude them from serialization."], code: `import java.io.Serializable;\nclass Student implements Serializable {\n  String name; int marks;\n}`, output: `Student object ready for ObjectOutputStream`, quiz: { prompt: "Fill in the marker interface enabling Java object serialization:", before: "class Record implements ", after: " {}", answer: "Serializable", hint: "Starts with Serial..." } },
        { id: "jv-5", title: "Multithreading & Synchronization", duration: "22 min", summary: "Execute concurrent tasks with Thread/Runnable and protect shared state using synchronized.", points: ["Call start() (not run()) to launch a new OS thread.", "synchronized prevents race conditions on shared balances/counters.", "Thread lifecycle: New -> Runnable -> Running -> Blocked -> Terminated."], code: `synchronized void deposit(int amt) {\n  balance += amt;\n  System.out.println("Balance: " + balance);\n}`, output: `Thread-safe balance update`, quiz: { prompt: "Fill in the keyword that locks a method for thread safety:", before: "", after: " void withdraw(int amt) {}", answer: "synchronized", hint: "12-letter keyword: synchronized" } }
      ],
      finalExam: [
        { q: "Which keyword creates inheritance between two Java classes?", options: ["implements", "inherits", "extends", "super"], ans: 2 },
        { q: "Which block always executes after try/catch regardless of errors?", options: ["always", "finally", "end", "default"], ans: 1 },
        { q: "Which interface marks a Java class eligible for ObjectOutputStream?", options: ["Cloneable", "Runnable", "Serializable", "Readable"], ans: 2 },
        { q: "Which method starts a new thread of execution?", options: ["thread.run()", "thread.begin()", "thread.start()", "thread.exec()"], ans: 2 }
      ]
    }),

    "cpp-dsa": makeCourse({
      id: "cpp-dsa", code: "CPP", title: "C++ & Data Structures", shortTitle: "C++ & DSA",
      category: "Programming", level: "Intermediate", fee: 599, cardTheme: "card-lavender",
      desc: "Master modern C++ STL, algorithmic complexity, linked lists, stacks, trees, and graph traversal.",
      modules: [
        { id: "cpp-1", title: "C++ STL Vectors, Maps & Complexity", duration: "18 min", summary: "Leverage fast C++ Standard Template Library containers while analyzing Big-O time complexity.", points: ["std::vector offers O(1) amortized push_back and cache-friendly layout.", "std::unordered_map provides O(1) average lookup.", "Pass large containers by const reference (const auto&) to avoid copies."], code: `#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> v = {10, 20, 30};\n  v.push_back(40);\n  std::cout << "Size: " << v.size();\n}`, output: `Size: 4`, quiz: { prompt: "Fill in the std::vector method that appends an element:", before: "v.", after: "(50);", answer: "push_back", hint: "Two words with underscore: push_back" } },
        { id: "cpp-2", title: "Linked Lists & Pointer Mechanics", duration: "22 min", summary: "Implement singly and doubly linked nodes with O(1) head insertion and pointer reversal.", points: ["Each Node stores data and a next pointer.", "Fast/slow pointers detect cycles in O(n) time and O(1) space.", "Always check for nullptr before dereferencing."], code: `struct Node { int val; Node* next; };\nNode* head = new Node{42, nullptr};\nstd::cout << head->val;`, output: `42`, quiz: { prompt: "Fill in modern C++'s null pointer literal:", before: "Node* next = ", after: ";", answer: "nullptr", hint: "7 letters: nullptr" } },
        { id: "cpp-3", title: "Stacks, Queues & Sliding Window", duration: "20 min", summary: "Solve bracket matching, BFS buffering, and subarray problems using LIFO stacks and FIFO queues.", points: ["std::stack follows Last-In First-Out (LIFO).", "std::queue follows First-In First-Out (FIFO).", "Sliding window shrinks O(n^2) subarray scans to O(n)."], code: `std::stack<int> st;\nst.push(10); st.push(20);\nstd::cout << "Top: " << st.top();`, output: `Top: 20`, quiz: { prompt: "What order does a Stack follow (4-letter acronym)?", before: "Stack order: ", after: "", answer: "LIFO", hint: "Last-In, First-Out" } },
        { id: "cpp-4", title: "Binary Search Trees & Traversals", duration: "24 min", summary: "Navigate hierarchical data with Inorder, Preorder, Postorder, and Level-Order traversals.", points: ["Inorder traversal of a BST outputs sorted ascending keys.", "Balanced BSTs keep search/insert at O(log n)."], code: `void inorder(Node* root) {\n  if (!root) return;\n  inorder(root->left);\n  std::cout << root->val << " ";\n  inorder(root->right);\n}`, output: `Prints BST keys in sorted order`, quiz: { prompt: "Which BST traversal prints keys in sorted ascending order?", before: "", after: " traversal", answer: "inorder", hint: "Left -> Root -> Right: inorder" } },
        { id: "cpp-5", title: "Sorting, Binary Search & Graphs (BFS/DFS)", duration: "25 min", summary: "Combine O(n log n) sorting, binary search, and graph traversals for technical interviews.", points: ["Binary search requires sorted data and runs in O(log n).", "BFS uses a queue to find shortest unweighted paths.", "DFS uses recursion or a stack for connectivity and topological sort."], code: `std::sort(v.begin(), v.end());\nbool found = std::binary_search(v.begin(), v.end(), 30);`, output: `found = true (1)`, quiz: { prompt: "Which graph traversal uses a queue for shortest unweighted paths?", before: "", after: " uses a FIFO queue", answer: "BFS", hint: "Breadth-First Search: BFS" } }
      ],
      finalExam: [
        { q: "What is the time complexity of Binary Search on a sorted array?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], ans: 1 },
        { q: "Which data structure powers Breadth-First Search (BFS)?", options: ["Stack", "Queue", "Binary Tree", "Heap"], ans: 1 },
        { q: "Which traversal visits a Binary Search Tree in sorted order?", options: ["Preorder", "Postorder", "Inorder", "Random"], ans: 2 },
        { q: "Which C++ STL container gives O(1) average key lookup?", options: ["std::list", "std::unordered_map", "std::vector", "std::stack"], ans: 1 }
      ]
    }),

    js: makeCourse({
      id: "js", code: "JS", title: "JavaScript ES6+", shortTitle: "JavaScript",
      category: "Web & Frontend", level: "Beginner", fee: 499, cardTheme: "card-sky",
      desc: "Build dynamic web apps using ES6 syntax, arrays, DOM events, storage, and async Fetch APIs.",
      modules: [
        { id: "js-1", title: "Variables, Types & Template Literals", duration: "14 min", summary: "Use block-scoped const/let and template literals for expressive, bug-free browser code.", points: ["Prefer const by default; use let when reassigning.", "Template literals (`Hi ${user}`) embed variables cleanly.", "Use strict equality === instead of ==."], code: `const site = "Paadasalai";\nlet score = 90;\nconsole.log(\`\${site} Score: \${score}%\`);`, output: `Paadasalai Score: 90%`, sandboxHtml: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><h2 id="o">Click to run JS</h2><button onclick="document.getElementById('o').textContent='JavaScript ES6 Active!'" style="padding:10px 16px;background:#176b55;color:#fff;border:0;border-radius:8px;cursor:pointer;">Run</button></body></html>`, quiz: { prompt: "Fill in the keyword for a block-scoped constant:", before: "", after: ' app = "Paadasalai";', answer: "const", hint: "Use const." } },
        { id: "js-2", title: "Functions & Arrow Syntax", duration: "16 min", summary: "Write concise callbacks and helpers using ES6 arrow functions and default parameters.", points: ["Single-line arrow functions return implicitly.", "Default values guard against undefined arguments."], code: `const pct = (d, t) => Math.round((d / t) * 100);\nconsole.log(pct(4, 5) + "%");`, output: `80%`, quiz: { prompt: "Fill in the ES6 arrow function operator:", before: "const double = n ", after: " n * 2;", answer: "=>", hint: "Equals + greater-than: =>" } },
        { id: "js-3", title: "Array .map(), .filter() & Objects", duration: "20 min", summary: "Transform collections immutably without manual index loops.", points: [".filter() keeps items passing a test.", ".map() transforms each item into a new array."], code: `const top = [65, 84, 92].filter(s => s >= 80);\nconsole.log(top);`, output: `[84, 92]`, quiz: { prompt: "Fill in the array method that keeps matching items:", before: "const ok = nums.", after: "(n => n > 10);", answer: "filter", hint: "Use .filter()" } },
        { id: "js-4", title: "DOM Selection & Event Listeners", duration: "20 min", summary: "Respond to clicks, keyboard shortcuts, and form submissions in real time.", points: ["document.querySelector() matches any CSS selector.", "addEventListener('click', fn) attaches clean event handlers."], code: `btn.addEventListener("click", () => {\n  status.textContent = "Completed ✓";\n});`, output: `Updates status text on click`, sandboxHtml: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><button id="b" style="padding:10px 18px;background:#176b55;color:#fff;border:0;border-radius:8px;cursor:pointer;">Complete Lesson</button><p id="s" style="font-weight:bold;color:#176b55;"></p><script>document.getElementById('b').addEventListener('click',()=>{document.getElementById('s').textContent='Completed ✓';});<\/script></body></html>`, quiz: { prompt: "Fill in the DOM method used to listen for events:", before: "btn.", after: '("click", run);', answer: "addEventListener", hint: "addEventListener" } },
        { id: "js-5", title: "LocalStorage & Async Fetch API", duration: "20 min", summary: "Persist progress locally and load live JSON endpoints with async/await.", points: ["JSON.stringify() converts objects for localStorage.", "await pauses inside async functions until Promises resolve."], code: `async function load(url) {\n  const res = await fetch(url);\n  return await res.json();\n}`, output: `Returns parsed JSON data`, quiz: { prompt: "Fill in the keyword that waits for a Promise inside async functions:", before: "const res = ", after: " fetch(url);", answer: "await", hint: "5 letters: await" } }
      ],
      finalExam: [
        { q: "Which operator checks both value and type equality in JS?", options: ["==", "===", "=", "!="], ans: 1 },
        { q: "Which array method transforms every element into a new array?", options: [".map()", ".push()", ".splice()", ".pop()"], ans: 0 },
        { q: "Which keyword pauses an async function until a Promise settles?", options: ["pause", "wait", "await", "yield"], ans: 2 },
        { q: "Which method converts a JS object into a string for localStorage?", options: ["JSON.parse()", "JSON.stringify()", "Object.text()", "String.json()"], ans: 1 }
      ]
    }),

    "html-css": makeCourse({
      id: "html-css", code: "WEB", title: "HTML5 & CSS3 Mastery", shortTitle: "HTML & CSS",
      category: "Web & Frontend", level: "Beginner", fee: 399, cardTheme: "card-mint",
      hasStandaloneLessons: true,
      desc: "Craft accessible semantic webpages and responsive designs with Flexbox, Grid, and CSS variables.",
      modules: [
        { id: "web-1", title: "HTML5 Semantics & Accessibility", duration: "15 min", summary: "Use meaningful landmarks (<header>, <nav>, <main>, <article>) so screen readers navigate effortlessly.", points: ["<!DOCTYPE html> enables modern HTML5 mode.", "Use one <h1> per page and logical heading levels.", "Always provide descriptive alt attributes on images."], code: `<main>\n  <h1>Accessible Web</h1>\n  <p>Built with semantic HTML5 landmarks.</p>\n</main>`, output: `Accessible semantic main region`, sandboxHtml: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><main><h1 style="color:#176b55;">Accessible Web</h1><p>Clean semantic HTML5!</p></main></body></html>`, quiz: { prompt: "Fill in the attribute for descriptive image fallback text:", before: '<img src="a.png" ', after: '="Diagram">', answer: "alt", hint: "3 letters: alt" } },
        { id: "web-2", title: "Links, Tables & Accessible Forms", duration: "18 min", summary: "Connect routes, organize tabular data, and build keyboard-friendly validated forms.", points: ["Pair <label for='id'> with <input id='id'>.", "Use <th scope='col'> for accessible table headers."], code: `<label for="email">Email</label>\n<input id="email" type="email" required>`, output: `Accessible email input with browser validation`, quiz: { prompt: "Fill in the <label> attribute that links to an input's id:", before: '<label ', after: '="email">Email</label>', answer: "for", hint: "3 letters: for" } },
        { id: "web-3", title: "CSS Cascade, Variables & Box Model", duration: "18 min", summary: "Control spacing accurately with padding, border, margin, and box-sizing: border-box.", points: ["border-box keeps padding inside declared widths.", "CSS variables (--accent) enable instant theme switching."], code: `:root { --accent: #176b55; }\n.card { box-sizing: border-box; padding: 20px; border: 2px solid var(--accent); }`, output: `Themed card with predictable sizing`, quiz: { prompt: "Fill in the property creating space INSIDE an element's border:", before: ".box { ", after: ": 16px; }", answer: "padding", hint: "padding" } },
        { id: "web-4", title: "Flexbox 1D Layouts", duration: "18 min", summary: "Align navbars, toolbars, and cards cleanly along one axis using Flexbox.", points: ["justify-content aligns along the main axis.", "gap spaces items without margin hacks."], code: `.row { display: flex; justify-content: space-between; gap: 12px; }`, output: `Evenly spaced flexible row`, sandboxHtml: `<!doctype html><html><body style="font-family:sans-serif;padding:20px;"><div style="display:flex;gap:10px;"><div style="flex:1;padding:16px;background:#176b55;color:#fff;border-radius:8px;text-align:center;">1</div><div style="flex:1;padding:16px;background:#176b55;color:#fff;border-radius:8px;text-align:center;">2</div><div style="flex:1;padding:16px;background:#176b55;color:#fff;border-radius:8px;text-align:center;">3</div></div></body></html>`, quiz: { prompt: "Fill in the CSS property that activates Flexbox:", before: ".bar { ", after: ": flex; }", answer: "display", hint: "display" } },
        { id: "web-5", title: "CSS Grid & Responsive Media Queries", duration: "20 min", summary: "Build adaptive two-dimensional page grids that scale cleanly across phones and desktops.", points: ["repeat(auto-fit, minmax(220px, 1fr)) auto-wraps cards.", "Respect @media (prefers-reduced-motion: reduce)."], code: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}`, output: `Responsive multi-column CSS Grid`, quiz: { prompt: "Fill in the display value for 2D row/column CSS layouts:", before: ".wrap { display: ", after: "; }", answer: "grid", hint: "4 letters: grid" } }
      ],
      finalExam: [
        { q: "Which CSS rule ensures padding does not increase an element's declared width?", options: ["box-sizing: content-box", "box-sizing: border-box", "display: block", "overflow: hidden"], ans: 1 },
        { q: "Which attribute makes an <img> accessible to screen readers?", options: ["title", "src", "alt", "href"], ans: 2 },
        { q: "Which CSS layout system is designed for 2D rows and columns simultaneously?", options: ["Float", "CSS Grid", "Inline-block", "Position fixed"], ans: 1 },
        { q: "Which media feature detects users who prefer minimal animations?", options: ["prefers-reduced-motion", "no-animation", "static-mode", "low-fps"], ans: 0 }
      ]
    }),

    react: makeCourse({
      id: "react", code: "RCT", title: "React Frontend Architecture", shortTitle: "React",
      category: "Web & Frontend", level: "Intermediate", fee: 599, cardTheme: "card-sand",
      desc: "Build scalable component-based interfaces with JSX, props, useState, useEffect, and accessible state.",
      modules: [
        { id: "rc-1", title: "JSX & Functional Components", duration: "15 min", summary: "Break UIs into reusable uppercase functions returning clean JSX markup.", points: ["Use className instead of class in JSX.", "Embed JS expressions inside { }."], code: `function Badge({ label }) {\n  return <span className="tag">{label}</span>;\n}`, output: `Renders reusable <span class="tag">`, quiz: { prompt: "Fill in the JSX attribute replacing HTML's class:", before: '<div ', after: '="card">Hi</div>', answer: "className", hint: "className" } },
        { id: "rc-2", title: "Props & Keyed Lists", duration: "18 min", summary: "Pass read-only data down via props and map arrays with unique keys.", points: ["Destructure props in parameters.", "Always attach a stable key prop inside .map()."], code: `items.map(i => <li key={i.id}>{i.title}</li>)`, output: `Efficiently diffed dynamic list`, quiz: { prompt: "Fill in the special prop React requires inside .map():", before: "<li ", after: "={x.id}>{x.name}</li>", answer: "key", hint: "3 letters: key" } },
        { id: "rc-3", title: "Interactive State with useState", duration: "20 min", summary: "Add reactive state to components so the DOM updates automatically on user input.", points: ["const [val, setVal] = useState(init).", "Never mutate state arrays/objects directly."], code: `const [done, setDone] = useState(0);\n<button onClick={() => setDone(d => d + 1)}>{done}</button>`, output: `Reactive click counter`, quiz: { prompt: "Fill in the hook used for local state:", before: "const [open, setOpen] = ", after: "(false);", answer: "useState", hint: "useState" } },
        { id: "rc-4", title: "Effects & Persistence with useEffect", duration: "20 min", summary: "Synchronize components with APIs, document titles, and localStorage.", points: ["Empty dependency array [] runs once on mount.", "Return a cleanup callback for timers/listeners."], code: `useEffect(() => {\n  localStorage.setItem("theme", theme);\n}, [theme]);`, output: `Syncs theme preference to storage`, quiz: { prompt: "Fill in the hook for side effects:", before: "", after: "(() => { init(); }, []);", answer: "useEffect", hint: "useEffect" } },
        { id: "rc-5", title: "Controlled Forms & Conditional UI", duration: "18 min", summary: "Bind form fields to state and toggle loading/unlocked views cleanly.", points: ["Bind value and onChange on controlled inputs.", "Use ternary or && for clean conditional rendering."], code: `{pct >= 80 ? <CertBtn /> : <ProgressHint />}`, output: `Shows CertBtn once progress reaches 80%`, quiz: { prompt: "Fill in the event prop that tracks typing in <input>:", before: "<input value={v} ", after: "={e => setV(e.target.value)} />", answer: "onChange", hint: "onChange" } }
      ],
      finalExam: [
        { q: "Which attribute assigns a CSS class in React JSX?", options: ["class", "cssClass", "className", "styleName"], ans: 2 },
        { q: "Why does React require a unique 'key' prop on mapped list items?", options: ["Styling", "Efficient reconciliation/diffing", "Security", "Routing"], ans: 1 },
        { q: "When does useEffect(fn, []) execute?", options: ["Every keystroke", "Once after initial mount", "Never", "Before HTML parses"], ans: 1 },
        { q: "Which hook stores reactive local state in a functional component?", options: ["useLocal", "useState", "useVar", "useRender"], ans: 1 }
      ]
    }),

    sql: makeCourse({
      id: "sql", code: "SQL", title: "SQL & Relational Databases", shortTitle: "SQL",
      category: "AI & Data", level: "Beginner", fee: 499, cardTheme: "card-peach",
      desc: "Query, aggregate, join, and design relational databases with clean, production-grade SQL.",
      modules: [
        { id: "sql-1", title: "SELECT, WHERE & ORDER BY", duration: "15 min", summary: "Filter and sort structured records accurately from relational tables.", points: ["SELECT names exact columns to return.", "WHERE filters rows using =, >=, IN, LIKE."], code: `SELECT name, mark FROM results\nWHERE mark >= 85 ORDER BY mark DESC;`, output: `Meena | 95\nArun  | 88`, quiz: { prompt: "Fill in the SQL clause that filters rows:", before: "SELECT * FROM courses ", after: " fee < 500;", answer: "WHERE", hint: "WHERE" } },
        { id: "sql-2", title: "Aggregates & GROUP BY", duration: "18 min", summary: "Compute counts, sums, and averages grouped across categories.", points: ["COUNT, AVG, SUM, MIN, MAX summarize groups.", "Use HAVING to filter grouped aggregates."], code: `SELECT dept, AVG(salary) FROM staff GROUP BY dept;`, output: `Returns mean salary per department`, quiz: { prompt: "Fill in the SQL function for computing an average:", before: "SELECT ", after: "(mark) FROM results;", answer: "AVG", hint: "3 letters: AVG" } },
        { id: "sql-3", title: "INNER, LEFT & RIGHT JOINs", duration: "22 min", summary: "Reconnect normalized tables through primary and foreign keys.", points: ["INNER JOIN returns matched rows in both tables.", "LEFT JOIN preserves all rows from the left table."], code: `SELECT s.name, c.title FROM students s\nINNER JOIN courses c ON s.cid = c.id;`, output: `Student names paired with enrolled courses`, quiz: { prompt: "Fill in the keyword combining rows from two tables:", before: "SELECT * FROM a LEFT ", after: " b ON a.id = b.aid;", answer: "JOIN", hint: "JOIN" } },
        { id: "sql-4", title: "Subqueries & Window Functions", duration: "20 min", summary: "Answer top-N and maximum-value analytical queries cleanly.", points: ["Nested subqueries compare against MAX() or AVG().", "RANK() orders records without collapsing rows."], code: `SELECT name, salary FROM staff\nWHERE salary = (SELECT MAX(salary) FROM staff);`, output: `Returns highest-paid employee(s)`, quiz: { prompt: "Fill in the SQL function finding the largest value:", before: "SELECT ", after: "(salary) FROM staff;", answer: "MAX", hint: "MAX" } },
        { id: "sql-5", title: "Schemas, Constraints & CRUD", duration: "18 min", summary: "Define reliable tables with PRIMARY KEY, FOREIGN KEY, INSERT, and UPDATE.", points: ["PRIMARY KEY enforces uniqueness and NOT NULL.", "Always include WHERE on UPDATE/DELETE."], code: `INSERT INTO courses (id, title) VALUES (12, 'IoT');`, output: `1 row inserted`, quiz: { prompt: "Fill in the SQL command adding a new record:", before: "", after: " INTO users (id, name) VALUES (1, 'Abi');", answer: "INSERT", hint: "INSERT" } }
      ],
      finalExam: [
        { q: "Which clause filters grouped aggregate results?", options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], ans: 1 },
        { q: "Which JOIN keeps all rows from the left table even without a right match?", options: ["INNER JOIN", "CROSS JOIN", "LEFT JOIN", "SELF JOIN"], ans: 2 },
        { q: "Which constraint uniquely identifies every row in a table?", options: ["INDEX", "PRIMARY KEY", "DEFAULT", "CHECK"], ans: 1 },
        { q: "Which query finds the highest salary in an employees table?", options: ["SELECT TOP(salary)", "SELECT HIGH(salary)", "SELECT MAX(salary) FROM employees", "SELECT SUM(salary)"], ans: 2 }
      ]
    }),

    "data-science": makeCourse({
      id: "data-science", code: "AI", title: "Data Science & AI", shortTitle: "Data Science & AI",
      category: "AI & Data", level: "Intermediate", fee: 699, cardTheme: "card-cream",
      desc: "Analyze datasets, build publication-ready plots, and train ML models with NumPy, Pandas & Scikit-Learn.",
      modules: [
        { id: "ai-1", title: "NumPy Arrays & Vectorization", duration: "18 min", summary: "Run C-speed vectorized numerical computations on N-dimensional arrays.", points: ["Vectorized operations avoid slow Python loops.", "Use np.mean(), np.std(), and matrix dot products."], code: `import numpy as np\na = np.array([80, 90, 100])\nprint("Mean:", np.mean(a))`, output: `Mean: 90.0`, quiz: { prompt: "Fill in the standard import alias for NumPy:", before: "import numpy as ", after: "", answer: "np", hint: "np" } },
        { id: "ai-2", title: "Pandas DataFrames & Wrangling", duration: "22 min", summary: "Clean CSV datasets, fill missing entries, and aggregate tabular features.", points: ["pd.read_csv() loads structured tables.", "df.groupby() computes category summaries."], code: `import pandas as pd\ndf = pd.DataFrame({"c": ["AI", "AI"], "s": [90, 96]})\nprint(df["s"].mean())`, output: `93.0`, quiz: { prompt: "Fill in the standard import alias for Pandas:", before: "import pandas as ", after: "", answer: "pd", hint: "pd" } },
        { id: "ai-3", title: "Visualization with Matplotlib", duration: "18 min", summary: "Create clean, colorblind-safe charts with readable axes, legends, and annotations.", points: ["Use colorblind-safe palettes and distinct line markers.", "Label every axis with clear physical units."], code: `import matplotlib.pyplot as plt\nplt.plot([1,2,3], [40,75,100], marker="o")\nplt.show()`, output: `Displays labeled progress chart`, quiz: { prompt: "Fill in the Matplotlib function that renders the figure:", before: "plt.", after: "()", answer: "show", hint: "show" } },
        { id: "ai-4", title: "Supervised ML with Scikit-Learn", duration: "24 min", summary: "Split datasets cleanly and fit classification/regression models.", points: ["Keep test sets strictly isolated from training.", "Call .fit(X_train, y_train) then .predict(X_test)."], code: `from sklearn.ensemble import RandomForestClassifier\nclf = RandomForestClassifier(random_state=42)\nclf.fit(X_train, y_train)`, output: `RandomForest model trained`, quiz: { prompt: "Fill in the Scikit-Learn method that trains a model:", before: "clf.", after: "(X_train, y_train)", answer: "fit", hint: "fit" } },
        { id: "ai-5", title: "Evaluation Metrics & Generalization", duration: "20 min", summary: "Evaluate models using F1-score, confusion matrices, RMSE, and cross-validation.", points: ["F1-score balances precision and recall on skewed classes.", "K-fold cross-validation checks stability."], code: `from sklearn.metrics import accuracy_score\nprint(round(accuracy_score(y_true, y_pred)*100, 1), "%")`, output: `94.2 %`, quiz: { prompt: "Fill in the method that outputs predictions on X_test:", before: "y_pred = clf.", after: "(X_test)", answer: "predict", hint: "predict" } }
      ],
      finalExam: [
        { q: "Which Python library provides fast N-dimensional vectorized arrays?", options: ["Flask", "NumPy", "Tkinter", "Requests"], ans: 1 },
        { q: "Why do we split data into training and testing sets?", options: ["To shrink file size", "To measure generalization on unseen data", "To skip preprocessing", "To remove labels"], ans: 1 },
        { q: "Which Pandas function reads a comma-separated dataset?", options: ["pd.load_table()", "pd.open_csv()", "pd.read_csv()", "pd.fetch_csv()"], ans: 2 },
        { q: "Which metric balances precision and recall on imbalanced datasets?", options: ["F1-score", "File size", "Epoch count", "Learning rate"], ans: 0 }
      ]
    }),

    "c-embedded": makeCourse({
      id: "c-embedded", code: "EMB", title: "C & Embedded Systems", shortTitle: "C & Embedded",
      category: "Hardware & IoT", level: "Intermediate", fee: 599, cardTheme: "card-lavender",
      desc: "Program close to the metal with C pointers, bitwise register masks, timers, and hardware interrupts.",
      modules: [
        { id: "c-1", title: "C Structure & Fixed-Width Types", duration: "18 min", summary: "Control memory footprint deterministically on resource-constrained microcontrollers.", points: ["Use uint8_t/uint16_t for exact hardware register widths.", "Execution starts in int main(void)."], code: `#include <stdio.h>\nint main(void) {\n  printf("Rail: %d mV\\n", 3300);\n  return 0;\n}`, output: `Rail: 3300 mV`, quiz: { prompt: "Fill in the printf specifier for signed decimal integers:", before: 'printf("V=%', after: '", v);', answer: "d", hint: "Single letter: d" } },
        { id: "c-2", title: "Pointers & Memory-Mapped I/O", duration: "22 min", summary: "Read and modify RAM and peripheral registers directly via memory addresses.", points: ["& gets a variable's address; * dereferences it.", "Check pointers before access to prevent faults."], code: `int adc = 512; int *p = &adc;\n*p = 1023;`, output: `adc becomes 1023`, quiz: { prompt: "Fill in the address-of operator in C:", before: "int *p = ", after: "adc;", answer: "&", hint: "&" } },
        { id: "c-3", title: "Bitwise Register Masks", duration: "22 min", summary: "Set, clear, and toggle individual GPIO pins without altering neighboring bits.", points: ["REG |= (1 << n) sets bit n.", "REG &= ~(1 << n) clears bit n."], code: `unsigned char P1 = 0x00;\nP1 |= (1 << 3);  // Set bit 3`, output: `P1 = 0x08`, quiz: { prompt: "Fill in the bitwise operator that SETS a bit:", before: "PORT1 ", after: " (1 << 2);", answer: "|=", hint: "|=" } },
        { id: "c-4", title: "Timers, PWM & Serial UART", duration: "22 min", summary: "Generate precise delays, motor PWM waveforms, and 9600-baud serial telemetry.", points: ["Timers offload counting from the main CPU loop.", "Auto-reload mode stabilizes UART baud timing."], code: `TMOD = 0x20;\nTH1 = 0xFD; // 9600 baud @ 11.0592 MHz\nTR1 = 1;`, output: `UART running at 9600 bps`, quiz: { prompt: "Fill in the 8051 TH1 reload value for 9600 baud (0x??):", before: "TH1 = ", after: ";", answer: "0xFD", hint: "0xFD" } },
        { id: "c-5", title: "Interrupts & Volatile Flags", duration: "18 min", summary: "Handle asynchronous hardware events deterministically with lightweight ISRs.", points: ["Always mark ISR-shared flags volatile.", "Keep ISRs short; defer processing to main()."], code: `volatile unsigned char tick = 0;\nvoid Timer0_ISR(void) { tick = 1; }`, output: `Main loop reliably reads tick updates`, quiz: { prompt: "Fill in the C qualifier required for ISR-shared variables:", before: "", after: " unsigned char flag = 0;", answer: "volatile", hint: "volatile" } }
      ],
      finalExam: [
        { q: "Which expression sets bit 4 of register REG without changing other bits?", options: ["REG = 4;", "REG |= (1 << 4);", "REG &= (1 << 4);", "REG >> 4;"], ans: 1 },
        { q: "Why must variables shared between main() and an ISR be declared volatile?", options: ["To save ROM", "To stop compiler register caching", "To make them constant", "To increase clock speed"], ans: 1 },
        { q: "Which operator retrieves a variable's memory address in C?", options: ["*", "&", "#", "->"], ans: 1 },
        { q: "What is the best practice inside an Interrupt Service Routine (ISR)?", options: ["Run long delays", "Print large strings", "Set a quick flag and exit fast", "Disable RAM"], ans: 2 }
      ]
    }),

    iot: makeCourse({
      id: "iot", code: "IOT", title: "Internet of Things (IoT)", shortTitle: "Internet of Things",
      category: "Hardware & IoT", level: "Beginner", fee: 549, cardTheme: "card-mint",
      desc: "Connect sensors, Arduino/ESP32 nodes, MQTT protocols, and cloud dashboards for smart systems.",
      modules: [
        { id: "iot-1", title: "IoT Architecture, Sensors & Actuators", duration: "16 min", summary: "Understand the 4-layer IoT stack: perception (sensors), network, edge processing, and cloud applications.", points: ["Sensors convert physical quantities (temp, current, motion) into electrical signals.", "Actuators (relays, motors, valves) act on control commands.", "ADC resolution determines analog measurement precision."], code: `// Read analog temperature sensor (10-bit ADC @ 5V)\nint raw = analogRead(A0);\nfloat voltage = raw * (5.0 / 1023.0);\nfloat tempC = voltage * 100.0;`, output: `raw=55 -> 0.27V -> 27.0°C`, quiz: { prompt: "What converts analog sensor voltages into digital numbers (3-letter acronym)?", before: "Microcontrollers use an ", after: " to read analog sensors.", answer: "ADC", hint: "Analog-to-Digital Converter: ADC" } },
        { id: "iot-2", title: "Arduino, ESP32 & Serial Interfaces", duration: "20 min", summary: "Interface sensors over GPIO, I2C, SPI, and UART on Arduino and Wi-Fi-enabled ESP32 boards.", points: ["I2C uses 2 wires (SDA, SCL) to address multiple sensors.", "SPI uses 4 wires (MOSI, MISO, SCK, CS) for high-speed links.", "ESP32 integrates dual-core processing with built-in Wi-Fi & BLE."], code: `#include <Wire.h>\nvoid setup() {\n  Wire.begin();        // Start I2C bus\n  Serial.begin(115200);\n}`, output: `I2C and 115200-baud Serial initialized`, quiz: { prompt: "Which 2-wire serial bus uses SDA and SCL lines?", before: "Bus protocol: ", after: "", answer: "I2C", hint: "3 characters: I2C" } },
        { id: "iot-3", title: "IoT Networking: MQTT, CoAP & HTTP", duration: "20 min", summary: "Choose lightweight publish/subscribe protocols built for low-power, intermittent IoT networks.", points: ["MQTT uses a lightweight Broker with Publish/Subscribe topics.", "QoS levels (0, 1, 2) trade overhead for delivery guarantees.", "CoAP runs over UDP for ultra-constrained nodes."], code: `// Publish telemetry to an MQTT broker topic\nmqttClient.publish("campus/lab1/temp", "28.4");`, output: `Published 28.4 to topic campus/lab1/temp`, quiz: { prompt: "Which lightweight pub/sub protocol uses a central Broker?", before: "Protocol: ", after: "", answer: "MQTT", hint: "4 letters: MQTT" } },
        { id: "iot-4", title: "Cloud Telemetry & ThingSpeak Dashboards", duration: "18 min", summary: "Stream live sensor channels to cloud dashboards for visualization, logging, and threshold alerts.", points: ["REST POST/GET writes field readings using an API key.", "Log CSV backups locally to handle Wi-Fi drops cleanly."], code: `String url = "https://api.thingspeak.com/update?api_key=KEY&field1=" + String(tempC);`, output: `HTTP 200 OK — Field 1 logged to cloud`, quiz: { prompt: "What format is commonly used to log tabular sensor history locally?", before: "Tabular text log format: .", after: "", answer: "csv", hint: "Comma-Separated Values: csv" } },
        { id: "iot-5", title: "Smart Grids, IIoT & Edge Analytics", duration: "20 min", summary: "Apply IoT to real-world smart grids, precision agriculture, and real-time predictive maintenance.", points: ["Edge processing filters noise locally to save bandwidth and latency.", "Smart grids combine AMI smart meters with automated fault restoration."], code: `if (bus_voltage_pu < 0.95) {\n  triggerAlert("Undervoltage detected on feeder");\n}`, output: `Edge alert raised in < 5 ms`, quiz: { prompt: "Processing sensor data near the device rather than only in the cloud is called ____ computing.", before: "", after: " computing", answer: "edge", hint: "4 letters: edge" } }
      ],
      finalExam: [
        { q: "Which protocol uses a Publish/Subscribe model with a Broker?", options: ["HDMI", "MQTT", "VGA", "CSS"], ans: 1 },
        { q: "Which two signal lines belong to the I2C bus?", options: ["TX and RX", "SDA and SCL", "D+ and D-", "VCC and GND"], ans: 1 },
        { q: "Why is Edge Computing valuable in industrial IoT?", options: ["Increases latency", "Reduces latency and bandwidth usage", "Removes all sensors", "Disables power"], ans: 1 },
        { q: "What component converts a physical quantity like temperature into a signal?", options: ["Actuator", "Compiler", "Sensor", "Router"], ans: 2 }
      ]
    }),

    "cloud-sec": makeCourse({
      id: "cloud-sec", code: "CLD", title: "Cloud & Cybersecurity", shortTitle: "Cloud & Security",
      category: "Systems & Cloud", level: "Intermediate", fee: 649, cardTheme: "card-sky",
      desc: "Understand cloud deployment models, HTTPS/TLS encryption, OWASP defenses, and secure DevOps.",
      modules: [
        { id: "cs-1", title: "Cloud Computing: IaaS, PaaS & SaaS", duration: "16 min", summary: "Deploy scalable applications using the right cloud abstraction and shared responsibility model.", points: ["IaaS manages virtual machines/networking; PaaS manages runtimes.", "SaaS delivers ready-to-use web applications.", "Auto-scaling matches compute capacity to live traffic."], code: `# Example service tier mapping\nIaaS -> Virtual Machines & Storage\nPaaS -> Managed App Runtime\nSaaS -> End-User Web Platform`, output: `Clear cloud service responsibilities`, quiz: { prompt: "Which cloud model provides ready-to-use software directly in a browser (4 letters)?", before: "Model: ", after: "", answer: "SaaS", hint: "Software as a Service: SaaS" } },
        { id: "cs-2", title: "Networking, DNS & HTTPS/TLS", duration: "20 min", summary: "Trace how requests travel from DNS resolution through encrypted TLS handshakes.", points: ["DNS maps human domain names to IP addresses.", "TLS encrypts traffic in transit using public-key certificates."], code: `nslookup paadasalai.edu\n# Resolves domain -> IPv4 / IPv6 address over DNS`, output: `Domain resolved & secured over TLS 1.3`, quiz: { prompt: "What system translates domain names into IP addresses (3 letters)?", before: "System: ", after: "", answer: "DNS", hint: "Domain Name System: DNS" } },
        { id: "cs-3", title: "Cryptography, Hashing & Authentication", duration: "22 min", summary: "Protect user credentials using salted password hashing and multi-factor authentication.", points: ["Never store plaintext passwords; hash with Argon2/bcrypt + salt.", "Symmetric AES encrypts data fast; asymmetric RSA/ECC exchanges keys."], code: `// Never store raw passwords in production!\nhash = bcrypt.hash(password, saltRounds=12)`, output: `Salted one-way password hash generated`, quiz: { prompt: "What random value is added to a password before hashing to defeat rainbow tables?", before: "Add a unique ", after: " before hashing.", answer: "salt", hint: "4-letter word: salt" } },
        { id: "cs-4", title: "OWASP Top 10 & Web Defenses", duration: "22 min", summary: "Defend applications against SQL Injection, XSS, CSRF, and broken access control.", points: ["Prevent SQL Injection with parameterized queries.", "Prevent XSS by escaping untrusted output (never raw innerHTML)."], code: `// Safe parameterized query\ndb.execute("SELECT * FROM users WHERE email = ?", [email]);`, output: `Immune to SQL Injection payloads`, quiz: { prompt: "What 3-letter vulnerability occurs when attackers inject scripts into webpages?", before: "Attack acronym: ", after: "", answer: "XSS", hint: "Cross-Site Scripting: XSS" } },
        { id: "cs-5", title: "Containers, Docker & CI/CD Pipelines", duration: "20 min", summary: "Package apps reproducibly with Docker containers and automate testing on every push.", points: ["Containers bundle app code + exact runtime dependencies.", "CI/CD pipelines lint, test, and deploy safely."], code: `FROM node:20-alpine\nWORKDIR /app\nCOPY . .\nCMD ["npm", "start"]`, output: `Reproducible lightweight container image`, quiz: { prompt: "What file defines instructions to build a Docker container image?", before: "Filename: ", after: "", answer: "Dockerfile", hint: "Dockerfile" } }
      ],
      finalExam: [
        { q: "What is the primary defense against SQL Injection?", options: ["Hiding HTML", "Parameterized / prepared statements", "Using larger fonts", "Disabling CSS"], ans: 1 },
        { q: "Which protocol secures HTTP traffic in transit with encryption?", options: ["FTP", "TLS / HTTPS", "Telnet", "ARP"], ans: 1 },
        { q: "How should production backends store user passwords?", options: ["Plaintext", "Base64", "Salted strong hash (Argon2/bcrypt)", "In URL params"], ans: 2 },
        { q: "Which cloud tier lets developers deploy code without managing OS patches?", options: ["PaaS", "Bare Metal", "Local BIOS", "LAN"], ans: 0 }
      ]
    }),

    git: makeCourse({
      id: "git", code: "GIT", title: "Git & GitHub Collaboration", shortTitle: "Git & GitHub",
      category: "Systems & Cloud", level: "Beginner", fee: 299, cardTheme: "card-teal",
      desc: "Collaborate professionally with commits, branches, pull requests, conflict fixes, and GitHub Pages.",
      modules: [
        { id: "git-1", title: "Init, Status, Stage & Commit", duration: "14 min", summary: "Record clean, atomic project snapshots with clear commit messages.", points: ["git status shows modified/untracked files.", "git add stages files; git commit records history."], code: `git add index.html style.css\ngit commit -m "Add accessibility toolbar"`, output: `[main 7e4a91c] Add accessibility toolbar`, quiz: { prompt: "Fill in the command saving staged changes to history:", before: "git ", after: ' -m "Init"', answer: "commit", hint: "commit" } },
        { id: "git-2", title: "Feature Branches & Switching", duration: "15 min", summary: "Isolate new work on branches so main always stays deployable.", points: ["git checkout -b name creates and switches in one command.", "Delete merged branches to stay tidy."], code: `git checkout -b feature/iot-course\ngit push -u origin feature/iot-course`, output: `Switched to new branch 'feature/iot-course'`, quiz: { prompt: "Fill in the flag creating a new branch with git checkout:", before: "git checkout ", after: " feature/ui", answer: "-b", hint: "-b" } },
        { id: "git-3", title: "Pull Requests & Reviews", duration: "18 min", summary: "Review diffs, discuss improvements, and enforce branch quality gates.", points: ["Keep PRs small and single-purpose.", "Pull main often to minimize conflicts."], code: `git checkout main && git pull origin main`, output: `Local main synced with remote`, quiz: { prompt: "Fill in the command fetching and merging remote updates:", before: "git ", after: " origin main", answer: "pull", hint: "pull" } },
        { id: "git-4", title: "Resolving Merge Conflicts", duration: "18 min", summary: "Reconcile competing edits cleanly without dropping teammate work.", points: ["Delete every <<<<<<<, =======, >>>>>>> marker.", "Verify tests before committing the merge."], code: `git add style.css\ngit commit -m "Resolve stylesheet conflict"`, output: `Conflict resolved cleanly`, quiz: { prompt: "What symbols must always be deleted when fixing a conflict?", before: "Remove all conflict ", after: "", answer: "markers", hint: "markers" } },
        { id: "git-5", title: "Deploying with GitHub Pages", duration: "15 min", summary: "Publish static sites automatically on every push via GitHub Actions.", points: ["Place index.html at the repository root.", "Confirm green status under the Actions tab."], code: `https://aashid567-debug.github.io/Paadasalai/`, output: `Live HTTPS site published`, quiz: { prompt: "Fill in the default root file served by GitHub Pages:", before: "Entry file: ", after: "", answer: "index.html", hint: "index.html" } }
      ],
      finalExam: [
        { q: "Which command stages modified files for the next commit?", options: ["git save", "git add", "git push", "git init"], ans: 1 },
        { q: "Which command creates and switches to a new branch at once?", options: ["git checkout -b name", "git branch -d name", "git merge name", "git log name"], ans: 0 },
        { q: "What must be completely removed when resolving a merge conflict?", options: ["Comments", "Conflict markers (<<< === >>>)", "All CSS", "File extensions"], ans: 1 },
        { q: "Where can you check if GitHub Pages finished deploying?", options: ["Issues tab", "Actions tab", "Wiki tab", "Security tab"], ans: 1 }
      ]
    })
  };

  /* ---------- Utilities ---------- */
  const readJSON = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } };
  const writeJSON = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const escapeHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---------- Authentication ---------- */
  const getUsers = () => readJSON(KEYS.USERS, []);
  const getCurrentUser = () => { const e = localStorage.getItem(KEYS.SESSION); return e ? (getUsers().find((u) => u.email === e) || null) : null; };
  const getBucket = () => { const u = getCurrentUser(); return u ? u.email : "__guest__"; };

  function mergeGuest(email) {
    const p = readJSON(KEYS.PROGRESS, {});
    if (p.__guest__) {
      p[email] = p[email] || {};
      Object.keys(p.__guest__).forEach((cid) => {
        p[email][cid] = [...new Set([...(p[email][cid] || []), ...p.__guest__[cid]])];
      });
      writeJSON(KEYS.PROGRESS, p);
    }
    const ex = readJSON(KEYS.EXAMS, {});
    if (ex.__guest__) {
      ex[email] = { ...ex.__guest__, ...(ex[email] || {}) };
      writeJSON(KEYS.EXAMS, ex);
    }
  }

  function signUp({ name, email, password, goal }) {
    const cleanEmail = email.trim().toLowerCase(), cleanName = name.trim();
    if (cleanName.length < 2) return { ok: false, error: "Please enter your full name (2+ characters)." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) return { ok: false, error: "Please enter a valid email address." };
    if (!password || password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) return { ok: false, error: "Email already registered. Please log in." };
    const user = { name: cleanName, email: cleanEmail, password, goal: goal || "Full-Stack Developer", joinedAt: new Date().toISOString() };
    users.push(user);
    writeJSON(KEYS.USERS, users);
    localStorage.setItem(KEYS.SESSION, cleanEmail);
    mergeGuest(cleanEmail);
    return { ok: true, user };
  }

  function login({ email, password }) {
    const found = getUsers().find((u) => u.email === email.trim().toLowerCase() && u.password === password);
    if (!found) return { ok: false, error: "Invalid email or password." };
    localStorage.setItem(KEYS.SESSION, found.email);
    mergeGuest(found.email);
    return { ok: true, user: found };
  }

  function loginDemo() {
    const demoEmail = "demo@paadasalai.edu";
    const users = getUsers();
    if (!users.some((u) => u.email === demoEmail)) {
      users.push({ name: "Aashid Demo", email: demoEmail, password: "password123", goal: "EEE & Full-Stack", joinedAt: new Date().toISOString() });
      writeJSON(KEYS.USERS, users);
      const p = readJSON(KEYS.PROGRESS, {});
      p[demoEmail] = {
        python: ["py-1", "py-2", "py-3", "py-4", "py-5"], // 100% with exam below
        java: ["jv-1", "jv-2", "jv-3", "jv-4", "jv-5"],   // 80% ready for cert
        iot: ["iot-1", "iot-2", "iot-3", "iot-4"],        // 64%
        js: ["js-1", "js-2"]
      };
      writeJSON(KEYS.PROGRESS, p);
      const ex = readJSON(KEYS.EXAMS, {});
      ex[demoEmail] = { python: { passed: true, score: 4, total: 4, pct: 100 } };
      writeJSON(KEYS.EXAMS, ex);
    }
    localStorage.setItem(KEYS.SESSION, demoEmail);
    return { ok: true, user: getCurrentUser() };
  }

  function logout() { localStorage.removeItem(KEYS.SESSION); window.location.href = "index.html"; }

  /* ---------- 0%–100% Progress Track Engine (5 Modules = 80%, Final Exam = 20%) ---------- */
  function getCourseProgress(courseId) {
    const c = COURSES[courseId];
    if (!c) return null;
    const key = getBucket();
    const doneIds = new Set((readJSON(KEYS.PROGRESS, {})[key] || {})[courseId] || []);
    const examRec = (readJSON(KEYS.EXAMS, {})[key] || {})[courseId] || null;

    const totalModules = c.modules.length;
    const completedModules = c.modules.filter((m) => doneIds.has(m.id)).length;
    const modulePct = Math.round((completedModules / totalModules) * 80); // Max 80% from modules
    const finalPassed = !!(examRec && examRec.passed);
    const examPct = finalPassed ? 20 : 0; // Final Exam adds the remaining 20% to reach 100%
    const pct = Math.min(100, modulePct + examPct);
    const eligible = pct >= CERT_THRESHOLD; // 80% unlocks certification
    const pctToCert = Math.max(0, CERT_THRESHOLD - pct);
    const pctToFull = Math.max(0, 100 - pct);

    return {
      courseId, doneIds, completed: completedModules, total: totalModules,
      modulePct, finalPassed, examRec, examPct, pct,
      thresholdPct: CERT_THRESHOLD, eligible, pctToCert, pctToFull
    };
  }

  function setModuleDone(courseId, moduleId, isDone) {
    const all = readJSON(KEYS.PROGRESS, {}), key = getBucket();
    all[key] = all[key] || {};
    const set = new Set(all[key][courseId] || []);
    isDone ? set.add(moduleId) : set.delete(moduleId);
    all[key][courseId] = [...set];
    writeJSON(KEYS.PROGRESS, all);
    return getCourseProgress(courseId);
  }

  function toggleModuleDone(courseId, moduleId) {
    return setModuleDone(courseId, moduleId, !getCourseProgress(courseId).doneIds.has(moduleId));
  }

  function saveFinalExamResult(courseId, score, total) {
    const pct = Math.round((score / total) * 100);
    const passed = pct >= 60;
    const all = readJSON(KEYS.EXAMS, {}), key = getBucket();
    all[key] = all[key] || {};
    all[key][courseId] = { score, total, pct, passed, takenAt: new Date().toISOString() };
    writeJSON(KEYS.EXAMS, all);
    return all[key][courseId];
  }

  function getOverallStats() {
    const ids = Object.keys(COURSES);
    let totalModules = 0, totalCompleted = 0, pctSum = 0, eligibleCourses = 0, fullMastery = 0;
    ids.forEach((id) => {
      const p = getCourseProgress(id);
      totalModules += p.total;
      totalCompleted += p.completed;
      pctSum += p.pct;
      if (p.eligible) eligibleCourses++;
      if (p.pct === 100) fullMastery++;
    });
    return {
      totalCourses: ids.length,
      totalModules,
      totalCompleted,
      overallPct: ids.length ? Math.round(pctSum / ids.length) : 0,
      eligibleCourses,
      fullMastery,
      issuedCerts: getUserCertificates().length
    };
  }

  /* ---------- Certificates ---------- */
  const getUserCertificates = () => readJSON(KEYS.CERTS, {})[getBucket()] || [];
  const getCertificateForCourse = (cid) => getUserCertificates().find((c) => c.courseId === cid) || null;

  function issueCertificate({ courseId, fullName, email, institution, paymentMethod, amountPaid }) {
    const c = COURSES[courseId], p = getCourseProgress(courseId);
    const all = readJSON(KEYS.CERTS, {}), key = getBucket();
    all[key] = all[key] || [];
    const cert = {
      credentialId: `PAADA-${new Date().getFullYear()}-${c.code}-${Math.floor(100000 + Math.random() * 900000)}`,
      courseId, courseTitle: c.title, fullName: fullName.trim(), email: email.trim(),
      institution: (institution || "Paadasalai Academy").trim(),
      completionPct: p.pct, modulesCompleted: `${p.completed}/${p.total} + Final ${p.finalPassed ? "Passed" : "Optional"}`,
      paymentMethod, amountPaid,
      issuedDate: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    };
    const idx = all[key].findIndex((x) => x.courseId === courseId);
    idx >= 0 ? (all[key][idx] = cert) : all[key].push(cert);
    writeJSON(KEYS.CERTS, all);
    return cert;
  }

  /* ---------- Support, Suggestions & Roadmap Store ---------- */
  function saveSupportEntry(entry) {
    const list = readJSON(KEYS.SUPPORT, []);
    const item = { id: "TKT-" + Math.floor(10000 + Math.random() * 90000), ...entry, createdAt: new Date().toLocaleString() };
    list.unshift(item);
    writeJSON(KEYS.SUPPORT, list);
    return item;
  }
  const getSupportEntries = () => readJSON(KEYS.SUPPORT, []);
  const getRoadmapVotes = () => readJSON(KEYS.VOTES, { "rm-1": 42, "rm-2": 36, "rm-3": 29, "rm-4": 51, "rm-5": 24 });
  function upvoteRoadmap(id) {
    const v = getRoadmapVotes();
    v[id] = (v[id] || 0) + 1;
    writeJSON(KEYS.VOTES, v);
    return v[id];
  }

  /* ---------- Universal Inclusive Accessibility & Dyslexia Engine ---------- */
  const DEFAULT_A11Y = { dyslexia: false, theme: "default", fontScale: 100, ruler: false, reduceMotion: false };
  const getA11y = () => ({ ...DEFAULT_A11Y, ...readJSON(KEYS.A11Y, {}) });

  function applyA11y(prefs) {
    const r = document.documentElement;
    r.dataset.a11yDyslexia = prefs.dyslexia ? "on" : "off";
    r.dataset.a11yTheme = prefs.theme || "default";
    r.dataset.a11yMotion = prefs.reduceMotion ? "reduced" : "normal";
    r.style.fontSize = `${Math.min(135, Math.max(90, prefs.fontScale || 100))}%`;
    const rulerEl = document.getElementById("paada-reading-ruler");
    if (rulerEl) rulerEl.style.display = prefs.ruler ? "block" : "none";
    writeJSON(KEYS.A11Y, prefs);
  }

  function speakText(text, rate = 1) {
    if (!("speechSynthesis" in window)) return false;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate = rate;
    u.lang = "en-US";
    window.speechSynthesis.speak(u);
    return true;
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function initAccessibility() {
    // Load Dyslexia-friendly Google Fonts (Atkinson Hyperlegible & Lexend) gracefully
    if (!document.getElementById("paada-a11y-fonts")) {
      const link = document.createElement("link");
      link.id = "paada-a11y-fonts";
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Lexend:wght@400;600;700&display=swap";
      document.head.appendChild(link);
    }

    // Inject Skip-to-Content link
    if (!document.querySelector(".skip-link")) {
      const skip = document.createElement("a");
      skip.href = "#main-content";
      skip.className = "skip-link no-print";
      skip.textContent = "Skip to main content";
      document.body.prepend(skip);
    }

    // Inject Reading Ruler
    if (!document.getElementById("paada-reading-ruler")) {
      const ruler = document.createElement("div");
      ruler.id = "paada-reading-ruler";
      ruler.className = "reading-ruler no-print";
      ruler.setAttribute("aria-hidden", "true");
      document.body.appendChild(ruler);
      window.addEventListener("mousemove", (e) => { ruler.style.top = `${e.clientY - 22}px`; });
      window.addEventListener("touchmove", (e) => { if (e.touches[0]) ruler.style.top = `${e.touches[0].clientY - 22}px`; }, { passive: true });
    }

    // Inject Floating Accessibility Button + Studio Drawer
    if (!document.getElementById("paada-a11y-fab")) {
      const wrap = document.createElement("div");
      wrap.className = "no-print";
      wrap.innerHTML = `
        <button type="button" id="paada-a11y-fab" class="a11y-fab" aria-label="Open Accessibility and Dyslexia Settings" aria-expanded="false">
          <span aria-hidden="true">♿</span> <span>Accessibility</span>
        </button>
        <aside id="paada-a11y-drawer" class="a11y-drawer" role="dialog" aria-label="Accessibility and Dyslexia Studio" aria-hidden="true">
          <div class="a11y-drawer-head">
            <div>
              <strong style="font-size:1.05rem;">Inclusive Reading Studio</strong>
              <div style="font-size:.78rem;opacity:.8;">Tailored for Dyslexia, Low Vision &amp; Focus</div>
            </div>
            <button type="button" class="w3-close-btn" id="a11y-close-btn" aria-label="Close accessibility menu">✕</button>
          </div>

          <div class="a11y-section">
            <label class="a11y-toggle-row">
              <span><strong>Dyslexia-Friendly Mode</strong><small>Lexend / Atkinson font, wide spacing &amp; soft cream glare reduction</small></span>
              <input type="checkbox" id="a11y-dyslexia">
            </label>
            <label class="a11y-toggle-row">
              <span><strong>Reading Focus Ruler</strong><small>Highlighted guide follows your cursor line by line</small></span>
              <input type="checkbox" id="a11y-ruler">
            </label>
            <label class="a11y-toggle-row">
              <span><strong>Reduce Motion</strong><small>Stops animations and smooth scrolling</small></span>
              <input type="checkbox" id="a11y-motion">
            </label>
          </div>

          <div class="a11y-section">
            <div class="a11y-label">Visual Contrast &amp; Theme</div>
            <div class="a11y-theme-grid">
              <button type="button" class="a11y-chip" data-theme-pick="default">Default</button>
              <button type="button" class="a11y-chip" data-theme-pick="cream">Soft Cream</button>
              <button type="button" class="a11y-chip" data-theme-pick="dark">Dark Mode</button>
              <button type="button" class="a11y-chip" data-theme-pick="high-contrast">High Contrast</button>
            </div>
          </div>

          <div class="a11y-section">
            <div class="a11y-label">Text Size: <span id="a11y-size-val">100%</span></div>
            <div class="a11y-size-row">
              <button type="button" class="a11y-chip" id="a11y-dec">A−</button>
              <button type="button" class="a11y-chip" id="a11y-reset-size">100%</button>
              <button type="button" class="a11y-chip" id="a11y-inc">A+</button>
            </div>
          </div>

          <div class="a11y-section">
            <div class="a11y-label">Screen &amp; Page Read Aloud (Text-to-Speech)</div>
            <div class="a11y-size-row">
              <button type="button" class="w3-pill-btn w3-btn-green" id="a11y-speak-btn" style="flex:1;">🔊 Read Page</button>
              <button type="button" class="w3-pill-btn w3-btn-light" id="a11y-stop-btn">⏹ Stop</button>
            </div>
          </div>

          <button type="button" class="w3-pill-btn w3-btn-light" id="a11y-reset-all" style="width:100%;margin-top:.5rem;">Reset All Preferences</button>
        </aside>
      `;
      document.body.appendChild(wrap);

      const fab = document.getElementById("paada-a11y-fab");
      const drawer = document.getElementById("paada-a11y-drawer");
      const syncUI = () => {
        const p = getA11y();
        document.getElementById("a11y-dyslexia").checked = p.dyslexia;
        document.getElementById("a11y-ruler").checked = p.ruler;
        document.getElementById("a11y-motion").checked = p.reduceMotion;
        document.getElementById("a11y-size-val").textContent = `${p.fontScale}%`;
        drawer.querySelectorAll("[data-theme-pick]").forEach((b) => b.classList.toggle("is-active", b.dataset.themePick === p.theme));
        applyA11y(p);
      };

      const toggleDrawer = (open) => {
        const show = typeof open === "boolean" ? open : !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", show);
        fab.setAttribute("aria-expanded", String(show));
        drawer.setAttribute("aria-hidden", String(!show));
      };

      fab.addEventListener("click", () => toggleDrawer());
      document.getElementById("a11y-close-btn").addEventListener("click", () => toggleDrawer(false));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleDrawer(false); });

      document.getElementById("a11y-dyslexia").addEventListener("change", (e) => {
        const p = getA11y();
        p.dyslexia = e.target.checked;
        if (p.dyslexia && p.theme === "default") p.theme = "cream";
        applyA11y(p); syncUI();
      });
      document.getElementById("a11y-ruler").addEventListener("change", (e) => { const p = getA11y(); p.ruler = e.target.checked; applyA11y(p); syncUI(); });
      document.getElementById("a11y-motion").addEventListener("change", (e) => { const p = getA11y(); p.reduceMotion = e.target.checked; applyA11y(p); syncUI(); });

      drawer.querySelectorAll("[data-theme-pick]").forEach((b) => b.addEventListener("click", () => {
        const p = getA11y(); p.theme = b.dataset.themePick; applyA11y(p); syncUI();
      }));

      document.getElementById("a11y-dec").addEventListener("click", () => { const p = getA11y(); p.fontScale = Math.max(90, p.fontScale - 10); applyA11y(p); syncUI(); });
      document.getElementById("a11y-inc").addEventListener("click", () => { const p = getA11y(); p.fontScale = Math.min(135, p.fontScale + 10); applyA11y(p); syncUI(); });
      document.getElementById("a11y-reset-size").addEventListener("click", () => { const p = getA11y(); p.fontScale = 100; applyA11y(p); syncUI(); });

      document.getElementById("a11y-speak-btn").addEventListener("click", () => {
        const main = document.querySelector("main") || document.getElementById("main-content") || document.body;
        speakText(main.innerText.slice(0, 2200), getA11y().dyslexia ? 0.9 : 1.0);
      });
      document.getElementById("a11y-stop-btn").addEventListener("click", stopSpeech);
      document.getElementById("a11y-reset-all").addEventListener("click", () => { stopSpeech(); applyA11y({ ...DEFAULT_A11Y }); syncUI(); });

      syncUI();
    } else {
      applyA11y(getA11y());
    }
  }

  /* ---------- Header Auth Controls ---------- */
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
          <span class="user-avatar" aria-hidden="true">${escapeHtml(initials)}</span>
          <span>${escapeHtml(user.name.split(" ")[0])}</span>
        </div>
        <button type="button" class="w3-pill-btn w3-btn-light" id="paada-logout-btn">Log Out</button>
      `;
      document.getElementById("paada-logout-btn").addEventListener("click", logout);
    }
  }

  window.Paadasalai = {
    COURSES, CERT_THRESHOLD, escapeHtml, getCourseThumbUrl,
    getCurrentUser, signUp, login, loginDemo, logout,
    getCourseProgress, setModuleDone, toggleModuleDone, saveFinalExamResult, getOverallStats,
    getUserCertificates, getCertificateForCourse, issueCertificate,
    saveSupportEntry, getSupportEntries, getRoadmapVotes, upvoteRoadmap,
    initAccessibility, speakText, stopSpeech, renderAuthControls
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initAccessibility);
  else initAccessibility();
})();