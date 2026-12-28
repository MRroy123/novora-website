// עדכנו כאן את מספר ה-WhatsApp של העסק בפורמט בינלאומי ללא + או רווחים.
const WHATSAPP_NUMBER = "972532300628"; // החליפו במספר האמיתי לפני פרסום.

const makeWhatsAppUrl = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "סגירת תפריט" : "פתיחת תפריט");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-package]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.querySelector('select[name="package"]');
    if (select) select.value = link.dataset.package;
  });
});

const form = document.querySelector("#lead-form");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const message = [
    "שלום NOVORA, אשמח לקבל הצעת מחיר לאתר.",
    `שם: ${data.get("name")}`,
    `עסק: ${data.get("business") || "לא צוין"}`,
    `טלפון: ${data.get("phone")}`,
    `סוג העסק: ${data.get("type") || "לא צוין"}`,
    `פרטים: ${data.get("message") || "אשמח לשוחח"}`
  ].join("\n");

  const status = document.querySelector("#form-status");
  status.textContent = "פותחים WhatsApp עם הפרטים שמילאתם...";
  window.open(makeWhatsAppUrl(message), "_blank", "noopener,noreferrer");
});

const directMessage = "שלום NOVORA, אשמח לשמוע פרטים על בניית אתר לעסק שלי.";
["#direct-whatsapp", "#floating-whatsapp"].forEach((selector) => {
  const link = document.querySelector(selector);
  if (link) link.href = makeWhatsAppUrl(directMessage);
});

document.querySelector("#year").textContent = new Date().getFullYear();
