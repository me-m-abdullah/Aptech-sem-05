// Import the 'events' module
const EventEmitter = require("events");

// Create an instance of EventEmitter
const emitter = new EventEmitter();

/* Example 1: Simple greet event with a string */
emitter.on("greet", (username) => {
    console.log(`Hello ${username}`);
});

emitter.emit("greet", "Abdullah"); // Output: Hello Abdullah

/* Example 2: Event with an object containing multiple properties */
emitter.on("introduce", (data) => {
    console.log(`Hi, I am ${data.username} and I am a ${data.role}`);
});

emitter.emit("introduce", { username: "Sara", role: "Designer" });
// Output: Hi, I am Sara and I am a Designer

/* Example 3: Event for a student result */
emitter.on("result", (student) => {
    if (student.marks >= 50) {
        console.log(`${student.name} passed with ${student.marks} marks`);
    } else {
        console.log(`${student.name} failed with ${student.marks} marks`);
    }
});

emitter.emit("result", { name: "Ali", marks: 75 }); // Output: Ali passed with 75 marks
emitter.emit("result", { name: "Nora", marks: 40 }); // Output: Nora failed with 40 marks
