function generateTimeSlots(startTime, endTime, interval) {
    const result = [];
    let [sh, sm] = startTime.split(":").map(Number);
    let [eh, em] = endTime.split(":").map(Number);
    console.log(sh, sm)
    console.log(eh, em)

    let start = sh * 60 + sm;  //hours to minutes
    let end = eh * 60 + em;  //hours to minutes
    console.log(start, end);

    if (interval <= 0 || start >= end) {
        return "Invalid input";
    }

    while (start < end) {
        let h = String(Math.floor(start / 60)).padStart(2, "0");
        let m = String(start % 60).padStart(2, "0");
        result.push(`${h}:${m}`);
        start += interval;
    }

    return result;
}

let startTime = "10:00";
let endTime = "17:00";
// console.log(generateTimeSlots(startTime, endTime, 30))




function secondArr(arr) {
    let max = arr[0];
    let secondMax = arr[0];
    if (arr.length <= 0) {
        return false
    }

    for (var i = 1; i < arr.length; i++) {
        if (max < arr[i]) {
            max = arr[i];
        }
        if (secondMax < arr[i] && arr[i] != max) {
            secondMax = arr[i]
        }
    }
    return secondMax
}

let arr = [1, 46, 6, 74, 67, 77, 67]
// console.log(secondArr(arr))



function removeDuplicate(arr) {
    let obj = {};
    for (var i of arr) {
        if () {

        }
    }
}