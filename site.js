/* search, theme and offline use, shared by every page */
(()=>{
const H=document.documentElement,B={
'Search this website':['इस वेबसाइट में खोजें','या वेबसाइटवर शोधा'],'Switch to dark':['डार्क थीम करें','डार्क थीम करा'],'Switch to light':['लाइट थीम करें','लाइट थीम करा'],'Close':['बंद करें','बंद करा'],
'Try "tax" or "resume"':['"आयकर" या "GST" लिखकर देखें','"आयकर" किंवा "GST" लिहून पाहा'],'Nothing found. Try a shorter word.':['कुछ नहीं मिला। छोटा शब्द आज़माएँ।','काही सापडले नाही. लहान शब्द वापरून पाहा.'],
'How to use this site':['यह साइट कैसे इस्तेमाल करें','ही साइट कशी वापरायची'],'What brings you here?':['आप यहाँ किसलिए आए हैं?','तुम्ही येथे कशासाठी आलात?'],'Start with these':['इनसे शुरू करें','यापासून सुरुवात करा'],'Good to know':['काम की बातें','उपयोगी माहिती'],
'I am hiring':['मैं भर्ती कर रहा हूँ','मला भरती करायची आहे'],'I am a CA student':['मैं CA छात्र हूँ','मी CA विद्यार्थी आहे'],'I run a business':['मैं कारोबार चलाता हूँ','मी व्यवसाय चालवतो'],'I want to sort out my money':['मुझे अपना पैसा सँभालना है','मला माझे पैसे नीट करायचे आहेत'],'I like software and AI':['मुझे सॉफ़्टवेयर और AI पसंद है','मला सॉफ्टवेअर आणि AI आवडते'],'I just want to relax':['मुझे बस आराम करना है','मला फक्त आराम करायचा आहे'],
'Rest the mouse on a year, country or tile to open it. On a phone, tap it.':['साल, देश या टाइल पर माउस रखें, वह खुल जाएगी। फ़ोन पर छुएँ।','वर्ष, देश किंवा टाइलवर माउस ठेवा, ते उघडेल. फोनवर स्पर्श करा.'],'Press Ctrl and K, or the search icon, to find anything.':['कुछ भी खोजने के लिए Ctrl और K या खोज आइकन दबाएँ।','काहीही शोधण्यासाठी Ctrl आणि K किंवा शोध चिन्ह दाबा.'],'Change the language or the light and dark colours at the top.':['भाषा या हल्के और गहरे रंग ऊपर से बदलें।','भाषा किंवा फिके व गडद रंग वरून बदला.'],'The tools and templates are free, and need no sign-up.':['टूल और टेम्पलेट मुफ़्त हैं, साइन-अप नहीं चाहिए।','साधने आणि टेम्पलेट मोफत आहेत, साइन-अप लागत नाही.'],
'Page':['पेज','पेज'],'Tool':['टूल','साधन'],'Excel':['Excel','Excel'],'Action':['काम','कृती'],'Link copied':['लिंक कॉपी हो गया','लिंक कॉपी झाली'],'Could not copy':['कॉपी नहीं हुआ','कॉपी झाले नाही']};
const S=[ // label, hi, mr, kind, link, extra words
['About Omkar','Omkar के बारे में','Omkar बद्दल','Page','./#about','bio story background photo'],
['Work history','काम का अनुभव','कामाचा अनुभव','Page','./#work','jobs experience verve persistent srbc career'],
['My work in detail','मेरा काम विस्तार से','माझे काम सविस्तर','Page','work.html','countries month-end skills persistent audit'],
['Saarthi planner','सारथी प्लानर','सारथी प्लॅनर','Page','saarthi.html','app habits sync widget'],
['Projects','प्रोजेक्ट','प्रोजेक्ट','Page','./#built','apps software saarthi gambit chess company os'],
['Task demo','टास्क डेमो','टास्क डेमो','Page','saarthi.html#lab','try sentence saarthi automation ai sentence'],
['Finance quiz','फ़ाइनेंस क्विज़','फायनान्स क्विझ','Page','posts.html#quiz','ind as writing posts'],
['My LinkedIn posts','मेरी LinkedIn पोस्ट','माझ्या LinkedIn पोस्ट','Page','posts.html','blog articles writing linkedin'],
['Take a break','थोड़ा विराम लें','थोडा विराम घ्या','Page','break.html','relax free fun'],
['Play chess','शतरंज खेलें','बुद्धिबळ खेळा','Page','break.html#chess','game puzzle mate famous'],
['Calm sounds','शांत ध्वनियाँ','शांत ध्वनी','Page','break.html#sounds','music rain sleep focus'],
['Breathing and meditation','साँस और ध्यान','श्वास आणि ध्यान','Page','break.html#breathe','timer bell vipassana calm'],
['Free books','मुफ़्त किताबें','मोफत पुस्तके','Page','break.html#read','read ca student study'],
['Podcasts','पॉडकास्ट','पॉडकास्ट','Page','break.html#listen','listen audio'],
['How to use this site','यह साइट कैसे इस्तेमाल करें','ही साइट कशी वापरायची','Action',()=>openGuide(),'help guide start tour'],
['My certificates','मेरे प्रमाणपत्र','माझी प्रमाणपत्रे','Page','certificates.html','verify credential nism icai irdai licence education'],
['Résumé','रेज़्यूमे','रेझ्युमे','Page','resume.html','resume cv pdf'],
['Book a meeting','मीटिंग बुक करें','मीटिंग बुक करा','Page','./#meet','appointment call schedule mentor guidance placement student career connect'],
['Write to Omkar','Omkar को लिखें','Omkar ला लिहा','Page','./#contact','email mail contact linkedin message hire'],
['All free tools','सभी मुफ़्त टूल','सर्व मोफत साधने','Page','tools.html','calculators'],
['All Excel templates','सभी Excel टेम्पलेट','सर्व Excel टेम्पलेट','Page','templates.html','spreadsheet download'],
['Income tax calculator','आयकर कैलकुलेटर','आयकर कॅल्क्युलेटर','Tool','tools.html#tax','regime hra nps 80c'],
['Buy or rent a home','घर खरीदें या किराया','घर विकत की भाडे','Tool','tools.html#home','house property'],
['Loan EMI calculator','लोन EMI कैलकुलेटर','कर्ज EMI कॅल्क्युलेटर','Tool','tools.html#emi','interest prepayment'],
['Monthly money planner','मासिक पैसा प्लानर','मासिक पैसा नियोजक','Tool','tools.html#planner','budget expenses savings'],
['GST calculator and rules','GST कैलकुलेटर और नियम','GST कॅल्क्युलेटर व नियम','Tool','tools.html#gst','cgst sgst igst'],
['GST invoice maker','GST इनवॉइस बनाएँ','GST बीजक तयार करा','Tool','tools.html#invoice','bill pdf print'],
['13-week cash flow','13 हफ़्ते का कैश फ़्लो','13 आठवड्यांचा कॅश फ्लो','Tool','tools.html#forecast','forecast'],
['Month-end close planner','माह के अंत का प्लानर','महिनाअखेर नियोजक','Tool','tools.html#close','checklist due dates'],
['Project check, NPV and IRR','प्रोजेक्ट जाँच, NPV और IRR','प्रकल्प तपासणी, NPV आणि IRR','Tool','tools.html#project','investment payback'],
['Lease or buy','लीज़ या खरीद','लीज की खरेदी','Tool','tools.html#lease','equipment'],
['Break-even','ब्रेक-ईवन','ब्रेक-इव्हन','Tool','tools.html#breakeven','profit'],
['Cash cycle','कैश साइकल','कॅश सायकल','Tool','tools.html#cash','working capital'],
['Monthly budget','मासिक बजट','मासिक बजेट','Excel','templates.html#budget','xlsx'],
['Loan schedule','लोन शेड्यूल','कर्ज वेळापत्रक','Excel','templates.html#loan','xlsx emi'],
['Month-end close tracker','क्लोज़िंग ट्रैकर','क्लोजिंग ट्रॅकर','Excel','templates.html#close','xlsx'],
['13-week cash flow sheet','13 हफ़्ते की कैश फ़्लो शीट','13 आठवड्यांची कॅश फ्लो शीट','Excel','templates.html#cash','xlsx'],
['GST invoice sheet','GST इनवॉइस शीट','GST बीजक शीट','Excel','templates.html#invoice','xlsx'],
['Project check sheet','प्रोजेक्ट जाँच शीट','प्रकल्प तपासणी शीट','Excel','templates.html#project','xlsx npv irr'],
['Change light or dark theme','लाइट या डार्क थीम बदलें','लाइट किंवा डार्क थीम बदला','Action',()=>flip(),'mode night'],
['Copy the link to this page','इस पेज का लिंक कॉपी करें','या पेजची लिंक कॉपी करा','Action',()=>copy(),'share']];
const li=()=>H.lang==='hi'?0:H.lang==='mr'?1:-1,t=x=>li()<0?x:(B[x]||[])[li()]||x,name=s=>s[li()+1];
const el=(n,a={},...k)=>{const e=document.createElement(n);for(const i in a)e.setAttribute(i,a[i]);e.append(...k);return e};
const icon=d=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');p.setAttribute('d',d);s.append(p);return s};
const SUN='M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',MOON='M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z';
let gone=0;const toast=x=>{document.querySelector('.toast')?.remove();const e=el('div',{class:'toast',role:'status'});(document.querySelector('dialog[open]')||document.body).append(e);e.textContent=t(x);clearTimeout(gone);gone=setTimeout(()=>e.remove(),2200)};
const dark=()=>H.style.colorScheme?H.style.colorScheme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
const flip=()=>{const to=dark()?'light':'dark';H.style.colorScheme=to;try{localStorage.setItem('theme',to)}catch{}paint()};
const copy=async()=>{const u=location.href;try{await navigator.clipboard.writeText(u);toast('Link copied')}catch{toast('Could not copy')}};
const themes=[],finds=[];
const paint=()=>{const d=dark();helps.forEach(b=>{b.setAttribute('aria-label',t('How to use this site'));b.title=t('How to use this site')});themes.forEach(b=>{b.replaceChildren(icon(d?SUN:MOON));b.setAttribute('aria-label',t(d?'Switch to light':'Switch to dark'));b.title=b.getAttribute('aria-label')});finds.forEach(b=>{b.setAttribute('aria-label',t('Search this website'));b.title=t('Search this website')+' (Ctrl K)'});input.placeholder=t('Try "tax" or "resume"');input.setAttribute('aria-label',t('Search this website'));shut.textContent=t('Close');list.setAttribute('aria-label',t('Search this website'))};
const box=el('dialog',{id:'find'}),input=el('input',{type:'text',role:'combobox','aria-expanded':'true','aria-controls':'found-list','aria-autocomplete':'list',autocomplete:'off',spellcheck:'false',enterkeyhint:'go'}),shut=el('button',{type:'button'}),list=el('ul',{id:'found-list',role:'listbox'}),none=el('p',{role:'status',hidden:''});
box.append(el('div',{class:'row'},input,shut),list,none);document.body.append(box);
const flat=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u093c]/g,'');let hits=[],at=0;
const mark=()=>[...list.children].forEach((e,i)=>{e.setAttribute('aria-selected',i===at);if(i===at){input.setAttribute('aria-activedescendant',e.id);e.scrollIntoView({block:'nearest'})}});
const look=()=>{const q=flat(input.value).split(/\s+/).filter(Boolean);hits=S.filter(s=>{const h=flat([s[0],s[1],s[2],s[3],s[5]].join(' '));return q.every(w=>h.includes(w))});if(q.length)hits.sort((a,b)=>flat(name(b)).startsWith(q[0])-flat(name(a)).startsWith(q[0]));at=0;
list.replaceChildren(...hits.map((s,i)=>{const e=el('li',{role:'option',id:'f'+i},el('span',{},name(s)),el('small',{},t(s[3])));e.onclick=()=>use(s);e.onpointermove=()=>{if(at!==i){at=i;mark()}};return e}));none.textContent=t('Nothing found. Try a shorter word.');none.hidden=hits.length>0;if(!hits.length)input.removeAttribute('aria-activedescendant');mark()};
const use=s=>{if(box.open)box.close();if(typeof s[4]==='function')return s[4]();const u=new URL(s[4],location.href),same=u.pathname===location.pathname||(/\/(index\.html)?$/.test(u.pathname)&&/\/(index\.html)?$/.test(location.pathname));if(same&&u.hash){if(location.hash===u.hash){const e=document.querySelector(u.hash);e&&e.scrollIntoView()}else location.hash=u.hash;return}if(li()>=0)u.searchParams.set('lang',H.lang);location.href=u};
const open=()=>{input.value='';look();box.showModal();input.focus()};
input.oninput=look;shut.onclick=()=>box.close();box.onclick=e=>{if(e.target===box)box.close()};
input.onkeydown=e=>{if(e.isComposing)return;const n=hits.length;if(e.key==='ArrowDown'&&n){e.preventDefault();at=(at+1)%n;mark()}else if(e.key==='ArrowUp'&&n){e.preventDefault();at=(at+n-1)%n;mark()}else if(e.key==='Enter'){e.preventDefault();hits[at]&&use(hits[at])}};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(box.open)box.close();else if(!document.querySelector('dialog[open]'))open()}});
/* a short guide: say why you came, and it points to the right places */
const WHO=[['I am hiring',['My work in detail','Résumé','My certificates','Book a meeting']],['I am a CA student',['Free books','My LinkedIn posts','Book a meeting']],['I run a business',['GST calculator and rules','13-week cash flow','GST invoice maker','All Excel templates']],['I want to sort out my money',['Monthly money planner','Income tax calculator','Buy or rent a home','Loan EMI calculator']],['I like software and AI',['Projects','Saarthi planner','Task demo','All free tools']],['I just want to relax',['Play chess','Calm sounds','Breathing and meditation','Podcasts']]],TIPS=['Rest the mouse on a year, country or tile to open it. On a phone, tap it.','Press Ctrl and K, or the search icon, to find anything.','Change the language or the light and dark colours at the top.','The tools and templates are free, and need no sign-up.'];let who=0;
const guide=el('dialog',{id:'guide'});document.body.append(guide);guide.onclick=e=>{if(e.target===guide)guide.close()};
const drawGuide=()=>{const h=el('h2',{id:'gh'},t('How to use this site')),x=el('button',{type:'button',class:'gx'},t('Close')),p=el('div',{class:'gw',role:'group','aria-label':t('What brings you here?')}),go=el('div',{class:'gg'}),ti=el('ul',{class:'gt'},...TIPS.map(k=>el('li',{},t(k))));x.onclick=()=>guide.close();const pickWho=i=>{who=i;[...p.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i));go.replaceChildren(...WHO[i][1].map(k=>{const s=S.find(s=>s[0]===k),b=el('button',{type:'button'},name(s));b.onclick=()=>{guide.close();use(s)};return b}))};
WHO.forEach(([k],i)=>{const b=el('button',{type:'button'},t(k));b.onclick=()=>pickWho(i);let id=0;b.onpointerenter=e=>{if(e.pointerType==='mouse')id=setTimeout(()=>pickWho(i),120)};b.onpointerleave=()=>clearTimeout(id);p.append(b)});pickWho(who);guide.setAttribute('aria-labelledby','gh');guide.replaceChildren(el('div',{class:'gh'},h,x),el('h3',{},t('What brings you here?')),p,el('h3',{},t('Start with these')),go,el('h3',{},t('Good to know')),ti)};
const openGuide=()=>{drawGuide();guide.showModal()};document.querySelectorAll('[data-guide]').forEach(b=>b.onclick=openGuide);const helps=[];
const kit=()=>{const q=el('button',{type:'button'});q.append(icon('M9 9a3 3 0 1 1 4.500 2.600c-1 .6-1.500 1.200-1.500 2.400M12 17.500v.1M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19z'));q.onclick=openGuide;helps.push(q);const f=el('button',{type:'button'}),m=el('button',{type:'button'});f.append(icon('M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.2 16.2L21 21'));f.onclick=open;m.onclick=flip;finds.push(f);themes.push(m);return el('div',{class:'kits'},q,f,m)};
document.querySelectorAll('[data-kit]').forEach(e=>e.replaceWith(kit()));
paint();new MutationObserver(paint).observe(H,{attributes:true,attributeFilter:['lang']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',paint);
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();
