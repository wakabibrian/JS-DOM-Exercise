const signInBtn = document.getElementById("signin-btn");
const email = document.getElementById("email");
const password = document.getElementById("password");

function loginHandler() {
  // Get all users
  const getUsers = JSON.parse(localStorage.getItem("users"));
  console.log("getUsers", getUsers);

  const findUser = getUsers.find((user) => {
    console.log("user", user);
    if (user.email === email.value && user.password === password.value) {
      return true;
    }
  });

  console.log(findUser, "findUser");
  if (!findUser) {
    alert("Invalid email or password");
    return;
  }

  alert("Login successfully!");
}

signInBtn.addEventListener("click", loginHandler);
