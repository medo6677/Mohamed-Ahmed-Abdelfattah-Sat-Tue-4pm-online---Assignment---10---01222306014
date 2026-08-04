//* global variables
var goToTopBtn = document.getElementById("scroll-to-top"); // Button to scroll to the top of the page
var themeToggleButton = document.getElementById("theme-toggle-button"); // Toggle button for light and dark mode
var sections = document.querySelectorAll("section"); // All sections used for scroll spy
var navLinks = document.querySelectorAll(".nav-links a"); // Navigation anchor links
var prevTestimonialBtn = document.getElementById("prev-testimonial"); // Previous button for testimonials carousel
var nextTestimonialBtn = document.getElementById("next-testimonial"); // Next button for testimonials carousel
var testimonialsCarousel = document.getElementById("testimonials-carousel"); // Container for the testimonials carousel
var card = document.querySelectorAll(".testimonial-card"); // Individual testimonial cards
var carouselIndicator = document.querySelectorAll(".carousel-indicator"); // Carousel pagination indicators
var counterForSteps = 0; // Counter for tracking current testimonial slide
var step = 0; // Width of a single testimonial slide in pixels
var navBtns = document.querySelector("#portfolio-filters"); // Container for portfolio filter buttons
var dataFilter = ``; // Currently selected portfolio filter category
var portfolioGrid = document.querySelectorAll(
  "#portfolio-grid .portfolio-item",
); // Portfolio item elements in the grid

var settingBtn = document.querySelector("#settings-toggle"); // Button to toggle settings sidebar
var closeSettingsBtn = document.querySelector("#close-settings"); // Button to close settings sidebar
var fontInbut = document.querySelector(".font-container"); // Container for font selection buttons
var savedFont = ""; // Stores the currently selected font family from localStorage
var themeSwitcherContainer = document.querySelector("#theme-switcher"); // Container for theme color selection buttons
var themes = [
  {
    title: "Purple Blue",
    colorPrimary: "#6366f1",
    colorSecondary: "#8b5cf6",
    colorAccent: "#a855f7",
    background: "linear-gradient(135deg, rgb(99, 102, 241), rgb(139, 92, 246))",
  },
  {
    title: "Pink Orange",
    colorPrimary: "#ec4899",
    colorSecondary: "#f97316",
    colorAccent: "#fb923c",
    background: "linear-gradient(135deg, rgb(236, 72, 153), rgb(249, 115, 22))",
  },
  {
    title: "Green Emerald",
    colorPrimary: "#10b981",
    colorSecondary: "#059669",
    colorAccent: "#34d399",
    background: "linear-gradient(135deg, rgb(16, 185, 129), rgb(5, 150, 105))",
  },
  {
    title: "Blue Cyan",
    colorPrimary: "#3b82f6",
    colorSecondary: "#06b6d4",
    colorAccent: "#22d3ee",
    background: "linear-gradient(135deg, rgb(59, 130, 246), rgb(6, 182, 212))",
  },
  {
    title: "Red Rose",
    colorPrimary: "#ef4444",
    colorSecondary: "#f43f5e",
    colorAccent: "#fb7185",
    background: "linear-gradient(135deg, rgb(239, 68, 68), rgb(244, 63, 94))",
  },
  {
    title: "Amber Orange",
    colorPrimary: "#f59e0b",
    colorSecondary: "#ea580c",
    colorAccent: "#fbbf24",
    background: "linear-gradient(135deg, rgb(245, 158, 11), rgb(234, 88, 12))",
  },
]; // Array of available color themes
var defaultClass = // Default CSS classes for theme buttons
  "w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm";
var activeClass = // Active CSS classes for the currently selected theme button
  "ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900";
var buttons = []; // Array to store generated theme color buttons
var reset = document.querySelector("#reset-settings"); // Button to reset settings to default
var mobileMenuBtn = document.querySelector(".mobile-menu-btn"); // Mobile menu toggle button
var navLinksForNav = document.querySelector(".nav-links"); // Navigation links container for mobile menu
var icon = mobileMenuBtn.querySelector("i"); // Icon inside the mobile menu toggle button
var navLinksAnchors = navLinksForNav.querySelectorAll("a"); // Anchor tags inside navigation for mobile menu

//*end global variables

// go to top btn start

if (goToTopBtn) {
  function updateGoToTopVisibility() {
    if (window.scrollY > 500) {
      goToTopBtn.classList.remove("opacity-0", "invisible");
    } else {
      goToTopBtn.classList.add("opacity-0", "invisible");
    }
  }
  updateGoToTopVisibility();
  window.addEventListener("scroll", updateGoToTopVisibility);

  goToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}
// go to top btn end

// toogle dark and light mode

if (themeToggleButton) {
  if (localStorage.getItem("dark-mode") !== null) {
    if (localStorage.getItem("dark-mode") === "dark")
      document.documentElement.classList.add(localStorage.getItem("dark-mode"));
    else {
      document.documentElement.classList.remove("dark");
    }
  }
  themeToggleButton.addEventListener("click", function () {
    var htmlTag = document.documentElement;
    htmlTag.classList.toggle("dark");
    if (htmlTag.classList.contains("dark")) {
      localStorage.setItem("dark-mode", "dark");
    } else {
      localStorage.setItem("dark-mode", "light");
    }
  });
}
// toogle dark and light mode end
// scrolSpay start

if (sections && navLinks) {
  window.addEventListener("scroll", function () {
    var sectionId = ``;
    for (let i = 0; i < sections.length; i++) {
      if (window.scrollY >= sections[i].offsetTop - 500) {
        sectionId = sections[i].id;
      }

      for (let j = 0; j < navLinks.length; j++) {
        if (navLinks[j].getAttribute("href") == `#${sectionId}`) {
          navLinks[j].classList.add("active");
        } else {
          navLinks[j].classList.remove("active");
        }
      }
    }
  });
}
// scrolSpay end

// Testimonials Slider start

// State

// Move carousel next/prev
if (card && testimonialsCarousel && nextTestimonialBtn && prevTestimonialBtn) {
  step = card[0].offsetWidth;

  //  make the carseoul work on all screens
  function calculateCarouselStep() {
    if (window.innerWidth <= 1023) {
      step = card[0].offsetWidth;
    }

    testimonialsCarousel.style.transform =
      "translateX(" + step * counterForSteps + "px)";
  }

  calculateCarouselStep();

  window.addEventListener("resize", calculateCarouselStep);

  function moveCarousel(order) {
    if (order === "next") {
      counterForSteps++;
      if (counterForSteps > card.length / 2) {
        counterForSteps = 0;
      }
    } else if (order === "prev") {
      counterForSteps--;
      if (counterForSteps < 0) {
        counterForSteps = card.length / 2;
      }
    }

    applyCarouselMovement();
    updateCarouselIndicators();
  }

  function applyCarouselMovement() {
    testimonialsCarousel.style.transform = `translateX(${step * counterForSteps}px)`;
  }

  function updateCarouselIndicators() {
    for (let i = 0; i < carouselIndicator.length; i++) {
      var isActive =
        parseInt(carouselIndicator[i].getAttribute("data-index")) ===
        counterForSteps;

      if (isActive) {
        carouselIndicator[i].classList.add("active", "bg-accent", "scale-125");
        carouselIndicator[i].classList.remove(
          "bg-slate-400",
          "dark:bg-slate-600",
        );
      } else {
        carouselIndicator[i].classList.remove(
          "active",
          "bg-accent",
          "scale-125",
        );
        carouselIndicator[i].classList.add("bg-slate-400", "dark:bg-slate-600");
      }
    }
  }

  // Event listeners
  nextTestimonialBtn.addEventListener("click", function () {
    moveCarousel("next");
  });

  prevTestimonialBtn.addEventListener("click", function () {
    moveCarousel("prev");
  });

  for (var x = 0; x < carouselIndicator.length; x++) {
    carouselIndicator[x].addEventListener("click", function (e) {
      counterForSteps = parseInt(e.target.getAttribute("data-index"));
      applyCarouselMovement();
      updateCarouselIndicators();
    });
  }

  updateCarouselIndicators();
}
// Testimonials Slider end

// nav&taps start

if (navBtns) {
  navBtns.addEventListener("click", function (e) {
    if (e.target.classList.contains("portfolio-filter")) {
      dataFilter = e.target.getAttribute("data-filter");
      classRemover();
      displayPortfolioItems(dataFilter);
      e.target.classList.remove(
        "hover:bg-slate-100",
        "dark:hover:bg-slate-700",
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
      e.target.classList.add(
        "hover:shadow-lg",
        "hover:shadow-primary/50",
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
      );
    }
  });
  function classRemover() {
    var elements = document.querySelectorAll("#portfolio-filters button");

    for (var i = 0; i < elements.length; i++) {
      elements[i].classList.remove(
        "hover:shadow-lg",
        "hover:shadow-primary/50",
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50",
      );

      elements[i].classList.add(
        "hover:bg-slate-100",
        "dark:hover:bg-slate-700",
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
        "border",
        "border-slate-300",
        "dark:border-slate-700",
      );
    }
  }

  function displayPortfolioItems(dataFilter) {
    for (let i = 0; i < portfolioGrid.length; i++) {
      portfolioGrid[i].style.transition = "opacity 0.3s, transform 0.3s";
      portfolioGrid[i].style.opacity = "0";
      portfolioGrid[i].style.transform = "scale(0.8)";

      setTimeout(function () {
        portfolioGrid[i].style.display = "none";
      }, 200);
      if (
        dataFilter === portfolioGrid[i].getAttribute("data-category") ||
        dataFilter === "all"
      ) {
        setTimeout(function () {
          portfolioGrid[i].style.display = "block";
          setTimeout(function () {
            portfolioGrid[i].style.transition = "opacity 0.3s, transform 0.3s";
            portfolioGrid[i].style.opacity = "1";
            portfolioGrid[i].style.transform = "scale(1)";
          }, 100);
        }, 200);
      }
    }
  }
}
// nav&taps end

/// slide bar start

// open slider
settingBtn.addEventListener("click", function () {
  var settingsSidebar = document.querySelector("#settings-sidebar");

  settingBtn.style.transform = "translateY(-50%)";
  settingBtn.style.right = "20rem";
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.classList.add("translate-x-0");
});
// close slider
closeSettingsBtn.addEventListener("click", function () {
  var settingsSidebar = document.querySelector("#settings-sidebar");

  settingBtn.style.transform = "translateY(-50%)";
  settingBtn.style.right = "0";
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.classList.remove("translate-x-0");
});

// get & set font

if (fontInbut) {
  function setActiveButton(font) {
    var btns = fontInbut.querySelectorAll("button");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.remove(
        "active",
        "border-primary",
        "bg-slate-50",
        "dark:bg-slate-800",
      );
      btns[i].classList.add("border-slate-200", "dark:border-slate-700");

      if (btns[i].getAttribute("data-font") === font) {
        btns[i].classList.remove("border-slate-200", "dark:border-slate-700");
        btns[i].classList.add(
          "active",
          "border-primary",
          "bg-slate-50",
          "dark:bg-slate-800",
        );
      }
    }
  }

  fontInbut.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;

    var font = btn.getAttribute("data-font");
    if (!font) return;

    document.body.classList.remove(
      "font-cairo",
      "font-alexandria",
      "font-tajawal",
    );
    document.body.classList.add(`font-${font}`);

    setActiveButton(font);

    localStorage.setItem("font-family", font);
  });

  savedFont = localStorage.getItem("font-family");
  if (savedFont != null) {
    document.body.classList.add("font-" + savedFont);
  } else {
    savedFont = "tajawal";
    document.body.classList.add("font-tajawal");
  }
}

setActiveButton(savedFont);

// change theme

if (themeSwitcherContainer) {
  function creatBtns(themes) {
    for (var i = 0; i < themes.length; i++) {
      var btn = document.createElement("button");
      btn.setAttribute("class", defaultClass);
      btn.setAttribute("data-index", i);
      btn.setAttribute("data-primary", themes[i].colorPrimary);
      btn.setAttribute("data-secondary", themes[i].colorSecondary);
      btn.setAttribute("data-accent", themes[i].colorAccent);
      btn.style.backgroundColor = themes[i].colorPrimary;
      buttons.push(btn);
      themeSwitcherContainer.appendChild(btn);
    }
  }
  creatBtns(themes);

  function applyTheme(btn, save) {
    var elements = themeSwitcherContainer.querySelectorAll("button");
    for (var i = 0; i < elements.length; i++) {
      elements[i].classList.remove(
        "ring-2",
        "ring-primary",
        "ring-offset-2",
        "ring-offset-white",
        "dark:ring-offset-slate-900",
      );
    }

    btn.classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );

    var docStyle = `--color-primary: ${btn.getAttribute("data-primary")}; --color-secondary: ${btn.getAttribute("data-secondary")}; --color-accent: ${btn.getAttribute("data-accent")}`;
    document.documentElement.style.cssText = docStyle;

    if (save) {
      localStorage.setItem("theme", docStyle);
    }
  }

  function themeSwitcher() {
    themeSwitcherContainer.addEventListener("click", function (e) {
      var btn = e.target.closest("button");
      if (!btn || !themeSwitcherContainer.contains(btn)) return;
      applyTheme(btn, true);
    });
  }
  themeSwitcher();

  if (localStorage.getItem("theme")) {
    document.documentElement.style.cssText = localStorage.getItem("theme");
    buttons[0].classList.add(
      "ring-2",
      "ring-primary",
      "ring-offset-2",
      "ring-offset-white",
      "dark:ring-offset-slate-900",
    );
  } else {
    applyTheme(buttons[0], true);
  }
}

// reset font&theme
if (reset) {
  reset.addEventListener("click", function () {
    localStorage.removeItem("font-family");
    localStorage.removeItem("theme");
    setActiveButton("tajawal");
    document.body.classList.add("font-tajawal");
    applyTheme(buttons[0], true);
  });
}

// menu toggle

if (mobileMenuBtn && navLinksForNav) {
  if (icon) {
    icon.classList.add("fa-bars");
  }

  function openMenu() {
    navLinksForNav.classList.add("active");
    if (icon) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-times");
    }
    mobileMenuBtn.setAttribute("aria-label", "إغلاق القائمة");
  }

  function closeMenu() {
    navLinksForNav.classList.remove("active");
    if (icon) {
      icon.classList.remove("fa-times");
      icon.classList.add("fa-bars");
    }
    mobileMenuBtn.setAttribute("aria-label", "فتح القائمة");
  }

  mobileMenuBtn.addEventListener("click", function () {
    if (navLinksForNav.classList.contains("active")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  for (var i = 0; i < navLinksAnchors.length; i++) {
    navLinksAnchors[i].addEventListener("click", closeMenu);
  }
}
// menu toggle end
