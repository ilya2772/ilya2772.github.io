"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[348],{3348:(e,t,o)=>{o.r(t),o.d(t,{createScene:()=>u,views:()=>m});var i=o(8521),a=o(2527),r=o(280),s=o(4936),n=o(3655);let l=`
uniform sampler2D district;
uniform sampler2D forecourt;
uniform sampler2D aerial;
uniform sampler2D site;
uniform float siteMix;
uniform vec4 siteFrame;
uniform vec2 viewport;
vec3 siteColor(vec2 px){
  vec3 c=texture2D(site,vec2(px.x/1900.,1.-max(0.,px.y)/1150.)).rgb;
  float high=smoothstep(-115.,110.,-px.y);
  vec3 overcast=mix(vec3(.74,.79,.85),vec3(.46,.54,.64),smoothstep(0.,940.,-px.y));
  return mix(c,overcast,high);
}
vec3 street(vec3 d){
  float u=1.-abs(mod(1.6+atan(d.x,d.z)/3.141593,2.)-1.);
  return siteColor(vec2(1900.*u,min(607.,475.-d.y*1150.)));
}
vec2 sitePosition(){
  vec2 uv=gl_FragCoord.xy/viewport;
  return (vec2(uv.x,1.-uv.y)-siteFrame.xy)*siteFrame.zw;
}
vec3 winterBackdrop(vec3 ray){
  vec2 q=sitePosition();
  // Coordinates on the 900 x 600 reference plate. Keep a constant scale
  // near the slab and fit the margins on tall and very wide displays.
  vec2 photo=vec2(605.,513.)+q;
  if(photo.x<220.)photo.x=220.*exp((photo.x-220.)/220.);
  if(photo.x>820.)photo.x=900.-80.*exp((820.-photo.x)/80.);
  if(photo.y>548.)photo.y=600.-52.*(1.-(photo.y-548.)/(photo.y-496.));
  vec3 col=texture2D(forecourt,vec2(photo.x/900.,1.-photo.y/600.)).rgb;
  col=mix(col,vec3(.11,.15,.19),smoothstep(67.,152.,q.y));
  if(ray.y>=0. || abs(q.y)>22.)return col;
  // Project the stepped outline onto the paved forecourt. The access
  // drive and surrounding snow are already part of the background.
  vec2 ground=cameraPosition.xz-ray.xz*cameraPosition.y/ray.y;
  vec2 edge=abs(ground)-vec2(${n._Q}.,${n.NM}.);
  float footing=length(max(edge,0.))-${n.zI};
  float steps=length(max(abs(ground-vec2(0.,13.))-vec2(8.,4.5),0.));
  float gap=max(0.,min(footing,steps));
  // A short snow-cleared apron links the stairs to the curved drive.
  float grit=fract(52.982*fract(dot(floor(ground*3.),vec2(.06711,.00584))));
  float paving=1.-smoothstep(2.,5.,gap+grit);
  float path=abs(ground.x+.005*pow(max(0.,ground.y-26.),2.));
  float walk=(1.-smoothstep(4.,6.,path+grit))*smoothstep(11.,16.,ground.y)
             *(1.-smoothstep(43.,67.,ground.y));
  col*=1.-(.26+.085*grit)*max(paving,walk);
  float shade=.34*exp(-gap*.055)+.47*exp(-gap*.45);
  return col*(1.-shade);
}
vec3 winterLight(vec3 d){
  float u=atan(d.x,-d.z)/6.2831853+.51;
  float elev=asin(clamp(d.y,-1.,1.));
  float v=.23+elev*1.65;
  vec3 horizon=texture2D(district,vec2(u,clamp(v,.01,.99))).rgb;
  vec3 sky=mix(vec3(.74,.79,.84),vec3(.44,.53,.64),smoothstep(.02,1.3,elev));
  vec3 c=mix(horizon,sky,.18+.82*smoothstep(.04,.44,elev));
  return mix(c,vec3(.71,.76,.81),smoothstep(-.14,-.025,-.14-elev));
}
vec3 skyView(vec3 d){
  vec3 ray=normalize(cameraPosition+d*900.);
  float u=atan(ray.x,-ray.z)/6.2831853+.51;
  float h=ray.y;
  vec3 c=texture2D(district,vec2(u,clamp(.24+h*10.,.02,.97))).rgb;
  vec3 sky=mix(vec3(.71,.76,.81),vec3(.46,.55,.67),smoothstep(.0,.8,d.y));
  return mix(sky,c,.26*smoothstep(-.04,.002,h)*(1.-smoothstep(.01,.055,h)));
}
`,c=`
attribute float kind;
attribute vec4 assembly;
uniform float build;
varying float materialId;
varying vec3 paneUV;
varying vec3 p,n;
void main(){
  p=position;
  n=normal;
  materialId=kind;
  float t=smoothstep(assembly.x,assembly.x+assembly.y,build);
  paneUV=vec3(uv,1.-t);
  if(t<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec3 world=position;
  if(t<1.){
    if(assembly.z<.5){
      world.y+=.4*(1.-t);
      world.xz*=smoothstep(0.,.76,t);
    }else if(assembly.z<1.5){
      world.y=mix(assembly.w,position.y,t);
    }else{
      world.xz+=normal.xz*(1.-t)*3.6;
      world.y=mix(assembly.w,position.y,smoothstep(0.,.18,t));
    }
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,f=l+`
uniform sampler2D rooms;
uniform vec4 opening;
varying vec3 p,n;
varying float materialId;
varying vec3 paneUV;
float hash(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
void main(){
 // The gallery replaces the structural core on this floor. Clear it
 // before the opening exposes the interior, not at the glass crossing.
 // Cut both slab faces out of the gallery footprint, including the
 // stairwell. A strict floor boundary leaves coplanar triangles fighting
 // for depth as the camera moves. Keep the terrace outside the glazing.
 vec3 local=p-vec3(opening.x-.745,opening.y-1.6,opening.z-8.2);
 if(opening.w>0. && abs(local.x)<7.5 && abs(local.z)<8.
    && local.y>-.49 && local.y<3.79) discard;
 if(opening.w>0. && local.y>0. && local.y<3.52){
   if(p.z<opening.z-3. && abs(p.x)<7.5) discard;
   if(abs(p.z-opening.z)<3. && abs(p.x-opening.x)<opening.w*3.4) discard;
 }
 vec3 N=normalize(n),d=normalize(p-cameraPosition),r=reflect(d,N);
 float incidence=clamp(abs(dot(d,N)),0.,1.);
 float light=.32+.22*N.x;
 float h=mod(p.y-1.,4.);
 float u=abs(N.x)>.999?p.z:p.x;
 int id=int(materialId+.5);
 vec3 c;
 if(id==6){
   float a=.13+.48*pow(1.-incidence,4.);
   gl_FragColor=vec4(winterLight(r)*vec3(.81,.91,.98),a);
   return;
 }
 if(id==5){
   float level=floor((p.y-1.)/4.);
   float pane=u*7./12.+.5;
   float j=hash(vec2(level,floor(pane)));
   r.y+=.003*(j-.5)+.0018*sin(fract(pane)*6.283);
   vec3 reflected=winterLight(normalize(r));
   vec2 ground=p.xz+r.xz*p.y/max(.01,-r.y);
   vec2 lookup=vec2(.489,.512)+vec2(ground.x,-ground.y)/410.;
   reflected=mix(reflected,texture2D(aerial,1.-abs(mod(lookup,2.)-1.)).rgb,.6*smoothstep(.15,.55,-r.y));
   if(siteMix>0.){
     vec2 skyUV=vec2(.5+atan(r.x,r.z)/6.2831853,.195+.74*max(0.,r.y));
     vec3 clouds=texture2D(forecourt,skyUV).rgb;
     reflected=mix(reflected,clouds,siteMix*.78*smoothstep(-.04,.17,r.y));
   }
   float fres=.305+.55*pow(1.-incidence,2.4)+.055*j;
   // Project through the pane to the curtain plane behind it.
   float shift=.52/max(.29,incidence);
   float horizontal=abs(N.x)>.999?d.z:d.x;
   float q=(u+shift*horizontal)*7./36.+.33333;
   float room=hash(vec2(level,floor(q)));
   float tile=room<.16?0.:room<.36?1.:room<.65?2.:3.;
   vec2 uv=vec2(fract(q),clamp((h+shift*d.y)/3.52,0.,1.));
   uv=(.015+.97*uv+vec2(mod(tile,2.),1.-floor(tile/2.)))*.5;
   vec3 behind=texture2D(rooms,uv).rgb*(.5+.46*hash(vec2(floor(q),level+8.)));
   if(tile>2.5)behind*=1.28;
   if((r.y>0.?3.52-h:h)*incidence<abs(r.y)*2.)reflected=reflected*.52+vec3(.09,.06,.05);
   c=mix(behind,reflected,fres)+reflected*.17*smoothstep(.76,1.,reflected.r);
   if(paneUV.z>0.){
     vec2 edge=min(paneUV.xy,1.-paneUV.xy);
     float border=1.-smoothstep(.004,.016,min(edge.x,edge.y*2.));
     vec3 movingGlass=mix(reflected*.73+vec3(.06,.07,.08),vec3(.20,.15,.11),border);
     c=mix(c,movingGlass,smoothstep(0.,.32,paneUV.z));
   }
 }else if(id==0){
   float grain=hash(floor(p.xy*150.)+p.z);
   float seam=abs(fract(u*.5)-.5);
   float vein=p.y*65.+2.*sin(2.*u)+.65*sin(9.*u);
   c=vec3(.61,.50,.45)+vec3(.33,.19,.09)*light+vec3(.14,.07,.02)*pow(1.-incidence,3.);
   c*=.93+.065*grain+.022*sin(vein)+.055*hash(vec2(floor(u/2.),floor(p.y)));
   if(seam<.004&&max(abs(N.x),abs(N.z))>.999)c*=.72;
 }else if(id==1||id==2){
   float ao=smoothstep(2.4,5.,length(max(abs(p.xz)-vec2(${n._Q}.,${n.NM}.),0.)));
   c=(id==2?vec3(.34,.23,.17):vec3(.59,.47,.35))*(.58+.46*ao);
   if(min(fract(p.x*.5),fract(p.z*.5))<.007)c*=.78;
 }else if(id==8){
   c=vec3(1.,.79,.49);
 }else{
   float k=id==4?.46:id==7?.225:.055;
   c=vec3(.086,.063,.047)+vec3(.13,.08,.04)*light+winterLight(r)*k;
 }
 {
   vec3 cold=c*vec3(.78,.93,1.08);
   if(id==2)cold=vec3(.24,.26,.28)+c*.31;
   if(id==1)cold=mix(cold,vec3(.76,.80,.85),.56);
   if(id==0)cold+=vec3(.115,.083,.064);
   if(id==5){
     float lit=hash(vec2(floor(p.y/4.),floor((u+2.)/5.)));
     cold=mix(cold,street(r),.12);
     cold*=.85+.22*lit;
     if(lit>.82)cold+=vec3(.14,.07,.017)*(.4+.6*h/4.);
   }
   // Open sky lights the front. Recessed windows sit under the terrace slab.
   float sideLight=.79+.23*max(0.,N.z)+.09*max(0.,-N.x);
   if(id==5)cold*=.76+.24*smoothstep(.04,1.3,3.52-h);
   if(id!=8)cold*=sideLight*(.64+.36*smoothstep(0.,28.,p.y));
   float haze=.025+.11*smoothstep(0.,146.,p.y);
   if(siteMix>0.){
     float dusk=hash(vec2(floor((u+.3)/3.43),floor((p.y-1.)/4.)));
     if(id==5 && (dusk>.91||p.y<4.4)){
       float glow=(.36+.64*pow(h/3.6,3.))*(.5+.5*incidence);
       cold+=siteMix*glow*vec3(.46,.25,.07);
     }
     if(id==5 && p.y<4.4){
       float lobby=1.-smoothstep(3.,6.,abs(p.x));
       cold+=siteMix*lobby*vec3(.24,.16,.07);
     }
     if(id==0)cold=mix(cold,cold*vec3(.78,.88,1.02),siteMix);
     haze+=siteMix*(.055+.065*smoothstep(0.,140.,p.y));
   }
   c=mix(cold,vec3(.69,.75,.81),haze);
 }
 gl_FragColor=vec4(c,1.);
}`;function p(){let e=[],t=0,o=1,i=0,a=0,s=[],n=[],l=[],c=[],f=[];return{quad:function(r,f,p,d,v,h,m){let u=l.length;for(let e of[r,f,p,d])s.push(e.x,e.y,e.z);for(let e of[v,h,h,v])n.push(e.x,e.y,e.z);l.push(m,m,m,m);for(let r=0;r<4;r++)e.push(t,o,i,a);c.push(u,u+1,u+2,u,u+2,u+3)},geometry:function(){let t=new r.LoY;t.setAttribute("position",new r.qtW(s,3)),t.setAttribute("normal",new r.qtW(n,3)),t.setAttribute("kind",new r.qtW(l,1)),t.setAttribute("assembly",new r.qtW(e,4));let o=new Float32Array(2*l.length);for(let e=0;e<o.length;e+=8)o.set([0,0,1,0,1,1,0,1],e);return t.setAttribute("uv",new r.qtW(o,2)),t.setIndex(c),t},stage:function(e,r,s,n){t=e,o=r,i=s,a=n},markFloor:function(){f.push(c.length)},starts:f}}function d(e,t,o){let i=e.index.count;if(void 0===o||o<=6)return void e.setDrawRange(0,i);let a=t[o-6],r=t[o+7]??i;e.setDrawRange(a,r-a)}let v=new r.Pq0(0,1,0),h=new r.Pq0(0,-1,0),m=[{yaw:.39,tilt:.22,r:335,y:71},{yaw:.1,tilt:-.035,r:29,y:3.65},{yaw:-.57,tilt:.02,r:24,y:114.8},{yaw:.96,tilt:.29,r:37,y:130.4},{yaw:-.79,tilt:-.055,r:43,y:136.5}];function u(e,t){let o,m,u=new a.JeP({canvas:e,antialias:!0,alpha:!1});u.shadowMap.enabled=!0,u.shadowMap.type=r.QP0;let x=new r.Z58,y=new r.ubm(38,1,.25,1600),g=function(e){let t,o,i,a,s,m,u,x,y,g,w,b,z,M=p(),k=p(),P=[],q=0;function W(e,t,o,i,a,s,n){let l=new r.Pq0(e-i/2,t,o-s/2),c=new r.Pq0(e+i/2,t+a,o+s/2),f=[new r.Pq0(i,0,0),new r.Pq0(0,a,0),new r.Pq0(0,0,s)];for(let e=0;e<3;e++){let t=f[e],o=f[(e+1)%3],i=t.clone().cross(o).normalize();M.quad(c,c.clone().sub(t),c.clone().sub(t).sub(o),c.clone().sub(o),i,i,n);let a=i.clone().negate();M.quad(l,l.clone().add(o),l.clone().add(o).add(t),l.clone().add(t),a,a,n)}}function C(e,t,o,i,a=!1,s=n._Q,l=n.NM){let c=6===i?k:M,f=new r.Pq0(0,t,0),p=new r.Pq0(0,o,0),d=f.clone().add(p),m=new r.Pq0(s+e,t,l),u=new r.Pq0(1,0,0);for(let n=0;n<4;n++){let x=0===n||3===n?s:-s,y=n<2?-l:l;for(let s=0;s<=16;s++){let l=Math.PI/2*(n+s/16),g=new r.Pq0(Math.cos(l),0,-Math.sin(l)),w=new r.Pq0(x,t,y).addScaledVector(g,e),b=w.clone().add(p),z=m.clone().add(p);if(5===i){let e=0===s?Math.round(m.distanceTo(w)/(12/7)):1;for(let o=0;o<e;o++){let a=m.clone().lerp(w,o/e),r=m.clone().lerp(w,(o+1)/e),n=(a.x+r.x+30)/60+(0===s?o%3*.22:0);M.stage(q+2.55+n,1.65,2,t),c.quad(a,r,r.clone().add(p),a.clone().add(p),u,g,i)}M.stage(q+1.35,1.15,1,t)}else c.quad(m,w,b,z,u,g,i);if(a&&(M.quad(z,b,d,d,v,v,1),M.quad(w,m,f,f,h,h,2)),5===i||6===i){let e=5===i,a=0===s?Math.round(m.distanceTo(w)/(e?12/7:1.5)):1;if(!s||s%(e?8:4)==0)for(let i=0;i<a;i++){let r=m.clone().lerp(w,i/a),s=Math.abs(u.x)>.7,n=e?.18:.024,l=e?.082:.016;W(r.x,t,r.z,s?n:l,o,s?l:n,e?3:4)}}m=w,u=g}}}M.stage(-1,1,1,0),C(n.zI,-.26,.79,7,!0);for(let e=0;e<5;e++)W(0,.2*e,n.Wm+4.4-.55*e,16-.55*e,.2,9-.55*e,0);for(let e=0;e<=n.qX;e++){M.markFloor(),k.markFloor();let t=n.tf+e*n.OP,o=n.zI;if(q=e,M.stage(e+.35,1.05,0,t),C(o,t-.48,e===n.qX?.72:.48,0,!0),C(o+.002,t-.44,.015,3),e===n.qX)break;for(let i of(P.push(new r.NRn(new r.Pq0(-n._Q-o,t-.48,-n.NM-o),new r.Pq0(n._Q+o,t+3.52,n.NM+o))),M.stage(e+.8,.75,1,t),W(0,t,0,9.5,3.54,5.3,7),[-11,-5.5,5.5,11]))for(let e of[-1,1])W(i,t,e*(n.Wm-1.8),.44,3.54,.44,0);for(let i of(C(2.6,t,3.52,5),C(2.71,t,.1,3),C(2.72,t+3.38,.14,3),C(2.73,t+3.39,.025,4),e&&(M.stage(e+5.65,1.1,1,t),k.stage(e+5.65,1.1,1,t),C(o-.16,t,1.14,6),C(o-.15,t,.064,3),C(o-.15,t+1.12,.025,4)),M.stage(e+1.35,1.15,1,t),[-1,1]))for(let e of[-1,1])W(6.86*i,t,e*(n.Wm+.14),.27,3.52,.36,3),W(6.86*i,t,e*(n.Wm+.14),.19,3.52,.39,7);if(e<31)for(let e=-12;e<=12;e++)W(.235*e,t,-n.Wm-.4,.075,3.52,.8,7)}let F=n.tf+n.qX*n.OP+.24;M.stage(n.qX+1.4,1.4,1,F),C(1.9,F,1.65,7,!0,7,2.4);for(let e=0;e<8;e++)C(1.95,F+.2*e,.044,4,!1,7,2.4);for(let e of(M.stage(2.5,1.5,1,n.tf),W(0,4.27,n.Wm+3.3,12,.24,7,3),W(0,4.26,n.Wm+6.81,12,.049,.04,8),[-1,1]))W(5.45*e,1,n.Wm+6.35,.18,3.3,.18,7),W(1.72*e,1,n.Wm+.25,.13,3.26,.36,3),W(.18*e,1.68,n.Wm+.23,.045,1.23,.055,4);for(let e of(W(0,3.73,n.Wm+.2,3.5,.1,.25,3),M.stage(1.5,1,1,0),[-1,1])){for(let t=0;t<5;t++)W(e*(7.95-.275*t),.205+.2*t,n.Wm+4.4-.55*t,.05,.03,9-.55*t,8);for(let t=0;t<4;t++){let o=20+3.4*t;W(5.6*e,0,o,.14,.81,.14,3),W(5.6*e,.81,o,.15,.07,.15,8)}}let _=(o=(t=new r.Tap).load("/tower/forecourt.jpg",e),(i=t.load("/tower/district.webp",e)).wrapS=r.GJx,a=t.load("/tower/aerial-small.webp",e),s=t.load("/tower/materials-small.webp",e),m=t.load("/tower/rooms.webp",e),x={forecourt:{value:o},site:{value:u=t.load("/tower/site-small.webp",e)},siteMix:{value:1},siteFrame:{value:[0,0,1,1]},viewport:{value:[1,1]},build:{value:0},aerial:{value:a},district:{value:i},materials:{value:s},rooms:{value:m},opening:{value:[0,0,0,0]}},y=!1,g=[],w=new r.BKk({uniforms:x,vertexShader:c,fragmentShader:f}),b=new r.BKk({uniforms:x,vertexShader:c,fragmentShader:f,transparent:!0,side:r.$EB,depthWrite:!1}),{facade:w,rails:b,sky:z=new r.BKk({uniforms:x,side:r.hsX,depthWrite:!1,vertexShader:`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:l+`
 varying vec3 ray;
 void main(){
   vec3 bg=siteMix>=1.?winterBackdrop(ray):skyView(normalize(ray));
   if(siteMix>0. && siteMix<1.) bg=mix(bg,winterBackdrop(ray),siteMix);
   gl_FragColor=vec4(bg,1.);
 }`}),prepareTour:function(){if(!y&&!g.length)for(let o of["materials","aerial","site"]){let i=t.load("/tower/"+o+".jpg",t=>{y||(x[o].value=t,e())});g.push(i)}},dispose(){y=!0,g.forEach(e=>e.dispose()),o.dispose(),u.dispose(),a.dispose(),i.dispose(),s.dispose(),m.dispose(),w.dispose(),b.dispose(),z.dispose()}}),D=new r.eaF(M.geometry(),_.facade),N=new r.eaF(k.geometry(),_.rails),I=M.starts,T=k.starts;return{floors:P,facade:D,glassRails:N,focus(e){d(D.geometry,I,e),d(N.geometry,T,e)},sky:_.sky,prepareTour:_.prepareTour,dispose:_.dispose}}(t),{floors:w,facade:b,glassRails:z}=g,M=b.material.uniforms,k=function(e){let t=[],o=[],i=[],a=2772,s=()=>(a=16807*a%0x7fffffff)/0x7fffffff;function l(e,a,s,n,c,f,p,d=0,v=0,h=0){let m=new r.kn4().makeRotationY(v);h&&m.multiply(new r.kn4().makeRotationZ(h)),m.multiply(new r.kn4().makeScale(n,c,f)),t.push(m.setPosition(e,a+c/2,s)),o.push(p,d,n,f),i.push(e,s)}function c(e,t,o,a,r,s){let n=i.length;l(e,0,t,o,a,r,1,s),l(e,a,t,o+.4,.39,r+.4,2),a>12&&(l(e-.23*o,a+.39,t,4,1.6,4,3),l(e+.24*o,a+.39,t,3,1.2,3,3));for(let t=n;t<i.length;t+=2)i[t]=e}function f(e,t,o){let i=o*(.51+.19*s());l(e,0,t,i,o,.018,4,s(),s()*Math.PI),l(e,0,t,.94*i,.96*o,.018,4,s(),s()*Math.PI+1.57)}for(let e of(l(0,-.52,0,2100,.5,2100,0),[-1,1])){for(let t=0;t<6;t++)l(e*(7+5*t),0,32,5,2.1,.08,5);for(let t=0;t<13;t++)l(34.5*e,0,30-5*t,.08,2.1,5,5)}for(let e=0;e<14;e++)l(-32.5+5*e,0,-32,5,2.1,.08,5);c(67,-45,15,32,63,0),c(91,-20,33,32,14,1),c(-74,43,17,17,43,2),c(-24,92,55,26,15,3),c(-80,-68,62,7,23,4);for(let e=0;e<4;e++){let t=-52+16*e,o=-61-12*s();for(let e of(c(t,o,11,5,9,5),[-1,1]))l(t+3*e,6.39,o,6.6,.32,10,2,0,0,-(.39*e)),i[i.length-2]=t;for(let e=0;e<12;e++)l(t,5.36+.2*e,o,11.4-.98*e,.2,9,3);f(t-6,o+7,9+5*s())}for(let e=0;e<38;e++)f((e%2?1:-1)*(47+7*s()),152*s()-80,4+8*s());c(130,-48,14,24,55,2),c(109,76,45,18,16,3),c(-128,12,16,14,62,2),c(-93,114,52,16,15,3),c(56,-123,64,23,14,1);for(let e=0;e<240;e++){let e=s()*Math.PI*2,t=82+138*s();f(Math.sin(e)*t,Math.cos(e)*t,4+10*s())}let p=new r.iNn;p.setAttribute("part",new r.uWO(new Float32Array(o),4)),p.setAttribute("lotCenter",new r.uWO(new Float32Array(i),2));let d=new r.ZLX(p,new r.BKk({uniforms:e,vertexShader:`
    attribute vec2 lotCenter;
    attribute vec4 part;
    varying vec4 info;
    varying vec3 pos,n;
    varying vec2 st;
    void main(){
      pos=(instanceMatrix*vec4(position,1.)).xyz;
      n=normal;
      st=uv;
      info=part;
      vec2 center=lotCenter;
      float radius=max(.01,length(cameraPosition.xz));
      vec2 direction=cameraPosition.xz/radius;
      float along=dot(center,direction);
      float side=abs(dot(center,vec2(direction.y,-direction.x)));
      // Keep the entire roof and walls together when passing through a block.
      if(part.x>.5 && part.x<3.5 && along>0. && abs(radius-along)<34. && side<38. &&
        cameraPosition.y*along/radius<33.){
        gl_Position=vec4(2.,2.,2.,1.);return;
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
    }`,fragmentShader:`
    varying vec4 info;
    varying vec3 pos,n;
    varying vec2 st;
    uniform sampler2D materials;
    uniform sampler2D aerial;
    uniform sampler2D site;
    uniform float siteMix;
    float hash(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.y)*v.z);
    }
    float noise(vec2 p){
      vec2 a=floor(p),f=fract(p); f=f*f*(3.-2.*f);
      return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
    }
    vec3 photo(float id,vec2 uv){
      vec2 tile=vec2(mod(id,4.),1.-floor(id/4.));
      return texture2D(materials,(tile+.006+.988*uv)/vec2(4.,2.)).rgb;
    }
    void main(){
      if(siteMix>0. && hash(gl_FragCoord.xy)<siteMix)discard;
      int kind=int(info.x+.5);
      vec3 c;
      float dist=length(pos-cameraPosition);
      if(kind==0){
        vec2 p=pos.xz;
        float grit=noise(p*2.)+.5*noise(p*6.)+.25*noise(p*16.);
        float snow=.88+.075*grit+.08*noise(p*.27);
        c=vec3(.81,.855,.91)*snow;
        vec2 roads=abs(abs(p)-46.);
        float road=min(roads.x,roads.y);
        float lane=road+grit*.45;
        vec3 asphalt=vec3(.31,.32,.34)*(.84+.19*grit);
        asphalt+=.16*smoothstep(2.4,4.,lane);
        asphalt+=.07*cos(road*3.8);
        c=mix(asphalt,c,smoothstep(4.4,5.5,lane));
        vec2 path=abs(p);
        if(path.x<5.55 && p.y>9. && p.y<42.){
          float joint=min(fract(p.x*.62),fract(p.y*1.35));
          c=mix(vec3(.39,.405,.42)*(.91+.14*grit)*(.84+.16*smoothstep(0.,.04,joint)),c,smoothstep(4.,5.55,path.x+.43*grit));
        }
        vec2 gap=max(path-vec2(${n._Q+4.2},${n.NM+4.6}),0.);
        c*=.47+.53*smoothstep(0.,9.,length(gap));
        float fence=abs(max(path.x-34.5,path.y-32.));
        if(p.y<30.||path.x>4.5)c*=.65+.35*smoothstep(0.,1.9,fence);
        vec2 mapUV=vec2(.489,.512)+vec2(p.x,-p.y)/410.;
        vec3 district=texture2D(aerial,1.-abs(mod(mapUV,2.)-1.)).rgb;
        float outer=smoothstep(33.,55.,max(path.x,path.y)+grit*1.5);
        c=mix(c,district*1.14,outer);
      }else if(kind==1){
        float width=abs(n.x)>.5?info.w:info.z;
        float repeatCount=max(1.,floor(width/(info.y==5.?10.:23.)+.5));
        vec2 uv=vec2(fract(st.x*repeatCount),st.y);
        if(info.y==1.)uv.x=.088+.9*uv.x-.08*uv.y+.065*uv.y*uv.x;
        if(info.y==0.)uv.x=.01+.93*uv.x+.052*uv.y;
        c=photo(info.y,uv);
        c*=.86+.13*n.x+.07*n.z;
        c*=.65+.35*smoothstep(0.,2.,pos.y);
      }else if(kind==4){
        if(abs(n.z)<.5)discard;
        vec2 uv=vec2(.5-.49*abs(2.*st.x-1.),st.y);
        uv.x=.89-uv.x;
        c=photo(6.,uv);
        if(c.r>.49||abs(st.x-.5)>.52-.39*st.y+hash(floor(st*130.))*.10)discard;
        c=mix(c,vec3(.38,.42,.45),.10+.12*info.y);
      }else if(kind==5){
        float u=st.x;
        vec2 px=vec2(375.+u*822.,mix(1108.,677.,st.y)+sin(u*3.14159)*10.);
        c=texture2D(site,vec2(px.x/1900.,1.-px.y/1150.)).rgb;
        if(st.x<.009||st.y<.032)c=vec3(.25,.22,.21);
        if(st.y>.98||n.y>.5)c=vec3(.88,.9,.95);
      }else c=n.y>.5?vec3(.83,.86,.92):vec3(.32,.33,.36);
      float haze=.36*smoothstep(40.,590.,dist);
      haze=mix(haze,1.,smoothstep(105.,730.,length(pos.xz)));
      c=mix(c,vec3(.71,.76,.81),haze);
      gl_FragColor=vec4(c,1.);
    }`}),t.length);return t.forEach((e,t)=>d.setMatrixAt(t,e)),d}(M),P=new r.tBo,q=new r.eaF(new r.Gu$(1200,32,20),g.sky);for(let e of(q.frustumCulled=!1,q.renderOrder=10,y.layers.enable(1),[k,b,z]))e.layers.set(1);x.add(q,k,b,z);let W=!1,C=new r.Tap().load("/tower/district.webp",e=>{W||(e.mapping=r.wfO,e.colorSpace=r.er$,x.environment=e,x.environmentIntensity=.68,t())});function F(){return o||((o=(0,s.makeInterior)(t)).root.visible=!1,x.add(o.root)),o}let _=null,D=0,N=new ResizeObserver(()=>{_&&!W&&(D=_.offsetTop,t())}),I=0,T=0;return{render:function(t,a,r,s,l){let c=e.clientWidth,f=e.clientHeight;if(!c||!f)return;let p=I!==c||T!==f;p&&(I=c,T=f,u.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2e3/I)),u.setSize(I,T,!1)),M.build.value=(0,n.Et)(a),M.opening.value[3]=0,b.visible=z.visible=!0,o&&(o.root.visible=!1),y.near=.25;let d=I<=740&&I>=T,v=I<=740&&!d,h=v?e.previousElementSibling:null;(h!==_||p)&&(N.disconnect(),(_=h instanceof HTMLElement&&h.matches(".panorama-copy")?h:null)&&(D=_.offsetTop,N.observe(_)));let m=(0,n.Lf)(a,I/T,v,d,T,D),w=v?.5:d?.8:.69;M.siteMix.value=l,M.siteFrame.value=[w,m.ground,m.strip*I/T,m.strip],M.viewport.value=[e.width,e.height],k.visible=l<1,y.fov=38+(m.fov-38)*l;let P=Math.max(t.y<10?27:n.ir,t.r*Math.max(1,.51*T/I*(1-l))),q=t.y,W=Math.min(Math.acos(Math.min(1,(q<10?25:18)/P)),Math.max(t.tilt,Math.asin(Math.max(-1,(1.7-q)/P))));function C(e,t,o,i){let a=(0,n.lG)(o,-t),r=Math.tan(a)/(2*Math.tan(y.fov*Math.PI/360));y.rotation.set(t+a,e,0,"YXZ"),y.setViewOffset(I,T,I*(.5-w)*i,T*(r-m.shift*i),I,T)}if(r){let e=Math.min(n.qX-1,Math.max(0,Math.floor((t.y-n.tf)/n.OP))),o=n.tf+n.OP*e,a=6/7,l=(0,i.zR)(s,t,P,W,0,n.Wm,a,o+1.6,r),c=F();c.root.position.y!==o&&(c.root.position.set(a-.745,o,n.Wm-8.2),c.sun.shadow.needsUpdate=!0),g.focus(l.reveal>0?e:void 0),c.root.visible=l.reveal>0;let f=Math.max(0,Math.min(1,(l.gap+.2)/1.8));c.entryGlass.opacity=(.85-.645*l.reveal)*f*f*(3-2*f),b.visible=z.visible=l.gap>.05,M.opening.value=[a,o+1.6,n.Wm,l.reveal],y.fov=38+((I<T?80:62)-38)*l.lens,y.near=.04,y.position.set(l.x,l.y,l.z),C(l.yaw,l.tilt,n.Wm+l.gap,0),u.render(x,y);return}g.focus(),y.position.set(0+Math.sin(t.yaw)*P*Math.cos(W),q+P*Math.sin(W),Math.cos(t.yaw)*P*Math.cos(W)),C(t.yaw,-W,P,l),u.render(x,y)},prepareGallery:function(){g.prepareTour(),o||void 0!==m||(m=window.setTimeout(()=>{if(m=void 0,W||o)return;let e=F();e.root.visible=!0,u.compileAsync(x,y).catch(()=>{}),e.root.visible=!1},0))},pick:function(t){let o=e.getBoundingClientRect();P.setFromCamera(new r.I9Y(2*(t.clientX-o.left)/o.width-1,1-2*(t.clientY-o.top)/o.height),y);let i=1/0,a=-1,s=new r.Pq0;return w.forEach((e,t)=>{if(!P.ray.intersectBox(e,s))return;let o=y.position.distanceToSquared(s);o<i&&(i=o,a=t)}),a<0?null:{floor:a+1,y:w[a].getCenter(s).y}},dispose(){W=!0,N.disconnect(),window.clearTimeout(m),b.geometry.dispose(),z.geometry.dispose(),g.dispose(),C.dispose(),o?.dispose(),k.dispose(),q.geometry.dispose(),k.material.dispose(),k.geometry.dispose(),u.dispose()}}}}}]);