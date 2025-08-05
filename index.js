const type = document.querySelector(".typewritter");

const text = type.textContent.split("");
type.textContent = "";

console.log(text);
text.forEach((val, i) => {
  const time = (i + 1) * 70;
  setTimeout(() => {
    type.textContent += val;
  }, time);
});

////////////////
const toggleBtn = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-main-menu");
const dropdown = document.querySelector(".dropdown");

toggleBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

//enable the dropdown
dropdown.addEventListener("click", function (e) {
  if (window.innerWidth <= 768) {
    e.preventDefault();
    dropdown.classList.toggle("open");
  }
});
