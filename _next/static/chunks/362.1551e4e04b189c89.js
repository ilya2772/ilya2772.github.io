"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[362],{362:(e,t,o)=>{o.r(t),o.d(t,{createScene:()=>s,views:()=>n});var i=o(2527),a=o(280);let r=`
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
`,n=[{yaw:.67,tilt:.12,r:186,y:47},{yaw:.11,tilt:.035,r:37,y:4.65},{yaw:.48,tilt:.06,r:39,y:34},{yaw:.98,tilt:.54,r:61,y:82}];function s(e){let t=new i.JeP({canvas:e,antialias:!0,alpha:!1}),o=new a.Z58,n=new a.ubm(38,1,.25,1600),{mesh:s,floors:c}=function(){let e=[],t=[],o=[],i=127,n=()=>(i=16807*i%0x7fffffff)/0x7fffffff,s=[0,0,0,-1];function c(i,r,n,f,l,d,h,p=0,v=s){e.push(new a.kn4().makeScale(f,l,d).setPosition(i,r,n)),t.push((h>>16)/255,(h>>8&255)/255,(255&h)/255,p),o.push(...v)}c(0,-.55,0,2200,1,2200,5858675),c(0,-.15,0,70,.3,60,0xa2a3a2,5);for(let e=-40;e<=40;e++)c(6*e,0,36,3,.04,.14,0xe1dfd5),c(42,0,6*e,.14,.04,3,0xe1dfd5);for(let e=-16;e<=16;e++)for(let t=-16;t<=16;t++){if(2>Math.abs(e)&&2>Math.abs(t))continue;let o=(6+n()**3*65)*Math.min(1,Math.hypot(e,t)/6),i=31*e+6*n(),a=31*t+6*n(),r=11+14*n(),s=10+13*n();c(i,o/2-.16,a,r,o,s,n()>.5?5727864:3754330,4),n()>.5&&c(i,o+1,a,.6*r,2.4,.6*s,4608611,4)}for(let e of[-1,1]){for(let t=-3;t<=3;t++){let o=27*e,i=8*t;c(o,.42,i,5,.84,6,7566710),c(o,.88,i,4.7,.1,5.7,3230018);for(let e=0;e<5;e++){let e=o+3*n()-1.5,t=i+4*n()-2,a=1+2.2*n();c(e,1+a/2,t,.19,a,.19,5457470),c(e,1+a,t,1.8,a,1.8,n()>.5?5071699:3230788)}}for(let t=0;t<5;t++)1===e&&c(0,.1+.2*t,13-.55*t,16-.55*t,.2,9-.55*t,0xc0bcb2),c(e*(7.95-.275*t),.205+.2*t,13-.55*t,.05,.03,9-.55*t,0xffdb9c,3)}let f=[];for(let e=0;e<26;e++){let t=e<2?38:e<13?26:e<21?22:16,o=e<2?26:e<13?20:e<21?18:14,i=e<13?0:e<21?-2:-5,r=e<13?0:-1,d=3.55*e+1,h=0===e?-.2:.022*e;f.push(new a.NRn(new a.Pq0(i-t/2,d,r-o/2),new a.Pq0(i+t/2,d+3.55,r+o/2)));let p=0===e?s:[0,14,0,h],v=[1,12,20,25].includes(e);c(i,d-(0===e?.52:.16),r,t+.45,0===e?1.04:.32,o+.45,2439498,0,p),c(i,d+.1,r,t+.36,.2,o+.36,0xe1dfd5,0,p),c(i,d+1.77,r,t-2,3.54,o-2,2504515,0,p);for(let a=0;a<4;a++){let f=a%2==0,v=a<2?1:-1,x=f?t:o,m=f?o:t;function l(e,t,o,a,n,s,l,h,p){let x=(m/2+o)*v;c(i+(f?e:x),d+t,r+(f?x:e),f?a:s,n,f?s:a,l,h,p)}for(let t=-x/2;t<x/2;t+=2){let o=0===e&&0===a&&4>Math.abs(t+1),i=v*(14+14*n()),r=h+.11+(t/x+.5)*.064+.012*a+.035*n(),c=0===e?s:[f?.7*t:i,5+10*n(),f?i:.7*t,r],d=o||n()<(0===e?.55:.128),p=n()>.35?0x9acae3:8827852;if(l(t+1,1.74,0,1.97,3.2,.11,d?o?0x9ea9ad:n()>.4?0xfbb36e:0xf9deaf:p,d?2:1,c),l(t,1.76,.05,.105,3.53,.21,0xe1dfd5,0,c),l(t+1,3.26,.04,2,.48,.13,2439498,0,c),l(t+1,3.04,.115,2,.045,.045,0xc39c71,0,c),o){for(let e of[.05,1,1.95])l(t+e,1.49,.14,.07,2.65,.12,2439498,0,c);for(let e of[.87,1.13])l(t+e,1.42,.24,.052,1.14,.075,0xffdb9c,0,c);l(t+1,2.82,.14,2,.1,.12,2439498,0,c)}else((t+x/2)%4==0||t===-x/2)&&(l(t,1.775,.24,.19,3.55,.54,0xc39c71,0,c),l(t,1.775,.515,.1,3.55,.035,0xe1dfd5,0,c))}l(x/2,1.77,.035,.15,3.55,.16,0xe1dfd5,0,p)}if(v){let a=[0,9,0,h+.23];c(i,d+3.54,r,t+1,.32,o+1,0xe1dfd5,0,a),c(i,d+3.35,r,t+1.02,.08,o+1.02,0xffdb9c,3,a);for(let e=0;e<4;e++){let n=e%2==0,s=e<2?1:-1;c(i+(n?0:t/2*s),d+4.18,r+(n?o/2*s:0),n?t:.11,1.02,n?.11:o,6523291,1,a),c(i+(n?0:t/2*s),d+4.73,r+(n?o/2*s:0),n?t:.13,.065,n?.13:o,0xe1dfd5,0,a)}if(25===e){c(i,d+5,r,10,3,8,2439498,0,a);for(let e=0;e<9;e++)c(i,d+3.9+.33*e,r,10.2,.095,8.2,0xe1dfd5,0,a);c(i,d+6.6,r,10.5,.18,8.5,0xc39c71,0,a)}}}for(let e of(c(0,4.33,15,13,.4,5,2439498),c(0,4.22,17.52,13,.075,.05,0xffdb9c,3),[-5.8,5.8]))c(e,2.1,16.9,.26,4.25,.26,0xc39c71);let d=new a.iNn;d.setAttribute("tint",new a.uWO(new Float32Array(t),4)),d.setAttribute("flight",new a.uWO(new Float32Array(o),4));let h=new a.ZLX(d,new a.BKk({uniforms:{phase:{value:0}},vertexShader:`
    uniform float phase;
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
      if(t>=1.||nearSide)gl_Position=vec4(2.,2.,2.,1.);
    }`,fragmentShader:r+`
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
    }`}),e.length);return e.forEach((e,t)=>h.setMatrixAt(t,e)),{mesh:h,floors:f}}(),f=new a.tBo,l=new a.eaF(new a.Gu$(1200,32,20),new a.BKk({depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,fragmentShader:r+`
    varying vec3 ray;
    void main(){gl_FragColor=vec4(sky(normalize(ray)),1.);}
  `}));l.material.side=a.hsX,l.frustumCulled=!1,o.add(l,s);let d=0,h=0;return{render:function(i,a,r){let c=e.clientWidth,f=e.clientHeight;if(!c||!f)return;(d!==c||h!==f)&&(d=c,h=f,t.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2e3/d)),t.setSize(d,h,!1));let l=d<=740,p=Math.max(i.y<10?27:21,i.r*Math.max(1,.51*h/d)*(1+.53*!!l*r)),v=i.y,x=-(3*Math.max(0,Math.min(1,(v-46)/28))),m=Math.min(Math.acos(Math.min(1,(v<10?25:18)/p)),Math.max(i.tilt,Math.asin(Math.max(-1,(1.7-v)/p))));n.position.set(x+Math.sin(i.yaw)*p*Math.cos(m),v+p*Math.sin(m),Math.cos(i.yaw)*p*Math.cos(m)),n.lookAt(x,v,0),n.setViewOffset(d,h,l?0:-(.19*d)*r,l?.14*h*r:0,d,h),s.material.uniforms.phase.value=a,t.render(o,n)},pick:function(t){let o=e.getBoundingClientRect();f.setFromCamera(new a.I9Y(2*(t.clientX-o.left)/o.width-1,1-2*(t.clientY-o.top)/o.height),n);let i=1/0,r=-1,s=new a.Pq0;return c.forEach((e,t)=>{if(!f.ray.intersectBox(e,s))return;let o=n.position.distanceToSquared(s);o<i&&(i=o,r=t)}),r<0?null:{floor:r+1,y:c[r].getCenter(s).y}},dispose(){for(let e of(s.dispose(),[l,s]))e.material.dispose(),e.geometry.dispose();t.dispose()}}}}}]);