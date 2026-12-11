"use strict";

/* =========================================================
   PAGE ELEMENTS
========================================================= */

const rootElement = document.documentElement;

const themeToggle = document.getElementById("themeToggle");
const paletteButton = document.getElementById("paletteButton");
const themePanel = document.getElementById("themePanel");
const colourButtons = document.querySelectorAll("[data-accent-option]");

const mobileMenuButton = document.getElementById("mobileMenuButton");
const navLinksContainer = document.getElementById("navLinks");
const navLinks = document.querySelectorAll(".nav-links a");

const pageSections = document.querySelectorAll("main section[id], main header[id]");
const revealElements = document.querySelectorAll(".reveal");
const projectCards = document.querySelectorAll("[data-project-card]");
const currentYearElement = document.getElementById("currentYear");

/* =========================================================
   THEME SETUP
========================================================= */

const savedTheme = localStorage.getItem("portfolio-theme");
const savedAccent = localStorage.getItem("portfolio-accent");
const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;

function applyTheme(theme) {
    rootElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);

    const isLightTheme = theme === "light";

    if (themeToggle) {
        themeToggle.setAttribute(
            "aria-label",
            isLightTheme ? "Switch to dark mode" : "Switch to light mode"
        );
    }
}

function applyAccent(accent) {
    rootElement.setAttribute("data-accent", accent);
    localStorage.setItem("portfolio-accent", accent);

    colourButtons.forEach((button) => {
        const isSelected = button.dataset.accentOption === accent;
        button.classList.toggle("selected", isSelected);
        button.setAttribute("aria-pressed", String(isSelected));
    });
}

applyTheme(savedTheme || (systemPrefersLight ? "light" : "dark"));
applyAccent(savedAccent || "sunset");

/* =========================================================
   LIGHT / DARK MODE BUTTON
========================================================= */

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const currentTheme = rootElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
    });
}

/* =========================================================
   ACCENT COLOUR MENU
========================================================= */

function closeThemePanel() {
    if (!themePanel || !paletteButton) {
        return;
    }

    themePanel.classList.remove("open");
    paletteButton.setAttribute("aria-expanded", "false");
}

function openThemePanel() {
    if (!themePanel || !paletteButton) {
        return;
    }

    themePanel.classList.add("open");
    paletteButton.setAttribute("aria-expanded", "true");
}

if (paletteButton) {
    paletteButton.addEventListener("click", (event) => {
        event.stopPropagation();

        const isOpen = themePanel.classList.contains("open");

        if (isOpen) {
            closeThemePanel();
        } else {
            openThemePanel();
        }
    });
}

colourButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedAccent = button.dataset.accentOption;
        applyAccent(selectedAccent);
        closeThemePanel();
    });
});

document.addEventListener("click", (event) => {
    const clickedInsideThemeSelector = event.target.closest(".theme-selector");

    if (!clickedInsideThemeSelector) {
        closeThemePanel();
    }
});

/* =========================================================
   MOBILE NAVIGATION 
========================================================= */

function closeMobileMenu() {
    if (!navLinksContainer || !mobileMenuButton) {
        return;
    }

    navLinksContainer.classList.remove("open");
    mobileMenuButton.classList.remove("open");
    mobileMenuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
}

function openMobileMenu() {
    if (!navLinksContainer || !mobileMenuButton) {
        return;
    }

    navLinksContainer.classList.add("open");
    mobileMenuButton.classList.add("open");
    mobileMenuButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
}

if (mobileMenuButton) {
    mobileMenuButton.addEventListener("click", () => {
        const isOpen = navLinksContainer.classList.contains("open");

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        closeMobileMenu();
    });
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 1100) {
        closeMobileMenu();
    }
});

/* =========================================================
   ACTIVE NAVIGATION LINK
========================================================= */

const activeSectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            const sectionId = entry.target.id;

            navLinks.forEach((link) => {
                const linkTarget = link.getAttribute("href");

                link.classList.toggle(
                    "active",
                    linkTarget === `#${sectionId}`
                );
            });
        });
    },
    {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
    }
);

pageSections.forEach((section) => {
    activeSectionObserver.observe(section);
});

/* =========================================================
   SCROLL REVEAL ANIMATIONS
========================================================= */

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }

            const element = entry.target;
            element.classList.add("visible");
            observer.unobserve(element);

            // Once the entrance has finished, drop the delay so hovers react instantly
            const delay = parseFloat(element.style.getPropertyValue("--reveal-delay")) || 0;
            window.setTimeout(() => {
                element.style.setProperty("--reveal-delay", "0ms");
            }, delay + 750);
        });
    },
    {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

/* =========================================================
   PROJECT EXPAND / COLLAPSE
========================================================= */

projectCards.forEach((card) => {
    const summaryButton = card.querySelector(".work-summary");

    if (!summaryButton) {
        return;
    }

    summaryButton.addEventListener("click", () => {
        const isExpanded = card.classList.contains("expanded");

        card.classList.toggle("expanded", !isExpanded);
        summaryButton.setAttribute("aria-expanded", String(!isExpanded));
    });
});


/* =========================================================
   STAGGERED REVEALS
   Children of a [data-stagger] group fade in one after another.
   Gaps are slightly uneven so it feels natural, and capped so
   long lists never keep the user waiting.
========================================================= */

const staggerSteps = [0, 50, 95, 150, 190, 240, 280, 320];

document.querySelectorAll("[data-stagger]").forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
        const delay = staggerSteps[Math.min(index, staggerSteps.length - 1)];
        child.style.setProperty("--reveal-delay", `${delay}ms`);
    });
});

/* =========================================================
   PROJECT FILTERS
========================================================= */

const filterButtons = document.querySelectorAll("[data-filter]");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((item) => {
            item.classList.toggle("active", item === button);
        });

        projectCards.forEach((card) => {
            const matches = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("is-hidden", !matches);
        });
    });
});

/* =========================================================
   PROJECT SCREENSHOT GALLERIES
========================================================= */

const galleryButtons = document.querySelectorAll("[data-gallery-image]");

galleryButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();

        const gallery = button.closest("[data-project-gallery]");

        if (!gallery) {
            return;
        }

        const mainImage = gallery.querySelector(".main-project-image");
        const caption = gallery.querySelector(".main-project-caption");
        const thumbnailImage = button.querySelector("img");
        const nextImage = button.dataset.galleryImage;
        const nextCaption = button.dataset.galleryCaption || "";

        if (mainImage && nextImage) {
            mainImage.src = nextImage;

            if (thumbnailImage) {
                mainImage.alt = thumbnailImage.alt;
            }
        }

        if (caption) {
            caption.textContent = nextCaption;
        }

        gallery.querySelectorAll("[data-gallery-image]").forEach((item) => {
            item.classList.toggle("active", item === button);
        });
    });
});

/* =========================================================
   KEYBOARD CONTROLS
========================================================= */

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeThemePanel();
        closeMobileMenu();
    }
});

/* =========================================================
   CURRENT YEAR
========================================================= */

if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}


/* =========================================================
   UI/UX DESIGN LIGHTBOX
========================================================= */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCount = document.getElementById("lightboxCount");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxThumbs = document.getElementById("lightboxThumbs");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxClose = document.getElementById("lightboxClose");

let lightboxItems = [];
let lightboxIndex = 0;

function showLightboxImage(index) {
    if (!lightboxItems.length) {
        return;
    }

    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[lightboxIndex];

    lightboxImage.src = item.src;
    lightboxImage.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightboxCount.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;

    lightboxThumbs.querySelectorAll("button").forEach((thumb, thumbIndex) => {
        thumb.classList.toggle("active", thumbIndex === lightboxIndex);
    });
}

function openLightbox(items, title, startIndex = 0) {
    lightboxItems = items;
    lightboxTitle.textContent = title;
    lightboxThumbs.innerHTML = "";

    items.forEach((item, index) => {
        const thumb = document.createElement("button");
        thumb.type = "button";
        thumb.setAttribute("aria-label", item.caption);
        thumb.innerHTML = `<img src="${item.src}" alt="">`;
        thumb.addEventListener("click", () => showLightboxImage(index));
        lightboxThumbs.appendChild(thumb);
    });

    showLightboxImage(startIndex);
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    lightboxClose.focus();
}

function closeLightbox() {
    if (!lightbox.classList.contains("open") || lightbox.classList.contains("closing")) {
        return;
    }

    // Exit is a little faster than the enter animation
    lightbox.classList.add("closing");

    window.setTimeout(() => {
        lightbox.classList.remove("open", "closing");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.classList.remove("menu-open");
    }, 160);
}

if (lightbox) {
    document.querySelectorAll("[data-design-gallery]").forEach((card) => {
        card.addEventListener("click", () => {
            try {
                const items = JSON.parse(card.dataset.designGallery);
                openLightbox(items, card.dataset.designTitle || "Design");
            } catch (error) {
                console.error("Could not open design gallery", error);
            }
        });
    });

    document.querySelectorAll("[data-capstone-gallery]").forEach((card) => {
        let capstoneItems = [];

        try {
            capstoneItems = JSON.parse(card.dataset.capstoneGallery);
        } catch (error) {
            console.error("Could not read capstone gallery", error);
        }

        card.querySelectorAll("[data-capstone-index]").forEach((button) => {
            button.addEventListener("click", () => {
                if (capstoneItems.length) {
                    openLightbox(capstoneItems, "Visco Labs LIMS", Number(button.dataset.capstoneIndex) || 0);
                }
            });
        });
    });

    lightboxPrev.addEventListener("click", () => showLightboxImage(lightboxIndex - 1));
    lightboxNext.addEventListener("click", () => showLightboxImage(lightboxIndex + 1));
    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("open")) {
            return;
        }

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showLightboxImage(lightboxIndex - 1);
        if (event.key === "ArrowRight") showLightboxImage(lightboxIndex + 1);
    });
}
