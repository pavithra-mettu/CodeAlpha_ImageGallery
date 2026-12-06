let images = Array.from(document.querySelectorAll(".gallery img"));

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;

    document.getElementById("lightbox").style.display = "flex";

    showImage();
}

function showImage() {
    document.getElementById("lightboxImage").src =
        images[currentIndex].src;
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

function nextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();
}

function prevImage() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();
}

function filterImages(category) {
    images.forEach(function(image) {
        if (category === "all" ||
            image.classList.contains(category)) {
            image.style.display = "block";
        } else {
            image.style.display = "none";
        }
    });
}