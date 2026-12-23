// Interactive "Experience LOCATOR live" demo from the reference landing page:
// a stylised Dubai map with sample vehicles, the desktop platform layout and the
// mobile app flow. Plain DOM code, no libraries. Loaded only when the demo is
// about to scroll into view (see LiveDemoLoader), so it costs nothing up front.
//
// The code below is the reference script unchanged, wrapped so it runs once.

let started = false;

export function initLiveDemo() {
  if (started || !document.getElementById("lv")) return;
  started = true;
    (function(){
      var root=document.getElementById('lv'); if(!root) return;
      var NS='http://www.w3.org/2000/svg', svg=document.getElementById('lvMap'), wrap=document.getElementById('lvWrap');
      var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var COL={moving:'#2fa84f',idling:'#f5a524',parking:'#e5352b',nosignal:'#9aa0a6'};
      var LBL={moving:'Moving',idling:'Idling',parking:'Parking',nosignal:'No Signal'};
      function $(id){return document.getElementById(id);}
      function E(tag,a,p){var e=document.createElementNS(NS,tag);for(var k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e;}
      function smooth(p){var d='M'+p[0][0]+' '+p[0][1];for(var i=0;i<p.length-1;i++){var p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
        d+=' C'+(p1[0]+(p2[0]-p0[0])/6).toFixed(1)+' '+(p1[1]+(p2[1]-p0[1])/6).toFixed(1)+','+(p2[0]-(p3[0]-p1[0])/6).toFixed(1)+' '+(p2[1]-(p3[1]-p1[1])/6).toFixed(1)+','+p2[0]+' '+p2[1];}return d;}
      function poly(p){return 'M'+p.map(function(q){return q[0]+' '+q[1];}).join(' L');}
      function track(ev,extra){window.dataLayer=window.dataLayer||[];var o={event:ev};for(var k in extra)o[k]=extra[k];dataLayer.push(o);}
      var engaged=false;function engage(){if(!engaged){engaged=true;track('demo_engaged',{});}var h=$('lvHint');if(h)h.remove();}

      /* ---------- UAE time (Asia/Dubai) ---------- */
      var fmt=null;try{fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Dubai',weekday:'short',day:'2-digit',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});}catch(e){}
      function parts(minAgo){var d=new Date(Date.now()-(minAgo||0)*60000),o={};
        if(fmt){fmt.formatToParts(d).forEach(function(p){o[p.type]=p.value;});}
        else{o={weekday:d.toDateString().slice(0,3),day:('0'+d.getDate()).slice(-2),month:d.toLocaleString('en',{month:'long'}),year:d.getFullYear(),hour:('0'+d.getHours()).slice(-2),minute:('0'+d.getMinutes()).slice(-2),second:('0'+d.getSeconds()).slice(-2)};}
        if(o.hour==='24')o.hour='00';o.mm=('0'+(['January','February','March','April','May','June','July','August','September','October','November','December'].indexOf(o.month)+1)).slice(-2);return o;}
      function stamp(minAgo){var o=parts(minAgo);return o.day+'/'+o.mm+'/'+o.year+' '+o.hour+':'+o.minute+':'+o.second;}
      function hm(minAgo){var o=parts(minAgo);return o.hour+':'+o.minute;}
      function clock(){var o=parts(0);return o.weekday+', '+o.day+' '+o.month+' '+o.year+' '+o.hour+':'+o.minute+':'+o.second;}

      /* ---------- MAP DATA (stylised Dubai) ---------- */
      var COAST=[[0,430],[120,365],[230,305],[330,252],[430,200],[540,150],[640,108],[740,70],[860,30],[1000,-10]];
      function coastY(x){for(var i=0;i<COAST.length-1;i++){var a=COAST[i],b=COAST[i+1];if(x>=a[0]&&x<=b[0])return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]);}return 0;}
      var HW='#fde293',HWK='#f3c04f',RD='#fff',RDK='#dadce0';
      var ROADS={
        khail:{w:8,c:HW,k:HWK,hw:1,p:[[60,620],[200,535],[330,475],[450,420],[560,370],[660,330],[760,290],[850,270],[1000,240]]},
        szr:{w:10,c:HW,k:HWK,hw:1,p:[[0,540],[140,470],[260,410],[370,355],[470,305],[570,255],[650,215],[720,185],[790,170],[860,150],[1000,110]]},
        beach:{w:5,c:RD,k:RDK,p:[[0,462],[120,397],[230,337],[330,284],[430,232],[540,182],[640,140],[740,104]]},
        wasl:{w:4,c:RD,k:RDK,p:[[230,372],[330,320],[430,268],[540,218],[620,182],[700,150]]},
        c1:{w:4.5,c:RD,k:RDK,p:[[120,397],[150,465],[200,535]]},
        c2:{w:4.5,c:RD,k:RDK,p:[[330,284],[370,355],[450,420]]},
        c3:{w:4.5,c:RD,k:RDK,p:[[540,182],[570,255],[610,350]]},
        c4:{w:4.5,c:RD,k:RDK,p:[[640,140],[650,215],[660,330]]},
        m1:{w:2.5,c:RD,k:'#e3e5e8',p:[[270,430],[300,480],[330,475]]},
        m2:{w:2.5,c:RD,k:'#e3e5e8',p:[[480,330],[500,372],[520,388]]},
        m3:{w:2.5,c:RD,k:'#e3e5e8',p:[[700,190],[715,240],[730,300]]},
        m4:{w:2.5,c:RD,k:'#e3e5e8',p:[[80,500],[110,560],[140,600]]},
        m5:{w:2.5,c:RD,k:'#e3e5e8',p:[[800,200],[870,180],[940,165]]}
      };
      var RNAME={szr:'Sheikh Zayed Road',khail:'Al Khail Road',beach:'Jumeirah Beach Road',c4:'Financial Centre Road'};
      var AREAS=[{n:'JLT',x:80,y:528},{n:'Al Barsha',x:255,y:458},{n:'Umm Suqeim',x:282,y:350},{n:'Al Safa',x:470,y:258},{n:'Al Quoz',x:500,y:352},{n:'Downtown Dubai',x:592,y:302},{n:'Business Bay',x:720,y:362},{n:'Trade Centre',x:738,y:244},{n:'Al Karama',x:868,y:205},{n:'Deira',x:890,y:92}];
      var POIS=[{n:'Mall of the Emirates',x:236,y:426,c:'#1a73e8'},{n:'The Dubai Mall',x:606,y:288,c:'#1a73e8'},{n:'Burj Khalifa',x:556,y:326,c:'#12a6a0'},{n:'Burj Al Arab',x:292,y:250,c:'#12a6a0'},{n:'Zabeel Park',x:770,y:250,c:'#1e8e3e'}];

      /* ---------- DRAW MAP ---------- */
      E('rect',{x:-500,y:-500,width:2000,height:1600,fill:'#f1f3f4','class':'m-land'});
      var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
      var gB=E('g',{fill:'#e6e8eb','class':'m-blk'});
      for(var i=0;i<260;i++){var bx=rnd()*1000,by=rnd()*640;if(by<coastY(bx)+26)continue;var bw=10+rnd()*18,bh=7+rnd()*12;
        E('rect',{x:bx.toFixed(0),y:by.toFixed(0),width:bw.toFixed(0),height:bh.toFixed(0),rx:1.5,transform:'rotate(-28 '+bx.toFixed(0)+' '+by.toFixed(0)+')'},gB);}
      [[520,212,26,13],[300,500,22,11],[612,300,16,9],[180,560,18,9],[770,262,30,15]].forEach(function(p){E('ellipse',{cx:p[0],cy:p[1],rx:p[2],ry:p[3],fill:'#c5e8c5','class':'m-park',transform:'rotate(-28 '+p[0]+' '+p[1]+')'});});
      E('path',{d:smooth(COAST)+' L1000 -500 L-500 -500 L-500 430 Z',fill:'#aadaff','class':'m-water'});
      E('path',{d:smooth([[770,50],[790,110],[775,160],[800,215],[850,250],[905,320],[1000,370]]),fill:'none',stroke:'#aadaff','class':'m-water-s','stroke-width':15,'stroke-linecap':'round'});
      E('circle',{cx:292,cy:256,r:5,fill:'#f1f3f4','class':'m-isl'});
      var palm=E('g',{transform:'translate(205,318) rotate(-29)',stroke:'#f1f3f4','class':'m-palm','stroke-linecap':'round',fill:'none'});
      E('path',{d:'M0 6 L0 -104','stroke-width':8},palm);
      for(var f=0;f<8;f++){var fy=-34-f*9,fl=20+Math.min(f,4)*2.5;E('path',{d:'M0 '+fy+' L'+(-fl)+' '+(fy-12)+' M0 '+fy+' L'+fl+' '+(fy-12),'stroke-width':3.6},palm);}
      E('path',{d:'M-66 -72 A66 66 0 1 1 66 -72','stroke-width':6},palm);
      var gR=E('g',{fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});
      var order=['m1','m2','m3','m4','m5','c1','c2','c3','c4','wasl','beach','khail','szr'];
      order.forEach(function(k){var r=ROADS[k];r.d=smooth(r.p);E('path',{d:r.d,stroke:r.k,'class':'m-rk','stroke-width':r.w+2.5},gR);});
      order.forEach(function(k){var r=ROADS[k];E('path',{d:r.d,stroke:r.c,'class':r.hw?'m-hw':'m-rf','stroke-width':r.w},gR);});
      // traffic layer
      var gT=E('g',{fill:'none','stroke-linecap':'round','stroke-width':4,style:'display:none'});
      [['szr',0,4,'#1e8e3e'],['szr',4,6,'#f29900'],['szr',6,8,'#d93025'],['szr',8,10,'#1e8e3e'],['khail',0,5,'#1e8e3e'],['khail',5,7,'#f29900'],['khail',7,8,'#1e8e3e'],['beach',0,5,'#1e8e3e'],['beach',5,7,'#f29900'],['wasl',0,5,'#1e8e3e']]
        .forEach(function(s){E('path',{d:smooth(ROADS[s[0]].p.slice(s[1],s[2]+1)),stroke:s[3]},gT);});
      // labels
      var gL=E('g',{});
      function label(x,y,txt,o,p){var a={x:x,y:y,'text-anchor':'middle','font-size':11.5,'font-weight':500,fill:'#5f6368',stroke:'#fff','stroke-width':3,'stroke-linejoin':'round','paint-order':'stroke','class':'m-lbl'};for(var k in o)a[k]=o[k];var t=E('text',a,p||gL);t.textContent=txt;return t;}
      AREAS.forEach(function(a){label(a.x,a.y,a.n);});
      label(420,92,'Arabian Gulf',{'font-size':14,'font-style':'italic',fill:'#4f8fd6',stroke:'none','class':''});
      label(92,214,'Palm Jumeirah',{'font-size':11.5,'font-style':'italic',fill:'#4f8fd6',stroke:'none','class':''});
      label(470,300,'Sheikh Zayed Rd',{'font-size':10,fill:'#6d5200',transform:'rotate(-27 470 300)'});
      label(395,452,'Al Khail Rd',{'font-size':10,fill:'#6d5200',transform:'rotate(-24 395 452)'});
      label(380,236,'Jumeirah Beach Rd',{'font-size':9.5,fill:'#70757a',transform:'rotate(-27 380 236)'});
      // POI layer
      var gP=E('g',{});
      POIS.forEach(function(p){var g=E('g',{transform:'translate('+p.x+' '+p.y+')'},gP);E('circle',{r:5.5,fill:p.c,stroke:'#fff','stroke-width':1.8},g);
        label(9,4,p.n,{'text-anchor':'start','font-size':10.5,fill:p.c},g);});
      // Zone layer (geofences)
      var gZ=E('g',{});
      function zoneTag(x,y,txt){var g=E('g',{transform:'translate('+x+' '+y+')'},gZ);var w=txt.length*5.6+16;E('rect',{x:-w/2,y:-10,width:w,height:19,rx:9.5,fill:'#1360ee'},g);var t=E('text',{x:0,y:3.5,'text-anchor':'middle','font-size':9.5,'font-weight':600,fill:'#fff'},g);t.textContent=txt;}
      E('circle',{cx:650,cy:213,r:36,fill:'rgba(19,96,238,.09)',stroke:'#1360ee','stroke-width':1.5,'stroke-dasharray':'5 4'},gZ);zoneTag(650,262,'Locator Dubai Office');
      E('path',{d:'M400 362 L470 340 L486 392 L416 414 Z',fill:'rgba(124,58,237,.08)',stroke:'#7c3aed','stroke-width':1.5,'stroke-dasharray':'5 4'},gZ);zoneTag(443,428,'Al Quoz Warehouse');
      E('circle',{cx:790,cy:392,r:24,fill:'rgba(47,168,79,.09)',stroke:'#2fa84f','stroke-width':1.5,'stroke-dasharray':'5 4'},gZ);zoneTag(790,428,'Business Bay Site');
      var gH=E('g',{}), gV=E('g',{});

      /* ---------- VEHICLES (sample UAE data, not real customers) ---------- */
      var P3=[[430,232],[540,182],[570,255],[650,215],[720,185],[790,170]];
      var V=[
        {id:'a',name:'Musthafa Tech 54016',driver:'Musthafa K.',type:'car',st:'moving',r:'szr',speed:86,px:52,s0:.18,fuel:72,odo:'48,217 km',trip:{d:'szr',dist:'41.6 km',dur:'48 min',stops:2,max:'96 km/h'}},
        {id:'b',name:'Ajmal Sales 48357',driver:'Ajmal P.',type:'car',st:'moving',r:'khail',speed:74,px:44,s0:.62,fuel:58,odo:'61,904 km',trip:{d:'khail',dist:'37.2 km',dur:'52 min',stops:3,max:'112 km/h'}},
        {id:'c',name:'Imran Truck 63091',driver:'Imran K.',type:'truck',st:'moving',r:'c4',path:poly(P3),speed:44,px:28,s0:.3,fuel:81,odo:'102,338 km',trip:{d:poly(P3),dist:'14.8 km',dur:'36 min',stops:4,max:'71 km/h'}},
        {id:'d',name:'Joseph Bus 90266',driver:'Joseph M.',type:'bus',st:'moving',r:'beach',speed:58,px:34,s0:.5,fuel:64,odo:'139,552 km',trip:{d:'beach',dist:'26.3 km',dur:'41 min',stops:6,max:'78 km/h'}},
        {id:'e',name:'Harshad Tech 49357',driver:'Harshad M.',type:'van',st:'idling',pos:[432,384],since:6,addr:'Al Quoz Industrial Area 3, Dubai, United Arab Emirates',fuel:43,odo:'77,120 km',trip:{d:poly([[60,620],[200,535],[330,475],[450,420],[432,384]]),dist:'22.4 km',dur:'31 min',stops:1,max:'84 km/h'}},
        {id:'f',name:'Arun Cold Truck 55409',driver:'Arun P.',type:'truck',st:'idling',pos:[742,226],since:3,addr:'Trade Centre 2, Sheikh Zayed Road, Dubai, United Arab Emirates',fuel:69,odo:'88,410 km',trip:{d:poly([[430,232],[540,182],[640,140],[650,215],[720,185],[742,226]]),dist:'18.9 km',dur:'34 min',stops:3,max:'80 km/h'}},
        {id:'g',name:'Umer Sales 15833',driver:'Umer F.',type:'car',st:'parking',pos:[176,446],since:130,addr:'Cluster D, Jumeirah Lake Towers, Dubai, United Arab Emirates',fuel:66,odo:'35,880 km',trip:{d:poly([[640,140],[540,182],[430,232],[330,284],[230,337],[120,397],[150,465],[176,446]]),dist:'29.1 km',dur:'44 min',stops:2,max:'79 km/h'}},
        {id:'h',name:'Excavator EXC-102',driver:'Site asset',type:'machine',st:'parking',pos:[318,522],since:45,addr:'Al Barsha South project site, Dubai, United Arab Emirates',fuel:65,odo:'2,140 engine hrs',trip:null},
        {id:'i',name:'Deepak Sales 30295',driver:'Deepak R.',type:'van',st:'parking',pos:[860,196],since:25,addr:'Al Karama, Bur Dubai, Dubai, United Arab Emirates',fuel:51,odo:'154,076 km',trip:{d:poly([[1000,240],[850,270],[800,215],[860,196]]),dist:'9.7 km',dur:'22 min',stops:1,max:'66 km/h'}},
        {id:'j',name:'Sami Rental 18342 (Sunny)',driver:'Sami T.',type:'car',st:'nosignal',pos:[905,108],since:2890,addr:'Al Rigga, Deira, Dubai, United Arab Emirates',fuel:38,odo:'22,615 km',trip:null}
      ];
      var DRIVERS=[
        {g:'Delivery Team',l:[{n:'Imran K.',id:'DRV-1057',ph:'055 ••• 9031',v:'c'},{n:'Arun P.',id:'DRV-1071',ph:'056 ••• 3390',v:'f'},{n:'Joseph M.',id:'DRV-1083',ph:'054 ••• 1185',v:'d'}]},
        {g:'Field Service Team',l:[{n:'Musthafa K.',id:'DRV-2011',ph:'050 ••• 4127',v:'a'},{n:'Harshad M.',id:'DRV-2014',ph:'050 ••• 7752',v:'e'},{n:'Sami T.',id:'DRV-2030',ph:'052 ••• 6218',v:'j'}]},
        {g:'Sales Team',l:[{n:'Ajmal P.',id:'DRV-3008',ph:'058 ••• 2649',v:'b'},{n:'Umer F.',id:'DRV-3011',ph:'050 ••• 8873',v:'g'},{n:'Deepak R.',id:'DRV-3019',ph:'055 ••• 4402',v:'i'}]}
      ];
      var ICON={
        car:'<svg viewBox="0 0 28 16"><path d="M3 11V8.5L6 5h11l4 3.5 4 .8V11"/><circle cx="8" cy="11.5" r="1.8"/><circle cx="20" cy="11.5" r="1.8"/></svg>',
        van:'<svg viewBox="0 0 28 16"><path d="M2 11V3h15l3 4h5v4"/><circle cx="7" cy="11.5" r="1.8"/><circle cx="20" cy="11.5" r="1.8"/></svg>',
        truck:'<svg viewBox="0 0 28 16"><path d="M1 11V2h16v9M17 5h5l4 4v2"/><circle cx="6" cy="12" r="1.8"/><circle cx="21" cy="12" r="1.8"/></svg>',
        bus:'<svg viewBox="0 0 28 16"><path d="M2 11V3h22l2 4v4M5 6h4M11 6h4M17 6h4"/><circle cx="7" cy="12" r="1.8"/><circle cx="20" cy="12" r="1.8"/></svg>',
        machine:'<svg viewBox="0 0 28 16"><path d="M2 13h14M3 13v-3h11v3M5 10V7h6l2 3M13 7l5-5 6 4-3 3"/></svg>'
      };
      var TGT='<svg viewBox="0 0 24 24" style="stroke:#2fa84f"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>';
      var PEN='<svg viewBox="0 0 24 24" style="stroke:#3a78d8"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4M12 20h8"/></svg>';
      function byId(id){for(var i=0;i<V.length;i++)if(V[i].id===id)return V[i];}

      // markers (drawn in screen pixels, kept the same size at every zoom)
      V.forEach(function(v,i){
        v.seed=i*1.7;
        if(v.st==='moving'){v.p=E('path',{d:v.path||ROADS[v.r].d,fill:'none',stroke:'none'},gH);v.len=v.p.getTotalLength();v.s=v.len*v.s0;v.dir=i%2?-1:1;}
        var g=E('g',{'class':'lv-mk',tabindex:0,role:'button','aria-label':v.name},gV);
        if(v.st==='moving')E('circle',{r:20,'class':'lv-pulse',fill:COL[v.st]},g);
        E('circle',{r:13,fill:'#fff',stroke:COL[v.st],'stroke-width':3.5},g);
        var body=E('g',{transform:'rotate('+(v.st==='moving'?0:-28)+')'},g);
        E('rect',{x:-4.5,y:-8,width:9,height:16,rx:3,fill:v.st==='nosignal'?'#9aa0a6':'#24364f'},body);
        E('rect',{x:-3.3,y:-4.8,width:6.6,height:3.2,rx:1,fill:'#cfe3ff'},body);
        E('rect',{x:-3.3,y:3,width:6.6,height:2.2,rx:1,fill:'#cfe3ff',opacity:.7},body);
        v.body=body;
        var lg=E('g',{transform:'translate(0 19)','class':'lv-ml'},g);var lr=E('rect',{y:0,height:17,rx:2,fill:'#fff',stroke:'#c9ced6','stroke-width':.8},lg);
        var lt=E('text',{y:12,'text-anchor':'middle','font-size':10.5,fill:'#222'},lg);lt.textContent=v.name;v.lr=lr;v.lt=lt;
        v.g=g;
        if(v.pos){v.x=v.pos[0];v.y=v.pos[1];}else{var p=v.p.getPointAtLength(v.s);v.x=p.x;v.y=p.y;}
        g.addEventListener('click',function(e){e.stopPropagation();select(v.id,'map');});
        g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();select(v.id,'map');}});
      });
      function sizeLabels(){V.forEach(function(v){var w=(v.lt.getComputedTextLength()||v.name.length*5.6)+12;v.lr.setAttribute('x',-w/2);v.lr.setAttribute('width',w);});}

      /* ---------- STATE ---------- */
      var sel=null, mode='live', filter='all', zoom=1, center=[520,300], K=1, running=false, last=0, tNow=0, follow=false;
      function curSpeed(v){if(v.st!=='moving')return 0;if(v.over&&tNow<v.over)return 112;return Math.max(5,Math.round(v.speed+Math.sin(tNow/1400+v.seed)*6));}
      function nearestArea(x,y){var b=null,bd=1e9;AREAS.forEach(function(a){var d=(a.x-x)*(a.x-x)+(a.y-y)*(a.y-y);if(d<bd){bd=d;b=a;}});return b.n;}
      function addr(v){return v.st==='moving'?RNAME[v.r]+', '+nearestArea(v.x,v.y)+', Dubai, United Arab Emirates':v.addr;}
      function ago(min){if(min<1)return 'a few seconds ago';if(min<60)return min+' minute'+(min>1?'s':'')+' ago';if(min<1440){var h=Math.floor(min/60);return h+' hour'+(h>1?'s':'')+' ago';}var d=Math.floor(min/1440);return d+' day'+(d>1?'s':'')+' ago';}
      function stLine(v){if(v.st==='moving')return 'Moving - '+curSpeed(v)+' km/h';if(v.st==='nosignal')return 'No Signal - last update '+ago(v.since);return LBL[v.st]+' - from '+ago(v.since);}
      function place(v){v.g.setAttribute('transform','translate('+v.x.toFixed(1)+' '+v.y.toFixed(1)+') scale('+K.toFixed(3)+')');}

      /* ---------- VIEW / ZOOM ---------- */
      function view(){
        var W=wrap.clientWidth||800,H=wrap.clientHeight||500,ar=W/H;
        var mob=W<700&&sel&&mode==='live';
        var z=mob?Math.max(zoom,1.25):zoom;
        var h=600/z,w=h*ar; if(w>1000/z){w=1000/z;h=w/ar;}
        var cx=center[0],cy=center[1];
        if(sel&&(follow||mob)){var v=byId(sel);cx=v.x;cy=v.y;}
        var x=Math.min(Math.max(cx-w/2,0),1000-w), y=Math.min(Math.max(cy-h/2,0),600-h+(W<700&&mode==='history'?h*0.42:0));
        svg.setAttribute('viewBox',x.toFixed(1)+' '+y.toFixed(1)+' '+w.toFixed(1)+' '+h.toFixed(1));
        K=w/W; V.forEach(place);
      }
      $('lvZin').onclick=function(){engage();zoom=Math.min(3,zoom*1.4);view();track('demo_zoom',{});};
      $('lvZout').onclick=function(){engage();zoom=Math.max(1,zoom/1.4);if(zoom===1){center=[520,300];follow=false;}view();};
      $('lvRecenter').onclick=function(){engage();zoom=1;follow=false;center=[520,300];view();};
      window.addEventListener('resize',view);
      // drag to move (mouse/pen only; touch keeps page scrolling)
      var dragS=null;
      svg.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'||zoom<=1)return;var vb=svg.viewBox.baseVal;dragS={x:e.clientX,y:e.clientY,cx:vb.x+vb.width/2,cy:vb.y+vb.height/2,k:vb.width/wrap.clientWidth,moved:false};});
      window.addEventListener('pointermove',function(e){if(!dragS)return;var dx=e.clientX-dragS.x,dy=e.clientY-dragS.y;if(Math.abs(dx)+Math.abs(dy)>4){dragS.moved=true;svg.classList.add('drag');follow=false;}
        if(dragS.moved){center=[dragS.cx-dx*dragS.k,dragS.cy-dy*dragS.k];view();}});
      window.addEventListener('pointerup',function(){if(dragS&&dragS.moved){engage();svg.addEventListener('click',function(ev){ev.stopPropagation();},{capture:true,once:true});}dragS=null;svg.classList.remove('drag');});

      /* ---------- MAP CONTROLS ---------- */
      function mapType(sat){svg.classList.toggle('sat',sat);$('lvSatBtn').classList.toggle('on',sat);$('lvMapBtn').classList.toggle('on',!sat);engage();track('demo_map_type',{type:sat?'satellite':'map'});}
      $('lvMapBtn').onclick=function(){mapType(false);};$('lvSatBtn').onclick=function(){mapType(true);};
      $('lvZone').onchange=function(){gZ.style.display=this.checked?'':'none';engage();track('demo_layer',{layer:'zone',on:this.checked});};
      $('lvPoi').onchange=function(){gP.style.display=this.checked?'':'none';engage();track('demo_layer',{layer:'poi',on:this.checked});};
      $('lvTraffic').onchange=function(){gT.style.display=this.checked?'':'none';engage();track('demo_layer',{layer:'traffic',on:this.checked});};
      $('lvFull').onclick=function(){engage();if(document.fullscreenElement)document.exitFullscreen();else if(root.requestFullscreen)root.requestFullscreen();};
      document.addEventListener('fullscreenchange',function(){setTimeout(function(){sizeLabels();view();},80);});
      $('lvMsBtn').onclick=function(){engage();var m=$('lvMs');m.classList.toggle('on');if(m.classList.contains('on'))$('lvMsIn').focus();};
      $('lvMsIn').addEventListener('keydown',function(e){if(e.key!=='Enter')return;var q=this.value.toLowerCase();for(var i=0;i<V.length;i++)if(V[i].name.toLowerCase().indexOf(q)>-1){zoom=Math.max(zoom,1.8);follow=true;select(V[i].id,'map_search');$('lvMs').classList.remove('on');break;}});
      $('lvRouteBtn').onclick=function(){setMode('history');};
      $('lvPeg').onclick=function(){feature('street');};

      /* ---------- SIDE PANEL: VEHICLES ---------- */
      var list=$('lvList');
      list.innerHTML=V.map(function(v){return '<button class="lv-card" data-id="'+v.id+'"><div class="lv-c1"><span class="lv-cb" style="background:'+COL[v.st]+'"></span><b>'+v.name+'</b><time data-tm></time></div><div class="lv-c2">'+ICON[v.type]+'<span data-st></span><span class="act">'+TGT+PEN+'</span></div><div class="lv-c3" data-ad></div></button>';}).join('');
      list.addEventListener('click',function(e){var r=e.target.closest('.lv-card');if(r)select(r.getAttribute('data-id'),'list');});
      function counts(){var c={all:V.length,moving:0,idling:0,parking:0,nosignal:0};V.forEach(function(v){c[v.st]++;});for(var k in c)$('lvT-'+k).textContent=c[k];}
      root.querySelectorAll('.lv-tile').forEach(function(b){b.addEventListener('click',function(){engage();filter=b.getAttribute('data-f');root.querySelectorAll('.lv-tile').forEach(function(x){x.classList.toggle('on',x===b);});applyFilter();track('demo_filter',{filter:filter});});});
      $('lvSearch').addEventListener('input',function(){engage();applyFilter();});
      function applyFilter(){var q=$('lvSearch').value.toLowerCase(),n=0;V.forEach(function(v){var ok=(filter==='all'||v.st===filter)&&v.name.toLowerCase().indexOf(q)>-1;if(ok)n++;
        list.querySelector('[data-id="'+v.id+'"]').style.display=ok?'':'none';if(mode==='live')v.g.style.opacity=ok?'':'.2';});$('lvGcount').textContent=n;}
      // side tabs
      root.querySelectorAll('.lv-stabs button').forEach(function(b){b.addEventListener('click',function(){engage();var p=b.getAttribute('data-p');
        root.querySelectorAll('.lv-stabs button').forEach(function(x){x.classList.toggle('on',x===b);});
        ['veh','drv','alr'].forEach(function(k){$('lvP'+k).classList.toggle('on',k===p);});track('demo_side_tab',{tab:p});});});

      /* ---------- DRIVERS ---------- */
      $('lvDrivers').innerHTML=DRIVERS.map(function(g){return '<div class="lv-dg"><div class="lv-grp">'+g.g+'<small>'+g.l.length+'</small></div>'+g.l.map(function(d){var v=byId(d.v);
        return '<button class="lv-dr" data-v="'+d.v+'"><b>&#128100; '+d.n+'</b><span class="ph">&#9742; '+d.ph+'</span><span>iButton '+d.id+'</span><span>'+v.name+'</span></button>';}).join('')+'</div>';}).join('');
      $('lvDrivers').addEventListener('click',function(e){var r=e.target.closest('.lv-dr');if(r)select(r.getAttribute('data-v'),'driver');});

      /* ---------- ALERTS ---------- */
      var AT={zone:'#3a78d8',speed:'#e5352b',idle:'#f5a524',ign:'#6e7681',service:'#1360ee',hours:'#7c3aed'};
      var FEED=[
        {v:'a',t:'zone',x:'Exited Geozone',z:'Locator Dubai Office'},
        {v:'e',t:'idle',x:'Idling 6 mins',z:'Al Quoz Warehouse'},
        {v:'b',t:'speed',x:'Overspeed 112 km/h',z:'Al Khail Road',over:true},
        {v:'c',t:'zone',x:'Entered Geozone',z:'Business Bay Site'},
        {v:'f',t:'idle',x:'Idling with engine ON',z:'Trade Centre 2'},
        {v:'h',t:'service',x:'Service due in 40 engine hrs',z:'Al Barsha South Site'},
        {v:'g',t:'ign',x:'Ignition OFF',z:'JLT Cluster D'},
        {v:'d',t:'zone',x:'Entered Geozone',z:'Al Quoz Warehouse'}
      ];
      var LOG={today:[
        {v:'g',t:'ign',x:'Ignition OFF',z:'JLT Cluster D',m:130},{v:'i',t:'zone',x:'Exited Geozone',z:'Al Quoz Warehouse',m:58},
        {v:'d',t:'speed',x:'Overspeed 92 km/h',z:'Jumeirah Beach Road',m:41},{v:'h',t:'ign',x:'Engine ON (site work started)',z:'Al Barsha South Site',m:205}],
        yday:[{v:'b',t:'hours',x:'After-hours movement',z:'Al Barsha',m:1440+640},{v:'a',t:'speed',x:'Overspeed 118 km/h',z:'Sheikh Zayed Road',m:1440+410},{v:'j',t:'ign',x:'Device unplugged',z:'Al Rigga, Deira',m:1440+300},{v:'e',t:'idle',x:'Idling 22 mins',z:'Al Quoz Warehouse',m:1440+180}],
        week:[{v:'c',t:'service',x:'Oil change completed',z:'Al Quoz Workshop',m:1440*3+200},{v:'f',t:'zone',x:'Entered Geozone',z:'Jebel Ali Free Zone',m:1440*4+90},{v:'g',t:'speed',x:'Harsh braking',z:'Hessa Street',m:1440*5+30},{v:'i',t:'hours',x:'After-hours movement',z:'Al Karama',m:1440*6+500}]};
      var aDay='today';
      V.forEach(function(v){var o=document.createElement('option');o.value=v.id;o.textContent=v.name;$('lvAveh').appendChild(o);});
      function renderAlerts(){var fv=$('lvAveh').value,ft=$('lvAtype').value;
        var rows=LOG[aDay].filter(function(a){return(!fv||a.v===fv)&&(!ft||a.t===ft);}).sort(function(a,b){return a.m-b.m;});
        $('lvAlist').innerHTML=rows.length?rows.map(function(a){return '<div class="lv-al" data-v="'+a.v+'"><i style="background:'+AT[a.t]+'"></i><div><b>'+byId(a.v).name+'</b> '+a.x+' ['+a.z+']<small>'+(a.m<5?'Just now · ':'')+stamp(a.m)+'</small></div></div>';}).join(''):'<div class="lv-empty">No alerts for this filter.</div>';}
      root.querySelectorAll('.lv-atabs button').forEach(function(b){b.addEventListener('click',function(){aDay=b.getAttribute('data-d');root.querySelectorAll('.lv-atabs button').forEach(function(x){x.classList.toggle('on',x===b);});renderAlerts();engage();});});
      $('lvAveh').onchange=$('lvAtype').onchange=function(){renderAlerts();engage();};
      $('lvAclear').onclick=function(){$('lvAveh').value='';$('lvAtype').value='';renderAlerts();};
      $('lvAlist').addEventListener('click',function(e){var r=e.target.closest('.lv-al');if(r)select(r.getAttribute('data-v'),'alert');});
      var fi=0,tBox=$('lvToasts');
      function pushAlert(){var a=FEED[fi%FEED.length];fi++;var v=byId(a.v);if(a.over)v.over=tNow+3500;
        LOG.today.forEach(function(x){if(x.live)x.m+=0.075;});LOG.today.push({v:a.v,t:a.t,x:a.x,z:a.z,m:0,live:true});if(aDay==='today')renderAlerts();
        var el=document.createElement('div');el.className='lv-toast';el.style.borderColor=AT[a.t];
        el.innerHTML='<div><b>'+v.name+'</b> '+a.x+' ['+a.z+']</div><time>'+hm(0)+'</time>';
        el.onclick=function(){select(a.v,'alert');};
        tBox.appendChild(el);while(tBox.children.length>2)tBox.removeChild(tBox.firstChild);}

      /* ---------- SELECT + POPUP ---------- */
      function select(id,src){
        engage();if(mode!=='live'&&mode!=='history')setMode('live');
        sel=id;var v=byId(id);root.classList.add('sel');V.forEach(function(o){o.g.classList.toggle('on',o.id===id);});
        list.querySelectorAll('.lv-card').forEach(function(r){r.classList.toggle('on',r.getAttribute('data-id')===id);});
        var row=list.querySelector('[data-id="'+id+'"]');if(row&&src!=='list'&&window.innerWidth>860&&row.offsetParent){row.scrollIntoView({block:'nearest'});}
        $('lvChip').classList.add('on');$('lvChipName').textContent=v.name;
        if(mode==='history'){showTrip(v);}else{$('lvPanel').hidden=false;fillPanel();}
        view();track('demo_vehicle_click',{vehicle:v.name,source:src||'map'});
      }
      function closeSel(){V.forEach(function(o){o.g.classList.remove('on');});sel=null;follow=false;root.classList.remove('sel');$('lvPanel').hidden=true;$('lvChip').classList.remove('on');list.querySelectorAll('.lv-card').forEach(function(r){r.classList.remove('on');});view();}
      $('lvpClose').onclick=closeSel;$('lvChipX').onclick=closeSel;
      $('lvChipFollow').onclick=function(){if(!sel)return;follow=true;zoom=Math.max(zoom,2);view();track('demo_follow',{});};
      svg.addEventListener('click',function(){if(mode==='live'&&sel)closeSel();});
      function fillPanel(){if(!sel||mode!=='live')return;var v=byId(sel);
        $('lvpName').textContent=v.name;var st=$('lvpStatus');st.textContent=LBL[v.st]+(v.st!=='moving'?' · '+ago(v.since).replace(' ago',''):'');st.style.color=COL[v.st];st.style.background=COL[v.st]+'1f';
        $('lvpSpeed').textContent=curSpeed(v)+' km/h';$('lvpIgn').textContent=v.st==='parking'||v.st==='nosignal'?'OFF':'ON';$('lvpDriver').textContent=v.driver;
        $('lvpFuelBar').style.width=v.fuel+'%';$('lvpFuel').textContent=v.fuel+'% · approx. '+Math.round(v.fuel*0.8)+' L';
        $('lvpLoc').textContent=addr(v);$('lvpOdo').textContent=v.odo+(v.st==='nosignal'?' · last update '+ago(v.since):' · updated just now');}
      $('lvpHistBtn').onclick=function(){setMode('history');};

      /* ---------- MODES: LIVE / TRIPS / FULL-PLATFORM FEATURES ---------- */
      var FEAT={
        dashboard:['Dashboard','Fleet summary at a glance: vehicles moving, idle and parked, distance, fuel and alerts.'],
        reports:['Reports','Trip, stop, idling, overspeed, fuel and engine-hour reports, ready to download.'],
        fleet:['Fleet Manager','Vehicle documents, insurance and service reminders in one place.'],
        expense:['Expense Manager','Record fuel, maintenance and other vehicle costs and see cost per vehicle.'],
        zones:['Zone & POIs','Draw geofences and points of interest, and get alerts when vehicles enter or exit.'],
        tasks:['Task Manager','Assign jobs to drivers and follow them until they are done.'],
        street:['Street View','See the street at the vehicle’s location, right from the map.']
      };
      function railOn(m){root.querySelectorAll('.lv-rail button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-m')===m);});}
      function feature(k){engage();$('lvFeatT').textContent=FEAT[k][0];$('lvFeatP').textContent=FEAT[k][1]+' Available in the full LOCATOR platform.';$('lvFeat').hidden=false;if(k!=='street')railOn(k);track('demo_menu_click',{item:k});}
      $('lvFeatBack').onclick=function(){$('lvFeat').hidden=true;setMode('live');};
      root.querySelectorAll('.lv-rail button').forEach(function(b){b.addEventListener('click',function(){var m=b.getAttribute('data-m');
        if(m==='live'){$('lvFeat').hidden=true;setMode('live');}else if(m==='trips'){$('lvFeat').hidden=true;setMode('history');}else{if(m==='zones'){$('lvZone').checked=true;gZ.style.display='';}feature(m);}});});
      var hPath=null,hMk=null,hS=null,hE=null,play=null;
      var pick=$('lvhPick');V.forEach(function(v){var o=document.createElement('option');o.value=v.id;o.textContent=v.name;pick.appendChild(o);});
      pick.onchange=function(){select(this.value,'trip_picker');};
      function setMode(m){
        engage();mode=m;root.classList.toggle('hist',m==='history');railOn(m==='history'?'trips':'live');
        if(m==='history'){$('lvPanel').hidden=true;if(!sel)sel='a';select(sel,'trips');}
        else{clearTrip();$('lvHist').hidden=true;V.forEach(function(v){v.g.style.opacity='';});if(sel){$('lvPanel').hidden=false;fillPanel();}applyFilter();view();}
        track('demo_tab',{tab:m});
      }
      function clearTrip(){if(play)cancelAnimationFrame(play);play=null;[hPath,hMk,hS,hE].forEach(function(n){if(n)n.remove();});hPath=hMk=hS=hE=null;}
      function showTrip(v){
        clearTrip();$('lvHist').hidden=false;$('lvhName').textContent='Trips · Today';pick.value=v.id;
        V.forEach(function(o){o.g.style.opacity=o.id===v.id?'':'.25';});
        if(!v.trip){$('lvhStats').style.display='none';$('lvhPlayRow').style.display='none';$('lvhNote').hidden=false;
          $('lvhNote').textContent=v.type==='machine'?'This is a site asset. Instead of trips, LOCATOR shows engine hours (6.5 h today), fuel level and location.':'No GPS signal for '+ago(v.since).replace(' ago','')+'. LOCATOR alerts you when a device stops reporting or is unplugged.';return;}
        $('lvhStats').style.display='';$('lvhPlayRow').style.display='';$('lvhNote').hidden=true;
        $('lvhDist').textContent=v.trip.dist;$('lvhDur').textContent=v.trip.dur;$('lvhStops').textContent=v.trip.stops;$('lvhMax').textContent=v.trip.max;
        var d=ROADS[v.trip.d]?ROADS[v.trip.d].d:v.trip.d;
        hPath=E('path',{d:d,fill:'none',stroke:'#1360ee','stroke-width':5,'stroke-linecap':'round','stroke-linejoin':'round',opacity:.9},gH);
        var L=hPath.getTotalLength(),a=hPath.getPointAtLength(0),b=hPath.getPointAtLength(L);
        hS=E('circle',{cx:a.x,cy:a.y,r:7,fill:'#2fa84f',stroke:'#fff','stroke-width':2.5},gH);
        hE=E('circle',{cx:b.x,cy:b.y,r:7,fill:'#e5352b',stroke:'#fff','stroke-width':2.5},gH);
        hMk=E('circle',{r:8,fill:'#0b1d35',stroke:'#fff','stroke-width':3},gH);
        runPlay();
      }
      function runPlay(){if(!hPath)return;if(play)cancelAnimationFrame(play);var L=hPath.getTotalLength(),t0=performance.now(),dur=reduce?1:6000;
        hPath.style.strokeDasharray=L;hPath.style.strokeDashoffset=L;
        (function step(t){var k=Math.min(1,(t-t0)/dur);var p=hPath.getPointAtLength(L*k);hMk.setAttribute('cx',p.x);hMk.setAttribute('cy',p.y);
          hPath.style.strokeDashoffset=L*(1-k);$('lvhProg').style.width=(k*100)+'%';if(k<1)play=requestAnimationFrame(step);else play=null;})(t0);}
      $('lvhPlay').onclick=function(){runPlay();track('demo_play_route',{});};

      /* ---------- PHONE: LOCATOR mobile app flow ---------- */
      var mq=window.matchMedia('(max-width:860px)'),M=$('lvm'),mapbox=$('lvmMapbox'),stack=['home'],mFilter='all',muted=false;
      var MCOL={moving:'#2fb53f',idling:'#f5a524',parking:'#ef4444',nosignal:'#8a8f95'};
      function scr(n){return M.querySelector('[data-s="'+n+'"]');}
      function mStatus(v){if(v.st==='moving')return 'Moving - '+curSpeed(v)+' km/h';if(v.st==='idling')return 'Idling - from '+ago(v.since);if(v.st==='parking')return 'Stopped - from '+ago(v.since);return 'offline from last about '+ago(v.since);}
      function vCard(v,chk){return '<button class="lvm-v" data-id="'+v.id+'" style="--c:'+MCOL[v.st]+'"><span class="r1">'+ICON[v.type]+'<b>'+v.name+'</b>'+(chk?'<i class="lvm-chk"></i>':'')+'</span><p data-ms>'+mStatus(v)+'</p><p>'+addr(v)+'</p></button>';}
      var mtoastT=null;function mtoast(t){var e=$('lvmToast');e.textContent=t;e.classList.add('on');clearTimeout(mtoastT);mtoastT=setTimeout(function(){e.classList.remove('on');},2600);}
      function go(n,opt){opt=opt||{};var cur=stack[stack.length-1];if(cur===n&&!opt.force)return;
        scr(cur).classList.remove('on');scr(cur).classList.add('back');stack.push(n);var s=scr(n);s.classList.remove('back');s.classList.add('on');enter(n,opt);engage();track('demo_app_screen',{screen:n});}
      function back(){if(stack.length<2)return;var cur=stack.pop();leave(cur);scr(cur).classList.remove('on','back');var p=stack[stack.length-1];scr(p).classList.remove('back');scr(p).classList.add('on');}
      function home(){while(stack.length>1)back();}
      function enter(n,o){
        if(n==='live'){if(o.f)setLiveFilter(o.f);renderLive();}
        if(n==='map'){var mp=scr('map');mp.classList.remove('trip','has');closeSel();zoom=1;center=[520,300];follow=false;
          if(o.trip){$('lvmMapT').textContent='Trips';mp.classList.add('trip');setMode('history');select(o.trip,'app_trips');$('lvhName').textContent='Trips · '+(o.period||'Today');if(hPath){var bb=hPath.getBBox();center=[bb.x+bb.width/2,bb.y+bb.height/2+150];}}
          else{$('lvmMapT').textContent='Vehicles - Live View';if(mode==='history')setMode('live');if(o.id){zoom=1.25;follow=true;select(o.id,'app_list');}}
          setTimeout(function(){sizeLabels();view();},40);setTimeout(view,320);mui();}
        if(n==='summary')$('lvmSum').innerHTML=V.map(function(v){return vCard(v,false);}).join('');
        if(n==='alerts')renderMAlerts();
      }
      function leave(n){if(n==='map'){if(mode==='history')setMode('live');closeSel();zoom=1;follow=false;center=[520,300];view();}}
      // home dashboard
      function renderHome(){var c={moving:0,idling:0,parking:0,nosignal:0};V.forEach(function(v){c[v.st]++;});
        $('lvmTotal').textContent=V.length;['moving','idling','parking'].forEach(function(k){$('lvmS-'+k).textContent=c[k];});
        var r=72,C=2*Math.PI*r,off=0,s='<circle cx="90" cy="90" r="'+r+'" fill="none" stroke="#eef1f5" stroke-width="20"/>';
        ['moving','idling','parking','nosignal'].forEach(function(k){var L=C*c[k]/V.length;if(!L)return;s+='<circle cx="90" cy="90" r="'+r+'" fill="none" stroke="'+MCOL[k]+'" stroke-width="20" stroke-dasharray="'+Math.max(0,L-3).toFixed(1)+' '+C.toFixed(1)+'" stroke-dashoffset="'+(-off).toFixed(1)+'"/>';off+=L;});
        $('lvmDonut').innerHTML=s;
        var tb=$('lvmTabs');c.all=V.length;tb.querySelectorAll('button').forEach(function(b){b.querySelector('b').textContent=c[b.getAttribute('data-f')];});}
      // live list
      function setLiveFilter(f){mFilter=f;$('lvmTabs').querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-f')===f);});}
      function renderLive(){var q=(M.querySelector('#lvmLsearch input').value||'').toLowerCase();var L=V.filter(function(v){return(mFilter==='all'||v.st===mFilter)&&v.name.toLowerCase().indexOf(q)>-1;});
        $('lvmLive').innerHTML=L.length?L.map(function(v){return vCard(v,false);}).join(''):'<div class="lvm-empty">No vehicles in this status.</div>';scr('live').querySelector('.n').textContent=L.length;}
      $('lvmTabs').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;setLiveFilter(b.getAttribute('data-f'));renderLive();track('demo_filter',{filter:mFilter,app:true});});
      M.querySelector('#lvmLsearch input').addEventListener('input',renderLive);
      $('lvmLive').addEventListener('click',function(e){var c=e.target.closest('.lvm-v');if(c)go('map',{id:c.getAttribute('data-id')});});
      // trips + report pickers (same layout as the app)
      var PER={today:'Today',yday:'Yesterday',week:'Last Week',custom:'Custom'},MUL={today:1,yday:1.15,week:6.4,custom:6.4};
      function picker(n,title){var s=scr(n);s.dataset.period='today';
        s.innerHTML='<div class="lvm-h"><button data-back aria-label="Back"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><span class="t">'+title+'</span></div>'+
          '<div class="lvm-chips">'+Object.keys(PER).map(function(k){return '<button data-per="'+k+'"'+(k==='today'?' class="on"':'')+'>'+PER[k]+'</button>';}).join('')+'</div>'+
          '<div class="lvm-body"><div class="lvm-out"></div><label class="lvm-search"><input type="search" placeholder="Search Vehicle" aria-label="Search vehicle"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg></label>'+
          '<div class="lvm-grp">DEMO FLEET <span>[10] <i class="lvm-chk" data-all></i></span></div><div class="lvm-list">'+V.map(function(v){return vCard(v,true);}).join('')+'</div></div>'+
          '<button class="lvm-submit">SUBMIT</button>';
        s.addEventListener('click',function(e){var t=e.target;
          var pb=t.closest('[data-per]');if(pb){var k=pb.getAttribute('data-per');s.dataset.period=k;s.querySelectorAll('[data-per]').forEach(function(x){x.classList.toggle('on',x===pb);});if(k==='custom')mtoast('In the app you can pick any date range.');return;}
          if(t.closest('[data-all]')){var all=t.closest('[data-all]'),on=!all.classList.contains('on');all.classList.toggle('on',on);s.querySelectorAll('.lvm-list .lvm-chk').forEach(function(c){c.classList.toggle('on',on);});return;}
          var c=t.closest('.lvm-v');if(c){c.querySelector('.lvm-chk').classList.toggle('on');return;}
          if(t.closest('.lvm-submit')){var ids=[].map.call(s.querySelectorAll('.lvm-list .lvm-chk.on'),function(x){return x.closest('.lvm-v').getAttribute('data-id');});
            if(!ids.length){mtoast('Select at least one vehicle first.');return;}
            track('demo_app_submit',{screen:n,count:ids.length});
            if(n==='trips'){var id=null;ids.forEach(function(i){if(!id&&byId(i).trip)id=i;});go('map',{trip:id||ids[0],period:PER[s.dataset.period]});}
            else reportOut(s,ids);}});
        s.querySelector('.lvm-search input').addEventListener('input',function(){var q=this.value.toLowerCase();s.querySelectorAll('.lvm-list .lvm-v').forEach(function(c){c.style.display=byId(c.getAttribute('data-id')).name.toLowerCase().indexOf(q)>-1?'':'none';});});
      }
      function km(v){return v.trip?parseFloat(v.trip.dist):0;}
      function reportOut(s,ids){var k=s.dataset.period,rows=ids.map(function(i){var v=byId(i);return {v:v,d:+(km(v)*MUL[k]).toFixed(1)};}),mx=Math.max.apply(null,rows.map(function(r){return r.d;}).concat([1])),tot=0;
        var h='<div class="lvm-res"><h4>Distance Report · '+PER[k]+'<span>'+rows.length+' vehicle'+(rows.length>1?'s':'')+'</span></h4>'+rows.map(function(r){tot+=r.d;return '<div class="row"><span>'+r.v.name+'</span><span>'+(r.v.trip?r.d+' km':(r.v.type==='machine'?'Asset':'Offline'))+'</span><div><i style="width:'+(r.d/mx*100)+'%"></i></div></div>';}).join('')+
          '<div class="row" style="margin:6px 0 0"><span><b>Total</b></span><span>'+tot.toFixed(1)+' km</span></div></div>';
        s.querySelector('.lvm-out').innerHTML=h;s.querySelector('.lvm-body').scrollTop=0;}
      picker('trips','Trips');picker('report','Vehicles - Distance Report');
      // summary
      $('lvmSum').addEventListener('click',function(e){var c=e.target.closest('.lvm-v');if(!c)return;var v=byId(c.getAttribute('data-id'));$('lvmSdT').textContent=v.name;
        var t=v.trip,cells;
        if(t)cells=[['Distance',t.dist],['Driving time',t.dur],['Idling time',(v.st==='idling'?v.since+8:9+v.name.length%12)+' min'],['Trips',t.stops+1],['Max speed',t.max],['Fuel level',v.fuel+'%'],['Odometer',v.odo],['Driver',v.driver]];
        else if(v.type==='machine')cells=[['Engine hours today','6.5 h'],['Idling','42 min'],['Fuel level',v.fuel+'%'],['Total engine hours',v.odo]];
        else cells=[['Status','Offline'],['Last update',ago(v.since)],['Fuel level',v.fuel+'%'],['Odometer',v.odo]];
        $('lvmSd').innerHTML='<div class="lvm-res"><h4>Today<span style="color:'+MCOL[v.st]+'">'+LBL[v.st]+'</span></h4><div class="lvm-sum">'+cells.map(function(x){return '<div><small>'+x[0]+'</small><b>'+x[1]+'</b></div>';}).join('')+'</div></div><button class="lvm-v" data-id="'+v.id+'" style="--c:#2f6ff0;text-align:center;color:#2f6ff0;font-weight:600">Show on map</button>';
        go('sumdetail');});
      $('lvmSd').addEventListener('click',function(e){var c=e.target.closest('.lvm-v');if(c)go('map',{id:c.getAttribute('data-id')});});
      // alerts
      function renderMAlerts(){var rows=LOG.today.concat(LOG.yday).slice().sort(function(a,b){return a.m-b.m;});
        $('lvmAlerts').innerHTML=rows.map(function(a){return '<button class="lvm-al" data-id="'+a.v+'"><i style="background:'+AT[a.t]+'"></i><div><b>'+byId(a.v).name+'</b> '+a.x+' ['+a.z+']<small>'+stamp(a.m)+'</small></div></button>';}).join('');}
      $('lvmAlerts').addEventListener('click',function(e){var c=e.target.closest('.lvm-al');if(c)go('map',{id:c.getAttribute('data-id')});});
      // map screen info + actions
      function mui(){if(!root.classList.contains('mv'))return;var mp=scr('map'),v=sel&&byId(sel);mp.classList.toggle('has',!!v&&mode==='live');
        if(v){$('lvmIname').textContent=v.name;var st=$('lvmIst');st.textContent=mStatus(v).split(' - ')[0].replace('offline from last about','Offline');st.style.setProperty('--c',MCOL[v.st]);
          $('lvmIaddr').textContent=(v.st==='moving'?curSpeed(v)+' km/h · ':'')+addr(v);}
        M.querySelectorAll('[data-ms]').forEach(function(p){var c=p.closest('.lvm-v');if(c)p.textContent=mStatus(byId(c.getAttribute('data-id')));});}
      var ACT={call:'Call the driver straight from the app.',sms:'Send a text message to the driver.',whatsapp:'Message the driver on WhatsApp.',share:'Share this vehicle’s live location.',navigate:'Get directions to this vehicle.',pin:'Save this spot as a point of interest.',street:'See Street View at the vehicle’s location.',help:'Get help from the LOCATOR support team.',menu:'Menu: settings, geofences, drivers and more in the full app.'};
      M.addEventListener('click',function(e){var t=e.target;
        var g=t.closest('[data-go]');if(g){var f=g.getAttribute('data-f');go(g.getAttribute('data-go'),f?{f:f}:{});return;}
        if(t.closest('[data-back]')){back();return;}
        var mt=t.closest('[data-mt]');if(mt){var sat=mt.getAttribute('data-mt')==='sat';$(sat?'lvSatBtn':'lvMapBtn').click();M.querySelectorAll('[data-mt]').forEach(function(x){x.classList.toggle('on',x===mt);});return;}
        var a=t.closest('[data-act]');if(!a)return;var k=a.getAttribute('data-act'),v=sel&&byId(sel);engage();track('demo_app_action',{action:k});
        if(k==='zin'){$('lvZin').click();return;}if(k==='zout'){$('lvZout').click();return;}
        if(k==='lsearch'){var ls=$('lvmLsearch');ls.hidden=!ls.hidden;if(!ls.hidden)ls.querySelector('input').focus();return;}
        if(k==='mute'){muted=!muted;a.style.opacity=muted?.5:1;mtoast(muted?'Alert sound off.':'Alert sound on: you hear a sound for every alert.');return;}
        if(ACT[k]&&(k==='street'||k==='help'||k==='menu')){mtoast(ACT[k]);return;}
        if(!v){mtoast('Tap a vehicle on the map first.');return;}
        if(k==='driver'){mtoast('Driver: '+v.driver+' · '+v.name);return;}
        if(k==='playback'){go('map',{trip:v.id,force:true});stack.pop();return;}
        mtoast(ACT[k]+' ('+v.name+')');});
      $('lvmTraffic').addEventListener('change',function(){var d=$('lvTraffic');d.checked=this.checked;d.dispatchEvent(new Event('change'));});
      function phone(){var m=root.classList.contains('mv'),body=root.querySelector('.lv-body');
        if(m){if(wrap.parentNode!==mapbox)mapbox.insertBefore(wrap,mapbox.firstChild);}
        else{if(stack.length>1){leave(stack[stack.length-1]);stack=['home'];M.querySelectorAll('.lvm-s').forEach(function(s){s.classList.remove('on','back');});scr('home').classList.add('on');}
          if(wrap.parentNode!==body)body.appendChild(wrap);}
        setTimeout(function(){sizeLabels();view();},40);}
      function fitDesk(){var fit=$('lvFit'),avail=fit.clientWidth,dv=!root.classList.contains('mv'),need=1180;
        if(document.fullscreenElement===root&&dv){root.style.width=need+'px';root.style.zoom=Math.min(1,innerWidth/need,innerHeight/674).toFixed(4);return;}
        if(dv&&avail<need){root.style.width=need+'px';var z=avail/need;root.style.zoom=z.toFixed(4);}else{root.style.width='';root.style.zoom='';}
        $('lvTip').classList.toggle('on',dv&&avail<700);}
      function setView(v,user){root.classList.toggle('mv',v==='m');document.querySelectorAll('.lv-switch button').forEach(function(b){var on=b.getAttribute('data-v')===v;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);});
        phone();fitDesk();setTimeout(function(){sizeLabels();view();},60);if(user){engage();track('demo_view_switch',{view:v==='m'?'mobile_app':'desktop'});}}
      document.querySelectorAll('.lv-switch button').forEach(function(b){b.addEventListener('click',function(){setView(b.getAttribute('data-v'),true);});});
      window.addEventListener('resize',fitDesk);
      document.addEventListener('fullscreenchange',fitDesk);
      if(!root.requestFullscreen)$('lvGoFull').style.display='none';
      $('lvGoFull').onclick=function(){engage();track('demo_fullscreen',{});root.requestFullscreen().then(function(){if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){});fitDesk();setTimeout(function(){sizeLabels();view();},200);}).catch(function(){});};
      renderHome();setView(mq.matches?'m':'d');setInterval(function(){$('lvmSbT').textContent=hm(0);if(running)mui();},1000);$('lvmSbT').textContent=hm(0);

      /* ---------- LOOP (only while the demo is on screen) ---------- */
      function frame(ts){
        if(!running)return;var dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;tNow=ts;
        V.forEach(function(v){if(v.st!=='moving')return;
          if(!reduce){v.s+=v.dir*v.px*dt;if(v.s>v.len){v.s=v.len;v.dir=-1;}if(v.s<0){v.s=0;v.dir=1;}}
          var p=v.p.getPointAtLength(v.s),q=v.p.getPointAtLength(Math.min(v.len,Math.max(0,v.s+v.dir*3)));
          v.x=p.x;v.y=p.y;place(v);v.body.setAttribute('transform','rotate('+(Math.atan2(q.y-p.y,q.x-p.x)*57.3+90).toFixed(0)+')');});
        if(sel&&(follow||wrap.clientWidth<700)&&byId(sel).st==='moving')view();
        requestAnimationFrame(frame);
      }
      var uiT=null,alT=null;
      function ui(){$('lvClock').textContent=clock();
        V.forEach(function(v){var r=list.querySelector('[data-id="'+v.id+'"]');r.querySelector('[data-st]').textContent=stLine(v);
          r.querySelector('[data-tm]').textContent=stamp(v.st==='moving'||v.st==='idling'?0:v.since);r.querySelector('[data-ad]').textContent=addr(v);});fillPanel();}
      function start(){if(running)return;running=true;last=0;requestAnimationFrame(frame);uiT=setInterval(ui,1000);ui();if(!alT){pushAlert();alT=setInterval(pushAlert,4500);}}
      function stop(){running=false;clearInterval(uiT);clearInterval(alT);alT=null;}

      counts();applyFilter();renderAlerts();ui();sizeLabels();view();
      if('IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!document.hidden){sizeLabels();start();}else stop();});},{threshold:.15}).observe(root);}else start();
      document.addEventListener('visibilitychange',function(){if(document.hidden){stop();return;}var r=root.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)start();});
      document.querySelectorAll('.js-demo-cta').forEach(function(a){a.addEventListener('click',function(){track('demo_cta_click',{});});});
    })();

}
