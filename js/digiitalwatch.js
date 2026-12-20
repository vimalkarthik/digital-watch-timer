
function showTimer() {
  let d = new Date();
  let hours = d.getHours();
  let minutes = d.getMinutes();
  let seconds = d.getSeconds();
  let secondsText = document.getElementById("seconds");
  let timeText = document.getElementById("time");
  let dateText = document.getElementById("date");
  let meridianText = document.getElementById("meridianFormat");
  let checkMeridian = (hours >= 12)? 'PM' : 'AM';
  hours = hours % 12 || 12;
    // Add leading zeros
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

  let text = hours +" "+ ":"+ " " + minutes ;

  timeText.textContent = text;
  secondsText.textContent = seconds;
  dateText.textContent = d.toDateString();

  meridianText.textContent = checkMeridian;

updateBackground();

}

function updateBackground() {
    const hour = new Date().getHours();

    let period;

    if (hour >= 5 && hour < 7) {
        period = "early-morning";
    } else if (hour >= 7 && hour < 12) {
        period = "morning";
    } else if (hour >= 12 && hour < 16) {
        period = "afternoon";
    } else if (hour >= 16 && hour < 19) {
        period = "evening";
    } else if (hour >= 19 && hour < 22) {
        period = "night";
    } else {
        period = "midnight";
    }

    document.body.className = period;
}
showTimer();
setInterval(showTimer, 1000);

// Service Worker Registration
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./service-worker.js")
        .then(() => console.log("Service Worker registered successfully"))
        .catch(error => console.error("Service Worker error:", error));
}