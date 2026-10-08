class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

var reverseKGroup = function(head, k) {

    let temp = head;
    let count = 0;

    // 1. Check if k nodes exist
    while (count < k) {
        if (temp == null) {
            return head;
        }
        temp = temp.next;
        count++;
    }

    // 2. Recursively reverse remaining list
    let prevNode = reverseKGroup(temp, k);

    // 3. Reverse current group
    temp = head;
    count = 0;
    while (count < k) {
        let next = temp.next;
        temp.next = prevNode;
        prevNode = temp;
        temp = next;
        count++;
    }
    return prevNode;
};


// Create linked list
let node1 = new ListNode(1);
let node2 = new ListNode(2);
let node3 = new ListNode(3);
let node4 = new ListNode(4);
let node5 = new ListNode(5);

// linking
node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;  

// main head linking 
let head = node1;
let k = 2;

let result = reverseKGroup(head, k);

// Print linked list
let current = result;

while (current != null) {
    console.log(current.val);
    current = current.next;
}