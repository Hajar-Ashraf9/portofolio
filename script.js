document.querySelectorAll(".mobile-menu").forEach((menu) => {
  menu.addEventListener("click", (event) => {
    if (
      event.target instanceof Element &&
      event.target.closest(".mobile-menu-links a")
    ) {
      menu.open = false;
    }
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  const openMenu = document.querySelector(".mobile-menu[open]");
  if (!openMenu) return;

  openMenu.open = false;
  const summary = openMenu.querySelector("summary");
  if (summary) summary.focus();
});
