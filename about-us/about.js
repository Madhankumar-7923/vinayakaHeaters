/* COUNTER ANIMATION FOR ABOUT PAGE */

function formatNumber(value) {
    return value.toLocaleString('en-US') + "+";
}

function animateValue(id, start, end, duration) {
    const element = document.getElementById(id);
    if (!element) return;

    const range = end - start;
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const currentValue = Math.floor(progress * range + start);
        element.textContent = formatNumber(currentValue);

        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

function handleIntersection(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateValue("about_year", 0, 25, 2000);
            animateValue("about_manufactured", 0, 3000, 2000);
            animateValue("about_clients", 0, 45, 2000);
            observer.unobserve(entry.target);
        }
    });
}

const aboutObserver = new IntersectionObserver(handleIntersection, {
    threshold: 0.3
});

document.addEventListener("DOMContentLoaded", () => {
    const trigger = document.querySelector('.about_count_trigger');
    if (trigger) {
        aboutObserver.observe(trigger);
    }
});
