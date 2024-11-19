document.addEventListener("DOMContentLoaded", () => {
  // Select all anchor links with href starting with '#'
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(event) {
      event.preventDefault(); // Prevent default anchor click behavior

      // Get the target element by ID from the href
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      // Smooth scroll to the target element
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
});
