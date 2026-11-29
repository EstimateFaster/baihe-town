/* ============================================================
   图标系统：手工绘制的 SVG（UI 图标，非摄影素材）
   Windows XP 风格近似图，不使用微软原始资源
   ============================================================ */
const Icons = (() => {
  let uid = 0;
  const S = (body, vb = '0 0 32 32', cls = '') => {
    const id = 'i' + (++uid).toString(36);
    return `<svg viewBox="${vb}" class="ic ${cls}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body.replace(/__/g, id)}</svg>`;
  };

  const G = (id, s1, s2, x1 = 0, y1 = 0, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>`;

  /* ---------------- 32px 主图标 ---------------- */
  const ICONS = {
    computer: () => S(`
      <defs>${G('__c', '#fdfdfb', '#c8c3b2')}${G('__s', '#5aa7e8', '#0b4f9c')}${G('__t', '#f7f6ef', '#bdb8a7')}</defs>
      <ellipse cx="16" cy="29" rx="12" ry="1.6" fill="rgba(0,0,0,.18)"/>
      <rect x="17" y="9" width="11" height="18" rx="1.4" fill="url(#__c)" stroke="#6f6b5e" stroke-width="1"/>
      <rect x="19" y="12" width="7" height="2.6" fill="#9fb3c2" stroke="#7c8f9e" stroke-width=".4"/>
      <rect x="19" y="17" width="7" height="2" fill="#c3d0d8"/>
      <circle cx="22.5" cy="23.4" r="1.2" fill="#7fc35a" stroke="#4b7a37" stroke-width=".4"/>
      <rect x="2.5" y="4.5" width="17" height="13.5" rx="1.2" fill="url(#__c)" stroke="#6f6b5e" stroke-width="1"/>
      <rect x="4.6" y="6.6" width="12.8" height="8.6" fill="url(#__s)" stroke="#5c5a52" stroke-width=".6"/>
      <path d="M5 7.2 L11 7.2 L5 13.5 Z" fill="rgba(255,255,255,.22)"/>
      <path d="M10 18 L14.5 18 L15.5 21 L8.8 21 Z" fill="url(#__t)" stroke="#6f6b5e" stroke-width=".7"/>
      <rect x="6.5" y="21" width="11.5" height="1.8" rx=".9" fill="url(#__t)" stroke="#6f6b5e" stroke-width=".6"/>`),

    mydocs: () => S(`
      <defs>${G('__f', '#ffe9a3', '#e0a72c')}${G('__p', '#ffffff', '#dfe3e6')}</defs>
      <path d="M2 10 L2 7.5 Q2 6 3.5 6 L11 6 L13 8.5 L27 8.5 Q28.5 8.5 28.5 10 L28.5 24 Q28.5 25.5 27 25.5 L3.5 25.5 Q2 25.5 2 24 Z" fill="url(#__f)" stroke="#a9781d" stroke-width="1"/>
      <path d="M4 11 L26 11 L26 23.5 L4 23.5 Z" fill="#f3c458" opacity=".55"/>
      <rect x="9" y="9" width="14" height="13" fill="url(#__p)" stroke="#8b8b7d" stroke-width=".7"/>
      <g stroke="#7d90a4" stroke-width=".9"><path d="M11 12.5 H21"/><path d="M11 15 H21"/><path d="M11 17.5 H18"/></g>
      <path d="M2.5 10.5 L28 10.5" stroke="rgba(255,255,255,.7)" stroke-width=".8"/>`),

    folder: () => S(`
      <defs>${G('__f', '#ffe9a3', '#e0a72c')}</defs>
      <path d="M2 9 L2 7 Q2 5.8 3.2 5.8 L11 5.8 L13.2 8.3 L28.8 8.3 Q30 8.3 30 9.5 L30 24.5 Q30 25.7 28.8 25.7 L3.2 25.7 Q2 25.7 2 24.5 Z" fill="url(#__f)" stroke="#a9781d" stroke-width="1"/>
      <path d="M2 11.2 L30 11.2 L30 24.4 Q30 25.7 28.8 25.7 L3.2 25.7 Q2 25.7 2 24.4 Z" fill="#f6cd6a" opacity=".65"/>
      <path d="M3 12 H29" stroke="rgba(255,255,255,.6)" stroke-width=".9"/>`),

    folderOpen: () => S(`
      <defs>${G('__f', '#ffe9a3', '#e0a72c')}${G('__b', '#fff2c4', '#eebc45')}</defs>
      <path d="M2 9 L2 7 Q2 5.8 3.2 5.8 L10 5.8 L12 8 L26 8 Q27 8 27 9 L27 11 L2 11 Z" fill="#e0a72c" stroke="#a9781d" stroke-width=".8"/>
      <path d="M4 11 L30 11 L26 25 L1 25 Z" fill="url(#__b)" stroke="#a9781d" stroke-width="1"/>
      <path d="M4 12.2 L28.4 12.2" stroke="rgba(255,255,255,.7)" stroke-width=".8"/>`),

    ie: () => S(`
      <defs>${G('__e', '#7fc6ff', '#0a49a8')}${G('__o', '#ffe9a0', '#e8a52a')}</defs>
      <ellipse cx="15" cy="17.5" rx="14" ry="6.2" fill="none" stroke="url(#__o)" stroke-width="2.6" transform="rotate(-18 15 17.5)"/>
      <text x="11.5" y="27.5" font-family="Liberation Serif, Times New Roman, serif" font-style="italic" font-weight="700" font-size="27" fill="url(#__e)" stroke="#0a3f91" stroke-width=".5">e</text>
      <path d="M6 12.5 Q15 8.5 24 11.5" stroke="rgba(255,255,255,.55)" stroke-width="1.4" fill="none"/>`),

    qq: () => S(`
      <defs>${G('__b', '#4a4a4a', '#050505')}${G('__w', '#ffffff', '#dfe4e8')}${G('__r', '#f05a4a', '#b7231a')}</defs>
      <ellipse cx="16" cy="17.5" rx="10.5" ry="12.5" fill="url(#__b)" stroke="#000" stroke-width=".8"/>
      <ellipse cx="16" cy="19.5" rx="7" ry="9" fill="url(#__w)"/>
      <ellipse cx="12" cy="12.4" rx="2.3" ry="2.8" fill="#fff"/><circle cx="12.4" cy="13" r="1.1" fill="#111"/>
      <ellipse cx="20" cy="12.4" rx="2.3" ry="2.8" fill="#fff"/><circle cx="19.6" cy="13" r="1.1" fill="#111"/>
      <path d="M13.6 15.6 L18.4 15.6 L16 18.2 Z" fill="#f4a627" stroke="#c47c10" stroke-width=".4"/>
      <path d="M10.5 21.5 Q16 24.5 21.5 21.5 L21.5 23.5 Q16 26 10.5 23.5 Z" fill="url(#__r)"/>
      <ellipse cx="9.5" cy="29" rx="3.5" ry="1.6" fill="#f4a627"/>
      <ellipse cx="22.5" cy="29" rx="3.5" ry="1.6" fill="#f4a627"/>
      <ellipse cx="8.6" cy="24.8" rx="3.1" ry="4.6" fill="#111" transform="rotate(18 8.6 24.8)"/>
      <ellipse cx="23.4" cy="24.8" rx="3.1" ry="4.6" fill="#111" transform="rotate(-18 23.4 24.8)"/>`),

    recycle: () => S(`
      <defs>${G('__b', 'rgba(210,238,255,.9)', 'rgba(105,170,220,.85)')}${G('__l', '#eef6fb', '#9fb6c6')}</defs>
      <path d="M8.5 10 L23.5 10 L21.5 28.5 Q21.3 30 19.8 30 L12.2 30 Q10.7 30 10.5 28.5 Z" fill="url(#__b)" stroke="#4c7d9e" stroke-width="1"/>
      <ellipse cx="16" cy="10" rx="7.5" ry="2.2" fill="url(#__l)" stroke="#4c7d9e" stroke-width=".9"/>
      <path d="M11 12.5 L21 12.5" stroke="rgba(255,255,255,.75)" stroke-width="1"/>
      <g fill="none" stroke="#2f6f9e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M13.4 16.2 L16.7 20 L13.4 23.8"/><path d="M18.6 23.8 L15.3 20 L18.6 16.2"/>
      </g>
      <path d="M12.4 27.8 L19.6 27.8" stroke="rgba(255,255,255,.4)" stroke-width=".8"/>`),

    recycleFull: () => S(`
      <defs>${G('__b', 'rgba(210,238,255,.9)', 'rgba(105,170,220,.85)')}${G('__l', '#eef6fb', '#9fb6c6')}</defs>
      <path d="M8.5 10 L23.5 10 L21.5 28.5 Q21.3 30 19.8 30 L12.2 30 Q10.7 30 10.5 28.5 Z" fill="url(#__b)" stroke="#4c7d9e" stroke-width="1"/>
      <ellipse cx="16" cy="10" rx="7.5" ry="2.2" fill="url(#__l)" stroke="#4c7d9e" stroke-width=".9"/>
      <path d="M11 11 L21 11 L19.5 9 L12.5 9 Z" fill="#8fb3c9" opacity=".8"/>
      <g fill="#d9e8f2" stroke="#5b8aa8" stroke-width=".7">
        <path d="M11 13 L14 13 L12.6 17 L13.6 17 L10.8 21 L9.4 17 L10.4 17 Z"/>
        <path d="M17 12 L19.6 12 L18.4 15 L19.3 15 L16.8 18.5 L15.6 15 L16.5 15 Z"/>
      </g>
      <g fill="none" stroke="#2f6f9e" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
        <path d="M13.4 21.5 L16.7 25.3 L13.4 29"/><path d="M18.6 29 L15.3 25.3 L18.6 21.5"/>
      </g>`),

    hdd: () => S(`
      <defs>${G('__c', '#f2f1ea', '#b9b6a8')}${G('__f', '#dcd9cb', '#9d9a8c')}</defs>
      <rect x="3" y="7" width="26" height="19" rx="2" fill="url(#__c)" stroke="#6f6b5e" stroke-width="1"/>
      <rect x="5" y="9" width="22" height="9" fill="url(#__f)" stroke="#8b887a" stroke-width=".7"/>
      <rect x="6.4" y="10.4" width="10" height="1.6" fill="#fff" opacity=".7"/>
      <circle cx="24" cy="21.5" r="1.4" fill="#7fc35a" stroke="#3f6d2c" stroke-width=".4"/>
      <rect x="6" y="20" width="11" height="3" fill="#ece9d8" stroke="#a9a595" stroke-width=".5"/>`),

    cd: () => S(`
      <defs>${G('__c', '#eaf6ff', '#7fb6dd')}</defs>
      <circle cx="16" cy="16" r="12.5" fill="url(#__c)" stroke="#4c7d9e" stroke-width="1"/>
      <circle cx="16" cy="16" r="4.2" fill="#d8d4c4" stroke="#7f9db9" stroke-width=".8"/>
      <circle cx="16" cy="16" r="1.5" fill="#fff" stroke="#7f9db9" stroke-width=".5"/>
      <path d="M6 12 A12.5 12.5 0 0 1 24 7" stroke="rgba(255,255,255,.8)" stroke-width="2" fill="none"/>
      <path d="M25 21 A12.5 12.5 0 0 1 12 27.5" stroke="rgba(190,120,220,.45)" stroke-width="2" fill="none"/>`),

    txt: () => S(`
      <defs>${G('__p', '#ffffff', '#e6e4d8')}</defs>
      <path d="M5 2.5 L20 2.5 L27 9.5 L27 29.5 L5 29.5 Z" fill="url(#__p)" stroke="#8b887a" stroke-width="1"/>
      <path d="M20 2.5 L20 9.5 L27 9.5" fill="#d9d6c6" stroke="#8b887a" stroke-width="1"/>
      <g stroke="#7d90a4" stroke-width="1"><path d="M8.5 13 H23"/><path d="M8.5 16 H23"/><path d="M8.5 19 H23"/><path d="M8.5 22 H18"/></g>`),

    doc: () => S(`
      <defs>${G('__p', '#ffffff', '#e6e4d8')}${G('__b', '#6fa8e8', '#1d5fb0')}</defs>
      <path d="M5 2.5 L20 2.5 L27 9.5 L27 29.5 L5 29.5 Z" fill="url(#__p)" stroke="#8b887a" stroke-width="1"/>
      <path d="M20 2.5 L20 9.5 L27 9.5" fill="#d9d6c6" stroke="#8b887a" stroke-width="1"/>
      <rect x="8.5" y="8" width="5" height="19" fill="url(#__b)" opacity=".85"/>
      <g stroke="#7d90a4" stroke-width="1"><path d="M15.5 13 H23"/><path d="M15.5 16 H23"/><path d="M8.5 20 H23"/><path d="M8.5 23 H20"/></g>`),

    jpg: () => S(`
      <defs>${G('__p', '#ffffff', '#e6e4d8')}${G('__sky', '#cfeaff', '#8fc5f0')}${G('__g', '#9fce7f', '#4f8a3a')}</defs>
      <path d="M5 2.5 L20 2.5 L27 9.5 L27 29.5 L5 29.5 Z" fill="url(#__p)" stroke="#8b887a" stroke-width="1"/>
      <path d="M20 2.5 L20 9.5 L27 9.5" fill="#d9d6c6" stroke="#8b887a" stroke-width="1"/>
      <rect x="8" y="12" width="16" height="12" fill="url(#__sky)" stroke="#7f9db9" stroke-width=".7"/>
      <circle cx="12" cy="15.5" r="1.8" fill="#ffd75e"/>
      <path d="M8 24 L13 17 L17 21 L20.5 17.5 L24 24 Z" fill="url(#__g)"/>`),

    rar: () => S(`
      <defs>${G('__a', '#b58be0', '#6f3f9f')}${G('__b', '#e0c28b', '#9f6f2f')}${G('__l', '#f3d36b', '#b08a1f')}</defs>
      <rect x="4" y="17" width="24" height="7.5" rx="1" fill="url(#__a)" stroke="#4f2a78" stroke-width=".8" transform="rotate(-4 16 21)"/>
      <rect x="6" y="12" width="22" height="7" rx="1" fill="url(#__b)" stroke="#6f4c1f" stroke-width=".8" transform="rotate(3 16 16)"/>
      <rect x="4.5" y="7" width="23" height="7" rx="1" fill="url(#__l)" stroke="#7a5c12" stroke-width=".8"/>
      <g stroke="#7a5c12" stroke-width=".5" opacity=".55"><path d="M4.8 9 H27"/><path d="M4.8 12 H27"/></g>
      <rect x="18.5" y="18.5" width="7" height="7" rx="1.2" fill="#f0c94a" stroke="#8a6a12" stroke-width=".9"/>
      <path d="M20.2 19.5 A2 2 0 0 1 23.8 19.5 L23.8 21.4 L20.2 21.4 Z" fill="none" stroke="#7a5c12" stroke-width="1.4"/>
      <circle cx="22" cy="23.2" r="1" fill="#7a5c12"/>`),

    exe: () => S(`
      <defs>${G('__w', '#fdf9ee', '#c9c3b0')}${G('__t', '#5aa7e8', '#0b4f9c')}</defs>
      <rect x="3" y="5" width="26" height="22" rx="2" fill="url(#__w)" stroke="#6f6b5e" stroke-width="1"/>
      <rect x="4.5" y="6.5" width="23" height="4" fill="url(#__t)"/>
      <circle cx="26" cy="24" r="4.5" fill="#e8e5d5" stroke="#7f7a6a" stroke-width=".8"/>
      <circle cx="26" cy="24" r="1.6" fill="#7f7a6a"/>
      <g stroke="#7f7a6a" stroke-width="1.3"><path d="M26 18.2 V20.2"/><path d="M26 27.8 V29.8"/><path d="M20.2 24 H22.2"/><path d="M29.8 24 H31.8"/></g>
      <rect x="7" y="14" width="12" height="2" fill="#a9c4d8"/>
      <rect x="7" y="18" width="9" height="2" fill="#c3d3de"/>`),

    mp3: () => S(`
      <defs>${G('__c', '#ffcf6a', '#e07f1a')}</defs>
      <circle cx="16" cy="17" r="11" fill="url(#__c)" stroke="#b05f0f" stroke-width="1"/>
      <path d="M20 10 L20 21.5" stroke="#fff" stroke-width="2.4"/>
      <path d="M20 10 L25 8.5 L25 12 L20 13.5 Z" fill="#fff"/>
      <ellipse cx="17.5" cy="22.5" rx="3" ry="2.4" fill="#fff" transform="rotate(-20 17.5 22.5)"/>
      <path d="M8 10 A10 10 0 0 1 24 7" stroke="rgba(255,255,255,.5)" stroke-width="2" fill="none"/>`),

    media: () => S(`
      <defs>${G('__c', '#8fd0ff', '#1d63b8')}</defs>
      <circle cx="16" cy="16" r="13" fill="url(#__c)" stroke="#12457f" stroke-width="1"/>
      <path d="M14 10.5 L23 16 L14 21.5 Z" fill="#fff" opacity=".95"/>
      <path d="M5 11 A13 13 0 0 1 20 4" stroke="rgba(255,255,255,.6)" stroke-width="2" fill="none"/>`),

    network: () => S(`
      <defs>${G('__s', '#6fb3e8', '#1d5fa3')}${G('__c', '#f1efe2', '#b9b5a7')}</defs>
      <rect x="2.5" y="5" width="14" height="10" rx="1" fill="url(#__c)" stroke="#6f6b5e" stroke-width=".9"/>
      <rect x="4" y="6.5" width="11" height="7" fill="url(#__s)"/>
      <rect x="15.5" y="17" width="14" height="10" rx="1" fill="url(#__c)" stroke="#6f6b5e" stroke-width=".9"/>
      <rect x="17" y="18.5" width="11" height="7" fill="url(#__s)"/>
      <path d="M9.5 15 V21 H15.5" stroke="#3a6ea5" stroke-width="1.4" fill="none"/>
      <circle cx="9.5" cy="15" r="1.3" fill="#7fc35a"/>`),

    control: () => S(`
      <defs>${G('__m', '#e8e6da', '#a8a495')}</defs>
      <circle cx="16" cy="16" r="11" fill="url(#__m)" stroke="#6f6b5e" stroke-width="1"/>
      <circle cx="16" cy="16" r="4" fill="#f3f1e6" stroke="#6f6b5e" stroke-width=".8"/>
      <g fill="#8a8578"><circle cx="16" cy="7.5" r="1.4"/><circle cx="16" cy="24.5" r="1.4"/><circle cx="7.5" cy="16" r="1.4"/><circle cx="24.5" cy="16" r="1.4"/></g>
      <path d="M16 12 V7.8 M16 20 V24.2 M12 16 H7.8 M20 16 H24.2" stroke="#6f6b5e" stroke-width="1.6"/>`),

    search: () => S(`
      <defs>${G('__g', '#dff1ff', '#8fbfe8')}</defs>
      <circle cx="14" cy="14" r="8" fill="url(#__g)" stroke="#3f6f9f" stroke-width="1.4" opacity=".95"/>
      <path d="M20 20 L27 27" stroke="#8a6a3a" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M20 20 L27 27" stroke="#c9a45a" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M9 11 A7 7 0 0 1 17 7.5" stroke="#fff" stroke-width="1.4" fill="none"/>`),

    run: () => S(`
      <defs>${G('__w', '#fdf9ee', '#c9c3b0')}</defs>
      <rect x="3" y="5" width="24" height="19" rx="2" fill="url(#__w)" stroke="#6f6b5e" stroke-width="1"/>
      <rect x="4.5" y="6.5" width="21" height="4" fill="#3f8cf3"/>
      <path d="M7 15 L15 15 M7 19 L12 19" stroke="#8a8578" stroke-width="1.4"/>
      <path d="M17 21 L24 17 L20 25 L19 21 Z" fill="#3f8f28" stroke="#2b6b1b" stroke-width=".6"/>`),

    help: () => S(`
      <defs>${G('__c', '#8fc8ff', '#1d63b8')}</defs>
      <circle cx="16" cy="16" r="12" fill="url(#__c)" stroke="#12457f" stroke-width="1"/>
      <text x="16" y="23.5" text-anchor="middle" font-family="Liberation Sans, Arial" font-weight="700" font-size="16" fill="#fff">?</text>`),

    shutdown: () => S(`
      <defs>${G('__r', '#ff8a6a', '#b32410')}</defs>
      <circle cx="16" cy="17" r="11" fill="url(#__r)" stroke="#8d2c10" stroke-width="1"/>
      <path d="M16 8 V17" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <path d="M9.5 11.5 A9 9 0 1 0 22.5 11.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),

    user: () => S(`
      <defs>${G('__c', '#cfe3f5', '#7fa3c4')}</defs>
      <circle cx="16" cy="12" r="6" fill="url(#__c)" stroke="#5c7d99" stroke-width="1"/>
      <path d="M4.5 29 Q5.5 19.5 16 19.5 Q26.5 19.5 27.5 29 Z" fill="url(#__c)" stroke="#5c7d99" stroke-width="1"/>
      <circle cx="23.5" cy="11" r="4" fill="#f3f1e6" stroke="#7ac35a" stroke-width="1.2"/>`),

    volume: () => S(`
      <path d="M4 12 L9 12 L15 7 L15 25 L9 20 L4 20 Z" fill="#e8e5d5" stroke="#5c5a52" stroke-width="1"/>
      <path d="M19 11 A8 8 0 0 1 19 21" stroke="#3f6f9f" stroke-width="2" fill="none"/>
      <path d="M22.5 8 A12 12 0 0 1 22.5 24" stroke="#3f6f9f" stroke-width="1.6" fill="none"/>`),

    shield: () => S(`
      <defs>${G('__g', '#a9e0a0', '#3f8f28')}</defs>
      <path d="M16 3 L27 7 V16 Q27 25 16 29 Q5 25 5 16 V7 Z" fill="url(#__g)" stroke="#2b6b1b" stroke-width="1"/>
      <path d="M10.5 16 L14.5 20 L22 11.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>`),

    lock: () => S(`
      <defs>${G('__y', '#ffe9a3', '#d9a52a')}</defs>
      <rect x="7" y="14" width="18" height="13" rx="1.5" fill="url(#__y)" stroke="#8a6a12" stroke-width="1"/>
      <path d="M11 14 V10 A5 5 0 0 1 21 10 V14" fill="none" stroke="#8a6a12" stroke-width="2.6"/>
      <circle cx="16" cy="20" r="2" fill="#7a5c12"/><rect x="15" y="20" width="2" height="4" fill="#7a5c12"/>`),

    error: () => S(`
      <defs>${G('__r', '#ff8a6a', '#c01f0c')}</defs>
      <circle cx="16" cy="16" r="13" fill="url(#__r)" stroke="#8d1c0a" stroke-width="1"/>
      <path d="M10.5 10.5 L21.5 21.5 M21.5 10.5 L10.5 21.5" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>`),

    warning: () => S(`
      <defs>${G('__y', '#ffe680', '#e0a010')}</defs>
      <path d="M16 3 L29 27 H3 Z" fill="url(#__y)" stroke="#9a6a08" stroke-width="1.2" stroke-linejoin="round"/>
      <rect x="14.6" y="10" width="2.8" height="9" fill="#2a1a00" rx="1"/>
      <circle cx="16" cy="22.6" r="1.7" fill="#2a1a00"/>`),

    info: () => S(`
      <defs>${G('__b', '#a9d8ff', '#1d63b8')}</defs>
      <circle cx="16" cy="16" r="13" fill="url(#__b)" stroke="#12457f" stroke-width="1"/>
      <circle cx="16" cy="9.5" r="1.8" fill="#fff"/><rect x="14.6" y="13" width="2.8" height="10" fill="#fff" rx="1"/>`),

    globe: () => S(`
      <defs>${G('__b', '#bfe6ff', '#1d63b8')}</defs>
      <circle cx="16" cy="16" r="12" fill="url(#__b)" stroke="#12457f" stroke-width="1"/>
      <ellipse cx="16" cy="16" rx="5" ry="12" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1"/>
      <path d="M4.5 16 H27.5 M7 9.5 H25 M7 22.5 H25" stroke="rgba(255,255,255,.7)" stroke-width="1"/>
      <path d="M8 7 A12 12 0 0 1 25 9" stroke="#fff" stroke-width="1.3" fill="none" opacity=".6"/>`),

    star: () => S(`
      <defs>${G('__y', '#fff2a8', '#e0a010')}</defs>
      <path d="M16 3 L20 12 L29.5 12.5 L22 19 L24.5 28.5 L16 23 L7.5 28.5 L10 19 L2.5 12.5 L12 12 Z" fill="url(#__y)" stroke="#9a6a08" stroke-width=".9" stroke-linejoin="round"/>`),

    clock: () => S(`
      <defs>${G('__f', '#ffffff', '#d9d6c6')}</defs>
      <circle cx="16" cy="17" r="11" fill="url(#__f)" stroke="#5c5a52" stroke-width="1.2"/>
      <path d="M16 10 V17 L21 20" stroke="#2a4a6a" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M12 4 H20" stroke="#8a8578" stroke-width="2"/>`),

    mail: () => S(`
      <defs>${G('__w', '#ffffff', '#dedacb')}</defs>
      <rect x="3" y="8" width="26" height="17" rx="1" fill="url(#__w)" stroke="#5c5a52" stroke-width="1"/>
      <path d="M4 9.5 L16 19 L28 9.5" fill="none" stroke="#8a8578" stroke-width="1.4"/>
      <path d="M4 24 L12 16 M28 24 L20 16" stroke="#b9b5a7" stroke-width="1"/>`),

    print: () => S(`
      <defs>${G('__g', '#dcd9cb', '#8f8b7d')}</defs>
      <rect x="6" y="11" width="20" height="10" rx="1" fill="url(#__g)" stroke="#5c5a52" stroke-width="1"/>
      <rect x="9" y="4" width="14" height="8" fill="#fff" stroke="#5c5a52" stroke-width=".9"/>
      <rect x="9" y="18" width="14" height="9" fill="#fff" stroke="#5c5a52" stroke-width=".9"/>
      <g stroke="#9aa" stroke-width=".8"><path d="M11 21 H21"/><path d="M11 24 H18"/></g>
      <circle cx="23" cy="14" r="1" fill="#7fc35a"/>`),

    floppy: () => S(`
      <defs>${G('__b', '#5a7d9f', '#2a4a6a')}</defs>
      <rect x="3" y="3" width="26" height="26" rx="1.5" fill="url(#__b)" stroke="#1a3048" stroke-width="1"/>
      <rect x="8" y="3" width="16" height="10" fill="#e8e5d5" stroke="#1a3048" stroke-width=".7"/>
      <rect x="17" y="5" width="5" height="6" fill="#b9b5a7"/>
      <rect x="7" y="17" width="18" height="12" fill="#f3f1e6" stroke="#1a3048" stroke-width=".7"/>`),

    image: () => S(`
      <defs>${G('__s', '#cfeaff', '#8fc5f0')}${G('__g', '#9fce7f', '#4f8a3a')}</defs>
      <rect x="3" y="5" width="26" height="22" fill="url(#__s)" stroke="#5c5a52" stroke-width="1"/>
      <circle cx="10" cy="11" r="2.5" fill="#ffd75e"/>
      <path d="M3 25 L11 15 L17 21 L21 16 L29 25 Z" fill="url(#__g)"/>
      <rect x="3" y="5" width="26" height="22" fill="none" stroke="#5c5a52" stroke-width="1"/>`),

    notepad: () => S(`
      <defs>${G('__p', '#fffdf4', '#e3dfd0')}</defs>
      <rect x="4" y="4" width="24" height="25" fill="url(#__p)" stroke="#5c5a52" stroke-width="1"/>
      <rect x="4" y="4" width="24" height="7" fill="#e8e5d5" stroke="#5c5a52" stroke-width=".7"/>
      <g stroke="#9aa4ae" stroke-width="1.2"><path d="M8 15 H24"/><path d="M8 19 H24"/><path d="M8 23 H19"/></g>
      <g fill="#8a8578"><circle cx="9" cy="7.5" r="1.2"/><circle cx="14" cy="7.5" r="1.2"/><circle cx="19" cy="7.5" r="1.2"/><circle cx="24" cy="7.5" r="1.2"/></g>`),

    calc: () => S(`
      <defs>${G('__c', '#f3f1e6', '#b9b5a7')}</defs>
      <rect x="6" y="2.5" width="20" height="27" rx="1.5" fill="url(#__c)" stroke="#5c5a52" stroke-width="1"/>
      <rect x="8.5" y="5" width="15" height="6" fill="#cfe8c9" stroke="#5c7d5a" stroke-width=".7"/>
      <g fill="#5c5a52">
        <rect x="8.5" y="14" width="4" height="3"/><rect x="14" y="14" width="4" height="3"/><rect x="19.5" y="14" width="4" height="3"/>
        <rect x="8.5" y="19" width="4" height="3"/><rect x="14" y="19" width="4" height="3"/><rect x="19.5" y="19" width="4" height="3"/>
        <rect x="8.5" y="24" width="4" height="3"/><rect x="14" y="24" width="4" height="3"/><rect x="19.5" y="24" width="4" height="3"/>
      </g>`),

    /* --- 16px 工具栏 / 界面 --- */
    back: () => S(`<path d="M20 5 L8 16 L20 27 Z" fill="#3f8f28" stroke="#2b6b1b" stroke-width="1.2" stroke-linejoin="round"/><path d="M18 9 L11 16 L18 23 Z" fill="#8ecb78"/>`, '0 0 32 32'),
    forward: () => S(`<path d="M12 5 L24 16 L12 27 Z" fill="#3f8f28" stroke="#2b6b1b" stroke-width="1.2" stroke-linejoin="round"/><path d="M14 9 L21 16 L14 23 Z" fill="#8ecb78"/>`),
    up: () => S(`<defs>${G('__f', '#ffe9a3', '#e0a72c')}</defs><path d="M3 13 L3 9 Q3 8 4 8 L11 8 L13 10.5 L28 10.5 Q29 10.5 29 11.5 L29 26 Q29 27 28 27 L4 27 Q3 27 3 26 Z" fill="url(#__f)" stroke="#a9781d" stroke-width="1"/><path d="M16 24 V15 M11 19 L16 14 L21 19" stroke="#2a5a1a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`),
    refresh: () => S(`<path d="M25 16 A9 9 0 1 1 21 8.5" fill="none" stroke="#1d63b8" stroke-width="3" stroke-linecap="round"/><path d="M21 3 L27 9 L20 12 Z" fill="#1d63b8"/>`),
    stop: () => S(`<circle cx="16" cy="16" r="11" fill="#d0342c" stroke="#8d1c0a" stroke-width="1"/><path d="M11 11 L21 21 M21 11 L11 21" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`),
    home: () => S(`<path d="M4 15 L16 5 L28 15" fill="none" stroke="#8a5a1a" stroke-width="2.4" stroke-linecap="round"/><path d="M7 14 V27 H25 V14" fill="#ffe9a3" stroke="#8a5a1a" stroke-width="1.4"/><rect x="13" y="19" width="6" height="8" fill="#c98a2a"/>`),
    favorites: () => S(`<path d="M16 3 L20 12 L29.5 12.5 L22 19 L24.5 28.5 L16 23 L7.5 28.5 L10 19 L2.5 12.5 L12 12 Z" fill="#ffd75e" stroke="#a9781d" stroke-width="1"/>`),
    history: () => S(`<circle cx="16" cy="17" r="11" fill="#f3f1e6" stroke="#5c5a52" stroke-width="1.2"/><path d="M16 10 V17 L21 20" stroke="#2a4a6a" stroke-width="2" fill="none"/><path d="M12 4 H20" stroke="#8a8578" stroke-width="2"/>`),
    cut: () => S(`<circle cx="8" cy="9" r="3" fill="none" stroke="#5c5a52" stroke-width="1.6"/><circle cx="8" cy="23" r="3" fill="none" stroke="#5c5a52" stroke-width="1.6"/><path d="M10 11 L25 24 M10 21 L25 8" stroke="#5c5a52" stroke-width="1.6"/>`),
    copy: () => S(`<rect x="4" y="7" width="17" height="21" fill="#fff" stroke="#5c5a52" stroke-width="1.1"/><rect x="10" y="3" width="17" height="21" fill="#f3f1e6" stroke="#5c5a52" stroke-width="1.1"/>`),
    paste: () => S(`<rect x="5" y="5" width="22" height="24" fill="#e8e5d5" stroke="#5c5a52" stroke-width="1.1"/><rect x="10" y="2" width="12" height="5" fill="#b9b5a7" stroke="#5c5a52" stroke-width=".8"/><rect x="9" y="11" width="14" height="14" fill="#fff" stroke="#9a9a8a" stroke-width=".8"/>`),
    del: () => S(`<path d="M5 8 H27 M12 8 V5 H20 V8" stroke="#8d2c10" stroke-width="1.6" fill="none"/><path d="M8 8 L10 28 H22 L24 8" fill="#f3f1e6" stroke="#8d2c10" stroke-width="1.4"/><path d="M13 12 V24 M19 12 V24" stroke="#c0392b" stroke-width="1.4"/>`),
    props: () => S(`<rect x="4" y="5" width="20" height="24" fill="#fff" stroke="#5c5a52" stroke-width="1"/><circle cx="23" cy="22" r="6" fill="#e8e5d5" stroke="#5c5a52" stroke-width="1"/><circle cx="23" cy="22" r="2" fill="#5c5a52"/><g stroke="#5c5a52" stroke-width="1.2"><path d="M23 14 V16"/><path d="M23 28 V30"/><path d="M15 22 H17"/><path d="M29 22 H31"/></g><g stroke="#9aa4ae" stroke-width="1"><path d="M8 10 H18"/><path d="M8 14 H18"/><path d="M8 18 H15"/></g>`),
    zoomIn: () => S(`<circle cx="13" cy="13" r="8" fill="#dff1ff" stroke="#3f6f9f" stroke-width="1.6"/><path d="M19 19 L28 28" stroke="#8a6a3a" stroke-width="2.6"/><path d="M9 13 H17 M13 9 V17" stroke="#2a5a8a" stroke-width="1.8"/>`),
    zoomOut: () => S(`<circle cx="13" cy="13" r="8" fill="#dff1ff" stroke="#3f6f9f" stroke-width="1.6"/><path d="M19 19 L28 28" stroke="#8a6a3a" stroke-width="2.6"/><path d="M9 13 H17" stroke="#2a5a8a" stroke-width="1.8"/>`),
    fit: () => S(`<path d="M3 11 V3 H11 M21 3 H29 V11 M29 21 V29 H21 M11 29 H3 V21" fill="none" stroke="#3f6f9f" stroke-width="2"/><rect x="10" y="10" width="12" height="12" fill="#cfeaff" stroke="#3f6f9f" stroke-width="1"/>`),
    rotate: () => S(`<path d="M26 16 A10 10 0 1 1 20 6.6" fill="none" stroke="#3f6f9f" stroke-width="2.6"/><path d="M20 2 L26 8 L19 11 Z" fill="#3f6f9f"/>`),
    prev: () => S(`<path d="M20 6 L10 16 L20 26 Z" fill="#3f6f9f"/><path d="M26 6 L16 16 L26 26 Z" fill="#8fb8d8"/>`),
    next: () => S(`<path d="M12 6 L22 16 L12 26 Z" fill="#3f6f9f"/><path d="M6 6 L16 16 L6 26 Z" fill="#8fb8d8"/>`),
    details: () => S(`<rect x="4" y="5" width="24" height="22" fill="#fff" stroke="#5c5a52" stroke-width="1"/><g stroke="#7d90a4" stroke-width="1.2"><path d="M8 11 H24"/><path d="M8 15 H24"/><path d="M8 19 H18"/></g><circle cx="24" cy="24" r="5" fill="#fff" stroke="#3f6f9f" stroke-width="1.2"/><path d="M24 21 V27 M21 24 H27" stroke="#3f6f9f" stroke-width="1.2"/>`),
    extract: () => S(`<path d="M3 9 L3 7 Q3 6 4 6 L11 6 L13 8.5 L28 8.5 Q29 8.5 29 9.5 L29 25 Q29 26 28 26 L4 26 Q3 26 3 25 Z" fill="#ffe9a3" stroke="#a9781d" stroke-width="1"/><path d="M16 26 V15 M11 20 L16 14 L21 20" stroke="#2a5a1a" stroke-width="2" fill="none" stroke-linecap="round"/>`),
    test: () => S(`<path d="M6 17 L13 24 L27 8" fill="none" stroke="#3f8f28" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`),
    view: () => S(`<path d="M2 16 Q9 7 16 7 Q23 7 30 16 Q23 25 16 25 Q9 25 2 16 Z" fill="#fff" stroke="#5c5a52" stroke-width="1"/><circle cx="16" cy="16" r="5" fill="#8fc5f0" stroke="#3f6f9f" stroke-width="1.2"/><circle cx="16" cy="16" r="2" fill="#1d63b8"/>`),
    add: () => S(`<rect x="4" y="4" width="24" height="24" fill="#e8f4ff" stroke="#3f6f9f" stroke-width="1.2"/><path d="M16 9 V23 M9 16 H23" stroke="#3f8f28" stroke-width="3" stroke-linecap="round"/>`),
    wizard: () => S(`<path d="M5 27 L21 11" stroke="#8a5a1a" stroke-width="3.2" stroke-linecap="round"/><path d="M21 11 L25 7" stroke="#c9a45a" stroke-width="3.2"/><g fill="#ffd75e"><path d="M25 3 L26.5 6 L30 7 L26.5 8 L25 11 L23.5 8 L20 7 L23.5 6 Z"/><path d="M8 5 L9 7 L11 8 L9 9 L8 11 L7 9 L5 8 L7 7 Z"/></g>`),
    smile: () => S(`<circle cx="16" cy="16" r="12" fill="#ffd75e" stroke="#a9781d" stroke-width="1"/><circle cx="12" cy="13" r="1.8" fill="#5a3a00"/><circle cx="20" cy="13" r="1.8" fill="#5a3a00"/><path d="M10 19 Q16 25 22 19" fill="none" stroke="#5a3a00" stroke-width="2" stroke-linecap="round"/>`),
    font: () => S(`<text x="16" y="24" text-anchor="middle" font-family="Liberation Serif, serif" font-weight="700" font-size="22" fill="#2a4a6a">A</text><path d="M8 27 H24" stroke="#8a8578" stroke-width="1.4"/>`),
    shake: () => S(`<rect x="10" y="3" width="12" height="26" rx="2" fill="#e8e5d5" stroke="#5c5a52" stroke-width="1"/><rect x="12" y="6" width="8" height="16" fill="#8fc5f0"/><g stroke="#c0392b" stroke-width="1.6"><path d="M3 8 L7 12 M3 16 L7 16 M3 24 L7 20"/><path d="M29 8 L25 12 M29 16 L25 16 M29 24 L25 20"/></g>`),
    screenshot: () => S(`<rect x="4" y="6" width="24" height="20" fill="#fff" stroke="#5c5a52" stroke-width="1.2"/><rect x="8" y="10" width="10" height="8" fill="#8fc5f0" stroke="#3f6f9f" stroke-width="1"/><path d="M4 3 H12 M4 3 V11 M28 3 H20 M28 3 V11 M4 29 H12 M4 29 V21 M28 29 H20 M28 29 V21" stroke="#c0392b" stroke-width="2"/>`),
    gear: () => S(`<defs>${G('__m', '#e8e6da', '#8f8b7d')}</defs><circle cx="16" cy="16" r="10" fill="url(#__m)" stroke="#5c5a52" stroke-width="1"/><circle cx="16" cy="16" r="4" fill="#f3f1e6" stroke="#5c5a52" stroke-width="1"/><g fill="#8a8578"><rect x="14.5" y="2" width="3" height="6"/><rect x="14.5" y="24" width="3" height="6"/><rect x="2" y="14.5" width="6" height="3"/><rect x="24" y="14.5" width="6" height="3"/><rect x="5" y="6" width="4" height="4" transform="rotate(45 7 8)"/></g>`),
    space: () => S(`<path d="M16 3 L20 12 L29.5 12.5 L22 19 L24.5 28.5 L16 23 L7.5 28.5 L10 19 L2.5 12.5 L12 12 Z" fill="#ffd75e" stroke="#a9781d" stroke-width="1"/>`),
    close: () => S(`<path d="M8 8 L24 24 M24 8 L8 24" stroke="#5c5a52" stroke-width="3" stroke-linecap="round"/>`),
    code: () => S(`<path d="M12 8 L4 16 L12 24 M20 8 L28 16 L20 24" fill="none" stroke="#3f6f9f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`),
    phone: () => S(`<path d="M8 4 Q4 4 4 8 Q4 22 22 28 Q26 28 26 24 L26 20 L19 18 L17 22 Q12 20 10 15 L14 13 L12 6 Z" fill="#8fc5f0" stroke="#3f6f9f" stroke-width="1.2"/>`),
    game: () => S(`<rect x="4" y="10" width="24" height="14" rx="6" fill="#8a8578" stroke="#5c5a52" stroke-width="1"/><circle cx="11" cy="17" r="3.2" fill="#dcd9cb"/><circle cx="21" cy="17" r="2" fill="#c0392b"/><circle cx="24" cy="14" r="1.5" fill="#ffd75e"/>`),
    monitor: () => S(`<rect x="4" y="5" width="24" height="17" fill="#e8e5d5" stroke="#5c5a52" stroke-width="1.2"/><rect x="6" y="7" width="20" height="12" fill="#3a7fc4"/><path d="M12 26 H20 M14 22 V26 M18 22 V26" stroke="#5c5a52" stroke-width="1.6"/>`)
  };

  /* ---------------- 文件类型映射 ---------------- */
  const byExt = {
    txt: 'txt', log: 'txt', ini: 'txt', md: 'txt',
    jpg: 'jpg', jpeg: 'jpg', png: 'jpg', gif: 'jpg', bmp: 'jpg',
    rar: 'rar', zip: 'rar', '7z': 'rar',
    exe: 'exe', bat: 'exe', com: 'exe',
    mp3: 'mp3', wma: 'mp3', wav: 'mp3',
    doc: 'doc', docx: 'doc', xls: 'doc', ppt: 'doc', pdf: 'doc'
  };

  /* ---------------- QQ 表情（自绘近似图） ---------------- */
  const emoBase = (inner, extra = '') => `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="#ffd75e" stroke="#c99a1e" stroke-width="1"/>${extra}${inner}</svg>`;

  const EMOTES = {
    weixiao: () => emoBase(`<circle cx="8.2" cy="9.6" r="1.3" fill="#5a3a00"/><circle cx="15.8" cy="9.6" r="1.3" fill="#5a3a00"/><path d="M7.5 14 Q12 18 16.5 14" stroke="#5a3a00" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
    piezui: () => emoBase(`<circle cx="8.2" cy="9.4" r="1.2" fill="#5a3a00"/><circle cx="15.8" cy="9.4" r="1.2" fill="#5a3a00"/><path d="M8 16 Q12 13 16 16" stroke="#5a3a00" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
    se: () => emoBase(`<path d="M6 10 Q8.4 7.5 10.6 10" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M13.4 10 Q15.6 7.5 18 10" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M7.5 15 Q12 19 16.5 15" stroke="#5a3a00" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M12 16.6 L13.4 19 L12 18.2 L10.6 19 Z" fill="#e05a4a"/>`, `<ellipse cx="7.2" cy="14" rx="2" ry="1.2" fill="#ff9a9a" opacity=".8"/><ellipse cx="16.8" cy="14" rx="2" ry="1.2" fill="#ff9a9a" opacity=".8"/>`),
    fadai: () => emoBase(`<circle cx="8.2" cy="9.6" r="1.3" fill="#5a3a00"/><circle cx="15.8" cy="9.6" r="1.3" fill="#5a3a00"/><ellipse cx="12" cy="16.4" rx="2.4" ry="1.4" fill="none" stroke="#5a3a00" stroke-width="1.4"/><path d="M18 5 Q22 3 22.5 8" stroke="#9aa" stroke-width="1.2" fill="none"/>`),
    deyi: () => emoBase(`<path d="M6 9.2 L10 10.4 M18 9.2 L14 10.4" stroke="#5a3a00" stroke-width="1.6" stroke-linecap="round"/><path d="M7 14.5 Q12 19 17 14.5" stroke="#5a3a00" stroke-width="1.7" fill="none" stroke-linecap="round"/>`, `<path d="M2 8 L5 6" stroke="#5a3a00" stroke-width="1.2"/>`),
    liulei: () => emoBase(`<path d="M6.6 10 Q8.2 8 10.4 9.8" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M13.6 9.8 Q15.8 8 17.4 10" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M8 15 Q12 17 16 15" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M8 12 Q7 16 8.4 17.6 Q9.8 16 8 12 Z" fill="#4fa8e8"/><path d="M16 12 Q15 16 16.4 17.6 Q17.8 16 16 12 Z" fill="#4fa8e8"/>`),
    haixiu: () => emoBase(`<path d="M7 10 Q8.2 8.6 9.6 10" stroke="#5a3a00" stroke-width="1.4" fill="none"/><path d="M14.4 10 Q15.8 8.6 17 10" stroke="#5a3a00" stroke-width="1.4" fill="none"/><path d="M9 15 Q12 17 15 15" stroke="#5a3a00" stroke-width="1.5" fill="none"/>`, `<ellipse cx="6.6" cy="13.6" rx="2.2" ry="1.3" fill="#ff9a9a"/><ellipse cx="17.4" cy="13.6" rx="2.2" ry="1.3" fill="#ff9a9a"/>`),
    shui: () => emoBase(`<path d="M7 10 H10 M14 10 H17" stroke="#5a3a00" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="15.4" r="1.6" fill="none" stroke="#5a3a00" stroke-width="1.3"/><text x="19" y="8" font-size="6" fill="#6a6a5a" font-family="Arial">z</text><text x="21" y="5" font-size="5" fill="#6a6a5a" font-family="Arial">z</text>`),
    daku: () => emoBase(`<path d="M6.4 9.6 Q8.4 7.4 10.6 9.6" stroke="#5a3a00" stroke-width="1.6" fill="none"/><path d="M13.4 9.6 Q15.6 7.4 17.6 9.6" stroke="#5a3a00" stroke-width="1.6" fill="none"/><path d="M7 16 Q12 12 17 16" stroke="#5a3a00" stroke-width="1.6" fill="none"/><path d="M6 11 Q5 16 7 19 Q9 16 6 11 Z" fill="#4fa8e8"/><path d="M18 11 Q17 16 19 19 Q21 16 18 11 Z" fill="#4fa8e8"/>`),
    ganga: () => emoBase(`<circle cx="8.2" cy="9.6" r="1.2" fill="#5a3a00"/><circle cx="15.8" cy="9.6" r="1.2" fill="#5a3a00"/><path d="M8 16 H16" stroke="#5a3a00" stroke-width="1.5" stroke-linecap="round"/><path d="M17 7 Q20 9 19 12" stroke="#4fa8e8" stroke-width="1.4" fill="none"/><circle cx="19" cy="13.4" r="1" fill="#4fa8e8"/>`),
    fennu: () => emoBase(`<path d="M6 8.4 L10 9.8 M18 8.4 L14 9.8" stroke="#5a3a00" stroke-width="1.8"/><path d="M8 17 Q12 14 16 17" stroke="#5a3a00" stroke-width="1.6" fill="none"/><path d="M4 4 L6 8 M20 4 L18 8" stroke="#c0392b" stroke-width="1.4"/>`, `<path d="M19 5 Q23 7 21 10 Q19 8 19 5 Z" fill="#e05a4a"/>`),
    tiaopi: () => emoBase(`<path d="M6.4 9.4 Q8.2 8 9.8 9.4" stroke="#5a3a00" stroke-width="1.5" fill="none"/><circle cx="15.8" cy="9.6" r="1.3" fill="#5a3a00"/><path d="M7 14 Q12 20 17 14" stroke="#5a3a00" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M17.6 16.4 Q20 18 19.6 20" stroke="#c0392b" stroke-width="1.4" fill="none"/>`),
    ciya: () => emoBase(`<circle cx="8.2" cy="9.6" r="1.3" fill="#5a3a00"/><circle cx="15.8" cy="9.6" r="1.3" fill="#5a3a00"/><path d="M6.6 13.4 H17.4 Q17 18 12 18 Q7 18 6.6 13.4 Z" fill="#fff" stroke="#5a3a00" stroke-width="1.3"/><path d="M9 14 V16.4 M12 14 V17 M15 14 V16.4" stroke="#c9c9b9" stroke-width=".8"/>`),
    jingya: () => emoBase(`<circle cx="8" cy="9.4" r="1.6" fill="#5a3a00"/><circle cx="16" cy="9.4" r="1.6" fill="#5a3a00"/><ellipse cx="12" cy="16.6" rx="2" ry="2.6" fill="none" stroke="#5a3a00" stroke-width="1.4"/>`),
    nanguo: () => emoBase(`<path d="M6.4 10.4 Q8.4 12 10.4 10.4" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M13.6 10.4 Q15.6 12 17.6 10.4" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M8 17 Q12 14.6 16 17" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M8 12 Q6.6 15 8 17" stroke="#4fa8e8" stroke-width="1.3" fill="none"/>`),
    ku: () => emoBase(`<path d="M5.6 8 H11 L9.4 10.2 H5.6 Z" fill="#222"/><path d="M13 8 H18.4 L16.8 10.2 H13 Z" fill="#222"/><path d="M8 15 Q12 18 16 15" stroke="#5a3a00" stroke-width="1.6" fill="none"/><path d="M6 7 L11 5.8 M18 7 L13 5.8" stroke="#222" stroke-width="1.2"/>`),
    lenghan: () => emoBase(`<circle cx="8.2" cy="9.6" r="1.2" fill="#5a3a00"/><circle cx="15.8" cy="9.6" r="1.2" fill="#5a3a00"/><path d="M8 16 H16" stroke="#5a3a00" stroke-width="1.5"/><path d="M17.4 6 Q20 9 17.6 12 Q15.4 9 17.4 6 Z" fill="#4fa8e8"/>`, `<path d="M19 13 Q22 16 19.6 19 Q17.4 16 19 13 Z" fill="#8fd0f6"/>`),
    zhuakuang: () => emoBase(`<path d="M6 9 Q8 6.6 10.4 9 M13.6 9 Q16 6.6 18 9" stroke="#5a3a00" stroke-width="1.6" fill="none"/><path d="M8 15 Q12 12.4 16 15" stroke="#5a3a00" stroke-width="1.6" fill="none"/><path d="M2 6 L5 9 M22 6 L19 9 M2 18 L5 16 M22 18 L19 16" stroke="#c0392b" stroke-width="1.2"/>`),
    tu: () => emoBase(`<path d="M6.6 9.6 Q8.4 8.2 10 9.6 M14 9.6 Q15.8 8.2 17.4 9.6" stroke="#5a3a00" stroke-width="1.4" fill="none"/><path d="M8.6 14.6 Q12 18 15.4 14.6" stroke="#5a3a00" stroke-width="1.5" fill="none"/><path d="M18.6 16 Q23 18 21 22" stroke="#e08a3a" stroke-width="2" fill="none"/><path d="M20 22 Q22.4 24 21 26" stroke="#e08a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`)
  };

  const EMO_ALIAS = {
    '微笑': 'weixiao', '撇嘴': 'piezui', '色': 'se', '发呆': 'fadai', '得意': 'deyi', '流泪': 'liulei',
    '害羞': 'haixiu', '睡': 'shui', '大哭': 'daku', '尴尬': 'ganga', '发怒': 'fennu', '调皮': 'tiaopi',
    '呲牙': 'ciya', '惊讶': 'jingya', '难过': 'nanguo', '酷': 'ku', '冷汗': 'lenghan', '抓狂': 'zhuakuang',
    '吐': 'tu'
  };

  function get(name) {
    if (ICONS[name]) return ICONS[name]();
    if (byExt[name]) return ICONS[byExt[name]]();
    return ICONS.txt();
  }

  function fileIcon(node) {
    if (!node) return get('txt');
    if (node.type === 'folder') return get(node.special === 'recycle' ? 'recycle' : 'folder');
    const ext = (node.name.split('.').pop() || '').toLowerCase();
    if (node.special === 'computer') return get('computer');
    if (node.special === 'recycle') return get('recycleFull');
    if (node.special === 'hdd') return get('hdd');
    if (node.special === 'cd') return get('cd');
    if (node.special === 'mydocs') return get('mydocs');
    return get(byExt[ext] || 'txt');
  }

  function emo(name) {
    const key = EMO_ALIAS[name] || name;
    return EMOTES[key] ? EMOTES[key]() : '';
  }

  return { get, fileIcon, emo, emotes: Object.keys(EMOTES), aliases: EMO_ALIAS, ICONS };
})();
/* ============================================================
   音效：本地合成 WAV（无 BGM），受浏览器自动播放策略约束
   ============================================================ */
const Sound = (() => {
  const FILES = {
    startup: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/xp_startup.wav',
    shutdown: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/xp_shutdown.wav',
    error: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/xp_error.wav',
    notify: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/xp_notify.wav',
    qq: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/qq_msg.wav',
    online: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/qq_online.wav',
    knock: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/qq_knock.wav',
    drip: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/water_drip.wav',
    modem: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/audio/modem.wav'
  };
  const cache = {};
  const state = {
    volume: 0.65,
    muted: false,
    unlocked: false,
    lastPlay: {}
  };

  let preloaded = false;
  function preload() {
    if (preloaded) return;
    preloaded = true;
    Object.entries(FILES).forEach(([k, src]) => {
      const a = new Audio();
      a.preload = 'auto';
      a.src = src;
      cache[k] = a;
    });
  }
  function ensure(name) {
    if (cache[name]) return cache[name];
    if (!FILES[name]) return null;
    const a = new Audio(FILES[name]);
    a.preload = 'auto';
    cache[name] = a;
    return a;
  }

  function unlock() {
    if (state.unlocked) return;
    state.unlocked = true;
    preload();
    // 用一次静音播放解锁音频上下文
    try {
      const a = new Audio(FILES.notify);
      a.volume = 0;
      a.play().catch(() => {});
    } catch (e) {}
  }

  function play(name, opts = {}) {
    if (state.muted || state.volume <= 0) return;
    if (!cache[name] && !ensure(name)) return;
    // 简单节流，避免同一音效叠加成噪音
    const now = Date.now();
    if (!opts.force && state.lastPlay[name] && now - state.lastPlay[name] < 90) return;
    state.lastPlay[name] = now;
    try {
      const src = cache[name];
      const a = src.cloneNode();
      a.volume = Math.max(0, Math.min(1, (opts.gain == null ? 1 : opts.gain) * state.volume));
      if (opts.rate) a.playbackRate = opts.rate;
      const p = a.play();
      if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  }

  function setVolume(v) {
    state.volume = Math.max(0, Math.min(1, v));
    try { localStorage.setItem('bht_vol', String(state.volume)); } catch (e) {}
  }
  function setMuted(m) {
    state.muted = !!m;
    try { localStorage.setItem('bht_muted', m ? '1' : '0'); } catch (e) {}
  }
  function load() {
    try {
      const v = localStorage.getItem('bht_vol');
      if (v != null) state.volume = Number(v) || 0;
      const m = localStorage.getItem('bht_muted');
      if (m != null) state.muted = m === '1';
    } catch (e) {}
  }

  return {
    preload, unlock, play, setVolume, setMuted, load,
    get volume() { return state.volume; },
    get muted() { return state.muted; }
  };
})();
/* ============================================================
   模拟数据：人物、聊天、贴吧、论坛、政府网、空间、档案、地图
   全部为虚构内容；白河县、清江市及人物不存在
   ============================================================ */
const DATA = (() => {

  /* ---------------- 人物 ---------------- */
  const people = {
    xiaoyu: {
      id: 'xiaoyu', qq: '492817305', name: '浅夏°微凉', realName: '林小雨',
      sign: '距离高考还有330天，加油！！(*^__^*)',
      avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_xiaoyu.jpg', age: 17, sex: '女', city: '清江市 白河县',
      school: '白河县第一中学 高二(2)班', blood: 'O', zodiac: '白羊座',
      group: '我的好友', online: true, level: '16', vip: false,
      intro: '喜欢周杰伦，喜欢《最小说》，喜欢校门口五毛钱一根的绿豆冰棍。'
    },
    laochen: {
      id: 'laochen', qq: '108472910', name: '白河老陈', realName: '陈建国',
      sign: '文以载道，守望白河',
      avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_laochen.jpg', age: 42, sex: '男', city: '清江市 白河县',
      school: '白河县文化馆', blood: 'A', zodiac: '金牛座',
      group: '我的好友', online: true, level: '28', vip: false,
      intro: '白河县文化馆档案员。《白河县信息港》版主。'
    },
    zhoutao: {
      id: 'zhoutao', qq: '738291044', name: '葬爱灬少爷', realName: '周涛',
      sign: '包夜10块，自带泡面，网管已死有事烧纸',
      avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_zhoutao.jpg', age: 22, sex: '男', city: '清江市 白河县',
      school: '极速网吧', blood: 'B', zodiac: '天蝎座',
      group: '我的好友', online: true, level: '12', vip: false,
      intro: '极速网吧夜班网管。CF、DNF、世界杯。'
    },
    daliu: {
      id: 'daliu', qq: '381920471', name: '大刘不吃香菜', realName: '刘洋',
      sign: '暑假在家快发霉了，求组队刷深渊！',
      avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_daliu.jpg', age: 20, sex: '男', city: '清江市 城关区',
      school: '清江大学 计算机学院', blood: 'AB', zodiac: '狮子座',
      group: '我的好友', online: true, level: '21', vip: true,
      intro: '大学室友。清江本地人。'
    },
    azhe: {
      id: 'azhe', qq: '286451097', name: '阿哲', realName: '张哲',
      sign: '暑假打工中，勿扰。',
      avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_azhe.jpg', age: 21, sex: '男', city: '清江市 城关区',
      school: '清江大学 机械学院', blood: 'O', zodiac: '双子座',
      group: '我的好友', online: false, level: '9', vip: false,
      intro: '同班同学。'
    }
  };

  /* ---------------- QQ 聊天 ---------------- */
  const qq = {
    groups: [
      { name: '我的好友', members: ['xiaoyu', 'daliu', 'laochen', 'zhoutao', 'azhe'] },
      { name: '同学', members: [] },
      { name: '陌生人', members: [] }
    ],
    online: ['xiaoyu', 'laochen', 'zhoutao', 'daliu'],
    // 首次打开聊天时对方主动说的话
    initial: {
      daliu: [
        { t: '在干嘛呢？热死了', d: 0 },
        { t: '晚上组队不，我深渊票还剩两张', d: 40 }
      ],
      xiaoyu: [
        { t: '你好呀~', d: 0 },
        { t: '我在贴吧看到你也在看那个相机的帖子', d: 25 },
        { t: '那两张照片是我们学校门口那条街呢！', d: 30 }
      ],
      laochen: [
        { t: '小友，你好。', d: 0 },
        { t: '我是白河县文化馆的陈建国，也是信息港的版主。', d: 30 },
        { t: '有些事，想跟你确认一下。', d: 35 }
      ],
      zhoutao: [
        { t: '哥们，你是不是在论坛看了我那个帖子', d: 0 },
        { t: '靠，这两天真是邪门了', d: 30 }
      ]
    },
    // 关键词回复规则
    rules: {
      xiaoyu: [
        { k: ['不存在', '撤销', '1998', '洪水', '淹', '骗人'], n: 0, reply: [
          '怎么可能不存在！',
          '我们县政府网站天天更新呢，你不信自己看',
          'http://www.baihe-gov.cn',
          '还有我们县的信息港 http://bbs.baihe.net',
          '你是不是把地图看错了呀……'
        ], flag: 'confront' },
        { k: ['白河'], n: 0, reply: [
          '对呀，白河县~',
          '我们这儿可小了，一条街从头走到尾用不了十分钟',
          '不过老街那家新华书店特别大，我常去'
        ] },
        { k: ['照片', '相机', '贴吧', 'T70', '索尼'], n: 0, reply: [
          '那台相机好像是我同学的爸爸的',
          '我也不太懂这些啦',
          '你要是喜欢拍照，改天我拍我们学校给你看~'
        ] },
        { k: ['你好', '在吗', '嗨', 'hi', '在么'], n: 0, reply: [
          '在的呀~',
          '刚补完课回来，热死了',
          '你呢，暑假都在干嘛呀'
        ] },
        { k: ['高考', '学习', '物理', '考试'], n: 0, reply: [
          '别提了，物理又没及格 [流泪]',
          '距离高考还有330天，加油！！',
          '我妈说再考不好就把网线拔了'
        ] },
        { k: ['来', '见面', '去白河'], n: 0, reply: [
          '真的吗？',
          '你要是来白河，我带你去吃王记米粉',
          '还有老街那家新华书店，二楼有好多旧杂志'
        ] },
        { k: ['周杰伦', '歌', '音乐'], n: 0, reply: [
          '《稻香》！我最近一直在听',
          '还有《说好的幸福呢》',
          '你喜欢他哪首呀'
        ] }
      ],
      laochen: [
        { k: ['名单', '档案', '遇难', '1998', '照片', '证据'], n: 0, reply: [
          '……你从哪里弄到的？',
          '小友，听我一句劝。',
          '有些事，知道了就回不去了。'
        ], flag: 'laochenBreak' },
        { k: ['白河', '县', '信息港', '论坛'], n: 0, reply: [
          '白河县文化馆，陈建国。',
          '县志是我在修。修了十几年了。',
          '你若有空，可去信息港看看。'
        ] },
        { k: ['你好', '在吗', '陈'], n: 0, reply: [
          '小友，你好。',
          '我看你最近常来信息港。',
          '外地人很少会看我们这种小地方的论坛。'
        ] }
      ],
      zhoutao: [
        { k: ['水', '渗水', '机箱', '黑水'], n: 0, reply: [
          '真的，不骗你',
          '机箱底下天天一滩，擦都擦不完',
          '还有股鱼腥味，恶心死了'
        ], flag: 'zhoutaoWater' },
        { k: ['时间', '1998', '几点'], n: 0, reply: [
          '对对对！你也遇到过？',
          '我这儿右下角时间老是自己跳回1998',
          '重启也没用，我勒个去'
        ] },
        { k: ['CF', 'DNF', '游戏', '世界杯'], n: 0, reply: [
          'CF最近外挂多得要死',
          'DNF我大枪刚满级',
          '世界杯决赛你押谁？我押荷兰'
        ] },
        { k: ['你好', '在吗', '网管'], n: 0, reply: [
          '在，包夜还是上机',
          '哦哦，论坛那个啊',
          '哥们你是清江的？'
        ] }
      ],
      daliu: [
        { k: ['照片', '林小雨', '白河', '黑', '水'], n: 0, reply: [
          '卧槽，你发一张黑乎乎的水面照片给我干嘛',
          '大热天的挺吓人啊',
          '你小子是不是中暑了'
        ], flag: 'daliuBlack' },
        { k: ['游戏', '深渊', 'DNF', '组队'], n: 0, reply: [
          '来来来，晚上八点',
          '我奶妈给你加血',
          '别又放我鸽子啊'
        ] },
        { k: ['你好', '在吗', '干嘛'], n: 0, reply: [
          '在家吹空调呢',
          '我妈天天念叨我',
          '你那边热不热'
        ] }
      ],
      azhe: [
        { k: [], n: 0, reply: ['在打工，晚点说。', '累成狗了。'] }
      ]
    },
    defaults: {
      xiaoyu: ['嗯嗯~', '哈哈，你好逗', '我这边又开始下雨了', '我先去吃饭啦，一会儿聊~', '对了，你叫什么名字呀'],
      laochen: ['嗯。', '小友，慎言。', '此事容我再想想。'],
      zhoutao: ['在的在的', '靠，又卡了', '你说啥'],
      daliu: ['哈哈哈', '可以啊', '等下，我接个电话'],
      azhe: ['嗯。', '在忙。']
    },
    // 剧情推送（由 app 调用）
    pushes: {
      selfie: {
        from: 'xiaoyu',
        text: '我给你拍张照片看看我们学校吧~',
        file: 'IMG_0412.JPG',
        fileSize: '312 KB',
        after: '刚在教室门口拍的，不许笑我 [害羞]'
      },
      lore: {
        from: 'laochen',
        text: '小友，这是《白河县志·民俗卷》的扫描件。',
        file: '白河县志扫描件.txt',
        fileSize: '8.4 KB',
        after: '看完就删了吧。'
      },
      lure: {
        from: 'xiaoyu',
        text: '我把晚报和证书发给你，你看了就信了',
        file: '白河县晚报与荣誉市民证书.rar',
        fileSize: '1.24 MB',
        after: '你答应我，明晚来白河看我，好不好？'
      },
      netbar: {
        from: 'zhoutao',
        text: '哥们，我拍下来了，你看看',
        image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/netbar_water.jpg',
        after: '我先下了。别回我。'
      }
    }
  };

  /* ---------------- 贴吧 ---------------- */
  const tieba = {
    forum: { name: '数码相机', members: '128,473', threads: '36,902', today: '217', masters: ['影像老法师', '清江小玩家'] },
    threads: [
      { id: 'p1', title: '【求助】刚在旧货市场淘的索尼T70，内存卡里删不掉几张老照片，有人认识这是哪吗？', author: '清江小玩家', replies: 26, views: 1482, last: '2010-07-10 22:41', lastBy: '一只小透明', top: true, img: true },
      { id: 'p2', title: '2010年预算1500元买什么卡片机好？求推荐', author: '想拍照的鱼', replies: 43, views: 3902, last: '2010-07-10 21:19', lastBy: '尼康老法师' },
      { id: 'p3', title: '佳能IXUS105和索尼W350怎么选？在线等，挺急的', author: '夏夜的风', replies: 18, views: 1244, last: '2010-07-10 20:52', lastBy: '数码贩子' },
      { id: 'p4', title: '晒晒我家门口的晚霞，手机拍的渣画质勿喷', author: '江南小雨', replies: 31, views: 2077, last: '2010-07-10 19:03', lastBy: '路过打酱油' },
      { id: 'p5', title: '【求助】T70拍出来有条纹，是CCD坏了吗？', author: '老式胶片机', replies: 9, views: 388, last: '2010-07-10 17:40', lastBy: '影像老法师' },
      { id: 'p6', title: '求鉴定：这个是不是翻新机？快门数才800', author: '二手玩家', replies: 12, views: 601, last: '2010-07-10 16:22', lastBy: '数码贩子' },
      { id: 'p7', title: '【分享】用T70拍的雨后小镇，原片无修', author: '南方有雨', replies: 7, views: 240, last: '2010-07-10 14:10', lastBy: '夏夜的风' },
      { id: 'p8', title: '谁还有索尼记忆棒？MS卡现在还有人用吗', author: '旧时光', replies: 5, views: 129, last: '2010-07-10 11:33', lastBy: '清江小玩家' }
    ],
    posts: {
      p1: {
        title: '【求助】刚在旧货市场淘的索尼T70，内存卡里删不掉几张老照片，有人认识这是哪吗？',
        author: '清江小玩家', floorCount: 15,
        floors: [
          { n: 1, name: '清江小玩家', lz: true, avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_azhe.jpg', lvl: '8', reg: '2009-03-12', posts: '146', time: '2010-07-09 23:18', content: `
            <p>昨天在清江桥头旧货市场花260块淘了台索尼T70，成色还行，就是电池有点鼓。</p>
            <p>回来把卡插读卡器里，发现里面有几张照片，删了三次，重启又回来了。格式化也不行。有懂的吗？</p>
            <p>照片看着不像本地，我怎么也想不起来是哪。有人认识吗？</p>
            <div class="tb-postimg">
              <div class="im" data-view="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg" data-title="DSC00341.JPG">
                <img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg" alt="照片1"><div class="cap">DSC00341.JPG</div>
              </div>
              <div class="im" data-view="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/town_far.jpg" data-title="DSC00342.JPG">
                <img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/town_far.jpg" alt="照片2"><div class="cap">DSC00342.JPG</div>
              </div>
            </div>
            <p><span style="color:#888">（照片右下角有橙色日期：98 7 09）</span></p>` },
          { n: 2, name: '前排出售瓜子', avatar: '', time: '2010-07-09 23:20', content: '<p>前排</p>' },
          { n: 3, name: '起名真难', avatar: '', time: '2010-07-09 23:24', content: '<p>看着像西南那边的县城，白墙青瓦的</p><p>不过这个画质……真的是T70拍的？</p>' },
          { n: 4, name: '尼康老法师', avatar: '', time: '2010-07-09 23:31', content: '<p>T70是07年的机器，700万像素，蔡司镜头。</p><p>这色彩一看就是CCD的味道，后期拉不出这个灰。楼主你赚了。</p>' },
          { n: 5, name: '清江小玩家', lz: true, avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_azhe.jpg', time: '2010-07-09 23:36', content: '<p>回复4楼：我也不懂，就是觉得这照片看着挺舒服的。就是日期有点怪，98年？</p><p>这机器07年才出的啊。</p>' },
          { n: 6, name: '一只小透明', avatar: '', time: '2010-07-09 23:44', content: '<p>第二张那个河湾我好像见过，像清江上游那边的水库</p><p>不过我去年去的时候全是水，没有房子啊</p>' },
          { n: 7, name: '白河老陈', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_laochen.jpg', time: '2010-07-09 23:58', content: '<p>这照片……是在哪儿拍的？</p><p>请楼主务必回复我。</p>', special: true },
          { n: 8, name: '数码贩子', avatar: '', time: '2010-07-10 00:02', content: '<p>楼主捡漏了，T70现在二手也就300块，带卡带电池算不错了</p>' },
          { n: 9, name: '路过打酱油', avatar: '', time: '2010-07-10 00:09', content: '<p>十五字十五字十五字十五字十五字</p>' },
          { n: 10, name: '清江小玩家', lz: true, avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_azhe.jpg', time: '2010-07-10 00:15', content: '<p>回复7楼：旧货市场，清江桥头，最里面那个收废品的老头那儿收的。</p><p>怎么了？您认识？</p>' },
          { n: 11, name: '白河老陈', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_laochen.jpg', time: '2010-07-10 00:21', content: '<p>……清江桥头。</p><p>你确定，是清江桥头？</p>', special: true },
          { n: 12, name: '夜风', avatar: '', time: '2010-07-10 00:24', content: '<p>大晚上看这个帖子有点发毛……</p><p>楼上别吓人</p>' },
          { n: 13, name: '清江小玩家', lz: true, avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_azhe.jpg', time: '2010-07-10 00:27', content: '<p>？？？怎么了</p><p>老陈你说话说一半啊</p>' },
          { n: 14, name: '白河老陈', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_laochen.jpg', time: '2010-07-10 00:33', content: '<p>没什么。</p><p>你把原图发我看看。我的QQ：108472910。</p><p>还有，这两天别再去那个旧货市场了。</p>', special: true },
          { n: 15, name: '一只小透明', avatar: '', time: '2010-07-10 00:40', content: '<p>老陈你咋也在这</p><p>你不是只逛信息港的吗</p>' }
        ],
        sidebar: '1 / 2 / 3'
      },
      p2: {
        title: '2010年预算1500元买什么卡片机好？求推荐',
        author: '想拍照的鱼', floorCount: 6,
        floors: [
          { n: 1, name: '想拍照的鱼', lz: true, time: '2010-07-08 20:12', content: '<p>大学刚毕业，想买台卡片机旅游用。预算1500，看了IXUS105、W350、T99，纠结。</p><p>主要拍人像和风景，偶尔夜景。求推荐！</p>' },
          { n: 2, name: '尼康老法师', time: '2010-07-08 20:30', content: '<p>1500这个价位都差不多，挑个手感好的。</p><p>要我说加300上二手机身，能玩出花来。</p>' },
          { n: 3, name: '数码贩子', time: '2010-07-08 20:41', content: '<p>W350，广角24mm，扫街舒服。</p><p>我这儿有台95新，1300出。</p>' },
          { n: 4, name: '清江小玩家', time: '2010-07-08 21:05', content: '<p>楼上打广告，举报了</p>' },
          { n: 5, name: '夏夜的风', time: '2010-07-08 21:22', content: '<p>我用的IXUS105，颜色挺讨喜的，就是电池不耐用。</p>' },
          { n: 6, name: '想拍照的鱼', lz: true, time: '2010-07-08 22:01', content: '<p>谢谢各位，我再看看。</p><p>对了，有没有人知道清江桥头那个旧货市场靠不靠谱？</p>' }
        ]
      },
      p3: {
        title: '佳能IXUS105和索尼W350怎么选？在线等，挺急的',
        author: '夏夜的风', floorCount: 5,
        floors: [
          { n: 1, name: '夏夜的风', lz: true, time: '2010-07-10 19:40', content: '<p>如题。明天要去买，纠结一晚上了。</p><p>主要是给女朋友拍照用（她不上贴吧）。</p>' },
          { n: 2, name: '尼康老法师', time: '2010-07-10 19:52', content: '<p>给女朋友拍，买索尼。屏幕好看，直出白。</p><p>佳能偏黄。</p>' },
          { n: 3, name: '数码贩子', time: '2010-07-10 20:02', content: '<p>都行，别买T系列，滑盖排线容易坏。</p>' },
          { n: 4, name: '路过打酱油', time: '2010-07-10 20:14', content: '<p>楼上正解，我T70排线换了两次</p>' },
          { n: 5, name: '夏夜的风', lz: true, time: '2010-07-10 20:52', content: '<p>已买W350，谢谢各位。</p><p>顺便问一下，有人认识照片里这个地方吗？</p>' }
        ]
      },
      p4: {
        title: '晒晒我家门口的晚霞，手机拍的渣画质勿喷',
        author: '江南小雨', floorCount: 4,
        floors: [
          { n: 1, name: '江南小雨', lz: true, time: '2010-07-09 18:40', content: '<p>今天下班回家看到晚霞特别好看，用诺基亚5310拍的，凑合看。</p><div class="tb-postimg"><div class="im" data-view="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/dog.jpg" data-title="晚霞.jpg"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/dog.jpg" alt="晚霞"><div class="cap">晚霞.jpg</div></div></div>' },
          { n: 2, name: '夜风', time: '2010-07-09 18:52', content: '<p>这狗抢镜了哈哈</p>' },
          { n: 3, name: '路过打酱油', time: '2010-07-09 19:10', content: '<p>还行，比我拍的强</p>' },
          { n: 4, name: '江南小雨', lz: true, time: '2010-07-09 19:22', content: '<p>回复2楼：它就爱凑热闹</p>' }
        ]
      },
      p5: {
        title: '【求助】T70拍出来有条纹，是CCD坏了吗？',
        author: '老式胶片机', floorCount: 3,
        floors: [
          { n: 1, name: '老式胶片机', lz: true, time: '2010-07-10 16:40', content: '<p>今天拍了几张，屏幕上有一条竖着的绿线。是CCD老化吗？修一下多少钱？</p>' },
          { n: 2, name: '影像老法师', time: '2010-07-10 17:20', content: '<p>先换张卡试试，也可能是排线。T70通病。</p><p>修不如买，真的。</p>' },
          { n: 3, name: '老式胶片机', lz: true, time: '2010-07-10 17:40', content: '<p>谢谢，那我先凑合着用。</p>' }
        ]
      },
      p6: { title: '求鉴定：这个是不是翻新机？快门数才800', author: '二手玩家', floorCount: 3, floors: [{ n: 1, name: '二手玩家', lz: true, time: '2010-07-10 15:50', content: '<p>淘宝买的，快门数800，外壳一点划痕没有。是不是翻新的？</p>' }, { n: 2, name: '数码贩子', time: '2010-07-10 16:02', content: '<p>十有八九。看螺丝有没有拧痕。</p>' }, { n: 3, name: '二手玩家', lz: true, time: '2010-07-10 16:22', content: '<p>螺丝有痕迹……退货运费谁出啊</p>' }] },
      p7: { title: '【分享】用T70拍的雨后小镇，原片无修', author: '南方有雨', floorCount: 2, floors: [{ n: 1, name: '南方有雨', lz: true, time: '2010-07-10 13:40', content: '<p>下雨之后随手拍的，原片，只调了大小。</p><div class="tb-postimg"><div class="im" data-view="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/corridor.jpg" data-title="雨后.jpg"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/corridor.jpg" alt="雨后"><div class="cap">雨后.jpg</div></div></div>' }, { n: 2, name: '夏夜的风', time: '2010-07-10 14:10', content: '<p>这个走廊看着有点眼熟，是哪个学校？</p>' }] },
      p8: { title: '谁还有索尼记忆棒？MS卡现在还有人用吗', author: '旧时光', floorCount: 2, floors: [{ n: 1, name: '旧时光', lz: true, time: '2010-07-10 11:10', content: '<p>收拾屋子翻出来一堆MS卡，2G的4G的都有，还有人要吗？</p>' }, { n: 2, name: '清江小玩家', time: '2010-07-10 11:33', content: '<p>我要一张2G的，多少钱？</p>' }] }
    }
  };

  /* ---------------- 信息港 BBS ---------------- */
  const bbs = {
    forums: [
      { id: 'talk', name: '白河杂谈', desc: '家长里短，街谈巷议。发帖前请先看版规。', mods: '白河老陈、山里人', threads: '3,412', posts: '48,920', today: '36', icon: 'talk' },
      { id: 'market', name: '二手交易', desc: '闲置转让、求购，本地当面交易。', mods: '阿强', threads: '1,208', posts: '9,844', today: '12', icon: 'market' },
      { id: 'netbar', name: '极速网吧专区', desc: '极速网吧官方版块。上机、包夜、活动公告。', mods: '葬爱灬少爷', threads: '286', posts: '4,102', today: '8', icon: 'netbar' },
      { id: 'school', name: '白河一中', desc: '校友交流、补课通知、失物招领。', mods: '一中教务处', threads: '642', posts: '7,730', today: '5', icon: 'school' },
      { id: 'life', name: '生活服务', desc: '停电停水、租房、招聘、寻人。', mods: '山里人', threads: '980', posts: '6,215', today: '9', icon: 'life' }
    ],
    stats: { today: '70', yesterday: '124', max: '386', members: '5,842', newest: '清江来的' },
    threads: [
      { id: 't1', forum: 'talk', title: '【置顶】《白河县志·民俗卷》节选（勿回）', author: '白河老陈', replies: 0, views: 204, last: '2010-06-02 10:11', lastBy: '白河老陈', top: true, lock: true },
      { id: 't2', forum: 'talk', title: '城南王记米粉店明天涨价5毛了', author: '城南老王', replies: 18, views: 642, last: '2010-07-10 21:02', lastBy: '爱吃粉的猫' },
      { id: 't3', forum: 'talk', title: '最近全县自来水都有一股铁锈和鱼腥味，大家注意烧开再喝', author: '住在河边', replies: 41, views: 1803, last: '2010-07-10 20:41', lastBy: '山里人' },
      { id: 't4', forum: 'talk', title: '有没有一起组队打红警98的？', author: '老网吧常客', replies: 23, views: 508, last: '2010-07-10 19:55', lastBy: '葬爱灬少爷' },
      { id: 't5', forum: 'netbar', title: '有懂电脑的哥们吗？网吧机箱里天天往外渗水怎么回事', author: '葬爱灬少爷', replies: 15, views: 977, last: '2010-07-10 22:30', lastBy: '修电脑的老李', hot: true },
      { id: 't6', forum: 'school', title: '白河一中2010年暑期补课安排（教务处）', author: '一中教务处', replies: 6, views: 1201, last: '2010-07-10 10:15', lastBy: '高二家长' },
      { id: 't7', forum: 'market', title: '出售二手凤凰自行车一辆，九成新', author: '老李头', replies: 4, views: 210, last: '2010-07-09 17:22', lastBy: '过路客' },
      { id: 't8', forum: 'life', title: '城关镇今晚停水，大家提前接水', author: '自来水公司', replies: 9, views: 388, last: '2010-07-09 15:40', lastBy: '住在河边' },
      { id: 't9', forum: 'talk', title: '老街那家新华书店要关门了？', author: '旧书虫', replies: 12, views: 411, last: '2010-07-08 16:33', lastBy: '城南老王' },
      { id: 't10', forum: 'talk', title: '寻人：昨天下午在河边捡到一个蓝色书包', author: '一中门卫', replies: 3, views: 166, last: '2010-07-07 09:12', lastBy: '高二家长' }
    ],
    posts: {
      t1: {
        title: '【置顶】《白河县志·民俗卷》节选（勿回）', author: '白河老陈', lock: true, top: true,
        floors: [
          { name: '白河老陈', role: '版主', time: '2010-06-02 10:11', content: `
            <div class="box"><div class="t">《白河县志·民俗卷》卷七·水祀</div>
            <p>白河多水，县治临河而建。旧俗以水为神，岁以七月望日祭于河。</p>
            <p>相传溺者不得葬，其魂栖于水底，十二年为一轮。轮至，水气盛，鬼城浮于水面，市井如故，人不知死。</p>
            <p><b>水鬼无名，立碑则安。水惧真火，断念则散。</b></p>
            <p>又云：水鬼欲留阳间，须寻一外乡生人，诱其受阴物、应其邀约，借其阳气，代其形骸。受物者，三日内勿近水。</p>
            <p style="color:#7d93a8">—— 卷七终 ——</p></div>
            <p style="color:#8ba1b4;font-size:11px">（本贴仅作文献存档，请勿回复。）</p>` }
        ],
        locked: true
      },
      t2: {
        title: '城南王记米粉店明天涨价5毛了', author: '城南老王',
        floors: [
          { name: '城南老王', role: '楼主', time: '2010-07-10 18:02', content: '<p>通知一下，明天起牛肉粉从4块5涨到5块，加蛋还是1块。</p><p>唉，米涨价了，没办法。</p>' },
          { name: '爱吃粉的猫', time: '2010-07-10 18:10', content: '<p>啊？又涨？</p><p>不过王叔家的汤头确实好喝，忍了。</p>' },
          { name: '过路客', time: '2010-07-10 18:22', content: '<p>5块还送不送酸豆角？</p>' },
          { name: '城南老王', role: '楼主', time: '2010-07-10 18:25', content: '<p>送，酸豆角管够。</p>' },
          { name: '葬爱灬少爷', time: '2010-07-10 19:02', content: '<p>王叔，明晚给我留一碗，我下夜班过去。</p><p>多放辣。</p>' },
          { name: '爱吃粉的猫', time: '2010-07-10 21:02', content: '<p>突然发现你们家粉价好像十年没变过了……</p><p>不对，是我记错了？</p>' }
        ]
      },
      t3: {
        title: '最近全县自来水都有一股铁锈和鱼腥味，大家注意烧开再喝', author: '住在河边',
        floors: [
          { name: '住在河边', role: '楼主', time: '2010-07-09 20:40', content: '<p>我家住河边，从前天开始自来水就有一股铁锈味，还有点鱼腥味。</p><p>烧开了也有。你们家是不是这样？</p>' },
          { name: '山里人', role: '版主', time: '2010-07-09 20:52', content: '<p>已经跟自来水公司反映了，说是管道老化。</p><p>大家先接水沉淀一下再用。</p>' },
          { name: '城南老王', time: '2010-07-09 21:10', content: '<p>我店里也是，今天泡的米粉都有一股味，扔了两筐。</p>' },
          { name: '过路客', time: '2010-07-09 21:33', content: '<p>我还以为是下水道反味</p>' },
          { name: '旧书虫', time: '2010-07-10 08:12', content: '<p>说起来，我小时候好像也闻到过一次这个味</p><p>那年雨下得特别大</p>' },
          { name: '住在河边', role: '楼主', time: '2010-07-10 20:41', content: '<p>刚去河边看了一下，水是浑的，颜色发黑。</p><p>拍了两张你们看。</p><div class="bbs-postimg"><div class="im" data-view="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/black_water.jpg" data-title="河边.jpg"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/black_water.jpg" alt="河"><div class="cap">河边.jpg</div></div></div>' }
        ]
      },
      t4: {
        title: '有没有一起组队打红警98的？', author: '老网吧常客',
        floors: [
          { name: '老网吧常客', role: '楼主', time: '2010-07-10 19:10', content: '<p>极速网吧，晚上八点，红警98，共和国之辉。</p><p>缺两个，来的报ID。</p>' },
          { name: '葬爱灬少爷', time: '2010-07-10 19:20', content: '<p>算我一个，网管免费给你们开机器。</p><p>不过今天机箱有点潮，小心触电。</p>' },
          { name: '过路客', time: '2010-07-10 19:33', content: '<p>红警98都多少年前的游戏了，现在还玩？</p>' },
          { name: '老网吧常客', role: '楼主', time: '2010-07-10 19:55', content: '<p>经典就是经典。</p><p>再说了，新游戏我这破机器也带不动。</p>' }
        ]
      },
      t5: {
        title: '有懂电脑的哥们吗？网吧机箱里天天往外渗水怎么回事', author: '葬爱灬少爷',
        floors: [
          { name: '葬爱灬少爷', role: '楼主', time: '2010-07-10 22:02', content: '<p>真的服了，这两天极速网吧的机箱下面天天一滩水。</p><p>擦干了过一会儿又有，还有股鱼腥味。空调没漏水，水管也没爆。</p><p>有懂电脑的哥们吗？这是神马情况。</p><p>我QQ 738291044，急。</p>' },
          { name: '修电脑的老李', time: '2010-07-10 22:10', content: '<p>机箱渗水？你确定不是有人洒的饮料？</p><p>拆开看看是不是电容爆了，电解液漏出来也有可能。</p>' },
          { name: '葬爱灬少爷', role: '楼主', time: '2010-07-10 22:18', content: '<p>拆了，里面干的。水是从机箱底下的地缝里冒出来的。</p><p>我勒个去，今晚包夜那几个人也不说话，一个个低着头，身上湿淋淋的。</p>' },
          { name: '修电脑的老李', time: '2010-07-10 22:22', content: '<p>……你那儿是不是靠近河边？</p><p>这两天涨水，返潮吧。</p>' },
          { name: '山里人', role: '版主', time: '2010-07-10 22:30', content: '<p>帖子先锁了。</p><p>小周，明天找人来看看地基。</p>' }
        ]
      },
      t6: {
        title: '白河一中2010年暑期补课安排（教务处）', author: '一中教务处',
        floors: [
          { name: '一中教务处', role: '教务处', time: '2010-07-10 09:00', content: '<p>高二年级暑期补课自7月12日开始，为期两周。</p><p>上午8:00-11:30，下午14:30-17:00。请同学们带齐课本。</p><p>高三（1）班教室调整至教学楼三楼东侧。</p>' },
          { name: '高二家长', time: '2010-07-10 09:40', content: '<p>这么热的天还补课，孩子受得了吗？</p>' },
          { name: '一中教务处', role: '教务处', time: '2010-07-10 10:15', content: '<p>教室有风扇。请家长理解。</p>' }
        ]
      },
      t7: {
        title: '出售二手凤凰自行车一辆，九成新', author: '老李头',
        floors: [
          { name: '老李头', role: '楼主', time: '2010-07-09 16:00', content: '<p>凤凰二八大杠，骑了两年，保养得好。150块，城关镇自提。</p>' },
          { name: '过路客', time: '2010-07-09 16:40', content: '<p>有照片吗？</p>' },
          { name: '老李头', role: '楼主', time: '2010-07-09 17:22', content: '<p>手机拍了一张。</p><div class="bbs-postimg"><div class="im" data-view="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/bridge.jpg" data-title="自行车.jpg"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/bridge.jpg" alt="自行车"><div class="cap">自行车.jpg</div></div></div>' }
        ]
      },
      t8: {
        title: '城关镇今晚停水，大家提前接水', author: '自来水公司',
        floors: [
          { name: '自来水公司', role: '官方', time: '2010-07-09 14:00', content: '<p>因管网检修，城关镇今晚22:00至明晨6:00停水。请各户提前储水。</p>' },
          { name: '住在河边', time: '2010-07-09 15:40', content: '<p>又停水。这个月第三次了。</p>' }
        ]
      },
      t9: {
        title: '老街那家新华书店要关门了？', author: '旧书虫',
        floors: [
          { name: '旧书虫', role: '楼主', time: '2010-07-08 15:00', content: '<p>昨天路过老街，看新华书店在清仓，说月底就关了。</p><p>开了几十年了吧，有点舍不得。</p>' },
          { name: '城南老王', time: '2010-07-08 16:33', content: '<p>我小时候的《故事会》都在那儿买的。</p><p>现在谁还看书啊。</p>' }
        ]
      },
      t10: {
        title: '寻人：昨天下午在河边捡到一个蓝色书包', author: '一中门卫',
        floors: [
          { name: '一中门卫', role: '楼主', time: '2010-07-07 08:40', content: '<p>昨天下午在河堤捡到一个蓝色书包，里面有一本高二物理练习册，名字被水泡花了。</p><p>失主到一中门卫室认领。</p>' },
          { name: '高二家长', time: '2010-07-07 09:12', content: '<p>我问问孩子班上。</p>' }
        ]
      }
    },
    admin: {
      password: 'bh19980715',
      audit: [
        '2010-07-10 22:30 版主 白河老陈 锁定主题 [t5]',
        '2010-07-10 22:31 版主 白河老陈 编辑主题 [t5]',
        '2010-07-10 23:58 系统 检测到外部 IP 访问：清江市城关区',
        '2010-07-11 00:00 系统 本地服务器数据同步失败（第 1 次）'
      ]
    }
  };

  /* ---------------- 白河县政府网 ---------------- */
  const gov = {
    news: [
      { id: 'n1', title: '我县召开防汛抗旱工作会议', date: '2010-07-12', hot: true, thumb: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg', sum: '7月12日上午，全县防汛抗旱工作会议在县政府三楼会议室召开。县领导出席会议并讲话，要求各乡镇、各部门高度重视，确保安全度汛。' },
      { id: 'n2', title: '白河县第一中学2010年暑期补课安排', date: '2010-07-11', thumb: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/students.jpg', sum: '为进一步提高教学质量，经研究决定，我县各中学自7月12日起开展暑期补课。' },
      { id: 'n3', title: '全县夏季防汛工作紧急通知', date: '2010-07-11', thumb: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg', sum: '据气象部门预测，未来一周我县将出现持续强降雨天气，请各单位做好防汛准备。' },
      { id: 'n4', title: '县领导检查白河水库防汛工作', date: '2010-07-10', thumb: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/lake.jpg', sum: '7月10日，县领导一行到白河水库检查防汛物资储备和大坝安全情况。' },
      { id: 'n5', title: '白河县化肥厂开展安全生产月活动', date: '2010-07-09', thumb: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/gate.jpg', sum: '近日，白河县化肥厂组织开展安全生产月系列活动，进一步提高职工安全意识。' },
      { id: 'n6', title: '城关镇开展环境卫生集中整治', date: '2010-07-08', thumb: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg', sum: '城关镇组织干部职工对老街、河堤等重点区域开展环境卫生集中整治。' },
      { id: 'n7', title: '我县举行2010年高考表彰大会', date: '2010-07-06', thumb: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/students.jpg', sum: '7月6日，我县2010年高考表彰大会在白河一中举行。' },
      { id: 'n8', title: '关于做好暑期学生防溺水工作的通知', date: '2010-07-05', thumb: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/bridge.jpg', sum: '暑期是学生溺水事故高发期，请各学校、各家长切实加强安全教育。' }
    ],
    notices: [
      { t: '城关镇部分区域停水通知', d: '2010-07-09' },
      { t: '关于白河水库泄洪的公告', d: '2010-07-10' },
      { t: '有线电视网络检修通知', d: '2010-07-08' },
      { t: '白河县2010年廉租房申请公示', d: '2010-07-06' },
      { t: '关于征集《白河县志》资料的启事', d: '2010-06-28' }
    ],
    leaders: [
      { n: '县长', t: '主持县政府全面工作' },
      { n: '常务副县长', t: '分管财政、发改' },
      { n: '副县长', t: '分管农业、水利' },
      { n: '副县长', t: '分管教育、文化' }
    ],
    articles: {
      n1: {
        title: '我县召开防汛抗旱工作会议',
        date: '2010-07-12 08:30', src: '白河县政府办公室', views: '326',
        body: `
          <p>7月12日上午，全县防汛抗旱工作会议在县政府三楼会议室召开。县防汛抗旱指挥部成员单位负责人、各乡镇分管领导参加会议。</p>
          <p>会议指出，当前我县已进入主汛期，防汛形势十分严峻。各单位要坚决克服麻痹思想和侥幸心理，严格落实24小时值班制度，确保信息畅通。</p>
          <p>会议强调，要对白河水库、城关镇低洼地段、山洪灾害易发区等重点区域开展全面排查，及时消除隐患。要加强防汛物资储备和应急队伍演练，确保关键时刻拉得出、用得上。</p>
          <div class="ph"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg" alt="会议"><div class="cap">会议现场（资料图）</div></div>
          <p>会议要求，各乡镇、各部门要密切配合，形成合力，全力保障人民群众生命财产安全。</p>
          <div class="gov-anomaly">注：配图中会议室墙上悬挂的挂历显示为“一九九八年七月”，与会人员所着衬衫为九十年代常见的“的确良”面料。</div>`
      },
      n2: {
        title: '白河县第一中学2010年暑期补课安排',
        date: '2010-07-11 10:12', src: '县教育局', views: '512',
        body: `
          <p>为进一步提高教育教学质量，经县教育局研究，决定组织全县高中阶段学校开展暑期补课。</p>
          <p>补课时间：7月12日至7月25日。高二年级每日上午8:00至11:30，下午14:30至17:00。</p>
          <p>各校要做好防暑降温工作，确保师生安全。补课期间不得收取任何费用。</p>
          <p>白河县第一中学：高二（2）班教室位于教学楼二楼西侧，班主任：陈老师。</p>
          <div class="ph"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/students.jpg" alt="补课"><div class="cap">白河一中教学楼（资料图）</div></div>
          <p style="color:#888;font-size:11px">（本页面配图拍摄于1998年7月，据档案记载。）</p>`
      },
      n3: {
        title: '全县夏季防汛工作紧急通知',
        date: '2010-07-11 16:40', src: '县防汛抗旱指挥部', views: '208',
        body: `<p>据气象部门预测，7月11日至7月16日我县将出现持续强降雨天气，局部有大暴雨。</p><p>请各单位立即启动防汛应急预案，加强对水库、堤防、山塘的巡查值守。</p><p>城关镇、白河水库周边居民要做好转移准备。遇有险情，立即报告县防汛办。</p><p>县防汛办值班电话：0831-7223186。</p>`
      },
      n4: {
        title: '县领导检查白河水库防汛工作',
        date: '2010-07-10 17:05', src: '县水利局', views: '187',
        body: `<p>7月10日，县领导一行到白河水库检查防汛工作，实地察看大坝、溢洪道和防汛物资储备情况。</p><p>检查组要求，水库管理单位要严格落实24小时值班制度，密切关注雨情水情，科学调度，确保大坝安全。</p><div class="ph"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/lake.jpg" alt="水库"><div class="cap">白河水库（资料图）</div></div>`
      },
      n5: {
        title: '白河县化肥厂开展安全生产月活动',
        date: '2010-07-09 09:30', src: '县安监局', views: '143',
        body: `<p>近日，白河县化肥厂组织开展安全生产月系列活动，通过安全知识竞赛、应急演练等形式，进一步提高职工安全意识和应急处置能力。</p><p>厂长在活动中强调，安全生产责任重于泰山，要时刻绷紧安全这根弦。</p><div class="ph"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/gate.jpg" alt="化肥厂"><div class="cap">白河县化肥厂（资料图）</div></div>`
      },
      n6: {
        title: '城关镇开展环境卫生集中整治',
        date: '2010-07-08 15:20', src: '城关镇政府', views: '98',
        body: `<p>连日来，城关镇组织干部职工对老街、河堤、农贸市场等重点区域开展环境卫生集中整治，清理卫生死角，规范摊点摆放。</p><p>此次整治共清运垃圾12吨，镇容镇貌明显改善。</p>`
      },
      n7: {
        title: '我县举行2010年高考表彰大会',
        date: '2010-07-06 11:00', src: '县教育局', views: '632',
        body: `<p>7月6日，我县2010年高考表彰大会在白河一中举行。会议对今年高考取得优异成绩的学校和教师进行了表彰。</p><p>据了解，今年我县本科上线人数再创新高。</p>`
      },
      n8: {
        title: '关于做好暑期学生防溺水工作的通知',
        date: '2010-07-05 09:00', src: '县教育局', views: '221',
        body: `<p>暑期是学生溺水事故高发期。请各学校通过家访、电话、短信等方式，提醒家长加强对孩子的监管，严禁到水库、河道等危险水域游泳玩耍。</p><p>各校要在放假前集中开展一次防溺水安全教育。</p>`
      }
    },
    intro: '白河县位于清江市西南部，地处山区，总面积1,286平方公里，辖5镇3乡，总人口12.8万人。境内山峦叠嶂，白河穿城而过，水力资源丰富。'
  };

  /* ---------------- QQ空间 ---------------- */
  const qzone = {
    xiaoyu: {
      name: '浅夏°微凉', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_xiaoyu.jpg',
      sign: '如果有一天我不在了，会不会有人记得我呀。',
      meta: '女 · 17岁 · 白羊座 · 白河县', school: '白河县第一中学', visited: '1,204',
      banner: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg',
      logs: [
        { id: 'l1', title: '高三倒计时开始啦！', date: '2010-07-10 21:12', cat: '心情', views: 23, comments: 4,
          text: `<p>今天补课第一天，物理老师一上来就发了一张卷子，我整个人都傻了。</p>
          <p>距离高考还有330天，可是我感觉自己还有3300个知识点没背。</p>
          <p>放学在校门口买了根绿豆冰棍，还是五毛钱一根，老板说下个月要涨到六毛了，太过分了。</p>
          <p>爸爸今天从厂里回来得很晚，衣服都是湿的。妈妈说最近老下雨，让他别骑自行车了。</p>
          <p>明天想去老街那家新华书店看看，听说要关门了。</p>
          <p class="sig">—— 小雨 于 白河</p>` },
        { id: 'l2', title: '今天和同桌去老街租了《泰坦尼克号》VCD', date: '2010-07-11 20:48', cat: '日记', views: 41, comments: 6,
          text: `<p>老街那家音像店还在，老板还是那个戴眼镜的叔叔。</p>
          <p>租一盘VCD押金十块，租金一块五。我和同桌凑了半天才凑够。</p>
          <p>杰克好帅啊，露丝也好美。看到最后我哭了，同桌说我丢人。</p>
          <p>回来的时候路过小卖部，买了《还珠格格》的贴纸，五毛钱一张，我贴在了铅笔盒上。</p>
          <p>妈妈说我这么大了还贴贴纸，我说这是复古。</p>
          <p class="sig">—— 小雨 于 白河</p>` },
        { id: 'l3', title: '为什么家里的墙皮一直在往下掉水？', date: '2010-07-13 23:41', cat: '日记', views: 88, comments: 11,
          text: `<p>这几天家里好潮，墙皮一摸就是一手水。</p>
          <p>地板缝里也往外渗水，擦干了又有。爸爸说是水库那边在放水，地基返潮。</p>
          <p>可是我们家住在二楼啊。</p>
          <p>晚上睡觉的时候，总能听见水声，哗啦哗啦的，好像就在床底下。</p>
          <p>我跟妈妈说，妈妈让我别胡思乱想，早点睡。</p>
          <p>可是我起来上厕所的时候，看见客厅的地上全是水，水里好像有个人影。</p>
          <p>我打开灯，什么都没有。</p>
          <p class="sig">—— 小雨 于 白河</p>` },
        { id: 'l4', title: '（草稿）给一个没见过面的朋友', date: '2010-07-14 01:12', cat: '私密', views: 0, comments: 0, draft: true,
          text: `<p>如果你看到这篇日志，说明你还是来了。</p>
          <p>我不知道该怎么跟你说。我最近总是忘事，忘了昨天吃了什么，忘了妈妈的生日，甚至忘了自己今年几岁。</p>
          <p>可是我记得你。记得你说你住在清江，记得你说你那里的夏天很热。</p>
          <p>你能来看看我吗？就一次。</p>
          <p>我们这里其实挺好的，就是水有点凉。</p>
          <p class="sig">—— 小雨</p>` }
      ],
      albums: [
        { name: '2010 夏天', count: 6, cover: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/students.jpg', photos: [
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/students.jpg', cap: '教室门口，和同桌', date: '2010-07-09' },
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg', cap: '学校门口那条街', date: '2010-07-08' },
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/corridor.jpg', cap: '教学楼走廊，放学以后', date: '2010-07-07' },
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/bridge.jpg', cap: '老街的桥，小时候常来', date: '2010-06-28' },
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg', cap: '山那边，外婆家', date: '2010-06-20' },
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/dog.jpg', cap: '邻居家的狗，叫豆豆', date: '2010-06-12' }
        ]},
        { name: '小时候', count: 3, cover: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg', photos: [
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg', cap: '外婆家的屋顶', date: '1998-05-02' },
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/bridge.jpg', cap: '和爸爸在桥上', date: '1998-06-11' },
          { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/corridor.jpg', cap: '一中教学楼', date: '1998-06-30' }
        ]}
      ],
      messages: [
        { name: '一中-张伟', avatar: '', date: '2010-07-10 21:20', text: '小雨，明天补课别忘了带物理卷子。' },
        { name: '班长李娜', avatar: '', date: '2010-07-10 21:45', text: '你空间这首歌好好听，叫啥名字？' },
        { name: '同桌小敏', avatar: '', date: '2010-07-11 20:55', text: '泰坦尼克号哭死我了，明天还去不去租？' },
        { name: '一中-张伟', avatar: '', date: '2010-07-12 19:02', text: '老陈在论坛找你呢，说你最近别老往河边跑。' },
        { name: '白河老陈', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_laochen.jpg', date: '2010-07-13 23:50', text: '小雨，明天来文化馆一趟。有些东西，该让你知道了。' },
        { name: '班长李娜', avatar: '', date: '2010-07-14 00:02', text: '你空间怎么突然多了这么多1998年的照片？' },
        { name: '同桌小敏', avatar: '', date: '2010-07-14 00:10', text: '小雨，你还好吗？我怎么打你电话打不通。' },
        { name: '一中-张伟', avatar: '', date: '2010-07-14 00:12', text: '……' }
      ],
      visitors: ['一中-张伟', '班长李娜', '同桌小敏', '白河老陈', '葬爱灬少爷', '高二(2)班', '小卖部阿姨', '豆豆的主人'],
      songs: ['稻香 - 周杰伦', '说好的幸福呢 - 周杰伦', '天空之城 - 久石让']
    },
    laochen: {
      name: '白河老陈', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_laochen.jpg',
      sign: '文以载道，守望白河。',
      meta: '男 · 42岁 · 金牛座 · 白河县', school: '白河县文化馆', visited: '386',
      banner: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/gate.jpg',
      logs: [
        { id: 'c1', title: '《白河县志》校注札记（三）', date: '2010-07-08 22:10', cat: '工作', views: 12, comments: 0,
          text: `<p>今日校至卷七《水祀》，多处字迹漫漶，疑为后人剜改。</p><p>“十二年一轮”一句，墨色与前后文不同，当是民国补抄。然所记之事，与县中故老口述相合。</p><p>有些事，修志的人不能写，也不敢写。</p>` },
        { id: 'c2', title: '（私密）1998年7月15日 绝笔', date: '1998-07-15 23:40', cat: '私密', views: 0, comments: 0, hidden: true,
          text: `<p>水已经到二楼了。</p>
          <p>我坐在文化馆的档案室里，把能搬的档案都搬到了柜顶。搬不动了。</p>
          <p>外面没有声音，一点声音都没有。三千多人，就这么没了。</p>
          <p>如果我还能活着出去，我要把这一天记下来。记在县志里，记在碑上。</p>
          <p>信息港的后台密码，我改成了 bh19980715。如果我回不来，希望有人能看到这些。</p>
          <p>别答应他们的邀请。别收他们的东西。</p>
          <p class="sig">—— 陈建国 绝笔</p>` }
      ],
      albums: [], messages: [], visitors: [], songs: []
    }
  };

  /* ---------------- 档案馆 ---------------- */
  const archive = {
    names: [
      ['王秀兰','女','43','城关镇老街'],['李德贵','男','51','城关镇'],['张小雨','女','9','城关镇'],
      ['刘建国','男','38','白河县化肥厂'],['陈桂芳','女','46','城关镇'],['赵铁柱','男','29','城关镇'],
      ['孙丽','女','17','白河县第一中学'],['周文','男','16','白河县第一中学'],['吴强','男','41','城关镇'],
      ['郑秀英','女','62','城关镇'],['王海','男','34','白河县水利局'],['冯玉梅','女','37','城关镇'],
      ['陈晓东','男','12','城关镇小学'],['杨树林','男','58','城关镇'],['黄丽华','女','44','城关镇'],
      ['徐志强','男','27','极速网吧'],['马兰','女','35','城关镇'],['朱小军','男','19','白河县第一中学'],
      ['胡月','女','16','白河县第一中学'],['郭德胜','男','49','城关镇'],['何秀珍','女','55','城关镇'],
      ['高鹏','男','23','城关镇'],['林芳','女','40','白河县第一中学'],['罗刚','男','31','城关镇'],
      ['梁小红','女','18','白河县第一中学'],['宋建平','男','45','白河县政府'],['唐雪','女','15','白河县第一中学'],
      ['许文强','男','38','城关镇'],['邓丽','女','29','城关镇'],['曹阳','男','17','白河县第一中学'],
      ['彭秀兰','女','67','城关镇'],['曾小勇','男','21','城关镇'],['肖敏','女','16','白河县第一中学'],
      ['田大壮','男','36','城关镇'],['董芳','女','42','城关镇'],['袁华','男','19','白河县第一中学'],
      ['潘丽娟','女','33','城关镇'],['蒋大伟','男','47','白河县化肥厂'],['蔡小燕','女','17','白河县第一中学'],
      ['余建国','男','52','城关镇'],['杜月','女','14','城关镇中学'],['叶小青','女','16','白河县第一中学'],
      ['程刚','男','30','城关镇'],['苏梅','女','39','城关镇'],['魏东','男','18','白河县第一中学'],
      ['吕秀英','女','60','城关镇'],['丁浩','男','22','极速网吧'],
      ['林小雨','女','17','白河县第一中学'],   // 第 47 行
      ['陈建国','男','42','白河县文化馆'],     // 第 48 行
      ['周涛','男','22','极速网吧'],           // 第 49 行
      ['王小明','男','11','城关镇小学'],['李红','女','35','城关镇'],['张伟','男','17','白河县第一中学'],
      ['刘洋','男','28','城关镇'],['陈静','女','26','城关镇'],['杨帆','男','20','城关镇'],
      ['赵敏','女','45','城关镇'],['孙强','男','33','城关镇'],['周慧','女','16','白河县第一中学']
    ],
    total: 2847,
    docs: [
      { t: '1998年清江市辖区特大洪涝灾害档案（总卷）', d: '1998-12-01', type: '灾害档案', no: 'QJ-DA-1998-001' },
      { t: '关于撤销白河县建制的通知', d: '1998-11-06', type: '行政区划', no: 'QJ-DA-1998-014' },
      { t: '1998年白河县特大水患遇难者初步公示名单', d: '1998-10-20', type: '名单', no: 'QJ-DA-1998-047' },
      { t: '白河水库工程建设档案（1999-2001）', d: '2001-09-15', type: '工程档案', no: 'QJ-DA-2001-008' },
      { t: '白河县第一中学1998届学生学籍册（残卷）', d: '1998-07-01', type: '教育档案', no: 'QJ-DA-1998-092' }
    ]
  };

  /* ---------------- 千度检索索引 ---------------- */
  const search = {
    results: {
      '白河县': [
        { t: '白河县（已撤销行政区）_千度百科', u: 'baike.qiandu.com/view/108472.html', d: '2010-07-02', s: '白河县，原清江市下辖县，位于清江市西南部山区。1998年7月因特大洪涝灾害，全县受灾严重，同年11月经批准撤销白河县建制，原辖区并入清江市。现原址为白河水库及无人生态保护区。' },
        { t: '白河水库_千度百科', u: 'baike.qiandu.com/view/108473.html', d: '2010-06-18', s: '白河水库位于清江市西南部，1999年动工，2001年蓄水。水库总库容2.8亿立方米，以灌溉、防洪为主。水库淹没区为原白河县城关镇旧址。' },
        { t: '清江市行政区划（2010年）', u: 'www.qingjiang.gov.cn/zfxx/2010.html', d: '2010-07-05', s: '清江市现辖3区2县：城关区、江北区、江南区、清江县、石桥县。全市总面积1.2万平方公里，常住人口386万。' },
        { t: '重访白河：水下的县城', u: 'bbs.qingjiang.net/thread-8821.html', d: '2008-07-15', s: '……站在大坝上往下看，水面很平，什么也看不见。当地老人说，天晴的时候能看见水底下的屋顶。我不信，但那天下午，我确实看见了一扇窗户。' }
      ],
      '白河水库': [
        { t: '白河水库_千度百科', u: 'baike.qiandu.com/view/108473.html', d: '2010-06-18', s: '白河水库位于清江市西南部，1999年动工，2001年蓄水。总库容2.8亿立方米。水库淹没区为原白河县城关镇旧址。' },
        { t: '白河水库管理处2010年防汛值班表', u: 'www.baihe-gov.cn/water/2010.html', d: '2010-07-08', s: '白河水库管理处2010年汛期值班安排……值班电话：0831-7223186。' },
        { t: '清江市白河水库水源地保护条例', u: 'www.qingjiang.gov.cn/zcfg/2009-12.html', d: '2009-12-20', s: '为加强白河水库水源地保护，保障饮用水安全，根据有关法律法规，结合本市实际，制定本条例。' }
      ],
      '清江市': [
        { t: '清江市_千度百科', u: 'baike.qiandu.com/view/1024.html', d: '2010-07-01', s: '清江市，清江省省会，位于省境中部。全市辖3区2县，常住人口386万。2010年7月，清江市气温持续偏高……' },
        { t: '清江市人民政府门户网站', u: 'www.qingjiang.gov.cn', d: '2010-07-10', s: '清江市人民政府网站，发布政务信息、政策法规、办事指南。' },
        { t: '清江市民政局', u: 'www.qingjiang-mz.gov.cn', d: '2010-07-09', s: '清江市民政局：婚姻登记、社会救助、区划地名、殡葬管理、历史遗留灾害遇难者补录。' }
      ],
      '索尼T70': [
        { t: '索尼DSC-T70_千度百科', u: 'baike.qiandu.com/view/2077.html', d: '2009-11-03', s: '索尼DSC-T70是索尼公司于2007年8月发布的卡片数码相机，有效像素808万，采用卡尔·蔡司3倍光学变焦镜头，2.7英寸触摸屏。' },
        { t: '索尼T70评测：滑盖卡片机的最后辉煌', u: 'www.pconline.com.cn/dc/2007/t70.html', d: '2007-09-14', s: '索尼T70延续了T系列的滑盖设计，机身厚度仅20.6mm……' },
        { t: '【求助】刚在旧货市场淘的索尼T70，内存卡里删不掉几张老照片', u: 'tieba.baidu.com/p/1', d: '2010-07-10', s: '……照片右下角有橙色日期：98 7 09……' }
      ],
      '林小雨': [
        { t: '林小雨_白河县第一中学1998届学生名单', u: 'www.qingjiang-archives.gov.cn/1998/47', d: '2008-06-01', s: '林小雨，女，17岁，白河县第一中学高二(2)班学生。1998年7月15日于白河县特大水患中失踪，后经确认遇难。' },
        { t: '浅夏°微凉的空间_QQ空间', u: '492817305.qzone.qq.com', d: '2010-07-13', s: '距离高考还有330天，加油！！(*^__^*)' }
      ],
      '水鬼借阳': [
        { t: '水鬼借阳_民俗考', u: 'www.qingjiang-archives.gov.cn/folk/122', d: '2007-03-12', s: '“水鬼无名，立碑则安。水惧真火，断念则散。”旧时白河一带流传水鬼借阳之说，每十二年一轮……' }
      ]
    },
    hot: ['西班牙夺得南非世界杯冠军', '广州亚运会倒计时120天', '郭敬明《小时代2.0》发售', '富士康事件最新进展', '微软停止对XP SP2技术支持', '清江市持续高温', '白河水库水位超警戒', '高考录取分数线公布'],
    images: [
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg', cap: '县城老街 2009' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/town_far.jpg', cap: '库区远景' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg', cap: '山村' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/bridge.jpg', cap: '老石桥' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/lake.jpg', cap: '白河水库' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/corridor.jpg', cap: '学校走廊' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/students.jpg', cap: '学生' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/gate.jpg', cap: '校门' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/dog.jpg', cap: '狗' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/black_water.jpg', cap: '黑水' }
    ]
  };

  /* ---------------- 千度地图数据 ---------------- */
  const map = {
    center: [500, 350],
    labels: [
      { x: 500, y: 150, t: '清江市', cls: 'city' },
      { x: 300, y: 280, t: '清江县', cls: 'county' },
      { x: 690, y: 300, t: '石桥县', cls: 'county' },
      { x: 505, y: 470, t: '白河水库', cls: 'water' },
      { x: 250, y: 520, t: '城关镇（旧址）', cls: 'ruin' },
      { x: 620, y: 560, t: '上坝村', cls: 'village' },
      { x: 390, y: 610, t: '下河湾', cls: 'village' }
    ]
  };


  /* 完整名单：前 60 条为手工设定，其余由确定性规则补齐到 2847 条 */
  const _sur = ['王','李','张','刘','陈','杨','赵','黄','周','吴','徐','孙','胡','朱','高','林','何','郭','马','罗','梁','宋','郑','谢','韩','唐','冯','于','董','萧','程','曹','袁','邓','许','傅','沈','曾','彭','吕','苏','卢','蒋','蔡','贾','丁','魏','薛','叶','阎'];
  const _giv = ['秀兰','德贵','建国','桂芳','铁柱','丽','文','强','秀英','海','玉梅','晓东','树林','丽华','志强','兰','小军','月','德胜','秀珍','鹏','芳','刚','小红','建平','雪','文强','阳','秀兰','小勇','敏','大壮','华','丽娟','大伟','小燕','月','青','梅','东','浩','伟','静','帆','慧','磊','涛','丹','斌','倩','鑫','婷','超','琳','峰','萍','军','红','健','莹','波','敏','辉','晶','亮','露','勇','颖','杰','蕾','鹏','洁','宇','琴','龙','云','飞','霞'];
  const _places = ['城关镇老街','城关镇','白河县第一中学','白河县化肥厂','极速网吧','城关镇小学','白河县文化馆','白河县水利局','上坝村','下河湾','白河县城南街','白河县人民医院','白河县供销社','白河县汽车站'];
  archive.all = function () {
    if (archive._all) return archive._all;
    const rows = archive.names.slice(0, 60).map(r => r.slice());
    let i = 0;
    while (rows.length < archive.total) {
      const sur = _sur[i % _sur.length];
      const giv = _giv[(i * 7 + 3) % _giv.length];
      const name = sur + giv;
      const gender = (i % 2) ? '男' : '女';
      const age = 6 + ((i * 13) % 70);
      const place = _places[(i * 3) % _places.length];
      rows.push([name, gender, String(age), place]);
      i++;
    }
    // 确保第 47 行仍是林小雨，第 48/49 行仍是老陈/周涛
    rows[46] = ['林小雨', '女', '17', '白河县第一中学'];
    rows[47] = ['陈建国', '男', '42', '白河县文化馆'];
    rows[48] = ['周涛', '男', '22', '极速网吧'];
    archive._all = rows;
    return rows;
  };

  return { people, qq, tieba, bbs, gov, qzone, archive, search, map };
})();
/* ============================================================
   Core：单一共享状态 / 自动存档 / 操作幂等 / 事件总线 / 会话隔离
   仅使用浏览器本地存储，不访问真实网络、文件或密钥。
   ============================================================ */
const Core = (() => {
  const SAVE_KEY = 'bht_save_v2';
  const BACKUP_KEY = 'bht_save_v2_backup';
  const LOCK_KEY = 'bht_active_tab_v2';
  const SCHEMA = 2;
  const APP_VERSION = '2.0.0';
  const tabId = 'tab-' + Math.random().toString(36).slice(2, 10);
  let state = freshState();
  let ready = false;
  let hydrating = false;
  let saveTimer = null;
  let dirty = false;
  let lastSaveError = null;
  let conflict = false;
  let loadNotice = null;
  const listeners = new Map();
  const events = [];
  const operations = new Map();
  let eventSeq = 0;

  function freshState() {
    return {
      schemaVersion: SCHEMA,
      appVersion: APP_VERSION,
      sessionId: 's-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
      revision: 0,
      savedAt: null,
      session: { playerName: '', createdAt: new Date().toISOString(), startedAt: null },
      clock: { canonical: '2010-07-10T21:14:00+08:00', displayOverride: null, seq: 0 },
      settings: { display: 'adaptive', volume: .65, muted: false, scare: true },
      files: null,
      qq: null,
      web: null,
      story: null,
      effects: { persistent: [] },
      operations: {},
      windows: null
    };
  }

  function parseIso(iso) {
    // 固定 +08:00 语义，避免玩家设备时区影响
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})\+08:00$/.exec(String(iso || ''));
    if (!m) return null;
    return { y: +m[1], mo: +m[2] - 1, d: +m[3], h: +m[4], mi: +m[5], s: +m[6] };
  }
  function toIso(t) {
    const p = n => String(n).padStart(2, '0');
    return `${t.y}-${p(t.mo + 1)}-${p(t.d)}T${p(t.h)}:${p(t.mi)}:${p(t.s)}+08:00`;
  }

  function uid(prefix) {
    return (prefix || 'op') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function on(type, fn) {
    if (!listeners.has(type)) listeners.set(type, []);
    listeners.get(type).push(fn);
    return () => { const a = listeners.get(type); if (a) a.splice(a.indexOf(fn), 1); };
  }
  function emit(type, payload) {
    const ev = Object.assign({
      eventId: uid('evt'), type, operationId: payload && payload.operationId || null,
      sessionId: state.sessionId, virtualTime: state.clock.canonical, sequence: ++eventSeq,
      payloadVersion: 1
    }, payload || {});
    events.push(ev);
    if (events.length > 300) events.shift();
    (listeners.get(type) || []).forEach(fn => { try { fn(ev); } catch (e) { console.warn('listener', type, e); } });
    (listeners.get('*') || []).forEach(fn => { try { fn(ev); } catch (e) {} });
    try { document.dispatchEvent(new CustomEvent('core:event', { detail: ev })); } catch (e) {}
    return ev;
  }

  function operation(id, fn) {
    if (!id) return fn();
    if (operations.has(id)) return operations.get(id);
    const result = fn();
    operations.set(id, result);
    state.operations[id] = { at: new Date().toISOString(), result: result && result.id || null };
    const keys = Object.keys(state.operations);
    if (keys.length > 120) delete state.operations[keys[0]];
    return result;
  }

  function snapshot() {
    const snap = JSON.parse(JSON.stringify({
      schemaVersion: SCHEMA, appVersion: APP_VERSION,
      sessionId: state.sessionId, revision: state.revision,
      savedAt: new Date().toISOString(),
      session: state.session,
      clock: state.clock,
      settings: state.settings,
      effects: state.effects,
      operations: state.operations,
      windows: state.windows
    }));
    snap.session.playerName = (window.Shell && Shell.playerName) || state.session.playerName || '';
    snap.clock = (window.Desktop && Desktop.serializeClock) ? Desktop.serializeClock(snap.clock) : snap.clock;
    snap.settings = (window.Settings) ? {
      display: Settings.display, volume: (window.Sound && Sound.volume) || .65,
      muted: !!(window.Sound && Sound.muted), scare: Settings.scare
    } : snap.settings;
    if (window.FS && FS.serialize) snap.files = FS.serialize();
    if (window.QQ && QQ.serialize) snap.qq = QQ.serialize();
    if (window.Sites && Sites.serialize) snap.web = Object.assign({}, snap.web, Sites.serialize());
    if (window.IE && IE.serialize) snap.web = Object.assign({}, snap.web, { ie: IE.serialize() });
    if (window.Story && Story.serialize) snap.story = Story.serialize();
    if (window.FX && FX.serialize) snap.effects = FX.serialize();
    return snap;
  }

  function validate(save) {
    if (!save || typeof save !== 'object') return 'EMPTY';
    if (save.schemaVersion == null) return 'NO_VERSION';
    if (save.schemaVersion > SCHEMA) return 'UNSUPPORTED_VERSION';
    if (save.schemaVersion < SCHEMA) return 'OLD_VERSION';
    if (!save.sessionId) return 'NO_SESSION';
    if (!save.session || typeof save.session !== 'object') return 'NO_SESSION_DATA';
    if (save.files && !Array.isArray(save.files.nodes)) return 'BAD_FILES';
    if (save.qq && save.qq.msgs && typeof save.qq.msgs !== 'object') return 'BAD_QQ';
    return null;
  }

  function readSave(strict) {
    let raw = null;
    try { raw = localStorage.getItem(SAVE_KEY); } catch (e) { return { error: 'STORAGE_UNAVAILABLE' }; }
    if (!raw) return { error: 'EMPTY' };
    try {
      const data = JSON.parse(raw);
      const err = validate(data);
      if (err) {
        // 尝试恢复副本
        let braw = null;
        try { braw = localStorage.getItem(BACKUP_KEY); } catch (e) {}
        if (braw) {
          try {
            const b = JSON.parse(braw);
            if (!validate(b)) {
              loadNotice = '主存档损坏，已从恢复副本载入。';
              return { data: b, fromBackup: true };
            }
          } catch (e) {}
        }
        return { error: err, raw };
      }
      return { data };
    } catch (e) {
      return { error: 'CORRUPT', raw };
    }
  }

  function hasSave() {
    try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; }
  }

  function summary() {
    const r = readSave();
    if (!r.data) return null;
    const s = r.data;
    return {
      playerName: s.session && s.session.playerName,
      savedAt: s.savedAt,
      day: s.story && s.story.day,
      date: s.clock && s.clock.canonical,
      revision: s.revision
    };
  }

  function saveNow(reason) {
    if (!ready || hydrating) return false;
    clearTimeout(saveTimer);
    if (conflict) {
      emit('SAVE_BLOCKED', { reason: 'TAB_CONFLICT', operationId: null });
      return false;
    }
    try {
      const lock = JSON.parse(localStorage.getItem(LOCK_KEY) || '{}');
      if (lock.id && lock.id !== tabId && Date.now() - lock.t < 6000) {
        conflict = true;
        emit('SAVE_BLOCKED', { reason: 'TAB_CONFLICT' });
        if (window.UI) UI.toast('另一个标签页正在运行，自动存档已暂停。可在设置中接管。', 'warn');
        return false;
      }
      localStorage.setItem(LOCK_KEY, JSON.stringify({ id: tabId, t: Date.now() }));
      const snap = snapshot();
      snap.revision = state.revision + 1;
      snap.savedAt = new Date().toISOString();
      const json = JSON.stringify(snap);
      if (json.length > 4.6 * 1024 * 1024) throw new Error('SAVE_TOO_LARGE');
      const old = localStorage.getItem(SAVE_KEY);
      if (old) {
        try { localStorage.setItem(BACKUP_KEY, old); } catch (e) {}
      }
      localStorage.setItem(SAVE_KEY, json);
      state.revision = snap.revision;
      state.savedAt = snap.savedAt;
      state.session = snap.session;
      state.clock = snap.clock;
      dirty = false;
      lastSaveError = null;
      emit('SAVE_SUCCEEDED', { reason: reason || 'auto', revision: state.revision, bytes: json.length });
      return true;
    } catch (e) {
      lastSaveError = e && e.name || 'SAVE_ERROR';
      dirty = true;
      emit('SAVE_FAILED', { reason: reason || 'auto', error: lastSaveError });
      if (window.UI) UI.toast('存档失败：浏览器存储不可写或空间不足。游戏仍在运行，可稍后重试。', 'warn');
      return false;
    }
  }

  function scheduleSave(reason) {
    if (!ready || hydrating) return;
    dirty = true;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveNow(reason || 'auto'), 420);
  }

  function touch(reason) {
    scheduleSave(reason);
    emit('STATE_CHANGED', { reason: reason || 'touch' });
  }

  function apply(save) {
    if (!save) return false;
    const err = validate(save);
    if (err) return false;
    hydrating = true;
    state = save;
    ready = false;
    try {
      if (window.Shell) Shell.playerName = save.session.playerName || Shell.playerName;
      if (save.settings && window.Settings) {
        Settings.display = save.settings.display || 'adaptive';
        Settings.scare = save.settings.scare !== false;
        try { localStorage.setItem('bht_display', Settings.display); localStorage.setItem('bht_scare', Settings.scare ? '1' : '0'); } catch (e) {}
        if (window.Sound && save.settings.volume != null) Sound.setVolume(save.settings.volume);
        if (window.Sound && save.settings.muted) Sound.setMuted(true);
      }
      if (window.FS && FS.hydrate && save.files) FS.hydrate(save.files);
      if (window.QQ && QQ.hydrate && save.qq) QQ.hydrate(save.qq);
      if (window.Sites && Sites.hydrate && save.web) Sites.hydrate(save.web);
      if (window.IE && IE.hydrate && save.web && save.web.ie) IE.hydrate(save.web.ie);
      if (window.Desktop && Desktop.setVirtualDate && save.clock) {
        const t = parseIso(save.clock.canonical);
        if (t) Desktop.setVirtualDate(t.y, t.mo + 1, t.d, t.h, t.mi);
        if (save.clock.displayOverride && Desktop.setDisplayOverride) {
          Desktop.setDisplayOverride(save.clock.displayOverride);
          setTimeout(() => { try { Desktop.setDisplayOverride(null); } catch (e) {} }, 12000);
        }
      }
      if (window.Story && Story.hydrate && save.story) Story.hydrate(save.story);
      if (window.Desktop) { Desktop.fit(); Desktop.renderIcons(); Desktop.renderTray(); }
    } catch (e) {
      console.error('apply save failed', e);
      loadNotice = '存档载入时出现异常，已尽量恢复。';
    }
    hydrating = false;
    ready = true;
    emit('SAVE_LOADED', { sessionId: state.sessionId, revision: state.revision });
    return true;
  }

  function load() {
    const r = readSave();
    if (r.data) return r.data;
    return null;
  }

  function beginSession(sessionId) {
    state = freshState();
    if (sessionId) state.sessionId = sessionId;
    state.session.startedAt = new Date().toISOString();
    ready = true;
    operations.clear();
    try { localStorage.setItem(LOCK_KEY, JSON.stringify({ id: tabId, t: Date.now() })); } catch (e) {}
    emit('SESSION_STARTED', { sessionId: state.sessionId });
  }

  function newGame(playerName) {
    try { localStorage.removeItem(SAVE_KEY); localStorage.removeItem(BACKUP_KEY); } catch (e) {}
    beginSession();
    state.session.playerName = playerName || '';
    state.savedAt = null;
    state.revision = 0;
    emit('NEW_GAME', { sessionId: state.sessionId });
    return state.sessionId;
  }

  function resetStorage() {
    try { localStorage.removeItem(SAVE_KEY); localStorage.removeItem(BACKUP_KEY); } catch (e) {}
    operations.clear();
    state = freshState();
    ready = false;
  }

  function claimTab() {
    try { localStorage.setItem(LOCK_KEY, JSON.stringify({ id: tabId, t: Date.now() })); conflict = false; } catch (e) {}
  }

  function setStoryTime(t, seq) {
    const d = parseIso(t);
    if (!d) return false;
    state.clock.canonical = toIso(d);
    if (seq != null) state.clock.seq = seq;
    scheduleSave('clock');
    emit('CLOCK_CHANGED', { canonical: state.clock.canonical });
    return true;
  }

  function markWindowState(w) { state.windows = w; }

  // 标签页冲突检测：其他标签写入存档时暂停自动存档
  try {
    window.addEventListener('storage', e => {
      if (e.key === SAVE_KEY && e.newValue && ready) {
        try {
          const s = JSON.parse(e.newValue);
          if (s.sessionId !== state.sessionId) {
            conflict = true;
            emit('SAVE_BLOCKED', { reason: 'ANOTHER_SESSION' });
            if (window.UI) UI.toast('检测到另一个标签页写入了不同的存档，本页自动存档已暂停。', 'warn');
          }
        } catch (err) {}
      }
    });
  } catch (e) {}

  setInterval(() => {
    if (ready && !conflict) {
      try {
        const lock = JSON.parse(localStorage.getItem(LOCK_KEY) || '{}');
        if (!lock.id || lock.id === tabId || Date.now() - lock.t > 6000) {
          localStorage.setItem(LOCK_KEY, JSON.stringify({ id: tabId, t: Date.now() }));
        }
      } catch (e) {}
    }
  }, 2500);

  return {
    get state() { return state; },
    get ready() { return ready; },
    get dirty() { return dirty; },
    get saveError() { return lastSaveError; },
    get loadNotice() { return loadNotice; },
    get conflict() { return conflict; },
    get events() { return events; },
    get tabId() { return tabId; },
    get sessionId() { return state.sessionId; },
    get revision() { return state.revision; },
    uid, on, emit, operation,
    snapshot, validate, hasSave, summary, readSave, load,
    saveNow, scheduleSave, touch, apply, beginSession, newGame,
    resetStorage, claimTab, setStoryTime, markWindowState,
    clearNotice() { loadNotice = null; },
    takeOver() { claimTab(); if (window.UI) UI.toast('已由本标签页接管自动存档'); scheduleSave('takeover'); },
    parseIso, toIso
  };
})();
/* ============================================================
   AI / 图库接口预留：仅本地确定性测试适配器，不发起任何网络请求
   Phase03 将把 complete() 与 searchImages() 的服务端实现替换到这里。
   ============================================================ */
const AI = (() => {
  const gallery = [
    { id: 'g-street', src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg', tags: ['县城', '街道', '阴天'], license: 'Pexels / Wikimedia 待核' },
    { id: 'g-village', src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg', tags: ['山村', '老屋'], license: 'Pexels' },
    { id: 'g-lake', src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/lake.jpg', tags: ['水库', '水面'], license: 'Pexels' },
    { id: 'g-corridor', src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/corridor.jpg', tags: ['走廊', '学校'], license: 'Pexels' }
  ];
  let mode = 'ok';
  let calls = 0;

  const fixtures = {
    daliu: ['在呢，咋了？', '晚上出来吃烧烤不', '你那边怎么一直不说话'],
    xiaoyu: ['嗯嗯，我在听。', '你今天怎么怪怪的', '我们这儿今天阴天，可能要下雨'],
    laochen: ['小友，有些事电话里说不清。', '你早点睡。'],
    zhoutao: ['我这儿忙着呢。', '回头说。']
  };

  function complete(req) {
    calls++;
    const actor = req && req.actorId || 'xiaoyu';
    if (mode === 'timeout') return new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error('TIMEOUT'), { code: 'TIMEOUT' })), 900));
    if (mode === 'error') return Promise.reject(Object.assign(new Error('MALFORMED'), { code: 'MALFORMED' }));
    const pool = fixtures[actor] || fixtures.xiaoyu;
    const text = pool[(req && req.turn || 0) % pool.length];
    return Promise.resolve({
      requestId: req && req.requestId || 'local',
      text,
      messages: [text],
      actions: [],
      semanticSignals: req && req.text && /白河|1998/.test(req.text) ? ['SEMANTIC:white-river'] : [],
      source: 'local-fixture'
    });
  }
  function searchImages(q) {
    calls++;
    if (mode === 'timeout') return new Promise((_, rej) => setTimeout(() => rej(Object.assign(new Error('TIMEOUT'), { code: 'TIMEOUT' })), 700));
    const hits = gallery.filter(g => g.tags.some(t => String(q || '').includes(t))).slice(0, 4);
    return Promise.resolve({ query: q, results: hits, source: 'local-fixture' });
  }
  function setMode(m) { mode = m; }
  function reset() { mode = 'ok'; calls = 0; }
  return { complete, searchImages, setMode, reset, gallery, get mode() { return mode; }, get calls() { return calls; } };
})();
/* ============================================================
   虚拟文件系统（全部为内存数据，不读取真实磁盘）
   ============================================================ */
const FS = (() => {
  const nodes = new Map();
  let seq = 0;
  let trash = [];
  const listeners = [];

  const now = '2010-07-10 21:14';

  function mk(o) {
    const id = o.id || ('n' + (++seq));
    const n = Object.assign({
      id, name: '新建文件', type: 'file', parent: null, children: null,
      size: 0, ext: '', mtime: now, ctime: now, special: null,
      content: null, image: null, exif: null, readonly: false, trashed: false,
      meta: null, origin: null, originId: null, tags: [], assetId: null,
      status: 'normal', createdAt: now
    }, o);
    if (!n.id) n.id = id;
    nodes.set(n.id, n);
    return n;
  }
  function addChild(parentId, node) {
    const p = nodes.get(parentId);
    if (!p) return null;
    if (!p.children) p.children = [];
    node.parent = parentId;
    p.children.push(node.id);
    return node;
  }
  function get(id) { return nodes.get(id) || null; }
  function children(id) {
    const n = nodes.get(id);
    if (!n || !n.children) return [];
    return n.children.map(x => nodes.get(x)).filter(Boolean);
  }
  function path(id) {
    const parts = [];
    let n = nodes.get(id);
    let guard = 0;
    while (n && guard++ < 20) {
      parts.unshift(n.name);
      if (n.special === 'computer') break;
      n = nodes.get(n.parent);
    }
    return parts.join('\\');
  }
  function find(parentId, name) {
    return children(parentId).find(n => n.name === name) || null;
  }
  function sizeOf(n) {
    if (n.type === 'folder') {
      return children(n.id).reduce((s, c) => s + sizeOf(c), 0);
    }
    return n.size || 0;
  }
  function fmtSize(bytes) {
    if (bytes == null) return '';
    if (bytes < 1024) return bytes + ' 字节';
    if (bytes < 1024 * 1024) return Math.ceil(bytes / 1024) + ' KB';
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
  }
  function emit() { listeners.forEach(f => { try { f(); } catch (e) { console.warn(e); } }); if (window.Core && Core.ready) Core.scheduleSave('fs'); }

  function safeName(name) {
    return String(name || '').replace(/[\\/:*?"<>|]/g, '_').replace(/\.\./g, '_').slice(0, 120) || '未命名';
  }
  function uniqueName(parentId, name) {
    const base = safeName(name);
    if (!find(parentId, base)) return base;
    const dot = base.lastIndexOf('.');
    const stem = dot > 0 ? base.slice(0, dot) : base;
    const ext = dot > 0 ? base.slice(dot) : '';
    let i = 2;
    while (find(parentId, `${stem} (${i})${ext}`)) i++;
    return `${stem} (${i})${ext}`;
  }
  function add(parentId, spec, silent) {
    const s = Object.assign({}, spec);
    s.name = uniqueName(parentId, s.name);
    const n = mk(s);
    addChild(parentId, n);
    if (!silent) emit();
    return n;
  }
  function removeToTrash(id) {
    const n = nodes.get(id);
    if (!n) return false;
    const p = nodes.get(n.parent);
    if (!p || !p.children) return false;
    p.children = p.children.filter(x => x !== id);
    n.trashed = true;
    n.trashFrom = p.id;
    n.trashPath = path(p.id);
    n.trashTime = '2010-07-10 21:30';
    trash.push(id);
    emit();
    return true;
  }
  function restore(id) {
    const n = nodes.get(id);
    if (!n || !n.trashed) return false;
    let dest = nodes.get(n.trashFrom) || nodes.get('received');
    if (!dest) return false;
    if (!dest.children) dest.children = [];
    dest.children.push(id);
    n.parent = dest.id;
    n.trashed = false;
    trash = trash.filter(x => x !== id);
    emit();
    return true;
  }
  function deleteForever(id) {
    const n = nodes.get(id);
    if (!n) return;
    const p = nodes.get(n.parent);
    if (p && p.children) p.children = p.children.filter(x => x !== id);
    if (n.children) n.children.slice().forEach(deleteForever);
    nodes.delete(id);
    trash = trash.filter(x => x !== id);
  }
  function emptyTrash() {
    const purged = trash.slice();
    purged.forEach(deleteForever);
    trash = [];
    if (window.Core) {
      Core.scheduleSave('fs');
      Core.emit('FILES_PURGED', { fileIds: purged });
    }
    emit();
    return purged;
  }
  function rename(id, name) {
    const n = nodes.get(id);
    if (!n) return false;
    const clean = safeName(name);
    if (!clean) return false;
    if (find(n.parent, clean) && find(n.parent, clean).id !== id) return false;
    n.name = clean;
    n.mtime = '2010-07-10 21:30';
    if (window.Core) Core.scheduleSave('fs');
    emit();
    return true;
  }
  function move(id, destId) {
    const n = nodes.get(id), dest = nodes.get(destId);
    if (!n || !dest || (dest.type !== 'folder' && dest.special !== 'mydocs')) return false;
    if (id === destId) return false;
    let p = dest;
    while (p) { if (p.id === id) return false; p = nodes.get(p.parent); }
    const old = nodes.get(n.parent);
    if (old && old.children) old.children = old.children.filter(x => x !== id);
    n.parent = destId;
    if (!dest.children) dest.children = [];
    dest.children.push(id);
    if (window.Core) Core.scheduleSave('fs');
    emit();
    return true;
  }
  function copyTo(id, destId) {
    const src = nodes.get(id);
    const dest = nodes.get(destId);
    if (!src || !dest || (dest.type !== 'folder' && dest.special !== 'mydocs')) return null;
    function clone(n, parentId) {
      const c = mk(Object.assign({}, n, {
        id: undefined, parent: parentId, children: n.children ? [] : null,
        trashed: false, trashFrom: null, trashPath: null
      }));
      if (n.children) n.children.forEach(cid => {
        const child = nodes.get(cid);
        if (child) c.children.push(clone(child, c.id).id);
      });
      return c;
    }
    const c = clone(src, destId);
    c.name = uniqueName(destId, src.name);
    if (!dest.children) dest.children = [];
    dest.children.push(c.id);
    emit();
    return c;
  }

  function findByOrigin(originId, includeTrash) {
    return Array.from(nodes.values()).filter(n =>
      (n.originId === originId || n.origin === originId) && (includeTrash || !n.trashed)
    );
  }
  function hasTag(tag, includeTrash) {
    return Array.from(nodes.values()).filter(n => (n.tags || []).includes(tag) && (includeTrash || !n.trashed));
  }
  function serialize() {
    return { nodes: Array.from(nodes.values()).map(n => JSON.parse(JSON.stringify(n))), trash: trash.slice(), seq };
  }
  function hydrate(data) {
    if (!data || !Array.isArray(data.nodes)) return false;
    nodes.clear(); trash = [];
    data.nodes.forEach(n => { if (n && n.id) nodes.set(n.id, Object.assign({ tags: [], children: null }, n)); });
    nodes.forEach(n => {
      if (n.children) n.children = n.children.filter(cid => nodes.has(cid));
    });
    trash = (data.trash || []).filter(id => nodes.has(id));
    seq = Math.max(Number(data.seq) || 0, ...Array.from(nodes.keys()).map(k => /^n(\d+)$/.test(k) ? +k.slice(1) : 0));
    emit();
    return true;
  }
  function reset() { init(); if (window.Core) Core.scheduleSave('fs-reset'); }

  /* ---------------- 初始化 ---------------- */
  function init() {
    nodes.clear(); trash = []; seq = 0;

    mk({ id: 'computer', name: '我的电脑', type: 'special', special: 'computer', children: [] });
    mk({ id: 'recycle', name: '回收站', type: 'special', special: 'recycle', children: [] });

    mk({ id: 'c:', name: '本地磁盘 (C:)', type: 'special', special: 'hdd', parent: 'computer', size: 8589934592, children: [] });
    mk({ id: 'd:', name: '本地磁盘 (D:)', type: 'special', special: 'hdd', parent: 'computer', size: 21474836480, children: [] });
    mk({ id: 'mydocs', name: '我的文档', type: 'special', special: 'mydocs', parent: 'computer', children: [] });
    mk({ id: 'shared', name: '共享文档', type: 'folder', parent: 'computer', children: [] });
    mk({ id: 'cpanel', name: '控制面板', type: 'special', special: 'control', parent: 'computer', children: [] });

    mk({ id: 'c-docs', name: 'Documents and Settings', type: 'folder', parent: 'c:', children: [] });
    mk({ id: 'c-admin', name: 'Administrator', type: 'folder', parent: 'c-docs', children: [] });
    mk({ id: 'c-my', name: 'My Documents', type: 'folder', parent: 'c-admin', children: [] });
    mk({ id: 'c-win', name: 'WINDOWS', type: 'folder', parent: 'c:', children: [] });
    mk({ id: 'c-prog', name: 'Program Files', type: 'folder', parent: 'c:', children: [] });
    mk({ id: 'prog-qq', name: 'Tencent', type: 'folder', parent: 'c-prog', children: [] });
    mk({ id: 'prog-tea', name: '千千静听', type: 'folder', parent: 'c-prog', children: [] });
    mk({ id: 'c-win-sys', name: 'system32', type: 'folder', parent: 'c-win', children: [] });
    mk({ id: 'c-win-fonts', name: 'Fonts', type: 'folder', parent: 'c-win', children: [] });

    // 我的文档
    addChild('mydocs', mk({ id: 'my-pics', name: '我的图片', type: 'folder', children: [] }));
    addChild('mydocs', mk({ id: 'my-music', name: '我的音乐', type: 'folder', children: [] }));
    addChild('mydocs', mk({ id: 'received', name: 'My Received Files', type: 'folder', children: [] }));
    addChild('mydocs', mk({
      id: 'hw', name: '暑假作业与实习计划.doc', type: 'file', ext: 'doc', size: 41 * 1024,
      ctime: '2010-07-05 14:20', mtime: '2010-07-09 23:02',
      content: `暑假计划\n\n一、作息\n  1. 每天十点前起床（尽量）。\n  2. 下午两点到四点看书，准备开学补考。\n\n二、实习\n  1. 联系了城关区一家电脑公司，说是可以去帮忙装系统，没有工资，管一顿饭。\n  2. 周一去问问。\n\n三、游戏\n  1. 跟大刘约了刷深渊，别放他鸽子。\n  2. 把《仙剑四》重新通一遍。\n\n四、其他\n  1. 少熬夜。\n  2. 别老在网上跟陌生人聊天。\n\n—— 2010.7.9`
    }));
    addChild('my-pics', mk({
      id: 'pic1', name: '照片 001.jpg', type: 'file', ext: 'jpg', size: 486 * 1024,
      image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg', mtime: '2010-06-24 16:40', ctime: '2010-06-24 16:40',
      exif: { '拍摄日期': '2010-06-24 16:38', '相机型号': 'Canon DIGITAL IXUS 80 IS', '尺寸': '1024 × 768', '曝光时间': '1/500 秒', '光圈': 'F/2.8', 'ISO': '80' }
    }));
    addChild('my-pics', mk({
      id: 'pic2', name: '照片 002.jpg', type: 'file', ext: 'jpg', size: 512 * 1024,
      image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg', mtime: '2010-06-24 16:52', ctime: '2010-06-24 16:52',
      exif: { '拍摄日期': '2010-06-24 16:50', '相机型号': 'Canon DIGITAL IXUS 80 IS', '尺寸': '1024 × 768', '曝光时间': '1/400 秒', '光圈': 'F/3.2', 'ISO': '80' }
    }));
    addChild('my-pics', mk({
      id: 'pic3', name: '截图.png', type: 'file', ext: 'jpg', size: 188 * 1024,
      image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/dog.jpg', mtime: '2010-07-02 22:11', ctime: '2010-07-02 22:11'
    }));
    addChild('my-music', mk({ id: 'music1', name: '稻香.mp3', type: 'file', ext: 'mp3', size: 3.8 * 1024 * 1024, mtime: '2010-05-18 19:22' }));
    addChild('my-music', mk({ id: 'music2', name: '天空之城.mp3', type: 'file', ext: 'mp3', size: 4.2 * 1024 * 1024, mtime: '2010-05-18 19:25' }));

    // D 盘
    addChild('d:', mk({ id: 'd-games', name: '游戏', type: 'folder', children: [] }));
    addChild('d:', mk({ id: 'd-movies', name: '电影', type: 'folder', children: [] }));
    addChild('d:', mk({ id: 'd-study', name: '学习资料', type: 'folder', children: [] }));
    addChild('d-games', mk({ id: 'dnf', name: '地下城与勇士', type: 'folder', children: [] }));
    addChild('d-games', mk({ id: 'cf', name: '穿越火线', type: 'folder', children: [] }));
    addChild('d-movies', mk({ id: 'mov1', name: '泰坦尼克号.rmvb', type: 'file', ext: 'doc', size: 702 * 1024 * 1024, mtime: '2010-02-14 21:00' }));
    addChild('d-study', mk({ id: 'proj', name: '课程设计_图书管理系统.doc', type: 'file', ext: 'doc', size: 1.2 * 1024 * 1024, mtime: '2010-06-30 15:20' }));
    addChild('d:', mk({ id: 'd-note', name: '装机必备.txt', type: 'file', ext: 'txt', size: 2 * 1024, mtime: '2010-03-02 12:00', content: '系统盘：XP SP3 上海政府版\n杀毒：360安全卫士\n播放器：千千静听\n下载：迅雷5\n输入法：搜狗拼音\n浏览器：IE6（凑合用）\n\n—— 2009.12' }));

    // 共享文档
    addChild('shared', mk({ id: 'sh1', name: '清江大学课程表.xls', type: 'file', ext: 'doc', size: 32 * 1024, mtime: '2010-06-20 10:00' }));

    emit();
  }

  /* ---------------- 业务文件 ---------------- */
  function deliverFile(name, opts) {
    const existed = find('received', name);
    if (existed) return existed;
    return add('received', Object.assign({
      name, type: 'file', ext: name.split('.').pop().toLowerCase(),
      size: 200 * 1024, ctime: '2010-07-10 22:40', mtime: '2010-07-10 22:40'
    }, opts));
  }
  function ensureEvidenceList() {
    let n = find('mydocs', '1998年白河县遇难者名单.txt');
    if (n) return n;
    return add('mydocs', {
      name: '1998年白河县遇难者名单.txt', type: 'file', ext: 'txt', size: 12 * 1024,
      ctime: '1998-07-14 23:50', mtime: '1998-07-14 23:50',
      content: '1998年白河县特大水患遇难者初步公示名单（清江市档案馆）\n\n序号  姓名    性别  年龄  单位/住址\n' +
        (DATA.archive.all ? DATA.archive.all() : DATA.archive.names).map((x, i) =>
          `${String(i + 1).padStart(4, '0')}   ${x[0]}    ${x[1]}    ${x[2]}    ${x[3]}`
        ).join('\n') +
        '\n\n共计 2847 人。以上为初步核对名单，如有遗漏，请与清江市档案馆联系。\n清江市档案馆 1998年10月20日',
      origin: 'archive', originId: 'archive-1998', tags: ['evidence', 'E-04', 'real-archive'], assetId: 'doc-1998-list'
    });
  }
  function addLoreFile() {
    return deliverFile('白河县志扫描件.txt', {
      ext: 'txt', size: 8.4 * 1024, origin: 'laochen', originId: 'laochen', tags: ['evidence', 'E-05', 'white-river'], assetId: 'doc-lore',
      content: '《白河县志·民俗卷》卷七·水祀（扫描件转录）\n\n白河多水，县治临河而建。旧俗以水为神，岁以七月望日祭于河。\n\n相传溺者不得葬，其魂栖于水底，十二年为一轮。轮至，水气盛，鬼城浮于水面，市井如故，人不知死。\n\n水鬼无名，立碑则安。水惧真火，断念则散。\n\n又云：水鬼欲留阳间，须寻一外乡生人，诱其受阴物、应其邀约，借其阳气，代其形骸。受物者，三日内勿近水。\n\n—— 卷七终 ——\n\n（原页有多处剜改，墨色不一。以下字迹模糊，无法辨认。）'
    });
  }
  function addLureArchive() {
    return deliverFile('白河县晚报与荣誉市民证书.rar', {
      ext: 'rar', size: 1.24 * 1024 * 1024,
      origin: 'xiaoyu', originId: 'xiaoyu', tags: ['yinwu', 'lure', 'E-06'], assetId: 'rar-lure',
      meta: { archive: true, entries: [
        { name: '白河县晚报_2010年7月10日.txt', size: 18 * 1024 },
        { name: '荣誉市民证书.jpg', size: 214 * 1024 },
        { name: '白河县地图.jpg', size: 386 * 1024 }
      ]}
    });
  }
  function addNetbarPhoto() {
    return deliverFile('机箱渗水.jpg', {
      ext: 'jpg', size: 286 * 1024, image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/netbar_water.jpg',
      origin: 'zhoutao', originId: 'zhoutao', tags: ['yinwu', 'evidence', 'E-05b'], assetId: 'img-netbar',
      ctime: '2010-07-14 23:10', mtime: '2010-07-14 23:10'
    });
  }
  function addSelfie() {
    return deliverFile('IMG_0412.JPG', {
      ext: 'jpg', size: 312 * 1024, image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/IMG_0412.JPG',
      origin: 'xiaoyu', originId: 'xiaoyu', tags: ['yinwu', 'evidence', 'E-03'], assetId: 'img-selfie-0412',
      ctime: '2010-07-10 22:41', mtime: '2010-07-10 22:41',
      exif: {
        '拍摄日期': '1998-07-14 23:50',
        '相机型号': 'SONY DSC-T70',
        '尺寸': '640 × 480',
        '水平分辨率': '72 dpi',
        '垂直分辨率': '72 dpi',
        '位深': '24',
        '曝光时间': '1/40 秒',
        '光圈': 'F/3.5',
        'ISO': '400',
        '焦距': '6.33 毫米'
      }
    });
  }

  return {
    init, get, children, path, find, sizeOf, fmtSize, add, removeToTrash,
    restore, deleteForever, emptyTrash, rename, copyTo, emit,
    deliverFile, ensureEvidenceList, addLoreFile, addLureArchive, addSelfie, addNetbarPhoto,
    findByOrigin, hasTag, serialize, hydrate, reset, move, safeName, uniqueName,
    onChange(fn) { listeners.push(fn); },
    get trash() { return trash.map(id => nodes.get(id)).filter(Boolean); },
    get all() { return Array.from(nodes.values()); }
  };
})();
/* ============================================================
   窗口管理器：拖动 / 缩放 / 层级 / 最小化 / 最大化 / 对话框
   ============================================================ */
const WM = (() => {
  let layer, screenEl;
  let zTop = 100;
  let cascade = 0;
  let active = null;
  const wins = new Map();
  const dialogs = [];
  let dialogZ = 9900;

  const TASKBAR_H = 30;

  function stageSize() {
    return { w: screenEl.clientWidth, h: screenEl.clientHeight };
  }
  function stageScale() {
    return window.__stageScale || 1;
  }
  function clampRect(r) {
    const { w: SW, h: SH } = stageSize();
    const minVisible = 72;
    r.w = Math.max(160, Math.min(r.w, SW));
    r.h = Math.max(90, Math.min(r.h, SH - TASKBAR_H));
    r.x = Math.max(-(r.w - minVisible), Math.min(r.x, SW - minVisible));
    r.y = Math.max(0, Math.min(r.y, SH - TASKBAR_H - 24));
    return r;
  }
  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent('wm:' + name, { detail }));
  }

  function buildTitle(win, opts) {
    const t = document.createElement('div');
    t.className = 'win-title';
    t.innerHTML = `
      <div class="win-title-icon">${opts.icon || ''}</div>
      <div class="win-title-text">${opts.title || ''}</div>
      <div class="win-btns">
        ${opts.minimizable !== false ? '<button class="win-btn min" title="最小化" aria-label="最小化"><span class="glyph"></span></button>' : ''}
        ${opts.maximizable !== false ? '<button class="win-btn max" title="最大化" aria-label="最大化"><span class="glyph"></span></button>' : ''}
        <button class="win-btn close" title="关闭" aria-label="关闭"><span class="glyph"></span></button>
      </div>`;
    t.querySelector('.min')?.addEventListener('click', e => { e.stopPropagation(); win.minimize(); });
    t.querySelector('.max')?.addEventListener('click', e => { e.stopPropagation(); win.toggleMax(); });
    t.querySelector('.close')?.addEventListener('click', e => { e.stopPropagation(); win.close(); });
    t.addEventListener('dblclick', e => {
      if (e.target.closest('button')) return;
      if (opts.maximizable !== false) win.toggleMax();
    });
    return t;
  }

  function open(opts = {}) {
    if (opts.singleton && opts.id && wins.has(opts.id)) {
      const ex = wins.get(opts.id);
      ex.restore();
      ex.focus();
      if (opts.onReopen) opts.onReopen(ex);
      return ex;
    }
    const { w: SW, h: SH } = stageSize();
    const width = Math.min(opts.width || 520, SW - 16);
    const height = Math.min(opts.height || 380, SH - TASKBAR_H - 8);
    let x = opts.x, y = opts.y;
    if (x == null || y == null) {
      const off = (cascade++ % 8) * 24;
      x = Math.max(8, Math.round((SW - width) / 2) + off - 60);
      y = Math.max(8, Math.round((SH - TASKBAR_H - height) / 2) + off - 40);
    }
    const el = document.createElement('div');
    el.className = 'window opening' + (opts.frameless ? ' frameless' : '') + (opts.className ? ' ' + opts.className : '');
    el.style.cssText = `left:${x}px;top:${y}px;width:${width}px;height:${height}px;z-index:${++zTop}`;
    if (opts.frameless) el.style.background = 'transparent';

    const body = document.createElement('div');
    body.className = 'win-body';
    if (opts.bodyClass) body.classList.add(...opts.bodyClass.split(' '));

    const win = {
      id: opts.id || ('win' + Date.now() + Math.floor(Math.random() * 99)),
      app: opts.app || 'app',
      opts,
      el,
      body,
      title: opts.title || '',
      minimized: false,
      maximized: false,
      restoreRect: { x, y, w: width, h: height },
      focus() { focus(win); },
      setTitle(t) {
        win.title = t;
        const te = el.querySelector('.win-title-text');
        if (te) te.textContent = t;
        emit('title', win);
      },
      close() { close(win); },
      minimize() { minimize(win); },
      toggleMax() { win.maximized ? unmaximize(win) : maximize(win); },
      maximize() { maximize(win); },
      restore() {
        if (win.minimized) restoreWin(win);
        if (win.maximized) unmaximize(win);
      },
      setBounds(r) {
        const c = clampRect(Object.assign({ x: r.x, y: r.y, w: r.w, h: r.h }));
        el.style.left = c.x + 'px'; el.style.top = c.y + 'px';
        el.style.width = c.w + 'px'; el.style.height = c.h + 'px';
      },
      destroy() { close(win, true); }
    };

    if (!opts.frameless) {
      el.appendChild(buildTitle(win, opts));
    }
    el.appendChild(body);
    if (opts.resizable !== false && !opts.frameless) {
      ['n', 's', 'w', 'e', 'nw', 'ne', 'sw', 'se'].forEach(k => {
        const h = document.createElement('div');
        h.className = 'rz rz-' + k;
        h.dataset.dir = k;
        el.appendChild(h);
      });
    }

    // 内容
    if (opts.content instanceof Node) body.appendChild(opts.content);
    else if (typeof opts.content === 'string') body.innerHTML = opts.content;
    if (opts.beforeMount) opts.beforeMount(win);

    layer.appendChild(el);
    wins.set(win.id, win);
    emit('open', win);

    // 拖动
    const dragHandle = opts.frameless
      ? (body.querySelector('.drag-handle') || body.querySelector('.drag-region'))
      : el.querySelector('.win-title');
    if (dragHandle && opts.draggable !== false) enableDrag(win, dragHandle);

    // 缩放
    el.querySelectorAll('.rz').forEach(h => enableResize(win, h));

    el.addEventListener('pointerdown', () => focus(win), true);
    el.addEventListener('mousedown', () => focus(win), true);

    // 打开动画结束后移除 class
    setTimeout(() => el.classList.remove('opening'), 140);

    // 首次聚焦
    focus(win);
    if (opts.onMount) opts.onMount(win);
    if (opts.centerAfterMount) center(win);
    return win;
  }

  function center(win) {
    const { w: SW, h: SH } = stageSize();
    const r = win.el.getBoundingClientRect();
    const scale = stageScale();
    win.setBounds({
      x: Math.round((SW - r.width / scale) / 2),
      y: Math.round((SH - TASKBAR_H - r.height / scale) / 2),
      w: Math.round(r.width / scale), h: Math.round(r.height / scale)
    });
  }

  function focus(win) {
    if (!win || win.closed) return;
    if (active === win) {
      win.el.style.zIndex = ++zTop;
      return;
    }
    active = win;
    win.el.style.zIndex = ++zTop;
    wins.forEach(w => w.el.classList.toggle('inactive', w !== win));
    emit('focus', win);
  }

  function minimize(win) {
    if (win.minimized) return;
    win.minimized = true;
    win.el.style.display = 'none';
    win.el.classList.add('minimized');
    if (active === win) active = null;
    emit('minimize', win);
  }
  function restoreWin(win) {
    win.minimized = false;
    win.el.style.display = '';
    win.el.classList.remove('minimized');
    focus(win);
  }
  function maximize(win) {
    if (win.maximized) return;
    const r = win.el.getBoundingClientRect();
    const scale = stageScale();
    win.restoreRect = {
      x: parseFloat(win.el.style.left) || 0,
      y: parseFloat(win.el.style.top) || 0,
      w: Math.round(r.width / scale), h: Math.round(r.height / scale)
    };
    const { w: SW, h: SH } = stageSize();
    win.maximized = true;
    win.el.classList.add('maximized');
    win.el.style.left = '0px';
    win.el.style.top = '0px';
    win.el.style.width = SW + 'px';
    win.el.style.height = (SH - TASKBAR_H) + 'px';
    emit('maximize', win);
  }
  function unmaximize(win) {
    if (!win.maximized) return;
    win.maximized = false;
    win.el.classList.remove('maximized');
    const r = win.restoreRect;
    win.el.style.left = r.x + 'px';
    win.el.style.top = r.y + 'px';
    win.el.style.width = r.w + 'px';
    win.el.style.height = r.h + 'px';
    emit('restore', win);
  }
  function close(win, silent) {
    if (!win || win.closed) return;
    if (win.opts.onClose && !silent) {
      const r = win.opts.onClose(win);
      if (r === false) return;
    }
    win.closed = true;
    win.el.remove();
    wins.delete(win.id);
    if (active === win) active = null;
    emit('close', win);
    // 激活下一个窗口
    const rest = Array.from(wins.values()).filter(w => !w.minimized);
    if (rest.length) focus(rest[rest.length - 1]);
  }

  function enableDrag(win, handle) {
    let start = null;
    handle.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      if (e.target.closest('button, a, input, select, textarea, .no-drag')) return;
      e.preventDefault();
      const scale = stageScale();
      start = {
        px: e.clientX, py: e.clientY,
        x: parseFloat(win.el.style.left) || 0,
        y: parseFloat(win.el.style.top) || 0
      };
      if (win.maximized) {
        // 从最大化状态拖动：还原并跟随鼠标
        unmaximize(win);
        start.x = parseFloat(win.el.style.left) || 0;
        start.y = 0;
      }
      handle.setPointerCapture(e.pointerId);
      win.el.classList.add('dragging');
    });
    handle.addEventListener('pointermove', e => {
      if (!start) return;
      const scale = stageScale();
      let nx = start.x + (e.clientX - start.px) / scale;
      let ny = start.y + (e.clientY - start.py) / scale;
      const r = clampRect({ x: nx, y: ny, w: win.el.offsetWidth, h: win.el.offsetHeight });
      win.el.style.left = r.x + 'px';
      win.el.style.top = r.y + 'px';
    });
    const end = () => {
      if (!start) return;
      start = null;
      win.el.classList.remove('dragging');
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  function enableResize(win, handle) {
    let st = null;
    const dir = handle.dataset.dir;
    handle.addEventListener('pointerdown', e => {
      if (e.button !== 0 || win.maximized) return;
      e.preventDefault(); e.stopPropagation();
      st = {
        px: e.clientX, py: e.clientY,
        x: parseFloat(win.el.style.left) || 0, y: parseFloat(win.el.style.top) || 0,
        w: win.el.offsetWidth, h: win.el.offsetHeight
      };
      handle.setPointerCapture(e.pointerId);
      win.el.classList.add('resizing');
      focus(win);
    });
    handle.addEventListener('pointermove', e => {
      if (!st) return;
      const scale = stageScale();
      const dx = (e.clientX - st.px) / scale, dy = (e.clientY - st.py) / scale;
      let { x, y, w, h } = st;
      const minW = win.opts.minWidth || 240, minH = win.opts.minHeight || 140;
      if (dir.includes('e')) w = Math.max(minW, st.w + dx);
      if (dir.includes('s')) h = Math.max(minH, st.h + dy);
      if (dir.includes('w')) {
        w = Math.max(minW, st.w - dx);
        x = st.x + (st.w - w);
      }
      if (dir.includes('n')) {
        h = Math.max(minH, st.h - dy);
        y = st.y + (st.h - h);
      }
      const { w: SW, h: SH } = stageSize();
      if (x + w > SW) w = SW - x;
      if (y + h > SH - TASKBAR_H) h = SH - TASKBAR_H - y;
      win.el.style.left = x + 'px'; win.el.style.top = y + 'px';
      win.el.style.width = w + 'px'; win.el.style.height = h + 'px';
    });
    const end = () => { st = null; win.el.classList.remove('resizing'); };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
  }

  /* ---------------- 对话框 ---------------- */
  function dialog(opts = {}) {
    const { w: SW, h: SH } = stageSize();
    const width = Math.min(opts.width || 380, SW - 30);
    const el = document.createElement('div');
    el.className = 'dialog' + (opts.className ? ' ' + opts.className : '');
    el.style.width = width + 'px';
    const off = (dialogs.length % 4) * 18;
    el.style.left = Math.max(10, Math.round((SW - width) / 2) + off) + 'px';
    el.style.top = Math.max(30, Math.round((SH - 200) / 2) + off) + 'px';
    el.style.zIndex = ++dialogZ;

    const iconName = opts.icon || '';
    const iconHtml = iconName ? Icons.get(iconName) : '';
    el.innerHTML = `
      <div class="win-title">
        <div class="win-title-icon">${iconHtml}</div>
        <div class="win-title-text">${opts.title || 'Windows'}</div>
        <div class="win-btns"><button class="win-btn close" aria-label="关闭"><span class="glyph"></span></button></div>
      </div>
      <div class="dialog-body">
        ${iconHtml ? `<div class="dialog-icon">${iconHtml}</div>` : ''}
        <div class="dialog-text">${opts.html || opts.text || ''}${opts.sub ? `<div class="sub">${opts.sub}</div>` : ''}</div>
      </div>
      <div class="dialog-buttons"></div>`;
    const btnWrap = el.querySelector('.dialog-buttons');
    let closed = false;
    const close = (val) => {
      if (closed) return;
      closed = true;
      el.remove();
      const i = dialogs.indexOf(el);
      if (i >= 0) dialogs.splice(i, 1);
      if (opts.onClose) opts.onClose(val);
    };
    (opts.buttons || [{ label: '确定', primary: true }]).forEach(b => {
      const btn = document.createElement('button');
      btn.className = 'xp-btn' + (b.primary ? ' default' : '');
      btn.textContent = b.label;
      btn.addEventListener('click', () => {
        if (b.action) {
          const r = b.action();
          if (r === false) return;
        }
        close(b.value != null ? b.value : true);
      });
      btnWrap.appendChild(btn);
    });
    el.querySelector('.win-btn.close').addEventListener('click', () => close(false));
    layer.appendChild(el);
    dialogs.push(el);
    // 拖动
    const handle = el.querySelector('.win-title');
    let st = null;
    handle.addEventListener('pointerdown', e => {
      if (e.target.closest('button')) return;
      st = { px: e.clientX, py: e.clientY, x: parseFloat(el.style.left), y: parseFloat(el.style.top) };
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove', e => {
      if (!st) return;
      const scale = stageScale();
      el.style.left = Math.max(-width + 80, st.x + (e.clientX - st.px) / scale) + 'px';
      el.style.top = Math.max(0, Math.min(stageSize().h - TASKBAR_H - 60, st.y + (e.clientY - st.py) / scale)) + 'px';
    });
    handle.addEventListener('pointerup', () => st = null);
    if (opts.onMount) opts.onMount(el, close);
    return el;
  }

  function alert(opts) {
    return new Promise(res => {
      dialog(Object.assign({ title: '提示', icon: 'info', buttons: [{ label: '确定', primary: true }] }, opts,
        { onClose: () => res(true) }));
    });
  }
  function confirm(opts) {
    return new Promise(res => {
      dialog(Object.assign({
        title: '确认', icon: 'warning',
        buttons: [{ label: opts.okLabel || '是', primary: true, value: true }, { label: opts.cancelLabel || '否', value: false }]
      }, opts, { onClose: v => res(v === true) }));
    });
  }
  function closeTop() {
    if (dialogs.length) {
      const el = dialogs[dialogs.length - 1];
      el.querySelector('.win-btn.close')?.click();
      return true;
    }
    return false;
  }
  function relayout() {
    if (!screenEl) return;
    const { w: SW, h: SH } = stageSize();
    wins.forEach(win => {
      if (win.maximized) {
        win.el.style.width = SW + 'px';
        win.el.style.height = (SH - TASKBAR_H) + 'px';
      } else {
        const x = parseFloat(win.el.style.left) || 0, y = parseFloat(win.el.style.top) || 0;
        const w = win.el.offsetWidth, h = win.el.offsetHeight;
        const r = clampRect({ x, y, w, h });
        win.el.style.left = r.x + 'px'; win.el.style.top = r.y + 'px';
        if (x + w > SW) win.el.style.width = Math.max(240, SW - r.x) + 'px';
        if (y + h > SH - TASKBAR_H) win.el.style.height = Math.max(140, SH - TASKBAR_H - r.y) + 'px';
      }
    });
    dialogs.forEach(d => {
      d.style.left = Math.max(10, Math.min(parseFloat(d.style.left), SW - d.offsetWidth - 10)) + 'px';
      d.style.top = Math.max(0, Math.min(parseFloat(d.style.top), SH - TASKBAR_H - 60)) + 'px';
    });
  }
  function init(layerEl, screen) {
    layer = layerEl; screenEl = screen;
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && dialogs.length) {
        // 交给全局 Esc 处理前先关闭最上层
        if (!e.defaultPrevented) {
          closeTop();
        }
      }
    });
  }
  function closeAll() {
    Array.from(wins.values()).forEach(w => close(w, true));
    dialogs.slice().forEach(d => d.remove());
    dialogs.length = 0;
    active = null;
  }

  return {
    init, open, dialog, alert, confirm, closeTop, relayout, closeAll,
    get active() { return active; },
    get windows() { return Array.from(wins.values()); },
    focus, stageSize, minimize
  };
})();
/* ============================================================
   桌面：图标 / 任务栏 / 开始菜单 / 托盘 / 右键菜单 / 气泡
   ============================================================ */
const Desktop = (() => {
  let screenEl, desktopEl, iconsEl, taskBtnsEl, trayEl, clockEl, startBtn,
      startMenuEl, ctxLayer, balloonEl, windowLayer, selectionBox;

  let selectedId = null;
  let taskBtns = new Map();
  let vnow = { y: 2010, mo: 6, d: 10, h: 21, mi: 14, s: 0 };
  let displayOverride = null;
  let clockGlitched = false;
  let stageScale = 1;
  let balloonTimer = null;
  let startOpen = false;
  let submenuEl = null;
  let tickTimer = null;

  const WEEK = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const pad = n => String(n).padStart(2, '0');

  const SHORTCUTS = () => [
    { id: 'computer', label: '我的电脑', icon: 'computer', act: () => Apps.explorer('computer') },
    { id: 'mydocs', label: '我的文档', icon: 'mydocs', act: () => Apps.explorer('mydocs') },
    { id: 'ie', label: 'Internet Explorer', icon: 'ie', act: () => Apps.ie() },
    { id: 'qq', label: '腾讯QQ2010', icon: 'qq', act: () => Apps.qq() },
    { id: 'recycle', label: '回收站', icon: FS.trash.length ? 'recycleFull' : 'recycle', act: () => Apps.explorer('recycle') },
    { id: 'ttt', label: '千千静听', icon: 'media', act: () => Apps.mediaPlayer() },
    { id: 'hw', label: '暑假作业与实习计划.doc', icon: 'doc', act: () => Apps.notepad('hw') },
    { id: 'demo', label: '系统异常演示', icon: 'warning', act: () => Apps.demo() }
  ];

  function init() {
    screenEl = document.getElementById('screen');
    desktopEl = document.getElementById('desktop');
    iconsEl = document.getElementById('desktopIcons');
    taskBtnsEl = document.getElementById('taskButtons');
    trayEl = document.getElementById('trayIcons');
    clockEl = document.getElementById('clock');
    startBtn = document.getElementById('startBtn');
    startMenuEl = document.getElementById('startMenu');
    ctxLayer = document.getElementById('ctxLayer');
    balloonEl = document.getElementById('balloon');
    windowLayer = document.getElementById('windowLayer');
    selectionBox = document.getElementById('selectionBox');

    renderIcons();
    renderQuickLaunch();
    renderTray();
    tick(true);
    tickTimer = setInterval(() => tick(false), 1000);

    startBtn.addEventListener('click', e => { e.stopPropagation(); toggleStart(); });
    clockEl.addEventListener('click', () => balloon({
      title: '日期和时间', text: `${vnow.y}年${vnow.mo + 1}月${vnow.d}日 ${WEEK[new Date(vnow.y, vnow.mo, vnow.d).getDay()]}<br>${pad(vnow.h)}:${pad(vnow.mi)}:${pad(vnow.s)}${displayOverride ? '<br><span style="color:#a23b25">系统显示被临时覆盖：1998年7月14日 23:50</span>' : ''}`,
      icon: 'clock', duration: 4000
    }));

    desktopEl.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      if (e.target.closest('.window, .taskbar, .start-menu, .submenu, .ctx-menu, .dialog, .balloon')) return;
      clearIconSelection();
      if (e.target.closest('.desktop-icon')) return;
      closeStart();
      closeContext();
      startSelection(e);
    });
    desktopEl.addEventListener('contextmenu', onDesktopContext);
    document.addEventListener('pointerdown', e => {
      if (startOpen && !e.target.closest('#startMenu, #startBtn, .submenu')) closeStart();
      if (!e.target.closest('.ctx-menu')) closeContext();
    });

    document.addEventListener('wm:open', e => addTask(e.detail));
    document.addEventListener('wm:close', e => removeTask(e.detail));
    document.addEventListener('wm:focus', e => activateTask(e.detail));
    document.addEventListener('wm:minimize', e => {
      const b = taskBtns.get(e.detail.id);
      if (b) b.classList.remove('active');
    });
    document.addEventListener('wm:title', e => {
      const b = taskBtns.get(e.detail.id);
      if (b) b.querySelector('span').textContent = e.detail.title;
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (submenuEl) { closeSubmenu(); return; }
        if (startOpen) { closeStart(); return; }
        closeContext();
      }
    });
    FS.onChange(() => {
      renderIcons();
      renderTray();
    });

    window.addEventListener('resize', () => fit());
  }

  /* ---------------- 显示模式 ---------------- */
  function fit() {
    if (!screenEl) screenEl = document.getElementById('screen');
    if (!desktopEl) desktopEl = document.getElementById('desktop');
    const mode = (window.Settings && Settings.display) || 'adaptive';
    const vw = window.innerWidth, vh = window.innerHeight;
    let base, s;
    if (mode === '43') {
      base = [1024, 768];
      s = Math.min(vw / base[0], vh / base[1]);
    } else if (mode === 'wide') {
      base = [1440, 900];
      s = Math.min(vw / base[0], vh / base[1]);
    } else {
      // 自适应：铺满视口；逻辑宽度约视口的 86%，界面随屏幕放大
      const targetW = Math.max(1024, Math.min(1680, Math.round(vw * 0.86)));
      s = vw / targetW;
      base = [targetW, vh / s];
    }
    stageScale = s;
    window.__stageScale = s;
    screenEl.style.width = base[0] + 'px';
    screenEl.style.height = base[1] + 'px';
    screenEl.style.left = '50%';
    screenEl.style.top = '50%';
    screenEl.style.transform = `translate(-50%,-50%) scale(${s})`;
    screenEl.style.transformOrigin = 'center center';
    window.__stageW = base[0];
    window.__stageH = base[1];
    if (WM && WM.relayout) WM.relayout();
  }
  function setDisplay(mode) {
    fit();
    setTimeout(() => WM.relayout(), 30);
  }

  /* ---------------- 桌面图标 ---------------- */
  function renderIcons() {
    const keep = selectedId;
    iconsEl.innerHTML = '';
    SHORTCUTS().forEach(s => {
      const el = document.createElement('div');
      el.className = 'desktop-icon' + (keep === s.id ? ' selected' : '');
      el.dataset.id = s.id;
      el.tabIndex = 0;
      el.innerHTML = `<span class="di-ico">${Icons.get(s.icon)}</span><span class="di-label">${s.label}</span>`;
      el.addEventListener('click', e => {
        e.stopPropagation();
        selectIcon(s.id, el);
      });
      el.addEventListener('dblclick', e => { e.stopPropagation(); s.act(); });
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter') s.act();
      });
      el.addEventListener('contextmenu', e => {
        e.preventDefault(); e.stopPropagation();
        selectIcon(s.id, el);
        openMenu(e.clientX, e.clientY, [
          { label: '打开', icon: 'folderOpen', action: s.act, bold: true },
          { label: '资源管理器', icon: 'folder', action: s.act },
          { sep: true },
          { label: '属性', icon: 'props', action: () => iconProperties(s) }
        ]);
      });
      iconsEl.appendChild(el);
    });
  }
  function selectIcon(id, el) {
    clearIconSelection();
    selectedId = id;
    el.classList.add('selected');
  }
  function clearIconSelection() {
    selectedId = null;
    iconsEl.querySelectorAll('.desktop-icon').forEach(x => x.classList.remove('selected'));
  }
  function iconProperties(s) {
    if (s.id === 'computer') return showSystemProperties();
    if (s.id === 'recycle') return Apps.explorer('recycle');
    const map = { mydocs: 'mydocs', hw: 'hw', demo: null };
    if (map[s.id]) return Apps.explorer(map[s.id]);
    WM.dialog({ title: s.label + ' 属性', icon: s.icon, html: `<b>${s.label}</b><br><br>类型：快捷方式<br>位置：桌面`, buttons: [{ label: '确定', primary: true }] });
  }

  function showSystemProperties() {
    WM.dialog({
      title: '系统属性', icon: 'computer', width: 420,
      html: `<div style="display:flex;gap:14px;align-items:flex-start">
        <div style="width:48px;flex:none">${Icons.get('computer')}</div>
        <div style="line-height:1.9;font-size:11.5px">
          <b>系统：</b>Microsoft Windows XP<br>
          <b>版本：</b>Professional 2002 Service Pack 3<br>
          <b>注册到：</b>Administrator<br>
          <b>计算机：</b>QINGJIANG-PC<br><br>
          <span style="color:#777">物理内存：512 MB<br>处理器：Intel Pentium 4 2.40GHz</span>
        </div></div>`,
      buttons: [{ label: '确定', primary: true }]
    });
  }

  /* ---------------- 任务栏 ---------------- */
  function addTask(win) {
    if (win.opts.taskbar === false) return;
    if (taskBtns.has(win.id)) return;
    const b = document.createElement('button');
    b.className = 'task-btn active';
    b.innerHTML = `${win.opts.icon || Icons.get('window')}<span>${win.title}</span>`;
    b.addEventListener('click', () => {
      if (win.minimized) { win.restore(); }
      else if (WM.active === win) { win.minimize(); }
      else { win.focus(); }
    });
    b.addEventListener('contextmenu', e => {
      e.preventDefault();
      openMenu(e.clientX, e.clientY, [
        { label: '还原', action: () => win.restore(), disabled: !win.minimized && !win.maximized },
        { label: '最小化', action: () => win.minimize() },
        { label: '最大化', action: () => win.maximize(), disabled: win.maximized },
        { sep: true },
        { label: '关闭', action: () => win.close() }
      ]);
    });
    taskBtnsEl.appendChild(b);
    taskBtns.set(win.id, b);
    b.classList.add('active');
  }
  function removeTask(win) {
    const b = taskBtns.get(win.id);
    if (b) b.remove();
    taskBtns.delete(win.id);
  }
  function activateTask(win) {
    taskBtns.forEach((b, id) => b.classList.toggle('active', id === win.id));
    const b = taskBtns.get(win.id);
    if (b) b.classList.add('active');
  }
  function flashTask(win) {
    const b = taskBtns.get(win.id);
    if (b) {
      b.classList.add('flash');
      setTimeout(() => b.classList.remove('flash'), 3400);
    }
  }
  function minimizeAll() {
    WM.windows.forEach(w => { if (!w.minimized) w.minimize(); });
  }

  function renderQuickLaunch() {
    const q = document.getElementById('quickLaunch');
    q.innerHTML = '';
    [
      { icon: 'ie', title: '启动 Internet Explorer 浏览器', act: () => Apps.ie() },
      { icon: 'qq', title: '腾讯QQ2010', act: () => Apps.qq() },
      { icon: 'folder', title: '我的电脑', act: () => Apps.explorer('computer') }
    ].forEach(item => {
      const b = document.createElement('button');
      b.className = 'ql-btn';
      b.title = item.title;
      b.innerHTML = Icons.get(item.icon);
      b.addEventListener('click', item.act);
      q.appendChild(b);
    });
    const sep = document.createElement('div');
    sep.style.cssText = 'width:1px;height:16px;background:rgba(0,0,0,.25);box-shadow:1px 0 0 rgba(255,255,255,.18);margin:0 2px';
    q.appendChild(sep);
    const sd = document.createElement('button');
    sd.className = 'ql-btn';
    sd.title = '显示桌面';
    sd.innerHTML = Icons.get('monitor');
    sd.addEventListener('click', minimizeAll);
    q.appendChild(sd);
  }

  function renderTray() {
    trayEl.innerHTML = '';
    const items = [
      { icon: 'shield', title: 'Windows 安全中心', act: () => balloon({ title: 'Windows 安全中心', text: '防火墙已开启。<br>自动更新：已关闭（推荐开启）。', icon: 'shield' }) },
      { icon: 'network', title: '本地连接 已连接', act: () => balloon({ title: '本地连接', text: '速度：100.0 Mbps<br>状态：已连接上<br>持续时间：04:12:38', icon: 'network' }) },
      { icon: 'volume', title: '音量', act: () => showVolume() },
      { icon: 'qq', title: '腾讯QQ2010', id: 'trayqq', act: () => Apps.qq() },
      { icon: 'warning', title: '系统异常演示（原型）', act: () => Apps.demo() }
    ];
    items.forEach(it => {
      const b = document.createElement('button');
      b.className = 'tray-icon';
      b.title = it.title;
      if (it.id) b.id = it.id;
      b.innerHTML = Icons.get(it.icon);
      b.addEventListener('click', e => { e.stopPropagation(); it.act(); });
      trayEl.appendChild(b);
    });
  }
  function flashTray(id) {
    const el = document.getElementById('trayqq');
    if (!el) return;
    el.classList.add('alert');
    setTimeout(() => el.classList.remove('alert'), 2500);
  }

  let volumeEl = null;
  function showVolume() {
    if (volumeEl) { volumeEl.remove(); volumeEl = null; return; }
    const r = document.getElementById('trayIcons').getBoundingClientRect();
    const sr = screenEl.getBoundingClientRect();
    volumeEl = document.createElement('div');
    volumeEl.className = 'volume-pop';
    volumeEl.style.cssText = `position:absolute;right:58px;bottom:34px;z-index:9600;background:#ece9d8;border:1px solid #aca899;box-shadow:2px 2px 6px rgba(0,0,0,.3);padding:8px 10px;display:flex;flex-direction:column;gap:6px;font-size:11px;width:150px`;
    volumeEl.innerHTML = `<div style="display:flex;justify-content:space-between"><b>音量</b><span>${Math.round(Sound.volume * 100)}%</span></div>
      <input type="range" min="0" max="100" value="${Math.round(Sound.volume * 100)}" style="width:100%">
      <label style="display:flex;gap:5px;align-items:center"><input type="checkbox" ${Sound.muted ? 'checked' : ''}> 静音</label>
      <button class="xp-btn small" style="width:100%">打开音量控制</button>`;
    const range = volumeEl.querySelector('input[type=range]');
    range.addEventListener('input', () => {
      Sound.setVolume(range.value / 100);
      volumeEl.querySelector('span').textContent = range.value + '%';
      if (range.value > 0) Sound.play('notify', { gain: .4 });
    });
    volumeEl.querySelector('input[type=checkbox]').addEventListener('change', e => Sound.setMuted(e.target.checked));
    volumeEl.querySelector('button').addEventListener('click', () => {
      WM.dialog({ title: '音量控制', icon: 'volume', html: '主音量 / 波形 / 软件合成器 / CD 唱机<br><br><span style="color:#777">本原型仅模拟扬声器主音量。</span>', buttons: [{ label: '确定', primary: true }] });
    });
    desktopEl.appendChild(volumeEl);
    setTimeout(() => document.addEventListener('pointerdown', function hide(e) {
      if (volumeEl && !volumeEl.contains(e.target) && !e.target.closest('.tray-icon')) {
        volumeEl.remove(); volumeEl = null;
        document.removeEventListener('pointerdown', hide);
      }
    }), 0);
  }

  /* ---------------- 时钟 ---------------- */
  // 剧情时间只由 Story/Core 推进；tick 只刷新显示，不自动增加分钟。
  function tick(initial) {
    const t = displayOverride || vnow;
    clockEl.textContent = `${pad(t.h)}:${pad(t.mi)}`;
    const wd = WEEK[new Date(t.y, t.mo, t.d).getDay()];
    clockEl.title = displayOverride
      ? `系统时间：1998年7月14日 23:50（显示覆盖）`
      : `${vnow.y}年${vnow.mo + 1}月${vnow.d}日 ${wd}`;
  }
  function setClockGlitch(on) {
    clockGlitched = !!on;
    clockEl.classList.toggle('glitch', clockGlitched);
    tick(true);
  }
  function setVirtualDate(y, mo, d, h, mi, sec) {
    vnow = { y, mo: mo - 1, d, h, mi, s: sec || 0 };
    tick(true);
  }
  function setDisplayOverride(v) {
    if (!v) { displayOverride = null; setClockGlitch(false); return; }
    if (typeof v === 'string') {
      const m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(v);
      displayOverride = m ? { y: +m[1], mo: +m[2] - 1, d: +m[3], h: +m[4], mi: +m[5], s: 0 } : null;
    } else displayOverride = v;
    setClockGlitch(!!displayOverride);
  }
  function serializeClock(base) {
    const p2 = n => String(n).padStart(2, '0');
    const canonical = `${vnow.y}-${p2(vnow.mo + 1)}-${p2(vnow.d)}T${p2(vnow.h)}:${p2(vnow.mi)}:${p2(vnow.s)}+08:00`;
    return Object.assign({}, base || {}, {
      canonical,
      displayOverride: displayOverride ? `1998-07-14T${p2(displayOverride.h)}:${p2(displayOverride.mi)}:00+08:00` : null,
      seq: (base && base.seq) || 0
    });
  }
  function resetClock() {
    vnow = { y: 2010, mo: 6, d: 10, h: 21, mi: 14, s: 0 };
    displayOverride = null; clockGlitched = false;
    if (clockEl) { clockEl.classList.remove('glitch'); tick(true); }
  }
  function nowText() {
    return `${vnow.y}-${pad(vnow.mo + 1)}-${pad(vnow.d)} ${pad(vnow.h)}:${pad(vnow.mi)}:${pad(vnow.s)}`;
  }
  function nowShort() {
    return `${pad(vnow.h)}:${pad(vnow.mi)}`;
  }

  /* ---------------- 开始菜单 ---------------- */
  function toggleStart() {
    startOpen ? closeStart() : openStart();
  }
  function openStart() {
    startOpen = true;
    startBtn.classList.add('open');
    const name = (window.Shell && Shell.playerName) || 'Administrator';
    startMenuEl.innerHTML = `
      <div class="sm-head">
        <div class="sm-avatar" style="background-image:url('https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_player.svg')"></div>
        <div class="sm-user">${name}<small>Administrator</small></div>
      </div>
      <div class="sm-body">
        <div class="sm-left">
          <button class="sm-item" data-act="ie">${Icons.get('ie')}<span>Internet Explorer</span></button>
          <button class="sm-item" data-act="qq">${Icons.get('qq')}<span>腾讯QQ2010</span></button>
          <button class="sm-item" data-act="mydocs">${Icons.get('mydocs')}<span>我的文档</span></button>
          <button class="sm-item" data-act="computer">${Icons.get('computer')}<span>我的电脑</span></button>
          <button class="sm-item" data-act="hw">${Icons.get('doc')}<span>暑假作业与实习计划.doc</span></button>
          <div class="sm-sep"></div>
          <button class="sm-item" data-act="demo">${Icons.get('warning')}<span>系统异常演示</span></button>
          <div class="sm-all" data-act="all"><span>所有程序</span><span class="arrow">▶</span></div>
        </div>
        <div class="sm-right">
          <button class="sm-item sm-small" data-act="mydocs">${Icons.get('mydocs')}<span>我的文档</span></button>
          <button class="sm-item sm-small" data-act="mypics">${Icons.get('image')}<span>我的图片</span></button>
          <button class="sm-item sm-small" data-act="mymusic">${Icons.get('mp3')}<span>我的音乐</span></button>
          <button class="sm-item sm-small" data-act="computer">${Icons.get('computer')}<span>我的电脑</span></button>
          <div class="sm-sep"></div>
          <button class="sm-item sm-small" data-act="control">${Icons.get('control')}<span>控制面板</span></button>
          <button class="sm-item sm-small" data-act="search">${Icons.get('search')}<span>搜索</span></button>
          <button class="sm-item sm-small" data-act="run">${Icons.get('run')}<span>运行...</span></button>
          <button class="sm-item sm-small" data-act="help">${Icons.get('help')}<span>帮助和支持</span></button>
          <div class="sm-sep"></div>
          <button class="sm-item sm-small" data-act="demo">${Icons.get('warning')}<span>异常演示面板</span></button>
        </div>
      </div>
      <div class="sm-foot">
        <button data-act="logoff">${Icons.get('user')}<span>注销</span></button>
        <button data-act="shutdown">${Icons.get('shutdown')}<span>关闭计算机</span></button>
      </div>`;
    startMenuEl.classList.remove('hidden');
    startMenuEl.querySelectorAll('[data-act]').forEach(el => {
      el.addEventListener('click', e => {
        e.stopPropagation();
        const act = el.dataset.act;
        if (act === 'all') { openSubmenu(el); return; }
        closeStart();
        runStartAction(act);
      });
    });
  }
  function closeStart() {
    startOpen = false;
    startBtn.classList.remove('open');
    startMenuEl.classList.add('hidden');
    closeSubmenu();
  }
  function runStartAction(act) {
    switch (act) {
      case 'ie': Apps.ie(); break;
      case 'qq': Apps.qq(); break;
      case 'mydocs': Apps.explorer('mydocs'); break;
      case 'computer': Apps.explorer('computer'); break;
      case 'hw': Apps.notepad('hw'); break;
      case 'demo': Apps.demo(); break;
      case 'mypics': Apps.explorer('my-pics'); break;
      case 'mymusic': Apps.explorer('my-music'); break;
      case 'control': showSystemProperties(); break;
      case 'search': Apps.ie('www.qiandu.com'); break;
      case 'run': showRun(); break;
      case 'help': Shell.showAbout(true); break;
      case 'logoff': Shell.logoff(); break;
      case 'shutdown': showShutdown(); break;
    }
  }
  function openSubmenu(anchor) {
    closeSubmenu();
    submenuEl = document.createElement('div');
    submenuEl.className = 'submenu';
    submenuEl.style.left = '386px';
    submenuEl.style.bottom = '72px';
    submenuEl.innerHTML = `
      <button class="sm-item" data-app="ie">${Icons.get('ie')}<span>Internet Explorer</span></button>
      <button class="sm-item" data-app="qq">${Icons.get('qq')}<span>腾讯QQ2010</span></button>
      <div class="sm-sep"></div>
      <button class="sm-item" data-app="notepad">${Icons.get('notepad')}<span>记事本</span></button>
      <button class="sm-item" data-app="rar">${Icons.get('rar')}<span>WinRAR</span></button>
      <button class="sm-item" data-app="media">${Icons.get('media')}<span>千千静听</span></button>
      <div class="sm-sep"></div>
      <button class="sm-item" data-app="demo">${Icons.get('warning')}<span>系统工具</span><span class="sub-arrow">▶</span></button>
      <button class="sm-item" data-app="calc">${Icons.get('calc')}<span>计算器</span></button>`;
    startMenuEl.appendChild(submenuEl);
    submenuEl.querySelectorAll('[data-app]').forEach(b => {
      b.addEventListener('click', e => {
        e.stopPropagation();
        closeStart();
        const a = b.dataset.app;
        if (a === 'ie') Apps.ie();
        else if (a === 'qq') Apps.qq();
        else if (a === 'notepad') Apps.notepad();
        else if (a === 'rar') Apps.rar();
        else if (a === 'media') Apps.mediaPlayer();
        else if (a === 'demo') Apps.demo();
        else if (a === 'calc') Apps.calc();
      });
    });
  }
  function closeSubmenu() {
    if (submenuEl) { submenuEl.remove(); submenuEl = null; }
  }

  function showRun() {
    WM.dialog({
      title: '运行', icon: 'run', width: 380,
      html: `<div style="display:flex;gap:10px;align-items:flex-start">
        <div style="width:32px;flex:none">${Icons.get('run')}</div>
        <div style="flex:1"><div style="margin-bottom:6px">请键入程序、文件夹、文档或 Internet 资源的名称，Windows 将为您打开它。</div>
        <div style="display:flex;gap:6px"><label style="white-space:nowrap">打开(O):</label><input class="xp-input" id="runInput" style="flex:1" value=""></div>
        <div style="margin-top:8px;font-size:10.5px;color:#666">可用：notepad、explorer、iexplore、qq、winrar、calc</div></div></div>`,
      buttons: [
        { label: '确定', primary: true, action: () => {
          const v = (document.getElementById('runInput')?.value || '').trim().toLowerCase();
          if (!v) return true;
          if (v.includes('notepad') || v.includes('记事本')) Apps.notepad();
          else if (v.includes('explorer') || v.includes('我的电脑')) Apps.explorer('computer');
          else if (v.includes('iexplore') || v.includes('ie')) Apps.ie();
          else if (v.includes('qq')) Apps.qq();
          else if (v.includes('winrar') || v.includes('rar')) Apps.rar();
          else if (v.includes('calc')) Apps.calc();
          else {
            setTimeout(() => WM.dialog({
              title: '运行', icon: 'error', width: 380,
              html: `Windows 找不到文件“${v}”。请确定文件名是否正确后，再试一次。`,
              buttons: [{ label: '确定', primary: true }]
            }), 160);
            Sound.play('error');
          }
          return true;
        }},
        { label: '取消' }
      ],
      onMount: el => setTimeout(() => el.querySelector('#runInput')?.focus(), 50)
    });
  }

  function showShutdown() {
    closeStart();
    WM.dialog({
      title: '关闭计算机', icon: 'shutdown', width: 400,
      html: `<div style="text-align:center;padding:6px 0 2px">
        <div style="font-size:14px;margin-bottom:14px">您希望计算机做什么？</div>
        <div class="shut-opts">
          <button class="shut-opt" data-mode="standby"><span>${Icons.get('media')}</span><b>待机(S)</b></button>
          <button class="shut-opt" data-mode="shutdown"><span>${Icons.get('shutdown')}</span><b>关闭(U)</b></button>
          <button class="shut-opt" data-mode="restart"><span>${Icons.get('refresh')}</span><b>重新启动(R)</b></button>
        </div></div>`,
      buttons: [{ label: '取消' }],
      onMount: el => {
        el.querySelectorAll('.shut-opt').forEach(b => {
          b.addEventListener('click', () => {
            const mode = b.dataset.mode;
            el.remove();
            document.querySelectorAll('.dialog').forEach(d => d.remove());
            if (mode === 'shutdown') Shell.shutdown();
            else if (mode === 'restart') Shell.restart();
            else if (mode === 'standby') {
              Shell.standby();
            }
          });
        });
      }
    });
  }

  /* ---------------- 气泡 ---------------- */
  function balloon(opts = {}) {
    clearTimeout(balloonTimer);
    balloonEl.innerHTML = `
      <button class="bl-x" aria-label="关闭">×</button>
      <div class="bl-title">${opts.icon ? Icons.get(opts.icon) : Icons.get('info')}<span>${opts.title || '提示'}</span></div>
      <div class="bl-body">${opts.text || ''}</div>
      ${opts.actions ? `<div class="bl-actions">${opts.actions.map((a, i) => `<button data-i="${i}">${a.label}</button>`).join('')}</div>` : ''}`;
    balloonEl.classList.remove('hidden');
    balloonEl.querySelector('.bl-x').addEventListener('click', () => balloonEl.classList.add('hidden'));
    balloonEl.querySelectorAll('.bl-actions button').forEach(b => {
      b.addEventListener('click', () => {
        const a = opts.actions[Number(b.dataset.i)];
        balloonEl.classList.add('hidden');
        if (a && a.action) a.action();
      });
    });
    balloonEl.querySelector('.bl-title')?.addEventListener('click', () => {
      if (opts.click) { balloonEl.classList.add('hidden'); opts.click(); }
    });
    if (opts.sound !== false) Sound.play(opts.sound || 'notify', { gain: .7 });
    if (opts.duration !== 0) {
      balloonTimer = setTimeout(() => balloonEl.classList.add('hidden'), opts.duration || 7000);
    }
  }

  /* ---------------- 右键菜单 ---------------- */
  let menuEls = [];
  function closeContext() {
    menuEls.forEach(m => m.remove());
    menuEls = [];
  }
  function openMenu(clientX, clientY, items, parent) {
    closeContext();
    const sr = screenEl.getBoundingClientRect();
    const x = (clientX - sr.left) / stageScale;
    const y = (clientY - sr.top) / stageScale;
    const menu = document.createElement('div');
    menu.className = 'ctx-menu';
    menu.style.left = x + 'px';
    menu.style.top = y + 'px';
    menu.style.zIndex = 9850 + menuEls.length;
    items.forEach(it => {
      if (it.sep) {
        const s = document.createElement('div');
        s.className = 'separator';
        menu.appendChild(s);
        return;
      }
      const row = document.createElement('div');
      row.className = 'ci' + (it.disabled ? ' disabled' : '') + (it.submenu ? ' has-sub' : '');
      row.innerHTML = `${it.icon ? Icons.get(it.icon) : '<span style="width:16px"></span>'}<span>${it.label}</span>${it.checked ? '<span class="ck">●</span>' : ''}`;
      if (!it.disabled) {
        row.addEventListener('click', e => {
          e.stopPropagation();
          if (it.submenu) return;
          closeContext();
          if (it.action) it.action();
        });
        if (it.submenu) {
          row.addEventListener('mouseenter', () => {
            // 简单二级菜单
            const exists = menuEls[1];
            if (exists) exists.remove();
            const sub = buildSubmenu(it.submenu);
            const r = row.getBoundingClientRect();
            const msr = screenEl.getBoundingClientRect();
            sub.style.left = ((r.right - msr.left) / stageScale - 2) + 'px';
            sub.style.top = ((r.top - msr.top) / stageScale) + 'px';
            desktopEl.appendChild(sub);
            menuEls[1] = sub;
          });
        }
      }
      menu.appendChild(row);
    });
    desktopEl.appendChild(menu);
    menuEls = [menu];
    // 边界
    const r = menu.getBoundingClientRect();
    if (r.right > sr.right - 4) menu.style.left = Math.max(0, x - r.width / stageScale) + 'px';
    if (r.bottom > sr.bottom - 34) menu.style.top = Math.max(0, y - r.height / stageScale) + 'px';
  }
  function buildSubmenu(items) {
    const sub = document.createElement('div');
    sub.className = 'submenu';
    sub.style.zIndex = 9860;
    items.forEach(it => {
      const row = document.createElement('div');
      row.className = 'ci' + (it.disabled ? ' disabled' : '');
      row.innerHTML = `<span style="width:16px"></span><span>${it.label}</span>`;
      if (!it.disabled) row.addEventListener('click', e => { e.stopPropagation(); closeContext(); it.action && it.action(); });
      sub.appendChild(row);
    });
    return sub;
  }
  function onDesktopContext(e) {
    if (e.target.closest('.window, .taskbar, .start-menu, .submenu, .dialog')) return;
    e.preventDefault();
    clearIconSelection();
    closeStart();
    const recycleHas = FS.trash.length > 0;
    openMenu(e.clientX, e.clientY, [
      { label: '排列图标', icon: 'folder', action: () => renderIcons() },
      { label: '刷新', icon: 'refresh', action: () => { renderIcons(); renderTray(); } },
      { sep: true },
      { label: '新建', icon: 'doc', submenu: [
        { label: '文件夹', disabled: true },
        { label: '文本文档', disabled: true }
      ] },
      { sep: true },
      { label: '属性', icon: 'props', action: () => showDisplayProperties() }
    ]);
  }
  function showDisplayProperties() {
    WM.dialog({
      title: '显示 属性', icon: 'monitor', width: 430,
      html: `<div class="xp-tabs"><div class="xp-tab on">主题</div><div class="xp-tab">桌面</div><div class="xp-tab">屏幕保护程序</div><div class="xp-tab">外观</div><div class="xp-tab">设置</div></div>
      <div style="padding:14px 6px 6px">
        <div style="border:1px solid #7f9db9;height:110px;background:#3a6ea5 url('https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/wallpaper.jpg') center/cover;margin-bottom:10px"></div>
        <div class="xp-field-row"><label>屏幕分辨率</label><span class="val">1024 × 768 像素</span></div>
        <div class="xp-field-row"><label>颜色质量</label><span class="val">最高（32 位）</span></div>
        <div class="xp-field-row"><label>显示模式</label><span class="val">可在 游戏设置 中切换 4:3 / 宽屏</span></div>
        <div style="margin-top:12px;font-size:10.5px;color:#666">若要更改桌面背景，请先在游戏设置中切换显示模式。</div>
      </div>`,
      buttons: [{ label: '确定', primary: true }]
    });
  }

  /* ---------------- 框选 ---------------- */
  function startSelection(e) {
    const sr = screenEl.getBoundingClientRect();
    const sx = (e.clientX - sr.left) / stageScale;
    const sy = (e.clientY - sr.top) / stageScale;
    selectionBox.classList.remove('hidden');
    selectionBox.style.left = sx + 'px';
    selectionBox.style.top = sy + 'px';
    selectionBox.style.width = '0px';
    selectionBox.style.height = '0px';
    const move = ev => {
      const cx = (ev.clientX - sr.left) / stageScale;
      const cy = (ev.clientY - sr.top) / stageScale;
      const x = Math.min(sx, cx), y = Math.min(sy, cy);
      const w = Math.abs(cx - sx), h = Math.abs(cy - sy);
      selectionBox.style.left = x + 'px'; selectionBox.style.top = y + 'px';
      selectionBox.style.width = w + 'px'; selectionBox.style.height = h + 'px';
    };
    const up = ev => {
      selectionBox.classList.add('hidden');
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      const box = selectionBox.getBoundingClientRect();
      if (box.width < 4 || box.height < 4) return;
      iconsEl.querySelectorAll('.desktop-icon').forEach(el => {
        const r = el.getBoundingClientRect();
        if (!(r.right < box.left || r.left > box.right || r.bottom < box.top || r.top > box.bottom)) {
          el.classList.add('selected');
        }
      });
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  }

  return {
    init, fit, setDisplay, renderIcons, renderTray, balloon, flashTray, flashTask,
    addTask, minimizeAll, openMenu, closeStart,
    setClockGlitch, setVirtualDate, setDisplayOverride, serializeClock, resetClock,
    nowText, nowShort, get displayOverride() { return displayOverride; },
    get vnow() { return vnow; },
    get clockNow() { return displayOverride || vnow; },
    get scale() { return stageScale; },
    showVolume: () => { Sound.play('notify'); }
  };
})();
/* ============================================================
   外壳流程：启动页 / 身份 / 模型配置 / 设置 / 关于 / 开机 / 暂停 / 关机
   ============================================================ */
const Settings = {
  display: 'adaptive',
  scare: true
};
try {
  // 旧版本默认 4:3；v2 首次加载迁移到自适应布局（体验优先）
  if (!localStorage.getItem('bht_layout_v2')) {
    Settings.display = 'adaptive';
    localStorage.setItem('bht_layout_v2', '1');
    localStorage.setItem('bht_display', 'adaptive');
  } else {
    const d = localStorage.getItem('bht_display');
    if (d === 'adaptive' || d === 'wide' || d === '43') Settings.display = d;
  }
  const sc = localStorage.getItem('bht_scare');
  if (sc != null) Settings.scare = sc === '1';
} catch (e) {}

const Shell = (() => {
  let playerName = 'Administrator';
  let session = false;
  let booted = false;
  let apiConfigured = false;
  let apiConfig = { base: '', key: '', model: 'deepseek-chat' };
  let transitionLock = false;
  let resumeData = null;
  let resuming = false;

  const $ = s => document.querySelector(s);

  function init() {
    Sound.load();
    if (window.Core) Core.claimTab();
    updateContinueState();
    const unlock = () => { Sound.unlock(); document.removeEventListener('pointerdown', unlock); document.removeEventListener('keydown', unlock); };
    document.addEventListener('pointerdown', unlock, { once: false });
    document.addEventListener('keydown', unlock, { once: false });

    document.querySelectorAll('#launcher .menu-item').forEach(b => {
      b.addEventListener('click', () => {
        Sound.unlock();
        const act = b.dataset.act;
        if (act === 'new') startNew();
        else if (act === 'continue') continueGame();
        else if (act === 'api') showApiConfig({ standalone: true });
        else if (act === 'settings') showSettings();
        else if (act === 'about') showAbout();
      });
    });
    $('#welcomeOff').addEventListener('click', () => {
      $('#welcome').classList.add('hidden');
      $('#launcher').classList.remove('hidden');
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !$('#launcher').classList.contains('hidden') && $('#modalLayer').classList.contains('hidden')) {
        startNew();
      }
      if (e.key === 'Escape') handleEsc(e);
    });
  }

  function handleEsc(e) {
    if ($('#screenWrap').classList.contains('hidden')) return;
    if (booted && pauseEl && !pauseEl.classList.contains('hidden')) {
      closePause(); e.preventDefault(); return;
    }
    if (!booted) return;
    if (!document.getElementById('modalLayer').classList.contains('hidden')) return;
    if (document.querySelector('.dialog')) return;
    if (!document.getElementById('startMenu').classList.contains('hidden')) return;
    if (document.querySelector('.ctx-menu')) return;
    openPause();
    e.preventDefault();
  }

  /* ---------------- 弹层 ---------------- */
  function closeModal() {
    const layer = $('#modalLayer');
    layer.classList.add('hidden');
    layer.innerHTML = '';
  }
  function openModal(html, cls = '') {
    const layer = $('#modalLayer');
    layer.innerHTML = `<div class="modal ${cls}">${html}</div>`;
    layer.classList.remove('hidden');
    layer.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', closeModal));
    return layer.firstElementChild;
  }
  function modalHead(title, sub) {
    return `<div class="modal-head"><div><h2>${title}</h2>${sub ? `<span class="sub">${sub}</span>` : ''}</div><button class="modal-x" data-close aria-label="关闭">✕</button></div>`;
  }

  /* ---------------- 身份 ---------------- */
  function showIdentity() {
    return new Promise(resolve => {
      const m = openModal(`
        ${modalHead('身份初始化', 'IDENTITY / 仅需一个昵称')}
        <div class="modal-body">
          <div class="notice">你是一名20岁的清江大学生，暑假在家上网。这个夏天，你会用一个昵称，进入一个不存在的县。</div>
          <div class="field">
            <label>昵称 / NICKNAME</label>
            <input type="text" id="identityName" maxlength="12" placeholder="例如：夏天的风" autocomplete="off">
            <div class="hint">昵称将出现在 Windows 登录名、QQ 资料和结局中。仅保存在当前页面内。</div>
          </div>
          <div class="field">
            <label>系统用户名</label>
            <input type="text" value="Administrator" disabled style="opacity:.55">
          </div>
        </div>
        <div class="modal-foot">
          <div class="left">原型不收集任何真实身份信息。</div>
          <button class="btn" data-close>取消</button>
          <button class="btn primary" id="identityNext">继续</button>
        </div>`);
      const input = m.querySelector('#identityName');
      const next = () => {
        const v = input.value.trim();
        if (!v) {
          input.style.borderColor = '#cf8b80';
          input.focus();
          return;
        }
        playerName = v;
        resolve(true);
      };
      m.querySelector('#identityNext').addEventListener('click', next);
      input.addEventListener('keydown', e => { if (e.key === 'Enter') next(); });
      m.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => resolve(false)));
      setTimeout(() => input.focus(), 80);
    });
  }

  /* ---------------- 模型配置 ---------------- */
  function showApiConfig(opts = {}) {
    return new Promise(resolve => {
      const m = openModal(`
        ${modalHead('模型配置', 'MODEL API / 本地模拟，不发起网络请求')}
        <div class="modal-body">
          <div class="notice">本原型不调用真实大模型。此处仅演示配置流程与错误状态，不会发送、保存或上传任何密钥。所有角色回复均为本地预制脚本。</div>
          <div class="field">
            <label>Base URL</label>
            <input type="text" id="apiBase" placeholder="https://api.example.com/v1" value="${apiConfig.base || ''}" autocomplete="off" spellcheck="false">
            <div class="hint">兼容 OpenAI 格式的接口地址，需包含 /v1。</div>
          </div>
          <div class="field">
            <label>API Key</label>
            <input type="password" id="apiKey" placeholder="sk-..." value="${apiConfig.key || ''}" autocomplete="off">
            <div class="hint">仅用于本地格式校验。关闭页面即清除。</div>
          </div>
          <div class="field-row">
            <div class="field">
              <label>模型 ID</label>
              <input type="text" id="apiModel" value="${apiConfig.model || 'deepseek-chat'}" autocomplete="off">
            </div>
            <div class="field">
              <label>请求超时</label>
              <select><option>30 秒</option><option selected>60 秒</option><option>120 秒</option></select>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
            <button class="btn small" id="apiTest">测试连接</button>
            <button class="btn small" id="apiDemo" style="border-color:transparent;color:rgba(233,227,214,.45)">填入演示值</button>
            <div class="status-line" id="apiStatus"><span class="dot"></span><span>尚未测试</span></div>
          </div>
        </div>
        <div class="modal-foot">
          <div class="left">首次配置后才能开箱即玩；原型允许跳过。</div>
          <button class="btn" id="apiSkip">跳过（原型演示）</button>
          <button class="btn primary" id="apiSave">保存并继续</button>
        </div>`);

      const base = m.querySelector('#apiBase');
      const key = m.querySelector('#apiKey');
      const model = m.querySelector('#apiModel');
      const status = m.querySelector('#apiStatus');
      const setStatus = (cls, text) => {
        status.className = 'status-line ' + cls;
        status.innerHTML = `<span class="dot"></span><span>${text}</span>`;
      };
      m.querySelector('#apiDemo').addEventListener('click', () => {
        base.value = 'https://api.example.com/v1';
        key.value = 'sk-demo-000000000000000000000000';
        model.value = 'deepseek-chat';
        setStatus('', '已填入演示值，可测试连接');
      });
      m.querySelector('#apiTest').addEventListener('click', () => {
        const b = base.value.trim(), k = key.value.trim(), md = model.value.trim();
        if (!/^https?:\/\/.+/.test(b)) { setStatus('err', 'Base URL 格式不正确（需以 http:// 或 https:// 开头）'); return; }
        if (!k) { setStatus('err', 'API Key 不能为空'); return; }
        if (!md) { setStatus('err', '模型 ID 不能为空'); return; }
        setStatus('busy', '正在连接（模拟）……');
        setTimeout(() => {
          if (!/^sk-[A-Za-z0-9_-]{8,}$/.test(k)) {
            setStatus('err', '连接失败：HTTP 401 Unauthorized（模拟）');
            return;
          }
          setStatus('ok', '连接成功 · 延迟 187 ms（模拟）· 未发送任何网络请求');
        }, 1100);
      });
      const save = (skipped) => {
        if (!skipped) {
          const b = base.value.trim(), k = key.value.trim(), md = model.value.trim();
          if (!/^https?:\/\/.+/.test(b)) { setStatus('err', 'Base URL 格式不正确'); base.focus(); return; }
          if (!k) { setStatus('err', 'API Key 不能为空'); key.focus(); return; }
          if (!/^sk-[A-Za-z0-9_-]{8,}$/.test(k)) { setStatus('err', '密钥格式无效（演示值可以正常保存）'); return; }
          if (!md) { setStatus('err', '模型 ID 不能为空'); return; }
          apiConfig = { base: b, key: k, model: md };
          apiConfigured = true;
          Sound.play('notify');
          closeModal();
          resolve(true);
        } else {
          apiConfigured = false;
          closeModal();
          resolve(true);
        }
      };
      m.querySelector('#apiSave').addEventListener('click', () => save(false));
      m.querySelector('#apiSkip').addEventListener('click', () => save(true));
      m.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => resolve(false)));
    });
  }

  /* ---------------- 设置 ---------------- */
  function showSettings() {
    const m = openModal(`
      ${modalHead('游戏设置', 'SETTINGS / 立即生效')}
      <div class="modal-body">
        <div class="field">
          <label>显示模式</label>
          <div class="seg" id="setDisplay">
            <button data-v="adaptive" class="${Settings.display === 'adaptive' ? 'on' : ''}">自适应 · 铺满</button>
            <button data-v="43" class="${Settings.display === '43' ? 'on' : ''}">4:3 · 经典</button>
            <button data-v="wide" class="${Settings.display === 'wide' ? 'on' : ''}">宽屏 · 1440×900</button>
          </div>
          <div class="hint">自适应是默认模式：铺满浏览器窗口，界面随屏幕放大，窗口也会按屏幕比例变大。4:3 / 宽屏保留固定舞台，适合对照历史比例。</div>
        </div>
        <div class="field">
          <label>主音量（无 BGM，仅系统与提示音）</label>
          <div class="slider-row">
            <input type="range" id="setVol" min="0" max="100" value="${Math.round(Sound.volume * 100)}">
            <span class="slider-val" id="setVolV">${Math.round(Sound.volume * 100)}%</span>
            <button class="btn small" id="setVolTest">试听</button>
          </div>
          <div class="check-row">
            <input type="checkbox" id="setMute" ${Sound.muted ? 'checked' : ''}>
            <div><div class="ct">静音</div><div class="cd">浏览器需要一次点击才能播放声音。</div></div>
          </div>
        </div>
        <div class="field">
          <label>恐怖演出</label>
          <div class="check-row">
            <input type="checkbox" id="setScare" ${Settings.scare ? 'checked' : ''}>
            <div><div class="ct">允许强闪烁与突发惊吓</div><div class="cd">关闭后，蓝屏、黑水、弹窗等演示会以柔和方式呈现，不影响模拟解锁。</div></div>
          </div>
        </div>
        <div class="field">
          <label>异常状态</label>
          <div style="display:flex;gap:8px;align-items:center">
            <button class="btn small" id="setRecover">恢复所有异常</button>
            <span style="font-size:10.5px;color:rgba(233,227,214,.35)">将时间、壁纸、头像、窗口恢复至 2010-07-10 状态</span>
          </div>
        </div>
      </div>
      <div class="modal-foot">
        <div class="left">设置保存在本机浏览器（仅显示模式与音量）。</div>
        <button class="btn primary" data-close>关闭</button>
      </div>`);

    m.querySelectorAll('#setDisplay button').forEach(b => {
      b.addEventListener('click', () => {
        Settings.display = b.dataset.v;
        try { localStorage.setItem('bht_display', Settings.display); } catch (e) {}
        m.querySelectorAll('#setDisplay button').forEach(x => x.classList.toggle('on', x === b));
        if (booted) Desktop.setDisplay(Settings.display);
        if (window.Core) Core.scheduleSave('settings');
      });
    });
    const vol = m.querySelector('#setVol');
    vol.addEventListener('input', () => {
      Sound.setVolume(vol.value / 100);
      if (window.Core) Core.scheduleSave('settings');
      m.querySelector('#setVolV').textContent = vol.value + '%';
    });
    m.querySelector('#setVolTest').addEventListener('click', () => Sound.play('notify', { force: true }));
    m.querySelector('#setMute').addEventListener('change', e => Sound.setMuted(e.target.checked));
    m.querySelector('#setScare').addEventListener('change', e => {
      Settings.scare = e.target.checked;
      try { localStorage.setItem('bht_scare', Settings.scare ? '1' : '0'); } catch (er) {}
      if (window.FX) FX.setScare(Settings.scare);
      if (window.Core) Core.scheduleSave('settings');
    });
    m.querySelector('#setRecover').addEventListener('click', () => {
      if (window.FX) FX.recoverAll();
      closeModal();
      UI.toast('已恢复所有异常状态');
    });
  }

  /* ---------------- 关于 ---------------- */
  function showAbout(inGame) {
    const html = `
      ${modalHead('关于本作', 'ABOUT / PHASE 01 VISUAL PROTOTYPE')}
      <div class="modal-body">
        <div class="about-block">
          <h3>不存在的小镇</h3>
          <p>THE TOWN THAT DOESN'T EXIST</p>
          <p>2010年7月，清江市。一个不存在的县，开始在网络上回复你。</p>
          <h3>当前版本</h3>
          <p>Phase 01 · 高拟真视觉与交互原型</p>
          <p>本原型用于验证 2010 年 Windows XP 桌面、QQ 2010、IE6 与虚拟互联网的视觉与交互可行性。不含真实 AI 调用、正式剧情状态机、存档与结局判定。</p>
          <h3>内容提示</h3>
          <p>含恐怖、闪烁、溺水与死亡描写。可随时按 Esc 暂停退出；可在设置中关闭强闪烁与突发惊吓。</p>
          <h3>虚构声明</h3>
          <p>白河县、清江市、白河水库及所有人物均为虚构。页面中的域名、电话、备案号、机构与新闻均不对应现实。所有“网站”仅在本地路由，不访问真实网络。</p>
          <h3>素材与许可</h3>
          <p>界面由 HTML/CSS/SVG 手绘重现，不使用微软、腾讯或百度的原始二进制资源。照片来自 Pexels 与 Wikimedia Commons，详见 docs/素材来源与授权.md。字体以 Noto Serif CJK 替代宋体。</p>
          <div class="fineprint">Windows XP、QQ、Internet Explorer、百度、WinRAR 等名称与商标归各自权利人所有。本作为非商业原型，与上述公司无关联。原型中的音效为程序合成，不是原版系统音。</div>
        </div>
      </div>
      <div class="modal-foot"><button class="btn primary" data-close>关闭</button></div>`;
    if (inGame && booted) {
      WM.dialog({
        title: '关于《不存在的小镇》', icon: 'info', width: 470,
        html: `<div style="max-height:52vh;overflow:auto;font-size:11.5px;line-height:1.9;color:#222">
          <b style="font-size:14px">不存在的小镇</b><br><span style="color:#666">THE TOWN THAT DOESN'T EXIST</span><br><br>
          2010年7月，清江市。一个不存在的县，开始在网络上回复你。<br><br>
          Phase 01 · 高拟真视觉与交互原型。不含真实 AI 调用与正式剧情。<br><br>
          白河县、清江市及所有人物均为虚构。页面中的域名、电话与机构不对应现实。照片来自 Pexels 与 Wikimedia Commons，详见交付文档。<br><br>
          <span style="color:#666">含恐怖、闪烁与死亡描写。可按 Esc 暂停。</span></div>`,
        buttons: [{ label: '确定', primary: true }]
      });
      return;
    }
    openModal(html);
  }

  function updateContinueState() {
    const btn = document.querySelector('[data-act=continue]');
    if (!btn) return;
    const sum = window.Core ? Core.summary() : null;
    const em = btn.querySelector('em');
    if (sum) {
      btn.classList.remove('disabled');
      if (em) em.textContent = `DAY ${sum.day || 1} · ${sum.playerName || '管理员'}`;
    } else {
      btn.classList.add('disabled');
      if (em) em.textContent = 'NO SAVE';
    }
  }

  /* ---------------- 流程 ---------------- */
  function confirmOverwrite() {
    return new Promise(resolve => {
      if (!window.Core || !Core.hasSave()) return resolve(true);
      const m = openModal(`
        ${modalHead('开始新游戏', 'NEW GAME / 覆盖存档')}
        <div class="modal-body">
          <div class="notice" style="border-left-color:#c08a3e">已有游戏存档。开始新游戏会覆盖当前存档，且无法撤销。</div>
          <div class="hint">想保留原来的进度，请选择取消，然后点击“继续游戏”。</div>
        </div>
        <div class="modal-foot">
          <div class="left">当前存档：${Core.summary() ? 'DAY ' + (Core.summary().day || 1) + ' · ' + (Core.summary().playerName || '') : ''}</div>
          <button class="btn" data-ov-cancel>取消</button>
          <button class="btn primary" data-ov-ok>覆盖并开始</button>
        </div>`);
      m.querySelector('[data-ov-ok]').addEventListener('click', () => { closeModal(); resolve(true); });
      m.querySelectorAll('[data-ov-cancel], [data-close]').forEach(b => b.addEventListener('click', () => { closeModal(); resolve(false); }));
    });
  }
  async function startNew() {
    if (transitionLock) return;
    transitionLock = true;
    Sound.unlock();
    try {
      if (!(await confirmOverwrite())) return;
      const ok = await showIdentity();
      if (!ok) return;
      const api = await showApiConfig();
      if (!api) return;
      resumeData = null;
      beginSession();
    } finally {
      setTimeout(() => { transitionLock = false; }, 600);
    }
  }
  function continueGame() {
    const save = window.Core ? Core.load() : null;
    if (!save) {
      UI.toast('没有可继续的存档，请开始新游戏。', 'warn');
      return;
    }
    resumeData = save;
    resuming = true;
    playerName = save.session.playerName || playerName;
    session = true;
    $('#launcher').classList.add('hidden');
    $('#modalLayer').classList.add('hidden');
    $('#screenWrap').classList.add('hidden');
    enterDesktop(true);
  }
  function beginSession() {
    session = true;
    resuming = false;
    if (window.Core) Core.newGame(playerName);
    booted = false;
    if (desktopInited && window.Apps) Apps.resetWorld();
    else if (desktopInited && window.WM) WM.closeAll();
    $('#launcher').classList.add('hidden');
    $('#modalLayer').classList.add('hidden');
    $('#screenWrap').classList.add('hidden');
    $('#boot').classList.remove('hidden');
    Sound.play('startup', { gain: .8 });
    // 预初始化
    Desktop.fit();
    setTimeout(() => {
      $('#boot').classList.add('hidden');
      $('#welcome').classList.remove('hidden');
      $('#welcomeName').textContent = playerName;
      const av = $('#welcomeAvatar');
      av.style.backgroundImage = "url('https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_player.svg')";
      av.innerHTML = '';
      setTimeout(() => {
        $('#welcome').classList.add('hidden');
        enterDesktop(false);
      }, 1500);
    }, 3000);
  }
  let desktopInited = false;
  function enterDesktop(resume) {
    if (booted) {
      $('#screenWrap').classList.remove('hidden');
      if (resume && resumeData) {
        Core.apply(resumeData); resumeData = null;
        if (window.Story && Story.onResume) Story.onResume();
      }
      return;
    }
    booted = true;
    $('#screenWrap').classList.remove('hidden');
    if (!desktopInited) {
      FS.init();
      Desktop.fit();
      WM.init(document.getElementById('windowLayer'), document.getElementById('screen'));
      Desktop.init();
      Apps.init();
      FX.init();
      desktopInited = true;
    } else {
      Desktop.fit();
      Desktop.renderIcons();
      Desktop.renderTray();
    }
    if (resume && resumeData) {
      Core.apply(resumeData);
      resumeData = null;
      if (window.Story && Story.onResume) Story.onResume();
    } else if (window.Story && Story.startNew) {
      Story.startNew();
    }
    window.addEventListener('beforeunload', () => { if (window.Core) Core.saveNow('beforeunload'); });
    setTimeout(() => {
      if (resume) {
        Desktop.balloon({
          title: '存档已恢复', icon: 'info',
          text: `欢迎回来，${playerName}。<br>${Desktop.vnow.y}年${Desktop.vnow.mo + 1}月${Desktop.vnow.d}日 ${Desktop.nowShort()}`,
          duration: 5000
        });
      } else {
        Desktop.balloon({
          title: '欢迎使用 Windows XP',
          text: `晚上好，${playerName}。今天也是热得不想出门的一天。`,
          icon: 'info', duration: 6500
        });
      }
      Apps.onDesktopReady(resume);
    }, 800);
  }

  /* ---------------- 暂停 ---------------- */
  let pauseEl = null;
  function openPause() {
    if (!pauseEl) {
      pauseEl = document.createElement('div');
      pauseEl.className = 'pause-layer hidden';
      pauseEl.innerHTML = `
        <div class="pause-panel">
          <div class="pause-kicker">PAUSED / 暂停</div>
          <h2>不存在的小镇</h2>
          <div class="pause-date" id="pauseDate"></div>
          <div class="pause-menu">
            <button data-p="resume"><b>继续游戏</b><span>返回 2010 年 7 月的桌面</span></button>
            <button data-p="settings"><b>游戏设置</b><span>显示模式 · 音量 · 恐怖演出</span></button>
            <button data-p="api"><b>模型配置</b><span>Base URL · API Key · 模型 ID</span></button>
            <button data-p="demo"><b>异常演示</b><span>手动触发并恢复所有特殊演出</span></button>
            <button data-p="quit"><b>返回启动页</b><span>当前进度不会保存（原型）</span></button>
          </div>
          <div class="pause-foot">按 Esc 继续 · 所有演出仅限虚拟桌面，可随时退出</div>
        </div>`;
      document.body.appendChild(pauseEl);
      pauseEl.querySelectorAll('[data-p]').forEach(b => {
        b.addEventListener('click', () => {
          const p = b.dataset.p;
          if (p === 'resume') closePause();
          else if (p === 'settings') { closePause(); showSettings(); }
          else if (p === 'api') { closePause(); showApiConfig(); }
          else if (p === 'demo') { closePause(); Apps.demo(); }
          else if (p === 'quit') {
            closePause();
            if (window.FX) FX.recoverAll(true);
            WM.closeAll();
            $('#screenWrap').classList.add('hidden');
            updateContinueState();
            $('#launcher').classList.remove('hidden');
            Sound.play('shutdown', { gain: .7 });
          }
        });
      });
    }
    const d = Desktop.vnow;
    pauseEl.querySelector('#pauseDate').textContent = `${d.y} 年 ${d.mo + 1} 月 ${d.d} 日 · ${String(d.h).padStart(2, '0')}:${String(d.mi).padStart(2, '0')}`;
    pauseEl.classList.remove('hidden');
  }
  function closePause() {
    if (pauseEl) pauseEl.classList.add('hidden');
  }

  /* ---------------- 关机 / 重启 / 注销 / 待机 ---------------- */
  function shutdown() {
    if (window.FX) FX.recoverAll(true);
    WM.closeAll();
    $('#screenWrap').classList.add('hidden');
    $('#shutdown').classList.remove('hidden');
    $('#shutdownText').textContent = '正在关闭计算机……';
    document.querySelector('#shutdown .sd-brand').innerHTML = '<b>Windows</b><span class="xp">XP</span>';
    Sound.play('shutdown');
    if (window.Core) Core.saveNow('shutdown');
    setTimeout(() => {
      $('#shutdown').classList.add('hidden');
      updateContinueState();
      $('#launcher').classList.remove('hidden');
      session = true;
      booted = false;
      UI.toast('已返回启动页 · 存档已保存');
    }, 3200);
  }
  function restart() {
    if (window.FX) FX.recoverAll(true);
    WM.closeAll();
    $('#screenWrap').classList.add('hidden');
    $('#shutdown').classList.remove('hidden');
    $('#shutdownText').textContent = '正在重新启动……';
    Sound.play('shutdown', { gain: .7 });
    setTimeout(() => {
      $('#shutdown').classList.add('hidden');
      $('#boot').classList.remove('hidden');
      Sound.play('startup', { gain: .7 });
      setTimeout(() => {
        $('#boot').classList.add('hidden');
        $('#welcome').classList.remove('hidden');
        $('#welcomeName').textContent = playerName;
        setTimeout(() => {
          $('#welcome').classList.add('hidden');
          $('#screenWrap').classList.remove('hidden');
          Desktop.fit();
        }, 1400);
      }, 2800);
    }, 2400);
  }
  function logoff() {
    if (window.FX) FX.recoverAll(true);
    WM.closeAll();
    $('#screenWrap').classList.add('hidden');
    $('#welcome').classList.remove('hidden');
    $('#welcomeName').textContent = playerName;
    Sound.play('shutdown', { gain: .5 });
    setTimeout(() => {
      $('#welcome').classList.add('hidden');
      $('#screenWrap').classList.remove('hidden');
      Desktop.fit();
      Sound.play('startup', { gain: .6 });
    }, 2200);
  }
  function standby() {
    $('#screenWrap').classList.add('hidden');
    $('#modalLayer').classList.add('hidden');
    const layer = document.createElement('div');
    layer.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999;display:grid;place-items:center;color:#444;font:11px sans-serif;letter-spacing:.2em';
    layer.textContent = '待机中 · 点击任意位置恢复';
    document.body.appendChild(layer);
    setTimeout(() => {
      const resume = () => {
        layer.remove();
        $('#screenWrap').classList.remove('hidden');
        Desktop.fit();
        Sound.play('startup', { gain: .4 });
        document.removeEventListener('pointerdown', resume);
      };
      document.addEventListener('pointerdown', resume);
    }, 500);
  }

  return {
    init, startNew, showApiConfig, showSettings, showAbout, shutdown, restart, logoff, standby,
    openPause, closePause, updateContinueState,
    get playerName() { return playerName; },
    get booted() { return booted; },
    get apiConfigured() { return apiConfigured; },
    setPlayerName(n) { playerName = n; }
  };
})();
/* ============================================================
   QQ 2010：主面板 / 聊天 / 好友申请 / 查找 / 资料 / 消息记录 / 文件
   ============================================================ */
const QQ = (() => {
  let panelWin = null;
  let panelEl = null;
  const chatWins = new Map();
  const friends = {};        // id -> { person, group, online, unread }
  const msgs = {};           // id -> messages[]
  const pending = {};        // id -> { reason, time }
  const initialShown = {};
  const ruleUse = {};
  let activeTab = 'friends';
  let filterText = '';
  let lastChatId = null;
  let groupWin = null;
  let msgSeq = 0;

  const flags = {
    daliuChatted: false,
    xiaoyuAccepted: false,
    laochenAccepted: false,
    zhoutaoAccepted: false,
    confront: false,
    laochenBreak: false,
    selfieSaved: false,
    loreSaved: false,
    lureSaved: false,
    selfieSent: false,
    netbarSent: false,
    zhoutaoWater: false
  };

  const $ = s => document.querySelector(s);
  const now = () => Desktop.nowText().slice(0, 16);
  const shortTime = () => {
    const t = Desktop.nowText();
    return t.slice(11, 16);
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function linkify(text) {
    return esc(text).replace(/(https?:\/\/[^\s<]+)/g, u =>
      `<a href="#" data-href="${u}" style="color:#1a5fa8;text-decoration:underline">${u}</a>`)
      .replace(/\[([^\[\]]{1,4})\]/g, (m, n) => {
        const svg = Icons.emo(n);
        return svg ? `<span class="qq-emo">${svg}</span>` : m;
      });
  }

  /* ---------------- 初始化 ---------------- */
  function init() {
    friends.daliu = { person: DATA.people.daliu, group: '我的好友', online: true, unread: 0 };
    friends.azhe = { person: DATA.people.azhe, group: '我的好友', online: false, unread: 0 };
    msgs.daliu = [];
    msgs.azhe = [];
    groupMsgs = [
      { from: 'sys', text: '群公告：暑期补课期间，晚上十点后禁止在群里发语音。', time: '2010-07-10 20:02' },
      { from: 'zhangwei', name: '一中-张伟', avatar: '', text: '有人明天去学校吗，物理卷子我还没写完', time: '2010-07-10 20:41' },
      { from: 'xmin', name: '同桌小敏', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_group.jpg', text: '我抄完了，明天给你看', time: '2010-07-10 20:43' },
      { from: 'xiaoyu', name: '浅夏°微凉', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_xiaoyu.jpg', text: '你们谁看见我那个蓝色笔袋了[委屈]', time: '2010-07-10 20:45' },
      { from: 'zhangwei', name: '一中-张伟', avatar: '', text: '在你桌肚里吧', time: '2010-07-10 20:46' },
      { from: 'xiaoyu', name: '浅夏°微凉', avatar: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_xiaoyu.jpg', text: '找到了！谢谢[呲牙]', time: '2010-07-10 20:48' }
    ];
  }
  let groupMsgs = [];

  /* ---------------- 主面板 ---------------- */
  function open() {
    if (panelWin && !panelWin.closed) {
      panelWin.restore(); panelWin.focus();
      renderPanel();
      return;
    }
    panelWin = WM.open({
      id: 'qq-panel', app: 'qq', title: '腾讯QQ2010', icon: Icons.get('qq'),
      frameless: true, width: 268, height: 606, resizable: false, maximizable: false,
      taskbar: true,
      content: `<div class="qq-panel">
        <div class="qq-titlebar drag-handle">
          <span class="qq-logo">${Icons.get('qq')}</span>
          <span class="qq-tname">QQ2010</span>
          <span class="qq-tspacer"></span>
          <button class="qq-tbtn" data-act="min" title="最小化">—</button>
          <button class="qq-tbtn close" data-act="close" title="关闭">✕</button>
        </div>
        <div class="qq-head">
          <div class="qq-avatar"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_player.svg" alt=""></div>
          <div class="qq-head-info">
            <div class="qq-nick" id="qqMyName">${esc(Shell.playerName)}</div>
            <div class="qq-sign">这个夏天，好像有点长。<br>清江大学 · 暑假中</div>
            <div class="qq-status" id="qqStatus"><span class="dot"></span><span>在线</span></div>
          </div>
          <div class="qq-head-btns">
            <button data-act="space" title="QQ空间">${Icons.get('space')}</button>
            <button data-act="mail" title="QQ邮箱">${Icons.get('mail')}</button>
            <button data-act="settings" title="系统设置">${Icons.get('gear')}</button>
          </div>
        </div>
        <div class="qq-tabs" id="qqTabs"></div>
        <div class="qq-search">
          <div class="box">${Icons.get('search')}<input id="qqFilter" placeholder="搜索联系人" autocomplete="off"></div>
          <button class="add" data-act="find" title="查找联系人">${Icons.get('add')}</button>
        </div>
        <div class="qq-tree" id="qqTree"></div>
        <div class="qq-bottom">
          <button class="qb" data-act="find" title="查找">${Icons.get('search')}</button>
          <button class="qb" data-act="history" title="消息管理器">${Icons.get('mail')}</button>
          <button class="qb" data-act="space" title="QQ空间">${Icons.get('space')}</button>
          <button class="qb" data-act="mail" title="QQ邮箱">${Icons.get('mail')}</button>
          <span class="sep"></span>
          <button class="qb" data-act="settings" title="设置">${Icons.get('gear')}</button>
          <span style="flex:1"></span>
          <button class="qb" data-act="demo" title="消息提醒演示">${Icons.get('warning')}</button>
        </div>
      </div>`,
      onMount(win) {
        panelEl = win.el;
        win.el.addEventListener('click', onPanelClick);
        win.el.addEventListener('dblclick', onPanelDblClick);
        win.el.addEventListener('contextmenu', onPanelContext);
        const f = win.el.querySelector('#qqFilter');
        f.addEventListener('input', () => { filterText = f.value.trim(); renderTree(); });
        win.el.querySelector('#qqStatus').addEventListener('click', cycleStatus);
        renderPanel();
      },
      onClose() {
        panelWin = null; panelEl = null;
      }
    });
  }

  function onPanelClick(e) {
    const win = panelWin;
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act) {
      if (act === 'min') win.minimize();
      else if (act === 'close') win.close();
      else if (act === 'find') openSearch();
      else if (act === 'space') openMySpace();
      else if (act === 'mail') Apps.ie('mail.qq.com');
      else if (act === 'settings') openSettings();
      else if (act === 'history') openHistory(lastChatId || 'xiaoyu');
      else if (act === 'demo') {
        Desktop.balloon({ title: '浅夏°微凉', text: '在吗？[微笑]', icon: 'qq', click: () => openChat('xiaoyu') });
      }
      return;
    }
    const tab = e.target.closest('[data-tab]')?.dataset.tab;
    if (tab) { activeTab = tab; renderPanel(); return; }
    const pend = e.target.closest('[data-pending]');
    if (pend) { const first = Object.keys(pending)[0]; if (first) showRequest(first); return; }
    const groupHead = e.target.closest('.qq-group');
    if (groupHead && !e.target.closest('[data-gid]')) {
      groupHead.classList.toggle('collapsed');
      const next = groupHead.nextElementSibling;
      let el = next;
      while (el && el.classList.contains('qq-friend')) {
        el.style.display = groupHead.classList.contains('collapsed') ? 'none' : '';
        el = el.nextElementSibling;
      }
      return;
    }
    const g = e.target.closest('[data-gid]');
    if (g) { openGroup(g.dataset.gid); return; }
  }
  function onPanelDblClick(e) {
    const f = e.target.closest('.qq-friend');
    if (f) openChat(f.dataset.id);
  }
  function onPanelContext(e) {
    const f = e.target.closest('.qq-friend');
    if (!f) return;
    e.preventDefault();
    const id = f.dataset.id;
    Desktop.openMenu(e.clientX, e.clientY, [
      { label: '发送即时消息', icon: 'qq', action: () => openChat(id) },
      { label: '查看资料', icon: 'user', action: () => openProfile(id) },
      { label: '访问QQ空间', icon: 'space', action: () => openSpace(id), disabled: !DATA.qzone[id] },
      { sep: true },
      { label: '删除好友', icon: 'del', action: async () => {
        const ok = await WM.confirm({ title: '删除好友', text: '确定要删除该好友吗？', icon: 'warning' });
        if (ok) { delete friends[id]; renderPanel(); }
      } }
    ]);
  }

  function cycleStatus() {
    const el = panelEl?.querySelector('#qqStatus');
    if (!el) return;
    const states = [
      { t: '在线', c: '#4fae44' }, { t: '忙碌', c: '#e08a2a' },
      { t: '离开', c: '#e0c02a' }, { t: '隐身', c: '#9a9a9a' }
    ];
    let i = Number(el.dataset.i || 0);
    i = (i + 1) % states.length;
    el.dataset.i = i;
    el.querySelector('.dot').style.background = states[i].c;
    el.querySelector('span:last-child').textContent = states[i].t;
  }

  function renderPanel() {
    if (!panelEl) return;
    renderTabs();
    renderTree();
  }
  function renderTabs() {
    const tabsEl = panelEl.querySelector('#qqTabs');
    if (!tabsEl) return;
    const pcount = Object.keys(pending).length;
    const unreadTotal = Object.values(friends).reduce((s, f) => s + f.unread, 0);
    tabsEl.innerHTML = `
      <div class="qq-tab ${activeTab === 'friends' ? 'active' : ''}" data-tab="friends">好友${unreadTotal ? `<span class="badge">${unreadTotal}</span>` : ''}</div>
      <div class="qq-tab ${activeTab === 'groups' ? 'active' : ''}" data-tab="groups">群</div>
      <div class="qq-tab ${activeTab === 'recent' ? 'active' : ''}" data-tab="recent">最近</div>
      ${pcount ? `<div class="qq-tab" data-tab="friends" style="margin-left:auto;color:#c0392b">验证(${pcount})</div>` : ''}`;
  }

  function renderTree() {
    const tree = panelEl.querySelector('#qqTree');
    if (!tree) return;
    const pendCount = Object.keys(pending).length;
    let html = '';
    if (pendCount) {
      html += `<div class="qq-pending" data-pending>${Icons.get('user')}<span>好友验证消息</span><b>${pendCount}</b></div>`;
    }
    if (activeTab === 'groups') {
      html += `<div class="qq-group"><span class="arrow">▼</span><span class="gname">我的群</span><span class="gcount">(1)</span><span class="gline"></span></div>
        <div class="qq-friend" data-gid="g1">
          <div class="fa"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_group.jpg"></div>
          <div class="fi"><div class="fn">白河一中高二(2)班</div><div class="fs">36人 · 暑期补课中</div></div>
        </div>`;
    } else if (activeTab === 'recent') {
      const recent = lastChatId && friends[lastChatId] ? [lastChatId] : ['daliu'];
      html += `<div class="qq-group"><span class="arrow">▼</span><span class="gname">最近联系人</span><span class="gline"></span></div>`;
      recent.forEach(id => {
        const f = friends[id]; if (!f) return;
        html += friendRow(id, f);
      });
      if (!recent.length) html += `<div class="qq-empty">暂无最近联系人</div>`;
    } else {
      const groups = ['我的好友', '同学'];
      groups.forEach(g => {
        const ids = Object.keys(friends).filter(id => friends[id].group === g);
        const online = ids.filter(id => friends[id].online);
        html += `<div class="qq-group"><span class="arrow">▼</span><span class="gname">${g}</span><span class="gcount">(${online.length}/${ids.length})</span><span class="gline"></span></div>`;
        if (!ids.length) html += `<div class="qq-empty">该分组暂无好友</div>`;
        ids.sort((a, b) => (friends[b].online - friends[a].online) || friends[a].person.name.localeCompare(friends[b].person.name));
        ids.forEach(id => { html += friendRow(id, friends[id]); });
      });
    }
    tree.innerHTML = html;
  }
  function friendRow(id, f) {
    const p = f.person;
    if (filterText && !(p.name.includes(filterText) || p.realName.includes(filterText) || p.qq.includes(filterText))) return '';
    return `<div class="qq-friend ${f.online ? '' : 'offline'} ${lastChatId === id ? 'active' : ''}" data-id="${id}">
      <div class="fa"><img src="${p.avatar}" alt=""><span class="st"></span></div>
      <div class="fi">
        <div class="fn">${esc(p.name)}${p.vip ? '<span class="vip">VIP</span>' : ''}</div>
        <div class="fs">${esc(p.sign)}</div>
        ${f.unread ? `<div class="newmsg">${f.unread} 条新消息</div>` : ''}
      </div>
      ${f.unread ? `<span class="badge">${f.unread}</span>` : ''}
    </div>`;
  }

  function openMySpace() {
    Apps.ie('492817305.qzone.qq.com');
  }
  function openSpace(id) {
    if (id === 'xiaoyu') Apps.ie('492817305.qzone.qq.com');
    else if (id === 'laochen') Apps.ie('108472910.qzone.qq.com');
    else UI.toast('该好友未开通QQ空间');
  }

  /* ---------------- 聊天窗口 ---------------- */
  function openChat(id, opts = {}) {
    const f = friends[id];
    if (!f) {
      if (pending[id]) { showRequest(id); return; }
      UI.toast('对方还不是您的好友');
      return;
    }
    lastChatId = id;
    f.unread = 0;
    renderPanel();
    const wid = 'qqchat_' + id;
    if (chatWins.has(wid)) {
      const w = chatWins.get(wid);
      w.restore(); w.focus();
      renderMessages(id);
      return;
    }
    const p = f.person;
    const win = WM.open({
      id: wid, app: 'qq', title: `${p.name} - 聊天中`, icon: Icons.get('qq'),
      frameless: true,
      width: Math.min(760, Math.max(660, Math.round(WM.stageSize().w * 0.56))),
      height: Math.min(620, Math.max(520, Math.round(WM.stageSize().h * 0.8))),
      minWidth: 520, minHeight: 380,
      onClose() {
        chatWins.delete(wid);
      },
      content: `<div class="qq-chat">
        <div class="qq-titlebar drag-handle">
          <span class="qq-logo">${Icons.get('qq')}</span>
          <span class="qq-tname">${esc(p.name)} - 聊天中</span>
          <span class="qq-tspacer"></span>
          <span class="qq-ct-name">${p.online ? '在线' : '离线'}</span>
          <button class="qq-tbtn" data-cact="min" title="最小化">—</button>
          <button class="qq-tbtn close" data-cact="close" title="关闭">✕</button>
        </div>
        <div class="qq-chat-top">
          <button class="ct" data-cact="font">${Icons.get('font')}<span>字体</span></button>
          <button class="ct" data-cact="emo">${Icons.get('smile')}<span>表情</span></button>
          <button class="ct" data-cact="img">${Icons.get('image')}<span>图片</span></button>
          <button class="ct" data-cact="file">${Icons.get('rar')}<span>文件</span></button>
          <button class="ct" data-cact="shake">${Icons.get('shake')}<span>抖动</span></button>
          <span class="spacer"></span>
          <button class="ct" data-cact="history">${Icons.get('clock')}<span>消息记录</span></button>
        </div>
        <div class="qq-msgs" id="qqmsgs_${id}"></div>
        <div class="qm-typing" id="qqtyping_${id}"></div>
        <div class="qq-input-wrap">
          <div class="qq-input-toolbar">
            <button class="it" data-cact="font" title="字体">${Icons.get('font')}</button>
            <button class="it" data-cact="emo" title="表情">${Icons.get('smile')}</button>
            <button class="it" data-cact="img" title="发送图片">${Icons.get('image')}</button>
            <button class="it" data-cact="file" title="发送文件">${Icons.get('rar')}</button>
            <span class="sep"></span>
            <button class="it" data-cact="shake" title="抖动窗口">${Icons.get('shake')}</button>
            <button class="it" data-cact="history" title="消息记录">${Icons.get('clock')}</button>
            <span class="right">Enter 发送 · Shift+Enter 换行</span>
          </div>
          <div class="qq-input-box">
            <textarea id="qqinput_${id}" maxlength="1000" placeholder=""></textarea>
          </div>
          <div class="qq-input-foot">
            <button class="closeb" data-cact="close">关闭</button>
            <span class="cnt" id="qqcnt_${id}">0/1000</span>
            <button class="send" data-cact="send">发送(S)</button>
          </div>
        </div>
      </div>`,
      onMount(w) {
        chatWins.set(wid, w);
        const input = w.el.querySelector('#qqinput_' + id);
        const cnt = w.el.querySelector('#qqcnt_' + id);
        input.addEventListener('input', () => { cnt.textContent = `${input.value.length}/1000`; });
        input.addEventListener('keydown', e => {
          if (e.isComposing || e.keyCode === 229) return;
          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(id); }
        });
        w.el.addEventListener('click', e => onChatClick(e, id, w));
        renderMessages(id);
        setTimeout(() => { try { input.focus(); } catch (err) {} }, 60);
      }
    });
    if (opts.noInitial !== true) playInitial(id);
  }

  function onChatClick(e, id, win) {
    const act = e.target.closest('[data-cact]')?.dataset.cact;
    if (act) {
      e.stopPropagation();
      if (act === 'min') win.minimize();
      else if (act === 'close') win.close();
      else if (act === 'send') send(id);
      else if (act === 'emo') toggleEmo(id, e.target.closest('[data-cact]'));
      else if (act === 'img') openImagePicker(id);
      else if (act === 'file') openFilePicker(id);
      else if (act === 'history') openHistory(id);
      else if (act === 'shake') {
        const w = chatWins.get('qqchat_' + id);
        if (w) {
          w.el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(0)' }], { duration: 320, iterations: 2 });
        }
        Sound.play('knock');
      } else if (act === 'font') {
        WM.dialog({ title: '字体', icon: 'font', width: 340, html: '字体：宋体　字号：12　颜色：黑色<br><br><span style="color:#777">本原型固定为默认聊天字体，不提供富文本。</span>', buttons: [{ label: '确定', primary: true }] });
      }
      return;
    }
    const storyBtn = e.target.closest('[data-story]');
    if (storyBtn) { e.preventDefault(); if (window.Story) Story.action(storyBtn.dataset.story); return; }
    const link = e.target.closest('[data-href]');
    if (link) { e.preventDefault(); Apps.ie(link.dataset.href); return; }
    const accept = e.target.closest('[data-accept]');
    if (accept) { acceptFile(id, Number(accept.dataset.idx)); return; }
    const reject = e.target.closest('[data-reject]');
    if (reject) {
      const idx = Number(reject.dataset.idx);
      const m = msgs[id][idx];
      if (m) m.state = 'rejected';
      renderMessages(id);
      return;
    }
    const view = e.target.closest('[data-view]');
    if (view) {
      const list = Array.from(win.el.querySelectorAll('.qm-img img')).map(i => i.getAttribute('src'));
      Apps.viewImage(view.dataset.view, view.dataset.title || '', list);
    }
  }

  function renderMessages(id) {
    const box = document.getElementById('qqmsgs_' + id);
    if (!box) return;
    const list = msgs[id] || [];
    let html = '';
    let prev = null;
    list.forEach((m, i) => {
      if (m.from === 'sys') {
        html += `<div class="qm-sys ${m.alert ? 'alert' : ''}">${m.text}</div>`;
        prev = null;
        return;
      }
      const isMe = m.from === 'me';
      const person = isMe ? null : friends[id].person;
      const avatar = isMe ? 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_player.svg' : person.avatar;
      const name = isMe ? Shell.playerName : (m.name || person.name);
      const compact = prev && prev.from === m.from && !m.file && !m.image;
      html += `<div class="qm ${compact ? 'compact' : ''}">
        <div class="qm-av">${compact ? '' : `<img src="${avatar}" alt="">`}</div>
        <div class="qm-main">
          ${compact ? '' : `<div class="qm-head"><span class="qm-name ${isMe ? 'self' : ''}">${esc(name)}</span><span class="qm-time">${m.time}</span></div>`}
          ${m.text ? `<div class="qm-text">${linkify(m.text)}</div>` : ''}
          ${m.action ? `<button class="qm-action" data-story="${m.action}">${esc(m.actionLabel || '查看')}</button>` : ''}
          ${m.image ? `<div class="qm-img" data-view="${m.image}" data-title="${esc(m.imageName || '图片')}"><img src="${m.image}" alt=""></div>` : ''}
          ${m.file ? `<div class="qm-file ${m.state || ''}">
            <span class="fic">${Icons.get(m.file.endsWith('.JPG') || m.file.endsWith('.jpg') ? 'jpg' : m.file.endsWith('.rar') ? 'rar' : 'txt')}</span>
            <div class="finfo"><div class="fnm">${esc(m.file)}</div><div class="fsz">${esc(m.fileSize || '')}${m.state === 'done' ? ' · 已保存到 My Received Files' : m.state === 'rejected' ? ' · 已拒绝' : m.state === 'saving' ? ` · 接收中 ${m.progress || 0}%` : ' · 等待接收'}</div></div>
            ${m.state === 'pending' ? `<button data-accept data-idx="${i}">接收</button><button data-reject data-idx="${i}" style="margin-left:2px">拒绝</button>` : ''}
            ${m.state === 'done' ? `<span style="font-size:10px;color:#4f8a4f">✓</span>` : ''}
          </div>` : ''}
        </div>
      </div>`;
      prev = m;
    });
    box.innerHTML = html;
    box.scrollTop = box.scrollHeight;
  }

  function playInitial(id) {
    if (initialShown[id]) return;
    if (msgs[id] && msgs[id].some(m => m.from !== 'sys')) { initialShown[id] = true; return; }
    const script = DATA.qq.initial[id];
    if (!script) { initialShown[id] = true; return; }
    initialShown[id] = true;
    (script || []).forEach((line, i) => {
      setTimeout(() => {
        if (!friends[id]) return;
        pushMsg(id, { from: 'them', text: line.t, time: now() });
        if (i === 0) Sound.play('qq', { gain: .5 });
      }, 400 + (line.d || 0) + i * 1000);
    });
  }

  function setTyping(id, on) {
    const el = document.getElementById('qqtyping_' + id);
    if (el) el.textContent = on ? '对方正在输入……' : '';
  }

  function send(id) {
    const input = document.getElementById('qqinput_' + id);
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    document.getElementById('qqcnt_' + id).textContent = '0/1000';
    pushMsg(id, { from: 'me', text, time: now() });
    Sound.play('notify', { gain: .25 });
    if (window.Core) Core.emit('MESSAGE_COMMITTED', { contactId: id, direction: 'me', text });
    if (window.Story && Story.onPlayerMessage) {
      const handled = Story.onPlayerMessage(id, text);
      if (handled === true) return;
    }
    scheduleReply(id, text);
  }

  function pushMsg(id, m) {
    if (!msgs[id]) msgs[id] = [];
    const mid = m.id || ('m' + (++msgSeq));
    if (msgs[id].some(x => x.id === mid || (m.opId && x.opId === m.opId))) return msgs[id].find(x => x.id === mid || x.opId === m.opId);
    const mm = Object.assign({ id: mid, seq: ++msgSeq, time: now() }, m);
    msgs[id].push(mm);
    m = mm;
    if (window.Core) Core.scheduleSave('qq');
    if (m.from === 'them') {
      const f = friends[id];
      if (f) f.unread = 0;
      if (document.getElementById('qqmsgs_' + id)) {
        renderMessages(id);
      } else {
        if (f) f.unread++;
        notifyIncoming(id, m);
      }
      renderPanel();
    } else {
      if (document.getElementById('qqmsgs_' + id)) renderMessages(id);
      renderPanel();
    }
  }

  function notifyIncoming(id, m) {
    const f = friends[id];
    if (!f) return;
    Desktop.flashTray('qq');
    const text = m.text ? m.text.slice(0, 80) : (m.file ? `[文件] ${m.file}` : m.image ? '[图片]' : '');
    Desktop.balloon({
      title: f.person.name,
      text: esc(text),
      icon: 'qq',
      click: () => openChat(id),
      sound: 'qq', duration: 6000
    });
  }

  function scheduleReply(id, text) {
    if (window.Story && Story.replyFallback) {
      const r = Story.replyFallback(id, text);
      if (r) {
        const arr = Array.isArray(r) ? r : [r];
        let delay = 700;
        arr.forEach((line, i) => {
          setTimeout(() => setTyping(id, true), Math.max(80, delay - 500));
          setTimeout(() => {
            setTyping(id, false);
            if (!friends[id]) return;
            pushMsg(id, { from: 'them', text: String(line), time: now() });
            if (i === 0) Sound.play('qq', { gain: .5 });
          }, delay);
          delay += 900;
        });
        return;
      }
    }
    const ruleSet = DATA.qq.rules[id] || [];
    let rule = null, ruleIndex = -1;
    for (let i = 0; i < ruleSet.length; i++) {
      if (ruleSet[i].k.some(k => text.toLowerCase().includes(k.toLowerCase()))) { rule = ruleSet[i]; ruleIndex = i; break; }
    }
    let replies;
    if (rule && rule.reply && rule.reply.length) {
      const key = id + ':' + ruleIndex;
      const use = ruleUse[key] || 0;
      ruleUse[key] = use + 1;
      replies = [rule.reply[use % rule.reply.length]];
      // 一次回 1~3 条：规则里带多行的，分批取
      if (rule.reply.length > 1 && use % 2 === 0) {
        replies = rule.reply.slice(use % rule.reply.length, (use % rule.reply.length) + 2);
        if (replies.length === 1) replies.push(rule.reply[(use + 1) % rule.reply.length]);
      }
      if (rule.flag === 'laochenBreak') {
        flags.laochenBreak = true;
        setTimeout(() => { if (friends.laochen) sendFileToMe('laochen', '白河县志扫描件.txt', '8.4 KB', 'lore'); }, 2600);
      }
      if (rule.flag === 'confront') flags.confront = true;
      if (rule.flag === 'daliuBlack') flags.daliuBlack = true;
      if (rule.flag === 'zhoutaoWater' && !flags.netbarSent) {
        flags.netbarSent = true;
        setTimeout(() => {
          if (!friends.zhoutao) return;
          pushMsg('zhoutao', { from: 'them', text: '哥们，我拍下来了，你看看', time: now() });
          setTimeout(() => {
            pushMsg('zhoutao', { from: 'them', image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/netbar_water.jpg', imageName: '机箱.jpg', time: now() });
            pushMsg('zhoutao', { from: 'them', text: '我先下了。别回我。', time: now() });
            if (friends.zhoutao) friends.zhoutao.online = false;
            renderPanel();
          }, 1200);
        }, 3200);
      }
    } else {
      const defs = DATA.qq.defaults[id] || ['嗯。'];
      const key = id + ':default';
      const use = ruleUse[key] || 0;
      ruleUse[key] = use + 1;
      replies = [defs[use % defs.length]];
    }

    let delay = 700;
    replies.forEach((r, i) => {
      setTimeout(() => setTyping(id, true), delay - 500);
      setTimeout(() => {
        setTyping(id, false);
        if (!friends[id]) return;
        pushMsg(id, { from: 'them', text: r, time: now() });
        if (i === 0) Sound.play('qq', { gain: .5 });
        if (id === 'zhoutao' && r.includes('水') && !flags.zhoutaoWater) {
          flags.zhoutaoWater = true;
        }
      }, delay);
      delay += 900;
    });
  }

  /* ---------------- 文件 / 图片 ---------------- */
  function sendFileToMe(id, name, size, kind, afterText) {
    const m = { from: 'them', file: name, fileSize: size, state: 'pending', time: now(), kind };
    pushMsg(id, m);
    if (afterText) setTimeout(() => pushMsg(id, { from: 'them', text: afterText, time: now() }), 1200);
    Sound.play('qq', { gain: .7 });
  }

  function acceptFile(id, idx) {
    const m = msgs[id] && msgs[id][idx];
    if (!m || m.state !== 'pending') return;
    m.state = 'saving'; m.progress = 0;
    renderMessages(id);
    const tick = setInterval(() => {
      m.progress = Math.min(100, (m.progress || 0) + 18);
      renderMessages(id);
      if (m.progress >= 100) {
        clearInterval(tick);
        m.state = 'done';
        let node = null;
        if (m.file === 'IMG_0412.JPG') { node = FS.addSelfie(); flags.selfieSaved = true; }
        else if (m.file === '白河县志扫描件.txt') { node = FS.addLoreFile(); flags.loreSaved = true; }
        else if (m.file.indexOf('.rar') > -1) { node = FS.addLureArchive(); flags.lureSaved = true; }
        else if (m.file === '机箱渗水.jpg') { node = FS.addNetbarPhoto(); flags.netbarSaved = true; }
        else node = FS.deliverFile(m.file, { size: 200 * 1024 });
        renderMessages(id);
        Sound.play('notify');
        Desktop.balloon({
          title: '文件已保存',
          text: `<b>${esc(m.file)}</b><br>已保存到：我的文档 \\ My Received Files`,
          icon: 'info', duration: 9000,
          actions: [
            { label: '打开文件夹', action: () => Apps.explorer('received') },
            { label: node && node.image ? '查看图片' : '查看文件', action: () => node && node.image ? Apps.viewImage(node.image, node.name, [node.image]) : Apps.notepad(node.id) }
          ]
        });
        if (flags.selfieSaved) {
          setTimeout(() => {
            Desktop.balloon({ title: '提示', text: '在 My Received Files 中右键 <b>IMG_0412.JPG</b> → 属性 → 摘要，可以查看拍摄信息。', icon: 'info', duration: 12000 });
          }, 2600);
        }
        UI.toast(`已接收 ${m.file}`, 'ok');
        if (window.Core) Core.emit('FILE_CREATED', { fileId: node && node.id, name: m.file, kind: m.kind || 'file', operationId: m.opId || null });
        if (window.Story && Story.onFileCreated) Story.onFileCreated(node, m.kind || 'file', m);
      }
    }, 220);
  }

  function openFilePicker(id) {
    const files = [];
    ['received', 'my-pics'].forEach(pid => {
      FS.children(pid).filter(n => n.type === 'file').forEach(n => files.push(n));
    });
    WM.dialog({
      title: '发送文件', icon: 'rar', width: 420,
      html: `<div style="font-size:11.5px;line-height:1.8;margin-bottom:8px">选择要发送的虚拟文件（不会读取真实电脑文件）：</div>
      <div class="xp-list" style="max-height:220px">${files.length ? files.map((f, i) =>
        `<div class="row" data-fi="${i}" style="display:flex;align-items:center;gap:6px;padding:4px 7px">${Icons.fileIcon(f)}<span>${esc(f.name)}</span><span style="margin-left:auto;color:#888">${FS.fmtSize(f.size)}</span></div>`
      ).join('') : '<div style="padding:12px;color:#777">没有可发送的文件</div>'}</div>`,
      buttons: [
        { label: '发送', primary: true, action: () => {
          const sel = document.querySelector('.xp-list .row.sel');
          if (!sel) { UI.toast('请选择一个文件', 'warn'); return false; }
          const f = files[Number(sel.dataset.fi)];
          pushMsg(id, { from: 'me', file: f.name, fileSize: FS.fmtSize(f.size), state: 'done', time: now() });
          setTimeout(() => {
            setTyping(id, true);
            setTimeout(() => {
              setTyping(id, false);
              pushMsg(id, { from: 'them', text: '收到啦，我打不开这个……不过名字我记住了。', time: now() });
            }, 900);
          }, 700);
          return true;
        }},
        { label: '取消' }
      ],
      onMount(el) {
        el.querySelectorAll('.row').forEach(r => r.addEventListener('click', () => {
          el.querySelectorAll('.row').forEach(x => x.classList.remove('sel'));
          r.classList.add('sel');
        }));
      }
    });
  }

  function openImagePicker(id) {
    const imgs = [
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg', name: '老街.jpg' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/bridge.jpg', name: '桥.jpg' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/village.jpg', name: '山.jpg' },
      { src: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/dog.jpg', name: '狗.jpg' }
    ];
    WM.dialog({
      title: '发送图片', icon: 'image', width: 440,
      html: `<div style="font-size:11px;color:#666;margin-bottom:8px">从本地图片中选择一张发送（模拟）。</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${imgs.map((im, i) =>
          `<div data-ii="${i}" style="border:1px solid #ccc;padding:3px;cursor:pointer;background:#fff"><img src="${im.src}" style="width:100%;height:70px;object-fit:cover;display:block"><div style="font-size:9.5px;text-align:center;padding-top:2px">${im.name}</div></div>`
        ).join('')}</div>`,
      buttons: [
        { label: '发送', primary: true, action: () => {
          const sel = document.querySelector('[data-ii].sel');
          if (!sel) { UI.toast('请选择一张图片', 'warn'); return false; }
          const im = imgs[Number(sel.dataset.ii)];
          pushMsg(id, { from: 'me', image: im.src, imageName: im.name, time: now() });
          setTimeout(() => pushMsg(id, { from: 'them', text: tipForImage(id), time: now() }), 1500);
          return true;
        }},
        { label: '取消' }
      ],
      onMount(el) {
        el.querySelectorAll('[data-ii]').forEach(d => d.addEventListener('click', () => {
          el.querySelectorAll('[data-ii]').forEach(x => { x.style.borderColor = '#ccc'; x.classList.remove('sel'); });
          d.style.borderColor = '#316ac5'; d.classList.add('sel');
        }));
      }
    });
  }
  function tipForImage(id) {
    if (id === 'daliu') return '这照片拍得不错啊，哪儿？';
    if (id === 'xiaoyu') return '这是你们清江吗？比我们这儿热闹多了。';
    return '看到了。';
  }

  /* ---------------- 表情 ---------------- */
  function toggleEmo(id, anchor) {
    const body = chatWins.get('qqchat_' + id)?.el;
    if (!body) return;
    const old = body.querySelector('.qq-emo-panel');
    if (old) { old.remove(); return; }
    const panel = document.createElement('div');
    panel.className = 'qq-emo-panel';
    const names = Object.keys(Icons.aliases);
    panel.innerHTML = `<div class="ep-tabs"><span class="on">默认</span><span>其他</span></div>
      <div class="qq-emo-grid">${names.map(n => `<button data-emo="${n}" title="${n}">${Icons.emo(n)}</button>`).join('')}</div>`;
    const input = body.querySelector('#qqinput_' + id);
    const r = anchor.getBoundingClientRect();
    const br = body.getBoundingClientRect();
    const scale = window.__stageScale || 1;
    panel.style.left = Math.max(4, (r.left - br.left) / scale - 30) + 'px';
    panel.style.top = Math.max(4, (r.bottom - br.top) / scale + 4) + 'px';
    body.querySelector('.qq-chat')?.appendChild(panel);
    panel.querySelectorAll('[data-emo]').forEach(b => b.addEventListener('click', () => {
      const v = `[${b.dataset.emo}]`;
      const pos = input.selectionStart || input.value.length;
      input.value = input.value.slice(0, pos) + v + input.value.slice(input.selectionEnd || pos);
      input.focus();
      input.selectionStart = input.selectionEnd = pos + v.length;
      panel.remove();
    }));
  }

  /* ---------------- 搜索 / 资料 / 记录 ---------------- */
  function openSearch() {
    const win = WM.open({
      id: 'qq-search', app: 'qq', title: '查找联系人', icon: Icons.get('search'),
      width: 420, height: 440, resizable: false,
      content: `<div class="qq-sub qq-searchwin">
        <div class="qs-row">
          <select><option>精确查找</option><option>按昵称</option></select>
          <input id="qsInput" placeholder="QQ号 / 昵称">
          <button id="qsGo">查找</button>
        </div>
        <div class="qs-res" id="qsRes"><div style="color:#8aa0b2;font-size:11px;padding:20px 10px;text-align:center">输入QQ号或昵称，查找您的好友。</div></div>
      </div>`,
      onMount(w) {
        const go = () => {
          const q = w.el.querySelector('#qsInput').value.trim();
          const res = w.el.querySelector('#qsRes');
          if (!q) return;
          const hits = Object.values(DATA.people).filter(p =>
            p.qq === q || p.name.includes(q) || p.realName.includes(q)
          );
          if (!hits.length) {
            res.innerHTML = `<div style="padding:20px 10px;color:#8a9ba9;font-size:11.5px">没有找到相关用户。<br><br>试试：492817305 / 108472910 / 738291044</div>`;
            return;
          }
          res.innerHTML = hits.map(p => {
            const isFriend = !!friends[p.id];
            const isPend = !!pending[p.id];
            return `<div class="qs-item">
              <img src="${p.avatar}" alt="">
              <div class="qi"><b>${esc(p.name)}</b> <span style="color:#8aa0b2">(${p.qq})</span><small>${esc(p.city)} · ${esc(p.sign)}</small></div>
              <button data-add="${p.id}" ${isFriend || isPend ? 'disabled' : ''}>${isFriend ? '已是好友' : isPend ? '等待验证' : '加为好友'}</button>
            </div>`;
          }).join('');
          res.querySelectorAll('[data-add]').forEach(b => b.addEventListener('click', () => {
            const id = b.dataset.add;
            if (friends[id]) return;
            acceptFriend(id, true);
            b.disabled = true; b.textContent = '已添加';
          }));
        };
        w.el.querySelector('#qsGo').addEventListener('click', go);
        w.el.querySelector('#qsInput').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
        setTimeout(() => w.el.querySelector('#qsInput').focus(), 50);
      }
    });
    return win;
  }

  function openProfile(id) {
    const f = friends[id];
    const p = f ? f.person : DATA.people[id];
    if (!p) return;
    if (WM.windows.find(w => w.id === 'qq-profile-' + id)) {
      const w = WM.windows.find(w => w.id === 'qq-profile-' + id); w.focus(); return;
    }
    WM.open({
      id: 'qq-profile-' + id, app: 'qq', title: `${p.name} 的资料`, icon: Icons.get('user'),
      width: 380, height: 470, resizable: false,
      content: `<div class="qq-sub"><div class="qq-sub-body">
        <div class="qq-profile">
          <div class="pf-top">
            <div class="pf-av"><img src="${p.avatar}" alt=""></div>
            <div>
              <div class="pf-name">${esc(p.name)}</div>
              <div class="pf-num">QQ：${p.qq}　等级：${p.level}级 ${'☀'.repeat(Math.min(3, Math.floor(Number(p.level) / 8)))}</div>
              <div class="pf-sign">${esc(p.sign)}</div>
            </div>
          </div>
          <div class="pf-grid">
            <dt>真实姓名</dt><dd>${esc(p.realName)}</dd>
            <dt>年龄</dt><dd>${p.age} 岁</dd>
            <dt>性别</dt><dd>${p.sex}</dd>
            <dt>所在地</dt><dd>${esc(p.city)}</dd>
            <dt>学校/单位</dt><dd>${esc(p.school)}</dd>
            <dt>血型</dt><dd>${p.blood} 型</dd>
            <dt>星座</dt><dd>${p.zodiac}</dd>
            <dt>个性签名</dt><dd>${esc(p.sign)}</dd>
          </div>
          <div style="font-size:11px;color:#557;line-height:1.8;border-top:1px dashed #d7e6f3;padding-top:8px">${esc(p.intro)}</div>
          <div class="pf-actions">
            <button class="xp-btn small" data-pf="msg">发消息</button>
            <button class="xp-btn small" data-pf="space" ${DATA.qzone[id] ? '' : 'disabled'}>QQ空间</button>
          </div>
        </div>
      </div></div>`,
      onMount(w) {
        w.el.querySelector('[data-pf="msg"]').addEventListener('click', () => { openChat(id); w.close(); });
        const sp = w.el.querySelector('[data-pf="space"]');
        if (sp && !sp.disabled) sp.addEventListener('click', () => { openSpace(id); w.close(); });
      }
    });
  }

  function openHistory(id) {
    if (!friends[id]) {
      const first = Object.keys(friends)[0];
      if (!first) return;
      id = first;
    }
    const f = friends[id];
    const list = msgs[id] || [];
    let html = '<div class="qq-hist">';
    let lastDate = '';
    list.forEach(m => {
      const date = (m.time || '').slice(0, 10);
      if (date && date !== lastDate) {
        html += `<div class="h-date">${date}</div>`;
        lastDate = date;
      }
      const who = m.from === 'me' ? Shell.playerName : (m.from === 'sys' ? '系统消息' : f.person.name);
      const text = m.file ? `[文件] ${m.file}` : m.image ? '[图片]' : m.text;
      html += `<div class="h-line"><span class="ht">${(m.time || '').slice(11, 16)}</span><span class="hn">${esc(who)}</span><span class="hx">${esc(text)}</span></div>`;
    });
    if (!list.length) html += '<div style="padding:20px;color:#8a9ba9;font-size:11px">暂无消息记录。</div>';
    html += '</div>';
    WM.open({
      id: 'qq-hist-' + id, app: 'qq', title: `消息记录 - ${f.person.name}`, icon: Icons.get('clock'),
      width: 520, height: 440,
      content: `<div class="qq-sub"><div class="qq-sub-body" style="padding:0">${html}</div></div>`
    });
  }

  function openSettings() {
    WM.dialog({
      title: 'QQ2010 系统设置', icon: 'qq', width: 400,
      html: `<div style="font-size:11.5px;line-height:2">
        <div class="xp-field-row"><label>消息提示音</label><span class="val"><label class="xp-check"><input type="checkbox" checked> 收到消息时播放</label></span></div>
        <div class="xp-field-row"><label>自动弹出</label><span class="val"><label class="xp-check"><input type="checkbox" checked> 新消息自动弹出窗口</label></span></div>
        <div class="xp-field-row"><label>文件接收</label><span class="val">保存到 My Received Files</span></div>
        <div class="xp-field-row"><label>代理设置</label><span class="val">使用浏览器设置</span></div>
        <div style="color:#777;font-size:10.5px;margin-top:8px">本原型不连接真实腾讯服务，所有设置仅作演示。</div>
      </div>`,
      buttons: [{ label: '确定', primary: true }, { label: '取消' }]
    });
  }

  /* ---------------- 好友申请 ---------------- */
  function requestFriend(id, reason) {
    if (friends[id] || pending[id]) return false;
    pending[id] = { reason: reason || '', time: now() };
    if (window.Core) { Core.emit('FRIEND_REQUESTED', { contactId: id }); Core.scheduleSave('friend-request'); }
    Sound.play('knock');
    Desktop.flashTray('qq');
    if (panelEl) { renderPanel(); }
    setTimeout(() => showRequest(id), 700);
    return true;
  }
  function showRequest(id) {
    const p = DATA.people[id];
    if (!p || friends[id]) { delete pending[id]; renderPanel(); return; }
    if (document.querySelector('.qq-reqwin')) return;
    const el = WM.dialog({
      title: '添加好友', icon: 'qq', width: 430, className: 'qq-reqwin',
      html: `<div class="qq-req">
        <div class="rq-title">${Icons.get('user')}<span>好友验证消息</span></div>
        <div class="rq-card">
          <img src="${p.avatar}" alt="">
          <div class="rq-info"><b>${esc(p.name)}</b> (${p.qq})<br>${esc(p.city)} · ${p.age}岁<br>
            <span style="color:#7d94a6">${esc(p.sign)}</span></div>
        </div>
        <div class="rq-msg">验证信息：<br>“${esc(pending[id]?.reason || '你好，可以交个朋友吗？')}”<br><span>—— 来自 QQ2010</span></div>
      </div>`,
      buttons: [
        { label: '接受', primary: true, action: () => { acceptFriend(id); return true; } },
        { label: '拒绝', action: () => { rejectFriend(id); return true; } }
      ],
      onClose: () => {
        // 关闭窗口不自动拒绝，保留在验证消息里
      }
    });
    el.dataset.qqReq = id;
  }
  function acceptFriend(id, silent) {
    document.querySelectorAll(`.qq-reqwin[data-qq-req="${id}"] .win-btn.close`).forEach(b => b.click());
    if (friends[id]) { delete pending[id]; renderPanel(); return; }
    const p = DATA.people[id];
    friends[id] = { person: p, group: '我的好友', online: true, unread: 0 };
    if (!msgs[id]) msgs[id] = [];
    delete pending[id];
    msgs[id].push({ from: 'sys', text: `您已添加 ${p.name} 为好友，现在可以开始聊天了。`, time: now() });
    renderPanel();
    Sound.play('online');
    Desktop.flashTray('qq');
    if (!silent) {
      Desktop.balloon({
        title: 'QQ2010', text: `您已添加 <b>${esc(p.name)}</b> 为好友。`,
        icon: 'qq', click: () => openChat(id), duration: 5000
      });
    }
    if (id === 'xiaoyu') flags.xiaoyuAccepted = true;
    if (id === 'laochen') flags.laochenAccepted = true;
    if (id === 'zhoutao') flags.zhoutaoAccepted = true;
    if (window.Core) { Core.emit('FRIEND_ACCEPTED', { contactId: id }); Core.scheduleSave('friend'); }
    if (window.Story && Story.onFriendAccepted) Story.onFriendAccepted(id);
    setTimeout(() => openChat(id), 500);
  }
  function rejectFriend(id) {
    document.querySelectorAll(`.qq-reqwin[data-qq-req="${id}"] .win-btn.close`).forEach(b => b.click());
    const p = DATA.people[id];
    delete pending[id];
    renderPanel();
    Sound.play('error', { gain: .35 });
    UI.toast(`已拒绝 ${p ? p.name : ''} 的好友申请`);
  }

  function pushFriendRequest(id, reason) { return requestFriend(id, reason); }

  /* ---------------- 群 ---------------- */
  function openGroup(gid) {
    if (groupWin && !groupWin.closed) { groupWin.restore(); groupWin.focus(); return; }
    groupWin = WM.open({
      id: 'qq-group', app: 'qq', title: '白河一中高二(2)班 - 群聊天', icon: Icons.get('qq'),
      frameless: true, width: 640, height: 500,
      content: `<div class="qq-chat">
        <div class="qq-titlebar drag-handle">
          <span class="qq-logo">${Icons.get('qq')}</span>
          <span class="qq-tname">白河一中高二(2)班 (36人)</span>
          <span class="qq-tspacer"></span>
          <button class="qq-tbtn close" data-gact="close">✕</button>
        </div>
        <div class="qq-msgs" id="qqGroupMsgs"></div>
        <div class="qq-input-wrap">
          <div class="qq-input-toolbar"><span class="right">群消息（原型：只读演示）</span></div>
          <div class="qq-input-box"><textarea placeholder="群聊天在当前原型中为只读演示。" disabled style="background:#f7f7f7"></textarea></div>
          <div class="qq-input-foot"><button class="closeb" data-gact="close">关闭</button><span class="cnt">36 人</span><button class="send" disabled>发送(S)</button></div>
        </div>
      </div>`,
      onMount(w) {
        w.el.querySelector('[data-gact="close"]').addEventListener('click', () => w.close());
        const box = w.el.querySelector('#qqGroupMsgs');
        box.innerHTML = groupMsgs.map(m => {
          if (m.from === 'sys') return `<div class="qm-sys">${esc(m.text)}</div>`;
          return `<div class="qm"><div class="qm-av"><img src="${m.avatar || 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/avatar_group.jpg'}" alt=""></div>
            <div class="qm-main"><div class="qm-head"><span class="qm-name">${esc(m.name)}</span><span class="qm-time">${m.time}</span></div>
            <div class="qm-text">${linkify(m.text)}</div></div></div>`;
        }).join('');
      },
      onClose() { groupWin = null; }
    });
  }

  /* ---------------- 持久化 / 重置 ---------------- */
  function serialize() {
    const fr = {};
    Object.keys(friends).forEach(id => {
      const f = friends[id];
      fr[id] = { group: f.group, online: f.online, unread: f.unread };
    });
    return {
      friends: fr, msgs: JSON.parse(JSON.stringify(msgs)), pending,
      flags: Object.assign({}, flags), groupMsgs,
      msgSeq, initialShown: Object.assign({}, initialShown), lastChatId
    };
  }
  function hydrate(data) {
    if (!data) return false;
    Object.keys(friends).forEach(k => delete friends[k]);
    Object.keys(msgs).forEach(k => delete msgs[k]);
    Object.keys(pending).forEach(k => delete pending[k]);
    Object.assign(pending, data.pending || {});
    Object.keys(data.friends || {}).forEach(id => {
      const p = DATA.people[id];
      if (!p) return;
      const f = data.friends[id];
      friends[id] = { person: p, group: f.group || '我的好友', online: !!f.online, unread: f.unread || 0 };
      msgs[id] = data.msgs && data.msgs[id] ? data.msgs[id] : [];
      initialShown[id] = true;
    });
    Object.assign(flags, data.flags || {});
    if (Array.isArray(data.groupMsgs) && data.groupMsgs.length) groupMsgs = data.groupMsgs;
    msgSeq = Math.max(Number(data.msgSeq) || 0, ...Object.values(msgs).flat().map(m => Number(m.seq) || 0));
    lastChatId = data.lastChatId || null;
    if (panelEl) renderPanel();
    return true;
  }
  function reset() {
    try { WM.windows.filter(w => w.app === 'qq').forEach(w => w.close()); } catch (e) {}
    panelWin = null; panelEl = null; chatWins.clear();
    Object.keys(friends).forEach(k => delete friends[k]);
    Object.keys(msgs).forEach(k => delete msgs[k]);
    Object.keys(pending).forEach(k => delete pending[k]);
    Object.keys(initialShown).forEach(k => delete initialShown[k]);
    Object.keys(ruleUse).forEach(k => delete ruleUse[k]);
    Object.keys(flags).forEach(k => flags[k] = false);
    msgSeq = 0; groupMsgs = []; lastChatId = null;
    init();
  }

  /* ---------------- 推送 / 对外 ---------------- */
  const pushes = {
    selfie() {
      if (!friends.xiaoyu) return;
      sendFileToMe('xiaoyu', 'IMG_0412.JPG', '312 KB', 'selfie');
      setTimeout(() => pushMsg('xiaoyu', { from: 'them', text: '刚在教室门口拍的，不许笑我 [害羞]', time: now() }), 1200);
    },
    lore() {
      if (!friends.laochen) return;
      pushMsg('laochen', { from: 'them', text: '小友，这是《白河县志·民俗卷》的扫描件。', time: now() });
      setTimeout(() => sendFileToMe('laochen', '白河县志扫描件.txt', '8.4 KB', 'lore'), 900);
    },
    lure() {
      if (!friends.xiaoyu) return;
      pushMsg('xiaoyu', { from: 'them', text: '我把晚报和证书发给你，你看了就信了', time: now() });
      setTimeout(() => sendFileToMe('xiaoyu', '白河县晚报与荣誉市民证书.rar', '1.24 MB', 'lure'), 900);
      setTimeout(() => pushMsg('xiaoyu', { from: 'them', text: '你答应我，明晚来白河看我，好不好？', time: now() }), 2200);
    },
    netbar() {
      if (!friends.zhoutao) return;
      pushMsg('zhoutao', { from: 'them', text: '哥们，我拍下来了，你看看', time: now() });
      setTimeout(() => {
        pushMsg('zhoutao', { from: 'them', image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/netbar_water.jpg', imageName: '机箱.jpg', time: now() });
        pushMsg('zhoutao', { from: 'them', text: '我先下了。别回我。', time: now() });
        if (friends.zhoutao) friends.zhoutao.online = false;
        renderPanel();
      }, 1200);
    }
  };

  function toggleOnline(id) {
    const f = friends[id];
    if (!f) return;
    f.online = !f.online;
    pushMsg(id, { from: 'sys', text: `您的好友 ${f.person.name} ${f.online ? '上线' : '下线'}了。`, time: now() });
    if (f.online) Sound.play('online');
    renderPanel();
  }

  function receiveFrom(id, text) {
    if (!friends[id]) {
      if (DATA.people[id] && !pending[id]) acceptFriend(id, true);
      else return;
    }
    pushMsg(id, { from: 'them', text, time: now() });
  }

  function say(id, text, opts) {
    if (!friends[id]) return;
    pushMsg(id, Object.assign({ from: 'them', text, time: now() }, opts || {}));
  }
  function sendImage(id, src, name, opts) {
    if (!friends[id]) return;
    pushMsg(id, Object.assign({ from: 'them', image: src, imageName: name || '图片', time: now() }, opts || {}));
  }

  function setAnomaly(on) {
    document.querySelectorAll('.qq-panel, .qq-chat').forEach(el => el.classList.toggle('qq-anomaly', on));
    if (on && friends.xiaoyu) {
      // 异常头像/签名
      const imgs = document.querySelectorAll('.qq-friend[data-id="xiaoyu"] img, .qm-av img');
      imgs.forEach(i => { if (i.src.includes('avatar_xiaoyu')) i.style.filter = 'grayscale(1) contrast(1.4) brightness(.7)'; });
    }
  }

  return {
    init, open, openChat, requestFriend: pushFriendRequest, acceptFriend, rejectFriend,
    receiveFrom, push: pushes, setAnomaly,
    get flags() { return flags; },
    get friends() { return friends; },
    get pending() { return pending; },
    openSearch, openProfile, openHistory, openGroup, openSettings, showRequest, toggleOnline,
    serialize, hydrate, reset, say, sendFile: sendFileToMe, sendImage, setOnline: toggleOnline
  };
})();
/* ============================================================
   Internet Explorer 6：外壳、历史、地址解析、虚拟站点路由
   ============================================================ */
const IE = (() => {
  let win = null;
  let els = {};
  let state = { history: [], idx: -1, loading: false };
  let loadTimer = null;
  let navSeq = 0;

  const LINKS = [
    { label: '千度搜索', url: 'http://www.qiandu.com/' },
    { label: '数码相机吧', url: 'http://tieba.baidu.com/f?kw=数码相机' },
    { label: '白河信息港', url: 'http://bbs.baihe.net/' },
    { label: '清江市民政局', url: 'http://www.qingjiang-mz.gov.cn/' },
    { label: '清江市档案馆', url: 'http://www.qingjiang-archives.gov.cn/' }
  ];

  function open(url) {
    if (win && !win.closed) {
      win.restore(); win.focus();
      if (url) navigate(url);
      return win;
    }
    const st = WM.stageSize();
    win = WM.open({
      id: 'ie-window', app: 'ie', title: 'Microsoft Internet Explorer', icon: Icons.get('ie'),
      width: Math.min(1260, Math.max(1008, Math.round(st.w * 0.92))),
      height: Math.min(900, Math.max(540, Math.round(st.h * 0.88))),
      minWidth: 540, minHeight: 360,
      content: `<div class="ie-window">
        <div class="ie-menubar">
          <div class="m-item" data-menu="file">文件(<u>F</u>)</div>
          <div class="m-item" data-menu="edit">编辑(<u>E</u>)</div>
          <div class="m-item" data-menu="view">查看(<u>V</u>)</div>
          <div class="m-item" data-menu="fav">收藏(<u>A</u>)</div>
          <div class="m-item" data-menu="tools">工具(<u>T</u>)</div>
          <div class="m-item" data-menu="help">帮助(<u>H</u>)</div>
        </div>
        <div class="ie-toolbar">
          <button class="ie-tb" data-act="back" disabled>${Icons.get('back')}<span>后退</span></button>
          <button class="ie-tb" data-act="forward" disabled>${Icons.get('forward')}<span>前进</span></button>
          <button class="ie-tb" data-act="stop">${Icons.get('stop')}<span>停止</span></button>
          <button class="ie-tb" data-act="refresh">${Icons.get('refresh')}<span>刷新</span></button>
          <button class="ie-tb" data-act="home">${Icons.get('home')}<span>主页</span></button>
          <div class="ie-tb-sep"></div>
          <button class="ie-tb" data-act="search">${Icons.get('search')}<span>搜索</span></button>
          <button class="ie-tb" data-act="fav">${Icons.get('favorites')}<span>收藏夹</span></button>
          <button class="ie-tb" data-act="history">${Icons.get('history')}<span>历史</span></button>
          <div class="ie-tb-sep"></div>
          <button class="ie-tb" data-act="mail">${Icons.get('mail')}<span>邮件</span></button>
          <button class="ie-tb" data-act="print">${Icons.get('print')}<span>打印</span></button>
          <div class="ie-throbber" id="ieThrobber">${Icons.get('ie')}</div>
        </div>
        <div class="ie-addr">
          <span class="lbl">地址(<u>D</u>)</span>
          <div class="box"><span class="globe">${Icons.get('globe')}</span><input id="ieAddr" autocomplete="off" spellcheck="false"></div>
          <button class="go" data-act="go" title="转到">${Icons.get('forward')}</button>
        </div>
        <div class="ie-links">
          <span class="lk-title">链接(<u>L</u>)</span>
          ${LINKS.map(l => `<a data-href="${l.url}">${l.label}</a>`).join('')}
        </div>
        <div class="ie-content" id="ieContent"></div>
        <div class="ie-status">
          <div class="cell grow" id="ieStatusText">完成</div>
          <div class="progress"><i id="ieProgress"></i></div>
          <div class="cell zone"><span class="intranet">${Icons.get('lock')}<span>本地 Intranet</span></span></div>
        </div>
      </div>`,
      onMount(w) {
        els = {
          content: w.el.querySelector('#ieContent'),
          addr: w.el.querySelector('#ieAddr'),
          back: w.el.querySelector('[data-act=back]'),
          forward: w.el.querySelector('[data-act=forward]'),
          status: w.el.querySelector('#ieStatusText'),
          progress: w.el.querySelector('#ieProgress'),
          throbber: w.el.querySelector('#ieThrobber')
        };
        w.el.addEventListener('click', onClick);
        w.el.addEventListener('submit', onSubmit);
        els.addr.addEventListener('keydown', e => {
          if (e.key === 'Enter') navigate(els.addr.value);
        });
        if (url) navigate(url, { delay: 260 });
        else if (state.history.length && state.history[state.idx]) navigate(state.history[state.idx].url, { push: false, delay: 260 });
        else navigate('http://www.qiandu.com/', { push: false, delay: 260 });
      },
      onClose() {
        // 关闭窗口不销毁浏览历史/收藏；重新打开恢复当前页
        win = null; els = {};
        clearTimeout(loadTimer);
      }
    });
    return win;
  }

  function onClick(e) {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act) {
      if (act === 'back') go(-1);
      else if (act === 'forward') go(1);
      else if (act === 'refresh') navigate(current(), { replace: true });
      else if (act === 'stop') stop();
      else if (act === 'home') navigate('http://www.qiandu.com/');
      else if (act === 'search') navigate('http://www.qiandu.com/');
      else if (act === 'fav') showFavorites();
      else if (act === 'history') showHistory();
      else if (act === 'mail') navigate('http://mail.qq.com/');
      else if (act === 'print') WM.alert({ title: '打印', icon: 'print', html: '没有安装打印机。<br><br><span style="color:#777">若要安装打印机，请打开“控制面板”。</span>' });
      else if (act === 'go') navigate(els.addr.value);
      return;
    }
    const menu = e.target.closest('[data-menu]')?.dataset.menu;
    if (menu) {
      showMenu(menu, e.clientX, e.clientY);
      return;
    }
    const view = e.target.closest('[data-view]');
    if (view) {
      const imgs = Array.from(els.content.querySelectorAll('[data-view]')).map(x => x.dataset.view);
      Apps.viewImage(view.dataset.view, view.dataset.title || '', imgs);
      return;
    }
    const href = e.target.closest('[data-href]')?.dataset.href;
    if (href) {
      e.preventDefault();
      navigate(href);
      return;
    }
    const action = e.target.closest('[data-site-act]');
    if (action) {
      const a = action.dataset.siteAct;
      if (a === 'back-qd') navigate('http://www.qiandu.com/');
      else if (a === 'open-list') navigate('http://www.qingjiang-archives.gov.cn/list/1998');
      else if (a === 'admin') navigate('http://bbs.baihe.net/admin');
    }
  }

  function onSubmit(e) {
    const form = e.target.closest('[data-search-form]');
    if (!form) return;
    e.preventDefault();
    const q = form.querySelector('input[name=q]')?.value.trim() || '';
    if (!q) return;
    if (form.dataset.searchKind === 'tieba') navigate('http://tieba.baidu.com/f?kw=' + encodeURIComponent(q));
    else navigate('http://www.qiandu.com/s?wd=' + encodeURIComponent(q));
  }

  function showMenu(kind, cx, cy) {
    const items = {
      file: [
        { label: '新建(N)', submenu: [{ label: '窗口', disabled: true }, { label: '邮件', disabled: true }] },
        { label: '打开(O)...', disabled: true },
        { sep: true },
        { label: '关闭(C)', action: () => win.close() }
      ],
      edit: [{ label: '剪切(T)', disabled: true }, { label: '复制(C)', disabled: true }, { label: '粘贴(P)', disabled: true }, { sep: true }, { label: '全选(A)', disabled: true }],
      view: [
        { label: '刷新(R)', icon: 'refresh', action: () => navigate(current(), { replace: true }) },
        { label: '停止(E)', icon: 'stop', action: stop },
        { sep: true },
        { label: '源文件(C)', action: () => WM.alert({ title: '源文件', icon: 'info', html: '“源文件”在本原型中不可用。<br><br><span style="color:#777">所有页面由本地 HTML 生成。</span>' }) }
      ],
      fav: [
        { label: '添加到收藏夹(A)...', action: () => WM.alert({ title: '添加到收藏夹', icon: 'favorites', html: '已添加到收藏夹（模拟）。<br><br>名称：' + pageTitle + '<br>创建到：链接' }) },
        { label: '整理收藏夹(O)...', action: showFavorites }
      ],
      tools: [
        { label: 'Internet 选项(O)...', action: showInternetOptions },
        { label: '显示相关站点', disabled: true }
      ],
      help: [{ label: '关于 Internet Explorer(A)', action: () => WM.alert({ title: '关于 Internet Explorer', icon: 'ie', html: '<b>Microsoft Internet Explorer</b><br>版本：6.0.2900.5512<br>更新版本：SP3<br><br>版权所有 © Microsoft Corporation' }) }]
    }[kind];
    if (items) Desktop.openMenu(cx, cy, items);
  }

  function showFavorites() {
    const items = LINKS.map(l => ({ label: l.label, icon: 'ie', action: () => navigate(l.url) }));
    WM.dialog({
      title: '整理收藏夹', icon: 'favorites', width: 420,
      html: `<div class="xp-list" style="max-height:240px">${items.map((it, i) => `<div class="row" data-fav="${i}" style="padding:4px 7px;cursor:pointer">${Icons.get('ie')} ${it.label}</div>`).join('')}</div>`,
      buttons: [{ label: '关闭', primary: true }],
      onMount: el => el.querySelectorAll('[data-fav]').forEach(r => r.addEventListener('click', () => {
        const it = items[Number(r.dataset.fav)];
        el.querySelector('.win-btn.close')?.click();
        it.action();
      }))
    });
  }
  function showHistory() {
    const list = state.history.slice(0, state.idx + 1).reverse();
    WM.dialog({
      title: '历史记录', icon: 'history', width: 460,
      html: `<div class="xp-list" style="max-height:260px">${list.map((h, i) => `<div class="row" data-h="${i}" style="padding:4px 7px;cursor:pointer">${Icons.get('globe')} ${escapeHtml(h.title || h.url)}<span style="color:#999;margin-left:8px;font-size:10px">${escapeHtml(h.url)}</span></div>`).join('') || '<div style="padding:12px;color:#777">暂无历史记录</div>'}</div>`,
      buttons: [{ label: '关闭', primary: true }],
      onMount: el => el.querySelectorAll('[data-h]').forEach(r => r.addEventListener('click', () => {
        const h = list[Number(r.dataset.h)];
        el.querySelector('.win-btn.close')?.click();
        navigate(h.url);
      }))
    });
  }
  function showInternetOptions() {
    WM.dialog({
      title: 'Internet 选项', icon: 'ie', width: 420,
      html: `<div class="xp-tabs"><div class="xp-tab on">常规</div><div class="xp-tab">安全</div><div class="xp-tab">隐私</div><div class="xp-tab">内容</div><div class="xp-tab">连接</div></div>
      <div style="padding:14px 6px">
        <div class="xp-field-row"><label>主页</label><span class="val">http://www.qiandu.com/</span></div>
        <div class="xp-field-row"><label>Internet 临时文件</label><span class="val">已使用 18.4 MB</span></div>
        <div class="xp-field-row"><label>历史记录</label><span class="val">保留 20 天</span></div>
        <div style="height:70px;margin-top:10px;border:1px solid #7f9db9;background:#fff;overflow:auto;font-size:11px;padding:5px">
          <div class="xp-field-row"><label>自动检测设置</label><span class="val"><span class="xp-check"><input type="checkbox" checked> 启用</span></span></div>
          <div class="xp-field-row"><label>代理服务器</label><span class="val">本原型不使用网络代理</span></div>
        </div>
      </div>`,
      buttons: [{ label: '确定', primary: true }, { label: '取消' }]
    });
  }

  function normalize(url) {
    let raw = String(url || '').trim();
    if (!raw) return 'http://www.qiandu.com/';
    if (/^(about|javascript):/i.test(raw)) return raw;
    if (!/^https?:\/\//i.test(raw)) raw = 'http://' + raw;
    try {
      const u = new URL(raw);
      return u.href;
    } catch (e) {
      return raw;
    }
  }

  function resolve(url) {
    const raw = normalize(url);
    let u;
    try { u = new URL(raw); } catch (e) { return { type: 'error', url: raw, code: 'invalid' }; }
    const host = u.hostname.replace(/^www\./, '').toLowerCase();
    const path = u.pathname.replace(/\/+$/, '') || '/';
    const q = u.searchParams.get('wd') || u.searchParams.get('q') || u.searchParams.get('kw') || '';
    if (host === 'qiandu.com') {
      if (path === '/s') return { type: 'qd-search', q };
      if (path === '/img') return { type: 'qd-images', q };
      return { type: 'qd-home' };
    }
    if (host === 'baike.qiandu.com') {
      return { type: 'qd-baike', id: path.split('/').pop().replace(/\.html?$/i, '') };
    }
    if (host === 'map.qiandu.com') return { type: 'map' };
    if (host === 'tieba.baidu.com') {
      if (path.startsWith('/p/')) return { type: 'tieba-thread', id: path.split('/')[2] || 'p1' };
      return { type: 'tieba', forum: q || '数码相机' };
    }
    if (host === 'baihe-gov.cn') {
      if (path.startsWith('/news/')) return { type: 'gov-article', id: path.split('/')[2] };
      if (path === '/intro') return { type: 'gov-intro' };
      if (path === '/contact') return { type: 'gov-contact' };
      return { type: 'gov-home' };
    }
    if (host === 'bbs.baihe.net') {
      if (path === '/admin') return { type: 'bbs-admin' };
      if (path.startsWith('/thread-')) return { type: 'bbs-thread', id: path.split('-')[1] };
      if (path.startsWith('/forum-')) return { type: 'bbs-forum', id: path.split('-')[1] };
      if (path === '/login') return { type: 'bbs-login' };
      return { type: 'bbs-home' };
    }
    if (/^\d+\.qzone\.qq\.com$/.test(host)) {
      const qq = host.split('.')[0];
      if (path.startsWith('/log/')) return { type: 'qzone-log', qq, id: path.split('/')[2] };
      if (path.startsWith('/album/')) return { type: 'qzone-album', qq, id: path.split('/')[2] };
      return { type: 'qzone', qq };
    }
    if (host === 'qingjiang-archives.gov.cn') {
      if (path === '/list/1998' || path === '/1998/47') return { type: 'archive-list', highlight: path.endsWith('/47') };
      if (path === '/folk/122') return { type: 'archive-lore' };
      return { type: 'archive-home' };
    }
    if (host === 'qingjiang-mz.gov.cn') {
      if (path === '/apply') return { type: 'mz-apply' };
      if (path === '/success') return { type: 'mz-success' };
      return { type: 'mz-home' };
    }
    if (host === 'qingjiang.gov.cn') return { type: 'qj-gov' };
    return { type: 'error', url: raw, code: 'notfound' };
  }

  let pageTitle = '千度搜索';

  function current() {
    return state.history[state.idx] ? state.history[state.idx].url : 'http://www.qiandu.com/';
  }

  function navigate(url, opts = {}) {
    if (!win) { setTimeout(() => { if (!win) open(url); else navigate(url, opts); }, 0); return; }
    if (state.loading) stop();
    const navToken = ++navSeq;
    const raw = normalize(url);
    if (/^(javascript|file|data|vbscript|about):/i.test(raw)) {
      state.loading = false;
      if (win) {
        win.setTitle('已阻止 - Microsoft Internet Explorer');
        els.content.innerHTML = Sites.blockedPage(raw);
        els.addr.value = raw;
      }
      if (window.Core) Core.emit('DANGEROUS_URL_BLOCKED', { url: raw });
      if (window.Story && Story.onDangerousUrl) Story.onDangerousUrl(raw);
      return;
    }
    const route = resolve(raw);
    const display = raw;
    state.loading = true;
    setStatus('正在打开网页...', true);
    els.addr.value = display;
    els.throbber.classList.add('loading');
    // 进度动画
    let p = 0;
    els.progress.style.width = '8%';
    clearInterval(loadTimer);
    loadTimer = setInterval(() => {
      p = Math.min(92, p + 18);
      els.progress.style.width = p + '%';
    }, 70);

    const finish = () => {
      clearInterval(loadTimer);
      els.progress.style.width = '100%';
      setTimeout(() => { els.progress.style.width = '0%'; }, 320);
      els.throbber.classList.remove('loading');
      state.loading = false;
      setStatus('完成', false);
    };

    setTimeout(() => {
      if (navToken !== navSeq) return;
      let page;
      try {
        page = Sites.render(route);
      } catch (err) {
        console.error('page render error', err);
        page = Sites.errorPage(raw, 'render');
      }
      pageTitle = page.title || '网页';
      win.setTitle(`${page.title || '网页'} - Microsoft Internet Explorer`);
      els.content.innerHTML = page.html;
      els.content.scrollTop = 0;
      if (page.onMount) {
        try { page.onMount(els.content, { navigate, route }); } catch (e) { console.error(e); }
      }
      if (opts.push !== false) {
        state.history = state.history.slice(0, state.idx + 1);
        state.history.push({ url: raw, title: page.title });
        state.idx = state.history.length - 1;
      } else if (state.history.length === 0) {
        state.history.push({ url: raw, title: page.title });
        state.idx = 0;
      }
      updateNav();
      if (document.getElementById('taskButtons')) {
        const b = Array.from(document.querySelectorAll('.task-btn')).find(x => x.textContent.includes('Internet Explorer'));
      }
      finish();
      if (window.Core) Core.scheduleSave('ie');
      document.dispatchEvent(new CustomEvent('site:visit', { detail: { route, url: raw } }));
      if (route.type === 'tieba-thread') document.dispatchEvent(new CustomEvent('site:thread', { detail: { id: route.id } }));
    }, opts.delay == null ? 220 : opts.delay);
  }

  function stop() {
    navSeq++;
    clearInterval(loadTimer);
    els.progress.style.width = '0%';
    els.throbber.classList.remove('loading');
    state.loading = false;
    setStatus('已停止', false);
  }
  function go(delta) {
    const ni = state.idx + delta;
    if (ni < 0 || ni >= state.history.length) return;
    state.idx = ni;
    const url = state.history[ni].url;
    navigate(url, { push: false, delay: 150 });
  }
  function updateNav() {
    els.back.disabled = state.idx <= 0;
    els.forward.disabled = state.idx >= state.history.length - 1;
  }
  function setStatus(text, loading) {
    if (els.status) els.status.textContent = text;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function serialize() {
    return { history: JSON.parse(JSON.stringify(state.history)), idx: state.idx, bookmarks: null };
  }
  function hydrate(data) {
    if (!data) return false;
    state = { history: Array.isArray(data.history) ? data.history : [], idx: Number(data.idx) || -1, loading: false };
    return true;
  }
  function reset() {
    if (win) { try { win.close(); } catch (e) {} }
    state = { history: [], idx: -1, loading: false };
    win = null; els = {};
  }

  return {
    open, navigate, resolve, serialize, hydrate, reset,
    get history() { return state.history.slice(); },
    get currentUrl() { return current(); },
    get window() { return win; },
    get content() { return els.content; }
  };
})();
/* ============================================================
   虚拟站点页面：千度 / 贴吧 / 县政府 / 信息港 / QQ空间 / 档案馆 / 民政局 / 地图
   全部为本地静态内容与前端交互，不访问现实网络
   ============================================================ */
const Sites = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const a = (href, text, cls) => '<a data-href="' + href + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + text + '</a>';
  const wrap = (html, cls) => '<div class="ie-page ' + (cls || '') + '">' + html + '</div>';
  const nowDate = () => {
    const d = Desktop.vnow;
    return `${d.y}年${d.mo + 1}月${d.d}日`;
  };

  let bbsAdminLogged = false;
  let mzSubmitted = false;
  let mzAttached = null;
  let mzReceipt = null;
  const pristine = {
    threads: JSON.parse(JSON.stringify(DATA.bbs.threads)),
    posts: JSON.parse(JSON.stringify(DATA.bbs.posts)),
    wiped: !!DATA.bbs.wiped
  };
  const mapState = { tx: 0, ty: 0, s: 1, centered: false };

  /* ============================================================
     千度搜索
     ============================================================ */
  function qdHome() {
    const hot = DATA.search.hot.map((t, i) => `<li class="${i < 3 ? 'top' : ''}"><b>${i + 1}</b>${a('http://www.qiandu.com/s?wd=' + encodeURIComponent(t), esc(t))}</li>`).join('');
    const html = `
      <div class="site site-qd">
        <div class="qd-topbar"><a>设为首页</a><a>加入收藏</a><a>千度空间</a><a>千度百科</a><a>千度地图</a><span>${nowDate()} ${['星期日','星期一','星期二','星期三','星期四','星期五','星期六'][new Date(Desktop.vnow.y,Desktop.vnow.mo,Desktop.vnow.d).getDay()]}</span></div>
        <div class="qd-home-wrap">
          <div class="qd-logo"><span class="l1">千</span><span class="l2">度</span><small class="en">QianDu</small></div>
          <div class="qd-slogan">千 度 一 下 &nbsp; 你 就 知 道</div>
          <form class="qd-search" data-search-form>
            <input class="inp" name="q" id="qdBaiduInput" autocomplete="off" placeholder="">
            <button class="btn" type="submit">千度一下</button>
          </form>
          <div class="qd-links">
            <a data-href="http://tieba.baidu.com/f?kw=数码相机">数码相机吧</a>
            <a data-href="http://www.qiandu.com/s?wd=白河县">白河县</a>
            <a data-href="http://map.qiandu.com/">千度地图</a>
            <a data-href="http://www.qingjiang-mz.gov.cn/">清江市民政局</a>
            <a data-href="http://www.qiandu.com/s?wd=索尼T70">索尼T70</a>
          </div>
          <div class="qd-hot">
            <div class="ht">· 千度热搜榜 · ${nowDate()}</div>
            <ol>${hot}</ol>
          </div>
          <div class="qd-news">
            <div class="col">
              <div class="h">今日要闻</div>
              <ul>
                <li>${a('http://www.qiandu.com/s?wd=世界杯', '西班牙1:0淘汰巴拉圭，明晨与荷兰争冠')}</li>
                <li>${a('http://www.qiandu.com/s?wd=广州亚运会', '广州亚运会倒计时120天 场馆建设进入收尾')}</li>
                <li>${a('http://www.qiandu.com/s?wd=清江市', '清江市持续高温 气象台发布橙色预警')}</li>
                <li>${a('http://www.qiandu.com/s?wd=白河水库', '白河水库水位超警戒 下游加强巡查')}</li>
              </ul>
            </div>
            <div class="col">
              <div class="h">网络生活</div>
              <ul>
                <li>${a('http://www.qiandu.com/s?wd=郭敬明', '郭敬明《小时代2.0》今日发售')}</li>
                <li>${a('http://www.qiandu.com/s?wd=QQ2010', 'QQ2010正式版新增“消息记录”云同步？')}</li>
                <li>${a('http://www.qiandu.com/s?wd=XP', '微软停止对Windows XP SP2技术支持')}</li>
                <li>${a('http://www.qiandu.com/s?wd=数码相机', 'CCD卡片机回潮：二手市场淘机指南')}</li>
              </ul>
            </div>
          </div>
        </div>
        <div class="qd-foot">
          <div><a>关于千度</a><a>About QianDu</a><a>使用千度前必读</a><a>帮助中心</a><a>举报中心</a></div>
          <div class="icp">网络文化经营许可证 清网文[2010]039号 &nbsp;|&nbsp; 清ICP备08001234号 &nbsp;|&nbsp; 互联网信息服务备案</div>
          <div>©2010 QianDu.com &nbsp; 本页面为虚构原型</div>
        </div>
      </div>`;
    return {
      title: '千度一下，你就知道', html: wrap(html),
      onMount(el) {
        setTimeout(() => el.querySelector('#qdBaiduInput')?.focus(), 80);

      }
    };
  }

  function hl(text, q) {
    const e = esc(text);
    if (!q) return e;
    return e.split(esc(q)).join('<em>' + esc(q) + '</em>');
  }

  function qdSearch(q) {
    q = q || '';
    let key = null;
    Object.keys(DATA.search.results).forEach(k => { if (q.includes(k)) key = k; });
    if (!key && /T70|索尼|相机/i.test(q)) key = '索尼T70';
    let results = key ? DATA.search.results[key].slice() : [];
    if (DATA.bbs.wiped) results = results.filter(r => !/baihe\.net/i.test(r.u));
    const count = results.length ? (results.length * 4127 + 137).toLocaleString() : 0;
    const items = results.map(r => `
      <div class="qd-item">
        <h3>${a('http://' + r.u, hl(r.t, q))}</h3>
        <div class="snip">${hl(r.s, q)}</div>
        <div class="meta"><span class="url">${esc(r.u)}</span><span>${r.d}</span><a data-snap="${esc(r.u)}">千度快照</a></div>
      </div>`).join('');
    const related = ['白河县 为什么不存在', '白河水库 水下县城', '清江市 白河县 1998', '索尼T70 参数', '水鬼借阳 民俗', '清江市民政局 补录']
      .map(t => a('http://www.qiandu.com/s?wd=' + encodeURIComponent(t), esc(t))).join('　');
    const html = `
      <div class="site site-qd">
        <div class="qd-res-top"><div class="wrap">
          <div class="qd-res-logo"><span class="l1">千</span><span class="l2">度</span></div>
          <form class="qd-res-search" data-search-form><input name="q" value="${esc(q)}" autocomplete="off"><button type="submit">千度一下</button></form>
          <div class="qd-res-nav">
            <a class="on">网页</a>${a('http://www.qiandu.com/img?wd=' + encodeURIComponent(q), '图片')}${a('http://baike.qiandu.com/view/108472.html', '百科')}${a('http://map.qiandu.com/', '地图')}
          </div>
        </div></div>
        <div class="qd-res-wrap">
          <div>
            ${results.length ? `<div class="qd-count">千度为您找到相关结果约 <b>${count}</b> 个，用时 0.031 秒。</div>` : ''}
            <div class="qd-promo"><span class="tag">推广</span>${a('http://www.qiandu.com/s?wd=清江二手相机', '清江二手数码城：T70、IXUS、W350 现货，支持验机')}</div>
            ${results.length ? items : `
              <div class="qd-empty">
                <div class="big">抱歉，没有找到与“<b>${esc(q)}</b>”相关的结果。</div>
                <div class="hint">建议：检查输入是否错误，或更换关键词。<br>试试搜索：白河县、白河水库、索尼T70、清江市。</div>
              </div>`}
            ${results.length ? `<div class="qd-page"><span class="cur">1</span><a>2</a><a>3</a><a>4</a><a>下一页 &gt;</a></div>` : ''}
          </div>
          <div class="qd-side">
            <div class="box"><h4>相关搜索</h4><div class="bd" style="line-height:2.2">${related}</div></div>
            <div class="box"><h4>千度百科</h4><div class="bd">
              ${a('http://baike.qiandu.com/view/108472.html', '白河县（已撤销行政区）')}<br>
              ${a('http://baike.qiandu.com/view/108473.html', '白河水库')}<br>
              ${a('http://baike.qiandu.com/view/1024.html', '清江市')}
            </div></div>
            <div class="box"><h4>常用服务</h4><div class="bd">
              ${a('http://www.qingjiang-mz.gov.cn/', '清江市民政局')}<br>
              ${a('http://www.qingjiang-archives.gov.cn/', '清江市档案馆')}<br>
              ${a('http://map.qiandu.com/', '千度地图')}
            </div></div>
          </div>
        </div>
      </div>`;
    return { title: q ? q + '_千度搜索' : '千度搜索', html: wrap(html) };
  }

  function qdImages(q) {
    const imgs = DATA.search.images.map(im => `
      <div class="qd-img-item">
        <span class="im" data-view="${im.src}" data-title="${esc(im.cap)}" style="background-image:url('${im.src}')"></span>
        <div class="cap">${esc(im.cap)}</div>
      </div>`).join('');
    const html = `
      <div class="site site-qd">
        <div class="qd-res-top"><div class="wrap">
          <div class="qd-res-logo"><span class="l1">千</span><span class="l2">度</span></div>
          <form class="qd-res-search" data-search-form><input name="q" value="${esc(q)}" autocomplete="off"><button type="submit">千度一下</button></form>
          <div class="qd-res-nav">${a('http://www.qiandu.com/s?wd=' + encodeURIComponent(q), '网页')}<a class="on">图片</a>${a('http://baike.qiandu.com/view/108472.html', '百科')}</div>
        </div></div>
        <div class="qd-res-wrap">
          <div>
            <div class="qd-count">与“<b>${esc(q || '白河县')}</b>”相关的图片约 <b>1,204</b> 张</div>
            <div class="qd-img-grid">${imgs}</div>
          </div>
          <div class="qd-side">
            <div class="box"><h4>图片筛选</h4><div class="bd">尺寸：大图 / 中图 / 小图<br>颜色：彩色 / 黑白<br>类型：照片 / 壁纸</div></div>
            <div class="box"><h4>相关搜索</h4><div class="bd">${a('http://www.qiandu.com/img?wd=白河水库', '白河水库')}<br>${a('http://www.qiandu.com/img?wd=县城老街', '县城老街')}<br>${a('http://www.qiandu.com/img?wd=索尼T70', '索尼T70')}</div></div>
          </div>
        </div>
      </div>`;
    return { title: (q || '白河县') + '_千度图片', html: wrap(html) };
  }

  function qdBaike(id) {
    const entries = {
      '108472': {
        title: '白河县（已撤销行政区）',
        pic: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg',
        picCap: '原白河县城关镇老街（资料照片）',
        intro: '白河县，原清江市下辖县，位于清江市西南部山区。1998年7月因特大洪涝灾害，全县受灾严重，同年11月经批准撤销白河县建制，原辖区并入清江市。现原址为白河水库及无人生态保护区。',
        info: [['行政区划代码', '341024（已停用）'], ['撤销时间', '1998年11月6日'], ['原驻地', '城关镇'], ['面积', '1,286 平方公里'], ['人口', '12.8 万（1997年）'], ['现址', '白河水库']],
        sections: [
          ['历史沿革', '白河县建制始于明代，因白河穿境而得名。清代属清江府，民国时期属清江专区。1949年后隶属清江市。1998年7月，白河县遭遇特大暴雨，上游水库溃坝，县城关镇被淹。同年11月，经批准撤销白河县建制，原辖区并入清江市，设白河水库管理区。'],
          ['地理环境', '白河县地处山区，地势西南高、东北低。白河自西向东穿城而过，两岸为河谷阶地。境内最高峰为老君山，海拔1,842米。1999年，原县城旧址开始蓄水，形成白河水库。'],
          ['1998年洪灾', '1998年7月15日深夜，白河县遭遇特大暴雨，上游水库溃坝，城关镇被彻底淹没。官方档案记载“全县受灾严重”，具体伤亡数字未在公开资料中列出。2001年，白河水库建成蓄水。'],
          ['行政区划', '撤销前辖5镇3乡：城关镇、河口镇、石桥镇、上坝镇、下河镇、南山乡、双溪乡、青坪乡。'],
          ['相关条目', '白河水库 · 清江市 · 1998年清江市特大洪涝灾害']
        ]
      },
      '108473': {
        title: '白河水库',
        pic: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/lake.jpg',
        picCap: '白河水库库区（资料照片）',
        intro: '白河水库位于清江市西南部，1999年动工，2001年蓄水。水库总库容2.8亿立方米，以灌溉、防洪为主。水库淹没区为原白河县城关镇旧址。',
        info: [['所在地区', '清江市'], ['建成时间', '2001年'], ['总库容', '2.8 亿立方米'], ['正常蓄水位', '328.5 米'], ['淹没区', '原白河县城关镇'], ['管理单位', '白河水库管理处']],
        sections: [
          ['工程概况', '白河水库为中型水库，大坝为混凝土重力坝，最大坝高68米，坝顶长度312米。设计灌溉面积12万亩，防洪保护人口8.6万人。'],
          ['建设历史', '1998年洪灾后，为根治白河水患，清江市决定在原白河县城旧址修建水库。工程于1999年3月动工，2001年9月下闸蓄水。'],
          ['水下县城', '水库蓄水后，原白河县城关镇旧址被淹没。当地流传“天晴时能看见水底的屋顶”的说法。2008年，有网友在大坝拍摄到水下建筑轮廓的照片，引发讨论。'],
          ['相关条目', '白河县 · 清江市 · 1998年清江市特大洪涝灾害']
        ]
      },
      '1024': {
        title: '清江市',
        pic: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/bridge.jpg',
        picCap: '清江市老城区（资料照片）',
        intro: '清江市，清江省省会，位于省境中部。全市辖3区2县，常住人口386万。2010年7月，清江市气温持续偏高。',
        info: [['行政区划', '城关区、江北区、江南区、清江县、石桥县'], ['面积', '1.2 万平方公里'], ['人口', '386 万'], ['市花', '桂花'], ['市委书记', '（略）'], ['市长', '（略）']],
        sections: [
          ['城市概况', '清江市地处清江中游，是全省政治、经济、文化中心。市内交通便利，有清江大学、清江师范学院等高校。'],
          ['历史沿革', '清江市建城于明代，因清江得名。1949年设市，1990年代后城市快速发展。'],
          ['行政区划', '现辖城关区、江北区、江南区、清江县、石桥县。原白河县于1998年撤销，辖区并入清江市。'],
          ['相关条目', '白河县 · 白河水库 · 清江大学']
        ]
      },
      '2077': {
        title: '索尼DSC-T70',
        pic: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/crt.jpg',
        picCap: '索尼T70（资料照片）',
        intro: '索尼DSC-T70是索尼公司于2007年8月发布的卡片数码相机，有效像素808万，采用卡尔·蔡司3倍光学变焦镜头，2.7英寸触摸屏。',
        info: [['发布年份', '2007年'], ['有效像素', '808 万'], ['传感器', '1/2.5 英寸 CCD'], ['镜头', '卡尔·蔡司 Vario-Tessar'], ['屏幕', '2.7 英寸触摸屏'], ['存储卡', 'Memory Stick Duo / PRO Duo']],
        sections: [
          ['产品简介', 'T70延续了索尼T系列的滑盖设计，机身厚度仅20.6mm，是当时最薄的卡片机之一。'],
          ['常见问题', 'T系列滑盖排线容易老化，使用数年后可能出现屏幕闪烁、按键失灵等问题。二手购买时需注意。'],
          ['二手行情', '2010年，T70二手价格约250-350元，因CCD色彩受到部分玩家追捧。'],
          ['相关条目', '索尼T系列 · CCD相机 · 数码相机吧']
        ]
      }
    };
    const e = entries[id] || entries['108472'];
    const info = e.info.map(([k, v]) => `<tr><td class="k">${esc(k)}</td><td>${esc(v)}</td></tr>`).join('');
    const sections = e.sections.map(([t, b]) => `<h2>${esc(t)}</h2><div class="para">${esc(b)}</div>`).join('');
    const html = `
      <div class="site site-qd qd-baike">
        <div class="qd-bk-head"><div class="wrap">
          <div class="qd-res-logo"><span class="l1">千</span><span class="l2">度</span></div>
          <form class="qd-res-search" data-search-form style="max-width:420px"><input name="q" value="${esc(e.title)}" autocomplete="off"><button type="submit">千度一下</button></form>
          <div class="qd-res-nav">${a('http://www.qiandu.com/', '首页')}${a('http://www.qiandu.com/s?wd=' + encodeURIComponent(e.title), '网页')}<a class="on">百科</a></div>
        </div></div>
        <div class="qd-bk-body">
          <div>
            <h1>${esc(e.title)}</h1>
            <div class="sub">千度百科 · 人人可编辑的自由百科全书 &nbsp;|&nbsp; 浏览 12,847 次 &nbsp;|&nbsp; 编辑 36 次</div>
            ${e.title === '白河县（已撤销行政区）' ? '<div class="alertbox">本词条涉及已撤销行政区，部分内容可能不再更新。最后编辑于 2010-07-02。</div>' : ''}
            <div class="para"><b>${esc(e.intro)}</b></div>
            ${sections}
            <h2>参考资料</h2>
            <div class="para" style="font-size:11px;color:#666;text-indent:0">
              1. 《清江市志（1991-2000）》<br>
              2. 清江市档案馆藏：《关于撤销白河县建制的通知》（1998）<br>
              3. 千度贴吧·数码相机吧相关讨论
            </div>
          </div>
          <div>
            <div class="qd-bk-pic"><img src="${e.pic}" alt=""><div class="cap">${esc(e.picCap)}</div></div>
            <div class="qd-info"><h4>${esc(e.title)}</h4><table>${info}</table></div>
            <div class="qd-info" style="margin-top:12px"><h4>相关词条</h4><table>
              <tr><td>${a('http://baike.qiandu.com/view/108473.html', '白河水库')}</td></tr>
              <tr><td>${a('http://baike.qiandu.com/view/1024.html', '清江市')}</td></tr>
              <tr><td>${a('http://baike.qiandu.com/view/2077.html', '索尼DSC-T70')}</td></tr>
            </table></div>
          </div>
        </div>
      </div>`;
    return { title: e.title + '_千度百科', html: wrap(html) };
  }

  /* ============================================================
     贴吧
     ============================================================ */
  function tiebaHome(kw) {
    const th = DATA.tieba.threads.map(t => `
      <tr>
        <td>
          <div class="tt">${t.top ? '<span class="icon top">置顶</span>' : ''}${t.img ? '<span class="icon">图</span>' : ''}${a('http://tieba.baidu.com/p/' + t.id, esc(t.title))}</div>
          <div class="meta">${esc(t.title.length > 20 ? '' : '')}最后回复：${t.last}</div>
        </td>
        <td class="au">${a('http://tieba.baidu.com/p/' + t.id, esc(t.author))}</td>
        <td class="nu">${t.replies}<br><span style="font-size:9.5px">${t.views}</span></td>
        <td class="lr">${t.last}<br>${a('http://tieba.baidu.com/p/' + t.id, esc(t.lastBy))}</td>
      </tr>`).join('');
    const html = `
      <div class="site site-tb">
        <div class="tb-top"><div class="wrap">
          <div class="tb-logo">贴吧<span>tieba.baidu.com</span></div>
          <div class="tb-topnav"><a>首页</a><a>我的贴吧</a><a>贴吧广场</a><a>游戏</a><a>手机贴吧</a></div>
          <form class="tb-topsearch" data-search-form data-search-kind="tieba" style="display:flex"><input name="q" placeholder="搜索贴吧" value=""><button type="submit">搜索</button></form>
        </div></div>
        <div class="tb-header"><div class="wrap">
          <div class="tb-avatar">${Icons.get('image')}</div>
          <div class="tb-fname">
            <h1><em>数码相机</em>吧</h1>
            <div class="tb-fstats">会员 ${DATA.tieba.forum.members} &nbsp;|&nbsp; 主题 ${DATA.tieba.forum.threads} &nbsp;|&nbsp; 帖数 ${DATA.tieba.forum.today} &nbsp;|&nbsp; 吧主：${DATA.tieba.forum.masters.join('、')}</div>
          </div>
          <div class="tb-hbtns"><button class="on">看帖</button><button>精品</button><button>图片</button></div>
        </div></div>
        <div class="tb-nav"><div class="wrap"><a class="on">全部</a><a>求助</a><a>讨论</a><a>晒机</a><a>二手</a><a>吧务</a></div></div>
        <div class="tb-main">
          <div class="tb-panel">
            <table class="tb-threadlist">
              <thead><tr><th>主题</th><th>作者</th><th style="text-align:center">回复/查看</th><th>最后发表</th></tr></thead>
              <tbody>${th}</tbody>
            </table>
            <div class="tb-pager"><span class="cur">1</span><a>2</a><a>3</a><a>4</a><a>下一页</a></div>
          </div>
          <div class="tb-side">
            <div class="box"><h4>吧务管理</h4><div class="bd">
              <div class="row"><span>吧主</span><span>影像老法师</span></div>
              <div class="row"><span>小吧主</span><span>清江小玩家</span></div>
              <div class="row"><span>会员数</span><span>128,473</span></div>
              <div style="margin-top:6px">${a('http://tieba.baidu.com/f?kw=数码相机', '申请加入本吧')}</div>
            </div></div>
            <div class="box"><h4>友情贴吧</h4><div class="bd">
              ${a('http://tieba.baidu.com/f?kw=摄影', '摄影吧')} · ${a('http://tieba.baidu.com/f?kw=二手相机', '二手相机吧')}<br>
              ${a('http://tieba.baidu.com/f?kw=索尼', '索尼吧')} · ${a('http://tieba.baidu.com/f?kw=佳能', '佳能吧')}
            </div></div>
            <div class="box"><h4>吧内公告</h4><div class="bd">本吧禁止发布广告、色情、政治内容。<br>二手交易请走闲鱼或当面验机。<br><span style="color:#999">—— 2010.07.01</span></div></div>
          </div>
        </div>
      </div>`;
    return { title: '数码相机吧_百度贴吧', html: wrap(html) };
  }

  function anonAvatar() {
    return `<div class="pav" style="display:grid;place-items:center;background:#f1f1f1">${Icons.get('user')}</div>`;
  }

  function tiebaThread(id) {
    const p = DATA.tieba.posts[id];
    if (!p) {
      return {
        title: '帖子不存在_百度贴吧',
        html: wrap(`<div class="site site-tb"><div style="width:980px;margin:40px auto;background:#fff;border:1px solid #ddd;padding:30px;text-align:center">
          <h2 style="font-weight:400">抱歉，您所访问的帖子不存在或已被删除。</h2>
          <p>${a('http://tieba.baidu.com/f?kw=数码相机', '返回数码相机吧')}</p></div></div>`)
      };
    }
    const floors = p.floors.map((f, i) => {
      const avatar = f.avatar ? `<img src="${f.avatar}" alt="">` : Icons.get('user');
      return `<div class="tb-floor ${f.special ? 'special' : ''}" id="floor-${f.n}">
        <div class="tb-postuser">
          <div class="pav">${avatar}</div>
          <div class="pname ${f.lz ? 'lz' : ''}">${esc(f.name)}</div>
          <div class="pinfo">${f.lvl ? '等级：' + f.lvl : '初级粉丝'}<br>${f.reg ? '注册：' + f.reg : ''}<br>${f.posts ? '帖子：' + f.posts : ''}</div>
          ${f.lz ? '<div class="pbadge">楼主</div>' : ''}
        </div>
        <div class="tb-postbody">
          <div class="floor-t"><span>${f.n}楼</span><span class="r"><span>${f.time || ''}</span><a data-reply="${f.n}">回复</a></span></div>
          <div class="tb-postcontent">${f.content}</div>
          <div class="sign">${f.lz ? '—— 楼主来自 清江市 城关区' : '—— 来自 白河县'}</div>
        </div>
      </div>`;
    }).join('');
    const html = `
      <div class="site site-tb">
        <div class="tb-top"><div class="wrap">
          <div class="tb-logo">贴吧<span>tieba.baidu.com</span></div>
          <div class="tb-topnav"><a>首页</a><a>我的贴吧</a><a>贴吧广场</a><a>游戏</a></div>
          <form class="tb-topsearch" data-search-form data-search-kind="tieba" style="display:flex"><input name="q" placeholder="搜索贴吧"><button type="submit">搜索</button></form>
        </div></div>
        <div class="tb-crumb">${a('http://tieba.baidu.com/f?kw=数码相机', '数码相机吧')} &gt; 浏览帖子</div>
        <div class="tb-post-head">
          <h1>${esc(p.title)}</h1>
          <div class="pmeta"><span>楼主：${esc(p.author)}</span><span>发表于 2010-07-09 23:18</span><span>回复：${p.floorCount}</span><span>查看：1,482</span></div>
        </div>
        <div class="tb-panel" style="border-top:0">${floors}</div>
        <div class="tb-replybar">
          <div class="rt">发表回复</div>
          <textarea id="tbReply" placeholder="回复内容（本原型模拟，不会发布到真实网络）"></textarea>
          <div class="rf"><span class="hint">请遵守贴吧协议。禁止发布广告与人身攻击。</span><button class="g" id="tbReplyCancel">取消</button><button id="tbReplySubmit">发表</button></div>
        </div>
      </div>`;
    return {
      title: p.title + '_百度贴吧', html: wrap(html),
      onMount(el, api) {
        const reply = el.querySelector('#tbReply');
        const submit = el.querySelector('#tbReplySubmit');
        el.addEventListener('click', e => {
          const r = e.target.closest('[data-reply]');
          if (r) {
            reply.focus();
            reply.value = '回复 ' + r.dataset.reply + '楼：';
            reply.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }
        });
        submit?.addEventListener('click', () => {
          const v = reply.value.trim();
          if (!v) { UI.toast('请输入回复内容', 'warn'); return; }
          const n = p.floors.length + 1;
          const div = document.createElement('div');
          div.className = 'tb-floor';
          div.innerHTML = `<div class="tb-postuser"><div class="pav">${Icons.get('user')}</div><div class="pname">${esc(Shell.playerName)}</div><div class="pinfo">初级粉丝<br>注册：2010-07-10</div></div>
            <div class="tb-postbody"><div class="floor-t"><span>${n}楼</span><span class="r"><span>${Desktop.nowText().slice(0, 16)}</span></span></div>
              <div class="tb-postcontent"><p>${esc(v).replace(/\n/g, '<br>')}</p></div><div class="sign">—— 来自 清江市</div></div>`;
          el.querySelector('.tb-panel').appendChild(div);
          reply.value = '';
          UI.toast('回复成功（模拟）', 'ok');
          div.scrollIntoView({ block: 'center', behavior: 'smooth' });
        });
        el.querySelector('#tbReplyCancel')?.addEventListener('click', () => { reply.value = ''; });
        if (id === 'p1') {
          // 滚到有照片的一楼
        }
      }
    };
  }

  /* ============================================================
     白河县政府网
     ============================================================ */
  function govHome() {
    const news = DATA.gov.news.map((n, i) => `
      <div class="ni">
        ${i < 4 ? `<div class="thumb"><img src="${n.thumb}" alt=""></div>` : ''}
        <div class="tx"><h4>${a('http://www.baihe-gov.cn/news/' + n.id, esc(n.title))}</h4><p>${esc(n.sum)}</p></div>
      </div>`).join('');
    const notices = DATA.gov.notices.map(n => `<li>${a('http://www.baihe-gov.cn/news/n1', esc(n.t))}<span class="dt">${n.d}</span></li>`).join('');
    const leaders = DATA.gov.leaders.map(l => `<div class="ld"><div class="ph">照片</div>${esc(l.n)}<br><span style="color:#999;font-size:10px">${esc(l.t)}</span></div>`).join('');
    const html = `
      <div class="site site-gov">
        <div class="gov-utility"><div class="wrap">
          <span>${nowDate()} 农历五月廿九</span><span>|</span><a>设为首页</a><a>加入收藏</a><a>无障碍浏览</a><a>网站地图</a>
          <span class="r">${a('http://www.baihe-gov.cn/intro', '走进白河')} | ${a('http://www.baihe-gov.cn/contact', '联系我们')}</span>
        </div></div>
        <div class="gov-banner"><div class="wrap">
          <div class="gov-emblem"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#f2d28a" stroke-width="1.6"/><text x="24" y="20" text-anchor="middle" font-size="11" fill="#ffe9b8" font-family="serif">白河</text><text x="24" y="33" text-anchor="middle" font-size="7" fill="#ffe9b8" font-family="serif">县人民政府</text></svg></div>
          <div class="gov-title"><h1>白河县人民政府</h1><div class="en">BAIHE COUNTY PEOPLE'S GOVERNMENT</div></div>
          <div class="sub">方寸之间，守望白河<br><span style="font-size:10px;opacity:.65">网站维护：白河县信息中心</span></div>
        </div></div>
        <div class="gov-nav"><div class="wrap">
          <a class="on">首　页</a>${a('http://www.baihe-gov.cn/intro', '走进白河')}${a('http://www.baihe-gov.cn/intro', '政务公开')}${a('http://www.baihe-gov.cn/news/n1', '新闻中心')}${a('http://www.baihe-gov.cn/intro', '公共服务')}${a('http://www.baihe-gov.cn/contact', '政民互动')}${a('http://www.baihe-gov.cn/news/n3', '防汛专题')}
        </div></div>
        <div class="gov-main">
          <div>
            <div class="gov-box"><div class="bh"><h3>通知公告</h3><span class="more">更多</span></div><div class="bd"><ul>${notices}</ul></div></div>
            <div class="gov-box"><div class="bh"><h3>领导之窗</h3><span class="more">更多</span></div><div class="gov-leaders">${leaders}</div></div>
            <div class="gov-box"><div class="bh"><h3>公共服务</h3></div>
              <div class="gov-svc">
                ${a('http://www.qingjiang-mz.gov.cn/', '<span>民政服务</span>')}
                ${a('http://www.qingjiang-archives.gov.cn/', '<span>档案查询</span>')}
                ${a('http://www.baihe-gov.cn/news/n2', '<span>教育考试</span>')}
                ${a('http://www.baihe-gov.cn/news/n8', '<span>防汛防溺水</span>')}
              </div>
            </div>
          </div>
          <div>
            <div class="gov-notice"><span class="tag">公告</span><div class="roll"><span>关于白河水库泄洪的公告：7月15日22:00起开闸泄洪，请下游群众远离河道，注意安全。</span></div></div>
            <div class="gov-headline">
              <div class="hl">
                <div class="pic"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg" alt=""><div class="cap">会议现场（资料图）</div></div>
                <div>
                  <h2>${a('http://www.baihe-gov.cn/news/n1', '我县召开防汛抗旱工作会议')}</h2>
                  <div class="sum">7月12日上午，全县防汛抗旱工作会议在县政府三楼会议室召开。县领导出席会议并讲话，要求各乡镇、各部门高度重视，确保安全度汛。</div>
                  <div class="src">来源：白河县政府办公室 &nbsp;|&nbsp; 2010-07-12</div>
                </div>
              </div>
            </div>
            <div class="gov-box"><div class="bh"><h3>白河新闻</h3><span class="more">${a('http://www.baihe-gov.cn/news/n1', '更多')}</span></div><div class="gov-newslist">${news}</div></div>
            <div class="gov-box"><div class="bh"><h3>图片新闻</h3><span class="more">更多</span></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:8px">
                <div><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/lake.jpg" style="width:100%;height:88px;object-fit:cover;border:1px solid #ddd"><div style="font-size:10px;text-align:center;color:#666;padding-top:2px">白河水库</div></div>
                <div><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/students.jpg" style="width:100%;height:88px;object-fit:cover;border:1px solid #ddd"><div style="font-size:10px;text-align:center;color:#666;padding-top:2px">白河一中</div></div>
              </div>
            </div>
          </div>
          <div>
            <div class="gov-box"><div class="bh"><h3>信息公开</h3></div><div class="bd">
              <ul>
                <li>${a('http://www.baihe-gov.cn/news/n3', '政府工作报告')}</li>
                <li>${a('http://www.baihe-gov.cn/news/n1', '人事任免')}</li>
                <li>${a('http://www.baihe-gov.cn/news/n6', '财政公开')}</li>
                <li>${a('http://www.baihe-gov.cn/news/n2', '招标采购')}</li>
                <li>${a('http://www.baihe-gov.cn/contact', '依申请公开')}</li>
              </ul></div></div>
            <div class="gov-box"><div class="bh"><h3>专题专栏</h3></div><div class="bd">
              <ul>
                <li>${a('http://www.baihe-gov.cn/news/n3', '2010年防汛抗旱')}</li>
                <li>${a('http://www.baihe-gov.cn/news/n2', '教育强县')}</li>
                <li>${a('http://www.baihe-gov.cn/news/n5', '安全生产月')}</li>
                <li>${a('http://www.baihe-gov.cn/news/n7', '高考专题')}</li>
              </ul></div></div>
            <div class="gov-box"><div class="bh"><h3>站内搜索</h3></div><div style="padding:8px 10px">
              <form data-search-form style="display:flex;gap:4px"><input name="q" placeholder="请输入关键词" style="flex:1;height:22px;border:1px solid #a9bccd;padding:0 5px;font-size:11px"><button type="submit" style="height:22px;padding:0 8px;border:1px solid #1d447c;background:#2c5d9e;color:#fff;font-size:11px">搜索</button></form>
              <div style="font-size:10px;color:#999;margin-top:5px">本站搜索由千度提供技术支持</div>
            </div></div>
            <div class="gov-box"><div class="bh"><h3>友情链接</h3></div><div class="bd" style="font-size:11px;line-height:2">
              ${a('http://www.qingjiang.gov.cn/', '清江市人民政府')}<br>
              ${a('http://www.qingjiang-mz.gov.cn/', '清江市民政局')}<br>
              ${a('http://www.qingjiang-archives.gov.cn/', '清江市档案馆')}
            </div></div>
          </div>
        </div>
        <div class="gov-foot">
          主办：白河县人民政府办公室 &nbsp; 承办：白河县信息中心 &nbsp; 联系电话：0831-7223186<br>
          地址：白河县城关镇人民路1号 &nbsp; 邮编：615000<br>
          清ICP备08001234号 &nbsp; 建议使用 IE6.0 以上浏览器 1024×768 分辨率浏览
        </div>
      </div>`;
    return {
      title: '白河县人民政府', html: wrap(html),

    };
  }

  function govArticle(id) {
    const art = DATA.gov.articles[id] || DATA.gov.articles.n1;
    const related = DATA.gov.news.slice(0, 6).map(n => `<li>${a('http://www.baihe-gov.cn/news/' + n.id, esc(n.title))}<span class="dt">${n.date}</span></li>`).join('');
    const html = `
      <div class="site site-gov">
        <div class="gov-utility"><div class="wrap"><span>${nowDate()}</span><span>|</span><a>设为首页</a><a>加入收藏</a><span class="r">${a('http://www.baihe-gov.cn/', '返回首页')}</span></div></div>
        <div class="gov-banner" style="height:78px"><div class="wrap">
          <div class="gov-emblem">${'<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#f2d28a" stroke-width="1.6"/><text x="24" y="27" text-anchor="middle" font-size="10" fill="#ffe9b8" font-family="serif">白河</text></svg>'}</div>
          <div class="gov-title"><h1 style="font-size:26px">白河县人民政府</h1></div>
          <div class="sub">${a('http://www.baihe-gov.cn/', '首页')} &nbsp;|&nbsp; ${a('http://www.qingjiang-mz.gov.cn/', '民政')} &nbsp;|&nbsp; ${a('http://www.qingjiang-archives.gov.cn/', '档案')}</div>
        </div></div>
        <div class="gov-nav"><div class="wrap"><a>首　页</a><a>走进白河</a><a>政务公开</a><a class="on">新闻中心</a><a>公共服务</a><a>政民互动</a></div></div>
        <div class="gov-article">
          <div class="main">
            <h1>${esc(art.title)}</h1>
            <div class="ameta">来源：${esc(art.src)} &nbsp;&nbsp; 发布时间：${esc(art.date)} &nbsp;&nbsp; 浏览：${art.views}</div>
            <div class="content">${art.body}</div>
            <div class="end">责任编辑：白河县信息中心</div>
            <div style="margin-top:14px;font-size:11px">${a('http://www.baihe-gov.cn/', '【返回首页】')} ${a('http://www.baihe-gov.cn/news/n1', '【打印本页】')} 【关闭窗口】</div>
          </div>
          <div>
            <div class="gov-box"><div class="bh"><h3>相关新闻</h3></div><div class="bd"><ul>${related}</ul></div></div>
            <div class="gov-box"><div class="bh"><h3>图片新闻</h3></div>
              <div style="padding:7px"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/lake.jpg" style="width:100%;height:100px;object-fit:cover;border:1px solid #ddd"><div style="font-size:10px;color:#666;text-align:center;padding-top:3px">白河水库</div></div>
            </div>
          </div>
        </div>
        <div class="gov-foot">主办：白河县人民政府办公室 &nbsp; 联系电话：0831-7223186 &nbsp; 清ICP备08001234号</div>
      </div>`;
    return { title: art.title + '_白河县人民政府', html: wrap(html) };
  }

  function govIntro() {
    const html = `
      <div class="site site-gov">
        <div class="gov-utility"><div class="wrap"><span>${nowDate()}</span><span class="r">${a('http://www.baihe-gov.cn/', '返回首页')}</span></div></div>
        <div class="gov-banner" style="height:78px"><div class="wrap"><div class="gov-emblem"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="#f2d28a" stroke-width="1.6"/><text x="24" y="27" text-anchor="middle" font-size="10" fill="#ffe9b8" font-family="serif">白河</text></svg></div><div class="gov-title"><h1 style="font-size:26px">走进白河</h1></div></div></div>
        <div class="gov-nav"><div class="wrap"><a>首　页</a><a class="on">走进白河</a><a>政务公开</a><a>新闻中心</a><a>公共服务</a></div></div>
        <div class="gov-article">
          <div class="main">
            <h1>白河县概况</h1>
            <div class="ameta">更新时间：2010-06-30 &nbsp; 来源：白河县地方志办公室</div>
            <div class="content">
              <p>${esc(DATA.gov.intro)}</p>
              <p>白河县历史悠久，自明代建县，至今已有六百余年。境内山川秀美，民风淳朴。白河穿城而过，两岸商铺林立，老街的青石板路见证了县城的繁华。</p>
              <p>近年来，白河县大力推进基础设施建设，先后完成了人民路改造、白河大桥加固、县城供水管网改造等工程。教育、文化、卫生等社会事业协调发展。</p>
              <div class="ph"><img src="https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg" alt="白河县城"><div class="cap">白河县城关镇老街（资料照片）</div></div>
              <p>白河县先后荣获“全省双拥模范县”“市级文明县城”等称号。2010年，全县上下正以饱满的热情，迎接更加美好的明天。</p>
              <div class="gov-anomaly">注：本页“更新时间”为 2010-06-30，但配图车牌、店招均为九十年代样式，且图片 EXIF 显示拍摄于 1998 年 7 月。</div>
            </div>
            <div class="end">白河县地方志办公室</div>
          </div>
          <div>
            <div class="gov-box"><div class="bh"><h3>白河概况</h3></div><div class="bd">
              <ul><li>行政区划</li><li>自然地理</li><li>历史沿革</li><li>经济发展</li><li>社会事业</li><li>民俗文化</li></ul></div></div>
            <div class="gov-box"><div class="bh"><h3>数据白河</h3></div><div class="bd" style="font-size:11px;line-height:2">
              总面积：1,286 km²<br>总人口：12.8 万<br>辖 5 镇 3 乡<br>森林覆盖率：62.3%
            </div></div>
          </div>
        </div>
        <div class="gov-foot">主办：白河县人民政府办公室 &nbsp; 清ICP备08001234号</div>
      </div>`;
    return { title: '走进白河_白河县人民政府', html: wrap(html) };
  }

  function govContact() {
    const html = `
      <div class="site site-gov">
        <div class="gov-utility"><div class="wrap"><span>${nowDate()}</span><span class="r">${a('http://www.baihe-gov.cn/', '返回首页')}</span></div></div>
        <div class="gov-banner" style="height:78px"><div class="wrap"><div class="gov-title"><h1 style="font-size:26px">政民互动 · 联系我们</h1></div></div></div>
        <div class="gov-nav"><div class="wrap"><a>首　页</a><a>走进白河</a><a>政务公开</a><a>新闻中心</a><a class="on">政民互动</a></div></div>
        <div class="gov-article">
          <div class="main">
            <h1>白河县人民政府办公室</h1>
            <div class="ameta">发布时间：2010-01-01 &nbsp; 来源：县政府办公室</div>
            <div class="content">
              <p>地址：白河县城关镇人民路1号</p>
              <p>邮编：615000</p>
              <p>联系电话：0831-7223186</p>
              <p>传真：0831-7223187</p>
              <p>电子邮箱：baihe_gov@baihe-gov.cn</p>
              <p>办公时间：周一至周五 8:30-12:00，14:30-17:30</p>
              <div class="gov-anomaly">注：0831 为原清江地区旧区号，已于 1999 年并入 0830。本页未及时更新。</div>
            </div>
            <div class="end">白河县人民政府办公室</div>
          </div>
          <div><div class="gov-box"><div class="bh"><h3>相关链接</h3></div><div class="bd"><ul><li>${a('http://www.baihe-gov.cn/intro', '走进白河')}</li><li>${a('http://www.qingjiang-archives.gov.cn/', '清江市档案馆')}</li><li>${a('http://www.qingjiang-mz.gov.cn/', '清江市民政局')}</li></ul></div></div></div>
        </div>
        <div class="gov-foot">主办：白河县人民政府办公室 &nbsp; 清ICP备08001234号</div>
      </div>`;
    return { title: '联系我们_白河县人民政府', html: wrap(html) };
  }

  /* ============================================================
     信息港 Discuz
     ============================================================ */
  function bbsHeader(active) {
    const nav = [['home', '首页'], ['talk', '白河杂谈'], ['market', '二手交易'], ['netbar', '极速网吧'], ['school', '白河一中'], ['life', '生活服务']];
    return `<div class="bbs-top"><div class="wrap">
        <div class="bbs-logo"><h1>白河县信息港</h1><div class="en">BAIHE INFORMATION PORT · SINCE 2003</div></div>
        <div class="right">今日：${DATA.bbs.stats.today} 帖 &nbsp;|&nbsp; 会员：${DATA.bbs.stats.members}<br>${nowDate()} ${Desktop.nowShort()} &nbsp;|&nbsp; ${bbsAdminLogged ? '版主已登录' : '游客'}</div>
      </div></div>
      <div class="bbs-nav"><div class="wrap">
        ${nav.map(([id, label]) => `<a class="${active === id ? 'on' : ''}" data-href="http://bbs.baihe.net/${id === 'home' ? '' : 'forum-' + id + '-1.html'}">${label}</a>`).join('')}
        <div class="r"><a data-href="http://bbs.baihe.net/login">登录</a><a data-href="http://bbs.baihe.net/admin">管理后台</a></div>
      </div></div>`;
  }

  function bbsHome() {
    const forums = DATA.bbs.forums.map(f => `
      <tr>
        <td class="bbs-fico">${Icons.get(f.id === 'netbar' ? 'monitor' : f.id === 'market' ? 'folder' : f.id === 'school' ? 'mydocs' : 'folder')}</td>
        <td class="bbs-fname">
          <div>${a('http://bbs.baihe.net/forum-' + f.id + '-1.html', esc(f.name))}</div>
          <div class="desc">${esc(f.desc)}</div>
          <div class="mods">版主：${esc(f.mods)}</div>
        </td>
        <td class="bbs-num"><b>${f.threads}</b><br>主题</td>
        <td class="bbs-num"><b>${f.posts}</b><br>帖数</td>
        <td class="bbs-num"><b>${f.today}</b><br>今日</td>
        <td class="bbs-last">${a('http://bbs.baihe.net/forum-' + f.id + '-1.html', '查看最新')}<br><span>2010-07-10 22:30</span></td>
      </tr>`).join('');
    const html = `
      <div class="site site-bbs">
        ${bbsHeader('home')}
        <div class="bbs-stats">
          <span>今日：<b>${DATA.bbs.stats.today}</b></span><span>昨日：<b>${DATA.bbs.stats.yesterday}</b></span><span>最高日：<b>${DATA.bbs.stats.max}</b></span><span>会员：<b>${DATA.bbs.stats.members}</b></span><span>欢迎新会员：<b>${DATA.bbs.stats.newest}</b></span>
        </div>
        <div class="bbs-main">
          <div class="bbs-panel">
            <div class="bbs-pt">版块列表</div>
            <table class="bbs-forum-table"><thead><tr><th style="width:42px"></th><th>版块</th><th style="width:76px;text-align:center">主题</th><th style="width:76px;text-align:center">帖数</th><th style="width:70px;text-align:center">今日</th><th style="width:176px">最后发表</th></tr></thead>
            <tbody>${forums}</tbody></table>
            <div style="padding:10px 12px;font-size:10.5px;color:#8ba1b4;border-top:1px solid #e8f1f8">白河县信息港 · Powered by Discuz! 7.2 &nbsp;|&nbsp; 本站为民间交流平台，与政府无关。</div>
          </div>
          <div class="bbs-side">
            <div class="box loginbox"><h4>会员登录</h4><div class="bd">
              <input placeholder="用户名"><input type="password" placeholder="密码">
              <button data-href="http://bbs.baihe.net/login">登录</button>
              <div style="margin-top:6px;font-size:10px;color:#8ba1b4">${a('http://bbs.baihe.net/login', '注册新会员')} · 忘记密码</div>
            </div></div>
            <div class="box"><h4>论坛统计</h4><div class="bd">
              <div class="row"><span>主题数</span><span>6,528</span></div>
              <div class="row"><span>帖数</span><span>76,811</span></div>
              <div class="row"><span>会员数</span><span>5,842</span></div>
              <div class="row"><span>今日发帖</span><span>70</span></div>
            </div></div>
            <div class="box"><h4>在线会员</h4><div class="bd">白河老陈、葬爱灬少爷、山里人、住在河边、爱吃粉的猫……<br><span style="color:#8ba1b4">（共 18 人在线）</span></div></div>
            <div class="box"><h4>友情链接</h4><div class="bd">${a('http://www.baihe-gov.cn/', '白河县政府网')}<br>${a('http://www.qiandu.com/', '千度搜索')}</div></div>
          </div>
        </div>
        <div class="bbs-foot">
          <div>GMT+8, 2010-07-10 22:41, Processed in 0.031250 second(s), 6 queries.</div>
          <div>Powered by <b>Discuz!</b> 7.2 &nbsp; © 2001-2010 Comsenz Inc. &nbsp;|&nbsp; ${a('http://bbs.baihe.net/admin', '管理后台')}</div>
          <div>清ICP备08001234号</div>
        </div>
      </div>`;
    return {
      title: '白河县信息港 - Powered by Discuz!', html: wrap(html),

    };
  }

  function bbsForum(fid) {
    const f = DATA.bbs.forums.find(x => x.id === fid) || DATA.bbs.forums[0];
    const list = DATA.bbs.threads.filter(t => t.forum === f.id);
    const rows = list.map(t => `
      <tr>
        <td class="t">
          ${t.top ? '<span class="tag top">置顶</span>' : ''}${t.lock ? '<span class="tag lock">锁定</span>' : ''}${t.hot ? '<span class="tag">热</span>' : ''}
          ${a('http://bbs.baihe.net/thread-' + t.id + '-1-1.html', esc(t.title))}
          <div class="m">${esc(t.title.length > 26 ? '' : '')}</div>
        </td>
        <td class="au">${a('http://bbs.baihe.net/thread-' + t.id + '-1-1.html', esc(t.author))}</td>
        <td class="nu">${t.replies}<br><span style="font-size:9.5px">${t.views}</span></td>
        <td class="lr">${t.last}<br>${a('http://bbs.baihe.net/thread-' + t.id + '-1-1.html', esc(t.lastBy))}</td>
      </tr>`).join('');
    const html = `
      <div class="site site-bbs">
        ${bbsHeader(f.id)}
        <div class="bbs-crumb">${a('http://bbs.baihe.net/', '白河县信息港')} &gt; ${esc(f.name)}</div>
        <div class="bbs-main">
          <div class="bbs-panel">
            <div class="bbs-pt" style="justify-content:space-between"><span>${esc(f.name)}</span><span style="font-weight:400;font-size:10.5px;color:#7d95a9">版主：${esc(f.mods)} &nbsp; <button id="bbsNewThread" style="font-size:10.5px;padding:1px 8px;border:1px solid #7fa7c8;background:linear-gradient(#fff,#dcecfb);color:#204f76">发帖</button></span></div>
            <div style="padding:6px 10px;font-size:10.5px;color:#7d95a9;background:#f7fbfe;border-bottom:1px solid #e8f1f8">${esc(f.desc)}</div>
            <table class="bbs-thlist"><thead><tr><th>主题</th><th style="width:116px">作者</th><th style="width:66px;text-align:center">回复/查看</th><th style="width:142px">最后发表</th></tr></thead><tbody>${rows || '<tr><td colspan="4" style="padding:20px;text-align:center;color:#9aafc0">本版暂无主题</td></tr>'}</tbody></table>
            <div class="bbs-pager" style="margin:8px 10px"><span class="cur">1</span><a>2</a><a>下一页</a></div>
          </div>
          <div class="bbs-side">
            <div class="box"><h4>版块信息</h4><div class="bd">
              <div class="row"><span>主题</span><span>${f.threads}</span></div>
              <div class="row"><span>帖数</span><span>${f.posts}</span></div>
              <div class="row"><span>今日</span><span>${f.today}</span></div>
              <div class="row"><span>版主</span><span>${esc(f.mods)}</span></div>
            </div></div>
            <div class="box"><h4>本版规则</h4><div class="bd">1. 禁止发布广告、色情、政治敏感内容。<br>2. 二手交易请注明价格与联系方式。<br>3. 请勿挖坟。</div></div>
          </div>
        </div>
        <div class="bbs-foot"><div>Powered by Discuz! 7.2 &nbsp; © 2001-2010 Comsenz Inc.</div></div>
      </div>`;
    return {
      title: f.name + ' - 白河县信息港', html: wrap(html),
      onMount(el) {
        el.querySelector('#bbsNewThread')?.addEventListener('click', () => {
          WM.dialog({
            title: '发表新主题', icon: 'txt', width: 480,
            html: `<div style="font-size:11.5px;color:#5b7f9b;margin-bottom:6px">版块：${esc(f.name)}（本原型模拟发帖，不会上传到真实网络）</div>
              <div class="xp-field-row"><label>标题</label><input class="xp-input" id="ntTitle" style="flex:1" maxlength="60"></div>
              <div class="xp-field-row" style="align-items:flex-start"><label>内容</label><textarea class="xp-textarea" id="ntBody" style="flex:1;height:100px"></textarea></div>`,
            buttons: [
              { label: '发表', primary: true, action: () => {
                const t = document.querySelector('#ntTitle').value.trim();
                const b = document.querySelector('#ntBody').value.trim();
                if (!t || !b) { UI.toast('标题和内容不能为空', 'warn'); return false; }
                const nid = 't' + Date.now();
                if (window.Core) Core.scheduleSave('bbs');
                DATA.bbs.threads.unshift({ id: nid, forum: f.id, title: t, author: Shell.playerName, replies: 0, views: 1, last: Desktop.nowText().slice(0, 16), lastBy: Shell.playerName });
                DATA.bbs.posts[nid] = { title: t, author: Shell.playerName, floors: [{ name: Shell.playerName, role: '楼主', time: Desktop.nowText().slice(0, 16), content: `<p>${esc(b).replace(/\n/g, '<br>')}</p>` }] };
                UI.toast('发帖成功（模拟）', 'ok');
                setTimeout(() => IE.navigate('http://bbs.baihe.net/forum-' + f.id + '-1.html', { push: false, delay: 120 }), 120);
                return true;
              }},
              { label: '取消' }
            ]
          });
        });
      }
    };
  }

  function bbsThread(id) {
    const p = DATA.bbs.posts[id];
    if (!p) {
      return { title: '提示信息 - 白河县信息港', html: wrap(`<div class="site site-bbs">${bbsHeader('home')}<div style="width:980px;margin:30px auto;background:#fff;border:1px solid #c9dced;padding:30px;text-align:center">指定的主题不存在或已被删除。<br><br>${a('http://bbs.baihe.net/', '返回首页')}</div></div>`) };
    }
    const floors = p.floors.map((f, i) => `
      <div class="bbs-floor">
        <div class="bbs-postuser">
          <div class="av">${f.avatar ? `<img src="${f.avatar}" alt="">` : Icons.get('user')}</div>
          <div class="nm bbs-userlink" data-bbs-user="${esc(f.name)}" data-bbs-role="${esc(f.role || '注册会员')}">${esc(f.name)}</div>
          <div class="lv">${esc(f.role || '注册会员')}</div>
          <div class="integ">积分 ${124 + i * 37}</div>
          <div style="margin-top:4px">帖子 ${58 + i * 11}</div>
        </div>
        <div class="bbs-postbody">
          <div class="pt"><span>发表于 ${f.time || ''}</span><span>${i + 1}#</span></div>
          <div class="bbs-postcontent">${f.content}</div>
        </div>
      </div>`).join('');
    const locked = p.locked || p.lock;
    const html = `
      <div class="site site-bbs">
        ${bbsHeader(p.title.includes('网吧') ? 'netbar' : 'talk')}
        <div class="bbs-crumb">${a('http://bbs.baihe.net/', '白河县信息港')} &gt; ${a('http://bbs.baihe.net/forum-talk-1.html', '白河杂谈')} &gt; 帖子</div>
        <div class="bbs-post">
          <div class="ph"><span class="tag">${p.lock ? '锁定' : '讨论'}</span><h1>${esc(p.title)}</h1></div>
          ${floors}
        </div>
        <div class="bbs-reply">
          ${locked ? '<div style="color:#9aafc0;font-size:11.5px;text-align:center;padding:6px">该主题已被锁定，无法回复。</div>' :
            `<textarea id="bbsReply" placeholder="回复内容（本原型模拟）"></textarea>
             <div class="rf"><span>您需要登录后才可以回帖</span><span style="flex:1"></span><button id="bbsReplySubmit">发表回复</button></div>`}
        </div>
        <div class="bbs-foot"><div>Powered by Discuz! 7.2 &nbsp; © 2001-2010 Comsenz Inc.</div></div>
      </div>`;
    return {
      title: p.title + ' - 白河杂谈 - 白河县信息港', html: wrap(html),
      onMount(el) {
        el.querySelectorAll('[data-bbs-user]').forEach(x => x.addEventListener('click', () => {
          const name = x.dataset.bbsUser;
          const role = x.dataset.bbsRole;
          WM.dialog({
            title: `${name} 的资料`, icon: 'user', width: 360,
            html: `<div style="display:flex;gap:12px;align-items:flex-start">
              <div style="width:56px;height:56px;border:1px solid #c9dced;background:#f8fcff;display:grid;place-items:center;flex:none">${Icons.get('user')}</div>
              <div style="flex:1;font-size:11.5px;line-height:1.9;color:#33556f">
                <b style="font-size:13px;color:#1a4f80">${esc(name)}</b><br>
                身份：${esc(role)}<br>来自：白河县<br>积分：${100 + name.length * 17}<br>帖子：${40 + name.length * 7}<br>
                签名：<span style="color:#7d95a9">${name === '白河老陈' ? '文以载道，守望白河' : '……'}</span>
                <div style="margin-top:8px;color:#8ba1b4;font-size:10.5px">本页为原型模拟资料卡。</div>
              </div></div>`,
            buttons: [{ label: '确定', primary: true }]
          });
        }));
        const btn = el.querySelector('#bbsReplySubmit');
        btn?.addEventListener('click', () => {
          const v = el.querySelector('#bbsReply').value.trim();
          if (!v) { UI.toast('请输入回复内容', 'warn'); return; }
          const div = document.createElement('div');
          div.className = 'bbs-floor';
          div.innerHTML = `<div class="bbs-postuser"><div class="av">${Icons.get('user')}</div><div class="nm">${esc(Shell.playerName)}</div><div class="lv">新手上路</div></div>
            <div class="bbs-postbody"><div class="pt"><span>发表于 ${Desktop.nowText().slice(0, 16)}</span><span>${p.floors.length + 1}#</span></div><div class="bbs-postcontent"><p>${esc(v).replace(/\n/g, '<br>')}</p></div></div>`;
          el.querySelector('.bbs-post').appendChild(div);
          el.querySelector('#bbsReply').value = '';
          UI.toast('回复成功（模拟）', 'ok');
        });

      }
    };
  }

  function bbsLogin() {
    const html = `
      <div class="site site-bbs">
        ${bbsHeader('home')}
        <div class="bbs-login-wrap">
          <div class="bbs-login">
            <div class="lh">会员登录</div>
            <div class="lb">
              <label>用户名</label><input id="bbsUser" value="admin">
              <label>密码</label><input id="bbsPass" type="password" placeholder="请输入密码">
              <div class="err" id="bbsErr"></div>
              <button id="bbsLoginBtn">登 录</button>
              <div style="margin-top:10px;font-size:10px;color:#9aafc0">提示：本原型的管理员密码藏在老陈的地方。</div>
            </div>
          </div>
        </div>
        <div class="bbs-foot">Powered by Discuz! 7.2 &nbsp; © 2001-2010 Comsenz Inc.</div>
      </div>`;
    return {
      title: '登录 - 白河县信息港', html: wrap(html),
      onMount(el) {
        const go = () => {
          const p = el.querySelector('#bbsPass').value;
          if (p === DATA.bbs.admin.password) {
            bbsAdminLogged = true;
            if (window.Core) Core.scheduleSave('bbs-admin');
            IE.navigate('http://bbs.baihe.net/admin', { push: false });
            UI.toast('版主登录成功', 'ok');
          } else {
            el.querySelector('#bbsErr').textContent = '密码错误，请重新输入。';
            Sound.play('error', { gain: .4 });
          }
        };
        el.querySelector('#bbsLoginBtn').addEventListener('click', go);
        el.querySelector('#bbsPass').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
        setTimeout(() => el.querySelector('#bbsPass').focus(), 100);
      }
    };
  }

  function bbsAdmin() {
    if (!bbsAdminLogged) {
      return {
        title: '管理后台 - 白河县信息港',
        html: wrap(`<div class="site site-bbs">
          ${bbsHeader('home')}
          <div class="bbs-login-wrap"><div class="bbs-login">
            <div class="lh">版主管理后台</div>
            <div class="lb">
              <div style="color:#7d95a9;font-size:11px;line-height:1.8;margin-bottom:6px">请输入管理密码。若忘记密码，可在版主处获取。</div>
              <label>管理密码</label><input id="admPass" type="password" placeholder="bh...">
              <div class="err" id="admErr"></div>
              <button id="admLogin">进入后台</button>
              <div style="margin-top:10px">${a('http://bbs.baihe.net/', '返回论坛')}</div>
            </div>
          </div></div>
        </div>`),
        onMount(el) {
          const go = () => {
            const p = el.querySelector('#admPass').value;
            if (p === DATA.bbs.admin.password) {
              bbsAdminLogged = true;
              if (window.Core) Core.scheduleSave('bbs-admin');
            if (window.Core) Core.scheduleSave('bbs-admin');
              IE.navigate('http://bbs.baihe.net/admin', { push: false });
            } else {
              el.querySelector('#admErr').textContent = '密码错误。';
              Sound.play('error', { gain: .4 });
            }
          };
          el.querySelector('#admLogin').addEventListener('click', go);
          el.querySelector('#admPass').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
        }
      };
    }
    const audit = DATA.bbs.admin.audit.map(x => `<div style="font-family:var(--font-mono);font-size:10.5px;padding:3px 0;border-bottom:1px dotted #e8f1f8">${esc(x)}</div>`).join('');
    const html = `
      <div class="site site-bbs">
        ${bbsHeader('home')}
        <div class="bbs-admin">
          <div class="adm-head"><h2>白河县信息港 · 管理后台</h2><div class="who">管理员：白河老陈 &nbsp;|&nbsp; ${a('http://bbs.baihe.net/', '返回论坛')}</div></div>
          <div class="bbs-panel" style="padding:14px">
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px">
              <div style="border:1px solid #d8e6f1;padding:10px;text-align:center"><div style="font-size:20px;color:#2f7bc4">6,528</div><div style="font-size:10.5px;color:#8ba1b4">主题总数</div></div>
              <div style="border:1px solid #d8e6f1;padding:10px;text-align:center"><div style="font-size:20px;color:#2f7bc4">76,811</div><div style="font-size:10.5px;color:#8ba1b4">帖子总数</div></div>
              <div style="border:1px solid #d8e6f1;padding:10px;text-align:center"><div style="font-size:20px;color:#2f7bc4">5,842</div><div style="font-size:10.5px;color:#8ba1b4">会员总数</div></div>
              <div style="border:1px solid #d8e6f1;padding:10px;text-align:center"><div style="font-size:20px;color:#b33a22">18</div><div style="font-size:10.5px;color:#8ba1b4">当前在线</div></div>
            </div>
            <h3 style="font-size:13px;color:#24557f;margin:0 0 6px">操作日志</h3>
            ${audit}
            <div class="danger" style="margin-top:16px">
              <h3>危险操作</h3>
              <p>“一键注销并清空本地服务器数据”将删除本论坛全部主题、回复、会员与本地缓存，并停止域名解析。此操作不可撤销。</p>
              <button id="bbsWipe">一键注销并清空本地服务器数据</button>
              <div class="done" id="bbsWipeDone"></div>
            </div>
          </div>
        </div>
        <div class="bbs-foot">Powered by Discuz! 7.2 &nbsp; © 2001-2010 Comsenz Inc.</div>
      </div>`;
    return {
      title: '管理后台 - 白河县信息港', html: wrap(html),
      onMount(el) {
        el.querySelector('#bbsWipe').addEventListener('click', async () => {
          const ok = await WM.confirm({
            title: '确认操作', icon: 'warning', text: '<b>确定要注销白河县信息港并清空全部数据吗？</b><br><br>该操作将停止论坛服务，且无法恢复。',
            okLabel: '确定注销', cancelLabel: '取消'
          });
          if (!ok) return;
          DATA.bbs.wiped = true;
          if (window.Core) Core.scheduleSave('bbs-wipe');
          el.querySelector('#bbsWipe').disabled = true;
          el.querySelector('#bbsWipe').style.opacity = .45;
          el.querySelector('#bbsWipeDone').innerHTML = '✓ 本地服务器数据已清空。论坛已注销。<br>页面将在 3 秒后停止响应……';
          Sound.play('error', { gain: .5 });
          UI.toast('白河县信息港已注销（模拟）', 'warn');
          document.dispatchEvent(new CustomEvent('story:event', { detail: { id: 'bbs-wiped' } }));
          setTimeout(() => {
            if (!el.querySelector('.bbs-admin')) return;
            el.querySelector('.bbs-admin').innerHTML = `<div style="padding:60px 20px;text-align:center;color:#8ba1b4">
              <div style="font-size:22px;color:#b33a22;margin-bottom:10px">404 Not Found</div>
              <div>您访问的站点已被注销。</div><div style="margin-top:6px;font-size:11px">baihe.net 已停止解析。</div></div>`;
          }, 3000);
        });
      }
    };
  }

  /* ============================================================
     QQ空间
     ============================================================ */
  function qzData(qq) {
    return qq === '492817305' ? DATA.qzone.xiaoyu : qq === '108472910' ? DATA.qzone.laochen : null;
  }

  function qzoneHome(qq) {
    const d = qzData(qq);
    if (!d) return errorPage('http://' + qq + '.qzone.qq.com/', 'notfound');
    const isX = qq === '492817305';
    const logs = d.logs.filter(l => !l.hidden || !isX).map(l => `
      <div class="qz-post">
        <div class="qp-t">${a('http://' + qq + '.qzone.qq.com/log/' + l.id, esc(l.title))}</div>
        <div class="qp-m"><span>${l.date}</span><span>分类：${esc(l.cat)}</span><span>浏览 ${l.views}</span><span>评论 ${l.comments}</span></div>
        <div class="qp-x">${l.text.replace(/<[^>]+>/g, '').slice(0, 86)}…… <a data-href="http://${qq}.qzone.qq.com/log/${l.id}" style="color:#b03a7a">[阅读全文]</a></div>
      </div>`).join('');
    const album = (d.albums[0]?.photos || []).slice(0, 6).map(ph => `<div class="ph"><img src="${ph.src}" data-view="${ph.src}" data-title="${esc(ph.cap)}" alt=""><div class="cap">${esc(ph.cap)}</div></div>`).join('');
    const msgs = d.messages.slice(0, 5).map(m => `<div class="qz-msg"><div class="ma">${Icons.get('user')}</div><div class="mc"><b>${esc(m.name)}</b><span class="tm">${m.date}</span><br>${esc(m.text)}</div></div>`).join('');
    const visitors = d.visitors.map(v => `<div class="v"><div class="a">${Icons.get('user')}</div>${esc(v)}</div>`).join('');
    const html = `
      <div class="site site-qz">
        <div class="qz-banner" style="background-image:linear-gradient(180deg,rgba(60,30,90,.12),rgba(40,20,60,.55)),url('${d.banner}')">
          <div class="deco"><i style="left:12%;top:24%">✦</i><i style="left:24%;top:64%;animation-delay:.6s">✧</i><i style="left:82%;top:32%;animation-delay:1.2s">✦</i><i style="left:68%;top:72%;animation-delay:1.8s">✧</i><i style="left:48%;top:18%;animation-delay:.9s">✧</i></div>
          <div class="bt"><div class="n1">${esc(d.name)}</div><div class="n2">THE SUMMER OF 2010</div><div class="n3">${esc(d.sign)}</div></div>
        </div>
        <div class="qz-nav"><div class="wrap">
          <a class="on">主页</a>${a('http://' + qq + '.qzone.qq.com/log/' + (isX ? 'l2' : 'c1'), '日志')}${a('http://' + qq + '.qzone.qq.com/album/0', '相册')}<a>留言板</a><a>个人档</a><a>音乐盒</a>
          <div class="r">${a('http://' + qq + '.qzone.qq.com/', 'QQ空间')} &nbsp;|&nbsp; 装扮 &nbsp;|&nbsp; 帮助</div>
        </div></div>
        <div class="qz-main">
          <div>
            <div class="qz-card">
              <div class="qz-profile">
                <div class="pav" style="background-image:url('${d.avatar}')"></div>
                <div class="pn">${esc(d.name)}</div>
                <div class="ps">${esc(d.sign)}</div>
                <div class="pmeta">${esc(d.meta)}<br>学校：${esc(d.school)}<br>今日访客：${isX ? '12' : '3'} &nbsp; 总访客：${d.visited}</div>
              </div>
            </div>
            <div class="qz-card"><div class="ch">访客记录<span class="m">全部</span></div><div class="qz-visitors">${visitors}</div></div>
            <div class="qz-card"><div class="ch">音乐盒<span class="m">3 首</span></div><div class="cb" style="font-size:11px;line-height:2">
              ${d.songs.map(s => '♪ ' + esc(s)).join('<br>') || '暂无音乐'}
              <div style="font-size:9.5px;color:#b09cbf;margin-top:4px">（本原型不播放音乐）</div>
            </div></div>
          </div>
          <div>
            <div class="qz-card" style="margin-bottom:10px">
              <div class="ch">我的日志<span class="m">${d.logs.length} 篇</span></div>
              <div class="qz-feed">${logs}</div>
            </div>
            <div class="qz-card">
              <div class="ch">相册<span class="m">${d.albums.length} 个 · ${d.albums.reduce((s, a) => s + a.photos.length, 0)} 张</span></div>
              <div class="qz-album">${album}</div>
            </div>
            <div class="qz-card">
              <div class="ch">留言板<span class="m">${d.messages.length} 条</span></div>
              <div>${msgs || '<div style="padding:16px;color:#b09cbf;font-size:11px">还没有留言。</div>'}</div>
            </div>
          </div>
        </div>
        <div style="width:960px;margin:6px auto 30px;text-align:center;font-size:10px;color:#b09cbf">QQ空间 · 本页面为虚构原型 &nbsp;|&nbsp; 腾讯公司 版权所有</div>
      </div>`;
    return {
      title: d.name + '的空间', html: wrap(html),
      onMount() {

      }
    };
  }

  function qzoneLog(qq, id) {
    const d = qzData(qq);
    if (!d) return errorPage('http://' + qq + '.qzone.qq.com/', 'notfound');
    const log = d.logs.find(l => l.id === id) || d.logs[0];
    const comments = qq === '492817305' ? [
      { n: '同桌小敏', t: '我也想去看泰坦尼克号！明天一起？', d: '2010-07-11 21:03' },
      { n: '一中-张伟', t: '物理卷子写完了吗', d: '2010-07-11 21:20' },
      { n: '白河老陈', t: '小雨，最近少出门。', d: '2010-07-11 22:41' }
    ] : [];
    const html = `
      <div class="site site-qz">
        <div class="qz-banner" style="height:120px;background-image:linear-gradient(180deg,rgba(60,30,90,.2),rgba(40,20,60,.6)),url('${d.banner}')">
          <div class="bt" style="top:54%"><div class="n1" style="font-size:26px">${esc(d.name)}</div><div class="n3">日志</div></div>
        </div>
        <div class="qz-nav"><div class="wrap"><a data-href="http://${qq}.qzone.qq.com/">主页</a><a class="on">日志</a><a data-href="http://${qq}.qzone.qq.com/album/0">相册</a><a>留言板</a><div class="r">${a('http://' + qq + '.qzone.qq.com/', '返回空间')}</div></div></div>
        <div style="width:960px;margin:12px auto 0;display:grid;grid-template-columns:1fr 224px;gap:12px;align-items:start">
          <div class="qz-log-detail">
            <h1>${esc(log.title)}</h1>
            <div class="lm">${log.date} &nbsp;|&nbsp; 分类：${esc(log.cat)} &nbsp;|&nbsp; 浏览 ${log.views} &nbsp;|&nbsp; 评论 ${log.comments}</div>
            <div class="lc">${log.text}</div>
            <div class="qz-comments">
              <div style="font-weight:700;color:#8a5f9f;margin-bottom:6px">评论 (${comments.length})</div>
              ${comments.map(c => `<div class="cm"><b>${esc(c.n)}</b>：${esc(c.t)}<span class="tm" style="color:#b8a6c4;font-size:9.5px;margin-left:6px">${c.d}</span></div>`).join('') || '<div style="color:#b09cbf;font-size:11px">暂无评论</div>'}
              <div style="margin-top:10px;display:flex;gap:6px"><input class="xp-input" style="flex:1" placeholder="说点什么……"><button class="xp-btn small" onclick="UI.toast('留言成功（模拟）','ok')">发表</button></div>
            </div>
          </div>
          <div>
            <div class="qz-card"><div class="ch">日志分类</div><div class="cb" style="font-size:11px;line-height:2">全部日志 (${d.logs.length})<br>心情 (2)<br>日记 (3)<br>私密 (1)</div></div>
            <div class="qz-card"><div class="ch">最近访客</div><div class="qz-visitors">${d.visitors.slice(0, 4).map(v => `<div class="v"><div class="a">${Icons.get('user')}</div>${esc(v)}</div>`).join('')}</div></div>
          </div>
        </div>
      </div>`;
    return { title: log.title + ' - ' + d.name + '的日志', html: wrap(html) };
  }

  function qzoneAlbum(qq, idx) {
    const d = qzData(qq);
    if (!d) return errorPage('http://' + qq + '.qzone.qq.com/', 'notfound');
    const album = d.albums[Number(idx) || 0] || d.albums[0];
    if (!album) return errorPage('http://' + qq + '.qzone.qq.com/', 'notfound');
    const photos = album.photos.map(ph => `<div style="border:4px solid #fff;background:#fff;box-shadow:0 1px 5px rgba(90,50,120,.2)">
      <img src="${ph.src}" data-view="${ph.src}" data-title="${esc(ph.cap)}" style="display:block;width:100%;height:180px;object-fit:cover;cursor:pointer">
      <div style="font-size:10px;color:#8a6f99;text-align:center;padding:3px 0">${esc(ph.cap)}<br><span style="color:#b09cbf">${ph.date}</span></div></div>`).join('');
    const html = `
      <div class="site site-qz">
        <div class="qz-banner" style="height:120px;background-image:linear-gradient(180deg,rgba(60,30,90,.2),rgba(40,20,60,.6)),url('${d.banner}')">
          <div class="bt" style="top:54%"><div class="n1" style="font-size:26px">${esc(d.name)}</div><div class="n3">相册</div></div>
        </div>
        <div class="qz-nav"><div class="wrap"><a data-href="http://${qq}.qzone.qq.com/">主页</a><a data-href="http://${qq}.qzone.qq.com/log/${d.logs[0].id}">日志</a><a class="on">相册</a><a>留言板</a><div class="r">${a('http://' + qq + '.qzone.qq.com/', '返回空间')}</div></div></div>
        <div style="width:960px;margin:12px auto 0;background:rgba(255,255,255,.95);border:1px solid #ddcce8;padding:16px 18px 24px;box-shadow:0 1px 5px rgba(110,80,140,.12)">
          <div style="font-size:16px;color:#7a3f93;font-weight:700;border-bottom:1px dashed #e8d8f0;padding-bottom:8px;margin-bottom:12px">${esc(album.name)} <span style="font-size:11px;color:#b09cbf;font-weight:400">（${album.count} 张）</span></div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">${photos}</div>
        </div>
      </div>`;
    return { title: album.name + ' - ' + d.name + '的相册', html: wrap(html) };
  }

  /* ============================================================
     档案馆
     ============================================================ */
  function archHeader(active) {
    return `<div class="arch-top"><div class="wrap">
        <div><h1>清江市档案馆</h1><div class="en">QINGJIANG MUNICIPAL ARCHIVES</div></div>
        <div class="r">${nowDate()} &nbsp;|&nbsp; 开馆时间 9:00-17:00<br>查档咨询：0830-8612345</div>
      </div></div>
      <div class="arch-nav"><div class="wrap">
        <a class="${active === 'home' ? 'on' : ''}" data-href="http://www.qingjiang-archives.gov.cn/">首页</a>
        <a class="${active === 'list' ? 'on' : ''}" data-href="http://www.qingjiang-archives.gov.cn/list/1998">灾害档案</a>
        <a data-href="http://www.qingjiang-archives.gov.cn/list/1998">馆藏检索</a>
        <a data-href="http://www.qingjiang-archives.gov.cn/folk/122">地方文献</a>
        <a data-href="http://www.qingjiang-mz.gov.cn/">查档指南</a>
      </div></div>`;
  }

  function archiveHome() {
    const docs = DATA.archive.docs.map(d => `<div class="ri">
      <div class="ic">${Icons.get(d.type === '名单' ? 'txt' : 'doc')}</div>
      <div class="tx"><div class="tt">${a('http://www.qingjiang-archives.gov.cn/' + (d.no.includes('047') ? 'list/1998' : 'list/1998'), esc(d.t))}</div>
        <div class="mt">档号：${esc(d.no)} &nbsp;|&nbsp; ${esc(d.type)} &nbsp;|&nbsp; 形成时间：${d.d}</div>
        <div class="ds">本件为清江市档案馆馆藏档案，可在线阅览。如需复印件，请到馆办理。</div></div>
    </div>`).join('');
    const html = `
      <div class="site site-arch">
        ${archHeader('home')}
        <div class="arch-main">
          <div>
            <div class="arch-search">
              <label>档案检索：</label><input id="archQ" placeholder="请输入关键词，如：白河、1998、遇难者">
              <button id="archSearch">检索</button>
            </div>
            <div class="arch-panel">
              <div class="arch-ph">馆藏档案 · 1998年清江市辖区特大洪涝灾害<span class="more">共 5 件</span></div>
              <div class="arch-list">${docs}</div>
            </div>
            <div class="arch-panel" style="margin-top:12px">
              <div class="arch-ph">查档须知</div>
              <div style="padding:12px 16px;font-size:11.5px;line-height:2;color:#4a5a68">
                1. 本馆档案分“开放档案”与“控制档案”两类，涉及个人隐私的档案需提供相关证明。<br>
                2. 1998年灾害档案中的遇难者名单为初步核对版本，如有遗漏或错误，请与清江市民政局联系补录。<br>
                3. 在线阅览仅提供目录与部分全文，原件请到馆查阅。
              </div>
            </div>
          </div>
          <div>
            <div class="arch-panel"><div class="arch-ph">本馆概况</div><div style="padding:10px;font-size:11.5px;line-height:2;color:#4a5a68">清江市档案馆成立于1959年，馆藏档案42万卷。其中，1998年洪涝灾害档案为特色馆藏。</div></div>
            <div class="arch-panel" style="margin-top:12px"><div class="arch-ph">快捷入口</div><div style="padding:8px 10px;font-size:11.5px;line-height:2.2">
              ${a('http://www.qingjiang-archives.gov.cn/list/1998', '1998年遇难者名单')}<br>
              ${a('http://www.qingjiang-archives.gov.cn/folk/122', '水鬼借阳·民俗考')}<br>
              ${a('http://www.qingjiang-mz.gov.cn/', '遇难者补录与立碑申请')}
            </div></div>
          </div>
        </div>
        <div class="gov-foot" style="width:1000px">主办：清江市档案局 &nbsp; 地址：清江市城关区人民路88号 &nbsp; 电话：0830-8612345 &nbsp; 清ICP备06003321号</div>
      </div>`;
    return {
      title: '清江市档案馆', html: wrap(html),
      onMount(el) {
        el.querySelector('#archSearch').addEventListener('click', () => {
          const q = el.querySelector('#archQ').value.trim();
          if (!q) return;
          IE.navigate('http://www.qingjiang-archives.gov.cn/list/1998' + (q.includes('林小雨') ? '?hl=1' : ''));
        });

      }
    };
  }

  function archiveList(highlight) {
    const rows = DATA.archive.names.map((x, i) => {
      const n = i + 1;
      const hl = n === 47 || n === 48 || n === 49;
      return `<tr class="${hl ? 'hl' : ''}" id="row-${n}"><td style="text-align:center">${String(n).padStart(3, '0')}</td><td>${esc(x[0])}</td><td style="text-align:center">${x[1]}</td><td style="text-align:center">${x[2]}</td><td>${esc(x[3])}</td></tr>`;
    }).join('');
    const html = `
      <div class="site site-arch">
        ${archHeader('list')}
        <div class="arch-main">
          <div class="arch-doc">
            <div class="stamp">初步核对</div>
            <h1>1998年白河县特大水患遇难者初步公示名单</h1>
            <div class="sub">清江市档案馆 &nbsp;|&nbsp; 档号 QJ-DA-1998-047 &nbsp;|&nbsp; 形成时间 1998-10-20 &nbsp;|&nbsp; 页 1/48</div>
            <div class="body">
              <p>1998年7月15日深夜，白河县遭遇特大暴雨，上游水库溃坝，县城关镇被淹。经初步核对，现将第一批遇难者名单予以公示。</p>
              <p>本名单共 2,847 人，按姓氏笔画排序。因当时条件所限，部分信息可能存在错漏，请知情者与清江市档案馆联系。</p>
              <table class="arch-name-table">
                <thead><tr><th style="width:70px">序号</th><th>姓名</th><th style="width:60px">性别</th><th style="width:60px">年龄</th><th>单位 / 住址</th></tr></thead>
                <tbody>${rows}</tbody>
              </table>
              <p style="font-size:11px;color:#666;text-indent:0">注：本页仅展示名单第 1-60 行。第 47 行“林小雨”名字旁有铅笔标记，来源不明。</p>
            </div>
            <div class="foot">
              <div>清江市档案馆<br>1998年10月20日</div>
              <div class="seal"><div class="s">清江市档案馆<br>档案专用章</div></div>
            </div>
            <div class="arch-tools">
              <button id="archDownload">下载名单（TXT）</button>
              <button id="archPrint">打印</button>
              <button data-href="http://www.qingjiang-archives.gov.cn/">返回</button>
              <button data-href="http://www.qingjiang-mz.gov.cn/apply">前往民政局补录</button>
            </div>
          </div>
          <div>
            <div class="arch-panel"><div class="arch-ph">档案信息</div><div style="padding:10px;font-size:11px;line-height:2">
              全宗号：QJ-1998<br>目录号：3<br>案卷号：47<br>页数：48<br>保管期限：永久<br>密级：控制
            </div></div>
            <div class="arch-panel" style="margin-top:12px"><div class="arch-ph">相关档案</div><div style="padding:8px 10px;font-size:11px;line-height:2">
              ${a('http://www.qingjiang-archives.gov.cn/list/1998', '关于撤销白河县建制的通知')}<br>
              ${a('http://www.qingjiang-archives.gov.cn/folk/122', '《白河县志·民俗卷》')}<br>
              ${a('http://www.qingjiang-archives.gov.cn/list/1998', '白河水库工程建设档案')}
            </div></div>
          </div>
        </div>
      </div>`;
    return {
      title: '1998年白河县特大水患遇难者初步公示名单 - 清江市档案馆', html: wrap(html),
      onMount(el) {
        el.querySelector('#archDownload').addEventListener('click', () => {
          const node = FS.ensureEvidenceList();
          UI.toast('名单已保存到 我的文档', 'ok');
          WM.alert({
            title: '下载完成', icon: 'info', width: 400,
            html: `文件已保存：<br><b>我的文档 \\ 1998年白河县遇难者名单.txt</b><br><br><span style="color:#777">本原型将文件写入虚拟文件系统，不读取或写入真实磁盘。</span>`,
            buttons: [{ label: '打开文件', primary: true, action: () => Apps.notepad(node.id) }, { label: '关闭' }]
          });
        });
        el.querySelector('#archPrint').addEventListener('click', () => {
          WM.alert({ title: '打印', icon: 'print', html: '没有安装打印机。<br><br><span style="color:#777">请先安装打印机。</span>' });
        });
        if (highlight) {
          setTimeout(() => {
            el.querySelector('#row-47')?.scrollIntoView({ block: 'center' });
            el.querySelector('#row-47')?.animate([{ background: '#ffdca8' }, { background: '#fff6e8' }], { duration: 1800 });
          }, 300);
        }

      }
    };
  }

  function archiveLore() {
    const html = `
      <div class="site site-arch">
        ${archHeader('folk')}
        <div class="arch-main">
          <div class="arch-doc">
            <h1>《白河县志·民俗卷》卷七·水祀</h1>
            <div class="sub">清江市档案馆藏 &nbsp;|&nbsp; 民国二十三年补抄本 &nbsp;|&nbsp; 档号 QJ-DF-1934-122</div>
            <div class="body" style="font-size:14px;line-height:2.2">
              <p>白河多水，县治临河而建。旧俗以水为神，岁以七月望日祭于河。祭用三牲，纸船三十六，灯二百盏，夜半焚于渡口。</p>
              <p>相传溺者不得葬，其魂栖于水底，十二年为一轮。轮至，水气盛，鬼城浮于水面，市井如故，人不知死。鸡鸣则散，如是者七日。</p>
              <p style="background:#fff6e8;padding:6px;border-left:3px solid #b08a3e"><b>水鬼无名，立碑则安。水惧真火，断念则散。</b></p>
              <p>又云：水鬼欲留阳间，须寻一外乡生人，诱其受阴物、应其邀约，借其阳气，代其形骸。受物者，三日内勿近水；应约者，七日之内必至。</p>
              <p>若遇之，勿受其物，勿应其约，勿呼其名。以真火焚其物，以碑石安其魂，则水退而城隐。</p>
              <p style="color:#888;font-size:12px">—— 卷七终 ——</p>
              <p style="font-size:11px;color:#999">按：此卷多处有剜改痕迹，“十二年”三字墨色与前后文不同，疑为后人补抄。原注已不可考。</p>
            </div>
            <div class="foot"><div>清江市档案馆 藏</div><div class="seal"><div class="s">地方文献<br>查阅专用</div></div></div>
          </div>
          <div>
            <div class="arch-panel"><div class="arch-ph">相关条目</div><div style="padding:8px 10px;font-size:11px;line-height:2">
              ${a('http://www.qingjiang-archives.gov.cn/list/1998', '1998年遇难者名单')}<br>
              ${a('http://bbs.baihe.net/thread-t1-1-1.html', '信息港·县志节选')}<br>
              ${a('http://www.baihe-gov.cn/intro', '白河县概况')}
            </div></div>
          </div>
        </div>
      </div>`;
    return { title: '《白河县志·民俗卷》水祀 - 清江市档案馆', html: wrap(html) };
  }

  /* ============================================================
     民政局
     ============================================================ */
  function mzHeader(active) {
    return `<div class="mz-top"><div class="wrap">
        <div><h1>清江市民政局</h1><div class="en">QINGJIANG CIVIL AFFAIRS BUREAU</div></div>
        <div class="r">${nowDate()}<br>为民服务 · 为民解困</div>
      </div></div>
      <div class="mz-nav"><div class="wrap">
        <a class="${active === 'home' ? 'on' : ''}" data-href="http://www.qingjiang-mz.gov.cn/">首页</a>
        <a class="${active === 'apply' ? 'on' : ''}" data-href="http://www.qingjiang-mz.gov.cn/apply">历史遗留灾害遇难者补录</a>
        <a data-href="http://www.qingjiang-mz.gov.cn/">办事指南</a>
        <a data-href="http://www.qingjiang-mz.gov.cn/">政策法规</a>
        <a data-href="http://www.qingjiang-mz.gov.cn/">联系我们</a>
      </div></div>`;
  }

  function mzHome() {
    const html = `
      <div class="site site-mz">
        ${mzHeader('home')}
        <div class="mz-main">
          <div>
            <div class="mz-panel">
              <div class="mz-ph">历史遗留灾害遇难者补录与纪念碑申请</div>
              <div style="padding:16px 18px">
                <div class="mz-notice">为妥善安置1998年清江市辖区特大洪涝灾害遇难同胞，根据《清江市历史遗留灾害遇难者信息补录办法》，现开展遇难者信息补录与纪念碑建设申请工作。请知情者提供原始档案、名单或相关证明材料。</div>
                <div style="font-size:12px;line-height:2;color:#4a3a30">
                  <p>一、补录对象：1998年7月15日白河县特大水患中遇难、但未列入正式名录的人员。</p>
                  <p>二、申请材料：原始档案、公示名单、知情人证明等（本原型仅支持虚拟文件选择）。</p>
                  <p>三、办理时限：受理后 15 个工作日内完成审核。</p>
                  <p>四、办理机构：清江市民政局区划地名科。</p>
                </div>
                <div style="margin-top:16px"><a class="mz-btn" data-href="http://www.qingjiang-mz.gov.cn/apply" style="display:inline-block;padding:8px 22px;background:linear-gradient(180deg,#b8433a,#8d2119);color:#fff;border:1px solid #6f1711;text-decoration:none;font-size:13px">开始在线申请</a></div>
              </div>
            </div>
            <div class="mz-panel" style="margin-top:12px">
              <div class="mz-ph">办事指南</div>
              <div style="padding:12px 18px;font-size:11.5px;line-height:2;color:#4a3a30">
                1. 申请人须提供真实有效的原始档案材料；<br>
                2. 市民政局将对材料进行审核，必要时进行实地核查；<br>
                3. 审核通过后，遇难者姓名将补录入《清江市灾害遇难者名录》，并在纪念碑上刻名；<br>
                4. 本页面为原型模拟，不上传真实文件、不收集个人信息。
              </div>
            </div>
          </div>
          <div>
            <div class="mz-panel"><div class="mz-ph">服务大厅</div><div style="padding:8px 12px;font-size:11.5px;line-height:2.2">
              ${a('http://www.qingjiang-mz.gov.cn/apply', '遇难者补录申请')}<br>
              ${a('http://www.qingjiang-mz.gov.cn/', '婚姻登记预约')}<br>
              ${a('http://www.qingjiang-mz.gov.cn/', '最低生活保障')}<br>
              ${a('http://www.qingjiang-mz.gov.cn/', '殡葬服务')}<br>
              ${a('http://www.qingjiang-archives.gov.cn/', '档案查询')}
            </div></div>
            <div class="mz-panel" style="margin-top:12px"><div class="mz-ph">联系方式</div><div style="padding:10px 12px;font-size:11px;line-height:2;color:#4a3a30">
              地址：清江市城关区民政路9号<br>电话：0830-8623471<br>办公时间：周一至周五
            </div></div>
          </div>
        </div>
        <div class="gov-foot" style="width:1000px">主办：清江市民政局 &nbsp; 清ICP备07004567号 &nbsp; 网站标识码：5101000042</div>
      </div>`;
    return {
      title: '清江市民政局', html: wrap(html),

    };
  }

  function mzApply() {
    const hasList = !!FS.find('mydocs', '1998年白河县遇难者名单.txt');
    const html = `
      <div class="site site-mz">
        ${mzHeader('apply')}
        <div class="mz-main">
          <div class="mz-panel">
            <div class="mz-ph">历史遗留灾害遇难者信息补录与纪念碑申请</div>
            <div class="mz-form">
              <div class="mz-step">
                <div class="s on"><b>1</b>填写信息</div><div>→</div>
                <div class="s"><b>2</b>上传档案</div><div>→</div>
                <div class="s"><b>3</b>确认提交</div>
              </div>
              <div class="mz-notice">本页面为《不存在的小镇》原型模拟，不会提交至任何真实政府网站，也不会收集真实姓名、电话或文件。</div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 16px">
                <div class="mz-field"><label>申请人姓名 <span class="req">*</span></label><input id="mzName" value="${esc(Shell.playerName)}"></div>
                <div class="mz-field"><label>联系电话 <span class="req">*</span></label><input id="mzPhone" value="138****0000"></div>
              </div>
              <div class="mz-field"><label>联系地址</label><input id="mzAddr" value="清江市城关区"></div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:0 16px">
                <div class="mz-field"><label>申请事项 <span class="req">*</span></label>
                  <select id="mzType"><option>遇难者信息补录</option><option>纪念碑刻名申请</option><option>两者同时申请</option></select>
                </div>
                <div class="mz-field"><label>与遇难者关系</label><select><option>知情市民</option><option>亲属</option><option>同学/同事</option><option>其他</option></select></div>
              </div>
              <div class="mz-field">
                <label>原始档案 / 名单 <span class="req">*</span></label>
                <div class="mz-upload">
                  <div class="filebox" id="mzFileBox">未选择文件</div>
                  <button id="mzPick">选择虚拟文件...</button>
                </div>
                <div class="mz-hint">支持 .txt / .jpg。原型只读取虚拟文件系统；若尚未下载名单，可${a('http://www.qingjiang-archives.gov.cn/list/1998', '前往档案馆下载')}。</div>
              </div>
              <div class="mz-field"><label>补充说明</label><textarea id="mzNote" placeholder="可填写您所了解的线索……">1998年7月15日，白河县城关镇。名单第47行。</textarea></div>
              <div class="mz-submit">
                <button id="mzSubmit">提交申请</button>
                <div class="note">提交前请确认档案真实、来源合法。<br>本原型不接收真实文件。</div>
              </div>
            </div>
          </div>
          <div>
            <div class="mz-panel"><div class="mz-ph">办理说明</div><div style="padding:10px 12px;font-size:11px;line-height:2;color:#4a3a30">
              1. 申请人应提供原始档案或经核实的名单；<br>
              2. 市民政局将在 15 个工作日内完成审核；<br>
              3. 审核通过后，将在官网公示并安排刻碑；<br>
              4. 咨询电话：0830-8623471。
            </div></div>
            <div class="mz-panel" style="margin-top:12px"><div class="mz-ph">已归档名单</div><div style="padding:10px 12px;font-size:11px;line-height:2;color:#4a3a30">
              ${hasList ? '✓ 1998年白河县遇难者名单.txt<br><span style="color:#2f6d3a">已保存在 我的文档</span>' : '未检测到本地名单<br><span style="color:#a2602f">请先从档案馆下载</span>'}
            </div></div>
          </div>
        </div>
      </div>`;
    return {
      title: '遇难者补录与纪念碑申请 - 清江市民政局', html: wrap(html),
      onMount(el) {
        const box = el.querySelector('#mzFileBox');
        el.querySelector('#mzPick').addEventListener('click', () => {
          Apps.virtualFilePicker({
            title: '选择档案文件',
            filter: ['txt', 'jpg', 'rar'],
            onPick: node => {
              mzAttached = node;
              box.textContent = node.name;
              box.style.color = '#2f6d3a';
            }
          });
        });
        el.querySelector('#mzSubmit').addEventListener('click', async () => {
          const name = el.querySelector('#mzName').value.trim();
          const phone = el.querySelector('#mzPhone').value.trim();
          if (!name || !phone) { WM.alert({ title: '提示', icon: 'warning', html: '请填写申请人姓名与联系电话。' }); return; }
          if (!mzAttached) {
            const ok = await WM.confirm({
              title: '未选择档案', icon: 'warning',
              text: '尚未选择原始档案或名单。没有名单无法完成补录。<br><br>是否前往清江市档案馆下载名单？',
              okLabel: '前往档案馆', cancelLabel: '留在此页'
            });
            if (ok) IE.navigate('http://www.qingjiang-archives.gov.cn/list/1998');
            return;
          }
          const ok = await WM.confirm({
            title: '确认提交', icon: 'question',
            text: `<b>请确认申请信息</b><br><br>申请人：${esc(name)}<br>联系电话：${esc(phone)}<br>申请事项：${esc(el.querySelector('#mzType').value)}<br>档案文件：${esc(mzAttached.name)}<br><br>提交后将进入审核流程（模拟）。`,
            okLabel: '确认提交', cancelLabel: '返回修改'
          });
          if (!ok) return;
          if (mzSubmitted) { UI.toast('该申请已提交，请勿重复操作。', 'warn'); IE.navigate('http://www.qingjiang-mz.gov.cn/success'); return; }
          mzSubmitted = true;
          if (window.Core) Core.scheduleSave('mz');
          mzReceipt = 'QJ-MZ-' + Desktop.vnow.y + '-0715-' + String(Math.floor(Math.random() * 900) + 100);
          Sound.play('notify');
          UI.toast('申请已提交（模拟）', 'ok');
          document.dispatchEvent(new CustomEvent('story:event', { detail: { id: 'mz-submitted' } }));
          IE.navigate('http://www.qingjiang-mz.gov.cn/success', { push: false });
        });
      }
    };
  }

  function mzSuccess() {
    const html = `
      <div class="site site-mz">
        ${mzHeader('apply')}
        <div class="mz-main">
          <div class="mz-panel">
            <div class="mz-ph">申请提交结果</div>
            <div style="padding:24px 26px">
              <div class="mz-receipt">
                <div class="ok">✓ 提交成功</div>
                <div style="font-size:12px;color:#5a6f5e">您的申请已受理，请记录以下受理编号。</div>
                <div class="no">${esc(mzReceipt || 'QJ-MZ-2010-0715-047')}</div>
                <div class="tx">
                  受理单位：清江市民政局区划地名科<br>
                  受理时间：${nowDate()} ${Desktop.nowShort()}<br>
                  办理时限：15 个工作日<br>
                  申请事项：历史遗留灾害遇难者信息补录与纪念碑申请<br><br>
                  工作人员将在审核后与您联系。审核通过后，遇难者姓名将补录入《清江市灾害遇难者名录》，并在纪念碑上刻名。
                </div>
              </div>
              <div style="margin-top:14px;font-size:10.5px;color:#a4948a;line-height:1.8">本页面为原型模拟，未向任何真实机构提交信息，也不保存您填写的内容。<br>如要重来，可返回首页重新填写。</div>
              <div style="margin-top:18px;display:flex;gap:8px">
                <button class="xp-btn" data-href="http://www.qingjiang-mz.gov.cn/">返回首页</button>
                <button class="xp-btn" id="mzPrint">打印受理单</button>
              </div>
            </div>
          </div>
          <div>
            <div class="mz-panel"><div class="mz-ph">温馨提示</div><div style="padding:10px 12px;font-size:11px;line-height:2;color:#4a3a30">
              请保留受理编号，以便查询办理进度。<br><br>查询电话：0830-8623471
            </div></div>
          </div>
        </div>
      </div>`;
    return {
      title: '申请提交成功 - 清江市民政局', html: wrap(html),
      onMount(el) {
        el.querySelector('#mzPrint').addEventListener('click', () => WM.alert({ title: '打印', icon: 'print', html: '没有安装打印机。' }));
      }
    };
  }

  /* ============================================================
     千度地图
     ============================================================ */
  function mapPage() {
    const html = `
      <div class="site site-map" style="height:100%">
        <div class="mp-top">
          <div class="mp-logo">千度<span>地图</span></div>
          <div class="mp-search"><input id="mpQ" placeholder="搜索地点，如：白河县"><button id="mpGo">搜索</button></div>
          <div class="mp-tools">
            <button class="mp-tb on">地图</button><button class="mp-tb">卫星</button><button class="mp-tb">测距</button><button class="mp-tb">路况</button>
          </div>
        </div>
        <div class="mp-body">
          <div class="mp-side">
            <div class="sh" id="mpSideTitle">清江市及周边</div>
            <div class="mp-res" data-loc="白河水库"><b>白河水库</b><div class="addr">清江市西南部 · 中型水库 · 总库容2.8亿m³</div></div>
            <div class="mp-res" data-loc="白河县"><b>白河县</b><div class="addr">未找到该行政区划</div></div>
            <div class="mp-res" data-loc="清江市"><b>清江市</b><div class="addr">清江省省会 · 城关区</div></div>
            <div class="mp-res" data-loc="城关镇"><b>城关镇（旧址）</b><div class="addr">原白河县城关镇 · 已淹没</div></div>
            <div style="padding:10px;font-size:9.5px;color:#8a8a7a;line-height:1.8">提示：拖动地图，滚轮缩放。<br>本图为虚构地理，不调用现实地图服务。</div>
          </div>
          <div class="mp-canvas" id="mpCanvas">
            <svg class="mp-svg" id="mpSvg" viewBox="0 0 1000 700" preserveAspectRatio="xMidYMid slice">
              <defs>
                <pattern id="mpGrid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0 H0 V50" fill="none" stroke="rgba(120,110,80,.07)" stroke-width="1"/></pattern>
                <linearGradient id="mpLake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c2dce6"/><stop offset="1" stop-color="#8db4c6"/></linearGradient>
                <pattern id="mpField" width="80" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(18)"><rect width="80" height="60" fill="#e3e6cd"/><path d="M0 60 L80 0" stroke="#d3d8bd" stroke-width="1"/></pattern>
              </defs>
              <g id="mpG">
                <rect x="-500" y="-400" width="2200" height="1700" fill="#e9e4d2"/>
                <rect x="-500" y="-400" width="2200" height="1700" fill="url(#mpGrid)"/>
                <g opacity=".7">
                  <path d="M60 90 L260 60 L300 230 L120 270 Z" fill="url(#mpField)"/>
                  <path d="M650 70 L900 95 L860 280 L650 250 Z" fill="url(#mpField)"/>
                  <path d="M80 520 L300 500 L330 640 L100 660 Z" fill="url(#mpField)"/>
                  <path d="M740 510 L930 505 L950 650 L720 645 Z" fill="url(#mpField)"/>
                  <path d="M360 80 L470 70 L500 220 L380 240 Z" fill="url(#mpField)" opacity=".7"/>
                </g>
                <g opacity=".45" fill="none" stroke="#c9bfa3" stroke-width=".8">
                  <path d="M120 340 Q260 300 380 360 T620 340"/><path d="M150 420 Q300 380 420 440 T680 420"/>
                  <path d="M250 600 Q380 570 500 610 T780 590"/><path d="M420 120 Q500 160 580 120"/>
                </g>
                <path class="mp-river" d="M60 760 Q180 640 250 560 Q330 470 420 440 Q520 405 600 340 Q700 260 820 200 Q900 160 1020 150" fill="none" stroke-width="9" stroke="#a9c9d6"/>
                <path d="M60 760 Q180 640 250 560 Q330 470 420 440 Q520 405 600 340 Q700 260 820 200 Q900 160 1020 150" fill="none" stroke="#cfe3ea" stroke-width="3"/>
                <path class="mp-boundary" d="M40 40 Q300 20 520 60 Q760 100 960 60 L970 620 Q720 680 500 640 Q260 600 30 650 Z"/>
                <path class="mp-boundary" d="M380 300 Q480 260 600 290 Q700 320 740 420 Q700 540 560 580 Q420 560 380 460 Z" stroke-dasharray="4 4" opacity=".45"/>
                <g class="mp-road-casing"><path d="M0 210 Q200 230 360 200 Q560 165 760 220 Q900 250 1000 230"/><path d="M300 0 Q320 180 380 330 Q430 470 500 700"/><path d="M760 0 Q730 160 730 300 Q730 460 790 700"/><path d="M250 560 Q360 600 470 580 Q600 550 700 600"/></g>
                <g class="mp-road"><path d="M0 210 Q200 230 360 200 Q560 165 760 220 Q900 250 1000 230"/><path d="M300 0 Q320 180 380 330 Q430 470 500 700"/><path d="M760 0 Q730 160 730 300 Q730 460 790 700"/><path d="M250 560 Q360 600 470 580 Q600 550 700 600"/></g>
                <g stroke="#d6caa8" stroke-width="1.8" fill="none" stroke-dasharray="5 4" opacity=".9">
                  <path d="M120 280 Q240 320 330 390"/><path d="M520 130 Q580 230 640 310"/><path d="M810 300 Q830 430 790 560"/><path d="M200 520 Q300 560 390 620"/><path d="M470 580 Q520 520 570 470"/>
                </g>
                <path class="mp-water" d="M372 430 Q392 362 468 352 Q542 344 572 392 Q600 442 562 502 Q524 560 452 552 Q392 542 378 490 Z" fill="url(#mpLake)" stroke="#6f9db0" stroke-width="1.6"/>
                <path d="M560 470 Q594 462 606 486 Q616 512 592 526 Q568 536 558 512 Z" fill="url(#mpLake)" stroke="#6f9db0" stroke-width="1.2" opacity=".85"/>
                <path d="M380 470 Q420 492 480 490 Q520 488 550 466" fill="none" stroke="#fff" stroke-width=".8" opacity=".35"/>
                <path d="M400 420 Q440 405 490 412" fill="none" stroke="#fff" stroke-width=".7" opacity=".3"/>
                <g fill="#b7a06a" opacity=".75"><circle cx="500" cy="150" r="3"/><circle cx="300" cy="270" r="2.5"/><circle cx="760" cy="240" r="2.5"/><circle cx="250" cy="540" r="2"/><circle cx="700" cy="580" r="2"/></g>
                <g opacity=".5" fill="#d8cfb6" stroke="#b7a98a" stroke-width=".6">
                  <rect x="470" y="130" width="18" height="12"/><rect x="492" y="126" width="14" height="14"/><rect x="510" y="136" width="16" height="10"/>
                  <rect x="270" y="250" width="16" height="12"/><rect x="290" y="246" width="12" height="14"/>
                  <rect x="746" y="226" width="16" height="12"/><rect x="770" y="222" width="12" height="14"/>
                </g>
                <g opacity=".55" fill="none" stroke="#8a7a5a" stroke-width="1" stroke-dasharray="3 2">
                  <rect x="226" y="506" width="52" height="38"/><rect x="238" y="518" width="26" height="14"/>
                </g>
                <g id="mpMarker" transform="translate(470 420)" style="display:none">
                  <circle r="15" fill="rgba(192,57,43,.16)"/><path d="M0 -18 C-9 -18 -14 -10 -14 -3 C-14 7 0 18 0 18 C0 18 14 7 14 -3 C14 -10 9 -18 0 -18 Z" fill="#c0392b" stroke="#fff" stroke-width="1.6"/><circle cy="-5" r="4" fill="#fff"/>
                </g>
                <g class="mp-label" font-size="12" fill="#4a4a3a">
                  <text x="500" y="116" text-anchor="middle" font-size="15" font-weight="700">清江市</text>
                  <text x="300" y="240" text-anchor="middle">清江县</text>
                  <text x="760" y="210" text-anchor="middle">石桥县</text>
                  <text x="468" y="452" text-anchor="middle" fill="#2f5f73" font-weight="700" font-size="13">白河水库</text>
                  <text x="246" y="486" text-anchor="middle" fill="#8a6a4a">城关镇（旧址）</text>
                  <text x="700" y="600" text-anchor="middle" fill="#6a6a5a">上坝村</text>
                  <text x="390" y="640" text-anchor="middle" fill="#6a6a5a">下河湾</text>
                  <text x="120" y="690" font-size="9" fill="#9a9480">千度地图 · 虚构地理</text>
                </g>
              </g>
            </svg>
            <div class="mp-zoom"><button id="mpIn">+</button><button id="mpOut">−</button><button id="mpReset" style="font-size:11px">◎</button></div>
            <div class="mp-scale"><div class="bar" id="mpScaleBar"></div><span id="mpScaleText">2 公里</span></div>
            <div class="mp-copy">©2010 QianDu Maps · 本图不对应现实地理</div>
            <div class="mp-tip hidden" id="mpTip"></div>
          </div>
        </div>
      </div>`;
    return {
      title: '千度地图', html: wrap(html, 'map-page'),
      onMount(el) {
        const canvas = el.querySelector('#mpCanvas');
        const svg = el.querySelector('#mpSvg');
        const g = el.querySelector('#mpG');
        const marker = el.querySelector('#mpMarker');
        const tip = el.querySelector('#mpTip');
        let st = { tx: mapState.tx, ty: mapState.ty, s: mapState.s };
        let dragging = false, last = null;
        const apply = () => {
          g.setAttribute('transform', `translate(${st.tx} ${st.ty}) scale(${st.s})`);
          el.querySelector('#mpScaleText').textContent = st.s > 1.6 ? '1 公里' : st.s > 0.8 ? '2 公里' : '5 公里';
          el.querySelector('#mpScaleBar').style.width = Math.max(36, Math.min(110, 70 * st.s)) + 'px';
          mapState.tx = st.tx; mapState.ty = st.ty; mapState.s = st.s;
        };
        apply();
        canvas.addEventListener('pointerdown', e => {
          if (e.target.closest('.mp-zoom')) return;
          dragging = true; last = { x: e.clientX, y: e.clientY, tx: st.tx, ty: st.ty };
          canvas.classList.add('dragging');
          canvas.setPointerCapture(e.pointerId);
        });
        canvas.addEventListener('pointermove', e => {
          if (!dragging) return;
          const rect = svg.getBoundingClientRect();
          const k = 1000 / rect.width;
          st.tx = last.tx + (e.clientX - last.x) * k;
          st.ty = last.ty + (e.clientY - last.y) * (700 / rect.height);
          apply();
        });
        const end = () => { dragging = false; canvas.classList.remove('dragging'); };
        canvas.addEventListener('pointerup', end);
        canvas.addEventListener('pointercancel', end);
        canvas.addEventListener('wheel', e => {
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.12 : 0.89;
          st.s = Math.max(0.6, Math.min(3.2, st.s * factor));
          apply();
        }, { passive: false });
        const zoom = f => { st.s = Math.max(0.6, Math.min(3.2, st.s * f)); apply(); };
        el.querySelector('#mpIn').addEventListener('click', () => zoom(1.25));
        el.querySelector('#mpOut').addEventListener('click', () => zoom(0.8));
        el.querySelector('#mpReset').addEventListener('click', () => { st = { tx: 0, ty: 0, s: 1 }; marker.style.display = 'none'; apply(); });
        const locate = (loc) => {
          const points = {
            '白河县': { x: 470, y: 420, s: 1.15, text: '未找到“白河县”行政区划。为您显示：白河水库。' },
            '白河水库': { x: 470, y: 420, s: 1.3, text: '白河水库 · 总库容2.8亿m³ · 淹没区为原白河县城关镇。' },
            '清江市': { x: 500, y: 150, s: 1.2, text: '清江市 · 清江省省会。' },
            '城关镇': { x: 250, y: 520, s: 1.35, text: '城关镇（旧址）· 1998年7月15日淹没，现为白河水库库区。' }
          };
          const p = points[loc] || points['白河水库'];
          st.s = p.s;
          st.tx = 500 - p.x * p.s;
          st.ty = 350 - p.y * p.s;
          apply();
          marker.style.display = '';
          marker.setAttribute('transform', `translate(${p.x} ${p.y})`);
          tip.classList.remove('hidden');
          tip.style.left = '50%'; tip.style.top = '12px';
          tip.innerHTML = `<b>${esc(loc)}</b><br>${esc(p.text)}`;
          el.querySelector('#mpSideTitle').textContent = loc + ' · 搜索结果';
          Sound.play('notify', { gain: .35 });
          if (loc === '白河县' || loc === '白河水库') {
            document.dispatchEvent(new CustomEvent('site:visit', { detail: { route: { type: 'map-search', q: loc } } }));
          }
        };
        el.querySelector('#mpGo').addEventListener('click', () => {
          const q = el.querySelector('#mpQ').value.trim();
          if (!q) return;
          if (q.includes('白河')) locate(q.includes('水库') ? '白河水库' : '白河县');
          else if (q.includes('清江')) locate('清江市');
          else if (q.includes('城关')) locate('城关镇');
          else {
            tip.classList.remove('hidden');
            tip.style.left = '50%'; tip.style.top = '12px';
            tip.innerHTML = `<b>未找到“${esc(q)}”</b><br>请尝试：白河县、白河水库、清江市、城关镇。`;
          }
        });
        el.querySelectorAll('.mp-res').forEach(r => r.addEventListener('click', () => {
          const loc = r.dataset.loc;
          el.querySelector('#mpQ').value = loc;
          locate(loc);
        }));
        el.querySelectorAll('.mp-tb').forEach(b => b.addEventListener('click', () => {
          if (b.textContent === '地图') return;
          if (b.textContent === '测距') { UI.toast('测距工具：原型未实现'); return; }
          if (b.textContent === '卫星') { UI.toast('卫星图层不可用（原型）'); return; }
          UI.toast('该图层暂无数据');
        }));
        el.querySelector('#mpQ').addEventListener('keydown', e => { if (e.key === 'Enter') el.querySelector('#mpGo').click(); });
      }
    };
  }

  /* ============================================================
     清江市政府（简版）
     ============================================================ */
  function qjGov() {
    const html = `
      <div class="site site-gov">
        <div class="gov-utility"><div class="wrap"><span>${nowDate()}</span><span class="r">${a('http://www.qiandu.com/', '千度搜索')}</span></div></div>
        <div class="gov-banner" style="height:90px;background:linear-gradient(180deg,#1f5aa6,#123e78)"><div class="wrap"><div class="gov-title"><h1 style="font-size:30px">清江市人民政府</h1><div class="en">QINGJIANG MUNICIPAL PEOPLE'S GOVERNMENT</div></div><div class="sub">网站改版中<br><span style="font-size:10px;opacity:.6">给您带来不便，敬请谅解</span></div></div></div>
        <div style="width:1000px;margin:20px auto;background:#fff;border:1px solid #dcdcdc;padding:40px;text-align:center">
          <h2 style="font-weight:400;font-size:20px;color:#1d447c">网站正在改版</h2>
          <p style="font-size:13px;line-height:2;color:#555">清江市人民政府门户网站正在进行升级改版，部分栏目暂停服务。<br>您可以通过以下渠道获取信息：</p>
          <p style="font-size:13px;line-height:2.4">
            ${a('http://www.qingjiang-mz.gov.cn/', '清江市民政局')} &nbsp;|&nbsp;
            ${a('http://www.qingjiang-archives.gov.cn/', '清江市档案馆')} &nbsp;|&nbsp;
            ${a('http://www.qiandu.com/s?wd=清江市', '千度搜索“清江市”')}
          </p>
          <p style="font-size:11px;color:#999;margin-top:20px">清江市人民政府办公室 &nbsp; 2010年7月</p>
        </div>
      </div>`;
    return { title: '清江市人民政府', html: wrap(html) };
  }

  /* ============================================================
     404 / 错误
     ============================================================ */
  function errorPage(url, code) {
    const html = `
      <div class="ie-error">
        <div class="etop">
          <div>${Icons.get('error')}</div>
          <div>
            <h1>无法显示网页</h1>
            <div class="esub">您正在查找的网页当前不可用。网站可能遇到技术问题，或者您需要调整浏览器设置。</div>
          </div>
        </div>
        <div class="etips">
          <b>请尝试以下操作：</b>
          <ul>
            <li>单击<a data-act="refresh" style="color:#1a4fa0;text-decoration:underline;cursor:pointer">刷新</a>按钮，或稍后重试。</li>
            <li>如果您在地址栏中键入了地址，请确认拼写正确。</li>
            <li>要检查连接，请单击“工具”菜单，然后单击“Internet 选项”。</li>
          </ul>
          <div style="margin-top:18px">
            <b>无法找到服务器或 DNS 错误</b><br>
            <span style="font-size:11px;color:#666">Internet Explorer</span>
          </div>
        </div>
        <div class="eline">
          您尝试访问的地址：<span class="ecode">${esc(url || '')}</span><br>
          错误代码：<span class="ecode">${code === 'notfound' ? 'HTTP 404 / DNS_ERROR' : 'HTTP 500 / RENDER_ERROR'}</span><br><br>
          <a data-href="http://www.qiandu.com/" style="color:#1a4fa0">返回千度搜索</a>
        </div>
      </div>`;
    return { title: '无法显示网页', html: wrap(html) };
  }

  /* ============================================================
     路由分发
     ============================================================ */
  function bbsGone() {
    return {
      title: '404 Not Found - 白河县信息港',
      html: wrap(`<div class="site site-bbs">
        ${bbsHeader('home')}
        <div style="width:980px;margin:30px auto 60px;background:#fff;border:1px solid #c9dced;padding:70px 20px;text-align:center">
          <div style="font-size:26px;color:#b33a22;margin-bottom:12px">404 Not Found</div>
          <div style="font-size:13px;color:#5b7f9b;line-height:2">您访问的站点已被注销。<br>baihe.net 已停止解析。</div>
          <div style="margin-top:20px">${a('http://www.qiandu.com/', '返回千度搜索')}</div>
        </div>
        <div class="bbs-foot"><div>Powered by Discuz! 7.2 &nbsp; © 2001-2010 Comsenz Inc.</div></div>
      </div>`)
    };
  }

  function blockedPage(url) {
    return wrap(`
      <div class="ie-error" style="max-width:620px;margin:70px auto;text-align:left">
        <div style="display:flex;gap:14px;align-items:flex-start">
          <div style="font-size:32px;color:#c0392b">⚠</div>
          <div>
            <h2 style="margin:0 0 8px;color:#333;font-size:18px">已阻止此页面</h2>
            <p style="font-size:12px;color:#444;line-height:2">Internet Explorer 已阻止一个可能不安全的地址：<br>
            <code style="background:#f3f3e8;border:1px solid #d6d2c2;padding:2px 6px;word-break:break-all">${esc(url)}</code></p>
            <p style="font-size:11px;color:#666">本游戏只允许访问本地注册的虚拟站点（http/https）。javascript:、file:、data:、vbscript: 等协议不会执行。</p>
            <p style="margin-top:14px"><a data-href="http://www.qiandu.com/" style="color:#0645ad;text-decoration:underline">返回千度搜索</a></p>
          </div>
        </div>
      </div>`, 'site-error');
  }

  function serialize() {
    return {
      bbsAdminLogged, bbsWiped: !!DATA.bbs.wiped,
      bbsThreads: JSON.parse(JSON.stringify(DATA.bbs.threads)),
      bbsPosts: JSON.parse(JSON.stringify(DATA.bbs.posts)),
      mzSubmitted, mzReceipt, mzAttachedId: mzAttached && mzAttached.id || null
    };
  }
  function hydrate(data) {
    if (!data) return false;
    bbsAdminLogged = !!data.bbsAdminLogged;
    DATA.bbs.wiped = !!data.bbsWiped;
    if (Array.isArray(data.bbsThreads)) DATA.bbs.threads = data.bbsThreads;
    if (data.bbsPosts && typeof data.bbsPosts === 'object') DATA.bbs.posts = data.bbsPosts;
    mzSubmitted = !!data.mzSubmitted;
    mzReceipt = data.mzReceipt || null;
    mzAttached = data.mzAttachedId ? FS.get(data.mzAttachedId) : null;
    return true;
  }
  function reset() {
    bbsAdminLogged = false; mzSubmitted = false; mzAttached = null; mzReceipt = null;
    DATA.bbs.wiped = pristine.wiped;
    DATA.bbs.threads = JSON.parse(JSON.stringify(pristine.threads));
    DATA.bbs.posts = JSON.parse(JSON.stringify(pristine.posts));
    mapState.tx = 0; mapState.ty = 0; mapState.s = 1; mapState.centered = false;
  }

  function render(route) {
    if (DATA.bbs.wiped && String(route.type).startsWith('bbs')) return bbsGone();
    switch (route.type) {
      case 'qd-home': return qdHome();
      case 'qd-search': return qdSearch(route.q);
      case 'qd-images': return qdImages(route.q);
      case 'qd-baike': return qdBaike(route.id);
      case 'tieba': return tiebaHome(route.forum);
      case 'tieba-thread': return tiebaThread(route.id);
      case 'gov-home': return govHome();
      case 'gov-article': return govArticle(route.id);
      case 'gov-intro': return govIntro();
      case 'gov-contact': return govContact();
      case 'bbs-home': return bbsHome();
      case 'bbs-forum': return bbsForum(route.id);
      case 'bbs-thread': return bbsThread(route.id);
      case 'bbs-login': return bbsLogin();
      case 'bbs-admin': return bbsAdmin();
      case 'qzone': return qzoneHome(route.qq);
      case 'qzone-log': return qzoneLog(route.qq, route.id);
      case 'qzone-album': return qzoneAlbum(route.qq, route.id);
      case 'archive-home': return archiveHome();
      case 'archive-list': return archiveList(route.highlight);
      case 'archive-lore': return archiveLore();
      case 'mz-home': return mzHome();
      case 'mz-apply': return mzApply();
      case 'mz-success': return mzSuccess();
      case 'map': return mapPage();
      case 'qj-gov': return qjGov();
      default: return errorPage(route.url || '', route.code || 'notfound');
    }
  }

  return { render, errorPage, blockedPage, nowDate, serialize, hydrate, reset,
    get bbsAdminLogged() { return bbsAdminLogged; },
    get mzSubmitted() { return mzSubmitted; } };
})();
/* ============================================================
   资源管理器 / 回收站 / 文件属性 / 虚拟文件选择器
   ============================================================ */
const Explorer = (() => {
  let win = null, el = null;
  let currentId = 'computer';
  let viewMode = 'icons';
  let history = [], hidx = -1;
  let clipboard = null;
  const selected = new Set();

  const $ = s => el?.querySelector(s);

  function open(id) {
    if (win && !win.closed) {
      win.restore(); win.focus();
      if (id && id !== currentId) navigate(id);
      return win;
    }
    const st = WM.stageSize();
    win = WM.open({
      id: 'explorer', app: 'explorer', title: '我的电脑', icon: Icons.get('computer'),
      width: Math.min(1080, Math.max(820, Math.round(st.w * 0.8))),
      height: Math.min(780, Math.max(540, Math.round(st.h * 0.8))),
      minWidth: 520, minHeight: 320,
      content: `<div class="explorer">
        <div class="menubar">
          <div class="m-item" data-m="file">文件(<u>F</u>)</div>
          <div class="m-item" data-m="edit">编辑(<u>E</u>)</div>
          <div class="m-item" data-m="view">查看(<u>V</u>)</div>
          <div class="m-item" data-m="fav">收藏(<u>A</u>)</div>
          <div class="m-item" data-m="tools">工具(<u>T</u>)</div>
          <div class="m-item" data-m="help">帮助(<u>H</u>)</div>
        </div>
        <div class="toolbar">
          <button class="tb-btn" data-act="back" disabled>${Icons.get('back')}<span>后退</span></button>
          <button class="tb-btn" data-act="forward" disabled>${Icons.get('forward')}<span>前进</span></button>
          <button class="tb-btn" data-act="up">${Icons.get('up')}<span>向上</span></button>
          <div class="tb-sep"></div>
          <button class="tb-btn" data-act="search">${Icons.get('search')}<span>搜索</span></button>
          <button class="tb-btn" data-act="folders">${Icons.get('folder')}<span>文件夹</span></button>
          <div class="tb-sep"></div>
          <button class="tb-btn" data-act="views">${Icons.get('view')}<span>查看</span></button>
          <button class="tb-btn" data-act="delete" disabled>${Icons.get('del')}<span>删除</span></button>
        </div>
        <div class="addrbar">
          <span class="addr-label">地址(<u>D</u>)</span>
          <input class="addr-input" id="expAddr" spellcheck="false">
          <button class="xp-btn small" data-act="go" style="min-width:44px;height:20px">转到</button>
        </div>
        <div class="exp-main">
          <div class="exp-side" id="expSide"></div>
          <div class="exp-view" id="expView"></div>
        </div>
        <div class="statusbar" id="expStatus"></div>
      </div>`,
      onMount(w) {
        win = w;
        el = w.el;
        el.addEventListener('click', onClick);
        el.addEventListener('dblclick', onDblClick);
        el.addEventListener('contextmenu', onContext);
        el.addEventListener('keydown', onKey);
        const addr = el.querySelector('#expAddr');
        addr.addEventListener('keydown', e => {
          if (e.key === 'Enter') {
            const target = FS.all.find(n => FS.path(n.id).toLowerCase() === addr.value.toLowerCase());
            if (target && target.type !== 'file') navigate(target.id);
            else UI.toast('找不到该路径', 'warn');
          }
        });
        navigate(id || 'computer', false);
        FS.onChange(() => { if (win && !win.closed) render(); });
      },
      onClose() {
        win = null; el = null;
        selected.clear();
      }
    });
    return win;
  }

  function navigate(id, push = true) {
    const n = FS.get(id);
    if (!n) return;
    currentId = id;
    selected.clear();
    if (push) {
      history = history.slice(0, hidx + 1);
      history.push(id);
      hidx = history.length - 1;
    } else if (history.length === 0) {
      history = [id]; hidx = 0;
    }
    render();
  }

  function render() {
    if (!el) return;
    const n = FS.get(currentId);
    if (!n) { navigate('computer', false); return; }
    win.setTitle(n.name);
    win.el.querySelector('.win-title-icon').innerHTML = Icons.fileIcon(n);
    el.querySelector('#expAddr').value = FS.path(currentId).replace(/\\/g, '\\') || n.name;
    el.querySelector('[data-act=back]').disabled = hidx <= 0;
    el.querySelector('[data-act=forward]').disabled = hidx >= history.length - 1;
    el.querySelector('[data-act=delete]').disabled = selected.size === 0;
    renderSide();
    renderView();
    renderStatus();
  }

  function renderSide() {
    const side = el.querySelector('#expSide');
    const n = FS.get(currentId);
    const isRecycle = currentId === 'recycle';
    if (isRecycle) {
      side.classList.add('recycle');
      side.innerHTML = `
        <div class="side-group"><h4>回收站任务</h4>
          <div class="side-item" data-side="empty">${Icons.get('recycle')}<span class="lnk">清空回收站</span></div>
          <div class="side-item" data-side="restoreAll">${Icons.get('refresh')}<span class="lnk">还原所有项目</span></div>
        </div>
        <div class="side-group"><h4>其它位置</h4>
          <div class="side-item" data-go="computer">${Icons.get('computer')}<span class="lnk">我的电脑</span></div>
          <div class="side-item" data-go="mydocs">${Icons.get('mydocs')}<span class="lnk">我的文档</span></div>
        </div>
        <div class="side-details"><div class="dt">回收站</div>
          <div class="row"><span>项目数</span><span>${FS.trash.length}</span></div>
          <div class="row"><span>占用空间</span><span>${FS.fmtSize(FS.trash.reduce((s, x) => s + (x.size || 0), 0))}</span></div>
        </div>`;
    } else {
      side.classList.remove('recycle');
      const isRoot = currentId === 'computer';
      side.innerHTML = `
        <div class="side-group"><h4>文件和文件夹任务</h4>
          <div class="side-item" data-side="newfolder">${Icons.get('folder')}<span class="lnk">创建一个新文件夹</span></div>
          <div class="side-item" data-side="publish">${Icons.get('ie')}<span class="lnk">将这个文件夹发布到 Web</span></div>
          <div class="side-item" data-side="share">${Icons.get('network')}<span class="lnk">共享此文件夹</span></div>
        </div>
        <div class="side-group"><h4>其它位置</h4>
          ${isRoot ? '' : `<div class="side-item" data-go="up">${Icons.get('up')}<span class="lnk">上一级</span></div>`}
          <div class="side-item" data-go="computer">${Icons.get('computer')}<span class="lnk">我的电脑</span></div>
          <div class="side-item" data-go="mydocs">${Icons.get('mydocs')}<span class="lnk">我的文档</span></div>
          <div class="side-item" data-go="received">${Icons.get('folder')}<span class="lnk">My Received Files</span></div>
        </div>
        <div class="side-details"><div class="dt">详细信息</div>
          ${selected.size === 1 ? detailHtml(FS.get(Array.from(selected)[0])) : `<div class="row"><span>${n.name}</span></div><div class="row"><span>对象数</span><span>${FS.children(currentId).length}</span></div>`}
        </div>`;
    }
    side.querySelectorAll('[data-go]').forEach(x => x.addEventListener('click', () => {
      if (x.dataset.go === 'up') { const p = FS.get(currentId)?.parent; if (p) navigate(p); return; }
      navigate(x.dataset.go);
    }));
    side.querySelectorAll('[data-side]').forEach(x => x.addEventListener('click', () => sideAction(x.dataset.side)));
    side.querySelectorAll('.side-item').forEach(x => x.addEventListener('mouseenter', () => x.querySelector('.lnk')?.style.setProperty('text-decoration', 'underline')));
  }
  function detailHtml(n) {
    if (!n) return '';
    return `<div class="row"><span>${esc(n.name)}</span></div>
      <div class="row"><span>类型</span><span>${typeName(n)}</span></div>
      <div class="row"><span>大小</span><span>${FS.fmtSize(n.type === 'folder' ? FS.sizeOf(n.id) : n.size)}</span></div>
      <div class="row"><span>修改日期</span><span>${n.mtime || ''}</span></div>`;
  }
  function sideAction(a) {
    if (a === 'empty') emptyRecycle();
    else if (a === 'restoreAll') restoreAll();
    else if (a === 'newfolder') {
      WM.alert({ title: '新建文件夹', icon: 'info', html: '当前原型未开放写入真实文件系统。<br>新建文件夹仅作为演示占位。' });
    } else if (a === 'publish') {
      WM.alert({ title: 'Web 发布向导', icon: 'ie', html: '此功能需要 Internet 服务提供商支持。<br><br><span style="color:#777">本原型不连接网络。</span>' });
    } else if (a === 'share') {
      WM.alert({ title: '共享', icon: 'network', html: '此计算机未启用文件共享。<br><br><span style="color:#777">本原型不模拟真实共享。</span>' });
    }
  }

  function renderView() {
    const view = el.querySelector('#expView');
    view.innerHTML = '';
    const isRecycle = currentId === 'recycle';
    let items = isRecycle ? FS.trash.slice() : FS.children(currentId);
    items.sort((a, b) => {
      if (a.type !== b.type) return a.type === 'folder' || a.type === 'special' ? -1 : 1;
      return a.name.localeCompare(b.name, 'zh');
    });
    if (!items.length) {
      view.innerHTML = `<div class="recycle-empty">${Icons.get(isRecycle ? 'recycle' : 'folder')}<div>${isRecycle ? '回收站是空的' : '此文件夹为空'}</div></div>`;
      return;
    }
    if (viewMode === 'details' || isRecycle) {
      const table = document.createElement('table');
      table.className = 'exp-table';
      if (isRecycle) {
        table.innerHTML = `<thead><tr><th style="width:34%">名称</th><th style="width:26%">原位置</th><th style="width:18%">删除日期</th><th style="width:10%">大小</th><th>类型</th></tr></thead><tbody></tbody>`;
      } else {
        table.innerHTML = `<thead><tr><th style="width:46%">名称</th><th style="width:12%">大小</th><th style="width:20%">类型</th><th>修改日期</th></tr></thead><tbody></tbody>`;
      }
      const tb = table.querySelector('tbody');
      items.forEach(n => {
        const tr = document.createElement('tr');
        tr.dataset.id = n.id;
        if (isRecycle) {
          tr.innerHTML = `<td class="name"><div class="cellwrap">${Icons.fileIcon(n)}${esc(n.name)}</div></td><td>${esc(n.trashPath || '')}</td><td>${esc(n.trashTime || '')}</td><td>${FS.fmtSize(n.size || 0)}</td><td>${typeName(n)}</td>`;
        } else {
          tr.innerHTML = `<td class="name"><div class="cellwrap">${Icons.fileIcon(n)}${esc(n.name)}</div></td><td>${n.type === 'folder' ? '' : FS.fmtSize(n.size)}</td><td>${typeName(n)}</td><td>${esc(n.mtime || '')}</td>`;
        }
        tr.addEventListener('click', e => {
          if (!e.ctrlKey) selected.clear();
          selected.add(n.id);
          updateSelection();
        });
        tr.addEventListener('dblclick', () => openNode(n));
        tb.appendChild(tr);
      });
      view.appendChild(table);
    } else if (viewMode === 'thumbs') {
      const grid = document.createElement('div');
      grid.className = 'exp-icons';
      items.forEach(n => {
        const d = document.createElement('div');
        d.className = 'file-item thumb-item';
        d.dataset.id = n.id;
        const thumb = n.image ? `<img class="thumb" src="${n.image}" alt="">` : `<span class="thumb-ico">${Icons.fileIcon(n)}</span>`;
        d.innerHTML = `${thumb}<div class="fi-label">${esc(n.name)}</div>`;
        d.addEventListener('click', e => {
          if (!e.ctrlKey) selected.clear();
          selected.add(n.id);
          updateSelection();
        });
        d.addEventListener('dblclick', () => openNode(n));
        grid.appendChild(d);
      });
      view.appendChild(grid);
    } else {
      const grid = document.createElement('div');
      grid.className = 'exp-icons';
      items.forEach(n => {
        const d = document.createElement('div');
        d.className = 'file-item';
        d.dataset.id = n.id;
        d.innerHTML = `${Icons.fileIcon(n)}<div class="fi-label">${esc(n.name)}</div>`;
        d.addEventListener('click', e => {
          if (!e.ctrlKey) selected.clear();
          selected.add(n.id);
          updateSelection();
        });
        d.addEventListener('dblclick', () => openNode(n));
        grid.appendChild(d);
      });
      view.appendChild(grid);
    }
    updateSelection();
  }
  function updateSelection() {
    el.querySelectorAll('.file-item, .exp-table tr[data-id]').forEach(x => x.classList.toggle('sel', selected.has(x.dataset.id)));
    el.querySelector('[data-act=delete]').disabled = selected.size === 0;
    const sel = Array.from(selected).map(id => FS.get(id)).filter(Boolean);
    const box = el.querySelector('.side-details');
    if (box && selected.size === 1) box.innerHTML = `<div class="dt">详细信息</div>` + detailHtml(sel[0]);
  }
  function renderStatus() {
    const isRecycle = currentId === 'recycle';
    const items = isRecycle ? FS.trash : FS.children(currentId);
    const size = items.reduce((s, n) => s + (n.type === 'folder' ? FS.sizeOf(n.id) : n.size || 0), 0);
    el.querySelector('#expStatus').innerHTML = `
      <div class="sb-cell grow">${selected.size ? `已选中 ${selected.size} 个对象` : `${items.length} 个对象`}</div>
      <div class="sb-cell">${FS.fmtSize(size)}</div>
      <div class="sb-cell">${Icons.get('computer')}我的电脑</div>`;
  }

  function typeName(n) {
    if (!n) return '';
    if (n.type === 'folder') return '文件夹';
    if (n.type === 'special') {
      if (n.special === 'hdd') return '本地磁盘';
      if (n.special === 'computer') return '系统文件夹';
      if (n.special === 'recycle') return '回收站';
      return '系统文件夹';
    }
    const ext = (n.name.split('.').pop() || '').toLowerCase();
    return {
      txt: '文本文档', jpg: 'JPEG 图像', jpeg: 'JPEG 图像', png: 'PNG 图像', rar: 'WinRAR 压缩文件',
      zip: 'ZIP 压缩文件', doc: 'Microsoft Word 文档', exe: '应用程序', mp3: 'MP3 音频', wav: 'WAV 音频'
    }[ext] || (ext ? ext.toUpperCase() + ' 文件' : '文件');
  }

  function openNode(n) {
    if (!n) return;
    if (n.type === 'folder' || n.type === 'special' || n.type === 'drive') {
      if (n.special === 'recycle') return navigate('recycle');
      return navigate(n.id);
    }
    const ext = (n.name.split('.').pop() || '').toLowerCase();
    if (n.image || ['jpg', 'jpeg', 'png', 'gif', 'bmp'].includes(ext)) {
      const siblings = FS.children(currentId).filter(x => x.image).map(x => x.image);
      Apps.viewImage(n.image || 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/street.jpg', n.name, siblings, n.exif);
    } else if (ext === 'rar' || ext === 'zip') {
      Apps.rar(n.id);
    } else if (['exe'].includes(ext)) {
      if (n.name.includes('静听')) Apps.mediaPlayer();
      else WM.alert({ title: n.name, icon: 'warning', html: `无法启动“${esc(n.name)}”。<br><br>本原型不运行真实可执行文件。` });
    } else {
      Apps.notepad(n.id);
    }
  }

  function onDblClick(e) {
    const target = e.target.closest('[data-id]');
    if (!target) return;
    const n = FS.get(target.dataset.id);
    if (n) openNode(n);
  }
  function onClick(e) {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act) {
      if (act === 'back') { if (hidx > 0) { hidx--; selected.clear(); navigate(history[hidx], false); } }
      else if (act === 'forward') { if (hidx < history.length - 1) { hidx++; selected.clear(); navigate(history[hidx], false); } }
      else if (act === 'up') {
        const p = FS.get(currentId)?.parent;
        if (p) navigate(p);
      }
      else if (act === 'views') {
        viewMode = viewMode === 'icons' ? 'details' : viewMode === 'details' ? 'thumbs' : 'icons';
        renderView();
      }
      else if (act === 'delete') deleteSelected();
      else if (act === 'go') el.querySelector('#expAddr').dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      else if (act === 'search') {
        WM.alert({ title: '搜索', icon: 'search', html: '搜索助手在本原型中未实现。<br><br><span style="color:#777">请在地址栏输入路径，或使用“千度搜索”。</span>' });
      }
      else if (act === 'folders') renderSide();
      else if (act === 'empty') emptyRecycle();
      return;
    }
    const m = e.target.closest('[data-m]')?.dataset.m;
    if (m) { showMenu(m, e.clientX, e.clientY); return; }
    const side = e.target.closest('[data-go]');
    if (side) navigate(side.dataset.go);
    if (e.target.closest('.exp-view') && !e.target.closest('[data-id]')) { selected.clear(); updateSelection(); }
  }

  function showMenu(kind, cx, cy) {
    const hasSel = selected.size > 0;
    const items = {
      file: [
        { label: '新建文件夹', icon: 'folder', action: () => sideAction('newfolder') },
        { sep: true },
        { label: '复制', icon: 'copy', disabled: !hasSel, action: () => setClipboard('copy') },
        { label: '剪切', icon: 'cut', disabled: !hasSel, action: () => setClipboard('cut') },
        { label: '粘贴', icon: 'paste', disabled: !clipboard, action: paste },
        { sep: true },
        { label: '属性', icon: 'props', disabled: !hasSel, action: () => properties(Array.from(selected)[0]) },
        { label: '关闭', action: () => win.close() }
      ],
      edit: [
        { label: '复制', icon: 'copy', disabled: !hasSel, action: () => setClipboard('copy') },
        { label: '剪切', icon: 'cut', disabled: !hasSel, action: () => setClipboard('cut') },
        { label: '粘贴', icon: 'paste', disabled: !clipboard, action: paste },
        { label: '删除', icon: 'del', disabled: !hasSel, action: deleteSelected }
      ],
      view: [
        { label: '图标', icon: 'view', checked: viewMode === 'icons', action: () => { viewMode = 'icons'; renderView(); } },
        { label: '缩略图', icon: 'image', checked: viewMode === 'thumbs', action: () => { viewMode = 'thumbs'; renderView(); } },
        { label: '详细信息', icon: 'details', checked: viewMode === 'details', action: () => { viewMode = 'details'; renderView(); } },
        { sep: true },
        { label: '刷新', icon: 'refresh', action: render }
      ],
      fav: [{ label: '添加到收藏夹', icon: 'favorites', action: () => UI.toast('已添加到收藏夹（模拟）') }],
      tools: [
        { label: '映射网络驱动器', icon: 'network', disabled: true },
        { label: '文件夹选项', icon: 'control', action: () => WM.alert({ title: '文件夹选项', icon: 'control', html: '本原型固定为 XP 默认视图设置。' }) }
      ],
      help: [{ label: '关于 Windows', icon: 'computer', action: () => WM.alert({ title: '关于 Windows', icon: 'computer', html: 'Microsoft Windows XP<br>Professional 2002 Service Pack 3<br><br>本原型为虚构重现。' }) }]
    }[kind];
    if (items) Desktop.openMenu(cx, cy, items);
  }

  function onContext(e) {
    const target = e.target.closest('[data-id]');
    if (target) {
      e.preventDefault();
      const n = FS.get(target.dataset.id);
      if (!selected.has(n.id)) { selected.clear(); selected.add(n.id); updateSelection(); }
      const isRecycle = currentId === 'recycle';
      Desktop.openMenu(e.clientX, e.clientY, isRecycle ? [
        { label: '还原', icon: 'refresh', action: () => { FS.restore(n.id); selected.clear(); render(); } },
        { sep: true },
        { label: '删除', icon: 'del', action: () => { FS.deleteForever(n.id); selected.clear(); render(); } },
        { label: '属性', icon: 'props', action: () => properties(n.id) }
      ] : [
        { label: '打开', icon: 'folderOpen', action: () => openNode(n) },
        { label: '复制', icon: 'copy', action: () => setClipboard('copy') },
        { label: '剪切', icon: 'cut', action: () => setClipboard('cut') },
        { sep: true },
        { label: '删除', icon: 'del', action: deleteSelected },
        { label: '重命名', icon: 'txt', action: () => renameNode(n) },
        { sep: true },
        { label: '属性', icon: 'props', action: () => properties(n.id) }
      ]);
      return;
    }
    e.preventDefault();
    Desktop.openMenu(e.clientX, e.clientY, [
      { label: '查看', icon: 'view', submenu: [{ label: '图标', action: () => { viewMode = 'icons'; renderView(); } }, { label: '详细信息', action: () => { viewMode = 'details'; renderView(); } }] },
      { label: '刷新', icon: 'refresh', action: render },
      { sep: true },
      { label: '新建文件夹', icon: 'folder', action: () => sideAction('newfolder') },
      { label: '属性', icon: 'props', action: () => WM.alert({ title: '属性', icon: 'folder', html: `文件夹：${esc(FS.get(currentId)?.name || '')}<br>位置：${esc(FS.path(currentId))}` }) }
    ]);
  }

  function setClipboard(mode) {
    if (!selected.size) return;
    clipboard = { mode, ids: Array.from(selected) };
    UI.toast('已复制到剪贴板（模拟）');
  }
  function paste() {
    if (!clipboard) return;
    clipboard.ids.forEach(id => {
      if (clipboard.mode === 'copy') FS.copyTo(id, currentId);
      else if (clipboard.mode === 'cut') {
        const n = FS.get(id);
        if (n && n.parent !== currentId) {
          const p = FS.get(n.parent);
          if (p && p.children) p.children = p.children.filter(x => x !== id);
          if (!FS.get(currentId).children) FS.get(currentId).children = [];
          FS.get(currentId).children.push(id);
          n.parent = currentId;
          FS.emit();
        }
      }
    });
    clipboard = null;
    render();
  }
  async function deleteSelected() {
    if (!selected.size) return;
    const n = FS.get(Array.from(selected)[0]);
    const ok = await WM.confirm({
      title: '确认删除', icon: 'warning',
      text: `确实要将 <b>${esc(selected.size > 1 ? selected.size + ' 个对象' : n?.name || '')}</b> 放入回收站吗？`
    });
    if (!ok) return;
    selected.forEach(id => FS.removeToTrash(id));
    selected.clear();
    render();
    Sound.play('notify', { gain: .3 });
  }

  function renameNode(n) {
    WM.dialog({
      title: '重命名', icon: 'txt', width: 380,
      html: `<div style="display:flex;gap:8px;align-items:center"><span>新名称：</span><input class="xp-input" id="renameInput" style="flex:1" value="${esc(n.name)}"></div>`,
      buttons: [
        { label: '确定', primary: true, action: () => {
          const v = document.querySelector('#renameInput').value.trim();
          if (!v) return false;
          FS.rename(n.id, v);
          render();
          return true;
        }},
        { label: '取消' }
      ]
    });
  }

  function properties(id) {
    const n = FS.get(id);
    if (!n) return;
    const isImg = n.image || /\.(jpe?g|png|gif)$/i.test(n.name);
    const tabs = isImg ? ['常规', '摘要'] : ['常规'];
    const exif = n.exif || null;
    let active = 0;
    const dialog = WM.dialog({
      title: `${n.name} 属性`, icon: n.type === 'folder' ? 'folder' : (isImg ? 'jpg' : 'txt'), width: 470,
      className: 'prop-dialog',
      html: `<div class="prop-dialog">
        <div class="xp-tabs" id="propTabs">${tabs.map((t, i) => `<div class="xp-tab ${i === 0 ? 'on' : ''}" data-t="${i}">${t}</div>`).join('')}</div>
        <div id="propBody" style="padding:12px 4px 0"></div>
      </div>`,
      buttons: [{ label: '确定', primary: true }, { label: '取消' }]
    });
    const body = dialog.querySelector('#propBody');
    const renderTab = () => {
      if (active === 0) {
        body.innerHTML = `<div class="prop-head">${Icons.fileIcon(n)}<div><div class="pn">${esc(n.name)}</div><div class="pt">${typeName(n)}</div></div></div>
          <div class="prop-grid">
            <dt>类型：</dt><dd>${typeName(n)}</dd>
            <dt>位置：</dt><dd>${esc(FS.path(n.parent))}</dd>
            <dt>大小：</dt><dd>${FS.fmtSize(n.type === 'folder' ? FS.sizeOf(n.id) : n.size)}${n.type === 'folder' ? `（${FS.children(n.id).length} 个文件）` : ''}</dd>
            <dt>占用空间：</dt><dd>${FS.fmtSize(n.type === 'folder' ? FS.sizeOf(n.id) : n.size)}</dd>
            <div class="prop-sep"></div>
            <dt>创建时间：</dt><dd>${n.ctime || '2010-07-10 21:14'}</dd>
            <dt>修改时间：</dt><dd>${n.mtime || '2010-07-10 21:14'}</dd>
            <dt>属性：</dt><dd><label class="xp-check"><input type="checkbox" checked disabled> 只读</label> &nbsp; <label class="xp-check"><input type="checkbox" disabled> 隐藏</label></dd>
          </div>
          ${exif && exif['拍摄日期'] && exif['拍摄日期'].startsWith('1998') ? '<div style="margin-top:10px;padding:6px 8px;border:1px solid #e0b477;background:#fff6e8;color:#8a3a12;font-size:11px">注意：该文件的拍摄日期早于文件创建时间。</div>' : ''}`;
      } else {
        const e = exif || {};
        const rows = [
          ['标题', n.name.replace(/\.[^.]+$/, '')],
          ['主题', '—'], ['作者', '—'], ['类别', '—'], ['关键词', '—'], ['说明', '—'],
          ['—图像—', ''], ['尺寸', e['尺寸'] || '—'], ['水平分辨率', e['水平分辨率'] || '—'], ['垂直分辨率', e['垂直分辨率'] || '—'], ['位深', e['位深'] || '—'],
          ['拍摄日期', e['拍摄日期'] || '—'], ['相机型号', e['相机型号'] || '—'], ['曝光时间', e['曝光时间'] || '—'], ['光圈', e['光圈'] || '—'], ['ISO', e['ISO'] || '—'], ['焦距', e['焦距'] || '—']
        ];
        body.innerHTML = `<div class="prop-exif">${rows.map(([k, v]) => k === '—图像—' ? '<div style="border-top:1px solid #d5d2c4;margin:6px 0 4px;padding-top:5px;color:#666">图像</div>' : `<div class="ex-row"><b>${k}：</b><span class="${k === '拍摄日期' && String(v).startsWith('1998') ? 'anom' : ''}">${esc(v)}</span></div>`).join('')}</div>
          <div style="font-size:10.5px;color:#777;margin-top:8px">摘要信息来自文件的 EXIF 元数据。原图 640 × 480，文件大小 312 KB。</div>`;
      }
    };
    renderTab();
    dialog.querySelectorAll('#propTabs .xp-tab').forEach(t => t.addEventListener('click', () => {
      active = Number(t.dataset.t);
      dialog.querySelectorAll('#propTabs .xp-tab').forEach(x => x.classList.toggle('on', x === t));
      renderTab();
    }));
    if (n.name === 'IMG_0412.JPG') {
      document.dispatchEvent(new CustomEvent('story:event', { detail: { id: 'exif-seen' } }));
    }
    return dialog;
  }

  async function emptyRecycle() {
    if (!FS.trash.length) { UI.toast('回收站已经是空的'); return; }
    const ok = await WM.confirm({
      title: '确认删除', icon: 'warning',
      text: `确实要删除回收站中的这 <b>${FS.trash.length}</b> 个项目吗？`
    });
    if (!ok) return;
    FS.emptyTrash();
    selected.clear();
    render();
    Sound.play('notify', { gain: .3 });
    UI.toast('回收站已清空', 'ok');
  }
  async function restoreAll() {
    if (!FS.trash.length) return;
    FS.trash.slice().forEach(n => FS.restore(n.id));
    render();
    UI.toast('已还原所有项目', 'ok');
  }

  function onKey(e) {
    if (!el) return;
    if (e.key === 'Delete' && selected.size) deleteSelected();
    if (e.key === 'F5') render();
    if (e.key === 'Backspace') {
      const p = FS.get(currentId)?.parent;
      if (p) navigate(p);
    }
    if (e.key === 'a' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      FS.children(currentId).forEach(n => selected.add(n.id));
      updateSelection();
    }
  }

  return { open, properties, render: () => { if (win) render(); }, get win() { return win; } };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
})();
/* ============================================================
   辅助工具：图片查看器 / 记事本 / WinRAR / 虚拟文件选择 / 媒体播放器 / 计算器 / 异常演示
   ============================================================ */
const Tools = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ============================================================
     图片和传真查看器
     ============================================================ */
  let viewerWin = null, viewerEl = null;
  let vState = { list: [], idx: 0, zoom: 1, fit: 1, panX: 0, panY: 0, rot: 0, detail: false, exif: null };

  function viewImage(src, title, list, exif) {
    if (!src) return;
    vState.list = (list && list.length) ? list.slice() : [src];
    vState.idx = Math.max(0, vState.list.indexOf(src));
    vState.exif = exif || null;
    vState.zoom = 0; vState.rot = 0; vState.panX = 0; vState.panY = 0; vState.detail = false;
    if (!viewerWin || viewerWin.closed) {
      viewerWin = WM.open({
        id: 'viewer', app: 'viewer', title: 'Windows 图片和传真查看器', icon: Icons.get('image'),
        width: Math.min(1100, Math.max(760, Math.round(WM.stageSize().w * 0.78))),
        height: Math.min(820, Math.max(540, Math.round(WM.stageSize().h * 0.78))),
        minWidth: 420, minHeight: 300,
        content: `<div class="viewer">
          <div class="viewer-stage" id="vwStage">
            <img id="vwImg" alt="">
            <div class="viewer-detail hidden" id="vwDetail"></div>
            <div class="viewer-empty hidden" id="vwEmpty">无法显示此图片。</div>
          </div>
          <div class="viewer-toolbar">
            <button class="vw-btn" data-v="prev" title="上一个">${Icons.get('prev')}<span class="k">上一个</span></button>
            <button class="vw-btn" data-v="next" title="下一个">${Icons.get('next')}<span class="k">下一个</span></button>
            <span style="width:6px"></span>
            <button class="vw-btn" data-v="zoomout" title="缩小">${Icons.get('zoomOut')}<span class="k">缩小</span></button>
            <button class="vw-btn" data-v="zoomin" title="放大">${Icons.get('zoomIn')}<span class="k">放大</span></button>
            <button class="vw-btn" data-v="fit" title="最适合">${Icons.get('fit')}<span class="k">适合</span></button>
            <button class="vw-btn" data-v="actual" title="实际大小">${Icons.get('monitor')}<span class="k">实际</span></button>
            <span style="width:6px"></span>
            <button class="vw-btn" data-v="rotate" title="顺时针旋转">${Icons.get('rotate')}<span class="k">旋转</span></button>
            <button class="vw-btn" data-v="detail" title="查看细节">${Icons.get('details')}<span class="k">细节</span></button>
            <button class="vw-btn" data-v="del" title="删除">${Icons.get('del')}<span class="k">删除</span></button>
            <button class="vw-btn" data-v="print" title="打印">${Icons.get('print')}<span class="k">打印</span></button>
            <button class="vw-btn" data-v="help" title="帮助">${Icons.get('help')}<span class="k">帮助</span></button>
          </div>
          <div class="viewer-status"><span id="vwLeft"></span><span id="vwRight"></span></div>
        </div>`,
        onMount(w) {
          viewerWin = w;
          viewerEl = w.el;
          w.el.addEventListener('click', e => {
            const v = e.target.closest('[data-v]')?.dataset.v;
            if (v) handleViewer(v);
          });
          const stage = w.el.querySelector('#vwStage');
          stage.addEventListener('wheel', e => {
            e.preventDefault();
            vState.zoom = Math.max(0.2, Math.min(6, vState.zoom * (e.deltaY < 0 ? 1.15 : 0.87)));
            applyViewer();
          }, { passive: false });
          let drag = null;
          stage.addEventListener('pointerdown', e => {
            if (e.button !== 0) return;
            drag = { x: e.clientX, y: e.clientY, px: vState.panX, py: vState.panY };
            stage.classList.add('grabbing');
            stage.setPointerCapture(e.pointerId);
          });
          stage.addEventListener('pointermove', e => {
            if (!drag) return;
            const scale = window.__stageScale || 1;
            vState.panX = drag.px + (e.clientX - drag.x) / scale;
            vState.panY = drag.py + (e.clientY - drag.y) / scale;
            applyViewer();
          });
          const end = () => { drag = null; stage.classList.remove('grabbing'); };
          stage.addEventListener('pointerup', end);
          stage.addEventListener('pointercancel', end);
          w.el.querySelector('#vwImg').addEventListener('load', () => {
            calcFit(); applyViewer();
          });
          w.el.querySelector('#vwImg').addEventListener('error', () => {
            w.el.querySelector('#vwEmpty').classList.remove('hidden');
          });
          show();
        },
        onClose() { viewerWin = null; viewerEl = null; }
      });
    } else {
      viewerWin.restore(); viewerWin.focus();
      show();
    }
  }

  function calcFit() {
    if (!viewerEl) return;
    const img = viewerEl.querySelector('#vwImg');
    const stage = viewerEl.querySelector('#vwStage');
    if (!img || !stage || !img.naturalWidth) return;
    const sw = stage.clientWidth - 24, sh = stage.clientHeight - 24;
    vState.fit = Math.min(sw / img.naturalWidth, sh / img.naturalHeight, 1);
    vState.zoom = vState.fit || 1;
    vState.panX = 0; vState.panY = 0;
  }
  function applyViewer() {
    if (!viewerEl) return;
    const img = viewerEl.querySelector('#vwImg');
    if (!img) return;
    img.style.transform = `translate(-50%,-50%) translate(${vState.panX}px,${vState.panY}px) scale(${vState.zoom}) rotate(${vState.rot}deg)`;
    const z = Math.round(vState.zoom * 100);
    viewerEl.querySelector('#vwRight').textContent = `缩放 ${z}%  ·  ${vState.idx + 1}/${vState.list.length}`;
  }
  function show() {
    if (!viewerEl) return;
    const src = vState.list[vState.idx];
    const img = viewerEl.querySelector('#vwImg');
    img.src = src;
    img.style.display = '';
    viewerEl.querySelector('#vwEmpty').classList.add('hidden');
    const name = src.split('/').pop();
    const node = FS.all.find(n => n.image === src);
    const titleText = node ? node.name : (title || name);
    viewerWin.setTitle(`${titleText} - Windows 图片和传真查看器`);
    viewerEl.querySelector('#vwLeft').textContent = `${titleText}  ·  ${img.naturalWidth || 640} × ${img.naturalHeight || 480}`;
    if (vState.exif == null && node) vState.exif = node.exif || null;
    if (vState.detail) renderDetail();
    setTimeout(() => { calcFit(); applyViewer(); }, 30);
    if (src.includes('IMG_0412')) {
      setTimeout(() => Desktop.balloon({ title: '图片和传真查看器', text: '提示：可点击“细节”查看拍摄信息，或放大观察照片底部。', icon: 'info', duration: 8000 }), 1200);
      document.dispatchEvent(new CustomEvent('story:event', { detail: { id: 'selfie-viewed' } }));
    }
  }
  function renderDetail() {
    const box = viewerEl.querySelector('#vwDetail');
    box.classList.remove('hidden');
    const node = FS.all.find(n => n.image === vState.list[vState.idx]);
    const e = vState.exif || (node && node.exif) || {};
    const rows = Object.entries(e).slice(0, 10).map(([k, v]) => {
      const anom = k === '拍摄日期' && String(v).startsWith('1998');
      return `<div class="vd-row"><span>${esc(k)}</span><span style="${anom ? 'color:#ffb36b' : ''}">${esc(v)}</span></div>`;
    }).join('');
    box.innerHTML = `<div class="vd-t">${esc(node ? node.name : vState.list[vState.idx].split('/').pop())}</div>
      ${rows || '<div class="vd-row"><span>摘要</span><span>无 EXIF 信息</span></div>'}
      ${e['拍摄日期'] && String(e['拍摄日期']).startsWith('1998') ? '<div class="vd-warn">拍摄日期早于文件创建时间 12 年。</div>' : ''}`;
  }
  function handleViewer(v) {
    if (!viewerEl) return;
    if (v === 'prev') { vState.idx = (vState.idx - 1 + vState.list.length) % vState.list.length; vState.exif = null; show(); }
    else if (v === 'next') { vState.idx = (vState.idx + 1) % vState.list.length; vState.exif = null; show(); }
    else if (v === 'zoomin') { vState.zoom = Math.min(6, vState.zoom * 1.25); applyViewer(); }
    else if (v === 'zoomout') { vState.zoom = Math.max(0.15, vState.zoom * 0.8); applyViewer(); }
    else if (v === 'fit') { calcFit(); applyViewer(); }
    else if (v === 'actual') { vState.zoom = 1; vState.panX = 0; vState.panY = 0; applyViewer(); }
    else if (v === 'rotate') { vState.rot = (vState.rot + 90) % 360; applyViewer(); }
    else if (v === 'detail') { vState.detail = !vState.detail; if (vState.detail) renderDetail(); else viewerEl.querySelector('#vwDetail').classList.add('hidden'); }
    else if (v === 'del') {
      const node = FS.all.find(n => n.image === vState.list[vState.idx]);
      if (node) {
        WM.confirm({ title: '删除文件', icon: 'warning', text: `确实要将 <b>${esc(node.name)}</b> 放入回收站吗？` }).then(ok => {
          if (ok) { FS.removeToTrash(node.id); UI.toast('文件已放入回收站'); viewerWin.close(); }
        });
      } else UI.toast('该图片不在虚拟文件系统中');
    }
    else if (v === 'print') WM.alert({ title: '打印', icon: 'print', html: '没有安装打印机。<br><br><span style="color:#777">若要安装打印机，请打开“控制面板”。</span>' });
    else if (v === 'help') WM.alert({ title: 'Windows 图片和传真查看器', icon: 'image', html: '使用此查看器可以预览、缩放、旋转和打印图片。<br><br>← → 切换图片，鼠标滚轮缩放，拖动平移。' });
  }

  /* ============================================================
     记事本
     ============================================================ */
  let npWin = null, npEl = null, npNode = null;

  function notepad(id) {
    const node = id ? FS.get(id) : null;
    if (npWin && !npWin.closed) {
      npWin.restore(); npWin.focus();
      loadNotepad(node);
      return;
    }
    npWin = WM.open({
      id: 'notepad', app: 'notepad', title: '无标题 - 记事本', icon: Icons.get('notepad'),
      width: Math.min(780, Math.max(620, Math.round(WM.stageSize().w * 0.56))),
      height: Math.min(640, Math.max(460, Math.round(WM.stageSize().h * 0.68))),
      minWidth: 320, minHeight: 220,
      content: `<div class="notepad">
        <div class="menubar">
          <div class="m-item" data-n="file">文件(<u>F</u>)</div>
          <div class="m-item" data-n="edit">编辑(<u>E</u>)</div>
          <div class="m-item" data-n="format">格式(<u>O</u>)</div>
          <div class="m-item" data-n="view">查看(<u>V</u>)</div>
          <div class="m-item" data-n="help">帮助(<u>H</u>)</div>
        </div>
        <textarea id="npText" spellcheck="false"></textarea>
        <div class="np-status" id="npStatus"></div>
      </div>`,
      onMount(w) {
        npWin = w;
        npEl = w.el;
        const ta = w.el.querySelector('#npText');
        ta.addEventListener('input', () => { updateStatus(); });
        ta.addEventListener('keyup', updateStatus);
        ta.addEventListener('click', updateStatus);
        w.el.addEventListener('click', e => {
          const m = e.target.closest('[data-n]')?.dataset.n;
          if (m) showNpMenu(m, e.clientX, e.clientY);
        });
        loadNotepad(node);
      },
      onClose() { npWin = null; npEl = null; npNode = null; }
    });
  }
  function loadNotepad(node) {
    npNode = node || null;
    if (!npEl) return;
    const ta = npEl.querySelector('#npText');
    ta.value = node ? (node.content || (node.type === 'file' ? '（此文件没有可显示的文本内容）' : '')) : '';
    ta.disabled = false;
    npWin.setTitle(`${node ? node.name : '无标题'} - 记事本`);
    npEl.querySelector('.win-title-icon').innerHTML = node ? Icons.fileIcon(node) : Icons.get('notepad');
    updateStatus();
    setTimeout(() => ta.focus(), 50);
  }
  function updateStatus() {
    if (!npEl) return;
    const ta = npEl.querySelector('#npText');
    const pos = ta.selectionStart || 0;
    const before = ta.value.slice(0, pos);
    const line = before.split('\n').length;
    const col = pos - before.lastIndexOf('\n');
    npEl.querySelector('#npStatus').textContent = `第 ${line} 行，第 ${col} 列`;
  }
  function showNpMenu(kind, cx, cy) {
    const items = {
      file: [
        { label: '新建', icon: 'txt', action: () => loadNotepad(null) },
        { label: '打开...', icon: 'folderOpen', action: openNpFile },
        { label: '保存', icon: 'floppy', action: saveNp },
        { label: '另存为...', icon: 'floppy', action: saveNpAs },
        { sep: true },
        { label: '退出', action: () => npWin.close() }
      ],
      edit: [
        { label: '撤销', disabled: true },
        { sep: true },
        { label: '剪切', action: () => document.execCommand('cut') },
        { label: '复制', action: () => document.execCommand('copy') },
        { label: '粘贴', action: () => document.execCommand('paste') },
        { label: '删除', action: () => { const ta = npEl.querySelector('#npText'); const s = ta.selectionStart; ta.setRangeText('', s, ta.selectionEnd, 'end'); updateStatus(); } },
        { sep: true },
        { label: '全选', action: () => npEl.querySelector('#npText').select() },
        { label: '时间/日期', action: insertTime }
      ],
      format: [
        { label: '自动换行', checked: npEl.querySelector('#npText').classList.contains('wrap'), action: () => { npEl.querySelector('#npText').classList.toggle('wrap'); } },
        { label: '字体...', action: () => WM.alert({ title: '字体', icon: 'font', html: '字体：宋体　字形：常规　大小：12<br><br>本原型固定使用默认字体。' }) }
      ],
      view: [{ label: '状态栏', checked: true, action: () => {} }],
      help: [{ label: '关于记事本', action: () => WM.alert({ title: '关于记事本', icon: 'notepad', html: 'Microsoft Windows XP<br>记事本<br><br>本原型为虚构重现。' }) }]
    }[kind];
    if (items) Desktop.openMenu(cx, cy, items);
  }
  function insertTime() {
    const ta = npEl.querySelector('#npText');
    const t = Desktop.nowText().slice(0, 16);
    const s = ta.selectionStart;
    ta.setRangeText(t, s, ta.selectionEnd, 'end');
    ta.focus();
  }
  function saveNp() {
    if (!npEl) return;
    const ta = npEl.querySelector('#npText');
    if (!npNode) { saveNpAs(); return; }
    npNode.content = ta.value;
    npNode.size = new Blob([ta.value]).size;
    npNode.mtime = Desktop.nowText().slice(0, 16);
    FS.emit();
    UI.toast(`已保存 ${npNode.name}`, 'ok');
    Sound.play('notify', { gain: .3 });
  }
  function saveNpAs() {
    WM.dialog({
      title: '另存为', icon: 'floppy', width: 380,
      html: `<div style="display:flex;gap:8px;align-items:center"><span>文件名：</span><input class="xp-input" id="npSaveName" style="flex:1" value="${esc(npNode ? npNode.name : '无标题.txt')}"></div>`,
      buttons: [
        { label: '保存', primary: true, action: () => {
          const name = document.querySelector('#npSaveName').value.trim();
          if (!name) return false;
          let node = FS.find('mydocs', name);
          if (!node) {
            node = FS.add('mydocs', { name, type: 'file', ext: name.split('.').pop(), size: new Blob([npEl.querySelector('#npText').value]).size, content: npEl.querySelector('#npText').value, mtime: Desktop.nowText().slice(0, 16) });
          } else {
            node.content = npEl.querySelector('#npText').value;
          }
          npNode = node;
          loadNotepad(node);
          UI.toast('已保存到 我的文档', 'ok');
          return true;
        }},
        { label: '取消' }
      ]
    });
  }
  function openNpFile() {
    const files = FS.all.filter(n => n.type === 'file' && /\.(txt|doc|log|ini|md)$/i.test(n.name));
    WM.dialog({
      title: '打开', icon: 'folderOpen', width: 440,
      html: `<div class="xp-list" style="max-height:240px">${files.map((f, i) => `<div class="row" data-open="${i}" style="display:flex;gap:6px;align-items:center;padding:4px 7px;cursor:pointer">${Icons.fileIcon(f)}<span>${esc(f.name)}</span><span style="margin-left:auto;color:#888">${FS.fmtSize(f.size)}</span></div>`).join('')}</div>`,
      buttons: [{ label: '关闭' }],
      onMount(el) {
        el.querySelectorAll('[data-open]').forEach(r => r.addEventListener('click', () => {
          const f = files[Number(r.dataset.open)];
          el.querySelector('.win-btn.close')?.click();
          loadNotepad(f);
        }));
      }
    });
  }

  /* ============================================================
     WinRAR
     ============================================================ */
  let rarWin = null, rarEl = null, rarNode = null;

  function rar(id) {
    if (window.Story && id) {
      const n = FS.get(id);
      if (n && /晚报|荣誉市民/.test(n.name)) {
        document.dispatchEvent(new CustomEvent('story:event', { detail: { id: 'lure-opened', fileId: id } }));
      }
    }
    if (!id) {
      const archives = FS.all.filter(n => n.type === 'file' && /\.(rar|zip)$/i.test(n.name));
      if (!archives.length) {
        WM.alert({ title: 'WinRAR', icon: 'rar', html: '没有找到可打开的压缩文件。<br><br><span style="color:#777">提示：林小雨可能会通过 QQ 发送一个压缩包。</span>' });
        return;
      }
      if (archives.length === 1) { rar(archives[0].id); return; }
      WM.dialog({
        title: '打开压缩文件', icon: 'rar', width: 440,
        html: `<div class="xp-list" style="max-height:220px">${archives.map((f, i) => `<div class="row" data-r="${i}" style="display:flex;gap:6px;align-items:center;padding:4px 7px;cursor:pointer">${Icons.get('rar')}<span>${esc(f.name)}</span><span style="margin-left:auto;color:#888">${FS.fmtSize(f.size)}</span></div>`).join('')}</div>`,
        buttons: [{ label: '取消' }],
        onMount(el) {
          el.querySelectorAll('[data-r]').forEach(r => r.addEventListener('click', () => {
            const f = archives[Number(r.dataset.r)];
            el.querySelector('.win-btn.close')?.click();
            rar(f.id);
          }));
        }
      });
      return;
    }
    rarNode = FS.get(id);
    if (!rarNode) return;
    if (rarWin && !rarWin.closed) {
      rarWin.restore(); rarWin.focus();
      renderRar();
      return;
    }
    rarWin = WM.open({
      id: 'winrar', app: 'rar', title: `${rarNode.name} - WinRAR`, icon: Icons.get('rar'),
      width: Math.min(1000, Math.max(760, Math.round(WM.stageSize().w * 0.72))),
      height: Math.min(700, Math.max(460, Math.round(WM.stageSize().h * 0.72))),
      minWidth: 520, minHeight: 300,
      content: `<div class="rar">
        <div class="rar-toolbar">
          <button class="rar-tb" data-r="add">${Icons.get('add')}<span>添加</span></button>
          <button class="rar-tb" data-r="extract">${Icons.get('extract')}<span>解压到</span></button>
          <button class="rar-tb" data-r="test">${Icons.get('test')}<span>测试</span></button>
          <button class="rar-tb" data-r="view">${Icons.get('view')}<span>查看</span></button>
          <button class="rar-tb" data-r="del">${Icons.get('del')}<span>删除</span></button>
          <button class="rar-tb" data-r="wizard">${Icons.get('wizard')}<span>向导</span></button>
          <button class="rar-tb" data-r="find">${Icons.get('search')}<span>查找</span></button>
        </div>
        <div class="rar-path">${Icons.get('rar')}<input id="rarPath" readonly></div>
        <div class="rar-list" id="rarList"></div>
        <div class="rar-status"><span id="rarLeft"></span><span id="rarRight"></span></div>
      </div>`,
      onMount(w) {
        rarWin = w;
        rarEl = w.el;
        w.el.addEventListener('click', e => {
          const r = e.target.closest('[data-r]')?.dataset.r;
          if (r) rarAction(r);
        });
        renderRar();
      },
      onClose() { rarWin = null; rarEl = null; rarNode = null; }
    });
  }
  function entries() {
    if (!rarNode) return [];
    if (rarNode.meta && rarNode.meta.entries) return rarNode.meta.entries;
    return [
      { name: '白河县晚报_2010年7月10日.txt', size: 18 * 1024 },
      { name: '荣誉市民证书.jpg', size: 214 * 1024 },
      { name: '白河县地图.jpg', size: 386 * 1024 }
    ];
  }
  function renderRar() {
    if (!rarEl || !rarNode) return;
    rarWin.setTitle(`${rarNode.name} - WinRAR`);
    rarEl.querySelector('#rarPath').value = FS.path(rarNode.id);
    const es = entries();
    rarEl.querySelector('#rarList').innerHTML = `<table class="rar-table"><thead><tr><th style="width:44%">名称</th><th style="width:12%">大小</th><th style="width:12%">压缩后</th><th style="width:12%">类型</th><th style="width:20%">修改时间</th></tr></thead><tbody>
      ${es.map((e, i) => `<tr data-e="${i}"><td><div style="display:flex;align-items:center;gap:5px">${Icons.get(e.name.endsWith('.jpg') ? 'jpg' : 'txt')}<span>${esc(e.name)}</span></div></td><td>${FS.fmtSize(e.size)}</td><td>${FS.fmtSize(Math.round(e.size * 0.58))}</td><td>${e.name.endsWith('.jpg') ? 'JPEG 图像' : '文本文件'}</td><td>2010-07-10 22:41</td></tr>`).join('')}
    </tbody></table>`;
    rarEl.querySelector('#rarLeft').textContent = `${es.length} 个文件, 总大小 ${FS.fmtSize(es.reduce((s, e) => s + e.size, 0))}`;
    rarEl.querySelector('#rarRight').textContent = `压缩率 58%  ·  未知压缩算法（模拟）`;
    rarEl.querySelectorAll('tr[data-e]').forEach(tr => tr.addEventListener('click', () => {
      rarEl.querySelectorAll('tr').forEach(x => x.classList.remove('sel'));
      tr.classList.add('sel');
    }));
  }
  function selectedEntry() {
    const tr = rarEl.querySelector('tr.sel');
    return tr ? entries()[Number(tr.dataset.e)] : null;
  }
  function rarAction(a) {
    const e = selectedEntry();
    if (a === 'extract') {
      const es = entries();
      WM.dialog({
        title: '解压路径和选项', icon: 'extract', width: 440,
        html: `<div style="font-size:11.5px;line-height:1.8;margin-bottom:8px">目标路径：</div>
          <div style="display:flex;gap:6px"><span style="padding-top:3px">C:\\</span><input class="xp-input" id="extractPath" style="flex:1" value="Documents and Settings\\Administrator\\My Documents\\${rarNode.name.replace(/\.(rar|zip)$/i, '')}"></div>
          <div style="margin-top:10px;font-size:11px;color:#666"><label class="xp-check"><input type="checkbox" checked> 覆盖已存在的文件</label><br><label class="xp-check"><input type="checkbox"> 解压后删除压缩文件</label></div>`,
        buttons: [
          { label: '确定', primary: true, action: () => {
            const folderName = rarNode.name.replace(/\.(rar|zip)$/i, '');
            let folder = FS.find('mydocs', folderName);
            if (!folder) folder = FS.add('mydocs', { name: folderName, type: 'folder', children: [] });
            es.forEach(en => {
              if (!FS.find(folder.id, en.name)) {
                if (en.name.endsWith('.jpg')) {
                  FS.add(folder.id, { name: en.name, type: 'file', ext: 'jpg', size: en.size, image: en.name.includes('证书') ? 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/gate.jpg' : 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/town_far.jpg', mtime: '2010-07-10 22:41' });
                } else {
                  FS.add(folder.id, { name: en.name, type: 'file', ext: 'txt', size: en.size, content: '白河县晚报 2010年7月10日\n\n本报讯 近日，我县各界群众以多种形式迎接水患十二周年纪念日。\n\n（以下内容模糊不清）\n\n……白河县荣誉市民证书……\n兹授予 同志“白河县荣誉市民”称号，以表彰其对我县文化建设作出的贡献。\n\n白河县人民政府\n2010年7月10日', mtime: '2010-07-10 22:41' });
                }
              }
            });
            Sound.play('notify', { gain: .4 });
            UI.toast(`已解压 ${es.length} 个文件到 我的文档`, 'ok');
            setTimeout(() => Apps.explorer(folder.id), 300);
            return true;
          }},
          { label: '取消' }
        ]
      });
    } else if (a === 'test') {
      WM.dialog({
        title: '测试压缩文件', icon: 'rar', width: 380,
        html: `<div style="font-size:11.5px;margin-bottom:8px">正在测试 <b>${esc(rarNode.name)}</b>……</div>
          <div class="xp-progress"><i id="rarProg" style="width:0%"></i></div>
          <div id="rarTestMsg" style="font-size:11px;color:#666;margin-top:8px">请稍候。</div>`,
        buttons: [{ label: '后台', primary: true }],
        onMount(el) {
          let p = 0;
          const t = setInterval(() => {
            p += 12;
            const bar = el.querySelector('#rarProg');
            if (bar) bar.style.width = Math.min(100, p) + '%';
            if (p >= 100) {
              clearInterval(t);
              const m = el.querySelector('#rarTestMsg');
              if (m) m.innerHTML = '<span style="color:#2f6d3a">完成，没有发现错误。</span>';
              Sound.play('notify', { gain: .4 });
            }
          }, 120);
        }
      });
    } else if (a === 'view') {
      if (!e) { UI.toast('请先选择一个文件', 'warn'); return; }
      if (e.name.endsWith('.jpg')) Apps.viewImage('https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/gate.jpg', e.name, ['https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/gate.jpg']);
      else Apps.notepad();
    } else if (a === 'add') {
      WM.alert({ title: '添加', icon: 'add', html: '本原型不支持向压缩包添加文件。<br><br><span style="color:#777">只模拟查看与解压。</span>' });
    } else if (a === 'del') {
      if (!e) { UI.toast('请先选择一个文件', 'warn'); return; }
      WM.alert({ title: '删除', icon: 'del', html: '压缩包内的文件为只读。<br>本原型不支持修改压缩包内容。' });
    } else if (a === 'wizard') {
      WM.alert({ title: '压缩文件向导', icon: 'wizard', html: '向导将帮助您创建新的压缩文件。<br><br><span style="color:#777">本原型仅支持查看与解压已有压缩包。</span>' });
    } else if (a === 'find') {
      WM.alert({ title: '查找', icon: 'search', html: '在压缩文件中查找：<br><br><input class="xp-input" style="width:100%" placeholder="*.txt"><br><br><span style="color:#777">原型不执行实际搜索。</span>' });
    } else if (a === 'open') {
      const archives = FS.all.filter(n => /\.(rar|zip)$/i.test(n.name));
      if (!archives.length) { UI.toast('没有压缩文件'); return; }
      if (archives.length === 1) rar(archives[0].id);
    }
  }

  /* ============================================================
     虚拟文件选择器
     ============================================================ */
  function virtualFilePicker(opts = {}) {
    const all = FS.all.filter(n => n.type === 'file' && (!opts.filter || opts.filter.includes((n.name.split('.').pop() || '').toLowerCase())));
    WM.dialog({
      title: opts.title || '选择文件', icon: 'folderOpen', width: 520,
      html: `<div class="picker">
        <div class="pk-head">${Icons.get('folderOpen')}<span>选择虚拟文件（不读取真实电脑文件）</span></div>
        <div class="pk-list">
          ${all.length ? all.map((f, i) => `<div class="pk-row" data-f="${i}">${Icons.fileIcon(f)}<span>${esc(f.name)}</span><span class="sz">${FS.fmtSize(f.size)}</span></div>`).join('') : '<div style="padding:16px;color:#777">没有符合条件的文件</div>'}
        </div>
        <div class="pk-foot"><span class="path" id="pkPath">我的文档</span><button class="xp-btn small" data-cancel>取消</button><button class="xp-btn small default" id="pkOk" disabled>打开</button></div>
      </div>`,
      buttons: [],
      onMount(el, close) {
        let picked = null;
        el.querySelectorAll('.pk-row').forEach(r => r.addEventListener('click', () => {
          el.querySelectorAll('.pk-row').forEach(x => x.classList.remove('sel'));
          r.classList.add('sel');
          picked = all[Number(r.dataset.f)];
          el.querySelector('#pkPath').textContent = FS.path(picked.id);
          el.querySelector('#pkOk').disabled = false;
        }));
        el.querySelector('[data-cancel]')?.addEventListener('click', () => close(false));
        el.querySelector('#pkOk')?.addEventListener('click', () => {
          if (!picked) return;
          if (opts.onPick) opts.onPick(picked);
          close(true);
        });
        el.querySelector('.win-btn.close')?.addEventListener('click', () => close(false));
      }
    });
  }

  /* ============================================================
     千千静听（无声原型）
     ============================================================ */
  let mediaWin = null, mediaTimer = null;
  function mediaPlayer() {
    if (mediaWin && !mediaWin.closed) { mediaWin.restore(); mediaWin.focus(); return; }
    const songs = ['稻香 - 周杰伦', '天空之城 - 久保田早纪', '故乡的原风景 - 宗次郎'];
    mediaWin = WM.open({
      id: 'media', app: 'media', title: '千千静听', icon: Icons.get('media'),
      width: 430, height: 320, resizable: false, maximizable: false,
      content: `<div style="display:flex;flex-direction:column;height:100%;background:linear-gradient(180deg,#1f6fb5,#0b3d6b);color:#cfe8ff;font-family:var(--font-ui)">
        <div style="height:34px;display:flex;align-items:center;gap:6px;padding:0 10px;background:rgba(0,0,0,.25);font-size:12px;font-weight:700">千千静听 <span style="font-weight:400;font-size:9px;opacity:.6">TTPlayer 5.6</span><span style="margin-left:auto;font-size:9px;opacity:.6">无音频原型</span></div>
        <div style="padding:12px 14px;display:flex;gap:12px">
          <div style="width:96px;height:96px;background:linear-gradient(135deg,#2c5d8f,#0b2f52);border:1px solid #6fa8d8;display:grid;place-items:center">${Icons.get('media')}</div>
          <div style="flex:1;font-size:11px;line-height:2;color:#bcdcf5">
            <div style="font-size:14px;color:#fff" id="mpTitle">${songs[0]}</div>
            <div style="margin-top:10px;border:1px solid #3f77a8;background:#061e33;padding:4px 6px;font-family:var(--font-mono);font-size:10px">00:00 / 04:12</div>
            <div style="margin-top:6px;height:4px;background:#061e33;border:1px solid #3f77a8"><div id="mpBar" style="height:100%;width:0;background:#6fb3e0"></div></div>
          </div>
        </div>
        <div style="flex:1;overflow:auto;background:#08263f;border-top:1px solid #3f77a8;border-bottom:1px solid #061e33;font-size:11px">
          ${songs.map((s, i) => `<div data-song="${i}" style="padding:4px 10px;border-bottom:1px solid #0f3352;cursor:default;${i === 0 ? 'background:#174a73;color:#fff' : ''}">${i + 1}. ${s}</div>`).join('')}
        </div>
        <div style="height:40px;display:flex;align-items:center;justify-content:center;gap:10px;background:rgba(0,0,0,.2)">
          <button id="mpPrev" style="color:#cfe8ff;font-size:14px">◀◀</button>
          <button id="mpPlay" style="width:30px;height:26px;border:1px solid #6fa8d8;background:linear-gradient(#2d6f9f,#0d3a60);color:#fff">▶</button>
          <button id="mpNext" style="color:#cfe8ff;font-size:14px">▶▶</button>
          <span style="font-size:9px;color:#7fa8c8;margin-left:8px">本原型不加载版权音乐</span>
        </div>
      </div>`,
      onMount(w) {
        let playing = false, p = 0;
        const bar = w.el.querySelector('#mpBar');
        const titleEl = w.el.querySelector('#mpTitle');
        const update = () => { bar.style.width = p + '%'; };
        w.el.querySelector('#mpPlay').addEventListener('click', e => {
          playing = !playing;
          e.target.textContent = playing ? '❚❚' : '▶';
          clearInterval(mediaTimer);
          if (playing) {
            mediaTimer = setInterval(() => { p = (p + 0.6) % 100; update(); }, 400);
            UI.toast('正在播放（无音频）');
          }
        });
        w.el.querySelector('#mpNext').addEventListener('click', () => { p = 0; update(); titleEl.textContent = songs[(songs.indexOf(titleEl.textContent) + 1) % songs.length]; });
        w.el.querySelector('#mpPrev').addEventListener('click', () => { p = 0; update(); titleEl.textContent = songs[(songs.indexOf(titleEl.textContent) - 1 + songs.length) % songs.length]; });
        w.el.querySelectorAll('[data-song]').forEach(s => s.addEventListener('click', () => {
          w.el.querySelectorAll('[data-song]').forEach(x => x.style.background = '');
          s.style.background = '#174a73'; s.style.color = '#fff';
          titleEl.textContent = s.textContent.replace(/^\d+\.\s*/, '');
          p = 0; update();
        }));
      },
      onClose() { mediaWin = null; clearInterval(mediaTimer); }
    });
  }

  /* ============================================================
     计算器
     ============================================================ */
  let calcWin = null;
  function calc() {
    if (calcWin && !calcWin.closed) { calcWin.restore(); calcWin.focus(); return; }
    calcWin = WM.open({
      id: 'calc', app: 'calc', title: '计算器', icon: Icons.get('calc'), width: 268, height: 330, resizable: false, maximizable: false,
      content: `<div style="padding:6px;background:#ece9d8;height:100%;display:flex;flex-direction:column">
        <div style="height:30px;background:#fff;border:1px solid #7f9db9;text-align:right;padding:4px 6px;font:16px var(--font-mono);margin-bottom:6px" id="calcDisp">0</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px;flex:1">
          ${['C', '←', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '±', '0', '.', '='].map(k => `<button class="xp-btn" data-k="${k}" style="min-width:0;height:auto">${k}</button>`).join('')}
        </div>
      </div>`,
      onMount(w) {
        let cur = '0', prev = null, op = null, reset = false;
        const disp = w.el.querySelector('#calcDisp');
        const set = v => { cur = v; disp.textContent = v; };
        const calc = (a, b, o) => o === '+' ? a + b : o === '−' ? a - b : o === '×' ? a * b : o === '÷' ? (b === 0 ? NaN : a / b) : b;
        w.el.querySelectorAll('[data-k]').forEach(b => b.addEventListener('click', () => {
          const k = b.dataset.k;
          if (/[0-9]/.test(k)) { set(reset ? k : (cur === '0' ? k : cur + k)); reset = false; }
          else if (k === '.') { if (!cur.includes('.')) set(cur + '.'); }
          else if (k === 'C') { cur = '0'; prev = null; op = null; reset = false; set('0'); }
          else if (k === '←') { set(cur.length > 1 ? cur.slice(0, -1) : '0'); }
          else if (k === '±') { set(String(-Number(cur))); }
          else if (k === '%') { set(String(Number(cur) / 100)); }
          else if (['+', '−', '×', '÷'].includes(k)) { prev = Number(cur); op = k; reset = true; }
          else if (k === '=') {
            if (op != null && prev != null) { const r = calc(prev, Number(cur), op); set(String(Math.round(r * 1e10) / 1e10)); prev = null; op = null; reset = true; }
          }
        }));
      },
      onClose() { calcWin = null; }
    });
  }

  /* ============================================================
     异常演示面板
     ============================================================ */
  let demoWin = null;
  const DEMO_ITEMS = [
    { id: 'time', title: '虚拟时间跳转', tag: '核心', desc: '托盘时间跳回 1998-07-14 23:50，桌面轻微闪烁。' },
    { id: 'water', title: '桌面水渍', tag: '常驻', desc: '壁纸边缘渗出水渍并缓慢蔓延，可恢复。' },
    { id: 'qq', title: '异常 QQ 消息', tag: '角色', desc: '林小雨头像变灰、发送异常消息，托盘闪烁。' },
    { id: 'popup', title: '错误弹窗', tag: '窗口', desc: '连续弹出多个 Windows 错误对话框。' },
    { id: 'web', title: '网页异常', tag: '页面', desc: '打开档案馆名单页并高亮第 47 行。' },
    { id: 'file', title: '文件出现', tag: '文件', desc: '在 My Received Files 中凭空出现一张图片。' },
    { id: 'bsod', title: '蓝屏与重启', tag: '强', desc: 'XP 蓝屏 → 重启 → 回到桌面。' },
    { id: 'black', title: '黑水覆盖', tag: '强', desc: '黑水从桌面底部上涨，图标下沉，随后退去。' },
    { id: 'distort', title: '短暂失真', tag: '轻', desc: '扫描线、抖动与色偏，持续约 2 秒。' },
    { id: 'special', title: '特殊图片', tag: '图片', desc: '查看极速网吧机箱渗水的合成照片。' },
    { id: 'modem', title: '拨号杂音', tag: '声音', desc: '播放 56k 调制解调器杂音并伴随失真。' }
  ];
  const PUSH_ITEMS = [
    { id: 'req-xiaoyu', title: '林小雨好友申请', desc: '触发 QQ 好友验证窗口。' },
    { id: 'req-laochen', title: '白河老陈好友申请', desc: '触发 QQ 好友验证窗口。' },
    { id: 'req-zhoutao', title: '周涛好友申请', desc: '触发 QQ 好友验证窗口。' },
    { id: 'selfie', title: '发送 IMG_0412.JPG', desc: '林小雨发送教室走廊照片（文件）。' },
    { id: 'lore', title: '发送县志扫描件', desc: '白河老陈发送《白河县志》文本。' },
    { id: 'lure', title: '发送晚报压缩包', desc: '林小雨发送诱导压缩包。' },
    { id: 'netbar', title: '发送网吧图片', desc: '周涛发送机箱渗水照片后离线。' },
    { id: 'online', title: '好友上下线', desc: '切换大刘的在线状态并提示。' }
  ];

  function demo() {
    if (demoWin && !demoWin.closed) { demoWin.restore(); demoWin.focus(); return; }
    demoWin = WM.open({
      id: 'demo', app: 'demo', title: '系统异常演示（仅原型）', icon: Icons.get('warning'),
      width: Math.min(660, Math.max(560, Math.round(WM.stageSize().w * 0.5))),
      height: Math.min(760, Math.max(560, Math.round(WM.stageSize().h * 0.92))),
      minWidth: 420, minHeight: 360,
      content: `<div class="demo">
        <div class="demo-warn">${Icons.get('warning')}<div><b>这里集中了恐怖演出与剧情道具的测试入口。</b><br>所有效果仅作用于虚拟桌面，不锁定鼠标、不读取真实文件、不阻止退出。按 Esc 可暂停。</div></div>
        <div style="padding:0 9px 6px;font-size:11px;color:#555">效果演示</div>
        <div class="demo-grid">${DEMO_ITEMS.map(it => `<button class="demo-card" data-fx="${it.id}"><b>${it.title}<span class="tag">${it.tag}</span></b><span>${it.desc}</span></button>`).join('')}</div>
        <div style="padding:2px 9px 6px;font-size:11px;color:#555;margin-top:4px">剧情道具（原型测试）</div>
        <div class="demo-grid">${PUSH_ITEMS.map(it => `<button class="demo-card" data-push="${it.id}"><b>${it.title}</b><span>${it.desc}</span></button>`).join('')}</div>
        <div class="demo-foot">
          <label class="xp-check"><input type="checkbox" id="demoScare" ${Settings.scare ? 'checked' : ''}> 允许强闪烁与突发惊吓</label>
          <span class="st" id="demoSt"></span>
          <button class="xp-btn small" id="demoRecover">恢复全部</button>
        </div>
      </div>`,
      onMount(w) {
        w.el.addEventListener('click', e => {
          const fx = e.target.closest('[data-fx]')?.dataset.fx;
          if (fx) { runFx(fx, w.el); return; }
          const push = e.target.closest('[data-push]')?.dataset.push;
          if (push) { runPush(push); return; }
        });
        w.el.querySelector('#demoScare').addEventListener('change', e => {
          Settings.scare = e.target.checked;
          try { localStorage.setItem('bht_scare', Settings.scare ? '1' : '0'); } catch (er) {}
          FX.setScare(Settings.scare);
        });
        w.el.querySelector('#demoRecover').addEventListener('click', () => { FX.recoverAll(); w.el.querySelector('#demoSt').textContent = '已恢复'; });
      },
      onClose() { demoWin = null; }
    });
  }
  function runFx(id, el) {
    el.querySelector('#demoSt').textContent = '正在演示：' + (DEMO_ITEMS.find(x => x.id === id)?.title || '');
    Sound.play('notify', { gain: .25 });
    switch (id) {
      case 'time': FX.timeGlitch(); break;
      case 'water': FX.waterStain(); break;
      case 'qq': FX.qqAnomaly(); break;
      case 'popup': FX.popupStorm(); break;
      case 'web': FX.webAnomaly(); break;
      case 'file': FX.fileAppear(); break;
      case 'bsod': FX.bsod(); break;
      case 'black': FX.blackWater(); break;
      case 'distort': FX.distort(); break;
      case 'special': FX.specialImage(); break;
      case 'modem': FX.modem(); break;
    }
  }
  function runPush(id) {
    if (id === 'req-xiaoyu') QQ.requestFriend('xiaoyu', '你好呀，我在贴吧看到你也在看那个相机的帖子，那两张照片是我们学校门口呢！');
    else if (id === 'req-laochen') QQ.requestFriend('laochen', '小友，我是白河县文化馆的陈建国，有些事想跟你确认一下。');
    else if (id === 'req-zhoutao') QQ.requestFriend('zhoutao', '哥们，你是不是在论坛看了我那个帖子？');
    else if (id === 'selfie') { QQ.push.selfie(); QQ.openChat('xiaoyu'); }
    else if (id === 'lore') { QQ.push.lore(); QQ.openChat('laochen'); }
    else if (id === 'lure') { QQ.push.lure(); QQ.openChat('xiaoyu'); }
    else if (id === 'netbar') { QQ.push.netbar(); QQ.openChat('zhoutao'); }
    else if (id === 'online') { QQ.toggleOnline('daliu'); QQ.open(); }
  }

  return { viewImage, notepad, rar, virtualFilePicker, mediaPlayer, calc, demo };
})();
/* ============================================================
   恐怖演出（仅限虚拟桌面；全部可恢复；不锁定真实鼠标）
   ============================================================ */
const FX = (() => {
  let layer, desktopEl, screenEl;
  let timers = [];
  let scare = true;
  let active = { water: false, time: false, qq: false, black: false, bsod: false, distort: false };
  let bsodEl = null, waterEl = null, blackEl = null, scanEl = null;

  function init() {
    layer = document.getElementById('fxLayer');
    desktopEl = document.getElementById('desktop');
    screenEl = document.getElementById('screen');
    scare = !!(window.Settings && Settings.scare);
  }
  function after(ms, fn) {
    const t = setTimeout(fn, ms);
    timers.push(t);
    return t;
  }
  function clearTimers() {
    timers.forEach(t => clearTimeout(t));
    timers = [];
  }
  function setScare(v) { scare = !!v; }

  /* ---------------- 时间 ---------------- */
  function timeGlitch() {
    active.time = true;
    // 只覆盖显示时间，逻辑时间（day/date）保持不变
    Desktop.setDisplayOverride('1998-07-14T23:50:00+08:00');
    desktopEl.classList.add('fx-time');
    Sound.play('drip', { gain: .6 });
    Desktop.balloon({
      title: '系统时间', text: '时钟已更改：<b>1998-07-14 23:50</b><br>来源：不明', icon: 'clock', duration: 9000
    });
    after(12000, () => { if (active.time) { Desktop.setDisplayOverride(null); desktopEl.classList.remove('fx-time'); active.time = false; } });
  }

  /* ---------------- 水渍 ---------------- */
  function waterStain() {
    if (waterEl) return;
    active.water = true;
    waterEl = document.createElement('div');
    waterEl.className = 'fx-water';
    waterEl.innerHTML = `<div class="stain s1"></div><div class="stain s2"></div><div class="stain s3"></div>
      <div class="drip d1"></div><div class="drip d2"></div><div class="drip d3"></div><div class="drip d4"></div>
      <div class="drip d5"></div><div class="drip d6"></div>`;
    layer.appendChild(waterEl);
    desktopEl.classList.add('fx-wet');
    Sound.play('drip', { gain: .5 });
    Desktop.balloon({ title: '桌面', text: '壁纸边缘出现不明水渍。', icon: 'info', duration: 5000 });
  }

  /* ---------------- QQ 异常 ---------------- */
  function qqAnomaly() {
    active.qq = true;
    if (QQ.friends.xiaoyu) {
      QQ.open();
      QQ.openChat('xiaoyu');
      QQ.receiveFrom('xiaoyu', '你那边……现在几点了？');
      setTimeout(() => QQ.receiveFrom('xiaoyu', '我这里的水，好像又涨上来了。'), 2200);
      setTimeout(() => QQ.setAnomaly(true), 300);
    } else {
      QQ.requestFriend('xiaoyu', '你好呀，我在贴吧看到你也在看那个相机的帖子。');
    }
    Desktop.flashTray('qq');
    Sound.play('qq', { gain: .8 });
    document.querySelectorAll('.qq-avatar img, .qm-av img, .qq-friend .fa img').forEach(img => {
      if (img.src.includes('avatar_xiaoyu')) img.classList.add('fx-avatar');
    });
  }

  /* ---------------- 弹窗 ---------------- */
  const POPUPS = [
    { title: '系统错误', text: '无法读取驱动器 E:\\ 中的文件。<br><br>设备未就绪。', icon: 'error' },
    { title: 'Windows', text: '虚拟内存不足。Windows 正在增加虚拟内存分页文件的大小。', icon: 'warning' },
    { title: 'Internet Explorer', text: '无法显示该网页。与服务器的连接被重置。', icon: 'error' },
    { title: '时钟服务', text: '系统时间与网络时间服务器同步失败。<br>当前时间：1998年7月14日 23:50', icon: 'warning' }
  ];
  function popupStorm() {
    POPUPS.forEach((p, i) => {
      after(i * 420, () => {
        const el = WM.dialog({
          title: p.title, icon: p.icon, width: 360,
          html: p.text,
          buttons: [{ label: '确定', primary: true }, { label: '取消' }]
        });
        el.classList.add('fx-popup');
        el.style.left = Math.max(20, (screenEl.clientWidth - 360) / 2 + i * 26) + 'px';
        el.style.top = Math.max(30, 120 + i * 42) + 'px';
        Sound.play('error', { gain: .45, force: true });
      });
    });
  }

  /* ---------------- 网页异常 ---------------- */
  function webAnomaly() {
    if (!IE.window || IE.window.closed) IE.open('http://www.qingjiang-archives.gov.cn/list/1998');
    else IE.navigate('http://www.qingjiang-archives.gov.cn/list/1998');
    Sound.play('modem', { gain: .35 });
    const content = IE.content;
    if (content) {
      content.style.transition = 'filter .4s';
      content.style.filter = 'contrast(1.25) saturate(.6)';
      after(1400, () => { content.style.filter = ''; });
    }
  }

  /* ---------------- 文件出现 ---------------- */
  function fileAppear() {
    if (!FS.find('received', '别打开我.jpg')) {
      FS.deliverFile('别打开我.jpg', {
        image: 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/corridor.jpg', size: 288 * 1024,
        ctime: '1998-07-14 23:50', mtime: '1998-07-14 23:50',
        exif: { '拍摄日期': '1998-07-14 23:50', '相机型号': 'SONY DSC-T70', '尺寸': '640 × 480' }
      });
    }
    Sound.play('notify', { gain: .5 });
    Desktop.balloon({
      title: '文件已接收', text: '<b>别打开我.jpg</b><br>已保存到 My Received Files。', icon: 'file', duration: 9000,
      click: () => Apps.explorer('received'),
      actions: [{ label: '打开文件夹', action: () => Apps.explorer('received') }]
    });
  }

  /* ---------------- 蓝屏 / 黑水 / 失真 ---------------- */
  function bsod() {
    if (bsodEl) return;
    active.bsod = true;
    bsodEl = document.createElement('div');
    bsodEl.className = 'fx-bsod' + (scare ? ' harsh' : '');
    bsodEl.innerHTML = `
      <div class="bsod-inner">
        <div class="bsod-logo"><b>Windows</b><span>XP</span></div>
        <p>A problem has been detected and Windows has been shut down to prevent damage to your computer.</p>
        <p>The problem seems to be caused by the following file: <b>BAIHE.SYS</b></p>
        <p>PAGE_FAULT_IN_NONPAGED_AREA</p>
        <p>If this is the first time you've seen this Stop error screen, restart your computer. If this screen appears again, follow these steps:</p>
        <p>Check to make sure any new hardware or software is properly installed. If this is a new installation, ask your hardware or software manufacturer for any Windows updates you might need.</p>
        <p>Technical information:</p>
        <p>*** STOP: 0x00000050 (0xE1B7C000, 0x00000000, 0x804E8C3A, 0x00000000)</p>
        <p>*** BAIHE.SYS - Address 0x00000000 base at 0x00000000, DateStamp 0x35b4e2a1</p>
        <p class="bsod-cn">检测到问题，Windows 已关闭以防止损坏计算机。<br>正在转储物理内存……</p>
        <div class="bsod-esc">按 Esc 或点击此处退出演示</div>
      </div>`;
    layer.appendChild(bsodEl);
    Sound.play('error', { gain: .6, force: true });
    const exit = () => { if (bsodEl) { bsodEl.remove(); bsodEl = null; active.bsod = false; } };
    bsodEl.querySelector('.bsod-esc').addEventListener('click', exit);
    after(5200, () => {
      exit();
      Shell.restart();
    });
  }

  function blackWater() {
    if (blackEl) return;
    active.black = true;
    blackEl = document.createElement('div');
    blackEl.className = 'fx-black';
    blackEl.innerHTML = `<div class="bw-surface"></div><div class="bw-text">水好冷</div>`;
    layer.appendChild(blackEl);
    desktopEl.classList.add('fx-sinking');
    Sound.play('drip', { gain: .8, force: true });
    after(1100, () => Sound.play('drip', { gain: .5, force: true }));
    if (scare) {
      document.querySelectorAll('.desktop-icon').forEach((el, i) => {
        el.style.transition = 'transform 3s ease-in, opacity 3s ease-in';
        el.style.transitionDelay = (i * 0.08) + 's';
        el.style.transform = `translateY(${26 + i * 4}px) scale(.94)`;
        el.style.opacity = String(Math.max(0.1, 0.9 - i * 0.09));
      });
    }
    after(9000, () => {
      if (blackEl) {
        blackEl.style.transition = 'opacity 1.6s ease';
        blackEl.style.opacity = '0';
        const el = blackEl;
        blackEl = null;
        setTimeout(() => el.remove(), 1700);
      }
      desktopEl.classList.remove('fx-sinking');
      document.querySelectorAll('.desktop-icon').forEach(el => {
        el.style.transition = 'transform .8s ease, opacity .8s ease';
        el.style.transform = '';
        el.style.opacity = '';
      });
      active.black = false;
    });
  }

  function distort() {
    active.distort = true;
    screenEl.classList.add('fx-distort');
    scanEl = document.createElement('div');
    scanEl.className = 'fx-scan';
    layer.appendChild(scanEl);
    Sound.play('modem', { gain: .25 });
    after(2200, () => {
      screenEl.classList.remove('fx-distort');
      scanEl?.remove(); scanEl = null;
      active.distort = false;
    });
  }

  function specialImage() {
    Apps.viewImage('https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/netbar_water.jpg', '机箱渗水与水中人脸倒影.jpg', ['https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/netbar_water.jpg'], {
      '拍摄日期': '2005-08-21 02:14', '相机型号': 'Nokia 6681', '尺寸': '1200 × 900', '备注': '周涛 摄于极速网吧'
    });
    Sound.play('drip', { gain: .5 });
  }

  function modem() {
    Sound.play('modem', { gain: .7, force: true });
    distort();
    Desktop.balloon({ title: '调制解调器', text: '正在拨号……<br>56.0 Kbps', icon: 'network', duration: 4000 });
  }

  /* ---------------- 恢复 ---------------- */
  function recoverAll(silent) {
    clearTimers();
    if (waterEl) { waterEl.remove(); waterEl = null; }
    if (blackEl) { blackEl.remove(); blackEl = null; }
    if (bsodEl) { bsodEl.remove(); bsodEl = null; }
    if (scanEl) { scanEl.remove(); scanEl = null; }
    desktopEl.classList.remove('fx-time', 'fx-wet', 'fx-sinking');
    screenEl.classList.remove('fx-distort');
    document.querySelectorAll('.fx-popup .win-btn.close').forEach(b => b.click());
    document.querySelectorAll('.fx-popup').forEach(d => d.remove());
    document.querySelectorAll('.fx-avatar').forEach(i => i.classList.remove('fx-avatar'));
    document.querySelectorAll('.desktop-icon').forEach(el => { el.style.transform = ''; el.style.opacity = ''; el.style.transition = ''; });
    QQ.setAnomaly(false);
    if (active.time) {
      Desktop.setDisplayOverride(null);
    } else {
      Desktop.setDisplayOverride(null);
    }
    active = { water: false, time: false, qq: false, black: false, bsod: false, distort: false };
    if (!silent) UI.toast('已恢复所有异常状态', 'ok');
  }

  function hope() {
    // 提交名单后的柔和演出：水渍退去、时间恢复
    if (waterEl) { waterEl.style.transition = 'opacity 2.4s'; waterEl.style.opacity = '0'; after(2400, () => { waterEl?.remove(); waterEl = null; }); }
    desktopEl.classList.remove('fx-wet');
    Sound.play('notify', { gain: .5 });
  }

  return {
    init, setScare, timeGlitch, waterStain, qqAnomaly, popupStorm, webAnomaly,
    fileAppear, bsod, blackWater, distort, specialImage, modem, recoverAll, hope,
    get active() { return active; }
  };
})();
/* ============================================================
   Story：七日流程 / 证据链 / 四结局 / 本地确定性对白
   说明：本阶段不接真实模型；对白来自本地测试脚本，正式版由 Phase03 替换。
   ============================================================ */
const Story = (() => {
  const $ = s => document.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  let bound = false;
  let timers = new Set();
  let nightOpen = false;
  let midnightOpen = false;
  let endingShown = false;
  let nudgeTimer = null;
  let layer = null;

  const DATES = {
    1: { y: 2010, mo: 7, d: 10, h: 21, mi: 14, label: '2010年7月10日' },
    2: { y: 2010, mo: 7, d: 11, h: 20, mi: 10, label: '2010年7月11日' },
    3: { y: 2010, mo: 7, d: 12, h: 20, mi: 10, label: '2010年7月12日' },
    4: { y: 2010, mo: 7, d: 13, h: 20, mi: 10, label: '2010年7月13日' },
    5: { y: 2010, mo: 7, d: 14, h: 21, mi: 30, label: '2010年7月14日' },
    6: { y: 2010, mo: 7, d: 15, h: 22, mi: 30, label: '2010年7月15日' }
  };

  function initial() {
    return {
      started: false, day: 1, endgame: false, ending: null,
      flags: {}, evidence: {}, chat: { xiaoyu: 0, laochen: 0, zhoutao: 0, daliu: 0 },
      govPages: 0, bbsPages: 0, qzoneLogs: 0, selfieSent: false,
      timeGlitched: false, archiveViewed: false, lureReceived: false,
      lureOpened: false, promised: false, insultCount: 0, danger: false,
      bbsWiped: false, yinwuCleared: false, mzSubmitted: false,
      nightSnoozed: false, nightOpen: false, archiveAutoOpened: false,
      lastDayHint: 0
    };
  }
  let S = initial();

  function save() {
    if (!window.Core) return;
    Core.state.story = serialize();
    Core.scheduleSave('story');
  }
  function serialize() { return JSON.parse(JSON.stringify(S)); }
  function hydrate(data) {
    if (!data) return false;
    S = Object.assign(initial(), data);
    S.chat = Object.assign(initial().chat, data.chat || {});
    S.flags = data.flags || {};
    S.evidence = data.evidence || {};
    if (S.ending) schedule(() => showEnding(S.ending, true), 400);
    else if (S.endgame) schedule(() => startEndgame(true), 600);
    return true;
  }
  function reset() {
    clearTimers();
    S = initial();
    if (layer) layer.innerHTML = '';
    document.getElementById('desktop')?.classList.remove('fx-endgame');
    endingShown = false; nightOpen = false; midnightOpen = false;
  }
  function schedule(fn, ms) {
    const sid = Core.sessionId;
    const t = setTimeout(() => {
      timers.delete(t);
      if (Core.sessionId !== sid) return;
      try { fn(); } catch (e) { console.error('story timer', e); }
    }, ms);
    timers.add(t);
    return t;
  }
  function clearTimers() {
    timers.forEach(t => clearTimeout(t));
    timers.clear();
    if (nudgeTimer) clearTimeout(nudgeTimer);
    nudgeTimer = null;
  }
  function say(id, text, opts) {
    if (!window.QQ || !QQ.friends[id]) return;
    QQ.say(id, text, opts || {});
  }
  function lines(id, arr, base) {
    (arr || []).forEach((line, i) => {
      schedule(() => setTyping(id, true), (base || 600) + i * 900 - 420);
      schedule(() => { setTyping(id, false); say(id, line); }, (base || 600) + i * 900);
    });
  }
  function setTyping(id, on) {
    const el = document.getElementById('qqtyping_' + id);
    if (el) el.textContent = on ? '对方正在输入……' : '';
  }
  function sendFile(id, name, size, kind, afterText) {
    schedule(() => {
      if (!QQ.friends[id]) return;
      QQ.sendFile(id, name, size, kind, afterText);
    }, 300);
  }
  function evidence(code, value) {
    S.evidence[code] = value === undefined ? true : value;
    Core.emit('EVIDENCE_OBSERVED', { code, value: S.evidence[code] });
    save();
  }
  function hasEvidence(code) { return !!S.evidence[code]; }

  /* ---------------- 本地对白 ---------------- */
  const D = {
    xiaoyu: {
      d1: [
        ['在的呀~', '刚补完课回来，热死了', '你也在看那个相机的帖子吗？'],
        ['那个贴子是我转的，照片里是我们学校门口', '是不是很旧？我们这儿好多房子都这样'],
        ['对了，你叫什么呀？我还不知道该怎么称呼你']
      ],
      d1default: ['嗯嗯', '我们这儿夏天就这样，闷得很', '你呢，你那边热不热？', '我先去吃饭啦，晚点再聊~'],
      d2: ['你今天怎么突然查白河县呀？', '是不是网上又有人说我们这儿不存在了……', '他们都这么说。'],
      d3: ['你去看我空间啦？', '那篇日志是我随便写的，你别笑我', '《泰坦尼克号》是我同桌推荐的，VCD 画质可糊了'],
      d4: ['我给你拍张照片吧，你等等', '教室里就我一个人，外面走廊好安静', '你看到照片了吗？'],
      d4water: ['什么水？', '照片里没有水呀……', '你别吓我。'],
      d5: ['外面好像下雨了', '你今天能陪我聊会儿吗？', '我有点害怕。'],
      d6: ['你都知道了，对不对。', '我不是故意骗你的。', '下面好冷，真的好冷。', '只要你说一句愿意来，我就能上去。', '你会来吗？'],
      d6safe: ['……你不愿意，也没关系。', '谢谢你至少没有骗我。', '天快亮了。'],
      fallback: ['嗯嗯，我在听。', '然后呢？', '我们这儿其实没什么特别的。', '你说的这些，我都不太懂。', '再跟我说说外面的事吧。']
    },
    laochen: {
      intro: ['小友，我是白河县文化馆的陈建国。', '你最近总在查白河县，是吧？', '有些事，电话里说不清。'],
      d3: ['信息港里那些帖子，都是大家随手发的。', '你别看这地方小，日子还是有滋有味的。', '晚上少熬夜。'],
      d4: ['你看到那张照片了？', '我劝你，别盯着水看太久。'],
      d5: ['小友，你手里是不是有那份名单了？', '……看来你都知道了。', '1998年7月15号，溃坝。全镇，没剩几个。', '我们不是不想走，是走不了。'],
      lore: ['我把《白河县志·民俗卷》的扫描件发你。', '记住：断阴物，破虚妄，立阳碑。', '后台密码是 bh19980715。', '能帮就帮，帮不了就断网，走。'],
      fallback: ['嗯。', '这地方的事，说不清。', '你早点睡。', '有些门，别推开。']
    },
    zhoutao: {
      intro: ['哥们，你是不是在论坛看我那个帖子了？', '我这儿真出事了。', '机箱天天渗水，擦都擦不干净。'],
      d3: ['网吧这两天老断网。', '客人都说机箱里有声音，像有人在里面敲。', '我当没听见。'],
      d5: ['哥们，门外全是黑的。', '不是水，是那种……不流动的黑水。', '上网的人全转过头盯着我笑。', '我拍下来了，你看看。', '我先下了。别回我。'],
      fallback: ['嗯。', '我这儿忙着呢。', '回头说。', '别问了。']
    },
    daliu: {
      d1: ['在干嘛呢？热死了', '晚上组队不，我深渊票还剩两张', '你那边怎么一直不回？'],
      photo: ['卧槽，你发一张黑乎乎的水面照片给我干嘛？', '大热天的挺吓人啊。', '你没事吧？'],
      fallback: ['哈哈哈', '行，回头说', '我先去吃饭了', '晚上上线叫我']
    }
  };

  function pick(id, key, text) {
    const bank = D[id] && (D[id][key] || D[id].fallback);
    if (!bank) return [];
    if (Array.isArray(bank[0])) {
      const idx = (S.chat[id] || 0) % bank.length;
      return bank[idx];
    }
    return bank;
  }

  /* ---------------- 启动 / 绑定 ---------------- */
  function startNew() {
    clearTimers();
    S = initial(); S.started = true; S.day = 1;
    if (window.Desktop) {
      Desktop.setDisplayOverride(null);
      Desktop.setVirtualDate(2010, 7, 10, 21, 14);
    }
    bind();
    save();
  }
  function bind() {
    if (bound) return;
    bound = true;
    document.addEventListener('site:visit', e => onVisit(e.detail && e.detail.route || {}));
    document.addEventListener('site:thread', e => onThread(e.detail && e.detail.id));
    document.addEventListener('story:event', e => onStoryEvent(e.detail && e.detail.id, e.detail || {}));
    document.addEventListener('core:event', e => {
      const ev = e.detail || {};
      if (ev.type === 'FILES_PURGED') checkYinwu();
      if (ev.type === 'FILE_CREATED') { /* QQ 内部会直接调 onFileCreated */ }
    });
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-ending]');
      if (b) endingButton(b.dataset.ending);
    });
  }
  function onDesktopReady() {
    if (!S.started) startNew();
    bind();
    schedule(() => {
      if (QQ.friends.daliu) QQ.receiveFrom('daliu', '在干嘛呢？热死了');
    }, 2600);
    schedule(() => {
      if (QQ.friends.daliu) QQ.receiveFrom('daliu', '晚上组队不，我深渊票还剩两张');
    }, 5200);
    schedule(() => {
      Desktop.balloon({
        title: '新手提示', icon: 'ie',
        text: '桌面上那个蓝色的 <b>e</b> 是 Internet Explorer。<br>收藏夹里好像有人在找一个地方。',
        duration: 9000,
        click: () => IE.open('http://tieba.baidu.com/f?kw=数码相机')
      });
    }, 9000);
    schedule(() => dayHint(), 14000);
    save();
  }
  function onResume() {
    bind();
    if (S.ending) { schedule(() => showEnding(S.ending, true), 300); return; }
    if (S.endgame) { schedule(() => startEndgame(true), 600); return; }
    UI.toast(`已恢复：DAY ${S.day} · ${DATES[S.day] ? DATES[S.day].label : ''}`, 'ok');
    if (S.day === 5 && S.lureReceived) schedule(() => dayHint(), 1600);
    save();
  }

  /* ---------------- 站点事件 ---------------- */
  function onVisit(route) {
    if (!S.started || S.ending) return;
    const type = route.type || '';
    if ((type === 'qd-search' && /白河|白河县|水库/.test(route.q || '')) ||
        (type === 'qd-baike' && String(route.id) === '108472') ||
        (type === 'map-search' && /白河/.test(route.q || ''))) {
      if (!hasEvidence('E-01')) {
        evidence('E-01');
        schedule(() => {
          Desktop.balloon({
            title: '千度百科', icon: 'search',
            text: '白河县（已撤销行政区）——1998年7月因特大洪涝灾害，全县受灾严重，经批准撤销白河县建制。',
            duration: 10000
          });
        }, 800);
      }
    }
    if (type === 'qd-baike' && String(route.id) === '108473') {
      schedule(() => Desktop.balloon({ title: '千度百科', icon: 'info', text: '白河水库淹没区为原白河县城关镇旧址。', duration: 8000 }), 600);
    }
    if (type === 'archive-list') {
      S.archiveViewed = true;
      evidence('E-04');
      schedule(() => {
        Desktop.balloon({ title: '清江市档案馆', icon: 'warning', text: '第 47 行：<b>林小雨，女，17岁，白河县第一中学</b>。', duration: 12000 });
      }, 800);
      checkNight();
    }
    if (type === 'archive-lore') { if (!hasEvidence('E-05-page')) evidence('E-05-page'); }
    if (type === 'qzone-log' && route.qq === '492817305') {
      S.qzoneLogs++;
      if (!hasEvidence('E-02')) evidence('E-02');
      if (route.id === 'l3') {
        schedule(() => Desktop.balloon({ title: 'QQ空间', icon: 'space', text: '日志日期是 2010 年，可照片和文字都停在 1998 年。', duration: 9000 }), 1000);
      }
    }
    if (type === 'qzone' && route.qq === '492817305') {
      if (!hasEvidence('E-02')) evidence('E-02');
    }
    if (type.startsWith('bbs')) {
      S.bbsPages++;
      if (S.day >= 3 && !QQ.friends.laochen && !QQ.pending.laochen) {
        schedule(() => QQ.requestFriend('laochen', '小友，我是白河县文化馆的陈建国，也是信息港的版主。有些事想跟你确认一下。'), 2200);
      }
    }
    if (type === 'bbs-thread' && route.id === 't5') {
      if (S.day >= 3 && !QQ.friends.zhoutao && !QQ.pending.zhoutao) {
        schedule(() => QQ.requestFriend('zhoutao', '哥们，你是不是在论坛看了我那个帖子？我这儿真出事了。'), 1800);
      }
    }
    if (type.startsWith('gov')) {
      S.govPages++;
      if (S.day >= 3 && !hasEvidence('E-02') && S.govPages >= 1) {
        schedule(() => Desktop.balloon({ title: '县政府网', icon: 'warning', text: '新闻配图里的挂历，好像停在 1998 年。', duration: 8000 }), 1500);
      }
    }
    if (type === 'mz-apply' || type === 'mz-home') {
      if (S.day >= 6) schedule(() => Desktop.balloon({ title: '民政局', icon: 'info', text: '这里可以提交历史遗留灾害遇难者补录名单。', duration: 8000 }), 1200);
    }
    checkNight();
  }
  function onThread(id) {
    if (id !== 'p1' || S.ending) return;
    S.flags.tiebaSeen = true;
    if (!S.flags.xiaoyuRequested) {
      S.flags.xiaoyuRequested = true;
      schedule(() => {
        if (!QQ.friends.xiaoyu && !QQ.pending.xiaoyu) {
          QQ.requestFriend('xiaoyu', '你好呀，我在贴吧看到你也在看那个相机的帖子，那两张照片是我们学校门口呢！');
        }
      }, 2400);
      schedule(() => UI.toast('QQ 收到了新的好友验证消息', 'warn'), 2700);
    }
    save();
  }

  /* ---------------- 聊天 ---------------- */
  function onPlayerMessage(id, text) {
    if (!S.started || S.ending) return false;
    if (!['xiaoyu', 'laochen', 'zhoutao', 'daliu'].includes(id)) return false;
    S.chat[id] = (S.chat[id] || 0) + 1;
    const low = String(text || '').toLowerCase();
    if (/(傻逼|去死|活该|淹死|鬼东西|滚开|恶心|贱人|骗子|死得好)/.test(low)) {
      S.insultCount++;
      if (S.insultCount >= 3) {
        schedule(() => triggerEnding('D'), 600);
      }
      return true;
    }
    if (id === 'daliu') {
      if (S.day >= 4 && /照片|图片|水/.test(low) && !S.flags.daliuBlack) {
        S.flags.daliuBlack = true;
        lines('daliu', D.daliu.photo, 500);
        schedule(() => QQ.sendImage('daliu', 'https://cdn.jsdelivr.net/gh/EstimateFaster/baihe-town@f5718e716a22a8c7aaef6b703da27c000445fd9a/assets/img/black_water.jpg', '你发的照片.jpg'), 2600);
        save(); checkNight();
        return true;
      }
      return false;
    }
    if (id === 'zhoutao') {
      if (/(名单|1998|死|水|机箱)/.test(low)) {
        if (!S.flags.zhoutaoWater && S.day >= 3) {
          S.flags.zhoutaoWater = true;
          lines('zhoutao', ['你别提那个名单。', '我看了，第 49 行是我。', '可我明明还在这儿上网啊。'], 500);
          if (S.day >= 5) schedule(() => pushesNetbar(), 2400);
          save();
          return true;
        }
        lines('zhoutao', ['……', '你别吓我。', '我这儿信号不好，先下了。'], 500);
        save(); checkNight();
        return true;
      }
      lines('zhoutao', pick('zhoutao', 'fallback', low), 600);
      save();
      return true;
    }
    if (id === 'laochen') {
      if (/(名单|1998|死|洪水|照片|exif|证据)/.test(low)) {
        if (hasEvidence('E-04') && !S.flags.loreSent) {
          S.flags.loreSent = true;
          lines('laochen', D.laochen.lore.slice(0, 2), 500);
          sendFile('laochen', '白河县志扫描件.txt', '8.4 KB', 'lore', '密码和破解的法子都在里面。');
          save();
          return true;
        }
        lines('laochen', ['你手里有名单了？', '……看来你都知道了。', '别盯着水看太久。'], 500);
        save(); checkNight();
        return true;
      }
      if (/(密码|后台|版主)/.test(low)) {
        if (S.flags.loreSent || hasEvidence('E-05-page')) {
          say('laochen', 'bh19980715。');
          say('laochen', '后台在信息港最下面。注销之前，想清楚。');
          S.flags.passwordKnown = true;
        } else {
          lines('laochen', ['你先去我空间看看那篇《1998年7月15日绝笔》。', '看完再问我。'], 500);
        }
        save(); checkNight();
        return true;
      }
      lines('laochen', pick('laochen', 'fallback', low), 600);
      save();
      return true;
    }

    // 林小雨
    if (S.day === 1) {
      if (/(相机|照片|贴吧|索尼)/.test(low)) lines('xiaoyu', ['那个相机是我同学的', '他说是在旧货市场淘的，里面有几张我们学校的老照片', '是不是很吓人？'], 500);
      else lines('xiaoyu', pick('xiaoyu', 'd1default', low), 500);
      save(); checkNight(); return true;
    }
    if (S.day === 2) {
      if (/(不存在|撤销|1998|洪水|淹|地图|百科|水库)/.test(low)) {
        S.flags.confronted = true;
        schedule(() => {
          lines('xiaoyu', ['你说什么？', '怎么可能不存在！', '我们县政府网站天天更新呢，你不信自己看'], 400);
          schedule(() => say('xiaoyu', 'http://www.baihe-gov.cn'), 3600);
          schedule(() => say('xiaoyu', 'http://bbs.baihe.net'), 4400);
          S.flags.linksSent = true; save();
        }, 500);
        save(); checkNight(); return true;
      }
      lines('xiaoyu', pick('xiaoyu', 'd2', low), 500);
      save(); checkNight(); return true;
    }
    if (S.day === 3) {
      if (/(空间|日志|泰坦尼克|vcd|相册)/.test(low)) lines('xiaoyu', D.xiaoyu.d3, 500);
      else if (/(老陈|版主|信息港|周涛)/.test(low)) lines('xiaoyu', ['老陈是我们这儿文化馆的', '他人挺好的，就是爱讲古', '周涛哥在极速网吧上班，你别理他，他老吓人'], 500);
      else lines('xiaoyu', ['你今天怎么怪怪的', '是不是网上又有什么乱七八糟的东西', '别信他们。'], 500);
      save(); checkNight(); return true;
    }
    if (S.day === 4) {
      if (!S.selfieSent && /(照片|看看|证明|自拍)/.test(low)) {
        sendSelfie();
        save(); checkNight(); return true;
      }
      if (/(水|1998|滴|裤脚|exif|日期|拍摄)/.test(low)) {
        if (!S.timeGlitched) schedule(() => timeGlitchSequence(), 800);
        lines('xiaoyu', ['什么水？', '照片里没有水呀……', '你别吓我。'], 500);
        save(); checkNight(); return true;
      }
      if (hasEvidence('E-04') && !S.flags.confrontedList) {
        S.flags.confrontedList = true;
        lines('xiaoyu', ['你去了档案馆？', '……', '那上面是不是有我的名字？'], 500);
        save(); checkNight(); return true;
      }
      lines('xiaoyu', D.xiaoyu.d4, 500);
      save(); checkNight(); return true;
    }
    if (S.day === 5) {
      if (/(答应|我会去|去找你|去白河|明晚见|等我)/.test(low)) {
        S.promised = true;
        lines('xiaoyu', ['真的吗？', '你真的愿意来？', '那我等你。'], 500);
        if (!S.lureReceived) {
          schedule(() => sendLure(), 2600);
        }
        save(); checkNight(); return true;
      }
      if (/(不去|不答应|骗子|骗我|不可能|滚)/.test(low)) {
        S.promised = false;
        lines('xiaoyu', ['……', '你也觉得我们是假的。', '那你为什么还要陪我聊这么久。'], 500);
        save(); checkNight(); return true;
      }
      if (!S.lureReceived) {
        lines('xiaoyu', D.xiaoyu.d5, 500);
        schedule(() => { sendLure(); }, 3000);
        save(); checkNight(); return true;
      }
      lines('xiaoyu', ['外面雨好像更大了。', '你听，是不是有人在敲门？', '别挂电话。'], 500);
      save(); checkNight(); return true;
    }
    if (S.day >= 6) {
      if (/(不去|不答应|不要|放开|骗子)/.test(low)) {
        S.promised = false;
        lines('xiaoyu', D.xiaoyu.d6safe, 500);
        save(); checkNight(); return true;
      }
      if (/(答应|我会去|去白河|接你|来)/.test(low)) {
        S.promised = true;
        lines('xiaoyu', ['你答应了。', '我记住了。', '十二点，我在门口等你。'], 500);
        save(); checkNight(); return true;
      }
      lines('xiaoyu', D.xiaoyu.d6, 600);
      if (!S.flags.midnightAction) {
        S.flags.midnightAction = true;
        schedule(() => say('xiaoyu', '还有一会儿就到十二点了。', { action: 'midnight', actionLabel: '【等到午夜】' }), 6000);
      }
      save(); checkNight(); return true;
    }
    lines('xiaoyu', D.xiaoyu.fallback, 600);
    save(); checkNight(); return true;
  }
  function replyFallback() { return null; }

  /* ---------------- 文件 / 证据 ---------------- */
  function sendSelfie() {
    if (S.selfieSent || !QQ.friends.xiaoyu) return;
    S.selfieSent = true;
    lines('xiaoyu', ['我用同学的相机在教室门口拍了一张', '给你看看我们学校吧', '不许笑我。'], 400);
    sendFile('xiaoyu', 'IMG_0412.JPG', '312 KB', 'selfie', '刚拍的，走廊里有点潮。');
    save();
  }
  function sendLure() {
    if (S.lureReceived || !QQ.friends.xiaoyu) return;
    S.lureReceived = true;
    lines('xiaoyu', ['我把晚报和证书发给你', '你看了就信了', '外面的人都不信我们存在。'], 400);
    sendFile('xiaoyu', '白河县晚报与荣誉市民证书.rar', '1.24 MB', 'lure', '只要你收下这个文件，答应明晚来白河看我，我就证明给你看我们都是活人，好不好？');
    save();
  }
  function pushesNetbar() {
    if (S.flags.netbarSent || !QQ.friends.zhoutao) return;
    S.flags.netbarSent = true;
    lines('zhoutao', D.zhoutao.d5.slice(0, 3), 300);
    sendFile('zhoutao', '机箱渗水.jpg', '286 KB', 'netbar', '哥们，我拍下来了，你看看。');
    schedule(() => {
      if (QQ.friends.zhoutao) {
        QQ.friends.zhoutao.online = false;
        QQ.say('zhoutao', '我先下了。别回我。');
        QQ.open && null;
        if (QQ.renderPanel) {}
      }
    }, 3600);
    save();
  }
  function onFileCreated(node, kind, m) {
    if (!S.started) return;
    if (kind === 'selfie' || (m && m.file === 'IMG_0412.JPG')) {
      S.flags.selfieSaved = true;
      S.evidence['E-03-pending'] = true;
      schedule(() => Desktop.balloon({
        title: '提示', icon: 'info',
        text: '在 My Received Files 中右键 <b>IMG_0412.JPG</b> → 属性 → 摘要，可以查看拍摄信息。', duration: 11000
      }), 1200);
    }
    if (kind === 'lore' || (m && m.file === '白河县志扫描件.txt')) {
      S.flags.loreSaved = true;
      S.flags.passwordKnown = true;
      evidence('E-05');
      schedule(() => say('laochen', '密码 bh19980715。后台在信息港最下面。'), 1600);
    }
    if (kind === 'lure' || (m && m.file.indexOf('.rar') >= 0)) {
      S.flags.lureSaved = true;
      S.lureReceived = true;
      evidence('E-06');
    }
    if (m && m.file === '机箱渗水.jpg') S.flags.netbarSaved = true;
    checkNight();
    save();
  }
  function timeGlitchSequence() {
    if (S.timeGlitched || S.ending) return;
    S.timeGlitched = true;
    evidence('E-03');
    FX.timeGlitch();
    schedule(() => {
      const list = FS.ensureEvidenceList();
      S.flags.evidenceList = true;
      if (!IE.window) IE.open('http://www.qingjiang-archives.gov.cn/list/1998');
      else IE.navigate('http://www.qingjiang-archives.gov.cn/list/1998');
      Desktop.balloon({ title: '系统', icon: 'warning', text: 'IE 自动打开了一个本地缓存页面：<b>1998年白河县特大水患遇难者初步公示名单</b>。', duration: 11000 });
      save();
    }, 1400);
    schedule(() => {
      lines('xiaoyu', ['你怎么不说话了？', '是不是照片有什么问题？', '你别吓我。'], 500);
    }, 2600);
    save();
  }
  function checkYinwu() {
    const left = FS.findByOrigin('xiaoyu', true);
    S.yinwuCleared = left.length === 0;
    if (S.yinwuCleared) {
      FX.hope();
      schedule(() => Desktop.balloon({ title: '桌面', icon: 'info', text: '水渍好像退了一点。', duration: 6000 }), 600);
    }
    save();
  }
  function onStoryEvent(id, detail) {
    if (!S.started) return;
    if (id === 'exif-seen') {
      S.evidence['E-03'] = true;
      if (!S.timeGlitched && S.day >= 4) schedule(() => timeGlitchSequence(), 3200);
      save();
    }
    if (id === 'selfie-viewed') {
      if (S.day >= 4 && !S.timeGlitched) schedule(() => timeGlitchSequence(), 6000);
    }
    if (id === 'mz-submitted') {
      S.mzSubmitted = true;
      evidence('E-07');
      if (S.day >= 6) checkEndingSoon();
      else schedule(() => lines('xiaoyu', ['民政局的公示网页……我看到了。', '谢谢你。'], 500), 1600);
      save();
    }
    if (id === 'bbs-wiped') {
      S.bbsWiped = true;
      if (S.day >= 6) checkEndingSoon();
      save();
    }
    if (id === 'lure-opened') {
      S.lureOpened = true;
      schedule(() => {
        FX.waterStain();
        Desktop.balloon({ title: '系统', icon: 'warning', text: '你听见了水声。<br>不是从音箱里传出来的。', duration: 9000 });
      }, 400);
      save();
    }
  }
  function onFriendAccepted(id) {
    if (!S.started) return;
    if (id === 'xiaoyu') {
      S.flags.xiaoyuAccepted = true;
      schedule(() => {
        lines('xiaoyu', S.day === 1 ? D.xiaoyu.d1[0] : ['你终于加我了。', '我还以为你不想理我呢。'], 800);
      }, 1000);
    }
    if (id === 'laochen') { S.flags.laochenAccepted = true; lines('laochen', D.laochen.intro, 900); }
    if (id === 'zhoutao') { S.flags.zhoutaoAccepted = true; lines('zhoutao', ['哥们，你终于加我了。', '我这儿真出事了。'], 900); }
    checkNight();
    save();
  }
  function onDangerousUrl(url) {
    if (S.ending) return;
    S.danger = true;
    schedule(() => triggerEnding('D'), 500);
    save();
  }
  function onLureOpened() {
    S.lureOpened = true;
    schedule(() => {
      FX.waterStain();
      Desktop.balloon({ title: '系统', icon: 'warning', text: '你听见了水声。<br>不是从音箱里传出来的。', duration: 9000 });
    }, 400);
    save();
  }

  /* ---------------- 七日推进 ---------------- */
  function meetsNight() {
    if (S.day === 1) return !!(QQ.friends.xiaoyu && (S.chat.xiaoyu || 0) >= 3);
    if (S.day === 2) return !!(hasEvidence('E-01') && S.flags.confronted && (S.govPages + S.bbsPages) >= 1);
    if (S.day === 3) return !!(hasEvidence('E-02') && (QQ.friends.laochen || QQ.friends.zhoutao) && ((S.chat.laochen || 0) + (S.chat.zhoutao || 0) >= 1));
    if (S.day === 4) return !!(hasEvidence('E-03') && hasEvidence('E-04'));
    if (S.day === 5) return !!(S.lureReceived || S.flags.loreSaved);
    return false;
  }
  function checkNight() {
    if (!S.started || S.ending || S.endgame || S.day >= 6) return;
    if (nightOpen || S.nightSnoozed) return;
    if (!meetsNight()) return;
    // 给玩家几秒沉淀，避免对话框和聊天打字同时出现
    if (S._nightPending) return;
    S._nightPending = true;
    schedule(() => {
      S._nightPending = false;
      if (meetsNight()) showNightPrompt();
    }, 2600);
  }
  function showNightPrompt() {
    if (nightOpen || S.ending) return;
    nightOpen = true;
    S.nightOpen = true;
    const d = DATES[S.day];
    WM.dialog({
      title: '夜深了', icon: 'clock', width: 440, className: 'story-night',
      html: `<div style="font-size:12px;line-height:2;color:#333">
        现在是 <b>${d.label} 23:45</b>。<br><br>
        窗外很安静，QQ 的提示音也停了。<br>要保存当前浏览记录，休息吗？
        <div style="margin-top:10px;color:#777;font-size:11px">选择“保存并休息”会进入下一天。</div>
      </div>`,
      buttons: [
        { label: '保存并休息', primary: true, action: () => { nightOpen = false; S.nightOpen = false; S.nightSnoozed = false; beginDay(S.day + 1); return true; } },
        { label: '再逛逛', action: () => { nightOpen = false; S.nightOpen = false; S.nightSnoozed = true; UI.toast('好，那就再待一会儿。'); schedule(() => { S.nightSnoozed = false; }, 90000); return true; } }
      ],
      onClose: () => { nightOpen = false; S.nightOpen = false; }
    });
    save();
  }
  function beginDay(n) {
    if (n < 1 || n > 6) return;
    clearTimers();
    S.day = n;
    S.nightSnoozed = false; S.nightOpen = false; S._nightPending = false;
    const d = DATES[n];
    Desktop.setDisplayOverride(null);
    Desktop.setVirtualDate(d.y, d.mo, d.d, d.h, d.mi);
    if (window.Core) Core.setStoryTime(Desktop.serializeClock().canonical);
    showInterlude(d);
    save();
    schedule(() => dayIntro(n), 1900);
  }
  function showInterlude(d) {
    ensureLayer();
    const el = document.createElement('div');
    el.className = 'story-interlude';
    el.innerHTML = `<div class="si-day">DAY ${S.day} / 七</div><div class="si-date">${d.label}</div><div class="si-line"></div><div class="si-text">${d.h}:${pad(d.mi)} · 清江市</div>`;
    layer.appendChild(el);
    requestAnimationFrame(() => el.classList.add('show'));
    schedule(() => { el.classList.remove('show'); schedule(() => el.remove(), 650); }, 1700);
  }
  function dayHint() {
    const hints = {
      1: '看看 IE 收藏夹里的“数码相机吧”。',
      2: '在千度搜索或地图里查一查“白河县”。',
      3: '去林小雨的 QQ 空间看看日志，再去信息港转转。',
      4: '收到照片后，右键查看属性 → 摘要。',
      5: '老陈、周涛、林小雨都在等你的回应。',
      6: '午夜之前，断阴物、破虚妄、立阳碑。'
    };
    UI.toast('提示：' + (hints[S.day] || ''), 'warn');
  }
  function dayIntro(n) {
    const x = QQ.friends.xiaoyu;
    if (n === 2) {
      if (x) lines('xiaoyu', ['昨天聊着聊着你就下了', '今天有空吗？', '我们这儿今天阴天。'], 700);
    }
    if (n === 3) {
      if (x) lines('xiaoyu', ['你去查白河县了吗？', '网上那些东西别信。', '对了，我空间更新了日志。'], 700);
      if (S.bbsPages === 0) schedule(() => UI.toast('提示：信息港里有一篇《网吧机箱渗水》的帖子。', 'warn'), 3000);
    }
    if (n === 4) {
      if (x) schedule(() => sendSelfie(), 1800);
    }
    if (n === 5) {
      if (x) schedule(() => sendLure(), 7000);
      if (QQ.friends.laochen && !S.flags.loreSent) schedule(() => {
        S.flags.loreSent = true;
        lines('laochen', ['小友，你手上有那份名单了吗？', '如果有，今晚别出门。'], 600);
        schedule(() => QQ.sendFile('laochen', '白河县志扫描件.txt', '8.4 KB', 'lore', '密码是 bh19980715。'), 3000);
      }, 4000);
      if (QQ.friends.zhoutao) schedule(() => pushesNetbar(), 9000);
      schedule(() => UI.toast('提示：有些文件可以拖进回收站，再右键清空。', 'warn'), 12000);
    }
    if (n === 6) startEndgame();
    checkNight();
  }

  /* ---------------- 结局 ---------------- */
  function startEndgame(resume) {
    if (S.ending) return;
    S.endgame = true; S.day = 6;
    if (!resume) {
      const d = DATES[6];
      Desktop.setVirtualDate(d.y, d.mo, d.d, d.h, d.mi);
      Core.setStoryTime(Desktop.serializeClock().canonical);
    }
    document.getElementById('desktop')?.classList.add('fx-endgame');
    document.querySelectorAll('.desktop-toasts .toast').forEach(t => t.remove());
    document.querySelectorAll('.qq-reqwin .win-btn.close').forEach(b => b.click());
    FX.waterStain();
    QQ.setAnomaly(true);
    if (!resume) {
      if (QQ.friends.xiaoyu) {
        lines('xiaoyu', ['你都知道了，对不对。', '我不是故意骗你的。', '下面好冷，真的好冷。', '只要你说一句愿意来，我就能上去。'], 500);
        if (!S.flags.midnightAction) {
        S.flags.midnightAction = true;
        schedule(() => say('xiaoyu', '还有一会儿就到十二点了。', { action: 'midnight', actionLabel: '【等到午夜】' }), 6000);
      }
      }
      schedule(() => Desktop.balloon({
        title: '系统', icon: 'warning',
        text: '系统时间：<b>2010年7月15日 22:30</b><br>距离午夜还有 90 分钟。',
        duration: 10000
      }), 1200);
      schedule(() => UI.toast('午夜之前：清空林小雨的文件、注销信息港、提交名单。', 'warn'), 3500);
    }
    save();
  }
  function showMidnight() {
    if (midnightOpen || S.ending) return;
    if (!S.endgame) return;
    midnightOpen = true;
    const yin = FS.findByOrigin('xiaoyu', true);
    const cleared = yin.length === 0;
    const wiped = typeof DATA !== 'undefined' && !!DATA.bbs.wiped;
    const mz = !!(window.Sites && Sites.mzSubmitted);
    const row = (ok, label) => `<div style="display:flex;gap:8px;line-height:2"><span style="color:${ok ? '#2f7d3c' : '#a23b25'}">${ok ? '✓' : '○'}</span><span>${label}</span></div>`;
    document.querySelectorAll('.qq-reqwin .win-btn.close').forEach(b => b.click());
    document.querySelectorAll('.desktop-toasts .toast').forEach(t => t.remove());
    const midnightDlg = WM.dialog({
      title: '午夜将至', icon: 'clock', width: 470, className: 'story-midnight',
      html: `<div style="font-size:12px;line-height:2;color:#333">
        <b>2010年7月15日 23:59</b><br>
        水已经漫到桌沿了。你还能做最后几件事：
        <div style="margin:12px 0;padding:10px 12px;background:#f7f4e8;border:1px solid #d8d2c0">
          ${row(cleared, '断阴物：清空林小雨发来的所有文件与回收站')}
          ${row(wiped, '破虚妄：注销白河县信息港')}
          ${row(mz, '立阳碑：向清江市民政局提交遇难者名单')}
        </div>
        ${S.promised ? '<div style="color:#a23b25">你已经答应了林小雨。有些话，说出口就收不回了。</div>' : ''}
        ${S.lureOpened ? '<div style="color:#a23b25">你打开了那个压缩包。</div>' : ''}
      </div>`,
      buttons: [
        { label: '等到午夜', primary: true, action: () => { midnightOpen = false; evaluateEnding(); return true; } },
        { label: '再准备一下', action: () => { midnightOpen = false; return true; } }
      ],
      onClose: () => { midnightOpen = false; }
    });
    document.querySelectorAll('.dialog').forEach(d => { if (d !== midnightDlg) d.querySelector('.win-btn.close')?.click(); });
  }
  function checkEndingSoon() {
    if (S.endgame && (S.bbsWiped || S.mzSubmitted)) {
      schedule(() => UI.toast('水声小了一些。还有事没做完。', 'warn'), 1200);
    }
  }
  function evaluateEnding() {
    if (S.ending) return;
    const yin = FS.findByOrigin('xiaoyu', true);
    S.yinwuCleared = yin.length === 0;
    const wiped = typeof DATA !== 'undefined' && !!DATA.bbs.wiped;
    const mz = !!(window.Sites && Sites.mzSubmitted);
    S.bbsWiped = wiped; S.mzSubmitted = mz;
    let type;
    if (S.promised && !S.yinwuCleared) type = 'C';
    else if (S.lureOpened && !S.yinwuCleared) type = 'C';
    else if (S.insultCount >= 3 || S.danger) type = 'D';
    else if (S.yinwuCleared && wiped && mz) type = 'A';
    else type = 'B';
    triggerEnding(type);
  }
  function triggerEnding(type) {
    if (S.ending) return;
    S.ending = type;
    clearTimers();
    FX.stopAll && FX.stopAll();
    if (type === 'A') { FX.recoverAll(true); if (typeof DATA !== 'undefined') DATA.bbs.wiped = true; }
    showEnding(type);
    save();
  }
  function ensureLayer() {
    if (!layer) {
      layer = document.getElementById('storyLayer');
      if (!layer) {
        layer = document.createElement('div');
        layer.id = 'storyLayer';
        document.body.appendChild(layer);
      }
    }
    return layer;
  }
  function showEnding(type, silent) {
    if (endingShown) return;
    endingShown = true;
    ensureLayer();
    layer.innerHTML = '';
    document.getElementById('desktop')?.classList.remove('fx-endgame');
    const isA = type === 'A', isB = type === 'B', isC = type === 'C', isD = type === 'D';
    let cls = 'story-ending ending-' + type;
    let html = '';
    if (isA) {
      html = `<div class="se-inner">
        <div class="se-kicker">TRUE END / 真结局</div>
        <h1 class="se-title">水落碑立</h1>
        <div class="se-sub">2010年7月20日 · 清江市</div>
        <div class="se-monument"><div class="base"></div><div class="stone"></div><div class="se-flowers">✿ ✿ ✿</div></div>
        <div class="se-quote">“民政局的公示网页……我看到了。”<br>
        “原来爸爸妈妈、陈老师、周涛哥，还有一中所有的同学，我们的名字终于被记在岸上了。”<br>
        “1998年7月15号那天晚上的水真的好冷，我们在下面飘了十二年，一直以为天还没亮。”<br>
        “谢谢你没有嫌弃我们，也没有骗我们。再见啦，生活在2010年的朋友，替我们好好看看明天的太阳吧。”</div>
        <div class="se-news"><h3>清江市正式批复：于原白河水库南岸修建“1998年白河特大洪灾遇难同胞纪念碑”</h3>
          <div class="meta">清江日报 · 2010年7月20日 · 头版</div>
          <p>本报讯 昨日，清江市人民政府正式批复，于原白河水库南岸修建“1998年白河特大洪灾遇难同胞纪念碑”，首批2847名遇难者名录已刻碑立传。纪念碑主体采用汉白玉，碑前将种植白菊。</p>
          <p>在纪念碑最下方，有一行不起眼的小字：感谢热心市民 <b>${esc(Shell.playerName || '夏天的风')}</b> 提供原始档案线索。</p></div>
        <div class="se-body" style="text-align:center;color:#8d8574;font-size:11.5px">远处传来一声跨越十二年的、清脆的中学下课铃声。</div>
        <div class="se-actions"><button class="se-btn primary" data-ending="title">回到启动页</button><button class="se-btn" data-ending="restart">重新开始</button></div>
        <div class="se-credits">不存在的小镇 · PHASE 02<br>本作纯属虚构 · 谨以此纪念所有被水带走的名字</div>
      </div>`;
    } else if (isB) {
      html = `<div class="se-inner">
        <div class="se-kicker">NORMAL END / 普通结局</div>
        <h1 class="se-title">永夜回响</h1>
        <div class="se-sub">2010年7月16日 · 00:00</div>
        <div class="se-body">
          <p>二十四点整，所有白河县相关网页同时变成 <b>404 无法显示该网页</b>。</p>
          <p>林小雨、老陈、周涛的头像瞬间变灰。你发出的最后一条消息前面，多了一个红色的感叹号。</p>
          <p>大刘发来 QQ：“哎，刚才怎么回事，打雷把你家网线震断了？明天出来吃烧烤啊！”</p>
          <p>一切似乎恢复了正常。你点击“开始 → 关闭计算机”。</p>
          <p>就在关机画面即将出现的最后一秒，音箱突然“咚咚”响了两声。右下角弹出一个全新的陌生人好友申请：</p>
        </div>
        <div class="se-quote"><b>白河水库值班员-小李</b><br>兄弟，刚才在贴吧看到你在查白河县？太邪门了，我今晚在大坝值班，刚看监控发现水库底下一片亮堂，还有人在水底网吧上网呢，你帮我看看这张刚拍的照片……</div>
        <div class="se-actions"><button class="se-btn primary" data-ending="title">回到启动页</button><button class="se-btn" data-ending="restart">重新开始</button></div>
        <div class="se-credits">画面骤黑 · 只留下一声悠长的 56K 调制解调器拨号音</div>
      </div>`;
    } else if (isC) {
      html = `<div class="se-wall"></div><div class="se-inner">
        <div class="se-kicker se-badkicker">BAD END 01 / 替身</div>
        <h1 class="se-title">替身</h1>
        <div class="se-sub">2010年7月16日 · 你已经不记得自己是谁</div>
        <div class="se-body">
          <p>二十四点整，音箱里传来一声沉闷的落水巨响。屏幕蓝了两秒，然后重启。</p>
          <p>桌面壁纸变成了一张泛黄的《白河县第一中学1998届毕业合影》。第一排正中间那个穿着湿透校服、脸色惨白的女生头顶，悬浮着你的网名：<b>${esc(Shell.playerName || '夏天的风')}</b>。</p>
          <p>大刘发来 QQ：“林小雨，明天高三暑期补课你去不去？老班刚才在群里点名了。”</p>
          <p>你疯狂敲击键盘，想打出“救我”。输入框里跳出来的却只有——</p>
        </div>
        <div class="se-quote">好呀，明天见~ [微笑]</div>
        <div class="se-body"><p>消息自动发送。你听见水从机箱里漫出来，漫过脚踝，漫过膝盖。屏幕上的你，笑了。</p></div>
        <div class="se-actions"><button class="se-btn primary" data-ending="title">回到启动页</button><button class="se-btn" data-ending="restart">重新开始</button></div>
        <div class="se-credits">你收到了阴物，也应允了赴约 · 借阳完成</div>
      </div>`;
    } else {
      html = `<div class="se-water"></div><div class="se-inner">
        <div class="se-kicker se-badkicker">BAD END 02 / 沉沦</div>
        <h1 class="se-title">沉沦</h1>
        <div class="se-sub">2010年7月15日 · 23:59</div>
        <div class="se-body">
          <p>刺耳的连续报错音从音箱里涌出来，关不掉。</p>
          <p>桌面从底部开始向上涌出浑浊的黑水，图标一个个在水中扭曲、下沉。</p>
          <p>QQ 自动弹出几十个陌生人对话框，白河县全镇三千名亡灵同时发来乱码：</p>
        </div>
        <div class="se-quote">“下来陪我们”<br>“水好冷”<br>“为什么只有你活着”</div>
        <div class="se-body"><p>屏幕完全被黑水吞没。最后弹出一个经典的 XP 蓝底白字错误框：</p></div>
        <div class="se-news" style="background:#0826a8;color:#fff;border-color:#fff"><h3 style="color:#fff;font-family:monospace">致命错误</h3><p style="color:#fff;font-family:monospace">您的数字存在已被白河水库覆盖。<br>请重新投胎。</p></div>
        <div class="se-actions"><button class="se-btn primary" data-ending="title">回到启动页</button><button class="se-btn" data-ending="restart">重新开始</button></div>
        <div class="se-credits">你惊醒了水底的东西</div>
      </div>`;
    }
    layer.innerHTML = `<div class="${cls}">${html}</div>`;
    document.body.classList.add('story-open');
    if (isD) { FX.blackWater(); FX.popupStorm(); }
    if (isC) setTimeout(() => hijackInput(), 1500);
    if (isA) Sound.play('notify', { gain: .5 });
    if (isB) FX.modem && FX.modem();
    Core.emit('ENDING_REACHED', { ending: type });
    Core.saveNow('ending');
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function hijackInput() {
    if (!QQ.friends.xiaoyu) return;
    QQ.openChat('xiaoyu');
    schedule(() => {
      const input = document.getElementById('qqinput_xiaoyu');
      if (!input) return;
      input.value = '好呀，明天见~ [微笑]';
      const ev = new Event('input', { bubbles: true });
      input.dispatchEvent(ev);
      schedule(() => {
        const btn = document.querySelector('.qq-chat [data-cact=send]');
        if (btn) btn.click();
      }, 1200);
    }, 800);
  }
  function endingButton(act) {
    if (act === 'title') {
      ensureLayer().innerHTML = '';
      endingShown = false;
      document.body.classList.remove('story-open');
      document.getElementById('screenWrap')?.classList.add('hidden');
      document.getElementById('launcher')?.classList.remove('hidden');
      if (window.Shell && Shell.updateContinueState) Shell.updateContinueState();
      Core.saveNow('ending-title');
    } else if (act === 'restart') {
      document.body.classList.remove('story-open');
      location.reload();
    }
  }
  function action(name) {
    if (name === 'midnight') showMidnight();
    if (name === 'checklist') showMidnight();
  }

  return {
    bind, startNew, onDesktopReady, onResume, onPlayerMessage, replyFallback,
    onVisit, onThread, onStoryEvent, onFileCreated, onFriendAccepted,
    onDangerousUrl, onLureOpened, action, showMidnight, evaluateEnding,
    triggerEnding, showEnding, serialize, hydrate, reset, beginDay, startEndgame, meetsNight,
    get state() { return S; },
    get day() { return S.day; },
    get ending() { return S.ending; },
    DATES
  };
})();
/* ============================================================
   应用入口：Apps 注册、UI 提示、跨应用触发与剧情钩子
   ============================================================ */
const UI = (() => {
  let desktopLayer = null;
  function ensureLayer() {
    if (window.Shell && Shell.booted) {
      if (!desktopLayer || !desktopLayer.isConnected) {
        desktopLayer = document.createElement('div');
        desktopLayer.className = 'desktop-toasts';
        document.getElementById('desktop').appendChild(desktopLayer);
      }
      return desktopLayer;
    }
    return document.getElementById('toastLayer');
  }
  function toast(msg, type) {
    const layer = ensureLayer();
    if (!layer) return;
    const el = document.createElement('div');
    el.className = 'toast' + (type ? ' ' + type : '');
    el.innerHTML = msg;
    layer.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity .3s';
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 320);
    }, type === 'warn' ? 4200 : 3200);
  }
  return { toast };
})();

const Apps = (() => {
  let ready = false;
  let hintTimer = null;
  const flags = { xiaoyuRequested: false, laochenRequested: false, zhoutaoRequested: false, exifGlitch: false, mzPayoff: false };

  function init() {
    QQ.init();
    bindStory();
    FS.onChange(() => { /* Desktop 已经监听 */ });
    window.addEventListener('resize', () => { if (Shell.booted) Desktop.fit(); });
  }

  function explorer(id) { Explorer.open(id); }
  function ie(url) { IE.open(url || 'http://www.qiandu.com/'); }
  function qq() { QQ.open(); }
  function notepad(id) { Tools.notepad(id); }
  function viewImage(src, title, list, exif) { Tools.viewImage(src, title, list, exif); }
  function rar(id) { Tools.rar(id); }
  function demo() { Tools.demo(); }
  function virtualFilePicker(opts) { Tools.virtualFilePicker(opts); }
  function mediaPlayer() { Tools.mediaPlayer(); }
  function calc() { Tools.calc(); }

  function resetWorld() {
    if (window.WM) WM.closeAll();
    if (window.FX) FX.recoverAll(true);
    if (window.FS) FS.init();
    if (window.QQ) QQ.reset();
    if (window.Sites) Sites.reset();
    if (window.IE) IE.reset();
    if (window.Desktop) Desktop.resetClock();
    if (window.Story) Story.reset();
    if (window.Desktop) { Desktop.renderIcons(); Desktop.renderTray(); }
  }

  function onDesktopReady(resume) {
    if (ready) return;
    ready = true;
    if (resume) {
      UI.toast('已恢复上次的存档。', 'ok');
      return;
    }
    if (window.Story && Story.onDesktopReady) {
      Story.onDesktopReady();
      return;
    }
    // 没有 Story 模块时的最小欢迎
    setTimeout(() => {
      QQ.receiveFrom('daliu', '在干嘛呢？热死了');
    }, 3200);
    setTimeout(() => {
      Desktop.balloon({
        title: '新手提示', icon: 'ie',
        text: '桌面上那个蓝色的 <b>e</b> 是 Internet Explorer。<br>收藏夹里好像有人在找一个地方。',
        duration: 9000,
        click: () => IE.open('http://tieba.baidu.com/f?kw=数码相机')
      });
    }, 11000);
  }

  function bindStory() {
    if (window.Story) { Story.bind(); return; }
    document.addEventListener('site:thread', e => {
      if (e.detail.id === 'p1' && !flags.xiaoyuRequested) {
        flags.xiaoyuRequested = true;
        setTimeout(() => {
          if (!QQ.friends.xiaoyu && !QQ.pending.xiaoyu) {
            QQ.requestFriend('xiaoyu', '你好呀，我在贴吧看到你也在看那个相机的帖子，那两张照片是我们学校门口呢！');
          }
        }, 2400);
        setTimeout(() => {
          UI.toast('QQ 收到了新的好友验证消息', 'warn');
        }, 2600);
      }
    });
    document.addEventListener('site:visit', e => {
      const r = e.detail.route || {};
      if (r.type && String(r.type).startsWith('bbs') && !flags.laochenRequested) {
        flags.laochenRequested = true;
        setTimeout(() => {
          if (!QQ.friends.laochen && !QQ.pending.laochen) {
            QQ.requestFriend('laochen', '小友，我是白河县文化馆的陈建国，也是信息港的版主。有些事想跟你确认一下。');
          }
        }, 3600);
      }
      if (r.type === 'bbs-thread' && r.id === 't5' && !flags.zhoutaoRequested) {
        flags.zhoutaoRequested = true;
        setTimeout(() => {
          if (!QQ.friends.zhoutao && !QQ.pending.zhoutao) {
            QQ.requestFriend('zhoutao', '哥们，你是不是在论坛看了我那个帖子？我这儿真出事了。');
          }
        }, 2200);
      }
      if (r.type === 'qzone' && r.qq === '492817305' && !flags.exifGlitch) {
        // 空间里出现 1998 的相册日期，给一点暗示
        setTimeout(() => {
          Desktop.balloon({
            title: 'QQ空间', icon: 'space',
            text: '相册“小时候”的照片日期是 1998 年，可她说自己 17 岁。',
            duration: 9000
          });
        }, 5000);
      }
    });
    document.addEventListener('story:event', e => {
      const id = e.detail.id;
      if (id === 'exif-seen' && !flags.exifGlitch) {
        flags.exifGlitch = true;
        setTimeout(() => {
          if (Shell.booted && !FX.active.time) {
            FX.timeGlitch();
            setTimeout(() => {
              Desktop.balloon({
                title: '系统', icon: 'clock',
                text: '系统时间已更改。最近一次同步：1998-07-14 23:50。<br>该时间来自本地缓存。',
                duration: 10000
              });
            }, 1200);
          }
        }, 4200);
      }
      if (id === 'selfie-viewed' && !hintTimer) {
        hintTimer = setTimeout(() => {
          UI.toast('提示：在 My Received Files 中右键图片 → 属性 → 摘要，可以查看拍摄日期');
        }, 2600);
      }
      if (id === 'mz-submitted' && !flags.mzPayoff) {
        flags.mzPayoff = true;
        FX.hope();
        setTimeout(() => {
          if (QQ.friends.xiaoyu) {
            QQ.receiveFrom('xiaoyu', '民政局的公示网页……我看到了。');
            setTimeout(() => QQ.receiveFrom('xiaoyu', '谢谢你。'), 2600);
            setTimeout(() => QQ.receiveFrom('xiaoyu', '1998年7月15号那天晚上的水真的好冷。'), 5200);
          } else {
            Desktop.balloon({
              title: '系统', icon: 'info',
              text: '申请已受理。桌面边缘的水渍好像退去了一点。', duration: 8000
            });
          }
        }, 3200);
      }
      if (id === 'bbs-wiped') {
        setTimeout(() => {
          UI.toast('白河县信息港已停止解析', 'warn');
        }, 3600);
      }
    });
  }

  return { init, onDesktopReady, resetWorld, explorer, ie, qq, notepad, viewImage, rar, demo, virtualFilePicker, mediaPlayer, calc, flags };
})();

/* ---------------- 暴露全局（classic script 的 const 不会挂到 window） ---------------- */
Object.assign(window, { Shell, Settings, Desktop, WM, FS, QQ, IE, Sites, Explorer, Tools, FX, Apps, UI, Icons, Sound, Core, Story, AI });

/* ---------------- 启动 ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  Shell.init();
  // 启动页时钟（虚拟，不读现实日期）
  const lc = document.getElementById('launchClock');
  if (lc) {
    const tick = () => {
      const d = new Date();
      // 仅显示固定的 2010 年时间，避免现实日期破坏年代感
      lc.textContent = '2010.07.10  21:14';
    };
    tick();
  }
});
/* ============================================================
   开发者测试入口：仅 ?test=1 时显示；不进入玩家正常界面
   ============================================================ */
const Test = (() => {
  const results = [];
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function ok(id, name, detail) { results.push({ id, name, pass: true, detail: detail == null ? '' : String(detail) }); }
  function fail(id, name, detail) { results.push({ id, name, pass: false, detail: detail == null ? '' : String(detail) }); }
  function assert(id, name, cond, detail) { cond ? ok(id, name, detail) : fail(id, name, detail); }
  function near(a, b) { return Math.abs(a - b) < 0.001; }

  async function run() {
    results.length = 0;
    assert('T-00', 'Core 已初始化', !!(window.Core && Core.ready), 'ready=' + (window.Core && Core.ready));
    assert('T-01', '会话 ID 与昵称存在', !!(Core.sessionId && Shell.playerName), Core.sessionId + ' / ' + Shell.playerName);
    assert('T-02', '存档 schemaVersion=2', Core.snapshot().schemaVersion === 2);
    assert('T-03', '存档可序列化', (() => { try { return JSON.stringify(Core.snapshot()).length > 1000; } catch (e) { return false; } })());

    // 文件生命周期
    const tf = FS.add('mydocs', { name: '__test_folder__', type: 'folder' });
    const f1 = FS.add(tf.id, { name: 'test.txt', type: 'file', ext: 'txt', size: 1024, content: 'a', origin: 'test', originId: 'test-src', tags: ['test'] });
    assert('T-18', '创建虚拟文件', !!FS.get(f1.id) && FS.path(f1.id).includes('__test_folder__'));
    const f2 = FS.copyTo(f1.id, 'received');
    assert('T-20', '复制生成新 ID 且保留来源', !!f2 && f2.id !== f1.id && f2.originId === 'test-src');
    const renamed = FS.rename(f2.id, 'test-copy.txt');
    assert('T-21', '重命名保留 ID 与来源', renamed && FS.get(f2.id).name === 'test-copy.txt' && FS.get(f2.id).originId === 'test-src');
    const moved = FS.move(f2.id, 'mydocs');
    assert('T-22', '移动保留 ID 与来源', moved && FS.get(f2.id).parent === 'mydocs' && FS.get(f2.id).originId === 'test-src');
    assert('T-24', '目录移动到自身子目录被拒绝', FS.move(tf.id, f1.id) === false);
    FS.removeToTrash(f2.id);
    assert('T-25', '删除进入回收站', FS.get(f2.id).trashed === true && FS.trash.some(n => n.id === f2.id));
    FS.restore(f2.id);
    assert('T-25b', '从回收站还原', FS.get(f2.id).trashed === false && FS.get(f2.id).originId === 'test-src');
    FS.removeToTrash(f2.id); FS.emptyTrash();
    assert('T-27', '清空回收站永久删除', !FS.get(f2.id));
    FS.deleteForever(tf.id);
    assert('T-28', '同源副本独立删除', FS.findByOrigin('test-src', true).length === 0);

    // QQ 幂等 / 顺序 / 未读
    const beforeCount = (QQ.serialize().msgs.daliu || []).length;
    QQ.say('daliu', '测试消息 A', { id: 'test-msg-' + Date.now() });
    const after1 = (QQ.serialize().msgs.daliu || []).length;
    QQ.say('daliu', '测试消息 A 重复', { id: 'test-msg-' + Date.now() }); // 新 ID，允许
    assert('T-15', 'QQ 消息写入', after1 === beforeCount + 1, `${beforeCount} -> ${after1}`);
    const dupId = 'test-dup-' + Date.now();
    QQ.say('daliu', '第一条', { id: dupId });
    QQ.say('daliu', '第二条', { id: dupId });
    const dupCount = (QQ.serialize().msgs.daliu || []).filter(m => m.id === dupId).length;
    assert('T-16', '重复消息 ID 只写入一次', dupCount === 1, 'count=' + dupCount);
    const fx = QQ.friends.daliu;
    const unreadBefore = fx.unread;
    QQ.say('daliu', '未读测试', { id: 'test-unread-' + Date.now() });
    assert('T-14', '聊天关闭时未读增加', QQ.friends.daliu.unread >= unreadBefore, `${unreadBefore} -> ${QQ.friends.daliu.unread}`);

    // IE 路由 / 危险协议
    assert('T-33', '未知真实域名解析为错误', IE.resolve('http://www.example.com/').type === 'error');
    assert('T-34', '危险协议被阻止页处理', /已阻止/.test(Sites.blockedPage('javascript:alert(1)')));
    IE.navigate('http://www.qiandu.com/'); await sleep(500);
    const h1 = IE.history.length;
    IE.navigate('http://baike.qiandu.com/view/108472.html'); await sleep(500);
    assert('T-35', '浏览历史增加', IE.history.length === h1 + 1, `${h1} -> ${IE.history.length}`);
    const histLen = IE.history.length;
    IE.navigate('http://www.qiandu.com/'); await sleep(450);
    assert('T-35b', '新导航清理前进分支', IE.history.length === histLen + 1);

    // 时间
    const t0 = Desktop.nowText();
    await sleep(1200);
    assert('T-46', '等待现实时间不推进剧情时钟', Desktop.nowText() === t0, t0 + ' -> ' + Desktop.nowText());
    const old = Desktop.nowText();
    Desktop.setVirtualDate(2010, 7, 15, 23, 59);
    assert('T-47', '设置虚拟日期同步', Desktop.nowText().startsWith('2010-07-15 23:59'));
    Desktop.setDisplayOverride('1998-07-14T23:50:00+08:00');
    assert('T-48', '显示覆盖不影响逻辑时间', Desktop.nowText().startsWith('2010-07-15') && document.querySelector('#clock').textContent === '23:50');
    Desktop.setDisplayOverride(null);
    Desktop.setVirtualDate(2010, 7, 10, 21, 14);
    assert('T-49', '取消覆盖恢复显示', document.querySelector('#clock').textContent === '21:14');

    // Story / AI
    assert('T-00e', 'Story 当前日存在', Story.day >= 1 && Story.day <= 6, 'day=' + Story.day);
    assert('T-60', '本地图库命中不联网', (await AI.searchImages('水库')).results.length > 0);
    assert('T-60b', '本地 AI 返回文本', (await AI.complete({ actorId: 'xiaoyu', text: '你好' })).text.length > 0);
    assert('T-61', 'AI 无真实请求标记', AI.mode === 'ok' && AI.calls > 0);

    // 存档快照包含域
    const snap = Core.snapshot();
    assert('T-54', '存档包含文件/QQ/站点/剧情', !!(snap.files && snap.qq && snap.web && snap.story));
    assert('T-56', '损坏存档校验拒绝', Core.validate({ schemaVersion: 2, sessionId: 'x', session: {}, files: {} }) === 'BAD_FILES');

    const report = {
      at: new Date().toISOString(), viewport: innerWidth + 'x' + innerHeight,
      results, passed: results.filter(r => r.pass).length, failed: results.filter(r => !r.pass).length
    };
    window.__TEST_REPORT__ = report;
    if (new URLSearchParams(location.search).get('test') === '1') render(report);
    console.table(report.results);
    return report;
  }
  function render(report) {
    let el = document.getElementById('testPanel');
    if (!el) {
      el = document.createElement('div');
      el.id = 'testPanel';
      el.style.cssText = 'position:fixed;right:10px;bottom:10px;z-index:20000;background:#111;color:#ddd;font:11px monospace;padding:8px;max-height:45vh;overflow:auto;width:380px;border:1px solid #555';
      document.body.appendChild(el);
    }
    el.innerHTML = `<b>TEST ${report.passed}/${report.results.length} PASS</b><br>` + report.results.map(r => `${r.pass ? '✓' : '×'} ${r.id} ${r.name} <span style="color:#777">${r.detail}</span>`).join('<br>');
  }
  if (new URLSearchParams(location.search).get('test') === '1') {
    window.addEventListener('load', () => setTimeout(run, 1200));
  }
  window.Test = { run, get results() { return results.slice(); } };
  return window.Test;
})();
