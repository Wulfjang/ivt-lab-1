document.addEventListener('DOMContentLoaded', () => {
    const galleryImages = document.querySelectorAll('.gallery-grid img');

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            // Проверяем, нет ли уже открытого окна
            if (document.querySelector('.image-popup')) return;

            const popup = document.createElement('div');
            popup.classList.add('image-popup');

            const popupImg = document.createElement('img');
            popupImg.src = img.src;
            popupImg.alt = img.alt;

            const closeBtn = document.createElement('div');
            closeBtn.classList.add('image-popup-close');
            closeBtn.innerHTML = '×';

            closeBtn.addEventListener('click', () => {
                popup.classList.remove('show');
                setTimeout(() => popup.remove(), 300);
            });

            popup.appendChild(popupImg);
            popup.appendChild(closeBtn);
            document.body.appendChild(popup);

            setTimeout(() => popup.classList.add('show'), 10);
        });
    });
});