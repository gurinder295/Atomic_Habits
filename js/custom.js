/* Atomic Habits - Custom JavaScript
-------------------------------------------------- */
/* Atomic Habits - Custom JavaScript
-------------------------------------------------- */

"use strict";

/* Carousel playback control
-------------------------------------------------- */

const carouselElement = document.querySelector("#habitCarousel");
const carouselToggle = document.querySelector("#carouselToggle");

const habitCarousel =
    bootstrap.Carousel.getOrCreateInstance(carouselElement);

let isPlaying = true;

/* Respect the visitor's reduced motion preference */

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    habitCarousel.pause();
    isPlaying = false;
    carouselToggle.textContent = "Play Slideshow";
}

/* Pause or resume the carousel */

carouselToggle.addEventListener("click", function () {

    if (isPlaying) {
        habitCarousel.pause();
        carouselToggle.textContent = "Play Slideshow";
    } else {
        habitCarousel.cycle();
        carouselToggle.textContent = "Pause Slideshow";
    }

    isPlaying = !isPlaying;

});

/* Purchase form and price calculation
-------------------------------------------------- */

const purchaseForm = document.querySelector("#purchaseForm");
const bookFormat = document.querySelector("#bookFormat");
const quantity = document.querySelector("#quantity");
const totalPrice = document.querySelector("#totalPrice");
const customerName = document.querySelector("#customerName");

/* Format prices in Canadian dollars */

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-CA", {
        style: "currency",
        currency: "CAD"
    }).format(amount) + " CAD";
}

/* Calculate the estimated order total */

function calculateTotal() {

    if (!quantity.validity.valid) {
        totalPrice.textContent = "—";
        return;
    }

    const price = Number(bookFormat.value);
    const amount = Number(quantity.value);
    const total = price * amount;

    totalPrice.textContent = formatCurrency(total);

    return total;
}

/* Update the price when selections change */

bookFormat.addEventListener("change", calculateTotal);
quantity.addEventListener("input", calculateTotal);

/* Bootstrap modal and toast */

const orderModal = new bootstrap.Modal(
    document.querySelector("#orderModal")
);

const orderToast = new bootstrap.Toast(
    document.querySelector("#orderToast"),
    {
        delay: 5000
    }
);

/* Display the order summary */

purchaseForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const selectedFormat =
        bookFormat.options[bookFormat.selectedIndex].text;

    const total = calculateTotal();

    document.querySelector("#orderGreeting").textContent =
        "Thank you, " + customerName.value.trim() +
        "! Please review your order.";

    document.querySelector("#summaryFormat").textContent =
        selectedFormat.split(" — ")[0];

    document.querySelector("#summaryQuantity").textContent =
        quantity.value;

    document.querySelector("#summaryTotal").textContent =
        formatCurrency(total);

    orderModal.show();

});

/* Confirm the demonstration order */

document.querySelector("#confirmOrder")
    .addEventListener("click", function () {

        orderModal.hide();
        orderToast.show();

        purchaseForm.reset();
        calculateTotal();

    });

/* Display the initial price */

calculateTotal();
