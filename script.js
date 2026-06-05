const slides = [
  {
    eyebrow: "Eyebrow 1",
    title: "Welcome Developer!",
    description:
      "Your goal is to translate the provided Figma designs into a living interface.Your goal is to translate the provided Figma designs into a living interface"
  },

  {
    eyebrow: "Eyebrow 2",
    title: "Build Amazing UI",
    description:
      "Create responsive layouts with clean HTML, CSS and JavaScript.Your goal is to translate the provided Figma designs into a living interface Your goal is to translate the provided Figma designs into a living interface"
  },

  {
    eyebrow: "Eyebrow 3",
    title: "Frontend Assessment",
    description:
      "Focus on responsiveness, accessibility and code quality.Your goal is to translate the provided Figma designs into a living interface Your goal is to translate the provided Figma designs into a living interface"
  },

  {
    eyebrow: "Eyebrow 4",
    title: "Responsive Design",
    description:
      "Ensure the website works perfectly on desktop, tablet and mobile.Your goal is to translate the provided Figma designs into a living interface Your goal is to translate the provided Figma designs into a living interface"
  },

  {
    eyebrow: "Eyebrow 5",
    title: "Deploy Project",
    description:
      "Push your code to GitHub and deploy it on Netlify or Vercel.Your goal is to translate the provided Figma designs into a living interface Your goal is to translate the provided Figma designs into a living interface"
  }
];

const dots = document.querySelectorAll(".dot");

const eyebrow = document.getElementById("eyebrow");
const title = document.getElementById("title");
const description = document.getElementById("description");

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {

    // Remove active class from all dots
    dots.forEach(d => d.classList.remove("active"));

    // Add active class to clicked dot
    dot.classList.add("active");

    // Update content
    eyebrow.textContent = slides[index].eyebrow;
    title.textContent = slides[index].title;
    description.textContent = slides[index].description;
  });
});