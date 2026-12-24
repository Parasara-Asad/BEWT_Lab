const EventEmitter  = require("events")

const emitter = new EventEmitter();

emitter.on('eventName', (arg) => {
  console.log('Event triggered with:', arg);
});


emitter.emit('eventName', 'Sample Payload');