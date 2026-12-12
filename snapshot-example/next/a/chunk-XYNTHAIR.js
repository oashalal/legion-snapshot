import{K as Mt,N as Ut,O as Pt,P as zt,T as Tt,a as wt,d as _t,e as V,f as rt,g as St,i as Bt,p as At,y as It}from"/next/a/chunk-XWQRKRLW.js";import{c as l,e as c,g as f}from"/next/a/chunk-EM2DSG5S.js";l();c();f();l();c();f();var $=new Set,nt=!1;function O(r,t,e=2){let n=t&&t.length,i=n?t[0]*e:r.length;$.size&&$.clear();let o=Et(r,0,i,e,!0),s=[];if(!o||o.next===o.prev)return s;let u=0,a=0,h=0;if(n&&(o=Be(r,t,o,e)),r.length>80*e){u=r[0],a=r[1];let d=u,y=a;for(let v=e;v<i;v+=e){let g=r[v],p=r[v+1];g<u&&(u=g),p<a&&(a=p),g>d&&(d=g),p>y&&(y=p)}h=Math.max(d-u,y-a),h=h!==0?32767/h:0}return it(o,s,u,a,h),s}function Et(r,t,e,n,i){let o=null;if(i===De(r,t,e,n)>0)for(let s=t;s<e;s+=n)o=Gt(s/n|0,r[s],r[s+1],o);else for(let s=e-n;s>=t;s-=n)o=Gt(s/n|0,r[s],r[s+1],o);return o&&F(o,o.next)&&(j(o),o=o.next),o}function k(r,t=r){let e=t===r,n=r,i;do i=!1,n!==n.next&&($.size===0||!$.has(n))&&(F(n,n.next)||I(n.prev,n,n.next)===0)?((e||n===t)&&(t=n.prev),nt=!0,j(n),n=n.prev,i=!0):(e||n!==t)&&(n=n.next,i=!e);while(i||n!==t);return t}function it(r,t,e,n,i){i&&Te(r,e,n,i);let o=r,s=!1;for(;r.prev!==r.next;){let u=r.prev,a=r.next;if(I(u,r,a)<0&&(i?we(r,e,n,i):be(r))){t.push(u.i,r.i,a.i),j(r),r=a,o=a;continue}if(r=a,r===o){if(nt=!1,r=k(r),nt){o=r;continue}if(!s){r=_e(r,t),o=r,s=!0;continue}Se(r,t,e,n,i);break}}}function be(r){let t=r.prev,e=r,n=r.next,i=t.x,o=e.x,s=n.x,u=t.y,a=e.y,h=n.y,d=Math.min(i,o,s),y=Math.min(u,a,h),v=Math.max(i,o,s),g=Math.max(u,a,h),p=n.next;for(;p!==t;){if(p.x>=d&&p.x<=v&&p.y>=y&&p.y<=g&&!(i===p.x&&u===p.y)&&J(i,u,o,a,s,h,p.x,p.y)&&I(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function we(r,t,e,n){let i=r.prev,o=r,s=r.next,u=i.x,a=o.x,h=s.x,d=i.y,y=o.y,v=s.y,g=Math.min(u,a,h),p=Math.min(d,y,v),B=Math.max(u,a,h),M=Math.max(d,y,v),x=at(g,p,t,e,n),z=at(B,M,t,e,n),m=r.prevZ;for(;m&&m.z>=x;){if(m.x>=g&&m.x<=B&&m.y>=p&&m.y<=M&&m!==s&&!(u===m.x&&d===m.y)&&J(u,d,a,y,h,v,m.x,m.y)&&I(m.prev,m,m.next)>=0)return!1;m=m.prevZ}let b=r.nextZ;for(;b&&b.z<=z;){if(b.x>=g&&b.x<=B&&b.y>=p&&b.y<=M&&b!==s&&!(u===b.x&&d===b.y)&&J(u,d,a,y,h,v,b.x,b.y)&&I(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _e(r,t){let e=r,n=!1;do{let i=e.prev,o=e.next.next;Rt(i,e,e.next,o,!1)&&H(i,o)&&H(o,i)&&(t.push(i.i,e.i,o.i),j(e),j(e.next),e=r=o,n=!0),e=e.next}while(e!==r);return n?k(e):e}function Se(r,t,e,n,i){let o=r;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&Ge(o,s)){let u=$t(o,s);o=k(o,o.next),u=k(u,u.next),it(o,t,e,n,i),it(u,t,e,n,i);return}s=s.next}o=o.next}while(o!==r)}var ot=!1;function Be(r,t,e,n){let i=[];for(let o=0,s=t.length;o<s;o++){let u=t[o]*n,a=o<s-1?t[o+1]*n:r.length,h=Et(r,u,a,n,!1);h===h.next&&$.add(h),i.push(ke(h))}i.sort(Ae),Me(r.length/n,t.length),Dt(e,e),ot=!0;for(let o=0;o<i.length;o++)e=Ie(i[o],e);return ot=!1,k(e)}function Ae(r,t){return r.x-t.x||r.y-t.y||(r.next.y-r.y)/(r.next.x-r.x)-(t.next.y-t.y)/(t.next.x-t.x)}function Ie(r,t){let e=Pe(r,t);if(!e)return t;let n=$t(e,r),i=n.next;return Dt(e,i.next),k(n,n.next),k(e,e.next)}var Vt=16,A=new Float64Array(0),L=0,st=[],ut=[];function Me(r,t){let e=Math.ceil((r+2*t)/Vt)+t+2;A.length<e*4&&(A=new Float64Array(e*4)),L=0}function Dt(r,t){let e=r;do{let n=L++;st[n]=e;let i=e.x,o=e.y,s=e.x,u=e.y,a=0;do{let d=e.next;e.z=n,d.x<i&&(i=d.x),d.x>s&&(s=d.x),d.y<o&&(o=d.y),d.y>u&&(u=d.y),e=d}while(++a<Vt&&e!==t);ut[n]=e;let h=n*4;A[h]=i,A[h+1]=o,A[h+2]=s,A[h+3]=u}while(e!==t)}function Ue(r,t){let e=r.z*4;t.x<A[e]&&(A[e]=t.x),t.y<A[e+1]&&(A[e+1]=t.y),t.x>A[e+2]&&(A[e+2]=t.x),t.y>A[e+3]&&(A[e+3]=t.y)}function Ct(r){let t=ut[r];for(;t.prev.next!==t;)t=t.next;return ut[r]=t,t}function kt(r){let t=st[r];for(;t.prev.next!==t;)t=t.next;return st[r]=t,t}function Pe(r,t){let e=t,n=r.x,i=r.y,o=-1/0,s;if(F(r,e))return e;for(let v=0,g=0;v<L;v++,g+=4){if(i<A[g+1]||i>A[g+3]||A[g]>n||A[g+2]<=o)continue;let p=Ct(v);e=kt(v);do{if(e.prev.next===e){if(F(r,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let B=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(B<=n&&B>o&&(o=B,s=e.x<e.next.x?e:e.next,B===n))return s}}e=e.next}while(e!==p)}if(!s)return null;let u=s.x,a=s.y,h=Math.min(i,a),d=Math.max(i,a),y=1/0;for(let v=0,g=0;v<L;v++,g+=4){if(A[g+2]<u||A[g]>n||A[g+3]<h||A[g+1]>d)continue;let p=Ct(v);e=kt(v);do{if(e.prev.next===e&&n>=e.x&&e.x>=u&&n!==e.x&&J(i<a?n:o,i,u,a,i<a?o:n,i,e.x,e.y)){let B=Math.abs(i-e.y)/(n-e.x);(H(e,r)||e.y===i&&e.next.y===i&&e.next.x>n)&&(B<y||B===y&&(e.x>s.x||e.x===s.x&&ze(s,e)))&&(s=e,y=B)}e=e.next}while(e!==p)}return s}function ze(r,t){return I(r.prev,r,t.prev)<0&&I(t.next,r,r.next)<0}var U=[],G=[],C=new Uint32Array(0),D=new Uint32Array(0),R=new Uint32Array(256);function Te(r,t,e,n){let i=r,o=0;do i.z=at(i.x,i.y,t,e,n),U[o++]=i,i=i.next;while(i!==r);Ce(o);let s=null;for(let u=0;u<o;u++){let a=U[u];a.prevZ=s,s&&(s.nextZ=a),s=a}s.nextZ=null,U.fill(null,0,o),G.fill(null,0,o)}function Ce(r){if(r<=32){for(let t=1;t<r;t++){let e=U[t],n=e.z,i=t-1;for(;i>=0&&U[i].z>n;)U[i+1]=U[i],i--;U[i+1]=e}return}C.length<r&&(C=new Uint32Array(r),D=new Uint32Array(r),G=new Array(r));for(let t=0;t<r;t++)C[t]=U[t].z;Q(r,U,C,G,D,0),Q(r,G,D,U,C,8),Q(r,U,C,G,D,16),Q(r,G,D,U,C,24)}function Q(r,t,e,n,i,o){R.fill(0);for(let u=0;u<r;u++)R[e[u]>>>o&255]++;let s=0;for(let u=0;u<256;u++){let a=R[u];R[u]=s,s+=a}for(let u=0;u<r;u++){let a=e[u],h=R[a>>>o&255]++;n[h]=t[u],i[h]=a}}function at(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function ke(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function J(r,t,e,n,i,o,s,u){return(i-s)*(t-u)>=(r-s)*(o-u)&&(r-s)*(n-u)>=(e-s)*(t-u)&&(e-s)*(o-u)>=(i-s)*(n-u)}function Ge(r,t){let e=F(r,t)&&I(r.prev,r,r.next)>0&&I(t.prev,t,t.next)>0;return r.next.i!==t.i&&(e||H(r,t)&&H(t,r)&&(I(r.prev,r,t.prev)!==0||I(r,t.prev,t)!==0))&&!Ee(r,t)&&(e||Ve(r,t))}function I(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function F(r,t){return r.x===t.x&&r.y===t.y}function Rt(r,t,e,n,i=!0){let o=I(r,t,e),s=I(r,t,n),u=I(e,n,r),a=I(e,n,t);return(o>0&&s<0||o<0&&s>0)&&(u>0&&a<0||u<0&&a>0)?!0:i?!!(o===0&&X(r,e,t)||s===0&&X(r,n,t)||u===0&&X(e,r,n)||a===0&&X(e,t,n)):!1}function X(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Ee(r,t){let e=Math.min(r.x,t.x),n=Math.max(r.x,t.x),i=Math.min(r.y,t.y),o=Math.max(r.y,t.y),s=r;do{let u=s.next;if(s.x>n&&u.x>n||s.x<e&&u.x<e||s.y>o&&u.y>o||s.y<i&&u.y<i){s=u;continue}if(s.i!==r.i&&u.i!==r.i&&s.i!==t.i&&u.i!==t.i&&Rt(s,u,r,t))return!0;s=u}while(s!==r);return!1}function H(r,t){return I(r.prev,r,r.next)<0?I(r,t,r.next)>=0&&I(r,r.prev,t)>=0:I(r,t,r.prev)<0||I(r,r.next,t)<0}function Ve(r,t){let e=r,n=!1,i=(r.x+t.x)/2,o=(r.y+t.y)/2;do{let s=e.next;e.y>o!=s.y>o&&i<(s.x-e.x)*(o-e.y)/(s.y-e.y)+e.x&&(n=!n),e=s}while(e!==r);return n}function $t(r,t){let e=lt(r.i,r.x,r.y),n=lt(t.i,t.x,t.y),i=r.next,o=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Gt(r,t,e,n){let i=lt(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function j(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ),ot&&Ue(r.prev,r.next)}function lt(r,t,e){return{i:r,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null}}function De(r,t,e,n){let i=0;for(let o=t,s=e-n;o<e;o+=n)i+=(r[s]-r[o])*(r[o+1]+r[s+1]),s=o;return i}var nr=O.default||O;l();c();f();l();c();f();l();c();f();function ct(r,t,e){if(r)for(let n in r){let i=n.toLocaleLowerCase(),o=t[i];if(o){let s=r[n];n==="header"&&(s=s.replace(/@in\s+[^;]+;\s*/g,"").replace(/@out\s+[^;]+;\s*/g,"")),e&&o.push(`//----${e}----//`),o.push(s)}else St(`${n} placement hook does not exist in shader`)}}l();c();f();var Re=/\{\{(.*?)\}\}/g;function ft(r){let t={};return(r.match(Re)?.map(n=>n.replace(/[{()}]/g,""))??[]).forEach(n=>{t[n]=[]}),t}l();c();f();function Ft(r,t){let e,n=/@in\s+([^;]+);/g;for(;(e=n.exec(r))!==null;)t.push(e[1])}function ht(r,t,e=!1){let n=[];Ft(t,n),r.forEach(u=>{u.header&&Ft(u.header,n)});let i=n;e&&i.sort();let o=i.map((u,a)=>`       @location(${a}) ${u},`).join(`
`),s=t.replace(/@in\s+[^;]+;\s*/g,"");return s=s.replace("{{in}}",`
${o}
`),s}l();c();f();function Ht(r,t){let e,n=/@out\s+([^;]+);/g;for(;(e=n.exec(r))!==null;)t.push(e[1])}function $e(r){let e=/\b(\w+)\s*:/g.exec(r);return e?e[1]:""}function Fe(r){let t=/@.*?\s+/g;return r.replace(t,"")}function jt(r,t){let e=[];Ht(t,e),r.forEach(a=>{a.header&&Ht(a.header,e)});let n=0,i=e.sort().map(a=>a.indexOf("builtin")>-1?a:`@location(${n++}) ${a}`).join(`,
`),o=e.sort().map(a=>`       var ${Fe(a)};`).join(`
`),s=`return VSOutput(
            ${e.sort().map(a=>` ${$e(a)}`).join(`,
`)});`,u=t.replace(/@out\s+[^;]+;\s*/g,"");return u=u.replace("{{struct}}",`
${i}
`),u=u.replace("{{start}}",`
${o}
`),u=u.replace("{{return}}",`
${s}
`),u}l();c();f();function xt(r,t){let e=r;for(let n in t){let i=t[n];i.join(`
`).length?e=e.replace(`{{${n}}}`,`//-----${n} START-----//
${i.join(`
`)}
//----${n} FINISH----//`):e=e.replace(`{{${n}}}`,"")}return e}var T=Object.create(null),pt=new Map,He=0;function Zt({template:r,bits:t}){let e=Wt(r,t);if(T[e])return T[e];let{vertex:n,fragment:i}=je(r,t);return T[e]=Yt(n,i,t),T[e]}function Nt({template:r,bits:t}){let e=Wt(r,t);return T[e]||(T[e]=Yt(r.vertex,r.fragment,t)),T[e]}function je(r,t){let e=t.map(s=>s.vertex).filter(s=>!!s),n=t.map(s=>s.fragment).filter(s=>!!s),i=ht(e,r.vertex,!0);i=jt(e,i);let o=ht(n,r.fragment,!0);return{vertex:i,fragment:o}}function Wt(r,t){return t.map(e=>(pt.has(e)||pt.set(e,He++),pt.get(e))).sort((e,n)=>e-n).join("-")+r.vertex+r.fragment}function Yt(r,t,e){let n=ft(r),i=ft(t);return e.forEach(o=>{ct(o.vertex,n,o.name),ct(o.fragment,i,o.name)}),{vertex:xt(r,n),fragment:xt(t,i)}}l();c();f();var Kt=`
    @in aPosition: vec2<f32>;
    @in aUV: vec2<f32>;

    @out @builtin(position) vPosition: vec4<f32>;
    @out vUV : vec2<f32>;
    @out vColor : vec4<f32>;

    {{header}}

    struct VSOutput {
        {{struct}}
    };

    @vertex
    fn main( {{in}} ) -> VSOutput {

        var worldTransformMatrix = globalUniforms.uWorldTransformMatrix;
        var modelMatrix = mat3x3<f32>(
            1.0, 0.0, 0.0,
            0.0, 1.0, 0.0,
            0.0, 0.0, 1.0
          );
        var position = aPosition;
        var uv = aUV;

        {{start}}

        vColor = vec4<f32>(1., 1., 1., 1.);

        {{main}}

        vUV = uv;

        var modelViewProjectionMatrix = globalUniforms.uProjectionMatrix * worldTransformMatrix * modelMatrix;

        vPosition =  vec4<f32>((modelViewProjectionMatrix *  vec3<f32>(position, 1.0)).xy, 0.0, 1.0);

        vColor *= globalUniforms.uWorldColorAlpha;

        {{end}}

        {{return}}
    };
`,Qt=`
    @in vUV : vec2<f32>;
    @in vColor : vec4<f32>;

    {{header}}

    @fragment
    fn main(
        {{in}}
      ) -> @location(0) vec4<f32> {

        {{start}}

        var outColor:vec4<f32>;

        {{main}}

        var finalColor:vec4<f32> = outColor * vColor;

        {{end}}

        return finalColor;
      };
`,Xt=`
    in vec2 aPosition;
    in vec2 aUV;

    out vec4 vColor;
    out vec2 vUV;

    {{header}}

    void main(void){

        mat3 worldTransformMatrix = uWorldTransformMatrix;
        mat3 modelMatrix = mat3(
            1.0, 0.0, 0.0,
            0.0, 1.0, 0.0,
            0.0, 0.0, 1.0
          );
        vec2 position = aPosition;
        vec2 uv = aUV;

        {{start}}

        vColor = vec4(1.);

        {{main}}

        vUV = uv;

        mat3 modelViewProjectionMatrix = uProjectionMatrix * worldTransformMatrix * modelMatrix;

        gl_Position = vec4((modelViewProjectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);

        vColor *= uWorldColorAlpha;

        {{end}}
    }
`,Lt=`

    in vec4 vColor;
    in vec2 vUV;

    out vec4 finalColor;

    {{header}}

    void main(void) {

        {{start}}

        vec4 outColor;

        {{main}}

        finalColor = outColor * vColor;

        {{end}}
    }
`;l();c();f();var Jt={name:"global-uniforms-bit",vertex:{header:`
        struct GlobalUniforms {
            uProjectionMatrix:mat3x3<f32>,
            uWorldTransformMatrix:mat3x3<f32>,
            uWorldColorAlpha: vec4<f32>,
            uResolution: vec2<f32>,
        }

        @group(0) @binding(0) var<uniform> globalUniforms : GlobalUniforms;
        `}};var Ot={name:"global-uniforms-bit",vertex:{header:`
          uniform mat3 uProjectionMatrix;
          uniform mat3 uWorldTransformMatrix;
          uniform vec4 uWorldColorAlpha;
          uniform vec2 uResolution;
        `}};function qt({bits:r,name:t}){let e=Zt({template:{fragment:Qt,vertex:Kt},bits:[Jt,...r]});return zt.from({name:t,vertex:{source:e.vertex,entryPoint:"main"},fragment:{source:e.fragment,entryPoint:"main"}})}function te({bits:r,name:t}){return new Pt({name:t,...Nt({template:{vertex:Xt,fragment:Lt},bits:[Ot,...r]})})}l();c();f();var ee={name:"color-bit",vertex:{header:`
            @in aColor: vec4<f32>;
        `,main:`
            vColor *= vec4<f32>(aColor.rgb * aColor.a, aColor.a);
        `}},re={name:"color-bit",vertex:{header:`
            in vec4 aColor;
        `,main:`
            vColor *= vec4(aColor.rgb * aColor.a, aColor.a);
        `}};l();c();f();var mt={};function Ze(r){let t=[];if(r===1)t.push("@group(1) @binding(0) var textureSource1: texture_2d<f32>;"),t.push("@group(1) @binding(1) var textureSampler1: sampler;");else{let e=0;for(let n=0;n<r;n++)t.push(`@group(1) @binding(${e++}) var textureSource${n+1}: texture_2d<f32>;`),t.push(`@group(1) @binding(${e++}) var textureSampler${n+1}: sampler;`)}return t.join(`
`)}function Ne(r){let t=[];if(r===1)t.push("outColor = textureSampleGrad(textureSource1, textureSampler1, vUV, uvDx, uvDy);");else{t.push("switch vTextureId {");for(let e=0;e<r;e++)e===r-1?t.push("  default:{"):t.push(`  case ${e}:{`),t.push(`      outColor = textureSampleGrad(textureSource${e+1}, textureSampler${e+1}, vUV, uvDx, uvDy);`),t.push("      break;}");t.push("}")}return t.join(`
`)}function ne(r){return mt[r]||(mt[r]={name:"texture-batch-bit",vertex:{header:`
                @in aTextureIdAndRound: vec2<u32>;
                @out @interpolate(flat) vTextureId : u32;
            `,main:`
                vTextureId = aTextureIdAndRound.y;
            `,end:`
                if(aTextureIdAndRound.x == 1)
                {
                    vPosition = vec4<f32>(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
                }
            `},fragment:{header:`
                @in @interpolate(flat) vTextureId: u32;

                ${Ze(r)}
            `,main:`
                var uvDx = dpdx(vUV);
                var uvDy = dpdy(vUV);

                ${Ne(r)}
            `}}),mt[r]}var dt={};function We(r){let t=[];for(let e=0;e<r;e++)e>0&&t.push("else"),e<r-1&&t.push(`if(vTextureId < ${e}.5)`),t.push("{"),t.push(`	outColor = texture(uTextures[${e}], vUV);`),t.push("}");return t.join(`
`)}function ie(r){return dt[r]||(dt[r]={name:"texture-batch-bit",vertex:{header:`
                in vec2 aTextureIdAndRound;
                out float vTextureId;

            `,main:`
                vTextureId = aTextureIdAndRound.y;
            `,end:`
                if(aTextureIdAndRound.x == 1.)
                {
                    gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
                }
            `},fragment:{header:`
                in float vTextureId;

                uniform sampler2D uTextures[${r}];

            `,main:`

                ${We(r)}
            `}}),dt[r]}l();c();f();var oe={name:"round-pixels-bit",vertex:{header:`
            fn roundPixels(position: vec2<f32>, targetSize: vec2<f32>) -> vec2<f32>
            {
                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
            }
        `}},se={name:"round-pixels-bit",vertex:{header:`
            vec2 roundPixels(vec2 position, vec2 targetSize)
            {
                return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
            }
        `}};l();c();f();function vt(r,t,e,n){if(e??(e=0),n??(n=Math.min(r.byteLength-e,t.byteLength)),!(e&7)&&!(n&7)){let i=n/8;new Float64Array(t,0,i).set(new Float64Array(r,e,i))}else if(!(e&3)&&!(n&3)){let i=n/4;new Float32Array(t,0,i).set(new Float32Array(r,e,i))}else new Uint8Array(t).set(new Uint8Array(r,e,n))}l();c();f();var ue={normal:"normal-npm",add:"add-npm",screen:"screen-npm"},Ye=(r=>(r[r.DISABLED=0]="DISABLED",r[r.RENDERING_MASK_ADD=1]="RENDERING_MASK_ADD",r[r.MASK_ACTIVE=2]="MASK_ACTIVE",r[r.INVERSE_MASK_ACTIVE=3]="INVERSE_MASK_ACTIVE",r[r.RENDERING_MASK_REMOVE=4]="RENDERING_MASK_REMOVE",r[r.NONE=5]="NONE",r))(Ye||{});l();c();f();var Ke=["precision mediump float;","void main(void){","float test = 0.1;","%forloop%","gl_FragColor = vec4(0.0);","}"].join(`
`);function Qe(r){let t="";for(let e=0;e<r;++e)e>0&&(t+=`
else `),e<r-1&&(t+=`if(test == ${e}.0){}`);return t}function ae(r,t){if(r===0)throw new Error("Invalid value of `0` passed to `checkMaxIfStatementsInShader`");let e=t.createShader(t.FRAGMENT_SHADER);try{for(;;){let n=Ke.replace(/%forloop%/gi,Qe(r));if(t.shaderSource(e,n),t.compileShader(e),!t.getShaderParameter(e,t.COMPILE_STATUS))r=r/2|0;else break}}finally{t.deleteShader(e)}return r}l();c();f();var le={};function ce(r){let t=le[r];if(t)return t;let e=new Int32Array(r);for(let n=0;n<r;n++)e[n]=n;return t=le[r]=new Bt({uTextures:{value:e,type:"i32",size:r}},{isStatic:!0}),t}l();c();f();l();c();f();l();c();f();var Z=class{constructor(t){typeof t=="number"?this.rawBinaryData=new ArrayBuffer(t):t instanceof Uint8Array?this.rawBinaryData=t.buffer:this.rawBinaryData=t,this.uint32View=new Uint32Array(this.rawBinaryData),this.float32View=new Float32Array(this.rawBinaryData),this.size=this.rawBinaryData.byteLength}get int8View(){return this._int8View||(this._int8View=new Int8Array(this.rawBinaryData)),this._int8View}get uint8View(){return this._uint8View||(this._uint8View=new Uint8Array(this.rawBinaryData)),this._uint8View}get int16View(){return this._int16View||(this._int16View=new Int16Array(this.rawBinaryData)),this._int16View}get int32View(){return this._int32View||(this._int32View=new Int32Array(this.rawBinaryData)),this._int32View}get float64View(){return this._float64Array||(this._float64Array=new Float64Array(this.rawBinaryData)),this._float64Array}get bigUint64View(){return this._bigUint64Array||(this._bigUint64Array=new BigUint64Array(this.rawBinaryData)),this._bigUint64Array}view(t){return this[`${t}View`]}destroy(){this.rawBinaryData=null,this.uint32View=null,this.float32View=null,this.uint16View=null,this._int8View=null,this._uint8View=null,this._int16View=null,this._int32View=null,this._float64Array=null,this._bigUint64Array=null}static sizeOf(t){switch(t){case"int8":case"uint8":return 1;case"int16":case"uint16":return 2;case"int32":case"uint32":case"float32":return 4;default:throw new Error(`${t} isn't a valid view type`)}}};l();c();f();function gt(r,t){return t.alphaMode==="no-premultiply-alpha"&&ue[r]||r}l();c();f();var E=null;function fe(){if(E)return E;let r=Ut();return E=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=ae(E,r),r.getExtension("WEBGL_lose_context")?.loseContext(),E}l();c();f();var q=class{constructor(){this.ids=Object.create(null),this.textures=[],this.count=0}clear(){for(let t=0;t<this.count;t++){let e=this.textures[t];this.textures[t]=null,this.ids[e.uid]=null}this.count=0}};var yt=class{constructor(){this.renderPipeId="batch",this.action="startBatch",this.start=0,this.size=0,this.textures=new q,this.blendMode="normal",this.topology="triangle-strip",this.canBundle=!0}destroy(){this.textures=null,this.gpuBindGroup=null,this.bindGroup=null,this.batcher=null,this.elements=null}},W=[],tt=0;It.register({clear:()=>{if(W.length>0)for(let r of W)r&&r.destroy();W.length=0,tt=0}});function he(){return tt>0?W[--tt]:new yt}function xe(r){r.elements=null,W[tt++]=r}var N=0,pe=class me{constructor(t){this.uid=_t("batcher"),this.dirty=!0,this.batchIndex=0,this.batches=[],this._elements=[],t={...me.defaultOptions,...t},t.maxTextures||(At("v8.8.0","maxTextures is a required option for Batcher now, please pass it in the options"),t.maxTextures=fe());let{maxTextures:e,attributesInitialSize:n,indicesInitialSize:i}=t;this.attributeBuffer=new Z(n*4),this.indexBuffer=new Uint16Array(i),this.maxTextures=e}begin(){this.elementSize=0,this.elementStart=0,this.indexSize=0,this.attributeSize=0;for(let t=0;t<this.batchIndex;t++)xe(this.batches[t]);this.batchIndex=0,this._batchIndexStart=0,this._batchIndexSize=0,this.dirty=!0}add(t){this._elements[this.elementSize++]=t,t._indexStart=this.indexSize,t._attributeStart=this.attributeSize,t._batcher=this,this.indexSize+=t.indexSize,this.attributeSize+=t.attributeSize*this.vertexSize}checkAndUpdateTexture(t,e){let n=t._batch.textures.ids[e._source.uid];return!n&&n!==0?!1:(t._textureId=n,t.texture=e,!0)}updateElement(t){this.dirty=!0;let e=this.attributeBuffer;t.packAsQuad?this.packQuadAttributes(t,e.float32View,e.uint32View,t._attributeStart,t._textureId):this.packAttributes(t,e.float32View,e.uint32View,t._attributeStart,t._textureId)}break(t){let e=this._elements;if(!e[this.elementStart])return;let n=he(),i=n.textures;i.clear();let o=e[this.elementStart],s=gt(o.blendMode,o.texture._source),u=o.topology;this.attributeSize*4>this.attributeBuffer.size&&this._resizeAttributeBuffer(this.attributeSize*4),this.indexSize>this.indexBuffer.length&&this._resizeIndexBuffer(this.indexSize);let a=this.attributeBuffer.float32View,h=this.attributeBuffer.uint32View,d=this.indexBuffer,y=this._batchIndexSize,v=this._batchIndexStart,g="startBatch",p=[],B=this.maxTextures;for(let M=this.elementStart;M<this.elementSize;++M){let x=e[M];e[M]=null;let m=x.texture._source,b=gt(x.blendMode,m),P=s!==b||u!==x.topology;if(m._batchTick===N&&!P){x._textureId=m._textureBindLocation,y+=x.indexSize,x.packAsQuad?(this.packQuadAttributes(x,a,h,x._attributeStart,x._textureId),this.packQuadIndex(d,x._indexStart,x._attributeStart/this.vertexSize)):(this.packAttributes(x,a,h,x._attributeStart,x._textureId),this.packIndex(x,d,x._indexStart,x._attributeStart/this.vertexSize)),x._batch=n,p.push(x);continue}(i.count>=B||P)&&(this._finishBatch(n,v,y-v,i,s,u,t,g,p),g="renderBatch",v=y,s=b,u=x.topology,n=he(),i=n.textures,i.clear(),p=[],++N),m._batchTick=N,x._textureId=m._textureBindLocation=i.count,i.ids[m.uid]=i.count,i.textures[i.count++]=m,x._batch=n,p.push(x),y+=x.indexSize,x.packAsQuad?(this.packQuadAttributes(x,a,h,x._attributeStart,x._textureId),this.packQuadIndex(d,x._indexStart,x._attributeStart/this.vertexSize)):(this.packAttributes(x,a,h,x._attributeStart,x._textureId),this.packIndex(x,d,x._indexStart,x._attributeStart/this.vertexSize))}i.count>0&&(this._finishBatch(n,v,y-v,i,s,u,t,g,p),v=y,++N),this.elementStart=this.elementSize,this._batchIndexStart=v,this._batchIndexSize=y}_finishBatch(t,e,n,i,o,s,u,a,h){t.gpuBindGroup=null,t.bindGroup=null,t.action=a,t.batcher=this,t.textures=i,t.blendMode=o,t.topology=s,t.start=e,t.size=n,t.elements=h,++N,this.batches[this.batchIndex++]=t,u.add(t)}finish(t){this.break(t)}ensureAttributeBuffer(t){t*4<=this.attributeBuffer.size||this._resizeAttributeBuffer(t*4)}ensureIndexBuffer(t){t<=this.indexBuffer.length||this._resizeIndexBuffer(t)}_resizeAttributeBuffer(t){let e=Math.max(t,this.attributeBuffer.size*2),n=new Z(e);vt(this.attributeBuffer.rawBinaryData,n.rawBinaryData),this.attributeBuffer=n}_resizeIndexBuffer(t){let e=this.indexBuffer,n=Math.max(t,e.length*1.5);n+=n%2;let i=n>65535?new Uint32Array(n):new Uint16Array(n);if(i.BYTES_PER_ELEMENT!==e.BYTES_PER_ELEMENT)for(let o=0;o<e.length;o++)i[o]=e[o];else vt(e.buffer,i.buffer);this.indexBuffer=i}packQuadIndex(t,e,n){t[e]=n+0,t[e+1]=n+1,t[e+2]=n+2,t[e+3]=n+0,t[e+4]=n+2,t[e+5]=n+3}packIndex(t,e,n,i){let o=t.indices,s=t.indexSize,u=t.indexOffset,a=t.attributeOffset;for(let h=0;h<s;h++)e[n++]=i+o[h+u]-a}destroy(t={}){if(this.batches!==null){for(let e=0;e<this.batchIndex;e++)xe(this.batches[e]);this.batches=null,this.geometry.destroy(!0),this.geometry=null,t.shader&&(this.shader?.destroy(),this.shader=null);for(let e=0;e<this._elements.length;e++)this._elements[e]&&(this._elements[e]._batch=null);this._elements=null,this.indexBuffer=null,this.attributeBuffer.destroy(),this.attributeBuffer=null}}};pe.defaultOptions={maxTextures:null,attributesInitialSize:4,indicesInitialSize:6};var de=pe;l();c();f();var Xe=new Float32Array(1),Le=new Uint32Array(1),et=class extends Mt{constructor(){let e=new rt({data:Xe,label:"attribute-batch-buffer",usage:V.VERTEX|V.COPY_DST,shrinkToFit:!1}),n=new rt({data:Le,label:"index-batch-buffer",usage:V.INDEX|V.COPY_DST,shrinkToFit:!1}),i=24;super({attributes:{aPosition:{buffer:e,format:"float32x2",stride:i,offset:0},aUV:{buffer:e,format:"float32x2",stride:i,offset:8},aColor:{buffer:e,format:"unorm8x4",stride:i,offset:16},aTextureIdAndRound:{buffer:e,format:"uint16x2",stride:i,offset:20}},indexBuffer:n})}};l();c();f();var Y=class extends Tt{constructor(t){let e=te({name:"batch",bits:[re,ie(t),se]}),n=qt({name:"batch",bits:[ee,ne(t),oe]});super({glProgram:e,gpuProgram:n,resources:{batchSamplers:ce(t)}}),this.maxTextures=t}};var K=null,ve=class ge extends de{constructor(t){super(t),this.geometry=new et,this.name=ge.extension.name,this.vertexSize=6,K??(K=new Y(t.maxTextures)),this.shader=K}packAttributes(t,e,n,i,o){let s=o<<16|t.roundPixels&65535,u=t.transform,a=u.a,h=u.b,d=u.c,y=u.d,v=u.tx,g=u.ty,{positions:p,uvs:B}=t,M=t.color,x=t.attributeOffset,z=x+t.attributeSize;for(let m=x;m<z;m++){let b=m*2,P=p[b],bt=p[b+1];e[i++]=a*P+d*bt+v,e[i++]=y*bt+h*P+g,e[i++]=B[b],e[i++]=B[b+1],n[i++]=M,n[i++]=s}}packQuadAttributes(t,e,n,i,o){let s=t.texture,u=t.transform,a=u.a,h=u.b,d=u.c,y=u.d,v=u.tx,g=u.ty,p=t.bounds,B=p.maxX,M=p.minX,x=p.maxY,z=p.minY,m=s.uvs,b=t.color,P=o<<16|t.roundPixels&65535;e[i+0]=a*M+d*z+v,e[i+1]=y*z+h*M+g,e[i+2]=m.x0,e[i+3]=m.y0,n[i+4]=b,n[i+5]=P,e[i+6]=a*B+d*z+v,e[i+7]=y*z+h*B+g,e[i+8]=m.x1,e[i+9]=m.y1,n[i+10]=b,n[i+11]=P,e[i+12]=a*B+d*x+v,e[i+13]=y*x+h*B+g,e[i+14]=m.x2,e[i+15]=m.y2,n[i+16]=b,n[i+17]=P,e[i+18]=a*M+d*x+v,e[i+19]=y*x+h*M+g,e[i+20]=m.x3,e[i+21]=m.y3,n[i+22]=b,n[i+23]=P}_updateMaxTextures(t){this.shader.maxTextures!==t&&(K=new Y(t),this.shader=K)}destroy(){this.shader=null,super.destroy()}};ve.extension={type:[wt.Batcher],name:"default"};var zi=ve;l();c();f();var ye=class{constructor(t){this.items=Object.create(null);let{renderer:e,type:n,onUnload:i,priority:o,name:s}=t;this._renderer=e,e.gc.addResourceHash(this,"items",n,o??0),this._onUnload=i,this.name=s}add(t){return this.items[t.uid]?!1:(this.items[t.uid]=t,t.once("unload",this.remove,this),t._gcLastUsed=this._renderer.gc.now,!0)}remove(t,...e){if(!this.items[t.uid])return;let n=t._gpuData[this._renderer.uid];n&&(this._onUnload?.(t,...e),t.off("unload",this.remove,this),n.destroy(),t._gpuData[this._renderer.uid]=null,this.items[t.uid]=null)}removeAll(...t){Object.values(this.items).forEach(e=>e&&this.remove(e,...t))}destroy(...t){this.removeAll(...t),this.items=Object.create(null),this._renderer=null,this._onUnload=null}};export{nr as a,Z as b,qt as c,te as d,ee as e,re as f,ne as g,ie as h,oe as i,se as j,vt as k,Ye as l,gt as m,ae as n,ce as o,zi as p,ye as q};
