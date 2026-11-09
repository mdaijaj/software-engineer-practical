// 1. basic
// let queue = [];

// queue.push(10); // Add 10
// queue.push(20); // Add 20
// queue.push(30); // Add 30

// console.log(queue); // [10, 20, 30]
// let removed = queue.shift(); // Remove first element
// console.log(removed); // 10
// console.log(queue);   // [20, 30]
// console.log(queue[0]); // 20 (front)



// 2. Build a Queue from scratch — without shift()
let queue = [];
let front = 0;

// Enqueue
queue.push(10);
queue.push(20);
queue.push(30);

// Dequeue
if (front < queue.length) {
    let removed = queue[front];
    front++;
    console.log("Removed:", removed);
}

console.log("Front:", queue[front]);
console.log("Size:", queue.length - front);




// using a class to implement a Queue
class Queue {
    constructor() {
        this.items = [];
        this.front = 0;
    }

    // Add element
    enqueue(value) {
        this.items.push(value);
    }

    // Remove element
    dequeue() {
        if (this.isEmpty()) {
            return undefined;
        }

        let value = this.items[this.front];
        this.front++;

        // Clean up when the queue becomes empty
        if (this.front === this.items.length) {
            this.items = [];
            this.front = 0;
        }

        return value;
    }

    // Get first element without removing it
    peek() {
        if (this.isEmpty()) {
            return undefined;
        }

        return this.items[this.front];
    }

    // Check whether queue is empty
    isEmpty() {
        return this.front === this.items.length;
    }

    // Get number of elements
    size() {
        return this.items.length - this.front;
    }

    // Print queue elements
    print() {
        console.log(this.items.slice(this.front));
    }
}

// Test the Queue
let q = new Queue();

q.enqueue(10);
q.enqueue(20);
q.enqueue(30);

q.print();                  // [10, 20, 30]
console.log(q.peek());      // 10
console.log(q.dequeue());   // 10
q.print();                  // [20, 30]
console.log(q.size());      // 2
console.log(q.isEmpty());   // false
