// Training event layer: GTM will listen to these custom events in a later lesson.
window.dataLayer = window.dataLayer || [];

document.addEventListener("click", function (event) {
  const tracked = event.target.closest("[data-track]");
  if (!tracked) return;

  const eventName = tracked.dataset.track;
  const payload = {
    event: eventName,
    link_text: (tracked.textContent || "").trim(),
    page_path: window.location.pathname
  };

  if (tracked.dataset.model) payload.vehicle_model = tracked.dataset.model;
  window.dataLayer.push(payload);
});

function handleDemoForm(formId, successId, eventName) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    // IMPORTANT: Do not send name, phone, email, or other personal data to GA4.
    // Only business-relevant, non-identifying values are pushed to the dataLayer.
    const eventPayload = {
      event: eventName,
      form_id: formId,
      form_type: form.dataset.formType,
      vehicle_model: String(formData.get("vehicle_model") || ""),
      preferred_branch: String(formData.get("preferred_branch") || "")
    };

    if (eventName === "book_test_drive") {
      eventPayload.preferred_date = String(formData.get("preferred_date") || "");
    }

    window.dataLayer.push(eventPayload);
    form.reset();
    const success = document.getElementById(successId);
    if (success) success.hidden = false;
  });
}

handleDemoForm("lead-form", "lead-success", "generate_lead");
handleDemoForm("test-drive-form", "test-drive-success", "book_test_drive");
