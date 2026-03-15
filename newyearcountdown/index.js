const dayss = document.getElementById("day")
const hourss = document.getElementById("hour")
const minutess = document.getElementById("minute")
const secondss = document.getElementById("second")

const newyeardate = new Date("Jan 1,2027 00:00:00").getTime()

updatecountdown()

function updatecountdown() {
    const now = new Date().getTime();
    const gap = newyeardate - now

    const second = 1000;
    const minute = 1000 * 60;
    const hour = minute * 60;
    const day = hour * 24;

    const d = Math.floor(gap / day)
    const h = Math.floor((gap % day) / hour);
    const m = Math.floor((gap % hour) / minute);
    const s = Math.floor((gap % minute) / second);

    dayss.innerText = d;
    hourss.innerText = h;
    minutess.innerText = m;
    secondss.innerText = s;

    setTimeout(updatecountdown, 1000)
}

