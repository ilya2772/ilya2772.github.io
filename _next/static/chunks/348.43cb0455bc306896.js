"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[348],{3348:(e,t,o)=>{o.r(t),o.d(t,{createScene:()=>x,views:()=>u});var a=o(8521),i=o(2527),l=o(280),r=o(4936),s=o(3655);let n=`
uniform sampler2D district;
uniform sampler2D forecourt;
uniform sampler2D localMap;
uniform float localReady;
// Six patches sampled from IMG_5831 at 00:00.7, 00:04.8, 00:12.95 and 00:15.5.
vec3 frame(float id,vec2 st){
  vec2 tile=vec2(mod(id,2.),2.-floor(id/2.));
  return texture2D(localMap,(tile+.006+.988*clamp(st,0.,1.))/vec2(2.,3.)).rgb;
}
vec3 glazedBlock(float width,vec2 st){
  if(width<18.)return frame(1.,vec2(.09+.79*st.x,.024+.904*st.y));
  // Reverse the perspective of the photographed facade before repeating its bays.
  float u=fract(st.x*max(1.,floor(width/22.+.5)));
  float y=mix(.055-.022*u,.844+.123*u,st.y);
  return frame(0.,vec2(.01+.90*u+.076*st.y,y));
}
// Intersect the reflected ray with the two street-facing walls of the corner block.
vec3 cornerReflection(vec3 origin,vec3 ray,vec3 sky){
  if(localReady<.5)return sky;
  float east=(59.5-origin.x)/max(.001,ray.x);
  float north=(-45.5-origin.z)/min(-.001,ray.z);
  vec3 hit=origin+ray*min(east,north);
  if(hit.y<0. || hit.y>32.)return sky;
  vec2 wall=east<north?vec2(3.5-hit.z,63.):vec2(hit.x-20.5,39.);
  if(wall.x<0. || wall.x>wall.y)return sky;
  return mix(sky,glazedBlock(wall.y,vec2(wall.x/wall.y,hit.y/32.)),.69);
}
vec3 overcast(vec3 d){
  float u=atan(d.x,-d.z)/6.2831853+.51;
  float v=.58+.41*smoothstep(-.05,.75,d.y);
  vec3 clouds=texture2D(forecourt,vec2(.13+.72*(1.-abs(2.*fract(u)-1.)),v)).rgb;
  vec3 sky=mix(vec3(.77,.81,.86),vec3(.46,.54,.64),smoothstep(.0,.85,d.y));
  return mix(sky,clouds,.46*smoothstep(-.04,.23,d.y));
}
vec3 distantView(vec3 d){
  // Project the street-level strip onto a distant cylinder. The horizon
  // drops below eye level on higher floors instead of following the camera.
  vec3 ray=normalize(cameraPosition+d*1050.);
  float u=atan(ray.x,-ray.z)/6.2831853*6.+.51;
  float v=.235+ray.y*28.;
  vec3 houses=texture2D(district,vec2(u,clamp(v,.08,.98))).rgb;
  vec3 mist=vec3(.705,.753,.805);
  float skylineMask=smoothstep(.04,.21,v)*(1.-smoothstep(.69,.94,v));
  return mix(mix(mist,overcast(d),smoothstep(-.06,.12,ray.y)),mix(houses,mist,.935),skylineMask);
}
`,c=`
${n}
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
  vec2 edge=abs(ground)-vec2(${s._Q}.,${s.NM}.);
  float footing=length(max(edge,0.))-${s.zI};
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
  c=mix(c,vec3(.71,.76,.81),smoothstep(-.14,-.025,-.14-elev));
  return mix(c,distantView(d),smoothstep(4.,24.,cameraPosition.y));
}
vec3 skyView(vec3 d){
  return distantView(d);
}
`,f=`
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
}`,d=c+`
uniform sampler2D rooms;
uniform sampler2D lobbyPhoto;
uniform float lobbyReady;
uniform vec4 opening;
varying vec3 p,n;
varying float materialId;
varying vec3 paneUV;
// Analytic anti-aliasing for millimetre-scale joints and light slots.
float lineAt(float d,float halfWidth){
  float aa=max(.0004,.55*fwidth(d));
  return (1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(d)))*min(1.,halfWidth/aa);
}
float hash(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
float powder(vec2 point){
 vec2 cell=floor(point), f=fract(point);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(cell),hash(cell+vec2(1.,0.)),f.x),
   mix(hash(cell+vec2(0.,1.)),hash(cell+1.),f.x),f.y);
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
 if(id==12){
   float edge=${s.zI} - length(max(abs(p.xz)-vec2(${s._Q}.,${s.NM}.),0.));
   float core=length(max(abs(p.xz)-vec2(4.2,1.7),0.))-1.25;
   float scatter=powder(p.xz*.87)*.034+powder(p.xz*4.3)*.018+powder(p.xz*.21)*.058;
   float top=step(${s.tf+s.Db+.9},p.y);
   float shadow=mix(.19*exp(-max(0.,core)*2.1)+.14*exp(-edge*3.),.04,top);
   vec3 cover=vec3(.785,.825,.863)+scatter-shadow;
   gl_FragColor=vec4(mix(cover,vec3(.69,.75,.81),.14),1.);
   return;
 }
 if(id==6){
   float a=.11+.57*pow(1.-incidence,3.);
   float seam=lineAt((fract(u/1.5+.5)-.5)*1.5,.012);
   float base=1.-smoothstep(.105,.22,h);
   vec3 tint=mix(vec3(.81,.93,.97),vec3(.27,.58,.54),max(base,seam)*.82);
   a+=.24*base+.18*seam;
   float rim=smoothstep(1.07,1.14,h);
   a+=.16*rim;
   vec3 mirrored=cornerReflection(p,r,winterLight(r));
   gl_FragColor=vec4(mirrored*tint,min(.89,a));
   return;
 }
 if(id==5){
   float level=floor((p.y-1.)/4.);
   // Side elevations have seven bays, so their central pane straddles zero.
   float pane=u*7./12.+(abs(N.x)>.999?.5:0.);
   float j=hash(vec2(level,floor(pane)));
   // Small differences in pane inclination and deflection break up straight
   // horizon lines without moving the underlying facade geometry.
   vec2 bow=sin(vec2(fract(pane),h/3.52)*6.283);
   r.y+=.009*(j-.5)+.003*bow.y;
   r.xz+=vec2(N.z,-N.x)*(.006*bow.x+.009*(j-.5));
   vec3 reflected=winterLight(normalize(r));
   vec2 ground=p.xz+r.xz*p.y/max(.01,-r.y);
   vec2 lookup=vec2(.489,.512)+vec2(ground.x,-ground.y)/410.;
   reflected=mix(reflected,texture2D(aerial,1.-abs(mod(lookup,2.)-1.)).rgb,.6*smoothstep(.15,.55,-r.y));
   reflected=cornerReflection(p,r,reflected);
   if(siteMix>0.){
     vec2 skyUV=vec2(.5+atan(r.x,r.z)/6.2831853,.195+.74*max(0.,r.y));
     vec3 clouds=texture2D(forecourt,skyUV).rgb;
     reflected=mix(reflected,clouds,siteMix*.78*smoothstep(-.04,.17,r.y));
   }
   float fres=.34+.56*pow(1.-incidence,2.4)+.085*j;
   // Trace the reflected ray to the terrace floor, soffit and balustrade.
   float outwards=max(.02,dot(r,N));
   float railingY=h+2.10*r.y/outwards;
   float railU=u+2.10*dot(r,vec3(N.z,0.,-N.x))/outwards;
   if(railingY>0. && railingY<1.14){
     reflected*=vec3(.74,.85,.88);
     float joint=abs(fract(railU/1.5+.5)-.5);
     reflected*=.69+.31*smoothstep(.003,.012,joint);
     reflected+=.18*smoothstep(1.11,1.14,railingY);
   }
   // Project through the pane to the curtain plane behind it.
   float shift=.52/max(.29,incidence);
   float horizontal=abs(N.x)>.999?d.z:d.x;
   // Anchor each three-pane bay to its mullions. Only the sample point
   // moves with the viewer, so grazing angles cannot switch room textures.
   float coord=(pane+1.)/3.;
   float bay=floor(coord);
   float occupied=hash(vec2(bay+17.,level+3.));
   float variation=hash(vec2(level+8.,bay));
   float tile=mod(bay+floor(hash(vec2(level,9.))*4.),4.);
   if(mod(level,4.)==0. && N.z>.999)tile=mod(bay+3.,4.);
   float lateral=fract(coord)+shift*horizontal*7./36.;
   float reveal=smoothstep(-.012,.012,min(lateral,1.-lateral));
   vec2 uv=clamp(vec2(lateral,(h+shift*d.y)/3.52),0.,1.);
   if(variation>.53)uv.x=1.-uv.x;
   uv=(.015+.97*uv+vec2(mod(tile,2.),1.-floor(tile/2.)))*.5;
   vec3 behind=texture2D(rooms,uv).rgb*(.5+.46*variation);
   behind=mix(vec3(.135,.119,.105),behind,reveal);
   if(tile>2.5)behind*=1.28;
   // Light falls off into the room, with a warm recessed ceiling wash.
   float glow=exp(-abs(3.21-h)*5.)*smoothstep(.4,.8,occupied);
   behind=behind*mix(.81,1.52,occupied)+vec3(.26,.131,.042)*glow;
   // The ground floor is a lit lobby, with no residential curtains.
   if(level==0.){
     float ceiling=smoothstep(2.35,3.55,h);
     float bays=.5+.5*cos(u*1.83+horizontal*2.);
     behind=mix(vec3(.24,.21,.18),vec3(.69,.50,.30),.22+.38*bays+.38*ceiling);
     if(lobbyReady>.5 && N.z>.999){
       // A recessed foyer seen through the entry glass, with parallax.
       float recess=2.1/max(.35,incidence);
       vec2 st=vec2(.5,.46)+vec2(p.x+recess*d.x,h-1.6+recess*d.y)/9.;
       vec3 gallery=texture2D(lobbyPhoto,clamp(st,.015,.985)).rgb;
       float central=1.-smoothstep(3.,4.4,abs(p.x));
       behind=mix(behind,gallery*vec3(1.,.89,.75),central*.92);
     }
   }
   float depth=(r.y>0.?3.52-h:h)*outwards/max(.001,abs(r.y));
   vec3 slab=r.y>0.?vec3(.19,.176,.16):vec3(.48,.50,.53);
   reflected=mix(slab*(.56+.44*smoothstep(0.,2.1,depth)),reflected,smoothstep(2.04,2.11,depth));
   behind*=.60+.40*smoothstep(.0,.35,min(h,3.52-h));
   behind*=.76+.24*smoothstep(.0,.095,min(fract(pane),1.-fract(pane)));
   behind*=vec3(1.21,1.03,.86);
   c=mix(behind,reflected,fres)+reflected*.17*smoothstep(.76,1.,reflected.r);
   // Recessed rubber seal, spacer and fine highlight along the glazing bead.
   if(max(abs(N.x),abs(N.z))>.9999){
     float edge=min(min(fract(pane),1.-fract(pane))*12./7.-.041,min(h-.10,3.38-h));
     float aa=max(.001,fwidth(edge));
     float seal=1.-smoothstep(.012-aa,.012+aa,edge);
     float spacer=1.-smoothstep(.003,.003+aa,abs(edge-.021));
     float detail=1.-smoothstep(.018,.07,aa);
     c=mix(c,vec3(.039,.046,.054),seal*detail);
     c+=vec3(.25,.26,.27)*spacer*detail;
     // Shadow of the pressure plate and the second edge of the insulated unit.
     c*=1.-.26*exp(-abs(edge-.028)*28.);
     c+=vec3(.14,.155,.16)*lineAt(edge-.034,.002);
   }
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
   float ao=smoothstep(2.4,5.,length(max(abs(p.xz)-vec2(${s._Q}.,${s.NM}.),0.)));
   c=(id==2?vec3(.34,.23,.17):vec3(.59,.47,.35))*(.58+.46*ao);
   if(min(fract(p.x*.5),fract(p.z*.5))<.007)c*=.78;
 }else if(id==9){
   // Satin aluminium responds to the sky above and the dark soffit below.
   float brushed=hash(floor(vec2(u*15.,p.y*1240.)))-.5;
   vec3 env=winterLight(r);
   float strip=pow(max(0.,dot(r,normalize(vec3(.68,.24,.68)))),48.);
   c=env*(.48+.38*smoothstep(-.4,.65,r.y))+.09+strip*.41;
   c+=.18*pow(1.-incidence,3.)+brushed*.065*(1.-smoothstep(.0008,.004,fwidth(p.y)));
   c*=.81+.19*smoothstep(.03,.24,h);
 }else if(id==10){
   c=vec3(.036,.039,.043)+.04*pow(1.-incidence,3.);
 }else if(id==11){
   float rib=abs(fract(p.x*7.)-.5);
   float pool=exp(-1.6*length(vec2(mod(p.x+1.175,2.35)-1.175,min(abs(p.z-9.92),abs(p.z-14.35)))));
   c=vec3(.37,.24,.14)*(.86+.18*hash(vec2(floor(p.x*7.),1.)));
   c*=1.-.78*lineAt(rib,.06);
   c+=vec3(.57,.33,.13)*pool;
 }else if(id==8){
   c=vec3(1.,.79,.49);
 }else{
   float k=id==4?.68:id==7?.255:.095;
   c=vec3(.086,.063,.047)+vec3(.13,.08,.04)*light+winterLight(r)*k;
   float satin=.035*sin(820.*p.y+u*5.)*(1.-smoothstep(.001,.009,fwidth(p.y)));
   c+=vec3(satin+.14*pow(1.-incidence,4.));
 }
 {
   vec3 cold=c*vec3(.78,.93,1.08);
   if(id==2){
     // Recessed downlights in the shadow of each terrace.
     float radius=length(max(abs(p.xz)-vec2(12.,6.),0.));
     float along=abs(p.x)>14.6?p.z:p.x;
     float lampDist=length(vec2(mod(along+1.5,3.)-1.5,radius-3.85));
     float lightPool=exp(-lampDist*3.3);
     float slot=abs(fract(radius*8.)-.5);
     cold=vec3(.275,.258,.242)*(.58+.42*smoothstep(2.5,4.8,radius));
     cold*=1.-.39*lineAt(slot,.035);
     cold+=vec3(.42,.265,.14)*lightPool;
     cold+=vec3(.72,.61,.41)*(1.-smoothstep(.055,.078+fwidth(lampDist),lampDist));
   }
   if(id==1){
     float setback=length(max(abs(p.xz)-vec2(12.,6.),0.));
     float ao=smoothstep(2.58,4.62,setback);
     vec2 tile=fract(p.xz*vec2(.83333,1.66667));
     vec2 joint=min(tile,1.-tile);
     float grout=1.-smoothstep(.001,.009+fwidth(p.x),min(joint.x,joint.y*.5));
     float stone=hash(floor(p.xz*vec2(.83333,1.66667)));
     cold=vec3(.57,.59,.61)*(.56+.44*ao)*(.92+.11*stone-.23*grout);
     cold*=1.-.41*exp(-abs(setback-4.70)*17.);
     float along=abs(p.x)>14.6?p.z:p.x;
     cold+=vec3(.095,.062,.025)*exp(-length(vec2(mod(along+1.5,3.)-1.5,setback-3.85))*1.65);
   }
   if(id==0){
     cold+=vec3(.115,.083,.064);
     if(p.y<1.01 && p.z>10.9){
       float joint=lineAt(fract((p.x+.55)*.91)-.5,.004);
       float stepEdge=fract(p.y*5.+.001);
       float grain=hash(floor(p.xz*186.)+p.y);
       cold=vec3(.48,.47,.45)*(.89+.13*grain-.31*joint);
       if(N.y<.5)cold*=.64+.28*smoothstep(.02,.42,stepEdge);
       cold+=vec3(.18,.105,.038)*exp(-abs(abs(p.x)-5.45)*1.6);
     }
     float edge=mod(p.y-.52,4.);
     cold*=.79+.21*smoothstep(0.,.042,edge);
     cold+=.11*smoothstep(.44,.48,edge)*(1.-step(.49,edge));
   }
   if(id==5){
     float lit=hash(vec2(floor(p.y/4.),floor((u+2.)/5.)));
     cold=mix(cold,street(r),.12*(1.-smoothstep(4.,20.,p.y)));
     cold*=.85+.22*lit;
     if(lit>.82)cold+=vec3(.14,.07,.017)*(.4+.6*h/4.);
   }
   // Open sky lights the front. Recessed windows sit under the terrace slab.
   float sideLight=.79+.23*max(0.,N.z)+.09*max(0.,-N.x);
   if(id==4)cold+=vec3(.16,.17,.18);
   if(id==5)cold*=.76+.24*smoothstep(.04,1.3,3.52-h);
   if(id==3 || id==7){
     float edge=min(paneUV.x,1.-paneUV.x);
     cold+=vec3(.105,.115,.125)*lineAt(edge,.046);
     cold*=.64+.36*smoothstep(.0,.32,min(h,4.-h));
   }
   if(id==9)cold=c*vec3(.99,1.,1.02);
   if(id==11)cold=c;
   if(id<8 && id!=4)cold*=sideLight*(.64+.36*smoothstep(0.,28.,p.y));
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
}`;function p(){let e=[],t=0,o=1,a=0,i=0,r=[],s=[],n=[],c=[],f=[];return{quad:function(l,f,d,p,h,v,m){let u=n.length;for(let e of[l,f,d,p])r.push(e.x,e.y,e.z);for(let e of[h,v,v,h])s.push(e.x,e.y,e.z);n.push(m,m,m,m);for(let l=0;l<4;l++)e.push(t,o,a,i);c.push(u,u+1,u+2,u,u+2,u+3)},geometry:function(){let t=new l.LoY;t.setAttribute("position",new l.qtW(r,3)),t.setAttribute("normal",new l.qtW(s,3)),t.setAttribute("kind",new l.qtW(n,1)),t.setAttribute("assembly",new l.qtW(e,4));let o=new Float32Array(2*n.length);for(let e=0;e<o.length;e+=8)o.set([0,0,1,0,1,1,0,1],e);return t.setAttribute("uv",new l.qtW(o,2)),t.setIndex(c),t},stage:function(e,l,r,s){t=e,o=l,a=r,i=s},markFloor:function(){f.push(c.length)},starts:f}}function h(e,t,o){let a=e.index.count;if(void 0===o||o<=6)return void e.setDrawRange(0,a);let i=t[o-6],l=t[o+7]??a;e.setDrawRange(i,l-i)}let v=new l.Pq0(0,1,0),m=new l.Pq0(0,-1,0),u=[{yaw:.39,tilt:.22,r:200,y:s.Db/2-1},{yaw:.031,tilt:-.012,r:27,y:2.49},{yaw:-.392,tilt:.02,r:21,y:s.Db-29.66},{yaw:.96,tilt:.25,r:31,y:s.Db-14.85},{yaw:-.79,tilt:-.055,r:43,y:s.Db-7.5},{yaw:-.39,tilt:.345,r:143,y:17}];function x(e,t){let o,u,x=new i.JeP({canvas:e,antialias:!0,alpha:!1});x.shadowMap.enabled=!0,x.shadowMap.type=l.QP0;let y=new l.Z58,g=new l.ubm(38,1,.25,1600),b=function(e){let t,o,a,i,r,n,u,x,y,g,b,w,z,M=p(),k=p(),P=[],q=0;function W(e,t,o,a,i,r,s){let n=new l.Pq0(e-a/2,t,o-r/2),c=new l.Pq0(e+a/2,t+i,o+r/2),f=[new l.Pq0(a,0,0),new l.Pq0(0,i,0),new l.Pq0(0,0,r)];for(let e=0;e<3;e++){let t=f[e],o=f[(e+1)%3],a=t.clone().cross(o).normalize();M.quad(c,c.clone().sub(t),c.clone().sub(t).sub(o),c.clone().sub(o),a,a,s);let i=a.clone().negate();M.quad(n,n.clone().add(o),n.clone().add(o).add(t),n.clone().add(t),i,i,s)}}function R(e,t,o,a,i,r,s=!1){let n=s?new l.Pq0(0,0,i):new l.Pq0(0,i,0),c=new l.Pq0(e,t,o),f=c.clone().add(n),d=s?new l.Pq0(0,0,1):v,p=d.clone().negate(),h=new l.Pq0(1,0,0);for(let e=1;e<=16;e++){let t=2*e*Math.PI/16,o=s?new l.Pq0(Math.cos(t),Math.sin(t),0):new l.Pq0(Math.cos(t),0,-Math.sin(t)),i=c.clone().addScaledVector(h,a),v=c.clone().addScaledVector(o,a),m=i.clone().add(n),u=v.clone().add(n);M.quad(i,v,u,m,h,o,r),M.quad(m,u,f,f,d,d,r),M.quad(v,i,c,c,p,p,r),h=o}}function D(e,t,o,a,i=!1,r=s._Q,n=s.NM){let c=6===a?k:M,f=new l.Pq0(0,t,0),d=new l.Pq0(0,o,0),p=f.clone().add(d),h=new l.Pq0(r+e,t,n),u=new l.Pq0(1,0,0);for(let x=0;x<4;x++){let y=0===x||3===x?r:-r,g=x<2?-n:n;for(let r=0;r<=16;r++){let n=Math.PI/2*(x+r/16),b=new l.Pq0(Math.cos(n),0,-Math.sin(n)),w=new l.Pq0(y,t,g).addScaledVector(b,e),z=w.clone().add(d),k=h.clone().add(d);if(5===a){let e=0===r?Math.round(h.distanceTo(w)/(12/7)):1;for(let o=0;o<e;o++){let i=h.clone().lerp(w,o/e),l=h.clone().lerp(w,(o+1)/e),s=(i.x+l.x+30)/60+(0===r?o%3*.22:0);M.stage(q+2.55+s,1.65,2,t),c.quad(i,l,l.clone().add(d),i.clone().add(d),u,b,a)}M.stage(q+1.35,1.15,1,t)}else c.quad(h,w,z,k,u,b,a);if(9===a&&o>.03){let e=q===s.qX?.21:.066,t=k.clone().addScaledVector(u,-e),o=z.clone().addScaledVector(b,-e);M.quad(k,z,o,t,v,v,9),M.quad(o.clone().sub(d),t.clone().sub(d),t,o,b.clone().negate(),u.clone().negate(),9)}if(i&&(M.quad(k,z,p,p,v,v,q===s.qX?12:1),M.quad(w,h,f,f,m,m,2)),5===a||6===a){let e=5===a,i=0===r?Math.round(h.distanceTo(w)/(e?12/7:1.5)):1;if(!r||r%(e?8:4)==0)for(let a=0;a<i;a++){let l=h.clone().lerp(w,a/i),r=Math.abs(u.x)>.7,s=e?.18:.024,n=e?.082:.016;W(l.x,t,l.z,r?s:n,o,r?n:s,e?3:4)}}h=w,u=b}}}M.stage(-1,1,1,0),D(s.zI,-.26,.79,7,!0);for(let e=0;e<5;e++)W(0,.2*e,s.Wm+4.4-.55*e,16-.55*e,.2,9-.55*e,0);for(let e=0;e<=s.qX;e++){M.markFloor(),k.markFloor();let t=s.tf+e*s.OP,o=s.zI;if(q=e,M.stage(e+.35,1.05,0,t),D(o,t-.48,e===s.qX?.72:.48,0,!0),D(o+.012,t-.446,.031,10),D(o+.017,t-.412,.012,9),D(o+.009,t-.043,.036,7),e===s.qX)break;for(let a of(P.push(new l.NRn(new l.Pq0(-s._Q-o,t-.48,-s.NM-o),new l.Pq0(s._Q+o,t+3.52,s.NM+o))),M.stage(e+.8,.75,1,t),W(0,t,0,9.5,3.54,5.3,7),[-11,-5.5,5.5,11]))for(let e of[-1,1])W(a,t,e*(s.Wm-1.8),.44,3.54,.44,0);if(D(2.6,t,3.52,5),D(2.71,t,.1,3),D(2.72,t+3.38,.14,3),D(2.73,t+3.39,.025,4),e){for(let o of(M.stage(e+2.9,1.15,1,t),[-1,1])){let e=30/7*o;for(let o of[-1,1])W(e+.776*o,t+.1,s.Wm+.04,.07,3.28,.086,3),W(e+.74*o,t+.1,s.Wm+.076,.009,3.28,.012,4),W(e,t+(o<0?.11:3.3),s.Wm+.04,1.5,.078,.09,3);for(let a of(W(e,t+.09,s.Wm+.09,1.63,.029,.14,7),[.35,1.78,3.01]))W(e+.796*o,t+a,s.Wm+.096,.032,.135,.032,4)}for(let e of[-1,1]){let o=e*(30/7-.776);for(let a of(W(o,t+1.02,s.Wm+.086,.052,.39,.009,9),W(o,t+1.043,s.Wm+.092,.039,.344,.008,10),W(o-.012*e,t+1.066,s.Wm+.097,.011,.3,.013,7),[.35,1.78,3.01])){let o=e*(30/7+.796);for(let e of[0,.072])W(o,t+a+e,s.Wm+.113,.033,.062,.015,9);W(o,t+a+.063,s.Wm+.114,.032,.008,.015,10)}}M.stage(e+5.65,1.1,1,t),k.stage(e+5.65,1.1,1,t),D(o-.16,t,1.14,6),D(o-.124,t,.104,7),D(o-.12,t+.091,.009,9),D(o-.143,t+.104,.012,10),D(o-.144,t+1.098,.014,10),D(o-.127,t+1.112,.042,9),D(o-.126,t+1.154,.005,4);for(let e=-7;e<=7;e++){let a=1.5*e;for(let e of(W(a,t+.008,s.NM+o-.119,.108,.13,.023,9),[-1,1]))W(a+.031*e,t+.055,s.NM+o-.106,.012,.012,.005,10)}}for(let o of(M.stage(e+1.35,1.15,1,t),[-1,1]))for(let e of[-1,1])W(6.86*o,t,e*(s.Wm+.14),.27,3.52,.36,3),W(6.86*o,t,e*(s.Wm+.14),.19,3.52,.39,7)}let N=s.tf+s.qX*s.OP+.24;M.stage(s.qX+1.4,1.4,1,N),D(s.zI-.025,N,.145,9),D(1.25,N,1.08,7,!0,4.2,1.7);for(let e=0;e<5;e++)D(1.28,N+.1+.19*e,.044,4,!1,4.2,1.7);for(let e of(D(1.3,N+1.04,.074,9,!1,4.2,1.7),[-1,1]))W(2.7*e,N+1.08,0,2.1,.09,1.38,7),W(2.7*e,N+1.17,0,1.96,.027,1.24,12);for(let e of(M.stage(2.5,1.5,1,s.tf),W(0,4.27,s.Wm+3.3,12,.24,7,3),W(0,4.26,s.Wm+6.81,12,.049,.04,8),W(0,4.236,s.Wm+3.3,11.88,.032,6.85,11),[-4.6,-2.35,0,2.35,4.6]))for(let t of[1.32,5.75])R(e,4.215,s.Wm+t,.131,.027,10),R(e,4.211,s.Wm+t,.088,.007,8);for(let e=0;e<5;e++){let t=s.Wm+8.9-.55*e;W(0,.2*e+.161,t+.004,15.68-.55*e,.027,.014,10),W(0,.2*e+.19,t+.009,15.81-.55*e,.01,.024,9)}for(let e of[-1,1]){W(5.45*e,1,s.Wm+6.35,.18,3.3,.18,7),W(1.72*e,1,s.Wm+.25,.13,3.26,.36,3);let t=.855*e;for(let e of[-1,1])W(t+.77*e,1.02,s.Wm+.13,.078,2.7,.12,3);for(let e of[1.01,3.62])W(t,e,s.Wm+.13,1.6,.105,.12,3);for(let o of(W(t,1.035,s.Wm+.196,1.45,.17,.014,7),W(t+.46*e,3.6,s.Wm+.23,.39,.085,.09,7),R(.26*e,1.58,s.Wm+.32,.024,1.46,9),W(.085*e,1.13,s.Wm+.192,.011,2.47,.012,10),W(.086*e,2.09,s.Wm+.206,.052,.208,.016,9),e>0&&(R(.086*e,2.204,s.Wm+.213,.018,.009,10,!0),R(.086*e,2.204,s.Wm+.222,.014,.004,9,!0),W(.086*e,2.194,s.Wm+.227,.004,.018,.002,10)),[1.69,2.91]))R(.26*e,o,s.Wm+.002,.049,.012,10,!0),R(.26*e,o,s.Wm+.014,.043,.027,9,!0),R(.26*e,o,s.Wm+.041,.019,.28,9,!0),R(.26*e,o,s.Wm+.27,.021,.022,7,!0);for(let t of[1.32,2.4,3.39])W(1.65*e,t,s.Wm+.22,.052,.164,.05,4)}for(let e of(W(0,3.73,s.Wm+.2,3.5,.1,.25,3),M.stage(1.5,1,1,0),[-1,1])){for(let t=0;t<5;t++)W(e*(7.95-.275*t),.205+.2*t,s.Wm+4.4-.55*t,.05,.03,9-.55*t,8);for(let t=0;t<4;t++){let o=20+3.4*t;W(5.6*e,0,o,.14,.81,.14,3),W(5.6*e,.81,o,.15,.07,.15,8)}}let S=(o=(t=new l.Tap).load("/tower/forecourt.jpg",e),(a=t.load("/tower/district.webp",e)).wrapS=l.GJx,i=t.load("/tower/aerial-small.webp",e),r=t.load("/tower/materials-small.webp",e),n=t.load("/tower/rooms.webp",e),x={forecourt:{value:o},site:{value:u=t.load("/tower/site-small.webp",e)},siteMix:{value:1},siteFrame:{value:[0,0,1,1]},viewport:{value:[1,1]},build:{value:0},aerial:{value:i},district:{value:a},localMap:{value:r},localReady:{value:0},materials:{value:r},rooms:{value:n},lobbyPhoto:{value:n},lobbyReady:{value:0},opening:{value:[0,0,0,0]}},y=!1,g=[],b=new l.BKk({uniforms:x,vertexShader:f,fragmentShader:d}),w=new l.BKk({uniforms:x,vertexShader:f,fragmentShader:d,transparent:!0,side:l.$EB,depthWrite:!1}),{facade:b,rails:w,sky:z=new l.BKk({uniforms:x,side:l.hsX,depthWrite:!1,vertexShader:`varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:c+`
 varying vec3 ray;
 void main(){
   vec3 bg=siteMix>=1.?winterBackdrop(ray):skyView(normalize(ray));
   if(siteMix>0. && siteMix<1.) bg=mix(bg,winterBackdrop(ray),siteMix);
   gl_FragColor=vec4(bg,1.);
 }`}),prepareTour:function(){if(!y&&!g.length)for(let o of["materials","aerial","site","district","rooms","localMap","lobbyPhoto"]){let a="localMap"===o?"/tower/mogilev.jpg":"lobbyPhoto"===o?"/tower/photos/gallery.jpg":"/tower/"+o+".jpg",i=t.load(a,t=>{y||("district"===o&&(t.wrapS=l.GJx),"localMap"===o&&(x.localReady.value=1),"lobbyPhoto"===o&&(x.lobbyReady.value=1),t.anisotropy=8,x[o].value=t,e())});g.push(i)}},dispose(){y=!0,g.forEach(e=>e.dispose()),o.dispose(),u.dispose(),i.dispose(),a.dispose(),r.dispose(),n.dispose(),b.dispose(),w.dispose(),z.dispose()}}),C=new l.eaF(M.geometry(),S.facade),V=new l.eaF(k.geometry(),S.rails),_=M.starts,j=k.starts;return{floors:P,facade:C,glassRails:V,focus(e){h(C.geometry,_,e),h(V.geometry,j,e)},sky:S.sky,prepareTour:S.prepareTour,dispose:S.dispose}}(t),{floors:w,facade:z,glassRails:M}=b,k=z.material.uniforms,P=function(e){let t=[],o=[],a=[],i=2772,r=()=>(i=16807*i%0x7fffffff)/0x7fffffff;function c(e,i,r,s,n,f,d,p=0,h=0,v=0){let m=new l.kn4().makeRotationY(h);v&&m.multiply(new l.kn4().makeRotationZ(v)),m.multiply(new l.kn4().makeScale(s,n,f)),t.push(m.setPosition(e,i+n/2,r)),o.push(d,p,s,f),a.push(e,r)}let f=document.createElement("canvas");f.width=f.height=1536;let d=f.getContext("2d");function p(e,t,o,a,i=.46){if(!(Math.abs(e)>156||Math.abs(t)>156)){if(d.fillStyle="rgba(0,0,0,"+i+")",o<4&&a<4){d.shadowBlur=6,d.fillRect(e-o/2,t-a/2,o,a);return}for(let i of[.22,.65,1.35])d.shadowColor="rgba(0,0,0,.68)",d.shadowBlur=6*i,d.fillRect(e-o/2,t-a/2,o,a)}}function h(e,t,o,i,l,s){p(e,t,o,l);let n=a.length;if(c(e,0,t,o,i,l,1,s),c(e,i,t,o+.4,.39,l+.4,2),i>12&&170>Math.hypot(e,t)){for(let a of[-1,1])c(e+a*(o/2-.12),i+.38,t,.24,.31,l,3),c(e,i+.38,t+a*(l/2-.12),o,.31,.24,3);for(let a=0;a<7;a++)c(e+(r()-.5)*o*.82,i+.38,t+(r()-.5)*l*.82,.64,.44+r(),.68,3);c(e-.23*o,i+.39,t,4,1.6,4,3),c(e+.24*o,i+.39,t,3,1.2,3,3)}for(let o=n;o<a.length;o+=2)a[o]=e,a[o+1]=t}function v(e,t,o){p(e,t,.22*o,.21*o,.19),c(e,0,t,o*(.51+.19*r()),o,.018,4,r())}for(let e of(d.fillStyle="#fff",d.fillRect(0,0,f.width,f.height),d.translate(768,768),d.scale(4.8,4.8),p(0,0,31,20),c(0,-.52,0,2100,.5,2100,0),[-1,1])){for(let t=0;t<6;t++)c(e*(7+5*t),0,32,5,2.1,.08,5);for(let t=0;t<13;t++)c(34.5*e,0,30-5*t,.08,2.1,5,5)}for(let e=0;e<14;e++)c(-32.5+5*e,0,-32,5,2.1,.08,5);for(let[e,t]of(h(67,-29,15,32,63,0),h(40,-53,39,32,15,0),h(-69,4,17,17,54,2),h(-19,105,66,26,15,3),h(-89,72,64,7,22,4),h(-14,-119,74,9,21,4),[[-44,-58],[-26,-71],[-6,-62]])){h(e,t,11,4.4,10,5);let o=a.length;for(let o of[-1,1])c(e+2.88*o,5.56,t,6.6,.24,10.8,2,0,0,-(.45*o));for(let o=0;o<14;o++)c(e,4.4+.19*o,t,11-.77*o,.19,10,3);c(e+2,5.8,t-2,.62,1.98,.65,3);for(let i=o;i<a.length;i+=2)a[i]=e,a[i+1]=t}for(let e of[-53,-35,-16,5])c(e,0,-69,.14,1.72,40,7),c(e+6,0,-85,12,1.65,.14,7),h(e+4,-77+5*r(),6,2.7,4,5);function m(e,t,o){let a=Math.floor(6*r()),i=4.2+.65*r();function l(a,i,l,r,s,n,f){c(e+a*Math.cos(o)+l*Math.sin(o),i,t+l*Math.cos(o)-a*Math.sin(o),r,s,n,6,f,o)}let s=Math.abs(o)>1;for(let o of(p(e,t,s?i:1.9,s?1.9:i,.58),l(0,.22,0,1.82,.66,i,a),l(0,.88,-.14,1.64,.52,2.77,6),l(0,1.39,-.14,1.54,.085,2.54,a),[-1,1]))for(let e of(l(.82*o,.88,-.26,.05,.52,.11,7),l(.94*o,1.03,1,.2,.1,.18,a),[-1,1]))l(.84*o,.02,1.36*e,.23,.54,.6,7),l(.62*o,.57,.5*i*e,.45,.16,.045,e<0?8:9)}for(let e=0;e<17;e++)7===e||8===e||.24>r()||m(53,-40+3.15*e,Math.PI/2+.08*r());for(let e=0;e<16;e++)8===e||7===e||.36>r()||m(-26+3.35*e,53,.17*r());for(let e of[-36,36])for(let t of[-32,-8,16,36])for(let o of(c(e,0,t,.19,8.5,.19,7),[-1,1]))c(e+.82*o,8.74,t,1.85,.085,.085,7,0,0,.34*o),c(e+1.73*o,9.01,t,.65,.14,.24,7);for(let e=0;e<=4;e++){let t=-35+17.5*e;if(c(t,0,35,.23,7.2,.23,7),4===e)break;for(let e=0;e<6;e++){let o=(e+.5)/6;c(t+17.5*o,6.95-1.6*o*(1-o),35,2.94,.035,.035,7,0,0,(3.2*o-1.6)/17.5)}}let u=document.createElement("canvas");u.width=u.height=768;let x=u.getContext("2d");x.lineCap="round";for(let e=0;e<9;e++)!function e(t,o,a,i,l){let s=t+Math.sin(a)*i,n=o-Math.cos(a)*i;if(x.lineWidth=Math.max(.82,l*l*.17),x.beginPath(),x.moveTo(t,o),x.lineTo(s,n),x.stroke(),l>0){let t=.19+.28*r();e(s,n,(a*=.77)+t,i*(.63+.2*r()),l-1),e(s,n,a-t,i*(.64+.16*r()),l-1),l%3==0&&e(s,n,.73*a,.79*i,l-1)}}(384,548-139*r(),(e-4)*.29,79+50*r(),7);function y(e,t,o){p(e,t,.22*o,.24*o,.39),c(e,0,t,.025*o,.42*o,.025*o,7),c(e,0,t,o*(.86+.3*r()),o,.015,8,r())}for(let[t,o]of(x.fillRect(377,409,14,359),e.branches={value:new l.GOR(u)},[[-30,-47],[-14,-51],[6,-58],[-55,-14],[-54,12],[-59,33],[-31,54],[30,55],[51,25],[50,-43],[-38,74],[31,-81]]))y(t,o,8+5*r());for(let e=0;e<19;e++)y(-52+61*r(),-50-33*r(),4+8*r());for(let e=0;e<8;e++)v(-55+4*r(),-41+69*r(),5+7*r());for(let e of[-1,1]){for(let t=0;t<5;t++)y(e*(26+5*r()),-25+10*t+4*r(),3+4*r());for(let t=0;t<5;t++)v(e*(13+3*t),24+2*r(),1.8+2*r())}h(130,-48,14,24,55,2),h(109,76,45,18,16,3),h(-128,12,16,14,62,2),h(-93,114,52,16,15,3),h(84,-123,64,23,14,1);for(let e=0;e<20;e++){let t=.31416*e,o=206+66*r(),a=e%2?15:49;h(Math.cos(t)*o,Math.sin(t)*o,a,16+16*r(),64-a,e%3+1)}for(let e=0;e<34;e++){let t=2*Math.PI*e/34,o=334+65*r(),a=e%3?58:16;h(Math.cos(t)*o,Math.sin(t)*o,a,18+24*r(),74-a,1+e%3)}for(let e=0;e<155;e++){let e=r()*Math.PI*2,t=92+198*r(),o=Math.sin(e)*t,a=Math.cos(e)*t;60>Math.abs(o)&&126>Math.abs(a)||c(o,0,a,9,7+10*r(),.016,8,0,e)}for(let e=0;e<110;e++){let e=r()*Math.PI*2,t=92+112*r();v(Math.sin(e)*t,Math.cos(e)*t,4+9*r())}e.lotShade={value:new l.GOR(f)};let g=new l.iNn;g.setAttribute("part",new l.uWO(new Float32Array(o),4)),g.setAttribute("lotCenter",new l.uWO(new Float32Array(a),2));let b=new l.ZLX(g,new l.BKk({uniforms:e,vertexShader:`
    attribute vec2 lotCenter;
    attribute vec4 part;
    flat varying vec4 info;
    varying vec3 pos,n;
    varying vec2 st;
    varying float overhead;
    varying vec2 crown;
    void main(){
      pos=(instanceMatrix*vec4(position,1.)).xyz;
      n=normal;
      st=uv;
      info=part;
      overhead=0.;
      crown=vec2(0.);
      if(part.x==4. || part.x==8.){
        // One camera-facing crown per tree. Discard the unused box faces
        // before rasterisation, and flatten the crown towards the plan view.
        if(normal.z<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec3 base=instanceMatrix[3].xyz;
        vec3 eye=normalize(cameraPosition-base);
        vec3 right=vec3(eye.z,0.,-eye.x);
        right=length(right)>.001?normalize(right):vec3(1.,0.,0.);
        float height=length(instanceMatrix[1].xyz);
        overhead=smoothstep(.35,.91,eye.y);
        vec3 upright=normalize(mix(vec3(0.,1.,0.),cross(eye,right),overhead));
        pos=base+right*position.x*part.z+upright*position.y*mix(height,part.z,overhead);
        // Keep the plan silhouette oriented to the street, even above a tree.
        vec2 q=(pos.xz-base.xz)/part.z;
        float phase=part.y*6.283;
        crown=mat2(cos(phase),sin(phase),-sin(phase),cos(phase))*q;
      }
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
    flat varying vec4 info;
    varying vec3 pos,n;
    varying vec2 st;
    varying float overhead;
    varying vec2 crown;
    ${n}
    uniform sampler2D lotShade;
    uniform sampler2D branches;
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
        vec2 path=abs(p);
        vec2 mapUV=vec2(.489,.512)+vec2(p.x,-p.y)/410.;
        vec3 districtSnow=texture2D(aerial,1.-abs(mod(mapUV,2.)-1.)).rgb;
        float outer=smoothstep(56.,84.,max(path.x,path.y)+grit*2.);
        c=mix(c,districtSnow*1.12,outer);
        // Slush and wheel ruts align with the nearby street network.
        float sideRoad=abs(path.x-45.);
        if(p.x<0.)sideRoad=max(sideRoad,-p.y-41.);
        float alley=max(abs(p.y+42.),max(-45.-p.x,p.x-44.));
        sideRoad=min(sideRoad,alley+.9);
        float frontRoad=abs(p.y-44.);
        float road=min(sideRoad,frontRoad);
        float lane=road+grit*.7;
        float along=sideRoad<frontRoad?p.y:p.x;
        float trail=abs(mod(road+.14*sin(along*.33),3.35)-1.68);
        vec2 wetUV=1.-abs(mod(vec2(along*.13,road*.27)+grit*.04,2.)-1.);
        vec3 wet=localReady>.5?frame(3.,wetUV):vec3(.39);
        vec3 asphalt=mix(vec3(.30,.305,.32),wet,.32)*(.88+.21*grit);
        asphalt*=.82+.18*smoothstep(.03,.38,abs(trail-.75));
        asphalt+=.16*smoothstep(2.6,4.8,lane);
        float parking=max(abs(p.x-53.)-3.1,abs(p.y+16.)-28.);
        parking=min(parking,max(abs(p.y-53.)-3.0,path.x-29.));
        c=mix(c,mix(asphalt,vec3(.68,.70,.74),.38),1.-smoothstep(-.4,.4,parking+grit*.4));
        c=mix(c,asphalt,(1.-smoothstep(3.65,5.,lane))*(1.-smoothstep(73.,87.,abs(along))));
        float pavement=min(abs(p.y-36.9),abs(path.x-38.));
        c=mix(c,mix(asphalt,vec3(.72,.74,.78),.56),.8*(1.-smoothstep(1.05,1.6,pavement+grit*.2))*(1.-outer));
        if(path.x<5.55 && p.y>9. && p.y<42.){
          float joint=min(fract(p.x*.62),fract(p.y*1.35));
          c=mix(vec3(.39,.405,.42)*(.91+.14*grit)*(.84+.16*smoothstep(0.,.04,joint)),c,smoothstep(4.,5.55,path.x+.43*grit));
        }
        // Dirty snow piles along the hoarding and melt around the older yards.
        float yard=smoothstep(32.,39.,-p.y)*(1.-smoothstep(10.,21.,p.x))*(1.-outer);
        float verge=1.-smoothstep(.2,2.7,abs(max(path.x-33.,path.y-30.5)));
        float patches=noise(p*.46)+.34*noise(p*2.7)+.21*noise(p*9.);
        c=mix(c,wet,.43*smoothstep(.71,1.3,patches)*max(yard,verge));
        c*=1.-.1*verge*grit;
        float packedSnow=smoothstep(.81,1.52,patches+.17*grit);
        c*=1.-.145*packedSnow*(1.-outer);
        // Patchy snow and narrow tracks leading round the tower.
        vec2 loop=abs(path-vec2(21.,16.));
        float trailEdge=path.x-21.>path.y-16.?loop.x:loop.y;
        float tracks=1.-smoothstep(.62,1.31,trailEdge+grit*.33);
        c=mix(c,wet*.85,.48*tracks*(.45+packedSnow));
        vec2 gap=max(path-vec2(${s._Q+4.2},${s.NM+4.6}),0.);
        c*=.47+.53*smoothstep(0.,9.,length(gap));
        float fence=abs(max(path.x-34.5,path.y-32.));
        if(p.y<30.||path.x>4.5)c*=.65+.35*smoothstep(0.,1.9,fence);
        if(max(path.x,path.y)<158.)c*=.42+.58*texture2D(lotShade,vec2(.5)+vec2(p.x,-p.y)/320.).r;
      }else if(kind==1){
        float width=abs(n.x)>.5?info.w:info.z;
        float repeatCount=max(1.,floor(width/(info.y==5.?10.:23.)+.5));
        vec2 uv=vec2(fract(st.x*repeatCount),st.y);
        if(info.y==1.)uv.x=.088+.9*uv.x-.08*uv.y+.065*uv.y*uv.x;
        if(info.y==0.)uv.x=.01+.93*uv.x+.052*uv.y;
        c=photo(info.y,uv);
        if(localReady>.5){
          if(info.y==0.){
            c=glazedBlock(width,st);
          }else if(info.y==2. && width<22.){
            c=frame(2.,vec2(.02+.94*st.x,.16+.83*st.y));
          }else if(info.y==5. && abs(n.z)>.5){
            c=frame(5.,vec2(.08+.89*st.x,.025+.408*st.y));
          }
        }
        c*=.91+.105*n.x+.055*n.z;
        c*=.65+.35*smoothstep(0.,2.,pos.y);
        c*=.78+.22*smoothstep(.0,.033,1.-st.y);
      }else if(kind==2 || kind==3){
        c=n.y>.5?vec3(.79,.83,.88)*(.91+.1*noise(pos.xz*.52)):vec3(.345,.36,.38);
        if(kind==3 && pos.y<8. && abs(n.z)>.5 && localReady>.5)
          c=frame(5.,vec2(.55+fract((pos.x+5.5)/11.)*.05,.44+.5*clamp((pos.y-4.4)/2.68,0.,1.)));
      }else if(kind==6){
        float paint=info.y;
        c=paint<1.?vec3(.12,.14,.17):paint<2.?vec3(.69,.7,.72):paint<3.?vec3(.29,.32,.35):paint<4.?vec3(.4,.13,.12):paint<5.?vec3(.16,.19,.23):vec3(.52,.55,.57);
        c*=.78+.32*n.y+.09*n.x;
        if(paint==6.)c=vec3(.13,.17,.21)+.16*st.y;
        if(paint==7.)c=vec3(.094,.10,.11);
        if(paint==8.)c=vec3(.49,.065,.037);
        if(paint==9.)c=vec3(.78,.78,.72);
      }else if(kind==7){
        c=vec3(.156,.151,.158)+.046*noise(pos.xy*4.);
      }else if(kind==4){
        vec2 uv=vec2(.5-.49*abs(2.*st.x-1.),st.y);
        uv.x=.89-uv.x;
        c=photo(6.,uv);
        float radius=.39*sqrt(max(0.,1.-pow(abs(st.y-.45)*1.8,2.)))*(.95-.38*st.y);
        radius=mix(radius,sqrt(max(0.,.20-(st.y-.5)*(st.y-.5))),overhead);
        if(c.r>.49 || abs(st.x-.5)>radius+hash(floor(st*95.))*.06 || st.y<.03+.06*hash(floor(st*49.)))discard;
        c=mix(c,vec3(.38,.42,.45),.10+.12*info.y);
      }else if(kind==8){
        float opacity=texture2D(branches,st).a;
        if(overhead>0.){
          vec2 q=crown*vec2(.91+.24*info.y,1.14-.21*info.y);
          float plan=0.;
          float edge=length(q)+.12*(noise(q*9.+info.y)-.5);
          for(int i=0;i<3;i++){
            vec2 samplePoint=vec2(.48,.33)+q*(.93+.09*float(i));
            plan=max(plan,texture2D(branches,samplePoint).a);
            q=mat2(-.5,.866,-.866,-.5)*q;
          }
          opacity=mix(opacity,plan*(1.-smoothstep(.25,.43,edge)),overhead);
        }
        if(opacity<.085)discard;
        c=mix(vec3(.57,.60,.63),vec3(.14,.135,.13),smoothstep(.08,.70,opacity));
      }else if(kind==5){
        float u=st.x;
        vec2 px=vec2(375.+u*822.,mix(1108.,677.,st.y)+sin(u*3.14159)*10.);
        c=texture2D(site,vec2(px.x/1900.,1.-px.y/1150.)).rgb;
        if(localReady>.5)c=frame(4.,vec2(.015+.97*st.x,.055+.93*st.y));
        if(st.x<.009||st.y<.032)c=vec3(.25,.22,.21);
        if(st.y>.98||n.y>.5)c=vec3(.88,.9,.95);
      }else c=n.y>.5?vec3(.83,.86,.92):vec3(.32,.33,.36);
      float haze=.32*smoothstep(38.,320.,dist);
      if(kind==8)haze+=.07;
      haze=mix(haze,1.,smoothstep(123.,510.,length(pos.xz)));
      c=mix(c,vec3(.71,.76,.81),haze);
      if(kind==0 && dist>160.){
        vec3 ray=normalize(pos-cameraPosition);
        vec3 distant=distantView(ray);
        c=mix(c,distant,smoothstep(160.,630.,dist));
      }
      gl_FragColor=vec4(c,1.);
    }`}),t.length);return t.forEach((e,t)=>b.setMatrixAt(t,e)),b}(k),q=new l.tBo,W=new l.eaF(new l.Gu$(1200,32,20),b.sky);for(let e of(W.frustumCulled=!1,W.renderOrder=10,g.layers.enable(1),[P,z,M]))e.layers.set(1);y.add(W,P,z,M);let R=!1,D=new l.Tap().load("/tower/district.webp",e=>{R||(e.mapping=l.wfO,e.colorSpace=l.er$,y.environment=e,y.environmentIntensity=1.05,t())});function N(){return o||((o=(0,r.makeInterior)(t)).root.visible=!1,y.add(o.root)),o}let S=null,C=0,V=new ResizeObserver(()=>{S&&!R&&(C=S.offsetTop,t())}),_=-1,j=0,A=0;return{render:function(t,i,l,r,n,c,f){let d=e.clientWidth,p=e.clientHeight;if(!d||!p)return;let h=n<1||!!l,v=h?f?1:2:0,m=j!==d||A!==p;if(m||v!==_){j=d,A=p,_=v;let e=1===v?Math.min(window.devicePixelRatio,1.5,1920/j,Math.sqrt(19e5/(j*A))):h?Math.min(Math.max(1.5,window.devicePixelRatio),2.5,3840/j,Math.sqrt(6e6/(j*A))):Math.min(Math.max(1.2,window.devicePixelRatio),2,3e3/j,Math.sqrt(4e6/(j*A)));x.getPixelRatio()!==e&&x.setPixelRatio(e),m&&x.setSize(j,A,!1)}g.zoom=c,k.build.value=(0,s.Et)(i),k.opening.value[3]=0,z.visible=M.visible=!0,o&&(o.root.visible=!1),g.near=.25;let u=j<=740&&j>=A,w=j<=740&&!u,q=w?e.previousElementSibling:null;(q!==S||m)&&(V.disconnect(),(S=q instanceof HTMLElement&&q.matches(".panorama-copy")?q:null)&&(C=S.offsetTop,V.observe(S)));let W=(0,s.Lf)(i,j/A,w,u,A,C),R=w?.5:u?.8:.69;k.siteMix.value=n,k.siteFrame.value=[R,W.ground,W.strip*j/A,W.strip],k.viewport.value=[e.width,e.height],P.visible=n<1,g.fov=38+(W.fov-38)*n;let D=Math.max(t.y<10?27:s.ir,t.r*Math.max(1,.51*A/j*(1-n)));g.near=Math.min(3,Math.max(.25,(D-48)*.028));let F=t.y,I=Math.min(Math.acos(Math.min(1,(F<10?25:18)/D)),Math.max(t.tilt,Math.asin(Math.max(-1,(1.7-F)/D))));function T(e,t,o,a){let i=(0,s.lG)(o,-t),l=g.zoom*Math.tan(i)/(2*Math.tan(g.fov*Math.PI/360));g.rotation.set(t+i,e,0,"YXZ"),g.setViewOffset(j,A,j*(.5-R)*a,A*(l-W.shift*a),j,A)}if(l){let e=Math.min(s.qX-1,Math.max(0,Math.floor((t.y-s.tf)/s.OP))),o=s.tf+s.OP*e,i=6/7,n=(0,a.zR)(r,t,D,I,0,s.Wm,i,o+1.6,l),c=N();c.root.position.y!==o&&(c.root.position.set(i-.745,o,s.Wm-8.2),c.sun.shadow.needsUpdate=!0),b.focus(n.reveal>0?e:void 0),c.root.visible=n.reveal>0;let f=Math.max(0,Math.min(1,(n.gap+.2)/1.8));c.entryGlass.opacity=(.85-.752*n.reveal)*f*f*(3-2*f),z.visible=M.visible=n.gap>.05,k.opening.value=[i,o+1.6,s.Wm,n.reveal],g.fov=38+((j<A?80:62)-38)*n.lens,g.near=.04,g.position.set(n.x,n.y,n.z),T(n.yaw,n.tilt,s.Wm+n.gap,0),x.render(y,g);return}b.focus(),g.position.set(0+Math.sin(t.yaw)*D*Math.cos(I),F+D*Math.sin(I),Math.cos(t.yaw)*D*Math.cos(I)),T(t.yaw,-I,D,n),x.render(y,g)},prepareGallery:function(){b.prepareTour(),o||void 0!==u||(u=window.setTimeout(()=>{if(u=void 0,R||o)return;let e=N();e.root.visible=!0,x.compileAsync(y,g).catch(()=>{}),e.root.visible=!1},0))},pick:function(t){let o=e.getBoundingClientRect();q.setFromCamera(new l.I9Y(2*(t.clientX-o.left)/o.width-1,1-2*(t.clientY-o.top)/o.height),g);let a=1/0,i=-1,r=new l.Pq0;return w.forEach((e,t)=>{if(!q.ray.intersectBox(e,r))return;let o=g.position.distanceToSquared(r);o<a&&(a=o,i=t)}),i<0?null:{floor:i+1,y:w[i].getCenter(r).y}},dispose(){R=!0,V.disconnect(),window.clearTimeout(u),z.geometry.dispose(),M.geometry.dispose(),b.dispose(),D.dispose(),o?.dispose(),P.dispose(),W.geometry.dispose(),k.lotShade.value.dispose(),k.branches.value.dispose(),P.material.dispose(),P.geometry.dispose(),x.dispose()}}}}}]);