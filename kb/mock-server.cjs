#!/usr/bin/env npx tsx
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/constants.js
var require_constants = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/constants.js"(exports2, module2) {
    "use strict";
    var BINARY_TYPES = ["nodebuffer", "arraybuffer", "fragments"];
    var hasBlob = typeof Blob !== "undefined";
    if (hasBlob) BINARY_TYPES.push("blob");
    module2.exports = {
      BINARY_TYPES,
      CLOSE_TIMEOUT: 3e4,
      EMPTY_BUFFER: Buffer.alloc(0),
      GUID: "258EAFA5-E914-47DA-95CA-C5AB0DC85B11",
      hasBlob,
      kForOnEventAttribute: /* @__PURE__ */ Symbol("kIsForOnEventAttribute"),
      kListener: /* @__PURE__ */ Symbol("kListener"),
      kStatusCode: /* @__PURE__ */ Symbol("status-code"),
      kWebSocket: /* @__PURE__ */ Symbol("websocket"),
      NOOP: () => {
      }
    };
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/buffer-util.js
var require_buffer_util = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/buffer-util.js"(exports2, module2) {
    "use strict";
    var { websocketMask, websocketUnmask } = require("http");
    var {
      types: { isAnyArrayBuffer }
    } = require("util");
    var { EMPTY_BUFFER } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    function concat(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) return list[0];
      const target = Buffer.allocUnsafe(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function concatSlow(list, totalLength) {
      if (list.length === 0) return EMPTY_BUFFER;
      if (list.length === 1) {
        const buf = list[0];
        if (buf.length === buf.buffer.byteLength) return buf;
        const target2 = Buffer.allocUnsafeSlow(buf.length);
        target2.set(buf);
        return target2;
      }
      const target = Buffer.allocUnsafeSlow(totalLength);
      let offset = 0;
      for (let i = 0; i < list.length; i++) {
        const buf = list[i];
        target.set(buf, offset);
        offset += buf.length;
      }
      if (offset < totalLength) {
        return new FastBuffer(target.buffer, target.byteOffset, offset);
      }
      return target;
    }
    function _mask(source, mask, output, offset, length) {
      for (let i = 0; i < length; i++) {
        output[offset + i] = source[i] ^ mask[i & 3];
      }
    }
    function _unmask(buffer, mask) {
      for (let i = 0; i < buffer.length; i++) {
        buffer[i] ^= mask[i & 3];
      }
    }
    function toArrayBuffer(buf) {
      if (buf.length === buf.buffer.byteLength) {
        return buf.buffer;
      }
      return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length);
    }
    function toBuffer(data) {
      toBuffer.readOnly = true;
      if (Buffer.isBuffer(data)) return data;
      let buf;
      if (isAnyArrayBuffer(data)) {
        buf = new FastBuffer(data);
      } else if (ArrayBuffer.isView(data)) {
        buf = new FastBuffer(data.buffer, data.byteOffset, data.byteLength);
      } else {
        buf = Buffer.from(data);
        toBuffer.readOnly = false;
      }
      return buf;
    }
    module2.exports = {
      concat,
      concatSlow,
      mask: _mask,
      toArrayBuffer,
      toBuffer,
      unmask: _unmask
    };
    if (websocketMask) {
      module2.exports.mask = function(source, mask, output, offset, length) {
        if (length < 24) _mask(source, mask, output, offset, length);
        else websocketMask(source, mask, output, offset, length);
      };
      module2.exports.unmask = function(buffer, mask) {
        if (buffer.length < 24) _unmask(buffer, mask);
        else websocketUnmask(buffer, mask);
      };
    } else if (!process.env.WS_NO_BUFFER_UTIL) {
      try {
        const bufferUtil = require("bufferutil");
        module2.exports.mask = function(source, mask, output, offset, length) {
          if (length < 48) _mask(source, mask, output, offset, length);
          else bufferUtil.mask(source, mask, output, offset, length);
        };
        module2.exports.unmask = function(buffer, mask) {
          if (buffer.length < 32) _unmask(buffer, mask);
          else bufferUtil.unmask(buffer, mask);
        };
      } catch (e) {
      }
    }
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/limiter.js
var require_limiter = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/limiter.js"(exports2, module2) {
    "use strict";
    var kDone = /* @__PURE__ */ Symbol("kDone");
    var kRun = /* @__PURE__ */ Symbol("kRun");
    var Limiter = class {
      /**
       * Creates a new `Limiter`.
       *
       * @param {Number} [concurrency=Infinity] The maximum number of jobs allowed
       *     to run concurrently
       */
      constructor(concurrency) {
        this[kDone] = () => {
          this.pending--;
          this[kRun]();
        };
        this.concurrency = concurrency || Infinity;
        this.jobs = [];
        this.pending = 0;
      }
      /**
       * Adds a job to the queue.
       *
       * @param {Function} job The job to run
       * @public
       */
      add(job) {
        this.jobs.push(job);
        this[kRun]();
      }
      /**
       * Removes a job from the queue and runs it if possible.
       *
       * @private
       */
      [kRun]() {
        if (this.pending === this.concurrency) return;
        if (this.jobs.length) {
          const job = this.jobs.shift();
          this.pending++;
          job(this[kDone]);
        }
      }
    };
    module2.exports = Limiter;
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/permessage-deflate.js
var require_permessage_deflate = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/permessage-deflate.js"(exports2, module2) {
    "use strict";
    var zlib = require("zlib");
    var bufferUtil = require_buffer_util();
    var Limiter = require_limiter();
    var { kStatusCode } = require_constants();
    var FastBuffer = Buffer[Symbol.species];
    var TRAILER = Buffer.from([0, 0, 255, 255]);
    var kPerMessageDeflate = /* @__PURE__ */ Symbol("permessage-deflate");
    var kTotalLength = /* @__PURE__ */ Symbol("total-length");
    var kCallback = /* @__PURE__ */ Symbol("callback");
    var kBuffers = /* @__PURE__ */ Symbol("buffers");
    var kError = /* @__PURE__ */ Symbol("error");
    var windowBitsRegex = /^(?:[89]|1[0-5])$/;
    var zlibLimiter;
    var PerMessageDeflate2 = class {
      /**
       * Creates a PerMessageDeflate instance.
       *
       * @param {Object} [options] Configuration options
       * @param {(Boolean|Number)} [options.clientMaxWindowBits] Advertise support
       *     for, or request, a custom client window size
       * @param {Boolean} [options.clientNoContextTakeover=false] Advertise/
       *     acknowledge disabling of client context takeover
       * @param {Number} [options.concurrencyLimit=10] The number of concurrent
       *     calls to zlib
       * @param {Boolean} [options.isServer=false] Create the instance in either
       *     server or client mode
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {(Boolean|Number)} [options.serverMaxWindowBits] Request/confirm the
       *     use of a custom server window size
       * @param {Boolean} [options.serverNoContextTakeover=false] Request/accept
       *     disabling of server context takeover
       * @param {Number} [options.threshold=1024] Size (in bytes) below which
       *     messages should not be compressed if context takeover is disabled
       * @param {Object} [options.zlibDeflateOptions] Options to pass to zlib on
       *     deflate
       * @param {Object} [options.zlibInflateOptions] Options to pass to zlib on
       *     inflate
       */
      constructor(options) {
        this._options = options || {};
        this._threshold = this._options.threshold !== void 0 ? this._options.threshold : 1024;
        this._maxPayload = this._options.maxPayload | 0;
        this._isServer = !!this._options.isServer;
        this._deflate = null;
        this._inflate = null;
        this.params = null;
        if (!zlibLimiter) {
          const concurrency = this._options.concurrencyLimit !== void 0 ? this._options.concurrencyLimit : 10;
          zlibLimiter = new Limiter(concurrency);
        }
      }
      /**
       * @type {String}
       */
      static get extensionName() {
        return "permessage-deflate";
      }
      /**
       * Create an extension negotiation offer.
       *
       * @return {Object} Extension parameters
       * @public
       */
      offer() {
        const params = {};
        if (this._options.serverNoContextTakeover) {
          params.server_no_context_takeover = true;
        }
        if (this._options.clientNoContextTakeover) {
          params.client_no_context_takeover = true;
        }
        if (this._options.serverMaxWindowBits) {
          params.server_max_window_bits = this._options.serverMaxWindowBits;
        }
        if (this._options.clientMaxWindowBits) {
          params.client_max_window_bits = this._options.clientMaxWindowBits;
        } else if (this._options.clientMaxWindowBits == null) {
          params.client_max_window_bits = true;
        }
        return params;
      }
      /**
       * Accept an extension negotiation offer/response.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Object} Accepted configuration
       * @public
       */
      accept(configurations) {
        configurations = this.normalizeParams(configurations);
        this.params = this._isServer ? this.acceptAsServer(configurations) : this.acceptAsClient(configurations);
        return this.params;
      }
      /**
       * Releases all resources used by the extension.
       *
       * @public
       */
      cleanup() {
        if (this._inflate) {
          this._inflate.close();
          this._inflate = null;
        }
        if (this._deflate) {
          const callback = this._deflate[kCallback];
          this._deflate.close();
          this._deflate = null;
          if (callback) {
            callback(
              new Error(
                "The deflate stream was closed while data was being processed"
              )
            );
          }
        }
      }
      /**
       *  Accept an extension negotiation offer.
       *
       * @param {Array} offers The extension negotiation offers
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsServer(offers) {
        const opts = this._options;
        const accepted = offers.find((params) => {
          if (opts.serverNoContextTakeover === false && params.server_no_context_takeover || params.server_max_window_bits && (opts.serverMaxWindowBits === false || typeof opts.serverMaxWindowBits === "number" && opts.serverMaxWindowBits > params.server_max_window_bits) || typeof opts.clientMaxWindowBits === "number" && (typeof params.client_max_window_bits === "number" ? opts.clientMaxWindowBits > params.client_max_window_bits : !params.client_max_window_bits)) {
            return false;
          }
          return true;
        });
        if (!accepted) {
          throw new Error("None of the extension offers can be accepted");
        }
        if (opts.serverNoContextTakeover) {
          accepted.server_no_context_takeover = true;
        }
        if (opts.clientNoContextTakeover) {
          accepted.client_no_context_takeover = true;
        }
        if (typeof opts.serverMaxWindowBits === "number") {
          accepted.server_max_window_bits = opts.serverMaxWindowBits;
        }
        if (typeof opts.clientMaxWindowBits === "number") {
          accepted.client_max_window_bits = opts.clientMaxWindowBits;
        } else if (accepted.client_max_window_bits === true || opts.clientMaxWindowBits === false) {
          delete accepted.client_max_window_bits;
        }
        return accepted;
      }
      /**
       * Accept the extension negotiation response.
       *
       * @param {Array} response The extension negotiation response
       * @return {Object} Accepted configuration
       * @private
       */
      acceptAsClient(response) {
        const params = response[0];
        if (this._options.clientNoContextTakeover === false && params.client_no_context_takeover) {
          throw new Error('Unexpected parameter "client_no_context_takeover"');
        }
        if (!params.client_max_window_bits) {
          if (typeof this._options.clientMaxWindowBits === "number") {
            params.client_max_window_bits = this._options.clientMaxWindowBits;
          }
        } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && params.client_max_window_bits > this._options.clientMaxWindowBits) {
          throw new Error(
            'Unexpected or invalid parameter "client_max_window_bits"'
          );
        }
        return params;
      }
      /**
       * Normalize parameters.
       *
       * @param {Array} configurations The extension negotiation offers/response
       * @return {Array} The offers/response with normalized parameters
       * @private
       */
      normalizeParams(configurations) {
        configurations.forEach((params) => {
          Object.keys(params).forEach((key) => {
            let value = params[key];
            if (value.length > 1) {
              throw new Error(`Parameter "${key}" must have only a single value`);
            }
            value = value[0];
            if (key === "client_max_window_bits") {
              if (value !== true) {
                if (!windowBitsRegex.test(value)) {
                  throw new TypeError(
                    `Invalid value for parameter "${key}": ${value}`
                  );
                }
                value = +value;
              } else if (!this._isServer) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else if (key === "server_max_window_bits") {
              if (!windowBitsRegex.test(value)) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
              value = +value;
            } else if (key === "client_no_context_takeover" || key === "server_no_context_takeover") {
              if (value !== true) {
                throw new TypeError(
                  `Invalid value for parameter "${key}": ${value}`
                );
              }
            } else {
              throw new Error(`Unknown parameter "${key}"`);
            }
            params[key] = value;
          });
        });
        return configurations;
      }
      /**
       * Decompress data. Concurrency limited.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      decompress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._decompress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Compress data. Concurrency limited.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @public
       */
      compress(data, fin, callback) {
        zlibLimiter.add((done) => {
          this._compress(data, fin, (err, result) => {
            done();
            callback(err, result);
          });
        });
      }
      /**
       * Decompress data.
       *
       * @param {Buffer} data Compressed data
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _decompress(data, fin, callback) {
        const endpoint = this._isServer ? "client" : "server";
        if (!this._inflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._inflate = zlib.createInflateRaw({
            ...this._options.zlibInflateOptions,
            windowBits
          });
          this._inflate[kPerMessageDeflate] = this;
          this._inflate[kTotalLength] = 0;
          this._inflate[kBuffers] = [];
          this._inflate.on("error", inflateOnError);
          this._inflate.on("data", inflateOnData);
        }
        this._inflate[kCallback] = callback;
        this._inflate.write(data);
        if (fin) this._inflate.write(TRAILER);
        this._inflate.flush(() => {
          const err = this._inflate[kError];
          if (err) {
            this._inflate.close();
            this._inflate = null;
            callback(err);
            return;
          }
          const concat = fin ? bufferUtil.concat : bufferUtil.concatSlow;
          const data2 = concat(this._inflate[kBuffers], this._inflate[kTotalLength]);
          if (this._inflate._readableState.endEmitted) {
            this._inflate.close();
            this._inflate = null;
          } else {
            this._inflate[kTotalLength] = 0;
            this._inflate[kBuffers] = [];
            if (fin && this.params[`${endpoint}_no_context_takeover`]) {
              this._inflate.reset();
            }
          }
          callback(null, data2);
        });
      }
      /**
       * Compress data.
       *
       * @param {(Buffer|String)} data Data to compress
       * @param {Boolean} fin Specifies whether or not this is the last fragment
       * @param {Function} callback Callback
       * @private
       */
      _compress(data, fin, callback) {
        const endpoint = this._isServer ? "server" : "client";
        if (!this._deflate) {
          const key = `${endpoint}_max_window_bits`;
          const windowBits = typeof this.params[key] !== "number" ? zlib.Z_DEFAULT_WINDOWBITS : this.params[key];
          this._deflate = zlib.createDeflateRaw({
            ...this._options.zlibDeflateOptions,
            windowBits
          });
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          this._deflate.on("data", deflateOnData);
        }
        this._deflate[kCallback] = callback;
        this._deflate.write(data);
        this._deflate.flush(zlib.Z_SYNC_FLUSH, () => {
          if (!this._deflate) {
            return;
          }
          let data2 = bufferUtil.concat(
            this._deflate[kBuffers],
            this._deflate[kTotalLength]
          );
          if (fin) {
            data2 = new FastBuffer(data2.buffer, data2.byteOffset, data2.length - 4);
          }
          this._deflate[kCallback] = null;
          this._deflate[kTotalLength] = 0;
          this._deflate[kBuffers] = [];
          if (fin && this.params[`${endpoint}_no_context_takeover`]) {
            this._deflate.reset();
          }
          callback(null, data2);
        });
      }
    };
    module2.exports = PerMessageDeflate2;
    function deflateOnData(chunk) {
      this[kBuffers].push(chunk);
      this[kTotalLength] += chunk.length;
    }
    function inflateOnData(chunk) {
      this[kTotalLength] += chunk.length;
      if (this[kPerMessageDeflate]._maxPayload < 1 || this[kTotalLength] <= this[kPerMessageDeflate]._maxPayload) {
        this[kBuffers].push(chunk);
        return;
      }
      this[kError] = new RangeError("Max payload size exceeded");
      this[kError].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
      this[kError][kStatusCode] = 1009;
      this.removeListener("data", inflateOnData);
      this.reset();
    }
    function inflateOnError(err) {
      this[kPerMessageDeflate]._inflate = null;
      if (this[kError]) {
        this[kCallback](this[kError]);
        return;
      }
      err[kStatusCode] = 1007;
      this[kCallback](err);
    }
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/validation.js
var require_validation = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/validation.js"(exports2, module2) {
    "use strict";
    var { isUtf8 } = require("buffer");
    var { hasBlob } = require_constants();
    var tokenChars = [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 0 - 15
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      // 16 - 31
      0,
      1,
      0,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      1,
      1,
      0,
      1,
      1,
      0,
      // 32 - 47
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      0,
      0,
      0,
      // 48 - 63
      0,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 64 - 79
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      0,
      0,
      1,
      1,
      // 80 - 95
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      // 96 - 111
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      0,
      1,
      0,
      1,
      0
      // 112 - 127
    ];
    function isValidStatusCode(code) {
      return code >= 1e3 && code <= 1014 && code !== 1004 && code !== 1005 && code !== 1006 || code >= 3e3 && code <= 4999;
    }
    function _isValidUTF8(buf) {
      const len = buf.length;
      let i = 0;
      while (i < len) {
        if ((buf[i] & 128) === 0) {
          i++;
        } else if ((buf[i] & 224) === 192) {
          if (i + 1 === len || (buf[i + 1] & 192) !== 128 || (buf[i] & 254) === 192) {
            return false;
          }
          i += 2;
        } else if ((buf[i] & 240) === 224) {
          if (i + 2 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || buf[i] === 224 && (buf[i + 1] & 224) === 128 || // Overlong
          buf[i] === 237 && (buf[i + 1] & 224) === 160) {
            return false;
          }
          i += 3;
        } else if ((buf[i] & 248) === 240) {
          if (i + 3 >= len || (buf[i + 1] & 192) !== 128 || (buf[i + 2] & 192) !== 128 || (buf[i + 3] & 192) !== 128 || buf[i] === 240 && (buf[i + 1] & 240) === 128 || // Overlong
          buf[i] === 244 && buf[i + 1] > 143 || buf[i] > 244) {
            return false;
          }
          i += 4;
        } else {
          return false;
        }
      }
      return true;
    }
    function isBlob(value) {
      return hasBlob && typeof value === "object" && typeof value.arrayBuffer === "function" && typeof value.type === "string" && typeof value.stream === "function" && (value[Symbol.toStringTag] === "Blob" || value[Symbol.toStringTag] === "File");
    }
    module2.exports = {
      isBlob,
      isValidStatusCode,
      isValidUTF8: _isValidUTF8,
      tokenChars
    };
    if (isUtf8) {
      module2.exports.isValidUTF8 = function(buf) {
        return buf.length < 24 ? _isValidUTF8(buf) : isUtf8(buf);
      };
    } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
      try {
        const isValidUTF8 = require("utf-8-validate");
        module2.exports.isValidUTF8 = function(buf) {
          return buf.length < 32 ? _isValidUTF8(buf) : isValidUTF8(buf);
        };
      } catch (e) {
      }
    }
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/receiver.js
var require_receiver = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/receiver.js"(exports2, module2) {
    "use strict";
    var { Writable } = require("stream");
    var PerMessageDeflate2 = require_permessage_deflate();
    var {
      BINARY_TYPES,
      EMPTY_BUFFER,
      kStatusCode,
      kWebSocket
    } = require_constants();
    var { concat, toArrayBuffer, unmask } = require_buffer_util();
    var { isValidStatusCode, isValidUTF8 } = require_validation();
    var FastBuffer = Buffer[Symbol.species];
    var GET_INFO = 0;
    var GET_PAYLOAD_LENGTH_16 = 1;
    var GET_PAYLOAD_LENGTH_64 = 2;
    var GET_MASK = 3;
    var GET_DATA = 4;
    var INFLATING = 5;
    var DEFER_EVENT = 6;
    var Receiver2 = class extends Writable {
      /**
       * Creates a Receiver instance.
       *
       * @param {Object} [options] Options object
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {String} [options.binaryType=nodebuffer] The type for binary data
       * @param {Object} [options.extensions] An object containing the negotiated
       *     extensions
       * @param {Boolean} [options.isServer=false] Specifies whether to operate in
       *     client or server mode
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message length
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       */
      constructor(options = {}) {
        super();
        this._allowSynchronousEvents = options.allowSynchronousEvents !== void 0 ? options.allowSynchronousEvents : true;
        this._binaryType = options.binaryType || BINARY_TYPES[0];
        this._extensions = options.extensions || {};
        this._isServer = !!options.isServer;
        this._maxBufferedChunks = options.maxBufferedChunks | 0;
        this._maxFragments = options.maxFragments | 0;
        this._maxPayload = options.maxPayload | 0;
        this._skipUTF8Validation = !!options.skipUTF8Validation;
        this[kWebSocket] = void 0;
        this._bufferedBytes = 0;
        this._buffers = [];
        this._compressed = false;
        this._payloadLength = 0;
        this._mask = void 0;
        this._fragmented = 0;
        this._masked = false;
        this._fin = false;
        this._opcode = 0;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._numFragments = 0;
        this._fragments = [];
        this._errored = false;
        this._loop = false;
        this._state = GET_INFO;
      }
      /**
       * Implements `Writable.prototype._write()`.
       *
       * @param {Buffer} chunk The chunk of data to write
       * @param {String} encoding The character encoding of `chunk`
       * @param {Function} cb Callback
       * @private
       */
      _write(chunk, encoding, cb) {
        if (this._errored || this._opcode === 8 && this._state === GET_INFO) {
          cb();
          return;
        }
        if (this._maxBufferedChunks > 0 && this._buffers.length >= this._maxBufferedChunks) {
          cb(
            this.createError(
              RangeError,
              "Too many buffered chunks",
              false,
              1008,
              "WS_ERR_TOO_MANY_BUFFERED_PARTS"
            )
          );
          return;
        }
        this._bufferedBytes += chunk.length;
        this._buffers.push(chunk);
        this.startLoop(cb);
      }
      /**
       * Consumes `n` bytes from the buffered data.
       *
       * @param {Number} n The number of bytes to consume
       * @return {Buffer} The consumed bytes
       * @private
       */
      consume(n) {
        this._bufferedBytes -= n;
        if (n === this._buffers[0].length) {
          const buf = this._buffers.shift();
          if (!this._fin && !this._compressed && this._state === GET_DATA && buf.length !== buf.buffer.byteLength) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(buf);
            return dst2;
          }
          return buf;
        }
        if (n < this._buffers[0].length) {
          const buf = this._buffers[0];
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + n,
            buf.length - n
          );
          if (!this._fin && !this._compressed && this._state === GET_DATA) {
            const dst2 = Buffer.allocUnsafeSlow(n);
            dst2.set(new Uint8Array(buf.buffer, buf.byteOffset, n));
            return dst2;
          }
          return new FastBuffer(buf.buffer, buf.byteOffset, n);
        }
        let dst;
        if (!this._fin && !this._compressed && this._state === GET_DATA) {
          dst = Buffer.allocUnsafeSlow(n);
        } else {
          dst = Buffer.allocUnsafe(n);
        }
        do {
          const buf = this._buffers[0];
          const offset = dst.length - n;
          if (n >= buf.length) {
            dst.set(this._buffers.shift(), offset);
          } else {
            dst.set(new Uint8Array(buf.buffer, buf.byteOffset, n), offset);
            this._buffers[0] = new FastBuffer(
              buf.buffer,
              buf.byteOffset + n,
              buf.length - n
            );
          }
          n -= buf.length;
        } while (n > 0);
        return dst;
      }
      /**
       * Starts the parsing loop.
       *
       * @param {Function} cb Callback
       * @private
       */
      startLoop(cb) {
        this._loop = true;
        do {
          switch (this._state) {
            case GET_INFO:
              this.getInfo(cb);
              break;
            case GET_PAYLOAD_LENGTH_16:
              this.getPayloadLength16(cb);
              break;
            case GET_PAYLOAD_LENGTH_64:
              this.getPayloadLength64(cb);
              break;
            case GET_MASK:
              this.getMask();
              break;
            case GET_DATA:
              this.getData(cb);
              break;
            case INFLATING:
            case DEFER_EVENT:
              this._loop = false;
              return;
          }
        } while (this._loop);
        if (!this._errored) cb();
      }
      /**
       * Reads the first two bytes of a frame.
       *
       * @param {Function} cb Callback
       * @private
       */
      getInfo(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        let buf = this._buffers[0];
        if (buf.length > 2) {
          this._bufferedBytes -= 2;
          this._buffers[0] = new FastBuffer(
            buf.buffer,
            buf.byteOffset + 2,
            buf.length - 2
          );
        } else {
          buf = this.consume(2);
        }
        if ((buf[0] & 48) !== 0) {
          const error3 = this.createError(
            RangeError,
            "RSV2 and RSV3 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_2_3"
          );
          cb(error3);
          return;
        }
        const compressed = (buf[0] & 64) === 64;
        if (compressed && !this._extensions[PerMessageDeflate2.extensionName]) {
          const error3 = this.createError(
            RangeError,
            "RSV1 must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_RSV_1"
          );
          cb(error3);
          return;
        }
        this._fin = (buf[0] & 128) === 128;
        this._opcode = buf[0] & 15;
        this._payloadLength = buf[1] & 127;
        if (this._opcode === 0) {
          if (compressed) {
            const error3 = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error3);
            return;
          }
          if (!this._fragmented) {
            const error3 = this.createError(
              RangeError,
              "invalid opcode 0",
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error3);
            return;
          }
          this._opcode = this._fragmented;
        } else if (this._opcode === 1 || this._opcode === 2) {
          if (this._fragmented) {
            const error3 = this.createError(
              RangeError,
              `invalid opcode ${this._opcode}`,
              true,
              1002,
              "WS_ERR_INVALID_OPCODE"
            );
            cb(error3);
            return;
          }
          this._compressed = compressed;
        } else if (this._opcode > 7 && this._opcode < 11) {
          if (!this._fin) {
            const error3 = this.createError(
              RangeError,
              "FIN must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_FIN"
            );
            cb(error3);
            return;
          }
          if (compressed) {
            const error3 = this.createError(
              RangeError,
              "RSV1 must be clear",
              true,
              1002,
              "WS_ERR_UNEXPECTED_RSV_1"
            );
            cb(error3);
            return;
          }
          if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
            const error3 = this.createError(
              RangeError,
              `invalid payload length ${this._payloadLength}`,
              true,
              1002,
              "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH"
            );
            cb(error3);
            return;
          }
        } else {
          const error3 = this.createError(
            RangeError,
            `invalid opcode ${this._opcode}`,
            true,
            1002,
            "WS_ERR_INVALID_OPCODE"
          );
          cb(error3);
          return;
        }
        if (!this._fin && !this._fragmented) this._fragmented = this._opcode;
        this._masked = (buf[1] & 128) === 128;
        if (this._isServer) {
          if (!this._masked) {
            const error3 = this.createError(
              RangeError,
              "MASK must be set",
              true,
              1002,
              "WS_ERR_EXPECTED_MASK"
            );
            cb(error3);
            return;
          }
        } else if (this._masked) {
          const error3 = this.createError(
            RangeError,
            "MASK must be clear",
            true,
            1002,
            "WS_ERR_UNEXPECTED_MASK"
          );
          cb(error3);
          return;
        }
        if (this._payloadLength === 126) this._state = GET_PAYLOAD_LENGTH_16;
        else if (this._payloadLength === 127) this._state = GET_PAYLOAD_LENGTH_64;
        else this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+16).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength16(cb) {
        if (this._bufferedBytes < 2) {
          this._loop = false;
          return;
        }
        this._payloadLength = this.consume(2).readUInt16BE(0);
        this.haveLength(cb);
      }
      /**
       * Gets extended payload length (7+64).
       *
       * @param {Function} cb Callback
       * @private
       */
      getPayloadLength64(cb) {
        if (this._bufferedBytes < 8) {
          this._loop = false;
          return;
        }
        const buf = this.consume(8);
        const num = buf.readUInt32BE(0);
        if (num > Math.pow(2, 53 - 32) - 1) {
          const error3 = this.createError(
            RangeError,
            "Unsupported WebSocket frame: payload length > 2^53 - 1",
            false,
            1009,
            "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH"
          );
          cb(error3);
          return;
        }
        this._payloadLength = num * Math.pow(2, 32) + buf.readUInt32BE(4);
        this.haveLength(cb);
      }
      /**
       * Payload length has been read.
       *
       * @param {Function} cb Callback
       * @private
       */
      haveLength(cb) {
        if (this._payloadLength && this._opcode < 8) {
          this._totalPayloadLength += this._payloadLength;
          if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
            const error3 = this.createError(
              RangeError,
              "Max payload size exceeded",
              false,
              1009,
              "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
            );
            cb(error3);
            return;
          }
        }
        if (this._masked) this._state = GET_MASK;
        else this._state = GET_DATA;
      }
      /**
       * Reads mask bytes.
       *
       * @private
       */
      getMask() {
        if (this._bufferedBytes < 4) {
          this._loop = false;
          return;
        }
        this._mask = this.consume(4);
        this._state = GET_DATA;
      }
      /**
       * Reads data bytes.
       *
       * @param {Function} cb Callback
       * @private
       */
      getData(cb) {
        let data = EMPTY_BUFFER;
        if (this._payloadLength) {
          if (this._bufferedBytes < this._payloadLength) {
            this._loop = false;
            return;
          }
          data = this.consume(this._payloadLength);
          if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
            unmask(data, this._mask);
          }
        }
        this._mask = void 0;
        if (this._opcode > 7) {
          this.controlMessage(data, cb);
          return;
        }
        if (this._maxFragments > 0 && ++this._numFragments > this._maxFragments) {
          const error3 = this.createError(
            RangeError,
            "Too many message fragments",
            false,
            1008,
            "WS_ERR_TOO_MANY_BUFFERED_PARTS"
          );
          cb(error3);
          return;
        }
        if (this._compressed) {
          this._state = INFLATING;
          this.decompress(data, cb);
          return;
        }
        if (data.length) {
          this._messageLength = this._totalPayloadLength;
          this._fragments.push(data);
        }
        this.dataMessage(cb);
      }
      /**
       * Decompresses data.
       *
       * @param {Buffer} data Compressed data
       * @param {Function} cb Callback
       * @private
       */
      decompress(data, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        perMessageDeflate.decompress(data, this._fin, (err, buf) => {
          if (err) return cb(err);
          if (buf.length) {
            this._messageLength += buf.length;
            if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
              const error3 = this.createError(
                RangeError,
                "Max payload size exceeded",
                false,
                1009,
                "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH"
              );
              cb(error3);
              return;
            }
            this._fragments.push(buf);
          }
          this.dataMessage(cb);
          if (this._state === GET_INFO) this.startLoop(cb);
        });
      }
      /**
       * Handles a data message.
       *
       * @param {Function} cb Callback
       * @private
       */
      dataMessage(cb) {
        if (!this._fin) {
          this._state = GET_INFO;
          return;
        }
        const messageLength = this._messageLength;
        const fragments = this._fragments;
        this._totalPayloadLength = 0;
        this._messageLength = 0;
        this._fragmented = 0;
        this._numFragments = 0;
        this._fragments = [];
        if (this._opcode === 2) {
          let data;
          if (this._binaryType === "nodebuffer") {
            data = concat(fragments, messageLength);
          } else if (this._binaryType === "arraybuffer") {
            data = toArrayBuffer(concat(fragments, messageLength));
          } else if (this._binaryType === "blob") {
            data = new Blob(fragments);
          } else {
            data = fragments;
          }
          if (this._allowSynchronousEvents) {
            this.emit("message", data, true);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", data, true);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        } else {
          const buf = concat(fragments, messageLength);
          if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
            const error3 = this.createError(
              Error,
              "invalid UTF-8 sequence",
              true,
              1007,
              "WS_ERR_INVALID_UTF8"
            );
            cb(error3);
            return;
          }
          if (this._state === INFLATING || this._allowSynchronousEvents) {
            this.emit("message", buf, false);
            this._state = GET_INFO;
          } else {
            this._state = DEFER_EVENT;
            setImmediate(() => {
              this.emit("message", buf, false);
              this._state = GET_INFO;
              this.startLoop(cb);
            });
          }
        }
      }
      /**
       * Handles a control message.
       *
       * @param {Buffer} data Data to handle
       * @return {(Error|RangeError|undefined)} A possible error
       * @private
       */
      controlMessage(data, cb) {
        if (this._opcode === 8) {
          if (data.length === 0) {
            this._loop = false;
            this.emit("conclude", 1005, EMPTY_BUFFER);
            this.end();
          } else {
            const code = data.readUInt16BE(0);
            if (!isValidStatusCode(code)) {
              const error3 = this.createError(
                RangeError,
                `invalid status code ${code}`,
                true,
                1002,
                "WS_ERR_INVALID_CLOSE_CODE"
              );
              cb(error3);
              return;
            }
            const buf = new FastBuffer(
              data.buffer,
              data.byteOffset + 2,
              data.length - 2
            );
            if (!this._skipUTF8Validation && !isValidUTF8(buf)) {
              const error3 = this.createError(
                Error,
                "invalid UTF-8 sequence",
                true,
                1007,
                "WS_ERR_INVALID_UTF8"
              );
              cb(error3);
              return;
            }
            this._loop = false;
            this.emit("conclude", code, buf);
            this.end();
          }
          this._state = GET_INFO;
          return;
        }
        if (this._allowSynchronousEvents) {
          this.emit(this._opcode === 9 ? "ping" : "pong", data);
          this._state = GET_INFO;
        } else {
          this._state = DEFER_EVENT;
          setImmediate(() => {
            this.emit(this._opcode === 9 ? "ping" : "pong", data);
            this._state = GET_INFO;
            this.startLoop(cb);
          });
        }
      }
      /**
       * Builds an error object.
       *
       * @param {function(new:Error|RangeError)} ErrorCtor The error constructor
       * @param {String} message The error message
       * @param {Boolean} prefix Specifies whether or not to add a default prefix to
       *     `message`
       * @param {Number} statusCode The status code
       * @param {String} errorCode The exposed error code
       * @return {(Error|RangeError)} The error
       * @private
       */
      createError(ErrorCtor, message, prefix, statusCode, errorCode) {
        this._loop = false;
        this._errored = true;
        const err = new ErrorCtor(
          prefix ? `Invalid WebSocket frame: ${message}` : message
        );
        Error.captureStackTrace(err, this.createError);
        err.code = errorCode;
        err[kStatusCode] = statusCode;
        return err;
      }
    };
    module2.exports = Receiver2;
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/sender.js
var require_sender = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/sender.js"(exports2, module2) {
    "use strict";
    var { Duplex } = require("stream");
    var { randomFillSync } = require("crypto");
    var {
      types: { isUint8Array }
    } = require("util");
    var PerMessageDeflate2 = require_permessage_deflate();
    var { EMPTY_BUFFER, kWebSocket, NOOP } = require_constants();
    var { isBlob, isValidStatusCode } = require_validation();
    var { mask: applyMask, toBuffer } = require_buffer_util();
    var kByteLength = /* @__PURE__ */ Symbol("kByteLength");
    var maskBuffer = Buffer.alloc(4);
    var RANDOM_POOL_SIZE = 8 * 1024;
    var randomPool;
    var randomPoolPointer = RANDOM_POOL_SIZE;
    var DEFAULT = 0;
    var DEFLATING = 1;
    var GET_BLOB_DATA = 2;
    var Sender2 = class _Sender {
      /**
       * Creates a Sender instance.
       *
       * @param {Duplex} socket The connection socket
       * @param {Object} [extensions] An object containing the negotiated extensions
       * @param {Function} [generateMask] The function used to generate the masking
       *     key
       */
      constructor(socket, extensions, generateMask) {
        this._extensions = extensions || {};
        if (generateMask) {
          this._generateMask = generateMask;
          this._maskBuffer = Buffer.alloc(4);
        }
        this._socket = socket;
        this._firstFragment = true;
        this._compress = false;
        this._bufferedBytes = 0;
        this._queue = [];
        this._state = DEFAULT;
        this.onerror = NOOP;
        this[kWebSocket] = void 0;
      }
      /**
       * Frames a piece of data according to the HyBi WebSocket protocol.
       *
       * @param {(Buffer|String)} data The data to frame
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @return {(Buffer|String)[]} The framed data
       * @public
       */
      static frame(data, options) {
        let mask;
        let merge2 = false;
        let offset = 2;
        let skipMasking = false;
        if (options.mask) {
          mask = options.maskBuffer || maskBuffer;
          if (options.generateMask) {
            options.generateMask(mask);
          } else {
            if (randomPoolPointer === RANDOM_POOL_SIZE) {
              if (randomPool === void 0) {
                randomPool = Buffer.alloc(RANDOM_POOL_SIZE);
              }
              randomFillSync(randomPool, 0, RANDOM_POOL_SIZE);
              randomPoolPointer = 0;
            }
            mask[0] = randomPool[randomPoolPointer++];
            mask[1] = randomPool[randomPoolPointer++];
            mask[2] = randomPool[randomPoolPointer++];
            mask[3] = randomPool[randomPoolPointer++];
          }
          skipMasking = (mask[0] | mask[1] | mask[2] | mask[3]) === 0;
          offset = 6;
        }
        let dataLength;
        if (typeof data === "string") {
          if ((!options.mask || skipMasking) && options[kByteLength] !== void 0) {
            dataLength = options[kByteLength];
          } else {
            data = Buffer.from(data);
            dataLength = data.length;
          }
        } else {
          dataLength = data.length;
          merge2 = options.mask && options.readOnly && !skipMasking;
        }
        let payloadLength = dataLength;
        if (dataLength >= 65536) {
          offset += 8;
          payloadLength = 127;
        } else if (dataLength > 125) {
          offset += 2;
          payloadLength = 126;
        }
        const target = Buffer.allocUnsafe(merge2 ? dataLength + offset : offset);
        target[0] = options.fin ? options.opcode | 128 : options.opcode;
        if (options.rsv1) target[0] |= 64;
        target[1] = payloadLength;
        if (payloadLength === 126) {
          target.writeUInt16BE(dataLength, 2);
        } else if (payloadLength === 127) {
          target[2] = target[3] = 0;
          target.writeUIntBE(dataLength, 4, 6);
        }
        if (!options.mask) {
          return dataLength ? [target, data] : [target];
        }
        target[1] |= 128;
        target[offset - 4] = mask[0];
        target[offset - 3] = mask[1];
        target[offset - 2] = mask[2];
        target[offset - 1] = mask[3];
        if (!dataLength) return [target];
        if (skipMasking) return [target, data];
        if (merge2) {
          applyMask(data, mask, target, offset, dataLength);
          return [target];
        }
        applyMask(data, mask, data, 0, dataLength);
        return [target, data];
      }
      /**
       * Sends a close message to the other peer.
       *
       * @param {Number} [code] The status code component of the body
       * @param {(String|Buffer)} [data] The message component of the body
       * @param {Boolean} [mask=false] Specifies whether or not to mask the message
       * @param {Function} [cb] Callback
       * @public
       */
      close(code, data, mask, cb) {
        let buf;
        if (code === void 0) {
          buf = EMPTY_BUFFER;
        } else if (typeof code !== "number" || !isValidStatusCode(code)) {
          throw new TypeError("First argument must be a valid error code number");
        } else if (data === void 0 || !data.length) {
          buf = Buffer.allocUnsafe(2);
          buf.writeUInt16BE(code, 0);
        } else {
          const length = Buffer.byteLength(data);
          if (length > 123) {
            throw new RangeError("The message must not be greater than 123 bytes");
          }
          buf = Buffer.allocUnsafe(2 + length);
          buf.writeUInt16BE(code, 0);
          if (typeof data === "string") {
            buf.write(data, 2);
          } else if (isUint8Array(data)) {
            buf.set(data, 2);
          } else {
            throw new TypeError("Second argument must be a string or a Uint8Array");
          }
        }
        const options = {
          [kByteLength]: buf.length,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 8,
          readOnly: false,
          rsv1: false
        };
        if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, buf, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(buf, options), cb);
        }
      }
      /**
       * Sends a ping message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      ping(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 9,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a pong message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Boolean} [mask=false] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback
       * @public
       */
      pong(data, mask, cb) {
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (byteLength > 125) {
          throw new RangeError("The data size must not be greater than 125 bytes");
        }
        const options = {
          [kByteLength]: byteLength,
          fin: true,
          generateMask: this._generateMask,
          mask,
          maskBuffer: this._maskBuffer,
          opcode: 10,
          readOnly,
          rsv1: false
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, false, options, cb]);
          } else {
            this.getBlobData(data, false, options, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, false, options, cb]);
        } else {
          this.sendFrame(_Sender.frame(data, options), cb);
        }
      }
      /**
       * Sends a data message to the other peer.
       *
       * @param {*} data The message to send
       * @param {Object} options Options object
       * @param {Boolean} [options.binary=false] Specifies whether `data` is binary
       *     or text
       * @param {Boolean} [options.compress=false] Specifies whether or not to
       *     compress `data`
       * @param {Boolean} [options.fin=false] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Function} [cb] Callback
       * @public
       */
      send(data, options, cb) {
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        let opcode = options.binary ? 2 : 1;
        let rsv1 = options.compress;
        let byteLength;
        let readOnly;
        if (typeof data === "string") {
          byteLength = Buffer.byteLength(data);
          readOnly = false;
        } else if (isBlob(data)) {
          byteLength = data.size;
          readOnly = false;
        } else {
          data = toBuffer(data);
          byteLength = data.length;
          readOnly = toBuffer.readOnly;
        }
        if (this._firstFragment) {
          this._firstFragment = false;
          if (rsv1 && perMessageDeflate && perMessageDeflate.params[perMessageDeflate._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
            rsv1 = byteLength >= perMessageDeflate._threshold;
          }
          this._compress = rsv1;
        } else {
          rsv1 = false;
          opcode = 0;
        }
        if (options.fin) this._firstFragment = true;
        const opts = {
          [kByteLength]: byteLength,
          fin: options.fin,
          generateMask: this._generateMask,
          mask: options.mask,
          maskBuffer: this._maskBuffer,
          opcode,
          readOnly,
          rsv1
        };
        if (isBlob(data)) {
          if (this._state !== DEFAULT) {
            this.enqueue([this.getBlobData, data, this._compress, opts, cb]);
          } else {
            this.getBlobData(data, this._compress, opts, cb);
          }
        } else if (this._state !== DEFAULT) {
          this.enqueue([this.dispatch, data, this._compress, opts, cb]);
        } else {
          this.dispatch(data, this._compress, opts, cb);
        }
      }
      /**
       * Gets the contents of a blob as binary data.
       *
       * @param {Blob} blob The blob
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     the data
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      getBlobData(blob, compress, options, cb) {
        this._bufferedBytes += options[kByteLength];
        this._state = GET_BLOB_DATA;
        blob.arrayBuffer().then((arrayBuffer) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while the blob was being read"
            );
            process.nextTick(callCallbacks, this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          const data = toBuffer(arrayBuffer);
          if (!compress) {
            this._state = DEFAULT;
            this.sendFrame(_Sender.frame(data, options), cb);
            this.dequeue();
          } else {
            this.dispatch(data, compress, options, cb);
          }
        }).catch((err) => {
          process.nextTick(onError, this, err, cb);
        });
      }
      /**
       * Dispatches a message.
       *
       * @param {(Buffer|String)} data The message to send
       * @param {Boolean} [compress=false] Specifies whether or not to compress
       *     `data`
       * @param {Object} options Options object
       * @param {Boolean} [options.fin=false] Specifies whether or not to set the
       *     FIN bit
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Boolean} [options.mask=false] Specifies whether or not to mask
       *     `data`
       * @param {Buffer} [options.maskBuffer] The buffer used to store the masking
       *     key
       * @param {Number} options.opcode The opcode
       * @param {Boolean} [options.readOnly=false] Specifies whether `data` can be
       *     modified
       * @param {Boolean} [options.rsv1=false] Specifies whether or not to set the
       *     RSV1 bit
       * @param {Function} [cb] Callback
       * @private
       */
      dispatch(data, compress, options, cb) {
        if (!compress) {
          this.sendFrame(_Sender.frame(data, options), cb);
          return;
        }
        const perMessageDeflate = this._extensions[PerMessageDeflate2.extensionName];
        this._bufferedBytes += options[kByteLength];
        this._state = DEFLATING;
        perMessageDeflate.compress(data, options.fin, (_, buf) => {
          if (this._socket.destroyed) {
            const err = new Error(
              "The socket was closed while data was being compressed"
            );
            callCallbacks(this, err, cb);
            return;
          }
          this._bufferedBytes -= options[kByteLength];
          this._state = DEFAULT;
          options.readOnly = false;
          this.sendFrame(_Sender.frame(buf, options), cb);
          this.dequeue();
        });
      }
      /**
       * Executes queued send operations.
       *
       * @private
       */
      dequeue() {
        while (this._state === DEFAULT && this._queue.length) {
          const params = this._queue.shift();
          this._bufferedBytes -= params[3][kByteLength];
          Reflect.apply(params[0], this, params.slice(1));
        }
      }
      /**
       * Enqueues a send operation.
       *
       * @param {Array} params Send operation parameters.
       * @private
       */
      enqueue(params) {
        this._bufferedBytes += params[3][kByteLength];
        this._queue.push(params);
      }
      /**
       * Sends a frame.
       *
       * @param {(Buffer | String)[]} list The frame to send
       * @param {Function} [cb] Callback
       * @private
       */
      sendFrame(list, cb) {
        if (list.length === 2) {
          this._socket.cork();
          this._socket.write(list[0]);
          this._socket.write(list[1], cb);
          this._socket.uncork();
        } else {
          this._socket.write(list[0], cb);
        }
      }
    };
    module2.exports = Sender2;
    function callCallbacks(sender, err, cb) {
      if (typeof cb === "function") cb(err);
      for (let i = 0; i < sender._queue.length; i++) {
        const params = sender._queue[i];
        const callback = params[params.length - 1];
        if (typeof callback === "function") callback(err);
      }
    }
    function onError(sender, err, cb) {
      callCallbacks(sender, err, cb);
      sender.onerror(err);
    }
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/event-target.js
var require_event_target = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/event-target.js"(exports2, module2) {
    "use strict";
    var { kForOnEventAttribute, kListener } = require_constants();
    var kCode = /* @__PURE__ */ Symbol("kCode");
    var kData = /* @__PURE__ */ Symbol("kData");
    var kError = /* @__PURE__ */ Symbol("kError");
    var kMessage = /* @__PURE__ */ Symbol("kMessage");
    var kReason = /* @__PURE__ */ Symbol("kReason");
    var kTarget = /* @__PURE__ */ Symbol("kTarget");
    var kType = /* @__PURE__ */ Symbol("kType");
    var kWasClean = /* @__PURE__ */ Symbol("kWasClean");
    var Event = class {
      /**
       * Create a new `Event`.
       *
       * @param {String} type The name of the event
       * @throws {TypeError} If the `type` argument is not specified
       */
      constructor(type) {
        this[kTarget] = null;
        this[kType] = type;
      }
      /**
       * @type {*}
       */
      get target() {
        return this[kTarget];
      }
      /**
       * @type {String}
       */
      get type() {
        return this[kType];
      }
    };
    Object.defineProperty(Event.prototype, "target", { enumerable: true });
    Object.defineProperty(Event.prototype, "type", { enumerable: true });
    var CloseEvent = class extends Event {
      /**
       * Create a new `CloseEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {Number} [options.code=0] The status code explaining why the
       *     connection was closed
       * @param {String} [options.reason=''] A human-readable string explaining why
       *     the connection was closed
       * @param {Boolean} [options.wasClean=false] Indicates whether or not the
       *     connection was cleanly closed
       */
      constructor(type, options = {}) {
        super(type);
        this[kCode] = options.code === void 0 ? 0 : options.code;
        this[kReason] = options.reason === void 0 ? "" : options.reason;
        this[kWasClean] = options.wasClean === void 0 ? false : options.wasClean;
      }
      /**
       * @type {Number}
       */
      get code() {
        return this[kCode];
      }
      /**
       * @type {String}
       */
      get reason() {
        return this[kReason];
      }
      /**
       * @type {Boolean}
       */
      get wasClean() {
        return this[kWasClean];
      }
    };
    Object.defineProperty(CloseEvent.prototype, "code", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "reason", { enumerable: true });
    Object.defineProperty(CloseEvent.prototype, "wasClean", { enumerable: true });
    var ErrorEvent = class extends Event {
      /**
       * Create a new `ErrorEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.error=null] The error that generated this event
       * @param {String} [options.message=''] The error message
       */
      constructor(type, options = {}) {
        super(type);
        this[kError] = options.error === void 0 ? null : options.error;
        this[kMessage] = options.message === void 0 ? "" : options.message;
      }
      /**
       * @type {*}
       */
      get error() {
        return this[kError];
      }
      /**
       * @type {String}
       */
      get message() {
        return this[kMessage];
      }
    };
    Object.defineProperty(ErrorEvent.prototype, "error", { enumerable: true });
    Object.defineProperty(ErrorEvent.prototype, "message", { enumerable: true });
    var MessageEvent = class extends Event {
      /**
       * Create a new `MessageEvent`.
       *
       * @param {String} type The name of the event
       * @param {Object} [options] A dictionary object that allows for setting
       *     attributes via object members of the same name
       * @param {*} [options.data=null] The message content
       */
      constructor(type, options = {}) {
        super(type);
        this[kData] = options.data === void 0 ? null : options.data;
      }
      /**
       * @type {*}
       */
      get data() {
        return this[kData];
      }
    };
    Object.defineProperty(MessageEvent.prototype, "data", { enumerable: true });
    var EventTarget = {
      /**
       * Register an event listener.
       *
       * @param {String} type A string representing the event type to listen for
       * @param {(Function|Object)} handler The listener to add
       * @param {Object} [options] An options object specifies characteristics about
       *     the event listener
       * @param {Boolean} [options.once=false] A `Boolean` indicating that the
       *     listener should be invoked at most once after being added. If `true`,
       *     the listener would be automatically removed when invoked.
       * @public
       */
      addEventListener(type, handler, options = {}) {
        for (const listener of this.listeners(type)) {
          if (!options[kForOnEventAttribute] && listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            return;
          }
        }
        let wrapper;
        if (type === "message") {
          wrapper = function onMessage(data, isBinary) {
            const event = new MessageEvent("message", {
              data: isBinary ? data : data.toString()
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "close") {
          wrapper = function onClose(code, message) {
            const event = new CloseEvent("close", {
              code,
              reason: message.toString(),
              wasClean: this._closeFrameReceived && this._closeFrameSent
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "error") {
          wrapper = function onError(error3) {
            const event = new ErrorEvent("error", {
              error: error3,
              message: error3.message
            });
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else if (type === "open") {
          wrapper = function onOpen() {
            const event = new Event("open");
            event[kTarget] = this;
            callListener(handler, this, event);
          };
        } else {
          return;
        }
        wrapper[kForOnEventAttribute] = !!options[kForOnEventAttribute];
        wrapper[kListener] = handler;
        if (options.once) {
          this.once(type, wrapper);
        } else {
          this.on(type, wrapper);
        }
      },
      /**
       * Remove an event listener.
       *
       * @param {String} type A string representing the event type to remove
       * @param {(Function|Object)} handler The listener to remove
       * @public
       */
      removeEventListener(type, handler) {
        for (const listener of this.listeners(type)) {
          if (listener[kListener] === handler && !listener[kForOnEventAttribute]) {
            this.removeListener(type, listener);
            break;
          }
        }
      }
    };
    module2.exports = {
      CloseEvent,
      ErrorEvent,
      Event,
      EventTarget,
      MessageEvent
    };
    function callListener(listener, thisArg, event) {
      if (typeof listener === "object" && listener.handleEvent) {
        listener.handleEvent.call(listener, event);
      } else {
        listener.call(thisArg, event);
      }
    }
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/extension.js
var require_extension = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/extension.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function push(dest, name, elem) {
      if (dest[name] === void 0) dest[name] = [elem];
      else dest[name].push(elem);
    }
    function parse2(header) {
      const offers = /* @__PURE__ */ Object.create(null);
      let params = /* @__PURE__ */ Object.create(null);
      let mustUnescape = false;
      let isEscaping = false;
      let inQuotes = false;
      let extensionName;
      let paramName;
      let start = -1;
      let code = -1;
      let end = -1;
      let i = 0;
      for (; i < header.length; i++) {
        code = header.charCodeAt(i);
        if (extensionName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (i !== 0 && (code === 32 || code === 9)) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            const name = header.slice(start, end);
            if (code === 44) {
              push(offers, name, params);
              params = /* @__PURE__ */ Object.create(null);
            } else {
              extensionName = name;
            }
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else if (paramName === void 0) {
          if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (code === 32 || code === 9) {
            if (end === -1 && start !== -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            push(params, header.slice(start, end), true);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            start = end = -1;
          } else if (code === 61 && start !== -1 && end === -1) {
            paramName = header.slice(start, i);
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        } else {
          if (isEscaping) {
            if (tokenChars[code] !== 1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (start === -1) start = i;
            else if (!mustUnescape) mustUnescape = true;
            isEscaping = false;
          } else if (inQuotes) {
            if (tokenChars[code] === 1) {
              if (start === -1) start = i;
            } else if (code === 34 && start !== -1) {
              inQuotes = false;
              end = i;
            } else if (code === 92) {
              isEscaping = true;
            } else {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
          } else if (code === 34 && header.charCodeAt(i - 1) === 61) {
            inQuotes = true;
          } else if (end === -1 && tokenChars[code] === 1) {
            if (start === -1) start = i;
          } else if (start !== -1 && (code === 32 || code === 9)) {
            if (end === -1) end = i;
          } else if (code === 59 || code === 44) {
            if (start === -1) {
              throw new SyntaxError(`Unexpected character at index ${i}`);
            }
            if (end === -1) end = i;
            let value = header.slice(start, end);
            if (mustUnescape) {
              value = value.replace(/\\/g, "");
              mustUnescape = false;
            }
            push(params, paramName, value);
            if (code === 44) {
              push(offers, extensionName, params);
              params = /* @__PURE__ */ Object.create(null);
              extensionName = void 0;
            }
            paramName = void 0;
            start = end = -1;
          } else {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
        }
      }
      if (start === -1 || inQuotes || code === 32 || code === 9) {
        throw new SyntaxError("Unexpected end of input");
      }
      if (end === -1) end = i;
      const token = header.slice(start, end);
      if (extensionName === void 0) {
        push(offers, token, params);
      } else {
        if (paramName === void 0) {
          push(params, token, true);
        } else if (mustUnescape) {
          push(params, paramName, token.replace(/\\/g, ""));
        } else {
          push(params, paramName, token);
        }
        push(offers, extensionName, params);
      }
      return offers;
    }
    function format(extensions) {
      return Object.keys(extensions).map((extension2) => {
        let configurations = extensions[extension2];
        if (!Array.isArray(configurations)) configurations = [configurations];
        return configurations.map((params) => {
          return [extension2].concat(
            Object.keys(params).map((k) => {
              let values = params[k];
              if (!Array.isArray(values)) values = [values];
              return values.map((v) => v === true ? k : `${k}=${v}`).join("; ");
            })
          ).join("; ");
        }).join(", ");
      }).join(", ");
    }
    module2.exports = { format, parse: parse2 };
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/websocket.js
var require_websocket = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/websocket.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var https = require("https");
    var http = require("http");
    var net = require("net");
    var querystring = require("querystring");
    var tls = require("tls");
    var { randomBytes, createHash } = require("crypto");
    var { Duplex, Readable } = require("stream");
    var { URL: URL2 } = require("url");
    var PerMessageDeflate2 = require_permessage_deflate();
    var Receiver2 = require_receiver();
    var Sender2 = require_sender();
    var { isBlob } = require_validation();
    var {
      BINARY_TYPES,
      CLOSE_TIMEOUT,
      EMPTY_BUFFER,
      GUID,
      kForOnEventAttribute,
      kListener,
      kStatusCode,
      kWebSocket,
      NOOP
    } = require_constants();
    var {
      EventTarget: { addEventListener, removeEventListener }
    } = require_event_target();
    var { format, parse: parse2 } = require_extension();
    var { toBuffer } = require_buffer_util();
    var kAborted = /* @__PURE__ */ Symbol("kAborted");
    var protocolVersions = [8, 13];
    var readyStates = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
    var subprotocolRegex = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
    var WebSocket2 = class _WebSocket extends EventEmitter {
      /**
       * Create a new `WebSocket`.
       *
       * @param {(String|URL)} address The URL to which to connect
       * @param {(String|String[])} [protocols] The subprotocols
       * @param {Object} [options] Connection options
       */
      constructor(address, protocols, options) {
        super();
        this._binaryType = BINARY_TYPES[0];
        this._closeCode = 1006;
        this._closeFrameReceived = false;
        this._closeFrameSent = false;
        this._closeMessage = EMPTY_BUFFER;
        this._closeTimer = null;
        this._errorEmitted = false;
        this._extensions = {};
        this._paused = false;
        this._protocol = "";
        this._readyState = _WebSocket.CONNECTING;
        this._receiver = null;
        this._sender = null;
        this._socket = null;
        if (address !== null) {
          this._bufferedAmount = 0;
          this._isServer = false;
          this._redirects = 0;
          if (protocols === void 0) {
            if (!options || options.protocols === void 0) {
              protocols = [];
            } else if (Array.isArray(options.protocols)) {
              protocols = options.protocols;
            } else {
              protocols = [options.protocols];
            }
          } else if (!Array.isArray(protocols)) {
            if (typeof protocols === "object" && protocols !== null) {
              options = protocols;
              if (options.protocols === void 0) {
                protocols = [];
              } else if (Array.isArray(options.protocols)) {
                protocols = options.protocols;
              } else {
                protocols = [options.protocols];
              }
            } else {
              protocols = [protocols];
            }
          }
          options = initAsClient(this, address, protocols, options);
        } else {
          this._isServer = true;
        }
        if (options.autoPong) {
          this._autoPong = true;
          this._autoPongComplete = () => autoPongComplete(this);
          this._pendingAutoPongs = 0;
          this._maxPendingAutoPongs = options.maxPendingAutoPongs | 0;
        }
        this._closeTimeout = options.closeTimeout;
      }
      /**
       * For historical reasons, the custom "nodebuffer" type is used by the default
       * instead of "blob".
       *
       * @type {String}
       */
      get binaryType() {
        return this._binaryType;
      }
      set binaryType(type) {
        if (!BINARY_TYPES.includes(type)) return;
        this._binaryType = type;
        if (this._receiver) this._receiver._binaryType = type;
      }
      /**
       * @type {Number}
       */
      get bufferedAmount() {
        if (!this._socket) return this._bufferedAmount;
        return this._socket._writableState.length + this._sender._bufferedBytes;
      }
      /**
       * @type {String}
       */
      get extensions() {
        return Object.keys(this._extensions).join();
      }
      /**
       * @type {Boolean}
       */
      get isPaused() {
        return this._paused;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onclose() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onerror() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onopen() {
        return null;
      }
      /**
       * @type {Function}
       */
      /* istanbul ignore next */
      get onmessage() {
        return null;
      }
      /**
       * @type {String}
       */
      get protocol() {
        return this._protocol;
      }
      /**
       * @type {Number}
       */
      get readyState() {
        return this._readyState;
      }
      /**
       * @type {String}
       */
      get url() {
        return this._url;
      }
      /**
       * Set up the socket and the internal resources.
       *
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Object} options Options object
       * @param {Boolean} [options.allowSynchronousEvents=false] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Function} [options.generateMask] The function used to generate the
       *     masking key
       * @param {Number} [options.maxBufferedChunks=0] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=0] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=0] The maximum allowed message size
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @private
       */
      setSocket(socket, head, options) {
        const receiver = new Receiver2({
          allowSynchronousEvents: options.allowSynchronousEvents,
          binaryType: this.binaryType,
          extensions: this._extensions,
          isServer: this._isServer,
          maxBufferedChunks: options.maxBufferedChunks,
          maxFragments: options.maxFragments,
          maxPayload: options.maxPayload,
          skipUTF8Validation: options.skipUTF8Validation
        });
        const sender = new Sender2(socket, this._extensions, options.generateMask);
        this._receiver = receiver;
        this._sender = sender;
        this._socket = socket;
        receiver[kWebSocket] = this;
        sender[kWebSocket] = this;
        socket[kWebSocket] = this;
        receiver.on("conclude", receiverOnConclude);
        receiver.on("drain", receiverOnDrain);
        receiver.on("error", receiverOnError);
        receiver.on("message", receiverOnMessage);
        receiver.on("ping", receiverOnPing);
        receiver.on("pong", receiverOnPong);
        sender.onerror = senderOnError;
        if (socket.setTimeout) socket.setTimeout(0);
        if (socket.setNoDelay) socket.setNoDelay();
        if (head.length > 0) socket.unshift(head);
        socket.on("close", socketOnClose);
        socket.on("data", socketOnData);
        socket.on("end", socketOnEnd);
        socket.on("error", socketOnError);
        this._readyState = _WebSocket.OPEN;
        this.emit("open");
      }
      /**
       * Emit the `'close'` event.
       *
       * @private
       */
      emitClose() {
        if (!this._socket) {
          this._readyState = _WebSocket.CLOSED;
          this.emit("close", this._closeCode, this._closeMessage);
          return;
        }
        if (this._extensions[PerMessageDeflate2.extensionName]) {
          this._extensions[PerMessageDeflate2.extensionName].cleanup();
        }
        this._receiver.removeAllListeners();
        this._readyState = _WebSocket.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
      }
      /**
       * Start a closing handshake.
       *
       *          +----------+   +-----------+   +----------+
       *     - - -|ws.close()|-->|close frame|-->|ws.close()|- - -
       *    |     +----------+   +-----------+   +----------+     |
       *          +----------+   +-----------+         |
       * CLOSING  |ws.close()|<--|close frame|<--+-----+       CLOSING
       *          +----------+   +-----------+   |
       *    |           |                        |   +---+        |
       *                +------------------------+-->|fin| - - - -
       *    |         +---+                      |   +---+
       *     - - - - -|fin|<---------------------+
       *              +---+
       *
       * @param {Number} [code] Status code explaining why the connection is closing
       * @param {(String|Buffer)} [data] The reason why the connection is
       *     closing
       * @public
       */
      close(code, data) {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this.readyState === _WebSocket.CLOSING) {
          if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
            this._socket.end();
          }
          return;
        }
        this._sender.close(code, data, !this._isServer, (err) => {
          if (err) return;
          this._closeFrameSent = true;
          if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
            this._socket.end();
          }
        });
        this._readyState = _WebSocket.CLOSING;
        setCloseTimer(this);
      }
      /**
       * Pause the socket.
       *
       * @public
       */
      pause() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = true;
        this._socket.pause();
      }
      /**
       * Send a ping.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the ping is sent
       * @public
       */
      ping(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.ping(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Send a pong.
       *
       * @param {*} [data] The data to send
       * @param {Boolean} [mask] Indicates whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when the pong is sent
       * @public
       */
      pong(data, mask, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof data === "function") {
          cb = data;
          data = mask = void 0;
        } else if (typeof mask === "function") {
          cb = mask;
          mask = void 0;
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        if (mask === void 0) mask = !this._isServer;
        this._sender.pong(data || EMPTY_BUFFER, mask, cb);
      }
      /**
       * Resume the socket.
       *
       * @public
       */
      resume() {
        if (this.readyState === _WebSocket.CONNECTING || this.readyState === _WebSocket.CLOSED) {
          return;
        }
        this._paused = false;
        if (!this._receiver._writableState.needDrain) this._socket.resume();
      }
      /**
       * Send a data message.
       *
       * @param {*} data The message to send
       * @param {Object} [options] Options object
       * @param {Boolean} [options.binary] Specifies whether `data` is binary or
       *     text
       * @param {Boolean} [options.compress] Specifies whether or not to compress
       *     `data`
       * @param {Boolean} [options.fin=true] Specifies whether the fragment is the
       *     last one
       * @param {Boolean} [options.mask] Specifies whether or not to mask `data`
       * @param {Function} [cb] Callback which is executed when data is written out
       * @public
       */
      send(data, options, cb) {
        if (this.readyState === _WebSocket.CONNECTING) {
          throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
        }
        if (typeof options === "function") {
          cb = options;
          options = {};
        }
        if (typeof data === "number") data = data.toString();
        if (this.readyState !== _WebSocket.OPEN) {
          sendAfterClose(this, data, cb);
          return;
        }
        const opts = {
          binary: typeof data !== "string",
          mask: !this._isServer,
          compress: true,
          fin: true,
          ...options
        };
        if (!this._extensions[PerMessageDeflate2.extensionName]) {
          opts.compress = false;
        }
        this._sender.send(data || EMPTY_BUFFER, opts, cb);
      }
      /**
       * Forcibly close the connection.
       *
       * @public
       */
      terminate() {
        if (this.readyState === _WebSocket.CLOSED) return;
        if (this.readyState === _WebSocket.CONNECTING) {
          const msg = "WebSocket was closed before the connection was established";
          abortHandshake(this, this._req, msg);
          return;
        }
        if (this._socket) {
          this._readyState = _WebSocket.CLOSING;
          this._socket.destroy();
        }
      }
    };
    Object.defineProperty(WebSocket2, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2.prototype, "CONNECTING", {
      enumerable: true,
      value: readyStates.indexOf("CONNECTING")
    });
    Object.defineProperty(WebSocket2, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2.prototype, "OPEN", {
      enumerable: true,
      value: readyStates.indexOf("OPEN")
    });
    Object.defineProperty(WebSocket2, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSING", {
      enumerable: true,
      value: readyStates.indexOf("CLOSING")
    });
    Object.defineProperty(WebSocket2, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    Object.defineProperty(WebSocket2.prototype, "CLOSED", {
      enumerable: true,
      value: readyStates.indexOf("CLOSED")
    });
    [
      "binaryType",
      "bufferedAmount",
      "extensions",
      "isPaused",
      "protocol",
      "readyState",
      "url"
    ].forEach((property) => {
      Object.defineProperty(WebSocket2.prototype, property, { enumerable: true });
    });
    ["open", "error", "close", "message"].forEach((method) => {
      Object.defineProperty(WebSocket2.prototype, `on${method}`, {
        enumerable: true,
        get() {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) return listener[kListener];
          }
          return null;
        },
        set(handler) {
          for (const listener of this.listeners(method)) {
            if (listener[kForOnEventAttribute]) {
              this.removeListener(method, listener);
              break;
            }
          }
          if (typeof handler !== "function") return;
          this.addEventListener(method, handler, {
            [kForOnEventAttribute]: true
          });
        }
      });
    });
    WebSocket2.prototype.addEventListener = addEventListener;
    WebSocket2.prototype.removeEventListener = removeEventListener;
    module2.exports = WebSocket2;
    function initAsClient(websocket, address, protocols, options) {
      const opts = {
        allowSynchronousEvents: true,
        autoPong: true,
        closeTimeout: CLOSE_TIMEOUT,
        protocolVersion: protocolVersions[1],
        maxBufferedChunks: 256 * 1024,
        maxFragments: 16 * 1024,
        maxPayload: 100 * 1024 * 1024,
        maxPendingAutoPongs: 60,
        skipUTF8Validation: false,
        perMessageDeflate: true,
        followRedirects: false,
        maxRedirects: 10,
        ...options,
        socketPath: void 0,
        hostname: void 0,
        protocol: void 0,
        protocols: void 0,
        timeout: void 0,
        method: "GET",
        host: void 0,
        path: void 0,
        port: void 0
      };
      if (!protocolVersions.includes(opts.protocolVersion)) {
        throw new RangeError(
          `Unsupported protocol version: ${opts.protocolVersion} (supported versions: ${protocolVersions.join(", ")})`
        );
      }
      let parsedUrl;
      if (address instanceof URL2) {
        parsedUrl = address;
      } else {
        try {
          parsedUrl = new URL2(address);
        } catch {
          throw new SyntaxError(`Invalid URL: ${address}`);
        }
      }
      if (parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:") {
        parsedUrl = new URL2(parsedUrl);
        parsedUrl.protocol = parsedUrl.protocol === "http:" ? "ws:" : "wss:";
      }
      websocket._url = parsedUrl.href;
      const isSecure = parsedUrl.protocol === "wss:";
      const isIpcUrl = parsedUrl.protocol === "ws+unix:";
      let invalidUrlMessage;
      if (parsedUrl.protocol !== "ws:" && !isSecure && !isIpcUrl) {
        invalidUrlMessage = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
      } else if (isIpcUrl && !parsedUrl.pathname) {
        invalidUrlMessage = "The URL's pathname is empty";
      } else if (parsedUrl.hash) {
        invalidUrlMessage = "The URL contains a fragment identifier";
      }
      if (invalidUrlMessage) {
        const err = new SyntaxError(invalidUrlMessage);
        if (websocket._redirects === 0) {
          throw err;
        } else {
          emitErrorAndClose(websocket, err);
          return;
        }
      }
      const defaultPort = isSecure ? 443 : 80;
      const key = randomBytes(16).toString("base64");
      const request = isSecure ? https.request : http.request;
      const protocolSet = /* @__PURE__ */ new Set();
      let perMessageDeflate;
      opts.createConnection = opts.createConnection || (isSecure ? tlsConnect : netConnect);
      opts.defaultPort = opts.defaultPort || defaultPort;
      opts.port = parsedUrl.port || defaultPort;
      opts.host = parsedUrl.hostname.startsWith("[") ? parsedUrl.hostname.slice(1, -1) : parsedUrl.hostname;
      opts.headers = {
        ...opts.headers,
        "Sec-WebSocket-Version": opts.protocolVersion,
        "Sec-WebSocket-Key": key,
        Connection: "Upgrade",
        Upgrade: "websocket"
      };
      opts.path = parsedUrl.pathname + parsedUrl.search;
      opts.timeout = opts.handshakeTimeout;
      if (opts.perMessageDeflate) {
        perMessageDeflate = new PerMessageDeflate2({
          ...opts.perMessageDeflate,
          isServer: false,
          maxPayload: opts.maxPayload
        });
        opts.headers["Sec-WebSocket-Extensions"] = format({
          [PerMessageDeflate2.extensionName]: perMessageDeflate.offer()
        });
      }
      if (protocols.length) {
        for (const protocol of protocols) {
          if (typeof protocol !== "string" || !subprotocolRegex.test(protocol) || protocolSet.has(protocol)) {
            throw new SyntaxError(
              "An invalid or duplicated subprotocol was specified"
            );
          }
          protocolSet.add(protocol);
        }
        opts.headers["Sec-WebSocket-Protocol"] = protocols.join(",");
      }
      if (opts.origin) {
        if (opts.protocolVersion < 13) {
          opts.headers["Sec-WebSocket-Origin"] = opts.origin;
        } else {
          opts.headers.Origin = opts.origin;
        }
      }
      if (parsedUrl.username || parsedUrl.password) {
        const username = querystring.unescape(parsedUrl.username);
        const password = querystring.unescape(parsedUrl.password);
        opts.auth = `${username}:${password}`;
      }
      if (isIpcUrl) {
        const i = opts.path.indexOf(":");
        if (i === -1) {
          opts.socketPath = opts.path;
          opts.path = "";
        } else {
          opts.socketPath = opts.path.slice(0, i);
          opts.path = opts.path.slice(i + 1);
        }
      }
      let req;
      if (opts.followRedirects) {
        if (websocket._redirects === 0) {
          websocket._originalIpc = isIpcUrl;
          websocket._originalSecure = isSecure;
          websocket._originalHostOrSocketPath = isIpcUrl ? opts.socketPath : parsedUrl.host;
          const headers = options && options.headers;
          options = { ...options, headers: {} };
          if (headers) {
            for (const [key2, value] of Object.entries(headers)) {
              options.headers[key2.toLowerCase()] = value;
            }
          }
        } else if (websocket.listenerCount("redirect") === 0) {
          const isSameHost = isIpcUrl ? websocket._originalIpc ? opts.socketPath === websocket._originalHostOrSocketPath : false : websocket._originalIpc ? false : parsedUrl.host === websocket._originalHostOrSocketPath;
          if (!isSameHost || websocket._originalSecure && !isSecure) {
            delete opts.headers.authorization;
            delete opts.headers.cookie;
            if (!isSameHost) delete opts.headers.host;
            opts.auth = void 0;
          }
        }
        if (opts.auth && !options.headers.authorization) {
          options.headers.authorization = "Basic " + Buffer.from(opts.auth).toString("base64");
        }
        try {
          req = websocket._req = request(opts);
        } catch (err) {
          if (websocket._redirects === 0) throw err;
          emitErrorAndClose(websocket, err);
          return;
        }
        if (websocket._redirects) {
          websocket.emit("redirect", websocket.url, req);
        }
      } else {
        req = websocket._req = request(opts);
      }
      if (opts.timeout) {
        req.on("timeout", () => {
          abortHandshake(websocket, req, "Opening handshake has timed out");
        });
      }
      req.on("error", (err) => {
        if (req === null || req[kAborted]) return;
        req = websocket._req = null;
        emitErrorAndClose(websocket, err);
      });
      req.on("response", (res) => {
        const location = res.headers.location;
        const statusCode = res.statusCode;
        if (location && opts.followRedirects && statusCode >= 300 && statusCode < 400) {
          if (++websocket._redirects > opts.maxRedirects) {
            abortHandshake(websocket, req, "Maximum redirects exceeded");
            return;
          }
          req.abort();
          let addr;
          try {
            addr = new URL2(location, address);
          } catch (e) {
            const err = new SyntaxError(`Invalid URL: ${location}`);
            emitErrorAndClose(websocket, err);
            return;
          }
          initAsClient(websocket, addr, protocols, options);
        } else if (!websocket.emit("unexpected-response", req, res)) {
          abortHandshake(
            websocket,
            req,
            `Unexpected server response: ${res.statusCode}`
          );
        }
      });
      req.on("upgrade", (res, socket, head) => {
        websocket.emit("upgrade", res);
        if (websocket.readyState !== WebSocket2.CONNECTING) return;
        req = websocket._req = null;
        const upgrade = res.headers.upgrade;
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          abortHandshake(websocket, socket, "Invalid Upgrade header");
          return;
        }
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        if (res.headers["sec-websocket-accept"] !== digest) {
          abortHandshake(websocket, socket, "Invalid Sec-WebSocket-Accept header");
          return;
        }
        const serverProt = res.headers["sec-websocket-protocol"];
        let protError;
        if (serverProt !== void 0) {
          if (!protocolSet.size) {
            protError = "Server sent a subprotocol but none was requested";
          } else if (!protocolSet.has(serverProt)) {
            protError = "Server sent an invalid subprotocol";
          }
        } else if (protocolSet.size) {
          protError = "Server sent no subprotocol";
        }
        if (protError) {
          abortHandshake(websocket, socket, protError);
          return;
        }
        if (serverProt) websocket._protocol = serverProt;
        const secWebSocketExtensions = res.headers["sec-websocket-extensions"];
        if (secWebSocketExtensions !== void 0) {
          if (!perMessageDeflate) {
            const message = "Server sent a Sec-WebSocket-Extensions header but no extension was requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          let extensions;
          try {
            extensions = parse2(secWebSocketExtensions);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          const extensionNames = Object.keys(extensions);
          if (extensionNames.length !== 1 || extensionNames[0] !== PerMessageDeflate2.extensionName) {
            const message = "Server indicated an extension that was not requested";
            abortHandshake(websocket, socket, message);
            return;
          }
          try {
            perMessageDeflate.accept(extensions[PerMessageDeflate2.extensionName]);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Extensions header";
            abortHandshake(websocket, socket, message);
            return;
          }
          websocket._extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
        }
        websocket.setSocket(socket, head, {
          allowSynchronousEvents: opts.allowSynchronousEvents,
          generateMask: opts.generateMask,
          maxBufferedChunks: opts.maxBufferedChunks,
          maxFragments: opts.maxFragments,
          maxPayload: opts.maxPayload,
          skipUTF8Validation: opts.skipUTF8Validation
        });
      });
      if (opts.finishRequest) {
        opts.finishRequest(req, websocket);
      } else {
        req.end();
      }
      return opts;
    }
    function emitErrorAndClose(websocket, err) {
      websocket._readyState = WebSocket2.CLOSING;
      websocket._errorEmitted = true;
      websocket.emit("error", err);
      websocket.emitClose();
    }
    function netConnect(options) {
      options.path = options.socketPath;
      return net.connect(options);
    }
    function tlsConnect(options) {
      options.path = void 0;
      if (!options.servername && options.servername !== "") {
        options.servername = net.isIP(options.host) ? "" : options.host;
      }
      return tls.connect(options);
    }
    function abortHandshake(websocket, stream, message) {
      websocket._readyState = WebSocket2.CLOSING;
      const err = new Error(message);
      Error.captureStackTrace(err, abortHandshake);
      if (stream.setHeader) {
        stream[kAborted] = true;
        stream.abort();
        if (stream.socket && !stream.socket.destroyed) {
          stream.socket.destroy();
        }
        process.nextTick(emitErrorAndClose, websocket, err);
      } else {
        stream.destroy(err);
        stream.once("error", websocket.emit.bind(websocket, "error"));
        stream.once("close", websocket.emitClose.bind(websocket));
      }
    }
    function sendAfterClose(websocket, data, cb) {
      if (data) {
        const length = isBlob(data) ? data.size : toBuffer(data).length;
        if (websocket._socket) websocket._sender._bufferedBytes += length;
        else websocket._bufferedAmount += length;
      }
      if (cb) {
        const err = new Error(
          `WebSocket is not open: readyState ${websocket.readyState} (${readyStates[websocket.readyState]})`
        );
        process.nextTick(cb, err);
      }
    }
    function receiverOnConclude(code, reason) {
      const websocket = this[kWebSocket];
      websocket._closeFrameReceived = true;
      websocket._closeCode = code;
      if (reason.length === 0) {
        websocket._closeMessage = EMPTY_BUFFER;
      } else {
        websocket._closeMessage = Buffer.allocUnsafeSlow(reason.length);
        websocket._closeMessage.set(reason);
      }
      if (websocket._socket[kWebSocket] === void 0) return;
      websocket._socket.removeListener("data", socketOnData);
      process.nextTick(resume, websocket._socket);
      if (code === 1005) websocket.close();
      else websocket.close(code, reason);
    }
    function receiverOnDrain() {
      const websocket = this[kWebSocket];
      if (!websocket.isPaused) websocket._socket.resume();
    }
    function receiverOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket._socket[kWebSocket] !== void 0) {
        websocket._socket.removeListener("data", socketOnData);
        process.nextTick(resume, websocket._socket);
        websocket.close(err[kStatusCode]);
      }
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function receiverOnFinish() {
      this[kWebSocket].emitClose();
    }
    function receiverOnMessage(data, isBinary) {
      this[kWebSocket].emit("message", data, isBinary);
    }
    function receiverOnPing(data) {
      const websocket = this[kWebSocket];
      if (websocket._autoPong && websocket.readyState === WebSocket2.OPEN) {
        if (websocket._maxPendingAutoPongs > 0 && websocket._pendingAutoPongs >= websocket._maxPendingAutoPongs) {
          websocket.terminate();
        } else {
          websocket._pendingAutoPongs++;
          websocket.pong(data, !this._isServer, websocket._autoPongComplete);
        }
      }
      websocket.emit("ping", data);
    }
    function autoPongComplete(websocket) {
      websocket._pendingAutoPongs--;
    }
    function receiverOnPong(data) {
      this[kWebSocket].emit("pong", data);
    }
    function resume(stream) {
      stream.resume();
    }
    function senderOnError(err) {
      const websocket = this[kWebSocket];
      if (websocket.readyState === WebSocket2.CLOSED) return;
      if (websocket.readyState === WebSocket2.OPEN) {
        websocket._readyState = WebSocket2.CLOSING;
        setCloseTimer(websocket);
      }
      this._socket.end();
      if (!websocket._errorEmitted) {
        websocket._errorEmitted = true;
        websocket.emit("error", err);
      }
    }
    function setCloseTimer(websocket) {
      websocket._closeTimer = setTimeout(
        websocket._socket.destroy.bind(websocket._socket),
        websocket._closeTimeout
      );
    }
    function socketOnClose() {
      const websocket = this[kWebSocket];
      this.removeListener("close", socketOnClose);
      this.removeListener("data", socketOnData);
      this.removeListener("end", socketOnEnd);
      websocket._readyState = WebSocket2.CLOSING;
      if (!this._readableState.endEmitted && !websocket._closeFrameReceived && !websocket._receiver._writableState.errorEmitted && this._readableState.length !== 0) {
        const chunk = this.read(this._readableState.length);
        websocket._receiver.write(chunk);
      }
      websocket._receiver.end();
      this[kWebSocket] = void 0;
      clearTimeout(websocket._closeTimer);
      if (websocket._receiver._writableState.finished || websocket._receiver._writableState.errorEmitted) {
        websocket.emitClose();
      } else {
        websocket._receiver.on("error", receiverOnFinish);
        websocket._receiver.on("finish", receiverOnFinish);
      }
    }
    function socketOnData(chunk) {
      if (!this[kWebSocket]._receiver.write(chunk)) {
        this.pause();
      }
    }
    function socketOnEnd() {
      const websocket = this[kWebSocket];
      websocket._readyState = WebSocket2.CLOSING;
      websocket._receiver.end();
      this.end();
    }
    function socketOnError() {
      const websocket = this[kWebSocket];
      this.removeListener("error", socketOnError);
      this.on("error", NOOP);
      if (websocket) {
        websocket._readyState = WebSocket2.CLOSING;
        this.destroy();
      }
    }
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/stream.js
var require_stream = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/stream.js"(exports2, module2) {
    "use strict";
    var WebSocket2 = require_websocket();
    var { Duplex } = require("stream");
    function emitClose(stream) {
      stream.emit("close");
    }
    function duplexOnEnd() {
      if (!this.destroyed && this._writableState.finished) {
        this.destroy();
      }
    }
    function duplexOnError(err) {
      this.removeListener("error", duplexOnError);
      this.destroy();
      if (this.listenerCount("error") === 0) {
        this.emit("error", err);
      }
    }
    function createWebSocketStream2(ws, options) {
      let terminateOnDestroy = true;
      const duplex = new Duplex({
        ...options,
        autoDestroy: false,
        emitClose: false,
        objectMode: false,
        writableObjectMode: false
      });
      ws.on("message", function message(msg, isBinary) {
        const data = !isBinary && duplex._readableState.objectMode ? msg.toString() : msg;
        if (!duplex.push(data)) ws.pause();
      });
      ws.once("error", function error3(err) {
        if (duplex.destroyed) return;
        terminateOnDestroy = false;
        duplex.destroy(err);
      });
      ws.once("close", function close() {
        if (duplex.destroyed) return;
        duplex.push(null);
      });
      duplex._destroy = function(err, callback) {
        if (ws.readyState === ws.CLOSED) {
          callback(err);
          process.nextTick(emitClose, duplex);
          return;
        }
        let called = false;
        ws.once("error", function error3(err2) {
          called = true;
          callback(err2);
        });
        ws.once("close", function close() {
          if (!called) callback(err);
          process.nextTick(emitClose, duplex);
        });
        if (terminateOnDestroy) ws.terminate();
      };
      duplex._final = function(callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open2() {
            duplex._final(callback);
          });
          return;
        }
        if (ws._socket === null) return;
        if (ws._socket._writableState.finished) {
          callback();
          if (duplex._readableState.endEmitted) duplex.destroy();
        } else {
          ws._socket.once("finish", function finish() {
            callback();
          });
          ws.close();
        }
      };
      duplex._read = function() {
        if (ws.isPaused) ws.resume();
      };
      duplex._write = function(chunk, encoding, callback) {
        if (ws.readyState === ws.CONNECTING) {
          ws.once("open", function open2() {
            duplex._write(chunk, encoding, callback);
          });
          return;
        }
        ws.send(chunk, callback);
      };
      duplex.on("end", duplexOnEnd);
      duplex.on("error", duplexOnError);
      return duplex;
    }
    module2.exports = createWebSocketStream2;
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/subprotocol.js
var require_subprotocol = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/subprotocol.js"(exports2, module2) {
    "use strict";
    var { tokenChars } = require_validation();
    function parse2(header) {
      const protocols = /* @__PURE__ */ new Set();
      let start = -1;
      let end = -1;
      let i = 0;
      for (i; i < header.length; i++) {
        const code = header.charCodeAt(i);
        if (end === -1 && tokenChars[code] === 1) {
          if (start === -1) start = i;
        } else if (i !== 0 && (code === 32 || code === 9)) {
          if (end === -1 && start !== -1) end = i;
        } else if (code === 44) {
          if (start === -1) {
            throw new SyntaxError(`Unexpected character at index ${i}`);
          }
          if (end === -1) end = i;
          const protocol2 = header.slice(start, end);
          if (protocols.has(protocol2)) {
            throw new SyntaxError(`The "${protocol2}" subprotocol is duplicated`);
          }
          protocols.add(protocol2);
          start = end = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${i}`);
        }
      }
      if (start === -1 || end !== -1) {
        throw new SyntaxError("Unexpected end of input");
      }
      const protocol = header.slice(start, i);
      if (protocols.has(protocol)) {
        throw new SyntaxError(`The "${protocol}" subprotocol is duplicated`);
      }
      protocols.add(protocol);
      return protocols;
    }
    module2.exports = { parse: parse2 };
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/websocket-server.js
var require_websocket_server = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/lib/websocket-server.js"(exports2, module2) {
    "use strict";
    var EventEmitter = require("events");
    var http = require("http");
    var { Duplex } = require("stream");
    var { createHash } = require("crypto");
    var extension2 = require_extension();
    var PerMessageDeflate2 = require_permessage_deflate();
    var subprotocol2 = require_subprotocol();
    var WebSocket2 = require_websocket();
    var { CLOSE_TIMEOUT, GUID, kWebSocket } = require_constants();
    var keyRegex = /^[+/0-9A-Za-z]{22}==$/;
    var RUNNING = 0;
    var CLOSING = 1;
    var CLOSED = 2;
    var WebSocketServer2 = class extends EventEmitter {
      /**
       * Create a `WebSocketServer` instance.
       *
       * @param {Object} options Configuration options
       * @param {Boolean} [options.allowSynchronousEvents=true] Specifies whether
       *     any of the `'message'`, `'ping'`, and `'pong'` events can be emitted
       *     multiple times in the same tick
       * @param {Boolean} [options.autoPong=true] Specifies whether or not to
       *     automatically send a pong in response to a ping
       * @param {Number} [options.backlog=511] The maximum length of the queue of
       *     pending connections
       * @param {Boolean} [options.clientTracking=true] Specifies whether or not to
       *     track clients
       * @param {Number} [options.closeTimeout=30000] Duration in milliseconds to
       *     wait for the closing handshake to finish after `websocket.close()` is
       *     called
       * @param {Function} [options.handleProtocols] A hook to handle protocols
       * @param {String} [options.host] The hostname where to bind the server
       * @param {Number} [options.maxBufferedChunks=262144] The maximum number of
       *     buffered data chunks
       * @param {Number} [options.maxFragments=16384] The maximum number of message
       *     fragments
       * @param {Number} [options.maxPayload=104857600] The maximum allowed message
       *     size
       * @param {Number} [options.maxPendingAutoPongs=60] The maximum number of
       *     pending automatic pongs
       * @param {Boolean} [options.noServer=false] Enable no server mode
       * @param {String} [options.path] Accept only connections matching this path
       * @param {(Boolean|Object)} [options.perMessageDeflate=false] Enable/disable
       *     permessage-deflate
       * @param {Number} [options.port] The port where to bind the server
       * @param {(http.Server|https.Server)} [options.server] A pre-created HTTP/S
       *     server to use
       * @param {Boolean} [options.skipUTF8Validation=false] Specifies whether or
       *     not to skip UTF-8 validation for text and close messages
       * @param {Function} [options.verifyClient] A hook to reject connections
       * @param {Function} [options.WebSocket=WebSocket] Specifies the `WebSocket`
       *     class to use. It must be the `WebSocket` class or class that extends it
       * @param {Function} [callback] A listener for the `listening` event
       */
      constructor(options, callback) {
        super();
        options = {
          allowSynchronousEvents: true,
          autoPong: true,
          maxBufferedChunks: 256 * 1024,
          maxFragments: 16 * 1024,
          maxPayload: 100 * 1024 * 1024,
          maxPendingAutoPongs: 60,
          skipUTF8Validation: false,
          perMessageDeflate: false,
          handleProtocols: null,
          clientTracking: true,
          closeTimeout: CLOSE_TIMEOUT,
          verifyClient: null,
          noServer: false,
          backlog: null,
          // use default (511 as implemented in net.js)
          server: null,
          host: null,
          path: null,
          port: null,
          WebSocket: WebSocket2,
          ...options
        };
        if (options.port == null && !options.server && !options.noServer || options.port != null && (options.server || options.noServer) || options.server && options.noServer) {
          throw new TypeError(
            'One and only one of the "port", "server", or "noServer" options must be specified'
          );
        }
        if (options.port != null) {
          this._server = http.createServer((req, res) => {
            const body = http.STATUS_CODES[426];
            res.writeHead(426, {
              "Content-Length": body.length,
              "Content-Type": "text/plain"
            });
            res.end(body);
          });
          this._server.listen(
            options.port,
            options.host,
            options.backlog,
            callback
          );
        } else if (options.server) {
          this._server = options.server;
        }
        if (this._server) {
          const emitConnection = this.emit.bind(this, "connection");
          this._removeListeners = addListeners(this._server, {
            listening: this.emit.bind(this, "listening"),
            error: this.emit.bind(this, "error"),
            upgrade: (req, socket, head) => {
              this.handleUpgrade(req, socket, head, emitConnection);
            }
          });
        }
        if (options.perMessageDeflate === true) options.perMessageDeflate = {};
        if (options.clientTracking) {
          this.clients = /* @__PURE__ */ new Set();
          this._shouldEmitClose = false;
        }
        this.options = options;
        this._state = RUNNING;
      }
      /**
       * Returns the bound address, the address family name, and port of the server
       * as reported by the operating system if listening on an IP socket.
       * If the server is listening on a pipe or UNIX domain socket, the name is
       * returned as a string.
       *
       * @return {(Object|String|null)} The address of the server
       * @public
       */
      address() {
        if (this.options.noServer) {
          throw new Error('The server is operating in "noServer" mode');
        }
        if (!this._server) return null;
        return this._server.address();
      }
      /**
       * Stop the server from accepting new connections and emit the `'close'` event
       * when all existing connections are closed.
       *
       * @param {Function} [cb] A one-time listener for the `'close'` event
       * @public
       */
      close(cb) {
        if (this._state === CLOSED) {
          if (cb) {
            this.once("close", () => {
              cb(new Error("The server is not running"));
            });
          }
          process.nextTick(emitClose, this);
          return;
        }
        if (cb) this.once("close", cb);
        if (this._state === CLOSING) return;
        this._state = CLOSING;
        if (this.options.noServer || this.options.server) {
          if (this._server) {
            this._removeListeners();
            this._removeListeners = this._server = null;
          }
          if (this.clients) {
            if (!this.clients.size) {
              process.nextTick(emitClose, this);
            } else {
              this._shouldEmitClose = true;
            }
          } else {
            process.nextTick(emitClose, this);
          }
        } else {
          const server = this._server;
          this._removeListeners();
          this._removeListeners = this._server = null;
          server.close(() => {
            emitClose(this);
          });
        }
      }
      /**
       * See if a given request should be handled by this server instance.
       *
       * @param {http.IncomingMessage} req Request object to inspect
       * @return {Boolean} `true` if the request is valid, else `false`
       * @public
       */
      shouldHandle(req) {
        if (this.options.path) {
          const index = req.url.indexOf("?");
          const pathname = index !== -1 ? req.url.slice(0, index) : req.url;
          if (pathname !== this.options.path) return false;
        }
        return true;
      }
      /**
       * Handle a HTTP Upgrade request.
       *
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @public
       */
      handleUpgrade(req, socket, head, cb) {
        socket.on("error", socketOnError);
        const key = req.headers["sec-websocket-key"];
        const upgrade = req.headers.upgrade;
        const version2 = req.headers["sec-websocket-version"];
        if (req.method !== "GET") {
          const message = "Invalid HTTP method";
          abortHandshakeOrEmitwsClientError(this, req, socket, 405, message);
          return;
        }
        if (upgrade === void 0 || upgrade.toLowerCase() !== "websocket") {
          const message = "Invalid Upgrade header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (key === void 0 || !keyRegex.test(key)) {
          const message = "Missing or invalid Sec-WebSocket-Key header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
          return;
        }
        if (version2 !== "13" && version2 !== "8") {
          const message = "Missing or invalid Sec-WebSocket-Version header";
          abortHandshakeOrEmitwsClientError(this, req, socket, 400, message, {
            "Sec-WebSocket-Version": "13, 8"
          });
          return;
        }
        if (!this.shouldHandle(req)) {
          abortHandshake(socket, 400);
          return;
        }
        const secWebSocketProtocol = req.headers["sec-websocket-protocol"];
        let protocols = /* @__PURE__ */ new Set();
        if (secWebSocketProtocol !== void 0) {
          try {
            protocols = subprotocol2.parse(secWebSocketProtocol);
          } catch (err) {
            const message = "Invalid Sec-WebSocket-Protocol header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        const secWebSocketExtensions = req.headers["sec-websocket-extensions"];
        const extensions = {};
        if (this.options.perMessageDeflate && secWebSocketExtensions !== void 0) {
          const perMessageDeflate = new PerMessageDeflate2({
            ...this.options.perMessageDeflate,
            isServer: true,
            maxPayload: this.options.maxPayload
          });
          try {
            const offers = extension2.parse(secWebSocketExtensions);
            if (offers[PerMessageDeflate2.extensionName]) {
              perMessageDeflate.accept(offers[PerMessageDeflate2.extensionName]);
              extensions[PerMessageDeflate2.extensionName] = perMessageDeflate;
            }
          } catch (err) {
            const message = "Invalid or unacceptable Sec-WebSocket-Extensions header";
            abortHandshakeOrEmitwsClientError(this, req, socket, 400, message);
            return;
          }
        }
        if (this.options.verifyClient) {
          const info = {
            origin: req.headers[`${version2 === "8" ? "sec-websocket-origin" : "origin"}`],
            secure: !!(req.socket.authorized || req.socket.encrypted),
            req
          };
          if (this.options.verifyClient.length === 2) {
            this.options.verifyClient(info, (verified, code, message, headers) => {
              if (!verified) {
                return abortHandshake(socket, code || 401, message, headers);
              }
              this.completeUpgrade(
                extensions,
                key,
                protocols,
                req,
                socket,
                head,
                cb
              );
            });
            return;
          }
          if (!this.options.verifyClient(info)) return abortHandshake(socket, 401);
        }
        this.completeUpgrade(extensions, key, protocols, req, socket, head, cb);
      }
      /**
       * Upgrade the connection to WebSocket.
       *
       * @param {Object} extensions The accepted extensions
       * @param {String} key The value of the `Sec-WebSocket-Key` header
       * @param {Set} protocols The subprotocols
       * @param {http.IncomingMessage} req The request object
       * @param {Duplex} socket The network socket between the server and client
       * @param {Buffer} head The first packet of the upgraded stream
       * @param {Function} cb Callback
       * @throws {Error} If called more than once with the same socket
       * @private
       */
      completeUpgrade(extensions, key, protocols, req, socket, head, cb) {
        if (!socket.readable || !socket.writable) return socket.destroy();
        if (socket[kWebSocket]) {
          throw new Error(
            "server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration"
          );
        }
        if (this._state > RUNNING) return abortHandshake(socket, 503);
        const digest = createHash("sha1").update(key + GUID).digest("base64");
        const headers = [
          "HTTP/1.1 101 Switching Protocols",
          "Upgrade: websocket",
          "Connection: Upgrade",
          `Sec-WebSocket-Accept: ${digest}`
        ];
        const ws = new this.options.WebSocket(null, void 0, this.options);
        if (protocols.size) {
          const protocol = this.options.handleProtocols ? this.options.handleProtocols(protocols, req) : protocols.values().next().value;
          if (protocol) {
            headers.push(`Sec-WebSocket-Protocol: ${protocol}`);
            ws._protocol = protocol;
          }
        }
        if (extensions[PerMessageDeflate2.extensionName]) {
          const params = extensions[PerMessageDeflate2.extensionName].params;
          const value = extension2.format({
            [PerMessageDeflate2.extensionName]: [params]
          });
          headers.push(`Sec-WebSocket-Extensions: ${value}`);
          ws._extensions = extensions;
        }
        this.emit("headers", headers, req);
        socket.write(headers.concat("\r\n").join("\r\n"));
        socket.removeListener("error", socketOnError);
        ws.setSocket(socket, head, {
          allowSynchronousEvents: this.options.allowSynchronousEvents,
          maxBufferedChunks: this.options.maxBufferedChunks,
          maxFragments: this.options.maxFragments,
          maxPayload: this.options.maxPayload,
          skipUTF8Validation: this.options.skipUTF8Validation
        });
        if (this.clients) {
          this.clients.add(ws);
          ws.on("close", () => {
            this.clients.delete(ws);
            if (this._shouldEmitClose && !this.clients.size) {
              process.nextTick(emitClose, this);
            }
          });
        }
        cb(ws, req);
      }
    };
    module2.exports = WebSocketServer2;
    function addListeners(server, map) {
      for (const event of Object.keys(map)) server.on(event, map[event]);
      return function removeListeners() {
        for (const event of Object.keys(map)) {
          server.removeListener(event, map[event]);
        }
      };
    }
    function emitClose(server) {
      server._state = CLOSED;
      server.emit("close");
    }
    function socketOnError() {
      this.destroy();
    }
    function abortHandshake(socket, code, message, headers) {
      message = message || http.STATUS_CODES[code];
      headers = {
        Connection: "close",
        "Content-Type": "text/html",
        "Content-Length": Buffer.byteLength(message),
        ...headers
      };
      socket.once("finish", socket.destroy);
      socket.end(
        `HTTP/1.1 ${code} ${http.STATUS_CODES[code]}\r
` + Object.keys(headers).map((h) => `${h}: ${headers[h]}`).join("\r\n") + "\r\n\r\n" + message
      );
    }
    function abortHandshakeOrEmitwsClientError(server, req, socket, code, message, headers) {
      if (server.listenerCount("wsClientError")) {
        const err = new Error(message);
        Error.captureStackTrace(err, abortHandshakeOrEmitwsClientError);
        server.emit("wsClientError", err, socket, req);
      } else {
        abortHandshake(socket, code, message, headers);
      }
    }
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/tweetnacl/1.0.3/b5956b3660235204293aa911253b3752eaf8f8efa01abe1a04a59d427bc93eb7/node_modules/tweetnacl/nacl-fast.js
var require_nacl_fast = __commonJS({
  "../../../../../../../.local/share/pnpm/store/v11/links/@/tweetnacl/1.0.3/b5956b3660235204293aa911253b3752eaf8f8efa01abe1a04a59d427bc93eb7/node_modules/tweetnacl/nacl-fast.js"(exports2, module2) {
    (function(nacl3) {
      "use strict";
      var gf = function(init) {
        var i, r = new Float64Array(16);
        if (init) for (i = 0; i < init.length; i++) r[i] = init[i];
        return r;
      };
      var randombytes = function() {
        throw new Error("no PRNG");
      };
      var _0 = new Uint8Array(16);
      var _9 = new Uint8Array(32);
      _9[0] = 9;
      var gf0 = gf(), gf1 = gf([1]), _121665 = gf([56129, 1]), D = gf([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]), D2 = gf([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]), X = gf([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]), Y = gf([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]), I = gf([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);
      function ts64(x, i, h, l) {
        x[i] = h >> 24 & 255;
        x[i + 1] = h >> 16 & 255;
        x[i + 2] = h >> 8 & 255;
        x[i + 3] = h & 255;
        x[i + 4] = l >> 24 & 255;
        x[i + 5] = l >> 16 & 255;
        x[i + 6] = l >> 8 & 255;
        x[i + 7] = l & 255;
      }
      function vn(x, xi, y, yi, n) {
        var i, d = 0;
        for (i = 0; i < n; i++) d |= x[xi + i] ^ y[yi + i];
        return (1 & d - 1 >>> 8) - 1;
      }
      function crypto_verify_16(x, xi, y, yi) {
        return vn(x, xi, y, yi, 16);
      }
      function crypto_verify_32(x, xi, y, yi) {
        return vn(x, xi, y, yi, 32);
      }
      function core_salsa20(o, p, k, c) {
        var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
        var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
        for (var i = 0; i < 20; i += 2) {
          u = x0 + x12 | 0;
          x4 ^= u << 7 | u >>> 32 - 7;
          u = x4 + x0 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x4 | 0;
          x12 ^= u << 13 | u >>> 32 - 13;
          u = x12 + x8 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x1 | 0;
          x9 ^= u << 7 | u >>> 32 - 7;
          u = x9 + x5 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x9 | 0;
          x1 ^= u << 13 | u >>> 32 - 13;
          u = x1 + x13 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x6 | 0;
          x14 ^= u << 7 | u >>> 32 - 7;
          u = x14 + x10 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x14 | 0;
          x6 ^= u << 13 | u >>> 32 - 13;
          u = x6 + x2 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x11 | 0;
          x3 ^= u << 7 | u >>> 32 - 7;
          u = x3 + x15 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x3 | 0;
          x11 ^= u << 13 | u >>> 32 - 13;
          u = x11 + x7 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
          u = x0 + x3 | 0;
          x1 ^= u << 7 | u >>> 32 - 7;
          u = x1 + x0 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x1 | 0;
          x3 ^= u << 13 | u >>> 32 - 13;
          u = x3 + x2 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x4 | 0;
          x6 ^= u << 7 | u >>> 32 - 7;
          u = x6 + x5 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x6 | 0;
          x4 ^= u << 13 | u >>> 32 - 13;
          u = x4 + x7 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x9 | 0;
          x11 ^= u << 7 | u >>> 32 - 7;
          u = x11 + x10 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x11 | 0;
          x9 ^= u << 13 | u >>> 32 - 13;
          u = x9 + x8 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x14 | 0;
          x12 ^= u << 7 | u >>> 32 - 7;
          u = x12 + x15 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x12 | 0;
          x14 ^= u << 13 | u >>> 32 - 13;
          u = x14 + x13 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
        }
        x0 = x0 + j0 | 0;
        x1 = x1 + j1 | 0;
        x2 = x2 + j2 | 0;
        x3 = x3 + j3 | 0;
        x4 = x4 + j4 | 0;
        x5 = x5 + j5 | 0;
        x6 = x6 + j6 | 0;
        x7 = x7 + j7 | 0;
        x8 = x8 + j8 | 0;
        x9 = x9 + j9 | 0;
        x10 = x10 + j10 | 0;
        x11 = x11 + j11 | 0;
        x12 = x12 + j12 | 0;
        x13 = x13 + j13 | 0;
        x14 = x14 + j14 | 0;
        x15 = x15 + j15 | 0;
        o[0] = x0 >>> 0 & 255;
        o[1] = x0 >>> 8 & 255;
        o[2] = x0 >>> 16 & 255;
        o[3] = x0 >>> 24 & 255;
        o[4] = x1 >>> 0 & 255;
        o[5] = x1 >>> 8 & 255;
        o[6] = x1 >>> 16 & 255;
        o[7] = x1 >>> 24 & 255;
        o[8] = x2 >>> 0 & 255;
        o[9] = x2 >>> 8 & 255;
        o[10] = x2 >>> 16 & 255;
        o[11] = x2 >>> 24 & 255;
        o[12] = x3 >>> 0 & 255;
        o[13] = x3 >>> 8 & 255;
        o[14] = x3 >>> 16 & 255;
        o[15] = x3 >>> 24 & 255;
        o[16] = x4 >>> 0 & 255;
        o[17] = x4 >>> 8 & 255;
        o[18] = x4 >>> 16 & 255;
        o[19] = x4 >>> 24 & 255;
        o[20] = x5 >>> 0 & 255;
        o[21] = x5 >>> 8 & 255;
        o[22] = x5 >>> 16 & 255;
        o[23] = x5 >>> 24 & 255;
        o[24] = x6 >>> 0 & 255;
        o[25] = x6 >>> 8 & 255;
        o[26] = x6 >>> 16 & 255;
        o[27] = x6 >>> 24 & 255;
        o[28] = x7 >>> 0 & 255;
        o[29] = x7 >>> 8 & 255;
        o[30] = x7 >>> 16 & 255;
        o[31] = x7 >>> 24 & 255;
        o[32] = x8 >>> 0 & 255;
        o[33] = x8 >>> 8 & 255;
        o[34] = x8 >>> 16 & 255;
        o[35] = x8 >>> 24 & 255;
        o[36] = x9 >>> 0 & 255;
        o[37] = x9 >>> 8 & 255;
        o[38] = x9 >>> 16 & 255;
        o[39] = x9 >>> 24 & 255;
        o[40] = x10 >>> 0 & 255;
        o[41] = x10 >>> 8 & 255;
        o[42] = x10 >>> 16 & 255;
        o[43] = x10 >>> 24 & 255;
        o[44] = x11 >>> 0 & 255;
        o[45] = x11 >>> 8 & 255;
        o[46] = x11 >>> 16 & 255;
        o[47] = x11 >>> 24 & 255;
        o[48] = x12 >>> 0 & 255;
        o[49] = x12 >>> 8 & 255;
        o[50] = x12 >>> 16 & 255;
        o[51] = x12 >>> 24 & 255;
        o[52] = x13 >>> 0 & 255;
        o[53] = x13 >>> 8 & 255;
        o[54] = x13 >>> 16 & 255;
        o[55] = x13 >>> 24 & 255;
        o[56] = x14 >>> 0 & 255;
        o[57] = x14 >>> 8 & 255;
        o[58] = x14 >>> 16 & 255;
        o[59] = x14 >>> 24 & 255;
        o[60] = x15 >>> 0 & 255;
        o[61] = x15 >>> 8 & 255;
        o[62] = x15 >>> 16 & 255;
        o[63] = x15 >>> 24 & 255;
      }
      function core_hsalsa20(o, p, k, c) {
        var j0 = c[0] & 255 | (c[1] & 255) << 8 | (c[2] & 255) << 16 | (c[3] & 255) << 24, j1 = k[0] & 255 | (k[1] & 255) << 8 | (k[2] & 255) << 16 | (k[3] & 255) << 24, j2 = k[4] & 255 | (k[5] & 255) << 8 | (k[6] & 255) << 16 | (k[7] & 255) << 24, j3 = k[8] & 255 | (k[9] & 255) << 8 | (k[10] & 255) << 16 | (k[11] & 255) << 24, j4 = k[12] & 255 | (k[13] & 255) << 8 | (k[14] & 255) << 16 | (k[15] & 255) << 24, j5 = c[4] & 255 | (c[5] & 255) << 8 | (c[6] & 255) << 16 | (c[7] & 255) << 24, j6 = p[0] & 255 | (p[1] & 255) << 8 | (p[2] & 255) << 16 | (p[3] & 255) << 24, j7 = p[4] & 255 | (p[5] & 255) << 8 | (p[6] & 255) << 16 | (p[7] & 255) << 24, j8 = p[8] & 255 | (p[9] & 255) << 8 | (p[10] & 255) << 16 | (p[11] & 255) << 24, j9 = p[12] & 255 | (p[13] & 255) << 8 | (p[14] & 255) << 16 | (p[15] & 255) << 24, j10 = c[8] & 255 | (c[9] & 255) << 8 | (c[10] & 255) << 16 | (c[11] & 255) << 24, j11 = k[16] & 255 | (k[17] & 255) << 8 | (k[18] & 255) << 16 | (k[19] & 255) << 24, j12 = k[20] & 255 | (k[21] & 255) << 8 | (k[22] & 255) << 16 | (k[23] & 255) << 24, j13 = k[24] & 255 | (k[25] & 255) << 8 | (k[26] & 255) << 16 | (k[27] & 255) << 24, j14 = k[28] & 255 | (k[29] & 255) << 8 | (k[30] & 255) << 16 | (k[31] & 255) << 24, j15 = c[12] & 255 | (c[13] & 255) << 8 | (c[14] & 255) << 16 | (c[15] & 255) << 24;
        var x0 = j0, x1 = j1, x2 = j2, x3 = j3, x4 = j4, x5 = j5, x6 = j6, x7 = j7, x8 = j8, x9 = j9, x10 = j10, x11 = j11, x12 = j12, x13 = j13, x14 = j14, x15 = j15, u;
        for (var i = 0; i < 20; i += 2) {
          u = x0 + x12 | 0;
          x4 ^= u << 7 | u >>> 32 - 7;
          u = x4 + x0 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x4 | 0;
          x12 ^= u << 13 | u >>> 32 - 13;
          u = x12 + x8 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x1 | 0;
          x9 ^= u << 7 | u >>> 32 - 7;
          u = x9 + x5 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x9 | 0;
          x1 ^= u << 13 | u >>> 32 - 13;
          u = x1 + x13 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x6 | 0;
          x14 ^= u << 7 | u >>> 32 - 7;
          u = x14 + x10 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x14 | 0;
          x6 ^= u << 13 | u >>> 32 - 13;
          u = x6 + x2 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x11 | 0;
          x3 ^= u << 7 | u >>> 32 - 7;
          u = x3 + x15 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x3 | 0;
          x11 ^= u << 13 | u >>> 32 - 13;
          u = x11 + x7 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
          u = x0 + x3 | 0;
          x1 ^= u << 7 | u >>> 32 - 7;
          u = x1 + x0 | 0;
          x2 ^= u << 9 | u >>> 32 - 9;
          u = x2 + x1 | 0;
          x3 ^= u << 13 | u >>> 32 - 13;
          u = x3 + x2 | 0;
          x0 ^= u << 18 | u >>> 32 - 18;
          u = x5 + x4 | 0;
          x6 ^= u << 7 | u >>> 32 - 7;
          u = x6 + x5 | 0;
          x7 ^= u << 9 | u >>> 32 - 9;
          u = x7 + x6 | 0;
          x4 ^= u << 13 | u >>> 32 - 13;
          u = x4 + x7 | 0;
          x5 ^= u << 18 | u >>> 32 - 18;
          u = x10 + x9 | 0;
          x11 ^= u << 7 | u >>> 32 - 7;
          u = x11 + x10 | 0;
          x8 ^= u << 9 | u >>> 32 - 9;
          u = x8 + x11 | 0;
          x9 ^= u << 13 | u >>> 32 - 13;
          u = x9 + x8 | 0;
          x10 ^= u << 18 | u >>> 32 - 18;
          u = x15 + x14 | 0;
          x12 ^= u << 7 | u >>> 32 - 7;
          u = x12 + x15 | 0;
          x13 ^= u << 9 | u >>> 32 - 9;
          u = x13 + x12 | 0;
          x14 ^= u << 13 | u >>> 32 - 13;
          u = x14 + x13 | 0;
          x15 ^= u << 18 | u >>> 32 - 18;
        }
        o[0] = x0 >>> 0 & 255;
        o[1] = x0 >>> 8 & 255;
        o[2] = x0 >>> 16 & 255;
        o[3] = x0 >>> 24 & 255;
        o[4] = x5 >>> 0 & 255;
        o[5] = x5 >>> 8 & 255;
        o[6] = x5 >>> 16 & 255;
        o[7] = x5 >>> 24 & 255;
        o[8] = x10 >>> 0 & 255;
        o[9] = x10 >>> 8 & 255;
        o[10] = x10 >>> 16 & 255;
        o[11] = x10 >>> 24 & 255;
        o[12] = x15 >>> 0 & 255;
        o[13] = x15 >>> 8 & 255;
        o[14] = x15 >>> 16 & 255;
        o[15] = x15 >>> 24 & 255;
        o[16] = x6 >>> 0 & 255;
        o[17] = x6 >>> 8 & 255;
        o[18] = x6 >>> 16 & 255;
        o[19] = x6 >>> 24 & 255;
        o[20] = x7 >>> 0 & 255;
        o[21] = x7 >>> 8 & 255;
        o[22] = x7 >>> 16 & 255;
        o[23] = x7 >>> 24 & 255;
        o[24] = x8 >>> 0 & 255;
        o[25] = x8 >>> 8 & 255;
        o[26] = x8 >>> 16 & 255;
        o[27] = x8 >>> 24 & 255;
        o[28] = x9 >>> 0 & 255;
        o[29] = x9 >>> 8 & 255;
        o[30] = x9 >>> 16 & 255;
        o[31] = x9 >>> 24 & 255;
      }
      function crypto_core_salsa20(out, inp, k, c) {
        core_salsa20(out, inp, k, c);
      }
      function crypto_core_hsalsa20(out, inp, k, c) {
        core_hsalsa20(out, inp, k, c);
      }
      var sigma = new Uint8Array([101, 120, 112, 97, 110, 100, 32, 51, 50, 45, 98, 121, 116, 101, 32, 107]);
      function crypto_stream_salsa20_xor(c, cpos, m, mpos, b, n, k) {
        var z = new Uint8Array(16), x = new Uint8Array(64);
        var u, i;
        for (i = 0; i < 16; i++) z[i] = 0;
        for (i = 0; i < 8; i++) z[i] = n[i];
        while (b >= 64) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < 64; i++) c[cpos + i] = m[mpos + i] ^ x[i];
          u = 1;
          for (i = 8; i < 16; i++) {
            u = u + (z[i] & 255) | 0;
            z[i] = u & 255;
            u >>>= 8;
          }
          b -= 64;
          cpos += 64;
          mpos += 64;
        }
        if (b > 0) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < b; i++) c[cpos + i] = m[mpos + i] ^ x[i];
        }
        return 0;
      }
      function crypto_stream_salsa20(c, cpos, b, n, k) {
        var z = new Uint8Array(16), x = new Uint8Array(64);
        var u, i;
        for (i = 0; i < 16; i++) z[i] = 0;
        for (i = 0; i < 8; i++) z[i] = n[i];
        while (b >= 64) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < 64; i++) c[cpos + i] = x[i];
          u = 1;
          for (i = 8; i < 16; i++) {
            u = u + (z[i] & 255) | 0;
            z[i] = u & 255;
            u >>>= 8;
          }
          b -= 64;
          cpos += 64;
        }
        if (b > 0) {
          crypto_core_salsa20(x, z, k, sigma);
          for (i = 0; i < b; i++) c[cpos + i] = x[i];
        }
        return 0;
      }
      function crypto_stream(c, cpos, d, n, k) {
        var s = new Uint8Array(32);
        crypto_core_hsalsa20(s, n, k, sigma);
        var sn = new Uint8Array(8);
        for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
        return crypto_stream_salsa20(c, cpos, d, sn, s);
      }
      function crypto_stream_xor(c, cpos, m, mpos, d, n, k) {
        var s = new Uint8Array(32);
        crypto_core_hsalsa20(s, n, k, sigma);
        var sn = new Uint8Array(8);
        for (var i = 0; i < 8; i++) sn[i] = n[i + 16];
        return crypto_stream_salsa20_xor(c, cpos, m, mpos, d, sn, s);
      }
      var poly1305 = function(key) {
        this.buffer = new Uint8Array(16);
        this.r = new Uint16Array(10);
        this.h = new Uint16Array(10);
        this.pad = new Uint16Array(8);
        this.leftover = 0;
        this.fin = 0;
        var t0, t1, t2, t3, t4, t5, t6, t7;
        t0 = key[0] & 255 | (key[1] & 255) << 8;
        this.r[0] = t0 & 8191;
        t1 = key[2] & 255 | (key[3] & 255) << 8;
        this.r[1] = (t0 >>> 13 | t1 << 3) & 8191;
        t2 = key[4] & 255 | (key[5] & 255) << 8;
        this.r[2] = (t1 >>> 10 | t2 << 6) & 7939;
        t3 = key[6] & 255 | (key[7] & 255) << 8;
        this.r[3] = (t2 >>> 7 | t3 << 9) & 8191;
        t4 = key[8] & 255 | (key[9] & 255) << 8;
        this.r[4] = (t3 >>> 4 | t4 << 12) & 255;
        this.r[5] = t4 >>> 1 & 8190;
        t5 = key[10] & 255 | (key[11] & 255) << 8;
        this.r[6] = (t4 >>> 14 | t5 << 2) & 8191;
        t6 = key[12] & 255 | (key[13] & 255) << 8;
        this.r[7] = (t5 >>> 11 | t6 << 5) & 8065;
        t7 = key[14] & 255 | (key[15] & 255) << 8;
        this.r[8] = (t6 >>> 8 | t7 << 8) & 8191;
        this.r[9] = t7 >>> 5 & 127;
        this.pad[0] = key[16] & 255 | (key[17] & 255) << 8;
        this.pad[1] = key[18] & 255 | (key[19] & 255) << 8;
        this.pad[2] = key[20] & 255 | (key[21] & 255) << 8;
        this.pad[3] = key[22] & 255 | (key[23] & 255) << 8;
        this.pad[4] = key[24] & 255 | (key[25] & 255) << 8;
        this.pad[5] = key[26] & 255 | (key[27] & 255) << 8;
        this.pad[6] = key[28] & 255 | (key[29] & 255) << 8;
        this.pad[7] = key[30] & 255 | (key[31] & 255) << 8;
      };
      poly1305.prototype.blocks = function(m, mpos, bytes) {
        var hibit = this.fin ? 0 : 1 << 11;
        var t0, t1, t2, t3, t4, t5, t6, t7, c;
        var d0, d1, d2, d3, d4, d5, d6, d7, d8, d9;
        var h0 = this.h[0], h1 = this.h[1], h2 = this.h[2], h3 = this.h[3], h4 = this.h[4], h5 = this.h[5], h6 = this.h[6], h7 = this.h[7], h8 = this.h[8], h9 = this.h[9];
        var r0 = this.r[0], r1 = this.r[1], r2 = this.r[2], r3 = this.r[3], r4 = this.r[4], r5 = this.r[5], r6 = this.r[6], r7 = this.r[7], r8 = this.r[8], r9 = this.r[9];
        while (bytes >= 16) {
          t0 = m[mpos + 0] & 255 | (m[mpos + 1] & 255) << 8;
          h0 += t0 & 8191;
          t1 = m[mpos + 2] & 255 | (m[mpos + 3] & 255) << 8;
          h1 += (t0 >>> 13 | t1 << 3) & 8191;
          t2 = m[mpos + 4] & 255 | (m[mpos + 5] & 255) << 8;
          h2 += (t1 >>> 10 | t2 << 6) & 8191;
          t3 = m[mpos + 6] & 255 | (m[mpos + 7] & 255) << 8;
          h3 += (t2 >>> 7 | t3 << 9) & 8191;
          t4 = m[mpos + 8] & 255 | (m[mpos + 9] & 255) << 8;
          h4 += (t3 >>> 4 | t4 << 12) & 8191;
          h5 += t4 >>> 1 & 8191;
          t5 = m[mpos + 10] & 255 | (m[mpos + 11] & 255) << 8;
          h6 += (t4 >>> 14 | t5 << 2) & 8191;
          t6 = m[mpos + 12] & 255 | (m[mpos + 13] & 255) << 8;
          h7 += (t5 >>> 11 | t6 << 5) & 8191;
          t7 = m[mpos + 14] & 255 | (m[mpos + 15] & 255) << 8;
          h8 += (t6 >>> 8 | t7 << 8) & 8191;
          h9 += t7 >>> 5 | hibit;
          c = 0;
          d0 = c;
          d0 += h0 * r0;
          d0 += h1 * (5 * r9);
          d0 += h2 * (5 * r8);
          d0 += h3 * (5 * r7);
          d0 += h4 * (5 * r6);
          c = d0 >>> 13;
          d0 &= 8191;
          d0 += h5 * (5 * r5);
          d0 += h6 * (5 * r4);
          d0 += h7 * (5 * r3);
          d0 += h8 * (5 * r2);
          d0 += h9 * (5 * r1);
          c += d0 >>> 13;
          d0 &= 8191;
          d1 = c;
          d1 += h0 * r1;
          d1 += h1 * r0;
          d1 += h2 * (5 * r9);
          d1 += h3 * (5 * r8);
          d1 += h4 * (5 * r7);
          c = d1 >>> 13;
          d1 &= 8191;
          d1 += h5 * (5 * r6);
          d1 += h6 * (5 * r5);
          d1 += h7 * (5 * r4);
          d1 += h8 * (5 * r3);
          d1 += h9 * (5 * r2);
          c += d1 >>> 13;
          d1 &= 8191;
          d2 = c;
          d2 += h0 * r2;
          d2 += h1 * r1;
          d2 += h2 * r0;
          d2 += h3 * (5 * r9);
          d2 += h4 * (5 * r8);
          c = d2 >>> 13;
          d2 &= 8191;
          d2 += h5 * (5 * r7);
          d2 += h6 * (5 * r6);
          d2 += h7 * (5 * r5);
          d2 += h8 * (5 * r4);
          d2 += h9 * (5 * r3);
          c += d2 >>> 13;
          d2 &= 8191;
          d3 = c;
          d3 += h0 * r3;
          d3 += h1 * r2;
          d3 += h2 * r1;
          d3 += h3 * r0;
          d3 += h4 * (5 * r9);
          c = d3 >>> 13;
          d3 &= 8191;
          d3 += h5 * (5 * r8);
          d3 += h6 * (5 * r7);
          d3 += h7 * (5 * r6);
          d3 += h8 * (5 * r5);
          d3 += h9 * (5 * r4);
          c += d3 >>> 13;
          d3 &= 8191;
          d4 = c;
          d4 += h0 * r4;
          d4 += h1 * r3;
          d4 += h2 * r2;
          d4 += h3 * r1;
          d4 += h4 * r0;
          c = d4 >>> 13;
          d4 &= 8191;
          d4 += h5 * (5 * r9);
          d4 += h6 * (5 * r8);
          d4 += h7 * (5 * r7);
          d4 += h8 * (5 * r6);
          d4 += h9 * (5 * r5);
          c += d4 >>> 13;
          d4 &= 8191;
          d5 = c;
          d5 += h0 * r5;
          d5 += h1 * r4;
          d5 += h2 * r3;
          d5 += h3 * r2;
          d5 += h4 * r1;
          c = d5 >>> 13;
          d5 &= 8191;
          d5 += h5 * r0;
          d5 += h6 * (5 * r9);
          d5 += h7 * (5 * r8);
          d5 += h8 * (5 * r7);
          d5 += h9 * (5 * r6);
          c += d5 >>> 13;
          d5 &= 8191;
          d6 = c;
          d6 += h0 * r6;
          d6 += h1 * r5;
          d6 += h2 * r4;
          d6 += h3 * r3;
          d6 += h4 * r2;
          c = d6 >>> 13;
          d6 &= 8191;
          d6 += h5 * r1;
          d6 += h6 * r0;
          d6 += h7 * (5 * r9);
          d6 += h8 * (5 * r8);
          d6 += h9 * (5 * r7);
          c += d6 >>> 13;
          d6 &= 8191;
          d7 = c;
          d7 += h0 * r7;
          d7 += h1 * r6;
          d7 += h2 * r5;
          d7 += h3 * r4;
          d7 += h4 * r3;
          c = d7 >>> 13;
          d7 &= 8191;
          d7 += h5 * r2;
          d7 += h6 * r1;
          d7 += h7 * r0;
          d7 += h8 * (5 * r9);
          d7 += h9 * (5 * r8);
          c += d7 >>> 13;
          d7 &= 8191;
          d8 = c;
          d8 += h0 * r8;
          d8 += h1 * r7;
          d8 += h2 * r6;
          d8 += h3 * r5;
          d8 += h4 * r4;
          c = d8 >>> 13;
          d8 &= 8191;
          d8 += h5 * r3;
          d8 += h6 * r2;
          d8 += h7 * r1;
          d8 += h8 * r0;
          d8 += h9 * (5 * r9);
          c += d8 >>> 13;
          d8 &= 8191;
          d9 = c;
          d9 += h0 * r9;
          d9 += h1 * r8;
          d9 += h2 * r7;
          d9 += h3 * r6;
          d9 += h4 * r5;
          c = d9 >>> 13;
          d9 &= 8191;
          d9 += h5 * r4;
          d9 += h6 * r3;
          d9 += h7 * r2;
          d9 += h8 * r1;
          d9 += h9 * r0;
          c += d9 >>> 13;
          d9 &= 8191;
          c = (c << 2) + c | 0;
          c = c + d0 | 0;
          d0 = c & 8191;
          c = c >>> 13;
          d1 += c;
          h0 = d0;
          h1 = d1;
          h2 = d2;
          h3 = d3;
          h4 = d4;
          h5 = d5;
          h6 = d6;
          h7 = d7;
          h8 = d8;
          h9 = d9;
          mpos += 16;
          bytes -= 16;
        }
        this.h[0] = h0;
        this.h[1] = h1;
        this.h[2] = h2;
        this.h[3] = h3;
        this.h[4] = h4;
        this.h[5] = h5;
        this.h[6] = h6;
        this.h[7] = h7;
        this.h[8] = h8;
        this.h[9] = h9;
      };
      poly1305.prototype.finish = function(mac2, macpos) {
        var g = new Uint16Array(10);
        var c, mask, f, i;
        if (this.leftover) {
          i = this.leftover;
          this.buffer[i++] = 1;
          for (; i < 16; i++) this.buffer[i] = 0;
          this.fin = 1;
          this.blocks(this.buffer, 0, 16);
        }
        c = this.h[1] >>> 13;
        this.h[1] &= 8191;
        for (i = 2; i < 10; i++) {
          this.h[i] += c;
          c = this.h[i] >>> 13;
          this.h[i] &= 8191;
        }
        this.h[0] += c * 5;
        c = this.h[0] >>> 13;
        this.h[0] &= 8191;
        this.h[1] += c;
        c = this.h[1] >>> 13;
        this.h[1] &= 8191;
        this.h[2] += c;
        g[0] = this.h[0] + 5;
        c = g[0] >>> 13;
        g[0] &= 8191;
        for (i = 1; i < 10; i++) {
          g[i] = this.h[i] + c;
          c = g[i] >>> 13;
          g[i] &= 8191;
        }
        g[9] -= 1 << 13;
        mask = (c ^ 1) - 1;
        for (i = 0; i < 10; i++) g[i] &= mask;
        mask = ~mask;
        for (i = 0; i < 10; i++) this.h[i] = this.h[i] & mask | g[i];
        this.h[0] = (this.h[0] | this.h[1] << 13) & 65535;
        this.h[1] = (this.h[1] >>> 3 | this.h[2] << 10) & 65535;
        this.h[2] = (this.h[2] >>> 6 | this.h[3] << 7) & 65535;
        this.h[3] = (this.h[3] >>> 9 | this.h[4] << 4) & 65535;
        this.h[4] = (this.h[4] >>> 12 | this.h[5] << 1 | this.h[6] << 14) & 65535;
        this.h[5] = (this.h[6] >>> 2 | this.h[7] << 11) & 65535;
        this.h[6] = (this.h[7] >>> 5 | this.h[8] << 8) & 65535;
        this.h[7] = (this.h[8] >>> 8 | this.h[9] << 5) & 65535;
        f = this.h[0] + this.pad[0];
        this.h[0] = f & 65535;
        for (i = 1; i < 8; i++) {
          f = (this.h[i] + this.pad[i] | 0) + (f >>> 16) | 0;
          this.h[i] = f & 65535;
        }
        mac2[macpos + 0] = this.h[0] >>> 0 & 255;
        mac2[macpos + 1] = this.h[0] >>> 8 & 255;
        mac2[macpos + 2] = this.h[1] >>> 0 & 255;
        mac2[macpos + 3] = this.h[1] >>> 8 & 255;
        mac2[macpos + 4] = this.h[2] >>> 0 & 255;
        mac2[macpos + 5] = this.h[2] >>> 8 & 255;
        mac2[macpos + 6] = this.h[3] >>> 0 & 255;
        mac2[macpos + 7] = this.h[3] >>> 8 & 255;
        mac2[macpos + 8] = this.h[4] >>> 0 & 255;
        mac2[macpos + 9] = this.h[4] >>> 8 & 255;
        mac2[macpos + 10] = this.h[5] >>> 0 & 255;
        mac2[macpos + 11] = this.h[5] >>> 8 & 255;
        mac2[macpos + 12] = this.h[6] >>> 0 & 255;
        mac2[macpos + 13] = this.h[6] >>> 8 & 255;
        mac2[macpos + 14] = this.h[7] >>> 0 & 255;
        mac2[macpos + 15] = this.h[7] >>> 8 & 255;
      };
      poly1305.prototype.update = function(m, mpos, bytes) {
        var i, want;
        if (this.leftover) {
          want = 16 - this.leftover;
          if (want > bytes)
            want = bytes;
          for (i = 0; i < want; i++)
            this.buffer[this.leftover + i] = m[mpos + i];
          bytes -= want;
          mpos += want;
          this.leftover += want;
          if (this.leftover < 16)
            return;
          this.blocks(this.buffer, 0, 16);
          this.leftover = 0;
        }
        if (bytes >= 16) {
          want = bytes - bytes % 16;
          this.blocks(m, mpos, want);
          mpos += want;
          bytes -= want;
        }
        if (bytes) {
          for (i = 0; i < bytes; i++)
            this.buffer[this.leftover + i] = m[mpos + i];
          this.leftover += bytes;
        }
      };
      function crypto_onetimeauth(out, outpos, m, mpos, n, k) {
        var s = new poly1305(k);
        s.update(m, mpos, n);
        s.finish(out, outpos);
        return 0;
      }
      function crypto_onetimeauth_verify(h, hpos, m, mpos, n, k) {
        var x = new Uint8Array(16);
        crypto_onetimeauth(x, 0, m, mpos, n, k);
        return crypto_verify_16(h, hpos, x, 0);
      }
      function crypto_secretbox(c, m, d, n, k) {
        var i;
        if (d < 32) return -1;
        crypto_stream_xor(c, 0, m, 0, d, n, k);
        crypto_onetimeauth(c, 16, c, 32, d - 32, c);
        for (i = 0; i < 16; i++) c[i] = 0;
        return 0;
      }
      function crypto_secretbox_open(m, c, d, n, k) {
        var i;
        var x = new Uint8Array(32);
        if (d < 32) return -1;
        crypto_stream(x, 0, 32, n, k);
        if (crypto_onetimeauth_verify(c, 16, c, 32, d - 32, x) !== 0) return -1;
        crypto_stream_xor(m, 0, c, 0, d, n, k);
        for (i = 0; i < 32; i++) m[i] = 0;
        return 0;
      }
      function set25519(r, a) {
        var i;
        for (i = 0; i < 16; i++) r[i] = a[i] | 0;
      }
      function car25519(o) {
        var i, v, c = 1;
        for (i = 0; i < 16; i++) {
          v = o[i] + c + 65535;
          c = Math.floor(v / 65536);
          o[i] = v - c * 65536;
        }
        o[0] += c - 1 + 37 * (c - 1);
      }
      function sel25519(p, q, b) {
        var t, c = ~(b - 1);
        for (var i = 0; i < 16; i++) {
          t = c & (p[i] ^ q[i]);
          p[i] ^= t;
          q[i] ^= t;
        }
      }
      function pack25519(o, n) {
        var i, j, b;
        var m = gf(), t = gf();
        for (i = 0; i < 16; i++) t[i] = n[i];
        car25519(t);
        car25519(t);
        car25519(t);
        for (j = 0; j < 2; j++) {
          m[0] = t[0] - 65517;
          for (i = 1; i < 15; i++) {
            m[i] = t[i] - 65535 - (m[i - 1] >> 16 & 1);
            m[i - 1] &= 65535;
          }
          m[15] = t[15] - 32767 - (m[14] >> 16 & 1);
          b = m[15] >> 16 & 1;
          m[14] &= 65535;
          sel25519(t, m, 1 - b);
        }
        for (i = 0; i < 16; i++) {
          o[2 * i] = t[i] & 255;
          o[2 * i + 1] = t[i] >> 8;
        }
      }
      function neq25519(a, b) {
        var c = new Uint8Array(32), d = new Uint8Array(32);
        pack25519(c, a);
        pack25519(d, b);
        return crypto_verify_32(c, 0, d, 0);
      }
      function par25519(a) {
        var d = new Uint8Array(32);
        pack25519(d, a);
        return d[0] & 1;
      }
      function unpack25519(o, n) {
        var i;
        for (i = 0; i < 16; i++) o[i] = n[2 * i] + (n[2 * i + 1] << 8);
        o[15] &= 32767;
      }
      function A(o, a, b) {
        for (var i = 0; i < 16; i++) o[i] = a[i] + b[i];
      }
      function Z(o, a, b) {
        for (var i = 0; i < 16; i++) o[i] = a[i] - b[i];
      }
      function M(o, a, b) {
        var v, c, t0 = 0, t1 = 0, t2 = 0, t3 = 0, t4 = 0, t5 = 0, t6 = 0, t7 = 0, t8 = 0, t9 = 0, t10 = 0, t11 = 0, t12 = 0, t13 = 0, t14 = 0, t15 = 0, t16 = 0, t17 = 0, t18 = 0, t19 = 0, t20 = 0, t21 = 0, t22 = 0, t23 = 0, t24 = 0, t25 = 0, t26 = 0, t27 = 0, t28 = 0, t29 = 0, t30 = 0, b0 = b[0], b1 = b[1], b2 = b[2], b3 = b[3], b4 = b[4], b5 = b[5], b6 = b[6], b7 = b[7], b8 = b[8], b9 = b[9], b10 = b[10], b11 = b[11], b12 = b[12], b13 = b[13], b14 = b[14], b15 = b[15];
        v = a[0];
        t0 += v * b0;
        t1 += v * b1;
        t2 += v * b2;
        t3 += v * b3;
        t4 += v * b4;
        t5 += v * b5;
        t6 += v * b6;
        t7 += v * b7;
        t8 += v * b8;
        t9 += v * b9;
        t10 += v * b10;
        t11 += v * b11;
        t12 += v * b12;
        t13 += v * b13;
        t14 += v * b14;
        t15 += v * b15;
        v = a[1];
        t1 += v * b0;
        t2 += v * b1;
        t3 += v * b2;
        t4 += v * b3;
        t5 += v * b4;
        t6 += v * b5;
        t7 += v * b6;
        t8 += v * b7;
        t9 += v * b8;
        t10 += v * b9;
        t11 += v * b10;
        t12 += v * b11;
        t13 += v * b12;
        t14 += v * b13;
        t15 += v * b14;
        t16 += v * b15;
        v = a[2];
        t2 += v * b0;
        t3 += v * b1;
        t4 += v * b2;
        t5 += v * b3;
        t6 += v * b4;
        t7 += v * b5;
        t8 += v * b6;
        t9 += v * b7;
        t10 += v * b8;
        t11 += v * b9;
        t12 += v * b10;
        t13 += v * b11;
        t14 += v * b12;
        t15 += v * b13;
        t16 += v * b14;
        t17 += v * b15;
        v = a[3];
        t3 += v * b0;
        t4 += v * b1;
        t5 += v * b2;
        t6 += v * b3;
        t7 += v * b4;
        t8 += v * b5;
        t9 += v * b6;
        t10 += v * b7;
        t11 += v * b8;
        t12 += v * b9;
        t13 += v * b10;
        t14 += v * b11;
        t15 += v * b12;
        t16 += v * b13;
        t17 += v * b14;
        t18 += v * b15;
        v = a[4];
        t4 += v * b0;
        t5 += v * b1;
        t6 += v * b2;
        t7 += v * b3;
        t8 += v * b4;
        t9 += v * b5;
        t10 += v * b6;
        t11 += v * b7;
        t12 += v * b8;
        t13 += v * b9;
        t14 += v * b10;
        t15 += v * b11;
        t16 += v * b12;
        t17 += v * b13;
        t18 += v * b14;
        t19 += v * b15;
        v = a[5];
        t5 += v * b0;
        t6 += v * b1;
        t7 += v * b2;
        t8 += v * b3;
        t9 += v * b4;
        t10 += v * b5;
        t11 += v * b6;
        t12 += v * b7;
        t13 += v * b8;
        t14 += v * b9;
        t15 += v * b10;
        t16 += v * b11;
        t17 += v * b12;
        t18 += v * b13;
        t19 += v * b14;
        t20 += v * b15;
        v = a[6];
        t6 += v * b0;
        t7 += v * b1;
        t8 += v * b2;
        t9 += v * b3;
        t10 += v * b4;
        t11 += v * b5;
        t12 += v * b6;
        t13 += v * b7;
        t14 += v * b8;
        t15 += v * b9;
        t16 += v * b10;
        t17 += v * b11;
        t18 += v * b12;
        t19 += v * b13;
        t20 += v * b14;
        t21 += v * b15;
        v = a[7];
        t7 += v * b0;
        t8 += v * b1;
        t9 += v * b2;
        t10 += v * b3;
        t11 += v * b4;
        t12 += v * b5;
        t13 += v * b6;
        t14 += v * b7;
        t15 += v * b8;
        t16 += v * b9;
        t17 += v * b10;
        t18 += v * b11;
        t19 += v * b12;
        t20 += v * b13;
        t21 += v * b14;
        t22 += v * b15;
        v = a[8];
        t8 += v * b0;
        t9 += v * b1;
        t10 += v * b2;
        t11 += v * b3;
        t12 += v * b4;
        t13 += v * b5;
        t14 += v * b6;
        t15 += v * b7;
        t16 += v * b8;
        t17 += v * b9;
        t18 += v * b10;
        t19 += v * b11;
        t20 += v * b12;
        t21 += v * b13;
        t22 += v * b14;
        t23 += v * b15;
        v = a[9];
        t9 += v * b0;
        t10 += v * b1;
        t11 += v * b2;
        t12 += v * b3;
        t13 += v * b4;
        t14 += v * b5;
        t15 += v * b6;
        t16 += v * b7;
        t17 += v * b8;
        t18 += v * b9;
        t19 += v * b10;
        t20 += v * b11;
        t21 += v * b12;
        t22 += v * b13;
        t23 += v * b14;
        t24 += v * b15;
        v = a[10];
        t10 += v * b0;
        t11 += v * b1;
        t12 += v * b2;
        t13 += v * b3;
        t14 += v * b4;
        t15 += v * b5;
        t16 += v * b6;
        t17 += v * b7;
        t18 += v * b8;
        t19 += v * b9;
        t20 += v * b10;
        t21 += v * b11;
        t22 += v * b12;
        t23 += v * b13;
        t24 += v * b14;
        t25 += v * b15;
        v = a[11];
        t11 += v * b0;
        t12 += v * b1;
        t13 += v * b2;
        t14 += v * b3;
        t15 += v * b4;
        t16 += v * b5;
        t17 += v * b6;
        t18 += v * b7;
        t19 += v * b8;
        t20 += v * b9;
        t21 += v * b10;
        t22 += v * b11;
        t23 += v * b12;
        t24 += v * b13;
        t25 += v * b14;
        t26 += v * b15;
        v = a[12];
        t12 += v * b0;
        t13 += v * b1;
        t14 += v * b2;
        t15 += v * b3;
        t16 += v * b4;
        t17 += v * b5;
        t18 += v * b6;
        t19 += v * b7;
        t20 += v * b8;
        t21 += v * b9;
        t22 += v * b10;
        t23 += v * b11;
        t24 += v * b12;
        t25 += v * b13;
        t26 += v * b14;
        t27 += v * b15;
        v = a[13];
        t13 += v * b0;
        t14 += v * b1;
        t15 += v * b2;
        t16 += v * b3;
        t17 += v * b4;
        t18 += v * b5;
        t19 += v * b6;
        t20 += v * b7;
        t21 += v * b8;
        t22 += v * b9;
        t23 += v * b10;
        t24 += v * b11;
        t25 += v * b12;
        t26 += v * b13;
        t27 += v * b14;
        t28 += v * b15;
        v = a[14];
        t14 += v * b0;
        t15 += v * b1;
        t16 += v * b2;
        t17 += v * b3;
        t18 += v * b4;
        t19 += v * b5;
        t20 += v * b6;
        t21 += v * b7;
        t22 += v * b8;
        t23 += v * b9;
        t24 += v * b10;
        t25 += v * b11;
        t26 += v * b12;
        t27 += v * b13;
        t28 += v * b14;
        t29 += v * b15;
        v = a[15];
        t15 += v * b0;
        t16 += v * b1;
        t17 += v * b2;
        t18 += v * b3;
        t19 += v * b4;
        t20 += v * b5;
        t21 += v * b6;
        t22 += v * b7;
        t23 += v * b8;
        t24 += v * b9;
        t25 += v * b10;
        t26 += v * b11;
        t27 += v * b12;
        t28 += v * b13;
        t29 += v * b14;
        t30 += v * b15;
        t0 += 38 * t16;
        t1 += 38 * t17;
        t2 += 38 * t18;
        t3 += 38 * t19;
        t4 += 38 * t20;
        t5 += 38 * t21;
        t6 += 38 * t22;
        t7 += 38 * t23;
        t8 += 38 * t24;
        t9 += 38 * t25;
        t10 += 38 * t26;
        t11 += 38 * t27;
        t12 += 38 * t28;
        t13 += 38 * t29;
        t14 += 38 * t30;
        c = 1;
        v = t0 + c + 65535;
        c = Math.floor(v / 65536);
        t0 = v - c * 65536;
        v = t1 + c + 65535;
        c = Math.floor(v / 65536);
        t1 = v - c * 65536;
        v = t2 + c + 65535;
        c = Math.floor(v / 65536);
        t2 = v - c * 65536;
        v = t3 + c + 65535;
        c = Math.floor(v / 65536);
        t3 = v - c * 65536;
        v = t4 + c + 65535;
        c = Math.floor(v / 65536);
        t4 = v - c * 65536;
        v = t5 + c + 65535;
        c = Math.floor(v / 65536);
        t5 = v - c * 65536;
        v = t6 + c + 65535;
        c = Math.floor(v / 65536);
        t6 = v - c * 65536;
        v = t7 + c + 65535;
        c = Math.floor(v / 65536);
        t7 = v - c * 65536;
        v = t8 + c + 65535;
        c = Math.floor(v / 65536);
        t8 = v - c * 65536;
        v = t9 + c + 65535;
        c = Math.floor(v / 65536);
        t9 = v - c * 65536;
        v = t10 + c + 65535;
        c = Math.floor(v / 65536);
        t10 = v - c * 65536;
        v = t11 + c + 65535;
        c = Math.floor(v / 65536);
        t11 = v - c * 65536;
        v = t12 + c + 65535;
        c = Math.floor(v / 65536);
        t12 = v - c * 65536;
        v = t13 + c + 65535;
        c = Math.floor(v / 65536);
        t13 = v - c * 65536;
        v = t14 + c + 65535;
        c = Math.floor(v / 65536);
        t14 = v - c * 65536;
        v = t15 + c + 65535;
        c = Math.floor(v / 65536);
        t15 = v - c * 65536;
        t0 += c - 1 + 37 * (c - 1);
        c = 1;
        v = t0 + c + 65535;
        c = Math.floor(v / 65536);
        t0 = v - c * 65536;
        v = t1 + c + 65535;
        c = Math.floor(v / 65536);
        t1 = v - c * 65536;
        v = t2 + c + 65535;
        c = Math.floor(v / 65536);
        t2 = v - c * 65536;
        v = t3 + c + 65535;
        c = Math.floor(v / 65536);
        t3 = v - c * 65536;
        v = t4 + c + 65535;
        c = Math.floor(v / 65536);
        t4 = v - c * 65536;
        v = t5 + c + 65535;
        c = Math.floor(v / 65536);
        t5 = v - c * 65536;
        v = t6 + c + 65535;
        c = Math.floor(v / 65536);
        t6 = v - c * 65536;
        v = t7 + c + 65535;
        c = Math.floor(v / 65536);
        t7 = v - c * 65536;
        v = t8 + c + 65535;
        c = Math.floor(v / 65536);
        t8 = v - c * 65536;
        v = t9 + c + 65535;
        c = Math.floor(v / 65536);
        t9 = v - c * 65536;
        v = t10 + c + 65535;
        c = Math.floor(v / 65536);
        t10 = v - c * 65536;
        v = t11 + c + 65535;
        c = Math.floor(v / 65536);
        t11 = v - c * 65536;
        v = t12 + c + 65535;
        c = Math.floor(v / 65536);
        t12 = v - c * 65536;
        v = t13 + c + 65535;
        c = Math.floor(v / 65536);
        t13 = v - c * 65536;
        v = t14 + c + 65535;
        c = Math.floor(v / 65536);
        t14 = v - c * 65536;
        v = t15 + c + 65535;
        c = Math.floor(v / 65536);
        t15 = v - c * 65536;
        t0 += c - 1 + 37 * (c - 1);
        o[0] = t0;
        o[1] = t1;
        o[2] = t2;
        o[3] = t3;
        o[4] = t4;
        o[5] = t5;
        o[6] = t6;
        o[7] = t7;
        o[8] = t8;
        o[9] = t9;
        o[10] = t10;
        o[11] = t11;
        o[12] = t12;
        o[13] = t13;
        o[14] = t14;
        o[15] = t15;
      }
      function S(o, a) {
        M(o, a, a);
      }
      function inv25519(o, i) {
        var c = gf();
        var a;
        for (a = 0; a < 16; a++) c[a] = i[a];
        for (a = 253; a >= 0; a--) {
          S(c, c);
          if (a !== 2 && a !== 4) M(c, c, i);
        }
        for (a = 0; a < 16; a++) o[a] = c[a];
      }
      function pow2523(o, i) {
        var c = gf();
        var a;
        for (a = 0; a < 16; a++) c[a] = i[a];
        for (a = 250; a >= 0; a--) {
          S(c, c);
          if (a !== 1) M(c, c, i);
        }
        for (a = 0; a < 16; a++) o[a] = c[a];
      }
      function crypto_scalarmult(q, n, p) {
        var z = new Uint8Array(32);
        var x = new Float64Array(80), r, i;
        var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf();
        for (i = 0; i < 31; i++) z[i] = n[i];
        z[31] = n[31] & 127 | 64;
        z[0] &= 248;
        unpack25519(x, p);
        for (i = 0; i < 16; i++) {
          b[i] = x[i];
          d[i] = a[i] = c[i] = 0;
        }
        a[0] = d[0] = 1;
        for (i = 254; i >= 0; --i) {
          r = z[i >>> 3] >>> (i & 7) & 1;
          sel25519(a, b, r);
          sel25519(c, d, r);
          A(e, a, c);
          Z(a, a, c);
          A(c, b, d);
          Z(b, b, d);
          S(d, e);
          S(f, a);
          M(a, c, a);
          M(c, b, e);
          A(e, a, c);
          Z(a, a, c);
          S(b, a);
          Z(c, d, f);
          M(a, c, _121665);
          A(a, a, d);
          M(c, c, a);
          M(a, d, f);
          M(d, b, x);
          S(b, e);
          sel25519(a, b, r);
          sel25519(c, d, r);
        }
        for (i = 0; i < 16; i++) {
          x[i + 16] = a[i];
          x[i + 32] = c[i];
          x[i + 48] = b[i];
          x[i + 64] = d[i];
        }
        var x32 = x.subarray(32);
        var x16 = x.subarray(16);
        inv25519(x32, x32);
        M(x16, x16, x32);
        pack25519(q, x16);
        return 0;
      }
      function crypto_scalarmult_base(q, n) {
        return crypto_scalarmult(q, n, _9);
      }
      function crypto_box_keypair(y, x) {
        randombytes(x, 32);
        return crypto_scalarmult_base(y, x);
      }
      function crypto_box_beforenm(k, y, x) {
        var s = new Uint8Array(32);
        crypto_scalarmult(s, x, y);
        return crypto_core_hsalsa20(k, _0, s, sigma);
      }
      var crypto_box_afternm = crypto_secretbox;
      var crypto_box_open_afternm = crypto_secretbox_open;
      function crypto_box(c, m, d, n, y, x) {
        var k = new Uint8Array(32);
        crypto_box_beforenm(k, y, x);
        return crypto_box_afternm(c, m, d, n, k);
      }
      function crypto_box_open(m, c, d, n, y, x) {
        var k = new Uint8Array(32);
        crypto_box_beforenm(k, y, x);
        return crypto_box_open_afternm(m, c, d, n, k);
      }
      var K2 = [
        1116352408,
        3609767458,
        1899447441,
        602891725,
        3049323471,
        3964484399,
        3921009573,
        2173295548,
        961987163,
        4081628472,
        1508970993,
        3053834265,
        2453635748,
        2937671579,
        2870763221,
        3664609560,
        3624381080,
        2734883394,
        310598401,
        1164996542,
        607225278,
        1323610764,
        1426881987,
        3590304994,
        1925078388,
        4068182383,
        2162078206,
        991336113,
        2614888103,
        633803317,
        3248222580,
        3479774868,
        3835390401,
        2666613458,
        4022224774,
        944711139,
        264347078,
        2341262773,
        604807628,
        2007800933,
        770255983,
        1495990901,
        1249150122,
        1856431235,
        1555081692,
        3175218132,
        1996064986,
        2198950837,
        2554220882,
        3999719339,
        2821834349,
        766784016,
        2952996808,
        2566594879,
        3210313671,
        3203337956,
        3336571891,
        1034457026,
        3584528711,
        2466948901,
        113926993,
        3758326383,
        338241895,
        168717936,
        666307205,
        1188179964,
        773529912,
        1546045734,
        1294757372,
        1522805485,
        1396182291,
        2643833823,
        1695183700,
        2343527390,
        1986661051,
        1014477480,
        2177026350,
        1206759142,
        2456956037,
        344077627,
        2730485921,
        1290863460,
        2820302411,
        3158454273,
        3259730800,
        3505952657,
        3345764771,
        106217008,
        3516065817,
        3606008344,
        3600352804,
        1432725776,
        4094571909,
        1467031594,
        275423344,
        851169720,
        430227734,
        3100823752,
        506948616,
        1363258195,
        659060556,
        3750685593,
        883997877,
        3785050280,
        958139571,
        3318307427,
        1322822218,
        3812723403,
        1537002063,
        2003034995,
        1747873779,
        3602036899,
        1955562222,
        1575990012,
        2024104815,
        1125592928,
        2227730452,
        2716904306,
        2361852424,
        442776044,
        2428436474,
        593698344,
        2756734187,
        3733110249,
        3204031479,
        2999351573,
        3329325298,
        3815920427,
        3391569614,
        3928383900,
        3515267271,
        566280711,
        3940187606,
        3454069534,
        4118630271,
        4000239992,
        116418474,
        1914138554,
        174292421,
        2731055270,
        289380356,
        3203993006,
        460393269,
        320620315,
        685471733,
        587496836,
        852142971,
        1086792851,
        1017036298,
        365543100,
        1126000580,
        2618297676,
        1288033470,
        3409855158,
        1501505948,
        4234509866,
        1607167915,
        987167468,
        1816402316,
        1246189591
      ];
      function crypto_hashblocks_hl(hh, hl, m, n) {
        var wh = new Int32Array(16), wl = new Int32Array(16), bh0, bh1, bh2, bh3, bh4, bh5, bh6, bh7, bl0, bl1, bl2, bl3, bl4, bl5, bl6, bl7, th, tl, i, j, h, l, a, b, c, d;
        var ah0 = hh[0], ah1 = hh[1], ah2 = hh[2], ah3 = hh[3], ah4 = hh[4], ah5 = hh[5], ah6 = hh[6], ah7 = hh[7], al0 = hl[0], al1 = hl[1], al2 = hl[2], al3 = hl[3], al4 = hl[4], al5 = hl[5], al6 = hl[6], al7 = hl[7];
        var pos = 0;
        while (n >= 128) {
          for (i = 0; i < 16; i++) {
            j = 8 * i + pos;
            wh[i] = m[j + 0] << 24 | m[j + 1] << 16 | m[j + 2] << 8 | m[j + 3];
            wl[i] = m[j + 4] << 24 | m[j + 5] << 16 | m[j + 6] << 8 | m[j + 7];
          }
          for (i = 0; i < 80; i++) {
            bh0 = ah0;
            bh1 = ah1;
            bh2 = ah2;
            bh3 = ah3;
            bh4 = ah4;
            bh5 = ah5;
            bh6 = ah6;
            bh7 = ah7;
            bl0 = al0;
            bl1 = al1;
            bl2 = al2;
            bl3 = al3;
            bl4 = al4;
            bl5 = al5;
            bl6 = al6;
            bl7 = al7;
            h = ah7;
            l = al7;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = (ah4 >>> 14 | al4 << 32 - 14) ^ (ah4 >>> 18 | al4 << 32 - 18) ^ (al4 >>> 41 - 32 | ah4 << 32 - (41 - 32));
            l = (al4 >>> 14 | ah4 << 32 - 14) ^ (al4 >>> 18 | ah4 << 32 - 18) ^ (ah4 >>> 41 - 32 | al4 << 32 - (41 - 32));
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = ah4 & ah5 ^ ~ah4 & ah6;
            l = al4 & al5 ^ ~al4 & al6;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = K2[i * 2];
            l = K2[i * 2 + 1];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = wh[i % 16];
            l = wl[i % 16];
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            th = c & 65535 | d << 16;
            tl = a & 65535 | b << 16;
            h = th;
            l = tl;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = (ah0 >>> 28 | al0 << 32 - 28) ^ (al0 >>> 34 - 32 | ah0 << 32 - (34 - 32)) ^ (al0 >>> 39 - 32 | ah0 << 32 - (39 - 32));
            l = (al0 >>> 28 | ah0 << 32 - 28) ^ (ah0 >>> 34 - 32 | al0 << 32 - (34 - 32)) ^ (ah0 >>> 39 - 32 | al0 << 32 - (39 - 32));
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            h = ah0 & ah1 ^ ah0 & ah2 ^ ah1 & ah2;
            l = al0 & al1 ^ al0 & al2 ^ al1 & al2;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            bh7 = c & 65535 | d << 16;
            bl7 = a & 65535 | b << 16;
            h = bh3;
            l = bl3;
            a = l & 65535;
            b = l >>> 16;
            c = h & 65535;
            d = h >>> 16;
            h = th;
            l = tl;
            a += l & 65535;
            b += l >>> 16;
            c += h & 65535;
            d += h >>> 16;
            b += a >>> 16;
            c += b >>> 16;
            d += c >>> 16;
            bh3 = c & 65535 | d << 16;
            bl3 = a & 65535 | b << 16;
            ah1 = bh0;
            ah2 = bh1;
            ah3 = bh2;
            ah4 = bh3;
            ah5 = bh4;
            ah6 = bh5;
            ah7 = bh6;
            ah0 = bh7;
            al1 = bl0;
            al2 = bl1;
            al3 = bl2;
            al4 = bl3;
            al5 = bl4;
            al6 = bl5;
            al7 = bl6;
            al0 = bl7;
            if (i % 16 === 15) {
              for (j = 0; j < 16; j++) {
                h = wh[j];
                l = wl[j];
                a = l & 65535;
                b = l >>> 16;
                c = h & 65535;
                d = h >>> 16;
                h = wh[(j + 9) % 16];
                l = wl[(j + 9) % 16];
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                th = wh[(j + 1) % 16];
                tl = wl[(j + 1) % 16];
                h = (th >>> 1 | tl << 32 - 1) ^ (th >>> 8 | tl << 32 - 8) ^ th >>> 7;
                l = (tl >>> 1 | th << 32 - 1) ^ (tl >>> 8 | th << 32 - 8) ^ (tl >>> 7 | th << 32 - 7);
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                th = wh[(j + 14) % 16];
                tl = wl[(j + 14) % 16];
                h = (th >>> 19 | tl << 32 - 19) ^ (tl >>> 61 - 32 | th << 32 - (61 - 32)) ^ th >>> 6;
                l = (tl >>> 19 | th << 32 - 19) ^ (th >>> 61 - 32 | tl << 32 - (61 - 32)) ^ (tl >>> 6 | th << 32 - 6);
                a += l & 65535;
                b += l >>> 16;
                c += h & 65535;
                d += h >>> 16;
                b += a >>> 16;
                c += b >>> 16;
                d += c >>> 16;
                wh[j] = c & 65535 | d << 16;
                wl[j] = a & 65535 | b << 16;
              }
            }
          }
          h = ah0;
          l = al0;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[0];
          l = hl[0];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[0] = ah0 = c & 65535 | d << 16;
          hl[0] = al0 = a & 65535 | b << 16;
          h = ah1;
          l = al1;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[1];
          l = hl[1];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[1] = ah1 = c & 65535 | d << 16;
          hl[1] = al1 = a & 65535 | b << 16;
          h = ah2;
          l = al2;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[2];
          l = hl[2];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[2] = ah2 = c & 65535 | d << 16;
          hl[2] = al2 = a & 65535 | b << 16;
          h = ah3;
          l = al3;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[3];
          l = hl[3];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[3] = ah3 = c & 65535 | d << 16;
          hl[3] = al3 = a & 65535 | b << 16;
          h = ah4;
          l = al4;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[4];
          l = hl[4];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[4] = ah4 = c & 65535 | d << 16;
          hl[4] = al4 = a & 65535 | b << 16;
          h = ah5;
          l = al5;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[5];
          l = hl[5];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[5] = ah5 = c & 65535 | d << 16;
          hl[5] = al5 = a & 65535 | b << 16;
          h = ah6;
          l = al6;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[6];
          l = hl[6];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[6] = ah6 = c & 65535 | d << 16;
          hl[6] = al6 = a & 65535 | b << 16;
          h = ah7;
          l = al7;
          a = l & 65535;
          b = l >>> 16;
          c = h & 65535;
          d = h >>> 16;
          h = hh[7];
          l = hl[7];
          a += l & 65535;
          b += l >>> 16;
          c += h & 65535;
          d += h >>> 16;
          b += a >>> 16;
          c += b >>> 16;
          d += c >>> 16;
          hh[7] = ah7 = c & 65535 | d << 16;
          hl[7] = al7 = a & 65535 | b << 16;
          pos += 128;
          n -= 128;
        }
        return n;
      }
      function crypto_hash(out, m, n) {
        var hh = new Int32Array(8), hl = new Int32Array(8), x = new Uint8Array(256), i, b = n;
        hh[0] = 1779033703;
        hh[1] = 3144134277;
        hh[2] = 1013904242;
        hh[3] = 2773480762;
        hh[4] = 1359893119;
        hh[5] = 2600822924;
        hh[6] = 528734635;
        hh[7] = 1541459225;
        hl[0] = 4089235720;
        hl[1] = 2227873595;
        hl[2] = 4271175723;
        hl[3] = 1595750129;
        hl[4] = 2917565137;
        hl[5] = 725511199;
        hl[6] = 4215389547;
        hl[7] = 327033209;
        crypto_hashblocks_hl(hh, hl, m, n);
        n %= 128;
        for (i = 0; i < n; i++) x[i] = m[b - n + i];
        x[n] = 128;
        n = 256 - 128 * (n < 112 ? 1 : 0);
        x[n - 9] = 0;
        ts64(x, n - 8, b / 536870912 | 0, b << 3);
        crypto_hashblocks_hl(hh, hl, x, n);
        for (i = 0; i < 8; i++) ts64(out, 8 * i, hh[i], hl[i]);
        return 0;
      }
      function add(p, q) {
        var a = gf(), b = gf(), c = gf(), d = gf(), e = gf(), f = gf(), g = gf(), h = gf(), t = gf();
        Z(a, p[1], p[0]);
        Z(t, q[1], q[0]);
        M(a, a, t);
        A(b, p[0], p[1]);
        A(t, q[0], q[1]);
        M(b, b, t);
        M(c, p[3], q[3]);
        M(c, c, D2);
        M(d, p[2], q[2]);
        A(d, d, d);
        Z(e, b, a);
        Z(f, d, c);
        A(g, d, c);
        A(h, b, a);
        M(p[0], e, f);
        M(p[1], h, g);
        M(p[2], g, f);
        M(p[3], e, h);
      }
      function cswap(p, q, b) {
        var i;
        for (i = 0; i < 4; i++) {
          sel25519(p[i], q[i], b);
        }
      }
      function pack(r, p) {
        var tx = gf(), ty = gf(), zi = gf();
        inv25519(zi, p[2]);
        M(tx, p[0], zi);
        M(ty, p[1], zi);
        pack25519(r, ty);
        r[31] ^= par25519(tx) << 7;
      }
      function scalarmult(p, q, s) {
        var b, i;
        set25519(p[0], gf0);
        set25519(p[1], gf1);
        set25519(p[2], gf1);
        set25519(p[3], gf0);
        for (i = 255; i >= 0; --i) {
          b = s[i / 8 | 0] >> (i & 7) & 1;
          cswap(p, q, b);
          add(q, p);
          add(p, p);
          cswap(p, q, b);
        }
      }
      function scalarbase(p, s) {
        var q = [gf(), gf(), gf(), gf()];
        set25519(q[0], X);
        set25519(q[1], Y);
        set25519(q[2], gf1);
        M(q[3], X, Y);
        scalarmult(p, q, s);
      }
      function crypto_sign_keypair(pk, sk, seeded) {
        var d = new Uint8Array(64);
        var p = [gf(), gf(), gf(), gf()];
        var i;
        if (!seeded) randombytes(sk, 32);
        crypto_hash(d, sk, 32);
        d[0] &= 248;
        d[31] &= 127;
        d[31] |= 64;
        scalarbase(p, d);
        pack(pk, p);
        for (i = 0; i < 32; i++) sk[i + 32] = pk[i];
        return 0;
      }
      var L = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]);
      function modL(r, x) {
        var carry, i, j, k;
        for (i = 63; i >= 32; --i) {
          carry = 0;
          for (j = i - 32, k = i - 12; j < k; ++j) {
            x[j] += carry - 16 * x[i] * L[j - (i - 32)];
            carry = Math.floor((x[j] + 128) / 256);
            x[j] -= carry * 256;
          }
          x[j] += carry;
          x[i] = 0;
        }
        carry = 0;
        for (j = 0; j < 32; j++) {
          x[j] += carry - (x[31] >> 4) * L[j];
          carry = x[j] >> 8;
          x[j] &= 255;
        }
        for (j = 0; j < 32; j++) x[j] -= carry * L[j];
        for (i = 0; i < 32; i++) {
          x[i + 1] += x[i] >> 8;
          r[i] = x[i] & 255;
        }
      }
      function reduce(r) {
        var x = new Float64Array(64), i;
        for (i = 0; i < 64; i++) x[i] = r[i];
        for (i = 0; i < 64; i++) r[i] = 0;
        modL(r, x);
      }
      function crypto_sign(sm, m, n, sk) {
        var d = new Uint8Array(64), h = new Uint8Array(64), r = new Uint8Array(64);
        var i, j, x = new Float64Array(64);
        var p = [gf(), gf(), gf(), gf()];
        crypto_hash(d, sk, 32);
        d[0] &= 248;
        d[31] &= 127;
        d[31] |= 64;
        var smlen = n + 64;
        for (i = 0; i < n; i++) sm[64 + i] = m[i];
        for (i = 0; i < 32; i++) sm[32 + i] = d[32 + i];
        crypto_hash(r, sm.subarray(32), n + 32);
        reduce(r);
        scalarbase(p, r);
        pack(sm, p);
        for (i = 32; i < 64; i++) sm[i] = sk[i];
        crypto_hash(h, sm, n + 64);
        reduce(h);
        for (i = 0; i < 64; i++) x[i] = 0;
        for (i = 0; i < 32; i++) x[i] = r[i];
        for (i = 0; i < 32; i++) {
          for (j = 0; j < 32; j++) {
            x[i + j] += h[i] * d[j];
          }
        }
        modL(sm.subarray(32), x);
        return smlen;
      }
      function unpackneg(r, p) {
        var t = gf(), chk = gf(), num = gf(), den = gf(), den2 = gf(), den4 = gf(), den6 = gf();
        set25519(r[2], gf1);
        unpack25519(r[1], p);
        S(num, r[1]);
        M(den, num, D);
        Z(num, num, r[2]);
        A(den, r[2], den);
        S(den2, den);
        S(den4, den2);
        M(den6, den4, den2);
        M(t, den6, num);
        M(t, t, den);
        pow2523(t, t);
        M(t, t, num);
        M(t, t, den);
        M(t, t, den);
        M(r[0], t, den);
        S(chk, r[0]);
        M(chk, chk, den);
        if (neq25519(chk, num)) M(r[0], r[0], I);
        S(chk, r[0]);
        M(chk, chk, den);
        if (neq25519(chk, num)) return -1;
        if (par25519(r[0]) === p[31] >> 7) Z(r[0], gf0, r[0]);
        M(r[3], r[0], r[1]);
        return 0;
      }
      function crypto_sign_open(m, sm, n, pk) {
        var i;
        var t = new Uint8Array(32), h = new Uint8Array(64);
        var p = [gf(), gf(), gf(), gf()], q = [gf(), gf(), gf(), gf()];
        if (n < 64) return -1;
        if (unpackneg(q, pk)) return -1;
        for (i = 0; i < n; i++) m[i] = sm[i];
        for (i = 0; i < 32; i++) m[i + 32] = pk[i];
        crypto_hash(h, m, n);
        reduce(h);
        scalarmult(p, q, h);
        scalarbase(q, sm.subarray(32));
        add(p, q);
        pack(t, p);
        n -= 64;
        if (crypto_verify_32(sm, 0, t, 0)) {
          for (i = 0; i < n; i++) m[i] = 0;
          return -1;
        }
        for (i = 0; i < n; i++) m[i] = sm[i + 64];
        return n;
      }
      var crypto_secretbox_KEYBYTES = 32, crypto_secretbox_NONCEBYTES = 24, crypto_secretbox_ZEROBYTES = 32, crypto_secretbox_BOXZEROBYTES = 16, crypto_scalarmult_BYTES = 32, crypto_scalarmult_SCALARBYTES = 32, crypto_box_PUBLICKEYBYTES = 32, crypto_box_SECRETKEYBYTES = 32, crypto_box_BEFORENMBYTES = 32, crypto_box_NONCEBYTES = crypto_secretbox_NONCEBYTES, crypto_box_ZEROBYTES = crypto_secretbox_ZEROBYTES, crypto_box_BOXZEROBYTES = crypto_secretbox_BOXZEROBYTES, crypto_sign_BYTES = 64, crypto_sign_PUBLICKEYBYTES = 32, crypto_sign_SECRETKEYBYTES = 64, crypto_sign_SEEDBYTES = 32, crypto_hash_BYTES = 64;
      nacl3.lowlevel = {
        crypto_core_hsalsa20,
        crypto_stream_xor,
        crypto_stream,
        crypto_stream_salsa20_xor,
        crypto_stream_salsa20,
        crypto_onetimeauth,
        crypto_onetimeauth_verify,
        crypto_verify_16,
        crypto_verify_32,
        crypto_secretbox,
        crypto_secretbox_open,
        crypto_scalarmult,
        crypto_scalarmult_base,
        crypto_box_beforenm,
        crypto_box_afternm,
        crypto_box,
        crypto_box_open,
        crypto_box_keypair,
        crypto_hash,
        crypto_sign,
        crypto_sign_keypair,
        crypto_sign_open,
        crypto_secretbox_KEYBYTES,
        crypto_secretbox_NONCEBYTES,
        crypto_secretbox_ZEROBYTES,
        crypto_secretbox_BOXZEROBYTES,
        crypto_scalarmult_BYTES,
        crypto_scalarmult_SCALARBYTES,
        crypto_box_PUBLICKEYBYTES,
        crypto_box_SECRETKEYBYTES,
        crypto_box_BEFORENMBYTES,
        crypto_box_NONCEBYTES,
        crypto_box_ZEROBYTES,
        crypto_box_BOXZEROBYTES,
        crypto_sign_BYTES,
        crypto_sign_PUBLICKEYBYTES,
        crypto_sign_SECRETKEYBYTES,
        crypto_sign_SEEDBYTES,
        crypto_hash_BYTES,
        gf,
        D,
        L,
        pack25519,
        unpack25519,
        M,
        A,
        S,
        Z,
        pow2523,
        add,
        set25519,
        modL,
        scalarmult,
        scalarbase
      };
      function checkLengths(k, n) {
        if (k.length !== crypto_secretbox_KEYBYTES) throw new Error("bad key size");
        if (n.length !== crypto_secretbox_NONCEBYTES) throw new Error("bad nonce size");
      }
      function checkBoxLengths(pk, sk) {
        if (pk.length !== crypto_box_PUBLICKEYBYTES) throw new Error("bad public key size");
        if (sk.length !== crypto_box_SECRETKEYBYTES) throw new Error("bad secret key size");
      }
      function checkArrayTypes() {
        for (var i = 0; i < arguments.length; i++) {
          if (!(arguments[i] instanceof Uint8Array))
            throw new TypeError("unexpected type, use Uint8Array");
        }
      }
      function cleanup(arr) {
        for (var i = 0; i < arr.length; i++) arr[i] = 0;
      }
      nacl3.randomBytes = function(n) {
        var b = new Uint8Array(n);
        randombytes(b, n);
        return b;
      };
      nacl3.secretbox = function(msg, nonce, key) {
        checkArrayTypes(msg, nonce, key);
        checkLengths(key, nonce);
        var m = new Uint8Array(crypto_secretbox_ZEROBYTES + msg.length);
        var c = new Uint8Array(m.length);
        for (var i = 0; i < msg.length; i++) m[i + crypto_secretbox_ZEROBYTES] = msg[i];
        crypto_secretbox(c, m, m.length, nonce, key);
        return c.subarray(crypto_secretbox_BOXZEROBYTES);
      };
      nacl3.secretbox.open = function(box, nonce, key) {
        checkArrayTypes(box, nonce, key);
        checkLengths(key, nonce);
        var c = new Uint8Array(crypto_secretbox_BOXZEROBYTES + box.length);
        var m = new Uint8Array(c.length);
        for (var i = 0; i < box.length; i++) c[i + crypto_secretbox_BOXZEROBYTES] = box[i];
        if (c.length < 32) return null;
        if (crypto_secretbox_open(m, c, c.length, nonce, key) !== 0) return null;
        return m.subarray(crypto_secretbox_ZEROBYTES);
      };
      nacl3.secretbox.keyLength = crypto_secretbox_KEYBYTES;
      nacl3.secretbox.nonceLength = crypto_secretbox_NONCEBYTES;
      nacl3.secretbox.overheadLength = crypto_secretbox_BOXZEROBYTES;
      nacl3.scalarMult = function(n, p) {
        checkArrayTypes(n, p);
        if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
        if (p.length !== crypto_scalarmult_BYTES) throw new Error("bad p size");
        var q = new Uint8Array(crypto_scalarmult_BYTES);
        crypto_scalarmult(q, n, p);
        return q;
      };
      nacl3.scalarMult.base = function(n) {
        checkArrayTypes(n);
        if (n.length !== crypto_scalarmult_SCALARBYTES) throw new Error("bad n size");
        var q = new Uint8Array(crypto_scalarmult_BYTES);
        crypto_scalarmult_base(q, n);
        return q;
      };
      nacl3.scalarMult.scalarLength = crypto_scalarmult_SCALARBYTES;
      nacl3.scalarMult.groupElementLength = crypto_scalarmult_BYTES;
      nacl3.box = function(msg, nonce, publicKey, secretKey) {
        var k = nacl3.box.before(publicKey, secretKey);
        return nacl3.secretbox(msg, nonce, k);
      };
      nacl3.box.before = function(publicKey, secretKey) {
        checkArrayTypes(publicKey, secretKey);
        checkBoxLengths(publicKey, secretKey);
        var k = new Uint8Array(crypto_box_BEFORENMBYTES);
        crypto_box_beforenm(k, publicKey, secretKey);
        return k;
      };
      nacl3.box.after = nacl3.secretbox;
      nacl3.box.open = function(msg, nonce, publicKey, secretKey) {
        var k = nacl3.box.before(publicKey, secretKey);
        return nacl3.secretbox.open(msg, nonce, k);
      };
      nacl3.box.open.after = nacl3.secretbox.open;
      nacl3.box.keyPair = function() {
        var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_box_SECRETKEYBYTES);
        crypto_box_keypair(pk, sk);
        return { publicKey: pk, secretKey: sk };
      };
      nacl3.box.keyPair.fromSecretKey = function(secretKey) {
        checkArrayTypes(secretKey);
        if (secretKey.length !== crypto_box_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var pk = new Uint8Array(crypto_box_PUBLICKEYBYTES);
        crypto_scalarmult_base(pk, secretKey);
        return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
      };
      nacl3.box.publicKeyLength = crypto_box_PUBLICKEYBYTES;
      nacl3.box.secretKeyLength = crypto_box_SECRETKEYBYTES;
      nacl3.box.sharedKeyLength = crypto_box_BEFORENMBYTES;
      nacl3.box.nonceLength = crypto_box_NONCEBYTES;
      nacl3.box.overheadLength = nacl3.secretbox.overheadLength;
      nacl3.sign = function(msg, secretKey) {
        checkArrayTypes(msg, secretKey);
        if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var signedMsg = new Uint8Array(crypto_sign_BYTES + msg.length);
        crypto_sign(signedMsg, msg, msg.length, secretKey);
        return signedMsg;
      };
      nacl3.sign.open = function(signedMsg, publicKey) {
        checkArrayTypes(signedMsg, publicKey);
        if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
          throw new Error("bad public key size");
        var tmp = new Uint8Array(signedMsg.length);
        var mlen = crypto_sign_open(tmp, signedMsg, signedMsg.length, publicKey);
        if (mlen < 0) return null;
        var m = new Uint8Array(mlen);
        for (var i = 0; i < m.length; i++) m[i] = tmp[i];
        return m;
      };
      nacl3.sign.detached = function(msg, secretKey) {
        var signedMsg = nacl3.sign(msg, secretKey);
        var sig = new Uint8Array(crypto_sign_BYTES);
        for (var i = 0; i < sig.length; i++) sig[i] = signedMsg[i];
        return sig;
      };
      nacl3.sign.detached.verify = function(msg, sig, publicKey) {
        checkArrayTypes(msg, sig, publicKey);
        if (sig.length !== crypto_sign_BYTES)
          throw new Error("bad signature size");
        if (publicKey.length !== crypto_sign_PUBLICKEYBYTES)
          throw new Error("bad public key size");
        var sm = new Uint8Array(crypto_sign_BYTES + msg.length);
        var m = new Uint8Array(crypto_sign_BYTES + msg.length);
        var i;
        for (i = 0; i < crypto_sign_BYTES; i++) sm[i] = sig[i];
        for (i = 0; i < msg.length; i++) sm[i + crypto_sign_BYTES] = msg[i];
        return crypto_sign_open(m, sm, sm.length, publicKey) >= 0;
      };
      nacl3.sign.keyPair = function() {
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
        crypto_sign_keypair(pk, sk);
        return { publicKey: pk, secretKey: sk };
      };
      nacl3.sign.keyPair.fromSecretKey = function(secretKey) {
        checkArrayTypes(secretKey);
        if (secretKey.length !== crypto_sign_SECRETKEYBYTES)
          throw new Error("bad secret key size");
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        for (var i = 0; i < pk.length; i++) pk[i] = secretKey[32 + i];
        return { publicKey: pk, secretKey: new Uint8Array(secretKey) };
      };
      nacl3.sign.keyPair.fromSeed = function(seed) {
        checkArrayTypes(seed);
        if (seed.length !== crypto_sign_SEEDBYTES)
          throw new Error("bad seed size");
        var pk = new Uint8Array(crypto_sign_PUBLICKEYBYTES);
        var sk = new Uint8Array(crypto_sign_SECRETKEYBYTES);
        for (var i = 0; i < 32; i++) sk[i] = seed[i];
        crypto_sign_keypair(pk, sk, true);
        return { publicKey: pk, secretKey: sk };
      };
      nacl3.sign.publicKeyLength = crypto_sign_PUBLICKEYBYTES;
      nacl3.sign.secretKeyLength = crypto_sign_SECRETKEYBYTES;
      nacl3.sign.seedLength = crypto_sign_SEEDBYTES;
      nacl3.sign.signatureLength = crypto_sign_BYTES;
      nacl3.hash = function(msg) {
        checkArrayTypes(msg);
        var h = new Uint8Array(crypto_hash_BYTES);
        crypto_hash(h, msg, msg.length);
        return h;
      };
      nacl3.hash.hashLength = crypto_hash_BYTES;
      nacl3.verify = function(x, y) {
        checkArrayTypes(x, y);
        if (x.length === 0 || y.length === 0) return false;
        if (x.length !== y.length) return false;
        return vn(x, 0, y, 0, x.length) === 0 ? true : false;
      };
      nacl3.setPRNG = function(fn) {
        randombytes = fn;
      };
      (function() {
        var crypto = typeof self !== "undefined" ? self.crypto || self.msCrypto : null;
        if (crypto && crypto.getRandomValues) {
          var QUOTA = 65536;
          nacl3.setPRNG(function(x, n) {
            var i, v = new Uint8Array(n);
            for (i = 0; i < n; i += QUOTA) {
              crypto.getRandomValues(v.subarray(i, i + Math.min(n - i, QUOTA)));
            }
            for (i = 0; i < n; i++) x[i] = v[i];
            cleanup(v);
          });
        } else if (typeof require !== "undefined") {
          crypto = require("crypto");
          if (crypto && crypto.randomBytes) {
            nacl3.setPRNG(function(x, n) {
              var i, v = crypto.randomBytes(n);
              for (i = 0; i < n; i++) x[i] = v[i];
              cleanup(v);
            });
          }
        }
      })();
    })(typeof module2 !== "undefined" && module2.exports ? module2.exports : self.nacl = self.nacl || {});
  }
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/ws/8.23.2/dfcd7303ff83d1366c1b059d7eddf850b55b1ae96ae7bdcd06b7d4324fd3c741/node_modules/ws/wrapper.mjs
var import_stream = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate(), 1);
var import_receiver = __toESM(require_receiver(), 1);
var import_sender = __toESM(require_sender(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// scripts/mock-server-encryption.ts
var import_tweetnacl = __toESM(require_nacl_fast());
function deriveSharedKey(ourSecret, peerPublic) {
  return import_tweetnacl.default.box.before(peerPublic, ourSecret);
}
function e2eeEncrypt(plaintext, sharedKey) {
  const nonce = import_tweetnacl.default.randomBytes(import_tweetnacl.default.box.nonceLength);
  const msg = new TextEncoder().encode(plaintext);
  const ciphertext = import_tweetnacl.default.box.after(msg, nonce, sharedKey);
  const bundle = new Uint8Array(nonce.length + ciphertext.length);
  bundle.set(nonce);
  bundle.set(ciphertext, nonce.length);
  return Buffer.from(bundle).toString("base64");
}
function e2eeDecrypt(encrypted, sharedKey) {
  const bundle = Uint8Array.from(Buffer.from(encrypted, "base64"));
  if (bundle.length < import_tweetnacl.default.box.nonceLength + import_tweetnacl.default.box.overheadLength) {
    return null;
  }
  const nonce = bundle.slice(0, import_tweetnacl.default.box.nonceLength);
  const ciphertext = bundle.slice(import_tweetnacl.default.box.nonceLength);
  const plaintext = import_tweetnacl.default.box.open.after(ciphertext, nonce, sharedKey);
  if (!plaintext) {
    return null;
  }
  return new TextDecoder().decode(plaintext);
}

// scripts/mock-server-key-pair.ts
var import_node_crypto = require("node:crypto");
var import_node_fs = require("node:fs");
var import_tweetnacl2 = __toESM(require_nacl_fast());
var LOCK_ATTEMPTS = 50;
var LOCK_WAIT_MS = 10;
var RENAME_ATTEMPTS = 5;
var RENAME_WAIT_MS = 25;
var lockWaitSignal = new Int32Array(new SharedArrayBuffer(4));
function errnoCode(error3) {
  return error3?.code;
}
function readKeyPair(keyFile) {
  try {
    const encoded = (0, import_node_fs.readFileSync)(keyFile, "utf-8").trim();
    if (!encoded) {
      return { reason: "empty" };
    }
    const decoded = Buffer.from(encoded, "base64");
    if (decoded.toString("base64") !== encoded) {
      return { reason: "invalid base64" };
    }
    if (decoded.length !== import_tweetnacl2.default.box.secretKeyLength) {
      return { reason: `wrong length (${decoded.length} bytes)` };
    }
    return { keyPair: import_tweetnacl2.default.box.keyPair.fromSecretKey(Uint8Array.from(decoded)) };
  } catch (error3) {
    return { reason: errnoCode(error3) === "ENOENT" ? "missing" : "unreadable" };
  }
}
function acquireKeyLock(keyFile) {
  const lockFile = `${keyFile}.lock`;
  for (let attempt = 0; attempt < LOCK_ATTEMPTS; attempt += 1) {
    try {
      return { fd: (0, import_node_fs.openSync)(lockFile, "wx", 384), lockFile };
    } catch (error3) {
      if (errnoCode(error3) !== "EEXIST") {
        throw error3;
      }
      const concurrent = readKeyPair(keyFile);
      if (concurrent.keyPair) {
        return { keyPair: concurrent.keyPair };
      }
      if (attempt < LOCK_ATTEMPTS - 1) {
        Atomics.wait(lockWaitSignal, 0, 0, LOCK_WAIT_MS);
      }
    }
  }
  const winner = readKeyPair(keyFile);
  if (winner.keyPair) {
    return { keyPair: winner.keyPair };
  }
  try {
    return { fd: (0, import_node_fs.openSync)(lockFile, "wx", 384), lockFile };
  } catch (error3) {
    if (errnoCode(error3) !== "EEXIST") {
      throw error3;
    }
    const lateWinner = readKeyPair(keyFile);
    if (lateWinner.keyPair) {
      return { keyPair: lateWinner.keyPair };
    }
  }
  throw new Error(
    `[mock] Key file lock ${lockFile} remained busy; remove it if no mock server is running`
  );
}
function renameKeyFile(temporaryFile, keyFile) {
  for (let attempt = 0; attempt < RENAME_ATTEMPTS; attempt += 1) {
    try {
      (0, import_node_fs.renameSync)(temporaryFile, keyFile);
      return;
    } catch (error3) {
      if (!["EACCES", "EBUSY", "EPERM"].includes(errnoCode(error3) ?? "") || attempt === RENAME_ATTEMPTS - 1) {
        throw error3;
      }
      Atomics.wait(lockWaitSignal, 0, 0, RENAME_WAIT_MS);
    }
  }
}
function persistKeyPair(keyFile, keyPair) {
  const temporaryFile = `${keyFile}.${process.pid}.${(0, import_node_crypto.randomUUID)()}.tmp`;
  try {
    (0, import_node_fs.writeFileSync)(temporaryFile, Buffer.from(keyPair.secretKey).toString("base64"), {
      flag: "wx",
      mode: 384
    });
    if (process.platform !== "win32") {
      (0, import_node_fs.chmodSync)(temporaryFile, 384);
    }
    renameKeyFile(temporaryFile, keyFile);
  } finally {
    try {
      (0, import_node_fs.rmSync)(temporaryFile, { force: true });
    } catch {
    }
  }
}
function releaseKeyLock(lock) {
  try {
    (0, import_node_fs.closeSync)(lock.fd);
  } catch {
  }
  try {
    (0, import_node_fs.unlinkSync)(lock.lockFile);
  } catch {
  }
}
function loadOrCreateMockServerKeyPair(keyFile, logger = console) {
  if (!keyFile) {
    return import_tweetnacl2.default.box.keyPair();
  }
  const existing = readKeyPair(keyFile);
  if (existing.keyPair) {
    return existing.keyPair;
  }
  const lock = acquireKeyLock(keyFile);
  if (lock.keyPair) {
    return lock.keyPair;
  }
  let selected;
  try {
    const current = readKeyPair(keyFile);
    if (current.keyPair) {
      selected = current.keyPair;
    } else {
      logger.warn(
        `[mock] Key file ${keyFile} is ${current.reason} \u2014 minting a fresh key; paired devices must re-pair`
      );
      selected = import_tweetnacl2.default.box.keyPair();
      persistKeyPair(keyFile, selected);
    }
  } finally {
    releaseKeyLock(lock);
  }
  return selected;
}

// ../src/shared/agent-launch/contracts/agent-launch-runtime-capability.ts
var AGENT_LAUNCH_RUNTIME_CAPABILITY = "agent.launch.v2";

// ../src/shared/agent-session/agent-session-attachment-upload-stream.ts
var ATTACHMENT_STREAM_FRAME_BYTES = 256 * 1024;
var ATTACHMENT_STREAM_WINDOW_FRAMES = 8;
var ATTACHMENT_STREAM_WINDOW_BYTES = ATTACHMENT_STREAM_WINDOW_FRAMES * ATTACHMENT_STREAM_FRAME_BYTES;

// ../src/shared/agent-session/capabilities/agent-session-runtime-capabilities.ts
var AGENT_SESSION_BOUNDARY_RUNTIME_CAPABILITY = "agent-session.session-boundary.v1";

// ../src/shared/execution-host/execution-host.ts
var LOCAL_EXECUTION_HOST_ID = "local";
var LOCAL_PARSED_EXECUTION_HOST = Object.freeze({
  kind: "local",
  id: LOCAL_EXECUTION_HOST_ID
});

// ../src/shared/automations/automation-runtime-capabilities.ts
var AUTOMATION_OWNER_FENCING_RUNTIME_CAPABILITY = "automation.owner-fencing.v1";
var AUTOMATION_CREATE_IDEMPOTENCY_RUNTIME_CAPABILITY = "automation.create-idempotency.v1";
var AUTOMATION_RUNTIME_CLIENT_CAPABILITIES = [
  AUTOMATION_OWNER_FENCING_RUNTIME_CAPABILITY,
  AUTOMATION_CREATE_IDEMPOTENCY_RUNTIME_CAPABILITY
];

// ../src/shared/mobile-bridge/mobile-bridge-frame-bytes.ts
var MOBILE_BRIDGE_MAX_FRAME_BYTES = 640 * 1024;
var MOBILE_BRIDGE_MAX_REPLY_BYTES = 8 * 1024 * 1024;
var MOBILE_BRIDGE_EVENT_ENVELOPE_RESERVE_BYTES = 4 * 1024;
var MOBILE_BRIDGE_STREAM_EVENT_PAYLOAD_BUDGET_BYTES = MOBILE_BRIDGE_MAX_FRAME_BYTES - MOBILE_BRIDGE_EVENT_ENVELOPE_RESERVE_BYTES;

// ../src/shared/file-write/staged-file-save.ts
var STAGED_FILE_SAVE_METHODS = {
  begin: "files.saveBegin",
  chunk: "files.saveChunk",
  commit: "files.saveCommit",
  abort: "files.saveAbort"
};
var STAGED_FILE_UPLOAD_METHODS = {
  begin: "files.uploadBegin",
  chunk: STAGED_FILE_SAVE_METHODS.chunk,
  commit: "files.uploadCommit",
  abort: STAGED_FILE_SAVE_METHODS.abort
};
var STAGED_FILE_SAVE_CHUNK_BYTES = 384 * 1024;
var STAGED_FILE_SAVE_LIMITS = {
  // The largest file the editor opens from a remote host (PAGED_REMOTE_FILE_MAX_BYTES); uploads share it.
  maxBytesPerSave: 50 * 1024 * 1024,
  maxSavesPerConnection: 2,
  maxBytesPerConnection: 100 * 1024 * 1024,
  maxSavesPerHost: 8,
  // A save no chunk has touched for this long is dropped with its temp.
  idleMs: 2 * 60 * 1e3
};

// ../src/shared/file-write/file-bytes-write.ts
var FILE_BYTES_WRITE_CHUNK_BYTES = 384 * 1024;

// ../src/shared/remote-runtime/remote-runtime-memory-limits.ts
var REMOTE_RUNTIME_MAX_OUTBOUND_JSON_BYTES = 4 * 1024 * 1024;
var REMOTE_RUNTIME_MAX_INBOUND_FRAME_BYTES = 1024 * 1024;
var REMOTE_RUNTIME_MAX_SEALING_OVERHEAD_BYTES = 128;
var REMOTE_RUNTIME_MAX_INBOUND_REQUEST_JSON_BYTES = Math.floor(REMOTE_RUNTIME_MAX_INBOUND_FRAME_BYTES / 4) * 3 - REMOTE_RUNTIME_MAX_SEALING_OVERHEAD_BYTES;
var REMOTE_RUNTIME_MAX_FILE_WRITE_CONTENT_BYTES = 720 * 1024;
var REMOTE_RUNTIME_MAX_WEBSOCKET_FRAME_BYTES = 8 * 1024 * 1024 + 64;
var REMOTE_RUNTIME_MAX_SUBSCRIPTIONS = 256;
var REMOTE_RUNTIME_MAX_SUBSCRIPTION_PARAM_BYTES = 1024 * 1024;
var REMOTE_RUNTIME_MAX_RETAINED_SUBSCRIPTION_BYTES = 16 * 1024 * 1024;
var REMOTE_RUNTIME_MAX_PENDING_REQUESTS = 256;
var REMOTE_RUNTIME_MAX_PENDING_RPC_BYTES = 32 * 1024 * 1024;
var REMOTE_RUNTIME_MAX_PROCESS_PENDING_REQUESTS = REMOTE_RUNTIME_MAX_PENDING_REQUESTS * 2;
var REMOTE_RUNTIME_MAX_PROCESS_PENDING_RPC_BYTES = REMOTE_RUNTIME_MAX_PENDING_RPC_BYTES * 2;
var REMOTE_RUNTIME_MAX_READY_WAITERS = REMOTE_RUNTIME_MAX_PENDING_REQUESTS + REMOTE_RUNTIME_MAX_SUBSCRIPTIONS;
var REMOTE_RUNTIME_MAX_OUTBOUND_BINARY_FRAME_BYTES = 8 * 1024 * 1024;
var REMOTE_RUNTIME_E2EE_V2_FRAME_OVERHEAD_BYTES = 82;
var REMOTE_RUNTIME_MAX_OUTBOUND_BINARY_PAYLOAD_BYTES = REMOTE_RUNTIME_MAX_OUTBOUND_BINARY_FRAME_BYTES - REMOTE_RUNTIME_E2EE_V2_FRAME_OVERHEAD_BYTES;

// ../src/shared/remote-runtime/protocol/runtime-binary-channel.ts
var BINARY_CHANNEL_HEADER_BYTES = 8;
var MAX_CLIENT_CHANNEL_PAYLOAD_BYTES = REMOTE_RUNTIME_MAX_INBOUND_FRAME_BYTES - REMOTE_RUNTIME_MAX_SEALING_OVERHEAD_BYTES - BINARY_CHANNEL_HEADER_BYTES;
var MAX_HOST_CHANNEL_PAYLOAD_BYTES = REMOTE_RUNTIME_MAX_OUTBOUND_BINARY_PAYLOAD_BYTES - BINARY_CHANNEL_HEADER_BYTES;

// ../src/shared/app-lifecycle/presence/desktop-client-presence.ts
var NOTIFICATIONS_DESKTOP_PRESENCE_RUNTIME_CAPABILITY = "notifications.desktop-presence.v1";
var DESKTOP_PRESENCE_REPORT_INTERVAL_MS = 3e4;
var DESKTOP_PRESENCE_TTL_MS = 3 * DESKTOP_PRESENCE_REPORT_INTERVAL_MS;

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/util.js
var util_exports = {};
__export(util_exports, {
  BIGINT_FORMAT_RANGES: () => BIGINT_FORMAT_RANGES,
  CONSTANT_CATCH: () => CONSTANT_CATCH,
  Class: () => Class,
  NUMBER_FORMAT_RANGES: () => NUMBER_FORMAT_RANGES,
  aborted: () => aborted,
  allowsEval: () => allowsEval,
  assert: () => assert,
  assertEqual: () => assertEqual,
  assertIs: () => assertIs,
  assertNever: () => assertNever,
  assertNotEqual: () => assertNotEqual,
  assignProp: () => assignProp,
  attachSchema: () => attachSchema,
  base64ToUint8Array: () => base64ToUint8Array,
  base64urlToUint8Array: () => base64urlToUint8Array,
  cached: () => cached,
  captureStackTrace: () => captureStackTrace,
  cleanEnum: () => cleanEnum,
  cleanRegex: () => cleanRegex,
  clone: () => clone,
  cloneDef: () => cloneDef,
  codePointLength: () => codePointLength,
  constantCatch: () => constantCatch,
  createTransparentProxy: () => createTransparentProxy,
  defineLazy: () => defineLazy,
  defineLazyInternal: () => defineLazyInternal,
  derived: () => derived,
  esc: () => esc,
  escapeRegex: () => escapeRegex,
  explicitlyAborted: () => explicitlyAborted,
  extend: () => extend,
  finalizeIssue: () => finalizeIssue,
  floatSafeRemainder: () => floatSafeRemainder,
  getElementAtPath: () => getElementAtPath,
  getEnumValues: () => getEnumValues,
  getLengthableOrigin: () => getLengthableOrigin,
  getParsedType: () => getParsedType,
  getSizableOrigin: () => getSizableOrigin,
  hexToUint8Array: () => hexToUint8Array,
  hide: () => hide,
  installLazyProp: () => installLazyProp,
  isObject: () => isObject,
  isPlainObject: () => isPlainObject,
  issue: () => issue,
  joinValues: () => joinValues,
  jsonStringifyReplacer: () => jsonStringifyReplacer,
  members: () => members,
  merge: () => merge,
  mergeDefs: () => mergeDefs,
  normalizeParams: () => normalizeParams,
  nullish: () => nullish,
  numKeys: () => numKeys,
  objectClone: () => objectClone,
  omit: () => omit,
  optionalKeys: () => optionalKeys,
  own: () => own,
  parsedType: () => parsedType,
  partial: () => partial,
  pick: () => pick,
  prefixIssues: () => prefixIssues,
  primitiveTypes: () => primitiveTypes,
  promiseAllObject: () => promiseAllObject,
  propertyKeyTypes: () => propertyKeyTypes,
  randomString: () => randomString,
  rawShape: () => rawShape,
  required: () => required,
  safeExtend: () => safeExtend,
  shallowClone: () => shallowClone,
  sizeCaps: () => sizeCaps,
  slugify: () => slugify,
  stringifyPrimitive: () => stringifyPrimitive,
  toZod: () => toZod,
  uint8ArrayToBase64: () => uint8ArrayToBase64,
  uint8ArrayToBase64url: () => uint8ArrayToBase64url,
  uint8ArrayToHex: () => uint8ArrayToHex,
  unwrapMessage: () => unwrapMessage
});
function assertEqual(val) {
  return val;
}
function assertNotEqual(val) {
  return val;
}
function toZod() {
  return (schema) => schema;
}
function assertIs(_arg) {
}
function assertNever(_x) {
  throw new Error("Unexpected value in exhaustive check");
}
function assert(_) {
}
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function joinValues(array2, separator = "|") {
  return array2.map((val) => stringifyPrimitive(val)).join(separator);
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
var Cached = class {
  constructor(getter) {
    this._getter = getter;
    this._value = void 0;
  }
  get value() {
    const getter = this._getter;
    if (getter !== void 0) {
      this._value = getter();
      this._getter = void 0;
    }
    return this._value;
  }
};
function cached(getter) {
  return new Cached(getter);
}
function nullish(input) {
  return input === null || input === void 0;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object2, key, getter) {
  let value = void 0;
  Object.defineProperty(object2, key, {
    get() {
      if (value === EVALUATING) {
        return void 0;
      }
      if (value === void 0) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object2, key, {
        value: v
        // configurable: true,
      });
    },
    configurable: true
  });
}
function objectClone(obj) {
  return Object.create(Object.getPrototypeOf(obj), Object.getOwnPropertyDescriptors(obj));
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function rawShape(def) {
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  return desc?.get ? desc.get.raw : desc?.value;
}
function sourceShape(schema) {
  return rawShape(schema._zod.def) ?? schema._zod.def.shape;
}
function deferProp(target, key, getter) {
  Object.defineProperty(target, key, {
    get() {
      const value = getter();
      assignProp(this, key, value);
      return value;
    },
    enumerable: true,
    configurable: true
  });
}
function putProp(target, key, value) {
  if (key in target)
    assignProp(target, key, value);
  else
    target[key] = value;
}
function mirrorShape(target, source, keys, wrap) {
  const raw = sourceShape(source);
  for (const key of keys) {
    const desc = Object.getOwnPropertyDescriptor(raw, key);
    if (!desc.enumerable)
      continue;
    if (desc.get) {
      deferProp(target, key, () => {
        const value = source._zod.def.shape[key];
        return wrap ? wrap(value, key) : value;
      });
    } else
      putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);
  }
}
function mirrorProps(target, source) {
  for (const key of Reflect.ownKeys(source)) {
    const desc = Object.getOwnPropertyDescriptor(source, key);
    if (!desc.enumerable)
      continue;
    if (desc.get)
      deferProp(target, key, () => source[key]);
    else
      putProp(target, key, desc.value);
  }
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function cloneDef(schema) {
  return mergeDefs(schema._zod.def);
}
function getElementAtPath(obj, path2) {
  if (!path2)
    return obj;
  return path2.reduce((acc, key) => acc?.[key], obj);
}
function promiseAllObject(promisesObj) {
  const keys = Object.keys(promisesObj);
  const promises = keys.map((key) => promisesObj[key]);
  return Promise.all(promises).then((results) => {
    const resolvedObj = {};
    for (let i = 0; i < keys.length; i++) {
      resolvedObj[keys[i]] = results[i];
    }
    return resolvedObj;
  });
}
function randomString(length = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyz";
  let str = "";
  for (let i = 0; i < length; i++) {
    str += chars[Math.floor(Math.random() * chars.length)];
  }
  return str;
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {
};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === void 0)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
function numKeys(data) {
  let keyCount = 0;
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      keyCount++;
    }
  }
  return keyCount;
}
var getParsedType = (data) => {
  const t = typeof data;
  switch (t) {
    case "undefined":
      return "undefined";
    case "string":
      return "string";
    case "number":
      return Number.isNaN(data) ? "nan" : "number";
    case "boolean":
      return "boolean";
    case "function":
      return "function";
    case "bigint":
      return "bigint";
    case "symbol":
      return "symbol";
    case "object":
      if (Array.isArray(data)) {
        return "array";
      }
      if (data === null) {
        return "null";
      }
      if (data.then && typeof data.then === "function" && data.catch && typeof data.catch === "function") {
        return "promise";
      }
      if (typeof Map !== "undefined" && data instanceof Map) {
        return "map";
      }
      if (typeof Set !== "undefined" && data instanceof Set) {
        return "set";
      }
      if (typeof Date !== "undefined" && data instanceof Date) {
        return "date";
      }
      if (typeof File !== "undefined" && data instanceof File) {
        return "file";
      }
      return "object";
    default:
      throw new Error(`Unknown data type: ${t}`);
  }
};
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
var primitiveTypes = /* @__PURE__ */ new Set([
  "string",
  "number",
  "bigint",
  "boolean",
  "symbol",
  "undefined"
]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== void 0) {
    if (params?.error !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function createTransparentProxy(getter) {
  let target;
  return new Proxy({}, {
    get(_, prop, receiver) {
      target ?? (target = getter());
      return Reflect.get(target, prop, receiver);
    },
    set(_, prop, value, receiver) {
      target ?? (target = getter());
      return Reflect.set(target, prop, value, receiver);
    },
    has(_, prop) {
      target ?? (target = getter());
      return Reflect.has(target, prop);
    },
    deleteProperty(_, prop) {
      target ?? (target = getter());
      return Reflect.deleteProperty(target, prop);
    },
    ownKeys(_) {
      target ?? (target = getter());
      return Reflect.ownKeys(target);
    },
    getOwnPropertyDescriptor(_, prop) {
      target ?? (target = getter());
      return Reflect.getOwnPropertyDescriptor(target, prop);
    },
    defineProperty(_, prop, descriptor) {
      target ?? (target = getter());
      return Reflect.defineProperty(target, prop, descriptor);
    }
  });
}
function stringifyPrimitive(value) {
  if (typeof value === "bigint")
    return value.toString() + "n";
  if (typeof value === "string")
    return `"${value}"`;
  return `${value}`;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = /* @__PURE__ */ (() => ({
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
}))();
var BIGINT_FORMAT_RANGES = {
  int64: [/* @__PURE__ */ BigInt("-9223372036854775808"), /* @__PURE__ */ BigInt("9223372036854775807")],
  uint64: [/* @__PURE__ */ BigInt(0), /* @__PURE__ */ BigInt("18446744073709551615")]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const newShape = {};
  mirrorShape(newShape, schema, maskedKeys(schema, mask));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function maskedKeys(schema, mask) {
  const raw = sourceShape(schema);
  const keys = [];
  for (const key of Reflect.ownKeys(mask)) {
    if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) {
      throw new Error(`Unrecognized key: "${String(key)}"`);
    }
    if (mask[key])
      keys.push(key);
  }
  return keys;
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const omitted = new Set(maskedKeys(schema, mask));
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));
  return clone(schema, mergeDefs(currDef, { shape: newShape, checks: [] }));
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = sourceShape(schema);
    for (const key of Reflect.ownKeys(shape)) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function extended(schema, shape) {
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));
  mirrorProps(newShape, shape);
  return newShape;
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));
}
function merge(a, b) {
  if (!b?._zod?.def) {
    throw new Error("Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.");
  }
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const newShape = {};
  mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));
  mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));
  const def = mergeDefs(a._zod.def, {
    shape: newShape,
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class2, schema, mask, name = "partial") {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(`.${name}() cannot be used on object schemas containing refinements`);
  }
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class2 && ((value, key) => selected && !selected.has(key) ? value : new Class2({ type: "optional", innerType: value })));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape, checks: [] }));
}
function required(Class2, schema, mask) {
  const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;
  const newShape = {};
  mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => (
    // overwrite with non-optional
    selected && !selected.has(key) ? value : new Class2({ type: "nonoptional", innerType: value })
  ));
  return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex; i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path2, issues) {
  return issues.map((iss) => {
    var _a3;
    (_a3 = iss).path ?? (_a3.path = []);
    iss.path.unshift(path2);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function sizeCaps(defChecks) {
  const caps = [];
  for (const ch of defChecks ?? []) {
    const d = ch._zod.def;
    if (!/_(length|size)$|_equals$/.test(d.check))
      break;
    const max = d.maximum ?? d.length ?? d.size;
    if (max >= 0)
      caps.push([max, ch]);
  }
  return caps;
}
function attachSchema(issues, start, inst) {
  var _a3;
  for (let i = start; i < issues.length; i++) {
    (_a3 = issues[i]).schema ?? (_a3.schema = inst);
  }
}
function finalizeIssue(iss, ctx, config2) {
  var _a3;
  const traits = iss.inst?._zod?.traits;
  if (traits?.has("$ZodType")) {
    if (traits.has("$ZodCheck"))
      (_a3 = iss).schema ?? (_a3.schema = iss.inst);
    else
      iss.schema = iss.inst;
  }
  const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config2.customError?.(iss)) ?? unwrapMessage(config2.localeError?.(iss)) ?? "Invalid input";
  const full = {};
  for (const k of Object.keys(iss)) {
    if (k === "inst" || k === "schema" || k === "continue" || k === "input" || k === "__proto__")
      continue;
    full[k] = iss[k];
  }
  full.path ?? (full.path = []);
  full.message = message;
  if (ctx?.reportInput) {
    full.input = iss.input;
  }
  return full;
}
function getSizableOrigin(input) {
  if (input instanceof Set)
    return "set";
  if (input instanceof Map)
    return "map";
  if (input instanceof File)
    return "file";
  return "unknown";
}
var highSurrogate = /[\uD800-\uDBFF]/;
function codePointLength(str) {
  const units = str.length;
  if (!highSurrogate.test(str))
    return units;
  let count = units;
  for (let i = 0; i < units - 1; i++) {
    if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {
      count--;
      i++;
    }
  }
  return count;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function parsedType(data) {
  const t = typeof data;
  switch (t) {
    case "number": {
      return Number.isNaN(data) ? "nan" : "number";
    }
    case "object": {
      if (data === null) {
        return "null";
      }
      if (Array.isArray(data)) {
        return "array";
      }
      const obj = data;
      if (obj && Object.getPrototypeOf(obj) !== Object.prototype && "constructor" in obj && obj.constructor) {
        return obj.constructor.name;
      }
    }
  }
  return t;
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}
function cleanEnum(obj) {
  return Object.entries(obj).filter(([k, _]) => {
    return Number.isNaN(Number.parseInt(k, 10));
  }).map((el) => el[1]);
}
function base64ToUint8Array(base642) {
  const binaryString = atob(base642);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}
function uint8ArrayToBase64(bytes) {
  let binaryString = "";
  for (let i = 0; i < bytes.length; i++) {
    binaryString += String.fromCharCode(bytes[i]);
  }
  return btoa(binaryString);
}
function base64urlToUint8Array(base64url2) {
  const base642 = base64url2.replace(/-/g, "+").replace(/_/g, "/");
  const padding = "=".repeat((4 - base642.length % 4) % 4);
  return base64ToUint8Array(base642 + padding);
}
function uint8ArrayToBase64url(bytes) {
  return uint8ArrayToBase64(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function hexToUint8Array(hex) {
  const cleanHex = hex.replace(/^0x/, "");
  if (cleanHex.length % 2 !== 0) {
    throw new Error("Invalid hex string length");
  }
  const bytes = new Uint8Array(cleanHex.length / 2);
  for (let i = 0; i < cleanHex.length; i += 2) {
    bytes[i / 2] = Number.parseInt(cleanHex.slice(i, i + 2), 16);
  }
  return bytes;
}
function uint8ArrayToHex(bytes) {
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var Class = class {
  constructor(..._args) {
  }
};
function members(proto, table) {
  for (const key in table) {
    const desc = Object.getOwnPropertyDescriptor(table, key);
    if (desc.get)
      Object.defineProperty(proto, key, { ...desc, enumerable: false });
    else
      defineBound(proto, key, desc.value);
  }
}
function own(inst, key, value, enumerable = true) {
  Object.defineProperty(inst, key, { configurable: true, writable: true, enumerable, value });
  return value;
}
function hide(inst, key, value) {
  return own(inst, key, value, false);
}
// @__NO_SIDE_EFFECTS__
function derived(computes, table) {
  for (const key in computes) {
    const compute = computes[key];
    Object.defineProperty(table, key, {
      configurable: true,
      enumerable: true,
      get() {
        return own(this, key, compute(this));
      },
      set(value) {
        own(this, key, value);
      }
    });
  }
  return table;
}
function defineBound(proto, key, fn) {
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      return this == null ? fn : own(this, key, fn.bind(this));
    },
    set(value) {
      own(this, key, value);
    }
  });
}
function claim(inst, sentinel) {
  const proto = Object.getPrototypeOf(inst);
  return sentinel in proto ? void 0 : proto;
}
var installing;
var broke = false;
var breaker = {
  configurable: true,
  get() {
    broke = true;
    return void 0;
  }
};
function defineLazyInternal(inst, key, compute) {
  const proto = Object.getPrototypeOf(inst._zod);
  if (key in proto && installing !== inst._zod) {
    installing = void 0;
    return;
  }
  installing = inst._zod;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      Object.defineProperty(this, key, breaker);
      const outer = broke;
      broke = false;
      try {
        const value = compute(this);
        if (broke)
          delete this[key];
        else
          Object.defineProperty(this, key, { configurable: true, writable: true, value });
        broke = broke || outer;
        return value;
      } catch (err) {
        delete this[key];
        broke = broke || outer;
        throw err;
      }
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, value });
    }
  });
}
function installLazyProp(inst, key, make, enumerable) {
  const proto = claim(inst, key);
  if (!proto)
    return;
  Object.defineProperty(proto, key, {
    configurable: true,
    get() {
      const desc = { configurable: true, writable: true, enumerable, value: void 0 };
      Object.defineProperty(this, key, desc);
      desc.value = make(this);
      Object.defineProperty(this, key, desc);
      return desc.value;
    },
    set(value) {
      Object.defineProperty(this, key, { configurable: true, writable: true, enumerable, value });
    }
  });
}
var CONSTANT_CATCH = "~constantCatch";
function constantCatch(value) {
  const fn = () => value;
  fn[CONSTANT_CATCH] = true;
  return fn;
}

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/core.js
var _a;
var NEVER = /* @__PURE__ */ Object.freeze({
  status: "aborted"
});
var _zodDesc = { value: void 0, enumerable: false };
var _E = "captureStackTrace" in Error ? Error : null;
function newError(Definition) {
  const E = _E;
  if (E) {
    const saved = E.stackTraceLimit;
    if (typeof saved === "number") {
      try {
        E.stackTraceLimit = 0;
      } catch {
        _E = null;
        return new Definition();
      }
      try {
        return new Definition();
      } finally {
        E.stackTraceLimit = saved;
      }
    }
  }
  return new Definition();
}
// @__NO_SIDE_EFFECTS__
function $constructor(name, initializer3, proto, params) {
  const zodProto = {};
  function Internals(def) {
    this.def = def;
    this.constr = _;
    this.traits = /* @__PURE__ */ new Set();
  }
  Internals.prototype = zodProto;
  const protoMembers = proto;
  const initialized = protoMembers && /* @__PURE__ */ new WeakSet();
  function init(inst, def) {
    if (!inst._zod) {
      _zodDesc.value = new Internals(def);
      try {
        Object.defineProperty(inst, "_zod", _zodDesc);
      } finally {
        _zodDesc.value = void 0;
      }
    } else if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer3(inst, def);
    if (initialized) {
      const own2 = Object.getPrototypeOf(inst);
      const ctorProto = inst._zod.constr.prototype;
      let up = own2;
      while (up && up !== ctorProto)
        up = Object.getPrototypeOf(up);
      const target = up ?? own2;
      if (!initialized.has(target)) {
        initialized.add(target);
        members(target, protoMembers);
      }
    }
    const proto2 = _.prototype;
    for (const k in proto2) {
      if (!Object.prototype.hasOwnProperty.call(proto2, k))
        continue;
      if (!(k in inst)) {
        inst[k] = proto2[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;
  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    const inst = params?.Parent ? newError(Definition) : this;
    init(inst, def);
    const deferred = inst._zod.deferred;
    if (deferred) {
      for (const fn of deferred) {
        fn();
      }
      inst._zod.deferred = void 0;
    }
    const pp = globalThis.__zod_globalConfig?.postProcessor;
    if (pp)
      pp(inst);
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $ZodAsyncError = class extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
};
var $ZodEncodeError = class extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
};
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/errors.js
function _getMessage() {
  const internals = this._zod;
  internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));
  return internals.message;
}
function _setMessage(value) {
  this._zod.message = value;
}
var _messageDesc = {
  get: _getMessage,
  set: _setMessage,
  enumerable: true,
  configurable: true
};
var _issuesDesc = { value: void 0, enumerable: false };
var _installedToString = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  _issuesDesc.value = def;
  Object.defineProperty(inst, "issues", _issuesDesc);
  _issuesDesc.value = void 0;
  Object.defineProperty(inst, "message", _messageDesc);
  const proto = Object.getPrototypeOf(inst);
  if (!_installedToString.has(proto)) {
    _installedToString.add(proto);
    Object.defineProperty(proto, "toString", {
      configurable: true,
      enumerable: false,
      get() {
        const value = () => this.message;
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
        return value;
      },
      set(value) {
        Object.defineProperty(this, "toString", { value, configurable: true, writable: true });
      }
    });
  }
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, void 0, {
  Parent: Error
});
function node(obj, key, make) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) {
    if (key === "__proto__") {
      Object.defineProperty(obj, key, { value: make(), writable: true, enumerable: true, configurable: true });
    } else {
      obj[key] = make();
    }
  }
  return obj[key];
}
function flattenError(error3, mapper = (issue2) => issue2.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error3.issues) {
    if (sub.path.length > 0) {
      node(fieldErrors, sub.path[0], () => []).push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error3, mapper = (issue2) => issue2.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error4, path2 = []) => {
    for (const issue2 of error4.issues) {
      if (issue2.code === "invalid_union" && issue2.errors.length) {
        issue2.errors.map((issues) => processError({ issues }, [...path2, ...issue2.path]));
      } else if (issue2.code === "invalid_key") {
        processError({ issues: issue2.issues }, [...path2, ...issue2.path]);
      } else if (issue2.code === "invalid_element") {
        processError({ issues: issue2.issues }, [...path2, ...issue2.path]);
      } else {
        const fullpath = [...path2, ...issue2.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue2));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (el === "_errors") {
              if (terminal)
                curr._errors.push(mapper(issue2));
              i++;
              continue;
            }
            if (!Object.prototype.hasOwnProperty.call(curr, el)) {
              Object.defineProperty(curr, el, {
                value: { _errors: [] },
                enumerable: true,
                writable: true,
                configurable: true
              });
            }
            const node2 = curr[el];
            if (terminal) {
              node2._errors.push(mapper(issue2));
            }
            curr = node2;
            i++;
          }
        }
      }
    }
  };
  processError(error3);
  return fieldErrors;
}

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/parse.js
function finalizeParams(callee, params) {
  return { callee: params?.callee ?? callee, Err: params?.Err };
}
var _parse = (_Err) => {
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
    const result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise) {
      throw new $ZodAsyncError();
    }
    if (result.issues.length) {
      const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, _params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _parseAsync = (_Err) => {
  const fn = async (schema, value, _ctx, params) => {
    const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
    let result = schema._zod.run({ value, issues: [] }, ctx);
    if (result instanceof Promise)
      result = await result;
    if (result.issues.length) {
      const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
      captureStackTrace(e, params?.callee ?? fn);
      throw e;
    }
    return result.value;
  };
  return fn;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
function failure(Err, issues, ctx) {
  let error3;
  return {
    success: false,
    get error() {
      if (!error3) {
        error3 = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));
        issues = void 0;
        ctx = void 0;
      }
      return error3;
    },
    set error(e) {
      error3 = e;
      issues = void 0;
      ctx = void 0;
    }
  };
}
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? failure(_Err, result.issues, ctx) : { success: true, data: result.value };
};
var COMPILE_INVALID = /* @__PURE__ */ Symbol.for("zod.compile.invalid");
var COMPILE_FALLBACK = /* @__PURE__ */ Symbol.for("zod.compile.fallback");
var validate = ((schema, value, _ctx) => {
  const validator = schema._zod.bag.validator;
  if (validator !== void 0) {
    if (validator(value) !== COMPILE_INVALID)
      return true;
    if (validator.definite === true && _ctx === void 0)
      return false;
  }
  return validateFallback(schema, value, _ctx);
});
function validateFallback(schema, value, _ctx) {
  const ctx = _ctx ? { ..._ctx, async: false, abortEarly: true } : { async: false, abortEarly: true };
  const fallbackRun = schema._zod.bag.fallbackRun;
  let result;
  if (fallbackRun) {
    ctx[COMPILE_FALLBACK] = true;
    result = fallbackRun({ value, issues: [] }, ctx);
  } else {
    result = schema._zod.run({ value, issues: [] }, ctx);
  }
  if (result instanceof Promise) {
    throw new $ZodAsyncError();
  }
  return result.issues.length === 0;
}
var validateAsync = async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true, abortEarly: true } : { async: true, abortEarly: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length === 0;
};
var _encode = (_Err) => {
  const parse2 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return parse2(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decode = (_Err) => {
  const parse2 = _parse(_Err);
  const fn = (schema, value, _ctx, _params) => {
    return parse2(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _encodeAsync = (_Err) => {
  const parseAsync2 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
    return await parseAsync2(schema, value, ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _decodeAsync = (_Err) => {
  const parseAsync2 = _parseAsync(_Err);
  const fn = async (schema, value, _ctx, _params) => {
    return await parseAsync2(schema, value, _ctx, finalizeParams(fn, _params));
  };
  return fn;
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
function nanoidOfLength(length) {
  return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);
}
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version2) => {
  if (!version2)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version2}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?:[A-Za-z0-9_'+\-]+\.)*[A-Za-z0-9_'+\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(?=[\\s\\S]*[\\p{Extended_Pictographic}\\p{Regional_Indicator}\\u20E3])[\\p{Extended_Pictographic}\\p{Emoji_Component}]+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
function anchor(source) {
  return new RegExp(`^${source}$`);
}
var date = /* @__PURE__ */ anchor(dateSource);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\d(?:\\.\\d+)?` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const opts = ["Z"];
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const qualified = `${timeSource({ precision: args.precision, seconds: true })}(?:${opts.join("|")})`;
  const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var anyString = /^[\s\S]{0,}$/;
var integer = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var _null = /^null$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a3;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a3 = inst._zod).onattach ?? (_a3.onattach = []);
});
var _whenHasLength = (payload) => {
  const val = payload.value;
  return !nullish(val) && val.length !== void 0;
};
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin: numericOriginMap[typeof payload.value] ?? origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? (
      // `value % 0n` throws, and nothing is a multiple of zero — the number branch already fails this way via NaN
      def.value !== BigInt(0) && payload.value % def.value === BigInt(0)
    ) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units > def.maximum ? codePointLength(input) : units;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a3;
  $ZodCheck.init(inst, def);
  (_a3 = inst._zod.def).when ?? (_a3.when = _whenHasLength);
  inst._zod.check = (payload) => {
    const input = payload.value;
    const units = input.length;
    const length = typeof input === "string" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a3, _b;
  $ZodCheck.init(inst, def);
  if (def.pattern)
    (_a3 = inst._zod).check ?? (_a3.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {
    });
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/doc.js
var Doc = class {
  constructor(args = [], closed = {}) {
    this.content = [];
    this.indent = 0;
    this.args = args;
    this.closed = closed;
  }
  // the compiler catches a child's throw and keeps writing into this doc, so the indent has to unwind with it
  indented(fn) {
    this.indent += 1;
    try {
      fn(this);
    } finally {
      this.indent -= 1;
    }
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split("\n").filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line3 of dedented) {
      this.content.push(line3);
    }
  }
  compile() {
    const F = Function;
    const content = this?.content ?? [``];
    const factory = new F(...Object.keys(this.closed), `return function (${this.args.join(", ")}) {
${content.join("\n")}
};`);
    return factory(...Object.values(this.closed));
  }
};

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/versions.js
var version = {
  major: 4,
  minor: 6,
  patch: 7
};

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a3;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version;
  const defChecks = inst._zod.def.checks;
  const checks = inst._zod.traits.has("$ZodCheck") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks2, ctx) => {
      if (payload.memo)
        return payload;
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks2) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError();
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            attachSchema(payload.issues, currLen, inst);
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          attachSchema(payload.issues, currLen, inst);
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return checkResult.then((checkResult2) => inst._zod.parse(checkResult2, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary2) => {
            return handleCanaryResult(canary2, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError();
        return result.then((result2) => runChecks(result2, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
}, {
  // Wrappers extend this by installing a richer factory over it; reading it eagerly would defeat the laziness.
  get "~standard"() {
    return hide(this, "~standard", standardProps(this));
  },
  set "~standard"(value) {
    own(this, "~standard", value);
  }
});
var toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };
async function validateAsync2(inst, value) {
  const ctx = { async: true };
  return toStandardResult(await inst._zod.run({ value, issues: [] }, ctx), ctx);
}
function standardProps(inst) {
  return {
    validate: (value) => {
      const ctx = { async: false };
      try {
        const r = inst._zod.run({ value, issues: [] }, ctx);
        if (!(r instanceof Promise))
          return toStandardResult(r, ctx);
      } catch (_) {
      }
      return validateAsync2(inst, value);
    },
    vendor: "zod",
    version: 1
  };
}
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = def.pattern ?? anyString;
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_2) {
      }
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === void 0)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var URL_BAD_FORMAT = 1;
var URL_UNPARSEABLE = 2;
function canParseURL(input) {
  try {
    if (typeof URL !== "undefined" && typeof URL.canParse === "function")
      return URL.canParse(input);
    new URL(input);
    return true;
  } catch {
    return false;
  }
}
function validateURL(trimmed, def) {
  if (!("normalize" in def) && !("hostname" in def) && !("protocol" in def)) {
    return canParseURL(trimmed) || URL_UNPARSEABLE;
  }
  return parseURLObject(trimmed, def);
}
function parseURLObject(trimmed, def) {
  if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\/\//i.test(trimmed)) {
    return URL_BAD_FORMAT;
  }
  try {
    if (typeof URL !== "undefined") {
      const URLStatic = URL;
      if (typeof URLStatic.parse === "function")
        return URLStatic.parse(trimmed) ?? URL_UNPARSEABLE;
    }
    return new URL(trimmed);
  } catch {
    return URL_UNPARSEABLE;
  }
}
var asciiTabOrNewline = /[\t\n\r]/g;
function stripTabAndNewline(value) {
  return value.replace(asciiTabOrNewline, "");
}
function urlHostnameOk(url, hostname) {
  hostname.lastIndex = 0;
  return hostname.test(url.hostname);
}
function urlProtocolOk(url, protocol) {
  protocol.lastIndex = 0;
  return protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol);
}
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      const url = validateURL(trimmed, def);
      if (url === URL_BAD_FORMAT) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid URL format",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === URL_UNPARSEABLE) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          input: payload.value,
          inst,
          continue: !def.abort
        });
        return;
      }
      if (url === true) {
        payload.value = stripTabAndNewline(trimmed);
        return;
      }
      if (def.hostname && !urlHostnameOk(url, def.hostname)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: def.hostname.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      if (def.protocol && !urlProtocolOk(url, def.protocol)) {
        payload.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: def.protocol.source,
          input: payload.value,
          inst,
          continue: !def.abort
        });
      }
      payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1))
    throw new Error(`Invalid nanoid length: ${def.length}`);
  def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
});
var ipv6Alphabet = /^[0-9a-fA-F:.]+$/;
function isValidIPv6(value) {
  if (!ipv6Alphabet.test(value))
    return false;
  return canParseURL(`http://[${value}]`);
}
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidIPv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
function isValidCIDRv6(value) {
  const parts = value.split("/");
  if (parts.length !== 2)
    return false;
  const [address, prefix] = parts;
  if (!prefix)
    return false;
  const prefixNum = Number(prefix);
  if (`${prefixNum}` !== prefix)
    return false;
  if (prefixNum < 0 || prefixNum > 128)
    return false;
  return isValidIPv6(address);
}
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (!isValidCIDRv6(payload.value)) {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64Charset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var base64urlCharset = /^[A-Za-z0-9_-]*$/;
function isValidBase64URL(data) {
  if (!base64urlCharset.test(data))
    return false;
  const base642 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base642.padEnd(Math.ceil(base642.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64urlCharset);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? String(input) : void 0 : void 0;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {
      }
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodNull = /* @__PURE__ */ $constructor("$ZodNull", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = _null;
  inst._zod.values = /* @__PURE__ */ new Set([null]);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (input === null)
      return payload;
    payload.issues.push({
      expected: "null",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function capSize(inst, size) {
  const caps = sizeCaps(inst._zod.def.checks);
  if (!caps.length)
    return;
  const cap = Math.min(...caps.map((c) => c[0]));
  const parse2 = inst._zod.parse;
  inst._zod.parse = (payload, ctx) => {
    const n = size(payload.value);
    if (n > cap && !ctx?.skipChecks && ctx?.direction !== "backward") {
      for (const [max, ch] of sizeCaps(inst._zod.def.checks)) {
        if (n > max && ch._zod.def.when(payload)) {
          const start = payload.issues.length;
          ch._zod.check(payload);
          payload.issues[start].continue = false;
          attachSchema(payload.issues, start, inst);
          return payload;
        }
      }
    }
    return parse2(payload, ctx);
  };
}
var arraySize = (input) => Array.isArray(input) ? input.length : -1;
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);
    const proms = [];
    const abortEarly = ctx?.abortEarly;
    for (let i = 0; i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result2) => handleArrayResult(result2, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
        if (abortEarly && result.issues.length !== 0 && aborted(result))
          break;
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
  capSize(inst, arraySize);
});
function handlePropertyResult(result, final, key, input, optin, optout) {
  const isPresent = key in input;
  const isOptionalOut = optout === "optional";
  if (!isPresent && isOptionalOut && optin === "optional") {
    return;
  }
  if (result.issues.length) {
    if (optin !== void 0 && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && optin === void 0) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [key]
      });
    }
    return;
  }
  if (result.value === void 0) {
    if (isPresent || optin === "defaulted" && !isOptionalOut) {
      final.value[key] = void 0;
    }
  } else {
    final.value[key] = result.value;
  }
}
var NO_SYMBOL_KEYS = [];
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  const ownSymbols = Object.getOwnPropertySymbols(def.shape);
  const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;
  const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;
  for (const k of allKeys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${String(k)}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    allKeys,
    symbolKeys,
    // string-only: handleCatchall matches it against `for...in`, which never yields a symbol
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const optin = _catchall.optin;
  const optout = _catchall.optout;
  let seen = 0;
  for (const key in input) {
    if (abortEarly && payload.issues.length !== seen) {
      if (aborted(payload, seen))
        break;
      seen = payload.issues.length;
    }
    if (keySet.has(key))
      continue;
    if (key === "__proto__") {
      if (t === "never")
        unrecognized.push(key);
      continue;
    }
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout)));
    } else {
      handlePropertyResult(r, payload, key, input, optin, optout);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst,
      // Describes the shape of the input, not the validity of the parsed value, so it never aborts. The parse still fails; the schema's own checks just get to run first, and an enclosing intersection can reconcile the key against a sibling operand.
      continue: true
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  const sh = desc?.get ? desc.get.raw : def.shape ?? {};
  if (sh) {
    const get = () => {
      const newSh = { ...sh };
      Object.defineProperty(def, "shape", { value: newSh });
      get.raw = newSh;
      return newSh;
    };
    get.raw = sh;
    Object.defineProperty(def, "shape", { get });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazyInternal(inst, "propValues", (zod) => {
    const shape = zod.def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        if (!Object.prototype.hasOwnProperty.call(propValues, key)) {
          assignProp(propValues, key, /* @__PURE__ */ new Set());
        }
        for (const v of field.values)
          propValues[key].add(v);
        if (field.optin !== void 0)
          propValues[key].add(void 0);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
    const proms = [];
    const shape = value.shape;
    const abortEarly = ctx?.abortEarly;
    let seen = payload.issues.length;
    for (const key of value.allKeys) {
      if (abortEarly && payload.issues.length !== seen) {
        if (aborted(payload, seen))
          break;
        seen = payload.issues.length;
      }
      if (key === "__proto__")
        continue;
      const el = shape[key];
      const optin = el._zod.optin;
      const optout = el._zod.optout;
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r2) => handlePropertyResult(r2, payload, key, input, optin, optout)));
      } else {
        handlePropertyResult(r, payload, key, input, optin, optout);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const memo2 = globalConfig.memoizer;
  const generateFastpass = (shape) => {
    const normalized = _normalized.value;
    const syms = normalized.symbolKeys;
    const doc = new Doc(["payload", "ctx"], { shape, inst, memo: memo2, syms });
    const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    const prefixStr = (id, k) => `
          let ${id}_ab = false;
          for (let i = 0; i < ${id}.issues.length; i++) {
            const iss = ${id}.issues[i];
            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];
            payload.issues.push(iss);
            if (iss.continue !== true) ${id}_ab = true;
          }
          if (${id}_ab && ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }`;
    doc.write(`const input = payload.value;`);
    const ids = /* @__PURE__ */ Object.create(null);
    let counter = 0;
    for (const key of normalized.allKeys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(memo2 ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);
    for (const key of normalized.allKeys) {
      if (key === "__proto__")
        continue;
      const id = ids[key];
      const k = typeof key === "symbol" ? `syms[${syms.indexOf(key)}]` : esc(key);
      const isPresent = `${k} in input`;
      const schema = shape[key];
      const optin = schema?._zod?.optin;
      const isOptionalIn = optin !== void 0;
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(k)};`);
      if (isOptionalIn && isOptionalOut) {
        const assign = optin === "optional" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;
        doc.write(`
        const ${id}_present = ${isPresent};
        if (!${id}.issues.length || ${id}_present) {
          if (${id}.issues.length) {${prefixStr(id, k)}
          }

          if (${assign}) {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${isPresent};
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
          if (ctx && ctx.abortEarly) {
            payload.value = newResult;
            return payload;
          }
        }

        if (${id}_present) {
          newResult[${k}] = ${id}.value;
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {${prefixStr(id, k)}
        }
      `);
        if (optin === "defaulted") {
          doc.write(`newResult[${k}] = ${id}.value;`);
        } else {
          doc.write(`
        if (${id}.value !== undefined || ${isPresent}) {
          newResult[${k}] = ${id}.value;
        }
      `);
        }
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    return doc.compile();
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.options.some((o) => o._zod.optin === "defaulted") ? "defaulted" : zod.def.options.some((o) => o._zod.optin !== void 0) ? "optional" : void 0);
  defineLazyInternal(inst, "optout", (zod) => zod.def.options.some((o) => o._zod.optout === "optional") ? "optional" : void 0);
  defineLazyInternal(inst, "values", (zod) => {
    if (zod.def.options.every((o) => o._zod.values)) {
      return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    if (zod.def.options.every((o) => o._zod.pattern)) {
      const patterns = zod.def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return void 0;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results2) => {
      return handleUnionResults(results2, payload, inst, ctx);
    });
  };
});
function discriminatorMap(def) {
  const map = /* @__PURE__ */ new Map();
  for (const option of def.options) {
    const values = option._zod.propValues?.[def.discriminator];
    if (!values || values.size === 0)
      throw new Error(`Invalid discriminated union option at index "${def.options.indexOf(option)}"`);
    for (const value of values) {
      if (map.has(value)) {
        if (value !== void 0)
          throw new Error(`Duplicate discriminator value "${String(value)}"`);
        map.set(value, null);
      } else {
        map.set(value, option);
      }
    }
  }
  return map;
}
var $ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("$ZodDiscriminatedUnion", (inst, def) => {
  def.inclusive = false;
  $ZodUnion.init(inst, def);
  const _super = inst._zod.parse;
  defineLazyInternal(inst, "propValues", (zod) => {
    const propValues = {};
    let undefinedCount = 0;
    for (const option of zod.def.options) {
      const pv = option._zod.propValues;
      if (!pv || Object.keys(pv).length === 0)
        throw new Error(`Invalid discriminated union option at index "${zod.def.options.indexOf(option)}"`);
      if (pv[zod.def.discriminator]?.has(void 0))
        undefinedCount++;
      for (const [k, v] of Object.entries(pv)) {
        if (!Object.prototype.hasOwnProperty.call(propValues, k)) {
          assignProp(propValues, k, /* @__PURE__ */ new Set());
        }
        for (const val of v) {
          propValues[k].add(val);
        }
      }
    }
    if (!zod.def.unionFallback && undefinedCount > 1)
      propValues[zod.def.discriminator]?.delete(void 0);
    return propValues;
  });
  def.options.forEach((option, i) => {
    const propShape = rawShape(option._zod.def);
    if (propShape && !Object.prototype.hasOwnProperty.call(propShape, def.discriminator)) {
      throw new Error(`Invalid discriminated union option at index "${i}"`);
    }
  });
  const disc = cached(() => discriminatorMap(def));
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isObject(input)) {
      payload.issues.push({
        code: "invalid_type",
        expected: "object",
        input,
        inst
      });
      return payload;
    }
    const value = input?.[def.discriminator];
    const opt = disc.value.get(value);
    if (opt && (value !== void 0 || ctx.direction !== "backward")) {
      return opt._zod.run(payload, ctx);
    }
    if (def.unionFallback || ctx.direction === "backward") {
      return _super(payload, ctx);
    }
    payload.issues.push({
      code: "invalid_union",
      errors: [],
      note: "No matching discriminator",
      discriminator: def.discriminator,
      options: Array.from(disc.value.keys()).filter((value2) => disc.value.get(value2) !== null),
      input,
      path: [def.discriminator],
      inst
    });
    return payload;
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left2, right2]) => {
        return handleIntersectionResults(payload, left2, right2);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    if (Object.prototype.hasOwnProperty.call(newObj, "__proto__"))
      delete newObj.__proto__;
    for (const key of sharedKeys) {
      if (key === "__proto__")
        continue;
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0; index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = /* @__PURE__ */ new Map();
  let unrecIssue;
  const keyIssues = /* @__PURE__ */ new Map();
  const collect = (iss, side) => {
    let keys;
    if (iss.code === "unrecognized_keys" && !iss.path?.length) {
      unrecIssue ?? (unrecIssue = iss);
      keys = iss.keys;
    } else if (iss.code === "invalid_key" && iss.origin === "record" && iss.path?.length === 1) {
      const k = String(iss.path[0]);
      if (!keyIssues.has(k))
        keyIssues.set(k, iss);
      keys = [k];
    } else {
      return false;
    }
    for (const k of keys) {
      if (!unrecKeys.has(k))
        unrecKeys.set(k, {});
      unrecKeys.get(k)[side] = true;
    }
    return true;
  };
  for (const iss of left.issues) {
    if (!collect(iss, "l"))
      result.issues.push(iss);
  }
  for (const iss of right.issues) {
    if (!collect(iss, "r"))
      result.issues.push(iss);
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length) {
    const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];
    if (aggregated.length)
      result.issues.push({ ...unrecIssue, keys: aggregated });
    for (const k of bothKeys) {
      if (!aggregated.includes(k) && keyIssues.has(k))
        result.issues.push(keyIssues.get(k));
    }
  }
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    if (aborted(result))
      return result;
    throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodTuple = /* @__PURE__ */ $constructor("$ZodTuple", (inst, def) => {
  $ZodType.init(inst, def);
  const items = def.items;
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        input,
        inst,
        expected: "tuple",
        code: "invalid_type"
      });
      return payload;
    }
    payload.value = memo2 ? memo2.alloc(inst, payload, [], ctx) : [];
    const proms = [];
    const optinStart = getTupleOptStart(items, "optin");
    const optoutStart = getTupleOptStart(items, "optout");
    if (!def.rest) {
      if (input.length < optinStart) {
        payload.issues.push({
          code: "too_small",
          minimum: optinStart,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
        return payload;
      }
      if (input.length > items.length) {
        payload.issues.push({
          code: "too_big",
          maximum: items.length,
          inclusive: true,
          input,
          inst,
          origin: "array"
        });
      }
    }
    const itemResults = new Array(items.length);
    const abortEarly = def.rest ? ctx?.abortEarly : void 0;
    let itemAborted = false;
    for (let i = 0; i < items.length; i++) {
      const r = items[i]._zod.run({ value: input[i], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((rr) => {
          itemResults[i] = rr;
        }));
      } else {
        itemResults[i] = r;
        if (abortEarly && !itemAborted && r.issues.length)
          itemAborted = aborted(r);
      }
    }
    if (def.rest && !itemAborted) {
      let i = items.length - 1;
      const rest = input.slice(items.length);
      let seen = payload.issues.length;
      for (const el of rest) {
        if (abortEarly && payload.issues.length !== seen) {
          if (aborted(payload, seen))
            break;
          seen = payload.issues.length;
        }
        i++;
        const result = def.rest._zod.run({ value: el, issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((r) => handleTupleResult(r, payload, i)));
        } else {
          handleTupleResult(result, payload, i);
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => handleTupleResults(itemResults, payload, items, input, optoutStart));
    }
    return handleTupleResults(itemResults, payload, items, input, optoutStart);
  };
});
function getTupleOptStart(items, key) {
  for (let i = items.length - 1; i >= 0; i--) {
    const omittable = key === "optin" ? items[i]._zod.optin !== void 0 : items[i]._zod.optout === "optional";
    if (!omittable)
      return i + 1;
  }
  return 0;
}
function handleTupleResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
function handleTupleResults(itemResults, final, items, input, optoutStart) {
  for (let i = 0; i < items.length; i++) {
    const r = itemResults[i];
    const isPresent = i < input.length;
    if (!isPresent && i >= optoutStart && items[i]._zod.optin === "optional") {
      final.value.length = i;
      break;
    }
    if (r.issues.length) {
      if (!isPresent && i >= optoutStart) {
        final.value.length = i;
        break;
      }
      final.issues.push(...prefixIssues(i, r.issues));
    }
    final.value[i] = r.value;
  }
  for (let i = final.value.length - 1; i >= input.length; i--) {
    if (items[i]._zod.optout === "optional" && final.value[i] === void 0) {
      final.value.length = i;
    } else {
      break;
    }
  }
  return final;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  const memo2 = globalConfig.memoizer;
  memo2?.attach(inst);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values && !def.partial) {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      const recordKeys = /* @__PURE__ */ new Set();
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          if (key === "__proto__")
            continue;
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          if (outKey === "__proto__")
            continue;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result2) => {
              if (result2.issues.length) {
                payload.issues.push(...prefixIssues(key, result2.issues));
              }
              payload.value[outKey] = result2.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          if (def.mode === "loose") {
            if (key === "__proto__")
              continue;
            payload.value[key] = input[key];
          } else {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          }
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    } else {
      payload.value = memo2 ? memo2.alloc(inst, payload, {}, ctx) : {};
      let unrecognized;
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else if (values) {
            unrecognized = unrecognized ?? [];
            unrecognized.push(key);
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const outKey = keyResult.value;
        if (outKey === "__proto__")
          continue;
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result2) => {
            if (result2.issues.length) {
              payload.issues.push(...prefixIssues(key, result2.issues));
            }
            payload.value[outKey] = result2.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[outKey] = result.value;
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized,
          continue: true
        });
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  defineLazyInternal(inst, "pattern", (zod) => {
    const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));
    return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodLiteral = /* @__PURE__ */ $constructor("$ZodLiteral", (inst, def) => {
  $ZodType.init(inst, def);
  const values = new Set(def.values);
  inst._zod.values = values;
  defineLazyInternal(inst, "pattern", (zod) => {
    const vals = zod.def.values;
    return new RegExp(vals.length ? `^(${vals.map((o) => typeof o === "string" ? escapeRegex(o) : o ? escapeRegex(o.toString()) : String(o)).join("|")})$` : "^[^\\s\\S]$");
  });
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (values.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values: def.values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  globalConfig.memoizer?.guard(inst);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError();
    }
    payload.value = _out;
    return payload;
  };
});
function handleOptionalResult(payload, result) {
  payload.value = result.issues.length ? void 0 : result.value;
  return payload;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  inst._zod.optout = "optional";
  defineLazyInternal(inst, "values", (zod) => {
    const values = zod.def.innerType._zod.values;
    return values ? /* @__PURE__ */ new Set([...values, void 0]) : void 0;
  });
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === void 0) {
      if (def.innerType._zod.optin !== "defaulted")
        return payload;
      const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
      if (result instanceof Promise)
        return result.then((result2) => handleOptionalResult(payload, result2));
      return handleOptionalResult(payload, result);
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "pattern", (zod) => zod.def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "pattern", (zod) => {
    const pattern = zod.def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;
  });
  defineLazyInternal(inst, "values", (zod) => {
    return zod.def.innerType._zod.values ? /* @__PURE__ */ new Set([...zod.def.innerType._zod.values, null]) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleDefaultResult(result2, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === void 0) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "defaulted";
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === void 0) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => {
    const v = zod.def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleNonOptionalResult(result2, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === void 0) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
function handleCatchResult(payload, result, def, ctx) {
  if (!result.issues.length) {
    payload.value = result.value;
    if (result.memo)
      payload.memo = true;
    return payload;
  }
  payload.value = def.catchValue({
    ...result,
    value: payload.value,
    error: {
      issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
    },
    input: payload.value
  });
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType._zod.optin === "defaulted" ? "defaulted" : "optional");
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType._zod.optout);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run({ value: payload.value, issues: [] }, ctx);
    if (result instanceof Promise) {
      return result.then((result2) => handleCatchResult(payload, result2, def, ctx));
    }
    return handleCatchResult(payload, result, def, ctx);
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "values", (zod) => zod.def.in._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.in._zod.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.out._zod.optout);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right2) => handlePipeResult(right2, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left2) => handlePipeResult(left2, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.some((iss) => iss.code !== "unrecognized_keys")) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazyInternal(inst, "propValues", (zod) => zod.def.innerType._zod.propValues);
  defineLazyInternal(inst, "values", (zod) => zod.def.innerType._zod.values);
  defineLazyInternal(inst, "optin", (zod) => zod.def.innerType?._zod?.optin);
  defineLazyInternal(inst, "optout", (zod) => zod.def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  if (!payload.memo)
    payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r2) => handleRefineResult(r2, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      // incorporates params.error into issue reporting
      path: [...inst._zod.def.path ?? []],
      // incorporates params.error into issue reporting
      continue: !inst._zod.def.abort
      // params: inst._zod.def.params,
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/memoizer.js
var $ZodCyclicError = class extends Error {
  constructor() {
    super(`Cannot parse a reference cycle that closes through a transform`);
    this.name = "ZodCyclicError";
  }
};
var STATE = "~memo";
var NO_ISSUES = [];
function isRef(value) {
  return value !== null && typeof value === "object";
}
function cloneIssues(issues) {
  return issues.map((iss) => iss.path ? { ...iss, path: iss.path.slice() } : { ...iss });
}
var recursive = /* @__PURE__ */ new WeakMap();
var NONE = 0;
var ASSUMED = 1;
var PROVEN = 2;
function isRecursive(inst, stack, resolve) {
  const cached2 = recursive.get(inst);
  if (cached2 !== void 0)
    return cached2 ? PROVEN : NONE;
  if (stack.has(inst))
    return PROVEN;
  stack.add(inst);
  let result = NONE;
  const check = (child) => {
    if (result !== PROVEN && child?._zod) {
      const answer = isRecursive(child, stack, resolve);
      if (answer > result)
        result = answer;
    }
  };
  const shape = (sh, spread) => {
    let answer = NONE;
    for (const key of Reflect.ownKeys(sh)) {
      const desc = Object.getOwnPropertyDescriptor(sh, key);
      if (spread && !desc.enumerable)
        continue;
      const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;
      if (child > answer)
        answer = child;
    }
    return answer;
  };
  const merge2 = (answer) => {
    if (answer > result)
      result = answer;
  };
  const def = inst._zod.def;
  const kind = def.type;
  switch (kind) {
    case "object": {
      const raw = rawShape(def);
      merge2(raw ? shape(raw, true) : ASSUMED);
      check(def.catchall);
      break;
    }
    case "array":
      check(def.element);
      break;
    case "tuple":
      for (const el of def.items)
        check(el);
      check(def.rest);
      break;
    case "record":
    case "map":
      check(def.keyType);
      check(def.valueType);
      break;
    case "set":
      check(def.valueType);
      break;
    case "union":
      for (const el of def.options)
        check(el);
      break;
    case "intersection":
      check(def.left);
      check(def.right);
      break;
    case "optional":
    case "nullable":
    case "default":
    case "prefault":
    case "catch":
    case "readonly":
    case "nonoptional":
    case "promise":
    case "success":
      check(def.innerType);
      break;
    case "pipe":
      check(def.in);
      check(def.out);
      break;
    case "function":
      check(def.input);
      check(def.output);
      break;
    // `$ZodLazy` caches its inner on the def, so a resolved edge is followed exactly
    case "lazy": {
      const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);
      merge2(inner ? isRecursive(inner, stack, false) : ASSUMED);
      break;
    }
    // a leaf by choice: `parts` are regex fragments, not data positions
    case "template_literal":
    // leaves
    case "string":
    case "number":
    case "int":
    case "boolean":
    case "bigint":
    case "symbol":
    case "undefined":
    case "null":
    case "void":
    case "never":
    case "any":
    case "unknown":
    case "date":
    case "nan":
    case "enum":
    case "literal":
    case "file":
    case "transform":
    case "custom":
      break;
    default: {
      kind;
      for (const key in def) {
        const desc = Object.getOwnPropertyDescriptor(def, key);
        if (!desc || desc.get)
          continue;
        const value = desc.value;
        if (!value || typeof value !== "object")
          continue;
        if (value._zod)
          check(value);
        else if (Array.isArray(value))
          for (const el of value)
            check(el);
      }
    }
  }
  stack.delete(inst);
  return settle(inst, result);
}
function settle(inst, answer) {
  if (answer !== ASSUMED)
    recursive.set(inst, answer === PROVEN);
  return answer;
}
function bucketFor(state, inst) {
  let bucket = state.buckets.get(inst);
  if (!bucket) {
    bucket = /* @__PURE__ */ new WeakMap();
    state.buckets.set(inst, bucket);
  }
  return bucket;
}
var handoff;
var open = [];
var memo = {
  alloc(_inst, payload, empty) {
    const bucket = handoff;
    if (!bucket)
      return empty;
    handoff = void 0;
    const entry = { value: empty, issues: null };
    bucket.set(payload.value, entry);
    open.push(entry);
    return empty;
  },
  guard(inst) {
    var _a3;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (ctx.direction !== "backward" && isBackEdge(ctx, payload.value))
          throw new $ZodCyclicError();
        return base(payload, ctx);
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  },
  attach(inst) {
    var _a3;
    let isRecursiveInst;
    let rechecked = false;
    let lastCtx;
    let lastBucket;
    (_a3 = inst._zod).deferred ?? (_a3.deferred = []);
    inst._zod.deferred.push(() => {
      const base = inst._zod.parse;
      const wrapped = (payload, ctx) => {
        if (isRecursiveInst === void 0) {
          const walked = isRecursive(inst, /* @__PURE__ */ new Set(), false);
          if (walked === NONE) {
            inst._zod.parse = base;
            if (inst._zod.run === wrapped)
              inst._zod.run = base;
            return base(payload, ctx);
          }
          if (walked === PROVEN || rechecked)
            isRecursiveInst = true;
          else
            rechecked = true;
        }
        const input = payload.value;
        if (!isRef(input))
          return base(payload, ctx);
        let state = ctx[STATE];
        if (!state) {
          state = { buckets: /* @__PURE__ */ new WeakMap(), backEdges: void 0 };
          ctx[STATE] = state;
        }
        let bucket;
        if (lastCtx === ctx) {
          bucket = lastBucket;
        } else {
          bucket = bucketFor(state, inst);
          lastCtx = ctx;
          lastBucket = bucket;
        }
        const hit = bucket.get(input);
        if (hit) {
          payload.value = hit.value;
          if (hit.issues) {
            if (hit.issues.length)
              payload.issues.push(...cloneIssues(hit.issues));
          } else {
            payload.memo = true;
            state.backEdges ?? (state.backEdges = /* @__PURE__ */ new WeakSet());
            state.backEdges.add(hit.value);
          }
          return payload;
        }
        handoff = bucket;
        const depth = open.length;
        const result = base(payload, ctx);
        handoff = void 0;
        const entry = open.length > depth ? open.pop() : void 0;
        if (result instanceof Promise) {
          return result.then((r) => {
            if (entry)
              entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;
            return r;
          });
        }
        if (entry)
          entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;
        return result;
      };
      inst._zod.parse = wrapped;
      if (inst._zod.run === base)
        inst._zod.run = wrapped;
    });
  }
};
function memoizer() {
  return memo;
}
function isBackEdge(ctx, value) {
  const backEdges = ctx[STATE]?.backEdges;
  return backEdges !== void 0 && isRef(value) && backEdges.has(value);
}

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/locales/en.js
var error = () => {
  const Sizable = {
    string: { unit: "characters", verb: "to have" },
    file: { unit: "bytes", verb: "to have" },
    array: { unit: "items", verb: "to have" },
    set: { unit: "items", verb: "to have" },
    map: { unit: "entries", verb: "to have" }
  };
  function getSizing(origin) {
    return Sizable[origin] ?? null;
  }
  const FormatDictionary = {
    regex: "input",
    email: "email address",
    url: "URL",
    emoji: "emoji",
    uuid: "UUID",
    uuidv4: "UUIDv4",
    uuidv6: "UUIDv6",
    nanoid: "nanoid",
    guid: "GUID",
    cuid: "cuid",
    cuid2: "cuid2",
    ulid: "ULID",
    xid: "XID",
    ksuid: "KSUID",
    datetime: "ISO datetime",
    date: "ISO date",
    time: "ISO time",
    duration: "ISO duration",
    ipv4: "IPv4 address",
    ipv6: "IPv6 address",
    mac: "MAC address",
    cidrv4: "IPv4 range",
    cidrv6: "IPv6 range",
    base64: "base64-encoded string",
    base64url: "base64url-encoded string",
    json_string: "JSON string",
    e164: "E.164 number",
    currency_code: "currency code",
    credit_card: "credit card number",
    iban: "IBAN",
    jwt: "JWT",
    template_literal: "input"
  };
  const TypeDictionary = {
    // Compatibility: "nan" -> "NaN" for display
    nan: "NaN"
    // All other type names omitted - they fall back to raw values via ?? operator
  };
  function getTypeName(type, input) {
    if (type === "number" && typeof input === "number" && !Number.isFinite(input)) {
      return String(input);
    }
    return TypeDictionary[type] ?? type;
  }
  return (issue2) => {
    switch (issue2.code) {
      case "invalid_type": {
        const expected = getTypeName(issue2.expected);
        const receivedType = parsedType(issue2.input);
        const received = getTypeName(receivedType, issue2.input);
        return `Invalid input: expected ${expected}, received ${received}`;
      }
      case "invalid_value":
        if (issue2.values.length === 1)
          return `Invalid input: expected ${stringifyPrimitive(issue2.values[0])}`;
        return `Invalid option: expected one of ${joinValues(issue2.values, "|")}`;
      case "too_big": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? "<=" : "<";
        const sizing = getSizing(issue2.origin);
        if (sizing)
          return `Too big: expected ${issue2.origin ?? "value"} to have ${adj}${issue2.maximum.toString()} ${sizing.unit ?? "elements"}`;
        return `Too big: expected ${issue2.origin ?? "value"} to be ${adj}${issue2.maximum.toString()}`;
      }
      case "too_small": {
        const adj = issue2.exact ? "exactly " : issue2.inclusive ? ">=" : ">";
        const sizing = getSizing(issue2.origin);
        if (sizing) {
          return `Too small: expected ${issue2.origin} to have ${adj}${issue2.minimum.toString()} ${sizing.unit}`;
        }
        return `Too small: expected ${issue2.origin} to be ${adj}${issue2.minimum.toString()}`;
      }
      case "invalid_format": {
        const _issue = issue2;
        if (_issue.format === "starts_with") {
          return `Invalid string: must start with "${_issue.prefix}"`;
        }
        if (_issue.format === "ends_with")
          return `Invalid string: must end with "${_issue.suffix}"`;
        if (_issue.format === "includes")
          return `Invalid string: must include "${_issue.includes}"`;
        if (_issue.format === "regex")
          return `Invalid string: must match pattern ${_issue.pattern}`;
        return `Invalid ${FormatDictionary[_issue.format] ?? issue2.format}`;
      }
      case "not_multiple_of":
        return `Invalid number: must be a multiple of ${issue2.divisor}`;
      case "unrecognized_keys":
        return `Unrecognized key${issue2.keys.length > 1 ? "s" : ""}: ${joinValues(issue2.keys, ", ")}`;
      case "invalid_key":
        return `Invalid key in ${issue2.origin}`;
      case "invalid_union":
        if (issue2.options && Array.isArray(issue2.options) && issue2.options.length > 0) {
          const opts = issue2.options.map((o) => `'${o}'`).join(" | ");
          return `Invalid discriminator value. Expected ${opts}`;
        }
        if (issue2.inclusive === false) {
          return "Invalid input: more than one option matched";
        }
        return "Invalid input";
      case "invalid_element":
        return `Invalid value in ${issue2.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function en_default() {
  return {
    localeError: error()
  };
}

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/registries.js
var _a2;
var $ZodRegistry = class {
  constructor() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
  }
  add(schema, ..._meta) {
    const meta2 = _meta[0];
    this._map.set(schema, meta2);
    if (meta2 && typeof meta2 === "object" && "id" in meta2) {
      this._idmap.set(meta2.id, schema);
    }
    return this;
  }
  clear() {
    this._map = /* @__PURE__ */ new WeakMap();
    this._idmap = /* @__PURE__ */ new Map();
    return this;
  }
  remove(schema) {
    const meta2 = this._map.get(schema);
    if (meta2 && typeof meta2 === "object" && "id" in meta2) {
      this._idmap.delete(meta2.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : void 0;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
};
function registry() {
  return new $ZodRegistry();
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/api.js
function snapshotChecks(def) {
  if (def.checks)
    def.checks = [...def.checks];
  return def;
}
// @__NO_SIDE_EFFECTS__
function _string(Class2, params) {
  return new Class2(snapshotChecks({ type: "string", ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _email(Class2, params) {
  return new Class2({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _guid(Class2, params) {
  return new Class2({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uuidv7(Class2, params) {
  return new Class2({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _url(Class2, params) {
  return new Class2({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _emoji2(Class2, params) {
  return new Class2({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _nanoid(Class2, params) {
  return new Class2({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cuid2(Class2, params) {
  return new Class2({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ulid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _xid(Class2, params) {
  return new Class2({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ksuid(Class2, params) {
  return new Class2({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _ipv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv4(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _cidrv6(Class2, params) {
  return new Class2({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _base64url(Class2, params) {
  return new Class2({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _e164(Class2, params) {
  return new Class2({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _jwt(Class2, params) {
  return new Class2({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDateTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDate(Class2, params) {
  return new Class2({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoTime(Class2, params) {
  return new Class2({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _isoDuration(Class2, params) {
  return new Class2({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _number(Class2, params) {
  return new Class2(snapshotChecks({ type: "number", checks: [], ...normalizeParams(params) }));
}
// @__NO_SIDE_EFFECTS__
function _int(Class2, params) {
  return new Class2({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _boolean(Class2, params) {
  return new Class2({
    type: "boolean",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _null2(Class2, params) {
  return new Class2({
    type: "null",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _unknown(Class2) {
  return new Class2({
    type: "unknown"
  });
}
// @__NO_SIDE_EFFECTS__
function _never(Class2, params) {
  return new Class2({
    type: "never",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
// @__NO_SIDE_EFFECTS__
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
// @__NO_SIDE_EFFECTS__
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
// @__NO_SIDE_EFFECTS__
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
// @__NO_SIDE_EFFECTS__
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
// @__NO_SIDE_EFFECTS__
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
// @__NO_SIDE_EFFECTS__
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
// @__NO_SIDE_EFFECTS__
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
// @__NO_SIDE_EFFECTS__
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
// @__NO_SIDE_EFFECTS__
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
// @__NO_SIDE_EFFECTS__
function _normalize(form) {
  return /* @__PURE__ */ _overwrite((input) => input.normalize(form));
}
// @__NO_SIDE_EFFECTS__
function _trim() {
  return /* @__PURE__ */ _overwrite((input) => input.trim());
}
// @__NO_SIDE_EFFECTS__
function _toLowerCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toLowerCase());
}
// @__NO_SIDE_EFFECTS__
function _toUpperCase() {
  return /* @__PURE__ */ _overwrite((input) => input.toUpperCase());
}
// @__NO_SIDE_EFFECTS__
function _slugify() {
  return /* @__PURE__ */ _overwrite((input) => slugify(input));
}
// @__NO_SIDE_EFFECTS__
function _array(Class2, element, params) {
  return new Class2({
    type: "array",
    element,
    // get element() {
    //   return element;
    // },
    ...normalizeParams(params)
  });
}
// @__NO_SIDE_EFFECTS__
function _custom(Class2, fn, _params) {
  const norm = normalizeParams(_params);
  norm.abort ?? (norm.abort = true);
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...norm
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _refine(Class2, fn, _params) {
  const schema = new Class2({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
// @__NO_SIDE_EFFECTS__
function _superRefine(fn, params) {
  const ch = /* @__PURE__ */ _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
// @__NO_SIDE_EFFECTS__
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/to-json-schema.js
function assignProps(target, ...sources) {
  for (const source of sources) {
    for (const key of Reflect.ownKeys(source)) {
      if (Object.prototype.propertyIsEnumerable.call(source, key)) {
        assignProp(target, key, source[key]);
      }
    }
  }
  return target;
}
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {
    }),
    io: params?.io ?? "output",
    counter: 0,
    seen: /* @__PURE__ */ new Map(),
    sharedDefsExtractedFor: void 0,
    sharedEmitDoneFor: void 0,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    intersections: [],
    deferred: [],
    external: params?.external ?? void 0
  };
}
function handleUnrepresentable(schema, ctx, json, params, message) {
  const result = typeof ctx.unrepresentable === "function" ? ctx.unrepresentable({ zodSchema: schema, path: params.path, message }) : ctx.unrepresentable;
  if (result === "any")
    return false;
  if (result === void 0 || result === "throw")
    throw new Error(message);
  Object.assign(json, result);
  return true;
}
function processSchema(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a3;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: void 0, path: _params.path };
  ctx.seen.set(schema, result);
  ctx.sharedDefsExtractedFor = void 0;
  ctx.sharedEmitDoneFor = void 0;
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      processSchema(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta2 = ctx.metadataRegistry.get(schema);
  if (meta2)
    assignProps(result.schema, meta2);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a3 = result.schema).default ?? (_a3.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function encodeJSONPointerSegment(segment) {
  return segment.replace(/~/g, "~0").replace(/\//g, "~1");
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external)
    return;
  const idToSchema = /* @__PURE__ */ new Map();
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id2) => id2);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${encodeJSONPointerSegment(id)}` };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    if (entry[1] === root && !entry[1].schema.id) {
      return { ref: uriPrefix };
    }
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + encodeJSONPointerSegment(defId) };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema2 = seen.schema;
    for (const key in schema2) {
      delete schema2[key];
    }
    schema2.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error(`Cycle detected: #/${seen.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
      }
    }
  }
  if (ctx.external)
    ctx.sharedDefsExtractedFor = ctx.external;
}
function compactTypeUnion(schema) {
  const options = schema.anyOf;
  if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0)
    return;
  const types = [];
  for (const option of options) {
    if (!option || typeof option !== "object")
      return;
    compactTypeUnion(option);
    const keys = Object.keys(option);
    if (keys.length !== 1 || keys[0] !== "type")
      return;
    const type = option.type;
    for (const member of Array.isArray(type) ? type : [type]) {
      if (typeof member !== "string")
        return;
      if (!types.includes(member))
        types.push(member);
    }
  }
  delete schema.anyOf;
  schema.type = types.length === 1 ? types[0] : types;
}
var FOLDABLE_KEYS = /* @__PURE__ */ new Set(["type", "properties", "required", "additionalProperties"]);
var UNION_KEYS = ["oneOf", "anyOf"];
function undeclaredConstraint(member) {
  const extra = member.additionalProperties;
  if (extra === void 0 || extra === false || typeof extra !== "object" || extra === null)
    return null;
  return Object.keys(extra).length ? extra : null;
}
function foldObjects(members2) {
  const objects = [];
  for (const member of members2) {
    if (typeof member !== "object" || member.type !== "object")
      return null;
    for (const key in member) {
      if (!FOLDABLE_KEYS.has(key))
        return null;
    }
    objects.push(member);
  }
  const properties = {};
  const required2 = /* @__PURE__ */ new Set();
  for (const object2 of objects) {
    for (const key in object2.properties) {
      if (Object.prototype.hasOwnProperty.call(properties, key))
        continue;
      const parts = [];
      for (const other of objects) {
        const part = other.properties?.[key] ?? undeclaredConstraint(other);
        if (part === null || part === void 0)
          continue;
        if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part)))
          parts.push(part);
      }
      const merged = parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts };
      assignProp(properties, key, merged);
    }
    for (const key of object2.required ?? [])
      required2.add(key);
  }
  const folded = { type: "object", properties };
  if (required2.size)
    folded.required = [...required2];
  if (objects.every((object2) => object2.additionalProperties === false)) {
    folded.additionalProperties = false;
  } else {
    const constraints = [];
    for (const object2 of objects) {
      const constraint = undeclaredConstraint(object2);
      if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint)))
        constraints.push(constraint);
    }
    if (constraints.length === 1)
      folded.additionalProperties = constraints[0];
    else if (constraints.length > 1)
      folded.additionalProperties = { allOf: constraints };
  }
  return folded;
}
function foldIntersection(json) {
  const allOf = json.allOf;
  if (!Array.isArray(allOf) || allOf.length < 2)
    return;
  for (const key of FOLDABLE_KEYS)
    if (key in json)
      return;
  const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));
  let folded = null;
  if (!unions.length) {
    folded = foldObjects(allOf);
  } else {
    const union2 = unions[0];
    const keyword = UNION_KEYS.find((k) => Array.isArray(union2[k]));
    if (Object.keys(union2).length !== 1)
      return;
    const rest = allOf.filter((m) => m !== union2);
    const branches = union2[keyword].map((branch) => foldObjects([...rest, branch]));
    if (branches.some((b) => !b))
      return;
    folded = { [keyword]: branches };
  }
  if (!folded)
    return;
  delete json.allOf;
  assignProps(json, folded);
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema2 = seen.def ?? seen.schema;
    const _cached = { ...schema2 };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema2.allOf = schema2.allOf ?? [];
        schema2.allOf.push(refSchema);
      } else {
        assignProps(schema2, refSchema);
      }
      assignProps(schema2, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema2[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema2) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema2[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema2.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema2) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema2[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema2[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema2,
      path: seen.path ?? []
    });
  };
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of [...ctx.seen.entries()].reverse()) {
      flattenRef(entry[0]);
    }
    if (ctx.target !== "openapi-3.0") {
      for (const entry of ctx.seen.entries()) {
        compactTypeUnion(entry[1].def ?? entry[1].schema);
      }
    }
    for (const rewrite of ctx.deferred)
      rewrite();
    if (ctx.intersections.length) {
      const carriers = /* @__PURE__ */ new Map();
      for (const seen of ctx.seen.values()) {
        for (const json of [seen.schema, seen.def]) {
          const allOf = json?.allOf;
          if (!Array.isArray(allOf))
            continue;
          const existing = carriers.get(allOf);
          if (existing)
            existing.push(json);
          else
            carriers.set(allOf, [json]);
        }
      }
      for (const allOf of ctx.intersections) {
        for (const json of carriers.get(allOf) ?? [])
          foldIntersection(json);
      }
    }
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {
  } else {
  }
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  assignProps(result, root.defId ? root.schema : root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== void 0 && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.def && seen.defId) {
        if (seen.def.id === seen.defId)
          delete seen.def.id;
        assignProp(defs, seen.defId, seen.def);
      }
    }
  }
  if (ctx.external)
    ctx.sharedEmitDoneFor = ctx.external;
  if (ctx.external) {
  } else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: /* @__PURE__ */ new Set() };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault" || def.type === "catch") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  processSchema(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/core/json-schema-processors.js
var narrowMin = (agg, key, value) => {
  if (agg[key] === void 0 || value > agg[key])
    agg[key] = value;
};
var narrowMax = (agg, key, value) => {
  if (agg[key] === void 0 || value < agg[key])
    agg[key] = value;
};
var narrowBoth = (agg, value) => {
  narrowMin(agg, "minimum", value);
  narrowMax(agg, "maximum", value);
};
var addDivisor = (agg, value) => {
  agg.multipleOf ?? (agg.multipleOf = []);
  if (!agg.multipleOf.includes(value))
    agg.multipleOf.push(value);
};
var addPattern = (agg, pattern) => {
  agg.patterns ?? (agg.patterns = /* @__PURE__ */ new Set());
  agg.patterns.add(pattern);
};
var intersectMime = (agg, mime) => {
  agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];
};
var setFormat = (agg, format) => {
  agg.format = format;
  if (format.includes("int"))
    agg.isInt = true;
};
var minContributor = (agg, def) => narrowMin(agg, "minimum", def.minimum);
var maxContributor = (agg, def) => narrowMax(agg, "maximum", def.maximum);
var formatContributor = (ranges) => (agg, def) => {
  setFormat(agg, def.format);
  const [minimum, maximum] = ranges[def.format];
  narrowMin(agg, "minimum", minimum);
  narrowMax(agg, "maximum", maximum);
};
var contributors = {
  greater_than: (agg, def) => narrowMin(agg, def.inclusive ? "minimum" : "exclusiveMinimum", def.value),
  less_than: (agg, def) => narrowMax(agg, def.inclusive ? "maximum" : "exclusiveMaximum", def.value),
  multiple_of: (agg, def) => addDivisor(agg, def.value),
  number_format: formatContributor(NUMBER_FORMAT_RANGES),
  bigint_format: formatContributor(BIGINT_FORMAT_RANGES),
  min_length: minContributor,
  max_length: maxContributor,
  length_equals: (agg, def) => narrowBoth(agg, def.length),
  min_size: minContributor,
  max_size: maxContributor,
  size_equals: (agg, def) => narrowBoth(agg, def.size),
  string_format: (agg, def) => {
    setFormat(agg, def.format);
    if (def.pattern)
      addPattern(agg, def.pattern);
    if (def.format === "base64" || def.format === "base64url")
      agg.contentEncoding = def.format;
    if (def.local || def.precision === -1)
      agg.laxFormat = true;
  },
  mime_type: (agg, def) => intersectMime(agg, def.mime)
};
function aggregateChecks(schema) {
  const agg = {};
  const def = schema._zod.def;
  const list = schema._zod.traits.has("$ZodCheck") ? [schema, ...def.checks ?? []] : def.checks ?? [];
  for (const ch of list)
    contributors[ch._zod.def.check]?.(agg, ch._zod.def);
  const bag = schema._zod.bag;
  if (bag.minimum !== void 0)
    narrowMin(agg, "minimum", bag.minimum);
  if (bag.exclusiveMinimum !== void 0)
    narrowMin(agg, "exclusiveMinimum", bag.exclusiveMinimum);
  if (bag.maximum !== void 0)
    narrowMax(agg, "maximum", bag.maximum);
  if (bag.exclusiveMaximum !== void 0)
    narrowMax(agg, "exclusiveMaximum", bag.exclusiveMaximum);
  if (bag.multipleOf !== void 0)
    addDivisor(agg, bag.multipleOf);
  if (bag.format !== void 0) {
    agg.format ?? (agg.format = bag.format);
    if (bag.format.includes("int"))
      agg.isInt = true;
  }
  if (bag.mime)
    intersectMime(agg, bag.mime);
  for (const pattern of bag.patterns ?? [])
    addPattern(agg, pattern);
  return agg;
}
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
  // do not set
};
var exactPatterns = /* @__PURE__ */ new Map([
  [base64Charset, base64],
  [base64urlCharset, base64url]
]);
var exactPattern = (p) => exactPatterns.get(p) ?? p;
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time" || laxFormat) {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const patternList = [...patterns].map(exactPattern);
    if (patternList.length === 1)
      json.pattern = patternList[0].source;
    else if (patternList.length > 1) {
      json.allOf = [
        ...patternList.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);
  json.type = isInt ? "integer" : "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (multipleOf) {
    const divisors = /* @__PURE__ */ new Set();
    for (const divisor of multipleOf) {
      if (Number.isFinite(divisor) && divisor !== 0)
        divisors.add(Math.abs(divisor));
      else
        handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);
    }
    const [first, ...rest] = divisors;
    if (first !== void 0)
      json.multipleOf = first;
    if (rest.length)
      json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];
  }
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var nullProcessor = (_schema, ctx, json, _params) => {
  if (ctx.target === "openapi-3.0") {
    json.type = "string";
    json.nullable = true;
    json.enum = [null];
  } else {
    json.type = "null";
  }
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {
};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.length === 0) {
    json.not = {};
    return;
  }
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var literalProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  if (def.values.length === 0) {
    json.not = {};
    return;
  }
  const vals = [];
  for (const val of def.values) {
    if (val === void 0) {
      if (handleUnrepresentable(schema, ctx, json, params, "Literal `undefined` cannot be represented in JSON Schema"))
        return;
    } else if (typeof val === "bigint") {
      if (handleUnrepresentable(schema, ctx, json, params, "BigInt literals cannot be represented in JSON Schema"))
        return;
      vals.push(Number(val));
    } else {
      vals.push(val);
    }
  }
  if (vals.length === 0) {
  } else if (vals.length === 1) {
    const val = vals[0];
    json.type = val === null ? "null" : typeof val;
    if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
      json.enum = [val];
    } else {
      json.const = val;
    }
  } else {
    if (vals.every((v) => typeof v === "number"))
      json.type = "number";
    if (vals.every((v) => typeof v === "string"))
      json.type = "string";
    if (vals.every((v) => typeof v === "boolean"))
      json.type = "boolean";
    if (vals.every((v) => v === null))
      json.type = "null";
    json.enum = vals;
  }
};
var customProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Custom types cannot be represented in JSON Schema");
};
var transformProcessor = (schema, ctx, json, params) => {
  handleUnrepresentable(schema, ctx, json, params, "Transforms cannot be represented in JSON Schema");
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = processSchema(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
function inputOptin(schema) {
  const def = schema._zod.def;
  if (def.type === "pipe" && def.in._zod.traits.has("$ZodTransform")) {
    return inputOptin(def.out);
  }
  if (def.type === "catch") {
    return inputOptin(def.innerType);
  }
  return schema._zod.optin;
}
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const shape = def.shape;
  const symbolKeys = Object.getOwnPropertySymbols(shape);
  if (symbolKeys.length && handleUnrepresentable(schema, ctx, json, params, "Symbol keys cannot be represented in JSON Schema")) {
    return;
  }
  json.type = "object";
  json.properties = {};
  for (const key in shape) {
    assignProp(json.properties, key, processSchema(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    }));
  }
  const requiredKeys = [];
  for (const key of Object.keys(shape)) {
    const field = def.shape[key];
    if (ctx.io === "input" ? inputOptin(field) === void 0 : field._zod.optout === void 0) {
      requiredKeys.push(key);
    }
  }
  if (requiredKeys.length > 0) {
    json.required = requiredKeys;
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = processSchema(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = processSchema(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = processSchema(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
  ctx.intersections.push(allOf);
};
var tupleProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "array";
  const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
  const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
  const prefixItems = def.items.map((x, i) => processSchema(x, ctx, {
    ...params,
    path: [...params.path, prefixPath, i]
  }));
  const rest = def.rest ? processSchema(def.rest, ctx, {
    ...params,
    path: [...params.path, restPath, ...ctx.target === "openapi-3.0" ? [def.items.length] : []]
  }) : null;
  let minItems = def.items.length;
  while (minItems > 0) {
    const item = def.items[minItems - 1];
    const optional2 = ctx.io === "input" ? inputOptin(item) !== void 0 : item._zod.optout === "optional";
    if (!optional2)
      break;
    minItems--;
  }
  const maxItems = def.items.length;
  const isClosed = !def.rest;
  if (ctx.target === "draft-2020-12") {
    json.prefixItems = prefixItems;
    if (isClosed) {
      json.items = false;
    } else if (rest) {
      json.items = rest;
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  } else if (ctx.target === "openapi-3.0") {
    json.items = {
      anyOf: prefixItems
    };
    if (rest) {
      json.items.anyOf.push(rest);
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  } else {
    json.items = prefixItems;
    if (isClosed) {
      json.additionalItems = false;
    } else if (rest) {
      json.additionalItems = rest;
    }
    if (minItems > 0)
      json.minItems = minItems;
    if (isClosed)
      json.maxItems = maxItems;
  }
  const { minimum, maximum } = aggregateChecks(schema);
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
};
function stringifyKeyNames(bySchema, json, visited) {
  if (json.$ref) {
    if (visited.has(json))
      return json;
    visited.add(json);
    const def = bySchema.get(json)?.def;
    if (!def)
      return json;
    const inlined = stringifyKeyNames(bySchema, def, visited);
    return inlined === def ? json : inlined;
  }
  for (const keyword of ["anyOf", "oneOf"]) {
    const branches = json[keyword];
    if (!Array.isArray(branches))
      continue;
    const mapped = branches.map((branch) => stringifyKeyNames(bySchema, branch, visited));
    if (mapped.some((branch, i) => branch !== branches[i]))
      json = { ...json, [keyword]: mapped };
  }
  const types = Array.isArray(json.type) ? json.type : [json.type];
  const numericType = !types.includes("string") && types.some((t) => t === "number" || t === "integer");
  const values = json.enum ?? (json.const !== void 0 ? [json.const] : void 0);
  if (!numericType && !values?.some((v) => typeof v === "number"))
    return json;
  const { minimum, maximum, exclusiveMinimum, exclusiveMaximum, multipleOf, format, id, ...rest } = json;
  if (rest.enum)
    rest.enum = rest.enum.map((v) => typeof v === "number" ? String(v) : v);
  else if (typeof rest.const === "number")
    rest.const = String(rest.const);
  if (!numericType)
    return rest;
  rest.type = "string";
  if (!values)
    rest.pattern = (types.includes("number") ? number : integer).source;
  return rest;
}
var pendingRecords = /* @__PURE__ */ new WeakMap();
function rewriteKeyNames(ctx) {
  const bySchema = /* @__PURE__ */ new Map();
  for (const entry of ctx.seen.values()) {
    if (entry.def && !bySchema.has(entry.schema))
      bySchema.set(entry.schema, entry);
  }
  const rewrites = /* @__PURE__ */ new Map();
  for (const record2 of pendingRecords.get(ctx) ?? []) {
    const seen = ctx.seen.get(record2);
    const names = (seen?.def ?? seen?.schema)?.propertyNames;
    if (!names || names === true || rewrites.has(names))
      continue;
    const rewritten = stringifyKeyNames(bySchema, names, /* @__PURE__ */ new Set());
    if (rewritten !== names)
      rewrites.set(names, rewritten);
  }
  if (!rewrites.size)
    return;
  for (const entry of ctx.seen.values()) {
    for (const carrier of [entry.schema, entry.def]) {
      const rewritten = carrier && rewrites.get(carrier.propertyNames);
      if (rewritten)
        carrier.propertyNames = rewritten;
    }
  }
}
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const patterns = aggregateChecks(keyType).patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      assignProp(json.patternProperties, exactPattern(pattern).source, valueSchema);
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = processSchema(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
      let pending = pendingRecords.get(ctx);
      if (!pending) {
        pending = [];
        pendingRecords.set(ctx, pending);
        ctx.deferred.push(() => rewriteKeyNames(ctx));
      }
      pending.push(schema);
    }
    json.additionalProperties = processSchema(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  const omittableOnInput = ctx.io === "input" && inputOptin(def.valueType) !== void 0;
  if (keyValues && !def.partial && !omittableOnInput) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues.map(String);
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var UNREPRESENTABLE_DEFAULT = /* @__PURE__ */ Symbol();
function serializeDefaultValue(value, schema, ctx, json, params) {
  let unrepresentable = false;
  const serialized = JSON.stringify(value, (_, val) => {
    if (typeof val !== "bigint")
      return val;
    unrepresentable = true;
    return null;
  });
  if (!unrepresentable)
    return JSON.parse(serialized);
  handleUnrepresentable(schema, ctx, json, params, "BigInt defaults cannot be represented in JSON Schema");
  return UNREPRESENTABLE_DEFAULT;
}
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json.default = value;
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io !== "input")
    return;
  const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);
  if (value !== UNREPRESENTABLE_DEFAULT)
    json._prefault = value;
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(void 0);
  } catch {
    handleUnrepresentable(schema, ctx, json, params, "Dynamic catch values are not supported in JSON Schema");
    return;
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  processSchema(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  processSchema(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/classic/errors.js
var _installedErrorProtos = /* @__PURE__ */ new WeakSet([Object.prototype, Error.prototype]);
function _lazyMethod(proto, key, make) {
  Object.defineProperty(proto, key, {
    configurable: true,
    enumerable: false,
    get() {
      const value = make(this);
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
      return value;
    },
    set(value) {
      Object.defineProperty(this, key, { value, configurable: true, writable: true });
    }
  });
}
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  const proto = Object.getPrototypeOf(inst);
  if (_installedErrorProtos.has(proto))
    return;
  _installedErrorProtos.add(proto);
  _lazyMethod(proto, "format", (self2) => (mapper) => formatError(self2, mapper));
  _lazyMethod(proto, "flatten", (self2) => (mapper) => flattenError(self2, mapper));
  _lazyMethod(proto, "addIssue", (self2) => (issue2) => {
    self2.issues.push(issue2);
    self2.message = JSON.stringify(self2.issues, jsonStringifyReplacer, 2);
  });
  _lazyMethod(proto, "addIssues", (self2) => (issues2) => {
    self2.issues.push(...issues2);
    self2.message = JSON.stringify(self2.issues, jsonStringifyReplacer, 2);
  });
  Object.defineProperty(proto, "isEmpty", {
    configurable: true,
    enumerable: false,
    get() {
      return this.issues.length === 0;
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, void 0, {
  Parent: Error
});

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/classic/parse.js
var parse = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../../../../../../../.local/share/pnpm/store/v11/links/@/zod/4.6.7/4c9f15c99caaca8b83ba8ab68f247a75121c86fb7e498876ed36daccd0f3d3ce/node_modules/zod/v4/classic/schemas.js
function _ensureDefaultLocale() {
  if (!globalConfig.localeError)
    config(en_default());
}
function _ensureDefaultMemoizer() {
  if (!globalConfig.memoizer)
    config({ memoizer: memoizer() });
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  _ensureDefaultLocale();
  $ZodType.init(inst, def);
  inst.def = def;
  inst.type = def.type;
  return inst;
}, {
  check(...chks) {
    const def = this.def;
    return this.clone(util_exports.mergeDefs(def, {
      checks: [
        ...def.checks ?? [],
        ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
      ]
    }), { parent: true });
  },
  with(...chks) {
    return this.check(...chks);
  },
  clone(def, params) {
    return clone(this, def, params);
  },
  brand() {
    return this;
  },
  register(reg, meta2) {
    reg.add(this, meta2);
    return this;
  },
  refine(check, params) {
    return this.check(refine(check, params));
  },
  superRefine(refinement, params) {
    return this.check(superRefine(refinement, params));
  },
  overwrite(fn) {
    return this.check(_overwrite(fn));
  },
  optional() {
    return optional(this);
  },
  exactOptional() {
    return exactOptional(this);
  },
  nullable() {
    return nullable(this);
  },
  nullish() {
    return optional(nullable(this));
  },
  nonoptional(params) {
    return nonoptional(this, params);
  },
  array() {
    return array(this);
  },
  or(arg) {
    return union([this, arg]);
  },
  and(arg) {
    return intersection(this, arg);
  },
  transform(tx) {
    return pipe(this, transform(tx));
  },
  default(d) {
    return _default(this, d);
  },
  prefault(d) {
    return prefault(this, d);
  },
  catch(params) {
    return _catch(this, params);
  },
  pipe(target) {
    return pipe(this, target);
  },
  readonly() {
    return readonly(this);
  },
  describe(description) {
    const cl = this.clone();
    globalRegistry.add(cl, { description });
    return cl;
  },
  meta(...args) {
    if (args.length === 0)
      return globalRegistry.get(this);
    const cl = this.clone();
    globalRegistry.add(cl, args[0]);
    return cl;
  },
  isOptional() {
    return this.safeParse(void 0).success;
  },
  isNullable() {
    return this.safeParse(null).success;
  },
  apply(fn, ...args) {
    return args.length === 0 ? fn(this) : fn(this, ...args);
  },
  // Overrides core's `~standard` to add `jsonSchema`. Must stay a prototype entry: redefining it per instance demotes instances to dictionary mode.
  get "~standard"() {
    return util_exports.hide(this, "~standard", {
      ...standardProps(this),
      jsonSchema: {
        input: createStandardJSONSchemaMethod(this, "input"),
        output: createStandardJSONSchemaMethod(this, "output")
      }
    });
  },
  set "~standard"(value) {
    util_exports.own(this, "~standard", value);
  },
  parse: function _parse2(data, params) {
    return parse(this, data, params, { callee: _parse2 });
  },
  parseAsync: async function _parseAsync2(data, params) {
    return await parseAsync(this, data, params, { callee: _parseAsync2 });
  },
  safeParse(data, params) {
    return safeParse(this, data, params);
  },
  async safeParseAsync(data, params) {
    return safeParseAsync(this, data, params);
  },
  // `spa` is an alias: same function object as `safeParseAsync`, as before.
  get spa() {
    return this?.safeParseAsync;
  },
  set spa(value) {
    util_exports.own(this, "spa", value);
  },
  validate(data, params) {
    return validate(this, data, params);
  },
  validateAsync(data, params) {
    return validateAsync(this, data, params);
  },
  encode: function _encode2(data, params) {
    return encode(this, data, params, { callee: _encode2 });
  },
  decode: function _decode2(data, params) {
    return decode(this, data, params, { callee: _decode2 });
  },
  encodeAsync: async function _encodeAsync2(data, params) {
    return await encodeAsync(this, data, params, { callee: _encodeAsync2 });
  },
  decodeAsync: async function _decodeAsync2(data, params) {
    return await decodeAsync(this, data, params, { callee: _decodeAsync2 });
  },
  safeEncode(data, params) {
    return safeEncode(this, data, params);
  },
  safeDecode(data, params) {
    return safeDecode(this, data, params);
  },
  async safeEncodeAsync(data, params) {
    return safeEncodeAsync(this, data, params);
  },
  async safeDecodeAsync(data, params) {
    return safeDecodeAsync(this, data, params);
  },
  toJSONSchema(params) {
    return createToJSONSchemaMethod(this, {})(params);
  },
  // Reads through to the registry on every access, so it must not cache.
  get description() {
    return globalRegistry.get(this)?.description;
  },
  // No setter: `schema._def = x` throws, as it did when `_def` was a non-writable own property.
  get _def() {
    return this._zod.def;
  }
});
var _ZodString = /* @__PURE__ */ $constructor(
  "_ZodString",
  (inst, def) => {
    $ZodString.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  },
  /* @__PURE__ */ util_exports.derived({
    format: (inst) => aggregateChecks(inst).format ?? null,
    minLength: (inst) => aggregateChecks(inst).minimum ?? null,
    maxLength: (inst) => aggregateChecks(inst).maximum ?? null
  }, {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  })
);
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
}, {
  email(params) {
    return this.check(_email(ZodEmail, params));
  },
  url(params) {
    return this.check(_url(ZodURL, params));
  },
  jwt(params) {
    return this.check(_jwt(ZodJWT, params));
  },
  emoji(params) {
    return this.check(_emoji2(ZodEmoji, params));
  },
  guid(params) {
    return this.check(_guid(ZodGUID, params));
  },
  uuid(params) {
    return this.check(_uuid(ZodUUID, params));
  },
  uuidv4(params) {
    return this.check(_uuidv4(ZodUUID, params));
  },
  uuidv6(params) {
    return this.check(_uuidv6(ZodUUID, params));
  },
  uuidv7(params) {
    return this.check(_uuidv7(ZodUUID, params));
  },
  nanoid(params) {
    return this.check(_nanoid(ZodNanoID, params));
  },
  cuid(params) {
    return this.check(_cuid(ZodCUID, params));
  },
  cuid2(params) {
    return this.check(_cuid2(ZodCUID2, params));
  },
  ulid(params) {
    return this.check(_ulid(ZodULID, params));
  },
  base64(params) {
    return this.check(_base64(ZodBase64, params));
  },
  base64url(params) {
    return this.check(_base64url(ZodBase64URL, params));
  },
  xid(params) {
    return this.check(_xid(ZodXID, params));
  },
  ksuid(params) {
    return this.check(_ksuid(ZodKSUID, params));
  },
  ipv4(params) {
    return this.check(_ipv4(ZodIPv4, params));
  },
  ipv6(params) {
    return this.check(_ipv6(ZodIPv6, params));
  },
  cidrv4(params) {
    return this.check(_cidrv4(ZodCIDRv4, params));
  },
  cidrv6(params) {
    return this.check(_cidrv6(ZodCIDRv6, params));
  },
  e164(params) {
    return this.check(_e164(ZodE164, params));
  },
  datetime(params) {
    return this.check(_isoDateTime(ZodISODateTime, params));
  },
  date(params) {
    return this.check(_isoDate(ZodISODate, params));
  },
  time(params) {
    return this.check(_isoTime(ZodISOTime, params));
  },
  duration(params) {
    return this.check(_isoDuration(ZodISODuration, params));
  }
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function email2(params) {
  return _email(ZodEmail, params);
}
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function uuid2(params) {
  return _uuid(ZodUUID, params);
}
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor(
  "ZodNumber",
  (inst, def) => {
    $ZodNumber.init(inst, def);
    ZodType.init(inst, def);
    inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
    inst.isFinite = true;
  },
  /* @__PURE__ */ util_exports.derived({
    minValue: (inst) => {
      const { minimum, exclusiveMinimum } = aggregateChecks(inst);
      return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);
    },
    maxValue: (inst) => {
      const { maximum, exclusiveMaximum } = aggregateChecks(inst);
      return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);
    },
    isInt: (inst) => {
      const { isInt, multipleOf } = aggregateChecks(inst);
      return !!isInt || !!multipleOf?.some(Number.isSafeInteger);
    },
    format: (inst) => aggregateChecks(inst).format ?? null
  }, {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  })
);
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodNull = /* @__PURE__ */ $constructor("ZodNull", (inst, def) => {
  $ZodNull.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullProcessor(inst, ctx, json, params);
});
function _null3(params) {
  return _null2(ZodNull, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
}, {
  min(n, params) {
    return this.check(_minLength(n, params));
  },
  nonempty(params) {
    return this.check(_minLength(1, params));
  },
  max(n, params) {
    return this.check(_maxLength(n, params));
  },
  length(n, params) {
    return this.check(_length(n, params));
  },
  unwrap() {
    return this.element;
  }
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  util_exports.installLazyProp(inst, "shape", (self2) => self2._zod.def.shape, false);
}, {
  keyof() {
    return _enum(Object.keys(this._zod.def.shape));
  },
  catchall(catchall) {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall }));
  },
  passthrough() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  loose() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: unknown() }));
  },
  strict() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: never() }));
  },
  strip() {
    return this.clone(util_exports.mergeDefs(this._zod.def, { catchall: void 0 }));
  },
  extend(incoming) {
    return util_exports.extend(this, incoming);
  },
  safeExtend(incoming) {
    return util_exports.safeExtend(this, incoming);
  },
  merge(other) {
    return util_exports.merge(this, other);
  },
  pick(mask) {
    return util_exports.pick(this, mask);
  },
  omit(mask) {
    return util_exports.omit(this, mask);
  },
  partial(...args) {
    return util_exports.partial(ZodOptional, this, args[0]);
  },
  exactPartial(...args) {
    return util_exports.partial(ZodExactOptional, this, args[0], "exactPartial");
  },
  required(...args) {
    return util_exports.required(ZodNonOptional, this, args[0]);
  }
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...util_exports.normalizeParams(params)
  };
  return new ZodObject(def);
}
function looseObject(shape, params) {
  return new ZodObject({
    type: "object",
    shape,
    catchall: unknown(),
    ...util_exports.normalizeParams(params)
  });
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...util_exports.normalizeParams(params)
  });
}
var ZodDiscriminatedUnion = /* @__PURE__ */ $constructor("ZodDiscriminatedUnion", (inst, def) => {
  ZodUnion.init(inst, def);
  $ZodDiscriminatedUnion.init(inst, def);
});
function discriminatedUnion(discriminator, options, params) {
  return new ZodDiscriminatedUnion({
    type: "union",
    options,
    discriminator,
    ...util_exports.normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodTuple = /* @__PURE__ */ $constructor("ZodTuple", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTuple.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => tupleProcessor(inst, ctx, json, params);
}, {
  rest(rest) {
    return this.clone({
      ...this._zod.def,
      rest
    });
  },
  partial() {
    const def = this._zod.def;
    if (def.checks?.length)
      throw new Error(".partial() cannot be used on tuple schemas containing refinements");
    return this.clone({
      ...def,
      items: def.items.map((item) => new ZodOptional({ type: "optional", innerType: item }))
    });
  }
});
function tuple(items, _paramsOrRest, _params) {
  const hasRest = _paramsOrRest instanceof $ZodType;
  const params = hasRest ? _params : _paramsOrRest;
  const rest = hasRest ? _paramsOrRest : null;
  return new ZodTuple({
    type: "tuple",
    items,
    rest,
    ...util_exports.normalizeParams(params)
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...util_exports.normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params)
  });
}
function partialRecord(keyType, valueType, params) {
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...util_exports.normalizeParams(params),
    partial: true
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = [...inst._zod.values];
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...util_exports.normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...util_exports.normalizeParams(params)
  });
}
var ZodLiteral = /* @__PURE__ */ $constructor("ZodLiteral", (inst, def) => {
  $ZodLiteral.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => literalProcessor(inst, ctx, json, params);
  inst.values = new Set(def.values);
  Object.defineProperty(inst, "value", {
    get() {
      if (def.values.length > 1) {
        throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
      }
      return def.values[0];
    }
  });
});
function literal(value, params) {
  return new ZodLiteral({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports.normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  _ensureDefaultMemoizer();
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(util_exports.issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        if (!("input" in _issue))
          _issue.input = payload.value;
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(util_exports.issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output2) => {
        payload.value = output2;
        return payload;
      });
    }
    payload.value = output;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : util_exports.shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...util_exports.normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : util_exports.constantCatch(catchValue)
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function custom(fn, _params) {
  return _custom(ZodCustom, fn ?? (() => true), _params);
}
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}

// ../src/shared/schema/lazy-zod-schema.ts
var zodGlobals = globalThis;
function enableZodJitlessForBunAot() {
  const existing = zodGlobals.__zod_globalConfig;
  if (typeof existing === "object" && existing !== null) {
    existing.jitless = true;
  } else {
    zodGlobals.__zod_globalConfig = { jitless: true };
  }
}
if (typeof __ORCA_BUN_AOT__ === "boolean" && __ORCA_BUN_AOT__) {
  enableZodJitlessForBunAot();
}
function isZodGlobalRegistryLike(value) {
  return typeof value === "object" && value !== null && typeof Reflect.get(value, "get") === "function" && typeof Reflect.get(value, "add") === "function";
}
function getZodGlobalRegistry() {
  const candidate = zodGlobals.__zod_globalRegistry;
  return isZodGlobalRegistryLike(candidate) ? candidate : void 0;
}
var lazyResolvers = /* @__PURE__ */ new WeakMap();
// @__NO_SIDE_EFFECTS__
function lazyZodSchema(factory) {
  let materialized;
  let maskedInternals;
  const resolve = () => {
    if (materialized === void 0) {
      materialized = factory();
      const registry2 = getZodGlobalRegistry();
      const meta2 = registry2?.get(materialized);
      if (meta2 !== void 0) {
        registry2?.add(proxy, meta2);
      }
    }
    return materialized;
  };
  const internals = (schema) => {
    if (maskedInternals === void 0) {
      maskedInternals = new Proxy(schema._zod, {
        get(target, prop) {
          if (prop === "processJSONSchema") {
            return void 0;
          }
          return target[prop];
        },
        has(target, prop) {
          return prop === "processJSONSchema" ? false : Reflect.has(target, prop);
        }
      });
    }
    return maskedInternals;
  };
  const proxy = new Proxy(
    {},
    {
      get(_target, prop) {
        const schema = resolve();
        if (prop === "_zod") {
          return internals(schema);
        }
        const value = schema[prop];
        return typeof value === "function" ? value.bind(schema) : value;
      },
      has(_target, prop) {
        return Reflect.has(resolve(), prop);
      },
      ownKeys() {
        return Reflect.ownKeys(resolve());
      },
      getOwnPropertyDescriptor(_target, prop) {
        const descriptor = Reflect.getOwnPropertyDescriptor(resolve(), prop);
        return descriptor ? { ...descriptor, configurable: true } : void 0;
      },
      getPrototypeOf() {
        return Reflect.getPrototypeOf(resolve());
      }
    }
  );
  lazyResolvers.set(proxy, resolve);
  return proxy;
}
function unwrapLazyZodSchema(schema) {
  const resolve = lazyResolvers.get(schema);
  if (!resolve) {
    return schema;
  }
  return resolve();
}

// ../src/shared/remote-runtime/pairing/paired-desktop-mobile-offer-contract.ts
var PAIRED_DESKTOP_MOBILE_OFFER_RUNTIME_CAPABILITY = "pairing.paired-desktop-mobile-offers.v1";
var DesktopOpenMobilePairingParamsSchema = lazyZodSchema(
  () => object({ environmentId: string2().min(1).max(256).optional() }).strict()
);
var PairedDesktopCreateMobileOfferParamsSchema = lazyZodSchema(
  () => object({
    connectionMode: _enum(["automatic", "local-only"]),
    rotate: boolean2().optional()
  }).strict()
);
var PairedDesktopRevokeMobileParamsSchema = lazyZodSchema(
  () => object({ deviceId: string2().min(1).max(256) }).strict()
);

// ../src/shared/remote-runtime/pairing/delegated-mobile-device-contract.ts
var DELEGATED_MOBILE_DEVICES_RUNTIME_CAPABILITY = "pairing.delegated-mobile-devices.v1";
var DELEGATED_MOBILE_DEVICE_SYNC_ORIGIN_RUNTIME_CAPABILITY = "pairing.delegated-mobile-devices-origin.v1";
var DELEGATED_RUNTIME_DEVICES_RUNTIME_CAPABILITY = "pairing.delegated-runtime-devices.v1";
var DELEGATED_MOBILE_DEVICE_SYNC_MAX_PHONES = 32;
var DELEGATED_PHONE_NAME_MAX_CHARS = 128;
var DelegatedPhoneSchema = lazyZodSchema(
  () => object({
    phoneKey: string2().min(1).max(128),
    name: string2().min(1).max(DELEGATED_PHONE_NAME_MAX_CHARS),
    // A paired desktop/web client relayed to this host; absent means a phone.
    scope: literal("runtime").optional(),
    // A browser session of that client: the host marks its child so desktop-only gates refuse it.
    browser: literal(true).optional()
  }).strict()
);
var DelegatedMobileDeviceSyncParamsSchema = lazyZodSchema(
  () => object({
    phones: array(DelegatedPhoneSchema).max(DELEGATED_MOBILE_DEVICE_SYNC_MAX_PHONES).refine((phones) => new Set(phones.map((phone) => phone.phoneKey)).size === phones.length, {
      message: "duplicate phoneKey"
    }),
    // The syncing desktop installation: only its phones are dropped, whichever row minted them.
    clientInstanceId: string2().min(1).max(128).optional()
  }).strict()
);

// ../src/shared/remote-runtime/pairing/delegated-phone-server-offer-contract.ts
var DELEGATED_PHONE_SERVER_OFFER_RUNTIME_CAPABILITY = "pairing.delegated-phone-server-offers.v1";
var DelegatedPhoneServerOfferParamsSchema = lazyZodSchema(
  () => object({
    // Stamped by the relaying desktop from the phone's own pairing there; absent means LAN only.
    connectionMode: _enum(["automatic", "local-only"]).optional()
  }).strict()
);

// ../src/shared/sidebar-list/feed/sidebar-inputs-switch.ts
var ORCA_SIDEBAR_INPUTS_IS_MAIN = (
  // oxlint-disable-next-line unicorn/no-typeof-undefined -- undeclared outside electron-vite builds; a bare read throws.
  typeof ORCA_SIDEBAR_INPUTS !== "undefined" && ORCA_SIDEBAR_INPUTS === "main"
);

// ../src/shared/remote-runtime/relay/mobile-desktop-relay-contract.ts
var MOBILE_RELAY_REDEEM_REFUSAL_CAPABILITY = "mobile.relay-redeem-refusal.v1";
var MOBILE_DESKTOP_RELAY_RUNTIME_CAPABILITY = "mobile.desktop-relay.v1";
var MOBILE_RELAY_PEER_BINDING_RUNTIME_CAPABILITY = "mobile.relay-peer-binding.v1";
var MOBILE_RELAY_HOST_WORKTREE_DELTAS_RUNTIME_CAPABILITY = "mobile.relay-host-worktree-deltas.v1";
var MOBILE_RELAY_HOSTS_CHANGED_EVENT_RUNTIME_CAPABILITY = "mobile.relay-hosts-changed-event.v1";
var MOBILE_RELAY_HOST_ROWS_CHANGED_EVENT_RUNTIME_CAPABILITY = "mobile.relay-host-rows-changed-event.v1";
var MOBILE_RELAY_HOST_ROWS_SERVER_DELTA_RUNTIME_CAPABILITY = "mobile.relay-host-rows-server-delta.v1";
var MOBILE_RELAY_HOST_ROWS_TOO_LARGE_RUNTIME_CAPABILITY = "mobile.relay-host-rows-too-large.v1";
var MOBILE_RELAY_RUNTIME_CAPABILITIES = [
  DELEGATED_MOBILE_DEVICES_RUNTIME_CAPABILITY,
  DELEGATED_MOBILE_DEVICE_SYNC_ORIGIN_RUNTIME_CAPABILITY,
  DELEGATED_RUNTIME_DEVICES_RUNTIME_CAPABILITY,
  DELEGATED_PHONE_SERVER_OFFER_RUNTIME_CAPABILITY,
  MOBILE_DESKTOP_RELAY_RUNTIME_CAPABILITY,
  MOBILE_RELAY_PEER_BINDING_RUNTIME_CAPABILITY,
  MOBILE_RELAY_REDEEM_REFUSAL_CAPABILITY,
  MOBILE_RELAY_HOST_WORKTREE_DELTAS_RUNTIME_CAPABILITY,
  MOBILE_RELAY_HOSTS_CHANGED_EVENT_RUNTIME_CAPABILITY,
  MOBILE_RELAY_HOST_ROWS_CHANGED_EVENT_RUNTIME_CAPABILITY,
  // Why: the main-owned paired-server rows producer still reads full lists and never marks a server too
  // large, so those builds claim neither.
  ...ORCA_SIDEBAR_INPUTS_IS_MAIN ? [] : [
    MOBILE_RELAY_HOST_ROWS_SERVER_DELTA_RUNTIME_CAPABILITY,
    MOBILE_RELAY_HOST_ROWS_TOO_LARGE_RUNTIME_CAPABILITY
  ]
];

// ../src/shared/remote-runtime/protocol/mobile-runtime-capabilities.ts
var NOTIFICATIONS_REMOTE_PUSH_RUNTIME_CAPABILITY = "notifications.remote-push.v1";
var NOTIFICATIONS_PUSH_COVERAGE_RUNTIME_CAPABILITY = "notifications.push-coverage.v1";
var MOBILE_PROJECT_ADMISSION_RUNTIME_CAPABILITY = "mobile.project-admission.v1";
var MOBILE_CLONE_CANCEL_RUNTIME_CAPABILITY = "mobile.clone-cancel.v1";
var MOBILE_RUNTIME_CAPABILITIES = [
  "mobile.tasks.v1",
  "mobile.task-folders.v1",
  MOBILE_PROJECT_ADMISSION_RUNTIME_CAPABILITY,
  MOBILE_CLONE_CANCEL_RUNTIME_CAPABILITY,
  NOTIFICATIONS_REMOTE_PUSH_RUNTIME_CAPABILITY,
  NOTIFICATIONS_DESKTOP_PRESENCE_RUNTIME_CAPABILITY,
  NOTIFICATIONS_PUSH_COVERAGE_RUNTIME_CAPABILITY,
  PAIRED_DESKTOP_MOBILE_OFFER_RUNTIME_CAPABILITY,
  ...MOBILE_RELAY_RUNTIME_CAPABILITIES
];

// ../src/shared/remote-runtime/protocol/session-tabs-runtime-capabilities.ts
var SESSION_TAB_CLOSE_INTENT_RUNTIME_CAPABILITY = "session-tabs.close-intent.v1";

// ../src/shared/github/attachments/image-attachment.ts
var GITHUB_IMAGE_ATTACHMENT_CAPABILITY = "github.image-attachments.v1";
var GITHUB_IMAGE_MAX_BYTES = 10 * 1024 * 1024;

// ../src/shared/jira/jira-agent-capability.ts
var JIRA_AGENT_ACCESS_RUNTIME_CAPABILITY = "jira.agent-access.v1";

// ../src/shared/jira/jira-attachment-image.ts
var JIRA_IMAGE_CAPABILITY = "jira.attachment-images.v1";
var JIRA_IMAGE_MAX_BYTES = 8 * 1024 * 1024;
var JIRA_IMAGE_CHUNK_BYTES = 64 * 1024;

// ../src/shared/jira/jira-detail-capabilities.ts
var JIRA_ISSUE_SUMMARY_RUNTIME_CAPABILITY = "jira.issue-summary-generation.v1";
var JIRA_USER_FIELDS_RUNTIME_CAPABILITY = "jira.user-fields.v1";
var JIRA_TRANSITION_FIELDS_RUNTIME_CAPABILITY = "jira.transition-fields.v1";
var JIRA_CURRENT_SPRINT_RUNTIME_CAPABILITY = "jira.current-sprint.v1";
var JIRA_DETAIL_RUNTIME_CAPABILITIES = [
  JIRA_USER_FIELDS_RUNTIME_CAPABILITY,
  JIRA_IMAGE_CAPABILITY,
  JIRA_ISSUE_SUMMARY_RUNTIME_CAPABILITY
];

// ../src/shared/jira/jira-quick-filters.ts
var JIRA_STATUS_FILTER_RUNTIME_CAPABILITY = "jira.issue-list-statuses.v1";

// ../src/shared/jira/jira-saved-filter-capability.ts
var JIRA_SAVED_FILTER_RUNTIME_CAPABILITY = "jira.saved-filter-state.v1";

// ../src/shared/work-items/task-source-runtime-capabilities.ts
var TASK_SOURCE_CONTEXT_RUNTIME_CAPABILITY = "task-source-context.v1";
var GITHUB_CANONICAL_DETAILS_RUNTIME_CAPABILITY = "github.canonical-details.v1";
var GITHUB_EXACT_DETAILS_READ_INTENT_RUNTIME_CAPABILITY = "github.exact-details-read-intent.v1";
var GITHUB_ACCOUNT_EXPECTATION_RUNTIME_CAPABILITY = "github.account-expectation.v1";
var LINEAR_ISSUE_ATTRIBUTE_FILTER_RUNTIME_CAPABILITY = "linear.issue-attribute-filter.v1";
var JIRA_MOBILE_CONNECT_RUNTIME_CAPABILITY = "jira.mobile-connect.v1";
var TASK_SOURCE_RUNTIME_CAPABILITIES = [
  TASK_SOURCE_CONTEXT_RUNTIME_CAPABILITY,
  GITHUB_CANONICAL_DETAILS_RUNTIME_CAPABILITY,
  GITHUB_EXACT_DETAILS_READ_INTENT_RUNTIME_CAPABILITY,
  GITHUB_ACCOUNT_EXPECTATION_RUNTIME_CAPABILITY,
  GITHUB_IMAGE_ATTACHMENT_CAPABILITY,
  LINEAR_ISSUE_ATTRIBUTE_FILTER_RUNTIME_CAPABILITY,
  JIRA_TRANSITION_FIELDS_RUNTIME_CAPABILITY,
  JIRA_AGENT_ACCESS_RUNTIME_CAPABILITY,
  JIRA_CURRENT_SPRINT_RUNTIME_CAPABILITY,
  ...JIRA_DETAIL_RUNTIME_CAPABILITIES,
  JIRA_SAVED_FILTER_RUNTIME_CAPABILITY,
  JIRA_STATUS_FILTER_RUNTIME_CAPABILITY,
  JIRA_MOBILE_CONNECT_RUNTIME_CAPABILITY
];

// ../src/shared/terminal/runtime-policy/terminal-limit-policy.ts
var TERMINAL_LIMIT_RUNTIME_CAPABILITY = "terminal.limit-policy.v1";

// ../src/shared/text/utf8-byte-limits.ts
var MAX_UTF8_SCRATCH_BYTES = 1024 * 1024;
var utf8Encoder = new TextEncoder();
var utf8Scratch = new Uint8Array(0);

// ../src/shared/clipboard/clipboard-text.ts
var CLIPBOARD_TEXT_READ_MAX_BYTES = 16 * 1024 * 1024;
var CLIPBOARD_TEXT_WRITE_MAX_BYTES = 16 * 1024 * 1024;
var CLIPBOARD_TEXT_MEASURE_YIELD_CODE_UNITS = 256 * 1024;

// ../src/shared/terminal/input/terminal-input.ts
var TERMINAL_INPUT_CHUNK_MAX_BYTES = 16 * 1024;
var TERMINAL_INPUT_MAX_BYTES = 16 * 1024 * 1024;

// ../src/shared/terminal/input/terminal-ordered-input.ts
var TERMINAL_ORDERED_INPUT_CAPABILITY = "terminal.ordered-input.v1";
var TERMINAL_ORDERED_INPUT_MAX_BYTES = TERMINAL_INPUT_MAX_BYTES + 1024 * 1024;
var TERMINAL_ORDERED_INPUT_HOST_MAX_BYTES = 64 * 1024 * 1024;

// ../src/shared/program-status/protocol.ts
var PROGRAM_STATUS_OSC_PREFIX = "\x1B]7501;";
var PROGRAM_STATUS_RUNTIME_CAPABILITY = "terminal.program-status.v1";
var PROGRAM_STATUS_STATES = ["idle", "working", "done", "blocked", "error"];
var PROGRAM_STATUS_KINDS = ["permission", "question", "auth"];
var PROGRAM_STATUS_QUERY_REPLY = `${PROGRAM_STATUS_OSC_PREFIX}?:states=${PROGRAM_STATUS_STATES.join(",")}:kinds=${PROGRAM_STATUS_KINDS.join(",")}\x1B\\`;
var utf8Decoder = new TextDecoder("utf-8", { fatal: true });

// ../src/shared/terminal/quick-commands/terminal-quick-command-capabilities.ts
var TERMINAL_QUICK_COMMANDS_RUNTIME_CAPABILITY = "terminal.quick-commands.v1";
var TERMINAL_QUICK_COMMAND_LONG_PROMPTS_RUNTIME_CAPABILITY = "terminal.quick-commands.long-prompts.v1";
var TERMINAL_QUICK_COMMAND_LARGE_LISTS_RUNTIME_CAPABILITY = "terminal.quick-commands.large-lists.v1";
var TERMINAL_QUICK_COMMAND_RUNTIME_CAPABILITIES = [
  TERMINAL_QUICK_COMMANDS_RUNTIME_CAPABILITY,
  TERMINAL_QUICK_COMMAND_LONG_PROMPTS_RUNTIME_CAPABILITY,
  TERMINAL_QUICK_COMMAND_LARGE_LISTS_RUNTIME_CAPABILITY
];

// ../src/shared/terminal/runtime-policy/terminal-runtime-capabilities.ts
var TERMINAL_QUERY_REPLY_INPUT_RUNTIME_CAPABILITY = "terminal.query-reply-input.v1";
var TERMINAL_PROMPT_DELIVERY_RUNTIME_CAPABILITY = "terminal.prompt-delivery.v1";
var TERMINAL_PAIRED_PARKING_RUNTIME_CAPABILITY = "terminal.paired-parking.v1";
var AGENT_STATUS_TURN_END_RUNTIME_CAPABILITY = "agent-status.turn-ended-at.v1";
var TERMINAL_SPAWN_INTENT_RUNTIME_CAPABILITY = "terminal.spawn-intent.v1";
var TERMINAL_CREATE_IDEMPOTENCY_RUNTIME_CAPABILITY = "terminal.create-idempotency.v2";
var TERMINAL_CREATE_SHELL_SELECTION_RUNTIME_CAPABILITY = "terminal.create-shell-selection.v1";
var TERMINAL_SPLIT_RETRY_RUNTIME_CAPABILITY = "terminal.split-retry.v1";
var TERMINAL_SEND_APPROVAL_GUARD_RUNTIME_CAPABILITY = "terminal.send-approval-guard.v1";
var TERMINAL_AGENT_STATUS_NO_RETRY_RUNTIME_CAPABILITY = "terminal.agent-status-no-retry.v1";
var TERMINAL_RUNTIME_CAPABILITIES = [
  TERMINAL_ORDERED_INPUT_CAPABILITY,
  TERMINAL_LIMIT_RUNTIME_CAPABILITY,
  "terminal.binary-stream.v1",
  PROGRAM_STATUS_RUNTIME_CAPABILITY,
  "terminal.multiplex.v1",
  TERMINAL_QUERY_REPLY_INPUT_RUNTIME_CAPABILITY,
  TERMINAL_PROMPT_DELIVERY_RUNTIME_CAPABILITY,
  TERMINAL_PAIRED_PARKING_RUNTIME_CAPABILITY,
  AGENT_STATUS_TURN_END_RUNTIME_CAPABILITY,
  TERMINAL_SPAWN_INTENT_RUNTIME_CAPABILITY,
  ...TERMINAL_QUICK_COMMAND_RUNTIME_CAPABILITIES,
  TERMINAL_CREATE_IDEMPOTENCY_RUNTIME_CAPABILITY,
  TERMINAL_CREATE_SHELL_SELECTION_RUNTIME_CAPABILITY,
  TERMINAL_SPLIT_RETRY_RUNTIME_CAPABILITY,
  TERMINAL_SEND_APPROVAL_GUARD_RUNTIME_CAPABILITY,
  TERMINAL_AGENT_STATUS_NO_RETRY_RUNTIME_CAPABILITY
];

// ../src/shared/workspace-attachments/workspace-attachment-capabilities.ts
var WORKTREE_LINKED_ITEMS_RUNTIME_CAPABILITY = "worktree.linked-items.v1";
var WORKTREE_LINKED_ITEMS_DELTA_RUNTIME_CAPABILITY = "worktree.linked-items-delta.v1";
var WORKSPACE_ATTACHMENT_RUNTIME_CAPABILITIES = [
  WORKTREE_LINKED_ITEMS_RUNTIME_CAPABILITY,
  WORKTREE_LINKED_ITEMS_DELTA_RUNTIME_CAPABILITY
];

// ../src/shared/remote-runtime/protocol/worktree-runtime-capabilities.ts
var WORKTREE_RENAME_ERROR_DISMISS_RUNTIME_CAPABILITY = "worktree.rename-error-dismiss.v1";
var WORKTREE_AUTO_NAME_ACTIONS_RUNTIME_CAPABILITY = "worktree.auto-name-actions.v1";
var WORKTREE_OPEN_EXISTING_BRANCH_RUNTIME_CAPABILITY = "worktree.open-existing-branch.v1";
var WORKTREE_OPEN_EXISTING_BRANCH_V2_RUNTIME_CAPABILITY = "worktree.open-existing-branch.v2";
var WORKTREE_OPEN_EXISTING_BRANCH_V2_REQUEST_RUNTIME_CAPABILITY = "worktree.open-existing-branch.v2-request.v1";
var PROJECT_HOST_SETUP_RUNTIME_CAPABILITY = "project-host-setup.v1";
var PROJECT_FOLDER_LINK_RUNTIME_CAPABILITY = "project-host-setup.folder-link.v2";
var PROJECT_HOST_SETUP_HOST_TARGET_RUNTIME_CAPABILITY = "project-host-setup.host-target.v1";
var WORKSPACE_RUN_CONTEXT_RUNTIME_CAPABILITY = "workspace-run-context.v1";
var WORKTREE_PROVISIONED_ROOT_RUNTIME_CAPABILITY = "worktree.provisioned-root.v1";
var WORKTREE_LINKED_WORK_ITEM_CONTEXT_RUNTIME_CAPABILITY = "worktree.linked-work-item-context.v1";
var WORKTREE_GITHUB_PR_SUPPRESSION_RUNTIME_CAPABILITY = "worktree.github-pr-suppression.v1";
var REPO_SEARCH_QUALIFIED_REFS_RUNTIME_CAPABILITY = "repo.search-qualified-refs.v1";
var REPO_SEARCH_CANONICAL_REFS_RUNTIME_CAPABILITY = "repo.search-canonical-refs.v1";
var FOLDER_WORKSPACE_PATH_STATUS_RUNTIME_CAPABILITY = "folder-workspace.path-status.v1";
var FOLDER_WORKSPACE_UNIQUE_ID_MUTATION_RUNTIME_CAPABILITY = "folder-workspace.unique-id-mutation.v1";
var WORKTREE_CREATE_IDEMPOTENCY_RUNTIME_CAPABILITY = "worktree.create-idempotency.v1";
var WORKTREE_CREATE_REPLAY_ONLY_RUNTIME_CAPABILITY = "worktree.create-replay-only.v1";
var WORKTREE_CREATE_HOST_OWNED_SETTINGS_RUNTIME_CAPABILITY = "worktree.create.host-owned-settings.v1";
var WORKTREE_REMOVE_HOST_QUALIFIED_RUNTIME_CAPABILITY = "worktree.remove-host-qualified.v1";
var WORKTREE_REMOVE_BRANCH_POLICY_RUNTIME_CAPABILITY = "worktree.remove-branch-policy.v1";
var WORKTREE_REMOVE_REPLY_BEFORE_CALLER_STOP_RUNTIME_CAPABILITY = "worktree.remove-reply-before-caller-stop.v1";
var WORKTREE_ARCHIVE_FAILURE_BLOCKING_RUNTIME_CAPABILITY = "worktree.archive-failure-blocking.v1";
var WORKTREE_VISIBILITY_DEFAULTS_RUNTIME_CAPABILITY = "worktree.visibility-defaults.v1";
var WORKTREE_VISIBILITY_SOURCE_DEFAULTS_RUNTIME_CAPABILITY = "worktree.visibility-source-defaults.v1";
var WORKTREE_CLIENT_AUTOMATION_PROVENANCE_RUNTIME_CAPABILITY = "worktree.create.client-automation-provenance.v1";
var WORKTREE_CREATE_AGENT_OPTIONS_RUNTIME_CAPABILITY = "worktree.create-agent-options.v1";
var WORKTREE_CROSS_STORE_LINEAGE_RUNTIME_CAPABILITY = "worktree.lineage.crossMachine";
var WORKTREE_SET_FOLDER_PARENT_RUNTIME_CAPABILITY = "worktree.set.folder-parent.v1";
var WORKSPACE_SELECTOR_FOLDER_MATCH_RUNTIME_CAPABILITY = "workspace-selector.folder-match.v1";
var WORKTREE_RUN_APPROVED_SETUP_RUNTIME_CAPABILITY = "worktree.run-approved-setup.v1";
var WORKTREE_FOLDER_SETUP_RUNTIME_CAPABILITY = "worktree.folder-setup.v1";
var PROJECT_GROUP_FOLDER_SETUP_RUNTIME_CAPABILITY = "projectGroup.folder-setup.v1";
var PROJECT_GROUP_FOLDER_ARCHIVE_RUNTIME_CAPABILITY = "projectGroup.folder-archive.v1";
var WORKTREE_CREATE_MEMBER_SELECTION_RUNTIME_CAPABILITY = "worktree.create.member-selection.v1";
var WORKTREE_CREATE_EXACT_NAME_RUNTIME_CAPABILITY = "worktree.create.exact-name.v1";
var WORKTREE_ROWS_CHANGED_EVENT_RUNTIME_CAPABILITY = "worktree.rows-changed-event.v1";
var WORKTREE_RUNTIME_CAPABILITIES = [
  WORKTREE_CREATE_AGENT_OPTIONS_RUNTIME_CAPABILITY,
  WORKTREE_RENAME_ERROR_DISMISS_RUNTIME_CAPABILITY,
  WORKTREE_AUTO_NAME_ACTIONS_RUNTIME_CAPABILITY,
  WORKTREE_OPEN_EXISTING_BRANCH_RUNTIME_CAPABILITY,
  WORKTREE_OPEN_EXISTING_BRANCH_V2_RUNTIME_CAPABILITY,
  WORKTREE_OPEN_EXISTING_BRANCH_V2_REQUEST_RUNTIME_CAPABILITY,
  PROJECT_HOST_SETUP_RUNTIME_CAPABILITY,
  PROJECT_FOLDER_LINK_RUNTIME_CAPABILITY,
  PROJECT_HOST_SETUP_HOST_TARGET_RUNTIME_CAPABILITY,
  WORKSPACE_RUN_CONTEXT_RUNTIME_CAPABILITY,
  WORKTREE_PROVISIONED_ROOT_RUNTIME_CAPABILITY,
  WORKTREE_LINKED_WORK_ITEM_CONTEXT_RUNTIME_CAPABILITY,
  ...WORKSPACE_ATTACHMENT_RUNTIME_CAPABILITIES,
  WORKTREE_GITHUB_PR_SUPPRESSION_RUNTIME_CAPABILITY,
  REPO_SEARCH_QUALIFIED_REFS_RUNTIME_CAPABILITY,
  FOLDER_WORKSPACE_PATH_STATUS_RUNTIME_CAPABILITY,
  FOLDER_WORKSPACE_UNIQUE_ID_MUTATION_RUNTIME_CAPABILITY,
  WORKTREE_CREATE_IDEMPOTENCY_RUNTIME_CAPABILITY,
  WORKTREE_CREATE_REPLAY_ONLY_RUNTIME_CAPABILITY,
  WORKTREE_CREATE_HOST_OWNED_SETTINGS_RUNTIME_CAPABILITY,
  WORKTREE_ARCHIVE_FAILURE_BLOCKING_RUNTIME_CAPABILITY,
  WORKTREE_REMOVE_HOST_QUALIFIED_RUNTIME_CAPABILITY,
  WORKTREE_REMOVE_BRANCH_POLICY_RUNTIME_CAPABILITY,
  WORKTREE_REMOVE_REPLY_BEFORE_CALLER_STOP_RUNTIME_CAPABILITY,
  WORKTREE_VISIBILITY_DEFAULTS_RUNTIME_CAPABILITY,
  WORKTREE_VISIBILITY_SOURCE_DEFAULTS_RUNTIME_CAPABILITY,
  WORKTREE_CLIENT_AUTOMATION_PROVENANCE_RUNTIME_CAPABILITY,
  WORKTREE_CROSS_STORE_LINEAGE_RUNTIME_CAPABILITY,
  WORKTREE_SET_FOLDER_PARENT_RUNTIME_CAPABILITY,
  WORKSPACE_SELECTOR_FOLDER_MATCH_RUNTIME_CAPABILITY,
  WORKTREE_RUN_APPROVED_SETUP_RUNTIME_CAPABILITY,
  WORKTREE_FOLDER_SETUP_RUNTIME_CAPABILITY,
  PROJECT_GROUP_FOLDER_SETUP_RUNTIME_CAPABILITY,
  PROJECT_GROUP_FOLDER_ARCHIVE_RUNTIME_CAPABILITY,
  WORKTREE_CREATE_EXACT_NAME_RUNTIME_CAPABILITY,
  WORKTREE_CREATE_MEMBER_SELECTION_RUNTIME_CAPABILITY,
  ...ORCA_SIDEBAR_INPUTS_IS_MAIN ? [] : [WORKTREE_ROWS_CHANGED_EVENT_RUNTIME_CAPABILITY]
];

// ../src/shared/remote-runtime/protocol/protocol-version.ts
var RUNTIME_PROTOCOL_VERSION = 3;
var MIN_COMPATIBLE_RUNTIME_CLIENT_VERSION = 2;
var NATIVE_REMOTE_RUNTIME_CLIENT_CAPABILITIES = [
  SESSION_TAB_CLOSE_INTENT_RUNTIME_CAPABILITY,
  AGENT_SESSION_BOUNDARY_RUNTIME_CAPABILITY,
  WORKTREE_VISIBILITY_DEFAULTS_RUNTIME_CAPABILITY,
  WORKTREE_VISIBILITY_SOURCE_DEFAULTS_RUNTIME_CAPABILITY,
  WORKTREE_GITHUB_PR_SUPPRESSION_RUNTIME_CAPABILITY,
  REPO_SEARCH_QUALIFIED_REFS_RUNTIME_CAPABILITY,
  REPO_SEARCH_CANONICAL_REFS_RUNTIME_CAPABILITY,
  ...AUTOMATION_RUNTIME_CLIENT_CAPABILITIES,
  AGENT_LAUNCH_RUNTIME_CAPABILITY
];

// ../src/shared/cli/orca-cli-command-name.ts
function getOrcaCliCommandNameForPlatform(platform) {
  if (platform === "linux") {
    return "orca-ide";
  }
  if (platform === "win32") {
    return "orca.cmd";
  }
  return "orca";
}

// ../src/shared/agent-status/process/minimax-code-non-interactive-command.ts
var ONE_SHOT_SUBCOMMANDS = /* @__PURE__ */ new Set([
  "exec",
  "acp",
  "app-server",
  "app",
  "ppt",
  "login",
  "logout",
  "update",
  "help"
]);
var TUI_OR_CHILD_SUBCOMMANDS = /* @__PURE__ */ new Set(["provider", "plugin", "mcp"]);
var MINIMAX_CODE_SUBCOMMANDS = [
  ...ONE_SHOT_SUBCOMMANDS,
  ...TUI_OR_CHILD_SUBCOMMANDS,
  "init"
];

// ../src/shared/agent-launch/catalog/tui-agent-config.ts
function resolveTuiAgentConfig(source) {
  return {
    ...source,
    launchCmd: source.launchCmd ?? source.detectCmd,
    expectedProcess: source.expectedProcess ?? source.detectCmd
  };
}
var TUI_AGENT_CONFIG_SOURCE = {
  claude: {
    detectCmd: "claude",
    promptInjectionMode: "argv",
    // Why: a trailing `--disallowedTools Agent` or `--debug` default arg would take the prompt as its value (#48072).
    argvPromptSeparator: "--",
    pasteNeedsTypedRequest: true,
    // Native --prefill avoids paste-after-ready races (https://github.com/stablyai/orca/pull/926).
    draftPromptFlag: "--prefill",
    preflightTrust: "claude",
    // Why: CLAUDE_CODE_DISABLE_TERMINAL_TITLE drops the `✳` title tui-idle waits on (#22655).
    draftPasteReadySignal: "claude-composer-prompt",
    workerStartReadsComposerMarker: true,
    // Why: Claude decodes CSI-u Ctrl+Enter on local ConPTY; CR made a remapped ctrl+enter act as Enter (#29711).
    ctrlEnterEncoding: "csi-u",
    // Why: mitigation for Claude Code reading CSI 3;5~ as Delete, even in kitty mode; \ed deletes the next word (#65693).
    ctrlDeleteEncoding: "esc-d"
  },
  "claude-agent-teams": {
    // This launch mode uses Orca’s CLI wrapper rather than a separate agent binary.
    detectCmd: "orca",
    detectCmdAliases: ["orca-dev", "orca-ide"],
    // Orca’s always-present shim alone must not report installed Agent Teams without Claude.
    detectRequiredCommands: ["claude"],
    // Windows/WSL use Claude’s in-process fallback, not this native-pane/tmux wrapper.
    detectUnsupportedRuntimes: ["win32", "wsl"],
    launchCmd: "orca claude-teams",
    launchCmdByPlatform: {
      linux: `${getOrcaCliCommandNameForPlatform("linux")} claude-teams`,
      win32: `${getOrcaCliCommandNameForPlatform("win32")} claude-teams`
    },
    expectedProcess: "claude",
    promptInjectionMode: "stdin-after-start",
    pasteNeedsTypedRequest: true,
    preflightTrust: "claude",
    draftPasteReadySignal: "claude-composer-prompt",
    workerStartReadsComposerMarker: true,
    // Why: runs the same Claude binary, so Ctrl+Enter and Ctrl+Delete must match `claude`.
    ctrlEnterEncoding: "csi-u",
    ctrlDeleteEncoding: "esc-d"
  },
  // Why: their commander parsers read a dash-leading prompt (`- [ ] fix …`) as an unknown option.
  // prettier-ignore
  codebuddy: { detectCmd: "codebuddy", detectCmdAliases: ["cbc"], promptInjectionMode: "argv", argvPromptSeparator: "--" },
  // prettier-ignore
  openclaude: { detectCmd: "openclaude", promptInjectionMode: "argv", argvPromptSeparator: "--", draftPromptFlag: "--prefill" },
  codex: {
    detectCmd: "codex",
    promptInjectionMode: "argv",
    // Why: without it clap reads `- [ ] …`/`-zz` as flags, `exec`/`help` as subcommands, and a trailing `--image` takes the prompt.
    argvPromptSeparator: "--",
    windowsInputRecordPasteNewline: "alt-enter",
    preflightTrust: "codex",
    draftPasteReadySignal: "codex-composer-prompt",
    draftPasteReadyTimeoutMs: 2e4,
    submitRetryDelayMs: 1200
  },
  autohand: { detectCmd: "autohand", promptInjectionMode: "stdin-after-start" },
  ante: {
    detectCmd: "ante",
    // Why: `ante --prompt` is headless (runs once and exits), so launch the bare TUI and inject after startup.
    promptInjectionMode: "stdin-after-start"
  },
  trae: {
    // Use TRAE CN’s unique traecli alias; unrelated bytedance/trae-agent also installs trae-cli.
    detectCmd: "traecli",
    promptInjectionMode: "argv",
    // Cobra’s -- stops subcommands and flags from consuming prompt text such as help/config/-….
    argvPromptSeparator: "--"
  },
  opencode: {
    detectCmd: "opencode",
    promptInjectionMode: "flag-prompt",
    // Why: opencode enables bracketed paste before its composer mounts; wait for the post-\x1b[?2004h show-cursor so paste lands.
    draftPasteReadySignal: "render-cursor-after-bracketed-paste",
    // OpenCode 2 renders input before loading its agent list; only the later agent/model row proves submit readiness.
    submitPasteReadySignal: "opencode-agent-row",
    // Two Windows ConPTY hosts enabled paste at ~4.8s and composer readiness at ~10s; the 8s default pasted blind. Signals arrived reliably (#22479).
    draftPasteReadyTimeoutMs: 2e4,
    // Why: OpenCode inserts a paste asynchronously and drops an Enter that beats it, leaving `[Pasted ~N lines]` held (#45760).
    // One retry: the paste lands well within the first recheck; a refusal after that is OpenCode's own (no model).
    submitRetryBudgetMs: 1e3,
    // Why: OpenCode decodes CSI-u Ctrl+Enter without local ConPTY kitty negotiation (#25372).
    ctrlEnterEncoding: "csi-u",
    // Why: OpenCode binds Home/End to first/last message and Ctrl+A/E to input line start/end.
    kittyCmdArrowEncoding: "ctrl-a-e",
    composerReadyCaptures: [
      "opencode-1-18-32-timed-boot-slow",
      "opencode-1-18-32-timed-boot-hidden-pane",
      "opencode-1-18-32-timed-first-launch",
      "opencode-cmd-2-0-21-timed-warm-server"
    ]
  },
  opencode2: {
    detectCmd: "opencode2",
    // The private server inherits this pane's hook endpoint and identity.
    launchCmd: "opencode2 --standalone",
    promptInjectionMode: "flag-prompt",
    draftPasteReadySignal: "render-cursor-after-bracketed-paste",
    submitPasteReadySignal: "opencode-agent-row",
    draftPasteReadyTimeoutMs: 2e4,
    submitRetryBudgetMs: 1e3,
    kittyCmdArrowEncoding: "ctrl-a-e",
    composerReadyCaptures: [
      "opencode-2-0-18-timed-boot-hidden-pane",
      "opencode-2-0-21-timed-cold-standalone",
      "opencode-2-0-21-timed-cold-standalone-hidden-pane",
      "opencode-2-0-21-timed-natural-load-enter-dropped",
      "opencode-2-0-14-timed-cold-standalone"
    ]
  },
  "mimo-code": {
    detectCmd: "mimo",
    promptInjectionMode: "flag-prompt",
    // Mirror OpenCode’s cursor gate by parity; MiMo startup has not been separately validated.
    draftPasteReadySignal: "render-cursor-after-bracketed-paste"
  },
  // Why: the CLI sets process.title to minimax-code; `--` keeps multi-word prompts positional, but a bare subcommand name still dispatches.
  // prettier-ignore
  "minimax-code": { detectCmd: "mcode", expectedProcess: "minimax-code", promptInjectionMode: "argv", argvPromptSeparator: "--", argvReservedPrompts: MINIMAX_CODE_SUBCOMMANDS },
  pi: {
    detectCmd: "pi",
    promptInjectionMode: "argv",
    // Why: Pi rejects an unknown `-x` and reads `--word` as an extension flag; `--` ends options (pi 0.84.3+).
    argvPromptSeparator: "--",
    // Why: Pi 0.84.2 and older read `--` as a flag and eat the prompt, so plain prompts keep their old launch.
    argvPromptSeparatorDashPromptsOnly: true,
    // Pi has no prefill flag; the managed extension seeds env to avoid its long startup paste race.
    draftPromptEnvVar: "ORCA_PI_PREFILL",
    // Why: until startup finishes, Pi puts a submitted prompt back in its editor, so an early Enter left the dispatch unsent (#54065).
    submitRetryBudgetMs: 2e4,
    // Why: Pi decodes CSI-u; Esc+CR submits after tool subprocesses reset live KKP state (#9703).
    windowsShiftEnterEncoding: "csi-u"
  },
  omp: {
    detectCmd: "omp",
    promptInjectionMode: "argv",
    argvPromptSeparator: "--",
    draftPromptEnvVar: "ORCA_OMP_PREFILL",
    // Why: while OMP starts it takes a pasted prompt but not the Enter written with it, so the prompt stays in its editor.
    submitRetryBudgetMs: 2e4,
    // OMP embeds Pi’s CSI-u reader; preserve newline encoding after live Kitty state resets.
    windowsShiftEnterEncoding: "csi-u"
  },
  "prime-agent": {
    detectCmd: "prime-agent",
    promptInjectionMode: "argv",
    // -- forces all later arguments to be messages instead of Prime Agent subcommands/flags.
    argvPromptSeparator: "--",
    // Prime Agent embeds Pi’s CSI-u reader.
    windowsShiftEnterEncoding: "csi-u"
  },
  qoder: {
    detectCmd: "qodercli",
    // The documented `qoder` dispatcher still launches the legacy CLI binary.
    detectCmdAliases: ["qoder"],
    promptInjectionMode: "flag-prompt-interactive",
    preflightTrust: "qoder"
  },
  "qoder-cn": {
    detectCmd: "qoderclicn",
    detectCmdAliases: ["qodercn"],
    promptInjectionMode: "flag-prompt-interactive",
    preflightTrust: "qoder-cn"
  },
  gemini: { detectCmd: "gemini", promptInjectionMode: "flag-prompt-interactive" },
  antigravity: {
    detectCmd: "agy",
    promptInjectionMode: "flag-prompt-interactive",
    // Antigravity trust is exact-path, so every child workspace can show a menu that consumes paste; pre-write trust (agent-trust-presets.ts).
    preflightTrust: "antigravity",
    // The shell's own 2004h armed the quiet window, so a slow agy start got the paste in cooked mode (#18088).
    draftPasteReadySignal: "antigravity-composer-prompt",
    draftPasteReadyTimeoutMs: 2e4,
    // agy 1.2.x expands collapsed multiline pastes over seconds; byte ingest finishing does not prove submit readiness.
    submitLineSettleMsPerLine: 45,
    suppressOscColorQueryReplies: true
  },
  aider: { detectCmd: "aider", promptInjectionMode: "stdin-after-start" },
  goose: {
    detectCmd: "goose",
    promptInjectionMode: "stdin-after-start"
  },
  amp: {
    detectCmd: "amp",
    promptInjectionMode: "stdin-after-start"
  },
  kilo: {
    detectCmd: "kilo",
    promptInjectionMode: "stdin-after-start"
  },
  kiro: {
    // The installer ships kiro-cli; preserve kiro as the stored preference ID.
    detectCmd: "kiro-cli",
    // Kiro trust flags belong to chat, not the top-level command.
    launchCmd: "kiro-cli chat --tui",
    promptInjectionMode: "stdin-after-start"
  },
  crush: {
    detectCmd: "crush",
    promptInjectionMode: "stdin-after-start"
  },
  aug: {
    // The package installs auggie; preserve aug as the stored preference ID.
    detectCmd: "auggie",
    promptInjectionMode: "stdin-after-start"
  },
  cline: { detectCmd: "cline", promptInjectionMode: "stdin-after-start" },
  freebuff: {
    detectCmd: "freebuff",
    promptInjectionMode: "stdin-after-start"
  },
  codebuff: {
    detectCmd: "codebuff",
    promptInjectionMode: "stdin-after-start"
  },
  "command-code": {
    // Avoid cmd alias detection colliding with Windows cmd.exe.
    detectCmd: "command-code",
    // Why: `--trust` skips the first-run trust prompt so it doesn't consume the task text.
    launchCmd: "command-code --trust",
    promptInjectionMode: "argv",
    // Why: its parser allows unknown options, but a prompt starting with one of its own flags is read as that flag.
    argvPromptSeparator: "--"
  },
  continue: {
    // Use the actual cn binary; continue resolves to a shell keyword.
    detectCmd: "cn",
    promptInjectionMode: "stdin-after-start"
  },
  cursor: {
    detectCmd: "cursor-agent",
    promptInjectionMode: "argv",
    argvPromptSeparator: "--",
    // Why: first-launch trust menu swallows the bracketed paste; pre-write the .workspace-trusted marker so it skips (agent-trust-presets.ts).
    preflightTrust: "cursor",
    // Why: a busy Cursor can read the paste only after Enter (0.8-1.4 s late on macOS) and keep `[Pasted text #N +M lines]` held (#20695).
    submitRetryBudgetMs: 3e3
  },
  droid: {
    detectCmd: "droid",
    promptInjectionMode: "argv",
    // Why: Droid decodes CSI-u on Windows; the legacy Esc+CR fallback reads as Enter and submits instead of newline.
    windowsShiftEnterEncoding: "csi-u",
    ctrlEnterEncoding: "csi-u"
  },
  kimi: {
    preflightTrust: "kimi",
    // The kimi launcher runs as kimi-code; recognize the alias for reuse and dispatch --inject.
    detectCmd: "kimi",
    detectCmdAliases: ["kimi-code"],
    promptInjectionMode: "stdin-after-start"
  },
  "mistral-vibe": {
    // Installers expose vibe; keep mistral-vibe for wrapped installs.
    detectCmd: "vibe",
    detectCmdAliases: ["mistral-vibe"],
    promptInjectionMode: "stdin-after-start"
  },
  // Qwen 0.24.7 drops Enter for 500ms after paste on Windows/Node <20; delayed retry is harmless if the first submit landed.
  // prettier-ignore
  "qwen-code": { detectCmd: "qwen", promptInjectionMode: "stdin-after-start", preflightTrust: "qwen-code", submitRetryDelayMs: 1200 },
  rovo: {
    // Rovo is an acli subcommand; passing an instruction there would run one-shot.
    detectCmd: "acli",
    launchCmd: "acli rovodev run",
    promptInjectionMode: "stdin-after-start"
  },
  hermes: {
    detectCmd: "hermes",
    // Bare hermes opens the classic REPL; --tui selects the hosted full-screen interface.
    launchCmd: "hermes --tui",
    // Why: Hermes delivers the prompt via its startup-query contract, submitting only after the composer is ready.
    promptInjectionMode: "hermes-query"
  },
  // prettier-ignore
  openclaw: { detectCmd: "openclaw", promptInjectionMode: "stdin-after-start" },
  copilot: {
    detectCmd: "copilot",
    // Why: `--prompt` exits on completion (kills the hosted session); `-i/--interactive` keeps it interactive.
    promptInjectionMode: "flag-interactive",
    // Why: first-launch trust menu swallows the bracketed paste; pre-write trust so it skips (see agent-trust-presets.ts).
    preflightTrust: "copilot",
    draftPasteReadySignal: "copilot-composer-prompt",
    // Why: org-managed Copilot accounts reject early Enter while policy loads, holding [Paste #1 - N lines] (#44248).
    submitRetryBudgetMs: 15e3
  },
  grok: {
    detectCmd: "grok",
    // Why: argv (grok takes a positional prompt) so multi-line/special-char text isn't mangled as raw PTY keystrokes.
    promptInjectionMode: "argv",
    // Why: separator so prompts like `help`/`--version` aren't parsed as Grok CLI syntax.
    argvPromptSeparator: "--",
    // Grok’s shimmering logo never satisfies render quiet; its composer glyph arrives around 0.6s instead of the 8s timeout.
    draftPasteReadySignal: "grok-composer-prompt",
    ctrlEnterEncoding: "csi-u"
  },
  muse: {
    detectCmd: "muse",
    launchCmd: "muse --trust-workspace",
    // Muse 1.3 treats subcommand-shaped prompts as commands even after `--`.
    promptInjectionMode: "stdin-after-start",
    // Why: Windows Muse reads console input records (crossterm), so an Enter landing mid-paste stays in its draft (#43126).
    windowsInputRecordPasteNewline: "alt-enter"
  },
  dsh: {
    detectCmd: "dsh-tui",
    detectCmdAliases: ["dst"],
    detectRequiredCommands: ["dsh"],
    // A first bare launch opens the session browser instead of the composer.
    launchCmd: "dsh-tui .",
    expectedProcess: "dsh",
    promptInjectionMode: "stdin-after-start",
    // The whale intro keeps repainting behind the ready composer.
    draftPasteReadySignal: "dsh-composer-prompt",
    // Why: dsh-tui's launchpad (0.17) and chat composer (0.20) refuse Enter, keeping the draft,
    // until its session is ready (1-24 s).
    submitRetryDelayMs: 1e3,
    submitRetryBudgetMs: 3e4
  },
  zcode: {
    detectCmd: "zcode",
    // ZCode sets process.title to zcode-cli; matching only its zcode launch name would reject dispatch as no_agent_detected.
    expectedProcess: "zcode-cli",
    // ZCode treats positional text as subcommands and -p is headless; inject into the running TUI.
    promptInjectionMode: "stdin-after-start",
    // Its banner animates indefinitely; wait for the input box corner instead of render quiet.
    draftPasteReadySignal: "zcode-composer-prompt",
    composerReadyCaptures: ["zcode-composer-ready", "zcode-app-cli-composer-ready"]
  },
  // Why: stdin-after-start's follow-up wrote before Devin's input loop existed (#26302); `devin -- <prompt>` submits reliably.
  // prettier-ignore
  devin: { detectCmd: "devin", promptInjectionMode: "argv", argvPromptSeparator: "--" },
  // prettier-ignore
  jcode: { detectCmd: "jcode", launchCmd: "jcode", expectedProcess: "jcode", promptInjectionMode: "stdin-after-start", suppressOscColorQueryReplies: true },
  // Bare `reasonix` opens its interactive TUI; `-p`/`run` are headless one-shots.
  // prettier-ignore
  reasonix: { detectCmd: "reasonix", promptInjectionMode: "stdin-after-start" }
};
var TUI_AGENT_CONFIG = Object.fromEntries(
  Object.entries(TUI_AGENT_CONFIG_SOURCE).map(([agent3, source]) => [
    agent3,
    resolveTuiAgentConfig(source)
  ])
);
function isTuiAgent(value) {
  return typeof value === "string" && Object.hasOwn(TUI_AGENT_CONFIG, value);
}

// ../src/shared/text/surrogate-safe-text-slice.ts
function sliceAtCodeUnitLimit(value, limit) {
  if (limit <= 0) {
    return "";
  }
  if (value.length <= limit) {
    return value;
  }
  const end = isHighSurrogate(value.charCodeAt(limit - 1)) ? limit - 1 : limit;
  return value.slice(0, end);
}
function isHighSurrogate(code) {
  return code >= 55296 && code <= 56319;
}

// ../src/shared/terminal/quick-commands/terminal-quick-commands.ts
function applyTerminalQuickCommandMutation(commands, mutation) {
  if (mutation.type === "delete") {
    return commands.filter((command) => command.id !== mutation.id);
  }
  const existingIndex = commands.findIndex((command) => command.id === mutation.command.id);
  if (existingIndex === -1) {
    return [...commands, mutation.command];
  }
  return commands.map((command, index) => index === existingIndex ? mutation.command : command);
}

// scripts/mock-server-file-preview-data.ts
var MOCK_IMAGE_PNG_BASE64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAFgwJ/l8sm7wAAAABJRU5ErkJggg==";
var MOCK_FILE_CONTENT = {
  "README.md": "# Mobile preview\n\nThis markdown file is served by the mock desktop.",
  "src/app.ts": "export const mobilePreview = 'ready'\n",
  "public/index.html": "<main><h1>Mobile preview</h1><p>HTML preview is ready.</p></main>"
};
var MOCK_FILE_LIST = [
  { relativePath: "README.md", basename: "README.md", kind: "text" },
  { relativePath: "src/app.ts", basename: "app.ts", kind: "text" },
  { relativePath: "public/index.html", basename: "index.html", kind: "text" },
  { relativePath: "assets/logo.png", basename: "logo.png", kind: "binary" },
  { relativePath: "dist/archive.zip", basename: "archive.zip", kind: "binary" }
];
function readMockDirectory(relativePath) {
  const prefix = relativePath ? `${relativePath}/` : "";
  const children = /* @__PURE__ */ new Map();
  for (const file of MOCK_FILE_LIST) {
    if (!file.relativePath.startsWith(prefix)) {
      continue;
    }
    const rest = file.relativePath.slice(prefix.length);
    if (!rest) {
      continue;
    }
    const [name, ...descendants] = rest.split("/");
    if (!name) {
      continue;
    }
    children.set(name, children.get(name) === true || descendants.length > 0);
  }
  return Array.from(children, ([name, isDirectory]) => ({ name, isDirectory })).sort((a, b) => {
    if (a.isDirectory !== b.isDirectory) {
      return a.isDirectory ? -1 : 1;
    }
    return a.name.localeCompare(b.name);
  });
}
function handleMockFilePreviewRequest(request, respond, success2, error3) {
  switch (request.method) {
    case "files.list":
      respond(
        success2(request.id, {
          worktree: request.params?.worktree ?? "id:mock",
          rootPath: "/tmp/orca-mobile-repro/orca",
          files: MOCK_FILE_LIST,
          totalCount: MOCK_FILE_LIST.length,
          truncated: false
        })
      );
      return true;
    case "files.readDir":
      respond(success2(request.id, readMockDirectory(String(request.params?.relativePath ?? ""))));
      return true;
    case "files.read": {
      const relativePath = String(request.params?.relativePath ?? "");
      const content = MOCK_FILE_CONTENT[relativePath];
      if (content == null) {
        respond(error3(request.id, "not_found", "File not found"));
        return true;
      }
      respond(
        success2(request.id, {
          worktree: request.params?.worktree ?? "id:mock",
          relativePath,
          content,
          truncated: false,
          byteLength: Buffer.byteLength(content, "utf8")
        })
      );
      return true;
    }
    case "files.readPreview": {
      const relativePath = String(request.params?.relativePath ?? "");
      if (relativePath !== "assets/logo.png") {
        respond(error3(request.id, "binary_file", "binary_file"));
        return true;
      }
      respond(
        success2(request.id, {
          content: MOCK_IMAGE_PNG_BASE64,
          isBinary: true,
          isImage: true,
          mimeType: "image/png"
        })
      );
      return true;
    }
    default:
      return false;
  }
}

// ../src/shared/agent-status/contracts/agent-status-field-normalization.ts
var AGENT_TYPE_MAX_LENGTH = 40;

// ../src/shared/agent-session/failures/agent-session-usage-limit.ts
var MAX_RESET_WAIT_MS = 31 * 24 * 60 * 60 * 1e3;
var MIN_WEEKLY_WINDOW_MINUTES = 7 * 24 * 60 - 1;
var MIN_MONTHLY_WINDOW_MINUTES = 28 * 24 * 60 - 60;
var SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1e3;

// ../src/shared/agent-session/failures/agent-session-request-timeout.ts
function requestTimeoutSeconds({ timeoutMs }) {
  return String(Math.max(1, Math.round(timeoutMs / 1e3)));
}

// ../src/shared/agent-session/failures/agent-session-mcp-server-failure.ts
function mcpServerFailureLead(fact, say, failed) {
  const server = fact.failedMcpServer;
  return server ? [say("mcpServerFailed", { server }), failed] : [failed];
}

// ../src/shared/agent-session/journal/agent-session-journal-resolution-schema.ts
var AgentJournalResolutionSchema = lazyZodSchema(
  () => object({
    state: string2().min(1),
    selectedOptionId: string2().nullable(),
    answers: array(
      object({
        questionId: string2(),
        optionIds: array(string2()),
        other: string2().optional(),
        attachments: array(string2()).optional()
      })
    ).optional(),
    feedback: string2().optional(),
    resolvedBy: string2().nullable(),
    resolvedByDevice: discriminatedUnion("kind", [
      object({ kind: literal("current") }),
      object({ kind: literal("named"), name: string2() })
    ]).optional(),
    resolvedAt: number2().nullable(),
    // Open like `state`: a cause a newer host writes must not turn the row malformed.
    cancelCause: string2().min(1).optional(),
    delivered: boolean2().optional()
  })
);

// ../src/shared/agent-session/agent-session-attachments.ts
var AGENT_SESSION_ATTACHMENT_MAX_BYTES = 50 * 1024 * 1024;
var AGENT_SESSION_MESSAGE_IMAGE_MAX_TOTAL_BYTES = 64 * 1024 * 1024;
var AGENT_SESSION_ATTACHMENT_CHUNK_BYTES = 384 * 1024;
var AGENT_SESSION_ATTACHMENT_CHUNK_BASE64_CHARS = AGENT_SESSION_ATTACHMENT_CHUNK_BYTES / 3 * 4;
var AGENT_SESSION_PASTED_IMAGE_EXTENSIONS = [
  "png",
  "jpg",
  "gif",
  "webp",
  "heic",
  "heif",
  "avif",
  "tiff",
  "bmp"
];
var AGENT_SESSION_PASTED_IMAGE_SUFFIX_SOURCE = `\\.(?:${AGENT_SESSION_PASTED_IMAGE_EXTENSIONS.join("|")})`;

// ../src/shared/file-access/wsl-paths.ts
var SLASH_CHAR_CODE = "/".charCodeAt(0);
var BACKSLASH_CHAR_CODE = "\\".charCodeAt(0);

// ../src/shared/file-access/cross-platform-path.ts
var SLASH_CHAR_CODE2 = "/".charCodeAt(0);

// ../src/shared/native-chat/attachments/native-chat-image-label.ts
var PASTED_IMAGE_NAME = new RegExp(
  `^orca-paste-(?:\\d+-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}${AGENT_SESSION_PASTED_IMAGE_SUFFIX_SOURCE}|\\d{13}\\.png)$`,
  "i"
);

// ../src/shared/agent-launch/catalog/tui-agent-display-names.ts
var TUI_AGENT_DISPLAY_NAMES = {
  claude: "Claude",
  "claude-agent-teams": "Claude Agent Teams",
  codebuddy: "CodeBuddy",
  openclaude: "OpenClaude",
  codex: "Codex",
  devin: "Devin",
  ante: "Ante",
  trae: "Trae",
  muse: "Muse",
  dsh: "DeepSeek Harness",
  reasonix: "Reasonix",
  zcode: "ZCode",
  autohand: "Autohand Code",
  opencode: "OpenCode",
  opencode2: "OpenCode 2",
  "mimo-code": "MiMo Code",
  "minimax-code": "MiniMax Code",
  pi: "Pi",
  omp: "OMP",
  "prime-agent": "Prime Agent",
  qoder: "Qoder CLI",
  "qoder-cn": "Qoder CLI China",
  gemini: "Gemini",
  antigravity: "Antigravity",
  aider: "Aider",
  goose: "Goose",
  amp: "Amp",
  kilo: "Kilocode",
  kiro: "Kiro",
  crush: "Charm",
  aug: "Auggie",
  cline: "Cline",
  codebuff: "Codebuff",
  freebuff: "Freebuff",
  "command-code": "Command Code",
  continue: "Continue",
  cursor: "Cursor",
  droid: "Droid",
  kimi: "Kimi",
  "mistral-vibe": "Mistral Vibe",
  "qwen-code": "Qwen Code",
  rovo: "Rovo Dev",
  hermes: "Hermes",
  openclaw: "OpenClaw",
  copilot: "GitHub Copilot",
  grok: "Grok",
  jcode: "Jcode"
};
var ALL_TUI_AGENTS = Object.keys(TUI_AGENT_DISPLAY_NAMES);
function tuiAgentDisplayName(agent3) {
  return Object.entries(TUI_AGENT_DISPLAY_NAMES).find(([id]) => id === agent3)?.[1] ?? null;
}

// ../src/shared/agent-session/failures/agent-session-failure-quoted-detail.ts
var MAX_QUOTED_DETAIL_CHARS = 512;
function quotedProviderDetail(text) {
  return sliceAtCodeUnitLimit(text, MAX_QUOTED_DETAIL_CHARS).trim().replace(/[.\s]+$/, "");
}
function quotingPersonDetail(say, lead, quotedLead, detail, values = {}) {
  const quoted = detail?.audience === "person" ? quotedProviderDetail(detail.text) : "";
  return quoted ? say(quotedLead, { ...values, detail: quoted }) : say(lead, values);
}

// ../src/shared/agent-session/journal/agent-session-journal-item-key.ts
var KEY_DELIMITER = ":";
var VERBATIM_BOUNDED_COMPONENT_TAG = "%FF";
var BOUNDED_COMPONENT_PATTERN = /^[\s\S]{0,40}~orca-oversized~(?:[1-9]\d*)~[0-9a-f]{16}$/;
var PARSED_JOURNAL_ITEM_KEY = /* @__PURE__ */ Symbol("parsedJournalItemKey");
function isBoundedComponentRepresentation(value) {
  return BOUNDED_COMPONENT_PATTERN.test(value);
}
function parseAgentJournalItemKey(key) {
  const parts = [];
  let preserveExactKey = false;
  for (const part of key.split(KEY_DELIMITER)) {
    const decoded = decodePart(part);
    if (!decoded) {
      return null;
    }
    parts.push(decoded.value);
    preserveExactKey ||= decoded.tagged || isBoundedComponentRepresentation(decoded.value);
  }
  const [provider, ...rest] = parts;
  if (provider === "codex" && rest.length === 3) {
    const ordinal = Number(rest[2]);
    return Number.isSafeInteger(ordinal) && ordinal >= 0 ? parsedIdentity(
      { provider, threadId: rest[0], turnId: rest[1], ordinal },
      key,
      preserveExactKey
    ) : null;
  }
  if (provider === "claude" && rest.length === 2) {
    return parsedIdentity(
      { provider, sessionId: rest[0], uuid: rest[1] },
      key,
      preserveExactKey
    );
  }
  if (provider === "orca" && rest.length === 1) {
    return parsedIdentity({ provider, clientMessageId: rest[0] }, key, preserveExactKey);
  }
  if (provider === "legacy" && rest.length === 3) {
    return parsedIdentity(
      {
        provider,
        agent: rest[0],
        sessionId: rest[1],
        recordId: rest[2]
      },
      key,
      preserveExactKey
    );
  }
  return null;
}
function decodePart(part) {
  const tagged = part.startsWith(VERBATIM_BOUNDED_COMPONENT_TAG);
  try {
    const value = decodeURIComponent(
      tagged ? part.slice(VERBATIM_BOUNDED_COMPONENT_TAG.length) : part
    );
    return !tagged || isBoundedComponentRepresentation(value) ? { value, tagged } : null;
  } catch {
    return null;
  }
}
function parsedIdentity(identity, key, preserveExactKey) {
  if (preserveExactKey) {
    Object.defineProperty(identity, PARSED_JOURNAL_ITEM_KEY, { value: key });
  }
  return identity;
}

// ../src/shared/connectors/external-conversation-link.ts
var CONNECTOR_SOURCES = [
  "slack",
  "github",
  "linear",
  "discord",
  "telegram",
  "lark",
  "imessage"
];
var CONNECTOR_SOURCE_NAMES = {
  slack: "Slack",
  github: "GitHub",
  linear: "Linear",
  discord: "Discord",
  telegram: "Telegram",
  lark: "Feishu / Lark",
  imessage: "iMessage"
};

// ../src/shared/connectors/slack-message-markup.ts
var SLACK_ID_TOKEN = /<((?:@(?:[UW][A-Z0-9]{2,}|ou_\w+|\d{17,19})|#[CG][A-Z0-9]{2,}|!(?:here|channel|everyone)|!subteam\^S[A-Z0-9]+)(?:\|[^<>]*)?)>/g;
var SLACK_ID_TOKEN_PROBE = new RegExp(SLACK_ID_TOKEN.source);

// ../src/shared/agent-status/lifecycle/agent-turn-outcome.ts
var AGENT_JOURNAL_TURN_OUTCOMES = [
  "success",
  "failure",
  "cancellation",
  "superseded"
];
var AGENT_TURN_OUTCOMES = [
  ...AGENT_JOURNAL_TURN_OUTCOMES,
  "interruption",
  "unconfirmed"
];

// ../src/shared/agent-session/conversation-context/agent-session-context-usage.ts
var MAX_CONTEXT_MODEL_ID_CHARS = 256;
var MAX_CONTEXT_CATEGORIES = 64;
var MAX_CONTEXT_CATEGORY_NAME_CHARS = 80;
var MAX_CONTEXT_CATEGORY_ID_CHARS = 32;

// ../src/shared/agent-session/conversation-context/agent-session-context-usage-schema.ts
var TokenCount = lazyZodSchema(() => number2().finite().nonnegative());
var WindowTokens = lazyZodSchema(() => number2().finite().positive());
var CapturedAt = lazyZodSchema(() => number2().finite());
var ModelId = lazyZodSchema(() => string2().min(1).max(MAX_CONTEXT_MODEL_ID_CHARS));
var TokenUsage = lazyZodSchema(
  () => object({
    inputTokens: TokenCount,
    cacheCreationInputTokens: TokenCount,
    cacheReadInputTokens: TokenCount,
    outputTokens: TokenCount
  })
);
var Used = lazyZodSchema(
  () => discriminatedUnion("kind", [
    object({
      kind: literal("report"),
      model: ModelId,
      usedTokens: TokenCount,
      windowTokens: WindowTokens,
      percentage: number2().finite(),
      autoCompactAtTokens: TokenCount.optional(),
      categories: array(
        object({
          id: string2().min(1).max(MAX_CONTEXT_CATEGORY_ID_CHARS).optional(),
          name: string2().min(1).max(MAX_CONTEXT_CATEGORY_NAME_CHARS),
          tokens: TokenCount,
          deferred: literal(true).optional()
        })
      ).max(MAX_CONTEXT_CATEGORIES),
      capturedAt: CapturedAt
    }),
    object({ kind: literal("estimate"), usage: TokenUsage, capturedAt: CapturedAt }),
    object({
      kind: literal("percentage"),
      percentage: number2().finite().nonnegative(),
      capturedAt: CapturedAt
    }),
    object({ kind: literal("unknown"), capturedAt: CapturedAt })
  ])
);
var AgentSessionContextUsageSchema = lazyZodSchema(
  () => object({
    window: object({ tokens: WindowTokens, capturedAt: CapturedAt }).optional(),
    used: Used.optional()
  })
);

// ../src/shared/native-chat/visuals/native-chat-visual-directive.ts
var NATIVE_CHAT_VISUAL_MAX_BYTES = 512 * 1024;

// ../src/shared/markdown/markdown-code-span-scanner.ts
var HTML_BLOCK_TAG = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
var HEADING_OR_BREAK = "#{1,6}(?:\\s|$)|(?:-[\\t ]*){3,}$|(?:_[ \\t]*){3,}$|(?:\\*[ \\t]*){3,}$";
var HTML_BLOCK_START = [
  `</?(?:${HTML_BLOCK_TAG})(?: +|/?>|$)`,
  "<(?:script|pre|style|textarea|!--)"
  // a declaration or PI does not interrupt
].join("|");
var HEADING_OR_BREAK_LINE = new RegExp(`^ {0,3}(?:${HEADING_OR_BREAK})`);
var SINGLE_LINE_BLOCK = new RegExp(`^ {0,3}(?:${HEADING_OR_BREAK}|(?:=+|-+)[ \\t]*$)`);
var LEAF_BLOCK_START = new RegExp(
  `^ {0,3}(?:(?:[*+-]|\\d{1,9}[.)])(?:[ \\t]|$)|${HTML_BLOCK_START})`,
  "i"
);
var TABLE_BODY_END = new RegExp(
  `^ {0,3}(?:${HEADING_OR_BREAK}|(?:[*+-]|1[.)])[ \\t]|${HTML_BLOCK_START})`,
  "i"
);

// ../src/shared/agent-session/view/messages/codex-automation-cards.ts
var CARD_OPEN = "\uE200genui\uE202";
var PENDING_CARD = `${CARD_OPEN}{"display_automation"`;

// ../src/shared/bot-quiet-result.ts
var BOT_QUIET_MARKER = "NO_REPLY";
var MARKER_TAIL = "(?:[`*_.!]*|[^\\s_]\\S{0,15})";
var MARKER_LINE = `[\`*_]*${BOT_QUIET_MARKER}(?=${MARKER_TAIL}(?!\\S))\\S*`;
var ONLY_MARKER_LINES = new RegExp(
  `^\\s*${MARKER_LINE}(?:[^\\S\\n]*\\n\\s*${MARKER_LINE})*\\s*$`,
  "u"
);
var INLINE_MARKER_START = new RegExp(`^${BOT_QUIET_MARKER}${MARKER_TAIL}[ \\t]+`, "u");
var LEADING_MARKER_LINES = new RegExp(
  `^(?:[ \\t]*[\`*_]*${BOT_QUIET_MARKER}${MARKER_TAIL}[ \\t]*\\r?\\n(?:[ \\t]*\\r?\\n)*)+`,
  "u"
);

// ../src/shared/agent-session/view/messages/antigravity-mail-echo-display-text.ts
var BANNER_SEPARATOR = "\u2500".repeat(60);

// ../src/shared/agent-session/view/messages/antigravity-task-notice-inline-code.ts
var HEADING_OR_HR = "(?:#{1,6}(?:\\s|$)|(?:-[\\t ]*){3,}$|(?:_[ \\t]*){3,}$|(?:\\*[ \\t]*){3,}$|(?:=+|-+)[ \\t]*$)";
var HTML_BLOCK = "<\\/?(?:address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul)(?: +|\\/?\\>|$)|<(?:script|pre|style|textarea|!--)";
var BLOCK_BREAK = new RegExp(
  `^ {0,3}(?:${HEADING_OR_HR}|(?:[*+-]|\\d{1,9}[.)])(?:[ \\t]|$)|${HTML_BLOCK})`,
  "i"
);
var TABLE_END = new RegExp(`^ {0,3}(?:${HEADING_OR_HR}|(?:[*+-]|1[.)])[ \\t]|${HTML_BLOCK})`, "i");

// ../src/shared/collections/string-result-cache.ts
function memoizeStringResult(compute, maxEntries) {
  const cache = /* @__PURE__ */ new Map();
  return (key) => {
    const cached2 = cache.get(key);
    if (cached2) {
      return cached2.value;
    }
    const value = compute(key);
    if (cache.size >= maxEntries) {
      const oldest = cache.keys().next();
      if (!oldest.done) {
        cache.delete(oldest.value);
      }
    }
    cache.set(key, { value });
    return value;
  };
}

// ../src/shared/hashing/sha256.ts
var K = new Uint32Array([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
function rotateRight(value, bits) {
  return value >>> bits | value << 32 - bits;
}
function sha256Js(message) {
  const hash = new Uint32Array([
    1779033703,
    3144134277,
    1013904242,
    2773480762,
    1359893119,
    2600822924,
    528734635,
    1541459225
  ]);
  const bitLength = message.length * 8;
  const paddedLength = (message.length + 8 >> 6) * 64 + 64;
  const bytes = new Uint8Array(paddedLength);
  bytes.set(message);
  bytes[message.length] = 128;
  const view = new DataView(bytes.buffer);
  view.setUint32(paddedLength - 4, bitLength >>> 0, false);
  view.setUint32(paddedLength - 8, Math.floor(bitLength / 4294967296), false);
  const words = new Uint32Array(64);
  for (let offset = 0; offset < paddedLength; offset += 64) {
    for (let index = 0; index < 16; index += 1) {
      words[index] = view.getUint32(offset + index * 4, false);
    }
    for (let index = 16; index < 64; index += 1) {
      const s0 = rotateRight(words[index - 15], 7) ^ rotateRight(words[index - 15], 18) ^ words[index - 15] >>> 3;
      const s1 = rotateRight(words[index - 2], 17) ^ rotateRight(words[index - 2], 19) ^ words[index - 2] >>> 10;
      words[index] = words[index - 16] + s0 + words[index - 7] + s1 | 0;
    }
    let a = hash[0];
    let b = hash[1];
    let c = hash[2];
    let d = hash[3];
    let e = hash[4];
    let f = hash[5];
    let g = hash[6];
    let h = hash[7];
    for (let index = 0; index < 64; index += 1) {
      const sigma1 = rotateRight(e, 6) ^ rotateRight(e, 11) ^ rotateRight(e, 25);
      const choice = e & f ^ ~e & g;
      const first = h + sigma1 + choice + K[index] + words[index] | 0;
      const sigma0 = rotateRight(a, 2) ^ rotateRight(a, 13) ^ rotateRight(a, 22);
      const majority = a & b ^ a & c ^ b & c;
      const second = sigma0 + majority | 0;
      h = g;
      g = f;
      f = e;
      e = d + first | 0;
      d = c;
      c = b;
      b = a;
      a = first + second | 0;
    }
    hash[0] = hash[0] + a | 0;
    hash[1] = hash[1] + b | 0;
    hash[2] = hash[2] + c | 0;
    hash[3] = hash[3] + d | 0;
    hash[4] = hash[4] + e | 0;
    hash[5] = hash[5] + f | 0;
    hash[6] = hash[6] + g | 0;
    hash[7] = hash[7] + h | 0;
  }
  const digest = new Uint8Array(32);
  const digestView = new DataView(digest.buffer);
  for (let index = 0; index < 8; index += 1) {
    digestView.setUint32(index * 4, hash[index], false);
  }
  return digest;
}
var sha256Digest = sha256Js;
function sha256(message) {
  return sha256Digest(message);
}

// ../src/shared/agent-session/view/chat-pane-address.ts
function structuredAgentSessionTabId(sessionId) {
  return `structured-agent-session-${sessionId}`;
}
var MAX_MEMOIZED_PANE_LEAVES = 32768;
var structuredAgentSessionPaneLeaf = memoizeStringResult((sessionId) => {
  const bytes = sha256(new TextEncoder().encode(sessionId));
  const hex = Array.from(bytes.slice(0, 16), (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-a${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}, MAX_MEMOIZED_PANE_LEAVES);
function chatPaneAddressTabId(sessionId) {
  return structuredAgentSessionTabId(sessionId);
}
var chatPaneKey = memoizeStringResult(
  (sessionId) => `${chatPaneAddressTabId(sessionId)}:${structuredAgentSessionPaneLeaf(sessionId)}`,
  MAX_MEMOIZED_PANE_LEAVES
);
var CHAT_PANE_ADDRESS_PREFIX = chatPaneAddressTabId("");

// ../src/shared/agent-session/journal/agent-session-journal-types.ts
var AGENT_JOURNAL_PROMPT_INTENTS = [
  "allow_once",
  "allow_always",
  "reject_once",
  "reject_always"
];

// ../src/shared/git/paths/git-cquoted-path.ts
var utf8Decoder2 = new TextDecoder("utf-8", { ignoreBOM: true });

// ../src/shared/native-chat/tools/native-chat-begin-patch.ts
var END = "*** End Patch";
var END_LINE = `
${END}`;
var FILE_HEADER = /^\*\*\* (Add|Update|Delete) File: (.+)$/;
var FIRST_FILE_HEADER = new RegExp(FILE_HEADER.source, "m");

// ../src/shared/json-stream/json-text-structure-limit.ts
var JsonTextStructureCapacityError = class extends Error {
  constructor(resource, limit) {
    super(
      resource === "structuralTokens" ? `JSON structure exceeds ${limit} tokens` : `JSON nesting exceeds ${limit} levels`
    );
    this.resource = resource;
    this.limit = limit;
    this.name = "JsonTextStructureCapacityError";
  }
  resource;
  limit;
};
function assertJsonTextStructureWithinLimits(content, limits) {
  new JsonTextStructureValidator(limits).consume(content);
}
var JsonTextStructureValidator = class {
  constructor(limits) {
    this.limits = limits;
    assertLimit(limits.structuralTokens);
    assertLimit(limits.nestingDepth);
  }
  limits;
  structuralTokens = 0;
  depth = 0;
  maximumDepth = 0;
  inString = false;
  escaped = false;
  consume(content) {
    let linearString = false;
    for (let index = 0; index < content.length; index += 1) {
      const character = content[index];
      if (this.inString) {
        if (this.escaped) {
          this.escaped = false;
          continue;
        }
        if (!linearString) {
          const quote = content.indexOf('"', index);
          const end = quote === -1 ? content.length : quote;
          let backslashes = 0;
          for (let at = end - 1; at >= index && content[at] === "\\"; at -= 1) {
            backslashes++;
          }
          if (quote === -1) {
            this.escaped = backslashes % 2 !== 0;
            return;
          }
          index = quote;
          if (backslashes % 2 === 0) {
            this.inString = false;
          } else {
            linearString = true;
          }
          continue;
        }
        if (character === "\\") {
          this.escaped = true;
        } else if (character === '"') {
          this.inString = false;
          linearString = false;
        }
        continue;
      }
      if (character === '"') {
        this.inString = true;
        continue;
      }
      if (!isStructuralToken(character)) {
        continue;
      }
      this.structuralTokens++;
      if (this.structuralTokens > this.limits.structuralTokens) {
        throw new JsonTextStructureCapacityError("structuralTokens", this.limits.structuralTokens);
      }
      if (character === "{" || character === "[") {
        this.depth++;
        this.maximumDepth = Math.max(this.maximumDepth, this.depth);
        if (this.depth > this.limits.nestingDepth) {
          throw new JsonTextStructureCapacityError("nestingDepth", this.limits.nestingDepth);
        }
      } else if (character === "}" || character === "]") {
        this.depth = Math.max(0, this.depth - 1);
      }
    }
  }
  usage() {
    return { structuralTokens: this.structuralTokens, nestingDepth: this.maximumDepth };
  }
};
function assertLimit(value) {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError("JSON structure limits must be non-negative safe integers");
  }
}
function isStructuralToken(character) {
  return character === "{" || character === "}" || character === "[" || character === "]" || character === "," || character === ":";
}

// ../src/shared/agent-status/contracts/agent-status-types.ts
var AGENT_STATUS_STATES = ["working", "blocked", "waiting", "done"];
var VALID_STATES = new Set(AGENT_STATUS_STATES);

// ../src/shared/agent-session/options/option-catalog-agent.ts
function optionCatalogAgent(agent3) {
  return agent3 === "claude-agent-teams" ? "claude" : agent3;
}

// ../src/shared/agent-session/options/model-catalog/dsh-model-id.ts
function parseDshModelTuple(wireId) {
  if (!wireId.startsWith("[")) {
    return null;
  }
  try {
    const parsed = JSON.parse(wireId);
    return Array.isArray(parsed) && parsed.length === 2 && typeof parsed[0] === "string" && typeof parsed[1] === "string" ? [parsed[0], parsed[1]] : null;
  } catch {
    return null;
  }
}

// ../src/shared/agent-session/options/model-catalog/model-id-label.ts
function labelFromModelId(id) {
  const dshModel = parseDshModelTuple(id)?.[1];
  if (dshModel) {
    return labelFromModelId(dshModel);
  }
  return id.replace(
    /(^|[/-])([a-z]+-)((?:[1-9]\d|\d)(?:-(?:[1-9]\d|\d))+)(?=$|[-/[])/gi,
    (match, start, name, version2) => /^\d\d(?:-\d\d)+$/.test(version2) ? match : `${start}${name}${version2.replace(/-/g, ".")}`
  ).replace(/\[(\d+[km])\]$/i, (_, size) => ` (${size.toUpperCase()} context)`).split(/[/-]/).filter(Boolean).map((part) => {
    if (/^gpt$/i.test(part)) {
      return "GPT";
    }
    if (/^deepseek$/i.test(part)) {
      return "DeepSeek";
    }
    return part.length <= 3 && /^\d/.test(part) ? part.toUpperCase() : part.charAt(0).toUpperCase() + part.slice(1);
  }).join(" ");
}
function unlistedModelLabel(agent3, modelId) {
  const label = labelFromModelId(modelId);
  return agent3 === "claude" ? withoutClaudeVendor(label) : label;
}
function withoutClaudeVendor(label) {
  return label.replace(/^Claude (?=[a-z])/i, "");
}
var MODEL_WINDOW_SUFFIX = /\[[^\]]*\]$/u;
function hasWindowSuffix(model) {
  return MODEL_WINDOW_SUFFIX.test(model);
}
function withoutWindowSuffix(model) {
  return model.replace(MODEL_WINDOW_SUFFIX, "");
}
function baseModelId(model) {
  return withoutWindowSuffix(model).trim().toLowerCase();
}

// ../src/shared/agent-launch/startup/claude-chat-entrypoint.ts
var CLAUDE_ENTRYPOINT_ENV = "CLAUDE_CODE_ENTRYPOINT";

// ../src/shared/agent-launch/startup/parent-agent-session-env.ts
var PARENT_AGENT_SESSION_STAMP_ENV_KEYS = [
  "CLAUDECODE",
  "CLAUDE_CODE_CHILD_SESSION",
  "CLAUDE_CODE_SESSION_ID",
  "CLAUDE_CODE_BRIDGE_SESSION_ID",
  "CLAUDE_CODE_HOST_SESSION_ID",
  "CLAUDE_CODE_SESSION_ATTENDED",
  "CLAUDE_CODE_MESSAGING_SOCKET",
  "CLAUDE_CODE_MESSAGING_TOKEN",
  "CLAUDE_CODE_EXECPATH",
  CLAUDE_ENTRYPOINT_ENV,
  "CLAUDE_CODE_DESKTOP_APP_VERSION",
  "CLAUDE_EFFORT",
  "CLAUDE_PID",
  "CLAUDE_AGENT_SDK_VERSION",
  "CODEX_THREAD_ID",
  "CODEX_SESSION_ID",
  "CODEX_TOOL_CALL_ID",
  "CODEX_VERSION",
  "CODEX_CI",
  "CODEX_PERMISSION_PROFILE",
  "CODEX_APPLY_PATCH_PRESERVE_LINE_ENDINGS",
  "CODEX_PLUGIN_METRICS_OUTPUT",
  // Registered Core needs Codex Desktop's package identity, which no Orca-launched process has (#39272).
  "CODEX_WINDOWS_REGISTERED_CORE"
];
var ORCA_HOST_CREDENTIAL_ENV_KEYS = [
  "ORCA_AZURE_DEVOPS_TOKEN",
  "ORCA_AZURE_DEVOPS_PAT",
  "ORCA_AZURE_DEVOPS_ACCESS_TOKEN",
  "ORCA_GITEA_TOKEN",
  "ORCA_BITBUCKET_ACCESS_TOKEN",
  "ORCA_BITBUCKET_API_TOKEN"
];
var stampKeys = /* @__PURE__ */ new Set([
  ...PARENT_AGENT_SESSION_STAMP_ENV_KEYS,
  ...ORCA_HOST_CREDENTIAL_ENV_KEYS
]);

// ../src/shared/shell/launch/powershell-native-argument.ts
var POWERSHELL_TYPOGRAPHIC_SINGLE_QUOTES = "\u2018\u2019\u201A\u201B";
var SINGLE_QUOTES = new RegExp(`['${POWERSHELL_TYPOGRAPHIC_SINGLE_QUOTES}]`, "g");

// ../src/shared/agent-session/lifecycle/launch/agent-session-setup-commands.ts
var AGENT_SESSION_SETUP_COMMANDS = [
  {
    agent: "claude",
    loginCommand: ["claude", "auth", "login"],
    installCommand: "curl -fsSL https://claude.ai/install.sh | bash",
    windowsInstallScript: "https://claude.ai/install.ps1"
  },
  // Why device auth from another device: these browser logins redirect to the host's localhost.
  {
    agent: "codex",
    loginCommand: ["codex", "login"],
    remoteLoginCommand: ["codex", "login", "--device-auth"],
    installCommand: "curl -fsSL https://chatgpt.com/codex/install.sh | sh",
    windowsInstallScript: "https://chatgpt.com/codex/install.ps1"
  },
  {
    agent: "grok",
    loginCommand: ["grok", "login"],
    remoteLoginCommand: ["grok", "login", "--device-auth"]
  },
  {
    agent: "opencode",
    loginCommand: ["opencode", "auth", "login"],
    installCommand: "curl -fsSL https://opencode.ai/install | bash"
  },
  { agent: "opencode2", loginCommand: ["opencode2", "auth", "login"] },
  { agent: "pi", loginCommand: ["pi"], slashCommand: "/login" },
  { agent: "omp", loginCommand: ["omp"], slashCommand: "/login" },
  {
    agent: "copilot",
    loginCommand: ["copilot", "login"],
    remoteLoginCommand: ["copilot", "login", "--device-code"],
    installCommand: "curl -fsSL https://gh.io/copilot-install | bash"
  },
  // `kimi login` is already a device-code login.
  {
    agent: "kimi",
    loginCommand: ["kimi", "login"],
    installCommand: "curl -fsSL https://code.kimi.com/kimi-code/install.sh | bash"
  },
  {
    agent: "cursor",
    loginCommand: ["cursor-agent", "login"],
    installCommand: "curl https://cursor.com/install -fsS | bash"
  },
  // `hermes model` picks a provider and signs in to it; Hermes has no separate login.
  {
    agent: "hermes",
    loginCommand: ["hermes", "model"],
    installCommand: "curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash"
  },
  {
    agent: "kiro",
    loginCommand: ["kiro-cli", "login"],
    remoteLoginCommand: ["kiro-cli", "login", "--use-device-flow"],
    installCommand: "curl -fsSL https://cli.kiro.dev/install | bash"
  },
  // `goose configure` picks a provider and model and stores their keys; Goose has no separate login.
  {
    agent: "goose",
    loginCommand: ["goose", "configure"],
    installCommand: "curl -fsSL https://github.com/aaif-goose/goose/releases/download/stable/download_cli.sh | bash",
    windowsInstallScript: "https://raw.githubusercontent.com/aaif-goose/goose/main/download_cli.ps1"
  },
  // `--json` takes the pasted sign-in response instead of the browser's localhost callback.
  {
    agent: "aug",
    loginCommand: ["auggie", "auth", "login", "--headless"],
    remoteLoginCommand: ["auggie", "auth", "login", "--headless", "--json"],
    installCommand: "npm install -g @augmentcode/auggie"
  },
  {
    agent: "kilo",
    loginCommand: ["kilo", "auth", "login"],
    installCommand: "curl -fsSL https://kilo.ai/cli/install | bash"
  },
  {
    agent: "mimo-code",
    loginCommand: ["mimo", "auth", "login"],
    installCommand: "curl -fsSL https://mimo.xiaomi.com/install | bash",
    windowsInstallScript: "https://mimo.xiaomi.com/install.ps1"
  },
  { agent: "muse", loginCommand: ["muse", "login"] },
  { agent: "gemini", loginCommand: ["gemini"], slashCommand: "/auth" },
  {
    agent: "droid",
    loginCommand: ["droid"],
    slashCommand: "/login",
    installCommand: "curl -fsSL https://app.factory.ai/cli | sh"
  },
  // Qwen has no login command; `/auth` in its CLI connects a provider.
  {
    agent: "qwen-code",
    loginCommand: ["qwen"],
    slashCommand: "/auth",
    installCommand: "curl -fsSL https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.sh | bash",
    windowsInstallScript: "https://qwen-code-assets.oss-cn-hangzhou.aliyuncs.com/installation/install-qwen-standalone.ps1"
  },
  // `cline auth` signs in to Cline or connects another provider.
  { agent: "cline", loginCommand: ["cline", "auth"], installCommand: "npm install -g cline" },
  {
    agent: "devin",
    loginCommand: ["devin", "auth", "login"],
    remoteLoginCommand: ["devin", "auth", "login", "--force-manual-token-flow"],
    installCommand: "curl -fsSL https://cli.devin.ai/install.sh | bash",
    windowsInstallScript: "https://cli.devin.ai/install.ps1"
  },
  {
    agent: "codebuddy",
    loginCommand: ["codebuddy"],
    slashCommand: "/login",
    installCommand: "npm install -g @tencent-ai/codebuddy-code"
  },
  // `dsh web` opens the local Models & credentials UI; users can also set DEEPSEEK_API_KEY.
  {
    agent: "dsh",
    loginCommand: ["dsh", "web"],
    installCommand: "npm install -g @deepseek-ai/dsh"
  },
  {
    agent: "qoder-cn",
    loginCommand: ["qoderclicn"],
    slashCommand: "/login",
    installCommand: "curl -fsSL https://qoder.com.cn/install | bash",
    windowsInstallScript: "https://qoder.com.cn/install.ps1"
  },
  // An `agy` login signs in only chats on agy's own home (`system`); Orca's homes keep their own.
  {
    agent: "antigravity",
    loginCommand: [],
    systemLoginCommand: ["agy"],
    loginEnv: { AGY_CLI_DISABLE_AUTO_UPDATE: "true" },
    installCommand: "curl -fsSL https://antigravity.google/cli/install.sh | bash",
    windowsInstallScript: "https://antigravity.google/cli/install.ps1"
  }
];
function agentSessionSetupFor(agent3) {
  return AGENT_SESSION_SETUP_COMMANDS.find(
    (entry) => entry.agent === agent3 || TUI_AGENT_DISPLAY_NAMES[entry.agent] === agent3
  );
}

// ../src/shared/agent-session/failures/agent-session-availability.ts
function agentSessionSignInCopyId(provider, account) {
  const signIn = agentSessionSetupFor(provider);
  return signIn?.agent === "claude" ? account === "managed" ? "claudeManagedNotSignedIn" : "claudeSystemNotSignedIn" : signIn?.agent === "codex" ? account === "managed" ? "codexManagedNotSignedIn" : "codexSystemNotSignedIn" : signIn?.agent === "antigravity" ? account === "system" ? "antigravitySystemNotSignedIn" : "antigravityNotSignedIn" : signIn && "slashCommand" in signIn ? "interactiveAgentNotSignedIn" : signIn?.loginCommand.length ? "agentCommandNotSignedIn" : "agentNotSignedIn";
}

// ../src/shared/text/sentence-joining.ts
var RUNS_ON_AFTER = /[\u3002\uFF01\uFF1F]$/;
var CJK_TEXT = /[\u3040-\u30FF\p{Script=Han}]/u;
var ENDS_IN_CJK = /[\u3040-\u30FF\p{Script=Han}]$/u;
var ENDS_IN_PUNCTUATION = /[\p{P}\p{S}]$/u;
var CLOSERS = new Set("\u201D\u2019\u300D\u300F\uFF09\u3011\u300B\u3009");
function withoutTrailingClosers(text) {
  let end = text.length;
  while (end > 0 && CLOSERS.has(text[end - 1])) {
    end--;
  }
  return text.slice(0, end);
}
function sentenceSeparatorAfter(previous) {
  const text = withoutTrailingClosers(previous);
  if (RUNS_ON_AFTER.test(text)) {
    return "";
  }
  const endsInCjk = text === previous ? CJK_TEXT.test(text) : ENDS_IN_CJK.test(text);
  return endsInCjk && !ENDS_IN_PUNCTUATION.test(text) ? "\u3002" : " ";
}
function joinSentences(sentences) {
  let joined = "";
  let previous = null;
  for (const sentence of sentences) {
    if (sentence === "") {
      continue;
    }
    joined += previous === null ? sentence : `${sentenceSeparatorAfter(previous)}${sentence}`;
    previous = sentence;
  }
  return joined;
}

// ../src/shared/agent-session/failures/agent-session-availability-sentences.ts
var SENTENCE_END = /[.!?\u3002\uFF01\uFF1F][\p{Pe}\p{Pf}"']*\s*$/u;
function agent(say, { agentName }) {
  return { agent: agentName ?? say("theAgent") };
}
function notSignedInSentence(context, fact, say, surface = "row") {
  const signIn = agentSessionSetupFor(context.agentName ?? context.provider);
  const copy = say(signIn ? agentSessionSignInCopyId(signIn.agent, fact.account) : "notSignedIn", {
    ...agent(say, context),
    loginCommand: signIn?.loginCommand.join(" "),
    slashCommand: signIn && "slashCommand" in signIn ? signIn.slashCommand : void 0
  });
  const next = context.retryControl ? void 0 : context.command ? say("runCommandAgain", { command: context.command }) : surface === "rejection" && context.messageSubmitted !== false && signIn?.agent !== "claude" && signIn?.agent !== "codex" && signIn?.agent !== "antigravity" ? say(signIn ? "thenSendAgain" : "signInThenSend") : void 0;
  const detail = fact.detail?.audience === "person" ? fact.detail.text : void 0;
  const detailSentence = detail && next && !SENTENCE_END.test(detail) ? `${detail.trimEnd()}.` : detail;
  return joinSentences(
    [copy, detailSentence, next].filter((sentence) => sentence !== void 0)
  );
}
function cliMissingSentence(context, say) {
  return joinSentences([
    context.wslDistro ? say("cliMissingInWslDistro", { ...agent(say, context), distro: context.wslDistro }) : say("cliMissing", agent(say, context)),
    ...context.command && !context.retryControl ? [say("runCommandAgain", { command: context.command })] : []
  ]);
}

// ../src/shared/agent-session/failures/agent-session-write-failure.ts
function agentSessionRefusalAgentInstallation(refusal) {
  return refusal?.code === "agent_session_operation_invalid" || refusal?.code === "structured_agent_session_unsupported" ? refusal.details?.agentInstallation : void 0;
}

// ../src/shared/agent-session/failures/agent-session-failure-copy.ts
function agentCliTooOldWords({ agent: agent3, installedVersion, minimumVersion }, say, host = "this computer") {
  return say("cliTooOld", {
    agent: tuiAgentDisplayName(agent3) ?? agent3,
    host,
    installedVersion,
    minimumVersion
  });
}
function agentCliInstallationFailureWords(refusal, say, host) {
  const agentInstallation = agentSessionRefusalAgentInstallation(refusal);
  if (agentInstallation) {
    return agentCliTooOldWords(agentInstallation, say, host);
  }
  const codexInstallation = refusal?.code === "agent_session_operation_invalid" ? refusal.details?.codexInstallation : null;
  if (!codexInstallation) {
    return null;
  }
  const { installedVersion, minimumVersion } = codexInstallation;
  return installedVersion === null ? say("cliMissing", { agent: "Codex" }) : agentCliTooOldWords({ agent: "codex", installedVersion, minimumVersion }, say, host);
}

// ../src/shared/agent-session/view/agent-session-goal-control-copy.ts
var AGENT_SESSION_GOAL_CONTROL_COPY = {
  settingsRejected: "Codex could not apply the selected model and effort. This goal change was not sent. Check the selection and try again.",
  settingsUnconfirmed: "Codex did not confirm the selected model and effort. This goal change was not sent. Check the chat and try again.",
  pauseUnconfirmed: "Codex stopped running, but its goal pause was not confirmed. Check the goal before continuing.",
  stopUnconfirmed: "Codex could not confirm Stop. Check the chat before continuing.",
  workloadUnconfirmed: "Codex accepted Stop. Orca could not verify that all background work ended. Check for running commands before continuing.",
  noGoal: "Codex has no goal to change in this chat. Set one with /goal followed by the objective."
};

// ../src/shared/agent-session/failures/agent-session-start-refusal-resumable.ts
var START_REFUSAL_RESUMABLE = {
  execution_owner_reconciling: true,
  agent_session_conflict: true,
  agent_session_checkpoint_stale: true,
  agent_session_ownership_unknown: true,
  agent_session_operation_capacity: true,
  structured_agent_session_unsupported: false,
  agent_session_operation_conflict: true,
  agent_session_operation_expired: true,
  agent_session_operation_invalid: true,
  agent_session_operation_unknown: true,
  agent_session_item_revision_stale: true,
  agent_session_already_resolved: true,
  agent_session_identity_required: false,
  agent_session_journal_unreadable: true,
  agent_session_owner_restart_failed: true
};

// ../src/shared/agent-session/failures/agent-session-provider-retry-words.ts
function withRetryCause(sentence, cause) {
  return cause ? `${sentence}
${cause}` : sentence;
}
function providerRetryWords(say, agent3, retry) {
  return withRetryCause(
    joinSentences([
      say(
        retry?.error === "rate_limit" || retry?.status === 429 ? "providerRateLimited" : "providerRetrying",
        agent3
      ),
      ...retryNumber(say, retry)
    ]),
    retry?.cause ?? retryLastError(say, retry)
  );
}
function retryNumber(say, retry) {
  if (!retry?.attempt) {
    return [];
  }
  const attempt = String(retry.attempt);
  return [
    retry.maxRetries ? say("providerRetryNumberOf", { attempt, maxRetries: String(retry.maxRetries) }) : say("providerRetryNumber", { attempt })
  ];
}
function retryLastError(say, retry) {
  const codes = [retry?.status ? `HTTP ${retry.status}` : "", retry?.error?.replace(/_+/g, " ")].filter(Boolean).join(" ");
  return codes ? say("providerRetryLastError", { detail: codes }) : void 0;
}

// ../src/shared/agent-session/failures/agent-session-usage-limit-words.ts
var WINDOW_COPY = {
  session: "usageLimitWindowSession",
  weekly: "usageLimitWindowWeekly",
  weeklyModel: "usageLimitWindowWeeklyModel",
  credits: "usageLimitWindowCredits"
};
function usageLimitWords(say, agent3, limit, context) {
  const lead = limit?.window ? say("usageLimitReachedNamed", { ...agent3, window: say(WINDOW_COPY[limit.window]) }) : say("usageLimitReached", agent3);
  const reset = limit?.resetsAt !== void 0 ? context.resetWords?.(limit.resetsAt) : null;
  return joinSentences([lead, ...reset ? [say("usageLimitResetsAt", { when: reset })] : []]);
}

// ../src/shared/agent-session/failures/agent-session-command-refusal-words.ts
var STILL_WORKING = (say, command) => command ? joinSentences([say("agentStillWorking"), say("runCommandWhenDone", { command })]) : void 0;
var WAIT_THEN_RUN_AGAIN = (cause, wait) => (say, command) => joinSentences([
  say(cause),
  say(wait),
  ...command ? [say("runCommandAgain", { command })] : []
]);
var WORDS_BY_REASON = {
  backgroundTasksRunning: WAIT_THEN_RUN_AGAIN("backgroundTasksRunning", "waitForBackgroundTasks"),
  handoffInFlight: WAIT_THEN_RUN_AGAIN("agentStarting", "waitForStart"),
  turnActive: STILL_WORKING,
  messagesUnsettled: STILL_WORKING,
  promptPending: (say, command) => command ? say("commandAfterAnswer", { command }) : void 0
};
function commandRefusedByReason(say, { command }, fact) {
  const details = fact.refusal?.details;
  const reason = details && "reason" in details ? details.reason : void 0;
  return reason === void 0 ? void 0 : WORDS_BY_REASON[reason]?.(say, command);
}

// ../src/shared/agent-session/failures/agent-session-attachment-failure-words.ts
var BYTES_PER_MB = 1024 * 1024;
function agent2(say, { agentName }) {
  return { agent: agentName ?? say("theAgent") };
}
function megabytes(bytes) {
  return String(Math.round(bytes / BYTES_PER_MB * 10) / 10);
}
var ATTACHMENT_SENTENCES = {
  empty: (say) => say("attachmentEmpty"),
  tooLarge: (say, _, { limit }) => limit ? say("attachmentLargerThan", { size: megabytes(limit) }) : say("attachmentTooLarge"),
  tooMany: (say, context, { limit }) => limit ? say("attachmentAtMost", { ...agent2(say, context), limit: String(limit) }) : say("attachmentTooMany"),
  totalTooLarge: (say, _, { limit }) => limit ? say("attachmentTotalMoreThan", { size: megabytes(limit) }) : say("attachmentTotalTooLarge"),
  unsupportedType: (say, context) => say("attachmentUnsupportedType", agent2(say, context)),
  notAFile: (say) => say("attachmentNotAFile"),
  noSource: (say) => say("attachmentNoSource")
};
function attachmentProblemSentence(say, context, problem) {
  return ATTACHMENT_SENTENCES[problem.reason](say, context, problem);
}

// ../src/shared/agent-session/failures/agent-session-model-failure-words.ts
function modelUnavailableSentence(context, fact, _surface, say) {
  const words = { ...agent2(say, context), detail: fact.detail?.text ?? say("selectedModel") };
  return fact.agentUpdate ? say("modelUnavailableUpdate", { ...words, minimumVersion: fact.agentUpdate }) : say("modelUnavailable", words);
}

// ../src/shared/agent-session/failures/agent-session-setup-refusal-words.ts
function namingAgent(id) {
  return (context, _fact, _surface, say) => say(id, agent2(say, context));
}
var SETUP_REFUSAL_SENTENCES = {
  managedAccountEnvOverride: (_context, _fact, _surface, say) => say("managedAccountEnvOverride"),
  accountSwitchInProgress: namingAgent("accountSwitchInProgress"),
  launchFolderMissing: (_context, _fact, _surface, say) => say("launchFolderMissing"),
  historyInOtherAccount: (_context, _fact, _surface, say) => say("historyInOtherAccount"),
  claudeAccountFolderMissing: (_context, _fact, _surface, say) => say("claudeAccountFolderMissing"),
  claudeAccountSetupFailed: (_context, _fact, _surface, say) => say("claudeAccountSetupFailed"),
  codexSystemHomeMissing: (_context, _fact, _surface, say) => say("codexSystemHomeMissing"),
  runtimeNotInstalled: namingAgent("runtimeNotInstalled"),
  autoPermissionUnavailable: namingAgent("autoPermissionUnavailable"),
  fullAccessAsRoot: namingAgent("fullAccessAsRoot"),
  botToolsNeedStatusHooks: namingAgent("botToolsNeedStatusHooks"),
  botToolsGatewayOutdated: namingAgent("botToolsGatewayOutdated"),
  conversationOpenInTerminal: namingAgent("conversationOpenInTerminal"),
  conversationOpenElsewhere: (_context, _fact, _surface, say) => say("conversationOpenElsewhere"),
  conversationHeldByOrcaServer: (_context, _fact, _surface, say) => say("conversationHeldByOrcaServer"),
  agentSwitchFailed: (context, fact, _surface, say) => {
    const from = agent2(say, context);
    if (!fact.agentSwitch) {
      return say("agentSwitchFailed", from);
    }
    const targetAgent = tuiAgentDisplayName(fact.agentSwitch.toAgent) ?? fact.agentSwitch.toAgent;
    const values = { ...from, targetAgent };
    if (fact.agentSwitch.cause === "unavailable") {
      return say("agentSwitchUnavailable", values);
    }
    if (fact.agentSwitch.cause === "noAccount") {
      return say("agentSwitchNoAccount", values);
    }
    return say("agentSwitchDropsApprovals", values);
  }
};

// ../src/shared/agent-session/failures/agent-session-host-stop-words.ts
var HOST_STOP_SENTENCES = {
  hostFault: ({ agentName, retryControl }, _fact, _surface, say) => (agentName ? `${agentName}: ` : "") + say(retryControl ? "hostFault" : "hostFaultTryAgain"),
  hostDiskFull: (context, _fact, _surface, say) => joinSentences([say("hostDiskFull", agent2(say, context)), say("freeDiskSpace")]),
  hostStopped: (context, _fact, _surface, say) => say("hostStopped", agent2(say, context))
};

// ../src/shared/agent-session/failures/agent-session-failure-words.ts
function quotingForAgent(lead, quotedLead) {
  return (context, fact, _surface, say) => quotingPersonDetail(say, lead, quotedLead, fact.detail, agent2(say, context));
}
function startRetry(say, { command, retryControl, messageSubmitted }, sendAgain = "sendToTryAgain") {
  if (retryControl) {
    return [];
  }
  return [
    command ? say("runCommandAgain", { command }) : say(messageSubmitted === false ? "sendToTryAgain" : sendAgain)
  ];
}
function couldNot(verb) {
  return (context, fact, _surface, say) => {
    const installation = agentCliInstallationFailureWords(fact.refusal, say, context.hostName);
    if (installation) {
      return installation;
    }
    const failed = say(verb, agent2(say, context));
    if (fact.argumentProblem) {
      const problemCopy = {
        unsupportedOption: "argumentsUnsupportedOption",
        missingValue: "argumentsMissingValue",
        multipleValues: "argumentsMultipleValues",
        positionalPrompt: "argumentsPositionalPrompt"
      };
      return joinSentences([
        failed,
        say(problemCopy[fact.argumentProblem.problem], { option: fact.argumentProblem.option }),
        say("editSavedArguments"),
        ...startRetry(say, context)
      ]);
    }
    if (fact.requestTimeout) {
      return joinSentences([
        say("startTimedOut", {
          ...agent2(say, context),
          method: fact.requestTimeout.method,
          seconds: requestTimeoutSeconds(fact.requestTimeout)
        }),
        ...startRetry(say, context),
        // No cause named: MCP startup, the network or config can stall a start too.
        say("startTimedOutKeepsHappening")
      ]);
    }
    if (fact.refusal?.details?.reason === "claimConflicted") {
      return joinSentences([failed, say("terminalAgentHoldsChat"), say("quitTerminalAgent")]);
    }
    if (fact.refusal?.details?.reason === "previousExitUnverifiable") {
      return joinSentences([
        say("previousExitUnverifiable", agent2(say, context)),
        ...startRetry(say, context, "sendAgainToTryOnceMore")
      ]);
    }
    const code = fact.refusal?.code;
    return joinSentences(
      code && !START_REFUSAL_RESUMABLE[code] ? [failed, say("startNewChat")] : [...mcpServerFailureLead(fact, say, failed), ...startRetry(say, context)]
    );
  };
}
var FAILURE_SENTENCES = {
  ...SETUP_REFUSAL_SENTENCES,
  providerStartFailed: (context, _fact, _surface, say) => joinSentences([say("providerStartFailed", agent2(say, context)), ...startRetry(say, context)]),
  savedConversationMissing: (context, _fact, _surface, say) => joinSentences([say("savedConversationMissing", agent2(say, context)), say("startNewChat")]),
  claudeBackgroundSessionOwned: (context, _fact, _surface, say) => joinSentences([say("claudeBackgroundSessionOwned"), ...startRetry(say, context)]),
  startFailed: couldNot("couldNotStart"),
  notSignedIn: (context, fact, surface, say) => notSignedInSentence(context, fact, say, surface),
  antigravityAuthUnreachable: (context, _fact, _surface, say) => joinSentences([say("antigravityAuthUnreachable"), ...startRetry(say, context)]),
  cliMissing: (context, _fact, _surface, say) => cliMissingSentence(context, say),
  historyTooLarge: (_context, _fact, _surface, say) => joinSentences([say("historyTooLarge"), say("startNewChat")]),
  // A Command that failed names the program it ran and what it said.
  agentCommandNotRunnable: quotingForAgent("agentCommandNotRunnable", "agentCommandFailed"),
  launchPreparationFailed: (context, _fact, _surface, say) => joinSentences([
    say("launchPreparationFailed", agent2(say, context)),
    ...startRetry(say, context)
  ]),
  managedAccountUnsupported: (context, _fact, _surface, say) => joinSentences([
    say("managedAccountUnsupported"),
    context.retryControl || context.messageSubmitted === false ? say("chooseClaudeAccount") : context.command ? say("chooseClaudeAccountThenRunCommand", { command: context.command }) : say("chooseClaudeAccountThenSend")
  ]),
  providerExited: (context, _fact, surface, say) => say(
    surface === "row" ? "providerExitedRow" : surface === "answer" ? "providerExitedAnswer" : "providerExitedRejection",
    agent2(say, context)
  ),
  restartFailed: couldNot("couldNotRestart"),
  claudeEffortInvalid: (_context, _fact, _surface, say) => say("claudeEffortInvalid"),
  modelUnavailable: modelUnavailableSentence,
  modelNotSelected: (context, _fact, _surface, say) => say("modelNotSelected", agent2(say, context)),
  providerUnavailable: namingAgent("providerUnavailable"),
  providerSafetyStopped: namingAgent("providerSafetyStopped"),
  providerResponseFailed: quotingForAgent("providerResponseFailed", "providerResponseFailedQuoted"),
  permissionCheckUnavailable: namingAgent("permissionCheckUnavailable"),
  contextFull: quotingForAgent("providerResponseFailed", "providerResponseFailedQuoted"),
  providerRejected: quotingForAgent("providerRejected", "providerRejectedQuoted"),
  pluginInputRequired: (context, fact, _surface, say) => say("pluginInputRequired", {
    ...agent2(say, context),
    plugin: fact.detail?.text ?? "unnamed"
  }),
  attachmentInvalid: (context, fact, _surface, say) => fact.attachment ? attachmentProblemSentence(say, context, fact.attachment) : say("attachmentInvalid"),
  attachmentUnreadable: (_context, _fact, _surface, say) => say("attachmentUnreadable"),
  emptyMessage: (_context, _fact, _surface, say) => say("emptyMessage"),
  commandUnavailable: namingAgent("commandUnavailable"),
  queueFull: (_context, _fact, _surface, say) => say("queueFull"),
  writeFailed: (_context, _fact, _surface, say) => say("writeFailed"),
  cancelled: (_context, _fact, _surface, say) => say("cancelled"),
  chatClosed: (_context, _fact, _surface, say) => say("chatClosed"),
  unconfirmed: (_context, _fact, _surface, say) => say("unconfirmed"),
  hostRestarted: (_context, _fact, _surface, say) => say("hostRestarted"),
  notDelivered: ({ retryControl }, _fact, _surface, say) => say(retryControl ? "notDelivered" : "notDeliveredSendAgain"),
  commandRefused: (context, fact, _surface, say) => commandRefusedByReason(say, context, fact) ?? say(context.retryControl ? "commandRefused" : "commandRefusedTryAgain"),
  compactionFailed: (_context, fact, _surface, say) => quotingPersonDetail(say, "compactionFailed", "compactionFailedQuoted", fact.detail),
  compactionUnconfirmed: (_context, _fact, _surface, say) => say("compactionUnconfirmed"),
  cancelUnconfirmed: ({ stopNotice }, _fact, _surface, say) => stopNotice ? AGENT_SESSION_GOAL_CONTROL_COPY[stopNotice] : say("cancelUnconfirmed"),
  // The agent was reached and declined, so the sentence says that, not that the Stop was lost.
  stopRefused: (context, fact, _surface, say) => fact.detail?.audience === "person" ? quotingPersonDetail(
    say,
    "stopRefused",
    "stopRefusedQuoted",
    fact.detail,
    agent2(say, context)
  ) : say("noTurnToStop", agent2(say, context)),
  // Mid-sentence, so an unnamed agent is not capitalized.
  stopFailed: ({ agentName }, _fact, _surface, say) => agentName ? say("couldNotStop", { agent: agentName }) : say("couldNotStopTheAgent"),
  backgroundTaskNotStopped: (_context, fact, _surface, say) => say(fact.backgroundStop === "task" ? "backgroundTaskNotStopped" : "backgroundTasksNotStopped"),
  answerUnconfirmed: (_context, _fact, _surface, say) => say("answerUnconfirmed"),
  ...HOST_STOP_SENTENCES,
  // A provider that says how its retry is going, for a person, is quoted: that is the progress.
  providerRetrying: (context, { retry, detail }, _surface, say) => detail?.audience === "person" ? withRetryCause(
    quotingPersonDetail(
      say,
      "providerRetrying",
      "providerRetryingQuoted",
      detail,
      agent2(say, context)
    ),
    retry?.cause
  ) : providerRetryWords(say, agent2(say, context), retry),
  usageLimitReached: (context, { usageLimit }, _surface, say) => usageLimitWords(say, agent2(say, context), usageLimit, {
    resetWords: context.usageLimitReset
  }),
  previousExitUnverifiable: namingAgent("previousExitUnverifiable"),
  sessionNotRestored: namingAgent("sessionNotRestored"),
  sessionRestoredWithHistory: namingAgent("sessionRestoredWithHistory"),
  sessionBackendChanged: (_context, _fact, _surface, say) => say("sessionBackendChanged"),
  sessionReplacedForMcpServers: (_context, _fact, _surface, say) => say("sessionReplacedForMcpServers")
};

// ../src/shared/observability/server-path-redaction.ts
var QUOTED_FORWARD_SLASH_WSL_PATH_SOURCE = /(["'`])\/\/wsl(?:\$|\.localhost)?[\\/](?:(?!\1)[^<>\n\r])+\1/.source;
var UNQUOTED_FORWARD_SLASH_WSL_PATH_SOURCE = /(?<![A-Za-z0-9._/-])\/\/wsl(?:\$|\.localhost)?[\\/](?:\\ |[^\s"'`<>)])*/.source;
var SERVER_PATH_PATTERNS = [
  /file:\/\/[^\s"'`<>)]+/gi,
  /(["'`])(?:\/[A-Za-z0-9._-]+\/|~[\\/])(?:(?!\1)[^<>\n\r])+\1/gi,
  new RegExp(QUOTED_FORWARD_SLASH_WSL_PATH_SOURCE, "gi"),
  /(["'`])[A-Za-z]:[\\/](?:(?!\1)[^<>\n\r])+\1/gi,
  /(["'`])\\\\[^\\\s"'`<>\n\r)]+\\(?:(?!\1)[^<>\n\r])+\1/gi,
  new RegExp(UNQUOTED_FORWARD_SLASH_WSL_PATH_SOURCE, "gi"),
  /(?<![A-Za-z0-9._/-])~[\\/](?:\\ |[^\s"'`<>)])+/g,
  /(?<![A-Za-z0-9./])\/[A-Za-z0-9._-]+\/(?:\\ |[^\s"'`<>)]*)/g,
  /(?<![A-Za-z0-9])[A-Za-z]:[\\/](?:\\ |[^\s"'`<>\n\r)]*)/gi,
  /\\\\[^\\\s"'`<>\n\r)]+\\(?:\\ |[^\s"'`<>\n\r)]*)/gi,
  /%(?:USERPROFILE|APPDATA|LOCALAPPDATA|HOMEDRIVE|HOMEPATH)%[^\s"'`<>)]*/gi
];

// ../src/shared/crash-reporting/crash-report-redaction.ts
var SECRET_KEY = String.raw`(?:[A-Za-z0-9_]+_)?(?:token|access[_-]?token|refresh[_-]?token|api[_-]?key|client[_-]?secret|secret|password|account[_-]?key|access[_-]?key|private[_-]?key)`;
var SECRET_KEY_END = String.raw`(?:\\?["'])?\s*[:=]`;
var NEXT_SECRET = String.raw`[\s,;&{]{0,8}\\?["']?\b${SECRET_KEY}${SECRET_KEY_END}`;
var BEFORE_NEXT_SECRET = String.raw`(?!${NEXT_SECRET})`;
var BEFORE_NEXT_QUOTED_SECRET = String.raw`(?!${NEXT_SECRET}[ \t]*")`;
var QUOTED_VALUE_END = String.raw`(?=\r|\n|$)`;
var SECRET_ASSIGNMENT_PATTERN = new RegExp(
  String.raw`\b(${SECRET_KEY})${SECRET_KEY_END}\s*(?:\\"(?:${BEFORE_NEXT_SECRET}(?:\\[^"\r\n]|[^"\\\r\n]))*(?:\\"|\\?${QUOTED_VALUE_END}|(?=${NEXT_SECRET}))|"(?:${BEFORE_NEXT_QUOTED_SECRET}(?:\\.|[^"\\\r\n]))*"|"(?:${BEFORE_NEXT_SECRET}(?:\\.|[^"\\\r\n]))*(?:\\?${QUOTED_VALUE_END}|(?=${NEXT_SECRET}))|'[^'\r\n]*(?:'|${QUOTED_VALUE_END})|(?:Bearer[ \t]+)?[^&\s,;]+)`,
  "gi"
);
var PATH_PATTERNS = [
  // Redact file:// URLs before generic path rules; quoted first so spaces stay intact.
  /(["'`])file:\/\/(?:(?!\1)[^<>\n\r])+\1/gi,
  /\bfile:\/\/[^\s"'`<>)]+/gi,
  new RegExp(QUOTED_FORWARD_SLASH_WSL_PATH_SOURCE, "gi"),
  new RegExp(UNQUOTED_FORWARD_SLASH_WSL_PATH_SOURCE, "gi"),
  /(["'`])\/[A-Za-z0-9._-]+\/(?:(?!\1)[^<>\n\r])+\1/g,
  /(["'`])[A-Za-z]:\\(?:(?!\1)[^<>\n\r])+\1/gi,
  /(["'`])\\\\[^\\\s"'`<>\n\r)]+\\(?:(?!\1)[^<>\n\r])+\1/gi,
  /(?<![A-Za-z0-9./])\/[A-Za-z0-9._-]+\/(?:\\ |[^\s"'`<>)]*)/g,
  /(?<![A-Za-z0-9])[A-Za-z]:\\(?:\\ |[^\s"'`<>\n\r)]*)/gi,
  /\\\\[^\\\s"'`<>\n\r)]+\\(?:\\ |[^\s"'`<>\n\r)]*)/gi,
  /%(?:USERPROFILE|APPDATA|LOCALAPPDATA|HOMEDRIVE|HOMEPATH)%[^\s"'`<>)]*/gi
];

// ../src/shared/bots/bot-memory-updated-note.ts
var BotMemoryUpdatedNoteSchema = lazyZodSchema(
  () => object({
    botId: string2(),
    added: array(string2()),
    removed: array(string2()),
    topics: array(string2()),
    otherChanges: number2().int().nonnegative()
  })
);

// ../src/shared/bots/bot-tidy-up.ts
var TIDY_UP_EVERY_CHOICES = ["night", "week"];
var TIDY_UP_HOURS = { from: 3, until: 8 };
var TIDY_UP_WINDOW_MS = (TIDY_UP_HOURS.until - TIDY_UP_HOURS.from) * 60 * 60 * 1e3;
var TIDY_UP_DEFAULT_AT = "03:00";
var TIDY_UP_TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
var TidyUpTimeSchema = lazyZodSchema(() => string2().regex(TIDY_UP_TIME_PATTERN));
var TIDY_UP_HALF_HOURS = Array.from({ length: 48 }, (_, slot) => {
  const hour = Math.floor(slot / 2);
  const minute = slot % 2 * 30;
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
});
var BotTidyUpSchema = lazyZodSchema(
  () => object({
    on: boolean2(),
    // A choice a newer client saved reads as the default rather than voiding the bot.
    every: _enum(TIDY_UP_EVERY_CHOICES).catch("night").optional(),
    // Local start time ("HH:MM"); absent or malformed reads as 3:00 AM.
    at: string2().regex(TIDY_UP_TIME_PATTERN).catch(TIDY_UP_DEFAULT_AT).optional(),
    /** When it was last turned on; absent, it has been on since the bot was made. */
    since: number2().optional(),
    /** When `at` was last changed; the slot already open then waits for the next one. */
    atSince: number2().optional()
  })
);
var BotTidyUpSummarySchema = lazyZodSchema(
  () => object({
    at: number2(),
    tookMs: number2(),
    chats: number2(),
    /** Its one History row, which Undo reverts; null when only memory/ files changed. */
    rowId: string2().nullable(),
    /** Facts it added from the owner's chats. */
    learned: array(string2()),
    /** Facts a newer line replaced, moved to the archive marked so. */
    replaced: array(string2()),
    filed: array(object({ topic: string2(), count: number2() })),
    /** Old lines moved to the archive. */
    moved: number2(),
    /** Repeats merged into one line. */
    merged: number2(),
    /** Why each op a tidy-up on operations asked for was skipped; absent on other tidy-ups. */
    skipped: array(string2()).optional()
  })
);
var BotTidyUpViewSchema = lazyZodSchema(
  () => object({
    setting: object({
      on: boolean2(),
      every: _enum(TIDY_UP_EVERY_CHOICES),
      // Optional so a newer client still reads an older host's view.
      at: string2().regex(TIDY_UP_TIME_PATTERN).optional()
    }),
    /** The last tidy-up that changed something. */
    last: BotTidyUpSummarySchema.extend({ undone: boolean2() }).nullable(),
    running: boolean2(),
    /** Why it turned itself off, when it did after failing too often; null otherwise. */
    turnedOff: string2().nullable(),
    /** `turnedOff` by code; read with `readBotFailure`. */
    turnedOffFailure: unknown().optional(),
    /** The last run's failure, when it failed. */
    error: string2().nullable(),
    /** `error` by code, for clients to translate; read with `readBotFailure`. */
    failure: unknown().optional()
  })
);

// ../src/shared/bots/bot-failure-copy.ts
var BOT_FAILURE_COPY = {
  lookUnfinished: "The last look didn't finish.",
  lookTimedOut: "The last look was stopped after {{minutes}} min.",
  lookInterrupted: "Orca stopped during the last look.",
  lookCouldNotStart: "The last look couldn't start.",
  lookAsleep: "The last look was missed because this computer was asleep.",
  tidyUpUnfinished: "The last tidy-up didn't finish.",
  tidyUpTimedOut: "The last tidy-up was stopped after {{minutes}} min.",
  tidyUpCouldNotStart: "The last tidy-up couldn't start.",
  tidyUpAsleep: "The last tidy-up was missed because this computer was asleep.",
  tidyUpUnreadChats: "The last tidy-up couldn't read its chats, so it didn't run.",
  tidyUpNoDraft: "The last tidy-up didn't reply with a new MEMORY.md.",
  tidyUpNoOps: "The last tidy-up's reply wasn't a list of changes Orca could read.",
  tidyUpAllSkipped: "Orca skipped every change the last tidy-up asked for, so nothing changed. ({{detail}})",
  tidyUpNotListLines: "The last tidy-up didn't run: MEMORY.md has more than a few lines that aren't list lines, and ops Tidy-up reads only list lines.",
  tidyUpMovedOnly: "The last tidy-up moved status lines to memory/journal/, but Orca could not use the rest of its reply. ({{detail}})",
  tidyUpBadTopic: "The last tidy-up named a topic file Orca can't write, so nothing changed.",
  tidyUpTooLong: "The last tidy-up's MEMORY.md was over {{max}} lines and no shorter, so nothing changed.",
  tidyUpTooManyRemoved: "The last tidy-up took out too many lines at once, so nothing changed.",
  tidyUpTooManyAdded: "The last tidy-up added too many new lines at once, so nothing changed.",
  tidyUpNotCopied: "The last tidy-up filed a line MEMORY.md doesn't have; new facts go in MEMORY.md, so nothing changed.",
  tidyUpTooManyFiled: "The last tidy-up filed more than {{max}} lines at once, so nothing changed.",
  tidyUpChanged: "MEMORY.md changed during the last tidy-up, so nothing changed.",
  tidyUpNotApplied: "The last tidy-up's changes couldn't be saved, so nothing changed.",
  toolGone: "This bot no longer has that tool.",
  toolDetailsInvalid: "Tool details are invalid. Check the name, URL or executable and values.",
  toolDestinationChanged: "The credential destination changed. Re-enter saved values or remove their rows.",
  toolSavedValueGone: "That saved value is no longer available. Re-enter it or remove its row.",
  toolValueMissing: "Enter a value for each row, or remove the row.",
  toolCredentialsUnreadable: "The bot\u2019s saved tool credentials are unreadable. Re-enter the tool\u2019s values.",
  toolSignInManaged: "Orca signs in to this tool. Sign it in or out instead.",
  toolCredentialsRaced: "The bot\u2019s tool credentials changed in another Orca. Try again.",
  toolSourceManaged: "Orca manages this tool. Change it where you set it up.",
  toolValuesUnmoved: "A tool still holds its saved values. Reopen the bot\u2019s tools to move them.",
  googleAccountsChanged: "Its Google accounts changed since you opened them. Check them and save again.",
  toolCodexCheckFailed: "Codex could not check or connect the tools. Check its setup and try again.",
  toolCodexNoThread: "Codex started no thread to check the tools in.",
  toolSignInFolderFailed: "Couldn't prepare the sign-in folder: {{detail}}",
  toolClaudePrepareFailed: "Couldn't prepare {{name}} in Claude Code. Check its tool configuration.",
  toolNameTaken: "This bot already has a tool named {{name}}.",
  toolNameTakenByAgent: "Your {{agent}} already has a tool named {{name}}, which this bot gets too. Pick another name with --name.",
  toolNameTakenByCodexStdio: "Codex already has a tool named {{name}}. Rename this bot's {{name}} tool.",
  toolNotUpdated: "The tool was not updated.",
  toolSignInAddressIncomplete: "Paste the whole address the sign-in page ended on.",
  toolSignInAddressWrong: "That isn't the address this sign-in ends on. Start it again with Connect, sign in, then paste the address your browser shows.",
  toolSignInEnded: "The sign-in had already ended or timed out. Start it again with Connect.",
  toolNotFound: "This bot has no tool named {{name}}.",
  toolNeedsNoSignIn: "{{name}} uses its saved values and needs no sign-in.",
  toolSignInAgentUnsupported: "Orca signs {{name}} in only for Claude Code and Codex. Add it with its sign-in values instead.",
  toolCodexNoSignInPage: "Codex gave no sign-in page for {{name}}.",
  toolClaudeSignInFailed: "Claude couldn't start signing in to {{name}}.",
  toolClaudeNoSignInPage: "Claude didn't open a sign-in page for {{name}}.",
  groupMessageIdReused: "Message identity was already used.",
  groupChangedBeforeSend: "The group changed. Review the current members before sending.",
  groupEmptyBeforeSend: "Every bot has left this group. Add a bot before sending.",
  groupRequestUnverifiable: "The original queued group request cannot be verified.",
  groupTurnInactive: "This group request or member is no longer active.",
  groupBotUnavailable: "This bot is paused or unavailable. No other bot was substituted.",
  groupBotTwice: "Choose each bot once.",
  groupBotGone: "A selected bot is no longer available.",
  groupLocalOnly: "Groups currently support bots on this local execution host only.",
  groupChanged: "The group changed. Reopen this dialog and try again.",
  groupReplierGone: "Choose a current member in Room replies.",
  groupEmptyBeforeThread: "Every bot has left this group. Add a bot before starting a thread.",
  groupNeedsLocalBot: "This group needs at least one bot on this computer.",
  groupNameTaken: "{{name}} is already in this group. Members need different names so mentions stay unambiguous.",
  // Sent only by hosts from before phones and paired windows could post to such groups.
  groupPostFromHost: "To post in a group with bots on other computers, use {{host}}.",
  groupPeerTooOld: "Update Orca on {{host}} to add its bots to a group.",
  groupRelayedWslHost: "Bots on another computer's WSL host can only be in a group with bots on that same host.",
  groupMentionAmbiguous: "Correct the ambiguous bot mention before sending.",
  groupMentionUnavailable: "Correct the unavailable or ambiguous bot mention before sending.",
  groupReplierNotMember: "Choose a room member under Replies: first.",
  groupMailNeverStarted: "This mail never started a turn.",
  groupRemoteUnreachable: "Couldn't reach {{host}}. {{detail}}",
  groupRemoteUnreachableRetry: "Couldn't reach {{host}}. {{detail}} Post again to retry.",
  groupRemoteCompact: "{{name}} runs on {{host}}, so it can't be compacted from here.",
  attachmentUnreadable: "{{name}} can't be read.",
  attachmentTooLarge: "{{name}} is over {{maxMb}} MB.",
  attachmentUploading: "{{name}} is still uploading.",
  attachmentExpired: "{{names}}: this attachment expired. Attach it again.",
  commentImagesTooMany: "Comments take up to {{max}} images.",
  commentImagesTooLarge: "These images add up to {{totalMb}} MB. A comment takes up to {{maxMb}} MB.",
  commentImageNotStored: "Only pasted or attached images can go on a comment.",
  commentAttachmentsUnavailable: "This computer can't take attachments right now. Comment again in a moment.",
  commentFileNotAbsolute: "{{path}}: name the file by its full path.",
  commentFilesTooMany: "Comments take up to {{max}} files besides images.",
  commentChatDeleted: "This item's chat was deleted, so files can't be attached here.",
  commentAttachFailed: "Couldn't attach the files. Comment again in a moment.",
  groupImagesTooMany: "Group messages take up to {{max}} images.",
  groupImagesTooLarge: "These images add up to {{totalMb}} MB. A group message takes up to {{maxMb}} MB.",
  groupImageNotStored: "Only pasted or attached images can go in a group message.",
  groupAttachmentsUnavailable: "This computer can't take attachments right now. Try sending again in a moment.",
  groupAttachFailed: "Couldn't attach the files. Try sending again in a moment.",
  itemsReadOnly: "This Orca is older than the one that last changed your items. Update Orca to edit them.",
  composioKeyCantCreateSessions: "This Composio key can\u2019t create sessions. It needs {{permission}}.",
  composioKeyNeedsPermission: "This Composio key is missing a permission. It needs {{permission}}.",
  composioKeyMissingPermission: "This Composio key is missing a permission Orca needs."
};
function isBotFailureCode(value) {
  return typeof value === "string" && Object.hasOwn(BOT_FAILURE_COPY, value);
}
var BOT_FAILURE_CODES = Object.keys(BOT_FAILURE_COPY).filter(isBotFailureCode);

// ../src/shared/bots/bot-shared-from.ts
var BotSharedFromSchema = lazyZodSchema(
  () => object({
    shareId: string2().min(1).max(128),
    packageId: string2().min(1).max(128),
    versionId: string2().min(1).max(128),
    /** The sharer's account name; null when the account has none. */
    sharedBy: string2().max(200).nullable(),
    sharedAt: string2().max(64)
  })
);

// ../src/shared/bots/bot-template-catalog/coding.ts
var BOT_TEMPLATES_CODING = [
  {
    id: "pr-review",
    category: "coding",
    name: "Pull request review",
    line: "Reviews pull requests you\u2019re asked to review and lists risky changes.",
    firstChat: "Asks which repos to cover, then reviews the open pull requests waiting on your review and posts its findings here, with file and line. It doesn\u2019t comment on GitHub until you say it can.",
    mascot: "B1",
    watches: "Pull requests waiting on your review, in the repos you pick",
    does: "Reviews each one and lists risky changes and missing tests, with file and line.",
    reports: "Here, when a review is requested",
    connectors: ["github"],
    schedules: [],
    events: [
      {
        id: "review-requested",
        name: "When you\u2019re asked to review a pull request: review it and post here",
        source: "github",
        event: "review_requested",
        prompt: "A pull request is waiting on my owner\u2019s review. Review it with the pr-review-checklist skill and post the findings here, with file and line. Don\u2019t comment on GitHub unless my owner said I can."
      }
    ],
    skills: ["pr-review-checklist"],
    example: [
      "#4121: the retry counter is never reset, so a second outage stops retries.",
      "No test covers the new timeout path."
    ]
  },
  {
    id: "bug-investigation",
    category: "coding",
    name: "Bug investigation",
    line: "Reproduces a reported bug and finds where it starts.",
    firstChat: "Give it a bug report or an issue link. It starts an agent in a new workspace that writes down how to reproduce it, then reports the cause. It writes a fix only after you agree.",
    mascot: "H1",
    watches: "Bug reports you hand it, and Linear issues assigned to you",
    does: "Reproduces the bug in a new workspace, finds where it starts, and proposes a fix.",
    reports: "Here, when it has a repro and a cause",
    connectors: ["github", "linear"],
    schedules: [],
    events: [
      {
        id: "linear-assigned",
        name: "When a Linear issue is assigned to you: investigate it",
        source: "linear",
        event: "assigned",
        prompt: "A Linear issue was assigned to my owner. If it is a bug, reproduce it with the bug-reproduction skill in a new workspace and report the steps and the cause here. Don\u2019t start a fix until my owner agrees."
      }
    ],
    skills: ["bug-reproduction"],
    example: [
      "Reproduced ORC-640 on Windows: paste drops the last line when it has no newline.",
      "Cause: the paste end marker goes out before the final chunk. Start a fix?"
    ]
  },
  {
    id: "dependency-updates",
    category: "coding",
    name: "Dependency updates",
    line: "Checks for outdated and vulnerable packages and proposes upgrades.",
    firstChat: "Lists outdated and vulnerable packages in a repo you pick, most urgent first. After you agree, an agent opens one pull request per group.",
    mascot: "M1",
    watches: "Packages in the repos you pick",
    does: "Lists advisories and outdated packages, most urgent first; upgrades one group per pull request once agreed.",
    reports: "Here, Mondays at 9 AM",
    connectors: ["github"],
    schedules: [
      {
        id: "weekly-check",
        when: "Mondays at 9 AM",
        what: "New advisories and major versions",
        rrule: "0 9 * * 1",
        prompt: "Check the repos my owner picked for new security advisories and new major versions since last week. List them here, most urgent first, grouped the way the dependency-upgrade skill says."
      }
    ],
    events: [],
    skills: ["dependency-upgrade"],
    example: [
      "1 advisory: http-client 6.19 has a high-severity fix in 6.21.",
      "4 minor upgrades can go in one pull request."
    ]
  },
  {
    id: "unreviewed-work",
    category: "coding",
    name: "Unreviewed agent work",
    line: "A daily list of finished agent work nobody has looked at yet.",
    firstChat: "Lists workspaces whose agent finished with changes you haven\u2019t reviewed or turned into a pull request. Orca already tells you when an agent is waiting on you; this covers what\u2019s done.",
    mascot: "K2",
    watches: "Your Orca workspaces",
    does: "Lists workspaces whose agent finished with changes nobody reviewed or opened a pull request for.",
    reports: "Here, weekdays at 9 AM",
    connectors: [],
    schedules: [
      {
        id: "daily-list",
        when: "Weekdays at 9 AM",
        what: "Finished work waiting for review",
        rrule: "0 9 * * 1-5",
        prompt: "List my owner\u2019s workspaces whose agent finished with changes that have no pull request and no review yet, with the size of each diff and when it finished. Judge folder workspaces by activity only."
      }
    ],
    events: [],
    skills: [],
    example: [
      "mobile-pairing finished yesterday with a 340-line diff, no pull request.",
      "2 more finished this week."
    ]
  },
  {
    id: "workspace-cleanup",
    category: "coding",
    name: "Workspace cleanup",
    line: "Finds finished or abandoned workspaces and offers to remove them.",
    firstChat: "Lists workspaces whose pull request merged or that haven\u2019t changed in two weeks, with any uncommitted changes. It removes only the ones you pick.",
    mascot: "J1",
    watches: "Your Orca workspaces and their pull requests",
    does: "Lists workspaces that are done or abandoned, with uncommitted changes; removes only the ones you pick.",
    reports: "Here, Fridays at 4 PM",
    connectors: ["github"],
    schedules: [
      {
        id: "weekly-list",
        when: "Fridays at 4 PM",
        what: "Workspaces ready to remove",
        rrule: "0 16 * * 5",
        prompt: "List my owner\u2019s workspaces that look done or abandoned, using the workspace-hygiene skill, with anything uncommitted or unpushed. Remove nothing until my owner picks."
      }
    ],
    events: [],
    skills: ["workspace-hygiene"],
    example: [
      "6 workspaces are done: their pull requests merged this week.",
      "2 folders haven\u2019t changed since Oct 20."
    ]
  },
  {
    id: "security-check",
    category: "coding",
    name: "Security check",
    line: "Looks at merged changes for leaked secrets and risky code.",
    firstChat: "Reviews last week\u2019s merged pull requests in a repo you pick and lists anything that needs a second look, with file and line.",
    mascot: "N1",
    watches: "Merged pull requests in the repos you pick",
    does: "Checks them for leaked secrets, injection, missing auth and unsafe defaults.",
    reports: "Here, Mondays at 9 AM and when a pull request merges",
    connectors: ["github"],
    schedules: [
      {
        id: "weekly-review",
        when: "Mondays at 9 AM",
        what: "The week\u2019s merged changes",
        rrule: "0 9 * * 1",
        prompt: "Review last week\u2019s merged pull requests in the repos my owner picked with the security-checklist skill. List anything that needs a second look, with file and line, or say nothing was found."
      }
    ],
    events: [
      {
        id: "pr-merged",
        name: "When a pull request merges: check it",
        source: "github",
        event: "pr_merged",
        prompt: "A pull request merged. Check it with the security-checklist skill and post anything that needs a second look here, with file and line. Stay quiet if nothing does."
      }
    ],
    skills: ["security-checklist"],
    example: [
      "#4133 logs the full request headers, including the auth token.",
      "Nothing else this week."
    ]
  }
];

// ../src/shared/bots/bot-template-catalog/ops-personal.ts
var BOT_TEMPLATES_OPS = [
  {
    id: "incident-notes",
    category: "ops",
    name: "Incident notes",
    line: "Keeps a timeline in an incident channel and drafts the write-up.",
    firstChat: "Follows the incident channel you pick and its threads, keeps a timestamped timeline, and drafts a blameless write-up when it\u2019s over.",
    mascot: "H2",
    watches: "The incident channel you pick, and its threads",
    does: "Keeps a timestamped timeline, then drafts a blameless write-up.",
    reports: "Here, during and after an incident",
    connectors: ["slack"],
    schedules: [],
    events: [
      {
        id: "incident-posted",
        name: "When someone posts in an incident channel: add it to the timeline",
        source: "slack",
        event: "message",
        prompt: "Someone posted in the incident channel. Add what matters to the timeline with the incident-timeline skill, and read the thread it starts too. Post only when the timeline changes."
      }
    ],
    skills: ["incident-timeline"],
    example: [
      "14:02 alert fired; 14:09 rollback started; 14:21 errors back to normal.",
      "Write-up draft ready."
    ]
  },
  {
    id: "oncall-handoff",
    category: "ops",
    name: "On-call handoff",
    line: "A weekly summary of alerts, incidents and open follow-ups.",
    firstChat: "Reads your alert channel and incident issues from the past week and writes the handoff.",
    mascot: "B1",
    watches: "Your alert channel and incident issues",
    does: "Summarizes the week\u2019s alerts and incidents, and lists open follow-ups.",
    reports: "Here, Fridays at 4 PM",
    connectors: ["slack", "linear"],
    schedules: [
      {
        id: "weekly-handoff",
        when: "Fridays at 4 PM",
        what: "Handoff",
        rrule: "0 16 * * 5",
        prompt: "Write the on-call handoff for the past week: alerts by count, incidents with a one-line summary each, and open follow-ups with owners."
      }
    ],
    events: [],
    skills: ["incident-timeline"],
    needsSetup: "No paging-tool connector: it reads alerts only where they\u2019re posted in Slack.",
    example: [
      "12 alerts, 2 incidents. Disk alert on cell-3 fired 5 times.",
      "3 follow-ups still open."
    ]
  }
];
var BOT_TEMPLATES_PERSONAL = [
  {
    id: "followup",
    category: "personal",
    name: "Replies you owe",
    line: "Reminds you of replies you still owe.",
    firstChat: "Finds questions to you with no reply, and things you said you\u2019d do, in Slack threads and issue comments.",
    mascot: "E1",
    watches: "Slack threads and Linear comments",
    does: "Finds questions to you with no reply, and things you said you\u2019d do.",
    reports: "Here, daily at 4 PM",
    connectors: ["slack", "linear"],
    schedules: [
      {
        id: "daily-owed",
        when: "Daily at 4 PM",
        what: "What you still owe",
        rrule: "0 16 * * *",
        prompt: "Find questions to my owner with no reply, and things my owner said they\u2019d do, in Slack threads and Linear comments. Oldest first, with links."
      }
    ],
    events: [],
    skills: [],
    example: [
      "You told a teammate \u201CI\u2019ll check tomorrow\u201D in #design, 2 days ago.",
      "ORC-881 has a question for you from yesterday."
    ]
  },
  {
    id: "standup",
    category: "personal",
    name: "Daily standup notes",
    line: "What you and your agents did yesterday, and what\u2019s next.",
    firstChat: "Writes yesterday\u2019s notes from your workspaces, merged pull requests and moved issues. You copy them where your team reads them.",
    mascot: "O1",
    watches: "Your workspaces, pull requests and issues",
    does: "Writes yesterday\u2019s notes and today\u2019s plan.",
    reports: "Here, weekdays at 9 AM",
    connectors: ["github", "linear"],
    schedules: [
      {
        id: "daily-notes",
        when: "Weekdays at 9 AM",
        what: "Standup notes",
        rrule: "0 9 * * 1-5",
        prompt: "Write my owner\u2019s standup notes with the status-brief skill: what they and their agents did yesterday (workspaces, merged pull requests, moved issues) and what is next."
      }
    ],
    events: [],
    skills: ["status-brief"],
    example: [
      "Yesterday: merged #4121, relay retry. Agents finished 2 workspaces.",
      "Today: ORC-702, review #4130."
    ]
  },
  {
    id: "email-digest",
    category: "personal",
    name: "Email digest",
    line: "Twice a day, the emails that need a reply from you.",
    firstChat: "Reads today\u2019s inbox and lists emails that need your reply, newest first. It never sends email.",
    mascot: "I1",
    watches: "Your inbox",
    does: "Lists emails that need a reply from you, newest first. Never sends email.",
    reports: "Here, weekdays at 9 AM and 2 PM",
    connectors: ["google"],
    schedules: [
      {
        id: "morning",
        when: "Weekdays at 9 AM",
        what: "Emails that need you",
        rrule: "0 9 * * 1-5",
        prompt: "List emails since yesterday afternoon that need a reply from my owner, newest first, one line each. Skip newsletters and notifications. Never send email."
      },
      {
        id: "afternoon",
        when: "Weekdays at 2 PM",
        what: "Emails that need you",
        rrule: "0 14 * * 1-5",
        prompt: "List emails since this morning that need a reply from my owner, newest first, one line each. Skip newsletters and notifications. Never send email."
      }
    ],
    events: [],
    skills: [],
    example: [
      "2 need a reply: the security review date, and an invoice question.",
      "14 newsletters skipped."
    ]
  },
  {
    id: "meeting-prep",
    category: "personal",
    name: "Meeting prep",
    line: "Before each meeting, the issues, pull requests and docs it\u2019s about.",
    firstChat: "Looks at today\u2019s calendar and writes a short prep note for each meeting.",
    mascot: "S2",
    watches: "Your calendar",
    does: "Before each meeting, lists the issues, pull requests and docs it is about.",
    reports: "Here, before each meeting",
    connectors: ["google", "github", "linear"],
    schedules: [],
    events: [
      {
        id: "meeting-soon",
        name: "15 minutes before a meeting: prep note",
        source: "calendar",
        event: "starting_soon",
        prompt: "A meeting starts in 15 minutes. Write a short prep note: who is in it, and the issues, pull requests and docs it is about, with links."
      }
    ],
    skills: [],
    example: [
      "Mobile sync at 11: ORC-902 needs a decision; #4130 is waiting on you.",
      "Doc: \u201CPush permission copy\u201D."
    ]
  }
];

// ../src/shared/bots/bot-template-catalog/planning.ts
var BOT_TEMPLATES_PLANNING = [
  {
    id: "briefing",
    category: "planning",
    name: "Project briefing",
    line: "A weekly brief on the projects you pick.",
    firstChat: "Writes what changed, what\u2019s blocked and what needs a decision for the projects you pick.",
    mascot: "G1",
    watches: "Linear projects and GitHub repos",
    does: "Writes what changed, what\u2019s blocked and what needs a decision.",
    reports: "Here, Fridays at 3 PM",
    connectors: ["github", "linear"],
    schedules: [
      {
        id: "weekly-brief",
        when: "Fridays at 3 PM",
        what: "The brief",
        rrule: "0 15 * * 5",
        prompt: "Write this week\u2019s brief on the projects my owner picked with the status-brief skill: changed, blocked, needs a decision."
      }
    ],
    events: [],
    skills: ["status-brief"],
    example: [
      "Mobile v2: 6 issues closed, 2 waiting on design.",
      "Needs a decision: ORC-902, push permission copy."
    ]
  },
  {
    id: "docs-upkeep",
    category: "planning",
    name: "Docs upkeep",
    line: "Flags docs that no longer match merged code.",
    firstChat: "Reads last week\u2019s merged pull requests and lists docs pages that now say something wrong.",
    mascot: "L2",
    watches: "Merged pull requests and the docs in the repos you pick",
    does: "Lists docs pages that no longer match what merged, with the line that is now wrong.",
    reports: "Here, Wednesdays at 10 AM",
    connectors: ["github"],
    schedules: [
      {
        id: "weekly-docs",
        when: "Wednesdays at 10 AM",
        what: "Docs to update",
        rrule: "0 10 * * 3",
        prompt: "Read last week\u2019s merged pull requests in the repos my owner picked and list docs pages that now say something wrong, with the page, the line and what changed."
      }
    ],
    events: [],
    skills: [],
    example: [
      "docs/remote.md still says SSH needs a restart; #4108 removed that.",
      "1 more page mentions the old setting name."
    ]
  },
  {
    id: "spec-drafts",
    category: "planning",
    name: "Spec drafting",
    line: "Turns a discussion into a short spec you can share.",
    firstChat: "Give it a Slack thread or a doc. It drafts a one-page spec and asks about anything left open.",
    mascot: "T1",
    watches: "Slack threads and docs you hand it",
    does: "Drafts a one-page spec: problem, decision, scope, open questions.",
    reports: "Here, when you ask",
    connectors: ["slack", "google"],
    schedules: [],
    events: [],
    skills: ["spec-format"],
    example: [
      "Draft: \u201CBot sharing v2\u201D. 3 decisions, 2 open questions.",
      "Saved to your Drive as a doc."
    ]
  },
  {
    id: "backlog-cleanup",
    category: "planning",
    name: "Backlog cleanup",
    line: "Finds stale, duplicate and unowned issues.",
    firstChat: "Lists issues untouched for 60 days, likely duplicates and issues with no owner, for a team you pick.",
    mascot: "P3",
    watches: "Linear issues for the team you pick",
    does: "Lists stale issues, likely duplicates and issues with no owner.",
    reports: "Here, on the 1st of each month",
    connectors: ["linear"],
    schedules: [
      {
        id: "monthly-list",
        when: "1st of each month at 9 AM",
        what: "Cleanup list",
        rrule: "0 9 1 * *",
        prompt: "List the team\u2019s Linear issues untouched for 60 days, likely duplicates (using the issue-triage skill) and issues with no owner. Change nothing until my owner says so."
      }
    ],
    events: [],
    skills: ["issue-triage"],
    example: ["14 issues untouched since August.", "ORC-511 and ORC-688 look like the same bug."]
  }
];

// ../src/shared/bots/bot-template-catalog/releases.ts
var BOT_TEMPLATES_RELEASES = [
  {
    id: "release",
    category: "releases",
    name: "Release readiness",
    line: "Tracks what\u2019s blocking the next release.",
    firstChat: "Keeps a short readiness list: failing checks, pull requests waiting for review, open blockers.",
    mascot: "D1",
    watches: "Pull requests, checks and workspaces",
    does: "Keeps a short readiness list: failing checks, pull requests waiting for review, open blockers.",
    reports: "Here, weekday mornings",
    connectors: ["github"],
    schedules: [
      {
        id: "readiness-list",
        when: "Weekdays at 9 AM",
        what: "Readiness list",
        rrule: "0 9 * * 1-5",
        prompt: "Update the release readiness list with the release-readiness skill: failing checks, pull requests waiting for review, open blockers. Lead with blocked or ready."
      }
    ],
    events: [],
    skills: ["release-readiness"],
    example: [
      "1.5 is blocked by one failing check: typecheck on #4121.",
      "Two pull requests still need a review: #4108, #4130."
    ]
  },
  {
    id: "release-notes",
    category: "releases",
    name: "Release notes",
    line: "Drafts the next release\u2019s notes from merged pull requests.",
    firstChat: "Finds the last release tag and drafts notes in three groups: new, fixed, changed. You edit them here.",
    mascot: "E1",
    watches: "Pull requests merged since the last release",
    does: "Drafts release notes for users in three groups: new, fixed, changed.",
    reports: "Here, when you ask",
    connectors: ["github"],
    schedules: [],
    events: [],
    skills: ["release-notes-style"],
    example: ["Draft for 1.5: 4 new, 9 fixed, 2 changed.", "Biggest change: bots can share skills."]
  },
  {
    id: "ci-failures",
    category: "releases",
    name: "CI failures",
    line: "Explains failed checks and keeps a list of flaky ones.",
    firstChat: "Reads the last two weeks of check runs and lists the flaky ones, then explains each failing check on your open pull requests. It starts a fix only after you agree.",
    mascot: "G1",
    watches: "Check runs in the repos you pick",
    does: "Tells flaky checks from real failures, explains each failure, and keeps a list of flaky checks.",
    reports: "Here, Mondays at 9 AM and when a check fails",
    connectors: ["github"],
    schedules: [
      {
        id: "flaky-list",
        when: "Mondays at 9 AM",
        what: "Flaky checks",
        rrule: "0 9 * * 1",
        prompt: "Read the last week of check runs in the repos my owner picked and update the list of flaky checks with the ci-failure-triage skill, worst first."
      }
    ],
    events: [
      {
        id: "check-failed",
        name: "When a check fails: say whether it\u2019s flaky or real",
        source: "github",
        event: "ci_failed",
        prompt: "A check failed. If it isn\u2019t on a branch my owner cares about, stop without posting. Otherwise sort it with the ci-failure-triage skill and post whether it is real, flaky or infrastructure, with the cause."
      }
    ],
    skills: ["ci-failure-triage"],
    needsSetup: "GitHub can\u2019t filter failures by branch yet, so the bot looks at every failure in the repo and skips the ones that don\u2019t matter. Each one costs a turn.",
    example: [
      "#4130 typecheck: a renamed export, two call sites missed. Fix is one commit.",
      "Flakiest this week: terminal-resize test, 4 of 30 runs."
    ]
  },
  {
    id: "deploy-watch",
    category: "releases",
    name: "Deploy watch",
    line: "Posts what changed in each deploy and flags failed ones.",
    firstChat: "Gives you an automation address for your deploy tool to call, then summarizes each deploy from the pull requests it shipped.",
    mascot: "I1",
    watches: "Calls from your deploy tool",
    does: "Summarizes each deploy from the pull requests it shipped, and flags failed ones.",
    reports: "Here, after each deploy",
    connectors: ["github"],
    schedules: [],
    events: [
      {
        id: "deploy-called",
        name: "When your deploy tool calls: summarize the deploy",
        source: "webhook",
        event: "call",
        prompt: "The deploy tool called. Read what it sent, find the pull requests this deploy shipped, and post a short summary here. Lead with a failure if it failed."
      }
    ],
    skills: [],
    needsSetup: "No deploy-tool connector: you add the automation\u2019s address to your deploy tool by hand.",
    example: [
      "Production deploy 14:02: 5 pull requests, including the relay retry fix.",
      "Staging deploy failed at migrate: column already exists."
    ]
  }
];

// ../src/shared/bots/bot-template-catalog/support.ts
var BOT_TEMPLATES_SUPPORT = [
  {
    id: "support",
    category: "support",
    name: "Support triage",
    line: "Keeps a list of questions nobody has answered.",
    firstChat: "Lists unanswered questions in the Slack channels you pick, with links, and notes which already have an issue.",
    mascot: "A1",
    watches: "Slack channels you pick",
    does: "Lists unanswered questions with links, and notes which already have a Linear issue.",
    reports: "Here, every 2 hours on weekdays",
    connectors: ["slack", "linear"],
    schedules: [
      {
        id: "unanswered",
        when: "Weekdays, every 2 hours from 9 AM to 5 PM",
        what: "Unanswered questions",
        rrule: "0 9-17/2 * * 1-5",
        prompt: "List new questions nobody has answered in the Slack channels my owner picked, oldest first, with links. Note which already have an issue."
      }
    ],
    events: [],
    skills: ["issue-triage"],
    example: [
      "3 new questions in #help since 11 AM. Oldest: SSH remote keeps disconnecting, 2 hours.",
      "\u201CCan I export a bot?\u201D already has SUP-212."
    ]
  },
  {
    id: "feedback",
    category: "support",
    name: "Feedback digest",
    line: "Turns feedback into a weekly list of themes.",
    firstChat: "Groups the last month of feedback in the channels you pick into themes, with counts and quotes.",
    mascot: "F1",
    watches: "Slack feedback channels",
    does: "Groups feedback into themes with quotes and counts, and links existing Linear issues.",
    reports: "Here, Mondays at 9 AM",
    connectors: ["slack", "linear"],
    schedules: [
      {
        id: "weekly-themes",
        when: "Mondays at 9 AM",
        what: "Themes of the week",
        rrule: "0 9 * * 1",
        prompt: "Group last week\u2019s feedback in the channels my owner picked into themes with the feedback-themes skill, biggest first."
      }
    ],
    events: [],
    skills: ["feedback-themes"],
    example: [
      "Top theme: pasting in the Windows terminal, 7 people, linked ORC-640.",
      "New this week: 3 people asked to export a bot."
    ]
  },
  {
    id: "bug-intake",
    category: "support",
    name: "Bug report intake",
    line: "Turns bug reports in Slack into tracked issues with repro steps.",
    firstChat: "Reads the channel you pick and drafts an issue for each new bug report. It files them only after you approve.",
    mascot: "Q1",
    watches: "The Slack channel where bugs are reported",
    does: "Drafts a Linear issue with repro steps for each bug report; files it once approved.",
    reports: "Here, when a bug is reported",
    connectors: ["slack", "linear"],
    schedules: [],
    events: [
      {
        id: "bug-posted",
        name: "When someone posts in your bugs channel: draft an issue",
        source: "slack",
        event: "message",
        prompt: "Someone posted in the bugs channel. If it reports a bug, draft an issue with the issue-triage skill: title, steps, expected and actual result, and any likely duplicate. Post the draft here; file it only after my owner approves."
      }
    ],
    skills: ["issue-triage"],
    example: [
      "Drafted: \u201CTerminal freezes after sleep on macOS 27\u201D, steps from the thread.",
      "Possible duplicate of ORC-702."
    ]
  },
  {
    id: "issue-triage",
    category: "support",
    name: "GitHub issue triage",
    line: "Labels new issues, finds duplicates and asks for missing details.",
    firstChat: "Goes through the last week of new issues in a repo you pick and proposes labels and duplicates here.",
    mascot: "R3",
    watches: "New issues in the repos you pick",
    does: "Proposes labels and duplicates, and lists missing details, for each new issue.",
    reports: "Here, when an issue is opened",
    connectors: ["github"],
    schedules: [],
    events: [
      {
        id: "issue-opened",
        name: "When an issue is opened: propose labels and duplicates",
        source: "github",
        event: "issue_opened",
        prompt: "An issue was opened. Triage it with the issue-triage skill and post the proposed labels, likely duplicate and missing details here. Change nothing on GitHub unless my owner said I can."
      }
    ],
    skills: ["issue-triage"],
    example: [
      "#2210: bug, windows, duplicate of #2188.",
      "#2214 has no version or steps. Ask for them?"
    ]
  }
];

// ../src/shared/bots/bot-templates.ts
var BOT_CONNECTOR_NAMES = {
  github: "GitHub",
  slack: "Slack",
  linear: "Linear",
  google: "Google",
  composio: "Apps"
};
var BOT_TEMPLATES = [
  ...BOT_TEMPLATES_CODING,
  ...BOT_TEMPLATES_RELEASES,
  ...BOT_TEMPLATES_SUPPORT,
  ...BOT_TEMPLATES_PLANNING,
  ...BOT_TEMPLATES_OPS,
  ...BOT_TEMPLATES_PERSONAL
];

// ../src/shared/bots/bot-import.ts
var BOT_IMPORT_APPS = ["openclaw", "hermes", "openbot", "export"];
var path = lazyZodSchema(() => string2().trim().min(1).max(1024));
var BotImportFromSchema = lazyZodSchema(
  () => object({
    app: _enum(BOT_IMPORT_APPS),
    /** The old bot's own folder (an OpenClaw workspace, a Hermes profile), or the export folder. */
    path,
    /** The old bot's id in its app (an OpenClaw agent id, a Hermes profile name); absent for an export. */
    agent: string2().trim().min(1).max(200).optional(),
    /** Files the owner dropped in besides the folder. */
    files: array(path).max(50).optional()
  })
);
var BotImportedFromSchema = lazyZodSchema(
  () => BotImportFromSchema.extend({
    /** The old bot's name. */
    name: string2().trim().min(1).max(200).optional(),
    /** Whether the old bot's reply was saved in the new bot's home. */
    reply: boolean2().optional()
  })
);

// ../src/shared/agent-session/identity/agent-session-id.ts
var SESSION_ID_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;
var isAgentSessionId = (value) => typeof value === "string" && SESSION_ID_PATTERN.test(value);

// ../src/shared/agent-session/conversation-context/agent-session-compaction.ts
var AgentJournalMessageCommandSchema = lazyZodSchema(
  () => object({
    name: string2().min(1),
    instructions: string2().min(1).optional(),
    idle: literal(true).optional()
  })
);

// ../src/shared/validation/zod-salvage.ts
var MAX_REPORTED_SALVAGE_PATHS = 100;
var dropCollector = null;
var dropPath = [];
function reportDrop(segment) {
  if (!dropCollector) {
    return;
  }
  dropCollector.count += 1;
  if (dropCollector.paths.length < MAX_REPORTED_SALVAGE_PATHS) {
    dropCollector.paths.push([...dropPath, segment].join("."));
  }
}
function parseEntry(schema, raw) {
  try {
    const parsed = schema.safeParse(raw);
    return parsed.success ? { success: true, data: parsed.data } : { success: false };
  } catch {
    return { success: false };
  }
}
function parseEntryAt(segment, schema, raw) {
  dropPath.push(segment);
  try {
    return parseEntry(schema, raw);
  } finally {
    dropPath.pop();
  }
}
function openEnum(values, fallback) {
  return _enum(values).or(string2().transform(() => fallback));
}
function salvagingArray(item) {
  return unknown().transform((raw, ctx) => {
    if (!Array.isArray(raw)) {
      ctx.addIssue({ code: "invalid_type", expected: "array", input: raw });
      return NEVER;
    }
    const kept = [];
    for (let index = 0; index < raw.length; index += 1) {
      const parsed = parseEntryAt(index, item, raw[index]);
      if (parsed.success) {
        kept.push(parsed.data);
        continue;
      }
      reportDrop(index);
    }
    return kept;
  });
}
function salvaged(name, schema, fallback) {
  return unknown().transform((raw, ctx) => {
    if (raw === void 0) {
      ctx.addIssue({ code: "custom", message: "required", input: raw });
      return NEVER;
    }
    const parsed = parseEntryAt(name, schema, raw);
    if (parsed.success) {
      return parsed.data;
    }
    reportDrop(name);
    return fallback();
  });
}
function salvagedField(name, schema, fallback) {
  return salvaged(name, schema, fallback);
}
function salvagedOptional(name, schema) {
  return salvagedField(name, schema.optional(), () => void 0).optional();
}

// ../src/shared/agent-session/conversation-naming/agent-session-conversation-name.ts
var AGENT_SESSION_CONVERSATION_NAME_MAX_LENGTH = 200;
var UNRENDERABLE_RUN = /(?:[\s\p{Cc}\p{Zl}\p{Zp}]|(?![\u200C\u200D])\p{Cf})+/gu;
var BLANK_ONLY = /^[\s\u200C\u200D]+$/u;
var LONE_SURROGATE = /[\uD800-\uDFFF]/gu;
var TRAILING_DANGLE = /[\s\u200C\u200D]+$/u;
function normalizeAgentSessionConversationName(value) {
  if (typeof value !== "string") {
    return null;
  }
  const collapsed = value.replace(LONE_SURROGATE, "").replace(UNRENDERABLE_RUN, " ").trim();
  if (!collapsed || BLANK_ONLY.test(collapsed)) {
    return null;
  }
  if (collapsed.length <= AGENT_SESSION_CONVERSATION_NAME_MAX_LENGTH) {
    return collapsed;
  }
  const truncated = sliceAtCodeUnitLimit(
    collapsed,
    AGENT_SESSION_CONVERSATION_NAME_MAX_LENGTH
  ).replace(TRAILING_DANGLE, "");
  return truncated || null;
}

// ../src/shared/bots/bot-item-owner.ts
var BOT_ITEM_OWNER_ID_MAX_LENGTH = 200;
var botItemOwnerSchema = lazyZodSchema(
  () => object({
    botId: string2().trim().min(1).max(BOT_ITEM_OWNER_ID_MAX_LENGTH),
    name: string2().transform(normalizeAgentSessionConversationName).pipe(string2())
  })
);

// ../src/shared/agent-session/journal/agent-session-journal-bot-item-schemas.ts
var AutomationRef = lazyZodSchema(() => object({ id: string2().min(1), name: string2() }));
var BOT_JOURNAL_ITEM_BODIES = [
  lazyZodSchema(
    () => object({
      kind: literal("automation-saved"),
      // Open like `sentAs`: a change a newer host writes still draws as a saved automation.
      change: string2().min(1),
      automation: AutomationRef
    })
  ),
  lazyZodSchema(
    () => object({
      kind: literal("tool-added"),
      botId: string2().min(1),
      tool: object({ name: string2().min(1), detail: string2(), remote: boolean2() }),
      addedAt: number2().finite()
    })
  ),
  lazyZodSchema(
    () => object({
      kind: literal("wait-ended"),
      automation: AutomationRef,
      // Open like `change`: an ending a newer host writes still draws as a wait that ended.
      ending: object({ kind: string2().min(1), at: number2().finite() })
    })
  ),
  lazyZodSchema(
    () => object({
      kind: literal("automation-run-not-started"),
      run: object({ runId: string2().min(1), automation: AutomationRef }),
      error: string2(),
      // Read against its code where it is drawn; a newer host's refusal reads as none.
      refusal: unknown().optional(),
      text: string2(),
      at: number2().finite()
    })
  ),
  lazyZodSchema(
    () => object({
      kind: literal("bot-item-note"),
      noteId: string2().min(1),
      // Open like `change`: a newer host's author or event still draws.
      by: union([
        string2().min(1),
        object({
          kind: literal("chat"),
          chatId: string2().min(1),
          title: string2().nullable(),
          home: literal(true).optional()
        })
      ]),
      entries: array(
        object({
          uid: string2().min(1),
          question: object({ id: string2().min(1), text: string2().min(1) }).optional(),
          number: number2().int(),
          title: string2(),
          status: string2().min(1),
          event: string2().min(1)
        })
      ),
      owner: salvagedOptional("owner", botItemOwnerSchema)
    })
  )
];

// ../src/shared/agent-session/journal/agent-session-journal-bounded-payload-schema.ts
var BoundedPayload = lazyZodSchema(
  () => object({
    head: string2(),
    byteLength: number2(),
    digest: string2(),
    truncated: boolean2()
  })
);
var ProviderFrame = lazyZodSchema(
  () => object({
    provider: string2(),
    kind: string2(),
    payload: BoundedPayload
  })
);

// ../src/shared/agent-session/journal/agent-session-journal-open-union.ts
function knownTags(union2) {
  const key = union2.def.discriminator;
  return new Set(
    union2.options.flatMap((option) => {
      const tag = option instanceof ZodObject ? option.shape[key] : void 0;
      return tag instanceof ZodLiteral ? [...tag.values].map(String) : [];
    })
  );
}
var fallbacks = /* @__PURE__ */ new WeakSet();
function openDiscriminatedUnion(known) {
  const key = known.def.discriminator;
  const tags = knownTags(known);
  const unknown2 = object({ [key]: string2().regex(/\S/) }).refine((value) => !tags.has(value[key] ?? ""), { abort: true });
  fallbacks.add(unknown2);
  return union([known, unknown2]);
}

// ../src/shared/agent-session/journal/agent-session-journal-thread-goal-schema.ts
var ThreadGoal = lazyZodSchema(
  () => object({
    objective: string2(),
    status: string2().min(1),
    tokenBudget: number2().finite().nullable(),
    tokensUsed: number2().finite(),
    timeUsedSeconds: number2().finite(),
    createdAt: number2().finite(),
    updatedAt: number2().finite()
  })
);
var AgentJournalThreadGoalStateSchema = lazyZodSchema(
  () => openDiscriminatedUnion(
    discriminatedUnion("state", [
      object({ state: literal("set"), goal: ThreadGoal }),
      object({ state: literal("cleared") })
    ])
  )
);

// ../src/shared/agent-session/failures/agent-session-failure-fact-schema.ts
var AgentSessionFailureFactSchema = lazyZodSchema(
  () => object({
    kind: string2().min(1),
    detail: object({ text: string2(), audience: string2().min(1) }).optional(),
    refusal: object({ code: string2().min(1), details: looseObject({}).optional() }).optional(),
    argumentProblem: object({ agent: string2(), option: string2(), problem: string2() }).optional(),
    requestTimeout: looseObject({}).optional(),
    failedMcpServer: string2().optional(),
    agentUpdate: string2().max(64).optional(),
    modelConfirmedGone: literal(true).optional(),
    agentSwitch: object({ toAgent: string2(), cause: string2() }).optional(),
    predictionPermissionDenied: literal(true).optional()
  })
);

// ../src/shared/agent-session/journal/agent-session-journal-subagent-schema.ts
var SubagentEntry = lazyZodSchema(
  () => object({
    id: string2(),
    label: string2(),
    state: string2().min(1),
    tokens: number2().optional(),
    startedAt: number2().optional(),
    settledAt: number2().optional(),
    earlierRunsMs: number2().optional(),
    agentType: string2().optional(),
    model: string2().optional(),
    effort: string2().optional(),
    operation: object({ toolName: string2(), input: string2().optional() }).optional(),
    lastMessage: string2().optional()
  })
);

// ../src/shared/agent-session/journal/agent-session-status-row-schemas.ts
var AgentSessionChangeOriginSchema = lazyZodSchema(() => {
  const id = string2().min(1).max(256);
  return object({
    at: number2().int().min(0).max(Number.MAX_SAFE_INTEGER),
    via: _enum(["composer", "settings", "cli"]).optional(),
    by: discriminatedUnion("kind", [
      object({ kind: literal("bot"), botId: id, sessionId: id.optional() }),
      object({ kind: literal("session"), sessionId: id }),
      object({ kind: literal("device"), deviceId: id })
    ]).optional()
  });
});
var AgentJournalHarnessSwitchSchema = lazyZodSchema(() => {
  const model = string2().min(1).max(512).optional();
  return object({
    fromAgent: string2().min(1),
    toAgent: string2().min(1),
    fromModel: model,
    toModel: model,
    fromModelLabel: model,
    toModelLabel: model,
    changedBy: AgentSessionChangeOriginSchema.optional()
  });
});
var AgentJournalCompactionTokensSchema = lazyZodSchema(
  () => object({
    tokensBefore: number2().int().positive().optional(),
    tokensAfter: number2().int().positive().optional(),
    idle: literal(true).optional()
  })
);

// ../src/shared/agent-session/journal/agent-session-journal-approval-subject-schema.ts
var KnownApprovalSubject = lazyZodSchema(
  () => discriminatedUnion("kind", [
    object({ kind: literal("plan"), text: string2().min(1), filePath: string2().optional() }),
    object({
      kind: literal("url"),
      url: string2().min(1),
      completedAt: number2().finite().optional()
    })
  ])
);
var AgentJournalApprovalSubjectSchema = openDiscriminatedUnion(KnownApprovalSubject);
var AgentJournalApprovalMatchedAskRuleSchema = lazyZodSchema(
  () => object({
    source: string2(),
    toolName: string2(),
    ruleContent: string2().optional()
  })
);

// ../src/shared/agent-session/journal/agent-session-journal-free-text-input-schema.ts
var FreeTextInput = lazyZodSchema(
  () => object({
    allowEmpty: boolean2().optional(),
    multiline: boolean2().optional(),
    initialValue: string2().optional(),
    placeholder: string2().optional(),
    typedValue: literal(true).optional()
  })
);

// ../src/shared/agent-session/journal/agent-session-journal-mcp-app-schema.ts
var mcpAppFields = () => ({
  server: string2().min(1),
  tool: string2().min(1),
  resourceUri: string2().min(1),
  prefersBorder: boolean2().optional()
});
var JournalMcpApp = lazyZodSchema(
  () => object({
    ...mcpAppFields(),
    hasAppData: boolean2().optional(),
    snapshotPath: string2().min(1),
    documentPath: string2().min(1)
  })
);
var BlockMcpApp = lazyZodSchema(
  () => object({ ...mcpAppFields(), itemId: string2().min(1), version: string2().optional() })
);

// ../src/shared/agent-session/journal/agent-session-journal-tool-metadata-schema.ts
var toolMetadataFields = () => ({
  mcpIdentity: object({ server: string2(), tool: string2() }).optional(),
  exitCode: number2().int().optional(),
  durationMs: number2().nonnegative().optional(),
  webSearchResults: array(object({ title: string2(), url: string2() })).optional(),
  outputImagePaths: array(string2()).optional(),
  readImagePaths: array(string2()).optional()
});

// ../src/shared/agent-session/journal/agent-session-journal-schemas.ts
var ProviderCallId = string2().refine((value) => value.trim().length > 0, "callId must contain a non-whitespace character");
var Block = openDiscriminatedUnion(
  discriminatedUnion("type", [
    object({
      type: literal("text"),
      text: string2(),
      presentation: string2().optional(),
      tone: string2().optional(),
      providerFrame: ProviderFrame.optional()
    }),
    // JSON.stringify drops input: undefined, so persisted canonical calls may omit it.
    object({
      type: literal("tool-call"),
      name: string2(),
      input: unknown().optional(),
      callId: ProviderCallId.optional(),
      ...toolMetadataFields(),
      mcpApp: BlockMcpApp.optional()
    }),
    object({
      type: literal("tool-result"),
      output: string2(),
      isError: boolean2().optional()
    }),
    object({
      type: literal("image-ref"),
      path: string2().optional(),
      url: string2().optional(),
      alt: string2().optional()
    }),
    object({
      type: literal("subagent-group"),
      groupId: string2(),
      agents: array(SubagentEntry)
    }),
    // `outcomeBasis` and `background` stay open for the same reason `state` does.
    SubagentEntry.extend({
      type: literal("subagent"),
      groupId: string2(),
      parentId: string2().optional(),
      run: string2().optional(),
      outcomeBasis: string2().optional(),
      background: boolean2().optional()
    }),
    // Keep kind/state open for newer vocabularies; renderers fall back on unknown values.
    object({
      type: literal("background-task"),
      taskId: string2().min(1),
      kind: string2().min(1),
      label: string2(),
      state: string2().min(1),
      parentToolUseId: string2().optional(),
      summary: string2().optional(),
      error: string2().optional(),
      outputFile: string2().optional(),
      tokens: number2().optional(),
      startedAt: number2().optional(),
      settledAt: number2().optional()
    })
  ])
);
var PromptOption = object({
  id: string2(),
  label: string2(),
  description: string2().optional(),
  preview: string2().optional(),
  intent: _enum(AGENT_JOURNAL_PROMPT_INTENTS).optional(),
  sessionOnly: literal(true).optional()
});
var Question = object({
  id: string2(),
  question: string2(),
  header: string2().optional(),
  multiSelect: boolean2(),
  options: array(PromptOption),
  freeTextQuestionId: string2().optional(),
  freeTextInput: FreeTextInput.optional(),
  skippable: literal(true).optional()
});
var Resolution = unwrapLazyZodSchema(AgentJournalResolutionSchema);
var MessageBody = object({
  kind: literal("message"),
  role: string2().min(1),
  blocks: array(Block),
  // Open like roles: a send mode a newer build writes must not turn the row malformed.
  sentAs: string2().min(1).optional(),
  command: AgentJournalMessageCommandSchema.optional(),
  skills: array(object({ name: string2().min(1), path: string2().min(1) })).optional(),
  // Open like `sentAs`: a state a newer host writes reads as completed, never malformed.
  state: string2().min(1).optional(),
  completedAt: number2().finite().optional()
});
var MessageMetadata = MessageBody.omit({ blocks: true });
var TurnLifecycleFields = {
  turnId: string2(),
  state: string2().min(1),
  // Keep newer verdicts readable; readAgentJournalTurnOutcome maps unplaceable ones to unknown.
  outcome: string2().min(1).optional(),
  userItemId: string2().min(1).optional(),
  startedAt: number2().finite().positive().optional(),
  requestedAt: number2().finite().positive().optional(),
  completedAt: number2().finite().positive().optional(),
  durationMs: number2().finite().nonnegative().optional()
};
var KnownItemBody = discriminatedUnion("kind", [
  MessageBody,
  object({
    kind: literal("agent-start"),
    dispatchId: string2().min(1),
    task: string2(),
    agent: string2().min(1).optional()
  }),
  object({
    kind: literal("agent-handoff"),
    launchId: string2().min(1),
    task: string2()
  }),
  object({
    kind: literal("tool-call"),
    ...toolMetadataFields(),
    name: string2(),
    // See the tool-call block: the key itself is lost when `input` is undefined.
    input: unknown().optional(),
    callId: ProviderCallId.optional(),
    codexHelperTurnId: string2().nullish(),
    codexHelperPreview: literal(true).optional(),
    codexHelperSnapshot: literal(true).optional(),
    state: string2().min(1),
    // Open like `state`: an ending a newer build writes reads as the `state` beside it.
    endedAs: string2().min(1).optional(),
    output: BoundedPayload.optional(),
    mcpApp: JournalMcpApp.optional()
  }),
  object({
    kind: literal("diff"),
    path: string2(),
    paths: array(string2()).optional(),
    patch: BoundedPayload
  }),
  object({
    kind: literal("approval"),
    title: string2(),
    displayName: string2().optional(),
    toolName: string2().optional(),
    description: string2().optional(),
    decisionReason: string2().optional(),
    blockedPath: string2().optional(),
    matchedAskRule: AgentJournalApprovalMatchedAskRuleSchema.optional(),
    subject: AgentJournalApprovalSubjectSchema.optional(),
    personOnly: literal(true).optional(),
    declineFeedback: literal(true).optional(),
    detail: string2().nullable(),
    options: array(PromptOption),
    resolution: Resolution
  }),
  object({
    kind: literal("question"),
    question: string2(),
    options: array(PromptOption),
    questions: array(Question).optional(),
    freeTextQuestionId: string2().optional(),
    freeTextInput: FreeTextInput.optional(),
    resolution: Resolution
  }),
  object({
    kind: literal("status"),
    text: string2(),
    presentation: string2().optional(),
    contextClear: object({
      operationId: string2().min(1).max(512),
      afterFence: number2().int().nonnegative(),
      clearedAt: number2().int().nonnegative()
    }).optional(),
    tone: string2().optional(),
    turnLifecycle: object(TurnLifecycleFields).optional(),
    providerFrame: ProviderFrame.optional(),
    threadGoal: AgentJournalThreadGoalStateSchema.optional(),
    failure: AgentSessionFailureFactSchema.optional(),
    orcaStop: object({ cause: string2().min(1) }).optional(),
    forkedFrom: object({
      sessionId: string2().min(1),
      sourceForked: literal(true).optional(),
      sourceMissing: literal(true).optional()
    }).optional(),
    harnessSwitch: AgentJournalHarnessSwitchSchema.optional(),
    compaction: AgentJournalCompactionTokensSchema.optional(),
    liveRetryShown: literal(true).optional(),
    ciResultAt: number2().int().nonnegative().optional()
  }),
  object({
    kind: literal("turn"),
    ...TurnLifecycleFields,
    steered: literal(true).optional(),
    contextUsage: AgentSessionContextUsageSchema.optional(),
    providerTurnId: string2().min(1).optional(),
    originTurnItemId: string2().min(1).optional()
  }),
  ...BOT_JOURNAL_ITEM_BODIES
]);
var AGENT_JOURNAL_ITEM_BODY_KINDS = knownTags(KnownItemBody);
var AgentJournalItemBodySchema = openDiscriminatedUnion(KnownItemBody);
var AgentJournalProducerLinkageFields = {
  // Empty IDs count as present and would permanently hide a parent's own row from parent-scoped readers.
  agentId: string2().min(1).optional(),
  parentAgentId: string2().min(1).optional(),
  providerParentRef: string2().min(1).optional(),
  producerKind: string2().min(1).optional(),
  attempt: number2().int().optional()
};
var AgentJournalTurnScopeSchema = object({
  kind: string2().min(1),
  turnItemId: string2().min(1).optional()
});
var AgentJournalRenderItemSchema = object({
  itemId: string2().min(1),
  revision: number2().int(),
  body: AgentJournalItemBodySchema,
  sequence: number2().int(),
  sequenceIndex: number2().int().nonnegative().optional(),
  observedAt: number2(),
  recovered: literal(true).optional(),
  recoveredAt: number2().optional(),
  turnScope: AgentJournalTurnScopeSchema.optional(),
  shortened: literal(true).optional(),
  ...AgentJournalProducerLinkageFields
});
var AgentJournalKnownSchemas = {
  blocks: Block.options[0].options,
  bodies: KnownItemBody.options,
  resolution: Resolution
};

// ../src/shared/agent-session/lifecycle/rewind/agent-session-rewind.ts
var Key = lazyZodSchema(() => string2().min(1).max(4096));
var AgentSessionRewindRecordSchema = lazyZodSchema(
  () => object({
    operationId: Key,
    callerKey: Key,
    itemId: Key,
    providerItemId: Key.optional(),
    expectedEpoch: Key,
    restoreFiles: boolean2().optional(),
    filesRestored: boolean2().optional(),
    filesRollbackIncomplete: boolean2().optional(),
    contextClearOperationId: Key.optional(),
    contextClearSequence: number2().int().positive().optional(),
    phase: _enum(["prepared", "provider-succeeded", "completed", "refused"]),
    epoch: Key.optional(),
    sequence: number2().int().nonnegative().optional(),
    /** Written by older builds only, as is `retained`: rewind now derives both from the journal. */
    hydrationVerified: boolean2().optional(),
    // A provider that rewinds by forking: the session the chat continues in, copied from `sourceSessionId`
    // through `throughEntryId` (absent: nothing kept). Older records defer the copy to launch.
    providerFork: object({
      sessionId: Key,
      sourceSessionId: Key,
      throughEntryId: Key.optional(),
      materialized: boolean2().optional(),
      resumeCursor: Key.optional(),
      coverage: array(Key).optional(),
      // The chat's session when it was rewound; a later head means the fork no longer applies.
      replacesSessionId: Key
    }).optional(),
    // The chat continues in a fresh agent session handed the kept history; the old one is never resumed.
    portable: literal(true).optional(),
    providerRevert: object({
      threadId: Key,
      beforeTurnId: Key,
      keptTurnId: Key.nullable()
    }).optional(),
    reason: string2().min(1).max(512).optional(),
    retained: array(
      object({
        itemId: Key.refine((key) => parseAgentJournalItemKey(key) !== null),
        body: AgentJournalItemBodySchema,
        observedAt: number2().finite(),
        // Absent on records written before rows stated them: the rebuild then places the row by position.
        turnScope: AgentJournalTurnScopeSchema.optional(),
        // The row's execution provenance, carried into the rebuilt epoch. Absent on records written
        // before rows carried it.
        ownerFence: number2().int().nonnegative().optional(),
        // The run executing a reusable child's row, kept apart from `ownerFence`. Absent on records
        // written before rows carried it.
        executionOwner: number2().int().nonnegative().optional(),
        ...AgentJournalProducerLinkageFields
      })
    ).max(1e4).optional()
  })
);

// ../src/shared/agent-session/lifecycle/records/agent-session-launch-args.ts
var MAX_LAUNCH_ARGS_BYTES = 16 * 1024;

// ../src/shared/agent-session/lifecycle/provider-handles/agent-session-provider-handle.ts
var MAX_AGENT_SESSION_PROVIDER_HANDLE_LINK_ID_LENGTH = 128;
var LINK_ID_PATTERN = new RegExp(
  `^[A-Za-z0-9_-]{1,${MAX_AGENT_SESSION_PROVIDER_HANDLE_LINK_ID_LENGTH}}$`
);

// ../src/shared/remote-runtime/ssh/ssh-retained-payload-limits.ts
var SSH_CONNECTION_ERROR_MAX_UTF8_BYTES = 16 * 1024;

// ../src/shared/agent-status/presentation/agent-type-label.ts
var WELL_KNOWN_LABELS = {
  ...TUI_AGENT_DISPLAY_NAMES,
  qodercli: "Qoder CLI",
  qoderclicn: "Qoder CLI China",
  dsb: "DeepSeek Build"
};

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-dsh.ts
var DSH_EFFORT_LEVELS = [
  "default",
  "none",
  "off",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max"
];
var DSH_LAUNCH_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  models: [],
  modelApply: {},
  unknownModelOptions: [
    {
      id: "effort",
      label: "Reasoning effort",
      category: "thought_level",
      kind: {
        type: "select",
        choices: DSH_EFFORT_LEVELS.map((level) => ({ value: level, label: level })),
        defaultValue: ""
      },
      apply: {}
    }
  ]
};

// ../src/shared/cli/command-option-occurrence.ts
function matchesOption(token, aliases) {
  return aliases.some(
    (alias) => token === alias || alias !== "--" && token.startsWith(`${alias}=`) || // Only single-character short flags pack values directly (-mfoo); multi-letter Go flags (-mode, -model) never do.
    alias.length === 2 && alias.startsWith("-") && !alias.startsWith("--") && token.startsWith(alias) && token.length > alias.length
  );
}
function findOptionOccurrence(tokens, aliases, stopAtTerminator, valueOptions = [], startIndex = 0, takesValue = true) {
  for (let index = startIndex; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (stopAtTerminator && token === "--") {
      break;
    }
    if (!matchesOption(token, aliases)) {
      if (valueOptions.includes(token)) {
        index += 1;
      }
      continue;
    }
    const nextToken = tokens[index + 1];
    const consumesNext = takesValue && aliases.includes(token) && nextToken !== void 0 && (takesValue === "required" || !nextToken.startsWith("-"));
    const alias = aliases.find((name) => matchesOption(token, [name]));
    const value = consumesNext ? nextToken : alias && token !== alias ? token.slice(alias.length + (token[alias.length] === "=" ? 1 : 0)) : void 0;
    return { index, consumed: consumesNext ? 2 : 1, value };
  }
  return null;
}

// ../src/shared/agent-session/options/launch/agent-session-option-agent-args.ts
var AGENT_REQUIRED_VALUE_OPTIONS = {
  claude: [
    "--add-dir",
    "--agent",
    "--agents",
    "--allowedTools",
    "--allowed-tools",
    "--append-system-prompt",
    "--append-system-prompt-file",
    "--autocompact",
    "--betas",
    "--debug-file",
    "--disallowedTools",
    "--disallowed-tools",
    "--effort",
    "--environment",
    "--fallback-model",
    "--file",
    "--input-format",
    "--json-schema",
    "--max-budget-usd",
    "--mcp-config",
    "--model",
    "-n",
    "--name",
    "--output-format",
    "--permission-mode",
    "--permission-prompts",
    "--permission-prompt-tool",
    "--plugin-dir",
    "--plugin-url",
    "--prefill",
    "--remote-control-session-name-prefix",
    "--session-id",
    "--setting-sources",
    "--settings",
    "--system-prompt",
    "--system-prompt-file",
    "--system-prompt-snapshot",
    "--tools"
  ],
  // Pi 1.5.0 parseArgs (dist/cli/args.js); --mode, --use-theme, --tui-mode refuse dash-leading values.
  pi: [
    "--provider",
    "--model",
    "--api-key",
    "--system-prompt",
    "--append-system-prompt",
    "--name",
    "-n",
    "--session",
    "--session-id",
    "--fork",
    "--session-dir",
    "--models",
    "--tools",
    "-t",
    "--exclude-tools",
    "-xt",
    "--thinking",
    "--export",
    "--extension",
    "-e",
    "--skill",
    "--prompt-template",
    "--theme"
  ],
  cursor: [
    "--api-key",
    "-H",
    "--header",
    "-e",
    "--endpoint",
    "--output-format",
    "--mode",
    "--model",
    "--sandbox",
    "--workspace",
    "--add-dir",
    "--plugin-dir",
    "--worktree-base"
  ],
  // Go flags accept single- and double-dash spellings and always consume the next token for non-bool flags.
  antigravity: [
    "-add-dir",
    "--add-dir",
    "-agent",
    "--agent",
    "-conversation",
    "--conversation",
    "-effort",
    "--effort",
    "-i",
    "--i",
    "-input-format",
    "--input-format",
    "-json-schema",
    "--json-schema",
    "-log-file",
    "--log-file",
    "-mode",
    "--mode",
    "-model",
    "--model",
    "-output-format",
    "--output-format",
    "-p",
    "--p",
    "-print",
    "--print",
    "-print-timeout",
    "--print-timeout",
    "-project",
    "--project",
    "-prompt",
    "--prompt",
    "-prompt-interactive",
    "--prompt-interactive",
    "-r",
    "--r",
    "-resume",
    "--resume",
    "-settings",
    "--settings"
  ]
};
function removeAgentArgOption(agent3, tokens, aliases, matchesValue = () => true, takesValue = true) {
  const kept = [];
  const required2 = agentRequiredValueOptions(agent3);
  let cursor = 0;
  let found = findOptionOccurrence(tokens, aliases, true, required2, cursor, takesValue);
  while (found) {
    const end = found.index + found.consumed;
    const keptEnd = matchesValue(found.value) ? found.index : end;
    for (let index = cursor; index < keptEnd; index += 1) {
      kept.push(tokens[index]);
    }
    cursor = end;
    found = findOptionOccurrence(tokens, aliases, true, required2, cursor, takesValue);
  }
  for (let index = cursor; index < tokens.length; index += 1) {
    kept.push(tokens[index]);
  }
  return kept;
}
function agentRequiredValueOptions(agent3) {
  const value = Object.getOwnPropertyDescriptor(
    AGENT_REQUIRED_VALUE_OPTIONS,
    optionCatalogAgent(agent3)
  )?.value;
  return Array.isArray(value) && value.every((item) => typeof item === "string") ? value : [];
}

// ../src/shared/agent-launch/choices/agent-choice-settings.ts
function readAgentChoiceSettings(value) {
  if (!value?.trim().startsWith("{")) {
    return void 0;
  }
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? Object.fromEntries(Object.entries(parsed)) : void 0;
  } catch {
    return void 0;
  }
}
function agentChoiceSettingsOccurrences(agent3, names, tokens) {
  const occurrences = [];
  let found = findOptionOccurrence(tokens, names, true, agentRequiredValueOptions(agent3));
  while (found) {
    occurrences.push(found);
    found = findOptionOccurrence(
      tokens,
      names,
      true,
      agentRequiredValueOptions(agent3),
      found.index + found.consumed
    );
  }
  return occurrences;
}
function mergeAgentChoiceSettings(agent3, names, tokens, key, value) {
  return agentChoiceSettingsOccurrences(agent3, names, tokens).length ? [] : [names[0], JSON.stringify({ [key]: value })];
}
function withoutInlineAgentChoiceSettings(agent3, names, tokens) {
  const effective = agentChoiceSettingsOccurrences(agent3, names, tokens).at(-1);
  return effective && readAgentChoiceSettings(effective.value) ? removeAgentArgOption(agent3, tokens, names) : [...tokens];
}

// ../src/shared/agent-launch/choices/agent-choice-cli-apply.ts
var BARE_TOML_SCALAR_KEYWORDS = /* @__PURE__ */ new Set(["true", "false", "inf", "nan"]);
function agentChoiceConfigValue(value, key) {
  const separator = value.indexOf("=");
  return separator !== -1 && value.slice(0, separator).trim() === key ? value.slice(separator + 1) : void 0;
}
function agentChoiceConfigCanonicalString(value) {
  return /^[A-Za-z_][A-Za-z0-9_./:-]*$/.test(value) && !BARE_TOML_SCALAR_KEYWORDS.has(value) ? value : void 0;
}
function configString(value) {
  return agentChoiceConfigCanonicalString(value) ?? JSON.stringify(value);
}
function agentChoiceCliApply(agent3, forms, emitted) {
  const encoder = forms.find((form) => form.names.includes(emitted)) ?? forms[0];
  return {
    cli: forms,
    launchArgs: (value, trailing = []) => encoder.kind === "settings" ? mergeAgentChoiceSettings(agent3, encoder.names, trailing, encoder.key, value) : encoder.kind === "config" ? [emitted, `${encoder.key}=${configString(String(value))}`] : [emitted, String(value)],
    removeAgentArgs: (tokens) => forms.reduce(
      (kept, form) => form.kind === "settings" ? withoutInlineAgentChoiceSettings(agent3, form.names, kept) : removeAgentArgOption(
        agent3,
        kept,
        form.names,
        form.kind === "config" ? (value) => agentChoiceConfigValue(value ?? "", form.key) !== void 0 : void 0
      ),
      [...tokens]
    )
  };
}

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-opencode.ts
var OPENCODE_LAUNCH_EFFORTS = [
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
  "default"
];
var OPENCODE_LAUNCH_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  models: [],
  modelApply: {
    ...agentChoiceCliApply(
      "opencode",
      [
        {
          kind: "value",
          names: ["-m", "--model"],
          lift: "separate-and-long-equals"
        }
      ],
      "--model"
    )
  },
  // Launch-only effort vocabulary; OpenCode resolves per-model variant support at runtime.
  unknownModelLaunchOnlyEfforts: OPENCODE_LAUNCH_EFFORTS
};

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-codebuddy.ts
var CODEBUDDY_EFFORT = {
  id: "effort",
  label: "Reasoning effort",
  category: "thought_level",
  kind: {
    type: "select",
    choices: [
      { value: "minimal", label: "Minimal" },
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" },
      { value: "xhigh", label: "Extra high" },
      { value: "max", label: "Max" }
    ],
    defaultValue: "medium"
  },
  apply: {
    ...agentChoiceCliApply(
      "codebuddy",
      [
        {
          kind: "value",
          names: ["--effort"],
          lift: "separate-and-long-equals"
        }
      ],
      "--effort"
    )
  }
};
var CODEBUDDY_SESSION_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  // Stable CLI aliases let CodeBuddy resolve the account's current model choices.
  models: [
    { id: "default-model", label: "Default" },
    { id: "fast-model", label: "Fast" },
    { id: "balanced-model", label: "Balanced" },
    { id: "primary-model", label: "Primary" },
    { id: "deep-model", label: "Deep" }
  ].map((model) => ({ ...model, options: [CODEBUDDY_EFFORT] })),
  modelApply: {
    ...agentChoiceCliApply(
      "codebuddy",
      [
        {
          kind: "value",
          names: ["--model"],
          lift: "separate-and-long-equals"
        }
      ],
      "--model"
    )
  },
  unknownModelOptions: [CODEBUDDY_EFFORT]
};

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-copilot.ts
var COPILOT_EFFORT_LEVELS = [
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max"
];
var COPILOT_EFFORT_LABELS = {
  none: "None",
  minimal: "Minimal",
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra high",
  max: "Max"
};
var isCopilotEffortLevel = (value) => COPILOT_EFFORT_LEVELS.some((level) => level === value);
var COPILOT_LAUNCH_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  models: [],
  modelApply: agentChoiceCliApply(
    "copilot",
    [{ kind: "value", names: ["--model"], lift: "separate-and-long-equals" }],
    "--model"
  ),
  unknownModelOptions: [
    {
      id: "effort",
      label: "Reasoning effort",
      category: "thought_level",
      kind: {
        type: "select",
        choices: COPILOT_EFFORT_LEVELS.map((value) => ({
          value,
          label: COPILOT_EFFORT_LABELS[value]
        })),
        // Copilot's own config decides effort when none is requested.
        defaultValue: ""
      },
      apply: agentChoiceCliApply(
        "copilot",
        [
          {
            kind: "value",
            names: ["--reasoning-effort"],
            lift: "separate-and-long-equals",
            recognizes: isCopilotEffortLevel
          }
        ],
        "--reasoning-effort"
      )
    }
  ]
};

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-antigravity.ts
var ANTIGRAVITY_EFFORT_LEVELS = [
  "none",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max"
];
var ANTIGRAVITY_LEVEL_SUFFIX = new RegExp(
  `^(.+)[-:](${ANTIGRAVITY_EFFORT_LEVELS.join("|")})$`
);
function parseAntigravityLevelModelId(modelId) {
  const match = ANTIGRAVITY_LEVEL_SUFFIX.exec(modelId);
  if (!match) {
    return null;
  }
  const family = match[1];
  const separator = modelId[family.length] === ":" ? ":" : "-";
  return { family, separator, level: match[2] };
}
function composeAntigravityLaunchModel(modelId, effort) {
  const parsed = parseAntigravityLevelModelId(modelId);
  return typeof effort === "string" && parsed?.separator === "-" && parsed.level !== effort ? parsed.family : modelId;
}
var ANTIGRAVITY_MODEL_FLAGS = ["--model", "-model"];
var ANTIGRAVITY_EFFORT_FLAGS = ["--effort", "-effort"];
var ANTIGRAVITY_EFFORT = {
  id: "effort",
  label: "Reasoning effort",
  category: "thought_level",
  kind: {
    type: "select",
    choices: [
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" }
    ],
    defaultValue: "high"
  },
  apply: {
    ...agentChoiceCliApply(
      "antigravity",
      [
        {
          kind: "value",
          names: ANTIGRAVITY_EFFORT_FLAGS,
          lift: "separate-and-long-equals"
        }
      ],
      "--effort"
    ),
    midSession: { kind: "command", build: (value) => `/effort ${String(value)}` }
  }
};
var ANTIGRAVITY_SESSION_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  // Model availability is account-scoped; worker-start accepts the slug reported by `agy models`.
  models: [],
  modelApply: {
    ...agentChoiceCliApply(
      "antigravity",
      [
        {
          kind: "value",
          names: ANTIGRAVITY_MODEL_FLAGS,
          lift: "separate-and-long-equals"
        }
      ],
      "--model"
    ),
    midSession: { kind: "agent-picker", command: "/model" }
  },
  unknownModelOptions: [ANTIGRAVITY_EFFORT],
  composeModelValue: (modelId, values) => composeAntigravityLaunchModel(modelId, values.effort)
};

// ../src/shared/text-generation/launch/claude-background-run-isolation.ts
function claudeBackgroundArgs(strictMcp = true, userArgs = []) {
  const hasSettings = userArgs.some((arg) => arg === "--settings" || arg.startsWith("--settings="));
  return [
    ...strictMcp ? ["--strict-mcp-config"] : [],
    ...hasSettings ? [] : ["--settings", '{"disableAllHooks":true}']
  ];
}

// ../src/shared/terminal/protocol/escape/terminal-escape-introducer.ts
function classifyTerminalEscapeIntroducer(code) {
  if (code === 91) {
    return "csi";
  }
  if (code === 93) {
    return "osc";
  }
  if (code === 80 || code === 88 || code === 94 || code === 95) {
    return "string";
  }
  if (code >= 32 && code <= 47) {
    return "intermediate";
  }
  if (code < 32 || code === 127) {
    return "execute";
  }
  return "final";
}
function findTerminalEscapeSequenceEnd(value, escapeIndex, introducer) {
  if (introducer === "csi") {
    for (let index = escapeIndex + 2; index < value.length; index += 1) {
      const code = value.charCodeAt(index);
      if (code >= 64 && code <= 126) {
        return index;
      }
    }
    return -1;
  }
  if (introducer === "osc" || introducer === "string") {
    for (let index = escapeIndex + 2; index < value.length; index += 1) {
      const code = value.charCodeAt(index);
      if (code === 7 && introducer === "osc") {
        return index;
      }
      if (code === 27 && value.charCodeAt(index + 1) === 92) {
        return index + 1;
      }
    }
    return -1;
  }
  if (introducer === "intermediate") {
    let index = escapeIndex + 2;
    let code = value.charCodeAt(index);
    while (code >= 32 && code <= 47) {
      index += 1;
      code = value.charCodeAt(index);
    }
    if (index === value.length) {
      return -1;
    }
    return code >= 48 && code <= 126 ? index : index - 1;
  }
  return escapeIndex + 1;
}

// ../src/shared/json-stream/terminal-escape-prefix.ts
var ESC = 27;
var OPEN_BRACE = 123;
var MAX_ESCAPE_PREFIX_CHARS = 64 * 1024;
function sequenceEnd(line3, index, csi) {
  let unit = line3.charCodeAt(index);
  while (csi && unit >= 48 && unit <= 63) {
    index += 1;
    unit = line3.charCodeAt(index);
  }
  while (unit >= 32 && unit <= 47) {
    index += 1;
    unit = line3.charCodeAt(index);
  }
  return unit >= (csi ? 64 : 48) && unit <= 126 ? index + 1 : -1;
}
function escapePrefixEnd(text) {
  if (text.charCodeAt(0) !== ESC) {
    return -1;
  }
  const prefix = text.slice(0, MAX_ESCAPE_PREFIX_CHARS);
  let end = 0;
  while (prefix.charCodeAt(end) === ESC) {
    const introducer = classifyTerminalEscapeIntroducer(prefix.charCodeAt(end + 1));
    if (introducer === "osc" || introducer === "string") {
      const last = findTerminalEscapeSequenceEnd(prefix, end, introducer);
      end = last === -1 ? -1 : last + 1;
    } else {
      const csi = introducer === "csi";
      end = sequenceEnd(prefix, csi ? end + 2 : end + 1, csi);
    }
    if (end === -1) {
      return -1;
    }
  }
  return end;
}
function withoutTerminalEscapePrefix(line3) {
  const end = escapePrefixEnd(line3);
  return end !== -1 && line3.charCodeAt(end) === OPEN_BRACE ? line3.slice(end) : line3;
}

// ../src/shared/agent-session/options/model-catalog/claude-model-list-probe.ts
var CLAUDE_MODEL_LIST_STDIN = `${JSON.stringify({
  type: "control_request",
  request_id: "orca-model-discovery",
  request: { subtype: "list_models" }
})}
`;
function buildClaudeModelListArgs(strictMcp = true, userArgs = []) {
  return [
    "-p",
    "--input-format",
    "stream-json",
    "--output-format",
    "stream-json",
    "--verbose",
    ...claudeBackgroundArgs(strictMcp, userArgs)
  ];
}
var CLAUDE_MODEL_LIST_ARGS = buildClaudeModelListArgs();
function claudeListedModelLabel(modelId) {
  return withoutClaudeVendor(labelFromModelId(modelId.replace(/-\d{8}(?=$|\[)/, "")));
}
function claudeListedRowId(value, resolvedModel) {
  return resolvedModel && baseModelId(resolvedModel) !== baseModelId(value) ? resolvedModel : value;
}
function claudeCliModelLabel(displayName) {
  return /^Claude [a-z]+ \d/i.test(displayName) ? withoutClaudeVendor(displayName) : displayName;
}
function claudeAliasLabel(alias, label, listed) {
  const taken = (candidate) => listed.some((row) => row.label === candidate);
  if (!taken(label)) {
    return label;
  }
  const aliasLabel = claudeListedModelLabel(alias);
  if (!taken(aliasLabel)) {
    return aliasLabel;
  }
  const qualified = `${aliasLabel} (${alias})`;
  if (!taken(qualified)) {
    return qualified;
  }
  if (!taken(alias)) {
    return alias;
  }
  let suffix = 2;
  while (taken(`${qualified} ${suffix}`)) {
    suffix += 1;
  }
  return `${qualified} ${suffix}`;
}
function claudeListingRows(entries) {
  const choices = entries.filter((entry) => entry.id !== "default");
  const rows = [];
  for (const entry of choices) {
    const id = claudeListedRowId(entry.id, entry.resolvedModel);
    if (id !== "default" && !rows.some((row) => row.id === id)) {
      const label = id === entry.id ? entry.label : claudeListedModelLabel(id);
      rows.push({ entry, id, label, isDefault: false });
    }
  }
  const plainLabels = new Set(
    rows.filter((row) => !hasWindowSuffix(row.id)).map((row) => row.label)
  );
  for (const row of rows) {
    const plain = withoutWindowSuffix(row.id);
    if (hasWindowSuffix(row.id) && (plainLabels.has(row.label) || unlistedModelLabel("claude", plain) === row.label)) {
      row.label = `${row.label}${labelFromModelId(row.id.slice(plain.length))}`;
    }
  }
  const defaultEntry = entries.find((entry) => entry.id === "default");
  const defaultRuns = defaultEntry?.resolvedModel;
  if (defaultEntry && defaultRuns && defaultRuns !== "default") {
    const runs = rows.find((row) => row.id === defaultRuns) ?? rows.find((row) => baseModelId(row.id) === baseModelId(defaultRuns));
    if (runs) {
      runs.isDefault = true;
    } else {
      rows.push({
        entry: defaultEntry,
        id: defaultRuns,
        label: claudeListedModelLabel(defaultRuns),
        isDefault: true
      });
    }
  }
  for (const entry of choices) {
    if (!rows.some((row) => row.id === entry.id)) {
      rows.push({
        entry,
        id: entry.id,
        label: claudeAliasLabel(entry.id, entry.label, rows),
        isDefault: false
      });
    }
  }
  return rows;
}
var CLAUDE_MODEL_LIST_JSON_LIMITS = {
  structuralTokens: 64 * 1024,
  nestingDepth: 16
};
function toListedModel(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return null;
  }
  const raw = value;
  const id = typeof raw.value === "string" ? raw.value.trim() : "";
  if (!id || raw.disabled === true) {
    return null;
  }
  const label = typeof raw.displayName === "string" && raw.displayName.trim() ? claudeCliModelLabel(raw.displayName) : id;
  const description = typeof raw.description === "string" && raw.description.trim() ? raw.description : void 0;
  const resolvedModel = typeof raw.resolvedModel === "string" && raw.resolvedModel.trim() ? raw.resolvedModel : void 0;
  const effortLevels = raw.supportsEffort === true && Array.isArray(raw.supportedEffortLevels) ? raw.supportedEffortLevels.filter((level) => typeof level === "string") : [];
  return {
    id,
    label,
    ...description ? { description } : {},
    effortLevels,
    supportsFastMode: raw.supportsFastMode === true,
    ...typeof raw.supportsAutoMode === "boolean" ? { supportsAutoMode: raw.supportsAutoMode } : {},
    ...resolvedModel ? { resolvedModel } : {}
  };
}
function parseClaudeModelList(stdout) {
  for (const rawLine of stdout.split(/\r?\n/)) {
    const line3 = withoutTerminalEscapePrefix(rawLine.trim());
    if (!line3.startsWith("{") || !line3.includes("control_response")) {
      continue;
    }
    let parsed;
    try {
      assertJsonTextStructureWithinLimits(line3, CLAUDE_MODEL_LIST_JSON_LIMITS);
      parsed = JSON.parse(line3);
    } catch {
      continue;
    }
    if (parsed.type !== "control_response" || parsed.response?.subtype !== "success") {
      continue;
    }
    const models = parsed.response.response?.models;
    if (!Array.isArray(models)) {
      continue;
    }
    const listed = claudeListingRows(models.flatMap((entry) => toListedModel(entry) ?? [])).map(
      ({ entry, id, label, isDefault }) => ({
        ...entry,
        id,
        label,
        ...isDefault ? { isDefault: true } : {}
      })
    );
    if (listed.length > 0) {
      return listed;
    }
  }
  return [];
}

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-claude-codex.ts
var STANDARD_EFFORT_CHOICES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" }
];
var EXTENDED_EFFORT_CHOICES = [
  ...STANDARD_EFFORT_CHOICES,
  { value: "xhigh", label: "Extra high" },
  { value: "max", label: "Max" }
];
function claudeEffort(extended2) {
  return claudeEffortWithChoices(extended2 ? EXTENDED_EFFORT_CHOICES : STANDARD_EFFORT_CHOICES);
}
function claudeEffortWithChoices(choices, defaultValue = "high") {
  return {
    id: "effort",
    label: "Effort",
    category: "thought_level",
    kind: {
      type: "select",
      choices,
      defaultValue: choices.some((choice) => choice.value === defaultValue) ? defaultValue : choices[0]?.value ?? defaultValue
    },
    apply: {
      ...agentChoiceCliApply(
        "claude",
        [
          {
            kind: "value",
            names: ["--effort"],
            lift: "separate-and-long-equals"
          }
        ],
        "--effort"
      ),
      midSession: { kind: "command", build: (value) => `/effort ${String(value)}` }
    }
  };
}
function createClaudeCatalogOptions(args) {
  const effortChoices = EXTENDED_EFFORT_CHOICES.filter(
    (choice) => args.effortLevelIds.includes(choice.value)
  );
  return [
    ...effortChoices.length > 0 ? [claudeEffortWithChoices(effortChoices)] : [],
    ...args.supportsFastMode ? [CLAUDE_FAST_MODE] : []
  ];
}
function parseClaudeCatalogModels(stdout) {
  return parseClaudeModelList(stdout).map((model) => {
    return {
      id: model.id,
      label: model.label,
      ...model.description ? { description: model.description } : {},
      ...model.resolvedModel ? { resolvedModel: model.resolvedModel } : {},
      ...model.isDefault ? { isDefault: true } : {},
      options: createClaudeCatalogOptions({
        effortLevelIds: model.effortLevels,
        supportsFastMode: model.supportsFastMode
      })
    };
  });
}
var CLAUDE_FAST_MODE = {
  id: "fastMode",
  label: "Fast mode",
  category: "mode",
  kind: { type: "boolean", defaultValue: false },
  apply: {
    ...agentChoiceCliApply(
      "claude",
      [{ kind: "settings", names: ["--settings"], key: "fastMode", lift: "merged-json" }],
      "--settings"
    ),
    midSession: { kind: "toggle-command", command: "/fast" }
  }
};
var CLAUDE_BUILTIN_MODEL_DESCRIPTIONS = {
  fable: "Most capable for the hardest, longest-running tasks",
  opus: "Best for everyday, complex tasks",
  sonnet: "Efficient for routine tasks",
  haiku: "Fastest for quick answers"
};
var CLAUDE_SESSION_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  // Use CLI family aliases/labels across versions; pinned names mislabel older hosts and break header/model-echo matching. listModels supplies exact host names.
  models: [
    {
      id: "fable",
      label: "Fable",
      description: CLAUDE_BUILTIN_MODEL_DESCRIPTIONS.fable,
      options: [claudeEffort(true)]
    },
    {
      id: "opus",
      label: "Opus",
      description: CLAUDE_BUILTIN_MODEL_DESCRIPTIONS.opus,
      options: [claudeEffort(true), CLAUDE_FAST_MODE]
    },
    {
      id: "sonnet",
      label: "Sonnet",
      description: CLAUDE_BUILTIN_MODEL_DESCRIPTIONS.sonnet,
      isDefault: true,
      options: [claudeEffort(true)]
    },
    {
      id: "haiku",
      label: "Haiku",
      description: CLAUDE_BUILTIN_MODEL_DESCRIPTIONS.haiku,
      // Haiku's own default: older hosts are sent it when no effort is picked.
      options: [claudeEffortWithChoices(EXTENDED_EFFORT_CHOICES, "medium")]
    }
  ],
  modelApply: {
    ...agentChoiceCliApply(
      "claude",
      [
        {
          kind: "value",
          names: ["--model"],
          lift: "separate-and-long-equals"
        }
      ],
      "--model"
    ),
    midSession: {
      kind: "command",
      build: (value) => `/model ${String(value)}`,
      pickerCommand: "/model",
      // Detect the actual cached-history confirmation prompt so ordinary model changes stay in native chat.
      detectAgentInteraction: "claude-model-switch-confirmation"
    }
  },
  unknownModelOptions: [claudeEffort(true), CLAUDE_FAST_MODE],
  listModels: {
    command: `echo '${CLAUDE_MODEL_LIST_STDIN.trim()}' | claude ${CLAUDE_MODEL_LIST_ARGS.join(" ")}`,
    parse: parseClaudeCatalogModels
  }
};
var CODEX_EFFORT_CHOICES = [
  { value: "minimal", label: "Minimal" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "xhigh", label: "Extra high" },
  { value: "max", label: "Max" },
  { value: "ultra", label: "Ultra" },
  { value: "persistent", label: "Persistent" }
];
function codexEffort(ceiling) {
  const ceilingIndex = CODEX_EFFORT_CHOICES.findIndex((choice) => choice.value === ceiling);
  return {
    id: "effort",
    label: "Reasoning effort",
    category: "thought_level",
    kind: {
      type: "select",
      choices: CODEX_EFFORT_CHOICES.slice(0, ceilingIndex + 1),
      defaultValue: "medium"
    },
    apply: {
      ...agentChoiceCliApply(
        "codex",
        [
          {
            kind: "config",
            names: ["-c", "--config"],
            key: "model_reasoning_effort",
            lift: "codex-bare-string"
          },
          { kind: "value", names: ["--reasoning-effort"], lift: "never" }
        ],
        "-c"
      ),
      midSession: { kind: "agent-picker", command: "/model", delivery: "type" }
    }
  };
}
var CODEX_SERVICE_TIER = {
  id: "serviceTier",
  label: "Speed",
  category: "mode",
  kind: { type: "select", choices: [], defaultValue: "default" },
  apply: agentChoiceCliApply(
    "codex",
    [{ kind: "config", names: ["-c", "--config"], key: "service_tier", lift: "codex-bare-string" }],
    "-c"
  )
};
var CODEX_SESSION_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  hostListingNamesConfiguredModel: true,
  // Auth scopes Codex access; keep a short seed and admit unknown persisted IDs.
  models: [
    {
      id: "gpt-5.6-sol",
      label: "GPT-5.6 Sol",
      options: [codexEffort("ultra")]
    },
    {
      id: "gpt-5.6-terra",
      label: "GPT-5.6 Terra",
      options: [codexEffort("ultra")]
    },
    {
      id: "gpt-5.6-luna",
      label: "GPT-5.6 Luna",
      options: [codexEffort("max")]
    },
    { id: "gpt-5.5", label: "GPT-5.5", options: [codexEffort("xhigh")] },
    {
      id: "gpt-5.2-codex",
      label: "GPT-5.2 Codex",
      options: [codexEffort("xhigh")]
    }
  ],
  modelApply: {
    ...agentChoiceCliApply(
      "codex",
      [
        {
          kind: "value",
          names: ["-m", "--model"],
          lift: "separate-and-long-equals"
        },
        { kind: "config", names: ["-c", "--config"], key: "model", lift: "codex-bare-string" }
      ],
      "-m"
    ),
    // Codex treats multi-character writes as paste; type the command and let its picker select an account-supported model.
    midSession: { kind: "agent-picker", command: "/model", delivery: "type" }
  },
  // New models may support efforts up to persistent; unsupported efforts fall back to the model default instead of failing.
  unknownModelOptions: [codexEffort("persistent"), CODEX_SERVICE_TIER]
};

// ../src/shared/text/line-iteration.ts
function* iterateLines(output) {
  let lineStart = 0;
  for (let index = 0; index < output.length; index++) {
    const code = output.charCodeAt(index);
    if (code !== 10 && code !== 13) {
      continue;
    }
    yield output.slice(lineStart, index);
    if (code === 13 && output.charCodeAt(index + 1) === 10) {
      index++;
    }
    lineStart = index + 1;
  }
  if (lineStart <= output.length) {
    yield output.slice(lineStart);
  }
}

// ../src/shared/source-control/ai/generation/commit-message-model-parsers.ts
var OPENAI_THINKING_LEVELS = [
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High" },
  { id: "xhigh", label: "Extra High" }
];
function uniqueModels(models) {
  const seen = /* @__PURE__ */ new Set();
  return models.filter((model) => {
    if (!model.id || seen.has(model.id)) {
      return false;
    }
    seen.add(model.id);
    return true;
  });
}
function withOpenAiThinking(id) {
  return /(?:gpt-5|codex)/i.test(id) ? { thinkingLevels: OPENAI_THINKING_LEVELS, defaultThinkingLevel: "low" } : {};
}
function parseCursorModels(stdout) {
  const models = [];
  for (const rawLine of iterateLines(stdout)) {
    const match = /^(\S+)(?:\s+-\s+(.+?))?(?:\s+\(((?:current|default)(?:,\s*(?:current|default))?)\))?$/i.exec(
      rawLine.trim()
    );
    if (!match || !match[2] && !/^[a-z0-9](?:[a-z0-9._-]*[a-z0-9])?$/i.test(match[1])) {
      continue;
    }
    models.push({
      id: match[1],
      label: match[2] ?? match[1],
      .../default/i.test(match[3] ?? "") ? { isDefault: true } : {},
      ...withOpenAiThinking(match[1])
    });
  }
  return uniqueModels(models);
}

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-gemini-cursor.ts
var GEMINI_SESSION_OPTION_CATALOG = {
  // As `gemini --list-models` lists them (0.72.0); no choice keeps Gemini's own Auto routing.
  models: [
    { id: "gemini-3.1-pro-preview", label: "Gemini 3.1 Pro Preview", options: [] },
    { id: "gemini-3.8-flash", label: "Gemini 3.8 Flash", options: [] },
    { id: "gemini-3-flash-preview", label: "Gemini 3 Flash Preview", options: [] },
    { id: "gemini-2.5-pro", label: "Gemini 2.5 Pro", options: [] },
    { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash Lite", options: [] }
  ],
  modelApply: {
    ...agentChoiceCliApply(
      "gemini",
      [
        {
          kind: "value",
          names: ["-m", "--model"],
          lift: "separate-and-long-equals"
        }
      ],
      "-m"
    ),
    midSession: { kind: "agent-picker", command: "/model" }
  }
};
var CURSOR_CLI_EFFORTS = [
  { value: "none", label: "None" },
  { value: "minimal", label: "Minimal" },
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "xhigh", label: "XHigh" },
  { value: "extra-high", label: "Extra high" },
  { value: "max", label: "Max" }
];
var CURSOR_CLI_MODEL_SUFFIX = new RegExp(
  `^(-thinking)?(?:-(${CURSOR_CLI_EFFORTS.map(({ value }) => value).join("|")}))?(-fast)?$`
);
var CURSOR_PREFIXED_CHAT_MODEL_IDS = /* @__PURE__ */ new Set(["grok-4.5", "grok-4.6"]);
function isCursorCliVariant(modelId) {
  return [...modelId].some(
    (char, index) => char === "-" && index > 0 && CURSOR_CLI_MODEL_SUFFIX.test(modelId.slice(index))
  );
}
var CURSOR_EFFORT = {
  id: "effort",
  label: "Effort",
  category: "thought_level",
  kind: {
    type: "select",
    choices: [
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" }
    ],
    defaultValue: "high"
  },
  apply: { composedIntoModel: true }
};
var CURSOR_LISTED_EFFORT = {
  ...CURSOR_EFFORT,
  kind: { type: "select", choices: CURSOR_CLI_EFFORTS, defaultValue: "" }
};
var CURSOR_FAST = {
  id: "fastMode",
  label: "Fast mode",
  category: "mode",
  kind: { type: "boolean", defaultValue: false },
  apply: { composedIntoModel: true }
};
var CURSOR_THINKING = {
  id: "thinking",
  label: "Thinking",
  category: "model_config",
  kind: { type: "boolean", defaultValue: true },
  apply: { composedIntoModel: true }
};
function parseCursorCatalogModels(stdout) {
  return parseCursorModels(stdout).map(({ id, label, isDefault }) => ({
    id,
    label,
    ...isDefault ? { isDefault } : {},
    options: []
  }));
}
var CURSOR_SESSION_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  models: [
    { id: "auto", label: "Auto", isDefault: true, options: [] },
    {
      id: "gpt-5.3-codex",
      label: "GPT-5.3 Codex",
      options: [CURSOR_EFFORT, CURSOR_FAST]
    },
    {
      id: "claude-opus-4-8",
      label: "Claude Opus 4.8",
      options: [CURSOR_THINKING, CURSOR_EFFORT]
    }
  ],
  modelApply: {
    ...agentChoiceCliApply(
      "cursor",
      [
        {
          kind: "value",
          names: ["-m", "--model"],
          lift: "separate-and-long-equals"
        }
      ],
      "--model"
    ),
    midSession: { kind: "command", build: (value) => `/model ${String(value)}` }
  },
  unknownModelOptions: [CURSOR_LISTED_EFFORT, CURSOR_FAST],
  composeModelValue: (modelId, values) => {
    if (modelId === "auto" || modelId === "default") {
      return "auto";
    }
    if (isCursorCliVariant(modelId)) {
      return modelId;
    }
    const effort = typeof values.effort === "string" && values.effort ? `-${values.effort === "extra-high" ? "xhigh" : values.effort}` : "";
    const fast = values.fastMode === true ? "-fast" : "";
    const thinking = modelId.startsWith("claude-") && (values.thinking === true || values.thinking === void 0 && (effort || fast)) ? "-thinking" : "";
    const suffix = `${thinking}${effort}${fast}`;
    const prefix = suffix && CURSOR_PREFIXED_CHAT_MODEL_IDS.has(modelId) ? "cursor-" : "";
    return `${prefix}${modelId}${suffix}`;
  },
  listModels: { command: "cursor-agent models", parse: parseCursorCatalogModels }
};

// ../src/shared/agent-session/options/model-catalog/grok-model-list-probe.ts
var AVAILABLE_MODELS_HEADER = "Available models:";
var MODEL_BULLET = /^\s*[*-]\s+([^\s(]+)(.*)$/;
var DEFAULT_MARKER = /\(default\)/;
function parseGrokModelList(stdout) {
  const lines = stdout.split(/\r?\n/);
  const headerIndex = lines.findIndex((line3) => line3.trim() === AVAILABLE_MODELS_HEADER);
  if (headerIndex === -1) {
    return [];
  }
  const byId = /* @__PURE__ */ new Map();
  for (const line3 of lines.slice(headerIndex + 1)) {
    if (line3.trim() === "" && byId.size > 0) {
      break;
    }
    const match = MODEL_BULLET.exec(line3);
    const id = match?.[1];
    if (!id) {
      continue;
    }
    const model = byId.get(id) ?? { id, label: labelFromModelId(id) };
    if (DEFAULT_MARKER.test(match[2])) {
      model.isDefault = true;
    }
    byId.set(id, model);
  }
  return [...byId.values()];
}

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-grok.ts
var GROK_EFFORT_CHOICES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "xhigh", label: "Extra high" }
];
function grokEffort(ceiling) {
  const ceilingIndex = GROK_EFFORT_CHOICES.findIndex((choice) => choice.value === ceiling);
  return {
    // Keep effort: strict LaunchPreferences drops/rejects novel IDs at client/wire boundaries.
    id: "effort",
    label: "Reasoning effort",
    category: "thought_level",
    kind: {
      type: "select",
      choices: GROK_EFFORT_CHOICES.slice(0, ceilingIndex + 1),
      // Every grok model defaults to high; an untouched picker must not silently escalate.
      defaultValue: "high"
    },
    apply: {
      ...agentChoiceCliApply(
        "grok",
        [
          {
            kind: "value",
            names: ["--effort", "--reasoning-effort"],
            lift: "separate-and-long-equals"
          }
        ],
        "--reasoning-effort"
      ),
      midSession: { kind: "command", build: (value) => `/effort ${String(value)}` }
    }
  };
}
function parseGrokCatalogModels(stdout) {
  return parseGrokModelList(stdout).map((model) => ({ ...model, options: [] }));
}
var GROK_BUILTIN_MODEL_DESCRIPTIONS = {
  "grok-4.7": "xAI's latest frontier model",
  "grok-4.6": "xAI's previous frontier model",
  "grok-4.5": "An earlier xAI frontier model"
};
var GROK_SESSION_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  // Account and model config scope access; seed verified models and discover the rest.
  models: [
    {
      id: "grok-4.7",
      label: "Grok 4.7",
      description: GROK_BUILTIN_MODEL_DESCRIPTIONS["grok-4.7"],
      isDefault: true,
      options: [grokEffort("xhigh")]
    },
    {
      id: "grok-4.6",
      label: "Grok 4.6",
      description: GROK_BUILTIN_MODEL_DESCRIPTIONS["grok-4.6"],
      options: [grokEffort("xhigh")]
    },
    {
      id: "grok-4.5",
      label: "Grok 4.5",
      description: GROK_BUILTIN_MODEL_DESCRIPTIONS["grok-4.5"],
      options: [grokEffort("high")]
    }
  ],
  modelApply: {
    ...agentChoiceCliApply(
      "grok",
      [{ kind: "value", names: ["-m", "--model"], lift: "separate-and-long-equals" }],
      "-m"
    ),
    // agent-picker replaces the list and never persists a model, preventing -m emission.
    midSession: { kind: "command", build: (value) => `/model ${String(value)}` }
  },
  // Supply the picker menu for IDs absent from the launch seed; unsupported tiers warn.
  unknownModelOptions: [grokEffort("xhigh")],
  // Custom BYOK models can advertise max; grok parses it and warns, never fails, where a model lacks it.
  unknownModelLaunchOnlyEfforts: ["max"],
  // Authoritative discovery must retire stale IDs because grok fails launch on them.
  discoveredModelsAreAuthoritative: true,
  // Match the CLI's reported Default model and (default) row marker.
  defaultModelIsCliDefault: true,
  listModels: { command: "grok models", parse: parseGrokCatalogModels }
};

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-muse.ts
var MUSE_EFFORT = {
  id: "effort",
  label: "Reasoning effort",
  category: "thought_level",
  kind: {
    type: "select",
    choices: [
      { value: "minimal", label: "Minimal" },
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" },
      { value: "xhigh", label: "Extra high" },
      { value: "max", label: "Max" },
      { value: "ultra", label: "Ultra" }
    ],
    defaultValue: "high"
  },
  apply: {
    ...agentChoiceCliApply(
      "muse",
      [
        {
          kind: "value",
          names: ["--reasoning-effort"],
          lift: "separate-and-long-equals"
        }
      ],
      "--reasoning-effort"
    ),
    // The TUI takes `/effort <level>` inline and echoes it on its status line.
    midSession: { kind: "command", build: (value) => `/effort ${String(value)}` }
  }
};
var MUSE_SESSION_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  // Muse has account-scoped IDs and no listing command: seed no picker; let worker-start pass the caller's --model.
  models: [],
  modelApply: {
    ...agentChoiceCliApply(
      "muse",
      [
        {
          kind: "value",
          names: ["--model"],
          lift: "separate-and-long-equals"
        }
      ],
      "--model"
    )
  },
  unknownModelOptions: [MUSE_EFFORT],
  exposesOptionsWithoutModel: true
};

// ../src/shared/agent-session/options/model-catalog/omp-model-list-probe.ts
function parseJsonObject(stdout) {
  const trimmed = stdout.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start === -1 || end <= start) {
      return null;
    }
    try {
      return JSON.parse(trimmed.slice(start, end + 1));
    } catch {
      return null;
    }
  }
}
function ompModelSelector(provider, model) {
  return provider && model ? `${provider}/${model}` : null;
}
function parseOmpModelList(stdout) {
  const parsed = parseJsonObject(stdout);
  if (!parsed || typeof parsed !== "object" || !("models" in parsed)) {
    return [];
  }
  const rows = parsed.models;
  if (!Array.isArray(rows)) {
    return [];
  }
  const byId = /* @__PURE__ */ new Map();
  for (const row of rows) {
    const value = row;
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      continue;
    }
    const provider = "provider" in value && typeof value.provider === "string" ? value.provider.trim() : "";
    const bareId = "id" in value && typeof value.id === "string" ? value.id.trim() : "";
    const selector = "selector" in value && typeof value.selector === "string" ? value.selector.trim() : "";
    const id = selector || ompModelSelector(provider, bareId);
    if (!id || byId.has(id)) {
      continue;
    }
    const name = "name" in value && typeof value.name === "string" ? value.name.trim() : "";
    const contextWindow = "contextWindow" in value && typeof value.contextWindow === "number" ? value.contextWindow : null;
    byId.set(id, {
      id,
      label: name || labelFromModelId(id),
      // Provider distinguishes identical model labels across accounts/providers.
      ...provider ? { description: provider } : {},
      ...contextWindow !== null && Number.isFinite(contextWindow) && contextWindow > 0 ? { contextWindowTokens: contextWindow } : {}
    });
  }
  return [...byId.values()];
}

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-omp.ts
function parseOmpCatalogModels(stdout) {
  return parseOmpModelList(stdout).map((model) => ({ ...model, options: [] }));
}
var OMP_THINKING = {
  id: "effort",
  label: "Thinking",
  category: "thought_level",
  kind: {
    type: "select",
    choices: [
      { value: "off", label: "Off" },
      { value: "minimal", label: "Minimal" },
      { value: "low", label: "Low" },
      { value: "medium", label: "Medium" },
      { value: "high", label: "High" },
      { value: "xhigh", label: "Extra high" },
      { value: "max", label: "Max" },
      { value: "auto", label: "Auto" }
    ],
    // OMP's own config decides the level when none is sent; no listed choice stands for it.
    defaultValue: ""
  },
  apply: agentChoiceCliApply(
    "omp",
    [{ kind: "value", names: ["--thinking"], lift: "separate-and-long-equals" }],
    "--thinking"
  )
};
var OMP_SESSION_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  // OMP models depend on configured provider keys; unknown /model IDs fail. Seed none, discover picker rows, and retain the hook-reported current model.
  models: [],
  modelApply: {
    ...agentChoiceCliApply(
      "omp",
      [
        {
          kind: "value",
          names: ["--model"],
          lift: "separate-and-long-equals"
        }
      ],
      "--model"
    ),
    // OMP only opens its TUI picker for /model; our extension applies the exact selector.
    midSession: { kind: "command", build: (value) => `/orca-model ${String(value)}` }
  },
  // Saved model IDs remain launch selections even when discovery no longer lists them.
  discoveredModelsAreAuthoritative: true,
  unknownModelOptions: [OMP_THINKING],
  listModels: { command: "omp models --json", parse: parseOmpCatalogModels }
};

// ../src/shared/agent-session/options/model-catalog/agent-model-catalog-ownership.ts
var EXPIRING_AGENT_MODEL_LISTING_TTL_MS = 15 * 6e4;

// ../src/shared/agent-session/options/reconciliation/structured-agent-session-effective-effort.ts
var PI_THINKING_LEVELS = [
  "off",
  "minimal",
  "low",
  "medium",
  "high",
  "xhigh",
  "max"
];

// ../src/shared/agent-session/options/catalog-providers/agent-session-option-catalog-pi.ts
var PI_LAUNCH_OPTION_CATALOG = {
  supportsWorkerLaunchPreferences: true,
  // Pi models depend on configured providers; ids are opaque `provider/id` selectors.
  models: [],
  modelApply: agentChoiceCliApply(
    "pi",
    [
      {
        kind: "value",
        names: ["--model"],
        lift: "separate-and-long-equals",
        // Pi's CLI fuzzy-matches `--model`; chats need exact ids, so Arguments never become a model choice.
        recognizes: () => false
      }
    ],
    "--model"
  ),
  unknownModelOptions: [
    {
      id: "effort",
      label: "Reasoning effort",
      category: "thought_level",
      kind: {
        type: "select",
        choices: PI_THINKING_LEVELS.map((level) => ({ value: level, label: level })),
        // Pi's own config decides the level when none is sent.
        defaultValue: ""
      },
      apply: agentChoiceCliApply(
        "pi",
        [
          {
            kind: "value",
            names: ["--thinking"],
            lift: "separate-and-long-equals",
            recognizes: (value) => PI_THINKING_LEVELS.includes(value)
          }
        ],
        "--thinking"
      )
    }
  ]
};

// ../src/shared/agent-launch/permissions/tui-agent-permissions.ts
var AUTO_TUI_AGENT_ARGS = {
  claude: "--permission-mode auto",
  "claude-agent-teams": "--permission-mode auto",
  codex: "--approve-for-me",
  // Why: Cursor's server classifier runs safe tool calls and asks for the rest; its ACP server has no such mode.
  cursor: "--auto-review",
  // Why: agy --mode auto approves safe actions and asks on risky ones; ACP chats keep their own modes.
  antigravity: "--mode auto"
};
var YOLO_TUI_AGENT_ARGS = {
  claude: "--dangerously-skip-permissions",
  codebuddy: "--dangerously-skip-permissions",
  "claude-agent-teams": "--dangerously-skip-permissions",
  openclaude: "--dangerously-skip-permissions",
  codex: "--dangerously-bypass-approvals-and-sandbox",
  qoder: "--dangerously-skip-permissions",
  "qoder-cn": "--dangerously-skip-permissions",
  gemini: "--yolo",
  antigravity: "--dangerously-skip-permissions",
  aider: "--yes-always",
  amp: "--dangerously-allow-all",
  kiro: "--trust-all-tools",
  crush: "--yolo",
  autohand: "--unrestricted",
  cline: "--auto-approve true",
  "command-code": "--yolo",
  continue: '--allow "*"',
  cursor: "--yolo",
  // Why: Kimi Code's --yolo is Ask When Needed; --auto is its Never Ask mode.
  kimi: "--auto",
  muse: "--yolo",
  // Why: ZCode gates tools by collaboration mode; `yolo` is its bypass-everything mode.
  zcode: "--mode yolo",
  "mistral-vibe": "--agent auto-approve",
  "qwen-code": "--approval-mode yolo",
  rovo: "--yolo",
  hermes: "--yolo",
  copilot: "--yolo",
  grok: "--permission-mode bypassPermissions",
  devin: "--permission-mode bypass --respect-workspace-trust false",
  ante: "--yolo",
  trae: "--yolo",
  droid: "--auto high"
};
var YOLO_TUI_AGENT_ENV = {
  goose: { GOOSE_MODE: "auto" },
  // Why: DSH 0.2 reads its launch permission plane from env; this is its official full-access preset.
  dsh: { DSH_PERMISSION_MODE: "danger-full-access" }
};
var PERMISSION_AGENT_IDS = Object.keys(TUI_AGENT_CONFIG).filter(
  (agent3) => agent3 in YOLO_TUI_AGENT_ARGS || agent3 in YOLO_TUI_AGENT_ENV
);

// ../src/shared/agent-launch/permissions/agent-chat-permission-support.ts
var CLAUDE_CHAT_PERMISSION_MODES = {
  modes: ["ask", "accept-edits", "auto", "full-access"]
};
var CODEX_CHAT_PERMISSION_MODES = {
  modes: ["ask", "auto", "full-access"]
};
var ACP_CHAT_PERMISSION_MODES = {
  modes: ["ask", "full-access"]
};
var ASK_WHEN_NEEDED_CHAT_PERMISSION_MODES = {
  modes: ["ask", "auto", "full-access"]
};
var EDIT_ACCEPTING_CHAT_PERMISSION_MODES = {
  modes: ["ask", "accept-edits", "full-access"]
};
var NATIVE_CHAT_AGENTS = [
  "claude",
  "codex",
  "grok",
  "opencode",
  "opencode2",
  "omp",
  "copilot",
  "cursor",
  "kimi",
  "kiro",
  "pi",
  "antigravity",
  "hermes",
  "goose",
  "aug",
  "kilo",
  "mimo-code",
  "gemini",
  "droid",
  "qwen-code",
  "cline",
  "devin",
  "codebuddy",
  "muse",
  "dsh",
  "qoder-cn"
];
var AGENT_CHAT_PERMISSION_MODES_BY_AGENT = {
  claude: CLAUDE_CHAT_PERMISSION_MODES,
  codex: CODEX_CHAT_PERMISSION_MODES,
  grok: ACP_CHAT_PERMISSION_MODES,
  opencode: ACP_CHAT_PERMISSION_MODES,
  opencode2: ACP_CHAT_PERMISSION_MODES,
  omp: ACP_CHAT_PERMISSION_MODES,
  // Copilot ACP exposes native Manual (`off`), Assisted (`auto`), and Allow All (`on`) permissions.
  copilot: ASK_WHEN_NEEDED_CHAT_PERMISSION_MODES,
  cursor: ACP_CHAT_PERMISSION_MODES,
  kimi: ASK_WHEN_NEEDED_CHAT_PERMISSION_MODES,
  kiro: ACP_CHAT_PERMISSION_MODES,
  goose: ASK_WHEN_NEEDED_CHAT_PERMISSION_MODES,
  droid: ASK_WHEN_NEEDED_CHAT_PERMISSION_MODES,
  // Pi asks no approvals, so its chats run with every tool it has, as its terminal does.
  pi: null,
  // AGY offers native Accept edits and Auto modes; full access is a launch flag.
  antigravity: CLAUDE_CHAT_PERMISSION_MODES,
  hermes: EDIT_ACCEPTING_CHAT_PERMISSION_MODES,
  // Auggie asks none unless its own tool permissions say so, as in its terminal.
  aug: null,
  kilo: ACP_CHAT_PERMISSION_MODES,
  "mimo-code": ACP_CHAT_PERMISSION_MODES,
  gemini: ACP_CHAT_PERMISSION_MODES,
  // Qwen's own modes: Auto Edit approves edits, and Auto has a model approve what is safe.
  "qwen-code": CLAUDE_CHAT_PERMISSION_MODES,
  cline: ACP_CHAT_PERMISSION_MODES,
  // Devin's own modes: Code approves edits, and Smart has a model approve what is safe.
  devin: CLAUDE_CHAT_PERMISSION_MODES,
  // CodeBuddy's own modes, as Claude Code's: Accept Edits, and Auto has a model review each action.
  codebuddy: CLAUDE_CHAT_PERMISSION_MODES,
  muse: ACP_CHAT_PERMISSION_MODES,
  dsh: ACP_CHAT_PERMISSION_MODES,
  "qoder-cn": ACP_CHAT_PERMISSION_MODES
};
var WITHOUT_FULL_ACCESS = new Map(
  Object.values(AGENT_CHAT_PERMISSION_MODES_BY_AGENT).flatMap(
    (support) => support ? [[support, { modes: support.modes.filter((mode) => mode !== "full-access") }]] : []
  )
);
function isNativeChatAgent(agent3) {
  return NATIVE_CHAT_AGENTS.some((entry) => entry === agent3);
}
function savableChatPermissionModes(agent3) {
  return isNativeChatAgent(agent3) ? AGENT_CHAT_PERMISSION_MODES_BY_AGENT[agent3] : null;
}

// ../src/shared/agent-launch/permissions/tui-agent-permission-choice.ts
var AGENT_PERMISSION_CHOICES = [
  "own",
  "ask",
  "accept-edits",
  "auto",
  "full-access"
];
var ASK_TUI_AGENT_ARGS = {
  claude: "--permission-mode default",
  "claude-agent-teams": "--permission-mode default",
  grok: "--permission-mode default",
  codex: "-a on-request -s read-only -c approvals_reviewer=user"
};
var ACCEPT_EDITS_TUI_AGENT_ARGS = {
  claude: "--permission-mode acceptEdits",
  "claude-agent-teams": "--permission-mode acceptEdits"
};
var ARGS_BY_CHOICE = {
  ask: ASK_TUI_AGENT_ARGS,
  "accept-edits": ACCEPT_EDITS_TUI_AGENT_ARGS,
  auto: AUTO_TUI_AGENT_ARGS,
  "full-access": YOLO_TUI_AGENT_ARGS
};
function agentPermissionArgs(agent3, choice) {
  return choice === "own" ? "" : ARGS_BY_CHOICE[choice][agent3] ?? "";
}
function agentPermissionEnv(agent3, choice) {
  return choice === "full-access" ? { ...YOLO_TUI_AGENT_ENV[agent3] } : {};
}
function agentPermissionHasTerminalChoice(agent3, choice) {
  if (choice === "own") {
    return AGENT_PERMISSION_CHOICES.some(
      (mode) => mode !== "own" && agentPermissionHasTerminalChoice(agent3, mode)
    );
  }
  return agentPermissionArgs(agent3, choice) !== "" || Object.keys(agentPermissionEnv(agent3, choice)).length > 0;
}
function supportsChoice(agent3, choice) {
  return choice === "own" || agentPermissionHasTerminalChoice(agent3, choice) || savableChatPermissionModes(agent3)?.modes.includes(choice) === true;
}
function agentPermissionChoices(agent3) {
  return AGENT_PERMISSION_CHOICES.filter((choice) => supportsChoice(agent3, choice));
}
var PERMISSION_CHOICE_AGENTS = Object.keys(TUI_AGENT_CONFIG).filter(
  (agent3) => isTuiAgent(agent3) && agentPermissionChoices(agent3).length > 1
);

// ../src/shared/agent-launch/permissions/agent-chat-permission-mode-option-id.ts
var AGENT_CHAT_PERMISSION_MODE_OPTION_ID = "permissionMode";

// ../src/shared/agent-launch/permissions/agent-chat-permission-values.ts
var AGENT_CHAT_PERMISSION_MODES = [
  "ask",
  "accept-edits",
  "auto",
  "full-access"
];

// ../src/shared/connector-asker-contract.ts
var CONNECTOR_ASKER_PLACE_KINDS = [
  "direct_message",
  "group_message",
  "public_channel",
  "private_channel",
  "channel",
  "issue",
  "pull_request"
];
var createPersonFields = () => ({
  userId: string2().min(1).max(128),
  name: string2().min(1).max(200).optional()
});
var ConnectorContextItem = lazyZodSchema(() => {
  const personFields = createPersonFields();
  return discriminatedUnion("kind", [
    object({ kind: literal("earlier"), ...personFields, text: string2() }),
    object({ kind: literal("no_access"), ...personFields, text: string2() }),
    object({ kind: literal("issue"), text: string2() }),
    object({ kind: literal("forwarded"), text: string2() }),
    object({
      kind: literal("quoted"),
      name: string2().min(1).max(200).optional(),
      // Its author isn't on Who can ask.
      noAccess: literal(true).optional(),
      text: string2()
    }),
    object({ kind: literal("unreadable") }),
    object({
      kind: literal("bot"),
      name: string2().min(1).max(200).optional(),
      text: string2()
    }),
    object({ kind: literal("more") })
  ]);
});
var MAX_EARLIER_OWN_MESSAGES = 10;
var MAX_EARLIER_OWN_TEXT = 4e3;
var MAX_EARLIER_OWN_FILES = 10;
var MAX_EPOCH_MS = 864e13;
var ConnectorEarlierOwnMessage = lazyZodSchema(
  () => object({
    text: string2().max(MAX_EARLIER_OWN_TEXT),
    at: number2().int().nonnegative().max(MAX_EPOCH_MS),
    messageRef: string2().min(1).max(2048).optional(),
    files: array(
      object({
        id: string2(),
        name: string2().max(1024),
        type: string2().optional(),
        size: number2().int().nonnegative().optional()
      })
    ).max(MAX_EARLIER_OWN_FILES).optional(),
    filesMore: literal(true).optional(),
    shared: literal(true).optional(),
    cut: literal(true).optional()
  })
);
var ConnectorEarlierOwn = lazyZodSchema(
  () => object({
    messages: array(ConnectorEarlierOwnMessage).min(1).max(MAX_EARLIER_OWN_MESSAGES),
    more: literal(true).optional()
  })
);
var ConnectorAskerVia = lazyZodSchema(
  () => object({ userId: string2().min(1).max(128), name: string2().min(1).max(200) }).optional().catch(void 0)
);
var ConnectorAsker = lazyZodSchema(
  () => object({
    ...createPersonFields(),
    role: _enum(["owner", "member"]),
    place: object({ kind: _enum(CONNECTOR_ASKER_PLACE_KINDS), id: string2().min(1).max(256) }),
    text: string2().min(1),
    context: array(ConnectorContextItem),
    // Shown with the asker's tag: where they wrote it, and their picture. Unchecked here; see
    // readConnectorMessageAsker for the hosts either may name.
    url: string2().min(1).max(2048).optional().catch(void 0),
    avatarUrl: string2().min(1).max(2048).optional().catch(void 0),
    // The message itself as an action ref, which `orca bot reply --react` reacts on.
    messageRef: string2().min(1).max(2048).optional().catch(void 0),
    // A bare mention's request; one this build can't read is dropped alone, and the bot then greets.
    earlierOwn: ConnectorEarlierOwn.optional().catch(void 0),
    via: ConnectorAskerVia,
    // Another Slack app on the bot's Who can ask wrote it, not a person: userId is its bot user.
    app: literal(true).optional().catch(void 0),
    // The Orca account the asker's Slack login is linked to, as the cloud stamped it: a teammate the
    // bot is shared with, asking through Slack.
    viaAccount: string2().min(1).max(128).optional().catch(void 0),
    // Orca's own lines on where it was asked (GitHub: the branch, how to post there): the agent reads
    // them after the message, and the chat doesn't show them.
    note: string2().min(1).max(4e3).optional().catch(void 0)
  })
);

// ../src/shared/connector-message-asker.ts
var LINK_HOSTS = {
  slack: ["app.slack.com"],
  github: ["github.com"],
  linear: ["linear.app"]
};
var AVATAR_HOSTS = [
  ".slack-edge.com",
  "avatars.githubusercontent.com",
  "public.linear.app"
];
function httpsHostIn(value, hosts) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) {
    return false;
  }
  return hosts.some(
    (host) => host.startsWith(".") ? url.hostname.endsWith(host) : url.hostname === host
  );
}
function isConnectorAskerLink(source, value) {
  const hosts = LINK_HOSTS[source];
  return hosts !== void 0 && httpsHostIn(value, hosts);
}
function isConnectorAvatarUrl(value) {
  return httpsHostIn(value, AVATAR_HOSTS);
}
var MAX_URL_LENGTH = 2048;
var optionalUrl = lazyZodSchema(
  () => string2().min(1).max(MAX_URL_LENGTH).optional().catch(void 0)
);
var optionalConnectorAvatarUrl = lazyZodSchema(
  () => optionalUrl.refine((url) => url === void 0 || isConnectorAvatarUrl(url)).catch(void 0)
);
var MAX_NO_ACCESS_LINES = 20;
var noAccessLine = lazyZodSchema(
  () => object({
    name: string2().min(1).max(200).optional().catch(void 0),
    text: string2().min(1).max(8e3)
  }).transform(({ name, text }) => ({
    ...name ? { name } : {},
    text
  }))
);
var askerSchema = lazyZodSchema(
  () => object({
    source: _enum(CONNECTOR_SOURCES),
    userId: string2().min(1).max(128),
    name: string2().min(1).max(200).optional().catch(void 0),
    role: _enum(["owner", "member"]),
    place: object({
      kind: _enum(CONNECTOR_ASKER_PLACE_KINDS),
      id: string2().min(1).max(256)
    }),
    url: optionalUrl,
    avatarUrl: optionalUrl,
    messageRef: string2().min(1).max(2048).optional().catch(void 0),
    via: ConnectorAskerVia,
    app: literal(true).optional().catch(void 0),
    viaAccount: string2().min(1).max(128).optional().catch(void 0),
    // Unreadable lines are left out one by one; the tag never depends on them.
    noAccess: array(unknown()).optional().catch(void 0).transform(
      (lines) => (lines ?? []).slice(-MAX_NO_ACCESS_LINES).flatMap((line3) => noAccessLine.safeParse(line3).data ?? [])
    )
  }).transform(
    ({ url, avatarUrl, name, noAccess, messageRef, ...asker }) => {
      return {
        ...asker,
        // Another Slack app is never the owner, whatever role came with it.
        ...asker.app ? { role: "member" } : {},
        ...name ? { name } : {},
        ...noAccess.length > 0 ? { noAccess } : {},
        ...url && isConnectorAskerLink(asker.source, url) ? { url } : {},
        ...avatarUrl && isConnectorAvatarUrl(avatarUrl) ? { avatarUrl } : {},
        // Only a ref in the asker's own source, so it can't point a reaction anywhere else.
        ...messageRef?.startsWith(`${asker.source}:`) ? { messageRef } : {}
      };
    }
  )
);

// ../src/shared/automations/scheduling/automation-schedule-calendar.ts
var MINUTE_MS = 6e4;
var DAY_MS = 24 * 60 * MINUTE_MS;
var OFFSET_BUCKET_MS = 15 * MINUTE_MS;

// ../src/shared/automations/scheduling/automation-cron-occurrence.ts
var CRON_SCAN_DAYS = 9 * 366;

// ../src/shared/bots/bot-look-around.ts
var LOOK_AROUND_EVERY_CHOICES = [
  "every-4h",
  "every-2h",
  "twice-daily",
  "mornings"
];
var LOOK_AROUND_FOCUS_MAX_LENGTH = 500;
var BotLookAroundSchema = lazyZodSchema(
  () => object({
    on: boolean2(),
    // A preset a newer client saved reads as the default rather than voiding the bot.
    every: _enum(LOOK_AROUND_EVERY_CHOICES).catch("every-4h"),
    weekdaysOnly: boolean2(),
    /** What to look for, in the owner's words; empty means anything waiting on them. */
    focus: string2().max(LOOK_AROUND_FOCUS_MAX_LENGTH),
    /** When it was last turned on; a slot before it is never caught up. Absent: on all along. */
    since: number2().optional()
  })
);

// ../src/shared/agent-session/options/protocol/agent-session-execution-options.ts
var AgentSessionExecutionOptionsSchema = lazyZodSchema(
  () => object({
    model: string2().min(1).max(256).optional(),
    effort: string2().min(1).max(64).optional(),
    personality: string2().min(1).max(64).optional(),
    fastMode: _enum(["true", "false"]).optional(),
    serviceTier: string2().min(1).max(64).optional(),
    interactionMode: _enum(["default", "plan"]).optional()
  })
);
function readAgentSessionExecutionOptions(value) {
  const parsed = AgentSessionExecutionOptionsSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}
var AgentSessionSelectionSchema = lazyZodSchema(
  () => AgentSessionExecutionOptionsSchema.omit({
    personality: true
  }).strict()
);

// ../src/shared/rpc-contract/agent-launch/agent-launch-settings-params.ts
var Agent = lazyZodSchema(
  () => custom((value) => typeof value === "string" && isTuiAgent(value))
);
var Value = lazyZodSchema(
  () => string2().max(8 * 1024).refine((value) => !value.includes("\0"), "Invalid value")
);
var ChoiceValue = lazyZodSchema(
  () => string2().min(1).max(512).refine((value) => !value.includes("\0"))
);
var OptionKey = lazyZodSchema(
  () => ChoiceValue.refine(
    (key) => !["__proto__", "constructor", "prototype", "agentId", "model", "permissionMode"].includes(key)
  )
);
var ChoicePatch = lazyZodSchema(
  () => object({
    model: ChoiceValue.nullable().optional(),
    options: record(OptionKey, ChoiceValue.nullable()).refine((value) => Object.keys(value).length <= 32).optional(),
    permissionMode: _enum([...AGENT_PERMISSION_CHOICES, "default"]).optional()
  }).strict()
);
var Name = lazyZodSchema(
  () => string2().min(1).max(256).regex(/^[A-Za-z_][A-Za-z0-9_]*$/, "Invalid variable name")
);
var AgentLaunchSettingsMutation = lazyZodSchema(
  () => discriminatedUnion("type", [
    object({
      type: literal("default"),
      agent: union([Agent, literal("blank"), _null3()]),
      setupOnly: boolean2().optional()
    }).strict(),
    object({ type: literal("availability"), agent: Agent, enabled: boolean2() }).strict(),
    object({
      type: literal("permissions"),
      mode: _enum(["manual", "yolo", "auto"]),
      agent: Agent.optional(),
      exceptAuto: literal(true).optional(),
      syncNativeChat: literal(true).optional()
    }).strict(),
    object({
      type: literal("permission"),
      choice: _enum([...AGENT_PERMISSION_CHOICES, "default"]),
      agent: Agent.optional(),
      withoutAuto: literal(true).optional()
    }).strict(),
    // A new permission choice value needs seed.v2: an unknown choice rejects the whole seed on older hosts.
    object({
      type: literal("seed-permission"),
      choice: _enum(AGENT_PERMISSION_CHOICES),
      // Agents this host doesn't know are dropped by the host, not refused.
      overrides: record(string2().max(64), _enum(AGENT_PERMISSION_CHOICES)).refine((value) => Object.keys(value).length <= 128)
    }).strict(),
    object({
      type: literal("launch-choices"),
      agent: Agent,
      patch: ChoicePatch.optional(),
      userArgs: Value.optional()
    }).strict().refine((value) => value.patch !== void 0 || value.userArgs !== void 0),
    object({ type: literal("command"), agent: Agent, value: Value }).strict(),
    object({ type: literal("arguments"), agent: Agent, value: Value }).strict(),
    object({ type: literal("user-arguments"), agent: Agent, value: Value }).strict(),
    object({ type: literal("environment-set"), agent: Agent, name: Name, value: Value }).strict(),
    object({ type: literal("environment-remove"), agent: Agent, name: Name }).strict()
  ])
);

// ../src/shared/native-chat/input/session-options/structured-launch-seed-options.ts
var STRUCTURED_LAUNCH_SEED_OPTION_IDS = [
  "model",
  "effort",
  "fastMode",
  "serviceTier"
];
var STRUCTURED_LAUNCH_OPTION_IDS = [
  ...STRUCTURED_LAUNCH_SEED_OPTION_IDS,
  "interactionMode",
  AGENT_CHAT_PERMISSION_MODE_OPTION_ID
];

// ../src/shared/bots/bot-launch.ts
var ChoiceValue2 = lazyZodSchema(
  () => string2().min(1).max(512).refine((value) => !value.includes("\0"))
);
var BotLaunchSchema = lazyZodSchema(
  () => object({
    model: ChoiceValue2.optional(),
    options: record(OptionKey, ChoiceValue2).refine((value) => Object.keys(value).length <= 32).optional()
  }).strict().refine(
    (launch) => readAgentSessionExecutionOptions({
      ...launch.options,
      ...launch.model ? { model: launch.model } : {}
    }) !== null,
    "Invalid launch choice"
  )
);

// ../src/shared/bots/bot-offer-answers.ts
var BotOfferAnswerSchema = lazyZodSchema(
  () => object({
    /** The transcript row the card is drawn on. */
    cardId: string2().min(1).max(512),
    /** The owner pressed Dismiss. */
    dismissed: literal(true).optional(),
    /** The owner took the card's action, on these: workspace ids, or import item indices. */
    sent: object({ chosen: array(string2().min(1).max(4096)).max(64) }).optional()
  })
);
var BotOfferAnswerParams = lazyZodSchema(
  () => object({
    botId: string2().min(1, "Missing bot id"),
    /** The chat the card sits in; the bot's Chat when absent. */
    sessionId: string2().min(1).optional(),
    text: string2().trim().min(1).max(1e5)
  })
);
var BOT_OFFER_ANSWER_FIELDS = ["dismissed", "sent"];
var BotOfferAnswerUpdateSchema = lazyZodSchema(
  () => BotOfferAnswerSchema.extend({
    claim: literal(true).optional(),
    release: _enum(BOT_OFFER_ANSWER_FIELDS).optional()
  })
);

// ../src/shared/bots/bot-cancelled-waits.ts
var BotCancelledWaitSchema = lazyZodSchema(
  () => object({
    automationId: string2().min(1).max(512),
    at: number2()
  })
);

// ../src/shared/bots/bot-avatar-color.ts
var BotAvatarColorSchema = lazyZodSchema(() => string2().regex(/^#[0-9a-f]{6}$/));

// ../src/shared/bots/bot-avatar-outfit.ts
var BotStoredOutfitSchema = lazyZodSchema(() => string2().regex(/^[a-z0-9-]{1,40}$/));

// ../src/shared/bots/bot-agents.ts
var BOT_AGENTS = [
  "claude",
  "codex",
  "antigravity",
  "grok",
  "opencode",
  "omp",
  "pi",
  "cursor",
  "hermes",
  "copilot",
  "opencode2",
  "kimi",
  "kiro",
  "aug",
  "goose",
  "kilo",
  "mimo-code",
  "gemini",
  "droid",
  "qwen-code",
  "cline",
  "devin",
  "codebuddy",
  "muse",
  "dsh",
  "qoder-cn"
];

// ../src/shared/bots/bot-team-shares.ts
var BOT_MAX_SHARES = 50;
var MAX_SHARE_EMAIL_LENGTH = 254;
function normalizeShareEmail(email3) {
  return email3.trim().toLowerCase();
}
var BotShareIdSchema = lazyZodSchema(() => string2().regex(/^[A-Za-z0-9_-]{1,128}$/));
var BotShareEmailSchema = lazyZodSchema(
  () => email2().max(MAX_SHARE_EMAIL_LENGTH).refine((email3) => email3 === normalizeShareEmail(email3))
);
var BotShareSchema = lazyZodSchema(
  () => discriminatedUnion("kind", [
    object({
      kind: literal("account"),
      shareId: BotShareIdSchema,
      accountId: string2().min(1).max(128),
      name: string2().min(1).optional(),
      email: BotShareEmailSchema,
      addedAt: number2(),
      /** When the teammate accepted it (a device of theirs asked to reach the bot); absent until then. */
      acceptedAt: number2().optional(),
      /** When the teammate declined it: it stays listed for the owner, as declined, never offered again. */
      declinedAt: number2().optional(),
      /** The teammate's Home Chat with the agent; absent until they first open it. */
      homeSessionId: string2().min(1).optional(),
      /** As Bot.chatStartedAt; an older host moving homeSessionId alone leaves it earlier, never later. */
      homeStartedAt: number2().optional().catch(void 0),
      /** As Bot.chatAgent; counts only while sessionId is homeSessionId, which older hosts move alone. */
      homeAgent: object({ sessionId: string2().min(1), agent: _enum(BOT_AGENTS) }).optional().catch(void 0)
    }),
    object({
      kind: literal("invite"),
      shareId: BotShareIdSchema,
      email: BotShareEmailSchema,
      addedAt: number2(),
      /** When its invite email last went out; absent while none has (its hourly limit, signed out). */
      emailedAt: number2().optional()
    })
  ])
);
function botItemActivityMarksSchema() {
  return record(
    string2().min(1),
    object({
      seen: number2().int().positive().optional(),
      cleared: number2().int().positive().optional(),
      unread: number2().int().positive().optional()
    }).strict()
  );
}
var BotSharePeopleFields = {
  /** Each teammate's own `itemsSeen`, by Orca account. */
  itemsSeenBy: lazyZodSchema(
    () => record(string2(), number2().int().nonnegative()).optional().catch(void 0)
  ),
  /** Each teammate's own `itemsCleared`, by Orca account. */
  itemsClearedBy: lazyZodSchema(
    () => record(string2(), number2().int().nonnegative()).optional().catch(void 0)
  ),
  /** Each teammate's own `itemActivityMarks`, by Orca account. */
  itemActivityMarksBy: lazyZodSchema(
    () => record(string2(), botItemActivityMarksSchema()).optional().catch(void 0)
  ),
  /** On a teammate's copy only: who is looking, the owner's name (null signed out) and the usable
   *  teammates, as its host names them for the Items filter and the People tab. Absent on the
   *  owner's own. */
  shareViewer: lazyZodSchema(
    () => object({
      accountId: string2(),
      ownerName: string2().nullable().transform((value) => value?.trim() || null),
      /** The owner's Home Chat, once opened, so a view of his workspace knows its Home tab. */
      ownerHomeSessionId: string2().optional(),
      /** When that Home began (Bot.chatStartedAt); older hosts drop it. */
      ownerHomeStartedAt: number2().optional().catch(void 0),
      teammates: array(
        object({
          accountId: string2(),
          name: string2().transform((value) => value.trim()),
          /** They accepted, so their workspace opens; older hosts drop it. */
          joined: literal(true).optional(),
          /** Their Home Chat, once opened, so a view of their workspace knows its Home tab. */
          homeSessionId: string2().optional(),
          /** When that Home began; older hosts drop it. */
          homeStartedAt: number2().optional().catch(void 0)
        })
      )
    }).optional().catch(void 0)
  )
};
var BotSharesSchema = lazyZodSchema(
  () => array(unknown()).transform(
    (entries) => entries.flatMap((entry) => BotShareSchema.safeParse(entry).data ?? []).slice(0, BOT_MAX_SHARES)
  )
);
var BOT_SHARES_FULL = `An agent can be shared with up to ${BOT_MAX_SHARES} people.`;

// ../src/shared/connector-bot-discord-contract.ts
var DISCORD_SNOWFLAKE_PATTERN = /^\d{17,20}$/;
var DISCORD_ROLE_MEMBER_PATTERN = /^&\d{17,20}$/;
var DiscordSnowflake = lazyZodSchema(() => string2().regex(DISCORD_SNOWFLAKE_PATTERN));
var DiscordRoleMember = lazyZodSchema(() => string2().regex(DISCORD_ROLE_MEMBER_PATTERN));
var EpochMs = lazyZodSchema(() => number2().int().nonnegative());
function tolerantArray(item) {
  return array(unknown()).transform(
    (items) => items.flatMap((entry) => {
      const parsed = item.safeParse(entry);
      return parsed.success ? [parsed.data] : [];
    })
  );
}
var ConnectorDiscordInstallResponse = lazyZodSchema(
  () => object({
    authorizeUrl: string2().url(),
    expiresAt: EpochMs
  })
);
var ConnectorDiscordUser = lazyZodSchema(
  () => object({
    userId: DiscordSnowflake,
    username: string2().min(1),
    displayName: string2(),
    defaultBotId: string2().nullable().optional()
  })
);
var ConnectorDiscordGuild = lazyZodSchema(
  () => object({
    guildId: DiscordSnowflake,
    name: string2(),
    installed: boolean2(),
    joined: boolean2(),
    defaultBotId: string2().nullable(),
    defaultBotByUserId: record(DiscordSnowflake, string2().nullable()).optional(),
    connectedAt: EpochMs.nullable()
  })
);
var ConnectorDiscordState = lazyZodSchema(
  () => object({
    allowed: boolean2(),
    canInstall: boolean2(),
    accounts: tolerantArray(ConnectorDiscordUser),
    defaultBotId: string2().nullable(),
    guilds: tolerantArray(ConnectorDiscordGuild)
  })
);
var ConnectorDiscordGuildListEntry = lazyZodSchema(
  () => object({
    guildId: DiscordSnowflake,
    name: string2(),
    joined: boolean2()
  })
);
var ConnectorDiscordGuildsResponse = lazyZodSchema(
  () => object({
    guilds: tolerantArray(ConnectorDiscordGuildListEntry)
  })
);
var ConnectorDiscordJoinGuildResponse = lazyZodSchema(
  () => object({
    guild: ConnectorDiscordGuild
  })
);
var ConnectorDiscordRole = lazyZodSchema(
  () => object({
    id: DiscordRoleMember,
    name: string2().min(1),
    color: number2().int().min(0).max(16777215),
    position: number2().int()
  })
);
var ConnectorDiscordSeenPerson = lazyZodSchema(
  () => object({
    id: DiscordSnowflake,
    name: string2(),
    handle: string2(),
    avatarUrl: string2().url().max(2048).optional(),
    lastSeenAt: EpochMs
  })
);
var ConnectorDiscordPeopleResponse = lazyZodSchema(
  () => object({
    roles: tolerantArray(ConnectorDiscordRole),
    people: tolerantArray(ConnectorDiscordSeenPerson),
    complete: boolean2()
  })
);
var ConnectorDiscordDisconnectResponse = lazyZodSchema(
  () => object({
    leftGuild: boolean2()
  })
);

// ../src/shared/connector-bot-telegram-contract.ts
var TELEGRAM_NUMERIC_ID_PATTERN = /^\d{1,20}$/;

// ../src/shared/connector-bot-lark-contract.ts
var LARK_REGIONS = ["feishu", "lark"];
var LarkRegionSchema = lazyZodSchema(() => _enum(LARK_REGIONS));
var LARK_GROUP_MSG_STATUSES = ["active", "pending_admin", "missing", "unknown"];
var LarkGroupMsgStatusSchema = lazyZodSchema(() => _enum(LARK_GROUP_MSG_STATUSES));
var LARK_GROUP_MSG_SCOPE = "im:message.group_msg";
var LARK_BASE_TENANT_SCOPES = [
  "im:message:send_as_bot",
  "im:message:update",
  "im:message.p2p_msg:readonly",
  "im:message.group_at_msg:readonly",
  // The same mentions when another bot writes them.
  "im:message.group_at_msg.include_bot:readonly",
  "im:message:readonly",
  "im:message.reactions:write_only",
  "im:resource",
  "im:chat:read",
  "im:chat.members:read",
  "im:chat.members:bot_access"
];
var LARK_SETUP_TENANT_SCOPES = [...LARK_BASE_TENANT_SCOPES, LARK_GROUP_MSG_SCOPE];

// ../src/shared/bots/bot-record-schemas.ts
var BOT_NEW_AGENT_PRIORITY = BOT_AGENTS.flatMap(
  (agent3) => agent3 === "antigravity" ? [] : agent3 === "pi" ? [agent3, "antigravity"] : [agent3]
);
var BOT_NAME_MAX_LENGTH = 64;
var BOT_HANDED_PAIRED_WORKSPACES_MAX = 50;
var BOT_MAX_MEMBERS = 200;
var BotNameText = lazyZodSchema(
  () => string2().trim().max(BOT_NAME_MAX_LENGTH).refine((name) => !/\p{Cc}/u.test(name), "Bot names cannot contain control characters")
);
var BotNameSchema = lazyZodSchema(
  () => BotNameText.refine((name) => name.length > 0, "Missing bot name")
);
var BotMemberSchema = lazyZodSchema(
  () => object({
    id: string2().min(1),
    name: string2(),
    /** The connector the id belongs to, e.g. `slack`. Absent on entries saved before sources, which are all Slack; any string, so a newer source never voids the bot. */
    source: string2().min(1).optional(),
    /** The service's workspace the id belongs to: a Linear workspace, or a Slack team. A Slack entry without one is in the bot's first Slack workspace. */
    workspaceId: string2().min(1).optional(),
    /** The service's picture of them, as it gave it when they were added; Slack's only. */
    avatarUrl: optionalConnectorAvatarUrl,
    /** `app`: another Slack app's bot user; `role`: a Discord role; `group`: a Feishu/Lark group. Absent for a person; an unknown kind reads as absent, so a newer one never voids the bot. */
    kind: _enum(["app", "role", "group"]).optional().catch(void 0)
  })
);
var BotNotificationsSchema = lazyZodSchema(
  () => object({
    needsPermission: boolean2(),
    taskComplete: boolean2(),
    couldNotFinish: boolean2()
  })
);
var BotSlackAppSchema = lazyZodSchema(
  () => object({ appId: string2().min(1), teamId: string2().min(1) })
);
var BotLinearSchema = lazyZodSchema(
  () => object({
    workspaceId: string2().min(1),
    workspaceName: string2(),
    /** linear.app/<urlKey>, which tells apart workspaces that share a name. */
    urlKey: string2().optional()
  })
);
var BotGitHubSchema = lazyZodSchema(
  () => object({
    removedInstallationIds: array(string2().min(1)).max(100).optional()
  })
);
var BotDiscordServerSchema = lazyZodSchema(
  () => object({
    guildId: string2().regex(DISCORD_SNOWFLAKE_PATTERN),
    guildName: string2()
  })
);
var BotTelegramBotSchema = lazyZodSchema(
  () => object({
    telegramBotId: string2().regex(TELEGRAM_NUMERIC_ID_PATTERN),
    botUsername: string2().min(1),
    botName: string2().optional(),
    ownerTelegramUserId: string2().min(1).optional(),
    ownerName: string2().optional(),
    ownerUsername: string2().optional()
  })
);
var BotLarkAppSchema = lazyZodSchema(
  () => object({
    appId: string2().min(1),
    region: LarkRegionSchema,
    botName: string2().optional(),
    tenantName: string2().optional(),
    ownerOpenId: string2().optional(),
    ownerName: string2().optional()
  })
);
var createBotLinkOwner = () => ({ ownerUserId: string2().min(1).optional() });
var BOT_MAX_CONNECTOR_WORKSPACES = 8;
var BOT_MAX_DISCORD_SERVERS = BOT_MAX_CONNECTOR_WORKSPACES - 1;
var BOT_MAX_SKILL_PROJECTS = 20;
var BotSlackLinkSchema = lazyZodSchema(() => BotSlackAppSchema.extend(createBotLinkOwner()));
var BotLinearLinkSchema = lazyZodSchema(() => BotLinearSchema.extend(createBotLinkOwner()));
var BotDiscordLinkSchema = lazyZodSchema(
  () => BotDiscordServerSchema.extend(createBotLinkOwner())
);
var BotTelegramLinkSchema = lazyZodSchema(() => BotTelegramBotSchema.extend(createBotLinkOwner()));
var BotLarkLinkSchema = lazyZodSchema(() => BotLarkAppSchema.extend(createBotLinkOwner()));
var BotItemsStaleSchema = lazyZodSchema(
  () => union([literal(3), literal(5), literal(7), literal(14), literal("never")])
);
var BotSchema = lazyZodSchema(
  () => object({
    id: string2().min(1),
    name: BotNameSchema,
    /** v1 bots live on this computer; SSH and WSL hosts come later. */
    hostId: literal(LOCAL_EXECUTION_HOST_ID),
    /** The home's name in ~/.orca/bots, reserved at create; never a path, so it cannot point outside. */
    folder: string2().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    /** The bot's home folder workspace, in the hidden Bots project group. */
    folderWorkspaceId: string2().min(1),
    agent: _enum(BOT_AGENTS),
    avatar: string2().nullable(),
    /** The mascot's tile color; absent or null, its own sky blue. Older hosts drop it. */
    avatarColor: BotAvatarColorSchema.nullable().optional().catch(void 0),
    /** What the mascot wears; absent or null, nothing. Kept as stored: one this version doesn't know draws
     *  as none (wornBotOutfit) but survives a save, for the version that added it. */
    avatarOutfit: BotStoredOutfitSchema.nullable().optional().catch(void 0),
    /** Mascot replaced by an automatic upload at the current revision. */
    generatedOverMascot: string2().optional().catch(void 0),
    /** Bumped by every picture, color or outfit write, so a write can require that none landed since it was
     *  asked for (bots.avatar.upload `expectedAvatarRevision`). Absent is 0; older hosts drop it. */
    avatarRevision: number2().int().nonnegative().optional().catch(void 0),
    /** Rotated when an explicit picture choice repairs a lost revision history. */
    avatarRevisionEpoch: uuid2().optional().catch(void 0),
    paused: boolean2(),
    /** An owner's override; absent, the bot's chats start like any native chat. */
    permissionMode: _enum(AGENT_CHAT_PERMISSION_MODES).optional(),
    /** On Default, by Home chat or group seat: the mode Orca last gave it, at creation or from the
     *  Settings default, or `picked` once it was found on another mode, picked in that chat, which it
     *  keeps until a reset to Default. A Home with no entry takes the default once; a seat with no
     *  entry follows only if already on the default, else it is `picked`. Older hosts drop it. */
    homePermissionFollowed: record(string2().min(1), _enum(["picked", "own", ...AGENT_CHAT_PERMISSION_MODES])).optional().catch(void 0),
    /** The owner's model and options for `agent`; absent on older bots and dropped by older hosts. */
    // A malformed value reads as unset rather than losing the whole bot.
    launch: BotLaunchSchema.optional().catch(void 0),
    notifications: BotNotificationsSchema,
    members: array(BotMemberSchema).max(BOT_MAX_MEMBERS),
    shares: BotSharesSchema.optional().catch(void 0),
    // Orca accounts and invites; members: Slack/GitHub/Linear-only
    /** The first of slackApps, kept for readers that know one workspace (older Orcas, the phone). */
    slack: BotSlackLinkSchema.nullable(),
    /** Every Slack workspace the bot is in, first one first; absent on bots saved before several. */
    slackApps: array(BotSlackLinkSchema).max(BOT_MAX_CONNECTOR_WORKSPACES).optional(),
    /** The workspace whose approval of Orca its Slack setup waits for. Host-only; older hosts drop it. */
    slackPending: string2().min(1).optional().catch(void 0),
    /** The first of linearWorkspaces, as `slack` is of slackApps. */
    linear: BotLinearLinkSchema.nullable().default(null),
    linearWorkspaces: array(BotLinearLinkSchema).max(BOT_MAX_CONNECTOR_WORKSPACES).optional(),
    github: BotGitHubSchema.extend(createBotLinkOwner()).nullable().default(null),
    /** Connected Discord servers; absent on older records, dropped cleanly if malformed. */
    discordServers: array(BotDiscordLinkSchema).max(BOT_MAX_DISCORD_SERVERS).optional().catch(void 0),
    /** Connected local Telegram bots; absent on older records, dropped cleanly if malformed. */
    telegramBots: array(BotTelegramLinkSchema).max(BOT_MAX_CONNECTOR_WORKSPACES).optional().catch(void 0),
    /** Connected local Feishu/Lark apps; absent on older records, dropped cleanly if malformed. */
    larkApps: array(BotLarkLinkSchema).max(BOT_MAX_CONNECTOR_WORKSPACES).optional().catch(void 0),
    /** Whether a new Slack thread's chat posts the owner's Orca messages back to it; absent is on.
     *  Teammates' DMs and group DMs start off whatever this says. */
    slackMirror: boolean2().optional().catch(void 0),
    /** The bot may use the Google accounts signed in on its host, for its owner's own requests. Absent is off. */
    google: boolean2().optional(),
    /** The accounts it may use while `google` is on; absent is every account, now and later. A malformed
     *  list reads as none, never as every account. */
    googleAccounts: array(string2().min(1).max(320)).max(100).optional().catch([]),
    /** Its sessions also take the host's MCP server list (and so its sign-ins); absent is off. Only
     *  bots.tools.setHostMcpServers sets it, never the bot itself. Older hosts drop it. */
    hostMcpServers: boolean2().optional().catch(void 0),
    /** Projects (repo ids) whose skills the bot loads when a chat starts; absent is none. */
    skillProjects: array(string2().min(1)).max(BOT_MAX_SKILL_PROJECTS).optional(),
    /** Optional bound Project id; absent keeps the bot as a standalone folder bot. Older hosts drop it. */
    projectId: string2().min(1).max(256).optional().catch(void 0),
    /** Explicit owner-approved subset of the bound Project's declared secret names this bot may use.
     *  Absent or malformed reads as none — never ambient inheritance. */
    projectSecretGrants: array(string2().min(1).max(128)).max(100).optional().catch([]),
    /** Its place in the sidebar's Bots list, set by a drag; a bot without one follows the placed bots. */
    sidebarOrder: number2().int().nonnegative().optional(),
    /** The bot's Chat, its one ongoing conversation; null until first opened. */
    chatSessionId: string2().min(1).nullable().default(null),
    /** When chatSessionId became its Chat; its row line leaves out what finished before. Older hosts drop it. */
    chatStartedAt: number2().optional().catch(void 0),
    /** The agent its Chat belongs to; an in-chat harness switch never changes it. Older hosts drop it. */
    chatAgent: _enum(BOT_AGENTS).optional().catch(void 0),
    /** Look around, once changed; absent is on with the defaults. Older hosts drop it. */
    // A malformed value reads as unset rather than losing the whole bot.
    lookAround: BotLookAroundSchema.optional().catch(void 0),
    /** Nightly Tidy-up of its memory, once turned off (by its owner, or after it kept failing);
     *  absent is on. Older hosts drop it. */
    tidyUp: BotTidyUpSchema.optional().catch(void 0),
    /** Days an untouched item waits before it moves to Stale, or never;
     *  absent is 5. Older hosts drop it. */
    itemsStale: BotItemsStaleSchema.optional().catch(void 0),
    /** The newest item event its owner has seen in its Items tab; absent is none. Older hosts drop it. */
    itemsSeen: number2().int().nonnegative().optional().catch(void 0),
    /** Activity's clear of the bot's items through this event: a Needs you item with no newer event, the owner's
     *  included, stays cleared. Absent is none. Older hosts drop it. */
    itemsCleared: number2().int().nonnegative().optional().catch(void 0),
    ...BotSharePeopleFields,
    /** Activity's read / clear / unread marks on its Needs you items, by item uid, shared by every device
     *  its owner uses. Older hosts drop it. */
    itemActivityMarks: botItemActivityMarksSchema().optional().catch(void 0),
    /** Set at create: the Chat runs first-run setup until SOUL.md is written. Older bots never have it. */
    firstRun: literal(true).optional(),
    /** The one-time "you can ask me to do code work myself" line, `due` or `shown`; absent until the
     *  bot's next worker start decides it. Older hosts drop it. */
    codeWorkTip: _enum(["due", "shown"]).optional().catch(void 0),
    remoteOfferKickoff: literal(true).optional().catch(void 0),
    /** New bots its owner created from this bot's bot-create cards, by card, so each card stays Created
     *  however the new bot is renamed, and can't create a second one. */
    acceptedOffers: array(object({ offerId: string2().min(1), botId: string2().min(1) })).optional().catch(void 0),
    /** What its owner answered on its offer cards, by card. */
    offerAnswers: array(BotOfferAnswerSchema).optional().catch(void 0),
    /** Workspaces on a paired computer its owner handed it: their store holds the link, so Activity
     *  asks that computer for their agents. An entry whose workspace moved elsewhere is dropped. */
    handedPairedWorkspaces: array(
      object({
        environmentId: string2().min(1),
        worktreeId: string2().min(1),
        /** When it was handed over: only a computer's answer asked after this can prove a move away. */
        at: number2().optional()
      })
    ).max(BOT_HANDED_PAIRED_WORKSPACES_MAX).optional().catch(void 0),
    /** Its waits cancelled before they ended, newest last. */
    cancelledWaits: array(BotCancelledWaitSchema).optional().catch(void 0),
    /** The other app's bot it was made from, so importing that bot again offers this one. */
    importedFrom: BotImportedFromSchema.optional().catch(void 0),
    /** The shared link it was made from. */
    sharedFrom: BotSharedFromSchema.optional().catch(void 0),
    /** The built-in template it was made from. */
    templateId: string2().max(64).optional().catch(void 0),
    createdAt: number2(),
    updatedAt: number2()
  })
);

// ../src/shared/google/google-scopes.ts
var GOOGLE_SERVICE_CHOICES = ["gmail", "calendar", "files"];
var SCOPE = "https://www.googleapis.com/auth/";
var GOOGLE_SERVICE_INFO = {
  // gmail.modify covers read, draft, send, labels and archive.
  gmail: { label: "Gmail", scopes: [`${SCOPE}gmail.modify`], api: "gmail.googleapis.com" },
  calendar: {
    label: "Calendar",
    // calendarlist.readonly: which calendars there are, their names and time zones;
    // events.freebusy: when other people are busy, for suggest-time.
    scopes: [
      `${SCOPE}calendar.events`,
      `${SCOPE}calendar.calendarlist.readonly`,
      `${SCOPE}calendar.events.freebusy`
    ],
    api: "calendar-json.googleapis.com"
  },
  drive: { label: "Drive", scopes: [`${SCOPE}drive`], api: "drive.googleapis.com" },
  docs: { label: "Docs", scopes: [`${SCOPE}documents`], api: "docs.googleapis.com" },
  sheets: { label: "Sheets", scopes: [`${SCOPE}spreadsheets`], api: "sheets.googleapis.com" },
  // Name lookup, read-only: the person's contacts, people they emailed, and the company directory.
  contacts: {
    label: "Contacts",
    scopes: [
      `${SCOPE}contacts.readonly`,
      `${SCOPE}contacts.other.readonly`,
      `${SCOPE}directory.readonly`
    ],
    api: "people.googleapis.com"
  }
};
var servicesScopes = (services) => services.flatMap((service) => GOOGLE_SERVICE_INFO[service].scopes);
var GOOGLE_BASE_SCOPES = [
  "openid",
  "email",
  ...servicesScopes(["contacts"])
];

// ../src/shared/google/google-setup-run.ts
var GOOGLE_SETUP_STEPS = [
  // Which Google account, and whether it's work or personal.
  "account",
  "project",
  "apis",
  // The sign-in screen: app name, support email, audience, contact (holds the policy box).
  "branding",
  // A personal app's home page, privacy link and domain on Branding, so it can be published.
  "links",
  "publish",
  // The Desktop OAuth client and its key file.
  "client",
  // The owner's own sign-in with the new app, then turning Google on for the bot.
  "connect"
];
var GOOGLE_SETUP_MODES = ["do-it-for-me", "guide-here", "guide-browser"];
var GOOGLE_SETUP_RUN_MODES = [...GOOGLE_SETUP_MODES, "unchosen"];
var GOOGLE_SETUP_STEP_STATUSES = [
  "pending",
  "active",
  // Waiting on the person: a box only they may tick, or a step handed to them.
  "needs-user",
  "done",
  "failed",
  "skipped"
];
var Text = (max) => string2().min(1).max(max);
var GoogleSetupStepStateSchema = lazyZodSchema(
  () => object({
    status: _enum(GOOGLE_SETUP_STEP_STATUSES),
    /** Who did it, once done: the bot or the person. */
    by: _enum(["bot", "user"]).optional(),
    /** Epoch ms of the last change. */
    at: number2().optional(),
    /** What the person needs to do, or what went wrong, in the bot's words. */
    note: Text(500).optional()
  })
);
var GoogleSetupAnswerSchema = lazyZodSchema(
  () => object({
    /** The choice ids, in the card's own words ("gmail", "do-it-for-me", "dana@acme.com"). */
    values: array(Text(320)).max(20),
    at: number2(),
    /** Typed in chat and recorded by the bot, rather than clicked on the card. */
    typed: literal(true).optional()
  })
);
var GOOGLE_SETUP_CARDS = ["path", "account", "kind", "services", "step"];
var GoogleSetupRunSchema = lazyZodSchema(
  () => object({
    id: Text(80),
    botId: Text(200),
    state: _enum(["running", "done", "failed", "cancelled"]),
    mode: _enum(GOOGLE_SETUP_RUN_MODES),
    /** "Let me do this one": the person does this one step, whatever the mode. */
    personStep: _enum(GOOGLE_SETUP_STEPS).optional(),
    steps: partialRecord(_enum(GOOGLE_SETUP_STEPS), GoogleSetupStepStateSchema),
    account: Text(320).optional(),
    /** The Google accounts signed in on the setup page, as the bot read them; two or more get a pick card. */
    accounts: array(Text(320)).max(10).optional(),
    kind: _enum(["work", "personal"]).optional(),
    services: array(_enum(GOOGLE_SERVICE_CHOICES)).optional(),
    projectId: Text(120).optional(),
    /** Started over an app already on this computer: only a key saved after the start is this setup's. */
    newApp: literal(true).optional(),
    /** Whose Home Chat the run's cards and turns are in, stamped when it starts; absent (a run an
     *  older build started), they post nowhere until a person's button claims it. Older builds drop it. */
    home: union([literal("owner"), object({ accountId: Text(200) })]).optional(),
    /** The browser page the setup runs in; while the person clicks, the bot only reads it. */
    browserPageId: Text(200).optional(),
    answers: partialRecord(_enum(GOOGLE_SETUP_CARDS), GoogleSetupAnswerSchema).default({}),
    lastError: Text(500).optional(),
    /** Orca saw the key fail to arrive (a refused download, or done refused for want of it); the
     *  owner's card then offers Make a new key and Import a key file. */
    keyMissed: object({ at: number2(), reason: Text(500).optional() }).optional(),
    /** The newest copy Orca wrote of each card (by `googleSetupCardKey`), so only it acts. */
    cardCopies: record(string2(), number2().int().nonnegative()).optional(),
    restarted: literal(true).optional(),
    cardWrites: record(string2(), object({ chat: Text(512), copy: number2().int().nonnegative() })).optional(),
    cardChats: record(string2(), Text(512)).optional(),
    startedAt: number2(),
    updatedAt: number2(),
    /** Raised on every change, so a card re-reads only when it moved. */
    revision: number2().int().nonnegative()
  })
);

// ../src/shared/bots/bot-connector-offer.ts
var CONNECTOR_OFFER_SOURCES = ["slack", "linear", "github", "google"];
var CONNECTOR_OFFER_NAMES = {
  ...CONNECTOR_SOURCE_NAMES,
  google: "Google"
};
var OFFER_SOURCES = [...CONNECTOR_OFFER_SOURCES, "webhook"];
var ConnectorOfferSchema = lazyZodSchema(
  () => object({
    botId: string2().min(1),
    source: _enum(OFFER_SOURCES),
    /** A GitHub organization the owner named that the bot isn't in yet: the card adds it. */
    workspace: string2().trim().min(1).max(200).optional(),
    /** Already connected: the card adds access (GitHub repositories or organizations, or another
     *  Slack or Linear workspace). */
    addAccess: literal(true).optional(),
    /** The host is signed out of Orca: the card is a Sign in line for the source's events. */
    signIn: literal(true).optional()
  })
);

// ../src/shared/bot-avatar.ts
var BOT_MASCOT_IDS = [
  "A1",
  "B1",
  "D1",
  "E1",
  "F1",
  "G1",
  "H1",
  "H2",
  "I1",
  "J1",
  "K2",
  "L2",
  "M1",
  "N1",
  "O1",
  "P3",
  "Q1",
  "R3",
  "S2",
  "T1"
];
var RETIRED_BOT_MASCOT_IDS = ["S2"];
var PICKABLE_BOT_MASCOT_IDS = BOT_MASCOT_IDS.filter(
  (id) => !RETIRED_BOT_MASCOT_IDS.includes(id)
);
var MAX_BOT_AVATAR_BYTES = 2 * 1024 * 1024;
var MAX_BOT_AVATAR_SOURCE_BYTES = 10 * 1024 * 1024;
function isBotMascotId(value) {
  return BOT_MASCOT_IDS.some((id) => id === value);
}

// ../src/shared/bots/bot-made-for-workspaces.ts
var HandedWorkspaceSchema = lazyZodSchema(
  () => object({
    id: string2().min(1),
    name: string2().trim().min(1).max(200)
  })
);
var HANDED_WORKSPACES_MAX = 20;

// ../src/shared/remote-runtime/host-status/runtime-host-descriptor.ts
var RuntimeHostDescriptorSchema = object({
  installationId: string2().regex(/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/),
  machineBinding: string2().regex(/^[A-Za-z0-9_-]{43}$/).optional()
});

// ../src/shared/text/regex-escaping.ts
function escapeRegex2(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ../src/shared/bots/bot-proposal.ts
var line = (max) => string2().trim().min(1).max(max);
var BOT_PURPOSE_MAX_LENGTH = 1e3;
var BotProposalSeedSchema = object({
  /** One sentence: what the bot is for. SOUL.md's first paragraph, so `bot list` shows it. */
  purpose: line(BOT_PURPOSE_MAX_LENGTH),
  watches: line(300).optional(),
  does: line(500).optional(),
  /** Where and how often it reports ("Here, weekday mornings"). */
  reports: line(200).optional(),
  /** Automations it should set up once its owner agrees ("Weekdays 9:00: triage new relay issues"). */
  automations: array(line(200)).max(3).optional(),
  /** A built-in template's id; an id this build doesn't know shows no "From" line. */
  templateId: string2().max(64).optional()
});
var BotOfferDestinationSchema = lazyZodSchema(
  () => RuntimeHostDescriptorSchema.pick({ installationId: true }).extend({
    version: literal(1),
    label: string2().min(1)
  })
);
var BotProposalSchema = lazyZodSchema(
  () => BotProposalSeedSchema.extend({
    name: BotNameSchema,
    /** A mascot id; absent, the new bot gets a random one. */
    mascot: string2().refine(isBotMascotId).optional(),
    /** Workspaces it is made for: its first turn offers to take them over. */
    worktrees: array(HandedWorkspaceSchema).max(HANDED_WORKSPACES_MAX).optional(),
    /** The agent a bot's card asks for (`--agent`); absent, the card makes it on its proposer's. */
    agent: _enum(BOT_AGENTS).optional(),
    launch: BotLaunchSchema.optional(),
    destination: BotOfferDestinationSchema.optional()
  })
);
var PROPER_NAMES = /* @__PURE__ */ new Set([...Object.values(BOT_CONNECTOR_NAMES), "Orca"]);
var READ_ONLY_START = "- Change anything (comments, labels, pull requests, posts anywhere but here) until my owner says I can. I start by reading and reporting only.";
var NL = "\\r?\\n";
var PROPOSAL_SOUL = new RegExp(
  `^# .+${NL}${NL}.+${NL}${NL}(?:## How I work${NL}${NL}(?:- (?:Watches|Does|Reports|Automations to set up once my owner agrees): .+${NL}|- Started from the .+ template\\.${NL})+${NL})?## Never${NL}${NL}${escapeRegex2(READ_ONLY_START)}$`
);
var BotCreateOfferSchema = lazyZodSchema(
  () => object({
    /** The bot that proposed it. */
    botId: string2().min(1),
    /** This card's own id: creating from it, directly or through Edit, records the new bot against it. */
    offerId: string2().min(1),
    proposal: BotProposalSchema,
    offeredAt: number2()
  })
);

// ../src/shared/bots/bot-import-cards.ts
var line2 = (max) => string2().trim().min(1).max(max);
var BOT_IMPORT_PLAN_GROUPS = ["comes", "changed", "already", "stays"];
var BOT_IMPORT_PLAN_MAX_ITEMS = 40;
var BotImportPlanItemSchema = lazyZodSchema(
  () => object({
    group: _enum(BOT_IMPORT_PLAN_GROUPS),
    /** What it is, in the owner's words: "3 schedules", "Who Molty is". */
    what: line2(120),
    /** Where it goes here: "Soul", "paused automations". */
    to: line2(80).optional(),
    /** One line on why, or what changes. */
    why: line2(240)
  })
);
var BotImportPlanInputSchema = lazyZodSchema(
  () => object({
    /** The old app, as the owner knows it: "OpenClaw". */
    app: line2(60),
    /** The old bot's name. */
    name: line2(120),
    /** True when this bot was imported from it before, so the plan only brings what's new. */
    again: boolean2().optional(),
    items: array(BotImportPlanItemSchema).min(1).max(BOT_IMPORT_PLAN_MAX_ITEMS)
  })
);
var BotImportPlanSchema = lazyZodSchema(
  () => BotImportPlanInputSchema.extend({ botId: string2().min(1) })
);
var BOT_IMPORT_DONE_KINDS = [
  "soul",
  "memory",
  "abilities",
  "automations",
  "tools",
  "other"
];
var BotImportDoneInputSchema = lazyZodSchema(
  () => object({
    app: line2(60),
    name: line2(120),
    created: array(
      object({
        kind: _enum(BOT_IMPORT_DONE_KINDS),
        /** "Soul", "3 automations". */
        what: line2(80),
        /** "paused", "12 facts, 6 topics". */
        detail: line2(200).optional()
      })
    ).max(12),
    /** What stayed in the old app, each in a few words. */
    stayed: array(line2(80)).max(12),
    /** Schedules that came over paused, so the card says to turn them on once the old bot is off. */
    paused: number2().int().min(0).max(500)
  })
);
var BotImportDoneSchema = lazyZodSchema(
  () => BotImportDoneInputSchema.extend({ botId: string2().min(1) })
);

// ../src/shared/bots/bot-request-card.ts
var BotRequestCardSchema = lazyZodSchema(
  () => object({
    toBotId: string2().min(1),
    toBotName: string2().min(1).max(200),
    purpose: _enum(["question", "handoff"]),
    subject: string2().max(300),
    /** The request's mail; absent when Orca refused to send it. */
    messageId: string2().min(1).optional(),
    /** Why it wasn't sent: a bot-request refusal code. */
    refusal: string2().min(1).max(80).optional(),
    /** Sent to an agent on a computer paired to this host (`send --on-client`): that computer, by its
     *  installation id and name. An older client drops it and shows the plain line. */
    client: object({ installationId: string2().min(1), computer: string2().max(200) }).optional()
  })
);

// ../src/shared/google/google-setup-card.ts
var GOOGLE_SETUP_CARD_KINDS = [
  "path",
  "account",
  "services",
  "progress",
  "step",
  "connect",
  "connected"
];
var GoogleSetupCardRefSchema = lazyZodSchema(
  () => object({
    botId: string2().min(1).max(200),
    /** The run it belongs to; a card from an earlier run says it ended rather than showing this one. */
    runId: string2().min(1).max(80),
    card: _enum(GOOGLE_SETUP_CARD_KINDS),
    /** The step a `step` card is about. */
    step: _enum(GOOGLE_SETUP_STEPS).optional(),
    /** Which copy this is, when Orca writes the card more than once; the run names the newest. */
    copy: number2().int().nonnegative().optional()
  })
);

// ../src/shared/composio/composio-setup-card.ts
var COMPOSIO_SETUP_CARD_KINDS = ["key", "connect", "ready", "events"];
var ComposioSetupAppSchema = lazyZodSchema(
  () => object({
    slug: string2().regex(/^[a-z0-9][a-z0-9_-]{0,99}$/),
    name: string2().trim().min(1).max(100)
  })
);
var ComposioSetupCardRefSchema = lazyZodSchema(
  () => object({
    botId: string2().min(1).max(200),
    card: _enum(COMPOSIO_SETUP_CARD_KINDS),
    /** The app the setup is for; a `key` card started with no app has none. */
    app: ComposioSetupAppSchema.optional(),
    /** An `events` card's webhook and Composio trigger, and the trigger's settings as JSON. */
    hookId: string2().min(1).max(200).optional(),
    trigger: object({
      slug: string2().regex(/^[A-Z0-9_]{1,120}$/),
      name: string2().trim().min(1).max(200),
      config: string2().max(2e3).optional()
    }).optional(),
    /** `expired`: a `connect` card Orca put up because a sign-in expired, not because the bot asked;
     *  reconnecting from it tells only the owner. */
    reason: literal("expired").optional(),
    /** "Step 1 of 2"; absent when the card is the only step. */
    step: object({ index: number2().int().min(1), total: number2().int().min(2) }).optional()
  })
);

// ../src/shared/native-chat/transcript/events/sent-session-request.ts
var SentSessionRequestSchema = lazyZodSchema(
  () => object({
    purpose: _enum(["question", "handoff"]),
    recipient: string2().min(1).max(200),
    subject: string2().max(300)
  })
);

// ../src/shared/native-chat/mcp-apps/native-chat-mcp-app.ts
var MCP_APP_MAX_SNAPSHOT_BYTES = 3 * 1024 * 1024;

// ../src/shared/orchestration/workers/structured-worker-handle.ts
var STRUCTURED_WORKER_HANDLE_PREFIX = "structworker_";

// ../src/shared/terminal/terminal-handle-prefix.ts
var TERMINAL_HANDLE_PREFIXES = ["term_", STRUCTURED_WORKER_HANDLE_PREFIX];
function isTerminalHandle(token) {
  return TERMINAL_HANDLE_PREFIXES.some((prefix) => token.startsWith(prefix));
}

// ../src/shared/agent-session/identity/orca-session-address.ts
function isOrcaSessionId(id) {
  return isAgentSessionId(id) && !isTerminalHandle(id);
}

// ../src/shared/agent-session/journal/agent-session-message-source.ts
function agentMessageSenderName(value) {
  return normalizeAgentSessionConversationName(value);
}
var orcaSessionIdSchema = lazyZodSchema(
  () => custom((value) => typeof value === "string" && isOrcaSessionId(value))
);
var contentRangeSchema = lazyZodSchema(
  () => tuple([number2().int().nonnegative(), number2().int().nonnegative()])
);
var mailContentSchema = lazyZodSchema(
  () => object({
    subject: contentRangeSchema,
    body: contentRangeSchema.optional(),
    payload: contentRangeSchema.optional()
  })
);
var mailNoticeSchema = lazyZodSchema(
  () => object({
    message: literal("mail-notice"),
    mailbox: string2(),
    dispatchId: string2().nullable(),
    messages: array(
      object({
        messageId: string2(),
        runId: string2(),
        from: string2(),
        senderIndex: salvagedOptional("senderIndex", number2().int().nonnegative()),
        content: salvagedOptional("content", mailContentSchema),
        urgent: salvagedOptional("urgent", literal(true)),
        ownerSourced: salvagedOptional("ownerSourced", literal(true))
      })
    ),
    itemOwner: salvagedOptional("itemOwner", botItemOwnerSchema)
  })
);
var taskSchema = lazyZodSchema(
  () => object({
    message: literal("task"),
    runId: string2(),
    taskId: string2(),
    dispatchId: string2()
  })
);
var senderSchema = lazyZodSchema(
  () => object({
    party: object({
      address: string2().min(1),
      terminalHandle: string2().nullable(),
      orcaSessionId: orcaSessionIdSchema.nullable()
    }),
    // Any bounded string: a kind a newer build knows still draws as its first letter.
    agent: salvagedOptional("agent", string2().min(1).max(AGENT_TYPE_MAX_LENGTH)),
    relation: salvagedOptional("relation", _enum(["worker", "coordinator", "none"])),
    toConversation: salvagedOptional("toConversation", literal(true)),
    answerDeliveryId: salvagedOptional("answerDeliveryId", string2().min(1)),
    bot: salvagedOptional("bot", literal(true)),
    host: salvagedOptional("host", string2().transform(agentMessageSenderName).pipe(string2())),
    botAvatar: salvagedOptional("botAvatar", string2().min(1).max(200)),
    botId: salvagedOptional("botId", string2().min(1).max(200)),
    botHostId: salvagedOptional("botHostId", string2().min(1).max(200)),
    teammate: salvagedOptional("teammate", literal(true)),
    name: unknown().transform(agentMessageSenderName)
  })
);
var sourceSchema = lazyZodSchema(
  () => object({
    kind: openEnum(["agent"], "agent"),
    senders: salvagedField("senders", salvagingArray(senderSchema), () => []),
    orchestration: salvagedOptional(
      "orchestration",
      discriminatedUnion("message", [mailNoticeSchema, taskSchema])
    ).transform((orchestration) => orchestration ?? null)
  })
);

// ../src/shared/automations/automation-run-message.ts
var finite = lazyZodSchema(() => number2().finite());
var optionalText = lazyZodSchema(() => string2().optional());
var WaitEndingSchema = lazyZodSchema(
  () => discriminatedUnion("kind", [
    object({ kind: literal("event"), at: finite, actor: optionalText }),
    object({ kind: literal("deadline"), at: finite }),
    object({ kind: literal("expired"), at: finite })
  ])
);
var EVENT_SOURCES = {
  slack: true,
  github: true,
  linear: true,
  webhook: true,
  gmail: true,
  calendar: true
};
var EventSourceSchema = lazyZodSchema(
  () => custom(
    (value) => typeof value === "string" && Object.hasOwn(EVENT_SOURCES, value)
  )
);
var AutomationFactsSchema = lazyZodSchema(
  () => custom(
    (value) => typeof value === "object" && value !== null && "id" in value && typeof value.id === "string" && value.id.length > 0 && "name" in value && typeof value.name === "string"
  )
);
var EventSchema = lazyZodSchema(
  () => object({
    source: EventSourceSchema,
    event: string2().min(1),
    occurredAt: finite,
    place: optionalText,
    url: optionalText,
    actor: optionalText,
    replayed: literal(true).optional(),
    text: optionalText,
    textShortened: literal(true).optional(),
    asker: _enum(["owner", "member", "other"]).optional(),
    webhook: object({
      hookId: string2(),
      callId: string2(),
      sample: literal(true).optional(),
      firstCall: literal(true).optional()
    }).optional()
  })
);
var AutomationRunMessageSchema = lazyZodSchema(
  () => object({
    runId: string2().min(1),
    automation: AutomationFactsSchema,
    trigger: _enum(["scheduled", "event", "manual"]),
    scheduledFor: finite.optional(),
    wait: WaitEndingSchema.optional(),
    toConversation: literal(true).optional(),
    event: EventSchema.optional(),
    instructionsLength: number2().int().nonnegative(),
    home: string2().min(1).max(128).optional()
  })
);

// scripts/mock-server-forked-chats-scenario.ts
var REPO_PATH = "/tmp/orca-mobile-repro/orca";
var WORKTREE_PATH = `${REPO_PATH}/worktrees/forks`;
var WORKTREE_ID = `repo-1::${WORKTREE_PATH}`;
var CHATS = [
  {
    sessionId: "chat-original",
    name: "Annotate capabilities",
    shownName: "Annotate capabilities",
    forkedFrom: null,
    lastMessage: "Listed every capability with its owner."
  },
  {
    sessionId: "chat-fork",
    name: "Annotate capabilities",
    shownName: "Annotate capabilities",
    forkedFrom: { sessionId: "chat-original", plainName: true },
    lastMessage: "Trying the table layout instead."
  },
  {
    sessionId: "chat-fork-of-fork",
    name: "Annotate capabilities",
    shownName: "Annotate capabilities",
    forkedFrom: { sessionId: "chat-fork", plainName: true },
    lastMessage: "Grouped the table by owner."
  },
  {
    sessionId: "chat-unnamed-fork",
    name: null,
    shownName: "Claude Chat",
    forkedFrom: { sessionId: "chat-original", plainName: true },
    lastMessage: "Started from the capability list."
  },
  {
    sessionId: "chat-legacy-fork",
    name: "Plan the migration fork",
    shownName: "Plan the migration",
    forkedFrom: { sessionId: "chat-plan" },
    lastMessage: "Drafted the rollback steps."
  },
  {
    sessionId: "chat-plan",
    name: "Plan the migration",
    shownName: "Plan the migration",
    forkedFrom: null,
    lastMessage: "Outlined the three phases."
  }
];
var tabId = (chat) => structuredAgentSessionTabId(chat.sessionId);
function tabsResult() {
  const tabs = CHATS.slice(0, 4).map((chat) => ({
    type: "agent-session",
    id: tabId(chat),
    title: chat.shownName,
    sessionId: chat.sessionId,
    agent: "claude",
    ...chat.forkedFrom ? { forked: true } : {},
    isActive: chat.sessionId === "chat-fork"
  }));
  return {
    worktree: WORKTREE_ID,
    publicationEpoch: "mock-forked-chats",
    snapshotVersion: 1,
    activeGroupId: "group-1",
    activeTabId: tabId(CHATS[1]),
    activeTabType: "agent-session",
    tabGroups: [
      { id: "group-1", activeTabId: tabId(CHATS[1]), tabOrder: tabs.map((tab) => tab.id) }
    ],
    tabs
  };
}
function agentRow(chat, index, now) {
  return {
    paneKey: `${tabId(chat)}:chat`,
    parentPaneKey: null,
    state: index === 1 ? "working" : "done",
    agentType: "claude",
    prompt: chat.shownName,
    taskTitle: null,
    displayName: null,
    conversationName: chat.shownName,
    ...chat.forkedFrom ? { conversationForked: true } : {},
    lastAssistantMessage: chat.lastMessage,
    toolName: null,
    toolInput: null,
    interrupted: false,
    stateStartedAt: now - index * 6e4,
    updatedAt: now - index * 6e4
  };
}
function worktrees() {
  const now = Date.now();
  return [
    {
      worktreeId: WORKTREE_ID,
      repoId: "repo-1",
      repo: "orca",
      path: WORKTREE_PATH,
      branch: "feature/forks",
      isArchived: false,
      isMainWorktree: false,
      hasHostSidebarActivity: true,
      parentWorktreeId: null,
      childWorktreeIds: [],
      displayName: "forks",
      workspaceStatus: "in-progress",
      sortOrder: now,
      linkedIssue: null,
      linkedPR: null,
      linkedLinearIssue: null,
      linkedGitLabMR: null,
      linkedGitLabIssue: null,
      comment: "",
      isPinned: false,
      isActive: true,
      unread: false,
      liveTerminalCount: 0,
      hasAttachedPty: false,
      lastOutputAt: now,
      preview: "",
      status: "active",
      agents: CHATS.slice(0, 4).map((chat, index) => agentRow(chat, index, now))
    }
  ];
}
function historySession(chat, index) {
  const at = new Date(Date.now() - index * 36e5).toISOString();
  return {
    id: `claude:${chat.sessionId}`,
    executionHostId: "local",
    agent: "claude",
    sessionId: chat.sessionId,
    // Vault rows carry the transcript's own title; the naming feed supplies the saved name.
    title: chat.name ?? "Claude Chat",
    cwd: WORKTREE_PATH,
    branch: "feature/forks",
    model: null,
    filePath: `/tmp/orca-mobile-repro/transcripts/${chat.sessionId}.jsonl`,
    codexHome: null,
    createdAt: at,
    updatedAt: at,
    modifiedAt: at,
    messageCount: 4,
    totalTokens: 1200,
    previewMessages: [
      { role: "user", text: "Keep going.", timestamp: at },
      { role: "assistant", text: chat.lastMessage, timestamp: at }
    ],
    queuedMessageCount: 0,
    subagentTranscriptCount: 0,
    resumeCommand: "",
    subagent: null,
    structuredSession: { sessionId: chat.sessionId, workspaceId: WORKTREE_ID }
  };
}
function handleMockForkedChatsRequest(request, respond, success2, enabled) {
  if (!(enabled ?? process.env.MOCK_FORKED_CHATS === "1")) {
    return false;
  }
  switch (request.method) {
    case "status.get":
      respond(
        success2(request.id, {
          runtimeId: "mock-runtime",
          protocolVersion: RUNTIME_PROTOCOL_VERSION,
          minCompatibleMobileVersion: MIN_COMPATIBLE_RUNTIME_CLIENT_VERSION,
          capabilities: ["aiVault.v1"],
          graphStatus: "ready",
          windowCount: 1,
          tabCount: 4,
          terminalCount: 0
        })
      );
      return true;
    case "worktree.ps":
      respond(success2(request.id, { worktrees: worktrees(), totalCount: 1, truncated: false }));
      return true;
    case "session.tabs.list":
      respond(success2(request.id, tabsResult()));
      return true;
    case "session.tabs.subscribe":
      respond(success2(request.id, { type: "snapshot", ...tabsResult() }, true));
      respond(success2(request.id, { type: "updated", ...tabsResult() }, true));
      return true;
    case "session.tabs.unsubscribe":
      respond(success2(request.id, { unsubscribed: true }));
      return true;
    case "aiVault.listSessions":
      respond(
        success2(request.id, {
          sessions: CHATS.map((chat, i) => historySession(chat, i)),
          issues: []
        })
      );
      return true;
    case "agentSession.subscribeStatus":
      respond(
        success2(
          request.id,
          {
            type: "snapshot",
            sessions: [],
            namingActiveSessionIds: [],
            conversationNames: CHATS.map((chat) => ({
              sessionId: chat.sessionId,
              conversationName: chat.name,
              forkedFrom: chat.forkedFrom
            }))
          },
          true
        )
      );
      return true;
    default:
      return false;
  }
}

// scripts/mock-server-git-state.ts
var INITIAL_GIT_ENTRIES = [
  { path: "src/auth/middleware.ts", status: "modified", area: "unstaged" },
  { path: "src/auth/jwt.ts", status: "untracked", area: "untracked" },
  { path: "README.md", status: "modified", area: "staged" }
];
var fakeGitEntries = INITIAL_GIT_ENTRIES.map((entry) => ({ ...entry }));
var fakeAhead = 1;
var fakeBehind = 0;
var fakeHasUpstream = true;
function toGitStatusEntry(entry) {
  const { stagedFromUntracked: _stagedFromUntracked, ...statusEntry } = entry;
  return statusEntry;
}
function stageFakeGitEntry(entry, filePaths) {
  if (!filePaths.has(entry.path)) {
    return entry;
  }
  if (entry.area === "untracked") {
    return { ...entry, area: "staged", status: "added", stagedFromUntracked: true };
  }
  return { ...entry, area: "staged" };
}
function unstageFakeGitEntry(entry, filePaths) {
  if (!filePaths.has(entry.path)) {
    return entry;
  }
  if (entry.stagedFromUntracked) {
    return { ...entry, area: "untracked", status: "untracked", stagedFromUntracked: false };
  }
  return { ...entry, area: "unstaged" };
}
function handleMockGitRequest(request, respond, success2) {
  switch (request.method) {
    case "git.status":
      respond(
        success2(request.id, {
          entries: fakeGitEntries.map(toGitStatusEntry),
          conflictOperation: "unknown",
          branch: "refs/heads/feature/auth-refactor",
          upstreamStatus: {
            hasUpstream: fakeHasUpstream,
            upstreamName: "origin/feature/auth-refactor",
            ahead: fakeAhead,
            behind: fakeBehind
          }
        })
      );
      return true;
    case "git.upstreamStatus":
      respond(
        success2(request.id, {
          hasUpstream: fakeHasUpstream,
          upstreamName: "origin/feature/auth-refactor",
          ahead: fakeAhead,
          behind: fakeBehind
        })
      );
      return true;
    case "git.stage": {
      const filePath = String(request.params?.filePath ?? "");
      fakeGitEntries = fakeGitEntries.map((entry) => stageFakeGitEntry(entry, /* @__PURE__ */ new Set([filePath])));
      respond(success2(request.id, { ok: true }));
      return true;
    }
    case "git.bulkStage": {
      const filePaths = new Set(request.params?.filePaths ?? []);
      fakeGitEntries = fakeGitEntries.map((entry) => stageFakeGitEntry(entry, filePaths));
      respond(success2(request.id, { ok: true }));
      return true;
    }
    case "git.unstage": {
      const filePath = String(request.params?.filePath ?? "");
      fakeGitEntries = fakeGitEntries.map(
        (entry) => unstageFakeGitEntry(entry, /* @__PURE__ */ new Set([filePath]))
      );
      respond(success2(request.id, { ok: true }));
      return true;
    }
    case "git.bulkUnstage": {
      const filePaths = new Set(request.params?.filePaths ?? []);
      fakeGitEntries = fakeGitEntries.map((entry) => unstageFakeGitEntry(entry, filePaths));
      respond(success2(request.id, { ok: true }));
      return true;
    }
    case "git.discard": {
      const filePath = String(request.params?.filePath ?? "");
      fakeGitEntries = fakeGitEntries.filter((entry) => entry.path !== filePath);
      respond(success2(request.id, { ok: true }));
      return true;
    }
    case "git.commit":
      fakeGitEntries = fakeGitEntries.filter((entry) => entry.area !== "staged");
      fakeAhead += 1;
      respond(success2(request.id, { success: true }));
      return true;
    case "git.fetch":
      respond(success2(request.id, { ok: true }));
      return true;
    case "git.pull":
      fakeBehind = 0;
      respond(success2(request.id, { ok: true }));
      return true;
    case "git.diff":
      respond(
        success2(request.id, {
          kind: "text",
          originalContent: 'const status = "old"\\n',
          modifiedContent: 'const status = "new"\\n',
          originalIsBinary: false,
          modifiedIsBinary: false
        })
      );
      return true;
    case "git.checkIgnored":
      respond(success2(request.id, []));
      return true;
    case "git.discoverCommitMessageModels":
      respond(success2(request.id, { models: [], providers: [] }));
      return true;
    case "git.branchCompare":
      respond(
        success2(request.id, {
          summary: {
            baseRef: "origin/main",
            headRef: "feature/auth-refactor",
            changedFiles: 0,
            status: "ready",
            commitsAhead: fakeAhead
          },
          entries: []
        })
      );
      return true;
    case "git.push":
      fakeHasUpstream = true;
      fakeAhead = 0;
      respond(success2(request.id, { ok: true }));
      return true;
    default:
      return false;
  }
}

// scripts/mock-server-host-metadata-rpc.ts
function handleMockHostMetadataRequest(request, respond, success2) {
  switch (request.method) {
    case "runtime.clientEvents.subscribe":
      respond(
        success2(request.id, { type: "ready", subscriptionId: `mock-sub-${request.id}` }, true)
      );
      return true;
    case "runtime.clientEvents.unsubscribe":
      respond(success2(request.id, { unsubscribed: true }));
      return true;
    case "mobileRelay.projectSections":
      respond(success2(request.id, { catalog: null }));
      return true;
    case "projectGroup.list":
      respond(success2(request.id, { groups: [] }));
      return true;
    case "projectHostSetup.list":
      respond(success2(request.id, { setups: [] }));
      return true;
    case "ssh.listTargetSummaries":
      respond(success2(request.id, { targets: [] }));
      return true;
    case "ssh.getState":
    case "ssh.connect":
      respond(
        success2(request.id, {
          state: {
            targetId: String(request.params?.targetId ?? ""),
            status: "connected",
            error: null,
            reconnectAttempt: 0
          }
        })
      );
      return true;
    case "hostedReview.detectProvider":
      respond(success2(request.id, "unsupported"));
      return true;
    case "hostedReview.getCreationEligibility":
      respond(
        success2(request.id, {
          provider: "unsupported",
          review: null,
          canCreate: false,
          blockedReason: null,
          nextAction: "none",
          reviewLookupOutcome: "none"
        })
      );
      return true;
    case "speech.models.list":
      respond(success2(request.id, { enabled: false, models: [] }));
      return true;
    case "worktree.prefetchCreateBase":
      respond(success2(request.id, { ok: true }));
      return true;
    case "worktree.listRetiredNames":
      respond(success2(request.id, { names: [] }));
      return true;
    case "repo.baseRefDefault":
      respond(success2(request.id, { defaultBaseRef: "origin/main" }));
      return true;
    case "host.platform":
      respond(success2(request.id, { platform: "darwin" }));
      return true;
    default:
      return false;
  }
}

// ../src/shared/agent-accounts/codex/codex-reset-credit-scope.ts
function windowRevision(window2) {
  if (!window2) {
    return null;
  }
  return [window2.usedPercent, window2.windowMinutes, window2.resetsAt];
}
function buildOfferRevision(limits) {
  const credits = limits.rateLimitResetCredits;
  const creditRows = [...credits?.credits ?? []].map((credit) => [credit.status, credit.expiresAt, credit.grantedAt]).sort((left, right) => {
    const leftKey = JSON.stringify(left);
    const rightKey = JSON.stringify(right);
    return leftKey < rightKey ? -1 : leftKey > rightKey ? 1 : 0;
  });
  return `v1:${JSON.stringify([
    credits?.availableCount ?? 0,
    credits?.totalEarnedCount ?? null,
    credits?.nextExpiresAt ?? null,
    creditRows,
    windowRevision(limits.session),
    windowRevision(limits.weekly),
    limits.updatedAt
  ])}`;
}
function buildCodexResetCreditExpectedScope({
  target,
  account,
  limits
}) {
  if (!account || limits?.provider !== "codex") {
    return null;
  }
  if ((limits.rateLimitResetCredits?.availableCount ?? 0) <= 0) {
    return null;
  }
  if (!account.id.trim() || account.id.length > 512 || !Number.isSafeInteger(account.updatedAt) || account.updatedAt < 0 || !Number.isSafeInteger(limits.updatedAt) || limits.updatedAt < 0) {
    return null;
  }
  const accountRuntime = account.managedHomeRuntime ?? "host";
  if (target.runtime === "host") {
    if (target.wslDistro !== null || accountRuntime !== "host") {
      return null;
    }
  } else {
    const targetDistro = target.wslDistro?.trim();
    const accountDistro = account.wslDistro?.trim();
    if (!targetDistro || targetDistro.length > 255 || accountRuntime !== "wsl" || accountDistro !== targetDistro) {
      return null;
    }
  }
  const offerRevision = buildOfferRevision(limits);
  if (offerRevision.length > 4096) {
    return null;
  }
  return {
    target: {
      runtime: target.runtime,
      wslDistro: target.runtime === "wsl" ? target.wslDistro.trim() : null
    },
    accountId: account.id,
    accountRevision: account.updatedAt,
    offerRevision
  };
}

// scripts/mock-server-account-state.ts
var UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
var CODEX_ACCOUNTS = [
  {
    id: "codex-personal",
    email: "dev@example.com",
    workspaceLabel: "Personal",
    managedHomeRuntime: "host",
    wslDistro: null,
    createdAt: 1,
    updatedAt: 1,
    lastAuthenticatedAt: 1
  },
  {
    id: "codex-team",
    email: "dev@example.com",
    workspaceLabel: "Example Team",
    managedHomeRuntime: "host",
    wslDistro: null,
    createdAt: 2,
    updatedAt: 2,
    lastAuthenticatedAt: 2
  }
];
var fixtureStartedAt = Date.now();
var activeClaudeAccountId = "claude-team";
var activeCodexAccountId = "codex-personal";
var codexUsageByAccount = /* @__PURE__ */ new Map();
var resetOperations = /* @__PURE__ */ new Map();
var resetOfferOwners = /* @__PURE__ */ new Map();
function createInitialCodexUsage(accountOffset) {
  return {
    availableResetCredits: 1,
    sessionUsedPercent: 100,
    updatedAt: fixtureStartedAt + accountOffset,
    nextExpiresAt: fixtureStartedAt + (5 + accountOffset) * 24 * 60 * 60 * 1e3
  };
}
function resetMockAccountState(now = Date.now()) {
  fixtureStartedAt = now;
  activeClaudeAccountId = "claude-team";
  activeCodexAccountId = "codex-personal";
  codexUsageByAccount = /* @__PURE__ */ new Map([
    ["codex-personal", createInitialCodexUsage(0)],
    ["codex-team", createInitialCodexUsage(1)]
  ]);
  resetOperations = /* @__PURE__ */ new Map();
  resetOfferOwners = /* @__PURE__ */ new Map();
}
resetMockAccountState(fixtureStartedAt);
function selectMockClaudeAccount(accountId) {
  if (accountId === null) {
    activeClaudeAccountId = null;
    return;
  }
  if (accountId !== "claude-team" && accountId !== "claude-personal") {
    throw new Error("Unknown Claude account");
  }
  activeClaudeAccountId = accountId;
}
function selectMockCodexAccount(accountId) {
  if (accountId === null) {
    activeCodexAccountId = null;
    return;
  }
  if (typeof accountId !== "string" || !CODEX_ACCOUNTS.some((account) => account.id === accountId)) {
    throw new Error("Unknown Codex account");
  }
  activeCodexAccountId = accountId;
}
function codexLimitsFor(accountId) {
  const usage = accountId ? codexUsageByAccount.get(accountId) : null;
  if (!usage) {
    return {
      provider: "codex",
      session: null,
      weekly: null,
      rateLimitResetCredits: { availableCount: 0, totalEarnedCount: 0, nextExpiresAt: null },
      updatedAt: fixtureStartedAt,
      error: "No managed Codex account selected",
      status: "unavailable"
    };
  }
  return {
    provider: "codex",
    session: {
      usedPercent: usage.sessionUsedPercent,
      windowMinutes: 300,
      resetsAt: fixtureStartedAt + 90 * 60 * 1e3,
      resetDescription: null
    },
    weekly: {
      usedPercent: 77,
      windowMinutes: 10080,
      resetsAt: fixtureStartedAt + 3 * 24 * 60 * 60 * 1e3,
      resetDescription: null
    },
    rateLimitResetCredits: {
      availableCount: usage.availableResetCredits,
      totalEarnedCount: 2,
      nextExpiresAt: usage.availableResetCredits > 0 ? usage.nextExpiresAt : null
    },
    updatedAt: usage.updatedAt,
    error: null,
    status: "ok"
  };
}
function getMockCodexResetScope() {
  const account = CODEX_ACCOUNTS.find((candidate) => candidate.id === activeCodexAccountId) ?? null;
  return buildCodexResetCreditExpectedScope({
    target: { runtime: "host", wslDistro: null },
    account,
    limits: codexLimitsFor(activeCodexAccountId)
  });
}
function consumeMockCodexResetCredit(idempotencyKey, expectedScope) {
  if (typeof idempotencyKey !== "string" || !UUID_PATTERN.test(idempotencyKey)) {
    throw new Error("Invalid idempotencyKey");
  }
  if (!expectedScope || typeof expectedScope !== "object") {
    throw new Error("Missing expectedScope");
  }
  const suppliedScopeKey = JSON.stringify(expectedScope);
  const previous = resetOperations.get(idempotencyKey);
  if (previous) {
    if (previous.scopeKey !== suppliedScopeKey) {
      throw new Error("The reset operation belongs to a different account scope");
    }
    return {
      outcome: previous.outcome,
      scope: expectedScope
    };
  }
  const currentScope = getMockCodexResetScope();
  if (!currentScope || JSON.stringify(currentScope) !== suppliedScopeKey) {
    return {
      status: "rejectedBeforeProvider",
      retryDisposition: "discardAttempt",
      reason: "offerChanged",
      scope: expectedScope
    };
  }
  const offerKey = suppliedScopeKey;
  const owner = resetOfferOwners.get(offerKey);
  if (owner && owner !== idempotencyKey) {
    throw new Error("That reset offer is already being redeemed");
  }
  resetOfferOwners.set(offerKey, idempotencyKey);
  const usage = codexUsageByAccount.get(currentScope.accountId);
  const outcome = usage && usage.availableResetCredits > 0 ? "reset" : "noCredit";
  resetOperations.set(idempotencyKey, { scopeKey: suppliedScopeKey, outcome });
  if (usage && outcome === "reset") {
    usage.availableResetCredits = 0;
    usage.sessionUsedPercent = 0;
    usage.updatedAt += 1;
  }
  return { outcome, scope: currentScope };
}
function createMockAccountsSnapshot() {
  const codexLimits = codexLimitsFor(activeCodexAccountId);
  return {
    claude: {
      accounts: [
        { id: "claude-team", email: "dev@example.com", organizationName: "Example Team" },
        { id: "claude-personal", email: "personal@example.com", organizationName: null }
      ],
      activeAccountId: activeClaudeAccountId
    },
    codex: {
      accounts: CODEX_ACCOUNTS.map((account) => ({ ...account })),
      activeAccountId: activeCodexAccountId,
      activeAccountIdsByRuntime: { host: activeCodexAccountId, wsl: {} }
    },
    rateLimits: {
      claude: {
        provider: "claude",
        session: {
          usedPercent: 38,
          windowMinutes: 300,
          resetsAt: fixtureStartedAt + 2 * 60 * 60 * 1e3,
          resetDescription: null
        },
        weekly: {
          usedPercent: 61,
          windowMinutes: 10080,
          resetsAt: fixtureStartedAt + 4 * 24 * 60 * 60 * 1e3,
          resetDescription: null
        },
        updatedAt: fixtureStartedAt,
        error: null,
        status: "ok"
      },
      codex: codexLimits,
      claudeTarget: { runtime: "host", wslDistro: null },
      codexTarget: { runtime: "host", wslDistro: null },
      inactiveClaudeAccounts: [],
      inactiveCodexAccounts: CODEX_ACCOUNTS.filter(
        (account) => account.id !== activeCodexAccountId
      ).map((account) => ({
        accountId: account.id,
        rateLimits: codexLimitsFor(account.id),
        updatedAt: codexUsageByAccount.get(account.id)?.updatedAt ?? fixtureStartedAt,
        isFetching: false
      }))
    }
  };
}

// scripts/mock-server-account-rpc.ts
var accountSubscribers = /* @__PURE__ */ new Map();
function notifyAccountSubscribers(success2) {
  for (const { requestId, respond } of accountSubscribers.values()) {
    respond(success2(requestId, { type: "snapshot", snapshot: createMockAccountsSnapshot() }, true));
  }
}
function handleMockAccountRequest(request, respond, success2, error3) {
  try {
    switch (request.method) {
      case "accounts.list":
        respond(success2(request.id, createMockAccountsSnapshot()));
        return true;
      case "accounts.selectClaude":
        selectMockClaudeAccount(request.params?.accountId);
        respond(success2(request.id, createMockAccountsSnapshot().claude));
        notifyAccountSubscribers(success2);
        return true;
      case "accounts.selectCodex":
      case "accounts.selectCodexForTarget":
        selectMockCodexAccount(request.params?.accountId);
        respond(success2(request.id, createMockAccountsSnapshot().codex));
        notifyAccountSubscribers(success2);
        return true;
      case "accounts.consumeCodexResetCredit": {
        const result = consumeMockCodexResetCredit(
          request.params?.idempotencyKey,
          request.params?.expectedScope
        );
        respond(
          success2(request.id, {
            ...result,
            snapshot: createMockAccountsSnapshot()
          })
        );
        notifyAccountSubscribers(success2);
        return true;
      }
      case "accounts.subscribe":
        accountSubscribers.set(`accounts-${request.id}`, { requestId: request.id, respond });
        respond(
          success2(
            request.id,
            {
              type: "ready",
              subscriptionId: `accounts-${request.id}`,
              snapshot: createMockAccountsSnapshot()
            },
            true
          )
        );
        return true;
      case "accounts.unsubscribe":
        if (typeof request.params?.subscriptionId === "string") {
          accountSubscribers.delete(request.params.subscriptionId);
        }
        respond(success2(request.id, { unsubscribed: true }));
        return true;
      default:
        return false;
    }
  } catch (caught) {
    respond(
      error3(
        request.id,
        "invalid_params",
        caught instanceof Error ? caught.message : "Invalid account request"
      )
    );
    return true;
  }
}

// scripts/mock-server-native-chat-scenario.ts
var import_node_fs2 = require("node:fs");
var import_node_os = require("node:os");
var import_node_path = require("node:path");
var SEND_MODE_FILE = process.env.MOCK_SEND_MODE_FILE ?? (0, import_node_path.join)((0, import_node_os.tmpdir)(), "orca-mock-send-mode");
var TERMINAL_LIST_MODE_FILE = process.env.MOCK_TERMINAL_LIST_MODE_FILE ?? (0, import_node_path.join)((0, import_node_os.tmpdir)(), "orca-mock-terminal-list-mode");
var TERMINAL_STREAM_MODE_FILE = process.env.MOCK_TERMINAL_STREAM_MODE_FILE ?? (0, import_node_path.join)((0, import_node_os.tmpdir)(), "orca-mock-terminal-stream-mode");
var TERMINAL_HANDLE = "chat-term-1";
var TAB_ID = "chat-tab-1";
var SESSION_ID = "mock-chat-session";
var TRANSCRIPT_PATH = (0, import_node_path.join)((0, import_node_os.tmpdir)(), "mock-transcript.jsonl");
var MOCK_IMAGE_PATH = (0, import_node_path.join)((0, import_node_os.tmpdir)(), "mock-image.png");
var DEFAULT_CHAT_AGENT = process.env.MOCK_CHAT_AGENT === "omp" ? "omp" : "claude";
var AGENT_STATUS_AT = Date.now();
var TRANSCRIPT_START = AGENT_STATUS_AT - 1e3 * 60 * 5;
function readControl(file) {
  try {
    return (0, import_node_fs2.readFileSync)(file, "utf-8").trim();
  } catch {
    return "";
  }
}
var tabsSnapshots = /* @__PURE__ */ new Map();
var chatTitleFor = (agent3) => agent3 === "omp" ? "OMP" : "Claude Code";
function buildTab(agent3) {
  const agentStatus = {
    state: "done",
    prompt: "",
    updatedAt: AGENT_STATUS_AT,
    stateStartedAt: AGENT_STATUS_AT,
    agentType: agent3,
    paneKey: `${TAB_ID}:leaf-1`,
    terminalHandle: TERMINAL_HANDLE,
    stateHistory: [],
    providerSession: agent3 === "omp" ? { key: "session_id", id: SESSION_ID } : { key: "session_id", id: SESSION_ID, transcriptPath: TRANSCRIPT_PATH }
  };
  return {
    type: "terminal",
    id: TAB_ID,
    title: chatTitleFor(agent3),
    parentTabId: TAB_ID,
    leafId: "leaf-1",
    ptyId: "pty-1",
    status: "ready",
    terminal: TERMINAL_HANDLE,
    launchAgent: agent3,
    agentStatus,
    viewMode: "chat",
    isActive: true
  };
}
function buildTabsResult(worktree, agent3) {
  const result = {
    worktree,
    publicationEpoch: "mock-epoch-1",
    snapshotVersion: 0,
    activeGroupId: "group-1",
    activeTabId: TAB_ID,
    activeTabType: "terminal",
    tabGroups: [{ id: "group-1", activeTabId: TAB_ID, tabOrder: [TAB_ID] }],
    tabs: [buildTab(agent3)]
  };
  const signature = JSON.stringify(result);
  const previous = tabsSnapshots.get(worktree);
  const current = previous?.signature === signature ? previous : { version: (previous?.version ?? 0) + 1, signature };
  tabsSnapshots.set(worktree, current);
  result.snapshotVersion = current.version;
  return result;
}
function tabsResultIfChanged(worktree, agent3) {
  const before = tabsSnapshots.get(worktree)?.version;
  const result = buildTabsResult(worktree, agent3);
  return result.snapshotVersion === before ? null : result;
}
function worktreeOf(request) {
  const raw = request.params?.worktree;
  return typeof raw === "string" ? raw : "id:mock-worktree";
}
function mockTranscript(agent3) {
  if (agent3 !== "omp") {
    return [];
  }
  const t = TRANSCRIPT_START;
  return [
    {
      id: "omp-1",
      role: "user",
      blocks: [{ type: "text", text: "why is my deploy failing?" }],
      timestamp: t,
      source: "transcript"
    },
    {
      id: "omp-2",
      role: "assistant",
      blocks: [
        { type: "text", text: "Let me check the deploy logs first." },
        { type: "tool-call", name: "bash", input: { command: "kubectl get pods" } }
      ],
      timestamp: t + 1e3,
      source: "transcript"
    },
    {
      id: "omp-3",
      role: "tool",
      blocks: [{ type: "tool-result", output: "api-7f9c 0/1 CrashLoopBackOff" }],
      timestamp: t + 2e3,
      source: "transcript"
    },
    {
      id: "omp-4",
      role: "assistant",
      blocks: [
        { type: "text", text: "The API pod is crash-looping. Check its logs with kubectl logs." }
      ],
      timestamp: t + 3e3,
      source: "transcript"
    }
  ];
}
var tabsPushLoops = /* @__PURE__ */ new Map();
function stopTabsPushLoop(ws, worktree) {
  const loops = tabsPushLoops.get(ws);
  const existing = loops?.get(worktree);
  if (existing !== void 0) {
    clearInterval(existing);
    loops?.delete(worktree);
  }
}
function startTabsPushLoop(ws, worktree, push) {
  stopTabsPushLoop(ws, worktree);
  const interval = setInterval(() => {
    if (ws.readyState !== ws.OPEN) {
      stopTabsPushLoop(ws, worktree);
      return;
    }
    push();
  }, 3e3);
  let loops = tabsPushLoops.get(ws);
  if (!loops) {
    loops = /* @__PURE__ */ new Map();
    tabsPushLoops.set(ws, loops);
    ws.once("close", () => {
      for (const timer of tabsPushLoops.get(ws)?.values() ?? []) {
        clearInterval(timer);
      }
      tabsPushLoops.delete(ws);
    });
  }
  loops.set(worktree, interval);
}
function handleMockNativeChatRequest(request, respond, success2, error3, ws, options) {
  const enabled = options?.enabled ?? process.env.MOCK_NATIVE_CHAT === "1";
  if (!enabled) {
    return false;
  }
  const agent3 = options?.chatAgent ?? DEFAULT_CHAT_AGENT;
  switch (request.method) {
    case "session.tabs.list":
      respond(success2(request.id, buildTabsResult(worktreeOf(request), agent3)));
      return true;
    case "session.tabs.subscribe": {
      const worktree = worktreeOf(request);
      const snapshot = buildTabsResult(worktree, agent3);
      respond(success2(request.id, { type: "snapshot", ...snapshot }, true));
      respond(success2(request.id, { type: "updated", ...snapshot }, true));
      startTabsPushLoop(ws, worktree, () => {
        const changed = tabsResultIfChanged(worktree, agent3);
        if (changed) {
          respond(success2(request.id, { type: "updated", ...changed }, true));
        }
      });
      return true;
    }
    case "session.tabs.unsubscribe":
      stopTabsPushLoop(ws, worktreeOf(request));
      respond(success2(request.id, { ok: true }));
      return true;
    case "session.tabs.activate":
    case "nativeChat.unsubscribe":
      respond(success2(request.id, { ok: true }));
      return true;
    case "terminal.list": {
      const mode = readControl(TERMINAL_LIST_MODE_FILE);
      const worktreeId = worktreeOf(request).replace(/^id:/, "");
      const entry = (handle) => ({
        handle,
        worktreeId,
        title: chatTitleFor(agent3),
        isActive: true,
        hasRunningProcess: true
      });
      const terminals = mode === "omit" ? [] : mode === "other" ? [entry("some-other-term")] : [entry(TERMINAL_HANDLE)];
      respond(success2(request.id, { terminals, totalCount: terminals.length, truncated: false }));
      return true;
    }
    case "nativeChat.subscribe":
      respond(
        success2(
          request.id,
          { type: "snapshot", messages: mockTranscript(agent3), hasMore: false },
          true
        )
      );
      return true;
    case "nativeChat.readSession":
      respond(success2(request.id, { messages: mockTranscript(agent3), hasMore: false }));
      return true;
    case "terminal.subscribe": {
      respond(success2(request.id, { type: "subscribed", terminal: TERMINAL_HANDLE }, true));
      if (readControl(TERMINAL_STREAM_MODE_FILE) === "dead") {
        respond(success2(request.id, { type: "end" }));
        return true;
      }
      respond(
        success2(
          request.id,
          { type: "scrollback", serialized: "", cols: 80, rows: 24, seq: 1 },
          true
        )
      );
      return true;
    }
    case "terminal.send": {
      const mode = readControl(SEND_MODE_FILE) || "accept";
      console.log(`[mock] terminal.send mode=${mode} text=${JSON.stringify(request.params?.text)}`);
      if (mode === "error") {
        respond(error3(request.id, "mobile_input_floor_unavailable", "Mobile input floor is held"));
        return true;
      }
      respond(
        success2(request.id, {
          send: {
            handle: TERMINAL_HANDLE,
            accepted: mode === "accept",
            bytesWritten: mode === "accept" ? String(request.params?.text ?? "").length : 0
          }
        })
      );
      return true;
    }
    case "clipboard.startImageUpload":
      respond(success2(request.id, { uploadId: "mock-upload-1" }));
      return true;
    case "clipboard.appendImageUploadChunk":
    case "clipboard.abortImageUpload":
      respond(success2(request.id, { ok: true }));
      return true;
    case "clipboard.commitImageUpload":
    case "clipboard.saveImageAsTempFile":
      respond(success2(request.id, MOCK_IMAGE_PATH));
      return true;
    default:
      return false;
  }
}

// scripts/mock-server-session-tabs-fixture.ts
var import_node_crypto2 = require("node:crypto");
var PUBLICATION_EPOCH = `mock-server:${(0, import_node_crypto2.randomUUID)()}`;
var GROUP_ID = "group-1";
var PARENT_TAB_ID = "tab-1";
var LEAF_ID = "f47ac10b-58cc-4372-a567-0e02b2c3d479";
var SURFACE_TAB_ID = `${PARENT_TAB_ID}::${LEAF_ID}`;
function createMockSessionTabs(worktreeId) {
  return {
    worktree: worktreeId,
    publicationEpoch: PUBLICATION_EPOCH,
    snapshotVersion: 1,
    activeGroupId: GROUP_ID,
    activeTabId: SURFACE_TAB_ID,
    activeTabType: "terminal",
    // Groups track top-level tabs, so they carry parentTabId, not surface ids.
    tabGroups: [
      {
        id: GROUP_ID,
        activeTabId: PARENT_TAB_ID,
        tabOrder: [PARENT_TAB_ID],
        recentTabIds: [PARENT_TAB_ID]
      }
    ],
    tabs: [
      {
        type: "terminal",
        id: SURFACE_TAB_ID,
        title: "zsh",
        parentTabId: PARENT_TAB_ID,
        leafId: LEAF_ID,
        status: "ready",
        terminal: "term-1",
        isActive: true
      }
    ]
  };
}
function handleMockSessionTabsRequest(request, respond, success2, resolveWorktreeId) {
  if (request.method === "session.tabs.list") {
    const worktreeId = resolveWorktreeId(request.params?.worktree) ?? "mock";
    respond(success2(request.id, createMockSessionTabs(worktreeId)));
    return true;
  }
  if (request.method === "session.tabs.subscribe") {
    const worktreeId = resolveWorktreeId(request.params?.worktree) ?? "mock";
    const snapshot = createMockSessionTabs(worktreeId);
    respond(success2(request.id, { type: "snapshot", ...snapshot }, true));
    respond(success2(request.id, { type: "updated", ...snapshot }, true));
    return true;
  }
  if (request.method === "session.tabs.unsubscribe") {
    respond(success2(request.id, { unsubscribed: true }));
    return true;
  }
  return false;
}

// scripts/mock-server-tasks-rpc.ts
var MOCK_GITHUB_WORK_ITEMS = [
  {
    repoId: "repo-1",
    id: "gh-issue-401",
    type: "issue",
    number: 401,
    title: "Fix mobile bundle boot",
    state: "OPEN",
    url: "https://github.com/example-org/orca/issues/401",
    updatedAt: "2026-12-09T12:00:00.000Z",
    labels: ["mobile", "bug"],
    author: "octocat"
  },
  {
    repoId: "repo-2",
    id: "gh-issue-402",
    type: "issue",
    number: 402,
    title: "Add offline retry notice",
    state: "OPEN",
    url: "https://github.com/example-org/dashboard/issues/402",
    updatedAt: "2026-12-09T11:00:00.000Z",
    labels: ["mobile"],
    author: "hubot"
  }
];
function filterMockWorkItems(params) {
  const repoParam = typeof params?.repo === "string" ? params.repo.replace(/^id:/, "") : "";
  const rawQuery = typeof params?.query === "string" ? params.query.trim().toLowerCase() : "";
  const tokens = rawQuery.split(/\s+/).filter(Boolean);
  const wantIssue = tokens.includes("is:issue");
  const wantPr = tokens.includes("is:pr");
  const textTerms = tokens.filter((token) => !/^[a-z-]+:/.test(token));
  return MOCK_GITHUB_WORK_ITEMS.filter((item) => {
    if (repoParam && item.repoId !== repoParam) {
      return false;
    }
    if (wantIssue && item.type !== "issue") {
      return false;
    }
    if (wantPr && item.type !== "pr") {
      return false;
    }
    return textTerms.every(
      (term) => item.title.toLowerCase().includes(term) || String(item.number).includes(term)
    );
  }).map(({ repoId: _repoId, ...item }) => item);
}
function handleMockTasksRequest(request, respond, success2) {
  switch (request.method) {
    case "preflight.check":
      respond(
        success2(request.id, {
          gh: { installed: true, authenticated: true },
          glab: { installed: false, authenticated: false }
        })
      );
      return true;
    case "linear.status":
      respond(
        success2(request.id, {
          connected: false,
          workspaces: [],
          selectedWorkspaceId: null,
          activeWorkspaceId: null
        })
      );
      return true;
    case "jira.status":
      respond(success2(request.id, { connected: false, sites: [] }));
      return true;
    case "github.repoSlug":
    case "github.repoIssueSource":
      respond(success2(request.id, { owner: "example-org", repo: "orca" }));
      return true;
    case "github.listWorkItems": {
      const items = filterMockWorkItems(request.params);
      respond(success2(request.id, { items, sources: [], errors: [] }));
      return true;
    }
    case "github.listWorkItemsBatch": {
      const queries = Array.isArray(request.params?.queries) ? request.params.queries.filter((q) => typeof q === "string") : [];
      const results = queries.map((query) => ({
        items: filterMockWorkItems({ ...request.params, query })
      }));
      respond(success2(request.id, { results, sources: [] }));
      return true;
    }
    case "github.countWorkItems":
      respond(success2(request.id, filterMockWorkItems(request.params).length));
      return true;
    case "settings.update":
      respond(success2(request.id, { ok: true }));
      return true;
    default:
      return false;
  }
}

// scripts/mock-server-terminal-fixtures.ts
var FAKE_SCROLLBACK = [
  '$ claude "refactor the auth module to use JWT tokens"',
  "",
  "\u23F3 Working on it...",
  "",
  "I'll refactor the auth module. Here's my plan:",
  "1. Replace session-based auth with JWT",
  "2. Add token refresh endpoint",
  "3. Update middleware",
  "",
  "Let me start by reading the current auth module...",
  ""
].join("\n");
var STREAMING_CHUNKS = [
  "Reading src/auth/middleware.ts...\n",
  "Reading src/auth/session.ts...\n",
  "\nI see the current implementation uses express-session.\n",
  "I'll replace it with jsonwebtoken.\n",
  "\nUpdating src/auth/middleware.ts...\n"
];
function createMockTerminals(worktreeId) {
  const resolvedWorktreeId = worktreeId ?? "repo-1::/tmp/orca-mobile-repro/orca";
  return [
    {
      handle: "term-1",
      worktreeId: resolvedWorktreeId,
      title: "Claude \u2014 auth refactor",
      isActive: true,
      hasRunningProcess: true
    },
    {
      handle: "term-2",
      worktreeId: resolvedWorktreeId,
      title: "zsh",
      isActive: false,
      hasRunningProcess: false
    }
  ];
}

// scripts/mock-server-terminal-stream.ts
var terminalStreams = /* @__PURE__ */ new WeakMap();
function clearTerminalStream(ws, terminal) {
  const perTerminal = terminalStreams.get(ws);
  const stream = perTerminal?.get(terminal);
  if (stream) {
    stopTerminalStreamInterval(stream);
    perTerminal?.delete(terminal);
  }
}
function beginTerminalStream(ws, terminal) {
  clearTerminalStream(ws, terminal);
  let perTerminal = terminalStreams.get(ws);
  if (!perTerminal) {
    perTerminal = /* @__PURE__ */ new Map();
    terminalStreams.set(ws, perTerminal);
  }
  const stream = { interval: null };
  perTerminal.set(terminal, stream);
  return stream;
}
function isCurrentTerminalStream(ws, terminal, stream) {
  return terminalStreams.get(ws)?.get(terminal) === stream && ws.readyState === ws.OPEN;
}
function stopTerminalStreamInterval(stream) {
  if (stream.interval !== null) {
    clearInterval(stream.interval);
    stream.interval = null;
  }
}
function handleMockTerminalRequest(request, respond, success2, ws, resolveWorktreeId) {
  switch (request.method) {
    case "terminal.list": {
      const terminals = createMockTerminals(resolveWorktreeId(request.params?.worktree));
      respond(
        success2(request.id, {
          terminals,
          totalCount: terminals.length,
          truncated: false
        })
      );
      return true;
    }
    case "terminal.subscribe": {
      const terminal = String(request.params?.terminal ?? "term-1");
      const stream = beginTerminalStream(ws, terminal);
      const isCurrent = () => isCurrentTerminalStream(ws, terminal, stream);
      const viewport = request.params?.viewport;
      const tuiPreamble = process.env.MOCK_TUI === "1" ? "\x1B[?1002h\x1B[?1006h[mock] mouse tracking ON (1002/1006)\r\n" : "";
      respond(
        success2(request.id, {
          type: "scrollback",
          cols: viewport?.cols ?? 80,
          rows: viewport?.rows ?? 24,
          serialized: FAKE_SCROLLBACK.replace(/\n/g, "\r\n") + tuiPreamble,
          truncated: false
        }),
        isCurrent
      );
      let chunkIndex = 0;
      stream.interval = setInterval(() => {
        if (!isCurrent()) {
          stopTerminalStreamInterval(stream);
          return;
        }
        if (chunkIndex >= STREAMING_CHUNKS.length) {
          stopTerminalStreamInterval(stream);
          return;
        }
        respond(
          success2(request.id, { type: "data", chunk: STREAMING_CHUNKS[chunkIndex] }, true),
          isCurrent
        );
        chunkIndex++;
      }, 500);
      return true;
    }
    case "terminal.send":
      console.log(
        `[SEND] terminal=${String(request.params?.terminal)} text=${JSON.stringify(request.params?.text)}`
      );
      respond(success2(request.id, { send: { handle: "term-1", ok: true } }));
      return true;
    case "terminal.updateViewport":
      respond(success2(request.id, { ok: true }));
      return true;
    case "terminal.unsubscribe":
      clearTerminalStream(ws, String(request.params?.terminal ?? "term-1"));
      respond(success2(request.id, { unsubscribed: true }));
      return true;
    default:
      return false;
  }
}

// scripts/mobile-lag-scenario.ts
var REPO_COLORS = ["#f97316", "#8b5cf6", "#06b6d4", "#ec4899", "#84cc16", "#f59e0b", "#6366f1"];
var REPO_NAMES = ["orca", "dashboard", "mobile", "runtime", "docs", "api", "desktop", "site"];
var WORKTREE_NAMES = ["manta", "narwhal", "otter", "squid", "turtle", "beluga", "marlin", "orca"];
function readScenarioNumber(name, fallback) {
  const raw = process.env[name];
  if (!raw) {
    return fallback;
  }
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : fallback;
}
function createMockRepos(count) {
  return Array.from({ length: count }, (_, index) => {
    const repoName = REPO_NAMES[index % REPO_NAMES.length];
    const suffix = index < REPO_NAMES.length ? "" : `-${Math.floor(index / REPO_NAMES.length) + 1}`;
    const displayName = `${repoName}${suffix}`;
    return {
      id: `repo-${index + 1}`,
      displayName,
      path: `/tmp/orca-mobile-repro/${displayName}`,
      badgeColor: REPO_COLORS[index % REPO_COLORS.length],
      connectionId: null
    };
  });
}
function createMockWorktrees(repos, count, now = Date.now()) {
  if (repos.length === 0) {
    return [];
  }
  return Array.from({ length: count }, (_, index) => {
    const repo = repos[index % repos.length];
    const name = `${WORKTREE_NAMES[index % WORKTREE_NAMES.length]}-${index + 1}`;
    const status = index % 17 === 0 ? "working" : index % 11 === 0 ? "done" : "active";
    const agents = index % 4 === 0 ? [createMockAgent(index, now)] : [];
    const linkedPR = index % 9 === 0 ? { number: 1e3 + index, state: index % 18 === 0 ? "draft" : "open" } : null;
    return {
      worktreeId: `${repo.id}::${repo.path}/worktrees/${name}`,
      repoId: repo.id,
      repo: repo.displayName,
      path: `${repo.path}/worktrees/${name}`,
      branch: index % 6 === 0 ? "main" : `feature/mobile-lag-${index + 1}`,
      isArchived: false,
      isMainWorktree: false,
      hasHostSidebarActivity: index % 5 !== 0,
      parentWorktreeId: null,
      childWorktreeIds: [],
      displayName: name,
      workspaceStatus: index % 9 === 0 ? "in-review" : "in-progress",
      sortOrder: now - index * 1e3,
      linkedIssue: index % 7 === 0 ? 200 + index : null,
      linkedPR,
      linkedLinearIssue: index % 13 === 0 ? `ORC-${index + 1}` : null,
      linkedGitLabMR: null,
      linkedGitLabIssue: null,
      comment: index % 10 === 0 ? `Mock workspace note ${index + 1}` : "",
      isPinned: index % 19 === 0,
      isActive: index === 0,
      unread: index % 8 === 0,
      liveTerminalCount: index % 5 === 0 ? 0 : 1 + index % 3,
      hasAttachedPty: index % 5 !== 0,
      lastOutputAt: now - index * 23e3,
      preview: `$ pnpm test --filter mobile-${index + 1}`,
      status,
      agents
    };
  });
}
function createMockAgent(index, now) {
  const scenarioTitle = `Investigate mobile lag scenario ${index + 1}`;
  return {
    paneKey: `agent-${index}`,
    parentPaneKey: null,
    state: index % 12 === 0 ? "waiting" : "working",
    agentType: index % 3 === 0 ? "claude" : "codex",
    prompt: scenarioTitle,
    taskTitle: scenarioTitle,
    displayName: `Mobile lag ${index + 1}`,
    lastAssistantMessage: index % 6 === 0 ? "Running focused checks" : null,
    toolName: null,
    toolInput: null,
    interrupted: false,
    stateStartedAt: now - index * 17e3,
    updatedAt: now - index * 11e3
  };
}

// scripts/mock-server-rpc-handlers.ts
var MOCK_REPO_COUNT = readScenarioNumber("MOCK_REPO_COUNT", 2);
var MOCK_WORKTREE_COUNT = readScenarioNumber("MOCK_WORKTREE_COUNT", 2);
var MOCK_RPC_DELAY_MS = readScenarioNumber("MOCK_RPC_DELAY_MS", 0);
var FAKE_REPOS = createMockRepos(MOCK_REPO_COUNT);
var fakeWorktrees = createMockWorktrees(FAKE_REPOS, MOCK_WORKTREE_COUNT);
var INITIAL_QUICK_COMMANDS = [
  {
    id: "qc-codex-review",
    label: "codex review",
    action: "agent-prompt",
    agent: "codex",
    prompt: "please review this diff for correctness and edge cases.",
    scope: { type: "global" }
  },
  {
    id: "qc-dev-server",
    label: "dev server",
    action: "terminal-command",
    command: "pnpm dev",
    appendEnter: true,
    scope: { type: "global" }
  }
];
var fakeQuickCommands = INITIAL_QUICK_COMMANDS.map((cmd) => ({ ...cmd }));
var mockScenarioSummary = {
  repoCount: FAKE_REPOS.length,
  worktreeCount: fakeWorktrees.length,
  rpcDelayMs: MOCK_RPC_DELAY_MS
};
function success(id, result, streaming) {
  const resp = { id, ok: true, result, _meta: { runtimeId: "mock-runtime" } };
  if (streaming) {
    resp.streaming = true;
  }
  return resp;
}
function error2(id, code, message) {
  return { id, ok: false, error: { code, message }, _meta: { runtimeId: "mock-runtime" } };
}
function responseDelayFor(method) {
  const methodOverride = process.env[`MOCK_RPC_DELAY_${method.replace(/\W/g, "_").toUpperCase()}_MS`];
  if (!methodOverride) {
    return MOCK_RPC_DELAY_MS;
  }
  const parsed = Number(methodOverride);
  return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : MOCK_RPC_DELAY_MS;
}
function repoSelectorToId(repoSelector) {
  if (typeof repoSelector !== "string") {
    return null;
  }
  return repoSelector.startsWith("id:") ? repoSelector.slice(3) : repoSelector;
}
function terminalListWorktreeId(worktreeSelector) {
  if (typeof worktreeSelector === "string" && worktreeSelector.length > 0) {
    return worktreeSelector.startsWith("id:") ? worktreeSelector.slice(3) : worktreeSelector;
  }
  return fakeWorktrees.find((worktree) => worktree.isActive)?.worktreeId;
}
function handleRequest(request, send, ws, options) {
  const respond = (response, shouldSend) => {
    const deliver = () => {
      if (shouldSend?.() !== false) {
        send(response);
      }
    };
    const delay = responseDelayFor(request.method);
    if (delay > 0) {
      setTimeout(deliver, delay);
      return;
    }
    deliver();
  };
  if (handleMockForkedChatsRequest(request, respond, success, options?.forkedChats) || handleMockGitRequest(request, respond, success) || handleMockFilePreviewRequest(request, respond, success, error2) || handleMockAccountRequest(request, respond, success, error2) || handleMockTasksRequest(request, respond, success) || handleMockHostMetadataRequest(request, respond, success) || handleMockNativeChatRequest(request, respond, success, error2, ws, options?.nativeChat) || handleMockSessionTabsRequest(request, respond, success, terminalListWorktreeId) || handleMockTerminalRequest(request, respond, success, ws, terminalListWorktreeId)) {
    return;
  }
  switch (request.method) {
    case "status.get":
      respond(
        success(request.id, {
          runtimeId: "mock-runtime",
          protocolVersion: RUNTIME_PROTOCOL_VERSION,
          minCompatibleMobileVersion: MIN_COMPATIBLE_RUNTIME_CLIENT_VERSION,
          capabilities: ["accounts.codex-reset-credit.v1", "mobile.tasks.v1"],
          graphStatus: "ready",
          windowCount: 1,
          tabCount: 2,
          terminalCount: 2
        })
      );
      break;
    case "worktree.ps":
      respond(
        success(request.id, {
          worktrees: fakeWorktrees,
          totalCount: fakeWorktrees.length,
          truncated: false
        })
      );
      break;
    case "repo.list":
      respond(success(request.id, { repos: FAKE_REPOS }));
      break;
    case "settings.get":
      respond(
        success(request.id, {
          settings: {
            defaultTuiAgent: "codex",
            disabledTuiAgents: [],
            agentCmdOverrides: {}
          }
        })
      );
      break;
    case "settings.getTerminalQuickCommands":
      respond(success(request.id, { terminalQuickCommands: fakeQuickCommands }));
      break;
    case "settings.updateTerminalQuickCommands": {
      const updates = request.params ?? {};
      if (updates.mutation) {
        fakeQuickCommands = applyTerminalQuickCommandMutation(fakeQuickCommands, updates.mutation);
      }
      respond(success(request.id, { terminalQuickCommands: fakeQuickCommands }));
      break;
    }
    case "ui.get":
      respond(
        success(request.id, {
          ui: {
            groupBy: "repo",
            sortBy: "recent",
            hideSleepingWorkspaces: false,
            hideDefaultBranchWorkspace: false,
            filterRepoIds: [],
            collapsedGroups: [],
            trustedOrcaHooks: {}
          }
        })
      );
      break;
    case "ui.set":
      respond(success(request.id, { ok: true }));
      break;
    case "repo.hooks":
      respond(
        success(request.id, {
          hooks: null,
          source: null,
          setupRunPolicy: "run-by-default",
          setupTrust: null
        })
      );
      break;
    case "preflight.detectAgents":
    case "preflight.detectRemoteAgents":
      respond(success(request.id, ["claude", "codex", "gemini", "antigravity"]));
      break;
    case "worktree.create": {
      const repoId = repoSelectorToId(request.params?.repo) ?? FAKE_REPOS[0]?.id ?? "repo-1";
      const repo = FAKE_REPOS.find((candidate) => candidate.id === repoId) ?? FAKE_REPOS[0];
      const name = String(request.params?.name ?? `mock-${fakeWorktrees.length + 1}`);
      const created = createMockWorktrees(repo ? [repo] : FAKE_REPOS, 1)[0];
      const next = created && repo ? {
        ...created,
        worktreeId: `${repo.id}::${repo.path}/worktrees/${name}`,
        repoId: repo.id,
        repo: repo.displayName,
        path: `${repo.path}/worktrees/${name}`,
        branch: `feature/${name}`,
        displayName: name,
        isActive: true
      } : null;
      if (next) {
        fakeWorktrees = [next, ...fakeWorktrees.map((w) => ({ ...w, isActive: false }))];
        mockScenarioSummary.worktreeCount = fakeWorktrees.length;
      }
      respond(
        success(request.id, {
          worktree: {
            id: next?.worktreeId ?? `repo-1::/tmp/orca-mobile-repro/${name}`,
            worktreeId: next?.worktreeId
          }
        })
      );
      break;
    }
    case "worktree.show": {
      const worktreeId = terminalListWorktreeId(request.params?.worktree);
      const matched = fakeWorktrees.find((worktree) => worktree.worktreeId === worktreeId) ?? fakeWorktrees[0];
      respond(success(request.id, { worktree: matched ?? null }));
      break;
    }
    case "worktree.activate": {
      const selector = String(request.params?.worktree ?? "");
      const id = selector.startsWith("id:") ? selector.slice(3) : selector;
      fakeWorktrees = fakeWorktrees.map((w) => ({ ...w, isActive: w.worktreeId === id }));
      respond(success(request.id, { ok: true }));
      break;
    }
    case "worktree.set":
      respond(success(request.id, { ok: true }));
      break;
    case "files.open":
    case "files.openDiff":
      respond(
        success(request.id, {
          worktree: request.params?.worktree ?? "id:mock",
          relativePath: request.params?.relativePath ?? "",
          kind: "text",
          opened: true
        })
      );
      break;
    default:
      respond(error2(request.id, "method_not_found", `Unknown method: ${request.method}`));
  }
}

// scripts/mock-server.ts
var PORT = Number(process.env.PORT) || 6768;
var AUTH_TOKEN = "mock-device-token";
var serverKeyPair = loadOrCreateMockServerKeyPair(process.env.MOCK_SERVER_KEY_FILE);
var serverPublicKeyB64 = Buffer.from(serverKeyPair.publicKey).toString("base64");
var wss = new import_websocket_server.default({ port: PORT });
var connectionState = /* @__PURE__ */ new Map();
wss.on("connection", (ws) => {
  console.log("[mock] Client connected \u2014 waiting for e2ee_hello");
  ws.on("message", (data) => {
    const msg = typeof data === "string" ? data : data.toString("utf-8");
    const e2ee = connectionState.get(ws);
    if (!e2ee) {
      let hello;
      try {
        hello = JSON.parse(msg);
      } catch {
        ws.send(JSON.stringify({ type: "e2ee_error", message: "Invalid JSON" }));
        ws.close();
        return;
      }
      if (hello.type === "e2ee_hello" && hello.v === 2) {
        ws.close(4001);
        return;
      }
      if (hello.type !== "e2ee_hello" || !hello.publicKeyB64) {
        ws.send(JSON.stringify({ type: "e2ee_error", message: "Expected e2ee_hello" }));
        ws.close();
        return;
      }
      const clientPublicKey = Uint8Array.from(Buffer.from(hello.publicKeyB64, "base64"));
      if (clientPublicKey.length !== 32) {
        ws.send(JSON.stringify({ type: "e2ee_error", message: "Invalid public key" }));
        ws.close();
        return;
      }
      const sharedKey = deriveSharedKey(serverKeyPair.secretKey, clientPublicKey);
      connectionState.set(ws, { sharedKey, deviceToken: null, authenticated: false });
      ws.send(JSON.stringify({ type: "e2ee_ready" }));
      console.log("[mock] E2EE key exchange complete \u2014 waiting for encrypted auth");
      return;
    }
    const plaintext = e2eeDecrypt(msg, e2ee.sharedKey);
    if (plaintext === null) {
      console.log("[mock] Decryption failed \u2014 dropping message");
      return;
    }
    let request;
    try {
      request = JSON.parse(plaintext);
    } catch {
      const encrypted = e2eeEncrypt(
        JSON.stringify(error2("unknown", "bad_request", "Invalid JSON")),
        e2ee.sharedKey
      );
      ws.send(encrypted);
      return;
    }
    if (!e2ee.authenticated) {
      const auth = request;
      if (auth.type !== "e2ee_auth" || auth.deviceToken !== AUTH_TOKEN) {
        ws.send(
          e2eeEncrypt(
            JSON.stringify({ type: "e2ee_error", error: { code: "unauthorized" } }),
            e2ee.sharedKey
          )
        );
        ws.close();
        return;
      }
      e2ee.deviceToken = auth.deviceToken;
      e2ee.authenticated = true;
      ws.send(e2eeEncrypt(JSON.stringify({ type: "e2ee_authenticated" }), e2ee.sharedKey));
      console.log("[mock] E2EE authentication complete");
      return;
    }
    console.log(`[mock] ${request.method} (id: ${request.id})`);
    handleRequest(
      request,
      (response) => {
        if (ws.readyState === ws.OPEN) {
          ws.send(e2eeEncrypt(JSON.stringify(response), e2ee.sharedKey));
        }
      },
      ws
    );
  });
  ws.on("close", () => {
    connectionState.delete(ws);
    console.log("[mock] Client disconnected");
  });
  ws.on("error", () => {
    connectionState.delete(ws);
    ws.close();
  });
});
console.log(`[mock] Orca mock server listening on ws://localhost:${PORT}`);
console.log(`[mock] Auth token: ${AUTH_TOKEN}`);
console.log(`[mock] Server public key (base64): ${serverPublicKeyB64}`);
console.log(
  `[mock] Scenario: ${mockScenarioSummary.repoCount} repos, ${mockScenarioSummary.worktreeCount} worktrees, ${mockScenarioSummary.rpcDelayMs}ms default RPC delay`
);
console.log(`[mock] E2EE enabled \u2014 clients must send e2ee_hello before RPC`);
