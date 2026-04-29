/*
  File: js/registration.js
  Purpose: Handles account registration flow and writes new mock users to localStorage.
*/

(function () {
  var form = document.getElementById("registration-form");
  var message = document.getElementById("registration-message");
  if (!form || !window.PetPortal) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var fullName = document.getElementById("full-name").value.trim();
    var email = document.getElementById("email").value.trim().toLowerCase();
    var password = document.getElementById("password").value.trim();
    var confirmPassword = document.getElementById("confirm-password").value.trim();

    if (!fullName || !email || password.length < 6) {
      message.className = "message error";
      message.textContent = "Please fill all fields. Password must be at least 6 characters.";
      return;
    }

    if (password !== confirmPassword) {
      message.className = "message error";
      message.textContent = "Password and confirm password do not match.";
      return;
    }

    var users = window.PetPortal.getRegistry();
    var exists = users.some(function (user) {
      return user.email === email;
    });

    if (exists) {
      message.className = "message error";
      message.textContent = "An account with that email already exists. Please login.";
      return;
    }

    var newUser = {
      fullName: fullName,
      email: email,
      password: password,
      onboardingPending: true,
    };

    users.push(newUser);
    window.PetPortal.saveRegistry(users);
    localStorage.setItem("petPortalCurrentUser", JSON.stringify(newUser));

    message.className = "message success";
    message.textContent = "Account created. Next step: tell us about your pet.";

    window.setTimeout(function () {
      window.PetPortal.go("pages/onboarding.html");
    }, 800);
  });
})();
