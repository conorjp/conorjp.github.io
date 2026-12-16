(function() {
  "use strict";

  var menu = document.getElementById("navbarSupportedContent");
  var toggler = document.querySelector(".navbar-toggler");
  var links = Array.from(document.querySelectorAll("#sideNav .nav-link"));
  var sections = links.map(function(link) {
    return document.querySelector(link.getAttribute("href"));
  });

  // Open and close the menu on small screens
  function setMenu(open) {
    menu.classList.toggle("show", open);
    toggler.setAttribute("aria-expanded", String(open));
  }

  toggler.addEventListener("click", function() {
    setMenu(!menu.classList.contains("show"));
  });

  document.querySelectorAll(".js-scroll-trigger").forEach(function(link) {
    link.addEventListener("click", function() {
      setMenu(false);
    });
  });

  // Keep a clicked link highlighted until the visitor scrolls again. Short
  // sections near the end of the page can't always reach the top of the window.
  var clicked = null;

  links.forEach(function(link, i) {
    link.addEventListener("click", function() {
      clicked = i;
      updateActive();
    });
  });

  ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function(type) {
    window.addEventListener(type, function() {
      clicked = null;
    }, { passive: true });
  });

  // Highlight the section currently in view
  function updateActive() {
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    var current = 0;
    sections.forEach(function(section, i) {
      if (atBottom || section.getBoundingClientRect().top <= 80) current = i;
    });
    if (clicked !== null) current = clicked;
    links.forEach(function(link, i) {
      link.classList.toggle("active", i === current);
    });
  }

  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("resize", updateActive);
  updateActive();
})();
