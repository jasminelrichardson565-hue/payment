const form = document.querySelector('form');
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const amount = document.querySelector('.gt-amount').value;
    const amountText = document.querySelector('.gt-amount-text').value;
    const senderName = document.querySelector('.gt-sender').value;
    const ampm = document.querySelector('.gt-ampm').value;
    const receiverName = document.querySelector('.gt-receiver').value;
    const receiverNo = document.querySelector('.gt-account-no').value;
    const receiverBank = document.querySelector('.gt-receiver-bank').value;
    const month = document.querySelector('.gt-month').value;
    const date = document.querySelector('.gt-date').value;
    const year = document.querySelector('.gt-year').value;
    const time = document.querySelector('.gt-time').value;
    const narration = document.querySelector('.gt-narration').value;

    localStorage.setItem('amount', amount);
    localStorage.setItem('amountText', amountText);
    localStorage.setItem('senderName', senderName);
    localStorage.setItem('ampm', ampm);
    localStorage.setItem('receiverName', receiverName);
    localStorage.setItem('receiverNo', receiverNo);
    localStorage.setItem('receiverBank', receiverBank);
    localStorage.setItem('year', year);
    localStorage.setItem('month', month);
    localStorage.setItem('date', date)
    localStorage.setItem('time', time);
    localStorage.setItem('narration', narration);
    
    document.querySelector('.loading-access').style.display= "block";

    setInterval(() => {
        window.location.href = "receipt2.html";
        document.querySelector('.loading-access').style.display= "none";
    },5000);

});