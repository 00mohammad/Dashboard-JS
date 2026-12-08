const burger_menu = document.querySelector(".burger_menu");
const sidbar = document.querySelector(".sidbar");
const bg_cover = document.querySelector(".bg_cover");

burger_menu.addEventListener("click", (event) => {
  sidbar.classList.add("d_black");
  bg_cover.classList.add("d_black");
});

bg_cover.addEventListener("click", (event) => {
  sidbar.classList.remove("d_black");
  bg_cover.classList.remove("d_black");
});
