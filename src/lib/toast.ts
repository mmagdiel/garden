/** Floating message. Usage: toast('Link copied', 'success'). Errors do not close by themselves. */
type ToastType = 'success' | 'warning' | 'error' | 'info';

export function toast(message: string, type: ToastType = 'success') {
  const region = document.querySelector<HTMLElement>('[data-toasts]');
  const template = region?.querySelector<HTMLTemplateElement>(`template[data-type="${type}"]`);
  if (!region || !template) return;
  const el = (template.content.cloneNode(true) as DocumentFragment).firstElementChild as HTMLElement;
  el.querySelector('[data-message]')!.textContent = message;
  const close = () => el.remove();
  el.querySelector('button')!.addEventListener('click', close);
  const open = region.querySelectorAll('.alert');
  if (open.length >= 3) open[0].remove();
  region.append(el);
  if (type === 'error') return;
  let timer = setTimeout(close, 5000);
  el.addEventListener('pointerenter', () => clearTimeout(timer));
  el.addEventListener('pointerleave', () => { timer = setTimeout(close, 2500); });
}
