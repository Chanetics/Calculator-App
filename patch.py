#!/usr/bin/env python3
"""
Run this INSIDE the folder that has index.html, style.css, script.js,
horror.js, couriers.js and question.js:

    python3 patch.py

It makes a backup of each file (name.bak) and then applies:
  1. the "twist" reminder after the Slendrea game
  2. removal of every temporary "Next slide" / skip button
  3. readable fonts (Nunito + Poppins)
  4. cache-busting version bumps
Every step prints OK or NOT FOUND, so you can see exactly what changed.
"""
import re, shutil, sys, os

def load(name):
    with open(name, encoding='utf-8') as f:
        return f.read()

def save(name, text):
    with open(name, 'w', encoding='utf-8') as f:
        f.write(text)

def sub(text, label, pattern, repl, flags=0, literal=False):
    if literal:
        if pattern in text:
            print(f'  OK         {label}')
            return text.replace(pattern, repl, 1)
    else:
        new, n = re.subn(pattern, repl, text, count=1, flags=flags)
        if n:
            print(f'  OK         {label}')
            return new
    print(f'  NOT FOUND  {label}')
    return text

def run(name, steps):
    if not os.path.exists(name):
        print(f'\n{name}: FILE MISSING (skipped)')
        return
    print(f'\n{name}')
    shutil.copy(name, name + '.bak')
    t = load(name)
    for step in steps:
        t = step(t)
    save(name, t)

D = re.DOTALL
M = re.MULTILINE

# ------------------------------------------------------------------ horror.js
TWIST = r'''  // reminder after the Slendrea game, then the next courier (Dementor) comes
  function showTwistReminder(next) {
    if (!document.getElementById('hz-twist-css')) {
      const st = document.createElement('style');
      st.id = 'hz-twist-css';
      st.textContent = `
#hz-twist { position: fixed; inset: 0; z-index: 90; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6vh; padding: 6vw; text-align: center;
  background: radial-gradient(ellipse at 50% 30%, rgba(255,255,255,.45), transparent 60%), linear-gradient(160deg, var(--parchment), var(--parchment-2)); animation: fadeIn .6s both; }
#hz-twist .tw-text { margin: 0; max-width: 1000px; font-family: var(--font-body); font-weight: 800; font-size: clamp(1.8rem, 5.4vw, 4rem); line-height: 1.35; color: var(--crimson-deep); }
#hz-twist .tw-btn { padding: 14px 46px; font-family: var(--font-display); font-weight: 700; font-size: clamp(1.2rem, 3vw, 2rem); color: var(--gold); background: var(--crimson); border: 2px solid var(--gold); border-radius: 999px; cursor: pointer; }`;
      document.head.appendChild(st);
    }
    const o = document.createElement('div');
    o.id = 'hz-twist';
    o.innerHTML = '<p class="tw-text">I made this gaming app with a twist, but you\'ll have to find out what it is. 😉</p>'
      + '<button type="button" class="tw-btn">Continue ▶</button>';
    document.body.appendChild(o);
    let done = false;
    o.querySelector('.tw-btn').addEventListener('click', () => { if (done) return; done = true; o.remove(); next(); });
  }

'''

def horror(t):
    t = sub(t, 'add showTwistReminder()', "  showSlide = function (id) {\n    if (id === 'slide-load' && !horrorDone)",
            TWIST + "  showSlide = function (id) {\n    if (id === 'slide-load' && !horrorDone)", literal=True)
    t = sub(t, 'hook the reminder before the Dementor courier',
            "startHorror(() => window.startOwl('blank', guessCalculator));",
            "startHorror(() => showTwistReminder(() => window.startOwl('blank', guessCalculator)));", literal=True)
    t = sub(t, 'remove hz-skip button', r'^.*id="hz-skip".*\n', '', M)
    t = sub(t, 'remove hz-skip listener', r"^.*\$\('hz-skip'\).*\n", '', M)
    t = sub(t, 'readable font in game', "font-family: Georgia, 'Times New Roman', serif;", 'font-family: var(--font-body);', literal=True)
    return t

# ------------------------------------------------------------------ script.js
def script(t):
    t = sub(t, 'remove tempNext const', r'^const tempNext\b.*\n', '', M)
    t = sub(t, 'remove temp Next-slide block', r'// =+\n// TEMPORARY: "Next slide" button.*?(?=// Keyboard support)', '', D)
    t = sub(t, 'remove game-skip handler', r"(// TEMPORARY: skip the green light / red light game\n)?\$\('game-skip'\)\.onclick.*\n", '')
    t = sub(t, 'remove tempNext.hidden line', r'^.*tempNext\.hidden.*\n', '', M)
    t = sub(t, 'remove owl skip button (template)', r'^.*class="temp-next h-skip".*\n', '', M)
    t = sub(t, 'remove owl skip listeners', r"^.*q\('\.h-skip'\).*\n.*q\('\.h-skip'\).*\n", '', M)
    return t

# ---------------------------------------------------------------- couriers.js
def couriers(t):
    t = sub(t, 'remove courier skip button (template)', r'^.*class="temp-next h-skip".*\n', '', M)
    t = sub(t, 'remove courier skip listeners', r"^.*q\('\.h-skip'\).*\n.*q\('\.h-skip'\).*\n", '', M)
    t = sub(t, 'remove AUTO-HOOK block', r'\n  /\* =+\n     AUTO-HOOK.*?(?=\n\}\)\(\);\s*$)', '', D)
    return t

# ---------------------------------------------------------------- question.js
def question(t):
    t = sub(t, 'remove temporary Next-slide block',
            r'\n  /\* =+\n     TEMPORARY: "Next slide.*?END OF TEMPORARY BLOCK =+ \*/', '', D)
    return t

# ----------------------------------------------------------------- index.html
FONTS = '<link href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,600;0,700;0,800;1,400;1,600&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">'

def index(t):
    t = sub(t, 'new Google Fonts link', r'<link href="https://fonts\.googleapis\.com/css2\?family=Caveat[^>]*>', FONTS)
    t = sub(t, 'remove temp-next button', r'[ \t]*<!-- TEMPORARY: skip to the next slide.*?-->\n[ \t]*<button class="temp-next" id="temp-next".*?</button>\n', '', D)
    t = sub(t, 'remove game-skip button', r'[ \t]*<!-- TEMPORARY: skip the game.*?-->\n[ \t]*<button class="temp-next game-skip".*?</button>\n', '', D)
    t = sub(t, 'style.css version',  r'style\.css\?v=\d+',    'style.css?v=22')
    t = sub(t, 'script.js version',  r'script\.js\?v=\d+',    'script.js?v=58')
    t = sub(t, 'horror.js version',  r'horror\.js\?v=\d+',    'horror.js?v=20')
    t = sub(t, 'couriers.js version', r'couriers\.js\?v=\d+', 'couriers.js?v=5')
    t = sub(t, 'question.js version', r'question\.js\?v=\d+', 'question.js?v=6')
    return t

# ------------------------------------------------------------------ style.css
READ = '''

/* ==========================================================
   READABILITY (added by patch.py)
   ========================================================== */
body { font-size: 18px; line-height: 1.5; }
:root { --ink-soft: #4a3820; }
.note-card .note-text, #modal .sheet .note-card .note-text, .fl-text {
  font-weight: 600 !important; font-size: clamp(1.1rem, 1.9vw, 1.5rem) !important; line-height: 1.6 !important; letter-spacing: 0 !important; }
.fl-title, .polaroid figcaption, .flip-msg, .flip-phrase.mixed { font-weight: 800; }
.flip-phrase { font-weight: 800; }
.expression { opacity: 1; }
'''

def style(t):
    t = sub(t, '--font-display', r'--font-display:[^;]*;', '--font-display: "Poppins", "Segoe UI", Arial, sans-serif;')
    t = sub(t, '--font-body',    r'--font-body:[^;]*;',    '--font-body:    "Nunito", "Segoe UI", Arial, sans-serif;')
    t = sub(t, '--font-hand',    r'--font-hand:[^;]*;',    '--font-hand:    "Nunito", "Segoe UI", Arial, sans-serif;')
    t = sub(t, 'move Submit button to the corner', r'(#submit\.ls-submit \{\s*position: fixed;\s*)right: 215px;', r'\1right: 12px;', D)
    if 'READABILITY (added by patch.py)' not in t:
        t = t.rstrip() + READ
        print('  OK         readability block appended')
    return t

if __name__ == '__main__':
    run('horror.js', [horror])
    run('script.js', [script])
    run('couriers.js', [couriers])
    run('question.js', [question])
    run('index.html', [index])
    run('style.css', [style])
    print('\nDone. Backups are saved as *.bak. Hard-refresh the page (Ctrl+Shift+R).')