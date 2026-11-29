const menuToggle = document.querySelector(".menu-toggle");
const navbarMenu = document.querySelector(".navbar-menu");
const desktopMedia = window.matchMedia("(min-width: 1025px)");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-gallery-card");
const projectModal = document.querySelector("#project-modal");
const projectDetailButtons = document.querySelectorAll(".project-detail-btn");
const projectModalClose = document.querySelector(".project-modal-close");
const projectModalTitle = document.querySelector(".project-modal-title");
const projectModalImage = document.querySelector(".project-modal-image");
const projectModalLocation = document.querySelector(".project-modal-location");
const projectModalYear = document.querySelector(".project-modal-year");
const projectModalDescription = document.querySelector(".project-modal-description");
const contactForm = document.querySelector("#contact-form");
const languageButtons = document.querySelectorAll("[data-lang]");
const savedLanguage = localStorage.getItem("buildcraft-language");

let lastFocusedButton = null

menuToggle.addEventListener("click", () => {
    navbarMenu.classList.toggle("open");

    const isOpen = navbarMenu.classList.contains("open");

    if (isOpen) {
        menuToggle.textContent = "×";
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "ปิดเมนูนำทาง");
    } else {
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "เปิดเมนูนำทาง");
    }
});

desktopMedia.addEventListener("change", (event) => {
    if (event.matches) {
        navbarMenu.classList.remove("open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "เปิดเมนูนำทาง");
    }
});

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {
        filterButtons.forEach((classActive) => {
            classActive.classList.remove("active");
        });

        const selectedCategory = button.dataset.filter;
        projectCards.forEach((card) => {
            if (card.dataset.category === selectedCategory || selectedCategory === "all") {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });

        button.classList.add("active");
    });
});

let categoryFound = false;

const urlParams = new URLSearchParams(window.location.search);
const urlCategory = urlParams.get("category");

filterButtons.forEach((button) => {
    if (button.dataset.filter === urlCategory) {
        categoryFound = true;
        button.click();
    }
});

if (categoryFound === false) {
    const allButton = document.querySelector('[data-filter="all"]');
    
    if (allButton) {
        allButton.click();
    }
}

projectDetailButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const projectId = button.dataset.project;
        const selectedCard = document.getElementById(projectId);

        const projectTitle = selectedCard.querySelector("h3");
        const projectImage = selectedCard.querySelector(".gallery-photo img");
        const projectLocation = selectedCard.querySelector(".gallery-content-location p");
        const projectYear = selectedCard.querySelector(".gallery-content-date p");
        const currentLanguage = localStorage.getItem("buildcraft-language") || "th";

        const projectDescription = currentLanguage === "en"
            ? selectedCard.dataset.descriptionEn
            : selectedCard.dataset.descriptionTh;

        lastFocusedButton = button;

        projectModalTitle.textContent = projectTitle.textContent;
        projectModalLocation.textContent = projectLocation.textContent;
        projectModalYear.textContent = projectYear.textContent;
        projectModalImage.src = projectImage.src;
        projectModalImage.alt = projectTitle.textContent;
        projectModalDescription.textContent = projectDescription;

        projectModal.style.display = "flex";
        document.body.style.overflow = "hidden";
        projectModalClose.focus();
    });
});

if (projectModal && projectModalClose) {
    projectModalClose.addEventListener("click", () => {
        projectModal.style.display = "none";
        document.body.style.overflow = "";
        if (lastFocusedButton) {
            lastFocusedButton.focus();
        }
    });

    projectModal.addEventListener("click", (event) => {
        if (event.target === projectModal) {
            projectModal.style.display = "none";
            document.body.style.overflow = "";
            if (lastFocusedButton) {
                lastFocusedButton.focus();
            }
        } 
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && projectModal.style.display === "flex") {
            projectModal.style.display = "none";
            document.body.style.overflow = "";
            if (lastFocusedButton) {
                lastFocusedButton.focus();
            }
        } else if (event.key === "Tab" && projectModal.style.display === "flex") {
            event.preventDefault();
            projectModalClose.focus();
        }
    });
}

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const currentLanguage = localStorage.getItem("buildcraft-language") || "th";
        const alertMessage = translations[currentLanguage]?.["contact.demo-alert"];

        alert(alertMessage);
    });
}

function changeLanguage(lang) {
    const htmlElement = document.documentElement;
    const elements = document.querySelectorAll("[data-i18n]");
    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    const titles = document.querySelectorAll("[data-i18n-title]");

    htmlElement.lang = lang;
    localStorage.setItem("buildcraft-language", lang);

    elements.forEach((element) => {
        const key = element.dataset.i18n;
        const translatedText = translations[lang]?.[key];

        if (translatedText !== undefined) {
            element.textContent = translatedText;
        }
    });

    placeholders.forEach((element) => {
        const key = element.dataset.i18nPlaceholder;
        const translatedText = translations[lang]?.[key];

        if (translatedText !== undefined) {
            element.placeholder = translatedText;
        }
    });

    titles.forEach((element) => {
        const key = element.dataset.i18nTitle;
        const translatedText = translations[lang]?.[key];

        if (translatedText !== undefined) {
            element.title = translatedText;
        }
    });

    languageButtons.forEach((button) => {
        button.classList.remove("active");

        if (button.dataset.lang === lang) {
            button.classList.add("active");
        }
    });
}

languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedLanguage = button.dataset.lang;
        
        changeLanguage(selectedLanguage);
    });
});

if (savedLanguage === "th" || savedLanguage === "en") {
    changeLanguage(savedLanguage);
} else {
    changeLanguage("th");
}
