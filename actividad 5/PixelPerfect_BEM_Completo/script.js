const menuToggle = document.querySelector(".navbar__toggle");
const menu = document.querySelector(".navbar__menu");
const modal = document.querySelector(".modal");
const modalTitle = document.querySelector(".modal__title");
const closeButtons = document.querySelectorAll(".modal__close, .modal__button");
const courseButtons = document.querySelectorAll(".course-card__button");

menuToggle.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("navbar__menu--open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".navbar__link").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("navbar__menu--open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

courseButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.course;
    modal.classList.add("modal--visible");
    modal.setAttribute("aria-hidden", "false");
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.remove("modal--visible");
    modal.setAttribute("aria-hidden", "true");
  });
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("modal--visible");
    modal.setAttribute("aria-hidden", "true");
  }
});
