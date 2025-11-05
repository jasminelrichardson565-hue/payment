const form = document.querySelector('form');
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const zelleAmount = document.querySelector('.zelle-amount').value;
    const zelleReceiver = document.querySelector('.zelle-receiver-name').value;
    const zelleEmail = document.querySelector('.zelle-receiver-email').value;
    const zelleNumber = document.querySelector('.zelle-receiver-number').value;


    localStorage.setItem('zelleAmount', zelleAmount);
    localStorage.setItem('zelleReceiver', zelleReceiver);
    localStorage.setItem('zelleEmail', zelleEmail);
    localStorage.setItem('zelleNumber', zelleNumber);

    document.querySelector('.loading-access').style.display= "block"

        setInterval(() => {
            window.location.href = 'receipt.html';
            document.querySelector('.loading-access').style.display= "none"
        },5000);
}); 