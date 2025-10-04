import { showError } from "./show-error";

function validateEmail() {
  const email = document.querySelector("input[type=email]");
  console.log("kkk");
  if (email.validity.typeMismatch) {
    showError("email", "We are expecting an email address!");
  } else if (email.value === "") {
    showError("email", "This field is required!");
  } else {
    showError("email", "");
  }
  email.classList.add("visited-field");
}

export { validateEmail };
