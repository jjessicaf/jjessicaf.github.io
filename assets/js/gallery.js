let currentIndex = 0;

const galleries = document.querySelectorAll(".gallery-columns");

galleries.forEach((gallery) => {
    const galleryItems = Array.from(gallery.querySelectorAll(".gallery-item"))
        .sort((first, second) =>
            Number(first.dataset.galleryIndex) - Number(second.dataset.galleryIndex)
        );
    const columnNames = ["left", "middle", "right"];
    let lastWidth = 0;
    let lastColumnCount = 0;
    let layoutFrame;

    function balanceGallery(force = false) {
        const styles = getComputedStyle(gallery);
        const columnCount = Math.min(
            columnNames.length,
            Math.max(1, Number.parseInt(styles.getPropertyValue("--gallery-column-count"), 10) || 3)
        );
        const width = gallery.clientWidth;

        if (!width || (!force && width === lastWidth && columnCount === lastColumnCount)) {
            return;
        }

        lastWidth = width;
        lastColumnCount = columnCount;

        const gap = Number.parseFloat(styles.columnGap) || 0;
        const columnWidth = (width - gap * (columnCount - 1)) / columnCount;
        const baseCount = Math.floor(galleryItems.length / columnCount);
        const extraItems = galleryItems.length % columnCount;
        const targetCounts = columnNames.slice(0, columnCount).map(
            (_, index) => baseCount + (index < extraItems ? 1 : 0)
        );
        const columns = columnNames.slice(0, columnCount).map((name) => {
            const column = document.createElement("div");
            column.className = `gallery-column gallery-column-${name}`;
            return column;
        });
        const itemGap = Number.parseFloat(getComputedStyle(columns[0]).rowGap) || 0;
        const heights = columns.map(() => 0);
        const counts = columns.map(() => 0);
        const assignments = columns.map(() => []);
        const itemsByHeight = galleryItems.map((item) => {
            const image = item.querySelector("img");
            const itemHeight = image.naturalWidth
                ? columnWidth * image.naturalHeight / image.naturalWidth
                : 0;
            const itemMargin = Number.parseFloat(getComputedStyle(item).marginBottom) || 0;
            return { item, height: itemHeight + itemMargin + itemGap };
        }).sort((first, second) => second.height - first.height);

        itemsByHeight.forEach(({ item, height: itemHeight }) => {
            const availableColumns = columns
                .map((column, index) => ({ column, index }))
                .filter(({ index }) => counts[index] < targetCounts[index]);
            const { column, index } = availableColumns.reduce((shortest, candidate) =>
                heights[candidate.index] < heights[shortest.index] ? candidate : shortest
            );
            assignments[index].push(item);
            heights[index] += itemHeight;
            counts[index]++;
        });

        assignments.forEach((items, index) => {
            items.sort((first, second) =>
                Number(first.dataset.galleryIndex) - Number(second.dataset.galleryIndex)
            ).forEach((item) => columns[index].appendChild(item));
        });

        gallery.replaceChildren(...columns);
    }

    function scheduleGalleryBalance(force = false) {
        cancelAnimationFrame(layoutFrame);
        layoutFrame = requestAnimationFrame(() => balanceGallery(force));
    }

    galleryItems.forEach((item) => {
        const image = item.querySelector("img");
        if (!image.complete) {
            image.addEventListener("load", () => scheduleGalleryBalance(true), { once: true });
        }
    });

    if ("ResizeObserver" in window) {
        new ResizeObserver(() => scheduleGalleryBalance()).observe(gallery);
    }
    window.addEventListener("resize", () => scheduleGalleryBalance());
    balanceGallery();
});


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

    const image = document.getElementById("lightbox-image");
    image.src = galleryPath + photo.image;
    const thumbnail = document.querySelector(`[data-gallery-index="${currentIndex}"] img`);
    image.alt = thumbnail ? thumbnail.alt : `${photo.title} — ${photo.description || "photograph"}`;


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

let touchStartX = 0;
const lightbox = document.getElementById("lightbox");

lightbox.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener("touchend", (event) => {
    const swipeDistance = event.changedTouches[0].screenX - touchStartX;
    if (Math.abs(swipeDistance) < 50 || !lightbox.classList.contains("show")) {
        return;
    }

    if (swipeDistance < 0) nextImage();
    else previousImage();
}, { passive: true });