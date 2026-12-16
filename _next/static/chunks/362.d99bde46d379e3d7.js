"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[362,667],{362:(e,t,o)=>{o.r(t),o.d(t,{createScene:()=>l,views:()=>f});var i=o(2527),a=o(280),r=o(6667);let n=`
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
`,f=[{yaw:.67,tilt:.12,r:186,y:47},{yaw:.11,tilt:.035,r:37,y:4.65},{yaw:.48,tilt:.06,r:39,y:34},{yaw:.98,tilt:.54,r:61,y:82}];function l(e){let t,o=new i.JeP({canvas:e,antialias:!0,alpha:!1}),f=new a.Z58,l=new a.ubm(38,1,.25,1600),{mesh:s,floors:c}=function(){let e=[],t=[],o=[],i=127,r=()=>(i=16807*i%0x7fffffff)/0x7fffffff,f=[0,0,0,-1];function l(i,r,n,s,c,d,p,x=0,h=f){e.push(new a.kn4().makeScale(s,c,d).setPosition(i,r,n)),t.push((p>>16)/255,(p>>8&255)/255,(255&p)/255,x),o.push(...h)}l(0,-.55,0,2200,1,2200,5858675),l(0,-.15,0,70,.3,60,0xa2a3a2,5);for(let e=-40;e<=40;e++)l(6*e,0,36,3,.04,.14,0xe1dfd5),l(42,0,6*e,.14,.04,3,0xe1dfd5);for(let e=-16;e<=16;e++)for(let t=-16;t<=16;t++){if(2>Math.abs(e)&&2>Math.abs(t))continue;let o=(6+r()**3*65)*Math.min(1,Math.hypot(e,t)/6),i=31*e+6*r(),a=31*t+6*r(),n=11+14*r(),f=10+13*r();l(i,o/2-.16,a,n,o,f,r()>.5?5727864:3754330,4),r()>.5&&l(i,o+1,a,.6*n,2.4,.6*f,4608611,4)}for(let e of[-1,1]){for(let t=-3;t<=3;t++){let o=27*e,i=8*t;l(o,.42,i,5,.84,6,7566710),l(o,.88,i,4.7,.1,5.7,3230018);for(let e=0;e<5;e++){let e=o+3*r()-1.5,t=i+4*r()-2,a=1+2.2*r();l(e,1+a/2,t,.19,a,.19,5457470),l(e,1+a,t,1.8,a,1.8,r()>.5?5071699:3230788)}}for(let t=0;t<5;t++)1===e&&l(0,.1+.2*t,13-.55*t,16-.55*t,.2,9-.55*t,0xc0bcb2),l(e*(7.95-.275*t),.205+.2*t,13-.55*t,.05,.03,9-.55*t,0xffdb9c,3)}let s=[];for(let e=0;e<26;e++){let t=e<2?38:e<13?26:e<21?22:16,o=e<2?26:e<13?20:e<21?18:14,i=e<13?0:e<21?-2:-5,n=e<13?0:-1,d=3.55*e+1,p=0===e?-.2:.022*e;s.push(new a.NRn(new a.Pq0(i-t/2,d,n-o/2),new a.Pq0(i+t/2,d+3.55,n+o/2)));let x=0===e?f:[0,14,0,p],h=[1,12,20,25].includes(e);l(i,d-(0===e?.52:.16),n,t+.45,0===e?1.04:.32,o+.45,2439498,0,x),l(i,d+.1,n,t+.36,.2,o+.36,0xe1dfd5,0,x),l(i,d+1.77,n,t-2,3.54,o-2,2504515,0,x);for(let a=0;a<4;a++){let s=a%2==0,h=a<2?1:-1,v=s?t:o,m=s?o:t;function c(e,t,o,a,r,f,c,p,x){let v=(m/2+o)*h;l(i+(s?e:v),d+t,n+(s?v:e),s?a:f,r,s?f:a,c,p,x)}for(let t=-v/2;t<v/2;t+=2){let o=0===e&&0===a&&4>Math.abs(t+1),i=h*(14+14*r()),n=p+.11+(t/v+.5)*.064+.012*a+.035*r(),l=0===e?f:[s?.7*t:i,5+10*r(),s?i:.7*t,n],d=o||r()<(0===e?.55:.128),x=r()>.35?0x9acae3:8827852;if(c(t+1,1.74,0,1.97,3.2,.11,d?o?0x9ea9ad:r()>.4?0xfbb36e:0xf9deaf:x,d?2:1,l),c(t,1.76,.05,.105,3.53,.21,0xe1dfd5,0,l),c(t+1,3.26,.04,2,.48,.13,2439498,0,l),c(t+1,3.04,.115,2,.045,.045,0xc39c71,0,l),o){for(let e of[.05,1,1.95])c(t+e,1.49,.14,.07,2.65,.12,2439498,0,l);for(let e of[.87,1.13])c(t+e,1.42,.24,.052,1.14,.075,0xffdb9c,0,l);c(t+1,2.82,.14,2,.1,.12,2439498,0,l)}else((t+v/2)%4==0||t===-v/2)&&(c(t,1.775,.24,.19,3.55,.54,0xc39c71,0,l),c(t,1.775,.515,.1,3.55,.035,0xe1dfd5,0,l))}c(v/2,1.77,.035,.15,3.55,.16,0xe1dfd5,0,x)}if(h){let a=[0,9,0,p+.23];l(i,d+3.54,n,t+1,.32,o+1,0xe1dfd5,0,a),l(i,d+3.35,n,t+1.02,.08,o+1.02,0xffdb9c,3,a);for(let e=0;e<4;e++){let r=e%2==0,f=e<2?1:-1;l(i+(r?0:t/2*f),d+4.18,n+(r?o/2*f:0),r?t:.11,1.02,r?.11:o,6523291,1,a),l(i+(r?0:t/2*f),d+4.73,n+(r?o/2*f:0),r?t:.13,.065,r?.13:o,0xe1dfd5,0,a)}if(25===e){l(i,d+5,n,10,3,8,2439498,0,a);for(let e=0;e<9;e++)l(i,d+3.9+.33*e,n,10.2,.095,8.2,0xe1dfd5,0,a);l(i,d+6.6,n,10.5,.18,8.5,0xc39c71,0,a)}}}for(let e of(l(0,4.33,15,13,.4,5,2439498),l(0,4.22,17.52,13,.075,.05,0xffdb9c,3),[-5.8,5.8]))l(e,2.1,16.9,.26,4.25,.26,0xc39c71);let d=new a.iNn;d.setAttribute("tint",new a.uWO(new Float32Array(t),4)),d.setAttribute("flight",new a.uWO(new Float32Array(o),4));let p=new a.ZLX(d,new a.BKk({uniforms:{phase:{value:0},indoor:{value:!1}},vertexShader:`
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
      // Keep the near side of the city out of the tour camera's sightline.
      vec2 center=instanceMatrix[3].xz;
      bool nearSide=tint.a==4. && dot(center, cameraPosition.xz)>0. &&
        abs(dot(center,normalize(vec2(-cameraPosition.z,cameraPosition.x))))<45.;
      if(t>=1.||(indoor ? (tint.a!=4. && length(center)<45. && instanceMatrix[3].y>-.5) : nearSide))gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:n+`
    varying vec4 paint;
    varying vec3 pos,n;
    varying vec2 st;
    void main(){
      vec3 dir=normalize(pos-cameraPosition);
      vec3 r=reflect(dir,n);
      float side=dot(n,normalize(vec3(.9,.65,-.45)));
      float light=.67+.35*side;
      vec3 c=paint.rgb*light;
      float mode=floor(paint.a+.5);
      if(mode==1.) {
        vec2 tile=floor(vec2(pos.x+pos.z,pos.y)/vec2(1.95,3.55));
        float rnd=hash(tile);
        r.y+=(rnd-.5)*.022;
        vec3 reflection=sky(r);
        float block=floor((r.x+r.z)*47.);
        float top=hash(vec2(block,1.))*.115-.097;
        if(r.y<top) reflection=mix(vec3(.075,.135,.20),vec3(.39,.46,.51),hash(vec2(block,3.))*.72);
        float fresnel=pow(1.-abs(dot(dir,n)),3.);
        c=reflection*paint.rgb*(.82+.42*fresnel);
        c+=vec3(.027,.047,.07);
        float blind=step(.73,rnd)*step(.76,st.y);
        c=mix(c,vec3(.41,.44,.47),blind*.42);
        c*=.81+.19*smoothstep(0.,.09,min(st.x,1.-st.x));
        c+=vec3(.025,.027,.03)*smoothstep(.8,1.,st.y);
      }else if(mode==2.){
        float top=smoothstep(.72,.76,st.y+.1*dir.y);
        float curtain=.055*cos(40.*st.x);
        c=paint.rgb*(.66+.23*st.y+curtain+.15*top);
        if(st.y>.83&&st.y<.85&&st.x>.18&&st.x<.83)c+=.3;
        c+=sky(r)*.12;
      }else if(mode==3.)c=paint.rgb;
      else if(mode==4.){
        float id=hash(floor(vec2((pos.x+pos.z)/2.,pos.y/3.2)));
        vec2 window=fract(vec2((pos.x+pos.z)/2.,pos.y/3.2));
        if(id>.79&&window.x>.25&&window.y>.38&&abs(n.y)<.2)c=mix(c,vec3(1.,.77,.5),.67);
      }else if(mode==5.) {
        float grid=min(abs(fract(pos.x/3.)-.5),abs(fract(pos.z/3.)-.5));
        c*=.95+.05*smoothstep(0.,.015,grid);
        c*=.69+.31*smoothstep(12.,32.,length(pos.xz));
      }else{
        c+=.22*pow(max(0.,dot(r,normalize(vec3(.4,.42,-.8)))),12.);
      }
      float dist=length(pos-cameraPosition);
      float fog=1.-exp(-max(0.,dist-165.)*.004);
      if(length(pos.xz)<44.)fog=0.;
      if(mode==4.)fog=max(.26,fog);
      c=mix(c,sky(vec3(dir.x,0.,dir.z))*.91,fog);
      gl_FragColor=vec4(c,1.);
    }`}),e.length);return e.forEach((e,t)=>p.setMatrixAt(t,e)),{mesh:p,floors:s}}(),d=new a.tBo,p=new a.eaF(new a.Gu$(1200,32,20),new a.BKk({depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,fragmentShader:n+`
    varying vec3 ray;
    void main(){gl_FragColor=vec4(sky(normalize(ray)),1.);}
  `}));p.material.side=a.hsX,p.frustumCulled=!1,f.add(p,s);let x=0,h=0;return{render:function(i,a,n,c){let d=e.clientWidth,p=e.clientHeight;if(!d||!p)return;if((x!==d||h!==p)&&(x=d,h=p,o.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2e3/x)),o.setSize(x,h,!1)),s.material.uniforms.indoor.value=!!c,t&&(t.root.visible=!!c),c){t||(t=(0,r.makeInterior)(),f.add(t.root));let e=3.55*Math.min(24,Math.max(3,Math.floor((i.y-1)/3.55)))+1;t.root.position.y=e,l.clearViewOffset(),l.aspect=x/h,l.fov=x<h?84:70,l.near=.04,l.updateProjectionMatrix(),l.position.set(c.x,e+1.6,c.z),l.rotation.set(c.tilt,-c.yaw,0,"YXZ"),o.render(f,l);return}l.fov=38,l.near=.25;let v=x<=740,m=Math.max(i.y<10?27:21,i.r*Math.max(1,.51*h/x)*(1+.53*!!v*n)),y=i.y,w=-(3*Math.max(0,Math.min(1,(y-46)/28))),u=Math.min(Math.acos(Math.min(1,(y<10?25:18)/m)),Math.max(i.tilt,Math.asin(Math.max(-1,(1.7-y)/m))));l.position.set(w+Math.sin(i.yaw)*m*Math.cos(u),y+m*Math.sin(u),Math.cos(i.yaw)*m*Math.cos(u)),l.lookAt(w,y,0),l.setViewOffset(x,h,v?0:-(.19*x)*n,v?.14*h*n:0,x,h),s.material.uniforms.phase.value=a,o.render(f,l)},pick:function(t){let o=e.getBoundingClientRect();d.setFromCamera(new a.I9Y(2*(t.clientX-o.left)/o.width-1,1-2*(t.clientY-o.top)/o.height),l);let i=1/0,r=-1,n=new a.Pq0;return c.forEach((e,t)=>{if(!d.ray.intersectBox(e,n))return;let o=l.position.distanceToSquared(n);o<i&&(i=o,r=t)}),r<0?null:{floor:r+1,y:c[r].getCenter(n).y}},dispose(){for(let e of(t?.dispose(),s.dispose(),[p,s]))e.material.dispose(),e.geometry.dispose();o.dispose()}}}},6667:(e,t,o)=>{o.r(t),o.d(t,{makeInterior:()=>r,stops:()=>a});var i=o(280);let a=[{x:0,z:6,yaw:0,tilt:-.09},{x:.85,z:3.25,yaw:-1.22,tilt:-.08},{x:.5,z:-.5,yaw:-.96,tilt:-.09},{x:-.7,z:3.2,yaw:.91,tilt:-.27}];function r(){let e=new i.YJl,t=new i.iNn,o=new Set;function a(e,t=0,o=.65){return new i._4j({color:e,roughness:o,metalness:t})}let r=a(2503227,.45,.26),n=a(0xc8bca9,.42,.23),f=a(0xb9afa1),l=a(9538434),s=a(0xa3673c),c=a(6504749),d=a(0xf4eee2),p=a(3688520),x=a(1449507),h=new i.V9B({color:0xffe5b3}),v=a(6069658,.12),m=new i._4j({color:8239825,transparent:!0,opacity:.22,roughness:.13,depthWrite:!1}),y=new i.V9B({color:0xe6efec,transparent:!0,opacity:.58,depthWrite:!1});function w(a,r,n,f,l,s,c){o.add(c);let d=new i.eaF(t,c);return d.position.set(a,r,n),d.scale.set(f,l,s),e.add(d),d}e.add(new i.dth(0xfff6e5,0xc9d9ee,1.52));let u=new i.ZyN(0xffdfb1,2.1);for(let t of(u.position.set(6,9,-8),e.add(u),[-4,2,6])){let o=new i.HiM(0xffdfac,8,7);o.position.set(-.6,3,t),e.add(o)}for(let e of(w(-3,-.17,0,9,.34,16,f),[-6.25,6.25]))w(4.5,-.17,e,6,.34,3.5,f);w(4.5,-3.65,0,6,.3,16,l);for(let e=0;e<20;e++)w(3,-.09-.175*e,4.27-.364*e,2.65,.18,.37,l);for(let e=-5;e<=1;e++)w(1.35*e,.002,0,.009,.003,16,l);for(let e=-5;e<=5;e++)w(-3,.003,1.35*e,9,.004,.009,l);w(0,3.69,0,15,.18,16,d);for(let e=0;e<32;e++)w(-1.92+.104*e,3.54,0,.075,.12,16,e%3?s:c);for(let e of[-2.04,1.45,-5,5])w(e,3.56,0,.067,.08,16,h);for(let e of[-1,1]){let t=8*e;w(0,1.8,t,15,3.6,.035,m);for(let e=-5;e<=5;e++)w(1.49*e,1.8,t,.08,3.6,.19,r);w(0,.1,t,15,.2,.17,r),w(7.5*e,0,0,.04,7.2,16,m);for(let t=-5;t<=5;t++)w(7.5*e,0,1.58*t,.22,7.2,.09,r)}for(let e=0;e<6;e++){let t=-3.75+1.5*e;for(let e of(w(1.48,.57,t,.028,1.12,1.475,m),[-.737,.737]))w(1.48,.57,t+e,.03,1.1,.009,v)}for(let e of(w(1.48,.056,0,.13,.112,9,r),w(1.48,1.14,0,.062,.047,9,n),[-1,1])){let t=4.5*e;for(let o=0;o<4;o++)e>0&&o<2||(w(2.25+1.5*o,.57,t,1.48,1.12,.028,m),w(1.5+1.5*o,.57,t,.009,1.1,.03,v),w(2.25+1.5*o,1.14,t,1.5,.047,.07,n),w(2.25+1.5*o,.05,t,1.5,.1,.1,r))}for(let e=0;e<12;e++){let t=-6.6+1.2*e,o=7===e||8===e;for(let e of(w(-2.2,1.78,t,.035,3.56,1.18,m),w(-2.2,1.8,t-.6,.105,3.6,.054,r),[1.01,1.09,1.17]))w(-2.175,e,t,.004,.035,1.13,y);if(o){for(let e of[-.546,.546])w(-2.15,1.29,t+e,.096,2.54,.074,r);for(let e of[.095,2.53])w(-2.15,e,t,.096,.105,1.14,r);let o=t+(7===e?.41:-.41);for(let e of(w(-2.014,1.29,o,.038,1.12,.042,n),[.83,1.75]))w(-2.072,e,o,.12,.028,.032,n)}}for(let e of[.05,2.62,3.5])w(-2.2,e,0,.116,.085,14.4,r);for(let e of[-7.6,7.6])w(-2.2,1.8,e,.32,3.6,.8,c);w(-7.23,1.8,-1,.21,3.6,9,c);for(let e=0;e<46;e++)w(-7.08,1.8,-5.45+.194*e,.12,3.6,.14,s);for(let e of(w(-6.97,1.8,-1,.13,1.6,2.78,x),w(-4.75,.78,-1,1.68,.095,5.25,s),[-3,-1,1]))for(let t of(w(-4.75,.36,e,1.1,.74,.1,r),[-1,1])){let o=-4.75+1.16*t;w(o,.49,e,.64,.12,.69,p),w(o+.31*t,.81,e,.11,.73,.69,p),w(o,.23,e,.09,.46,.09,r),w(o,.04,e,.59,.056,.56,r)}for(let e of(w(-4.75,2.52,-1,.11,.085,4.8,h),[-3,1]))w(-4.75,3.03,e,.012,1,.012,r);return{root:e,dispose(){t.dispose(),o.forEach(e=>e.dispose())}}}}}]);