/*
  File: js/dashboard.js
  Purpose: Renders personalized dashboard snippets from locally saved user and pet onboarding data.
*/

(function () {
  if (!window.PetPortal) {
    return;
  }

  var pet = window.PetPortal.getPetProfile();
  var petName = document.getElementById("dash-pet-name");
  var petType = document.getElementById("dash-pet-type");
  var petWalk = document.getElementById("dash-pet-walk");

  if (!pet) {
    return;
  }

  if (petName) {
    petName.textContent = pet.petName || "Your Pet";
  }

  if (petType) {
    petType.textContent = pet.petType || "Unknown";
  }

  if (petWalk) {
    petWalk.textContent = pet.walkTime || "Not set";
  }
})();
