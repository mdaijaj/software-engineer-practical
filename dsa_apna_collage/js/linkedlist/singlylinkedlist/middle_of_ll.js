var middleNode = function(head) {
  let slow= head;
  let fast= head;
  
  while(fast != null && fast.next != null){
    slow= slow.next;
    fast= fast.next.next;
  }
  return slow
};

// create linked list from array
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

// convert linked list to array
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
head= middleNode(head)

printList(head);