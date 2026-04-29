/*
  File: js/account.js
  Purpose: Handles account page interactions, including mock sign-out.
*/

(function () {
  var signOut = document.getElementById("sign-out-btn");
  if (!signOut) {
    return;
  }

  signOut.addEventListener("click", function () {
    localStorage.removeItem("petPortalCurrentUser");
    window.location.href = "login.html";
  });
})();
