class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

var removeElements = function(head, val) {
    
    // edge case of head
    while(head !== null && head.val === val){
        head = head.next;
    } 

    let current= head;
    while(current !== null && current.next !== null){
        if(current.next.val === val){
            current.next= current.next.next
        }else{
            current= current.next;
        }
    }

    return head;
};


// Create linked list
let node1 = new ListNode(7);
let node2 = new ListNode(7);
let node3 = new ListNode(7);
let node4 = new ListNode(7);
let node5 = new ListNode(7);

// linking
node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;

// main head linking 
let head = node1;
let result = removeElements(head, 7);
// Print linked list
let current = result;

while (current != null) {
    console.log(current.val);
    current = current.next;
}
