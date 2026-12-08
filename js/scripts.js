$(function () {
  $('[data-toggle="tooltip"]').tooltip();
  const popoverTriggerList = document.querySelectorAll(
    '[data-bs-toggle="popover"]'
  );
  const popoverList = [...popoverTriggerList].map(
    (popoverTriggerEl) => new bootstrap.Popover(popoverTriggerEl)
  );

  // Load and auto-save user principles (20–24) in localStorage
  const principleBoxes = document.querySelectorAll(
    'textarea[name^="principle-"]'
  );

  principleBoxes.forEach((textarea) => {
    const storageKey = `albert_${textarea.name}`;

    // Restore saved text on page load
    const savedValue = localStorage.getItem(storageKey);
    if (savedValue !== null) {
      textarea.value = savedValue;
    }

    // Add a subtle "Saved locally" indicator below each textarea
    const status = document.createElement("small");
    status.className = "d-block mt-1";
    status.style.opacity = "0";
    status.style.transition = "opacity 0.3s ease";
    status.textContent = "Saved locally";
    textarea.insertAdjacentElement("afterend", status);

    let fadeTimeout;

    // Save automatically as the user types
    textarea.addEventListener("input", () => {
      localStorage.setItem(storageKey, textarea.value);

      status.style.opacity = "0.75";
      clearTimeout(fadeTimeout);
      fadeTimeout = setTimeout(() => {
        status.style.opacity = "0";
      }, 1500);
    });
  });
});

$("a.prevent-default").click(function (e) {
  // Cancel the default action
  e.preventDefault();
});

// Dark mode selector
const toggler = document.getElementById("toggler");
const headOne = document.getElementsByTagName("h1");
const headFive = document.getElementsByTagName("h5");
const aTags = document.getElementsByTagName("a");
const accordionBody = document.getElementsByClassName("accordion-body");
const accordionButton = document.getElementsByClassName("accordion-button");
const ulSubheading = document.getElementsByClassName("ul-subheading");
const lists = document.getElementsByTagName("li");
const spans = document.getElementsByTagName("span");
const quotes = document.getElementsByClassName("quote-citation");

toggler.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");
  for (let i = 0; i < headOne.length; i++) {
    headOne[i].classList.toggle("dark-mode");
  }
  for (let i = 0; i < headFive.length; i++) {
    headFive[i].classList.toggle("dark-mode");
  }
  for (let i = 0; i < aTags.length; i++) {
    aTags[i].classList.toggle("dark-mode");
  }
  for (let i = 0; i < accordionBody.length; i++) {
    accordionBody[i].classList.toggle("dark-mode");
  }
  for (let i = 0; i < accordionButton.length; i++) {
    accordionButton[i].classList.toggle("dark-mode");
  }
  for (let i = 0; i < ulSubheading.length; i++) {
    ulSubheading[i].classList.toggle("dark-mode");
  }
  for (let i = 0; i < lists.length; i++) {
    lists[i].classList.toggle("dark-mode");
  }
  for (let i = 0; i < spans.length; i++) {
    spans[i].classList.toggle("dark-mode");
  }
  for (let i = 0; i < quotes.length; i++) {
    quotes[i].classList.toggle("dark-mode");
  }
});
