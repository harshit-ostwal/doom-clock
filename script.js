function selectorId(id) {
  return document.getElementById(id);
}

const hourHand = selectorId("hour-hand");
const mintueHand = selectorId("minute-hand");
const secondHand = selectorId("second-hand");

const hours = selectorId("hours");
const mintues = selectorId("minutes");
const seconds = selectorId("seconds");

let audio = new Audio("./assets/tick.mp3");
audio.preload = "auto";
audio.load();

function updateTime() {
  let time = new Date();

  let currentHours = time.getHours() % 12;
  let currentMintues = time.getMinutes();
  let currentSeconds = time.getSeconds();

  hours.innerText = currentHours.toString().padStart(2, 0);
  mintues.innerText = currentMintues.toString().padStart(2, 0);
  seconds.innerText = currentSeconds.toString().padStart(2, 0);

  let hour = (360 / 12) * currentHours - 90;
  let min = (360 / 60) * currentMintues - 90;
  let secs = (360 / 60) * currentSeconds - 90;

  hourHand.style.transform = `translateY(-50%) rotate(${hour}deg)`;
  mintueHand.style.transform = `translateY(-50%) rotate(${min}deg)`;
  secondHand.style.transform = `translateY(-50%) rotate(${secs}deg)`;
}

setInterval(() => {
  audio.play();
  updateTime();
}, 1000);
