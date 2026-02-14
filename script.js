// Create sparkles randomly
const sparkles = document.getElementById("sparkles");
const SPARKLE_COUNT = 36;

for (let i = 0; i < SPARKLE_COUNT; i++) {
  const s = document.createElement("span");
  s.className = "sparkle";

  // Random position
  const x = Math.random() * 100;
  const y = Math.random() * 70; // top part

  // Random timing
  const delay = Math.random() * 4.5;
  const dur = 3.5 + Math.random() * 3.5;

  // Random size
  const size = 3 + Math.random() * 5;

  s.style.left = `${x}%`;
  s.style.top = `${y}%`;
  s.style.width = `${size}px`;
  s.style.height = `${size}px`;
  s.style.animationDelay = `${delay}s`;
  s.style.animationDuration = `${dur}s`;

  // Random opacity variation through filter
  s.style.filter = `blur(${Math.random() * 0.6}px)`;

  sparkles.appendChild(s);
}
