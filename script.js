// Open Love Letter

const btn = document.getElementById("loveBtn");
const message = document.getElementById("message");

btn.addEventListener("click", () => {

    message.style.display = "block";

    message.scrollIntoView({
        behavior: "smooth"
    });

    alert("❤️ Happy Birthday Shivani ❤️\n\nFrom Your Shyam 💕");

});

// Floating Hearts

const hearts = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("span");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (20 + Math.random() * 25) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 9000);

}

setInterval(createHeart, 400);

// Surprise Button (for future use)

const surpriseBtn = document.getElementById("surpriseBtn");

if(surpriseBtn){

surpriseBtn.addEventListener("click",()=>{

alert("I Love You Shivani ❤️ Forever");

});

}// ❤️ Reasons I Love You

const reasons = [

"Your Beautiful Smile 😊",

"Your Cute Eyes ❤️",

"The Way You Care For Me 🥰",

"Your Sweet Voice 🎶",

"Your Kind Heart 💖",

"You Always Make Me Happy 😊",

"You Understand Me ❤️",

"You Are My Best Friend 🤗",

"You Make Every Moment Special 🌸",

"You Are My Forever ❤️"

];

let index = 0;

const reasonText = document.getElementById("reasonText");

setInterval(()=>{

if(reasonText){

index++;

if(index>=reasons.length){

index=0;

}

reasonText.innerHTML=reasons[index];

}

},2500);