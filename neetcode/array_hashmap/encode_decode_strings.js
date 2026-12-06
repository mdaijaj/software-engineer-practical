    function encode(strs) {
      let str=""
      for(let item of strs){
        str+= item.length + "#" +item
      }
      return str;
    }
 
    function decode(str) {
        let res = [];
        while (str.length > 0) {
            let index = str.indexOf("#");
            let len = Number(str.slice(0, index));  // Get the length of the next string
            res.push(str.slice(index + 1, index + 1 + len)); // Extract the string using the length
            str = str.slice(index + 1 + len); // Update the string to remove the processed part
        }
        return res;
    }
    let strs = ["hello", "world", "Aijaj"]
    let result=encode(strs)
    decode(result)

    // Output: ["hello", "world", "Aijaj"]