const $=s=>document.querySelector(s),canvas=$('canvas'),bg=document.createElement('canvas'),pi=Math.PI,{sin,cos,random}=Math
let c,W,H,S,X,Y,F,seed,phase='ready',n=1,total=0,best=0,start,dx,dy,power,aim,time,result,offset=0,historyScores=[]
try{best=+localStorage.tosRigidBest||0}catch{} $('#best').textContent=best
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function rect(x,y,w,h,k){c.fillStyle=k;c.fillRect(x,y,w,h)}
function oval(x,y,w,h,k,r=0){c.fillStyle=k;c.beginPath();c.ellipse(x,y,w,h,r,0,pi*2);c.fill()}
function path(a,k,l=0){c.beginPath();for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);if(l){c.lineWidth=l;c.strokeStyle=k;c.stroke()}else{c.fillStyle=k;c.fill()}}
function grad(y,z,...a){let g=c.createLinearGradient(0,y,0,z);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g}
function place(x,y,s=1,r=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(r)}
function flower(x,y,s,k){place(x,y,s);for(let i=0;i<5;i++){oval(0,-6,4,6,k);c.rotate(pi*.4)}oval(0,0,2,2,'#e9ae53');c.restore()}
function scenery(){
seed=123;let h=H*.435,u=W*.26
rect(0,0,W,h,grad(0,h,'#ffeecb','#f7c58c','#f09a63','#ffdb90'))
oval(u,H*.257,S*62,S*62,'#fff5c6')
for(let i=0;i<60;i++)oval(rand()*W,(.14+rand()*.2)*H,rand()*120,rand()*3,'#fff5cf54')
for(let j=0;j<4;j++){let a=[0,h];for(let x=0;x<W+7;x+=6)a.push(x,H*(.31+j*.032+.038*sin(x/117+j*6.9)+.016*cos(x/44+j)+rand()*.009));path([...a,W,h],['#d69170','#ae7765','#805960','#55434a'][j])}
rect(0,h,W,.09*H,grad(h,H*.525,'#efb077','#ffdc96','#a77460'))
for(let i=0;i<400;i++)rect(rand()*W,h+rand()*.09*H,rand()*58,1,'#74444545')
for(let i=0;i<100;i++)rect(u+(rand()-.5)*105*S,h+rand()*H*.09,rand()*45*S,2,'#fff6bcaa')
place(W*.174,h,S*.77);rect(-2,-177,4,177,'#443038')
for(let j=0;j<4;j++){let y=-127+j*34,w=44+j*7;rect(-24,y,48,36,'#513038');for(let i=-2;i<=2;i++)rect(i*9-2,y+6,4,12,'#efaa63');path([-w,y-4,-w*.7,y-5,0,y-30,w*.7,y-5,w,y-4,w+9,y-9,w,y+3,-w,y+3,-w-9,y-9],'#402d36')}c.restore()
for(let side of [-1,1]){
place(side<0?0:W,h,Math.min(S,W/830));c.scale(-side,1)
for(let i=0;i<100;i++)oval(rand()*180,rand()*30,rand()*40,rand()*24,'#413138')
if(side===1){
path([0,0,110,-65,96,-120,183,-175,298,-188,174,-186,77,-143,0,-200,0,-160,59,-112,67,-75,0,-53],'#38252a')
for(let [x,y] of [[90,-171],[187,-198],[289,-185],[148,-117],[38,-225],[48,-78],[222,-145]])for(let i=0;i<45;i++)oval(x+rand()*92-46,y+rand()*23-12,rand()*33,rand()*15,['#382930','#403034','#4a3836'][i%3])
}c.restore()}
let floor=H*.56
for(let x=0;x<W;x+=W/12)rect(x,h+H*.02,8,H*.1,'#452324')
rect(0,h+H*.016,W,11,'#582925');rect(0,h+H*.016,W,2,'#c07545')
rect(0,H*.52,W,H*.04,'#45251e')
rect(0,floor,W,H-floor,grad(floor,H,'#c39251','#f4d392','#d7ab68'))
for(let y=floor;y<H;y+=2.6)rect(0,y,W,1,'#75411630')
for(let x=-W;x<2*W;x+=7)path([X+(x-X)*.39,floor,x,H],'#71341810',1)
for(let d of [-1,1]){
let x=X+d*W*.18;path([x,floor,x+d*W*.012,floor,X+d*W*.44,H,X+d*W*.41,H],'#524632')
let w=W*.105;place(d<0?0:W,0);c.scale(-d,1)
rect(0,0,w,floor,grad(0,floor,'#fff2cf','#f5bc72'));for(let j=1;j<9;j++)rect(0,j*floor/9,w,4,'#86502e')
for(let j=1;j<4;j++)rect(j*w/4,0,4,floor,'#86502e')
rect(w-10,0,18,floor,'#502720');rect(w-8,0,3,floor,'#ae6240');c.restore()}
for(let i=0;i<22000;i++)rect(rand()*W,rand()*H,1,1,'#4a25151c')
}
function fan(x,y,s,r=0,flat=1){
place(x,y,s,r);c.scale(1,flat)
let p=(i,l)=>[sin(i*.12-1.08)*l,-cos(i*.12-1.08)*l]
for(let i=0;i<18;i++){
path([0,0,...p(i,136)],'#56291c',5);path([0,0,...p(i,136)],'#f7c172',2)
let band=(a,b,k)=>path([...p(i,a),...p(i,b),...p(i+1,b),...p(i+1,a)],k)
band(66,154,i%2?'#af2520':'#da3927');band(149,154,'#ffd58a');band(69,72,'#f7b650');band(135,136,'#ffd995')
for(let j=0;j<3;j++){let [a,b]=p(i+.5,92+j*4+10*sin(i*.6));oval(a,b,6,1.3,'#f9b756',i*.12-1)}
}
path([0,0,...p(18,154)],'#51281e',5);path([0,0,...p(0,154)],'#51281e',5)
for(let [a,b,z] of [[-80,-88,1],[-55,-110,.6],[60,-92,1.25],[86,-78,.55],[30,-122,.52],[-14,-112,.84]])flower(a,b,z,'#ffdfaa')
oval(0,0,9,9,'#70261a');oval(0,0,5,5,'#ffcf70');c.restore()}
const foot=$('footer'),hint=foot.textContent,msg=$('#msg'),modal=$('dialog')
let action
function show(title,html,label,fn){$('h2').textContent=title;$('dialog div').innerHTML=html;$('dialog button').textContent=label;action=fn;modal.showModal()}
$('dialog button').onclick=()=>{modal.close();action?.()}
function ready(){clearWorld();phase='ready';foot.textContent=hint;msg.hidden=true;$('#turn').textContent=n;canvas.style.cursor='grab'}
function reset(){streak=0;peak=0;n=1;total=offset=0;historyScores=[];$('#score').textContent=0;ready()}
$('#reset').onclick=()=>show('重新開始','<p>要放棄本局分數嗎？點空白處可返回。</p>','重新開始',reset)
const T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.05,50),renderer=new T.WebGLRenderer({canvas:$('#world'),alpha:true,antialias:true})
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
function group(parent=scene){let g=new T.Group();parent.add(g);return g}
function mesh(parent,geometry,color,x=0,y=0,z=0){
let m=new T.Mesh(geometry,new T.MeshStandardMaterial({side:T.DoubleSide,...(typeof color==='object'?color:{color})}))
m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
function box(parent,w,h,d,k,...a){return mesh(parent,new T.BoxGeometry(w,h,d),k,...a)}
function texture(w,h,paint){let el=document.createElement('canvas');el.width=w;el.height=h;c=el.getContext('2d');paint();let map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;return map}
scene.add(new T.HemisphereLight(0xfff4de,0xf4b996,1.65))
let sun=new T.DirectionalLight(0xffecd1,2.1);sun.position.set(-3,6,-2);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.005;scene.add(sun)
let straw=texture(512,512,()=>{rect(0,0,512,512,'#e5c587');for(let i=0;i<512;i+=4)rect(0,i,512,1,'#ab814d');for(let i=0;i<5000;i++)rect(random()*512,random()*512,random()*12,2,'#fffadc4a')})
straw.wrapS=straw.wrapT=T.RepeatWrapping;straw.repeat.set(9,6)
box(scene,18,.05,12,{map:straw},0,-.025,2)
for(let x=-7;x<=7;x+=2){
box(scene,.065,.004,12,0x474634,x,.002,2)
if(Math.abs(x)>4)box(scene,.14,6,.18,0x663623,x,3,-3.95)}
box(scene,18,.08,.32,0x683224,0,0,-3.87)
const stand=group(),bird=group(),fold=group()
let wood=texture(256,320,()=>{rect(0,0,256,320,'#9d3924');for(let i=0;i<400;i++)rect(random()*256,random()*320,80,1,'#fbbc6329');c.strokeStyle='#eab464';c.lineWidth=5;c.strokeRect(12,12,232,296);flower(128,160,6,'#fcd48a')})
box(stand,.44,.59,.44,{map:wood},0,.31,0)
for(let y of [.033,.607]){box(stand,.48,.06,.48,0x4a1911,0,y,0);box(stand,.484,.012,.484,0xffc667,0,y,0)}
for(let d of [-1,1]){
let wing=new T.Shape();wing.moveTo(0,0);wing.lineTo(.23*d,.08);wing.lineTo(.31*d,.29);wing.lineTo(.16*d,.36);wing.lineTo(0,.25)
mesh(bird,new T.ExtrudeGeometry(wing,{depth:.038,bevelSize:.008,bevelThickness:.006,bevelSegments:2}),0x202954,0,0,-.019)
for(let i=0;i<5;i++){let a=i*pi*.4;mesh(bird,new T.SphereGeometry(.033,12,8),0xffdd8a,d*.15+.046*sin(a),.21+.046*cos(a),.024).scale.z=.27}
box(bird,.009,.28,.009,0xe94922,d*.29,.145,0)
mesh(bird,new T.SphereGeometry(.034),0xffbf42,d*.29,.035,0)}
box(bird,.04,.35,.068,0xbe2613,0,.175,0)
box(bird,.13,.028,.14,0x6e2716,0,.014,0)
const paper=texture(1280,720,()=>fan(640,655,4))
let pos=[],uv=[],idx=[]
for(let i=0;i<=18;i++)for(let l of [0,154]){
let a=i*.12-1.08,x=l*sin(a),y=l*cos(a)
pos.push(x*.005,y*.005,i%2?l*.00012:0);uv.push((640+x*4)/1280,1-(655-y*4)/720)
if(i&&l){let j=i*2;idx.push(j-2,j-1,j,j,j-1,j+1)}}
let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals()
mesh(fold,geo,{map:paper,alphaTest:.4})
mesh(fold,new T.CylinderGeometry(.036,.036,.05),0xf5ac44).rotation.x=pi/2
const roles=[
[50,'君がため・惜','蝶立在地上，扇架在蝶與枕之間'],
[40,'天つ風','蝶立在枕旁，扇靠枕並接觸蝶'],
[35,'奧山','扇留在枕上，蝶落地直立'],
[30,'君がため・春','扇留在枕上，蝶倒地'],
[25,'秋之田','扇斜靠枕，蝶落地直立'],
[12,'淡路島','扇斜靠枕，蝶倒地'],
[10,'天之原','蝶落地直立，扇平落一旁'],
[8,'村雨','蝶倒在扇面上'],
[5,'覆蝶','扇面覆住倒下的蝶'],
[3,'相逢','扇緣與倒蝶相接'],
[1,'散落','蝶與扇分開倒地'],
[0,'空扇','未擊落蝶'],
[-5,'撞枕','低投撞中木枕，蝶未落']]
$('#help').onclick=()=>show('銘定表','<p>遊戲區任意處上滑即可投出，短滑後放開也可以。速度只影響力道。從扇外或扇面中央起手可直投，握右角往左上滑，握左角往右上滑。握點越靠外，旋轉越強。出手過快，扇緣可能被氣流抬起，甚至在空中翻覆。扇子碰撞後停穩才判定落位。</p><p><strong>技巧加分（自訂）</strong><br>彎曲飛行並擊落蝶，旋轉達 0.3 圈「月鉤」+6，0.65 圈「燕返」+15，1 圈「風神」+25，取最高一項。迴旋正中另加 10 分。連續擊落從第二投起逐次加 2 分，最多加 10 分。</p><p>選編自<a target="_blank" href="https://tosenkyo.com/meitei/">日本投扇興連盟</a>，部分名稱與落位已簡化。木台稱為「枕」。</p>'+roles.map(([v,k,h])=>'<article><strong>'+v+'</strong><span>'+k+'</span>'+h+'</article>').join(''),'返回')
function resize(){
W=innerWidth;H=innerHeight;X=W/2;Y=H*.46;S=Math.min(H/800,W/360);F=H*.85
let d=Math.min(devicePixelRatio,2)
for(let el of [canvas,$('#hud')]){el.width=W*d;el.height=H*d;c=el.getContext('2d');c.scale(d,d);if(el===canvas)scenery()}
renderer.setPixelRatio(Math.min(d,1.5));renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()
if(phase==='drag')ready()}
let row,sim=null,gripY=.39,loaded=false,clock=0,debt=0
function clearWorld(){if(sim){sim.world.free();sim=null}}
const board=$('#world'),ray=new T.Raycaster()
let grip=0,spin=0,streak=0,peak=0,trace=[],burst=0
function gripAt(x,y){
pose(performance.now());fold.updateMatrixWorld(true)
ray.setFromCamera(new T.Vector2(x/X-1,1-y/Y),cam)
for(let hit of ray.intersectObject(fold,true)){
const p=fold.worldToLocal(hit.point.clone())
if(hit.object.geometry===geo && p.y>.09){
const uv=hit.uv
if(paper.image.getContext('2d').getImageData(Math.floor(uv.x*1280),Math.floor((1-uv.y)*720),1,1).data[3]<100)continue
}
gripY=p.y;return Math.max(-1,Math.min(1,p.x/.675))
}
return null}
board.onpointerdown=e=>{
if(modal.open||e.button!==0||e.isPrimary===false)return
if(phase==='done'){reset();return}
if(phase==='result'){next();if(phase!=='ready')return}
if(phase!=='ready')return
if(!loaded)return
gripY=.39;let g=gripAt(e.clientX,e.clientY)??0
motion=null
grip=g;board.setPointerCapture(e.pointerId);start=e;phase='drag'
foot.textContent=Math.abs(g)<.25?'中央握扇　·　直投':(g<0?'左':'右')+(Math.abs(g)>.73?'角':'側')+'握扇　·　迴旋'}
let motion=null
function swipe(e,release=false){
if(phase!=='drag'||e.pointerId!==start.pointerId)return
const scale=Math.max(.65,Math.min(1.2,S))
const rise=start.clientY-e.clientY
if(rise<3*scale){motion=null;return}
if(!motion)motion=e
if(rise<(release?14:38)*scale)return
const slope=(e.clientX-start.clientX)/rise
// Measure movement only. A single batched event has no reliable velocity.
const delta=e.timeStamp-motion.timeStamp
const distance=motion.clientY-e.clientY
const speed=delta>0&&distance>3*scale?distance/(delta*scale):Math.max(.48,Math.min(4,rise/(scale*Math.max(12,e.timeStamp-start.timeStamp))))
sim=new Flight(speed,slope,grip*.675,gripY)
trace=[];spin=sim.fan.angvel().y/9;result=null
clock=time=performance.now();debt=0
phase='fly';foot.textContent='投扇中…'}
board.onpointermove=swipe
function cancelSwipe(e){if(phase==='drag'&&e.pointerId===start.pointerId)ready()}
board.onpointercancel=board.onlostpointercapture=cancelSwipe
board.onpointerup=e=>{swipe(e,true);cancelSwipe(e)}
function styleScore(){
const turn=sim.turn,hook=result>0&&sim.hitX!==null&&sim.bend>.075
const extra=hook?(turn>=1?25:turn>=.65?15:turn>=.3?6:0):0
const bull=extra&&Math.abs(sim.hitX)<.08?10:0
const chain=result>0?Math.min(10,streak*2):0
return {extra,bull,chain,points:result+extra+bull+chain}}
const tricks={6:'月鉤',15:'燕返',25:'風神'}
function scorecard(){
 const sum=k=>historyScores.reduce((acc,r)=>acc+r[k],0)
 const highest=Math.max(...historyScores.map(r=>r.points))
 const rows=historyScores.map((r,i)=>{
   const skills=[]
   if(r.extra)skills.push(tricks[r.extra]+' +'+r.extra)
   if(r.bull)skills.push('穿心 +'+r.bull)
   return '<tr><th scope="row">'+(i+1)+'</th><td>'+r.name+' <span>'+r.base+'</span></td><td>'+ (skills.join('<br>')||'—') +'</td><td>'+(r.chain?'+'+r.chain:'—')+'</td><td>'+r.points+'</td></tr>'
 }).join('')
 return '<div class="stats"><b>'+total+'</b> 分　最長 '+peak+' 連擊　最高單投 '+highest+' 分</div>'+
 '<table aria-label="十投得分明細"><thead><tr><th>投次</th><th>落位與分數</th><th>技巧加分</th><th>連勝加分</th><th>單投總分</th></tr></thead><tbody>'+rows+
 '</tbody><tfoot><tr><th>合計</th><td>'+sum('base')+'</td><td>'+(sum('extra')+sum('bull'))+'</td><td>'+sum('chain')+'</td><td>'+total+'</td></tr></tfoot></table>'
}
function finish(){
const {extra,bull,chain,points}=styleScore()
streak=result>0?streak+1:0;peak=Math.max(peak,streak)
phase='result';total+=points;historyScores.push({name:row[1],base:result,extra,bull,chain,points,streak});$('#score').textContent=total
if(total>best){best=total;$('#best').textContent=best;try{localStorage.tosRigidBest=best}catch{}}
const rank=points>=60?'神技':points>=35?'極':points>=15?'雅':points>0?'巧':'惜'
const parts=[row[1]+' '+result]
if(extra)parts.push(tricks[extra]+' +'+extra)
if(bull)parts.push('穿心 +10')
if(chain)parts.push(streak+' 連擊 +'+chain)
msg.className=points>=35?'gold':''
msg.hidden=false;msg.innerHTML='<span class="seal">'+rank+'</span><b>'+(points>0?'+':'')+points+'</b> 分<div>'+parts.join(' ◆ ')+'</div><em>'+row[2]+'</em>'
if(sim.flipped)msg.innerHTML+='<div>空中翻覆　·　試著放輕力道</div>'
else if(result===0)msg.innerHTML+='<div>'+(sim.hitX!==null?'蝶仍在枕上':sim.fan.worldCom().z>.85?'落點偏近':sim.fan.worldCom().z<-.85?'飛過蝶靶':'未碰到蝶')+'</div>'
burst=performance.now()
foot.textContent=n===10?'點擊查看總成績':'點擊畫面，開始下一投'}
function next(){
if(n<10){n++;ready();return}
phase='done';foot.textContent='點擊畫面再玩一局'
show('十投結算',scorecard(),'再玩一局',reset);modal.scrollTop=0}
const mix=(a,b,t)=>a+(b-a)*t,clamp=x=>Math.max(0,Math.min(1,x))
function pose(t){
const near=W/H<.72
cam.position.set(0,2.6,near?6+Math.max(0,.55-W/H)*3:6)
cam.lookAt(0,.57,0)
if(!sim){
 stand.position.set(0,.002,0);bird.position.set(0,.641,0)
 stand.quaternion.identity();bird.quaternion.identity()
 fold.position.set(0,near?.69:.98,near?3.05:3.72)
 fold.scale.setScalar(near?.68:.65);fold.rotation.set(-.66,0,0)
}else{
 const elapsed=(t-time)/1000
 const release=clamp(elapsed/.105)
 if(phase==='fly'){
   debt+=Math.min(.1,Math.max(0,(t-clock)/1000));clock=t
   if(release<1)debt=0
   while(debt>=sim.dt){
     debt-=sim.dt
     if(sim.flipped&&sim.flying&&!sim.notified){sim.notified=true;foot.textContent='氣流抬升　·　扇面翻覆'}
     else if(!sim.flying&&!sim.landed){sim.landed=true;foot.textContent='等待落定…'}
     if(sim.step()){result=sim.score();row=roles.find(r=>r[0]===result);finish();break}
   }
 }
 for(const [object,body] of [[fold,sim.fan],[stand,sim.stand],[bird,sim.bird]]){
   object.position.copy(body.translation());object.quaternion.copy(body.rotation())
 }
 fold.scale.setScalar(mix(near?.68:.65,1,release))
 if(release<1){
   fold.position.lerp(new T.Vector3(0,near?.69:.98,near?3.05:3.72),1-release)
   fold.quaternion.slerp(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.66),1-release)
 }
 const k=clamp((sim.elapsed-.35)/.95)
 const focus=new T.Box3().setFromPoints([fold.position,bird.position,stand.position])
 const center=focus.getCenter(new T.Vector3()),radius=focus.getSize(new T.Vector3()).length()*.5+.85
 const dist=Math.max(3.15,radius*2.75/Math.min(1,cam.aspect))
 const eye=center.clone().add(new T.Vector3(.54,.57,.62).normalize().multiplyScalar(dist))
 cam.position.lerp(eye,k*k*(3-2*k))
 cam.lookAt(new T.Vector3(0,.57,0).lerp(center,k*k*(3-2*k)))
}
cam.updateMatrixWorld()
}
function render(t){
pose(t);c.clearRect(0,0,W,H)
if(phase==='drag'){
let x=start.clientX,y=start.clientY
c.strokeStyle='#fff3ac';c.lineWidth=2;c.beginPath();c.arc(x,y,13+2*sin(t/100),0,2*pi);c.stroke();oval(x,y,4,4,'white')
}
if(phase==='fly'&&Math.abs(spin)>.25){
if(sim.flying){
let p=fold.localToWorld(new T.Vector3(0,.39,0)).project(cam)
trace.push([X*(1+p.x),Y*(1-p.y),t])}
trace=trace.filter(p=>t-p[2]<380)
c.save();c.lineCap='round';c.shadowColor='#ff931d';c.shadowBlur=9
for(let i=1;i<trace.length;i++){
let [x,y,stamp]=trace[i];c.globalAlpha=.8*clamp(1-(t-stamp)/380)
path([...trace[i-1].slice(0,2),x,y],'#fff4ac',i/trace.length*5)
if(i%3===0)flower(x+12*sin(stamp),y+15*cos(stamp),.35,'#ffdda8')}
c.restore()}
if(phase==='result'&&result>0&&t-burst<1150){
let q=clamp((t-burst)/1150);c.save();c.globalAlpha=1-q
for(let i=0;i<(result>=25||Math.abs(spin)>.65?52:18);i++){
let a=i*2.4,r=(70+i%9*24)*S*Math.sqrt(q)
flower(X+r*cos(a),H*.49+r*sin(a)+q*q*135,.24+i%4*.12,i%2?'#ffdc73':'#fff3e2')}
c.restore()}
renderer.render(scene,cam);requestAnimationFrame(render)}
onresize=resize;resize();requestAnimationFrame(render)
foot.textContent='正在準備物理引擎…'
RAPIER.init().then(()=>{loaded=true;foot.textContent=hint}).catch(()=>{foot.textContent='無法載入物理引擎，請重新整理'})



