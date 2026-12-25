(()=>{var Ff=Object.defineProperty;var Of=(i,t)=>{for(var e in t)Ff(i,e,{get:t[e],enumerable:!0})};var Du=0,Bc=1,Uu=2;var As=1,Fu=2,cr=3,as=0,fn=1,Pn=2,Rs=0,hr=1,zc=2,kc=3,Hc=4,Ou=5;var Cs=100,Bu=101,zu=102,ku=103,Hu=104,Gu=200,Vu=201,Wu=202,Xu=203,Gc=204,Vc=205,qu=206,Yu=207,Zu=208,Ju=209,$u=210,Ku=211,ju=212,Qu=213,td=214,no=0,io=1,so=2,js=3,ro=4,ao=5,oo=6,lo=7,Bo=0,ed=1,nd=2,yi=0,Wc=1,Xc=2,qc=3,Yc=4,Zc=5,ia=6,Jc=7;var $c=300,Hi=301,os=302,sa=303,ra=304,Oi=1e3,pi=1001,co=1002,We=1003,zo=1004;var Kc=1005;var En=1006,id=1007;var Is=1008;var Ln=1009,jc=1010,Qc=1011,ur=1012,ko=1013,On=1014,An=1015,Rn=1016,Ho=1017,Go=1018,Ps=1020,th=35902,eh=35899,nh=1021,ih=1022,ai=1023,mi=1026,Mi=1027,Vo=1028,Wo=1029,ls=1030,Xo=1031;var qo=1033,aa=33776,oa=33777,la=33778,ca=33779,Yo=35840,Zo=35841,Jo=35842,$o=35843,Ko=36196,jo=37492,Qo=37496,tl=37488,el=37489,ha=37490,nl=37491,il=37808,sl=37809,rl=37810,al=37811,ol=37812,ll=37813,cl=37814,hl=37815,ul=37816,dl=37817,fl=37818,pl=37819,ml=37820,gl=37821,_l=36492,xl=36494,vl=36495,yl=36283,Ml=36284,ua=36285,Sl=36286;var Fr=2300,ho=2301,to=2302,Rc=2303,Cc=2400,Ic=2401,Pc=2402;var sd=3200;var da=0,rd=1,Gi="",bn="srgb",Or="srgb-linear",Br="linear",Se="srgb";var eo=7680;var ad=519,od=512,ld=513,cd=514,sh=515,hd=516,ud=517,rh=518,ah=519,dd=35044;var oh="300 es",Wn=2e3,Qs=2001;function Bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zf.Float16Array=Float16Array);function kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){let i=zr("canvas");return i.style.display="block",i}var tu={},tr=null;function lh(...i){let t="THREE."+i.shift();tr?tr("log",t,...i):console.log(t,...i)}function pd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=pd(i);let t="THREE."+i.shift();if(tr)tr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=pd(i);let t="THREE."+i.shift();if(tr)tr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Xn(...i){let t=i.join(" ");t in tu||(tu[t]=!0,Yt(...i))}function md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var gd={[no]:no,[so]:oo,[ro]:ro,[js]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:js},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eu=1234567,Lr=Math.PI/180,Ms=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function ch(i,t){return(i%t+t)%t}function Hf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Gf(i,t,e){return i!==t?(e-i)/(t-i):0}function Nr(i,t,e){return(1-e)*i+e*t}function Vf(i,t,e,n){return Nr(i,t,1-Math.exp(-e*n))}function Wf(i,t=1){return t-Math.abs(ch(i,t*2)-t)}function Xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Yf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zf(i,t){return i+Math.random()*(t-i)}function Jf(i){return i*(.5-Math.random())}function $f(i){i!==void 0&&(eu=i);let t=eu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kf(i){return i*Lr}function jf(i){return i*Ms}function Qf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function tp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function fa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ep(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _d(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function xd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bn={DEG2RAD:Lr,RAD2DEG:Ms,generateUUID:dr,clamp:se,euclideanModulo:ch,mapLinear:Hf,inverseLerp:Gf,lerp:Nr,damp:Vf,pingpong:Wf,smoothstep:Xf,smootherstep:qf,randInt:Yf,randFloat:Zf,randFloatSpread:Jf,seededRandom:$f,degToRad:Kf,radToDeg:jf,isPowerOfTwo:Qf,ceilPowerOfTwo:tp,floorPowerOfTwo:fa,setQuaternionFromProperEuler:ep,normalize:xd,denormalize:_d},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==g){let _=l*d+c*f+h*g+u*y;_<0&&(d=-d,f=-f,g=-g,y=-y,_=-_);let m=1-o;if(_<.9995){let v=Math.acos(_),T=Math.sin(v);m=Math.sin(m*v)/T,o=Math.sin(o*v)/T,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+y*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+y*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ic.copy(this).projectOnVector(t),this.sub(ic)}reflect(t){return this.sub(ic.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new N,nu=new _i,Qt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],y=s[0],_=s[3],m=s[6],v=s[1],T=s[4],E=s[7],A=s[2],b=s[5],p=s[8];return r[0]=a*y+o*v+l*A,r[3]=a*_+o*T+l*b,r[6]=a*m+o*E+l*p,r[1]=c*y+h*v+u*A,r[4]=c*_+h*T+u*b,r[7]=c*m+h*E+u*p,r[2]=d*y+f*v+g*A,r[5]=d*_+f*T+g*b,r[8]=d*m+f*E+g*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(o*n-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(a*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sc.makeScale(t,e)),this}rotate(t){return Xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sc.makeRotation(-t)),this}translate(t,e){return Xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Qt,iu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var he=np();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=zr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fi(e[n]/255)*255):e[n]=Fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,er=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rc(s[a].image)):r.push(rc(s[a]))}else r=rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var sp=0,ac=new N,Tn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pi,s=pi,r=En,a=Is,o=ai,l=Ln,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=dr(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ac).x}get height(){return this.source.getSize(ac).y}get depth(){return this.source.getSize(ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=$c;Tn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],y=l[2],_=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(g+_)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,E=(f+1)/2,A=(m+1)/2,b=(h+d)/4,p=(u+y)/4,x=(g+_)/4;return T>E&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=p/n):E>A?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=b/s,r=x/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=x/r),this.set(n,s,r,e),this}let v=Math.sqrt((_-g)*(_-g)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(_-g)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fo=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,_)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,y,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=y,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),a=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d+y*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,y=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rp,t,ap)}lookAt(t,e,n){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Yi.crossVectors(n,Nn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Yi.crossVectors(n,Nn)),Yi.normalize(),Ra.crossVectors(Nn,Yi),s[0]=Yi.x,s[4]=Ra.x,s[8]=Nn.x,s[1]=Yi.y,s[5]=Ra.y,s[9]=Nn.y,s[2]=Yi.z,s[6]=Ra.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],y=n[6],_=n[10],m=n[14],v=n[3],T=n[7],E=n[11],A=n[15],b=s[0],p=s[4],x=s[8],C=s[12],w=s[1],U=s[5],F=s[9],P=s[13],B=s[2],V=s[6],Z=s[10],H=s[14],$=s[3],X=s[7],Q=s[11],Et=s[15];return r[0]=a*b+o*w+l*B+c*$,r[4]=a*p+o*U+l*V+c*X,r[8]=a*x+o*F+l*Z+c*Q,r[12]=a*C+o*P+l*H+c*Et,r[1]=h*b+u*w+d*B+f*$,r[5]=h*p+u*U+d*V+f*X,r[9]=h*x+u*F+d*Z+f*Q,r[13]=h*C+u*P+d*H+f*Et,r[2]=g*b+y*w+_*B+m*$,r[6]=g*p+y*U+_*V+m*X,r[10]=g*x+y*F+_*Z+m*Q,r[14]=g*C+y*P+_*H+m*Et,r[3]=v*b+T*w+E*B+A*$,r[7]=v*p+T*U+E*V+A*X,r[11]=v*x+T*F+E*Z+A*Q,r[15]=v*C+T*P+E*H+A*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],y=t[7],_=t[11],m=t[15],v=l*f-c*d,T=o*f-c*u,E=o*d-l*u,A=a*f-c*h,b=a*d-l*h,p=a*u-o*h;return e*(y*v-_*T+m*E)-n*(g*v-_*A+m*b)+s*(g*T-y*A+m*p)-r*(g*E-y*b+_*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],y=t[13],_=t[14],m=t[15],v=e*o-n*a,T=e*l-s*a,E=e*c-r*a,A=n*l-s*o,b=n*c-r*o,p=s*c-r*l,x=h*y-u*g,C=h*_-d*g,w=h*m-f*g,U=u*_-d*y,F=u*m-f*y,P=d*m-f*_,B=v*P-T*F+E*U+A*w-b*C+p*x;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return t[0]=(o*P-l*F+c*U)*V,t[1]=(s*F-n*P-r*U)*V,t[2]=(y*p-_*b+m*A)*V,t[3]=(d*b-u*p-f*A)*V,t[4]=(l*w-a*P-c*C)*V,t[5]=(e*P-s*w+r*C)*V,t[6]=(_*E-g*p-m*T)*V,t[7]=(h*p-d*E+f*T)*V,t[8]=(a*F-o*w+c*x)*V,t[9]=(n*w-e*F-r*x)*V,t[10]=(g*b-y*E+m*v)*V,t[11]=(u*E-h*b-f*v)*V,t[12]=(o*C-a*U-l*x)*V,t[13]=(e*U-n*C+s*x)*V,t[14]=(y*T-g*A-_*v)*V,t[15]=(h*A-u*T+d*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,y=a*h,_=a*u,m=o*u,v=l*c,T=l*h,E=l*u,A=n.x,b=n.y,p=n.z;return s[0]=(1-(y+m))*A,s[1]=(f+E)*A,s[2]=(g-T)*A,s[3]=0,s[4]=(f-E)*b,s[5]=(1-(d+m))*b,s[6]=(_+v)*b,s[7]=0,s[8]=(g+T)*p,s[9]=(_-v)*p,s[10]=(1-(d+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Wn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qs)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Wn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qs)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new N,Qn=new oe,rp=new N(0,0,0),ap=new N(1,1,1),Yi=new N,Ra=new N,Nn=new N,ru=new oe,au=new _i,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},op=0,ou=new N,zs=new _i,Pi=new oe,Ca=new N,wr=new N,lp=new N,cp=new _i,lu=new N(1,0,0),cu=new N(0,1,0),hu=new N(0,0,1),uu={type:"added"},hp={type:"removed"},ks={type:"childadded",child:null},oc={type:"childremoved",child:null},lc=!0,cc=!0,ln=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new xi,n=new _i,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Qt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=lc,this.matrixWorldAutoUpdate=cc,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(wr,Ca,this.up):Pi.lookAt(Ca,wr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Pi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),ks.child=t,this.dispatchEvent(ks),ks.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hp),oc.child=t,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cc=t}};ln.DEFAULT_UP=new N(0,1,0);var zt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},up={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let _=e.getJointPose(y,n),m=this._getHandJoint(c,y);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},gs={h:0,s:0,l:0};function hc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=ch(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hc(a,r,t+1/3),this.g=hc(a,r,t),this.b=hc(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=bn){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bn){let n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bn){return he.workingToColorSpace(mn.copy(this),t),Math.round(se(mn.r*255,0,255))*65536+Math.round(se(mn.g*255,0,255))*256+Math.round(se(mn.b*255,0,255))}getHexString(t=bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=bn){he.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==bn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(gs),ti.s===0&&(ti.h=gs.h),gs.s===0&&(gs.h=ti.h);let n=Nr(ti.h,gs.h,e),s=Nr(ti.s,gs.s,e),r=Nr(ti.l,gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Xt;Xt.NAMES=vd;var Ki=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new N,Li=new N,uc=new N,Ni=new N,Hs=new N,Gs=new N,du=new N,dc=new N,fc=new N,pc=new N,mc=new we,gc=new we,_c=new we,Hr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),Li.subVectors(n,e),uc.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Li),l=ei.dot(uc),c=Li.dot(Li),h=Li.dot(uc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return mc.setScalar(0),gc.setScalar(0),_c.setScalar(0),mc.fromBufferAttribute(t,e),gc.fromBufferAttribute(t,n),_c.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(_c,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),Li.subVectors(t,e),ei.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ei.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Gs.subVectors(r,n),dc.subVectors(t,n);let l=Hs.dot(dc),c=Gs.dot(dc);if(l<=0&&c<=0)return e.copy(n);fc.subVectors(t,s);let h=Hs.dot(fc),u=Gs.dot(fc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hs,a);pc.subVectors(t,r);let f=Hs.dot(pc),g=Gs.dot(pc);if(g>=0&&f<=g)return e.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gs,o);let _=h*g-f*u;if(_<=0&&u-h>=0&&f-g>=0)return du.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(du,o);let m=1/(_+y+d);return a=y*m,o=d*m,e.copy(n).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),Pa.subVectors(this.max,Ar),Vs.subVectors(t.a,Ar),Ws.subVectors(t.b,Ar),Xs.subVectors(t.c,Ar),!xc(dp,Vs,Ws,Xs,Pa)))return!1;Zi.subVectors(Ws,Vs),Ji.subVectors(Xs,Ws),_s.subVectors(Vs,Xs);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-_s.z,_s.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,_s.z,0,-_s.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-_s.y,_s.x,0];return xc(e,Vs,Ws,Xs,Pa)?(La.crossVectors(Zi,Ji),e=[La.x,La.y,La.z],xc(e,Vs,Ws,Xs,Pa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new N,new N,new N,new N,new N,new N,new N,new N],ni=new N,Ia=new qn,Vs=new N,Ws=new N,Xs=new N,Zi=new N,Ji=new N,_s=new N,Ar=new N,Pa=new N,La=new N,xs=new N,dp=[1,0,0,0,1,0,0,0,1];function xc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xs.fromArray(i,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $e=new N,Na=new vt,fp=0,Un=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dd,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_d(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xd(t,this.array)}};var sr=class extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rr=class extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}},pp=new qn,Rr=new N,vc=new N,ji=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(vc)),this.expandByPoint(Rr.copy(t.center).sub(vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mp=0,Vn=new oe,yc=new ln,qs=new N,Dn=new qn,Cr=new qn,di=new N,Da=new N,Ua=new N,Be=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bf(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return yc.lookAt(t),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,Dn.min),Ua.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Ua)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(Dn.min,Cr.min),Ua.addVectors(Dn.max,Cr.max),Dn.expandByPoint(Da),Dn.expandByPoint(Ua)):(Dn.expandByPoint(Cr.min),Dn.expandByPoint(Cr.max))}Dn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)di.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(di));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)di.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),di.add(qs)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;let h=new N,u=new N,d=new N,f=new vt,g=new vt,y=new vt,_=new N,m=new N;function v(C,w,U){c[C]=c[w]=c[U]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,U),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,w),y.fromBufferAttribute(r,U),u.sub(h),d.sub(h),g.sub(f),y.sub(f);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(_.copy(u).multiplyScalar(y.y).addScaledVector(d,-g.y).multiplyScalar(F),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-y.x).multiplyScalar(F),o[C].add(_),o[w].add(_),o[U].add(_),l[C].add(m),l[w].add(m),l[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let C=0,w=T.length;C<w;++C){let U=T[C],F=U.start,P=U.count;for(let B=F,V=Math.min(t.count,F+P);B<V;B+=3)v(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let E=new N,A=new N,b=new N,p=new N;function x(C){b.fromBufferAttribute(s,C),p.copy(b);let w=o[C];E.copy(w),E.sub(b.multiplyScalar(b.dot(w))).normalize(),E.lengthSq()===0&&(Math.abs(p.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(p,E).normalize()),A.crossVectors(p,w);let F=A.dot(l[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,F)}for(let C=0,w=n.count;C<w;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),y=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,_),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)di.fromBufferAttribute(t,e),di.normalize(),t.setXYZ(e,di.x,di.y,di.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let y=0,_=l.length;y<_;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new Un(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new N,gp=new N,_p=new Qt,ii=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mc.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),s=this.coplanarPoint(Mc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},xp=0,Bi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=hr,this.side=as,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gc,this.blendDst=Vc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ui=new N,Sc=new N,Fa=new N,Oa=new N,Gr=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),Oa.copy(this.origin).sub(Sc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=Oa.dot(this.direction),l=-Oa.dot(Fa),c=Oa.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sc).addScaledVector(Fa,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,y=e.y-a.y,_=e.z-a.z,m=n.x-a.x,v=n.y-a.y,T=n.z-a.z,E=Math.abs(l),A=Math.abs(c),b=Math.abs(h),p,x,C,w,U,F,P,B,V,Z,H,$;if(E>=A&&E>=b?(C=l,F=u,V=g,$=m,l>=0?(p=c,x=h,w=d,U=f,P=y,B=_,Z=v,H=T):(p=h,x=c,w=f,U=d,P=_,B=y,Z=T,H=v)):A>=b?(C=c,F=d,V=y,$=v,c>=0?(p=h,x=l,w=f,U=u,P=_,B=g,Z=T,H=m):(p=l,x=h,w=u,U=f,P=g,B=_,Z=m,H=T)):(C=h,F=f,V=_,$=T,h>=0?(p=l,x=c,w=u,U=d,P=g,B=y,Z=m,H=v):(p=c,x=l,w=d,U=u,P=y,B=g,Z=v,H=m)),C===0)return null;let X=p/C,Q=x/C,Et=1/C,wt=w-X*F,Kt=U-Q*F,q=P-X*V,Mt=B-Q*V,Rt=Z-X*$,ot=H-Q*$,st=Rt*Mt-ot*q,at=wt*ot-Kt*Rt,Wt=q*Kt-Mt*wt;if(s){if(st<0||at<0||Wt<0)return null}else if((st<0||at<0||Wt<0)&&(st>0||at>0||Wt>0))return null;let ft=st+at+Wt;if(ft===0)return null;let It=Et*(st*F+at*V+Wt*$);return(ft>0?It<0:It>0)?null:this.at(It/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new oe,vs=new Gr,Ba=new ji,pu=new N,za=new N,ka=new N,Ha=new N,mu=new N,gu=new N,_u=new N,Ga=new vt,Va=new vt,Wa=new vt,bc=new we,Xa=new we,xu=new N,qa=new N,be=class extends ln{constructor(t=new Be,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Xa.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(bc.fromBufferAttribute(a[c],e),o?Xa.addScaledVector(bc,u):Xa.addScaledVector(bc.sub(n),u))}n.add(Xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Ba.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ba,pu)===null||vs.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),vs.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let _=d[g],m=a[_.materialIndex],v=Math.max(_.start,f.start),T=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let E=v,A=T;E<A;E+=3){let b=o.getX(E),p=o.getX(E+1),x=o.getX(E+2);s=Ya(this,m,t,n,c,h,u,b,p,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let _=g,m=y;_<m;_+=3){let v=o.getX(_),T=o.getX(_+1),E=o.getX(_+2);s=Ya(this,a,t,n,c,h,u,v,T,E),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let _=d[g],m=a[_.materialIndex],v=Math.max(_.start,f.start),T=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let E=v,A=T;E<A;E+=3){let b=E,p=E+1,x=E+2;s=Ya(this,m,t,n,c,h,u,b,p,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let _=g,m=y;_<m;_+=3){let v=_,T=_+1,E=_+2;s=Ya(this,a,t,n,c,h,u,v,T,E),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function vp(i,t,e,n,s,r,a,o){let l;if(t.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===as,o),l===null)return null;qa.copy(o),qa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(qa);return c<e.near||c>e.far?null:{distance:c,point:qa.clone(),object:i}}function Ya(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,za),i.getVertexAttribute("position",l,ka),i.getVertexAttribute("position",c,Ha);let h=vp(i,t,e,n,za,ka,Ha,xu);if(h){let u=new N;Hr.getBarycoord(xu,za,ka,Ha,u),s&&(i.getVertexAttribute("uv",o,Ga),i.getVertexAttribute("uv",l,Va),i.getVertexAttribute("uv",c,Wa),h.uv=new vt().addScaledVector(Ga,u.x).addScaledVector(Va,u.y).addScaledVector(Wa,u.z)),r&&(i.getVertexAttribute("uv1",o,Ga),i.getVertexAttribute("uv1",l,Va),i.getVertexAttribute("uv1",c,Wa),h.uv1=new vt().addScaledVector(Ga,u.x).addScaledVector(Va,u.y).addScaledVector(Wa,u.z)),a&&(i.getVertexAttribute("normal",o,mu),i.getVertexAttribute("normal",l,gu),i.getVertexAttribute("normal",c,_u),h.normal=new N().addScaledVector(mu,u.x).addScaledVector(gu,u.y).addScaledVector(_u,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Hr.getNormal(za,ka,Ha,d.normal),h.face=d,h.barycoord=u}return h}var Vr=class extends Tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=We,h=We,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends Un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new oe,vu=new oe,Za=[],yu=new qn,yp=new oe,Ir=new be,Pr=new ji,Ss=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),yu.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Pr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),vu.multiplyMatrices(n,Ys),Ir.matrixWorld=vu,Ir.raycast(t,Za);for(let a=0,o=Za.length;a<o;a++){let l=Za[a];l.instanceId=r,l.object=this,e.push(l)}Za.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(s*this.count),s,this.count,Vo,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new ji,Mp=new vt(.5,.5),Ja=new N,Qi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],y=r[9],_=r[10],m=r[11],v=r[12],T=r[13],E=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,m-g,A-v).normalize(),s[1].setComponents(c+a,f+h,m+g,A+v).normalize(),s[2].setComponents(c+o,f+u,m+y,A+T).normalize(),s[3].setComponents(c-o,f-u,m-y,A-T).normalize(),n)s[4].setComponents(l,d,_,E).normalize(),s[5].setComponents(c-l,f-d,m-_,A-E).normalize();else if(s[4].setComponents(c-l,f-d,m-_,A-E).normalize(),e===Wn)s[5].setComponents(c+l,f+d,m+_,A+E).normalize();else if(e===Qs)s[5].setComponents(l,d,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Mp.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mu=new oe,mo=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Mu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Mu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wr=class extends Tn{constructor(t=[],e=Hi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xr=class extends Tn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends Tn{constructor(t,e,n=On,s,r,a,o=We,l=We,c,h=mi,u=1){if(h!==mi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qr=class extends si{constructor(t,e=On,n=Hi,s,r,a=We,o=We,l,c=mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Yr=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2));function g(y,_,m,v,T,E,A,b,p,x,C){let w=E/p,U=A/x,F=E/2,P=A/2,B=b/2,V=p+1,Z=x+1,H=0,$=0,X=new N;for(let Q=0;Q<Z;Q++){let Et=Q*U-P;for(let wt=0;wt<V;wt++){let Kt=wt*w-F;X[y]=Kt*v,X[_]=Et*T,X[m]=B,c.push(X.x,X.y,X.z),X[y]=0,X[_]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),u.push(wt/p),u.push(1-Q/x),H+=1}}for(let Q=0;Q<x;Q++)for(let Et=0;Et<p;Et++){let wt=d+Et+V*Q,Kt=d+Et+V*(Q+1),q=d+(Et+1)+V*(Q+1),Mt=d+(Et+1)+V*Q;l.push(wt,Kt,Mt),l.push(Kt,q,Mt),$+=6}o.addGroup(f,$,C),f+=$,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ts=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,d=e,f=2*u+d,g=n*2+r,y=s+1,_=new N,m=new N;for(let v=0;v<=g;v++){let T=0,E=0,A=0,b=0;if(v<=n){let C=v/n,w=C*Math.PI/2;E=-h-t*Math.cos(w),A=t*Math.sin(w),b=-t*Math.cos(w),T=C*u}else if(v<=n+r){let C=(v-n)/r;E=-h+C*e,A=t,b=0,T=u+C*d}else{let C=(v-n-r)/n,w=C*Math.PI/2;E=h+t*Math.sin(w),A=t*Math.cos(w),b=t*Math.sin(w),T=u+d+C*u}let p=Math.max(0,Math.min(1,T/f)),x=0;v===0?x=-.5/s:v===g&&(x=.5/s);for(let C=0;C<=s;C++){let w=C/s,U=w*Math.PI*2,F=Math.sin(U),P=Math.cos(U);m.x=-A*P,m.y=E,m.z=A*F,o.push(m.x,m.y,m.z),_.set(-A*P,b,A*F),_.normalize(),l.push(_.x,_.y,_.z),c.push(w+x,p)}if(v>0){let C=(v-1)*y;for(let w=0;w<s;w++){let U=C+w,F=C+w+1,P=v*y+w,B=v*y+w+1;a.push(U,F,P),a.push(F,B,P)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},bs=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vi=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,y=[],_=n/2,m=0;v(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function v(){let E=new N,A=new N,b=0,p=(e-t)/n;for(let x=0;x<=r;x++){let C=[],w=x/r,U=w*(e-t)+t;for(let F=0;F<=s;F++){let P=F/s,B=P*l+o,V=Math.sin(B),Z=Math.cos(B);A.x=U*V,A.y=-w*n+_,A.z=U*Z,u.push(A.x,A.y,A.z),E.set(V,p,Z).normalize(),d.push(E.x,E.y,E.z),f.push(P,1-w),C.push(g++)}y.push(C)}for(let x=0;x<s;x++)for(let C=0;C<r;C++){let w=y[C][x],U=y[C+1][x],F=y[C+1][x+1],P=y[C][x+1];(t>0||C!==0)&&(h.push(w,U,P),b+=3),(e>0||C!==r-1)&&(h.push(U,F,P),b+=3)}c.addGroup(m,b,0),m+=b}function T(E){let A=g,b=new vt,p=new N,x=0,C=E===!0?t:e,w=E===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,_*w,0),d.push(0,w,0),f.push(.5,.5),g++;let U=g;for(let F=0;F<=s;F++){let B=F/s*l+o,V=Math.cos(B),Z=Math.sin(B);p.x=C*Z,p.y=_*w,p.z=C*V,u.push(p.x,p.y,p.z),d.push(0,w,0),b.x=V*.5+.5,b.y=Z*.5*w+.5,f.push(b.x,b.y),g++}for(let F=0;F<s;F++){let P=A+F,B=U+F;E===!0?h.push(B,B+1,P):h.push(B+1,B,P),x+=3}c.addGroup(m,x,E===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var go=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new N,E=new N,A=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],T),f(e[b+1],E),f(e[b+2],A),l(T,E,A,v)}function l(v,T,E,A){let b=A+1,p=[];for(let x=0;x<=b;x++){p[x]=[];let C=v.clone().lerp(E,x/b),w=T.clone().lerp(E,x/b),U=b-x;for(let F=0;F<=U;F++)F===0&&x===b?p[x][F]=C:p[x][F]=C.clone().lerp(w,F/U)}for(let x=0;x<b;x++)for(let C=0;C<2*(b-x)-1;C++){let w=Math.floor(C/2);C%2===0?(d(p[x][w+1]),d(p[x+1][w]),d(p[x][w])):(d(p[x][w+1]),d(p[x+1][w+1]),d(p[x+1][w]))}}function c(v){let T=new N;for(let E=0;E<r.length;E+=3)T.x=r[E+0],T.y=r[E+1],T.z=r[E+2],T.normalize().multiplyScalar(v),r[E+0]=T.x,r[E+1]=T.y,r[E+2]=T.z}function h(){let v=new N;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let E=_(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;a.push(E,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let T=a[v+0],E=a[v+2],A=a[v+4],b=Math.max(T,E,A),p=Math.min(T,E,A);b>.9&&p<.1&&(T<.2&&(a[v+0]+=1),E<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,T){let E=v*3;T.x=t[E+0],T.y=t[E+1],T.z=t[E+2]}function g(){let v=new N,T=new N,E=new N,A=new N,b=new vt,p=new vt,x=new vt;for(let C=0,w=0;C<r.length;C+=9,w+=6){v.set(r[C+0],r[C+1],r[C+2]),T.set(r[C+3],r[C+4],r[C+5]),E.set(r[C+6],r[C+7],r[C+8]),b.set(a[w+0],a[w+1]),p.set(a[w+2],a[w+3]),x.set(a[w+4],a[w+5]),A.copy(v).add(T).add(E).divideScalar(3);let U=_(A);y(b,w+0,v,U),y(p,w+2,T,U),y(x,w+4,E,U)}}function y(v,T,E,A){A<0&&v.x===1&&(a[T]=v.x-1),E.x===0&&E.z===0&&(a[T]=A/2/Math.PI+.5)}function _(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new oe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(se(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(se(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_o=class extends Zr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Su=new N,bu=new N,Ec=new uh,Tc=new uh,wc=new uh,es=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),c=bu);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),_<1e-4&&(_=y),Ec.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,y,_),Tc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,y,_),wc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,y,_)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Tc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ec.calc(l),Tc.calc(l),wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sp(i,t){let e=1-i;return e*e*t}function bp(i,t){return 2*(1-i)*i*t}function Ep(i,t){return i*i*t}function Dr(i,t,e,n){return Sp(i,t)+bp(i,e)+Ep(i,n)}function Tp(i,t){let e=1-i;return e*e*e*t}function wp(i,t){let e=1-i;return 3*e*e*i*t}function Ap(i,t){return 3*(1-i)*i*i*t}function Rp(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return Tp(i,t)+wp(i,e)+Ap(i,n)+Rp(i,s)}var xo=class extends Yn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vo=class extends Yn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y),Ur(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Yn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Yn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Yn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Dr(t,s.x,r.x,a.x),Dr(t,s.y,r.y,a.y),Dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Eu(o,l.x,c.x,h.x,u.x),Eu(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Cp=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:es,CubicBezierCurve:xo,CubicBezierCurve3:vo,EllipseCurve:Zr,LineCurve:yo,LineCurve3:Mo,QuadraticBezierCurve:So,QuadraticBezierCurve3:Jr,SplineCurve:bo});var $r=class i extends go{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ri=class i extends Be{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new vt,f=new N,g=new N,y=new N,_=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:_=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-_,f.z=m*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:_=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-_,f.z=m*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let v=0;v<=e;v++){let T=n+v*h*s,E=Math.sin(T),A=Math.cos(T);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*E,u.y=t[b].y,u.z=t[b].x*A,a.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),o.push(d.x,d.y);let p=l[3*b+0]*E,x=l[3*b+1],C=l[3*b+0]*A;c.push(p,x,C)}}for(let v=0;v<e;v++)for(let T=0;T<t.length-1;T++){let E=T+v*t.length,A=E,b=E+t.length,p=E+t.length+1,x=E+1;r.push(A,b,x),r.push(p,x,b)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ce=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],y=[],_=[];for(let m=0;m<h;m++){let v=m*d-a;for(let T=0;T<c;T++){let E=T*u-r;g.push(E,-v,0),y.push(0,0,1),_.push(T/o),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let T=v+c*m,E=v+c*(m+1),A=v+1+c*(m+1),b=v+1+c*m;f.push(T,E,b),f.push(E,A,b)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xe=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],g=[],y=[],_=[];for(let m=0;m<=n;m++){let v=[],T=m/n,E=a+T*o,A=t*Math.cos(E),b=Math.sqrt(t*t-A*A),p=0;m===0&&a===0?p=.5/e:m===n&&l===Math.PI&&(p=-.5/e);for(let x=0;x<=e;x++){let C=x/e,w=s+C*r;u.x=-b*Math.cos(w),u.y=A,u.z=b*Math.sin(w),g.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),_.push(C+p,1-T),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let T=h[m][v+1],E=h[m][v],A=h[m+1][v],b=h[m+1][v+1];(m!==0||a>0)&&f.push(T,E,b),(m!==n-1||l<Math.PI)&&f.push(E,A,b)}this.setIndex(f),this.setAttribute("position",new Zt(g,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zn=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,f=new N,g=new N;for(let y=0;y<=n;y++){let _=a+y/n*o;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(_))*Math.cos(v),f.y=(t+e*Math.cos(_))*Math.sin(v),f.z=e*Math.sin(_),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let _=1;_<=s;_++){let m=(s+1)*y+_-1,v=(s+1)*(y-1)+_-1,T=(s+1)*(y-1)+_,E=(s+1)*y+_;l.push(m,v,E),l.push(v,T,E)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Es=class i extends Be{constructor(t=new Jr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new vt,h=new N,u=[],d=[],f=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Zt(u,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(f,2));function y(){for(let T=0;T<e;T++)_(T);_(r===!1?e:0),v(),m()}function _(T){h=t.getPointAt(T/e,h);let E=a.normals[T],A=a.binormals[T];for(let b=0;b<=s;b++){let p=b/s*Math.PI*2,x=Math.sin(p),C=-Math.cos(p);l.x=C*E.x+x*A.x,l.y=C*E.y+x*A.y,l.z=C*E.z+x*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let T=1;T<=e;T++)for(let E=1;E<=s;E++){let A=(s+1)*(T-1)+(E-1),b=(s+1)*T+(E-1),p=(s+1)*T+E,x=(s+1)*(T-1)+E;g.push(A,b,x),g.push(b,p,x)}}function v(){for(let T=0;T<=e;T++)for(let E=0;E<=s;E++)c.x=T/e,c.y=E/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Cp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tu(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ip(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var yd={clone:Ls,merge:gn},Pp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Ip(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Eo=class extends wn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qe=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},De=class extends qe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Xt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Kr=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Bo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},To=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ao=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=t,o=2*e-n;break;case Pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ic:a=t,l=2*n-e;break;case Pc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),y=g*g,_=y*g,m=-d*_+2*d*y-d*g,v=(1+d)*_+(-1.5-2*d)*y+(-.5+d)*g+1,T=(-1-f)*_+(1.5+f)*y+.5*g,E=f*_-f*y;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+v*a[c+A]+T*a[l+A]+E*a[u+A];return r}},Ro=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Co=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Io=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),y=1-g;for(let _=0;_!==o;++_)r[_]=a[c+_]*y+a[l+_]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let y=a[c+g],_=a[l+g],m=f*d+g*2,v=u[m],T=u[m+1],E=t*d+g*2,A=h[E],b=h[E+1],p=Dp(n,e,v,A,s);r[g]=Md(p,y,T,b,_)}return r}};function Md(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Np(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Md(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Np(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),$a(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ro(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case Rc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;$a(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;$a(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let y=e[u+g];if(y!==e[d+g]||y!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ho;var is=class extends Fn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Fr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="color";var Lo=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Lo.prototype.ValueTypeName="number";var No=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)_i.slerpFlat(r,0,a,c-o,a,c,l);return r}},jr=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Fn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Fr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};Do.prototype.ValueTypeName="vector";var Uo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new Uo,Fo=class{constructor(t){this.manager=t!==void 0?t:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qr=class extends Ts{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ac=new oe,Ru=new N,Cu=new N,or=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ru),Cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ka=new N,ja=new _i,fi=new N,ta=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ka,ja,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ka,ja,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new N,Iu=new vt,Pu=new vt,dn=class extends ta{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($i.x,$i.y).multiplyScalar(-t/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-t/$i.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lc=class extends or{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ms*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},lr=class extends Ts{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Nc=class extends or{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},ki=class extends Ts{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ws=class extends ta{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dc=class extends or{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Ts{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,$s=1,rs=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Js,$s,t,e);s.layers=this.layers,this.add(s);let r=new dn(Js,$s,t,e);r.layers=this.layers,this.add(r);let a=new dn(Js,$s,t,e);a.layers=this.layers,this.add(a);let o=new dn(Js,$s,t,e);o.layers=this.layers,this.add(o);let l=new dn(Js,$s,t,e);l.layers=this.layers,this.add(l);let c=new dn(Js,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Oo=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fh="\\[\\]\\.:\\/",Up=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",Fp="[^"+fh.replace("\\.","")+"]",Op=/((?:WC+[\/:])*)/.source.replace("WC",ph),Bp=/(WCOD+)?/.source.replace("WCOD",Fp),zp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),kp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Hp=new RegExp("^"+Op+Bp+zp+kp+"$"),Gp=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Uc=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Up,"")}static parseTrackName(t){let e=Hp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(n)||Qa.includes(e.objectIndex)||Qa.includes(s)||Qa.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Uc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ev=new Float32Array(1);var Lu=new oe,na=class{constructor(t,e,n=0,s=1/0){this.ray=new Gr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lu),this}intersectObject(t,e=!0,n=[]){return Fc(t,this,n,e),n.sort(Nu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fc(t[s],this,n,e);return n.sort(Nu),n}};function Nu(i,t){return i.distance-t.distance}function Fc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Fc(r[a],t,e,!0)}}var Oc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mh(i,t,e,n){let s=Vp(n);switch(e){case nh:return i*t;case Vo:return i*t/s.components*s.byteLength;case Wo:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case Xo:return i*t*2/s.components*s.byteLength;case ih:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case qo:return i*t*4/s.components*s.byteLength;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zo:case $o:return Math.max(i,16)*Math.max(t,8)/4;case Yo:case Jo:return Math.max(i,8)*Math.max(t,8)/2;case Ko:case jo:case tl:case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qo:case ha:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _l:case xl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yl:case Ml:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ua:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case Ln:case jc:return{byteLength:1,components:1};case ur:case Qc:case Rn:return{byteLength:2,components:1};case Ho:case Go:return{byteLength:2,components:4};case On:case ko:case An:return{byteLength:4,components:1};case th:case eh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $p(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let y=d[f],_=d[g];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++f,d[f]=_)}d.length=f+1;for(let g=0,y=d.length;g<y;g++){let _=d[g];i.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Am=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Um=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Om=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Gm=`#ifdef USE_ANISOTROPY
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,Zm=`uniform sampler2D dfgLUT;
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
}`,Jm=`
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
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
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,F0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,k0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform float backgroundBlurriness;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,sg=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,_g=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Kp,alphahash_pars_fragment:jp,alphamap_fragment:Qp,alphamap_pars_fragment:tm,alphatest_fragment:em,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:sm,batching_pars_vertex:rm,batching_vertex:am,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:hm,bumpmap_pars_fragment:um,clipping_planes_fragment:dm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:_m,color_pars_vertex:xm,color_vertex:vm,common:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:Sm,displacementmap_vertex:bm,emissivemap_fragment:Em,emissivemap_pars_fragment:Tm,colorspace_fragment:wm,colorspace_pars_fragment:Am,envmap_fragment:Rm,envmap_common_pars_fragment:Cm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Gm,envmap_vertex:Lm,fog_vertex:Nm,fog_pars_vertex:Dm,fog_fragment:Um,fog_pars_fragment:Fm,gradientmap_pars_fragment:Om,lightmap_pars_fragment:Bm,lights_lambert_fragment:zm,lights_lambert_pars_fragment:km,lights_pars_begin:Hm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:Jm,lights_fragment_maps:$m,lights_fragment_end:Km,lightprobes_pars_fragment:jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:d0,morphtarget_vertex:f0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:_0,normal_vertex:x0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:M0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:b0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:w0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:I0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:N0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:F0,skinning_pars_vertex:O0,skinning_vertex:B0,skinnormal_vertex:z0,specularmap_fragment:k0,specularmap_pars_fragment:H0,tonemapping_fragment:G0,tonemapping_pars_fragment:V0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:q0,uv_pars_vertex:Y0,uv_vertex:Z0,worldpos_vertex:J0,background_vert:$0,background_frag:K0,backgroundCube_vert:j0,backgroundCube_frag:Q0,cube_vert:tg,cube_frag:eg,depth_vert:ng,depth_frag:ig,distance_vert:sg,distance_frag:rg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:hg,meshbasic_frag:ug,meshlambert_vert:dg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:_g,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:Mg,meshtoon_vert:Sg,meshtoon_frag:bg,points_vert:Eg,points_frag:Tg,shadow_vert:wg,shadow_frag:Ag,sprite_vert:Rg,sprite_frag:Cg},Ns=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Rs});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Is&&(e.minFilter=En),new rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rs(1,10,null),this._boxMesh=new be(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Hi||t.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wl(i,t,e){return new Ns(i,{minFilter:Is,generateMipmaps:t,type:Rn,colorSpace:Or,depthBuffer:e})}function mr(i,t,e){return new wn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:fn,blending:Rs,depthTest:!1,depthWrite:!1})}function bd(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ig=256,Td=256,Pg=512,xh=class{constructor(t){this._cubeMapGenerator=new Tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(fa(6/r),16),Ig),o=Math.min(2*a,Td),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wl(a,!1,!1),n.texture.minFilter=En);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Lg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Hi||t.mapping===os?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(fa(s),Td),Pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Lg(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},bi={basic:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:gn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:gn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:gn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:gn([Tt.points,Tt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:gn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:gn([Tt.common,Tt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:gn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:gn([Tt.sprite,Tt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:gn([Tt.common,Tt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:gn([Tt.lights,Tt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};bi.physical={uniforms:gn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var bl={r:0,b:0,g:0},Ng=new oe,Xd=new Qt;Xd.set(-1,0,0,0,1,0,0,0,1);function Dg(i,t,e,n,s,r){let a=new Xt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Hi||p===os||p===sa||p===ra)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=_(A):b=t.get(b)}return b}function _(A){let b=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let x=A.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==x){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new xh(i)),p.renderTarget=g.fromTexture(b,x,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=x}return p.renderTarget.texture}function m(A){let b=!1,p=y(A);p===null?T(a,o):p&&p.isColor&&(T(p,1),b=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,b){let p=y(b);p&&p.isCubeTexture?(c===void 0&&(c=new be(new cn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Ls(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xd),c.material.toneMapped=he.getTransfer(p.colorSpace)!==Se,(h!==p||u!==p.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new be(new Ce(2,2),new wn({name:"BackgroundMaterial",uniforms:Ls(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:as,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=he.getTransfer(p.colorSpace)!==Se,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||u!==p.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,u=p.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,b){A.getRGB(bl,dh(i)),e.buffers.color.setClear(bl.r,bl.g,bl.b,b,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:v,dispose:E}}function Ug(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(U,F,P,B,V){let Z=!1,H=u(U,B,P,F);r!==H&&(r=H,c(r.object)),Z=f(U,B,P,V),Z&&g(U,B,P,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,E(U,F,P,B),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function u(U,F,P,B){let V=B.wireframe===!0,Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);let H=U.isInstancedMesh===!0?U.id:0,$=Z[H];$===void 0&&($={},Z[H]=$);let X=$[P.id];X===void 0&&(X={},$[P.id]=X);let Q=X[V];return Q===void 0&&(Q=d(l()),X[V]=Q),Q}function d(U){let F=[],P=[],B=[];for(let V=0;V<e;V++)F[V]=0,P[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:B,object:U,attributes:{},index:null}}function f(U,F,P,B){let V=r.attributes,Z=F.attributes,H=0,$=P.getAttributes();for(let X in $)if($[X].location>=0){let Et=V[X],wt=Z[X];if(wt===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),Et===void 0||Et.attribute!==wt||wt&&Et.data!==wt.data)return!0;H++}return r.attributesNum!==H||r.index!==B}function g(U,F,P,B){let V={},Z=F.attributes,H=0,$=P.getAttributes();for(let X in $)if($[X].location>=0){let Et=Z[X];Et===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(Et=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(Et=U.instanceColor));let wt={};wt.attribute=Et,Et&&Et.data&&(wt.data=Et.data),V[X]=wt,H++}r.attributes=V,r.attributesNum=H,r.index=B}function y(){let U=r.newAttributes;for(let F=0,P=U.length;F<P;F++)U[F]=0}function _(U){m(U,0)}function m(U,F){let P=r.newAttributes,B=r.enabledAttributes,V=r.attributeDivisors;P[U]=1,B[U]===0&&(i.enableVertexAttribArray(U),B[U]=1),V[U]!==F&&(i.vertexAttribDivisor(U,F),V[U]=F)}function v(){let U=r.newAttributes,F=r.enabledAttributes;for(let P=0,B=F.length;P<B;P++)F[P]!==U[P]&&(i.disableVertexAttribArray(P),F[P]=0)}function T(U,F,P,B,V,Z,H){H===!0?i.vertexAttribIPointer(U,F,P,V,Z):i.vertexAttribPointer(U,F,P,B,V,Z)}function E(U,F,P,B){y();let V=B.attributes,Z=P.getAttributes(),H=F.defaultAttributeValues;for(let $ in Z){let X=Z[$];if(X.location>=0){let Q=V[$];if(Q===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let Et=Q.normalized,wt=Q.itemSize,Kt=t.get(Q);if(Kt===void 0)continue;let q=Kt.buffer,Mt=Kt.type,Rt=Kt.bytesPerElement,ot=Mt===i.INT||Mt===i.UNSIGNED_INT||Q.gpuType===ko;if(Q.isInterleavedBufferAttribute){let st=Q.data,at=st.isInterleavedBuffer===!0?st.stride:st.itemSize,Wt=Q.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let ft=0;ft<X.locationSize;ft++)m(X.location+ft,st.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let ft=0;ft<X.locationSize;ft++)_(X.location+ft);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ft=0;ft<X.locationSize;ft++)T(X.location+ft,wt/X.locationSize,Mt,Et,at*Rt,(Wt+wt/X.locationSize*ft)*Rt,ot)}else{if(Q.isInstancedBufferAttribute){for(let st=0;st<X.locationSize;st++)m(X.location+st,Q.meshPerAttribute);U.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let st=0;st<X.locationSize;st++)_(X.location+st);i.bindBuffer(i.ARRAY_BUFFER,q);for(let st=0;st<X.locationSize;st++)T(X.location+st,wt/X.locationSize,Mt,Et,wt*Rt,wt/X.locationSize*st*Rt,ot)}}else if(H!==void 0){let Et=H[$];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(X.location,Et);break;case 3:i.vertexAttrib3fv(X.location,Et);break;case 4:i.vertexAttrib4fv(X.location,Et);break;default:i.vertexAttrib1fv(X.location,Et)}}}}v()}function A(){C();for(let U in n){let F=n[U];for(let P in F){let B=F[P];for(let V in B){let Z=B[V];for(let H in Z)h(Z[H].object),delete Z[H];delete B[V]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let P in F){let B=F[P];for(let V in B){let Z=B[V];for(let H in Z)h(Z[H].object),delete Z[H];delete B[V]}}delete n[U.id]}function p(U){for(let F in n){let P=n[F];for(let B in P){let V=P[B];if(V[U.id]===void 0)continue;let Z=V[U.id];for(let H in Z)h(Z[H].object),delete Z[H];delete V[U.id]}}}function x(U){for(let F in n){let P=n[F],B=U.isInstancedMesh===!0?U.id:0,V=P[B];if(V!==void 0){for(let Z in V){let H=V[Z];for(let $ in H)h(H[$].object),delete H[$];delete V[Z]}delete P[B],Object.keys(P).length===0&&delete n[F]}}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:_,disableUnusedAttributes:v}}function Fg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==ai&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let x=p===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Ln&&p!==An&&!x&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:E,maxSamples:A,samples:b}}function Bg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,y=u.clipIntersection,_=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!_)r?h(null):c();else{let v=r?0:n,T=v*4,E=m.clippingState||null;l.value=E,E=h(g,d,T,f);for(let A=0;A!==T;++A)E[A]=e[A];m.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let y=u!==null?u.length:0,_=null;if(y!==0){if(_=l.value,g!==!0||_===null){let m=f+y*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<m)&&(_=new Float32Array(m));for(let T=0,E=f;T!==y;++T,E+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(_,E),_[E+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}var wd=256,zg=3,kg=20,qd=256,Yd=16,Hg=3,Gg=new N,Vg=new Xt,pr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Gg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Vg));let _=new rs(n,s,h);return _.position.copy(o),_.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(wd,fa(t))}_fromTexture(t,e){t.mapping===Hi||t.mapping===os?this._setSize(t.image.length===0?wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wl(t,!1,!1),n=Math.log2(t)-zg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wg(),this._integrationMaterial=Xg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Hg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=qg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Wg(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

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
	`)}function Xg(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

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
	`)}function qg(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kg}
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
	`)}function Yg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===sa||f===ra)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let y=new Ns(g.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===sa||f===ra,y=f===Hi||f===os;if(g||y){let _=e.get(d),m=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new pr(i)),_=g?n.fromEquirectangular(d,_):n.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{let v=d.image;return g&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new pr(i)),_=g?n.fromEquirectangular(d):n.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",h),_.texture):null}}}return d}function o(d,f){return f===sa?d.mapping=Hi:f===ra&&(d.mapping=os),d}function l(d){let f=0,g=6;for(let y=0;y<g;y++)d[y]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Zg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Xn("WebGLRenderer: "+n+" extension not supported."),s}}}function Jg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let _ in g.attributes)t.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(t.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let _ in y)t.update(y[_],i.ARRAY_BUFFER)}function u(g){let y=g.index,_=g.attributes.position,m=0;if(_===void 0)return;let v=y!==null?y.count:_.count-1,T=_.count>=65535?rr:sr,E=new T(Math.ceil(v/3)*6,1),A=E.array;if(y!==null){let p=y.array;m=y.version;for(let x=0,C=0;x<v;x+=3){let w=p[x+0],U=p[x+1],F=p[x+2];A[C++]=w,A[C++]=U,A[C++]=U,A[C++]=F,A[C++]=F,A[C++]=w}}else{m=_.version;for(let p=0,x=0;p<v;p+=3){let C=p+0,w=p+1,U=p+2;A[x++]=C,A[x++]=w,A[x++]=w,A[x++]=U,A[x++]=U,A[x++]=C}}E.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,E)}function d(g){let y=r.get(g);if(y){let _=g.index;_!==null&&y.version<_.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function $g(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let y=0;for(let _=0;_<f;_++)y+=d[_];e.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Kg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jg(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let C=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let E=o.attributes.position.count*T,A=1;E>t.maxTextureSize&&(A=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let b=new Float32Array(E*A*4*u),p=new kr(b,E,A,u);p.type=An,p.needsUpdate=!0;let x=T*4;for(let w=0;w<u;w++){let U=_[w],F=m[w],P=v[w],B=E*A*4*w;for(let V=0;V<U.count;V++){let Z=V*x;f===!0&&(s.fromBufferAttribute(U,V),b[B+Z+0]=s.x,b[B+Z+1]=s.y,b[B+Z+2]=s.z,b[B+Z+3]=0),g===!0&&(s.fromBufferAttribute(F,V),b[B+Z+4]=s.x,b[B+Z+5]=s.y,b[B+Z+6]=s.z,b[B+Z+7]=0),y===!0&&(s.fromBufferAttribute(P,V),b[B+Z+8]=s.x,b[B+Z+9]=s.y,b[B+Z+10]=s.z,b[B+Z+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:p,size:new vt(E,A)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Qg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var t_={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[ia]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function e_(i,t,e,n,s,r){let a=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Be;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let u=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new be(h,u),f=new ws(-1,1,1,-1,0,1),g=null,y=null,_=!1,m,v=null,T=[],E=!1,A=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),l!==null&&l.setSize(b,p);for(let x=0;x<T.length;x++){let C=T[x];C.setSize&&C.setSize(b,p)}},this.setEffects=function(b){T=b,E=T.length>0&&T[0].isRenderPass===!0;let p=a.width,x=a.height;T.length>0&&o===null&&(o=new en(p,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new en(p,x,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&T.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new si(p,x),r===!0&&(c.format=Mi,c.type=Ps)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<T.length;w++){let U=T[w];U.setSize&&U.setSize(p,x),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,p){if(_||b.toneMapping===yi&&T.length===0)return!1;if(v=p,p!==null){let x=p.width,C=p.height;(a.width!==x||a.height!==C)&&this.setSize(x,C)}return E===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=yi,!0},this.hasRenderPass=function(){return E},this.end=function(b){b.toneMapping=m,_=!0;let p=performance.now(),x=(p-A)/1e3;A=p;let C=a,w=o;for(let U=0;U<T.length;U++){let F=T[U];F.enabled!==!1&&(F.render(b,w,C,x),F.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,u.defines={},he.getTransfer(g)===Se&&(u.defines.SRGB_TRANSFER="");let U=t_[y];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(v),b.render(d,f),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Zd=new Tn,Jd=new si(1,1),$d=new qr(1),Kd=new kr,jd=new po,Qd=new Wr,Ad=[],Rd=[],Cd=new Float32Array(16),Id=new Float32Array(9),Pd=new Float32Array(4);function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Pd.set(n),i.uniformMatrix2fv(this.addr,!1,Pd),sn(e,n)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Id.set(n),i.uniformMatrix3fv(this.addr,!1,Id),sn(e,n)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Cd.set(n),i.uniformMatrix4fv(this.addr,!1,Cd),sn(e,n)}}function c_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function f_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function Cl(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Cl(Jd):r=Zd,e.setTexture2D(t||r,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jd,s)}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cl($d):r=Qd,e.setTextureCube(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kd,s)}function M_(i){switch(i){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return d_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}function S_(i,t){i.uniform1fv(this.addr,t)}function b_(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function E_(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function T_(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function w_(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A_(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R_(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C_(i,t){i.uniform1iv(this.addr,t)}function I_(i,t){i.uniform2iv(this.addr,t)}function P_(i,t){i.uniform3iv(this.addr,t)}function L_(i,t){i.uniform4iv(this.addr,t)}function N_(i,t){i.uniform1uiv(this.addr,t)}function D_(i,t){i.uniform2uiv(this.addr,t)}function U_(i,t){i.uniform3uiv(this.addr,t)}function F_(i,t){i.uniform4uiv(this.addr,t)}function O_(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Cl(Jd):a=Zd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function B_(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||jd,r[a])}function z_(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Cl($d):a=Qd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function k_(i,t,e){let n=this.cache,s=t.length,r=Rl(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kd,r[a])}function H_(i){switch(i){case 5126:return S_;case 35664:return b_;case 35665:return E_;case 35666:return T_;case 35674:return w_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return I_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return N_;case 36294:return D_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return k_}}var vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M_(e.type)}},yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Ld(i,t){i.seq.push(t),i.map[t.id]=t}function G_(i,t,e){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),a=gh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ld(e,c===void 0?new vh(o,i,t):new yh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Mh(o),Ld(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);G_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Nd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var V_=37297,W_=0;function X_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dd=new Qt;function q_(i){he._getMatrix(Dd,he.workingColorSpace,i);let t=`mat3( ${Dd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ud(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+X_(i.getShaderSource(t),o)}else return r}function Y_(i,t){let e=q_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z_={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Yc]:"ACESFilmic",[ia]:"AgX",[Jc]:"Neutral",[Zc]:"Custom"};function J_(i,t){let e=Z_[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new N;function $_(){he.getLuminanceCoefficients(El);let i=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function j_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ma(i){return i!==""}function Fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(tx,ex)}function ex(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sh(e)}var nx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bd(i){return i.replace(nx,ix)}function ix(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var sx={[As]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function rx(i){return sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ax={[os]:"ENVMAP_MODE_REFRACTION"};function ox(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ax[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lx={[Bo]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};function cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lx[i.combine]||"ENVMAP_BLENDING_NONE"}function hx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=rx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ox(e),u=cx(e),d=K_(e),f=j_(r),g=s.createProgram(),y,_,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ma).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ma).join(`
`),_.length>0&&(_+=`
`)):(y=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),_=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?re.tonemapping_pars_fragment:"",e.toneMapping!==yi?J_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,Y_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),a=Sh(a),a=Fd(a,e),a=Od(a,e),o=Sh(o),o=Fd(o,e),o=Od(o,e),a=Bd(a),o=Bd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let v=m+y+a,T=m+_+o,E=Nd(s,s.VERTEX_SHADER,v),A=Nd(s,s.FRAGMENT_SHADER,T);s.attachShader(g,E),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(w){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(A)||"",B=U.trim(),V=F.trim(),Z=P.trim(),H=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,E,A);else{let X=Ud(s,E,"vertex"),Q=Ud(s,A,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+X+`
`+Q)}else B!==""?Yt("WebGLProgram: Program Info Log:",B):(V===""||Z==="")&&($=!1);$&&(w.diagnostics={runnable:H,programLog:B,vertexShader:{log:V,prefix:y},fragmentShader:{log:Z,prefix:_}})}s.deleteShader(E),s.deleteShader(A),p=new fr(s,g),x=Q_(s,g)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let x;this.getAttributes=function(){return x===void 0&&b(this),x};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,V_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}var ux=0,bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eh(t),e.set(t,n)),n}},Eh=class{constructor(t){this.id=ux++,this.code=t,this.usedTimes=0}};function dx(i){return i===ls||i===ha||i===ua}function fx(i,t,e,n,s,r){let a=new nr,o=new bh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,x,C,w,U,F){let P=w.fog,B=U.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,Z=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||V,Z),$=d[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Yt("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let Q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Et=Q!==void 0?Q.length:0,wt=0;B.morphAttributes.position!==void 0&&(wt=1),B.morphAttributes.normal!==void 0&&(wt=2),B.morphAttributes.color!==void 0&&(wt=3);let Kt,q,Mt,Rt;if($){let yt=bi[$];Kt=yt.vertexShader,q=yt.fragmentShader}else{Kt=p.vertexShader,q=p.fragmentShader;let yt=o.getVertexShaderStage(p),ee=o.getFragmentShaderStage(p);o.update(p,yt,ee),Mt=yt.id,Rt=ee.id}let ot=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),at=U.isInstancedMesh===!0,Wt=U.isBatchedMesh===!0,ft=!!p.map,It=!!p.matcap,Bt=!!H,bt=Bt&&H.isPMREMTexture===!0,pe=!!p.aoMap,ve=!!p.lightMap,Ee=!!p.bumpMap&&p.wireframe===!1,ye=!!p.normalMap,Qe=!!p.displacementMap,le=!!p.emissiveMap,Ae=!!p.metalnessMap,ue=!!p.roughnessMap,ze=p.anisotropy>0,O=p.clearcoat>0,vn=p.diffuseRoughness>0,me=p.dispersion>0,Pe=p.retroreflectivity>0,_t=p.iridescence>0,Ge=p.sheen>0,Ot=p.transmission>0,Jt=ze&&!!p.anisotropyMap,R=O&&!!p.clearcoatMap,M=O&&!!p.clearcoatNormalMap,z=O&&!!p.clearcoatRoughnessMap,nt=vn&&!!p.diffuseRoughnessMap,j=_t&&!!p.iridescenceMap,ut=_t&&!!p.iridescenceThicknessMap,ht=Ge&&!!p.sheenColorMap,K=Ge&&!!p.sheenRoughnessMap,Y=!!p.specularMap,pt=!!p.specularColorMap,Pt=!!p.specularIntensityMap,I=Ot&&!!p.transmissionMap,J=Ot&&!!p.thicknessMap,it=!!p.gradientMap,ct=!!p.alphaMap,gt=p.alphaTest>0,St=!!p.alphaHash,Vt=!!p.extensions,rt=yi;p.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(rt=i.toneMapping);let jt=bt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Dt={shaderID:$,shaderType:p.type,shaderName:p.name,vertexShader:Kt,fragmentShader:q,defines:p.defines,customVertexShaderID:Mt,customFragmentShaderID:Rt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:Wt,batchingColor:Wt&&U._colorsTexture!==null,instancing:at,instancingColor:at&&U.instanceColor!==null,instancingMorph:at&&U.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ft,matcap:It,envMap:Bt,envMapMode:Bt&&H.mapping,envMapPMREM:bt,envMapMaxLod:bt?jt.length-1:null,envMapSize:bt?jt[0].width:null,aoMap:pe,lightMap:ve,bumpMap:Ee,normalMap:ye,displacementMap:Qe,emissiveMap:le,normalMapObjectSpace:ye&&p.normalMapType===rd,normalMapTangentSpace:ye&&p.normalMapType===da,packedNormalMap:ye&&p.normalMapType===da&&dx(p.normalMap.format),metalnessMap:Ae,roughnessMap:ue,anisotropy:ze,anisotropyMap:Jt,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:vn,diffuseRoughnessMap:nt,dispersion:me,retroreflection:Pe,iridescence:_t,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:Ge,sheenColorMap:ht,sheenRoughnessMap:K,specularMap:Y,specularColorMap:pt,specularIntensityMap:Pt,transmission:Ot,transmissionMap:I,thicknessMap:J,gradientMap:it,opaque:p.transparent===!1&&p.blending===hr&&p.alphaToCoverage===!1,alphaMap:ct,alphaTest:gt,alphaHash:St,combine:p.combine,mapUv:ft&&f(p.map.channel),aoMapUv:pe&&f(p.aoMap.channel),lightMapUv:ve&&f(p.lightMap.channel),bumpMapUv:Ee&&f(p.bumpMap.channel),normalMapUv:ye&&f(p.normalMap.channel),displacementMapUv:Qe&&f(p.displacementMap.channel),emissiveMapUv:le&&f(p.emissiveMap.channel),metalnessMapUv:Ae&&f(p.metalnessMap.channel),roughnessMapUv:ue&&f(p.roughnessMap.channel),anisotropyMapUv:Jt&&f(p.anisotropyMap.channel),clearcoatMapUv:R&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(p.sheenRoughnessMap.channel),specularMapUv:Y&&f(p.specularMap.channel),specularColorMapUv:pt&&f(p.specularColorMap.channel),specularIntensityMapUv:Pt&&f(p.specularIntensityMap.channel),transmissionMapUv:I&&f(p.transmissionMap.channel),thicknessMapUv:J&&f(p.thicknessMap.channel),alphaMapUv:ct&&f(p.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||ze),vertexNormals:!!B.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!B.attributes.uv&&(ft||ct),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||B.attributes.normal===void 0&&ye===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:wt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:ft&&p.map.isVideoTexture===!0&&he.getTransfer(p.map.colorSpace)===Se,decodeVideoTextureEmissive:le&&p.emissiveMap.isVideoTexture===!0&&he.getTransfer(p.emissiveMap.colorSpace)===Se,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Pn,flipSided:p.side===fn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Vt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&p.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function y(p){let x=[];if(p.shaderID?x.push(p.shaderID):(x.push(p.customVertexShaderID),x.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)x.push(C),x.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(_(x,p),m(x,p)),x.push(p.customProgramCacheKey),x.join()}function _(p,x){p.push(x.precision),p.push(x.outputColorSpace),p.push(x.envMapMode),p.push(x.envMapPMREM),p.push(x.envMapMaxLod),p.push(x.envMapSize),p.push(x.mapUv),p.push(x.alphaMapUv),p.push(x.lightMapUv),p.push(x.aoMapUv),p.push(x.bumpMapUv),p.push(x.normalMapUv),p.push(x.displacementMapUv),p.push(x.emissiveMapUv),p.push(x.metalnessMapUv),p.push(x.roughnessMapUv),p.push(x.anisotropyMapUv),p.push(x.clearcoatMapUv),p.push(x.clearcoatNormalMapUv),p.push(x.clearcoatRoughnessMapUv),p.push(x.diffuseRoughnessMapUv),p.push(x.iridescenceMapUv),p.push(x.iridescenceThicknessMapUv),p.push(x.sheenColorMapUv),p.push(x.sheenRoughnessMapUv),p.push(x.specularMapUv),p.push(x.specularColorMapUv),p.push(x.specularIntensityMapUv),p.push(x.transmissionMapUv),p.push(x.thicknessMapUv),p.push(x.combine),p.push(x.fogExp2),p.push(x.sizeAttenuation),p.push(x.morphTargetsCount),p.push(x.numSunLights),p.push(x.numDirLights),p.push(x.numPointLights),p.push(x.numSpotLights),p.push(x.numSpotLightMaps),p.push(x.numHemiLights),p.push(x.numRectAreaLights),p.push(x.numSunLightShadows),p.push(x.numDirLightShadows),p.push(x.numPointLightShadows),p.push(x.numSpotLightShadows),p.push(x.numSpotLightShadowsWithMaps),p.push(x.numLightProbeGrids),p.push(x.shadowMapType),p.push(x.toneMapping),p.push(x.numClippingPlanes),p.push(x.numClipIntersection),p.push(x.depthPacking)}function m(p,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function v(p){let x=d[p.type],C;if(x){let w=bi[x];C=yd.clone(w.uniforms)}else C=p.uniforms;return C}function T(p,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new hx(i,x,p,s),c.push(C),h.set(x,C)),C}function E(p){if(--p.usedTimes===0){let x=c.indexOf(p);c[x]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:b}}function px(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function kd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,y,_,m){let v=i[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:_,group:m},i[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=y,v.renderOrder=d.renderOrder,v.z=_,v.group=m),t++,v}function l(d,f,g,y,_,m,v){v.reversedDepth===!0&&(_=-_);let T=o(d,f,g,y,_,m);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):e.push(T)}function c(d,f,g,y,_,m){let v=o(d,f,g,y,_,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||mx),n.length>1&&n.sort(f||kd),s.length>1&&s.sort(f||kd)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Hd,i.set(n,[a])):s>=r.length?(a=new Hd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Xt};break;case"SpotLight":e={position:new N,direction:new N,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mx(i){let t=new _x,e=xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0,f=0,g=0,y=0,_=0,m=0,v=0,T=0,E=0,A=0,b=0,p=0,x=0,C=0;c.sort(yx);for(let U=0,F=c.length;U<F;U++){let P=c[U],B=P.color,V=P.intensity,Z=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ls?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*V,u+=B.g*V,d+=B.b*V;else if(P.isSunLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Q=e.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=H;let Et=X.getViewportCount();for(let wt=0;wt<Et;wt++)n.sunShadowMatrix[y+wt]=X.getMatrix(wt),n.sunShadowCascade[y+wt]=X._cascadeData[wt];y+=Et,g++}n.sun[f]=$,f++}else if(P.isDirectionalLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,Q=e.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[_]=Q,n.directionalShadowMap[_]=H,n.directionalShadowMatrix[_]=P.shadow.matrix,A++}n.directional[_]=$,_++}else if(P.isSpotLight){let $=t.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(B).multiplyScalar(V),$.distance=Z,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[v]=$;let X=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,X.updateMatrices(P),P.castShadow&&C++),n.spotLightMatrix[v]=X.matrix,P.castShadow){let Q=e.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=H,p++}v++}else if(P.isRectAreaLight){let $=t.get(P);$.color.copy(B).multiplyScalar(V),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=$,T++}else if(P.isPointLight){let $=t.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let X=P.shadow,Q=e.get(P);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=P.shadow.matrix,b++}n.point[m]=$,m++}else if(P.isHemisphereLight){let $=t.get(P);$.skyColor.copy(P.color).multiplyScalar(V),$.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[E]=$,E++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==_||w.pointLength!==m||w.spotLength!==v||w.rectAreaLength!==T||w.hemiLength!==E||w.numSunShadows!==g||w.numDirectionalShadows!==A||w.numPointShadows!==b||w.numSpotShadows!==p||w.numSpotMaps!==x)&&(n.sun.length=f,n.directional.length=_,n.spot.length=v,n.rectArea.length=T,n.point.length=m,n.hemi.length=E,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+x-C,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=C,w.sunLength=f,w.directionalLength=_,w.pointLength=m,w.spotLength=v,w.rectAreaLength=T,w.hemiLength=E,w.numSunShadows=g,w.numDirectionalShadows=A,w.numPointShadows=b,w.numSpotShadows=p,w.numSpotMaps=x,n.version=vx++)}function l(c,h){let u=0,d=0,f=0,g=0,y=0,_=0,m=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let E=c[v];if(E.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),u++}else if(E.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(E.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(E.width*.5,0,0),A.halfHeight.set(0,E.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(E.matrixWorld),A.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){let A=n.hemi[_];A.direction.setFromMatrixPosition(E.matrixWorld),A.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Gd(i){let t=new Mx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Sx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gd(i),t.set(s,[o])):r>=a.length?(o=new Gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ex=`uniform sampler2D shadow_pass;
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
}`,Tx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],wx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Vd=new oe,pa=new N,_h=new N;function Ax(i,t,e){let n=new Qi,s=new vt,r=new vt,a=new we,o=new To,l=new wo,c={},h=e.maxTextureSize,u={[as]:fn,[fn]:as,[Pn]:Pn},d=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:bx,fragmentShader:Ex}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new be(g,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let m=this.type;this.render=function(b,p,x){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||b.length===0)return;this.type===Fu&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Rs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=m!==this.type;P&&p.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=b.length;B<V;B++){let Z=b[B],H=Z.shadow;if(H===void 0){Yt("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let $=H.getFrameExtents();s.multiply($),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===cr){if(Z.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new en(s.x,s.y,{format:ls,type:Rn,minFilter:En,magFilter:En,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new si(s.x,s.y,An),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=mi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We}else Z.isPointLight?(H.map=new Ns(s.x),H.map.depthTexture=new qr(s.x,On)):(H.map=new en(s.x,s.y),H.map.depthTexture=new si(s.x,s.y,On)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=mi,this.type===As?(H.map.depthTexture.compareFunction=X?rh:sh,H.map.depthTexture.minFilter=En,H.map.depthTexture.magFilter=En):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=We,H.map.depthTexture.magFilter=We);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Z.isPointLight!==!0&&H.updateMatrices(Z,x);let Et=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:x.layers;for(let wt=0;wt<Q;wt++){let Kt=H.getCamera(wt);if(Z.isPointLight){let q=H.camera,Mt=H.matrix,Rt=Z.distance||q.far;Rt!==q.far&&(q.far=Rt,q.updateProjectionMatrix()),pa.setFromMatrixPosition(Z.matrixWorld),q.position.copy(pa),_h.copy(q.position),_h.add(Tx[wt]),q.up.copy(wx[wt]),q.lookAt(_h),q.updateMatrixWorld(),Mt.makeTranslation(-pa.x,-pa.y,-pa.z),Vd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Vd,q.coordinateSystem,q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(H.map),i.clear());let q=H.getViewport(wt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(a)}n=H.getFrustum(wt),E(p,x,Kt,Z,Et,this.type)}H.isPointLightShadow!==!0&&this.type===cr&&v(H,x),H.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(C,w,U)};function v(b,p){let x=t.update(y);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new en(s.x,s.y,{format:ls,type:Rn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,x,d,y,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,x,f,y,null)}function T(b,p,x,C){let w=null,U=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)w=U;else if(w=x.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let F=w.uuid,P=p.uuid,B=c[F];B===void 0&&(B={},c[F]=B);let V=B[P];V===void 0&&(V=w.clone(),B[P]=V,p.addEventListener("dispose",A)),w=V}if(w.visible=p.visible,w.wireframe=p.wireframe,C===cr?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:u[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,x.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let F=i.properties.get(w);F.light=x}return w}function E(b,p,x,C,w,U){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===cr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let B=t.update(b),V=b.material;if(Array.isArray(V)){let Z=B.groups;for(let H=0,$=Z.length;H<$;H++){let X=Z[H],Q=V[X.materialIndex];if(Q&&Q.visible){let Et=T(b,Q,C,U);b.onBeforeShadow(i,b,p,x,B,Et,X),i.renderBufferDirect(x,null,B,Et,b,X),b.onAfterShadow(i,b,p,x,B,Et,X)}}}else if(V.visible){let Z=T(b,V,C,U);b.onBeforeShadow(i,b,p,x,B,Z,null),i.renderBufferDirect(x,null,B,Z,b,null),b.onAfterShadow(i,b,p,x,B,Z,null)}}let P=b.children;for(let B=0,V=P.length;B<V;B++)E(P[B],p,x,C,w,U)}function A(b){b.target.removeEventListener("dispose",A);for(let x in c){let C=c[x],w=b.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function Rx(i,t){function e(){let I=!1,J=new we,it=null,ct=new we(0,0,0,0);return{setMask:function(gt){it!==gt&&!I&&(i.colorMask(gt,gt,gt,gt),it=gt)},setLocked:function(gt){I=gt},setClear:function(gt,St,Vt,rt,jt){jt===!0&&(gt*=rt,St*=rt,Vt*=rt),J.set(gt,St,Vt,rt),ct.equals(J)===!1&&(i.clearColor(gt,St,Vt,rt),ct.copy(J))},reset:function(){I=!1,it=null,ct.set(-1,0,0,0)}}}function n(){let I=!1,J=!1,it=null,ct=null,gt=null;return{setReversed:function(St){if(J!==St){let Vt=t.get("EXT_clip_control");St?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),J=St;let rt=gt;gt=null,this.setClear(rt)}},getReversed:function(){return J},setTest:function(St){St?st(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(St){it!==St&&!I&&(i.depthMask(St),it=St)},setFunc:function(St){if(J&&(St=gd[St]),ct!==St){switch(St){case no:i.depthFunc(i.NEVER);break;case io:i.depthFunc(i.ALWAYS);break;case so:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case ro:i.depthFunc(i.EQUAL);break;case ao:i.depthFunc(i.GEQUAL);break;case oo:i.depthFunc(i.GREATER);break;case lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=St}},setLocked:function(St){I=St},setClear:function(St){gt!==St&&(gt=St,J&&(St=1-St),i.clearDepth(St))},reset:function(){I=!1,it=null,ct=null,gt=null,J=!1}}}function s(){let I=!1,J=null,it=null,ct=null,gt=null,St=null,Vt=null,rt=null,jt=null;return{setTest:function(Dt){I||(Dt?st(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Dt){J!==Dt&&!I&&(i.stencilMask(Dt),J=Dt)},setFunc:function(Dt,yt,ee){(it!==Dt||ct!==yt||gt!==ee)&&(i.stencilFunc(Dt,yt,ee),it=Dt,ct=yt,gt=ee)},setOp:function(Dt,yt,ee){(St!==Dt||Vt!==yt||rt!==ee)&&(i.stencilOp(Dt,yt,ee),St=Dt,Vt=yt,rt=ee)},setLocked:function(Dt){I=Dt},setClear:function(Dt){jt!==Dt&&(i.clearStencil(Dt),jt=Dt)},reset:function(){I=!1,J=null,it=null,ct=null,gt=null,St=null,Vt=null,rt=null,jt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],y=null,_=!1,m=null,v=null,T=null,E=null,A=null,b=null,p=null,x=new Xt(0,0,0),C=0,w=!1,U=null,F=null,P=null,B=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=$>=2);let Q=null,Et={},wt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),q=new we().fromArray(wt),Mt=new we().fromArray(Kt);function Rt(I,J,it,ct){let gt=new Uint8Array(4),St=i.createTexture();i.bindTexture(I,St),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<it;Vt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(J+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return St}let ot={};ot[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(i.DEPTH_TEST),a.setFunc(js),ye(!1),Qe(Bc),st(i.CULL_FACE),ve(Rs);function st(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function at(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function Wt(I,J){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[I]===J?!1:(i.bindFramebuffer(I,J),d[I]=J,!0)}function ft(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function It(I,J){let it=g,ct=!1;if(I){it=f.get(J),it===void 0&&(it=[],f.set(J,it));let gt=I.textures;if(it.length!==gt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Vt=gt.length;St<Vt;St++)it[St]=i.COLOR_ATTACHMENT0+St;it.length=gt.length,ct=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,ct=!0);ct&&i.drawBuffers(it)}function Bt(I){return y!==I?(i.useProgram(I),y=I,!0):!1}let bt={[Cs]:i.FUNC_ADD,[Bu]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};bt[ku]=i.MIN,bt[Hu]=i.MAX;let pe={[Gu]:i.ZERO,[Vu]:i.ONE,[Wu]:i.SRC_COLOR,[Gc]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[qu]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Qu]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(I,J,it,ct,gt,St,Vt,rt,jt,Dt){if(I===Rs){_===!0&&(at(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),I!==Ou){if(I!==m||Dt!==w){if((v!==Cs||A!==Cs)&&(i.blendEquation(i.FUNC_ADD),v=Cs,A=Cs),Dt)switch(I){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",I);break}else switch(I){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",I);break}T=null,E=null,b=null,p=null,x.set(0,0,0),C=0,m=I,w=Dt}return}gt=gt||J,St=St||it,Vt=Vt||ct,(J!==v||gt!==A)&&(i.blendEquationSeparate(bt[J],bt[gt]),v=J,A=gt),(it!==T||ct!==E||St!==b||Vt!==p)&&(i.blendFuncSeparate(pe[it],pe[ct],pe[St],pe[Vt]),T=it,E=ct,b=St,p=Vt),(rt.equals(x)===!1||jt!==C)&&(i.blendColor(rt.r,rt.g,rt.b,jt),x.copy(rt),C=jt),m=I,w=!1}function Ee(I,J){I.side===Pn?at(i.CULL_FACE):st(i.CULL_FACE);let it=I.side===fn;J&&(it=!it),ye(it),I.blending===hr&&I.transparent===!1?ve(Rs):ve(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ae(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function Qe(I){I!==Du?(st(i.CULL_FACE),I!==F&&(I===Bc?i.cullFace(i.BACK):I===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),F=I}function le(I){I!==P&&(H&&i.lineWidth(I),P=I)}function Ae(I,J,it){I?(st(i.POLYGON_OFFSET_FILL),(B!==J||V!==it)&&(B=J,V=it,a.getReversed()&&(J=-J,it=-it),i.polygonOffset(J,it))):at(i.POLYGON_OFFSET_FILL)}function ue(I){I?st(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function ze(I){I===void 0&&(I=i.TEXTURE0+Z-1),Q!==I&&(i.activeTexture(I),Q=I)}function O(I,J,it){it===void 0&&(Q===null?it=i.TEXTURE0+Z-1:it=Q);let ct=Et[it];ct===void 0&&(ct={type:void 0,texture:void 0},Et[it]=ct),(ct.type!==I||ct.texture!==J)&&(Q!==it&&(i.activeTexture(it),Q=it),i.bindTexture(I,J||ot[I]),ct.type=I,ct.texture=J)}function vn(){let I=Et[Q];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function _t(){try{i.texSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function Ot(){try{i.compressedTexSubImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function Jt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function R(){try{i.texStorage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function M(){try{i.texStorage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function z(){try{i.texImage2D(...arguments)}catch(I){qt("WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){qt("WebGLState:",I)}}function j(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function ut(I,J){u[I]!==J&&(i.pixelStorei(I,J),u[I]=J)}function ht(I){q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function K(I){Mt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Mt.copy(I))}function Y(I,J){let it=c.get(J);it===void 0&&(it=new WeakMap,c.set(J,it));let ct=it.get(I);ct===void 0&&(ct=i.getUniformBlockIndex(J,I.name),i.uniformBlockBinding(J,ct,ct),it.set(I,ct))}function pt(I,J,it){let gt=c.get(J).get(I);l[gt]!==it&&(i.bindBufferBase(i.UNIFORM_BUFFER,gt,it),l[gt]=it)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,Et={},d={},l={},f=new WeakMap,g=[],y=null,_=!1,m=null,v=null,T=null,E=null,A=null,b=null,p=null,x=new Xt(0,0,0),C=0,w=!1,U=null,F=null,P=null,B=null,V=null,q.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:at,bindFramebuffer:Wt,getBoundFramebuffer:ft,drawBuffers:It,useProgram:Bt,setBlending:ve,setMaterial:Ee,setFlipSided:ye,setCullFace:Qe,setLineWidth:le,setPolygonOffset:Ae,setScissorTest:ue,activeTexture:ze,bindTexture:O,unbindTexture:vn,compressedTexImage2D:me,compressedTexImage3D:Pe,texImage2D:z,texImage3D:nt,pixelStorei:ut,getParameter:j,updateUBOMapping:Y,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:M,texSubImage2D:_t,texSubImage3D:Ge,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Jt,scissor:ht,viewport:K,reset:Pt}}function Cx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return _?new OffscreenCanvas(R,M):zr("canvas")}function v(R,M,z){let nt=1,j=Jt(R);if((j.width>z||j.height>z)&&(nt=z/Math.max(j.width,j.height)),nt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(nt*j.width),ht=Math.floor(nt*j.height);d===void 0&&(d=m(ut,ht));let K=M?m(ut,ht):d;return K.width=ut,K.height=ht,K.getContext("2d").drawImage(R,0,0,ut,ht),Yt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+ht+")."),K}else return"data"in R&&Yt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function T(R){return R.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function E(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(R,M,z,nt,j,ut=!1){if(R!==null){if(i[R]!==void 0)return i[R];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ht;nt&&(ht=t.get("EXT_texture_norm16"),ht||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8),z===i.UNSIGNED_SHORT&&ht&&(K=ht.R16_EXT),z===i.SHORT&&ht&&(K=ht.R16_SNORM_EXT)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),M===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8),z===i.UNSIGNED_SHORT&&ht&&(K=ht.RG16_EXT),z===i.SHORT&&ht&&(K=ht.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),M===i.RGB&&(z===i.UNSIGNED_SHORT&&ht&&(K=ht.RGB16_EXT),z===i.SHORT&&ht&&(K=ht.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),M===i.RGBA){let Y=ut?Br:he.getTransfer(j);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=Y===Se?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ht&&(K=ht.RGBA16_EXT),z===i.SHORT&&ht&&(K=ht.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function p(R,M){let z;return R?M===null||M===On||M===Ps?z=i.DEPTH24_STENCIL8:M===An?z=i.DEPTH32F_STENCIL8:M===ur&&(z=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===On||M===Ps?z=i.DEPTH_COMPONENT24:M===An?z=i.DEPTH_COMPONENT32F:M===ur&&(z=i.DEPTH_COMPONENT16),z}function x(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==We&&R.minFilter!==En?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function C(R){let M=new WeakRef(R);n.get(R).__ref=M,g.add(M),y.register(R,M,M)}function w(R){let M=n.get(R).__ref;M!==void 0&&(g.delete(M),y.unregister(M))}function U(R){P(R.target)}function F(R){B(R.target)}function P(R){R.removeEventListener("dispose",U),w(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function B(R){R.removeEventListener("dispose",F),w(R),$(R)}function V(){for(let R of g){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):P(M))}g.clear(),u.clear()}function Z(R){let M=n.get(R);if(M.__webglInit===void 0)return;let z=R.source,nt=f.get(z);if(nt){let j=nt[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(R),Object.keys(nt).length===0&&f.delete(z)}n.remove(R)}function H(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let z=R.source,nt=f.get(z);delete nt[M.__cacheKey],a.memory.textures--}function $(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let z=R.depthTexture;if(z&&z.renderTarget===R&&P(z),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ut=0;ut<M.__webglFramebuffer[j].length;ut++)i.deleteFramebuffer(M.__webglFramebuffer[j][ut]);else i.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)i.deleteFramebuffer(M.__webglFramebuffer[j]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let nt=R.textures;for(let j=0,ut=nt.length;j<ut;j++){let ht=n.get(nt[j]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(nt[j])}n.remove(R)}let X=0;function Q(){X=0}function Et(){return X}function wt(R){X=R}function Kt(){let R=X;return R>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Mt(R,M){let z=n.get(R);if(R.isVideoTexture&&Ge(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let nt=R.image;if(nt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(z,R,M);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function Rt(R,M){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ve(z,R,M);return}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function ot(R,M){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){ve(z,R,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function st(R,M){let z=n.get(R);if(R.version>0&&z.__version!==R.version){Ee(z,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let at={[Oi]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},Wt={[We]:i.NEAREST,[zo]:i.NEAREST_MIPMAP_NEAREST,[Kc]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[id]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},ft={[od]:i.NEVER,[ah]:i.ALWAYS,[ld]:i.LESS,[sh]:i.LEQUAL,[cd]:i.EQUAL,[rh]:i.GEQUAL,[hd]:i.GREATER,[ud]:i.NOTEQUAL};function It(R,M){let z=M.magFilter,nt=M.minFilter;if(M.type===An&&M.format!==mi&&M.format!==Mi&&t.has("OES_texture_float_linear")===!1&&((z!==We||nt!==We&&nt!==zo)&&Xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=We,nt=nt!==We&&nt!==En&&M.mipmaps.length>0?zo:We),i.texParameteri(R,i.TEXTURE_WRAP_S,at[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,at[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,at[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Wt[z]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Wt[nt]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===We||M.minFilter!==Kc&&M.minFilter!==Is||M.type===An&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Bt(R,M){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",U),C(M));let nt=M.source,j=f.get(nt);j===void 0&&(j={},f.set(nt,j));let ut=q(M);if(ut!==R.__cacheKey){j[ut]===void 0&&(j[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[ut].usedTimes++;let ht=j[R.__cacheKey];ht!==void 0&&(j[R.__cacheKey].usedTimes--,ht.usedTimes===0&&H(M)),R.__cacheKey=ut,R.__webglTexture=j[ut].texture}return z}function bt(R,M,z){return Math.floor(Math.floor(R/z)/M)}function pe(R,M,z,nt){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,z,nt,M.data);else{ut.sort((Pt,I)=>Pt.start-I.start);let ht=0;for(let Pt=1;Pt<ut.length;Pt++){let I=ut[ht],J=ut[Pt],it=I.start+I.count,ct=bt(J.start,M.width,4),gt=bt(I.start,M.width,4);J.start<=it+1&&ct===gt&&bt(J.start+J.count-1,M.width,4)===ct?I.count=Math.max(I.count,J.start+J.count-I.start):(++ht,ut[ht]=J)}ut.length=ht+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Y=e.getParameter(i.UNPACK_SKIP_PIXELS),pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Pt=0,I=ut.length;Pt<I;Pt++){let J=ut[Pt],it=Math.floor(J.start/4),ct=Math.ceil(J.count/4),gt=it%M.width,St=Math.floor(it/M.width),Vt=ct,rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,gt,St,Vt,rt,z,nt,M.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(i.UNPACK_SKIP_ROWS,pt)}}function ve(R,M,z){let nt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(nt=i.TEXTURE_3D);let j=Bt(R,M),ut=M.source;e.bindTexture(nt,R.__webglTexture,i.TEXTURE0+z);let ht=n.get(ut);if(ut.version!==ht.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let rt=he.getPrimaries(he.workingColorSpace),jt=M.colorSpace===Gi?null:he.getPrimaries(M.colorSpace),Dt=M.colorSpace===Gi||rt===jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Y=v(M.image,!1,s.maxTextureSize);Y=Ot(M,Y);let pt=r.convert(M.format,M.colorSpace),Pt=r.convert(M.type),I=b(M.internalFormat,pt,Pt,M.normalized,M.colorSpace,M.isVideoTexture);It(nt,M);let J,it=M.mipmaps,ct=M.isVideoTexture!==!0,gt=ht.__version===void 0||j===!0,St=ut.dataReady,Vt=x(M,Y);if(M.isDepthTexture)I=p(M.format===Mi,M.type),gt&&(ct?e.texStorage2D(i.TEXTURE_2D,1,I,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,I,Y.width,Y.height,0,pt,Pt,null));else if(M.isDataTexture)if(it.length>0){ct&&gt&&e.texStorage2D(i.TEXTURE_2D,Vt,I,it[0].width,it[0].height);for(let rt=0,jt=it.length;rt<jt;rt++)J=it[rt],ct?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,J.width,J.height,pt,Pt,J.data):e.texImage2D(i.TEXTURE_2D,rt,I,J.width,J.height,0,pt,Pt,J.data);M.generateMipmaps=!1}else ct?(gt&&e.texStorage2D(i.TEXTURE_2D,Vt,I,Y.width,Y.height),St&&pe(M,Y,pt,Pt)):e.texImage2D(i.TEXTURE_2D,0,I,Y.width,Y.height,0,pt,Pt,Y.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ct&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,I,it[0].width,it[0].height,Y.depth);for(let rt=0,jt=it.length;rt<jt;rt++)if(J=it[rt],M.format!==ai)if(pt!==null)if(ct){if(St)if(M.layerUpdates.size>0){let Dt=mh(J.width,J.height,M.format,M.type);for(let yt of M.layerUpdates){let ee=J.data.subarray(yt*Dt/J.data.BYTES_PER_ELEMENT,(yt+1)*Dt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,yt,J.width,J.height,1,pt,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Y.depth,pt,J.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,I,J.width,J.height,Y.depth,0,J.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,J.width,J.height,Y.depth,pt,Pt,J.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,I,J.width,J.height,Y.depth,0,pt,Pt,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ct&&gt&&e.texStorage2D(i.TEXTURE_2D,Vt,I,it[0].width,it[0].height);for(let rt=0,jt=it.length;rt<jt;rt++)J=it[rt],M.format!==ai?pt!==null?ct?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,J.width,J.height,pt,J.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,I,J.width,J.height,0,J.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,J.width,J.height,pt,Pt,J.data):e.texImage2D(i.TEXTURE_2D,rt,I,J.width,J.height,0,pt,Pt,J.data)}else if(M.isDataArrayTexture)if(ct){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Vt,I,Y.width,Y.height,Y.depth),St)if(M.layerUpdates.size>0){let rt=mh(Y.width,Y.height,M.format,M.type);for(let jt of M.layerUpdates){let Dt=Y.data.subarray(jt*rt/Y.data.BYTES_PER_ELEMENT,(jt+1)*rt/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,jt,Y.width,Y.height,1,pt,Pt,Dt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,pt,Pt,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Y.width,Y.height,Y.depth,0,pt,Pt,Y.data);else if(M.isData3DTexture)ct?(gt&&e.texStorage3D(i.TEXTURE_3D,Vt,I,Y.width,Y.height,Y.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,pt,Pt,Y.data)):e.texImage3D(i.TEXTURE_3D,0,I,Y.width,Y.height,Y.depth,0,pt,Pt,Y.data);else if(M.isFramebufferTexture){if(gt)if(ct)e.texStorage2D(i.TEXTURE_2D,Vt,I,Y.width,Y.height);else{let rt=Y.width,jt=Y.height;for(let Dt=0;Dt<Vt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,I,rt,jt,0,pt,Pt,null),rt>>=1,jt>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let rt=i.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==rt){rt.appendChild(Y),u.add(M),rt.onpaint=ee=>{let ke=ee.changedElements;for(let yn of u)ke.includes(yn.image)&&(yn.needsUpdate=!0)},rt.requestPaint();return}let jt;try{jt=rt.getElementImageDefaultSize(Y)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;rt.requestPaint();return}let Dt=Math.ceil(jt.width),yt=Math.ceil(jt.height);if(Dt===0||yt===0)return;(gt||R.__width!==Dt||R.__height!==yt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,yt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Dt,R.__height=yt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Y,{width:Dt,height:yt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(it.length>0){if(ct&&gt){let rt=Jt(it[0]);e.texStorage2D(i.TEXTURE_2D,Vt,I,rt.width,rt.height)}for(let rt=0,jt=it.length;rt<jt;rt++)J=it[rt],ct?St&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,pt,Pt,J):e.texImage2D(i.TEXTURE_2D,rt,I,pt,Pt,J);M.generateMipmaps=!1}else if(ct){if(gt){let rt=Jt(Y);e.texStorage2D(i.TEXTURE_2D,Vt,I,rt.width,rt.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Pt,Y)}else e.texImage2D(i.TEXTURE_2D,0,I,pt,Pt,Y);T(M)&&M.mipmapsAutoUpdate===!0&&E(nt),ht.__version=ut.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Ee(R,M,z){if(M.image.length!==6)return;let nt=Bt(R,M),j=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let ut=n.get(j);if(j.version!==ut.__version||nt===!0){e.activeTexture(i.TEXTURE0+z);let ht=he.getPrimaries(he.workingColorSpace),K=M.colorSpace===Gi?null:he.getPrimaries(M.colorSpace),Y=M.colorSpace===Gi||ht===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,Pt=M.image[0]&&M.image[0].isDataTexture,I=[];for(let yt=0;yt<6;yt++)!pt&&!Pt?I[yt]=v(M.image[yt],!0,s.maxCubemapSize):I[yt]=Pt?M.image[yt].image:M.image[yt],I[yt]=Ot(M,I[yt]);let J=I[0],it=r.convert(M.format,M.colorSpace),ct=r.convert(M.type),gt=b(M.internalFormat,it,ct,M.normalized,M.colorSpace),St=M.isVideoTexture!==!0,Vt=ut.__version===void 0||nt===!0,rt=j.dataReady,jt=x(M,J);It(i.TEXTURE_CUBE_MAP,M);let Dt;if(M.isDepthTexture){if(gt=p(M.format===Mi,M.type),Vt)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,J.width,J.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,J.width,J.height,0,it,ct,null)}else if(pt){St&&Vt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,gt,J.width,J.height);for(let yt=0;yt<6;yt++){Dt=I[yt].mipmaps;for(let ee=0;ee<Dt.length;ee++){let ke=Dt[ee];M.format!==ai?it!==null?St?rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee,0,0,ke.width,ke.height,it,ke.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee,gt,ke.width,ke.height,0,ke.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee,0,0,ke.width,ke.height,it,ct,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee,gt,ke.width,ke.height,0,it,ct,ke.data)}}}else{if(Dt=M.mipmaps,St&&Vt){Dt.length>0&&jt++;let yt=Jt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,jt,gt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Pt){St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,I[yt].width,I[yt].height,it,ct,I[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,I[yt].width,I[yt].height,0,it,ct,I[yt].data);for(let ee=0;ee<Dt.length;ee++){let yn=Dt[ee].image[yt].image;St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee+1,0,0,yn.width,yn.height,it,ct,yn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee+1,gt,yn.width,yn.height,0,it,ct,yn.data)}}else{St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,it,ct,I[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,gt,it,ct,I[yt]);for(let ee=0;ee<Dt.length;ee++){let ke=Dt[ee];St?rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee+1,0,0,it,ct,ke.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ee+1,gt,it,ct,ke.image[yt])}}}T(M)&&M.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),ut.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ye(R,M,z,nt,j,ut){let ht=r.convert(z.format,z.colorSpace),K=r.convert(z.type),Y=b(z.internalFormat,ht,K,z.normalized,z.colorSpace),pt=n.get(M),Pt=n.get(z);if(Pt.__renderTarget=M,!pt.__hasExternalTextures){let I=Math.max(1,M.width>>ut),J=Math.max(1,M.height>>ut);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ut,Y,I,J,M.depth,0,ht,K,null):e.texImage2D(j,ut,Y,I,J,0,ht,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),_t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,j,Pt.__webglTexture,0,Pe(M)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,j,Pt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(R,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let nt=M.depthTexture,j=nt&&nt.isDepthTexture?nt.type:null,ut=p(M.stencilBuffer,j),ht=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(M),ut,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(M),ut,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ut,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,R)}else{let nt=M.textures;for(let j=0;j<nt.length;j++){let ut=nt[j],ht=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),Y=b(ut.internalFormat,ht,K,ut.normalized,ut.colorSpace);_t(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(M),Y,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(M),Y,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Y,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(R,M,z){let nt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(M.depthTexture);j.__renderTarget=M;let ut=nt?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ut.width!==M.width||ut.height!==M.height)&&(ut.width=M.width,ut.height=M.height,M.depthTexture.needsUpdate=!0),nt?st(M.depthTexture,0):Mt(M.depthTexture,0);let ht=j.__webglTexture,K=Pe(M),Y=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,pt=M.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===mi)_t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Y,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Y,ht,0);else if(M.depthTexture.format===Mi)_t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,Y,ht,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,pt,Y,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(R){let M=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let nt=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),nt){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,nt.removeEventListener("dispose",j)};nt.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=nt}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let nt=0;nt<6;nt++)le(M.__webglFramebuffer[nt],R,nt);else R.texture.mipmaps.length>0?le(M.__webglFramebuffer[0],R,0):le(M.__webglFramebuffer,R,0);else if(z){M.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[nt]),M.__webglDepthbuffer[nt]===void 0)M.__webglDepthbuffer[nt]=i.createRenderbuffer(),Qe(M.__webglDepthbuffer[nt],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Qe(M.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(R,M,z){let nt=n.get(R);M!==void 0&&ye(nt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ae(R)}function ze(R){let M=R.texture,z=n.get(R),nt=n.get(M);R.addEventListener("dispose",F),C(R);let j=R.textures,ut=R.isWebGLCubeRenderTarget===!0,ht=j.length>1;if(ht||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=M.version,a.memory.textures++),ut){z.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){z.__webglFramebuffer[K]=[];for(let Y=0;Y<M.mipmaps.length;Y++)z.__webglFramebuffer[K][Y]=i.createFramebuffer()}else z.__webglFramebuffer[K]=i.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)z.__webglFramebuffer[K]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ht)for(let K=0,Y=j.length;K<Y;K++){let pt=n.get(j[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&_t(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Y=j[K];z.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[K]);let pt=r.convert(Y.format,Y.colorSpace),Pt=r.convert(Y.type),I=b(Y.internalFormat,pt,Pt,Y.normalized,Y.colorSpace,R.isXRRenderTarget===!0),J=Pe(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,I,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,z.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),It(i.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)ye(z.__webglFramebuffer[K][Y],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Y);else ye(z.__webglFramebuffer[K],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(M)?E(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let K=0,Y=j.length;K<Y;K++){let pt=j[K],Pt=n.get(pt),I=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(I=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Pt.__webglTexture),It(I,pt),ye(z.__webglFramebuffer,R,pt,i.COLOR_ATTACHMENT0+K,I,0),T(pt)&&E(I)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,nt.__webglTexture),It(K,M),M.mipmaps.length>0)for(let Y=0;Y<M.mipmaps.length;Y++)ye(z.__webglFramebuffer[Y],R,M,i.COLOR_ATTACHMENT0,K,Y);else ye(z.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,K,0);T(M)?E(K):M.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Ae(R)}function O(R){let M=R.textures;for(let z=0,nt=M.length;z<nt;z++){let j=M[z];if(T(j)&&j.mipmapsAutoUpdate===!0){let ut=A(R),ht=n.get(j).__webglTexture;e.bindTexture(ut,ht),E(ut),e.unbindTexture()}}}let vn=[];function me(R){if(R.samples>0){if(_t(R)===!1){let M=R.textures,z=R.width,nt=R.height,j=i.COLOR_BUFFER_BIT,ut=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=n.get(R),K=M.length>1;if(K)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ht.__webglColorRenderbuffer[pt]);let Pt=n.get(M[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,z,nt,0,0,z,nt,j,i.NEAREST),l===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&vn.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[pt]);let Pt=n.get(M[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Pe(R){return Math.min(s.maxSamples,R.samples)}function _t(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ge(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function Ot(R,M){let z=R.colorSpace,nt=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==Or&&z!==Gi&&(he.getTransfer(z)===Se?(nt!==ai||j!==Ln)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",z)),M}function Jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=Q,this.getTextureUnits=Et,this.setTextureUnits=wt,this.setTexture2D=Mt,this.setTexture2DArray=Rt,this.setTexture3D=ot,this.setTextureCube=st,this.rebindTextures=ue,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=_t,this.dispose=V}function Ix(i,t){function e(n,s=Gi){let r,a=he.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===ai)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===Vo)return i.RED;if(n===Wo)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Xo)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===aa||n===oa||n===la||n===ca)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Jo||n===$o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===jo||n===Qo||n===tl||n===el||n===ha||n===nl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===jo)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return r.COMPRESSED_R11_EAC;if(n===el)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return r.COMPRESSED_RG11_EAC;if(n===nl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ul)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===xl||n===vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===Ml||n===ua||n===Sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:Px,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Ce(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,y=typeof XRWebGLBinding<"u",_=new Th,m={},v=e.getContextAttributes(),T=null,E=null,A=[],b=[],p=new vt,x=null,C=null,w=new dn;w.viewport=new we;let U=new dn;U.viewport=new we;let F=[w,U],P=new Oo,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Mt=A[q];return Mt===void 0&&(Mt=new ir,A[q]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(q){let Mt=A[q];return Mt===void 0&&(Mt=new ir,A[q]=Mt),Mt.getGripSpace()},this.getHand=function(q){let Mt=A[q];return Mt===void 0&&(Mt=new ir,A[q]=Mt),Mt.getHandSpace()};function Z(q){let Mt=b.indexOf(q.inputSource);if(Mt===-1)return;let Rt=A[Mt];Rt!==void 0&&(Rt.update(q.inputSource,q.frame,c||a),Rt.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let q=0;q<A.length;q++){let Mt=b[q];Mt!==null&&(b[q]=null,A[q].disconnect(Mt))}B=null,V=null,_.reset();for(let q in m)delete m[q];if(t.setRenderTarget(T),f=null,d=null,u=null,s=null,E=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(p.width,p.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,ot=null,st=null;v.depth&&(st=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=v.stencil?Mi:mi,ot=v.stencil?Ps:On);let at={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),E=new en(d.textureWidth,d.textureHeight,{format:ai,type:Ln,depthTexture:new si(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new en(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(q){for(let Mt=0;Mt<q.removed.length;Mt++){let Rt=q.removed[Mt],ot=b.indexOf(Rt);ot>=0&&(b[ot]=null,A[ot].disconnect(Rt))}for(let Mt=0;Mt<q.added.length;Mt++){let Rt=q.added[Mt],ot=b.indexOf(Rt);if(ot===-1){for(let at=0;at<A.length;at++)if(at>=b.length){b.push(Rt),ot=at;break}else if(b[at]===null){b[at]=Rt,ot=at;break}if(ot===-1)break}let st=A[ot];st&&st.connect(Rt)}}function X(q,Mt){Mt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Mt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Mt=q.near,Rt=q.far;_.texture!==null&&(_.depthNear>0&&(Mt=_.depthNear),_.depthFar>0&&(Rt=_.depthFar)),P.near=U.near=w.near=Mt,P.far=U.far=w.far=Rt,(B!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,V=P.far),P.layers.mask=q.layers.mask|6,w.layers.mask=P.layers.mask&-5,U.layers.mask=P.layers.mask&-3;let ot=q.parent,st=P.cameras;X(P,ot);for(let at=0;at<st.length;at++)X(st[at],ot);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),Q(q,P,ot)};function Q(q,Mt,Rt){Rt===null?q.matrix.copy(Mt.matrixWorld):(q.matrix.copy(Rt.matrixWorld),q.matrix.invert(),q.matrix.multiply(Mt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Mt.projectionMatrix),q.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ms*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(q){return m[q]};let Et=null;function wt(q,Mt){if(h=Mt.getViewerPose(c||a),g=Mt,h!==null){let Rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(E,f.framebuffer),t.setRenderTarget(E));let ot=!1;Rt.length!==P.cameras.length&&(P.cameras.length=0,ot=!0);for(let ft=0;ft<Rt.length;ft++){let It=Rt[ft],Bt=null;if(f!==null)Bt=f.getViewport(It);else{let pe=u.getViewSubImage(d,It);Bt=pe.viewport,ft===0&&(t.setRenderTargetTextures(E,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(E))}let bt=F[ft];bt===void 0&&(bt=new dn,bt.layers.enable(ft),bt.viewport=new we,F[ft]=bt),bt.matrix.fromArray(It.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(It.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),ft===0&&(P.matrix.copy(bt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ot===!0&&P.cameras.push(bt)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let ft=u.getDepthInformation(Rt[0]);ft&&ft.isValid&&ft.texture&&_.init(ft,s.renderState)}if(st&&st.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let ft=0;ft<Rt.length;ft++){let It=Rt[ft].camera;if(It){let Bt=m[It];Bt||(Bt=new Yr,m[It]=Bt);let bt=u.getCameraImage(It);Bt.sourceTexture=bt}}}}for(let Rt=0;Rt<A.length;Rt++){let ot=b[Rt],st=A[Rt];ot!==null&&st!==void 0&&st.update(ot,Mt,c||a)}Et&&Et(q,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),g=null}let Kt=new Wd;Kt.setAnimationLoop(wt),this.setAnimationLoop=function(q){Et=q},this.dispose=function(){}}},Nx=new oe,tf=new Qt;tf.set(-1,0,0,0,1,0,0,0,1);function Dx(i,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,dh(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,v,T,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(_,m):m.isMeshLambertMaterial?(r(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(_,m),u(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(_,m),d(_,m),m.isMeshPhysicalMaterial&&f(_,m,E)):m.isMeshMatcapMaterial?(r(_,m),g(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),y(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?l(_,m,v,T):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===fn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===fn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let v=t.get(m),T=v.envMap,E=v.envMapRotation;T&&(_.envMap.value=T,_.envMapRotation.value.setFromMatrix4(Nx.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(tf),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,v,T){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*v,_.scale.value=T*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function u(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function d(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function f(_,m,v){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,m){m.matcap&&(_.matcap.value=m.matcap)}function y(_,m){let v=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ux(i,t,e,n){let s={},r={};function a(v,T){let E=T.program;n.uniformBlockBinding(v,E,s[v.id])}function o(v,T){let E=s[v.id];E===void 0&&(g(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",_));let A=T.program;n.updateUBOMapping(v,A);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let T=i.createBuffer(),E=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],E=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,p=E.length;b<p;b++){let x=E[b];if(Array.isArray(x))for(let C=0,w=x.length;C<w;C++)h(x[C],b,C,A);else h(x,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,E,A){if(d(v,T,E,A)===!0){let b=v.__offset,p=v.value;if(Array.isArray(p)){let x=0;for(let C=0;C<p.length;C++){let w=p[C],U=y(w,!0);u(w,v.__data,x),x+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(p,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,T,E){typeof v=="number"||typeof v=="boolean"?T[E]=v:v.isMatrix3?(T[E]=v.elements[0],T[E+1]=v.elements[1],T[E+2]=v.elements[2],T[E+3]=0,T[E+4]=v.elements[3],T[E+5]=v.elements[4],T[E+6]=v.elements[5],T[E+7]=0,T[E+8]=v.elements[6],T[E+9]=v.elements[7],T[E+10]=v.elements[8],T[E+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-E),E):v.toArray(T,E)}function d(v,T,E,A){let b=v.value,p=T+"_"+E;if(Array.isArray(b)){A[p]===void 0&&(A[p]=[]);let x=A[p],C=!1;for(let w=0;w<b.length;w++)f(b[w],x,w)===!0&&(C=!0);return C}return f(b,A,p)}function f(v,T,E){if(T[E]===void 0)return typeof v=="number"||typeof v=="boolean"?T[E]=v:ArrayBuffer.isView(v)?T[E]=v.slice():T[E]=v.clone(),!0;{let A=T[E];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return T[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let T=v.uniforms,E=0,A=16;for(let p=0,x=T.length;p<x;p++){let C=Array.isArray(T[p])?T[p]:[T[p]];for(let w=0,U=C.length;w<U;w++){let F=C[w],P=Array.isArray(F.value)?F.value:[F.value],B=Array.isArray(T[p])||Array.isArray(F.value),V=E;for(let H=0,$=P.length;H<$;H++){let X=P[H],Q=y(X,B),Et=E%A,wt=Et%Q.boundary,Kt=Et+wt;E+=wt,Kt!==0&&A-Kt<Q.storage&&(E+=A-Kt),H===0&&(V=E),E+=Q.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((E-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let b=E%A;return b>0&&(E+=A-b),v.__size=E,v.__cache={},this}function y(v,T){let E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function _(v){let T=v.target;T.removeEventListener("dispose",_),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:m}}var Fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Si=null;function Ox(){return Si===null&&(Si=new Vr(Fx,16,16,ls,Rn),Si.name="DFG_LUT",Si.minFilter=En,Si.magFilter=En,Si.wrapS=pi,Si.wrapT=pi,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}var Al=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,_=new Set([qo,Xo,Wo]),m=new Set([Ln,On,ur,Ps,Ho,Go]),v=new Uint32Array(4),T=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,p=[],x=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,U=!1,F=null,P=null,B=null,V=null;this._outputColorSpace=bn;let Z=0,H=0,$=null,X=-1,Q=null,Et=new we,wt=new we,Kt=null,q=new Xt(0),Mt=0,Rt=e.width,ot=e.height,st=1,at=null,Wt=null,ft=new we(0,0,Rt,ot),It=new we(0,0,Rt,ot),Bt=!1,bt=new Qi,pe=new mo,ve=!1,Ee=!1,ye=new oe,Qe=new N,le=new we,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ze(){return $===null?st:1}let O=n;function vn(S,D){return e.getContext(S,D)}let me,Pe,_t,Ge,Ot,Jt,R,M,z,nt,j,ut,ht,K,Y,pt,Pt,I,J,it,ct,gt,St;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",jt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),O===null){let D="webgl2";if(O=vn(D,S),O===null)throw vn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(S){throw e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),qt("WebGLRenderer: "+S.message),S}function Vt(){me=new Zg(O),me.init(),ct=new Ix(O,me),Pe=new Og(O,me,t,ct),_t=new Rx(O,me),Pe.reversedDepthBuffer&&d&&_t.buffers.depth.setReversed(!0),P=O.createFramebuffer(),B=O.createFramebuffer(),V=O.createFramebuffer(),Ge=new Kg(O),Ot=new px,Jt=new Cx(O,me,_t,Ot,Pe,ct,Ge),R=new Yg(w),M=new $p(O),gt=new Ug(O,M),z=new Jg(O,M,Ge,gt),nt=new Qg(O,z,M,gt,Ge),I=new jg(O,Pe,Jt),Y=new Bg(Ot),j=new fx(w,R,me,Pe,gt,Y),ut=new Dx(w,Ot),ht=new gx,K=new Sx(me),Pt=new Dg(w,R,_t,nt,g,l),pt=new Ax(w,nt,Pe),St=new Ux(O,Ge,Pe,_t),J=new Fg(O,me,Ge),it=new $g(O,me,Ge),Ge.programs=j.programs,w.capabilities=Pe,w.extensions=me,w.properties=Ot,w.renderLists=ht,w.shadowMap=pt,w.state=_t,w.info=Ge}y!==Ln&&(C=new e_(y,e.width,e.height,o,s,r));let rt=new wh(w,O);this.xr=rt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let S=me.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=me.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(S){S===void 0||S===st||(st=S,this.setSize(Rt,ot,!1))},this.getSize=function(S){return S.set(Rt,ot)},this.setSize=function(S,D,W=!0){if(rt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=S,ot=D,e.width=Math.floor(S*st),e.height=Math.floor(D*st),W===!0&&(e.style.width=S+"px",e.style.height=D+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(Rt*st,ot*st).floor()},this.setDrawingBufferSize=function(S,D,W){Rt=S,ot=D,st=W,e.width=Math.floor(S*W),e.height=Math.floor(D*W),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(y===Ln){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Et)},this.getViewport=function(S){return S.copy(ft)},this.setViewport=function(S,D,W,k){S.isVector4?ft.set(S.x,S.y,S.z,S.w):ft.set(S,D,W,k),_t.viewport(Et.copy(ft).multiplyScalar(ze()).round())},this.getScissor=function(S){return S.copy(It)},this.setScissor=function(S,D,W,k){S.isVector4?It.set(S.x,S.y,S.z,S.w):It.set(S,D,W,k),_t.scissor(wt.copy(It).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(S){_t.setScissorTest(Bt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){Wt=S},this.getClearColor=function(S){return S.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,W=!0){let k=0;if(S){let G=!1;if($!==null){let mt=$.texture.format;G=_.has(mt)}if(G){let mt=$.texture.type,At=m.has(mt),dt=Pt.getClearColor(),xt=Pt.getClearAlpha(),Ft=dt.r,kt=dt.g,ne=dt.b;At?(v[0]=Ft,v[1]=kt,v[2]=ne,v[3]=xt,O.clearBufferuiv(O.COLOR,0,v)):(T[0]=Ft,T[1]=kt,T[2]=ne,T[3]=xt,O.clearBufferiv(O.COLOR,0,T))}else k|=O.COLOR_BUFFER_BIT}D&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),F=S},this.dispose=function(){e.removeEventListener("webglcontextlost",jt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C!==null&&C.dispose(),Pt.dispose(),ht.dispose(),K.dispose(),Jt.dispose(),Ot.dispose(),R.dispose(),nt.dispose(),z.dispose(),gt.dispose(),St.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",br),rt.removeEventListener("sessionend",Er),Ri.stop()};function jt(S){S.preventDefault(),lh("WebGLRenderer: Context Lost."),U=!0}function Dt(){lh("WebGLRenderer: Context Restored."),U=!1;let S=Ge.autoReset,D=pt.enabled,W=pt.autoUpdate,k=pt.needsUpdate,G=pt.type;Vt(),Ge.autoReset=S,pt.enabled=D,pt.autoUpdate=W,pt.needsUpdate=k,pt.type=G}function yt(S){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ee(S){let D=S.target;D.removeEventListener("dispose",ee),ke(D)}function ke(S){yn(S),Ot.remove(S)}function yn(S){let D=Ot.get(S).programs;D!==void 0&&(D.forEach(function(W){j.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,W,k,G,mt){D===null&&(D=Ae);let At=G.isMesh&&G.matrixWorld.determinantAffine()<0,dt=Tr(S,D,W,k,G);_t.setMaterial(k,At);let xt=W.index,Ft=1;if(k.wireframe===!0){if(xt=z.getWireframeAttribute(W),xt===void 0)return;Ft=2}let kt=W.drawRange,ne=W.attributes.position,Lt=kt.start*Ft,ie=(kt.start+kt.count)*Ft;mt!==null&&(Lt=Math.max(Lt,mt.start*Ft),ie=Math.min(ie,(mt.start+mt.count)*Ft)),xt!==null?(Lt=Math.max(Lt,0),ie=Math.min(ie,xt.count)):ne!=null&&(Lt=Math.max(Lt,0),ie=Math.min(ie,ne.count));let Le=ie-Lt;if(Le<0||Le===1/0)return;gt.setup(G,k,dt,W,xt);let Me,Te=J;if(xt!==null&&(Me=M.get(xt),Te=it,Te.setIndex(Me)),G.isMesh)k.wireframe===!0?(_t.setLineWidth(k.wireframeLinewidth*ze()),Te.setMode(O.LINES)):Te.setMode(O.TRIANGLES);else if(G.isLine){let Ve=k.linewidth;Ve===void 0&&(Ve=1),_t.setLineWidth(Ve*ze()),G.isLineSegments?Te.setMode(O.LINES):G.isLineLoop?Te.setMode(O.LINE_LOOP):Te.setMode(O.LINE_STRIP)}else G.isPoints?Te.setMode(O.POINTS):G.isSprite&&Te.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Te.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ve=G._multiDrawStarts,Ct=G._multiDrawCounts,on=G._multiDrawCount,ge=xt?M.get(xt).bytesPerElement:1,Re=Ot.get(k).currentProgram.getUniforms();for(let tn=0;tn<on;tn++)Re.setValue(O,"_gl_DrawID",tn),Te.render(Ve[tn]/ge,Ct[tn])}else if(G.isInstancedMesh)Te.renderInstances(Lt,Le,G.count);else if(W.isInstancedBufferGeometry){let Ve=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ct=Math.min(W.instanceCount,Ve);Te.renderInstances(Lt,Le,Ct)}else Te.render(Lt,Le)};function Us(S,D,W,k){F!==null&&S.isNodeMaterial&&F.setObject(k,S),ve===!0&&Y.setState(S,W,!1),S.transparent===!0&&S.side===Pn&&S.forceSinglePass===!1?(S.side=fn,S.needsUpdate=!0,Ii(S,D,k),S.side=as,S.needsUpdate=!0,Ii(S,D,k),S.side=Pn):Ii(S,D,k)}this.compile=function(S,D,W=null){W===null&&(W=S),F!==null&&F.renderStart(S,D,W),b=K.get(W),b.init(D),x.push(b),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Ee=this.localClippingEnabled,ve=Y.init(this.clippingPlanes,Ee),ve===!0&&Y.setGlobalState(this.clippingPlanes,D),F!==null&&pt.render(b.state.shadowsArray,W,D);let k=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){let dt=mt[At];Us(dt,W,D,G),k.add(dt)}else Us(mt,W,D,G),k.add(mt)}),b=x.pop(),F!==null&&F.renderEnd(),k},this.compileAsync=function(S,D,W=null){let k=this.compile(S,D,W);return new Promise(G=>{function mt(){if(k.forEach(function(At){let xt=Ot.get(At).currentProgram;(xt===void 0||xt.isReady())&&k.delete(At)}),k.size===0){G(S);return}setTimeout(mt,10)}me.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let qi=null;function hs(S){qi&&qi(S)}function br(){Ri.stop()}function Er(){Ri.start()}let Ri=new Wd;Ri.setAnimationLoop(hs),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(S){qi=S,rt.setAnimationLoop(S),S===null?Ri.stop():Ri.start()},rt.addEventListener("sessionstart",br),rt.addEventListener("sessionend",Er),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(S,D);let W=rt.enabled===!0&&rt.isPresenting===!0,k=C!==null&&($===null||W)&&C.begin(w,$);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(D),D=rt.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,D,$),b=K.get(S,x.length),b.init(D),b.state.textureUnits=Jt.getTextureUnits(),x.push(b),ye.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?pe.setFromArrayCamera(D):bt.setFromProjectionMatrix(ye,Wn,D.reversedDepth),Ee=this.localClippingEnabled,ve=Y.init(this.clippingPlanes,Ee),A=ht.get(S,p.length),A.init(),p.push(A),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let At=w.xr.getDepthSensingMesh();At!==null&&us(At,D,-1/0,w.sortObjects)}us(S,D,0,w.sortObjects),A.finish(),F!==null&&F.updateLights(b.state.lightsArray),w.sortObjects===!0&&A.sort(at,Wt),ue=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,ue&&Pt.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),ve===!0&&Y.beginShadows();let G=b.state.shadowsArray;if(pt.render(G,S,D),ve===!0&&Y.endShadows(),(k&&C.hasRenderPass())===!1){let At=A.opaque,dt=A.transmissive;if(b.setupLights(),D.isArrayCamera){let xt=D.cameras;if(dt.length>0)for(let Ft=0,kt=xt.length;Ft<kt;Ft++){let ne=xt[Ft];Ci(At,dt,S,ne)}ue&&Pt.render(S);for(let Ft=0,kt=xt.length;Ft<kt;Ft++){let ne=xt[Ft];ds(A,S,ne,ne.viewport)}}else dt.length>0&&Ci(At,dt,S,D),ue&&Pt.render(S),ds(A,S,D)}$!==null&&H===0&&(Jt.updateMultisampleRenderTarget($),Jt.updateRenderTargetMipmap($)),k&&C.end(w),S.isScene===!0&&S.onAfterRender(w,S,D),gt.resetDefaultState(),X=-1,Q=null,x.pop(),x.length>0?(b=x[x.length-1],Jt.setTextureUnits(b.state.textureUnits),ve===!0&&Y.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,F!==null&&F.renderEnd()};function us(S,D,W,k){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let At=D.isArrayCamera?pe:bt;if(!S.frustumCulled||S.intersectsFrustum(At)){k&&le.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ye);let dt=nt.update(S),xt=S.material;xt.visible&&A.push(S,dt,xt,W,le.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let At=D.isArrayCamera?pe:bt;if(!S.frustumCulled||S.intersectsFrustum(At)){let dt=nt.update(S),xt=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),le.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),le.copy(dt.boundingSphere.center)),le.applyMatrix4(S.matrixWorld).applyMatrix4(ye)),Array.isArray(xt)){let Ft=dt.groups;for(let kt=0,ne=Ft.length;kt<ne;kt++){let Lt=Ft[kt],ie=xt[Lt.materialIndex];ie&&ie.visible&&A.push(S,dt,ie,W,le.z,Lt,D)}}else xt.visible&&A.push(S,dt,xt,W,le.z,null,D)}}}let mt=S.children;for(let At=0,dt=mt.length;At<dt;At++)us(mt[At],D,W,k)}function ds(S,D,W,k){let{opaque:G,transmissive:mt,transparent:At}=S;b.setupLightsView(W),ve===!0&&Y.setGlobalState(w.clippingPlanes,W),k&&_t.viewport(Et.copy(k)),G.length>0&&Mn(G,D,W),mt.length>0&&Mn(mt,D,W),At.length>0&&Mn(At,D,W),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ci(S,D,W,k){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[k.id]===void 0){let Lt=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[k.id]=new en(1,1,{generateMipmaps:!0,type:Lt?Rn:Ln,minFilter:Is,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let mt=b.state.transmissionRenderTarget[k.id],At=k.viewport||Et;mt.setSize(At.z*w.transmissionResolutionScale,At.w*w.transmissionResolutionScale);let dt=w.getRenderTarget(),xt=w.getActiveCubeFace(),Ft=w.getActiveMipmapLevel();w.setRenderTarget(mt),w.getClearColor(q),Mt=w.getClearAlpha(),Mt<1&&w.setClearColor(16777215,.5),w.clear(),ue&&Pt.render(W);let kt=w.toneMapping;w.toneMapping=yi;let ne=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),b.setupLightsView(k),ve===!0&&Y.setGlobalState(w.clippingPlanes,k),Mn(S,W,k),Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let ie=0,Le=D.length;ie<Le;ie++){let Me=D[ie],{object:Te,geometry:Ve,material:Ct,group:on}=Me;if(Ct.side===Pn&&Te.layers.test(k.layers)){let ge=Ct.side;Ct.side=fn,Ct.needsUpdate=!0,Hn(Te,W,k,Ve,Ct,on),Ct.side=ge,Ct.needsUpdate=!0,Lt=!0}}Lt===!0&&(Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt))}w.setRenderTarget(dt,xt,Ft),w.setClearColor(q,Mt),ne!==void 0&&(k.viewport=ne),w.toneMapping=kt}function Mn(S,D,W){let k=D.isScene===!0?D.overrideMaterial:null;for(let G=0,mt=S.length;G<mt;G++){let At=S[G],{object:dt,geometry:xt,group:Ft}=At,kt=At.material;kt.allowOverride===!0&&k!==null&&(kt=k),dt.layers.test(W.layers)&&Hn(dt,D,W,xt,kt,Ft)}}function Hn(S,D,W,k,G,mt){F!==null&&G.isNodeMaterial&&F.setObject(S,G),S.onBeforeRender(w,D,W,k,G,mt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(w,D,W,k,S,mt),G.transparent===!0&&G.side===Pn&&G.forceSinglePass===!1?(G.side=fn,G.needsUpdate=!0,w.renderBufferDirect(W,D,k,G,S,mt),G.side=as,G.needsUpdate=!0,w.renderBufferDirect(W,D,k,G,S,mt),G.side=Pn):w.renderBufferDirect(W,D,k,G,S,mt),S.onAfterRender(w,D,W,k,G,mt)}function fs(S){let D=0;for(let W of S)W.texture!==null&&D++;return D}function Ii(S,D,W){D.isScene!==!0&&(D=Ae);let k=Ot.get(S),G=b.state.lights,mt=b.state.shadowsArray,At=G.state.version,dt=j.getParameters(S,G.state,mt,D,W,b.state.lightProbeGridArray),xt=j.getProgramCacheKey(dt),Ft=k.programs;k.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,k.fog=D.fog;let kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;k.envMap=R.get(S.envMap||k.environment,kt),k.envMapRotation=k.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",ee),Ft=new Map,k.programs=Ft,k.programVariants=new Map);let ne=Ft.get(xt);if(ne!==void 0){if(k.currentProgram===ne&&k.lightsStateVersion===At)return ci(S,dt),ne}else dt.uniforms=j.getUniforms(S),F!==null&&S.isNodeMaterial&&F.build(S,W,dt),S.onBeforeCompile(dt,w),ne=j.acquireProgram(dt,xt),Ft.set(xt,ne),k.uniforms=dt.uniforms;let Lt=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=Y.uniform),ci(S,dt),k.needsLights=ae(S),k.lightsStateVersion=At,k.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.sunLights.value=G.state.sun,Lt.sunLightShadows.value=G.state.sunShadow,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.sunShadowMatrix.value=G.state.sunShadowMatrix,Lt.sunShadowCascade.value=G.state.sunShadowCascade,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),k.numLightProbeGrids=fs(b.state.lightProbeGridArray),k.currentProgram=ne,k.uniformsList=null,ne}function Fs(S,D,W,k,G){let mt=Ot.get(S),At=mt.currentProgram.id+","+k+","+G,dt=mt.programVariants.get(At);return dt===void 0?(dt=Ii(S,D,W),mt.programVariants.set(At,dt)):(mt.currentProgram=dt,mt.uniformsList=null,mt.outputColorSpace=k,mt.toneMapping=G),dt}function Gn(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=fr.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function ci(S,D){let W=Ot.get(S);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Tr(S,D,W,k,G){D.isScene!==!0&&(D=Ae),Jt.resetTextureUnits();let mt=D.fog,At=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?D.environment:null,dt=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:he.workingColorSpace,xt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Ft=R.get(k.envMap||At,xt),kt=k.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ne=!!W.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Lt=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,Le=!!W.morphAttributes.color,Me=yi;k.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Me=w.toneMapping);let Te=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ve=Te!==void 0?Te.length:0,Ct=Ot.get(k),on=b.state.lights;if(ve===!0&&(Ee===!0||S!==Q)){let lt=S===Q&&k.id===X;Y.setState(k,S,lt)}let ge=!1,Re=!1;k.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==on.state.version||G.isBatchedMesh&&Ct.batching===!1||!G.isBatchedMesh&&Ct.batching===!0||G.isBatchedMesh&&Ct.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ct.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ct.instancing===!1||!G.isInstancedMesh&&Ct.instancing===!0||G.isSkinnedMesh&&Ct.skinning===!1||!G.isSkinnedMesh&&Ct.skinning===!0||G.isInstancedMesh&&Ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ct.instancingMorph===!1&&G.morphTexture!==null||Ct.envMap!==Ft||k.fog===!0&&Ct.fog!==mt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Y.numPlanes||Ct.numIntersection!==Y.numIntersection)||Ct.vertexAlphas!==kt||Ct.vertexTangents!==ne||Ct.morphTargets!==Lt||Ct.morphNormals!==ie||Ct.morphColors!==Le||Ct.morphTargetsCount!==Ve||Ct.numLightProbeGrids!==fs(b.state.lightProbeGridArray)?ge=!0:(Ct.outputColorSpace!==dt||Ct.toneMapping!==Me)&&(Re=!0):(ge=!0,Ct.__version=k.version);let tn=Ct.currentProgram;(ge===!0||Re===!0)&&(tn=Re===!0?Fs(k,D,G,dt,Me):Ii(k,D,G),F&&k.isNodeMaterial&&F.onUpdateProgram(k,tn,Ct));let ms=!1,jn=!1,hi=!1,ce=tn.getUniforms(),L=Ct.uniforms;if(_t.useProgram(tn.program)&&(ms=!0,jn=!0,hi=!0),k.id!==X&&(X=k.id,jn=!0),ms||Q!==S){_t.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ce.setValue(O,"projectionMatrix",S.projectionMatrix),ce.setValue(O,"viewMatrix",S.matrixWorldInverse);let Ht=ce.map.cameraPosition;Ht!==void 0&&Ht.setValue(O,Qe.setFromMatrixPosition(S.matrixWorld)),Pe.logarithmicDepthBuffer&&ce.setValue(O,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ce.setValue(O,"isOrthographic",S.isOrthographicCamera===!0),Q!==S&&(Q=S,jn=!0,hi=!0)}if(Ct.needsLights&&(on.state.sunShadowMap.length>0&&ce.setValue(O,"sunShadowMap",on.state.sunShadowMap,Jt),on.state.directionalShadowMap.length>0&&ce.setValue(O,"directionalShadowMap",on.state.directionalShadowMap,Jt),on.state.spotShadowMap.length>0&&ce.setValue(O,"spotShadowMap",on.state.spotShadowMap,Jt),on.state.pointShadowMap.length>0&&ce.setValue(O,"pointShadowMap",on.state.pointShadowMap,Jt)),G.isSkinnedMesh){ce.setOptional(O,G,"bindMatrix"),ce.setOptional(O,G,"bindMatrixInverse");let lt=G.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),ce.setValue(O,"boneTexture",lt.boneTexture,Jt))}G.isBatchedMesh&&(ce.setOptional(O,G,"batchingTexture"),ce.setValue(O,"batchingTexture",G._matricesTexture,Jt),ce.setOptional(O,G,"batchingIdTexture"),ce.setValue(O,"batchingIdTexture",G._indirectTexture,Jt),ce.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&ce.setValue(O,"batchingColorTexture",G._colorsTexture,Jt));let et=W.morphAttributes;if((et.position!==void 0||et.normal!==void 0||et.color!==void 0)&&I.update(G,W,tn),(jn||Ct.receiveShadow!==G.receiveShadow)&&(Ct.receiveShadow=G.receiveShadow,ce.setValue(O,"receiveShadow",G.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&D.environment!==null&&(L.envMapIntensity.value=D.environmentIntensity),L.dfgLUT!==void 0&&(L.dfgLUT.value=Ox()),jn){if(ce.setValue(O,"toneMappingExposure",w.toneMappingExposure),Ct.needsLights&&wa(L,hi),mt&&k.fog===!0&&ut.refreshFogUniforms(L,mt),ut.refreshMaterialUniforms(L,k,st,ot,b.state.transmissionRenderTarget[S.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let lt=E,Ht=0;for(let $t of b.state.lightProbeGridArray)$t.texture!==null&&(lt.textures[Ht]=$t.texture,lt.min[Ht]=$t.boundingBox.min,lt.max[Ht]=$t.boundingBox.max,lt.resolution[Ht]=$t.resolution,lt.intensity[Ht]=$t.intensity,Ht++);for(let $t in lt)lt[$t].length=Ht;L.probesSH.value=lt.textures,L.probesMin.value=lt.min,L.probesMax.value=lt.max,L.probesResolution.value=lt.resolution,L.probesIntensity.value=lt.intensity}fr.upload(O,Gn(Ct),L,Jt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(fr.upload(O,Gn(Ct),L,Jt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ce.setValue(O,"center",G.center),ce.setValue(O,"modelViewMatrix",G.modelViewMatrix),ce.setValue(O,"normalMatrix",G.normalMatrix),ce.setValue(O,"modelMatrix",G.matrixWorld),k.uniformsGroups!==void 0){let lt=k.uniformsGroups;for(let Ht=0,$t=lt.length;Ht<$t;Ht++){let xe=lt[Ht];St.update(xe,tn),St.bind(xe,tn)}}return tn}function wa(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function ae(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(S,D,W){let k=Ot.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Ot.get(S.texture).__webglTexture=D,Ot.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:W,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let W=Ot.get(S);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,W=0){$=S,Z=D,H=W;let k=null,G=!1,mt=!1;if(S){let dt=Ot.get(S);if(dt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),Et.copy(S.viewport),wt.copy(S.scissor),Kt=S.scissorTest,_t.viewport(Et),_t.scissor(wt),_t.setScissorTest(Kt),X=-1;return}else if(dt.__webglFramebuffer===void 0)Jt.setupRenderTarget(S);else if(dt.__hasExternalTextures)Jt.rebindTextures(S,Ot.get(S.texture).__webglTexture,Ot.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let kt=S.depthTexture;if(dt.__boundDepthTexture!==kt){if(kt!==null&&Ot.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(S)}}let xt=S.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(mt=!0);let Ft=Ot.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ft[D])?k=Ft[D][W]:k=Ft[D],G=!0):S.samples>0&&Jt.useMultisampledRTT(S)===!1?k=Ot.get(S).__webglMultisampledFramebuffer:Array.isArray(Ft)?k=Ft[W]:k=Ft,Et.copy(S.viewport),wt.copy(S.scissor),Kt=S.scissorTest}else Et.copy(ft).multiplyScalar(st).round(),wt.copy(It).multiplyScalar(st).round(),Kt=Bt;if(W!==0&&(k=P),_t.bindFramebuffer(O.FRAMEBUFFER,k)&&_t.drawBuffers(S,k),_t.viewport(Et),_t.scissor(wt),_t.setScissorTest(Kt),G){let dt=Ot.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,dt.__webglTexture,W)}else if(mt){let dt=D;for(let xt=0;xt<S.textures.length;xt++){let Ft=Ot.get(S.textures[xt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+xt,Ft.__webglTexture,W,dt)}}else if(S!==null&&W!==0){let dt=Ot.get(S.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,W)}X=-1};function ps(S){let D=Ot.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=Pe.textureFormatReadable(S.format),D.__typeReadable=Pe.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,W,k,G,mt,At,dt=0){if(!(S&&S.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(xt=xt[At]),Array.isArray(xt)&&(xt=xt[0]),xt){let Ft=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,xt);try{let kt=S.textures[dt],ne=kt.format,Lt=kt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let ie=ps(kt);if(ie.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-k&&W>=0&&W<=S.height-G&&O.readPixels(D,W,k,G,ct.convert(ne),ct.convert(Lt),mt)}finally{_t.bindFramebuffer(O.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(S,D,W,k,G,mt,At,dt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(xt=xt[At]),Array.isArray(xt)&&(xt=xt[0]),xt)if(D>=0&&D<=S.width-k&&W>=0&&W<=S.height-G){let Ft=_t.getBoundFramebuffer(O.READ_FRAMEBUFFER);_t.bindFramebuffer(O.READ_FRAMEBUFFER,xt);let kt=S.textures[dt],ne=kt.format,Lt=kt.type;S.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt);let ie=ps(kt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Le),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(D,W,k,G,ct.convert(ne),ct.convert(Lt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(O.READ_FRAMEBUFFER,Ft);let Me=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await md(O,Me,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Le),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Le),O.deleteSync(Me),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,W=0){let k=Math.pow(2,-W),G=Math.floor(S.image.width*k),mt=Math.floor(S.image.height*k),At=D!==null?D.x:0,dt=D!==null?D.y:0;Jt.setTexture2D(S,0),_t.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,At,dt,G,mt),_t.unbindTexture()},this.copyTextureToTexture=function(S,D,W=null,k=null,G=0,mt=0){let At,dt,xt,Ft,kt,ne,Lt,ie,Le,Me=S.isCompressedTexture?S.mipmaps[mt]:S.image;if(W!==null)At=W.max.x-W.min.x,dt=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Ft=W.min.x,kt=W.min.y,ne=W.isBox3?W.min.z:0;else{let ce=Math.pow(2,-G);At=Math.floor(S.width*ce),dt=Math.floor(S.height*ce),S.isDataArrayTexture?xt=Me.depth:S.isData3DTexture?xt=Math.floor(Me.depth*ce):xt=1,Ft=0,kt=0,ne=0}k!==null?(Lt=k.x,ie=k.y,Le=k.z):(Lt=0,ie=0,Le=0);let Te=ct.convert(D.format),Ve=ct.convert(D.type),Ct;D.isData3DTexture?(Jt.setTexture3D(D,0),Ct=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Jt.setTexture2DArray(D,0),Ct=O.TEXTURE_2D_ARRAY):(Jt.setTexture2D(D,0),Ct=O.TEXTURE_2D),_t.activeTexture(O.TEXTURE0),_t.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),_t.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),_t.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);let on=_t.getParameter(O.UNPACK_ROW_LENGTH),ge=_t.getParameter(O.UNPACK_IMAGE_HEIGHT),Re=_t.getParameter(O.UNPACK_SKIP_PIXELS),tn=_t.getParameter(O.UNPACK_SKIP_ROWS),ms=_t.getParameter(O.UNPACK_SKIP_IMAGES);_t.pixelStorei(O.UNPACK_ROW_LENGTH,Me.width),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Me.height),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Ft),_t.pixelStorei(O.UNPACK_SKIP_ROWS,kt),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,ne);let jn=S.isDataArrayTexture||S.isData3DTexture,hi=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let ce=Ot.get(S),L=Ot.get(D),et=Ot.get(ce.__renderTarget),lt=Ot.get(L.__renderTarget);_t.bindFramebuffer(O.READ_FRAMEBUFFER,et.__webglFramebuffer),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Ht=0;Ht<xt;Ht++)jn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(S).__webglTexture,G,ne+Ht),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.get(D).__webglTexture,mt,Le+Ht)),O.blitFramebuffer(Ft,kt,Ft+At,kt+dt,Lt,ie,Lt+At,ie+dt,O.DEPTH_BUFFER_BIT,O.NEAREST);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Ot.has(S)){let ce=Ot.get(S),L=Ot.get(D);_t.bindFramebuffer(O.READ_FRAMEBUFFER,B),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let et=0;et<xt;et++)jn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ce.__webglTexture,G,ne+et):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ce.__webglTexture,G),hi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,L.__webglTexture,mt,Le+et):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,L.__webglTexture,mt),G!==0?O.blitFramebuffer(Ft,kt,Ft+At,kt+dt,Lt,ie,Lt+At,ie+dt,O.COLOR_BUFFER_BIT,O.NEAREST):hi?O.copyTexSubImage3D(Ct,mt,Lt,ie,Le+et,Ft,kt,At,dt):O.copyTexSubImage2D(Ct,mt,Lt,ie,Ft,kt,At,dt);_t.bindFramebuffer(O.READ_FRAMEBUFFER,null),_t.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else hi?S.isDataTexture||S.isData3DTexture?O.texSubImage3D(Ct,mt,Lt,ie,Le,At,dt,xt,Te,Ve,Me.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(Ct,mt,Lt,ie,Le,Me.width,Me.height,xt,Te,Me.data):O.texSubImage3D(Ct,mt,Lt,ie,Le,At,dt,xt,Te,Ve,Me):S.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,Lt,ie,At,dt,Te,Ve,Me.data):S.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,Lt,ie,Me.width,Me.height,Te,Me.data):O.texSubImage2D(O.TEXTURE_2D,mt,Lt,ie,At,dt,Te,Ve,Me);_t.pixelStorei(O.UNPACK_ROW_LENGTH,on),_t.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge),_t.pixelStorei(O.UNPACK_SKIP_PIXELS,Re),_t.pixelStorei(O.UNPACK_SKIP_ROWS,tn),_t.pixelStorei(O.UNPACK_SKIP_IMAGES,ms),mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(Ct),_t.unbindTexture()},this.initRenderTarget=function(S){Ot.get(S).__webglFramebuffer===void 0&&Jt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Jt.setTextureCube(S,0):S.isData3DTexture?Jt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Jt.setTexture2DArray(S,0):Jt.setTexture2D(S,0),_t.unbindTexture()},this.resetState=function(){Z=0,H=0,$=null,_t.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Il=class extends Ki{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new cn;t.deleteAttribute("uv");let e=new qe({side:fn}),n=new qe,s=new ki(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new be(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ss(t,n,6),o=new ln;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new be(t,xr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new be(t,xr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new be(t,xr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new be(t,xr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new be(t,xr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new be(t,xr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xr(i){return new Kr({color:0,emissive:16777215,emissiveIntensity:i})}function nf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=ef(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);let g=ef(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function ef(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?An:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Un(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let y=h.getComponent(d,g);o.setComponent(d+u,g,y)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Bx=new Float64Array(1),cS=new Int32Array(Bx.buffer);var hn=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},oi=(i,t,e)=>-hn(-i,-t,e);var Vi=(i,t,e,n,s,r,a,o,l)=>{let c=(i-n)/a,h=(t-s)/o,u=(e-r)/l,d=Math.hypot(c,h,u),f=Math.hypot(c/a,h/o,u/l);return f<1e-6?-Math.min(a,o,l):d*(d-1)/f},Wi=(i,t,e,n,s,r,a,o,l,c,h=c)=>{let u=a-n,d=o-s,f=l-r,g=Math.min(1,Math.max(0,((i-n)*u+(t-s)*d+(e-r)*f)/(u*u+d*d+f*f)));return Math.hypot(i-n-u*g,t-s-d*g,e-r-f*g)-(c+(h-c)*g)};function Ds(i,t,e,n,s){let r=[0,1,2].map(p=>Math.ceil((e[p]-t[p])/n)+1),[a,o,l]=r,c=new Float32Array(a*o*l),h=(p,x,C)=>p+a*(x+o*C);for(let p=0;p<l;p+=4)for(let x=0;x<o;x+=4)for(let C=0;C<a;C+=4){let w=i(t[0]+(C+1.5)*n,t[1]+(x+1.5)*n,t[2]+(p+1.5)*n),U=Math.abs(w)>n*4.5;for(let F=p;F<Math.min(p+4,l);F++)for(let P=x;P<Math.min(x+4,o);P++)for(let B=C;B<Math.min(C+4,a);B++)c[h(B,P,F)]=U?w:i(t[0]+B*n,t[1]+P*n,t[2]+F*n)}let u=new Int32Array(a*o*l).fill(-1),d=[],f=[],g=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],y=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let p=0;p<l-1;p++)for(let x=0;x<o-1;x++)for(let C=0;C<a-1;C++){if(Math.abs(c[h(C,x,p)])>n*4)continue;let w=g.map(V=>c[h(C+V[0],x+V[1],p+V[2])]),U=0,F=0,P=0,B=0;for(let[V,Z]of y)if(w[V]<0!=w[Z]<0){let H=w[V]/(w[V]-w[Z]),$=g[V],X=g[Z];U+=$[0]+(X[0]-$[0])*H,F+=$[1]+(X[1]-$[1])*H,P+=$[2]+(X[2]-$[2])*H,B++}B&&(u[h(C,x,p)]=d.length/3,d.push(t[0]+(C+U/B)*n,t[1]+(x+F/B)*n,t[2]+(p+P/B)*n))}let _=(p,x,C,w,U)=>{Math.min(p,x,C,w)<0||(U?f.push(p,C,x,p,w,C):f.push(p,x,C,p,C,w))};for(let p=1;p<l-1;p++)for(let x=1;x<o-1;x++)for(let C=1;C<a-1;C++){let w=c[h(C,x,p)]<0;w!==c[h(C+1,x,p)]<0&&_(u[h(C,x-1,p-1)],u[h(C,x,p-1)],u[h(C,x,p)],u[h(C,x-1,p)],!w),w!==c[h(C,x+1,p)]<0&&_(u[h(C-1,x,p-1)],u[h(C-1,x,p)],u[h(C,x,p)],u[h(C,x,p-1)],!w),w!==c[h(C,x,p+1)]<0&&_(u[h(C-1,x-1,p)],u[h(C,x-1,p)],u[h(C,x,p)],u[h(C-1,x,p)],!w)}let m=[],v=[],T=[],E=n*.6,A=new Xt;for(let p=0;p<d.length;p+=3){let x=d[p],C=d[p+1],w=d[p+2],U=i(x+E,C,w)-i(x-E,C,w),F=i(x,C+E,w)-i(x,C-E,w),P=i(x,C,w+E)-i(x,C,w-E),B=Math.hypot(U,F,P)||1;m.push(U/B,F/B,P/B),v.push(x*3,C*3),s&&(s(A,x,C,w),T.push(A.r,A.g,A.b))}let b=new Be;return b.setAttribute("position",new Zt(d,3)),b.setAttribute("normal",new Zt(m,3)),b.setAttribute("uv",new Zt(v,2)),s&&b.setAttribute("color",new Zt(T,3)),b.setIndex(f),b}function Ei(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var zx=(()=>{let i=Ei(7),t=new Float32Array(65536);for(let e=0;e<t.length;e++)t[e]=i();return t})(),Pl=(i,t,e,n)=>zx[(i%e+e)%e+256*((t%n+n)%n)];function Ke(i,t,e=256,n=256){let s=Math.floor(i),r=Math.floor(t),a=i-s,o=t-r,l=a*a*(3-2*a),c=o*o*(3-2*o);return(Pl(s,r,e,n)*(1-l)+Pl(s+1,r,e,n)*l)*(1-c)+(Pl(s,r+1,e,n)*(1-l)+Pl(s+1,r+1,e,n)*l)*c}var sf=(i,t,e)=>(Ke(i,t,e,e)+Ke(i*2,t*2,e*2,e*2)*.5+Ke(i*4,t*4,e*4,e*4)*.25)/1.75;function zn(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}function un(i,{srgb:t=!0,repeat:e}={}){let n=new Xr(i);return n.anisotropy=8,t&&(n.colorSpace=bn),e&&(n.wrapS=n.wrapT=Oi,n.repeat.set(...e)),n}function ga(i,t,e){return zn(i,t,n=>{let s=n.createImageData(i,t);for(let r=0,a=0;r<t;r++)for(let o=0;o<i;o++,a+=4){let l=e(o/i,r/t,o,r);s.data[a]=l[0],s.data[a+1]=l[1],s.data[a+2]=l[2],s.data[a+3]=255}n.putImageData(s,0,0)})}var kx=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e);function Ll(i,t,{planks:e=0,repeat:n=[1,1],size:s=512}={}){let r=ga(s,s,(a,o)=>{let l=0,c=0;if(e){let m=Math.floor(o*e),v=o*e-m;c=m*13.7;let T=Math.abs((a+m*.37)%1-.5)<.002;l=v<.025||T?.55:0,c+=Math.floor(a+m*.37+.5)*5}let h=Ke(a*4+c,o*4+c,256,256)*1.6,u=Ke(a*5+c,o*90+h*9+c),d=Ke(a*22+c,o*250),f=.5+.5*Math.sin((o*9+h*1.5+c)*6.28),g=Ke(a*60+c,o*480)>.82?.9:1,y=u*.46+d*.34+f*.2,_=e?.82+Ke(c*3.1,c)*.34:1;return kx(i,t,y).map(m=>m*_*g*(1-l))});return un(r,{repeat:n})}function af(i=1024){let t=i/2,e=new Float32Array(t*t),n=new Float32Array(i*i);for(let l=0,c=0;l<t;l++)for(let h=0;h<t;h++,c++){let u=h/t,d=l/t,f=Ke(u*4,d*4,4,4)*1.5,g=Ke(u*4+50,d*4+50,4,4)*1.5,y=1-Math.abs(Ke(u*3+f,d*9+g,3,9)*2-1),_=1-Math.abs(Ke(u*10+g*2,d*7+f*2,10,7)*2-1),m=Ke(u*36,d*30,36,30);e[c]=y*y*.62+_*_*_*.3+m*.05}let s=(l,c)=>e[(c+t)%t*t+(l+t)%t];for(let l=0,c=0;l<i;l++)for(let h=0;h<i;h++,c++){let u=h>>1,d=l>>1,f=(h&1)/2,g=(l&1)/2;n[c]=((s(u,d)*(1-f)+s(u+1,d)*f)*(1-g)+(s(u,d+1)*(1-f)+s(u+1,d+1)*f)*g)*20+((h+l&3)<2?.22:0)+(h-l&7?0:.12)}let r=(l,c)=>n[(c+i)%i*i+(l+i)%i],a=un(ga(i,i,(l,c,h,u)=>{let d=r(h-1,u)-r(h+1,u),f=r(h,u+1)-r(h,u-1),g=Math.hypot(d,f,1.6);return[127.5+d/g*127.5,127.5+f/g*127.5,127.5+1.6/g*127.5]}),{srgb:!1,repeat:[1,1]}),o=ga(t,t,(l,c,h,u)=>{let d=150+(s(h,u)-(s(h+5,u)+s(h-5,u)+s(h,u+5)+s(h,u-5))/4)*520+s(h,u)*70;return[d,d,d]});return{normal:a,shade:o}}var Ah=i=>un(ga(512,512,(t,e)=>{let n=sf(t*24,e*24,24)*150+sf(t*60+3,e*60,60)*90;return[n,n,n]}),{srgb:!1,repeat:i}),_a=(i,t=128)=>un(ga(t,t,(e,n,s,r)=>{let a=((s>>1)+(r>>1))%2?190:120,o=a+Ke(s*.7,r*.7)*60;return[o,o,o]}),{srgb:!1,repeat:i});var of=()=>un(zn(1024,768,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#8fb9cf"),n.addColorStop(.45,"#f6dcae"),n.addColorStop(.7,"#ffc276"),i.fillStyle=n,i.fillRect(0,0,t,e),i.filter="blur(5px)";let s=Ei(5);for(let r=0;r<3;r++){i.fillStyle=["#c9a98e","#94826f","#5c6153"][r];let a=-30;for(;a<t;){let o=40+s()*90,l=90+s()*170-r*25;i.fillRect(a,e*(.78+r*.07)-l,o,e),a+=o+s()*26}}i.filter="blur(9px)";for(let r=0;r<130;r++)i.fillStyle=["#41603a","#587a41","#7b9447","#2e4a33"][r%4],i.beginPath(),i.arc(s()*t,e*.86+s()*e*.2-Math.sin(r)*26,22+s()*44,0,7),i.fill()})),rf=(i,t=600,e="")=>`${t} ${e} ${i}px "Anek Latin", sans-serif`;function lf(i,t,e,n,{mark:s,w:r=128,h:a=640}={}){return un(zn(r,a,o=>{o.fillStyle=e,o.fillRect(0,0,r,a),o.fillStyle=n,o.globalAlpha=.9,o.fillRect(0,26,r,5),o.fillRect(0,a-31,r,5),o.globalAlpha=1,s&&s(o,r/2,92,r*.3),o.save(),o.translate(r/2,a-58),o.rotate(-Math.PI/2),o.textBaseline="middle";let l=52;do o.font=rf(l--,700);while(o.measureText(i).width>a-(s?230:120));o.fillText(i,0,t?-12:2),t&&(o.font=rf(22,500),o.globalAlpha=.8,o.fillText(t,0,27)),o.restore()}))}function _n(i,t,e,n){return un(zn(i,t,s=>{s.fillStyle=e,s.fillRect(0,0,i,t),n(s,i,t)}))}var xa={gear(i,t,e,n){i.save(),i.translate(t,e);for(let s=0;s<8;s++)i.rotate(Math.PI/4),i.fillRect(-n*.2,-n*1.05,n*.4,n*.5);i.lineWidth=n*.42,i.strokeStyle=i.fillStyle,i.beginPath(),i.arc(0,0,n*.6,0,7),i.stroke(),i.restore()},dial(i,t,e,n){i.save(),i.lineCap="round",i.strokeStyle="#ffc51f",i.lineWidth=n*.46,i.beginPath(),i.arc(t,e,n*.8,.8,5.48),i.stroke(),i.fillStyle="#fff",i.beginPath(),i.arc(t+n*.85,e,n*.27,0,7),i.fill(),i.restore()},key(i,t,e,n){i.save(),i.strokeStyle=i.fillStyle,i.lineWidth=n*.3,i.beginPath(),i.arc(t,e-n*.45,n*.48,0,7),i.stroke(),i.fillRect(t-n*.15,e,n*.3,n*1.1),i.fillRect(t,e+n*.5,n*.5,n*.2),i.fillRect(t,e+n*.86,n*.4,n*.2),i.restore()}};function cf(i,t,e,n,s){i.fillStyle="#f7f6ee",i.fillRect(0,0,t,e),i.fillStyle="#b9c9c6";for(let o=32;o<t;o+=32)for(let l=32;l<e;l+=32)i.fillRect(o-1,l-1,2.4,2.4);let r=205,a=e/n.length;i.textBaseline="alphabetic",n.forEach((o,l)=>{let c=l*a+4,h=l===s;h&&(i.fillStyle="#ffcf4d",i.beginPath(),i.moveTo(r-14,c+14),i.lineTo(t-26,c+8),i.lineTo(t-34,c+54),i.lineTo(r-20,c+60),i.fill()),i.fillStyle="#16302f",i.font="46px Kalam",i.fillText(o.name,r,c+50),i.fillStyle=h?"#16302f":"#47605d",i.font="30px Kalam";let u=o.items.join(", ").split(" "),d="",f=c+88;for(let g of u)i.measureText(d+g).width>t-r-30&&(i.fillText(d,r,f),d="",f+=33),d+=g+" ";i.fillText(d,r,f)})}var rn=Math.PI,mS=Bn.clamp,Ul=Bn.smoothstep,uf=Bn.lerp,Ut={navy:"#111a30",deep:"#090e1c",blue:"#183f96",red:"#b30f1c",yellow:"#ffc425",white:"#e4e6e6"},Hx=(i,t,e=800)=>{i.font=`${e} ${t}px "Anek Latin", sans-serif`,"fontStretch"in i&&(i.fontStretch="expanded"),i.textAlign="center",i.textBaseline="middle"},Jn=(i,t,e,n,s,r,{turn:a=0,width:o,weight:l}={})=>{i.save(),i.translate(e,n),i.rotate(a),Hx(i,s,l),i.fillStyle=r,i.fillText(t,0,0,o),i.restore()};function Fl(i,t,e,n){i.save(),i.translate(t,e),i.fillStyle=Ut.yellow,i.beginPath(),i.arc(0,0,n,0,7),i.fill(),i.fillStyle=Ut.red;for(let s of[-1,1])for(let r=0;r<3;r++){let a=s*n*(.72+r*.5),o=n*(.62-r*.13),l=s*n*.3;i.beginPath(),i.moveTo(a,-o),i.lineTo(a+l,-o),i.lineTo(a+l*2.3,0),i.lineTo(a+l,o),i.lineTo(a,o),i.lineTo(a+l*1.3,0),i.fill()}Jn(i,"AM",0,n*.08,n*1.02,Ut.navy),i.restore()}function vr(i,t,e,n,s,r,a,o,l=0){i.save(),i.translate(e,n),i.rotate(l),i.fillStyle=a,i.beginPath(),i.roundRect(-s/2,-r/2,s,r,r*.16),i.fill(),i.strokeStyle="rgba(255,255,255,.28)",i.lineWidth=1.5,i.setLineDash([5,4]),i.stroke(),i.setLineDash([]),Jn(i,t,0,r*.06,r*.62,o,{width:s*.88}),i.restore()}var Ti=2048,Xi=1536,Ue=Ti/.94,Ye=i=>Ti/2+i*Ue,Je=i=>Xi-(i+.13)*Ue;function Rh(i,t){for(let[e,n,s,r]of[[0,"rgba(0,0,0,.55)",3.5,[]],[6,"rgba(210,220,240,.3)",1.6,[6,4]],[-6,"rgba(210,220,240,.3)",1.6,[6,4]]])i.strokeStyle=n,i.lineWidth=s,i.setLineDash(r),i.beginPath(),t.forEach(([a,o],l)=>i[l?"lineTo":"moveTo"](a+e,o)),i.stroke();i.setLineDash([])}var df=(i,t,e,n,s,r)=>{i.save(),i.globalCompositeOperation="overlay",i.globalAlpha=.6;for(let a=0;a<t;a+=s)for(let o=0;o<e;o+=r)i.drawImage(n,a,o,s+1,r+1);i.restore()},Gx=i=>un(zn(Ti,Xi,t=>{t.fillStyle=Ut.navy,t.fillRect(0,0,Ti,Xi);for(let e of[-1,1]){let n=s=>{t.beginPath(),t.moveTo(Ye(e*(.262+s)),0),t.bezierCurveTo(Ye(e*(.2+s)),Je(.42),Ye(e*(.158+s)),Je(.3),Ye(e*(.172+s)),Je(.12)),t.lineTo(Ye(e*(.13+s)),Xi),t.lineTo(Ye(e*.29),Xi),t.lineTo(Ye(e*.29),0),t.closePath()};t.fillStyle=Ut.red,n(-.007),t.fill(),t.fillStyle=Ut.blue,n(0),t.fill(),Jn(t,"BHUDHA DRIFTS",Ye(e*.222),Je(.185),.032*Ue,Ut.white,{turn:-e*rn/2,width:.23*Ue})}Jn(t,"ADITHYAN",Ye(0),Je(.365),.062*Ue,Ut.white,{width:.25*Ue}),Fl(t,Ye(0),Je(.292),.026*Ue),Jn(t,"Bhudha Drifts",Ye(0),Je(.225),.05*Ue,Ut.red,{width:.24*Ue}),vr(t,"PYTHON",Ye(-.093),Je(.425),.07*Ue,.023*Ue,Ut.white,Ut.navy),vr(t,"REACT",Ye(.093),Je(.425),.07*Ue,.023*Ue,Ut.blue,Ut.white),vr(t,"FLUTTER",Ye(-.082),Je(.165),.07*Ue,.022*Ue,Ut.navy,Ut.white),vr(t,"ESP32",Ye(.082),Je(.165),.064*Ue,.022*Ue,Ut.white,Ut.navy),t.fillStyle="rgba(0,0,0,.35)",t.fillRect(Ye(.012),0,3,Xi),t.strokeStyle="rgba(255,255,255,.16)",t.lineWidth=2,t.setLineDash([7,5]),t.beginPath(),t.moveTo(Ye(.009),0),t.lineTo(Ye(.009),Xi),t.stroke(),t.setLineDash([]);for(let e of[0,Ti])Jn(t,"ADITHYAN M",e,Je(.38),.06*Ue,Ut.white,{width:.27*Ue}),Fl(t,e,Je(.29),.036*Ue),Jn(t,"Bhudha Drifts",e,Je(.21),.05*Ue,Ut.red,{width:.24*Ue});t.fillStyle=Ut.deep,t.fillRect(0,Je(.052),Ti,.042*Ue),t.fillStyle="rgba(255,255,255,.14)";for(let e of[.049,.014])for(let n=0;n<Ti;n+=12)t.fillRect(n,Je(e),7,2);vr(t,"AM",Ye(.02),Je(.031),.05*Ue,.03*Ue,Ut.red,Ut.white);for(let e of[-1,1])Rh(t,[[Ye(e*.135),Je(.5)],[Ye(e*.125),Je(.4)],[Ye(e*.118),Je(.25)],[Ye(e*.11),Je(.055)]]);df(t,Ti,Xi,i,Ti/3,Ti/3)})),hf=(i,t)=>un(zn(1024,1024,(e,n)=>{e.fillStyle=Ut.navy,e.fillRect(0,0,n,n),e.fillStyle=Ut.blue,e.fillRect(0,0,130,n),e.fillRect(n-130,0,130,n),e.fillStyle=Ut.red,e.fillRect(130,0,16,n),e.fillRect(n-146,0,16,n),i?(e.fillStyle=Ut.red,e.fillRect(0,826,n,14),e.fillStyle=Ut.blue,e.fillRect(0,838,n,200),e.save(),e.translate(512,715),e.rotate(rn),Fl(e,0,0,62),e.restore(),[["PYTHON",Ut.white,Ut.navy],["SPRING BOOT",Ut.blue,Ut.white],["POSTGRESQL",Ut.red,Ut.white]].forEach((s,r)=>vr(e,s[0],512,560-r*118,300,88,s[1],s[2],rn))):(Jn(e,"ADITHYAN",512,450,140,Ut.white,{turn:-rn/2,width:520}),e.fillStyle=Ut.red,e.fillRect(0,0,n,60)),Rh(e,[[250,0],[250,n]]),Rh(e,[[774,0],[774,n]]),df(e,n,n,t,n,n)})),va=(i,t,e=[1,1])=>{let n=i.normal.clone();return n.repeat.set(...e),new De({map:t||null,color:t?"#fff":Ut.navy,roughness:.74,normalMap:n,normalScale:new vt(.85,.85),sheen:.35,sheenRoughness:.45,sheenColor:new Xt("#6a7890")})};function ff(i){let t=i.toNonIndexed(),e=t.attributes.position,n=t.attributes.uv;for(let s=0;s<e.count;s+=3){let r=[0,1,2].map(o=>Math.atan2(e.getX(s+o)/.172,e.getZ(s+o)/.118)/(2*rn)+.5),a=Math.max(...r)-Math.min(...r)>.5;r.forEach((o,l)=>n.setXY(s+l,a&&o<.5?o+1:o,(e.getY(s+l)+.13)*Ue/Xi))}return t}function pf(){let i=af(),t=Gx(i.shade);t.wrapS=Oi;let e=un(zn(256,4,n=>{n.fillStyle=Ut.navy,n.fillRect(0,0,256,4),n.fillStyle=Ut.red,n.fillRect(231,0,4,4),n.fillStyle=Ut.blue,n.fillRect(235,0,21,4)}));return e.wrapT=Oi,{torso:va(i,t,[3,2.3]),upper:va(i,hf(!0,i.shade)),fore:va(i,hf(!1,i.shade)),leg:va(i,e,[.6,1]),plain:va(i,void 0,[1,.3])}}function Ch(i,t,e,n){let a=[],o=[],l=[];for(let h=0;h<=60;h++)for(let u=0;u<=56;u++){let d=h/60,f=uf(i,t,d),g=(u/56-.5)*2*rn,y=Math.sin(g),_=Math.cos(g),m=Ke(y*1.6+20,_*1.6+f*26+20)-.5,v=n(d),T=e(d)+v*(Math.sin(f*210+y*2.2+m*9)*.0045+m*.012)+m*.006*Math.min(1,d*3);if(a.push(y*T,f,_*T),o.push(u/56,d),u<56&&h<60){let E=h*57+u;l.push(E,E+1,E+56+1,E+1,E+56+2,E+56+1)}}let c=new Be;return c.setAttribute("position",new Zt(a,3)),c.setAttribute("uv",new Zt(o,2)),c.setIndex(l),c.computeVertexNormals(),mf(c,56,60),c}function mf(i,t,e){let n=i.attributes.normal,s=new N,r=new N;for(let a=0;a<=e;a++){let o=a*(t+1),l=o+t;s.fromBufferAttribute(n,o).add(r.fromBufferAttribute(n,l)).normalize(),n.setXYZ(o,s.x,s.y,s.z),n.setXYZ(l,s.x,s.y,s.z)}}var Vx=[[.031,.093,.0108,[.044,.027,.021]],[.0105,.097,.011,[.049,.031,.022]],[-.0105,.093,.0106,[.045,.029,.022]],[-.03,.084,.0098,[.035,.021,.019]]],Wx={type:{curl:[[14,28,16],[14,32,18],[14,30,18],[12,26,16]],spread:[.05,.01,-.035,-.09],thumb:[[.02,.016,-.008],[.047,.05,-.016],[.056,.078,-.024],[.053,.102,-.032]]},point:{curl:[[4,7,5],[74,96,48],[78,96,48],[80,94,46]],spread:[0,0,0,0],thumb:[[.02,.016,-.012],[.042,.046,-.03],[.034,.078,-.046],[.012,.092,-.057]]}},zl=new N(.031,.191,-.014);function Ih(i){let{curl:t,spread:e,thumb:n}=Wx[i],s=[],r=[];Vx.forEach(([l,c,h,u],d)=>{let f=[[l*.62,.012,0,l,c,0,.0165,h*1.22]],g=l,y=c,_=0,m=0;u.forEach((v,T)=>{m+=t[d][T]*rn/180;let E=g+Math.sin(e[d])*v*Math.cos(m),A=y+Math.cos(m)*v,b=_-Math.sin(m)*v,p=[1.08,.98,.9,.8];f.push([g,y,_,E,A,b,h*p[T],h*p[T+1]]),g=E,y=A,_=b}),s.push(f)}),r.push(n.slice(1).map((l,c)=>[...n[c],...l,[.0165,.0128,.0112][c],[.0128,.0112,.0094][c]]));let a=(l,c,h,u,d)=>{let f=9;for(let g of l)f=hn(f,Wi(c,h,u,...g),d);return f};return Ds((l,c,h)=>{let u=9;for(let f of s)u=hn(u,Wi(l,c,h,...f[0]),.016);for(let f of s)u=hn(u,a(f.slice(1),l,c,h,.0035),.0042);u=hn(u,a(r[0],l,c,h,.005),.009),u=hn(u,Wi(l,c,h,0,-.012,0,0,.022,0,.026,.024),.018);let d=oi(Math.hypot(l,h*1.12)-.0345-Math.sin(c*420)*4e-4,Math.abs(c+.022)-.021,.006);return u=hn(u,d,.004),u+(Ke(l*150+30,c*95+h*90+30)-.5)*.0016*Ul(c,0,.03)},[-.062,-.05,-.082],[.082,.215,.04],.0036,(l,c,h,u)=>{l.set(Ut.navy);let d=Math.abs(c)<.05;u<-.011&&i==="type"&&l.set("#15171c"),d&&u>.004&&h>.066&&h<.082&&l.set(Ut.red),d&&u>.004&&h>=.082&&h<.087&&l.set(Ut.white),h<-.001&&h>-.043&&l.set(Math.abs(h+.021)<.008?Ut.red:Ut.deep)})}var Xx=(i,t,e)=>{let n=Vi(i,t,e,0,.046,-.014,.124,.122,.147);return n=hn(n,Vi(i,t,e,0,-.058,.046,.088,.066,.108),.075),n=hn(n,Vi(i,t,e,0,-.045,-.05,.106,.075,.098),.05),oi(n,-(t+.118-e*.06),.02)},wi={mid:.1,half:.285,wide:1.72},Ol=i=>wi.half*Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.abs(i)/wi.wide),4.5)),.5),Bl=i=>wi.mid+.05*(i/wi.wide)**2;function Nl(i,t){let e=Math.sin(i)*Math.cos(t),n=Math.sin(t),s=Math.cos(i)*Math.cos(t),r=.05,a=.24;for(let o=0;o<15;o++){let l=(r+a)/2;Xx(e*l,n*l,s*l)<0?r=l:a=l}return r}function Dl(i,t,e,n){let s=[],r=[],a=[];for(let l=0;l<=t;l++)for(let c=0;c<=i;c++){let[h,u,d]=e(c/i,l/t);if(s.push(Math.sin(h)*Math.cos(u)*d,Math.sin(u)*d,Math.cos(h)*Math.cos(u)*d),r.push(...n(c/i,l/t,h,u)),c<i&&l<t){let f=l*(i+1)+c;a.push(f,f+1,f+i+1,f+1,f+i+2,f+i+1)}}let o=new Be;return o.setAttribute("position",new Zt(s,3)),o.setAttribute("uv",new Zt(r,2)),o.setIndex(a),o.computeVertexNormals(),o}var qx=()=>un(zn(2048,1024,(i,t,e)=>{let n=a=>t/2+a/(2*rn)*t,s=a=>e/2-a/rn*e;i.fillStyle=Ut.white,i.fillRect(0,0,t,e);let r=(a,o)=>{i.fillStyle=a,i.beginPath(),i.moveTo(n(o[0][0]),s(o[0][1]));for(let l=1;l<o.length;l+=3)i.bezierCurveTo(...[0,1,2].flatMap(c=>[n(o[l+c][0]),s(o[l+c][1])]));i.fill()};for(let a of[-1,1]){let o=l=>l.map(c=>[c[0]*a,c[1]]);r(Ut.blue,o([[3.3,.5],[2.6,.62],[2.1,.42],[1.5,-.12],[1.1,-.42],[.7,-.52],[.34,-.5],[.5,-.75],[.9,-1],[1.2,-1.6],[2,-1.6],[3.3,-1.6],[3.3,-1.6],[3.3,-1],[3.3,0],[3.3,.5]])),r(Ut.navy,o([[3.3,.28],[2.6,.4],[2.15,.22],[1.62,-.28],[1.2,-.6],[.9,-.7],[.62,-.72],[.8,-.9],[1,-1.1],[1.2,-1.6],[2,-1.6],[3.3,-1.6],[3.3,-1.6],[3.3,-1],[3.3,0],[3.3,.28]])),r(Ut.yellow,o([[3.3,.62],[2.6,.74],[2.05,.52],[1.5,0],[2.05,.44],[2.6,.66],[3.3,.54],[3.3,.56],[3.3,.6],[3.3,.62]]))}for(let[a,o]of[[Ut.navy,.115],[Ut.yellow,.05],[Ut.red,0]]){i.fillStyle=a,i.beginPath(),i.moveTo(0,0);for(let l=0;l<=256;l++){let c=(l/256-.5)*2*rn;i.lineTo(n(c),s(.93-.13*Math.cos(c)+.1*Math.cos(c*3)-o))}i.lineTo(t,0),i.fill()}i.fillStyle=Ut.navy,i.fillRect(0,0,t,s(1.33));for(let a of[-1,1])Fl(i,n(a*2.12),s(.02),50),Jn(i,"ADITHYAN",n(a*1.28),s(-.5),50,Ut.white,{turn:a*.36,width:220});Jn(i,"Bhudha Drifts",n(0),s(-.4),44,Ut.red,{width:190});for(let a of[0,t])Jn(i,"ADITHYAN M",a,s(.28),60,Ut.navy,{width:330});for(let a of[-1,1])for(let o=0;o<3;o++)i.save(),i.translate(n(a*(.12+o*.1)),s(-.6+o*.012)),i.fillStyle="#07090d",i.beginPath(),i.roundRect(-13,-16,26,32,8),i.fill(),i.restore();i.fillStyle="#0b0d11",i.beginPath();for(let a=0;a<=200;a++){let o=-wi.wide*1.02+a/200*2.04*wi.wide;i.lineTo(n(o),s(Bl(o)+Ol(o/1.02)+.012))}for(let a=200;a>=0;a--){let o=-wi.wide*1.02+a/200*2.04*wi.wide;i.lineTo(n(o),s(Bl(o)-Ol(o/1.02)-.03))}i.fill();for(let a=0;a<=256;a++){let o=(a/256-.5)*2*rn;i.fillRect(n(o)-1,s(-.83+.13*Math.cos(o)),t/256+2,e)}}));function gf(){let i=new zt,t=200,e=130,n=(d,f)=>{let g=new be(d,f);return g.castShadow=g.receiveShadow=!0,i.add(g),g},s=new De({map:qx(),roughness:.34,clearcoat:1,clearcoatRoughness:.04}),r=new De({color:"#0d0f13",roughness:.4,clearcoat:.7,clearcoatRoughness:.2}),a=new qe({color:"#c3c7cb",metalness:1,roughness:.3}),o=Dl(t,e,(d,f)=>{let g=(d-.5)*2*rn,y=(f-.5)*rn*.9999,_=Nl(g,y),m=Ol(g),v=Math.abs(g)<wi.wide?Ul(m-Math.abs(y-Bl(g)),-.03,.03):0,T=Math.exp(-(((Math.abs(g)-.32)/.07)**2))*Ul(y,.62,.72)*(1-Ul(y,.98,1.1));return[g,y,_-v*.006+T*.005]},(d,f)=>[d,f]);mf(o,t,e),n(o,s);let l=new De({color:"#3a2a20",roughness:.05,metalness:.9,clearcoat:1,clearcoatRoughness:.02,iridescence:.45,iridescenceIOR:1.7,iridescenceThicknessMinimum:250,iridescenceThicknessMaximum:250,envMapIntensity:1.5,side:Pn}),c=(d,f,g)=>(y,_)=>{let m=(y-.5)*2*wi.wide*.995,v=Ol(m),T=Bl(m)+uf(f,d,_)*v,E=Math.min(1,Math.min(y,1-y)*40,Math.min(_,1-_)*14);return[m,T,Nl(m,T)+g*Math.sqrt(E)-.001]};n(Dl(110,30,c(1,-1,.0032),(d,f)=>[d,f]),l);let h=un(zn(2048,128,(d,f,g)=>{d.fillStyle=Ut.navy,d.fillRect(0,0,f,g),d.fillStyle=Ut.red,d.fillRect(0,g-12,f,12);for(let y of[.5,.2,.8])Jn(d,"ADITHYAN",f*y,g*.48,92,Ut.white,{width:360})}));n(Dl(110,8,(d,f)=>{let[g,y,_]=c(1.03,.56,.0046)(.07+d*.86,f);return[g,y,_]},(d,f)=>[d,f]),new De({map:h,roughness:.35,clearcoat:.8,side:Pn}));for(let d of[-1,1]){let f=(_,m,v)=>{let T=Nl(_,m)+v;return new N(Math.sin(_)*Math.cos(m)*T,Math.sin(m)*T,Math.cos(_)*Math.cos(m)*T)},g=(_,m,v,T,E,A)=>{let b=n(new vi(v*.86,v,T,32),E);b.position.copy(f(_,m,A)),b.quaternion.setFromUnitVectors(new N(0,1,0),b.position.clone().normalize())};g(d*1.6,.15,.0165,.007,r,.003),g(d*1.6,.15,.006,.004,a,.008),g(d*2.05,-.42,.0085,.012,a,.004);let y=n(new ts(.0055,.07,6,14),r);y.position.copy(f(rn-d*.34,.52,.002)),y.quaternion.setFromUnitVectors(new N(0,1,0),f(rn-d*.3,.85,0).sub(f(rn-d*.38,.2,0)).normalize())}let u=Dl(60,10,(d,f)=>{let g=rn+(d-.5)*1.7,y=-.3+f*.2,_=Nl(g,y)+.014*Math.sin(f*rn*.5)*Math.pow(Math.sin(d*rn),.6)*(f<1?1:0);return[g,y,_]},(d,f)=>[d,f]);return n(u,r).material.side=Pn,i}var an=(i,t,e)=>new N(i,t,e),_f=an(0,1,0),ya=Bn.clamp,cs=Bn.smoothstep,xf=(i,t,e)=>{let n=Math.abs(i),s=Vi(i,t,e,0,.07,0,.152,.2,.118);s=hn(s,Vi(i,t,e,0,.31,0,.172,.19,.114),.1),s=hn(s,Wi(n,t,e,.03,.468,-.02,.152,.432,-.01,.056,.064),.06),s=hn(s,Vi(n,t,e,.07,.335,.062,.07,.062,.05),.05),s=oi(s,t-.525+e*.3,.02);let r=Math.exp(-(((t-.031)/.022)**2)),a=(1-cs(t,.1,.27))*(1-r),o=Ke(i*13+9,t*15+e*8+9)-.5;return s+r*.005+Math.sin(t*105+n*26+o*11)*.005*a+o*.016*(1-r)+Math.sin((n*.8-t*.6)*120+o*8)*.0022*cs(t,.33,.43)*cs(n,.07,.13)};function vf(){let i=new zt,t=new zt;t.position.y=.56,i.add(t);let e=pf(),n=new De({color:"#101216",roughness:.38,clearcoat:.8,clearcoatRoughness:.15}),s=new De({vertexColors:!0,roughness:.78,sheen:.3,sheenRoughness:.5,sheenColor:new Xt("#5a6fa8")}),r=(ot,st,at)=>{let Wt=new be(ot,st);return Wt.castShadow=Wt.receiveShadow=!0,at.add(Wt),Wt};r(ff(Ds(xf,[-.25,-.13,-.16],[.25,.55,.16],.0095)),e.torso,t),r(new vi(.056,.064,.14,32),new qe({color:"#17191e",roughness:.9}),t).position.set(0,.54,-.018);let o=r(new ri([[.078,-.03],[.077,0],[.072,.03],[.0695,.04],[.066,.04],[.066,0]].map(ot=>new vt(...ot)),40),e.plain,t);o.position.set(0,.512,-.02),o.rotation.x=.2;let l=r(new Zn(.0695,.0032,8,48),new qe({color:Ut.red,roughness:.7}),t);l.position.set(0,.551,-.012),l.rotation.x=Math.PI/2+.2,r(Ds((ot,st,at)=>{let Wt=Math.abs(ot),ft=xf(ot,st,at),It=Math.abs(ft-.009)-.0065,Bt=Math.abs(Wt-.098-Math.max(0,at)*-.12)-.021,bt=oi(Wt-.1,at+.045,.012),pe=oi(It,hn(oi(Bt,at-.082,.02),bt,.03),.009);return hn(pe,oi(Math.abs(at+.092+(st-.5)*.12)-.008,oi(Wt-.075+(st-.5)*.15,Math.abs(st-.53)-.07,.02),.008),.02)},[-.19,.3,-.17],[.19,.62,.17],.0068),n,t);let c=new zt;c.position.set(0,.672,.012),t.add(c),c.add(gf());let h=new De({vertexColors:!0,roughness:.55,clearcoat:.2});for(let ot of[-1,1]){let st=Ds((It,Bt,bt)=>{let pe=Wi(It,Bt,bt,0,.53,0,ot*.035,.52,.38,.09,.067);pe=hn(pe,Wi(It,Bt,bt,ot*.035,.52,.4,ot*.03,.1,.365,.066,.052),.05);let ve=Ke(It*14+30,Bt*12+bt*14+30)-.5,Ee=Math.exp(-((Math.hypot(Bt-.49,bt-.35)/.1)**2)),ye=1-cs(Bt,.12,.26),Qe=1-cs(bt,.06,.2);return pe+ve*.016+Math.sin((Bt-bt)*95+It*20+ve*10)*.0045*Math.max(Ee,Qe*.8)+Math.sin(Bt*150+It*25+ve*8)*.0038*ye},[-.15,.055,-.12],[.15,.66,.52],.0115),at=st.attributes.position,Wt=st.attributes.uv;for(let It=0;It<at.count;It++)Wt.setXY(It,(()=>{let Bt=cs(at.getZ(It),0,.36);return ya(.5+(at.getX(It)*ot-.034*Bt)/(.18-Bt*.058),.01,.99)})(),(at.getZ(It)-at.getY(It))*3.2);r(st,e.leg,i).position.x=ot*.09,r(Ds((It,Bt,bt)=>{let pe=hn(Vi(It,Bt,bt,0,.042,.062,.041,.036,.102),Wi(It,Bt,bt,0,.06,-.02,0,.15,-.012,.043,.044),.045);return pe=oi(pe,.006-Bt,.006),pe+Math.sin((Bt+bt*.3)*300)*6e-4*cs(Bt,.05,.08)},[-.07,-.005,-.1],[.07,.16,.19],.0068,(It,Bt,bt,pe)=>{It.set(bt<.017?"#e9e9e6":bt<.023?Ut.red:pe>.1?"#14161b":Ut.navy)}),h,i).position.set(ot*.12,0,.36)}let u=.285,d=.265,f=(ot,st)=>at=>.18*Math.min(1,at*4)+Math.exp(-(((at-ot)/st)**2)),g=ot=>st=>{let at=1;for(;at<ot.length-1&&st>ot[at][0];)at++;let Wt=ot[at-1],ft=ot[at];return Bn.lerp(Wt[1],ft[1],cs(st,Wt[0],ft[0]))},y=Ch(-.052,u+.03,g([[0,.012],[.06,.048],[.17,.066],[.55,.06],[.86,.053],[.95,.044],[1,.012]]),f(.84,.2)),_=Ch(-.04,d-.024,g([[0,.012],[.07,.042],[.18,.053],[.45,.05],[.85,.04],[.96,.039],[1,.034]]),f(.12,.2)),m=Ih("type"),v=Ih("point"),T=[-1,1].map(ot=>{let st=new zt,at=new zt,Wt=new zt;i.add(st,at,Wt),r(y,e.upper,st),r(_,e.fore,at);let ft=r(new Zn(.0355,.0045,10,40),e.plain,at);ft.position.y=d-.026,ft.rotation.x=Math.PI/2;let It=r(m,s,Wt),Bt=ot<0?r(v,s,Wt):null;return It.scale.x=ot,Bt&&(Bt.scale.x=ot,Bt.visible=!1),{side:ot,upper:st,fore:at,hand:Wt,flat:It,point:Bt}}),E=an(-zl.x,zl.y,zl.z),A=an(),b=an(),p=an(),x=an(),C=an(),w=an(),U=new oe,F=an(),P=an(),B=an(),V=(ot,st,at,Wt,ft)=>{P.set(at,Wt,ft),P.addScaledVector(st,-P.dot(st)).normalize(),F.crossVectors(st,P),ot.quaternion.setFromRotationMatrix(U.makeBasis(F,st,P))};function Z(ot,st,at,Wt){A.set(ot.side*.172,.425,-.004).applyMatrix4(t.matrix),x.copy(st).sub(A);let ft=ya(x.length(),.12,u+d-.004);x.normalize(),b.copy(A).addScaledVector(x,ft);let It=(u*u-d*d+ft*ft)/(2*ft),Bt=Math.sqrt(Math.max(0,u*u-It*It));p.set(ot.side*.55,-1,-.35),C.copy(p).addScaledVector(x,-p.dot(x)).normalize(),w.copy(A).addScaledVector(x,It).addScaledVector(C,Bt),ot.upper.position.copy(A),V(ot.upper,B.copy(w).sub(A).normalize(),ot.side,.15,.25),ot.fore.position.copy(w),V(ot.fore,B.copy(b).sub(w).normalize(),ot.side,.8,0),P.copy(Wt).addScaledVector(at,-Wt.dot(at)).normalize(),F.crossVectors(at,P),ot.hand.position.copy(b),ot.hand.quaternion.setFromRotationMatrix(U.makeBasis(F,at,P))}let H={point:0,yaw:0,pitch:0},$=an(),X=an(),Q=an(),Et=an(-.42,-.5,.74).normalize(),wt=an(),Kt=an(),q=an(),Mt=new oe;function Rt(ot,st,{point:at,target:Wt,lookAt:ft,still:It}){let Bt=It?1:1-Math.exp(-st*6);H.point+=(at-H.point)*Bt;let bt=H.point,pe=It?0:Math.sin(ot*1.5);t.rotation.set(.07+bt*.2+pe*.006,-bt*.12,bt*.05),t.updateMatrix(),i.updateMatrixWorld(),Mt.copy(i.matrix).invert();for(let Qe of T){let le=Qe.side,Ae=It?0:Math.max(0,Math.sin(ot*(le>0?9.1:10.3))*Math.sin(ot*1.9+le))*.011;if($.set(le*.098+(It?0:Math.sin(ot*1.3+le)*.012),.83+Ae,.335),Q.set(-le*.2,-.16,1).normalize(),wt.copy(_f),le<0&&bt>.001){X.copy(Wt).applyMatrix4(Mt);let ue=Kt.copy(Et).normalize();P.copy(_f).addScaledVector(ue,-ue.y).normalize(),F.crossVectors(ue,P),X.addScaledVector(F,-E.x).addScaledVector(ue,-E.y).addScaledVector(P,-E.z),$.lerp(X,bt),$.y+=Math.sin(bt*Math.PI)*.12,Q.lerp(ue,bt).normalize()}le>0&&bt>.001&&(X.set(.13,.665,.2),$.lerp(X,bt),Q.lerp(Kt.set(-.1,-.12,1),bt).normalize()),Z(Qe,$,Q,wt)}T[0].flat.visible=!(T[0].point.visible=bt>.4),q.copy(ft).applyMatrix4(Mt),q.sub(an(0,1.27,.08));let ve=ya(Math.atan2(q.x,q.z),-1.25,1.25),Ee=ya(-Math.atan2(q.y,Math.hypot(q.x,q.z)),-.5,.75),ye=It?1:1-Math.exp(-st*4);H.yaw+=(ve-H.yaw)*ye,H.pitch+=(Ee-H.pitch)*ye,c.rotation.set(ya(H.pitch*.7,-.3,.34)-t.rotation.x,H.yaw*.78,0,"YXZ")}return{root:i,update:Rt}}var Xh={};Of(Xh,{book:()=>yr,bottle:()=>Hh,box:()=>Gt,bus:()=>Nh,chipBoard:()=>Hl,cyl:()=>Ze,deskPhone:()=>Fh,documentBinder:()=>Ph,floorPlant:()=>Vh,globe:()=>Wh,gloss:()=>Ai,metal:()=>je,phone:()=>Uh,plant:()=>ba,put:()=>tt,raceCar:()=>Oh,robotArm:()=>Bh,scooter:()=>Gh,signpost:()=>Dh,std:()=>fe,templateCards:()=>kh,waterRobot:()=>zh});var Ma=new N;function $n(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ma.copy(t),Ma[n]=0,Ma.normalize();let c=.5*a/(a+o),h=1-Ma.angleTo(i)/l;return Math.sign(Ma[e])===1?h*c:o/(a+o)+c+c*(1-h)}var kl=class i extends cn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,y=new N,_=.5/a;for(let m=0,v=0;m<u.length;m+=3,v+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/g)){case 0:y.set(1,0,0),f[v+0]=$n(y,c,"z","y",r,n),f[v+1]=1-$n(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),f[v+0]=1-$n(y,c,"z","y",r,n),f[v+1]=1-$n(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),f[v+0]=1-$n(y,c,"x","z",r,t),f[v+1]=$n(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),f[v+0]=1-$n(y,c,"x","z",r,t),f[v+1]=1-$n(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),f[v+0]=1-$n(y,c,"x","y",r,t),f[v+1]=1-$n(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),f[v+0]=$n(y,c,"x","y",r,t),f[v+1]=1-$n(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var fe=(i,t=.6,e={})=>new qe({color:i,roughness:t,...e}),Ai=(i,t={})=>new De({color:i,roughness:.32,clearcoat:.8,clearcoatRoughness:.15,...t}),je=(i="#b8bdbd",t=.28)=>new qe({color:i,roughness:t,metalness:1});function tt(i,t,e,n=0,s=0,r=0,a=0,o=0,l=0){let c=new be(t,e);return c.position.set(n,s,r),c.rotation.set(a,o,l),c.castShadow=c.receiveShadow=!0,i.add(c),c}var Gt=(i,t,e,n=.006,s=3)=>new kl(i,t,e,s,Math.min(n,i/2.01,t/2.01,e/2.01)),Ze=(i,t,e=32,n=i)=>new vi(n,i,t,e),Cn=Math.PI/2,Yx=fe("#efece2",.95),Sa=fe("#15181a",.55),Zx=fe("#17191a",.9);function yr(i,t,e,n,s,r,a,o={}){let l=new zt,c=fe(n,o.rough??.62);return tt(l,Gt(i-.006,t-.012,e-.01,.002),Yx,0,t/2,-.004),tt(l,Gt(.004,t,e,.0018),c,-i/2+.002,t/2,0),tt(l,Gt(.004,t,e,.0018),c,i/2-.002,t/2,0),tt(l,Gt(i,t,.008,.0035),c,0,t/2,e/2-.002),r&&tt(l,new Ce(i*.94,t*.985),new qe({map:lf(r,a,n,s,{mark:o.mark,h:640,w:Math.round(640*i/t)}),roughness:.55}),0,t/2,e/2+.0023),l}function Ph(){return yr(.088,.315,.25,"#15171c","#ffffff","Document Control","",{mark:xa.dial,rough:.4})}function Lh(i,t,e="#d8dbd8"){let n=new zt;return tt(n,new Zn(i*.74,i*.28,14,30),Zx,0,0,0).scale.z=t/(i*.56),tt(n,Ze(i*.56,t*.8,26),je(e,.35),0,0,0,Cn),tt(n,Ze(i*.18,t*.95,14),fe("#5b6060",.5),0,0,0,Cn),n}function Nh(){let i=new zt,t=Ai("#c22a1c"),e=Ai("#f3b521"),n=new De({color:"#16272b",roughness:.06,metalness:.2,clearcoat:1}),s=.3,r=.098;tt(i,Gt(s,.046,r,.012,5),t,0,.046,0),tt(i,Gt(s-.002,.013,r+.0012,.004),e,0,.066,0),tt(i,Gt(s-.006,.05,r-.008,.013,5),n,0,.096,0),tt(i,Gt(s-.002,.024,r,.011,5),e,0,.129,0);for(let u=0;u<7;u++)for(let d of[-1,1])tt(i,Gt(.007,.052,.004,.0015),e,-.137+u*.0435,.096,d*(r/2-.003));for(let u of[-1,1])tt(i,Gt(.007,.052,.006,.002),e,.143,.096,u*.04);for(let u of[-1,1]){tt(i,Ze(.0016,.17,8),je(),-.03,.155,u*.036,0,0,Cn);for(let d of[-.11,-.03,.05])tt(i,Ze(.0014,.016,8),je(),d,.148,u*.036)}tt(i,Gt(.055,.022,.05,.005),fe("#7b5638",.7),-.08,.153,.004),tt(i,Gt(.042,.028,.042,.008),fe("#35606a",.75),-.022,.156,-.008),tt(i,Gt(.05,.017,.036,.005),fe("#d9d2bd",.8),.03,.15,.006);let a=un(zn(512,72,(u,d,f)=>{u.fillStyle="#14191a",u.fillRect(0,0,d,f),u.fillStyle="#ffd35a",u.font='700 50px "Anek Latin"',u.textAlign="center",u.fillText("TRAVELS ERP",d/2,54)})),o=new qe({map:a,emissive:"#ffffff",emissiveMap:a,emissiveIntensity:.5,roughness:.4});tt(i,new Ce(.12,.0165),o,.02,.129,r/2+6e-4),tt(i,new Ce(.07,.0135),o,s/2+6e-4,.129,0,0,Cn);let l=fe("#fff4cf",.2,{emissive:"#ffdf9a",emissiveIntensity:1.6}),c=fe("#ff3a25",.3,{emissive:"#ff2a10",emissiveIntensity:.8});for(let u of[-1,1])tt(i,new Xe(.0085,18,12),l,s/2-.002,.044,u*.034).scale.x=.5,tt(i,Gt(.004,.016,.008,.002),c,-s/2,.05,u*.038);tt(i,Gt(.008,.009,r+.002,.003),je(),s/2,.027,0),tt(i,Gt(.005,.012,.044,.002),Sa,s/2+.001,.046,0);let h=[];for(let u of[-.092,.096])for(let d of[-1,1]){let f=Lh(.023,.016);f.position.set(u,.023,d*(r/2-.006)),i.add(f),h.push(f)}return i.userData.wheels=h,i}function Dh(i){let t=new zt;tt(t,Ze(.0028,.19,12),je("#8f9695",.4),0,.095,0),tt(t,Ze(.013,.005,24),Sa,0,.003,0);let e=_n(320,110,"#12514a",(n,s,r)=>{n.strokeStyle="#f4f7f3",n.lineWidth=5,n.strokeRect(9,9,s-18,r-18),n.fillStyle="#f4f7f3",n.font='650 52px "Anek Latin"',n.textAlign="center",n.fillText(i,s/2,73)});return tt(t,Gt(.124,.044,.004,.002),fe("#12514a",.5),0,.2,0),tt(t,new Ce(.122,.042),new qe({map:e,roughness:.5}),0,.2,.0024),t}function Uh(){let i=new zt,t=new zt;i.add(t),t.position.set(0,.093,0),t.rotation.x=-.2,tt(t,Gt(.082,.168,.009,.0045,5),je("#30373a",.35));let e=_n(328,680,"#f1f5f2",(n,s)=>{n.fillStyle="#12514a",n.fillRect(0,0,s,150),n.fillStyle="#fff",n.font='650 40px "Anek Latin"',n.fillText("ERP on mobile",26,104),["Orders","Stock","Approvals","Staff"].forEach((r,a)=>{let o=24+a%2*146,l=176+(a>>1)*146;n.fillStyle=["#f5b32e","#cfe3dc","#dfe3f3","#f3d4c8"][a],n.beginPath(),n.roundRect(o,l,134,134,18),n.fill(),n.fillStyle="#16302f",n.font='600 27px "Anek Latin"',n.fillText(r,o+14,l+112)});for(let r=0;r<3;r++)n.fillStyle="#dbe5e0",n.beginPath(),n.roundRect(24,484+r*62,280,48,12),n.fill()});return tt(t,new Ce(.076,.16),new qe({map:e,emissive:"#fff",emissiveMap:e,emissiveIntensity:.35,roughness:.15}),0,0,.0047),tt(i,Gt(.066,.008,.07,.003),je("#30373a",.4),0,.004,.002),tt(i,Gt(.05,.07,.005,.002),je("#30373a",.4),0,.036,-.022,-.2),tt(i,Gt(.066,.014,.008,.003),je("#30373a",.4),0,.012,.026),i}function Fh(){let i=new zt,t=fe("#d8dcd6",.45),e=fe("#23292b",.5);tt(i,Gt(.17,.03,.15,.01),t,0,.025,0,.2),tt(i,Gt(.042,.024,.165,.01,5),e,-.058,.062,0,.2),tt(i,Gt(.044,.03,.042,.012,5),e,-.058,.063,.062,.2),tt(i,Gt(.044,.03,.042,.012,5),e,-.058,.087,-.058,.2);let n=_n(256,128,"#bfe0c4",r=>{r.fillStyle="#18342a",r.font='600 34px "Anek Latin"',r.fillText("Factory floor",18,54),r.font='500 28px "Anek Latin"',r.fillText("Calling\u2026",18,96)});tt(i,new Ce(.082,.036),new qe({map:n,emissive:"#fff",emissiveMap:n,emissiveIntensity:.3}),.03,.0535,-.04,.2-Cn);for(let r=0;r<12;r++)tt(i,Gt(.017,.006,.013,.0025),e,.007+r%3*.023,.0465-(r>>2)*0-Math.floor(r/3)*.0038,.004+Math.floor(r/3)*.018,.2);let s=[];for(let r=0;r<=160;r++){let a=r/160;s.push(new N(-.085-Math.sin(a*3.14)*.022+Math.cos(r*.9)*.005,.035-Math.sin(a*3.14)*.02+Math.sin(r*.9)*.005,.07-a*.13))}return tt(i,new Es(new es(s),500,.0018,6),e),i}function Oh(){let i=new zt,t=Ai("#1b3fb0"),e=Ai("#f5b32e"),n=fe("#17191b",.4);tt(i,Gt(.21,.006,.062,.003),n,-.01,.014,0);let s=tt(i,Ze(.02,.12,24,.007),t,.105,.03,0,0,0,-Cn);s.scale.x=.75,tt(i,new Xe(.03,32,20),t,0,.035,0).scale.set(2.2,.72,.82),tt(i,new Xe(.026,28,18),t,-.055,.042,0).scale.set(2.4,.95,.6);for(let o of[-1,1])tt(i,new Xe(.022,24,16),t,-.028,.028,o*.031).scale.set(2.2,.72,.7),tt(i,Gt(.03,.012,.003,.001),e,-.02,.031,o*.0465);tt(i,Gt(.026,.005,.15,.002),e,.155,.014,0);for(let o of[-1,1])tt(i,Gt(.034,.018,.003,.001),t,.153,.019,o*.075);tt(i,Gt(.026,.004,.092,.002),e,-.118,.073,0),tt(i,Gt(.02,.004,.092,.002),t,-.123,.06,0);for(let o of[-1,1])tt(i,Gt(.036,.045,.003,.001),t,-.118,.055,o*.046);tt(i,new Zn(.019,.0025,10,28,Math.PI),n,.012,.055,0,Cn,0,-Cn),tt(i,new Xe(.0125,22,16),Ai("#f2f2ec"),-.008,.058,0),tt(i,Gt(.012,.005,.018,.002),Sa,.002,.059,0);for(let[o,l,c]of[[.092,.025,.022],[-.088,.027,.028]])for(let h of[-1,1]){let u=Lh(l,c,"#444b4d");u.position.set(o,l,h*.064),i.add(u),tt(i,Ze(.002,.04,8),n,o,l+.003,h*.038,Cn)}return i}function Bh(){let i=new zt,t=Ai("#f08a24"),e=fe("#262b2d",.5);i.userData.joints=[],tt(i,Ze(.045,.02,40),e,0,.01,0);let n=new zt;i.add(n),tt(n,Ze(.032,.03,32,.028),t,0,.034,0);let s=(c,h,u,d)=>{let f=new zt;return f.position.y=h,f.rotation.z=d,c.add(f),tt(f,Ze(.017,.042,28),e,0,0,0,Cn),tt(f,Gt(.022,u,.024,.007),t,0,u/2,0),i.userData.joints.push(f),f},r=s(n,.058,.1,.42),a=s(r,.1,.085,-1.35),o=s(a,.085,.038,-.75);i.userData.turn=n;for(let c of[-1,1])tt(o,Gt(.005,.03,.012,.002),je(),c*.011,.055,0,0,0,c*-.3),tt(o,Gt(.005,.022,.012,.002),je(),c*.0125,.077,0,0,0,c*.32);let l=new es([[-.04,.008,.02],[-.07,.004,.045],[-.085,.005,.03],[-.105,.005,.05]].map(c=>new N(...c)));return tt(i,new Es(l,30,.0016,6),fe("#c23a2c",.6)),tt(i,Ze(.013,.004,24),fe("#e7e9e4",.7),-.107,.003,.052),tt(i,Ze(.005,.006,16),je(),-.107,.005,.052),i}function zh(){let i=new zt,t=Ai("#e9ede8"),e=Ai("#1c8a8c");for(let s of[-1,1])tt(i,new ts(.017,.15,10,24),t,0,.025,s*.048,0,0,Cn).scale.set(.9,1,1),tt(i,new ts(.0172,.02,8,24),e,.055,.025,s*.048,0,0,Cn);tt(i,Gt(.13,.009,.094,.003),e,-.012,.044,0),tt(i,Gt(.06,.034,.056,.008),t,-.034,.065,0);let n=_n(256,256,"#12233f",s=>{s.strokeStyle="#6f88b0",s.lineWidth=3;for(let r=0;r<=4;r++)s.beginPath(),s.moveTo(r*64,0),s.lineTo(r*64,256),s.moveTo(0,r*64),s.lineTo(256,r*64),s.stroke()});tt(i,Gt(.078,.004,.078,.001),je(),-.034,.088,0,0,0,.1),tt(i,new Ce(.074,.074),new De({map:n,roughness:.15,clearcoat:1}),-.0342,.0905,0,-Cn,.1,0),tt(i,Gt(.1,.003,.062,.001),fe("#2a3032",.8),.066,.036,0,0,0,-.42);for(let s=0;s<7;s++)tt(i,Gt(.003,.009,.06,.001),e,.03+s*.0125,.054-s*.0056,0,0,0,-.42);return tt(i,Ze(.0012,.05,8),je(),-.058,.105,.02),tt(i,new Xe(.004,14,10),fe("#ff5c36",.4,{emissive:"#ff3d14",emissiveIntensity:1}),-.058,.131,.02),i}function Hl(){let i=new zt,t=new zt;i.add(t),t.position.set(0,.083,0),t.rotation.x=-.24;let e=_n(640,460,"#0f5a3c",(s,r,a)=>{let o=Ei(4);s.strokeStyle="#2f8a60",s.lineWidth=5,s.lineJoin="round";for(let l=0;l<38;l++){let c=Math.round(o()*40)*16,h=Math.round(o()*28)*16;s.beginPath(),s.moveTo(c,h);for(let u=0;u<3;u++)o()>.5?c+=(o()>.5?1:-1)*64:h+=(o()>.5?1:-1)*64,s.lineTo(c,h);s.stroke(),s.fillStyle="#dcb85a",s.beginPath(),s.arc(c,h,7,0,7),s.fill()}s.fillStyle="#e9f3ea",s.font='600 30px "Anek Latin"',s.fillText("module counter",26,a-26)});tt(t,Gt(.205,.148,.004,.0018),fe("#0f5a3c",.5)),tt(t,new Ce(.202,.145),new De({map:e,roughness:.4,clearcoat:.5}),0,0,.0022),tt(t,Gt(.052,.052,.008,.002),fe("#1a1d1f",.4),-.045,.012,.006),tt(t,new Ce(.046,.046),new qe({map:_n(128,128,"#1c2022",s=>{s.fillStyle="#c9d0cd",s.font='650 30px "Anek Latin"',s.fillText("Verilog",16,72)}),roughness:.5}),-.045,.012,.0101);for(let s=0;s<9;s++)for(let r of[-1,1])tt(t,Gt(.0022,.006,.002,8e-4),je("#d9d9d2"),-.065+s*.005,.012+r*.0285,.0035),tt(t,Gt(.006,.0022,.002,8e-4),je("#d9d9d2"),-.045+r*.0285,-.008+s*.005,.0035);let n=_n(320,190,"#0b1413",(s,r)=>{s.strokeStyle="#8df0a8",s.lineWidth=6,[16,32,64].forEach((a,o)=>{s.beginPath();for(let l=0,c=0;l<=r;l+=a,c^=1){let h=50+o*58-c*32;s.lineTo(l,h),s.lineTo(l+a,h)}s.stroke()})});tt(t,Gt(.072,.045,.006,.002),Sa,.055,.014,.005),tt(t,new Ce(.065,.038),new qe({map:n,emissive:"#fff",emissiveMap:n,emissiveIntensity:.8}),.055,.014,.0083);for(let s=0;s<4;s++)tt(t,new Xe(.003,12,8),fe("#ffc94d",.3,{emissive:"#ffae1a",emissiveIntensity:s%2?2:.1}),.03+s*.014,-.028,.004);return tt(i,Gt(.17,.012,.04,.004),fe("#8a5a34",.6),0,.006,.01),i}function kh(){let i=new zt,t=(e,n,s,r,a)=>{let o=new zt;o.position.set(e,.082,n),o.rotation.set(-.13,s,0,"YXZ"),i.add(o),tt(o,Gt(.13,.16,.008,.003),fe("#f2f4f1",.5)),tt(o,new Ce(.12,.15),new De({map:_n(480,600,r,a),roughness:.3,clearcoat:.5}),0,0,.0042)};return t(.04,-.03,-.16,"#e9ece4",(e,n)=>{e.fillStyle="#25302b",e.font='650 50px "Anek Latin"',e.fillText("The shop",36,80),["#c1764a","#6d8c74","#e2b64a","#4c6f8a"].forEach((s,r)=>{e.fillStyle="#fff",e.beginPath(),e.roundRect(36+r%2*212,120+(r>>1)*226,196,206,14),e.fill(),e.fillStyle=s,e.beginPath(),e.arc(134+r%2*212,205+(r>>1)*226,52,0,7),e.fill(),e.fillRect(56+r%2*212,288+(r>>1)*226,100,10)})}),t(-.045,.03,.14,"#3a45c9",(e,n,s)=>{e.fillStyle="#fff",e.font='700 92px "Anek Latin"',e.fillText("Your",40,130),e.fillText("portfolio",40,214),e.fillStyle="#ffc857",e.beginPath(),e.arc(330,420,104,0,7),e.fill(),e.fillStyle="#ff7f5c",e.fillRect(48,350,180,180)}),i}function Hh(){let i=new zt,t=new De({color:"#6b3510",roughness:.1,clearcoat:1,metalness:.1}),e=(n,s,r)=>{let a=new zt;a.position.set(s,0,r),a.scale.setScalar(n),i.add(a),tt(a,new ri([[0,0],[.03,0],[.034,.004],[.034,.088],[.029,.103],[.013,.114],[.013,.126],[0,.126]].map(c=>new vt(...c)),40),t),tt(a,Ze(.0155,.024,30),fe("#e9e4d2",.5),0,.136,0);let o=_n(512,256,"#f1eedd",(c,h)=>{c.textAlign="center",c.fillStyle="#365a35",c.font='700 50px "Anek Latin"',c.fillText("Gayathri",h/2,118),c.fillText("Naturals",h/2,172),c.beginPath(),c.ellipse(h/2,46,11,26,.6,0,7),c.fill()}),l=tt(a,new vi(.0345,.0345,.05,40,1,!0,-1.3,2.6),new qe({map:o,roughness:.8}),0,.047,0);l.castShadow=!1};return e(1.05,-.03,0),e(.74,.042,.022),i}function Gh(){let i=new zt,t=Ai("#2c7f86"),e=fe("#3a2a20",.6),n=je("#d6dad8",.18);for(let o of[-.058,.066]){let l=Lh(.024,.013);l.position.set(o,.024,0),i.add(l)}tt(i,new Xe(.036,32,20),t,-.05,.052,0).scale.set(1.25,.88,.72),tt(i,Gt(.075,.008,.042,.004),t,.012,.031,0),tt(i,Gt(.012,.07,.05,.006),t,.046,.064,0,0,0,.28);let r=tt(i,new Xe(.028,26,16,0,6.283,0,1.3),t,.066,.026,0);r.scale.z=.5,tt(i,Gt(.074,.015,.034,.007,5),e,-.045,.09,0),tt(i,Ze(.004,.07,12),n,.042,.1,0,0,0,.28),tt(i,Ze(.0028,.078,12),n,.031,.135,0,Cn);for(let o of[-1,1])tt(i,Ze(.0045,.018,14),Sa,.031,.135,o*.038,Cn),tt(i,Ze(.0012,.024,8),n,.034,.147,o*.027),tt(i,new Xe(.009,18,12),n,.034,.161,o*.027).scale.x=.35;tt(i,new Xe(.0125,22,16),n,.043,.125,0),tt(i,new Xe(.0105,20,14),fe("#fff5d8",.2,{emissive:"#ffe6ad",emissiveIntensity:.7}),.049,.125,0);let a=fe("#ff9a1f",.3,{emissive:"#ff8400",emissiveIntensity:0});for(let o of[-1,1])tt(i,new Xe(.0055,14,10),a,.05,.108,o*.021),tt(i,new Xe(.0055,14,10),a,-.09,.062,o*.016);return i.userData.blink=a,i}function yf(i,t,e,n){let s=[],r=[],a=[],o=n*2;for(let c=0;c<=o;c++)for(let h=0;h<=n;h++){let u=c/o,d=h/n*2-1,f=t/2*Math.pow(Math.sin(Math.PI*Math.pow(u,.78)),.8),g=d*f;if(s.push(g,i*(u-u*u*.12),-e*u*u+Math.abs(d)*f*.42+Math.sin(u*17+d*2)*f*.07*Math.abs(d)),r.push(h/n,u),h<n&&c<o){let y=c*(n+1)+h;a.push(y,y+1,y+n+1,y+1,y+n+2,y+n+1)}}let l=new Be;return l.setAttribute("position",new Zt(s,3)),l.setAttribute("uv",new Zt(r,2)),l.setIndex(a),l.computeVertexNormals(),l}var Jx,Mf=()=>Jx||=[["#1f3d20","#5d7f45"],["#33552a","#83a05c"]].map(([i,t])=>new De({roughness:.4,side:2,clearcoat:.25,clearcoatRoughness:.4,map:_n(256,512,i,(e,n,s)=>{e.strokeStyle=t,e.lineCap="round",e.globalAlpha=.16,e.lineWidth=20;for(let r=0;r<11;r++)for(let a of[-1,1])e.beginPath(),e.moveTo(n/2,s-r*50-25),e.quadraticCurveTo(n/2+a*70,s-r*50-60,n/2+a*135,s-r*50-105),e.stroke();e.globalAlpha=.75,e.lineWidth=2.2;for(let r=0;r<11;r++)for(let a of[-1,1])e.beginPath(),e.moveTo(n/2,s-r*50),e.quadraticCurveTo(n/2+a*70,s-r*50-35,n/2+a*135,s-r*50-80),e.stroke();e.lineWidth=6,e.beginPath(),e.moveTo(n/2,s),e.lineTo(n/2,0),e.stroke()})}));function Vh(){let i=new zt,t=Ei(41),e=Mf(),n=yf(.24,.125,.075,8),s=fe("#4d3c2c",.9),r=new N(0,1,0);tt(i,new ri([[0,0],[.13,0],[.165,.27],[.172,.275],[.172,.3],[.155,.3],[.15,.26],[0,.26]].map(a=>new vt(...a)),56),fe("#b9b4a8",.9)),tt(i,new bs(.151,40),fe("#2c211a",1),0,.265,0,-Math.PI/2);for(let a=0;a<4;a++){let o=a*1.6+.4,l=.12+t()*.14,c=.85+t()*.4,h=new es([0,.35,.7,1].map(u=>new N(Math.cos(o)*(.04+l*u*u*1.4),.26+u*c,Math.sin(o)*(.04+l*u*u*1.4))));tt(i,new Es(h,20,.0075,8),s);for(let u=0;u<17;u++){let d=.16+u/17*.84,f=tt(i,n,e[u>13?1:0]);f.position.copy(h.getPointAt(d)),f.rotation.set(0,u*2.4+a+t()*.5,0),f.rotateX(1.25-d*.75+(t()-.5)*.35),f.rotateZ((t()-.5)*.3),f.scale.setScalar(.72+t()*.4-(d>.9?.25:0))}}return i}function ba(i=3,t=1){let e=new zt,n=Ei(i),[s,r]=Mf();tt(e,new ri([[0,0],[.045,0],[.06,.09],[.063,.092],[.063,.1],[.055,.1],[.05,.08],[0,.08]].map(o=>new vt(...o)),40),fe("#c9ccc4",.85));let a=yf(.14,.092,.05,6);for(let o=0;o<20;o++){let l=o*2.4,c=.25+n()*.85,h=.05+n()*.13,u=new zt;u.position.y=.08,u.rotation.set(0,l,0),e.add(u);let d=new zt;d.rotation.x=c*.55,u.add(d),tt(d,Ze(.0018,h,6),s,0,h/2,0),tt(d,a,o%3?s:r,0,h-.004,0,c*.8).scale.setScalar(.75+n()*.5)}return e.scale.setScalar(t),e}function Wh(){let i=new zt,t=un(zn(512,256,(e,n,s)=>{e.fillStyle="#5d8c98",e.fillRect(0,0,n,s);let r=Ei(9);e.fillStyle="#d8c48e";for(let a=0;a<9;a++){let o=r()*n,l=50+r()*150;for(let c=0;c<26;c++)e.beginPath(),e.arc(o+(r()-.5)*84,l+(r()-.5)*64,5+r()*14,0,7),e.fill()}}));return tt(i,new Xe(.065,40,28),new De({map:t,roughness:.4,clearcoat:.4}),0,.115,0,0,.8,.4),tt(i,new Zn(.074,.003,10,48,3.5),je("#b99455"),0,.115,0,0,0,2.1),tt(i,Ze(.035,.012,32,.028),fe("#6b4426",.5),0,.006,0),tt(i,Ze(.004,.035,12),je("#b99455"),0,.027,0),i}var Sf="data:image/jpeg;base64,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";var{put:Nt,box:_e,cyl:li,std:Ie,metal:Mr,gloss:Gl}=Xh,He=(i,t,e)=>new N(i,t,e),kn=Math.PI/2,{lerp:Sr,clamp:Vl}=Bn,Kx=i=>i*i*(3-2*i);async function bf(i,{skills:t,onPick:e,still:n}){let s=new Al({antialias:!1,powerPreference:"high-performance"});s.shadowMap.enabled=!0,s.shadowMap.type=As,s.toneMapping=ia,s.toneMappingExposure=1.18,i.append(s.domElement);let r=new Image;r.src=Sf,await r.decode();let a=new Ki;a.background=new Xt("#152a2b");let o=new pr(s);a.environment=o.fromScene(new Il,.04).texture,a.environmentIntensity=.3;let l=new dn(34,1,.05,30),c=Ie("#ffffff",.46,{map:Ll([122,88,58],[186,146,104],{repeat:[.5,.5]})}),h=Ie("#d8cdc2",.5,{map:c.map}),u=Ie("#2c5657",.93,{bumpMap:Ah([3,2]),bumpScale:1.1}),d=new De({map:Ll([118,86,58],[178,138,98],{planks:9,repeat:[6,9],size:1024}),roughness:.48,clearcoat:.25,clearcoatRoughness:.4}),f=Ie("#e9ebe5",.7),g=Ie("#181b1c",.5),y=Nt(a,new Ce(14,14),d,0,0,0,-kn);y.castShadow=!1,Nt(a,new cn(6.4,2.8,.12),u,-.4,1.4,-2.06),Nt(a,new cn(.12,2.8,8),u,-3.46,1.4,1.9);let _=Nt(a,new Ce(6.4,8),Ie("#dfe5e0",.95),-.4,2.8,1.9,kn);_.castShadow=!1;let m={x:2.66,z0:-1.5,z1:.55,y0:.95,y1:2.35};for(let[L,et,lt,Ht]of[[m.y0/2,m.y0,1.9,8],[(m.y1+2.8)/2,2.8-m.y1,1.9,8],[1.65,1.4,(-2.1+m.z0)/2,m.z0+2.1],[1.65,1.4,(m.z1+5.9)/2,5.9-m.z1]])Nt(a,new cn(.12,et,Ht),u,m.x,L,lt);Nt(a,new cn(6,.09,.02),f,-.4,.045,-1.99),Nt(a,new cn(.02,.09,8),f,-3.39,.045,1.9);let v=(m.z0+m.z1)/2,T=m.z1-m.z0,E=(m.y0+m.y1)/2;for(let L of[m.y0,m.y1])Nt(a,_e(.15,.05,T+.1),c,m.x,L,v);for(let L=0;L<4;L++)Nt(a,_e(.1,1.4,L%3?.035:.055),c,m.x,E,m.z0+T*L/3);Nt(a,_e(.06,.03,T),c,m.x,1.95,v),Nt(a,_e(.26,.03,T+.2),c,m.x-.12,m.y0-.02,v);let A=Nt(a,new Ce(9,5),new zi({map:of(),toneMapped:!1}),5.4,1.75,-.9,0,-kn);A.castShadow=!1;let b=Nt(a,_e(2.7,.014,1.9,.006),Ie("#c9bda4",1,{bumpMap:_a([40,30]),bumpScale:1.5}),.55,.007,-.35);b.castShadow=!1,Nt(a,_e(2.5,.0152,1.7,.006),Ie("#a4462f",1,{bumpMap:_a([40,30]),bumpScale:1.5}),.55,.0075,-.35).castShadow=!1,Nt(a,_e(2.38,.0165,1.58,.006),Ie("#c9bda4",1,{bumpMap:_a([40,30]),bumpScale:1.5}),.55,.008,-.35).castShadow=!1,a.add(new Qr("#cfe4ea","#7a5335",.12));let p=He(m.x,E,v),x=new lr("#ffd09a",5.4,0,.175,.15,0);x.position.copy(He(5.5,2.1,3.6).normalize().multiplyScalar(9).add(p)),x.target.position.copy(p),a.add(x,x.target),x.castShadow=!0,x.shadow.mapSize.set(2048,2048),x.shadow.radius=3,x.shadow.bias=-2e-4,x.shadow.normalBias=.012,x.shadow.camera.near=5,x.shadow.camera.far=16;let C=new ki("#e6ecf2",3.4,6,1.7);C.position.set(1.9,1.9,.5),a.add(C);let w=new ea("#d4e6ec",.22);w.position.set(-1,2.4,4),a.add(w);let U=new lr("#ffeedb",0,4.5,.62,.8,1.5);U.position.set(-1.7,2.6,1.5),a.add(U,U.target),U.castShadow=!0,U.shadow.mapSize.set(1024,1024),U.shadow.radius=5,U.shadow.bias=-6e-4,U.shadow.normalBias=.01;let F=new zt;a.add(F);let P=Nt(F,_e(.86,.038,2.4,.008),c.clone(),1.29,.721,-.5);P.material.map=Ll([128,88,56],[192,148,104],{repeat:[.6,.6],size:1024});for(let L of[-1.6,.6]){for(let et of[.95,1.62])Nt(F,_e(.045,.7,.045,.006),g,et,.35,L);Nt(F,_e(.7,.035,.035,.006),g,1.285,.68,L)}Nt(F,_e(.52,.5,.4,.008),f,1.36,.4,-1.38);for(let L=0;L<3;L++)Nt(F,_e(.008,.145,.37,.003),Ie("#d8dcd4",.6),1.098,.24+L*.158,-1.38),Nt(F,_e(.012,.008,.12,.003),g,1.092,.29+L*.158,-1.38);let B=_n(1440,830,"#0f1c1d",Pt),V=new zi({map:B});V.color.setScalar(.92);let Z=new zt;Z.position.set(1.46,1.12,-.7),Z.rotation.y=-kn,F.add(Z),Nt(Z,_e(.735,.43,.022,.009,4),g,0,0,-.012),Nt(Z,new Ce(.712,.405),V,0,.002,3e-4).castShadow=!1,Nt(Z,_e(.05,.3,.02,.006),Mr("#3b4142",.4),0,-.22,-.05),Nt(Z,_e(.24,.012,.18,.005),Mr("#3b4142",.4),0,-.374,-.03);let H=new ki("#bfe3e0",.35,1.4,2);H.position.set(1.2,1.1,-.7),a.add(H);let $=new zt;$.position.set(1.05,.741,-.7),$.rotation.y=-kn,F.add($),Nt($,_e(.37,.014,.13,.006),Ie("#d9ddd6",.5),0,.007,0);let X=new Ss(_e(.0185,.009,.0185,.003,2),Ie("#f4f5f0",.55),75),Q=new oe;for(let L=0;L<75;L++)Q.setPosition(-.169+L%15*.0241,.017,-.048+Math.floor(L/15)*.0241),X.setMatrixAt(L,Q),X.setColorAt(L,new Xt(L===14?"#f5b32e":L%15===0||L%15>12?"#8fb0aa":"#f4f5f0"));X.castShadow=!0,$.add(X),Nt(F,new Xe(.03,28,18),Ie("#eceee8",.4),1.08,.75,-.42).scale.set(1.75,.62,1);let wt=new zt;wt.position.set(1.33,.74,-1.02),F.add(wt),Nt(wt,new ri([[0,0],[.036,0],[.04,.006],[.041,.092],[.037,.092],[.036,.01],[0,.01]].map(L=>new vt(...L)),40),Gl("#b5472f")),Nt(wt,new bs(.0365,32),Ie("#2b160c",.15),0,.078,0,-kn),Nt(wt,new Zn(.024,.006,12,28,3.3),Gl("#b5472f"),0,.046,.04,0,-kn,-kn-.08);let Kt=Hl();Kt.scale.setScalar(.62),Kt.position.set(1.52,.74,-.1),Kt.rotation.y=-1.25,F.add(Kt);let q=new zt;q.position.set(1.55,.74,-1.42),F.add(q),Nt(q,li(.07,.016,40),g,0,.008,0),Nt(q,li(.006,.36,14),g,-.03,.19,.02,.1,0,.16),Nt(q,li(.005,.3,14),g,-.14,.44,.09,.5,0,1),Nt(q,li(.062,.085,40,.026),Gl("#f5b32e"),-.265,.505,.16,.25,0,-.25);let Mt=Nt(q,new Xe(.024,20,14),new zi({color:"#fff0cc"}),-.275,.468,.15);Mt.castShadow=!1;let Rt=new ki("#ffc987",.55,1.8,2);Rt.position.set(1.27,1.14,-1.24),a.add(Rt);let ot=document.createElement("canvas");ot.width=900,ot.height=1120;let st=un(ot),at={x0:.885,x1:1.465,z0:-.235,z1:.487};Nt(F,_e(at.x1-at.x0,.0024,at.z1-at.z0,.001),f,(at.x0+at.x1)/2,.7415,(at.z0+at.z1)/2);let Wt=Nt(F,new Ce(at.x1-at.x0,at.z1-at.z0),Ie("#ffffff",.95,{map:st}),(at.x0+at.x1)/2,.7429,(at.z0+at.z1)/2,-kn);Wt.castShadow=!1,Wt.material.color.setRGB(1.42,1.32,1.14);for(let[L,et]of[[at.x1-.035,at.z0+.03],[at.x0+.035,at.z1-.03]])Nt(F,li(.012,.008,24),Mr("#c9a558"),L,.747,et);Nt(F,li(.032,.09,32),Ie("#d9ddd6",.7),1.585,.785,.28);for(let L=0;L<6;L++)Nt(F,li(.0038,.16,8),Ie(["#f5b32e","#c22a1c","#2c7f86","#3a45c9","#222","#e8e8e0"][L],.4),1.585+Math.cos(L)*.014,.85,.28+Math.sin(L)*.014,Math.sin(L)*.16,0,-Math.cos(L)*.16);let ft=new zt;ft.position.set(.62,0,-.7),ft.rotation.y=kn,a.add(ft);let It=Ie("#33393a",.95,{bumpMap:_a([14,14])});Nt(ft,_e(.48,.075,.47,.035,5),It,0,.435,.02),Nt(ft,li(.026,.28,20),Mr("#8d9494"),0,.27,0);for(let L=0;L<5;L++){let et=L*1.2566+.3,lt=Nt(ft,_e(.3,.028,.036,.01),g,Math.cos(et)*.15,.115,-Math.sin(et)*.15,0,et);lt.rotation.z=-.08,Nt(ft,li(.028,.03,20),g,Math.cos(et)*.295,.03,-Math.sin(et)*.295,kn,0,et)}Nt(ft,_e(.42,.46,.045,.03,6),It,0,.8,-.2,-.1),Nt(ft,_e(.05,.34,.03,.01),g,0,.56,-.222,-.1);let Bt=vf();ft.add(Bt.root);let bt=new zt;bt.position.set(-3.4,0,0),bt.rotation.y=kn,a.add(bt);let pe=[.1,.5,.88,1.26,1.64,2.02],ve=[-1.55,-.3,.95],Ee={},ye=Ei(31);for(let L of ve){for(let et of[-1,1])Nt(bt,_e(.028,2.06,.33,.004),h,L+et*.6,1.03,.165);for(let et of pe)Nt(bt,_e(1.175,.024,.32,.004),c,L,et-.012,.165);Nt(bt,new cn(1.18,1.95,.008),Ie("#41706e",.9),L,1.05,.006)}let Qe=["#2b4f52","#a4462f","#d8d3c2","#c08b2d","#3b4a63","#6d7d5c","#7b5140","#e3e1d6","#49343c"],le=(L,et,lt,Ht)=>{let $t=Ei(Ht),xe=L;for(;xe<et-.05;){let te=.018+$t()*.03,de=.19+$t()*.1,Ne=.16+$t()*.06,ui=yr(te,de,Ne,Qe[Math.floor($t()*Qe.length)],"#fff","","");ui.position.set(xe+te/2,lt,.3-Ne/2-$t()*.02-.02),$t()>.92&&(ui.rotation.z=-.12,xe+=.02),bt.add(ui),xe+=te+.0015}},Ae=(L,et,lt,Ht,$t,xe={})=>{let te=new zt;te.position.set(lt,Ht,$t),xe.ry&&(te.rotation.y=xe.ry),te.add(et),bt.add(te),et.traverse(de=>{de.userData.pick=L}),Ee[L]={holder:te,obj:et,home:te.position.clone(),ry:xe.ry||0,pull:xe.pull??.07,lift:xe.lift||0,spin:xe.spin,t:0}},[ue,ze,O]=ve;Ae("manufacturing",yr(.105,.33,.25,"#12514a","#f4f7f3","Manufacturing ERP","",{mark:xa.gear}),ue-.32,1.26,.165,{pull:.085}),Ae("documents",Ph(),ue-.18,1.26,.165,{pull:.085}),Ae("access",yr(.085,.322,.24,"#b5472f","#fff6e6","Access & licences","",{mark:xa.key}),ue-.055,1.26,.165,{pull:.085}),le(ue+.01,ue+.33,1.26,5);let vn=ba(3,.9);vn.position.set(ue+.45,1.26,.17),bt.add(vn),Ae("mobile",Uh(),ue-.22,.88,.2,{pull:.05}),Ae("calls",Fh(),ue+.14,.88,.19,{pull:.05}),le(ue-.57,ue-.1,1.64,8),le(ue+.2,ue+.56,1.64,11),le(ue-.57,ue+.3,.5,14),le(ue-.5,ue+.5,.1,17);let me=new zt;me.position.set(ze,1.26,0),bt.add(me);let Pe=Nt(me,_e(1.14,.006,.15,.002),Ie("#3a3f40",.95),0,.003,.215);Pe.castShadow=!1;for(let L=0;L<15;L++)Nt(me,_e(.04,.001,.005,4e-4),Ie("#f3efdf",.8),-.53+L*.076,.0066,.215).castShadow=!1;Nt(me,_e(1.14,.008,.125,.002),Ie("#6f8a57",1),0,.004,.075).castShadow=!1;let _t=["Quotation","Trip","Fleet","Invoice","Payment"],Ge=L=>-.44+L*.22;_t.forEach((L,et)=>{let lt=Dh(L);lt.scale.setScalar(1.22),lt.position.set(Ge(et),.006,.1),lt.traverse(Ht=>{Ht.userData.pick="stop:"+et}),me.add(lt)});for(let L=0;L<9;L++){let et=new zt;et.position.set(-.53+L*.132,.008,.045+L%2*.012),Nt(et,li(.003,.05,8),Ie("#6b4a2e"),0,.025,0);let lt=Nt(et,new $r(.027+ye()*.011,3),Ie(L%2?"#47703f":"#5d8547",.9),0,.066,0);lt.scale.y=1.25,me.add(et)}let Ot=Nh();Ot.position.set(Ge(0),.006,.222),Ot.traverse(L=>{L.userData.pick="travels"}),me.add(Ot);let Jt=Wh();Jt.position.set(ze+.33,1.64,.17),Jt.scale.setScalar(1.3),bt.add(Jt),le(ze-.56,ze+.05,1.64,23),le(ze-.05,ze+.55,.88,29);let R=ba(8,.8);R.position.set(ze-.35,.88,.17),bt.add(R),le(ze-.56,ze+.4,.5,37),le(ze-.4,ze+.5,.1,41),Ae("bhudha",Oh(),O-.32,1.64,.19,{ry:-.35,spin:!0,pull:.06}),Ae("emg",Bh(),O+.3,1.64,.17,{spin:!1,pull:.05}),Ae("verilog",Hl(),O-.4,1.26,.17,{pull:.06}),Ae("water",zh(),O-.04,1.26,.18,{ry:-.4,spin:!0,pull:.05}),Ae("pickweb",kh(),O+.38,1.26,.17,{pull:.05}),Ae("naturals",Hh(),O-.33,.88,.19,{pull:.05}),Ae("indicator",Gh(),O+.02,.88,.19,{ry:-.35,spin:!0,pull:.05});let M=ba(5,.85);M.position.set(O+.4,.88,.17),bt.add(M),le(O-.56,O+.3,.5,53),le(O-.3,O+.55,.1,59);let z=Vh();z.position.set(2.1,0,-1.55),a.add(z);let nt=new zt;nt.position.set(-2.32,1.5,-1.995),a.add(nt),Nt(nt,_e(1,.78,.022,.004),c,0,0,.011),Nt(nt,_e(.95,.73,.024,.002),Ie("#a97b4f",1,{bumpMap:Ah([2,2]),bumpScale:2.5}),0,0,.012);let j=(L,et,lt,Ht,$t,xe,te)=>{let de=Nt(nt,new Ce(lt,Ht,1,1),Ie("#ffffff",.9,{map:_n(Math.round(lt*2600),Math.round(Ht*2600),xe,te)}),L,et,.0262,0,0,$t);return Nt(nt,new Xe(.0075,18,12),Gl("#c22a1c"),L,et+Ht/2-.014,.031),de},ut=(L,et,lt,Ht,$t,xe="#1c3231",te="Kalam")=>{L.fillStyle=xe,L.font=`${et}px ${te}`,$t.forEach((de,Ne)=>L.fillText(de,lt,Ht+Ne*et*1.32))};j(-.31,.17,.25,.18,.04,"#f3f1e6",L=>ut(L,54,40,150,["B.E. Electronics &","Communication","CE Chengannur, 2024"])),j(-.32,-.14,.2,.2,-.05,"#ffd767",L=>ut(L,52,36,140,["Water robot:","student project","lead, EPICs","IEEE"])),j(.32,.19,.22,.15,-.04,"#d5e6df",L=>ut(L,52,36,130,["NSS Volunteer","Secretary","2022 to 2023"])),j(.33,-.13,.2,.24,.03,"#f3f1e6",L=>ut(L,50,34,130,["Learned:","IoT","Machine learning","Java, Spring Boot","Digital circuits"]));let ht=new zt;ht.position.set(0,.3,.05),nt.add(ht),Nt(nt,li(.008,.05,18),Mr("#c9a558"),0,.3,.04,kn);let K=Ie("#12514a",.8,{side:2});for(let L of[-1,1]){let et=Nt(ht,new Ce(.013,.172),K,L*.017,-.082,L*.001,0,0,L*-.16);et.castShadow=!0}Nt(ht,_e(.02,.026,.007,.002),Mr(),0,-.176,0);let Y=new zt;Y.position.set(0,-.285,0),ht.add(Y),Nt(Y,_e(.145,.205,.0045,.002,4),new De({color:"#f4f6f3",roughness:.25,clearcoat:1}),0,0,0),Nt(Y,_e(.034,.007,.0052,.002),g,0,.092,0);let pt=(L,et)=>{let lt=Nt(Y,new Ce(.139,.199),new De({map:L,roughness:.32,clearcoat:.7,clearcoatRoughness:.2}),0,0,et?-.0024:.0024,0,et?Math.PI:0);lt.castShadow=!1};pt(_n(834,1194,"#f6f8f5",(L,et,lt)=>{L.fillStyle="#12514a",L.fillRect(0,0,et,236),L.fillStyle="#fff",L.textAlign="center",L.font='700 62px "Anek Latin"',L.fillText("EDAC Multitech Pvt Ltd",et/2,150),L.font='500 34px "Anek Latin"',L.fillText("Bengaluru",et/2,200),L.save(),L.beginPath(),L.roundRect(et/2-190,280,380,443,26),L.clip(),L.drawImage(r,et/2-190,280,380,443),L.restore(),L.fillStyle="#122423",L.font='700 92px "Anek Latin"',L.fillText("Adithyan M",et/2,830),L.fillStyle="#12514a",L.font='600 46px "Anek Latin"',L.fillText("Engineer, Application Development",et/2,896),L.fillStyle="#ffcf4d",L.beginPath(),L.roundRect(130,958,et-260,122,20),L.fill(),L.fillStyle="#122423",L.font='650 54px "Anek Latin"',L.fillText("Nov 2024 to present",et/2,1037)})),pt(_n(834,1194,"#12514a",(L,et)=>{L.fillStyle="#ffcf4d",L.font='700 66px "Anek Latin"',L.fillText("What I do here",70,200),L.fillStyle="#f4f7f3",L.font='500 46px "Anek Latin"',["ERP systems, end to end","Desktop, web and mobile apps","Software for hardware","UI and prototypes in Figma","Hosting and deployment","Quotes, costing and plans","Client talks to delivery"].forEach((lt,Ht)=>{L.fillText(lt,70,320+Ht*104),L.fillRect(70,352+Ht*104,et-140,2)})}),!0),Y.traverse(L=>{L.userData.pick="card"});function Pt(L,et,lt){L.fillStyle="#0a1415",L.fillRect(0,0,250,lt),L.fillRect(0,0,et,54),L.font='500 24px "Anek Latin"',L.fillStyle="#8fb0aa",["src","  Trips.jsx","  Fleet.jsx","  Invoice.jsx","  payroll.js","  roles.js","server","  routes.js","  db.js"].forEach(($t,xe)=>{L.fillStyle=xe===1?"#ffcf4d":"#8fb0aa",L.fillText($t.trim(),28+($t[0]===" "?24:0),104+xe*42)}),L.fillStyle="#e8f0ec",L.fillText("Trips.jsx",280,37);let Ht=["export function Trips({ user }) {","  const trips = useTrips(user.branch)","  const can = useAccess(user.role)","","  return (",'    <Board title="Today on the road">',"      {trips.map(trip => (","        <Trip key={trip.id} {...trip}","          driver={trip.driver}","          due={trip.total - trip.paid}","          onInvoice={can.bill && bill} />","      ))}","    </Board>","  )","}"];L.font="27px Consolas, Menlo, monospace",Ht.forEach(($t,xe)=>{let te=112+xe*45;L.fillStyle="#41605e",L.fillText(String(xe+1).padStart(2),278,te);let de=340;for(let Ne of $t.split(/(\b(?:export|function|const|return)\b|"[^"]*"|<\/?[A-Z]\w*|[{}()=>.]+)/))L.fillStyle=/^(export|function|const|return)$/.test(Ne)?"#ff9b7a":Ne[0]==='"'?"#ffcf4d":Ne[0]==="<"?"#7fd6c2":/^[{}()=>.]+$/.test(Ne)?"#7c9995":"#e2ece8",L.fillText(Ne,de,te),de+=L.measureText(Ne).width})}a.updateMatrixWorld(!0);let I=new Set([ft,ht,Ot,X,Kt,...Object.values(Ee).map(L=>L.holder)]);function J(L,et){let lt=new Map,Ht=new oe().copy(L.matrixWorld).invert();(function $t(xe){for(let te of xe.children)if(!et.has(te)&&($t(te),te.isMesh&&!te.isInstancedMesh&&!te.children.length&&te!==Wt&&!Array.isArray(te.material))){let de=te.material,Ne=[de.map||de.bumpMap||de.emissiveMap?de.uuid:[de.type,de.color?.getHex(),de.roughness,de.metalness,de.clearcoat,de.side,de.emissive?.getHex(),de.emissiveIntensity].join(),te.castShadow,te.receiveShadow,te.userData.pick||""].join("|");(lt.get(Ne)||lt.set(Ne,[]).get(Ne)).push(te)}})(L);for(let $t of lt.values()){if($t.length<2)continue;let xe=nf($t.map(de=>{let Ne=de.geometry.index?de.geometry.toNonIndexed():de.geometry.clone();for(let ui in Ne.attributes)["position","normal","uv"].includes(ui)||Ne.deleteAttribute(ui);return Ne.applyMatrix4(new oe().multiplyMatrices(Ht,de.matrixWorld)),Ne})),te=new be(xe,$t[0].material);te.castShadow=$t[0].castShadow,te.receiveShadow=$t[0].receiveShadow,te.userData.pick=$t[0].userData.pick,$t.forEach(de=>de.removeFromParent()),L.add(te)}}J(a,I);for(let L in Ee){let{holder:et,obj:lt}=Ee[L];L!=="emg"&&L!=="indicator"&&(et.updateMatrixWorld(!0),J(lt,new Set)),et.updateMatrixWorld(!0);let Ht=new qn().setFromObject(lt),$t=Ht.getSize(He()),xe=et.worldToLocal(Ht.getCenter(He())),te=new be(new cn($t.z+.02,$t.y+.03,$t.x),new zi);te.rotation.y=-Ee[L].ry,te.position.copy(xe),te.visible=!1,te.userData.pick=L,et.add(te)}let it=new en(1,1,{type:Rn,samples:4});it.depthTexture=new si(1,1,On);let ct=new en(1,1,{depthBuffer:!1}),gt=new be(new Ce(2,2));gt.frustumCulled=!1;let St=new Ki,Vt=new ws(-1,1,1,-1,0,1);St.add(gt);let rt="varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",jt=new wn({vertexShader:rt,depthTest:!1,uniforms:{d:{value:it.depthTexture},P:{value:new oe},I:{value:new oe},px:{value:new vt}},fragmentShader:`
    varying vec2 u; uniform sampler2D d; uniform mat4 P,I; uniform vec2 px;
    vec3 at(vec2 p){vec4 q=I*vec4(vec3(p,texture2D(d,p).r)*2.-1.,1.);return q.xyz/q.w;}
    void main(){ vec3 p=at(u); if(p.z<-20.){gl_FragColor=vec4(1.);return;}
      vec3 r=at(u+vec2(px.x,0.))-p,l=p-at(u-vec2(px.x,0.)),t=at(u+vec2(0.,px.y))-p,b=p-at(u-vec2(0.,px.y));
      vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
      float a=6.2831*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),o=0.,R=clamp(-p.z*.075,.025,.17);
      for(int i=0;i<12;i++){float k=(float(i)+.5)/12.,g=a+float(i)*2.39996; vec2 s=u+vec2(cos(g),sin(g))*sqrt(k)*R*vec2(P[0][0],P[1][1])*.5/-p.z; vec3 v=at(s)-p; float q=length(v); o+=max(0.,dot(n,v)/(q+1e-4)-.12)*smoothstep(R*1.6,R*.4,q);}
      gl_FragColor=vec4(vec3(clamp(1.-o/12.*1.9,0.,1.)),1.); }`}),Dt="uniform sampler2D d; uniform vec4 lens; float coc(vec2 p){ float z=lens.z*lens.w/(lens.w-texture2D(d,p).r*(lens.w-lens.z)); return clamp(lens.y*abs(1./lens.x-1./z),0.,1.); }",yt=new wn({vertexShader:rt,depthTest:!1,uniforms:{c:{value:it.texture},a:{value:ct.texture},px:{value:new vt},on:{value:1}},fragmentShader:`
    varying vec2 u; uniform sampler2D c,a,blur,glow; uniform vec2 px,full; uniform float on,t; ${Dt}
    void main(){ vec3 col=texture2D(c,u).rgb; if(on>.5) col=mix(col,texture2D(blur,u).rgb,smoothstep(.06,.24,coc(u))); float o=0.; for(int x=-2;x<2;x++)for(int y=-2;y<2;y++)o+=texture2D(a,u+(vec2(x,y)+.5)*px).r;
      col*=mix(vec3(1.),mix(vec3(.10,.09,.10),vec3(1.),o/16.),on); if(on>.5) col+=texture2D(glow,u).rgb*.22; vec2 v=u-.5; col*=1.-dot(v,v)*.55;
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      // print grade: a little contrast and colour back, then fine grain
      vec3 g=gl_FragColor.rgb; float y=dot(g,vec3(.2126,.7152,.0722)); g=mix(vec3(y),g,1.13); g=mix(g,g*g*(3.-2.*g),.42);
      float n=fract(sin(dot(gl_FragCoord.xy+t,vec2(12.9898,78.233)))*43758.5453)-.5; gl_FragColor.rgb=g+n*.022;
    }`}),ee={type:Rn,depthBuffer:!1},ke=new en(1,1,ee),yn=new en(1,1,ee),Us=new en(1,1,ee),qi={value:new we(2,0,.05,30)},hs={value:new vt},br={value:it.depthTexture},Er={value:it.texture},Ri=new wn({vertexShader:rt,depthTest:!1,uniforms:{c:Er,d:br,lens:qi,full:hs},fragmentShader:`
    varying vec2 u; uniform sampler2D c; uniform vec2 full; ${Dt}
    void main(){ float R=.011*full.y, me=coc(u), a=6.2831*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))); vec3 s=min(texture2D(c,u).rgb,vec3(8.)); float t=1.;
      for(int i=0;i<28;i++){ float r=sqrt((float(i)+.5)/28.), g=a+float(i)*2.39996; vec2 p=u+vec2(cos(g),sin(g))*r*R*me/full; float w=smoothstep(r*me-.12,r*me+.02,coc(p)); s+=min(texture2D(c,p).rgb,vec3(8.))*w; t+=w; }
      gl_FragColor=vec4(s/t,1.); }`}),us=new wn({vertexShader:rt,depthTest:!1,uniforms:{c:{value:null},dir:{value:new vt},cut:{value:0}},fragmentShader:`
    varying vec2 u; uniform sampler2D c; uniform vec2 dir; uniform float cut;
    void main(){ vec3 s=vec3(0.); float t=0.; for(int i=-7;i<=7;i++){ float w=exp(-float(i*i)/22.); vec3 q=min(texture2D(c,u+dir*float(i)).rgb,vec3(6.)); s+=max(q-cut,0.)*w; t+=w; } gl_FragColor=vec4(s/t,1.); }`});Object.assign(yt.uniforms,{c:Er,d:br,lens:qi,full:hs,blur:{value:ke.texture},glow:{value:Us.texture},t:{value:0}});let ds=(L,et)=>{gt.material=L,s.setRenderTarget(et),s.render(St,Vt)},Ci=matchMedia("(pointer: coarse)").matches?1:0,Mn=1,Hn=1;function fs(){Mn=i.clientWidth||1,Hn=i.clientHeight||1;let L=Math.min(devicePixelRatio||1,[2,1.5,1][Ci]);s.setPixelRatio(L),s.setSize(Mn,Hn,!1);let et=Math.max(1,Math.floor(Mn*L)),lt=Math.max(1,Math.floor(Hn*L));it.setSize(et,lt),ct.setSize(Math.ceil(et/2),Math.ceil(lt/2)),jt.uniforms.px.value.set(1/et,1/lt),yt.uniforms.px.value.set(2/et,2/lt),hs.value.set(et,lt),ke.setSize(Math.ceil(et/2),Math.ceil(lt/2));for(let Ht of[yn,Us])Ht.setSize(Math.ceil(et/4),Math.ceil(lt/4));l.aspect=Mn/Hn,xt=!0}let Ii=[{t:He(1,.99,-.7),d:He(-.1,.12,1),fit:[1.62,1.36],side:1},{t:He(1.17,.76,.1),d:He(0,1,.42),fit:[.72,.8],side:1},{t:He(-3.2,1.22,1.55),d:He(1,.07,-.06),fit:[1.12,.86],side:1},{t:He(-3.2,1.36,.3),d:He(1,.1,0),fit:[1.2,.5],side:1},{t:He(-3.2,1.36,-.95),d:He(1,.05,.04),fit:[1.14,1],side:1},{t:He(-2.32,1.53,-1.94),d:He(.05,0,1),fit:[.24,.37],side:-1},{t:He(1.455,1.12,-.7),d:He(-1,0,0),fit:[.5,.33],side:0,fill:!0}],Fs=Math.tan(Bn.degToRad(17)),Gn=He(),ci=He(),Tr=He();function wa(L){let et=Mn>=860,lt=L.side&&et?.56:1,Ht=L.side&&!et?.43:1,$t=Math.max(L.fit[1]/(2*Fs*Ht*.92),L.fit[0]/(2*Fs*l.aspect*lt*.94));return L.fill&&($t=Math.min(.36/(2*Fs),.66/(2*Fs*l.aspect))),{dist:$t,ox:L.side&&et?L.side*.21:0,oy:L.side&&!et?.22:0}}let ae={p:0,goal:0,skill:0,tz:0,bus:0,pick:"manufacturing",pickC:"bhudha",flipped:0},ps=new vt(0,0),S=He(),D=He(),W=He(),k=performance.now()/1e3,G=0,mt=0,At=!1,dt=0,xt=!0,Ft=.22,kt=0,ne=0,Lt=performance.now(),ie=0,Le=0,Me=-.7,Te=!0,Ve=null,Ct=!1;function on(){cf(ot.getContext("2d"),900,1120,t,ae.skill),st.needsUpdate=!0,xt=!0}on(),fs(),new ResizeObserver(fs).observe(i);function ge(L){let et=Math.min((L-Lt)/1e3,.1),lt=L/1e3;Lt=L;let Ht=n?1:1-Math.exp(-et*5.5);ae.p+=(ae.goal-ae.p)*Ht,Math.abs(ae.goal-ae.p)<1e-4&&(ae.p=ae.goal);let $t=Math.min(Ii.length-2,Math.floor(ae.p)),xe=ae.p-$t,te=Ii[$t],de=Ii[$t+1],Ne=Kx(xe),ui=wa(te),$l=wa(de);Gn.lerpVectors(te.t,de.t,Ne),ci.copy(te.d).normalize().lerp(W.copy(de.d).normalize(),Ne),ci.lengthSq()<.01&&(ci.z=1),ci.normalize();let Kl=Re(2)>0?ae.pick:Re(4)>0?ae.pickC:null,jl=Math.max(Re(2),Re(4));Ee[Kl]&&(Ee[Kl].holder.getWorldPosition(Tr),Gn.z=Sr(Gn.z,Tr.z,.16*jl),Gn.y=Sr(Gn.y,Tr.y+.1,.16*jl));let Ql=Sr(ui.dist,$l.dist,Ne);if(l.position.copy(Gn).addScaledVector(ci,Ql),!n){let Fe=Math.min(Ql,2)*.035*(1-Re(6))*(1-Re(1)*.9),Sn=W.set(ci.z,0,-ci.x);l.position.addScaledVector(Sn,ps.x*Fe),l.position.y+=ps.y*Fe*.6}l.lookAt(Gn);let Rf=Sr(ui.ox,$l.ox,Ne),Cf=Sr(ui.oy,$l.oy,Ne);l.setViewOffset(Mn,Hn,-Rf*Mn,Cf*Hn,Mn,Hn),l.updateMatrixWorld();let tc=Re(1),If=(at.z1-at.z0)/t.length,Pf=at.z0+If*(ae.skill+.5)-.004;ae.tz+=(Pf-ae.tz)*(n?1:1-Math.exp(-et*7)),S.set(at.x0+.118,.746,ae.tz);let Lf=ae.p>5?-1.42:Sr(-.7,Vl(ae.tz-.36,-.7,0),tc);Me+=(Lf-Me)*(n?1:1-Math.exp(-et*4)),ft.position.z=Me;let Nf=(lt-k)%12,Df=ae.p<.5&&(Nf<5.5||Ve==="person");tc>.3?D.copy(S):Df||n?D.copy(l.position):D.set(1.45,1.1,Me+ps.x*.1),Bt.root.position.set(0,0,0),ft.updateMatrixWorld(),Bt.update(lt,et,{point:tc>.25?1:0,target:ft.worldToLocal(S.clone()),lookAt:ft.worldToLocal(D.clone()),still:n});for(let Fe in Ee){let Sn=Ee[Fe],Qh=Fe===Kl&&jl>.2?1:0;Sn.t+=(Qh-Sn.t)*(n?1:1-Math.exp(-et*7)),Sn.holder.position.z=Sn.home.z+(Sn.pull+(Ve===Fe?.012:0))*Sn.t+(Ve===Fe&&!Qh?.018:0),Sn.holder.rotation.y=Sn.ry+(Sn.spin&&!n?Math.sin(lt*.7)*.45*Sn.t:0),Sn.pull===.085&&(Sn.holder.rotation.x=Sn.t*.06)}let ec=Ee.emg.obj.userData;if(!n){let Fe=Ee.emg.t;ec.turn.rotation.y=Math.sin(lt*.8)*.8*Fe,ec.joints[0].rotation.z=.42+Math.sin(lt*1.1)*.22*Fe,ec.joints[1].rotation.z=-1.35+Math.sin(lt*1.4+1)*.3*Fe}Ee.indicator.obj.userData.blink.emissiveIntensity=!n&&Math.sin(lt*7)>0&&lt%6<3.6?3:0;let Uf=Ge(ae.bus)+0,Aa=Uf-Ot.position.x,Kh=n?Aa:Vl(Aa*et*3.2,-.42*et,.42*et);Ot.position.x+=Kh;for(let Fe of Ot.userData.wheels)Fe.rotation.z-=Kh/.023;Ot.rotation.z=n?0:Vl(-Aa*.02,-.012,.012),Ot.position.y=.006+(Math.abs(Aa)>.004&&!n?Math.abs(Math.sin(lt*26))*8e-4:0),V.color.setScalar(.92-Re(6)*.6);let jh=Math.max(Re(2),Re(3),Re(4),Re(5)*.8);U.intensity=10*jh,U.position.set(Re(5)>.5?-1.9:-1.75,2.7,Re(5)>.5?-.55:Gn.z+.35),U.target.position.copy(Gn),mt^=1,U.shadow.autoUpdate=x.shadow.autoUpdate=!1,jh>.01&&(mt||n)&&(U.shadow.needsUpdate=!0),(!Ct||n||!mt&&(ae.p<1.9||ae.p>5.2))&&(x.shadow.needsUpdate=!0),n?(Ft=0,ne=ae.flipped):(kt+=(-Ft*26-kt*.7)*et+Math.sin(lt*.9)*.0016,Ft+=kt*et,ne+=(ae.flipped-ne)*(1-Math.exp(-et*6))),ht.rotation.z=Ft*.5,ht.rotation.x=-Math.abs(Ft)*.1,Y.rotation.y=ne*Math.PI+Ft*.5,Y.position.z=Math.sin(ne*Math.PI)*.05+.004,s.setRenderTarget(it),s.render(a,l),G=s.info.render.calls;let nc=Ci<2;if(yt.uniforms.on.value=nc?1:0,nc&&(jt.uniforms.P.value.copy(l.projectionMatrix),jt.uniforms.I.value.copy(l.projectionMatrixInverse),gt.material=jt,s.setRenderTarget(ct),s.render(St,Vt)),nc){qi.value.x=Ql,qi.value.y=Re(0)*1.1+(Re(2)+Re(3)+Re(4))*.9+Re(5)*.5+Re(1)*.12,ds(Ri,ke);let Fe=us.uniforms;Fe.c.value=it.texture,Fe.cut.value=1.1,Fe.dir.value.set(4/hs.value.x,0),ds(us,yn),Fe.c.value=yn.texture,Fe.cut.value=0,Fe.dir.value.set(0,4/hs.value.y),ds(us,Us)}if(yt.uniforms.t.value=n?0:(lt*60|0)%97,ds(yt,null),!At&&!n&&++Le>40&&(ie+=et,Le===130)){let Fe=ie/90;dt&&Fe>dt*.88?(Ci--,At=!0,fs()):Fe>.024&&Ci<2?(dt=Fe,Ci++,fs()):At=!0,At&&(dt=Fe),Le=ie=0}Ct||(Ct=!0,i.classList.add("is-ready")),xt=!1}function Re(L){return Vl(1-Math.abs(ae.p-L)*2,0,1)}function tn(L){Te&&!document.hidden&&(!n||xt||ae.p!==ae.goal)?ge(L):Lt=L,requestAnimationFrame(tn)}{let L=new Ns(256,{type:Rn}),et=new rs(.05,30,L);et.position.set(.95,1.2,-.35),a.add(et),ft.visible=!1,A.material.color.setScalar(7);for(let lt=0;lt<2;lt++)et.update(s,a),a.environment=o.fromCubemap(L.texture).texture,a.environmentIntensity=1;A.material.color.setScalar(1.5),ft.visible=!0,et.removeFromParent(),L.dispose(),o.dispose()}await s.compileAsync(a,l),requestAnimationFrame(tn);let ms=new na,jn=new vt;function hi(L,et){jn.set(L/Mn*2-1,1-et/Hn*2),ms.setFromCamera(jn,l);let lt=ms.intersectObjects(a.children,!0)[0];if(!lt)return null;if(lt.object.userData.pick)return lt.object.userData.pick;if(lt.object===Wt&&lt.uv)return"skill:"+Math.min(t.length-1,Math.floor((1-lt.uv.y)*t.length));let Ht=lt.object;for(;Ht;){if(Ht===ft)return"person";Ht=Ht.parent}return null}let ce=0;return{go(L){ae.goal=L},jump(L){ae.goal=ae.p=L,xt=!0},skill(L){ae.skill=L,on()},busStop(L){ae.bus=L,xt=!0},pick(L){["bhudha","emg","verilog","water","pickweb","naturals","indicator"].includes(L)?ae.pickC=L:ae.pick=L,xt=!0},flipCard(){ae.flipped^=1,kt+=.9,xt=!0},nudge(){kt+=1.1},pointer(L,et){ps.set(L/Mn*2-1,1-et/Hn*2);let lt=performance.now();return lt-ce>70&&(ce=lt,Ve=hi(L,et)),Ve},leave(){Ve=null},click(L,et){let lt=hi(L,et);return lt&&e(lt),lt},setStill(L){n=L,xt=!0},stats:()=>({level:Ci,settled:At,before:dt,drawn:G,p:ae.p})}}var xn=(i,t=document)=>t.querySelector(i),In=(i,t=document)=>[...t.querySelectorAll(i)],qh=In(".stop"),Ta=xn("#nav"),Wl=xn(".menu"),Ea=matchMedia("(prefers-reduced-motion: reduce)"),Kn=null,Zl=(i,t)=>i.forEach(e=>e.setAttribute("aria-pressed",String(e===t))),$h=(i,t)=>i.forEach(e=>e.classList.toggle("on",e===t));function Yh(i){let t=In("[data-skill]");Zl(t,t[i]),Kn?.skill(i)}function Xl(i){Zl(In("[data-stop]"),xn(`[data-stop="${i}"]`)),$h(In("[data-stop-text]"),xn(`[data-stop-text="${i}"]`)),Kn?.busStop(i)}function Jl(i){let t=xn(`[data-project="${i}"]`);if(!t)return;let e=t.closest(".stop");Zl(In("[data-project]",e),t),$h(In("[data-detail]",e),xn(`[data-detail="${i}"]`)),Kn?.pick(i);let n=t.parentElement;n.scrollWidth>n.clientWidth&&n.scrollTo({left:t.offsetLeft-n.offsetLeft-20,behavior:"smooth"})}function Tf(){Kn?.flipCard();let i=xn("#flip");i.textContent=i.textContent==="Turn the card over"?"Turn it back":"Turn the card over"}function wf(i){Zl(In("[data-mail]"),xn(`[data-mail="${i}"]`)),$h(In("[data-view]"),xn(`[data-view="${i}"]`))}In("[data-skill]").forEach((i,t)=>{i.onclick=()=>Yh(t),i.onpointerenter=e=>{e.pointerType==="mouse"&&Yh(t)}});In("[data-stop]").forEach((i,t)=>{i.onclick=()=>Xl(t)});In("[data-project]").forEach(i=>{i.onclick=()=>Jl(i.dataset.project)});In("[data-mail]").forEach(i=>{i.onclick=()=>wf(i.dataset.mail)});xn("#flip").onclick=Tf;Xl(0);Jl("manufacturing");Jl("bhudha");wf("new");function Zh(){let i=scrollY,t=innerHeight,e=0;return qh.forEach((n,s)=>{let r=n.offsetTop,a=r+n.offsetHeight-t;if(i>=r){e=s;let o=qh[s+1];o&&i>a&&(e=s+Math.min(1,(i-a)/Math.max(1,o.offsetTop-a)))}}),e}var jx=In('a[href^="#"]',Ta);function ql(){let i=Zh(),t=Math.round(i);Kn?.go(Ea.matches?t:i);let e=qh[t].id,n={travels:"projects",workshop:"projects"}[e]||e;jx.forEach(s=>s.hash==="#"+n?s.setAttribute("aria-current","true"):s.removeAttribute("aria-current"))}addEventListener("scroll",ql,{passive:!0});addEventListener("resize",ql);var Af=()=>{Ta.classList.remove("open"),Wl.setAttribute("aria-expanded","false")};Wl.onclick=()=>Wl.setAttribute("aria-expanded",String(Ta.classList.toggle("open")));Ta.addEventListener("click",i=>{i.target.closest("a")&&Af()});addEventListener("keydown",i=>{i.key==="Escape"&&Ta.classList.contains("open")&&(Af(),Wl.focus())});var Yl="adithyanm45@gmail.com",Jh=xn("#status");xn("#form").addEventListener("submit",i=>{i.preventDefault();let t=i.target.elements;location.href=`mailto:${Yl}?subject=${encodeURIComponent(t.subject.value.trim())}&body=${encodeURIComponent(t.body.value.trim()+`

`+t.name.value.trim())}`,Jh.textContent=`Your draft is ready to send in your email app. If nothing opened, write to ${Yl}.`});xn("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(Yl),Jh.textContent="Address copied."}catch{Jh.textContent=`My address is ${Yl}.`}};function Qx(i){i.startsWith("skill:")?Yh(+i.slice(6)):i.startsWith("stop:")?Xl(+i.slice(5)):i==="travels"?Xl((In("[data-stop]").findIndex(t=>t.getAttribute("aria-pressed")==="true")+1)%5):i==="card"?Tf():Jl(i)}var Ef=i=>!i.target.closest?.(".panel,.mail,.bar,.go");(async()=>{try{await Promise.all([document.fonts.load('700 40px "Anek Latin"'),document.fonts.load('500 40px "Anek Latin"'),document.fonts.load("40px Kalam")]).catch(()=>{});let i=In("[data-skill]").map(t=>({name:xn("b",t).textContent,items:xn("span",t).textContent.split(", ")}));Kn=await bf(xn("#room"),{skills:i,onPick:Qx,still:Ea.matches})}catch(i){console.warn("3D view unavailable:",i),document.documentElement.classList.add("flat");return}Kn.jump(Ea.matches?Math.round(Zh()):Zh()),ql(),addEventListener("pointermove",i=>{if(i.pointerType!=="mouse")return;let t=Ef(i)?Kn.pointer(i.clientX,i.clientY):(Kn.leave(),null);document.documentElement.classList.toggle("can-pick",!!t&&t!=="person")}),addEventListener("click",i=>{Ef(i)&&Kn.click(i.clientX,i.clientY)}),Ea.addEventListener("change",()=>{Kn.setStill(Ea.matches),ql()}),location.hostname==="localhost"&&(window.__room=Kn)})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
