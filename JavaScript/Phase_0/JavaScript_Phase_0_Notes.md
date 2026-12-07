# JavaScript Notes — Phase 0: Foundations

**Covers:** 0.1 Programming · 0.2 Programming Languages · 0.3 Intro to JavaScript · 0.4 JS vs Java · 0.5 JS vs TypeScript · 0.6 Use Cases · 0.7 Client vs Server · 0.8 JavaScript Engine · 0.9 ECMAScript

**Goal of this phase:** Understand *what* JavaScript is, *where* it runs, *who* defines it, and *what* executes it, before writing serious code.

---

## Table of Contents

1. [What is Programming?](#01--what-is-programming)
2. [What is a Programming Language?](#02--what-is-a-programming-language)
3. [Introduction to JavaScript](#03--introduction-to-javascript)
4. [JavaScript vs Java](#04--javascript-vs-java)
5. [JavaScript vs TypeScript](#05--javascript-vs-typescript)
6. [JavaScript Use Cases](#06--javascript-use-cases)
7. [Client-Side vs Server-Side JavaScript](#07--client-side-vs-server-side-javascript)
8. [JavaScript Engine](#08--javascript-engine)
9. [ECMAScript](#09--ecmascript)
10. [Big Picture: How Everything Connects](#big-picture-how-everything-connects)
11. [Common Mistakes & Misconceptions](#common-mistakes--misconceptions)
12. [Interview Questions](#interview-questions)
13. [Practice Tasks](#practice-tasks)
14. [Revision Sheet](#revision-sheet)
15. [Completion Checklist](#completion-checklist)

---

# 0.1 — What is Programming?

## Definition

**Programming** is the process of writing instructions that tell a computer how to perform a task or solve a problem.

A computer is extremely fast but has **no common sense**. It does exactly what it is told, nothing more and nothing less. So the programmer must break a problem into precise, ordered steps.

## Everyday analogy: a recipe

| Cooking | Programming |
|---|---|
| Recipe | Program |
| Ingredients | Input / data |
| Steps in order | Instructions / algorithm |
| Finished dish | Output |
| Chef who follows it | Computer |

If the recipe says "add salt" without saying how much, a human guesses. A computer cannot guess. Programming is the skill of removing ambiguity.

## Example: adding two numbers

Logical steps:

1. Take the first number.
2. Take the second number.
3. Add them.
4. Display the result.

```javascript
let a = 10;
let b = 20;

let sum = a + b;

console.log(sum); // 30
```

## The input → process → output model

Almost every program follows this shape.

```text
INPUT  ──►  PROCESS  ──►  OUTPUT
(data)      (logic)       (result)
```

| Program | Input | Process | Output |
|---|---|---|---|
| Calculator | Two numbers | Add them | Sum |
| Login page | Email + password | Check against database | Success or error |
| Weather app | City name | Fetch from weather API | Temperature |

## Key terms

| Term | Meaning | Example |
|---|---|---|
| **Program** | A set of instructions that performs a task | A calculator app |
| **Programmer** | Person who writes, tests, debugs, and maintains programs | You |
| **Algorithm** | A finite sequence of well-defined steps to solve a problem | Steps to find the largest number in a list |
| **Bug** | A defect that causes wrong or unexpected behavior | `10 - 5` shows `15` |
| **Debugging** | Finding, analyzing, and fixing bugs | Using `console.log` to trace values |
| **Software** | A collection of programs and related components | Instagram, VS Code |
| **Syntax** | The grammar rules of a language | Missing a bracket breaks the program |
| **Logic** | The reasoning behind the steps | "If balance < amount, reject" |

## Algorithm vs program

- An **algorithm** is the *idea* (language independent).
- A **program** is the algorithm *written in a specific language*.

**Algorithm: find the larger of two numbers**

1. Read `a` and `b`.
2. If `a` is greater than `b`, the answer is `a`.
3. Otherwise, the answer is `b`.

**Program (JavaScript):**

```javascript
function larger(a, b) {
  if (a > b) return a;
  return b;
}

console.log(larger(7, 12)); // 12
```

## Two kinds of errors (preview)

| Kind | When it appears | Example |
|---|---|---|
| **Syntax error** | Before/when code starts running | `console.log("hi"` (missing `)`) |
| **Logic error** | Code runs but gives a wrong answer | Using `a - b` when you meant `a + b` |

Logic errors are harder to catch because the computer sees nothing "wrong".

## Real-world example: ATM withdrawal

1. User inserts card.
2. System verifies the card.
3. User enters PIN.
4. System validates PIN.
5. User enters withdrawal amount.
6. System checks available balance.
7. Money is dispensed.
8. Account balance is updated.

Notice the hidden decisions. What if the PIN is wrong three times? What if the balance is too low? What if the machine has no cash? A good programmer thinks about these **edge cases**, not just the happy path.

## Mini example: the ATM check in code

```javascript
let balance = 5000;
let withdrawAmount = 7000;

if (withdrawAmount <= balance) {
  balance = balance - withdrawAmount;
  console.log("Collect your cash. Balance:", balance);
} else {
  console.log("Insufficient balance");
}
// Insufficient balance
```

## Key takeaway

> Programming means converting a problem into a precise sequence of instructions a computer can execute. **Think first, code second.**

---

# 0.2 — What is a Programming Language?

## Definition

A **programming language** is a formal language with strict rules, used to write instructions that a computer can process and execute.

- Humans use natural languages (English, Hindi). They are flexible and ambiguous.
- Computers ultimately execute **machine instructions** (binary).
- Programming languages sit in between: readable by humans, convertible into something a machine can run.

## Levels of programming languages

```text
High-level   (JavaScript, Python, Java)    ← easy for humans
     │
Assembly     (MOV, ADD)                    ← symbolic
     │
Machine code (10110000 01100001)           ← what the CPU executes
```

### 1. Machine language

Binary instructions (0s and 1s) that the processor understands directly.

```text
10110000 01100001
```

- Fastest to execute, no translation needed.
- Extremely hard for humans to read or maintain.
- Specific to a CPU architecture.

### 2. Assembly language

Symbolic names replace raw binary. An **assembler** converts it to machine code.

```asm
MOV AX, 10
ADD AX, 20
```

- Still very close to hardware.
- Tied to a CPU family (x86 assembly differs from ARM assembly).

### 3. High-level languages

Designed for humans: readable, portable, and they hide hardware details such as registers and (mostly) memory management.

Examples: C++, Java, JavaScript, Python, C#.

```javascript
let sum = 10 + 20;
console.log(sum);
```

One line like this can turn into many machine instructions. Something has to do that translation. That is the job of a compiler, an interpreter, or a combination of both.

## Programming paradigms (styles of programming)

A **paradigm** is a way of organizing code.

| Paradigm | Core idea | Example language |
|---|---|---|
| **Procedural** | Organize code into procedures/functions that run step by step | C |
| **Object-Oriented (OOP)** | Organize code around objects that hold data and behavior | Java, C++, JavaScript |
| **Functional** | Build programs from functions, avoid changing data | Haskell, Scala, JavaScript |

Many languages are **multi-paradigm**. JavaScript supports all three.

### The same task in three styles (JavaScript)

Task: double every number in a list.

```javascript
const nums = [1, 2, 3];

// Procedural: step-by-step with a loop
const doubled1 = [];
for (let i = 0; i < nums.length; i++) {
  doubled1.push(nums[i] * 2);
}

// Functional: transform with a function
const doubled2 = nums.map(n => n * 2);

// Object-oriented: data and behavior bundled together
class NumberList {
  constructor(items) { this.items = items; }
  doubleAll() { return this.items.map(n => n * 2); }
}
const doubled3 = new NumberList(nums).doubleAll();

console.log(doubled1, doubled2, doubled3); // all [2, 4, 6]
```

## Compiler vs interpreter

| | Compiler | Interpreter |
|---|---|---|
| What it does | Translates source code into another form (machine code or bytecode) **before** execution | Reads and executes instructions **during** execution |
| Analogy | Translate a whole book first, then read the translation | A live translator speaking sentence by sentence |
| Startup | Slower (compile step first) | Faster to start |
| Speed at runtime | Usually faster | Usually slower |
| Error detection | Many errors caught before running | Errors may appear only when that line runs |
| Examples | C++, Rust, Go toolchains | Classic Python, early JavaScript |

### Important nuance (this is the part most beginners miss)

The "compiled vs interpreted" split is a **simplification**. It is a property of the *implementation*, not the language itself.

- Java: compiled to **bytecode**, then run on the JVM, which can also JIT-compile it.
- JavaScript in V8: parsed, interpreted to bytecode, and hot code is **JIT-compiled** to machine code.

Modern runtimes **combine both** techniques. We will see this again in 0.8.

---

# 0.3 — Introduction to JavaScript

## What is JavaScript?

> JavaScript is a **high-level, dynamically typed, multi-paradigm** programming language, originally built to make web pages interactive, and now used almost everywhere.

It is **standardized** through ECMAScript (see 0.9) and runs in browsers and in runtimes such as Node.js.

## Short history (good for interviews)

| Year | Event |
|---|---|
| 1995 | Brendan Eich creates the language at **Netscape** in about 10 days. Early names: *Mocha*, then *LiveScript*, then **JavaScript** |
| 1997 | First ECMAScript standard (ES1) |
| 2009 | **ES5** is widely adopted; **Node.js** is released (JS on the server) |
| 2015 | **ES6 / ES2015**: the big modernization (`let`, `const`, classes, arrow functions, Promises, modules) |
| 2015 onward | A new ECMAScript edition **every year** |

The name "JavaScript" was partly a marketing decision, which is why it is confused with Java (see 0.4).

## Why was JavaScript created?

Early websites were **static**: you loaded a page and could only read it. JavaScript made pages **dynamic**:

- Respond to user actions (clicks, typing, scrolling)
- Validate forms before sending them
- Change page content without reloading
- Build interactive UI components
- Talk to servers in the background

Today it also powers backend servers, mobile apps, desktop apps, and tooling.

## Basic example

```javascript
let name = "Rahul";
let age = 21;

console.log(name); // Rahul
console.log(age);  // 21
```

## Core characteristics

### 1. High-level language

JavaScript hides low-level machine details. You do not manually allocate or free memory; a **garbage collector** handles it.

```javascript
let user = { name: "Asha" };
user = null; // Old object becomes unreachable; the engine cleans it up later
```

### 2. Dynamically typed

The **type is checked at runtime**, not declared in advance. A variable can hold different types of values over time.

```javascript
let x = 10;          // number
x = "Hello";         // string
x = true;            // boolean
x = [10, 20, 30];    // array (object)
```

**Precise wording:** *values* have types; *variables* don't. Dynamic typing means the same variable can refer to values of different types at different times. You can check a value's type with `typeof`:

```javascript
console.log(typeof 42);        // "number"
console.log(typeof "hi");      // "string"
console.log(typeof true);      // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof {});        // "object"
console.log(typeof null);      // "object"  ← a famous historical quirk, covered in Phase 1
```

#### Dynamic typing: advantage and danger

| Advantage | Risk |
|---|---|
| Fast to write, flexible | Type bugs show up only at runtime |
| Less boilerplate | Harder to maintain in large codebases |

**Real-world bug example: e-commerce price**

```javascript
let productPrice = 500;
productPrice = "Free";            // Allowed!

let total = productPrice * 2;
console.log(total);               // NaN: the app silently breaks
```

JavaScript did not stop you. This is why **validation, testing, and TypeScript** (0.5) matter.

#### Another classic surprise

```javascript
console.log("5" + 3); // "53"  (string concatenation)
console.log("5" - 3); // 2     (numeric subtraction)
```

JavaScript automatically converts types (**coercion**). Powerful but surprising; Phase 1 covers it fully.

### 3. Multi-paradigm

Supports procedural, object-oriented, and functional programming (see the example in 0.2).

### 4. Event-driven

JavaScript can wait for something to happen (click, network response, timer) and then run a function in response.

```javascript
button.addEventListener("click", function () {
  console.log("Button clicked");
});
```

On the server the same idea appears with incoming requests:

```javascript
server.on("request", (req, res) => {
  res.end("Hello");
});
```

### 5. Single-threaded execution model (in typical environments)

On the main thread, JavaScript runs **one piece of code at a time**. Long tasks can block everything else.

Yet JavaScript still handles things like timers and network calls without freezing the program, thanks to the **event loop** and asynchronous APIs.

```javascript
console.log("1: start");

setTimeout(() => console.log("3: after timer"), 0);

console.log("2: end");

// Output order: 1, 2, 3
```

Even with a 0 ms delay, the timer callback runs **after** the current code finishes. We study why in Phase 8 (Event Loop). For now, remember: **single-threaded does not mean it can't do things asynchronously.**

### 6. Interpreted/JIT-compiled and garbage collected

Executed by an engine that uses interpretation + JIT compilation (see 0.8) and manages memory automatically.

### 7. Prototype-based object system

Objects can inherit directly from other objects. The `class` keyword in modern JavaScript is a cleaner syntax built **on top of** this prototype system (Phase 6).

---

# 0.4 — JavaScript vs Java

> Java is to JavaScript what **car is to carpet**: similar names, completely unrelated things. Both have C-like syntax, which adds to the confusion.

## Comparison table

| Feature | JavaScript | Java |
|---|---|---|
| Typing | Dynamic | Static |
| Main environments | Browser, Node.js, other JS runtimes | JVM (Java Virtual Machine) |
| Execution | JS engine/runtime (interpretation + JIT) | Compiled to bytecode, run on the JVM |
| Object model | Prototype-based (supports `class` syntax) | Class-based |
| Common usage | Web frontend, backend, scripting, real-time apps | Enterprise backend, Android ecosystem, large systems |
| Syntax style | C-like | C-like |
| Memory management | Garbage collected | Garbage collected |
| Type errors found | Mostly at runtime | Mostly at compile time |
| Concurrency model | Single-threaded main thread + event loop | Multi-threaded |

## Typing in action

**JavaScript**

```javascript
let age = 21;
age = "Twenty One";
console.log(age); // Twenty One
```

**Java**

```java
public class Main {
    public static void main(String[] args) {
        int age = 21;
        age = "Twenty One"; // ❌ Compile-time error: String cannot be assigned to int
    }
}
```

In Java the **declared type** (`int`) restricts the variable. In JavaScript the variable has no declared type.

## Same program, both languages

**JavaScript**

```javascript
function square(n) {
  return n * n;
}
console.log(square(5)); // 25
```

**Java**

```java
public class Main {
    static int square(int n) {
        return n * n;
    }
    public static void main(String[] args) {
        System.out.println(square(5)); // 25
    }
}
```

Java needs the class, `static`, return type, and parameter type. JavaScript needs none of that, which is less ceremony but also fewer safety checks.

## Which to use when?

| Choose JavaScript for | Choose Java for |
|---|---|
| Interactive websites | Large enterprise systems |
| REST APIs with Node.js | Banking/finance backends |
| Real-time apps (chat, live updates) | Android ecosystem (alongside Kotlin) |
| Rapid prototyping | Strongly typed, multi-threaded services |

## Key takeaway

> Java and JavaScript are **separate languages** with different designs, runtimes, and use cases. The name similarity is historical and misleading.

---

# 0.5 — JavaScript vs TypeScript

## What is TypeScript?

**TypeScript (TS)** is a language developed by Microsoft that **builds on JavaScript** by adding a **static type system** and other tooling features.

- Every valid JavaScript program is also valid TypeScript syntactically (TS is a **superset**), though the type checker may then flag issues.
- Browsers and Node.js do **not** run TypeScript directly. It is converted to JavaScript first.
- Types exist **only during development**. They are erased in the output JavaScript.

## Same idea in both languages

**JavaScript: allowed, bug found later**

```javascript
let age = 21;
age = "Twenty One";
console.log(age);
```

**TypeScript: error found immediately, in the editor**

```typescript
let age: number = 21;
age = "Twenty One"; // ❌ Type 'string' is not assignable to type 'number'
```

## Type annotations

A **type annotation** states the expected type.

```typescript
let username: string = "Rahul";
let age: number = 21;
let isStudent: boolean = true;
```

TypeScript can also **infer** types, so you do not always write them:

```typescript
let city = "Delhi"; // TS infers: string
city = 5;           // ❌ Error
```

## Where TypeScript helps: function contracts

**JavaScript: nothing stops bad calls**

```javascript
function area(width, height) {
  return width * height;
}
console.log(area(5, "ten")); // NaN (runtime surprise)
```

**TypeScript: the contract is enforced**

```typescript
function area(width: number, height: number): number {
  return width * height;
}
area(5, "ten"); // ❌ Error before the program even runs
```

## From TypeScript to execution

```text
TypeScript source (.ts)
        │
        ▼
Type checking + compilation (tsc, or a build tool)
        │
        ▼
JavaScript output (.js)   ← types are removed
        │
        ▼
JavaScript runtime (browser / Node.js)
```

## Comparison table

| Feature | JavaScript | TypeScript |
|---|---|---|
| Type system | Dynamic | Static type checking |
| Type annotations | Not built in | Supported |
| Runs directly in browser/Node | Yes | No, must become JavaScript first |
| Error detection | Many errors at runtime | Many type errors during development |
| Tooling | Good | Excellent (autocomplete, safe refactoring) |
| Learning curve | Lower | Higher (JS + types) |
| Relationship | Base language | Builds on JavaScript |

## Important clarification

> TypeScript **does not eliminate runtime bugs.** Types disappear at runtime, so data coming from outside (API responses, user input, files) still needs **runtime validation**, plus testing and correct logic.

```typescript
interface User { name: string }

// The API might actually return something else. TS can't know at runtime.
const user = JSON.parse(responseText) as User;
```

## When to use which

| Use JavaScript for | Use TypeScript for |
|---|---|
| Learning fundamentals (you are here) | Large codebases |
| Small scripts | Team projects |
| Quick prototypes | Complex backend services |
| Simple browser code | Long-lived, maintainable apps |

> **Learning path:** master JavaScript first. TypeScript is JavaScript plus types; without JS fundamentals TypeScript will not make sense. It comes in Phase 18.

---

# 0.6 — JavaScript Use Cases

JavaScript is one of the few languages that can run **everywhere**: browser, server, phone, desktop.

## 1. Frontend development

**Frontend** = the part users see and interact with.

| Technology | Role |
|---|---|
| HTML | **Structure** (what is on the page) |
| CSS | **Style** (how it looks) |
| JavaScript | **Behavior** (what it does) |

Analogy: HTML is the skeleton, CSS is the clothes, JavaScript is the muscles.

```html
<button id="buyBtn">Buy Now</button>

<script>
  const button = document.getElementById("buyBtn");

  button.addEventListener("click", function () {
    alert("Product added to cart!");
  });
</script>
```

Popular frontend libraries/frameworks: React, Vue, Angular, Svelte (all built on JavaScript).

## 2. Backend development

JavaScript can run on a server using **Node.js**.

Typical backend responsibilities:

- Build APIs
- Authentication and authorization
- Database operations
- Business logic
- File handling
- Networking
- Background job processing

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from backend!");
});

server.listen(3000);
console.log("Server running on port 3000");
```

Tools you will meet later: Express.js, NestJS, Fastify.

## 3. Full-stack development

**Full-stack** = frontend + backend + database + deployment.

| Layer | Example technology |
|---|---|
| Frontend | HTML, CSS, JavaScript, React |
| Backend | Node.js, Express.js |
| Database | PostgreSQL, MongoDB |
| Cache | Redis |
| API style | REST, GraphQL |
| Deployment | Docker, cloud platforms |

A big advantage: **one language across the whole stack**, so concepts, validation logic, and even code can be shared.

## 4. Mobile applications

Frameworks such as **React Native** let you build mobile apps with JavaScript.

> React Native is a *framework built with JavaScript*, not a feature of the JavaScript language itself.

## 5. Desktop applications

**Electron** lets you build desktop apps using web technologies.

Examples: VS Code, Slack desktop app, Discord desktop app.

## 6. Real-time applications

JavaScript with Node.js and **WebSockets** handles live data well.

- Chat apps
- Live notifications
- Collaborative editing
- Multiplayer game communication
- Live dashboards

## 7. Automation and scripting

```javascript
// Example: list all files in the current folder (Node.js)
const fs = require("fs");
console.log(fs.readdirSync("."));
```

Used for build scripts, file processing, developer tooling, and task automation.

## 8. AI-integrated applications (relevant to your goal)

JavaScript backends commonly **call AI services/APIs**, handle streaming responses, build chat interfaces, and orchestrate workflows. Node.js's strength in I/O-heavy, event-driven work fits well here.

```javascript
// Conceptual example: a backend route that forwards a question to an AI service
app.post("/ask", async (req, res) => {
  const answer = await callAIService(req.body.question);
  res.json({ answer });
});
```

(`callAIService` is a placeholder. You will build real versions later.)

## 9. Serverless and edge computing

JavaScript functions can run on demand in cloud/edge platforms without managing servers.

## Important note

JavaScript is versatile, but not always the best tool.

| Problem | Often better choice |
|---|---|
| Heavy numeric/CPU-bound computation | C++, Rust, Go |
| Data science and ML training | Python |
| Low-level system programming | C, C++, Rust |

Knowing when **not** to use a tool is part of being a good engineer.

---

# 0.7 — Client-Side vs Server-Side JavaScript

## Core vocabulary

| Term | Meaning | Examples |
|---|---|---|
| **Client** | A device or application that **requests** a service | Chrome, Firefox, Safari, a mobile app |
| **Server** | A system that **receives requests** and returns responses | Node.js backend, web server, database server |

> The **client–server model**: clients ask, servers answer. The conversation uses **HTTP** (Phase 14).

## Client-side JavaScript

Runs **in the user's browser**.

Responsibilities:

- UI interactions
- Form validation (for user convenience)
- DOM manipulation
- Animations
- Handling browser events
- Sending requests to backend APIs

```javascript
const button = document.querySelector("button");

button.addEventListener("click", () => {
  console.log("Button clicked!");
});
```

Has access to browser APIs: `document`, `window`, `localStorage`, `fetch`.

## Server-side JavaScript

Runs **on a server** using Node.js (or Deno, Bun).

Responsibilities:

- Creating APIs
- Authentication
- Business logic
- Database operations
- File handling
- Server networking

```javascript
const fs = require("fs");

fs.readFile("data.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(data);
});
```

Has access to Node.js APIs: `fs`, `http`, `process`, `os`.

## What exists where

```javascript
// In a browser:
console.log(typeof window);   // "object"
console.log(typeof document); // "object"

// In Node.js:
console.log(typeof window);   // "undefined"  (no browser here!)
console.log(typeof process);  // "object"
```

Same language, **different environments, different available APIs**.

## Comparison table

| Feature | Client-side | Server-side |
|---|---|---|
| Runs in | Browser | Server runtime (Node.js, etc.) |
| Main purpose | User interface and interaction | Business logic and data processing |
| DOM / `window` | Available | **Not** available by default |
| `fs` / `process` | Not available | Available (Node.js) |
| Database access | Indirect, through APIs | Direct via database drivers |
| Visibility | Code is **visible** to the user | Code stays **private** on the server |
| Trust level | **Untrusted** (user can modify it) | Trusted |
| Example | Button click handler | Login API |

## Real-world example: login flow

```text
User
 │  types email + password
 ▼
Browser (client-side JS)
 │  validates the fields, sends HTTP POST /login
 ▼
Node.js backend (server-side JS)
 │  validates request, queries database
 ▼
Database
 │  returns the stored user + password hash
 ▼
Backend
 │  verifies password hash, creates session/token
 ▼
HTTP Response
 ▼
Browser shows "Welcome" or "Invalid credentials"
```

| Client does | Server does |
|---|---|
| Collect email and password | Validate the request |
| Quick validation (empty field? valid email format?) | Verify the password securely |
| Send the request | Query the database |
| Display the response | Generate session/token, return response |

## Security rule (very important)

> **Never trust the client.** Anyone can open DevTools, edit JavaScript, or send fake requests directly.

| Must stay on the server | Why |
|---|---|
| Password verification | Otherwise anyone can bypass it |
| Secret API keys | Client code is publicly visible |
| Authorization decisions | A user could change their own role in the browser |
| Database credentials | Would expose your whole database |

```javascript
// ❌ BAD: authorization decided in the browser
if (user.role === "admin") {
  showAdminPanel(); // The user can simply change user.role in DevTools
}

// ✅ GOOD: server checks every request
app.delete("/users/:id", (req, res) => {
  if (req.user.role !== "admin") return res.status(403).send("Forbidden");
  // ...proceed
});
```

**Client-side validation = convenience. Server-side validation = security. You need both.**

---

# 0.8 — JavaScript Engine

## Definition

A **JavaScript engine** is the software that **parses and executes** JavaScript code. Your source code is just text until an engine gives it meaning.

## Popular engines

| Engine | Used in | Made by |
|---|---|---|
| **V8** | Chrome, Edge, Node.js, Deno | Google |
| **SpiderMonkey** | Firefox | Mozilla |
| **JavaScriptCore** | Safari, Bun | Apple |

**V8** matters most for you: it powers Node.js, the runtime you will use for backend work.

## How an engine executes code

```javascript
const x = 10;
const y = 20;

console.log(x + y); // 30
```

### Step 1: Parsing

- The engine reads the source text and checks the **syntax**.
- It builds an internal structure called an **AST (Abstract Syntax Tree)**.

Simplified idea for `const x = 10;`:

```text
VariableDeclaration (const)
 └── Identifier: x
 └── Literal: 10
```

If syntax is invalid, parsing fails right here:

```javascript
const x = ;   // SyntaxError: Unexpected token ';'
```

### Step 2: Interpretation and compilation

Modern engines mix both approaches:

1. An **interpreter** quickly converts the AST to **bytecode** and starts running it (fast startup).
2. The engine **monitors** the running code and finds **"hot" code** (functions called many times).
3. A **JIT (Just-In-Time) compiler** compiles hot code into optimized **machine code**.
4. If an optimization assumption turns out wrong, the engine can **de-optimize** and fall back.

In V8 the main pieces are **Ignition** (interpreter) and **TurboFan** (optimizing compiler), with extra tiers added over time.

```text
Source code
    │
    ▼
 Parser ──► AST
    │
    ▼
 Interpreter ──► Bytecode ──► (runs immediately)
    │
    ▼  (hot code detected)
 JIT Compiler ──► Optimized machine code
```

### Step 3: Execution

The engine runs the code using the **call stack** and **memory heap** (Phase 5 covers these deeply). Output: `30`.

### Step 4 (continuous): Garbage collection

The **garbage collector** frees memory used by objects that are no longer reachable.

## Key components

| Component | Role |
|---|---|
| **Parser** | Reads source code and checks syntax |
| **AST** | Tree representation of the code's structure |
| **Interpreter** | Executes code quickly via bytecode |
| **JIT compiler** | Compiles frequently used code to fast machine code |
| **Call stack** | Tracks which function is currently running |
| **Memory heap** | Stores objects and data |
| **Garbage collector** | Reclaims memory no longer needed |

## Engine vs runtime vs browser

This is the most commonly confused trio.

| Concept | What it is | Example |
|---|---|---|
| **Engine** | Executes JavaScript *language* code | V8 |
| **Runtime** | Engine **plus** extra APIs and an event loop for a specific environment | Node.js, Deno, Bun |
| **Browser** | Full application: UI, rendering, networking, engine, and DOM APIs | Chrome |

### What a runtime adds

The engine alone knows nothing about files, networks, or timers. A runtime provides them:

| Runtime | Extra capabilities it adds |
|---|---|
| **Node.js** | File system, networking, process management, timers, streams |
| **Browser** | DOM, `window`, `fetch`, `localStorage`, rendering |

```javascript
setTimeout(() => console.log("hi"), 1000);
```

`setTimeout` is **not** part of the JavaScript language itself. It is provided by the runtime (browser or Node.js). The engine only knows core language features.

## Relationship (conceptual)

```text
Chrome Browser ───┐                     ┌─── Node.js Runtime
                  │                     │
                  ▼                     ▼
              V8 Engine  (same engine, different surroundings)
                  │
                  ▼
        Runs JavaScript code
```

> Same engine, different runtimes → same language, different available APIs. (Actual architectures vary; this is a conceptual picture.)

## Quick identification

| Name | Category |
|---|---|
| JavaScript | Programming **language** |
| ECMAScript | Language **standard** |
| V8 | JavaScript **engine** |
| Node.js | JavaScript **runtime** |
| Chrome | **Browser** |
| Deno, Bun | Other JavaScript **runtimes** |

---

# 0.9 — ECMAScript

## Definition

**ECMAScript (ES)** is the **standardized specification** that defines the core JavaScript language. Its official document is **ECMA-262**, published by **Ecma International** and developed by the **TC39** committee.

It defines:

- Syntax
- Data types
- Variables and operators
- Functions and objects
- Language behavior
- New language features

## JavaScript vs ECMAScript

| JavaScript | ECMAScript |
|---|---|
| The language developers write | The standard/specification |
| Implemented by engines | Defines the rules engines follow |
| Used to write programs | A document; it does not execute anything |
| Runs in browsers and runtimes | Describes the **core** language only |

## Analogy

| Board game | Software |
|---|---|
| Official rulebook | **ECMAScript** |
| A game played using those rules | **JavaScript** |
| Referee enforcing the rules | **JavaScript engine** (V8, etc.) |

## How new features are added (TC39 process, simplified)

Features go through stages: **Stage 0 (idea) → 1 (proposal) → 2 (draft) → 3 (candidate) → 4 (finished)**. Stage 4 features are included in the next yearly ES edition, and engines then implement them.

## Important editions

| Edition | Highlights |
|---|---|
| **ES5 (2009)** | Strict mode, `Array.prototype.map/filter/forEach`, JSON support |
| **ES6 / ES2015** | `let`/`const`, arrow functions, classes, template literals, destructuring, Promises, modules |
| **ES2017** | `async` / `await` |
| **ES2020** | Optional chaining `?.`, nullish coalescing `??`, `BigInt` |
| **Later yearly editions** | Many smaller additions every year |

> "ES6+" simply means "ES2015 and everything after", which is what we call **modern JavaScript**.

## ECMAScript feature examples

### `let` and `const`

```javascript
let age = 21;          // can be reassigned
const name = "Rahul";  // cannot be reassigned
```

### Arrow functions

```javascript
const add = (a, b) => a + b;
console.log(add(10, 20)); // 30
```

### Template literals

```javascript
let name = "Rahul";
console.log(`Hello, ${name}`); // Hello, Rahul
```

### Classes

```javascript
class Student {
  constructor(name) {
    this.name = name;
  }
  display() {
    console.log(this.name);
  }
}

new Student("Rahul").display(); // Rahul
```

### Destructuring and spread

```javascript
const [first, second] = [10, 20];
const merged = { ...{ a: 1 }, ...{ b: 2 } };
console.log(first, merged); // 10 { a: 1, b: 2 }
```

### Optional chaining and nullish coalescing

```javascript
const user = {};
console.log(user.address?.city ?? "Unknown"); // Unknown
```

## What is NOT part of ECMAScript

ECMAScript defines only the **core language**. Many things you use daily come from the **environment**:

| Provided by | Examples |
|---|---|
| **Browser** | `document`, `window`, DOM APIs, `fetch`, `localStorage`, `alert` |
| **Node.js** | `fs`, `process`, `http`, `Buffer`, `require` |
| **Both (not ES core)** | `console`, `setTimeout`, `setInterval` (defined by environments/other standards) |

```javascript
// Part of the language (ECMAScript):
const nums = [1, 2, 3].map(n => n * 2);
const p = Promise.resolve(5);

// NOT part of ECMAScript (environment-provided):
document.title = "Hello";   // browser only
require("fs");              // Node.js only
```

> **Rule of thumb:** if it works in every JavaScript environment, it is probably ECMAScript. If it depends on where the code runs, it is an environment API.

---

# Big Picture: How Everything Connects

```text
You write ──► JavaScript code (follows ECMAScript rules)
                        │
                        ▼
              JavaScript Engine (V8, SpiderMonkey, JavaScriptCore)
              parses → bytecode → JIT machine code
                        │
                        ▼
              Runtime adds environment APIs
              ┌──────────────┴──────────────┐
         Browser APIs                    Node.js APIs
     (DOM, fetch, window)        (fs, http, process, streams)
              │                              │
         Client-side                    Server-side
        (user's browser)              (backend / Node.js)
```

A complete web request in one picture:

```text
[Browser: client-side JS] ──HTTP request──► [Node.js: server-side JS] ──► [Database]
         ▲                                              │
         └─────────────── HTTP response ◄───────────────┘
```

---

# Common Mistakes & Misconceptions

| Misconception | Reality |
|---|---|
| "JavaScript is a smaller version of Java." | They are unrelated languages. The name was a marketing decision. |
| "JavaScript only runs in browsers." | It also runs on servers (Node.js), desktop, mobile, and more. |
| "Dynamic typing means variables have no types." | **Values** have types; **variables** can hold any type. |
| "Single-threaded means JavaScript can't do async work." | The event loop and runtime APIs enable asynchronous behavior. |
| "JavaScript is purely interpreted." | Modern engines use interpretation **plus** JIT compilation. |
| "TypeScript runs in the browser." | Browsers run JavaScript. TypeScript is converted to JS first. |
| "TypeScript prevents all bugs." | It checks types at development time; runtime validation is still needed. |
| "`setTimeout` and `document` are JavaScript language features." | They come from the runtime/browser, not ECMAScript. |
| "Node.js is a language / a framework." | Node.js is a **runtime** (it uses the V8 engine). |
| "Client-side validation is enough." | Users can bypass it; the server must validate again. |
| "Engine, runtime and browser mean the same." | Engine executes; runtime adds APIs; browser is a full application. |

---

# Interview Questions

**1. What is programming?**
Writing precise instructions that tell a computer how to perform a task or solve a problem.

**2. What is the difference between an algorithm and a program?**
An algorithm is a language-independent set of steps to solve a problem; a program is an algorithm implemented in a specific programming language.

**3. Is JavaScript compiled or interpreted?**
Neither purely. Modern engines like V8 parse the code, interpret it to bytecode, and JIT-compile hot code to machine code. It is a property of the implementation, not the language.

**4. What does "dynamically typed" mean?**
Types are checked at runtime, and a variable can refer to values of different types over time.

**5. Difference between JavaScript and Java?**
Different languages: JavaScript is dynamically typed and runs on JS engines (prototype-based); Java is statically typed, compiled to bytecode and runs on the JVM (class-based).

**6. Difference between JavaScript and TypeScript?**
TypeScript is a superset that adds static typing. It must be compiled to JavaScript before running. Types are erased at runtime.

**7. What is a JavaScript engine? Name three.**
Software that parses and executes JS. V8 (Chrome, Node.js), SpiderMonkey (Firefox), JavaScriptCore (Safari).

**8. Engine vs runtime?**
The engine executes the language; the runtime wraps an engine and adds environment APIs (Node.js adds `fs`, `http`; browsers add DOM, `fetch`).

**9. What is ECMAScript, and how is it related to JavaScript?**
ECMAScript is the standard (ECMA-262) that defines the core language; JavaScript is the most popular implementation of it.

**10. Is `setTimeout` part of JavaScript?**
Not of the ECMAScript core. It is provided by the host environment (browser or Node.js).

**11. Why is JavaScript called single-threaded, and how does it still handle async tasks?**
The main thread runs one piece of JS at a time. Async work is delegated to the runtime (timers, network, I/O), and the event loop schedules callbacks back onto the main thread.

**12. Why shouldn't sensitive logic live on the client?**
Client code is visible and modifiable by users. Authorization, password checks, and secrets must stay on the server.

**13. What does ES6 / ES2015 mean, and why is it important?**
The major ECMAScript update that introduced `let`/`const`, classes, arrow functions, Promises, template literals, and modules. It marks the start of "modern JavaScript".

**14. Why is Node.js popular for backend work?**
It lets teams use JavaScript on the server, and its event-driven, non-blocking model suits I/O-heavy workloads like APIs and real-time apps.

---

# Practice Tasks

### A. Concept writing (own words, 2–3 sentences each)

1. Explain programming using a non-computer example (recipe, directions, etc.).
2. Explain engine vs runtime vs browser to a friend.
3. Explain why TypeScript doesn't remove the need for server-side validation.

### B. Algorithm writing (no code, just steps)

1. Find the largest number in a list.
2. Check whether a word is a palindrome.
3. Decide whether a user may withdraw money from an account.

### C. Small code experiments (run in browser console and Node.js)

```javascript
// 1. Dynamic typing
let value = 100;
console.log(typeof value);
value = "100";
console.log(typeof value);
value = [1, 2, 3];
console.log(typeof value);

// 2. Where are we running?
console.log(typeof window);
console.log(typeof process);

// 3. Order of execution
console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");
```

**Predict the output first, then run it.** Write down what you got wrong and why.

### D. Compare environments

Run `typeof window`, `typeof document`, `typeof process`, and `typeof require` in both the browser console and Node.js. Record the results in a table.

### E. Research (15 minutes)

Find one feature added in the **latest ECMAScript edition** and write one example.

---

# Revision Sheet

## One-line definitions

| Term | Definition |
|---|---|
| Programming | Writing instructions to solve a problem or perform a task |
| Algorithm | Finite, well-defined steps to solve a problem |
| Bug / Debugging | A defect / finding and fixing it |
| Programming language | Formal language for writing computer instructions |
| Compiler | Translates source code to another form before execution |
| Interpreter | Executes instructions during execution |
| JIT | Compiles hot code to machine code while the program runs |
| JavaScript | High-level, dynamically typed, multi-paradigm language |
| TypeScript | JavaScript plus static typing; compiles to JavaScript |
| Engine | Software that parses and executes JavaScript |
| Runtime | Engine + environment APIs (e.g., Node.js) |
| ECMAScript | The standard (ECMA-262) defining core JavaScript |
| Client-side | Code running in the user's browser |
| Server-side | Code running in the server environment |
| AST | Tree representation of a program's syntax |

## Key differences at a glance

| Comparison | Remember |
|---|---|
| JavaScript vs Java | Dynamic vs static typing. Unrelated languages. |
| JavaScript vs TypeScript | TS adds static types; compiles to JS; types erased at runtime |
| Client vs Server | Client = UI and interaction (untrusted). Server = logic, data, security (trusted) |
| Engine vs Runtime | Engine runs the language. Runtime adds APIs |
| JavaScript vs ECMAScript | Language vs the rulebook that defines its core |
| Compiler vs Interpreter | Before execution vs during execution. Modern engines use both |

## Cheat map

```text
JavaScript  = language
ECMAScript  = standard / rulebook
V8          = engine
Node.js     = runtime (V8 + APIs)
Chrome      = browser (V8 + DOM + UI)
TypeScript  = JS + types (compiled to JS)
```

---

# Completion Checklist

- [ ] I can explain programming using an everyday analogy
- [ ] I can describe the input → process → output model
- [ ] I can explain algorithm vs program, and bug vs debugging
- [ ] I can describe machine, assembly, and high-level languages
- [ ] I can explain compiler vs interpreter and why modern engines use both
- [ ] I can explain what JavaScript is and why it was created
- [ ] I can explain dynamic typing, with an advantage and a risk
- [ ] I can explain event-driven and single-threaded execution
- [ ] I can explain JavaScript vs Java without confusion
- [ ] I can explain JavaScript vs TypeScript and why types disappear at runtime
- [ ] I can list at least five JavaScript use cases
- [ ] I can explain client-side vs server-side and why the server must never trust the client
- [ ] I can explain what a JavaScript engine does (parse → AST → bytecode → JIT)
- [ ] I can distinguish engine, runtime, and browser
- [ ] I can explain ECMAScript and why `document` / `fs` are not part of it
- [ ] I completed the practice tasks and can explain every concept in my own words

**Phase 0 goal:** Build a strong mental model of what JavaScript is, where it runs, how it is standardized, and what executes it, so every later phase (variables, functions, closures, the event loop, Node.js) sits on solid ground.

**Next:** Phase 1: Basics & Syntax (variables, data types, operators, type coercion).
