document.addEventListener("DOMContentLoaded", function () {
  // Mobile Menu Toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav ul");

  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("active");
    menuToggle.querySelector("i").classList.toggle("fa-times");
    menuToggle.querySelector("i").classList.toggle("fa-bars");
  });

  // Smooth Scrolling for Navigation Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });

        // Close mobile menu if open
        if (mainNav.classList.contains("active")) {
          mainNav.classList.remove("active");
          menuToggle
            .querySelector("i")
            .classList.replace("fa-times", "fa-bars");
        }
      }
    });
  });

  // Header Scroll Effect
  const header = document.querySelector("header");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Media Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabContents = document.querySelectorAll(".tab-content");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const tabId = this.getAttribute("data-tab");

      // Remove active class from all buttons and contents
      tabBtns.forEach((btn) => btn.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      // Add active class to clicked button and corresponding content
      this.classList.add("active");
      document.getElementById(tabId).classList.add("active");
    });
  });

  // Live Chat Functionality
  const chatForm = document.getElementById("chatForm");
  const chatMessages = document.getElementById("chatMessages");

  chatForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("chatName").value;
    const message = document.getElementById("chatMessage").value;

    if (name && message) {
      const messageElement = document.createElement("div");
      messageElement.classList.add("message");
      messageElement.innerHTML = `
                <strong>${name}:</strong> ${message}
                <span class="time">${new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}</span>
            `;

      chatMessages.appendChild(messageElement);
      chatMessages.scrollTop = chatMessages.scrollHeight;

      // Clear the message input
      document.getElementById("chatMessage").value = "";
    }
  });

  // Contact Form Submission
  const contactForm = document.getElementById("contactForm");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    // Here you would typically send the data to a server
    console.log("Form submitted:", { name, email, subject, message });

    // Show success message
    alert("Thank you for your message! We will get back to you soon.");

    // Reset form
    contactForm.reset();
  });

  // Newsletter Form Submission
  const newsletterForm = document.getElementById("newsletterForm");

  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = this.querySelector("input").value;

    // Here you would typically send the email to your newsletter service
    console.log("Newsletter subscription:", email);

    // Show success message
    alert("Thank you for subscribing to our newsletter!");

    // Reset form
    this.reset();
  });

  // Initialize with first tab active
  if (tabBtns.length > 0) {
    tabBtns[0].click();
  }
});
