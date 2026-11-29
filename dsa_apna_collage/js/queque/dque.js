/**
 * @param {number} k
 */
var MyCircularDeque = function(k) {
    this.capacity= k;
    this.deque= new Array(k);
    this.front=0;
    this.rear=-1;
    this.count=0;
};

/** 
 * @param {number} value
 * @return {boolean}
 */
MyCircularDeque.prototype.insertFront = function(value) {
    if(this.isFull()){
        return false;
    }
    this.front= (this.front - 1 + this.capacity) % this.capacity;   // Move front pointer backward in a circular manner
    this.deque[this.front] = value;  

    if (this.count === 0) {   
        this.rear = this.front;  // If the deque was empty, set rear to front
    }
    this.count++
    return true;
};

/** 
 * @param {number} value
 * @return {boolean}
 */
MyCircularDeque.prototype.insertLast = function(value) {
    if(this.isFull()){
        return false;
    }
    this.rear= (this.rear + 1) % this.capacity;  // Move rear pointer forward in a circular manner
    this.deque[this.rear] = value;

    if (this.count === 0) {
        this.front = this.rear;   // If the deque was empty, set front to rear
    }

    this.count++  
    return true;
};

/**
 * @return {boolean}
 */
MyCircularDeque.prototype.deleteFront = function() {
    if(this.isEmpty()){
        return false;
    }
    this.front= (this.front + 1) % this.capacity;     // Move front pointer forward in a circular manner
    this.count--
    return true;
};

/**
 * @return {boolean}
 */
MyCircularDeque.prototype.deleteLast = function() {
    if(this.isEmpty()){
        return false;
    }
    this.rear= (this.rear - 1 + this.capacity) % this.capacity;   // Move rear pointer backward in a circular manner
    this.count--
    return true;
};

/**
 * @return {number}
 */
MyCircularDeque.prototype.getFront = function() {
    if(this.isEmpty()){
        return -1;
    }
    return this.deque[this.front]
};

/**
 * @return {number}
 */
MyCircularDeque.prototype.getRear = function() {
    if(this.isEmpty()){
        return -1;
    }
    return this.deque[this.rear]
};

/**
 * @return {boolean}
 */
MyCircularDeque.prototype.isEmpty = function() {
    return this.count === 0;
};

/**
 * @return {boolean}
 */
MyCircularDeque.prototype.isFull = function() {
    return this.count === this.capacity;
};

/** 
 * Your MyCircularDeque object will be instantiated and called as such:
 * var obj = new MyCircularDeque(k)
 * var param_1 = obj.insertFront(value)
 * var param_2 = obj.insertLast(value)
 * var param_3 = obj.deleteFront()
 * var param_4 = obj.deleteLast()
 * var param_5 = obj.getFront()
 * var param_6 = obj.getRear()
 * var param_7 = obj.isEmpty()
 * var param_8 = obj.isFull()
 */