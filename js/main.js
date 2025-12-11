/* ===========================================================
   main.js — سكربت عام للموقع
   =========================================================== */

(function () {
  "use strict";

  /* ===========================================================
     تفعيل الرابط النشط في الـ Navbar بناءً على اسم الصفحة
     =========================================================== */
  const navLinks = document.querySelectorAll(".nav a");
  const currentPage = window.location.pathname.split("/").pop();

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  /* ===========================================================
     تأثير بسيط عند التمرير — إضافة ظل للهيدر (تحسين بصري)
     =========================================================== */
  const header = document.querySelector(".site-header");

  function updateHeaderShadow() {
    if (window.scrollY > 15) {
      header.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)";
    } else {
      header.style.boxShadow = "none";
    }
  }

  window.addEventListener("scroll", updateHeaderShadow);


  /* ===========================================================
     زر تمرير للأعلى (يظهر فقط إذا أردتِ إضافته لاحقًا في HTML)
     =========================================================== */
  const goTopBtn = document.getElementById("goTop");

  if (goTopBtn) {
    window.addEventListener("scroll", () => {
      goTopBtn.style.display = window.scrollY > 200 ? "block" : "none";
    });

    goTopBtn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    );
  }

  /* ===========================================================
     حماية بسيطة للنماذج — منع إرسال نموذج فارغ (contact)
     =========================================================== */
  const contactForm = document.getElementById("contact-form");
  const contactFeedback = document.getElementById("c-feedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("c-name").value.trim();
      const email = document.getElementById("c-email").value.trim();
      const msg = document.getElementById("c-message").value.trim();

      if (!name) {
        contactFeedback.textContent = "أدخلي الاسم.";
        return;
      }

      if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        contactFeedback.textContent = "أدخلي بريدًا إلكترونيًا صالحًا.";
        return;
      }

      if (msg.length < 10) {
        contactFeedback.textContent = "الرسالة قصيرة جداً.";
        return;
      }

      contactFeedback.textContent = "جاري الإرسال...";
      setTimeout(() => {
        contactFeedback.textContent = "تم إرسال الرسالة بنجاح.";
        contactForm.reset();
      }, 700);
    });

    const resetBtn = document.getElementById("c-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        contactForm.reset();
        if (contactFeedback) contactFeedback.textContent = "";
      });
    }
  }
})();