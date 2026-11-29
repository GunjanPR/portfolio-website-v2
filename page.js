// The benchmark window: a tab list on the left, one panel open on the right. Click or the arrow
// keys change the open system; nothing changes on its own.
const tabs = [...document.querySelectorAll('[data-ev] [role="tab"]')];

function select(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  });
  if (focus) tab.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab, false));
  tab.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
    else if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    else if (step) { e.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length], true); }
  });
});

// The kit adds a pause button for the hero window's answer loop inside the drawn window, which is one
// picture to assistive tech (role="img"). Move that button beside the picture so it stays reachable
// and the picture holds no control.
const heroWindow = document.querySelector('.hero__window');
const piece = heroWindow && heroWindow.querySelector('.ly-piece');
if (piece) {
  const lift = () => piece.querySelectorAll('button, a[href], [tabindex]').forEach((el) => heroWindow.appendChild(el));
  lift();
  new MutationObserver(lift).observe(piece, { childList: true, subtree: true });
}
