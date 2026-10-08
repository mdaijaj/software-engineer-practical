class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class CircularLinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
    }

    // Insert at head
    pushFront(val){
        let newNode= new Node(val);

        // Empty list
        if(this.head == null){
            this.head = this.tail = newNode;
            this.tail.next = this.head;  // || newNode.next= this.head;
            return
        }

        // Find last node
        let current = this.head;
        while (current.next !== this.head) {
            current = current.next;
        }

        newNode.next = this.head;
        current.next = newNode;
        this.head = newNode;
    }

    // insert of tail
    pushBack(val){
        let newNode = new Node(val);

        // Empty list
        if(this.head == null){
            this.head = this.tail = newNode;
            this.tail.next = this.head; 
            return
        }

        let current = this.head;
        while (current.next !== this.head) {
            current = current.next;
        }
        
        newNode.next = this.head;
        this.tail.next = newNode;
        this.tail = newNode;
    }

    // print all cll
    print(){
        if(this.head == null){
            return "circular linked list is empty"
        }

        let current= this.head;
        do{
            console.log(current.data)
            current = current.next;
        } while(current != this.head)
    }

    // delete at head in cll
    popFront(){
        if(this.head =="null"){
            return "circular link List is empty"
        }

        // only one node
        if(this.head == this.tail){
            this.head = this.tail = null;
            return
        }

        // find last
        let current= this.head;
        while(current.next !== this.head){
            current = current.next;
        }

        current.next = this.head.next;
        this.head = this.head.next;
    }

    popBack(){
        if(this.head =="null"){
            return "circular link List is empty"
        }

        // only one node
        if(this.head.next == this.tail){
            this.head = this.tail = null;
            return
        }

        // find last
        let current= this.head;
        while(current.next.next !== this.head){
            current = current.next;
        }

        current.next = this.head;
    }
}


let circularLinkedList= new CircularLinkedList();

circularLinkedList.pushFront(10)
circularLinkedList.pushFront(20)
circularLinkedList.pushFront(30)

circularLinkedList.pushBack(40)
circularLinkedList.pushBack(50)
circularLinkedList.pushBack(60)

circularLinkedList.popBack()
circularLinkedList.popBack()

circularLinkedList.popFront()
circularLinkedList.popFront()
circularLinkedList.popFront()

circularLinkedList.print();

