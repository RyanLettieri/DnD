import React,{useMemo,useState} from 'react';
import Card from './Card';
import usePersistentState from '../hooks/usePersistentState';
import {CULINARIAN_RECIPES} from '../data/culinarianData';
import {SPELL_DETAILS} from '../data/spells';
import SpellCard from './SpellCard';

const levelChoices=(level,grimoire)=>Object.entries(CULINARIAN_RECIPES)
  .filter(([lvl])=>Number(lvl)>0&&Number(lvl)<=Math.min(9,Math.ceil(level/2)))
  .flatMap(([lvl,names])=>names.filter(name=>!(grimoire[lvl]||[]).includes(name)).map(name=>({value:lvl+'|'+name,label:(Number(lvl)===0?'Cantrip':'Level '+lvl)+' · '+name,level:Number(lvl),name})));

export default function CulinarianSpellbook({characterId,level=1,intelligence=10}){
 const key='character_'+characterId;
 const [grimoire,setGrimoire]=usePersistentState(key+'_culinarianGrimoire',{0:['Guidance','Resistance','Spare the Dying'],1:['Bless','Cure Wounds','Goodberry','Healing Word','Sanctuary','Purify Food and Drink']});
 const [prepared,setPrepared]=usePersistentState(key+'_culinarianPrepared',{});
 const [search,setSearch]=useState('');
 const [tab,setTab]=useState('browse');
 const [newRecipe,setNewRecipe]=useState({name:'',level:1});
 const [catchOne,setCatchOne]=useState('');
 const [catchTwo,setCatchTwo]=useState('');
 const [cantripChoice,setCantripChoice]=useState('');
 const intMod=Math.floor((Number(intelligence)-10)/2);
 const preparedLimit=Math.max(1,Number(level)+intMod);
 const cantripsKnown=level>=10?5:level>=4?4:3;
 const maxSpellLevel=Math.min(9,Math.ceil(Number(level)/2));
 const known=useMemo(()=>Object.entries(grimoire).flatMap(([lvl,names])=>(names||[]).map(name=>({name,level:Number(lvl)}))),[grimoire]);
 const preparedCount=Object.entries(prepared).filter(([lvl])=>Number(lvl)>0).reduce((n,[,names])=>n+names.length,0);
 const cantripCount=(grimoire[0]||[]).length;
 const expectedGrimoireRecipes=6+2*Math.max(0,Number(level)-1);
 const leveledKnown=known.filter(x=>x.level>0).length;
 const options=useMemo(()=>levelChoices(level,grimoire),[level,grimoire]);
 const missingCount=Math.max(0,expectedGrimoireRecipes-leveledKnown);
 const missingCantrips=Math.max(0,cantripsKnown-cantripCount);
 const cantripOptions=(CULINARIAN_RECIPES[0]||[]).filter(name=>!(grimoire[0]||[]).includes(name));
 const catchUp=()=>{const values=(missingCount===1?[catchOne]:[catchOne,catchTwo]).filter(Boolean);if(values.length===0||values.length>missingCount||new Set(values).size!==values.length)return;setGrimoire(p=>{const next={...p};values.forEach(value=>{const [lvl,...parts]=value.split('|');const name=parts.join('|');next[lvl]=[...(next[lvl]||[]),name];});return next;});setCatchOne('');setCatchTwo('');setTab('grimoire');};
 const add=(lvl,name)=>{const n=String(name||'').trim();if(!n)return false;if(known.some(x=>x.name.toLowerCase()===n.toLowerCase()))return false;if(Number(lvl)===0&&cantripCount>=cantripsKnown)return false;if(Number(lvl)>maxSpellLevel)return false;setGrimoire(p=>({...p,[lvl]:[...(p[lvl]||[]),n]}));return true;};
 const toggle=(lvl,name)=>{if(Number(lvl)===0)return;const list=prepared[lvl]||[];const exists=list.includes(name);if(!exists&&preparedCount>=preparedLimit)return;setPrepared(p=>({...p,[lvl]:exists?list.filter(x=>x!==name):[...(p[lvl]||[]),name]}));};
 const remove=(lvl,name)=>{setGrimoire(p=>({...p,[lvl]:(p[lvl]||[]).filter(x=>x!==name)}));setPrepared(p=>({...p,[lvl]:(p[lvl]||[]).filter(x=>x!==name)}));};
 const addCustom=()=>{const ok=add(newRecipe.level,newRecipe.name);if(ok)setNewRecipe({name:'',level:1});};
 const addFromLevel=(lvl,name)=>{if(add(lvl,name))setTab('grimoire');};
 const shown=Object.entries(CULINARIAN_RECIPES).filter(([lvl])=>Number(lvl)<=maxSpellLevel).flatMap(([lvl,names])=>names.map(name=>({name,level:Number(lvl)}))).filter(x=>x.name.toLowerCase().includes(search.toLowerCase()));
 const preparedItems=known.filter(x=>x.level===0||(prepared[x.level]||[]).includes(x.name));
 return <div className="space-y-5">
  <Card><Card.Header>Culinary Grimoire</Card.Header><Card.Content>
   <p className="text-sm mb-3">Browse the handbook's proposed recipe pool, add approved recipes to your grimoire, then prepare leveled recipes. The pool is a playtest proposal; confirm choices with your DM.</p>
   <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">{[['Prepared',preparedCount+' / '+preparedLimit],['Cantrips',cantripCount+' / '+cantripsKnown],['Leveled recipes',leveledKnown+' / '+expectedGrimoireRecipes],['Highest slot',maxSpellLevel]].map(([a,b])=><div className="parchment-card p-3 rounded" key={a}><small>{a}</small><div className="font-bold">{b}</div></div>)}</div>
   {missingCantrips>0&&<div className="parchment-card p-3 rounded mb-4"><div className="font-semibold">Choose {missingCantrips} more {missingCantrips===1?'cantrip':'cantrips'}</div><p className="text-xs opacity-70 mt-1">Your level allows {cantripsKnown} known cantrips. Add the missing cantrip(s), especially if this character was created above level 1.</p><div className="flex flex-wrap gap-2 mt-2"><select className="sheet-input flex-1" value={cantripChoice} onChange={e=>setCantripChoice(e.target.value)}><option value="">Choose a cantrip</option>{cantripOptions.map(name=><option key={name} value={name}>{name}</option>)}</select><button className="action-button" disabled={!cantripChoice} onClick={()=>{if(add(0,cantripChoice))setCantripChoice('');}}>Add cantrip</button></div></div>}
   {missingCount>0&&<div className="parchment-card p-3 rounded mb-4 border border-amber-700/30"><div className="font-semibold">Grimoire needs {missingCount} more {missingCount===1?'recipe':'recipes'}</div><p className="text-xs opacity-70 mt-1">The handbook expects {expectedGrimoireRecipes} leveled recipes at level {level}. This is especially useful when creating a character above level 1. Add the missing level-up choices here.</p><div className="grid md:grid-cols-2 gap-2 mt-2"><label className="text-xs">Recipe choice<select className="sheet-input w-full mt-1" value={catchOne} onChange={e=>setCatchOne(e.target.value)}><option value="">Choose a recipe</option>{options.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label>{missingCount>1&&<label className="text-xs">Second recipe<select className="sheet-input w-full mt-1" value={catchTwo} onChange={e=>setCatchTwo(e.target.value)}><option value="">Choose a different recipe</option>{options.filter(x=>x.value!==catchOne).map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label>}</div><button className="action-button mt-2" disabled={!catchOne||(missingCount>1&&!catchTwo)||catchOne===catchTwo} onClick={catchUp}>Add {missingCount>1?'two':'recipe'} to grimoire</button></div>}
   <div className="flex flex-wrap gap-2 mb-4" role="tablist">{[['browse','Browse recipes'],['grimoire','My grimoire'],['prepared','Prepared']].map(([v,label])=><button key={v} className={tab===v?'action-button':'action-button secondary'} onClick={()=>setTab(v)}>{label}</button>)}</div>
   <div className="flex flex-wrap gap-2 mb-3"><input className="sheet-input flex-1 min-w-[180px]" placeholder="Search recipes and spells" value={search} onChange={e=>setSearch(e.target.value)}/><button className="action-button secondary" onClick={()=>setPrepared({})}>Clear preparation</button></div>
   {tab==='browse'&&<div className="space-y-2">{shown.map(x=>{const isKnown=(grimoire[x.level]||[]).some(n=>n.toLowerCase()===x.name.toLowerCase());return <div className="parchment-card p-3 rounded" key={x.level+'-'+x.name}><div className="flex flex-wrap justify-between gap-2 items-start"><div className="min-w-0 flex-1"><div className="flex gap-2 items-center"><b>{x.name}</b><span className="sheet-row-pill">{x.level===0?'Cantrip':'Level '+x.level}</span>{isKnown&&<span className="text-xs opacity-70">In grimoire</span>}</div><div className="text-sm mt-1">{SPELL_DETAILS[x.name]?.description||'Rules text is not in the app yet. Add the DM-approved description to your notes or custom recipe entry.'}</div>{SPELL_DETAILS[x.name]&&<div className="text-xs opacity-70 mt-1">{SPELL_DETAILS[x.name].castingTime||'Casting time not listed'} · {SPELL_DETAILS[x.name].range||'Range not listed'} · {SPELL_DETAILS[x.name].duration||'Duration not listed'}</div>}</div><button className="action-button secondary" disabled={isKnown||(x.level===0&&cantripCount>=cantripsKnown)} onClick={()=>addFromLevel(x.level,x.name)}>{isKnown?'Added':'Add to Grimoire'}</button></div></div>})}{shown.length===0&&<p className="text-sm opacity-70">No matching recipes at your current level.</p>}</div>}
   {tab==='grimoire'&&<div className="space-y-3">{Array.from({length:maxSpellLevel+1},(_,lvl)=><div className="parchment-card p-3 rounded" key={lvl}><div className="font-bold mb-2">{lvl===0?'Known Cantrips':'Level '+lvl+' Recipes'}</div>{(grimoire[lvl]||[]).filter(n=>n.toLowerCase().includes(search.toLowerCase())).map(name=><div className="flex items-start justify-between gap-2 py-2 border-t border-black/10" key={name}><div className="min-w-0 flex-1"><SpellCard spell={name} details={SPELL_DETAILS[name]} level={lvl} characterLevel={level}/>{lvl>0&&<label className="text-xs flex items-center gap-2 mt-2"><input type="checkbox" checked={(prepared[lvl]||[]).includes(name)} onChange={()=>toggle(lvl,name)}/> Prepared</label>}</div><button className="text-xs underline shrink-0" onClick={()=>remove(lvl,name)}>Remove</button></div>)}{(grimoire[lvl]||[]).length===0&&<p className="text-xs opacity-60">No recipes at this level.</p>}<select className="sheet-input w-full mt-2" value="" onChange={e=>add(lvl,e.target.value)}><option value="">Add from proposed list…</option>{(CULINARIAN_RECIPES[lvl]||[]).filter(n=>!(grimoire[lvl]||[]).includes(n)).map(n=><option key={n} value={n}>{n}</option>)}</select></div>)}</div>}
   {tab==='prepared'&&<div className="grid md:grid-cols-2 gap-2">{preparedItems.map(x=><div className="parchment-card p-3 rounded" key={x.level+'-'+x.name}><SpellCard spell={x.name} details={SPELL_DETAILS[x.name]} level={x.level} characterLevel={level}/><div className="text-xs opacity-70 mt-1">{x.level===0?'Known cantrip':'Prepared · Level '+x.level}</div></div>)}{preparedItems.length===0&&<p className="text-sm opacity-70">No recipes prepared yet. Add recipes to your grimoire and prepare them from the Grimoire tab.</p>}</div>}
   <div className="border-t border-black/10 pt-4 mt-4"><b className="text-sm">Add custom / DM-approved recipe</b><div className="flex flex-wrap gap-2 mt-2"><input className="sheet-input flex-1 min-w-[180px]" placeholder="Recipe name" value={newRecipe.name} onChange={e=>setNewRecipe(p=>({...p,name:e.target.value}))}/><select className="sheet-input" value={newRecipe.level} onChange={e=>setNewRecipe(p=>({...p,level:Number(e.target.value)}))}>{Array.from({length:maxSpellLevel+1},(_,i)=><option key={i} value={i}>{i===0?'Cantrip':'Level '+i}</option>)}</select><button className="action-button" onClick={addCustom}>Add recipe</button></div></div>
   <p className="text-xs opacity-70 mt-3">Grimoire progression target: 6 starting leveled recipes + 2 per level gained. This tracker shows your actual entries versus the target. Cantrip limit is enforced; prepared leveled recipes are limited to Culinarian level + INT modifier (minimum 1).</p>
  </Card.Content></Card>
  <Card><Card.Header>Efficient Preparation · Level 7</Card.Header><Card.Content><p className="text-sm">After a Short Rest, replace one prepared recipe with another recipe in your grimoire. The swap is limited to once per Short Rest.</p><ShortRestSwap characterId={characterId}/></Card.Content></Card>
 </div>;
}
function ShortRestSwap({characterId}){const [used,setUsed]=usePersistentState('character_'+characterId+'_culinarianShortSwap',false);return <button className="action-button secondary mt-2" onClick={()=>setUsed(v=>!v)}>{used?'Short-rest swap marked used':'Mark short-rest swap used'} (toggle after rest)</button>}
