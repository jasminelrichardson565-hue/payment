const firstClicked = document.querySelector('.first-receipt');
firstClicked.addEventListener('click', function(e) {
    e.preventDefault();

    document.querySelector('.loading-access').style.display="block";
    setInterval(() => {
        window.location.href="receipt-one/index.html";
        document.querySelector('.loading-access').style.display="none";
    },3000)
});

const secondClicked = document.querySelector('.second-receipt');
secondClicked.addEventListener('click', function(e) {
    e.preventDefault();

    document.querySelector('.loading-access').style.display="block";
    setInterval(() => {
        window.location.href="receipt-two/index.html";
        document.querySelector('.loading-access').style.display="none";
    },3000)
});

const thirdClicked = document.querySelector('.third-receipt');
thirdClicked.addEventListener('click', function(e) {
    e.preventDefault();

    document.querySelector('.loading-access').style.display="block";
    setInterval(() => {
        window.location.href="receipt-three/index.html";
        document.querySelector('.loading-access').style.display="none";
    },3000)
});

/*  */
/*  */

const accessClicked = document.querySelector('.access-bank');
accessClicked.addEventListener('click', function(e) {
    e.preventDefault();

    document.querySelector('.loading-access').style.display="block";
    setInterval(() => {
        window.location.href="access";
        document.querySelector('.loading-access').style.display="none";
    },3000)
});

const fidelityClicked = document.querySelector('.fidelity');
fidelityClicked.addEventListener('click', function(e) {
    e.preventDefault();

    document.querySelector('.loading-access').style.display="block";
    setInterval(() => {
        window.location.href="fidelity";
        document.querySelector('.loading-access').style.display="none";
    },3000)
});

const gtbClicked = document.querySelector('.gtb');
gtbClicked.addEventListener('click', function(e) {
    e.preventDefault();

    document.querySelector('.loading-access').style.display="block";
    setInterval(() => {
        window.location.href="gtb";
        document.querySelector('.loading-access').style.display="none";
    },3000)
});