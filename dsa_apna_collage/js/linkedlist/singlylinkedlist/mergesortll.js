class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

var deleteDuplicates = function(head) {
    let current= head;
    while(current != null && current.next != null){
        if(current.val == current.next.val){  //value match
            current.next= current.next.next;
        }else{
            current= current.next;
        }
    }
    return head;
};


// Create linked list
let node1 = new ListNode(1);
let node2 = new ListNode(2);
let node3 = new ListNode(2);

// linking
node1.next = node2;
node2.next = node3;

// main head linking 
let head = node1;
let result = deleteDuplicates(head);
// Print linked list
let current = result;

while (current != null) {
    console.log(current.val);
    current = current.next;
}
