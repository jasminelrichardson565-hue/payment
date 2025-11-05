document.addEventListener('DOMContentLoaded', () => {
    const zelleNameEls = document.querySelectorAll('.js-zelle-receiver');
    const zelleAmount = document.querySelector('.js-zelle-amount');
    const zelleEmail = document.querySelector('.js-zelle-email');
    const zelleNumber = document.querySelector('#js-zelle-number');
    const iconedEl = document.querySelector('.iconed'); 
    const refEl = document.querySelector('.js-ref'); 

    const receiverName = localStorage.getItem('zelleReceiver') || '';
    const receiverAmount = Number(localStorage.getItem('zelleAmount') || 0);
    const receiverEmail = localStorage.getItem('zelleEmail');
    const receiverNumber = localStorage.getItem('zelleNumber') || '';

    zelleEmail.innerHTML = receiverEmail;
    zelleNumber.innerHTML = receiverNumber;

    zelleNameEls.forEach(el => {
        el.innerHTML = receiverName;
    });

    zelleAmount.innerHTML = `$${receiverAmount.toLocaleString()}.00`;

    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let randomID = '';
    for (let i = 0; i < 9; i++) {
    randomID += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    if (refEl) {
    refEl.innerHTML = randomID;
    }

    let initials = '';
    if (receiverName.trim()) {
        const nameParts = receiverName.trim().split(/\s+/);
        if (nameParts.length >= 2) {
            initials = nameParts[0][0] + nameParts[nameParts.length - 1][0];
        } else {
            initials = nameParts[0][0];
        }
        initials = initials.toUpperCase();
    }
    if (iconedEl) {
        iconedEl.innerHTML = initials;
    }

    console.log({ iconedEl, refEl, zelleEmail });
});
