function initialize() {
    console.log("Page loaded");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {
        // Add tabindex dynamically (required)
        images[i].setAttribute("tabindex", "0");

        // Mouse events
        images[i].addEventListener("mouseover", upDate);
        images[i].addEventListener("mouseleave", undo);

        // Keyboard events
        images[i].addEventListener("focus", upDate);
        images[i].addEventListener("blur", undo);
    }
}

function upDate(event) {
    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('" + event.target.src + "')";
    imageDiv.innerHTML = event.target.alt;

    // Change background to green ONLY for first image
    let firstImage = document.querySelector(".gallery img:first-child");

    if (event.target === firstImage) {
        imageDiv.style.backgroundColor = "green";
    } else {
        imageDiv.style.backgroundColor = "#eee";
    }
}

function undo() {
    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover over an image below to display here.";
    imageDiv.style.backgroundColor = "#eee";
}

window.onload = initialize;