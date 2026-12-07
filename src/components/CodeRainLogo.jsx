import { useEffect, useRef } from 'react';
import './CodeRainLogo.css';

const SIZE = 700; // internal resolution; CSS scales it to the card
const FONT = 28;
const CHARS = '0123456789αβγδθ#%qwertyuiopasdfghjklzxcvbnm'; // binary + EEG frequency bands
const SPEED = 100; // ms between frames

// Easter egg: team names occasionally spelled out in the rain
const NAMES = ['kenny mason', 'charlie fechtig', 'smit desai', 'ivan nilsen'];
const NAME_COLOR = 'rgb(150, 255, 240)';
const NAME_LINGER = 30; // frames a finished name stays lit before fading (3 seconds)
const EDGE_COLS = 5; // columns on each side not covered by the brain
const NAME_MIN_ROW = 7; // keeps names below the card's type label

// Frames to wait between names (15-30 seconds at 100ms per frame)
const nameDelay = () => 150 + Math.floor(Math.random() * 150);

export default function CodeRainLogo({ src }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d');
    const rows = SIZE / FONT;
    const drops = Array.from({ length: SIZE / FONT }, () => Math.floor(Math.random() * rows));
    ctx.font = `${FONT}px monospace`;

    let hidden = null; // name currently falling: { text, col, start }
    let framesUntilName = nameDelay();

    const hideName = (col) => {
      const text = NAMES[Math.floor(Math.random() * NAMES.length)];
      const lastStart = rows - text.length;
      const start = NAME_MIN_ROW + Math.floor(Math.random() * (lastStart - NAME_MIN_ROW + 1));
      hidden = { text, col, start };
      framesUntilName = nameDelay();
    };

    const draw = () => {
      // Translucent fill fades old characters, creating the trails
      ctx.fillStyle = 'rgba(0, 12, 12, 0.1)';
      ctx.fillRect(0, 0, SIZE, SIZE);
      framesUntilName--;

      drops.forEach((row, col) => {
        const name = hidden?.col === col ? hidden : null;
        const step = name ? row - name.start : -1; // frames since the name began
        const isLit = name && step >= 0 && step < name.text.length + NAME_LINGER;

        if (isLit) {
          // Redraw every revealed letter so the name doesn't fade yet
          ctx.fillStyle = NAME_COLOR;
          [...name.text.slice(0, step + 1)].forEach((letter, i) => {
            ctx.fillText(letter, col * FONT, (name.start + i) * FONT);
          });
        }
        if (!isLit || step >= name.text.length) {
          const char = CHARS[Math.floor(Math.random() * CHARS.length)];
          ctx.fillStyle = 'rgb(28, 235, 207)';
          ctx.fillText(char, col * FONT, row * FONT);
        }

        // A column restarts at random once it's off screen and its name is done
        if (row > rows && !isLit && Math.random() > 0.95) {
          drops[col] = 0;
          if (name) hidden = null;
          const isEdge = col < EDGE_COLS || col >= drops.length - EDGE_COLS;
          if (isEdge && !hidden && framesUntilName <= 0) hideName(col);
        } else {
          drops[col] = row + 1;
        }
      });
    };

    // Start with the rain already falling
    for (let i = 0; i < 60; i++) draw();

    // Leave a still frame for users who prefer reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = setInterval(draw, SPEED);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="code-rain">
      <canvas ref={canvasRef} width={SIZE} height={SIZE} />
      <img src={src} alt="" />
    </div>
  );
}
