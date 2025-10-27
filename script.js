// Counter Animation Script
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".counter");
  const speed = 200; // Lower = faster count

  const startCounting = (counter) => {
    const target = +counter.innerText;
    const increment = target / speed;
    let count = 0;

    const updateCount = () => {
      count += increment;
      if (count < target) {
        counter.innerText = Math.ceil(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    };

    updateCount();
  };

  // Optional: Start animation only when visible on screen
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          startCounting(counter);
          observer.unobserve(counter); // Run only once
        }
      });
    },
    { threshold: 0.5 } // Trigger when 50% visible
  );

  counters.forEach((counter) => observer.observe(counter));
});