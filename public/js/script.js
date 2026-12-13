const menu = document.querySelector(".menu");
const offcanvas = document.querySelector("#navbarSupportedContent");

offcanvas.addEventListener("show.bs.offcanvas", () => {
  menu.classList.add("show");
});

offcanvas.addEventListener("hide.bs.offcanvas", () => {
  menu.classList.remove("show");
});
