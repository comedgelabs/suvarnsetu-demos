// Shared by the visitor page and the desk: text safety, logo, product pictures
window.X = (() => {
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
  const logo = (c = '#fff') => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M65.6 27.4A32 32 0 1 0 65.6 72.6" fill="none" stroke="${c}" stroke-width="18"/><path d="M78 35L93 50L78 65L63 50Z" fill="#f2a20a" stroke="#f2a20a" stroke-width="4" stroke-linejoin="round"/></svg>`;
  const pic = (bg, s) => `<svg class="ph" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${bg}" d="M0 0h120v80H0z"/>${s}</svg>`;
  const beads = (cols, n) => { let r = '', k = 11; for (let i = 0; i < n; i++) { const row = Math.floor(i / 9), x = 24 + (i % 9) * 9 + (row % 2) * 4 - row * 0, w = 5 - row; k = (k * 31 + 7) % 97; if (Math.abs(i % 9 - 4) > w) continue; r += `<ellipse cx="${x}" cy="${68 - row * 7}" rx="5" ry="4" fill="${cols[k % cols.length]}"/><ellipse cx="${x - 1.5}" cy="${66.6 - row * 7}" rx="1.6" ry="1" fill="#fff" opacity=".6"/>`; } return r; };
  const art = {
    granules: pic('#cfe0e4', '<path fill="#b3cbd1" d="M0 66h120v14H0z"/><path fill="#fff" d="M74 24q14-6 30 0l4 44H70z"/><path fill="#0b6477" d="M73 38h32l1.5 16H71.5z"/><path fill="#dfe9eb" d="M74 24q14-6 30 0l-2 5q-13-5-26 0z"/>' + '<g transform="translate(-14 0)">' + beads(['#f7fbfb', '#e6f0f1', '#d8e8ea'], 45) + '</g>'),
    masterbatch: pic('#f5e3cf', '<path fill="#e6cdb0" d="M0 66h120v14H0z"/>' + ['#c8322b', '#1f5fa8', '#e9a013', '#2f8a4d'].map((c, i) => `<g transform="translate(${10 + i * 26} 0)"><path fill="${c}" d="M0 68q2-22 11-24 9 2 11 24z"/><path fill="#fff" opacity=".28" d="M4 66q1-15 7-19-1 9-2 19z"/><circle cx="3" cy="70" r="2.6" fill="${c}"/><circle cx="19" cy="71" r="2.6" fill="${c}"/><path fill="${c}" d="M4 16h14v14H4z"/><path fill="#fff" opacity=".25" d="M4 16h5v14H4z"/></g>`).join('')),
    containers: pic('#dbe6d6', '<path fill="#c2d3bb" d="M0 66h120v14H0z"/><path fill="#fff" d="M14 38h40l-4 32H18z"/><path fill="#d9572f" d="M11 31h46v8H11z"/><path fill="#d9572f" d="M22 48h24l-1 10H23z"/><path fill="#e9eef0" d="M46 38h8l-4 32h-7z"/><path fill="#fff" d="M66 26h36l-3 44H69z"/><path fill="#1f5fa8" d="M63 18h42v9H63z"/><path fill="#1f5fa8" d="M72 42h24l-1 13H73z"/><path fill="#e3e9ec" d="M94 27h8l-3 43h-7z"/>'),
    preforms: pic('#d7dff0', '<path fill="#bfcbe4" d="M0 66h120v14H0z"/>' + [['#9fd0dd', 14], ['#8fcf9f', 38], ['#e8b45c', 62], ['#9fd0dd', 86]].map(([c, x]) => `<g transform="translate(${x} 0)"><path fill="${c}" d="M2 12h14v10H2z"/><path fill="#fff" opacity=".7" d="M1 14h16v2H1zM1 18h16v2H1z"/><path fill="${c}" d="M-1 23h20v4H-1z"/><path fill="${c}" d="M3 27h12v34q0 9-6 9t-6-9z"/><path fill="#fff" opacity=".5" d="M5 29h3v32H5z"/></g>`).join(''))
  };
  const image = (p, color) => {
    const u = p.image_url ?? p.image ?? '';
    if (u.startsWith('art:') && art[u.slice(4)]) return art[u.slice(4)];
    if (/^https:\/\//.test(u)) return `<img class="ph" loading="lazy" alt="" src="${E(u)}">`;
    return `<svg class="ph" viewBox="0 0 120 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="${E(color)}" opacity=".16" d="M0 0h120v80H0z"/><path fill="${E(color)}" d="M42 32l18-9 18 9v18l-18 9-18-9z"/><path fill="#fff" opacity=".35" d="M42 32l18 9 18-9-18-9z"/></svg>`;
  };
  // white or navy text, whichever reads better on the company colour
  const on = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b > .36 ? '#13274a' : '#ffffff'; };
  return { E, logo, image, on };
})();
