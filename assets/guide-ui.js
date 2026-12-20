/* Study design guide. People and coverage pathways shown are illustrations. */
(function(){
'use strict';
const steps=[...document.querySelectorAll('#story .sc-step')];
const mount=document.getElementById('sc-visual-stage');
if(!steps.length || !mount)return;
const title=document.getElementById('sc-visual-title');
const count=document.getElementById('sc-counter');
const note=document.getElementById('sc-visual-note');
const prev=document.getElementById('sc-prev');
const next=document.getElementById('sc-next');
const scenes=[
 {name:'Start with the ADRD risk window',note:'The shading highlights later adulthood qualitatively, not an age threshold or a measured risk curve.'},
 {name:'Which sources observe that window?',note:'The colors represent possible coverage types; individual enrollment timelines vary.'},
 {name:'Pathway A: disability entitlement',note:'An illustrative Medicaid-to-Medicare trajectory, not a typical enrollment age.'},
 {name:'Pathway B: commercial coverage',note:'Commercial observation can end before the years with the highest ADRD event rates.'},
 {name:'Pathway C: Medicaid-supported care',note:'Medicaid eligibility and encounter data vary across states, years and programs.'},
 {name:'Five illustrative coverage pathways',note:'All pathways are teaching examples. The full interactive tool follows immediately below.'}
];
// All six scenes use this one, persistent SVG. Only layer opacity changes.
// The x-axis, background, row positions, and sticky-card size never move.
const x=a=>148+a*7.025;
const esc=s=>String(s).replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
const segment=(a,b,y,color,label)=>{
 const start=x(a),w=x(b)-start;
 return `<rect x="${start}" y="${y}" width="${w}" height="27" rx="4" fill="${color}"/>${label&&w>88?`<text x="${start+10}" y="${y+18}" font-size="11.5" font-weight="650" fill="white">${esc(label)}</text>`:''}`;
};
const pathRows=[
 {name:'Disability',y:119,parts:[[0,21,'var(--c-med)','Medicaid'],[21,80,'var(--c-dual)','Dual eligible / FFS']]},
 {name:'Commercial',y:164,parts:[[0,18,'var(--c-med)','Childhood'],[18,47,'var(--c-com)','Commercial'],[47,60,'var(--c-gap)',''],[60,80,'var(--navy)','FFS']]},
 {name:'Medicaid care',y:209,parts:[[0,32,'var(--c-med)','Medicaid'],[32,49,'var(--c-gap)',''],[49,80,'var(--c-med)','Possible reentry']]},
 {name:'Late ASD dx',y:254,parts:[[0,64,'var(--c-com)','Commercially insured'],[64,80,'var(--navy)','FFS']]},
 {name:'Registry',y:299,parts:[[0,80,'var(--c-nor)','Registry ascertainment (not US claims)']]}
];
const grid=[0,20,40,60,80].map(a=>`<line x1="${x(a)}" x2="${x(a)}" y1="90" y2="338" stroke="var(--border)" stroke-dasharray="3 5"/><text x="${x(a)}" y="375" text-anchor="middle" font-size="11" fill="var(--fg3)">${a}</text>`).join('');
const swatches=[['var(--c-med)','Medicaid'],['var(--c-com)','Commercial'],['var(--navy)','Medicare FFS'],['var(--c-dual)','Dual FFS/Medicaid']].map(([color,label],i)=>{let pos=[145,265,397,527][i]; return `<rect x="${pos}" y="56" width="10" height="10" rx="2" fill="${color}"/><text x="${pos+15}" y="65" font-size="10.5" fill="var(--fg2)">${label}</text>`;}).join('');
const overview=`<g class="sc-source-overview" style="opacity:0" aria-hidden="true">
  <text x="135" y="156" text-anchor="end" font-size="12" font-weight="650" fill="var(--fg)">Medicare FFS</text>
  ${segment(21,67,138,'var(--navy)','Possible FFS months')}
  <text x="135" y="219" text-anchor="end" font-size="12" font-weight="650" fill="var(--fg)">Commercial</text>
  ${segment(5,43,201,'var(--c-com)','Possible commercial months')}
  <text x="135" y="282" text-anchor="end" font-size="12" font-weight="650" fill="var(--fg)">Medicaid</text>
  ${segment(4,33,264,'var(--c-med)','Eligible months')}${segment(46,68,264,'var(--c-med)','Reentry')}
  </g>`;
const row=(r,i)=>`<g class="sc-lane-layer" data-lane-index="${i}" style="opacity:0" aria-hidden="true"><text x="135" y="${r.y+18}" text-anchor="end" font-size="12" font-weight="650" fill="var(--fg)">${esc(r.name)}</text>${r.parts.map(p=>segment(...p.slice(0,2),r.y,p[2],p[3])).join('')}</g>`;
const svg=`<svg id="sc-lane-master" viewBox="0 0 744 390" role="img" aria-label="A fixed-age-axis illustration of five possible insurance coverage pathways, revealed as the story advances" xmlns="http://www.w3.org/2000/svg">
  <text x="148" y="32" font-size="11" font-weight="750" fill="var(--fg3)">AGE (YEARS)</text>
  <text x="602" y="32" text-anchor="middle" font-size="11" font-weight="750" fill="var(--fg3)">Later-adulthood risk window</text>
  <rect x="148" y="87" width="562" height="252" rx="9" fill="var(--surface2)"/>
  <rect x="${x(50)}" y="87" width="${x(80)-x(50)}" height="252" rx="4" fill="#BA747B" opacity=".16"/>
  <g aria-hidden="true">${grid}</g>
  <g class="sc-risk-curve" style="opacity:1" aria-hidden="true"><path d="M169 309 C285 304 393 292 480 271 C585 239 660 183 695 131" fill="none" stroke="#CA6065" stroke-width="5.5" stroke-linecap="round"/><circle cx="695" cy="131" r="6.5" fill="#CA6065"/><text x="403" y="187" font-size="18" font-weight="750" text-anchor="middle" fill="var(--fg)">Increasing age-related risk</text><text x="403" y="209" font-size="11" text-anchor="middle" fill="var(--fg2)">Qualitative illustration only</text></g>
  <g class="sc-source-legend" style="opacity:0" aria-hidden="true">${swatches}</g>
  <g class="sc-lane-guides" style="opacity:0" aria-hidden="true">${pathRows.map(r=>`<rect x="148" y="${r.y}" width="562" height="27" rx="4" fill="none" stroke="var(--border)" stroke-dasharray="3 4"/>`).join('')}</g>
  ${overview}
  ${pathRows.map(row).join('')}
  <text x="429" y="387" text-anchor="middle" font-size="10.5" fill="var(--fg3)">Examples, not observed enrollment trajectories or linked patient records</text>
</svg>`;
mount.innerHTML=svg;
const risk=mount.querySelector('.sc-risk-curve');
const legend=mount.querySelector('.sc-source-legend');
const overviewGroup=mount.querySelector('.sc-source-overview');
const guides=mount.querySelector('.sc-lane-guides');
const lanes=[...mount.querySelectorAll('.sc-lane-layer')];
// One compact static graphic per mobile narrative card. Hidden on desktop.
steps.forEach((step,index)=>{
 const mini=document.createElement('div');
 mini.className='sc-mobile-snapshot';
 mini.setAttribute('aria-label',`Coverage illustration after step ${index+1}`);
 mini.innerHTML=svg.replace('id="sc-lane-master"','');
 step.insertBefore(mini,step.querySelector('.sc-step-question'));
 const group=mini.querySelector('svg');
 const set=(s,on)=>{s.style.opacity=on?'1':'0';};
 set(group.querySelector('.sc-risk-curve'),index===0);
 set(group.querySelector('.sc-source-legend'),index>=1);
 set(group.querySelector('.sc-source-overview'),index===1);
 set(group.querySelector('.sc-lane-guides'),index>=1);
 group.querySelectorAll('.sc-lane-layer').forEach((node,j)=>set(node,j<([0,0,1,2,3,5][index])));
});
let active=-1;
const revealed=[0,0,1,2,3,5];
function setActive(i){
 i=Math.max(0,Math.min(steps.length-1,i));
 if(i===active)return;
 active=i;
 steps.forEach((s,j)=>{s.classList.toggle('is-active',j===i);s.setAttribute('aria-current',j===i?'step':'false')});
 title.textContent=scenes[i].name;
 count.textContent=String(i+1).padStart(2,'0')+' / 06';
 note.textContent=scenes[i].note;
 risk.style.opacity=i===0?'1':'0';
 risk.style.display=i===0?'':'none';
 legend.style.opacity=i>=1?'1':'0';
 overviewGroup.style.opacity=i===1?'1':'0';
 overviewGroup.style.display=i===1?'':'none';
 guides.style.opacity=i>=1?'1':'0';
 lanes.forEach((lane,j)=>{const on=j<revealed[i];lane.style.opacity=on?'1':'0';lane.setAttribute('aria-hidden',on?'false':'true');});
 prev.disabled=i===0;
 next.disabled=i===steps.length-1;
}
// Advance only once the *top* of the next text card passes a fixed
// reading line 36% down the viewport. Intersection ratios caused flicker.
const activationLine=()=>Math.max(150,Math.min(window.innerHeight*.36,420));
function scrollIndex(){
 const y=activationLine();
 let index=0;
 for(let i=1;i<steps.length;i++){
   if(steps[i].getBoundingClientRect().top<=y)index=i;
   else break;
 }
 return index;
}
let queued=false;
function syncScroll(){
 if(queued)return;
 queued=true;
 requestAnimationFrame(()=>{queued=false;setActive(scrollIndex())});
}
function jump(i){
 if(i<0||i>=steps.length)return;
 // Instant positioning keeps the button and the scroll listener in sync.
 const top=window.scrollY+steps[i].getBoundingClientRect().top-activationLine()+2;
 window.scrollTo({top:Math.max(0,top),behavior:'instant'});
 setActive(i);
}
prev.addEventListener('click',()=>jump(active-1));
next.addEventListener('click',()=>jump(active+1));
window.addEventListener('scroll',syncScroll,{passive:true});
window.addEventListener('resize',syncScroll,{passive:true});
setActive(0);syncScroll();
})();
