// class Node {
//     constructor(data){
//         this.data = data;
//         this.prev = null;
//         this.next = null;
//     }
// }

// class Solution {
//     constructor(){
//         head = null;  
//         this.tail = null
//     }

var flatten = function(head) {
    if(head == null){
        return head;
    }
    let current= head;
    let ans;
    while(current != null){
        if(current.child !== null){
            let next= current.next;

            //flattern the child nodes
            let childhead = flatten(current.child);

            // connect current to child
            current.next = childhead;
            childhead.prev =current;

            // remove child
            current.child = null;

            // find child tail
            let tail= childhead;
            while(tail.next != null){
                tail = tail.next;
            }

            // connect child tail -> original next;
            if(next !=null){
                tail.next = next;
                next.prev = tail;
            }
        }
        current = current.next;
    }
    return head;
}





