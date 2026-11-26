console.log("behavior.js is running");

// Listener 1: make the page react
const title = document.querySelector(".page-title");
const shoutButton = document.querySelector(".shout-button");

function sayHello() {
  title.textContent = "Hello!";
}

shoutButton.addEventListener("click", sayHello);

// Listener 2: a copy button that actually helps
const email = document.querySelector(".email");
const copyButton = document.querySelector(".copy-email");

function copyEmail() {
  navigator.clipboard.writeText(email.textContent);
  copyButton.textContent = "Copied!";

  setTimeout(function () {
    copyButton.textContent = "Copy my email";
  }, 2000);
}

copyButton.addEventListener("click", copyEmail);
