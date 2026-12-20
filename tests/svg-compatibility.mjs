import assert from 'node:assert/strict';
import { optimize } from 'svgo';
const result = optimize('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><style>.a{fill:red}</style><rect class="a" width="20" height="20"/></svg>');
assert.match(result.data, /<svg/);
assert.match(result.data, /red/);
console.log('PASS SVGO selector optimization with patched css-what');
