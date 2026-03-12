

let count = 0;
function getData() {
    console.log("feting datas", count)
    count += 1
}

//debouncing
function myDebounce(callback, delay) {  //debounce
    let timer;
    return function (...args) {
        if (timer) {
            clearTimeout(timer)    //when while search user before getting data user type agian then clear time again search .
        }
        timer = setTimeout(() => {
            return callback()
        }, delay)
    }
}
const betterFunction = myDebounce(getData, 1000);





//Throttling  
function myThottle(newFun, delay) {
    return function (...args) {
        document.getElementById("myId").disabled = true;
        setTimeout(() => {
            newFun()
        }, delay)
    }
}

const newfunction = myThottle(() => {
    document.getElementById("myId").disabled = false;
    console.log("User clicked ...")
}, 5000)






function generateTimeSlots(startTime, endTime, interval) {
    const result = [];

    let [startH, startM] = startTime.split(":").map(Number);
    let [endH, endM] = endTime.split(":").map(Number);

    let start = startH * 60 + startM;
    let end = endH * 60 + endM;

    for (let time = start; time < end; time += interval) {
        let h = Math.floor(time / 60);
        let m = time % 60;

        let formatted = String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
        result.push(formatted);
    }

    return result;
}
let startTime, endTime, interval
console.log(generateTimeSlots("08:00", "12:00", 30));
// [
//  '08:00', '08:30',
//  '09:00', '09:30',
//  '10:00', '10:30',
//  '11:00', '11:30'
// ]