import { checkFormValidity } from "./check-form-validity";
import { validateCountry } from "./validate-country";
import { validateEmail } from "./validate-email";
import { validatePassword } from "./validate-password";
import { validatePasswordConfirmation } from "./validate-password-confirmation";
import { validatePostalCode } from "./validate-postal-code";

function setupFormValidation() {
  document.querySelector("#email").addEventListener("input", validateEmail);
  document.querySelector("#country").addEventListener("input", validateCountry);
  document
    .querySelector("#postalCode")
    .addEventListener("input", validatePostalCode);
  document
    .querySelector("#password")
    .addEventListener("input", validatePassword);
  document
    .querySelector("#passwordConfirmation")
    .addEventListener("input", validatePasswordConfirmation);

  document.querySelector(".check-btn").addEventListener("click", (e) => {
    e.preventDefault();
    const container = document.querySelector(".container");
    const validationResult =
      document.querySelector("h2") !== null
        ? document.querySelector("h2")
        : document.createElement("h2");
    validationResult.classList.add("validation-result");
    if (checkFormValidity()) {
      validationResult.textContent = "You are damn valid!";
      validationResult.style.backgroundColor = "#27a517";
    } else {
      validationResult.textContent = "Nah, you are invalid buddy!";
      validationResult.style.backgroundColor = "#d61b1b";
    }
    container.appendChild(validationResult);
  });
}

export { setupFormValidation };
