// DOM elements
const signUpBtn = document.getElementById("signup-btn");
const username = document.getElementById("username");
const email = document.getElementById("email");
const contact = document.getElementById("contact");
const password = document.getElementById("password");

function signUpHandler() {
  // Create an object for the user when the user signs up with details from the form
  const userObj = {
    username: username.value,
    email: email.value,
    contact: contact.value,
    password: password.value,
  };

  //get users from local storage
  const users = localStorage.getItem("users");

  if (users === null) {
    // Save Object on localstorage if no user available on local storage
    localStorage.setItem("users", JSON.stringify([userObj]));
  } else {
    // Else Save Object on localstorage if no user available on local storage
    const userData = JSON.parse(users);

    // Checking if the user (email) already exists
    const findEmail = userData.find((user) => {
      if (user.email === email.value) {
        return true;
      }
    });

    if (findEmail) {
      return;
    }

    // If no user found for the entered email, create a new user and store in the user Object and then local storage
    userData.push(userObj);
    localStorage.setItem("users", JSON.stringify(userData));
  }

  //After successful signup, clear the form fields and direct the user to signin page
  username.value = "";
  email.value = "";
  contact.value = "";
  password.value = "";
  location.href = "./index.html";
}

signUpBtn.addEventListener("click", signUpHandler);
