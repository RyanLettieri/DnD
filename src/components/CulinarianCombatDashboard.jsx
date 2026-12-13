import React,{useMemo,useState} from 'react';
import Card from './Card';
import usePersistentState from '../hooks/usePersistentState';

const ROLES={
  Guardian:{role:'Protection',action:'Interpose',description:'Bonus Action command; protect an ally within 5 ft. The first attack that hits them before your next turn can be reduced by 1d8 on the attack roll.'},
  Medic:{role:'Support',action:'Hearty Helping',description:'Bonus Action command; an ally within 5 ft gains 1d8 + PB temporary HP for 1 minute. They cannot benefit again until the start of your next turn.'},
  Saboteur:{role:'Control',action:'Spoiled Ingredients',description:'Bonus Action command; a creature within 5 ft makes a Strength save. Its speed is halved on a failure, and it cannot take reactions until your next turn.'},
  Striker:{role:'Damage',action:'Batter Up',description:'Bonus Action command; melee spell attack against a creature within 5 ft. Hit: 1d8 + PB bludgeoning; Large or smaller target may be pushed 5 ft on a failed Strength save.'},
  Grapevine:{role:'Healing',action:'Healing Grape',description:'Bonus Action command; deliver one grape to an ally within 5 ft. It restores 1d6 + INT HP.'}
};
const PREPARED_QUICK=[
  {name:'Bless',level:1,type:'Action',detail:'Concentration: bolster up to three allies with attack-roll and saving-throw support.'},
  {name:'Aid',level:2,type:'Action',detail:'Pre-combat durability boost; lasts 8 hours.'},
  {name:'Web',level:2,type:'Action',detail:'Concentration: restrain or impede enemies and shape the battlefield.'},
  {name:'Slow',level:3,type:'Action',detail:'Concentration: hinder several enemies at once.'},
  {name:'Cure Wounds',level:1,type:'Action',detail:'Touch healing when an ally is close enough.'},
  {name:'Healing Word',level:1,type:'Bonus Action',detail:'Ranged emergency healing for one ally.'},
  {name:'Sanctuary',level:1,type:'Bonus Action',detail:'Protect a creature that can avoid attacking or harming enemies.'},
  {name:'Mass Healing Word',level:3,type:'Bonus Action',detail:'Restore HP to several allies at range.'},
  {name:'Counterspell',level:3,type:'Reaction',detail:'Interrupt an enemy spell when its casting is within range.'},
  {name:'Dispel Magic',level:3,type:'Action',detail:'End a spell affecting a creature, object, or area.'},
  {name:'Lesser Restoration',level:2,type:'Action',detail:'Remove one of its specified conditions from a creature.'},
  {name:'Revivify',level:3,type:'Action',detail:'Restore a creature that died within the last minute; requires its costly material component.'},
  {name:'Prayer of Healing',level:2,type:'10 minutes',detail:'Out-of-combat group healing; too slow for a normal combat turn.'},
  {name:'Goodberry',level:1,type:'Out of combat',detail:'Make healing berries and supplies; not an efficient in-combat heal.'}
];

function useBrigade(characterId,level){
 const key='character_'+characterId+'_confectionerBrigade';
 const [brigade,setBrigade]=usePersistentState(key,{golems:[],sharedHP:5+5*level,sharedTempHP:0,maxHP:5+5*level,commands:[],seasonings:[],turn:1});
 const max=level>=14?5:level>=10?4:3;
 return {brigade,setBrigade,max};
}

export function CulinarianConstructOverview({characterId,level=6,proficiencyBonus=3,onNavigate=()=>{}}){
 const {brigade}=useBrigade(characterId,level);
 const golems=brigade.golems||[];
 return <div className="sheet-panel attacks-panel p-5">
  <div className="flex items-center justify-between gap-2 mb-3"><h3 className="sheet-title mb-0">Constructs</h3><span className="text-xs parchment-text-light">{golems.length}/{level>=14?5:level>=10?4:3} active</span></div>
  {golems.length===0?<div className="parchment-card rounded p-3 text-sm parchment-text-light">No constructs currently active. Create your brigade during a Long Rest.</div>:<>
   <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">{golems.map(g=><div className="parchment-card rounded p-3" key={g.id}><div className="flex items-center justify-between gap-2"><strong>{g.name||g.recipe}</strong><span className="text-xs">{g.recipe}</span></div><div className="text-xs mt-1">AC {13+(Number(proficiencyBonus)||2)} · {g.position||'Position not set'}</div><div className="text-xs mt-1">{ROLES[g.recipe]?.action||'Custom construct'}</div></div>)}</div>
   <div className="text-xs mt-2 parchment-text-light">Shared construct HP: {brigade.sharedHP??0}/{brigade.maxHP??(level>=10?6*level:5+5*level)} · Shared temp HP: {brigade.sharedTempHP||0}</div>
  </>}
  <button className="sheet-ghost-button w-full mt-3" onClick={()=>onNavigate('culinarian')}>Manage brigade & positions</button>
 </div>;
}

export function CulinarianQuickActions({characterId,level=6,onNavigate=()=>{}}){
 const {brigade,setBrigade}=useBrigade(characterId,level);
 const golems=brigade.golems||[];
 const commands=brigade.commands||[];
 const [turnUse,setTurnUse]=usePersistentState('character_'+characterId+'_culinarianTurnUse',{action:false,bonusAction:false,reaction:false});
 const commandLimit=level>=10?2:1;
 const command=(g)=>{
  if(turnUse.bonusAction||commands.includes(g.id)||commands.length>=commandLimit)return;
  setBrigade(p=>({...p,commands:[...(p.commands||[]),g.id]}));
  setTurnUse(p=>({...p,bonusAction:true}));
 };
 const [prepared]=usePersistentState('character_'+characterId+'_culinarianPrepared',{});
 const recipeActions=[
  {name:'Healing Word',type:'Bonus Action',level:1},
  {name:'Mass Healing Word',type:'Bonus Action',level:3},
  {name:'Sanctuary',type:'Bonus Action',level:1},
  {name:'Bless',type:'Action',level:1},
  {name:'Web',type:'Action',level:2},
  {name:'Slow',type:'Action',level:3},
  {name:'Cure Wounds',type:'Action',level:1},
  {name:'Counterspell',type:'Reaction',level:3},
  {name:'Dispel Magic',type:'Action',level:3}
 ];
 const items=recipeActions.filter(item=>(prepared[item.level]||[]).includes(item.name));
 return <div className="sheet-panel p-5">
  <div className="flex items-center justify-between mb-3"><h3 className="sheet-title mb-0">Quick Actions</h3><span className="text-xs parchment-text-light">Culinarian</span></div>
  <div className="grid grid-cols-2 gap-2">
   {items.map(item=><button key={item.name} className="parchment-card rounded p-2 text-left hover:shadow" onClick={()=>onNavigate('spells')}><strong className="block text-sm parchment-text">{item.name}</strong><span className="text-xs parchment-text-light">{item.type}</span></button>)}
  </div>
  {items.length===0&&<p className="text-xs parchment-text-light mb-3">No leveled recipes marked prepared. Open your grimoire to prepare combat options.</p>}
  <div className="mt-4"><div className="flex items-center justify-between"><strong className="text-sm parchment-text">Golem commands</strong><span className="text-xs parchment-text-light">{commands.length}/{commandLimit} this turn</span></div>
   {golems.length===0?<p className="text-xs parchment-text-light mt-2">No active golems. Your quick spell actions are still available.</p>:<div className="space-y-2 mt-2">{golems.map(g=><div key={g.id} className="flex items-center justify-between gap-2 parchment-card rounded p-2"><div className="min-w-0"><strong className="text-sm">{g.name||g.recipe}</strong><div className="text-xs">{ROLES[g.recipe]?.action||'Custom command'}</div></div><button className="action-button text-xs" disabled={turnUse.bonusAction||commands.includes(g.id)||commands.length>=commandLimit||g.withinRange===false} onClick={()=>command(g)}>{commands.includes(g.id)?'Commanded':turnUse.bonusAction?'Bonus Action spent':'Command'}</button></div>)}</div>}
  </div>
  <div className="grid grid-cols-2 gap-2 mt-3">
   <button className="parchment-card rounded p-2 text-left" onClick={()=>onNavigate('culinarian')}><strong className="block text-sm">Magical Seasoning</strong><span className="text-xs">Open class features</span></button>
   <button className="parchment-card rounded p-2 text-left" onClick={()=>onNavigate('combat')}><strong className="block text-sm">Turn Tracker</strong><span className="text-xs">Action / Bonus / Reaction</span></button>
  </div>
  <button className="sheet-ghost-button w-full mt-3" onClick={()=>onNavigate('spells')}>Open full grimoire</button>
 </div>;
}

export function CulinarianCombatDashboard({characterId,level=6,proficiencyBonus=3,intelligence=20,spellSlots={},onUpdateSpellSlots=()=>{},onNavigate=()=>{}}){
 const {brigade,setBrigade,max}=useBrigade(characterId,level);
 const [lastAction,setLastAction]=useState('');
 const [turnUse,setTurnUse]=usePersistentState('character_'+characterId+'_culinarianTurnUse',{action:false,bonusAction:false,reaction:false});
 const [seasoning,setSeasoning]=useState('Spicy');
 const [slot,setSlot]=useState('1');
 const golems=brigade.golems||[];
 const commands=brigade.commands||[];
 const intMod=Math.floor((Number(intelligence)-10)/2);
 const commandLimit=level>=10?2:1;
 const markCommand=(g)=>{
  if(turnUse.bonusAction||commands.includes(g.id)||commands.length>=commandLimit||g.withinRange===false)return;
  setBrigade(p=>({...p,commands:[...(p.commands||[]),g.id]}));
  setTurnUse(p=>({...p,bonusAction:true}));
  setLastAction((g.name||g.recipe)+' — '+(ROLES[g.recipe]?.description||'Resolve its custom command.'));
 };
 const nextTurn=()=>{setBrigade(p=>({...p,commands:[],turn:(p.turn||1)+1,golems:(p.golems||[]).map(g=>({...g,movementUsed:0}))}));setTurnUse({action:false,bonusAction:false,reaction:false});};
 const spendSeasoning=()=>{
  const lvl=Number(slot),slots=[...(spellSlots[lvl]||[])],index=slots.findIndex(x=>!x);
  if(index<0)return;
  slots[index]=true;onUpdateSpellSlots({...spellSlots,[lvl]:slots});
  setBrigade(p=>({...p,seasonings:[...(p.seasonings||[]),{type:seasoning,slotLevel:lvl,turn:p.turn||1}]}));
  setLastAction(seasoning+' seasoning spent using a level '+lvl+' spell slot. Apply its DM-approved effect.');
 };
 const [prepared]=usePersistentState('character_'+characterId+'_culinarianPrepared',{});
 const actions=useMemo(()=>PREPARED_QUICK.filter(a=>(prepared[a.level]||[]).includes(a.name)),[prepared]);
 return <div className="space-y-5">
  <Card><Card.Header>How Your Turn Works</Card.Header><Card.Content>
   <p className="text-sm mb-3">You are a support-focused battlefield commander. You have one Action, one Bonus Action, one Reaction, and movement. Your golems move independently after your turn; an uncommanded golem Dodges.</p>
   <div className="grid grid-cols-2 md:grid-cols-4 gap-2">{[['Action','Cast a recipe, control the field, or take Help / Dodge.'],['Bonus Action','Command one golem OR cast Healing Word / Sanctuary / Mass Healing Word.'],['Reaction','Counterspell when an enemy casts a spell; use Guardian Interpose if active and triggered.'],['Movement','Reposition yourself; golems each move independently up to 30 ft.']].map(([title,desc])=><div className="parchment-card p-3 rounded" key={title}><strong>{title}</strong><p className="text-xs mt-1">{desc}</p></div>)}</div>
   <p className="text-xs parchment-text-light mt-3">A Bonus Action spell and a golem command compete for the same Bonus Action. At level 6, you can command only one golem per turn.</p>
  </Card.Content></Card>
  <Card><Card.Header>Turn Tracker</Card.Header><Card.Content>
   <div className="grid grid-cols-3 gap-2">{[['Action','action'],['Bonus Action','bonusAction'],['Reaction','reaction']].map(([label,key])=><button key={key} className={'rounded p-3 border text-left '+(turnUse[key]?'opacity-60':'')} onClick={()=>setTurnUse(p=>({...p,[key]:!p[key]}))}><span className="block text-xs">{label}</span><strong>{turnUse[key]?'Used':'Available'}</strong></button>)}</div>
   <p className="text-xs parchment-text-light mt-2">Mark a resource when you cast a spell, take an action, use a reaction, or command a construct. A golem command consumes your Bonus Action.</p>
  </Card.Content></Card>
  <Card><Card.Header>Brigade & Command Tracker</Card.Header><Card.Content>
   <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">{[['Active',golems.length+'/'+max],['Shared HP',(brigade.sharedHP??0)+'/'+(brigade.maxHP??(level>=10?6*level:5+5*level))],['Temp HP',brigade.sharedTempHP||0],['Commands',commands.length+'/'+commandLimit]].map(([a,b])=><div className="parchment-card rounded p-3" key={a}><div className="text-xs">{a}</div><strong className="text-lg">{b}</strong></div>)}</div>
   {golems.length===0?<div className="parchment-card rounded p-3 text-sm">No constructs are active. Create your brigade during a Long Rest; you cannot conjure new ones with this combat tracker.</div>:<div className="space-y-3">{golems.map(g=><div className="parchment-card rounded p-3" key={g.id}><div className="flex items-center justify-between gap-2"><strong>{g.name||g.recipe}</strong><span className="text-xs">{g.recipe} · {g.position||'Position unset'}</span></div><p className="text-xs mt-1">{ROLES[g.recipe]?.description||'Custom construct feature.'}</p><button className="action-button mt-2" disabled={turnUse.bonusAction||commands.includes(g.id)||commands.length>=commandLimit||g.withinRange===false} onClick={()=>markCommand(g)}>{commands.includes(g.id)?'Commanded this turn':turnUse.bonusAction?'Bonus Action spent':'Use Bonus Action to command'}</button></div>)}</div>}
   <button className="action-button secondary mt-3" onClick={nextTurn}>Start next turn / reset command limit</button>
   {lastAction&&<p className="parchment-card p-3 rounded text-sm mt-3">{lastAction}</p>}
  </Card.Content></Card>
  <Card><Card.Header>Prepared Combat & Support Recipes</Card.Header><Card.Content>{actions.length===0?<p className="text-sm">No leveled recipes are currently marked prepared. Open the grimoire to prepare them; unprepared recipes are intentionally not shown as available actions.</p>:<div className="grid md:grid-cols-2 gap-2">{actions.map(a=><div className="parchment-card rounded p-3" key={a.name}><div className="flex items-center justify-between gap-2"><strong>{a.name}</strong><span className="text-xs">{a.type}</span></div><p className="text-sm mt-1">{a.detail}</p><div className="flex flex-wrap gap-2 mt-2"><button className="sheet-ghost-button" onClick={()=>onNavigate('spells')}>Open recipe details</button>{['Action','Bonus Action','Reaction'].includes(a.type)&&<button className="action-button text-xs" disabled={turnUse[a.type==='Action'?'action':a.type==='Bonus Action'?'bonusAction':'reaction']} onClick={()=>setTurnUse(p=>({...p,[a.type==='Action'?'action':a.type==='Bonus Action'?'bonusAction':'reaction']:true}))}>Mark {a.type} used</button>}</div></div>)}</div>}</Card.Content></Card>
  <Card><Card.Header>Quick Feature Access</Card.Header><Card.Content><div className="grid grid-cols-2 gap-2"><button className="parchment-card rounded p-3 text-left" onClick={()=>onNavigate('culinarian')}><strong>Magical Seasoning</strong><span className="block text-xs">Open seasoning and subclass controls</span></button><button className="parchment-card rounded p-3 text-left" onClick={()=>onNavigate('spells')}><strong>Grimoire</strong><span className="block text-xs">Prepare and inspect recipes</span></button></div></Card.Content></Card>
  <Card><Card.Header>Magical Seasoning · Level 6</Card.Header><Card.Content><p className="text-sm mb-2">Choose a seasoning and spend an available spell slot. This tracker records the slot expenditure; apply the feature to a qualifying effect under your DM's exact trigger rules.</p><div className="flex flex-wrap gap-2"><select className="sheet-input" value={seasoning} onChange={e=>setSeasoning(e.target.value)}><option>Spicy</option><option>Savory</option><option>Bitter</option></select><select className="sheet-input" value={slot} onChange={e=>setSlot(e.target.value)}>{Object.keys(spellSlots).filter(k=>Number(k)>0).map(k=><option key={k}>{k}</option>)}</select><button className="action-button" disabled={!(spellSlots[Number(slot)]||[]).some(x=>!x)} onClick={spendSeasoning}>Spend slot</button></div><p className="text-xs mt-2">Spicy: +1d6 damage per slot level. Savory: +1d6 healing or temporary HP per slot level. Bitter: apply the failed-save debuff from your class feature.</p></Card.Content></Card>
  <Card><Card.Header>Combat Decision Guide</Card.Header><Card.Content><div className="space-y-2 text-sm">{[['Enemies advancing','Web or Slow to control the battlefield.'],['Party needs accuracy / saves','Bless (maintain Concentration).'],['One ally is in danger','Healing Word as a Bonus Action, or Cure Wounds with your Action.'],['Several allies are hurt','Mass Healing Word as a Bonus Action.'],['Enemy spellcaster acts','Counterspell with your Reaction.'],['No urgent spell / command','Dodge, Help when in range, or reposition.']].map(([s,d])=><div className="parchment-card rounded p-3" key={s}><strong>{s}</strong><p className="text-xs mt-1">{d}</p></div>)}</div></Card.Content></Card>
 </div>;
}
