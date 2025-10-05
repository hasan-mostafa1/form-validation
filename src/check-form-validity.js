import { validateCountry } from "./validate-country";
import { validateEmail } from "./validate-email";
import { validatePassword } from "./validate-password";
import { validatePasswordConfirmation } from "./validate-password-confirmation";
import { validatePostalCode } from "./validate-postal-code";

function checkFormValidity() {
  return (
    validateEmail() &&
    validateCountry() &&
    validatePostalCode() &&
    validatePassword() &&
    validatePasswordConfirmation()
  );
}

export { checkFormValidity };
