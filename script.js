const panels = document.querySelectorAll(".panel");
const buttons = document.querySelectorAll(".nav-btn");

function showTab(name) {
  panels.forEach((panel) => {
    panel.classList.toggle("active", panel.id === name);
  });
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === name);
  });
}

buttons.forEach((btn) => {
  btn.addEventListener("click", () => showTab(btn.dataset.tab));
});

document.getElementById("year").textContent = String(new Date().getFullYear());
