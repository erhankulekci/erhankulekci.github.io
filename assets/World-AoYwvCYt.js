const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./physics-Bg6UADUi.js","./index-CnggBGKx.js","./index-6Ud2ynpk.css"])))=>i.map(i=>d[i]);
import{s as ds,p as _l,a as lh,g as bo,b as wt,c as re,m as wo,d as Eo,e as Rr,t as Be,_ as ud,f as ch}from"./index-CnggBGKx.js";/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pc="188",fd=0,hh=1,dd=2,Dr=1,pd=2,Cr=3,ys=0,Sn=1,en=2,xs=0,Nr=1,js=2,uh=3,fh=4,md=5,$s=100,gd=101,xd=102,vd=103,_d=104,Md=200,yd=201,Sd=202,bd=203,qu=204,Yu=205,wd=206,Ed=207,Td=208,Ad=209,Rd=210,Cd=211,Pd=212,Ld=213,Id=214,Ml=0,yl=1,Sl=2,kr=3,bl=4,wl=5,El=6,Tl=7,Ku=0,Dd=1,Nd=2,Ai=0,mc=1,gc=2,xc=3,mo=4,vc=5,_c=6,Mc=7,$u=300,qi=301,Ss=302,Wa=303,Xa=304,Al=1e3,Ti=1001,Rl=1002,Fe=1003,To=1004,dh=1005,_n=1006,Ud=1007,tr=1008,Un=1009,Zu=1010,Ju=1011,Gr=1012,yc=1013,hi=1014,zn=1015,ln=1016,Sc=1017,bc=1018,er=1020,Qu=35902,ju=35899,tf=1021,ef=1022,li=1023,Pi=1026,Si=1027,go=1028,wc=1029,bs=1030,Ec=1031,Tc=1033,qa=33776,Ya=33777,Ka=33778,$a=33779,Cl=35840,Pl=35841,Ll=35842,Il=35843,Dl=36196,Nl=37492,Ul=37496,zl=37488,Fl=37489,ja=37490,Ol=37491,Bl=37808,kl=37809,Gl=37810,Hl=37811,Vl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Kl=37817,$l=37818,Zl=37819,Jl=37820,Ql=37821,jl=36492,tc=36494,ec=36495,nc=36283,ic=36284,to=36285,sc=36286,zd=3200,rc=0,Fd=1,Gi="",Ve="srgb",eo="srgb-linear",no="linear",Me="srgb",Ao=7680,Od=519,Bd=512,kd=513,Gd=514,nf=515,Hd=516,Vd=517,sf=518,rf=519,af=35044,of=35048,ph="300 es",Qn=2e3,Hr=2001;function Wd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xd(){const s=io("canvas");return s.style.display="block",s}const mh={};function so(...s){const t="THREE."+s.shift();console.log(t,...s)}function lf(s){const t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Wt(...s){s=lf(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function me(...s){s=lf(s);const t="THREE."+s.shift();{const e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function jn(...s){const t=s.join(" ");t in mh||(mh[t]=!0,Wt(...s))}function qd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Yd={[Ml]:Ml,[Sl]:El,[bl]:bl,[kr]:wl,[yl]:yl,[El]:Sl,[Tl]:Tl,[wl]:kr};class Ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const i=n[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ro=Math.PI/180,ro=180/Math.PI;function Ji(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[s&255]+rn[s>>8&255]+rn[s>>16&255]+rn[s>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Kd(s,t){return(s%t+t)%t}function Co(s,t,e){return(1-e)*s+e*t}function ac(s){return Math.pow(2,Math.floor(Math.log2(s)))}function xo(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function hf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;const e=xo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}class tt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class On{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let g=l*u+c*d+h*p+f*v;g<0&&(u=-u,d=-d,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){const _=Math.acos(g),E=Math.sin(_);m=Math.sin(m*_)/E,o=Math.sin(o*_)/E,l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+v*o}else{l=l*m+u*o,c=c*m+d*o,h=h*m+p*o,f=f*m+v*o;const _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),f=o(r/2),u=l(n/2),d=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>f){const d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>f){const d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+f-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=i+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new C,gh=new On;class $t{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],E=i[4],M=i[7],T=i[2],w=i[5],x=i[8];return r[0]=a*v+o*_+l*T,r[3]=a*g+o*E+l*w,r[6]=a*m+o*M+l*x,r[1]=c*v+h*_+f*T,r[4]=c*g+h*E+f*w,r[7]=c*m+h*M+f*x,r[2]=u*v+d*_+p*T,r[5]=u*g+d*E+p*w,r[8]=u*m+d*M+p*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return t[0]=f*v,t[1]=(i*c-h*n)*v,t[2]=(o*n-i*a)*v,t[3]=u*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lo.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lo.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Lo=new $t,xh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){const s={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Gi?no:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[eo]:{primaries:t,whitePoint:n,transfer:no,toXYZ:xh,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:xh,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),s}const ce=$d();function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Rs;class Zd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Rs===void 0&&(Rs=io("canvas")),Rs.width=t.width,Rs.height=t.height;const i=Rs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Rs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=io("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Jd=0;class Ac{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Io(i[a].image)):r.push(Io(i[a]))}else r=Io(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Io(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}let Qd=0;const Do=new C;class cn extends Ts{constructor(t=cn.DEFAULT_IMAGE,e=cn.DEFAULT_MAPPING,n=Ti,i=Ti,r=_n,a=tr,o=li,l=Un,c=cn.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Ji(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Do).x}get height(){return this.source.getSize(Do).y}get depth(){return this.source.getSize(Do).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Al:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case Rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Al:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case Rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=$u;cn.DEFAULT_ANISOTROPY=1;class Pe{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){const e=te(t.w,-1,1);this.w=2*Math.acos(e);const n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,M=(d+1)/2,T=(m+1)/2,w=(h+u)/4,x=(f+v)/4,S=(p+g)/4;return E>M&&E>T?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=w/n,r=x/n):M>T?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=w/i,r=S/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jd extends Ts{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){const o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}const i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ac(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends jd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uf extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class tp extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ae{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,c,h,f,u,d,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,v,g)}set(t,e,n,i,r,a,o,l,c,h,f,u,d,p,v,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,i=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){const u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){const u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){const u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){const i=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),Di.crossVectors(n,In),Di.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Di.crossVectors(n,In)),Di.normalize(),ia.crossVectors(In,Di),i[0]=Di.x,i[4]=ia.x,i[8]=In.x,i[1]=Di.y,i[5]=ia.y,i[9]=In.y,i[2]=Di.z,i[6]=ia.z,i[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],E=n[7],M=n[11],T=n[15],w=i[0],x=i[4],S=i[8],P=i[12],A=i[1],N=i[5],U=i[9],D=i[13],L=i[2],O=i[6],V=i[10],G=i[14],J=i[3],W=i[7],Q=i[11],at=i[15];return r[0]=a*w+o*A+l*L+c*J,r[4]=a*x+o*N+l*O+c*W,r[8]=a*S+o*U+l*V+c*Q,r[12]=a*P+o*D+l*G+c*at,r[1]=h*w+f*A+u*L+d*J,r[5]=h*x+f*N+u*O+d*W,r[9]=h*S+f*U+u*V+d*Q,r[13]=h*P+f*D+u*G+d*at,r[2]=p*w+v*A+g*L+m*J,r[6]=p*x+v*N+g*O+m*W,r[10]=p*S+v*U+g*V+m*Q,r[14]=p*P+v*D+g*G+m*at,r[3]=_*w+E*A+M*L+T*J,r[7]=_*x+E*N+M*O+T*W,r[11]=_*S+E*U+M*V+T*Q,r[15]=_*P+E*D+M*G+T*at,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=l*d-c*u,E=o*d-c*f,M=o*u-l*f,T=a*d-c*h,w=a*u-l*h,x=a*f-o*h;return e*(v*_-g*E+m*M)-n*(p*_-g*T+m*w)+i*(p*E-v*T+m*x)-r*(p*M-v*w+g*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-n*a,E=e*l-i*a,M=e*c-r*a,T=n*l-i*o,w=n*c-r*o,x=i*c-r*l,S=h*v-f*p,P=h*g-u*p,A=h*m-d*p,N=f*g-u*v,U=f*m-d*v,D=u*m-d*g,L=_*D-E*U+M*N+T*A-w*P+x*S;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return t[0]=(o*D-l*U+c*N)*O,t[1]=(i*U-n*D-r*N)*O,t[2]=(v*x-g*w+m*T)*O,t[3]=(u*w-f*x-d*T)*O,t[4]=(l*A-a*D-c*P)*O,t[5]=(e*D-i*A+r*P)*O,t[6]=(g*M-p*x-m*E)*O,t[7]=(h*x-u*M+d*E)*O,t[8]=(a*U-o*A+c*S)*O,t[9]=(n*A-e*U-r*S)*O,t[10]=(p*w-v*M+m*_)*O,t[11]=(f*M-h*w-d*_)*O,t[12]=(o*P-a*N-l*S)*O,t[13]=(e*N-n*P+i*S)*O,t[14]=(v*E-p*T-g*_)*O,t[15]=(h*T-f*E+u*_)*O,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,g=a*f,m=o*f,_=l*c,E=l*h,M=l*f,T=n.x,w=n.y,x=n.z;return i[0]=(1-(v+m))*T,i[1]=(d+M)*T,i[2]=(p-E)*T,i[3]=0,i[4]=(d-M)*w,i[5]=(1-(u+m))*w,i[6]=(g+_)*w,i[7]=0,i[8]=(p+E)*x,i[9]=(g-_)*x,i[10]=(1-(u+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Cs.set(i[0],i[1],i[2]).length();const o=Cs.set(i[4],i[5],i[6]).length(),l=Cs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),qn.copy(this);const c=1/a,h=1/o,f=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=f,qn.elements[9]*=f,qn.elements[10]*=f,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Qn,l=!1){const c=this.elements,h=2*r/(e-t),f=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Qn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Qn,l=!1){const c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i);let p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Qn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Cs=new C,qn=new ae,ep=new C(0,0,0),np=new C(1,1,1),Di=new C,ia=new C,In=new C,_h=new ae,Mh=new On;class Yi{constructor(t=0,e=0,n=0,i=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _h.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class ff{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ip=0;const yh=new C,Ps=new On,pi=new ae,sa=new C,fr=new C,sp=new C,rp=new On,Sh=new C(1,0,0),bh=new C(0,1,0),wh=new C(0,0,1),Eh={type:"added"},ap={type:"removed"},Ls={type:"childadded",child:null},No={type:"childremoved",child:null};let Uo=!0,zo=!0;class hn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const t=new C,e=new Yi,n=new On,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new $t}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Uo,this.matrixWorldAutoUpdate=zo,this.matrixWorldNeedsUpdate=!1,this.layers=new ff,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(bh,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return yh.copy(t).applyQuaternion(this.quaternion),this.position.add(yh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(bh,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(fr,sa,this.up):pi.lookAt(sa,fr,this.up),this.quaternion.setFromRotationMatrix(pi),i&&(pi.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(pi),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo=t}}hn.DEFAULT_UP=new C(0,1,0);class Kt extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const op={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(op)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},es={h:0,s:0,l:0};function Oo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=Kd(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Oo(a,r,t+1/3),this.g=Oo(a,r,t),this.b=Oo(a,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return ce.workingToColorSpace(an.copy(this),t),Math.round(te(an.r*255,0,255))*65536+Math.round(te(an.g*255,0,255))*256+Math.round(te(an.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(an.copy(this),e);const n=an.r,i=an.g,r=an.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ve){ce.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,i=an.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(es),Yn.s===0&&(Yn.h=es.h),es.s===0&&(es.h=Yn.h);const n=Co(Yn.h,es.h,e),i=Co(Yn.s,es.s,e),r=Co(Yn.l,es.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new Lt;Lt.NAMES=df;class Rc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new Rc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Th extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Kn=new C,mi=new C,Bo=new C,gi=new C,Is=new C,Ds=new C,Ah=new C,ko=new C,Go=new C,Ho=new C,Vo=new Pe,Wo=new Pe,Xo=new Pe;class bi{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Kn.subVectors(t,e),i.cross(Kn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Kn.subVectors(i,e),mi.subVectors(n,e),Bo.subVectors(t,e);const a=Kn.dot(Kn),o=Kn.dot(mi),l=Kn.dot(Bo),c=mi.dot(mi),h=mi.dot(Bo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Vo.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Vo.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Vo,r.x),a.addScaledVector(Wo,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(t,e,n,i){return Kn.subVectors(n,e),mi.subVectors(t,e),Kn.cross(mi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Kn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Kn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return bi.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;Is.subVectors(i,n),Ds.subVectors(r,n),ko.subVectors(t,n);const l=Is.dot(ko),c=Ds.dot(ko);if(l<=0&&c<=0)return e.copy(n);Go.subVectors(t,i);const h=Is.dot(Go),f=Ds.dot(Go);if(h>=0&&f<=h)return e.copy(i);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Is,a);Ho.subVectors(t,r);const d=Is.dot(Ho),p=Ds.dot(Ho);if(p>=0&&d<=p)return e.copy(r);const v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ds,o);const g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return Ah.subVectors(r,i),o=(f-h)/(f-h+(d-p)),e.copy(i).addScaledVector(Ah,o);const m=1/(g+v+u);return a=v*m,o=u*m,e.copy(n).addScaledVector(Is,a).addScaledVector(Ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class As{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(dr),aa.subVectors(this.max,dr),Ns.subVectors(t.a,dr),Us.subVectors(t.b,dr),zs.subVectors(t.c,dr),!qo(lp,Ns,Us,zs,aa)))return!1;Ni.subVectors(Us,Ns),Ui.subVectors(zs,Us),ns.subVectors(Ns,zs);let e=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-ns.z,ns.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,ns.z,0,-ns.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-ns.y,ns.x,0];return qo(e,Ns,Us,zs,aa)?(oa.crossVectors(Ni,Ui),e=[oa.x,oa.y,oa.z],qo(e,Ns,Us,zs,aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const xi=[new C,new C,new C,new C,new C,new C,new C,new C],$n=new C,ra=new As,Ns=new C,Us=new C,zs=new C,Ni=new C,Ui=new C,ns=new C,dr=new C,aa=new C,oa=new C,is=new C,lp=[1,0,0,0,1,0,0,0,1];function qo(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){is.fromArray(s,r);const o=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const He=new C,la=new tt;let cp=0;class wn extends Ts{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=af,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?xo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.array)}}class pf extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class mf extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const hp=new As,pr=new C,Yo=new C;class ta{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):hp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);const e=pr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(pr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Yo)),this.expandByPoint(pr.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let up=0;const Bn=new ae,Ko=new hn,Fs=new C,Dn=new As,mr=new As,ei=new C,ca=new C,ha=new C;class Xe extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wd(t)?mf:pf)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,n){return Bn.makeTranslation(t,e,n),this.applyMatrix4(Bn),this}scale(t,e,n){return Bn.makeScale(t,e,n),this.applyMatrix4(Bn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ge(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ca.addVectors(this.boundingBox.min,Dn.min),ha.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(ca),this.boundingBox.expandByPoint(ha)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ta);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(ca.addVectors(Dn.min,mr.min),ha.addVectors(Dn.max,mr.max),Dn.expandByPoint(ca),Dn.expandByPoint(ha)):(Dn.expandByPoint(mr.min),Dn.expandByPoint(mr.max))}Dn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(t,c),ei.add(Fs)),i=Math.max(i,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new C,l[P]=new C;const h=new C,f=new C,u=new C,d=new tt,p=new tt,v=new tt,g=new C,m=new C;function _(P,A,N){c[P]=c[A]=c[N]=1,h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),v.sub(d);const U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(g.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(U),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(U),o[P].add(g),o[A].add(g),o[N].add(g),l[P].add(m),l[A].add(m),l[N].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,A=E.length;P<A;++P){const N=E[P],U=N.start,D=N.count;for(let L=U,O=Math.min(t.count,U+D);L<O;L+=3)_(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new C,T=new C,w=new C,x=new C;function S(P){w.fromBufferAttribute(i,P),x.copy(w);const A=o[P];M.copy(A),M.sub(w.multiplyScalar(w.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,A);const U=T.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,A=n.count;P<A;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,f=new C;if(t)for(let u=0,d=t.count;u<d;u+=3){const p=t.getX(u+0),v=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h);let d=0,p=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new wn(u,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class fp{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=af,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Rh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Rh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Rh(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ji()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const dn=new C;class ao{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?xo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ao(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cf(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):hf(t,this.data.array)}}const $o=new C,dp=new C,pp=new $t;class Bi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=$o.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const i=t.delta($o),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pp.getNormalMatrix(t),i=this.coplanarPoint($o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let mp=0;class ar extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Nr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class gf extends ar{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Os;const gr=new C,Bs=new C,ks=new C,Gs=new tt,xr=new tt,xf=new ae,ua=new C,vr=new C,fa=new C,Ch=new tt,Zo=new tt,Ph=new tt;class gp extends hn{constructor(t=new gf){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fp(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new ao(n,3,0,!1)),Os.setAttribute("uv",new ao(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),xf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-ks.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;da(ua.set(-.5,-.5,0),ks,a,Bs,i,r),da(vr.set(.5,-.5,0),ks,a,Bs,i,r),da(fa.set(.5,.5,0),ks,a,Bs,i,r),Ch.set(0,0),Zo.set(1,0),Ph.set(1,1);let o=t.ray.intersectTriangle(ua,vr,fa,!1,gr);if(o===null&&(da(vr.set(-.5,.5,0),ks,a,Bs,i,r),Zo.set(0,1),o=t.ray.intersectTriangle(ua,fa,vr,!1,gr),o===null))return;const l=t.ray.origin.distanceTo(gr);l<t.near||l>t.far||e.push({distance:l,point:gr.clone(),uv:bi.getInterpolation(gr,ua,vr,fa,Ch,Zo,Ph,new tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}}function da(s,t,e,n,i,r){Gs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(xr.x=r*Gs.x-i*Gs.y,xr.y=i*Gs.x+r*Gs.y):xr.copy(Gs),s.copy(t),s.x+=xr.x,s.y+=xr.y,s.applyMatrix4(xf)}const vi=new C,Jo=new C,pa=new C,ma=new C;class xp{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jo.copy(t).add(e).multiplyScalar(.5),pa.copy(e).sub(t).normalize(),ma.copy(this.origin).sub(Jo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(pa),o=ma.dot(this.direction),l=-ma.dot(pa),c=ma.lengthSq(),h=Math.abs(1-a*a);let f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){const v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Jo).addScaledVector(pa,u),d}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);const n=vi.dot(this.direction),i=vi.dot(vi)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,E=n.z-a.z,M=Math.abs(l),T=Math.abs(c),w=Math.abs(h);let x,S,P,A,N,U,D,L,O,V,G,J;if(M>=T&&M>=w?(P=l,U=f,O=p,J=m,l>=0?(x=c,S=h,A=u,N=d,D=v,L=g,V=_,G=E):(x=h,S=c,A=d,N=u,D=g,L=v,V=E,G=_)):T>=w?(P=c,U=u,O=v,J=_,c>=0?(x=h,S=l,A=d,N=f,D=g,L=p,V=E,G=m):(x=l,S=h,A=f,N=d,D=p,L=g,V=m,G=E)):(P=h,U=d,O=g,J=E,h>=0?(x=l,S=c,A=f,N=u,D=p,L=v,V=m,G=_):(x=c,S=l,A=u,N=f,D=v,L=p,V=_,G=m)),P===0)return null;const W=x/P,Q=S/P,at=1/P,bt=A-W*U,qt=N-Q*U,Y=D-W*O,gt=L-Q*O,Tt=V-W*J,zt=G-Q*J,xt=Tt*gt-zt*Y,Ft=bt*zt-qt*Tt,Ae=Y*qt-gt*bt;if(i){if(xt<0||Ft<0||Ae<0)return null}else if((xt<0||Ft<0||Ae<0)&&(xt>0||Ft>0||Ae>0))return null;const Ot=xt+Ft+Ae;if(Ot===0)return null;const ee=at*(xt*U+Ft*O+Ae*J);return(Ot>0?ee<0:ee>0)?null:this.at(ee/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We extends ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Lh=new ae,ss=new xp,ga=new ta,Ih=new C,xa=new C,va=new C,_a=new C,Dh=new C,Nh=new C,Uh=new C,Ma=new tt,ya=new tt,Sa=new tt,Qo=new Pe,ba=new Pe,zh=new C,wa=new C;class Zt extends hn{constructor(t=new Xe,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){const i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){ba.setScalar(0);for(let c=0,h=a.length;c<h;c++){const f=l[c];f!==0&&(Qo.fromBufferAttribute(a[c],e),o?ba.addScaledVector(Qo,f):ba.addScaledVector(Qo.sub(n),f))}n.add(ba)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(ga.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ga,Ih)===null||ss.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),E=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=E;M<T;M+=3){const w=o.getX(M),x=o.getX(M+1),S=o.getX(M+2);i=Ea(this,m,t,n,c,h,f,w,x,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=o.getX(g),E=o.getX(g+1),M=o.getX(g+2);i=Ea(this,a,t,n,c,h,f,_,E,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const g=u[p],m=a[g.materialIndex],_=Math.max(g.start,d.start),E=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,T=E;M<T;M+=3){const w=M,x=M+1,S=M+2;i=Ea(this,m,t,n,c,h,f,w,x,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=p,m=v;g<m;g+=3){const _=g,E=g+1,M=g+2;i=Ea(this,a,t,n,c,h,f,_,E,M),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function vp(s,t,e,n,i,r,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ys,o),l===null)return null;wa.copy(o),wa.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(wa);return c<e.near||c>e.far?null:{distance:c,point:wa.clone(),object:s}}function Ea(s,t,e,n,i,r,a,o,l,c){s.getVertexAttribute("position",o,xa),s.getVertexAttribute("position",l,va),s.getVertexAttribute("position",c,_a);const h=vp(s,t,e,n,xa,va,_a,zh);if(h){const f=new C;bi.getBarycoord(zh,xa,va,_a,f),i&&(s.getVertexAttribute("uv",o,Ma),s.getVertexAttribute("uv",l,ya),s.getVertexAttribute("uv",c,Sa),h.uv=new tt().addScaledVector(Ma,f.x).addScaledVector(ya,f.y).addScaledVector(Sa,f.z)),r&&(s.getVertexAttribute("uv1",o,Ma),s.getVertexAttribute("uv1",l,ya),s.getVertexAttribute("uv1",c,Sa),h.uv1=new tt().addScaledVector(Ma,f.x).addScaledVector(ya,f.y).addScaledVector(Sa,f.z)),a&&(s.getVertexAttribute("normal",o,Dh),s.getVertexAttribute("normal",l,Nh),s.getVertexAttribute("normal",c,Uh),h.normal=new C().addScaledVector(Dh,f.x).addScaledVector(Nh,f.y).addScaledVector(Uh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new C,materialIndex:0};bi.getNormal(xa,va,_a,u.normal),h.face=u,h.barycoord=f}return h}class Cc extends cn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Fe,h=Fe,f,u){super(null,a,o,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vr extends wn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Hs=new ae,Fh=new ae,Ta=[],Oh=new As,_p=new ae,_r=new Zt,Mr=new ta;class ci extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,_p)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new As),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Oh.copy(t.boundingBox).applyMatrix4(Hs),this.boundingBox.union(Oh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ta),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Hs),Mr.copy(t.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),Fh.multiplyMatrices(n,Hs),_r.matrixWorld=Fh,_r.raycast(t,Ta);for(let a=0,o=Ta.length;a<o;a++){const l=Ta[a];l.instanceId=r,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(i*this.count),i,this.count,go,zn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const rs=new ta,Mp=new tt(.5,.5),Aa=new C;class Wr{constructor(t=new Bi,e=new Bi,n=new Bi,i=new Bi,r=new Bi,a=new Bi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn,n=!1){const i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],E=r[13],M=r[14],T=r[15];if(i[0].setComponents(c-a,d-h,m-p,T-_).normalize(),i[1].setComponents(c+a,d+h,m+p,T+_).normalize(),i[2].setComponents(c+o,d+f,m+v,T+E).normalize(),i[3].setComponents(c-o,d-f,m-v,T-E).normalize(),n)i[4].setComponents(l,u,g,M).normalize(),i[5].setComponents(c-l,d-u,m-g,T-M).normalize();else if(i[4].setComponents(c-l,d-u,m-g,T-M).normalize(),e===Qn)i[5].setComponents(c+l,d+u,m+g,T+M).normalize();else if(e===Hr)i[5].setComponents(l,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);const e=Mp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Aa.x=i.normal.x>0?t.max.x:t.min.x,Aa.y=i.normal.y>0?t.max.y:t.min.y,Aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Bh=new ae;class Pc{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){const r=e[i];Bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Wr),n[i].setFromProjectionMatrix(Bh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Wr),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new Pc().copy(this)}}class vf extends cn{constructor(t=[],e=qi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ui extends cn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nr extends cn{constructor(t,e,n=hi,i,r,a,o=Fe,l=Fe,c,h=Pi,f=1){if(h!==Pi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ac(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class _f extends nr{constructor(t,e=hi,n=qi,i,r,a=Fe,o=Fe,l,c=Pi){const h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Mf extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class $e extends Xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2));function p(v,g,m,_,E,M,T,w,x,S,P){const A=M/x,N=T/S,U=M/2,D=T/2,L=w/2,O=x+1,V=S+1;let G=0,J=0;const W=new C;for(let Q=0;Q<V;Q++){const at=Q*N-D;for(let bt=0;bt<O;bt++){const qt=bt*A-U;W[v]=qt*_,W[g]=at*E,W[m]=L,c.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=w>0?1:-1,h.push(W.x,W.y,W.z),f.push(bt/x),f.push(1-Q/S),G+=1}}for(let Q=0;Q<S;Q++)for(let at=0;at<x;at++){const bt=u+at+O*Q,qt=u+at+O*(Q+1),Y=u+(at+1)+O*(Q+1),gt=u+(at+1)+O*Q;l.push(bt,qt,gt),l.push(qt,Y,gt),J+=6}o.addGroup(d,J,P),d+=J,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Gn extends Xe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,v=i+1,g=new C,m=new C;for(let _=0;_<=p;_++){let E=0,M=0,T=0,w=0;if(_<=n){const P=_/n,A=P*Math.PI/2;M=-h-t*Math.cos(A),T=t*Math.sin(A),w=-t*Math.cos(A),E=P*f}else if(_<=n+r){const P=(_-n)/r;M=-h+P*e,T=t,w=0,E=f+P*u}else{const P=(_-n-r)/n,A=P*Math.PI/2;M=h+t*Math.sin(A),T=t*Math.cos(A),w=t*Math.sin(A),E=f+u+P*f}const x=Math.max(0,Math.min(1,E/d));let S=0;_===0?S=-.5/i:_===p&&(S=.5/i);for(let P=0;P<=i;P++){const A=P/i,N=A*Math.PI*2,U=Math.sin(N),D=Math.cos(N);m.x=-T*D,m.y=M,m.z=T*U,o.push(m.x,m.y,m.z),g.set(-T*D,w,T*U),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+S,x)}if(_>0){const P=(_-1)*v;for(let A=0;A<i;A++){const N=P+A,U=P+A+1,D=_*v+A,L=_*v+A+1;a.push(N,U,D),a.push(U,L,D)}}}this.setIndex(a),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Lc extends Xe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new C,h=new tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){const d=n+f/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(o,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Li extends Xe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],u=[],d=[];let p=0;const v=[],g=n/2;let m=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ge(f,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(d,2));function _(){const M=new C,T=new C;let w=0;const x=(e-t)/n;for(let S=0;S<=r;S++){const P=[],A=S/r,N=A*(e-t)+t;for(let U=0;U<=i;U++){const D=U/i,L=D*l+o,O=Math.sin(L),V=Math.cos(L);T.x=N*O,T.y=-A*n+g,T.z=N*V,f.push(T.x,T.y,T.z),M.set(O,x,V).normalize(),u.push(M.x,M.y,M.z),d.push(D,1-A),P.push(p++)}v.push(P)}for(let S=0;S<i;S++)for(let P=0;P<r;P++){const A=v[P][S],N=v[P+1][S],U=v[P+1][S+1],D=v[P][S+1];(t>0||P!==0)&&(h.push(A,N,D),w+=3),(e>0||P!==r-1)&&(h.push(N,U,D),w+=3)}c.addGroup(m,w,0),m+=w}function E(M){const T=p,w=new tt,x=new C;let S=0;const P=M===!0?t:e,A=M===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,g*A,0),u.push(0,A,0),d.push(.5,.5),p++;const N=p;for(let U=0;U<=i;U++){const L=U/i*l+o,O=Math.cos(L),V=Math.sin(L);x.x=P*V,x.y=g*A,x.z=P*O,f.push(x.x,x.y,x.z),u.push(0,A,0),w.x=O*.5+.5,w.y=V*.5*A+.5,d.push(w.x,w.y),p++}for(let U=0;U<i;U++){const D=T+U,L=N+U;M===!0?h.push(L,L+1,D):h.push(L+1,L,D),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ic extends Li{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ic(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Dc extends Xe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(r.slice(),3)),this.setAttribute("uv",new ge(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const E=new C,M=new C,T=new C;for(let w=0;w<e.length;w+=3)d(e[w+0],E),d(e[w+1],M),d(e[w+2],T),l(E,M,T,_)}function l(_,E,M,T){const w=T+1,x=[];for(let S=0;S<=w;S++){x[S]=[];const P=_.clone().lerp(M,S/w),A=E.clone().lerp(M,S/w),N=w-S;for(let U=0;U<=N;U++)U===0&&S===w?x[S][U]=P:x[S][U]=P.clone().lerp(A,U/N)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){const A=Math.floor(P/2);P%2===0?(u(x[S][A+1]),u(x[S+1][A]),u(x[S][A])):(u(x[S][A+1]),u(x[S+1][A+1]),u(x[S+1][A]))}}function c(_){const E=new C;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(_),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){const _=new C;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];const M=g(_)/2/Math.PI+.5,T=m(_)/Math.PI+.5;a.push(M,1-T)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){const E=a[_+0],M=a[_+2],T=a[_+4],w=Math.max(E,M,T),x=Math.min(E,M,T);w>.9&&x<.1&&(E<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),T<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,E){const M=_*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function p(){const _=new C,E=new C,M=new C,T=new C,w=new tt,x=new tt,S=new tt;for(let P=0,A=0;P<r.length;P+=9,A+=6){_.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),w.set(a[A+0],a[A+1]),x.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),T.copy(_).add(E).add(M).divideScalar(3);const N=g(T);v(w,A+0,_,N),v(x,A+2,E,N),v(S,A+4,M,N)}}function v(_,E,M,T){T<0&&_.x===1&&(a[E]=_.x-1),M.x===0&&M.z===0&&(a[E]=T/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dc(t.vertices,t.indices,t.radius,t.detail)}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],u=n[i+1]-h,d=(a-h)/u;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new tt:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,i=[],r=[],a=[],o=new C,l=new ae;for(let d=0;d<=t;d++){const p=d/t;i[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(te(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],d*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Nc extends fi{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new tt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yp extends Nc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Uc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,i(a,o,u,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const kh=new C,Gh=new C,jo=new Uc,tl=new Uc,el=new Uc;class zc extends fi{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Gh.subVectors(i[0],i[1]).add(i[0]),c=Gh);const f=i[o%r],u=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(kh.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=kh),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),jo.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,g),tl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,g),el.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(jo.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),tl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),el.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(jo.calc(l),tl.calc(l),el.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hh(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Sp(s,t){const e=1-s;return e*e*t}function bp(s,t){return 2*(1-s)*s*t}function wp(s,t){return s*s*t}function Ur(s,t,e,n){return Sp(s,t)+bp(s,e)+wp(s,n)}function Ep(s,t){const e=1-s;return e*e*e*t}function Tp(s,t){const e=1-s;return 3*e*e*s*t}function Ap(s,t){return 3*(1-s)*s*s*t}function Rp(s,t){return s*s*s*t}function zr(s,t,e,n,i){return Ep(s,t)+Tp(s,e)+Ap(s,n)+Rp(s,i)}class yf extends fi{constructor(t=new tt,e=new tt,n=new tt,i=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,i.x,r.x,a.x,o.x),zr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cp extends fi{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zr(t,i.x,r.x,a.x,o.x),zr(t,i.y,r.y,a.y,o.y),zr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Sf extends fi{constructor(t=new tt,e=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new tt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pp extends fi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bf extends fi{constructor(t=new tt,e=new tt,n=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new tt){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,i.x,r.x,a.x),Ur(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lp extends fi{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Ur(t,i.x,r.x,a.x),Ur(t,i.y,r.y,a.y),Ur(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wf extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new tt){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(Hh(o,l.x,c.x,h.x,f.x),Hh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new tt().fromArray(i))}return this}}var oc=Object.freeze({__proto__:null,ArcCurve:yp,CatmullRomCurve3:zc,CubicBezierCurve:yf,CubicBezierCurve3:Cp,EllipseCurve:Nc,LineCurve:Sf,LineCurve3:Pp,QuadraticBezierCurve:bf,QuadraticBezierCurve3:Lp,SplineCurve:wf});class Ip extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new oc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class oo extends Ip{constructor(t){super(),this.type="Path",this.currentPoint=new tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Sf(this.currentPoint.clone(),new tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new bf(this.currentPoint.clone(),new tt(t,e),new tt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new yf(this.currentPoint.clone(),new tt(t,e),new tt(n,i),new tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new wf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Nc(t,e,n,i,r,a,o,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fc extends oo{constructor(t){super(t),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new oo().fromJSON(i))}return this}}function Dp(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Ef(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Op(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,f=l;for(let u=e;u<i;u+=e){const d=s[u],p=s[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Xr(r,a,e,o,l,c,0),a}function Ef(s,t,e,n,i){let r;if(i===$p(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Vh(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Vh(a/n|0,s[a],s[a+1],r);return r&&ir(r,r.next)&&(Yr(r),r=r.next),r}function ws(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ir(e,e.next)||De(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Vp(s,n,i,r);let o=s;for(;s.prev!==s.next;){const l=s.prev,c=s.next;if(r?Up(s,n,i,r):Np(s)){t.push(l.i,s.i,c.i),Yr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=zp(ws(s),t),Xr(s,t,e,n,i,r,2)):a===2&&Fp(s,t,e,n,i,r):Xr(ws(s),t,e,n,i,r,1);break}}}function Np(s){const t=s.prev,e=s,n=s.next;if(De(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),f=Math.min(o,l,c),u=Math.max(i,r,a),d=Math.max(o,l,c);let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Pr(i,o,r,l,a,c,p.x,p.y)&&De(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Up(s,t,e,n){const i=s.prev,r=s,a=s.next;if(De(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),g=Math.max(h,f,u),m=lc(d,p,t,e,n),_=lc(v,g,t,e,n);let E=s.prevZ,M=s.nextZ;for(;E&&E.z>=m&&M&&M.z<=_;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=g&&E!==i&&E!==a&&Pr(o,h,l,f,c,u,E.x,E.y)&&De(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&Pr(o,h,l,f,c,u,M.x,M.y)&&De(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=d&&E.x<=v&&E.y>=p&&E.y<=g&&E!==i&&E!==a&&Pr(o,h,l,f,c,u,E.x,E.y)&&De(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=g&&M!==i&&M!==a&&Pr(o,h,l,f,c,u,M.x,M.y)&&De(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zp(s,t){let e=s;do{const n=e.prev,i=e.next.next;!ir(n,i)&&Af(n,e,e.next,i)&&qr(n,i)&&qr(i,n)&&(t.push(n.i,e.i,i.i),Yr(e),Yr(e.next),e=s=i),e=e.next}while(e!==s);return ws(e)}function Fp(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&qp(a,o)){let l=Rf(a,o);a=ws(a,a.next),l=ws(l,l.next),Xr(a,t,e,n,i,r,0),Xr(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Op(s,t,e,n){const i=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Ef(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Xp(c))}i.sort(Bp);for(let r=0;r<i.length;r++)e=kp(i[r],e);return e}function Bp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function kp(s,t){const e=Gp(s,t);if(!e)return t;const n=Rf(e,s);return ws(n,n.next),ws(e,e.next)}function Gp(s,t){let e=t;const n=s.x,i=s.y;let r=-1/0,a;if(ir(s,e))return e;do{if(ir(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){const f=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Tf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){const f=Math.abs(i-e.y)/(n-e.x);qr(e,s)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Hp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Hp(s,t){return De(s.prev,s,t.prev)<0&&De(t.next,s,s.next)<0}function Vp(s,t,e,n){let i=s;do i.z===0&&(i.z=lc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Wp(i)}function Wp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function lc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Xp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Tf(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Pr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&Tf(s,t,e,n,i,r,a,o)}function qp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Yp(s,t)&&(qr(s,t)&&qr(t,s)&&Kp(s,t)&&(De(s.prev,s,t.prev)||De(s,t.prev,t))||ir(s,t)&&De(s.prev,s,s.next)>0&&De(t.prev,t,t.next)>0)}function De(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ir(s,t){return s.x===t.x&&s.y===t.y}function Af(s,t,e,n){const i=Ca(De(s,t,e)),r=Ca(De(s,t,n)),a=Ca(De(e,n,s)),o=Ca(De(e,n,t));return!!(i!==r&&a!==o||i===0&&Ra(s,e,t)||r===0&&Ra(s,n,t)||a===0&&Ra(e,s,n)||o===0&&Ra(e,t,n))}function Ra(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ca(s){return s>0?1:s<0?-1:0}function Yp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Af(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qr(s,t){return De(s.prev,s,s.next)<0?De(s,t,s.next)>=0&&De(s,s.prev,t)>=0:De(s,t,s.prev)<0||De(s,s.next,t)<0}function Kp(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Rf(s,t){const e=cc(s.i,s.x,s.y),n=cc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Vh(s,t,e,n){const i=cc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Yr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function cc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $p(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class Zp{static triangulate(t,e,n=2){return Dp(t,e,n)}}class ps{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return ps.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Wh(t),Xh(n,t);let a=t.length;e.forEach(Wh);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Xh(n,e[l]);const o=Zp.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Wh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Xh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Oc extends Xe{constructor(t=new Fc([new tt(.5,.5),new tt(-.5,.5),new tt(-.5,-.5),new tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new ge(i,3)),this.setAttribute("uv",new ge(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Jp;let E,M=!1,T,w,x,S;if(m){E=m.getSpacedPoints(h),M=!0,u=!1;const j=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,j),w=new C,x=new C,S=new C}u||(g=0,d=0,p=0,v=0);const P=o.extractPoints(c);let A=P.shape;const N=P.holes;!ps.isClockWise(A)&&(A=A.reverse());for(let j=0,ct=N.length;j<ct;j++){const rt=N[j];ps.isClockWise(rt)&&(N[j]=rt.reverse())}function D(j){const rt=10000000000000001e-36;let Et=j[0];for(let pt=1;pt<=j.length;pt++){const Yt=pt%j.length,Nt=j[Yt],ne=Nt.x-Et.x,oe=Nt.y-Et.y,xe=ne*ne+oe*oe,F=Math.max(Math.abs(Nt.x),Math.abs(Nt.y),Math.abs(Et.x),Math.abs(Et.y)),ke=rt*F*F;if(xe<=ke){j.splice(Yt,1),pt--;continue}Et=Nt}}D(A),N.forEach(D);const L=N.length,O=A;for(let j=0;j<L;j++){const ct=N[j];A=A.concat(ct)}function V(j,ct,rt){return ct||me("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ct,rt)}const G=A.length;function J(j,ct,rt){let Et,pt,Yt;const Nt=j.x-ct.x,ne=j.y-ct.y,oe=rt.x-j.x,xe=rt.y-j.y,F=Nt*Nt+ne*ne,ke=Nt*xe-ne*oe;if(Math.abs(ke)>Number.EPSILON){const ie=Math.sqrt(F),Se=Math.sqrt(oe*oe+xe*xe),ot=ct.x-ne/ie,Ne=ct.y+Nt/ie,Bt=rt.x-xe/Se,Xt=rt.y+oe/Se,R=((Bt-ot)*xe-(Xt-Ne)*oe)/(Nt*xe-ne*oe);Et=ot+Nt*R-j.x,pt=Ne+ne*R-j.y;const y=Et*Et+pt*pt;if(y<=2)return new tt(Et,pt);Yt=Math.sqrt(y/2)}else{let ie=!1;Nt>Number.EPSILON?oe>Number.EPSILON&&(ie=!0):Nt<-Number.EPSILON?oe<-Number.EPSILON&&(ie=!0):Math.sign(ne)===Math.sign(xe)&&(ie=!0),ie?(Et=-ne,pt=Nt,Yt=Math.sqrt(F)):(Et=Nt,pt=ne,Yt=Math.sqrt(F/2))}return new tt(Et/Yt,pt/Yt)}const W=[];for(let j=0,ct=O.length,rt=ct-1,Et=j+1;j<ct;j++,rt++,Et++)rt===ct&&(rt=0),Et===ct&&(Et=0),W[j]=J(O[j],O[rt],O[Et]);const Q=[];let at,bt=W.concat();for(let j=0,ct=L;j<ct;j++){const rt=N[j];at=[];for(let Et=0,pt=rt.length,Yt=pt-1,Nt=Et+1;Et<pt;Et++,Yt++,Nt++)Yt===pt&&(Yt=0),Nt===pt&&(Nt=0),at[Et]=J(rt[Et],rt[Yt],rt[Nt]);Q.push(at),bt=bt.concat(at)}let qt;if(g===0)qt=ps.triangulateShape(O,N);else{const j=[],ct=[];for(let rt=0;rt<g;rt++){const Et=rt/g,pt=d*Math.cos(Et*Math.PI/2),Yt=p*Math.sin(Et*Math.PI/2)+v;for(let Nt=0,ne=O.length;Nt<ne;Nt++){const oe=V(O[Nt],W[Nt],Yt);Ft(oe.x,oe.y,-pt),Et===0&&j.push(oe)}for(let Nt=0,ne=L;Nt<ne;Nt++){const oe=N[Nt];at=Q[Nt];const xe=[];for(let F=0,ke=oe.length;F<ke;F++){const ie=V(oe[F],at[F],Yt);Ft(ie.x,ie.y,-pt),Et===0&&xe.push(ie)}Et===0&&ct.push(xe)}}qt=ps.triangulateShape(j,ct)}const Y=qt.length,gt=p+v;for(let j=0;j<G;j++){const ct=u?V(A[j],bt[j],gt):A[j];M?(x.copy(T.normals[0]).multiplyScalar(ct.x),w.copy(T.binormals[0]).multiplyScalar(ct.y),S.copy(E[0]).add(x).add(w),Ft(S.x,S.y,S.z)):Ft(ct.x,ct.y,0)}for(let j=1;j<=h;j++)for(let ct=0;ct<G;ct++){const rt=u?V(A[ct],bt[ct],gt):A[ct];M?(x.copy(T.normals[j]).multiplyScalar(rt.x),w.copy(T.binormals[j]).multiplyScalar(rt.y),S.copy(E[j]).add(x).add(w),Ft(S.x,S.y,S.z)):Ft(rt.x,rt.y,f/h*j)}for(let j=g-1;j>=0;j--){const ct=j/g,rt=d*Math.cos(ct*Math.PI/2),Et=p*Math.sin(ct*Math.PI/2)+v;for(let pt=0,Yt=O.length;pt<Yt;pt++){const Nt=V(O[pt],W[pt],Et);Ft(Nt.x,Nt.y,f+rt)}for(let pt=0,Yt=N.length;pt<Yt;pt++){const Nt=N[pt];at=Q[pt];for(let ne=0,oe=Nt.length;ne<oe;ne++){const xe=V(Nt[ne],at[ne],Et);M?Ft(xe.x,xe.y+E[h-1].y,E[h-1].x+rt):Ft(xe.x,xe.y,f+rt)}}}Tt(),zt();function Tt(){const j=i.length/3;if(u){let ct=0,rt=G*ct;for(let Et=0;Et<Y;Et++){const pt=qt[Et];Ae(pt[2]+rt,pt[1]+rt,pt[0]+rt)}ct=h+g*2,rt=G*ct;for(let Et=0;Et<Y;Et++){const pt=qt[Et];Ae(pt[0]+rt,pt[1]+rt,pt[2]+rt)}}else{for(let ct=0;ct<Y;ct++){const rt=qt[ct];Ae(rt[2],rt[1],rt[0])}for(let ct=0;ct<Y;ct++){const rt=qt[ct];Ae(rt[0]+G*h,rt[1]+G*h,rt[2]+G*h)}}n.addGroup(j,i.length/3-j,0)}function zt(){const j=i.length/3;let ct=0;xt(O,ct),ct+=O.length;for(let rt=0,Et=N.length;rt<Et;rt++){const pt=N[rt];xt(pt,ct),ct+=pt.length}n.addGroup(j,i.length/3-j,1)}function xt(j,ct){let rt=j.length;for(;--rt>=0;){const Et=rt;let pt=rt-1;pt<0&&(pt=j.length-1);for(let Yt=0,Nt=h+g*2;Yt<Nt;Yt++){const ne=G*Yt,oe=G*(Yt+1),xe=ct+Et+ne,F=ct+pt+ne,ke=ct+pt+oe,ie=ct+Et+oe;Ot(xe,F,ke,ie)}}}function Ft(j,ct,rt){l.push(j),l.push(ct),l.push(rt)}function Ae(j,ct,rt){ee(j),ee(ct),ee(rt);const Et=i.length/3,pt=_.generateTopUV(n,i,Et-3,Et-2,Et-1);ue(pt[0]),ue(pt[1]),ue(pt[2])}function Ot(j,ct,rt,Et){ee(j),ee(ct),ee(Et),ee(ct),ee(rt),ee(Et);const pt=i.length/3,Yt=_.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);ue(Yt[0]),ue(Yt[1]),ue(Yt[3]),ue(Yt[1]),ue(Yt[2]),ue(Yt[3])}function ee(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function ue(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new oc[i.type]().fromJSON(i)),new Oc(n,t.options)}}const Jp={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new tt(r,a),new tt(o,l),new tt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],v=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new tt(a,1-l),new tt(c,1-f),new tt(u,1-p),new tt(v,1-m)]:[new tt(o,1-l),new tt(h,1-f),new tt(d,1-p),new tt(g,1-m)]}};function Qp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Nn extends Dc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Nn(t.radius,t.detail)}}class un extends Xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],v=[],g=[];for(let m=0;m<h;m++){const _=m*u-a;for(let E=0;E<c;E++){const M=E*f-r;p.push(M,-_,0),v.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const E=_+c*m,M=_+c*(m+1),T=_+1+c*(m+1),w=_+1+c*m;d.push(E,M,w),d.push(M,T,w)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class Te extends Xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new C,u=new C,d=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const _=[],E=m/n,M=a+E*o,T=t*Math.cos(M),w=Math.sqrt(t*t-T*T);let x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const P=S/e,A=i+P*r;f.x=-w*Math.cos(A),f.y=T,f.z=w*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),g.push(P+x,1-E),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){const E=h[m][_+1],M=h[m][_],T=h[m+1][_],w=h[m+1][_+1];(m!==0||a>0)&&d.push(E,M,w),(m!==n-1||l<Math.PI)&&d.push(M,T,w)}this.setIndex(d),this.setAttribute("position",new ge(p,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vs extends Xe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],h=[],f=[],u=new C,d=new C,p=new C;for(let v=0;v<=n;v++){const g=a+v/n*o;for(let m=0;m<=i;m++){const _=m/i*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(m/i),f.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){const m=(i+1)*v+g-1,_=(i+1)*(v-1)+g-1,E=(i+1)*(v-1)+g,M=(i+1)*v+g;l.push(m,_,M),l.push(_,E,M)}this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function sr(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];if(qh(i))i.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(qh(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function gn(s){const t={};for(let e=0;e<s.length;e++){const n=sr(s[e]);for(const i in n)t[i]=n[i]}return t}function qh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Cf(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Kr={clone:sr,merge:gn};var t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mn extends ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class Pf extends Mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ln extends ar{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class n0 extends Ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class i0 extends ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class s0 extends ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bc extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class r0 extends Bc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const nl=new ae,Yh=new C,Kh=new C;class Lf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),Kh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){nl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(nl,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Hr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Pa=new C,La=new On,ni=new C;class If extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,La,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){const i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pa,La,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,ni.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}}const zi=new C,$h=new tt,Zh=new tt;class Hn extends If{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Zh),e.subVectors(Zh,$h)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class a0 extends Lf{constructor(){super(new Hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=ro*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class o0 extends Bc{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new a0}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class kc extends If{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class l0 extends Lf{constructor(){super(new kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jh extends Bc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new l0}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}const Vs=-90,Ws=1;class Gc extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Hn(Vs,Ws,t,e);i.layers=this.layers,this.add(i);const r=new Hn(Vs,Ws,t,e);r.layers=this.layers,this.add(r);const a=new Hn(Vs,Ws,t,e);a.layers=this.layers,this.add(a);const o=new Hn(Vs,Ws,t,e);o.layers=this.layers,this.add(o);const l=new Hn(Vs,Ws,t,e);l.layers=this.layers,this.add(l);const c=new Hn(Vs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class c0 extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Df{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=h0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function h0(){this._document.hidden===!1&&this.reset()}const Qh=new tt;class u0{constructor(t=new tt(1/0,1/0),e=new tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Qh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}class B1{constructor(){this.type="ShapePath",this.color=new Lt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new oo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1;const f=c.length;for(let u=0,d=f-1;u<f;d=u++){const p=c[u],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){const h=c.getCenter(new tt);if(t(h,l))return h;const f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){const v=l[p],g=l[(p+1)%d];if(v.y>f!=g.y>f){const m=v.x+(f-v.y)*(g.x-v.x)/(g.y-v.y);u.push(m)}}return u.length>1&&(u.sort((p,v)=>p-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Wt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");const i=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(const l of this.subPaths){const c=l.getPoints();if(c.length<3)continue;const h=ps.area(c);if(h===0)continue;const f=new u0;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){const c=r[l];let h=0;for(let f=l-1;f>=0;f--){const u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}i(c.winding)===i(h)&&(c.exclude=!0)}for(const l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");const a=[],o=new Map;for(const l of r){if(l.exclude||l.role!=="outer")continue;const c=new Fc;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(const l of r){if(l.exclude||l.role!=="hole")continue;const c=o.get(l.container);if(!c)continue;const h=new oo;h.curves=l.subPath.curves,c.holes.push(h)}return a}}const wi=f0();function f0(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function d0(s){Math.abs(s)>65504&&Wt("DataUtils.toHalfFloat(): Value out of range."),s=te(s,-65504,65504),wi.floatView[0]=s;const t=wi.uint32View[0],e=t>>23&511;return wi.baseTable[e]+((t&8388607)>>wi.shiftTable[e])}function p0(s){const t=s>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[t]+(s&1023)]+wi.exponentTable[t],wi.floatView[0]}class m0{static toHalfFloat(t){return d0(t)}static fromHalfFloat(t){return p0(t)}}function jh(s,t,e,n){const i=g0(n);switch(e){case tf:return s*t;case go:return s*t/i.components*i.byteLength;case wc:return s*t/i.components*i.byteLength;case bs:return s*t*2/i.components*i.byteLength;case Ec:return s*t*2/i.components*i.byteLength;case ef:return s*t*3/i.components*i.byteLength;case li:return s*t*4/i.components*i.byteLength;case Tc:return s*t*4/i.components*i.byteLength;case qa:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Il:return Math.max(s,16)*Math.max(t,8)/4;case Cl:case Ll:return Math.max(s,8)*Math.max(t,8)/2;case Dl:case Nl:case zl:case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ul:case ja:case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case jl:case tc:case ec:return Math.ceil(s/4)*Math.ceil(t/4)*16;case nc:case ic:return Math.ceil(s/4)*Math.ceil(t/4)*8;case to:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g0(s){switch(s){case Un:case Zu:return{byteLength:1,components:1};case Gr:case Ju:case ln:return{byteLength:2,components:1};case Sc:case bc:return{byteLength:2,components:4};case hi:case yc:case zn:return{byteLength:4,components:1};case Qu:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pc}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Nf(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function x0(s){const t=new WeakMap;function e(l,c){const h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){const f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){const v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){const g=u[p];s.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,L0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,G0=`#define PI 3.141592653589793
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
} // validated`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sm=`#ifdef USE_GRADIENTMAP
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
}`,rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cm=`#ifdef USE_ANISOTROPY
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pm=`PhysicalMaterial material;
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
#endif`,mm=`uniform sampler2D dfgLUT;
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
}`,gm=`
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
#endif`,xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,vm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Em=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`#ifdef USE_MORPHTARGETS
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
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ag=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform float backgroundBlurriness;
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`#define DISTANCE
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Gg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Vg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:v0,alphahash_pars_fragment:_0,alphamap_fragment:M0,alphamap_pars_fragment:y0,alphatest_fragment:S0,alphatest_pars_fragment:b0,aomap_fragment:w0,aomap_pars_fragment:E0,batching_pars_vertex:T0,batching_vertex:A0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:P0,iridescence_fragment:L0,bumpmap_pars_fragment:I0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:z0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:k0,common:G0,defaultnormal_vertex:H0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:q0,colorspace_fragment:Y0,colorspace_pars_fragment:K0,envmap_fragment:$0,envmap_common_pars_fragment:Z0,envmap_pars_fragment:J0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:cm,envmap_vertex:j0,fog_vertex:tm,fog_pars_vertex:em,fog_fragment:nm,fog_pars_fragment:im,gradientmap_pars_fragment:sm,lightmap_pars_fragment:rm,lights_lambert_fragment:am,lights_lambert_pars_fragment:om,lights_pars_begin:lm,lights_toon_fragment:hm,lights_toon_pars_fragment:um,lights_phong_fragment:fm,lights_phong_pars_fragment:dm,lights_physical_fragment:pm,lights_physical_pars_fragment:mm,lights_fragment_begin:gm,lights_fragment_maps:xm,lights_fragment_end:vm,lightprobes_pars_fragment:_m,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:ym,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:bm,map_fragment:wm,map_pars_fragment:Em,map_particle_fragment:Tm,map_particle_pars_fragment:Am,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Cm,morphinstance_vertex:Pm,morphcolor_vertex:Lm,morphnormal_vertex:Im,morphtarget_pars_vertex:Dm,morphtarget_vertex:Nm,normal_fragment_begin:Um,normal_fragment_maps:zm,normal_pars_fragment:Fm,normal_pars_vertex:Om,normal_vertex:Bm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Hm,clearcoat_pars_fragment:Vm,iridescence_pars_fragment:Wm,opaque_fragment:Xm,packing:qm,premultiplied_alpha_fragment:Ym,project_vertex:Km,dithering_fragment:$m,dithering_pars_fragment:Zm,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:ag,specularmap_fragment:og,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:xg,background_frag:vg,backgroundCube_vert:_g,backgroundCube_frag:Mg,cube_vert:yg,cube_frag:Sg,depth_vert:bg,depth_frag:wg,distance_vert:Eg,distance_frag:Tg,equirect_vert:Ag,equirect_frag:Rg,linedashed_vert:Cg,linedashed_frag:Pg,meshbasic_vert:Lg,meshbasic_frag:Ig,meshlambert_vert:Dg,meshlambert_frag:Ng,meshmatcap_vert:Ug,meshmatcap_frag:zg,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:kg,meshphysical_vert:Gg,meshphysical_frag:Hg,meshtoon_vert:Vg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Kg,sprite_vert:$g,sprite_frag:Zg};class Hc extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new vf(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $e(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:xs});r.uniforms.tEquirect.value=e;const a=new Zt(i,r),o=e.minFilter;return e.minFilter===tr&&(e.minFilter=_n),new Gc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}class Uf{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gc(1,10,null),this._boxMesh=new Zt(new $e(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===qi||t.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function lo(s,t,e){return new Hc(s,{minFilter:tr,generateMipmaps:t,type:ln,colorSpace:eo,depthBuffer:e})}function or(s,t,e){return new Mn({name:s,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Sn,blending:xs,depthTest:!1,depthWrite:!1})}function tu(s){return or(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eu(s){return or(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Jg=256,nu=256,Qg=512;class jg{constructor(t){this._cubeMapGenerator=new Uf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){const i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(ac(6/r),16),Jg),o=Math.min(2*a,nu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lo(a,!1,!1),n.texture.minFilter=_n);const f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=tx());const u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){const e=t.image,i=t.mapping===qi||t.mapping===Ss?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ac(i),nu),Qg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function tx(){return or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Mt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},ai={basic:{uniforms:gn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:gn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:gn([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:gn([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:gn([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:gn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:gn([Mt.points,Mt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:gn([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:gn([Mt.common,Mt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:gn([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:gn([Mt.sprite,Mt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:gn([Mt.common,Mt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:gn([Mt.lights,Mt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};ai.physical={uniforms:gn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const Ia={r:0,b:0,g:0},ex=new ae,zf=new $t;zf.set(-1,0,0,0,1,0,0,0,1);function nx(s,t,e,n,i,r){const a=new Lt(0);let o=i===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){const x=w.mapping;(x===qi||x===Ss||x===Wa||x===Xa)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=t.get(w)}return w}function g(T){const w=T.background;let x=d.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(T,x));const S=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){const P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new jg(s)),x.renderTarget=p.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(T){let w=!1;const x=v(T);x===null?E(a,o):x&&x.isColor&&(E(x,1),w=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(T,w){const x=v(w);x&&x.isCubeTexture?(c===void 0&&(c=new Zt(new $e(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:sr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zf),c.material.toneMapped=ce.getTransfer(x.colorSpace)!==Me,(h!==x||f!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Zt(new un(2,2),new Mn({name:"BackgroundMaterial",uniforms:sr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==Me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function E(T,w){T.getRGB(Ia,Cf(s)),e.buffers.color.setClear(Ia.r,Ia.g,Ia.b,w,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:m,addToRenderList:_,dispose:M}}function ix(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(N,U,D,L,O){let V=!1;const G=f(N,L,D,U);r!==G&&(r=G,c(r.object)),V=d(N,L,D,O),V&&p(N,L,D,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(N,U,D,L),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function f(N,U,D,L){const O=L.wireframe===!0;let V=n[U.id];V===void 0&&(V={},n[U.id]=V);const G=N.isInstancedMesh===!0?N.id:0;let J=V[G];J===void 0&&(J={},V[G]=J);let W=J[D.id];W===void 0&&(W={},J[D.id]=W);let Q=W[O];return Q===void 0&&(Q=u(l()),W[O]=Q),Q}function u(N){const U=[],D=[],L=[];for(let O=0;O<e;O++)U[O]=0,D[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:L,object:N,attributes:{},index:null}}function d(N,U,D,L){const O=r.attributes,V=U.attributes;let G=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){const at=O[W];let bt=V[W];if(bt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(bt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(bt=N.instanceColor)),at===void 0||at.attribute!==bt||bt&&at.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function p(N,U,D,L){const O={},V=U.attributes;let G=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){let at=V[W];at===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(at=N.instanceColor));const bt={};bt.attribute=at,at&&at.data&&(bt.data=at.data),O[W]=bt,G++}r.attributes=O,r.attributesNum=G,r.index=L}function v(){const N=r.newAttributes;for(let U=0,D=N.length;U<D;U++)N[U]=0}function g(N){m(N,0)}function m(N,U){const D=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;D[N]=1,L[N]===0&&(s.enableVertexAttribArray(N),L[N]=1),O[N]!==U&&(s.vertexAttribDivisor(N,U),O[N]=U)}function _(){const N=r.newAttributes,U=r.enabledAttributes;for(let D=0,L=U.length;D<L;D++)U[D]!==N[D]&&(s.disableVertexAttribArray(D),U[D]=0)}function E(N,U,D,L,O,V,G){G===!0?s.vertexAttribIPointer(N,U,D,O,V):s.vertexAttribPointer(N,U,D,L,O,V)}function M(N,U,D,L){v();const O=L.attributes,V=D.getAttributes(),G=U.defaultAttributeValues;for(const J in V){const W=V[J];if(W.location>=0){let Q=O[J];if(Q===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){const at=Q.normalized,bt=Q.itemSize,qt=t.get(Q);if(qt===void 0)continue;const Y=qt.buffer,gt=qt.type,Tt=qt.bytesPerElement,zt=gt===s.INT||gt===s.UNSIGNED_INT||Q.gpuType===yc;if(Q.isInterleavedBufferAttribute){const xt=Q.data,Ft=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ae=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Ot=0;Ot<W.locationSize;Ot++)m(W.location+Ot,xt.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)g(W.location+Ot);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Ot=0;Ot<W.locationSize;Ot++)E(W.location+Ot,bt/W.locationSize,gt,at,Ft*Tt,(Ae+bt/W.locationSize*Ot)*Tt,zt)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<W.locationSize;xt++)g(W.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let xt=0;xt<W.locationSize;xt++)E(W.location+xt,bt/W.locationSize,gt,at,bt*Tt,bt/W.locationSize*xt*Tt,zt)}}else if(G!==void 0){const at=G[J];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(W.location,at);break;case 3:s.vertexAttrib3fv(W.location,at);break;case 4:s.vertexAttrib4fv(W.location,at);break;default:s.vertexAttrib1fv(W.location,at)}}}}_()}function T(){P();for(const N in n){const U=n[N];for(const D in U){const L=U[D];for(const O in L){const V=L[O];for(const G in V)h(V[G].object),delete V[G];delete L[O]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;const U=n[N.id];for(const D in U){const L=U[D];for(const O in L){const V=L[O];for(const G in V)h(V[G].object),delete V[G];delete L[O]}}delete n[N.id]}function x(N){for(const U in n){const D=n[U];for(const L in D){const O=D[L];if(O[N.id]===void 0)continue;const V=O[N.id];for(const G in V)h(V[G].object),delete V[G];delete O[N.id]}}}function S(N){for(const U in n){const D=n[U],L=N.isInstancedMesh===!0?N.id:0,O=D[L];if(O!==void 0){for(const V in O){const G=O[V];for(const J in G)h(G[J].object),delete G[J];delete O[V]}delete D[L],Object.keys(D).length===0&&delete n[U]}}}function P(){A(),a=!0,r!==i&&(r=i,c(r.object))}function A(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function sx(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rx(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==li&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const S=x===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Un&&x!==zn&&!S&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:M,maxSamples:T,samples:w}}function ax(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Bi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const d=f.length!==0||u||n!==0||i;return i=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){const p=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=s.get(f);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const _=r?0:n,E=_*4;let M=m.clippingState||null;l.value=M,M=h(p,u,E,d);for(let T=0;T!==E;++T)M[T]=e[T];m.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){const v=f!==null?f.length:0;let g=null;if(v!==0){if(g=l.value,p!==!0||g===null){const m=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,M=d;E!==v;++E,M+=4)a.copy(f[E]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}const iu=256,ox=3,lx=20,Ff=256,Of=16,cx=3,hx=new C,ux=new Lt;class $r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){const{size:a=256,position:o=hx}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(ux));const g=new Gc(n,i,h);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(iu,ac(t))}_fromTexture(t,e){t.mapping===qi||t.mapping===Ss?this._setSize(t.image.length===0?iu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=lo(t,!1,!1),n=Math.log2(t)-ox;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fx(),this._integrationMaterial=dx());const e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let a=0;a<=n;a++){const o=$r.lodToRoughness(a,n);if(a>n-cx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=px());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}}function fx(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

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
	`)}function dx(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function px(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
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
	`)}function mx(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Wa||d===Xa)if(t.has(u)){const p=t.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new Hc(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const d=u.mapping,p=d===Wa||d===Xa,v=d===qi||d===Ss;if(p||v){let g=e.get(u);const m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new $r(s)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new $r(s)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,d){return d===Wa?u.mapping=qi:d===Xa&&(u.mapping=Ss),u}function l(u){let d=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){const d=u.target;d.removeEventListener("dispose",c);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){const d=u.target;d.removeEventListener("dispose",h);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function gx(s){const t={};function e(n){if(t[n]!==void 0)return t[n];const i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&jn("WebGLRenderer: "+n+" extension not supported."),i}}}function xx(s,t,e,n){const i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);const v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return i[v.id]!==void 0||(v.addEventListener("dispose",o),i[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){const v=p.attributes;for(const g in v)t.update(v[g],s.ARRAY_BUFFER)}function f(p){const v=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const _=v!==null?v.count:g.count-1,E=g.count>=65535?mf:pf,M=new E(Math.ceil(_/3)*6,1),T=M.array;if(v!==null){const x=v.array;m=v.version;for(let S=0,P=0;S<_;S+=3){const A=x[S+0],N=x[S+1],U=x[S+2];T[P++]=A,T[P++]=N,T[P++]=N,T[P++]=U,T[P++]=U,T[P++]=A}}else{m=g.version;for(let x=0,S=0;x<_;x+=3){const P=x+0,A=x+1,N=x+2;T[S++]=P,T[S++]=A,T[S++]=A,T[S++]=N,T[S++]=N,T[S++]=P}}M.version=m;const w=r.get(p);w&&t.remove(w),r.set(p,M)}function u(p){const v=r.get(p);if(v){const g=p.index;g!==null&&v.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(const p in i){const v=i[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function vx(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let g=0;g<d;g++)v+=u[g];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _x(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Mx(s,t,e){const n=new WeakMap,i=new Pe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==f){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let E=0;d===!0&&(E=1),p===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const w=new Float32Array(M*T*4*f),x=new uf(w,M,T,f);x.type=zn,x.needsUpdate=!0;const S=E*4;for(let A=0;A<f;A++){const N=g[A],U=m[A],D=_[A],L=M*T*4*A;for(let O=0;O<N.count;O++){const V=O*S;d===!0&&(i.fromBufferAttribute(N,O),w[L+V+0]=i.x,w[L+V+1]=i.y,w[L+V+2]=i.z,w[L+V+3]=0),p===!0&&(i.fromBufferAttribute(U,O),w[L+V+4]=i.x,w[L+V+5]=i.y,w[L+V+6]=i.z,w[L+V+7]=0),v===!0&&(i.fromBufferAttribute(D,O),w[L+V+8]=i.x,w[L+V+9]=i.y,w[L+V+10]=i.z,w[L+V+11]=D.itemSize===4?i.w:1)}}u={count:f,texture:x,size:new tt(M,T)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];const p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function yx(s,t,e,n,i){let r=new WeakMap;function a(c){const h=i.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Sx={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[vc]:"CUSTOM_TONE_MAPPING"};function bx(s,t,e,n,i,r){const a=new bn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Xe;h.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ge([0,2,0,0,2,0],2));const f=new Pf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Zt(h,f),d=new kc(-1,1,1,-1,0,1);let p=null,v=null,g=!1,m,_=null,E=[],M=!1,T=performance.now();this.setSize=function(w,x){a.setSize(w,x),o!==null&&o.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<E.length;S++){const P=E[S];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;const x=a.width,S=a.height;E.length>0&&o===null&&(o=new bn(x,S,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new bn(x,S,{type:ln,depthBuffer:!1,stencilBuffer:!1}));const P=i===!0&&E.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new nr(x,S),r===!0&&(c.format=Si,c.type=er)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<E.length;A++){const N=E[A];N.setSize&&N.setSize(x,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,x){if(g||w.toneMapping===Ai&&E.length===0)return!1;if(_=x,x!==null){const S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ai,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;const x=performance.now(),S=(x-T)/1e3;T=x;let P=a,A=o;for(let N=0;N<E.length;N++){const U=E[N];U.enabled!==!1&&(U.render(w,A,P,S),U.needsSwap!==!1&&(P=A,A=A===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,f.defines={},ce.getTransfer(p)===Me&&(f.defines.SRGB_TRANSFER="");const N=Sx[v];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(_),w.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}const Bf=new cn,kf=new nr(1,1),Gf=new _f(1),Hf=new uf,Vf=new tp,Wf=new vf,su=[],ru=[],au=new Float32Array(16),ou=new Float32Array(9),lu=new Float32Array(4);function lr(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=su[i];if(r===void 0&&(r=new Float32Array(i),su[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ze(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function vo(s,t){let e=ru[t];e===void 0&&(e=new Int32Array(t),ru[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function wx(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Ex(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2fv(this.addr,t),Je(e,t)}}function Tx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;s.uniform3fv(this.addr,t),Je(e,t)}}function Ax(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4fv(this.addr,t),Je(e,t)}}function Rx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;lu.set(n),s.uniformMatrix2fv(this.addr,!1,lu),Je(e,n)}}function Cx(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;ou.set(n),s.uniformMatrix3fv(this.addr,!1,ou),Je(e,n)}}function Px(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ze(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,n))return;au.set(n),s.uniformMatrix4fv(this.addr,!1,au),Je(e,n)}}function Lx(s,t){const e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ix(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2iv(this.addr,t),Je(e,t)}}function Dx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3iv(this.addr,t),Je(e,t)}}function Nx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4iv(this.addr,t),Je(e,t)}}function Ux(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function zx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;s.uniform2uiv(this.addr,t),Je(e,t)}}function Fx(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;s.uniform3uiv(this.addr,t),Je(e,t)}}function Ox(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;s.uniform4uiv(this.addr,t),Je(e,t)}}function _o(s){return s.version===0&&(s.compareFunction=rf,s.needsUpdate=!0),s}function Bx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=_o(kf):r=Bf,e.setTexture2D(t||r,i)}function kx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vf,i)}function Gx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=_o(Gf):r=Wf,e.setTextureCube(t||r,i)}function Hx(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Hf,i)}function Vx(s){switch(s){case 5126:return wx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Ix;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return zx;case 36295:return Fx;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Wx(s,t){s.uniform1fv(this.addr,t)}function Xx(s,t){const e=lr(t,this.size,2);s.uniform2fv(this.addr,e)}function qx(s,t){const e=lr(t,this.size,3);s.uniform3fv(this.addr,e)}function Yx(s,t){const e=lr(t,this.size,4);s.uniform4fv(this.addr,e)}function Kx(s,t){const e=lr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $x(s,t){const e=lr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Zx(s,t){const e=lr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Jx(s,t){s.uniform1iv(this.addr,t)}function Qx(s,t){s.uniform2iv(this.addr,t)}function jx(s,t){s.uniform3iv(this.addr,t)}function tv(s,t){s.uniform4iv(this.addr,t)}function ev(s,t){s.uniform1uiv(this.addr,t)}function nv(s,t){s.uniform2uiv(this.addr,t)}function iv(s,t){s.uniform3uiv(this.addr,t)}function sv(s,t){s.uniform4uiv(this.addr,t)}function rv(s,t,e){const n=this.cache,i=t.length,r=vo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=_o(kf):a=Bf;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function av(s,t,e){const n=this.cache,i=t.length,r=vo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vf,r[a])}function ov(s,t,e){const n=this.cache,i=t.length,r=vo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=_o(Gf):a=Wf;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function lv(s,t,e){const n=this.cache,i=t.length,r=vo(e,i);Ze(n,r)||(s.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Hf,r[a])}function cv(s){switch(s){case 5126:return Wx;case 35664:return Xx;case 35665:return qx;case 35666:return Yx;case 35674:return Kx;case 35675:return $x;case 35676:return Zx;case 5124:case 35670:return Jx;case 35667:case 35671:return Qx;case 35668:case 35672:return jx;case 35669:case 35673:return tv;case 5125:return ev;case 36294:return nv;case 36295:return iv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return lv}}class hv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vx(e.type)}}class uv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cv(e.type)}}class fv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const il=/(\w+)(\])?(\[|\.)?/g;function cu(s,t){s.seq.push(t),s.map[t.id]=t}function dv(s,t,e){const n=s.name,i=n.length;for(il.lastIndex=0;;){const r=il.exec(n),a=il.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){cu(e,c===void 0?new hv(o,s,t):new uv(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new fv(o),cu(e,f)),e=f}}}class Za{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);dv(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function hu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const pv=37297;let mv=0;function gv(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const uu=new $t;function xv(s){ce._getMatrix(uu,ce.workingColorSpace,s);const t=`mat3( ${uu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case no:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function fu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+gv(s.getShaderSource(t),o)}else return r}function vv(s,t){const e=xv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const _v={[mc]:"Linear",[gc]:"Reinhard",[xc]:"Cineon",[mo]:"ACESFilmic",[_c]:"AgX",[Mc]:"Neutral",[vc]:"Custom"};function Mv(s,t){const e=_v[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Da=new C;function yv(){ce.getLuminanceCoefficients(Da);const s=Da.x.toFixed(4),t=Da.y.toFixed(4),e=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function bv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Lr(s){return s!==""}function du(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(s){return s.replace(Ev,Tv)}function Tv(s,t){const e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(e)}const Av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mu(s){return s.replace(Av,Rv)}function Rv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}const Cv={[Dr]:"SHADOWMAP_TYPE_PCF",[Cr]:"SHADOWMAP_TYPE_VSM"};function Pv(s){return Cv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Lv={[Ss]:"ENVMAP_MODE_REFRACTION"};function Iv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Lv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Dv={[Ku]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function Nv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Dv[s.combine]||"ENVMAP_BLENDING_NONE"}function Uv(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Pv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Iv(e),f=Nv(e),u=Sv(e),d=bv(r),p=i.createProgram();let v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Lr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Lr).join(`
`),g.length>0&&(g+=`
`)):(v=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),g=[gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?Mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,vv("linearToOutputTexel",e.outputColorSpace),yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=hc(a),a=du(a,e),a=pu(a,e),o=hc(o),o=du(o,e),o=pu(o,e),a=mu(a),o=mu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=m+v+a,E=m+g+o,M=hu(i,i.VERTEX_SHADER,_),T=hu(i,i.FRAGMENT_SHADER,E);i.attachShader(p,M),i.attachShader(p,T),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(A){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(p)||"",U=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(T)||"",L=N.trim(),O=U.trim(),V=D.trim();let G=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,T);else{const W=fu(i,M,"vertex"),Q=fu(i,T,"fragment");me("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+W+`
`+Q)}else L!==""?Wt("WebGLProgram: Program Info Log:",L):(O===""||V==="")&&(J=!1);J&&(A.diagnostics={runnable:G,programLog:L,vertexShader:{log:O,prefix:v},fragmentShader:{log:V,prefix:g}})}i.deleteShader(M),i.deleteShader(T),x=new Za(i,p),S=wv(i,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,pv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}let zv=0;class Fv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ov(t),e.set(t,n)),n}}class Ov{constructor(t){this.id=zv++,this.code=t,this.usedTimes=0}}function Bv(s){return s===bs||s===ja||s===to}function kv(s,t,e,n,i,r){const a=new ff,o=new Fv,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,P,A,N,U){const D=A.fog,L=N.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||O,V),J=u[x.type];let W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Wt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));const Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,at=Q!==void 0?Q.length:0;let bt=0;L.morphAttributes.position!==void 0&&(bt=1),L.morphAttributes.normal!==void 0&&(bt=2),L.morphAttributes.color!==void 0&&(bt=3);let qt,Y,gt,Tt;if(J){const _t=ai[J];qt=_t.vertexShader,Y=_t.fragmentShader}else{qt=x.vertexShader,Y=x.fragmentShader;const _t=o.getVertexShaderStage(x),jt=o.getFragmentShaderStage(x);o.update(x,_t,jt),gt=_t.id,Tt=jt.id}const zt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ft=N.isInstancedMesh===!0,Ae=N.isBatchedMesh===!0,Ot=!!x.map,ee=!!x.matcap,ue=!!G,j=ue&&G.isPMREMTexture===!0,ct=!!x.aoMap,rt=!!x.lightMap,Et=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,Yt=!!x.displacementMap,Nt=!!x.emissiveMap,ne=!!x.metalnessMap,oe=!!x.roughnessMap,xe=x.anisotropy>0,F=x.clearcoat>0,ke=x.diffuseRoughness>0,ie=x.dispersion>0,Se=x.retroreflectivity>0,ot=x.iridescence>0,Ne=x.sheen>0,Bt=x.transmission>0,Xt=xe&&!!x.anisotropyMap,R=F&&!!x.clearcoatMap,y=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,et=ke&&!!x.diffuseRoughnessMap,Z=ot&&!!x.iridescenceMap,lt=ot&&!!x.iridescenceThicknessMap,ut=Ne&&!!x.sheenColorMap,K=Ne&&!!x.sheenRoughnessMap,$=!!x.specularMap,ht=!!x.specularColorMap,At=!!x.specularIntensityMap,I=Bt&&!!x.transmissionMap,q=Bt&&!!x.thicknessMap,nt=!!x.gradientMap,st=!!x.alphaMap,mt=x.alphaTest>0,vt=!!x.alphaHash,Gt=!!x.extensions;let it=Ai;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(it=s.toneMapping);const Jt=j?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,It={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:qt,fragmentShader:Y,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ae,batchingColor:Ae&&N._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&N.instanceColor!==null,instancingMorph:Ft&&N.morphTexture!==null,outputColorSpace:zt===null?s.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:ee,envMap:ue,envMapMode:ue&&G.mapping,envMapPMREM:j,envMapMaxLod:j?Jt.length-1:null,envMapSize:j?Jt[0].width:null,aoMap:ct,lightMap:rt,bumpMap:Et,normalMap:pt,displacementMap:Yt,emissiveMap:Nt,normalMapObjectSpace:pt&&x.normalMapType===Fd,normalMapTangentSpace:pt&&x.normalMapType===rc,packedNormalMap:pt&&x.normalMapType===rc&&Bv(x.normalMap.format),metalnessMap:ne,roughnessMap:oe,anisotropy:xe,anisotropyMap:Xt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:ke,diffuseRoughnessMap:et,dispersion:ie,retroreflection:Se,iridescence:ot,iridescenceMap:Z,iridescenceThicknessMap:lt,sheen:Ne,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:$,specularColorMap:ht,specularIntensityMap:At,transmission:Bt,transmissionMap:I,thicknessMap:q,gradientMap:nt,opaque:x.transparent===!1&&x.blending===Nr&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:mt,alphaHash:vt,combine:x.combine,mapUv:Ot&&d(x.map.channel),aoMapUv:ct&&d(x.aoMap.channel),lightMapUv:rt&&d(x.lightMap.channel),bumpMapUv:Et&&d(x.bumpMap.channel),normalMapUv:pt&&d(x.normalMap.channel),displacementMapUv:Yt&&d(x.displacementMap.channel),emissiveMapUv:Nt&&d(x.emissiveMap.channel),metalnessMapUv:ne&&d(x.metalnessMap.channel),roughnessMapUv:oe&&d(x.roughnessMap.channel),anisotropyMapUv:Xt&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:ht&&d(x.specularColorMap.channel),specularIntensityMapUv:At&&d(x.specularIntensityMap.channel),transmissionMapUv:I&&d(x.transmissionMap.channel),thicknessMapUv:q&&d(x.thicknessMap.channel),alphaMapUv:st&&d(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pt||xe),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ot||st),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===Me,decodeVideoTextureEmissive:Nt&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===Me,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===en,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function v(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const S=u[x.type];let P;if(S){const A=ai[S];P=Kr.clone(A.uniforms)}else P=x.uniforms;return P}function E(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Uv(s,S,x,i),c.push(P),h.set(S,P)),P}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:w}}function Gv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Hv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function xu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function vu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,g,m){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},s[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function l(u,d,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);const E=o(u,d,p,v,g,m);p.transmission>0?n.push(E):p.transparent===!0?i.push(E):e.push(E)}function c(u,d,p,v,g,m){const _=o(u,d,p,v,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Hv),n.length>1&&n.sort(d||xu),i.length>1&&i.sort(d||xu)}function f(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:f,sort:h}}function Vv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new vu,s.set(n,[a])):i>=r.length?(a=new vu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new C,color:new Lt};break;case"SpotLight":e={position:new C,direction:new C,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function Xv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let qv=0;function Yv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Kv(s){const t=new Wv,e=Xv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new C,r=new ae,a=new ae;function o(c){let h=0,f=0,u=0,d=0,p=0,v=0,g=0,m=0,_=0,E=0,M=0,T=0,w=0,x=0,S=0,P=0;c.sort(Yv);for(let N=0,U=c.length;N<U;N++){const D=c[N],L=D.color,O=D.intensity,V=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===bs?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=L.r*O,f+=L.g*O,u+=L.b*O;else if(D.isSunLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=Q,n.sunShadowMap[p]=G;const at=W.getViewportCount();for(let bt=0;bt<at;bt++)n.sunShadowMatrix[v+bt]=W.getMatrix(bt),n.sunShadowCascade[v+bt]=W._cascadeData[bt];v+=at,p++}n.sun[d]=J,d++}else if(D.isDirectionalLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=D.shadow.matrix,T++}n.directional[g]=J,g++}else if(D.isSpotLight){const J=t.get(D);J.position.setFromMatrixPosition(D.matrixWorld),J.color.copy(L).multiplyScalar(O),J.distance=V,J.coneCos=Math.cos(D.angle),J.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),J.decay=D.decay,n.spot[_]=J;const W=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,W.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[_]=W.matrix,D.castShadow){const Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,n.spotShadow[_]=Q,n.spotShadowMap[_]=G,x++}_++}else if(D.isRectAreaLight){const J=t.get(D);J.color.copy(L).multiplyScalar(O),J.halfWidth.set(D.width*.5,0,0),J.halfHeight.set(0,D.height*.5,0),n.rectArea[E]=J,E++}else if(D.isPointLight){const J=t.get(D);if(J.color.copy(D.color).multiplyScalar(D.intensity),J.distance=D.distance,J.decay=D.decay,D.castShadow){const W=D.shadow,Q=e.get(D);Q.shadowIntensity=W.intensity,Q.shadowBias=W.bias,Q.shadowNormalBias=W.normalBias,Q.shadowRadius=W.radius,Q.shadowMapSize=W.mapSize,Q.shadowCameraNear=W.camera.near,Q.shadowCameraFar=W.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=D.shadow.matrix,w++}n.point[m]=J,m++}else if(D.isHemisphereLight){const J=t.get(D);J.skyColor.copy(D.color).multiplyScalar(O),J.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[M]=J,M++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const A=n.hash;(A.sunLength!==d||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==E||A.hemiLength!==M||A.numSunShadows!==p||A.numDirectionalShadows!==T||A.numPointShadows!==w||A.numSpotShadows!==x||A.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=g,n.spot.length=_,n.rectArea.length=E,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,A.sunLength=d,A.directionalLength=g,A.pointLength=m,A.spotLength=_,A.rectAreaLength=E,A.hemiLength=M,A.numSunShadows=p,A.numDirectionalShadows=T,A.numPointShadows=w,A.numSpotShadows=x,A.numSpotMaps=S,n.version=qv++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,g=0;const m=h.matrixWorldInverse;for(let _=0,E=c.length;_<E;_++){const M=c[_];if(M.isSunLight){const T=n.sun[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}else if(M.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),u++}else if(M.isSpotLight){const T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){const T=n.point[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function _u(s){const t=new Kv(s),e=[],n=[],i=[];function r(f){h.camera=f,e.length=0,n.length=0,i.length=0}function a(f){f.isLightProbeGrid?i.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $v(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new _u(s),t.set(i,[o])):r>=a.length?(o=new _u(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`,Qv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],jv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Mu=new ae,yr=new C,sl=new C;function t_(s,t,e){let n=new Wr;const i=new tt,r=new tt,a=new Pe,o=new i0,l=new s0,c={},h=e.maxTextureSize,f={[ys]:Sn,[Sn]:ys,[en]:en},u=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Zv,fragmentShader:Jv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const p=new Xe;p.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Zt(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let m=this.type;this.render=function(w,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===pd&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);const P=s.getRenderTarget(),A=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),U=s.state;U.setBlending(xs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=m!==this.type;D&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(O=>O.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,O=w.length;L<O;L++){const V=w[L],G=V.shadow;if(G===void 0){Wt("WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const J=G.getFrameExtents();i.multiply(J),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,G.mapSize.y=r.y));const W=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||D===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Cr){if(V.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new bn(i.x,i.y,{format:bs,type:ln,minFilter:_n,magFilter:_n,generateMipmaps:!1}),G.map.texture.name=V.name+".shadowMap",G.map.depthTexture=new nr(i.x,i.y,zn),G.map.depthTexture.name=V.name+".shadowMapDepth",G.map.depthTexture.format=Pi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe}else V.isPointLight?(G.map=new Hc(i.x),G.map.depthTexture=new _f(i.x,hi)):(G.map=new bn(i.x,i.y),G.map.depthTexture=new nr(i.x,i.y,hi)),G.map.depthTexture.name=V.name+".shadowMap",G.map.depthTexture.format=Pi,this.type===Dr?(G.map.depthTexture.compareFunction=W?sf:nf,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Fe,G.map.depthTexture.magFilter=Fe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);const Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();V.isPointLight!==!0&&G.updateMatrices(V,S);const at=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let bt=0;bt<Q;bt++){const qt=G.getCamera(bt);if(V.isPointLight){const Y=G.camera,gt=G.matrix,Tt=V.distance||Y.far;Tt!==Y.far&&(Y.far=Tt,Y.updateProjectionMatrix()),yr.setFromMatrixPosition(V.matrixWorld),Y.position.copy(yr),sl.copy(Y.position),sl.add(Qv[bt]),Y.up.copy(jv[bt]),Y.lookAt(sl),Y.updateMatrixWorld(),gt.makeTranslation(-yr.x,-yr.y,-yr.z),Mu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Mu,Y.coordinateSystem,Y.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,bt),s.clear();else{bt===0&&(s.setRenderTarget(G.map),s.clear());const Y=G.getViewport(bt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),U.viewport(a)}n=G.getFrustum(bt),M(x,S,qt,V,at,this.type)}G.isPointLightShadow!==!0&&this.type===Cr&&_(G,S),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(P,A,N)};function _(w,x){const S=t.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new bn(i.x,i.y,{format:bs,type:ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,S,u,v,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,S,d,v,null)}function E(w,x,S,P){let A=null;const N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=A.uuid,D=x.uuid;let L=c[U];L===void 0&&(L={},c[U]=L);let O=L[D];O===void 0&&(O=A.clone(),L[D]=O,x.addEventListener("dispose",T)),A=O}if(A.visible=x.visible,A.wireframe=x.wireframe,P===Cr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const U=s.properties.get(A);U.light=S}return A}function M(w,x,S,P,A,N){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Cr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const L=t.update(w),O=w.material;if(Array.isArray(O)){const V=L.groups;for(let G=0,J=V.length;G<J;G++){const W=V[G],Q=O[W.materialIndex];if(Q&&Q.visible){const at=E(w,Q,P,N);w.onBeforeShadow(s,w,x,S,L,at,W),s.renderBufferDirect(S,null,L,at,w,W),w.onAfterShadow(s,w,x,S,L,at,W)}}}else if(O.visible){const V=E(w,O,P,N);w.onBeforeShadow(s,w,x,S,L,V,null),s.renderBufferDirect(S,null,L,V,w,null),w.onAfterShadow(s,w,x,S,L,V,null)}}const D=w.children;for(let L=0,O=D.length;L<O;L++)M(D[L],x,S,P,A,N)}function T(w){w.target.removeEventListener("dispose",T);for(const S in c){const P=c[S],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function e_(s,t){function e(){let I=!1;const q=new Pe;let nt=null;const st=new Pe(0,0,0,0);return{setMask:function(mt){nt!==mt&&!I&&(s.colorMask(mt,mt,mt,mt),nt=mt)},setLocked:function(mt){I=mt},setClear:function(mt,vt,Gt,it,Jt){Jt===!0&&(mt*=it,vt*=it,Gt*=it),q.set(mt,vt,Gt,it),st.equals(q)===!1&&(s.clearColor(mt,vt,Gt,it),st.copy(q))},reset:function(){I=!1,nt=null,st.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,nt=null,st=null,mt=null;return{setReversed:function(vt){if(q!==vt){const Gt=t.get("EXT_clip_control");vt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),q=vt;const it=mt;mt=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(vt){vt?xt(s.DEPTH_TEST):Ft(s.DEPTH_TEST)},setMask:function(vt){nt!==vt&&!I&&(s.depthMask(vt),nt=vt)},setFunc:function(vt){if(q&&(vt=Yd[vt]),st!==vt){switch(vt){case Ml:s.depthFunc(s.NEVER);break;case yl:s.depthFunc(s.ALWAYS);break;case Sl:s.depthFunc(s.LESS);break;case kr:s.depthFunc(s.LEQUAL);break;case bl:s.depthFunc(s.EQUAL);break;case wl:s.depthFunc(s.GEQUAL);break;case El:s.depthFunc(s.GREATER);break;case Tl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=vt}},setLocked:function(vt){I=vt},setClear:function(vt){mt!==vt&&(mt=vt,q&&(vt=1-vt),s.clearDepth(vt))},reset:function(){I=!1,nt=null,st=null,mt=null,q=!1}}}function i(){let I=!1,q=null,nt=null,st=null,mt=null,vt=null,Gt=null,it=null,Jt=null;return{setTest:function(It){I||(It?xt(s.STENCIL_TEST):Ft(s.STENCIL_TEST))},setMask:function(It){q!==It&&!I&&(s.stencilMask(It),q=It)},setFunc:function(It,_t,jt){(nt!==It||st!==_t||mt!==jt)&&(s.stencilFunc(It,_t,jt),nt=It,st=_t,mt=jt)},setOp:function(It,_t,jt){(vt!==It||Gt!==_t||it!==jt)&&(s.stencilOp(It,_t,jt),vt=It,Gt=_t,it=jt)},setLocked:function(It){I=It},setClear:function(It){Jt!==It&&(s.clearStencil(It),Jt=It)},reset:function(){I=!1,q=null,nt=null,st=null,mt=null,vt=null,Gt=null,it=null,Jt=null}}}const r=new e,a=new n,o=new i;let l={};const c=new WeakMap;let h={},f={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,E=null,M=null,T=null,w=null,x=null,S=new Lt(0,0,0),P=0,A=!1,N=null,U=null,D=null,L=null,O=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=J>=2);let Q=null,at={};const bt=s.getParameter(s.SCISSOR_BOX),qt=s.getParameter(s.VIEWPORT),Y=new Pe().fromArray(bt),gt=new Pe().fromArray(qt);function Tt(I,q,nt,st){const mt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(I,vt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<nt;Gt++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(q,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(q+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return vt}const zt={};zt[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),zt[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),zt[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(kr),pt(!1),Yt(hh),xt(s.CULL_FACE),rt(xs);function xt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Ft(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Ae(I,q){return I===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===q&&u[s.READ_FRAMEBUFFER]===q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,q),u[s.DRAW_FRAMEBUFFER]=q,u[s.READ_FRAMEBUFFER]=q,!0):u[I]===q?!1:(s.bindFramebuffer(I,q),u[I]=q,!0)}function Ot(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),u[I]||null}function ee(I,q){let nt=p,st=!1;if(I){nt=d.get(q),nt===void 0&&(nt=[],d.set(q,nt));const mt=I.textures;if(nt.length!==mt.length||nt[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Gt=mt.length;vt<Gt;vt++)nt[vt]=s.COLOR_ATTACHMENT0+vt;nt.length=mt.length,st=!0}}else nt[0]!==s.BACK&&(nt[0]=s.BACK,st=!0);st&&s.drawBuffers(nt)}function ue(I){return v!==I?(s.useProgram(I),v=I,!0):!1}const j={[$s]:s.FUNC_ADD,[gd]:s.FUNC_SUBTRACT,[xd]:s.FUNC_REVERSE_SUBTRACT};j[vd]=s.MIN,j[_d]=s.MAX;const ct={[Md]:s.ZERO,[yd]:s.ONE,[Sd]:s.SRC_COLOR,[qu]:s.SRC_ALPHA,[Rd]:s.SRC_ALPHA_SATURATE,[Td]:s.DST_COLOR,[wd]:s.DST_ALPHA,[bd]:s.ONE_MINUS_SRC_COLOR,[Yu]:s.ONE_MINUS_SRC_ALPHA,[Ad]:s.ONE_MINUS_DST_COLOR,[Ed]:s.ONE_MINUS_DST_ALPHA,[Cd]:s.CONSTANT_COLOR,[Pd]:s.ONE_MINUS_CONSTANT_COLOR,[Ld]:s.CONSTANT_ALPHA,[Id]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(I,q,nt,st,mt,vt,Gt,it,Jt,It){if(I===xs){g===!0&&(Ft(s.BLEND),g=!1);return}if(g===!1&&(xt(s.BLEND),g=!0),I!==md){if(I!==m||It!==A){if((_!==$s||T!==$s)&&(s.blendEquation(s.FUNC_ADD),_=$s,T=$s),It)switch(I){case Nr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case js:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:me("WebGLState: Invalid blending: ",I);break}else switch(I){case Nr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",I);break}E=null,M=null,w=null,x=null,S.set(0,0,0),P=0,m=I,A=It}return}mt=mt||q,vt=vt||nt,Gt=Gt||st,(q!==_||mt!==T)&&(s.blendEquationSeparate(j[q],j[mt]),_=q,T=mt),(nt!==E||st!==M||vt!==w||Gt!==x)&&(s.blendFuncSeparate(ct[nt],ct[st],ct[vt],ct[Gt]),E=nt,M=st,w=vt,x=Gt),(it.equals(S)===!1||Jt!==P)&&(s.blendColor(it.r,it.g,it.b,Jt),S.copy(it),P=Jt),m=I,A=!1}function Et(I,q){I.side===en?Ft(s.CULL_FACE):xt(s.CULL_FACE);let nt=I.side===Sn;q&&(nt=!nt),pt(nt),I.blending===Nr&&I.transparent===!1?rt(xs):rt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ne(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(I){N!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),N=I)}function Yt(I){I!==fd?(xt(s.CULL_FACE),I!==U&&(I===hh?s.cullFace(s.BACK):I===dd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ft(s.CULL_FACE),U=I}function Nt(I){I!==D&&(G&&s.lineWidth(I),D=I)}function ne(I,q,nt){I?(xt(s.POLYGON_OFFSET_FILL),(L!==q||O!==nt)&&(L=q,O=nt,a.getReversed()&&(q=-q,nt=-nt),s.polygonOffset(q,nt))):Ft(s.POLYGON_OFFSET_FILL)}function oe(I){I?xt(s.SCISSOR_TEST):Ft(s.SCISSOR_TEST)}function xe(I){I===void 0&&(I=s.TEXTURE0+V-1),Q!==I&&(s.activeTexture(I),Q=I)}function F(I,q,nt){nt===void 0&&(Q===null?nt=s.TEXTURE0+V-1:nt=Q);let st=at[nt];st===void 0&&(st={type:void 0,texture:void 0},at[nt]=st),(st.type!==I||st.texture!==q)&&(Q!==nt&&(s.activeTexture(nt),Q=nt),s.bindTexture(I,q||zt[I]),st.type=I,st.texture=q)}function ke(){const I=at[Q];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ie(){try{s.compressedTexImage2D(...arguments)}catch(I){me("WebGLState:",I)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(I){me("WebGLState:",I)}}function ot(){try{s.texSubImage2D(...arguments)}catch(I){me("WebGLState:",I)}}function Ne(){try{s.texSubImage3D(...arguments)}catch(I){me("WebGLState:",I)}}function Bt(){try{s.compressedTexSubImage2D(...arguments)}catch(I){me("WebGLState:",I)}}function Xt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){me("WebGLState:",I)}}function R(){try{s.texStorage2D(...arguments)}catch(I){me("WebGLState:",I)}}function y(){try{s.texStorage3D(...arguments)}catch(I){me("WebGLState:",I)}}function B(){try{s.texImage2D(...arguments)}catch(I){me("WebGLState:",I)}}function et(){try{s.texImage3D(...arguments)}catch(I){me("WebGLState:",I)}}function Z(I){return f[I]!==void 0?f[I]:s.getParameter(I)}function lt(I,q){f[I]!==q&&(s.pixelStorei(I,q),f[I]=q)}function ut(I){Y.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function K(I){gt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function $(I,q){let nt=c.get(q);nt===void 0&&(nt=new WeakMap,c.set(q,nt));let st=nt.get(I);st===void 0&&(st=s.getUniformBlockIndex(q,I.name),s.uniformBlockBinding(q,st,st),nt.set(I,st))}function ht(I,q,nt){const mt=c.get(q).get(I);l[mt]!==nt&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,nt),l[mt]=nt)}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,at={},u={},l={},d=new WeakMap,p=[],v=null,g=!1,m=null,_=null,E=null,M=null,T=null,w=null,x=null,S=new Lt(0,0,0),P=0,A=!1,N=null,U=null,D=null,L=null,O=null,Y.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ft,bindFramebuffer:Ae,getBoundFramebuffer:Ot,drawBuffers:ee,useProgram:ue,setBlending:rt,setMaterial:Et,setFlipSided:pt,setCullFace:Yt,setLineWidth:Nt,setPolygonOffset:ne,setScissorTest:oe,activeTexture:xe,bindTexture:F,unbindTexture:ke,compressedTexImage2D:ie,compressedTexImage3D:Se,texImage2D:B,texImage3D:et,pixelStorei:lt,getParameter:Z,updateUBOMapping:$,uniformBlockBinding:ht,texStorage2D:R,texStorage3D:y,texSubImage2D:ot,texSubImage3D:Ne,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Xt,scissor:ut,viewport:K,reset:At}}function n_(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,h=new WeakMap,f=new Set;let u;const d=new WeakMap,p=new Set,v=new FinalizationRegistry(R=>p.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return g?new OffscreenCanvas(R,y):io("canvas")}function _(R,y,B){let et=1;const Z=Xt(R);if((Z.width>B||Z.height>B)&&(et=B/Math.max(Z.width,Z.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const lt=Math.floor(et*Z.width),ut=Math.floor(et*Z.height);u===void 0&&(u=m(lt,ut));const K=y?m(lt,ut):u;return K.width=lt,K.height=ut,K.getContext("2d").drawImage(R,0,0,lt,ut),Wt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+lt+"x"+ut+")."),K}else return"data"in R&&Wt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function E(R){return R.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){s.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(R,y,B,et,Z,lt=!1){if(R!==null){if(s[R]!==void 0)return s[R];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===s.RED&&(B===s.FLOAT&&(K=s.R32F),B===s.HALF_FLOAT&&(K=s.R16F),B===s.UNSIGNED_BYTE&&(K=s.R8),B===s.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),B===s.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),y===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.R8UI),B===s.UNSIGNED_SHORT&&(K=s.R16UI),B===s.UNSIGNED_INT&&(K=s.R32UI),B===s.BYTE&&(K=s.R8I),B===s.SHORT&&(K=s.R16I),B===s.INT&&(K=s.R32I)),y===s.RG&&(B===s.FLOAT&&(K=s.RG32F),B===s.HALF_FLOAT&&(K=s.RG16F),B===s.UNSIGNED_BYTE&&(K=s.RG8),B===s.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),B===s.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RG8UI),B===s.UNSIGNED_SHORT&&(K=s.RG16UI),B===s.UNSIGNED_INT&&(K=s.RG32UI),B===s.BYTE&&(K=s.RG8I),B===s.SHORT&&(K=s.RG16I),B===s.INT&&(K=s.RG32I)),y===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGB8UI),B===s.UNSIGNED_SHORT&&(K=s.RGB16UI),B===s.UNSIGNED_INT&&(K=s.RGB32UI),B===s.BYTE&&(K=s.RGB8I),B===s.SHORT&&(K=s.RGB16I),B===s.INT&&(K=s.RGB32I)),y===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),B===s.UNSIGNED_INT&&(K=s.RGBA32UI),B===s.BYTE&&(K=s.RGBA8I),B===s.SHORT&&(K=s.RGBA16I),B===s.INT&&(K=s.RGBA32I)),y===s.RGB&&(B===s.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),B===s.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),y===s.RGBA){const $=lt?no:ce.getTransfer(Z);B===s.FLOAT&&(K=s.RGBA32F),B===s.HALF_FLOAT&&(K=s.RGBA16F),B===s.UNSIGNED_BYTE&&(K=$===Me?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),B===s.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function x(R,y){let B;return R?y===null||y===hi||y===er?B=s.DEPTH24_STENCIL8:y===zn?B=s.DEPTH32F_STENCIL8:y===Gr&&(B=s.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===hi||y===er?B=s.DEPTH_COMPONENT24:y===zn?B=s.DEPTH_COMPONENT32F:y===Gr&&(B=s.DEPTH_COMPONENT16),B}function S(R,y){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function P(R){const y=new WeakRef(R);n.get(R).__ref=y,p.add(y),v.register(R,y,y)}function A(R){const y=n.get(R).__ref;y!==void 0&&(p.delete(y),v.unregister(y))}function N(R){D(R.target)}function U(R){L(R.target)}function D(R){R.removeEventListener("dispose",N),A(R),V(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function L(R){R.removeEventListener("dispose",U),A(R),J(R)}function O(){for(const R of p){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):D(y))}p.clear(),f.clear()}function V(R){const y=n.get(R);if(y.__webglInit===void 0)return;const B=R.source,et=d.get(B);if(et){const Z=et[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&G(R),Object.keys(et).length===0&&d.delete(B)}n.remove(R)}function G(R){const y=n.get(R);s.deleteTexture(y.__webglTexture);const B=R.source,et=d.get(B);delete et[y.__cacheKey],a.memory.textures--}function J(R){const y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const B=R.depthTexture;if(B&&B.renderTarget===R&&D(B),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(y.__webglFramebuffer[Z]))for(let lt=0;lt<y.__webglFramebuffer[Z].length;lt++)s.deleteFramebuffer(y.__webglFramebuffer[Z][lt]);else s.deleteFramebuffer(y.__webglFramebuffer[Z]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Z])}else{if(Array.isArray(y.__webglFramebuffer))for(let Z=0;Z<y.__webglFramebuffer.length;Z++)s.deleteFramebuffer(y.__webglFramebuffer[Z]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Z=0;Z<y.__webglColorRenderbuffer.length;Z++)y.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Z]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const et=R.textures;for(let Z=0,lt=et.length;Z<lt;Z++){const ut=n.get(et[Z]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(et[Z])}n.remove(R)}let W=0;function Q(){W=0}function at(){return W}function bt(R){W=R}function qt(){const R=W;return R>=i.maxTextures&&Wt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,R}function Y(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function gt(R,y){const B=n.get(R);if(R.isVideoTexture&&Ne(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){const et=R.image;if(et===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(B,R,y);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+y)}function Tt(R,y){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){rt(B,R,y);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+y)}function zt(R,y){const B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){rt(B,R,y);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+y)}function xt(R,y){const B=n.get(R);if(R.version>0&&B.__version!==R.version){Et(B,R,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+y)}const Ft={[Al]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[Rl]:s.MIRRORED_REPEAT},Ae={[Fe]:s.NEAREST,[To]:s.NEAREST_MIPMAP_NEAREST,[dh]:s.NEAREST_MIPMAP_LINEAR,[_n]:s.LINEAR,[Ud]:s.LINEAR_MIPMAP_NEAREST,[tr]:s.LINEAR_MIPMAP_LINEAR},Ot={[Bd]:s.NEVER,[rf]:s.ALWAYS,[kd]:s.LESS,[nf]:s.LEQUAL,[Gd]:s.EQUAL,[sf]:s.GEQUAL,[Hd]:s.GREATER,[Vd]:s.NOTEQUAL};function ee(R,y){let B=y.magFilter,et=y.minFilter;if(y.type===zn&&y.format!==Pi&&y.format!==Si&&t.has("OES_texture_float_linear")===!1&&((B!==Fe||et!==Fe&&et!==To)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Fe,et=et!==Fe&&et!==_n&&y.mipmaps.length>0?To:Fe),s.texParameteri(R,s.TEXTURE_WRAP_S,Ft[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Ft[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Ft[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,Ae[B]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,Ae[et]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ot[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Fe||y.minFilter!==dh&&y.minFilter!==tr||y.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ue(R,y){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",N),P(y));const et=y.source;let Z=d.get(et);Z===void 0&&(Z={},d.set(et,Z));const lt=Y(y);if(lt!==R.__cacheKey){Z[lt]===void 0&&(Z[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[lt].usedTimes++;const ut=Z[R.__cacheKey];ut!==void 0&&(Z[R.__cacheKey].usedTimes--,ut.usedTimes===0&&G(y)),R.__cacheKey=lt,R.__webglTexture=Z[lt].texture}return B}function j(R,y,B){return Math.floor(Math.floor(R/B)/y)}function ct(R,y,B,et){const lt=R.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,B,et,y.data);else{lt.sort((At,I)=>At.start-I.start);let ut=0;for(let At=1;At<lt.length;At++){const I=lt[ut],q=lt[At],nt=I.start+I.count,st=j(q.start,y.width,4),mt=j(I.start,y.width,4);q.start<=nt+1&&st===mt&&j(q.start+q.count-1,y.width,4)===st?I.count=Math.max(I.count,q.start+q.count-I.start):(++ut,lt[ut]=q)}lt.length=ut+1;const K=e.getParameter(s.UNPACK_ROW_LENGTH),$=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let At=0,I=lt.length;At<I;At++){const q=lt[At],nt=Math.floor(q.start/4),st=Math.ceil(q.count/4),mt=nt%y.width,vt=Math.floor(nt/y.width),Gt=st,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(s.TEXTURE_2D,0,mt,vt,Gt,it,B,et,y.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,$),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function rt(R,y,B){let et=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(et=s.TEXTURE_3D);const Z=ue(R,y),lt=y.source;e.bindTexture(et,R.__webglTexture,s.TEXTURE0+B);const ut=n.get(lt);if(lt.version!==ut.__version||Z===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const it=ce.getPrimaries(ce.workingColorSpace),Jt=y.colorSpace===Gi?null:ce.getPrimaries(y.colorSpace),It=y.colorSpace===Gi||it===Jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let $=_(y.image,!1,i.maxTextureSize);$=Bt(y,$);const ht=r.convert(y.format,y.colorSpace),At=r.convert(y.type);let I=w(y.internalFormat,ht,At,y.normalized,y.colorSpace,y.isVideoTexture);ee(et,y);let q;const nt=y.mipmaps,st=y.isVideoTexture!==!0,mt=ut.__version===void 0||Z===!0,vt=lt.dataReady,Gt=S(y,$);if(y.isDepthTexture)I=x(y.format===Si,y.type),mt&&(st?e.texStorage2D(s.TEXTURE_2D,1,I,$.width,$.height):e.texImage2D(s.TEXTURE_2D,0,I,$.width,$.height,0,ht,At,null));else if(y.isDataTexture)if(nt.length>0){st&&mt&&e.texStorage2D(s.TEXTURE_2D,Gt,I,nt[0].width,nt[0].height);for(let it=0,Jt=nt.length;it<Jt;it++)q=nt[it],st?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,ht,At,q.data):e.texImage2D(s.TEXTURE_2D,it,I,q.width,q.height,0,ht,At,q.data);y.generateMipmaps=!1}else st?(mt&&e.texStorage2D(s.TEXTURE_2D,Gt,I,$.width,$.height),vt&&ct(y,$,ht,At)):e.texImage2D(s.TEXTURE_2D,0,I,$.width,$.height,0,ht,At,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){st&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,I,nt[0].width,nt[0].height,$.depth);for(let it=0,Jt=nt.length;it<Jt;it++)if(q=nt[it],y.format!==li)if(ht!==null)if(st){if(vt)if(y.layerUpdates.size>0){const It=jh(q.width,q.height,y.format,y.type);for(const _t of y.layerUpdates){const jt=q.data.subarray(_t*It/q.data.BYTES_PER_ELEMENT,(_t+1)*It/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,_t,q.width,q.height,1,ht,jt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,$.depth,ht,q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,I,q.width,q.height,$.depth,0,q.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,$.depth,ht,At,q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,I,q.width,q.height,$.depth,0,ht,At,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{st&&mt&&e.texStorage2D(s.TEXTURE_2D,Gt,I,nt[0].width,nt[0].height);for(let it=0,Jt=nt.length;it<Jt;it++)q=nt[it],y.format!==li?ht!==null?st?vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,ht,q.data):e.compressedTexImage2D(s.TEXTURE_2D,it,I,q.width,q.height,0,q.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,q.width,q.height,ht,At,q.data):e.texImage2D(s.TEXTURE_2D,it,I,q.width,q.height,0,ht,At,q.data)}else if(y.isDataArrayTexture)if(st){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,I,$.width,$.height,$.depth),vt)if(y.layerUpdates.size>0){const it=jh($.width,$.height,y.format,y.type);for(const Jt of y.layerUpdates){const It=$.data.subarray(Jt*it/$.data.BYTES_PER_ELEMENT,(Jt+1)*it/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Jt,$.width,$.height,1,ht,At,It)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ht,At,$.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,$.width,$.height,$.depth,0,ht,At,$.data);else if(y.isData3DTexture)st?(mt&&e.texStorage3D(s.TEXTURE_3D,Gt,I,$.width,$.height,$.depth),vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ht,At,$.data)):e.texImage3D(s.TEXTURE_3D,0,I,$.width,$.height,$.depth,0,ht,At,$.data);else if(y.isFramebufferTexture){if(mt)if(st)e.texStorage2D(s.TEXTURE_2D,Gt,I,$.width,$.height);else{let it=$.width,Jt=$.height;for(let It=0;It<Gt;It++)e.texImage2D(s.TEXTURE_2D,It,I,it,Jt,0,ht,At,null),it>>=1,Jt>>=1}}else if(y.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==it){it.appendChild($),f.add(y),it.onpaint=jt=>{const Ge=jt.changedElements;for(const Wn of f)Ge.includes(Wn.image)&&(Wn.needsUpdate=!0)},it.requestPaint();return}let Jt;try{Jt=it.getElementImageDefaultSize($)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;it.requestPaint();return}const It=Math.ceil(Jt.width),_t=Math.ceil(Jt.height);if(It===0||_t===0)return;(mt||R.__width!==It||R.__height!==_t)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,It,_t,0,s.RGBA,s.UNSIGNED_BYTE,null),R.__width=It,R.__height=_t),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,$,{width:It,height:_t}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&mt){const it=Xt(nt[0]);e.texStorage2D(s.TEXTURE_2D,Gt,I,it.width,it.height)}for(let it=0,Jt=nt.length;it<Jt;it++)q=nt[it],st?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ht,At,q):e.texImage2D(s.TEXTURE_2D,it,I,ht,At,q);y.generateMipmaps=!1}else if(st){if(mt){const it=Xt($);e.texStorage2D(s.TEXTURE_2D,Gt,I,it.width,it.height)}vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,At,$)}else e.texImage2D(s.TEXTURE_2D,0,I,ht,At,$);E(y)&&y.mipmapsAutoUpdate===!0&&M(et),ut.__version=lt.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Et(R,y,B){if(y.image.length!==6)return;const et=ue(R,y),Z=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+B);const lt=n.get(Z);if(Z.version!==lt.__version||et===!0){e.activeTexture(s.TEXTURE0+B);const ut=ce.getPrimaries(ce.workingColorSpace),K=y.colorSpace===Gi?null:ce.getPrimaries(y.colorSpace),$=y.colorSpace===Gi||ut===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const ht=y.isCompressedTexture||y.image[0].isCompressedTexture,At=y.image[0]&&y.image[0].isDataTexture,I=[];for(let _t=0;_t<6;_t++)!ht&&!At?I[_t]=_(y.image[_t],!0,i.maxCubemapSize):I[_t]=At?y.image[_t].image:y.image[_t],I[_t]=Bt(y,I[_t]);const q=I[0],nt=r.convert(y.format,y.colorSpace),st=r.convert(y.type);let mt=w(y.internalFormat,nt,st,y.normalized,y.colorSpace);const vt=y.isVideoTexture!==!0,Gt=lt.__version===void 0||et===!0,it=Z.dataReady;let Jt=S(y,q);ee(s.TEXTURE_CUBE_MAP,y);let It;if(y.isDepthTexture){if(mt=x(y.format===Si,y.type),Gt)if(vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,q.width,q.height);else for(let _t=0;_t<6;_t++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,q.width,q.height,0,nt,st,null)}else if(ht){vt&&Gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,mt,q.width,q.height);for(let _t=0;_t<6;_t++){It=I[_t].mipmaps;for(let jt=0;jt<It.length;jt++){const Ge=It[jt];y.format!==li?nt!==null?vt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,0,0,Ge.width,Ge.height,nt,Ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,mt,Ge.width,Ge.height,0,Ge.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,0,0,Ge.width,Ge.height,nt,st,Ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt,mt,Ge.width,Ge.height,0,nt,st,Ge.data)}}}else{if(It=y.mipmaps,vt&&Gt){It.length>0&&Jt++;const _t=Xt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,mt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(At){vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,I[_t].width,I[_t].height,nt,st,I[_t].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,I[_t].width,I[_t].height,0,nt,st,I[_t].data);for(let jt=0;jt<It.length;jt++){const Wn=It[jt].image[_t].image;vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,0,0,Wn.width,Wn.height,nt,st,Wn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,mt,Wn.width,Wn.height,0,nt,st,Wn.data)}}else{vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,nt,st,I[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,mt,nt,st,I[_t]);for(let jt=0;jt<It.length;jt++){const Ge=It[jt];vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,0,0,nt,st,Ge.image[_t]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,jt+1,mt,nt,st,Ge.image[_t])}}}E(y)&&y.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),lt.__version=Z.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function pt(R,y,B,et,Z,lt){const ut=r.convert(B.format,B.colorSpace),K=r.convert(B.type),$=w(B.internalFormat,ut,K,B.normalized,B.colorSpace),ht=n.get(y),At=n.get(B);if(At.__renderTarget=y,!ht.__hasExternalTextures){const I=Math.max(1,y.width>>lt),q=Math.max(1,y.height>>lt);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,lt,$,I,q,y.depth,0,ut,K,null):e.texImage2D(Z,lt,$,I,q,0,ut,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),ot(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,Z,At.__webglTexture,0,Se(y)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,Z,At.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(R,y,B){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const et=y.depthTexture,Z=et&&et.isDepthTexture?et.type:null,lt=x(y.stencilBuffer,Z),ut=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ot(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(y),lt,y.width,y.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(y),lt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,lt,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,R)}else{const et=y.textures;for(let Z=0;Z<et.length;Z++){const lt=et[Z],ut=r.convert(lt.format,lt.colorSpace),K=r.convert(lt.type),$=w(lt.internalFormat,ut,K,lt.normalized,lt.colorSpace);ot(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(y),$,y.width,y.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(y),$,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,$,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Nt(R,y,B){const et=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Z=n.get(y.depthTexture);Z.__renderTarget=y;const lt=et?y.depthTexture.image[0]:y.depthTexture.image;(!Z.__webglTexture||lt.width!==y.width||lt.height!==y.height)&&(lt.width=y.width,lt.height=y.height,y.depthTexture.needsUpdate=!0),et?xt(y.depthTexture,0):gt(y.depthTexture,0);const ut=Z.__webglTexture,K=Se(y),$=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,ht=y.depthTexture.format===Si?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Pi)ot(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,$,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ht,$,ut,0);else if(y.depthTexture.format===Si)ot(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,$,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ht,$,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(R){const y=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const et=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),et){const Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,et.removeEventListener("dispose",Z)};et.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=et}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)Nt(y.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],R,0):Nt(y.__webglFramebuffer,R,0);else if(B){y.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[et]),y.__webglDepthbuffer[et]===void 0)y.__webglDepthbuffer[et]=s.createRenderbuffer(),Yt(y.__webglDepthbuffer[et],R,!1);else{const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,lt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Yt(y.__webglDepthbuffer,R,!1);else{const Z=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(R,y,B){const et=n.get(R);y!==void 0&&pt(et.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&ne(R)}function xe(R){const y=R.texture,B=n.get(R),et=n.get(y);R.addEventListener("dispose",U),P(R);const Z=R.textures,lt=R.isWebGLCubeRenderTarget===!0,ut=Z.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=y.version,a.memory.textures++),lt){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let $=0;$<y.mipmaps.length;$++)B.__webglFramebuffer[K][$]=s.createFramebuffer()}else B.__webglFramebuffer[K]=s.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)B.__webglFramebuffer[K]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ut)for(let K=0,$=Z.length;K<$;K++){const ht=n.get(Z[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&ot(R)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){const $=Z[K];B.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[K]);const ht=r.convert($.format,$.colorSpace),At=r.convert($.type),I=w($.internalFormat,ht,At,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),q=Se(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,I,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,B.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Yt(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),ee(s.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)pt(B.__webglFramebuffer[K][$],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else pt(B.__webglFramebuffer[K],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);E(y)?M(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,$=Z.length;K<$;K++){const ht=Z[K],At=n.get(ht);let I=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,At.__webglTexture),ee(I,ht),pt(B.__webglFramebuffer,R,ht,s.COLOR_ATTACHMENT0+K,I,0),E(ht)&&M(I)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),ee(K,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)pt(B.__webglFramebuffer[$],R,y,s.COLOR_ATTACHMENT0,K,$);else pt(B.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,K,0);E(y)?M(K):y.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ne(R)}function F(R){const y=R.textures;for(let B=0,et=y.length;B<et;B++){const Z=y[B];if(E(Z)&&Z.mipmapsAutoUpdate===!0){const lt=T(R),ut=n.get(Z).__webglTexture;e.bindTexture(lt,ut),M(lt),e.unbindTexture()}}}const ke=[];function ie(R){if(R.samples>0){if(ot(R)===!1){const y=R.textures,B=R.width,et=R.height;let Z=s.COLOR_BUFFER_BIT;const lt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=n.get(R),K=y.length>1;if(K)for(let ht=0;ht<y.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ht=0;ht<y.length;ht++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);const At=n.get(y[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,B,et,0,0,B,et,Z,s.NEAREST),l===!0&&(ke.length=0,ke.push(s.COLOR_ATTACHMENT0+ht),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ke.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<y.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ht]);const At=n.get(y[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Se(R){return Math.min(i.maxSamples,R.samples)}function ot(R){const y=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ne(R){const y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Bt(R,y){const B=R.colorSpace,et=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==eo&&B!==Gi&&(ce.getTransfer(B)===Me?(et!==li||Z!==Un)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",B)),y}function Xt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=Q,this.getTextureUnits=at,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=Tt,this.setTexture3D=zt,this.setTextureCube=xt,this.rebindTextures=oe,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ot,this.dispose=O}function i_(s,t){function e(n,i=Gi){let r;const a=ce.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===Sc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return s.BYTE;if(n===Ju)return s.SHORT;if(n===Gr)return s.UNSIGNED_SHORT;if(n===yc)return s.INT;if(n===hi)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===ln)return s.HALF_FLOAT;if(n===tf)return s.ALPHA;if(n===ef)return s.RGB;if(n===li)return s.RGBA;if(n===Pi)return s.DEPTH_COMPONENT;if(n===Si)return s.DEPTH_STENCIL;if(n===go)return s.RED;if(n===wc)return s.RED_INTEGER;if(n===bs)return s.RG;if(n===Ec)return s.RG_INTEGER;if(n===Tc)return s.RGBA_INTEGER;if(n===qa||n===Ya||n===Ka||n===$a)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Pl||n===Ll||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dl||n===Nl||n===Ul||n===zl||n===Fl||n===ja||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dl||n===Nl)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ul)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Kl||n===$l||n===Zl||n===Jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nc||n===ic||n===to||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const s_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r_=`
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

}`;class a_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Mf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mn({vertexShader:s_,fragmentShader:r_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o_ extends Ts{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null;const v=typeof XRWebGLBinding<"u",g=new a_,m={},_=e.getContextAttributes();let E=null,M=null;const T=[],w=[],x=new tt;let S=null,P=null;const A=new Hn;A.viewport=new Pe;const N=new Hn;N.viewport=new Pe;const U=[A,N],D=new c0;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Fo,T[Y]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Fo,T[Y]=gt),gt.getGripSpace()},this.getHand=function(Y){let gt=T[Y];return gt===void 0&&(gt=new Fo,T[Y]=gt),gt.getHandSpace()};function V(Y){const gt=w.indexOf(Y.inputSource);if(gt===-1)return;const Tt=T[gt];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,c||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",J);for(let Y=0;Y<T.length;Y++){const gt=w[Y];gt!==null&&(w[Y]=null,T[Y].disconnect(gt))}L=null,O=null,g.reset();for(const Y in m)delete m[Y];if(t.setRenderTarget(E),d=null,u=null,f=null,i=null,M=null,qt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){const Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",G),i.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,zt=null,xt=null;_.depth&&(xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Tt=_.stencil?Si:Pi,zt=_.stencil?er:hi);const Ft={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ft),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new bn(u.textureWidth,u.textureHeight,{format:li,type:Un,depthTexture:new nr(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Tt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new bn(d.framebufferWidth,d.framebufferHeight,{format:li,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),qt.setContext(i),qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Y){for(let gt=0;gt<Y.removed.length;gt++){const Tt=Y.removed[gt],zt=w.indexOf(Tt);zt>=0&&(w[zt]=null,T[zt].disconnect(Tt))}for(let gt=0;gt<Y.added.length;gt++){const Tt=Y.added[gt];let zt=w.indexOf(Tt);if(zt===-1){for(let Ft=0;Ft<T.length;Ft++)if(Ft>=w.length){w.push(Tt),zt=Ft;break}else if(w[Ft]===null){w[Ft]=Tt,zt=Ft;break}if(zt===-1)break}const xt=T[zt];xt&&xt.connect(Tt)}}function W(Y,gt){gt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(gt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let gt=Y.near,Tt=Y.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(Tt=g.depthFar)),D.near=N.near=A.near=gt,D.far=N.far=A.far=Tt,(L!==D.near||O!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,O=D.far),D.layers.mask=Y.layers.mask|6,A.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;const zt=Y.parent,xt=D.cameras;W(D,zt);for(let Ft=0;Ft<xt.length;Ft++)W(xt[Ft],zt);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,D,zt)};function Q(Y,gt,Tt){Tt===null?Y.matrix.copy(gt.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(gt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(gt.projectionMatrix),Y.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ro*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Y){return m[Y]};let at=null;function bt(Y,gt){if(h=gt.getViewerPose(c||a),p=gt,h!==null){const Tt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let zt=!1;Tt.length!==D.cameras.length&&(D.cameras.length=0,zt=!0);for(let Ot=0;Ot<Tt.length;Ot++){const ee=Tt[Ot];let ue=null;if(d!==null)ue=d.getViewport(ee);else{const ct=f.getViewSubImage(u,ee);ue=ct.viewport,Ot===0&&(t.setRenderTargetTextures(M,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(M))}let j=U[Ot];j===void 0&&(j=new Hn,j.layers.enable(Ot),j.viewport=new Pe,U[Ot]=j),j.matrix.fromArray(ee.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ee.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ue.x,ue.y,ue.width,ue.height),Ot===0&&(D.matrix.copy(j.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),zt===!0&&D.cameras.push(j)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){f=n.getBinding();const Ot=f.getDepthInformation(Tt[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,i.renderState)}if(xt&&xt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Ot=0;Ot<Tt.length;Ot++){const ee=Tt[Ot].camera;if(ee){let ue=m[ee];ue||(ue=new Mf,m[ee]=ue);const j=f.getCameraImage(ee);ue.sourceTexture=j}}}}for(let Tt=0;Tt<T.length;Tt++){const zt=w[Tt],xt=T[Tt];zt!==null&&xt!==void 0&&xt.update(zt,gt,c||a)}at&&at(Y,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),p=null}const qt=new Nf;qt.setAnimationLoop(bt),this.setAnimationLoop=function(Y){at=Y},this.dispose=function(){}}}const l_=new ae,Xf=new $t;Xf.set(-1,0,0,0,1,0,0,0,1);function c_(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Cf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,E,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=t.get(m),E=_.envMap,M=_.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function h_(s,t,e,n){let i={},r={};function a(_,E){const M=E.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,E){let M=i[_.id];M===void 0&&(p(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",g));const T=E.program;n.updateUBOMapping(_,T);const w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){const E=s.createBuffer(),M=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,M,T),s.bindBuffer(s.UNIFORM_BUFFER,null),E}function c(_){const E=i[_.id],M=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let w=0,x=M.length;w<x;w++){const S=M[w];if(Array.isArray(S))for(let P=0,A=S.length;P<A;P++)h(S[P],w,P,T);else h(S,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,E,M,T){if(u(_,E,M,T)===!0){const w=_.__offset,x=_.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){const A=x[P],N=v(A,!0);f(A,_.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,_.__data)}}function f(_,E,M){typeof _=="number"||typeof _=="boolean"?E[M]=_:_.isMatrix3?(E[M]=_.elements[0],E[M+1]=_.elements[1],E[M+2]=_.elements[2],E[M+3]=0,E[M+4]=_.elements[3],E[M+5]=_.elements[4],E[M+6]=_.elements[5],E[M+7]=0,E[M+8]=_.elements[6],E[M+9]=_.elements[7],E[M+10]=_.elements[8],E[M+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-M),M):_.toArray(E,M)}function u(_,E,M,T){const w=_.value,x=E+"_"+M;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);const S=T[x];let P=!1;for(let A=0;A<w.length;A++)d(w[A],S,A)===!0&&(P=!0);return P}return d(w,T,x)}function d(_,E,M){if(E[M]===void 0)return typeof _=="number"||typeof _=="boolean"?E[M]=_:ArrayBuffer.isView(_)?E[M]=_.slice():E[M]=_.clone(),!0;{const T=E[M];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return E[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){const E=_.uniforms;let M=0;const T=16;for(let x=0,S=E.length;x<S;x++){const P=Array.isArray(E[x])?E[x]:[E[x]];for(let A=0,N=P.length;A<N;A++){const U=P[A],D=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(E[x])||Array.isArray(U.value);let O=M;for(let G=0,J=D.length;G<J;G++){const W=D[G],Q=v(W,L),at=M%T,bt=at%Q.boundary,qt=at+bt;M+=bt,qt!==0&&T-qt<Q.storage&&(M+=T-qt),G===0&&(O=M),M+=Q.storage}const V=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new V((M-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}const w=M%T;return w>0&&(M+=T-w),_.__size=M,_.__cache={},this}function v(_,E){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){const E=_.target;E.removeEventListener("dispose",g),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}const u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ii=null;function f_(){return ii===null&&(ii=new Cc(u_,16,16,bs,ln),ii.name="DFG_LUT",ii.minFilter=_n,ii.magFilter=_n,ii.wrapS=Ti,ii.wrapT=Ti,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}class d_{constructor(t={}){const{canvas:e=Xd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Un}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const v=d,g=new Set([Tc,Ec,wc]),m=new Set([Un,hi,Gr,er,Sc,bc]),_=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]};let T=null,w=null;const x=[],S=[];let P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let N=!1,U=null,D=null,L=null,O=null;this._outputColorSpace=Ve;let V=0,G=0,J=null,W=-1,Q=null;const at=new Pe,bt=new Pe;let qt=null;const Y=new Lt(0);let gt=0,Tt=e.width,zt=e.height,xt=1,Ft=null,Ae=null;const Ot=new Pe(0,0,Tt,zt),ee=new Pe(0,0,Tt,zt);let ue=!1;const j=new Wr,ct=new Pc;let rt=!1,Et=!1;const pt=new ae,Yt=new C,Nt=new Pe,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function xe(){return J===null?xt:1}let F=n;function ke(b,z){return e.getContext(b,z)}let ie,Se,ot,Ne,Bt,Xt,R,y,B,et,Z,lt,ut,K,$,ht,At,I,q,nt,st,mt,vt;try{const b={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pc}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",_t,!1),F===null){const z="webgl2";if(F=ke(z,b),F===null)throw ke(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(b){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),me("WebGLRenderer: "+b.message),b}function Gt(){ie=new gx(F),ie.init(),st=new i_(F,ie),Se=new rx(F,ie,t,st),ot=new e_(F,ie),Se.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),D=F.createFramebuffer(),L=F.createFramebuffer(),O=F.createFramebuffer(),Ne=new _x(F),Bt=new Gv,Xt=new n_(F,ie,ot,Bt,Se,st,Ne),R=new mx(A),y=new x0(F),mt=new ix(F,y),B=new xx(F,y,Ne,mt),et=new yx(F,B,y,mt,Ne),I=new Mx(F,Se,Xt),$=new ax(Bt),Z=new kv(A,R,ie,Se,mt,$),lt=new c_(A,Bt),ut=new Vv,K=new $v(ie),At=new nx(A,R,ot,et,p,l),ht=new t_(A,et,Se),vt=new h_(F,Ne,Se,ot),q=new sx(F,ie,Ne),nt=new vx(F,ie,Ne),Ne.programs=Z.programs,A.capabilities=Se,A.extensions=ie,A.properties=Bt,A.renderLists=ut,A.shadowMap=ht,A.state=ot,A.info=Ne}v!==Un&&(P=new bx(v,e.width,e.height,o,i,r));const it=new o_(A,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const b=ie.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ie.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(b){b===void 0||b===xt||(xt=b,this.setSize(Tt,zt,!1))},this.getSize=function(b){return b.set(Tt,zt)},this.setSize=function(b,z,X=!0){if(it.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Tt=b,zt=z,e.width=Math.floor(b*xt),e.height=Math.floor(z*xt),X===!0&&(e.style.width=b+"px",e.style.height=z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Tt*xt,zt*xt).floor()},this.setDrawingBufferSize=function(b,z,X){Tt=b,zt=z,xt=X,e.width=Math.floor(b*X),e.height=Math.floor(z*X),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(v===Un){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(at)},this.getViewport=function(b){return b.copy(Ot)},this.setViewport=function(b,z,X,k){b.isVector4?Ot.set(b.x,b.y,b.z,b.w):Ot.set(b,z,X,k),ot.viewport(at.copy(Ot).multiplyScalar(xe()).round())},this.getScissor=function(b){return b.copy(ee)},this.setScissor=function(b,z,X,k){b.isVector4?ee.set(b.x,b.y,b.z,b.w):ee.set(b,z,X,k),ot.scissor(bt.copy(ee).multiplyScalar(xe()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(b){ot.setScissorTest(ue=b)},this.setOpaqueSort=function(b){Ft=b},this.setTransparentSort=function(b){Ae=b},this.getClearColor=function(b){return b.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,X=!0){let k=0;if(b){let H=!1;if(J!==null){const ft=J.texture.format;H=g.has(ft)}if(H){const ft=J.texture.type,Rt=m.has(ft),dt=At.getClearColor(),St=At.getClearAlpha(),Ut=dt.r,Ht=dt.g,le=dt.b;Rt?(_[0]=Ut,_[1]=Ht,_[2]=le,_[3]=St,F.clearBufferuiv(F.COLOR,0,_)):(E[0]=Ut,E[1]=Ht,E[2]=le,E[3]=St,F.clearBufferiv(F.COLOR,0,E))}else k|=F.COLOR_BUFFER_BIT}z&&(k|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&F.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),U=b},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),P!==null&&P.dispose(),At.dispose(),ut.dispose(),K.dispose(),Xt.dispose(),Bt.dispose(),R.dispose(),et.dispose(),B.dispose(),mt.dispose(),vt.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",Qc),it.removeEventListener("sessionend",jc),Qi.stop()};function Jt(b){b.preventDefault(),so("WebGLRenderer: Context Lost."),N=!0}function It(){so("WebGLRenderer: Context Restored."),N=!1;const b=Ne.autoReset,z=ht.enabled,X=ht.autoUpdate,k=ht.needsUpdate,H=ht.type;Gt(),Ne.autoReset=b,ht.enabled=z,ht.autoUpdate=X,ht.needsUpdate=k,ht.type=H}function _t(b){me("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function jt(b){const z=b.target;z.removeEventListener("dispose",jt),Ge(z)}function Ge(b){Wn(b),Bt.remove(b)}function Wn(b){const z=Bt.get(b).programs;z!==void 0&&(z.forEach(function(X){Z.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&Z.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,X,k,H,ft){z===null&&(z=ne);const Rt=H.isMesh&&H.matrixWorld.determinantAffine()<0,dt=ld(b,z,X,k,H);ot.setMaterial(k,Rt);let St=X.index,Ut=1;if(k.wireframe===!0){if(St=B.getWireframeAttribute(X),St===void 0)return;Ut=2}const Ht=X.drawRange,le=X.attributes.position;let Pt=Ht.start*Ut,se=(Ht.start+Ht.count)*Ut;ft!==null&&(Pt=Math.max(Pt,ft.start*Ut),se=Math.min(se,(ft.start+ft.count)*Ut)),St!==null?(Pt=Math.max(Pt,0),se=Math.min(se,St.count)):le!=null&&(Pt=Math.max(Pt,0),se=Math.min(se,le.count));const Ue=se-Pt;if(Ue<0||Ue===1/0)return;mt.setup(H,k,dt,X,St);let Ee,be=q;if(St!==null&&(Ee=y.get(St),be=nt,be.setIndex(Ee)),H.isMesh)k.wireframe===!0?(ot.setLineWidth(k.wireframeLinewidth*xe()),be.setMode(F.LINES)):be.setMode(F.TRIANGLES);else if(H.isLine){let nn=k.linewidth;nn===void 0&&(nn=1),ot.setLineWidth(nn*xe()),H.isLineSegments?be.setMode(F.LINES):H.isLineLoop?be.setMode(F.LINE_LOOP):be.setMode(F.LINE_STRIP)}else H.isPoints?be.setMode(F.POINTS):H.isSprite&&be.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))be.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const nn=H._multiDrawStarts,Ct=H._multiDrawCounts,fn=H._multiDrawCount,ve=St?y.get(St).bytesPerElement:1,ji=Bt.get(k).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)ji.setValue(F,"_gl_DrawID",sn),be.render(nn[sn]/ve,Ct[sn])}else if(H.isInstancedMesh)be.renderInstances(Pt,Ue,H.count);else if(X.isInstancedBufferGeometry){const nn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,nn);be.renderInstances(Pt,Ue,Ct)}else be.render(Pt,Ue)};function Jc(b,z,X,k){U!==null&&b.isNodeMaterial&&U.setObject(k,b),rt===!0&&$.setState(b,X,!1),b.transparent===!0&&b.side===en&&b.forceSinglePass===!1?(b.side=Sn,b.needsUpdate=!0,ur(b,z,k),b.side=ys,b.needsUpdate=!0,ur(b,z,k),b.side=en):ur(b,z,k)}this.compile=function(b,z,X=null){X===null&&(X=b),U!==null&&U.renderStart(b,z,X),w=K.get(X),w.init(z),S.push(w),X.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),b!==X&&b.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),Et=this.localClippingEnabled,rt=$.init(this.clippingPlanes,Et),rt===!0&&$.setGlobalState(this.clippingPlanes,z),U!==null&&ht.render(w.state.shadowsArray,X,z);const k=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ft=H.material;if(ft)if(Array.isArray(ft))for(let Rt=0;Rt<ft.length;Rt++){const dt=ft[Rt];Jc(dt,X,z,H),k.add(dt)}else Jc(ft,X,z,H),k.add(ft)}),w=S.pop(),U!==null&&U.renderEnd(),k},this.compileAsync=function(b,z,X=null){const k=this.compile(b,z,X);return new Promise(H=>{function ft(){if(k.forEach(function(Rt){const St=Bt.get(Rt).currentProgram;(St===void 0||St.isReady())&&k.delete(Rt)}),k.size===0){H(b);return}setTimeout(ft,10)}ie.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let yo=null;function ad(b){yo&&yo(b)}function Qc(){Qi.stop()}function jc(){Qi.start()}const Qi=new Nf;Qi.setAnimationLoop(ad),typeof self<"u"&&Qi.setContext(self),this.setAnimationLoop=function(b){yo=b,it.setAnimationLoop(b),b===null?Qi.stop():Qi.start()},it.addEventListener("sessionstart",Qc),it.addEventListener("sessionend",jc),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(b,z);const X=it.enabled===!0&&it.isPresenting===!0,k=P!==null&&(J===null||X)&&P.begin(A,J);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(z),z=it.getCamera()),b.isScene===!0&&b.onBeforeRender(A,b,z,J),w=K.get(b,S.length),w.init(z),w.state.textureUnits=Xt.getTextureUnits(),S.push(w),pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ct.setFromArrayCamera(z):j.setFromProjectionMatrix(pt,Qn,z.reversedDepth),Et=this.localClippingEnabled,rt=$.init(this.clippingPlanes,Et),T=ut.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){const Rt=A.xr.getDepthSensingMesh();Rt!==null&&So(Rt,z,-1/0,A.sortObjects)}So(b,z,0,A.sortObjects),T.finish(),U!==null&&U.updateLights(w.state.lightsArray),A.sortObjects===!0&&T.sort(Ft,Ae),oe=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,oe&&At.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),rt===!0&&$.beginShadows();const H=w.state.shadowsArray;if(ht.render(H,b,z),rt===!0&&$.endShadows(),(k&&P.hasRenderPass())===!1){const Rt=T.opaque,dt=T.transmissive;if(w.setupLights(),z.isArrayCamera){const St=z.cameras;if(dt.length>0)for(let Ut=0,Ht=St.length;Ut<Ht;Ut++){const le=St[Ut];eh(Rt,dt,b,le)}oe&&At.render(b);for(let Ut=0,Ht=St.length;Ut<Ht;Ut++){const le=St[Ut];th(T,b,le,le.viewport)}}else dt.length>0&&eh(Rt,dt,b,z),oe&&At.render(b),th(T,b,z)}J!==null&&G===0&&(Xt.updateMultisampleRenderTarget(J),Xt.updateRenderTargetMipmap(J)),k&&P.end(A),b.isScene===!0&&b.onAfterRender(A,b,z),mt.resetDefaultState(),W=-1,Q=null,S.pop(),S.length>0?(w=S[S.length-1],Xt.setTextureUnits(w.state.textureUnits),rt===!0&&$.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,U!==null&&U.renderEnd()};function So(b,z,X,k){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Rt=z.isArrayCamera?ct:j;if(!b.frustumCulled||b.intersectsFrustum(Rt)){k&&Nt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(pt);const dt=et.update(b),St=b.material;St.visible&&T.push(b,dt,St,X,Nt.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){const Rt=z.isArrayCamera?ct:j;if(!b.frustumCulled||b.intersectsFrustum(Rt)){const dt=et.update(b),St=b.material;if(k&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Nt.copy(b.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Nt.copy(dt.boundingSphere.center)),Nt.applyMatrix4(b.matrixWorld).applyMatrix4(pt)),Array.isArray(St)){const Ut=dt.groups;for(let Ht=0,le=Ut.length;Ht<le;Ht++){const Pt=Ut[Ht],se=St[Pt.materialIndex];se&&se.visible&&T.push(b,dt,se,X,Nt.z,Pt,z)}}else St.visible&&T.push(b,dt,St,X,Nt.z,null,z)}}}const ft=b.children;for(let Rt=0,dt=ft.length;Rt<dt;Rt++)So(ft[Rt],z,X,k)}function th(b,z,X,k){const{opaque:H,transmissive:ft,transparent:Rt}=b;w.setupLightsView(X),rt===!0&&$.setGlobalState(A.clippingPlanes,X),k&&ot.viewport(at.copy(k)),H.length>0&&ea(H,z,X),ft.length>0&&ea(ft,z,X),Rt.length>0&&ea(Rt,z,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function eh(b,z,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[k.id]===void 0){const Pt=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[k.id]=new bn(1,1,{generateMipmaps:!0,type:Pt?ln:Un,minFilter:tr,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}const ft=w.state.transmissionRenderTarget[k.id],Rt=k.viewport||at;ft.setSize(Rt.z*A.transmissionResolutionScale,Rt.w*A.transmissionResolutionScale);const dt=A.getRenderTarget(),St=A.getActiveCubeFace(),Ut=A.getActiveMipmapLevel();A.setRenderTarget(ft),A.getClearColor(Y),gt=A.getClearAlpha(),gt<1&&A.setClearColor(16777215,.5),A.clear(),oe&&At.render(X);const Ht=A.toneMapping;A.toneMapping=Ai;const le=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),w.setupLightsView(k),rt===!0&&$.setGlobalState(A.clippingPlanes,k),ea(b,X,k),Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let se=0,Ue=z.length;se<Ue;se++){const Ee=z[se],{object:be,geometry:nn,material:Ct,group:fn}=Ee;if(Ct.side===en&&be.layers.test(k.layers)){const ve=Ct.side;Ct.side=Sn,Ct.needsUpdate=!0,nh(be,X,k,nn,Ct,fn),Ct.side=ve,Ct.needsUpdate=!0,Pt=!0}}Pt===!0&&(Xt.updateMultisampleRenderTarget(ft),Xt.updateRenderTargetMipmap(ft))}A.setRenderTarget(dt,St,Ut),A.setClearColor(Y,gt),le!==void 0&&(k.viewport=le),A.toneMapping=Ht}function ea(b,z,X){const k=z.isScene===!0?z.overrideMaterial:null;for(let H=0,ft=b.length;H<ft;H++){const Rt=b[H],{object:dt,geometry:St,group:Ut}=Rt;let Ht=Rt.material;Ht.allowOverride===!0&&k!==null&&(Ht=k),dt.layers.test(X.layers)&&nh(dt,z,X,St,Ht,Ut)}}function nh(b,z,X,k,H,ft){U!==null&&H.isNodeMaterial&&U.setObject(b,H),b.onBeforeRender(A,z,X,k,H,ft),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(A,z,X,k,b,ft),H.transparent===!0&&H.side===en&&H.forceSinglePass===!1?(H.side=Sn,H.needsUpdate=!0,A.renderBufferDirect(X,z,k,H,b,ft),H.side=ys,H.needsUpdate=!0,A.renderBufferDirect(X,z,k,H,b,ft),H.side=en):A.renderBufferDirect(X,z,k,H,b,ft),b.onAfterRender(A,z,X,k,H,ft)}function ih(b){let z=0;for(const X of b)X.texture!==null&&z++;return z}function ur(b,z,X){z.isScene!==!0&&(z=ne);const k=Bt.get(b),H=w.state.lights,ft=w.state.shadowsArray,Rt=H.state.version,dt=Z.getParameters(b,H.state,ft,z,X,w.state.lightProbeGridArray),St=Z.getProgramCacheKey(dt);let Ut=k.programs;k.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,k.fog=z.fog;const Ht=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;k.envMap=R.get(b.envMap||k.environment,Ht),k.envMapRotation=k.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Ut===void 0&&(b.addEventListener("dispose",jt),Ut=new Map,k.programs=Ut,k.programVariants=new Map);let le=Ut.get(St);if(le!==void 0){if(k.currentProgram===le&&k.lightsStateVersion===Rt)return rh(b,dt),le}else dt.uniforms=Z.getUniforms(b),U!==null&&b.isNodeMaterial&&U.build(b,X,dt),b.onBeforeCompile(dt,A),le=Z.acquireProgram(dt,St),Ut.set(St,le),k.uniforms=dt.uniforms;const Pt=k.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pt.clippingPlanes=$.uniform),rh(b,dt),k.needsLights=hd(b),k.lightsStateVersion=Rt,k.needsLights&&(Pt.ambientLightColor.value=H.state.ambient,Pt.sunLights.value=H.state.sun,Pt.sunLightShadows.value=H.state.sunShadow,Pt.directionalLights.value=H.state.directional,Pt.directionalLightShadows.value=H.state.directionalShadow,Pt.spotLights.value=H.state.spot,Pt.spotLightShadows.value=H.state.spotShadow,Pt.rectAreaLights.value=H.state.rectArea,Pt.ltc_1.value=H.state.rectAreaLTC1,Pt.ltc_2.value=H.state.rectAreaLTC2,Pt.pointLights.value=H.state.point,Pt.pointLightShadows.value=H.state.pointShadow,Pt.hemisphereLights.value=H.state.hemi,Pt.sunShadowMatrix.value=H.state.sunShadowMatrix,Pt.sunShadowCascade.value=H.state.sunShadowCascade,Pt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Pt.spotLightMatrix.value=H.state.spotLightMatrix,Pt.spotLightMap.value=H.state.spotLightMap,Pt.pointShadowMatrix.value=H.state.pointShadowMatrix),k.numLightProbeGrids=ih(w.state.lightProbeGridArray),k.currentProgram=le,k.uniformsList=null,le}function od(b,z,X,k,H){const ft=Bt.get(b),Rt=ft.currentProgram.id+","+k+","+H;let dt=ft.programVariants.get(Rt);return dt===void 0?(dt=ur(b,z,X),ft.programVariants.set(Rt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=k,ft.toneMapping=H),dt}function sh(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=Za.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function rh(b,z){const X=Bt.get(b);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function ld(b,z,X,k,H){z.isScene!==!0&&(z=ne),Xt.resetTextureUnits();const ft=z.fog,Rt=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?z.environment:null,dt=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ce.workingColorSpace,St=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ut=R.get(k.envMap||Rt,St),Ht=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,le=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Pt=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,Ue=!!X.morphAttributes.color;let Ee=Ai;k.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ee=A.toneMapping);const be=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nn=be!==void 0?be.length:0,Ct=Bt.get(k),fn=w.state.lights;if(rt===!0&&(Et===!0||b!==Q)){const Re=b===Q&&k.id===W;$.setState(k,b,Re)}let ve=!1,ji=!1;k.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==fn.state.version||H.isBatchedMesh&&Ct.batching===!1||!H.isBatchedMesh&&Ct.batching===!0||H.isBatchedMesh&&Ct.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ct.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ct.instancing===!1||!H.isInstancedMesh&&Ct.instancing===!0||H.isSkinnedMesh&&Ct.skinning===!1||!H.isSkinnedMesh&&Ct.skinning===!0||H.isInstancedMesh&&Ct.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ct.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ct.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ct.instancingMorph===!1&&H.morphTexture!==null||Ct.envMap!==Ut||k.fog===!0&&Ct.fog!==ft||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==$.numPlanes||Ct.numIntersection!==$.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==le||Ct.morphTargets!==Pt||Ct.morphNormals!==se||Ct.morphColors!==Ue||Ct.morphTargetsCount!==nn||Ct.numLightProbeGrids!==ih(w.state.lightProbeGridArray)?ve=!0:(Ct.outputColorSpace!==dt||Ct.toneMapping!==Ee)&&(ji=!0):(ve=!0,Ct.__version=k.version);let sn=Ct.currentProgram;(ve===!0||ji===!0)&&(sn=ji===!0?od(k,z,H,dt,Ee):ur(k,z,H),U&&k.isNodeMaterial&&U.onUpdateProgram(k,sn,Ct));let na=!1,Ii=!1,ts=!1;const pe=sn.getUniforms(),Qe=Ct.uniforms;if(ot.useProgram(sn.program)&&(na=!0,Ii=!0,ts=!0),k.id!==W&&(W=k.id,Ii=!0),na||Q!==b){ot.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),pe.setValue(F,"projectionMatrix",b.projectionMatrix),pe.setValue(F,"viewMatrix",b.matrixWorldInverse);const qe=pe.map.cameraPosition;qe!==void 0&&qe.setValue(F,Yt.setFromMatrixPosition(b.matrixWorld)),Se.logarithmicDepthBuffer&&pe.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&pe.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),Q!==b&&(Q=b,Ii=!0,ts=!0)}if(Ct.needsLights&&(fn.state.sunShadowMap.length>0&&pe.setValue(F,"sunShadowMap",fn.state.sunShadowMap,Xt),fn.state.directionalShadowMap.length>0&&pe.setValue(F,"directionalShadowMap",fn.state.directionalShadowMap,Xt),fn.state.spotShadowMap.length>0&&pe.setValue(F,"spotShadowMap",fn.state.spotShadowMap,Xt),fn.state.pointShadowMap.length>0&&pe.setValue(F,"pointShadowMap",fn.state.pointShadowMap,Xt)),H.isSkinnedMesh){pe.setOptional(F,H,"bindMatrix"),pe.setOptional(F,H,"bindMatrixInverse");const Re=H.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),pe.setValue(F,"boneTexture",Re.boneTexture,Xt))}H.isBatchedMesh&&(pe.setOptional(F,H,"batchingTexture"),pe.setValue(F,"batchingTexture",H._matricesTexture,Xt),pe.setOptional(F,H,"batchingIdTexture"),pe.setValue(F,"batchingIdTexture",H._indirectTexture,Xt),pe.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&pe.setValue(F,"batchingColorTexture",H._colorsTexture,Xt));const Xn=X.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&I.update(H,X,sn),(Ii||Ct.receiveShadow!==H.receiveShadow)&&(Ct.receiveShadow=H.receiveShadow,pe.setValue(F,"receiveShadow",H.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&z.environment!==null&&(Qe.envMapIntensity.value=z.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=f_()),Ii){if(pe.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ct.needsLights&&cd(Qe,ts),ft&&k.fog===!0&&lt.refreshFogUniforms(Qe,ft),lt.refreshMaterialUniforms(Qe,k,xt,zt,w.state.transmissionRenderTarget[b.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){const Re=M;let qe=0;for(const ti of w.state.lightProbeGridArray)ti.texture!==null&&(Re.textures[qe]=ti.texture,Re.min[qe]=ti.boundingBox.min,Re.max[qe]=ti.boundingBox.max,Re.resolution[qe]=ti.resolution,Re.intensity[qe]=ti.intensity,qe++);for(const ti in Re)Re[ti].length=qe;Qe.probesSH.value=Re.textures,Qe.probesMin.value=Re.min,Qe.probesMax.value=Re.max,Qe.probesResolution.value=Re.resolution,Qe.probesIntensity.value=Re.intensity}Za.upload(F,sh(Ct),Qe,Xt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Za.upload(F,sh(Ct),Qe,Xt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&pe.setValue(F,"center",H.center),pe.setValue(F,"modelViewMatrix",H.modelViewMatrix),pe.setValue(F,"normalMatrix",H.normalMatrix),pe.setValue(F,"modelMatrix",H.matrixWorld),k.uniformsGroups!==void 0){const Re=k.uniformsGroups;for(let qe=0,ti=Re.length;qe<ti;qe++){const oh=Re[qe];vt.update(oh,sn),vt.bind(oh,sn)}}return sn}function cd(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function hd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(b,z,X){const k=Bt.get(b);k.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Bt.get(b.texture).__webglTexture=z,Bt.get(b.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){const X=Bt.get(b);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,X=0){J=b,V=z,G=X;let k=null,H=!1,ft=!1;if(b){const dt=Bt.get(b);if(dt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(F.FRAMEBUFFER,dt.__webglFramebuffer),at.copy(b.viewport),bt.copy(b.scissor),qt=b.scissorTest,ot.viewport(at),ot.scissor(bt),ot.setScissorTest(qt),W=-1;return}else if(dt.__webglFramebuffer===void 0)Xt.setupRenderTarget(b);else if(dt.__hasExternalTextures)Xt.rebindTextures(b,Bt.get(b.texture).__webglTexture,Bt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ht=b.depthTexture;if(dt.__boundDepthTexture!==Ht){if(Ht!==null&&Bt.has(Ht)&&(b.width!==Ht.image.width||b.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(b)}}const St=b.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(ft=!0);const Ut=Bt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?k=Ut[z][X]:k=Ut[z],H=!0):b.samples>0&&Xt.useMultisampledRTT(b)===!1?k=Bt.get(b).__webglMultisampledFramebuffer:Array.isArray(Ut)?k=Ut[X]:k=Ut,at.copy(b.viewport),bt.copy(b.scissor),qt=b.scissorTest}else at.copy(Ot).multiplyScalar(xt).round(),bt.copy(ee).multiplyScalar(xt).round(),qt=ue;if(X!==0&&(k=D),ot.bindFramebuffer(F.FRAMEBUFFER,k)&&ot.drawBuffers(b,k),ot.viewport(at),ot.scissor(bt),ot.setScissorTest(qt),H){const dt=Bt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,dt.__webglTexture,X)}else if(ft){const dt=z;for(let St=0;St<b.textures.length;St++){const Ut=Bt.get(b.textures[St]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+St,Ut.__webglTexture,X,dt)}}else if(b!==null&&X!==0){const dt=Bt.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,dt.__webglTexture,X)}W=-1};function ah(b){const z=Bt.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Se.textureFormatReadable(b.format),z.__typeReadable=Se.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,X,k,H,ft,Rt,dt=0){if(!(b&&b.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St){const Ut=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,St);try{const Ht=b.textures[dt],le=Ht.format,Pt=Ht.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);const se=ah(Ht);if(se.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-k&&X>=0&&X<=b.height-H&&F.readPixels(z,X,k,H,st.convert(le),st.convert(Pt),ft)}finally{ot.bindFramebuffer(F.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(b,z,X,k,H,ft,Rt,dt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Bt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Rt!==void 0&&(St=St[Rt]),Array.isArray(St)&&(St=St[0]),St)if(z>=0&&z<=b.width-k&&X>=0&&X<=b.height-H){const Ut=ot.getBoundFramebuffer(F.READ_FRAMEBUFFER);ot.bindFramebuffer(F.READ_FRAMEBUFFER,St);const Ht=b.textures[dt],le=Ht.format,Pt=Ht.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+dt);const se=ah(Ht);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ue),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(z,X,k,H,st.convert(le),st.convert(Pt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);const Ee=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await qd(F,Ee,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ue),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ue),F.deleteSync(Ee),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,X=0){const k=Math.pow(2,-X),H=Math.floor(b.image.width*k),ft=Math.floor(b.image.height*k),Rt=z!==null?z.x:0,dt=z!==null?z.y:0;Xt.setTexture2D(b,0),ot.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Rt,dt,H,ft),ot.unbindTexture()},this.copyTextureToTexture=function(b,z,X=null,k=null,H=0,ft=0){let Rt,dt,St,Ut,Ht,le,Pt,se,Ue;const Ee=b.isCompressedTexture?b.mipmaps[ft]:b.image;if(X!==null)Rt=X.max.x-X.min.x,dt=X.max.y-X.min.y,St=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,Ht=X.min.y,le=X.isBox3?X.min.z:0;else{const pe=Math.pow(2,-H);Rt=Math.floor(b.width*pe),dt=Math.floor(b.height*pe),b.isDataArrayTexture?St=Ee.depth:b.isData3DTexture?St=Math.floor(Ee.depth*pe):St=1,Ut=0,Ht=0,le=0}k!==null?(Pt=k.x,se=k.y,Ue=k.z):(Pt=0,se=0,Ue=0);const be=st.convert(z.format),nn=st.convert(z.type);let Ct;z.isData3DTexture?(Xt.setTexture3D(z,0),Ct=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xt.setTexture2DArray(z,0),Ct=F.TEXTURE_2D_ARRAY):(Xt.setTexture2D(z,0),Ct=F.TEXTURE_2D),ot.activeTexture(F.TEXTURE0),ot.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),ot.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ot.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);const fn=ot.getParameter(F.UNPACK_ROW_LENGTH),ve=ot.getParameter(F.UNPACK_IMAGE_HEIGHT),ji=ot.getParameter(F.UNPACK_SKIP_PIXELS),sn=ot.getParameter(F.UNPACK_SKIP_ROWS),na=ot.getParameter(F.UNPACK_SKIP_IMAGES);ot.pixelStorei(F.UNPACK_ROW_LENGTH,Ee.width),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ee.height),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,Ut),ot.pixelStorei(F.UNPACK_SKIP_ROWS,Ht),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,le);const Ii=b.isDataArrayTexture||b.isData3DTexture,ts=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){const pe=Bt.get(b),Qe=Bt.get(z),Xn=Bt.get(pe.__renderTarget),Re=Bt.get(Qe.__renderTarget);ot.bindFramebuffer(F.READ_FRAMEBUFFER,Xn.__webglFramebuffer),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let qe=0;qe<St;qe++)Ii&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(b).__webglTexture,H,le+qe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,ft,Ue+qe)),F.blitFramebuffer(Ut,Ht,Ut+Rt,Ht+dt,Pt,se,Pt+Rt,se+dt,F.DEPTH_BUFFER_BIT,F.NEAREST);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Bt.has(b)){const pe=Bt.get(b),Qe=Bt.get(z);ot.bindFramebuffer(F.READ_FRAMEBUFFER,L),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let Xn=0;Xn<St;Xn++)Ii?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,pe.__webglTexture,H,le+Xn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pe.__webglTexture,H),ts?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,ft,Ue+Xn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qe.__webglTexture,ft),H!==0?F.blitFramebuffer(Ut,Ht,Ut+Rt,Ht+dt,Pt,se,Pt+Rt,se+dt,F.COLOR_BUFFER_BIT,F.NEAREST):ts?F.copyTexSubImage3D(Ct,ft,Pt,se,Ue+Xn,Ut,Ht,Rt,dt):F.copyTexSubImage2D(Ct,ft,Pt,se,Ut,Ht,Rt,dt);ot.bindFramebuffer(F.READ_FRAMEBUFFER,null),ot.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ts?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(Ct,ft,Pt,se,Ue,Rt,dt,St,be,nn,Ee.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(Ct,ft,Pt,se,Ue,Ee.width,Ee.height,St,be,Ee.data):F.texSubImage3D(Ct,ft,Pt,se,Ue,Rt,dt,St,be,nn,Ee):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,Pt,se,Rt,dt,be,nn,Ee.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,Pt,se,Ee.width,Ee.height,be,Ee.data):F.texSubImage2D(F.TEXTURE_2D,ft,Pt,se,Rt,dt,be,nn,Ee);ot.pixelStorei(F.UNPACK_ROW_LENGTH,fn),ot.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve),ot.pixelStorei(F.UNPACK_SKIP_PIXELS,ji),ot.pixelStorei(F.UNPACK_SKIP_ROWS,sn),ot.pixelStorei(F.UNPACK_SKIP_IMAGES,na),ft===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(Ct),ot.unbindTexture()},this.initRenderTarget=function(b){Bt.get(b).__webglFramebuffer===void 0&&Xt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Xt.setTextureCube(b,0):b.isData3DTexture?Xt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Xt.setTexture2DArray(b,0):Xt.setTexture2D(b,0),ot.unbindTexture()},this.resetState=function(){V=0,G=0,J=null,ot.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}const Ja={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class cr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const p_=new kc(-1,1,1,-1,0,1);class m_ extends Xe{constructor(){super(),this.setAttribute("position",new ge([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ge([0,2,0,0,2,0],2))}}const g_=new m_;class Vc{constructor(t){this._mesh=new Zt(g_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,p_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class x_ extends cr{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Mn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Kr.clone(t.uniforms),this.material=new Mn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Vc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class yu extends cr{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class v_ extends cr{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class __{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new tt);this._width=n.width,this._height=n.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new x_(Ja),this.copyPass.material.blending=xs,this.timer=new Df}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}yu!==void 0&&(a instanceof yu?n=!0:a instanceof v_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class M_ extends cr{constructor(){super(),this.isOutputPass=!0,this.uniforms=Kr.clone(Na.uniforms),this.material=new Pf({name:Na.name,uniforms:this.uniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader}),this._fsQuad=new Vc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===Me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===mc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===_c?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===vc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class y_ extends cr{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Lt}render(t,e,n){const i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}}const S_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Lt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class rr extends cr{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new tt(t.x,t.y):new tt(256,256),this.clearColor=new Lt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,a,{type:ln,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const f=new bn(r,a,{type:ln,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const u=new bn(r,a,{type:ln,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=S_;this.highPassUniforms=Kr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new tt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Kr.clone(Ja.uniforms),this.blendMaterial=new Mn({uniforms:this.copyUniforms,vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader,premultipliedAlpha:!0,blending:js,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Lt,this._oldClearAlpha=1,this._basic=new We,this._fsQuad=new Vc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new tt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=rr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=rr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const i=[],r=[];for(let a=1;a<t;a+=2){const o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new Mn({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new tt(.5,.5)},direction:{value:new tt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Mn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}rr.BlurDirectionX=new tt(1,0);rr.BlurDirectionY=new tt(0,1);class b_{ctx;master;motor;music;noise;on=!1;toggle(t){this.on=t,t&&!this.ctx&&this.init(),t&&this.ctx?.resume(),this.master?.gain.setTargetAtTime(t?.5:0,this.ctx.currentTime,.08)}init(){const t=this.ctx=new AudioContext;this.master=t.createGain(),this.master.gain.value=0,this.master.connect(t.destination),this.music=t.createGain(),this.music.gain.value=.7,this.music.connect(this.master),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);const e=this.noise.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;setInterval(this.schedule,70);const n=t.createOscillator(),i=t.createOscillator(),r=t.createBiquadFilter(),a=t.createGain();n.type="triangle",i.type="sawtooth",r.type="lowpass",a.gain.value=0,n.connect(r),i.connect(r),r.connect(a),a.connect(this.master),n.start(),i.start(),this.motor={a:n,b:i,f:r,g:a}}engine(t){if(!this.on||!this.motor)return;const e=this.ctx.currentTime,n=this.motor;n.a.frequency.setTargetAtTime(58+t*2.6,e,.08),n.b.frequency.setTargetAtTime(58.7+t*2.6,e,.08),n.f.frequency.setTargetAtTime(160+t*16,e,.1),n.g.gain.setTargetAtTime(.03+Math.min(1,t/40)*.08,e,.1)}note(t,e=0,n=.5,i=.16,r=t){if(!this.on||!this.ctx)return;const a=this.ctx,o=a.currentTime+e,l=a.createOscillator(),c=a.createGain();l.type="sine",l.frequency.setValueAtTime(t,o),l.frequency.exponentialRampToValueAtTime(r,o+n),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+.012),c.gain.exponentialRampToValueAtTime(1e-4,o+n),l.connect(c),c.connect(this.master),l.start(o),l.stop(o+n+.05)}ship(){if(!this.on||!this.ctx)return;const t=this.ctx;for(const[e,n]of[[98,0],[123.5,0],[98,1.9],[123.5,1.9]]){const i=t.currentTime+n,r=t.createOscillator(),a=t.createGain(),o=t.createBiquadFilter();r.type="sawtooth",r.frequency.value=e,o.type="lowpass",o.frequency.value=520,a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(.11,i+.15),a.gain.setValueAtTime(.11,i+1.3),a.gain.exponentialRampToValueAtTime(1e-4,i+1.7),r.connect(o),o.connect(a),a.connect(this.master),r.start(i),r.stop(i+1.8)}}gull(){this.note(1450,0,.16,.04,980),this.note(1650,.19,.2,.04,1100),this.note(1500,.42,.14,.03,1e3)}horn(){for(const t of[415,523])this.note(t,0,.42,.2)}pulse(){this.note(240,0,.9,.22,980)}found(t){const n=392*2**(([0,2,4,7,9][t%5]+12*Math.floor(t/5))/12);this.note(n,0,.6),this.note(n*1.5,.09,.7)}arrive(){[392,494,587,784].forEach((t,e)=>this.note(t,e*.07,.8,.12))}crowd(){if(!this.on||!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource(),i=t.createBiquadFilter(),r=t.createGain();n.buffer=this.noise,n.loop=!0,i.type="bandpass",i.frequency.setValueAtTime(500,e),i.frequency.linearRampToValueAtTime(1100,e+.5),i.Q.value=.7,r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.5,e+.25),r.gain.exponentialRampToValueAtTime(.001,e+2.6),n.connect(i),i.connect(r),r.connect(this.master),n.start(e),n.stop(e+2.7)}alarm(){for(let t=0;t<6;t++)this.note(t%2?520:780,t*.2,.19,.2)}fanfare(){[523,659,784,1047,784,1047].forEach((t,e)=>{this.note(t,e*.12,.6,.16),this.note(t/2,e*.12,.6,.12)})}step=0;at=0;station=0;setStation(t){this.station=t,this.step=0,this.ctx&&(this.at=this.ctx.currentTime+.12)}schedule=()=>{if(!this.on||!this.ctx||document.hidden)return;const t=w_[this.station],e=60/t.bpm/t.div;for(this.at<this.ctx.currentTime&&(this.at=this.ctx.currentTime+.05);this.at<this.ctx.currentTime+.25;)this.tick(t,this.step++,this.at,e),this.at+=e};tick(t,e,n,i){const r=e%t.steps,a=Math.floor(e/t.steps),o=(f,u=0)=>440*2**((t.tonic+t.scale[(f%7+7)%7]+12*(Math.floor(f/7)+u)-69)/12);t.dum.includes(r)&&this.drum(n,t.drum==="davul"?"davul":"dum",t.drum==="davul"?.6:.42),t.tek.includes(r)&&this.drum(n,"tek",t.drum==="davul"?.22:.16),t.ka?.includes(r)&&this.drum(n,"ka",.07);const l=t.bass[a%t.bass.length];r===0&&(this.tone(n,o(l,-2),i*t.steps,.12,"triangle",500,.02),t.drone&&this.tone(n,o(0,-1),i*t.steps,t.drone,"sawtooth",700,.3));const c=t.melody[a%t.melody.length],h=c[r];if(h&&h!=="."&&h!=="-"){let f=1;for(;c[r+f]===".";)f++;this.lead(t.lead,n,o(Number(h)),i*f)}}lead(t,e,n,i){const r=this.ctx,a=r.createGain(),o=r.createBiquadFilter();if(o.connect(a),a.connect(this.music),t==="baglama"){const p=i>.3?Math.floor(i/.075):1;for(let v=0;v<p;v++){const g=e+v*.075,m=r.createOscillator(),_=r.createGain();m.type="sawtooth",m.frequency.value=n,_.gain.setValueAtTime(0,g),_.gain.linearRampToValueAtTime(v?.05:.09,g+.004),_.gain.exponentialRampToValueAtTime(.001,g+(p>1?.11:i+.25)),m.connect(_),_.connect(o),m.start(g),m.stop(g+i+.3)}o.type="lowpass",o.frequency.setValueAtTime(3200,e),o.frequency.exponentialRampToValueAtTime(900,e+i+.2),o.Q.value=3,a.gain.value=1;return}const l=r.createOscillator(),c=r.createOscillator(),h=r.createOscillator(),f=r.createGain();h.frequency.value=t==="zurna"?5.8:4.5,f.gain.value=n*(t==="zurna"?.012:.008),h.connect(f),f.connect(l.frequency),f.connect(c.frequency),l.frequency.value=n,c.frequency.value=n*(t==="zurna"?1.004:2),l.type=t==="zurna"?"sawtooth":"sine",c.type=t==="zurna"?"square":"sine",o.type=t==="zurna"?"bandpass":"lowpass",o.frequency.value=t==="zurna"?1500:2400,o.Q.value=t==="zurna"?1.6:.7;const u=t==="zurna"?.11:.09;a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(u,e+(t==="ney"?.08:.02)),a.gain.setValueAtTime(u,e+Math.max(.03,i-.04)),a.gain.linearRampToValueAtTime(0,e+i+.03);const d=r.createGain();d.gain.value=t==="zurna"?.5:.15,l.connect(o),c.connect(d),d.connect(o);for(const p of[l,c,h])p.start(e),p.stop(e+i+.06);if(t==="ney"){const p=r.createBufferSource(),v=r.createBiquadFilter(),g=r.createGain();p.buffer=this.noise,v.type="bandpass",v.frequency.value=n*2,v.Q.value=2,g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(.05,e+.06),g.gain.linearRampToValueAtTime(0,e+i),p.connect(v),v.connect(g),g.connect(this.music),p.start(e,Math.random()),p.stop(e+i+.05)}}tone(t,e,n,i,r,a,o=.008){const l=this.ctx,c=l.createOscillator(),h=l.createBiquadFilter(),f=l.createGain();c.type=r,c.frequency.value=e,h.type="lowpass",h.frequency.value=a,f.gain.setValueAtTime(0,t),f.gain.linearRampToValueAtTime(i,t+o),f.gain.exponentialRampToValueAtTime(5e-4,t+n),c.connect(h),h.connect(f),f.connect(this.music),c.start(t),c.stop(t+n+.02)}drum(t,e,n){const i=this.ctx,r=i.createGain();if(r.connect(this.music),r.gain.setValueAtTime(n,t),e==="davul"||e==="dum"){const c=i.createOscillator(),h=e==="davul"?.42:.22;c.frequency.setValueAtTime(e==="davul"?95:140,t),c.frequency.exponentialRampToValueAtTime(e==="davul"?48:70,t+h*.6),r.gain.exponentialRampToValueAtTime(.001,t+h),c.connect(r),c.start(t),c.stop(t+h+.02);return}const a=i.createBufferSource(),o=i.createBiquadFilter(),l=e==="tek"?.07:.035;if(a.buffer=this.noise,o.type="bandpass",o.frequency.value=e==="tek"?2600:5200,o.Q.value=1.2,r.gain.exponentialRampToValueAtTime(.001,t+l),a.connect(o),o.connect(r),a.start(t,Math.random()),a.stop(t+l+.02),e==="tek"){const c=i.createOscillator(),h=i.createGain();c.frequency.value=820,h.gain.setValueAtTime(n*.5,t),h.gain.exponentialRampToValueAtTime(.001,t+.06),c.connect(h),h.connect(this.music),c.start(t),c.stop(t+.07)}}}const w_=[{bpm:124,div:4,steps:16,tonic:62,scale:[0,1,4,5,7,8,10],lead:"zurna",drum:"davul",drone:.02,melody:["4.454.3.2.343.2.","1.232.1.0...0.12","4.567.6.5.4.3.2.","3.432.121.0.0..."],bass:[0,0,3,0],dum:[0,8],tek:[4,6,12,14]},{bpm:66,div:3,steps:9,tonic:57,scale:[0,2,3,5,7,9,10],lead:"baglama",drum:"darbuka",melody:["4.3.2.1..","2.3.4.3..","5.4.3.2.1","0........","7.6.5.4..","5.4.3.2..","3.2.1.2.1","0........"],bass:[0,3,4,0],dum:[0,6],tek:[2,4,8],ka:[1,3,5,7]},{bpm:84,div:4,steps:16,tonic:64,scale:[0,2,3,5,7,8,11],lead:"ney",drum:"darbuka",drone:.012,melody:["7...6.5.4...3.4.","5.......----3.4.","5...4.3.2...1.2.","0.......--------"],bass:[0,5,3,4],dum:[0,10],tek:[4,12],ka:[2,6,8,14]}],Sr=new C;function kn(s,t,e,n,i,r){const a=2*Math.PI*i/4,o=Math.max(r-2*i,0),l=Math.PI/4;Sr.copy(t),Sr[n]=0,Sr.normalize();const c=.5*a/(a+o),h=1-Sr.angleTo(s)/l;return Math.sign(Sr[e])===1?h*c:o/(a+o)+c+c*(1-h)}class kt extends $e{constructor(t=1,e=1,n=1,i=2,r=.1){const a=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,v=new C,g=.5/a;for(let m=0,_=0;m<f.length;m+=3,_+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:v.set(1,0,0),d[_+0]=kn(v,c,"z","y",r,n),d[_+1]=1-kn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[_+0]=1-kn(v,c,"z","y",r,n),d[_+1]=1-kn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[_+0]=1-kn(v,c,"x","z",r,t),d[_+1]=kn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[_+0]=1-kn(v,c,"x","z",r,t),d[_+1]=1-kn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[_+0]=1-kn(v,c,"x","y",r,t),d[_+1]=1-kn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[_+0]=kn(v,c,"x","y",r,t),d[_+1]=1-kn(v,c,"y","x",r,e);break}}static fromJSON(t){return new kt(t.width,t.height,t.depth,t.segments,t.radius)}}function qf(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Xe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){const f=s[h];let u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in f.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const f=[];for(let u=0;u<s.length;++u){const d=s[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=s[u].attributes.position.count}l.setIndex(f)}for(const h in r){const f=Su(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(const h in a){const f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){const d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);const p=Su(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Su(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;const f=h.isInterleavedBufferAttribute?zn:h.gpuType;if(i===-1&&(i=f),i!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new wn(a,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){const v=h.getComponent(u,p);o.setComponent(u+f,p,v)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const E_=new Float64Array(1);new Int32Array(E_.buffer);const _s=new Ln({vertexColors:!0,roughness:.55,metalness:.05}),Wc=new We({vertexColors:!0});class yt{parts=[];add(t,e,n,i,r,a={}){const o=t.index?t.toNonIndexed():t;if(a.rx&&o.rotateX(a.rx),a.rz&&o.rotateZ(a.rz),a.ry&&o.rotateY(a.ry),o.translate(n,i,r),!e&&o.attributes.color)return this.parts.push(o),this;const l=new Lt(e),c=o.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)l.toArray(h,f*3);return o.setAttribute("color",new wn(h,3)),this.parts.push(o),this}box(t,e,n,i,r=0,a=0,o=0,l){return this.add(new $e(t,e,n),i,r,a+e/2,o,l)}cyl(t,e,n,i,r=0,a=0,o=0,l=16,c){return this.add(new Li(t,e,n,l),i,r,a+n/2,o,c)}cone(t,e,n,i=0,r=0,a=0,o=16,l){return this.add(new Ic(t,e,o),n,i,r+e/2,a,l)}ball(t,e,n=0,i=0,r=0){return this.add(new Te(t,18,12),e,n,i,r)}dome(t,e,n=0,i=0,r=0,a){return this.add(new Te(t,24,10,0,Math.PI*2,0,Math.PI/2),e,n,i,r,a)}ico(t,e,n=0,i=0,r=0){return this.add(new Nn(t,0),e,n,i,r)}caps(t,e,n,i=0,r=0,a=0,o){return this.add(new Gn(t,e,6,14),n,i,r,a,o)}torus(t,e,n,i=0,r=0,a=0,o,l=Math.PI*2){return this.add(new vs(t,e,10,32,l),n,i,r,a,o)}geometry(){for(const t of this.parts)for(const e of Object.keys(t.attributes))["position","normal","color"].includes(e)||t.deleteAttribute(e);return qf(this.parts)}mesh(t=!0){const e=new Zt(this.geometry(),_s);return e.castShadow=e.receiveShadow=!0,e}neon(t=2.4){const e=this.geometry(),n=e.attributes.color.array;for(let i=0;i<n.length;i++)n[i]*=1+(t-1)*.35;return new Zt(e,Wc)}}const uc='"Unbounded Variable", sans-serif',T_='"Onest Variable", sans-serif',Vt=(s,t,e,n,i,r,a)=>{s.fillStyle=a,s.beginPath(),s.roundRect(t,e,n,i,r),s.fill()},_i=(s,t,e,n,i)=>{s.fillStyle=i,s.beginPath(),s.arc(t,e,n,0,7),s.fill()},Zn=(s,t,e,n)=>{s.strokeStyle=e,s.lineWidth=n,s.lineCap=s.lineJoin="round",s.beginPath(),t.forEach(([i,r],a)=>a?s.lineTo(i,r):s.moveTo(i,r)),s.stroke()},as=(s,t,e,n,i)=>{s.fillStyle=i,s.beginPath(),s.arc(t,e,n,Math.PI*.85,Math.PI*2.15),s.lineTo(t,e+n*2.2),s.closePath(),s.fill(),_i(s,t,e,n*.42,"#fff")},bu=(s,t,e,n)=>{Vt(s,t,e,210,400,34,"#150a1e"),Vt(s,t+12,e+12,186,376,24,n),Vt(s,t+70,e+20,70,14,7,"#150a1e")},rl=(s,t,e,n,i)=>{s.save(),s.beginPath(),s.roundRect(t,e,n,i,22),s.clip(),s.fillStyle="#efe6da",s.fillRect(t,e,n,i),s.fillStyle="#a7dcc0",s.fillRect(t,e+i*.6,n*.4,i),s.fillStyle="#8fd0ee",s.fillRect(t+n*.72,e,n*.4,i*.4);for(let r=0;r<7;r++)Zn(s,[[t-20,e+r*i*.19],[t+n+20,e+r*i*.19-50]],"#fff",11),Zn(s,[[t+r*n*.19,e-20],[t+r*n*.19+46,e+i+20]],"#fff",11);s.restore()},A_={eosb:{bg:["#0c5b73","#21c7b0"],draw(s){rl(s,10,60,500,400);for(const[t,e,n]of[[90,150,"#e07a5f"],[250,110,"#8a86c4"],[380,250,"#e07a5f"],[180,320,"#f4663c"]])Vt(s,t,e,80,62,6,n),Vt(s,t+52,e-34,18,40,3,n);as(s,300,260,34,"#f5b83d")}},ilw:{bg:["#7a2f3b","#f2a04e"],draw(s){for(let t=0;t<3;t++){const e=10+t*180;Vt(s,e,130,130,330,6,"#e9c795");for(let n=0;n<3;n++)Vt(s,e+n*48,98,34,40,3,"#e9c795");Vt(s,e,230,130,18,0,"#b4533a"),Vt(s,e,330,130,18,0,"#b4533a"),Vt(s,e+44,260,42,60,20,"#5a2430")}Vt(s,0,290,520,170,0,"#dcb27c"),Vt(s,0,350,520,18,0,"#b4533a"),as(s,262,190,46,"#e07a5f")}},gazmatik:{bg:["#ff6a2b","#f5b83d"],draw(s){bu(s,150,50,"#efe6da"),rl(s,162,92,186,346),as(s,210,190,27,"#ff6a2b"),as(s,300,270,27,"#2f9bd6"),as(s,225,350,27,"#2f9bd6"),Zn(s,[[210,250],[250,300],[300,330]],"#8a86c4",9)}},eti:{bg:["#1b2a6b","#4c8dff"],draw(s){Vt(s,0,70,520,390,24,"#fff8f0"),[120,190,150,240,290].forEach((t,e)=>Vt(s,50+e*88,420-t,56,t,8,e===4?"#f5b83d":e%2?"#4c8dff":"#1b2a6b")),Zn(s,[[70,270],[166,220],[254,240],[342,150],[440,105]],"#e07a5f",11)}},omars:{bg:["#4b1d6b","#c94bb0"],draw(s){Vt(s,0,70,520,390,24,"#1c0f2b");for(let e=1;e<6;e++)Zn(s,[[20,70+e*65],[500,70+e*65]],"#3b2450",2);const t=Array.from({length:48},(e,n)=>[24+n*10,300-n*2.4+Math.sin(n*.9)*26+(n>32?-40:0)]);Zn(s,t,"#7fc4c8",9),Zn(s,[[20,180],[500,180]],"#e07a5f",5),_i(s,356,172,17,"#f5b83d")}},petromatik:{bg:["#8f1236","#ff5a5a"],draw(s){s.save(),s.translate(260,260),s.rotate(-.13),Vt(s,-230,-145,460,290,30,"#161a24"),Vt(s,-230,-80,460,52,0,"#e07a5f"),Vt(s,-190,0,80,60,12,"#f5b83d");for(let t=0;t<4;t++)Vt(s,-190+t*98,88,78,18,9,"#fff");s.restore(),_i(s,420,400,58,"#2fae7c"),Zn(s,[[393,402],[413,422],[449,380]],"#fff",13)}},ydc:{bg:["#26304f","#8c9cc9"],draw(s){for(const[t,e]of[[150,350],[370,350],[260,160]])for(let n=5;n>0;n--)_i(s,t,e,n*21,n%2?"#e6ebf7":"#9aa7c7");Vt(s,330,60,190,74,20,"#f5b83d"),Zn(s,[[360,98],[380,116],[416,78]],"#161a24",11)}},fos:{bg:["#0a3d8f","#2fb7ff"],draw(s){bu(s,60,50,"#fff8f0"),[0,1,2,3].forEach(t=>{Vt(s,88,118+t*74,154,56,12,t?"#dfe9f7":"#f5b83d"),_i(s,116,146+t*74,13,"#0a3d8f")}),rl(s,300,130,210,250),as(s,360,220,25,"#e07a5f"),as(s,445,285,25,"#8a86c4")}},isg:{bg:["#d88a00","#ffd84d"],draw(s){s.fillStyle="#fff",s.beginPath(),s.moveTo(260,60),s.lineTo(450,130),s.quadraticCurveTo(450,380,260,470),s.quadraticCurveTo(70,380,70,130),s.closePath(),s.fill(),s.fillStyle="#f4663c",s.beginPath(),s.arc(260,290,118,Math.PI,0),s.fill(),Vt(s,118,284,284,32,16,"#f4663c"),Vt(s,238,158,44,130,14,"#d64b20")}},kizilay:{bg:["#a80f2a","#ff5872"],draw(s){s.fillStyle="#fff",s.beginPath(),s.moveTo(260,440),s.bezierCurveTo(-40,250,90,40,260,180),s.bezierCurveTo(430,40,560,250,260,440),s.fill(),Vt(s,236,210,48,150,10,"#d8262f"),Vt(s,185,261,150,48,10,"#d8262f")}},glas:{bg:["#2a1a4f","#8b63e8"],draw(s){Vt(s,246,100,28,330,8,"#f5b83d"),Vt(s,160,420,200,34,12,"#f5b83d"),Zn(s,[[70,170],[450,130]],"#f5b83d",18),_i(s,260,100,28,"#f5b83d");for(const[t,e]of[[70,170],[450,130]])Zn(s,[[t-62,e+150],[t,e],[t+62,e+150]],"#fff",6),s.fillStyle="#fff",s.beginPath(),s.arc(t,e+150,74,0,Math.PI),s.fill()}},gibui:{bg:["#b0505a","#ff8a4c"],draw(s){Vt(s,0,60,520,400,24,"#fff8f0"),Vt(s,30,92,200,70,35,"#8a86c4"),Vt(s,260,92,230,70,14,"#e6dcea"),Vt(s,30,195,130,66,33,"#2fae7c"),_i(s,127,228,26,"#fff"),[0,1,2].forEach(t=>Vt(s,190+t*104,195,90,66,14,t?"#e6dcea":"#f5b83d")),Vt(s,30,295,460,135,18,"#161a24"),Vt(s,60,325,190,20,10,"#e07a5f"),Vt(s,60,360,330,16,8,"#8c7a9c"),Vt(s,60,390,270,16,8,"#8c7a9c")}},gibweb:{bg:["#203a5c","#5f8fbf"],draw(s){Vt(s,0,60,520,400,22,"#f5f1ea"),Vt(s,0,60,520,46,22,"#2b3242"),[0,1,2].forEach(t=>_i(s,34+t*26,83,8,["#c8643f","#d99a3a","#5f8a6b"][t])),Vt(s,34,132,300,34,10,"#203a5c"),Vt(s,34,182,220,16,8,"#9aa3ad"),Vt(s,34,212,260,16,8,"#9aa3ad"),Vt(s,34,254,130,44,22,"#c8643f"),Vt(s,352,132,134,166,16,"#d6e0ea"),[0,1,2].forEach(t=>Vt(s,34+t*156,330,140,104,14,"#e4e9ee"))}},dvd:{bg:["#0d4f63","#36d1c4"],draw(s){Vt(s,0,60,520,400,24,"#fff8f0"),Vt(s,0,60,520,58,24,"#d8262f"),[0,1,2,3,4,5].forEach(t=>{const e=30+t%3*158,n=148+Math.floor(t/3)*152;Vt(s,e,n,142,134,16,t?"#e2eef0":"#f5b83d"),_i(s,e+71,n+50,25,t?"#0d4f63":"#161a24"),Vt(s,e+26,n+94,90,14,7,t?"#7fa9b2":"#161a24")})}}};function R_(s){const t=document.createElement("canvas");t.width=1280,t.height=640;const e=t.getContext("2d"),n=A_[s.id],i=e.createLinearGradient(0,640,1280,0);i.addColorStop(0,n.bg[0]),i.addColorStop(1,n.bg[1]),e.fillStyle=i,e.fillRect(0,0,1280,640),e.save(),e.translate(700,60),n.draw(e),e.restore();const r=s.name.split(" "),a=Math.ceil(r.length/2),o=s.name.length>12&&r.length>1?[r.slice(0,a).join(" "),r.slice(a).join(" ")]:[s.name];let l=104;do e.font=`850 ${--l}px ${uc}`;while(Math.max(...o.map(p=>e.measureText(p).width))>590);e.fillStyle="#fff",o.forEach((p,v)=>e.fillText(p,60,300+v*l*1.12-(o.length-1)*l*.5)),e.font=`600 37px ${T_}`;const c=s.tech.split(", ");for(let p=0;p<c.length;p+=2)e.fillText(c.slice(p,p+2).join(", "),62,300+o.length*l*.62+70+p*25);const h=new ui(t);h.colorSpace=Ve,h.anisotropy=8;const f=new Kt,u=new yt().add(new kt(10.5,5.5,.4,3,.12),"#161a24",0,6.4,-.24).cyl(.17,.22,4.2,"#161a24",-3.4,0,-.3,10).cyl(.17,.22,4.2,"#161a24",3.4,0,-.3,10).box(9,.12,.8,"#161a24",0,3.4,.2);f.add(u.mesh());const d=new Zt(new un(10,5),new We({map:h,color:new Lt(1.12,1.12,1.12)}));return d.position.set(0,6.4,0),f.add(d),f}function C_(s,t){const e=document.createElement("canvas"),n=e.getContext("2d");let i=0,r=0;for(const[c,h]of s)n.font=`850 ${h}px ${uc}`,i=Math.max(i,n.measureText(c).width),r+=h*1.15;e.width=Math.ceil(i+60),e.height=Math.ceil(r+30),n.textAlign="center",n.textBaseline="middle";let a=15;for(const[c,h]of s)n.font=`850 ${h}px ${uc}`,n.fillStyle="#fff",n.fillText(c,e.width/2,a+h*.6),a+=h*1.15;const o=new ui(e);return o.colorSpace=Ve,o.anisotropy=8,new Zt(new un(1,e.height/e.width),new We({map:o,color:new Lt(t).multiplyScalar(2.6),transparent:!0,depthWrite:!1}))}const os=[[-2.52,.8,.02,.4],[-2.4,.95,-.12,.6],[-2.05,1.03,-.2,.69],[-1.5,1.08,-.2,.67],[-.95,1.03,-.2,.54],[-.3,.99,-.2,.47],[.4,.99,-.2,.47],[.95,1.03,-.2,.52],[1.5,1.08,-.2,.53],[2,1.02,-.19,.4],[2.35,.9,-.14,.24],[2.52,.74,-.06,.1]],P_=(s,t,e,n,i)=>.5*(2*t+(e-s)*i+(2*s-5*t+4*e-n)*i*i+(3*t-s-3*e+n)*i*i*i);function L_(s=0){const n=[],i=[],r=[];for(let o=0;o<=66;o++){const l=o/66*(os.length-1),c=Math.min(os.length-2,Math.floor(l)),h=l-c,f=g=>P_(os[Math.max(0,c-1)][g],os[c][g],os[c+1][g],os[Math.min(os.length-1,c+2)][g],h),u=f(0),d=f(1)+s,p=f(2)-s,v=f(3)+s;for(let g=0;g<=34;g++){const m=g/34*Math.PI,_=Math.cos(m),E=Math.sin(m),M=p+(v-p)*E**.62,T=(M-p)/(v-p);n.push(Math.sign(_)*Math.abs(_)**.34*d*(.9+.1*Math.sin(Math.min(1,T*1.5)*Math.PI)),M,u),r.push(o/66,g/34)}}for(let o=0;o<66;o++)for(let l=0;l<34;l++){const c=o*35+l,h=c+34+1;i.push(c,c+1,h,h,c+1,h+1)}for(const[o,l]of[[0,!0],[66,!1]]){const c=o*35,h=n.length/3;n.push(0,n[c*3+1+Math.floor(34/2)*3]*.5,n[c*3+2]),r.push(o/66,0);for(let f=0;f<34;f++)l?i.push(h,c+f+1,c+f):i.push(h,c+f,c+f+1)}const a=new Xe;return a.setAttribute("position",new wn(new Float32Array(n),3)),a.setAttribute("uv",new wn(new Float32Array(r),2)),a.setIndex(i),a.computeVertexNormals(),a}let wu;const Zs=1.42,us=-1.33,Fr=.53,xn="#d9dade",si="#1b1c20";function I_(){const s=new Fc,t=-.2,e=Math.acos(-t/Fr);s.moveTo(2.26,t),s.lineTo(2.34,.02),s.lineTo(2.38,.44),s.lineTo(2.3,.52),s.lineTo(1.02,.7),s.lineTo(-1.34,.7),s.lineTo(-2.2,.52),s.lineTo(-2.36,.42),s.lineTo(-2.34,.02),s.lineTo(-2.24,t);for(const r of[us,Zs])s.lineTo(r-Math.sin(e)*Fr,t),s.absarc(r,0,Fr,Math.PI+(Math.PI/2-e),-(Math.PI/2-e),!0);s.closePath();const n=new Oc(s,{depth:1.8,bevelEnabled:!0,bevelSize:.05,bevelThickness:.07,bevelSegments:4,curveSegments:18});n.translate(0,0,-.9).rotateY(-Math.PI/2);const i=n.attributes.position;for(let r=0;r<i.count;r++)i.setX(r,i.getX(r)*(1-.07*Math.max(0,i.getY(r)+.2)));return n.computeVertexNormals(),n}const Ir={base:.72,roof:1.42,bw:.88,rw:.71,f0:1.06,f1:.42,r0:-1.42,r1:-.92};function Eu(s){const t=[];for(const[n,i,r,a]of s)t.push(...n,...i,...r,...n,...r,...a);const e=new Xe;return e.setAttribute("position",new wn(new Float32Array(t),3)),e.computeVertexNormals(),e}function Tu(){const{base:s,roof:t,bw:e,rw:n,f0:i,f1:r,r0:a,r1:o}=Ir;return[[[-e,s,i],[e,s,i],[n,t,r],[-n,t,r]],[[e,s,a],[-e,s,a],[-n,t,o],[n,t,o]],[[e,s,i],[e,s,a],[n,t,o],[n,t,r]],[[-e,s,a],[-e,s,i],[-n,t,r],[-n,t,o]]]}function Ua(s,t,e,n,i,r){const a=new C(...e).sub(new C(...t)),o=a.length(),l=new kt(n,o+.04,i,2,Math.min(n,i)*.35);l.applyQuaternion(new On().setFromUnitVectors(new C(0,1,0),a.normalize())),s.add(l,r,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2)}function D_(){const s=new Kt,t=new Ln({color:"#17161a",roughness:.9}),e=new Ln({vertexColors:!0,metalness:.5,roughness:.42}),n=(r,a)=>{const o=new Zt(r,a);o.castShadow=!0,s.add(o)};n(new vs(.345,.105,14,36).rotateY(Math.PI/2).scale(1.05,1,1),t);const i=new yt().cyl(.29,.29,.13,"#c3c5c9",0,-.065,0,32,{rz:Math.PI/2}).torus(.285,.018,xn,.07,0,0,{ry:Math.PI/2}).torus(.285,.018,xn,-.07,0,0,{ry:Math.PI/2});i.cyl(.085,.085,.2,xn,0,-.1,0,20,{rz:Math.PI/2});for(let r=0;r<8;r++){const a=r/8*Math.PI*2;i.add(new kt(.15,.095,.06,2,.025),si,0,Math.cos(a)*.19,Math.sin(a)*.19,{rx:a})}return n(i.geometry(),e),s}function Au(s,t,e,n){const i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"));const r=new ui(i);return r.colorSpace=Ve,r.anisotropy=8,new Zt(new un(n,n*t/s),new Ln({map:r,roughness:.6,transparent:!0}))}const Wi={x:.4,y:.34,z:-.36,scale:.6};function Yf(s="#d9691e",t=!1){const e=new Kt,n=new Kt,i=[],r=[];e.add(n);const a=I_();if(t){const L=new We({color:"#7fc4c8",transparent:!0,opacity:.3,depthWrite:!1});return n.add(new Zt(a,L),new Zt(Eu(Tu()),new We({color:"#7fc4c8",transparent:!0,opacity:.16,depthWrite:!1})),new Zt(new kt(1.42,.07,1.4,3,.03).translate(0,Ir.roof,(Ir.f1+Ir.r1)/2),L)),{root:e,body:n,wheels:i,fronts:r}}const o=new n0({color:s,metalness:0,roughness:.42,clearcoat:.55,clearcoatRoughness:.25,envMapIntensity:.8}),l=new yt,c=new yt,h=new yt,{base:f,roof:u,bw:d,rw:p,f0:v,f1:g,r0:m,r1:_}=Ir;l.add(new kt(p*2+.1,.09,g-_+.12,4,.04),s,0,u+.02,(g+_)/2);for(const L of[-1,1]){const O=[L*d,f,v],V=[L*p,u,g],G=[L*d,f,m],J=[L*p,u,_];Ua(l,O,V,.07,.08,s),Ua(l,[L*d,f,-.24],[L*p,u,-.24],.05,.09,s);for(const W of[0,.09,.18])Ua(l,[G[0],G[1],G[2]+W],[J[0],J[1],J[2]+W],.055,.12,s);h.add(new kt(.02,.2,.12,2,.008),si,L*.835,1,-1.08,{rz:L*.24});for(const W of[-.12,-1])c.add(new kt(.035,.035,.17,2,.012),xn,L*.935,.53,W);for(const W of[.86,-.24])h.box(.012,.62,.012,"#7a3a12",L*.947,.02,W,{rz:L*.065});for(const W of[.36,.28])for(const[Q,at]of[[-2.33,us-.5],[us+.5,Zs-.5],[Zs+.5,2.36]])c.add(new kt(.02,.024,at-Q,1,.006),xn,L*(.972-(W+.2)*.066),W,(Q+at)/2);c.box(.025,.025,v-m,xn,L*.905,.7,(v+m)/2),c.add(new kt(.17,.11,.05,2,.02),xn,L*1.02,.86,.82).box(.12,.025,.025,xn,L*.93,.79,.82);for(const W of[Zs,us])h.cyl(Fr-.02,Fr-.02,.5,"#0d0d10",L*.55,-.25,W,24,{rz:Math.PI/2});c.add(new kt(.42,.22,.06,3,.03),xn,L*.62,.29,2.42),h.box(.1,.15,.05,"#e8892b",L*.89,.22,2.41),c.add(new kt(.5,.2,.05,2,.02),xn,L*.63,.29,-2.405),h.box(.13,.15,.05,"#e8892b",L*.72,.215,-2.425).box(.07,.15,.05,"#e9e6de",L*.83,.215,-2.425),h.add(new kt(.09,.2,.1,2,.03),si,L*.4,0,2.55).add(new kt(.09,.2,.1,2,.03),si,L*.52,0,-2.55),h.box(.3,.28,.03,si,L*.8,-.36,us-.56),Ua(h,[L*.35-.3,.76,1.06],[L*.35+.1,1,.86],.02,.02,si)}h.add(new kt(1.72,.29,.05,2,.02),si,0,.29,2.39);for(let L=0;L<4;L++)c.box(.78,.014,.02,"#9a9ca1",0,.19+L*.062,2.415);for(const[L,O,V]of[[-.03,.04,-.6],[.03,.04,.6],[-.03,-.04,.6],[.03,-.04,-.6]])c.add(new kt(.02,.1,.025,1,.006),xn,L,.29+O,2.435,{rz:V});for(const L of[2.48,-2.48]){c.add(new kt(1.94,.13,.09,3,.04),xn,0,.01,L);for(const O of[-1,1])c.add(new kt(.06,.12,.34,3,.025),xn,O*.985,.01,L-Math.sign(L)*.14)}c.box(d*2,.02,.025,xn,0,.715,v+.02).box(d*2,.02,.025,xn,0,.715,m-.02),c.cyl(.035,.035,.22,"#8d8f94",-.5,-.33,-2.38,12,{rx:Math.PI/2}),h.box(1.1,.14,4.3,"#0d0d10",0,-.27,0);const E="#6b3f2a";for(const L of[-.4,.4])h.add(new kt(.54,.62,.16,3,.06),E,L,.88,-.52,{rx:-.16});h.add(new kt(1.45,.5,.18,3,.06),E,0,.86,-1.2,{rx:-.2}).add(new kt(1.6,.14,.3,3,.05),si,0,.75,.82).add(new kt(1.5,.03,.34,2,.01),"#3a2a22",0,.74,-1.3),h.torus(.17,.018,si,.4,.86,.5,{rx:-.5}).box(.24,.07,.03,si,0,1.28,.46),h.box(.008,.13,.008,"#e9e6de",0,1.15,.46).ball(.045,"#1f5fb0",0,1.12,.46).ball(.028,"#f2efe6",0,1.12,.485).ball(.015,"#15171c",0,1.12,.508);const M=new Zt(a,o),T=new Zt(l.geometry(),o),w=new Zt(c.geometry(),new Ln({vertexColors:!0,metalness:.75,roughness:.34,envMapIntensity:1.1}));for(const L of[M,T,w])L.castShadow=L.receiveShadow=!0;n.add(M,T,w,h.mesh()),n.add(new Zt(new yt().add(new kt(.36,.16,.05,3,.02),"#ead9b4",-.62,.29,2.437).add(new kt(.36,.16,.05,3,.02),"#ead9b4",.62,.29,2.437).box(.24,.15,.05,"#c41f30",.52,.215,-2.425).box(.24,.15,.05,"#c41f30",-.52,.215,-2.425).geometry(),new We({vertexColors:!0})));const x=new Zt(Eu(Tu()),new Ln({color:"#a9c6cf",transparent:!0,opacity:.2,roughness:.3,side:en,depthWrite:!1}));n.add(x);for(const[L,O]of[[-.83,Zs],[.83,Zs],[-.83,us],[.83,us]]){const V=new Kt,G=D_();V.position.set(L,0,O),V.add(G),e.add(V),i.push(G),O>0&&r.push(V)}const S=()=>Au(256,56,L=>{L.fillStyle="#f5f2ea",L.beginPath(),L.roundRect(0,0,256,56,8),L.fill(),L.fillStyle="#2f4fa0",L.fillRect(0,0,30,56),L.fillStyle="#f5f2ea",L.font="700 15px sans-serif",L.textAlign="center",L.fillText("TR",15,44),L.fillStyle="#15171c",L.font='800 36px "Unbounded Variable", sans-serif',L.fillText("58 EK 58",143,41)},.62),P=S(),A=S();P.position.set(0,.24,-2.42),P.rotation.y=Math.PI,A.position.set(0,-.12,2.5);const N=(L,O)=>Au(O,60,V=>{V.fillStyle="#eceae4",V.font="italic 800 44px system-ui, sans-serif",V.textBaseline="middle",V.textAlign="center",V.fillText(L,O/2,32)},O/420),U=N("RENAULT 12",300),D=N("TS",90);U.position.set(.44,.632,-1.98),D.position.set(-.68,.632,-1.98);for(const L of[U,D])L.rotation.set(.2-Math.PI/2,Math.PI,0,"YXZ");return n.add(P,A,U,D),{root:e,body:n,wheels:i,fronts:r}}let al;function N_(){if(al)return al;const s=document.createElement("canvas");s.width=s.height=128;const t=s.getContext("2d"),e=t.createRadialGradient(64,64,6,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.45,"#666"),e.addColorStop(1,"#000"),t.fillStyle=e,t.fillRect(0,0,128,128),al=new ui(s)}function U_(s){wu??=L_();const t=new yt().add(wu.clone(),s,0,0,0).add(new kt(1.62,.56,2,5,.24),"#141a30",0,.74,-.35).add(new kt(1.4,.05,1.5,3,.02),s,0,1.02,-.35);for(const e of[-1,1])for(const n of[-1.5,1.5])t.cyl(.42,.42,.3,"#131019",e*.98,-.15,n,20,{rz:Math.PI/2});return t}const z_=()=>new yt().box(1.78,.07,.05,"#ff1238",0,.33,-2.5).box(.46,.08,.06,"#fff2dc",-.6,.24,2.38).box(.46,.08,.06,"#fff2dc",.6,.24,2.38);Qt.opaque_fragment+=`
gl_FragColor.rgb = min(gl_FragColor.rgb, vec3(1.8));
`;const on={uTime:{value:0},uRover:{value:new C},uPulse:{value:new Pe(0,0,-1,0)},uHeight:{value:null},uSize:{value:400},uNight:{value:0}},Kf=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }`,Xc=Kf,F_=`
  vec3 root=instanceMatrix[3].xyz;
  vec2 away=root.xz-uRover.xz; float ad=length(away)+.001;
  float push=smoothstep(3.6,1.,ad)*step(abs(root.y-uRover.y),5.);
  transformed.xz+=away/ad*push*transformed.y*.7;
  transformed.x+=sin(uTime*1.3+root.x*.3+root.z*.2)*.018*transformed.y*transformed.y*.3;`,O_={terrain:{vert:"vRoad=aRoad;",decl:"attribute vec3 aRoad; varying vec3 vRoad;",frag:`{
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
      col=mix(col,vec3(1.,.8,.35),dash); lampGlow+=vec3(1.,.68,.2)*dash*.1;
      float edge=1.-smoothstep(.09,.09+lw,abs(lat-4.5)); 
      vec3 neon=.55*mix(vec3(1.,.5,.32),vec3(.45,.75,.85),smoothstep(-.2,.2,sin(vRoad.y*.012)));
      col=mix(col,neon,edge); lampGlow+=neon*edge*(.35+uNight*.45);
      lampGlow+=neon*rd*exp(-(4.5-lat)*1.1)*.16;
      // Sokak lambalarının altındaki ışık havuzları
      float lp=abs(fract(vRoad.y/17.)-.5)*17.; float pool=exp(-(lp*lp)/14.)*exp(-pow(max(0.,5.2-lat),2.)/9.)*(1.-smoothstep(6.,8.,lat));
      lampGlow+=vec3(1.,.58,.25)*pool*(.07+uNight*.17);
      float wet=rd*smoothstep(.45,.62,vn(vWPos.xz*.16)); roadWet=rd*.55+wet*.35;
      float ring=1.-smoothstep(0.,1.1,abs(distance(vWPos.xz,uPulse.xy)-uPulse.z)); lampGlow+=vec3(1.,.75,.15)*ring*uPulse.w*.25;
      diffuseColor.rgb=col;
    }`},prop:{vert:"",decl:"",frag:""},tree:{vert:F_,decl:"attribute float aMix; varying float vMix;",frag:""}};function qc(s,t){if(t==="prop")return s;const e=O_[t];return s.onBeforeCompile=n=>{Object.assign(n.uniforms,on);const i=`uniform float uTime; uniform vec3 uRover; uniform vec4 uPulse; uniform float uNight; varying vec3 vWPos;
`;n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+i+e.decl).replace("#include <begin_vertex>",`#include <begin_vertex>
`+e.vert).replace("#include <project_vertex>",`#include <project_vertex>
vWPos=(modelMatrix*vec4(transformed,1.)).xyz;`),e.frag&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+i+`varying vec3 vRoad; vec3 lampGlow=vec3(0.); float roadWet=0.;
`+Kf).replace("#include <color_fragment>",`#include <color_fragment>
`+e.frag).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.72,roadWet);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=lampGlow;`))},s.customProgramCacheKey=()=>"look-"+t,s}const $f=(s,t)=>new Lt(s).multiplyScalar(t),Zf=[[58,122,3],[98,90,4],[122,38,5,"sivas"],[118,-20,6],[88,-78,7.5],[30,-108,8.5],[-35,-106,9.5],[-88,-70,10.5],[-112,-12,12,"piton"],[-104,38,13.5],[-72,76,15,"estu"],[-20,90,16.5],[25,76,18.5,"medyasoft"],[62,38,21],[66,-6,23.5,"gib"],[44,-44,26],[2,-56,28.5,"lead"],[-34,-34,31.5],[-36,2,35],[-14,20,39],[2,2,42,"summit"]],he=new zc(Zf.map(([s,t,e])=>new C(s,e,t)),!1,"centripetal");he.arcLengthDivisions=1200;const Jn=he.getLength(),co=700,Mi=Array.from({length:co+1},(s,t)=>he.getPointAt(t/co));function yi(s,t){let e=0,n=1/0;for(let i=0;i<=co;i++){const r=Mi[i],a=(r.x-s)**2+(r.z-t)**2;a<n&&(n=a,e=i)}return{u:e/co,d:Math.sqrt(n)}}function ye(s,t){const e=he.getPointAt(s),n=he.getTangentAt(s),i=Math.hypot(n.x,n.z),r=e.x-n.z/i*t,a=e.z+n.x/i*t;return{x:r,z:a,h:e.y,dir:Math.atan2(n.x,n.z),face:Math.atan2(e.x-r,e.z-a)}}const fs=s=>{const t=Zf.find(e=>e[3]===s);return s==="summit"?1:yi(t[0],t[1]).u},Hi=ds.map(s=>{const t=fs(s.id),e=s.id==="summit"?{...ye(1,0),x:7,z:-7,face:Math.PI*.75}:ye(t,-14);return{id:s.id,type:"station",u:t,radius:s.id==="summit"?21:30,...e}}),B_={piton:[fs("piton")+.026,fs("estu")-.022],medyasoft:[fs("medyasoft")+.035,fs("gib")-.035],gib:[fs("gib")+.04,fs("lead")-.03]},ho=_l.map(s=>{const t=_l.filter(a=>a.after===s.after),e=t.indexOf(s),[n,i]=B_[s.after],r=t.length===1?(n+i)/2:n+(i-n)*e/(t.length-1);return{id:s.id,type:"project",u:r,radius:13,...ye(r,e%2?-12.5:12.5)}}),Jf=[.043,.062],Yc=.255,uo=.315,Ms=.633,Ie={football:{...ye(.165,27),r:18},basket:{...ye(.4,21),r:12},gym:{...ye(.125,20),r:10}},Ye=(s,t,e)=>({x:s.x+Math.cos(s.dir)*t+Math.sin(s.dir)*e,z:s.z-Math.sin(s.dir)*t+Math.cos(s.dir)*e}),ol=(s,t,e)=>{const n=t-s.x,i=e-s.z;return{x:n*Math.cos(s.dir)-i*Math.sin(s.dir),z:n*Math.sin(s.dir)+i*Math.cos(s.dir)}},Qf=(()=>{const s=[];return lh.forEach((t,e)=>{const n=.07+e/(lh.length-1)*.87;for(let i=0;i<60;i++){const r=n+(i%2?1:-1)*Math.ceil(i/2)*.004,a=(e%2?-1:1)*(i%3===2?-1:1),o=ye(Math.min(.97,Math.max(.05,r)),a*2.4);if(!(Math.abs(r-Ms)<.05||[uo,Yc,...Jf].some(c=>Math.abs(c-r)<.017)||[...Hi,...ho,...s].some(c=>Math.hypot(c.x-o.x,c.z-o.z)<9.5)||Object.values(Ie).some(c=>Math.hypot(c.x-o.x,c.z-o.z)<c.r+2))||i===59){s.push({id:t,type:"pillar",u:r,radius:7,...o});break}}}),s})(),hr=[...Hi,...ho],Mo=[...Jf.map(s=>({...ye(s,0),r:11.5})),{...ye(Yc,0),r:7},...Object.values(Ie)],En=he.getPointAt(Ms),Ru=Math.hypot(En.x,En.z),Ki={x:En.x/Ru,z:En.z/Ru},$i={x:-Ki.z,z:Ki.x},fo={x:En.x,y:En.y,z:En.z},Zi=12,Kc=9,Cu=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},di=(s,t)=>{const e=s-En.x,n=t-En.z;return{a:e*Ki.x+n*Ki.z,l:e*$i.x+n*$i.z}},Ke=(s,t)=>({x:En.x+Ki.x*s+$i.x*t,z:En.z+Ki.z*s+$i.z*t});function k_(s,t){const{a:e,l:n}=di(s,t);return(1-Cu(Zi,Zi+Kc,Math.abs(n)))*Cu(-26,-14,e)}const $c=(s,t,e=0)=>{const{a:n,l:i}=di(s,t);return Math.abs(i)<Zi+Kc+e&&n>-28-e},jf=s=>{const t=he.getPointAt(s);return Math.abs(di(t.x,t.z).l)<Zi+Kc+4};let Es=Ms,Zr=Ms;for(;jf(Es-.001);)Es-=.001;for(;jf(Zr+.001);)Zr+=.001;const Cn={ua:Es,ub:Zr};function Jr(s,t){if(Math.abs(s-En.x)>50||Math.abs(t-En.z)>50)return-1/0;const e=yi(s,t);return e.u<Es||e.u>Zr||e.d>7.5?-1/0:he.getPointAt(e.u).y}const Pu=4.55;function G_(s,t){if(Math.abs(s-En.x)>50||Math.abs(t-En.z)>50)return null;const e=yi(s,t);if(e.u<Es||e.u>Zr)return null;const n=he.getPointAt(e.u),i=he.getTangentAt(e.u),r=Math.hypot(i.x,i.z),a=i.x/r,o=i.z/r,l=(s-n.x)*o-(t-n.z)*a,c=(s-n.x)*a+(t-n.z)*o;if(Math.abs(l)<=Pu)return null;const h=Math.sign(l),f=h*Pu;return{x:n.x+a*c+o*f,z:n.z+o*c-a*f,nx:o*h,nz:-a*h,deck:n.y}}const _e=55,vn=1.1,Pn=Zi+9,oi=3.4,td=s=>{const t=Math.min(1,Math.max(0,(s-.1)/.84));return t*t*(3-2*t)},H_=s=>{let t=Ms,e=1/0;for(let n=Ms-.08;n<Ms+.08;n+=5e-4){const i=he.getPointAt(n),r=di(i.x,i.z),a=Math.abs(r.l-s);a<e&&(e=a,t=n)}return t},ed=[-1,1].map(s=>{const t=H_(s*34),e=he.getPointAt(t),n=di(e.x,e.z).a,r=[[n+3,s*34],[n+16,s*40],[n+32,s*38],[_e-10,s*(Pn+7)],[_e,s*(Pn+1)]].map(([c,h])=>Ke(c,h)),a=[0];for(let c=1;c<r.length;c++)a.push(a[c-1]+Math.hypot(r[c].x-r[c-1].x,r[c].z-r[c-1].z));const o=a[a.length-1],l=td;return{side:s,u:t,top:e.y,total:o,points:r.map((c,h)=>({x:c.x,z:c.z,y:e.y+(vn-e.y)*l(a[h]/o),s:a[h]}))}});function V_(s,t){let e={d:1/0,h:0,s:0,lat:0};for(const n of ed){const i=n.points;for(let r=1;r<i.length;r++){const a=i[r-1],o=i[r],l=o.x-a.x,c=o.z-a.z,h=l*l+c*c,f=Math.min(1,Math.max(0,((s-a.x)*l+(t-a.z)*c)/h)),u=Math.hypot(a.x+l*f-s,a.z+c*f-t);if(u<e.d){const d=a.s+(o.s-a.s)*f,p=d/n.total,v=n.top+(vn-n.top)*td(p);e={d:u,h:v,s:d,lat:((s-a.x)*c-(t-a.z)*l)/Math.sqrt(h)}}}}return e}const Qr=Math.sign(di(he.getPointAt(Es-.01).x,he.getPointAt(Es-.01).z).l)||1,W_=s=>s===Qr?{tr:"Eskişehir",en:"Eskişehir"}:{tr:"Ankara",en:"Ankara"},Ci=400,Fn=320,yn=Fn+1,ms=new Float32Array(yn*yn),za=(s,t)=>{const e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)};function Qa(s,t){const e=Math.floor(s),n=Math.floor(t);let i=s-e,r=t-n;i=i*i*(3-2*i),r=r*r*(3-2*r);const a=za(e,n),o=za(e+1,n),l=za(e,n+1),c=za(e+1,n+1);return a+(o-a)*i+(l-a)*r+(a-o-l+c)*i*r}const X_=(s,t)=>Qa(s,t)*.55+Qa(s*2.1+9,t*2.1)*.3+Qa(s*4.3,t*4.3+5)*.15,Vn=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},ki=new Float32Array(yn*yn*3);function q_(){const s=[...hr.map(n=>({...n,r:n.type==="station"?8:5.5})),...Qf.map(n=>({...n,r:1.5})),...Mo],t=Mi.filter((n,i)=>i%4===0),e=Mi[1].distanceTo(Mi[0]);for(let n=0;n<yn;n++)for(let i=0;i<yn;i++){const r=(i/Fn-.5)*Ci,a=(n/Fn-.5)*Ci;let o=0,l=0;for(const A of t){const N=(A.x-r)**2+(A.z-a)**2+.5,U=1/(N*N);o+=U,l+=U*A.y}let c=l/o,h=0,f=1/0;for(let A=0;A<Mi.length;A++){const N=Mi[A],U=(N.x-r)**2+(N.z-a)**2;U<f&&(f=U,h=A)}const u=Mi[Math.max(0,h-1)],d=Mi[Math.min(Mi.length-1,h+1)],p=d.x-u.x,v=d.z-u.z,g=Math.min(1,Math.max(0,((r-u.x)*p+(a-u.z)*v)/(p*p+v*v))),m=Math.hypot(u.x+p*g-r,u.z+v*g-a),_=u.y+(d.y-u.y)*g;let E=Vn(6,24,m);c+=(X_(r*.045+40,a*.045+40)-.42)*15*E;const M=Math.atan2(a,r),T=150+(Qa(Math.cos(M)*2.2+7,Math.sin(M)*2.2+7)-.5)*34,w=Math.hypot(r,a);c=c+(-9-c)*Vn(T-16,T+20,w)*Vn(5,20,m),c=_+(c-_)*Vn(4.8,11,m);for(const A of s){const N=Math.hypot(A.x-r,A.z-a);N<A.r+7&&(c=A.h+(c-A.h)*Vn(A.r,A.r+7,N))}const x=k_(r,a);x>0&&(c=c+(-7-c)*x);const S=n*yn+i,P=m>3&&Math.abs(r-fo.x)<110&&Math.abs(a-fo.z)<110?V_(r,a):null;if(P&&P.d<oi+9&&(c=P.h+(c-P.h)*Vn(oi+.6,oi+9,P.d)),ms[S]=c,P&&P.d<m&&P.d<oi+1){ki[S*3]=P.d*(4.6/oi),ki[S*3+1]=5e3+P.s,ki[S*3+2]=P.lat*(4.6/oi);continue}ki[S*3]=m,ki[S*3+1]=(Math.max(0,h-1)+g*2)*e,ki[S*3+2]=((r-u.x)*v-(a-u.z)*p)/Math.hypot(p,v)}}q_();function de(s,t){const e=Math.min(Fn-.001,Math.max(0,(s/Ci+.5)*Fn)),n=Math.min(Fn-.001,Math.max(0,(t/Ci+.5)*Fn)),i=Math.floor(e),r=Math.floor(n),a=e-i,o=n-r,l=r*yn+i;return(ms[l]*(1-a)+ms[l+1]*a)*(1-o)+(ms[l+yn]*(1-a)+ms[l+yn+1]*a)*o}function nd(s,t){const e=Math.round((s/Ci+.5)*Fn),n=Math.round((t/Ci+.5)*Fn);return e<0||n<0||e>Fn||n>Fn?999:ki[(n*yn+e)*3]}function Y_(){const s=new Uint16Array(yn*yn);for(let r=0;r<s.length;r++)s[r]=m0.toHalfFloat(ms[r]);const t=new Cc(s,yn,yn,go,ln);t.minFilter=t.magFilter=_n,t.needsUpdate=!0,on.uHeight.value=t,on.uSize.value=Ci;const e=new un(Ci,Ci,Fn,Fn).rotateX(-Math.PI/2),n=e.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,ms[r]);e.setAttribute("aRoad",new wn(ki,3)),e.computeVertexNormals();const i=new Zt(e,qc(new Ln({roughness:.92,envMapIntensity:.9}),"terrain"));return i.receiveShadow=!0,i}let Lu=11;const Ce=()=>((Lu=Lu*16807%2147483647)-1)/2147483646,Iu=s=>s[Math.floor(Ce()*s.length)],Zc=new C(0,1,0);function K_(){const s=new Ln({roughness:.42,metalness:.15});return s.onBeforeCompile=t=>{t.uniforms.uNight=on.uNight,t.uniforms.uTime=on.uTime,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aInfo; attribute vec3 aNeon; varying vec3 vP; varying vec3 vN2; varying vec3 vS; varying vec4 vInfo; varying vec3 vNeon;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vS=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vP=position*vS; vN2=normal; vInfo=aInfo; vNeon=aNeon;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN2; varying vec3 vS; varying vec4 vInfo; varying vec3 vNeon; uniform float uNight,uTime; vec3 glow=vec3(0.); float glass=0.;`+Xc).replace("#include <color_fragment>",`#include <color_fragment>
        float side=1.-step(.5,abs(vN2.y)); float top=vS.y-vP.y;
        float ang=vInfo.y>.5?atan(vP.x,vP.z)*vS.x*.5:(abs(vN2.x)>.5?vP.z:vP.x);
        vec2 cs=vec2(1.+vInfo.z*.8,1.25); vec2 q=vec2(ang,vP.y)/cs; vec2 id=floor(q),f=fract(q);
        float r=h21(id+vInfo.x*91.); float far=smoothstep(.9,.35,fwidth(q.x)+fwidth(q.y));
        float bx=smoothstep(.12,.18,f.x)*smoothstep(.88,.82,f.x), by=vInfo.z>.55?smoothstep(.08,.14,f.y)*smoothstep(.94,.88,f.y):smoothstep(.24,.3,f.y)*smoothstep(.86,.8,f.y);
        float win=mix(.42,bx*by,far)*side*step(.5,top);
        // Uzakta tek tek pencereler piksele sığmaz ve kırpışır: ortalama ışığa geçilir
        float on=mix(.4+uNight*.22,step(.60-uNight*.22,r),far); vec3 wc=mix(vec3(1.,.62,.32),r>.93?vec3(.3,.95,1.):r>.87?vec3(1.,.3,.65):vec3(1.,.62,.28),far);
        diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.12*side*step(.93,f.y)),vec3(.05,.045,.11),win*.92); glass=win;
        glow+=wc*win*on*mix(.45,1.,far)*mix(1.,.55+.9*fract(r*17.),far)*(.6+uNight*.45);
        float trim=side*smoothstep(.34,.26,abs(top-.35))*vInfo.w; glow+=vNeon*trim*1.1;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.10,.07,.15),step(.5,vN2.y));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.34,glass);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor=mix(metalnessFactor,.75,glass);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=glow;`)},s}const $_=["#e9b8a4","#f0d6b8","#b9d4cc","#f2e8dc","#c9c0d8","#e8c08e","#a9c4d6"],Z_=["#3a4056","#2f3a52","#4a3f4c","#2c3142","#56484a"],J_=["#e07a5f","#7fc4c8","#f2cc8f","#9a8fc4","#e07a5f"];function Q_(s){const t=[],e=new Kt,n=[],i=[],r=s?12.5:10.6;for(let f=-150;f<=150;f+=r)for(let u=-150;u<=150;u+=r){const d=f+(Ce()-.5)*3,p=u+(Ce()-.5)*3,v=de(d,p),g=nd(d,p);if(v<2.4||g<12.6||Ce()<.1||$c(d,p,9)||hr.some(V=>Math.hypot(V.x-d,V.z-p)<(V.type==="station"?17:11.5))||Object.values(Ie).some(V=>Math.hypot(V.x-d,V.z-p)<V.r+8)||Mo.some(V=>Math.hypot(V.x-d,V.z-p)<V.r+5)||Math.hypot(d-58,p-122)<34)continue;const m=Vn(112,34,Math.hypot(d,p)),_=m<.3||Ce()>.72,E=5+Ce()*2.6,M=5+Ce()*2.6;let T=5+Ce()*7+m*(6+Ce()**2*26);T=Math.min(T,66-v,7+(g-12)*2.4);const w=Math.max(0,v-Math.min(de(d-E/2,p-M/2),de(d+E/2,p-M/2),de(d-E/2,p+M/2),de(d+E/2,p+M/2))),x=Math.round(Ce()*3)*.12,S=Iu(_?$_:Z_),P=Iu(J_),A=Ce(),N=Ce(),U={x:d,z:p,r:x,color:S,neon:P,style:A,s:N},D=v-w-.6,L=T+w+.6,O=Ce()<.16;t.push({x:d,z:p,r:Math.max(E,M)*.58,top:v+T}),T>14&&!O?(n.push({...U,y:D,w:E,h:L*.6,d:M,trim:1,kind:0},{...U,y:D+L*.6,w:E*.76,h:L*.27,d:M*.76,trim:0,kind:0},{...U,y:D+L*.87,w:E*.5,h:L*.13,d:M*.5,trim:1,kind:0}),i.push(new C(d,D+L,p))):(n.push({...U,y:D,w:E,h:L,d:O?E:M,trim:Ce()<.62?1:0,kind:O?1:0}),_&&Ce()<.5&&n.push({...U,y:D+L,w:E*.45,h:1.5,d:M*.4,trim:0,kind:0}))}const a=K_(),o=new ae,l=new On;[new $e(1,1,1).translate(0,.5,0),new Li(.5,.5,1,28).translate(0,.5,0)].forEach((f,u)=>{const d=n.filter(_=>_.kind===u),p=new ci(f,a,d.length),v=new Lt,g=new Float32Array(d.length*4),m=new Float32Array(d.length*3);d.forEach((_,E)=>{p.setMatrixAt(E,o.compose(new C(_.x,_.y,_.z),l.setFromAxisAngle(Zc,_.r),new C(_.w,_.h,_.d))),p.setColorAt(E,v.set(_.color)),g.set([_.s,u,_.style,_.trim],E*4),v.set(_.neon).toArray(m,E*3)}),f.setAttribute("aInfo",new Vr(g,4)),f.setAttribute("aNeon",new Vr(m,3)),p.castShadow=p.receiveShadow=!0,p.frustumCulled=!1,e.add(p)});const c=new ci(new yt().cyl(.05,.12,4.5,"#161a24",0,0,0,6).geometry(),_s,i.length),h=new ci(new yt().ball(.22,"#ff2020",0,4.6,0).geometry(),Wc,i.length);return i.forEach((f,u)=>{o.makeTranslation(f.x,f.y,f.z),c.setMatrixAt(u,o),h.setMatrixAt(u,o),h.setColorAt(u,new Lt(4,4,4))}),c.frustumCulled=h.frustumCulled=!1,e.add(c,h),{group:e,solids:t}}const j_=s=>{const t=s.index?s.toNonIndexed():s;return t.deleteAttribute("uv"),t},ll=(s,t)=>new yt().add(j_(s),t,0,0,0).geometry();function t1(){const s=[];for(let t=0;t<7;t++)s.push(ll(new Li(.15-t*.009,.2-t*.009,1.02,7).translate(t*t*.028,.5+t*.98,0),t%2?"#7a5a52":"#8e6a5c"));for(let t=0;t<11;t++){const e=new un(.95,3.3,2,7).rotateX(-Math.PI/2).translate(0,0,-1.65),n=e.attributes.position,i=t%2?.75:.28;for(let r=0;r<n.count;r++){const a=-n.getZ(r)/3.3,o=n.getX(r);n.setXYZ(r,o*Math.sin(Math.min(1,a*1.25+.12)*Math.PI)**.7,i*a*2-a*a*(2.6+i)-Math.abs(o)*.55,n.getZ(r)*(1-a*.12))}e.computeVertexNormals(),s.push(ll(e.rotateY(t/11*Math.PI*2).translate(1.05,6.75,0),t%3?"#1f8a6e":"#2fae7c"))}return s.push(ll(new Nn(.34,1).translate(1.02,6.6,0),"#5d4638")),qf(s)}function e1(){const s=new yt().cyl(.13,.2,1.5,"#5d4050",0,0,0,6);for(const[t,e,n,i]of[[1.05,0,2.3,0],[.75,.8,1.9,.2],[.7,-.65,2,-.3],[.62,.1,3,.2]])s.add(new Nn(t,1),"#1d6f63",e,n,i);return s.geometry()}const n1=()=>new yt().add(new Nn(.7,1),"#23806b",0,.35,0).add(new Nn(.45,1),"#d98a6a",.6,.3,.2).geometry();function i1(s){const t=[[],[],[]],e=(o,l,c)=>!(Math.hypot(o-6,l+2)<9)&&!$c(o,l,3+c)&&!(Math.abs(l-121)<13&&o>28&&o<74)&&!(Math.abs(l-121)<6&&o>70)&&!hr.some(h=>Math.hypot(h.x-o,h.z-l)<(h.type==="station"?9.4:6)+c)&&!Qf.some(h=>Math.hypot(h.x-o,h.z-l)<3.4)&&!Mo.some(h=>Math.hypot(h.x-o,h.z-l)<h.r+c),n=Math.floor(Jn/17);for(let o=0;o<n;o++)for(const l of[-1,1]){const c=ye(Math.min(.985,(o+1)*17/Jn),l*8.1);e(c.x,c.z,0)&&t[0].push({x:c.x,z:c.z,s:.95+Ce()*.3,r:Ce()*6.3})}for(let o=0;o<(s?1500:3600);o++){const l=(Ce()-.5)*320,c=(Ce()-.5)*320,h=de(l,c),f=nd(l,c);h<.9||f<8.5||!e(l,c,1.5)||(h<3.6?Ce()<.42&&t[0].push({x:l,z:c,s:.75+Ce()*.5,r:Ce()*6.3}):(f<12||Ce()<.25)&&t[Ce()<.45?1:2].push({x:l,z:c,s:.8+Ce()*.6,r:0}))}const i=qc(new Ln({vertexColors:!0,roughness:.6,side:en}),"tree"),r=new ae,a=new On;return[t1(),e1(),n1()].map((o,l)=>{const c=t[l],h=new ci(o,i,c.length);return o.setAttribute("aMix",new Vr(new Float32Array(c.length),1)),c.forEach((f,u)=>h.setMatrixAt(u,r.compose(new C(f.x,de(f.x,f.z)-.1,f.z),a.setFromAxisAngle(Zc,f.r),new C(f.s,f.s,f.s)))),h.frustumCulled=!1,h.castShadow=l<2,h.receiveShadow=!0,h})}function s1(){const s=new yt().cyl(.09,.15,6.4,"#1f2330",0,0,0,8).box(.12,.12,2.1,"#1f2330",0,6.3,.95).box(.4,.12,.9,"#1f2330",0,6.28,1.8).geometry(),t=new yt().box(.3,.06,.75,"#ffd08a",0,6.2,1.8).geometry(),e=Math.floor(Jn/17),n=[];for(let a=0;a<e;a++){const o=(a+.5)*17/Jn,l=a%2?1:-1,c=ye(o,l*6.9);hr.some(h=>Math.hypot(h.x-c.x,h.z-c.z)<(h.type==="station"?15:7))||Math.hypot(50-c.x,121-c.z)<17||Mo.some(h=>h.r<12&&Math.hypot(h.x-c.x,h.z-c.z)<9)||n.push(new ae().compose(new C(c.x,Math.max(de(c.x,c.z),Jr(ye(o,0).x,ye(o,0).z)),c.z),new On().setFromAxisAngle(Zc,c.face),new C(1,1,1)))}const i=(a,o,l=!1)=>{const c=new ci(a,o,n.length);return n.forEach((h,f)=>c.setMatrixAt(f,h)),c.frustumCulled=!1,c.castShadow=l,c},r=i(t,Wc);return n.forEach((a,o)=>r.setColorAt(o,new Lt(3.4,3.1,2.6))),[i(s,_s,!0),r]}const br=420,Du=new ae().makeScale(0,0,0);class r1{mesh=new ci(new $e(.26,.26,.05),new We,br);p=Array.from({length:br},()=>({pos:new C,vel:new C,life:0,spin:0}));next=0;busy=!1;constructor(t){this.mesh.instanceMatrix.setUsage(of),this.mesh.frustumCulled=!1;for(let e=0;e<br;e++)this.mesh.setMatrixAt(e,Du),this.mesh.setColorAt(e,new Lt("#fff"));t.add(this.mesh)}burst(t,e,n,i,r,a=12){const o=new Lt;for(let l=0;l<i;l++){const c=this.next++%br,h=this.p[c],f=Math.random()*6.283,u=Math.random()*a*.6;h.pos.set(t,e,n),h.vel.set(Math.cos(f)*u,a*(.5+Math.random()*.8),Math.sin(f)*u),h.life=1.4+Math.random()*1.2,h.spin=Math.random()*12-6,this.mesh.setColorAt(c,o.set(r[l%r.length]))}this.mesh.instanceColor.needsUpdate=!0,this.busy=!0}update(t){if(!this.busy)return;this.busy=!1;const e=new ae,n=new On,i=new C,r=new C(.6,.5,.62);for(let a=0;a<br;a++){const o=this.p[a];o.life<=0||(this.busy=!0,o.life-=t,o.vel.y-=15*t,o.vel.multiplyScalar(Math.exp(-.9*t)),o.pos.addScaledVector(o.vel,t),this.mesh.setMatrixAt(a,o.life<=0?Du:e.compose(o.pos,n.setFromAxisAngle(r,o.life*o.spin),i.setScalar(Math.min(1,o.life*2)))))}this.mesh.instanceMatrix.needsUpdate=!0}}const fc='"Unbounded Variable", sans-serif';function a1(s,t,e,n=10){const i=document.createElement("canvas"),r=i.getContext("2d");let a=0,o=0;for(const c of s)r.font=`${c.weight} ${c.size}px ${fc}`,a=Math.max(a,r.measureText(c.text).width),o+=c.size*1.2;i.width=Math.ceil(a+n*2),i.height=Math.ceil(o+n*2),r.fillStyle=e,r.beginPath(),r.roundRect(0,0,i.width,i.height,14),r.fill(),r.fillStyle=t,r.textAlign="center",r.textBaseline="middle";let l=n;for(const c of s)r.font=`${c.weight} ${c.size}px ${fc}`,r.fillText(c.text,i.width/2,l+c.size*.62),l+=c.size*1.2;return i}function id(s){const t=new ui(s);return t.colorSpace=Ve,t.anisotropy=8,t}function gs(s){const t=a1([{text:s,size:44,weight:700}],"#2a1220","#f5b83d",22),e=new gp(new gf({map:id(t),transparent:!0,fog:!1}));return e.scale.set(t.width/t.height*1.5,1.5,1),e}function k1(s,t,e,n){const i=document.createElement("canvas");i.height=128,i.width=Math.round(128*n);const r=i.getContext("2d");r.fillStyle=t,r.fillRect(0,0,i.width,i.height);let a=50;do r.font=`700 ${a--}px ${fc}`;while(r.measureText(s).width>i.width-28);return r.fillStyle=e,r.textAlign="center",r.textBaseline="middle",r.fillText(s,i.width/2,68),id(i)}const Vi=1.12,Fa=.99,o1=(s,t=20,e=14)=>new Te(s,t,e);class Xi{root=new Kt;pose="idle";hips=new Kt;torso=new Kt;head=new Kt;j={};phase=Math.random()*10;lean=0;press=0;constructor(t){const e=t.skin??"#eab48e",n=t.hair??"#2a1c14",i=t.pants??"#2b3242",r=t.shoes??"#f5efe7",a=new Set(t.gear),o=!!t.fit,l=o?1.18:1,c=t.sleeve==="none",h=!t.sleeve||t.sleeve==="long";this.root.add(this.hips),this.hips.position.y=Fa,this.hips.add(this.torso);const f=new yt;if(f.add(new Gn(.255,.4,8,20).scale(o?1.34:1.2,1,.82),t.top,0,.4,0).add(new Gn(.2,.1,6,16).scale(1.24,1,.92),i,0,.03,0),o&&f.add(o1(.2).scale(1.75,.8,.95),t.top,0,.6,0),f.cyl(.095,.11,.2,e,0,.79,0,14),c||f.torus(.125,.035,t.top,0,.81,0,{rx:Math.PI/2}),a.has("logo")&&f.add(new kt(.08,.05,.02,2,.008),"#f3e7dc",-.13,.62,.2),a.has("hood")&&f.torus(.17,.065,t.top,0,.8,-.05,{rx:Math.PI/2-.35}).box(.018,.22,.018,"#f3e7dc",-.06,.5,.21).box(.018,.22,.018,"#f3e7dc",.06,.5,.21),a.has("collar"))for(const v of[-1,1])f.add(new kt(.12,.05,.07,2,.015),t.top,v*.065,.8,.09,{rz:v*.5,rx:-.3});a.has("blazer")&&f.add(new kt(.17,.5,.06,3,.03),"#f5f1ea",0,.52,.205).box(.07,.4,.03,"#b0505a",0,.38,.235),a.has("backpack")&&f.add(new kt(.46,.6,.26,4,.1),"#d7703f",0,.42,-.32).add(new kt(.34,.24,.1,3,.05),"#b95a30",0,.3,-.47).box(.07,.5,.03,"#b95a30",-.17,.35,.215).box(.07,.5,.03,"#b95a30",.17,.35,.215),a.has("lanyard")&&f.box(.025,.42,.02,"#3d7fa6",-.06,.36,.22,{rz:.16}).box(.025,.42,.02,"#3d7fa6",.06,.36,.22,{rz:-.16}).add(new kt(.15,.2,.02,2,.01),"#ffffff",0,.28,.235),this.torso.add(f.mesh());const u=new yt;if((t.head??"box")!=="round")l1(u,{...t,head:t.head??"box"},e,n);else{u.add(new Te(.3,28,20).scale(.94,1.06,.97),e,0,.28,0).ball(.065,e,-.285,.26,0).ball(.065,e,.285,.26,0).ball(.042,e,0,.24,.3);for(const v of[-1,1])u.add(new Te(.064,14,10).scale(.9,1.12,.5),"#ffffff",v*.11,.32,.258).add(new Te(.042,12,8).scale(1,1.15,.6),"#2a1a14",v*.106,.316,.284).ball(.013,"#ffffff",v*.106+.015,.336,.308),u.add(new kt(.1,.026,.03,2,.011),n,v*.112,.42,.262,{rz:-v*.12}),u.add(new Te(.05,12,8).scale(1.2,.7,.35),"#f08f86",v*.19,.22,.235);if(t.beard){const v="#7b5a48";u.add(new Te(.31,28,10,Math.PI/2-1.55,3.1,Math.PI*.7,Math.PI*.27).scale(.95,1.06,1),v,0,.28,.004),u.add(new Gn(.016,.1,4,8),v,0,.2,.282,{rz:Math.PI/2})}u.torus(.06,.013,"#9c4a40",0,.175,.275,{rx:.25,rz:Math.PI},Math.PI),t.crop?u.add(new Te(.312,28,14,0,Math.PI*2,0,Math.PI*.43).scale(.96,1.07,1.01),n,0,.3,-.02,{rx:-.24}):t.bald||(u.add(new Te(.325,28,14,0,Math.PI*2,0,Math.PI*.47).scale(.97,1.06,1.02),n,0,.31,-.035,{rx:-.26}),u.add(new Gn(.075,.24,6,12),n,.03,.555,.17,{rz:Math.PI/2-.12}).add(new Gn(.07,.2,6,12),n,-.03,.6,.06,{rz:Math.PI/2+.1}))}t.long&&u.add(new Gn(.24,.32,8,16).scale(1.15,1,.55),n,0,.12,(t.head??"box")==="box"?-.24:-.17);const d=(t.head??"box")==="box",p=d?.265:.292;if(a.has("glasses"))for(const v of[-1,1])u.torus(.085,.013,"#20232b",v*.11,.316,p).box(d?.03:.02,.02,.26,"#20232b",v*(d?.275:.21),.31,p-.12);(a.has("headphones")||a.has("headset"))&&(u.torus(.345,.028,"#20232b",0,.3,0,{},Math.PI).cyl(.1,.1,.09,"#c8643f",-.31,.215,0,16,{rz:Math.PI/2}).cyl(.1,.1,.09,"#c8643f",.31,.215,0,16,{rz:Math.PI/2}),a.has("headset")&&u.box(.02,.02,.26,"#20232b",.29,.13,.15,{rx:.35}).ball(.032,"#20232b",.26,.1,.28)),a.has("cap")&&d?u.add(new kt(.6,.16,.56,3,.06),t.top,0,.53,-.01).add(new kt(.4,.035,.22,3,.015),t.top,0,.47,.34):a.has("cap")&&u.dome(.335,t.top,0,.36,-.01).add(new kt(.36,.035,.26,3,.015),t.top,0,.39,.36),this.head.add(u.mesh()),this.head.position.y=.88,this.torso.add(this.head);for(const v of[-1,1]){const g=v<0?"L":"R",m=new Kt,_=new Kt,E=new Kt,M=new Kt,T=c?e:t.top;m.position.set(v*(o?.4:.345),.66,0),m.add(new yt().ball(.125*l,T,0,0,0).caps(.098*l,.24,T,0,-.17,0).mesh()),_.position.y=-.36;const w=a.has("gloves")?"#ffffff":e,x=new yt().caps(.08*l,.22,h?t.top:e,0,-.14,0).ball(.092,w,0,-.35,0).add(new Gn(.028,.06,4,8),w,-v*.07,-.34,.05,{rz:v*.6});v<0&&a.has("watch")&&x.cyl(.09,.09,.06,"#2f6fd6",0,-.28,0,18).add(new kt(.04,.08,.09,2,.015),"#15171c",-.085,-.25,0),v<0&&(a.has("laptop")||a.has("tablet"))&&(a.has("laptop")?x.box(.62,.03,.42,"#cfd2d8",.24,-.42,.12,{rx:Math.PI/2}).add(new kt(.62,.42,.03,2,.01),"#cfd2d8",.24,-.63,.34).box(.56,.36,.02,"#4b7f96",.24,-.81,.32):x.add(new kt(.34,.03,.46,2,.014),"#20232b",.1,-.42,.06).box(.29,.01,.4,"#4b7f96",.1,-.405,.06)),_.add(x.mesh()),m.add(_),this.torso.add(m),E.position.set(v*.13,0,0);const S=new yt().caps(.128,.26,t.shorts?e:i,0,-.2,0);t.shorts&&S.cyl(.15,.14,.36,i,0,-.34,0,16).ball(.15,i,0,.02,0),E.add(S.mesh()),M.position.y=-.44,M.add(new yt().caps(.103,.28,t.shorts?e:i,0,-.19,0).add(new kt(.2,.15,.38,4,.07),r,0,-.475,.07).box(.2,.04,.38,"#ffffff",0,-.55,.07).mesh()),E.add(M),this.hips.add(E),Object.assign(this.j,{["arm"+g]:m,["fore"+g]:_,["leg"+g]:E,["shin"+g]:M})}this.root.scale.setScalar(Vi)}update(t,e){const n=e+this.phase,i={armL:[.05,0,-.14],armR:[.05,0,.14],foreL:[-.25,0,0],foreR:[-.25,0,0],legL:[0,0,-.05],legR:[0,0,.05],shinL:[.04,0,0],shinR:[.04,0,0]};let r=Fa+Math.sin(n*2)*.008,a=0,o=Math.sin(n*.9)*.025,l=Math.sin(n*.7)*.04,c=Math.sin(n*.5)*.12,h=0;const f=Math.sin(n*7);switch(this.pose){case"wave":i.armR=[0,0,2.65+Math.sin(n*7)*.12],i.foreR=[0,0,.15+Math.sin(n*7)*.5],i.armL=[-.15,0,-.35],i.foreL=[-1.15,0,.7],c=0,l=-.04;break;case"drive":r=.42,a=-.16,i.legL=i.legR=[-1.42,0,0],i.shinL=i.shinR=[.75,0,0],i.armL=[-1.12,0,.12],i.armR=[-1.12,0,-.12],i.foreL=i.foreR=[-.3,0,0],c=this.lean*.4,o=-this.lean*.08;break;case"cheer":{const d=Math.abs(Math.sin(n*6));r=Fa+d*.28,i.armL=[0,0,-2.7+d*.3],i.armR=[0,0,2.7-d*.3],i.foreL=[0,0,-.2],i.foreR=[0,0,.2],i.shinL=i.shinR=[.5*(1-d),0,0],i.legL=i.legR=[-.3*(1-d),0,0];break}case"walk":i.legL=[f*.55,0,0],i.legR=[-f*.55,0,0],i.shinL=[Math.max(0,-Math.cos(n*7))*.75,0,0],i.shinR=[Math.max(0,Math.cos(n*7))*.75,0,0],i.armL=[-f*.5,0,-.1],i.armR=[f*.5,0,.1],i.foreL=i.foreR=[-.45,0,0],r=Fa-.02+Math.abs(f)*.03;break;case"ride":r=.87+Math.sin(n*5)*.02,a=.16,i.legL=[-.55,0,-.22],i.legR=[-.2,0,.22],i.shinL=[.85,0,0],i.shinR=[.6,0,0],i.armL=[.1,0,-.8],i.armR=[-.3,0,.8],o=Math.sin(n*1.6)*.08;break;case"type":i.armL=[-.5,0,-.1],i.foreL=[-1.05,0,.2],i.armR=[-.62,0,-.15],i.foreR=[-.95+Math.sin(n*17)*.05,0,-.35],l=.22+Math.sin(n*.8)*.12;break;case"lean":i.armL=[-.6,0,.3],i.foreL=[-1.75,0,.7],i.armR=[-.6,0,-.3],i.foreR=[-1.75,0,-.7],i.legR=[-.25,0,.05],i.shinR=[.3,0,0],l=-.05;break;case"pocket":i.armL=[.1,0,-.22],i.armR=[.1,0,.22],i.foreL=[-.3,0,.45],i.foreR=[-.3,0,-.45],l=-.04,c*=.5;break;case"row":r=.42,a=-.1,i.legL=i.legR=[-1.42,0,0],i.shinL=i.shinR=[1,0,0],i.armL=[-1.1,0,.18],i.armR=[-1.1,0,-.18],i.foreL=i.foreR=[-.4,0,0],c=this.lean*.4;break;case"bench":{const d=this.press;r=.5,a=-Math.PI/2,i.legL=[-1.5,0,-.3],i.legR=[-1.5,0,.3],i.shinL=i.shinR=[1.5,0,0],i.armL=[-1.25-d*.3,0,-.6+d*.45],i.armR=[-1.25-d*.3,0,.6-d*.45],i.foreL=[-1.4+d*1.3,0,.6-d*.5],i.foreR=[-1.4+d*1.3,0,-.6+d*.5],l=.1,c=0,o=0;break}case"dive":h=this.lean,i.armL=[0,0,-1.5-Math.abs(this.lean)],i.armR=[0,0,1.5+Math.abs(this.lean)],i.legL=[0,0,-.35],i.legR=[0,0,.35],i.shinL=i.shinR=[.35,0,0],i.foreL=i.foreR=[-.2,0,0],r=.92+Math.abs(Math.sin(n*5))*.05}const u=1-Math.exp(-(this.pose==="walk"||this.pose==="bench"?30:12)*t);for(const d in i){const p=this.j[d].rotation;p.x+=(i[d][0]-p.x)*u,p.y+=(i[d][1]-p.y)*u,p.z+=(i[d][2]-p.z)*u}this.hips.position.y+=(r-this.hips.position.y)*u,this.torso.rotation.x+=(a-this.torso.rotation.x)*u,this.torso.rotation.z+=(o-this.torso.rotation.z)*u,this.torso.scale.y=1+Math.sin(n*2)*.007,this.head.rotation.set(l-(this.pose==="bench"?0:a*.6),c,0),this.hips.rotation.z+=(h-this.hips.rotation.z)*u}}const jr={sivas:{top:"#3f7d6a",pants:"#3b4a68",gear:["backpack","hood"]},piton:{top:"#e0a040",pants:"#34405e",sleeve:"short",gear:["laptop"]},estu:{top:"#4f7fb0",pants:"#4a4152",gear:["glasses","tablet"],beard:!0},medyasoft:{top:"#c8643f",pants:"#262b3a",gear:["headphones","hood"],beard:!0,crop:!0},gib:{top:"#ece6dc",pants:"#2b3242",shoes:"#3a2a26",gear:["lanyard","collar"],beard:!0,crop:!0},lead:{top:"#2f6f73",pants:"#262b3a",gear:["headset","tablet"],beard:!0,crop:!0},summit:{top:"#7a2436",pants:"#1c1d22",shoes:"#f5efe7",sleeve:"none",gear:["watch","logo"],beard:!0,crop:!0,shorts:!0,fit:!0}},Oa=(s,t)=>s[t%s.length],Nu=s=>({skin:Oa(["#eab48e","#c48a62","#f2c9a6","#946446","#dca47c"],s*3+1),hair:Oa(["#2a1c14","#5a3624","#a9743c","#16141a","#6e3a2c"],s*2),top:Oa(["#c8643f","#3d7fa6","#e0a040","#6d5f8f","#5f8a6b","#ece6dc","#8a3a46"],s),pants:Oa(["#262b3a","#4a4152","#d9cdbd","#34405e"],s),sleeve:s%2?"short":"long",long:s%3===1,beard:s%4===2,gear:s%5===0?["glasses"]:s%5===3?["cap"]:s%7===4?["headphones"]:[]});function l1(s,t,e,n){const i="#a07862",r="#241712",a=t.head;if(a==="box"){s.add(new kt(.54,.58,.5,4,.11),e,0,.28,0);for(const o of[-1,1])s.add(new kt(.06,.1,.03,2,.02),r,o*.11,.31,.25).box(.012,.025,.01,"#ffffff",o*.11+.012,.335,.265),s.add(new kt(.11,.028,.03,2,.01),n,o*.11,.41,.25,{rz:-o*.08}),s.add(new kt(.06,.12,.08,2,.02),e,o*.285,.27,0);s.add(new kt(.07,.08,.06,2,.02),e,0,.24,.27).box(.1,.02,.02,"#9c4a40",0,.15,.25),t.beard&&s.add(new kt(.55,.07,.5,3,.03),i,0,.03,.005).box(.12,.018,.02,i,0,.185,.255),t.bald||s.add(new kt(.57,t.crop?.12:.2,.53,3,.05),n,0,t.crop?.53:.5,-.01)}else if(a==="oval"){s.add(new Te(.27,28,20).scale(.86,1.22,.96),e,0,.3,0).add(new Te(.2,20,14).scale(1.05,.7,1),e,0,.12,.03);for(const o of[-1,1])s.add(new Te(.045,14,10).scale(1,.85,.5),"#ffffff",o*.09,.34,.215).add(new Te(.028,12,8),r,o*.088,.338,.235),s.add(new Gn(.018,.08,4,8),n,o*.095,.415,.22,{rz:Math.PI/2-o*.25}),s.add(new Te(.05,12,8).scale(.5,1,.7),e,o*.235,.3,0);s.add(new Te(.05,14,10).scale(.8,1,1.2),e,0,.26,.255).torus(.05,.011,"#9c4a40",0,.16,.235,{rx:.3,rz:Math.PI},Math.PI),t.beard&&s.add(new Te(.205,26,10,Math.PI/2-1.4,2.8,Math.PI*.62,Math.PI*.3).scale(1.06,.72,1.02),i,0,.12,.032),t.bald||s.add(new Te(.285,26,12,0,Math.PI*2,0,Math.PI*(t.crop?.38:.42)).scale(.86,1.2,1),n,0,.31,-.015,{rx:-.1}),!t.bald&&!t.crop&&s.add(new Gn(.07,.18,6,10),n,.02,.6,.12,{rz:Math.PI/2-.2})}else if(a==="poly"){s.add(new Nn(.3,1).scale(.92,1.08,.95),e,0,.29,0).add(new Nn(.17,0).scale(1.3,.8,1),e,0,.13,.08);for(const o of[-1,1])s.add(new Nn(.045,0).scale(1.1,.8,.5),r,o*.1,.31,.265),s.box(.11,.03,.03,n,o*.105,.39,.255,{rz:-o*.15});s.add(new Nn(.045,0).scale(.8,1.1,1.2),e,0,.24,.29).box(.09,.018,.02,"#9c4a40",0,.16,.26),t.beard&&s.add(new Nn(.17,0).scale(1.33,.5,1.03),i,0,.08,.085),t.bald||s.add(new Nn(.31,1).scale(.95,t.crop?.55:.7,.98),n,0,t.crop?.43:.45,-.03)}else{s.add(new Li(.24,.27,.42,8).scale(1,1,.85),e,0,.25,0).add(new Te(.245,16,10,0,Math.PI*2,0,Math.PI/2).scale(1,.7,.85),e,0,.45,0);for(const o of[-1,1])s.add(new Te(.035,12,8).scale(1.2,.8,.5),r,o*.1,.32,.225).box(.13,.04,.04,n,o*.1,.37,.22,{rz:-o*.18}),s.add(new kt(.05,.12,.07,2,.02),e,o*.265,.3,0);s.box(.06,.1,.06,e,0,.21,.235).box(.12,.018,.02,"#9c4a40",0,.12,.225),t.beard&&s.add(new Li(.274,.276,.07,8,1,!0,-1.3,2.6).scale(1,1,.87),i,0,.075,0).box(.12,.02,.02,i,0,.165,.232),t.bald||s.add(new Te(.255,16,10,0,Math.PI*2,0,Math.PI/(t.crop?2.6:2.2)).scale(1,.75,.88),n,0,.46,-.01)}}const Js=.1;function c1(s,t){const n=[0];let i=6;for(let l=1;l<=600;l++){const c=s+(t-s)*l/600,h=he.getTangentAt(c),f=he.getTangentAt(Math.min(1,c+.012)),u=Math.acos(Math.min(1,h.dot(f)));i+=(38/(1+u*2.6)-i)*.06,n.push(n[l-1]+(t-s)*Jn/600/i)}const r=bo/n[600],a=[];let o=0;for(let l=0;l<=bo+Js;l+=Js){for(;o<599&&n[o+1]*r<l;)o++;const c=Math.min(1,(l/r-n[o])/(n[o+1]-n[o])),h=Math.min(t,s+(t-s)*(o+c)/600),f=he.getPointAt(h),u=he.getTangentAt(h),d=Math.hypot(u.x,u.z),p=Math.sin(h*60)*1.3;a.push([f.x-u.z/d*p,f.y+.55,f.z+u.x/d*p,Math.atan2(u.x,u.z)])}return{frames:a,time:bo,mine:!1}}class h1{constructor(t,e,n){this.from=e,this.to=n,this.lap=this.pick();const i=new We({color:$f("#7fc4c8",.9),transparent:!0,opacity:.35,depthWrite:!1,blending:js});this.driver.pose="drive",this.driver.root.scale.setScalar(Wi.scale),this.driver.root.position.set(Wi.x,Wi.y,Wi.z);for(let r=0;r<30;r++)this.driver.update(.05,0);this.driver.root.traverse(r=>{r.isMesh&&(r.material=i,r.castShadow=!1)}),this.car.body.add(this.driver.root),this.car.root.scale.setScalar(1.2),this.g.add(this.car.root),this.names=["ERHAN","REKORUN"].map(r=>{const a=gs(r);return a.position.y=4,a.scale.multiplyScalar(.7),this.g.add(a),a}),this.g.visible=!1,t.add(this.g)}lap;car=Yf("#fff",!0);g=new Kt;driver=new Xi(jr.summit);names;rec=[];pick(){const t=c1(this.from,this.to);try{const e=JSON.parse(localStorage.getItem("ghost")??"null");if(e&&e.time<t.time)return{...e,mine:!0}}catch{}return t}begin(){this.lap=this.pick(),this.rec=[],this.names[0].visible=!this.lap.mine,this.names[1].visible=this.lap.mine,this.show(0)}show(t){const e=this.lap.frames,n=Math.min(e.length-1,Math.floor(t/Js)),i=e[n],r=e[Math.min(e.length-1,n+1)],a=Math.min(1,t/Js-n);this.g.visible=!0,this.g.position.set(i[0]+(r[0]-i[0])*a,i[1]+(r[1]-i[1])*a,i[2]+(r[2]-i[2])*a),this.g.rotation.y=i[3]+Math.atan2(Math.sin(r[3]-i[3]),Math.cos(r[3]-i[3]))*a}hide(){this.g.visible=!1}record(t,e,n,i,r){for(;this.rec.length*Js<=t;)this.rec.push([e,n,i,r].map(a=>Math.round(a*100)/100))}delta(t,e,n){let i=0,r=1/0;return this.lap.frames.forEach((a,o)=>{const l=(a[0]-e)**2+(a[2]-n)**2;l<r&&(r=l,i=o)}),t-i*Js}save(t){const e=t<this.lap.time,n=this.lap.mine;if(e)try{localStorage.setItem("ghost",JSON.stringify({frames:this.rec,time:t,mine:!0}))}catch{}return{beat:e,mine:n}}get pos(){return this.g.position}}const je="#161a24",Tn="#fffaf4",Xs="#f5b83d",qs="#d8262f",u1="#1b8a8f",Ba=["#f5b83d","#ff5a78","#1b8a8f","#fffaf4","#5b2a80"],Fi=Array.from({length:11},(s,t)=>.17+t/10*.815),cl=.125,ka=12;function hl(s,t,e){const n=document.createElement("canvas"),i=32;n.width=s*i,n.height=t*i;const r=n.getContext("2d");r.scale(i,i),r.translate(s/2,t/2),e(r);const a=new ui(n);a.colorSpace=Ve,a.anisotropy=8;const o=new Zt(new un(s,t).rotateX(-Math.PI/2),qc(new Ln({map:a}),"prop"));return o.position.y=.1,o.receiveShadow=!0,o}class f1{constructor(t){this.host=t,this.confetti=new r1(t.scene),this.ghost=new h1(t.scene,cl,Fi[Fi.length-1]),this.buildFootball(),this.buildBasket(),this.buildRace(),this.buildBugs(),this.buildGym(),this.buildMarkers(),this.beam.visible=!1,t.scene.add(this.beam)}confetti;physics;t=0;locked=!1;timeScale=1;ball;ballMesh=new Kt;keeper=new Xi({top:"#f5b83d",pants:"#161a24",gear:["gloves","cap"],beard:!0});keeperBody;keeperX=0;goals=0;goalWait=0;fans=[];ghost;cheer=0;hoopBall;hoopMesh=new Kt;hoopSpot=0;hoopFly=0;hoopY=0;hoops=0;hoopScored=!1;meter=0;gates=[];race=null;bugs=[];hunt=null;jump=null;markers=[];signs=[];beam=new Zt(new $e(.16,.16,1),new We({color:Xs}));beamOff=0;uiT=0;wasIn="";site(t){const e=new Kt;return e.position.set(t.x,t.h,t.z),e.rotation.y=t.dir,this.host.scene.add(e),e}banner(t,e,n,i){const r=gs(t);return r.scale.multiplyScalar(1.7),r.position.set(e,n,i),this.host.scene.add(r),this.signs.push(r),r}buildFootball(){const t=Ie.football,e=this.site(t);e.add(hl(20,30,u=>{for(let d=0;d<10;d++)u.fillStyle=d%2?"#4f9a4f":"#5cab58",u.fillRect(-10,-15+d*3,20,3);u.strokeStyle="#fff",u.lineWidth=.22,u.strokeRect(-9.2,-14.2,18.4,28.4),u.strokeRect(-7,6.2,14,8),u.strokeRect(-7,-14.2,14,8),u.beginPath(),u.moveTo(-9.2,0),u.lineTo(9.2,0),u.stroke(),u.beginPath(),u.arc(0,0,3.2,0,7),u.stroke(),u.fillStyle="#fff",u.beginPath(),u.arc(0,0,.3,0,7),u.arc(0,3.4,.25,0,7),u.fill()}));const n=new yt;for(const u of[-1,1])n.cyl(.16,.16,4,Tn,u*4.7,0,14.2,10).cyl(.1,.1,3.2,Tn,u*4.7,0,16.4,8);n.box(9.7,.3,.3,Tn,0,3.9,14.2);for(let u=0;u<4;u++)n.box(2,.9+u*.9,24,u%2?"#e9dfdc":Tn,-12-u*2,0,0);n.box(.3,.8,24,u1,-10.6,0,0);for(const u of[-13,13])n.cyl(.16,.24,11,je,-14,0,u,8).box(.5,1.6,3.4,Tn,-13.8,10.6,u);e.add(n.mesh());const i=new Zt(new $e(9.4,3.8,2.2,14,6,3),new We({color:"#ffffff",wireframe:!0,transparent:!0,opacity:.55}));i.position.set(0,1.95,15.4),e.add(i);const r=[new yt().caps(.34,.5,"#ffffff",0,0,0).caps(.1,.5,"#ffffff",-.42,.62,0,{rz:.35}).caps(.1,.5,"#ffffff",.42,.62,0,{rz:-.35}),new yt().ball(.32,"#ffffff",0,.86,0).ball(.12,"#ffffff",-.56,1.02,0).ball(.12,"#ffffff",.56,1.02,0)],a=new Lt,o=[["#f5b83d","#e07a5f","#fffaf4","#23b5c9","#8a86c4"],["#e8ae86","#c98a5f","#f2c6a0","#8d5a3c","#dba077"]];r.forEach((u,d)=>{const p=new ci(u.geometry(),_s,64);for(let v=0;v<64;v++)p.setColorAt(v,a.set(o[d][(v*7+d)%5]));p.frustumCulled=!1,this.fans.push(p),e.add(p)}),this.moveFans(0),this.keeper.pose="dive",this.keeper.root.position.set(0,.1,13.2),this.keeper.root.rotation.y=Math.PI,this.keeper.root.scale.setScalar(1.3),e.add(this.keeper.root);const l=new yt().ball(1.15,Tn),c=(1+Math.sqrt(5))/2;for(const[u,d,p]of[[0,1,c],[0,-1,c],[0,1,-c],[0,-1,-c],[1,c,0],[-1,c,0],[1,-c,0],[-1,-c,0],[c,0,1],[-c,0,1],[c,0,-1],[-c,0,-1]]){const v=new C(u,d,p).normalize().multiplyScalar(.86);l.ball(.36,je,v.x,v.y,v.z)}this.ballMesh.add(l.mesh(!1)),this.host.scene.add(this.ballMesh);const h=Ye(t,0,0);this.ballMesh.position.set(h.x,t.h+1.3,h.z);const f=Ye(t,-4,15);this.banner("GOL",f.x,t.h+8,f.z)}moveFans(t){const e=new ae;for(let n=0;n<64;n++){const i=n%4,r=Math.floor(n/4)*1.45-10.9;e.makeTranslation(-12-i*2,1.45+i*.9+Math.max(0,Math.sin(this.t*11+n*1.9))*t*1.3,r),this.fans.forEach(a=>a.setMatrixAt(n,e))}this.fans.forEach(n=>n.instanceMatrix.needsUpdate=!0)}resetBall(){const t=Ie.football,e=Ye(t,0,0);this.ball?.setEnabled(!0),this.ball?.setTranslation({x:e.x,y:t.h+1.4,z:e.z},!0),this.ball?.setLinvel({x:0,y:0,z:0},!0),this.ball?.setAngvel({x:0,y:0,z:0},!0)}football(t){if(!this.ball)return;const e=Ie.football,n=this.ball.translation(),i=ol(e,n.x,n.z),r=this.ball.linvel(),a=Math.hypot(r.x,r.z)>6,o=a?Math.max(-3.3,Math.min(3.3,i.x*.9)):Math.sin(this.t*1.1)*2.5,l=(a?1.7:3)*t;this.keeperX+=Math.max(-l,Math.min(l,o-this.keeperX)),this.keeper.root.position.x=this.keeperX,this.keeper.lean=a?Math.max(-1.1,Math.min(1.1,(o-this.keeperX)*.5)):0,this.keeper.update(t,this.t);const c=Ye(e,this.keeperX,13.2);if(this.keeperBody?.setNextKinematicTranslation({x:c.x,y:e.h+1.7,z:c.z}),this.goalWait>0){this.goalWait-=t,this.goalWait<=0&&(this.goalWait=0,this.resetBall());return}if(i.z>14.6&&i.z<18&&Math.abs(i.x)<4.7&&n.y<e.h+4){this.goals++,this.goalWait=2.2,this.cheer=1;const h=Ye(e,0,14);this.confetti.burst(h.x,e.h+2,h.z,150,Ba,17),this.host.sound.crowd(),this.host.shake(.5),this.best("goal",this.goals,{tr:"YİĞİDO!",en:"YİĞİDO!"},{tr:`${this.goals}. gol`,en:`Goal number ${this.goals}`})}else(i.z>18||i.z<-22||Math.abs(i.x)>17||n.y<e.h-5)&&(this.goalWait=.6)}spots=[[0,-3],[5.5,0],[-5,-5],[0,-8]];buildBasket(){const t=Ie.basket,e=this.site(t);e.add(hl(17,21,r=>{r.fillStyle="#d98a4b",r.fillRect(-9,-11,18,22),r.fillStyle="#7a2350",r.fillRect(-2.6,2.5,5.2,8),r.strokeStyle="#fff",r.lineWidth=.18,r.strokeRect(-7.9,-9.9,15.8,19.8),r.strokeRect(-2.6,2.5,5.2,7.4),r.beginPath(),r.arc(0,2.5,2.6,Math.PI,0),r.stroke(),r.beginPath(),r.arc(0,7.6,7,Math.PI,0),r.stroke()})),e.add(new yt().cyl(.28,.36,7.6,je,0,0,10.2,12).box(.4,.4,2,je,0,6.4,9.3).box(4.6,3,.25,Tn,0,5.5,8.4).box(1.7,.14,.1,qs,0,6.9,8.24).box(1.7,.14,.1,qs,0,5.8,8.24).box(.14,1.2,.1,qs,-.8,5.8,8.24).box(.14,1.2,.1,qs,.8,5.8,8.24).torus(1.05,.1,"#ff6a2b",0,5.7,7.1,{rx:Math.PI/2}).mesh());const n=new Zt(new Te(1.05,12,5,0,7,Math.PI/2,.95),new We({color:"#fff",wireframe:!0,side:en}));n.scale.y=1.5,n.position.set(0,5.7,7.1),e.add(n),this.hoopMesh.add(new yt().ball(.72,"#e8702a").torus(.72,.035,je).torus(.72,.035,je,0,0,0,{ry:Math.PI/2}).torus(.72,.035,je,0,0,0,{rx:Math.PI/2}).mesh(!1)),this.host.scene.add(this.hoopMesh);const i=Ye(t,0,10);this.banner("BASKET",i.x,t.h+11,i.z)}rackBall(){const t=Ie.basket,[e,n]=this.spots[this.hoopSpot%this.spots.length],i=Ye(t,e,n);this.hoopFly=0,this.hoopScored=!1,this.hoopBall?.setTranslation({x:i.x,y:t.h+2.6,z:i.z},!0),this.hoopBall?.setLinvel({x:0,y:0,z:0},!0),this.hoopBall?.setEnabled(!1),this.hoopMesh.visible=!0,this.hoopMesh.position.set(i.x,t.h+2.6,i.z)}shoot(){if(!wt().shot||!this.hoopBall)return!1;const t=Ie.basket,e=this.hoopMesh.position,n=Ye(t,0,7.1),i=22,r=(this.meter-.5)*2,a=Math.abs(r)<.24?0:r,o=t.h+5.7,l=o+3,c=t.h+2.6,h=Math.sqrt(2*i*(l-c)),f=h/i+Math.sqrt(2*(l-o)/i)+.012,u=(1+a*.3)/f;return this.hoopBall.setEnabled(!0),this.hoopBall.setLinearDamping(0),this.hoopBall.setTranslation({x:e.x,y:c,z:e.z},!0),this.hoopBall.setLinvel({x:(n.x-e.x)*u,y:h,z:(n.z-e.z)*u},!0),this.hoopBall.setAngvel({x:6,y:0,z:3},!0),this.hoopFly=.001,this.hoopY=c,this.host.sound.note(180,0,.25,.25,520),re({shot:!1}),!0}basket(t){if(!this.hoopBall)return;const e=Ie.basket,n=this.hoopMesh.position;if(!this.hoopFly){this.hoopMesh.rotation.y+=t*1.5,n.y=e.h+2.6+Math.sin(this.t*2.4)*.12;const a=!this.race&&!this.hunt&&Math.hypot(n.x-this.host.pos.x,n.z-this.host.pos.z)<8;re({shot:a}),a&&(this.meter=.5+Math.sin(this.t*3.4)*.5,document.documentElement.style.setProperty("--meter",this.meter.toFixed(3)));return}this.hoopFly+=t;const i=ol(e,n.x,n.z),r=e.h+5.7;!this.hoopScored&&this.hoopY>r&&n.y<=r&&Math.hypot(i.x,i.z-7.1)<.95&&(this.hoopScored=!0,this.hoops++,this.hoopBall.setLinvel({x:0,y:-7,z:0},!0),this.confetti.burst(n.x,n.y,n.z,90,["#ff6a2b",Xs,Tn],12),this.host.sound.crowd(),this.best("hoop",this.hoops,{tr:"YİĞİDO!",en:"SWISH!"},{tr:`${this.hoops}. basket`,en:`Basket number ${this.hoops}`})),this.hoopY=n.y,this.hoopFly>(this.hoopScored?2.2:2.8)&&(this.hoopScored&&this.hoopSpot++,this.rackBall())}burst(t,e,n){this.confetti.burst(t,e,n,30,Ba,8)}best(t,e,n,i){const r=wo.find(l=>l.id===t),a=wt().records[t]??0,o=!r.done(a)&&r.done(e);e>a&&Eo(t,e),o?this.passed(t,r.best(e)):Rr(n,i)}passed(t,e){const n=wo.find(a=>a.id===t);Rr({tr:"YİĞİDOSUN!",en:"MISSION PASSED"},{tr:`${n.name.tr}, ${e.tr}`,en:`${n.name.en}, ${e.en}`});const i=this.host.pos;this.confetti.burst(i.x,i.y+2,i.z,200,Ba,18),this.host.sound.fanfare();const r=wt().records;wo.every(a=>a.done(r[a.id]??0))&&setTimeout(()=>Be("Bütün görevler tamam. Artık bu ada senin","All missions done. The island is yours"),3600)}buildRace(){const t=new yt().box(.6,6.5,.6,je,-5.4,0,0).box(.6,6.5,.6,je,5.4,0,0).box(12.2,1.5,.7,Xs,0,6.2,0);for(let n=0;n<12;n++)t.box(.95,.7,.74,n%2?je:Tn,-5.5+n,n%2?6.95:6.25,0);const e=t.geometry();for(const n of Fi){const i=ye(n,0),r=new Zt(e,_s);r.position.set(i.x,de(i.x,i.z),i.z),r.rotation.y=i.dir,r.visible=!1,r.castShadow=!0,this.host.scene.add(r),this.gates.push(r)}}startRace(){const t=ye(cl,0);this.host.place(t.x,t.z,t.dir),this.race={next:0,time:0,count:3.99,night:wt().night,delta:0,deltaT:9},this.ghost.begin(),this.locked=!0,this.host.setNight(!0),this.gates.forEach((e,n)=>e.visible=n<2),Be(this.ghost.lap.mine?"Bu kez rakibin kendi rekorun":"Turkuaz hayalet Erhan. Onu geç",this.ghost.lap.mine?"This time you race your own record":"The cyan ghost is Erhan. Beat him to the top")}racing(t){const e=this.race;if(e.count>0){const c=Math.ceil(e.count-1);e.count-=t;const h=Math.ceil(e.count-1);if(h!==c&&(h>0?this.host.sound.note(440,0,.18,.25):this.host.sound.note(880,0,.5,.3)),this.locked=e.count>1,re({run:{id:"race",text:{tr:"Hazır ol",en:"Get ready"},value:h>0?String(h):"GO"}}),e.count>1)return;e.count=0}e.time+=t,e.deltaT+=t,this.ghost.show(e.time),this.ghost.record(e.time,this.host.pos.x,this.host.pos.y,this.host.pos.z,this.host.heading());const n=Fi[e.next],i=he.getPointAt(n),r=he.getTangentAt(n),a=this.host.pos.x-i.x,o=this.host.pos.z-i.z;if(Math.hypot(a,o)<9&&a*r.x+o*r.z>-2.5){if(this.gates[e.next].visible=!1,e.next++,e.delta=this.ghost.delta(e.time,this.host.pos.x,this.host.pos.z),e.deltaT=0,this.host.sound.found(e.next),this.confetti.burst(i.x,i.y+5,i.z,24,[Xs,Tn],8),e.next===Fi.length)return this.finishRace();this.gates[e.next].visible=!0,this.gates[e.next+1]&&(this.gates[e.next+1].visible=!0)}}finishRace(){const t=this.race.time,e=wt().records.race,n=this.ghost.lap.time,{beat:i,mine:r}=this.ghost.save(Math.round(t*10)/10);this.stop(),(!e||t<e)&&Eo("race",Math.round(t*10)/10);const a=Math.abs(n-t).toFixed(1);this.passed("race",i?r?{tr:`${t.toFixed(1)} saniye, yeni rekor`,en:`${t.toFixed(1)} seconds, new record`}:{tr:`Erhan’ı ${a} saniye farkla geçtin`,en:`you beat Erhan by ${a} seconds`}:r?{tr:`rekoruna ${a} saniye kaldı`,en:`${a} seconds off your record`}:{tr:`Erhan ${a} saniye önde bitirdi`,en:`Erhan finished ${a} seconds ahead`})}buildBugs(){const t=new yt().dome(1.05,qs,0,.35,0).box(.1,.12,1.9,je,0,1.3,0).ball(.5,je,0,.6,1.05).ball(.16,Tn,-.2,.85,1.42).ball(.16,Tn,.2,.85,1.42);for(const i of[-1,1]){for(const r of[-.6,0,.6])t.box(.8,.12,.14,je,i*1.2,.25,r,{rz:-i*.4});t.ball(.2,je,i*.5,1.15,.2).ball(.17,je,i*.62,.95,-.45).cyl(.04,.04,.7,je,i*.25,.95,1.3,5,{rx:.5,rz:-i*.4})}const e=t.geometry(),n=_s;for(let i=0;i<6;i++){const r=new Kt,a=new Zt(e,n);a.scale.setScalar(1.35),a.castShadow=!0,r.add(a),r.visible=!1,this.host.scene.add(r),this.bugs.push({mesh:r,x:0,z:0,speed:0,on:!1,hit:0})}}startHunt(){this.hunt||this.race||(this.hunt={killed:0,spawned:0,uptime:100,time:0,safe:1.5,help:3},Rr({tr:"BUG ALARMI",en:"BUG ALERT"},wt().touch?{tr:"Yaklaşınca Korna’ya dokun",en:"Tap Honk when they get close"}:{tr:"Yaklaşınca boşluğa bas veya hızla ez",en:"Press space when close, or ram them at speed"},!0),this.host.sound.alarm())}spawn(t){const e=this.hunt,n=this.host.heading()+(Math.random()-.5)*3.4,i=26+Math.random()*12;t.x=this.host.pos.x+Math.sin(n)*i,t.z=this.host.pos.z+Math.cos(n)*i,t.speed=10+e.spawned*.55,t.on=!0,t.hit=0,t.mesh.visible=!0,e.spawned++}squash(t){t.on=!1,t.mesh.visible=!1,this.confetti.burst(t.x,de(t.x,t.z)+1,t.z,26,[qs,je,Xs],11),this.host.sound.note(700,0,.18,.22,90),this.hunt.killed++}pulse(){if(this.ball&&!this.goalWait){const t=this.ball.translation(),e=t.x-this.host.pos.x,n=t.z-this.host.pos.z,i=Math.hypot(e,n);i<7&&(this.ball.setLinvel({x:e/i*25,y:1,z:n/i*25},!0),this.host.shake(.3))}if(this.hunt)for(const t of this.bugs)t.on&&Math.hypot(t.x-this.host.pos.x,t.z-this.host.pos.z)<15&&this.squash(t)}hunting(t){const e=this.hunt,n=this.host.pos;e.time+=t,e.safe-=t;const i=this.bugs.filter(a=>a.on).length;e.safe<.4&&e.spawned<ka&&i<Math.min(6,3+Math.floor(e.killed/3))&&this.spawn(this.bugs.find(a=>!a.on));for(const a of this.bugs){if(!a.on)continue;let o=n.x-a.x,l=n.z-a.z;const c=Math.hypot(o,l)||1;o/=c,l/=c;for(const f of this.bugs)if(f!==a&&f.on){const u=a.x-f.x,d=a.z-f.z,p=Math.hypot(u,d)||1;p<4&&(o+=u/p*.8,l+=d/p*.8)}a.hit-=t;const h=(a.hit>0?-.6:1)*Math.max(a.speed,c>45?34:0);a.x+=o*h*t,a.z+=l*h*t,a.mesh.position.set(a.x,Math.max(0,de(a.x,a.z))+Math.abs(Math.sin(this.t*13+a.speed*9))*.35,a.z),a.mesh.rotation.set(0,Math.atan2(o,l),Math.sin(this.t*17+a.speed)*.12),c<3.3&&(this.host.speed()>20?(this.squash(a),this.host.shake(.35)):e.safe<0&&a.hit<=0&&(e.uptime=Math.max(0,e.uptime-15),e.safe=.7,a.hit=.8,this.host.vel.x+=o*13,this.host.vel.z+=l*13,this.host.shake(.8),this.host.sound.note(110,0,.4,.3,50)))}const r=this.host.team();if(e.help-=t,this.beam.visible=e.help>this.beamOff,r.length&&e.help<=0){const a=this.bugs.filter(o=>o.on&&Math.hypot(o.x-n.x,o.z-n.z)<24)[0];if(a){const o=r[Math.floor(Math.random()*r.length)],l=new C(a.x,de(a.x,a.z)+1,a.z);e.help=14/r.length,this.beamOff=e.help-.16,this.beam.position.copy(o).lerp(l,.5),this.beam.lookAt(l),this.beam.scale.z=o.distanceTo(l),this.beam.visible=!0,this.squash(a)}}if(e.uptime<=0)this.stop(),Rr({tr:"SİSTEM ÇÖKTÜ",en:"SYSTEM DOWN"},{tr:"Görevlerden yeniden dene",en:"Try again from Missions"},!0);else if(e.killed>=ka){const a=e.uptime;this.stop(),a>(wt().records.bugs??0)&&Eo("bugs",a),this.passed("bugs",{tr:`sistem %${a} ayakta kaldı`,en:`system stayed ${a}% up`})}}lifter=new Xi(jr.summit);bar=new Kt;gym=null;gymUi="";gymRun(t){const e=JSON.stringify(t);e!==this.gymUi&&(this.gymUi=e,re({run:t}))}buildGym(){const t=Ie.gym,e=this.site(t);e.add(hl(13,11,r=>{r.fillStyle="#2c3038",r.fillRect(-7,-6,14,12),r.fillStyle="#3a3f48";for(let a=-6;a<6;a+=2)r.fillRect(-7,a,14,1);r.strokeStyle="#c8643f",r.lineWidth=.16,r.strokeRect(-6.2,-5.2,12.4,10.4)}));const n=new yt().box(.5,.42,1.7,"#15171c",0,0,-.3).add(new yt().box(.56,.12,1.75,"#6e1f2f",0,0,0).geometry(),"",0,.42,-.3).box(.08,1.5,.08,"#9aa3ad",-.75,0,-1.05).box(.08,1.5,.08,"#9aa3ad",.75,0,-1.05).box(2.6,.08,.5,"#9aa3ad",3.4,.7,2).box(.08,.7,.5,"#9aa3ad",2.15,0,2).box(.08,.7,.5,"#9aa3ad",4.65,0,2);for(let r=0;r<5;r++)n.cyl(.11,.11,.42,"#20232b",2.5+r*.45,.84,2,12,{rz:Math.PI/2});n.ball(.26,"#c8643f",-3.2,.26,2.4).torus(.14,.04,"#20232b",-3.2,.58,2.4).torus(.5,.05,"#d99a3a",-3.6,.05,-2.4,{rx:Math.PI/2}),e.add(n.mesh()),this.bar.add(new yt().cyl(.03,.03,2.1,"#cfd2d8",0,-1.05,0,10).cyl(.26,.26,.07,"#20232b",0,.78,0,20).cyl(.26,.26,.07,"#20232b",0,-.85,0,20).cyl(.2,.2,.06,"#c8643f",0,.72,0,18).cyl(.2,.2,.06,"#c8643f",0,-.78,0,18).mesh()),this.bar.rotation.z=Math.PI/2,e.add(this.bar,this.lifter.root),this.lifter.pose="bench",this.lifter.root.position.set(0,0,.45);const i=Ye(t,4,0);this.banner("SPOR SALONU",i.x,t.h+5.5,i.z)}lift(){return wt().lift?(this.gym?.on||(this.gym={reps:0,time:15,power:0,on:!0}),this.gym.power+=.3,!0):!1}gymTick(t){const e=Ie.gym,n=!this.race&&!this.hunt&&!this.host.auto()&&!wt().tour&&Math.hypot(e.x-this.host.pos.x,e.z-this.host.pos.z)<12;wt().lift!==n&&re({lift:n});const i=this.gym;this.lifter.press+=((i?.on?Math.min(1,i.power):.15+Math.sin(this.t*1.2)*.1)-this.lifter.press)*(1-Math.exp(-10*t)),this.lifter.update(t,this.t);const r=this.lifter.press;if(this.bar.position.set(0,(.88+r*.5)*Vi,.45-.66*Vi),!n){this.gymUi&&(this.gym=null,this.gymUi="",re({run:null}));return}if(!i?.on)return this.gymRun({id:"gym",text:wt().touch?{tr:"Kaldır’a art arda dokun",en:"Tap Lift repeatedly"}:{tr:"Boşluğa art arda bas, barı kaldır",en:"Tap space repeatedly to lift"},value:"0/10"});if(i.time-=t,i.power=Math.max(0,i.power-t*.9),i.power>=1){i.reps++,i.power=.2,this.host.sound.note(260+i.reps*30,0,.25,.18,360+i.reps*30);const a=Ye(e,0,.45);this.confetti.burst(a.x,e.h+2,a.z,18,["#c8643f","#f5b83d",Tn],6)}if(this.gymRun({id:"gym",text:{tr:`${Math.max(0,i.time).toFixed(1)} sn`,en:`${Math.max(0,i.time).toFixed(1)} s`},value:`${i.reps}/10`,stars:Math.min(5,Math.floor(i.reps/2))}),i.reps>=10||i.time<=0){const a=i.reps;this.gym={reps:0,time:15,power:0,on:!1},this.best("gym",a,a>=10?{tr:"YİĞİDO!",en:"BEAST MODE!"}:{tr:`${a} TEKRAR`,en:`${a} REPS`},a>=10?{tr:"10 tekrar, tam set",en:"10 reps, full set"}:{tr:"10 tekrar için daha hızlı bas",en:"Tap faster for 10 reps"})}}takeoff(){this.jump||this.race||(this.jump={x:this.host.pos.x,z:this.host.pos.z,peak:0},this.timeScale=.42,this.host.sound.note(160,0,.9,.2,640))}land(){if(!this.jump)return;const t=this.host.pos,e=Math.hypot(t.x-this.jump.x,t.z-this.jump.z);if(this.jump=null,this.timeScale=1,this.host.shake(.7),e<6)return;this.confetti.burst(t.x,t.y,t.z,40,[Xs,Tn],8);const n=Math.round(e*10)/10;this.best("jump",n,{tr:`${n} METRE`,en:`${n} METRES`},e>=30?{tr:"Temiz iniş",en:"Clean landing"}:{tr:"30 metre için Shift ile hızlan",en:"Hold Shift to reach 30 metres"})}buildMarkers(){const t=new We({color:"#ff4f9a",transparent:!0,opacity:.42,side:en,depthWrite:!1}),e=new yt().cyl(2.6,2.6,2.4,"#ffffff",0,0,0,32).geometry();((i,r,a,o)=>{const l=ye(r,a),c=de(l.x,l.z),h=new Zt(e,t);h.position.set(l.x,c,l.z),this.host.scene.add(h),this.markers.push({id:i,x:l.x,z:l.z,mesh:h,tag:this.banner(o,l.x,c+5,l.z)})})("race",cl-.004,8.6,"YARIŞ")}attach(t){this.physics=t;const e=Ie.football,n=Ie.basket;this.ball=t.ball(this.ballMesh,1.15,.12,.62),this.resetBall();const i=(r,a,o,l,c)=>t.box(a,{...Ye(r,o,c),y:r.h+l},r.dir);i(e,[.16,2,.16],-4.7,2,14.2),i(e,[.16,2,.16],4.7,2,14.2),i(e,[4.8,.16,.16],0,4,14.2),i(e,[4.8,3,.2],0,2,16.9),i(e,[.15,2,1.3],-4.8,2,15.6),i(e,[.15,2,1.3],4.8,2,15.6),i(e,[.2,3,15],-10.6,3,0),i(n,[2.3,1.5,.13],0,7,8.4),this.keeperBody=t.box([1.3,1.7,.5],{...Ye(e,0,13.2),y:e.h+1.7},e.dir,!0),this.hoopBall=t.ball(this.hoopMesh,.72,.2,.55),this.rackBall()}block(t,e){const n=Ie.football,i=ol(n,t.x,t.z),r=(h,f)=>{const u=Ye(n,h,f);t.x=u.x,t.z=u.z,e.multiplyScalar(.9)};Math.abs(i.x)<6&&i.z>11&&i.z<15?r(i.x,11):Math.abs(i.x)<6&&i.z>=15&&i.z<19?r(i.x,19):i.x<-8.8&&i.x>-21&&Math.abs(i.z)<14&&r(i.x>-15?-8.8:-21,i.z);const a=Ye(Ie.basket,0,10.2),o=t.x-a.x,l=t.z-a.z,c=Math.hypot(o,l);c<2.4&&c>0&&(t.x=a.x+o/c*2.4,t.z=a.z+l/c*2.4)}start(t){if(this.stop(),t==="race")return this.startRace();if(t==="bugs"){const i=ye(Yc+.03,0);return this.host.place(i.x,i.z,i.dir),this.startHunt()}if(t==="jump"){const i=ye(uo,0);return this.host.place(i.x-Math.sin(i.dir)*38,i.z-Math.cos(i.dir)*38,i.dir),Be("Shift ile rampaya hızlan","Boost up the ramp with Shift")}if(t==="gym"){const i=Ye(Ie.gym,-6.2,.6);return this.host.place(i.x,i.z,Ie.gym.dir+Math.PI/2),Be("Boşluğa art arda bas, Erhan barı kaldırsın","Tap space repeatedly to help Erhan lift")}const e=t==="goal"?Ie.football:Ie.basket,n=t==="goal"?Ye(e,1.5,-11):Ye(e,0,-9);this.host.place(n.x,n.z,e.dir),t==="goal"?(this.resetBall(),Be("Köşeye sür, yaklaşınca boşlukla şut çek","Aim for a corner, press space to shoot")):(this.hoopSpot=0,this.rackBall())}stop(){this.race&&this.host.setNight(this.race.night),this.ghost.hide(),this.race=null,this.hunt=null,this.gym=null,this.gymUi="",this.jump=null,this.timeScale=1,this.locked=!1,this.beam.visible=!1,this.gates.forEach(t=>t.visible=!1),this.bugs.forEach(t=>{t.on=!1,t.mesh.visible=!1}),re({run:null})}rockets=0;party(){this.rockets=14}get busy(){return!!(this.race||this.hunt)}update(t,e){if(this.t+=t,this.confetti.update(t),this.rockets>0&&Math.floor(this.rockets*2)!==Math.floor((this.rockets-=t*2)*2)){const i=this.host.pos;this.confetti.burst(i.x+(Math.random()-.5)*26,i.y+6+Math.random()*6,i.z+(Math.random()-.5)*26,46,Ba,13)}this.markers.forEach(i=>{i.mesh.visible=e&&!this.busy&&!wt().tour,i.mesh.scale.set(1+Math.sin(this.t*3)*.05,1+Math.sin(this.t*2)*.12,1+Math.sin(this.t*3)*.05)});for(const i of this.signs){const r=Math.hypot(i.position.x-this.host.pos.x,i.position.z-this.host.pos.z);i.material.opacity=Math.min(1,Math.max(0,(r-26)/10))*Math.min(1,Math.max(0,(130-r)/20)),i.visible=e&&!wt().tour&&i.material.opacity>.01&&!this.busy}if(this.cheer>0&&(this.cheer=Math.max(0,this.cheer-t*.35),this.moveFans(this.cheer)),!e)return;this.physics&&(this.football(t),this.basket(t)),this.gymTick(t),this.race&&this.racing(t),this.hunt&&this.hunting(t);const n=this.markers.find(i=>Math.hypot(i.x-this.host.pos.x,i.z-this.host.pos.z)<3.4)?.id??"";if(n&&n!==this.wasIn&&!this.busy&&!this.host.auto()&&this.start(n),this.wasIn=n,this.uiT+=t,!(this.uiT<.08)&&(this.uiT=0,this.race&&!this.race.count&&re({run:{id:"race",text:this.race.deltaT<1.6?this.race.delta<0?{tr:`${(-this.race.delta).toFixed(1)} sn öndesin`,en:`${(-this.race.delta).toFixed(1)} s ahead`}:{tr:`${this.race.delta.toFixed(1)} sn geridesin`,en:`${this.race.delta.toFixed(1)} s behind`}:{tr:`Kapı ${this.race.next}/${Fi.length}`,en:`Gate ${this.race.next}/${Fi.length}`},value:this.race.time.toFixed(1)}}),this.hunt)){const i=ka-this.hunt.killed;re({run:{id:"bugs",text:{tr:`${i} bug kaldı`,en:`${i} bugs left`},value:`%${this.hunt.uptime}`,stars:Math.ceil(i/ka*5)}})}}get pins(){const t=Ie.football,e=Ie.basket,n=ye(uo,0),i=this.race?he.getPointAt(Fi[this.race.next]):null;return i?[{id:"gate",x:i.x,z:i.z},{id:"ghost",x:this.ghost.pos.x,z:this.ghost.pos.z}]:this.hunt?this.bugs.filter(r=>r.on).map(r=>({id:"bug",x:r.x,z:r.z})):[...this.markers.map(r=>({id:r.id,x:r.x,z:r.z})),{id:"goal",x:t.x,z:t.z},{id:"hoop",x:e.x,z:e.z},{id:"jump",x:n.x,z:n.z}]}}class d1{keys=new Set;stick={x:0,y:0,active:!1};orbit={yaw:0,pitch:0,last:-10};zoom=1;onPress=()=>{};onStick=()=>{};constructor(t){const e=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];addEventListener("keydown",h=>{h.metaKey||h.ctrlKey||h.altKey||h.target!==document.body&&h.target.closest?.("button,a,input")&&(h.code==="Space"||h.code==="Enter")||(e.includes(h.code)&&!document.body.classList.contains("reading")&&h.preventDefault(),h.repeat||this.onPress(h.code),this.keys.add(h.code))}),addEventListener("keyup",h=>this.keys.delete(h.code)),addEventListener("blur",()=>this.keys.clear());let n=-1,i=0,r=0,a=0,o=0,l=!1;t.addEventListener("pointerdown",h=>{n===-1&&(n=h.pointerId,l=h.pointerType==="touch",i=a=h.clientX,r=o=h.clientY,t.setPointerCapture(n),document.activeElement?.blur?.())}),t.addEventListener("pointermove",h=>{if(h.pointerId===n){if(l){const f=h.clientX-i,u=h.clientY-r,d=Math.hypot(f,u),p=Math.min(1,d/56)/(d||1);this.stick={x:f*p,y:-u*p,active:d>6},this.onStick({x:i,y:r,dx:this.stick.x*40,dy:-this.stick.y*40})}else this.orbit.yaw-=(h.clientX-a)*.005,this.orbit.pitch=Math.min(.75,Math.max(-.35,this.orbit.pitch+(h.clientY-o)*.004)),this.orbit.last=performance.now()/1e3;a=h.clientX,o=h.clientY}});const c=h=>{h.pointerId===n&&(n=-1,this.stick={x:0,y:0,active:!1},this.onStick(null))};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("wheel",h=>{h.preventDefault(),this.zoom=Math.min(2.4,Math.max(.55,this.zoom*Math.exp(h.deltaY*.0011)))},{passive:!1})}get throttle(){return(this.has("KeyW","ArrowUp")?1:0)-(this.has("KeyS","ArrowDown")?1:0)}get steer(){return(this.has("KeyA","ArrowLeft")?1:0)-(this.has("KeyD","ArrowRight")?1:0)}get boost(){return this.has("ShiftLeft","ShiftRight")}has(...t){return t.some(e=>this.keys.has(e))}}const fe="#fbf6f1",ze="#2a1220",Oe="#f5b83d",pn="#1b8a8f",ls="#dcc8a8",Ga="#c9a77c",Or="#8d8791",An="#d8262f",ri="#2b5d74",cs="#b5573c",hs=(s,t)=>s.cyl(t,t+.4,.5,"#4a3358",0,-.1,0,40);function p1(){const s=new yt().torus(1.25,.34,Or);for(let t=0;t<10;t++){const e=t/10*Math.PI*2;s.add(new yt().box(.45,.6,.5,Or,0,1.4,0).geometry(),Or,0,0,0,{rz:e})}return s}const m1={sivas(s){hs(s,7.5),s.box(8,6.4,1.8,ls,0,.4,0).box(8.6,.6,2.1,Ga,0,6.6,0),s.box(3.4,4.2,.3,Ga,0,.4,.9).box(2,2.8,.2,ze,0,.4,1.06).cone(1,1.2,ze,0,3.2,1.06,4);for(const t of[-3,3]){s.cyl(.85,1,6.5,cs,t,6.8,0);for(let e=0;e<4;e++)s.cyl(.95-e*.02,.97-e*.02,.35,pn,t,7.6+e*1.35,0);s.cyl(1.35,.9,.7,ls,t,13.2,0).cyl(.6,.6,1.6,cs,t,13.9,0).cone(.75,1.5,pn,t,15.5,0)}s.box(.5,2.6,.3,pn,-2.3,2,.95).box(.5,2.6,.3,pn,2.3,2,.95)},piton(s){hs(s,7.5),["#f0b429","#4aa3b5","#f3ece4"].forEach((e,n)=>{const i=(n-1)*4.1,r=3.1+n%2*.8;s.box(3.5,r,3.8,e,i,.4,-.4).box(3.9,2.4,4.6,e,i,.4+r,-.1).box(4.1,.25,4.8,"#6b3a2a",i,.35+r,-.1),s.add(new yt().cone(3.3,1.7,"#a8452f",0,0,0,4).geometry(),"#a8452f",i,2.8+r,-.1,{ry:Math.PI/4}),s.box(1,1.8,.2,"#6b3a2a",i,.4,1.55);for(const a of[-1.15,0,1.15])s.box(.75,1.3,.16,fe,i+a,1+r,2.22).box(.5,1.05,.2,ri,i+a,1.12+r,2.24)})},estu(s){hs(s,7.5),s.box(4.6,2.4,3.4,fe,-3,.4,-1).box(4.8,.3,3.6,pn,-3,2.8,-1).box(3.4,.8,.1,ri,-3,1.4,.74),s.cyl(.6,1.1,3,Or,2.4,.4,0);const t={rx:.75,ry:.3};s.add(new yt().cyl(3.4,.6,1.3,fe,0,0,0,32).cyl(3.1,3.1,.06,"#d9d3dc",0,1.3,0,32).cyl(.07,.07,2.2,ze,0,1.2,0,6).ball(.3,An,0,3.4,0).geometry(),"",2.4,3.6,0,t)},medyasoft(s){hs(s,7.5),s.cyl(4,4.4,1.6,fe,0,.4,0,8).cyl(4.1,4.1,.3,pn,0,2,0,8),s.cyl(.85,1.4,11,"#e4dbd6",0,2,0,12),s.cyl(3,1.1,1.8,fe,0,12.6,0,24).cyl(3.1,3.1,1,ri,0,14.4,0,24).cyl(2.4,3.1,.6,fe,0,15.4,0,24).dome(2.2,pn,0,16,0).cyl(.08,.14,4,An,0,18,0,8)},gib(s){hs(s,7.5),s.box(10,.5,6,ls,0,.4,-.5).box(9,5.4,4,fe,0,.9,-1.2);for(let t=0;t<6;t++)s.cyl(.36,.42,5,fe,-3.9+t*1.56,.9,1.7,12);s.box(10,.9,6,fe,0,5.9,-.4).box(10.3,.3,6.2,Oe,0,6.8,-.4).box(5.6,3.4,3,ri,0,7.1,-1);for(let t=0;t<5;t++)s.box(.14,3.5,3.1,fe,-2.4+t*1.2,7.1,-1);s.box(5.9,.3,3.3,fe,0,10.5,-1).box(1.6,3,.2,ri,0,.9,.85)},lead(s){hs(s,7.5);const t=[pn,fe,Oe,fe,An,fe];for(let e=0;e<6;e++)for(let n=0;n<3;n++)e===5&&n!==0||e===4&&n===2||s.box(1.85,1.7,3.6,t[(e+n)%6],-3.4+n*1.95,.4+e*1.8,-.6).box(1.3,.9,.12,ri,-3.4+n*1.95,.8+e*1.8,1.24);s.box(.7,14.5,.7,Oe,3.7,.4,-.6).box(11,.55,.55,Oe,.6,14.5,-.6).box(1.5,1.3,1,ze,5.6,13.6,-.6).box(1.1,1.2,1.1,fe,3.7,13.1,0),s.cyl(.05,.05,2.4,ze,-1.45,12.1,-.6,6).box(1.85,1.6,1.85,An,-1.45,10.5,-.6)},summit(s){hs(s,6.5);for(let t=0;t<4;t++){const e=t/4*Math.PI*2+Math.PI/4,n=new yt().cyl(.17,.26,12.6,t%2?fe:An,0,0,0,8).geometry();n.rotateZ(.27),n.translate(4,0,0),n.rotateY(-e),s.add(n,t%2?fe:An,0,.4,0)}[2.8,5.8,8.6].forEach((t,e)=>s.torus(3.2-e*.85,.12,fe,0,t,0,{rx:Math.PI/2})),s.cyl(1.9,1.9,.3,ze,0,12.2,0,24).torus(1.8,.08,Oe,0,13.3,0,{rx:Math.PI/2}).cyl(.7,.9,1,fe,0,12.5,0).ball(.95,Oe,0,14.3,0).cyl(.07,.07,6.5,ze,0,14.5,0,8)},eosb(s){s.box(6,2.2,4,fe,0,0,0);for(let t=0;t<3;t++)s.add(new yt().cyl(1.15,1.15,4,pn,0,0,0,3).geometry(),pn,-2+t*2,2.6,-2,{rx:Math.PI/2});s.cyl(.45,.6,5,cs,2.2,0,-2.6).cyl(.5,.5,.5,fe,2.2,4,-2.6).cyl(.4,.55,4,cs,.8,0,-2.6),s.box(1.4,1.5,.15,ze,-1.8,0,2.02).box(2.6,.6,.15,ri,1.2,1,2.02)},ilw(s){s.box(9,2.8,1.2,ls,0,0,0).box(9,.3,1.3,cs,0,1.2,0);for(const t of[-4,0,4]){s.box(2,4.4,2.2,ls,t,0,0).box(2.05,.3,2.25,cs,t,1.6,0).box(2.05,.3,2.25,cs,t,3,0);for(const e of[-.75,.75])for(const n of[-.8,.8])s.box(.5,.6,.5,ls,t+e,4.4,n)}for(const t of[-2.4,-1.6,1.6,2.4])s.box(.45,.5,1.1,ls,t,2.8,0)},gazmatik(s){const t=(e,n,i)=>s.cone(1.1,2.6,n,e,i,0,20,{rx:Math.PI}).ball(1.25,n,e,i+3.1,0).ball(.62,fe,e,i+3.1,.85).torus(1.3,.08,n,e,.1,0,{rx:Math.PI/2});t(-1.7,"#f28c28",.4),t(1.7,"#2f9bd6",1)},eti(s){[1.6,2.6,2.1,3.6,5].forEach((t,e)=>s.box(1,t,1.6,e===4?Oe:e%2?pn:fe,-2.6+e*1.3,.3,0)),s.box(7.4,.3,2.6,ze,0,0,0),s.ico(.8,ri,-2.6,2.8,0)},omars(s){s.box(2.7,4,1,"#cfc4c0",-1.6,0,0,{rz:.03}).box(2.7,4,1,"#cfc4c0",1.5,0,0,{rz:-.05}),s.box(.3,4,.8,ze,0,0,-.05),s.box(3,.6,.3,Oe,0,2.2,.62).cyl(.9,.9,.3,fe,0,1.4,.8,24,{rx:Math.PI/2}).box(.1,.7,.1,An,.1,1.5,1.05,{rz:-.5})},petromatik(s){s.box(2.2,4,1.5,An,-.9,.3,0).box(1.6,1,.1,fe,-.9,2.7,.78).box(2.4,.3,1.7,fe,-.9,4.3,0).torus(.9,.11,ze,.7,1.9,0,{},Math.PI).box(.24,1.6,.4,ze,1.6,1.1,0),s.box(5.6,.3,3,Or,0,0,0).box(2.4,1.5,.14,Oe,1.5,.35,1.1,{rx:-.25})},ydc(s){for(const[t,e]of[[-1.6,1.3],[1.6,1.3],[0,3.6]])for(let n=0;n<4;n++)s.torus(.55+n*.22,.2,n%2?"#b9bcc6":"#969aa8",t,e,0).torus(.55+n*.22,.2,"#aeb2bd",t,e,.4);s.box(6.4,.3,2,ze,0,0,.2)},fos(s){s.box(2.6,4.6,.5,ze,0,.2,0,{rx:-.12}).box(2.25,3.9,.1,"#2f7fd0",0,.55,.32,{rx:-.12}),[2.9,2,1.1].forEach((t,e)=>s.box(1.8,.6,.12,e?fe:Oe,0,t,.42,{rx:-.12})),s.cyl(.08,.08,4,ze,2.4,0,0,8).box(1.4,.9,.08,An,3.1,3.1,0).cyl(.08,.08,3,ze,-2.4,0,0,8).box(1.4,.9,.08,pn,-1.7,2.1,0)},isg(s){s.dome(2.6,Oe,0,1,0).cyl(2.9,2.9,.3,Oe,0,.8,.15,32).box(.8,.5,5,Oe,0,3.25,-.05).box(1.6,.9,.3,fe,0,1.6,2.35,{rx:-.35}),s.cyl(1.6,1.8,.9,ze,0,0,0,24)},kizilay(s){s.add(new yt().cyl(2.8,2.8,5,fe,0,0,0,3).geometry(),fe,0,1.4,-2.5,{rx:Math.PI/2}),s.cone(1.1,2.2,An,0,0,2.05,4).box(1.3,.9,1.3,Ga,3.3,0,1).box(1.3,.9,1.3,Ga,3.4,.9,.9).box(.3,1.82,1.34,An,3.35,0,.98)},glas(s){s.cyl(1.5,1.9,.6,ze,0,0,0,24).cyl(.18,.3,4.6,Oe,0,.6,0,12).ball(.35,Oe,0,5.4,0).box(5.6,.22,.3,Oe,0,4.8,0,{rz:.1});for(const[t,e]of[[-2.7,2],[2.7,2.55]])s.cone(1.15,2.4,fe,t,e,0,4).cyl(1.3,.8,.4,Oe,t,e-.35,0,24)},gibui(s){s.box(7,.3,4,ze,0,0,0).box(6.6,4.2,.4,fe,0,.3,-1.6).box(6.6,.6,.44,pn,0,3.9,-1.6),[An,Oe,pn,ze,An,Oe].forEach((t,e)=>s.box(1.6,1,.2,t,-2+e%3*2,.8+Math.floor(e/3)*1.45,-1.35))},dvd(s){s.box(6.6,.4,3.4,ze,0,0,0).box(6,4.2,.5,ze,0,.6,-.4).box(5.6,3.4,.1,fe,0,1.2,-.1).box(5.6,.45,.1,An,0,4.15,-.08),s.box(1.5,2.3,.14,pn,-1.8,1.4,-.06),[3.2,2.6,2,1.4].forEach((t,e)=>s.box(e%2?2:2.8,.26,.14,e?"#c9bfc3":Oe,e%2?.5:.9,t,-.06))}};function g1(s){const t=new Kt,e=new yt;m1[s](e),t.add(e.mesh());const n=[];if(s==="eti"){const i=p1().mesh();i.position.set(3.9,1.7,-.9),t.add(i),n.push(i)}if(s==="estu"){const i=new yt().box(1.1,1.5,1.1,Oe,0,-.75,0).box(2.8,1,.08,ri,2.1,-.5,0).box(2.8,1,.08,ri,-2.1,-.5,0).cone(.5,.6,fe,0,-1.4,0).mesh();i.position.set(-1,10,0),i.name="satellite",t.add(i),n.push(i)}if(s==="summit"){const i=new Zt(new un(3.6,2.1,12,4).translate(1.8,0,0),new Ln({color:"#d8262f",side:en}));i.position.set(0,19.8,0),i.name="flag",i.castShadow=!0,t.add(i)}return{group:t,spin:n}}const sd=[{low:"#f4ad7e",mid:"#c97c80",top:"#3f4f80",sun:"#ffe0a8",sunPower:1,key:"#ffc79a",keyPower:3.2,fill:"#9fb3d9",fillPower:1.1,hemiSky:"#b8c3e6",hemiGround:"#5a4048",hemi:1.3,disc:1,stars:.15,exposure:.76},{low:"#4a3d6e",mid:"#232a4f",top:"#0b0e22",sun:"#d6ddff",sunPower:.3,key:"#9aaedf",keyPower:1.5,fill:"#d9c6e6",fillPower:1.9,hemiSky:"#5f6aa8",hemiGround:"#1f1a30",hemi:1.2,disc:0,stars:1,exposure:.62}],x1=[.955,.2,.05],wr="#161a24",ul={sivas:"idle",piton:"type",estu:"type",medyasoft:"idle",gib:"lean",lead:"type",summit:"pocket"};function v1(){const s=new Kt;s.add(new yt().add(new kt(.72,.12,2,4,.05),"#241233",0,0,0).mesh(),new yt().box(.78,.04,1.7,"#7fc4c8",0,-.05,0).neon(3));const t=new Zt(new un(2,3).rotateX(-Math.PI/2),new We({map:N_(),color:$f("#7fc4c8",1),transparent:!0,depthWrite:!1,blending:js}));return t.position.y=-.35,s.add(t),s}class _1{cast=[];crew=[];walkers=[];constructor(t,e){ds.forEach((n,i)=>{const r=new Xi(jr[n.id]),a=Hi[i],o=n.id==="summit",l=ye(o?.987:a.u,o?-4.6:-5.7),c=gs(n.year);t.add(r.root,c),this.cast.push({id:n.id,p:r,tag:c,at:new C(l.x,de(l.x,l.z),l.z),face:l.face})});for(let n=0;n<8;n++){const i=n<3?"lead":"summit",r=new Xi(Nu(n+2)),a=v1(),o=this.cast.find(d=>d.id===i),l=n<3?n:n-3,c=l%2?1:-1,h=1.9+Math.floor(l/2)*1.6,f=o.at.x+Math.cos(o.face)*c*h-Math.sin(o.face)*1.3,u=o.at.z-Math.sin(o.face)*c*h-Math.cos(o.face)*1.3;r.root.position.set(f,de(f,u),u),r.root.rotation.y=o.face,r.pose=n%2?"cheer":"wave",a.visible=!1,t.add(r.root,a),this.crew.push({p:r,pos:r.root.position,board:a,joined:!1,home:i})}for(let n=0;n<(e?7:16);n++){const i=new Xi(Nu(n*3+1));i.pose="walk",i.root.scale.multiplyScalar(.94),t.add(i.root),this.walkers.push({p:i,u:.06+n/16*.88,v:(n%2?1:-1)*1.9,off:(n%4<2?1:-1)*5.6})}}shown=null;hero;pop=9;portrait(t,e,n,i,r,a,o){const l=this.cast.filter((h,f)=>f!==t),c=this.cast[t];this.shown=new Set(e?this.cast.map(h=>h.id):[c.id]),this.hero!==c.p&&(this.pop=0),this.hero=c.p,this.put(c,n,a),c.p.pose=t===6?"pocket":t===0?"wave":ul[c.id],l.forEach((h,f)=>{const u=f<3?f-3:f-2,d=u*1.42*o,p=3.7+(3-Math.abs(u))*.45,v=new C(n.x+r.x*d+i.x*p,0,n.z+r.z*d+i.z*p);v.y=Math.max(.1,de(v.x,v.z)),this.put(h,v,a-u*.05),h.p.pose=["idle","type","type","lean","lean","type","pocket"][this.cast.indexOf(h)]})}toStations(){this.shown=null,this.hero?.root.scale.setScalar(Vi),this.hero=void 0,this.cast.forEach(t=>t.p.root.scale.setScalar(Vi)),this.cast.forEach(t=>{this.put(t,t.at,t.face),t.p.pose=ul[t.id]})}put(t,e,n){t.p.root.position.copy(e),t.p.root.rotation.y=n,t.tag.position.set(e.x,e.y+3.25,e.z),t.tag.scale.set(t.tag.scale.x/t.tag.scale.y*.5,.5,1)}join(t){for(const e of this.crew)e.home===t&&(e.joined=!0,e.board.visible=!0,e.p.pose="ride")}get team(){return this.crew.filter(t=>t.joined).map(t=>t.pos)}update(t,e,n,i,r,a,o){const l=(h,f)=>{const u=h.root.position.distanceToSquared(n)<f*f;h.root.visible=u,u&&h.update(Math.min(t,.05),e)};this.pop+=t;for(const h of this.cast){if(a&&(h.p.pose=o===h.id?"wave":ul[h.id]),this.shown&&!this.shown.has(h.id)){h.p.root.visible=h.tag.visible=!1;continue}if(l(h.p,95),h.tag.visible=h.p.root.visible&&!(a&&o===h.id)&&h.p!==this.hero&&!(this.shown&&innerWidth<innerHeight),this.shown){const f=h.p===this.hero?Math.exp(-this.pop*5)*Math.cos(this.pop*15):0;h.p.root.scale.set(Vi*(1+f*.22),Vi*(1-f*.2),Vi*(1+f*.22))}}let c=0;for(const h of this.crew){if(h.joined){const f=Math.floor(c/2)+1,u=c%2?1:-1;c++;const d=1.5+f*3.2,p=u*(2.9+f*.65),v=i.x-Math.sin(r)*d+Math.cos(r)*p,g=i.z-Math.cos(r)*d-Math.sin(r)*p,m=Math.hypot(v-h.pos.x,g-h.pos.z),_=1-Math.exp(-(m>30?6:3.4)*t),E=h.pos.x,M=h.pos.z;h.pos.x+=(v-h.pos.x)*_,h.pos.z+=(g-h.pos.z)*_;const T=Math.max(.1,de(h.pos.x,h.pos.z))+.62+Math.sin(e*2.6+c)*.1;h.pos.y+=(T-h.pos.y)*(1-Math.exp(-9*t));const w=Math.hypot(h.pos.x-E,h.pos.z-M)/Math.max(t,.001),x=w>2?Math.atan2(h.pos.x-E,h.pos.z-M):r,S=h.p.root.rotation,P=Math.atan2(Math.sin(x-S.y),Math.cos(x-S.y));S.y+=P*(1-Math.exp(-6*t)),S.z=-P*.4,h.board.position.set(h.pos.x,h.pos.y-.1,h.pos.z),h.board.rotation.set(0,S.y,S.z)}l(h.p,95),h.board.visible=h.joined&&h.p.root.visible}for(const h of this.walkers){h.u+=h.v*t/Jn,(h.u>.96||h.u<.05)&&(h.v*=-1);const f=ye(h.u,h.off);h.p.root.position.set(f.x,de(f.x,f.z),f.z),h.p.root.rotation.y=f.dir+(h.v<0?Math.PI:0),l(h.p,70),hr.some(u=>u.type==="station"&&Math.hypot(u.x-f.x,u.z-f.z)<9)&&(h.p.root.visible=!1)}}}const Er=sd[0],Br={uLow:{value:new Lt(Er.low)},uMid:{value:new Lt(Er.mid)},uTop:{value:new Lt(Er.top)},uSunCol:{value:new Lt(Er.sun)},uDisc:{value:1},uStars:{value:Er.stars},uR:{value:.165},uSun:{value:new C(...x1).normalize()},uTime:on.uTime},rd=`
uniform vec3 uLow,uMid,uTop,uSunCol,uSun; uniform float uDisc,uStars,uTime,uR;
vec3 skyBase(vec3 d){ float y=max(d.y,0.);
  vec3 c=mix(uLow,uMid,smoothstep(.0,.26,y)); c=mix(c,uTop,smoothstep(.2,.72,y));
  float a=distance(d,uSun); return c+uLow*exp(-a*2.6)*.55*uDisc; }`;function Uu(){const s=new Mn({side:Sn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:Br,vertexShader:"varying vec3 vDir; void main(){ vDir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Xc+rd+`
      varying vec3 vDir;
      float fbm(vec2 p){ return vn(p)*.5+vn(p*2.1+3.)*.28+vn(p*4.3+7.)*.15+vn(p*8.7)*.07; }
      void main(){
        vec3 d=normalize(vDir); vec3 col=skyBase(d);
        vec2 sp=d.xz/(abs(d.y)+.25)*70.; vec2 id=floor(sp); float s=h21(id);
        float tw=.88+.12*sin(uTime*.6+s*60.);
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
      }`}),t=new Zt(new Te(1100,64,32),s);return t.frustumCulled=!1,t.renderOrder=-10,t}function M1(){const s=new Mn({uniforms:{...Br,uHeight:on.uHeight,uSize:on.uSize,uPulse:on.uPulse},vertexShader:"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:Xc+rd+`
      varying vec3 vW; uniform sampler2D uHeight; uniform float uSize;
      vec3 nrm(vec2 p,float k){ float e=.35; float t=uTime;
        #define H(q) (vn(q*.32+t*.35)*1.1+vn(q*.9-t*.5)*.45+vn(q*2.3+t*.8)*.16)
        float h=H(p); return normalize(vec3((h-H(p+vec2(e,0.)))*k,1.,(h-H(p+vec2(0.,e)))*k)); }
      void main(){
        vec3 v=normalize(cameraPosition-vW); float dist=distance(cameraPosition,vW);
        vec3 n=nrm(vW.xz,.6/(1.+dist*.02));
        vec3 r=reflect(-v,n); r.y=abs(r.y);
        float f=.08+.92*pow(1.-max(dot(n,v),0.),4.);
        vec3 deep=mix(vec3(.02,.05,.14),uTop*.35,.4);
        vec3 col=mix(deep,skyBase(r)*.92,f);
        float sp=pow(max(dot(r,uSun),0.),90.); float wide=pow(max(dot(normalize(vec3(r.x,uSun.y,r.z)),uSun),0.),60.);
        col+=mix(vec3(1.,.35,.45),uSunCol,.5)*(sp*.3+wide*.1*smoothstep(.3,.9,vn(vW.xz*.7+uTime*.35)))*(uDisc+.25);
        vec2 uv=vW.xz/uSize+.5; float h=-9.; if(uv.x>0.&&uv.y>0.&&uv.x<1.&&uv.y<1.) h=texture2D(uHeight,uv).r;
        float w=vn(vW.xz*.5+uTime*.4)*.5;
        col=mix(col,vec3(.1,.55,.62)*(.5+.5*uDisc),smoothstep(-5.,0.,h)*.5);
        col=mix(col,vec3(1.,.82,.8),smoothstep(-.75,-.2,h+w+sin(uTime*.9+vW.x*.1)*.16)*.8);
        float haze=1.-exp(-pow(dist*.0023,2.)); vec3 hd=normalize(vec3(-v.x,.012,-v.z));
        gl_FragColor=vec4(mix(col,skyBase(hd),haze),1.);
      }`});return new Zt(new un(2400,2400).rotateX(-Math.PI/2),s)}const zu='900 200px "Unbounded Variable", sans-serif',fl=.135,dl=.032;class y1{mesh=new Zt(new un(1,1),new We({transparent:!0,depthWrite:!1,fog:!1,color:new Lt(1.3,1.2,1.06)}));center=.5;tall;ratio=1;draw(t){this.tall=t;const e=document.createElement("canvas"),n=e.getContext("2d");e.width=2600,n.font=zu,n.letterSpacing="-8px";const i=["ERHAN","KÜLEKCİ"],r=i.map(o=>n.measureText(o).width);if(t){const o=e.width/Math.max(...r);e.height=200*o*2.05,i.forEach((l,c)=>this.word(n,l,0,200*o*(.93+c*.98),c?o:e.width/r[0],c?1:o/(e.width/r[0]))),this.center=.5}else{const o=1-dl*2,l=e.width*(1-fl/o)/(r[0]+r[1]);e.height=200*l*1.12,this.word(n,i[0],0,200*l*.98,l,1),this.word(n,i[1],r[0]*l+e.width*(fl/o),200*l*.98,l,1),this.center=dl+r[0]*l/e.width*o+fl/2}this.ratio=e.height/e.width;const a=new ui(e);a.colorSpace=Ve,a.anisotropy=8,this.mesh.material.map?.dispose(),this.mesh.material.map=a,this.mesh.material.needsUpdate=!0}word(t,e,n,i,r,a){t.save(),t.translate(n,i),t.scale(r,r*a),t.font=zu,t.letterSpacing="-8px",t.fillStyle="#fff",t.fillText(e,0,0),t.restore()}place(t,e,n,i){const r=t.aspect<1;this.tall!==r&&this.draw(r);const a=2*e*Math.tan(t.fov*Math.PI/360),o=a*t.aspect,l=o*(1-dl*2),c=l*this.ratio;this.mesh.scale.set(l,c,1),this.mesh.position.set((.5-this.center)*o,a/2-n*a-c/2-(1-i)*a*.12,-e),this.mesh.material.opacity=i,this.mesh.visible=!0}}const Ys="#cdb08a",pl="#2a2420",S1="#3a312b",Fu="#e2cfb2";class b1{root=new Kt;body=new Kt;head=new Kt;tail=new Kt;legs=[];t=0;run=0;sit=0;constructor(){const t=new yt;t.caps(.3,.75,Ys,0,0,0,{rx:Math.PI/2}).add(new yt().ball(.34,Ys).geometry().scale(1,1.05,1.1),"",0,.02,.36).add(new yt().ball(.26,Fu).geometry().scale(1,.7,1.6),"",0,-.14,.1),t.caps(.21,.28,Ys,0,.24,.6,{rx:-.75}),this.body.add(t.mesh()),this.body.position.y=.92,this.root.add(this.body);const e=new yt;e.add(new yt().ball(.22,Ys).geometry().scale(1,.95,1.08),"",0,0,0),e.add(new yt().caps(.1,.2,pl,0,0,0,{rx:Math.PI/2}).geometry().scale(1,.82,1),"",0,-.07,.27).ball(.042,"#141010",0,-.03,.43).box(.1,.012,.012,"#141010",0,-.135,.33),e.add(new yt().ball(.16,pl).geometry().scale(1,.75,.9),"",0,-.02,.12);for(const i of[-1,1])e.add(new yt().ball(.09,S1).geometry().scale(.5,1.25,.9),"",i*.2,.03,.02,{rz:i*.25}),e.ball(.024,"#120d0b",i*.085,.06,.17);this.head.add(e.mesh()),this.head.position.set(0,.42,.78),this.body.add(this.head);const n=new yt().torus(.14,.055,Ys,0,.12,0,{ry:Math.PI/2},Math.PI*1.4).ball(.07,pl,0,.26,-.02);this.tail.add(n.mesh()),this.tail.position.set(0,.12,-.5),this.body.add(this.tail);for(const[i,r]of[[-.16,.42],[.16,.42],[-.17,-.38],[.17,-.38]]){const a=new Kt;a.position.set(i,.82,r),a.add(new yt().caps(.075,.5,Ys,0,-.38,0).ball(.08,Fu,0,-.72,.03).mesh()),this.root.add(a),this.legs.push(a)}this.root.traverse(i=>i.castShadow=!0)}update(t){this.t+=t*(4+this.run*9);const e=this.run,n=this.sit,i=this.t;this.legs.forEach((r,a)=>{const o=a<2,l=(a===0||a===3?0:Math.PI)+(o?0:.4);r.rotation.x=Math.sin(i+l)*.75*e+(o?0:-1.3)*n,r.position.y=.82-(o?0:.3)*n}),this.body.position.y=.92+Math.abs(Math.sin(i))*.06*e-.2*n,this.body.rotation.x=-.45*n+Math.sin(i*2)*.03*e,this.head.rotation.x=.35*n+Math.sin(i*2)*.05*e,this.head.rotation.y=Math.sin(this.t*.13)*.3*(1-e),this.tail.rotation.z=Math.sin(this.t*(1.5+e))*.35}}const Tr=5.6,Ei=Zi-1.4,Rn=3.6,tn=7,Le=3.2,Ks=2.35,Oi=1.9,po=Ei-tn-.15,Ou=26,w1=13,E1=(s,t)=>Math.abs(s-_e)<Rn&&Math.abs(t)>Ei&&Math.abs(t)<Pn+1.5,T1=[[_e,-po],[_e+1,1],[_e+7,7],[_e+20,10],[_e+34,3],[_e+38,-10],[_e+30,-21],[_e+16,-20],[_e+7,-11],[_e+1.5,-1],[_e,po]],Bu=s=>new zc(T1.map(([t,e])=>{const n=Ke(t,e*-s);return new C(n.x,0,n.z)}),!1,"centripetal",.5),ku={[-1]:Bu(-1),1:Bu(1)},dc=Math.atan2($i.x,$i.z),Ha=s=>Math.atan2(Math.sin(s),Math.cos(s)),Gu=s=>dc+Math.round((s-dc)/Math.PI)*Math.PI,A1=s=>s*s*s*(s*(s*6-15)+10);function R1(s,t,e,n,i,r){const a=document.createElement("canvas");a.width=t,a.height=e;const o=a.getContext("2d");o.fillStyle=n,o.fillRect(0,0,t,e),o.fillStyle=i,o.font=`800 ${r}px "Unbounded", system-ui, sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(s,t/2,e/2+2);const l=new ui(a);return l.colorSpace=Ve,l.anisotropy=4,l}function C1(){const s=document.createElement("canvas");s.width=120,s.height=80;const t=s.getContext("2d");t.fillStyle="#d52b1e",t.fillRect(0,0,120,80),t.fillStyle="#fff",t.beginPath(),t.arc(45,40,20,0,7),t.fill(),t.fillStyle="#d52b1e",t.beginPath(),t.arc(50,40,16,0,7),t.fill(),t.fillStyle="#fff",t.beginPath();for(let i=0;i<10;i++){const r=i%2?4:10,a=-Math.PI/2+i*Math.PI/5;t.lineTo(70+Math.cos(a)*r,40+Math.sin(a)*r)}t.fill();const e=new ui(s);return e.colorSpace=Ve,new Zt(new un(1.5,1,8,1),new We({map:e,side:en,fog:!0}))}class P1{root=new Kt;wings=[];phase=Math.random()*6;target=null;pos=new C;vel=new C;constructor(){const t=new yt;t.caps(.16,.42,"#f7f4ee",0,0,0,{rx:Math.PI/2}).ball(.14,"#f7f4ee",0,.06,.36).cone(.05,.16,"#f5b83d",0,.02,.5,8,{rx:Math.PI/2}).box(.24,.04,.22,"#9aa3ad",0,0,-.36),t.ball(.025,"#161a24",.08,.1,.44).ball(.025,"#161a24",-.08,.1,.44),this.root.add(t.mesh());for(const e of[-1,1]){const n=new Kt,i=new yt;i.box(.95,.04,.34,"#f7f4ee",e*.47,0,0).box(.32,.045,.3,"#5b6270",e*1.05,0,-.02),n.add(i.mesh()),n.position.set(e*.1,.04,0),this.root.add(n),this.wings.push(n)}this.root.scale.setScalar(.72)}flap(t,e){const n=Math.sin(t*e+this.phase)*.55;this.wings[0].rotation.z=-n,this.wings[1].rotation.z=n}}let ml=null;function L1(){if(ml)return ml;const s=document.createElement("canvas");s.width=s.height=64;const t=s.getContext("2d"),e=t.createRadialGradient(32,32,4,32,32,32);return e.addColorStop(0,"#fff"),e.addColorStop(.55,"#aaa"),e.addColorStop(1,"#000"),t.fillStyle=e,t.fillRect(0,0,64,64),ml=new ui(s)}class Hu{mesh;p=[];next=0;m=new ae;q=new On;constructor(t,e,n,i,r){this.mesh=new ci(e,new We({color:n,transparent:!0,opacity:i,depthWrite:!1,fog:!0,alphaMap:r?L1():null}),t),this.mesh.instanceMatrix.setUsage(of),this.mesh.frustumCulled=!1;for(let a=0;a<t;a++)this.p.push({pos:new C,vel:new C,life:0,max:1,size:1,grow:1}),this.mesh.setMatrixAt(a,new ae().makeScale(0,0,0));r&&this.q.setFromAxisAngle(new C(1,0,0),-Math.PI/2)}emit(t,e,n,i,r,a,o,l,c){const h=this.p[this.next++%this.p.length];h.pos.set(t,e,n),h.vel.set(i,r,a),h.life=h.max=o,h.size=l,h.grow=c}update(t){const e=new C;this.p.forEach((n,i)=>{if(n.life<=0)return;n.life-=t,n.pos.addScaledVector(n.vel,t),n.vel.multiplyScalar(Math.exp(-t*.8));const r=1-n.life/n.max,a=n.life<=0?0:(n.size+n.grow*r)*Math.min(1,(1-r)*3);e.setScalar(a),this.m.compose(n.pos,this.q,e),this.mesh.setMatrixAt(i,this.m)}),this.mesh.instanceMatrix.needsUpdate=!0}}class Vu{root=new Kt;t=-1;from=new C;dir=new C;constructor(){const t=new yt;t.caps(.32,1.5,"#6f8796",0,0,0,{rx:Math.PI/2}).cone(.1,.5,"#6f8796",0,.02,1.05,8,{rx:Math.PI/2}).ball(.24,"#dfe6ea",0,-.12,.2),t.box(.08,.42,.36,"#5b7280",0,.36,-.1,{rx:-.5}).box(.8,.06,.3,"#5b7280",0,0,-1.05),t.ball(.045,"#161a24",.2,.1,.7).ball(.045,"#161a24",-.2,.1,.7),this.root.add(t.mesh()),this.root.visible=!1}}class I1{root=new Kt;hull=new Kt;side=Qr;phase="docked";loaded=!1;t=0;dur=Ou;bob=0;yaw=dc;flip=0;pos=new C;ramps=[];gulls=[];simits=[];wake=new Hu(90,new Lc(1,14),"#ffffff",.6,!0);smoke=new Hu(60,new Te(.5,10,8),"#e6e0da",.32,!1);emitT=0;dolphins=[new Vu,new Vu];dolphinT=3;caught=0;thrown=0;events=[];constructor(){const t=new yt,e=new yt;t.add(new $e(Le*2,1.5,tn*2-1.2),"#f4efe6",0,-1.55,0);for(const a of[-1,1])t.add(new $e(Le*2-.6,1.5,1.2),"#f4efe6",0,-1.55,a*(tn-.9));t.box(Le*2+.06,.32,tn*2-.4,"#174f5a",0,-.62,0).box(Le*2+.04,.45,tn*2-1.4,"#c8553d",0,-2.05,0),t.box(Le*2-.3,.14,tn*2-.6,"#3a3f48",0,-.16,0);for(const a of[-Ks,Ks])t.box(.09,.02,tn*2-1.4,"#f5b83d",a,-.02,0);for(let a=-tn+1.2;a<tn-1;a+=1.6)t.box(.08,.02,.7,"#efe3cf",0,-.02,a);for(const a of[-1,1]){t.box(.24,1,tn*2-1.2,"#f4efe6",a*(Le-.12),-.1,0).box(.3,.1,tn*2-1.2,"#174f5a",a*(Le-.12),.9,0);for(const o of[-3.6,3.6])t.add(new vs(.32,.09,8,16,Math.PI),"#d52b1e",a*(Le+.02),.42,o,{ry:Math.PI/2}),t.add(new vs(.32,.09,8,16,Math.PI),"#ffffff",a*(Le+.02),.42,o,{ry:Math.PI/2,rx:Math.PI})}const n=3.1;for(const a of[-1,1])for(const o of[-2.6,2.6])t.box(.3,n+.2,.3,"#f4efe6",a*(Le-.25),-.1,o);t.box(Le*2,.25,6.4,"#f4efe6",0,n,0).box(Le*2+.06,.12,6.5,"#174f5a",0,n+.24,0),t.box(Le*2-1.2,1.6,4.6,"#f4efe6",0,n+.25,0);for(const a of[-1,1])for(let o=-1.7;o<=1.8;o+=.85)t.box(.04,.6,.55,"#2a4a5e",a*(Le-.6),n+.95,o),e.box(.02,.5,.45,"#ffcf7a",a*(Le-.62),n+1,o);t.box(2.2,1.2,1.8,"#f4efe6",0,n+1.85,0).box(2.3,.45,1.9,"#2a4a5e",0,n+2.45,0).box(2.5,.14,2.1,"#c8553d",0,n+3.05,0);for(const a of[-1.7,1.7])t.cyl(.32,.38,1.5,"#c8553d",0,n+1.85,a,14).cyl(.4,.4,.22,"#161a24",0,n+3.35,a,14).cyl(.36,.36,.2,"#f4efe6",0,n+2.7,a,14);for(const a of[-1,1])t.box(.06,.06,6.2,"#efe3cf",a*(Le-.1),n+1.1,0).box(.06,.06,6.2,"#efe3cf",a*(Le-.1),n+.7,0);t.cyl(.35,.35,.06,"#9a7656",1.9,n+.95,2.9,14).cyl(.05,.05,.7,"#20232b",1.9,n+.25,2.9,8);for(const a of[0,2.1,4.2])t.cyl(.045,.06,.14,"#b5432a",1.9+Math.cos(a)*.18,n+1.01,2.9+Math.sin(a)*.18,8);t.ball(.09,"#efe3cf",1.7,n+1.05,2.75);for(const a of[-1,1])e.ball(.14,a>0?"#7cf2a0":"#ff7a6a",Le-.3,n+.7,a*3.1),e.ball(.14,a>0?"#ff7a6a":"#7cf2a0",-Le+.3,n+.7,a*3.1);const i=t.mesh();i.castShadow=!0,this.hull.add(i,e.neon(2));const r=R1("YİĞİDO · ESKİŞEHİR ⇄ ANKARA",1024,96,"#f4efe6","#174f5a",52);for(const a of[-1,1]){const o=new Zt(new un(10,.94),new We({map:r,fog:!0}));o.position.set(a*(Le+.012),-1.25,0),o.rotation.y=a*Math.PI/2,this.hull.add(o)}for(const a of[-1,1]){const o=new yt().cyl(.04,.04,2.2,"#efe3cf",0,0,0,6).mesh();o.position.set(0,n+.3,a*3.1);const l=C1();l.position.set(.78,1.7,0),o.add(l),this.hull.add(o)}for(const a of[-1,1]){const o=new Kt,l=new yt;l.box(Ks*2+.6,.12,Oi,"#5b6270",0,-.06,Oi/2);for(let c=.25;c<Oi;c+=.35)l.box(Ks*2+.6,.03,.06,"#9aa3ad",0,.01,c);l.box(.1,.4,Oi,"#f5b83d",Ks+.35,0,Oi/2).box(.1,.4,Oi,"#f5b83d",-Ks-.35,0,Oi/2),o.add(l.mesh()),o.position.set(0,-.09,a*(tn-.3)),o.rotation.y=a>0?0:Math.PI,this.hull.add(o),this.ramps.push(o)}this.root.add(this.hull),this.pose(),this.setRamps(1);for(let a=0;a<6;a++){const o=new P1;o.root.visible=!1,this.gulls.push(o)}this.pose()}extras(){const t=new Kt;return t.add(this.wake.mesh,this.smoke.mesh),this.gulls.forEach(e=>t.add(e.root)),this.dolphins.forEach(e=>t.add(e.root)),t}pose(){if(this.phase==="docked"){const t=Ke(_e,this.side*po);this.pos.set(t.x,0,t.z),this.yaw=Gu(this.yaw)}this.root.position.set(this.pos.x,vn+this.bob,this.pos.z),this.root.rotation.y=this.yaw}get moving(){return this.phase!=="docked"}get sailing(){return this.phase==="sailing"}get deckY(){return vn+this.bob}toLocal(t,e){const n=t-this.pos.x,i=e-this.pos.z,r=Math.sin(this.yaw),a=Math.cos(this.yaw);return{x:n*a-i*r,z:n*r+i*a}}toWorld(t,e){const n=Math.sin(this.yaw),i=Math.cos(this.yaw);return{x:this.pos.x+t*i+e*n,z:this.pos.z-t*n+e*i}}get pierEnd(){const t=Ke(_e,this.side*Pn);return Math.sign(this.toLocal(t.x,t.z).z)||1}onDeck(t,e){const n=this.toLocal(t,e),i=this.phase==="docked"&&Math.sign(n.z)===this.pierEnd?Oi:0;return Math.abs(n.x)<Le-.2&&Math.abs(n.z)<tn-.2+i}clamp(t,e,n){const i=this.toLocal(t,e),r=Le-.35-n,a=tn-.5-n,o=this.phase==="docked"&&this.pierEnd<0?-1/0:-a,l=this.phase==="docked"&&this.pierEnd>0?1/0:a;return Math.abs(i.x)<=r&&i.z>=o&&i.z<=l?null:this.toWorld(Math.max(-r,Math.min(r,i.x)),Math.max(o,Math.min(l,i.z)))}setRamps(t){const e=this.pierEnd;this.ramps.forEach((n,i)=>n.rotation.x=(i===0?-1:1)===e?-(1-t)*1.25:-1.25)}at(t){return this.phase==="docked"&&this.side===t}depart(t){return this.phase!=="docked"?!1:(this.loaded=t,this.phase="leaving",this.t=0,this.dur=t?Ou:w1,this.caught=this.thrown=0,this.events.push("depart"),!0)}lastThrow=-9;throwSimit(t,e,n){if(this.phase!=="sailing"||n-this.lastThrow<.45||this.simits.filter(h=>h.life>0).length>3)return!1;this.lastThrow=n;const i=new Zt(new vs(.2,.08,8,16),new Ln({color:"#c98a3e",roughness:.7}));i.position.copy(t),this.root.parent?.add(i);let r=null,a=1/0;for(const h of this.gulls){if(h.target||!h.root.visible)continue;const f=h.pos.x-t.x,u=h.pos.z-t.z,d=Math.abs(Ha(Math.atan2(f,u)-e)),p=Math.hypot(f,u);d<1.1&&p<26&&p<a&&(a=p,r=h)}const o=.9,l=r?new C((r.pos.x-t.x)/o,(r.pos.y-t.y)/o+7*o,(r.pos.z-t.z)/o):new C(Math.sin(e)*7,8.5,Math.cos(e)*7),c={mesh:i,pos:t.clone(),vel:l,life:4,caught:!1};if(this.simits.push(c),this.thrown++,r)r.target=c;else{let h=null,f=1/0;for(const u of this.gulls)if(!u.target&&u.root.visible){const d=u.pos.distanceTo(t);d<f&&(f=d,h=u)}h&&f<14&&(h.target=c)}return!0}update(t,e){this.events.length=0,this.bob=Math.sin(e*1.3)*.06;const n=this.yaw,i=this.pos.clone();if(this.phase==="leaving"){if(this.t+=t,this.setRamps(1-Math.min(1,this.t/1.6)),this.t>=2.2){this.phase="sailing",this.t=0;const a=ku[this.side].getTangentAt(.001);this.flip=Math.abs(Ha(Math.atan2(a.x,a.z)-this.yaw))>Math.PI/2?Math.PI:0}}else if(this.phase==="sailing"){this.t+=t;const a=A1(Math.min(1,this.t/this.dur)),o=ku[this.side],l=o.getPointAt(a),c=o.getTangentAt(Math.min(.999,Math.max(.001,a)));this.pos.set(l.x,0,l.z);const h=Math.atan2(c.x,c.z)+this.flip;this.yaw=n+Ha(h-n)*Math.min(1,t*3),this.t>=this.dur&&(this.side=this.side===-1?1:-1,this.phase="arriving",this.t=0,this.pos.copy(i))}else if(this.phase==="arriving"){this.t+=t;const a=Ke(_e,this.side*po),o=Math.min(1,this.t/1.2);this.pos.x+=(a.x-this.pos.x)*Math.min(1,t*5),this.pos.z+=(a.z-this.pos.z)*Math.min(1,t*5),this.yaw+=Ha(Gu(this.yaw)-this.yaw)*Math.min(1,t*5),this.setRamps(o),this.t>=1.4&&(this.phase="docked",this.events.push("arrive"))}this.phase==="docked"&&(this.pos.y=0),this.pose(),this.root.rotation.z=Math.sin(e*.9)*(this.sailing?.018:.008),this.root.rotation.x=Math.sin(e*.7+1)*(this.sailing?.012:.005);const r=this.pos.distanceTo(i)/Math.max(t,1e-4);if(this.emitT+=t,this.emitT>.07){if(this.emitT=0,r>.5){const a=(this.pos.x-i.x)/(r*t),o=(this.pos.z-i.z)/(r*t),l=(Math.random()-.5)*4;this.wake.emit(this.pos.x-a*tn+o*l,.12,this.pos.z-o*tn-a*l,-a*1.5+(Math.random()-.5),0,-o*1.5+(Math.random()-.5),2.8,.4,1.5)}if(r>.5)for(const a of[-1,1]){const o=this.toWorld(a*Le,(Math.random()-.5)*tn);this.wake.emit(o.x,.12,o.z,0,0,0,1.3,.25,.8)}if(this.phase!=="docked"||Math.random()<.06)for(const a of[-1.7,1.7]){const o=this.toWorld(0,a);Math.random()<.5&&this.smoke.emit(o.x,vn+3.1+3.5,o.z,(Math.random()-.5)*.4+.5,1.6,(Math.random()-.5)*.4,2.2,.22,.75)}}return this.wake.update(t),this.smoke.update(t),this.updateGulls(t,e),this.updateSimits(t),this.updateDolphins(t,i),{prev:i,prevYaw:n}}updateGulls(t,e){const n=this.phase!=="docked"||this.gulls.some(i=>i.root.visible&&i.pos.y>0);this.gulls.forEach((i,r)=>{if(!n){i.root.visible=!1;return}i.root.visible||(i.root.visible=!0,i.pos.set(this.pos.x+(Math.random()-.5)*30,14+r,this.pos.z+(Math.random()-.5)*30));let a,o,l;if(i.target&&i.target.life>0&&!i.target.caught)a=i.target.pos.x,o=i.target.pos.y,l=i.target.pos.z,i.pos.distanceTo(i.target.pos)<1.7&&(i.target.caught=!0,i.target.life=0,this.caught++,this.events.push("catch"),i.target=null);else{i.target=null;const f=e*(.5+r*.07)+r*1.3,u=6+r%3*2.5,d=this.toWorld(Math.cos(f)*u,Math.sin(f)*u-3);a=d.x,o=vn+9+Math.sin(e*.8+r)*1.5+r%3*1.6,l=d.z,this.phase==="docked"&&(o=30,a=i.pos.x+20),Math.random()<t*.05&&this.events.push("gull")}const c=new C(a-i.pos.x,o-i.pos.y,l-i.pos.z),h=i.target?20:9;c.length()>h&&c.setLength(h),i.vel.lerp(c,Math.min(1,t*(i.target?6:1.6))),i.pos.addScaledVector(i.vel,t),this.phase==="docked"&&i.pos.y>28&&(i.root.visible=!1,i.pos.y=0),i.root.position.copy(i.pos),i.root.rotation.y=Math.atan2(i.vel.x,i.vel.z),i.root.rotation.z=-Math.max(-.6,Math.min(.6,i.vel.x*.04)),i.root.rotation.x=Math.max(-.6,Math.min(.6,-i.vel.y*.06)),i.flap(e,i.target?22:9)})}updateDolphins(t,e){if(this.dolphinT-=t,this.sailing&&this.dolphinT<=0){this.dolphinT=3+Math.random()*3;const n=new C(this.pos.x-e.x,0,this.pos.z-e.z);if(n.lengthSq()>1e-6){n.normalize();const i=Math.random()<.5?-1:1;this.dolphins.forEach((r,a)=>{const o=9+a*2.2,l=4-a*2.5;r.from.set(this.pos.x+n.z*i*o+n.x*l,0,this.pos.z-n.x*i*o+n.z*l),r.dir.copy(n),r.t=-a*.25}),this.events.push("dolphin")}}for(const n of this.dolphins){if(n.t<-.9){n.root.visible=!1;continue}if(n.t+=t,n.t<0){n.root.visible=!1;continue}const i=1.25,r=n.t/i;if(r>1){n.root.visible=!1,n.t-t<=i&&this.wake.emit(n.root.position.x,.12,n.root.position.z,0,0,0,1.2,.4,1.4),n.t=-1;continue}n.t-t<=0&&this.wake.emit(n.from.x,.12,n.from.z,0,0,0,1.2,.4,1.4);const a=7*r,o=2.6*4*r*(1-r)-.4;n.root.visible=!0,n.root.position.set(n.from.x+n.dir.x*a,o,n.from.z+n.dir.z*a),n.root.rotation.set(-Math.atan2(2.6*4*(1-2*r)/i,7/i),Math.atan2(n.dir.x,n.dir.z),0,"YXZ")}}updateSimits(t){for(const e of this.simits)e.life<=0||(e.life-=t,e.vel.y-=14*t,e.pos.addScaledVector(e.vel,t),e.mesh.position.copy(e.pos),e.mesh.rotation.x+=t*9,e.pos.y<.1&&(e.life=0,this.events.push("splash"),this.wake.emit(e.pos.x,.12,e.pos.z,0,0,0,1,.3,1.5)));for(const e of this.simits)e.life<=0&&e.mesh.parent&&(e.mesh.parent.remove(e.mesh),e.mesh.geometry.dispose());this.simits=this.simits.filter(e=>e.mesh.parent)}}const Dt=new I1;function gl(s,t){let e=Jr(s,t);const{a:n,l:i}=di(s,t);return E1(n,i)&&(e=Math.max(e,vn)),Math.abs(s-Dt.pos.x)<12&&Math.abs(t-Dt.pos.z)<12&&Dt.onDeck(s,t)&&(e=Math.max(e,Dt.deckY)),e}function D1(s,t){const{a:e,l:n}=di(s,t);return Math.abs(e-_e)<Rn+4&&Math.abs(n)>Ei-3&&Math.abs(n)<Pn+22?n<0?-1:1:0}const Wu=s=>Ke(_e,s*(Ei+1));function N1(){const s=new Kt,t=new yt,e=(d,p)=>{const v=he.getPointAt(d),g=he.getPointAt(p),m=Math.hypot(g.x-v.x,g.z-v.z),_=Math.atan2(g.x-v.x,g.z-v.z),E=Math.atan2(g.y-v.y,m),M=(v.x+g.x)/2,T=(v.y+g.y)/2,w=(v.z+g.z)/2,x=(S,P,A,N,U,D)=>{const L=new $e(S,P,A).translate(U,D,0).rotateX(-E).rotateY(_);t.add(L,N,M,T,w)};x(Tr*2,.7,m+.08,"#3a3f48",0,-.4),x(Tr*2+.4,.3,m+.08,"#c8553d",0,-.85);for(const S of[-1,1])x(.45,.55,m+.08,"#d9d2c6",S*(Tr-.25),.27),x(.14,.14,m+.08,"#c8553d",S*(Tr-.2),1),x(.08,.5,.08,"#c8553d",S*(Tr-.2),.75);x(.12,.02,m*.5,"#efe3cf",0,.01)},n=.0018;for(let d=Cn.ua;d<Cn.ub;d+=n)e(d,Math.min(Cn.ub,d+n+2e-4));const i=[];for(let d=Cn.ua;d<Cn.ub;d+=5e-4){const p=he.getPointAt(d),v=Math.abs(di(p.x,p.z).l);if(i.length===0&&v<Zi+2&&i.push(d),i.length===1&&d>i[0]+.01&&v>Zi+2){i.push(d);break}}const r=fo.y+15,a=[],o=new yt;for(const d of i){const p=he.getPointAt(d),v=he.getTangentAt(d),g=v.z,m=-v.x,_=Math.hypot(g,m),E=g/_,M=m/_;for(const w of[-1,1])t.box(1.3,r+7,1.3,"#c8553d",p.x+E*w*6.6,-7,p.z+M*w*6.6),o.ball(.3,"#ff6a5a",p.x+E*w*6.6,r+.4,p.z+M*w*6.6);const T=(w,x)=>t.add(new $e(14.5,x,1.1).rotateY(Math.atan2(E,M)-Math.PI/2),"#c8553d",p.x,w,p.z);T(p.y-1.4,1.1),T(r-5,1.2),T(r-.6,1.4),a.push({x:p.x,z:p.z,px:E,pz:M})}if(a.length===2)for(const d of[-1,1]){const p={x:a[0].x+a[0].px*d*6.6,z:a[0].z+a[0].pz*d*6.6},v={x:a[1].x+a[1].px*d*6.6,z:a[1].z+a[1].pz*d*6.6},g=22;let m=null;for(let _=0;_<=g;_++){const E=_/g,M=p.x+(v.x-p.x)*E,T=p.z+(v.z-p.z)*E,w=r-40*E*(1-E);if(m){const P=Math.hypot(M-m.x,w-m.y,T-m.z),A=new $e(.16,.16,P).rotateX(-Math.atan2(w-m.y,Math.hypot(M-m.x,T-m.z))).rotateY(Math.atan2(M-m.x,T-m.z));t.add(A,"#efe3cf",(M+m.x)/2,(w+m.y)/2,(T+m.z)/2)}const x=Jr(M-a[0].px*d*1.6,T-a[0].pz*d*1.6),S=Number.isFinite(x)?x:fo.y;_>0&&_<g&&w-S>1.3&&t.box(.06,w-S-1,.06,"#efe3cf",M,S+1,T),_%2===0&&o.ball(.18,"#ffd9a0",M,w+.2,T),m={x:M,y:w,z:T}}}const l=Math.atan2($i.x,$i.z);for(const d of[-1,1]){const p=Ke(_e,d*(Pn+1.5)),v=Ke(_e,d*Ei),g=Pn+1.5-Ei;t.add(new $e(Rn*2,.4,g).rotateY(l),"#9a7656",(p.x+v.x)/2,vn-.4,(p.z+v.z)/2);for(let U=.5;U<g;U+=1.1){const D=Ke(_e-Rn,d*(Pn+1.5-U)),L=Ke(_e+Rn,d*(Pn+1.5-U));t.add(new $e(.05,.02,Rn*2-.2).rotateY(l+Math.PI/2),"#7a5b42",(D.x+L.x)/2,vn+.001,(D.z+L.z)/2)}for(let U=1;U<g;U+=2.5)for(const D of[-1,1]){const L=Ke(_e+D*(Rn-.3),d*(Pn-U));t.cyl(.2,.2,9.2,"#6e5340",L.x,-8,L.z,8)}for(const U of[-1,1]){const D=Ke(_e+U*(Rn+.1),d*(Ei+.4));t.cyl(.35,.35,1.4,"#161a24",D.x,vn-1.2,D.z,12)}const m=Ke(_e+Rn+2.2,d*(Pn+3)),_=xl(m.x,m.z);t.box(2.2,2.4,2,"#f4efe6",m.x,_,m.z,{ry:l}).box(2.5,.25,2.3,"#174f5a",m.x,_+2.4,m.z,{ry:l});const E=Ke(_e+Rn+1.08,d*(Pn+3));t.box(.06,.8,1.2,"#2a4a5e",E.x,_+1.1,E.z,{ry:l}),o.box(.05,.6,1,"#ffcf7a",E.x,_+1.2,E.z,{ry:l});const M=gs(d===Qr?"ESKİŞEHİR İSKELESİ":"ANKARA İSKELESİ");M.position.set(m.x,_+4,m.z),s.add(M);const T=Ke(_e-Rn-2.6,d*(Pn+3.5)),w=xl(T.x,T.z);t.box(1.4,.9,.7,"#9a7656",T.x,w,T.z,{ry:l}).cyl(.22,.26,.6,"#c9a24a",T.x,w+.9,T.z,12).cone(.18,.2,"#c9a24a",T.x,w+1.5,T.z,12),t.cyl(.04,.04,2.6,"#efe3cf",T.x,w,T.z+1.1,6).cone(1.5,.6,"#c8553d",T.x,w+2.5,T.z+1.1,12);for(const U of[-1,1]){const D=Ke(_e-Rn-2.6+U*1.1,d*(Pn+2.2));t.cyl(.2,.2,.45,"#174f5a",D.x,xl(D.x,D.z),D.z,10)}for(const U of[-1,1]){const D=Ke(_e+U*(Rn-.3),d*(Ei+1.4));t.cyl(.1,.13,4.6,"#20232b",D.x,vn,D.z,8),o.ball(.36,"#ffcf7a",D.x,vn+4.8,D.z)}const x=new Kt,S=new yt,P=Ke(_e+Rn-.4,d*(Ei+2.6));S.box(.3,1.1,.3,"#f4efe6",0,0,0);const A=new Kt,N=new yt;for(let U=0;U<6;U++)N.box(.12,.12,.9,U%2?"#ffffff":"#d52b1e",0,-.06,-.45-U*.9);A.add(N.mesh()),A.position.y=1,x.add(S.mesh(),A),x.position.set(P.x,vn,P.z),x.rotation.y=Math.atan2(Ki.x,Ki.z),x.userData={arm:A,side:d,k:0},s.add(x)}for(const d of ed){const p=d.points[0],v=d.points[1],g=Math.atan2(v.x-p.x,v.z-p.z),m=p.x-Math.cos(g)*(oi+1.4),_=p.z+Math.sin(g)*(oi+1.4),E=gs((d.side<0,"⬇ VAPUR İSKELESİ"));E.position.set(p.x,p.y+5.2,p.z),E.scale.multiplyScalar(1.35),s.add(E),t.cyl(.12,.12,4.4,"#20232b",m,p.y,_,8);for(let M=1;M<d.points.length-1;M++){const T=d.points[M],w=d.points[M+1],x=Math.atan2(w.x-T.x,w.z-T.z);for(const S of[-1,1]){const P=T.x+Math.cos(x)*S*(oi+.8),A=T.z-Math.sin(x)*S*(oi+.8);t.cyl(.08,.1,3.4,"#20232b",P,T.y,A,8),o.ball(.24,"#ffcf7a",P,T.y+3.5,A)}}}const c=t.mesh();c.receiveShadow=!0,s.add(c,o.neon(2.4));const h=new yt,f=he.getPointAt((Cn.ua+Cn.ub)/2),u=gs("BOĞAZ KÖPRÜSÜ");u.position.set(f.x,r+2.5,f.z),u.scale.multiplyScalar(1.5),s.add(u);for(const[d,p]of[[Cn.ua-.004,"ESKİŞEHİR"],[Cn.ub+.003,"ANKARA"]]){const v=he.getPointAt(d),g=he.getTangentAt(d),m=g.z,_=-g.x,E=Math.hypot(m,_);for(const T of[-1,1])h.box(.5,8.6,.5,"#20232b",v.x+m/E*T*6.4,v.y-.5,v.z+_/E*T*6.4);h.add(new $e(13.4,.5,.5).rotateY(Math.atan2(m,_)-Math.PI/2),"#20232b",v.x,v.y+7.8,v.z);const M=gs(p);M.position.set(v.x,v.y+9.4,v.z),M.scale.multiplyScalar(1.4),s.add(M)}return s.add(h.mesh()),s.add(Dt.root,Dt.extras()),s}function U1(s,t){s.children.forEach(e=>{const n=e.userData;if(!n.arm)return;const i=!Dt.at(n.side);n.k=(n.k??0)+((i?1:0)-(n.k??0))*Math.min(1,t*3),n.arm.rotation.x=(1-n.k)*1.35})}const xl=(s,t)=>Math.max(vn,de(s,t)),we=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n)),Ar=s=>Math.atan2(Math.sin(s),Math.cos(s)),vl=.55,z1=new C(0,1,0),mn=matchMedia("(prefers-reduced-motion: reduce)").matches,Va=["#e07a5f","#81b29a","#f2cc8f","#9a8fc4","#e07a5f","#81b29a","#f2cc8f"],Xu=[[1.2,2.3,-9,9],[4.6,1.3,7.5,-1],[-3,15,-17,8],[-4.4,1.1,-5.5,5],[.5,1.7,10,-3],[3,13,16,-4],[-1,3,-10,10]];class F1{constructor(t){this.canvas=t;const e=wt().touch;this.renderer=new d_({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=mo,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Dr,this.ratio=Math.min(devicePixelRatio,1.5),this.scene.fog=this.fog,this.composer=new __(this.renderer,new bn(4,4,{type:ln,samples:e?2:4})),this.bloom=new rr(new tt(256,256),.5,.5,1),this.composer.addPass(new y_(this.scene,this.camera)),this.composer.addPass(this.bloom),this.composer.addPass(new M_),this.pmrem=new $r(this.renderer),this.envScene.add(this.envSky);const n=Q_(e);this.solids=n.solids,this.scene.add(this.sky,M1(),Y_(),n.group,...i1(e),...s1());const i=this.key.shadow.camera;i.left=i.bottom=-58,i.right=i.top=58,i.near=5,i.far=300,this.key.castShadow=!0,this.key.shadow.mapSize.setScalar(e?1024:2048),this.key.shadow.normalBias=.1,this.key.shadow.bias=-6e-4,this.scene.add(this.key,this.key.target,this.fill,this.hemi),this.head.position.set(0,.6,2.2),this.head.target.position.set(0,-.6,14),this.car.body.add(this.head,this.head.target),this.placeStations(),this.placeRamp(),this.placeTraffic(e),this.people=new _1(this.scene,e),this.driver.pose="drive",this.driver.root.scale.setScalar(Wi.scale),this.driver.root.position.set(Wi.x,Wi.y,Wi.z),this.car.body.add(this.driver.root),this.car.root.scale.setScalar(1.2),this.scene.add(this.car.root),this.camera.add(this.title.mesh),this.scene.add(this.camera),this.dog.root.scale.setScalar(.85),this.scene.add(this.dog.root,this.beacon),this.placeBoats(),this.scene.add(this.strait,this.walker.root),this.walker.root.visible=!1,this.setStage(),this.applyMood(1),this.bakeEnv(),this.games=new f1({pos:this.pos,vel:this.vel,scene:this.scene,sound:this.sound,speed:()=>Math.hypot(this.vel.x,this.vel.z),heading:()=>this.heading,auto:()=>!!this.auto,place:(r,a,o)=>this.placeAt(r,a,o),shake:r=>this.shakeP=Math.max(this.shakeP,mn?0:r),setNight:r=>this.setNight(r),team:()=>this.people.team}),this.input=new d1(t),this.input.onPress=r=>this.press(r),this.input.onStick=r=>this.onStick(r),this.timer.connect(document),addEventListener("resize",this.resize),addEventListener("pointermove",this.point),this.resize(),this.advance(.016),this.renderer.compile(this.scene,this.camera),this.renderer.setAnimationLoop(this.frame),ud(async()=>{const{Physics:r}=await import("./physics-Bg6UADUi.js");return{Physics:r}},__vite__mapDeps([0,1,2]),import.meta.url).then(({Physics:r})=>r.create(this.scene)).then(r=>{this.physics=r,this.games.attach(r)}).catch(r=>console.error("Fizik motoru yüklenemedi",r)),wt().phase==="loading"&&re({phase:"intro"})}renderer;composer;bloom;scene=new Th;camera=new Hn(46,1,.3,2400);key=new Jh("#fff",3);fill=new Jh("#fff",1);hemi=new r0("#fff","#000",1);head=new o0("#ffdfae",0,60,.5,.7,1.2);fog=new Rc("#fff",60,620);sky=Uu();envSky=Uu();envScene=new Th;pmrem;env;envT=0;mood=0;car=Yf();driver=new Xi(jr.summit);people;traffic=[];trafficMesh=[];solids=[];input;sound=new b_;physics;timer=new Df;time=0;running=!0;pos=new C;vel=new C;heading=0;yawVel=0;steerV=0;roll=0;tilt={x:0,z:0};vy=0;grounded=!0;camYaw=0;camPos=new C;camLook=new C;camDist=12;stage={center:new C,look:new C,right:new C};introT=0;title=new y1;dog=new b1;dogStill=0;mode="car";walker=new Xi(jr.summit);waterWarn=-9;strait=N1();ankara=!1;straitHint=!1;beacon=new Zt(new Li(1.6,2.6,60,24,1,!0).translate(0,30,0),new We({color:"#ffd27a",transparent:!0,opacity:.13,blending:js,depthWrite:!1,side:en}));settle=0;pointer={x:0,y:0,sx:0,sy:0};boats=[];snap=!0;auto=null;closeup=null;closeT=0;spins=[];flag;rampAt=ye(uo,0);pulseT=9;games;shakeP=0;onRamp=!1;uiT=0;wallDown=!1;slow=0;frames=0;before;locked=!1;ratio;onStick=()=>{};setStage(){const t=ye(.008,0),e=this.stage;e.look.set(.955,0,.05).normalize(),e.right.set(-e.look.z,0,e.look.x),e.center.set(t.x,de(t.x,t.z),t.z);const n=Math.atan2(-e.look.x,-e.look.z);this.pose(mn?6:0,mn);const i=t.x+e.look.x*7.6,r=t.z+e.look.z*7.6;this.pos.set(i,de(i,r)+vl,r),this.heading=this.camYaw=n+1.05}pose(t,e){const n=this.stage;this.people.portrait(t,e,n.center,n.look,n.right,Math.atan2(-n.look.x,-n.look.z),innerWidth<innerHeight?.5:1),on.uPulse.value.set(n.center.x,n.center.z,0,1),this.pulseT=0,re({year:{i:t,done:e}})}pick(t){this.introT=Math.max(this.introT,20),this.pose(t,!0)}point=t=>{this.pointer.x=t.pointerType==="touch"?0:t.clientX/innerWidth-.5,this.pointer.y=t.pointerType==="touch"?0:t.clientY/innerHeight-.5};placeBoats(){for(const[t,e,n]of[[262,66,1.5],[300,176,2],[345,95,1.7],[240,196,1.2],[390,215,2.2],[215,-40,1.4]]){const i=new yt().add(new yt().caps(1.1,5.6,"#fff4ea",0,0,0,{rx:Math.PI/2}).geometry().scale(1,.55,1),"",0,.3,0).box(1.3,.7,2.2,"#5b2a4a",0,.7,-.6).cyl(.07,.1,9.5,"#2a1630",0,.6,.6,6).box(.08,.08,3.6,"#2a1630",0,1.8,-1.2),r=new yt().add(new Xe().setAttribute("position",new ge([0,2,.4,0,9.6,.4,0,2,-2.9,0,2,.8,0,8.6,.8,0,1.6,3.4],3)).setAttribute("normal",new ge(Array(6).fill([1,0,0]).flat(),3)),"#ffe3cf",0,0,0).geometry(),a=new Kt;a.add(i.mesh(),new Zt(r,new Ln({vertexColors:!0,side:en,roughness:.9}))),a.position.set(t,0,e),a.rotation.y=t*.7,a.scale.setScalar(n),this.scene.add(a),this.boats.push(a)}}placeStations(){Hi.forEach((t,e)=>{const n=ds.find(d=>d.id===t.id),{group:i,spin:r}=g1(t.id);i.position.set(t.x,de(t.x,t.z),t.z),i.rotation.y=t.face,i.add(new yt().torus(t.id==="summit"?6.15:7.15,.1,Va[e],0,.44,0,{rx:Math.PI/2}).neon(3)),this.scene.add(i),this.spins.push(...r),this.flag??=i.getObjectByName("flag");const a=ye(Math.max(.02,t.u-(t.id==="summit"?40:26)/Jn),0),o=de(a.x,a.z),l=new Kt;l.position.set(a.x,o,a.z),l.rotation.y=a.dir+Math.PI;const c=new yt().box(14.8,.35,.6,wr,0,6.6,0).box(14.8,.35,.6,wr,0,10.6,0).box(14.2,4,.2,"#160821",0,6.7,0);for(const d of[-7.2,7.2])c.box(.5,11,.7,wr,d,-.3,0);l.add(c.mesh(),new yt().box(14.2,.1,.1,Va[e],0,6.5,.32).box(14.2,.1,.1,Va[e],0,11,.32).neon(3.2));const h=C_([[`${n.year} ${n.short.tr.toLocaleUpperCase("tr")}`,150]],Va[e]),f=h.geometry.parameters.height,u=Math.min(13.4,3.4/f);h.scale.setScalar(u),h.position.set(0,8.78,.25),l.add(h),this.scene.add(l)});for(const t of ho){const e=R_(_l.find(i=>i.id===t.id));e.position.set(t.x,de(t.x,t.z),t.z);const n=Math.sin(t.face-t.dir)<0?1:-1;e.rotation.y=t.face+n*-.5,this.scene.add(e)}}placeRamp(){const t=this.rampAt,e=new yt,n=new yt,i=-Math.atan2(2.6,9);e.box(7,.25,9.2,"#2b1a3d",0,1.05,0,{rx:i}).box(.3,2.3,.3,wr,-3,0,3.9).box(.3,2.3,.3,wr,3,0,3.9);for(let a=0;a<3;a++)for(const o of[-1,1])n.box(2.1,.06,.4,"#e07a5f",o*.75,.62+a*.72,-2.2+a*2.5,{rx:i,ry:o*.6});for(const a of[-1,1])n.box(.12,.14,9.2,"#7fc4c8",a*3.5,1.25,0,{rx:i});const r=new Kt;r.add(e.mesh(),n.neon(2.6)),r.position.set(t.x,de(t.x,t.z),t.z),r.rotation.y=t.dir,this.scene.add(r)}placeTraffic(t){const e=t?6:12,n=["#e63e62","#23b5c9","#f4efe9","#8a86c4"];for(let i=0;i<e;i++)this.traffic.push({u:.36+i/e*.6,v:(i%2?1:-1)*(9+i%3*2),off:i%2?2.9:-2.9,kind:i%n.length,x:0,z:0});n.forEach((i,r)=>{const a=this.traffic.filter(h=>h.kind===r).length,o=new ci(U_(i).geometry(),_s,a),l=z_().neon(3.4),c=new ci(l.geometry,l.material,a);o.castShadow=!0,o.frustumCulled=c.frustumCulled=!1,this.scene.add(o,c),this.trafficMesh.push(o,c)})}drivers(t){const e=new ae,n=new On,i=[0,0,0,0];for(const r of this.traffic){r.u+=r.v*t/Jn,r.u>.97&&(r.u=.35),r.u<.35&&(r.u=.97);const a=ye(r.u,r.off);r.x=a.x,r.z=a.z;const o=1.15*Vn(0,.006,Math.min(r.u-.35,.97-r.u))*(this.auto||wt().tour?Vn(9,22,Math.hypot(r.x-this.pos.x,r.z-this.pos.z)):1);e.compose(new C(a.x,de(a.x,a.z)+.6,a.z),n.setFromAxisAngle(z1,a.dir+(r.v<0?Math.PI:0)),new C(o,o,o));const l=i[r.kind]++;this.trafficMesh[r.kind*2].setMatrixAt(l,e),this.trafficMesh[r.kind*2+1].setMatrixAt(l,e)}this.trafficMesh.forEach(r=>r.instanceMatrix.needsUpdate=!0)}ground(t,e){const n=Math.max(de(t,e),.05,gl(t,e)),i=this.rampAt,r=t-i.x,a=e-i.z,o=Math.sin(i.dir),l=Math.cos(i.dir),c=r*o+a*l,h=r*l-a*o;return Math.abs(h)<3.7&&c>-4.6&&c<4.6?Math.max(n,de(i.x,i.z)+(c+4.6)/9.2*2.6):n}applyMood(t){const e=wt().night?1:0,n=this.mood;if(this.mood=t>=1||Math.abs(e-this.mood)<.004?e:we(this.mood,e,2.2,t),n===this.mood&&t<1)return;const[i,r]=sd,a=this.mood,o=(h,f)=>f.set(i[h]).lerp(new Lt(r[h]),a),l=h=>i[h]+(r[h]-i[h])*a,c=Br;o("low",c.uLow.value),o("mid",c.uMid.value),o("top",c.uTop.value),o("sun",c.uSunCol.value),c.uDisc.value=l("disc"),c.uStars.value=l("stars"),o("key",this.key.color),o("fill",this.fill.color),o("hemiSky",this.hemi.color),o("hemiGround",this.hemi.groundColor),this.key.intensity=l("keyPower"),this.fill.intensity=l("fillPower"),this.hemi.intensity=l("hemi"),this.renderer.toneMappingExposure=l("exposure"),this.fog.color.copy(c.uLow.value).lerp(c.uMid.value,.45),on.uNight.value=a,this.head.intensity=a*90,this.bloom.strength=.14+a*.05,this.envT=.3}bakeEnv(){const t=this.env;this.env=this.pmrem.fromScene(this.envScene,.02,.1,2400),this.scene.environment=this.env.texture,this.scene.environmentIntensity=.75,t?.dispose()}enter(){if(wt().phase!=="intro")return!1;ch(),this.title.mesh.visible=!1,Br.uR.value=.165,this.bloom.strength=.26+this.mood*.08,this.people.toStations();const t=ye(.008,0);return this.placeAt(t.x,t.z,t.dir),this.camera.clearViewOffset(),re({phase:"drive"}),this.canvas.focus(),!0}start(){this.enter()}tour(){this.enter(),this.toCar(),this.games.stop(),re({menu:!1,moved:!0,toast:null,big:null}),this.leg(0)}leg(t){if(t>=ds.length)return this.endTour();this.closeup=null,this.snap=!0,re({tour:{i:t,stop:!1},poi:null});const e=ds[t].id,n=this.stopAt(e),i=t===0?.008:yi(this.pos.x,this.pos.z).u,r=he.getPointAt(i);this.auto={u:i,target:n,v:14,off:new C(this.pos.x-r.x,0,this.pos.z-r.z),quick:!0,then:e}}next(){const t=wt().tour;if(!t)return;if(t.stop)return this.leg(t.i+1);const e=ye(this.stopAt(ds[t.i].id),0);ch(),this.placeAt(e.x,e.z,e.dir),this.arrive(ds[t.i].id)}endTour(){wt().tour&&(this.auto=null,this.closeup=null,this.snap=!0,re({tour:null}),Be("Direksiyon sende","You have the wheel"),this.canvas.focus())}stopAt(t){return t==="summit"?.971:Hi.find(e=>e.id===t).u-9.5/Jn}arrive(t){this.closeup=t,this.closeT=0,this.snap=!0,wt().visited.includes(t)||this.visit(t);const e=wt().tour;e&&re({tour:{...e,stop:!0}})}placeAt(t,e,n){this.toCar(!0),this.pos.set(t,this.ground(t,e)+vl,e),this.vel.set(0,0,0),this.vy=this.yawVel=0,this.heading=this.camYaw=n,this.auto=null,this.closeup=null,this.onRamp=!1,this.input&&(this.input.orbit.yaw=this.input.orbit.pitch=0),this.snap=!0}play(t){if(this.enter(),re({menu:!1,poi:null,moved:!0,tour:null}),t==="simit")return this.toPier();this.games.start(t),this.canvas.focus()}toPier(){this.toCar(!0);const t=Dt.moving?Qr:Dt.side,e=Wu(t),n=Wu(t),i=di(e.x,e.z),r=Ke(i.a,i.l+t*9);this.placeAt(r.x,r.z,Math.atan2(n.x-r.x,n.z-r.z)),Be("Rampadan vapura çık, E ile kaldır. Yolda martılara boşlukla simit at","Drive up the ramp, press E to cast off. Toss simits to the gulls with space"),this.canvas.focus()}quit(){wt().run?.id==="simit"&&re({run:null}),this.games.stop(),this.canvas.focus()}photo(){this.composer.render();const t=this.renderer.domElement,e=t.width,n=t.height,i=document.createElement("canvas");i.width=e,i.height=n;const r=i.getContext("2d");r.drawImage(t,0,0);const a=Math.max(1,e/1400),o=26*a,l=r.createLinearGradient(0,n-150*a,0,n);l.addColorStop(0,"rgba(22,26,36,0)"),l.addColorStop(1,"rgba(22,26,36,.72)"),r.fillStyle=l,r.fillRect(0,n-150*a,e,150*a),r.fillStyle="#fbf7f1",r.font=`800 ${34*a}px Unbounded, system-ui, sans-serif`,r.fillText("Erhan Külekci",o,n-o-30*a),r.font=`500 ${18*a}px system-ui, sans-serif`,r.fillStyle="#f5b83d",r.fillText("Yedi durak, yedi Erhan · erhankulekci.github.io",o,n-o),this.sound.note(1800,0,.05,.08,600),this.sound.note(900,.07,.08,.06,300),i.toBlob(c=>{if(!c)return;const h=document.createElement("a");h.href=URL.createObjectURL(c),h.download="yedi-erhan.png",h.click(),setTimeout(()=>URL.revokeObjectURL(h.href),4e3)},"image/png"),Be("Hatıra fotoğrafı indirildi","Souvenir photo saved")}setRadio(t){this.sound.setStation(t),re({radio:t})}setNight(t){wt().night!==t&&(re({night:t}),this.sound.note(t?660:330,0,.6,.14,t?330:660))}goTo(t){this.enter(),this.toCar(),this.games.stop(),this.closeup=null;const e=yi(this.pos.x,this.pos.z),n=this.stopAt(t);if(re({moved:!0,tour:null,poi:null}),this.canvas.focus(),mn){const r=ye(n,0);return this.placeAt(r.x,r.z,r.dir),this.arrive(t)}const i=he.getPointAt(e.u);this.auto={u:e.u,target:n,v:0,off:new C(this.pos.x-i.x,0,this.pos.z-i.z),quick:Math.abs(n-e.u)>.1,then:t}}profile(){const e=Array.from({length:161},(i,r)=>he.getPointAt(r/160).y),n=Math.max(...e);return{points:e.map((i,r)=>[r/160,i/n]),stops:Hi.map(i=>i.u)}}pulse(){if(wt().tour)return this.next();if(!(wt().phase!=="drive"||this.games.locked||this.games.shoot()||this.games.lift())){if(Dt.sailing&&Dt.onDeck(this.pos.x,this.pos.z)){const t=this.pos.clone();t.y+=this.mode==="foot"?1.6:1.4,Dt.throwSimit(t,this.aimYaw,this.time)&&this.sound.note(420,0,.12,.08,620);return}if(this.mode==="foot"){this.grounded&&(this.vy=7.5,this.grounded=!1,this.sound.note(300,0,.15,.1,520));return}this.pulseT<1.1||(this.games.pulse(),this.pulseT=0,on.uPulse.value.set(this.pos.x,this.pos.z,0,1),this.physics?.pulse(this.pos.x,this.pos.y,this.pos.z,15),this.sound.horn(),this.sound.note(330,.22,.09,.22,170),this.sound.note(310,.4,.11,.22,150),re({moved:!0}))}}setSound(t){this.sound.toggle(t),re({sound:t})}setRunning(t){t!==this.running&&(this.running=t,this.input.keys.clear(),this.renderer.setAnimationLoop(t?this.frame:null))}press(t){if(!wt().cv&&(t==="Enter"&&wt().phase==="intro"&&this.tour(),wt().phase==="drive")){if(wt().tour&&t==="Escape")return this.endTour();t==="Space"&&this.pulse(),t==="KeyE"&&!wt().tour&&this.toggleRide(),t==="KeyB"&&this.setNight(!wt().night),t==="KeyG"&&!wt().tour&&re({menu:!wt().menu}),t==="KeyR"&&wt().sound&&this.setRadio((wt().radio+1)%3),t==="Escape"&&(wt().menu?re({menu:!1}):this.quit()),t==="KeyM"&&this.setSound(!wt().sound),t==="KeyP"&&wt().phase==="drive"&&this.photo()}}resize=()=>{const t=innerWidth,e=innerHeight;this.renderer.setPixelRatio(this.ratio),this.renderer.setSize(t,e,!1),this.composer.setPixelRatio(this.ratio),this.composer.setSize(t,e),this.bloom.setSize(t*this.ratio/2,e*this.ratio/2),this.camera.aspect=t/e,this.camera.updateProjectionMatrix()};frame=t=>{this.timer.update(t);const e=this.timer.getDelta();this.advance(Math.min(e,.05)),this.adapt(e),this.composer.render()};adapt(t){if(!(document.hidden||t>.25||this.locked)&&(this.slow=we(this.slow,t,1.2,t),!(++this.frames<150))){if(this.frames=0,this.before&&this.slow>this.before.slow*.88)this.ratio=this.before.ratio,this.locked=!0;else if(this.slow>1/42&&this.ratio>.8)this.before={slow:this.slow,ratio:this.ratio},this.ratio=Math.max(.8,this.ratio*.75);else return;this.resize()}}advance(t){this.time+=t;const e=t,n=wt().phase==="drive";t*=this.games.timeScale,this.games.update(t,n),this.drivers(t),n?this.drive(t):this.lean(t,0,0),this.animate(t),this.applyMood(e),this.envT>0&&(this.envT-=e)<=0&&this.bakeEnv(),this.physics?.step(t,this.mode==="car"?this.pos:this.car.root.position,this.car.root.quaternion),n?(this.discover(t),this.closeup?this.closeCamera(e):wt().tour?this.tourCamera(e):this.follow(e)):this.introCamera(e),this.people.update(e,this.time,this.camera.position,this.pos,this.heading,n,this.closeup??wt().poi);const i=n?this.pos:this.stage.center,r=116/this.key.shadow.mapSize.x;this.key.target.position.set(Math.round(i.x/r)*r,i.y,Math.round(i.z/r)*r),this.key.position.copy(this.key.target.position).add(new C(-88,74,-30)),this.fill.position.set(60,40,80),this.sky.position.copy(this.camera.position),on.uTime.value=this.time,on.uRover.value.copy(this.pos)}drive(t){let e=this.input.throttle,n=this.input.steer;const i=this.input.stick;let r=this.input.boost;if(i.active){const m=Math.hypot(i.x,i.y),_=Ar(this.camYaw+Math.atan2(-i.x,i.y)-this.heading),E=Math.abs(_)>2.5&&m>.3;e=E?-m:m*(Math.abs(_)>1.4?.5:1),n=E?0:Math.max(-1,Math.min(1,_*1.6)),r=m>.97&&Math.abs(_)<.3}if((this.games.locked||wt().tour)&&(e=n=0),Dt.moving&&this.mode==="car"&&Dt.onDeck(this.pos.x,this.pos.z)){this.vel.set(0,0,0),this.yawVel=0,this.steerV=we(this.steerV,0,6,t),this.vertical(t),this.lean(t,0,0);return}if((e||n)&&(this.auto=null,this.closeup&&(this.closeup=null,this.snap=!0),wt().moved||re({moved:!0})),this.steerV=we(this.steerV,n,8,t),this.mode==="foot")return this.walk(t,e,n,r);if(this.auto)return this.autopilot(t);const a=Math.sin(this.heading),o=Math.cos(this.heading);let l=this.vel.x*a+this.vel.z*o,c=this.vel.x*o-this.vel.z*a;const h=e<0?11:r?40:23;e?l=we(l,e*h,l*e<0?4:r?1.5:1.7,t):l=we(l,0,this.grounded?Dt.onDeck(this.pos.x,this.pos.z)?7:1.3:.2,t),c=we(c,0,this.grounded?r&&Math.abs(n)>.5?2.1:4.2:.5,t);const f=Math.min(1,Math.abs(l)/6);this.yawVel=we(this.yawVel,n*(l<-.5?-1:1)*f*2.15,7,t),this.heading+=this.yawVel*t,this.vel.x=a*l+o*c,this.vel.z=o*l-a*c;const u=this.pos.x,d=this.pos.z;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,this.onBridge&&this.rail(this.vel,1);const p=Dt.clamp(this.pos.x,this.pos.z,1.1);p&&Dt.onDeck(u,d)&&(this.pos.x=p.x,this.pos.z=p.z,this.vel.multiplyScalar(.2)),this.carBlocked(this.pos.x,this.pos.z)&&(this.pos.x=u,this.pos.z=d,this.vel.multiplyScalar(-.25),this.time-this.waterWarn>6&&(this.waterWarn=this.time,Be("Araba yüzmez: köprüden geç ya da iskeleden vapura bin","Cars don’t swim: take the bridge or the ferry"))),this.collide(),this.games.block(this.pos,this.vel);const v=Math.hypot(this.pos.x,this.pos.z);v>178&&(this.pos.x*=178/v,this.pos.z*=178/v),this.vertical(t),this.lean(t,e*(r?1.6:1),l);const g=Jr(this.pos.x,this.pos.z);this.onBridge=g>-1/0&&this.pos.y>g-1,!Dt.onDeck(this.pos.x,this.pos.z)&&(this.pos.y<-.2||this.carBlocked(this.pos.x,this.pos.z)&&Math.hypot(this.vel.x,this.vel.z)<2)&&this.rescue()}onBridge=!1;scrape=0;rail(t,e){const n=G_(this.pos.x,this.pos.z);if(!n)return;this.pos.x=n.x,this.pos.z=n.z;const i=t.x*n.nx+t.z*n.nz;i>0&&(t.x-=n.nx*i*(1+.3*e),t.z-=n.nz*i*(1+.3*e));const r=Math.hypot(t.x,t.z);e&&i>1.5&&this.time-this.scrape>.25&&(this.scrape=this.time,this.sound.note(140+Math.random()*60,0,.18,Math.min(.2,i*.02),90),this.games.burst(this.pos.x+n.nx*1.2,this.pos.y+.6,this.pos.z+n.nz*1.2),this.vel.multiplyScalar(r>12?.9:1))}rescue(){const t=yi(this.pos.x,this.pos.z),e=t.u>Cn.ua-.01&&t.u<Cn.ub+.01?Cn.ua-.012:t.u,n=he.getPointAt(e),i=he.getTangentAt(e);this.placeAt(n.x,n.z,Math.atan2(i.x,i.z)),Be("Kurtarma ekibi seni yola geri koydu","The tow truck put you back on the road")}autopilot(t){const e=this.auto,n=(e.target-e.u)*Jn,i=Math.sign(n)*Math.min(e.quick?46:28,Math.abs(n)*1.4+.5);e.v=we(e.v,i,2,t),e.u=Math.min(.999,Math.max(.001,e.u+e.v*t/Jn)),e.off.multiplyScalar(Math.exp(-2.2*t));const r=he.getPointAt(e.u),a=he.getTangentAt(e.u),o=this.pos.x,l=this.pos.z;this.pos.x=r.x+e.off.x,this.pos.z=r.z+e.off.z,t>0&&this.vel.set((this.pos.x-o)/t,0,(this.pos.z-l)/t);const c=Math.atan2(a.x,a.z)+(e.v<-1?Math.PI:0),h=Ar(c-this.heading);this.yawVel=h*5,this.steerV=Math.max(-1,Math.min(1,h*2)),this.heading+=this.yawVel*Math.min(t,.05),this.vertical(t),this.lean(t,.4,Math.abs(e.v)),Math.abs(n)<.6&&(this.auto=null,this.vel.set(0,0,0),e.then&&this.arrive(e.then))}vertical(t){const e=this.rampAt,n=this.pos.x-e.x,i=this.pos.z-e.z,r=n*Math.sin(e.dir)+i*Math.cos(e.dir),a=n*Math.cos(e.dir)-i*Math.sin(e.dir),o=Math.abs(a)<3.7&&r>0&&r<4.6;if(this.onRamp&&!o&&r>=4.6&&Math.abs(a)<4.5){const h=Math.hypot(this.vel.x,this.vel.z);h>16&&!this.auto&&(this.vy=Math.max(this.vy,h*.36),this.pos.y+=.4,this.games.takeoff())}this.onRamp=o;const l=this.grounded,c=this.ground(this.pos.x,this.pos.z)+vl;this.pos.y>c+.3?(this.vy-=30*t,this.grounded=!1):(this.vy=we(this.vy,(c-this.pos.y)*18,22,t),this.grounded=!0,l||this.games.land()),this.pos.y+=this.vy*t,this.pos.y<c-.1&&(this.vy=Math.min(16,Math.max(this.vy,(c-.1-this.pos.y)/Math.max(t,.008)*.6)),this.pos.y=c-.1)}lean(t,e,n){const i=Math.sin(this.heading),r=Math.cos(this.heading),a=1.6,o=(d,p)=>this.ground(this.pos.x+i*d+r*p,this.pos.z+r*d-i*p),l=d=>Math.max(-.42,Math.min(.42,d)),c=this.grounded?l(-Math.atan2(o(a,0)-o(-a,0),a*2)):Math.max(-.3,Math.min(.35,-this.vy*.025)),h=this.grounded?l(Math.atan2(o(0,a)-o(0,-a),a*2)):0;this.tilt.x=we(this.tilt.x,c,13,t),this.tilt.z=we(this.tilt.z,h,11,t);const f=this.car.root,u=this.car.body.rotation;f.position.copy(this.pos),f.rotation.set(this.tilt.x,this.heading,this.tilt.z,"YXZ"),u.x=we(u.x,-e*.03,6,t),u.z=we(u.z,this.yawVel*Math.min(1,Math.abs(n)/20)*.045,6,t),this.roll+=n*t/.54,this.car.wheels.forEach(d=>d.rotation.x=this.roll),this.car.fronts.forEach(d=>d.rotation.y=this.steerV*.42),this.driver.lean=this.steerV,this.sound.engine(Math.abs(n))}collide(){const t=(e,n,i,r=1.35)=>{const a=this.pos.x-e,o=this.pos.z-n,l=Math.hypot(a,o);if(l>=i||l<.001)return!1;const c=a/l,h=o/l;this.pos.x=e+c*i,this.pos.z=n+h*i;const f=this.vel.x*c+this.vel.z*h;return f<0&&(this.vel.x-=c*f*r,this.vel.z-=h*f*r),f<-9};for(const e of Hi)t(e.x,e.z,e.id==="summit"?7.6:8.7);for(const e of ho)for(const n of[-3.4,3.4])t(e.x+Math.cos(e.face)*n,e.z-Math.sin(e.face)*n,2);for(const e of this.solids)Math.abs(e.x-this.pos.x)<9&&Math.abs(e.z-this.pos.z)<9&&t(e.x,e.z,e.r+1.3)&&(this.shakeP=mn?0:.4);for(const e of this.traffic)t(e.x,e.z,3.1,1.2)&&(this.shakeP=mn?0:.5,this.sound.note(90,0,.3,.3,45))}animate(t){const e=this.time;if(this.boats.forEach((n,i)=>{n.position.y=Math.sin(e*.9+i)*.14,n.rotation.z=Math.sin(e*.7+i*2)*.04}),this.driver.root.visible=wt().phase==="drive"&&this.closeup!=="summit"&&this.mode==="car",this.driver.update(t,e),this.walker.update(t,e),this.ferryTick(t),this.karabas(t),this.spins.forEach(n=>{n.name==="satellite"?(n.rotation.y=e*.4,n.position.y=10+Math.sin(e)*.35):n.rotation.z=e*.6}),this.flag){const n=this.flag.geometry.attributes.position;for(let i=0;i<n.count;i++)n.setZ(i,Math.sin(n.getX(i)*1.7-e*5)*.09*n.getX(i));n.needsUpdate=!0}this.physics?.letterMeshes.forEach(n=>n.visible=wt().phase==="drive"),this.pulseT+=t,on.uPulse.value.z=38*(1-Math.exp(-this.pulseT*2.6)),on.uPulse.value.w=1-Vn(.5,1.3,this.pulseT)}toCar(t=!1){if(this.mode!=="car"){if(!t){const e=this.car.root;this.pos.copy(e.position),this.heading=this.camYaw=e.rotation.y}this.mode="car",this.walker.root.visible=!1,this.vel.set(0,0,0),this.snap=!0,re({ride:"car",board:null})}}carBlocked(t,e){return de(t,e)<-1.4&&gl(t,e)<-.5}toggleRide(){if(wt().phase!=="drive"||this.auto||this.games.busy)return;const t=wt().board;if(!t)return;const e=Math.sin(this.heading),n=Math.cos(this.heading);if(t==="ferry"||t==="call")Dt.depart(t==="ferry")&&(t==="ferry"&&this.vel.set(0,0,0),re({board:null}));else if(t==="out"){let i=this.pos.x+n*2.6,r=this.pos.z-e*2.6;this.carBlocked(i,r)&&(i=this.pos.x-n*2.6,r=this.pos.z+e*2.6),this.carBlocked(i,r)&&(i=this.pos.x-e*4,r=this.pos.z-n*4),this.mode="foot",this.pos.set(i,this.ground(i,r),r),this.vel.set(0,0,0),this.walker.root.visible=!0,this.sound.note(520,0,.12,.08,380),re({ride:"foot"})}else t==="car"&&(this.toCar(),this.sound.note(380,0,.12,.08,520))}boardHint(){const t=wt();let e=null;if(!t.tour&&!this.auto&&!this.games.busy){const i=Math.hypot(this.vel.x,this.vel.z)<4,r=D1(this.pos.x,this.pos.z);if(Dt.onDeck(this.pos.x,this.pos.z)&&!Dt.moving&&i)e="ferry";else if(r&&!Dt.moving&&!Dt.at(r))e="call";else if(this.mode==="car")e=i?"out":null;else{const a=this.car.root.position;e=Math.hypot(a.x-this.pos.x,a.z-this.pos.z)<5?"car":null}}e!==t.board&&re({board:e}),!this.straitHint&&$c(this.pos.x,this.pos.z,30)&&(this.straitHint=!0,Be("Boğaz! Köprüden geç ya da sağdaki “Vapur iskelesi” tabelasından aşağı inip arabalı vapura bin","The strait! Take the bridge, or follow the “ferry pier” sign down to the car ferry"));const n=yi(this.pos.x,this.pos.z).u;!this.ankara&&n>Cn.ub+.004&&n<Cn.ub+.06&&(this.ankara=!0,Rr({tr:"ANKARA",en:"ANKARA"},{tr:"Eskişehir’den Ankara’ya geçtin. MedyaSoft hemen ileride",en:"From Eskişehir to Ankara. MedyaSoft is just ahead"}),this.sound.arrive())}ferryTick(t){const e=this.car.root.position,n=this.dog.root.position,i=Dt.onDeck(this.pos.x,this.pos.z)?Dt.toLocal(this.pos.x,this.pos.z):null,r=this.mode==="foot"&&Dt.onDeck(e.x,e.z)?Dt.toLocal(e.x,e.z):null,a=Dt.onDeck(n.x,n.z)?Dt.toLocal(n.x,n.z):null,o=Dt.yaw,l=Dt.phase;Dt.update(t,this.time);const c=Dt.yaw-o;if(l!=="docked"){if(i){const f=Dt.toWorld(i.x,i.z);this.pos.x=f.x,this.pos.z=f.z,this.heading+=c,this.camYaw+=c}if(r){const f=Dt.toWorld(r.x,r.z);e.x=f.x,e.z=f.z,this.car.root.rotation.y+=c}if(a){const f=Dt.toWorld(a.x,a.z);n.x=f.x,n.z=f.z}}U1(this.strait,t);const h=!!i;for(const f of Dt.events)if(f==="depart")if(this.sound.ship(),h){const u=W_(-Dt.side);Be(`Vapur kalkıyor: ${u.tr} yakasına, denizden bir tur atarak`,`Casting off for ${u.en}, the scenic way round`),setTimeout(()=>Dt.sailing&&Be("Martılar geldi! Boşluk ile simit at, havada kapsınlar","Gulls! Press space to toss them a simit"),3200),setTimeout(()=>Dt.sailing&&Be("Çaycı: “Çay söyleyeyim mi abi?” Üst güvertede ince belli bardaklar hazır","Tea guy: “Çay?” Tulip glasses are waiting on the upper deck"),12e3)}else Be("Vapur bu yakaya geliyor","The ferry is on its way");else if(f==="arrive")if(this.sound.ship(),h){const u=Dt.caught;re({run:null}),u>0&&this.games.best("simit",u,{tr:"YİĞİDO!",en:"YİĞİDO!"},{tr:`${u} martı simit kaptı`,en:`${u} gulls caught a simit`});const d=Dt.side===Qr;Be(d?"Eskişehir iskelesi. Yoldan yukarı çık":"Ankara iskelesi. Yoldan yukarı çık, MedyaSoft ileride",d?"Eskişehir pier. Drive up the lane":"Ankara pier. Drive up the lane, MedyaSoft is ahead")}else Be("Vapur yanaştı. Rampadan güverteye çık","The ferry has docked. Drive up the ramp");else f==="catch"?(this.sound.gull(),this.sound.found(Dt.caught)):f==="splash"?this.sound.note(220,0,.25,.08,90):f==="gull"?this.sound.gull():f==="dolphin"&&h&&(this.sound.note(900,0,.12,.05,1400),this.sound.note(1200,.14,.12,.05,1700),this.dolphinSeen||(this.dolphinSeen=!0,Be("Yunuslar! Vapura eşlik ediyorlar","Dolphins! They are racing the ferry")));if(h&&Dt.sailing){const f=`${Dt.caught}/${Dt.thrown}`;if(f!==this.simitUi){this.simitUi=f;const u=wt().touch;re({run:{id:"simit",text:u?{tr:"martı simit kaptı · Simit at’a dokun",en:"gulls fed · tap Toss"}:{tr:"martı simit kaptı · boşluk: at",en:"gulls fed · space: toss"},value:Dt.caught>=8?`${Dt.caught}✓`:`${Dt.caught}/8`,stars:Math.min(5,Math.floor(Dt.caught*5/8))}})}}else this.simitUi&&(this.simitUi="",wt().run?.id==="simit"&&re({run:null}))}simitUi="";dolphinSeen=!1;walk(t,e,n,i){const r=this.input.stick;let a=0;if(r.active){const v=Math.hypot(r.x,r.y);v>.15&&(this.heading=this.camYaw+Math.atan2(-r.x,r.y),a=v*(v>.9?9:5))}else this.heading+=n*3*t,a=e>0?i?9.5:5.2:e<0?-2.8:0;const o=Math.sin(this.heading),l=Math.cos(this.heading);this.vel.x=we(this.vel.x,o*a,10,t),this.vel.z=we(this.vel.z,l*a,10,t);const c=this.pos.x,h=this.pos.z;this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,Math.max(de(this.pos.x,this.pos.z),gl(this.pos.x,this.pos.z))<-.8&&(this.pos.x=c,this.pos.z=h,this.vel.set(0,0,0));const f=Jr(c,h);f>-1/0&&this.pos.y>f-1&&this.rail(this.vel,0);const u=Dt.clamp(this.pos.x,this.pos.z,.3);u&&Dt.onDeck(c,h)&&(this.pos.x=u.x,this.pos.z=u.z),Dt.moving&&Dt.onDeck(this.pos.x,this.pos.z)||this.collideFoot();const d=this.ground(this.pos.x,this.pos.z);this.vy-=22*t,this.pos.y+=this.vy*t,this.pos.y<=d?(this.pos.y=d,this.vy=0,this.grounded=!0):this.pos.y>d+.05&&(this.grounded=!1);const p=this.walker;p.root.position.copy(this.pos),p.root.rotation.y=this.heading,p.pose=this.grounded?Math.hypot(this.vel.x,this.vel.z)>.6?"walk":"idle":"cheer",a>0&&re({moved:!0}),this.sound.engine(0)}collideFoot(){const t=(n,i,r)=>{const a=this.pos.x-n,o=this.pos.z-i,l=Math.hypot(a,o);l>=r||l<.001||(this.pos.x=n+a/l*r,this.pos.z=i+o/l*r)};for(const n of this.solids)Math.abs(n.x-this.pos.x)<9&&Math.abs(n.z-this.pos.z)<9&&t(n.x,n.z,n.r+.4);const e=this.car.root.position;t(e.x,e.z,2.2)}karabas(t){const e=this.dog,n=e.root,i=this.stage;if(wt().phase!=="drive"){const g=innerWidth<innerHeight?.6:1;return n.position.set(i.center.x+i.right.x*1.5*g+i.look.x*1.1,0,i.center.z+i.right.z*1.5*g+i.look.z*1.1),n.position.y=Math.max(.1,de(n.position.x,n.position.z)),n.rotation.y=Math.atan2(-i.look.x,-i.look.z)-.9,e.sit=we(e.sit,1,6,t),e.run=0,e.update(t)}const r=Math.sin(this.heading),a=Math.cos(this.heading),o=this.mode==="foot"?2.2:5.2,l=this.mode==="foot"?1.5:2.8,c=this.pos.x-r*o-a*l,h=this.pos.z-a*o+r*l,f=c-n.position.x,u=h-n.position.z,d=Math.hypot(f,u);if(d>45)n.position.set(c,0,h);else{const g=Math.min(d,(6+d*4.5)*t);d>.01&&(n.position.x+=f/d*g,n.position.z+=u/d*g)}const p=d>.3?Math.min(1,d/4):0;this.dogStill=p>.05?0:this.dogStill+t,e.run=we(e.run,p,6,t),e.sit=we(e.sit,this.dogStill>1.2?1:0,4,t);const v=d>.6?Math.atan2(f,u):this.heading;n.rotation.y+=Ar(v-n.rotation.y)*(1-Math.exp(-8*t)),n.position.y=Math.max(.1,this.ground(n.position.x,n.position.z))+(wt().tour,0),e.update(t)}visit(t){re({visited:[...wt().visited,t]}),this.sound.arrive(),this.people.join(t),t==="summit"&&this.games.party(),!wt().tour&&(t==="lead"&&Be("Takım sana katıldı","The team has joined you"),t==="summit"&&Be("Zirve. Bütün grup arkanda","The summit. The whole group is behind you"))}discover(t){if(!this.wallDown&&this.physics?.wallHit&&(this.wallDown=!0,this.shakeP=mn?0:1,wt().tour||Be("Eski kod duvarı yıkıldı","Legacy code wall demolished")),this.uiT+=t,this.uiT<.1)return;this.uiT=0,this.boardHint();const e=yi(this.pos.x,this.pos.z).u,n=Hi.find(c=>!wt().visited.includes(c.id));re({progress:e});const i=n?Math.round(Math.hypot(n.x-this.pos.x,n.z-this.pos.z)/10)*10:0,r=wt().goal;if((n?.id!==r?.id||i!==r?.m)&&re({goal:n?{id:n.id,m:i}:null}),this.beacon.visible=!!n&&wt().phase==="drive"&&!wt().tour&&!this.games.busy,n&&this.beacon.position.set(n.x,de(n.x,n.z),n.z),wt().tour)return;let a=null,o=1/0;if(!this.games.busy&&!this.auto)for(const c of hr){const h=Math.hypot(c.x-this.pos.x,c.z-this.pos.z),f=c.type==="station"?24:17;h<f&&h/f<o&&(o=h/f,a=c)}const l=this.vel.length()>32;a?.type==="station"&&!wt().visited.includes(a.id)&&!l&&this.visit(a.id),(!l||!a)&&re({poi:this.closeup??a?.id??null})}lens(t,e){const n=innerWidth<innerHeight?t*1.28:t;Math.abs(n-this.camera.fov)<.03||(this.camera.fov=this.snap?n:we(this.camera.fov,n,3,e),this.camera.updateProjectionMatrix())}introCamera(t){this.introT+=t;const e=this.stage,n=innerWidth<innerHeight,i=this.introT,r=wt().year,a=this.pointer;if(!r.done&&wt().phase==="intro"){const f=Math.min(6,Math.floor(Math.max(0,i-.7)/.62));i>.7+6*.62+.75?this.pose(6,!0):f!==r.i&&this.pose(f,!1)}this.settle=mn?r.done?1:0:we(this.settle,r.done?1:0,2.2,t),a.sx=we(a.sx,mn?0:a.x,3,t),a.sy=we(a.sy,mn?0:a.y,3,t);const o=(n?7.4:4.7)+this.settle*1+(mn?0:3*Math.exp(-i*2.2)),l=a.sx*1.1+(mn?0:Math.sin(i*.25)*.12);this.lens(38,t),this.camera.position.set(e.center.x-e.look.x*o+e.right.x*l,e.center.y+1.35-a.sy*.4,e.center.z-e.look.z*o+e.right.z*l),this.camera.lookAt(e.center.x,e.center.y+(n?1.75:1.8),e.center.z),Br.uR.value=n?.07:.105,this.bloom.strength=.05,this.title.place(this.camera,o+5.6,n?.18:.115,mn?1:Vn(.1,1,i));const c=innerWidth,h=innerHeight;this.camera.setViewOffset(c,h,(.5-this.title.center)*c,n?.1*h:0,c,h)}free(t){for(const e of this.solids){const n=t.x-e.x,i=t.z-e.z;if(Math.hypot(n,i)<e.r+.8&&t.y<e.top+1)return!1}return!0}cruiseYaw=0;aimYaw=0;cruiseCamera(t){const e=this.input.orbit,n=innerWidth<innerHeight;this.cruiseYaw+=t*.11;const i=Dt.yaw+2.4+this.cruiseYaw+e.yaw,r=Math.max(.12,.42+e.pitch),a=21*this.input.zoom*(n?1.35:1),o=Dt.pos,l=vn+2,c=new C(o.x-Math.sin(i)*Math.cos(r)*a,l+Math.sin(r)*a,o.z-Math.cos(i)*Math.cos(r)*a),h=this.snap?1:1-Math.exp(-2.5*t);this.camPos.lerp(c,h),this.camera.position.copy(this.camPos),this.camLook.lerp(new C(o.x,l+1.5,o.z),h),this.camera.lookAt(this.camLook),this.aimYaw=Math.atan2(this.camLook.x-this.camPos.x,this.camLook.z-this.camPos.z),this.lens(50,t),this.snap=!1}gymCamera(t){const e=Ie.gym,n=innerWidth<innerHeight,i=n?1.45:1,r=Ye(e,4.4*i,2.6*i),a=Ye(e,-.4,.2),o=new C(r.x,e.h+3.3*i,r.z),l=this.snap?1:1-Math.exp(-4*t);this.camPos.lerp(o,l),this.camera.position.copy(this.camPos),this.camLook.lerp(new C(a.x,e.h+.9,a.z),l),this.camera.lookAt(this.camLook),this.lens(46,t),this.snap=!1}follow(t){if(Dt.sailing&&Dt.onDeck(this.pos.x,this.pos.z))return this.cruiseCamera(t);if(wt().run?.id==="gym")return this.gymCamera(t);this.cruiseYaw=0;const e=this.input.orbit,n=innerWidth<innerHeight,i=Math.hypot(this.vel.x,this.vel.z);performance.now()/1e3-e.last>1.6&&i>3&&(e.yaw=we(Ar(e.yaw),0,1.6,t),e.pitch=we(e.pitch,0,1.2,t)),!this.auto&&this.vel.x*Math.sin(this.heading)+this.vel.z*Math.cos(this.heading)<-1||(this.camYaw+=Ar(this.heading-this.camYaw)*(1-Math.exp(-3.4*t)));const a=this.camYaw+e.yaw,o=Math.max(.03,.23+e.pitch),l=this.mode==="foot"?.6:1,c=(11.5+i*.07)*l*this.input.zoom*(n?1.2:1),h=new C,f=d=>h.set(this.pos.x-Math.sin(a)*Math.cos(o)*d,this.pos.y+1.2+Math.sin(o)*d,this.pos.z-Math.cos(a)*Math.cos(o)*d);let u=c;for(;u>5&&!this.free(f(u));)u-=.8;this.camDist=this.snap||u<this.camDist?u:we(this.camDist,u,2.5,t),f(this.camDist),h.y=Math.max(h.y,de(h.x,h.z)+1.4),this.camPos.y=this.snap?h.y:we(this.camPos.y,h.y,9,t),this.camPos.x=h.x,this.camPos.z=h.z,this.camera.position.copy(this.camPos),this.camLook.set(this.pos.x+Math.sin(a)*5,this.camPos.y-(h.y-this.pos.y-1.9),this.pos.z+Math.cos(a)*5),this.shaky(t),this.camera.lookAt(this.camLook),this.aimYaw=a,this.lens(52+(mn?0:Vn(20,40,i)*15),t),this.snap=!1}shaky(t){if(this.shakeP<.01)return;this.shakeP*=Math.exp(-5*t);const e=this.shakeP*.4;this.camera.position.x+=Math.sin(this.time*71)*e,this.camera.position.y+=Math.sin(this.time*83)*e}tourCamera(t){const[e,n,i,r]=Xu[wt().tour.i%Xu.length],a=Math.sin(this.heading),o=Math.cos(this.heading),l=this.pos,c=new C(l.x-o*e+a*i,l.y+n,l.z+a*e+o*i),h=new C(l.x+a*r,l.y+1.1,l.z+o*r);c.y=Math.max(c.y,de(c.x,c.z)+.9);const f=this.snap?1:1-Math.exp(-7*t);this.camPos.lerp(c,f),this.camLook.lerp(h,this.snap?1:1-Math.exp(-11*t)),this.camera.position.copy(this.camPos),this.shaky(t),this.camera.lookAt(this.camLook),this.lens(50,t),this.snap=!1}closeCamera(t){this.closeT+=t;const e=wt().tour;if(e?.stop&&this.closeT>(this.closeup==="summit"?9:6.5))return this.leg(e.i+1);const n=this.people.cast.find(h=>h.id===this.closeup),i=innerWidth<innerHeight,r=Math.sin(n.face),a=Math.cos(n.face),o=(i?6.8:5.6)-(mn?0:Math.min(this.closeT,9)*.09),l=2.1-Math.min(this.closeT,9)*.05;this.camera.position.set(n.at.x+r*o+a*l,n.at.y+1.25,n.at.z+a*o-r*l);const c=i?0:-1.5;this.camera.lookAt(n.at.x+a*c*-1,n.at.y+(i?1.7:2.25),n.at.z-r*c*-1),this.lens(50,t)}debug={step:t=>{for(let e=0;e<t*60;e++)this.advance(1/60);this.composer.render()},info:()=>({calls:this.renderer.info.render.calls,slow:this.slow,ratio:this.ratio,pos:this.pos.toArray(),heading:this.heading,auto:!!this.auto,u:yi(this.pos.x,this.pos.z).u,vel:this.vel.length()}),keys:()=>this.input.keys,place:t=>{const e=ye(t,0);this.placeAt(e.x,e.z,e.dir)}};dispose(){this.renderer.setAnimationLoop(null),removeEventListener("resize",this.resize),removeEventListener("pointermove",this.point),this.scene.traverse(t=>{const e=t;e.geometry?.dispose();for(const n of[e.material].flat())n?.map?.dispose(),n?.dispose()}),this.env?.dispose(),this.composer.dispose(),this.renderer.dispose()}}const G1=Object.freeze(Object.defineProperty({__proto__:null,World:F1},Symbol.toStringTag,{value:"Module"}));export{$e as B,Oc as E,Jf as L,Zt as M,On as Q,B1 as S,C as V,Yc as W,Fn as a,Ci as b,Ln as c,ye as d,de as e,k1 as f,Qf as g,ms as h,G1 as i,ho as p,qc as s};
