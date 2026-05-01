fetch("js-fetch/nav.html")
    .then(res => res.text())
    .then(data => {
        document.querySelectorAll("nav").forEach(el => {
            el.innerHTML = data;
            setupNavHandlers(el);
        });
    });

function openNav(nav) {
    if (nav instanceof Element) {
        nav.classList.add('nav-open');
        return;
    }
    document.querySelectorAll('nav').forEach(n => n.classList.add('nav-open'));
}

function closeNav(nav) {
    if (nav instanceof Element) {
        nav.classList.remove('nav-open');
        return;
    }
    document.querySelectorAll('nav').forEach(n => n.classList.remove('nav-open'));
}

function setupNavHandlers(nav) {
    const openBtn = document.querySelector(".nav-button-open");
    const closeBtn = nav.querySelector(".nav-button-close");

    if (openBtn) {
        openBtn.addEventListener("click", () => openNav(nav));
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => closeNav(nav));
    }

    document.addEventListener("click", (event) => {
        const isClickInsideNav = nav.contains(event.target);
        const isClickOnOpenBtn = openBtn && openBtn.contains(event.target);
        const isClickOnCloseBtn = closeBtn && closeBtn.contains(event.target);

        if (!isClickInsideNav && !isClickOnOpenBtn && !isClickOnCloseBtn) {
            closeNav(nav);
        }
    });
}