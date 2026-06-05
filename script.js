const slides = [
  {
    eyebrow: "Eyebrow 1",
    title: "Welcome Developer!",
    description: "Your goal is to translate the provided Figma designs.",
  },
  {
    eyebrow: "Eyebrow 2",
    title: "Build Amazing UI",
    description: "Create responsive layouts with clean HTML, CSS and JavaScript.",
  },
  {
    eyebrow: "Eyebrow 3",
    title: "Frontend Assessment",
    description: "Focus on responsiveness, accessibility and code quality.",
  },
  {
    eyebrow: "Eyebrow 4",
    title: "Responsive Design",
    description: "Ensure the website works perfectly on desktop, tablet and mobile.",
  },
  {
    eyebrow: "Eyebrow 5",
    title: "Deploy Project",
    description: "Push your code to GitHub and deploy it on Netlify or Vercel.",
  },
];

const images = [
  "images/landscape.png",
  "images/productcard.jpg",
  "images/landscape.png",
  "images/productcard.jpg",
  "images/landscape.png",
];

let currentContent = 0;
let currentImage = 0;

const dots = document.querySelectorAll(".dot");

const eyebrow = document.getElementById("eyebrow");
const title = document.getElementById("title");
const description = document.getElementById("description");
const image = document.getElementById("landscape");

const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

function updateContent(index) {
  eyebrow.textContent = slides[index].eyebrow;
  title.textContent = slides[index].title;
  description.textContent = slides[index].description;

  dots.forEach(dot => dot.classList.remove("active"));
  dots[index].classList.add("active");
}

function updateImage(index) {
  image.src = images[index];
}


dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentContent = index;
    updateContent(currentContent);
  });
});

nextBtn.addEventListener("click", () => {
  currentImage++;

  if (currentImage >= images.length) {
    currentImage = 0;
  }

  updateImage(currentImage);
});


prevBtn.addEventListener("click", () => {
  currentImage--;

  if (currentImage < 0) {
    currentImage = images.length - 1;
  }

  updateImage(currentImage);
});

updateContent(0);
updateImage(0);