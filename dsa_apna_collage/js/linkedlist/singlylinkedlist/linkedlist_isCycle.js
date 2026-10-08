class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

//leetcode work only this function other automatically work fine node created.
var hasCycle = function(head) {
    let slow = head;
    let fast = head;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow == fast) {
            return true;
        }
    }

    return false;
};

// Create linked list
let node1 = new ListNode(3);
let node2 = new ListNode(2);
let node3 = new ListNode(0);
let node4 = new ListNode(-4);

// Connect nodes
node1.next = node2;
node2.next = node3;
node3.next = node4;

// pos = 1
// Last node (-4) points back to node2 (2)
node4.next = node2;
let head = node1;

console.log(hasCycle(head));