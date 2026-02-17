const blocks = document.querySelectorAll(".scroll-in");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.18
});

blocks.forEach((block) => observer.observe(block));
