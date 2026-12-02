document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const navbarMenu = document.querySelector("#navbarMenu");

    if (navbar) {
    const updateNavbar = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 50);
    };

    window.addEventListener("scroll", updateNavbar);
    updateNavbar();
}

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            link.classList.add("active");

            if (navbarMenu.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(
                    navbarMenu
                ).hide();
            }
        });
    });

    const aboutSection = document.querySelector(".about-section");

    if (!aboutSection) return;

    const aboutItems = aboutSection.querySelectorAll(
        ".about-content, .about-images"
    );

    aboutItems.forEach(function (item) {
        item.style.opacity = "0";
        item.style.transform = "translateY(25px)";
        item.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                entry.target.classList.add("service-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    aboutItems.forEach(function (item) {
        observer.observe(item);
    });

    const cards = document.querySelectorAll(".service-card");

  

    cards.forEach(function (card, index) {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition =
            `opacity 0.7s ease ${index * 0.15}s, transform 0.7s ease ${index * 0.15}s`;

        observer.observe(card);

    });

    const style = document.createElement("style");

    style.textContent = `
        .service-card.service-visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;

    document.head.appendChild(style);
     document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const eventType = document.getElementById("contactEvent").value;
    const message = document.getElementById("contactMessage").value.trim();

    const text = [
      "السلام عليكم، أرغب في الاستفسار عن خدمات الضيافة.",
      "الاسم: " + name,
      "رقم الجوال: " + phone,
      "نوع المناسبة: " + eventType,
      "التفاصيل: " + (message || "لا توجد تفاصيل إضافية")
    ].join("\n");
this.reset();

window.open("https://wa.me/966560556856?text=" + encodeURIComponent(text), "_blank");  });
document.getElementById("footer-year").textContent = new Date().getFullYear();
});
