document.addEventListener("DOMContentLoaded", function () {

    const gallery = document.getElementById("newsGallery");
    const emptyMessage = document.getElementById("newsEmpty");
    const newsCount = document.getElementById("newsCount");

    const lightbox = document.getElementById("newsLightbox");
    const lightboxImage = document.getElementById("newsLightboxImage");
    const lightboxCounter = document.getElementById("newsLightboxCounter");

    const closeButton = document.getElementById("newsLightboxClose");
    const prevButton = document.getElementById("newsPrev");
    const nextButton = document.getElementById("newsNext");

    let photos = [];
    let currentIndex = 0;
    let touchStartX = 0;

    async function loadNews() {
        try {
            newsCount.textContent = "Loading newspaper cuttings...";

            const response = await fetch("news.json");

            if (!response.ok) throw new Error("Unable to load JSON");

            const data = await response.json();
            photos = Array.isArray(data.photos) ? data.photos : [];

            gallery.innerHTML = "";

            photos.forEach((src, index) => {
                const card = document.createElement("div");
                card.className = "news-card";

                const image = document.createElement("img");
                image.src = src;
                image.alt = "College Newspaper Coverage";
                image.loading = "lazy";
                image.decoding = "async";

                const overlay = document.createElement("div");
                overlay.className = "news-card-overlay";

                const button = document.createElement("button");
                button.type = "button";
                button.setAttribute("aria-label", "View newspaper");
                button.innerHTML = '<i class="fa-solid fa-expand"></i>';

                overlay.appendChild(button);
                card.append(image, overlay);
                gallery.appendChild(card);

                image.addEventListener("error", () => {
                    photos[index] = null;
                    card.remove();
                    updateCount();
                });

                card.addEventListener("click", () => {
                    const validPhotos = photos.filter(Boolean);
                    const selectedIndex = validPhotos.indexOf(src);

                    if (selectedIndex !== -1) {
                        photos = validPhotos;
                        openLightbox(selectedIndex);
                    }
                });
            });

            updateCount();

        } catch (error) {
            console.error("News Gallery Error:", error);
            newsCount.textContent = "Unable to load newspaper cuttings.";
            emptyMessage.hidden = false;
        }
    }

    function updateCount() {
        const count = gallery.querySelectorAll(".news-card").length;
        newsCount.textContent = `${count} Newspaper Cuttings`;
        emptyMessage.hidden = count !== 0;
    }

    function openLightbox(index) {
        if (!photos.length) return;

        currentIndex = index;
        showImage();

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function showImage() {
        lightboxImage.src = photos[currentIndex];
        lightboxImage.alt = "Newspaper Cutting";

        lightboxCounter.textContent =
            `${currentIndex + 1} / ${photos.length}`;

        const showControls = photos.length > 1;
        prevButton.style.display = showControls ? "grid" : "none";
        nextButton.style.display = showControls ? "grid" : "none";
    }

    function nextImage() {
        if (photos.length < 2) return;

        currentIndex = (currentIndex + 1) % photos.length;
        showImage();
    }

    function previousImage() {
        if (photos.length < 2) return;

        currentIndex = (currentIndex - 1 + photos.length) % photos.length;
        showImage();
    }

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        lightboxImage.src = "";
    }

    nextButton.addEventListener("click", nextImage);
    prevButton.addEventListener("click", previousImage);
    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") nextImage();
        if (event.key === "ArrowLeft") previousImage();
    });

    lightbox.addEventListener("touchstart", event => {
        touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener("touchend", event => {
        const distance = event.changedTouches[0].screenX - touchStartX;

        if (Math.abs(distance) < 50) return;

        distance < 0 ? nextImage() : previousImage();
    }, { passive: true });

    loadNews();

});