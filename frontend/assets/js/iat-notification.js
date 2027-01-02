(() => {
  const controls = document.querySelector('.calendar-switch');
  const buttons = controls.querySelectorAll('button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const month of buttons) {
        const selected = month === button;
        month.setAttribute('aria-pressed', String(selected));
        document.getElementById(month.getAttribute('aria-controls')).hidden = !selected;
      }
    });
  }
  controls.hidden = false;

  // The shared shell already switches Log in to Dashboard for signed-in readers.
  const exit = document.querySelector('.account-exit');
  function syncAccountActions() {
    let signedIn = false;
    try {
      const token = localStorage.getItem('IAT_TOKEN')?.trim();
      signedIn = Boolean(token && token !== 'null' && token !== 'undefined');
    } catch {}
    exit.hidden = !signedIn;
    for (const signup of document.querySelectorAll('.sp-head-cta, .sp-drawer-cta')) {
      signup.hidden = signedIn;
    }
  }
  syncAccountActions();
  window.addEventListener('pageshow', syncAccountActions);
  window.addEventListener('storage', syncAccountActions);
  exit.addEventListener('click', () => {
    localStorage.clear();
    window.location.replace('/login');
  });
})();
