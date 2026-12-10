document.addEventListener("DOMContentLoaded", () => {

    const section = document.querySelector("#helpSection");
    const structure = document.querySelector("#helpStructure");

    if (!section || !structure) {
        console.error("HELP section or structure not found!");
        return;
    }

    let animationStarted = false;

    function startAnimation() {

        if (animationStarted) return;

        animationStarted = true;

        structure.classList.remove("animate");

        // Reset animation before starting
        void structure.offsetWidth;

        // Start flying animation
        structure.classList.add("animate");

    }

    // Trigger animation when HELP section enters viewport
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    startAnimation();

                    observer.unobserve(section);

                }

            });

        }, {
            threshold: 0.2
        });

        observer.observe(section);

    } else {

        // Fallback for older browsers
        startAnimation();

    }

});