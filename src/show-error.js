function showError(fieldId, errorMessage) {
  const error = document.querySelector(`#${fieldId} + span`);
  error.classList.add("error");
  error.textContent = errorMessage;
}

export { showError };
