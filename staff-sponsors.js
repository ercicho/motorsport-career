(()=>{
'use strict';
const host=document.getElementById('career20-management');if(!host)return;
const fmt=n=>Number(n||0).toLocaleString('it-IT')+' Cr.';
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const paths={shield:'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z M9 12l2 2 4-4',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M22 21v-2a4 4 0 0 0-3-4',wrench:'M14 6a5 5 0 0 0-6 6L2 18l4 4 6-6a5 5 0 0 0 6-6l-4 4-4-4z',case:'M3 7h18v14H3z M8 7V3h8v4 M3 12h18',coin:'M12 2v20 M17 6H9a4 4 0 0 0 0 8h6a4 4 0 0 1 0 8H7'};
function icon(k){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width','1.6');s.setAttribute('aria-hidden','true');const p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',paths[k]||paths.case);s.append(p);return s}
const heading=(name,k)=>{const h=el('h3');h.append(icon(k),document.createTextNode(name));return h};
function line(name,desc,k){const r=el('div',null,'ss-line');r.append(icon(k));const b=el('div');b.append(el('strong',name),el('small',desc));r.append(b);return r}
function details(name,k,node){const d=el('details');const h=el('summary');h.append(icon(k),document.createTextNode(name));d.append(h,node);return d}
let opened=new Set();
function update(){
 const manager=[...host.children].find(e=>e.querySelector('[data-road-manager]'));const garage=document.getElementById('career20-garage');const mechanic=garage&&[...garage.children].find(e=>e.querySelector('[data-road-mech]'));const sponsor=document.getElementById('team10Sponsor');if(!sponsor)return;
 const old=document.getElementById('staff429');if(old){opened=new Set([...old.querySelectorAll('details[open]')].map(d=>d.dataset.key));}
 const root=el('div');root.id='staff429';const x=state.road18||{},c=state.career10?.active,sp=state.career10?.sponsor;const active=sp&&sp.contractId===c?.id?sponsor10.find(s=>s.id===sp.id&&s.id!=='none'):null;const team=c?currentTeam10():null;
 const hero=el('header',null,'ss-hero');hero.append(el('small','GARAGE / PROFESSIONAL SUPPORT'),el('h2','Staff & Sponsors'),el('small',team?.name||'Pilota indipendente'));const credit=el('small','Foto illustrativa: Toyota Gazoo Racing · immagine fornita dall’utente');root.append(hero,credit);
 const stats=el('div',null,'ss-kpis');for(const [n,v] of [['Staff personale',Number(!!x.manager)+Number(!!x.mechanic)],['Meccanico / weekend',fmt(x.mechanic?.fee)],['Sponsor attivi',active?1:0]]){const b=el('div');b.append(el('small',n),el('strong',String(v)));stats.append(b)}root.append(stats);
 const support=el('div',null,'ss-card');support.append(heading('Supporto della squadra','shield'),line(team?.name||'Nessun team attivo',team?'Copertura riparazioni prevista: '+Math.round(Number(team.cover||0)*100)+'%':'Supporto personale a carico del pilota','shield'),el('small','I servizi tecnici dipendono dal contratto e dal regolamento. Nessuna autorizzazione al tuning aggiuntiva.'));root.append(support);
 const personal=el('div',null,'ss-card');personal.append(heading('Staff personale','users'),line(x.manager?.name||'Personal Manager',x.manager?'Manager attivo; compenso stagionale e commissioni':'Nessun manager assunto','case'),line(x.mechanic?.name||'Personal Mechanic',x.mechanic?fmt(x.mechanic.fee)+' per weekend disputato':'Nessun meccanico personale','wrench'));root.append(personal);
 const commercial=el('div',null,'ss-card ss-gold');commercial.append(heading('Commercial Partners','coin'));if(active){commercial.append(el('strong',active.name),el('small',active.description),line('Premio per gara',fmt(active.perRace),'coin'),line('Premi erogati',String(sp.racesPaid||0)+' / 6','case'));const p=el('progress');p.max=6;p.value=Number(sp.racesPaid||0);commercial.append(p,el('small','Premi nominali: '+fmt((sp.racesPaid||0)*active.perRace)));}else commercial.append(el('p','Nessuno sponsor attivo'));root.append(commercial);
 const market=el('div');if(manager)market.append(manager);else if(old?.querySelector('[data-road-manager]'))market.append(old.querySelector('[data-road-manager]').closest('.card'));if(mechanic)market.append(mechanic);else if(old?.querySelector('[data-road-mech]'))market.append(old.querySelector('[data-road-mech]').closest('.card'));if(team)market.prepend(el('p','Prima di assumere assistenza aggiuntiva, verifica i servizi gia inclusi nel contratto.','ss-note'));const sm=details('Staff Market','users',market);sm.dataset.key='staff';root.append(sm);
 const offers=details('Sponsor Market','coin',sponsor);offers.dataset.key='sponsor';root.append(offers);
 const history=el('div');const rows=(state.ledger||[]).filter(t=>/manager|meccanic|sponsor/i.test(JSON.stringify(t))).slice(-20).reverse();for(const t of rows)history.append(el('p',[t.label||t.description||t.reason||t.type||'Movimento',t.amount!=null?fmt(t.amount):''].filter(Boolean).join(' / ')));if(!rows.length)history.append(el('p','Nessun movimento registrato.'));const hd=details('Storico costi e sponsor','case',history);hd.dataset.key='history';root.append(hd);for(const d of root.querySelectorAll('details'))d.open=opened.has(d.dataset.key);
 old?.remove();host.prepend(root);
}
// Keep the original sponsor node inside its stable wrapper between renders.
const base=career20Arrange;career20Arrange=function(){const old=document.getElementById('staff429');if(old){opened=new Set([...old.querySelectorAll('details[open]')].map(d=>d.dataset.key));sponsorBox20.append(document.getElementById('team10Sponsor'));}base();update()};
update();
})();
