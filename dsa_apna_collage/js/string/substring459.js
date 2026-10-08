var repeatedSubstringPattern = function(s) {
    let result=s+s;
    result = result.slice(1, -1);
    if(result.includes(s)){
        return true
    }else{
        return false;
    }
};