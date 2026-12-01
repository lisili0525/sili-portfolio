import { useEffect, useRef, useState } from 'react';
import { calendarPages } from '../data/calendar.js';
import './calendar.css';
const illustrations=[
  'assets/calendar/new-jersey-wide-v1.png',
  'assets/calendar/penn-state-wide-v1.png',
  'assets/calendar/madison-wide-v1.png',
  'assets/calendar/wan-lab-wide-v1.png',
  'assets/calendar/graduation-wide-v1.png',
  'assets/calendar/artify-wide-v1.png',
];
const STRIPS=18;
const bendWeights=Array.from({length:STRIPS},(_,i)=>Math.pow(i/(STRIPS-1),1.4));
const bendTotal=bendWeights.reduce((a,b)=>a+b,0);
const bendBefore=bendWeights.map((_,i)=>bendWeights.slice(0,i+1).reduce((a,b)=>a+b,0));

function Face({index, decorative=false}) {
  const page=calendarPages[index];
  return <article className="calendar-face" aria-hidden={decorative || undefined}>
    <img className="calendar-art" src={illustrations[page.art]} alt={decorative ? '' : page.alt} draggable="false" />
    <div className="calendar-copy"><span className="calendar-date">{page.date}</span><h3>{page.title}</h3><p>{page.text}</p></div>
  </article>;
}

// A distributed curl lets the free edge lead while the bound edge follows.
function Leaf({index,progress,height}) {
  const curl=Math.sin(progress*Math.PI)*75;
  let y=0,z=0;
  return Array.from({length:STRIPS},(_,segment)=>{
    const orientation=progress*180-curl*.75+curl*bendBefore[segment]/bendTotal;
    const radians=orientation*Math.PI/180;
    const transform=`perspective(1800px) translate3d(0,${y}px,${z}px) rotateX(${orientation}deg)`;
    y+=Math.cos(radians)*height/STRIPS;
    z+=Math.sin(radians)*height/STRIPS;
    return <div key={segment} className="calendar-leaf-segment" style={{transform,'--paper-shade':Math.abs(Math.sin(radians))*.19}}>
      <div className="calendar-leaf-crop" style={{visibility:orientation<=90?'visible':'hidden'}}><div className="calendar-leaf-picture" style={{top:`-${segment*100}%`}}><Face index={index} decorative /></div><div className="calendar-paper-light" /></div>
      <div className="calendar-leaf-back" style={{visibility:orientation>90?'visible':'hidden'}} />
    </div>;
  });
}

export function Calendar({page,onPage}) {
  const [turn,setTurn]=useState(null);
  const turnRef=useRef(null), drag=useRef(null), frame=useRef(null), root=useRef(null);
  const media=useRef(null), current=useRef(page);
  current.current=page;
  const update=value=>{turnRef.current=value;setTurn(value);};
  function clear() { cancelAnimationFrame(frame.current); }
  function finish(target) { clear();update(null);onPage(target); }
  function settle(value,goal,target) {
    clear();
    const start=performance.now(), distance=goal-value.progress;
    const duration=850*Math.max(.4,Math.abs(distance));
    const tick=now=>{
      const elapsed=Math.min(1,Math.max(0,(now-start)/duration));
      const eased=elapsed*elapsed*(3-2*elapsed);
      update({...value,progress:value.progress+distance*eased,settling:true});
      if(elapsed<1)frame.current=requestAnimationFrame(tick);
      else finish(target);
    };
    frame.current=requestAnimationFrame(tick);
  }
  function navigate(direction) {
    // A new request settles the old destination first; it never queues stale turns.
    const from=turnRef.current?.target ?? current.current;
    const target=Math.max(0,Math.min(calendarPages.length-1,from+direction));
    clear();drag.current=null;
    if(target===from){finish(from);return;}
    onPage(from);
    if(media.current?.matches){finish(target);return;}
    const value={from,target,direction,progress:0};update(value);
    settle(value,1,target);
  }
  useEffect(()=>{
    media.current=matchMedia('(prefers-reduced-motion: reduce)');
    const change=()=>{if(media.current.matches&&turnRef.current)finish(turnRef.current.target);};
    media.current.addEventListener('change',change);
    return ()=>{clear();media.current.removeEventListener('change',change);};
  },[]);
  function down(event) {
    if(event.button!==0||turnRef.current)return;
    event.preventDefault();
    drag.current={id:event.pointerId,y:event.clientY,progress:0,direction:0};
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }
  function move(event) {
    const value=drag.current;if(!value||value.id!==event.pointerId)return;
    event.preventDefault();
    const distance=value.y-event.clientY;
    if(!value.direction){
      if(Math.abs(distance)<10)return;
      value.direction=distance>0?1:-1;
      if(current.current+value.direction<0||current.current+value.direction>=calendarPages.length){drag.current=null;return;}
    }
    value.progress=Math.max(0,Math.min(1,distance*value.direction/(root.current.clientHeight*.65)));
    if(!media.current?.matches)update({from:current.current,target:current.current+value.direction,direction:value.direction,progress:value.progress});
  }
  function end(event,cancel=false) {
    const value=drag.current;if(!value||value.id!==event.pointerId)return;
    drag.current=null;if(!value.direction)return;
    const target=!cancel&&value.progress>.25 ? current.current+value.direction : current.current;
    if(media.current?.matches){finish(target);return;}
    const active=turnRef.current;if(!active)return;
    settle(active,target===active.target?1:0,target);
  }
  const visible=turn?.target ?? page;
  const progress=turn ? (turn.direction===1?turn.progress:1-turn.progress) : 0;
  const leafIndex=turn ? (turn.direction===1?turn.from:turn.target) : page;
  return <section ref={root} className="life-calendar" aria-label="Life calendar" tabIndex={-1} onKeyDown={event=>{
    if(event.altKey||event.ctrlKey||event.metaKey)return;
    if(['ArrowRight','ArrowUp','ArrowLeft','ArrowDown'].includes(event.key)) {event.preventDefault();navigate(['ArrowRight','ArrowUp'].includes(event.key)?1:-1);}
  }}>
    <div className="calendar-hanger" aria-hidden="true" />
    <div className="calendar-rings" aria-hidden="true">{Array.from({length:18},(_,i)=><i key={i}/>)}</div>
    <div className="calendar-stack">
      <div className="calendar-page-content"><Face index={turn?.direction===-1?turn.from:visible} /></div>
      {turn && <div className="calendar-turn" aria-hidden="true" data-settling={Boolean(turn.settling)} style={{'--turn-shadow':Math.sin(turn.progress*Math.PI)}}><Leaf index={leafIndex} progress={progress} height={root.current.clientHeight-4}/></div>}
    </div>
    <nav className="calendar-navigation" aria-label="Calendar pages">
      <button type="button" onClick={()=>navigate(-1)} disabled={(turn?.target??page)===0}>Previous</button>
      <span role="status" aria-live="polite" aria-atomic="true"><span className="sr-only">Page </span>{page+1} / {calendarPages.length}<span className="sr-only">: {calendarPages[page].title}</span></span>
      <button type="button" onClick={()=>navigate(1)} disabled={(turn?.target??page)===calendarPages.length-1}>Next</button>
    </nav>
    <div className="calendar-drag" onPointerDown={down} onPointerMove={move} onPointerUp={event=>end(event)} onPointerCancel={event=>end(event,true)} onLostPointerCapture={event=>end(event,true)} aria-hidden="true"><span /></div>
    <span className="calendar-gesture-hint">Drag the lower edge up to turn · Use arrow keys</span>
  </section>;
}
