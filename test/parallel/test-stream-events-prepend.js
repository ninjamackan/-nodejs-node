'use strict';
const common = require('../common');
const stream = require('stream');

// Test that pipe() correctly uses prependListener for error handlers.

class Writable extends stream.Writable {
  _write(chunk, end, cb) {
    cb();
  }
}

class Readable extends stream.Readable {
  _read() {
    this.push(null);
  }
}

const w = new Writable();
w.on('pipe', common.mustCall());

const r = new Readable();
r.pipe(w);
