function tic() {
  const timer = document.getElementById("countdown");
  const now = new Date();
  const endOfDay = new Date();

  endOfDay.setHours(24, 0, 0, 0);
  const timeLeft = endOfDay - now;

  const hours = String(Math.floor(timeLeft / 1000 / 60 / 60)).padStart(2, "0");
  const minutes = String(Math.floor((timeLeft / 1000 / 60) % 60)).padStart(2, "0");
  const seconds = String(Math.floor((timeLeft / 1000) % 60)).padStart(2, "0");

  timer.style.opacity = "0.5";
  timer.textContent = hours + ":" + minutes + ":" + seconds;

  setTimeout(function() {
    timer.style.opacity = "1";
  }, 100);
}

tic();
setInterval(tic, 1000);
