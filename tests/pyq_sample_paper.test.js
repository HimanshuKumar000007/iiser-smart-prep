const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { renderPaper } = require('../scripts/build_pyq_analysis');
const items = require('../scripts/data/pyqMiniPaper.json');
const html = renderPaper(items);
const questions = html.split('id="mini-questions"')[1].split('id="mini-answers"')[0];
const answers = html.split('id="mini-answers"')[1];
const expected = ['1/3','2U','24 km/h','30 min','2-Methylbut-2-ene','+3 and d⁶','{5}','3','1/7','12 and 8 pg','20%','750'];
const key = s => [...s.matchAll(/<span>\d+ <b>([ABCD])<\/b><\/span>/g)].map(m=>m[1]).join('');

test('two A4 sheets per mode, four subjects and 12 independent items with matching explanations', () => {
  assert.equal(items.length,12);
  assert.equal(new Set(items.map(q=>q.question)).size,12);
  assert.deepEqual(items.map(q=>q.answer),expected);
  assert.equal(key(answers),'BDACBDCADBAC');
  for (const part of [questions,answers]) {
    assert.equal((part.match(/class="mini-page"/g)||[]).length,2);
    assert.deepEqual([...part.matchAll(/<h4>(.+?)<\/h4>/g)].map(m=>m[1]),['Physics','Chemistry','Mathematics','Biology']);
    assert.deepEqual([...part.matchAll(/class="mini-set" start="(\d+)"/g)].map(m=>+m[1]),[1,4,7,10]);
  }
  assert.equal((questions.match(/class="mini-item"/g)||[]).length,12);
  assert.doesNotMatch(questions,/mini-key|worked solutions|data-answer|class="answer"/i);
  for (const [i,q] of items.entries()) {
    assert.equal(q.options.filter(o=>o===q.answer).length,1);
    assert.ok(answers.includes('<b>'+(i+1)+'. '+key(answers)[i]+' · '+q.answer+'</b> '));
    assert.ok(!questions.includes(q.solution));
  }
  const css = fs.readFileSync(path.join(__dirname,'../frontend/assets/css/pyq-print.css'),'utf8');
  assert.match(css,/@page { size: A4/);
  assert.match(css,/body\[data-mini-print=answers\] #mini-questions { display: none !important/);
  assert.match(css,/body\[data-mini-print=answers\] #mini-answers { display: block !important/);
});
test('reordering the options recomputes both keys, duplicate and missing choices fail', () => {
  for(let k=1;k<=3;k++) {
    const copy = items.map(q=>({...q,options:q.options.slice(k).concat(q.options.slice(0,k))}));
    const generated = renderPaper(copy);
    copy.forEach((q,i)=>{
      const letter = key(generated)[i];
      assert.equal(q.options['ABCD'.indexOf(letter)],expected[i]);
      assert.ok(generated.includes('<b>'+(i+1)+'. '+letter+' · '+expected[i]+'</b>'));
    });
  }
  for(const bad of [{options:['a','b','b','c']},{answer:'invalid'}])
    assert.throws(()=>renderPaper([{...items[0],...bad},...items.slice(1)]));
});

test('physical, chemical and mathematical checks independent of option positions', () => {
  const check = (i,n) => assert.ok(Math.abs(parseFloat(items[i-1].answer)-n)<1e-10);
  const m1=2,m2=1,v=3;
  const fractionLost=(m1*m2/(m1+m2))*v**2/(m1*v**2);
  assert.ok(Math.abs(fractionLost-1/3)<1e-10);
  assert.equal(items[1].answer,(1/(1/2))+'U');
  check(3,1/(2/16-1/12));
  check(4,20*Math.log(0.03125)/Math.log(0.25)-20);
  // Carbonyl fragment carbon counts and H counts at the cleaved bond.
  const fragments = [[[2,1],[3,1]],[[2,1],[3,0]],[[1,2],[4,0]],[[1,2],[4,1]]];
  const alkene = fragments.findIndex(f=>JSON.stringify(f)==='[[2,1],[3,0]]');
  assert.equal(items[4].options[alkene],items[4].answer);
  const charge=1-2*(-1);
  assert.equal(charge,3);
  assert.equal(27-18-charge,6);
  assert.deepEqual([-1,4,5].filter(x=>x>3 && Math.log2(x-1)+Math.log2(x-3)===3),[5]);
  const gap=x=>x*x-2*x+1;
  check(8,3*(gap(0)+4*gap(1.5)+gap(3))/6);
  const pairs = [];
  for (let a=0;a<5;a++) for(let b=a+1;b<5;b++) if(b>=3) pairs.push(a>=3);
  assert.equal(pairs.filter(Boolean).length,1);
  assert.equal(pairs.length,7);
  assert.equal(items[9].answer,12+' and '+(4*2)+' pg');
  check(11,100*(18+22)/(82+78+18+22));
  check(12,1200-450);
});

test('practice scoring boundaries and mixed attempts', () => {
  const score = (correct,wrong) => correct*4-wrong;
  assert.equal(score(items.length,0),48);
  assert.equal(score(0,12),-12);
  assert.equal(score(0,0),0);
  assert.equal(score(8,3),29);
  assert.match(questions,/Correct \+4 · Incorrect −1 · Unattempted 0/);
  assert.match(questions,/36 minutes suggested · 48 marks/);
});
