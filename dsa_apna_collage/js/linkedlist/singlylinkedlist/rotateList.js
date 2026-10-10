// Steps:
// Find the length of the linked list.
// Calculate k = k % length because rotating by the list length changes nothing.
// Connect the last node to the head to make the list circular.
// Find the new tail at position length - k.
// Set the new head to newTail.next.
// Break the circular connection by setting newTail.next = null.


class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

var rotateRight = function(head, k) {
    if(head === null || head.next === null || k===0){
        return head;
    }

    let current=head;
    let length=1;

    // count nodes
    while(current.next != null){
        current= current.next;
        length+=1
    }

    // remove unnessary rotations
    k= k % length;
    if(k==0){
        return head;
    } 
    // Connect last node to head
    current.next = head;

    // Find new tail
    let steps=length -k;
    let newTail= head;

    // rotete here
    for (let i=1; i<steps; i++){
        newTail = newTail.next;
    }

    // Change head and break the circle
    let newHead = newTail.next;
    newTail.next= null;
    return newHead;
};


// Create linked list: 1 → 2 → 3 → 4 → 5
let node1 = new ListNode(1);
let node2 = new ListNode(2);
let node3 = new ListNode(3);
let node4 = new ListNode(4);
let node5 = new ListNode(5);

node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;

let head = node1;
let k = 2;

let result= rotateRight(head, k);
// Print the updated linked list
let current = result;
console.log("Updated linked list:");
while (current !== null) {
    console.log(current.val);
    current = current.next;
}