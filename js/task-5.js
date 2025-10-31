function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}
const body = document.body;
const button = document.querySelector("button.change-color");
const span = document.querySelector(".color")

button.addEventListener("click",(event)=>{
  body.style.backgroundColor = getRandomHexColor();
  span.textContent=body.style.backgroundColor;
});
