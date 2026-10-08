/**
 * @param {string} s
 * @return {string[][]}
 */

function isPalindrom(part){
    let s2=part
    let reversed = s2.split("").reverse().join("");
    return reversed==part;
}

function getAllParts(s, partition, ans){
    if(s.length==0){
        ans.push([...partition])
        return;
    }

    for(let i=0; i<s.length; i++){
        let part=s.substr(0, i+1);
        if(isPalindrom(part)){
            partition.push(part)
            getAllParts(s.substr(i+1), partition, ans);
            partition.pop();
        }
    }
}

var partition = function(s) {
    let partition=[];
    let ans=[];
    getAllParts(s, partition, ans)
    return ans;
};