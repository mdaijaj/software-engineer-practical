class Node {
    constructor(val) {
        this.data= val
        this.next= null
    }
}

// create a linked list
class LinkedList {
    constructor(){
        this.head = this.tail= null  //empty linked list
    }

    // 1. push_front in linked list.
    push_front(val){
        const newNode = new Node(val)
        if(!this.head){
            this.head= this.tail= newNode;
        }else{
            newNode.next = this.head;
            this.head = newNode;
        }
        return val;
    }

    // 2. push_back in linked list.
    push_back(val){
        const newNode = new Node(val);
        if(!this.head){
            this.head =this.tail= newNode;
        }else{
            this.tail.next = newNode;
            this.tail = newNode;
        }
        return val;
    }

    insertAt(val, position){
        if(position < 0){
            return "Invalid position";
        }
        if(position === 0){
            this.push_front(val);
            return;
        }
        let temp = this.head;
        for (let i=0; i<position-1; i++){
            temp = temp.next;
            if(!temp){
                return "Invalid position";
            }
        }
        let newNode = new Node(val);
        newNode.next = temp.next;
        temp.next = newNode;
    }

    // 3. pop_front in linked list.
    pop_front(){
        if(!this.head){
            return "Linked list is empty";
        }
        this.head = this.head.next;
    }

    // 4. pop_back in linked list. 
    pop_back(){
         if(!this.head){
            return "Linked list is empty";
        }

        let temp= this.head;
        while(temp.next.next){
            temp = temp.next;
        }
        temp.next = null;
    }

    //5. remove at index 
    removeAt(index) {
    if (index < 0) {
        return "Invalid index";
    }

        // Remove first node
    if (index === 0) {
        this.head = this.head.next;
        return;
    }

    let current = this.head;

    for (let i = 0; i < index - 1; i++) {
        if (!current.next) {
            return "Invalid index";
        }

        current = current.next;
    }
    
    // Index is out of range
    if (!current.next) {
        return "Invalid index";
    }

    current.next = current.next.next;
}


    //6. search in linked list
    search(key){
        let temp = this.head;
        let index = 0;

        while(temp){
            if(temp.data === key){
                return index;
            }
            temp = temp.next;
            index++;
        }
        return -1;
    }

    //7. print linked list
    print(){
        let current = this.head;
        while(current){
            console.log(current.data);
            current = current.next;
        }
    }
}



const linkedlist = new LinkedList()
linkedlist.push_front(2)
linkedlist.push_front(3)
linkedlist.push_front(8)
linkedlist.push_front(9)
linkedlist.push_front(4)
linkedlist.push_back(5)
// linkedlist.pop_back()
// linkedlist.pop_front()
// linkedlist.insertAt(10, 1)
linkedlist.removeAt(2)
linkedlist.print();


