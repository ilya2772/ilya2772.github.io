"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[362],{362:(e,t,o)=>{o.r(t),o.d(t,{createScene:()=>l,views:()=>r});var i=o(2527),a=o(280),s=o(4936);let n=`
uniform sampler2D sunset;
uniform bool sunsetReady;
uniform bool indoor;
// Wrap the photograph around the camera. Compress the foreground at steep angles.
vec3 skyline(vec3 d){
  float azimuth=atan(d.x,-d.z);
  float u=1.-abs(mod((indoor?.505:.704)+azimuth/3.14159265,2.)-1.);
  float elevation=asin(clamp(d.y,-1.,1.));
  if(!indoor) elevation+=.11*smoothstep(30.,100.,cameraPosition.y);
  float v=.218+elevation*.57;
  if(elevation<0.)v=.218+.217*tanh(elevation*2.63);
  vec3 color=texture2D(sunset,vec2(u,v)).rgb;
  return mix(vec3(.18,.21,.25),color,smoothstep(-.65,-.23,elevation));
}
float hash(vec2 p) {
  vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.x+v.y)*v.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
vec3 sky(vec3 d){
  float y=max(0.,d.y);
  float glow=pow(max(0.,dot(d,normalize(vec3(.16,.045,-1.)))),12.);
  vec3 warm=mix(vec3(.78,.76,.76),vec3(1.,.76,.49),glow);
  vec3 c=mix(warm,vec3(.22,.39,.57),1.-exp(-y*5.));
  vec2 p=d.xz/(y+.09)*vec2(2.2,5.);
  float clouds=noise(p)*.57+noise(p*2.5)*.28+noise(p*6.)*.15;
  c+=smoothstep(.48,.84,clouds)*vec3(.25,.2,.17)*smoothstep(0.,.11,y);
  c+=glow*vec3(.36,.22,.11)*exp(-9.*y);
  return c;
}
`,r=[{yaw:.67,tilt:-.24,r:175,y:47},{yaw:.11,tilt:.035,r:37,y:4.65},{yaw:.48,tilt:.06,r:39,y:34},{yaw:.87,tilt:.29,r:58,y:80},{yaw:-.59,tilt:-.12,r:43,y:82}];function l(e,t){let o,r=new i.JeP({canvas:e,antialias:!0,alpha:!1});r.shadowMap.enabled=!0,r.shadowMap.type=a.QP0;let l=new a.Z58,c=new a.ubm(38,1,.25,1600),{mesh:f,floors:p,foliage:d}=function(){let e=[],t=[],o=[],i=127,s=()=>(i=16807*i%0x7fffffff)/0x7fffffff,r=[0,0,0,-1];function l(i,s,n,c,f,p,d,m=0,v=r){e.push(new a.kn4().makeScale(c,f,p).setPosition(i,s,n)),t.push((d>>16)/255,(d>>8&255)/255,(255&d)/255,m),o.push(...v)}let c=[],f=[],p=[];function d(e,t,o,i,s=r){for(let n=0;n<13;n++){let r=2.4*n+e,l=n/13,d=i*(.54+.19*Math.sin(n+o));c.push(new a.kn4().makeScale(d,1.25*d,d).setPosition(e+i*Math.sin(r)*.56,t+(l-.4)*i,o+i*Math.cos(r)*.56)),f.push(.21+.11*l,.32+.14*l,.22+.04*l,6),p.push(...s)}}for(let e of(l(0,-.35,0,70,.7,60,8947848,5),l(0,-29,0,68,57,58,3490642,4),[-1,1]))for(let t=-16;t<=16;t++)if(l(2*t,.42,29.6*e,1.98,.84,.16,4215387),l(2*t,.87,29.6*e,2,.06,.22,0xd3cbbc),l(34.7*e,.45,1.78*t,.24,.9,1.8,3752263),Math.abs(t)>4||e<0){let o=1.7*s()+.8;d(2*t,.75*o,27*e,o)}for(let e of[-1,1]){for(let t=-3;t<=3;t++){l(21*e,.48,8*t,.18,.96,.18,2439498),l(21*e,.98,8*t,.19,.16,.19,0xffdb9c,3);let o=27*e,i=8*t;l(o,.42,i,5,.84,6,7566710),l(o,.88,i,4.7,.1,5.7,3230018);for(let e=0;e<5;e++){let e=o+3*s()-1.5,t=i+4*s()-2,a=1+2.2*s();l(e,1+a/2,t,.19,a,.19,5457470),d(e,1+a,t,1.05+.65*s())}}for(let t=0;t<5;t++)1===e&&l(0,.1+.2*t,13-.55*t,16-.55*t,.2,9-.55*t,0xc0bcb2,9),l(e*(7.95-.275*t),.205+.2*t,13-.55*t,.05,.03,9-.55*t,0xffdb9c,3)}let m=[];for(let e=0;e<26;e++){let t=e<2?38:e<13?26:e<21?22:16,o=e<2?26:e<13?20:e<21?18:14,i=e<13?0:e<21?-2:-5,n=e<13?0:-1,c=3.55*e+1,f=0===e?-.2:.022*e;m.push(new a.NRn(new a.Pq0(i-t/2,c,n-o/2),new a.Pq0(i+t/2,c+3.55,n+o/2)));let p=0===e?r:[0,14,0,f],h=[1,12,20,25].includes(e);for(let a of(l(i,c-(0===e?.52:.16),n,t+.45,0===e?1.04:.32,o+.45,2439498,0,p),l(i,c+.1,n,t+.36,.2,o+.36,0xd3cbbc,0,p),l(i,c+1.77,n,.41*t,3.54,.44*o,5857384,0,p),l(i,c+3.16,n,t-.32,.17,o-.32,6842727,0,p),[-1,1])){let e=i+a*(t/2-1.42),s=n+a*(o/2-1.42);for(let a=0;a<=4;a++)l(i+(t-2.84)*(a/4-.5),c+1.65,s,.42,3.1,.42,0xaba498,0,p),a>0&&a<4&&l(e,c+1.65,n+(o-2.84)*(a/4-.5),.42,3.1,.42,0xaba498,0,p);for(let r of[-1,1])l(i+r*t*.23,c+3.06,s-.8*a,.37*t,.044,.08,0xffdb9c,3,p),l(e-.8*a,c+3.06,n+r*o*.24,.08,.044,.33*o,0xffdb9c,3,p)}for(let a=0;a<4;a++){let d=a%2==0,m=a<2?1:-1,h=d?t:o,x=d?o:t;function v(e,t,o,a,s,r,f,p,v){let h=(x/2+o)*m;l(i+(d?e:h),c+t,n+(d?h:e),d?a:r,s,d?r:a,f,p,v)}for(let t=-h/2;t<h/2;t+=2){let o=0===e&&0===a&&4>Math.abs(t+1),i=m*(14+14*s()),n=f+.11+(t/h+.5)*.064+.012*a+.035*s(),l=0===e?r:[d?.7*t:i,5+10*s(),d?i:.7*t,n],c=Math.floor((t+h/2)/6),p=0===e||Math.sin(73*c+33*e+47*a)>.73,x=s()>.35?0xb6d5e0:0xabc7d1;if(v(t+1,1.74,0,1.97,3.2,.11,p?o?0x9ea9ad:s()>.4?0xfbb36e:0xf9deaf:x,p?2:1,l),v(t,1.76,.05,.105,3.53,.21,0xd3cbbc,0,l),v(t+1,3.26,.04,2,.48,.13,2439498,0,l),v(t+1,3.04,.115,2,.045,.045,0xc79c69,0,l),o){for(let e of[.05,1,1.95])v(t+e,1.49,.14,.07,2.65,.12,2439498,0,l);for(let e of[.87,1.13])v(t+e,1.42,.24,.052,1.14,.075,0xffdb9c,0,l);v(t+1,2.82,.14,2,.1,.12,2439498,0,l)}else((t+h/2)%4==0||t===-h/2)&&(v(t,1.775,.24,.19,3.55,.54,0xc79c69,0,l),v(t,1.775,.515,.1,3.55,.035,0xd3cbbc,0,l))}v(h/2,1.77,.035,.15,3.55,.16,0xd3cbbc,0,p)}if(h){let a=[0,9,0,f+.23];l(i,c+3.54,n,t+1,.32,o+1,0xa39e92,8,a),l(i,c+3.35,n,t+1.02,.08,o+1.02,0xffdb9c,3,a);for(let e=0;e<4;e++){let s=e%2==0,r=e<2?1:-1;l(i+(s?0:t/2*r),c+4.18,n+(s?o/2*r:0),s?t:.11,1.02,s?.11:o,6523291,1,a),l(i+(s?0:t/2*r),c+4.73,n+(s?o/2*r:0),s?t:.13,.065,s?.13:o,0xd3cbbc,0,a)}let s=i+t/2-1.6;for(let e=-1;e<=1;e++){let t=n+e*(o-5)/3;for(let e of(l(s,c+4.03,t,1.35,.67,2.77,2439498,0,a),[-.65,.65]))d(s,c+4.76,t+e,.83,a);l(s+.68,c+3.86,t,.04,.05,2.6,0xffdb9c,3,a)}if(25===e){l(i,c+5,n,10,3,8,2439498,0,a);for(let e=0;e<9;e++)l(i,c+3.9+.33*e,n,10.2,.095,8.2,0xd3cbbc,0,a);l(i,c+6.6,n,10.5,.18,8.5,0xc79c69,0,a)}}}for(let e of(l(0,4.33,15,13,.4,5,2439498),l(0,4.22,17.52,13,.075,.05,0xffdb9c,3),[-5.8,5.8]))l(e,2.1,16.9,.26,4.25,.26,0xc79c69);let h=new a.iNn;h.setAttribute("tint",new a.uWO(new Float32Array(t),4)),h.setAttribute("flight",new a.uWO(new Float32Array(o),4));let x=new a.ZLX(h,new a.BKk({uniforms:{sunset:{value:null},sunsetReady:{value:!1},phase:{value:0},indoor:{value:!1}},vertexShader:`
    uniform float phase;
    uniform bool indoor;
    attribute vec4 flight;
    attribute vec4 tint;
    varying vec4 paint;
    varying vec3 pos,n;
    varying vec2 st;
    void main(){
      float t=1.-smoothstep(flight.w,flight.w+.145,phase);
      vec3 p=(instanceMatrix*vec4(position*(1.-smoothstep(.72,1.,t)),1.)).xyz;
      p+=flight.xyz*t;
      pos=p;
      n=normal;
      st=uv;
      paint=tint;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      if(t>=1.||indoor)gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:n+`
    varying vec4 paint;
    varying vec3 pos,n;
    varying vec2 st;
    vec3 reflectedLight(vec3 r){
      vec3 city=sunsetReady?skyline(r):sky(r);
      vec3 ambient=mix(vec3(.12,.16,.22),vec3(.62,.73,.85),smoothstep(-.30,.42,r.y));
      return mix(city,ambient,.27);
    }
    void main(){
      vec3 dir=normalize(pos-cameraPosition);
      vec3 r=reflect(dir,n);
      float side=dot(n,normalize(vec3(.9,.65,-.45)));
      float light=.67+.35*side;
      vec3 c=paint.rgb*light;
      float mode=floor(paint.a+.5);
      if(mode==1. || mode==2.) {
        float incidence=max(.001,abs(dot(n,dir)));
        float fresnel=pow(1.-incidence,4.);
        vec2 pane=floor(vec2(pos.x+pos.z, pos.y-1.)/vec2(2.,3.55));
        float rnd=hash(pane);
        // Slight bowing of insulating glass changes the reflected skyline.
        vec2 bend=sin(st*6.283)*.003+(rnd-.5)*.009;
        r=normalize(r+vec3(n.z*bend.x,bend.y,n.x*bend.x));
        vec3 reflection=reflectedLight(r);
        // Intersect the view ray with floor, ceiling and rear wall of the bay.
        vec2 slope=vec2(dot(dir,vec3(n.z,0.,-n.x)),dir.y)/incidence;
        vec2 front=vec2(st.x*1.97,st.y*3.2);
        float depth=min(5.6,max(0.,((slope.y>0.?2.87:0.)-front.y)/(slope.y+.00001)));
        vec2 hit=front+slope*depth;
        float bay=fract(hit.x/1.97);
        bool ceiling=slope.y>0. && depth<5.6;
        float lit=mode==2.?.84+.32*rnd:.06;
        vec3 lamp=vec3(1.,.72,.405);
        vec3 room=vec3(.045,.065,.085)+lamp*lit*.16;
        if(ceiling){
          float strip=abs(fract(depth/2.1-.12)-.5);
          room+=lamp*lit*(.24+.32*exp(-strip*9.));
          if(strip<.036 && bay>.09 && bay<.91)room+=lamp*(lit*1.12+.14);
        }else if(depth<5.6){
          room+=lamp*lit*(.28-.035*depth);
          room*=.85+.15*smoothstep(.0,.08,abs(fract(hit.x)-.5));
        }else{
          float rib=.5+.5*cos(hit.x*33.);
          room+=lamp*lit*(.14+.27*hit.y+.08*rib);
          if(bay<.085 || hit.y<.14)room*=.35;
          if(rnd>.64&&bay>.26&&bay<.77&&hit.y>.8&&hit.y<1.88)room*=.46;
          if(pos.y<4.6){
            float panel=fract((pos.x+pos.z+hit.x-front.x)/7.);
            room*=.75+.25*cos(panel*6.28);
            if(panel<.24)room*=.26+.1*rib;
            if(panel>.94)room+=lamp*.42;
          }
        }
        // Furniture silhouettes and columns sit in front of the back wall.
        vec2 mid=front+slope*2.7;
        if(depth>2.7 && (pos.y>4.6 || abs(pos.x)>5.)){
          float x=fract(mid.x/1.97+hash(pane)*.54);
          if(x<.066)room*=.32;
          if(mid.y<.79 && mid.y>.71)room*=.21;
          if(rnd>.38 && abs(x-.52)<.153 && mid.y<1.12 && mid.y>.36)room*=.29;
        }
        float shade=step(.78,rnd)*step(.38+.45*hash(pane.yx),st.y);
        room=mix(room,vec3(.22,.23,.24)+lit*lamp*.32,shade);
        float edge=min(min(st.x,1.-st.x),min(st.y,.91-st.y));
        room*=.52+.48*smoothstep(0.,.12,edge);
        c=room*(1.-fresnel)*1.07+reflection*mix(vec3(.54,.79,.96),vec3(.99),fresnel)*(.76+.3*fresnel-.36*lit);
        c*=.64+.36*smoothstep(.018,.05,edge);
      }else if(mode==3.)c=paint.rgb;
      else if(mode==4.){
        vec2 uv=fract(vec2((pos.x+pos.z)/2.,pos.y/3.6));
        float id=hash(floor(vec2((pos.x+pos.z)/4.,pos.y/3.6)));
        c*=.43+.4*uv.y;
        if(uv.y>.26&&uv.x>.08&&id>.69)c+=vec3(.57,.34,.15)*(.36+.64*uv.y);
        if(uv.x<.05 || uv.y<.2)c+=.12;
      }else if(mode==8.){
        float grid=min(abs(fract(pos.x)-.5),abs(fract(pos.z)-.5));
        c*=.68+.17*smoothstep(0.,.03,grid);
        float edge=length(max(abs(vec2(pos.x-1.4,mod(pos.z+2.25,4.5)-2.25))-vec2(.72,1.42),0.));
        if(pos.y>74.&&pos.y<90.){
          c*=.43+.57*smoothstep(0.,1.4,edge);
          c*=.45+.55*smoothstep(-.4,1.35,pos.x+2.7);
        }
        c*=.7+.3*smoothstep(0.,.13,st.x);
      }else if(mode==9.){
        c*=.6+.24*smoothstep(0.,.16,st.y)+.07*noise(pos.xz*36.);
        c+=vec3(.26,.16,.06)*exp(-abs(abs(pos.x)-6.9));
      }else if(mode==5.) {
        float grid=min(abs(fract(pos.x/3.)-.5),abs(fract(pos.z/3.)-.5));
        c*=.95+.05*smoothstep(0.,.015,grid);
        vec2 distToBase=max(abs(pos.xz)-vec2(19.,13.),0.);
        c*=.44+.56*smoothstep(0.,8.,length(distToBase));
        float trees=length(max(abs(vec2(abs(pos.x)-27.,mod(pos.z+4.,8.)-4.))-vec2(2.6,3.),0.));
        c*=.5+.5*smoothstep(0.,2.8,trees);
        c+=vec3(.66,.38,.14)*exp(-length(vec2(pos.x*.4,pos.z-16.))*.23);
        vec2 path=vec2(abs(pos.x)-21.,mod(pos.z+4.,8.)-4.);
        c+=vec3(.52,.28,.10)*exp(-length(path)*.51);
      }else if(mode==6.){
        c*=.74+.43*noise((pos.xz+pos.y)*8.);
      }else{
        vec3 env=reflectedLight(r);
        c=paint.rgb*(.41+.30*side+.68*env);
        c+=vec3(.24,.17,.1)*pow(max(0.,dot(r,normalize(vec3(-.69,.015,-.72)))),18.);
        c*=.82+.18*smoothstep(.0,.055,min(st.x,1.-st.x));
      }
      c+=vec3(hash(gl_FragCoord.xy)-.5)*.013;
      gl_FragColor=vec4(c,1.);
    }`}),e.length);e.forEach((e,t)=>x.setMatrixAt(t,e));let y=new a.WBB(1,0);y.setAttribute("tint",new a.uWO(new Float32Array(f),4)),y.setAttribute("flight",new a.uWO(new Float32Array(p),4));let u=new a.ZLX(y,x.material,c.length);return c.forEach((e,t)=>u.setMatrixAt(t,e)),{mesh:x,floors:m,foliage:u}}(),m=new a.tBo,v=new a.eaF(new a.Gu$(1200,32,20),new a.BKk({uniforms:{sunset:{value:null},sunsetReady:{value:!1},indoor:{value:!1}},depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,fragmentShader:n+`
    varying vec3 ray;
    void main(){
      vec3 d=normalize(ray);
      vec3 col=sunsetReady?skyline(d):sky(d);
      gl_FragColor=vec4(col,1.);
    }
  `}));v.material.side=a.hsX,v.frustumCulled=!1,l.add(v,f,d);let h=!1,x=window.matchMedia("(min-width: 1011px)").matches?"webp":"jpg",y=new a.Tap().load(`/tower/skyline.${x}`,e=>{h||(e.mapping=a.wfO,e.colorSpace=a.er$,l.environment=e,l.environmentIntensity=.68,t())}),u=new a.Tap().load(`/tower/dubai-sunset.${x}`,e=>{if(!h){for(let t of[v.material,f.material])t.uniforms.sunset.value=e,t.uniforms.sunsetReady.value=!0;t()}}),b=0,g=0;return{render:function(i,a,n,p){let m=e.clientWidth,h=e.clientHeight;if(!m||!h)return;if((b!==m||g!==h)&&(b=m,g=h,r.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2e3/b)),r.setSize(b,g,!1)),f.material.uniforms.indoor.value=!!p,v.material.uniforms.indoor.value=!!p,d.visible=!p,f.visible=!p,o&&(o.root.visible=!!p),p){o||(o=(0,s.makeInterior)(t),l.add(o.root));let e=3.55*Math.min(24,Math.max(3,Math.floor((i.y-1)/3.55)))+1;o.root.position.y!==e&&(o.root.position.y=e,o.sun.shadow.needsUpdate=!0),c.clearViewOffset(),c.aspect=b/g,c.fov=b<g?80:62,c.near=.04,c.updateProjectionMatrix(),c.position.set(p.x,e+1.6,p.z),c.rotation.set(p.tilt,-p.yaw,0,"YXZ"),r.render(l,c);return}c.fov=38,c.near=.25;let x=b<=740,y=Math.max(i.y<10?27:21,i.r*Math.max(1,.51*g/b)*(1+.49*!!x*n)),u=i.y,w=-(3*Math.max(0,Math.min(1,(u-46)/28))),M=Math.min(Math.acos(Math.min(1,(u<10?25:18)/y)),Math.max(i.tilt,Math.asin(Math.max(-1,(1.7-u)/y))));c.position.set(w+Math.sin(i.yaw)*y*Math.cos(M),u+y*Math.sin(M),Math.cos(i.yaw)*y*Math.cos(M)),c.lookAt(w,u,0),c.setViewOffset(b,g,x?0:-(.19*b)*n,x?.132*g*n:0,b,g),f.material.uniforms.phase.value=a,r.render(l,c)},pick:function(t){let o=e.getBoundingClientRect();m.setFromCamera(new a.I9Y(2*(t.clientX-o.left)/o.width-1,1-2*(t.clientY-o.top)/o.height),c);let i=1/0,s=-1,n=new a.Pq0;return p.forEach((e,t)=>{if(!m.ray.intersectBox(e,n))return;let o=c.position.distanceToSquared(n);o<i&&(i=o,s=t)}),s<0?null:{floor:s+1,y:p[s].getCenter(n).y}},dispose(){for(let e of(h=!0,u.dispose(),y.dispose(),o?.dispose(),d.dispose(),d.geometry.dispose(),f.dispose(),[v,f]))e.material.dispose(),e.geometry.dispose();r.dispose()}}}}}]);