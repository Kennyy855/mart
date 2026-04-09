/* ── MINIMART DASHBOARD · dashboard.js ── */

/* Update topbar date/time */
function updateDateTime() {
  const el = document.getElementById('current-datetime');
  if (!el) return;
  const now = new Date();
  const days = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
  const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  const d = days[now.getDay()];
  const day = String(now.getDate()).padStart(2,'0');
  const mon = months[now.getMonth()];
  const yr  = now.getFullYear();
  const hh  = String(now.getHours()).padStart(2,'0');
  const mm  = String(now.getMinutes()).padStart(2,'0');
  el.textContent = `${d}, ${day} ${mon} ${yr} · ${hh}:${mm}`;
}
updateDateTime();
setInterval(updateDateTime, 60000);

/* Nav item active state */
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

/* Search box focus effect */
const searchBox = document.querySelector('.search-box');
if (searchBox) {
  searchBox.addEventListener('click', () => {
    const input = searchBox.querySelector('input');
    if (input) input.focus();
  });
}

/* Bar chart hover tooltip */
document.querySelectorAll('.bar').forEach(bar => {
  bar.addEventListener('mouseenter', (e) => {
    bar.style.filter = 'brightness(1.3)';
  });
  bar.addEventListener('mouseleave', () => {
    bar.style.filter = '';
  });
});

/* PO row hover */
document.querySelectorAll('[data-po-row]').forEach(row => {
  row.addEventListener('mouseenter', () => row.style.background = 'var(--bg3)');
  row.addEventListener('mouseleave', () => row.style.background = '');
});