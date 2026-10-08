// // reverse linked list:-
// var reverseList = function(head) {
//   let prev=null;
//   let current=head;
//   while(current){
//     next=current.next;
//     current.next= prev;
//     prev= current;
//     current= next;
//   }
//   return prev;
// };

// let head = [1,2,3,4,5]
// console.log(reverseList(head))


// or 

var reverseList = function(head) {
    let prev = null;
    let current = head;

    while (current) {
        let next = current.next;
        current.next = prev;
        prev = current;
        current = next;
    }

    return prev;
};

// Convert array → linked list
function createList(arr) {
    let head = null;
    let tail = null;

    for (let val of arr) {
        let newNode = {
            val: val,
            next: null
        };

        if (!head) {
            head = tail = newNode;
        } else {
            tail.next = newNode;
            tail = newNode;
        }
    }

    return head;
}

// Convert linked list → array
function printList(head) {
    let result = [];

    while (head) {
        result.push(head.val);
        head = head.next;
    }

    console.log(result);
}

let head = [1,2,3,4,5];
head = createList(head);
head = reverseList(head);

printList(head);