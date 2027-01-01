THE IMPERIUM — MBBS 31 BIRTHDAY REGISTRY
========================================

DESIGN
- Multi-step registration layout inspired by the supplied clean form reference.
- Pale mint progress rail, white form workspace, deep Imperium green and restrained gold.
- Responsive layout for desktop and mobile.
- Separate confirmation page with a checkmark reveal and canvas confetti.
- Preserves the original workflow: name, birthday, optional birthday photo unlocked within 2 days.

GOOGLE FORMS CONNECTION
1. Create a Google Form with at least these questions:
   - Full name (Short answer)
   - Birthday (Date or Short answer)
2. Open the form's pre-filled link, enter sample answers, and generate the link.
3. In the pre-filled URL, find the form ID in the /d/e/FORM_ID/viewform section.
4. Find each question's entry ID from the URL query parameters: entry.123456789.
5. Set config.js:
   googleFormAction: "https://docs.google.com/forms/d/e/FORM_ID/formResponse"
   fields.fullName: "entry.ID_FOR_NAME"
   fields.birthday: "entry.ID_FOR_BIRTHDAY"
6. Host the website over HTTPS and test a submission. Confirm the row appears in the linked Google Sheet.

IMPORTANT LIMITATION
Google Forms does not provide a reliable cross-origin success response to a static website. This static integration uses a hidden iframe; its load event cannot prove that Google accepted the response. For production-grade verified delivery, use a small Google Apps Script Web App endpoint or a backend and return an explicit success/failure response. The birthday picture is previewed locally but is not uploaded to Google Forms by this integration.

FILES
index.html, styles.css, app.js, config.js, success.html, success.css, success.js
