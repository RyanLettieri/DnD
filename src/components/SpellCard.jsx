import React,{useState} from 'react';

const SpellCard=({spell,details,level=0,characterLevel=1})=>{
 const [expanded,setExpanded]=useState(false);
 const getScaledDamage=(damage,charLevel,spellLevel)=>{
  if(!damage||spellLevel!==0)return damage;
  const extra=Math.floor((Number(charLevel)-1)/4);
  if(extra<=0)return damage;
  const match=damage.match(/(\\d+)d(\\d+)\\s*(.*)/);
  if(!match)return damage;
  return (Number(match[1])+extra)+'d'+match[2]+' '+match[3];
 };
 const damage=getScaledDamage(details?.damage,characterLevel,level);
 return <div className="sheet-row-card spell-sheet-card">
  <button type="button" className="w-full text-left" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded}>
   <div className="flex justify-between items-start gap-2 mb-1"><h3 className="sheet-row-title">{spell}</h3><span className="sheet-row-pill">{level===0?'Cantrip':'Level '+level}</span></div>
   <div className="text-xs opacity-70">{expanded?'Hide details':'View details'} · {details?'Rules summary available':'DM rules text not yet entered'}</div>
  </button>
  {expanded&&<div className="mt-3 space-y-2 sheet-row-body">
   {details?<><p><span className="sheet-row-label">Casting Time:</span> {details.castingTime||'Not listed'}</p><p><span className="sheet-row-label">Range:</span> {details.range||'Not listed'}</p><p><span className="sheet-row-label">Components:</span> {details.components||'Not listed'}</p><p><span className="sheet-row-label">Duration:</span> {details.duration||'Not listed'}</p>{damage&&<p><span className="sheet-row-label">Damage:</span> {damage}</p>}<p className="mt-2">{details.description}</p></>:<p className="text-sm">This recipe is included in the handbook's proposed list, but its full rules text has not been entered in the app. Confirm the spell with your DM and add the approved text to your custom recipe notes.</p>}
  </div>}
 </div>;
};
export default SpellCard;
