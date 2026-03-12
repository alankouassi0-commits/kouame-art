document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("darkToggle");
  if(!toggle) return;

  const body = document.body;
  const darkModeEnabled = localStorage.getItem("dark-mode") === "enabled";

  if(darkModeEnabled){
    body.classList.add("dark-mode");
    toggle.textContent="☀️";
    toggle.setAttribute("aria-pressed","true");
  } else {
    toggle.setAttribute("aria-pressed","false");
  }

  toggle.addEventListener("click", ()=>{
    const isDark = body.classList.toggle("dark-mode");
    localStorage.setItem("dark-mode", isDark ? "enabled":"disabled");
    toggle.textContent = isDark ? "☀️":"🌙";
    toggle.setAttribute("aria-pressed", isDark.toString());
  });
});