const form = document.querySelector('form');
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const amount = document.querySelector('.access-amount').value;
    const senderName = document.querySelector('.access-sender').value;
    const receiverName = document.querySelector('.access-receiver').value;
    const receiverNo = document.querySelector('.access-account-no').value;
    const receiverBank = document.querySelector('.access-receiver-bank').value;
    const narration = document.querySelector('.access-narration').value;
    const date = document.querySelector('.access-date').value;
    const time = document.querySelector('.access-time').value;

    localStorage.setItem('amount', amount);
    localStorage.setItem('senderName', senderName);
    localStorage.setItem('receiverName', receiverName);
    localStorage.setItem('receiverNo', receiverNo);
    localStorage.setItem('receiverBank', receiverBank);
    localStorage.setItem('narration', narration);
    localStorage.setItem('date', date);
    localStorage.setItem('time', time);

    document.querySelector('.loading-access').style.display= "block"

    setInterval(() => {
        window.location.href = "receipt.html";
        document.querySelector('.loading-access').style.display= "none"
    },5000);

});