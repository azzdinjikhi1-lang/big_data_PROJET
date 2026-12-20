(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],C=window.CONFIG,D=window.DATA,fr=n=>n.toLocaleString('fr-FR');
$$('.cfg').forEach(e=>e.textContent=C[e.dataset.c]);
$$('.names').forEach(e=>e.innerHTML=C.team.map(t=>'<span>'+t+'</span>').join(''));$('.scene:nth-child(2) .stats b').classList.add('hero');
const ex=[['Encadré par',C.professor],['Filière',C.filiere],['Année universitaire',C.year]].filter(x=>x[1]&&x[1][0]!=='[');
$$('.welcome .extra').forEach(e=>e.innerHTML=ex.map(x=>x[0]+' : '+x[1]).join('<br>'));
const feed=$('#feed'),sc=$$('.scene'),chap=$('#chap'),LAST=sc.length-1;let cur=0;
sc.forEach((s,i)=>{const li=document.createElement('li');li.innerHTML='<span>'+s.dataset.t+(s.dataset.m?' · '+s.dataset.m:'')+'</span>';li.onclick=()=>go(i);chap.appendChild(li)});
function go(i){i=Math.max(0,Math.min(LAST,i));sc[i].scrollIntoView({behavior:'smooth'})}
$('#b-next').onclick=()=>go(cur+1);$('#b-prev').onclick=()=>go(cur-1);
$('#b-rs').onclick=()=>{sc.forEach(s=>s.classList.remove('in'));feed.scrollTo({top:0,behavior:'smooth'});stopEnd()};
$('#b-fs').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
addEventListener('keydown',e=>{if(['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();go(cur+1)}else if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();go(cur-1)}else if(e.key==='Home')go(0)});
feed.addEventListener('scroll',()=>{$('#prog').style.width=(feed.scrollTop/(feed.scrollHeight-feed.clientHeight)*100)+'%'});
function count(el){const t=+el.dataset.count,t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/2000);el.textContent=fr(Math.round(t*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)})(t0)}
/* ---------- Médias optionnels (chargés à la demande) ---------- */
function media(i){const f=C.media&&C.media[i];if(!f||sc[i]._m)return;sc[i]._m=1;const v=/\.(mp4|webm)$/i.test(f)?document.createElement('video'):new Image();v.className='sv';v.onerror=()=>v.remove();if(v.tagName==='VIDEO'){v.muted=v.loop=v.playsInline=true;v.autoplay=true}v.src=f;sc[i].prepend(v)}
/* ---------- Observateur de scènes ---------- */
const PRE={sunset:[[26,17,14],[148,63,43],[230,107,53],.62,.6],night:[[21,19,17],[40,30,26],[231,167,91],.7,.1],ash:[[21,19,17],[74,62,56],[155,149,142],.66,.25],amber:[[24,18,15],[100,64,40],[231,167,91],.64,.42],volc:[[21,19,17],[110,45,30],[230,107,53],.68,.38],rust:[[21,19,17],[73,48,39],[148,63,43],.66,.3],dawn:[[28,22,19],[120,80,52],[231,167,91],.6,.5],dusk:[[21,19,17],[60,44,38],[231,167,91],.72,.38]};
const MAP=['sunset','night','ash','amber','amber','volc','volc','volc','ash','ash','amber','rust','dawn','dusk'];
let tgt=JSON.parse(JSON.stringify(PRE.sunset)),now=JSON.parse(JSON.stringify(PRE.sunset)),gA=0;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const i=sc.indexOf(e.target);if(i!==cur||!e.target._seen){const was=cur;cur=i;document.body.dataset.s=i;document.body.classList.toggle('last',i===LAST);tgt=JSON.parse(JSON.stringify(PRE[MAP[i]]||PRE.ash));
 $$('li',chap).forEach((l,j)=>l.classList.toggle('on',j===i));
 cv.animate(i===LAST?[{transform:'scale(1.22)'},{transform:'scale(1)'}]:i%2?[{transform:'scale(1)'},{transform:'scale(1.1)'}]:[{transform:'scale(1.1)'},{transform:'scale(1)'}],{duration:i===LAST?16000:7000,easing:'ease-out',fill:'forwards'});
 if(i===LAST)startEnd();else stopEnd();media(i);if(i>0)sfx(i)}
 e.target._seen=1;if(!e.target.classList.contains('in')){e.target.classList.add('in');$$('[data-count]',e.target).forEach(count);if(e.target._init)e.target._init()}}),{threshold:.5});
/* ---------- Grain ---------- */
(function(){const n=document.createElement('canvas');n.width=n.height=160;const x=n.getContext('2d'),im=x.createImageData(160,160);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}x.putImageData(im,0,0);$('#grain').style.backgroundImage='url('+n.toDataURL()+')'})();
/* ---------- Paysage documentaire procédural + globe de données ---------- */
const cv=$('#bg'),g=cv.getContext('2d');let W,H;const Q=.75;function rs(){W=cv.width=innerWidth*Q;H=cv.height=innerHeight*Q}rs();addEventListener('resize',rs);
const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),rgb=(c,a=1)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
function lerpP(){for(let i=0;i<3;i++)now[i]=mix(now[i],tgt[i],.04);now[3]+=(tgt[3]-now[3])*.04;now[4]+=(tgt[4]-now[4])*.04}
function ridge(i,t,sy){const col=mix(now[1],[21,19,17],[.3,.52,.74,.92][i]),base=H*(now[3]+.015+i*.075),amp=H*(.05+i*.028),off=t*.012*(i+1)+sy*.06*(i+1),p=i*1.7;g.fillStyle=rgb(col);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=5){const u=(x+off)/W*6.28;const y=base-amp*(.5+.5*(Math.sin(u*(1.1+i*.3)+p)+.55*Math.sin(u*(2.9+i)+p*2)+.28*Math.sin(u*(7.3+i*2)+p*3)));g.lineTo(x,y)}g.lineTo(W,H);g.fill()}
function smoke(t,a){for(let k=0;k<5;k++){const x=W*(((k*.27+t*.000018*(k+1))%1.4)-.2),y=H*(now[3]-.02+(k%3)*.05),r=W*(.28+.05*k);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgb(mix([155,149,142],now[2],.25),a));gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,W,H)}}
function globe(t,al){const R=Math.min(W,H)*.4,cx=W*.7,cy=H*.5,l0=t*.012;g.globalAlpha=al;const gr=g.createRadialGradient(cx-R*.3,cy-R*.3,R*.1,cx,cy,R);gr.addColorStop(0,'#2a1d17');gr.addColorStop(1,'#100d0b');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();g.strokeStyle='rgba(155,149,142,.5)';g.lineWidth=1.5;g.stroke();
 g.strokeStyle='rgba(233,224,212,.5)';g.lineWidth=1;D.land.forEach(r=>{g.beginPath();let on=false;for(const c of r){const p=proj(c[0],c[1],l0,R,cx,cy);if(p){on?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);on=true}else on=false}g.stroke()});
 g.fillStyle='rgba(230,107,53,.8)';D.strong.forEach((q,i)=>{const p=proj(q[1],q[0],l0,R,cx,cy);if(!p)return;g.beginPath();g.arc(p[0],p[1],(q[2]-5)*.95*(1+(q[2]>=8?.4*Math.sin(t*.005+i):0)),0,7);g.fill()});g.globalAlpha=1}
const rad=Math.PI/180;function proj(lon,lat,l0,R,cx,cy){const p=lat*rad,l=(lon-l0)*rad,c=Math.cos(p)*Math.cos(l);return c<0?null:[cx+R*Math.cos(p)*Math.sin(l),cy-R*Math.sin(p),c]}
let lt=0;function frame(t){requestAnimationFrame(frame);if(t-lt<33)return;lt=t;lerpP();const sy=feed.scrollTop;
 const gr=g.createLinearGradient(0,0,0,H*now[3]+H*.1);gr.addColorStop(0,rgb(now[0]));gr.addColorStop(1,rgb(now[1]));g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gl=g.createRadialGradient(W*.55,H*now[3],0,W*.55,H*now[3],W*.55);gl.addColorStop(0,rgb(now[2],now[4]));gl.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gl;g.fillRect(0,0,W,H);
 ridge(0,t,sy);smoke(t,.1);ridge(1,t,sy);ridge(2,t,sy);smoke(t,.07);ridge(3,t,sy);
 gA+=((cur===1?1:0)-gA)*.06;if(gA>.02)globe(t,gA);
 if(cur===0)wave($('#wave0'),t,{amp:.35,burst:true});if(cur===1)wave($('#wave'),t,{amp:1,burst:true});if(cur===LAST)endWave(t)}
requestAnimationFrame(frame);
/* ---------- Sismogrammes (illustrations) ---------- */
function wave(c,t,o){const w=c.width=c.clientWidth,h=c.height=c.clientHeight,x=c.getContext('2d');x.strokeStyle='rgba(233,224,212,.9)';x.lineWidth=1.6;x.beginPath();for(let i=0;i<w;i++){const k=i/w,env=o.burst?Math.exp(-Math.pow((k-((t*.00018)%1.3))*7,2)):0;const y=h/2+Math.sin(i*.35+t*.01)*(1+h*.4*o.amp*env)*Math.sin(i*.05)+Math.sin(i*1.7)*1.3;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}
let e0=0;function startEnd(){e0=performance.now()}function stopEnd(){e0=0}
function endWave(t){const c=$('#wave9'),w=c.width=c.clientWidth,h=c.height=c.clientHeight,x=c.getContext('2d'),k=Math.max(0,1-(performance.now()-e0)/14000);x.strokeStyle='rgba(231,167,91,.9)';x.lineWidth=1.6;x.beginPath();for(let i=0;i<w;i++){const y=h/2+Math.sin(i*.3+t*.008)*h*.4*k*k*(.6+.4*Math.sin(i*.04+t*.001))+Math.sin(i*1.7)*1.2*k;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}
/* ---------- Voyage d'un séisme ---------- */
const T=D.tohoku;$('#rec').innerHTML=['time','latitude','longitude','depth','mag','magType','place','type','id'].map(k=>`<div><b>${k}</b>${T[k]}${k==='depth'?' km':''}</div>`).join('');
/* ---------- Architecture ---------- */
$('#flow').innerHTML=[['API USGS','Catalogue FDSN · Python'],['HDFS','Stockage distribué'],['Spark','Spark SQL · Parquet'],['PostgreSQL','Tables de résultats'],['Superset','Dashboard']].map((n,i)=>(i?'<div class="fa"></div>':'')+`<div class="fn"><b>${n[0]}</b>${n[1]}</div>`).join('');
/* ---------- HDFS : 3 blocs logiques, 3 répliques chacun ---------- */
let dead=[false,false,false];
$('#nn').innerHTML='<b>NameNode</b> · registre : seismes.csv → Bloc 1, Bloc 2, Bloc 3 → DataNode 1, 2, 3';
function dn(anim){const own=[['1','2','3'],['1','2','3'],['1','2','3']];$('#dn').innerHTML=own.map((b,i)=>`<div class="dnode ${dead[i]?'dead':''}" data-i="${i}"><b>DataNode ${i+1}${dead[i]?' · HORS LIGNE':''}</b>${b.map((x,j)=>`<span class="blk" style="${anim?`--d:${(i*3+j)*.18}s`:'animation:none'}">Bloc ${x} · ${x==='3'?'~20':'32'} Mo</span>`).join('')}</div>`).join('');
 const lost=['1','2','3'].filter(x=>!own.some((b,i)=>!dead[i]&&b.includes(x)));const up=dead.filter(d=>!d).length;$('#hs').innerHTML=lost.length?`<span class="bad">Bloc ${lost.join(', ')} perdu : fichier incomplet</span>`:`<span class="ok">${up} DataNode${up>1?'s':''} en ligne : les 3 blocs restent lisibles</span>`;
 $$('.dnode').forEach(e=>e.onclick=()=>{dead[+e.dataset.i]=!dead[+e.dataset.i];dn(false)})}
dn(false);$('#dn').closest('.scene')._init=()=>dn(true);
$$('.stp li').forEach((l,i)=>l.style.setProperty('--i',i));
/* ---------- Spark ---------- */
const bar=(a,b,max,unit='')=>`<div class="bar"><span>${a}</span><i data-w="${b/max*100}"></i><span>${fr(b)}${unit}</span></div>`;
$('#rm').innerHTML=[['mining explosion',2815],['explosion',749],['ice quake',143],['autres types (other event 112, volcanic eruption 74…)',313]].map(x=>bar(x[0],x[1],2815)).join('');
const spk=$('#rm').closest('.scene');spk._init=()=>$$('.bar i',spk).forEach(i=>i.style.width=i.dataset.w+'%');
/* ---------- PostgreSQL ---------- */
$('#tbls').innerHTML=[['kpi_global','Chiffres clés : total, magnitude moyenne et maximale'],['seismes_par_annee','Évolution de l\'activité par année'],['seismes_par_mois','Évolution mensuelle'],['seismes_par_region','Régions les plus actives'],['seismes_par_lieu','Villes ou zones les plus proches'],['seismes_par_categorie','Répartition par force, de Faible à Majeur'],['mag_par_profondeur','Lien entre magnitude et profondeur'],['seismes_forts','Séismes de magnitude 6 et plus (carte)']].map(t=>`<div class="pan"><b>${t[0]}</b>${t[1]}</div>`).join('');
/* ---------- Superset ---------- */
$('#open').href=C.supersetUrl;const im=$('#shot');im.onload=()=>{im.style.display='block';$('#shotph').style.display='none'};im.src=C.supersetScreenshot;
/* ---------- Découvertes ---------- */
const Y=[24934,23088,19739,20398,28407,26778,25040,22618,41196,26486,32037,28607,26670,27039,24954,29080,24884];
const cols=(labs,vals,max,pk,pt,fmt=fr)=>`<div class="cols">${labs.map((l,i)=>`<div class="${i===pk?'pk':''} ${i===pt?'pt':''}"><span>${fmt(vals[i])}</span><i data-h="${vals[i]/max*100}"></i><span>${l}</span></div>`).join('')}</div>`;
const rows=(l,v,mx)=>l.map((x,i)=>bar(x,v[i],mx)).join('');
const TABS={
'Par année':[()=>cols(Y.map((_,i)=>2010+i),Y,41196,8,16,n=>Math.round(n/1000)+'k'),'Pic en 2018 : 41 196 séismes, l\'année la plus active. 2026 (24 884) est incomplet : les données s\'arrêtent au 31 octobre. Magnitude maximale 9,1 en 2011.'],
'Régions':[()=>rows(['Alaska','Indonésie','Porto Rico','Hawaï','Japon','CA (Californie)','Chili','Papouasie-N.-Guinée','Philippines','Russie'],[90159,26774,24180,18717,18648,15036,12713,12497,11816,10832],90159),'L\'Alaska compte 90 159 séismes, soit environ 20 % du total. Alaska, Porto Rico, Hawaï et la Californie ont surtout de petits séismes, en partie grâce à des réseaux de capteurs denses. Limite : « CA » et « California » sont comptés séparément ; la normalisation des régions est un travail futur.'],
'Magnitude':[()=>cols(['Faible <3','Mineur 3–4','Léger 4–5','Modéré 5–6','Fort 6–7','Majeur ≥7'],[124275,73883,222844,28542,2154,257],222844,2,5),'93 % des séismes ont une magnitude inférieure à 5. Seuls 257 atteignent 7 ou plus.'],
'Profondeur':[()=>cols(['Superficiel <70 km','Intermédiaire 70–300','Profond >300 km'],[3.76,4.02,4.41],5,-1,-1,n=>String(n).replace('.',',')),'80 % des séismes sont superficiels. La magnitude moyenne augmente avec la profondeur : c\'est une corrélation observée, pas une preuve de causalité. Hypothèse (non démontrée) : les petits séismes profonds sont moins bien détectés.'],
'Les plus forts':[()=>`<table><tr><th>Date</th><th>Séisme</th><th>Magnitude</th><th>Prof. (km)</th></tr>${[['2011-03-11','Tohoku, Japon','9,1','29'],['2010-02-27','Maule, Chili','8,8','22,9'],['2025-07-29','Kamtchatka, Russie','8,8','35'],['2012-04-11','Bassin de Wharton (océan Indien)','8,6','20'],['2013-05-24','Mer d\'Okhotsk','8,3','598,1'],['2015-09-16','Illapel, Chili','8,3','22,4']].map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</table>`,'Tohoku (9,1, 11 mars 2011) est le plus fort du jeu de données. Okhotsk (2013) s\'est produit à 598 km de profondeur : rare mais puissant.'],
'Carte M ≥ 6':[()=>'<canvas id="map"></canvas>','2 411 séismes de magnitude ≥ 6 (coordonnées réelles du CSV). Les alignements dessinent les grandes zones sismiques, comme le nuage longitude-latitude du dashboard.']};
const tb=$('#tabs');Object.keys(TABS).forEach((k,i)=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>{$$('button',tb).forEach(x=>x.classList.toggle('on',x===b));$('#chart').innerHTML=TABS[k][0]();$('#ins').textContent=TABS[k][1];
 requestAnimationFrame(()=>{$$('#chart [data-h]').forEach(e=>e.style.height=e.dataset.h+'%');$$('#chart .bar i').forEach(e=>e.style.width=e.dataset.w+'%');if(k==='Carte M ≥ 6')map()})};tb.appendChild(b);if(!i)b.classList.add('on')});
function map(){const c=$('#map');c.width=c.clientWidth;c.height=c.clientHeight;const x=c.getContext('2d'),X=l=>(l+180)/360*c.width,Yy=a=>(90-a)/180*c.height;x.strokeStyle='rgba(244,240,232,.5)';D.land.forEach(r=>{x.beginPath();r.forEach((p,i)=>i?x.lineTo(X(p[0]),Yy(p[1])):x.moveTo(X(p[0]),Yy(p[1])));x.stroke()});x.fillStyle='rgba(244,163,64,.7)';D.strong.forEach(q=>{x.beginPath();x.arc(X(q[1]),Yy(q[0]),(q[2]-5)*1.2,0,7);x.fill()})}
$('#chart').closest('.scene')._init=()=>$$('button',tb)[0].click();
/* ---------- Difficultés ---------- */
$('#diff').innerHTML=[['Mémoire Windows saturée','HDFS, Spark, PostgreSQL et Superset lancés ensemble.','Arrêt temporaire de HDFS et Spark pendant la création du dashboard.','Un cluster complet consomme beaucoup de RAM sur un seul PC.'],['Données HDFS perdues','Pas de volume Docker : le contenu disparaît avec les conteneurs.','Renvoi du CSV et nouveau nettoyage. Volumes persistants à ajouter.','Sans persistance, un conteneur supprimé efface les données.'],['Drivers manquants','Spark et Superset sans connecteur PostgreSQL.','Driver JDBC côté Spark, psycopg2 côté Superset.','Chaque maillon doit savoir parler à la base.'],['Régions en doublon','« CA » et « California » comptés séparément.','Normalisation prévue dans une version suivante.','Une agrégation fausse si les libellés sont incohérents.']].map(d=>`<div class="pan"><h3 class="coral">${d[0]}</h3><b>Cause</b><br>${d[1]}<br><b>Solution</b><br>${d[2]}<br><b class="cy">Pourquoi c'est important</b><br>${d[3]}</div>`).join('');
/* ---------- Son (optionnel, après interaction) ---------- */

/* ---------- Son optionnel : nappes instrumentales + grondements sismiques synthétisés ---------- */
let ac=null,on=false,mg,timer,step=0;const CH=[[110,164.8,220,261.6],[87.3,130.8,174.6,220],[130.8,196,261.6,329.6],[98,146.8,196,246.9]];
function pad(){if(!on)return;const n=ac.currentTime,notes=CH[step++%4];notes.forEach((f,k)=>{[-4,4].forEach(d=>{const o=ac.createOscillator(),l=ac.createBiquadFilter(),gn=ac.createGain();o.type=k?'triangle':'sawtooth';o.frequency.value=f;o.detune.value=d;l.type='lowpass';l.frequency.value=520;gn.gain.setValueAtTime(0,n);gn.gain.linearRampToValueAtTime(.05,n+2.5);gn.gain.linearRampToValueAtTime(0,n+9);o.connect(l).connect(gn).connect(mg);o.start(n);o.stop(n+9.2)})})}
function setSound(v){if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);const o=ac.createOscillator(),gn=ac.createGain();o.frequency.value=48;gn.gain.value=.12;o.connect(gn).connect(mg);o.start()}
 on=v;ac.resume();mg.gain.setTargetAtTime(on?.55:0,ac.currentTime,.6);$('#b-snd').textContent=on?'🔊':'🔇';clearInterval(timer);if(on){pad();timer=setInterval(pad,8000)}}
function sfx(i){if(!on||!ac)return;const n=ac.currentTime,len=ac.sampleRate*1.6,b=ac.createBuffer(1,len,ac.sampleRate),d=b.getChannelData(0);for(let k=0;k<len;k++)d[k]=(Math.random()*2-1)*Math.pow(1-k/len,2);const s=ac.createBufferSource(),l=ac.createBiquadFilter(),gn=ac.createGain();s.buffer=b;l.type='lowpass';l.frequency.value=140;gn.gain.value=.5;s.connect(l).connect(gn).connect(mg);s.start(n)}
$('#b-snd').onclick=()=>setSound(!on);
$('#start').onclick=()=>{setSound(true);go(1)};
sc.forEach(s=>io.observe(s));
})();
