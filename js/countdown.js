// document.addEventListener("DOMContentLoaded", function () {
//   const targetTimestamp = Date.UTC(2025, 4, 13, 12, 0, 0); // Fixed global end time

//   const elements = {
//     days: document.querySelector(".ss-days"),
//     hours: document.querySelector(".ss-hours"),
//     minutes: document.querySelector(".ss-minutes"),
//     seconds: document.querySelector(".ss-seconds"),
//   };

//   function updateCountdown() {
//     const now = Date.now(); // Always in UTC under the hood
//     const distance = targetTimestamp - now;

//     if (distance <= 0) {
//       clearInterval(interval);
//       elements.days.textContent = "00";
//       elements.hours.textContent = "00";
//       elements.minutes.textContent = "00";
//       elements.seconds.textContent = "00";
//       return;
//     }

//     const days = Math.floor(distance / (1000 * 60 * 60 * 24));
//     const hours = Math.floor(
//       (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
//     );
//     const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
//     const seconds = Math.floor((distance % (1000 * 60)) / 1000);

//     elements.days.textContent = days.toString().padStart(2, "0");
//     elements.hours.textContent = hours.toString().padStart(2, "0");
//     elements.minutes.textContent = minutes.toString().padStart(2, "0");
//     elements.seconds.textContent = seconds.toString().padStart(2, "0");
//   }

//   const interval = setInterval(updateCountdown, 1000);
//   updateCountdown();
// });

document.addEventListener("DOMContentLoaded", function () {
  // Calculate target time: 30 days from now (same time of day)
  const now = new Date();
  const targetDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000); // 30 days in milliseconds
  const targetTimestamp = targetDate.getTime();

  // Get DOM elements
  const elements = {
    days: document.querySelector(".ss-days"),
    hours: document.querySelector(".ss-hours"),
    minutes: document.querySelector(".ss-minutes"),
    seconds: document.querySelector(".ss-seconds"),
  };

  function updateCountdown() {
    const now = Date.now();
    const distance = targetTimestamp - now;

    // Countdown finished
    if (distance <= 0) {
      clearInterval(interval);
      elements.days.textContent = "00";
      elements.hours.textContent = "00";
      elements.minutes.textContent = "00";
      elements.seconds.textContent = "00";
      return;
    }

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Update DOM
    elements.days.textContent = days.toString().padStart(2, "0");
    elements.hours.textContent = hours.toString().padStart(2, "0");
    elements.minutes.textContent = minutes.toString().padStart(2, "0");
    elements.seconds.textContent = seconds.toString().padStart(2, "0");
  }

  // Start countdown
  const interval = setInterval(updateCountdown, 1000);
  updateCountdown();
});
