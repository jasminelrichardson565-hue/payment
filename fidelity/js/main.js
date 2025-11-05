const form = document.querySelector('form');
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const amount = document.querySelector('.fidelity-amount').value;
    const senderName = document.querySelector('.fidelity-sender').value;
    const senderNum = document.querySelector('.fidelity-sender-no').value;
    const receiverName = document.querySelector('.fidelity-receiver').value;
    const receiverNo = document.querySelector('.fidelity-account-no').value;
    const receiverBank = document.querySelector('.fidelity-receiver-bank').value;
    const month = document.querySelector('.fidelity-month').value;
    const date = document.querySelector('.fidelity-date').value;
    const year = document.querySelector('.fidelity-year').value;
    const time = document.querySelector('.fidelity-time').value;
    const ampm = document.querySelector('.fidelity-ampm').value;

    localStorage.setItem('amount', amount);
    localStorage.setItem('senderName', senderName);
    localStorage.setItem('senderNum', senderNum);
    localStorage.setItem('receiverName', receiverName);
    localStorage.setItem('receiverNo', receiverNo);
    localStorage.setItem('receiverBank', receiverBank);
    localStorage.setItem('year', year);
    localStorage.setItem('month', month);
    localStorage.setItem('date', date)
    localStorage.setItem('time', time);
    localStorage.setItem('ampm', ampm)
    
    document.querySelector('.loading-access').style.display= "block"

    setInterval(() => {
        window.location.href = "receipt.html";
        document.querySelector('.loading-access').style.display= "none"
    },5000);

});