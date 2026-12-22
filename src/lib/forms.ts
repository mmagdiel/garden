/** Shows the answer of each form once its fields are valid.
    LAYOUT ONLY: no data leaves the page. To connect it, send `new FormData(form)` where marked
    and show the message only if the server confirms, so no contact is ever lost. */
export function mountForms() {
  document.querySelectorAll<HTMLElement>('[data-form]').forEach(shell => {
    const form = shell.querySelector('form')!;
    const status = shell.querySelector<HTMLElement>('[data-form-status]')!;
    if (form.dataset.mounted) return;
    form.dataset.mounted = '';
    form.addEventListener('submit', event => {
      event.preventDefault();
      // TODO: send the data here.
      status.append(status.querySelector('template')!.content.cloneNode(true));
      form.hidden = true;
      status.focus();
    });
  });
}
