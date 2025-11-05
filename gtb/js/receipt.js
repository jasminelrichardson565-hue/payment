const senderName = document.querySelector('.sender-name');
const ampm = document.querySelector('.ampm');
const receiverName = document.querySelectorAll('.receiver-name');
const receiverNum = document.querySelector('.receiver-num');
const receiverBank = document.querySelectorAll('.receiver-bank');
const amount = document.querySelector('.amount');
const amountText = document.querySelector('.amount-in-words');
const month = document.querySelector('.month');
const date = document.querySelector('.date');
const year = document.querySelector('.year');
const narration = document.querySelector('.narration');
const time = document.querySelector('.time');

senderName.innerHTML=`${localStorage.getItem('senderName').toUpperCase()}`;
receiverNum.innerHTML=`${localStorage.getItem('receiverNo')}`;
amount.innerHTML=`${Number(localStorage.getItem('amount')).toLocaleString()}.00`;
amountText.innerHTML=`${localStorage.getItem('amountText').toUpperCase()}`;
narration.innerHTML=`${localStorage.getItem('narration').toUpperCase()}`
time.innerHTML=`${localStorage.getItem('time')}`;

receiverName.forEach((elements) => {
    elements.innerHTML=`${localStorage.getItem('receiverName').toUpperCase()}`;
});

const bank = localStorage.getItem('receiverBank');
receiverBank.forEach((element) => {
    
    if(bank === 'access-bank') {
        element.innerHTML=`ACCESS BANK PLC`;
    
    } else if (bank === 'eco-bank') {
        element.innerHTML=`ECOBANK NIGERIA PLC`;
    
    } else if (bank === 'fcmb-bank') {
        element.innerHTML=`FCMB MFB`;
    
    } else if (bank === 'fairmoney') {
        element.innerHTML=`FAIRMONEY MFB`;
    
    } else if (bank === 'fidelity-bank') {
        element.innerHTML=`FIDELITY BANK`;
    
    } else if (bank === 'first-bank') {
        element.innerHTML=`FIRST BANK OF NIGERIA PLC`;
    
    } else if (bank === 'gtbank') {
        element.innerHTML=`GUARANTY TRUST BANK PLC`;
    
    } else if (bank === 'keystone-bank') {
        element.innerHTML=`KEYSTONE BANK PLC`;
    
    } else if (bank === 'kuda-bank') {
        element.innerHTML=`KUDA MFB`;
    
    } else if (bank === 'moniepoint') {
        element.innerHTML=`MONIE POINT`;
    
    } else if (bank === 'opay') {
        element.innerHTML=`OPAY LIMITED`;
    
    } else if (bank === 'paga-bank') {
        element.innerHTML=`PAGA`;
    
    } else if (bank === 'palmpay') {
        element.innerHTML=`PALMPAY`;
    
    } else if (bank === 'polaris-bank') {
        element.innerHTML=`POLARIS BANK PLC`;
    
    } else if (bank === 'stanbic-bank') {
        element.innerHTML=`STANBIC-IBTC BANK PLC`;
    
    } else if (bank === 'union-bank') {
        element.innerHTML=`UNION BANK OF NIGERIA`;
    
    } else if (bank === 'uba-bank') {
        element.innerHTML=`UNITED BANK OF AFRICA PLC`;
    
    } else if (bank === 'unity-bank') {
        element.innerHTML=`UNITY BANK PLC`;
    
    } else if (bank === 'wema-bank') {
        element.innerHTML=`WEMA BANK PLC`;
    
    } else if (bank === 'zenith-bank') {
        element.innerHTML=`ZENITH BANK PLC`;
    
    };
})
    

//FOR MONTH

const monthStored = localStorage.getItem('month');

if(monthStored === 'jan') {
    month.innerHTML=`01`;

} else if (monthStored === 'feb') {
    month.innerHTML=`02`;

} else if (monthStored === 'mar') {
    month.innerHTML=`03`;

} else if (monthStored === 'apr') {
    month.innerHTML=`04`;

} else if (monthStored === 'may') {
    month.innerHTML=`05`;

} else if (monthStored=== 'jun') {
    month.innerHTML=`06`;

} else if (monthStored=== 'jul') {
    month.innerHTML=`07`;

} else if (monthStored === 'aug') {
    month.innerHTML=`08`;

} else if (monthStored === 'sep') {
    month.innerHTML=`09`;

} else if (monthStored === 'oct') {
    month.innerHTML=`10`;

} else if (monthStored=== 'nov') {
    month.innerHTML=`11`;

} else if (monthStored === 'dec') {
    month.innerHTML=`12`;

};

//FOR DATE

const dateStored = localStorage.getItem('date');

if(dateStored === '1') {
    date.innerHTML='1';

} else if (dateStored === '2') {
    date.innerHTML=`2`;

} else if (dateStored === '3') {
    date.innerHTML=`3`;

} else if (dateStored === '4') {
    date.innerHTML=`4`;

} else if (dateStored === '5') {
    date.innerHTML=`5`;

} else if (dateStored === '6') {
    date.innerHTML=`6`;

} else if (dateStored === '7') {
    date.innerHTML=`7`;

} else if (dateStored === '8') {
    date.innerHTML=`8`;

} else if (dateStored === '9') {
    date.innerHTML=`9`;

} else if (dateStored === '10') {
    date.innerHTML=`10`;

} else if (dateStored === '11') {
    date.innerHTML=`11`;

} else if (dateStored === '12') {
    date.innerHTML=`12`;

} else if (dateStored === '13') {
    date.innerHTML=`13`;

} else if (dateStored === '14') {
    date.innerHTML=`14`;

} else if (dateStored === '15') {
    date.innerHTML=`15`;

} else if (dateStored === '16') {
    date.innerHTML=`16`;

} else if (dateStored === '17') {
    date.innerHTML=`17`;

} else if (dateStored === '18') {
    date.innerHTML=`18`;

} else if (dateStored === '19') {
    date.innerHTML=`19`;

} else if (dateStored === '20') {
    date.innerHTML=`20`;

} else if (dateStored === '21') {
    date.innerHTML=`21`;

} else if (dateStored === '22') {
    date.innerHTML=`22`;

} else if (dateStored === '23') {
    date.innerHTML=`23`;

} else if (dateStored === '24') {
    date.innerHTML=`24`;

} else if (dateStored === '25') {
    date.innerHTML=`25`;

} else if (dateStored=== '26') {
    date.innerHTML=`26`;

} else if (dateStored === '27') {
    date.innerHTML=`27`;

} else if (dateStored === '28') {
    date.innerHTML='28';

} else if (dateStored === '29') {
    date.innerHTML=`29`;

} else if (dateStored === '30') {
    date.innerHTML=`30`;

} else if (dateStored === '31') {
    date.innerHTML=`31`;
};

//FOR YEAR

const yearStored = localStorage.getItem('year');

if(yearStored === '2020') {
    year.innerHTML=`2020`;

} else if (yearStored === '2021') {
    year.innerHTML=`2021`;

} else if (yearStored === '2022') {
    year.innerHTML=`2022`;

} else if (yearStored === '2023') {
    year.innerHTML=`2023`;

} else if (yearStored === '2024') {
    year.innerHTML=`2024`;

} else if (yearStored === '2025') {
    year.innerHTML=`2025`;

};

//FOR AMPM

const ampmStored = localStorage.getItem('ampm');

if(ampmStored === 'am') {
    ampm.innerHTML=`AM`;

} else if (ampmStored === 'pm') {
    ampm.innerHTML=`PM`;

};



const refe = document.querySelectorAll('.ref');
refe.forEach((elementss) => {
    elementss.innerHTML = create_random_string(30);

    function create_random_string(string_length) {
      var random_string = '';
      var characters = '1234567890';
      for (var i = 0; i < string_length; i++) { 
        random_string += characters.charAt(Math.floor(Math.random() * characters.length));
      }
      return random_string;
    };
})