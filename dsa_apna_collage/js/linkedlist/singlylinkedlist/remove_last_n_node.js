
class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

var removeNthFromEnd = function(head, n) {
    let dummy = new ListNode(0);
    dummy.next = head;

    let fast = dummy;
    let slow = dummy;

    // Step 1: Move fast n + 1 steps
    for (let i = 0; i <= n; i++) {
        fast = fast.next;
    }

    // Step 2: Move both pointers
    while (fast !== null) {
        fast = fast.next;
        slow = slow.next;
    }

    // Step 3: Remove the node
    slow.next = slow.next.next;

    return dummy.next;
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
let n = 2;

// Remove the 2nd node from the end
let result = removeNthFromEnd(head, n);

// Print the updated linked list
let current = result;
console.log("Updated linked list:");
while (current !== null) {
    console.log(current.val);
    current = current.next;
}

// Logic only — Remove Nth Node From End
//1. Create a dummy node pointing to head.
//2. Set two pointers: fast and slow, both starting at dummy.
//3. Move fast forward n + 1 steps.
//4. Move both fast and slow one step at a time until fast becomes null.
//5. Now slow.next is the node to remove.
//6. Skip that node using slow.next = slow.next.next.
//7. Return dummy.next.