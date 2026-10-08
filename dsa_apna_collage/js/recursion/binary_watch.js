/**
Example 1:

Input: turnedOn = 1
Output: ["0:01","0:02","0:04","0:08","0:16","0:32","1:00","2:00","4:00","8:00"]
 */
var readBinaryWatch = function(turnedOn) {
    let result=[];

    function countBit(num){
        return num.toString(2).split("1").length-1
    }

    for(let hour=0; hour < 12; hour++){
        for (let min=0; min < 60; min++){
            let hourCount=countBit(hour);
            let minCount= countBit(min);
            if(hourCount + minCount == turnedOn){
                let time=hour + ":" + String(min).padStart(2, "0");
                result.push(time) 
            }
        }
    }
    return result;
};