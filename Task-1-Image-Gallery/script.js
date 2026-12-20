
const images = Array.from(
    document.querySelectorAll(".gallery-item img")
);

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

let currentIndex = 0;
let visibleImages = [...images];

// Open image
images.forEach((image, index) => {
    image.addEventListener("click", () => {
        visibleImages = Array.from(
            document.querySelectorAll(".gallery-item:not(.hidden) img")
        );

        currentIndex = visibleImages.indexOf(image);
        showImage();
        lightbox.classList.add("show");
    });
});

// Display selected image
function showImage() {
    lightboxImg.src = visibleImages[currentIndex].src;
    lightboxImg.alt = visibleImages[currentIndex].alt;
}

// Next image
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
});

// Previous image
prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
});

// Close image preview
closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

// Close when clicking outside image
lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }
});

// Category filters
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

        const category = button.dataset.category;

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        galleryItems.forEach((item) => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });
    });
});

// Keyboard controls
document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }
});
