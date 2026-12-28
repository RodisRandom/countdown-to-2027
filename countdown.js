//countdown function

function liveClock(){

    const dataNow = new Date();
    const hours = String(dataNow.getHours()).padStart(2, 0);
    const minutes = String(dataNow.getMinutes()).padStart(2, 0);
    const seconds = String(dataNow.getSeconds()).padStart(2, 0);

    const finalString = `${hours}:${minutes}:${seconds}`;
    const something = document.getElementsByClassName(`clockTo2027`);
    
    for(const some of something){
        some.textContent = finalString;
    }
}

liveClock();
setInterval(liveClock, 1000);

function howMuchLeft(){

    const now = new Date();
    const now2 = new Date(2027, 0, 1, 0, 0, 0);
    const final = now2 - now;

    const something2 = document.getElementsByClassName(`description`);
    const something3 = document.getElementsByClassName(`priorTo2027`);
    const something4 = document.getElementsByClassName(`cardTo2027`);

    if(final <= 0){
        for(const el of something2){
            el.textContent = `HAPPY NEW YEAR 2027`
        }

        for(const el of something4){
            el.style.backgroundImage = 'url("images/happy-new-year-2027-wallpaper-fireworks-city-hd-aadoo.in.jpg")'
            el.style.backgroundPosition = `center`
            el.style.backgroundSize = `100%`
        }
        return;
    }

    const hoursLeft = Math.floor(final / (1000 * 60 * 60));
    const finalString = `${hoursLeft} HOURS LEFT`;

    for(const el of something3){
        el.textContent = finalString;
    }
}

howMuchLeft();
setInterval(howMuchLeft, 1000);