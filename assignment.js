const facts = [
  "I love calculations and analysis",
  "I hate cooking but I love baking 😅",
  "I enjoy creative projects!",
  "I want to become a professional writer ✍️",
  "I have very good leadership skills",
  "I am only 18 years old",
  "I love listening to gospel music",
  "I claim to be tall but I am only 5'4",
  "I love movies but I am too lazy to watch them"
];

function newFact() {
  const random = Math.floor(Math.random() * facts.length);
  document.getElementById("funFact").textContent = facts[random];
}

document.getElementById("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    if (window,scrollY>50) {
        navbar.classList.add("scrolled");
    }
    else{
        navbar.classList.remove("scrolled");
    }
});