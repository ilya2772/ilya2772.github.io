"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[936],{4936:(e,t,o)=>{o.r(t),o.d(t,{makeInterior:()=>p,stops:()=>d});var a=o(280);let r=new a.Pq0;function i(e,t,o,a,i,l){let n=2*Math.PI*i/4,s=Math.max(l-2*i,0),f=Math.PI/4;r.copy(t),r[a]=0,r.normalize();let c=.5*n/(n+s),d=1-r.angleTo(e)/f;return 1===Math.sign(r[o])?d*c:s/(n+s)+c+c*(1-d)}class l extends a.iNn{constructor(e=1,t=1,o=1,r=2,l=.1){let n=2*r+1;if(l=Math.min(e/2,t/2,o/2,l),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:o,segments:r,radius:l},1===n)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let f=new a.Pq0,c=new a.Pq0,d=new a.Pq0(e,t,o).divideScalar(2).subScalar(l),p=this.attributes.position.array,h=this.attributes.normal.array,m=this.attributes.uv.array,u=p.length/6,g=new a.Pq0,x=.5/n;for(let a=0,r=0;a<p.length;a+=3,r+=2)switch(f.fromArray(p,a),c.copy(f),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),p[a+0]=d.x*Math.sign(f.x)+c.x*l,p[a+1]=d.y*Math.sign(f.y)+c.y*l,p[a+2]=d.z*Math.sign(f.z)+c.z*l,h[a+0]=c.x,h[a+1]=c.y,h[a+2]=c.z,Math.floor(a/u)){case 0:g.set(1,0,0),m[r+0]=i(g,c,"z","y",l,o),m[r+1]=1-i(g,c,"y","z",l,t);break;case 1:g.set(-1,0,0),m[r+0]=1-i(g,c,"z","y",l,o),m[r+1]=1-i(g,c,"y","z",l,t);break;case 2:g.set(0,1,0),m[r+0]=1-i(g,c,"x","z",l,e),m[r+1]=i(g,c,"z","x",l,o);break;case 3:g.set(0,-1,0),m[r+0]=1-i(g,c,"x","z",l,e),m[r+1]=1-i(g,c,"z","x",l,o);break;case 4:g.set(0,0,1),m[r+0]=1-i(g,c,"x","y",l,e),m[r+1]=1-i(g,c,"y","x",l,t);break;case 5:g.set(0,0,-1),m[r+0]=i(g,c,"x","y",l,e),m[r+1]=1-i(g,c,"y","x",l,t)}}static fromJSON(e){return new l(e.width,e.height,e.depth,e.segments,e.radius)}}class n extends a.eaF{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let o=this,r=new a.Q1f(void 0!==t.color?t.color:8355711),i=t.textureWidth||512,l=t.textureHeight||512,s=t.clipBias||0,f=t.shader||n.ReflectorShader,c=void 0!==t.multisample?t.multisample:4,d=new a.Zcv,p=new a.Pq0,h=new a.Pq0,m=new a.Pq0,u=new a.kn4,g=new a.Pq0(0,0,-1),x=new a.IUQ,w=new a.Pq0,v=new a.Pq0,y=new a.IUQ,b=new a.kn4,M=new a.nWS(i,l,{samples:c,type:a.ix0}),z=new a.BKk({name:void 0!==f.name?f.name:"unspecified",uniforms:a.LlO.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});z.uniforms.tDiffuse.value=M.texture,z.uniforms.color.value=r,z.uniforms.textureMatrix.value=b,this.material=z,this.onBeforeRender=function(e,t,a){let r=this.getReflectionCamera(a);if(h.setFromMatrixPosition(o.matrixWorld),m.setFromMatrixPosition(a.matrixWorld),u.extractRotation(o.matrixWorld),p.set(0,0,1),p.applyMatrix4(u),w.subVectors(h,m),!0==w.dot(p)>0&&!1===this.forceUpdate)return;w.reflect(p).negate(),w.add(h),u.extractRotation(a.matrixWorld),g.set(0,0,-1),g.applyMatrix4(u),g.add(m),v.subVectors(h,g),v.reflect(p).negate(),v.add(h),r.position.copy(w),r.up.set(0,1,0),r.up.applyMatrix4(u),r.up.reflect(p),r.lookAt(v),r.far=a.far,r.updateMatrixWorld(),r.projectionMatrix.copy(a.projectionMatrix),r.projectionMatrix.elements[8]*=-1,r.projectionMatrix.elements[12]*=-1,b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(r.projectionMatrix),b.multiply(r.matrixWorldInverse),b.multiply(o.matrixWorld),d.setFromNormalAndCoplanarPoint(p,h),d.applyMatrix4(r.matrixWorldInverse),x.set(d.normal.x,d.normal.y,d.normal.z,d.constant);let i=r.projectionMatrix;r.isOrthographicCamera?(y.x=(Math.sign(x.x)+i.elements[8])/i.elements[0],y.y=(Math.sign(x.y)+i.elements[9])/i.elements[5],y.z=-a.far,y.w=1):(y.x=(Math.sign(x.x)+i.elements[8])/i.elements[0],y.y=(Math.sign(x.y)+i.elements[9])/i.elements[5],y.z=-1,y.w=(1+i.elements[10])/i.elements[14]),x.multiplyScalar(2/x.dot(y)),i.elements[2]=x.x,i.elements[6]=x.y,r.isOrthographicCamera?(i.elements[10]=x.z-s,i.elements[14]=x.w-1):(i.elements[10]=x.z+1-s,i.elements[14]=x.w),o.visible=!1;let l=e.getRenderTarget(),n=e.xr.enabled,f=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(M),e.state.buffers.depth.setMask(!0),!1===e.autoClear&&e.clear(),e.render(t,r),e.xr.enabled=n,e.shadowMap.autoUpdate=f,e.setRenderTarget(l);let c=a.viewport;void 0!==c&&e.state.viewport(c),o.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),o.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return void 0===t&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}}function s(e,t,o,r){let i=new a.Tap().load("/tower/"+e+".jpg",r);return i.wrapS=i.wrapT=a.GJx,i.repeat.set(t,o),i.anisotropy=8,i.colorSpace=a.er$,i}function f(e="floor"){let t="floor"!==e,o="rail"===e,r=new n(o?new a.bdM(9,1):t?new a.bdM(14.4,3.54):new a.bdM(9,16),{textureWidth:o?768:t?1280:768,textureHeight:o?448:t?768:448,multisample:0,clipBias:1e-4,shader:{uniforms:{tDiffuse:{value:null},textureMatrix:{value:null},color:{value:null}},vertexShader:`
        uniform mat4 textureMatrix;
        varying vec4 projected;
        varying vec3 eye;
        void main(){
          projected=textureMatrix*vec4(position,1.);
          eye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        uniform sampler2D tDiffuse;
        varying vec4 projected;
        varying vec3 eye;
        void main(){
          vec3 view=normalize(eye);
          float angle=1.-abs(${t?"view.x":"view.y"});
          float opacity=${o?".16+.52*pow(angle,3.)":t?".085+.51*pow(angle,3.)":".07+.25*pow(angle,3.)"};
          gl_FragColor=vec4(texture2DProj(tDiffuse,projected).rgb,opacity);
          #include <colorspace_fragment>
        }`}});o?(r.rotation.y=-Math.PI/2,r.position.set(1.463,.613,0)):t?(r.rotation.y=Math.PI/2,r.position.set(-2.179,1.79,0)):(r.rotation.x=-Math.PI/2,r.position.set(-3,.003,0));let i=r.material;return i.transparent=!0,i.depthWrite=!1,r.renderOrder=t?1:-2,r}function c(e,t){e.customProgramCacheKey=()=>t?"gallery-metal":"gallery-matte",e.onBeforeCompile=e=>{e.vertexShader="varying vec3 galleryPoint;\n"+e.vertexShader.replace("#include <project_vertex>",`
      vec4 localPoint=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        localPoint=instanceMatrix*localPoint;
      #endif
      galleryPoint=(modelMatrix*localPoint).xyz;
      #include <project_vertex>
      `),e.fragmentShader="varying vec3 galleryPoint;\n"+e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 gp=galleryPoint;
      float gy=mod(gp.y-1.0+.01,4.)-.01;
      float wallDistance=min(abs(gp.x+2.09),abs(gp.x-1.59));
      float contact=min(abs(gy),abs(3.60-gy));
      float ao=1.-.39*exp(-contact*9.)-.25*exp(-wallDistance*12.);
      // Keep horizontal surfaces lit while darkening the contact on verticals.
      vec3 wn=transformDirectionByInverseViewMatrix(normal,viewMatrix);
      float side=1.-abs(wn.y);
      outgoingLight*=mix(1.-.29*exp(-wallDistance*12.),ao,side);
      outgoingLight*=mix(vec3(.54,.46,.39),vec3(1.05,1.10,1.19),smoothstep(-6.9,2.,gp.x));
      ${t?`
        vec3 viewRay=normalize(gp-cameraPosition);
        vec3 refl=reflect(viewRay,wn);
        // Long, diffused reflections from the glazing and overhead light slots.
        float windows=smoothstep(.04,.55,refl.x)*(1.-smoothstep(.15,.83,abs(refl.y)));
        float strips=pow(max(0.,refl.y),10.);
        // Thin light/dark breaks from vertical mullions in curved handles.
        float streak=abs(fract(atan(refl.x,refl.z)*1.9+.5)-.5);
        float mullion=smoothstep(.018,.052,streak);
        windows*=.24+.76*mullion;
        windows+=.65*pow(max(0.,dot(refl,normalize(vec3(-.25,.04,1.)))),48.);
        float grazing=pow(1.-abs(dot(wn,viewRay)),3.);
        vec3 bounce=vec3(.69,.82,1.)*windows+vec3(1.,.79,.52)*strips;
        float narrow=pow(max(0.,dot(refl,normalize(vec3(.39,.012,-.92)))),110.);
        float warmStrip=pow(max(0.,dot(refl,normalize(vec3(.87,.026,.49)))),86.);
        outgoingLight+=diffuseColor.rgb*(bounce*.68+grazing*.33+1.23*narrow+vec3(1.,.72,.4)*warmStrip)*ao;
        float brushing=sin(gy*2450.+gp.z*6.)*sin(gy*1100.-gp.x*5.);
        float grain=fract(52.982*fract(dot(floor(gp.zy*vec2(203.,3400.)),vec2(.06711,.005837))));
        outgoingLight*=.968+.064*grain;
        outgoingLight*=1.+.045*brushing*(1.-smoothstep(.0004,.002,fwidth(gy)));
      `:""}
      // Compress bright highlights without flattening dark anodised profiles.
      outgoingLight=outgoingLight/(1.+.54*outgoingLight);
      #include <opaque_fragment>
      `)}}n.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};let d=[{x:0,z:6,yaw:0,tilt:-.09},{x:.78,z:3.25,yaw:-1.29,tilt:-.153},{x:.28,z:-.62,yaw:-.947,tilt:-.16},{x:-.44,z:3.1,yaw:.88,tilt:-.198},{x:.32,z:-7.02,yaw:.48,tilt:-.5}];function p(e){let t=new a.YJl,o=new a.iNn,r=new l(1,1,1,2,.115),i=new a.Ho_(.5,.5,1,40),n=new a.Gu$(.5,8,6),d=new Set;function p(e,t=0,o=.65){let r=new a._4j({color:e,roughness:o,metalness:t});return c(r,t>.5),r}let h=p(4278609,.72,.24),m=p(0xd3cfc6,.89,.135),u=p(0xece7df,.04,.32),g=p(9538434),x=p(0xe5bc91),w=p(0xab825a),v=s("marble",2.4,4.27,e);u.map=v;let y=u.clone();c(y,!1),u.aoMap=function(){let e=document.createElement("canvas");e.width=576,e.height=1024;let t=e.getContext("2d");function o(e,o,a,r,i){t.save(),t.translate(e,o),t.scale(a,r);let l=t.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,"rgba(0,0,0,"+i+")"),l.addColorStop(.55,"rgba(0,0,0,"+.38*i+")"),l.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=l,t.fillRect(-1,-1,2,2),t.restore()}for(let a of(t.fillStyle="#fff",t.fillRect(0,0,e.width,e.height),t.scale(64,64),t.translate(7.5,8),[-7,-2.2,1.48]))o(a,0,.68,24,.44),o(a,0,.19,32,.75);for(let e of[-8,8])o(-3,e,12,.55,.72);for(let e of(o(-4.75,-1,2.4,4.7,.58),[-3,-1,1]))for(let t of(o(-4.75,e,1,.34,.86),[-5.91,-3.59]))o(t,e,.68,.68,1);for(let[e,t]of[[-.95,-6.8],[-5.7,5.8]])o(e,t,1.1,1.1,.68),o(e,t,.62,.62,1);return new a.GOR(e)}();let b=p(0xc5c0b9,.06,.42);b.map=s("marble",1.1,.16,e);let M=s("oak",.25,2,e),z=p(0xbb916b,.03,.35);z.map=s("oak",1,2,e);let P=p(0xa77650);P.map=s("oak",.11,1,e),x.map=w.map=M;let S=p(0xf4eee2),I=p(2503478),_=p(1449507),k=new a.V9B({color:0xffe5b3}),R=p(2381903,.26,.15),C=p(1185818,.04,.48),j=p(0xa6a7a4,.83,.31),D=new a._4j({color:6396316,metalness:.36,envMapIntensity:1.16,transparent:!0,opacity:.098,roughness:.13,depthWrite:!1}),U=D.clone(),W=new a.V9B({color:0xe6efec,transparent:!0,opacity:.44,depthWrite:!1}),q=new l(1,1,1,1,.032),O=new Map;function B(e,r,i,l,n,s,f,c=o){d.add(f),c===o&&(f===m||f===h)&&(c=q);let p=new a.eaF(c,f);if(p.castShadow=!f.transparent&&f!==k,p.receiveShadow=!f.transparent,p.position.set(e,r,i),p.scale.set(l,n,s),f.transparent)t.add(p);else{let e=c.id+":"+f.id,t=O.get(e)??[];t.push(p),O.set(e,t)}return p}t.add(new a.dth(0xfff8ec,0xb5c2d1,.58));let L=new a.ZyN(0xffe6c6,4.1);L.position.set(14,5.3,-6),L.castShadow=!0,L.shadow.mapSize.set(2048,2048),Object.assign(L.shadow.camera,{left:-12,right:12,bottom:-8,top:8,near:.5,far:35}),L.shadow.camera.updateProjectionMatrix(),L.shadow.normalBias=.012,L.shadow.bias=-15e-5,L.shadow.radius=4,L.shadow.autoUpdate=!1,L.shadow.needsUpdate=!0,t.add(L,L.target);let N=new a.HiM(0xffe1ae,19,6);for(let e of(N.position.set(-4.75,2.38,-1),t.add(N),[-4,2,6])){let o=new a.HiM(0xffe0b7,5,7);o.position.set(-.6,3,e),t.add(o)}for(let e of(B(-3,-.17,0,9,.34,16,u),[-6.25,6.25]))B(4.5,-.17,e,6,.34,3.5,y);B(4.5,-3.65,0,6,.3,16,g);let T=Math.atan2(.175,.364);for(let e=0;e<20;e++){let t=4.318-.364*e,o=-(.175*e);B(3,o-.105,t,2.65,.14,.364,w),B(3,o-.018,t-.014,2.66,.036,.392,b),B(3,o,t-.166,2.59,.003,.022,h)}for(let e of[1.71,4.29]){B(e,-1.89,.86,.11,.32,8.05,h).rotation.x=-T,B(e,-.67,.86,.055,.06,8.05,m).rotation.x=-T;for(let t=0;t<20;t+=3)B(e,.49-.175*t,4.318-.364*t,.038,1,.038,h)}let E=[f(),f("wall"),f("rail")];for(let e of E){let t=E.filter(t=>t!==e),o=e.onBeforeRender;e.onBeforeRender=function(...a){for(let e of t)e.visible=!1;try{o.apply(e,a)}finally{for(let e of t)e.visible=!0}}}for(let e of(t.add(...E),B(0,3.69,0,15,.18,16,S),B(-.25,3.588,0,3.48,.022,16,_),[-7.3,7.3]))B(e,3.49,0,.36,.22,16,h);for(let e of[-7.86,7.86])B(0,3.49,e,14.4,.22,.28,h);for(let e of[-3.1,2.72,6.35])for(let t of(B(e,3.58,0,.098,.042,15.5,h),[-6,-2,2,6]))B(e,3.52,t,.126,.108,.126,_,i),B(e,3.465,t,.086,.005,.086,k,i);for(let e=0;e<32;e++)B(-1.92+.104*e,3.54,0,.075,.12,16,e%3?x:w);for(let e of[-2.04,1.45,-5,5])B(e,3.555,0,.107,.09,15.55,h),B(e,3.506,0,.065,.01,15.53,k);for(let e of[-1,1]){let t=8*e;B(0,1.8,t,15,3.6,.035,e>0?U:D);for(let e=-5;e<=5;e++)B(1.49*e,1.8,t,.08,3.6,.19,h);B(0,.1,t,15,.2,.17,h),B(7.5*e,0,0,.04,7.2,16,D);for(let t=-5;t<=5;t++)B(7.5*e,0,1.58*t,.22,7.2,.09,h)}for(let e=0;e<6;e++){let t=-3.75+1.5*e;for(let e of(B(1.48,.57,t,.028,1.12,1.475,D),[-.54,.54]))B(1.48,.142,t+e,.088,.14,.088,m,r),B(1.43,.166,t+e,.013,.028,.028,h,i).rotation.z=Math.PI/2;for(let e of(B(1.411,.061,t,.012,.1,1.493,m),[-.54,.54]))B(1.402,.06,t+e,.02,.009,.02,h,i).rotation.z=Math.PI/2,B(1.396,.06,t+e,.006,.003,.012,_);for(let e of[-.737,.737]){for(let o of[1.472,1.488])B(o,.61,t+e,.012,1.012,.005,R);B(1.48,.61,t+e,.003,1.012,.005,j)}for(let e of[1.458,1.502])B(e,.127,t,.012,.022,1.47,C);if(e>0){let e=t-.75;for(let t of(B(1.48,1.14,e,.064,.05,.004,C),[-.052,.052]))B(1.48,1.164,e+t,.011,.003,.011,j,i),B(1.48,1.166,e+t,.005,.001,.005,C,i)}}for(let e of(B(1.48,.056,0,.13,.112,9,h),B(1.48,1.14,0,.062,.047,9,m),B(1.446,1.143,0,.007,.006,9,h),B(1.448,1.121,0,.003,.008,9,j),[1.46,1.5]))B(e,1.103,0,.01,.012,9,C);for(let e of(B(1.48,1.112,0,.05,.011,9,_),B(1.48,.113,0,.105,.006,9,m),[-1,1])){let t=4.5*e;for(let o=0;o<4;o++)e>0&&o<2||(B(2.25+1.5*o,.57,t,1.48,1.12,.028,D),B(1.5+1.5*o,.57,t,.009,1.1,.03,R),B(2.25+1.5*o,1.14,t,1.5,.047,.07,m),B(2.25+1.5*o,.05,t,1.5,.1,.1,h))}for(let e=0;e<12;e++){let t=-6.6+1.2*e,o=7===e||8===e;for(let e of(B(-2.2,1.78,t,.035,3.56,1.18,D),B(-2.2,1.8,t-.6,.105,3.6,.054,h),[-1,1])){let o=t+.559*e;B(-2.163,1.8,o,.039,3.45,.028,_),B(-2.149,1.8,o+.012*e,.012,3.45,.007,m)}for(let e of[-1,1]){let o=t+.533*e;B(-2.174,1.33,o,.024,2.48,.012,C),B(-2.166,1.33,o-.009*e,.012,2.48,.006,j)}for(let e of[.096,2.57,2.67,3.454])B(-2.166,e,t,.025,.014,1.09,C);for(let e of[1.02,1.086,1.152])B(-2.175,e,t,.004,.024,1.13,W);if(o){for(let e of[-.546,.546])B(-2.15,1.29,t+e,.096,2.54,.074,h);for(let e of[.095,2.53])B(-2.15,e,t,.096,.105,1.14,h);let o=t+(7===e?-.568:.568);for(let t of[.25,1.3,2.29])for(let a of(B(-2.091,t,o,.032,.17,.032,m,i),B(-2.104,t,o,.019,.13,.111,h),[-.042,.042]))B(-2.091,t+a,o,.034,.004,.034,C,i),B(-2.092,t+a,o+(7===e?.038:-.038),.009,.008,.009,j,i).rotation.z=Math.PI/2;B(-2.077,2.52,o+(7===e?.22:-.22),.062,.088,.34,h,r);let a=t+(7===e?.41:-.41),l=t+(7===e?.546:-.546);for(let t of(B(-2.096,1.09,l,.016,.17,.047,m,r),7===e&&(B(-2.085,1.1,l,.027,.01,.027,h,i).rotation.z=Math.PI/2,B(-2.079,1.1,l,.021,.005,.021,j,i).rotation.z=Math.PI/2,B(-2.075,1.1,l,.004,.004,.015,C)),B(-2.099,1.3,l+(7===e?.036:-.036),.01,2.38,.006,C),[1.022,1.16]))B(-2.087,t,l,.007,.004,.007,h,i).rotation.z=Math.PI/2,B(-2.084,t,l,.002,.0014,.005,_);for(let e of(B(-2.014,1.29,a,.038,1.12,.038,m,i),[.734,1.846]))B(-2.014,e,a,.0384,.004,.0384,C,i),B(-2.014,e+(e>1?.006:-.006),a,.038,.007,.038,j,i);for(let e of[.83,1.75])B(-2.051,e,a,.032,.024,.032,j,i).rotation.z=Math.PI/2,B(-2.064,e,a,.031,.003,.031,C,i).rotation.z=Math.PI/2,B(-2.092,e,a,.028,.16,.028,m,i).rotation.z=Math.PI/2,B(-2.135,e,a,.062,.018,.062,m,i).rotation.z=Math.PI/2,B(-2.148,e,a,.073,.014,.073,_,i).rotation.z=Math.PI/2,B(-2.17,e,a,.03,.063,.063,m,i).rotation.z=Math.PI/2,B(-2.28,e,a,.13,.028,.032,m);B(-2.35,1.29,a,.038,1.12,.038,m,i)}}for(let e of[.05,2.62,3.5])B(-2.2,e,0,.116,.085,14.4,h);for(let e of[-7.6,7.6])B(-2.2,1.8,e,.32,3.6,.8,w);B(-7.23,1.8,-1,.21,3.6,9,w);for(let e=0;e<46;e++)B(-7.08,1.8,-5.45+.194*e,.12,3.6,.14,P);for(let e of(B(-6.97,1.8,-1,.13,1.6,2.78,_),B(-6.91,3.45,-1,.08,.024,8.92,k),[-3.6,-.9,1.8])){let o=new a.HiM(0xffc183,3.8,3.5);o.position.set(-6.56,3.24,e),t.add(o)}for(let e of(B(-4.75,.78,-1,1.68,.095,5.25,z,r),[-3,-1,1]))for(let t of(B(-4.75,.36,e,1.1,.74,.1,h),[-1,1])){let o=-4.75+1.16*t;B(o,.49,e,.64,.12,.69,I,r),B(o+.31*t,.81,e,.11,.73,.69,I,r),B(o,.23,e,.09,.46,.09,m,i);for(let t=0;t<5;t++){let a=2*Math.PI*t/5,l=Math.sin(a),n=Math.cos(a);B(o+.14*l,.086,e+.14*n,.039,.035,.29,h,r).rotation.y=a,B(o+.27*l,.034,e+.27*n,.06,.047,.06,_,i).rotation.z=Math.PI/2}}for(let e of(B(-4.75,2.52,-1,.11,.085,4.8,k),[-3,1]))B(-4.75,3.03,e,.012,1,.012,h);let F=[p(2376494),p(4154683),p(6585926)];for(let[e,t]of[[-.95,-6.8],[-5.7,5.8],[5.3,-6]]){B(e,.34,t,.65,.68,.65,g,i),B(e,.68,t,.58,.02,.58,w,i);for(let o=0;o<6;o++){let a=2.4*o,r=1.1+.5*Math.sin(17*o);B(e+.12*Math.sin(a),.68+r/2,t+.12*Math.cos(a),.024,r,.024,w,i).rotation.z=-.16*Math.sin(a);for(let i=0;i<9;i++){let l=a+2.4*i;B(e+.22*Math.sin(a)+.21*Math.sin(l),.65+r-.085*i+.09*Math.sin(i*o),t+.12*Math.cos(a)+.21*Math.cos(l),.19,.035,.58,F[(o+i)%3],n).rotation.set(.78*Math.sin(1.65*i+o),l,.48*Math.cos(o*i),"YXZ")}}}for(let e of[-3,-1,1])for(let t of(B(-4.75,.841,e,.19,.018,.42,_,r),[-1,1])){let o=-4.75+1.16*t;for(let a of[-1,1])B(o,.69,e+.31*a,.33,.045,.04,h,r),B(o+.11*t,.59,e+.31*a,.032,.2,.04,m)}let V=[];for(let e of O.values()){let o=e[0];if(1===e.length){t.add(o);continue}let r=new a.ZLX(o.geometry,o.material,e.length);r.castShadow=o.castShadow,r.receiveShadow=o.receiveShadow,e.forEach((e,t)=>{e.updateMatrix(),r.setMatrixAt(t,e.matrix)}),t.add(r),V.push(r)}return O.clear(),{root:t,sun:L,entryGlass:U,dispose(){for(let e of(V.forEach(e=>e.dispose()),L.shadow.dispose(),E))e.dispose(),e.geometry.dispose();for(let e of[o,i,r,n,q])e.dispose();for(let e of[v,M,z.map,P.map,u.aoMap,b.map])e?.dispose();d.forEach(e=>e.dispose())}}}}}]);