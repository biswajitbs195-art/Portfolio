console.log("main.js LOADED");  // 1

document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM READY");     // 2

  const el = document.querySelector(".logo-seq");
  console.log("logo-seq element:", el);  // 3

  if (!el) return;

  el.textContent = "TEST NOW";
});


document.addEventListener("DOMContentLoaded", function () {
  const phrases = [
    "HELLO, WORLD",
    "INITIALIZING...",
    "SYSTEM ONLINE",
    "CONNECTION ESTABLISHED",
    "PROTOCOL: INITIATED",
    "HELLO, UNIVERSE",
    "HELLO, FUTURE",
  ];

  const el = document.querySelector(".logo-seq");
  console.log("logo-seq found:", el);
  if (!el) return;

  let index = 0;

  function showNext() {
    el.textContent = phrases[index];
    el.setAttribute("data-text", phrases[index]);
    el.classList.toggle("is-glitching", phrases[index] === "HELLO, FUTURE");
    index = (index + 1) % phrases.length;
  }

  showNext();
  setInterval(showNext, 1300);
});
