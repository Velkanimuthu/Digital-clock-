function updateClock() {
  const now = new Date();

  // Get actual system time
  let seconds = now.getSeconds();
  let minutes = now.getMinutes();
  let hours = now.getHours();

  // Convert to degrees
  const secondDeg = (seconds / 60) * 360;
  const minuteDeg = (minutes / 60) * 360 + (seconds / 60) * 6; // smooth minute hand
  const hourDeg   = (hours % 12) * 30 + (minutes / 60) * 30;   // smooth hour hand

  // Apply rotations
  document.getElementById("second").style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
  document.getElementById("minute").style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
  document.getElementById("hour").style.transform   = `translateX(-50%) rotate(${hourDeg}deg)`;

  // Digital clock (actual time)
  let session = hours >= 12 ? "PM" : "AM";
  let digitalHours = hours % 12 || 12;
  let digitalMinutes = minutes.toString().padStart(2, "0");
  let digitalSeconds = seconds.toString().padStart(2, "0");

  document.getElementById("digital").innerText =
    `${digitalHours}:${digitalMinutes}:${digitalSeconds} ${session}`;
}

setInterval(updateClock, 1000);
updateClock();
