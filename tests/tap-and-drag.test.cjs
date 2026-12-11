const {test}=require('node:test');
const assert=require('node:assert/strict');
const html=require('node:fs').readFileSync(require('node:path').join(__dirname,'..','index.html'),'utf8');

const tap=html.match(/^\$\('board'\)\.onclick = .*;$/m)[0];
const hold=html.match(/^function endHold\(.+$/m)[0];
function fixture(){
 const el={},a={i:0,star:2},b={i:1,star:1},state={board:[a,b,null]};
 const run=new Function('$','state','render','hitAt','dragPoint','cleanDrag','notify',"let selected=-1,suppressBoardClick=false; "+tap+"\n"+hold+"\nreturn {selected:()=>selected, endHold, press:j=>$('board').onclick({detail:1,target:{closest:()=>({dataset:{pos:j}})}})};");
 const app=run(()=>el,state,()=>{},(_,p)=>p.to,(_,p)=>p,()=>{},()=>{});
 const drop=(active,from,to)=>app.endHold({active,from,svg:{isConnected:true},original:state.board[from]},{to},{cancelable:false});
 return {app,a,b,board:state.board,drop};
}
test('Tapping occupied hexes changes selection, not positions',()=>{
 const {app,a,b,board}=fixture();app.press(0);app.press(1);assert.equal(app.selected(),1);assert.deepEqual(board,[a,b,null]);
 app.press(1);assert.equal(app.selected(),-1);
});
test('Tapping an empty hex never moves a unit or changes selection',()=>{
 const {app,a,b,board}=fixture();app.press(2);assert.equal(app.selected(),-1);
 app.press(0);app.press(2);assert.equal(app.selected(),0);assert.deepEqual(board,[a,b,null]);
});
test('A completed long drag can still move a piece to an empty hex',()=>{
 const {app,a,b,board,drop}=fixture();app.press(0);drop(true,0,2);assert.equal(app.selected(),2);assert.deepEqual(board,[null,b,a]);
});
test('Only a completed long drag swaps occupied hexes',()=>{
 const {app,a,b,board,drop}=fixture();app.press(0);drop(false,0,1);assert.deepEqual(board,[a,b,null]);drop(true,0,1);assert.deepEqual(board,[b,a,null]);assert.equal(app.selected(),1);
 app.press(0);assert.equal(app.selected(),1);assert.deepEqual(board,[b,a,null]);
});
