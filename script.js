const messageText = `Selamat hari kasih sayang ya cantikk. Aku cuma mau bilang makasih banyak karena selama ini kamu udah jadi orang yang paling sabar dan selalu ada buat aku. Aku bersyukur banget bisa punya kamu, bukan cuma sebagai pacar, tapi juga sebagai tempat aku pulang dan cerita apa aja tanpa takut di judge. Kamu harus tau kalau kehadiran kamu itu berharga banget buat aku, dan semua perhatian kecil yang kamu kasih selalu sukses bikin hari-hari aku jadi jauh lebih baik.

Aku sadar kalau perjalanan kita ini masih panjang banget dan pasti ngga akan selalu lancar. Bakal ada masanya kita beda pendapat atau ada masalah yang datang buat ngetes kita. Tapi jujur, aku ngga takut sama sekali selama aku ngelewatinnya bareng kamu. Kita hadapi semua "badainya" sama-sama ya? Aku ngga mau lari, aku maunya kita terus gandengan tangan buat nyelesain semuanya. Aku percaya kita kuat kalau bareng-bareng, dan aku mau kamu tetap jadi orang yang aku liat setiap aku bangun pagi di masa depan nanti.

Makasih ya udah mau berjuang bareng aku sampai titik ini. Aku bakal terus berusaha buat jadi versi terbaik buat kamu dan buat hubungan kita. Kamu itu hebat banget, dan aku bangga bisa punya kamu di hidup aku. Jangan pernah ragu sama perasaan aku, karena buat aku, pilihannya cuma satu dan itu kamu. I love you so much sayang. Ayo kita buat lebih banyak cerita seru lagi ke depannya, apa pun yang terjadi nanti.

aku mungkin ga selalu sempurna, tapi aku akan terus belajar jadi pasangan yang lebih baik buat kamu`;

/* password */
function checkPassword(){
let input=document.getElementById("password").value;
if(input==="03082023"){
window.location.href="transition.html";
}else{
document.getElementById("error").innerText="masih salah… coba inget lagi tanggal kita";
document.getElementById("errorSound").play();
}
}

/* musik */
function playMusic(){
document.getElementById("bgMusic").play();
}

/* teks muncul satu per satu */
function typeText(){
let i=0;
let speed=25;
function typing(){
if(i<messageText.length){
document.getElementById("typed-text").innerHTML+=messageText.charAt(i);
i++;
setTimeout(typing,speed);
}
}
typing();
}
typeText();

/* salju love lebih ramai */
setInterval(()=>{
let heart=document.createElement("div");
heart.className="heart";
heart.innerHTML="❤️";
heart.style.left=Math.random()*100+"vw";
heart.style.animationDuration=(2+Math.random()*3)+"s";
document.body.appendChild(heart);
setTimeout(()=>heart.remove(),6000);
},150);

/* love meletup */
document.addEventListener("click",e=>{
let heart=document.createElement("div");
heart.className="explode";
heart.innerHTML="❤️";
heart.style.left=e.clientX+"px";
heart.style.top=e.clientY+"px";
document.body.appendChild(heart);
setTimeout(()=>heart.remove(),1000);
});

/* countdown */
function countdown(){
let target=new Date("Feb 14, 2026 00:00:00").getTime();
setInterval(()=>{
let now=new Date().getTime();
let gap=target-now;

let d=Math.floor(gap/(1000*60*60*24));
let h=Math.floor((gap%(1000*60*60*24))/(1000*60*60));
let m=Math.floor((gap%(1000*60*60))/(1000*60));
let s=Math.floor((gap%(1000*60))/1000);

document.getElementById("countdown").innerHTML=
d+" hari "+h+" jam "+m+" menit "+s+" detik menuju hari kasih sayang kita ❤️";
},1000);
}
countdown();
