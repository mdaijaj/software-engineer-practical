// algo;-
// Create dummy before the head. This helps when the first nodes are duplicates.
// Set prev = dummy and current = head.
// If current.val === current.next.val, a duplicate exists.
// Store that duplicate value and skip all nodes with that value.
// Otherwise, move prev to current.
// Move current forward and repeat.
// Return dummy.next.
class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}


var deleteDuplicates = function(head) {
    let dummy= new ListNode(0, head);
    console.log("dummy", dummy)
    let prev= dummy;
    let current= head;

    while(current != null){
        if(current.next != null && current.val ===current.next.val){
            let duplicate= current.val;

            while(current != null && current.val==duplicate){
                current= current.next;
            }

            prev.next= current;
        }else{
            prev=current;
            current= current.next;
        }
    }

    return dummy.next;

};



// Create linked list: 1 → 2 → 3 → 4 → 5
let node1 = new ListNode(1);
let node2 = new ListNode(1);
let node3 = new ListNode(1);
let node4 = new ListNode(2);
let node5 = new ListNode(5);

node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;


let head = node1;
let result= deleteDuplicates(head);

// Print the updated linked list
let current = result;
console.log("Updated linked list:");
while (current !== null) {
    console.log(current.val);
    current = current.next;
}