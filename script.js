const WHATSAPP_NUMBER = "972532300628";

document.addEventListener("DOMContentLoaded", () => {
    // עדכון שנת זכויות יוצרים בתחתית האתר
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // פתיחה וסגירה של תפריט הניווט בנייד
    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.getElementById("main-nav");
    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", () => {
            const expanded = menuToggle.getAttribute("aria-expanded") === "true";
            menuToggle.setAttribute("aria-expanded", !expanded);
            mainNav.classList.toggle("open");
        });
    }

    // טיפול בטופס יצירת הקשר ושליחה לווטסאפ
    const form = document.getElementById("lead-form");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const name = formData.get("name") || "";
            const business = formData.get("business") || "";
            const phone = formData.get("phone") || "";
            const type = formData.get("type") || "";
            const message = formData.get("message") || "";

            let text = `היי NOVORA, הגעתי דרך האתר!\n\n`;
            text += `שם: ${name}\n`;
            if (business) text += `עסק: ${business}\n`;
            text += `טלפון: ${phone}\n`;
            if (type) text += `סוג עסק: ${type}\n`;
            if (message) text
