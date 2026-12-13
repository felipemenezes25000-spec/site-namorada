import * as T from './three.module.min.js';

const TAU = Math.PI * 2;
const { sin, cos, exp, abs, pow, min, max } = Math;
const clamp = (v, a=0, b=1) => min(b, max(a, v));
const blend = (a,b,t) => a + (b-a)*t;
const bell = x => exp(-x*x);
const smooth = x => (x=clamp(x),x*x*(3-2*x));
const rgb = hex => new T.Color(hex);

// Close a stack of radial sections with a continuous seam and smooth normals.
function loft(rows, segments, vertex) {
  const p=[], c=[], idx=[];
  for(let j=0;j<=rows;j++) {
    for(let k=0;k<segments;k++) {
      const [x,y,z,col] = vertex(j/rows,k*TAU/segments,j);
      p.push(x,y,z);
      c.push(col.r,col.g,col.b);
      if(j===0) continue;
      const a=(j-1)*segments+k, b=(j-1)*segments+(k+1)%segments;
      idx.push(a,a+segments,b,b,a+segments,b+segments);
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));
  g.setIndex(idx);g.computeVertexNormals();
  return g;
}

function ceramic(){
  // Cervical margin, midsection, rounded lateral shoulders and occlusal table.
  const profile = new T.CatmullRomCurve3([
    [.002,.33],[.37,.325],[.51,.303],[.603,.31],[.665,.355],[.74,.445],
    [.828,.575],[.926,.72],[1.008,.911],[1.038,1.107],[1.028,1.289],
    [1.003,1.395],[.955,1.49],[.865,1.536],[.75,1.515],[.63,1.475],
    [.50,1.433],[.32,1.384],[.145,1.365],[.001,1.363]
  ].map(([x,y])=>new T.Vector3(x,y,0)));
  const radial=profile.getPoints(92);
  const cusps=[
    [-.52,.455,.275,.476,.466],
    [.53,.45,.206,.43,.476],
    [-.47,-.47,.216,.48,.435],
    [.49,-.455,.265,.43,.46]
  ];
  const enamel = loft(92,112,(t,theta,j)=>{
    const X=cos(theta), Z=sin(theta);
    const {x:r,y}=radial[j];
    const upper=smooth((y-.44)/1.02);
    const shape=blend(2.18,3.22,upper);
    const norm=r*pow(pow(abs(X),shape)+pow(abs(Z),shape),-1/shape);
    let x=norm*X, z=norm*Z;
    const grooveX=x-.05*sin(z*3.8+.67)+.032*cos(z*5.8);
    const grooveZ=z+.048*cos(x*5.6+.27)-.033*sin(x*6.9);
    const furrow=bell(grooveX/.162)+bell(grooveZ/.18);
    const side=1+.013*sin(3*theta+.35)+.018*cos(5*theta+.77)-.043*upper*furrow;
    x*=side*1.067; z*=side*.963;
    x+=.054*upper+.035*sin(2.65*z)*t;
    z+=.026*x*x*x+.036*sin(x*2);
    let relief=0;
    for(const [u,v,h,w,d] of cusps) relief+=h*bell((x-u)/w)*bell((z-v)/d);
    const crease=.026*bell(grooveX/.054)*bell(z/.68)+.034*bell(grooveZ/.064)*bell(x/.68);
    const occlusal=(.88*relief-.042*furrow-.058*bell(x/.41)*bell(z/.32)-crease);
    const level=y+upper*(occlusal+.03*cos(theta*4+.4)*norm+.035*x-.035*z)
      +.046*cos(theta*2+.3)*(1-upper)*r+.012*sin(theta*4)*r;
    const tint=rgb(0xefdfc2).lerp(rgb(0xfffdf3),smooth((level-.23)/1.15));
    tint.lerp(rgb(0xc5b58e),clamp(crease*4+.027*furrow)*upper);
    tint.multiplyScalar(.89+.11*smooth((level-.3)/.33));
    return [x,level,z,tint];
  });
  return new T.Mesh(enamel,new T.MeshPhysicalMaterial({
    vertexColors:true,roughness:.255,clearcoat:.32,clearcoatRoughness:.18,
    ior:1.54,specularIntensity:.78,emissive:0x4c3f31,emissiveIntensity:.33
  }));
}

function lathe(profile,mat,segments=88) {
  const pts=profile.map(([r,y])=>new T.Vector2(r,y));
  return new T.Mesh(new T.LatheGeometry(pts,segments),mat);
}

function abutment(){
  const obj=new T.Group();
  const metal=new T.MeshStandardMaterial({color:0xd6af72,roughness:.235,metalness:.93});
  const ti=new T.MeshStandardMaterial({color:0xdde3e4,roughness:.21,metalness:.96});
  const core=new T.MeshStandardMaterial({color:0x54412d,roughness:.42,metalness:.84});
  // Polished conical shoulder and machined lip.
  obj.add(lathe([[.001,-.171],[.332,-.171],[.366,-.131],[.375,-.044],
    [.39,.016],[.434,.105],[.541,.228],[.565,.271],[.558,.298],
    [.49,.323],[.36,.34],[.352,.398],[.339,.43],[.291,.807],
    [.284,.837],[.266,.855],[.192,.855],[.164,.827],[.16,.706]],metal));
  obj.add(lathe([[.005,-.424],[.195,-.424],[.238,-.369],[.25,-.183],
    [.344,-.155],[.37,-.139],[.37,-.108],[.358,-.101]],ti));
  obj.add(lathe([[.551,.252],[.57,.268],[.57,.286],[.554,.301],[.535,.303]],ti));
  obj.add(lathe([[.001,.708],[.164,.708],[.164,.815]],core,12));
  return obj;
}

function screw(){
  const obj=new T.Group();
  const ti=new T.MeshStandardMaterial({color:0xd1dbdf,metalness:.948,roughness:.235});
  const dark=new T.MeshStandardMaterial({color:0x485156,metalness:.76,roughness:.48});
  // Helical profile, with tapered lead-in and three apical flutes.
  const thread=loft(366,88,(t,a)=>{
    const y=blend(-2.713,-.535,t);
    const w=y/.207-a/TAU;
    const x=w-Math.floor(w);
    const tooth=smooth((x-.053)/.448)*(1-smooth((x-.561)/.267));
    const end=smooth((y+2.713)/.13)*smooth((-.534-y)/.18);
    const flute=pow((cos(a*3+1.16*y)+1)/2,6)*smooth((-y-1.81)/.54)*smooth((y+2.71)/.10);
    const radius=.347-.152*pow(1-t,1.44)+.131*tooth*end-.075*flute;
    const tint=rgb(0xd3dbdf).multiplyScalar(.58+.41*tooth*end+.14*(1-end)-.2*flute);
    return [radius*cos(a),y,radius*sin(a),tint];
  });
  obj.add(new T.Mesh(thread,new T.MeshStandardMaterial({
    vertexColors:true,metalness:.887,roughness:.28
  })));
  obj.add(lathe([[0,-2.777],[.093,-2.767],[.141,-2.748],[.195,-2.714],[.196,-2.71]],ti));
  let neck=[[.335,-.565],[.36,-.525]];
  for(let j=0;j<4;j++){
    const y=-.508+j*.071;
    neck.push([.36,y],[.399,y+.018],[.403,y+.034],[.36,y+.058]);
  }
  neck.push([.377,-.224],[.401,-.19],[.401,-.15],[.381,-.127],[.273,-.127],[.255,-.148],[.255,-.37]);
  obj.add(lathe(neck,ti));
  obj.add(lathe([[.001,-.33],[.26,-.33],[.26,-.154]],dark,12));
  return obj;
}

// An HDR light tent, generated once. Bright panels and flags trace the bevels
// even at grazing angles, without a fetched image or per-frame cube camera.
function studio() {
  const W=256,H=128, pixels=new Uint16Array(W*H*4);
  const panels=[
    [-1,.34,.4,.25,.8,4.5,[1,.968,.89]],
    [.75,.37,.61,.13,.68,5.4,[.94,.99,1]],
    [.39,.02,-.96,.25,.72,4.1,[1,.949,.84]],
    [-.24,-.11,.96,.11,.68,1.1,[1,1,1]],
    [-.71,.2,-.71,.13,.72,6.5,[.95,1,1]]
  ].map(([x,y,z,...rest])=>[Math.atan2(z,x),Math.atan2(y,Math.hypot(x,z)),...rest]);
  for(let y=0;y<H;y++){
    const lat=Math.PI*((y+.5)/H-.5);
    for(let x=0;x<W;x++){
      const a=TAU*((x+.5)/W-.5),idx=4*(y*W+x);
      const base=.066+.25*smooth(lat+.068)+2.2*smooth((lat-.65)/.8)+.86*smooth((-lat-.16)/.67);
      const color=[base*.958,base*1.02,base];
      for(const [angle,v,w,h,power,c] of panels){
        const s=abs(a-angle),da=min(s,TAU-s);
        const light=(1-smooth((da-w*.76)/(w*.24)))*(1-smooth((abs(lat-v)-h*.78)/(h*.22)));
        if(light) for(let i=0;i<3;i++)color[i]+=light*power*c[i];
      }
      for(let i=0;i<3;i++)pixels[idx+i]=T.DataUtils.toHalfFloat(color[i]);
      pixels[idx+3]=T.DataUtils.toHalfFloat(1);
    }
  }
  const env=new T.DataTexture(pixels,W,H,T.RGBAFormat,T.HalfFloatType);
  env.mapping=T.EquirectangularReflectionMapping;
  env.needsUpdate=true;
  return env;
}

function shadowPlane(){
  const size=96;
  const tex=new Uint8Array(size*size*4);
  for(let i=0;i<size*size;i++){
    let u=((i%size)+.5)/size-.5,v=(Math.floor(i/size)+.5)/size-.5;
    const alpha=exp(-25*(u*u+v*v));
    tex.set([255,255,255,Math.round(255*alpha)],i*4);
  }
  const map=new T.DataTexture(tex,size,size,T.RGBAFormat);
  map.magFilter=map.minFilter=T.LinearFilter;
  map.needsUpdate=true;
  return new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
    map,color:0x17332e,transparent:true,opacity:.185,depthWrite:false,toneMapped:false
  }));
}

export async function mount(container) {
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!context) throw new Error('WebGL 2 unavailable');
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.02;
  renderer.setClearColor(0,0);
  const scene=new T.Scene();
  const camera=new T.OrthographicCamera(-3,3,3,-3,.1,35);
  camera.position.z=12;
  const env=studio();
  scene.environment=env;
  scene.environmentIntensity=.81;
  function light(c,intensity,x,y,z){
    const l=new T.DirectionalLight(c,intensity);
    l.position.set(x,y,z);scene.add(l);
  }
  light(0xfff8ed,2.03,-3.3,4.2,4);
  light(0xe4fffc,.52,4,.2,1.4);
  light(0xfff3db,1.75,1.3,2.6,-2.9);
  const shadow=shadowPlane();
  scene.add(shadow);
  const axis=new T.Group(), rotor=new T.Group();
  const parts=[ceramic(),abutment(),screw()];
  const pivots=parts.map((mesh,i)=>{
    const group=new T.Group(),cy=[1.08,.23,-1.445][i];
    group.position.y=cy+.46;
    group.userData.home=cy+.46;
    mesh.position.y=-cy;
    group.add(mesh);
    rotor.add(group);
    return group;
  });
  axis.add(rotor);scene.add(axis);
  canvas.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y pinch-zoom;cursor:grab;outline-offset:-4px';
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','Implante, pilar e coroa em 3D. Arraste ou use as setas laterais para girar.');
  canvas.tabIndex=0;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let w=1,h=1,visible=true,disposed=false,frame=0,prev=0,lastMotion=0,phase=0;
  let drag=null,velocity=0,yaw=0,pan=0,delay=0;
  const profiles=[
    [0,-.315,.337,.54,1,1,1],
    [1,-.192,.418,1.29,1.065,.89,.91],
    [1,.172,.365,2.08,.92,1.16,.93],
    [1,-.285,.302,3.04,.924,.903,1.044]
  ];
  const current=[...profiles[0]];
  let target=profiles[0];
  function draw(time) {
    frame=0;
    if(disposed||document.hidden||!visible)return;
    if(!reduce.matches&&!drag&&time-lastMotion<30&&prev&&current.every((n,k)=>abs(n-target[k])<.001)){schedule();return}
    lastMotion=time;
    const dt=prev ? clamp((time-prev)/1000,0,.061) : .017;
    prev=time;
    const quiet=reduce.matches;
    if(!quiet)phase+=dt;
    const ease=quiet?1:1-exp(-dt*5.1);
    for(let i=0;i<current.length;i++) current[i]=blend(current[i],target[i],ease);
    const [gap,roll,pitch,view,cs,as,ss]=current;
    if(!drag&&!quiet){
      velocity*=exp(-dt*5.4);
      yaw+=velocity*dt;
      if(time>delay)yaw+=.168*dt;
    }
    pan=blend(pan,yaw,quiet||drag?1:1-exp(-dt*17));
    const pulse=quiet?0:sin(phase*1.25);
    const tall=blend(5.63,7.94,gap);
    const fit=max(tall,3.44/Math.max(.02,w/h));
    camera.top=fit/2;camera.bottom=-fit/2;
    camera.left=-fit*w/h/2;camera.right=-camera.left;camera.updateProjectionMatrix();
    axis.rotation.order='ZXY';
    axis.rotation.set(pitch+pulse*.017,0,roll+(quiet?0:.026*sin(phase*.68)),'ZXY');
    axis.position.y=.136-.157*gap+.041*pulse;
    rotor.rotation.y=view+pan;
    pivots[0].position.y=pivots[0].userData.home+gap*(1.191+.036*pulse);
    pivots[2].position.y=pivots[2].userData.home-gap*(.929+.022*pulse);
    pivots[0].scale.setScalar(cs);pivots[1].scale.setScalar(as);pivots[2].scale.setScalar(ss);
    shadow.position.set(1.34*sin(roll),-.445*tall,-3);
    shadow.scale.set(3.1+.54*gap+.08*pulse,.38+.115*gap,1);
    shadow.material.opacity=.175-.017*pulse-.024*gap;
    renderer.render(scene,camera);
    if(!quiet)schedule();
  }
  function schedule(){
    if(!disposed&&visible&&!document.hidden&&!frame)frame=requestAnimationFrame(draw);
  }
  function resize(){
    w=max(1,container.clientWidth);h=max(1,container.clientHeight);
    renderer.setPixelRatio(min(devicePixelRatio||1,1.9,1300/max(w,h)));
    renderer.setSize(w,h,false);
    schedule();
  }
  const ro=new ResizeObserver(resize);
  const io=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;prev=0;schedule();
  },{rootMargin:'40px'});
  const controller=new AbortController();
  const listen=(el,event,fn)=>el.addEventListener(event,fn,{signal:controller.signal});
  listen(document,'visibilitychange',()=>{prev=0;schedule()});
  listen(reduce,'change',()=>{velocity=0;schedule()});
  listen(canvas,'pointerdown',ev=>{
    if(ev.button!==0||drag)return;
    drag={id:ev.pointerId,x:ev.clientX,time:ev.timeStamp};
    canvas.setPointerCapture(ev.pointerId);
    canvas.style.cursor='grabbing';velocity=0;
  });
  listen(canvas,'pointermove',ev=>{
    if(ev.pointerId!==drag?.id)return;
    const delta=(ev.clientX-drag.x)*TAU/w;
    yaw+=delta;
    velocity=clamp(delta*1000/max(12,ev.timeStamp-drag.time),-5,5);
    drag.x=ev.clientX;drag.time=ev.timeStamp;schedule();
  });
  function release(ev){
    if(ev.pointerId!==drag?.id)return;
    if(ev.timeStamp-drag.time>85||ev.type==='pointercancel')velocity=0;
    drag=null;delay=performance.now()+1800;
    canvas.style.cursor='grab';schedule();
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,type,release);
  listen(canvas,'keydown',ev=>{
    if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){
      ev.preventDefault();
      velocity=0;yaw+=(ev.key==='ArrowLeft'?-1:1)*Math.PI/6;
      delay=performance.now()+2000;schedule();
    }
  });
  function destroy(){
    if(disposed)return;
    disposed=true;controller.abort();ro.disconnect();io.disconnect();cancelAnimationFrame(frame);
    const materials=new Set();
    scene.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material)materials.add(n.material)});
    for(const m of materials){m.map?.dispose();m.dispose()}
    env.dispose();renderer.dispose();renderer.forceContextLoss();canvas.remove();
  }
  try{
    resize();
    cancelAnimationFrame(frame);draw(performance.now());
    container.appendChild(canvas);
    ro.observe(container);io.observe(container);
  }catch(err){destroy();throw err}
  return {
    rotate(dir){
      velocity=0;yaw+=Math.sign(dir)*Math.PI/6;delay=performance.now()+2400;schedule();
    },
    setStep(step){
      if(disposed||!Number.isInteger(step)||!profiles[step])return;
      target=profiles[step];schedule();
    },
    destroy
  };
}
