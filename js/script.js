
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


// EMAILJS INITIALIZATION

emailjs.init({
    publicKey: "JAVftdl0UGNrU_b11"
  });
  
  // CONTACT FORM EMAIL SENDING
  
  const contactForm = document.getElementById("contactForm");
  
  if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
      event.preventDefault();
  
      const submitButton = contactForm.querySelector(
        ".contact-submit"
      );
  
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
  
      try {
        await emailjs.sendForm(
          "service_rvuyl15",
          "template_o4r2ceq",
          contactForm
        );
  
        alert("Thank you! Your inquiry has been sent successfully. We'll get back to you soon.");
  
        contactForm.reset();
  
      } catch (error) {
        console.error("Email error:", error);
  
        alert("Sorry! Your inquiry could not be sent. Please try again.");
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Inquiry ↗";
      }
    });
  }  

// AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("currentYear");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
