const passwordEl = document.getElementById("password");
const toggleBtn = document.getElementById("toggleBtn");

const meter = document.getElementById("meter");
const strengthText = document.getElementById("strengthText");
const scoreText = document.getElementById("scoreText");
const hint = document.getElementById("hint");

// Rule items
const rLen = document.getElementById("rLen");
const rUp = document.getElementById("rUp");
const rLow = document.getElementById("rLow");
const rNum = document.getElementById("rNum");
const rSym = document.getElementById("rSym");
const rNoSpace = document.getElementById("rNoSpace");

function hasUpper(s) { return /[A-Z]/.test(s); }
function hasLower(s) { return /[a-z]/.test(s); }
function hasNumber(s) { return /[0-9]/.test(s); }
function hasSymbol(s) { return /[^A-Za-z0-9\s]/.test(s); }
function hasSpace(s) { return /\s/.test(s); }

function setRule(li, ok) {
  li.classList.toggle("ok", ok);
  li.textContent = (ok ? "✅ " : "❌ ") + li.textContent.replace(/^✅ |^❌ /, "");
}

function strengthLabel(score) {
  if (score <= 1) return "Weak";
  if (score === 2) return "Fair";
  if (score === 3) return "Good";
  if (score === 4) return "Strong";
  return "Very Strong";
}

function meterColor(score) {
  // no fancy colors demanded; but UI needs some signal.
  // We'll use simple gradient-like via inline style.
  if (score <= 1) return "linear-gradient(90deg, #ff5c5c, #ff8a8a)";
  if (score === 2) return "linear-gradient(90deg, #ffb84d, #ffd08a)";
  if (score === 3) return "linear-gradient(90deg, #ffd24d, #fff0a8)";
  if (score === 4) return "linear-gradient(90deg, #6ee7b7, #a7f3d0)";
  return "linear-gradient(90deg, #34d399, #10b981)";
}

function update() {
  const p = passwordEl.value;

  // Evaluate rules
  const okLen = p.length >= 8;
  const okUp = hasUpper(p);
  const okLow = hasLower(p);
  const okNum = hasNumber(p);
  const okSym = hasSymbol(p);
  const okNoSpace = !hasSpace(p);

  // Show rule status
  setRule(rLen, okLen);
  setRule(rUp, okUp);
  setRule(rLow, okLow);
  setRule(rNum, okNum);
  setRule(rSym, okSym);
  setRule(rNoSpace, okNoSpace);

  // Score (0 to 5)
  let score = 0;
  if (okLen) score++;
  if (okUp) score++;
  if (okLow) score++;
  if (okNum) score++;
  if (okSym) score++;

  // Penalize if spaces exist
  if (!okNoSpace && p.length > 0) score = Math.max(0, score - 1);

  // Meter width
  const pct = (score / 5) * 100;
  meter.style.width = `${pct}%`;
  meter.style.backgroundImage = meterColor(score);

  // Text
  const label = p.length === 0 ? "—" : strengthLabel(score);
  strengthText.textContent = label;
  scoreText.textContent = p.length === 0 ? "" : `(${score}/5)`;

  // Hint (actionable, not naggy)
  if (p.length === 0) {
    hint.textContent = "Pro tip: Use a long passphrase like “Mango@Train2026!”.";
    return;
  }

  const missing = [];
  if (!okLen) missing.push("make it 8+ characters");
  if (!okUp) missing.push("add an uppercase letter");
  if (!okLow) missing.push("add a lowercase letter");
  if (!okNum) missing.push("add a number");
  if (!okSym) missing.push("add a symbol");
  if (!okNoSpace) missing.push("remove spaces");

  hint.textContent = missing.length
    ? "To level up: " + missing.join(", ") + "."
    : "Nice. This password meets the basic strength checklist.";
}

passwordEl.addEventListener("input", update);

toggleBtn.addEventListener("click", () => {
  const isHidden = passwordEl.type === "password";
  passwordEl.type = isHidden ? "text" : "password";
  toggleBtn.textContent = isHidden ? "Hide" : "Show";
});

// initialize
update();
