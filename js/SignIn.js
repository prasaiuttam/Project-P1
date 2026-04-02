// SIGN IN
document.getElementById("signin-form")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("signin-email").value;
  const password = document.getElementById("signin-password").value;

  // get saved user
  const savedUser = JSON.parse(localStorage.getItem("user"));

  if (!savedUser) {
    alert("No user found. Please sign up first.");
    return;
  }

  // check credentials
  if (email === savedUser.email && password === savedUser.password) {
    alert("Login successful!");

    // optional: save login state
    localStorage.setItem("loggedIn", true);

    // redirect
    window.location.href = "index.html";
  } else {
    alert("Invalid email or password!");
  }
});