// SIGN UP
document.getElementById("signup-form")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("signup-name").value;
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;



  // check password match
  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  // create user object
  const user = {
    name: name,
    email: email,
    password: password
  };

  // save to localStorage
  localStorage.setItem("user", JSON.stringify(user));
  console.log("saved");

  alert("Account created successfully!");

  // redirect
  window.location.href = "signin.html";
});


