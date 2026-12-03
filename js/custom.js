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

/* 1% improvement calculator
-------------------------------------------------- */

const habitDays = document.querySelector("#habitDays");
const dayValue = document.querySelector("#dayValue");
const improvementValue =
    document.querySelector("#improvementValue");

function updateImprovement() {

    const days = Number(habitDays.value);

    // Calculate compound improvement
    const improvement = Math.pow(1.01, days);

    dayValue.textContent = days;

    improvementValue.textContent =
        improvement.toFixed(2) + "×";

    document.querySelector("#improvementBar").style.width =
        (days / 365 * 100) + "%";

    document.querySelector("#improvementProgress")
        .setAttribute("aria-valuenow", days);

}

habitDays.addEventListener("input", updateImprovement);

updateImprovement();


/* Seven-day habit tracker
-------------------------------------------------- */

const habitName = document.querySelector("#habitName");
const habitButtons = document.querySelectorAll(".habit-week button");
const habitStatus = document.querySelector("#habitStatus");
const habitProgress = document.querySelector("#habitProgress");

const dayNames = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
];

let completedDays = [];

/* Restore saved progress */

try {

    habitName.value =
        localStorage.getItem("atomicHabitName") || "";

    const savedDays = JSON.parse(
        localStorage.getItem("atomicHabitDays") || "[]"
    );

    if (Array.isArray(savedDays)) {
        completedDays = [...new Set(savedDays)].filter(
            day => Number.isInteger(day) && day >= 0 && day <= 6
        );
    }

} catch (error) {

    completedDays = [];

}

/* Save progress in the browser */

function saveHabit() {

    try {

        localStorage.setItem(
            "atomicHabitName",
            habitName.value
        );

        localStorage.setItem(
            "atomicHabitDays",
            JSON.stringify(completedDays)
        );

    } catch (error) {

        console.warn("Local storage is unavailable.");

    }

}

/* Update the tracker display */

function updateTracker() {

    habitButtons.forEach(function (button, index) {

        const completed = completedDays.includes(index);

        button.setAttribute(
            "aria-pressed",
            String(completed)
        );

        button.setAttribute(
            "aria-label",
            dayNames[index]
        );

        button.textContent = completed
            ? "✓"
            : dayNames[index].charAt(0);

    });

    const count = completedDays.length;

    habitProgress.style.width =
        (count / 7 * 100) + "%";

    document.querySelector("#trackerProgress")
        .setAttribute("aria-valuenow", count);

    habitStatus.textContent =
        count === 7
            ? "Challenge completed! Great work."
            : count + " of 7 days completed";

}

/* Toggle completed days */

habitButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const day = Number(button.dataset.day);

        if (completedDays.includes(day)) {

            completedDays = completedDays.filter(
                item => item !== day
            );

        } else {

            completedDays.push(day);

        }

        saveHabit();
        updateTracker();

    });

});

habitName.addEventListener("input", saveHabit);

/* Reset the weekly challenge */

document.querySelector("#resetHabit")
    .addEventListener("click", function () {

        completedDays = [];
        habitName.value = "";

        saveHabit();
        updateTracker();

    });

updateTracker();


/* Back-to-top navigation
-------------------------------------------------- */

const backToTop = document.querySelector("#backToTop");

function updateBackToTop() {

    backToTop.hidden = window.scrollY < 500;

}

window.addEventListener("scroll", updateBackToTop);

backToTop.addEventListener("click", function () {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });

});

updateBackToTop();
