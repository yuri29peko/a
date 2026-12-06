import test from 'node:test';
import assert from 'node:assert/strict';
import {gameReducer as reduce, initialState, entranceChance, pickSpecial, getQuestions, ROUND_FACTORS, GAME_MS, getAnswerPoints} from '../src/lib/game.mjs';
const start=(seed=1644,mode='word')=>ready(reduce(initialState,{type:'start',seed,mode}));
function ready(s) {while(s.phase==='cutin'||s.phase==='transition') s=reduce(s,{type:'ready'});return s;}
const hit=s=>reduce(s,{type:'answer',selected:s.question.answer});
const miss=s=>reduce(s,{type:'answer',selected:(s.question.answer+1)%4});
const next=s=>ready(reduce(s,{type:'next'}));
function fever(s,round=1) {return {...s,round,special:null,roundCount:0,roundCorrect:0,questionMs:3000,questionLimit:3000};}

test('entrance probabilities begin at four, reach certainty at ten, and specials have exact disjoint boundaries',()=>{
  assert.deepEqual([0,1,2,3,4,5,6,7,8,9,10,11].map(entranceChance),[0,0,0,0,.4,.5,.6,.7,.8,.9,1,1]);
  assert.equal(pickSpecial(0),'rainbow');assert.equal(pickSpecial(.029999),'rainbow');
  assert.equal(pickSpecial(.03),'gold');assert.equal(pickSpecial(.109999),'gold');
  assert.equal(pickSpecial(.11),'silver');assert.equal(pickSpecial(.259999),'silver');assert.equal(pickSpecial(.26),null);
});
test('scoring resolves once and ignores rapid double taps, ticks and invalid answers during results',()=>{
  const base=start();const s={...base,special:null,question:{...base.question,difficulty:1}};
  assert.equal(hit(s).score,1000);
  assert.equal(hit(s).index,0);
  let r=hit(s);assert.equal(r.combo,1);
  for(const action of [{type:'answer',selected:s.question.answer},{type:'tick',ms:60000},{type:'answer',selected:NaN}])assert.equal(reduce(r,action),r);
  assert.equal(reduce(s,{type:'answer',selected:4}),s);
  assert.equal(reduce(s,{type:'next'}),s);
});
test('all five fever rounds and three specials multiply correctly; maximum is 40x',()=>{
  assert.deepEqual(ROUND_FACTORS,[1,2,2.4,3,3.4,4]);
  for(let round=0;round<=5;round++)for(const [special,multiplier]of [[null,1],['silver',2],['gold',5],['rainbow',10]]){
    const base=start();let s={...base,round,special,question:{...base.question,difficulty:1}};const r=hit(s);
    assert.equal(r.lastPoints,Math.round(1000*ROUND_FACTORS[round]*multiplier));
    if(special)assert.ok(r.round>=1);
  }
});
test('ten consecutive correct answers guarantee fever even with an otherwise failed entrance roll',()=>{
  const s={...start(),combo:9,round:0,special:null};assert.equal(hit(s).round,1);assert.equal(hit(s).event.type,'enter');
});
test('miss removes combo, chance and sensory energy immediately while preserving five-question accounting',()=>{
  const s={...fever(start()),score:300,combo:6,best:6,roundCount:2,roundCorrect:2};
  const r=miss(s);assert.equal(r.combo,0);assert.equal(r.blackout,true);assert.equal(r.score,300);assert.equal(r.best,6);assert.equal(r.round,1);assert.equal(r.roundCount,3);assert.equal(r.roundCorrect,2);
  assert.equal(entranceChance(r.combo+1),0);assert.equal(next(r).blackout,true);assert.equal(hit(next(r)).blackout,false);
});
test('5-question continuation: 0–2 cannot continue, 3/4/5 have 50/60/75 percent seeded rolls',()=>{
  for(const count of [0,1,2,3,4,5]){
    let continued=0;const n=10000;
    for(let i=0;i<n;i++){
      // A deterministic spread through the uint32 seed space tests both sides of each threshold.
      const seed=(Math.imul(i+1,2654435761)>>>0)||1;
      const s={...fever(start()),seed,roundCount:4,roundCorrect:Math.max(0,count-1)};
      const r=count===0?miss(s):hit(s);
      continued+=Number(r.round===2);
      assert.equal(r.roundCount,0);
      assert.equal(r.event.correct,count);
    }
    const expected=[0,0,0,.5,.6,.75][count];
    assert.ok(Math.abs(continued/n-expected)<.025,`${count}/5: observed ${continued/n}, expected ${expected}`);
  }
});
test('round five stays capped and a failed continuation returns to normal',()=>{
  let advanced=false,ended=false;
  for(let seed=1;seed<15000;seed+=79){
    const r=hit({...fever(start(),5),seed,roundCount:4,roundCorrect:4});
    assert.ok(r.round===0||r.round===5);advanced||=r.round===5;ended||=r.round===0;
  }
  assert.ok(advanced&&ended);
});
test('only playing consumes time; pauses, cutins, feedback and transitions freeze both clocks',()=>{
  let s=start();s=reduce(s,{type:'tick',ms:1444});assert.equal(s.remainingMs,GAME_MS-1444);assert.equal(s.questionMs,3556);
  for(const phase of ['idle','cutin','result','transition','paused','finished']){const frozen={...s,phase};assert.equal(reduce(frozen,{type:'tick',ms:9000}),frozen);}
  const paused=reduce(s,{type:'pause'});assert.equal(paused.phase,'paused');assert.equal(reduce(paused,{type:'resume'}).questionMs,3556);
  const timeout=reduce({...s,special:null},{type:'tick',ms:9000});assert.equal(timeout.selected,-1);assert.equal(timeout.total,1);assert.equal(timeout.questionMs,0);assert.equal(timeout.remainingMs,95000);
});
test('the last partial question ends the run exactly at zero without double counting',()=>{
  const r=reduce({...start(),remainingMs:18},{type:'tick',ms:1000});
  assert.equal(r.remainingMs,0);assert.equal(r.total,1);assert.equal(r.phase,'result');
  const end=reduce(r,{type:'next'});assert.equal(end.phase,'finished');assert.equal(end.remainingMs,0);assert.equal(reduce(end,{type:'tick',ms:1000}),end);
});
test('random decks do not repeat within a cycle, have valid shuffled answers, and are seed-reproducible',()=>{
  for(const mode of ['word','grammar','all']){
    let s=start(143126,mode),other=start(143126,mode);const ids=new Set();let last;
    for(let i=0;i<getQuestions(mode).length;i++){
      assert.equal(s.question.id,other.question.id);assert.deepEqual(s.question.options,other.question.options);
      assert.ok(!ids.has(s.question.id));ids.add(s.question.id);
      const original=getQuestions(mode).find(q=>q.id===s.question.id);
      assert.equal(s.question.options[s.question.answer],original.options[original.answer]);
      assert.equal(s.question.options.length,4);last=s.question.id;
      s=next(hit(s));other=next(hit(other));
    }
    assert.notEqual(last,s.question.id);
  }
});
test('restarts clear the run but retain the selected question category',()=>{
  let s=next(hit(start(111,'grammar')));s=reduce(s,{type:'start',seed:222});
  assert.equal(s.mode,'grammar');assert.equal(s.score,0);assert.equal(s.combo,0);assert.equal(s.remainingMs,GAME_MS);assert.equal(s.history.length,0);
});
test('question bank has unique IDs, four distinct answers, and enough vocabulary for a run',()=>{
  const all=getQuestions('all');assert.ok(getQuestions('word').length>=90);assert.ok(getQuestions('grammar').length>=90);assert.equal(new Set(all.map(q=>q.id)).size,all.length);
  for(const q of all){assert.equal(new Set(q.options).size,4);assert.ok(q.answer>=0&&q.answer<=3);assert.ok(q.explanation);}
});

test('failed fever continuation cannot be overwritten by ordinary combo entry; special guarantee still applies',()=>{
  const s={...fever(start(),3),seed:12288,roundCount:4,roundCorrect:4,combo:10,special:null};
  const r=hit(s);assert.equal(r.round,0);assert.equal(r.event.type,'end');
  const special=hit({...s,special:'silver'});assert.equal(special.round,1);assert.equal(special.event.type,'enter');
});
test('mode can be changed after returning home and invalid modes are ignored',()=>{
  const home=reduce({...start(),phase:'finished'},{type:'home'});assert.equal(home.phase,'idle');
  const grammar=reduce(home,{type:'mode',mode:'grammar'});assert.equal(grammar.mode,'grammar');
  assert.equal(reduce(grammar,{type:'mode',mode:'invalid'}),grammar);
});

test('upstream difficulty scoring is retained and combines with combo, round and special multipliers',()=>{
  assert.equal(getAnswerPoints({difficulty:1},1),1000);
  assert.equal(getAnswerPoints({difficulty:2},3),4200);
  assert.equal(getAnswerPoints({difficulty:3},10,5,'rainbow'),672000);
  assert.equal(getAnswerPoints({difficulty:3},100,5,'rainbow'),672000);
  for(const q of getQuestions('all'))assert.ok([1,2,3].includes(q.difficulty));
});
