let timer: number;

export function showToast(message: string) {
  const toast = document.getElementById('toast')!;
  toast.textContent = message;
  toast.classList.remove('hidden');
  window.clearTimeout(timer);
  timer = window.setTimeout(() => toast.classList.add('hidden'), 2600);
}
