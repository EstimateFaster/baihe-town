/* 触屏补充：双击桌面图标打开、长按弹出右键菜单 */
(() => {
  const coarse = window.matchMedia && window.matchMedia('(pointer:coarse)').matches;
  if (!coarse) return;
  let lastTap = 0, pressTimer = null, longPressed = false;
  document.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch') return;
    const icon = e.target.closest && e.target.closest('.desktop-icon');
    if (!icon) return;
    longPressed = false;
    pressTimer = setTimeout(() => {
      longPressed = true;
      icon.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: e.clientX, clientY: e.clientY, button: 2 }));
    }, 560);
  }, true);
  const cancel = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };
  document.addEventListener('pointerup', e => {
    if (e.pointerType !== 'touch') return;
    cancel();
    const icon = e.target.closest && e.target.closest('.desktop-icon');
    if (!icon || longPressed) return;
    const now = Date.now();
    if (now - lastTap < 420) {
      lastTap = 0;
      icon.dispatchEvent(new MouseEvent('dblclick', { bubbles: true, cancelable: true, clientX: e.clientX, clientY: e.clientY }));
    } else lastTap = now;
  }, true);
  document.addEventListener('pointercancel', cancel, true);
  document.addEventListener('pointermove', e => { if (e.pointerType === 'touch') cancel(); }, true);
})();
