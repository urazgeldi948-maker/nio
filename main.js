function openSignIn() {
  document.getElementById("signInModal").style.display = "flex";
}

function closeSignIn() {
  document.getElementById("signInModal").style.display = "none";
}

function togglePassword() {
  const input = document.getElementById("passwordInput");
  input.type = input.type === "password" ? "text" : "password";
}

document.getElementById("signInForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Sign in successful!");
});

function openSignUp() {
  document.getElementById("signUpModal").style.display = "flex";
}

function closeSignUp() {
  document.getElementById("signUpModal").style.display = "none";
}

function switchToSignIn() {
  closeSignUp();
  openSignIn();
}

function toggleSignUpPassword() {
  const input = document.getElementById("signUpPassword");
  input.type = input.type === "password" ? "text" : "password";
}

function toggleSignUpConfirm() {
  const input = document.getElementById("signUpConfirm");
  input.type = input.type === "password" ? "text" : "password";
}

document.getElementById("signUpForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const pass = document.getElementById("signUpPassword").value;
  const confirm = document.getElementById("signUpConfirm").value;

  if (pass !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  alert("Registration successful!");
  closeSignUp();
});