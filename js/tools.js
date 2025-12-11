// js/tools-lite.js
// نسخة مبسطة وسهلة القراءة لمولد كلمات المرور وفاحص قوة مبسّط.
// ادرجي هذا الملف في tools.html بعد عناصر DOM (قبل </body>).

(function() {
  'use strict';

  // مساعد سهل لاختيار عناصر DOM
  const $ = id => document.getElementById(id);

  /* ------------------ مولد كلمة المرور ------------------ */
  function getChars(opts) {
    const sets = {
      upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
      lower: 'abcdefghijklmnopqrstuvwxyz',
      digits: '0123456789',
      symbols: '!@#$%^&*()-_=+[]{}|;:,.<>?/~`'
    };
    let s = '';
    if (opts.upper) s += sets.upper;
    if (opts.lower) s += sets.lower;
    if (opts.digits) s += sets.digits;
    if (opts.symbols) s += sets.symbols;
    return s;
  }

  function randIndex(max) {
    // عشوائية آمنة نسبياً باستخدام Web Crypto
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] % max;
  }

  function generatePassword(len, opts) {
    const chars = getChars(opts);
    if (!chars) return '';
    const out = [];
    for (let i = 0; i < len; i++) {
      out.push(chars.charAt(randIndex(chars.length)));
    }
    return out.join('');
  }

  // أحداث واجهة المولد
  const genBtn = $('pg-generate');
  const copyBtn = $('pg-copy');
  const resultInput = $('pg-result');

  if (genBtn && resultInput) {
    genBtn.addEventListener('click', () => {
      const raw = parseInt($('pg-length')?.value || '16', 10);
      const len = Math.min(64, Math.max(8, isNaN(raw) ? 16 : raw));
      const opts = {
        upper: !!$('pg-upper')?.checked,
        lower: !!$('pg-lower')?.checked,
        digits: !!$('pg-digits')?.checked,
        symbols: !!$('pg-symbols')?.checked
      };
      resultInput.value = generatePassword(len, opts);
      // حدّث مؤشر القوة إن وُجد
      updateStrength(resultInput.value);
    });
  }

  if (copyBtn && resultInput) {
    copyBtn.addEventListener('click', async () => {
      const text = resultInput.value || '';
      if (!text) { alert('لا توجد كلمة للنسخ.'); return; }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(text);
          alert('تم النسخ.');
        } else {
          // طريقة احتياطية قديمة
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          alert('تم النسخ (طريقة احتياطية).');
        }
      } catch (e) {
        alert('فشل النسخ — قد يمنع المتصفح ذلك.');
      }
    });
  }

  /* ------------------ مؤشر قوة مبسّط ------------------ */
  // يعتمد فقط على طول وتنوّع الأنواع (حروف كبيرة/صغيرة/أرقام/رموز)
  const pcInput = $('pc-input');
  const pcScore = $('pc-score');
  const pcLevel = $('pc-level');

  function calcSimpleStrength(pwd) {
    if (!pwd) return {score: 0, level: 'ضعيف'};
    let score = 0;
    const len = pwd.length;
    if (len >= 12) score += 50;
    else score += Math.min(40, len * 3); // نقاط طولية بسيطة

    const types = [
      /[a-z]/.test(pwd),
      /[A-Z]/.test(pwd),
      /[0-9]/.test(pwd),
      /[^A-Za-z0-9]/.test(pwd)
    ].filter(Boolean).length;

    score += types * 12; // حتى ~48 نقطة من التنوع

    score = Math.max(0, Math.min(100, Math.round(score)));

    const level = score >= 80 ? 'قوي' : score >= 50 ? 'متوسط' : 'ضعيف';
    return {score, level};
  }

  function updateStrength(pwd) {
    if (!pcScore || !pcLevel) return;
    const r = calcSimpleStrength(pwd || '');
    pcScore.textContent = r.score;
    pcLevel.textContent = r.level;
  }

  if (pcInput) {
    // عند ادخال المستخدم، حدّث المؤشر (live)
    pcInput.addEventListener('input', () => updateStrength(pcInput.value));
  }

  // إذا كانت هناك نتيجة مُولّدة مسبقاً عند التحميل - حدّث الواجهة
  document.addEventListener('DOMContentLoaded', () => {
    if (resultInput && resultInput.value) updateStrength(resultInput.value);
  });

})();