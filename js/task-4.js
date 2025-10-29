const form = document.querySelector(".login-form");

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault();

const email = event.target.elements.email;
const password = event.target.elements.password;

  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  if (emailValue === "" || passwordValue === "") {
    alert("All form fields must be filled in");
    return; 
  }

  const user = {
    email: emailValue,
    password: passwordValue,
  };

  console.log(user);
  form.reset(); 
}