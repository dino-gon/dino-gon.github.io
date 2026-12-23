/*************************************************
 * Customer: DIR
 * File: nav_main.js
 * Revision: 0.01
 * Date: July 2022
 * Author: Dino Gonatas
 * Content: Primary Style Sheet
 *
 ************************************************/

/**
 * #.# Section title
 *
 * Description of section, whether or not it has media queries, etc.
 */
function getWindowNameTheme() {
  try {
    const match = (window.name || "").match(/(?:^|;)dir-theme=(dark|light)(?:;|$)/);
    if (match) return match[1] === "dark";
  } catch (e) {}
  return null;
}

function setWindowNameTheme(isDark) {
  try {
    const cleaned = (window.name || "")
      .replace(/(?:^|;)dir-theme=(?:dark|light)(?=;|$)/g, "")
      .replace(/^;|;$/g, "");
    const token = "dir-theme=" + (isDark ? "dark" : "light");
    window.name = cleaned ? cleaned + ";" + token : token;
  } catch (e) {}
}

function getInitialDarkPreference() {
  if (window.location && window.location.protocol === "file:") {
    const winTheme = getWindowNameTheme();
    if (winTheme !== null) return winTheme;
  }
  try {
    const saved = localStorage.getItem("darkvariableName");
    if (saved === "dark-mode") return true;
    if (saved === "body") return false;
  } catch (e) {}
  const winTheme = getWindowNameTheme();
  if (winTheme !== null) return winTheme;
  return (
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

function applyThemeClass(isDark) {
  document.documentElement.classList.toggle("dark-mode", isDark);
  if (document.body) {
    document.body.classList.toggle("dark-mode", isDark);
  }
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute("content", isDark ? "#111827" : "#e2e7ea");
  }
}

function syncThemeUI() {
  const isDark = getInitialDarkPreference();
  applyThemeClass(isDark);
  try {
    localStorage.setItem("darkvariableName", isDark ? "dark-mode" : "body");
  } catch (e) {}

  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    const actionLabel = isDark ? "Light" : "Dark";
    themeToggle.innerHTML =
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8">' +
      (isDark
        ? '<circle cx="12" cy="12" r="3.5"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path>'
        : '<path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z"></path>') +
      "</svg><span>" +
      actionLabel +
      "</span>";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }
}

// Apply theme immediately on script load to avoid light-mode flash
applyThemeClass(getInitialDarkPreference());

const DEFAULT_QUOTES = [
  {
    quote:
      "Engineering is not merely knowing and being knowledgeable, like a walking encyclopedia; engineering is not merely analysis; engineering is not merely the possession of the capacity to get elegant solutions to non-existent engineering problems; engineering is practicing the art of the organising forces of technological change… Engineers operate at the interface between science and society.",
    source: "Gordon Stanley Brown",
  },
  {
    quote: "At that time (1909) the chief engineer was almost always the chief test pilot as well. That had the fortunate result of eliminating poor engineering early in aviation.",
    source: "Igor Sikorsky",
  },
  {
    quote: "Manufacturing is more than just putting parts together. It’s coming up with ideas, testing principles and perfecting the engineering as well as final assembly.",
    source: "James Dyson",
  },
  {
    quote: "Experience serves not only to confirm theory, but differs from it without disturbing it, it leads to new truths which theory only has not been able to reach.",
    source: "Dalembert",
  },
  {
    quote: "Engineering ... to define rudely but not inaptly, is the art of doing that well with one dollar, which any bungler can do with two after a fashion.",
    source: "Arthur M. Wellington",
  },
  {
    quote: "Engineering is the science of economy, of conserving energy, kinetic and potential, provided and stored up by nature for the use of man. It is the business of engineering to utilise this energy to the best advantage, so that there may be the least possible waste.",
    source: "William A. Smith",
  },
  {
    quote: "From the laying out of a line of a tunnel to its final completion, the work may be either a series of experiments made at the expense of the proprietors of the project, or a series of judicious applications of the results of previous experience.",
    source: "H.S. Drinker",
  },
  {
    quote: "Engineering refers to the practice of organizing the design and construction [and, I would add operation] of any artifice which transforms the physical world around us to meet some recognized need.",
    source: "G.F.C. Rogers",
  },
  {
    quote: "Absence of Quality is the essence of squareness.",
    source: "Robert M. Pirsig",
  },
  {
    quote: "I’ve never seen a job being done by a five-hundred-person engineering team that couldn’t be done better by fifty people.",
    source: "C. Gordon Bell",
  },
];

function initNavAndFooter() {
  syncThemeUI();
  populateMenu();

  const id = getValueByName("nav-bar");
  const quoteFile = "res/quotes.json";
  fetch(quoteFile)
    .then((response) => {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.json();
    })
    .then((data) => populateFooter(id, data))
    .catch((error) => {
      console.warn("Using fallback quotes (failed to load quotes.json):", error);
      populateFooter(id, DEFAULT_QUOTES);
    });
}

window.addEventListener("pageshow", syncThemeUI);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initNavAndFooter);
} else {
  initNavAndFooter();
}

function darkModeSelect() {
  const isDark = !document.documentElement.classList.contains("dark-mode");
  applyThemeClass(isDark);
  setWindowNameTheme(isDark);
  try {
    localStorage.setItem("darkvariableName", isDark ? "dark-mode" : "body");
  } catch (e) {}

  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    const actionLabel = isDark ? "Light" : "Dark";
    themeToggle.innerHTML =
      '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8">' +
      (isDark
        ? '<circle cx="12" cy="12" r="3.5"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path>'
        : '<path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z"></path>') +
      "</svg><span>" +
      actionLabel +
      "</span>";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }
}

/**
 * #.# Section title
 *
 * Description of section, whether or not it has media queries, etc.
 */
function populateMenu() {
  const logoBtn =
    '<a class="nav-brand" href="index.html">' +
    '<img class="img" src="image/dg_01.png" alt="">' +
    "<span>DIR Solutions</span></a>";

  const homeBtn =
    '<div class="menubuttons" id="index">' +
    '<a class="menu-button" href="index.html">Home</a></div>';

  const developBtn =
    '<div class="menubuttons" id="development">' +
    '<a class="menu-dropdown" href="development.html" aria-haspopup="true" aria-expanded="false">Development</a>' +
    '<div class="dropdown-content">' +
    '<a href="development.html">Product Design</a>' +
    '<a href="development-process.html">Development Process</a>' +
    '<a href="our-work.html">Our Work</a>' +
    "</div></div>";

  const manufactBtn =
    '<div class="menubuttons" id="manufacturing">' +
    '<a class="menu-dropdown" href="manufacturing.html" aria-haspopup="true" aria-expanded="false">Manufacturing</a>' +
    '<div class="dropdown-content">' +
    '<a href="manufacturing.html">Manufacturing &amp; Process</a>' +
    '<a href="man_ppap.html">Production Readiness &amp; PPAP</a>' +
    "</div></div>";

  const consultBtn =
    '<div class="menubuttons" id="consulting">' +
    '<a class="menu-button" href="consulting.html">Consulting</a></div>';

  const aboutBtn =
    '<div class="menubuttons" id="who">' +
    '<a class="menu-dropdown" href="who-we-are.html" aria-haspopup="true" aria-expanded="false">About Us</a>' +
    '<div class="dropdown-content">' +
    '<a href="who-we-are.html">Who We Are</a>' +
    '<a href="how-we-work.html">How We Work</a>' +
    '<a href="directors.html">Directors</a>' +
    '<a href="cs-responsibility.html">Corporate Social Responsibility</a>' +
    '<a href="partners.html">Partners &amp; Alliances</a>' +
    '<a href="quality.html">Quality</a>' +
    "</div></div>";

  const contactBtn =
    '<div class="menubuttons" id="contact">' +
    '<a class="menu-button" href="contact.html">Contact</a></div>';

  const isDark = document.documentElement.classList.contains("dark-mode");
  const themeLabel = isDark ? "Light" : "Dark";
  const themeIcon = isDark
    ? '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3.5"></circle><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"></path></svg>'
    : '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.5 8.5 0 1 0 20.2 15.2Z"></path></svg>';
  const themeBtn =
    '<button class="dark-button theme-toggle" type="button" onclick="darkModeSelect()" ' +
    'aria-label="Switch to ' +
    themeLabel.toLowerCase() +
    '" aria-pressed="' +
    isDark +
    '">' +
    themeIcon +
    "<span>" +
    themeLabel +
    "</span>" +
    "</button>";

  const bar =
    '<nav class="navigation-main" id="navbar" aria-label="Main navigation">' +
    logoBtn +
    '<button class="nav-menu-toggle" type="button" aria-controls="primary-navigation" aria-expanded="false">' +
    '<span class="nav-menu-icon" aria-hidden="true"><span></span><span></span><span></span></span>Menu</button>' +
    '<div class="nav-links" id="primary-navigation">' +
    homeBtn +
    developBtn +
    manufactBtn +
    consultBtn +
    aboutBtn +
    contactBtn +
    '</div><div class="nav-actions">' +
    themeBtn +
    "</div></nav>";

  const navHost = document.getElementById("main-nav-bar");
  if (navHost) navHost.innerHTML = bar;
  // Enhance keyboard accessibility after HTML is injected
  setupMenuKeyboard();
}

function setupMenuKeyboard() {
  const menuButtons = document.querySelectorAll(".menubuttons");
  menuButtons.forEach((btn) => {
    btn.addEventListener("keydown", (e) => {
      const anchor = btn.querySelector("a.menu-dropdown, a.menu-button");
      const dropdown = btn.querySelector(".dropdown-content");
      if (e.key === "Enter" || e.key === " ") {
        // If the anchor is a real navigation link (not a pure toggle), record
        // the menu id so the destination page can restore the open state.
        const href =
          anchor && anchor.getAttribute ? anchor.getAttribute("href") : null;
        if (dropdown && (href === "#" || href === "" || href === null)) {
          // This is a toggle-only anchor; prevent default and toggle open state.
          e.preventDefault();
          btn.classList.toggle("open");
          if (anchor)
            anchor.setAttribute(
              "aria-expanded",
              btn.classList.contains("open")
            );
        }
      } else if (e.key === "Escape") {
        btn.classList.remove("open");
        if (anchor) anchor.setAttribute("aria-expanded", "false");
      }
    });

    // make click record intent to open the dropdown after navigation
    const anchor = btn.querySelector("a.menu-dropdown, a.menu-button");
    if (anchor) {
      anchor.addEventListener("click", (ev) => {
        const dropdown = btn.querySelector(".dropdown-content");
        const href = anchor.getAttribute("href");
        if (dropdown && (href === "#" || href === "" || href === null)) {
          // Toggle-only anchor (no navigation)
          ev.preventDefault();
          btn.classList.toggle("open");
          anchor.setAttribute("aria-expanded", btn.classList.contains("open"));
        }
        // Otherwise allow navigation to proceed
      });
    }

    // Close dropdown when any dropdown link is clicked (immediate),
    // and ensure dropdown clears shortly after mouse leaves the button.
    const dropdownLinks = btn.querySelectorAll(".dropdown-content a");
    if (dropdownLinks.length) {
      dropdownLinks.forEach((link) => {
        link.addEventListener("click", () => {
          btn.classList.remove("open");
          const a = btn.querySelector("a.menu-dropdown, a.menu-button");
          if (a) a.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Mouseenter/mouseleave: delay close by 1s after cursor leaves
    btn.addEventListener("mouseenter", () => {
      if (btn._closeTimer) {
        clearTimeout(btn._closeTimer);
        btn._closeTimer = null;
      }
    });

    btn.addEventListener("mouseleave", () => {
      if (btn._closeTimer) clearTimeout(btn._closeTimer);
      btn._closeTimer = setTimeout(() => {
        btn.classList.remove("open");
        const a = btn.querySelector("a.menu-dropdown, a.menu-button");
        if (a) a.setAttribute("aria-expanded", "false");
        btn._closeTimer = null;
      }, 1000);
    });
  });

  const navbar = document.getElementById("navbar");
  const menuToggle = document.querySelector(".nav-menu-toggle");
  if (navbar && menuToggle) {
    menuToggle.addEventListener("click", () => {
      setNavigationOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });
    navbar.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => setNavigationOpen(false));
    });
    document.addEventListener("click", (event) => {
      if (!navbar.contains(event.target)) setNavigationOpen(false);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setNavigationOpen(false);
      document.querySelectorAll(".menubuttons.open").forEach((b) => {
        b.classList.remove("open");
        const a = b.querySelector("a.menu-dropdown, a.menu-button");
        if (a) a.setAttribute("aria-expanded", "false");
      });
    }
  });
}

function setNavigationOpen(isOpen) {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.querySelector(".nav-menu-toggle");
  if (!navbar || !menuToggle) return;
  navbar.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

/**
 * #.# Section title
 *
 * Description of section, whether or not it has media queries, etc.
 */
function populateFooter(id, quoteArray) {
  let footer = "";

  if (quoteArray && quoteArray.length > 0) {
    // Safely map section id to index; fall back to 0 if unknown
    let idIndex = 0;
    if (id && mySections.indexOf(id) !== -1) {
      idIndex = mySections.indexOf(id);
    }

    // Ensure we don't exceed array bounds
    if (idIndex >= quoteArray.length) {
      idIndex = idIndex % quoteArray.length;
    }

    const entry = quoteArray[idIndex];
    if (entry && entry.quote) {
      footer +=
        '<div class="foot-quote">' +
        '<div class="foot-text">' +
        entry.quote +
        "</div>" +
        '<div class="quoted-source">' +
        (entry.source || "") +
        "</div>" +
        "</div>";
    }
  }

  let footerInfo =
    '<div class="footer-info">' +
    '<div class="footer-company">' +
    "<strong>DIR Solutions</strong> · Westville, KwaZulu-Natal, South Africa · " +
    '<a href="mailto:graysinfosys@iafrica.com">info@dir-solutions.com</a>' +
    "</div>" +
    '<nav class="footer-links" aria-label="Footer navigation">' +
    '<a href="development.html">Development</a>' +
    '<a href="manufacturing.html">Manufacturing</a>' +
    '<a href="consulting.html">Consulting</a>' +
    '<a href="our-work.html">Our Work</a>' +
    '<a href="how-we-work.html">How We Work</a>' +
    '<a href="contact.html">Contact</a>' +
    "</nav></div>";

  let license =
    '<div class="license"><div>' +
    '<a rel="license" href="https://creativecommons.org/licenses/by-nc-nd/4.0/">' +
    '<img alt="Creative Commons License" style="border-width: 0" ' +
    'src="https://i.creativecommons.org/l/by-nc-nd/4.0/88x31.png"></a></div>' +
    '<div class="text-general">This work is licensed under a ' +
    '<a rel="license" href="https://creativecommons.org/licenses/by-nc-nd/4.0/">' +
    "Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 " +
    "International License.</a>" +
    "</div></div>";

  footer += footerInfo + license;

  const footerHost = document.getElementById("footer-bar");
  if (footerHost) footerHost.innerHTML = footer;
}

/**
 * #.# Section title
 *
 * Description of section, whether or not it has media queries, etc. 'nav-bar'
 */
function getValueByName(id) {
  const scriptEl = document.getElementById(id);
  if (!scriptEl) return null;
  try {
    const srcUrl = new URL(scriptEl.src, window.location.href);
    const mainId =
      srcUrl.searchParams.get("main_id") || srcUrl.searchParams.get("main");
    const subId = srcUrl.searchParams.get("sub_id") || null;
    if (mainId) {
      // set active class safely
      const el = document.getElementById(mainId);
      if (el) el.classList.add("active");
      return mainId;
    }
    return subId;
  } catch (e) {
    return null;
  }
}

/**
 * #.# Section title
 *
 * Description of section, whether or not it has media queries, etc.
 */
/*const myjson = '[ \
  { \
    "quote": "Engineering is not merely knowing and being knowledgeable, \
    like a walking encyclopedia; engineering is not merely analysis; engineering \
    is not merely the possession of the capacity to get elegant solutions to \
    non-existent engineering problems; engineering is practicing the art of the \
    organising forces of technological change… Engineers operate at the interface \
    between science and society.", \
    "source": "Gordon Stanley Brown" \
  }, \
  { \
    "quote": "Absence of Quality is the essence of squareness.", \
    "source": "Robert M. Pirsig" \
  }, \
  { \
    "quote": "At that time (1909) the chief engineer was almost always the \
    chief test pilot as well. That had the fortunate result of eliminating poor \
    engineering early in aviation.", \
    "source": "Igor Sikorsky" \
  }, \
  { \
    "quote": "Experience serves not only to confirm theory, but differs \
    from it without disturbing it, it leads to new truths which theory only \
    has not been able to reach.", \
    "source": "Dalembert" \
  }, \
  { \
    "quote": "Engineering ... to define rudely but not inaptly, is the art of \
    doing that well with one dollar, which any bungler can do with two after a \
    fashion.", \
    "source": "Arthur M. Wellington" \
  }, \
  { \
    "quote": "Engineering is the science of economy, of conserving energy, \
    kinetic and potential, provided and stored up by nature for the use of man. \
    It is the business of engineering to utilise this energy to the best \
    advantage, so that there may be the least possible waste.", \
    "source": "William A. Smith" \
  }, \
  { \
    "quote": "From the laying out of a line of a tunnel to its final \
    completion, the work may be either a series of experiments made at the \
    expense of the proprietors of the project, or a series of judicious \
    applications of the results of previous experience.", \
    "source": "H.S. Drinker" \
  }, \
  { \
    "quote": "Engineering refers to the practice of organizing the design \
    and construction [and, I would add operation] of any artifice which \
    transforms the physical world around us to meet some recognized need.", \
    "source": "G.F.C. Rogers" \
  }, \
  { \
    "quote": "Absence of Quality is the essence of squareness.", \
    "source": "Robert M. Pirsig" \
  }, \
  { \
    "quote": "I’ve never seen a job being done by a five-hundred-person \
    engineering team that couldn’t be done better by fifty people.", \
    "source": "C. Gordon Bell" \
  }, \
  { \
    "quote": "Manufacturing is more than just putting parts together. \
    It’s coming up with ideas, testing principles and perfecting the \
    engineering as well as final assembly.", \
    "source": "James Dyson" \
  }, \
  { \
    "quote": "Strive for perfection in everything you do. Take the best that \
    exists and make it better. When it does not exist, design it.", \
    "source": "Sir Henry Royce" \
  }, \
  { \
    "quote": "The most important thing is to keep the most important thing \
    the most important thing.", \
    "source": "Donald P. Coduto" \
  }, \
  { \
    "quote": "", \
    "source": "" \
  }, \
  { \
    "quote": "A good scientist is a person with original ideas. A good \
    engineer is a person who makes a design that works with as few ideas \
    as possible. There are no prima donnas in engineering.", \
    "source": "Freeman Dyson" \
  }, \
  { \
    "quote": "The scientist discovers a new type of material or energy \
    and the engineer discovers a new use for it.", \
    "source": "Gordon Lindsay Glegg" \
  }, \
  { \
    "quote": "Engineering is the professional and systematic application \
    of science to the efficient utilisation of natural resources to produce \
    wealth.", \
    "source": "Theodore Jesse Hoover" \
  }, \
  { \
    "quote": "Science can amuse and fascinate us all, but it is \
    engineering that changes the world.", \
    "source": "Isaac Asimov" \
  }, \
  { \
    "quote": "When I am working on a problem, I never think about beauty \
    but when I have finished, if the solution is not beautiful, I know it \
    is wrong.", \
    "source": "R. Buckminster Fuller" \
  } \
]';*/
// https://www.workflowmax.com/blog/101-engineering-quotes-from-the-minds-of-innovators

const mySections = [
  "index",
  "development",
  "manufacturing",
  "consulting",
  "who",
  "directors",
  "csr",
  "partners",
  "quality",
  "contact",
];

/*var footer = '';
  footer += '<div class="foot-text">';

  var id = getValueByName("id");
  
  if (id == 'index') {
    footer += 'Engineering is not merely knowing and being knowledgeable, \
    like a walking encyclopedia; engineering is not merely analysis; engineering \
    is not merely the possession of the capacity to get elegant solutions to \
    non-existent engineering problems; engineering is practicing the art of the \
    organising forces of technological change… Engineers operate at the interface \
    between science and society.';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'Gordon Stanley Brown';
  } 
  else if (id === "development") {
    footer += 'Absence of Quality is the essence of squareness.';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'Robert M. Pirsig';
  }
  else if (id === "manufacturing") {
    footer += 'need another';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'Gordon Stanley Brown';
  }
  else if (id === "consulting") {
    footer += 'need another';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'Gordon Stanley Brown';
  }
  else if (id === "who") {
    footer += 'Engineering ... to define rudely but not inaptly, is the art of \
    doing that well with one dollar, which any bungler can do with two after a \
    fashion.';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'Gordon Stanley Brown';
  }
  else if (id === "directors") {
    footer += 'Engineering is the science of economy, of conserving energy, \
    kinetic and potential, provided and stored up by nature for the use of man. \
    It is the business of engineering to utilise this energy to the best \
    advantage, so that there may be the least possible waste.';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'William A. Smith';
  }
  else if (id === "csr") {
    footer += 'From the laying out of a line of a tunnel to its final \
    completion, the work may be either a series of experiments made at the \
    expense of the proprietors of the project, or a series of judicious \
    applications of the results of previous experience.';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'H.S. Drinker';
  }
  else if (id === "partners") {
    footer += 'Engineering refers to the practice of organizing the design \
    and construction [and, I would add operation] of any artifice which \
    transforms the physical world around us to meet some recognized need.';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'G.F.C. Rogers';
  }
  else if (id === "quality") {
    footer += 'Absence of Quality is the essence of squareness.';
    footer += '</div>';
    footer += '<div class="quoted-source">';
    footer += 'Robert M. Pirsig';
  }




  footer += '</div>';
  footer += '</footer>';

$("#footer-bar").html(footer);*/
