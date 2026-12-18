/**
 * Minimal progressive enhancement for the Contact & Consultation form:
 * - Prevents duplicate submit with clean loading indicator
 * - Provides click-to-copy feedback on official email
 */
export function initGunovaContactPage() {
    const form = document.querySelector('[data-contact-form]');
    if (!form) {
        return;
    }

    form.addEventListener('submit', (e) => {
        if (typeof form.checkValidity === 'function' && !form.checkValidity()) {
            return;
        }

        if (form.dataset.submitting === 'true') {
            e.preventDefault();
            return;
        }

        form.dataset.submitting = 'true';
        const btn = form.querySelector('[data-submit-btn]');
        const labelEl = btn?.querySelector('[data-submit-label]');
        const spinnerEl = btn?.querySelector('[data-submit-spinner]');

        if (btn) {
            btn.setAttribute('disabled', 'disabled');
            btn.classList.add('opacity-80', 'cursor-wait');
        }
        if (labelEl) {
            labelEl.textContent = 'Mengirim...';
        }
        if (spinnerEl) {
            spinnerEl.classList.remove('hidden');
        }
    });

    const copyBtns = document.querySelectorAll('[data-copy-email]');
    copyBtns.forEach((btn) => {
        btn.addEventListener('click', async () => {
            const email = btn.getAttribute('data-copy-email');
            const statusSpan = btn.querySelector('[data-copy-label]');
            if (!email || !navigator.clipboard) {
                return;
            }
            try {
                await navigator.clipboard.writeText(email);
                if (statusSpan) {
                    const original = statusSpan.textContent;
                    statusSpan.textContent = 'Tersalin';
                    window.setTimeout(() => {
                        statusSpan.textContent = original;
                    }, 2000);
                }
            } catch {
                // Silent fallback if clipboard is unavailable
            }
        });
    });
}
