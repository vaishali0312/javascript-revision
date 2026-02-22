// rateLimiter.js
function createRateLimiter(limit, interval) {
  let count = 0;

  setInterval(() => {
    count = 0;
  }, interval);

  return function () {
    if (count >= limit) {
      return "Rate limit exceeded. Try later.";
    }
    count++;
    return "Call allowed";
  };
}

// Example
const limiter = createRateLimiter(3, 5000);

console.log(limiter());
console.log(limiter());
console.log(limiter());
console.log(limiter()); // blocked