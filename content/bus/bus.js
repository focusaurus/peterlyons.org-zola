const filters = {
  direction: "east",
  day: "weekday",
};
const remove = (selector, klass) => {
  document.querySelectorAll(selector).forEach((n) => n.classList.remove(klass));
};
const add = (selector, klass) => {
  document.querySelectorAll(selector).forEach((n) => n.classList.add(klass));
};

const filterDirection = (klass) => {
  filters.direction = klass;
  display();
};
const filterDay = (klass) => {
  filters.day = klass;
  display();
};

const display = () => {
  remove(`.filter`, "active");
  add(`.filter.${filters.day}`, "active");
  add(`.filter.${filters.direction}`, "active");

  add(".route", "hide");
  document.querySelectorAll(".route").forEach((n) => {
    if (
      n.classList.contains(filters.direction) &&
      n.classList.contains(filters.day)
    ) {
      n.classList.remove("hide");
    }
  });
};

document.addEventListener("click", (event) => {
  const el = event.target.closest(".filter");
  if (!el) return;
  if (el.dataset.direction) filterDirection(el.dataset.direction);
  if (el.dataset.day) filterDay(el.dataset.day);
});
