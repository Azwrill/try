const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
  question.innerHTML = "aaaaa, I Love You Tooo sayaaang";
  gif.src =
  "https://raw.githubusercontent.com/DzarelDeveloper/Img/main/gif.webp"
});

noBtn.addEventListener("mouseover", () => {
   const noBtnrect = noBtn.getboundingClientRect();
   const maxX = window.innerwidth - noBtnRect.width;
   const maxY = window.innerheight - noBtnRect.innerheight
   
   const randomX = Math.florr(Math.random() * maxX);
   const randomY = Math.florr(Math.random() * maxY);
   
   noBtn.style.left = randomX = "px";
   noBtn.style.top = ramdomY = "px";
});