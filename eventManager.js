window.EventManager = {
    events: {},
    subscribe: function(eventName, fn) {
        this.events[eventName] = this.events[eventName] || [];
        this.events[eventName].push(fn);
    },
    publish: function(eventName, data) {
        if (this.events[eventName]) {
            this.events[eventName].forEach(fn => fn(data));
        }
    }
  };
  
  // Example usage: 
  // window.EventManager.subscribe('nodeClicked', (city) => { updateHUD(city); });