const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./physics-CFdHVmgc.js","./index-DnQDX0_b.js","./index-B8nc9Ox1.css"])))=>i.map(i=>d[i]);
import{s as hs,p as pl,a as th,g as vo,b as wt,c as re,m as _o,d as Mo,e as Er,t as Be,_ as id,f as eh}from"./index-DnQDX0_b.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cc="188",sd=0,nh=1,rd=2,Cr=1,ad=2,Tr=3,vs=0,yn=1,en=2,ps=0,Pr=1,Ti=2,ih=3,sh=4,od=5,qs=100,ld=101,cd=102,hd=103,ud=104,fd=200,dd=201,pd=202,md=203,Uu=204,zu=205,gd=206,xd=207,vd=208,_d=209,Md=210,yd=211,Sd=212,bd=213,wd=214,ml=0,gl=1,xl=2,Ur=3,vl=4,_l=5,Ml=6,yl=7,Fu=0,Ed=1,Td=2,Ai=0,hc=1,uc=2,fc=3,lo=4,dc=5,pc=6,mc=7,Ou=300,Wi=301,_s=302,Oa=303,Ba=304,Sl=1e3,Ei=1001,bl=1002,Fe=1003,yo=1004,rh=1005,vn=1006,Ad=1007,Js=1008,Nn=1009,Bu=1010,ku=1011,zr=1012,gc=1013,hi=1014,Un=1015,hn=1016,xc=1017,vc=1018,Qs=1020,Gu=35902,Hu=35899,Vu=1021,Wu=1022,li=1023,Pi=1026,yi=1027,co=1028,_c=1029,Ms=1030,Mc=1031,yc=1033,ka=33776,Ga=33777,Ha=33778,Va=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Pl=37496,Ll=37488,Il=37489,Ya=37490,Dl=37491,Nl=37808,Ul=37809,zl=37810,Fl=37811,Ol=37812,Bl=37813,kl=37814,Gl=37815,Hl=37816,Vl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Kl=36492,$l=36494,Zl=36495,Jl=36283,Ql=36284,Ka=36285,jl=36286,Rd=3200,tc=0,Cd=1,ki="",ke="srgb",$a="srgb-linear",Za="linear",Me="srgb",So=7680,Pd=519,Ld=512,Id=513,Dd=514,Xu=515,Nd=516,Ud=517,qu=518,Yu=519,Ku=35044,$u=35048,ah="300 es",Jn=2e3,Fr=2001;function zd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ja(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Fd(){const s=Ja("canvas");return s.style.display="block",s}const oh={};function Qa(...s){const t="THREE."+s.shift();console.log(t,...s)}function Zu(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Vt(...s){s=Zu(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function me(...s){s=Zu(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Qn(...s){const t=s.join(" ");t in oh||(oh[t]=!0,Vt(...s))}function Od(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Bd={[ml]:ml,[xl]:Ml,[vl]:vl,[Ur]:_l,[gl]:gl,[Ml]:xl,[yl]:yl,[_l]:Ur};class bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bo=Math.PI/180,ja=180/Math.PI;function $i(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[s&255]+an[s>>8&255]+an[s>>16&255]+an[s>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function jt(s,t,e){return Math.max(t,Math.min(e,s))}function kd(s,t){return(s%t+t)%t}function wo(s,t,e){return(1-e)*s+e*t}function ec(s){return Math.pow(2,Math.floor(Math.log2(s)))}function ho(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ju(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=ho(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Qu(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=ho(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}class tt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Hn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+v*o;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Eo=new C,lh=new Hn;class Kt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],v=i[0],m=i[3],g=i[6],_=i[1],w=i[4],M=i[7],T=i[2],E=i[5],x=i[8];return r[0]=a*v+o*_+l*T,r[3]=a*m+o*w+l*E,r[6]=a*g+o*M+l*x,r[1]=c*v+h*_+u*T,r[4]=c*m+h*w+u*E,r[7]=c*g+h*M+u*x,r[2]=f*v+d*_+p*T,r[5]=f*m+d*w+p*E,r[8]=f*g+d*M+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const To=new Kt,ch=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gd(){const s={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(i.r=Zs(i.r),i.g=Zs(i.g),i.b=Zs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?Za:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$a]:{primaries:t,whitePoint:n,transfer:Za,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:ch,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),s}const ce=Gd();function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Zs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Es;class Hd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Ja("canvas")),Es.width=t.width,Es.height=t.height;const i=Es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ja("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vd=0;class Sc{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ao(i[a].image)):r.push(Ao(i[a]))}else r=Ao(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ao(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}let Wd=0;const Ro=new C;class un extends bs{constructor(t=un.DEFAULT_IMAGE,e=un.DEFAULT_MAPPING,n=Ei,i=Ei,r=vn,a=Js,o=li,l=Nn,c=un.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=$i(),this.name="",this.source=new Sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sl:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sl:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ou;un.DEFAULT_ANISOTROPY=1;class Pe{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=jt(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(c+1)/2,M=(d+1)/2,T=(g+1)/2,E=(h+f)/4,x=(u+v)/4,S=(p+m)/4;return w>M&&w>T?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=E/n,r=x/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=E/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Xd extends bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Sc(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Xd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ju extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class qd extends un{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ae{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,v,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,p,v,m){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,p=o*h,v=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yd,t,Kd)}lookAt(t,e,n){const i=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ii.crossVectors(n,Pn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ii.crossVectors(n,Pn)),Ii.normalize(),Qr.crossVectors(Pn,Ii),i[0]=Ii.x,i[4]=Qr.x,i[8]=Pn.x,i[1]=Ii.y,i[5]=Qr.y,i[9]=Pn.y,i[2]=Ii.z,i[6]=Qr.z,i[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],w=n[7],M=n[11],T=n[15],E=i[0],x=i[4],S=i[8],P=i[12],A=i[1],D=i[5],N=i[9],I=i[13],F=i[2],G=i[6],W=i[10],H=i[14],Q=i[3],X=i[7],j=i[11],ht=i[15];return r[0]=a*E+o*A+l*F+c*Q,r[4]=a*x+o*D+l*G+c*X,r[8]=a*S+o*N+l*W+c*j,r[12]=a*P+o*I+l*H+c*ht,r[1]=h*E+u*A+f*F+d*Q,r[5]=h*x+u*D+f*G+d*X,r[9]=h*S+u*N+f*W+d*j,r[13]=h*P+u*I+f*H+d*ht,r[2]=p*E+v*A+m*F+g*Q,r[6]=p*x+v*D+m*G+g*X,r[10]=p*S+v*N+m*W+g*j,r[14]=p*P+v*I+m*H+g*ht,r[3]=_*E+w*A+M*F+T*Q,r[7]=_*x+w*D+M*G+T*X,r[11]=_*S+w*N+M*W+T*j,r[15]=_*P+w*I+M*H+T*ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*f,w=o*d-c*u,M=o*f-l*u,T=a*d-c*h,E=a*f-l*h,x=a*u-o*h;return e*(v*_-m*w+g*M)-n*(p*_-m*T+g*E)+i*(p*w-v*T+g*x)-r*(p*M-v*E+m*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,w=e*l-i*a,M=e*c-r*a,T=n*l-i*o,E=n*c-r*o,x=i*c-r*l,S=h*v-u*p,P=h*m-f*p,A=h*g-d*p,D=u*m-f*v,N=u*g-d*v,I=f*g-d*m,F=_*I-w*N+M*D+T*A-E*P+x*S;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/F;return t[0]=(o*I-l*N+c*D)*G,t[1]=(i*N-n*I-r*D)*G,t[2]=(v*x-m*E+g*T)*G,t[3]=(f*E-u*x-d*T)*G,t[4]=(l*A-a*I-c*P)*G,t[5]=(e*I-i*A+r*P)*G,t[6]=(m*M-p*x-g*w)*G,t[7]=(h*x-f*M+d*w)*G,t[8]=(a*N-o*A+c*S)*G,t[9]=(n*A-e*N-r*S)*G,t[10]=(p*E-v*M+g*_)*G,t[11]=(u*M-h*E-d*_)*G,t[12]=(o*P-a*D-l*S)*G,t[13]=(e*D-n*P+i*S)*G,t[14]=(v*w-p*T-m*_)*G,t[15]=(h*T-u*w+f*_)*G,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,v=a*h,m=a*u,g=o*u,_=l*c,w=l*h,M=l*u,T=n.x,E=n.y,x=n.z;return i[0]=(1-(v+g))*T,i[1]=(d+M)*T,i[2]=(p-w)*T,i[3]=0,i[4]=(d-M)*E,i[5]=(1-(f+g))*E,i[6]=(m+_)*E,i[7]=0,i[8]=(p+w)*x,i[9]=(m-_)*x,i[10]=(1-(f+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ts.set(i[0],i[1],i[2]).length();const o=Ts.set(i[4],i[5],i[6]).length(),l=Ts.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Xn.copy(this);const c=1/a,h=1/o,u=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Jn,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Jn,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Jn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Fr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ts=new C,Xn=new ae,Yd=new C(0,0,0),Kd=new C(1,1,1),Ii=new C,Qr=new C,Pn=new C,uh=new ae,fh=new Hn;class Xi{constructor(t=0,e=0,n=0,i=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class tf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $d=0;const dh=new C,As=new Hn,di=new ae,jr=new C,cr=new C,Zd=new C,Jd=new Hn,ph=new C(1,0,0),mh=new C(0,1,0),gh=new C(0,0,1),xh={type:"added"},Qd={type:"removed"},Rs={type:"childadded",child:null},Co={type:"childremoved",child:null};let Po=!0,Lo=!0;class fn extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const t=new C,e=new Xi,n=new Hn,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new Kt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Po,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?jr.copy(t):jr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(cr,jr,this.up):di.lookAt(jr,cr,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),As.setFromRotationMatrix(di),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Co.child=t,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Jd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Po=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=t}}fn.DEFAULT_UP=new C(0,1,0);class Yt extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jd={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function Do(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=kd(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Do(a,r,t+1/3),this.g=Do(a,r,t),this.b=Do(a,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ce.workingToColorSpace(on.copy(this),t),Math.round(jt(on.r*255,0,255))*65536+Math.round(jt(on.g*255,0,255))*256+Math.round(jt(on.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(on.copy(this),e);const n=on.r,i=on.g,r=on.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=ke){ce.workingToColorSpace(on.copy(this),t);const e=on.r,n=on.g,i=on.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(ji),qn.s===0&&(qn.h=ji.h),ji.s===0&&(ji.h=qn.h);const n=wo(qn.h,ji.h,e),i=wo(qn.s,ji.s,e),r=wo(qn.l,ji.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Lt;Lt.NAMES=ef;class bc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new bc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class vh extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Yn=new C,pi=new C,No=new C,mi=new C,Cs=new C,Ps=new C,_h=new C,Uo=new C,zo=new C,Fo=new C,Oo=new Pe,Bo=new Pe,ko=new Pe;class Si{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Yn.subVectors(t,e),i.cross(Yn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Yn.subVectors(i,e),pi.subVectors(n,e),No.subVectors(t,e);const a=Yn.dot(Yn),o=Yn.dot(pi),l=Yn.dot(No),c=pi.dot(pi),h=pi.dot(No),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Oo.setScalar(0),Bo.setScalar(0),ko.setScalar(0),Oo.fromBufferAttribute(t,e),Bo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Oo,r.x),a.addScaledVector(Bo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(t,e,n,i){return Yn.subVectors(n,e),pi.subVectors(t,e),Yn.cross(pi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Yn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Si.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Cs.subVectors(i,n),Ps.subVectors(r,n),Uo.subVectors(t,n);const l=Cs.dot(Uo),c=Ps.dot(Uo);if(l<=0&&c<=0)return e.copy(n);zo.subVectors(t,i);const h=Cs.dot(zo),u=Ps.dot(zo);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Cs,a);Fo.subVectors(t,r);const d=Cs.dot(Fo),p=Ps.dot(Fo);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ps,o);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return _h.subVectors(r,i),o=(u-h)/(u-h+(d-p)),e.copy(i).addScaledVector(_h,o);const g=1/(m+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class ws{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ta.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(t.matrixWorld),this.union(ta)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),ea.subVectors(this.max,hr),Ls.subVectors(t.a,hr),Is.subVectors(t.b,hr),Ds.subVectors(t.c,hr),!Go(tp,Ls,Is,Ds,ea)))return!1;Di.subVectors(Is,Ls),Ni.subVectors(Ds,Is),ts.subVectors(Ls,Ds);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ts.z,ts.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ts.z,0,-ts.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ts.y,ts.x,0];return Go(e,Ls,Is,Ds,ea)?(na.crossVectors(Di,Ni),e=[na.x,na.y,na.z],Go(e,Ls,Is,Ds,ea)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const gi=[new C,new C,new C,new C,new C,new C,new C,new C],Kn=new C,ta=new ws,Ls=new C,Is=new C,Ds=new C,Di=new C,Ni=new C,ts=new C,hr=new C,ea=new C,na=new C,es=new C,tp=[1,0,0,0,1,0,0,0,1];function Go(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){es.fromArray(s,r);const o=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const We=new C,ia=new tt;let ep=0;class Cn extends bs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?ho(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qu(t,this.array)}}class nf extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sf extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const np=new ws,ur=new C,Ho=new C;class $r{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):np.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);const e=ur.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ur,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Ho)),this.expandByPoint(ur.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ip=0;const Fn=new ae,Vo=new fn,Ns=new C,Ln=new ws,fr=new ws,ni=new C,sa=new C,ra=new C;class Je extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zd(t)?sf:nf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Vo.lookAt(t),Vo.updateMatrix(),this.applyMatrix4(Vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,Ln.min),ra.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(sa.addVectors(Ln.min,fr.min),ra.addVectors(Ln.max,fr.max),Ln.expandByPoint(sa),Ln.expandByPoint(ra)):(Ln.expandByPoint(fr.min),Ln.expandByPoint(fr.max))}Ln.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ni.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ni));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),ni.add(Ns)),i=Math.max(i,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new C,l[P]=new C;const h=new C,u=new C,f=new C,d=new tt,p=new tt,v=new tt,m=new C,g=new C;function _(P,A,D){c[P]=c[A]=c[D]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,D),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,D),u.sub(h),f.sub(h),p.sub(d),v.sub(d);const N=1/(p.x*v.y-v.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(N),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(N),o[P].add(m),o[A].add(m),o[D].add(m),l[P].add(g),l[A].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,A=w.length;P<A;++P){const D=w[P],N=D.start,I=D.count;for(let F=N,G=Math.min(t.count,N+I);F<G;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const M=new C,T=new C,E=new C,x=new C;function S(P){E.fromBufferAttribute(i,P),x.copy(E);const A=o[P];M.copy(A),M.sub(E.multiplyScalar(E.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,A);const N=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,N)}for(let P=0,A=n.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){const p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ni.fromBufferAttribute(t,e),ni.normalize(),t.setXYZ(e,ni.x,ni.y,ni.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Cn(f,h,u)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Je,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Mh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Mh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Mh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=$i()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const pn=new C;class to{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?ho(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new to(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ju(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qu(t,this.data.array)}}const Wo=new C,rp=new C,ap=new Kt;class Oi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Wo.subVectors(n,e).cross(rp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta(Wo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ap.getNormalMatrix(t),i=this.coplanarPoint(Wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let op=0;class ir extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Pr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uu,this.blendDst=zu,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class rf extends ir{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Us;const dr=new C,zs=new C,Fs=new C,Os=new tt,pr=new tt,af=new ae,aa=new C,mr=new C,oa=new C,yh=new tt,Xo=new tt,Sh=new tt;class lp extends fn{constructor(t=new rf){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Je;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sp(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new to(n,3,0,!1)),Us.setAttribute("uv",new to(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Fs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;la(aa.set(-.5,-.5,0),Fs,a,zs,i,r),la(mr.set(.5,-.5,0),Fs,a,zs,i,r),la(oa.set(.5,.5,0),Fs,a,zs,i,r),yh.set(0,0),Xo.set(1,0),Sh.set(1,1);let o=t.ray.intersectTriangle(aa,mr,oa,!1,dr);if(o===null&&(la(mr.set(-.5,.5,0),Fs,a,zs,i,r),Xo.set(0,1),o=t.ray.intersectTriangle(aa,oa,mr,!1,dr),o===null))return;const l=t.ray.origin.distanceTo(dr);l<t.near||l>t.far||e.push({distance:l,point:dr.clone(),uv:Si.getInterpolation(dr,aa,mr,oa,yh,Xo,Sh,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function la(s,t,e,n,i,r){Os.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(pr.x=r*Os.x-i*Os.y,pr.y=i*Os.x+r*Os.y):pr.copy(Os),s.copy(t),s.x+=pr.x,s.y+=pr.y,s.applyMatrix4(af)}const xi=new C,qo=new C,ca=new C,ha=new C;class cp{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){qo.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),ha.copy(this.origin).sub(qo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ca),o=ha.dot(this.direction),l=-ha.dot(ca),c=ha.lengthSq(),h=Math.abs(1-a*a);let u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(qo).addScaledVector(ca,f),d}intersectSphere(t,e){if(t.radius<0)return null;xi.subVectors(t.center,this.origin);const n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,w=n.z-a.z,M=Math.abs(l),T=Math.abs(c),E=Math.abs(h);let x,S,P,A,D,N,I,F,G,W,H,Q;if(M>=T&&M>=E?(P=l,N=u,G=p,Q=g,l>=0?(x=c,S=h,A=f,D=d,I=v,F=m,W=_,H=w):(x=h,S=c,A=d,D=f,I=m,F=v,W=w,H=_)):T>=E?(P=c,N=f,G=v,Q=_,c>=0?(x=h,S=l,A=d,D=u,I=m,F=p,W=w,H=g):(x=l,S=h,A=u,D=d,I=p,F=m,W=g,H=w)):(P=h,N=d,G=m,Q=w,h>=0?(x=l,S=c,A=u,D=f,I=p,F=v,W=g,H=_):(x=c,S=l,A=f,D=u,I=v,F=p,W=_,H=g)),P===0)return null;const X=x/P,j=S/P,ht=1/P,bt=A-X*N,Xt=D-j*N,Y=I-X*G,gt=F-j*G,Tt=W-X*Q,zt=H-j*Q,xt=Tt*gt-zt*Y,Ft=bt*zt-Xt*Tt,Ae=Y*Xt-gt*bt;if(i){if(xt<0||Ft<0||Ae<0)return null}else if((xt<0||Ft<0||Ae<0)&&(xt>0||Ft>0||Ae>0))return null;const Ot=xt+Ft+Ae;if(Ot===0)return null;const ee=ht*(xt*N+Ft*G+Ae*Q);return(Ot>0?ee<0:ee>0)?null:this.at(ee/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ge extends ir{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const bh=new ae,ns=new cp,ua=new $r,wh=new C,fa=new C,da=new C,pa=new C,Eh=new C,Th=new C,Ah=new C,ma=new tt,ga=new tt,xa=new tt,Yo=new Pe,va=new Pe,Rh=new C,_a=new C;class te extends fn{constructor(t=new Je,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){va.setScalar(0);for(let c=0,h=a.length;c<h;c++){const u=l[c];u!==0&&(Yo.fromBufferAttribute(a[c],e),o?va.addScaledVector(Yo,u):va.addScaledVector(Yo.sub(n),u))}n.add(va)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(ua.containsPoint(ns.origin)===!1&&(ns.intersectSphere(ua,wh)===null||ns.origin.distanceToSquared(wh)>(t.far-t.near)**2))&&(bh.copy(r).invert(),ns.copy(t.ray).applyMatrix4(bh),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,T=w;M<T;M+=3){const E=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);i=Ma(this,g,t,n,c,h,u,E,x,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const _=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);i=Ma(this,a,t,n,c,h,u,_,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=f.length;p<v;p++){const m=f[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,T=w;M<T;M+=3){const E=M,x=M+1,S=M+2;i=Ma(this,g,t,n,c,h,u,E,x,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){const _=m,w=m+1,M=m+2;i=Ma(this,a,t,n,c,h,u,_,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function hp(s,t,e,n,i,r,a,o){let l;if(t.side===yn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===vs,o),l===null)return null;_a.copy(o),_a.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:s}}function Ma(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,fa),s.getVertexAttribute("position",l,da),s.getVertexAttribute("position",c,pa);const h=hp(s,t,e,n,fa,da,pa,Rh);if(h){const u=new C;Si.getBarycoord(Rh,fa,da,pa,u),i&&(s.getVertexAttribute("uv",o,ma),s.getVertexAttribute("uv",l,ga),s.getVertexAttribute("uv",c,xa),h.uv=new tt().addScaledVector(ma,u.x).addScaledVector(ga,u.y).addScaledVector(xa,u.z)),r&&(s.getVertexAttribute("uv1",o,ma),s.getVertexAttribute("uv1",l,ga),s.getVertexAttribute("uv1",c,xa),h.uv1=new tt().addScaledVector(ma,u.x).addScaledVector(ga,u.y).addScaledVector(xa,u.z)),a&&(s.getVertexAttribute("normal",o,Eh),s.getVertexAttribute("normal",l,Th),s.getVertexAttribute("normal",c,Ah),h.normal=new C().addScaledVector(Eh,u.x).addScaledVector(Th,u.y).addScaledVector(Ah,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new C,materialIndex:0};Si.getNormal(fa,da,pa,f.normal),h.face=f,h.barycoord=u}return h}class wc extends un{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Fe,h=Fe,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Or extends Cn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Bs=new ae,Ch=new ae,ya=[],Ph=new ws,up=new ae,gr=new te,xr=new $r;class ci extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,up)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),Ph.copy(t.boundingBox).applyMatrix4(Bs),this.boundingBox.union(Ph)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $r),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Bs),xr.copy(t.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Bs),Ch.multiplyMatrices(n,Bs),gr.matrixWorld=Ch,gr.raycast(t,ya);for(let a=0,o=ya.length;a<o;a++){const l=ya[a];l.instanceId=r,l.object=this,e.push(l)}ya.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wc(new Float32Array(i*this.count),i,this.count,co,Un));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const is=new $r,fp=new tt(.5,.5),Sa=new C;class Br{constructor(t=new Oi,e=new Oi,n=new Oi,i=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],w=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,g-p,T-_).normalize(),i[1].setComponents(c+a,d+h,g+p,T+_).normalize(),i[2].setComponents(c+o,d+u,g+v,T+w).normalize(),i[3].setComponents(c-o,d-u,g-v,T-w).normalize(),n)i[4].setComponents(l,f,m,M).normalize(),i[5].setComponents(c-l,d-f,g-m,T-M).normalize();else if(i[4].setComponents(c-l,d-f,g-m,T-M).normalize(),e===Jn)i[5].setComponents(c+l,d+f,g+m,T+M).normalize();else if(e===Fr)i[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);const e=fp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Sa.x=i.normal.x>0?t.max.x:t.min.x,Sa.y=i.normal.y>0?t.max.y:t.min.y,Sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Lh=new ae;class Ec{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Lh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Br),n[i].setFromProjectionMatrix(Lh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Br),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Ec().copy(this)}}class of extends un{constructor(t=[],e=Wi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ti extends un{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class js extends un{constructor(t,e,n=hi,i,r,a,o=Fe,l=Fe,c,h=Pi,u=1){if(h!==Pi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class lf extends js{constructor(t,e=hi,n=Wi,i,r,a=Fe,o=Fe,l,c=Pi){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class cf extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ke extends Je{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2));function p(v,m,g,_,w,M,T,E,x,S,P){const A=M/x,D=T/S,N=M/2,I=T/2,F=E/2,G=x+1,W=S+1;let H=0,Q=0;const X=new C;for(let j=0;j<W;j++){const ht=j*D-I;for(let bt=0;bt<G;bt++){const Xt=bt*A-N;X[v]=Xt*_,X[m]=ht*w,X[g]=F,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=E>0?1:-1,h.push(X.x,X.y,X.z),u.push(bt/x),u.push(1-j/S),H+=1}}for(let j=0;j<S;j++)for(let ht=0;ht<x;ht++){const bt=f+ht+G*j,Xt=f+ht+G*(j+1),Y=f+(ht+1)+G*(j+1),gt=f+(ht+1)+G*j;l.push(bt,Xt,gt),l.push(Xt,Y,gt),Q+=6}o.addGroup(d,Q,P),d+=Q,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Bn extends Je{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,v=i+1,m=new C,g=new C;for(let _=0;_<=p;_++){let w=0,M=0,T=0,E=0;if(_<=n){const P=_/n,A=P*Math.PI/2;M=-h-t*Math.cos(A),T=t*Math.sin(A),E=-t*Math.cos(A),w=P*u}else if(_<=n+r){const P=(_-n)/r;M=-h+P*e,T=t,E=0,w=u+P*f}else{const P=(_-n-r)/n,A=P*Math.PI/2;M=h+t*Math.sin(A),T=t*Math.cos(A),E=t*Math.sin(A),w=u+f+P*u}const x=Math.max(0,Math.min(1,w/d));let S=0;_===0?S=-.5/i:_===p&&(S=.5/i);for(let P=0;P<=i;P++){const A=P/i,D=A*Math.PI*2,N=Math.sin(D),I=Math.cos(D);g.x=-T*I,g.y=M,g.z=T*N,o.push(g.x,g.y,g.z),m.set(-T*I,E,T*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+S,x)}if(_>0){const P=(_-1)*v;for(let A=0;A<i;A++){const D=P+A,N=P+A+1,I=_*v+A,F=_*v+A+1;a.push(D,N,I),a.push(N,F,I)}}}this.setIndex(a),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Tc extends Je{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new C,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class jn extends Je{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const v=[],m=n/2;let g=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ge(u,3)),this.setAttribute("normal",new ge(f,3)),this.setAttribute("uv",new ge(d,2));function _(){const M=new C,T=new C;let E=0;const x=(e-t)/n;for(let S=0;S<=r;S++){const P=[],A=S/r,D=A*(e-t)+t;for(let N=0;N<=i;N++){const I=N/i,F=I*l+o,G=Math.sin(F),W=Math.cos(F);T.x=D*G,T.y=-A*n+m,T.z=D*W,u.push(T.x,T.y,T.z),M.set(G,x,W).normalize(),f.push(M.x,M.y,M.z),d.push(I,1-A),P.push(p++)}v.push(P)}for(let S=0;S<i;S++)for(let P=0;P<r;P++){const A=v[P][S],D=v[P+1][S],N=v[P+1][S+1],I=v[P][S+1];(t>0||P!==0)&&(h.push(A,D,I),E+=3),(e>0||P!==r-1)&&(h.push(D,N,I),E+=3)}c.addGroup(g,E,0),g+=E}function w(M){const T=p,E=new tt,x=new C;let S=0;const P=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;const D=p;for(let N=0;N<=i;N++){const F=N/i*l+o,G=Math.cos(F),W=Math.sin(F);x.x=P*W,x.y=m*A,x.z=P*G,u.push(x.x,x.y,x.z),f.push(0,A,0),E.x=G*.5+.5,E.y=W*.5*A+.5,d.push(E.x,E.y),p++}for(let N=0;N<i;N++){const I=T+N,F=D+N;M===!0?h.push(F,F+1,I):h.push(F+1,F,I),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class uo extends jn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new uo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ac extends Je{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const w=new C,M=new C,T=new C;for(let E=0;E<e.length;E+=3)d(e[E+0],w),d(e[E+1],M),d(e[E+2],T),l(w,M,T,_)}function l(_,w,M,T){const E=T+1,x=[];for(let S=0;S<=E;S++){x[S]=[];const P=_.clone().lerp(M,S/E),A=w.clone().lerp(M,S/E),D=E-S;for(let N=0;N<=D;N++)N===0&&S===E?x[S][N]=P:x[S][N]=P.clone().lerp(A,N/D)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){const A=Math.floor(P/2);P%2===0?(f(x[S][A+1]),f(x[S+1][A]),f(x[S][A])):(f(x[S][A+1]),f(x[S+1][A+1]),f(x[S+1][A]))}}function c(_){const w=new C;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){const _=new C;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];const M=m(_)/2/Math.PI+.5,T=g(_)/Math.PI+.5;a.push(M,1-T)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){const w=a[_+0],M=a[_+2],T=a[_+4],E=Math.max(w,M,T),x=Math.min(w,M,T);E>.9&&x<.1&&(w<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,w){const M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){const _=new C,w=new C,M=new C,T=new C,E=new tt,x=new tt,S=new tt;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),w.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),E.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(_).add(w).add(M).divideScalar(3);const D=m(T);v(E,A+0,_,D),v(x,A+2,w,D),v(S,A+4,M,D)}}function v(_,w,M,T){T<0&&_.x===1&&(a[w]=_.x-1),M.x===0&&M.z===0&&(a[w]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ac(t.vertices,t.indices,t.radius,t.detail)}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new tt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,i=[],r=[],a=[],o=new C,l=new ae;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(jt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Rc extends ui{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dp extends Rc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Cc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Ih=new C,Dh=new C,Ko=new Cc,$o=new Cc,Zo=new Cc;class Pc extends ui{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Dh.subVectors(i[0],i[1]).add(i[0]),c=Dh);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ih.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ih),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Ko.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),$o.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),Zo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Ko.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),$o.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Zo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Ko.calc(l),$o.calc(l),Zo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Nh(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function pp(s,t){const e=1-s;return e*e*t}function mp(s,t){return 2*(1-s)*s*t}function gp(s,t){return s*s*t}function Lr(s,t,e,n){return pp(s,t)+mp(s,e)+gp(s,n)}function xp(s,t){const e=1-s;return e*e*e*t}function vp(s,t){const e=1-s;return 3*e*e*s*t}function _p(s,t){return 3*(1-s)*s*s*t}function Mp(s,t){return s*s*s*t}function Ir(s,t,e,n,i){return xp(s,t)+vp(s,e)+_p(s,n)+Mp(s,i)}class hf extends ui{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(t,i.x,r.x,a.x,o.x),Ir(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yp extends ui{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(t,i.x,r.x,a.x,o.x),Ir(t,i.y,r.y,a.y,o.y),Ir(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uf extends ui{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sp extends ui{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ff extends ui{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,i.x,r.x,a.x),Lr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bp extends ui{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,i.x,r.x,a.x),Lr(t,i.y,r.y,a.y),Lr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class df extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Nh(o,l.x,c.x,h.x,u.x),Nh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new tt().fromArray(i))}return this}}var nc=Object.freeze({__proto__:null,ArcCurve:dp,CatmullRomCurve3:Pc,CubicBezierCurve:hf,CubicBezierCurve3:yp,EllipseCurve:Rc,LineCurve:uf,LineCurve3:Sp,QuadraticBezierCurve:ff,QuadraticBezierCurve3:bp,SplineCurve:df});class wp extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new nc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class eo extends wp{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new uf(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new ff(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new hf(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new df(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Rc(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class pf extends eo{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new eo().fromJSON(i))}return this}}function Ep(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=mf(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pp(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let f=e;f<i;f+=e){const d=s[f],p=s[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return kr(r,a,e,o,l,c,0),a}function mf(s,t,e,n,i){let r;if(i===Gp(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Uh(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Uh(a/n|0,s[a],s[a+1],r);return r&&tr(r,r.next)&&(Hr(r),r=r.next),r}function ys(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||De(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function kr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Up(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Ap(s,n,i,r):Tp(s)){t.push(l.i,s.i,c.i),Hr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Rp(ys(s),t),kr(s,t,e,n,i,r,2)):a===2&&Cp(s,t,e,n,i,r):kr(ys(s),t,e,n,i,r,1);break}}}function Tp(s){const t=s.prev,e=s,n=s.next;if(De(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Ar(i,o,r,l,a,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Ap(s,t,e,n){const i=s.prev,r=s,a=s.next;if(De(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),g=ic(d,p,t,e,n),_=ic(v,m,t,e,n);let w=s.prevZ,M=s.nextZ;for(;w&&w.z>=g&&M&&M.z<=_;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==i&&w!==a&&Ar(o,h,l,u,c,f,w.x,w.y)&&De(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Ar(o,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=g;){if(w.x>=d&&w.x<=v&&w.y>=p&&w.y<=m&&w!==i&&w!==a&&Ar(o,h,l,u,c,f,w.x,w.y)&&De(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Ar(o,h,l,u,c,f,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Rp(s,t){let e=s;do{const n=e.prev,i=e.next.next;!tr(n,i)&&xf(n,e,e.next,i)&&Gr(n,i)&&Gr(i,n)&&(t.push(n.i,e.i,i.i),Hr(e),Hr(e.next),e=s=i),e=e.next}while(e!==s);return ys(e)}function Cp(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Op(a,o)){let l=vf(a,o);a=ys(a,a.next),l=ys(l,l.next),kr(a,t,e,n,i,r,0),kr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Pp(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=mf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Fp(c))}i.sort(Lp);for(let r=0;r<i.length;r++)e=Ip(i[r],e);return e}function Lp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ip(s,t){const e=Dp(s,t);if(!e)return t;const n=vf(e,s);return ys(n,n.next),ys(e,e.next)}function Dp(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(tr(s,e))return e;do{if(tr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const u=Math.abs(i-e.y)/(n-e.x);Gr(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Np(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Np(s,t){return De(s.prev,s,t.prev)<0&&De(t.next,s,s.next)<0}function Up(s,t,e,n){let i=s;do i.z===0&&(i.z=ic(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zp(i)}function zp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function ic(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Fp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gf(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Ar(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&gf(s,t,e,n,i,r,a,o)}function Op(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Bp(s,t)&&(Gr(s,t)&&Gr(t,s)&&kp(s,t)&&(De(s.prev,s,t.prev)||De(s,t.prev,t))||tr(s,t)&&De(s.prev,s,s.next)>0&&De(t.prev,t,t.next)>0)}function De(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function tr(s,t){return s.x===t.x&&s.y===t.y}function xf(s,t,e,n){const i=wa(De(s,t,e)),r=wa(De(s,t,n)),a=wa(De(e,n,s)),o=wa(De(e,n,t));return!!(i!==r&&a!==o||i===0&&ba(s,e,t)||r===0&&ba(s,n,t)||a===0&&ba(e,s,n)||o===0&&ba(e,t,n))}function ba(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function wa(s){return s>0?1:s<0?-1:0}function Bp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&xf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Gr(s,t){return De(s.prev,s,s.next)<0?De(s,t,s.next)>=0&&De(s,s.prev,t)>=0:De(s,t,s.prev)<0||De(s,s.next,t)<0}function kp(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function vf(s,t){const e=sc(s.i,s.x,s.y),n=sc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Uh(s,t,e,n){const i=sc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Hr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Hp{static triangulate(t,e,n=2){return Ep(t,e,n)}}class us{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return us.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];zh(t),Fh(n,t);let a=t.length;e.forEach(zh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Fh(n,e[l]);const o=Hp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function zh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Fh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class _f extends Je{constructor(t=new pf([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ge(i,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Vp;let w,M=!1,T,E,x,S;if(g){w=g.getSpacedPoints(h),M=!0,f=!1;const J=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,J),E=new C,x=new C,S=new C}f||(m=0,d=0,p=0,v=0);const P=o.extractPoints(c);let A=P.shape;const D=P.holes;!us.isClockWise(A)&&(A=A.reverse());for(let J=0,lt=D.length;J<lt;J++){const rt=D[J];us.isClockWise(rt)&&(D[J]=rt.reverse())}function I(J){const rt=10000000000000001e-36;let Et=J[0];for(let pt=1;pt<=J.length;pt++){const qt=pt%J.length,Nt=J[qt],ne=Nt.x-Et.x,oe=Nt.y-Et.y,xe=ne*ne+oe*oe,z=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),He=rt*z*z;if(xe<=He){J.splice(qt,1),pt--;continue}Et=Nt}}I(A),D.forEach(I);const F=D.length,G=A;for(let J=0;J<F;J++){const lt=D[J];A=A.concat(lt)}function W(J,lt,rt){return lt||me("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(lt,rt)}const H=A.length;function Q(J,lt,rt){let Et,pt,qt;const Nt=J.x-lt.x,ne=J.y-lt.y,oe=rt.x-J.x,xe=rt.y-J.y,z=Nt*Nt+ne*ne,He=Nt*xe-ne*oe;if(Math.abs(He)>Number.EPSILON){const ie=Math.sqrt(z),Se=Math.sqrt(oe*oe+xe*xe),at=lt.x-ne/ie,Ne=lt.y+Nt/ie,Bt=rt.x-xe/Se,Wt=rt.y+oe/Se,R=((Bt-at)*xe-(Wt-Ne)*oe)/(Nt*xe-ne*oe);Et=at+Nt*R-J.x,pt=Ne+ne*R-J.y;const y=Et*Et+pt*pt;if(y<=2)return new tt(Et,pt);qt=Math.sqrt(y/2)}else{let ie=!1;Nt>Number.EPSILON?oe>Number.EPSILON&&(ie=!0):Nt<-Number.EPSILON?oe<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(xe)&&(ie=!0),ie?(Et=-ne,pt=Nt,qt=Math.sqrt(z)):(Et=Nt,pt=ne,qt=Math.sqrt(z/2))}return new tt(Et/qt,pt/qt)}const X=[];for(let J=0,lt=G.length,rt=lt-1,Et=J+1;J<lt;J++,rt++,Et++)rt===lt&&(rt=0),Et===lt&&(Et=0),X[J]=Q(G[J],G[rt],G[Et]);const j=[];let ht,bt=X.concat();for(let J=0,lt=F;J<lt;J++){const rt=D[J];ht=[];for(let Et=0,pt=rt.length,qt=pt-1,Nt=Et+1;Et<pt;Et++,qt++,Nt++)qt===pt&&(qt=0),Nt===pt&&(Nt=0),ht[Et]=Q(rt[Et],rt[qt],rt[Nt]);j.push(ht),bt=bt.concat(ht)}let Xt;if(m===0)Xt=us.triangulateShape(G,D);else{const J=[],lt=[];for(let rt=0;rt<m;rt++){const Et=rt/m,pt=d*Math.cos(Et*Math.PI/2),qt=p*Math.sin(Et*Math.PI/2)+v;for(let Nt=0,ne=G.length;Nt<ne;Nt++){const oe=W(G[Nt],X[Nt],qt);Ft(oe.x,oe.y,-pt),Et===0&&J.push(oe)}for(let Nt=0,ne=F;Nt<ne;Nt++){const oe=D[Nt];ht=j[Nt];const xe=[];for(let z=0,He=oe.length;z<He;z++){const ie=W(oe[z],ht[z],qt);Ft(ie.x,ie.y,-pt),Et===0&&xe.push(ie)}Et===0&&lt.push(xe)}}Xt=us.triangulateShape(J,lt)}const Y=Xt.length,gt=p+v;for(let J=0;J<H;J++){const lt=f?W(A[J],bt[J],gt):A[J];M?(x.copy(T.normals[0]).multiplyScalar(lt.x),E.copy(T.binormals[0]).multiplyScalar(lt.y),S.copy(w[0]).add(x).add(E),Ft(S.x,S.y,S.z)):Ft(lt.x,lt.y,0)}for(let J=1;J<=h;J++)for(let lt=0;lt<H;lt++){const rt=f?W(A[lt],bt[lt],gt):A[lt];M?(x.copy(T.normals[J]).multiplyScalar(rt.x),E.copy(T.binormals[J]).multiplyScalar(rt.y),S.copy(w[J]).add(x).add(E),Ft(S.x,S.y,S.z)):Ft(rt.x,rt.y,u/h*J)}for(let J=m-1;J>=0;J--){const lt=J/m,rt=d*Math.cos(lt*Math.PI/2),Et=p*Math.sin(lt*Math.PI/2)+v;for(let pt=0,qt=G.length;pt<qt;pt++){const Nt=W(G[pt],X[pt],Et);Ft(Nt.x,Nt.y,u+rt)}for(let pt=0,qt=D.length;pt<qt;pt++){const Nt=D[pt];ht=j[pt];for(let ne=0,oe=Nt.length;ne<oe;ne++){const xe=W(Nt[ne],ht[ne],Et);M?Ft(xe.x,xe.y+w[h-1].y,w[h-1].x+rt):Ft(xe.x,xe.y,u+rt)}}}Tt(),zt();function Tt(){const J=i.length/3;if(f){let lt=0,rt=H*lt;for(let Et=0;Et<Y;Et++){const pt=Xt[Et];Ae(pt[2]+rt,pt[1]+rt,pt[0]+rt)}lt=h+m*2,rt=H*lt;for(let Et=0;Et<Y;Et++){const pt=Xt[Et];Ae(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let lt=0;lt<Y;lt++){const rt=Xt[lt];Ae(rt[2],rt[1],rt[0])}for(let lt=0;lt<Y;lt++){const rt=Xt[lt];Ae(rt[0]+H*h,rt[1]+H*h,rt[2]+H*h)}}n.addGroup(J,i.length/3-J,0)}function zt(){const J=i.length/3;let lt=0;xt(G,lt),lt+=G.length;for(let rt=0,Et=D.length;rt<Et;rt++){const pt=D[rt];xt(pt,lt),lt+=pt.length}n.addGroup(J,i.length/3-J,1)}function xt(J,lt){let rt=J.length;for(;--rt>=0;){const Et=rt;let pt=rt-1;pt<0&&(pt=J.length-1);for(let qt=0,Nt=h+m*2;qt<Nt;qt++){const ne=H*qt,oe=H*(qt+1),xe=lt+Et+ne,z=lt+pt+ne,He=lt+pt+oe,ie=lt+Et+oe;Ot(xe,z,He,ie)}}}function Ft(J,lt,rt){l.push(J),l.push(lt),l.push(rt)}function Ae(J,lt,rt){ee(J),ee(lt),ee(rt);const Et=i.length/3,pt=_.generateTopUV(n,i,Et-3,Et-2,Et-1);ue(pt[0]),ue(pt[1]),ue(pt[2])}function Ot(J,lt,rt,Et){ee(J),ee(lt),ee(Et),ee(lt),ee(rt),ee(Et);const pt=i.length/3,qt=_.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);ue(qt[0]),ue(qt[1]),ue(qt[3]),ue(qt[1]),ue(qt[2]),ue(qt[3])}function ee(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function ue(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new nc[i.type]().fromJSON(i)),new _f(n,t.options)}}const Vp={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-u),new tt(f,1-p),new tt(v,1-g)]:[new tt(o,1-l),new tt(h,1-u),new tt(d,1-p),new tt(m,1-g)]}};function Wp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class In extends Ac{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new In(t.radius,t.detail)}}class nn extends Je{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const _=g*f-a;for(let w=0;w<c;w++){const M=w*u-r;p.push(M,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const w=_+c*g,M=_+c*(g+1),T=_+1+c*(g+1),E=_+1+c*g;d.push(w,M,E),d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Te extends Je{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new C,f=new C,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){const _=[],w=g/n,M=a+w*o,T=t*Math.cos(M),E=Math.sqrt(t*t-T*T);let x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const P=S/e,A=i+P*r;u.x=-E*Math.cos(A),u.y=T,u.z=E*Math.sin(A),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(P+x,1-w),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){const w=h[g][_+1],M=h[g][_],T=h[g+1][_],E=h[g+1][_+1];(g!==0||a>0)&&d.push(w,M,E),(g!==n-1||l<Math.PI)&&d.push(M,T,E)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ms extends Je{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],u=[],f=new C,d=new C,p=new C;for(let v=0;v<=n;v++){const m=a+v/n*o;for(let g=0;g<=i;g++){const _=g/i*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){const g=(i+1)*v+m-1,_=(i+1)*(v-1)+m-1,w=(i+1)*(v-1)+m,M=(i+1)*v+m;l.push(g,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function er(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(Oh(i))i.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Oh(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function gn(s){const t={};for(let e=0;e<s.length;e++){const n=er(s[e]);for(const i in n)t[i]=n[i]}return t}function Oh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Xp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Mf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Vr={clone:er,merge:gn};var qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends ir{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Kt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class yf extends _n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gn extends ir{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bh extends Gn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Kp extends ir{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $p extends ir{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Lc extends fn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Zp extends Lc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Jo=new ae,kh=new C,Gh=new C;class Sf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Br,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Gh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Jo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jo,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Fr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Jo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ea=new C,Ta=new Hn,ii=new C;class bf extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ea,Ta,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,ii.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ea,Ta,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ea,Ta,ii.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const Ui=new C,Hh=new tt,Vh=new tt;class kn extends bf{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Vh),e.subVectors(Vh,Hh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(bo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Jp extends Sf{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ja*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class Qp extends Lc{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Jp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class Ic extends bf{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class jp extends Sf{constructor(){super(new Ic(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wh extends Lc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new jp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const ks=-90,Gs=1;class Dc extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new kn(ks,Gs,t,e);i.layers=this.layers,this.add(i);const r=new kn(ks,Gs,t,e);r.layers=this.layers,this.add(r);const a=new kn(ks,Gs,t,e);a.layers=this.layers,this.add(a);const o=new kn(ks,Gs,t,e);o.layers=this.layers,this.add(o);const l=new kn(ks,Gs,t,e);l.layers=this.layers,this.add(l);const c=new kn(ks,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class t0 extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class wf{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=e0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function e0(){this._document.hidden===!1&&this.reset()}const Xh=new tt;class n0{constructor(t=new tt(1/0,1/0),e=new tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}class R1{constructor(){this.type="ShapePath",this.color=new Lt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new eo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1;const u=c.length;for(let f=0,d=u-1;f<u;d=f++){const p=c[f],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){const h=c.getCenter(new tt);if(t(h,l))return h;const u=h.y,f=[],d=l.length;for(let p=0;p<d;p++){const v=l[p],m=l[(p+1)%d];if(v.y>u!=m.y>u){const g=v.x+(u-v.y)*(m.x-v.x)/(m.y-v.y);f.push(g)}}return f.length>1&&(f.sort((p,v)=>p-v),h.x=(f[0]+f[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Vt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");const i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(const l of this.subPaths){const c=l.getPoints();if(c.length<3)continue;const h=us.area(c);if(h===0)continue;const u=new n0;for(let f=0;f<c.length;f++)u.expandByPoint(c[f]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){const c=r[l];let h=0;for(let u=l-1;u>=0;u--){const f=r[u];if(f.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,f.points)){c.container=f.exclude?f.container:f,h=f.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(const l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");const a=[],o=new Map;for(const l of r){if(l.exclude||l.role!=="outer")continue;const c=new pf;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(const l of r){if(l.exclude||l.role!=="hole")continue;const c=o.get(l.container);if(!c)continue;const h=new eo;h.curves=l.subPath.curves,c.holes.push(h)}return a}}const bi=i0();function i0(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function s0(s){Math.abs(s)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),s=jt(s,-65504,65504),bi.floatView[0]=s;const t=bi.uint32View[0],e=t>>23&511;return bi.baseTable[e]+((t&8388607)>>bi.shiftTable[e])}function r0(s){const t=s>>10;return bi.uint32View[0]=bi.mantissaTable[bi.offsetTable[t]+(s&1023)]+bi.exponentTable[t],bi.floatView[0]}class a0{static toHalfFloat(t){return s0(t)}static fromHalfFloat(t){return r0(t)}}function qh(s,t,e,n){const i=o0(n);switch(e){case Vu:return s*t;case co:return s*t/i.components*i.byteLength;case _c:return s*t/i.components*i.byteLength;case Ms:return s*t*2/i.components*i.byteLength;case Mc:return s*t*2/i.components*i.byteLength;case Wu:return s*t*3/i.components*i.byteLength;case li:return s*t*4/i.components*i.byteLength;case yc:return s*t*4/i.components*i.byteLength;case ka:case Ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ha:case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case El:case Al:return Math.max(s,16)*Math.max(t,8)/4;case wl:case Tl:return Math.max(s,8)*Math.max(t,8)/2;case Rl:case Cl:case Ll:case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Ya:case Dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case kl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Xl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ql:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Kl:case $l:case Zl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Jl:case Ql:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ka:case jl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(s){switch(s){case Nn:case Bu:return{byteLength:1,components:1};case zr:case ku:case hn:return{byteLength:2,components:1};case xc:case vc:return{byteLength:2,components:4};case hi:case gc:case Un:return{byteLength:4,components:1};case Gu:case Hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ef(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function l0(s){const t=new WeakMap;function e(l,c){const h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){const u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let d=0;for(let p=1;p<f.length;p++){const v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){const m=f[p];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,b0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,tm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,am=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,om=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Ym=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Km=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ig=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,mg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Eg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ag=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Pg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ig=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ug=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Og=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:v0,begin_vertex:_0,beginnormal_vertex:M0,bsdfs:y0,iridescence_fragment:S0,bumpmap_pars_fragment:b0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:L0,common:I0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:U0,emissivemap_fragment:z0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:k0,envmap_common_pars_fragment:G0,envmap_pars_fragment:H0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:tm,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:K0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:Q0,lights_pars_begin:j0,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:am,lights_fragment_begin:om,lights_fragment_maps:lm,lights_fragment_end:cm,lightprobes_pars_fragment:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:vm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:Mm,morphinstance_vertex:ym,morphcolor_vertex:Sm,morphnormal_vertex:bm,morphtarget_pars_vertex:wm,morphtarget_vertex:Em,normal_fragment_begin:Tm,normal_fragment_maps:Am,normal_pars_fragment:Rm,normal_pars_vertex:Cm,normal_vertex:Pm,normalmap_pars_fragment:Lm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Nm,iridescence_pars_fragment:Um,opaque_fragment:zm,packing:Fm,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:km,dithering_pars_fragment:Gm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Vm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:Ym,skinbase_vertex:Km,skinning_pars_vertex:$m,skinning_vertex:Zm,skinnormal_vertex:Jm,specularmap_fragment:Qm,specularmap_pars_fragment:jm,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:ag,worldpos_vertex:og,background_vert:lg,background_frag:cg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:fg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distance_vert:gg,distance_frag:xg,equirect_vert:vg,equirect_frag:_g,linedashed_vert:Mg,linedashed_frag:yg,meshbasic_vert:Sg,meshbasic_frag:bg,meshlambert_vert:wg,meshlambert_frag:Eg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Pg,meshphong_frag:Lg,meshphysical_vert:Ig,meshphysical_frag:Dg,meshtoon_vert:Ng,meshtoon_frag:Ug,points_vert:zg,points_frag:Fg,shadow_vert:Og,shadow_frag:Bg,sprite_vert:kg,sprite_frag:Gg};class Nc extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new of(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ke(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:ps});r.uniforms.tEquirect.value=e;const a=new te(i,r),o=e.minFilter;return e.minFilter===Js&&(e.minFilter=vn),new Dc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Tf{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Dc(1,10,null),this._boxMesh=new te(new Ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wi||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function no(s,t,e){return new Nc(s,{minFilter:Js,generateMipmaps:t,type:hn,colorSpace:$a,depthBuffer:e})}function sr(s,t,e){return new _n({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:yn,blending:ps,depthTest:!1,depthWrite:!1})}function Yh(s){return sr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kh(s){return sr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Hg=256,$h=256,Vg=512;class Wg{constructor(t){this._cubeMapGenerator=new Tf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ec(6/r),16),Hg),o=Math.min(2*a,$h),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=no(a,!1,!1),n.texture.minFilter=vn);const u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xg());const f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,i=t.mapping===Wi||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ec(i),$h),Vg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=no(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function Xg(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Mt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ai={basic:{uniforms:gn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:gn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:gn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:gn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:gn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:gn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:gn([Mt.points,Mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:gn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:gn([Mt.common,Mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:gn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:gn([Mt.sprite,Mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:gn([Mt.common,Mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:gn([Mt.lights,Mt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ai.physical={uniforms:gn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Aa={r:0,b:0,g:0},qg=new ae,Af=new Kt;Af.set(-1,0,0,0,1,0,0,0,1);function Yg(s,t,e,n,i,r){const a=new Lt(0);let o=i===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){const x=E.mapping;(x===Wi||x===_s||x===Oa||x===Ba)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(T):E=t.get(E)}return E}function m(T){const E=T.background;let x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));const S=T.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==S){const P=E.image;if(!(P&&(E.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new Wg(s)),x.renderTarget=p.fromTexture(E,S,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(T){let E=!1;const x=v(T);x===null?w(a,o):x&&x.isColor&&(w(x,1),E=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,E){const x=v(E);x&&x.isCubeTexture?(c===void 0&&(c=new te(new Ke(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:er(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Af),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==Me,(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new te(new nn(2,2),new _n({name:"BackgroundMaterial",uniforms:er(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,E){T.getRGB(Aa,Mf(s)),e.buffers.color.setClear(Aa.r,Aa.g,Aa.b,E,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),o=E,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,w(a,o)},render:g,addToRenderList:_,dispose:M}}function Kg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(D,N,I,F,G){let W=!1;const H=u(D,F,I,N);r!==H&&(r=H,c(r.object)),W=d(D,F,I,G),W&&p(D,F,I,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,M(D,N,I,F),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,N,I,F){const G=F.wireframe===!0;let W=n[N.id];W===void 0&&(W={},n[N.id]=W);const H=D.isInstancedMesh===!0?D.id:0;let Q=W[H];Q===void 0&&(Q={},W[H]=Q);let X=Q[I.id];X===void 0&&(X={},Q[I.id]=X);let j=X[G];return j===void 0&&(j=f(l()),X[G]=j),j}function f(D){const N=[],I=[],F=[];for(let G=0;G<e;G++)N[G]=0,I[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:F,object:D,attributes:{},index:null}}function d(D,N,I,F){const G=r.attributes,W=N.attributes;let H=0;const Q=I.getAttributes();for(const X in Q)if(Q[X].location>=0){const ht=G[X];let bt=W[X];if(bt===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(bt=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(bt=D.instanceColor)),ht===void 0||ht.attribute!==bt||bt&&ht.data!==bt.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function p(D,N,I,F){const G={},W=N.attributes;let H=0;const Q=I.getAttributes();for(const X in Q)if(Q[X].location>=0){let ht=W[X];ht===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(ht=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(ht=D.instanceColor));const bt={};bt.attribute=ht,ht&&ht.data&&(bt.data=ht.data),G[X]=bt,H++}r.attributes=G,r.attributesNum=H,r.index=F}function v(){const D=r.newAttributes;for(let N=0,I=D.length;N<I;N++)D[N]=0}function m(D){g(D,0)}function g(D,N){const I=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;I[D]=1,F[D]===0&&(s.enableVertexAttribArray(D),F[D]=1),G[D]!==N&&(s.vertexAttribDivisor(D,N),G[D]=N)}function _(){const D=r.newAttributes,N=r.enabledAttributes;for(let I=0,F=N.length;I<F;I++)N[I]!==D[I]&&(s.disableVertexAttribArray(I),N[I]=0)}function w(D,N,I,F,G,W,H){H===!0?s.vertexAttribIPointer(D,N,I,G,W):s.vertexAttribPointer(D,N,I,F,G,W)}function M(D,N,I,F){v();const G=F.attributes,W=I.getAttributes(),H=N.defaultAttributeValues;for(const Q in W){const X=W[Q];if(X.location>=0){let j=G[Q];if(j===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),j!==void 0){const ht=j.normalized,bt=j.itemSize,Xt=t.get(j);if(Xt===void 0)continue;const Y=Xt.buffer,gt=Xt.type,Tt=Xt.bytesPerElement,zt=gt===s.INT||gt===s.UNSIGNED_INT||j.gpuType===gc;if(j.isInterleavedBufferAttribute){const xt=j.data,Ft=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ae=j.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<X.locationSize;Ot++)g(X.location+Ot,xt.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<X.locationSize;Ot++)m(X.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Ot=0;Ot<X.locationSize;Ot++)w(X.location+Ot,bt/X.locationSize,gt,ht,Ft*Tt,(Ae+bt/X.locationSize*Ot)*Tt,zt)}else{if(j.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)g(X.location+xt,j.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let xt=0;xt<X.locationSize;xt++)w(X.location+xt,bt/X.locationSize,gt,ht,bt*Tt,bt/X.locationSize*xt*Tt,zt)}}else if(H!==void 0){const ht=H[Q];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(X.location,ht);break;case 3:s.vertexAttrib3fv(X.location,ht);break;case 4:s.vertexAttrib4fv(X.location,ht);break;default:s.vertexAttrib1fv(X.location,ht)}}}}_()}function T(){P();for(const D in n){const N=n[D];for(const I in N){const F=N[I];for(const G in F){const W=F[G];for(const H in W)h(W[H].object),delete W[H];delete F[G]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;const N=n[D.id];for(const I in N){const F=N[I];for(const G in F){const W=F[G];for(const H in W)h(W[H].object),delete W[H];delete F[G]}}delete n[D.id]}function x(D){for(const N in n){const I=n[N];for(const F in I){const G=I[F];if(G[D.id]===void 0)continue;const W=G[D.id];for(const H in W)h(W[H].object),delete W[H];delete G[D.id]}}}function S(D){for(const N in n){const I=n[N],F=D.isInstancedMesh===!0?D.id:0,G=I[F];if(G!==void 0){for(const W in G){const H=G[W];for(const Q in H)h(H[Q].object),delete H[Q];delete G[W]}delete I[F],Object.keys(I).length===0&&delete n[N]}}}function P(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function $g(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==li&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const S=x===hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Nn&&x!==Un&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:T,samples:E}}function Jg(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Oi,o=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,w=_*4;let M=g.clippingState||null;l.value=M,M=h(p,f,w,d);for(let T=0;T!==w;++T)M[T]=e[T];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,p!==!0||m===null){const g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=d;w!==v;++w,M+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}const Zh=256,Qg=3,jg=20,Rf=256,Cf=16,tx=3,ex=new C,nx=new Lt;class Wr{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=ex}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(nx));const m=new Dc(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zh,ec(t))}_fromTexture(t,e){t.mapping===Wi||t.mapping===_s?this._setSize(t.image.length===0?Zh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=no(t,!1,!1),n=Math.log2(t)-Qg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=no(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Cf);for(let a=0;a<=n;a++){const o=Wr.lodToRoughness(a,n);if(a>n-tx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Rf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function ix(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sx(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rx(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ax(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){const d=f.mapping;if(d===Oa||d===Ba)if(t.has(f)){const p=t.get(f).texture;return o(p,f.mapping)}else{const p=f.image;if(p&&p.height>0){const v=new Nc(p.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const d=f.mapping,p=d===Oa||d===Ba,v=d===Wi||d===_s;if(p||v){let m=e.get(f);const g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Wr(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const _=f.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Wr(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Oa?f.mapping=Wi:d===Ba&&(f.mapping=_s),f}function l(f){let d=0;const p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){const d=f.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){const d=f.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function ox(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Qn("WebGLRenderer: "+n+" extension not supported."),i}}}function lx(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const _=v!==null?v.count:m.count-1,w=m.count>=65535?sf:nf,M=new w(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){const x=v.array;g=v.version;for(let S=0,P=0;S<_;S+=3){const A=x[S+0],D=x[S+1],N=x[S+2];T[P++]=A,T[P++]=D,T[P++]=D,T[P++]=N,T[P++]=N,T[P++]=A}}else{g=m.version;for(let x=0,S=0;x<_;x+=3){const P=x+0,A=x+1,D=x+2;T[S++]=P,T[S++]=A,T[S++]=A,T[S++]=D,T[S++]=D,T[S++]=P}}M.version=g;const E=r.get(p);E&&t.remove(E),r.set(p,M)}function f(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function cx(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hx(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ux(s,t,e){const n=new WeakMap,i=new Pe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let w=0;d===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*T*4*u),x=new ju(E,M,T,u);x.type=Un,x.needsUpdate=!0;const S=w*4;for(let A=0;A<u;A++){const D=m[A],N=g[A],I=_[A],F=M*T*4*A;for(let G=0;G<D.count;G++){const W=G*S;d===!0&&(i.fromBufferAttribute(D,G),E[F+W+0]=i.x,E[F+W+1]=i.y,E[F+W+2]=i.z,E[F+W+3]=0),p===!0&&(i.fromBufferAttribute(N,G),E[F+W+4]=i.x,E[F+W+5]=i.y,E[F+W+6]=i.z,E[F+W+7]=0),v===!0&&(i.fromBufferAttribute(I,G),E[F+W+8]=i.x,E[F+W+9]=i.y,E[F+W+10]=i.z,E[F+W+11]=I.itemSize===4?i.w:1)}}f={count:u,texture:x,size:new tt(M,T)},n.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function fx(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const dx={[hc]:"LINEAR_TONE_MAPPING",[uc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[lo]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function px(s,t,e,n,i,r){const a=new Sn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Je;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));const u=new yf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new te(h,u),d=new Ic(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,_=null,w=[],M=!1,T=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let S=0;S<w.length;S++){const P=w[S];P.setSize&&P.setSize(E,x)}},this.setEffects=function(E){w=E,M=w.length>0&&w[0].isRenderPass===!0;const x=a.width,S=a.height;w.length>0&&o===null&&(o=new Sn(x,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(x,S,{type:hn,depthBuffer:!1,stencilBuffer:!1}));const P=i===!0&&w.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new js(x,S),r===!0&&(c.format=yi,c.type=Qs)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<w.length;A++){const D=w[A];D.setSize&&D.setSize(x,S),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===Ai&&w.length===0)return!1;if(_=x,x!==null){const S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return M===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=Ai,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=g,m=!0;const x=performance.now(),S=(x-T)/1e3;T=x;let P=a,A=o;for(let D=0;D<w.length;D++){const N=w[D];N.enabled!==!1&&(N.render(E,A,P,S),N.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,u.defines={},ce.getTransfer(p)===Me&&(u.defines.SRGB_TRANSFER="");const D=dx[v];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,E.setRenderTarget(_),E.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Pf=new un,Lf=new js(1,1),If=new lf(1),Df=new ju,Nf=new qd,Uf=new of,Jh=[],Qh=[],jh=new Float32Array(16),tu=new Float32Array(9),eu=new Float32Array(4);function rr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Jh[i];if(r===void 0&&(r=new Float32Array(i),Jh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function $e(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function fo(s,t){let e=Qh[t];e===void 0&&(e=new Int32Array(t),Qh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function mx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function gx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function xx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function vx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function _x(s,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;eu.set(n),s.uniformMatrix2fv(this.addr,!1,eu),Ze(e,n)}}function Mx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;tu.set(n),s.uniformMatrix3fv(this.addr,!1,tu),Ze(e,n)}}function yx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;jh.set(n),s.uniformMatrix4fv(this.addr,!1,jh),Ze(e,n)}}function Sx(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function bx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function wx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function Ex(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function Tx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function Rx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function Cx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function po(s){return s.version===0&&(s.compareFunction=Yu,s.needsUpdate=!0),s}function Px(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=po(Lf):r=Pf,e.setTexture2D(t||r,i)}function Lx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nf,i)}function Ix(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=po(If):r=Uf,e.setTextureCube(t||r,i)}function Dx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Df,i)}function Nx(s){switch(s){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return vx;case 35674:return _x;case 35675:return Mx;case 35676:return yx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return wx;case 35669:case 35673:return Ex;case 5125:return Tx;case 36294:return Ax;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Dx}}function Ux(s,t){s.uniform1fv(this.addr,t)}function zx(s,t){const e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function Fx(s,t){const e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function Ox(s,t){const e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function Bx(s,t){const e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function kx(s,t){const e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gx(s,t){const e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Hx(s,t){s.uniform1iv(this.addr,t)}function Vx(s,t){s.uniform2iv(this.addr,t)}function Wx(s,t){s.uniform3iv(this.addr,t)}function Xx(s,t){s.uniform4iv(this.addr,t)}function qx(s,t){s.uniform1uiv(this.addr,t)}function Yx(s,t){s.uniform2uiv(this.addr,t)}function Kx(s,t){s.uniform3uiv(this.addr,t)}function $x(s,t){s.uniform4uiv(this.addr,t)}function Zx(s,t,e){const n=this.cache,i=t.length,r=fo(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=po(Lf):a=Pf;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Jx(s,t,e){const n=this.cache,i=t.length,r=fo(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Nf,r[a])}function Qx(s,t,e){const n=this.cache,i=t.length,r=fo(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=po(If):a=Uf;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function jx(s,t,e){const n=this.cache,i=t.length,r=fo(e,i);$e(n,r)||(s.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Df,r[a])}function tv(s){switch(s){case 5126:return Ux;case 35664:return zx;case 35665:return Fx;case 35666:return Ox;case 35674:return Bx;case 35675:return kx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Kx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}class ev{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nx(e.type)}}class nv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tv(e.type)}}class iv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function nu(s,t){s.seq.push(t),s.map[t.id]=t}function sv(s,t,e){const n=s.name,i=n.length;for(Qo.lastIndex=0;;){const r=Qo.exec(n),a=Qo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){nu(e,c===void 0?new ev(o,s,t):new nv(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new iv(o),nu(e,u)),e=u}}}class Wa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);sv(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function iu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const rv=37297;let av=0;function ov(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const su=new Kt;function lv(s){ce._getMatrix(su,ce.workingColorSpace,s);const t=`mat3( ${su.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Za:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ru(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ov(s.getShaderSource(t),o)}else return r}function cv(s,t){const e=lv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const hv={[hc]:"Linear",[uc]:"Reinhard",[fc]:"Cineon",[lo]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[dc]:"Custom"};function uv(s,t){const e=hv[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ra=new C;function fv(){ce.getLuminanceCoefficients(Ra);const s=Ra.x.toFixed(4),t=Ra.y.toFixed(4),e=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function pv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Rr(s){return s!==""}function au(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ou(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(s){return s.replace(gv,xv)}function xv(s,t){const e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return rc(e)}const vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lu(s){return s.replace(vv,_v)}function _v(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Mv={[Cr]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function yv(s){return Mv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Sv={[_s]:"ENVMAP_MODE_REFRACTION"};function bv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wv={[Fu]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};function Ev(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":wv[s.combine]||"ENVMAP_BLENDING_NONE"}function Tv(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=yv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bv(e),u=Ev(e),f=dv(e),d=pv(r),p=i.createProgram();let v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(v=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=rc(a),a=au(a,e),a=ou(a,e),o=rc(o),o=au(o,e),o=ou(o,e),a=lu(a),o=lu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=g+v+a,w=g+m+o,M=iu(i,i.VERTEX_SHADER,_),T=iu(i,i.FRAGMENT_SHADER,w);i.attachShader(p,M),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function E(A){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(M)||"",I=i.getShaderInfoLog(T)||"",F=D.trim(),G=N.trim(),W=I.trim();let H=!0,Q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,T);else{const X=ru(i,M,"vertex"),j=ru(i,T,"fragment");me("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+X+`
`+j)}else F!==""?Vt("WebGLProgram: Program Info Log:",F):(G===""||W==="")&&(Q=!1);Q&&(A.diagnostics={runnable:H,programLog:F,vertexShader:{log:G,prefix:v},fragmentShader:{log:W,prefix:m}})}i.deleteShader(M),i.deleteShader(T),x=new Wa(i,p),S=mv(i,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,rv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let Av=0;class Rv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Cv(t),e.set(t,n)),n}}class Cv{constructor(t){this.id=Av++,this.code=t,this.usedTimes=0}}function Pv(s){return s===Ms||s===Ya||s===Ka}function Lv(s,t,e,n,i,r){const a=new tf,o=new Rv,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,A,D,N){const I=A.fog,F=D.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||G,W),Q=f[x.type];let X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));const j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ht=j!==void 0?j.length:0;let bt=0;F.morphAttributes.position!==void 0&&(bt=1),F.morphAttributes.normal!==void 0&&(bt=2),F.morphAttributes.color!==void 0&&(bt=3);let Xt,Y,gt,Tt;if(Q){const _t=ai[Q];Xt=_t.vertexShader,Y=_t.fragmentShader}else{Xt=x.vertexShader,Y=x.fragmentShader;const _t=o.getVertexShaderStage(x),Zt=o.getFragmentShaderStage(x);o.update(x,_t,Zt),gt=_t.id,Tt=Zt.id}const zt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,Ae=D.isBatchedMesh===!0,Ot=!!x.map,ee=!!x.matcap,ue=!!H,J=ue&&H.isPMREMTexture===!0,lt=!!x.aoMap,rt=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,qt=!!x.displacementMap,Nt=!!x.emissiveMap,ne=!!x.metalnessMap,oe=!!x.roughnessMap,xe=x.anisotropy>0,z=x.clearcoat>0,He=x.diffuseRoughness>0,ie=x.dispersion>0,Se=x.retroreflectivity>0,at=x.iridescence>0,Ne=x.sheen>0,Bt=x.transmission>0,Wt=xe&&!!x.anisotropyMap,R=z&&!!x.clearcoatMap,y=z&&!!x.clearcoatNormalMap,O=z&&!!x.clearcoatRoughnessMap,et=He&&!!x.diffuseRoughnessMap,Z=at&&!!x.iridescenceMap,ot=at&&!!x.iridescenceThicknessMap,ut=Ne&&!!x.sheenColorMap,K=Ne&&!!x.sheenRoughnessMap,$=!!x.specularMap,ct=!!x.specularColorMap,At=!!x.specularIntensityMap,L=Bt&&!!x.transmissionMap,q=Bt&&!!x.thicknessMap,nt=!!x.gradientMap,st=!!x.alphaMap,mt=x.alphaTest>0,vt=!!x.alphaHash,kt=!!x.extensions;let it=Ai;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(it=s.toneMapping);const $t=J?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,It={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Xt,fragmentShader:Y,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ae,batchingColor:Ae&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,outputColorSpace:zt===null?s.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:ee,envMap:ue,envMapMode:ue&&H.mapping,envMapPMREM:J,envMapMaxLod:J?$t.length-1:null,envMapSize:J?$t[0].width:null,aoMap:lt,lightMap:rt,bumpMap:Et,normalMap:pt,displacementMap:qt,emissiveMap:Nt,normalMapObjectSpace:pt&&x.normalMapType===Cd,normalMapTangentSpace:pt&&x.normalMapType===tc,packedNormalMap:pt&&x.normalMapType===tc&&Pv(x.normalMap.format),metalnessMap:ne,roughnessMap:oe,anisotropy:xe,anisotropyMap:Wt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:O,diffuseRoughness:He,diffuseRoughnessMap:et,dispersion:ie,retroreflection:Se,iridescence:at,iridescenceMap:Z,iridescenceThicknessMap:ot,sheen:Ne,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:$,specularColorMap:ct,specularIntensityMap:At,transmission:Bt,transmissionMap:L,thicknessMap:q,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Pr&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:vt,combine:x.combine,mapUv:Ot&&d(x.map.channel),aoMapUv:lt&&d(x.aoMap.channel),lightMapUv:rt&&d(x.lightMap.channel),bumpMapUv:Et&&d(x.bumpMap.channel),normalMapUv:pt&&d(x.normalMap.channel),displacementMapUv:qt&&d(x.displacementMap.channel),emissiveMapUv:Nt&&d(x.emissiveMap.channel),metalnessMapUv:ne&&d(x.metalnessMap.channel),roughnessMapUv:oe&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:O&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:ct&&d(x.specularColorMap.channel),specularIntensityMapUv:At&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:st&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(pt||xe),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Ot||st),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===en,flipSided:x.side===yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const S=f[x.type];let P;if(S){const A=ai[S];P=Vr.clone(A.uniforms)}else P=x.uniforms;return P}function w(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Tv(s,S,x,i),c.push(P),h.set(S,P)),P}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:E}}function Iv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Dv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function hu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function uu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,v,m,g){let _=s[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},s[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=p,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);const w=o(f,d,p,v,m,g);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(f,d,p,v,m,g){const _=o(f,d,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Dv),n.length>1&&n.sort(d||hu),i.length>1&&i.sort(d||hu)}function u(){for(let f=t,d=s.length;f<d;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function Nv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new uu,s.set(n,[a])):i>=r.length?(a=new uu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Uv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Lt};break;case"SpotLight":e={position:new C,direction:new C,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function zv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Fv=0;function Ov(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Bv(s){const t=new Uv,e=zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,r=new ae,a=new ae;function o(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,g=0,_=0,w=0,M=0,T=0,E=0,x=0,S=0,P=0;c.sort(Ov);for(let D=0,N=c.length;D<N;D++){const I=c[D],F=I.color,G=I.intensity,W=I.distance;let H=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ms?H=I.shadow.map.texture:H=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=F.r*G,u+=F.g*G,f+=F.b*G;else if(I.isSunLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=H;const ht=X.getViewportCount();for(let bt=0;bt<ht;bt++)n.sunShadowMatrix[v+bt]=X.getMatrix(bt),n.sunShadowCascade[v+bt]=X._cascadeData[bt];v+=ht,p++}n.sun[d]=Q,d++}else if(I.isDirectionalLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=Q,m++}else if(I.isSpotLight){const Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(F).multiplyScalar(G),Q.distance=W,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[_]=Q;const X=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,X.updateMatrices(I),I.castShadow&&P++),n.spotLightMatrix[_]=X.matrix,I.castShadow){const j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=H,x++}_++}else if(I.isRectAreaLight){const Q=t.get(I);Q.color.copy(F).multiplyScalar(G),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[w]=Q,w++}else if(I.isPointLight){const Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){const X=I.shadow,j=e.get(I);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,E++}n.point[g]=Q,g++}else if(I.isHemisphereLight){const Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(G),Q.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[M]=Q,M++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==w||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==E||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=_,A.rectAreaLength=w,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=E,A.numSpotShadows=x,A.numSpotMaps=S,n.version=Fv++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){const M=c[_];if(M.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),u++}else if(M.isDirectionalLight){const T=n.directional[f];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),f++}else if(M.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function fu(s){const t=new Bv(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function kv(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new fu(s),t.set(i,[o])):r>=a.length?(o=new fu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],Wv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],du=new ae,vr=new C,jo=new C;function Xv(s,t,e){let n=new Br;const i=new tt,r=new tt,a=new Pe,o=new Kp,l=new $p,c={},h=e.maxTextureSize,u={[vs]:yn,[yn]:vs,[en]:en},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Gv,fragmentShader:Hv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Je;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new te(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let g=this.type;this.render=function(E,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===ad&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);const P=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(ps),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=g!==this.type;I&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(G=>G.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,G=E.length;F<G;F++){const W=E[F],H=W.shadow;if(H===void 0){Vt("WebGLShadowMap:",W,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const Q=H.getFrameExtents();i.multiply(Q),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,H.mapSize.y=r.y));const X=s.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||I===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Tr){if(W.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Sn(i.x,i.y,{format:Ms,type:hn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),H.map.texture.name=W.name+".shadowMap",H.map.depthTexture=new js(i.x,i.y,Un),H.map.depthTexture.name=W.name+".shadowMapDepth",H.map.depthTexture.format=Pi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe}else W.isPointLight?(H.map=new Nc(i.x),H.map.depthTexture=new lf(i.x,hi)):(H.map=new Sn(i.x,i.y),H.map.depthTexture=new js(i.x,i.y,hi)),H.map.depthTexture.name=W.name+".shadowMap",H.map.depthTexture.format=Pi,this.type===Cr?(H.map.depthTexture.compareFunction=X?qu:Xu,H.map.depthTexture.minFilter=vn,H.map.depthTexture.magFilter=vn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Fe,H.map.depthTexture.magFilter=Fe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==i.x||H.map.height!==i.y)&&H.map.setSize(i.x,i.y);const j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();W.isPointLight!==!0&&H.updateMatrices(W,S);const ht=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let bt=0;bt<j;bt++){const Xt=H.getCamera(bt);if(W.isPointLight){const Y=H.camera,gt=H.matrix,Tt=W.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),vr.setFromMatrixPosition(W.matrixWorld),Y.position.copy(vr),jo.copy(Y.position),jo.add(Vv[bt]),Y.up.copy(Wv[bt]),Y.lookAt(jo),Y.updateMatrixWorld(),gt.makeTranslation(-vr.x,-vr.y,-vr.z),du.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(du,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)s.setRenderTarget(H.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(H.map),s.clear());const Y=H.getViewport(bt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}n=H.getFrustum(bt),M(x,S,Xt,W,ht,this.type)}H.isPointLightShadow!==!0&&this.type===Tr&&_(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,A,D)};function _(E,x){const S=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new Sn(i.x,i.y,{format:Ms,type:hn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(x,null,S,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(x,null,S,d,v,null)}function w(E,x,S,P){let A=null;const D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const N=A.uuid,I=x.uuid;let F=c[N];F===void 0&&(F={},c[N]=F);let G=F[I];G===void 0&&(G=A.clone(),F[I]=G,x.addEventListener("dispose",T)),A=G}if(A.visible=x.visible,A.wireframe=x.wireframe,P===Tr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:u[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const N=s.properties.get(A);N.light=S}return A}function M(E,x,S,P,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Tr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const F=t.update(E),G=E.material;if(Array.isArray(G)){const W=F.groups;for(let H=0,Q=W.length;H<Q;H++){const X=W[H],j=G[X.materialIndex];if(j&&j.visible){const ht=w(E,j,P,D);E.onBeforeShadow(s,E,x,S,F,ht,X),s.renderBufferDirect(S,null,F,ht,E,X),E.onAfterShadow(s,E,x,S,F,ht,X)}}}else if(G.visible){const W=w(E,G,P,D);E.onBeforeShadow(s,E,x,S,F,W,null),s.renderBufferDirect(S,null,F,W,E,null),E.onAfterShadow(s,E,x,S,F,W,null)}}const I=E.children;for(let F=0,G=I.length;F<G;F++)M(I[F],x,S,P,A,D)}function T(E){E.target.removeEventListener("dispose",T);for(const S in c){const P=c[S],A=E.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function qv(s,t){function e(){let L=!1;const q=new Pe;let nt=null;const st=new Pe(0,0,0,0);return{setMask:function(mt){nt!==mt&&!L&&(s.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){L=mt},setClear:function(mt,vt,kt,it,$t){$t===!0&&(mt*=it,vt*=it,kt*=it),q.set(mt,vt,kt,it),st.equals(q)===!1&&(s.clearColor(mt,vt,kt,it),st.copy(q))},reset:function(){L=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let L=!1,q=!1,nt=null,st=null,mt=null;return{setReversed:function(vt){if(q!==vt){const kt=t.get("EXT_clip_control");vt?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),q=vt;const it=mt;mt=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(vt){vt?xt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!L&&(s.depthMask(vt),nt=vt)},setFunc:function(vt){if(q&&(vt=Bd[vt]),st!==vt){switch(vt){case ml:s.depthFunc(s.NEVER);break;case gl:s.depthFunc(s.ALWAYS);break;case xl:s.depthFunc(s.LESS);break;case Ur:s.depthFunc(s.LEQUAL);break;case vl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case Ml:s.depthFunc(s.GREATER);break;case yl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=vt}},setLocked:function(vt){L=vt},setClear:function(vt){mt!==vt&&(mt=vt,q&&(vt=1-vt),s.clearDepth(vt))},reset:function(){L=!1,nt=null,st=null,mt=null,q=!1}}}function i(){let L=!1,q=null,nt=null,st=null,mt=null,vt=null,kt=null,it=null,$t=null;return{setTest:function(It){L||(It?xt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(It){q!==It&&!L&&(s.stencilMask(It),q=It)},setFunc:function(It,_t,Zt){(nt!==It||st!==_t||mt!==Zt)&&(s.stencilFunc(It,_t,Zt),nt=It,st=_t,mt=Zt)},setOp:function(It,_t,Zt){(vt!==It||kt!==_t||it!==Zt)&&(s.stencilOp(It,_t,Zt),vt=It,kt=_t,it=Zt)},setLocked:function(It){L=It},setClear:function(It){$t!==It&&(s.clearStencil(It),$t=It)},reset:function(){L=!1,q=null,nt=null,st=null,mt=null,vt=null,kt=null,it=null,$t=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,T=null,E=null,x=null,S=new Lt(0,0,0),P=0,A=!1,D=null,N=null,I=null,F=null,G=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Q=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=Q>=2);let j=null,ht={};const bt=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),Y=new Pe().fromArray(bt),gt=new Pe().fromArray(Xt);function Tt(L,q,nt,st){const mt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(L,vt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let kt=0;kt<nt;kt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(q+kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return vt}const zt={};zt[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),zt[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),zt[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(Ur),pt(!1),qt(nh),xt(s.CULL_FACE),rt(ps);function xt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ft(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Ae(L,q){return L===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===q&&f[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),f[s.DRAW_FRAMEBUFFER]=q,f[s.READ_FRAMEBUFFER]=q,!0):f[L]===q?!1:(s.bindFramebuffer(L,q),f[L]=q,!0)}function Ot(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),f[L]||null}function ee(L,q){let nt=p,st=!1;if(L){nt=d.get(q),nt===void 0&&(nt=[],d.set(q,nt));const mt=L.textures;if(nt.length!==mt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,kt=mt.length;vt<kt;vt++)nt[vt]=s.COLOR_ATTACHMENT0+vt;nt.length=mt.length,st=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,st=!0);st&&s.drawBuffers(nt)}function ue(L){return v!==L?(s.useProgram(L),v=L,!0):!1}const J={[qs]:s.FUNC_ADD,[ld]:s.FUNC_SUBTRACT,[cd]:s.FUNC_REVERSE_SUBTRACT};J[hd]=s.MIN,J[ud]=s.MAX;const lt={[fd]:s.ZERO,[dd]:s.ONE,[pd]:s.SRC_COLOR,[Uu]:s.SRC_ALPHA,[Md]:s.SRC_ALPHA_SATURATE,[vd]:s.DST_COLOR,[gd]:s.DST_ALPHA,[md]:s.ONE_MINUS_SRC_COLOR,[zu]:s.ONE_MINUS_SRC_ALPHA,[_d]:s.ONE_MINUS_DST_COLOR,[xd]:s.ONE_MINUS_DST_ALPHA,[yd]:s.CONSTANT_COLOR,[Sd]:s.ONE_MINUS_CONSTANT_COLOR,[bd]:s.CONSTANT_ALPHA,[wd]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(L,q,nt,st,mt,vt,kt,it,$t,It){if(L===ps){m===!0&&(Ft(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),L!==od){if(L!==g||It!==A){if((_!==qs||T!==qs)&&(s.blendEquation(s.FUNC_ADD),_=qs,T=qs),It)switch(L){case Pr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ti:s.blendFunc(s.ONE,s.ONE);break;case ih:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:me("WebGLState: Invalid blending: ",L);break}else switch(L){case Pr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ti:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ih:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",L);break}w=null,M=null,E=null,x=null,S.set(0,0,0),P=0,g=L,A=It}return}mt=mt||q,vt=vt||nt,kt=kt||st,(q!==_||mt!==T)&&(s.blendEquationSeparate(J[q],J[mt]),_=q,T=mt),(nt!==w||st!==M||vt!==E||kt!==x)&&(s.blendFuncSeparate(lt[nt],lt[st],lt[vt],lt[kt]),w=nt,M=st,E=vt,x=kt),(it.equals(S)===!1||$t!==P)&&(s.blendColor(it.r,it.g,it.b,$t),S.copy(it),P=$t),g=L,A=!1}function Et(L,q){L.side===en?Ft(s.CULL_FACE):xt(s.CULL_FACE);let nt=L.side===yn;q&&(nt=!nt),pt(nt),L.blending===Pr&&L.transparent===!1?rt(ps):rt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const st=L.stencilWrite;o.setTest(st),st&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ne(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(L){D!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),D=L)}function qt(L){L!==sd?(xt(s.CULL_FACE),L!==N&&(L===nh?s.cullFace(s.BACK):L===rd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),N=L}function Nt(L){L!==I&&(H&&s.lineWidth(L),I=L)}function ne(L,q,nt){L?(xt(s.POLYGON_OFFSET_FILL),(F!==q||G!==nt)&&(F=q,G=nt,a.getReversed()&&(q=-q,nt=-nt),s.polygonOffset(q,nt))):Ft(s.POLYGON_OFFSET_FILL)}function oe(L){L?xt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function xe(L){L===void 0&&(L=s.TEXTURE0+W-1),j!==L&&(s.activeTexture(L),j=L)}function z(L,q,nt){nt===void 0&&(j===null?nt=s.TEXTURE0+W-1:nt=j);let st=ht[nt];st===void 0&&(st={type:void 0,texture:void 0},ht[nt]=st),(st.type!==L||st.texture!==q)&&(j!==nt&&(s.activeTexture(nt),j=nt),s.bindTexture(L,q||zt[L]),st.type=L,st.texture=q)}function He(){const L=ht[j];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ie(){try{s.compressedTexImage2D(...arguments)}catch(L){me("WebGLState:",L)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(L){me("WebGLState:",L)}}function at(){try{s.texSubImage2D(...arguments)}catch(L){me("WebGLState:",L)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(L){me("WebGLState:",L)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){me("WebGLState:",L)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){me("WebGLState:",L)}}function R(){try{s.texStorage2D(...arguments)}catch(L){me("WebGLState:",L)}}function y(){try{s.texStorage3D(...arguments)}catch(L){me("WebGLState:",L)}}function O(){try{s.texImage2D(...arguments)}catch(L){me("WebGLState:",L)}}function et(){try{s.texImage3D(...arguments)}catch(L){me("WebGLState:",L)}}function Z(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function ot(L,q){u[L]!==q&&(s.pixelStorei(L,q),u[L]=q)}function ut(L){Y.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function K(L){gt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),gt.copy(L))}function $(L,q){let nt=c.get(q);nt===void 0&&(nt=new WeakMap,c.set(q,nt));let st=nt.get(L);st===void 0&&(st=s.getUniformBlockIndex(q,L.name),s.uniformBlockBinding(q,st,st),nt.set(L,st))}function ct(L,q,nt){const mt=c.get(q).get(L);l[mt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ht={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,T=null,E=null,x=null,S=new Lt(0,0,0),P=0,A=!1,D=null,N=null,I=null,F=null,G=null,Y.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ft,bindFramebuffer:Ae,getBoundFramebuffer:Ot,drawBuffers:ee,useProgram:ue,setBlending:rt,setMaterial:Et,setFlipSided:pt,setCullFace:qt,setLineWidth:Nt,setPolygonOffset:ne,setScissorTest:oe,activeTexture:xe,bindTexture:z,unbindTexture:He,compressedTexImage2D:ie,compressedTexImage3D:Se,texImage2D:O,texImage3D:et,pixelStorei:ot,getParameter:Z,updateUBOMapping:$,uniformBlockBinding:ct,texStorage2D:R,texStorage3D:y,texSubImage2D:at,texSubImage3D:Ne,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Wt,scissor:ut,viewport:K,reset:At}}function Yv(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,u=new Set;let f;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return m?new OffscreenCanvas(R,y):Ja("canvas")}function _(R,y,O){let et=1;const Z=Wt(R);if((Z.width>O||Z.height>O)&&(et=O/Math.max(Z.width,Z.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ot=Math.floor(et*Z.width),ut=Math.floor(et*Z.height);f===void 0&&(f=g(ot,ut));const K=y?g(ot,ut):f;return K.width=ot,K.height=ut,K.getContext("2d").drawImage(R,0,0,ot,ut),Vt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ot+"x"+ut+")."),K}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function w(R){return R.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,y,O,et,Z,ot=!1){if(R!==null){if(s[R]!==void 0)return s[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===s.RED&&(O===s.FLOAT&&(K=s.R32F),O===s.HALF_FLOAT&&(K=s.R16F),O===s.UNSIGNED_BYTE&&(K=s.R8),O===s.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),O===s.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(K=s.R8UI),O===s.UNSIGNED_SHORT&&(K=s.R16UI),O===s.UNSIGNED_INT&&(K=s.R32UI),O===s.BYTE&&(K=s.R8I),O===s.SHORT&&(K=s.R16I),O===s.INT&&(K=s.R32I)),y===s.RG&&(O===s.FLOAT&&(K=s.RG32F),O===s.HALF_FLOAT&&(K=s.RG16F),O===s.UNSIGNED_BYTE&&(K=s.RG8),O===s.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),O===s.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(K=s.RG8UI),O===s.UNSIGNED_SHORT&&(K=s.RG16UI),O===s.UNSIGNED_INT&&(K=s.RG32UI),O===s.BYTE&&(K=s.RG8I),O===s.SHORT&&(K=s.RG16I),O===s.INT&&(K=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(K=s.RGB8UI),O===s.UNSIGNED_SHORT&&(K=s.RGB16UI),O===s.UNSIGNED_INT&&(K=s.RGB32UI),O===s.BYTE&&(K=s.RGB8I),O===s.SHORT&&(K=s.RGB16I),O===s.INT&&(K=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),O===s.UNSIGNED_INT&&(K=s.RGBA32UI),O===s.BYTE&&(K=s.RGBA8I),O===s.SHORT&&(K=s.RGBA16I),O===s.INT&&(K=s.RGBA32I)),y===s.RGB&&(O===s.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),O===s.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),O===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),y===s.RGBA){const $=ot?Za:ce.getTransfer(Z);O===s.FLOAT&&(K=s.RGBA32F),O===s.HALF_FLOAT&&(K=s.RGBA16F),O===s.UNSIGNED_BYTE&&(K=$===Me?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),O===s.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),O===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(R,y){let O;return R?y===null||y===hi||y===Qs?O=s.DEPTH24_STENCIL8:y===Un?O=s.DEPTH32F_STENCIL8:y===zr&&(O=s.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hi||y===Qs?O=s.DEPTH_COMPONENT24:y===Un?O=s.DEPTH_COMPONENT32F:y===zr&&(O=s.DEPTH_COMPONENT16),O}function S(R,y){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==vn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function P(R){const y=new WeakRef(R);n.get(R).__ref=y,p.add(y),v.register(R,y,y)}function A(R){const y=n.get(R).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function D(R){I(R.target)}function N(R){F(R.target)}function I(R){R.removeEventListener("dispose",D),A(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function F(R){R.removeEventListener("dispose",N),A(R),Q(R)}function G(){for(const R of p){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):I(y))}p.clear(),u.clear()}function W(R){const y=n.get(R);if(y.__webglInit===void 0)return;const O=R.source,et=d.get(O);if(et){const Z=et[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(R),Object.keys(et).length===0&&d.delete(O)}n.remove(R)}function H(R){const y=n.get(R);s.deleteTexture(y.__webglTexture);const O=R.source,et=d.get(O);delete et[y.__cacheKey],a.memory.textures--}function Q(R){const y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const O=R.depthTexture;if(O&&O.renderTarget===R&&I(O),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let ot=0;ot<y.__webglFramebuffer[Z].length;ot++)s.deleteFramebuffer(y.__webglFramebuffer[Z][ot]);else s.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)s.deleteFramebuffer(y.__webglFramebuffer[Z]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const et=R.textures;for(let Z=0,ot=et.length;Z<ot;Z++){const ut=n.get(et[Z]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[Z])}n.remove(R)}let X=0;function j(){X=0}function ht(){return X}function bt(R){X=R}function Xt(){const R=X;return R>=i.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),X+=1,R}function Y(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function gt(R,y){const O=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&O.__version!==R.version){const et=R.image;if(et===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(O,R,y);return}}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function Tt(R,y){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){rt(O,R,y);return}else R.isExternalTexture&&(O.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function zt(R,y){const O=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){rt(O,R,y);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function xt(R,y){const O=n.get(R);if(R.version>0&&O.__version!==R.version){Et(O,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}const Ft={[Sl]:s.REPEAT,[Ei]:s.CLAMP_TO_EDGE,[bl]:s.MIRRORED_REPEAT},Ae={[Fe]:s.NEAREST,[yo]:s.NEAREST_MIPMAP_NEAREST,[rh]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[Ad]:s.LINEAR_MIPMAP_NEAREST,[Js]:s.LINEAR_MIPMAP_LINEAR},Ot={[Ld]:s.NEVER,[Yu]:s.ALWAYS,[Id]:s.LESS,[Xu]:s.LEQUAL,[Dd]:s.EQUAL,[qu]:s.GEQUAL,[Nd]:s.GREATER,[Ud]:s.NOTEQUAL};function ee(R,y){let O=y.magFilter,et=y.minFilter;if(y.type===Un&&y.format!==Pi&&y.format!==yi&&t.has("OES_texture_float_linear")===!1&&((O!==Fe||et!==Fe&&et!==yo)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),O=Fe,et=et!==Fe&&et!==vn&&y.mipmaps.length>0?yo:Fe),s.texParameteri(R,s.TEXTURE_WRAP_S,Ft[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ft[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ft[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ae[O]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ae[et]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ot[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Fe||y.minFilter!==rh&&y.minFilter!==Js||y.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ue(R,y){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",D),P(y));const et=y.source;let Z=d.get(et);Z===void 0&&(Z={},d.set(et,Z));const ot=Y(y);if(ot!==R.__cacheKey){Z[ot]===void 0&&(Z[ot]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Z[ot].usedTimes++;const ut=Z[R.__cacheKey];ut!==void 0&&(Z[R.__cacheKey].usedTimes--,ut.usedTimes===0&&H(y)),R.__cacheKey=ot,R.__webglTexture=Z[ot].texture}return O}function J(R,y,O){return Math.floor(Math.floor(R/O)/y)}function lt(R,y,O,et){const ot=R.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,O,et,y.data);else{ot.sort((At,L)=>At.start-L.start);let ut=0;for(let At=1;At<ot.length;At++){const L=ot[ut],q=ot[At],nt=L.start+L.count,st=J(q.start,y.width,4),mt=J(L.start,y.width,4);q.start<=nt+1&&st===mt&&J(q.start+q.count-1,y.width,4)===st?L.count=Math.max(L.count,q.start+q.count-L.start):(++ut,ot[ut]=q)}ot.length=ut+1;const K=e.getParameter(s.UNPACK_ROW_LENGTH),$=e.getParameter(s.UNPACK_SKIP_PIXELS),ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let At=0,L=ot.length;At<L;At++){const q=ot[At],nt=Math.floor(q.start/4),st=Math.ceil(q.count/4),mt=nt%y.width,vt=Math.floor(nt/y.width),kt=st,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(s.TEXTURE_2D,0,mt,vt,kt,it,O,et,y.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,$),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct)}}function rt(R,y,O){let et=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=s.TEXTURE_3D);const Z=ue(R,y),ot=y.source;e.bindTexture(et,R.__webglTexture,s.TEXTURE0+O);const ut=n.get(ot);if(ot.version!==ut.__version||Z===!0){if(e.activeTexture(s.TEXTURE0+O),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const it=ce.getPrimaries(ce.workingColorSpace),$t=y.colorSpace===ki?null:ce.getPrimaries(y.colorSpace),It=y.colorSpace===ki||it===$t?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let $=_(y.image,!1,i.maxTextureSize);$=Bt(y,$);const ct=r.convert(y.format,y.colorSpace),At=r.convert(y.type);let L=E(y.internalFormat,ct,At,y.normalized,y.colorSpace,y.isVideoTexture);ee(et,y);let q;const nt=y.mipmaps,st=y.isVideoTexture!==!0,mt=ut.__version===void 0||Z===!0,vt=ot.dataReady,kt=S(y,$);if(y.isDepthTexture)L=x(y.format===yi,y.type),mt&&(st?e.texStorage2D(s.TEXTURE_2D,1,L,$.width,$.height):e.texImage2D(s.TEXTURE_2D,0,L,$.width,$.height,0,ct,At,null));else if(y.isDataTexture)if(nt.length>0){st&&mt&&e.texStorage2D(s.TEXTURE_2D,kt,L,nt[0].width,nt[0].height);for(let it=0,$t=nt.length;it<$t;it++)q=nt[it],st?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,ct,At,q.data):e.texImage2D(s.TEXTURE_2D,it,L,q.width,q.height,0,ct,At,q.data);y.generateMipmaps=!1}else st?(mt&&e.texStorage2D(s.TEXTURE_2D,kt,L,$.width,$.height),vt&&lt(y,$,ct,At)):e.texImage2D(s.TEXTURE_2D,0,L,$.width,$.height,0,ct,At,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){st&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,L,nt[0].width,nt[0].height,$.depth);for(let it=0,$t=nt.length;it<$t;it++)if(q=nt[it],y.format!==li)if(ct!==null)if(st){if(vt)if(y.layerUpdates.size>0){const It=qh(q.width,q.height,y.format,y.type);for(const _t of y.layerUpdates){const Zt=q.data.subarray(_t*It/q.data.BYTES_PER_ELEMENT,(_t+1)*It/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,_t,q.width,q.height,1,ct,Zt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,$.depth,ct,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,L,q.width,q.height,$.depth,0,q.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,$.depth,ct,At,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,L,q.width,q.height,$.depth,0,ct,At,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(s.TEXTURE_2D,kt,L,nt[0].width,nt[0].height);for(let it=0,$t=nt.length;it<$t;it++)q=nt[it],y.format!==li?ct!==null?st?vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,ct,q.data):e.compressedTexImage2D(s.TEXTURE_2D,it,L,q.width,q.height,0,q.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,ct,At,q.data):e.texImage2D(s.TEXTURE_2D,it,L,q.width,q.height,0,ct,At,q.data)}else if(y.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,L,$.width,$.height,$.depth),vt)if(y.layerUpdates.size>0){const it=qh($.width,$.height,y.format,y.type);for(const $t of y.layerUpdates){const It=$.data.subarray($t*it/$.data.BYTES_PER_ELEMENT,($t+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$t,$.width,$.height,1,ct,At,It)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ct,At,$.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,$.width,$.height,$.depth,0,ct,At,$.data);else if(y.isData3DTexture)st?(mt&&e.texStorage3D(s.TEXTURE_3D,kt,L,$.width,$.height,$.depth),vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ct,At,$.data)):e.texImage3D(s.TEXTURE_3D,0,L,$.width,$.height,$.depth,0,ct,At,$.data);else if(y.isFramebufferTexture){if(mt)if(st)e.texStorage2D(s.TEXTURE_2D,kt,L,$.width,$.height);else{let it=$.width,$t=$.height;for(let It=0;It<kt;It++)e.texImage2D(s.TEXTURE_2D,It,L,it,$t,0,ct,At,null),it>>=1,$t>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==it){it.appendChild($),u.add(y),it.onpaint=Zt=>{const Ve=Zt.changedElements;for(const Vn of u)Ve.includes(Vn.image)&&(Vn.needsUpdate=!0)},it.requestPaint();return}let $t;try{$t=it.getElementImageDefaultSize($)}catch(Zt){if(Zt.name!=="InvalidStateError")throw Zt;it.requestPaint();return}const It=Math.ceil($t.width),_t=Math.ceil($t.height);if(It===0||_t===0)return;(mt||R.__width!==It||R.__height!==_t)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,It,_t,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=It,R.__height=_t),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,$,{width:It,height:_t}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&mt){const it=Wt(nt[0]);e.texStorage2D(s.TEXTURE_2D,kt,L,it.width,it.height)}for(let it=0,$t=nt.length;it<$t;it++)q=nt[it],st?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ct,At,q):e.texImage2D(s.TEXTURE_2D,it,L,ct,At,q);y.generateMipmaps=!1}else if(st){if(mt){const it=Wt($);e.texStorage2D(s.TEXTURE_2D,kt,L,it.width,it.height)}vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,At,$)}else e.texImage2D(s.TEXTURE_2D,0,L,ct,At,$);w(y)&&y.mipmapsAutoUpdate===!0&&M(et),ut.__version=ot.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Et(R,y,O){if(y.image.length!==6)return;const et=ue(R,y),Z=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);const ot=n.get(Z);if(Z.version!==ot.__version||et===!0){e.activeTexture(s.TEXTURE0+O);const ut=ce.getPrimaries(ce.workingColorSpace),K=y.colorSpace===ki?null:ce.getPrimaries(y.colorSpace),$=y.colorSpace===ki||ut===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const ct=y.isCompressedTexture||y.image[0].isCompressedTexture,At=y.image[0]&&y.image[0].isDataTexture,L=[];for(let _t=0;_t<6;_t++)!ct&&!At?L[_t]=_(y.image[_t],!0,i.maxCubemapSize):L[_t]=At?y.image[_t].image:y.image[_t],L[_t]=Bt(y,L[_t]);const q=L[0],nt=r.convert(y.format,y.colorSpace),st=r.convert(y.type);let mt=E(y.internalFormat,nt,st,y.normalized,y.colorSpace);const vt=y.isVideoTexture!==!0,kt=ot.__version===void 0||et===!0,it=Z.dataReady;let $t=S(y,q);ee(s.TEXTURE_CUBE_MAP,y);let It;if(y.isDepthTexture){if(mt=x(y.format===yi,y.type),kt)if(vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,q.width,q.height);else for(let _t=0;_t<6;_t++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,q.width,q.height,0,nt,st,null)}else if(ct){vt&&kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,mt,q.width,q.height);for(let _t=0;_t<6;_t++){It=L[_t].mipmaps;for(let Zt=0;Zt<It.length;Zt++){const Ve=It[Zt];y.format!==li?nt!==null?vt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt,0,0,Ve.width,Ve.height,nt,Ve.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt,mt,Ve.width,Ve.height,0,Ve.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt,0,0,Ve.width,Ve.height,nt,st,Ve.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt,mt,Ve.width,Ve.height,0,nt,st,Ve.data)}}}else{if(It=y.mipmaps,vt&&kt){It.length>0&&$t++;const _t=Wt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,L[_t].width,L[_t].height,nt,st,L[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,L[_t].width,L[_t].height,0,nt,st,L[_t].data);for(let Zt=0;Zt<It.length;Zt++){const Vn=It[Zt].image[_t].image;vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt+1,0,0,Vn.width,Vn.height,nt,st,Vn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt+1,mt,Vn.width,Vn.height,0,nt,st,Vn.data)}}else{vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,nt,st,L[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,nt,st,L[_t]);for(let Zt=0;Zt<It.length;Zt++){const Ve=It[Zt];vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt+1,0,0,nt,st,Ve.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Zt+1,mt,nt,st,Ve.image[_t])}}}w(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),ot.__version=Z.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function pt(R,y,O,et,Z,ot){const ut=r.convert(O.format,O.colorSpace),K=r.convert(O.type),$=E(O.internalFormat,ut,K,O.normalized,O.colorSpace),ct=n.get(y),At=n.get(O);if(At.__renderTarget=y,!ct.__hasExternalTextures){const L=Math.max(1,y.width>>ot),q=Math.max(1,y.height>>ot);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,ot,$,L,q,y.depth,0,ut,K,null):e.texImage2D(Z,ot,$,L,q,0,ut,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),at(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,Z,At.__webglTexture,0,Se(y)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,Z,At.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function qt(R,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const et=y.depthTexture,Z=et&&et.isDepthTexture?et.type:null,ot=x(y.stencilBuffer,Z),ut=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(y),ot,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(y),ot,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ot,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,R)}else{const et=y.textures;for(let Z=0;Z<et.length;Z++){const ot=et[Z],ut=r.convert(ot.format,ot.colorSpace),K=r.convert(ot.type),$=E(ot.internalFormat,ut,K,ot.normalized,ot.colorSpace);at(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(y),$,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(y),$,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,$,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(R,y,O){const et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(y.depthTexture);Z.__renderTarget=y;const ot=et?y.depthTexture.image[0]:y.depthTexture.image;(!Z.__webglTexture||ot.width!==y.width||ot.height!==y.height)&&(ot.width=y.width,ot.height=y.height,y.depthTexture.needsUpdate=!0),et?xt(y.depthTexture,0):gt(y.depthTexture,0);const ut=Z.__webglTexture,K=Se(y),$=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+O:s.TEXTURE_2D,ct=y.depthTexture.format===yi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Pi)at(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,$,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ct,$,ut,0);else if(y.depthTexture.format===yi)at(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,$,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ct,$,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(R){const y=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const et=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",Z)};et.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=et}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(O)for(let et=0;et<6;et++)Nt(y.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],R,0):Nt(y.__webglFramebuffer,R,0);else if(O){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=s.createRenderbuffer(),qt(y.__webglDepthbuffer[et],R,!1);else{const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),qt(y.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(R,y,O){const et=n.get(R);y!==void 0&&pt(et.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&ne(R)}function xe(R){const y=R.texture,O=n.get(R),et=n.get(y);R.addEventListener("dispose",N),P(R);const Z=R.textures,ot=R.isWebGLCubeRenderTarget===!0,ut=Z.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=y.version,a.memory.textures++),ot){O.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){O.__webglFramebuffer[K]=[];for(let $=0;$<y.mipmaps.length;$++)O.__webglFramebuffer[K][$]=s.createFramebuffer()}else O.__webglFramebuffer[K]=s.createFramebuffer()}else{if(y.mipmaps.length>0){O.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)O.__webglFramebuffer[K]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(ut)for(let K=0,$=Z.length;K<$;K++){const ct=n.get(Z[K]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&at(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){const $=Z[K];O.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[K]);const ct=r.convert($.format,$.colorSpace),At=r.convert($.type),L=E($.internalFormat,ct,At,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),q=Se(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,L,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,O.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),qt(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),ee(s.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)pt(O.__webglFramebuffer[K][$],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else pt(O.__webglFramebuffer[K],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,$=Z.length;K<$;K++){const ct=Z[K],At=n.get(ct);let L=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,At.__webglTexture),ee(L,ct),pt(O.__webglFramebuffer,R,ct,s.COLOR_ATTACHMENT0+K,L,0),w(ct)&&M(L)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),ee(K,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)pt(O.__webglFramebuffer[$],R,y,s.COLOR_ATTACHMENT0,K,$);else pt(O.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,K,0);w(y)?M(K):y.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ne(R)}function z(R){const y=R.textures;for(let O=0,et=y.length;O<et;O++){const Z=y[O];if(w(Z)&&Z.mipmapsAutoUpdate===!0){const ot=T(R),ut=n.get(Z).__webglTexture;e.bindTexture(ot,ut),M(ot),e.unbindTexture()}}}const He=[];function ie(R){if(R.samples>0){if(at(R)===!1){const y=R.textures,O=R.width,et=R.height;let Z=s.COLOR_BUFFER_BIT;const ot=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=n.get(R),K=y.length>1;if(K)for(let ct=0;ct<y.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<y.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);const At=n.get(y[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,O,et,0,0,O,et,Z,s.NEAREST),l===!0&&(He.length=0,He.push(s.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&He.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,He))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ct=0;ct<y.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);const At=n.get(y[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Se(R){return Math.min(i.maxSamples,R.samples)}function at(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ne(R){const y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Bt(R,y){const O=R.colorSpace,et=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==$a&&O!==ki&&(ce.getTransfer(O)===Me?(et!==li||Z!==Nn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",O)),y}function Wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=j,this.getTextureUnits=ht,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=Tt,this.setTexture3D=zt,this.setTextureCube=xt,this.rebindTextures=oe,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=at,this.dispose=G}function Kv(s,t){function e(n,i=ki){let r;const a=ce.getTransfer(i);if(n===Nn)return s.UNSIGNED_BYTE;if(n===xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Hu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bu)return s.BYTE;if(n===ku)return s.SHORT;if(n===zr)return s.UNSIGNED_SHORT;if(n===gc)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===hn)return s.HALF_FLOAT;if(n===Vu)return s.ALPHA;if(n===Wu)return s.RGB;if(n===li)return s.RGBA;if(n===Pi)return s.DEPTH_COMPONENT;if(n===yi)return s.DEPTH_STENCIL;if(n===co)return s.RED;if(n===_c)return s.RED_INTEGER;if(n===Ms)return s.RG;if(n===Mc)return s.RG_INTEGER;if(n===yc)return s.RGBA_INTEGER;if(n===ka||n===Ga||n===Ha||n===Va)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===El||n===Tl||n===Al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===Ya||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Cl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ll)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ya)return r.COMPRESSED_RG11_EAC;if(n===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nl||n===Ul||n===zl||n===Fl||n===Ol||n===Bl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ql)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kl||n===$l||n===Zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Kl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Ql||n===Ka||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Jv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new cf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new _n({vertexShader:$v,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qv extends bs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",m=new Jv,g={},_=e.getContextAttributes();let w=null,M=null;const T=[],E=[],x=new tt;let S=null,P=null;const A=new kn;A.viewport=new Pe;const D=new kn;D.viewport=new Pe;const N=[A,D],I=new t0;let F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Io,T[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Io,T[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Io,T[Y]=gt),gt.getHandSpace()};function W(Y){const gt=E.indexOf(Y.inputSource);if(gt===-1)return;const Tt=T[gt];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Q);for(let Y=0;Y<T.length;Y++){const gt=E[Y];gt!==null&&(E[Y]=null,T[Y].disconnect(gt))}F=null,G=null,m.reset();for(const Y in g)delete g[Y];if(t.setRenderTarget(w),d=null,f=null,u=null,i=null,M=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){const Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,zt=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?yi:Pi,zt=_.stencil?Qs:hi);const Ft={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ft),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Sn(f.textureWidth,f.textureHeight,{format:li,type:Nn,depthTexture:new js(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Sn(d.framebufferWidth,d.framebufferHeight,{format:li,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Xt.setContext(i),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(Y){for(let gt=0;gt<Y.removed.length;gt++){const Tt=Y.removed[gt],zt=E.indexOf(Tt);zt>=0&&(E[zt]=null,T[zt].disconnect(Tt))}for(let gt=0;gt<Y.added.length;gt++){const Tt=Y.added[gt];let zt=E.indexOf(Tt);if(zt===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=E.length){E.push(Tt),zt=Ft;break}else if(E[Ft]===null){E[Ft]=Tt,zt=Ft;break}if(zt===-1)break}const xt=T[zt];xt&&xt.connect(Tt)}}function X(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let gt=Y.near,Tt=Y.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Tt=m.depthFar)),I.near=D.near=A.near=gt,I.far=D.far=A.far=Tt,(F!==I.near||G!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,G=I.far),I.layers.mask=Y.layers.mask|6,A.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;const zt=Y.parent,xt=I.cameras;X(I,zt);for(let Ft=0;Ft<xt.length;Ft++)X(xt[Ft],zt);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,I,zt)};function j(Y,gt,Tt){Tt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ja*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let ht=null;function bt(Y,gt){if(h=gt.getViewerPose(c||a),p=gt,h!==null){const Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let zt=!1;Tt.length!==I.cameras.length&&(I.cameras.length=0,zt=!0);for(let Ot=0;Ot<Tt.length;Ot++){const ee=Tt[Ot];let ue=null;if(d!==null)ue=d.getViewport(ee);else{const lt=u.getViewSubImage(f,ee);ue=lt.viewport,Ot===0&&(t.setRenderTargetTextures(M,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(M))}let J=N[Ot];J===void 0&&(J=new kn,J.layers.enable(Ot),J.viewport=new Pe,N[Ot]=J),J.matrix.fromArray(ee.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ee.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ue.x,ue.y,ue.width,ue.height),Ot===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),zt===!0&&I.cameras.push(J)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Ot=u.getDepthInformation(Tt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,i.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<Tt.length;Ot++){const ee=Tt[Ot].camera;if(ee){let ue=g[ee];ue||(ue=new cf,g[ee]=ue);const J=u.getCameraImage(ee);ue.sourceTexture=J}}}}for(let Tt=0;Tt<T.length;Tt++){const zt=E[Tt],xt=T[Tt];zt!==null&&xt!==void 0&&xt.update(zt,gt,c||a)}ht&&ht(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}const Xt=new Ef;Xt.setAnimationLoop(bt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}}const jv=new ae,zf=new Kt;zf.set(-1,0,0,0,1,0,0,0,1);function t_(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Mf(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const _=t.get(g),w=_.envMap,M=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function e_(s,t,e,n){let i={},r={};function a(_,w){const M=w.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,w){let M=i[_.id];M===void 0&&(p(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",m));const T=w.program;n.updateUBOMapping(_,T);const E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){const w=s.createBuffer(),M=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(_){const w=i[_.id],M=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,x=M.length;E<x;E++){const S=M[E];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],E,P,T);else h(S,E,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,w,M,T){if(f(_,w,M,T)===!0){const E=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){const A=x[P],D=v(A,!0);u(A,_.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function f(_,w,M,T){const E=_.value,x=w+"_"+M;if(Array.isArray(E)){T[x]===void 0&&(T[x]=[]);const S=T[x];let P=!1;for(let A=0;A<E.length;A++)d(E[A],S,A)===!0&&(P=!0);return P}return d(E,T,x)}function d(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{const T=w[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){const w=_.uniforms;let M=0;const T=16;for(let x=0,S=w.length;x<S;x++){const P=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,D=P.length;A<D;A++){const N=P[A],I=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(w[x])||Array.isArray(N.value);let G=M;for(let H=0,Q=I.length;H<Q;H++){const X=I[H],j=v(X,F),ht=M%T,bt=ht%j.boundary,Xt=ht+bt;M+=bt,Xt!==0&&T-Xt<j.storage&&(M+=T-Xt),H===0&&(G=M),M+=j.storage}const W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((M-G)/Float32Array.BYTES_PER_ELEMENT),N.__offset=G}}const E=M%T;return E>0&&(M+=T-E),_.__size=M,_.__cache={},this}function v(_,w){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){const w=_.target;w.removeEventListener("dispose",m),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function g(){for(const _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}const n_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let si=null;function i_(){return si===null&&(si=new wc(n_,16,16,Ms,hn),si.name="DFG_LUT",si.minFilter=vn,si.magFilter=vn,si.wrapS=Ei,si.wrapT=Ei,si.generateMipmaps=!1,si.needsUpdate=!0),si}class s_{constructor(t={}){const{canvas:e=Fd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Nn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=d,m=new Set([yc,Mc,_c]),g=new Set([Nn,hi,zr,Qs,xc,vc]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,E=null;const x=[],S=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let D=!1,N=null,I=null,F=null,G=null;this._outputColorSpace=ke;let W=0,H=0,Q=null,X=-1,j=null;const ht=new Pe,bt=new Pe;let Xt=null;const Y=new Lt(0);let gt=0,Tt=e.width,zt=e.height,xt=1,Ft=null,Ae=null;const Ot=new Pe(0,0,Tt,zt),ee=new Pe(0,0,Tt,zt);let ue=!1;const J=new Br,lt=new Ec;let rt=!1,Et=!1;const pt=new ae,qt=new C,Nt=new Pe,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function xe(){return Q===null?xt:1}let z=n;function He(b,U){return e.getContext(b,U)}let ie,Se,at,Ne,Bt,Wt,R,y,O,et,Z,ot,ut,K,$,ct,At,L,q,nt,st,mt,vt;try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${cc}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),z===null){const U="webgl2";if(z=He(U,b),z===null)throw He(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(b){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),me("WebGLRenderer: "+b.message),b}function kt(){ie=new ox(z),ie.init(),st=new Kv(z,ie),Se=new Zg(z,ie,t,st),at=new qv(z,ie),Se.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),I=z.createFramebuffer(),F=z.createFramebuffer(),G=z.createFramebuffer(),Ne=new hx(z),Bt=new Iv,Wt=new Yv(z,ie,at,Bt,Se,st,Ne),R=new ax(A),y=new l0(z),mt=new Kg(z,y),O=new lx(z,y,Ne,mt),et=new fx(z,O,y,mt,Ne),L=new ux(z,Se,Wt),$=new Jg(Bt),Z=new Lv(A,R,ie,Se,mt,$),ot=new t_(A,Bt),ut=new Nv,K=new kv(ie),At=new Yg(A,R,at,et,p,l),ct=new Xv(A,et,Se),vt=new e_(z,Ne,Se,at),q=new $g(z,ie,Ne),nt=new cx(z,ie,Ne),Ne.programs=Z.programs,A.capabilities=Se,A.extensions=ie,A.properties=Bt,A.renderLists=ut,A.shadowMap=ct,A.state=at,A.info=Ne}v!==Nn&&(P=new px(v,e.width,e.height,o,i,r));const it=new Qv(A,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(b){b===void 0||b===xt||(xt=b,this.setSize(Tt,zt,!1))},this.getSize=function(b){return b.set(Tt,zt)},this.setSize=function(b,U,V=!0){if(it.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=b,zt=U,e.width=Math.floor(b*xt),e.height=Math.floor(U*xt),V===!0&&(e.style.width=b+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(Tt*xt,zt*xt).floor()},this.setDrawingBufferSize=function(b,U,V){Tt=b,zt=U,xt=V,e.width=Math.floor(b*V),e.height=Math.floor(U*V),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(v===Nn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ht)},this.getViewport=function(b){return b.copy(Ot)},this.setViewport=function(b,U,V,B){b.isVector4?Ot.set(b.x,b.y,b.z,b.w):Ot.set(b,U,V,B),at.viewport(ht.copy(Ot).multiplyScalar(xe()).round())},this.getScissor=function(b){return b.copy(ee)},this.setScissor=function(b,U,V,B){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,U,V,B),at.scissor(bt.copy(ee).multiplyScalar(xe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(b){at.setScissorTest(ue=b)},this.setOpaqueSort=function(b){Ft=b},this.setTransparentSort=function(b){Ae=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,V=!0){let B=0;if(b){let k=!1;if(Q!==null){const ft=Q.texture.format;k=m.has(ft)}if(k){const ft=Q.texture.type,Rt=g.has(ft),dt=At.getClearColor(),yt=At.getClearAlpha(),Ut=dt.r,Gt=dt.g,le=dt.b;Rt?(_[0]=Ut,_[1]=Gt,_[2]=le,_[3]=yt,z.clearBufferuiv(z.COLOR,0,_)):(w[0]=Ut,w[1]=Gt,w[2]=le,w[3]=yt,z.clearBufferiv(z.COLOR,0,w))}else B|=z.COLOR_BUFFER_BIT}U&&(B|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(B|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&z.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),N=b},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),P!==null&&P.dispose(),At.dispose(),ut.dispose(),K.dispose(),Wt.dispose(),Bt.dispose(),R.dispose(),et.dispose(),O.dispose(),mt.dispose(),vt.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",Wc),it.removeEventListener("sessionend",Xc),Zi.stop()};function $t(b){b.preventDefault(),Qa("WebGLRenderer: Context Lost."),D=!0}function It(){Qa("WebGLRenderer: Context Restored."),D=!1;const b=Ne.autoReset,U=ct.enabled,V=ct.autoUpdate,B=ct.needsUpdate,k=ct.type;kt(),Ne.autoReset=b,ct.enabled=U,ct.autoUpdate=V,ct.needsUpdate=B,ct.type=k}function _t(b){me("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Zt(b){const U=b.target;U.removeEventListener("dispose",Zt),Ve(U)}function Ve(b){Vn(b),Bt.remove(b)}function Vn(b){const U=Bt.get(b).programs;U!==void 0&&(U.forEach(function(V){Z.releaseProgram(V)}),(b.isShaderMaterial||b.isNodeMaterial)&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,V,B,k,ft){U===null&&(U=ne);const Rt=k.isMesh&&k.matrixWorld.determinantAffine()<0,dt=td(b,U,V,B,k);at.setMaterial(B,Rt);let yt=V.index,Ut=1;if(B.wireframe===!0){if(yt=O.getWireframeAttribute(V),yt===void 0)return;Ut=2}const Gt=V.drawRange,le=V.attributes.position;let Pt=Gt.start*Ut,se=(Gt.start+Gt.count)*Ut;ft!==null&&(Pt=Math.max(Pt,ft.start*Ut),se=Math.min(se,(ft.start+ft.count)*Ut)),yt!==null?(Pt=Math.max(Pt,0),se=Math.min(se,yt.count)):le!=null&&(Pt=Math.max(Pt,0),se=Math.min(se,le.count));const Ue=se-Pt;if(Ue<0||Ue===1/0)return;mt.setup(k,B,dt,V,yt);let Ee,be=q;if(yt!==null&&(Ee=y.get(yt),be=nt,be.setIndex(Ee)),k.isMesh)B.wireframe===!0?(at.setLineWidth(B.wireframeLinewidth*xe()),be.setMode(z.LINES)):be.setMode(z.TRIANGLES);else if(k.isLine){let sn=B.linewidth;sn===void 0&&(sn=1),at.setLineWidth(sn*xe()),k.isLineSegments?be.setMode(z.LINES):k.isLineLoop?be.setMode(z.LINE_LOOP):be.setMode(z.LINE_STRIP)}else k.isPoints?be.setMode(z.POINTS):k.isSprite&&be.setMode(z.TRIANGLES);if(k.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))be.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const sn=k._multiDrawStarts,Ct=k._multiDrawCounts,dn=k._multiDrawCount,ve=yt?y.get(yt).bytesPerElement:1,Ji=Bt.get(B).currentProgram.getUniforms();for(let rn=0;rn<dn;rn++)Ji.setValue(z,"_gl_DrawID",rn),be.render(sn[rn]/ve,Ct[rn])}else if(k.isInstancedMesh)be.renderInstances(Pt,Ue,k.count);else if(V.isInstancedBufferGeometry){const sn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ct=Math.min(V.instanceCount,sn);be.renderInstances(Pt,Ue,Ct)}else be.render(Pt,Ue)};function Vc(b,U,V,B){N!==null&&b.isNodeMaterial&&N.setObject(B,b),rt===!0&&$.setState(b,V,!1),b.transparent===!0&&b.side===en&&b.forceSinglePass===!1?(b.side=yn,b.needsUpdate=!0,lr(b,U,B),b.side=vs,b.needsUpdate=!0,lr(b,U,B),b.side=en):lr(b,U,B)}this.compile=function(b,U,V=null){V===null&&(V=b),N!==null&&N.renderStart(b,U,V),E=K.get(V),E.init(U),S.push(E),V.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),b!==V&&b.traverseVisible(function(k){k.isLight&&k.layers.test(U.layers)&&(E.pushLight(k),k.castShadow&&E.pushShadow(k))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),Et=this.localClippingEnabled,rt=$.init(this.clippingPlanes,Et),rt===!0&&$.setGlobalState(this.clippingPlanes,U),N!==null&&ct.render(E.state.shadowsArray,V,U);const B=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ft=k.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){const dt=ft[Rt];Vc(dt,V,U,k),B.add(dt)}else Vc(ft,V,U,k),B.add(ft)}),E=S.pop(),N!==null&&N.renderEnd(),B},this.compileAsync=function(b,U,V=null){const B=this.compile(b,U,V);return new Promise(k=>{function ft(){if(B.forEach(function(Rt){const yt=Bt.get(Rt).currentProgram;(yt===void 0||yt.isReady())&&B.delete(Rt)}),B.size===0){k(b);return}setTimeout(ft,10)}ie.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let go=null;function Qf(b){go&&go(b)}function Wc(){Zi.stop()}function Xc(){Zi.start()}const Zi=new Ef;Zi.setAnimationLoop(Qf),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(b){go=b,it.setAnimationLoop(b),b===null?Zi.stop():Zi.start()},it.addEventListener("sessionstart",Wc),it.addEventListener("sessionend",Xc),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(b,U);const V=it.enabled===!0&&it.isPresenting===!0,B=P!==null&&(Q===null||V)&&P.begin(A,Q);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(U),U=it.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,U,Q),E=K.get(b,S.length),E.init(U),E.state.textureUnits=Wt.getTextureUnits(),S.push(E),pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?lt.setFromArrayCamera(U):J.setFromProjectionMatrix(pt,Jn,U.reversedDepth),Et=this.localClippingEnabled,rt=$.init(this.clippingPlanes,Et),T=ut.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const Rt=A.xr.getDepthSensingMesh();Rt!==null&&xo(Rt,U,-1/0,A.sortObjects)}xo(b,U,0,A.sortObjects),T.finish(),N!==null&&N.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Ft,Ae),oe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,oe&&At.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),rt===!0&&$.beginShadows();const k=E.state.shadowsArray;if(ct.render(k,b,U),rt===!0&&$.endShadows(),(B&&P.hasRenderPass())===!1){const Rt=T.opaque,dt=T.transmissive;if(E.setupLights(),U.isArrayCamera){const yt=U.cameras;if(dt.length>0)for(let Ut=0,Gt=yt.length;Ut<Gt;Ut++){const le=yt[Ut];Yc(Rt,dt,b,le)}oe&&At.render(b);for(let Ut=0,Gt=yt.length;Ut<Gt;Ut++){const le=yt[Ut];qc(T,b,le,le.viewport)}}else dt.length>0&&Yc(Rt,dt,b,U),oe&&At.render(b),qc(T,b,U)}Q!==null&&H===0&&(Wt.updateMultisampleRenderTarget(Q),Wt.updateRenderTargetMipmap(Q)),B&&P.end(A),b.isScene===!0&&b.onAfterRender(A,b,U),mt.resetDefaultState(),X=-1,j=null,S.pop(),S.length>0?(E=S[S.length-1],Wt.setTextureUnits(E.state.textureUnits),rt===!0&&$.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,N!==null&&N.renderEnd()};function xo(b,U,V,B){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){const Rt=U.isArrayCamera?lt:J;if(!b.frustumCulled||b.intersectsFrustum(Rt)){B&&Nt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pt);const dt=et.update(b),yt=b.material;yt.visible&&T.push(b,dt,yt,V,Nt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){const Rt=U.isArrayCamera?lt:J;if(!b.frustumCulled||b.intersectsFrustum(Rt)){const dt=et.update(b),yt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Nt.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Nt.copy(dt.boundingSphere.center)),Nt.applyMatrix4(b.matrixWorld).applyMatrix4(pt)),Array.isArray(yt)){const Ut=dt.groups;for(let Gt=0,le=Ut.length;Gt<le;Gt++){const Pt=Ut[Gt],se=yt[Pt.materialIndex];se&&se.visible&&T.push(b,dt,se,V,Nt.z,Pt,U)}}else yt.visible&&T.push(b,dt,yt,V,Nt.z,null,U)}}}const ft=b.children;for(let Rt=0,dt=ft.length;Rt<dt;Rt++)xo(ft[Rt],U,V,B)}function qc(b,U,V,B){const{opaque:k,transmissive:ft,transparent:Rt}=b;E.setupLightsView(V),rt===!0&&$.setGlobalState(A.clippingPlanes,V),B&&at.viewport(ht.copy(B)),k.length>0&&Zr(k,U,V),ft.length>0&&Zr(ft,U,V),Rt.length>0&&Zr(Rt,U,V),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Yc(b,U,V,B){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){const Pt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new Sn(1,1,{generateMipmaps:!0,type:Pt?hn:Nn,minFilter:Js,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const ft=E.state.transmissionRenderTarget[B.id],Rt=B.viewport||ht;ft.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);const dt=A.getRenderTarget(),yt=A.getActiveCubeFace(),Ut=A.getActiveMipmapLevel();A.setRenderTarget(ft),A.getClearColor(Y),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),oe&&At.render(V);const Gt=A.toneMapping;A.toneMapping=Ai;const le=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),rt===!0&&$.setGlobalState(A.clippingPlanes,B),Zr(b,V,B),Wt.updateMultisampleRenderTarget(ft),Wt.updateRenderTargetMipmap(ft),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let se=0,Ue=U.length;se<Ue;se++){const Ee=U[se],{object:be,geometry:sn,material:Ct,group:dn}=Ee;if(Ct.side===en&&be.layers.test(B.layers)){const ve=Ct.side;Ct.side=yn,Ct.needsUpdate=!0,Kc(be,V,B,sn,Ct,dn),Ct.side=ve,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Wt.updateMultisampleRenderTarget(ft),Wt.updateRenderTargetMipmap(ft))}A.setRenderTarget(dt,yt,Ut),A.setClearColor(Y,gt),le!==void 0&&(B.viewport=le),A.toneMapping=Gt}function Zr(b,U,V){const B=U.isScene===!0?U.overrideMaterial:null;for(let k=0,ft=b.length;k<ft;k++){const Rt=b[k],{object:dt,geometry:yt,group:Ut}=Rt;let Gt=Rt.material;Gt.allowOverride===!0&&B!==null&&(Gt=B),dt.layers.test(V.layers)&&Kc(dt,U,V,yt,Gt,Ut)}}function Kc(b,U,V,B,k,ft){N!==null&&k.isNodeMaterial&&N.setObject(b,k),b.onBeforeRender(A,U,V,B,k,ft),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(A,U,V,B,b,ft),k.transparent===!0&&k.side===en&&k.forceSinglePass===!1?(k.side=yn,k.needsUpdate=!0,A.renderBufferDirect(V,U,B,k,b,ft),k.side=vs,k.needsUpdate=!0,A.renderBufferDirect(V,U,B,k,b,ft),k.side=en):A.renderBufferDirect(V,U,B,k,b,ft),b.onAfterRender(A,U,V,B,k,ft)}function $c(b){let U=0;for(const V of b)V.texture!==null&&U++;return U}function lr(b,U,V){U.isScene!==!0&&(U=ne);const B=Bt.get(b),k=E.state.lights,ft=E.state.shadowsArray,Rt=k.state.version,dt=Z.getParameters(b,k.state,ft,U,V,E.state.lightProbeGridArray),yt=Z.getProgramCacheKey(dt);let Ut=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const Gt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=R.get(b.envMap||B.environment,Gt),B.envMapRotation=B.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",Zt),Ut=new Map,B.programs=Ut,B.programVariants=new Map);let le=Ut.get(yt);if(le!==void 0){if(B.currentProgram===le&&B.lightsStateVersion===Rt)return Jc(b,dt),le}else dt.uniforms=Z.getUniforms(b),N!==null&&b.isNodeMaterial&&N.build(b,V,dt),b.onBeforeCompile(dt,A),le=Z.acquireProgram(dt,yt),Ut.set(yt,le),B.uniforms=dt.uniforms;const Pt=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=$.uniform),Jc(b,dt),B.needsLights=nd(b),B.lightsStateVersion=Rt,B.needsLights&&(Pt.ambientLightColor.value=k.state.ambient,Pt.sunLights.value=k.state.sun,Pt.sunLightShadows.value=k.state.sunShadow,Pt.directionalLights.value=k.state.directional,Pt.directionalLightShadows.value=k.state.directionalShadow,Pt.spotLights.value=k.state.spot,Pt.spotLightShadows.value=k.state.spotShadow,Pt.rectAreaLights.value=k.state.rectArea,Pt.ltc_1.value=k.state.rectAreaLTC1,Pt.ltc_2.value=k.state.rectAreaLTC2,Pt.pointLights.value=k.state.point,Pt.pointLightShadows.value=k.state.pointShadow,Pt.hemisphereLights.value=k.state.hemi,Pt.sunShadowMatrix.value=k.state.sunShadowMatrix,Pt.sunShadowCascade.value=k.state.sunShadowCascade,Pt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pt.spotLightMatrix.value=k.state.spotLightMatrix,Pt.spotLightMap.value=k.state.spotLightMap,Pt.pointShadowMatrix.value=k.state.pointShadowMatrix),B.numLightProbeGrids=$c(E.state.lightProbeGridArray),B.currentProgram=le,B.uniformsList=null,le}function jf(b,U,V,B,k){const ft=Bt.get(b),Rt=ft.currentProgram.id+","+B+","+k;let dt=ft.programVariants.get(Rt);return dt===void 0?(dt=lr(b,U,V),ft.programVariants.set(Rt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=B,ft.toneMapping=k),dt}function Zc(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=Wa.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Jc(b,U){const V=Bt.get(b);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function td(b,U,V,B,k){U.isScene!==!0&&(U=ne),Wt.resetTextureUnits();const ft=U.fog,Rt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,dt=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ce.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ut=R.get(B.envMap||Rt,yt),Gt=B.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,le=!!V.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!V.morphAttributes.position,se=!!V.morphAttributes.normal,Ue=!!V.morphAttributes.color;let Ee=Ai;B.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ee=A.toneMapping);const be=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,sn=be!==void 0?be.length:0,Ct=Bt.get(B),dn=E.state.lights;if(rt===!0&&(Et===!0||b!==j)){const Re=b===j&&B.id===X;$.setState(B,b,Re)}let ve=!1,Ji=!1;B.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==dn.state.version||k.isBatchedMesh&&Ct.batching===!1||!k.isBatchedMesh&&Ct.batching===!0||k.isBatchedMesh&&Ct.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Ct.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Ct.instancing===!1||!k.isInstancedMesh&&Ct.instancing===!0||k.isSkinnedMesh&&Ct.skinning===!1||!k.isSkinnedMesh&&Ct.skinning===!0||k.isInstancedMesh&&Ct.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ct.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ct.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ct.instancingMorph===!1&&k.morphTexture!==null||Ct.envMap!==Ut||B.fog===!0&&Ct.fog!==ft||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==$.numPlanes||Ct.numIntersection!==$.numIntersection)||Ct.vertexAlphas!==Gt||Ct.vertexTangents!==le||Ct.morphTargets!==Pt||Ct.morphNormals!==se||Ct.morphColors!==Ue||Ct.morphTargetsCount!==sn||Ct.numLightProbeGrids!==$c(E.state.lightProbeGridArray)?ve=!0:(Ct.outputColorSpace!==dt||Ct.toneMapping!==Ee)&&(Ji=!0):(ve=!0,Ct.__version=B.version);let rn=Ct.currentProgram;(ve===!0||Ji===!0)&&(rn=Ji===!0?jf(B,U,k,dt,Ee):lr(B,U,k),N&&B.isNodeMaterial&&N.onUpdateProgram(B,rn,Ct));let Jr=!1,Li=!1,Qi=!1;const pe=rn.getUniforms(),Qe=Ct.uniforms;if(at.useProgram(rn.program)&&(Jr=!0,Li=!0,Qi=!0),B.id!==X&&(X=B.id,Li=!0),Jr||j!==b){at.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pe.setValue(z,"projectionMatrix",b.projectionMatrix),pe.setValue(z,"viewMatrix",b.matrixWorldInverse);const Xe=pe.map.cameraPosition;Xe!==void 0&&Xe.setValue(z,qt.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&pe.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pe.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,Li=!0,Qi=!0)}if(Ct.needsLights&&(dn.state.sunShadowMap.length>0&&pe.setValue(z,"sunShadowMap",dn.state.sunShadowMap,Wt),dn.state.directionalShadowMap.length>0&&pe.setValue(z,"directionalShadowMap",dn.state.directionalShadowMap,Wt),dn.state.spotShadowMap.length>0&&pe.setValue(z,"spotShadowMap",dn.state.spotShadowMap,Wt),dn.state.pointShadowMap.length>0&&pe.setValue(z,"pointShadowMap",dn.state.pointShadowMap,Wt)),k.isSkinnedMesh){pe.setOptional(z,k,"bindMatrix"),pe.setOptional(z,k,"bindMatrixInverse");const Re=k.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),pe.setValue(z,"boneTexture",Re.boneTexture,Wt))}k.isBatchedMesh&&(pe.setOptional(z,k,"batchingTexture"),pe.setValue(z,"batchingTexture",k._matricesTexture,Wt),pe.setOptional(z,k,"batchingIdTexture"),pe.setValue(z,"batchingIdTexture",k._indirectTexture,Wt),pe.setOptional(z,k,"batchingColorTexture"),k._colorsTexture!==null&&pe.setValue(z,"batchingColorTexture",k._colorsTexture,Wt));const Wn=V.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&L.update(k,V,rn),(Li||Ct.receiveShadow!==k.receiveShadow)&&(Ct.receiveShadow=k.receiveShadow,pe.setValue(z,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Qe.envMapIntensity.value=U.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=i_()),Li){if(pe.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&ed(Qe,Qi),ft&&B.fog===!0&&ot.refreshFogUniforms(Qe,ft),ot.refreshMaterialUniforms(Qe,B,xt,zt,E.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){const Re=M;let Xe=0;for(const ei of E.state.lightProbeGridArray)ei.texture!==null&&(Re.textures[Xe]=ei.texture,Re.min[Xe]=ei.boundingBox.min,Re.max[Xe]=ei.boundingBox.max,Re.resolution[Xe]=ei.resolution,Re.intensity[Xe]=ei.intensity,Xe++);for(const ei in Re)Re[ei].length=Xe;Qe.probesSH.value=Re.textures,Qe.probesMin.value=Re.min,Qe.probesMax.value=Re.max,Qe.probesResolution.value=Re.resolution,Qe.probesIntensity.value=Re.intensity}Wa.upload(z,Zc(Ct),Qe,Wt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Wa.upload(z,Zc(Ct),Qe,Wt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pe.setValue(z,"center",k.center),pe.setValue(z,"modelViewMatrix",k.modelViewMatrix),pe.setValue(z,"normalMatrix",k.normalMatrix),pe.setValue(z,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){const Re=B.uniformsGroups;for(let Xe=0,ei=Re.length;Xe<ei;Xe++){const jc=Re[Xe];vt.update(jc,rn),vt.bind(jc,rn)}}return rn}function ed(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function nd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(b,U,V){const B=Bt.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=U,Bt.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:V,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){const V=Bt.get(b);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,V=0){Q=b,W=U,H=V;let B=null,k=!1,ft=!1;if(b){const dt=Bt.get(b);if(dt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(z.FRAMEBUFFER,dt.__webglFramebuffer),ht.copy(b.viewport),bt.copy(b.scissor),Xt=b.scissorTest,at.viewport(ht),at.scissor(bt),at.setScissorTest(Xt),X=-1;return}else if(dt.__webglFramebuffer===void 0)Wt.setupRenderTarget(b);else if(dt.__hasExternalTextures)Wt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Gt=b.depthTexture;if(dt.__boundDepthTexture!==Gt){if(Gt!==null&&Bt.has(Gt)&&(b.width!==Gt.image.width||b.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(b)}}const yt=b.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ft=!0);const Ut=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?B=Ut[U][V]:B=Ut[U],k=!0):b.samples>0&&Wt.useMultisampledRTT(b)===!1?B=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?B=Ut[V]:B=Ut,ht.copy(b.viewport),bt.copy(b.scissor),Xt=b.scissorTest}else ht.copy(Ot).multiplyScalar(xt).round(),bt.copy(ee).multiplyScalar(xt).round(),Xt=ue;if(V!==0&&(B=I),at.bindFramebuffer(z.FRAMEBUFFER,B)&&at.drawBuffers(b,B),at.viewport(ht),at.scissor(bt),at.setScissorTest(Xt),k){const dt=Bt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,dt.__webglTexture,V)}else if(ft){const dt=U;for(let yt=0;yt<b.textures.length;yt++){const Ut=Bt.get(b.textures[yt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+yt,Ut.__webglTexture,V,dt)}}else if(b!==null&&V!==0){const dt=Bt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,V)}X=-1};function Qc(b){const U=Bt.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=Se.textureFormatReadable(b.format),U.__typeReadable=Se.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,V,B,k,ft,Rt,dt=0){if(!(b&&b.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(yt=yt[Rt]),Array.isArray(yt)&&(yt=yt[0]),yt){const Ut=at.getBoundFramebuffer(z.READ_FRAMEBUFFER);at.bindFramebuffer(z.READ_FRAMEBUFFER,yt);try{const Gt=b.textures[dt],le=Gt.format,Pt=Gt.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);const se=Qc(Gt);if(se.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-B&&V>=0&&V<=b.height-k&&z.readPixels(U,V,B,k,st.convert(le),st.convert(Pt),ft)}finally{at.bindFramebuffer(z.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,U,V,B,k,ft,Rt,dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(yt=yt[Rt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(U>=0&&U<=b.width-B&&V>=0&&V<=b.height-k){const Ut=at.getBoundFramebuffer(z.READ_FRAMEBUFFER);at.bindFramebuffer(z.READ_FRAMEBUFFER,yt);const Gt=b.textures[dt],le=Gt.format,Pt=Gt.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);const se=Qc(Gt);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ue),z.bufferData(z.PIXEL_PACK_BUFFER,ft.byteLength,z.STREAM_READ),z.readPixels(U,V,B,k,st.convert(le),st.convert(Pt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(z.READ_FRAMEBUFFER,Ut);const Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Od(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ue),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ue),z.deleteSync(Ee),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,V=0){const B=Math.pow(2,-V),k=Math.floor(b.image.width*B),ft=Math.floor(b.image.height*B),Rt=U!==null?U.x:0,dt=U!==null?U.y:0;Wt.setTexture2D(b,0),at.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,V,0,0,Rt,dt,k,ft),at.unbindTexture()},this.copyTextureToTexture=function(b,U,V=null,B=null,k=0,ft=0){let Rt,dt,yt,Ut,Gt,le,Pt,se,Ue;const Ee=b.isCompressedTexture?b.mipmaps[ft]:b.image;if(V!==null)Rt=V.max.x-V.min.x,dt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,Ut=V.min.x,Gt=V.min.y,le=V.isBox3?V.min.z:0;else{const pe=Math.pow(2,-k);Rt=Math.floor(b.width*pe),dt=Math.floor(b.height*pe),b.isDataArrayTexture?yt=Ee.depth:b.isData3DTexture?yt=Math.floor(Ee.depth*pe):yt=1,Ut=0,Gt=0,le=0}B!==null?(Pt=B.x,se=B.y,Ue=B.z):(Pt=0,se=0,Ue=0);const be=st.convert(U.format),sn=st.convert(U.type);let Ct;U.isData3DTexture?(Wt.setTexture3D(U,0),Ct=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Wt.setTexture2DArray(U,0),Ct=z.TEXTURE_2D_ARRAY):(Wt.setTexture2D(U,0),Ct=z.TEXTURE_2D),at.activeTexture(z.TEXTURE0),at.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),at.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),at.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);const dn=at.getParameter(z.UNPACK_ROW_LENGTH),ve=at.getParameter(z.UNPACK_IMAGE_HEIGHT),Ji=at.getParameter(z.UNPACK_SKIP_PIXELS),rn=at.getParameter(z.UNPACK_SKIP_ROWS),Jr=at.getParameter(z.UNPACK_SKIP_IMAGES);at.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),at.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),at.pixelStorei(z.UNPACK_SKIP_PIXELS,Ut),at.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),at.pixelStorei(z.UNPACK_SKIP_IMAGES,le);const Li=b.isDataArrayTexture||b.isData3DTexture,Qi=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const pe=Bt.get(b),Qe=Bt.get(U),Wn=Bt.get(pe.__renderTarget),Re=Bt.get(Qe.__renderTarget);at.bindFramebuffer(z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Xe=0;Xe<yt;Xe++)Li&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,k,le+Xe),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.get(U).__webglTexture,ft,Ue+Xe)),z.blitFramebuffer(Ut,Gt,Ut+Rt,Gt+dt,Pt,se,Pt+Rt,se+dt,z.DEPTH_BUFFER_BIT,z.NEAREST);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Bt.has(b)){const pe=Bt.get(b),Qe=Bt.get(U);at.bindFramebuffer(z.READ_FRAMEBUFFER,F),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let Wn=0;Wn<yt;Wn++)Li?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pe.__webglTexture,k,le+Wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pe.__webglTexture,k),Qi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.__webglTexture,ft,Ue+Wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Qe.__webglTexture,ft),k!==0?z.blitFramebuffer(Ut,Gt,Ut+Rt,Gt+dt,Pt,se,Pt+Rt,se+dt,z.COLOR_BUFFER_BIT,z.NEAREST):Qi?z.copyTexSubImage3D(Ct,ft,Pt,se,Ue+Wn,Ut,Gt,Rt,dt):z.copyTexSubImage2D(Ct,ft,Pt,se,Ut,Gt,Rt,dt);at.bindFramebuffer(z.READ_FRAMEBUFFER,null),at.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Qi?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Ct,ft,Pt,se,Ue,Rt,dt,yt,be,sn,Ee.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(Ct,ft,Pt,se,Ue,Ee.width,Ee.height,yt,be,Ee.data):z.texSubImage3D(Ct,ft,Pt,se,Ue,Rt,dt,yt,be,sn,Ee):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ft,Pt,se,Rt,dt,be,sn,Ee.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ft,Pt,se,Ee.width,Ee.height,be,Ee.data):z.texSubImage2D(z.TEXTURE_2D,ft,Pt,se,Rt,dt,be,sn,Ee);at.pixelStorei(z.UNPACK_ROW_LENGTH,dn),at.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),at.pixelStorei(z.UNPACK_SKIP_PIXELS,Ji),at.pixelStorei(z.UNPACK_SKIP_ROWS,rn),at.pixelStorei(z.UNPACK_SKIP_IMAGES,Jr),ft===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(Ct),at.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&Wt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Wt.setTextureCube(b,0):b.isData3DTexture?Wt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Wt.setTexture2DArray(b,0):Wt.setTexture2D(b,0),at.unbindTexture()},this.resetState=function(){W=0,H=0,Q=null,at.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const Xa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ar{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const r_=new Ic(-1,1,1,-1,0,1);class a_ extends Je{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}}const o_=new a_;class Uc{constructor(t){this._mesh=new te(o_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,r_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class l_ extends ar{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof _n?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Vr.clone(t.uniforms),this.material=new _n({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Uc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class pu extends ar{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class c_ extends ar{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class h_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new l_(Xa),this.copyPass.material.blending=ps,this.timer=new wf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}pu!==void 0&&(a instanceof pu?n=!0:a instanceof c_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class u_ extends ar{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vr.clone(Ca.uniforms),this.material=new yf({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new Uc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===dc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class f_ extends ar{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Lt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const d_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class nr extends ar{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,a,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Sn(r,a,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Sn(r,a,{type:hn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=d_;this.highPassUniforms=Vr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _n({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vr.clone(Xa.uniforms),this.blendMaterial=new _n({uniforms:this.copyUniforms,vertexShader:Xa.vertexShader,fragmentShader:Xa.fragmentShader,premultipliedAlpha:!0,blending:Ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new Ge,this._fsQuad=new Uc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=nr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=nr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const i=[],r=[];for(let a=1;a<t;a+=2){const o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new _n({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new _n({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}nr.BlurDirectionX=new tt(1,0);nr.BlurDirectionY=new tt(0,1);class p_{ctx;master;motor;music;noise;on=!1;toggle(t){this.on=t,t&&!this.ctx&&this.init(),t&&this.ctx?.resume(),this.master?.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.08)}init(){const t=this.ctx=new AudioContext;this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination),this.music=t.createGain(),this.music.gain.value=.7,this.music.connect(this.master),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const e=this.noise.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;setInterval(this.schedule,70);const n=t.createOscillator(),i=t.createOscillator(),r=t.createBiquadFilter(),a=t.createGain();n.type="triangle",i.type="sawtooth",r.type="lowpass",a.gain.value=0,n.connect(r),i.connect(r),r.connect(a),a.connect(this.master),n.start(),i.start(),this.motor={a:n,b:i,f:r,g:a}}engine(t){if(!this.on||!this.motor)return;const e=this.ctx.currentTime,n=this.motor;n.a.frequency.setTargetAtTime(58+t*2.6,e,.08),n.b.frequency.setTargetAtTime(58.7+t*2.6,e,.08),n.f.frequency.setTargetAtTime(160+t*16,e,.1),n.g.gain.setTargetAtTime(.03+Math.min(1,t/40)*.08,e,.1)}note(t,e=0,n=.5,i=.16,r=t){if(!this.on||!this.ctx)return;const a=this.ctx,o=a.currentTime+e,l=a.createOscillator(),c=a.createGain();l.type="sine",l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(r,o+n),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.master),l.start(o),l.stop(o+n+.05)}ship(){if(!this.on||!this.ctx)return;const t=this.ctx;for(const[e,n]of[[98,0],[123.5,0],[98,1.9],[123.5,1.9]]){const i=t.currentTime+n,r=t.createOscillator(),a=t.createGain(),o=t.createBiquadFilter();r.type="sawtooth",r.frequency.value=e,o.type="lowpass",o.frequency.value=520,a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(.11,i+.15),a.gain.setValueAtTime(.11,i+1.3),a.gain.exponentialRampToValueAtTime(1e-4,i+1.7),r.connect(o),o.connect(a),a.connect(this.master),r.start(i),r.stop(i+1.8)}}gull(){this.note(1450,0,.16,.04,980),this.note(1650,.19,.2,.04,1100),this.note(1500,.42,.14,.03,1e3)}horn(){for(const t of[415,523])this.note(t,0,.42,.2)}pulse(){this.note(240,0,.9,.22,980)}found(t){const n=392*2**(([0,2,4,7,9][t%5]+12*Math.floor(t/5))/12);this.note(n,0,.6),this.note(n*1.5,.09,.7)}arrive(){[392,494,587,784].forEach((t,e)=>this.note(t,e*.07,.8,.12))}crowd(){if(!this.on||!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource(),i=t.createBiquadFilter(),r=t.createGain();n.buffer=this.noise,n.loop=!0,i.type="bandpass",i.frequency.setValueAtTime(500,e),i.frequency.linearRampToValueAtTime(1100,e+.5),i.Q.value=.7,r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.5,e+.25),r.gain.exponentialRampToValueAtTime(.001,e+2.6),n.connect(i),i.connect(r),r.connect(this.master),n.start(e),n.stop(e+2.7)}alarm(){for(let t=0;t<6;t++)this.note(t%2?520:780,t*.2,.19,.2)}fanfare(){[523,659,784,1047,784,1047].forEach((t,e)=>{this.note(t,e*.12,.6,.16),this.note(t/2,e*.12,.6,.12)})}step=0;at=0;station=0;setStation(t){this.station=t,this.step=0,this.ctx&&(this.at=this.ctx.currentTime+.12)}schedule=()=>{if(!this.on||!this.ctx||document.hidden)return;const t=m_[this.station],e=60/t.bpm/t.div;for(this.at<this.ctx.currentTime&&(this.at=this.ctx.currentTime+.05);this.at<this.ctx.currentTime+.25;)this.tick(t,this.step++,this.at,e),this.at+=e};tick(t,e,n,i){const r=e%t.steps,a=Math.floor(e/t.steps),o=(u,f=0)=>440*2**((t.tonic+t.scale[(u%7+7)%7]+12*(Math.floor(u/7)+f)-69)/12);t.dum.includes(r)&&this.drum(n,t.drum==="davul"?"davul":"dum",t.drum==="davul"?.6:.42),t.tek.includes(r)&&this.drum(n,"tek",t.drum==="davul"?.22:.16),t.ka?.includes(r)&&this.drum(n,"ka",.07);const l=t.bass[a%t.bass.length];r===0&&(this.tone(n,o(l,-2),i*t.steps,.12,"triangle",500,.02),t.drone&&this.tone(n,o(0,-1),i*t.steps,t.drone,"sawtooth",700,.3));const c=t.melody[a%t.melody.length],h=c[r];if(h&&h!=="."&&h!=="-"){let u=1;for(;c[r+u]===".";)u++;this.lead(t.lead,n,o(Number(h)),i*u)}}lead(t,e,n,i){const r=this.ctx,a=r.createGain(),o=r.createBiquadFilter();if(o.connect(a),a.connect(this.music),t==="baglama"){const p=i>.3?Math.floor(i/.075):1;for(let v=0;v<p;v++){const m=e+v*.075,g=r.createOscillator(),_=r.createGain();g.type="sawtooth",g.frequency.value=n,_.gain.setValueAtTime(0,m),_.gain.linearRampToValueAtTime(v?.05:.09,m+.004),_.gain.exponentialRampToValueAtTime(.001,m+(p>1?.11:i+.25)),g.connect(_),_.connect(o),g.start(m),g.stop(m+i+.3)}o.type="lowpass",o.frequency.setValueAtTime(3200,e),o.frequency.exponentialRampToValueAtTime(900,e+i+.2),o.Q.value=3,a.gain.value=1;return}const l=r.createOscillator(),c=r.createOscillator(),h=r.createOscillator(),u=r.createGain();h.frequency.value=t==="zurna"?5.8:4.5,u.gain.value=n*(t==="zurna"?.012:.008),h.connect(u),u.connect(l.frequency),u.connect(c.frequency),l.frequency.value=n,c.frequency.value=n*(t==="zurna"?1.004:2),l.type=t==="zurna"?"sawtooth":"sine",c.type=t==="zurna"?"square":"sine",o.type=t==="zurna"?"bandpass":"lowpass",o.frequency.value=t==="zurna"?1500:2400,o.Q.value=t==="zurna"?1.6:.7;const f=t==="zurna"?.11:.09;a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(f,e+(t==="ney"?.08:.02)),a.gain.setValueAtTime(f,e+Math.max(.03,i-.04)),a.gain.linearRampToValueAtTime(0,e+i+.03);const d=r.createGain();d.gain.value=t==="zurna"?.5:.15,l.connect(o),c.connect(d),d.connect(o);for(const p of[l,c,h])p.start(e),p.stop(e+i+.06);if(t==="ney"){const p=r.createBufferSource(),v=r.createBiquadFilter(),m=r.createGain();p.buffer=this.noise,v.type="bandpass",v.frequency.value=n*2,v.Q.value=2,m.gain.setValueAtTime(0,e),m.gain.linearRampToValueAtTime(.05,e+.06),m.gain.linearRampToValueAtTime(0,e+i),p.connect(v),v.connect(m),m.connect(this.music),p.start(e,Math.random()),p.stop(e+i+.05)}}tone(t,e,n,i,r,a,o=.008){const l=this.ctx,c=l.createOscillator(),h=l.createBiquadFilter(),u=l.createGain();c.type=r,c.frequency.value=e,h.type="lowpass",h.frequency.value=a,u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(i,t+o),u.gain.exponentialRampToValueAtTime(5e-4,t+n),c.connect(h),h.connect(u),u.connect(this.music),c.start(t),c.stop(t+n+.02)}drum(t,e,n){const i=this.ctx,r=i.createGain();if(r.connect(this.music),r.gain.setValueAtTime(n,t),e==="davul"||e==="dum"){const c=i.createOscillator(),h=e==="davul"?.42:.22;c.frequency.setValueAtTime(e==="davul"?95:140,t),c.frequency.exponentialRampToValueAtTime(e==="davul"?48:70,t+h*.6),r.gain.exponentialRampToValueAtTime(.001,t+h),c.connect(r),c.start(t),c.stop(t+h+.02);return}const a=i.createBufferSource(),o=i.createBiquadFilter(),l=e==="tek"?.07:.035;if(a.buffer=this.noise,o.type="bandpass",o.frequency.value=e==="tek"?2600:5200,o.Q.value=1.2,r.gain.exponentialRampToValueAtTime(.001,t+l),a.connect(o),o.connect(r),a.start(t,Math.random()),a.stop(t+l+.02),e==="tek"){const c=i.createOscillator(),h=i.createGain();c.frequency.value=820,h.gain.setValueAtTime(n*.5,t),h.gain.exponentialRampToValueAtTime(.001,t+.06),c.connect(h),h.connect(this.music),c.start(t),c.stop(t+.07)}}}const m_=[{bpm:124,div:4,steps:16,tonic:62,scale:[0,1,4,5,7,8,10],lead:"zurna",drum:"davul",drone:.02,melody:["4.454.3.2.343.2.","1.232.1.0...0.12","4.567.6.5.4.3.2.","3.432.121.0.0..."],bass:[0,0,3,0],dum:[0,8],tek:[4,6,12,14]},{bpm:66,div:3,steps:9,tonic:57,scale:[0,2,3,5,7,9,10],lead:"baglama",drum:"darbuka",melody:["4.3.2.1..","2.3.4.3..","5.4.3.2.1","0........","7.6.5.4..","5.4.3.2..","3.2.1.2.1","0........"],bass:[0,3,4,0],dum:[0,6],tek:[2,4,8],ka:[1,3,5,7]},{bpm:84,div:4,steps:16,tonic:64,scale:[0,2,3,5,7,8,11],lead:"ney",drum:"darbuka",drone:.012,melody:["7...6.5.4...3.4.","5.......----3.4.","5...4.3.2...1.2.","0.......--------"],bass:[0,5,3,4],dum:[0,10],tek:[4,12],ka:[2,6,8,14]}],_r=new C;function On(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;_r.copy(t),_r[n]=0,_r.normalize();const c=.5*a/(a+o),h=1-_r.angleTo(s)/l;return Math.sign(_r[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Qt extends Ke{constructor(t=1,e=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,v=new C,m=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:v.set(1,0,0),d[_+0]=On(v,c,"z","y",r,n),d[_+1]=1-On(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[_+0]=1-On(v,c,"z","y",r,n),d[_+1]=1-On(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[_+0]=1-On(v,c,"x","z",r,t),d[_+1]=On(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-On(v,c,"x","z",r,t),d[_+1]=1-On(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-On(v,c,"x","y",r,t),d[_+1]=1-On(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[_+0]=On(v,c,"x","y",r,t),d[_+1]=1-On(v,c,"y","x",r,e);break}}static fromJSON(t){return new Qt(t.width,t.height,t.depth,t.segments,t.radius)}}function Ff(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Je;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let f=0;f<s.length;++f){const d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=mu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);const p=mu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function mu(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const u=h.isInterleavedBufferAttribute?Un:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new Cn(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){const v=h.getComponent(f,p);o.setComponent(f+u,p,v)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const g_=new Float64Array(1);new Int32Array(g_.buffer);const gs=new Gn({vertexColors:!0,roughness:.55,metalness:.05}),zc=new Ge({vertexColors:!0});class St{parts=[];add(t,e,n,i,r,a={}){const o=t.index?t.toNonIndexed():t;if(a.rx&&o.rotateX(a.rx),a.rz&&o.rotateZ(a.rz),a.ry&&o.rotateY(a.ry),o.translate(n,i,r),!e&&o.attributes.color)return this.parts.push(o),this;const l=new Lt(e),c=o.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)l.toArray(h,u*3);return o.setAttribute("color",new Cn(h,3)),this.parts.push(o),this}box(t,e,n,i,r=0,a=0,o=0,l){return this.add(new Ke(t,e,n),i,r,a+e/2,o,l)}cyl(t,e,n,i,r=0,a=0,o=0,l=16,c){return this.add(new jn(t,e,n,l),i,r,a+n/2,o,c)}cone(t,e,n,i=0,r=0,a=0,o=16,l){return this.add(new uo(t,e,o),n,i,r+e/2,a,l)}ball(t,e,n=0,i=0,r=0){return this.add(new Te(t,18,12),e,n,i,r)}dome(t,e,n=0,i=0,r=0,a){return this.add(new Te(t,24,10,0,Math.PI*2,0,Math.PI/2),e,n,i,r,a)}ico(t,e,n=0,i=0,r=0){return this.add(new In(t,0),e,n,i,r)}caps(t,e,n,i=0,r=0,a=0,o){return this.add(new Bn(t,e,6,14),n,i,r,a,o)}torus(t,e,n,i=0,r=0,a=0,o,l=Math.PI*2){return this.add(new ms(t,e,10,32,l),n,i,r,a,o)}geometry(){for(const t of this.parts)for(const e of Object.keys(t.attributes))["position","normal","color"].includes(e)||t.deleteAttribute(e);return Ff(this.parts)}mesh(t=!0){const e=new te(this.geometry(),gs);return e.castShadow=e.receiveShadow=!0,e}neon(t=2.4){const e=this.geometry(),n=e.attributes.color.array;for(let i=0;i<n.length;i++)n[i]*=t;return new te(e,zc)}}const ac='"Unbounded Variable", sans-serif',x_='"Onest Variable", sans-serif',Ht=(s,t,e,n,i,r,a)=>{s.fillStyle=a,s.beginPath(),s.roundRect(t,e,n,i,r),s.fill()},vi=(s,t,e,n,i)=>{s.fillStyle=i,s.beginPath(),s.arc(t,e,n,0,7),s.fill()},$n=(s,t,e,n)=>{s.strokeStyle=e,s.lineWidth=n,s.lineCap=s.lineJoin="round",s.beginPath(),t.forEach(([i,r],a)=>a?s.lineTo(i,r):s.moveTo(i,r)),s.stroke()},ss=(s,t,e,n,i)=>{s.fillStyle=i,s.beginPath(),s.arc(t,e,n,Math.PI*.85,Math.PI*2.15),s.lineTo(t,e+n*2.2),s.closePath(),s.fill(),vi(s,t,e,n*.42,"#fff")},gu=(s,t,e,n)=>{Ht(s,t,e,210,400,34,"#150a1e"),Ht(s,t+12,e+12,186,376,24,n),Ht(s,t+70,e+20,70,14,7,"#150a1e")},tl=(s,t,e,n,i)=>{s.save(),s.beginPath(),s.roundRect(t,e,n,i,22),s.clip(),s.fillStyle="#efe6da",s.fillRect(t,e,n,i),s.fillStyle="#a7dcc0",s.fillRect(t,e+i*.6,n*.4,i),s.fillStyle="#8fd0ee",s.fillRect(t+n*.72,e,n*.4,i*.4);for(let r=0;r<7;r++)$n(s,[[t-20,e+r*i*.19],[t+n+20,e+r*i*.19-50]],"#fff",11),$n(s,[[t+r*n*.19,e-20],[t+r*n*.19+46,e+i+20]],"#fff",11);s.restore()},v_={eosb:{bg:["#0c5b73","#21c7b0"],draw(s){tl(s,10,60,500,400);for(const[t,e,n]of[[90,150,"#e07a5f"],[250,110,"#8a86c4"],[380,250,"#e07a5f"],[180,320,"#f4663c"]])Ht(s,t,e,80,62,6,n),Ht(s,t+52,e-34,18,40,3,n);ss(s,300,260,34,"#f5b83d")}},ilw:{bg:["#7a2f3b","#f2a04e"],draw(s){for(let t=0;t<3;t++){const e=10+t*180;Ht(s,e,130,130,330,6,"#e9c795");for(let n=0;n<3;n++)Ht(s,e+n*48,98,34,40,3,"#e9c795");Ht(s,e,230,130,18,0,"#b4533a"),Ht(s,e,330,130,18,0,"#b4533a"),Ht(s,e+44,260,42,60,20,"#5a2430")}Ht(s,0,290,520,170,0,"#dcb27c"),Ht(s,0,350,520,18,0,"#b4533a"),ss(s,262,190,46,"#e07a5f")}},gazmatik:{bg:["#ff6a2b","#f5b83d"],draw(s){gu(s,150,50,"#efe6da"),tl(s,162,92,186,346),ss(s,210,190,27,"#ff6a2b"),ss(s,300,270,27,"#2f9bd6"),ss(s,225,350,27,"#2f9bd6"),$n(s,[[210,250],[250,300],[300,330]],"#8a86c4",9)}},eti:{bg:["#1b2a6b","#4c8dff"],draw(s){Ht(s,0,70,520,390,24,"#fff8f0"),[120,190,150,240,290].forEach((t,e)=>Ht(s,50+e*88,420-t,56,t,8,e===4?"#f5b83d":e%2?"#4c8dff":"#1b2a6b")),$n(s,[[70,270],[166,220],[254,240],[342,150],[440,105]],"#e07a5f",11)}},omars:{bg:["#4b1d6b","#c94bb0"],draw(s){Ht(s,0,70,520,390,24,"#1c0f2b");for(let e=1;e<6;e++)$n(s,[[20,70+e*65],[500,70+e*65]],"#3b2450",2);const t=Array.from({length:48},(e,n)=>[24+n*10,300-n*2.4+Math.sin(n*.9)*26+(n>32?-40:0)]);$n(s,t,"#7fc4c8",9),$n(s,[[20,180],[500,180]],"#e07a5f",5),vi(s,356,172,17,"#f5b83d")}},petromatik:{bg:["#8f1236","#ff5a5a"],draw(s){s.save(),s.translate(260,260),s.rotate(-.13),Ht(s,-230,-145,460,290,30,"#161a24"),Ht(s,-230,-80,460,52,0,"#e07a5f"),Ht(s,-190,0,80,60,12,"#f5b83d");for(let t=0;t<4;t++)Ht(s,-190+t*98,88,78,18,9,"#fff");s.restore(),vi(s,420,400,58,"#2fae7c"),$n(s,[[393,402],[413,422],[449,380]],"#fff",13)}},ydc:{bg:["#26304f","#8c9cc9"],draw(s){for(const[t,e]of[[150,350],[370,350],[260,160]])for(let n=5;n>0;n--)vi(s,t,e,n*21,n%2?"#e6ebf7":"#9aa7c7");Ht(s,330,60,190,74,20,"#f5b83d"),$n(s,[[360,98],[380,116],[416,78]],"#161a24",11)}},fos:{bg:["#0a3d8f","#2fb7ff"],draw(s){gu(s,60,50,"#fff8f0"),[0,1,2,3].forEach(t=>{Ht(s,88,118+t*74,154,56,12,t?"#dfe9f7":"#f5b83d"),vi(s,116,146+t*74,13,"#0a3d8f")}),tl(s,300,130,210,250),ss(s,360,220,25,"#e07a5f"),ss(s,445,285,25,"#8a86c4")}},isg:{bg:["#d88a00","#ffd84d"],draw(s){s.fillStyle="#fff",s.beginPath(),s.moveTo(260,60),s.lineTo(450,130),s.quadraticCurveTo(450,380,260,470),s.quadraticCurveTo(70,380,70,130),s.closePath(),s.fill(),s.fillStyle="#f4663c",s.beginPath(),s.arc(260,290,118,Math.PI,0),s.fill(),Ht(s,118,284,284,32,16,"#f4663c"),Ht(s,238,158,44,130,14,"#d64b20")}},kizilay:{bg:["#a80f2a","#ff5872"],draw(s){s.fillStyle="#fff",s.beginPath(),s.moveTo(260,440),s.bezierCurveTo(-40,250,90,40,260,180),s.bezierCurveTo(430,40,560,250,260,440),s.fill(),Ht(s,236,210,48,150,10,"#d8262f"),Ht(s,185,261,150,48,10,"#d8262f")}},glas:{bg:["#2a1a4f","#8b63e8"],draw(s){Ht(s,246,100,28,330,8,"#f5b83d"),Ht(s,160,420,200,34,12,"#f5b83d"),$n(s,[[70,170],[450,130]],"#f5b83d",18),vi(s,260,100,28,"#f5b83d");for(const[t,e]of[[70,170],[450,130]])$n(s,[[t-62,e+150],[t,e],[t+62,e+150]],"#fff",6),s.fillStyle="#fff",s.beginPath(),s.arc(t,e+150,74,0,Math.PI),s.fill()}},gibui:{bg:["#b0505a","#ff8a4c"],draw(s){Ht(s,0,60,520,400,24,"#fff8f0"),Ht(s,30,92,200,70,35,"#8a86c4"),Ht(s,260,92,230,70,14,"#e6dcea"),Ht(s,30,195,130,66,33,"#2fae7c"),vi(s,127,228,26,"#fff"),[0,1,2].forEach(t=>Ht(s,190+t*104,195,90,66,14,t?"#e6dcea":"#f5b83d")),Ht(s,30,295,460,135,18,"#161a24"),Ht(s,60,325,190,20,10,"#e07a5f"),Ht(s,60,360,330,16,8,"#8c7a9c"),Ht(s,60,390,270,16,8,"#8c7a9c")}},gibweb:{bg:["#203a5c","#5f8fbf"],draw(s){Ht(s,0,60,520,400,22,"#f5f1ea"),Ht(s,0,60,520,46,22,"#2b3242"),[0,1,2].forEach(t=>vi(s,34+t*26,83,8,["#c8643f","#d99a3a","#5f8a6b"][t])),Ht(s,34,132,300,34,10,"#203a5c"),Ht(s,34,182,220,16,8,"#9aa3ad"),Ht(s,34,212,260,16,8,"#9aa3ad"),Ht(s,34,254,130,44,22,"#c8643f"),Ht(s,352,132,134,166,16,"#d6e0ea"),[0,1,2].forEach(t=>Ht(s,34+t*156,330,140,104,14,"#e4e9ee"))}},dvd:{bg:["#0d4f63","#36d1c4"],draw(s){Ht(s,0,60,520,400,24,"#fff8f0"),Ht(s,0,60,520,58,24,"#d8262f"),[0,1,2,3,4,5].forEach(t=>{const e=30+t%3*158,n=148+Math.floor(t/3)*152;Ht(s,e,n,142,134,16,t?"#e2eef0":"#f5b83d"),vi(s,e+71,n+50,25,t?"#0d4f63":"#161a24"),Ht(s,e+26,n+94,90,14,7,t?"#7fa9b2":"#161a24")})}}};function __(s){const t=document.createElement("canvas");t.width=1280,t.height=640;const e=t.getContext("2d"),n=v_[s.id],i=e.createLinearGradient(0,640,1280,0);i.addColorStop(0,n.bg[0]),i.addColorStop(1,n.bg[1]),e.fillStyle=i,e.fillRect(0,0,1280,640),e.save(),e.translate(700,60),n.draw(e),e.restore();const r=s.name.split(" "),a=Math.ceil(r.length/2),o=s.name.length>12&&r.length>1?[r.slice(0,a).join(" "),r.slice(a).join(" ")]:[s.name];let l=104;do e.font=`850 ${--l}px ${ac}`;while(Math.max(...o.map(p=>e.measureText(p).width))>590);e.fillStyle="#fff",o.forEach((p,v)=>e.fillText(p,60,300+v*l*1.12-(o.length-1)*l*.5)),e.font=`600 37px ${x_}`;const c=s.tech.split(", ");for(let p=0;p<c.length;p+=2)e.fillText(c.slice(p,p+2).join(", "),62,300+o.length*l*.62+70+p*25);const h=new ti(t);h.colorSpace=ke,h.anisotropy=8;const u=new Yt,f=new St().add(new Qt(10.5,5.5,.4,3,.12),"#161a24",0,6.4,-.24).cyl(.17,.22,4.2,"#161a24",-3.4,0,-.3,10).cyl(.17,.22,4.2,"#161a24",3.4,0,-.3,10).box(9,.12,.8,"#161a24",0,3.4,.2);u.add(f.mesh());const d=new te(new nn(10,5),new Ge({map:h,color:new Lt(1.12,1.12,1.12)}));return d.position.set(0,6.4,0),u.add(d),u}function M_(s,t){const e=document.createElement("canvas"),n=e.getContext("2d");let i=0,r=0;for(const[c,h]of s)n.font=`850 ${h}px ${ac}`,i=Math.max(i,n.measureText(c).width),r+=h*1.15;e.width=Math.ceil(i+60),e.height=Math.ceil(r+30),n.textAlign="center",n.textBaseline="middle";let a=15;for(const[c,h]of s)n.font=`850 ${h}px ${ac}`,n.fillStyle="#fff",n.fillText(c,e.width/2,a+h*.6),a+=h*1.15;const o=new ti(e);return o.colorSpace=ke,o.anisotropy=8,new te(new nn(1,e.height/e.width),new Ge({map:o,color:new Lt(t).multiplyScalar(2.6),transparent:!0,depthWrite:!1}))}const cn={uTime:{value:0},uRover:{value:new C},uPulse:{value:new Pe(0,0,-1,0)},uHeight:{value:null},uSize:{value:400},uNight:{value:0}},Of=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }`,Fc=Of,y_=`
  vec3 root=instanceMatrix[3].xyz;
  vec2 away=root.xz-uRover.xz; float ad=length(away)+.001;
  float push=smoothstep(3.6,1.,ad)*step(abs(root.y-uRover.y),5.);
  transformed.xz+=away/ad*push*transformed.y*.7;
  transformed.x+=sin(uTime*1.3+root.x*.3+root.z*.2)*.018*transformed.y*transformed.y*.3;`,S_={terrain:{vert:"vRoad=aRoad;",decl:"attribute vec3 aRoad; varying vec3 vRoad;",frag:`{
      float h=vWPos.y; float n=vn(vWPos.xz*.09)*.6+vn(vWPos.xz*.4)*.4;
      vec3 sand=vec3(.93,.60,.42), lawn=mix(vec3(.05,.17,.17),vec3(.10,.30,.24),n), plaza=mix(vec3(.16,.15,.19),vec3(.24,.22,.26),n);
      float city=smoothstep(.35,.6,vn(vWPos.xz*.035+9.));
      vec3 col=mix(lawn,plaza,city); col=mix(sand*(.8+n*.3),col,smoothstep(1.5,2.6,h+n*.8));
      // Ara sokaklar: ışıklı ince ızgara
      vec2 g=abs(fract(vWPos.xz/11.-.5)-.5)*11.; float gw=fwidth(vWPos.x)+fwidth(vWPos.z);
      float st=1.-smoothstep(.5,.55+gw,min(g.x,g.y)); float hi=smoothstep(3.,4.5,h);
      col=mix(col,vec3(.10,.07,.15),st*hi);
      vec2 q=vWPos.xz/11.; float dots=smoothstep(.22+gw*.5,.05,min(g.x,g.y))*step(.72,fract((g.x<g.y?q.y:q.x)*5.));
      lampGlow+=vec3(1.,.55,.22)*dots*hi*(1.-smoothstep(6.4,9.,vRoad.x))*0.;
      lampGlow+=vec3(1.,.55,.22)*dots*hi*smoothstep(8.,11.,vRoad.x)*(.7+uNight*.7);
      float lat=vRoad.x<9.?abs(vRoad.z):vRoad.x; float lw=gw;
      float walk=1.-smoothstep(6.4,6.4+lw,lat); col=mix(col,vec3(.38,.34,.36)*(.92+.08*step(.5,fract(vRoad.y*.7))),walk);
      float rd=1.-smoothstep(4.6-lw,4.6+lw,lat);
      vec3 asphalt=vec3(.05,.05,.062)*(.85+.3*vn(vWPos.xz*3.));
      col=mix(col,asphalt,rd);
      float dash=(1.-smoothstep(.1,.1+lw,lat))*smoothstep(0.,lw,fract(vRoad.y/5.)*5.-2.4)*rd;
      col=mix(col,vec3(1.,.8,.35),dash); lampGlow+=vec3(1.,.68,.2)*dash*.55;
      float edge=1.-smoothstep(.09,.09+lw,abs(lat-4.5)); 
      vec3 neon=.55*mix(vec3(1.,.5,.32),vec3(.45,.75,.85),smoothstep(-.2,.2,sin(vRoad.y*.012)));
      col=mix(col,neon,edge); lampGlow+=neon*edge*(.95+uNight*.9);
      lampGlow+=neon*rd*exp(-(4.5-lat)*1.1)*.16;
      // Sokak lambalarının altındaki ışık havuzları
      float lp=abs(fract(vRoad.y/17.)-.5)*17.; float pool=exp(-(lp*lp)/14.)*exp(-pow(max(0.,5.2-lat),2.)/9.)*(1.-smoothstep(6.,8.,lat));
      lampGlow+=vec3(1.,.58,.25)*pool*(.16+uNight*.26);
      float wet=rd*smoothstep(.45,.62,vn(vWPos.xz*.16)); roadWet=rd*.55+wet*.35;
      float ring=1.-smoothstep(0.,1.1,abs(distance(vWPos.xz,uPulse.xy)-uPulse.z)); lampGlow+=vec3(1.,.75,.15)*ring*uPulse.w*2.;
      diffuseColor.rgb=col;
    }`},prop:{vert:"",decl:"",frag:""},tree:{vert:y_,decl:"attribute float aMix; varying float vMix;",frag:""}};function Oc(s,t){if(t==="prop")return s;const e=S_[t];return s.onBeforeCompile=n=>{Object.assign(n.uniforms,cn);const i=`uniform float uTime; uniform vec3 uRover; uniform vec4 uPulse; uniform float uNight; varying vec3 vWPos;
`;n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+i+e.decl).replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vert).replace("#include <project_vertex>",`#include <project_vertex>
vWPos=(modelMatrix*vec4(transformed,1.)).xyz;`),e.frag&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+i+`varying vec3 vRoad; vec3 lampGlow=vec3(0.); float roadWet=0.;
`+Of).replace("#include <color_fragment>",`#include <color_fragment>
`+e.frag).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.16,roadWet);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=lampGlow;`))},s.customProgramCacheKey=()=>"look-"+t,s}const Ys=(s,t)=>new Lt(s).multiplyScalar(t),rs=[[-2.52,.8,.02,.4],[-2.4,.95,-.12,.6],[-2.05,1.03,-.2,.69],[-1.5,1.08,-.2,.67],[-.95,1.03,-.2,.54],[-.3,.99,-.2,.47],[.4,.99,-.2,.47],[.95,1.03,-.2,.52],[1.5,1.08,-.2,.53],[2,1.02,-.19,.4],[2.35,.9,-.14,.24],[2.52,.74,-.06,.1]],b_=(s,t,e,n,i)=>.5*(2*t+(e-s)*i+(2*s-5*t+4*e-n)*i*i+(3*t-s-3*e+n)*i*i*i);function Bf(s=0){const n=[],i=[],r=[];for(let o=0;o<=66;o++){const l=o/66*(rs.length-1),c=Math.min(rs.length-2,Math.floor(l)),h=l-c,u=m=>b_(rs[Math.max(0,c-1)][m],rs[c][m],rs[c+1][m],rs[Math.min(rs.length-1,c+2)][m],h),f=u(0),d=u(1)+s,p=u(2)-s,v=u(3)+s;for(let m=0;m<=34;m++){const g=m/34*Math.PI,_=Math.cos(g),w=Math.sin(g),M=p+(v-p)*w**.62,T=(M-p)/(v-p);n.push(Math.sign(_)*Math.abs(_)**.34*d*(.9+.1*Math.sin(Math.min(1,T*1.5)*Math.PI)),M,f),r.push(o/66,m/34)}}for(let o=0;o<66;o++)for(let l=0;l<34;l++){const c=o*35+l,h=c+34+1;i.push(c,c+1,h,h,c+1,h+1)}for(const[o,l]of[[0,!0],[66,!1]]){const c=o*35,h=n.length/3;n.push(0,n[c*3+1+Math.floor(34/2)*3]*.5,n[c*3+2]),r.push(o/66,0);for(let u=0;u<34;u++)l?i.push(h,c+u+1,c+u):i.push(h,c+u,c+u+1)}const a=new Je;return a.setAttribute("position",new Cn(new Float32Array(n),3)),a.setAttribute("uv",new Cn(new Float32Array(r),2)),a.setIndex(i),a.computeVertexNormals(),a}let Ks;function w_(){const s=new Yt,t=new Gn({color:"#131019",roughness:.8}),e=new Gn({color:"#7d7f86",metalness:.95,roughness:.25}),n=(r,a)=>{const o=new te(r,a);o.castShadow=!0,s.add(o)};n(new ms(.33,.12,14,32).rotateY(Math.PI/2).scale(1.35,1,1),t),n(new jn(.3,.3,.2,28).rotateZ(Math.PI/2),t);const i=new St().torus(.27,.025,"#ffffff",0,0,0,{ry:Math.PI/2}).cyl(.06,.06,.32,"#e07a5f",0,-.16,0,14,{rz:Math.PI/2});for(let r=0;r<5;r++){const a=r/5*Math.PI*2;i.add(new Qt(.28,.27,.07,2,.02),"#ffffff",0,Math.cos(a)*.14,Math.sin(a)*.14,{rx:a})}return n(i.geometry(),e),s}function E_(s){const t=document.createElement("canvas");t.width=64,t.height=256;const e=t.getContext("2d");e.fillStyle=s,e.fillRect(0,0,64,256),e.fillStyle="#efe3cf",e.fillRect(0,104,64,16),e.fillRect(0,136,64,16),e.fillStyle="#c8643f",e.fillRect(0,124,64,8),e.fillStyle="#efe3cf",e.fillRect(0,34,64,4),e.fillRect(0,218,64,4);const n=new ti(t);return n.colorSpace=ke,n}function kf(s="#174f5a",t=!1){const e=new Yt,n=new Yt,i=[],r=[];if(e.add(n),Ks??=Bf(),t){const _=new Ge({color:Ys("#7fc4c8",1.1),transparent:!0,opacity:.32,depthWrite:!1,blending:Ti});n.add(new te(Ks,_));const w=new te(Ks,new Ge({color:Ys("#7fc4c8",1.6),wireframe:!0,transparent:!0,opacity:.12,depthWrite:!1}));return n.add(w),{root:e,body:n,wheels:i,fronts:r,flames:[],brake:void 0}}const a=new Bh({map:E_(s),metalness:.55,roughness:.24,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.6,sheen:.4,sheenColor:"#c8643f"}),o=new te(Ks,a);o.castShadow=o.receiveShadow=!0,n.add(o);const l="#17101f",c=new St;c.add(new Qt(1.56,.12,1.75,4,.06),l,0,.47,-.32).add(new Qt(1.5,.2,.36,4,.08),l,0,.56,.5);for(const _ of[-.4,.4])c.add(new Qt(.56,.66,.18,4,.08),"#c9a27a",_,.78,-.98,{rx:-.18}).add(new Qt(.3,.2,.13,4,.06),"#c9a27a",_,1.17,-1.06,{rx:-.18}).add(new Qt(.56,.12,.6,3,.05),"#c9a27a",_,.53,-.62);c.torus(.19,.026,l,.4,.78,.22,{rx:-.35}),c.add(new Qt(2.06,.1,3,3,.04),l,0,-.2,0).add(new Qt(1.7,.18,.2,3,.05),l,0,-.03,-2.42).add(new Qt(1.24,.13,.2,3,.05),l,0,-.02,2.4),c.add(new Qt(1.94,.055,.42,3,.02),"#1c1f26",0,1,-2.25,{rx:.1}).box(1.94,.02,.06,"#c8643f",0,1.03,-2.05).box(.06,.4,.2,l,-.7,.6,-2.2).box(.06,.4,.2,l,.7,.6,-2.2);for(const _ of[-1,1]){c.add(new Qt(.24,.14,.18,3,.06),"#1c1f26",_*1.12,.72,.62).add(new Qt(.03,.17,.66,2,.01),l,_*1.03,.2,-.75),c.cyl(.09,.09,.2,"#b9b4c9",_*.45,-.1,-2.56,14,{rx:Math.PI/2});for(const w of[-1.5,1.5])c.cyl(.52,.52,.1,l,_*1.02,-.05,w,30,{rz:Math.PI/2})}n.add(c.mesh());const h=new St().box(1.78,.07,.05,"#ff1238",0,.33,-2.5).box(.5,.03,.05,"#fff2dc",-.6,.27,2.36,{ry:-.42}).box(.5,.03,.05,"#fff2dc",.6,.27,2.36,{ry:.42});n.add(h.neon(4.2));const u=new te(new nn(3.6,6.2).rotateX(-Math.PI/2),new Ge({map:Gf(),color:Ys("#f2a65a",1.3),transparent:!0,depthWrite:!1,blending:Ti}));u.position.y=-.36,n.add(u);const f=new te(new jn(1,1.24,.56,28,1,!0,-.78,1.56),new Bh({color:"#8fd8ff",transparent:!0,opacity:.3,roughness:.03,metalness:.1,side:en,envMapIntensity:2}));f.scale.z=.62,f.position.set(0,.76,.12),f.rotation.x=-.32,n.add(f);for(const[_,w]of[[-1,1.5],[1,1.5],[-1,-1.5],[1,-1.5]]){const M=new Yt,T=w_();M.position.set(_,0,w),M.add(T),e.add(M),i.push(T),w>0&&r.push(M)}const d=new Ge({color:Ys("#4fd8ff",3),transparent:!0,opacity:.8,depthWrite:!1,blending:Ti}),p=[-.45,.45].map(_=>{const w=new te(new uo(.13,1.9,12).rotateX(-Math.PI/2).translate(0,0,-.95),d);return w.position.set(_,0,-2.6),w.visible=!1,n.add(w),w}),v=document.createElement("canvas");v.width=256,v.height=56;const m=v.getContext("2d");m.fillStyle="#f5f2ea",m.beginPath(),m.roundRect(0,0,256,56,8),m.fill(),m.fillStyle="#2f4fa0",m.fillRect(0,0,30,56),m.fillStyle="#f5f2ea",m.font="700 15px sans-serif",m.textAlign="center",m.fillText("TR",15,44),m.fillStyle="#15171c",m.font='800 36px "Unbounded Variable", sans-serif',m.fillText("58 EK 58",143,41);const g=new ti(v);g.colorSpace=ke;for(const[_,w]of[[-2.535,Math.PI],[2.515,0]]){const M=new te(new nn(.86,.19),new Gn({map:g,roughness:.6}));M.position.set(0,_<0?.12:.1,_),M.rotation.y=w,n.add(M)}return{root:e,body:n,wheels:i,fronts:r,flames:p}}let el;function Gf(){if(el)return el;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,6,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.45,"#666"),e.addColorStop(1,"#000"),t.fillStyle=e,t.fillRect(0,0,128,128),el=new ti(s)}function T_(s){Ks??=Bf();const t=new St().add(Ks.clone(),s,0,0,0).add(new Qt(1.62,.56,2,5,.24),"#141a30",0,.74,-.35).add(new Qt(1.4,.05,1.5,3,.02),s,0,1.02,-.35);for(const e of[-1,1])for(const n of[-1.5,1.5])t.cyl(.42,.42,.3,"#131019",e*.98,-.15,n,20,{rz:Math.PI/2});return t}const A_=()=>new St().box(1.78,.07,.05,"#ff1238",0,.33,-2.5).box(.46,.08,.06,"#fff2dc",-.6,.24,2.38).box(.46,.08,.06,"#fff2dc",.6,.24,2.38),Hf=[[58,122,3],[98,90,4],[122,38,5,"sivas"],[118,-20,6],[88,-78,7.5],[30,-108,8.5],[-35,-106,9.5],[-88,-70,10.5],[-112,-12,12,"piton"],[-104,38,13.5],[-72,76,15,"estu"],[-20,90,16.5],[25,76,18.5,"medyasoft"],[62,38,21],[66,-6,23.5,"gib"],[44,-44,26],[2,-56,28.5,"lead"],[-34,-34,31.5],[-36,2,35],[-14,20,39],[2,2,42,"summit"]],he=new Pc(Hf.map(([s,t,e])=>new C(s,e,t)),!1,"centripetal");he.arcLengthDivisions=1200;const Zn=he.getLength(),io=700,_i=Array.from({length:io+1},(s,t)=>he.getPointAt(t/io));function Mi(s,t){let e=0,n=1/0;for(let i=0;i<=io;i++){const r=_i[i],a=(r.x-s)**2+(r.z-t)**2;a<n&&(n=a,e=i)}return{u:e/io,d:Math.sqrt(n)}}function ye(s,t){const e=he.getPointAt(s),n=he.getTangentAt(s),i=Math.hypot(n.x,n.z),r=e.x-n.z/i*t,a=e.z+n.x/i*t;return{x:r,z:a,h:e.y,dir:Math.atan2(n.x,n.z),face:Math.atan2(e.x-r,e.z-a)}}const cs=s=>{const t=Hf.find(e=>e[3]===s);return s==="summit"?1:Mi(t[0],t[1]).u},Gi=hs.map(s=>{const t=cs(s.id),e=s.id==="summit"?{...ye(1,0),x:7,z:-7,face:Math.PI*.75}:ye(t,-14);return{id:s.id,type:"station",u:t,radius:s.id==="summit"?21:30,...e}}),R_={piton:[cs("piton")+.026,cs("estu")-.022],medyasoft:[cs("medyasoft")+.035,cs("gib")-.035],gib:[cs("gib")+.04,cs("lead")-.03]},so=pl.map(s=>{const t=pl.filter(a=>a.after===s.after),e=t.indexOf(s),[n,i]=R_[s.after],r=t.length===1?(n+i)/2:n+(i-n)*e/(t.length-1);return{id:s.id,type:"project",u:r,radius:13,...ye(r,e%2?-12.5:12.5)}}),Vf=[.043,.062],Bc=.255,ro=.315,xs=.633,Ie={football:{...ye(.165,27),r:18},basket:{...ye(.4,21),r:12},gym:{...ye(.125,20),r:10}},qe=(s,t,e)=>({x:s.x+Math.cos(s.dir)*t+Math.sin(s.dir)*e,z:s.z-Math.sin(s.dir)*t+Math.cos(s.dir)*e}),nl=(s,t,e)=>{const n=t-s.x,i=e-s.z;return{x:n*Math.cos(s.dir)-i*Math.sin(s.dir),z:n*Math.sin(s.dir)+i*Math.cos(s.dir)}},Wf=(()=>{const s=[];return th.forEach((t,e)=>{const n=.07+e/(th.length-1)*.87;for(let i=0;i<60;i++){const r=n+(i%2?1:-1)*Math.ceil(i/2)*.004,a=(e%2?-1:1)*(i%3===2?-1:1),o=ye(Math.min(.97,Math.max(.05,r)),a*2.4);if(!(Math.abs(r-xs)<.05||[ro,Bc,...Vf].some(c=>Math.abs(c-r)<.017)||[...Gi,...so,...s].some(c=>Math.hypot(c.x-o.x,c.z-o.z)<9.5)||Object.values(Ie).some(c=>Math.hypot(c.x-o.x,c.z-o.z)<c.r+2))||i===59){s.push({id:t,type:"pillar",u:r,radius:7,...o});break}}}),s})(),or=[...Gi,...so],mo=[...Vf.map(s=>({...ye(s,0),r:11.5})),{...ye(Bc,0),r:7},...Object.values(Ie)],bn=he.getPointAt(xs),xu=Math.hypot(bn.x,bn.z),qi={x:bn.x/xu,z:bn.z/xu},Yi={x:-qi.z,z:qi.x},ao={x:bn.x,y:bn.y,z:bn.z},Ki=12,kc=9,vu=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},fi=(s,t)=>{const e=s-bn.x,n=t-bn.z;return{a:e*qi.x+n*qi.z,l:e*Yi.x+n*Yi.z}},Ye=(s,t)=>({x:bn.x+qi.x*s+Yi.x*t,z:bn.z+qi.z*s+Yi.z*t});function C_(s,t){const{a:e,l:n}=fi(s,t);return(1-vu(Ki,Ki+kc,Math.abs(n)))*vu(-26,-14,e)}const Gc=(s,t,e=0)=>{const{a:n,l:i}=fi(s,t);return Math.abs(i)<Ki+kc+e&&n>-28-e},Xf=s=>{const t=he.getPointAt(s);return Math.abs(fi(t.x,t.z).l)<Ki+kc+4};let Ss=xs,Xr=xs;for(;Xf(Ss-.001);)Ss-=.001;for(;Xf(Xr+.001);)Xr+=.001;const An={ua:Ss,ub:Xr};function qr(s,t){if(Math.abs(s-bn.x)>50||Math.abs(t-bn.z)>50)return-1/0;const e=Mi(s,t);return e.u<Ss||e.u>Xr||e.d>7.5?-1/0:he.getPointAt(e.u).y}const _u=4.55;function P_(s,t){if(Math.abs(s-bn.x)>50||Math.abs(t-bn.z)>50)return null;const e=Mi(s,t);if(e.u<Ss||e.u>Xr)return null;const n=he.getPointAt(e.u),i=he.getTangentAt(e.u),r=Math.hypot(i.x,i.z),a=i.x/r,o=i.z/r,l=(s-n.x)*o-(t-n.z)*a,c=(s-n.x)*a+(t-n.z)*o;if(Math.abs(l)<=_u)return null;const h=Math.sign(l),u=h*_u;return{x:n.x+a*c+o*u,z:n.z+o*c-a*u,nx:o*h,nz:-a*h,deck:n.y}}const _e=55,xn=1.1,Rn=Ki+9,oi=3.4,qf=s=>{const t=Math.min(1,Math.max(0,(s-.1)/.84));return t*t*(3-2*t)},L_=s=>{let t=xs,e=1/0;for(let n=xs-.08;n<xs+.08;n+=5e-4){const i=he.getPointAt(n),r=fi(i.x,i.z),a=Math.abs(r.l-s);a<e&&(e=a,t=n)}return t},Yf=[-1,1].map(s=>{const t=L_(s*34),e=he.getPointAt(t),n=fi(e.x,e.z).a,r=[[n+3,s*34],[n+16,s*40],[n+32,s*38],[_e-10,s*(Rn+7)],[_e,s*(Rn+1)]].map(([c,h])=>Ye(c,h)),a=[0];for(let c=1;c<r.length;c++)a.push(a[c-1]+Math.hypot(r[c].x-r[c-1].x,r[c].z-r[c-1].z));const o=a[a.length-1],l=qf;return{side:s,u:t,top:e.y,total:o,points:r.map((c,h)=>({x:c.x,z:c.z,y:e.y+(xn-e.y)*l(a[h]/o),s:a[h]}))}});function I_(s,t){let e={d:1/0,h:0,s:0,lat:0};for(const n of Yf){const i=n.points;for(let r=1;r<i.length;r++){const a=i[r-1],o=i[r],l=o.x-a.x,c=o.z-a.z,h=l*l+c*c,u=Math.min(1,Math.max(0,((s-a.x)*l+(t-a.z)*c)/h)),f=Math.hypot(a.x+l*u-s,a.z+c*u-t);if(f<e.d){const d=a.s+(o.s-a.s)*u,p=d/n.total,v=n.top+(xn-n.top)*qf(p);e={d:f,h:v,s:d,lat:((s-a.x)*c-(t-a.z)*l)/Math.sqrt(h)}}}}return e}const Yr=Math.sign(fi(he.getPointAt(Ss-.01).x,he.getPointAt(Ss-.01).z).l)||1,D_=s=>s===Yr?{tr:"Eskişehir",en:"Eskişehir"}:{tr:"Ankara",en:"Ankara"},Ci=400,zn=320,Mn=zn+1,fs=new Float32Array(Mn*Mn),Pa=(s,t)=>{const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function qa(s,t){const e=Math.floor(s),n=Math.floor(t);let i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);const a=Pa(e,n),o=Pa(e+1,n),l=Pa(e,n+1),c=Pa(e+1,n+1);return a+(o-a)*i+(l-a)*r+(a-o-l+c)*i*r}const N_=(s,t)=>qa(s,t)*.55+qa(s*2.1+9,t*2.1)*.3+qa(s*4.3,t*4.3+5)*.15,Dn=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},Bi=new Float32Array(Mn*Mn*3);function U_(){const s=[...or.map(n=>({...n,r:n.type==="station"?8:5.5})),...Wf.map(n=>({...n,r:1.5})),...mo],t=_i.filter((n,i)=>i%4===0),e=_i[1].distanceTo(_i[0]);for(let n=0;n<Mn;n++)for(let i=0;i<Mn;i++){const r=(i/zn-.5)*Ci,a=(n/zn-.5)*Ci;let o=0,l=0;for(const A of t){const D=(A.x-r)**2+(A.z-a)**2+.5,N=1/(D*D);o+=N,l+=N*A.y}let c=l/o,h=0,u=1/0;for(let A=0;A<_i.length;A++){const D=_i[A],N=(D.x-r)**2+(D.z-a)**2;N<u&&(u=N,h=A)}const f=_i[Math.max(0,h-1)],d=_i[Math.min(_i.length-1,h+1)],p=d.x-f.x,v=d.z-f.z,m=Math.min(1,Math.max(0,((r-f.x)*p+(a-f.z)*v)/(p*p+v*v))),g=Math.hypot(f.x+p*m-r,f.z+v*m-a),_=f.y+(d.y-f.y)*m;let w=Dn(6,24,g);c+=(N_(r*.045+40,a*.045+40)-.42)*15*w;const M=Math.atan2(a,r),T=150+(qa(Math.cos(M)*2.2+7,Math.sin(M)*2.2+7)-.5)*34,E=Math.hypot(r,a);c=c+(-9-c)*Dn(T-16,T+20,E)*Dn(5,20,g),c=_+(c-_)*Dn(4.8,11,g);for(const A of s){const D=Math.hypot(A.x-r,A.z-a);D<A.r+7&&(c=A.h+(c-A.h)*Dn(A.r,A.r+7,D))}const x=C_(r,a);x>0&&(c=c+(-7-c)*x);const S=n*Mn+i,P=g>3&&Math.abs(r-ao.x)<110&&Math.abs(a-ao.z)<110?I_(r,a):null;if(P&&P.d<oi+9&&(c=P.h+(c-P.h)*Dn(oi+.6,oi+9,P.d)),fs[S]=c,P&&P.d<g&&P.d<oi+1){Bi[S*3]=P.d*(4.6/oi),Bi[S*3+1]=5e3+P.s,Bi[S*3+2]=P.lat*(4.6/oi);continue}Bi[S*3]=g,Bi[S*3+1]=(Math.max(0,h-1)+m*2)*e,Bi[S*3+2]=((r-f.x)*v-(a-f.z)*p)/Math.hypot(p,v)}}U_();function de(s,t){const e=Math.min(zn-.001,Math.max(0,(s/Ci+.5)*zn)),n=Math.min(zn-.001,Math.max(0,(t/Ci+.5)*zn)),i=Math.floor(e),r=Math.floor(n),a=e-i,o=n-r,l=r*Mn+i;return(fs[l]*(1-a)+fs[l+1]*a)*(1-o)+(fs[l+Mn]*(1-a)+fs[l+Mn+1]*a)*o}function Kf(s,t){const e=Math.round((s/Ci+.5)*zn),n=Math.round((t/Ci+.5)*zn);return e<0||n<0||e>zn||n>zn?999:Bi[(n*Mn+e)*3]}function z_(){const s=new Uint16Array(Mn*Mn);for(let r=0;r<s.length;r++)s[r]=a0.toHalfFloat(fs[r]);const t=new wc(s,Mn,Mn,co,hn);t.minFilter=t.magFilter=vn,t.needsUpdate=!0,cn.uHeight.value=t,cn.uSize.value=Ci;const e=new nn(Ci,Ci,zn,zn).rotateX(-Math.PI/2),n=e.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,fs[r]);e.setAttribute("aRoad",new Cn(Bi,3)),e.computeVertexNormals();const i=new te(e,Oc(new Gn({roughness:.92,envMapIntensity:.9}),"terrain"));return i.receiveShadow=!0,i}let Mu=11;const Ce=()=>((Mu=Mu*16807%2147483647)-1)/2147483646,yu=s=>s[Math.floor(Ce()*s.length)],Hc=new C(0,1,0);function F_(){const s=new Gn({roughness:.42,metalness:.15});return s.onBeforeCompile=t=>{t.uniforms.uNight=cn.uNight,t.uniforms.uTime=cn.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aInfo; attribute vec3 aNeon; varying vec3 vP; varying vec3 vN2; varying vec3 vS; varying vec4 vInfo; varying vec3 vNeon;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vP=position*vS; vN2=normal; vInfo=aInfo; vNeon=aNeon;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN2; varying vec3 vS; varying vec4 vInfo; varying vec3 vNeon; uniform float uNight,uTime; vec3 glow=vec3(0.); float glass=0.;`+Fc).replace("#include <color_fragment>",`#include <color_fragment>
        float side=1.-step(.5,abs(vN2.y)); float top=vS.y-vP.y;
        float ang=vInfo.y>.5?atan(vP.x,vP.z)*vS.x*.5:(abs(vN2.x)>.5?vP.z:vP.x);
        vec2 cs=vec2(1.+vInfo.z*.8,1.25); vec2 q=vec2(ang,vP.y)/cs; vec2 id=floor(q),f=fract(q);
        float r=h21(id+vInfo.x*91.); float far=smoothstep(.9,.35,fwidth(q.x)+fwidth(q.y));
        float bx=smoothstep(.12,.18,f.x)*smoothstep(.88,.82,f.x), by=vInfo.z>.55?smoothstep(.08,.14,f.y)*smoothstep(.94,.88,f.y):smoothstep(.24,.3,f.y)*smoothstep(.86,.8,f.y);
        float win=mix(.42,bx*by,far)*side*step(.5,top);
        float on=step(.60-uNight*.22,r); vec3 wc=r>.93?vec3(.3,.95,1.):r>.87?vec3(1.,.3,.65):vec3(1.,.62,.28);
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.12*side*step(.93,f.y)),vec3(.05,.045,.11),win*.92); glass=win;
        glow+=wc*win*on*mix(.45,1.,far)*(.55+.9*fract(r*17.))*(.85+uNight*.75);
        float trim=side*smoothstep(.34,.26,abs(top-.35))*vInfo.w; glow+=vNeon*trim*2.2;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.07,.15),step(.5,vN2.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.08,glass);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(metalnessFactor,.75,glass);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=glow;`)},s}const O_=["#e9b8a4","#f0d6b8","#b9d4cc","#f2e8dc","#c9c0d8","#e8c08e","#a9c4d6"],B_=["#3a4056","#2f3a52","#4a3f4c","#2c3142","#56484a"],k_=["#e07a5f","#7fc4c8","#f2cc8f","#9a8fc4","#e07a5f"];function G_(s){const t=[],e=new Yt,n=[],i=[],r=s?12.5:10.6;for(let u=-150;u<=150;u+=r)for(let f=-150;f<=150;f+=r){const d=u+(Ce()-.5)*3,p=f+(Ce()-.5)*3,v=de(d,p),m=Kf(d,p);if(v<2.4||m<12.6||Ce()<.1||Gc(d,p,9)||or.some(W=>Math.hypot(W.x-d,W.z-p)<(W.type==="station"?17:11.5))||Object.values(Ie).some(W=>Math.hypot(W.x-d,W.z-p)<W.r+8)||mo.some(W=>Math.hypot(W.x-d,W.z-p)<W.r+5)||Math.hypot(d-58,p-122)<34)continue;const g=Dn(112,34,Math.hypot(d,p)),_=g<.3||Ce()>.72,w=5+Ce()*2.6,M=5+Ce()*2.6;let T=5+Ce()*7+g*(6+Ce()**2*26);T=Math.min(T,66-v,7+(m-12)*2.4);const E=Math.max(0,v-Math.min(de(d-w/2,p-M/2),de(d+w/2,p-M/2),de(d-w/2,p+M/2),de(d+w/2,p+M/2))),x=Math.round(Ce()*3)*.12,S=yu(_?O_:B_),P=yu(k_),A=Ce(),D=Ce(),N={x:d,z:p,r:x,color:S,neon:P,style:A,s:D},I=v-E-.6,F=T+E+.6,G=Ce()<.16;t.push({x:d,z:p,r:Math.max(w,M)*.58,top:v+T}),T>14&&!G?(n.push({...N,y:I,w,h:F*.6,d:M,trim:1,kind:0},{...N,y:I+F*.6,w:w*.76,h:F*.27,d:M*.76,trim:0,kind:0},{...N,y:I+F*.87,w:w*.5,h:F*.13,d:M*.5,trim:1,kind:0}),i.push(new C(d,I+F,p))):(n.push({...N,y:I,w,h:F,d:G?w:M,trim:Ce()<.62?1:0,kind:G?1:0}),_&&Ce()<.5&&n.push({...N,y:I+F,w:w*.45,h:1.5,d:M*.4,trim:0,kind:0}))}const a=F_(),o=new ae,l=new Hn;[new Ke(1,1,1).translate(0,.5,0),new jn(.5,.5,1,28).translate(0,.5,0)].forEach((u,f)=>{const d=n.filter(_=>_.kind===f),p=new ci(u,a,d.length),v=new Lt,m=new Float32Array(d.length*4),g=new Float32Array(d.length*3);d.forEach((_,w)=>{p.setMatrixAt(w,o.compose(new C(_.x,_.y,_.z),l.setFromAxisAngle(Hc,_.r),new C(_.w,_.h,_.d))),p.setColorAt(w,v.set(_.color)),m.set([_.s,f,_.style,_.trim],w*4),v.set(_.neon).toArray(g,w*3)}),u.setAttribute("aInfo",new Or(m,4)),u.setAttribute("aNeon",new Or(g,3)),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,e.add(p)});const c=new ci(new St().cyl(.05,.12,4.5,"#161a24",0,0,0,6).geometry(),gs,i.length),h=new ci(new St().ball(.22,"#ff2020",0,4.6,0).geometry(),zc,i.length);return i.forEach((u,f)=>{o.makeTranslation(u.x,u.y,u.z),c.setMatrixAt(f,o),h.setMatrixAt(f,o),h.setColorAt(f,new Lt(4,4,4))}),c.frustumCulled=h.frustumCulled=!1,e.add(c,h),{group:e,solids:t}}const H_=s=>{const t=s.index?s.toNonIndexed():s;return t.deleteAttribute("uv"),t},il=(s,t)=>new St().add(H_(s),t,0,0,0).geometry();function V_(){const s=[];for(let t=0;t<7;t++)s.push(il(new jn(.15-t*.009,.2-t*.009,1.02,7).translate(t*t*.028,.5+t*.98,0),t%2?"#7a5a52":"#8e6a5c"));for(let t=0;t<11;t++){const e=new nn(.95,3.3,2,7).rotateX(-Math.PI/2).translate(0,0,-1.65),n=e.attributes.position,i=t%2?.75:.28;for(let r=0;r<n.count;r++){const a=-n.getZ(r)/3.3,o=n.getX(r);n.setXYZ(r,o*Math.sin(Math.min(1,a*1.25+.12)*Math.PI)**.7,i*a*2-a*a*(2.6+i)-Math.abs(o)*.55,n.getZ(r)*(1-a*.12))}e.computeVertexNormals(),s.push(il(e.rotateY(t/11*Math.PI*2).translate(1.05,6.75,0),t%3?"#1f8a6e":"#2fae7c"))}return s.push(il(new In(.34,1).translate(1.02,6.6,0),"#5d4638")),Ff(s)}function W_(){const s=new St().cyl(.13,.2,1.5,"#5d4050",0,0,0,6);for(const[t,e,n,i]of[[1.05,0,2.3,0],[.75,.8,1.9,.2],[.7,-.65,2,-.3],[.62,.1,3,.2]])s.add(new In(t,1),"#1d6f63",e,n,i);return s.geometry()}const X_=()=>new St().add(new In(.7,1),"#23806b",0,.35,0).add(new In(.45,1),"#d98a6a",.6,.3,.2).geometry();function q_(s){const t=[[],[],[]],e=(o,l,c)=>!(Math.hypot(o-6,l+2)<9)&&!Gc(o,l,3+c)&&!(Math.abs(l-121)<13&&o>28&&o<74)&&!(Math.abs(l-121)<6&&o>70)&&!or.some(h=>Math.hypot(h.x-o,h.z-l)<(h.type==="station"?9.4:6)+c)&&!Wf.some(h=>Math.hypot(h.x-o,h.z-l)<3.4)&&!mo.some(h=>Math.hypot(h.x-o,h.z-l)<h.r+c),n=Math.floor(Zn/17);for(let o=0;o<n;o++)for(const l of[-1,1]){const c=ye(Math.min(.985,(o+1)*17/Zn),l*8.1);e(c.x,c.z,0)&&t[0].push({x:c.x,z:c.z,s:.95+Ce()*.3,r:Ce()*6.3})}for(let o=0;o<(s?1500:3600);o++){const l=(Ce()-.5)*320,c=(Ce()-.5)*320,h=de(l,c),u=Kf(l,c);h<.9||u<8.5||!e(l,c,1.5)||(h<3.6?Ce()<.42&&t[0].push({x:l,z:c,s:.75+Ce()*.5,r:Ce()*6.3}):(u<12||Ce()<.25)&&t[Ce()<.45?1:2].push({x:l,z:c,s:.8+Ce()*.6,r:0}))}const i=Oc(new Gn({vertexColors:!0,roughness:.6,side:en}),"tree"),r=new ae,a=new Hn;return[V_(),W_(),X_()].map((o,l)=>{const c=t[l],h=new ci(o,i,c.length);return o.setAttribute("aMix",new Or(new Float32Array(c.length),1)),c.forEach((u,f)=>h.setMatrixAt(f,r.compose(new C(u.x,de(u.x,u.z)-.1,u.z),a.setFromAxisAngle(Hc,u.r),new C(u.s,u.s,u.s)))),h.frustumCulled=!1,h.castShadow=l<2,h.receiveShadow=!0,h})}function Y_(){const s=new St().cyl(.09,.15,6.4,"#1f2330",0,0,0,8).box(.12,.12,2.1,"#1f2330",0,6.3,.95).box(.4,.12,.9,"#1f2330",0,6.28,1.8).geometry(),t=new St().box(.3,.06,.75,"#ffd08a",0,6.2,1.8).geometry(),e=Math.floor(Zn/17),n=[];for(let a=0;a<e;a++){const o=(a+.5)*17/Zn,l=a%2?1:-1,c=ye(o,l*6.9);or.some(h=>Math.hypot(h.x-c.x,h.z-c.z)<(h.type==="station"?15:7))||Math.hypot(50-c.x,121-c.z)<17||mo.some(h=>h.r<12&&Math.hypot(h.x-c.x,h.z-c.z)<9)||n.push(new ae().compose(new C(c.x,Math.max(de(c.x,c.z),qr(ye(o,0).x,ye(o,0).z)),c.z),new Hn().setFromAxisAngle(Hc,c.face),new C(1,1,1)))}const i=(a,o,l=!1)=>{const c=new ci(a,o,n.length);return n.forEach((h,u)=>c.setMatrixAt(u,h)),c.frustumCulled=!1,c.castShadow=l,c},r=i(t,zc);return n.forEach((a,o)=>r.setColorAt(o,new Lt(3.4,3.1,2.6))),[i(s,gs,!0),r]}const Mr=420,Su=new ae().makeScale(0,0,0);class K_{mesh=new ci(new Ke(.26,.26,.05),new Ge,Mr);p=Array.from({length:Mr},()=>({pos:new C,vel:new C,life:0,spin:0}));next=0;busy=!1;constructor(t){this.mesh.instanceMatrix.setUsage($u),this.mesh.frustumCulled=!1;for(let e=0;e<Mr;e++)this.mesh.setMatrixAt(e,Su),this.mesh.setColorAt(e,new Lt("#fff"));t.add(this.mesh)}burst(t,e,n,i,r,a=12){const o=new Lt;for(let l=0;l<i;l++){const c=this.next++%Mr,h=this.p[c],u=Math.random()*6.283,f=Math.random()*a*.6;h.pos.set(t,e,n),h.vel.set(Math.cos(u)*f,a*(.5+Math.random()*.8),Math.sin(u)*f),h.life=1.4+Math.random()*1.2,h.spin=Math.random()*12-6,this.mesh.setColorAt(c,o.set(r[l%r.length]))}this.mesh.instanceColor.needsUpdate=!0,this.busy=!0}update(t){if(!this.busy)return;this.busy=!1;const e=new ae,n=new Hn,i=new C,r=new C(.6,.5,.62);for(let a=0;a<Mr;a++){const o=this.p[a];o.life<=0||(this.busy=!0,o.life-=t,o.vel.y-=15*t,o.vel.multiplyScalar(Math.exp(-.9*t)),o.pos.addScaledVector(o.vel,t),this.mesh.setMatrixAt(a,o.life<=0?Su:e.compose(o.pos,n.setFromAxisAngle(r,o.life*o.spin),i.setScalar(Math.min(1,o.life*2)))))}this.mesh.instanceMatrix.needsUpdate=!0}}const oc='"Unbounded Variable", sans-serif';function $_(s,t,e,n=10){const i=document.createElement("canvas"),r=i.getContext("2d");let a=0,o=0;for(const c of s)r.font=`${c.weight} ${c.size}px ${oc}`,a=Math.max(a,r.measureText(c.text).width),o+=c.size*1.2;i.width=Math.ceil(a+n*2),i.height=Math.ceil(o+n*2),r.fillStyle=e,r.beginPath(),r.roundRect(0,0,i.width,i.height,14),r.fill(),r.fillStyle=t,r.textAlign="center",r.textBaseline="middle";let l=n;for(const c of s)r.font=`${c.weight} ${c.size}px ${oc}`,r.fillText(c.text,i.width/2,l+c.size*.62),l+=c.size*1.2;return i}function $f(s){const t=new ti(s);return t.colorSpace=ke,t.anisotropy=8,t}function ds(s){const t=$_([{text:s,size:44,weight:700}],"#2a1220","#f5b83d",22),e=new lp(new rf({map:$f(t),transparent:!0,fog:!1}));return e.scale.set(t.width/t.height*1.5,1.5,1),e}function C1(s,t,e,n){const i=document.createElement("canvas");i.height=128,i.width=Math.round(128*n);const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,i.width,i.height);let a=50;do r.font=`700 ${a--}px ${oc}`;while(r.measureText(s).width>i.width-28);return r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(s,i.width/2,68),$f(i)}const Hi=1.12,La=.99,Z_=(s,t=20,e=14)=>new Te(s,t,e);class Vi{root=new Yt;pose="idle";hips=new Yt;torso=new Yt;head=new Yt;j={};phase=Math.random()*10;lean=0;press=0;constructor(t){const e=t.skin??"#eab48e",n=t.hair??"#2a1c14",i=t.pants??"#2b3242",r=t.shoes??"#f5efe7",a=new Set(t.gear),o=!!t.fit,l=o?1.18:1,c=t.sleeve==="none",h=!t.sleeve||t.sleeve==="long";this.root.add(this.hips),this.hips.position.y=La,this.hips.add(this.torso);const u=new St;if(u.add(new Bn(.255,.4,8,20).scale(o?1.34:1.2,1,.82),t.top,0,.4,0).add(new Bn(.2,.1,6,16).scale(1.24,1,.92),i,0,.03,0),o&&u.add(Z_(.2).scale(1.75,.8,.95),t.top,0,.6,0),u.cyl(.095,.11,.2,e,0,.79,0,14),c||u.torus(.125,.035,t.top,0,.81,0,{rx:Math.PI/2}),a.has("logo")&&u.add(new Qt(.08,.05,.02,2,.008),"#f3e7dc",-.13,.62,.2),a.has("hood")&&u.torus(.17,.065,t.top,0,.8,-.05,{rx:Math.PI/2-.35}).box(.018,.22,.018,"#f3e7dc",-.06,.5,.21).box(.018,.22,.018,"#f3e7dc",.06,.5,.21),a.has("collar"))for(const v of[-1,1])u.add(new Qt(.12,.05,.07,2,.015),t.top,v*.065,.8,.09,{rz:v*.5,rx:-.3});a.has("blazer")&&u.add(new Qt(.17,.5,.06,3,.03),"#f5f1ea",0,.52,.205).box(.07,.4,.03,"#b0505a",0,.38,.235),a.has("backpack")&&u.add(new Qt(.46,.6,.26,4,.1),"#d7703f",0,.42,-.32).add(new Qt(.34,.24,.1,3,.05),"#b95a30",0,.3,-.47).box(.07,.5,.03,"#b95a30",-.17,.35,.215).box(.07,.5,.03,"#b95a30",.17,.35,.215),a.has("lanyard")&&u.box(.025,.42,.02,"#3d7fa6",-.06,.36,.22,{rz:.16}).box(.025,.42,.02,"#3d7fa6",.06,.36,.22,{rz:-.16}).add(new Qt(.15,.2,.02,2,.01),"#ffffff",0,.28,.235),this.torso.add(u.mesh());const f=new St;if((t.head??"box")!=="round")J_(f,{...t,head:t.head??"box"},e,n);else{f.add(new Te(.3,28,20).scale(.94,1.06,.97),e,0,.28,0).ball(.065,e,-.285,.26,0).ball(.065,e,.285,.26,0).ball(.042,e,0,.24,.3);for(const v of[-1,1])f.add(new Te(.064,14,10).scale(.9,1.12,.5),"#ffffff",v*.11,.32,.258).add(new Te(.042,12,8).scale(1,1.15,.6),"#2a1a14",v*.106,.316,.284).ball(.013,"#ffffff",v*.106+.015,.336,.308),f.add(new Qt(.1,.026,.03,2,.011),n,v*.112,.42,.262,{rz:-v*.12}),f.add(new Te(.05,12,8).scale(1.2,.7,.35),"#f08f86",v*.19,.22,.235);if(t.beard){const v="#7b5a48";f.add(new Te(.31,28,10,Math.PI/2-1.55,3.1,Math.PI*.7,Math.PI*.27).scale(.95,1.06,1),v,0,.28,.004),f.add(new Bn(.016,.1,4,8),v,0,.2,.282,{rz:Math.PI/2})}f.torus(.06,.013,"#9c4a40",0,.175,.275,{rx:.25,rz:Math.PI},Math.PI),t.crop?f.add(new Te(.312,28,14,0,Math.PI*2,0,Math.PI*.43).scale(.96,1.07,1.01),n,0,.3,-.02,{rx:-.24}):t.bald||(f.add(new Te(.325,28,14,0,Math.PI*2,0,Math.PI*.47).scale(.97,1.06,1.02),n,0,.31,-.035,{rx:-.26}),f.add(new Bn(.075,.24,6,12),n,.03,.555,.17,{rz:Math.PI/2-.12}).add(new Bn(.07,.2,6,12),n,-.03,.6,.06,{rz:Math.PI/2+.1}))}t.long&&f.add(new Bn(.24,.32,8,16).scale(1.15,1,.55),n,0,.12,(t.head??"box")==="box"?-.24:-.17);const d=(t.head??"box")==="box",p=d?.265:.292;if(a.has("glasses"))for(const v of[-1,1])f.torus(.085,.013,"#20232b",v*.11,.316,p).box(d?.03:.02,.02,.26,"#20232b",v*(d?.275:.21),.31,p-.12);(a.has("headphones")||a.has("headset"))&&(f.torus(.345,.028,"#20232b",0,.3,0,{},Math.PI).cyl(.1,.1,.09,"#c8643f",-.31,.215,0,16,{rz:Math.PI/2}).cyl(.1,.1,.09,"#c8643f",.31,.215,0,16,{rz:Math.PI/2}),a.has("headset")&&f.box(.02,.02,.26,"#20232b",.29,.13,.15,{rx:.35}).ball(.032,"#20232b",.26,.1,.28)),a.has("cap")&&d?f.add(new Qt(.6,.16,.56,3,.06),t.top,0,.53,-.01).add(new Qt(.4,.035,.22,3,.015),t.top,0,.47,.34):a.has("cap")&&f.dome(.335,t.top,0,.36,-.01).add(new Qt(.36,.035,.26,3,.015),t.top,0,.39,.36),this.head.add(f.mesh()),this.head.position.y=.88,this.torso.add(this.head);for(const v of[-1,1]){const m=v<0?"L":"R",g=new Yt,_=new Yt,w=new Yt,M=new Yt,T=c?e:t.top;g.position.set(v*(o?.4:.345),.66,0),g.add(new St().ball(.125*l,T,0,0,0).caps(.098*l,.24,T,0,-.17,0).mesh()),_.position.y=-.36;const E=a.has("gloves")?"#ffffff":e,x=new St().caps(.08*l,.22,h?t.top:e,0,-.14,0).ball(.092,E,0,-.35,0).add(new Bn(.028,.06,4,8),E,-v*.07,-.34,.05,{rz:v*.6});v<0&&a.has("watch")&&x.cyl(.09,.09,.06,"#2f6fd6",0,-.28,0,18).add(new Qt(.04,.08,.09,2,.015),"#15171c",-.085,-.25,0),v<0&&(a.has("laptop")||a.has("tablet"))&&(a.has("laptop")?x.box(.62,.03,.42,"#cfd2d8",.24,-.42,.12,{rx:Math.PI/2}).add(new Qt(.62,.42,.03,2,.01),"#cfd2d8",.24,-.63,.34).box(.56,.36,.02,"#4b7f96",.24,-.81,.32):x.add(new Qt(.34,.03,.46,2,.014),"#20232b",.1,-.42,.06).box(.29,.01,.4,"#4b7f96",.1,-.405,.06)),_.add(x.mesh()),g.add(_),this.torso.add(g),w.position.set(v*.13,0,0);const S=new St().caps(.128,.26,t.shorts?e:i,0,-.2,0);t.shorts&&S.cyl(.15,.14,.36,i,0,-.34,0,16).ball(.15,i,0,.02,0),w.add(S.mesh()),M.position.y=-.44,M.add(new St().caps(.103,.28,t.shorts?e:i,0,-.19,0).add(new Qt(.2,.15,.38,4,.07),r,0,-.475,.07).box(.2,.04,.38,"#ffffff",0,-.55,.07).mesh()),w.add(M),this.hips.add(w),Object.assign(this.j,{["arm"+m]:g,["fore"+m]:_,["leg"+m]:w,["shin"+m]:M})}this.root.scale.setScalar(Hi)}update(t,e){const n=e+this.phase,i={armL:[.05,0,-.14],armR:[.05,0,.14],foreL:[-.25,0,0],foreR:[-.25,0,0],legL:[0,0,-.05],legR:[0,0,.05],shinL:[.04,0,0],shinR:[.04,0,0]};let r=La+Math.sin(n*2)*.008,a=0,o=Math.sin(n*.9)*.025,l=Math.sin(n*.7)*.04,c=Math.sin(n*.5)*.12,h=0;const u=Math.sin(n*7);switch(this.pose){case"wave":i.armR=[0,0,2.65+Math.sin(n*7)*.12],i.foreR=[0,0,.15+Math.sin(n*7)*.5],i.armL=[-.15,0,-.35],i.foreL=[-1.15,0,.7],c=0,l=-.04;break;case"drive":r=.42,a=-.16,i.legL=i.legR=[-1.42,0,0],i.shinL=i.shinR=[.75,0,0],i.armL=[-1.12,0,.12],i.armR=[-1.12,0,-.12],i.foreL=i.foreR=[-.3,0,0],c=this.lean*.4,o=-this.lean*.08;break;case"cheer":{const d=Math.abs(Math.sin(n*6));r=La+d*.28,i.armL=[0,0,-2.7+d*.3],i.armR=[0,0,2.7-d*.3],i.foreL=[0,0,-.2],i.foreR=[0,0,.2],i.shinL=i.shinR=[.5*(1-d),0,0],i.legL=i.legR=[-.3*(1-d),0,0];break}case"walk":i.legL=[u*.55,0,0],i.legR=[-u*.55,0,0],i.shinL=[Math.max(0,-Math.cos(n*7))*.75,0,0],i.shinR=[Math.max(0,Math.cos(n*7))*.75,0,0],i.armL=[-u*.5,0,-.1],i.armR=[u*.5,0,.1],i.foreL=i.foreR=[-.45,0,0],r=La-.02+Math.abs(u)*.03;break;case"ride":r=.87+Math.sin(n*5)*.02,a=.16,i.legL=[-.55,0,-.22],i.legR=[-.2,0,.22],i.shinL=[.85,0,0],i.shinR=[.6,0,0],i.armL=[.1,0,-.8],i.armR=[-.3,0,.8],o=Math.sin(n*1.6)*.08;break;case"type":i.armL=[-.5,0,-.1],i.foreL=[-1.05,0,.2],i.armR=[-.62,0,-.15],i.foreR=[-.95+Math.sin(n*17)*.05,0,-.35],l=.22+Math.sin(n*.8)*.12;break;case"lean":i.armL=[-.6,0,.3],i.foreL=[-1.75,0,.7],i.armR=[-.6,0,-.3],i.foreR=[-1.75,0,-.7],i.legR=[-.25,0,.05],i.shinR=[.3,0,0],l=-.05;break;case"pocket":i.armL=[.1,0,-.22],i.armR=[.1,0,.22],i.foreL=[-.3,0,.45],i.foreR=[-.3,0,-.45],l=-.04,c*=.5;break;case"row":r=.42,a=-.1,i.legL=i.legR=[-1.42,0,0],i.shinL=i.shinR=[1,0,0],i.armL=[-1.1,0,.18],i.armR=[-1.1,0,-.18],i.foreL=i.foreR=[-.4,0,0],c=this.lean*.4;break;case"bench":{const d=this.press;r=.5,a=-Math.PI/2,i.legL=[-1.5,0,-.3],i.legR=[-1.5,0,.3],i.shinL=i.shinR=[1.5,0,0],i.armL=[-1.25-d*.3,0,-.6+d*.45],i.armR=[-1.25-d*.3,0,.6-d*.45],i.foreL=[-1.4+d*1.3,0,.6-d*.5],i.foreR=[-1.4+d*1.3,0,-.6+d*.5],l=.1,c=0,o=0;break}case"dive":h=this.lean,i.armL=[0,0,-1.5-Math.abs(this.lean)],i.armR=[0,0,1.5+Math.abs(this.lean)],i.legL=[0,0,-.35],i.legR=[0,0,.35],i.shinL=i.shinR=[.35,0,0],i.foreL=i.foreR=[-.2,0,0],r=.92+Math.abs(Math.sin(n*5))*.05}const f=1-Math.exp(-(this.pose==="walk"||this.pose==="bench"?30:12)*t);for(const d in i){const p=this.j[d].rotation;p.x+=(i[d][0]-p.x)*f,p.y+=(i[d][1]-p.y)*f,p.z+=(i[d][2]-p.z)*f}this.hips.position.y+=(r-this.hips.position.y)*f,this.torso.rotation.x+=(a-this.torso.rotation.x)*f,this.torso.rotation.z+=(o-this.torso.rotation.z)*f,this.torso.scale.y=1+Math.sin(n*2)*.007,this.head.rotation.set(l-(this.pose==="bench"?0:a*.6),c,0),this.hips.rotation.z+=(h-this.hips.rotation.z)*f}}const Kr={sivas:{top:"#3f7d6a",pants:"#3b4a68",gear:["backpack","hood"]},piton:{top:"#e0a040",pants:"#34405e",sleeve:"short",gear:["laptop"]},estu:{top:"#4f7fb0",pants:"#4a4152",gear:["glasses","tablet"],beard:!0},medyasoft:{top:"#c8643f",pants:"#262b3a",gear:["headphones","hood"],beard:!0,crop:!0},gib:{top:"#ece6dc",pants:"#2b3242",shoes:"#3a2a26",gear:["lanyard","collar"],beard:!0,crop:!0},lead:{top:"#2f6f73",pants:"#262b3a",gear:["headset","tablet"],beard:!0,crop:!0},summit:{top:"#7a2436",pants:"#1c1d22",shoes:"#f5efe7",sleeve:"none",gear:["watch","logo"],beard:!0,crop:!0,shorts:!0,fit:!0}},Ia=(s,t)=>s[t%s.length],bu=s=>({skin:Ia(["#eab48e","#c48a62","#f2c9a6","#946446","#dca47c"],s*3+1),hair:Ia(["#2a1c14","#5a3624","#a9743c","#16141a","#6e3a2c"],s*2),top:Ia(["#c8643f","#3d7fa6","#e0a040","#6d5f8f","#5f8a6b","#ece6dc","#8a3a46"],s),pants:Ia(["#262b3a","#4a4152","#d9cdbd","#34405e"],s),sleeve:s%2?"short":"long",long:s%3===1,beard:s%4===2,gear:s%5===0?["glasses"]:s%5===3?["cap"]:s%7===4?["headphones"]:[]});function J_(s,t,e,n){const i="#a07862",r="#241712",a=t.head;if(a==="box"){s.add(new Qt(.54,.58,.5,4,.11),e,0,.28,0);for(const o of[-1,1])s.add(new Qt(.06,.1,.03,2,.02),r,o*.11,.31,.25).box(.012,.025,.01,"#ffffff",o*.11+.012,.335,.265),s.add(new Qt(.11,.028,.03,2,.01),n,o*.11,.41,.25,{rz:-o*.08}),s.add(new Qt(.06,.12,.08,2,.02),e,o*.285,.27,0);s.add(new Qt(.07,.08,.06,2,.02),e,0,.24,.27).box(.1,.02,.02,"#9c4a40",0,.15,.25),t.beard&&s.add(new Qt(.55,.07,.5,3,.03),i,0,.03,.005).box(.12,.018,.02,i,0,.185,.255),t.bald||s.add(new Qt(.57,t.crop?.12:.2,.53,3,.05),n,0,t.crop?.53:.5,-.01)}else if(a==="oval"){s.add(new Te(.27,28,20).scale(.86,1.22,.96),e,0,.3,0).add(new Te(.2,20,14).scale(1.05,.7,1),e,0,.12,.03);for(const o of[-1,1])s.add(new Te(.045,14,10).scale(1,.85,.5),"#ffffff",o*.09,.34,.215).add(new Te(.028,12,8),r,o*.088,.338,.235),s.add(new Bn(.018,.08,4,8),n,o*.095,.415,.22,{rz:Math.PI/2-o*.25}),s.add(new Te(.05,12,8).scale(.5,1,.7),e,o*.235,.3,0);s.add(new Te(.05,14,10).scale(.8,1,1.2),e,0,.26,.255).torus(.05,.011,"#9c4a40",0,.16,.235,{rx:.3,rz:Math.PI},Math.PI),t.beard&&s.add(new Te(.205,26,10,Math.PI/2-1.4,2.8,Math.PI*.62,Math.PI*.3).scale(1.06,.72,1.02),i,0,.12,.032),t.bald||s.add(new Te(.285,26,12,0,Math.PI*2,0,Math.PI*(t.crop?.38:.42)).scale(.86,1.2,1),n,0,.31,-.015,{rx:-.1}),!t.bald&&!t.crop&&s.add(new Bn(.07,.18,6,10),n,.02,.6,.12,{rz:Math.PI/2-.2})}else if(a==="poly"){s.add(new In(.3,1).scale(.92,1.08,.95),e,0,.29,0).add(new In(.17,0).scale(1.3,.8,1),e,0,.13,.08);for(const o of[-1,1])s.add(new In(.045,0).scale(1.1,.8,.5),r,o*.1,.31,.265),s.box(.11,.03,.03,n,o*.105,.39,.255,{rz:-o*.15});s.add(new In(.045,0).scale(.8,1.1,1.2),e,0,.24,.29).box(.09,.018,.02,"#9c4a40",0,.16,.26),t.beard&&s.add(new In(.17,0).scale(1.33,.5,1.03),i,0,.08,.085),t.bald||s.add(new In(.31,1).scale(.95,t.crop?.55:.7,.98),n,0,t.crop?.43:.45,-.03)}else{s.add(new jn(.24,.27,.42,8).scale(1,1,.85),e,0,.25,0).add(new Te(.245,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.7,.85),e,0,.45,0);for(const o of[-1,1])s.add(new Te(.035,12,8).scale(1.2,.8,.5),r,o*.1,.32,.225).box(.13,.04,.04,n,o*.1,.37,.22,{rz:-o*.18}),s.add(new Qt(.05,.12,.07,2,.02),e,o*.265,.3,0);s.box(.06,.1,.06,e,0,.21,.235).box(.12,.018,.02,"#9c4a40",0,.12,.225),t.beard&&s.add(new jn(.274,.276,.07,8,1,!0,-1.3,2.6).scale(1,1,.87),i,0,.075,0).box(.12,.02,.02,i,0,.165,.232),t.bald||s.add(new Te(.255,16,10,0,Math.PI*2,0,Math.PI/(t.crop?2.6:2.2)).scale(1,.75,.88),n,0,.46,-.01)}}const $s=.1;function Q_(s,t){const n=[0];let i=6;for(let l=1;l<=600;l++){const c=s+(t-s)*l/600,h=he.getTangentAt(c),u=he.getTangentAt(Math.min(1,c+.012)),f=Math.acos(Math.min(1,h.dot(u)));i+=(38/(1+f*2.6)-i)*.06,n.push(n[l-1]+(t-s)*Zn/600/i)}const r=vo/n[600],a=[];let o=0;for(let l=0;l<=vo+$s;l+=$s){for(;o<599&&n[o+1]*r<l;)o++;const c=Math.min(1,(l/r-n[o])/(n[o+1]-n[o])),h=Math.min(t,s+(t-s)*(o+c)/600),u=he.getPointAt(h),f=he.getTangentAt(h),d=Math.hypot(f.x,f.z),p=Math.sin(h*60)*1.3;a.push([u.x-f.z/d*p,u.y+.55,u.z+f.x/d*p,Math.atan2(f.x,f.z)])}return{frames:a,time:vo,mine:!1}}class j_{constructor(t,e,n){this.from=e,this.to=n,this.lap=this.pick();const i=new Ge({color:Ys("#7fc4c8",.9),transparent:!0,opacity:.35,depthWrite:!1,blending:Ti});this.driver.pose="drive",this.driver.root.scale.setScalar(.82),this.driver.root.position.set(.4,.3,-.7);for(let r=0;r<30;r++)this.driver.update(.05,0);this.driver.root.traverse(r=>{r.isMesh&&(r.material=i,r.castShadow=!1)}),this.car.body.add(this.driver.root),this.car.root.scale.setScalar(1.2),this.g.add(this.car.root),this.names=["ERHAN","REKORUN"].map(r=>{const a=ds(r);return a.position.y=4,a.scale.multiplyScalar(.7),this.g.add(a),a}),this.g.visible=!1,t.add(this.g)}lap;car=kf("#fff",!0);g=new Yt;driver=new Vi(Kr.summit);names;rec=[];pick(){const t=Q_(this.from,this.to);try{const e=JSON.parse(localStorage.getItem("ghost")??"null");if(e&&e.time<t.time)return{...e,mine:!0}}catch{}return t}begin(){this.lap=this.pick(),this.rec=[],this.names[0].visible=!this.lap.mine,this.names[1].visible=this.lap.mine,this.show(0)}show(t){const e=this.lap.frames,n=Math.min(e.length-1,Math.floor(t/$s)),i=e[n],r=e[Math.min(e.length-1,n+1)],a=Math.min(1,t/$s-n);this.g.visible=!0,this.g.position.set(i[0]+(r[0]-i[0])*a,i[1]+(r[1]-i[1])*a,i[2]+(r[2]-i[2])*a),this.g.rotation.y=i[3]+Math.atan2(Math.sin(r[3]-i[3]),Math.cos(r[3]-i[3]))*a}hide(){this.g.visible=!1}record(t,e,n,i,r){for(;this.rec.length*$s<=t;)this.rec.push([e,n,i,r].map(a=>Math.round(a*100)/100))}delta(t,e,n){let i=0,r=1/0;return this.lap.frames.forEach((a,o)=>{const l=(a[0]-e)**2+(a[2]-n)**2;l<r&&(r=l,i=o)}),t-i*$s}save(t){const e=t<this.lap.time,n=this.lap.mine;if(e)try{localStorage.setItem("ghost",JSON.stringify({frames:this.rec,time:t,mine:!0}))}catch{}return{beat:e,mine:n}}get pos(){return this.g.position}}const je="#161a24",wn="#fffaf4",Hs="#f5b83d",Vs="#d8262f",t1="#1b8a8f",Da=["#f5b83d","#ff5a78","#1b8a8f","#fffaf4","#5b2a80"],zi=Array.from({length:11},(s,t)=>.17+t/10*.815),sl=.125,Na=12;function rl(s,t,e){const n=document.createElement("canvas"),i=32;n.width=s*i,n.height=t*i;const r=n.getContext("2d");r.scale(i,i),r.translate(s/2,t/2),e(r);const a=new ti(n);a.colorSpace=ke,a.anisotropy=8;const o=new te(new nn(s,t).rotateX(-Math.PI/2),Oc(new Gn({map:a}),"prop"));return o.position.y=.1,o.receiveShadow=!0,o}class e1{constructor(t){this.host=t,this.confetti=new K_(t.scene),this.ghost=new j_(t.scene,sl,zi[zi.length-1]),this.buildFootball(),this.buildBasket(),this.buildRace(),this.buildBugs(),this.buildGym(),this.buildMarkers(),this.beam.visible=!1,t.scene.add(this.beam)}confetti;physics;t=0;locked=!1;timeScale=1;ball;ballMesh=new Yt;keeper=new Vi({top:"#f5b83d",pants:"#161a24",gear:["gloves","cap"],beard:!0});keeperBody;keeperX=0;goals=0;goalWait=0;fans=[];ghost;cheer=0;hoopBall;hoopMesh=new Yt;hoopSpot=0;hoopFly=0;hoopY=0;hoops=0;hoopScored=!1;meter=0;gates=[];race=null;bugs=[];hunt=null;jump=null;markers=[];signs=[];beam=new te(new Ke(.16,.16,1),new Ge({color:Hs}));beamOff=0;uiT=0;wasIn="";site(t){const e=new Yt;return e.position.set(t.x,t.h,t.z),e.rotation.y=t.dir,this.host.scene.add(e),e}banner(t,e,n,i){const r=ds(t);return r.scale.multiplyScalar(1.7),r.position.set(e,n,i),this.host.scene.add(r),this.signs.push(r),r}buildFootball(){const t=Ie.football,e=this.site(t);e.add(rl(20,30,f=>{for(let d=0;d<10;d++)f.fillStyle=d%2?"#4f9a4f":"#5cab58",f.fillRect(-10,-15+d*3,20,3);f.strokeStyle="#fff",f.lineWidth=.22,f.strokeRect(-9.2,-14.2,18.4,28.4),f.strokeRect(-7,6.2,14,8),f.strokeRect(-7,-14.2,14,8),f.beginPath(),f.moveTo(-9.2,0),f.lineTo(9.2,0),f.stroke(),f.beginPath(),f.arc(0,0,3.2,0,7),f.stroke(),f.fillStyle="#fff",f.beginPath(),f.arc(0,0,.3,0,7),f.arc(0,3.4,.25,0,7),f.fill()}));const n=new St;for(const f of[-1,1])n.cyl(.16,.16,4,wn,f*4.7,0,14.2,10).cyl(.1,.1,3.2,wn,f*4.7,0,16.4,8);n.box(9.7,.3,.3,wn,0,3.9,14.2);for(let f=0;f<4;f++)n.box(2,.9+f*.9,24,f%2?"#e9dfdc":wn,-12-f*2,0,0);n.box(.3,.8,24,t1,-10.6,0,0);for(const f of[-13,13])n.cyl(.16,.24,11,je,-14,0,f,8).box(.5,1.6,3.4,wn,-13.8,10.6,f);e.add(n.mesh());const i=new te(new Ke(9.4,3.8,2.2,14,6,3),new Ge({color:"#ffffff",wireframe:!0,transparent:!0,opacity:.55}));i.position.set(0,1.95,15.4),e.add(i);const r=[new St().caps(.34,.5,"#ffffff",0,0,0).caps(.1,.5,"#ffffff",-.42,.62,0,{rz:.35}).caps(.1,.5,"#ffffff",.42,.62,0,{rz:-.35}),new St().ball(.32,"#ffffff",0,.86,0).ball(.12,"#ffffff",-.56,1.02,0).ball(.12,"#ffffff",.56,1.02,0)],a=new Lt,o=[["#f5b83d","#e07a5f","#fffaf4","#23b5c9","#8a86c4"],["#e8ae86","#c98a5f","#f2c6a0","#8d5a3c","#dba077"]];r.forEach((f,d)=>{const p=new ci(f.geometry(),gs,64);for(let v=0;v<64;v++)p.setColorAt(v,a.set(o[d][(v*7+d)%5]));p.frustumCulled=!1,this.fans.push(p),e.add(p)}),this.moveFans(0),this.keeper.pose="dive",this.keeper.root.position.set(0,.1,13.2),this.keeper.root.rotation.y=Math.PI,this.keeper.root.scale.setScalar(1.3),e.add(this.keeper.root);const l=new St().ball(1.15,wn),c=(1+Math.sqrt(5))/2;for(const[f,d,p]of[[0,1,c],[0,-1,c],[0,1,-c],[0,-1,-c],[1,c,0],[-1,c,0],[1,-c,0],[-1,-c,0],[c,0,1],[-c,0,1],[c,0,-1],[-c,0,-1]]){const v=new C(f,d,p).normalize().multiplyScalar(.86);l.ball(.36,je,v.x,v.y,v.z)}this.ballMesh.add(l.mesh(!1)),this.host.scene.add(this.ballMesh);const h=qe(t,0,0);this.ballMesh.position.set(h.x,t.h+1.3,h.z);const u=qe(t,-4,15);this.banner("GOL",u.x,t.h+8,u.z)}moveFans(t){const e=new ae;for(let n=0;n<64;n++){const i=n%4,r=Math.floor(n/4)*1.45-10.9;e.makeTranslation(-12-i*2,1.45+i*.9+Math.max(0,Math.sin(this.t*11+n*1.9))*t*1.3,r),this.fans.forEach(a=>a.setMatrixAt(n,e))}this.fans.forEach(n=>n.instanceMatrix.needsUpdate=!0)}resetBall(){const t=Ie.football,e=qe(t,0,0);this.ball?.setEnabled(!0),this.ball?.setTranslation({x:e.x,y:t.h+1.4,z:e.z},!0),this.ball?.setLinvel({x:0,y:0,z:0},!0),this.ball?.setAngvel({x:0,y:0,z:0},!0)}football(t){if(!this.ball)return;const e=Ie.football,n=this.ball.translation(),i=nl(e,n.x,n.z),r=this.ball.linvel(),a=Math.hypot(r.x,r.z)>6,o=a?Math.max(-3.3,Math.min(3.3,i.x*.9)):Math.sin(this.t*1.1)*2.5,l=(a?1.7:3)*t;this.keeperX+=Math.max(-l,Math.min(l,o-this.keeperX)),this.keeper.root.position.x=this.keeperX,this.keeper.lean=a?Math.max(-1.1,Math.min(1.1,(o-this.keeperX)*.5)):0,this.keeper.update(t,this.t);const c=qe(e,this.keeperX,13.2);if(this.keeperBody?.setNextKinematicTranslation({x:c.x,y:e.h+1.7,z:c.z}),this.goalWait>0){this.goalWait-=t,this.goalWait<=0&&(this.goalWait=0,this.resetBall());return}if(i.z>14.6&&i.z<18&&Math.abs(i.x)<4.7&&n.y<e.h+4){this.goals++,this.goalWait=2.2,this.cheer=1;const h=qe(e,0,14);this.confetti.burst(h.x,e.h+2,h.z,150,Da,17),this.host.sound.crowd(),this.host.shake(.5),this.best("goal",this.goals,{tr:"YİĞİDO!",en:"YİĞİDO!"},{tr:`${this.goals}. gol`,en:`Goal number ${this.goals}`})}else(i.z>18||i.z<-22||Math.abs(i.x)>17||n.y<e.h-5)&&(this.goalWait=.6)}spots=[[0,-3],[5.5,0],[-5,-5],[0,-8]];buildBasket(){const t=Ie.basket,e=this.site(t);e.add(rl(17,21,r=>{r.fillStyle="#d98a4b",r.fillRect(-9,-11,18,22),r.fillStyle="#7a2350",r.fillRect(-2.6,2.5,5.2,8),r.strokeStyle="#fff",r.lineWidth=.18,r.strokeRect(-7.9,-9.9,15.8,19.8),r.strokeRect(-2.6,2.5,5.2,7.4),r.beginPath(),r.arc(0,2.5,2.6,Math.PI,0),r.stroke(),r.beginPath(),r.arc(0,7.6,7,Math.PI,0),r.stroke()})),e.add(new St().cyl(.28,.36,7.6,je,0,0,10.2,12).box(.4,.4,2,je,0,6.4,9.3).box(4.6,3,.25,wn,0,5.5,8.4).box(1.7,.14,.1,Vs,0,6.9,8.24).box(1.7,.14,.1,Vs,0,5.8,8.24).box(.14,1.2,.1,Vs,-.8,5.8,8.24).box(.14,1.2,.1,Vs,.8,5.8,8.24).torus(1.05,.1,"#ff6a2b",0,5.7,7.1,{rx:Math.PI/2}).mesh());const n=new te(new Te(1.05,12,5,0,7,Math.PI/2,.95),new Ge({color:"#fff",wireframe:!0,side:en}));n.scale.y=1.5,n.position.set(0,5.7,7.1),e.add(n),this.hoopMesh.add(new St().ball(.72,"#e8702a").torus(.72,.035,je).torus(.72,.035,je,0,0,0,{ry:Math.PI/2}).torus(.72,.035,je,0,0,0,{rx:Math.PI/2}).mesh(!1)),this.host.scene.add(this.hoopMesh);const i=qe(t,0,10);this.banner("BASKET",i.x,t.h+11,i.z)}rackBall(){const t=Ie.basket,[e,n]=this.spots[this.hoopSpot%this.spots.length],i=qe(t,e,n);this.hoopFly=0,this.hoopScored=!1,this.hoopBall?.setTranslation({x:i.x,y:t.h+2.6,z:i.z},!0),this.hoopBall?.setLinvel({x:0,y:0,z:0},!0),this.hoopBall?.setEnabled(!1),this.hoopMesh.visible=!0,this.hoopMesh.position.set(i.x,t.h+2.6,i.z)}shoot(){if(!wt().shot||!this.hoopBall)return!1;const t=Ie.basket,e=this.hoopMesh.position,n=qe(t,0,7.1),i=22,r=(this.meter-.5)*2,a=Math.abs(r)<.24?0:r,o=t.h+5.7,l=o+3,c=t.h+2.6,h=Math.sqrt(2*i*(l-c)),u=h/i+Math.sqrt(2*(l-o)/i)+.012,f=(1+a*.3)/u;return this.hoopBall.setEnabled(!0),this.hoopBall.setLinearDamping(0),this.hoopBall.setTranslation({x:e.x,y:c,z:e.z},!0),this.hoopBall.setLinvel({x:(n.x-e.x)*f,y:h,z:(n.z-e.z)*f},!0),this.hoopBall.setAngvel({x:6,y:0,z:3},!0),this.hoopFly=.001,this.hoopY=c,this.host.sound.note(180,0,.25,.25,520),re({shot:!1}),!0}basket(t){if(!this.hoopBall)return;const e=Ie.basket,n=this.hoopMesh.position;if(!this.hoopFly){this.hoopMesh.rotation.y+=t*1.5,n.y=e.h+2.6+Math.sin(this.t*2.4)*.12;const a=!this.race&&!this.hunt&&Math.hypot(n.x-this.host.pos.x,n.z-this.host.pos.z)<8;re({shot:a}),a&&(this.meter=.5+Math.sin(this.t*3.4)*.5,document.documentElement.style.setProperty("--meter",this.meter.toFixed(3)));return}this.hoopFly+=t;const i=nl(e,n.x,n.z),r=e.h+5.7;!this.hoopScored&&this.hoopY>r&&n.y<=r&&Math.hypot(i.x,i.z-7.1)<.95&&(this.hoopScored=!0,this.hoops++,this.hoopBall.setLinvel({x:0,y:-7,z:0},!0),this.confetti.burst(n.x,n.y,n.z,90,["#ff6a2b",Hs,wn],12),this.host.sound.crowd(),this.best("hoop",this.hoops,{tr:"YİĞİDO!",en:"SWISH!"},{tr:`${this.hoops}. basket`,en:`Basket number ${this.hoops}`})),this.hoopY=n.y,this.hoopFly>(this.hoopScored?2.2:2.8)&&(this.hoopScored&&this.hoopSpot++,this.rackBall())}burst(t,e,n){this.confetti.burst(t,e,n,30,Da,8)}best(t,e,n,i){const r=_o.find(l=>l.id===t),a=wt().records[t]??0,o=!r.done(a)&&r.done(e);e>a&&Mo(t,e),o?this.passed(t,r.best(e)):Er(n,i)}passed(t,e){const n=_o.find(a=>a.id===t);Er({tr:"YİĞİDOSUN!",en:"MISSION PASSED"},{tr:`${n.name.tr}, ${e.tr}`,en:`${n.name.en}, ${e.en}`});const i=this.host.pos;this.confetti.burst(i.x,i.y+2,i.z,200,Da,18),this.host.sound.fanfare();const r=wt().records;_o.every(a=>a.done(r[a.id]??0))&&setTimeout(()=>Be("Bütün görevler tamam. Artık bu ada senin","All missions done. The island is yours"),3600)}buildRace(){const t=new St().box(.6,6.5,.6,je,-5.4,0,0).box(.6,6.5,.6,je,5.4,0,0).box(12.2,1.5,.7,Hs,0,6.2,0);for(let n=0;n<12;n++)t.box(.95,.7,.74,n%2?je:wn,-5.5+n,n%2?6.95:6.25,0);const e=t.geometry();for(const n of zi){const i=ye(n,0),r=new te(e,gs);r.position.set(i.x,de(i.x,i.z),i.z),r.rotation.y=i.dir,r.visible=!1,r.castShadow=!0,this.host.scene.add(r),this.gates.push(r)}}startRace(){const t=ye(sl,0);this.host.place(t.x,t.z,t.dir),this.race={next:0,time:0,count:3.99,night:wt().night,delta:0,deltaT:9},this.ghost.begin(),this.locked=!0,this.host.setNight(!0),this.gates.forEach((e,n)=>e.visible=n<2),Be(this.ghost.lap.mine?"Bu kez rakibin kendi rekorun":"Turkuaz hayalet Erhan. Onu geç",this.ghost.lap.mine?"This time you race your own record":"The cyan ghost is Erhan. Beat him to the top")}racing(t){const e=this.race;if(e.count>0){const c=Math.ceil(e.count-1);e.count-=t;const h=Math.ceil(e.count-1);if(h!==c&&(h>0?this.host.sound.note(440,0,.18,.25):this.host.sound.note(880,0,.5,.3)),this.locked=e.count>1,re({run:{id:"race",text:{tr:"Hazır ol",en:"Get ready"},value:h>0?String(h):"GO"}}),e.count>1)return;e.count=0}e.time+=t,e.deltaT+=t,this.ghost.show(e.time),this.ghost.record(e.time,this.host.pos.x,this.host.pos.y,this.host.pos.z,this.host.heading());const n=zi[e.next],i=he.getPointAt(n),r=he.getTangentAt(n),a=this.host.pos.x-i.x,o=this.host.pos.z-i.z;if(Math.hypot(a,o)<9&&a*r.x+o*r.z>-2.5){if(this.gates[e.next].visible=!1,e.next++,e.delta=this.ghost.delta(e.time,this.host.pos.x,this.host.pos.z),e.deltaT=0,this.host.sound.found(e.next),this.confetti.burst(i.x,i.y+5,i.z,24,[Hs,wn],8),e.next===zi.length)return this.finishRace();this.gates[e.next].visible=!0,this.gates[e.next+1]&&(this.gates[e.next+1].visible=!0)}}finishRace(){const t=this.race.time,e=wt().records.race,n=this.ghost.lap.time,{beat:i,mine:r}=this.ghost.save(Math.round(t*10)/10);this.stop(),(!e||t<e)&&Mo("race",Math.round(t*10)/10);const a=Math.abs(n-t).toFixed(1);this.passed("race",i?r?{tr:`${t.toFixed(1)} saniye, yeni rekor`,en:`${t.toFixed(1)} seconds, new record`}:{tr:`Erhan’ı ${a} saniye farkla geçtin`,en:`you beat Erhan by ${a} seconds`}:r?{tr:`rekoruna ${a} saniye kaldı`,en:`${a} seconds off your record`}:{tr:`Erhan ${a} saniye önde bitirdi`,en:`Erhan finished ${a} seconds ahead`})}buildBugs(){const t=new St().dome(1.05,Vs,0,.35,0).box(.1,.12,1.9,je,0,1.3,0).ball(.5,je,0,.6,1.05).ball(.16,wn,-.2,.85,1.42).ball(.16,wn,.2,.85,1.42);for(const i of[-1,1]){for(const r of[-.6,0,.6])t.box(.8,.12,.14,je,i*1.2,.25,r,{rz:-i*.4});t.ball(.2,je,i*.5,1.15,.2).ball(.17,je,i*.62,.95,-.45).cyl(.04,.04,.7,je,i*.25,.95,1.3,5,{rx:.5,rz:-i*.4})}const e=t.geometry(),n=gs;for(let i=0;i<6;i++){const r=new Yt,a=new te(e,n);a.scale.setScalar(1.35),a.castShadow=!0,r.add(a),r.visible=!1,this.host.scene.add(r),this.bugs.push({mesh:r,x:0,z:0,speed:0,on:!1,hit:0})}}startHunt(){this.hunt||this.race||(this.hunt={killed:0,spawned:0,uptime:100,time:0,safe:1.5,help:3},Er({tr:"BUG ALARMI",en:"BUG ALERT"},wt().touch?{tr:"Yaklaşınca Korna’ya dokun",en:"Tap Honk when they get close"}:{tr:"Yaklaşınca boşluğa bas veya hızla ez",en:"Press space when close, or ram them at speed"},!0),this.host.sound.alarm())}spawn(t){const e=this.hunt,n=this.host.heading()+(Math.random()-.5)*3.4,i=26+Math.random()*12;t.x=this.host.pos.x+Math.sin(n)*i,t.z=this.host.pos.z+Math.cos(n)*i,t.speed=10+e.spawned*.55,t.on=!0,t.hit=0,t.mesh.visible=!0,e.spawned++}squash(t){t.on=!1,t.mesh.visible=!1,this.confetti.burst(t.x,de(t.x,t.z)+1,t.z,26,[Vs,je,Hs],11),this.host.sound.note(700,0,.18,.22,90),this.hunt.killed++}pulse(){if(this.ball&&!this.goalWait){const t=this.ball.translation(),e=t.x-this.host.pos.x,n=t.z-this.host.pos.z,i=Math.hypot(e,n);i<7&&(this.ball.setLinvel({x:e/i*25,y:1,z:n/i*25},!0),this.host.shake(.3))}if(this.hunt)for(const t of this.bugs)t.on&&Math.hypot(t.x-this.host.pos.x,t.z-this.host.pos.z)<15&&this.squash(t)}hunting(t){const e=this.hunt,n=this.host.pos;e.time+=t,e.safe-=t;const i=this.bugs.filter(a=>a.on).length;e.safe<.4&&e.spawned<Na&&i<Math.min(6,3+Math.floor(e.killed/3))&&this.spawn(this.bugs.find(a=>!a.on));for(const a of this.bugs){if(!a.on)continue;let o=n.x-a.x,l=n.z-a.z;const c=Math.hypot(o,l)||1;o/=c,l/=c;for(const u of this.bugs)if(u!==a&&u.on){const f=a.x-u.x,d=a.z-u.z,p=Math.hypot(f,d)||1;p<4&&(o+=f/p*.8,l+=d/p*.8)}a.hit-=t;const h=(a.hit>0?-.6:1)*Math.max(a.speed,c>45?34:0);a.x+=o*h*t,a.z+=l*h*t,a.mesh.position.set(a.x,Math.max(0,de(a.x,a.z))+Math.abs(Math.sin(this.t*13+a.speed*9))*.35,a.z),a.mesh.rotation.set(0,Math.atan2(o,l),Math.sin(this.t*17+a.speed)*.12),c<3.3&&(this.host.speed()>20?(this.squash(a),this.host.shake(.35)):e.safe<0&&a.hit<=0&&(e.uptime=Math.max(0,e.uptime-15),e.safe=.7,a.hit=.8,this.host.vel.x+=o*13,this.host.vel.z+=l*13,this.host.shake(.8),this.host.sound.note(110,0,.4,.3,50)))}const r=this.host.team();if(e.help-=t,this.beam.visible=e.help>this.beamOff,r.length&&e.help<=0){const a=this.bugs.filter(o=>o.on&&Math.hypot(o.x-n.x,o.z-n.z)<24)[0];if(a){const o=r[Math.floor(Math.random()*r.length)],l=new C(a.x,de(a.x,a.z)+1,a.z);e.help=14/r.length,this.beamOff=e.help-.16,this.beam.position.copy(o).lerp(l,.5),this.beam.lookAt(l),this.beam.scale.z=o.distanceTo(l),this.beam.visible=!0,this.squash(a)}}if(e.uptime<=0)this.stop(),Er({tr:"SİSTEM ÇÖKTÜ",en:"SYSTEM DOWN"},{tr:"Görevlerden yeniden dene",en:"Try again from Missions"},!0);else if(e.killed>=Na){const a=e.uptime;this.stop(),a>(wt().records.bugs??0)&&Mo("bugs",a),this.passed("bugs",{tr:`sistem %${a} ayakta kaldı`,en:`system stayed ${a}% up`})}}lifter=new Vi(Kr.summit);bar=new Yt;gym=null;gymUi="";gymRun(t){const e=JSON.stringify(t);e!==this.gymUi&&(this.gymUi=e,re({run:t}))}buildGym(){const t=Ie.gym,e=this.site(t);e.add(rl(13,11,r=>{r.fillStyle="#2c3038",r.fillRect(-7,-6,14,12),r.fillStyle="#3a3f48";for(let a=-6;a<6;a+=2)r.fillRect(-7,a,14,1);r.strokeStyle="#c8643f",r.lineWidth=.16,r.strokeRect(-6.2,-5.2,12.4,10.4)}));const n=new St().box(.5,.42,1.7,"#15171c",0,0,-.3).add(new St().box(.56,.12,1.75,"#6e1f2f",0,0,0).geometry(),"",0,.42,-.3).box(.08,1.5,.08,"#9aa3ad",-.75,0,-1.05).box(.08,1.5,.08,"#9aa3ad",.75,0,-1.05).box(2.6,.08,.5,"#9aa3ad",3.4,.7,2).box(.08,.7,.5,"#9aa3ad",2.15,0,2).box(.08,.7,.5,"#9aa3ad",4.65,0,2);for(let r=0;r<5;r++)n.cyl(.11,.11,.42,"#20232b",2.5+r*.45,.84,2,12,{rz:Math.PI/2});n.ball(.26,"#c8643f",-3.2,.26,2.4).torus(.14,.04,"#20232b",-3.2,.58,2.4).torus(.5,.05,"#d99a3a",-3.6,.05,-2.4,{rx:Math.PI/2}),e.add(n.mesh()),this.bar.add(new St().cyl(.03,.03,2.1,"#cfd2d8",0,-1.05,0,10).cyl(.26,.26,.07,"#20232b",0,.78,0,20).cyl(.26,.26,.07,"#20232b",0,-.85,0,20).cyl(.2,.2,.06,"#c8643f",0,.72,0,18).cyl(.2,.2,.06,"#c8643f",0,-.78,0,18).mesh()),this.bar.rotation.z=Math.PI/2,e.add(this.bar,this.lifter.root),this.lifter.pose="bench",this.lifter.root.position.set(0,0,.45);const i=qe(t,4,0);this.banner("SPOR SALONU",i.x,t.h+5.5,i.z)}lift(){return wt().lift?(this.gym?.on||(this.gym={reps:0,time:15,power:0,on:!0}),this.gym.power+=.3,!0):!1}gymTick(t){const e=Ie.gym,n=!this.race&&!this.hunt&&!this.host.auto()&&!wt().tour&&Math.hypot(e.x-this.host.pos.x,e.z-this.host.pos.z)<12;wt().lift!==n&&re({lift:n});const i=this.gym;this.lifter.press+=((i?.on?Math.min(1,i.power):.15+Math.sin(this.t*1.2)*.1)-this.lifter.press)*(1-Math.exp(-10*t)),this.lifter.update(t,this.t);const r=this.lifter.press;if(this.bar.position.set(0,(.88+r*.5)*Hi,.45-.66*Hi),!n){this.gymUi&&(this.gym=null,this.gymUi="",re({run:null}));return}if(!i?.on)return this.gymRun({id:"gym",text:wt().touch?{tr:"Kaldır’a art arda dokun",en:"Tap Lift repeatedly"}:{tr:"Boşluğa art arda bas, barı kaldır",en:"Tap space repeatedly to lift"},value:"0/10"});if(i.time-=t,i.power=Math.max(0,i.power-t*.9),i.power>=1){i.reps++,i.power=.2,this.host.sound.note(260+i.reps*30,0,.25,.18,360+i.reps*30);const a=qe(e,0,.45);this.confetti.burst(a.x,e.h+2,a.z,18,["#c8643f","#f5b83d",wn],6)}if(this.gymRun({id:"gym",text:{tr:`${Math.max(0,i.time).toFixed(1)} sn`,en:`${Math.max(0,i.time).toFixed(1)} s`},value:`${i.reps}/10`,stars:Math.min(5,Math.floor(i.reps/2))}),i.reps>=10||i.time<=0){const a=i.reps;this.gym={reps:0,time:15,power:0,on:!1},this.best("gym",a,a>=10?{tr:"YİĞİDO!",en:"BEAST MODE!"}:{tr:`${a} TEKRAR`,en:`${a} REPS`},a>=10?{tr:"10 tekrar, tam set",en:"10 reps, full set"}:{tr:"10 tekrar için daha hızlı bas",en:"Tap faster for 10 reps"})}}takeoff(){this.jump||this.race||(this.jump={x:this.host.pos.x,z:this.host.pos.z,peak:0},this.timeScale=.42,this.host.sound.note(160,0,.9,.2,640))}land(){if(!this.jump)return;const t=this.host.pos,e=Math.hypot(t.x-this.jump.x,t.z-this.jump.z);if(this.jump=null,this.timeScale=1,this.host.shake(.7),e<6)return;this.confetti.burst(t.x,t.y,t.z,40,[Hs,wn],8);const n=Math.round(e*10)/10;this.best("jump",n,{tr:`${n} METRE`,en:`${n} METRES`},e>=30?{tr:"Temiz iniş",en:"Clean landing"}:{tr:"30 metre için Shift ile hızlan",en:"Hold Shift to reach 30 metres"})}buildMarkers(){const t=new Ge({color:"#ff4f9a",transparent:!0,opacity:.42,side:en,depthWrite:!1}),e=new St().cyl(2.6,2.6,2.4,"#ffffff",0,0,0,32).geometry();((i,r,a,o)=>{const l=ye(r,a),c=de(l.x,l.z),h=new te(e,t);h.position.set(l.x,c,l.z),this.host.scene.add(h),this.markers.push({id:i,x:l.x,z:l.z,mesh:h,tag:this.banner(o,l.x,c+5,l.z)})})("race",sl-.004,8.6,"YARIŞ")}attach(t){this.physics=t;const e=Ie.football,n=Ie.basket;this.ball=t.ball(this.ballMesh,1.15,.12,.62),this.resetBall();const i=(r,a,o,l,c)=>t.box(a,{...qe(r,o,c),y:r.h+l},r.dir);i(e,[.16,2,.16],-4.7,2,14.2),i(e,[.16,2,.16],4.7,2,14.2),i(e,[4.8,.16,.16],0,4,14.2),i(e,[4.8,3,.2],0,2,16.9),i(e,[.15,2,1.3],-4.8,2,15.6),i(e,[.15,2,1.3],4.8,2,15.6),i(e,[.2,3,15],-10.6,3,0),i(n,[2.3,1.5,.13],0,7,8.4),this.keeperBody=t.box([1.3,1.7,.5],{...qe(e,0,13.2),y:e.h+1.7},e.dir,!0),this.hoopBall=t.ball(this.hoopMesh,.72,.2,.55),this.rackBall()}block(t,e){const n=Ie.football,i=nl(n,t.x,t.z),r=(h,u)=>{const f=qe(n,h,u);t.x=f.x,t.z=f.z,e.multiplyScalar(.9)};Math.abs(i.x)<6&&i.z>11&&i.z<15?r(i.x,11):Math.abs(i.x)<6&&i.z>=15&&i.z<19?r(i.x,19):i.x<-8.8&&i.x>-21&&Math.abs(i.z)<14&&r(i.x>-15?-8.8:-21,i.z);const a=qe(Ie.basket,0,10.2),o=t.x-a.x,l=t.z-a.z,c=Math.hypot(o,l);c<2.4&&c>0&&(t.x=a.x+o/c*2.4,t.z=a.z+l/c*2.4)}start(t){if(this.stop(),t==="race")return this.startRace();if(t==="bugs"){const i=ye(Bc+.03,0);return this.host.place(i.x,i.z,i.dir),this.startHunt()}if(t==="jump"){const i=ye(ro,0);return this.host.place(i.x-Math.sin(i.dir)*38,i.z-Math.cos(i.dir)*38,i.dir),Be("Shift ile rampaya hızlan","Boost up the ramp with Shift")}if(t==="gym"){const i=qe(Ie.gym,-6.2,.6);return this.host.place(i.x,i.z,Ie.gym.dir+Math.PI/2),Be("Boşluğa art arda bas, Erhan barı kaldırsın","Tap space repeatedly to help Erhan lift")}const e=t==="goal"?Ie.football:Ie.basket,n=t==="goal"?qe(e,1.5,-11):qe(e,0,-9);this.host.place(n.x,n.z,e.dir),t==="goal"?(this.resetBall(),Be("Köşeye sür, yaklaşınca boşlukla şut çek","Aim for a corner, press space to shoot")):(this.hoopSpot=0,this.rackBall())}stop(){this.race&&this.host.setNight(this.race.night),this.ghost.hide(),this.race=null,this.hunt=null,this.gym=null,this.gymUi="",this.jump=null,this.timeScale=1,this.locked=!1,this.beam.visible=!1,this.gates.forEach(t=>t.visible=!1),this.bugs.forEach(t=>{t.on=!1,t.mesh.visible=!1}),re({run:null})}rockets=0;party(){this.rockets=14}get busy(){return!!(this.race||this.hunt)}update(t,e){if(this.t+=t,this.confetti.update(t),this.rockets>0&&Math.floor(this.rockets*2)!==Math.floor((this.rockets-=t*2)*2)){const i=this.host.pos;this.confetti.burst(i.x+(Math.random()-.5)*26,i.y+6+Math.random()*6,i.z+(Math.random()-.5)*26,46,Da,13)}this.markers.forEach(i=>{i.mesh.visible=e&&!this.busy&&!wt().tour,i.mesh.scale.set(1+Math.sin(this.t*3)*.05,1+Math.sin(this.t*2)*.12,1+Math.sin(this.t*3)*.05)});for(const i of this.signs){const r=Math.hypot(i.position.x-this.host.pos.x,i.position.z-this.host.pos.z);i.material.opacity=Math.min(1,Math.max(0,(r-26)/10))*Math.min(1,Math.max(0,(130-r)/20)),i.visible=e&&!wt().tour&&i.material.opacity>.01&&!this.busy}if(this.cheer>0&&(this.cheer=Math.max(0,this.cheer-t*.35),this.moveFans(this.cheer)),!e)return;this.physics&&(this.football(t),this.basket(t)),this.gymTick(t),this.race&&this.racing(t),this.hunt&&this.hunting(t);const n=this.markers.find(i=>Math.hypot(i.x-this.host.pos.x,i.z-this.host.pos.z)<3.4)?.id??"";if(n&&n!==this.wasIn&&!this.busy&&!this.host.auto()&&this.start(n),this.wasIn=n,this.uiT+=t,!(this.uiT<.08)&&(this.uiT=0,this.race&&!this.race.count&&re({run:{id:"race",text:this.race.deltaT<1.6?this.race.delta<0?{tr:`${(-this.race.delta).toFixed(1)} sn öndesin`,en:`${(-this.race.delta).toFixed(1)} s ahead`}:{tr:`${this.race.delta.toFixed(1)} sn geridesin`,en:`${this.race.delta.toFixed(1)} s behind`}:{tr:`Kapı ${this.race.next}/${zi.length}`,en:`Gate ${this.race.next}/${zi.length}`},value:this.race.time.toFixed(1)}}),this.hunt)){const i=Na-this.hunt.killed;re({run:{id:"bugs",text:{tr:`${i} bug kaldı`,en:`${i} bugs left`},value:`%${this.hunt.uptime}`,stars:Math.ceil(i/Na*5)}})}}get pins(){const t=Ie.football,e=Ie.basket,n=ye(ro,0),i=this.race?he.getPointAt(zi[this.race.next]):null;return i?[{id:"gate",x:i.x,z:i.z},{id:"ghost",x:this.ghost.pos.x,z:this.ghost.pos.z}]:this.hunt?this.bugs.filter(r=>r.on).map(r=>({id:"bug",x:r.x,z:r.z})):[...this.markers.map(r=>({id:r.id,x:r.x,z:r.z})),{id:"goal",x:t.x,z:t.z},{id:"hoop",x:e.x,z:e.z},{id:"jump",x:n.x,z:n.z}]}}class n1{keys=new Set;stick={x:0,y:0,active:!1};orbit={yaw:0,pitch:0,last:-10};zoom=1;onPress=()=>{};onStick=()=>{};constructor(t){const e=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];addEventListener("keydown",h=>{h.metaKey||h.ctrlKey||h.altKey||h.target!==document.body&&h.target.closest?.("button,a,input")&&(h.code==="Space"||h.code==="Enter")||(e.includes(h.code)&&!document.body.classList.contains("reading")&&h.preventDefault(),h.repeat||this.onPress(h.code),this.keys.add(h.code))}),addEventListener("keyup",h=>this.keys.delete(h.code)),addEventListener("blur",()=>this.keys.clear());let n=-1,i=0,r=0,a=0,o=0,l=!1;t.addEventListener("pointerdown",h=>{n===-1&&(n=h.pointerId,l=h.pointerType==="touch",i=a=h.clientX,r=o=h.clientY,t.setPointerCapture(n),document.activeElement?.blur?.())}),t.addEventListener("pointermove",h=>{if(h.pointerId===n){if(l){const u=h.clientX-i,f=h.clientY-r,d=Math.hypot(u,f),p=Math.min(1,d/56)/(d||1);this.stick={x:u*p,y:-f*p,active:d>6},this.onStick({x:i,y:r,dx:this.stick.x*40,dy:-this.stick.y*40})}else this.orbit.yaw-=(h.clientX-a)*.005,this.orbit.pitch=Math.min(.75,Math.max(-.35,this.orbit.pitch+(h.clientY-o)*.004)),this.orbit.last=performance.now()/1e3;a=h.clientX,o=h.clientY}});const c=h=>{h.pointerId===n&&(n=-1,this.stick={x:0,y:0,active:!1},this.onStick(null))};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("wheel",h=>{h.preventDefault(),this.zoom=Math.min(2.4,Math.max(.55,this.zoom*Math.exp(h.deltaY*.0011)))},{passive:!1})}get throttle(){return(this.has("KeyW","ArrowUp")?1:0)-(this.has("KeyS","ArrowDown")?1:0)}get steer(){return(this.has("KeyA","ArrowLeft")?1:0)-(this.has("KeyD","ArrowRight")?1:0)}get boost(){return this.has("ShiftLeft","ShiftRight")}has(...t){return t.some(e=>this.keys.has(e))}}const fe="#fbf6f1",ze="#2a1220",Oe="#f5b83d",mn="#1b8a8f",as="#dcc8a8",Ua="#c9a77c",Dr="#8d8791",En="#d8262f",ri="#2b5d74",os="#b5573c",ls=(s,t)=>s.cyl(t,t+.4,.5,"#4a3358",0,-.1,0,40);function i1(){const s=new St().torus(1.25,.34,Dr);for(let t=0;t<10;t++){const e=t/10*Math.PI*2;s.add(new St().box(.45,.6,.5,Dr,0,1.4,0).geometry(),Dr,0,0,0,{rz:e})}return s}const s1={sivas(s){ls(s,7.5),s.box(8,6.4,1.8,as,0,.4,0).box(8.6,.6,2.1,Ua,0,6.6,0),s.box(3.4,4.2,.3,Ua,0,.4,.9).box(2,2.8,.2,ze,0,.4,1.06).cone(1,1.2,ze,0,3.2,1.06,4);for(const t of[-3,3]){s.cyl(.85,1,6.5,os,t,6.8,0);for(let e=0;e<4;e++)s.cyl(.95-e*.02,.97-e*.02,.35,mn,t,7.6+e*1.35,0);s.cyl(1.35,.9,.7,as,t,13.2,0).cyl(.6,.6,1.6,os,t,13.9,0).cone(.75,1.5,mn,t,15.5,0)}s.box(.5,2.6,.3,mn,-2.3,2,.95).box(.5,2.6,.3,mn,2.3,2,.95)},piton(s){ls(s,7.5),["#f0b429","#4aa3b5","#f3ece4"].forEach((e,n)=>{const i=(n-1)*4.1,r=3.1+n%2*.8;s.box(3.5,r,3.8,e,i,.4,-.4).box(3.9,2.4,4.6,e,i,.4+r,-.1).box(4.1,.25,4.8,"#6b3a2a",i,.35+r,-.1),s.add(new St().cone(3.3,1.7,"#a8452f",0,0,0,4).geometry(),"#a8452f",i,2.8+r,-.1,{ry:Math.PI/4}),s.box(1,1.8,.2,"#6b3a2a",i,.4,1.55);for(const a of[-1.15,0,1.15])s.box(.75,1.3,.16,fe,i+a,1+r,2.22).box(.5,1.05,.2,ri,i+a,1.12+r,2.24)})},estu(s){ls(s,7.5),s.box(4.6,2.4,3.4,fe,-3,.4,-1).box(4.8,.3,3.6,mn,-3,2.8,-1).box(3.4,.8,.1,ri,-3,1.4,.74),s.cyl(.6,1.1,3,Dr,2.4,.4,0);const t={rx:.75,ry:.3};s.add(new St().cyl(3.4,.6,1.3,fe,0,0,0,32).cyl(3.1,3.1,.06,"#d9d3dc",0,1.3,0,32).cyl(.07,.07,2.2,ze,0,1.2,0,6).ball(.3,En,0,3.4,0).geometry(),"",2.4,3.6,0,t)},medyasoft(s){ls(s,7.5),s.cyl(4,4.4,1.6,fe,0,.4,0,8).cyl(4.1,4.1,.3,mn,0,2,0,8),s.cyl(.85,1.4,11,"#e4dbd6",0,2,0,12),s.cyl(3,1.1,1.8,fe,0,12.6,0,24).cyl(3.1,3.1,1,ri,0,14.4,0,24).cyl(2.4,3.1,.6,fe,0,15.4,0,24).dome(2.2,mn,0,16,0).cyl(.08,.14,4,En,0,18,0,8)},gib(s){ls(s,7.5),s.box(10,.5,6,as,0,.4,-.5).box(9,5.4,4,fe,0,.9,-1.2);for(let t=0;t<6;t++)s.cyl(.36,.42,5,fe,-3.9+t*1.56,.9,1.7,12);s.box(10,.9,6,fe,0,5.9,-.4).box(10.3,.3,6.2,Oe,0,6.8,-.4).box(5.6,3.4,3,ri,0,7.1,-1);for(let t=0;t<5;t++)s.box(.14,3.5,3.1,fe,-2.4+t*1.2,7.1,-1);s.box(5.9,.3,3.3,fe,0,10.5,-1).box(1.6,3,.2,ri,0,.9,.85)},lead(s){ls(s,7.5);const t=[mn,fe,Oe,fe,En,fe];for(let e=0;e<6;e++)for(let n=0;n<3;n++)e===5&&n!==0||e===4&&n===2||s.box(1.85,1.7,3.6,t[(e+n)%6],-3.4+n*1.95,.4+e*1.8,-.6).box(1.3,.9,.12,ri,-3.4+n*1.95,.8+e*1.8,1.24);s.box(.7,14.5,.7,Oe,3.7,.4,-.6).box(11,.55,.55,Oe,.6,14.5,-.6).box(1.5,1.3,1,ze,5.6,13.6,-.6).box(1.1,1.2,1.1,fe,3.7,13.1,0),s.cyl(.05,.05,2.4,ze,-1.45,12.1,-.6,6).box(1.85,1.6,1.85,En,-1.45,10.5,-.6)},summit(s){ls(s,6.5);for(let t=0;t<4;t++){const e=t/4*Math.PI*2+Math.PI/4,n=new St().cyl(.17,.26,12.6,t%2?fe:En,0,0,0,8).geometry();n.rotateZ(.27),n.translate(4,0,0),n.rotateY(-e),s.add(n,t%2?fe:En,0,.4,0)}[2.8,5.8,8.6].forEach((t,e)=>s.torus(3.2-e*.85,.12,fe,0,t,0,{rx:Math.PI/2})),s.cyl(1.9,1.9,.3,ze,0,12.2,0,24).torus(1.8,.08,Oe,0,13.3,0,{rx:Math.PI/2}).cyl(.7,.9,1,fe,0,12.5,0).ball(.95,Oe,0,14.3,0).cyl(.07,.07,6.5,ze,0,14.5,0,8)},eosb(s){s.box(6,2.2,4,fe,0,0,0);for(let t=0;t<3;t++)s.add(new St().cyl(1.15,1.15,4,mn,0,0,0,3).geometry(),mn,-2+t*2,2.6,-2,{rx:Math.PI/2});s.cyl(.45,.6,5,os,2.2,0,-2.6).cyl(.5,.5,.5,fe,2.2,4,-2.6).cyl(.4,.55,4,os,.8,0,-2.6),s.box(1.4,1.5,.15,ze,-1.8,0,2.02).box(2.6,.6,.15,ri,1.2,1,2.02)},ilw(s){s.box(9,2.8,1.2,as,0,0,0).box(9,.3,1.3,os,0,1.2,0);for(const t of[-4,0,4]){s.box(2,4.4,2.2,as,t,0,0).box(2.05,.3,2.25,os,t,1.6,0).box(2.05,.3,2.25,os,t,3,0);for(const e of[-.75,.75])for(const n of[-.8,.8])s.box(.5,.6,.5,as,t+e,4.4,n)}for(const t of[-2.4,-1.6,1.6,2.4])s.box(.45,.5,1.1,as,t,2.8,0)},gazmatik(s){const t=(e,n,i)=>s.cone(1.1,2.6,n,e,i,0,20,{rx:Math.PI}).ball(1.25,n,e,i+3.1,0).ball(.62,fe,e,i+3.1,.85).torus(1.3,.08,n,e,.1,0,{rx:Math.PI/2});t(-1.7,"#f28c28",.4),t(1.7,"#2f9bd6",1)},eti(s){[1.6,2.6,2.1,3.6,5].forEach((t,e)=>s.box(1,t,1.6,e===4?Oe:e%2?mn:fe,-2.6+e*1.3,.3,0)),s.box(7.4,.3,2.6,ze,0,0,0),s.ico(.8,ri,-2.6,2.8,0)},omars(s){s.box(2.7,4,1,"#cfc4c0",-1.6,0,0,{rz:.03}).box(2.7,4,1,"#cfc4c0",1.5,0,0,{rz:-.05}),s.box(.3,4,.8,ze,0,0,-.05),s.box(3,.6,.3,Oe,0,2.2,.62).cyl(.9,.9,.3,fe,0,1.4,.8,24,{rx:Math.PI/2}).box(.1,.7,.1,En,.1,1.5,1.05,{rz:-.5})},petromatik(s){s.box(2.2,4,1.5,En,-.9,.3,0).box(1.6,1,.1,fe,-.9,2.7,.78).box(2.4,.3,1.7,fe,-.9,4.3,0).torus(.9,.11,ze,.7,1.9,0,{},Math.PI).box(.24,1.6,.4,ze,1.6,1.1,0),s.box(5.6,.3,3,Dr,0,0,0).box(2.4,1.5,.14,Oe,1.5,.35,1.1,{rx:-.25})},ydc(s){for(const[t,e]of[[-1.6,1.3],[1.6,1.3],[0,3.6]])for(let n=0;n<4;n++)s.torus(.55+n*.22,.2,n%2?"#b9bcc6":"#969aa8",t,e,0).torus(.55+n*.22,.2,"#aeb2bd",t,e,.4);s.box(6.4,.3,2,ze,0,0,.2)},fos(s){s.box(2.6,4.6,.5,ze,0,.2,0,{rx:-.12}).box(2.25,3.9,.1,"#2f7fd0",0,.55,.32,{rx:-.12}),[2.9,2,1.1].forEach((t,e)=>s.box(1.8,.6,.12,e?fe:Oe,0,t,.42,{rx:-.12})),s.cyl(.08,.08,4,ze,2.4,0,0,8).box(1.4,.9,.08,En,3.1,3.1,0).cyl(.08,.08,3,ze,-2.4,0,0,8).box(1.4,.9,.08,mn,-1.7,2.1,0)},isg(s){s.dome(2.6,Oe,0,1,0).cyl(2.9,2.9,.3,Oe,0,.8,.15,32).box(.8,.5,5,Oe,0,3.25,-.05).box(1.6,.9,.3,fe,0,1.6,2.35,{rx:-.35}),s.cyl(1.6,1.8,.9,ze,0,0,0,24)},kizilay(s){s.add(new St().cyl(2.8,2.8,5,fe,0,0,0,3).geometry(),fe,0,1.4,-2.5,{rx:Math.PI/2}),s.cone(1.1,2.2,En,0,0,2.05,4).box(1.3,.9,1.3,Ua,3.3,0,1).box(1.3,.9,1.3,Ua,3.4,.9,.9).box(.3,1.82,1.34,En,3.35,0,.98)},glas(s){s.cyl(1.5,1.9,.6,ze,0,0,0,24).cyl(.18,.3,4.6,Oe,0,.6,0,12).ball(.35,Oe,0,5.4,0).box(5.6,.22,.3,Oe,0,4.8,0,{rz:.1});for(const[t,e]of[[-2.7,2],[2.7,2.55]])s.cone(1.15,2.4,fe,t,e,0,4).cyl(1.3,.8,.4,Oe,t,e-.35,0,24)},gibui(s){s.box(7,.3,4,ze,0,0,0).box(6.6,4.2,.4,fe,0,.3,-1.6).box(6.6,.6,.44,mn,0,3.9,-1.6),[En,Oe,mn,ze,En,Oe].forEach((t,e)=>s.box(1.6,1,.2,t,-2+e%3*2,.8+Math.floor(e/3)*1.45,-1.35))},dvd(s){s.box(6.6,.4,3.4,ze,0,0,0).box(6,4.2,.5,ze,0,.6,-.4).box(5.6,3.4,.1,fe,0,1.2,-.1).box(5.6,.45,.1,En,0,4.15,-.08),s.box(1.5,2.3,.14,mn,-1.8,1.4,-.06),[3.2,2.6,2,1.4].forEach((t,e)=>s.box(e%2?2:2.8,.26,.14,e?"#c9bfc3":Oe,e%2?.5:.9,t,-.06))}};function r1(s){const t=new Yt,e=new St;s1[s](e),t.add(e.mesh());const n=[];if(s==="eti"){const i=i1().mesh();i.position.set(3.9,1.7,-.9),t.add(i),n.push(i)}if(s==="estu"){const i=new St().box(1.1,1.5,1.1,Oe,0,-.75,0).box(2.8,1,.08,ri,2.1,-.5,0).box(2.8,1,.08,ri,-2.1,-.5,0).cone(.5,.6,fe,0,-1.4,0).mesh();i.position.set(-1,10,0),i.name="satellite",t.add(i),n.push(i)}if(s==="summit"){const i=new te(new nn(3.6,2.1,12,4).translate(1.8,0,0),new Gn({color:"#d8262f",side:en}));i.position.set(0,19.8,0),i.name="flag",i.castShadow=!0,t.add(i)}return{group:t,spin:n}}const Zf=[{low:"#f4ad7e",mid:"#c97c80",top:"#3f4f80",sun:"#ffe0a8",sunPower:1,key:"#ffc79a",keyPower:3.2,fill:"#9fb3d9",fillPower:1.1,hemiSky:"#b8c3e6",hemiGround:"#5a4048",hemi:1.3,disc:1,stars:.15,exposure:.76},{low:"#4a3d6e",mid:"#232a4f",top:"#0b0e22",sun:"#d6ddff",sunPower:.3,key:"#9aaedf",keyPower:1.5,fill:"#d9c6e6",fillPower:1.9,hemiSky:"#5f6aa8",hemiGround:"#1f1a30",hemi:1.2,disc:0,stars:1,exposure:.62}],a1=[.955,.2,.05],yr="#161a24",al={sivas:"idle",piton:"type",estu:"type",medyasoft:"idle",gib:"lean",lead:"type",summit:"pocket"};function o1(){const s=new Yt;s.add(new St().add(new Qt(.72,.12,2,4,.05),"#241233",0,0,0).mesh(),new St().box(.78,.04,1.7,"#7fc4c8",0,-.05,0).neon(3));const t=new te(new nn(2,3).rotateX(-Math.PI/2),new Ge({map:Gf(),color:Ys("#7fc4c8",1),transparent:!0,depthWrite:!1,blending:Ti}));return t.position.y=-.35,s.add(t),s}class l1{cast=[];crew=[];walkers=[];constructor(t,e){hs.forEach((n,i)=>{const r=new Vi(Kr[n.id]),a=Gi[i],o=n.id==="summit",l=ye(o?.987:a.u,o?-4.6:-5.7),c=ds(n.year);t.add(r.root,c),this.cast.push({id:n.id,p:r,tag:c,at:new C(l.x,de(l.x,l.z),l.z),face:l.face})});for(let n=0;n<8;n++){const i=n<3?"lead":"summit",r=new Vi(bu(n+2)),a=o1(),o=this.cast.find(d=>d.id===i),l=n<3?n:n-3,c=l%2?1:-1,h=1.9+Math.floor(l/2)*1.6,u=o.at.x+Math.cos(o.face)*c*h-Math.sin(o.face)*1.3,f=o.at.z-Math.sin(o.face)*c*h-Math.cos(o.face)*1.3;r.root.position.set(u,de(u,f),f),r.root.rotation.y=o.face,r.pose=n%2?"cheer":"wave",a.visible=!1,t.add(r.root,a),this.crew.push({p:r,pos:r.root.position,board:a,joined:!1,home:i})}for(let n=0;n<(e?7:16);n++){const i=new Vi(bu(n*3+1));i.pose="walk",i.root.scale.multiplyScalar(.94),t.add(i.root),this.walkers.push({p:i,u:.06+n/16*.88,v:(n%2?1:-1)*1.9,off:(n%4<2?1:-1)*5.6})}}shown=null;hero;pop=9;portrait(t,e,n,i,r,a,o){const l=this.cast.filter((h,u)=>u!==t),c=this.cast[t];this.shown=new Set(e?this.cast.map(h=>h.id):[c.id]),this.hero!==c.p&&(this.pop=0),this.hero=c.p,this.put(c,n,a),c.p.pose=t===6?"pocket":t===0?"wave":al[c.id],l.forEach((h,u)=>{const f=u<3?u-3:u-2,d=f*1.42*o,p=3.7+(3-Math.abs(f))*.45,v=new C(n.x+r.x*d+i.x*p,0,n.z+r.z*d+i.z*p);v.y=Math.max(.1,de(v.x,v.z)),this.put(h,v,a-f*.05),h.p.pose=["idle","type","type","lean","lean","type","pocket"][this.cast.indexOf(h)]})}toStations(){this.shown=null,this.hero?.root.scale.setScalar(Hi),this.hero=void 0,this.cast.forEach(t=>t.p.root.scale.setScalar(Hi)),this.cast.forEach(t=>{this.put(t,t.at,t.face),t.p.pose=al[t.id]})}put(t,e,n){t.p.root.position.copy(e),t.p.root.rotation.y=n,t.tag.position.set(e.x,e.y+3.25,e.z),t.tag.scale.set(t.tag.scale.x/t.tag.scale.y*.5,.5,1)}join(t){for(const e of this.crew)e.home===t&&(e.joined=!0,e.board.visible=!0,e.p.pose="ride")}get team(){return this.crew.filter(t=>t.joined).map(t=>t.pos)}update(t,e,n,i,r,a,o){const l=(h,u)=>{const f=h.root.position.distanceToSquared(n)<u*u;h.root.visible=f,f&&h.update(Math.min(t,.05),e)};this.pop+=t;for(const h of this.cast){if(a&&(h.p.pose=o===h.id?"wave":al[h.id]),this.shown&&!this.shown.has(h.id)){h.p.root.visible=h.tag.visible=!1;continue}if(l(h.p,95),h.tag.visible=h.p.root.visible&&!(a&&o===h.id)&&h.p!==this.hero&&!(this.shown&&innerWidth<innerHeight),this.shown){const u=h.p===this.hero?Math.exp(-this.pop*5)*Math.cos(this.pop*15):0;h.p.root.scale.set(Hi*(1+u*.22),Hi*(1-u*.2),Hi*(1+u*.22))}}let c=0;for(const h of this.crew){if(h.joined){const u=Math.floor(c/2)+1,f=c%2?1:-1;c++;const d=1.5+u*3.2,p=f*(2.9+u*.65),v=i.x-Math.sin(r)*d+Math.cos(r)*p,m=i.z-Math.cos(r)*d-Math.sin(r)*p,g=Math.hypot(v-h.pos.x,m-h.pos.z),_=1-Math.exp(-(g>30?6:3.4)*t),w=h.pos.x,M=h.pos.z;h.pos.x+=(v-h.pos.x)*_,h.pos.z+=(m-h.pos.z)*_;const T=Math.max(.1,de(h.pos.x,h.pos.z))+.62+Math.sin(e*2.6+c)*.1;h.pos.y+=(T-h.pos.y)*(1-Math.exp(-9*t));const E=Math.hypot(h.pos.x-w,h.pos.z-M)/Math.max(t,.001),x=E>2?Math.atan2(h.pos.x-w,h.pos.z-M):r,S=h.p.root.rotation,P=Math.atan2(Math.sin(x-S.y),Math.cos(x-S.y));S.y+=P*(1-Math.exp(-6*t)),S.z=-P*.4,h.board.position.set(h.pos.x,h.pos.y-.1,h.pos.z),h.board.rotation.set(0,S.y,S.z)}l(h.p,95),h.board.visible=h.joined&&h.p.root.visible}for(const h of this.walkers){h.u+=h.v*t/Zn,(h.u>.96||h.u<.05)&&(h.v*=-1);const u=ye(h.u,h.off);h.p.root.position.set(u.x,de(u.x,u.z),u.z),h.p.root.rotation.y=u.dir+(h.v<0?Math.PI:0),l(h.p,70),or.some(f=>f.type==="station"&&Math.hypot(f.x-u.x,f.z-u.z)<9)&&(h.p.root.visible=!1)}}}const Sr=Zf[0],Nr={uLow:{value:new Lt(Sr.low)},uMid:{value:new Lt(Sr.mid)},uTop:{value:new Lt(Sr.top)},uSunCol:{value:new Lt(Sr.sun)},uDisc:{value:1},uStars:{value:Sr.stars},uR:{value:.165},uSun:{value:new C(...a1).normalize()},uTime:cn.uTime},Jf=`
uniform vec3 uLow,uMid,uTop,uSunCol,uSun; uniform float uDisc,uStars,uTime,uR;
vec3 skyBase(vec3 d){ float y=max(d.y,0.);
  vec3 c=mix(uLow,uMid,smoothstep(.0,.26,y)); c=mix(c,uTop,smoothstep(.2,.72,y));
  float a=distance(d,uSun); return c+uLow*exp(-a*2.6)*.55*uDisc; }`;function wu(){const s=new _n({side:yn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:Nr,vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Fc+Jf+`
      varying vec3 vDir;
      float fbm(vec2 p){ return vn(p)*.5+vn(p*2.1+3.)*.28+vn(p*4.3+7.)*.15+vn(p*8.7)*.07; }
      void main(){
        vec3 d=normalize(vDir); vec3 col=skyBase(d);
        vec2 sp=d.xz/(abs(d.y)+.25)*70.; vec2 id=floor(sp); float s=h21(id);
        float tw=.6+.4*sin(uTime*2.+s*60.);
        col+=vec3(1.)*step(.985,s)*smoothstep(.35,.0,length(fract(sp)-.5))*uStars*tw*smoothstep(.12,.5,d.y)*1.6;
        float a=distance(d,uSun),r=uR,fw=fwidth(a)+.0005,k=(d.y-uSun.y)/r;
        float disc=1.-smoothstep(r-fw*1.5,r+fw,a);
        float cut=k<.12?smoothstep(0.,.05,abs(fract(k*4.6)-.5)-(.03+(.12-k)*.17)):1.;
        vec3 sun=mix(vec3(1.35,.1,.42),vec3(1.7,1.,.26),smoothstep(-.85,.75,k));
        col=mix(col,sun,disc*cut*uDisc);
        // İnce, uzun bulutlar
        vec2 cp=vec2(atan(d.x,d.z)*3.2+uTime*.004,d.y*15.); float cl=smoothstep(.5,.78,fbm(cp))*smoothstep(.03,.12,d.y)*smoothstep(.62,.28,d.y);
        col=mix(col,mix(uMid*.55,uLow*1.25,smoothstep(.8,.1,a)),cl*.62);
        // Körfezin karşısındaki dağlar: iki kat, uzaktaki daha soluk
        float az=atan(d.x,d.z);
        for(int i=0;i<2;i++){ float k=float(i); vec2 q=vec2(az*(5.+k*3.)+k*17.,1.);
          float ridge=(.028+.058*vn(q)+.022*vn(q*3.1)+.007*vn(q*9.))*(1.-k*.42);
          float hill=1.-smoothstep(ridge-fwidth(d.y),ridge+fwidth(d.y),d.y);
          col=mix(col,mix(uTop*.8,uLow*.62,.55-k*.3+.35*smoothstep(ridge,0.,d.y)),hill); }
        gl_FragColor=vec4(col,1.);
      }`}),t=new te(new Te(1100,64,32),s);return t.frustumCulled=!1,t.renderOrder=-10,t}function c1(){const s=new _n({uniforms:{...Nr,uHeight:cn.uHeight,uSize:cn.uSize,uPulse:cn.uPulse},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:Fc+Jf+`
      varying vec3 vW; uniform sampler2D uHeight; uniform float uSize;
      vec3 nrm(vec2 p,float k){ float e=.35; float t=uTime;
        #define H(q) (vn(q*.32+t*.35)*1.1+vn(q*.9-t*.5)*.45+vn(q*2.3+t*.8)*.16)
        float h=H(p); return normalize(vec3((h-H(p+vec2(e,0.)))*k,1.,(h-H(p+vec2(0.,e)))*k)); }
      void main(){
        vec3 v=normalize(cameraPosition-vW); float dist=distance(cameraPosition,vW);
        vec3 n=nrm(vW.xz,.75/(1.+dist*.006));
        vec3 r=reflect(-v,n); r.y=abs(r.y);
        float f=.08+.92*pow(1.-max(dot(n,v),0.),4.);
        vec3 deep=mix(vec3(.02,.05,.14),uTop*.35,.4);
        vec3 col=mix(deep,skyBase(r)*.92,f);
        float sp=pow(max(dot(r,uSun),0.),90.); float wide=pow(max(dot(normalize(vec3(r.x,uSun.y,r.z)),uSun),0.),60.);
        col+=mix(vec3(1.,.35,.45),uSunCol,.5)*(sp*1.5+wide*.2*smoothstep(.45,.8,vn(vW.xz*1.4+uTime)))*(uDisc+.25);
        vec2 uv=vW.xz/uSize+.5; float h=-9.; if(uv.x>0.&&uv.y>0.&&uv.x<1.&&uv.y<1.) h=texture2D(uHeight,uv).r;
        float w=vn(vW.xz*.5+uTime*.4)*.5;
        col=mix(col,vec3(.1,.55,.62)*(.5+.5*uDisc),smoothstep(-5.,0.,h)*.5);
        col=mix(col,vec3(1.,.82,.8),smoothstep(-.75,-.2,h+w+sin(uTime*.9+vW.x*.1)*.16)*.8);
        float haze=1.-exp(-pow(dist*.0023,2.)); vec3 hd=normalize(vec3(-v.x,.012,-v.z));
        gl_FragColor=vec4(mix(col,skyBase(hd),haze),1.);
      }`});return new te(new nn(2400,2400).rotateX(-Math.PI/2),s)}const Eu='900 200px "Unbounded Variable", sans-serif',ol=.135,ll=.032;class h1{mesh=new te(new nn(1,1),new Ge({transparent:!0,depthWrite:!1,fog:!1,color:new Lt(1.3,1.2,1.06)}));center=.5;tall;ratio=1;draw(t){this.tall=t;const e=document.createElement("canvas"),n=e.getContext("2d");e.width=2600,n.font=Eu,n.letterSpacing="-8px";const i=["ERHAN","KÜLEKCİ"],r=i.map(o=>n.measureText(o).width);if(t){const o=e.width/Math.max(...r);e.height=200*o*2.05,i.forEach((l,c)=>this.word(n,l,0,200*o*(.93+c*.98),c?o:e.width/r[0],c?1:o/(e.width/r[0]))),this.center=.5}else{const o=1-ll*2,l=e.width*(1-ol/o)/(r[0]+r[1]);e.height=200*l*1.12,this.word(n,i[0],0,200*l*.98,l,1),this.word(n,i[1],r[0]*l+e.width*(ol/o),200*l*.98,l,1),this.center=ll+r[0]*l/e.width*o+ol/2}this.ratio=e.height/e.width;const a=new ti(e);a.colorSpace=ke,a.anisotropy=8,this.mesh.material.map?.dispose(),this.mesh.material.map=a,this.mesh.material.needsUpdate=!0}word(t,e,n,i,r,a){t.save(),t.translate(n,i),t.scale(r,r*a),t.font=Eu,t.letterSpacing="-8px",t.fillStyle="#fff",t.fillText(e,0,0),t.restore()}place(t,e,n,i){const r=t.aspect<1;this.tall!==r&&this.draw(r);const a=2*e*Math.tan(t.fov*Math.PI/360),o=a*t.aspect,l=o*(1-ll*2),c=l*this.ratio;this.mesh.scale.set(l,c,1),this.mesh.position.set((.5-this.center)*o,a/2-n*a-c/2-(1-i)*a*.12,-e),this.mesh.material.opacity=i,this.mesh.visible=!0}}const Ws="#cdb08a",cl="#2a2420",u1="#3a312b",Tu="#e2cfb2";class f1{root=new Yt;body=new Yt;head=new Yt;tail=new Yt;legs=[];t=0;run=0;sit=0;constructor(){const t=new St;t.caps(.3,.75,Ws,0,0,0,{rx:Math.PI/2}).add(new St().ball(.34,Ws).geometry().scale(1,1.05,1.1),"",0,.02,.36).add(new St().ball(.26,Tu).geometry().scale(1,.7,1.6),"",0,-.14,.1),t.caps(.21,.28,Ws,0,.24,.6,{rx:-.75}),this.body.add(t.mesh()),this.body.position.y=.92,this.root.add(this.body);const e=new St;e.add(new St().ball(.22,Ws).geometry().scale(1,.95,1.08),"",0,0,0),e.add(new St().caps(.1,.2,cl,0,0,0,{rx:Math.PI/2}).geometry().scale(1,.82,1),"",0,-.07,.27).ball(.042,"#141010",0,-.03,.43).box(.1,.012,.012,"#141010",0,-.135,.33),e.add(new St().ball(.16,cl).geometry().scale(1,.75,.9),"",0,-.02,.12);for(const i of[-1,1])e.add(new St().ball(.09,u1).geometry().scale(.5,1.25,.9),"",i*.2,.03,.02,{rz:i*.25}),e.ball(.024,"#120d0b",i*.085,.06,.17);this.head.add(e.mesh()),this.head.position.set(0,.42,.78),this.body.add(this.head);const n=new St().torus(.14,.055,Ws,0,.12,0,{ry:Math.PI/2},Math.PI*1.4).ball(.07,cl,0,.26,-.02);this.tail.add(n.mesh()),this.tail.position.set(0,.12,-.5),this.body.add(this.tail);for(const[i,r]of[[-.16,.42],[.16,.42],[-.17,-.38],[.17,-.38]]){const a=new Yt;a.position.set(i,.82,r),a.add(new St().caps(.075,.5,Ws,0,-.38,0).ball(.08,Tu,0,-.72,.03).mesh()),this.root.add(a),this.legs.push(a)}this.root.traverse(i=>i.castShadow=!0)}update(t){this.t+=t*(4+this.run*9);const e=this.run,n=this.sit,i=this.t;this.legs.forEach((r,a)=>{const o=a<2,l=(a===0||a===3?0:Math.PI)+(o?0:.4);r.rotation.x=Math.sin(i+l)*.75*e+(o?0:-1.3)*n,r.position.y=.82-(o?0:.3)*n}),this.body.position.y=.92+Math.abs(Math.sin(i))*.06*e-.2*n,this.body.rotation.x=-.45*n+Math.sin(i*2)*.03*e,this.head.rotation.x=.35*n+Math.sin(i*2)*.05*e,this.head.rotation.y=Math.sin(this.t*.13)*.3*(1-e),this.tail.rotation.z=Math.sin(this.t*(1.5+e))*.35}}const br=5.6,wi=Ki-1.4,Tn=3.6,tn=7,Le=3.2,Xs=2.35,Fi=1.9,oo=wi-tn-.15,Au=26,d1=13,p1=(s,t)=>Math.abs(s-_e)<Tn&&Math.abs(t)>wi&&Math.abs(t)<Rn+1.5,m1=[[_e,-oo],[_e+1,1],[_e+7,7],[_e+20,10],[_e+34,3],[_e+38,-10],[_e+30,-21],[_e+16,-20],[_e+7,-11],[_e+1.5,-1],[_e,oo]],Ru=s=>new Pc(m1.map(([t,e])=>{const n=Ye(t,e*-s);return new C(n.x,0,n.z)}),!1,"centripetal",.5),Cu={[-1]:Ru(-1),1:Ru(1)},lc=Math.atan2(Yi.x,Yi.z),za=s=>Math.atan2(Math.sin(s),Math.cos(s)),Pu=s=>lc+Math.round((s-lc)/Math.PI)*Math.PI,g1=s=>s*s*s*(s*(s*6-15)+10);function x1(s,t,e,n,i,r){const a=document.createElement("canvas");a.width=t,a.height=e;const o=a.getContext("2d");o.fillStyle=n,o.fillRect(0,0,t,e),o.fillStyle=i,o.font=`800 ${r}px "Unbounded", system-ui, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(s,t/2,e/2+2);const l=new ti(a);return l.colorSpace=ke,l.anisotropy=4,l}function v1(){const s=document.createElement("canvas");s.width=120,s.height=80;const t=s.getContext("2d");t.fillStyle="#d52b1e",t.fillRect(0,0,120,80),t.fillStyle="#fff",t.beginPath(),t.arc(45,40,20,0,7),t.fill(),t.fillStyle="#d52b1e",t.beginPath(),t.arc(50,40,16,0,7),t.fill(),t.fillStyle="#fff",t.beginPath();for(let i=0;i<10;i++){const r=i%2?4:10,a=-Math.PI/2+i*Math.PI/5;t.lineTo(70+Math.cos(a)*r,40+Math.sin(a)*r)}t.fill();const e=new ti(s);return e.colorSpace=ke,new te(new nn(1.5,1,8,1),new Ge({map:e,side:en,fog:!0}))}class _1{root=new Yt;wings=[];phase=Math.random()*6;target=null;pos=new C;vel=new C;constructor(){const t=new St;t.caps(.16,.42,"#f7f4ee",0,0,0,{rx:Math.PI/2}).ball(.14,"#f7f4ee",0,.06,.36).cone(.05,.16,"#f5b83d",0,.02,.5,8,{rx:Math.PI/2}).box(.24,.04,.22,"#9aa3ad",0,0,-.36),t.ball(.025,"#161a24",.08,.1,.44).ball(.025,"#161a24",-.08,.1,.44),this.root.add(t.mesh());for(const e of[-1,1]){const n=new Yt,i=new St;i.box(.95,.04,.34,"#f7f4ee",e*.47,0,0).box(.32,.045,.3,"#5b6270",e*1.05,0,-.02),n.add(i.mesh()),n.position.set(e*.1,.04,0),this.root.add(n),this.wings.push(n)}this.root.scale.setScalar(.72)}flap(t,e){const n=Math.sin(t*e+this.phase)*.55;this.wings[0].rotation.z=-n,this.wings[1].rotation.z=n}}let hl=null;function M1(){if(hl)return hl;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.55,"#aaa"),e.addColorStop(1,"#000"),t.fillStyle=e,t.fillRect(0,0,64,64),hl=new ti(s)}class Lu{mesh;p=[];next=0;m=new ae;q=new Hn;constructor(t,e,n,i,r){this.mesh=new ci(e,new Ge({color:n,transparent:!0,opacity:i,depthWrite:!1,fog:!0,alphaMap:r?M1():null}),t),this.mesh.instanceMatrix.setUsage($u),this.mesh.frustumCulled=!1;for(let a=0;a<t;a++)this.p.push({pos:new C,vel:new C,life:0,max:1,size:1,grow:1}),this.mesh.setMatrixAt(a,new ae().makeScale(0,0,0));r&&this.q.setFromAxisAngle(new C(1,0,0),-Math.PI/2)}emit(t,e,n,i,r,a,o,l,c){const h=this.p[this.next++%this.p.length];h.pos.set(t,e,n),h.vel.set(i,r,a),h.life=h.max=o,h.size=l,h.grow=c}update(t){const e=new C;this.p.forEach((n,i)=>{if(n.life<=0)return;n.life-=t,n.pos.addScaledVector(n.vel,t),n.vel.multiplyScalar(Math.exp(-t*.8));const r=1-n.life/n.max,a=n.life<=0?0:(n.size+n.grow*r)*Math.min(1,(1-r)*3);e.setScalar(a),this.m.compose(n.pos,this.q,e),this.mesh.setMatrixAt(i,this.m)}),this.mesh.instanceMatrix.needsUpdate=!0}}class Iu{root=new Yt;t=-1;from=new C;dir=new C;constructor(){const t=new St;t.caps(.32,1.5,"#6f8796",0,0,0,{rx:Math.PI/2}).cone(.1,.5,"#6f8796",0,.02,1.05,8,{rx:Math.PI/2}).ball(.24,"#dfe6ea",0,-.12,.2),t.box(.08,.42,.36,"#5b7280",0,.36,-.1,{rx:-.5}).box(.8,.06,.3,"#5b7280",0,0,-1.05),t.ball(.045,"#161a24",.2,.1,.7).ball(.045,"#161a24",-.2,.1,.7),this.root.add(t.mesh()),this.root.visible=!1}}class y1{root=new Yt;hull=new Yt;side=Yr;phase="docked";loaded=!1;t=0;dur=Au;bob=0;yaw=lc;flip=0;pos=new C;ramps=[];gulls=[];simits=[];wake=new Lu(90,new Tc(1,14),"#ffffff",.6,!0);smoke=new Lu(60,new Te(.5,10,8),"#e6e0da",.32,!1);emitT=0;dolphins=[new Iu,new Iu];dolphinT=3;caught=0;thrown=0;events=[];constructor(){const t=new St,e=new St;t.add(new Ke(Le*2,1.5,tn*2-1.2),"#f4efe6",0,-1.55,0);for(const a of[-1,1])t.add(new Ke(Le*2-.6,1.5,1.2),"#f4efe6",0,-1.55,a*(tn-.9));t.box(Le*2+.06,.32,tn*2-.4,"#174f5a",0,-.62,0).box(Le*2+.04,.45,tn*2-1.4,"#c8553d",0,-2.05,0),t.box(Le*2-.3,.14,tn*2-.6,"#3a3f48",0,-.16,0);for(const a of[-Xs,Xs])t.box(.09,.02,tn*2-1.4,"#f5b83d",a,-.02,0);for(let a=-tn+1.2;a<tn-1;a+=1.6)t.box(.08,.02,.7,"#efe3cf",0,-.02,a);for(const a of[-1,1]){t.box(.24,1,tn*2-1.2,"#f4efe6",a*(Le-.12),-.1,0).box(.3,.1,tn*2-1.2,"#174f5a",a*(Le-.12),.9,0);for(const o of[-3.6,3.6])t.add(new ms(.32,.09,8,16,Math.PI),"#d52b1e",a*(Le+.02),.42,o,{ry:Math.PI/2}),t.add(new ms(.32,.09,8,16,Math.PI),"#ffffff",a*(Le+.02),.42,o,{ry:Math.PI/2,rx:Math.PI})}const n=3.1;for(const a of[-1,1])for(const o of[-2.6,2.6])t.box(.3,n+.2,.3,"#f4efe6",a*(Le-.25),-.1,o);t.box(Le*2,.25,6.4,"#f4efe6",0,n,0).box(Le*2+.06,.12,6.5,"#174f5a",0,n+.24,0),t.box(Le*2-1.2,1.6,4.6,"#f4efe6",0,n+.25,0);for(const a of[-1,1])for(let o=-1.7;o<=1.8;o+=.85)t.box(.04,.6,.55,"#2a4a5e",a*(Le-.6),n+.95,o),e.box(.02,.5,.45,"#ffcf7a",a*(Le-.62),n+1,o);t.box(2.2,1.2,1.8,"#f4efe6",0,n+1.85,0).box(2.3,.45,1.9,"#2a4a5e",0,n+2.45,0).box(2.5,.14,2.1,"#c8553d",0,n+3.05,0);for(const a of[-1.7,1.7])t.cyl(.32,.38,1.5,"#c8553d",0,n+1.85,a,14).cyl(.4,.4,.22,"#161a24",0,n+3.35,a,14).cyl(.36,.36,.2,"#f4efe6",0,n+2.7,a,14);for(const a of[-1,1])t.box(.06,.06,6.2,"#efe3cf",a*(Le-.1),n+1.1,0).box(.06,.06,6.2,"#efe3cf",a*(Le-.1),n+.7,0);t.cyl(.35,.35,.06,"#9a7656",1.9,n+.95,2.9,14).cyl(.05,.05,.7,"#20232b",1.9,n+.25,2.9,8);for(const a of[0,2.1,4.2])t.cyl(.045,.06,.14,"#b5432a",1.9+Math.cos(a)*.18,n+1.01,2.9+Math.sin(a)*.18,8);t.ball(.09,"#efe3cf",1.7,n+1.05,2.75);for(const a of[-1,1])e.ball(.14,a>0?"#7cf2a0":"#ff7a6a",Le-.3,n+.7,a*3.1),e.ball(.14,a>0?"#ff7a6a":"#7cf2a0",-Le+.3,n+.7,a*3.1);const i=t.mesh();i.castShadow=!0,this.hull.add(i,e.neon(2));const r=x1("YİĞİDO · ESKİŞEHİR ⇄ ANKARA",1024,96,"#f4efe6","#174f5a",52);for(const a of[-1,1]){const o=new te(new nn(10,.94),new Ge({map:r,fog:!0}));o.position.set(a*(Le+.012),-1.25,0),o.rotation.y=a*Math.PI/2,this.hull.add(o)}for(const a of[-1,1]){const o=new St().cyl(.04,.04,2.2,"#efe3cf",0,0,0,6).mesh();o.position.set(0,n+.3,a*3.1);const l=v1();l.position.set(.78,1.7,0),o.add(l),this.hull.add(o)}for(const a of[-1,1]){const o=new Yt,l=new St;l.box(Xs*2+.6,.12,Fi,"#5b6270",0,-.06,Fi/2);for(let c=.25;c<Fi;c+=.35)l.box(Xs*2+.6,.03,.06,"#9aa3ad",0,.01,c);l.box(.1,.4,Fi,"#f5b83d",Xs+.35,0,Fi/2).box(.1,.4,Fi,"#f5b83d",-Xs-.35,0,Fi/2),o.add(l.mesh()),o.position.set(0,-.09,a*(tn-.3)),o.rotation.y=a>0?0:Math.PI,this.hull.add(o),this.ramps.push(o)}this.root.add(this.hull),this.pose(),this.setRamps(1);for(let a=0;a<6;a++){const o=new _1;o.root.visible=!1,this.gulls.push(o)}this.pose()}extras(){const t=new Yt;return t.add(this.wake.mesh,this.smoke.mesh),this.gulls.forEach(e=>t.add(e.root)),this.dolphins.forEach(e=>t.add(e.root)),t}pose(){if(this.phase==="docked"){const t=Ye(_e,this.side*oo);this.pos.set(t.x,0,t.z),this.yaw=Pu(this.yaw)}this.root.position.set(this.pos.x,xn+this.bob,this.pos.z),this.root.rotation.y=this.yaw}get moving(){return this.phase!=="docked"}get sailing(){return this.phase==="sailing"}get deckY(){return xn+this.bob}toLocal(t,e){const n=t-this.pos.x,i=e-this.pos.z,r=Math.sin(this.yaw),a=Math.cos(this.yaw);return{x:n*a-i*r,z:n*r+i*a}}toWorld(t,e){const n=Math.sin(this.yaw),i=Math.cos(this.yaw);return{x:this.pos.x+t*i+e*n,z:this.pos.z-t*n+e*i}}get pierEnd(){const t=Ye(_e,this.side*Rn);return Math.sign(this.toLocal(t.x,t.z).z)||1}onDeck(t,e){const n=this.toLocal(t,e),i=this.phase==="docked"&&Math.sign(n.z)===this.pierEnd?Fi:0;return Math.abs(n.x)<Le-.2&&Math.abs(n.z)<tn-.2+i}clamp(t,e,n){const i=this.toLocal(t,e),r=Le-.35-n,a=tn-.5-n,o=this.phase==="docked"&&this.pierEnd<0?-1/0:-a,l=this.phase==="docked"&&this.pierEnd>0?1/0:a;return Math.abs(i.x)<=r&&i.z>=o&&i.z<=l?null:this.toWorld(Math.max(-r,Math.min(r,i.x)),Math.max(o,Math.min(l,i.z)))}setRamps(t){const e=this.pierEnd;this.ramps.forEach((n,i)=>n.rotation.x=(i===0?-1:1)===e?-(1-t)*1.25:-1.25)}at(t){return this.phase==="docked"&&this.side===t}depart(t){return this.phase!=="docked"?!1:(this.loaded=t,this.phase="leaving",this.t=0,this.dur=t?Au:d1,this.caught=this.thrown=0,this.events.push("depart"),!0)}lastThrow=-9;throwSimit(t,e,n){if(this.phase!=="sailing"||n-this.lastThrow<.45||this.simits.filter(h=>h.life>0).length>3)return!1;this.lastThrow=n;const i=new te(new ms(.2,.08,8,16),new Gn({color:"#c98a3e",roughness:.7}));i.position.copy(t),this.root.parent?.add(i);let r=null,a=1/0;for(const h of this.gulls){if(h.target||!h.root.visible)continue;const u=h.pos.x-t.x,f=h.pos.z-t.z,d=Math.abs(za(Math.atan2(u,f)-e)),p=Math.hypot(u,f);d<1.1&&p<26&&p<a&&(a=p,r=h)}const o=.9,l=r?new C((r.pos.x-t.x)/o,(r.pos.y-t.y)/o+7*o,(r.pos.z-t.z)/o):new C(Math.sin(e)*7,8.5,Math.cos(e)*7),c={mesh:i,pos:t.clone(),vel:l,life:4,caught:!1};if(this.simits.push(c),this.thrown++,r)r.target=c;else{let h=null,u=1/0;for(const f of this.gulls)if(!f.target&&f.root.visible){const d=f.pos.distanceTo(t);d<u&&(u=d,h=f)}h&&u<14&&(h.target=c)}return!0}update(t,e){this.events.length=0,this.bob=Math.sin(e*1.3)*.06;const n=this.yaw,i=this.pos.clone();if(this.phase==="leaving"){if(this.t+=t,this.setRamps(1-Math.min(1,this.t/1.6)),this.t>=2.2){this.phase="sailing",this.t=0;const a=Cu[this.side].getTangentAt(.001);this.flip=Math.abs(za(Math.atan2(a.x,a.z)-this.yaw))>Math.PI/2?Math.PI:0}}else if(this.phase==="sailing"){this.t+=t;const a=g1(Math.min(1,this.t/this.dur)),o=Cu[this.side],l=o.getPointAt(a),c=o.getTangentAt(Math.min(.999,Math.max(.001,a)));this.pos.set(l.x,0,l.z);const h=Math.atan2(c.x,c.z)+this.flip;this.yaw=n+za(h-n)*Math.min(1,t*3),this.t>=this.dur&&(this.side=this.side===-1?1:-1,this.phase="arriving",this.t=0,this.pos.copy(i))}else if(this.phase==="arriving"){this.t+=t;const a=Ye(_e,this.side*oo),o=Math.min(1,this.t/1.2);this.pos.x+=(a.x-this.pos.x)*Math.min(1,t*5),this.pos.z+=(a.z-this.pos.z)*Math.min(1,t*5),this.yaw+=za(Pu(this.yaw)-this.yaw)*Math.min(1,t*5),this.setRamps(o),this.t>=1.4&&(this.phase="docked",this.events.push("arrive"))}this.phase==="docked"&&(this.pos.y=0),this.pose(),this.root.rotation.z=Math.sin(e*.9)*(this.sailing?.018:.008),this.root.rotation.x=Math.sin(e*.7+1)*(this.sailing?.012:.005);const r=this.pos.distanceTo(i)/Math.max(t,1e-4);if(this.emitT+=t,this.emitT>.07){if(this.emitT=0,r>.5){const a=(this.pos.x-i.x)/(r*t),o=(this.pos.z-i.z)/(r*t),l=(Math.random()-.5)*4;this.wake.emit(this.pos.x-a*tn+o*l,.12,this.pos.z-o*tn-a*l,-a*1.5+(Math.random()-.5),0,-o*1.5+(Math.random()-.5),2.8,.4,1.5)}if(r>.5)for(const a of[-1,1]){const o=this.toWorld(a*Le,(Math.random()-.5)*tn);this.wake.emit(o.x,.12,o.z,0,0,0,1.3,.25,.8)}if(this.phase!=="docked"||Math.random()<.06)for(const a of[-1.7,1.7]){const o=this.toWorld(0,a);Math.random()<.5&&this.smoke.emit(o.x,xn+3.1+3.5,o.z,(Math.random()-.5)*.4+.5,1.6,(Math.random()-.5)*.4,2.2,.22,.75)}}return this.wake.update(t),this.smoke.update(t),this.updateGulls(t,e),this.updateSimits(t),this.updateDolphins(t,i),{prev:i,prevYaw:n}}updateGulls(t,e){const n=this.phase!=="docked"||this.gulls.some(i=>i.root.visible&&i.pos.y>0);this.gulls.forEach((i,r)=>{if(!n){i.root.visible=!1;return}i.root.visible||(i.root.visible=!0,i.pos.set(this.pos.x+(Math.random()-.5)*30,14+r,this.pos.z+(Math.random()-.5)*30));let a,o,l;if(i.target&&i.target.life>0&&!i.target.caught)a=i.target.pos.x,o=i.target.pos.y,l=i.target.pos.z,i.pos.distanceTo(i.target.pos)<1.7&&(i.target.caught=!0,i.target.life=0,this.caught++,this.events.push("catch"),i.target=null);else{i.target=null;const u=e*(.5+r*.07)+r*1.3,f=6+r%3*2.5,d=this.toWorld(Math.cos(u)*f,Math.sin(u)*f-3);a=d.x,o=xn+9+Math.sin(e*.8+r)*1.5+r%3*1.6,l=d.z,this.phase==="docked"&&(o=30,a=i.pos.x+20),Math.random()<t*.05&&this.events.push("gull")}const c=new C(a-i.pos.x,o-i.pos.y,l-i.pos.z),h=i.target?20:9;c.length()>h&&c.setLength(h),i.vel.lerp(c,Math.min(1,t*(i.target?6:1.6))),i.pos.addScaledVector(i.vel,t),this.phase==="docked"&&i.pos.y>28&&(i.root.visible=!1,i.pos.y=0),i.root.position.copy(i.pos),i.root.rotation.y=Math.atan2(i.vel.x,i.vel.z),i.root.rotation.z=-Math.max(-.6,Math.min(.6,i.vel.x*.04)),i.root.rotation.x=Math.max(-.6,Math.min(.6,-i.vel.y*.06)),i.flap(e,i.target?22:9)})}updateDolphins(t,e){if(this.dolphinT-=t,this.sailing&&this.dolphinT<=0){this.dolphinT=3+Math.random()*3;const n=new C(this.pos.x-e.x,0,this.pos.z-e.z);if(n.lengthSq()>1e-6){n.normalize();const i=Math.random()<.5?-1:1;this.dolphins.forEach((r,a)=>{const o=9+a*2.2,l=4-a*2.5;r.from.set(this.pos.x+n.z*i*o+n.x*l,0,this.pos.z-n.x*i*o+n.z*l),r.dir.copy(n),r.t=-a*.25}),this.events.push("dolphin")}}for(const n of this.dolphins){if(n.t<-.9){n.root.visible=!1;continue}if(n.t+=t,n.t<0){n.root.visible=!1;continue}const i=1.25,r=n.t/i;if(r>1){n.root.visible=!1,n.t-t<=i&&this.wake.emit(n.root.position.x,.12,n.root.position.z,0,0,0,1.2,.4,1.4),n.t=-1;continue}n.t-t<=0&&this.wake.emit(n.from.x,.12,n.from.z,0,0,0,1.2,.4,1.4);const a=7*r,o=2.6*4*r*(1-r)-.4;n.root.visible=!0,n.root.position.set(n.from.x+n.dir.x*a,o,n.from.z+n.dir.z*a),n.root.rotation.set(-Math.atan2(2.6*4*(1-2*r)/i,7/i),Math.atan2(n.dir.x,n.dir.z),0,"YXZ")}}updateSimits(t){for(const e of this.simits)e.life<=0||(e.life-=t,e.vel.y-=14*t,e.pos.addScaledVector(e.vel,t),e.mesh.position.copy(e.pos),e.mesh.rotation.x+=t*9,e.pos.y<.1&&(e.life=0,this.events.push("splash"),this.wake.emit(e.pos.x,.12,e.pos.z,0,0,0,1,.3,1.5)));for(const e of this.simits)e.life<=0&&e.mesh.parent&&(e.mesh.parent.remove(e.mesh),e.mesh.geometry.dispose());this.simits=this.simits.filter(e=>e.mesh.parent)}}const Dt=new y1;function ul(s,t){let e=qr(s,t);const{a:n,l:i}=fi(s,t);return p1(n,i)&&(e=Math.max(e,xn)),Math.abs(s-Dt.pos.x)<12&&Math.abs(t-Dt.pos.z)<12&&Dt.onDeck(s,t)&&(e=Math.max(e,Dt.deckY)),e}function S1(s,t){const{a:e,l:n}=fi(s,t);return Math.abs(e-_e)<Tn+4&&Math.abs(n)>wi-3&&Math.abs(n)<Rn+22?n<0?-1:1:0}const Du=s=>Ye(_e,s*(wi+1));function b1(){const s=new Yt,t=new St,e=(d,p)=>{const v=he.getPointAt(d),m=he.getPointAt(p),g=Math.hypot(m.x-v.x,m.z-v.z),_=Math.atan2(m.x-v.x,m.z-v.z),w=Math.atan2(m.y-v.y,g),M=(v.x+m.x)/2,T=(v.y+m.y)/2,E=(v.z+m.z)/2,x=(S,P,A,D,N,I)=>{const F=new Ke(S,P,A).translate(N,I,0).rotateX(-w).rotateY(_);t.add(F,D,M,T,E)};x(br*2,.7,g+.08,"#3a3f48",0,-.4),x(br*2+.4,.3,g+.08,"#c8553d",0,-.85);for(const S of[-1,1])x(.45,.55,g+.08,"#d9d2c6",S*(br-.25),.27),x(.14,.14,g+.08,"#c8553d",S*(br-.2),1),x(.08,.5,.08,"#c8553d",S*(br-.2),.75);x(.12,.02,g*.5,"#efe3cf",0,.01)},n=.0018;for(let d=An.ua;d<An.ub;d+=n)e(d,Math.min(An.ub,d+n+2e-4));const i=[];for(let d=An.ua;d<An.ub;d+=5e-4){const p=he.getPointAt(d),v=Math.abs(fi(p.x,p.z).l);if(i.length===0&&v<Ki+2&&i.push(d),i.length===1&&d>i[0]+.01&&v>Ki+2){i.push(d);break}}const r=ao.y+15,a=[],o=new St;for(const d of i){const p=he.getPointAt(d),v=he.getTangentAt(d),m=v.z,g=-v.x,_=Math.hypot(m,g),w=m/_,M=g/_;for(const E of[-1,1])t.box(1.3,r+7,1.3,"#c8553d",p.x+w*E*6.6,-7,p.z+M*E*6.6),o.ball(.3,"#ff6a5a",p.x+w*E*6.6,r+.4,p.z+M*E*6.6);const T=(E,x)=>t.add(new Ke(14.5,x,1.1).rotateY(Math.atan2(w,M)-Math.PI/2),"#c8553d",p.x,E,p.z);T(p.y-1.4,1.1),T(r-5,1.2),T(r-.6,1.4),a.push({x:p.x,z:p.z,px:w,pz:M})}if(a.length===2)for(const d of[-1,1]){const p={x:a[0].x+a[0].px*d*6.6,z:a[0].z+a[0].pz*d*6.6},v={x:a[1].x+a[1].px*d*6.6,z:a[1].z+a[1].pz*d*6.6},m=22;let g=null;for(let _=0;_<=m;_++){const w=_/m,M=p.x+(v.x-p.x)*w,T=p.z+(v.z-p.z)*w,E=r-40*w*(1-w);if(g){const P=Math.hypot(M-g.x,E-g.y,T-g.z),A=new Ke(.16,.16,P).rotateX(-Math.atan2(E-g.y,Math.hypot(M-g.x,T-g.z))).rotateY(Math.atan2(M-g.x,T-g.z));t.add(A,"#efe3cf",(M+g.x)/2,(E+g.y)/2,(T+g.z)/2)}const x=qr(M-a[0].px*d*1.6,T-a[0].pz*d*1.6),S=Number.isFinite(x)?x:ao.y;_>0&&_<m&&E-S>1.3&&t.box(.06,E-S-1,.06,"#efe3cf",M,S+1,T),_%2===0&&o.ball(.18,"#ffd9a0",M,E+.2,T),g={x:M,y:E,z:T}}}const l=Math.atan2(Yi.x,Yi.z);for(const d of[-1,1]){const p=Ye(_e,d*(Rn+1.5)),v=Ye(_e,d*wi),m=Rn+1.5-wi;t.add(new Ke(Tn*2,.4,m).rotateY(l),"#9a7656",(p.x+v.x)/2,xn-.4,(p.z+v.z)/2);for(let N=.5;N<m;N+=1.1){const I=Ye(_e-Tn,d*(Rn+1.5-N)),F=Ye(_e+Tn,d*(Rn+1.5-N));t.add(new Ke(.05,.02,Tn*2-.2).rotateY(l+Math.PI/2),"#7a5b42",(I.x+F.x)/2,xn+.001,(I.z+F.z)/2)}for(let N=1;N<m;N+=2.5)for(const I of[-1,1]){const F=Ye(_e+I*(Tn-.3),d*(Rn-N));t.cyl(.2,.2,9.2,"#6e5340",F.x,-8,F.z,8)}for(const N of[-1,1]){const I=Ye(_e+N*(Tn+.1),d*(wi+.4));t.cyl(.35,.35,1.4,"#161a24",I.x,xn-1.2,I.z,12)}const g=Ye(_e+Tn+2.2,d*(Rn+3)),_=fl(g.x,g.z);t.box(2.2,2.4,2,"#f4efe6",g.x,_,g.z,{ry:l}).box(2.5,.25,2.3,"#174f5a",g.x,_+2.4,g.z,{ry:l});const w=Ye(_e+Tn+1.08,d*(Rn+3));t.box(.06,.8,1.2,"#2a4a5e",w.x,_+1.1,w.z,{ry:l}),o.box(.05,.6,1,"#ffcf7a",w.x,_+1.2,w.z,{ry:l});const M=ds(d===Yr?"ESKİŞEHİR İSKELESİ":"ANKARA İSKELESİ");M.position.set(g.x,_+4,g.z),s.add(M);const T=Ye(_e-Tn-2.6,d*(Rn+3.5)),E=fl(T.x,T.z);t.box(1.4,.9,.7,"#9a7656",T.x,E,T.z,{ry:l}).cyl(.22,.26,.6,"#c9a24a",T.x,E+.9,T.z,12).cone(.18,.2,"#c9a24a",T.x,E+1.5,T.z,12),t.cyl(.04,.04,2.6,"#efe3cf",T.x,E,T.z+1.1,6).cone(1.5,.6,"#c8553d",T.x,E+2.5,T.z+1.1,12);for(const N of[-1,1]){const I=Ye(_e-Tn-2.6+N*1.1,d*(Rn+2.2));t.cyl(.2,.2,.45,"#174f5a",I.x,fl(I.x,I.z),I.z,10)}for(const N of[-1,1]){const I=Ye(_e+N*(Tn-.3),d*(wi+1.4));t.cyl(.1,.13,4.6,"#20232b",I.x,xn,I.z,8),o.ball(.36,"#ffcf7a",I.x,xn+4.8,I.z)}const x=new Yt,S=new St,P=Ye(_e+Tn-.4,d*(wi+2.6));S.box(.3,1.1,.3,"#f4efe6",0,0,0);const A=new Yt,D=new St;for(let N=0;N<6;N++)D.box(.12,.12,.9,N%2?"#ffffff":"#d52b1e",0,-.06,-.45-N*.9);A.add(D.mesh()),A.position.y=1,x.add(S.mesh(),A),x.position.set(P.x,xn,P.z),x.rotation.y=Math.atan2(qi.x,qi.z),x.userData={arm:A,side:d,k:0},s.add(x)}for(const d of Yf){const p=d.points[0],v=d.points[1],m=Math.atan2(v.x-p.x,v.z-p.z),g=p.x-Math.cos(m)*(oi+1.4),_=p.z+Math.sin(m)*(oi+1.4),w=ds((d.side<0,"⬇ VAPUR İSKELESİ"));w.position.set(p.x,p.y+5.2,p.z),w.scale.multiplyScalar(1.35),s.add(w),t.cyl(.12,.12,4.4,"#20232b",g,p.y,_,8);for(let M=1;M<d.points.length-1;M++){const T=d.points[M],E=d.points[M+1],x=Math.atan2(E.x-T.x,E.z-T.z);for(const S of[-1,1]){const P=T.x+Math.cos(x)*S*(oi+.8),A=T.z-Math.sin(x)*S*(oi+.8);t.cyl(.08,.1,3.4,"#20232b",P,T.y,A,8),o.ball(.24,"#ffcf7a",P,T.y+3.5,A)}}}const c=t.mesh();c.receiveShadow=!0,s.add(c,o.neon(2.4));const h=new St,u=he.getPointAt((An.ua+An.ub)/2),f=ds("BOĞAZ KÖPRÜSÜ");f.position.set(u.x,r+2.5,u.z),f.scale.multiplyScalar(1.5),s.add(f);for(const[d,p]of[[An.ua-.004,"ESKİŞEHİR"],[An.ub+.003,"ANKARA"]]){const v=he.getPointAt(d),m=he.getTangentAt(d),g=m.z,_=-m.x,w=Math.hypot(g,_);for(const T of[-1,1])h.box(.5,8.6,.5,"#20232b",v.x+g/w*T*6.4,v.y-.5,v.z+_/w*T*6.4);h.add(new Ke(13.4,.5,.5).rotateY(Math.atan2(g,_)-Math.PI/2),"#20232b",v.x,v.y+7.8,v.z);const M=ds(p);M.position.set(v.x,v.y+9.4,v.z),M.scale.multiplyScalar(1.4),s.add(M)}return s.add(h.mesh()),s.add(Dt.root,Dt.extras()),s}function w1(s,t){s.children.forEach(e=>{const n=e.userData;if(!n.arm)return;const i=!Dt.at(n.side);n.k=(n.k??0)+((i?1:0)-(n.k??0))*Math.min(1,t*3),n.arm.rotation.x=(1-n.k)*1.35})}const fl=(s,t)=>Math.max(xn,de(s,t)),we=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),wr=s=>Math.atan2(Math.sin(s),Math.cos(s)),dl=.55,E1=new C(0,1,0),ln=matchMedia("(prefers-reduced-motion: reduce)").matches,Fa=["#e07a5f","#81b29a","#f2cc8f","#9a8fc4","#e07a5f","#81b29a","#f2cc8f"],Nu=[[1.2,2.3,-9,9],[4.6,1.3,7.5,-1],[-3,15,-17,8],[-4.4,1.1,-5.5,5],[.5,1.7,10,-3],[3,13,16,-4],[-1,3,-10,10]];class T1{constructor(t){this.canvas=t;const e=wt().touch;this.renderer=new s_({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=lo,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Cr,this.ratio=Math.min(devicePixelRatio,1.5),this.scene.fog=this.fog,this.composer=new h_(this.renderer,new Sn(4,4,{type:hn,samples:e?2:4})),this.bloom=new nr(new tt(256,256),.5,.5,1),this.composer.addPass(new f_(this.scene,this.camera)),this.composer.addPass(this.bloom),this.composer.addPass(new u_),this.pmrem=new Wr(this.renderer),this.envScene.add(this.envSky);const n=G_(e);this.solids=n.solids,this.scene.add(this.sky,c1(),z_(),n.group,...q_(e),...Y_());const i=this.key.shadow.camera;i.left=i.bottom=-58,i.right=i.top=58,i.near=5,i.far=300,this.key.castShadow=!0,this.key.shadow.mapSize.setScalar(e?1024:2048),this.key.shadow.normalBias=.1,this.key.shadow.bias=-6e-4,this.scene.add(this.key,this.key.target,this.fill,this.hemi),this.head.position.set(0,.6,2.2),this.head.target.position.set(0,-.6,14),this.car.body.add(this.head,this.head.target),this.placeStations(),this.placeRamp(),this.placeTraffic(e),this.people=new l1(this.scene,e),this.driver.pose="drive",this.driver.root.scale.setScalar(.82),this.driver.root.position.set(.4,.3,-.7),this.car.body.add(this.driver.root),this.car.root.scale.setScalar(1.2),this.scene.add(this.car.root),this.camera.add(this.title.mesh),this.scene.add(this.camera),this.dog.root.scale.setScalar(.85),this.scene.add(this.dog.root,this.beacon),this.placeBoats(),this.scene.add(this.strait,this.walker.root),this.walker.root.visible=!1,this.setStage(),this.applyMood(1),this.bakeEnv(),this.games=new e1({pos:this.pos,vel:this.vel,scene:this.scene,sound:this.sound,speed:()=>Math.hypot(this.vel.x,this.vel.z),heading:()=>this.heading,auto:()=>!!this.auto,place:(r,a,o)=>this.placeAt(r,a,o),shake:r=>this.shakeP=Math.max(this.shakeP,ln?0:r),setNight:r=>this.setNight(r),team:()=>this.people.team}),this.input=new n1(t),this.input.onPress=r=>this.press(r),this.input.onStick=r=>this.onStick(r),this.timer.connect(document),addEventListener("resize",this.resize),addEventListener("pointermove",this.point),this.resize(),this.advance(.016),this.renderer.compile(this.scene,this.camera),this.renderer.setAnimationLoop(this.frame),id(async()=>{const{Physics:r}=await import("./physics-CFdHVmgc.js");return{Physics:r}},__vite__mapDeps([0,1,2]),import.meta.url).then(({Physics:r})=>r.create(this.scene)).then(r=>{this.physics=r,this.games.attach(r)}).catch(r=>console.error("Fizik motoru yüklenemedi",r)),wt().phase==="loading"&&re({phase:"intro"})}renderer;composer;bloom;scene=new vh;camera=new kn(46,1,.3,2400);key=new Wh("#fff",3);fill=new Wh("#fff",1);hemi=new Zp("#fff","#000",1);head=new Qp("#ffdfae",0,60,.5,.7,1.2);fog=new bc("#fff",60,620);sky=wu();envSky=wu();envScene=new vh;pmrem;env;envT=0;mood=0;car=kf();driver=new Vi(Kr.summit);people;traffic=[];trafficMesh=[];solids=[];input;sound=new p_;physics;timer=new wf;time=0;running=!0;pos=new C;vel=new C;heading=0;yawVel=0;steerV=0;roll=0;tilt={x:0,z:0};vy=0;grounded=!0;camYaw=0;camPos=new C;camLook=new C;camDist=12;stage={center:new C,look:new C,right:new C};introT=0;title=new h1;dog=new f1;dogStill=0;mode="car";walker=new Vi(Kr.summit);waterWarn=-9;strait=b1();ankara=!1;straitHint=!1;beacon=new te(new jn(1.6,2.6,60,24,1,!0).translate(0,30,0),new Ge({color:"#ffd27a",transparent:!0,opacity:.22,blending:Ti,depthWrite:!1,side:en}));settle=0;pointer={x:0,y:0,sx:0,sy:0};boats=[];snap=!0;auto=null;closeup=null;closeT=0;spins=[];flag;rampAt=ye(ro,0);pulseT=9;games;shakeP=0;onRamp=!1;uiT=0;wallDown=!1;slow=0;frames=0;before;locked=!1;ratio;onStick=()=>{};setStage(){const t=ye(.008,0),e=this.stage;e.look.set(.955,0,.05).normalize(),e.right.set(-e.look.z,0,e.look.x),e.center.set(t.x,de(t.x,t.z),t.z);const n=Math.atan2(-e.look.x,-e.look.z);this.pose(ln?6:0,ln);const i=t.x+e.look.x*7.6,r=t.z+e.look.z*7.6;this.pos.set(i,de(i,r)+dl,r),this.heading=this.camYaw=n+1.05}pose(t,e){const n=this.stage;this.people.portrait(t,e,n.center,n.look,n.right,Math.atan2(-n.look.x,-n.look.z),innerWidth<innerHeight?.5:1),cn.uPulse.value.set(n.center.x,n.center.z,0,1),this.pulseT=0,re({year:{i:t,done:e}})}pick(t){this.introT=Math.max(this.introT,20),this.pose(t,!0)}point=t=>{this.pointer.x=t.pointerType==="touch"?0:t.clientX/innerWidth-.5,this.pointer.y=t.pointerType==="touch"?0:t.clientY/innerHeight-.5};placeBoats(){for(const[t,e,n]of[[262,66,1.5],[300,176,2],[345,95,1.7],[240,196,1.2],[390,215,2.2],[215,-40,1.4]]){const i=new St().add(new St().caps(1.1,5.6,"#fff4ea",0,0,0,{rx:Math.PI/2}).geometry().scale(1,.55,1),"",0,.3,0).box(1.3,.7,2.2,"#5b2a4a",0,.7,-.6).cyl(.07,.1,9.5,"#2a1630",0,.6,.6,6).box(.08,.08,3.6,"#2a1630",0,1.8,-1.2),r=new St().add(new Je().setAttribute("position",new ge([0,2,.4,0,9.6,.4,0,2,-2.9,0,2,.8,0,8.6,.8,0,1.6,3.4],3)).setAttribute("normal",new ge(Array(6).fill([1,0,0]).flat(),3)),"#ffe3cf",0,0,0).geometry(),a=new Yt;a.add(i.mesh(),new te(r,new Gn({vertexColors:!0,side:en,roughness:.9}))),a.position.set(t,0,e),a.rotation.y=t*.7,a.scale.setScalar(n),this.scene.add(a),this.boats.push(a)}}placeStations(){Gi.forEach((t,e)=>{const n=hs.find(d=>d.id===t.id),{group:i,spin:r}=r1(t.id);i.position.set(t.x,de(t.x,t.z),t.z),i.rotation.y=t.face,i.add(new St().torus(t.id==="summit"?6.15:7.15,.1,Fa[e],0,.44,0,{rx:Math.PI/2}).neon(3)),this.scene.add(i),this.spins.push(...r),this.flag??=i.getObjectByName("flag");const a=ye(Math.max(.02,t.u-(t.id==="summit"?40:26)/Zn),0),o=de(a.x,a.z),l=new Yt;l.position.set(a.x,o,a.z),l.rotation.y=a.dir+Math.PI;const c=new St().box(14.8,.35,.6,yr,0,6.6,0).box(14.8,.35,.6,yr,0,10.6,0).box(14.2,4,.2,"#160821",0,6.7,0);for(const d of[-7.2,7.2])c.box(.5,11,.7,yr,d,-.3,0);l.add(c.mesh(),new St().box(14.2,.1,.1,Fa[e],0,6.5,.32).box(14.2,.1,.1,Fa[e],0,11,.32).neon(3.2));const h=M_([[`${n.year} ${n.short.tr.toLocaleUpperCase("tr")}`,150]],Fa[e]),u=h.geometry.parameters.height,f=Math.min(13.4,3.4/u);h.scale.setScalar(f),h.position.set(0,8.78,.25),l.add(h),this.scene.add(l)});for(const t of so){const e=__(pl.find(i=>i.id===t.id));e.position.set(t.x,de(t.x,t.z),t.z);const n=Math.sin(t.face-t.dir)<0?1:-1;e.rotation.y=t.face+n*-.5,this.scene.add(e)}}placeRamp(){const t=this.rampAt,e=new St,n=new St,i=-Math.atan2(2.6,9);e.box(7,.25,9.2,"#2b1a3d",0,1.05,0,{rx:i}).box(.3,2.3,.3,yr,-3,0,3.9).box(.3,2.3,.3,yr,3,0,3.9);for(let a=0;a<3;a++)for(const o of[-1,1])n.box(2.1,.06,.4,"#e07a5f",o*.75,.62+a*.72,-2.2+a*2.5,{rx:i,ry:o*.6});for(const a of[-1,1])n.box(.12,.14,9.2,"#7fc4c8",a*3.5,1.25,0,{rx:i});const r=new Yt;r.add(e.mesh(),n.neon(2.6)),r.position.set(t.x,de(t.x,t.z),t.z),r.rotation.y=t.dir,this.scene.add(r)}placeTraffic(t){const e=t?6:12,n=["#e63e62","#23b5c9","#f4efe9","#8a86c4"];for(let i=0;i<e;i++)this.traffic.push({u:.36+i/e*.6,v:(i%2?1:-1)*(9+i%3*2),off:i%2?2.9:-2.9,kind:i%n.length,x:0,z:0});n.forEach((i,r)=>{const a=this.traffic.filter(h=>h.kind===r).length,o=new ci(T_(i).geometry(),gs,a),l=A_().neon(3.4),c=new ci(l.geometry,l.material,a);o.castShadow=!0,o.frustumCulled=c.frustumCulled=!1,this.scene.add(o,c),this.trafficMesh.push(o,c)})}drivers(t){const e=new ae,n=new Hn,i=[0,0,0,0];for(const r of this.traffic){r.u+=r.v*t/Zn,r.u>.97&&(r.u=.35),r.u<.35&&(r.u=.97);const a=ye(r.u,r.off);r.x=a.x,r.z=a.z;const o=1.15*Dn(0,.006,Math.min(r.u-.35,.97-r.u))*(this.auto||wt().tour?Dn(9,22,Math.hypot(r.x-this.pos.x,r.z-this.pos.z)):1);e.compose(new C(a.x,de(a.x,a.z)+.6,a.z),n.setFromAxisAngle(E1,a.dir+(r.v<0?Math.PI:0)),new C(o,o,o));const l=i[r.kind]++;this.trafficMesh[r.kind*2].setMatrixAt(l,e),this.trafficMesh[r.kind*2+1].setMatrixAt(l,e)}this.trafficMesh.forEach(r=>r.instanceMatrix.needsUpdate=!0)}ground(t,e){const n=Math.max(de(t,e),.05,ul(t,e)),i=this.rampAt,r=t-i.x,a=e-i.z,o=Math.sin(i.dir),l=Math.cos(i.dir),c=r*o+a*l,h=r*l-a*o;return Math.abs(h)<3.7&&c>-4.6&&c<4.6?Math.max(n,de(i.x,i.z)+(c+4.6)/9.2*2.6):n}applyMood(t){const e=wt().night?1:0,n=this.mood;if(this.mood=t>=1||Math.abs(e-this.mood)<.004?e:we(this.mood,e,2.2,t),n===this.mood&&t<1)return;const[i,r]=Zf,a=this.mood,o=(h,u)=>u.set(i[h]).lerp(new Lt(r[h]),a),l=h=>i[h]+(r[h]-i[h])*a,c=Nr;o("low",c.uLow.value),o("mid",c.uMid.value),o("top",c.uTop.value),o("sun",c.uSunCol.value),c.uDisc.value=l("disc"),c.uStars.value=l("stars"),o("key",this.key.color),o("fill",this.fill.color),o("hemiSky",this.hemi.color),o("hemiGround",this.hemi.groundColor),this.key.intensity=l("keyPower"),this.fill.intensity=l("fillPower"),this.hemi.intensity=l("hemi"),this.renderer.toneMappingExposure=l("exposure"),this.fog.color.copy(c.uLow.value).lerp(c.uMid.value,.45),cn.uNight.value=a,this.head.intensity=20+a*130,this.bloom.strength=.26+a*.08,this.envT=.3}bakeEnv(){const t=this.env;this.env=this.pmrem.fromScene(this.envScene,.02,.1,2400),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.75,t?.dispose()}enter(){if(wt().phase!=="intro")return!1;eh(),this.title.mesh.visible=!1,Nr.uR.value=.165,this.bloom.strength=.26+this.mood*.08,this.people.toStations();const t=ye(.008,0);return this.placeAt(t.x,t.z,t.dir),this.camera.clearViewOffset(),re({phase:"drive"}),this.canvas.focus(),!0}start(){this.enter()}tour(){this.enter(),this.toCar(),this.games.stop(),re({menu:!1,moved:!0,toast:null,big:null}),this.leg(0)}leg(t){if(t>=hs.length)return this.endTour();this.closeup=null,this.snap=!0,re({tour:{i:t,stop:!1},poi:null});const e=hs[t].id,n=this.stopAt(e),i=t===0?.008:Mi(this.pos.x,this.pos.z).u,r=he.getPointAt(i);this.auto={u:i,target:n,v:14,off:new C(this.pos.x-r.x,0,this.pos.z-r.z),quick:!0,then:e}}next(){const t=wt().tour;if(!t)return;if(t.stop)return this.leg(t.i+1);const e=ye(this.stopAt(hs[t.i].id),0);eh(),this.placeAt(e.x,e.z,e.dir),this.arrive(hs[t.i].id)}endTour(){wt().tour&&(this.auto=null,this.closeup=null,this.snap=!0,re({tour:null}),Be("Direksiyon sende","You have the wheel"),this.canvas.focus())}stopAt(t){return t==="summit"?.971:Gi.find(e=>e.id===t).u-9.5/Zn}arrive(t){this.closeup=t,this.closeT=0,this.snap=!0,wt().visited.includes(t)||this.visit(t);const e=wt().tour;e&&re({tour:{...e,stop:!0}})}placeAt(t,e,n){this.toCar(!0),this.pos.set(t,this.ground(t,e)+dl,e),this.vel.set(0,0,0),this.vy=this.yawVel=0,this.heading=this.camYaw=n,this.auto=null,this.closeup=null,this.onRamp=!1,this.input&&(this.input.orbit.yaw=this.input.orbit.pitch=0),this.snap=!0}play(t){if(this.enter(),re({menu:!1,poi:null,moved:!0,tour:null}),t==="simit")return this.toPier();this.games.start(t),this.canvas.focus()}toPier(){this.toCar(!0);const t=Dt.moving?Yr:Dt.side,e=Du(t),n=Du(t),i=fi(e.x,e.z),r=Ye(i.a,i.l+t*9);this.placeAt(r.x,r.z,Math.atan2(n.x-r.x,n.z-r.z)),Be("Rampadan vapura çık, E ile kaldır. Yolda martılara boşlukla simit at","Drive up the ramp, press E to cast off. Toss simits to the gulls with space"),this.canvas.focus()}quit(){wt().run?.id==="simit"&&re({run:null}),this.games.stop(),this.canvas.focus()}photo(){this.composer.render();const t=this.renderer.domElement,e=t.width,n=t.height,i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");r.drawImage(t,0,0);const a=Math.max(1,e/1400),o=26*a,l=r.createLinearGradient(0,n-150*a,0,n);l.addColorStop(0,"rgba(22,26,36,0)"),l.addColorStop(1,"rgba(22,26,36,.72)"),r.fillStyle=l,r.fillRect(0,n-150*a,e,150*a),r.fillStyle="#fbf7f1",r.font=`800 ${34*a}px Unbounded, system-ui, sans-serif`,r.fillText("Erhan Külekci",o,n-o-30*a),r.font=`500 ${18*a}px system-ui, sans-serif`,r.fillStyle="#f5b83d",r.fillText("Yedi durak, yedi Erhan · erhankulekci.github.io",o,n-o),this.shakeP=Math.max(this.shakeP,ln?0:.15),this.sound.note(1800,0,.05,.08,600),this.sound.note(900,.07,.08,.06,300);const c=document.createElement("div");c.className="flash",this.canvas.parentElement?.appendChild(c),setTimeout(()=>c.remove(),600),i.toBlob(h=>{if(!h)return;const u=document.createElement("a");u.href=URL.createObjectURL(h),u.download="yedi-erhan.png",u.click(),setTimeout(()=>URL.revokeObjectURL(u.href),4e3)},"image/png"),Be("Hatıra fotoğrafı indirildi","Souvenir photo saved")}setRadio(t){this.sound.setStation(t),re({radio:t})}setNight(t){wt().night!==t&&(re({night:t}),this.sound.note(t?660:330,0,.6,.14,t?330:660))}goTo(t){this.enter(),this.toCar(),this.games.stop(),this.closeup=null;const e=Mi(this.pos.x,this.pos.z),n=this.stopAt(t);if(re({moved:!0,tour:null,poi:null}),this.canvas.focus(),ln){const r=ye(n,0);return this.placeAt(r.x,r.z,r.dir),this.arrive(t)}const i=he.getPointAt(e.u);this.auto={u:e.u,target:n,v:0,off:new C(this.pos.x-i.x,0,this.pos.z-i.z),quick:Math.abs(n-e.u)>.1,then:t}}profile(){const e=Array.from({length:161},(i,r)=>he.getPointAt(r/160).y),n=Math.max(...e);return{points:e.map((i,r)=>[r/160,i/n]),stops:Gi.map(i=>i.u)}}pulse(){if(wt().tour)return this.next();if(!(wt().phase!=="drive"||this.games.locked||this.games.shoot()||this.games.lift())){if(Dt.sailing&&Dt.onDeck(this.pos.x,this.pos.z)){const t=this.pos.clone();t.y+=this.mode==="foot"?1.6:1.4,Dt.throwSimit(t,this.aimYaw,this.time)&&this.sound.note(420,0,.12,.08,620);return}if(this.mode==="foot"){this.grounded&&(this.vy=7.5,this.grounded=!1,this.sound.note(300,0,.15,.1,520));return}this.pulseT<1.1||(this.games.pulse(),this.pulseT=0,cn.uPulse.value.set(this.pos.x,this.pos.z,0,1),this.physics?.pulse(this.pos.x,this.pos.y,this.pos.z,15),this.sound.horn(),this.sound.note(330,.22,.09,.22,170),this.sound.note(310,.4,.11,.22,150),re({moved:!0}))}}setSound(t){this.sound.toggle(t),re({sound:t})}setRunning(t){t!==this.running&&(this.running=t,this.input.keys.clear(),this.renderer.setAnimationLoop(t?this.frame:null))}press(t){if(!wt().cv&&(t==="Enter"&&wt().phase==="intro"&&this.tour(),wt().phase==="drive")){if(wt().tour&&t==="Escape")return this.endTour();t==="Space"&&this.pulse(),t==="KeyE"&&!wt().tour&&this.toggleRide(),t==="KeyB"&&this.setNight(!wt().night),t==="KeyG"&&!wt().tour&&re({menu:!wt().menu}),t==="KeyR"&&wt().sound&&this.setRadio((wt().radio+1)%3),t==="Escape"&&(wt().menu?re({menu:!1}):this.quit()),t==="KeyM"&&this.setSound(!wt().sound),t==="KeyP"&&wt().phase==="drive"&&this.photo()}}resize=()=>{const t=innerWidth,e=innerHeight;this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(this.ratio),this.composer.setSize(t,e),this.bloom.setSize(t*this.ratio/2,e*this.ratio/2),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()};frame=t=>{this.timer.update(t);const e=this.timer.getDelta();this.advance(Math.min(e,.05)),this.adapt(e),this.composer.render()};adapt(t){if(!(document.hidden||t>.25||this.locked)&&(this.slow=we(this.slow,t,1.2,t),!(++this.frames<150))){if(this.frames=0,this.before&&this.slow>this.before.slow*.88)this.ratio=this.before.ratio,this.locked=!0;else if(this.slow>1/42&&this.ratio>.8)this.before={slow:this.slow,ratio:this.ratio},this.ratio=Math.max(.8,this.ratio*.75);else return;this.resize()}}advance(t){this.time+=t;const e=t,n=wt().phase==="drive";t*=this.games.timeScale,this.games.update(t,n),this.drivers(t),n?this.drive(t):this.lean(t,0,0),this.animate(t),this.applyMood(e),this.envT>0&&(this.envT-=e)<=0&&this.bakeEnv(),this.physics?.step(t,this.mode==="car"?this.pos:this.car.root.position,this.car.root.quaternion),n?(this.discover(t),this.closeup?this.closeCamera(e):wt().tour?this.tourCamera(e):this.follow(e)):this.introCamera(e),this.people.update(e,this.time,this.camera.position,this.pos,this.heading,n,this.closeup??wt().poi);const i=n?this.pos:this.stage.center,r=116/this.key.shadow.mapSize.x;this.key.target.position.set(Math.round(i.x/r)*r,i.y,Math.round(i.z/r)*r),this.key.position.copy(this.key.target.position).add(new C(-88,74,-30)),this.fill.position.set(60,40,80),this.sky.position.copy(this.camera.position),cn.uTime.value=this.time,cn.uRover.value.copy(this.pos)}drive(t){let e=this.input.throttle,n=this.input.steer;const i=this.input.stick;let r=this.input.boost;if(i.active){const g=Math.hypot(i.x,i.y),_=wr(this.camYaw+Math.atan2(-i.x,i.y)-this.heading),w=Math.abs(_)>2.5&&g>.3;e=w?-g:g*(Math.abs(_)>1.4?.5:1),n=w?0:Math.max(-1,Math.min(1,_*1.6)),r=g>.97&&Math.abs(_)<.3}if((this.games.locked||wt().tour)&&(e=n=0),Dt.moving&&this.mode==="car"&&Dt.onDeck(this.pos.x,this.pos.z)){this.vel.set(0,0,0),this.yawVel=0,this.steerV=we(this.steerV,0,6,t),this.vertical(t),this.lean(t,0,0);return}if((e||n)&&(this.auto=null,this.closeup&&(this.closeup=null,this.snap=!0),wt().moved||re({moved:!0})),this.steerV=we(this.steerV,n,8,t),this.mode==="foot")return this.walk(t,e,n,r);if(this.auto)return this.autopilot(t);const a=Math.sin(this.heading),o=Math.cos(this.heading);let l=this.vel.x*a+this.vel.z*o,c=this.vel.x*o-this.vel.z*a;const h=e<0?11:r?40:23;e?l=we(l,e*h,l*e<0?4:r?1.5:1.7,t):l=we(l,0,this.grounded?Dt.onDeck(this.pos.x,this.pos.z)?7:1.3:.2,t),c=we(c,0,this.grounded?r&&Math.abs(n)>.5?2.1:4.2:.5,t);const u=Math.min(1,Math.abs(l)/6);this.yawVel=we(this.yawVel,n*(l<-.5?-1:1)*u*2.15,7,t),this.heading+=this.yawVel*t,this.vel.x=a*l+o*c,this.vel.z=o*l-a*c;const f=this.pos.x,d=this.pos.z;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,this.onBridge&&this.rail(this.vel,1);const p=Dt.clamp(this.pos.x,this.pos.z,1.1);p&&Dt.onDeck(f,d)&&(this.pos.x=p.x,this.pos.z=p.z,this.vel.multiplyScalar(.2)),this.carBlocked(this.pos.x,this.pos.z)&&(this.pos.x=f,this.pos.z=d,this.vel.multiplyScalar(-.25),this.time-this.waterWarn>6&&(this.waterWarn=this.time,Be("Araba yüzmez: köprüden geç ya da iskeleden vapura bin","Cars don’t swim: take the bridge or the ferry"))),this.collide(),this.games.block(this.pos,this.vel);const v=Math.hypot(this.pos.x,this.pos.z);v>178&&(this.pos.x*=178/v,this.pos.z*=178/v),this.vertical(t),this.lean(t,e*(r?1.6:1),l);const m=qr(this.pos.x,this.pos.z);this.onBridge=m>-1/0&&this.pos.y>m-1,!Dt.onDeck(this.pos.x,this.pos.z)&&(this.pos.y<-.2||this.carBlocked(this.pos.x,this.pos.z)&&Math.hypot(this.vel.x,this.vel.z)<2)&&this.rescue()}onBridge=!1;scrape=0;rail(t,e){const n=P_(this.pos.x,this.pos.z);if(!n)return;this.pos.x=n.x,this.pos.z=n.z;const i=t.x*n.nx+t.z*n.nz;i>0&&(t.x-=n.nx*i*(1+.3*e),t.z-=n.nz*i*(1+.3*e));const r=Math.hypot(t.x,t.z);e&&i>1.5&&this.time-this.scrape>.25&&(this.scrape=this.time,this.sound.note(140+Math.random()*60,0,.18,Math.min(.2,i*.02),90),this.games.burst(this.pos.x+n.nx*1.2,this.pos.y+.6,this.pos.z+n.nz*1.2),this.vel.multiplyScalar(r>12?.9:1))}rescue(){const t=Mi(this.pos.x,this.pos.z),e=t.u>An.ua-.01&&t.u<An.ub+.01?An.ua-.012:t.u,n=he.getPointAt(e),i=he.getTangentAt(e);this.placeAt(n.x,n.z,Math.atan2(i.x,i.z)),Be("Kurtarma ekibi seni yola geri koydu","The tow truck put you back on the road")}autopilot(t){const e=this.auto,n=(e.target-e.u)*Zn,i=Math.sign(n)*Math.min(e.quick?46:28,Math.abs(n)*1.4+.5);e.v=we(e.v,i,2,t),e.u=Math.min(.999,Math.max(.001,e.u+e.v*t/Zn)),e.off.multiplyScalar(Math.exp(-2.2*t));const r=he.getPointAt(e.u),a=he.getTangentAt(e.u),o=this.pos.x,l=this.pos.z;this.pos.x=r.x+e.off.x,this.pos.z=r.z+e.off.z,t>0&&this.vel.set((this.pos.x-o)/t,0,(this.pos.z-l)/t);const c=Math.atan2(a.x,a.z)+(e.v<-1?Math.PI:0),h=wr(c-this.heading);this.yawVel=h*5,this.steerV=Math.max(-1,Math.min(1,h*2)),this.heading+=this.yawVel*Math.min(t,.05),this.vertical(t),this.lean(t,.4,Math.abs(e.v)),Math.abs(n)<.6&&(this.auto=null,this.vel.set(0,0,0),e.then&&this.arrive(e.then))}vertical(t){const e=this.rampAt,n=this.pos.x-e.x,i=this.pos.z-e.z,r=n*Math.sin(e.dir)+i*Math.cos(e.dir),a=n*Math.cos(e.dir)-i*Math.sin(e.dir),o=Math.abs(a)<3.7&&r>0&&r<4.6;if(this.onRamp&&!o&&r>=4.6&&Math.abs(a)<4.5){const h=Math.hypot(this.vel.x,this.vel.z);h>16&&!this.auto&&(this.vy=Math.max(this.vy,h*.36),this.pos.y+=.4,this.games.takeoff())}this.onRamp=o;const l=this.grounded,c=this.ground(this.pos.x,this.pos.z)+dl;this.pos.y>c+.3?(this.vy-=30*t,this.grounded=!1):(this.vy=we(this.vy,(c-this.pos.y)*18,22,t),this.grounded=!0,l||this.games.land()),this.pos.y+=this.vy*t,this.pos.y<c-.1&&(this.vy=Math.min(16,Math.max(this.vy,(c-.1-this.pos.y)/Math.max(t,.008)*.6)),this.pos.y=c-.1)}lean(t,e,n){const i=Math.sin(this.heading),r=Math.cos(this.heading),a=1.6,o=(d,p)=>this.ground(this.pos.x+i*d+r*p,this.pos.z+r*d-i*p),l=d=>Math.max(-.42,Math.min(.42,d)),c=this.grounded?l(-Math.atan2(o(a,0)-o(-a,0),a*2)):Math.max(-.3,Math.min(.35,-this.vy*.025)),h=this.grounded?l(Math.atan2(o(0,a)-o(0,-a),a*2)):0;this.tilt.x=we(this.tilt.x,c,13,t),this.tilt.z=we(this.tilt.z,h,11,t);const u=this.car.root,f=this.car.body.rotation;u.position.copy(this.pos),u.rotation.set(this.tilt.x,this.heading,this.tilt.z,"YXZ"),f.x=we(f.x,-e*.03,6,t),f.z=we(f.z,this.yawVel*Math.min(1,Math.abs(n)/20)*.045,6,t),this.roll+=n*t/.54,this.car.wheels.forEach(d=>d.rotation.x=this.roll),this.car.fronts.forEach(d=>d.rotation.y=this.steerV*.42),this.driver.lean=this.steerV,this.sound.engine(Math.abs(n))}collide(){const t=(e,n,i,r=1.35)=>{const a=this.pos.x-e,o=this.pos.z-n,l=Math.hypot(a,o);if(l>=i||l<.001)return!1;const c=a/l,h=o/l;this.pos.x=e+c*i,this.pos.z=n+h*i;const u=this.vel.x*c+this.vel.z*h;return u<0&&(this.vel.x-=c*u*r,this.vel.z-=h*u*r),u<-9};for(const e of Gi)t(e.x,e.z,e.id==="summit"?7.6:8.7);for(const e of so)for(const n of[-3.4,3.4])t(e.x+Math.cos(e.face)*n,e.z-Math.sin(e.face)*n,2);for(const e of this.solids)Math.abs(e.x-this.pos.x)<9&&Math.abs(e.z-this.pos.z)<9&&t(e.x,e.z,e.r+1.3)&&(this.shakeP=ln?0:.4);for(const e of this.traffic)t(e.x,e.z,3.1,1.2)&&(this.shakeP=ln?0:.5,this.sound.note(90,0,.3,.3,45))}animate(t){const e=this.time,n=Dn(24,38,Math.hypot(this.vel.x,this.vel.z));if(this.car.flames.forEach((i,r)=>{i.visible=n>.02,i.scale.z=Math.max(.001,n*(.85+Math.sin(e*47+r*2)*.2))}),this.boats.forEach((i,r)=>{i.position.y=Math.sin(e*.9+r)*.14,i.rotation.z=Math.sin(e*.7+r*2)*.04}),this.driver.root.visible=wt().phase==="drive"&&this.closeup!=="summit"&&this.mode==="car",this.driver.update(t,e),this.walker.update(t,e),this.ferryTick(t),this.karabas(t),this.spins.forEach(i=>{i.name==="satellite"?(i.rotation.y=e*.4,i.position.y=10+Math.sin(e)*.35):i.rotation.z=e*.6}),this.flag){const i=this.flag.geometry.attributes.position;for(let r=0;r<i.count;r++)i.setZ(r,Math.sin(i.getX(r)*1.7-e*5)*.09*i.getX(r));i.needsUpdate=!0}this.physics?.letterMeshes.forEach(i=>i.visible=wt().phase==="drive"),this.pulseT+=t,cn.uPulse.value.z=38*(1-Math.exp(-this.pulseT*2.6)),cn.uPulse.value.w=1-Dn(.5,1.3,this.pulseT)}toCar(t=!1){if(this.mode!=="car"){if(!t){const e=this.car.root;this.pos.copy(e.position),this.heading=this.camYaw=e.rotation.y}this.mode="car",this.walker.root.visible=!1,this.vel.set(0,0,0),this.snap=!0,re({ride:"car",board:null})}}carBlocked(t,e){return de(t,e)<-1.4&&ul(t,e)<-.5}toggleRide(){if(wt().phase!=="drive"||this.auto||this.games.busy)return;const t=wt().board;if(!t)return;const e=Math.sin(this.heading),n=Math.cos(this.heading);if(t==="ferry"||t==="call")Dt.depart(t==="ferry")&&(t==="ferry"&&this.vel.set(0,0,0),re({board:null}));else if(t==="out"){let i=this.pos.x+n*2.6,r=this.pos.z-e*2.6;this.carBlocked(i,r)&&(i=this.pos.x-n*2.6,r=this.pos.z+e*2.6),this.carBlocked(i,r)&&(i=this.pos.x-e*4,r=this.pos.z-n*4),this.mode="foot",this.pos.set(i,this.ground(i,r),r),this.vel.set(0,0,0),this.walker.root.visible=!0,this.sound.note(520,0,.12,.08,380),re({ride:"foot"})}else t==="car"&&(this.toCar(),this.sound.note(380,0,.12,.08,520))}boardHint(){const t=wt();let e=null;if(!t.tour&&!this.auto&&!this.games.busy){const i=Math.hypot(this.vel.x,this.vel.z)<4,r=S1(this.pos.x,this.pos.z);if(Dt.onDeck(this.pos.x,this.pos.z)&&!Dt.moving&&i)e="ferry";else if(r&&!Dt.moving&&!Dt.at(r))e="call";else if(this.mode==="car")e=i?"out":null;else{const a=this.car.root.position;e=Math.hypot(a.x-this.pos.x,a.z-this.pos.z)<5?"car":null}}e!==t.board&&re({board:e}),!this.straitHint&&Gc(this.pos.x,this.pos.z,30)&&(this.straitHint=!0,Be("Boğaz! Köprüden geç ya da sağdaki “Vapur iskelesi” tabelasından aşağı inip arabalı vapura bin","The strait! Take the bridge, or follow the “ferry pier” sign down to the car ferry"));const n=Mi(this.pos.x,this.pos.z).u;!this.ankara&&n>An.ub+.004&&n<An.ub+.06&&(this.ankara=!0,Er({tr:"ANKARA",en:"ANKARA"},{tr:"Eskişehir’den Ankara’ya geçtin. MedyaSoft hemen ileride",en:"From Eskişehir to Ankara. MedyaSoft is just ahead"}),this.sound.arrive())}ferryTick(t){const e=this.car.root.position,n=this.dog.root.position,i=Dt.onDeck(this.pos.x,this.pos.z)?Dt.toLocal(this.pos.x,this.pos.z):null,r=this.mode==="foot"&&Dt.onDeck(e.x,e.z)?Dt.toLocal(e.x,e.z):null,a=Dt.onDeck(n.x,n.z)?Dt.toLocal(n.x,n.z):null,o=Dt.yaw,l=Dt.phase;Dt.update(t,this.time);const c=Dt.yaw-o;if(l!=="docked"){if(i){const u=Dt.toWorld(i.x,i.z);this.pos.x=u.x,this.pos.z=u.z,this.heading+=c,this.camYaw+=c}if(r){const u=Dt.toWorld(r.x,r.z);e.x=u.x,e.z=u.z,this.car.root.rotation.y+=c}if(a){const u=Dt.toWorld(a.x,a.z);n.x=u.x,n.z=u.z}}w1(this.strait,t);const h=!!i;for(const u of Dt.events)if(u==="depart")if(this.sound.ship(),h){const f=D_(-Dt.side);Be(`Vapur kalkıyor: ${f.tr} yakasına, denizden bir tur atarak`,`Casting off for ${f.en}, the scenic way round`),setTimeout(()=>Dt.sailing&&Be("Martılar geldi! Boşluk ile simit at, havada kapsınlar","Gulls! Press space to toss them a simit"),3200),setTimeout(()=>Dt.sailing&&Be("Çaycı: “Çay söyleyeyim mi abi?” Üst güvertede ince belli bardaklar hazır","Tea guy: “Çay?” Tulip glasses are waiting on the upper deck"),12e3)}else Be("Vapur bu yakaya geliyor","The ferry is on its way");else if(u==="arrive")if(this.sound.ship(),h){const f=Dt.caught;re({run:null}),f>0&&this.games.best("simit",f,{tr:"YİĞİDO!",en:"YİĞİDO!"},{tr:`${f} martı simit kaptı`,en:`${f} gulls caught a simit`});const d=Dt.side===Yr;Be(d?"Eskişehir iskelesi. Yoldan yukarı çık":"Ankara iskelesi. Yoldan yukarı çık, MedyaSoft ileride",d?"Eskişehir pier. Drive up the lane":"Ankara pier. Drive up the lane, MedyaSoft is ahead")}else Be("Vapur yanaştı. Rampadan güverteye çık","The ferry has docked. Drive up the ramp");else u==="catch"?(this.sound.gull(),this.sound.found(Dt.caught)):u==="splash"?this.sound.note(220,0,.25,.08,90):u==="gull"?this.sound.gull():u==="dolphin"&&h&&(this.sound.note(900,0,.12,.05,1400),this.sound.note(1200,.14,.12,.05,1700),this.dolphinSeen||(this.dolphinSeen=!0,Be("Yunuslar! Vapura eşlik ediyorlar","Dolphins! They are racing the ferry")));if(h&&Dt.sailing){const u=`${Dt.caught}/${Dt.thrown}`;if(u!==this.simitUi){this.simitUi=u;const f=wt().touch;re({run:{id:"simit",text:f?{tr:"martı simit kaptı · Simit at’a dokun",en:"gulls fed · tap Toss"}:{tr:"martı simit kaptı · boşluk: at",en:"gulls fed · space: toss"},value:Dt.caught>=8?`${Dt.caught}✓`:`${Dt.caught}/8`,stars:Math.min(5,Math.floor(Dt.caught*5/8))}})}}else this.simitUi&&(this.simitUi="",wt().run?.id==="simit"&&re({run:null}))}simitUi="";dolphinSeen=!1;walk(t,e,n,i){const r=this.input.stick;let a=0;if(r.active){const v=Math.hypot(r.x,r.y);v>.15&&(this.heading=this.camYaw+Math.atan2(-r.x,r.y),a=v*(v>.9?9:5))}else this.heading+=n*3*t,a=e>0?i?9.5:5.2:e<0?-2.8:0;const o=Math.sin(this.heading),l=Math.cos(this.heading);this.vel.x=we(this.vel.x,o*a,10,t),this.vel.z=we(this.vel.z,l*a,10,t);const c=this.pos.x,h=this.pos.z;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,Math.max(de(this.pos.x,this.pos.z),ul(this.pos.x,this.pos.z))<-.8&&(this.pos.x=c,this.pos.z=h,this.vel.set(0,0,0));const u=qr(c,h);u>-1/0&&this.pos.y>u-1&&this.rail(this.vel,0);const f=Dt.clamp(this.pos.x,this.pos.z,.3);f&&Dt.onDeck(c,h)&&(this.pos.x=f.x,this.pos.z=f.z),Dt.moving&&Dt.onDeck(this.pos.x,this.pos.z)||this.collideFoot();const d=this.ground(this.pos.x,this.pos.z);this.vy-=22*t,this.pos.y+=this.vy*t,this.pos.y<=d?(this.pos.y=d,this.vy=0,this.grounded=!0):this.pos.y>d+.05&&(this.grounded=!1);const p=this.walker;p.root.position.copy(this.pos),p.root.rotation.y=this.heading,p.pose=this.grounded?Math.hypot(this.vel.x,this.vel.z)>.6?"walk":"idle":"cheer",a>0&&re({moved:!0}),this.sound.engine(0)}collideFoot(){const t=(n,i,r)=>{const a=this.pos.x-n,o=this.pos.z-i,l=Math.hypot(a,o);l>=r||l<.001||(this.pos.x=n+a/l*r,this.pos.z=i+o/l*r)};for(const n of this.solids)Math.abs(n.x-this.pos.x)<9&&Math.abs(n.z-this.pos.z)<9&&t(n.x,n.z,n.r+.4);const e=this.car.root.position;t(e.x,e.z,2.2)}karabas(t){const e=this.dog,n=e.root,i=this.stage;if(wt().phase!=="drive"){const m=innerWidth<innerHeight?.6:1;return n.position.set(i.center.x+i.right.x*1.5*m+i.look.x*1.1,0,i.center.z+i.right.z*1.5*m+i.look.z*1.1),n.position.y=Math.max(.1,de(n.position.x,n.position.z)),n.rotation.y=Math.atan2(-i.look.x,-i.look.z)-.9,e.sit=we(e.sit,1,6,t),e.run=0,e.update(t)}const r=Math.sin(this.heading),a=Math.cos(this.heading),o=this.mode==="foot"?2.2:5.2,l=this.mode==="foot"?1.5:2.8,c=this.pos.x-r*o-a*l,h=this.pos.z-a*o+r*l,u=c-n.position.x,f=h-n.position.z,d=Math.hypot(u,f);if(d>45)n.position.set(c,0,h);else{const m=Math.min(d,(6+d*4.5)*t);d>.01&&(n.position.x+=u/d*m,n.position.z+=f/d*m)}const p=d>.3?Math.min(1,d/4):0;this.dogStill=p>.05?0:this.dogStill+t,e.run=we(e.run,p,6,t),e.sit=we(e.sit,this.dogStill>1.2?1:0,4,t);const v=d>.6?Math.atan2(u,f):this.heading;n.rotation.y+=wr(v-n.rotation.y)*(1-Math.exp(-8*t)),n.position.y=Math.max(.1,this.ground(n.position.x,n.position.z))+(wt().tour,0),e.update(t)}visit(t){re({visited:[...wt().visited,t]}),this.sound.arrive(),this.people.join(t),t==="summit"&&this.games.party(),!wt().tour&&(t==="lead"&&Be("Takım sana katıldı","The team has joined you"),t==="summit"&&Be("Zirve. Bütün grup arkanda","The summit. The whole group is behind you"))}discover(t){if(!this.wallDown&&this.physics?.wallHit&&(this.wallDown=!0,this.shakeP=ln?0:1,wt().tour||Be("Eski kod duvarı yıkıldı","Legacy code wall demolished")),this.uiT+=t,this.uiT<.1)return;this.uiT=0,this.boardHint();const e=Mi(this.pos.x,this.pos.z).u,n=Gi.find(c=>!wt().visited.includes(c.id));re({progress:e});const i=n?Math.round(Math.hypot(n.x-this.pos.x,n.z-this.pos.z)/10)*10:0,r=wt().goal;if((n?.id!==r?.id||i!==r?.m)&&re({goal:n?{id:n.id,m:i}:null}),this.beacon.visible=!!n&&wt().phase==="drive"&&!wt().tour&&!this.games.busy,n&&this.beacon.position.set(n.x,de(n.x,n.z),n.z),wt().tour)return;let a=null,o=1/0;if(!this.games.busy&&!this.auto)for(const c of or){const h=Math.hypot(c.x-this.pos.x,c.z-this.pos.z),u=c.type==="station"?24:17;h<u&&h/u<o&&(o=h/u,a=c)}const l=this.vel.length()>32;a?.type==="station"&&!wt().visited.includes(a.id)&&!l&&this.visit(a.id),(!l||!a)&&re({poi:this.closeup??a?.id??null})}lens(t,e){const n=innerWidth<innerHeight?t*1.28:t;Math.abs(n-this.camera.fov)<.03||(this.camera.fov=this.snap?n:we(this.camera.fov,n,3,e),this.camera.updateProjectionMatrix())}introCamera(t){this.introT+=t;const e=this.stage,n=innerWidth<innerHeight,i=this.introT,r=wt().year,a=this.pointer;if(!r.done&&wt().phase==="intro"){const u=Math.min(6,Math.floor(Math.max(0,i-.7)/.62));i>.7+6*.62+.75?this.pose(6,!0):u!==r.i&&this.pose(u,!1)}this.settle=ln?r.done?1:0:we(this.settle,r.done?1:0,2.2,t),a.sx=we(a.sx,ln?0:a.x,3,t),a.sy=we(a.sy,ln?0:a.y,3,t);const o=(n?7.4:4.7)+this.settle*1+(ln?0:3*Math.exp(-i*2.2)),l=a.sx*1.1+(ln?0:Math.sin(i*.25)*.12);this.lens(38,t),this.camera.position.set(e.center.x-e.look.x*o+e.right.x*l,e.center.y+1.35-a.sy*.4,e.center.z-e.look.z*o+e.right.z*l),this.camera.lookAt(e.center.x,e.center.y+(n?1.75:1.8),e.center.z),Nr.uR.value=n?.07:.105,this.bloom.strength=.05,this.title.place(this.camera,o+5.6,n?.18:.115,ln?1:Dn(.1,1,i));const c=innerWidth,h=innerHeight;this.camera.setViewOffset(c,h,(.5-this.title.center)*c,n?.1*h:0,c,h)}free(t){for(const e of this.solids){const n=t.x-e.x,i=t.z-e.z;if(Math.hypot(n,i)<e.r+.8&&t.y<e.top+1)return!1}return!0}cruiseYaw=0;aimYaw=0;cruiseCamera(t){const e=this.input.orbit,n=innerWidth<innerHeight;this.cruiseYaw+=t*.11;const i=Dt.yaw+2.4+this.cruiseYaw+e.yaw,r=Math.max(.12,.42+e.pitch),a=21*this.input.zoom*(n?1.35:1),o=Dt.pos,l=xn+2,c=new C(o.x-Math.sin(i)*Math.cos(r)*a,l+Math.sin(r)*a,o.z-Math.cos(i)*Math.cos(r)*a),h=this.snap?1:1-Math.exp(-2.5*t);this.camPos.lerp(c,h),this.camera.position.copy(this.camPos),this.camLook.lerp(new C(o.x,l+1.5,o.z),h),this.camera.lookAt(this.camLook),this.aimYaw=Math.atan2(this.camLook.x-this.camPos.x,this.camLook.z-this.camPos.z),this.lens(50,t),this.snap=!1}gymCamera(t){const e=Ie.gym,n=innerWidth<innerHeight,i=n?1.45:1,r=qe(e,4.4*i,2.6*i),a=qe(e,-.4,.2),o=new C(r.x,e.h+3.3*i,r.z),l=this.snap?1:1-Math.exp(-4*t);this.camPos.lerp(o,l),this.camera.position.copy(this.camPos),this.camLook.lerp(new C(a.x,e.h+.9,a.z),l),this.camera.lookAt(this.camLook),this.lens(46,t),this.snap=!1}follow(t){if(Dt.sailing&&Dt.onDeck(this.pos.x,this.pos.z))return this.cruiseCamera(t);if(wt().run?.id==="gym")return this.gymCamera(t);this.cruiseYaw=0;const e=this.input.orbit,n=innerWidth<innerHeight,i=Math.hypot(this.vel.x,this.vel.z);performance.now()/1e3-e.last>1.6&&i>3&&(e.yaw=we(wr(e.yaw),0,1.6,t),e.pitch=we(e.pitch,0,1.2,t)),!this.auto&&this.vel.x*Math.sin(this.heading)+this.vel.z*Math.cos(this.heading)<-1||(this.camYaw+=wr(this.heading-this.camYaw)*(1-Math.exp(-3.4*t)));const a=this.camYaw+e.yaw,o=Math.max(.03,.23+e.pitch),l=this.mode==="foot"?.6:1,c=(11.5+i*.07)*l*this.input.zoom*(n?1.2:1),h=new C,u=d=>h.set(this.pos.x-Math.sin(a)*Math.cos(o)*d,this.pos.y+1.2+Math.sin(o)*d,this.pos.z-Math.cos(a)*Math.cos(o)*d);let f=c;for(;f>5&&!this.free(u(f));)f-=.8;this.camDist=this.snap||f<this.camDist?f:we(this.camDist,f,2.5,t),u(this.camDist),h.y=Math.max(h.y,de(h.x,h.z)+1.4),this.camPos.y=this.snap?h.y:we(this.camPos.y,h.y,9,t),this.camPos.x=h.x,this.camPos.z=h.z,this.camera.position.copy(this.camPos),this.camLook.set(this.pos.x+Math.sin(a)*5,this.camPos.y-(h.y-this.pos.y-1.9),this.pos.z+Math.cos(a)*5),this.shaky(t),this.camera.lookAt(this.camLook),this.aimYaw=a,this.lens(52+(ln?0:Dn(20,40,i)*15),t),this.snap=!1}shaky(t){if(this.shakeP<.01)return;this.shakeP*=Math.exp(-5*t);const e=this.shakeP*.4;this.camera.position.x+=Math.sin(this.time*71)*e,this.camera.position.y+=Math.sin(this.time*83)*e}tourCamera(t){const[e,n,i,r]=Nu[wt().tour.i%Nu.length],a=Math.sin(this.heading),o=Math.cos(this.heading),l=this.pos,c=new C(l.x-o*e+a*i,l.y+n,l.z+a*e+o*i),h=new C(l.x+a*r,l.y+1.1,l.z+o*r);c.y=Math.max(c.y,de(c.x,c.z)+.9);const u=this.snap?1:1-Math.exp(-7*t);this.camPos.lerp(c,u),this.camLook.lerp(h,this.snap?1:1-Math.exp(-11*t)),this.camera.position.copy(this.camPos),this.shaky(t),this.camera.lookAt(this.camLook),this.lens(50,t),this.snap=!1}closeCamera(t){this.closeT+=t;const e=wt().tour;if(e?.stop&&this.closeT>(this.closeup==="summit"?9:6.5))return this.leg(e.i+1);const n=this.people.cast.find(h=>h.id===this.closeup),i=innerWidth<innerHeight,r=Math.sin(n.face),a=Math.cos(n.face),o=(i?6.8:5.6)-(ln?0:Math.min(this.closeT,9)*.09),l=2.1-Math.min(this.closeT,9)*.05;this.camera.position.set(n.at.x+r*o+a*l,n.at.y+1.25,n.at.z+a*o-r*l);const c=i?0:-1.5;this.camera.lookAt(n.at.x+a*c*-1,n.at.y+(i?1.7:2.25),n.at.z-r*c*-1),this.lens(50,t)}debug={step:t=>{for(let e=0;e<t*60;e++)this.advance(1/60);this.composer.render()},info:()=>({calls:this.renderer.info.render.calls,slow:this.slow,ratio:this.ratio,pos:this.pos.toArray(),heading:this.heading,auto:!!this.auto,u:Mi(this.pos.x,this.pos.z).u,vel:this.vel.length()}),keys:()=>this.input.keys,place:t=>{const e=ye(t,0);this.placeAt(e.x,e.z,e.dir)}};dispose(){this.renderer.setAnimationLoop(null),removeEventListener("resize",this.resize),removeEventListener("pointermove",this.point),this.scene.traverse(t=>{const e=t;e.geometry?.dispose();for(const n of[e.material].flat())n?.map?.dispose(),n?.dispose()}),this.env?.dispose(),this.composer.dispose(),this.renderer.dispose()}}const P1=Object.freeze(Object.defineProperty({__proto__:null,World:T1},Symbol.toStringTag,{value:"Module"}));export{Ke as B,_f as E,Vf as L,te as M,Hn as Q,R1 as S,C as V,Bc as W,zn as a,Ci as b,Gn as c,ye as d,de as e,C1 as f,Wf as g,fs as h,P1 as i,so as p,Oc as s};
