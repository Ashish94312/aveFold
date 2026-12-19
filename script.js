(() => {
  const root = document.documentElement;
  const themeButton = document.querySelector('.theme-toggle');
  const themeLabel = document.querySelector('.theme-label');
  const copyButton = document.querySelector('.copy-button');
  const feedback = document.querySelector('.copy-feedback');
  const skillFeedback = document.querySelector('.skill-feedback');
  const email = 'ashish.kumar85297@gmail.com';
  let feedbackTimer;

  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', `Switch to ${dark ? 'light' : 'dark'} mode`);
    themeLabel.textContent = dark ? 'Light mode' : 'Dark mode';
    try { localStorage.setItem('profile-theme', dark ? 'dark' : 'light'); } catch (_) { /* Storage may be unavailable. */ }
  }

  let savedTheme;
  try { savedTheme = localStorage.getItem('profile-theme'); } catch (_) { savedTheme = null; }
  setTheme(savedTheme === 'dark');
  themeButton.addEventListener('click', () => setTheme(root.dataset.theme !== 'dark'));

  document.querySelectorAll('.skill-badge').forEach((badge) => {
    badge.addEventListener('click', () => {
      const selected = badge.getAttribute('aria-pressed') !== 'true';
      badge.setAttribute('aria-pressed', String(selected));
      skillFeedback.textContent = selected ? `${badge.textContent} selected` : `${badge.textContent} deselected`;
    });
  });
  document.querySelector('#current-year').textContent = new Date().getFullYear();

  async function copyEmail() {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      feedback.textContent = 'Email copied successfully!';
    } catch (_) {
      feedback.textContent = 'Copy unavailable here. Select the email address above to copy it.';
    }
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => { feedback.textContent = ''; }, 4000);
  }
  copyButton.addEventListener('click', copyEmail);
})();
