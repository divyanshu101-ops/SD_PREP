// SECTION___A

// Concept writing (own words, 2–3 sentences each)

// QUESTION-1 Explain programming using a non-computer example (recipe, directions, etc.).
// Ans - Programming (Input -> Analysis -> Processing -> Output)
//       Example -- So just like programming we want to prepare tea for guests
//                  Input - Chatpati, Milk, Sugar and all,
//                  Analysis - We analyze for how many people we need to prepare tea
//                  Processing - Then after that we start preparing on gas stoves
//                  Output - After some time we got the prepared tea for required amount.

//  CORRECT WAY TO ANSWER
// Programming is writing clear, step-by-step instructions (like a recipe) that take inputs, apply rules/logic, and produce a predictable output.
// Program (Code): The written tea recipe—exact steps in order.
// Inputs: Number of guests, preferences (with/without sugar), tea leaves (chai patti), milk, water, sugar.
// Processing (Logic & Loops): Calculate ingredient amounts based on guest count, boil and simmer
//    in order, pour one cup per guest, and skip sugar for guests who don't want it.
// Output: The exact number of cups of tea ready to serve.

// QUESTION-2   Explain engine vs runtime vs browser to a friend.
// Engine - engine is use to run the language like javascript, it helps to
//          find errors with the help of interpreter and JIT compilation.
// Runtime - runtime is a type of enviornment where a language behaves differently from another
//           runtime just for an example we have browser and node.js runtime environment
// Browser - browser is like a client for our backends and it act as forntend,
//           it interacts directly with the users of website or application

//   CORRECT WAY TO ANSWER
// Think of them like nested layers (like a Chef, a Kitchen, and a Restaurant):

// JS Engine (The Chef): Reads pure JavaScript code and executes it fast using an interpreter + JIT compiler, while managing memory (Call Stack & Heap).
// Examples: V8 (Chrome/Node), SpiderMonkey (Firefox). On its own, the chef only knows pure JS—it can't draw on a screen or read files.

// JS Runtime (The Kitchen around the Chef): The environment that gives the engine extra tools (APIs) and an Event Loop (for async tasks like timers/network calls).
// Browser Runtime puts V8 in a frontend kitchen (document, window, fetch, localStorage).
// Node.js Runtime puts the same V8 engine in a backend kitchen (fs for files, http for servers, os).

// Browser (The Whole Restaurant): The full app the user interacts with (Chrome, Firefox, Safari).
// Inside it, it has a JS Runtime, plus networking (fetching pages over HTTP),
// a Rendering Engine (turning HTML & CSS into pixels on screen), UI (tabs, address bar), and a security sandbox so websites can't touch your personal files.


// QUESTION-3
// Explain why TypeScript doesn't remove the need for server-side validation.
// TypeScript = Compile-time safety for developers: Types are erased when compiled to JavaScript, so TS cannot inspect incoming HTTP requests (req.body) at runtime.
// Untrusted clients: Attackers (via curl/Postman) can bypass your frontend UI and types completely to send malformed or malicious payloads.
// Shape ≠ Validity: TS checks broad types (string, number), not business rules (valid email format, positive price, age >= 18, or user permissions).
// Bottom line: TypeScript protects you from your own coding bugs before running; server-side validation
// (e.g., if checks or libraries like Zod) protects your system from bad or malicious external data while running.

// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------\

//  SECTION___B

// Algorithm writing (no code, just steps)

// QUESTION-1
// Find the largest number in a list.
// Algorithm -
// list = [n1, n2, n3, ..., k];
// max = n1
// loop i form n2 to -> k
//   if i if greater than max
//      new max is i
// loop finished
// output is max

// CORRECT WAY---
// Check edge case: If the list is empty, stop and report that no largest number exists.
// Set max to the first number in the list.
// For each remaining number in the list (from the 2nd number to the last):
// If the current number is greater than max, update max to that current number.
// Once all numbers have been checked, output max.


// QUESTION-2
// Check whether a word is a palindrome.
// Take two variables first(v1) is 0 and second(v2) one sizeOfWord - 1
// perform a while loop, where first variable point start of word and second one pointing to last index
// Checks wheather if both index letter is equal or not
// If they are not equal then immediately return false
// If they are equal then increament first variable(v1) and decreament(v2)
// If while loop is finished because of first(v1) varibles if greater than second(v2) variable
// It means the word is a palindrome

// CORRECT WAY
// (Optional normalization) Convert the word to lowercase so "Racecar" is treated the same as "racecar".
// Set two pointers: left at the first character (0) and right at the last character (length - 1).
// While left is less than right:
// Compare the characters at left and right.
// If they are not equal, stop immediately and return false (not a palindrome).
// Otherwise, move left one step forward (left + 1) and right one step backward (right - 1).
// If the loop finishes (left >= right) without finding any mismatch, return true (the word is a palindrome).

// QUESTION-3
// Decide whether a user may withdraw money from an account.
// If the withdrawable money is strictly greater than balance of account return "Insufficient amount"
// Otherwise perform subtraction of balance with the withdrawable money request

// CORRECT WAY-
// Gather inputs: user (authenticated), account (status & balance), and requestedAmount.
// Validate user & account:
// If the user is not authorized or the account is frozen/closed -> Deny ("Account unavailable or unauthorized").
// Validate the requested amount:
// If requestedAmount is not a valid number or requestedAmount <= 0 -> Deny ("Invalid withdrawal amount").
// Check account & limit rules:
// If requestedAmount > balance -> Deny ("Insufficient balance").
// (If applicable) If requestedAmount > dailyLimit or balance - requestedAmount < minimumBalance -> Deny with the matching reason.
// Approve & update:
// Subtract requestedAmount from balance, dispense/return the money, and return Approved with the new balance.