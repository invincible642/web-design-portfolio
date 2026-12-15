// Switch layouts without rebuilding the entries or closing their notes.
const switcher = document.querySelector(".switcher");
const projects = document.querySelector("#projects");
const views = switcher.querySelectorAll("button");

switcher.hidden = false;
views.forEach(function (button) {
  button.addEventListener("click", function () {
    projects.classList.toggle("list", button.dataset.view === "list");
    views.forEach(function (view) {
      view.setAttribute("aria-pressed", String(view === button));
    });
  });
});

// The mail link stays usable even if the browser blocks clipboard access.
const copyButton = document.querySelector(".copy");
const address = document.querySelector(".address a");
const statusLine = document.querySelector("#copy-status");
let clearStatus;

if (navigator.clipboard && navigator.clipboard.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async function () {
    clearTimeout(clearStatus);
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      statusLine.textContent = "Email copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusLine.textContent = "Email selected. Use Copy.";
    }
    clearStatus = setTimeout(function () {
      statusLine.textContent = "";
    }, 3000);
  });
}
