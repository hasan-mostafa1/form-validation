import { showError } from "./show-error";

function validatePostalCode() {
  const postalCode = document.querySelector("#postalCode");
  const country = document.querySelector("select#country");
  const constraints = {
    ch: [
      "^(CH-)?\\d{4}$",
      "Swiss postal codes must have exactly 4 digits: e.g. CH-1950 or 1950",
    ],
    fr: [
      "^(F-)?\\d{5}$",
      "French postal codes must have exactly 5 digits: e.g. F-75012 or 75012",
    ],
    de: [
      "^(D-)?\\d{5}$",
      "German postal codes must have exactly 5 digits: e.g. D-12345 or 12345",
    ],
    nl: [
      "^(NL-)?\\d{4}\\s*([A-RT-Z][A-Z]|S[BCE-RT-Z])$",
      "Dutch postal codes must have exactly 4 digits, followed by 2 letters except SA, SD and SS",
    ],
  };

  if (country.validity.valueMissing) {
    showError("postalCode", "You must choose a country first!");
    return false;
  }

  const constraint = new RegExp(constraints[country.value][0], "");
  if (postalCode.value !== "" && !constraint.test(postalCode.value)) {
    showError("postalCode", constraints[country.value][1]);
    return false;
  } else if (postalCode.validity.valueMissing) {
    showError("postalCode", "This field is required!");
    return false;
  } else {
    showError("postalCode", "");
    return true;
  }
}

export { validatePostalCode };
