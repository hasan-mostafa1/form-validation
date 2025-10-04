import { showError } from "./show-error";

function validateCountry() {
  const country = document.querySelector("select#country");
  if (country.value === "") {
    showError("country", "This field is required!");
  } else {
    showError("country", "");
  }
  country.classList.add("visited-field");
}

export { validateCountry };
