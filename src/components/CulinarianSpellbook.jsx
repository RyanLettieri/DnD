import React,{useMemo,useState} from 'react';
import Card from './Card';
import usePersistentState from '../hooks/usePersistentState';
import {CULINARIAN_RECIPES} from '../data/culinarianData';
import {SPELL_DETAILS} from '../data/spells';
import SpellCard from './SpellCard';
import ClassEmblem from './ClassEmblem';

const EMPTY={0:[],1:[],2:[],3:[],4:[],5:[],6:[],7:[],8:[],9:[]};
const recipeOptions=(level,grimoire)=>Object.entries(CULINARIAN_RECIPES)
 .filter(([lvl])=>Number(lvl)>0&&Number(lvl)<=Math.min(9,Math.ceil(Number(level)/2)))
 .flatMap(([lvl,names])=>names.filter(name=>!(grimoire[lvl]||[]).includes(name)).map(name=>({value:lvl+'|'+name,label:'Level '+lvl+' · '+name})));

export default function CulinarianSpellbook({characterId,level=1,intelligence=10}){
 const key='character_'+characterId;
 const [grimoire,setGrimoire]=usePersistentState(key+'_culinarianGrimoire',{...EMPTY,0:['Guidance','Resistance','Spare the Dying'],1:['Bless','Cure Wounds','Goodberry','Healing Word','Sanctuary','Purify Food and Drink']});
 const [customDetails,setCustomDetails]=usePersistentState(key+'_culinarianRecipeDetails',{});
 const [prepared,setPrepared]=usePersistentState(key+'_culinarianPrepared',{});
 const [search,setSearch]=useState('');
 const [tab,setTab]=useState('browse');
 const [filterLevel,setFilterLevel]=useState('all');
 const [newRecipe,setNewRecipe]=useState({name:'',level:1,description:''});
 const [catchChoices,setCatchChoices]=useState([]);
 const [cantripChoice,setCantripChoice]=useState('');
 const [collapsedLevels,setCollapsedLevels]=useState({});
 const intMod=Math.floor((Number(intelligence)-10)/2);
 const preparedLimit=Math.max(1,Number(level)+intMod);
 const cantripsKnown=Number(level)>=10?5:Number(level)>=4?4:3;
 const maxSpellLevel=Math.min(9,Math.ceil(Number(level)/2));
 const known=useMemo(()=>Object.entries(grimoire).flatMap(([lvl,names])=>(names||[]).map(name=>({name,level:Number(lvl)}))),[grimoire]);
 const preparedCount=Object.entries(prepared).filter(([lvl])=>Number(lvl)>0).reduce((n,[,names])=>n+(names||[]).length,0);
 const cantripCount=(grimoire[0]||[]).length;
 const expectedRecipes=6+2*Math.max(0,Number(level)-1);
 const leveledKnown=known.filter(x=>x.level>0).length;
 const missingRecipes=Math.max(0,expectedRecipes-leveledKnown);
 const missingCantrips=Math.max(0,cantripsKnown-cantripCount);
 const choices=useMemo(()=>recipeOptions(level,grimoire),[level,grimoire]);
 const availableCantrips=(CULINARIAN_RECIPES[0]||[]).filter(n=>!(grimoire[0]||[]).includes(n));
 const add=(lvl,name,description='')=>{
  const n=String(name||'').trim(),l=Number(lvl);
  if(!n||l<0||l>maxSpellLevel||known.some(x=>x.name.toLowerCase()===n.toLowerCase()))return false;
  if(l===0&&cantripCount>=cantripsKnown)return false;
  setGrimoire(p=>({...p,[l]:[...(p[l]||[]),n]}));
  if(description.trim())setCustomDetails(p=>({...p,[n]:{...(p[n]||{}),description:description.trim()}}));
  return true;
 };
 const togglePrepared=(lvl,name)=>{
  const list=prepared[lvl]||[],exists=list.includes(name);
  if(!exists&&preparedCount>=preparedLimit)return;
  setPrepared(p=>({...p,[lvl]:exists?list.filter(x=>x!==name):[...(p[lvl]||[]),name]}));
 };
 const remove=(lvl,name)=>{
  setGrimoire(p=>({...p,[lvl]:(p[lvl]||[]).filter(x=>x!==name)}));
  setPrepared(p=>({...p,[lvl]:(p[lvl]||[]).filter(x=>x!==name)}));
 };
 const catchUp=()=>{
  if(catchChoices.length!==missingRecipes||new Set(catchChoices).size!==catchChoices.length)return;
  const additions=catchChoices.map(value=>{const [lvl,...parts]=value.split('|');return {lvl,name:parts.join('|')}});
  setGrimoire(p=>{const next={...p};additions.forEach(({lvl,name})=>{next[lvl]=[...(next[lvl]||[]),name]});return next;});
  setCatchChoices([]);setTab('grimoire');
 };
 const addCustom=()=>{
  if(add(newRecipe.level,newRecipe.name,newRecipe.description))setNewRecipe({name:'',level:1,description:''});
 };
 const allCatalogue=Object.entries(CULINARIAN_RECIPES)
  .filter(([lvl])=>Number(lvl)<=maxSpellLevel&&(filterLevel==='all'||Number(filterLevel)===Number(lvl)))
  .flatMap(([lvl,names])=>names.map(name=>({name,level:Number(lvl),known:(grimoire[lvl]||[]).some(x=>x.toLowerCase()===name.toLowerCase())})))
  .filter(x=>x.name.toLowerCase().includes(search.toLowerCase()));
 const preparedItems=known.filter(x=>x.level===0||(prepared[x.level]||[]).includes(x.name)).filter(x=>x.name.toLowerCase().includes(search.toLowerCase()));
 return <div className="culinarian-book space-y-4">
  <Card><Card.Header><div className="culinarian-grimoire-heading"><span className="culinarian-grimoire-title"><span className="culinarian-grimoire-mark"><ClassEmblem characterClass="Culinarian" /></span><span>Culinary Grimoire</span></span><span className="text-xs opacity-70">Level {level} · INT {intMod>=0?'+':''}{intMod}</span></div></Card.Header><Card.Content>
   <p className="text-sm opacity-80 mb-4">Browse the handbook's proposed recipes, add approved choices to your grimoire, and prepare leveled recipes for the day. Cantrips are always available once known.</p>
   <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-4">
    {[['Prepared',preparedCount+'/'+preparedLimit],['Cantrips',cantripCount+'/'+cantripsKnown],['Grimoire',leveledKnown+'/'+expectedRecipes],['Highest recipe level',maxSpellLevel]].map(([label,value])=><div className="culinarian-stat" key={label}><span>{label}</span><strong>{value}</strong></div>)}
   </div>
   {(missingCantrips>0||missingRecipes>0)&&<div className="culinarian-alert mb-4">
    <div className="font-semibold">Complete your level-up recipe choices</div>
    <p className="text-xs opacity-80 mt-1">If this character was created above level 1, choose the missing starting/level-up recipes here. These are choices, not automatic additions.</p>
    {missingCantrips>0&&<div className="flex flex-wrap gap-2 mt-3"><select className="sheet-input flex-1" value={cantripChoice} onChange={e=>setCantripChoice(e.target.value)}><option value="">Choose a cantrip ({missingCantrips} missing)</option>{availableCantrips.map(n=><option key={n}>{n}</option>)}</select><button className="action-button" disabled={!cantripChoice} onClick={()=>{if(add(0,cantripChoice))setCantripChoice('')}}>Add cantrip</button></div>}
    {missingRecipes>0&&<div className="mt-3 space-y-2"><div className="text-sm font-medium">{missingRecipes} leveled recipe{missingRecipes===1?'':'s'} missing</div>{Array.from({length:Math.min(missingRecipes,20)},(_,i)=><select key={i} className="sheet-input w-full" value={catchChoices[i]||''} onChange={e=>setCatchChoices(p=>{const n=[...p];n[i]=e.target.value;return n;})}><option value="">Choose recipe {i+1}</option>{choices.filter(x=>!catchChoices.includes(x.value)||x.value===catchChoices[i]).map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select>)}<button className="action-button" disabled={catchChoices.length!==missingRecipes||catchChoices.some(x=>!x)||new Set(catchChoices).size!==catchChoices.length} onClick={catchUp}>Add selected recipes to grimoire</button></div>}
   </div>}
   <div className="flex flex-wrap gap-2 mb-3" role="tablist">{[['browse','Recipe catalogue'],['grimoire','My grimoire'],['prepared','Prepared today']].map(([v,label])=><button key={v} className={tab===v?'action-button':'action-button secondary'} onClick={()=>setTab(v)} role="tab" aria-selected={tab===v}>{label}</button>)}</div>
   <div className="flex flex-col sm:flex-row gap-2 mb-4"><input className="sheet-input flex-1" placeholder="Search recipes…" value={search} onChange={e=>setSearch(e.target.value)}/><button className="action-button secondary" onClick={()=>setPrepared({})}>Clear preparation</button><select className="sheet-input sm:w-44" value={filterLevel} onChange={e=>setFilterLevel(e.target.value)}><option value="all">All levels</option>{Array.from({length:maxSpellLevel+1},(_,i)=><option key={i} value={i}>{i===0?'Cantrips':'Level '+i}</option>)}</select></div>
   {tab==='browse'&&<div className="grid lg:grid-cols-2 gap-3">{allCatalogue.map(x=><div className="culinarian-recipe-card" key={x.level+'-'+x.name}><div className="flex items-start justify-between gap-2"><div><strong>{x.name}</strong><span className="sheet-row-pill ml-2">{x.level===0?'Cantrip':'Level '+x.level}</span></div><button className="action-button secondary text-xs" disabled={x.known||(x.level===0&&cantripCount>=cantripsKnown)} onClick={()=>add(x.level,x.name)}>{x.known?'In grimoire':'Add'}</button></div><p className="text-sm mt-2">{customDetails[x.name]?.description||SPELL_DETAILS[x.name]?.description||'The handbook lists this recipe, but its complete rules text has not yet been entered.'}</p><div className="text-xs opacity-65 mt-2">{SPELL_DETAILS[x.name]?.castingTime||'Casting time varies'} · {SPELL_DETAILS[x.name]?.range||'Range not listed'} · {SPELL_DETAILS[x.name]?.duration||'Duration not listed'}</div></div>)}{allCatalogue.length===0&&<p className="text-sm opacity-70">No recipes match this search.</p>}</div>}
   {tab==='grimoire'&&<div className="space-y-3">{Array.from({length:maxSpellLevel+1},(_,lvl)=>{const isCollapsed=!!collapsedLevels[lvl];const sectionRecipes=(grimoire[lvl]||[]).filter(n=>n.toLowerCase().includes(search.toLowerCase()));return <section className="culinarian-level-group" key={lvl}><button type="button" className="w-full flex justify-between items-center gap-2 mb-2 text-left" onClick={()=>setCollapsedLevels(p=>({...p,[lvl]:!p[lvl]}))} aria-expanded={!isCollapsed}><span className="flex items-center gap-2"><span aria-hidden="true">{isCollapsed?'▸':'▾'}</span><h3>{lvl===0?'Known Cantrips':'Level '+lvl+' Recipes'}</h3></span><span className="text-xs opacity-65">{(grimoire[lvl]||[]).length} known</span></button>{!isCollapsed&&<>{sectionRecipes.map(name=><div className="culinarian-known-row" key={name}><div className="min-w-0 flex-1"><SpellCard spell={name} details={customDetails[name]||SPELL_DETAILS[name]} level={lvl} characterLevel={level}/>{lvl>0&&<label className="text-xs flex items-center gap-2 mt-2"><input type="checkbox" checked={(prepared[lvl]||[]).includes(name)} onChange={()=>togglePrepared(lvl,name)}/> Prepared</label>}</div><button className="text-xs underline shrink-0" onClick={()=>remove(lvl,name)}>Remove</button></div>)}{sectionRecipes.length===0&&<p className="text-xs opacity-60">No recipes at this level yet.</p>}</>}</section>})}</div>}
   {tab==='prepared'&&<div className="grid lg:grid-cols-2 gap-3">{preparedItems.map(x=><div className="culinarian-recipe-card" key={x.level+'-'+x.name}><SpellCard spell={x.name} details={customDetails[x.name]||SPELL_DETAILS[x.name]} level={x.level} characterLevel={level}/><span className="text-xs opacity-70">{x.level===0?'Known cantrip · always available':'Prepared · Level '+x.level}</span></div>)}{preparedItems.length===0&&<p className="text-sm opacity-70">No recipes match this view.</p>}</div>}
   <details className="culinarian-custom mt-5"><summary>Add a custom / DM-approved recipe</summary><div className="grid md:grid-cols-2 gap-2 mt-3"><input className="sheet-input" placeholder="Recipe name" value={newRecipe.name} onChange={e=>setNewRecipe(p=>({...p,name:e.target.value}))}/><select className="sheet-input" value={newRecipe.level} onChange={e=>setNewRecipe(p=>({...p,level:Number(e.target.value)}))}>{Array.from({length:maxSpellLevel+1},(_,i)=><option key={i} value={i}>{i===0?'Cantrip':'Level '+i}</option>)}</select><textarea className="sheet-input md:col-span-2" rows="3" placeholder="DM-approved rules text or summary" value={newRecipe.description} onChange={e=>setNewRecipe(p=>({...p,description:e.target.value}))}/><button className="action-button md:col-span-2" disabled={!newRecipe.name.trim()} onClick={addCustom}>Add to grimoire</button></div></details>
   <p className="text-xs opacity-65 mt-3">Preparation limit: {preparedLimit} leveled recipes. Cantrips do not count against this limit. A Long Rest is when you normally replace prepared recipes.</p>
  </Card.Content></Card>
  {Number(level)>=7&&<Card><Card.Header>Efficient Preparation · Level 7</Card.Header><Card.Content><p className="text-sm">After a Short Rest, replace one prepared recipe with another recipe in your grimoire. The app records the once-per-rest swap; select the replacement in My Grimoire.</p><ShortRestSwap characterId={characterId}/></Card.Content></Card>}
 </div>;
}
function ShortRestSwap({characterId}){
 const key='character_'+characterId;
 const [used,setUsed]=usePersistentState(key+'_culinarianShortSwap',false);
 const [grimoire]=usePersistentState(key+'_culinarianGrimoire',{});
 const [prepared,setPrepared]=usePersistentState(key+'_culinarianPrepared',{});
 const [from,setFrom]=useState('');
 const [to,setTo]=useState('');
 const preparedNames=Object.entries(prepared).flatMap(([lvl,names])=>(names||[]).map(name=>({value:lvl+'|'+name,label:'Level '+lvl+' · '+name})));
 const unpreparedNames=Object.entries(grimoire).filter(([lvl])=>Number(lvl)>0).flatMap(([lvl,names])=>(names||[]).filter(name=>!(prepared[lvl]||[]).includes(name)).map(name=>({value:lvl+'|'+name,label:'Level '+lvl+' · '+name})));
 const swap=()=>{if(used||!from||!to||from===to)return;const [fromLevel,fromName]=from.split('|'),[toLevel,toName]=to.split('|');setPrepared(p=>({...p,[fromLevel]:(p[fromLevel]||[]).filter(n=>n!==fromName),[toLevel]:[...(p[toLevel]||[]),toName]}));setUsed(true);setFrom('');setTo('');};
 return <div className="grid md:grid-cols-2 gap-2 mt-3"><label className="text-xs">Replace prepared recipe<select className="sheet-input w-full mt-1" value={from} onChange={e=>setFrom(e.target.value)}><option value="">Choose prepared recipe</option>{preparedNames.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label><label className="text-xs">With recipe from grimoire<select className="sheet-input w-full mt-1" value={to} onChange={e=>setTo(e.target.value)}><option value="">Choose unprepared recipe</option>{unpreparedNames.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label><button className="action-button" disabled={used||!from||!to||from===to} onClick={swap}>Apply short-rest swap</button><button className="action-button secondary" onClick={()=>{setUsed(false);setFrom('');setTo('');}}>Reset after a new Short Rest</button><p className="text-xs opacity-65 md:col-span-2">{used?'Swap used since last reset.':'One swap available.'}</p></div>;
}
