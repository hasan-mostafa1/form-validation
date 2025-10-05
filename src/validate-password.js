import { showError } from "./show-error";

function validatePassword() {
  const password = document.querySelector("#password");
  //   at least 8 characters
  // - must contain at least 1 uppercase letter, 1 lowercase letter, and 1 number
  // - Can contain special characters
  const constraint = new RegExp(
    "^(?=.*\\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$",
    "gm",
  );

  if (password.validity.valueMissing) {
    showError("password", "This field is required!");
    return false;
  } else if (!constraint.test(password.value)) {
    showError(
      "password",
      "Password must contain at least 8 characters, 1 uppercase letter, 1 lowercase letter, and 1 number!",
    );
    return false;
  } else {
    showError("password", "");
    return true;
  }
}

export { validatePassword };
