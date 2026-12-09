"use client";

import { useEffect, useReducer, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import ScoreNumber from './score-number';
import { getDifficulty, initialState, gameReducer, GAME_MS, ROUND_FACTORS, SPECIALS, entranceChance, getQuestions } from '@/lib/game.mjs';
import { audio } from '@/lib/sound';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const letters = ['A','B','C','D'];
const names = ['REI / 零','RIN / 凛','AKIRA / 晶'];
const colors = ['red','red','blue','silver','gold','rainbow'];
const sparks = Array.from({length:20},(_,i)=>({x:`${Math.cos(i*2.4)*(95+i%5*25)}px`,y:`${Math.sin(i*2.4)*(100+i%4*35)}px`,r:`${i*39}deg`,delay:`${i%5*25}ms`}));
function Sprite({name,className='',style,alt=''}) {
  return <Image unoptimized src={`${base}/sprites/${name}${name.startsWith('gunner-')?'-v2.webp':'.png'}`}  width={500} height={500} alt={alt} className={`sprite ${className}`} style={style} draggable={false}/>;
}
function Icon({name}) {
  const paths={sound:'M11 5 6 9H3v6h3l5 4V5Zm4 3a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',mute:'M11 5 6 9H3v6h3l5 4V5Zm5 4 6 6m0-6-6 6',pause:'M8 5v14M16 5v14',play:'m8 5 11 7-11 7V5Z',close:'m6 6 12 12M6 18 18 6',gear:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm-2-5h4l1 3 3 1 3 3v4l-3 1-1 3-3 3h-4l-1-3-3-1-3-3v-4l3-1 1-3 3-3Z'};
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]||paths.gear}/></svg>;
}
function Digits({number,className=''}) {return <span className={`sprite-digits ${className}`} aria-label={String(number)}>{String(number).split('').map((n,i)=><Sprite name={`digit-${n}`} key={i}/>)}</span>;}

export default function Home() {
  const [state,dispatch]=useReducer(gameReducer,initialState);
  const [sound,setSound]=useState(true),[vibration,setVibration]=useState(true);
  const [modal,setModal]=useState(null),[best,setBest]=useState(0),[records,setRecords]=useState([]),[explainIndex,setExplainIndex]=useState(null),[shot,setShot]=useState(null);
  const [reviewAll,setReviewAll]=useState(false),[install,setInstall]=useState(false),[hydrated,setHydrated]=useState(false);
  const [titleStatus,setTitleStatus]=useState('closed');
  const titleAudio=useRef(null),titleEntryButton=useRef(null),launchButton=useRef(null);
  const lastTick=useRef(0), inputLock=useRef(false), resultsRef=useRef(null);
  const q=state.question;
  const explainQuestion=state.history[explainIndex]?.question||q;
  const idle=state.phase==='idle';
  const finished=state.phase==='finished';
  const result=state.phase==='result';
  const phaseRound=state.round;
  const active=state.phase==='playing';
  const isDim=state.blackout && !idle && !finished;
  const intensity=Math.min(20,state.combo);
  const comboStyle={'--combo-scale':1+Math.log2(state.combo+1)*.08,'--combo-hue':`${state.combo*9}deg`,'--combo-glow':`${6+Math.sqrt(state.combo)*5}px`};
  const phaseColor=colors[phaseRound];
  const factor=ROUND_FACTORS[phaseRound]*(SPECIALS[state.special]?.multiplier||1);
  const haptic=useCallback((pattern)=>{if(vibration && navigator.vibrate) navigator.vibrate(pattern);},[vibration]);
  const closeTitle=useCallback(()=>{
    titleAudio.current?.pause();
    setTitleStatus('open');
  },[]);
  const enterTitle=(silent=false)=>{
    if(silent || !sound) {if(silent)setSound(false);closeTitle();return;}
    const player=titleAudio.current;
    if(!player){closeTitle();return;}
    audio.suspend();
    audio.unlock();
    audio.enable(sound);
    player.currentTime=0;
    player.volume=.9;
    setTitleStatus('calling');
    // play() stays directly inside the tap handler for iPhone Safari.
    try {void player.play()?.catch(closeTitle);} catch {closeTitle();}
  };
  const start=()=>{
    titleAudio.current?.pause();
    audio.unlock(); audio.enable(sound);
    inputLock.current=false; setReviewAll(false); setModal(null);
    dispatch({type:'start',seed:crypto.getRandomValues(new Uint32Array(1))[0],mode:state.mode});
  };
  const pause=useCallback((kind='pause')=>{const now=performance.now();dispatch({type:'tick',ms:Math.max(0,now-lastTick.current)});lastTick.current=now;audio.suspend(); dispatch({type:'pause'}); setModal(kind);},[]);
  const resume=()=>{audio.unlock(); setModal(null); dispatch({type:'resume'});};
  const answer=useCallback((index)=>{
    if(state.phase!=='playing'||inputLock.current) return;
    inputLock.current=true;
    const target=document.querySelectorAll('.choice')[index]?.getBoundingClientRect();
    const machine=document.querySelector('.machine')?.getBoundingClientRect();
    const gunner=document.querySelector('.gunner-wrap')?.getBoundingClientRect();
    if(target&&machine&&gunner){const x=gunner.right-machine.left-10,y=gunner.top-machine.top+gunner.height*.5,dx=target.x+target.width/2-machine.left-x,dy=target.y+target.height/2-machine.top-y;setShot({left:x,top:y,height:Math.hypot(dx,dy),transform:`rotate(${-Math.atan2(dx,dy)*180/Math.PI}deg)`});}
    const now=performance.now();
    dispatch({type:'tick',ms:Math.max(0,now-lastTick.current)});
    lastTick.current=now;
    dispatch({type:'answer',selected:index});
  },[state.phase]);

  useEffect(()=>{
    if(titleStatus==='open')launchButton.current?.focus();
    else if(titleStatus==='closed')titleEntryButton.current?.focus();
    if(titleStatus!=='calling')return;
    // Decode/network failures cannot trap the player behind the opening screen.
    const fallback=setTimeout(closeTitle,4500);
    const hide=()=>{if(document.hidden)closeTitle();};
    document.addEventListener('visibilitychange',hide);
    return ()=>{clearTimeout(fallback);document.removeEventListener('visibilitychange',hide);};
  },[titleStatus,closeTitle]);
  useEffect(()=>()=>{titleAudio.current?.pause();},[]);

  useEffect(()=>{
    let mounted=true;
    queueMicrotask(()=>{
    if(!mounted)return;
    try {
      const value=JSON.parse(localStorage.getItem('musou-records-v2')||'[]');
      if(Array.isArray(value)) {const valid=value.filter(x=>Number.isFinite(x.score)).slice(0,5); setRecords(valid); setBest(Math.max(0,...valid.map(x=>x.score)));}
      const settings=JSON.parse(localStorage.getItem('musou-settings-v2')||'null');
      if(settings) {setSound(settings.sound!==false); setVibration(settings.vibration!==false);}
    } catch { /* Storage may be disabled in private browsing. */ }
    setHydrated(true);
    });
    if(process.env.NODE_ENV==='production' && 'serviceWorker' in navigator) void navigator.serviceWorker.register(`${base}/sw.js`,{scope:`${base}/`}).catch(()=>{});
    return ()=>{mounted=false;audio.suspend();};
  },[]);
  useEffect(()=>{
    if(!hydrated)return;
    try {localStorage.setItem('musou-settings-v2',JSON.stringify({sound,vibration}));} catch {}
    audio.enable(sound);
    if(sound && state.phase==='playing' && !state.blackout) audio.scene(state.combo,state.round);
  },[sound,vibration,hydrated,state.phase,state.blackout,state.combo,state.round]);
  useEffect(()=>{
    if(!active) return;
    inputLock.current=false;
    lastTick.current=performance.now();
    const id=setInterval(()=>{
      const now=performance.now();
      dispatch({type:'tick',ms:now-lastTick.current}); lastTick.current=now;
    },40);
    return ()=>clearInterval(id);
  },[active,state.index]);
  useEffect(()=>{
    if(state.phase==='cutin') {if(!state.blackout){audio.cue(state.special==='rainbow'?5:state.special==='gold'?3:1); haptic(state.special==='rainbow'?[55,25,85,25,130]:state.special==='gold'?[40,30,90]:[20,35,45]);} const id=setTimeout(()=>dispatch({type:'ready'}),1250); return ()=>clearTimeout(id);}
    if(state.phase==='transition') {if(!state.blackout && state.event?.type!=='end') {audio.cue(state.round);haptic([45,50,90,50,120]);} const id=setTimeout(()=>dispatch({type:'ready'}),1500); return ()=>clearTimeout(id);}
    if(state.phase==='result') {
      if(state.lastCorrect) {audio.shot();audio.correct(state.combo,state.round);haptic([Math.min(75,12+state.combo*3),Math.max(15,45-state.round*5),Math.min(130,12+state.combo*2+state.round**2*3)]);} else audio.miss();
      const id=setTimeout(()=>dispatch({type:'next'}),state.lastCorrect?950:1600);
      return ()=>clearTimeout(id);
    }
    if(state.phase==='playing') audio.scene(state.combo,state.round,state.blackout);
    if(state.phase==='paused') audio.suspend();
    if(state.phase==='finished') audio.finish();
  },[state.phase,state.index,state.combo,state.round,state.special,state.lastCorrect,state.event,haptic,state.blackout]);
  useEffect(()=>{
    if(!finished || resultsRef.current===state.history) return;
    resultsRef.current=state.history;
    const record={score:state.score,correct:state.correct,total:state.total,best:state.best,mode:state.mode,date:new Date().toLocaleDateString('ja-JP')};
    try {
      const old=JSON.parse(localStorage.getItem('musou-records-v2')||'[]');
      const next=[record,...(Array.isArray(old)?old:[])].sort((a,b)=>b.score-a.score).slice(0,5);
      localStorage.setItem('musou-records-v2',JSON.stringify(next)); queueMicrotask(()=>{setRecords(next); setBest(next[0].score);});
    } catch {queueMicrotask(()=>setBest(b=>Math.max(b,state.score)));}
  },[finished,state.history,state.score,state.correct,state.total,state.best,state.mode]);
  useEffect(()=>{
    const visibility=()=>{if(document.hidden && ['playing','cutin','result','transition'].includes(state.phase)) {pause('pause');audio.suspend();}};
    const keys=(event)=>{
      if(event.repeat) return;
      if(modal) {if(event.key==='Escape'){event.preventDefault();if(state.phase==='paused')resume();else setModal(null);}return;}
      if(event.target.closest('select,input,textarea,[contenteditable="true"]'))return;
      if(/^[1-4]$/.test(event.key)) {event.preventDefault();answer(Number(event.key)-1);}
      if(event.key==='Escape' && active) {event.preventDefault();pause();}
      if((event.key===' '||event.key==='Enter') && result && !event.target.closest('button')) {event.preventDefault();dispatch({type:'next'});}
    };
    document.addEventListener('visibilitychange',visibility);window.addEventListener('keydown',keys);
    return ()=>{document.removeEventListener('visibilitychange',visibility);window.removeEventListener('keydown',keys);};
  });
  useEffect(()=>{
    if(!modal) return;
    const previous=document.activeElement;
    const dialog=document.querySelector('[role="dialog"]');
    const focusables=()=>Array.from(dialog?.querySelectorAll('button,select,a[href]')||[]);
    focusables()[0]?.focus();
    const trap=(e)=>{if(e.key!=='Tab')return;const els=focusables();const first=els[0],last=els.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}};
    document.addEventListener('keydown',trap);
    return ()=>{document.removeEventListener('keydown',trap);previous?.focus();};
  },[modal]);

  return <>
    <audio ref={titleAudio} src={`${base}/audio/musou-title-call.mp3`} preload="auto" onEnded={closeTitle} onError={closeTitle}/>
    {titleStatus==='open'&&<main style={{...comboStyle,'--combo-burst-size':`${12+Math.log2(state.combo+1)*1.4}cqw`}} className={`arcade theme-${phaseColor} power-${intensity} ${isDim?'is-blackout':''} ${phaseRound?'is-rush':''} ${result&&state.lastCorrect?'is-hit':''}`}>
    <section className="machine" aria-label="無双英語 TOEICシューティングクイズ">
      <div className="ambient" aria-hidden="true"><div className="energy-grid"/><div className="energy-beam"/>{[0,1,2,3,4,5].map(i=><span key={i} className="edge-light" style={{'--i':i}}/>)}</div>
      <header className="hud">
        <div className="hud-score"><span className="eyebrow">TOTAL SCORE</span><strong aria-label={`${state.score.toLocaleString()} PT`}><ScoreNumber value={state.score}/><small> PT</small></strong></div>
        <div className="hud-clock"><span className="eyebrow">{state.phase==='paused'?'PAUSED':'TIME LEFT'}</span><strong className={state.remainingMs<15000?'danger':''}>{(state.remainingMs/1000).toFixed(1)}<small> s</small></strong></div>
        <button className="icon-button" onClick={()=>idle||finished?setModal('settings'):pause('settings')} aria-label="設定を開く"><Icon name="gear"/></button>
      </header>

      <section className={`battlefield ${idle?'is-idle':''}`} aria-label="キャラクター演出">
        <div className="stage-streaks" aria-hidden="true"/>
        <Sprite name="wing" className="wing wing-left"/><Sprite name="wing" className="wing wing-right"/>
        <Sprite name="reactor" className="reactor"/>
        <div className="stage-word" aria-hidden="true">{phaseRound===5?'OVERDRIVE':phaseRound?'RUSH':'MUSOU'}</div>
        <div key={`gunner-${state.character}-${state.index}`} className={`gunner-wrap gunner-${state.character} ${result&&state.lastCorrect?'fire':''}`} style={{'--shot-angle':`${[-22,-5,12,28][state.selected]||0}deg`}}>
          <Sprite name={`gunner-${state.character}`} className="gunner"/>
          {result&&state.lastCorrect&&<Sprite name="muzzle" className="muzzle"/>}
        </div>
        <Image className="brand-logo" unoptimized src={`${base}/assets/musou-eigo-logo-v1.${process.env.NEXT_PUBLIC_STATIC_EXPORT==='true'?'webp':'png'}`} width={580} height={180} alt="無双英語" preload/>
        <div className="character-tag"><span className="live-indicator"/>{names[state.character]}<span>VOCAB STRIKER</span></div>
        <div className="phase-tag"><span>{phaseRound?`ROUND ${String(phaseRound).padStart(2,'0')}`:'NORMAL MODE'}</span><strong>{phaseRound?`確変 ×${ROUND_FACTORS[phaseRound]}`:'一撃、覚醒。'}</strong></div>
        {!idle && state.combo>0 && <div key={`combo-${state.combo}`} className="combo-badge" style={comboStyle}><Digits number={state.combo}/><Sprite name="combo"/><span>COMBO / +{state.combo}</span><div className="combo-stars" aria-hidden="true">{Array.from({length:Math.min(10,state.combo)},(_,i)=><i key={i}/>)}</div></div>}
        {!idle&&phaseRound>0&&<div className="round-track" aria-label={`確変5問中${state.roundCount}問、${state.roundCorrect}正解`}><span>継続戦</span>{Array.from({length:5},(_,i)=><i key={i} className={i<state.roundCount?'filled':''}/>)}<b>{state.roundCorrect} HIT</b></div>}
        {result&&state.lastCorrect&&<div key={`gain-${state.total}`} className="score-burst" aria-hidden="true"><Sprite name={phaseRound===5?'max':'perfect'}/><strong>+{state.lastPoints.toLocaleString()}<small> PT</small></strong>{sparks.map((p,i)=><Sprite key={i} name="coin" className="coin" style={{'--x':p.x,'--y':p.y,'--r':p.r,'--delay':p.delay}}/>)}</div>}
        {isDim&&<div className="blackout-caption">{result?'NO SIGNAL':'REBOOT / 次の一撃で再点火'}</div>}
      </section>

      {idle?<>
        <section className="intro-panel">
          <span className="section-kicker"><i/>TOEIC VOCABULARY × SHOOTING</span>
          <h1>その知識で、<br/><em>ブチ抜け。</em></h1>
          <p>4択を撃て。連撃をつなげ。<br/>100秒の先に、極限の確変が待つ。</p>
          <div className="intro-specs"><span><b>5</b>秒 / 問</span><span><b>5</b>段階の確変</span><span>最大<b>40</b>倍</span></div>
        </section>
        <div className="launch-panel">
          <div className="mode-picker" aria-label="出題モード">{[['word','英単語'],['grammar','穴埋め'],['all','MIX']].map(([mode,label])=><button key={mode} aria-pressed={state.mode===mode} className={state.mode===mode?'selected':''} onClick={()=>dispatch({type:'mode',mode})}>{label}</button>)}</div>
          <button ref={launchButton} className="launch-button" onClick={start}><span className="button-shine"/><span>出撃</span><small>START / 100 SEC</small><b>▶</b></button>
          <div className="launch-meta"><span>BEST <b>{best.toLocaleString()}</b></span><button onClick={()=>enterTitle()}>タイトルコール</button><button onClick={()=>setModal('rules')}>遊び方</button><button onClick={()=>setInstall(true)}>ホーム画面に追加</button></div>
        </div>
      </>:finished?<>
        <section className="results-panel">
          <span className="section-kicker">MISSION COMPLETE</span><Sprite name="result" className="result-heading" alt="戦績"/>
          <strong className="result-score">{state.score.toLocaleString()}<small> PT</small></strong>
          <p>{state.score>=best&&state.score>0?'NEW RECORD / 自分の限界を、更新。':'次の一撃が、自己ベストを変える。'}</p>
          <div className="result-stats"><span><b>{state.correct}/{state.total}</b>正解数</span><span><b>{state.total?Math.round(state.correct/state.total*100):0}%</b>正解率</span><span><b>{state.best}</b>最大連撃</span></div>
        </section>
        <div className="launch-panel results-actions"><button className="launch-button" onClick={start}><span>再出撃</span><small>RETRY / 100 SEC</small><b>▶</b></button><div className="result-links"><button onClick={()=>setModal('review')}>解答を復習する ({state.total-state.correct})</button><button onClick={()=>setModal('records')}>自己ベスト</button><button onClick={()=>dispatch({type:'home'})}>モード変更</button></div></div>
      </>:<>
        <section className={`question-panel ${state.special?`special-${state.special}`:''}`} aria-label="問題">
          <div className="question-meta"><span>Q.{String(state.index+1).padStart(3,'0')} <i/> {q?.type==='word'?`WORD / ${getDifficulty(q).label}`:`GRAMMAR / ${getDifficulty(q).label}`}</span><b>{state.special?`${SPECIALS[state.special].label}撃 ×${SPECIALS[state.special].multiplier}`:phaseRound?'RUSH QUESTION':'TARGET LOCK'}</b></div>
          <div className="question-content" key={`question-${state.index}`}><p>{q?.type==='word'?'この単語の意味を撃ち抜け':'空欄に入る言葉を撃ち抜け'}</p><h2 lang="en" className={q?.type==='grammar'?'grammar-word':''}>{q?.word||q?.sentence}</h2></div>
          <div className={`question-timer ${state.questionMs<1500?'urgent':''}`}><span style={{transform:`scaleX(${Math.min(1,state.questionMs/state.questionLimit)})`}}/><b>{(state.questionMs/1000).toFixed(1)}<small> SEC</small></b></div>
          <div className={`question-feedback ${result?'visible':''}`} aria-live="polite">{result?<><b>{state.lastCorrect?'HIT!':state.selected===-1?'TIME OUT':'MISS'}</b><span>{state.lastCorrect?`+${state.lastPoints} PT / ${state.combo}連撃`:`正解：${q?.options[q.answer]}`}</span><button onClick={()=>{setExplainIndex(state.history.length-1);pause('explanation');}}>解説</button></>:<>{state.history.length>0?<button className="previous-explanation" onClick={()=>{setExplainIndex(state.history.length-1);pause('explanation');}}>前問の解説</button>:<span>4択からタップで射撃</span>}<b>獲得 ×{factor}</b></>}</div>
        </section>
        <section className="answer-console" aria-label="4択の回答">
          {q?.options.map((option,i)=>{
            const right=result&&i===q.answer,wrong=result&&i===state.selected&&!state.lastCorrect;
            return <button key={`${state.index}-${i}`} onClick={()=>answer(i)} disabled={!active} className={`choice ${right?'right-answer':''} ${wrong?'wrong-answer':''} ${result&&state.selected===i?'target-shot':''}`} aria-label={`${letters[i]} ${option}`}><span className="choice-letter">{right?'✓':wrong?'×':letters[i]}</span><span className="choice-text" lang={q.type==='grammar'?'en':'ja'}>{option}</span><span className="target-corner"/>{result&&state.lastCorrect&&state.selected===i&&<Sprite name="impact" className="impact"/>}</button>;
          })}
        </section>
      </>}

      <footer className="status-bar">
        <button className="icon-button" onClick={()=>{audio.unlock();setSound(!sound);}} aria-label={sound?'音をオフにする':'音をオンにする'} aria-pressed={sound}><Icon name={sound?'sound':'mute'}/></button>
        <div className="chance-meter">{idle||finished?<><span>ENGLISH ARCADE / VOL.01</span><b>NO LUCK. JUST KNOWLEDGE.</b></>:<><span>{phaseRound?'RUSH CONTINUE / 5 QUESTIONS':`確変CHANCE ${Math.round(entranceChance(state.combo+1)*100)}%`}</span><div className="chance-segments">{Array.from({length:10},(_,i)=><i key={i} className={i<state.combo?'on':''}/>)}</div></>}</div>
        {!idle&&!finished?<button className="icon-button" onClick={()=>result?dispatch({type:'next'}):pause()} aria-label={result?'次の問題':'一時停止'}>{result?<span className="next-label">次へ</span>:<Icon name="pause"/>}</button>:<span className="version">v2.0</span>}
      </footer>

      {result&&state.lastCorrect&&state.selected>=0&&shot&&<div className="shot-tracer" style={shot} aria-hidden="true"><Sprite name="tracer"/></div>}
      {state.phase==='cutin'&&<div className={`cinematic special-cinematic ${state.special}`} aria-label={`${SPECIALS[state.special].label}スペシャル問題`}><div className="cutin-slash"/><Sprite name={`gunner-${state.character}`} className="cutin-character"/><div className="cutin-text"><span>SPECIAL QUESTION</span><Sprite name={state.special} alt={`${SPECIALS[state.special].label}撃`}/><strong>×{SPECIALS[state.special].multiplier}</strong><p>正解で確変突入確定</p><small>TIMER STOPPED</small></div><Sprite name="bolt" className="cutin-bolt"/></div>}
      {state.phase==='transition'&&<div className={`cinematic rush-cinematic rush-tier-${state.round} ${state.event?.type==='end'?'rush-ended':''}`} aria-label={state.event?.type==='enter'?'確変突入':state.event?.type==='continue'?'確変継続':'確変終了'}><Sprite name="reactor" className="transition-reactor"/>{state.round>=2&&<div className="transition-wings" aria-hidden="true"><Sprite name="wing"/><Sprite name="wing"/></div>}{state.round>=3&&<Sprite name="bolt" className="transition-lightning"/>}{state.round>=4&&<div className="transition-halo" aria-hidden="true"/>}<Sprite name={state.event?.type==='enter'?'rush':state.event?.type==='continue'?(state.round===5?'max':'continue'):'end'} className="transition-title"/><strong>{state.event?.type==='end'?'BACK TO NORMAL':`ROUND ${state.round} / SCORE ×${ROUND_FACTORS[state.round]}`}</strong><p>{state.event?.type==='enter'?'3秒で撃ち抜け。ここからが本番。':`${state.event?.correct}/5 HIT · 継続抽選 ${Math.round((state.event?.chance||0)*100)}%`}</p><small>TIMER STOPPED</small></div>}
      {modal&&<div className="modal-backdrop"><section className="modal" role="dialog" aria-modal="true" aria-label={modal==='settings'?'設定':modal==='rules'?'遊び方':modal==='review'?'復習':modal==='explanation'?'解説':modal==='records'?'自己ベスト':'一時停止'}><div className="modal-header"><span>{modal==='settings'?'SYSTEM SETTINGS':modal==='rules'?'HOW TO PLAY':modal==='review'?'AFTER ACTION REVIEW':modal==='records'?'PERSONAL RECORDS':modal==='explanation'?'KNOW YOUR TARGET':'TIME OUT / PAUSED'}</span><button className="icon-button" aria-label="閉じる" onClick={()=>state.phase==='paused'?resume():setModal(null)}><Icon name="close"/></button></div>
        <div className="modal-scroll">
          {modal==='settings'?<><h2>感覚を、チューニング。</h2><label className="setting-row">BGM / 効果音<button role="switch" aria-checked={sound} onClick={()=>{audio.unlock();setSound(!sound);}}>{sound?'ON':'OFF'}</button></label><label className="setting-row">振動<button role="switch" aria-checked={vibration} onClick={()=>setVibration(!vibration)}>{vibration?'ON':'OFF'}</button></label><p className="muted">振動は対応端末のみ。iPhoneのSafariではブラウザの制限により利用できません。</p><button className="text-button" onClick={()=>setModal('rules')}>ゲームルールを見る</button></>:modal==='rules'?<><h2>覚えた数だけ、強くなる。</h2><ol className="rules"><li><b>100秒、4択を撃ち抜く。</b><span>通常5秒、確変中3秒。演出・解説・一時停止中は両方の時計が停止。</span></li><li><b>4連撃から確変を抽選。</b><span>連続正解数×10%。10連撃で必ず突入。基本点は初級1,000 / 中級3,000 / 上級6,000PT。連撃で最大2.8倍、確変はさらに2倍。</span></li><li><b>5問ごとに継続バトル。</b><span>3正解50% / 4正解60% / 全問正解75%。継続で赤→青→銀→金→虹へ。倍率は2→2.4→3→3.4→4倍。</span></li><li><b>銀・金・虹の特殊弾。</b><span>出現率15% / 8% / 3%。正解なら2 / 5 / 10倍＋確変突入確定。通常と同じ難易度。</span></li><li><b>ミスですべて消灯。</b><span>連撃と突入チャンスは0。音・光も即リセット。確変中の5問判定は残り、次の正解で再点火。</span></li></ol><p className="muted">キーボード：1〜4で回答 / Escで一時停止。自主制作のTOEIC形式問題 {getQuestions('all').length}問。公式試験とは無関係です。</p></>:modal==='review'?<><h2>次は、外さない。</h2><div className="review-tabs"><button aria-pressed={!reviewAll} onClick={()=>setReviewAll(false)}>ミス {state.total-state.correct}</button><button aria-pressed={reviewAll} onClick={()=>setReviewAll(true)}>すべて {state.total}</button></div>{state.history.filter(x=>reviewAll||!x.correct).length===0?<p>ミスなし。見事な射撃でした。</p>:state.history.filter(x=>reviewAll||!x.correct).map((item,i)=><article className="review-card" key={i}><strong lang="en">{item.question.word||item.question.sentence}</strong><p><b>{item.question.options[item.question.answer]}</b><span>{item.correct?'HIT':item.selected===-1?'時間切れ':`選択：${item.question.options[item.selected]}`}</span></p><small>{item.question.explanation}</small></article>)}</>:modal==='records'?<><h2>自己ベスト TOP 5</h2>{records.map((r,i)=><div className="record-row" key={i}><b>0{i+1}</b><strong>{r.score.toLocaleString()} PT</strong><span>{r.date} · {r.mode==='word'?'英単語':r.mode==='grammar'?'穴埋め':'MIX'}</span></div>)}<p className="muted">このブラウザ内に保存されます。</p></>:modal==='explanation'?<><h2 lang="en">{explainQuestion?.word||explainQuestion?.sentence}</h2><p className="explain-answer">正解：{explainQuestion?.options[explainQuestion.answer]}</p><p>{explainQuestion?.explanation}</p><p className="muted">時計は止まっています。覚えたら次の一撃へ。</p></>:<><span className="pause-symbol">Ⅱ</span><h2>一息、入れよう。</h2><p>残り {(state.remainingMs/1000).toFixed(1)} 秒。<br/>準備ができたら、続きを。</p></>}
        </div><button className="modal-primary" onClick={()=>state.phase==='paused'?resume():setModal(null)}>{state.phase==='paused'?'戦線に復帰':'了解'}</button>
      </section></div>}
      {install&&<div className="install-toast" role="status"><b>Safariで「共有」→「ホーム画面に追加」</b><span>「Webアプリとして開く」をオンにすると全画面で遊べます。</span><button onClick={()=>setInstall(false)} aria-label="案内を閉じる">×</button></div>}
    </section>
  </main>}
  {titleStatus!=='open'&&<section className={`title-gate ${titleStatus==='calling'?'is-calling':''}`} aria-label="無双英語 タイトル">
    <div className="title-chamber">
      <div className="title-aura" aria-hidden="true"/><div className="title-slash" aria-hidden="true"/>
      <div className="title-ornament title-ornament-left" aria-hidden="true"><Sprite name="wing"/></div><div className="title-ornament title-ornament-right" aria-hidden="true"><Sprite name="wing"/></div>
      <div className="title-seal"><Sprite name="reactor"/></div>
      <span className="title-overline">一問、一撃。</span>
      <Image unoptimized className="title-call-logo" src={`${base}/assets/musou-eigo-logo-v1.${process.env.NEXT_PUBLIC_STATIC_EXPORT==='true'?'webp':'png'}`} width={580} height={180} alt="無双英語" preload/>
      <p className="title-tagline">知識を、解き放て。</p>
      <div className="title-entry-actions">
        {titleStatus==='closed'?<><button ref={titleEntryButton} className="title-enter" onClick={()=>enterTitle()}><span>タップして開演</span><small>{sound?'音声とともに、覚醒。':'サウンド OFF'}</small></button><button className="title-skip" onClick={()=>enterTitle(true)}>音なしで進む</button></>:<><p className="title-speaking" role="status">開演</p><button className="title-skip" onClick={closeTitle}>スキップ</button></>}
      </div>
      <span className="title-edition">MUSOU ENGLISH / TOEIC ARCADE</span>
    </div>
  </section>}
  </>;
}
