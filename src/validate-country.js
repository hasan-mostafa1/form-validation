import { showError } from "./show-error";
import { validatePostalCode } from "./validate-postal-code";

function validateCountry() {
  const country = document.querySelector("select#country");
  country.classList.add("visited-field");
  validatePostalCode();
  if (country.validity.valueMissing) {
    showError("country", "This field is required!");
    return false;
  } else {
    showError("country", "");
    return true;
  }
}

export { validateCountry };
