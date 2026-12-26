var body = document.body;

var darkBtn = document.getElementById("darkBtn");
var lightBtn = document.getElementById("lightBtn");
var blueBtn = document.getElementById("blueBtn");

darkBtn.addEventListener("click", function() {
    body.classList.remove("light", "blue");
    body.classList.add("dark");
});

lightBtn.addEventListener("click", function() {
    body.classList.remove("dark", "blue");
    body.classList.add("light");
});

blueBtn.addEventListener("click", function() {
    body.classList.remove("dark", "light");
    body.classList.add("blue");
});

var nameBtn = document.getElementById("nameBtn");
var welcome = document.getElementById("welcome");

nameBtn.addEventListener("click", function() {
    var name = prompt("Enter your name:");
    welcome.innerHTML = "Welcome " + name;
});

var clickBtn = document.getElementById("clickBtn");
var counter = document.getElementById("counter");

var count = 0;

clickBtn.addEventListener("click", function() {
    count++;
    counter.innerHTML = count;
});

var keyDisplay = document.getElementById("keyDisplay");

document.addEventListener("keydown", function(event) {
    keyDisplay.innerHTML = "You pressed: " + event.key;
});

document.addEventListener("scroll", function() {
    keyDisplay.innerHTML = "You are scrolling!";
});

var sizeBtn = document.getElementById("sizeBtn");
var sizeInfo = document.getElementById("sizeInfo");

sizeBtn.addEventListener("click", function() {
    sizeInfo.innerHTML =
        "Inner Height: " + window.innerHeight + "<br>" +
        "Outer Height: " + window.outerHeight;
});