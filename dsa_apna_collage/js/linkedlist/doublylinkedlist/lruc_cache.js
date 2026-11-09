
var LRUCache = function(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
};

/**
 * @param {number} key
 * @return {number}
 */
LRUCache.prototype.get = function(key) {
    if (!this.cache.has(key)) {
        return -1;
    }

    let value = this.cache.get(key);

    // Move key to the most recently used position
    this.cache.delete(key);
    this.cache.set(key, value);

    return value;
};

/**
 * @param {number} key
 * @param {number} value
 * @return {void}
 */
LRUCache.prototype.put = function(key, value) {
    // If key exists, remove its old position
    if (this.cache.has(key)) {
        this.cache.delete(key);
    }

    // Insert as most recently used
    this.cache.set(key, value);

    // Remove least recently used if over capacity
    if (this.cache.size > this.capacity) {
        let oldestKey = this.cache.keys().next().value;
        this.cache.delete(oldestKey);
    }
};
