import { showError } from "./show-error";

function validateEmail() {
  const email = document.querySelector("input[type=email]");
  email.classList.add("visited-field");
  if (email.validity.typeMismatch) {
    showError("email", "We are expecting an email address!");
    return false;
  } else if (email.validity.valueMissing) {
    showError("email", "This field is required!");
    return false;
  } else {
    showError("email", "");
    return true;
  }
}

export { validateEmail };
