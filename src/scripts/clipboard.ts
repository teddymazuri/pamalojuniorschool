export function initClipboard(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('.copy-btn');
  const toast = document.getElementById('copy-toast');
  const toastText = document.getElementById('copy-toast-text');

  if (!toast || !toastText) return;
  let toastTimer: number | undefined;

  const showToast = (message: string): void => {
    toastText.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('flex');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('flex');
    }, 3000);
  };

  const copy = async (text: string): Promise<boolean> => {
    // Modern API first
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // fall through to fallback
      }
    }
    // Fallback for http / older browsers / iframes
    const input = document.createElement('input');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'absolute';
    input.style.left = '-9999px';
    document.body.appendChild(input);
    input.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(input);
    return ok;
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      const message = btn.dataset.copyMessage || 'Copied to clipboard!';
      const ok = await copy(text);
      showToast(ok ? message : `Copy failed — ${text}`);
    });
  });
}