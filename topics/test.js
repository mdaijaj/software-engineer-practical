// //4 sorting merge two arr
// var mergeTwoLists = function (list1, list2) {

//     let arr = []
//     for (var i = 0; i < list2.length; i++) {
//         if (list1[i] < list2[i]) {
//             arr.push(list1[i])
//         }
//         else if (list1[i] == list2[i]) {
//             arr.push(list1[i])
//         }
//         arr.push(list2[i])
//     }
//     // console.log("aijaj", arr)
//     // // Output: [1,1,2,3,4,4]
// }
// let list1 = [1, 2, 4]
// let list2 = [1, 3, 4]
// // mergeTwoLists(list1, list2)

function isAnagram(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
 
    let newObj = {};
 
    for (let char of str1) {
        newObj[char] = (newObj[char] || 0) + 1;
    }
 
    for (let char of str2) {
        if (!newObj[char]) {
            return false;
        }
 
        newObj[char]--;
    }
 
    return true;
}
 
 
var groupAnagrams = function(strs) {
    let main_arr = [];
    let visited = new Array(strs.length).fill(false);
 
    for (let i = 0; i < strs.length; i++) {
 
        if (visited[i]) {
            continue;
        }
 
        let arr = [strs[i]];
        visited[i] = true;
 
        for (let j = i + 1; j < strs.length; j++) {
 
            if (!visited[j] && isAnagram(strs[i], strs[j])) {
                arr.push(strs[j]);
                visited[j] = true;
            }
        }
 
        main_arr.push(arr);
    }
 
    return main_arr;
};
 
 
let strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
 
console.log(groupAnagrams(strs));


