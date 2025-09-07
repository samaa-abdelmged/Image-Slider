const imgobj = document.querySelector("#image");
const next = document.querySelector("#next");
const prev = document.querySelector("#prev");
const repeat = document.querySelector("#repeat");
const stop_repeat = document.querySelector("#stop");

let counter = 1;
let intervalId = null;

next.addEventListener('click', function () {
    if (counter == 6) {
        alert("Last image reached");
    } else {
        imgobj.src = "Images/" + counter + ".png";
        counter++;
    }
});

prev.addEventListener('click', function () {
    if (counter == 1) {
        alert("First image reached");
    } else {
        imgobj.src = "Images/" + counter + ".png";
        counter--;
    }
});

repeat.addEventListener('click', function () {
    if (intervalId !== null) return;

    let count = 1;
    intervalId = setInterval(() => {
        imgobj.src = "Images/" + count + ".png";

        if (count == 6) {
            count = 1;
        } else {
            count++;
        }
    }, 500);
});

stop_repeat.addEventListener('click', function () {
    clearInterval(intervalId);
    intervalId = null;
});