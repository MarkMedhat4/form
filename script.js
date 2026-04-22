// ── Toggle Password Visibility ──────────────────────────────
const togglePass = document.getElementById('togglePass');
const passInput  = document.getElementById('password');
const eyeIcon    = document.getElementById('eyeIcon');

togglePass.addEventListener('click', () => {
  const visible  = passInput.type === 'text';
  passInput.type = visible ? 'password' : 'text';

  eyeIcon.innerHTML = visible
    ? '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
    : '<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
});

// ── Password Strength ────────────────────────────────────────
passInput.addEventListener('input', () => {
  const val = passInput.value;
  let score = 0;

  if (val.length >= 8)           score++;
  if (/[A-Z]/.test(val))         score++;
  if (/[0-9]/.test(val))         score++;
  if (/[^A-Za-z0-9]/.test(val))  score++;

  const fill  = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');

  const levels = [
    { w: '0%',   c: '',         t: '' },
    { w: '25%',  c: '#ef4444',  t: 'ضعيفة جداً' },
    { w: '50%',  c: '#f97316',  t: 'ضعيفة' },
    { w: '75%',  c: '#eab308',  t: 'متوسطة' },
    { w: '100%', c: '#10b981',  t: 'قوية جداً ✓' },
  ];

  fill.style.width      = levels[score].w;
  fill.style.background = levels[score].c;
  label.textContent     = levels[score].t;
  label.style.color     = levels[score].c;
});

// ── Validation Helpers ───────────────────────────────────────
function showErr(inputId, errId) {
  document.getElementById(inputId).classList.add('error');
  document.getElementById(errId).classList.add('show');
}

function clearErr(inputId, errId) {
  document.getElementById(inputId).classList.remove('error');
  document.getElementById(errId).classList.remove('show');
}

function setValid(inputId) {
  document.getElementById(inputId).classList.remove('error');
  document.getElementById(inputId).classList.add('valid');
}

// ── Form Submission ──────────────────────────────────────────
function handleSubmit() {
  let isValid = true;

  // Name
  const name = document.getElementById('name').value.trim();
  if (!name) {
    showErr('name', 'nameErr');
    isValid = false;
  } else {
    clearErr('name', 'nameErr');
    setValid('name');
  }

  // Email
  const email = document.getElementById('email').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showErr('email', 'emailErr');
    isValid = false;
  } else {
    clearErr('email', 'emailErr');
    setValid('email');
  }

  // Phone
  const phone = document.getElementById('phone').value.trim();
  if (!/^(01)[0-9]{9}$/.test(phone) && phone.length < 7) {
    showErr('phone', 'phoneErr');
    isValid = false;
  } else {
    clearErr('phone', 'phoneErr');
    setValid('phone');
  }

  // Password
  const pass = document.getElementById('password').value;
  if (pass.length < 8) {
    showErr('password', 'passErr');
    isValid = false;
  } else {
    clearErr('password', 'passErr');
    setValid('password');
  }

  // Confirm Password
  const conf = document.getElementById('confirm').value;
  if (conf !== pass) {
    showErr('confirm', 'confirmErr');
    isValid = false;
  } else {
    clearErr('confirm', 'confirmErr');
    setValid('confirm');
  }

  if (!isValid) return;

  // Show loading state
  const btn = document.getElementById('submitBtn');
  btn.classList.add('loading');
  btn.disabled = true;

  // Simulate API call then show success
  setTimeout(() => {
    document.getElementById('formContent').style.display = 'none';
    document.getElementById('successBox').classList.add('show');
  }, 1800);
}
