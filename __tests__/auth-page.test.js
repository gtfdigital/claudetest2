const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

beforeEach(() => {
  document.documentElement.innerHTML = html;
});

// ── Structure ───────────────────────────────────────────────────────────────

describe('Tab radio inputs', () => {
  test('login radio exists and is checked by default', () => {
    const loginRadio = document.getElementById('tab-login');
    expect(loginRadio).not.toBeNull();
    expect(loginRadio.type).toBe('radio');
    expect(loginRadio.checked).toBe(true);
  });

  test('register radio exists and is unchecked by default', () => {
    const registerRadio = document.getElementById('tab-register');
    expect(registerRadio).not.toBeNull();
    expect(registerRadio.type).toBe('radio');
    expect(registerRadio.checked).toBe(false);
  });

  test('both radios share the same name (mutually exclusive)', () => {
    const loginRadio    = document.getElementById('tab-login');
    const registerRadio = document.getElementById('tab-register');
    expect(loginRadio.name).toBe(registerRadio.name);
  });
});

describe('Tab labels', () => {
  test('tab strip has role="tablist"', () => {
    const tabStrip = document.querySelector('.tab-strip');
    expect(tabStrip.getAttribute('role')).toBe('tablist');
  });

  test('each tab label has role="tab"', () => {
    const labels = document.querySelectorAll('.tab-label');
    expect(labels.length).toBe(2);
    labels.forEach(label => expect(label.getAttribute('role')).toBe('tab'));
  });

  test('login tab label targets tab-login radio', () => {
    const loginLabel = document.querySelector('.tab-label[for="tab-login"]');
    expect(loginLabel).not.toBeNull();
  });

  test('register tab label targets tab-register radio', () => {
    const registerLabel = document.querySelector('.tab-label[for="tab-register"]');
    expect(registerLabel).not.toBeNull();
  });
});

// ── Login panel ─────────────────────────────────────────────────────────────

describe('Login panel', () => {
  test('login panel exists with correct id and role', () => {
    const panel = document.getElementById('panel-login');
    expect(panel).not.toBeNull();
    expect(panel.getAttribute('role')).toBe('tabpanel');
  });

  test('email input is present with correct type', () => {
    const input = document.getElementById('login-email');
    expect(input).not.toBeNull();
    expect(input.type).toBe('email');
  });

  test('email input has a matching label', () => {
    const label = document.querySelector('label[for="login-email"]');
    expect(label).not.toBeNull();
  });

  test('password input is present with correct type', () => {
    const input = document.getElementById('login-password');
    expect(input).not.toBeNull();
    expect(input.type).toBe('password');
  });

  test('password input has a matching label', () => {
    const label = document.querySelector('label[for="login-password"]');
    expect(label).not.toBeNull();
  });

  test('login form has a submit button', () => {
    const panel  = document.getElementById('panel-login');
    const button = panel.querySelector('button[type="submit"]');
    expect(button).not.toBeNull();
  });

  test('remember-me checkbox has a matching label', () => {
    const checkbox = document.getElementById('login-remember');
    const label    = document.querySelector('label[for="login-remember"]');
    expect(checkbox).not.toBeNull();
    expect(label).not.toBeNull();
  });
});

// ── Register panel ──────────────────────────────────────────────────────────

describe('Register panel', () => {
  test('register panel exists with correct id and role', () => {
    const panel = document.getElementById('panel-register');
    expect(panel).not.toBeNull();
    expect(panel.getAttribute('role')).toBe('tabpanel');
  });

  test('username input is present', () => {
    const input = document.getElementById('reg-username');
    expect(input).not.toBeNull();
    expect(input.type).toBe('text');
  });

  test('username input has a matching label', () => {
    const label = document.querySelector('label[for="reg-username"]');
    expect(label).not.toBeNull();
  });

  test('email input is present', () => {
    const input = document.getElementById('reg-email');
    expect(input).not.toBeNull();
    expect(input.type).toBe('email');
  });

  test('password input is present', () => {
    const input = document.getElementById('reg-password');
    expect(input).not.toBeNull();
    expect(input.type).toBe('password');
  });

  test('confirm-password input is present', () => {
    const input = document.getElementById('reg-confirm');
    expect(input).not.toBeNull();
    expect(input.type).toBe('password');
  });

  test('all register inputs have matching labels', () => {
    ['reg-username', 'reg-email', 'reg-password', 'reg-confirm'].forEach(id => {
      const label = document.querySelector(`label[for="${id}"]`);
      expect(label).not.toBeNull();
    });
  });

  test('register form has a submit button', () => {
    const panel  = document.getElementById('panel-register');
    const button = panel.querySelector('button[type="submit"]');
    expect(button).not.toBeNull();
  });
});

// ── Switch links ─────────────────────────────────────────────────────────────

describe('Switch-tab links', () => {
  test('"Create one free" link targets tab-register radio', () => {
    const link = document.querySelector('#panel-login .switch-link');
    expect(link).not.toBeNull();
    expect(link.getAttribute('for')).toBe('tab-register');
  });

  test('"Sign in instead" link targets tab-login radio', () => {
    const link = document.querySelector('#panel-register .switch-link');
    expect(link).not.toBeNull();
    expect(link.getAttribute('for')).toBe('tab-login');
  });
});

// ── Accessibility ────────────────────────────────────────────────────────────

describe('Accessibility', () => {
  test('all inputs have required attribute where appropriate', () => {
    const requiredIds = [
      'login-email', 'login-password',
      'reg-username', 'reg-email', 'reg-password', 'reg-confirm',
    ];
    requiredIds.forEach(id => {
      const input = document.getElementById(id);
      expect(input.required).toBe(true);
    });
  });

  test('decorative elements have aria-hidden', () => {
    const decorative = document.querySelectorAll('.bg-layer, .field__icon, .btn-primary__arrow, .tab-indicator, .logo__mark');
    decorative.forEach(el => {
      expect(el.getAttribute('aria-hidden')).toBe('true');
    });
  });

  test('page has a lang attribute', () => {
    // jsdom drops lang when setting documentElement.innerHTML, so check the raw source
    expect(html).toMatch(/lang="en"/);
  });

  test('document has a meaningful title', () => {
    expect(document.title.length).toBeGreaterThan(0);
  });

  test('forms use novalidate (defers to custom validation)', () => {
    const forms = document.querySelectorAll('.auth-form');
    forms.forEach(form => {
      expect(form.hasAttribute('novalidate')).toBe(true);
    });
  });

  test('switch-links have role="button"', () => {
    const links = document.querySelectorAll('.switch-link');
    links.forEach(link => {
      expect(link.getAttribute('role')).toBe('button');
    });
  });

  test('local stylesheet link is present', () => {
    const link = document.querySelector('link[href="styles.css"]');
    expect(link).not.toBeNull();
    expect(link.getAttribute('rel')).toBe('stylesheet');
  });

  test('viewport meta tag is present', () => {
    const meta = document.querySelector('meta[name="viewport"]');
    expect(meta).not.toBeNull();
  });
});
