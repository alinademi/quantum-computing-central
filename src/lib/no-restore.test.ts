import assert from 'node:assert/strict';
import { test } from 'node:test';
import { noRestore } from './no-restore.ts';

test('given a control that says nothing, then it gets autocomplete="off"', () => {
  assert.equal(noRestore('<input type="radio" checked><select data-a></select><textarea></textarea><button type="button">Go</button>'),
    '<input autocomplete="off" type="radio" checked><select autocomplete="off" data-a></select><textarea autocomplete="off"></textarea><button autocomplete="off" type="button">Go</button>');
});

test('given a control that already says, or text in a script or style, then nothing changes', () => {
  const html = '<input autocomplete="on" name="topic"><script>el.innerHTML = "<input>";</script><style>/* <select> */</style><inputs></inputs>';
  assert.equal(noRestore(html), html);
});
