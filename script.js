document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll(".navbar a");

  const currentPath = window.location.pathname;

  navLinks.forEach((link) => {
    link.classList.remove("active");

    const linkHref = link.getAttribute("href");

    if (
      (currentPath.includes(linkHref) && linkHref !== "#") ||
      (currentPath === "/" && linkHref === "index.html") ||
      (currentPath.endsWith("/") && linkHref === "index.html")
    ) {
      link.classList.add("active");
    } else if (
      linkHref === "#" &&
      (currentPath.endsWith("/") || currentPath.endsWith("index.html"))
    ) {
    }
  });
});
