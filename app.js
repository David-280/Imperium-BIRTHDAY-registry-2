(() => {
  const form = document.getElementById('birthdayForm');
  const panels = [...document.querySelectorAll('[data-panel]')];
  const indicators = [...document.querySelectorAll('[data-indicator]')];

  const name = document.getElementById('fullName');
  const phone = document.getElementById('phoneNumber');
  const date = document.getElementById('birthday');
  const photo = document.getElementById('photo');
  const loading = document.getElementById('loading');

  if (!form || !name || !phone || !date || panels.length !== 3) {
    console.error('The registration form is missing a required element.');
    return;
  }

  let step = 0;
  let info = null;

  // IMPERIUM CUSTOM VALIDATION PROMPTS
const promptStyle = document.createElement('style');

promptStyle.textContent = `
.imperium-alert-overlay {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 20, 12, .72);
  backdrop-filter: blur(8px);
}

.imperium-alert-box {
  width: 100%;
  max-width: 390px;
  padding: 32px 26px;
  background: #fff;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 25px 80px rgba(0,0,0,.3);
  animation: imperiumPop .25s ease;
}

.imperium-alert-icon {
  width: 62px;
  height: 62px;
  margin: 0 auto 18px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: #fff4d8;
  color: #b68a22;
  font-size: 27px;
}

.imperium-alert-box h3 {
  margin: 0 0 10px;
  color: #075236;
  font-size: 21px;
  font-weight: 800;
}

.imperium-alert-box p {
  margin: 0 0 24px;
  color: #66736c;
  font-size: 14px;
  line-height: 1.7;
}

.imperium-alert-box button {
  width: 100%;
  padding: 14px;
  border: 0;
  border-radius: 10px;
  background: #075236;
  color: #fff;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
}

@keyframes imperiumPop {
  from { opacity: 0; transform: translateY(15px) scale(.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
`;

document.head.appendChild(promptStyle);

function imperiumPrompt(title, message) {
  const overlay = document.createElement('div');
  overlay.className = 'imperium-alert-overlay';

  overlay.innerHTML = `
    <div class="imperium-alert-box">
      <div class="imperium-alert-icon">!</div>
      <h3>${title}</h3>
      <p>${message}</p>
      <button type="button">GOT IT</button>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector('button').addEventListener('click', () => {
    overlay.remove();
  });
}
  const localToday = () => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  };

  function birthdayInfo(value) {
    if (!value) return null;

    const [y, m, d] = value.split('-').map(Number);
    const chosen = new Date(y, m - 1, d);

    if (
      chosen.getFullYear() !== y ||
      chosen.getMonth() !== m - 1 ||
      chosen.getDate() !== d
    ) return null;

    const today = localToday();
    let next = new Date(today.getFullYear(), m - 1, d);

    if (next < today) {
      next = new Date(today.getFullYear() + 1, m - 1, d);
    }

    return {
      month: m,
      day: d,
      days: Math.round((next - today) / 86400000),
      label: new Date(2000, m - 1, d).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long'
      })
    };
  }

  function updateBirthday() {
    info = birthdayInfo(date.value);

    const b = document.getElementById('countdownText');
    const sub = document.getElementById('countdownSub');
    if (!b || !sub) return;

    if (!info) {
      b.textContent = 'Your countdown will appear here.';
      sub.textContent = 'Select your birthday to continue.';
      return;
    }

    b.textContent = info.days === 0
      ? 'Today is your birthday!'
      : `${info.days} day${info.days === 1 ? '' : 's'} to go`;

    sub.textContent = info.days <= 2
      ? 'Your birthday picture upload is now unlocked.'
      : 'We’ll be ready to celebrate when your day gets closer.';
  }

  function show(i) {
    step = Math.max(0, Math.min(i, panels.length - 1));

    panels.forEach((p, n) => p.classList.toggle('active', n === step));
    indicators.forEach((p, n) => {
      p.classList.toggle('active', n === step);
      p.classList.toggle('done', n < step);
    });

    const progressBar = document.getElementById('progressBar');
    if (progressBar) progressBar.style.width = `${(step + 1) / 3 * 100}%`;

    const stepCount = document.getElementById('stepCount');
    if (stepCount) stepCount.textContent = `0${step + 1}`;

    if (step === 2) {
      info = birthdayInfo(date.value);

      const reviewName = document.getElementById('reviewName');
      const reviewPhone = document.getElementById('reviewPhone');
      const reviewBirthday = document.getElementById('reviewBirthday');
      const reviewCountdown = document.getElementById('reviewCountdown');

      if (reviewName) reviewName.textContent = name.value.trim() || '—';
      if (reviewPhone) reviewPhone.textContent = phone.value.trim() || '—';
      if (reviewBirthday) reviewBirthday.textContent = info?.label || '—';

      if (reviewCountdown) {
        reviewCountdown.textContent = info
          ? (info.days === 0 ? 'Today' : `${info.days} days`)
          : '—';
      }
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function validate() {
  if (step === 0) {
    if (!name.value.trim()) {
      imperiumPrompt(
        'Your name is missing!',
        'Please enter your full name so we know who we are celebrating.'
      );
      name.focus();
      return false;
    }
  }

  if (step === 1) {
    if (!birthdayInfo(date.value)) {
      imperiumPrompt(
        'Select your birthday!',
        'Please choose your date of birth from the birthday calendar before continuing.'
      );
      return false;
    }

    if (!phone.value.trim()) {
      imperiumPrompt(
        'Phone number required!',
        'Please enter your active phone number so the media team can reach you.'
      );
      phone.focus();
      return false;
    }

    if (!/^\+?[0-9\s()-]{7,20}$/.test(phone.value.trim())) {
      imperiumPrompt(
        'Invalid phone number!',
        'Please enter a valid phone number and try again.'
      );
      phone.focus();
      return false;
    }
  }

  return true;
}

  // Step navigation
  document.querySelectorAll('[data-next]').forEach(button => {
    button.addEventListener('click', () => {
      if (validate()) show(Math.min(step + 1, 2));
    });
  });

  document.querySelectorAll('[data-back]').forEach(button => {
    button.addEventListener('click', () => show(Math.max(0, step - 1)));
  });

  // Clear validation messages while typing
  name.addEventListener('input', () => name.setCustomValidity(''));
  phone.addEventListener('input', () => phone.setCustomValidity(''));
  date.addEventListener('change', updateBirthday);

  // Birthday photo preview
  if (photo) {
    photo.addEventListener('change', () => {
      const f = photo.files?.[0];
      if (!f) return;

      if (!f.type.startsWith('image/')) {
        photo.value = '';
        alert('Please select a valid image file.');
        return;
      }

      const previewImage = document.getElementById('previewImage');
      const photoName = document.getElementById('photoName');
      const photoPreview = document.getElementById('photoPreview');

      if (!previewImage || !photoName || !photoPreview) return;

      if (previewImage.dataset.objectUrl) {
        URL.revokeObjectURL(previewImage.dataset.objectUrl);
      }

      const url = URL.createObjectURL(f);
      previewImage.src = url;
      previewImage.dataset.objectUrl = url;
      photoName.textContent = f.name;
      photoPreview.style.display = 'flex';
    });
  }

  // Apps Script connection validation
  function configReady(c) {
    return Boolean(
      c &&
      typeof c.webAppUrl === 'string' &&
      /^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(c.webAppUrl)
    );
  }

  // Registration submission
  form.addEventListener('submit', e => {
    e.preventDefault();

    if (step !== 2) return;

    const consent = document.getElementById('consent');

    if (!consent || !consent.checked) {
  imperiumPrompt(
    'One last step!',
    'Please confirm that your information is correct and that you agree to share it with the Imperium media team.'
  );
  return;
}

    if (!name.value.trim() || !phone.value.trim()) {
      alert('Please go back and complete your name and phone number.');
      show(0);
      return;
    }

    const c = window.IMPERIUM_CONFIG;

    if (!configReady(c)) {
      alert('The Apps Script connection is not configured correctly. Please check config.js.');
      return;
    }

    info = birthdayInfo(date.value);

    if (!info) {
      alert('Please go back and select a valid birthday.');
      show(1);
      return;
    }

    const frame = document.getElementById('googleFormFrame');
    const submitBtn = document.getElementById('submitBtn');

    if (!frame || !submitBtn || !loading) {
      alert('The submission elements are missing from this page.');
      return;
    }

    loading.classList.add('show');
    submitBtn.disabled = true;

    const post = document.createElement('form');
    post.method = 'POST';
    post.action = c.webAppUrl;
    post.target = 'googleFormFrame';
    post.hidden = true;

    // Send the exact field names expected by Apps Script.
    // Birthday is sent in YYYY-MM-DD format.
    [
      ['fullName', name.value.trim()],
      ['phoneNumber', phone.value.trim()],
      ['birthday', date.value]
    ].forEach(([key, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = value;
      post.appendChild(input);
    });

    document.body.appendChild(post);

    let settled = false;
    let timeoutId;

    function cleanup() {
      window.removeEventListener('message', handleResponse);
      clearTimeout(timeoutId);
      post.remove();
      loading.classList.remove('show');
    }

    function handleResponse(event) {
      const data = event.data;

      // Only handle messages sent by our Apps Script response page.
      if (!data || data.source !== 'imperium-registry') return;

      if (data.status === 'success') {
        if (settled) return;
        settled = true;

        cleanup();

        sessionStorage.setItem('imperiumBirthdayName', name.value.trim());
        sessionStorage.setItem('imperiumBirthdayPhone', phone.value.trim());
        sessionStorage.setItem('imperiumBirthdayDate', info.label);

        window.location.href = 'success.html';
        return;
      }

      if (data.status === 'error') {
        if (settled) return;
        settled = true;

        cleanup();
        submitBtn.disabled = false;

        alert(
          data.message ||
          'Your registration could not be saved. Please try again.'
        );
      }
    }

    window.addEventListener('message', handleResponse);

    // Do not treat iframe.onload as proof of a successful save.
    // Wait for the Apps Script response message instead.
    timeoutId = setTimeout(() => {
      if (settled) return;

      settled = true;
      cleanup();
      submitBtn.disabled = false;

      alert(
        'We could not confirm that your registration was saved. ' +
        'Please check your internet connection and try again. ' +
        'If the problem continues, contact the media team.'
      );
    }, 20000);

    post.submit();
  });

  updateBirthday();
  show(0);
})();