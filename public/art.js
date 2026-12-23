// Storybook Kid-Friendly SVG Artwork & Particle Effects for Labyrinth (變幻迷宮)

window.LabyrinthArt = (() => {
  // 24 cute, colorful storybook SVG icons (viewBox 0 0 64 64)
  const TREASURE_SVGS = {
    crown: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <defs><linearGradient id="gCrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fde047"/><stop offset="100%" stop-color="#d97706"/></linearGradient></defs>
        <path d="M10 46 L14 20 L25 31 L32 14 L39 31 L50 20 L54 46 Z" fill="url(#gCrown)" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>
        <rect x="10" y="44" width="44" height="8" rx="3" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>
        <circle cx="32" cy="14" r="4" fill="#ef4444" stroke="#78350f" stroke-width="2"/>
        <circle cx="14" cy="20" r="3.5" fill="#38bdf8" stroke="#78350f" stroke-width="2"/>
        <circle cx="50" cy="20" r="3.5" fill="#38bdf8" stroke="#78350f" stroke-width="2"/>
        <circle cx="32" cy="39" r="3.5" fill="#ec4899"/>
        <circle cx="21" cy="40" r="2.5" fill="#34d399"/>
        <circle cx="43" cy="40" r="2.5" fill="#34d399"/>
      </svg>`,
    emerald: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="32,8 52,22 46,52 18,52 12,22" fill="#10b981" stroke="#064e3b" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="32,8 44,22 32,36 20,22" fill="#6ee7b7"/>
        <polygon points="12,22 20,22 32,36 18,52" fill="#34d399"/>
        <polygon points="52,22 44,22 32,36 46,52" fill="#059669"/>
        <path d="M22 18 L27 14 M46 14 L49 11" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    chest: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="10" y="24" width="44" height="28" rx="5" fill="#b45309" stroke="#451a03" stroke-width="3"/>
        <path d="M10 26 Q32 10 54 26 Z" fill="#d97706" stroke="#451a03" stroke-width="3" stroke-linejoin="round"/>
        <rect x="10" y="25" width="44" height="6" fill="#fbbf24" stroke="#451a03" stroke-width="2"/>
        <rect x="27" y="24" width="10" height="13" rx="3" fill="#fde047" stroke="#451a03" stroke-width="2.5"/>
        <circle cx="32" cy="30" r="2.2" fill="#451a03"/>
      </svg>`,
    ring: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="37" r="16" fill="none" stroke="#f59e0b" stroke-width="7"/>
        <circle cx="32" cy="37" r="16" fill="none" stroke="#fde047" stroke-width="2.5"/>
        <polygon points="32,8 43,19 32,27 21,19" fill="#38bdf8" stroke="#0c4a6e" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="32,8 37,19 32,25 27,19" fill="#bae6fd"/>
      </svg>`,
    sword: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <g transform="rotate(45 32 32)">
          <path d="M28 8 L32 3 L36 8 L36 42 L28 42 Z" fill="#e2e8f0" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>
          <line x1="32" y1="9" x2="32" y2="40" stroke="#94a3b8" stroke-width="2"/>
          <rect x="20" y="40" width="24" height="6" rx="3" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>
          <rect x="29" y="46" width="6" height="11" rx="2" fill="#92400e" stroke="#451a03" stroke-width="2"/>
          <circle cx="32" cy="58" r="4" fill="#fbbf24" stroke="#78350f" stroke-width="2"/>
        </g>
      </svg>`,
    helmet: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M26 14 Q36 4 48 16 Q40 16 36 22 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.5"/>
        <path d="M16 34 C16 18 48 18 48 34 L48 52 L16 52 Z" fill="#cbd5e1" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
        <path d="M22 33 L42 33 L40 42 L24 42 Z" fill="#1e293b"/>
        <line x1="32" y1="33" x2="32" y2="42" stroke="#94a3b8" stroke-width="2.5"/>
        <circle cx="23" cy="26" r="2" fill="#fff"/>
      </svg>`,
    candle: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M32 6 C37 14 38 20 32 23 C26 20 27 14 32 6 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
        <path d="M32 12 C34 16 34 19 32 21 C30 19 30 16 32 12 Z" fill="#fef08a"/>
        <rect x="25" y="24" width="14" height="22" rx="3" fill="#fffbeb" stroke="#78350f" stroke-width="2.5"/>
        <path d="M18 46 L46 46 L42 54 L22 54 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M46 47 C53 47 53 54 44 54" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`,
    keys: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="24" cy="24" r="11" fill="none" stroke="#fbbf24" stroke-width="5"/>
        <circle cx="24" cy="24" r="11" fill="none" stroke="#92400e" stroke-width="1.8"/>
        <path d="M32 32 L52 52 M44 44 L49 39 M48 48 L54 42" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
        <circle cx="24" cy="24" r="3" fill="#fde047"/>
      </svg>`,
    gold: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M24 18 L18 10 L32 14 L46 10 L40 18 Z" fill="#d97706" stroke="#78350f" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M22 20 C11 28 11 52 24 54 L40 54 C53 52 53 28 42 20 Z" fill="#f59e0b" stroke="#78350f" stroke-width="3"/>
        <rect x="22" y="18" width="20" height="5" rx="2.5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
        <circle cx="32" cy="38" r="9" fill="#fde047" stroke="#92400e" stroke-width="2"/>
        <text x="32" y="42" text-anchor="middle" font-size="12" font-weight="900" fill="#92400e">$</text>
      </svg>`,
    book: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect x="13" y="10" width="38" height="44" rx="5" fill="#7c3aed" stroke="#3b0764" stroke-width="3"/>
        <rect x="13" y="10" width="9" height="44" rx="3" fill="#5b21b6" stroke="#3b0764" stroke-width="2.5"/>
        <polygon points="36,20 39,28 47,28 40,33 43,41 36,36 29,41 32,33 25,28 33,28" fill="#fde047" stroke="#78350f" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>`,
    map: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M10 16 L25 12 L39 18 L54 13 L54 48 L39 53 L25 47 L10 52 Z" fill="#fef3c7" stroke="#92400e" stroke-width="3" stroke-linejoin="round"/>
        <line x1="25" y1="12" x2="25" y2="47" stroke="#d97706" stroke-width="2"/>
        <line x1="39" y1="18" x2="39" y2="53" stroke="#d97706" stroke-width="2"/>
        <path d="M16 38 Q26 24 34 32 T46 28" fill="none" stroke="#b45309" stroke-width="2.5" stroke-dasharray="4 3"/>
        <path d="M43 24 L49 30 M49 24 L43 30" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
    skull: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M16 30 C16 14 48 14 48 30 C48 38 43 42 42 48 L22 48 C21 42 16 38 16 30 Z" fill="#f8fafc" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="25" cy="30" r="4.5" fill="#1e293b"/>
        <circle cx="39" cy="30" r="4.5" fill="#1e293b"/>
        <circle cx="26.5" cy="28.5" r="1.4" fill="#fff"/>
        <circle cx="40.5" cy="28.5" r="1.4" fill="#fff"/>
        <path d="M27 42 L27 48 M32 42 L32 48 M37 42 L37 48" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    owl: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <ellipse cx="32" cy="36" rx="18" ry="20" fill="#a16207" stroke="#451a03" stroke-width="3"/>
        <path d="M16 20 L24 14 L26 23 Z M48 20 L40 14 L38 23 Z" fill="#a16207" stroke="#451a03" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="32" cy="44" rx="11" ry="10" fill="#fef3c7"/>
        <circle cx="25" cy="29" r="6.5" fill="#fff" stroke="#451a03" stroke-width="2.5"/>
        <circle cx="39" cy="29" r="6.5" fill="#fff" stroke="#451a03" stroke-width="2.5"/>
        <circle cx="25" cy="29" r="3" fill="#1e293b"/>
        <circle cx="39" cy="29" r="3" fill="#1e293b"/>
        <polygon points="32,32 36,37 28,37" fill="#f59e0b" stroke="#78350f" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`,
    spider: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M20 30 L8 22 M20 36 L6 36 M21 42 L9 50 M44 30 L56 22 M44 36 L58 36 M43 42 L55 50" stroke="#312e81" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="32" cy="36" r="14" fill="#4338ca" stroke="#1e1b4b" stroke-width="3"/>
        <circle cx="26" cy="34" r="4" fill="#fff"/><circle cx="38" cy="34" r="4" fill="#fff"/>
        <circle cx="27" cy="34" r="2" fill="#0f172a"/><circle cx="39" cy="34" r="2" fill="#0f172a"/>
        <path d="M27 42 Q32 46 37 42" fill="none" stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    scarab: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M20 28 L10 22 M20 38 L10 42 M44 28 L54 22 M44 38 L54 42" stroke="#065f46" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="32" cy="36" rx="15" ry="18" fill="#0ea5e9" stroke="#0c4a6e" stroke-width="3"/>
        <path d="M19 26 Q32 22 45 26" fill="none" stroke="#fde047" stroke-width="3"/>
        <line x1="32" y1="25" x2="32" y2="54" stroke="#0c4a6e" stroke-width="2.5"/>
        <circle cx="27" cy="18" r="2.5" fill="#fde047"/><circle cx="37" cy="18" r="2.5" fill="#fde047"/>
      </svg>`,
    moth: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <ellipse cx="20" cy="28" rx="13" ry="11" fill="#f472b6" stroke="#831843" stroke-width="2.5"/>
        <ellipse cx="44" cy="28" rx="13" ry="11" fill="#f472b6" stroke="#831843" stroke-width="2.5"/>
        <ellipse cx="22" cy="43" rx="9" ry="8" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>
        <ellipse cx="42" cy="43" rx="9" ry="8" fill="#fb923c" stroke="#9a3412" stroke-width="2.5"/>
        <circle cx="19" cy="27" r="4" fill="#fef08a"/><circle cx="45" cy="27" r="4" fill="#fef08a"/>
        <rect x="29" y="18" width="6" height="30" rx="3" fill="#451a03"/>
        <path d="M30 18 Q25 10 20 12 M34 18 Q39 10 44 12" fill="none" stroke="#451a03" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    mouse: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="18" cy="22" r="10" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>
        <circle cx="18" cy="22" r="5.5" fill="#fda4af"/>
        <circle cx="46" cy="22" r="10" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>
        <circle cx="46" cy="22" r="5.5" fill="#fda4af"/>
        <circle cx="32" cy="36" r="16" fill="#cbd5e1" stroke="#334155" stroke-width="3"/>
        <circle cx="26" cy="34" r="2.8" fill="#0f172a"/><circle cx="38" cy="34" r="2.8" fill="#0f172a"/>
        <ellipse cx="32" cy="41" rx="4" ry="3" fill="#fb7185"/>
      </svg>`,
    lizard: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M16 48 Q10 38 20 34 Q32 30 40 22 C46 16 54 22 48 30 C44 36 36 42 30 48 Q22 54 16 48 Z" fill="#4ade80" stroke="#14532d" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="44" cy="23" r="3.5" fill="#fff"/><circle cx="44.5" cy="23" r="1.8" fill="#0f172a"/>
        <circle cx="30" cy="36" r="2.5" fill="#fde047"/><circle cx="23" cy="42" r="2" fill="#fde047"/>
      </svg>`,
    ghost: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M16 52 L16 28 C16 14 48 14 48 28 L48 52 L42 47 L36 52 L32 47 L28 52 L22 47 Z" fill="#f0f9ff" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="26" cy="29" r="3.5" fill="#0f172a"/><circle cx="38" cy="29" r="3.5" fill="#0f172a"/>
        <circle cx="27" cy="28" r="1.2" fill="#fff"/><circle cx="39" cy="28" r="1.2" fill="#fff"/>
        <ellipse cx="21" cy="35" rx="3" ry="1.8" fill="#fda4af"/>
        <ellipse cx="43" cy="35" rx="3" ry="1.8" fill="#fda4af"/>
        <path d="M29 36 Q32 39 35 36" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,
    genie: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M24 26 Q32 10 42 16 Q36 22 38 28" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round"/>
        <path d="M14 42 C18 32 42 32 48 40 L56 34 L50 48 C44 54 22 54 16 48 Z" fill="#fbbf24" stroke="#78350f" stroke-width="3" stroke-linejoin="round"/>
        <path d="M14 42 C8 42 8 34 16 36" fill="none" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="33" cy="43" r="4" fill="#38bdf8"/>
      </svg>`,
    dragon: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M16 26 L8 14 L24 20 Z M48 26 L56 14 L40 20 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="32" cy="36" r="17" fill="#22c55e" stroke="#14532d" stroke-width="3"/>
        <ellipse cx="32" cy="43" rx="11" ry="7" fill="#bbf7d0"/>
        <circle cx="25" cy="31" r="4" fill="#fff"/><circle cx="39" cy="31" r="4" fill="#fff"/>
        <circle cx="25.5" cy="31" r="2" fill="#0f172a"/><circle cx="39.5" cy="31" r="2" fill="#0f172a"/>
        <circle cx="28" cy="42" r="1.8" fill="#14532d"/><circle cx="36" cy="42" r="1.8" fill="#14532d"/>
      </svg>`,
    bat: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M6 28 Q16 14 26 28 Q20 42 10 38 Z M58 28 Q48 14 38 28 Q44 42 54 38 Z" fill="#7c3aed" stroke="#2e1065" stroke-width="2.5" stroke-linejoin="round"/>
        <circle cx="32" cy="34" r="12" fill="#6d28d9" stroke="#2e1065" stroke-width="3"/>
        <path d="M23 24 L25 15 L30 23 Z M41 24 L39 15 L34 23 Z" fill="#6d28d9" stroke="#2e1065" stroke-width="2"/>
        <circle cx="27" cy="33" r="3" fill="#fef08a"/><circle cx="37" cy="33" r="3" fill="#fef08a"/>
        <circle cx="27" cy="33" r="1.4" fill="#0f172a"/><circle cx="37" cy="33" r="1.4" fill="#0f172a"/>
        <path d="M29 40 L30.5 43 L32 40 L33.5 43 L35 40" fill="#fff"/>
      </svg>`,
    troll: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M12 30 L6 24 L16 24 Z M52 30 L58 24 L48 24 Z" fill="#84cc16" stroke="#365314" stroke-width="2.5"/>
        <circle cx="32" cy="35" r="17" fill="#84cc16" stroke="#365314" stroke-width="3"/>
        <circle cx="25" cy="31" r="4" fill="#fff"/><circle cx="39" cy="31" r="4" fill="#fff"/>
        <circle cx="26" cy="31" r="2" fill="#0f172a"/><circle cx="40" cy="31" r="2" fill="#0f172a"/>
        <ellipse cx="32" cy="37" rx="5" ry="3.5" fill="#65a30d"/>
        <path d="M24 44 Q32 49 40 44" fill="none" stroke="#365314" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="27,45 29,40 31,45" fill="#fff"/>
      </svg>`,
    witch: `
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="M10 46 Q32 40 54 46 Q32 54 10 46 Z" fill="#6d28d9" stroke="#2e1065" stroke-width="3"/>
        <path d="M20 44 L31 10 L44 44 Z" fill="#7c3aed" stroke="#2e1065" stroke-width="3" stroke-linejoin="round"/>
        <path d="M21 38 Q32 35 43 38" fill="none" stroke="#fbbf24" stroke-width="4.5"/>
        <rect x="29" y="34" width="6" height="6" rx="1" fill="#fde047" stroke="#78350f" stroke-width="1.5"/>
        <circle cx="48" cy="18" r="3" fill="#fde047"/>
        <circle cx="16" cy="22" r="2.2" fill="#38bdf8"/>
      </svg>`
  };

  // 4 adorable kid-friendly character pawn SVGs (0=Red Knight, 1=Blue Wizard, 2=Green Elf, 3=Yellow Explorer)
  const PAWN_SVGS = [
    // 0: Red Little Knight
    `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#e11d48" stroke="#fff" stroke-width="3"/>
      <path d="M18 11 Q24 4 31 11 Z" fill="#fde047"/>
      <circle cx="24" cy="26" r="12" fill="#fde68a"/>
      <path d="M12 24 C12 13 36 13 36 24 Z" fill="#be123c"/>
      <circle cx="20" cy="26" r="2.2" fill="#1e293b"/>
      <circle cx="28" cy="26" r="2.2" fill="#1e293b"/>
      <path d="M21 31 Q24 34 27 31" fill="none" stroke="#9f1239" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    // 1: Blue Little Wizard
    `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#2563eb" stroke="#fff" stroke-width="3"/>
      <circle cx="24" cy="28" r="11" fill="#fde68a"/>
      <polygon points="24,6 36,22 12,22" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="24" cy="15" r="2" fill="#fde047"/>
      <circle cx="20" cy="28" r="2.2" fill="#1e293b"/>
      <circle cx="28" cy="28" r="2.2" fill="#1e293b"/>
      <path d="M21 33 Q24 36 27 33" fill="none" stroke="#1e3a8a" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    // 2: Green Forest Elf
    `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#16a34a" stroke="#fff" stroke-width="3"/>
      <circle cx="24" cy="27" r="11.5" fill="#fde68a"/>
      <path d="M12 24 Q24 10 36 24 Q24 20 12 24 Z" fill="#15803d"/>
      <circle cx="20" cy="27" r="2.2" fill="#1e293b"/>
      <circle cx="28" cy="27" r="2.2" fill="#1e293b"/>
      <ellipse cx="16.5" cy="30" rx="2" ry="1.2" fill="#fb7185"/>
      <ellipse cx="31.5" cy="30" rx="2" ry="1.2" fill="#fb7185"/>
      <path d="M21 32 Q24 35 27 32" fill="none" stroke="#14532d" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    // 3: Yellow Explorer Princess/Prince
    `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#d97706" stroke="#fff" stroke-width="3"/>
      <circle cx="24" cy="27" r="11.5" fill="#fde68a"/>
      <polygon points="15,19 18,11 24,16 30,11 33,19" fill="#fef08a" stroke="#92400e" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="20" cy="27" r="2.2" fill="#1e293b"/>
      <circle cx="28" cy="27" r="2.2" fill="#1e293b"/>
      <path d="M21 32 Q24 35 27 32" fill="none" stroke="#92400e" stroke-width="2" stroke-linecap="round"/>
    </svg>`
  ];

  // Rich storybook stone & cobblestone corridor tile SVG
  function createTileSVG(tile, open, presets) {
    const wallBase = tile.fixed ? '#3b4a5e' : '#4a5568';
    const wallTop = tile.fixed ? '#4b5e76' : '#5b687e';
    const wallEdge = tile.fixed ? '#263242' : '#323c4a';
    const pathFill = '#f7e6c4';
    const pathShade = '#e9cfa0';

    let paths = `<rect x="28" y="28" width="44" height="44" rx="8" fill="${pathFill}" />`;
    if (open[0]) paths += `<rect x="28" y="0" width="44" height="50" fill="${pathFill}" />`;
    if (open[1]) paths += `<rect x="50" y="28" width="50" height="44" fill="${pathFill}" />`;
    if (open[2]) paths += `<rect x="28" y="50" width="44" height="50" fill="${pathFill}" />`;
    if (open[3]) paths += `<rect x="0" y="28" width="50" height="44" fill="${pathFill}" />`;

    // Cute cobblestone paving accents inside the path
    let cobbles = `<rect x="37" y="37" width="11" height="9" rx="3" fill="${pathShade}" opacity="0.65"/>
                   <rect x="52" y="50" width="12" height="9" rx="3" fill="${pathShade}" opacity="0.65"/>`;
    if (open[0]) cobbles += `<rect x="36" y="7" width="12" height="9" rx="3" fill="${pathShade}" opacity="0.7"/><rect x="52" y="16" width="11" height="8" rx="3" fill="${pathShade}" opacity="0.6"/>`;
    if (open[1]) cobbles += `<rect x="75" y="36" width="12" height="9" rx="3" fill="${pathShade}" opacity="0.7"/><rect x="82" y="52" width="10" height="9" rx="3" fill="${pathShade}" opacity="0.6"/>`;
    if (open[2]) cobbles += `<rect x="36" y="76" width="12" height="9" rx="3" fill="${pathShade}" opacity="0.7"/><rect x="52" y="84" width="11" height="8" rx="3" fill="${pathShade}" opacity="0.6"/>`;
    if (open[3]) cobbles += `<rect x="8" y="36" width="12" height="9" rx="3" fill="${pathShade}" opacity="0.7"/><rect x="14" y="52" width="10" height="9" rx="3" fill="${pathShade}" opacity="0.6"/>`;

    // Warm curb lines along open corridors
    let curbs = '';
    if (open[0]) curbs += `<line x1="28" y1="0" x2="28" y2="28" stroke="#b8935a" stroke-width="3"/><line x1="72" y1="0" x2="72" y2="28" stroke="#b8935a" stroke-width="3"/>`;
    if (open[1]) curbs += `<line x1="72" y1="28" x2="100" y2="28" stroke="#b8935a" stroke-width="3"/><line x1="72" y1="72" x2="100" y2="72" stroke="#b8935a" stroke-width="3"/>`;
    if (open[2]) curbs += `<line x1="28" y1="72" x2="28" y2="100" stroke="#b8935a" stroke-width="3"/><line x1="72" y1="72" x2="72" y2="100" stroke="#b8935a" stroke-width="3"/>`;
    if (open[3]) curbs += `<line x1="0" y1="28" x2="28" y2="28" stroke="#b8935a" stroke-width="3"/><line x1="0" y1="72" x2="28" y2="72" stroke="#b8935a" stroke-width="3"/>`;

    // Cute mossy tufts on wall corners
    const moss = `
      <circle cx="15" cy="14" r="5" fill="#4ade80" opacity="0.35"/>
      <circle cx="85" cy="86" r="5" fill="#4ade80" opacity="0.35"/>
    `;

    // Golden rivets for fixed tiles
    const rivets = tile.fixed ? `
      <circle cx="12" cy="12" r="4" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>
      <circle cx="88" cy="12" r="4" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>
      <circle cx="12" cy="88" r="4" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>
      <circle cx="88" cy="88" r="4" fill="#fbbf24" stroke="#78350f" stroke-width="1.5"/>
    ` : '';

    // Start corner castle home pad
    let startBadge = '';
    if (tile.startCorner !== null && tile.startCorner !== undefined && presets[tile.startCorner]) {
      const preset = presets[tile.startCorner];
      startBadge = `
        <circle cx="50" cy="50" r="20" fill="${preset.color}" fill-opacity="0.22" stroke="${preset.color}" stroke-width="3.5"/>
        <path d="M41 56 L41 44 L45 44 L45 48 L48 48 L48 44 L52 44 L52 48 L55 48 L55 44 L59 44 L59 56 Z" fill="${preset.color}"/>
      `;
    }

    return `
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <rect width="100" height="100" fill="${wallBase}" />
        <rect x="3" y="3" width="94" height="94" rx="5" fill="${wallTop}" stroke="${wallEdge}" stroke-width="4"/>
        ${moss}
        ${paths}
        ${cobbles}
        ${curbs}
        ${rivets}
        ${startBadge}
      </svg>
    `;
  }

  // Confetti & Magic Sparkle Canvas Overlay
  let canvas = null;
  let ctx = null;
  let particles = [];
  let rafId = null;

  function ensureCanvas() {
    if (canvas) return;
    canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90;';
    document.body.appendChild(canvas);
    ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
  }

  function tickParticles() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === 'star') {
        ctx.beginPath();
        for (let s = 0; s < 5; s++) {
          const a = (s * 4 * Math.PI) / 5 - Math.PI / 2;
          const r = p.size;
          ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      }
      ctx.restore();
    }
    if (particles.length > 0) {
      rafId = requestAnimationFrame(tickParticles);
    } else {
      rafId = null;
    }
  }

  function burstCelebration(big = false) {
    ensureCanvas();
    const colors = ['#fde047', '#fb7185', '#38bdf8', '#4ade80', '#c084fc', '#fb923c'];
    const count = big ? 130 : 52;
    const cx = window.innerWidth / 2;
    const cy = big ? window.innerHeight * 0.35 : window.innerHeight * 0.42;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (big ? 4 : 3) + Math.random() * (big ? 9 : 6);
      particles.push({
        x: cx + (Math.random() - 0.5) * (big ? 240 : 80),
        y: cy + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (big ? 5 : 3.5),
        gravity: 0.22,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        size: 6 + Math.random() * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.45 ? 'star' : 'rect',
        life: 1,
        decay: big ? 0.011 + Math.random() * 0.008 : 0.018 + Math.random() * 0.012
      });
    }
    if (!rafId) rafId = requestAnimationFrame(tickParticles);
  }

  return {
    getTreasureSVG(id) {
      return TREASURE_SVGS[id] || TREASURE_SVGS.crown;
    },
    getPawnSVG(playerId) {
      return PAWN_SVGS[playerId % PAWN_SVGS.length];
    },
    createTileSVG,
    burstCelebration
  };
})();
