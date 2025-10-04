function showError(fieldId, errorMessage) {
  const error = document.querySelector(`#${fieldId} + span`);
  error.classList.add("error");
  error.textContent = errorMessage;
  if (errorMessage === "") {
    error.classList.remove("error");
  }
}

export { showError };
