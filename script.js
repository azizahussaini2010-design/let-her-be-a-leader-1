// ======================================
// LET HER BE A LEADER
// Main JavaScript
// ======================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


// 2. TIMELINE FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const timelineItems = document.querySelectorAll(".timeline-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedYear = button.dataset.year;

    // Update active button
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Show matching timeline entries
    timelineItems.forEach((item) => {
      const itemYear = item.dataset.year;

      item.hidden =
        selectedYear !== "all" && itemYear !== selectedYear;
    });
  });
});


// 3. STORY SUBMISSION FORM
// This is a front-end demonstration only.
// It does not send or save anyone's information.

const storyForm = document.getElementById("story-form");
const formStatus = document.getElementById("form-status");

if (storyForm && formStatus) {
  storyForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const story = storyForm.querySelector("#story");
    const photo = storyForm.querySelector('input[type="file"]');
    const consent = storyForm.querySelector("#consent");
    const photoConsent = storyForm.querySelector("#photo-consent");

    // Check story length
    if (story && story.value.trim().length < 30) {
      formStatus.textContent =
        "Please write at least 30 characters about your story.";
      return;
    }

    // Check required consent
    if (consent && !consent.checked) {
      formStatus.textContent =
        "Please review and confirm the consent statement.";
      return;
    }

    // Check photo permission
    if (
      photo &&
      photo.files.length > 0 &&
      photoConsent &&
      !photoConsent.checked
    ) {
      formStatus.textContent =
        "Please confirm that you have permission to share this photo, or remove it.";
      return;
    }

    // Check photo type and size
    if (photo && photo.files.length > 0) {
      const selectedFile = photo.files[0];
      const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
      ];

      if (!allowedTypes.includes(selectedFile.type)) {
        formStatus.textContent =
          "Please choose a JPG, PNG, or WEBP image.";
        return;
      }

      if (selectedFile.size > 5 * 1024 * 1024) {
        formStatus.textContent =
          "Your photo must be smaller than 5 MB.";
        return;
      }
    }

    // No information is uploaded or stored.
    formStatus.textContent =
      "Thank you for preparing your story. This website is currently a demonstration, so your story has NOT been sent or saved. A secure submission system must be connected before real submissions can be accepted.";
  });
}


// 4. FOOTER YEAR

const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


// 5. ACCESSIBILITY: TIMELINE BUTTON STATES

filterButtons.forEach((button) => {
  if (!button.hasAttribute("aria-pressed")) {
    button.setAttribute(
      "aria-pressed",
      button.classList.contains("active") ? "true" : "false"
    );
  }
});