/* ============================================================
   ОТПРАВКА ЗАЯВКИ В GOOGLE-ТАБЛИЦУ + ПИСЬМО С ГАЙДОМ
   ============================================================ */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwvBwGgr1HDRGntzhJidkHKj4XIdO9GRN2WBkbigaaQHqk-jQpVnBHODxIQsCwoKCQD/exec"; // ← ваш URL из Apps Script

// EmailJS
const EMAILJS_SERVICE_ID  = "service_brb80ov";
const EMAILJS_TEMPLATE_ID = "template_aw7i6u5";
const EMAILJS_PUBLIC_KEY  = "amBH49ekbaYcgKoYt";

// Ссылка на PDF-гайд (Google Drive, доступ «по ссылке»)
const PDF_LINK = "https://drive.google.com/file/d/18dhcMMzOWEK3DyhibG_906aJEuNfx-YO/view?usp=sharing";

const freeForm = document.getElementById('freeForm');
const formOk = document.getElementById('formOk');

freeForm.addEventListener('submit', async e => {
  e.preventDefault();

  const email = freeForm.email.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!emailOk) {
    freeForm.email.focus();
    freeForm.email.style.borderColor = '#d95c85';
    return;
  }

  const btn = freeForm.querySelector('button[type="submit"]');
  const btnText = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Отправляем...';

  try {
    // 1. Заявка в Google-таблицу
    if (GOOGLE_SCRIPT_URL) {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {'Content-Type': 'text/plain;charset=utf-8'},
        body: JSON.stringify({
          email: email,
          date: new Date().toLocaleString('ru-RU'),
          source: 'Лендинг — Проверь своего'
        })
      });
    }

    // 2. Письмо с гайдом через EmailJS
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      to_email: email,
      pdf_link: PDF_LINK
    });
	// 3. Цель в Метрике
	if (typeof ym === 'function') {
		ym(115985600, 'reachGoal', 'form_submit');
	}
	
    freeForm.style.display = 'none';
    formOk.style.display = 'block';
  } catch (err) {
    console.error('Ошибка отправки:', err);
    alert('Не удалось отправить заявку. Попробуйте ещё раз.');
    btn.disabled = false;
    btn.textContent = btnText;
  }
});

freeForm.querySelectorAll('input').forEach(inp => {
  inp.addEventListener('input', () => inp.style.borderColor = '');
});