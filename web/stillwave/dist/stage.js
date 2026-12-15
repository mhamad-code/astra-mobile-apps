/* A physical handset built around the real, accessible player. Local coordinates
   use the width of the handset as one unit. The screen and case share a camera. */
(() => {
  const $ = selector => document.querySelector(selector);
  const stage = $('.stage');
  const rail = $('.rail');
  const tour = $('.tour');
  const metal = $('.metal');
  const hardware = $('.hardware');
  const landscape = $('.landscape');
  const screen = $('.stage .screen');
  const shot = $('#shot');
  const panel = $('#panel');
  const echo = $('.echo');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const small = matchMedia('(max-width:740px)');
  const mouse = matchMedia('(hover:hover) and (pointer:fine)');
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => clamp(n) ** 2 * (3 - 2 * clamp(n));
  const rad = Math.PI / 180;
  const mix = (a,b,t) => a + (b - a) * t;
  const surfaces = [];
  let start, length, active = true, frame = 0, introTime, heroW, over = false;
  let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0, lastTime = 0;
  let showingShot = false, previousYaw = -1000, introDone = false;

  function make(parent, cls) {
    const part = document.createElement('i');
    part.className = cls;
    parent.append(part);
    return part;
  }

  function mesh(w) {
    const h = stage.offsetHeight, r = .167 * w, depth = .116 * w;
    const segments = 13;
    surfaces.length = 0;
    metal.replaceChildren();
    function plane(x, y, angle, length, className = '') {
      const face = make(metal, 'facet ' + className);
      const style = face.style;
      style.width = depth + .5 + 'px';
      style.height = length + .65 + 'px';
      style.transform = 'translate(-50%,-50%) var(--camera) var(--pose) translate3d(' + x + 'px,' + y + 'px,0) rotateZ(' + angle + 'rad) rotateY(90deg)';
      surfaces.push({ style, nx:Math.cos(angle), ny:Math.sin(angle) });
      return face;
    }
    const power = plane(w/2, 0, 0, h-2*r,'band');
    const controls = plane(-w/2, 0, Math.PI, h-2*r,'band');
    plane(0,-h/2,-Math.PI/2,w-2*r);
    const bottom = plane(0,h/2,Math.PI/2,w-2*r);
    for (const [parent,y,height] of [[power,27,14],[controls,82,5],[controls,69,9],[controls,57,9]]) {
      const key = make(parent, 'key');
      key.style.cssText = 'top:' + y + '%;height:' + height + '%';
    }
    const port = make(bottom, 'port');
    port.style.width = '34%';
    port.style.height = '21%';
    for(let i=0;i<6;i++) {
      for (const side of [-1,1]) {
        const hole = make(bottom,'vent');
        hole.style.cssText = 'top:' + (49 + side*(18+i*4.6)) + '%;height:2.6%;left:43%';
      }
    }
    const step = Math.PI / (2 * segments);
    for(let j=0; j<4; j++) {
      const a0 = j*Math.PI/2;
      const cx = (w/2-r) * (j===0 || j===3 ? 1 : -1);
      const cy = (h/2-r) * (j<2 ? 1 : -1);
      for(let i=0; i<segments; i++) {
        const angle = a0 + step * (i+.5);
        plane(cx+r*Math.cos(angle), cy+r*Math.sin(angle), angle, 2*r*Math.tan(step*.5));
      }
    }
    previousYaw = -1000;
  }

  // Reflected sky, two narrow specular lobes and a dimmer underside.
  function light(yaw, pitch, roll) {
    if (yaw === previousYaw) return;
    previousYaw = yaw;
    const sin = Math.sin(yaw*rad), cos = Math.cos(yaw*rad);
    const tilt = Math.sin(pitch*rad), bank = Math.sin(roll*rad);
    // Software WebKit can flatten nested 3D layers. Cull rear-facing
    // polygons by their transformed normals as well as in the compositor.
    const front = cos > 0;
    $('.stage .device').style.visibility = front ? 'visible' : 'hidden';
    $('.reverse').style.visibility = front ? 'hidden' : 'visible';
    const normalX=-sin*Math.cos(pitch*rad);
    for (const {style,nx,ny} of surfaces) {
      const visible = normalX*nx + tilt*ny > 0;
      style.visibility=visible ? 'visible' : 'hidden';
      if(!visible) continue;
      const x = nx*cos - ny*bank;
      const y = ny + nx*(sin*tilt + bank*cos);
      const z = -nx*sin + ny*tilt;
      const h = -.29*x - .73*y + .61*z;
      const spec = Math.exp(-((h-.72)**2)*96) + .75*Math.exp(-((h+.33)**2)*185);
      const l = Math.round(Math.min(247, 142 - y*43 + z*25 - 50*Math.cos(h*6.1) + spec*102));
      style.setProperty('--metal','rgb(' + (l-8) + ',' + l + ',' + (l+7) + ')');
    }
  }

  // Trace a small water sphere once. The scene is refracted and vertically
  // inverted through two water/air boundaries, with sky reflected at the rim.
  const dew = [];
  function makeDew() {
    const image = new Image();
    image.onload = () => {
      const source = document.createElement('canvas');
      const width = source.width = 512, height = source.height = 320;
      const ctx = source.getContext('2d', { willReadFrequently:true });
      ctx.drawImage(image,0,0,width,height);
      let scene;
      try { scene = ctx.getImageData(0,0,width,height).data; }
      catch {
        // file: URLs can be opaque origins. Use an analytic sky/water gradient
        // as the environment map when the browser cannot sample local pixels.
        scene = new Uint8ClampedArray(width*height*4);
        for(let row=0;row<height;row++){
          const v=row/height;
          for(let col=0;col<width;col++) {
            const edge=.77 - col/width*.19 + .024*Math.cos(col*.04);
            const lum = v<edge ? 154+94*v : v<.78 ? 105+82*(v-edge) : 148+25*Math.sin(v*200+col*.018);
            const pos=(row*width+col)*4;
            scene[pos]=lum;
            scene[pos+1]=lum+26;
            scene[pos+2]=lum+52;
          }
        }
      }
      const N = 192, center = N/2;
      const sample = (x,y) => 4*(Math.floor(clamp(x)*(width-1)) + width*Math.floor(clamp(y)*(height-1)));
      const disk = document.createElement('canvas');
      disk.width = disk.height = N;
      const surface = disk.getContext('2d');
      const pixels = surface.createImageData(N,N);
      const data = pixels.data;
      for (let j=0; j<N; j++) for(let i=0; i<N; i++){
        const x=(i+.5-center)/center, y=(j+.5-center)/center;
        const r=Math.hypot(x,y);
        if(r>1) continue;
        const z=Math.sqrt(1-r*r), angle=2*(Math.asin(r)-Math.asin(r/1.333));
        const bend=Math.sin(angle)/Math.max(r,.001);
        const through=sample(.61-.57*x*bend,.59-.66*y*bend);
        const reflection=sample(.5+x*z,.6+y*z);
        const fresnel=.021+.979*((1-z)**5);
        const light=(cx,cy,rx,ry)=>Math.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2));
        const highlight=light(-.36,-.64,.18,.083)*174 + light(-.51,-.53,.064,.046)*130
                     + light(.47,.58,.22,.13)*115 + light(.73,-.15,.07,.33)*35;
        const shine=120*Math.exp(-(((r-.959)/.031)**2)) + 46*(1-z);
        const index=4*(j*N+i);
        for(let c=0;c<3;c++){
          const rgb = mix(scene[through+c],scene[reflection+c],fresnel);
          data[index+c] = rgb*(.85+.11*z-.36*Math.exp(-(((r-.88)/.07)**2))) + shine + highlight;
        }
        data[index+3]=Math.round(245*clamp((1-r)*center));
      }
      surface.putImageData(pixels,0,0);
      // Sizes and positions follow the phone in its own coordinate system.
      for(const [left,top,size,depth] of [[-19,15,15,.82],[-24,25,5,.48],[-11,11,3.5,.3],[109,58,22,1],[123,51,6,.62],[102,73,4.9,.29],[-31,68,9,.72]]) {
        const drop=document.createElement('canvas');
        drop.width=drop.height=N;
        drop.getContext('2d').drawImage(disk,0,0);
        drop.style.cssText='--x:'+left+'%;top:'+top+'%;--diameter:'+size+'%';
        drop.style.setProperty('--float',(-depth*20)+'px');
        drop.style.setProperty('--period',(4+depth*2.5)+'s');
        $('.dew').append(drop);
        dew.push({drop,depth,sign:left<0?-1:1});
      }
      queueFrame();
    };
    image.src='assets/images/lake.webp';
  }

  // During a track, the floating drops move at separate depths. Their
  // centers stay still on pause and while the scene is outside the viewport.
  function measure() {
    const width = stage.getBoundingClientRect().width;
    if (heroW !== width) {
      heroW = width;
      mesh(width);
    }
    if (small.matches) {
      start = rail.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top);
      length = Math.max(1,rail.offsetHeight - stage.offsetHeight);
    } else {
      start = 0;
      length = $('.lake').offsetHeight;
    }
    if (reducedMotion.matches || window.scrollY > 32) introDone = true;
    queueFrame();
  }
  function switchDisplay(show) {
    if(showingShot === show) return;
    showingShot=show;
    tour.classList.toggle('show-panel',show);

    if(show) {
      panel.src=shot.src;
      $('.preview-glass').removeAttribute('aria-hidden');
      panel.alt=shot.alt;
    } else {
      $('.preview-glass').setAttribute('aria-hidden','true');
    }
  }

  function queueFrame() {
    if(!frame && active && !document.hidden) frame=requestAnimationFrame(draw);
  }
  function draw(now) {
    frame=0;
    if(!active || document.hidden) return;
    const reduced = reducedMotion.matches;
    const elapsed = Math.min(60,now-lastTime);
    lastTime=now;
    if(introTime===undefined) introTime=now;
    const progress=clamp((window.scrollY-start)/length);
    const intro = reduced || introDone ? 1 : clamp((now-introTime)/1050);
    if(intro===1) introDone=true;
    const entering=(1-intro)**3;
    const turning = reduced ? 0 : small.matches ? smooth((progress-.145)/.8) : smooth((progress-.045)/.88);
    const phase = Math.sin(Math.PI*turning);
    // Once the pointer reaches an interactive surface, freeze the pose for
    // accurate hit testing, including while dragging the waveform.
    if(!over) {
      const follow=1-Math.exp(-elapsed/145);
      pointerX=mix(pointerX,targetX,follow);
      pointerY=mix(pointerY,targetY,follow);
    }
    const response = reduced ? 0 : 1-smooth(progress*3);
    const yaw = reduced ? 0 : mix(-23,-354,turning)-46*entering+pointerX*7*response;
    const pitch = reduced ? 0 : mix(6,-1.6,turning)+8*phase+pointerY*4.8*response-12*entering;
    const roll = reduced ? 0 : mix(8.5,-2,turning)-14*phase+entering*5+pointerX*1.2*response;
    const dx = reduced ? 0 : (small.matches ? 0 : -phase*.068) + entering*.14;
    const dy = reduced ? 0 : -.064*phase + .12*entering - .032*turning;
    const scale = reduced ? 1 : 1-.105*phase-.09*entering-.02*turning;
    hardware.style.setProperty('--pose', 'translate3d('+(dx*heroW)+'px,'+(dy*heroW)+'px,0) rotateZ('+roll+'deg) rotateX('+pitch+'deg) rotateY('+yaw+'deg) scale3d('+scale+','+scale+','+scale+')');
    light(yaw,pitch,roll);
    $('.reflection').style.setProperty('--light', (yaw < -180 ? -28+((yaw+354)*1.1) : 26+(yaw+23)*2.2)+'%');
    $('.reverse').style.setProperty('--gloss', (50+(yaw+180)*.7)+'%');
    switchDisplay(!reduced && turning>.5);
    const locked = yaw < -86;
    if (screen.inert !== locked) screen.inert = locked;
    echo.style.transform='translateX('+(-6 + 11*turning + dx*85)+'%) scaleX('+(1-.25*phase)+')';
    echo.style.opacity=String((1-entering)*(1-.65*turning));
    const view = reduced ? 0 : smooth(progress);
    $('.scenery').style.setProperty('--mist',String(reduced ? 0 : smooth((progress-.22)*4)*.72));
    landscape.style.transform='scale('+(1+view*.13)+')';
    landscape.style.opacity=String(1-.78*view);
    for (const {drop,depth,sign} of dew){
      const drift=(pointerX*(small.matches ? 0 : 16)*response + sign*(turning*110+entering*86))*depth;
      const height=(pointerY*20*response-turning*240+entering*95)*depth;
      drop.style.transform='translate3d('+drift+'px,'+height+'px,0) scale('+(1+depth*(.5*turning-.5*entering))+')';
      drop.style.opacity=String((1-entering)*(1-smooth(turning*1.7)));
    }
    if(!introDone || (!over && (Math.abs(pointerX-targetX)+Math.abs(pointerY-targetY)>.002))) queueFrame();
  }

  window.addEventListener('pointermove',e=>{
    if(reducedMotion.matches || !mouse.matches || e.pointerType!=='mouse' || !active) return;
    over=!!e.target.closest('.stage .device') || !!e.buttons;
    if(over) return;
    targetX=2*e.clientX/window.innerWidth-1;
    targetY=1-2*e.clientY/window.innerHeight;
    queueFrame();
  },{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{
    over=false; targetX=targetY=0; queueFrame();
  });
  window.addEventListener('scroll',queueFrame,{passive:true});
  window.addEventListener('resize',measure);
  document.addEventListener('visibilitychange',queueFrame);
  reducedMotion.addEventListener('change',measure);
  new ResizeObserver(measure).observe(rail);
  new IntersectionObserver(([entry])=>{
    active=entry.isIntersecting;
    if(active) queueFrame();
  }).observe(tour);
  new MutationObserver(()=>{
    if(panel.getAttribute('src')===shot.getAttribute('src')) return;
    panel.src=shot.getAttribute('src');
    panel.alt=shot.alt;
    if(showingShot && !reducedMotion.matches) {
      panel.animate([{opacity:.55,transform:'translateY(2%)'},{opacity:1,transform:'none'}],
                    {duration:315,easing:'cubic-bezier(.19,1,.22,1)'});
    }
  }).observe(shot,{attributes:true,attributeFilter:['src']});
  const coverVisibility = new IntersectionObserver(entries=>{
    for (const entry of entries) entry.target.classList.toggle('out-of-view',!entry.isIntersecting);
  });
  coverVisibility.observe($('.stage'));
  coverVisibility.observe($('.sleeve'));
  measure();
  if(!reducedMotion.matches) makeDew();
  else reducedMotion.addEventListener('change',makeDew,{once:true});
})();
