const tabs = [...document.querySelectorAll('[role="tab"]')];

function select(tab) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
  }
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => select(tab));
  tab.addEventListener('keydown', (e) => {
    const next = {
      ArrowLeft: tabs.at(i - 1),
      ArrowRight: tabs[(i + 1) % tabs.length],
      Home: tabs[0],
      End: tabs.at(-1),
    }[e.key];
    if (!next) return;
    e.preventDefault();
    select(next);
    next.focus();
  });
});

const printButton = document.querySelector('.btn-print');
printButton.addEventListener('click', () => window.print());

// These controls need JavaScript, so they stay hidden without it
printButton.hidden = false;
document.querySelector('.tabs').hidden = false;
