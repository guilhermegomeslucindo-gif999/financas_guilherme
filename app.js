{
const $=i=>document.getElementById(i), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const P={home:'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',chart:'M4 20V11M10 20V4M16 20v-7M21 20H3',list:'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',box:'M3 9l2-5h14l2 5M3 9v11h18V9H3M12 4v5M9 13h6',plus:'M12 5v14M5 12h14',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M12 9a3 3 0 100 6 3 3 0 000-6',off:'M3 3l18 18M6 6.500C3.500 8.300 2 12 2 12s4 7 10 7c1.800 0 3.400-.6 4.800-1.400M10 5.200C16 4 22 12 22 12s-1 1.800-2.700 3.500',gear:'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',x:'M6 6l12 12M18 6L6 18',edit:'M4 20l1-5L16 4l4 4L9 19l-5 1',
cart:'M3 4h2l2.500 11h10L20 7H6M9 20h.01M16 20h.01',car:'M4 16v-4l2-5h12l2 5v4H4M4 12h16M7 16v2M17 16v2',fork:'M7 3v7M4 3v5a3 3 0 006 0V3M7 11v10M17 21V3c-3 1-4 5-4 9h4',house:'M3 11l9-8 9 8M5 10v10h14V10',bill:'M6 3h12v18l-3-2-3 2-3-2-3 2V3M9 8h6M9 12h6',heart:'M12 20S3 14 3 8.500A4.500 4.500 0 0112 7a4.500 4.500 0 019 1.500C21 14 12 20 12 20',ball:'M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200L12 17l-5.600 3 1.300-6.200L3 9.500l6.300-.7L12 3',bag:'M5 8h14l1 13H4L5 8M9 8V6a3 3 0 016 0v2',play:'M3 5h18v14H3V5M10 9l5 3-5 3V9',book:'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1V5M12 6v14',fuel:'M4 21V4h9v17M3 21h11M7 8h3M13 11h3v6a2 2 0 004 0V9l-3-3',tag:'M3 12V4h8l10 10-8 8L3 12M7.500 8h.01',card:'M3 6h18v13H3V6M3 10h18M7 15h4',cal:'M4 6h16v15H4V6M4 11h16M8 3v5M16 3v5M9 16l2 2 4-4',ask:'M4 5h16v11H11l-5 4v-4H4V5M8 9h8M8 12h5',ok:'M5 12l5 5L20 6',al:'M12 4v10M12 19h.01',mic:'M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3M5 11a7 7 0 0014 0M12 18v3',in:'M12 4v13M6 11l6 6 6-6M4 21h16'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]||P.tag}"/></svg>`;
const DEF=[['mercado','Supermercado','cart',/mercad|feira|hortifruti|acougue|padaria/],['uber','Uber','car',/uber|\b99\b|taxi|corrida/],['comida','Comida','fork',/comida|almoc|jant|lanch|ifood|restaurante|pizza|hamburg|cafe|acai/],['casa','Casa','house',/aluguel|condominio|moveis|\bcasa\b/],['contas','Contas','bill',/\bcontas?\b|luz|agua|internet|celular|boleto|energia/],['combustivel','Combustível','fuel',/gasolina|combustivel|posto|etanol/],['saude','Saúde','heart',/farmacia|remedio|medic|dentista|academia|saude/],['lazer','Lazer','ball',/lazer|cinema|show|bar\b|cerveja|viagem|festa/],['compras','Compras','bag',/roupa|tenis|shopping|shopee|amazon|compras/],['assinaturas','Assinaturas','play',/netflix|spotify|assinatura/],['estudo','Estudo','book',/curso|livro|faculdade|escola|estudo/],['outros','Outros','tag',/outros/]];
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* datas e dinheiro */
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dt=s=>{const [y,m,d]=s.split('-');return new Date(+y,m-1,+d)}, add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)}, today=()=>iso(new Date());
const df=(s,o)=>dt(s).toLocaleDateString('pt-BR',o);
const valid=s=>/^\d{4}-\d\d-\d\d$/.test(s)&&iso(dt(s))===s;
let hide=false;try{hide=localStorage.getItem('fin-hide')==='1'}catch{}
const raw=c=>(c/100).toLocaleString('pt-BR',{minimumFractionDigits:c%100?2:0,maximumFractionDigits:2});
const R=c=>hide?'R$ ••••':(c<0?'−':'')+'R$ '+raw(Math.abs(c));
function cents(s){s=String(s).replace(/[^\d.,]/g,'').replace(/[.,]+$/,'');if(!s)return 0;
 if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
 const n=Math.round(parseFloat(s)*100);return n>0&&n<1e11?n:0}

/* estado */
let cfg={},rows=new Map(),ready=false,view='inicio',cod='',making=false,aberto={};
const dr={k:'out',g:'',b:'',p:'',bk:''}, per={m:'mes',r:today(),a:add(today(),-30),b:today()}, fl={k:'',g:'',n:150};
let ser='out',pick=null;
const tags=()=>{const c=cfg.tags||{},o=DEF.map(([id,n,i])=>({id,n,i,...(c[id]||{})}));for(const id in c)if(c[id]&&!DEF.some(d=>d[0]===id))o.push({id,i:'tag',...c[id]});return o};
/* bancos e forma de pagamento: p = 'd' débito, 'c' crédito; fat = pagamento da fatura do cartão */
const BK=[['nubank','Nubank'],['bradesco','Bradesco'],['c6','C6'],['inter','Inter']],bkN=id=>BK.find(b=>b[0]===id)?.[1]||'';
const payN=t=>t.fat?'Fatura '+bkN(t.bk):t.p?(t.p==='c'?'Crédito ':'Débito ')+bkN(t.bk):'';
const inBank=s=>BK.find(b=>new RegExp('\\b'+b[0]+'\\b').test(norm(s)))?.[0]||'';
try{const [p,b]=(localStorage.getItem('fin-pay')||'').split(':');if((p==='c'||p==='d')&&bkN(b)){dr.p=p;dr.bk=b}}catch{}
const tag=id=>id==='fatura'?{n:'Fatura do cartão',i:'card'}:tags().find(t=>t.id===id)||{n:'Sem tag',i:'tag'};
const boxes=()=>Object.entries(cfg.boxes||{}).filter(e=>e[1]).map(([id,b])=>({id,...b})).sort((a,b)=>(a.c||0)-(b.c||0));
let memoT=null;
function txs(){if(memoT)return memoT;const o=[],bx=cfg.boxes||{};
 for(const [id,r] of rows)if(r.tipo==='registro'){const t=r.dados;if(t&&valid(t.d)&&t.v>0&&(!t.b||bx[t.b]))o.push({...t,id})}
 o.sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:(b.c||0)-(a.c||0));
 /* s = quanto conta como gasto. Compra no crédito conta no dia da compra; a fatura só soma o que ainda não tinha sido anotado */
 aberto={};for(let i=o.length-1;i>=0;i--){const t=o[i];t.s=t.v;if(t.k==='out'){if(t.fat){const c=Math.min(aberto[t.bk]||0,t.v);aberto[t.bk]=(aberto[t.bk]||0)-c;t.s=t.v-c}else if(t.p==='c')aberto[t.bk]=(aberto[t.bk]||0)+t.v}}
 return memoT=o}
const sum=(l,k)=>l.reduce((s,t)=>s+(t.k===k?t.s:0),0), btw=(a,b)=>txs().filter(t=>t.d>=a&&t.d<=b);
const net=()=>txs().reduce((s,t)=>s+(t.x?0:t.k==='in'?t.v:t.k==='out'?(t.p==='c'?0:-t.v):t.k==='save'?-t.v:t.v),0);
const boxBal=id=>txs().reduce((s,t)=>t.b!==id?s:s+(t.k==='save'?t.v:-t.v),0);
const saved=()=>boxes().reduce((s,b)=>s+boxBal(b.id),0);
const wk=s=>add(s,-((dt(s).getDay()+6)%7)), mo=s=>s.slice(0,8)+'01', moEnd=s=>{const d=dt(s);return iso(new Date(d.getFullYear(),d.getMonth()+1,0))};

/* gravação: cada registro, tag, caixinha e ajuste é uma linha da tabela "financas" no Supabase */
let q=Promise.resolve(),ver=0;
function rebuild(){const c={tags:{},boxes:{}};for(const [id,r] of rows){if(r.tipo==='tag')c.tags[id.slice(4)]=r.dados;if(r.tipo==='caixinha')c.boxes[id.slice(4)]=r.dados;if(r.tipo==='ajuste')c[id.slice(4)]=r.dados.v}cfg=c;memoT=null}
class Trava extends Error{constructor(s){super();this.espera=s;this.code='trava'}}
async function rpc(fn,corpo,codigo=cod){const c=window.FINANCAS;
 const r=await fetch(c.url+'/rest/v1/rpc/'+fn,{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json',apikey:c.chave},body:JSON.stringify({p_codigo:codigo,...corpo}),signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw new Error('http '+r.status);const d=await r.json();if(!d.ok)throw new Trava(d.espera||0);return d}
async function send(set,del){if(!cod||!ready)throw{code:'offline'};
 await rpc('financas_gravar',{p_linhas:set.map(([id,tipo,dados])=>({id,tipo,dados})),p_apagar:del});
 for(const [id,tipo,dados] of set)rows.set(id,{tipo,dados});for(const id of del)rows.delete(id);rebuild();draw();drawForm()}
function write(set,del=[]){const p=q.then(async()=>{ver++;try{await send(set,del)}finally{ver++}});q=p.catch(()=>{});return p}
const putTx=(id,t)=>write([[id,'registro',t]]);
const delTx=id=>write([],[id]);
function putCfg(o){const set=[],del=[];for(const [k,pre,tipo] of [['tags','tag:','tag'],['boxes','box:','caixinha']])for(const [id,v] of Object.entries(o[k]||{}))v?set.push([pre+id,tipo,v]):del.push(pre+id);
 for(const k of ['open','lim'])if(k in o)set.push(['cfg:'+k,'ajuste',{v:o[k]}]);return write(set,del)}
const strip=t=>({k:t.k,v:t.v,d:t.d,c:t.c||Date.now(),g:t.g||'',n:t.n||'',b:t.b||'',x:!!t.x,p:t.fat?'':t.p||'',bk:t.p||t.fat?t.bk||'':'',fat:!!t.fat});
const fail=e=>e?.code==='trava'?'O código não foi aceito. Feche e abra o painel de novo.':e?.code==='offline'?'Ainda sem conexão com os seus dados. Tente de novo em instantes.':'Não consegui salvar. Confira a internet e tente de novo.';
let tt;function toast(m,undo){const t=$('toast'),b=t.lastElementChild;t.firstElementChild.textContent=m;b.hidden=!undo;b.onclick=async()=>{t.hidden=true;try{await undo()}catch(e){toast(fail(e))}};t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,undo?7000:4500)}

/* anotar */
const KS=[['out','Gastei'],['in','Ganhei'],['save','Guardei']];
const seg=(el,o,v,f)=>{el.innerHTML=o.map(([k,n])=>`<button type="button" data-v="${k}" aria-pressed="${k===v}">${n}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(b)f(b.dataset.v)}};
function drawForm(){const nt=$('nt')?.value||'',foc=document.activeElement?.id==='nt';
 seg($('kinds'),KS,dr.k,v=>{dr.k=v;$('err').hidden=true;drawForm()});
 const it=dr.k==='out'?tags().filter(t=>!t.off):dr.k==='save'?boxes().map(b=>({...b,i:'box'})):[];
 const cur=dr.k==='out'?dr.g:dr.b;
 $('chips').hidden=dr.k==='in';
 $('chips').innerHTML=it.map(t=>`<button type="button" data-id="${esc(t.id)}" aria-pressed="${t.id===cur}">${ic(t.i)}${esc(t.n)}</button>`).join('')+(making&&dr.k==='out'?`<div class="mk"><input id="nt" maxlength="24" placeholder="Nome da nova tag" aria-label="Nome da nova tag" value="${esc(nt)}" enterkeyhint="done"><button type="button" class="ok" data-mk>Criar</button><button type="button" class="x" data-no aria-label="Cancelar">${ic('x')}</button></div>`:`<button type="button" class="new" data-new>${ic('plus')}${dr.k==='out'?'Criar tag':'Nova caixinha'}</button>`);
 $('memo').placeholder=dr.k==='in'?'De onde veio? Presente, salário…':'Detalhe (opcional)';
 if(foc)$('nt')?.focus();
 $('pay').hidden=dr.k!=='out';$('pb').hidden=!dr.p;
 seg($('pk'),[['d','Débito'],['c','Crédito']],dr.p,v=>{dr.p=dr.p===v?'':v;$('err').hidden=true;drawForm()});
 $('pb').innerHTML=BK.map(([id,n])=>`<button type="button" data-k="${id}" aria-pressed="${id===dr.bk}">${n}</button>`).join('');
}
$('pb').onclick=e=>{const b=e.target.closest('[data-k]');if(b){dr.bk=b.dataset.k;$('err').hidden=true;drawForm()}};
async function mkTag(){const n=$('nt').value.trim();if(!n)return bad('Dê um nome para a tag.',$('nt'));
 const old=tags().find(t=>norm(t.n)===norm(n));$('err').hidden=true;
 if(old&&!old.off){dr.g=old.id;making=false;return drawForm()}
 const id=old?.id||uid(),b=$('chips').querySelector('[data-mk]');b.disabled=true;
 try{await putCfg({tags:{[id]:{n:old?.n||n,lim:old?.lim||0,off:false}}});dr.g=id;making=false;drawForm()}catch(e){b.disabled=false;bad(fail(e))}}
$('chips').onkeydown=e=>{if(e.target.id==='nt'){if(e.key==='Enter'){e.preventDefault();mkTag()}if(e.key==='Escape'){making=false;drawForm()}}};
$('chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('new' in b.dataset){if(dr.k!=='out')return boxDlg();making=true;drawForm();$('nt').focus();return}
 if('mk' in b.dataset)return mkTag();if('no' in b.dataset){making=false;return drawForm()}
 dr[dr.k==='out'?'g':'b']=b.dataset.id;$('err').hidden=true;for(const x of $('chips').children)x.setAttribute('aria-pressed',x===b)};
$('day').onchange=()=>{$('odate').hidden=$('day').value!=='2';if($('day').value==='2'&&!$('odate').value)$('odate').value=add(today(),-2)};
const bad=(m,el)=>{$('err').textContent=m;$('err').hidden=false;el?.focus()};
$('form').onsubmit=async e=>{e.preventDefault();$('err').hidden=true;
 const v=cents($('amt').value),D=$('day').value,d=D==='0'?today():D==='1'?add(today(),-1):$('odate').value;
 if(!v)return bad('Digite o valor primeiro.',$('amt'));
 if(!valid(d))return bad('Escolha a data.',$('odate'));
 if(dr.k==='out'&&!dr.g)return bad('Escolha uma tag.');
 if(dr.k==='out'&&dr.p&&!dr.bk)return bad(dr.p==='c'?'Escolha o banco do cartão de crédito.':'Escolha o banco do débito.');
 if(dr.k==='save'&&!dr.b)return bad(boxes().length?'Escolha a caixinha.':'Crie uma caixinha para guardar.');
 const t=strip({k:dr.k,v,d,g:dr.k==='out'?dr.g:'',b:dr.k==='save'?dr.b:'',n:$('memo').value.trim(),...(dr.k==='out'?{p:dr.p,bk:dr.bk}:{})}),id=uid();
 if(t.k==='out')try{localStorage.setItem('fin-pay',t.p?t.p+':'+t.bk:'')}catch{}
 $('go').disabled=true;$('go').textContent='Salvando…';
 try{await putTx(id,t);
  $('amt').value=$('memo').value=$('say').value='';$('day').value='0';$('odate').hidden=true;$('odate').value='';dr.g=dr.b='';dr.k='out';drawForm();document.activeElement?.blur();
  let m=t.k==='out'?`${R(v)} em ${tag(t.g).n}${t.p?', '+payN(t).toLowerCase().replace(/ (.)/,(_,c)=>' '+c.toUpperCase()):''}.`:t.k==='in'?`Entrou ${R(v)}.`:`${R(v)} guardados.`;
  const lim=t.k==='out'&&tag(t.g).lim;if(lim&&t.d.slice(0,7)===today().slice(0,7)){const l=btw(mo(today()),moEnd(today())),s=l.filter(x=>x.g===t.g&&x.k==='out'&&x.id!==id).reduce((a,x)=>a+x.s,0)+v;m+=s>lim?` Passou ${R(s-lim)} do limite do mês.`:` Restam ${R(lim-s)} no mês.`}
  toast(m,()=>delTx(id,d));
 }catch(x){bad(fail(x))}
 $('go').disabled=false;$('go').textContent='Pronto'};
$('say').oninput=()=>{const s=norm($('say').value),m=s.match(/(\d[\d.,]*)(\s*mil\b)?(?:\s*(?:reais|real|conto|contos))?(?:\s+e\s+(\d{1,2})(?:\s+centavos)?\b)?/);if(!m)return;
 let v=cents(m[1])*(m[2]?1000:1)+(m[3]?+m[3]:0);if(!v)return;
 dr.k=/ganh|receb|entrou|caiu/.test(s)?'in':/guard|junt|poup/.test(s)?'save':'out';
 $('amt').value=raw(v);
 const rest=$('say').value.normalize('NFC').slice(0),after=rest.slice(m.index+m[0].length).replace(/\s*(?:(?:no|na|com|pelo|em)\s+)?(?:cart[aã]o\s+(?:de\s+)?)?(?:cr[eé]dito|d[eé]bito)(?:\s+(?:(?:do|da|no|na)\s+)?(?:nubank|bradesco|c6|inter)(?:\s+bank)?)?/i,'').replace(/^[\s,.]*(?:(?:no|na|nos|nas|de|do|da|em|com|pra|pro|para|o|a|um|uma)\s+)*/i,'').replace(/[.\s]+$/,'');
 $('memo').value=after?after[0].toUpperCase()+after.slice(1):'';
 if(dr.k==='out'){const T=tags().filter(t=>!t.off),h=T.find(t=>norm(t.n).length>2&&s.includes(norm(t.n)))||T.find(t=>DEF.find(d=>d[0]===t.id)?.[3].test(s));dr.g=h?h.id:'';if(h&&norm(h.n).includes(norm(after)))$('memo').value=''}
 if(dr.k==='save'){const h=boxes().find(b=>s.includes(norm(b.n)));dr.b=h?h.id:'';if(h)$('memo').value=''}
 if(dr.k==='out'){if(/credito/.test(s))dr.p='c';else if(/debito/.test(s))dr.p='d';if(/credito|debito/.test(s))dr.bk=inBank(s)||dr.bk}
 $('err').hidden=true;drawForm()};
$('say').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('say').blur();$('go').focus()}};

/* linhas */
const line=(t,day)=>{const b=t.b&&boxes().find(x=>x.id===t.b)?.n,n=t.fat?payN(t):t.k==='out'?tag(t.g).n:t.k==='in'?(t.n||'Ganho'):t.k==='save'?'Guardado em '+b:'Retirado de '+b;
 const s=[day&&(t.d===today()?'Hoje':t.d===add(today(),-1)?'Ontem':df(t.d,{day:'numeric',month:'short'})),t.k==='in'?'Ganho':t.n,!t.fat&&payN(t),t.fat&&t.s<t.v&&R(t.v-t.s)+' já anotado nas compras',t.x&&'fora do saldo'].filter(Boolean).join(', ');
 return `<button class="tx" data-tx="${esc(t.id)}">${ic(t.k==='out'?tag(t.g).i:t.k==='in'?'in':'box')}<span><b>${esc(n)}</b>${s?`<small>${esc(s)}</small>`:''}</span><span class="num${t.k==='in'?' plus':''}">${t.k==='in'?'+ ':t.k==='out'?'− ':''}${R(t.v)}</span></button>`};
document.addEventListener('click',e=>{const x=e.target.closest('[data-tx]');if(x){const t=txs().find(t=>t.id===x.dataset.tx);if(t)txDlg(t)}const g=e.target.closest('[data-go]');if(g)go(g.dataset.go)});

/* início */
function drawHome(){
 const T=today(),bal=(cfg.open||0)+net(),sv=saved(),m=btw(mo(T),moEnd(T)),gm=sum(m,'out'),left=Math.round((dt(moEnd(T))-dt(T))/864e5)+1,ab=Object.values(aberto).reduce((x,y)=>x+y,0),fp=falta('pagar',T.slice(0,7)),fr=falta('receber',T.slice(0,7));
 let ex='';if(cfg.lim){const r=cfg.lim-gm;ex=r>=0?`<p>Do limite do mês restam <b>${R(r)}</b>, ou ${R(Math.floor(r/left/100)*100)} por dia até ${df(moEnd(T),{day:'numeric',month:'short'})}</p>`:`<p>Você passou <b>${R(-r)}</b> do limite de ${R(cfg.lim)} do mês</p>`}
 $('bal').innerHTML=`<p class="mut">Disponível para usar</p><div class="num">${ready?R(bal):'…'}</div>${ready&&cfg.open==null?'<button class="lnk" data-act="open">Informar quanto tenho hoje</button>':''}${sv?`<p class="mut">Mais ${R(sv)} nas caixinhas</p>`:''}${ab>0?`<p class="mut">No crédito, ainda sem pagar: ${R(ab)}</p>`:''}${ex}${fp||fr?`<button class="lnk" data-go="contas">Este mês ${[fp&&'falta pagar '+R(fp),fr&&'falta receber '+R(fr)].filter(Boolean).join(' e ')}</button>`:''}`;
 $('trio').innerHTML=[['Entrou no mês',sum(m,'in'),'mes'],['Saiu no mês',gm,'mes'],['Saiu hoje',sum(btw(T,T),'out'),'dia']].map(([n,v,k])=>`<button data-per="${k}"><span class="mut">${n}</span><span class="num">${ready?R(v):'…'}</span></button>`).join('');
 const l=txs().slice(0,6);
 $('last').innerHTML=`<div class="head"><h2>Últimos registros</h2>${l.length?'<button class="lnk" data-go="extrato">Ver todos</button>':''}</div>`+(l.length?l.map(t=>line(t,1)).join(''):`<p class="empty">${ready?'Nada anotado ainda. Digite um valor no quadro laranja, escolha a tag e toque em Pronto.':'Carregando seus registros…'}</p>`);
}
$('trio').onclick=e=>{const b=e.target.closest('[data-per]');if(b){per.m=b.dataset.per;per.r=today();go('resumo')}};
$('bal').onclick=e=>{if(e.target.closest('[data-act=open]'))openDlg()};

/* período */
function range(r=per.r){const y=r.slice(0,4);return per.m==='dia'?[r,r]:per.m==='sem'?[wk(r),add(wk(r),6)]:per.m==='mes'?[mo(r),moEnd(r)]:per.m==='ano'?[y+'-01-01',y+'-12-31']:per.a<=per.b?[per.a,per.b]:[per.b,per.a]}
function shift(n,r=per.r){if(per.m==='dia')return add(r,n);if(per.m==='sem')return add(r,7*n);const d=dt(mo(r));per.m==='mes'?d.setMonth(d.getMonth()+n):d.setFullYear(d.getFullYear()+n);return iso(d)}
function drawPer(){
 seg($('modes'),[['dia','Dia'],['sem','Semana'],['mes','Mês'],['ano','Ano'],['livre','Datas']],per.m,v=>{per.m=v;per.r=today();pick=null;fl.n=150;draw()});
 const [a,b]=range(),F=per.m==='livre';$('step').hidden=F;$('dates').hidden=!F;
 if(document.activeElement!==$('da'))$('da').value=per.a;if(document.activeElement!==$('db'))$('db').value=per.b;
 const s={day:'numeric',month:'short'};$('plab').textContent=per.m==='dia'?(a===today()?'Hoje, ':a===add(today(),-1)?'Ontem, ':'')+df(a,a>=add(today(),-1)?{day:'numeric',month:'long'}:{weekday:'short',day:'numeric',month:'long'}):per.m==='sem'?`${df(a,s)} a ${df(b,s)}`:per.m==='mes'?df(a,{month:'long',year:'numeric'}).replace(/^./,c=>c.toUpperCase()):a.slice(0,4);
}
$('prev').onclick=()=>{per.r=shift(-1);pick=null;draw()};$('next').onclick=()=>{per.r=shift(1);pick=null;draw()};
for(const k of ['a','b'])$('d'+k).onchange=e=>{if(valid(e.target.value)){per[k]=e.target.value;pick=null;draw()}};

/* resumo */
/* guardado no período: o que entrou e saiu das caixinhas, mais o que foi só registrado em Contas ("Já está lá").
   Não conta o valor que já existia quando a caixinha foi criada, e não soma duas vezes o mesmo valor na mesma caixinha e mês */
function guardados(a,b){const mov=txs().filter(t=>t.b&&!(t.x&&t.n==='Já estava guardado')),L=mov.map(t=>({d:t.d,b:t.b,v:t.k==='save'?t.v:-t.v})),usado=new Set();
 for(const [id,x] of rows)if(x.tipo==='conta'&&x.dados?.t==='guardar'&&x.dados.ok){const c=x.dados,j=mov.findIndex((t,i)=>!usado.has(i)&&t.k==='save'&&t.b===c.b&&t.v===c.v&&t.d.slice(0,7)===c.m);if(j>=0){usado.add(j);continue}
  const d=iso(new Date(c.c||0));L.push({d:d.slice(0,7)===c.m?d:c.m+'-01',b:c.b,v:c.v})}
 return L.filter(x=>x.d>=a&&x.d<=b)}
function drawRes(){
 const [a,b]=range(),l=btw(a,b),T=today(),o=sum(l,'out'),i=sum(l,'in'),live=T>=a&&T<=b,end=live?T:b,days=Math.round((dt(end)-dt(a))/864e5)+1;
 let cmp='',pl=[];if(per.m!=='livre'&&a<=T){const [pa,pb]=range(shift(-1)),pe=live&&add(pa,days-1)<pb?add(pa,days-1):pb;pl=btw(pa,pe);
  if(pl.length){const x=o-sum(pl,'out'),n={dia:'no dia anterior',sem:'na semana anterior',mes:'no mês anterior',ano:'no ano anterior'}[per.m];cmp=x?`Saíram ${R(Math.abs(x))} a ${x>0?'mais':'menos'} que ${n}${live&&per.m!=='dia'?', até este mesmo dia':''}`:`Igual ao que foi gasto ${n}`}}
 const gl=guardados(a,b),gs=gl.reduce((s,x)=>s+x.v,0);
 $('io').innerHTML=`<button class="e" data-k="in">Entrou<span class="num">${ready?R(i):'…'}</span></button><button class="s" data-k="out">Saiu<span class="num">${ready?R(o):'…'}</span></button><div>Guardei<span class="num">${ready?R(gs):'…'}</span></div><div>${i-o<0?'Saiu a mais':'Sobrou'}<span class="num">${ready?R(Math.abs(i-o)):'…'}</span></div>`;
 $('cmp').textContent=cmp;$('graf').hidden=a===b;
 seg($('ser'),[['out','Saídas'],['in','Entradas']],ser,v=>{ser=v;pick=null;drawRes()});
 const long=per.m==='ano'||(dt(b)-dt(a))/864e5>62,bk=[];
 if(long)for(let d=mo(a);d<=b;d=iso(new Date(dt(d).getFullYear(),dt(d).getMonth()+1,1)))bk.push([d,df(d,{month:'long',year:'numeric'}),df(d,{month:'narrow'})]);
 else for(let d=a;d<=b;d=add(d,1))bk.push([d,df(d,{weekday:'short',day:'numeric',month:'short'}),per.m==='sem'?df(d,{weekday:'short'}).replace('.',''):String(+d.slice(8))]);
 const by={};for(const t of l)if(t.k===ser){const k=long?mo(t.d):t.d;by[k]=(by[k]||0)+t.s}
 const mx=Math.max(1,...Object.values(by)),peak=bk.reduce((p,x)=>(by[x[0]]||0)>(by[p?.[0]]||0)?x:p,null),sh=bk.find(x=>x[0]===pick);
 $('read').innerHTML=sh?`${esc(sh[1])}: ${R(by[sh[0]]||0)} <button class="lnk" data-day="${sh[0]}">Ver ${long?'mês':'dia'}</button>`:peak?`Maior: ${peak[1]}, ${R(by[peak[0]])}`:ser==='out'?'Nenhuma saída no período':'Nenhuma entrada no período';
 $('bars').className='bars '+ser;$('bars').innerHTML=bk.map(x=>`<button data-b="${x[0]}" aria-pressed="${x[0]===pick}" aria-label="${esc(x[1])}: ${R(by[x[0]]||0)}"><i style="height:${by[x[0]]?Math.max(2,by[x[0]]/mx*100):0}%"></i></button>`).join('');
 const st=bk.length>12?Math.ceil(bk.length/7):1;$('axis').innerHTML=bk.map((x,n)=>`<span>${n%st?'':x[2]}</span>`).join('');
 const g={};for(const t of l)if(t.k==='out'&&t.s)g[t.g]=(g[t.g]||0)+t.s;
 const c=Object.entries(g).sort((x,y)=>y[1]-x[1]);
 $('cats').innerHTML=`<h2>Para onde foi</h2>${c.length?`<p class="top">Você gastou mais em <b>${esc(tag(c[0][0]).n)}</b>.</p>`:''}<div class="cat">`+(c.map(([id,v])=>{const t=tag(id),lim=per.m==='mes'&&t.lim;return `<button data-g="${esc(id)}">${ic(t.i)}<b>${esc(t.n)}</b><span class="num" style="font-size:20px">${R(v)}</span><span class="t"><i style="width:${v/c[0][1]*100}%"></i></span><small class="mut">${Math.round(v/o*100)}% do que saiu${lim?v>lim?`, passou ${R(v-lim)} do limite`:`, restam ${R(lim-v)} do limite`:''}</small></button>`}).join('')||`<p class="empty">Nenhum gasto neste período.</p>`)+'</div>';
 const f={};for(const t of l)if(t.k==='in'){const k=norm(t.n).trim();(f[k]??={n:t.n||'Sem descrição',v:0,q:0}).v+=t.v;f[k].q++}
 const fs=Object.values(f).sort((x,y)=>y.v-x.v);
 $('srcs').innerHTML=`<h2 style="margin-bottom:8px">De onde veio</h2><div class="cat">`+(fs.map(x=>`<button data-src="${esc(x.n==='Sem descrição'?'':x.n)}">${ic('in')}<b>${esc(x.n)}</b><span class="num" style="font-size:20px">${R(x.v)}</span><span class="t"><i style="width:${x.v/fs[0].v*100}%"></i></span><small class="mut">${Math.round(x.v/i*100)}% do que entrou${x.q>1?`, em ${x.q} vezes`:''}</small></button>`).join('')||`<p class="empty">Nenhum ganho neste período. Para anotar, toque em Ganhei no início.</p>`)+'</div>';
 const y={};for(const t of l)if(t.k==='out'&&t.s&&!t.fat){const k=payN(t);y[k]=(y[k]||0)+t.s}
 const ys=Object.entries(y).sort((p,q)=>q[1]-p[1]),dv=Object.entries(aberto).filter(e=>e[1]>0);
 $('pays').hidden=!ys.some(e=>e[0])&&!dv.length;
 $('pays').innerHTML=`<h2 style="margin-bottom:8px">Como você pagou</h2><div class="cat">`+ys.map(([k,v])=>`<button data-pay="${esc(k)}">${ic(k?'card':'tag')}<b>${esc(k||'Não informado')}</b><span class="num" style="font-size:20px">${R(v)}</span><span class="t"><i style="width:${v/ys[0][1]*100}%"></i></span></button>`).join('')+`</div>${dv.length?`<p style="margin-top:10px">Compras no crédito ainda sem fatura paga: <b>${dv.map(([k,v])=>bkN(k)+' '+R(v)).join(', ')}</b></p>`:''}`;
 const z={};for(const x of gl)z[x.b]=(z[x.b]||0)+x.v;const zs=Object.entries(z).filter(e=>e[1]).sort((p,q)=>q[1]-p[1]),zm=Math.max(1,...zs.map(e=>Math.abs(e[1])));
 $('gds').hidden=!zs.length;$('gds').innerHTML=`<h2 style="margin-bottom:8px">Onde você guardou</h2><div class="cat">`+zs.map(([k,v])=>`<button data-go="caixinhas">${ic('box')}<b>${esc(boxes().find(b=>b.id===k)?.n||'Caixinha apagada')}</b><span class="num" style="font-size:20px">${R(v)}</span><span class="t"><i style="width:${Math.max(0,v)/zm*100}%"></i></span></button>`).join('')+'</div>';
 drawDicas(a,b,l,o,i,pl,gs)}
$('pays').onclick=e=>{const b=e.target.closest('[data-pay]');if(b?.dataset.pay){fl.k='out';fl.g='';$('fq').value=b.dataset.pay;go('extrato')}};

/* boas práticas: contas feitas aqui mesmo, sem IA */
function drawDicas(a,b,l,o,i,pl,gd){
 if(a>today()&&!l.length){const C=per.m==='mes'?contas(a.slice(0,7)):[],f=t=>C.reduce((s,c)=>s+(c.t===t?valor(c):0),0);
  $('dicas').innerHTML=`<h2>Ainda não chegou</h2><p class="mut">${C.length?`Em Contas, este mês já tem ${[f('pagar')&&R(f('pagar'))+' a pagar',f('receber')&&R(f('receber'))+' a receber',f('guardar')&&R(f('guardar'))+' de caixinhas'].filter(Boolean).join(', ')}.`:'O resumo aparece aqui quando você começar a anotar.'}</p>${per.m==='mes'?'<button class="lnk" data-mes style="justify-self:start">Ver contas deste mês</button>':''}`;return}
 const bom=[],ruim=[],passo=[],by=(L)=>{const g={};for(const t of L)if(t.k==='out'&&t.s)g[t.g]=(g[t.g]||0)+t.s;return g},g=by(l),h=by(pl),top=Object.entries(g).sort((x,y)=>y[1]-x[1]),po=sum(pl,'out');
 const n={dia:'dia',sem:'semana',mes:'mês',ano:'ano',livre:'período'}[per.m],ant={dia:'o dia anterior',sem:'a semana anterior',mes:'o mês anterior',ano:'o ano anterior'}[per.m],pc=(x,y)=>Math.round(x/y*100);
 if(i>o&&i)bom.push(`Entrou mais do que saiu. Sobraram ${R(i-o)}, ${pc(i-o,i)}% do que você ganhou.`);
 if(o>i&&per.m!=='dia')ruim.push(i?`Saíram ${R(o-i)} a mais do que entrou.`:`Saíram ${R(o)} e nenhum ganho foi anotado.`);
 if(po){if(o<po*.95)bom.push(`Você gastou ${pc(po-o,po)}% menos que n${ant}.`);else if(o>po*1.05)ruim.push(`Você gastou ${pc(o-po,po)}% mais que n${ant}.`);
  const df2=[...new Set([...Object.keys(g),...Object.keys(h)])].map(k=>[k,(g[k]||0)-(h[k]||0)]).sort((x,y)=>y[1]-x[1]),up=df2[0],dn=df2[df2.length-1];
  if(up&&up[1]>2000&&h[up[0]])ruim.push(`${tag(up[0]).n} subiu ${R(up[1])} comparado com ${ant}.`);
  if(dn&&dn[1]<-2000&&g[dn[0]])bom.push(`${tag(dn[0]).n} caiu ${R(-dn[1])} comparado com ${ant}.`)}
 if(gd>0)bom.push(`Você guardou ${R(gd)} nas caixinhas.`);if(gd<0)ruim.push(`Você tirou ${R(-gd)} das caixinhas.`);
 if(per.m==='mes'){const m=a.slice(0,7),P=contas(m).filter(c=>c.t==='pagar'),at=P.filter(atrasada);
  if(P.length&&P.every(paga))bom.push('Todas as contas do mês estão pagas.');if(at.length)ruim.push(`${at.length===1?'Uma conta está atrasada':at.length+' contas estão atrasadas'}: ${at.map(c=>c.n).slice(0,3).join(', ')}.`);
  if(cfg.lim){if(o>cfg.lim)ruim.push(`Você passou ${R(o-cfg.lim)} do limite do mês.`);else if(b<today())bom.push(`Você ficou dentro do limite de ${R(cfg.lim)}.`)}
  for(const t of tags())if(t.lim&&(g[t.id]||0)>t.lim)ruim.push(`${t.n} passou ${R(g[t.id]-t.lim)} do limite.`)}
 if(top.length>1&&!['fatura','contas'].includes(top[0][0])&&o&&top[0][1]/o>.4)ruim.push(`${tag(top[0][0]).n} levou ${pc(top[0][1],o)}% do que saiu.`);
 if(g.fatura)passo.push(`${R(g.fatura)} foram para faturas sem as compras anotadas. Anote as compras no crédito para saber onde esse dinheiro foi.`);
 const cut=top.find(x=>!['fatura','contas','casa'].includes(x[0]));if(cut&&cut[1]>=5000&&per.m!=='dia'&&per.m!=='livre')passo.push(`Cortando 10% de ${tag(cut[0]).n}, sobram uns ${R(Math.round(cut[1]/1000)*100)} por ${n}.`);
 if(per.m==='mes'&&i>o&&gd<=0)passo.push('Sobrou dinheiro e nada foi para as caixinhas. Vale guardar uma parte.');
 const G=(t,ic_,L)=>L.length?`<div><h3>${t}</h3><ul>${L.slice(0,3).map(x=>`<li>${ic(ic_)}<span>${esc(x)}</span></li>`).join('')}</ul></div>`:'';
 const H=G('O que foi bem','ok',bom)+G('O que merece atenção','al',ruim)+G('Próximo passo','right',passo);
 $('dicas').innerHTML=`<h2>Como foi o ${per.m==='sem'?'período':n}</h2>${H||'<p class="mut">Ainda há poucos registros para comparar. Conforme você anota, as dicas aparecem aqui.</p>'}<button class="lnk" data-go="ia" style="justify-self:start">Perguntar à IA</button>`}
$('srcs').onclick=e=>{const b=e.target.closest('[data-src]');if(b){fl.k='in';fl.g='';$('fq').value=b.dataset.src;go('extrato')}};
$('io').onclick=e=>{const b=e.target.closest('[data-k]');if(b){fl.k=b.dataset.k;fl.g='';$('fq').value='';go('extrato')}};
const rd=e=>{const b=e.target.closest('[data-b]');if(b&&pick===null)$('read').textContent=b.getAttribute('aria-label')};
$('read').onclick=e=>{const b=e.target.closest('[data-day]');if(b){const M=per.m==='ano'||range()[0].slice(0,7)!==b.dataset.day.slice(0,7)||(dt(range()[1])-dt(range()[0]))/864e5>62;per.m=M?'mes':'dia';per.r=b.dataset.day;pick=null;draw()}};
$('bars').onpointerover=rd;$('bars').onfocusin=rd;$('bars').onpointerleave=()=>{if(pick===null)drawRes()};
$('bars').onclick=e=>{const b=e.target.closest('[data-b]');if(b){pick=pick===b.dataset.b?null:b.dataset.b;drawRes()}};
$('cats').onclick=e=>{const b=e.target.closest('[data-g]');if(b){fl.g=b.dataset.g;fl.k='';$('fq').value='';go('extrato')}};

$('dicas').onclick=e=>{if(e.target.closest('[data-mes]')){cm=range()[0].slice(0,7);go('contas')}};

/* extrato */
function drawList(){
 seg($('fk'),[['','Tudo'],['out','Saídas'],['in','Entradas'],['box','Caixinhas']],fl.k,v=>{fl.k=v;if(v&&v!=='out')fl.g='';drawList()});
 if(document.activeElement!==$('fg')){$('fg').innerHTML='<option value="">Todas as tags</option>'+[...tags(),{id:'fatura',n:'Fatura do cartão'}].map(t=>`<option value="${esc(t.id)}">${esc(t.n)}</option>`).join('');$('fg').value=fl.g}
 const s=norm($('fq').value.trim()),l=btw(...range()).filter(t=>(!fl.k||(fl.k==='box'?t.b:t.k===fl.k))&&(!fl.g||t.g===fl.g)&&(!s||norm([t.n,payN(t),t.g&&tag(t.g).n,t.b&&boxes().find(b=>b.id===t.b)?.n,raw(t.v)].join(' ')).includes(s)));
 let h='',d='';for(const t of l.slice(0,fl.n)){if(t.d!==d){d=t.d;const y=l.filter(x=>x.d===d),o=sum(y,'out'),i=sum(y,'in');h+=`<div class="day"><span>${d===today()?'Hoje':d===add(today(),-1)?'Ontem':df(d,{weekday:'long',day:'numeric',month:'short'})}</span><span>${[i&&'+ '+R(i),o&&'− '+R(o)].filter(Boolean).join(' / ')}</span></div>`}h+=line(t)}
 $('list').innerHTML=h?h+(l.length>fl.n?'<button class="btn gh" id="more" style="margin-top:14px;width:100%">Mostrar mais</button>':''):`<p class="empty">${ready?'Nenhum registro com esses filtros neste período.':'Carregando…'}</p>`;
 if($('more'))$('more').onclick=()=>{fl.n+=150;drawList()}}
$('fq').oninput=drawList;$('fg').onchange=()=>{fl.g=$('fg').value;if(fl.g&&fl.k!=='out')fl.k='';drawList()};

/* caixinhas */
const pic=p=>{const h=p==null?0:Math.min(1,Math.max(0,p))*56;return `<svg class="pic" viewBox="0 0 92 92" aria-hidden="true"><path d="M14 28L4 14h26l8 14M78 28l10-14H62l-8 14" fill="#333"/><rect x="14" y="28" width="64" height="58" fill="#0a0a0a"/><rect x="15" y="${85-h}" width="62" height="${h}" fill="#ff5c00"/><path d="M14 28h64v58H14z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${p==null?'':`<text x="46" y="64" text-anchor="middle" font-size="19" font-weight="800" fill="#fff" stroke="#0a0a0a" stroke-width="4" paint-order="stroke">${Math.floor(p*100)}%</text>`}</svg>`};
function drawBoxes(){const B=boxes();
 $('v-caixinhas').innerHTML=`<div class="tot"><p class="mut">Guardado até agora</p><div class="num">${ready?R(saved()):'…'}</div></div><div class="boxes">`+B.map(b=>{const v=boxBal(b.id),f=b.goal-v;let s='Sem meta definida';
  if(b.goal){s=f<=0?'Meta batida':`Faltam ${R(f)} para ${R(b.goal)}`;if(f>0&&b.dl&&valid(b.dl)){const n=Math.max(1,Math.ceil((dt(b.dl)-dt(today()))/2629746e3));s+=b.dl<today()?`. O prazo era ${df(b.dl,{day:'numeric',month:'short',year:'numeric'})}`:`. Guarde ${R(Math.ceil(f/n/100)*100)} por mês até ${df(b.dl,{month:'short',year:'numeric'})}`}}
  return `<article class="box">${pic(b.goal?v/b.goal:v>0?null:null)}<div><h3>${esc(b.n)}</h3><div class="num">${R(v)}</div><p class="mut">${s}</p></div><div class="act"><button class="btn or" data-bx="save" data-id="${esc(b.id)}">Guardar</button><button class="btn gh" data-bx="draw" data-id="${esc(b.id)}">Retirar</button><button data-bx="edit" data-id="${esc(b.id)}" aria-label="Editar ${esc(b.n)}" style="display:grid;place-items:center">${ic('edit')}</button></div></article>`}).join('')+
  `</div>${B.length?'':'<p style="max-width:52ch">Crie uma caixinha para cada objetivo, como viagem, reserva ou um tênis novo. Ela pode ter meta e prazo, e o painel calcula quanto guardar por mês.</p>'}<button class="btn" data-bx="new" style="justify-self:start">${ic('plus')}Nova caixinha</button>`}
$('v-caixinhas').onclick=e=>{const x=e.target.closest('[data-bx]');if(!x)return;const b=boxes().find(b=>b.id===x.dataset.id),k=x.dataset.bx;k==='new'?boxDlg():b&&(k==='edit'?boxDlg(b):moveDlg(b,k))};

/* ajustes */
function drawSet(){$('v-ajustes').innerHTML=`<div class="panel"><h2>Saldo disponível</h2><p class="mut">Informe quanto você tem hoje e o painel acerta a conta a partir daí.</p><button class="btn" data-s="open">Ajustar saldo</button></div>
<div class="panel"><h2>Limite de gastos do mês</h2><p class="mut">${cfg.lim?'Hoje o limite é '+R(cfg.lim)+'.':'Com um limite, o início mostra quanto ainda dá para gastar por dia.'}</p><button class="btn" data-s="lim">${cfg.lim?'Mudar limite':'Definir limite'}</button></div>
<div class="panel"><h2>Tags</h2><ul>${tags().map(t=>`<li><button data-t="${esc(t.id)}">${ic(t.i)}<span>${esc(t.n)}</span><span class="mut">${t.off?'Escondida':t.lim?R(t.lim)+' por mês':'Editar'}</span></button></li>`).join('')}</ul><button class="btn" data-s="tag">${ic('plus')}Nova tag</button></div>
<div class="panel" id="exp"><h2>Seus dados</h2><p class="mut">Baixe todos os registros numa planilha CSV, que abre no Excel e no Google Sheets.</p><button class="btn" data-s="csv">Baixar planilha</button></div>
<div class="panel"><h2>Bloqueio</h2><p class="mut">O painel pede o código sempre que você abre ou volta depois de 5 minutos.</p><button class="btn gh" data-s="sair">Bloquear agora</button></div>`}

$('v-ajustes').onclick=async e=>{const t=e.target.closest('[data-t]'),s=e.target.closest('[data-s]')?.dataset.s;if(t)return tagDlg(tags().find(x=>x.id===t.dataset.t));
 if(s==='open')openDlg();if(s==='lim')limDlg();if(s==='tag')tagDlg();if(s==='sair')trancar();
 if(s==='csv'){const K={out:'Gasto',in:'Ganho',save:'Guardado',draw:'Retirado'},c=v=>{v=String(v??'');return '"'+(/^[=+\-@]/.test(v)?"'"+v:v).replace(/"/g,'""')+'"'};
  const data='\ufeffData;Tipo;Valor;Tag ou caixinha;Detalhe;Pagamento\r\n'+txs().map(t=>[t.d.split('-').reverse().join('/'),K[t.k],(t.v/100).toFixed(2).replace('.',','),c(t.b?boxes().find(b=>b.id===t.b)?.n:t.g?tag(t.g).n:''),c(t.n),c(payN(t))].join(';')).join('\r\n');
  const u=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download=`financas-${today()}.csv`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}};

/* janelas */
const D=$('dlg');
function dlg(title,body,foot,submit){D.innerHTML=`<form method="dialog" autocomplete="off" novalidate><div class="head"><h2 id="dh">${esc(title)}</h2><button type="button" class="x" aria-label="Fechar">${ic('x')}</button></div>${body}<p role="alert" id="derr" style="font-weight:700" hidden></p><div class="foot">${foot}</div></form>`;
 D.querySelector('.x').onclick=()=>D.close();
 D.firstChild.onsubmit=e=>{e.preventDefault();run(submit)};if(!D.open)D.showModal();D.querySelector('input:not([type=checkbox]),select,textarea')?.focus()}
async function run(f){const E=$('derr'),bs=D.querySelectorAll('.foot button');E.hidden=true;bs.forEach(b=>b.disabled=true);try{const m=await f();if(m){E.textContent=m;E.hidden=false}else D.close()}catch(e){E.textContent=fail(e);E.hidden=false}bs.forEach(b=>b.disabled=false)}
D.onclick=e=>{if(e.target===D)D.close()};
const fld=(id,l,v='',a='')=>`<label><span>${l}</span><input id="${id}" value="${esc(v)}" ${a}></label>`, mon='inputmode="decimal" placeholder="R$ 0" maxlength="14"', OK='<button class="btn or">Salvar</button>', DEL=n=>`<button type="button" class="btn gh" id="ddel">${n}</button>`;
const paySel=t=>`<label><span>Como pagou</span><select id="x-p"><option value="">Não informado</option>${[['d','Débito'],['c','Crédito']].map(([p,n])=>BK.map(([b,m])=>`<option value="${p}:${b}" ${t.p===p&&t.bk===b?'selected':''}>${n} ${m}</option>`).join('')).join('')}</select></label>`,payVal=()=>{const [p,bk]=($('x-p')?.value||'').split(':');return {p:p||'',bk:bk||''}};
function txDlg(t){const bx=!!t.b;
 dlg(bx?(t.k==='save'?'Dinheiro guardado':'Dinheiro retirado'):t.k==='in'?'Editar ganho':'Editar gasto',fld('x-v','Valor',raw(t.v),mon)+(t.k==='out'&&!t.fat?`<label><span>Tag</span><select id="x-g">${tags().filter(g=>!g.off||g.id===t.g).map(g=>`<option value="${esc(g.id)}" ${g.id===t.g?'selected':''}>${esc(g.n)}</option>`).join('')}</select></label>`+paySel(t):'')+fld('x-n',t.k==='in'?'De onde veio':'Detalhe',t.n,'maxlength="80"')+fld('x-d','Data',t.d,'type="date"')+(bx?'':`<label class="chk"><input type="checkbox" id="x-c" ${t.x?'':'checked'}><span>Contar no meu saldo disponível</span></label>`+'<button type="button" class="lnk" id="x-r" style="justify-self:start">Repetir este registro hoje</button>'),DEL('Apagar')+OK,async()=>{
  const v=cents($('x-v').value),d=$('x-d').value;if(!v)return 'Digite o valor.';if(!valid(d))return 'Escolha a data.';
  await putTx(t.id,strip({...t,v,d,n:$('x-n').value.trim(),g:$('x-g')?.value||t.g,...($('x-p')?payVal():{}),...($('x-c')?{x:!$('x-c').checked}:{})}));toast('Registro atualizado.')});
 $('ddel').onclick=()=>run(async()=>{await delTx(t.id,t.d);toast('Registro apagado.',()=>putTx(t.id,strip(t)))});
 if($('x-r'))$('x-r').onclick=()=>run(async()=>{const id=uid(),d=today();await putTx(id,strip({...t,d,c:Date.now()}));toast('Repetido hoje.',()=>delTx(id,d))})}
function boxDlg(b){dlg(b?'Editar caixinha':'Nova caixinha',fld('x-n','Nome',b?.n,'maxlength="40" placeholder="Viagem, reserva, notebook…"')+(b?'':fld('x-v','Quanto já tem guardado (opcional)','',mon))+fld('x-g','Meta (opcional)',b?.goal?raw(b.goal):'',mon)+fld('x-d','Prazo da meta (opcional)',b?.dl||'','type="date"'),(b?DEL('Apagar'):'')+`<button class="btn or">${b?'Salvar':'Criar caixinha'}</button>`,async()=>{
  const n=$('x-n').value.trim();if(!n)return 'Dê um nome para a caixinha.';const id=b?.id||uid(),v=b?0:cents($('x-v').value);
  await putCfg({boxes:{[id]:{n,goal:cents($('x-g').value),dl:$('x-d').value,c:b?.c||Date.now()}}});
  if(v)try{await putTx(uid(),strip({k:'save',v,d:today(),b:id,n:'Já estava guardado',x:true}))}catch{toast('A caixinha foi criada, mas o valor inicial não. Toque em Guardar para colocar.');return}
  if(!b&&view==='inicio'){dr.b=id;drawForm()}toast(b?'Caixinha atualizada.':'Caixinha criada.')});
 if(b)$('ddel').onclick=()=>run(async()=>{const {id,...o}=b;await putCfg({boxes:{[id]:null}});toast(`${b.n} apagada. O que saiu do saldo voltou para ele.`,()=>putCfg({boxes:{[id]:o}}))})}
function moveDlg(b,k){const S=k==='save';dlg((S?'Guardar em ':'Retirar de ')+b.n,fld('x-v','Valor','',mon)+`<label class="chk"><input type="checkbox" id="x-c" checked><span>${S?'Tirar do meu saldo disponível':'Devolver para o meu saldo disponível'}</span></label>`,`<button class="btn or">${S?'Guardar':'Retirar'}</button>`,async()=>{
  const v=cents($('x-v').value),id=uid(),d=today();if(!v)return 'Digite o valor.';if(!S&&v>boxBal(b.id))return `Essa caixinha tem ${R(boxBal(b.id))}.`;
  await putTx(id,strip({k,v,d,b:b.id,x:!$('x-c').checked}));toast(`${R(v)} ${S?'guardados em':'retirados de'} ${b.n}.`,()=>delTx(id,d))})}
function tagDlg(t){dlg(t?'Editar tag':'Nova tag',fld('x-n','Nome',t?.n,'maxlength="24" placeholder="Pet, presentes, barbearia…"')+fld('x-v','Limite por mês (opcional)',t?.lim?raw(t.lim):'',mon)+(t?`<label class="chk"><input type="checkbox" id="x-c" ${t.off?'':'checked'}><span>Mostrar na hora de anotar</span></label>`:''),OK,async()=>{
  const n=$('x-n').value.trim();if(!n)return 'Dê um nome para a tag.';if(tags().some(x=>x.id!==t?.id&&norm(x.n)===norm(n)))return 'Já existe uma tag com esse nome.';
  const id=t?.id||uid();await putCfg({tags:{[id]:{n,lim:cents($('x-v').value),off:t?!$('x-c').checked:false}}});if(!t&&view==='inicio'){dr.k='out';dr.g=id;drawForm()}toast(t?'Tag atualizada.':'Tag criada.')})}
function openDlg(){dlg('Quanto você tem hoje?',`<p class="mut">Some conta, carteira e dinheiro solto. Não conte o que está nas caixinhas.</p>`+fld('x-v','Valor disponível','',mon),OK,async()=>{const s=$('x-v').value;if(!/\d/.test(s))return 'Digite o valor, mesmo que seja 0.';await putCfg({open:cents(s)-net()});toast('Saldo ajustado.')})}
function limDlg(){dlg('Limite de gastos do mês',fld('x-v','Valor por mês',cfg.lim?raw(cfg.lim):'',mon)+'<p class="mut">Deixe vazio para não usar limite.</p>',OK,async()=>{await putCfg({lim:cents($('x-v').value)});toast('Limite salvo.')})}

/* contas do mês: cada item é uma linha 'conta'. Dar check cria o registro 'pg:...'; tirar o check apaga esse registro */
let cm=today().slice(0,7);
const TP={pagar:['A pagar','out','pago'],receber:['A receber','in','recebido'],guardar:['Guardar','save','guardado']};
const contas=m=>{const o=[];for(const [id,x] of rows)if(x.tipo==='conta'&&x.dados?.m===m&&TP[x.dados.t])o.push({...x.dados,id});return o.sort((a,b)=>(a.c||0)-(b.c||0))};
const pgId=c=>'pg:'+c.id.slice(6),paga=c=>!!c.ok||rows.has(pgId(c)),valor=c=>rows.get(pgId(c))?.dados.v||c.v;
const falta=(t,m)=>contas(m).reduce((s,c)=>s+(c.t===t&&!paga(c)?c.v:0),0);
const atrasada=c=>c.t==='pagar'&&!paga(c)&&(c.m<today().slice(0,7)||c.m===today().slice(0,7)&&c.dia&&c.dia<+today().slice(8));
const mesN=(m,o={month:'long',year:'numeric'})=>df(m+'-01',o),maisMes=(m,n)=>{const d=dt(m+'-01');d.setMonth(d.getMonth()+n);return iso(d).slice(0,7)};
const limpa=c=>({m:c.m,t:c.t,n:c.n||'',v:c.v,g:c.g||'',b:c.b||'',p:c.fat?'':c.p||'',bk:c.p||c.fat?c.bk||'':'',fat:!!c.fat,dia:c.dia||0,ok:!!c.ok,c:c.c||Date.now()});
const novaId=()=>'conta:'+uid();
const doTx=(c,o={})=>strip({k:TP[c.t][1],v:c.v,d:today(),n:c.n,g:c.t==='pagar'?(c.fat?'fatura':c.g||'contas'):'',b:c.t==='guardar'?c.b:'',p:c.p,bk:c.bk,fat:c.fat,...o});
function palpite(n){const s=norm(n);if(/fatura/.test(s)&&inBank(s))return{g:'fatura',fat:true,bk:inBank(s)};
 if(/\((\d+)\/(\d+)\)|\b(renner|riachuelo|magalu|shein|cama|sofa|geladeira|fogao|ar condicionado|mac|macbook|iphone|notebook)\b/.test(s))return{g:'compras'};if(/\b(mei|das|tim|net|claro|vivo|oi|imposto|iptu|ipva|seguro)\b/.test(s))return{g:'contas'};
 const T=tags(),h=T.find(t=>norm(t.n).length>2&&s.includes(norm(t.n)))||T.find(t=>DEF.find(d=>d[0]===t.id)?.[3].test(s));return{g:h?.id||'outros'}}
for(const t in TP)$('ct-'+t).innerHTML=`<div class="head"><h2>${TP[t][0]}</h2><span id="cs-${t}" class="mut"></span></div><div id="cl-${t}"></div><form data-t="${t}" autocomplete="off" novalidate>${t==='guardar'?'<select id="qn-guardar" aria-label="Caixinha"></select>':`<input id="qn-${t}" maxlength="80" aria-label="Nome" placeholder="${t==='pagar'?'TIM, internet, celular (1/7)…':'Quem deve e por quê'}">`}<input id="qv-${t}" inputmode="decimal" maxlength="14" aria-label="Valor" placeholder="R$ 0"><button class="ad" aria-label="Adicionar em ${TP[t][0]}">${ic('plus')}</button></form>${t==='guardar'?'<div class="seg" id="gm" role="group" aria-label="Esse dinheiro já está na caixinha?"></div><p id="gh" class="mut"></p>':''}<div class="tls"><button data-voz="${t}">${ic('mic')}Falar</button>${t==='guardar'?'':`<button data-colar="${t}">${ic('list')}Colar texto</button>`}</div>`;
/* guardar: 'vou' entra na caixinha quando der check; 'ja' só registra, porque o dinheiro já está lá */
let gm='vou';
function drawGm(){seg($('gm'),[['vou','Vou guardar'],['ja','Já está lá']],gm,v=>{gm=v;drawGm()});$('gh').textContent=gm==='ja'?'Só registra no mês. O saldo e a caixinha não mudam.':'Fica como lembrete. O valor entra na caixinha quando você der check.'}
drawGm();
function drawContas(){const T=today(),C=contas(cm),src=origem();
 $('cm').textContent=mesN(cm).replace(/^./,c=>c.toUpperCase());
 for(const t in TP){const L=C.filter(c=>c.t===t),tot=L.reduce((s,c)=>s+valor(c),0),ok=L.filter(paga).reduce((s,c)=>s+valor(c),0);
  $('cs-'+t).textContent=L.length?`${R(ok)} de ${R(tot)}`:'';
  $('cl-'+t).innerHTML=L.map(c=>{const p=paga(c),b=c.t==='guardar'&&boxes().find(x=>x.id===c.b)?.n,n=c.t==='guardar'?(b||c.n||'Caixinha'):c.n;
   const s=[c.t==='guardar'&&!b&&'escolha a caixinha',atrasada(c)?(c.dia&&c.m===T.slice(0,7)?'venceu dia '+c.dia:'atrasada'):c.dia&&!p&&'vence dia '+c.dia,c.t==='pagar'&&!c.fat&&payN(c)].filter(Boolean).join(', ');
   return `<div class="ci${p?' ok':''}${atrasada(c)?' at':''}"><button class="ck" data-ck="${esc(c.id)}" aria-pressed="${p}" aria-label="${esc(n)}: marcar como ${TP[t][2]}"><i>${ic('ok')}</i></button><button class="cn" data-ci="${esc(c.id)}"><span><b>${esc(n)}</b>${s?`<small>${esc(s)}</small>`:''}</span><span class="num">${R(valor(c))}</span></button></div>`}).join('')||`<p class="empty">${!ready?'Carregando…':t==='pagar'?'Nenhuma conta neste mês. Adicione abaixo.':t==='receber'?'Nada a receber neste mês.':'Nada para guardar neste mês.'}</p>`}
 $('ct3').innerHTML=[['pagar','Falta pagar'],['receber','Falta receber'],['guardar','Falta guardar']].map(([t,n])=>`<div><span class="mut">${n}</span><span class="num">${ready?R(falta(t,cm)):'…'}</span></div>`).join('');
 let f='';if(cm===T.slice(0,7)&&C.some(c=>!paga(c))){const x=(cfg.open||0)+net()+falta('receber',cm)-falta('guardar',cm)-C.reduce((s,c)=>s+(c.t==='pagar'&&!paga(c)&&c.p!=='c'?c.v:0),0);f=x>=0?`Com tudo pago, recebido e guardado, ficam ${R(x)} no seu saldo.`:`Se tudo acontecer como está aqui, vão faltar ${R(-x)}.`}
 $('cprev').textContent=f;$('cprev').hidden=!f;
 $('ccp').hidden=!src;if(src)$('ccp').lastElementChild.textContent='Copiar de '+mesN(src,{month:'long'});
 if(document.activeElement!==$('qn-guardar')){const v=$('qn-guardar').value,B=boxes();$('qn-guardar').innerHTML=(B.length?'<option value="">Escolha a caixinha</option>':'<option value="">Crie uma caixinha antes</option>')+B.map(b=>`<option value="${esc(b.id)}">${esc(b.n)}</option>`).join('');$('qn-guardar').value=B.some(b=>b.id===v)?v:''}}
function origem(){let m='';for(const x of rows.values())if(x.tipo==='conta'&&x.dados.t!=='receber'&&x.dados.m<cm&&x.dados.m>m)m=x.dados.m;return m}
$('cprv').innerHTML=ic('left');$('cnxt').innerHTML=ic('right');$('cprv').onclick=()=>{cm=maisMes(cm,-1);draw()};$('cnxt').onclick=()=>{cm=maisMes(cm,1);draw()};
const achar=id=>{const x=rows.get(id);return x&&{...x.dados,id}};
async function marcar(c){const id=pgId(c),nome=c.t==='guardar'?(boxes().find(b=>b.id===c.b)?.n||''):c.n;
 if(c.ok)return write([[c.id,'conta',limpa({...c,ok:false})]]);
 if(rows.has(id)){const t=rows.get(id).dados;await delTx(id);return toast(`${nome}: check retirado e saldo desfeito.`,()=>putTx(id,t))}
 if(c.t==='guardar'&&!nome)return contaDlg(c,'Escolha em qual caixinha guardar.');
 if(c.t==='guardar')return guardarDlg(c,nome);
 await putTx(id,doTx(c));
 toast(c.t==='pagar'?`${nome}: ${R(c.v)} pago${c.p==='c'?' no crédito':''}.`:`${nome}: ${R(c.v)} recebido.`,()=>delTx(id))}
function guardarDlg(c,nome){const id=pgId(c);
 dlg(`${R(c.v)} em ${nome}`,'<p>Quer colocar esse valor na caixinha agora, ou ele já está lá?</p>','<button class="btn or">Colocar agora</button><button type="button" class="btn gh" id="g-ja">Só registrar</button>',async()=>{await putTx(id,doTx(c));toast(`${R(c.v)} guardados em ${nome}. Saiu do saldo.`,()=>delTx(id))});
 $('g-ja').onclick=()=>run(async()=>{await write([[c.id,'conta',limpa({...c,ok:true})]]);toast('Registrado. A caixinha não mudou.',()=>write([[c.id,'conta',limpa(c)]]))})}
$('v-contas').addEventListener('click',async e=>{const z=e.target.closest('[data-voz]'),w=e.target.closest('[data-colar]');if(z)return falar(z.dataset.voz);if(w)return colar(w.dataset.colar);
 const k=e.target.closest('[data-ck]'),i=e.target.closest('[data-ci]');
 if(i){const c=achar(i.dataset.ci);if(c)contaDlg(c)}
 if(k){const c=achar(k.dataset.ck);if(!c||k.disabled)return;k.disabled=true;try{await marcar(c)}catch(x){toast(fail(x))}k.disabled=false}});
$('v-contas').addEventListener('submit',async e=>{const f=e.target;if(!f.dataset.t)return;e.preventDefault();const t=f.dataset.t,N=$('qn-'+t),V=$('qv-'+t),n=N.value.trim(),v=cents(V.value);
 if(!n){toast(t==='guardar'?'Escolha a caixinha.':'Escreva o nome.');return N.focus()}if(!v){toast('Digite o valor.');return V.focus()}
 const b=f.querySelector('.ad'),id=novaId(),x={m:cm,t,v,...(t==='guardar'?{b:n}:{n}),...(t==='pagar'?palpite(n):{}),ok:t==='guardar'&&gm==='ja'};b.disabled=true;
 try{await write([[id,'conta',limpa(x)]]);N.value=V.value='';if(x.ok){toast('Registrado. A caixinha não mudou.',()=>write([],[id]));gm='vou';drawGm()}N.focus()}catch(y){toast(fail(y))}b.disabled=false});
function contaDlg(c,aviso){const T=TP[c.t],pg=paga(c),tx=rows.get(pgId(c))?.dados;
 dlg({pagar:'Conta a pagar',receber:'A receber',guardar:'Guardar na caixinha'}[c.t],
  (c.t==='guardar'?`<label><span>Caixinha</span><select id="x-b"><option value="">Escolha</option>${boxes().map(b=>`<option value="${esc(b.id)}" ${b.id===c.b?'selected':''}>${esc(b.n)}</option>`).join('')}</select></label>`:fld('x-n','Nome',c.n,'maxlength="80"'))+fld('x-v','Valor',raw(valor(c)),mon)
  +(c.t==='pagar'?`<label><span>Tag</span><select id="x-g"><option value="fatura" ${c.fat?'selected':''}>Fatura do cartão</option>${tags().map(g=>`<option value="${esc(g.id)}" ${!c.fat&&g.id===(c.g||'contas')?'selected':''}>${esc(g.n)}</option>`).join('')}</select></label>${paySel(c.fat?{p:'c',bk:c.bk}:c).replace('Como pagou','Como paga, ou cartão da fatura')}`:'')
  +(c.t!=='guardar'?fld('x-d',c.t==='pagar'?'Dia do vencimento (opcional)':'Dia previsto (opcional)',c.dia||'','inputmode="numeric" maxlength="2" placeholder="10"'):'')
  +(pg?`<p class="mut">Já está ${T[2]}${c.ok?', só como registro. O saldo e a caixinha não mudaram':''}${tx?' em '+df(tx.d,{day:'numeric',month:'long'})+'. Mudar aqui muda também o registro no extrato':''}.</p>`:''),DEL('Apagar')+OK,async()=>{
  const v=cents($('x-v').value);if(!v)return 'Digite o valor.';const n=$('x-n')?$('x-n').value.trim():c.n;if($('x-n')&&!n)return 'Escreva o nome.';if($('x-b')&&!$('x-b').value)return 'Escolha a caixinha.';
  const D_=+($('x-d')?.value.replace(/\D/g,'')||0);if(D_>31)return 'O dia vai de 1 a 31.';
  const y={...c,n,v,dia:D_,b:$('x-b')?.value||''};if(c.t==='pagar'){const g=$('x-g').value,p=payVal();if(g==='fatura'&&!p.bk)return 'Escolha o banco dessa fatura.';Object.assign(y,{g,fat:g==='fatura',...p})}
  const set=[[c.id,'conta',limpa(y)]];if(tx)set.push([pgId(c),'registro',doTx(y,{d:tx.d,c:tx.c,x:tx.x})]);await write(set);toast('Salvo.')});
 if(aviso){$('derr').textContent=aviso;$('derr').hidden=false}
 $('ddel').onclick=()=>run(async()=>{await write([],[c.id]);toast(tx?'Apagada da lista. O registro continua no extrato.':'Apagada.',()=>write([[c.id,'conta',limpa(c)]]))})}
/* lista para revisar antes de salvar: usada no copiar e no colar */
function revisar(titulo,intro,itens,extra,cta,salvar){let g='';
 dlg(titulo,`<p class="mut">${intro}</p><div class="rvs">${itens.map((x,i)=>`${x.t!==g?(g=x.t,`<h3>${TP[g][0]}</h3>`):''}<div class="rv"><input type="checkbox" id="r${i}" aria-label="Incluir" ${x.fora?'':'checked'}><input id="n${i}" aria-label="Nome" maxlength="80" value="${esc(x.n)}"><input id="v${i}" aria-label="Valor" inputmode="decimal" maxlength="14" value="${raw(x.v)}">${x.obs?`<small>${esc(x.obs)}</small>`:''}</div>`).join('')}</div>${extra}`,`<button class="btn or">${cta}</button>`,async()=>{
  const L=[];for(const [i,x] of itens.entries())if($('r'+i).checked){const v=cents($('v'+i).value),n=$('n'+i).value.trim();if(!v||!n)return `Confira a linha "${x.n}": falta ${v?'o nome':'o valor'}.`;L.push({...x,v,n})}
  if(!L.length)return 'Marque pelo menos um item.';return salvar(L)});document.activeElement?.blur()}
const base=n=>norm(n).replace(/\(\d+\/\d+\)/,'').trim();
$('ccp').onclick=()=>{const m=origem();if(!m)return;const ch=c=>c.t+(c.t==='guardar'&&c.b||base(c.n)),tem=contas(cm).map(ch);
 const L=contas(m).filter(c=>c.t!=='receber'&&!tem.includes(ch(c))).sort((a,b)=>a.t===b.t?a.c-b.c:a.t==='pagar'?-1:1).map(c=>{let fora=false,obs='',n=c.t==='guardar'?boxes().find(b=>b.id===c.b)?.n||c.n||'Caixinha':c.n;const p=n.match(/\((\d+)\/(\d+)\)/);
  if(p){if(+p[1]>=+p[2]){fora=true;obs='Última parcela foi no mês copiado'}else n=n.replace(p[0],`(${+p[1]+1}/${p[2]})`)}return{...c,n,fora,obs}});
 if(!L.length)return toast('Tudo do mês passado já está aqui.');
 revisar(`Copiar de ${mesN(m,{month:'long'})}`,`Troque os valores que mudaram e desmarque o que não vale para ${mesN(cm,{month:'long'})}. Tudo entra sem check.`,L,'','Copiar para '+mesN(cm,{month:'long'}),async S=>{
  const t0=Date.now(),set=S.map((c,i)=>[novaId(),'conta',limpa({...c,m:cm,ok:false,c:t0+i})]);await write(set);toast(`${set.length} itens copiados.`,()=>write([],set.map(x=>x[0])))})};
function lerNotas(txt,t='pagar'){const o=[];
 for(let l of txt.normalize('NFC').split(/\n/)){const ok=/[✅☑✔]|\[x\]/iu.test(l);l=l.replace(/[✅☑✔]\uFE0F?|\[x?\]/giu,'').trim();const bul=/^[-–—•*]\s*/.test(l);l=l.replace(/^[-–—•*]\s*/,'').trim();
  const s=norm(l);if(!bul){if(/^(a\s+)?receber\b/.test(s)&&!/\d/.test(s)){t='receber';continue}if(/^(gastos|contas|a pagar|pagar)\b/.test(s)&&(/:/.test(s)||!/\d/.test(s))){t='pagar';continue}if(/^guardar\b/.test(s)&&!/\d/.test(s)){t='guardar';continue}if(/^\d{4}$/.test(s))continue}
  const m=l.match(/(^|\s)(?:R\$\s*)?(\d[\d.,]*)(?=\s|$|\()(?:\s*(?:reais|real))?/i);if(!m||/^=/.test(l))continue;const v=cents(m[2]);if(!v)continue;
  let a=l.slice(0,m.index).replace(/R\$\s*$/i,'').replace(/[\s:–—-]+$/,''),d=l.slice(m.index+m[0].length).replace(/^[\s:–—-]+/,'').replace(/\s+[–—-]\s+/g,', ').trim();d=d.replace(/^(\([^)]*\))\s+(.+)$/,'$2 $1');let n=[a,d].filter(Boolean).join(', ')||'Sem nome',x={t,n,v,feito:ok};
  if(t==='pagar'&&/caixinha/.test(s)||t==='guardar'){const b=boxes().find(b=>s.includes(norm(b.n)));x={...x,t:'guardar',b:b?.id||'',n:b?.n||n,obs:b?'':'Depois escolha em qual caixinha'}}else if(t==='pagar')Object.assign(x,palpite(n));
  if(ok)x.obs=TP[x.t][2]==='pago'?'Já pago':TP[x.t][2]==='recebido'?'Já recebido':'Já guardado';o.push(x)}
 const O=['pagar','receber','guardar'];return o.sort((a,b)=>O.indexOf(a.t)-O.indexOf(b.t))}
const oQue={pagar:'a pagar',receber:'a receber',guardar:'para guardar'};
function conferir(L){setTimeout(()=>revisar('Confere se é isso',`${L.length===1?'1 item':L.length+' itens'} para ${mesN(cm)}. Corrija ou desmarque o que precisar.`,L.map(x=>({...x,obs:[x.obs,x.dia&&'vence dia '+x.dia].filter(Boolean).join(', ')})),L.some(x=>x.feito)?'<label class="chk"><input type="checkbox" id="x-j" checked><span>Os já feitos foram acertados antes. Não mexer no meu saldo nem nas caixinhas.</span></label>':'','Está certo, salvar',async S=>{
  const j=$('x-j')?.checked,t0=Date.now(),set=[],hj=today(),d=cm===hj.slice(0,7)?(j?cm+'-01':hj):cm<hj.slice(0,7)?cm+'-01':hj;
  S.forEach((x,i)=>{const id=novaId(),g=x.t==='guardar',tx=x.feito&&!(g&&(j||!x.b)),c=limpa({...x,m:cm,c:t0+i,ok:x.feito&&!tx&&j});set.push([id,'conta',c]);if(tx)set.push([pgId({id}),'registro',doTx(c,{d,x:!!j,c:t0+i})])});
  await write(set);toast(S.length===1?'1 item salvo.':`${S.length} itens salvos.`,()=>write([],set.map(x=>x[0])))}),0)}
function colar(t){dlg('Colar texto',`<p class="mut">Cole sua lista ${oQue[t]} em ${mesN(cm,{month:'long'})}, um item por linha. O ✅ marca o que já foi feito.</p><label><span>Sua lista</span><textarea id="x-t" rows="8" placeholder="${t==='pagar'?'115,00 TIM ✅&#10;70,00 Internet':'Arthur - 45 reais - uber&#10;Pai - 1000 - advogado ✅'}"></textarea></label>`,'<button class="btn or">Conferir</button>',async()=>{
 const L=lerNotas($('x-t').value,t);if(!L.length)return 'Não achei nenhum valor nesse texto.';if(L.length>120)return 'A lista é muito grande. Cole um mês por vez.';conferir(L)})}

/* falar: o navegador transcreve, a IA entende (se estiver ligada) ou o próprio painel separa nome e valor */
const NUM={um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,quatorze:14,catorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90,cem:100,cento:100,duzentos:200,trezentos:300,quatrocentos:400,quinhentos:500,seiscentos:600,setecentos:700,oitocentos:800,novecentos:900};
function extenso(txt){const w=txt.split(/(\s+|[,;.!?](?=\s|$))/).filter(x=>x!==''),out=[],word=i=>norm(w[i]||'');let i=0;
 const prox=k=>{k++;while(k<w.length&&/^\s+$/.test(w[k]))k++;return k};
 while(i<w.length){let k=i,tot=0,g=0,last=1e9,fim=-1,mil=false,pal=0;
  for(;;){const x=word(k),n=NUM[x]??(/^\d{1,3}$/.test(x)&&(word(prox(k))==='mil'||mil&&!g)?+x:undefined);
   if(x==='mil'&&!mil){tot=(g||1)*1000;g=0;last=1e9;mil=true}
   else if(n!==undefined&&(last===1e9||last>=100&&n<100||last>=20&&last<100&&n<10)){g+=n;last=n}else break;
   pal++;fim=k;let p=prox(k);if(word(p)==='e'){const q=prox(p),y=word(q);const m=NUM[y]??(/^\d{1,3}$/.test(y)&&mil&&!g?+y:undefined);if(m===undefined)break;p=q}k=p}
  if(fim>=0&&!(pal===1&&/^uma?$/.test(word(i)))){out.push(String(tot+g));i=fim+1}else{out.push(w[i]);i++}}
 return out.join('')}
function ouvir(txt,t){const B=boxes(),L=[];let s=' '+txt.normalize('NFC')+' ',dia=[];
 const sem=norm(s);if(sem.length===s.length)B.map((b,i)=>[i,norm(b.n)]).sort((a,b)=>b[1].length-a[1].length).forEach(([i,n])=>{for(const v of new Set([n,n.replace(/(\d+)\s*k\b/g,'$1 mil'),n.replace(/\b15\s*k\b/g,'quinze mil')])){let p;while((p=norm(s).indexOf(' '+v+' '))>=0)s=s.slice(0,p)+` §${String.fromCharCode(97+i)}§ `+s.slice(p+v.length+2)}});
 s=extenso(s).replace(/(\d)\s+mil\b/gi,(_,a)=>a+'000');
 s=s.replace(/\(?\bparcela\s+(\d+)\s+(?:de|\/)\s+(\d+)\)?|\((\d+)\/(\d+)\)|\b(\d+)\/(\d+)\b/gi,(_,a,b,c,d,e,f)=>` ‹${String.fromCharCode(192+ +(a||c||e))}${String.fromCharCode(192+ +(b||d||f))}› `);
 s=s.replace(/,?\s*(?:(?:que\s+)?venc\w*\s+)?(?:no\s+|todo\s+)?\bdia\s+(\d{1,2})\b/gi,(_,d)=>{dia.push(+d);return ` ¤${String.fromCharCode(96+dia.length)} `});
 const V=/(?:R\$\s*)?(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d{1,2})(?!\d))?(?:\s*(?:reais|real|contos?|pilas?)(?![a-zà-ú]))?(?:\s+e\s+(\d{1,2})(?:\s+centavos)?(?=\s|$|[,.;]))?/gi;
 const FEITO=/\b(?:que\s+)?(?:eu\s+)?(?:j[aá]\s+)?(?:est[aá]\s+|t[aá]\s+|foi\s+|foram\s+)?(?:paguei|pag[oa]s?|recebi|recebid[oa]s?|guardei|guardad[oa]s?)(?![a-zà-ú])/i;
 const limpo=x=>{let a=x.replace(/[¤].|§.§|‹..›/g,' ').replace(FEITO,' ').replace(/\s+/g,' ').trim(),b;do{b=a;a=a.replace(/^(?:[,.;:\s–-]+|(?:e|mais|também|tamb[eé]m|a[ií]|depois|ent[aã]o|tem|tenho|que|eu|vou|preciso|quero|pagar|receber|guardar|anota|anotar|adiciona|coloca|colocar|de|do|da|dos|das|no|na|em|pra|para|pro|o|a|os|as|um|uma|uns|umas|caixinha)(?=\s|$))\s*/i,'').replace(/(?:[,.;:\s–-]+|(?:^|\s)(?:e|mais|é|são|de|do|da|deu|custa|vai|ser|no valor|foi|me|deve|devendo|tem|vai|pagar|por|em|na|no|caixinha))$/i,'').trim()}while(a!==b);return a};
 const caixa=x=>{const m=x.match(/§(.)§/);return m?B[m[1].charCodeAt(0)-97]:null};
 const junta=(ant,v,dep)=>{const all=ant+' '+dep,n1=limpo(ant),n2=limpo(dep),pm=all.match(/‹(.)(.)›/),dm=all.match(/¤(.)/);let n=[n1,n2].filter(Boolean).join(', ');n=n?n[0].toUpperCase()+n.slice(1):'';if(pm)n+=` (${pm[1].charCodeAt(0)-192}/${pm[2].charCodeAt(0)-192})`;
  const x={t,n:n||'Sem nome',v,feito:FEITO.test(all),dia:dm?dia[dm[1].charCodeAt(0)-97]:0};
  if(t==='guardar'){const b=caixa(all);x.b=b?.id||'';x.n=b?.n||x.n;if(!b)x.obs='Depois escolha em qual caixinha'}else if(t==='pagar')Object.assign(x,palpite(x.n));L.push(x)};
 for(const p of s.split(/[;\n!?]+|,(?!\d)|\.(?=\s|$)/)){const M=[...p.matchAll(V)].filter(m=>!m.index||!/[\wÀ-ú]/.test(p[m.index-1])).map(m=>({i:m.index,f:m.index+m[0].length,v:cents(m[1]+(m[2]?','+m[2]:''))+(m[3]&&!m[2]?+m[3].padEnd(2,'0')*(1):0)})).filter(m=>m.v);
  if(!M.length){const u=L[L.length-1],x=limpo(p);if(u){if(FEITO.test(p))u.feito=true;const dm=p.match(/¤(.)/);if(dm)u.dia=dia[dm[1].charCodeAt(0)-97]}else if(x)L.pend=x;continue}
  if(M.length===1){junta((L.pend||'')+' '+p.slice(0,M[0].i),M[0].v,p.slice(M[0].f));L.pend='';continue}
  const antes=!!limpo(p.slice(0,M[0].i))||!!caixa(p.slice(0,M[0].i));let de=0;
  M.forEach((m,k)=>{const nx=M[k+1]?.i??p.length;if(!antes)return junta(k?'':p.slice(0,m.i),m.v,p.slice(m.f,nx));
   let dep=p.slice(m.f,nx);if(M[k+1]){const g=dep.match(/^\s*(?:(?:(?:que\s+)?(?:eu\s+)?(?:j[aá]\s+)?(?:est[aá]\s+|t[aá]\s+)?(?:paguei|pag[oa]s?|recebi|recebid[oa]|guardei|guardad[oa])(?=\s))|¤.|‹..›|(?:do|da|pelo|pela|por)\s+[^\s§¤‹]+|\s)*/i);dep=g?g[0]:''}
   junta(p.slice(de,m.i),m.v,dep);de=m.f+dep.length})}
 L.forEach(x=>{if(x.feito)x.obs=[t==='pagar'?'Já pago':t==='receber'?'Já recebido':'Já guardado',x.obs].filter(Boolean).join('. ')});return [...L]}
async function entender(txt,t){try{const z=await fetch('/api/perguntar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({codigo:cod,modo:'lista',texto:txt,lista:t,caixinhas:boxes().map(b=>b.n)}),signal:AbortSignal.timeout(15000)}),d=z.ok?await z.json():{};
  const L=(Array.isArray(d.itens)?d.itens:[]).map(x=>{const v=Math.round(+x.valor*100),n=String(x.nome||'').trim().slice(0,80);if(!(v>0&&v<1e11))return;const b=t==='guardar'&&boxes().find(b=>norm(b.n)===norm(x.caixinha)),k=+x.dia,y={t,n:b?b.n:n||'Sem nome',v,feito:x.feito===true,dia:t!=='guardar'&&k>=1&&k<=31?Math.floor(k):0};
   if(t==='guardar'){y.b=b?b.id:'';if(!b)y.obs='Depois escolha em qual caixinha'}if(t==='pagar')Object.assign(y,palpite(y.n));if(y.feito)y.obs=[t==='pagar'?'Já pago':t==='receber'?'Já recebido':'Já guardado',y.obs].filter(Boolean).join('. ');return y}).filter(Boolean);
  if(L.length)return L}catch{}return ouvir(txt,t)}
let parar=()=>{};D.addEventListener('close',()=>parar());
function falar(t){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;parar();
 dlg({pagar:'Falar o que tem a pagar',receber:'Falar o que tem a receber',guardar:'Falar o que vai guardar'}[t],`<p class="mut">Diga o nome e o valor de cada item. Por exemplo: ${{pagar:'“TIM 115 reais, internet 70, fatura do Nubank 300 já paguei”',receber:'“Arthur 45 reais do uber, pai mil reais do advogado”',guardar:'“mil reais no casamento, 500 na emergência já guardei”'}[t]}</p>
 <button type="button" class="btn or" id="vz"></button><p id="vs" role="status" class="mut"></p><label><span>O que eu entendi (dá para corrigir)</span><textarea id="x-t" rows="5"></textarea></label>`,'<button class="btn">Conferir</button>',async()=>{
  const x=$('x-t').value.trim();parar();if(!x)return 'Fale ou escreva alguma coisa primeiro.';$('vs').textContent='Entendendo…';const L=await entender(x,t);if($('vs'))$('vs').textContent='';if(!L.length)return 'Não achei nenhum valor. Diga o nome e quanto é.';if(cod)conferir(L)});
 document.activeElement?.blur();const TX=$('x-t'),BT=$('vz'),ST=$('vs');let on=false,rec=null,vazio=0;
 const pinta=()=>{BT.innerHTML=ic('mic')+(on?'Parar':TX.value?'Falar mais':'Falar');BT.setAttribute('aria-pressed',on);BT.classList.toggle('on',on)};
 const semVoz=m=>{on=false;ST.textContent=m;pinta()},TEC='Toque no texto abaixo e use o microfone do teclado.';
 function sessao(){const base=TX.value.trim();let fala='',erro='';rec=new SR();rec.lang='pt-BR';rec.interimResults=true;rec.continuous=false;const eu=rec;
  rec.onresult=e=>{if(rec!==eu)return;fala=[...e.results].map(x=>x[0].transcript).join(' ').trim();TX.value=[base,fala].filter(Boolean).join(', ');TX.scrollTop=1e6};
  rec.onerror=e=>erro=e.error;
  rec.onend=()=>{if(rec!==eu||!on)return;if(erro==='not-allowed')return semVoz('O microfone está bloqueado. Libere nas permissões do site ou use o microfone do teclado.');if(erro&&erro!=='no-speech'&&erro!=='aborted')return semVoz('A transcrição não funcionou neste navegador. '+TEC);
   vazio=fala?0:vazio+1;if(vazio>1)return semVoz('Parei de ouvir. Toque em Falar para continuar.');try{sessao()}catch{semVoz(TEC)}};
  rec.start()}
 parar=()=>{on=false;const x=rec;rec=null;try{x?.abort()}catch{}};
 if(!SR){BT.hidden=true;ST.textContent='Este navegador não transcreve sozinho. '+TEC;return}
 const liga=()=>{on=true;vazio=0;ST.textContent='Ouvindo…';try{sessao()}catch{semVoz(TEC)}pinta()};
 BT.onclick=()=>{if(on){parar();ST.textContent='';pinta()}else liga()};liga()}

/* IA: a pergunta e um resumo dos números vão para /api/perguntar, que confere o código no banco antes de responder */
const chat=[];let pens=false;
function contexto(){const T=today(),rs=c=>c/100,L=txs(),M={};
 for(const t of L){const m=t.d.slice(0,7);if(m<maisMes(T.slice(0,7),-12))continue;const x=M[m]??={entrou:0,saiu:0,gastos_por_tag:{},gastos_por_pagamento:{},ganhos_por_origem:{}},ad=(o,k)=>o[k]=Math.round((o[k]||0)*100+t.s)/100;
  if(t.k==='in'){ad(x,'entrou');ad(x.ganhos_por_origem,t.n||'Sem descrição')}if(t.k==='out'&&t.s){ad(x,'saiu');ad(x.gastos_por_tag,tag(t.g).n);ad(x.gastos_por_pagamento,payN(t)||'Não informado')}}
 for(const m in M)M[m].guardou=rs(guardados(m+'-01',moEnd(m+'-01')).reduce((s,x)=>s+x.v,0));
 const C={};for(let i=-2;i<3;i++){const m=maisMes(T.slice(0,7),i),l=contas(m);if(l.length)C[m]=l.map(c=>({tipo:c.t,nome:c.t==='guardar'?boxes().find(b=>b.id===c.b)?.n||c.n:c.n,valor:rs(valor(c)),feito:paga(c),...(c.dia?{dia:c.dia}:{}),...(atrasada(c)?{atrasada:true}:{})}))}
 return{hoje:T,saldo_disponivel:rs((cfg.open||0)+net()),credito_ainda_sem_pagar:Object.fromEntries(Object.entries(aberto).filter(e=>e[1]>0).map(([k,v])=>[bkN(k),rs(v)])),limite_de_gastos_do_mes:cfg.lim?rs(cfg.lim):null,caixinhas:boxes().map(b=>({nome:b.n,guardado:rs(boxBal(b.id)),meta:b.goal?rs(b.goal):null,prazo:b.dl||null})),totais_por_mes:M,contas_do_mes:C,
  ultimos_registros:L.slice(0,250).map(t=>[t.d,{out:'gasto',in:'ganho',save:'guardou',draw:'retirou'}[t.k],rs(t.v),t.k==='out'?tag(t.g).n:t.b?boxes().find(b=>b.id===t.b)?.n:'',t.n,payN(t)].join(' | '))}}
function drawChat(){$('chat').innerHTML=chat.map(m=>`<div class="${m.eu?'eu':'ela'}">${esc(m.x)}</div>`).join('')+(pens?'<div class="ela mut">Pensando…</div>':'');$('sug').hidden=!!chat.length}
async function perguntar(x){x=x.trim();if(!x||pens)return;const h=chat.filter(m=>!m.err).slice(-8).map(m=>({role:m.eu?'user':'assistant',content:m.x}));const eu={eu:1,x};chat.push(eu);pens=true;$('iq').value='';$('igo').disabled=true;drawChat();scrollTo(0,document.body.scrollHeight);
 let y,err=1;const c0=cod;try{const z=await fetch('/api/perguntar',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({codigo:cod,pergunta:x,historico:h,dados:contexto()}),signal:AbortSignal.timeout(58000)}),d=await z.json().catch(()=>({}));
  if(d.resposta){y=d.resposta;err=0}else y={sem_chave:'A IA ainda não está ligada. Falta colocar a chave ANTHROPIC_API_KEY na Vercel. O passo a passo está no README.',chave:'A chave da IA na Vercel não foi aceita. Confira se ela foi copiada inteira.',credito:'A conta da IA está sem crédito.',codigo:'O código não foi aceito. Feche e abra o painel de novo.'}[d.erro]||'A IA não respondeu agora. Tente de novo em instantes.'}catch{y='Não consegui falar com a IA. Confira a internet e tente de novo.'}
 pens=false;$('igo').disabled=false;if(cod!==c0)return;eu.err=err;chat.push({x:y,err});drawChat();$('chat').lastElementChild?.scrollIntoView({block:'nearest'})}
$('iform').onsubmit=e=>{e.preventDefault();perguntar($('iq').value)};
$('sug').innerHTML=['Onde eu mais gastei este mês?','Quanto falta pagar este mês?','O que posso cortar para guardar mais?','Quanto preciso guardar por mês para bater minhas metas?'].map(x=>`<button type="button">${x}</button>`).join('');$('sug').onclick=e=>{const b=e.target.closest('button');if(b)perguntar(b.textContent)};

/* navegação */
const N=[['inicio','Início','home'],['contas','Contas','cal'],['+','Anotar','plus'],['resumo','Resumo','chart'],['extrato','Extrato','list'],['caixinhas','Caixinhas','box'],['ia','Perguntar','ask']],V=['inicio','contas','resumo','extrato','caixinhas','ia','ajustes'];
document.querySelector('nav').insertAdjacentHTML('beforeend',N.map(([v,n,i])=>v==='+'?`<button class="add" data-n="+" aria-label="Anotar"><i>${ic(i)}</i><b>Anotar</b></button>`:`<button data-n="${v}"${v==='extrato'||v==='ia'?' class="dk"':''}>${ic(i)}${n}</button>`).join(''));
document.querySelector('nav').onclick=e=>{const b=e.target.closest('[data-n]');if(!b)return;if(b.dataset.n==='+'){go('inicio');$('amt').focus();$('form').scrollIntoView({block:'start'})}else go(b.dataset.n)};
function go(v,h=true){view=V.includes(v)?v:'inicio';draw();scrollTo(0,0);if(h)try{history.replaceState(null,'','#'+view)}catch{}}
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(V.includes(v)&&v!==view)go(v,false)});
$('ask').innerHTML=ic('ask');$('ask').onclick=()=>go('ia');$('gear').innerHTML=ic('gear');$('gear').onclick=()=>go('ajustes');$('prev').innerHTML=ic('left');$('next').innerHTML=ic('right');
$('eye').onclick=()=>{hide=!hide;try{localStorage.setItem('fin-hide',hide?'1':'0')}catch{}draw()};
function draw(){memoT=null;
 for(const v of V)$('v-'+v).hidden=v!==view;$('per').hidden=!['resumo','extrato'].includes(view);
 document.querySelectorAll('nav [data-n]').forEach(b=>b.dataset.n===view||view==='extrato'&&b.dataset.n==='resumo'&&innerWidth<900?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 $('ttl').textContent={inicio:'Oi, Guilherme',contas:'Contas do mês',ia:'Perguntar à IA',resumo:'Resumo',extrato:'Extrato',caixinhas:'Caixinhas',ajustes:'Ajustes'}[view];
 $('eye').innerHTML=ic(hide?'off':'eye');$('eye').setAttribute('aria-label',hide?'Mostrar valores':'Esconder valores');
 txs();if(view==='inicio')drawHome();if(view==='contas')drawContas();if(view==='ia')drawChat();if(!$('per').hidden)drawPer();if(view==='resumo')drawRes();if(view==='extrato')drawList();if(view==='caixinhas')drawBoxes();if(view==='ajustes')drawSet()}
let day0=today();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today()!==day0){if(per.r===day0)per.r=today();day0=today();draw()}});

/* dados: tudo mora no Supabase, então fechar a página ou trocar de aparelho não perde nada */
const note=m=>{$('note').textContent=m||'';$('note').hidden=!m};
let busy=false,saiu=0;
function guardar(linhas){rows=new Map(linhas.map(r=>[r.id,r]));ready=true;rebuild();draw();if(document.activeElement?.id!=='nt')drawForm()}
async function load(){if(!cod||busy)return;busy=true;const v0=ver,c=cod;
 try{const d=await rpc('financas_ler',{});if(c===cod){note('');if(v0===ver)guardar(d.linhas)}}
 catch(e){if(c===cod){if(e.code==='trava')trancar(e);else note('Sem conexão. Estes dados podem estar desatualizados.')}}
 busy=false}
/* o código fica só na memória da página: fechou, pede de novo */
const tempo=s=>s>=5400?`${Math.ceil(s/3600)} horas`:s>90?`${Math.ceil(s/60)} minutos`:'1 minuto';
function aviso(m){$('lerr').textContent=m||'';$('lerr').hidden=!m}
function trancar(e){cod='';chat.length=0;rows=new Map();ready=false;rebuild();if(D.open)D.close();$('toast').hidden=true;draw();document.body.classList.add('fora');$('login').hidden=false;$('cod').value='';aviso(e?.espera?`Muitas tentativas erradas. Tente de novo em ${tempo(e.espera)}.`:'');$('cod').focus()}
let abrindo=false;
async function abrir(){const v=$('cod').value.replace(/\D/g,'');if(v.length!==3||abrindo)return;abrindo=true;aviso('Abrindo…');
 try{const d=await rpc('financas_ler',{},v);cod=v;aviso('');$('cod').value='';$('cod').blur();document.body.classList.remove('fora');$('login').hidden=true;note('');guardar(d.linhas)}
 catch(e){$('cod').value='';aviso(e.code!=='trava'?'Não consegui abrir. Confira a internet e tente de novo.':e.espera?`Muitas tentativas erradas. Tente de novo em ${tempo(e.espera)}.`:'Código errado. Tente de novo.');$('cod').focus()}
 abrindo=false}
$('cod').oninput=()=>{$('cod').value=$('cod').value.replace(/\D/g,'').slice(0,3);if($('cod').value.length===3)abrir()};
$('entrar').onsubmit=e=>{e.preventDefault();$('cod').value.length===3?abrir():aviso('Digite os 3 números.')};
document.addEventListener('visibilitychange',()=>{if(document.hidden){saiu=Date.now();return}if(cod&&saiu&&Date.now()-saiu>3e5)trancar();else load()});
addEventListener('pageshow',e=>{if(e.persisted&&cod)trancar()});addEventListener('online',load);
setInterval(()=>{if(!document.hidden)load()},30000);
{const h=location.hash.slice(1);if(V.includes(h))view=h;draw();drawForm();$('login').hidden=false;$('cod').focus()}
}
