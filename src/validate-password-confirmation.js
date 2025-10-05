import { showError } from "./show-error";
import { validatePassword } from "./validate-password";

function validatePasswordConfirmation() {
  const passwordConfirmation = document.querySelector("#passwordConfirmation");
  const password = document.querySelector("#password");

  if (passwordConfirmation.validity.valueMissing) {
    showError("passwordConfirmation", "This field is required!");
    return false;
  } else if (!validatePassword()) {
    showError("passwordConfirmation", "Set a valid password first!");
    return false;
  } else if (passwordConfirmation.value !== password.value) {
    showError(
      "passwordConfirmation",
      "The value must match the password field!",
    );
    return false;
  } else {
    showError("passwordConfirmation", "");
    return true;
  }
}

export { validatePasswordConfirmation };
