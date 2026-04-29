/*
  File: js/onboarding.js
  Purpose: Implements first-user-story pet questionnaire and marks onboarding complete.
*/

(function () {
  var form = document.getElementById("onboarding-form");
  var message = document.getElementById("onboarding-message");
  if (!form || !window.PetPortal) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var petProfile = {
      petName: document.getElementById("pet-name").value.trim(),
      petType: document.getElementById("pet-type").value,
      petAge: document.getElementById("pet-age").value.trim(),
      vaccinationStatus: document.getElementById("vaccination-status").value,
      walkTime: document.getElementById("walk-time").value,
      temperament: document.getElementById("temperament").value,
      notes: document.getElementById("pet-notes").value.trim(),
    };

    if (!petProfile.petName || !petProfile.petType || !petProfile.walkTime) {
      message.className = "message error";
      message.textContent = "Please complete pet name, pet type, and preferred walk time.";
      return;
    }

    localStorage.setItem("petPortalPetProfile", JSON.stringify(petProfile));

    var currentUser = window.PetPortal.getUser();
    var users = window.PetPortal.getRegistry();
    if (currentUser) {
      currentUser.onboardingPending = false;
      localStorage.setItem("petPortalCurrentUser", JSON.stringify(currentUser));

      var updated = users.map(function (user) {
        if (user.email === currentUser.email) {
          user.onboardingPending = false;
        }
        return user;
      });
      window.PetPortal.saveRegistry(updated);
    }

    message.className = "message success";
    message.textContent = "Great! Your pet profile is saved. Taking you to the dashboard.";

    window.setTimeout(function () {
      window.PetPortal.go("pages/dashboard.html");
    }, 700);
  });
})();
