class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

var mergeTwoLists = function(list1, list2) {

    // base case
    if(list1 == null || list2 == null){
        return list1 == null ? list2 : list1; 
    }

    // case1  list1 value is smaller
    if(list1.val <= list2.val){
        list1.next = mergeTwoLists(list1.next, list2)
        return list1;
    }
    // case2
    else{
        list2.next = mergeTwoLists(list1, list2.next)
        return list2;
    }
};

// Create linked list manually list1
let list1= new ListNode(1);
list1.next = new ListNode(3);
list1.next.next = new ListNode(5);

// list2
let list2 = new ListNode(2);
list2.next = new ListNode(3);
list2.next.next = new ListNode(6);

let result = mergeTwoLists(list1, list2);

// Print linked list
let current = result;
while (current != null) {
    console.log(current.val);
    current = current.next;
}


