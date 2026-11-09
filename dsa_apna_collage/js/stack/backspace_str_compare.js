
var backspaceCompare = function(s, t) {
    let s_stack=[];
    let t_stack=[];

    // Process string s
    for(let i=0; i<s.length; i++){
        if(s[i]=="#"){
            if(s_stack.length>0){
                s_stack.pop();
            }
        }
        else{
            s_stack.push(s[i])
        }
    }

    // Process string t
    for(let i=0; i<t.length; i++){
        if(t[i]=="#"){
            if(t_stack.length>0){
                t_stack.pop();
            }
        }
        else{
            t_stack.push(t[i])
        }
    }
    
    return s_stack.join("") === t_stack.join("");
};

let s = "ab#c", t = "ad#c"
console.log(backspaceCompare(s, t))

