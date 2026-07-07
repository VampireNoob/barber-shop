const items = document.querySelectorAll('.item');

function removeFocus() {
    items.forEach(item => {
        item.classList.remove('selected');
    });
}

items.forEach(item => {
    item.addEventListener('mouseover', () => {
        removeFocus();
        item.classList.add('selected');
    });
});

function openingCountdown() {
    const openingDate = new Date('September 13, 2027 10:00');
    const now = new Date();
    const diff = openingDate - now;

    document.querySelector('.containerOne').style.display = 'flex';

    const msInSecond = 1000;
    const msInMinute = 60 * 1000;
    const msInHour = 60 * 60 * 1000;
    const msInDay = 24 * 60 * 60 * 1000;

    const displayDay = Math.floor(diff/msInDay);
        document.querySelector('.days').textContent = displayDay;
        if(displayDay === 1) {
            document.querySelector('.days-text').textContent = 'TAG'
        }
        else {
            document.querySelector('.days-text').textContent = 'TAGE'
        }
    const displayHour = Math.floor((diff%msInDay)/msInHour);
        document.querySelector('.hours').textContent = displayHour;
        if(displayHour === 1) {
            document.querySelector('.hours-text').textContent = 'STUNDE'
        }
        else {
            document.querySelector('.hours-text').textContent = 'STUNDEN'
        }
    const displayMinute = Math.floor((diff%msInHour)/msInMinute);
        document.querySelector('.minutes').textContent = displayMinute;
        if(displayMinute === 1) {
            document.querySelector('.minutes-text').textContent = 'MINUTE'
        }
        else {
            document.querySelector('.minutes-text').textContent = 'MINUTEN'
        }
    const displaySecond = Math.floor((diff%msInMinute)/msInSecond);
        document.querySelector('.seconds').textContent = displaySecond;
            if(displaySecond === 1) {
                document.querySelector('.seconds-text').textContent = 'SEKUNDE'
            }
            else {
                document.querySelector('.seconds-text').textContent = 'SEKUNDEN'
            }
    
    if(diff <= 0) {
        document.querySelector('.days').textContent = 0;
        document.querySelector('.hours').textContent = 0;
        document.querySelector('.minutes').textContent = 0;
        document.querySelector('.seconds').textContent = 0;
    clearInterval(timerID);
    openingNow();
    document.querySelector('.containerOne').style.display = 'none'
    }
}
let timerID = setInterval(openingCountdown, 1000);

function openingNow() {
    const heading = document.querySelector('h1');
    heading.textContent = 'Wir haben Geöffnet!';
    heading.classList.add('opening');
}