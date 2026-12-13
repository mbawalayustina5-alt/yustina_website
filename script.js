// Smooth scrolling for in-page navigation links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const selector = link.getAttribute("href");
    const target = document.querySelector(selector);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// Student Support form: sends the message through FormSubmit's AJAX service.
const supportForm = document.getElementById("supportForm");

if (supportForm) {
  supportForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const sendButton = document.getElementById("sendBtn");
    const statusBox = document.getElementById("formStatus");
    const originalButtonText = sendButton.innerHTML;

    statusBox.className = "form-status";
    statusBox.textContent = "";
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";

    try {
      const response = await fetch(supportForm.action, {
        method: "POST",
        body: new FormData(supportForm),
        headers: { "Accept": "application/json" }
      });

      const result = await response.json();

      if (!response.ok || result.success === "false" || result.success === false) {
        throw new Error(result.message || "The message could not be sent.");
      }

      statusBox.textContent = "Thank you! Your message has been submitted successfully.";
      statusBox.className = "form-status success";
      supportForm.reset();
    } catch (error) {
      statusBox.textContent =
        "Sorry, the message was not sent. Check your internet connection. If this is the first submission, open the activation email sent by FormSubmit to the SUASO email address, then try again. Details: " +
        (error.message || "Sending service unavailable.");
      statusBox.className = "form-status error";
    } finally {
      sendButton.disabled = false;
      sendButton.innerHTML = originalButtonText;
    }
  });
}

window.addEventListener("load", () => {
  console.log("Welcome to the SUASO website!");
});
