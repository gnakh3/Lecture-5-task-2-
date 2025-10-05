let timer = setInterval(() => {
    let time = new Date().toLocaleTimeString().split(' ')[0];
    console.log("Current time: " + time);
}, 1000);

setTimeout(() => {
    clearInterval(timer);
    console.log("Alarm ringing!");

    setTimeout(() => {
        console.log("The clock has stopped. Have a great day!");
    }, 5000);

}, 10000);
