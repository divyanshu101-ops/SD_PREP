# Complete JavaScript Mastery Syllabus

**Beginner → Advanced → Backend & Software Development**

**Goal:** Build a strong, dependency-ordered JavaScript foundation for Node.js backend engineering, software development, and technical interviews.

**How to use this syllabus:** Study the phases in order. Each phase builds on the previous ones. Go deep on `[Must]` topics, build solid understanding of `[Strong]` topics, and learn `[As needed]` topics only when a project requires them.

---

## Roadmap at a Glance

| Stage | Phases | Focus | Outcome |
|---|---|---|---|
| 1. Core JavaScript | 0–7 | Syntax, functions, data structures, internals, `this`, prototypes, ES6+ | Write and reason about any JS code |
| 2. Runtime & Async | 8–12 | Async, event loop, DOM, modules, Node.js, errors | Understand how JS actually runs |
| 3. Backend & Engineering | 13–17 | Patterns, HTTP/APIs, security, testing, performance | Build production-quality services |
| 4. Professional | 18–19 | TypeScript, real projects | Portfolio-ready work |

**Priority legend:** `[Must]` master completely · `[Strong]` solid working knowledge · `[As needed]` learn on demand

---

# Stage 1 — Core JavaScript

## Phase 0 — Programming Foundation & Setup `[Strong]`

- What programming and a programming language are
- What JavaScript is: history, evolution, ECMAScript and ES6+
- JavaScript vs Java; JavaScript vs TypeScript
- Use cases; client-side vs server-side JavaScript
- JavaScript engines and how code executes (high level)
- Tooling: VS Code, browser DevTools, Node.js installation
- Running JavaScript in the browser and in Node.js

**Done when:** You can run a script in both the browser console and Node.js.

## Phase 1 — Basics & Syntax `[Must]`

- Statements vs expressions; comments; strict mode
- Variables: `var`, `let`, `const`; naming conventions
- Data types: primitive vs non-primitive
  - String, Number, Boolean, Undefined, Null, BigInt, Symbol
- `typeof`; type conversion vs type coercion; truthy and falsy values
- Operators: arithmetic, assignment, comparison (`==` vs `===`), logical, unary, ternary
- Modern operators: nullish coalescing (`??`), optional chaining (`?.`)
- Basic input and output

**Done when:** You can predict the result of tricky coercion and equality expressions.

## Phase 2 — Control Flow & Logic Building `[Must]`

- Conditionals: `if`, `if...else`, `else if`, nested conditions, `switch`
- Loops: `for`, `while`, `do...while`, `for...in`, `for...of`
- `break`, `continue`, nested loops, loop control
- Pattern problems and basic mathematical problems

**Practice:** Prime numbers, factorial, Fibonacci, digit operations, reversing and palindromes, star/number patterns.

## Phase 3 — Functions: Complete Fundamentals `[Must]`

- Declarations, expressions, anonymous and named function expressions
- Parameters and arguments; return values
- Default parameters, rest parameters, spread syntax
- Arrow functions; IIFE
- First-class functions; callback functions; higher-order functions
- Pure vs impure functions
- Function composition
- Recursion
- Scope: lexical, function, and block scope

**Done when:** You can write a higher-order function and a recursive solution without looking anything up.

## Phase 4 — Arrays, Strings & Objects `[Must]`

### Arrays
- Creation, indexing, mutability
- Iteration; `map()`, `filter()`, `reduce()`
- Searching: `find()`, `findIndex()`, `some()`, `every()`
- Reshaping: `sort()`, `flat()`, `flatMap()`, `slice()`, `splice()`
- Destructuring; spread and rest with arrays

### Strings
- Methods, immutability, searching and manipulation
- Template literals and interpolation
- Regular expressions (basics)

### Objects
- Creation, properties and methods, dot vs bracket notation, nested objects
- Destructuring; computed and shorthand properties
- `Object.keys()`, `Object.values()`, `Object.entries()`, `Object.assign()`
- `Object.freeze()`, `Object.seal()`
- Optional chaining; property existence checks (`in`, `hasOwnProperty`)

**Done when:** You can transform nested data (group, count, flatten, merge) using array and object methods.

## Phase 5 — JavaScript Deep Internals `[Must]`

- Execution context: global and function; creation vs execution phase
- Call stack; stack overflow
- Memory: stack vs heap (conceptual); garbage collection; memory leaks
- Hoisting and the Temporal Dead Zone (TDZ)
- Scope chain, lexical environment, environment records
- **Closures** and real-world uses (data privacy, factories, callbacks)
- Single-threaded execution: meaning and limitations
- Engine overview: V8, interpreter vs compiler, JIT basics

**Done when:** You can explain hoisting, the TDZ, and closures with diagrams in your own words.

## Phase 6 — `this`, Objects & the Prototype System `[Must]`

- `this`: global, function, method, and arrow-function behavior
- Explicit binding: `call()`, `apply()`, `bind()`
- Constructor functions and the `new` keyword
- Prototype, `__proto__` vs `prototype`, prototype chain, prototypal inheritance
- `Object.create()`
- Classes: constructors, instance and static methods, getters and setters
- Inheritance and `super`; private fields
- OOP principles: encapsulation, abstraction, polymorphism
- Composition vs inheritance

**Done when:** You can explain how `class` works on top of prototypes and predict any `this` value.

## Phase 7 — Modern JavaScript (ES6+) `[Must]`

*Recap of features already used (let/const, arrow functions, template literals, destructuring, spread/rest, default parameters, optional chaining, nullish coalescing, BigInt), plus the new ones below.*

- Enhanced object literals
- `Symbol`
- Iterators and the iteration protocol
- Generators `[As needed]`
- Collections: `Map`, `Set`, `WeakMap`, `WeakSet`
- Modules overview (details in Phase 10) and dynamic imports
- Promises (introduced here, covered fully in Phase 8)

---

# Stage 2 — Runtime & Async

## Phase 8 — Asynchronous JavaScript `[Must]`

- Synchronous vs asynchronous; blocking vs non-blocking
- Callbacks, callback hell, inversion of control
- Promises: states, chaining, error handling
- Promise utilities: `resolve()`, `reject()`, `all()`, `allSettled()`, `race()`, `any()`
- `async` / `await` and error handling with `try/catch`
- **Event loop:** call stack, Web APIs, task (macrotask) queue, microtask queue, queue ordering
- Timers: `setTimeout()`, `setInterval()`
- Event loop in the browser vs Node.js
- Concurrency vs parallelism
- Cancellation: `AbortController` and cancellation patterns
- Async iterators `[As needed]`

**Done when:** You can predict the exact output order of mixed `setTimeout`, Promise, and `await` code.

## Phase 9 — Browser JavaScript & DOM `[Strong]`

> **Backend-focused shortcut:** Cover this phase at a lighter depth. Prioritize Fetch API, CORS, Same-Origin Policy, storage, cookies, and the Network tab, since they directly relate to APIs.

- Window and Document objects; DOM tree
- Selecting, modifying, creating, and removing elements; traversal
- Events: listeners, bubbling, capturing, **delegation**, `preventDefault()`, `stopPropagation()`
- Forms and validation
- Storage: LocalStorage, SessionStorage, cookies; History API
- Network: Fetch API, XMLHttpRequest basics
- CORS and Same-Origin Policy
- DevTools: Network tab and debugging

## Phase 10 — Modules & Code Organization `[Must]`

- Why modules matter
- CommonJS: `require()`, `module.exports`
- ES Modules: `import`, `export`, named vs default exports, dynamic imports
- Module scope and caching; circular dependencies
- Code splitting
- npm: `package.json`, `package-lock.json`, semantic versioning, npm scripts
- `dependencies` vs `devDependencies`; dependency management

## Phase 11 — Node.js Runtime & Internals `[Must]`

- What Node.js is; architecture: V8, libuv, C++ bindings, Node APIs
- Node.js vs browser JavaScript; global objects
- `process`, `Buffer`, Streams, `EventEmitter`
- **Event loop phases:** timers, pending callbacks, poll, check, close callbacks
- `setImmediate()` vs `process.nextTick()`; microtask behavior
- Thread pool; Worker Threads, Child Processes, Cluster module
- Blocking vs non-blocking I/O
- Core modules: `fs`, `path`, `os`, `http`, `crypto`, `events`
- Environment variables and configuration
- Error handling and graceful shutdown
- Memory management

**Done when:** You can explain why Node.js handles many concurrent connections on a single thread, and when it does not.

## Phase 12 — Error Handling & Defensive Programming `[Must]`

- Error types: syntax, runtime, logical
- `try` / `catch` / `finally`, `throw`, the `Error` object
- Custom errors and error inheritance
- Promise and async error handling; error propagation
- Validation, null checks, input sanitization
- Defensive programming and the fail-fast principle
- Logging and debugging strategies

---

# Stage 3 — Backend & Engineering

## Phase 13 — Functional Programming & Patterns `[Strong]`

- Principles: pure functions, immutability, side effects
- Declarative vs imperative style
- Currying, partial application, memoization
- Closures for data privacy
- Lazy evaluation (with iterators and generators)
- Map / filter / reduce patterns
- Design patterns in JavaScript
  - Core: Module, Factory, Singleton, Observer, Strategy
  - As needed: Decorator, Adapter, Proxy

## Phase 14 — HTTP, APIs & Web Communication `[Must]`

- HTTP request/response cycle; methods (GET, POST, PUT, PATCH, DELETE)
- Headers, status codes, request body, query and path parameters
- JSON; serialization and deserialization
- REST API concepts; API error handling; pagination
- Authentication basics: cookies, sessions, JWT
- CORS and HTTPS
- Real-time: WebSockets and Server-Sent Events (SSE)
- Rate limiting concepts

## Phase 15 — JavaScript Security `[Strong]`

- Web attacks: XSS, CSRF, SQL injection, prototype pollution, insecure deserialization
- Defenses: input validation, output encoding, secure cookies, CORS configuration, HTTP security headers
- Authentication vs authorization; password hashing
- Secrets management and environment variables
- Dependency vulnerabilities and `npm audit`
- Rate limiting and brute-force protection
- Avoiding `eval()`; secure error messages
- OWASP Top 10 overview

## Phase 16 — Testing, Debugging & Tooling `[Strong]`

- Debugging: DevTools, Node.js debugger, VS Code, console methods, breakpoints, stack traces
- Testing levels: unit, integration, end-to-end
- Tools: Jest, Vitest, Node.js built-in test runner
- Mocking, stubbing, assertions, coverage
- Test-driven development basics
- Quality tooling: ESLint, Prettier
- Git and GitHub
- Environment configuration and CI/CD fundamentals

## Phase 17 — Performance & Optimization `[Strong]`

- Time and space complexity basics
- Measuring and profiling: CPU and memory
- Memory leaks and garbage collection behavior
- Efficient array and object operations; avoiding unnecessary allocations
- Caching and memoization
- Debouncing and throttling
- Event loop performance and blocking operations
- Streams for large data; Buffer optimization
- Worker Threads for CPU-bound work
- Frontend delivery: lazy loading, bundle optimization, code splitting `[As needed]`

---

# Stage 4 — Professional Development

## Phase 18 — TypeScript & Software Engineering `[Strong]`

- Why TypeScript; static vs dynamic typing
- Type inference and annotations
- Primitives, arrays, tuples, object types
- Interfaces vs type aliases
- Union, intersection, and literal types; enums
- Functions and generics
- Classes, access modifiers, abstract classes
- Type narrowing and type guards
- Utility types, `keyof`, `typeof`
- Mapped and conditional types `[As needed]`
- Declaration files and `tsconfig.json`
- TypeScript with Node.js and Express; type-safe APIs
- Refactoring JavaScript into TypeScript

## Phase 19 — Practical Projects `[Must]`

Build at least one project per level. Do not move up until the previous level feels comfortable.

| Level | Focus | Projects |
|---|---|---|
| 1. Fundamentals | Phases 1–7 | Calculator, Number Guessing Game, To-do List, Expense Tracker, Quiz App |
| 2. Browser & APIs | Phases 8–10, 14 | Weather App, Movie Search App, GitHub Profile Finder, Authentication UI |
| 3. Backend Engineering | Phases 11–17 | Authentication API, Job Board Backend, Inventory Management API, Rate Limiter, Distributed Task Queue |

---

# Topic Priority Summary

| Priority | Topics |
|---|---|
| **Must master** | Functions, scope, closures, objects, prototypes, promises, async/await, event loop, modules, Node.js, error handling, HTTP/APIs |
| **Strong understanding** | Functional programming, streams, security, testing, performance, TypeScript |
| **Learn as needed** | Deep browser APIs, generators, Proxy, advanced TypeScript types, Worker Threads, niche design patterns |

---

# Study Method

For every topic, follow this cycle:

1. **Concept:** Build intuition first.
2. **Internals:** Understand how JavaScript actually behaves.
3. **Examples:** Basic to tricky cases.
4. **Common mistakes:** Learn the traps.
5. **Interview questions:** Practice explaining aloud.
6. **Practice problems:** Solve without looking at solutions.
7. **Mini project:** Apply it in a small implementation.

**Completion rule:** A phase is complete only when you can explain its concepts in your own words and implement them without blindly copying a solution.

---

# Where This Leads Next

After this syllabus, the natural path is: Express.js and REST API design → databases (PostgreSQL) and caching (Redis) → message queues → system design → integrating AI into backend systems.

**Outcome:** A strong JavaScript foundation for Node.js backend development, TypeScript, software engineering practices, and technical interviews.
