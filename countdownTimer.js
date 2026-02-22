// countdownTimer.js
function createCountdown(seconds, onTick, onComplete) {
  let remaining = seconds;
  let timerId = null;
  let endTime = null;
  let paused = false;

  function tick() {
    const now = Date.now();
    remaining = Math.max(0, Math.round((endTime - now) / 1000));

    onTick(remaining);

    if (remaining <= 0) {
      clearTimeout(timerId);
      onComplete();
    } else {
      timerId = setTimeout(tick, 1000);
    }
  }

  function start() {
    endTime = Date.now() + remaining * 1000;
    timerId = setTimeout(tick, 1000);
  }

  function pause() {
    if (timerId) {
      clearTimeout(timerId);
      remaining = Math.max(0, Math.round((endTime - Date.now()) / 1000));
      paused = true;
    }
  }

  function resume() {
    if (paused && remaining > 0) {
      paused = false;
      start();
    }
  }

  start();

  return { pause, resume };
}

// Example
const timer = createCountdown(
  5,
  (t) => console.log("Remaining:", t),
  () => console.log("Done!")
);

setTimeout(() => timer.pause(), 2000);
setTimeout(() => timer.resume(), 4000);