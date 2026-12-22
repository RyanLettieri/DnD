import React from 'react';
import Card from './Card';
import usePersistentState from '../hooks/usePersistentState';
import {CULINARIAN_PROGRESSION,CULINARIAN_DISCIPLINES} from '../data/culinarianData';
import ConfectionerBrigade from './ConfectionerBrigade';
import ClassEmblem from './ClassEmblem';
export default function CulinarianClassFeatures({characterId,level=1,subclass="",proficiencyBonus=2,intelligence=10,spellSlots={},onUpdateSpellSlots=()=>{}}){
 const [choices,setChoices]=usePersistentState("character_"+characterId+"_culinarianChoices",{techniques:"",signatureRecipes:"",expertise:"",notes:""});
 const progression=CULINARIAN_PROGRESSION.map(feature=>Array.isArray(feature)?({level:feature[0],name:feature[1],description:feature[2]}):feature);
 const discipline=(CULINARIAN_DISCIPLINES[subclass]||[]).map(([level,name,description])=>({level,name,description}));
 return <div className="culinarian-codex-page space-y-5">
 <div className="culinarian-codex-banner">
  <div className="culinarian-codex-emblem"><ClassEmblem characterClass="Culinarian" /></div>
  <div className="min-w-0"><span className="modern-section-kicker">THE CULINARY GRIMOIRE</span><h2>Recipes, Constructs &amp; Seasoning</h2><p>Track the preparation, craft, and battlefield rhythm of your enchanted kitchen.</p></div>
  <div className="culinarian-codex-level"><span>LEVEL</span><strong>{level}</strong>{subclass&&<em>{subclass}</em>}</div>
 </div>
 <Card><Card.Header>Culinarian Base-Class Progression</Card.Header><Card.Content><div className="grid md:grid-cols-2 gap-3">{progression.filter(f=>f.level<=level).map(f=><div className="parchment-card p-3 rounded" key={f.level+"-"+f.name}><b>Level {f.level}: {f.name}</b><p className="text-sm mt-2">{f.description}</p></div>)}</div></Card.Content></Card>
 {subclass&&<Card><Card.Header>{subclass} Discipline Features</Card.Header><Card.Content><div className="space-y-3">{discipline.filter(f=>f.level<=level).map(f=><div className="parchment-card p-3 rounded" key={f.level}><b>Level {f.level}: {f.name}</b><p className="text-sm mt-2">{f.description}</p></div>)}</div></Card.Content></Card>}
 {subclass==="Confectioner"&&level>=3&&<ConfectionerBrigade characterId={characterId} level={level} proficiencyBonus={proficiencyBonus} intelligence={intelligence} spellSaveDC={8+proficiencyBonus+Math.floor((intelligence-10)/2)} spellAttack={proficiencyBonus+Math.floor((intelligence-10)/2)} spellSlots={spellSlots} onUpdateSpellSlots={onUpdateSpellSlots}/>}
 <Card><Card.Header>Feature Choices & Player Notes</Card.Header><Card.Content><p className="text-sm mb-3">Record technique selections, Signature Recipes, Expertise skills, and any DM-approved variations. These fields save automatically.</p>{[["techniques","Culinary Techniques (level 2 and 10)"],["signatureRecipes","Signature Recipes (level 11 and 17)"],["expertise","Culinary Expertise skills"],["notes","Other class feature choices / DM rulings"]].map(([k,label])=><label className="block text-sm mb-3" key={k}>{label}<textarea className="sheet-input w-full mt-1" rows="2" value={choices[k]||""} onChange={e=>setChoices(p=>({...p,[k]:e.target.value}))}/></label>)}</Card.Content></Card>
 </div>;
}
