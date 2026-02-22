// sequentialRunner.js
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function runSequential(tasks, delay) {
  const results = [];

  for (let i = 0; i < tasks.length; i++) {
    try {
      const result = await tasks[i]();
      results.push(result);
      if (i < tasks.length - 1) {
        await wait(delay);
      }
    } catch (error) {
      throw new Error("Task failed: " + error);
    }
  }

  return results;
}

// Example
const tasks = [
  async () => "Task 1 done",
  async () => "Task 2 done",
  async () => "Task 3 done"
];

runSequential(tasks, 1000).then(console.log);