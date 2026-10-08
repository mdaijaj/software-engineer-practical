class Node {
    constructor(val) {
        this.data = val;
        this.next = null;
        this.random = null;
    }
}

var copyRandomList = function(head) {

    if (head == null) {
        return null;
    }

    // 1. Copy all nodes
    let map = new Map();

    let newHead = new Node(head.data);

    map.set(head, newHead);

    let old_temp = head.next;
    let new_temp = newHead;

    while (old_temp != null) {

        let copy_node = new Node(old_temp.data);

        map.set(old_temp, copy_node);

        new_temp.next = copy_node;

        old_temp = old_temp.next;
        new_temp = new_temp.next;
    }

    // 2. Copy random connections
    old_temp = head;
    new_temp = newHead;

    while (old_temp != null) {

        new_temp.random = map.get(old_temp.random);

        old_temp = old_temp.next;
        new_temp = new_temp.next;
    }

    return newHead;
};


// Create original linked list

let node1 = new Node(7);
let node2 = new Node(13);
let node3 = new Node(11);
let node4 = new Node(10);
let node5 = new Node(1);

node1.next = node2;
node2.next = node3;
node3.next = node4;
node4.next = node5;

// Random pointers
node2.random = node1;
node3.random = node5;
node4.random = node3;
node5.random = node1;


// Copy linked list

let result = copyRandomList(node1);


// Print result
let temp = result;
while (temp != null) {

    console.log(
        "Data:", temp.data,
        "Random:", temp.random ? temp.random.data : null
    );

    temp = temp.next;
}