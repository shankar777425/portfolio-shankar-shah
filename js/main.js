
/* =========================================
   SHANKAR PORTFOLIO — MAIN JAVASCRIPT
   Intro JavaScript remains untouched.
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const portfolio = document.querySelector("#portfolio");

    if (!portfolio) return;

    const navLinks = portfolio.querySelectorAll(".nav-link");
    const sections = portfolio.querySelectorAll(
        ".section[id]"
    );

    // Accessible mobile navigation menu
    const menuToggle = portfolio.querySelector(".menu-toggle");
    const navigation = portfolio.querySelector("#primary-navigation");

    function closeMobileMenu() {
        if (!menuToggle || !navigation) return;
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        navigation.classList.remove("is-open");
    }

    if (menuToggle && navigation) {
        menuToggle.addEventListener("click", () => {
            const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", String(!isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Open navigation menu" : "Close navigation menu"
            );
            navigation.classList.toggle("is-open", !isOpen);
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 760) closeMobileMenu();
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") closeMobileMenu();
        });
    }

    // Smooth navigation
    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || !targetId.startsWith("#")) return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();
            closeMobileMenu();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches ? "auto" : "smooth",
                block: "start"
            });

            history.replaceState(null, "", targetId);
            setActiveLink(targetId);
        });
    });

    // Update active navigation link
    function setActiveLink(id) {
        navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === id;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    // Observe sections while scrolling
    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0) {
                    setActiveLink(
                        "#" + visibleSections[0].target.id
                    );
                }
            },
            {
                root: null,
                rootMargin: "-20% 0px -55% 0px",
                threshold: [0, 0.1, 0.25, 0.5, 0.75]
            }
        );

        sections.forEach((section) => {
            observer.observe(section);
        });
    }

    // Set initial active link
    const initialHash = window.location.hash;
    const initialSection = initialHash &&
        portfolio.querySelector(initialHash);

    if (initialSection) {
        setActiveLink(initialHash);
    } else {
        setActiveLink("#home");
    }
});