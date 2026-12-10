document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       ELEMENTS
    ===================================== */

    const galleryGrid = document.getElementById("galleryGrid");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryCount = document.getElementById("galleryCount");
    const galleryEmpty = document.getElementById("galleryEmpty");

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCounter = document.getElementById("lightboxCounter");

    const closeButton = document.getElementById("lightboxClose");
    const prevButton = document.getElementById("lightboxPrev");
    const nextButton = document.getElementById("lightboxNext");


    /* =====================================
       GALLERY DATA
    ===================================== */

    let allPhotos = [];
    let filteredPhotos = [];

    let currentIndex = 0;
    let currentFilter = "all";

    let touchStartX = 0;
    let touchEndX = 0;


    /* =====================================
       CATEGORY NAMES
    ===================================== */

    const categoryNames = {
        annual: "ANNUAL FUNCTION",
        cultural: "CULTURAL EVENTS",
        sports: "SPORTS",
        freshers: "FRESHERS",
        farewell: "FAREWELL",
        seminars: "SEMINARS & WORKSHOPS",
        activities: "COLLEGE ACTIVITIES"
    };


    /* =====================================
       LOAD JSON DATA
    ===================================== */

    async function loadGallery() {

        try {

            galleryCount.textContent = "Loading photos...";

            const response = await fetch("events-data.json");

            if (!response.ok) {
                throw new Error("Gallery data could not be loaded.");
            }

            const data = await response.json();

            allPhotos = [];

            /*
                Expected JSON structure:

                {
                    "categories": [
                        {
                            "id": "annual",
                            "title": "Annual Function",
                            "photos": [
                                "photo1.jpg",
                                "photo2.jpg"
                            ]
                        }
                    ]
                }
            */

            data.categories.forEach(category => {

                category.photos.forEach(photo => {

                    let imagePath;

                    if (typeof photo === "string") {

                        imagePath = photo;

                    } else {

                        imagePath = photo.src;

                    }

                    allPhotos.push({

                        src: imagePath,

                        category: category.id,

                        categoryTitle: category.title,

                        title: typeof photo === "object"
                            ? photo.title || category.title
                            : category.title,

                        alt: typeof photo === "object"
                            ? photo.alt || category.title
                            : category.title

                    });

                });

            });


            updateGallery();

        } catch (error) {

            console.error("Gallery Error:", error);

            galleryCount.textContent = "Unable to load photos.";

            galleryEmpty.hidden = false;

        }

    }


    /* =====================================
       DISPLAY GALLERY
    ===================================== */

    function updateGallery() {

        galleryGrid.innerHTML = "";

        if (currentFilter === "all") {

            filteredPhotos = [...allPhotos];

        } else {

            filteredPhotos = allPhotos.filter(photo => {

                return photo.category === currentFilter;

            });

        }


        galleryCount.textContent =
            `${filteredPhotos.length} Photos Available`;


        galleryEmpty.hidden = filteredPhotos.length !== 0;

        galleryGrid.style.display =
            filteredPhotos.length === 0 ? "none" : "grid";


        filteredPhotos.forEach((photo, index) => {

            const galleryItem = document.createElement("div");

            galleryItem.className = "gallery-item";

            galleryItem.dataset.index = index;


            const image = document.createElement("img");

            image.src = photo.src;

            image.alt = photo.alt;

            image.loading = "lazy";

            image.decoding = "async";


            const overlay = document.createElement("div");

            overlay.className = "gallery-item-overlay";


            const details = document.createElement("div");


            const category = document.createElement("span");

            category.textContent =
                categoryNames[photo.category] || photo.categoryTitle.toUpperCase();


            const title = document.createElement("h3");

            title.textContent = photo.title;


            details.appendChild(category);

            details.appendChild(title);


            const viewButton = document.createElement("button");

            viewButton.className = "gallery-view";

            viewButton.type = "button";

            viewButton.setAttribute("aria-label", "View image");

            viewButton.innerHTML =
                '<i class="fa-solid fa-expand"></i>';


            overlay.appendChild(details);

            overlay.appendChild(viewButton);


            galleryItem.appendChild(image);

            galleryItem.appendChild(overlay);


            galleryGrid.appendChild(galleryItem);

            galleryItem.addEventListener("click", function () {

                openLightbox(index);

            });

        });

    }


    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            this.classList.add("active");


            currentFilter = this.dataset.filter;


            updateGallery();


        });

    });

    function openLightbox(index) {

        if (!filteredPhotos.length) return;

        currentIndex = index;

        showLightboxImage();

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    function showLightboxImage() {

        const photo = filteredPhotos[currentIndex];

        if (!photo) return;


        lightboxImage.src = photo.src;

        lightboxImage.alt = photo.alt;

        lightboxTitle.textContent = photo.title;


        lightboxCounter.textContent =
            `${currentIndex + 1} / ${filteredPhotos.length}`;


        prevButton.style.display =
            filteredPhotos.length > 1 ? "flex" : "none";

        nextButton.style.display =
            filteredPhotos.length > 1 ? "flex" : "none";

    }


    function nextImage() {

        if (filteredPhotos.length <= 1) return;

        currentIndex++;

        if (currentIndex >= filteredPhotos.length) {

            currentIndex = 0;

        }

        showLightboxImage();

    }

    function previousImage() {

        if (filteredPhotos.length <= 1) return;

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex = filteredPhotos.length - 1;

        }

        showLightboxImage();

    }

    nextButton.addEventListener("click", nextImage);

    prevButton.addEventListener("click", previousImage);


    function closeLightbox() {

        lightbox.classList.remove("active");

        document.body.style.overflow = "";

        lightboxImage.src = "";

    }


    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });

    document.addEventListener("keydown", function (event) {

        if (!lightbox.classList.contains("active")) return;


        if (event.key === "Escape") {

            closeLightbox();

        }

        if (event.key === "ArrowRight") {

            nextImage();

        }

        if (event.key === "ArrowLeft") {

            previousImage();

        }

    });


    lightbox.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    lightbox.addEventListener("touchend", function (event) {

        touchEndX = event.changedTouches[0].screenX;

        const swipeDistance = touchEndX - touchStartX;


        if (Math.abs(swipeDistance) < 50) return;


        if (swipeDistance < 0) {

            nextImage();

        } else {

            previousImage();

        }

    }, { passive: true });

    loadGallery();

});