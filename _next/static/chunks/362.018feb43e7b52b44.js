"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[362],{362:(e,t,o)=>{o.r(t),o.d(t,{createScene:()=>n,views:()=>l});var i=o(2527),a=o(280),s=o(4936);let r=`
uniform sampler2D city;
uniform sampler2D nyc;
uniform bool hasCity;
// Project the city onto the horizon. Blend over the join between sectors.
vec3 buildings(vec3 d){
  float u=fract((atan(d.x,-d.z)+.67)*.47746483+.59);
  float elevation=atan(d.y,length(d.xz));
  // Compress steep downward views into the aerial photograph.
  float v=.465+.46*tanh((elevation+.065)*1.62);
  vec2 tex=vec2(u*.88+.06,v);
  vec3 block=texture2D(nyc,tex).rgb;
  if(u<.065)block=mix(texture2D(nyc,tex+vec2(.88,0.)).rgb,block,smoothstep(0.,.065,u));
  return block;
}
uniform bool loaded;
uniform bool indoor;
vec3 skyline(vec3 d){
  // Panorama is stored in sRGB. This shader composes the view in display space.
  vec2 uv=vec2(fract(atan(d.z,d.x)*.15915494+(indoor?.55:.944)),asin(clamp(d.y,-1.,1.))*.31830989+.51);
  vec3 c=texture2D(city,uv).rgb;
  return pow(c,vec3(.4545))*(indoor?1.18:1.04);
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
`,l=[{yaw:.67,tilt:.12,r:186,y:47},{yaw:.11,tilt:.035,r:37,y:4.65},{yaw:.48,tilt:.06,r:39,y:34},{yaw:.98,tilt:.54,r:61,y:82}];function n(e,t){let o,l=new i.JeP({canvas:e,antialias:!0,alpha:!1});l.shadowMap.enabled=!0,l.shadowMap.type=a.QP0;let n=new a.Z58,c=new a.ubm(38,1,.25,1600),{mesh:f,floors:d,foliage:p}=function(){let e=[],t=[],o=[],i=127,s=()=>(i=16807*i%0x7fffffff)/0x7fffffff,l=[0,0,0,-1];function n(i,s,r,c,f,d,p,v=0,h=l){e.push(new a.kn4().makeScale(c,f,d).setPosition(i,s,r)),t.push((p>>16)/255,(p>>8&255)/255,(255&p)/255,v),o.push(...h)}let c=[],f=[],d=[];function p(e,t,o,i,s=l){for(let r=0;r<13;r++){let l=2.4*r+e,n=r/13,p=i*(.54+.19*Math.sin(r+o));c.push(new a.kn4().makeScale(p,1.25*p,p).setPosition(e+i*Math.sin(l)*.56,t+(n-.4)*i,o+i*Math.cos(l)*.56)),f.push(.21+.11*n,.32+.14*n,.22+.04*n,6),d.push(...s)}}for(let e of(n(0,-.35,0,70,.7,60,8947848,5),n(0,-29,0,68,57,58,3490642,4),[-1,1]))for(let t=-16;t<=16;t++)if(n(2*t,.42,29.6*e,1.98,.84,.16,4215387),n(2*t,.87,29.6*e,2,.06,.22,0xd3cbbc),n(34.7*e,.45,1.78*t,.24,.9,1.8,3752263),Math.abs(t)>4||e<0){let o=1.7*s()+.8;p(2*t,.75*o,27*e,o)}for(let e of[-1,1]){for(let t=-3;t<=3;t++){n(21*e,.48,8*t,.18,.96,.18,2439498),n(21*e,.98,8*t,.19,.16,.19,0xffdb9c,3);let o=27*e,i=8*t;n(o,.42,i,5,.84,6,7566710),n(o,.88,i,4.7,.1,5.7,3230018);for(let e=0;e<5;e++){let e=o+3*s()-1.5,t=i+4*s()-2,a=1+2.2*s();n(e,1+a/2,t,.19,a,.19,5457470),p(e,1+a,t,1.05+.65*s())}}for(let t=0;t<5;t++)1===e&&n(0,.1+.2*t,13-.55*t,16-.55*t,.2,9-.55*t,0xc0bcb2,9),n(e*(7.95-.275*t),.205+.2*t,13-.55*t,.05,.03,9-.55*t,0xffdb9c,3)}let v=[];for(let e=0;e<26;e++){let t=e<2?38:e<13?26:e<21?22:16,o=e<2?26:e<13?20:e<21?18:14,i=e<13?0:e<21?-2:-5,r=e<13?0:-1,c=3.55*e+1,f=0===e?-.2:.022*e;v.push(new a.NRn(new a.Pq0(i-t/2,c,r-o/2),new a.Pq0(i+t/2,c+3.55,r+o/2)));let d=0===e?l:[0,14,0,f],m=[1,12,20,25].includes(e);for(let a of(n(i,c-(0===e?.52:.16),r,t+.45,0===e?1.04:.32,o+.45,2439498,0,d),n(i,c+.1,r,t+.36,.2,o+.36,0xd3cbbc,0,d),n(i,c+1.77,r,.41*t,3.54,.44*o,5857384,0,d),n(i,c+3.16,r,t-.32,.17,o-.32,6842727,0,d),[-1,1])){let e=i+a*(t/2-1.42),s=r+a*(o/2-1.42);for(let a=0;a<=4;a++)n(i+(t-2.84)*(a/4-.5),c+1.65,s,.42,3.1,.42,0xaba498,0,d),a>0&&a<4&&n(e,c+1.65,r+(o-2.84)*(a/4-.5),.42,3.1,.42,0xaba498,0,d);for(let l of[-1,1])n(i+l*t*.23,c+3.06,s-.8*a,.37*t,.044,.08,0xffdb9c,3,d),n(e-.8*a,c+3.06,r+l*o*.24,.08,.044,.33*o,0xffdb9c,3,d)}for(let a=0;a<4;a++){let p=a%2==0,v=a<2?1:-1,m=p?t:o,x=p?o:t;function h(e,t,o,a,s,l,f,d,h){let m=(x/2+o)*v;n(i+(p?e:m),c+t,r+(p?m:e),p?a:l,s,p?l:a,f,d,h)}for(let t=-m/2;t<m/2;t+=2){let o=0===e&&0===a&&4>Math.abs(t+1),i=v*(14+14*s()),r=f+.11+(t/m+.5)*.064+.012*a+.035*s(),n=0===e?l:[p?.7*t:i,5+10*s(),p?i:.7*t,r],c=Math.floor((t+m/2)/6),d=0===e||Math.sin(73*c+33*e+47*a)>.73,x=s()>.35?0xb6d5e0:0xabc7d1;if(h(t+1,1.74,0,1.97,3.2,.11,d?o?0x9ea9ad:s()>.4?0xfbb36e:0xf9deaf:x,d?2:1,n),h(t,1.76,.05,.105,3.53,.21,0xd3cbbc,0,n),h(t+1,3.26,.04,2,.48,.13,2439498,0,n),h(t+1,3.04,.115,2,.045,.045,0xc79c69,0,n),o){for(let e of[.05,1,1.95])h(t+e,1.49,.14,.07,2.65,.12,2439498,0,n);for(let e of[.87,1.13])h(t+e,1.42,.24,.052,1.14,.075,0xffdb9c,0,n);h(t+1,2.82,.14,2,.1,.12,2439498,0,n)}else((t+m/2)%4==0||t===-m/2)&&(h(t,1.775,.24,.19,3.55,.54,0xc79c69,0,n),h(t,1.775,.515,.1,3.55,.035,0xd3cbbc,0,n))}h(m/2,1.77,.035,.15,3.55,.16,0xd3cbbc,0,d)}if(m){let a=[0,9,0,f+.23];n(i,c+3.54,r,t+1,.32,o+1,0xa39e92,8,a),n(i,c+3.35,r,t+1.02,.08,o+1.02,0xffdb9c,3,a);for(let e=0;e<4;e++){let s=e%2==0,l=e<2?1:-1;n(i+(s?0:t/2*l),c+4.18,r+(s?o/2*l:0),s?t:.11,1.02,s?.11:o,6523291,1,a),n(i+(s?0:t/2*l),c+4.73,r+(s?o/2*l:0),s?t:.13,.065,s?.13:o,0xd3cbbc,0,a)}let s=i+t/2-1.6;for(let e=-1;e<=1;e++){let t=r+e*(o-5)/3;for(let e of(n(s,c+4.03,t,1.35,.67,2.77,2439498,0,a),[-.65,.65]))p(s,c+4.76,t+e,.83,a);n(s+.68,c+3.86,t,.04,.05,2.6,0xffdb9c,3,a)}if(25===e){n(i,c+5,r,10,3,8,2439498,0,a);for(let e=0;e<9;e++)n(i,c+3.9+.33*e,r,10.2,.095,8.2,0xd3cbbc,0,a);n(i,c+6.6,r,10.5,.18,8.5,0xc79c69,0,a)}}}for(let e of(n(0,4.33,15,13,.4,5,2439498),n(0,4.22,17.52,13,.075,.05,0xffdb9c,3),[-5.8,5.8]))n(e,2.1,16.9,.26,4.25,.26,0xc79c69);let m=new a.iNn;m.setAttribute("tint",new a.uWO(new Float32Array(t),4)),m.setAttribute("flight",new a.uWO(new Float32Array(o),4));let x=new a.ZLX(m,new a.BKk({uniforms:{nyc:{value:null},hasCity:{value:!1},city:{value:null},loaded:{value:!1},phase:{value:0},indoor:{value:!1}},vertexShader:`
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
      if(mode==1. || mode==2.) {
        float incidence=max(.001,abs(dot(n,dir)));
        float fresnel=pow(1.-incidence,4.);
        vec2 pane=floor(vec2(pos.x+pos.z, pos.y-1.)/vec2(2.,3.55));
        float rnd=hash(pane);
        // Slight bowing of insulating glass changes the reflected skyline.
        vec2 bend=sin(st*6.283)*.003+(rnd-.5)*.009;
        r=normalize(r+vec3(n.z*bend.x,bend.y,n.x*bend.x));
        vec3 reflection=loaded?skyline(r):sky(r);
        if(hasCity){
          vec3 high=loaded?skyline(normalize(vec3(r.x,r.y+.54,r.z))):sky(r);
          vec3 low=buildings(r)*vec3(.8,.9,1.08)+vec3(.015,.048,.095);
          reflection=mix(low,high,smoothstep(-.14,.19,r.y+.0018*pos.y));
        }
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
        vec3 env=loaded?skyline(r):sky(r);
        c=paint.rgb*(.41+.30*side+.68*env);
        c+=vec3(.24,.17,.1)*pow(max(0.,dot(r,normalize(vec3(-.69,.015,-.72)))),18.);
        c*=.82+.18*smoothstep(.0,.055,min(st.x,1.-st.x));
      }
      c+=vec3(hash(gl_FragCoord.xy)-.5)*.013;
      gl_FragColor=vec4(c,1.);
    }`}),e.length);e.forEach((e,t)=>x.setMatrixAt(t,e));let y=new a.WBB(1,0);y.setAttribute("tint",new a.uWO(new Float32Array(f),4)),y.setAttribute("flight",new a.uWO(new Float32Array(d),4));let u=new a.ZLX(y,x.material,c.length);return c.forEach((e,t)=>u.setMatrixAt(t,e)),{mesh:x,floors:v,foliage:u}}(),v=new a.tBo,h=new a.eaF(new a.Gu$(1200,32,20),new a.BKk({uniforms:{indoor:{value:!1},nyc:{value:null},hasCity:{value:!1},city:{value:null},loaded:{value:!1}},depthWrite:!1,vertexShader:`
    varying vec3 ray;
    void main(){
      ray=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,fragmentShader:r+`
    varying vec3 ray;
    void main(){
      vec3 d=normalize(ray);
      vec3 col=sky(d);
      if(loaded) col=skyline(indoor?d:normalize(vec3(d.x,d.y+.57,d.z)));
      if(hasCity && !indoor){
        vec3 cityView=buildings(d);
        float lights=smoothstep(.35,.91,cityView.r);
        vec3 night=cityView*vec3(.69,.75,.91)+vec3(.005,.04,.085);
        night+=lights*vec3(.24,.09,.015);
        float haze=exp(-abs(d.y)*7.);
        night=mix(night,vec3(.72,.67,.64),.46*haze);
        float horizon=smoothstep(.14,.28,cityView.r)-smoothstep(.20,.35,cityView.r);
        float air=smoothstep(-.095,.055,d.y)*(.68+.32*horizon);
        vec3 clouds=mix(sky(d),col,.64)*vec3(.89,.94,1.);
        float west=pow(max(0.,dot(d,normalize(vec3(-.84,-.04,-.54)))),22.);
        col=mix(night,clouds,air);
        col+=vec3(.29,.156,.06)*west*exp(-abs(d.y+.04)*5.);
        col*=1.-.24*smoothstep(.22,.55,-d.y);
      }
      gl_FragColor=vec4(col,1.);
    }
  `}));h.material.side=a.hsX,h.frustumCulled=!1,n.add(h,f,p);let m=!1,x=new a.Tap().load("/tower/skyline.jpg",e=>{if(!m){for(let t of(e.mapping=a.wfO,e.colorSpace=a.er$,n.environment=e,n.environmentIntensity=.68,[h.material,f.material]))t.uniforms.city.value=e,t.uniforms.loaded.value=!0;t()}}),y=new a.Tap().load("/tower/manhattan.jpg",e=>{if(!m){for(let t of(e.wrapS=a.GJx,[h.material,f.material]))t.uniforms.nyc.value=e,t.uniforms.hasCity.value=!0;t()}}),u=0,b=0;return{render:function(i,a,r,d){let v=e.clientWidth,m=e.clientHeight;if(!v||!m)return;if((u!==v||b!==m)&&(u=v,b=m,l.setPixelRatio(Math.min(window.devicePixelRatio,1.65,2e3/u)),l.setSize(u,b,!1)),f.material.uniforms.indoor.value=!!d,h.material.uniforms.indoor.value=!!d,p.visible=!d,f.visible=!d||!h.material.uniforms.loaded.value,o&&(o.root.visible=!!d),d){o||(o=(0,s.makeInterior)(t),n.add(o.root));let e=3.55*Math.min(24,Math.max(3,Math.floor((i.y-1)/3.55)))+1;o.root.position.y!==e&&(o.root.position.y=e,o.sun.shadow.needsUpdate=!0),c.clearViewOffset(),c.aspect=u/b,c.fov=u<b?80:62,c.near=.04,c.updateProjectionMatrix(),c.position.set(d.x,e+1.6,d.z),c.rotation.set(d.tilt,-d.yaw,0,"YXZ"),l.render(n,c);return}c.fov=38,c.near=.25;let x=u<=740,y=Math.max(i.y<10?27:21,i.r*Math.max(1,.51*b/u)*(1+.53*!!x*r)),g=i.y,w=-(3*Math.max(0,Math.min(1,(g-46)/28))),z=Math.min(Math.acos(Math.min(1,(g<10?25:18)/y)),Math.max(i.tilt,Math.asin(Math.max(-1,(1.7-g)/y))));c.position.set(w+Math.sin(i.yaw)*y*Math.cos(z),g+y*Math.sin(z),Math.cos(i.yaw)*y*Math.cos(z)),c.lookAt(w,g,0),c.setViewOffset(u,b,x?0:-(.19*u)*r,x?.14*b*r:0,u,b),f.material.uniforms.phase.value=a,l.render(n,c)},pick:function(t){let o=e.getBoundingClientRect();v.setFromCamera(new a.I9Y(2*(t.clientX-o.left)/o.width-1,1-2*(t.clientY-o.top)/o.height),c);let i=1/0,s=-1,r=new a.Pq0;return d.forEach((e,t)=>{if(!v.ray.intersectBox(e,r))return;let o=c.position.distanceToSquared(r);o<i&&(i=o,s=t)}),s<0?null:{floor:s+1,y:d[s].getCenter(r).y}},dispose(){for(let e of(m=!0,y.dispose(),x.dispose(),o?.dispose(),p.dispose(),p.geometry.dispose(),f.dispose(),[h,f]))e.material.dispose(),e.geometry.dispose();l.dispose()}}}}}]);