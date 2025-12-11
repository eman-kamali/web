(function () {
  'use strict';

  // تشخيص تحميل الملف
  try {
    console.log('quiz.js: loaded');
  } catch (e) {}

  // الحصول على عناصر DOM
  var form = document.getElementById('quiz-form');
  var feedback = document.getElementById('quiz-feedback');
  var resetBtn = document.getElementById('quiz-reset');

  // لو النموذج غير موجود ننهي التنفيذ بهدوء
  if (!form) {
    console.error('quiz.js: element #quiz-form not found. تأكد من وجود id="quiz-form" في quiz.html');
    return;
  }

  // دالة تحسب المجموع بأمان
  function computeTotal() {
    var total = 0;
    for (var i = 1; i <= 5; i++) {
      var selector = 'input[name="q' + i + '"]:checked';
      var sel = form.querySelector(selector);
      if (sel) {
        var v = parseInt(sel.value, 10);
        if (!Number.isNaN(v)) total += v;
      }
    }
    return total;
  }

  // حدث الإرسال
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // إذا لم يتوفر عنصر feedback نخلّق متغيّر مؤقت لعرض النتيجة
    if (!feedback) console.warn('quiz.js: element #quiz-feedback not found — النتيجة لن تظهر داخل الصفحة.');

    var total = computeTotal();
    console.log('quiz.js: total=', total);

    if (total === 0) {
      var msgEmpty = 'الرجاء اختيار إجابات على الأقل.';
      if (feedback) {
        feedback.innerHTML = '<div class="card"><p class="bad">' + msgEmpty + '</p></div>';
      } else {
        alert(msgEmpty);
      }
      return;
    }

    var percent = Math.round((total / 10) * 100);
    var msg = '';
    var color = '';

    if (percent >= 80) {
      msg = 'نتيجتك: ' + percent + '% — ممتاز جداً!';
      color = '#0a7e0a';
    } else if (percent >= 50) {
      msg = 'نتيجتك: ' + percent + '% — مستوى متوسط.';
      color = '#c48a00';
    } else {
      msg = 'نتيجتك: ' + percent + '% — الوعي منخفض.';
      color = '#d00';
    }

    if (feedback) {
      feedback.textContent = msg;
      feedback.style.color = color;
    } else {
      alert(msg);
    }
  });

  // حدث زر إعادة النموذج (إن وُجد)
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      if (feedback) {
        feedback.innerHTML = '';
      }
    });
  }
})();