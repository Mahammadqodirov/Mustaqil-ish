document.addEventListener("DOMContentLoaded", function () {

    // ================= MOBILE MENU =================

    const navbar = document.querySelector(".navbar");
    const headerContent = document.querySelector(".header-content");

    const menuButton = document.createElement("button");

    menuButton.className = "menu-toggle";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Menyuni ochish");
    menuButton.setAttribute("aria-expanded", "false");

    headerContent.appendChild(menuButton);

    menuButton.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuButton.innerHTML = isOpen ? "✕" : "☰";
        menuButton.setAttribute("aria-expanded", isOpen);

    });


    // Menyu havolalarini bosganda yopish

    const navLinks = document.querySelectorAll(".navbar a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");

        });

    });


    // ================= ACTIVE NAVIGATION =================

    window.addEventListener("scroll", function () {

        let currentSection = "";

        document.querySelectorAll("section[id]").forEach(function (section) {

            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach(function (link) {

            link.classList.remove("active-link");

            if (link.getAttribute("href") === "#" + currentSection) {
                link.classList.add("active-link");
            }

        });

    });


    // ================= GALLERY LIGHTBOX =================

    const galleryImages = document.querySelectorAll(".gallery-grid img");

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Yopish">&times;</button>
        <button class="lightbox-prev" aria-label="Oldingi rasm">&#10094;</button>
        <img src="" alt="Kattalashtirilgan rasm">
        <button class="lightbox-next" aria-label="Keyingi rasm">&#10095;</button>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".lightbox-close");
    const prevButton = lightbox.querySelector(".lightbox-prev");
    const nextButton = lightbox.querySelector(".lightbox-next");

    let currentImageIndex = 0;

    function showImage(index) {

        currentImageIndex =
            (index + galleryImages.length) % galleryImages.length;

        lightboxImage.src = galleryImages[currentImageIndex].src;
        lightboxImage.alt = galleryImages[currentImageIndex].alt;

    }

    galleryImages.forEach(function (image, index) {

        image.addEventListener("click", function () {

            showImage(index);

            lightbox.classList.add("show");
            document.body.style.overflow = "hidden";

        });

    });

    function closeLightbox() {

        lightbox.classList.remove("show");
        document.body.style.overflow = "";

    }

    closeButton.addEventListener("click", closeLightbox);

    nextButton.addEventListener("click", function () {
        showImage(currentImageIndex + 1);
    });

    prevButton.addEventListener("click", function () {
        showImage(currentImageIndex - 1);
    });

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    // Klaviatura orqali boshqarish

    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("show")) return;

        if (event.key === "Escape") closeLightbox();

        if (event.key === "ArrowRight") {
            showImage(currentImageIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showImage(currentImageIndex - 1);
        }

    });


    // ================= STATISTICS ANIMATION =================

    const statistics = document.querySelectorAll(".stat-item h2");

    const observer = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                const element = entry.target;
                const originalText = element.textContent.trim();
                const number = parseInt(originalText.replace(/\D/g, ""));

                if (!Number.isNaN(number) && number > 0) {

                    let count = 0;
                    const duration = 1500;
                    const interval = 20;
                    const increment = number / (duration / interval);

                    const counter = setInterval(function () {

                        count += increment;

                        if (count >= number) {

                            count = number;
                            clearInterval(counter);

                        }

                        element.textContent =
                            Math.floor(count) +
                            (originalText.includes("+") ? "+" : "");

                    }, interval);

                }

                observer.unobserve(element);

            }

        });

    }, { threshold: 0.5 });

    statistics.forEach(function (item) {
        observer.observe(item);
    });


    // ================= SCROLL TO TOP =================

    const topButton = document.createElement("button");

    topButton.className = "scroll-top";
    topButton.innerHTML = "↑";
    topButton.setAttribute("aria-label", "Yuqoriga qaytish");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ================= SCROLL REVEAL =================

    const revealElements = document.querySelectorAll(
        ".direction-card, .teacher-card, .news-card, .contact-item, .about-content"
    );

    const revealObserver = new IntersectionObserver(function (entries, observer) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-active");

                observer.unobserve(entry.target);

            }

        });

    }, { threshold: 0.15 });

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });


    console.log("Kasb-hunar maktabi sayti muvaffaqiyatli ishga tushdi!");

});