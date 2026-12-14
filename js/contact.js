// This static template has no mail server. Prepare a draft without submitting
// contact information to the hosting provider or putting it in the page URL.
export function initContactForm() {
  const form = document.querySelector(".contact form");
  const status = form.querySelector('[role="status"]');
  const message = form.elements.message;
  const counter = form.querySelector("output");

  function refreshCount() {
    counter.textContent = `${message.value.length} / ${message.maxLength}`;
  }

  form.addEventListener("input", event => {
    event.target.setCustomValidity("");
    status.textContent = "";
    refreshCount();
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    for (const field of form.querySelectorAll("[required]")) {
      if (field.value.trim()) continue;
      field.setCustomValidity("Please enter a value.");
      field.reportValidity();
      return;
    }

    const values = new FormData(form);
    const text = [
      "From: " + values.get("username").trim(),
      "Email: " + values.get("email").trim(),
      "Phone: " + values.get("phone").trim(),
      "Subject: " + values.get("subject").trim(),
      "",
      values.get("message").trim(),
    ].join("\n");

    const file = new Blob([text], { type: "text/plain;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "contact-draft.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    status.textContent = "Draft prepared. No message was sent.";
  });

  refreshCount();
  form.querySelector("button").disabled = false;
}
