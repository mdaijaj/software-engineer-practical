class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}


var isPalindrome = function(head) {

    //1. find middle of ll
    let slow = head;
    let fast = head;
    while(fast != null && fast.next != null){
        slow= slow.next;
        fast= fast.next.next;
    }

    //2. reverse second half 
    let current= slow;
    let prev= null;
    while(current != null){
        let next= current.next;
        current.next = prev;
        prev = current;
        current = next;
    }


    // 3. Compare first half and reversed second half
    let left=head;
    let right= prev
    while(right != null){
        if(left.val !== right.val){
            return false
        }

        left= left.next;
        right= right.next;
    }

    return true;
};



// create linklist
let node1 = new ListNode(1);
let node2 = new ListNode(2);
let node3 = new ListNode(3);
let node4 = new ListNode(1);

// linking
node1.next = node2;
node2.next = node3;
node3.next = node4;

// main head linking
let head = node1;
let result = isPalindrome(head)

// print linklist
let current = result;
console.log("result", result)


// logic:-
