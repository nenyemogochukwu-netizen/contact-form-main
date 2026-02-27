
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  clearErrors();
  let isValid = true;

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const consent = document.getElementById("consent");
  const query = document.querySelector('input[name="query"]:checked');

  // First Name
  if (firstName.value.trim() === "") {
    showError(firstName, "firstNameError", "First name is required");
    isValid = false;
  }

  // Last Name
  if (lastName.value.trim() === "") {
    showError(lastName, "lastNameError", "Last name is required");
    isValid = false;
  }

  // Email
  if (email.value.trim() === "") {
    showError(email, "emailError", "Email is required");
    isValid = false;
  } else if (!validateEmail(email.value)) {
    showError(email, "emailError", "Please enter a valid email");
    isValid = false;
  }

  // Query Type
  if (!query) {
    document.getElementById("queryError").textContent = "Please select a query type";
    isValid = false;
  }

  // Message
  if (message.value.trim() === "") {
    showError(message, "messageError", "Message is required");
    isValid = false;
  }

  // Consent
  if (!consent.checked) {
    document.getElementById("consentError").textContent = "You must consent before submitting";
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});

function showError(input, errorId, message) {
  input.classList.add("input-error");
  document.getElementById(errorId).textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error-message").forEach(el => el.textContent = "");
  document.querySelectorAll("input, textarea").forEach(el => el.classList.remove("input-error"));
}

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
