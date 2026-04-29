/*
  File: js/login.js
  Purpose: Handles mock login using locally stored account data and routes users based on onboarding state.
*/

(function () {
  var form = document.getElementById("login-form");
  var message = document.getElementById("login-message");
  if (!form || !window.PetPortal) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = document.getElementById("login-email").value.trim().toLowerCase();
    var password = document.getElementById("login-password").value.trim();

    var users = window.PetPortal.getRegistry();
    var match = users.find(function (user) {
      return user.email === email && user.password === password;
    });

    if (!match) {
      message.className = "message error";
      message.textContent = "Invalid email or password. Try again.";
      return;
    }

    localStorage.setItem("petPortalCurrentUser", JSON.stringify(match));
    message.className = "message success";
    message.textContent = "Welcome back! Redirecting...";

    window.setTimeout(function () {
      if (match.onboardingPending) {
        window.PetPortal.go("pages/onboarding.html");
      } else {
        window.PetPortal.go("pages/dashboard.html");
      }
    }, 600);
  });
})();
