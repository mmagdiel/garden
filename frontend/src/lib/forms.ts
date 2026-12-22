/** Sends each form to its PocketBase collection. The thank you message shows only when the server
    confirms; if anything fails, the form keeps what the visitor wrote and says how to reach Magdiel. */
export function mountForms() {
  document.querySelectorAll<HTMLElement>('[data-form]').forEach(shell => {
    const form = shell.querySelector('form')!;
    const status = shell.querySelector<HTMLElement>('[data-form-status]')!;
    if (form.dataset.mounted) return;
    form.dataset.mounted = '';

    const say = (result: 'success' | 'error') => {
      const template = shell.querySelector<HTMLTemplateElement>(`template[data-result="${result}"]`)!;
      status.replaceChildren(template.content.cloneNode(true));
    };
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const button = form.querySelector<HTMLElement>('[type="submit"]')!;
      if (button.getAttribute('aria-busy') === 'true') return;
      button.setAttribute('aria-busy', 'true');
      status.replaceChildren();
      const sent = await send(shell.dataset.form!, form);
      button.removeAttribute('aria-busy');
      say(sent ? 'success' : 'error');
      if (sent) {
        form.hidden = true;
        status.focus();
      }
    });
  });
}

async function send(collection: string, form: HTMLFormElement) {
  const data = { ...Object.fromEntries(new FormData(form)), lang: document.documentElement.lang, page: location.pathname };
  try {
    const response = await fetch(`/api/collections/${collection}/records`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
