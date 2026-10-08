class Node {
    constructor(data){
        this.data = data;
        this.prev = null;
        this.next = null;
    }
}

class DoublyLinkedList {
    constructor(){
        this.head = null;  
        this.tail = null
    }

    push_front(val){
        let newNode = new Node(val);
        if(this.head == null){
            this.head = this.tail = newNode;
        }else{
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }
    }

    push_back(val){
        let newNode = new Node(val);
        if(this.head == null){
            this.head = this.tail = newNode;
        }
        else{
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
        }
    }

    pop_front(){
        if(this.head == null){
            return ("doubly linked list is empty");
        }

        let temp = this.head;
        this.head = this.head.next;
        if(this.head != null){
            this.head.prev = null;
        }
        temp.next = null;
    }


    pop_back(){
        if(this.head == null){
            return ("doubly linked list is empty");
        }

        let temp = this.tail;
        this.tail = this.tail.prev;
        if(this.tail != null){
            this.tail.next = null;
        }
        temp.prev = null;
    }


    // print linked list
    print(){
        let current = this.head;
        while(current){
            console.log(current.data);
            current = current.next;
        }
    }
}


let dll = new DoublyLinkedList();
dll.push_front(10);
dll.push_front(20);
dll.push_front(30);
dll.push_back(40);
dll.push_back(50);

dll.pop_front();
dll.pop_front();
dll.pop_back();

dll.print();





