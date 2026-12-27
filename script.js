/* ============================================================
   ОТПРАВКА ЗАЯВКИ В GOOGLE-ТАБЛИЦУ
   ------------------------------------------------------------
   1. Создайте Google-таблицу.
   2. В первой строке заголовки: Дата | Email
   3. Расширения → Apps Script → вставьте код doPost.
   4. Развернуть → Веб-приложение → доступ «Все» → скопируйте URL.
   5. Вставьте URL в GOOGLE_SCRIPT_URL ниже.
   ============================================================ */
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwvBwGgr1HDRGntzhJidkHKj4XIdO9GRN2WBkbigaaQHqk-jQpVnBHODxIQsCwoKCQD/exec"; // ← ВСТАВЬТЕ СЮДА URL ИЗ APPS SCRIPT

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
    } else {
      console.log('ДЕМО: заявка не отправлена, т.к. GOOGLE_SCRIPT_URL пуст', {email});
      await new Promise(r => setTimeout(r, 600));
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