var MyHashMap = function() {
    this.size = 1000;
    this.map = Array.from({ length: this.size }, () => []);
};


/**
 * @param {number} key
 * @param {number} value
 * @return {void}
 */
MyHashMap.prototype.put = function(key, value) {
    let index = key % this.size;
    let bucket = this.map[index];
      console.log("this", this.size)
    console.log("index", index)
    console.log("bucket", bucket)


    // Key already exists → update value
    for (let pair of bucket) {
        if (pair[0] === key) {
            pair[1] = value;
            return;
        }
    }

    // Key doesn't exist → insert
    bucket.push([key, value]);
};

/**
 * @param {number} key
 * @return {number}
 */
MyHashMap.prototype.get = function(key) {
    let index = key % this.size;
    let bucket = this.map[index];

    for (let pair of bucket) {
        if (pair[0] === key) {
            return pair[1];
        }
    }

    return -1;
};

/**
 * @param {number} key
 * @return {void}
 */
MyHashMap.prototype.remove = function(key) {
    let index = key % this.size;
    let bucket = this.map[index];

    for (let i = 0; i < bucket.length; i++) {
        if (bucket[i][0] === key) {
            bucket.splice(i, 1);
            return;
        }
    }
};

let obj = new MyHashMap();

obj.put(1, 1);
obj.put(2, 2);
obj.get(1) // 1
obj.get(3); // \-1
obj.put(2, 1);
obj.get(2); // 1
obj.remove(2);
obj.get(2); // -1

