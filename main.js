// Welcome slider

const welcome_image = document.getElementsByClassName("welcome-image")[0];
const welcome_slider_counter_elem = document.getElementsByClassName(
    "welcome-slider-counter"
)[0];
const welcome_slider_paggination_sqares = document.getElementsByClassName(
    "welcome-slider-paggination-square"
);

let welcome_slider_counter = 0;
const welcome_slider_images = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg"];

welcome_image.style.setProperty(
    "--welcome-image-path",
    `url(../assets/img/welcome-slider/${welcome_slider_images[welcome_slider_counter]})`
);

welcome_slider_counter_elem.innerHTML =
    "0" + String(welcome_slider_counter + 1);

welcome_slider_paggination_sqares[welcome_slider_counter].classList.add(
    "welcome-slider-paggination-square-active"
);

// Explore slider

const explore_slider = document.getElementsByClassName(
    "explore-slider-block"
)[0];
const explore_before = document.getElementsByClassName(
    "explore-slider-before"
)[0];
const explore_thumb = document.getElementsByClassName(
    "explore-slider-thumb"
)[0];
const body = document.body;

let is_explore_slider_active = false;

explore_thumb.addEventListener("mousedown", () => {
    is_explore_slider_active = true;
});

explore_thumb.addEventListener("mouseup", () => {
    is_explore_slider_active = false;
});

explore_slider.addEventListener("mouseleave", () => {
    is_explore_slider_active = false;
});

const beforeAfterSlider = (x) => {
    let shift = Math.max(0, Math.min(x, explore_slider.offsetWidth));
    explore_before.style.width = `${shift}px`;
    explore_thumb.style.left = `${shift - 19.75}px`;
};

const pauseEvents = (e) => {
    e.stopPropagation();
    e.preventDefault();
    return false;
};

body.addEventListener("mousemove", (e) => {
    if (!is_explore_slider_active) {
        return;
    }

    let x = e.pageX;
    x -= explore_slider.getBoundingClientRect().x;
    beforeAfterSlider(x);
    pauseEvents(e);
});

// Gallery

const galleryInnerContainer = document.getElementsByClassName(
    "gallery-inner-container"
)[0];

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

const gallery_images = shuffle([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
]);

gallery_images.forEach((number) => {
    const img = `<img class="gallery-img" src="assets/img/galery/galery${number}.jpg" alt="galery${number}">`;
    galleryInnerContainer.innerHTML += img;
});

// Video

const video_controls_range_1 = document.getElementsByClassName(
    "video-controls-range-1"
)[0];
const video_controls_range_2 = document.getElementsByClassName(
    "video-controls-range-2"
)[0];

video_controls_range_1.addEventListener("input", function () {
    const value = this.value;
    this.style.background = `linear-gradient(to right, #710707 0%, #710707 ${
        value / 10
    }%, #fff ${value / 10}%, white 100%)`;
});

video_controls_range_2.addEventListener("input", function () {
    const value = this.value;
    this.style.background = `linear-gradient(to right, #710707 0%, #710707 ${value}%, #fff ${value}%, white 100%)`;
});

$(document).ready(function () {
    $(".video-section-slider").slick({
        arrows: true,
        dots: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        variableWidth: true,
        appendArrows: $(".video-section-slider-controls"),
        appendDots: $(".video-section-slider-controls"),
    });
});

// Tickets

const basicMinusButton =
    document.getElementsByClassName("basic-minus-button")[0];
const basicPlusButton = document.getElementsByClassName("basic-plus-button")[0];
const basicValue = document.getElementsByClassName("basic-value")[0];

const seniorMinusButton = document.getElementsByClassName(
    "senior-minus-button"
)[0];
const seniorPlusButton =
    document.getElementsByClassName("senior-plus-button")[0];
const seniorValue = document.getElementsByClassName("senior-value")[0];

basicMinusButton.addEventListener("click", () => {
    if (Number(basicValue.value) != 0) {
        basicValue.value -= 1;
    }
});
basicPlusButton.addEventListener("click", () => {
    if (Number(basicValue.value) != 20) {
        basicValue.value = String(Number(basicValue.value) + 1);
    }
});

seniorMinusButton.addEventListener("click", () => {
    if (Number(seniorValue.value) != 0) {
        seniorValue.value -= 1;
    }
});
seniorPlusButton.addEventListener("click", () => {
    if (Number(seniorValue.value) != 20) {
        seniorValue.value = String(Number(seniorValue.value) + 1);
    }
});

// Booking form

const openButton = document.getElementsByClassName(
    "tickets-form-right-buy-button"
)[0];
const popup = document.getElementsByClassName("popup-container")[0];

openButton.addEventListener("click", () => {
    popup.style.transform = "translateX(0)";
});
