

// ============================
// Example 1: Basic Promise
// ============================
const basicPromise = new Promise((resolve, reject) => {
    const success = true; // Change to false to test rejection
    if (success) {
        resolve("Example 1: Promise resolved successfully!");
    } else {
        reject("Example 1: Promise rejected!");
    }
});

basicPromise
    .then(result => console.log(result))
    .catch(error => console.error(error));


// ============================
// Example 2: Asynchronous Operation
// ============================
function asyncTask() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = true;
            if (success) resolve("Example 2: Async task completed!");
            else reject("Example 2: Async task failed!");
        }, 1500);
    });
}

asyncTask()
    .then(result => console.log(result))
    .catch(error => console.error(error));


// ============================
// Example 3: Promise Chaining
// ============================
function task1() {
    return new Promise(resolve => setTimeout(() => resolve("Example 3: Task 1 done"), 1000));
}

function task2() {
    return new Promise(resolve => setTimeout(() => resolve("Example 3: Task 2 done"), 1000));
}

task1()
    .then(result => {
        console.log(result);
        return task2();
    })
    .then(result => console.log(result))
    .catch(err => console.error(err));


// ============================
// Example 4: Promise.all
// ============================
const p1 = new Promise(resolve => setTimeout(() => resolve("Example 4: First task done"), 1000));
const p2 = new Promise(resolve => setTimeout(() => resolve("Example 4: Second task done"), 2000));

Promise.all([p1, p2])
    .then(results => console.log("Example 4: All tasks completed:", results))
    .catch(err => console.error(err));


// ============================
// Example 5: Promise with Random Success/Failure
// ============================
function randomTask() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const success = Math.random() > 0.5;
            if (success) resolve("Example 5: Task succeeded!");
            else reject("Example 5: Task failed!");
        }, 1000);
    });
}

randomTask()
    .then(result => console.log(result))
    .catch(error => console.error(error));
