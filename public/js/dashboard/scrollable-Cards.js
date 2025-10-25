document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("total_cards");
    const leftBtn = document.getElementById("scrollLeft");
    const rightBtn = document.getElementById("scrollRight");

    if (!container || !leftBtn || !rightBtn)
        return console.warn("Scroll controls missing");

    const SCROLL_AMOUNT = Math.round(container.clientWidth * 0.6);
    const SCROLL_DURATION = 400; // milliseconds

    function smoothScrollBy(distance) {
        const start = container.scrollLeft;
        const startTime = performance.now();

        function step(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / SCROLL_DURATION, 1);
            const ease = 0.5 - Math.cos(progress * Math.PI) / 2;
            container.scrollLeft = start + distance * ease;

            if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
    }

    leftBtn.addEventListener("click", () => smoothScrollBy(-SCROLL_AMOUNT));
    rightBtn.addEventListener("click", () => smoothScrollBy(SCROLL_AMOUNT));

    const updateButtons = () => {
        leftBtn.classList.toggle(
            "opacity-40 pointer-events-none",
            container.scrollLeft <= 0
        );
        const maxScroll = container.scrollWidth - container.clientWidth - 1;
        rightBtn.classList.toggle(
            "opacity-40 pointer-events-none",
            container.scrollLeft >= maxScroll
        );
    };

    container.addEventListener("scroll", updateButtons);
    window.addEventListener("resize", updateButtons);
    updateButtons();
});
