const EMAIL = 'ilokaharrisonarinze@gmail.com';
const formsWithSubmitHandler = new WeakSet();

const escapeHtml = (value) => {
    return (value || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
};

const createModalAndToast = () => {
    if (document.getElementById('contact-modal')) return;

    const toast = document.createElement('div');
    toast.id = 'portfolio-toast';
    toast.className = 'portfolio-toast';
    toast.innerHTML = '<i class="ri-checkbox-circle-fill"></i> <span id="toast-message">Notification</span>';

    const modal = document.createElement('div');
    modal.id = 'contact-modal';
    modal.className = 'contact-modal-overlay';
    modal.innerHTML = `
        <div class="contact-modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
            <button class="modal-close-btn" id="modal-close" aria-label="Close Modal">
                <i class="ri-close-line"></i>
            </button>
            <div class="modal-header">
                <div class="modal-icon"><i class="ri-mail-send-fill"></i></div>
                <h3 id="modal-heading">Get in Touch</h3>
                <p>Your message will be sent directly to ${EMAIL}.</p>
            </div>
            <form class="quick-message-form" id="quick-message-form">
                <div class="input-group">
                    <label for="msg-name">Your Name</label>
                    <input type="text" id="msg-name" placeholder="Harrison Developer" required>
                </div>
                <div class="input-group">
                    <label for="msg-email">Your Email</label>
                    <input type="email" id="msg-email" placeholder="name@example.com" required>
                </div>
                <div class="input-group">
                    <label for="msg-text">Your Message</label>
                    <textarea id="msg-text" rows="4" placeholder="Tell me about your project or inquiry..." required></textarea>
                </div>
                <button type="submit" class="send-msg-btn">
                    <i class="ri-send-plane-fill"></i> Send Message
                </button>
            </form>
        </div>
    `;

    document.body.append(toast, modal);
};

const showToast = (message) => {
    const toast = document.getElementById('portfolio-toast');
    const toastMessage = document.getElementById('toast-message');
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
};

const resetQuickForm = () => {
    const form = document.getElementById('quick-message-form');
    if (!form) return;

    form.innerHTML = `
        <div class="input-group">
            <label for="msg-name">Your Name</label>
            <input type="text" id="msg-name" placeholder="Harrison Developer" required>
        </div>
        <div class="input-group">
            <label for="msg-email">Your Email</label>
            <input type="email" id="msg-email" placeholder="name@example.com" required>
        </div>
        <div class="input-group">
            <label for="msg-text">Your Message</label>
            <textarea id="msg-text" rows="4" placeholder="Tell me about your project or inquiry..." required></textarea>
        </div>
        <button type="submit" class="send-msg-btn">
            <i class="ri-send-plane-fill"></i> Send Message
        </button>
    `;
    attachQuickFormSubmit();
};

const attachQuickFormSubmit = () => {
    const form = document.getElementById('quick-message-form');
    if (!form || formsWithSubmitHandler.has(form)) return;
    formsWithSubmitHandler.add(form);

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('msg-name')?.value.trim() || '';
        const email = document.getElementById('msg-email')?.value.trim() || '';
        const message = document.getElementById('msg-text')?.value.trim() || '';
        const submitButton = form.querySelector('.send-msg-btn');

        if (!name || !email || !message) return;

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="ri-loader-4-line spin-icon"></i> Sending Message...';
        }

        fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                message,
                _subject: `New Portfolio Contact from ${name}`
            })
        }).then(async (response) => {
            if (!response.ok) {
                throw new Error(`Contact request failed with status ${response.status}.`);
            }

            const result = await response.json();
            if (result.success !== true && result.success !== 'true') {
                throw new Error(result.message || 'The contact service rejected the message.');
            }

            showToast('Message delivered successfully!');
            form.innerHTML = `
                <div class="send-success-box">
                    <div class="success-icon"><i class="ri-checkbox-circle-fill"></i></div>
                    <h4>Message Sent!</h4>
                    <p>Thank you, <strong>${escapeHtml(name)}</strong>. Your message has been sent directly to ${EMAIL}.</p>
                    <button id="send-another-btn" class="send-another-btn" type="button">
                        <i class="ri-refresh-line"></i> Send Another Message
                    </button>
                </div>
            `;
            document.getElementById('send-another-btn')?.addEventListener('click', resetQuickForm);
        }).catch((error) => {
            console.error('Unable to send contact message.', error);
            showToast('Unable to send message. Please try again.');
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.innerHTML = '<i class="ri-send-plane-fill"></i> Send Message';
            }
        });
    });
};

export function initializeContact() {
    createModalAndToast();
    attachQuickFormSubmit();

    const modal = document.getElementById('contact-modal');
    const closeModal = () => {
        modal?.classList.remove('active');
        document.body.style.overflow = '';
    };

    const openModal = (event) => {
        event.preventDefault();
        if (!modal) return;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => document.getElementById('msg-name')?.focus(), 100);
    };

    document.getElementById('modal-close')?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal?.classList.contains('active')) {
            closeModal();
        }
    });

    document.querySelectorAll('.email-trigger, a[href^="mailto:"]').forEach((element) => {
        element.addEventListener('click', openModal);
    });
}
