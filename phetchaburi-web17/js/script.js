// สลับธีม และจำค่าไว้ข้ามหน้า
function readTheme() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
function saveTheme(v) { try { localStorage.setItem('theme', v); } catch (e) {} }
if (readTheme() === 'dark') document.body.classList.add('dark');
document.getElementById('theme').addEventListener('click', function () {
  const dark = document.body.classList.toggle('dark');
  saveTheme(dark ? 'dark' : 'light');
});

// นาฬิกา (มีเฉพาะหน้าแรก)
const clock = document.getElementById('clock');
if (clock) {
  const tick = () => clock.textContent = new Date().toLocaleTimeString('th-TH');
  tick();
  setInterval(tick, 1000);
}

// ตรวจสอบฟอร์ม (มีเฉพาะหน้าติดต่อ)
const form = document.getElementById('contact');
if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const value = id => document.getElementById(id).value.trim();
    const result = document.getElementById('result');
    if (!value('name') || !value('email') || !value('topic') || !value('message')) {
      result.textContent = 'กรุณากรอกข้อมูลให้ครบทุกช่อง';
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value('email'))) {
      result.textContent = 'รูปแบบอีเมลไม่ถูกต้อง';
    } else {
      result.textContent = 'ตรวจสอบผ่านแล้ว ขอบคุณ ' + value('name');
      form.reset();
    }
  });
}
