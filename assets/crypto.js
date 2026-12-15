/* CarsouqCrypto - self-contained SHA-256 / HMAC / PBKDF2 (ES5, no dependencies).
   Used to store account passwords as salted PBKDF2-HMAC-SHA256 hashes,
   never as plain text. */
var CarsouqCrypto = (function () {
  'use strict';

  var K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function utf8(str) {
    var out = [], s = unescape(encodeURIComponent(str));
    for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i) & 0xff);
    return out;
  }

  function hex(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) {
      var h = bytes[i].toString(16);
      s += h.length === 1 ? '0' + h : h;
    }
    return s;
  }

  function fromHex(str) {
    var out = [];
    for (var i = 0; i < str.length; i += 2) out.push(parseInt(str.substr(i, 2), 16));
    return out;
  }

  function sha256(msg) {
    var H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    var len = msg.length;
    var bits = len * 8;
    var m = msg.slice(0);
    m.push(0x80);
    while (m.length % 64 !== 56) m.push(0);
    m.push(0, 0, 0, 0);
    m.push((bits >>> 24) & 0xff, (bits >>> 16) & 0xff, (bits >>> 8) & 0xff, bits & 0xff);

    var w = new Array(64);
    for (var off = 0; off < m.length; off += 64) {
      for (var i = 0; i < 16; i++) {
        w[i] = (m[off + i * 4] << 24) | (m[off + i * 4 + 1] << 16) | (m[off + i * 4 + 2] << 8) | m[off + i * 4 + 3];
      }
      for (i = 16; i < 64; i++) {
        var s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        var s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (i = 0; i < 64; i++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[i] + w[i]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0;
        d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
      H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
    }

    var out = [];
    for (var j = 0; j < 8; j++) {
      out.push((H[j] >>> 24) & 0xff, (H[j] >>> 16) & 0xff, (H[j] >>> 8) & 0xff, H[j] & 0xff);
    }
    return out;
  }

  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }

  function hmac(key, msg) {
    if (key.length > 64) key = sha256(key);
    var ipad = [], opad = [], i;
    for (i = 0; i < 64; i++) {
      var k = key[i] || 0;
      ipad.push(k ^ 0x36);
      opad.push(k ^ 0x5c);
    }
    return sha256(opad.concat(sha256(ipad.concat(msg))));
  }

  function pbkdf2(password, salt, iterations, dkLen) {
    var pw = utf8(password);
    var sl = utf8(salt);
    var out = [];
    var block = 1;
    while (out.length < dkLen) {
      var msg = sl.concat([(block >>> 24) & 0xff, (block >>> 16) & 0xff, (block >>> 8) & 0xff, block & 0xff]);
      var u = hmac(pw, msg);
      var t = u.slice(0);
      for (var i = 1; i < iterations; i++) {
        u = hmac(pw, u);
        for (var j = 0; j < t.length; j++) t[j] ^= u[j];
      }
      out = out.concat(t);
      block++;
    }
    return out.slice(0, dkLen);
  }

  function randomHex(bytes) {
    var arr = [];
    var c = (typeof window !== 'undefined' && window.crypto) ? window.crypto : null;
    if (c && c.getRandomValues) {
      var buf = new Uint8Array(bytes);
      c.getRandomValues(buf);
      for (var i = 0; i < bytes; i++) arr.push(buf[i]);
    } else {
      for (var k = 0; k < bytes; k++) arr.push(Math.floor(Math.random() * 256));
    }
    return hex(arr);
  }

  return {
    utf8: utf8,
    hex: hex,
    sha256: sha256,
    hmac: hmac,
    pbkdf2: pbkdf2,
    randomHex: randomHex,
    hashPassword: function (password, saltHex, iterations) {
      return hex(pbkdf2(password, saltHex, iterations || 10000, 32));
    }
  };
})();

if (typeof module !== 'undefined' && module.exports) module.exports = CarsouqCrypto;
