(function () {
    "use strict";

    var nav = document.getElementById("siteNav");
    var menu = document.getElementById("navMenu");
    var toTop = document.querySelector(".to-top");

    // Solid nav + back-to-top button once the page is scrolled
    function onScroll() {
        var y = window.pageYOffset || document.documentElement.scrollTop;
        if (nav) nav.classList.toggle("is-scrolled", y > 24);
        if (toTop) toTop.classList.toggle("is-visible", y > 600);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Mobile menu: give the bar a background while open, close after a tap
    if (nav && menu && window.bootstrap) {
        var collapse = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
        menu.addEventListener("show.bs.collapse", function () { nav.classList.add("is-open"); });
        menu.addEventListener("hidden.bs.collapse", function () { nav.classList.remove("is-open"); });
        menu.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", function () {
                if (menu.classList.contains("show")) collapse.hide();
            });
        });
    }

    // Highlight the nav link of the section in view
    var links = document.querySelectorAll('.nav-links a[href^="#"]');
    if ("IntersectionObserver" in window && links.length) {
        var byId = {};
        links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
        var spy = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting && byId[e.target.id]) {
                    links.forEach(function (a) { a.classList.remove("active"); });
                    byId[e.target.id].classList.add("active");
                }
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        Object.keys(byId).forEach(function (id) {
            var el = document.getElementById(id);
            if (el) spy.observe(el);
        });
    }

    // Show the newest projects first, older ones behind a button
    var grid = document.getElementById("projectGrid");
    var more = document.getElementById("showMoreProjects");
    if (grid && more && grid.querySelector(".project-extra")) {
        grid.classList.add("is-collapsed");
        more.hidden = false;
        more.addEventListener("click", function () {
            grid.classList.remove("is-collapsed");
            grid.querySelectorAll(".project-extra").forEach(function (el) { el.classList.add("is-visible"); });
            more.remove();
        });
    }

    // Fade sections in as they scroll into view
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add("is-visible");
                    io.unobserve(e.target);
                }
            });
        }, { rootMargin: "0px 0px -8% 0px" });
        reveals.forEach(function (el) { io.observe(el); });
    } else {
        reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    // Contact form posts to Formspree (https://formspree.io). No credentials live here:
    // the form ID in the action URL is public and only lets visitors submit to it.
    var form = document.getElementById("contactForm");
    if (form) {
        var status = document.getElementById("confirm-message");
        var button = document.getElementById("sendMessageButton");
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            if (!form.checkValidity()) {
                form.reportValidity();
                return;
            }
            button.disabled = true;
            status.textContent = "Sending...";
            fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { "Accept": "application/json" }
            }).then(function (response) {
                if (response.ok) {
                    status.textContent = "Message sent. Thanks, I'll get back to you soon!";
                    form.reset();
                } else {
                    status.textContent = "Sorry, something went wrong. Please email me directly.";
                }
            }).catch(function () {
                status.textContent = "Sorry, something went wrong. Please email me directly.";
            }).finally(function () {
                button.disabled = false;
            });
        });
    }
})();
