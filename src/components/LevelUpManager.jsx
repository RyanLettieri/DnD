import React,{useMemo,useState} from 'react';
import usePersistentState from '../hooks/usePersistentState';
import {getClassConfig,getProficiencyBonus} from '../utils/characterRules';
import {CULINARIAN_SLOT_TABLE,CULINARIAN_RECIPES,CULINARIAN_PROGRESSION,CULINARIAN_DISCIPLINES} from '../data/culinarianData';

const ABILITIES=['strength','dexterity','constitution','intelligence','wisdom','charisma'];
const label=s=>s.charAt(0).toUpperCase()+s.slice(1);
export default function LevelUpManager({characterId,characterClass='Artificer',subclass='',stats,onApply}){
 const [open,setOpen]=useState(false);
 const [hpGain,setHpGain]=useState(4);
 const [recipeOne,setRecipeOne]=useState('');
 const [recipeTwo,setRecipeTwo]=useState('');
 const [cantripChoice,setCantripChoice]=useState('');
 const [asiMode,setAsiMode]=useState('ability');
 const [abilityOne,setAbilityOne]=useState('intelligence');
 const [abilityTwo,setAbilityTwo]=useState('constitution');
 const [featName,setFeatName]=useState('');
 const [featNotes,setFeatNotes]=useState('');
 const [grimoire,setGrimoire]=usePersistentState('character_'+characterId+'_culinarianGrimoire',{0:['Guidance','Resistance','Spare the Dying'],1:['Bless','Cure Wounds','Goodberry','Healing Word','Sanctuary','Purify Food and Drink']});
 const [,setFeatures]=usePersistentState('character_'+characterId+'_customFeatures',[]);
 const [culinaryChoices,setCulinaryChoices]=usePersistentState('character_'+characterId+'_culinarianChoices',{techniques:'',signatureRecipes:'',expertise:'',notes:''});
 const [featureChoice,setFeatureChoice]=useState('');
 const currentLevel=Number(stats.level)||1;
 const nextLevel=Math.min(20,currentLevel+1);
 const config=getClassConfig(characterClass);
 const hitDie=Number(config.hitDiceSize)||8;
 const conMod=Math.floor(((Number(stats.constitution)||10)-10)/2);
 const isCulinarian=characterClass==='Culinarian';
 const choices=useMemo(()=>Object.entries(CULINARIAN_RECIPES).filter(([lvl])=>Number(lvl)>0&&Number(lvl)<=Math.min(9,Math.ceil(nextLevel/2))).flatMap(([lvl,names])=>names.filter(n=>!(grimoire[lvl]||[]).includes(n)).map(n=>({value:lvl+'|'+n,label:'Level '+lvl+' · '+n}))),[grimoire,nextLevel]);
 const asi=(isCulinarian?[4,8,12,16]:[4,8,12,16,19]).includes(nextLevel);
 const cantripLimit=nextLevel>=10?5:nextLevel>=4?4:3;
 const cantripOptions=(CULINARIAN_RECIPES[0]||[]).filter(name=>!(grimoire[0]||[]).includes(name));
 const needsCantrip=isCulinarian&&(nextLevel===4||nextLevel===10)&&(grimoire[0]||[]).length<cantripLimit;
 const progressionFeature=isCulinarian?CULINARIAN_PROGRESSION.map(feature=>Array.isArray(feature)?({level:feature[0],name:feature[1],description:feature[2]}):feature).filter(feature=>feature.level===nextLevel):[];
 const disciplineFeature=isCulinarian?(CULINARIAN_DISCIPLINES[subclass]||[]).filter(feature=>Number(feature[0])===nextLevel).map(([level,name,description])=>({level,name,description})):[];
 const slotsForNext=isCulinarian?(CULINARIAN_SLOT_TABLE[nextLevel-1]||[]):[];
 const choicePrompt=isCulinarian?({2:'Choose your first Culinary Technique',10:'Choose your second Culinary Technique',11:'Record your Signature Recipe',13:'Record your Expertise choices',17:'Record your Legendary Recipe choices',19:'Choose your Epic Boon'}[nextLevel]||''):'';
 const canConfirm=(!isCulinarian||(recipeOne&&recipeTwo&&recipeOne!==recipeTwo))&&(!needsCantrip||cantripChoice)&&(!asi||asiMode!=='feat'||featName.trim())&&(!choicePrompt||featureChoice.trim());
 const techniqueOptions=['Quick Service','Potent Seasoning','Restorative Stock'];
 const openModal=()=>{setHpGain(Math.floor(hitDie/2)+1);setRecipeOne(choices[0]?.value||'');setRecipeTwo(choices[1]?.value||'');setCantripChoice(cantripOptions[0]||'');setFeatureChoice('');setFeatName('');setFeatNotes('');setOpen(true);};
 const apply=()=>{
  if(nextLevel<=currentLevel||!canConfirm)return;
  const hpIncrease=Math.max(1,(Number(hpGain)||1)+conMod);
  const next={...stats,level:nextLevel,proficiencyBonus:getProficiencyBonus(nextLevel),hitDiceSize:hitDie,MaxHP:(Number(stats.MaxHP)||1)+hpIncrease,HP:Math.min((Number(stats.MaxHP)||1)+hpIncrease,(Number(stats.HP)||0)+hpIncrease)};
  if(isCulinarian){
   const slots={};
   slotsForNext.forEach((count,index)=>{if(count>0){const old=stats.spellSlots?.[index+1]||[];slots[index+1]=Array.from({length:count},(_,i)=>Boolean(old[i]));}});
   next.spellSlots=slots;
   [recipeOne,recipeTwo].forEach(value=>{const [lvl,...nameParts]=value.split('|');const name=nameParts.join('|');if(name)setGrimoire(p=>({...p,[lvl]:[...(p[lvl]||[]),name]}));});
   if(needsCantrip&&cantripChoice)setGrimoire(p=>({...p,0:[...(p[0]||[]),cantripChoice]}));
  }
  if(isCulinarian&&featureChoice.trim()){
   const field=nextLevel===2||nextLevel===10?'techniques':nextLevel===13?'expertise':nextLevel===19?'notes':'signatureRecipes';
   const entry='Level '+nextLevel+': '+featureChoice.trim();
   setCulinaryChoices(p=>({...p,[field]:[p[field],entry].filter(Boolean).join('\n')}));
  }
  if(asi){
   if(asiMode==='ability'){
    if(abilityOne===abilityTwo){next[abilityOne]=Math.min(20,(Number(next[abilityOne])||10)+2);}
    else {next[abilityOne]=Math.min(20,(Number(next[abilityOne])||10)+1);next[abilityTwo]=Math.min(20,(Number(next[abilityTwo])||10)+1);}
   }else if(featName.trim()){
    setFeatures(p=>[...p,{id:Date.now(),name:featName.trim(),source:'Feat',level:nextLevel,type:'Passive',uses:'',description:featNotes.trim()}]);
   }
  }
  onApply(next,nextLevel);
  setOpen(false);
 };
 return <>
  <div className="modern-level-actions"><span className="modern-level-indicator"><small>LEVEL</small><strong>{currentLevel}</strong></span><button className="action-button modern-level-up" disabled={currentLevel>=20} onClick={openModal}>Level Up</button></div>
  {open&&<div className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-3" role="dialog" aria-modal="true" aria-label="Level up character"><div className="bg-[#f4eee1] text-[#392719] rounded-xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto p-5">
   <div className="flex items-start justify-between gap-3"><div><h2 className="text-xl font-bold">Level {currentLevel} → {nextLevel}</h2><p className="text-sm opacity-70">{characterClass}{subclass?' · '+subclass:''}</p></div><button className="text-xl px-2" onClick={()=>setOpen(false)} aria-label="Close">×</button></div>
   <div className="grid grid-cols-2 md:grid-cols-3 gap-2 my-4">{[['Hit Die','d'+hitDie],['Proficiency Bonus','+'+getProficiencyBonus(nextLevel)],['Hit Points','+'+Math.max(1,(Number(hpGain)||1)+conMod)]].map(([a,b])=><div className="parchment-card p-3 rounded" key={a}><div className="text-xs opacity-70">{a}</div><b>{b}</b></div>)}</div>
   <section className="parchment-card p-3 rounded mb-4"><h3 className="font-bold mb-2">Hit Points</h3><p className="text-sm mb-2">Choose your hit-die result. The default is the average rounded up; enter your actual roll if you rolled instead.</p><label className="text-sm">Hit die result (1–{hitDie})<input className="sheet-input w-full mt-1" type="number" min="1" max={hitDie} value={hpGain} onChange={e=>setHpGain(Math.max(1,Math.min(hitDie,Number(e.target.value)||1)))}/></label><p className="text-xs mt-2">Constitution modifier {conMod>=0?'+':''}{conMod}; maximum and current HP will both increase by at least 1.</p></section>
   {isCulinarian&&<section className="parchment-card p-3 rounded mb-4"><h3 className="font-bold mb-1">Add two recipes to your grimoire</h3><p className="text-sm mb-2">The handbook grants two recipes each time you gain a Culinarian level. Only levels for which you have spell slots are available.</p><div className="grid md:grid-cols-2 gap-2"><label className="text-sm">Recipe 1<select className="sheet-input w-full mt-1" value={recipeOne} onChange={e=>setRecipeOne(e.target.value)}><option value="">Choose recipe</option>{choices.map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label><label className="text-sm">Recipe 2<select className="sheet-input w-full mt-1" value={recipeTwo} onChange={e=>setRecipeTwo(e.target.value)}><option value="">Choose a different recipe</option>{choices.filter(x=>x.value!==recipeOne).map(x=><option key={x.value} value={x.value}>{x.label}</option>)}</select></label></div></section>}
   {asi&&<section className="parchment-card p-3 rounded mb-4"><h3 className="font-bold mb-2">Ability Score Improvement · Level {nextLevel}</h3><div className="flex flex-wrap gap-4 mb-2"><label className="text-sm flex items-center gap-2"><input type="radio" checked={asiMode==='ability'} onChange={()=>setAsiMode('ability')}/> Ability scores</label><label className="text-sm flex items-center gap-2"><input type="radio" checked={asiMode==='feat'} onChange={()=>setAsiMode('feat')}/> Feat</label></div>{asiMode==='ability'?<div className="grid md:grid-cols-2 gap-2"><label className="text-sm">First ability<select className="sheet-input w-full mt-1" value={abilityOne} onChange={e=>setAbilityOne(e.target.value)}>{ABILITIES.map(a=><option key={a} value={a}>{label(a)} ({stats[a]||10})</option>)}</select></label><label className="text-sm">Second ability (same = +2 to first)<select className="sheet-input w-full mt-1" value={abilityTwo} onChange={e=>setAbilityTwo(e.target.value)}>{ABILITIES.map(a=><option key={a} value={a}>{label(a)} ({stats[a]||10})</option>)}</select></label></div>:<div className="space-y-2"><input className="sheet-input w-full" placeholder="Feat name" value={featName} onChange={e=>setFeatName(e.target.value)}/><textarea className="sheet-input w-full" rows="2" placeholder="Feat notes / benefits" value={featNotes} onChange={e=>setFeatNotes(e.target.value)}/></div>}<p className="text-xs opacity-70 mt-2">Ability scores cannot exceed 20. Verify feat prerequisites and table-specific ASI rules with your DM.</p></section>}
   {choicePrompt&&<section className="parchment-card p-3 rounded mb-4"><h3 className="font-bold mb-2">{choicePrompt}</h3>{(nextLevel===2||nextLevel===10)?<select className="sheet-input w-full" value={featureChoice} onChange={e=>setFeatureChoice(e.target.value)}><option value="">Choose a technique</option>{techniqueOptions.filter(x=>nextLevel!==10||!(culinaryChoices.techniques||'').includes(x)).map(x=><option key={x} value={x}>{x}</option>)}</select>:<textarea className="sheet-input w-full" rows="2" placeholder={nextLevel===13?'Enter skill or tool expertise':nextLevel===19?'Enter Epic Boon':'Enter recipe name and notes'} value={featureChoice} onChange={e=>setFeatureChoice(e.target.value)}/>}<p className="text-xs opacity-70 mt-2">This choice is saved to the character's Culinarian feature notes when you confirm the level-up.</p></section>}
   {(progressionFeature.length>0||disciplineFeature.length>0)&&<section className="parchment-card p-3 rounded mb-4"><h3 className="font-bold mb-2">Features gained at level {nextLevel}</h3>{progressionFeature.map(f=><div key={f.name} className="mb-2"><b>{f.name}</b><p className="text-sm">{f.description}</p></div>)}{disciplineFeature.map(f=><div key={f.name} className="mb-2"><b>{subclass}: {f.name}</b><p className="text-sm">{f.description}</p></div>)}</section>}
   {needsCantrip&&<section className="parchment-card p-3 rounded mb-4"><h3 className="font-bold mb-2">New cantrip known</h3><p className="text-sm mb-2">Your cantrips-known limit increases to {cantripLimit}. Choose one additional cantrip.</p><select className="sheet-input w-full" value={cantripChoice} onChange={e=>setCantripChoice(e.target.value)}>{cantripOptions.map(name=><option key={name} value={name}>{name}</option>)}</select></section>}
   {isCulinarian&&<section className="parchment-card p-3 rounded mb-4"><h3 className="font-bold mb-1">Spell slots after leveling</h3><p className="text-sm">{slotsForNext.map((n,i)=>n? n+' × Level '+(i+1):null).filter(Boolean).join(' · ')}</p><p className="text-xs opacity-70">Existing used slots stay used; newly gained slots start available.</p></section>}
   <div className="flex justify-end gap-2"><button className="action-button secondary" onClick={()=>setOpen(false)}>Cancel</button><button className="action-button" disabled={!canConfirm} onClick={apply}>Confirm Level Up</button></div>
  </div></div>}
 </>;
}
