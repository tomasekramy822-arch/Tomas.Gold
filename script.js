const menuToggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("mainMenu");
const menuBackdrop = document.querySelector(".menu-backdrop");

const closeMenu = () => {
    menu?.classList.remove("open");
    menuBackdrop?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menu?.setAttribute("aria-hidden", "true");
};

menuToggle?.addEventListener("click", () => {
    const isOpen = menu?.classList.toggle("open") ?? false;
    menuBackdrop?.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menu?.setAttribute("aria-hidden", String(!isOpen));
});

menuBackdrop?.addEventListener("click", closeMenu);

menu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        closeMenu();
    });
});
