export function initializeImageLightbox() {
    document.querySelectorAll('.fullscreen-trigger').forEach((trigger) => {
        trigger.addEventListener('click', () => {
            const image = trigger.querySelector('img');
            const imageSource = image ? image.src : 'images/profile.png';

            const lightbox = document.createElement('div');
            lightbox.className = 'contact-modal-overlay active';
            lightbox.style.zIndex = '10001';
            lightbox.innerHTML = `
                <div style="position:relative; max-width:92vw; max-height:90vh; text-align:center;">
                    <button id="lb-close" style="position:absolute; top:-45px; right:0; background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2); width:38px; height:38px; border-radius:50%; color:#fff; font-size:22px; cursor:pointer; display:flex; align-items:center; justify-content:center;">
                        <i class="ri-close-line"></i>
                    </button>
                    <img src="${imageSource}" style="max-width:100%; max-height:85vh; border-radius:20px; box-shadow:0 30px 80px rgba(0,0,0,0.9); border:1px solid rgba(255,255,255,0.15);">
                </div>
            `;

            document.body.appendChild(lightbox);
            document.body.style.overflow = 'hidden';

            const closeLightbox = () => {
                lightbox.remove();
                document.body.style.overflow = '';
            };

            lightbox.querySelector('#lb-close')?.addEventListener('click', closeLightbox);
            lightbox.addEventListener('click', (event) => {
                if (event.target === lightbox) closeLightbox();
            });
        });
    });
}
