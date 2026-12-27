import test from 'node:test';
import assert from 'node:assert/strict';
import {blank,applyEvent} from '../api/_shared.js';
for(const user of ['__proto__','constructor','toString','hasOwnProperty','Mochi fan']) {
 test('player names remain own records: '+user,()=>{
  const state=blank(); const before=Object.getOwnPropertyDescriptor(Object.prototype,'xp');
  applyEvent(state,{type:'rose',user,amount:2});
  assert.equal(Object.hasOwn(state.players,user),true);
  assert.deepEqual(state.players[user],{xp:6});
  assert.deepEqual(Object.getOwnPropertyDescriptor(Object.prototype,'xp'),before);
  const saved=JSON.parse(JSON.stringify(state));
  applyEvent(saved,{type:'hello',user});
  assert.equal(saved.players[user].xp,7);
  assert.equal(saved.events[0].user,user);
  assert.equal(Object.getPrototypeOf(saved.players),Object.prototype);
 });
}
test('existing invalid XP is repaired without changing other player fields',()=>{
 const s=blank();s.players.friend={xp:null,tag:'keep'};
 applyEvent(s,{type:'feed',user:'friend'});
 assert.deepEqual(s.players.friend,{xp:4,tag:'keep'});
});
