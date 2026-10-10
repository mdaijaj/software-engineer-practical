
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

// Add Two Numbers solution
var addTwoNumbers = function(l1, l2) {
    let dummy = new ListNode(0);
    let current = dummy;
    let carry = 0;

    while (l1 !== null || l2 !== null || carry > 0) {
        let x = l1 !== null ? l1.val : 0;
        let y = l2 !== null ? l2.val : 0;

        let sum = x + y + carry;

        carry = Math.floor(sum / 10);
        let digit = sum % 10;

        current.next = new ListNode(digit);
        current = current.next;

        if (l1 !== null) l1 = l1.next;
        if (l2 !== null) l2 = l2.next;
    }

    return dummy.next;
};

// Create first linked list: 2 -> 4 -> 3
let l1 = new ListNode(2);
l1.next = new ListNode(4);
l1.next.next = new ListNode(3);

// Create second linked list: 5 -> 6 -> 4
let l2 = new ListNode(5);
l2.next = new ListNode(6);
l2.next.next = new ListNode(4);

// Call the function
let result = addTwoNumbers(l1, l2);

// Print the result
let current = result;
let output = [];

while (current !== null) {
    output.push(current.val);
    current = current.next;
}

console.log(output.join(" -> "));


// Logic step by step
// Create a dummy node to start the result linked list.
// Create a pointer current to build the result.
// Initialize carry = 0.
// Run a loop while l1, l2, or carry exists.
// Get the current digit from each list. If a list has ended, use 0.
// Calculate the sum: digit1 + digit2 + carry.
// The result digit is sum % 10.
// The new carry is Math.floor(sum / 10).
// Create a new node with the result digit and attach it to the result list.
// Move to the next nodes in both lists.
// Return dummy.next.