const weddingDate = new Date("2027-01-24T20:30:00+05:30").getTime();
const fields = {days:document.getElementById("days"),hours:document.getElementById("hours"),minutes:document.getElementById("minutes"),seconds:document.getElementById("seconds")};
function updateCountdown(){
  const distance = weddingDate - Date.now();
  if(distance <= 0){document.getElementById("timer").innerHTML = "<p>Today is the day! Wishing the couple a lifetime of happiness.</p>";return;}
  fields.days.textContent = Math.floor(distance/86400000);
  fields.hours.textContent = Math.floor((distance%86400000)/3600000);
  fields.minutes.textContent = Math.floor((distance%3600000)/60000);
  fields.seconds.textContent = Math.floor((distance%60000)/1000);
}
updateCountdown(); setInterval(updateCountdown,1000);
document.getElementById("shareBtn").addEventListener("click",async()=>{
  const shareData={title:"Saswati Weds Tanmay",text:"You're invited to celebrate the wedding of Saswati (Lity) and Tanmay (Pinu) on 24 January 2027 in Khordha, Odisha.",url:location.href};
  try{if(navigator.share){await navigator.share(shareData);}else if(navigator.clipboard){await navigator.clipboard.writeText(location.href);alert("Invitation link copied!");}else{prompt("Copy your invitation link:",location.href);}}catch(e){if(e.name!=="AbortError")alert("Please copy the page URL to share this invitation.");}
});
