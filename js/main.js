/*
  File: js/main.js
  Purpose: Shared app helpers for navigation links, active state, mobile nav toggle, and lightweight auth guards.
*/

(function () {
  var path = window.location.pathname.replace(/\\/g, "/");
  var isInPages = path.indexOf("/pages/") !== -1;
  var prefix = isInPages ? "../" : "";

  function fixLinks() {
    var links = document.querySelectorAll("[data-app-link]");
    links.forEach(function (link) {
      var target = link.getAttribute("data-app-link");
      link.setAttribute("href", prefix + target);

      var current = path.split("/").slice(-2).join("/");
      var normalizedTarget = target;
      if (!isInPages && normalizedTarget.indexOf("pages/") === 0) {
        normalizedTarget = normalizedTarget.split("/")[1];
      }

      if (current.endsWith(normalizedTarget) || path.endsWith(target)) {
        link.classList.add("active");
      }
    });
  }

  function wireNavToggle() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function setYear() {
    var yearNode = document.querySelector("[data-year]");
    if (yearNode) {
      yearNode.textContent = String(new Date().getFullYear());
    }
  }

  function getUser() {
    var raw = localStorage.getItem("petPortalCurrentUser");
    return raw ? JSON.parse(raw) : null;
  }

  function getRegistry() {
    var raw = localStorage.getItem("petPortalUsers");
    return raw ? JSON.parse(raw) : [];
  }

  function saveRegistry(users) {
    localStorage.setItem("petPortalUsers", JSON.stringify(users));
  }

  function getPetProfile() {
    var raw = localStorage.getItem("petPortalPetProfile");
    return raw ? JSON.parse(raw) : null;
  }

  function getBaseName() {
    return path.split("/").pop() || "index.html";
  }

  function go(target) {
    window.location.href = prefix + target;
  }

  // Protects member pages while keeping home/login/registration publicly accessible.
  function applyRouteGuard() {
    var openPages = ["index.html", "login.html", "registration.html"];
    var baseName = getBaseName();
    var user = getUser();

    if (!user && openPages.indexOf(baseName) === -1) {
      go("pages/login.html");
      return;
    }

    if (user && user.onboardingPending && baseName === "dashboard.html") {
      go("pages/onboarding.html");
    }

    if (user && !user.onboardingPending && baseName === "onboarding.html") {
      go("pages/dashboard.html");
    }

    var nameNode = document.querySelector("[data-user-name]");
    if (nameNode && user) {
      nameNode.textContent = user.fullName || user.email;
    }

    var petNode = document.querySelector("[data-pet-name]");
    var pet = getPetProfile();
    if (petNode && pet) {
      petNode.textContent = pet.petName;
    }
  }

  window.PetPortal = {
    prefix: prefix,
    go: go,
    getUser: getUser,
    getRegistry: getRegistry,
    saveRegistry: saveRegistry,
    getPetProfile: getPetProfile,
  };

  fixLinks();
  wireNavToggle();
  setYear();
  applyRouteGuard();
})();
