/* ===========================
   SHARED NAVBAR ACTIVE LINK
   Highlights the nav link that
   matches the current page URL
   =========================== */

document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll(".navbar-nav .nav-link");
    const currentPath = window.location.pathname.replace(/\\/g, "/").toLowerCase();

    links.forEach(function (link) {
        link.classList.remove("active");
        link.removeAttribute("aria-current");

        const href = link.getAttribute("href");
        if (!href) return;

        // Resolve the link href to an absolute path for comparison
        const a = document.createElement("a");
        a.href = href;
        const linkPath = a.pathname.replace(/\\/g, "/").toLowerCase();

        // Match: exact path, or index.html treated as root
        const isHome = (linkPath.endsWith("index.html") || linkPath === "/") &&
                       (currentPath.endsWith("index.html") || currentPath === "/");

        if (isHome || (linkPath === currentPath && !linkPath.endsWith("index.html"))) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });
});
