// Algorithm (step by step)
// 1. Create two pointers:
// 2. odd = head
// 3. even = head.next
// 4. Store the starting even node in evenHead.
// 5. Connect odd nodes by skipping the even node: odd.next = even.next.
// 6. Move odd forward.
// 7. Connect even nodes by skipping the odd node: even.next = odd.next.
// 8. Move even forward.
// 9. Repeat while even and even.next exist.
// 10. Finally, connect the last odd node to evenHead.


class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}


var oddEvenList = function(head) {
    if(head ===null || head.next === null){
        return head;
    }

    let odd= head;
    let even= head.next;
    let evenHead = even;

    while(even != null && even.next != null){
        // Connect odd-position nodes
        odd.next = even.next;
        odd= odd.next;

        // connect even position nodes
        even.next = odd.next;
        even= even.next;
    }
    // after collection odd add even
    odd.next = evenHead;
    return head;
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
let result= oddEvenList(head);

// Print the updated linked list
let current = result;
console.log("Updated linked list:");
while (current !== null) {
    console.log(current.val);
    current = current.next;
}