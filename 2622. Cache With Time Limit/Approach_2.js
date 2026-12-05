class TimeLimitedCache {
    constructor() {
        this.cache = new Map();
    }

    set(key, value, duration) {
        let current = this.cache.has(key);

        if (current) {
            clearTimeout(this.cache.get(key).timer);
        }

        let timer = setTimeout(() => {
            this.cache.delete(key);
        }, duration);

        this.cache.set(key, {
            value: value,
            timer: timer
        });

        return current;
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }

        return this.cache.get(key).value;
    }

    count() {
        return this.cache.size;
    }
}