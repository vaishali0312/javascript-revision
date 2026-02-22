// mySetInterval.js
let intervalIdCounter = 0;
const timers = {};

function mySetInterval(callback, delay) {
  const id = ++intervalIdCounter;
  let active = true;

  function run() {
    if (!active) return;
    callback();
    timers[id] = setTimeout(run, delay);
  }

  timers[id] = setTimeout(run, delay);
  return id;
}

function myClearInterval(id) {
  clearTimeout(timers[id]);
  delete timers[id];
}

// Example
const id = mySetInterval(() => console.log("Running"), 1000);
setTimeout(() => myClearInterval(id), 5000);