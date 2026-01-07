const prices = {
  EURUSD: "1.1740",
  GBPUSD: "1.3460",
  USDJPY: "156.88",
  USDCHF: "0.7930",
  USDCAD: "1.3760",
  AUDUSD: "0.6690",
  XAUUSD: "2032.50",
  WTI: "72.80"
};

for (const pair in prices) {
  document.getElementById(pair).innerText = prices[pair];
}








function toggleMenu() {
  document.getElementById("Links").classList.toggle("show");
}


// وقت العد التنازلي (بالدقائق)
let time = 5 * 60; // 5 دقائق

const countdownEl = document.getElementById("countdown-cloc");

const timer = setInterval(() => {
  let hours = Math.floor(time / 3600);
  let minutes = Math.floor((time % 3600) / 60);
  let seconds = time % 60;
  
  countdownEl.innerHTML =
    String(hours).padStart(2, '0') + ":" +
    String(minutes).padStart(2, '0') + ":" +
    String(seconds).padStart(2, '0');
  
  if (time <= 0) {
    clearInterval(timer);
    countdownEl.innerHTML = "انتهى الوقت";
  }
  
  time--;
}, 1000);

//   كود الناف بار//


function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('active');
}




