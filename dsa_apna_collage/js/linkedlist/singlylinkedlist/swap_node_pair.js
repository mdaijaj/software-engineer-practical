class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

var swapPairs = function(head) {
    
    // base case
    if(head == null || head.next == null){
        return head;
    }
    let first= head;
    let second= head.next;
    let prev= null;

    while (first != null && second != null) {
        third= second.next;
        second.next = first;
        first.next = third;

        // edge case
        if(prev != null){
            prev.next = second;
        }else{
            head = second;
        }

        // updation for next iteration
        prev= first;
        first = third;

        // edge case
        if(third != null){
            second= third.next;
        }else{
            second= null;
        }
    }
    return head;
};


// Create linked list
let node1 = new ListNode(1);
let node2 = new ListNode(2);
let node3 = new ListNode(3);
let node4 = new ListNode(4);

// linking
node1.next = node2;
node2.next = node3;
node3.next = node4;

// main head linking 
let head = node1;
let result = swapPairs(head);

// Print linked list
let current = result;

while (current != null) {
    console.log(current.val);
    current = current.next;
}