
const $=s=>document.querySelector(s),d=$('#panel'),key='dayx.kai.demo.v1';
let saved=[0,0,0],a;try{saved=JSON.parse(localStorage.getItem(key))||saved}catch{};if(!Array.isArray(saved)||saved.length!==3||!saved.every(n=>Number.isInteger(n)&&n>=0)||saved.reduce((x,y)=>x+y,0)>3)saved=[0,0,0];
function render(){let left=3-a.reduce((x,y)=>x+y,0);$('output').textContent=left+' / 3';$('address').innerHTML=['Здоровье','Точность','Удача'].map((s,i)=>'<article>'+s+' <strong>'+([100,12,6][i]+[10,1,1][i]*a[i])+'</strong><button aria-label="'+s+' плюс" '+(!left?'disabled':'')+' onclick="inc('+i+')">+</button></article><p>'+['+10 к запасу здоровья','+1 к точности стрельбы','+1 к шансу критического удара'][i]+'</p>').join('')}
function inc(i){if(a.reduce((x,y)=>x+y,0)<3)a[i]++;render();$('#state').textContent='Изменения ещё не применены'}
function show(){document.getElementById('state').textContent='Коснись солнца или осмотри землю';a=[...saved];render();d.hidden=false;window.scrollTo(0,0)}
$('#reset').onclick=()=>{a=[0,0,0];render();$('#state').textContent='Нажми «Применить», чтобы сохранить сброс'};$('#save').onclick=()=>{saved=[...a];try{localStorage.setItem(key,JSON.stringify(saved));$('#state').textContent='Сохранено в этом браузере'}catch{$('#state').textContent='Сохранено до закрытия страницы'}};
$('#sun').onclick=()=>{let night=d.classList.toggle('night');$('#sun').textContent=night?'☾':'☀';$('#state').textContent=night?'Сумерки. На западе ещё видна полоска света.':'Закат. Нагретые камни отдают тепло.'}
$('#trail').onclick=()=>{$('#state').textContent=d.classList.contains('night')?'В темноте следы теряются. Верни солнечный свет.':'Свежие следы койота ведут к холмам.'}
document.onkeydown=e=>{if(e.key=='Escape'&&!d.hidden)$('#close').click()}


function refresh() {
  const level = Number(new URLSearchParams(location.search).get('level'))
  $('#top small').textContent = 'УР. ' + (level || 4)
  show()
}
$('#close').onclick = () => parent.postMessage('dayx:resume',location.origin)
refresh()
