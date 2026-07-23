// ==========================================
// NovaCare Clinic - Responsive Navigation
// ==========================================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

// Toggle Mobile Menu
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close Menu After Clicking a Link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ==========================================
// Sticky Navbar Shadow
// ==========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 20) {
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "0 5px 15px rgba(0,0,0,0.08)";
    }

});

// ==========================================
// Active Navigation Link
// ==========================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});

// ==========================================
// Smooth Scrolling
// ==========================================

navItems.forEach(link => {

    const href = link.getAttribute("href");

    // Apply smooth scroll only for internal links (#section)
    if (href.startsWith("#")) {

        link.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(href);

            if (target) {

                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: "smooth"
                });

            }

        });

    }

});

// ==========================================
// Close Mobile Menu on Window Resize
// ==========================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
        navLinks.classList.remove("active");
    }

});