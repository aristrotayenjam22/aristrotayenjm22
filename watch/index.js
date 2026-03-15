const hourhand = document.querySelector(".hour");
const minutehand = document.querySelector(".minute");
const secondhand = document.querySelector(".second");



function updateclock() {
    const currentdate = new Date();
    setTimeout(updateclock, 1000);
    const hour = currentdate.getHours();
    const minute = currentdate.getMinutes();
    const second = currentdate.getSeconds();
    const hourdeg = (hour / 12) * 360;
    hourhand.style.transform = `rotate(${hourdeg}deg)`;
    const minutedeg = (minute / 60) * 360;
    minutehand.style.transform = `rotate(${minutedeg}deg)`;
    const secondeg = (second / 60) * 360;
    secondhand.style.transform = `rotate(${secondeg}deg)`;
}

setInterval(updateclock, 1000);
