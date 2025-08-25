// 🌟 Smooth Scroll for Navbar Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// 🌟 Navbar shrink effect on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.classList.add("bg-white", "shadow-lg");
    header.classList.remove("bg-transparent");
  } else {
    header.classList.remove("shadow-lg");
  }
});

// 🌟 Scroll-to-top Button
const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "⬆";
scrollBtn.id = "scrollTopBtn";
scrollBtn.className =
  "fixed bottom-6 right-6 hidden p-3 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 transition";
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("hidden");
  } else {
    scrollBtn.classList.add("hidden");
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 🌟 Typewriter Effect for Hero Section
const typewriter = document.querySelector(".typewriter");
if (typewriter) {
  const text = typewriter.textContent;
  typewriter.textContent = "";
  let i = 0;
  function typing() {
    if (i < text.length) {
      typewriter.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 100);
    }
  }
  typing();
}

// 🌟 Card Hover Glow Effect
document.querySelectorAll(".card-hover").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.classList.add("shadow-2xl", "scale-105");
  });
  card.addEventListener("mouseleave", () => {
    card.classList.remove("shadow-2xl", "scale-105");
  });
});

// 🌟 Reveal animation on scroll (basic, without external library)
const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("opacity-100", "translate-y-0");
      el.classList.remove("opacity-0", "translate-y-10");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
