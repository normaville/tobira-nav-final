const narrowScreen = window.matchMedia("(max-width: 40rem)");

document.querySelectorAll(".js-has-submenu").forEach((item) => {
    const link = item.querySelector(".nav-link");
    const button = item.querySelector(".js-button");
    const submenu = document.getElementById(button.getAttribute("aria-controls"));

    const setExpanded = (expanded) => {
        button.setAttribute("aria-expanded", String(expanded));
        submenu.hidden = !expanded;
    };

    button.addEventListener("click", () => {
        setExpanded(submenu.hidden);
    });

    link.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse" && !narrowScreen.matches) {
            setExpanded(true);
        }
    });

    item.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse" && !narrowScreen.matches &&
                !item.contains(document.activeElement)) {
            setExpanded(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || event.defaultPrevented || submenu.hidden) {
            return;
        }

        if (item.contains(document.activeElement)) {
            event.preventDefault();
            button.focus();
        }
        setExpanded(false);
    });

    item.addEventListener("focusout", (event) => {
        if (!item.contains(event.relatedTarget)) {
            setExpanded(false);
        }
    });
});

const menuButton = document.getElementById("hamburger");
const navList = document.getElementById(menuButton.getAttribute("aria-controls"));

const setNavigationOpen = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    navList.hidden = !open;
};

const syncNavigationLayout = () => {
    if (narrowScreen.matches) {
        menuButton.hidden = false;
        setNavigationOpen(navList.contains(document.activeElement));
    } else {
        setNavigationOpen(true);
        if (document.activeElement === menuButton) {
            navList.querySelector(".nav-link").focus();
        }
        menuButton.hidden = true;
    }
};

menuButton.addEventListener("click", () => setNavigationOpen(navList.hidden));

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !event.defaultPrevented &&
            narrowScreen.matches && !navList.hidden &&
            (navList.contains(document.activeElement) || document.activeElement === menuButton)) {
        event.preventDefault();
        menuButton.focus();
        setNavigationOpen(false);
    }
});

narrowScreen.addEventListener("change", syncNavigationLayout);
syncNavigationLayout();