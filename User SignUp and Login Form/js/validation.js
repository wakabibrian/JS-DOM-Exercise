const form = document.getElementById("form");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const contactInput = document.getElementById("contact");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("error-message");

// Validation
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let errors = [];

  if (contactInput) {
    // If we have a contact input then we are in the signup
    errors = getSignupFormsErrors(
      usernameInput.value,
      emailInput.value,
      contactInput.value,
      passwordInput.value,
    );
  } else {
    // If we don't have a contact input then we are in the login
    errors = getLoginFormErrors(emailInput.value, passwordInput.value);
  }

  // If there are any errors, prevent submitting of form
  if (errors.length > 0) {
    e.preventDefault();

    // Display error messages to the user
    errorMessage.innerText = errors.join(". ");
  }
});

function getSignupFormsErrors(username, email, contact, password) {
  let errors = [];

  //   Capturing errors when the Signup Fields are empty
  if (username === "" || username === null) {
    errors.push("Username is required");
    usernameInput.parentElement.classList.add("incorrect");
  }
  if (email === "" || email === null) {
    errors.push("Email is required");
    emailInput.parentElement.classList.add("incorrect");
  }
  if (contact === "" || contact === null) {
    errors.push("Contact is required");
    contactInput.parentElement.classList.add("incorrect");
  }
  if (password === "" || password === null) {
    errors.push("Password is required");
    passwordInput.parentElement.classList.add("incorrect");
  }

  //   Capturing error message when the password is less than 8 characters
  if (password.length < 8) {
    errors.push("Password must have atleast 8 characters");
    passwordInput.parentElement.classList.add("incorrect");
  }

  return errors;
}

function getLoginFormErrors(email, password) {
  let errors = [];

  if (email === "" || email === null) {
    errors.push("Email is required");
    emailInput.parentElement.classList.add("incorrect");
  }
  if (password === "" || password === null) {
    errors.push("Password is required");
    passwordInput.parentElement.classList.add("incorrect");
  }

  return errors;
}

// Removing error messages and incorrect class on inputs
// when the user starts to type in the input fields
const allInputs = [
  usernameInput,
  emailInput,
  contactInput,
  passwordInput,
].filter((input) => input !== null);
allInputs.forEach((input) => {
  input.addEventListener("input", () => {
    if (input.parentElement.classList.contains("incorrect")) {
      input.parentElement.classList.remove("incorrect");
      errorMessage.innerText = "";
    }
  });
});
