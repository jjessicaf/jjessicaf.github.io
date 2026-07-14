let currentIndex = 0;


function openLightbox(index) {

    currentIndex = index;

    updateLightbox();


    const lightbox = document.getElementById("lightbox");

    lightbox.style.display = "flex";


    // trigger fade animation
    setTimeout(() => {
        lightbox.classList.add("show");
    }, 10);
}



function updateLightbox() {

    const photo = photos[currentIndex];


    document.getElementById("lightbox-image").src =
        "/assets/images/gallery/" + photo.image;


    document.getElementById("lightbox-title").innerHTML =
        photo.title || "";


    document.getElementById("lightbox-description").innerHTML =
        photo.description || "";

}



function closeLightbox() {

    const lightbox =
        document.getElementById("lightbox");


    lightbox.classList.remove("show");


    setTimeout(() => {
        lightbox.style.display = "none";
    }, 300);

}



// Arrow navigation

function nextImage() {

    currentIndex++;

    if (currentIndex >= photos.length) {
        currentIndex = 0;
    }

    updateLightbox();

}



function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = photos.length - 1;
    }

    updateLightbox();

}



// Keyboard controls

document.addEventListener(
"keydown",
function(event) {


    const lightbox =
        document.getElementById("lightbox");


    if (!lightbox.classList.contains("show")) {
        return;
    }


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