class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

var detectCycle = function(head) {
    // Step 1: Find cycle
    let slow = head;
    let fast = head;
    let isCycle = false;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow == fast) {
            isCycle = true;
            break;
        }
    }

    // No cycle
    if (!isCycle) {
        return null;
    }

    // Step 2: Find starting point
    slow = head;
    // let prev= null   //remove cycle functionality 
    while (slow != fast) {
        slow = slow.next;
        // prev= fast;   //remove cycle functionality 
        fast = fast.next;
    }
    // prev.next=null;   //remove cycle functionality 
    return slow;
};


// Create: 3 -> 2 -> 0 -> -4
//             ↑         |
//             |_________|
let node1 = new ListNode(3);
let node2 = new ListNode(2);
let node3 = new ListNode(0);
let node4 = new ListNode(-4);

node1.next = node2;
node2.next = node3;
node3.next = node4;

// Create cycle: -4 -> 2
node4.next = node2;

let result = detectCycle(node1);

console.log(result.val);


