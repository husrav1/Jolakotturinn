// theme toggle
document.getElementById("themeBtn").onclick=()=>document.documentElement.toggleAttribute("data-theme","dark");

// popup
const pop=document.getElementById("popup");
document.getElementById("popupBtn").onclick=()=>pop.classList.remove("hidden");
document.getElementById("closePopup").onclick=()=>pop.classList.add("hidden");

// slideshow
let imgs=["img1.jpg","img2.jpg","img3.jpg"];
let i=0;
setInterval(()=>{i=(i+1)%imgs.length;document.getElementById("slide").src=imgs[i];},3000);


const themeBtn = document.getElementById("themeBtn");
if (themeBtn){
themeBtn.onclick = () => {
    document.body.classList.toggle("light");
    if (document.body.classList.contains("light"))
        themeBtn.innerText = "Skipta í dökkt þema";
    else
        themeBtn.innerText = "Skipta í ljóst þema";
};
}
