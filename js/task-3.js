const textInput = document.querySelector("input#name-input");
const output = document.querySelector("#name-output");
textInput.addEventListener("input",(event)=>{
    const value = event.currentTarget.value.trim(); // прибираємо пробіли

  if (value === "") {
    output.textContent = "Anonymous";
  } else {
    output.textContent = value;
  }
})