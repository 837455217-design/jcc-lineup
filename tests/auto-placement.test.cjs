const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const html=readFileSync(join(__dirname,'../index.html'),'utf8');
const logic=html.match(/function preferredRows\(u\)[\s\S]*?(?=function rangeLabel)/)[0];
const autoSlot=Function('unitRange',logic+'\nreturn autoSlot;')(unit=>unit.range);
const board=Array(28).fill(null);
const expected=[3,2,4,1,5,0,6];
const front={range:1};
for(const index of expected){
  const next=autoSlot(board,front);
  assert.equal(next,index);
  assert.equal(board[next],null);
  board[next]=front;
}
assert.equal(autoSlot(board,front),7);
assert.equal(autoSlot(board,{range:2}),7);
assert.equal(autoSlot(board,{range:3}),21);
assert.equal(autoSlot(Array(28).fill(front),front),-1);
const locked=Array(28).fill(null);locked[3]={locked:true};const snapshot=JSON.stringify(locked);
assert.equal(autoSlot(locked,front),2);assert.equal(JSON.stringify(locked),snapshot);
console.log('Auto-placement regression tests passed');
