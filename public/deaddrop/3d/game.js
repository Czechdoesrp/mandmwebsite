var mf=0,Th=1,gf=2;var Ns=1,xf=2,Er=3,Vi=0,Sn=1,Jt=2,Ci=0,Es=1,Us=2,Ah=3,Rh=4,_f=5;var ts=100,yf=101,vf=102,bf=103,Mf=104,Sf=200,wf=201,Ef=202,Tf=203,Oa=204,Ba=205,Af=206,Rf=207,Cf=208,If=209,Pf=210,Lf=211,Df=212,Nf=213,Uf=214,ka=0,za=1,Ha=2,Ts=3,Va=4,Ga=5,Wa=6,Xa=7,Ch=0,Ff=1,Of=2,gi=0,Ih=1,Ph=2,Lh=3,Uo=4,Dh=5,Nh=6,Uh=7;var Fh=300,ls=301,Fs=302,El=303,Tl=304,Fo=306,fr=1e3,Si=1001,qa=1002,gn=1003,Bf=1004;var Oo=1005;var bn=1006,Al=1007;var cs=1008;var kn=1009,Oh=1010,Bh=1011,Tr=1012,Rl=1013,xi=1014,ri=1015,Ii=1016,Cl=1017,Il=1018,Ar=1020,kh=35902,zh=35899,Hh=1021,Vh=1022,oi=1023,wi=1026,hs=1027,Pl=1028,Ll=1029,Os=1030,Dl=1031;var Nl=1033,Bo=33776,ko=33777,zo=33778,Ho=33779,Ul=35840,Fl=35841,Ol=35842,Bl=35843,kl=36196,zl=37492,Hl=37496,Vl=37488,Gl=37489,Wl=37490,Xl=37491,ql=37808,$l=37809,Yl=37810,Zl=37811,Jl=37812,Kl=37813,jl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,hc=36284,uc=36285,fc=36286;var io=2300,$a=2301,Fa=2302,gh=2303,xh=2400,_h=2401,yh=2402;var kf=3200;var Gh=0,zf=1,Wi="",vn="srgb",As="srgb-linear",so="linear",zt="srgb";var ws=7680;var vh=519,Hf=512,Vf=513,Gf=514,dc=515,Wf=516,Xf=517,pc=518,qf=519,Ya=35044;var Wh="300 es",di=2e3,dr=2001;function bp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $f(){let i=ro("canvas");return i.style.display="block",i}var Fu={},pr=null;function oo(...i){let e="THREE."+i.shift();pr?pr("log",e,...i):console.log(e,...i)}function Yf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=Yf(i);let e="THREE."+i.shift();if(pr)pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=Yf(i);let e="THREE."+i.shift();if(pr)pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ao(...i){let e=i.join(" ");e in Fu||(Fu[e]=!0,lt(...i))}function Zf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Jf={[ka]:za,[Ha]:Wa,[Va]:Xa,[Ts]:Ga,[za]:ka,[Wa]:Ha,[Xa]:Va,[Ga]:Ts},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,lo=180/Math.PI;function es(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function Sp(i,e){return(i%e+e)%e}function Vc(i,e,t){return(1-t)*i+t*e}function Mi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],p=n[s+3],h=r[o+0],g=r[o+1],_=r[o+2],M=r[o+3];if(p!==M||l!==h||c!==g||d!==_){let f=l*h+c*g+d*_+p*M;f<0&&(h=-h,g=-g,_=-_,M=-M,f=-f);let m=1-a;if(f<.9995){let S=Math.acos(f),E=Math.sin(S);m=Math.sin(m*S)/E,a=Math.sin(a*S)/E,l=l*m+h*a,c=c*m+g*a,d=d*m+_*a,p=p*m+M*a}else{l=l*m+h*a,c=c*m+g*a,d=d*m+_*a,p=p*m+M*a;let S=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=S,c*=S,d*=S,p*=S}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],p=r[o],h=r[o+1],g=r[o+2],_=r[o+3];return e[t]=a*_+d*p+l*g-c*h,e[t+1]=l*_+d*h+c*p-a*g,e[t+2]=c*_+d*g+a*h-l*p,e[t+3]=d*_-a*p-l*h-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),p=a(r/2),h=l(n/2),g=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=h*d*p+c*g*_,this._y=c*g*p-h*d*_,this._z=c*d*_+h*g*p,this._w=c*d*p-h*g*_;break;case"YXZ":this._x=h*d*p+c*g*_,this._y=c*g*p-h*d*_,this._z=c*d*_-h*g*p,this._w=c*d*p+h*g*_;break;case"ZXY":this._x=h*d*p-c*g*_,this._y=c*g*p+h*d*_,this._z=c*d*_+h*g*p,this._w=c*d*p-h*g*_;break;case"ZYX":this._x=h*d*p-c*g*_,this._y=c*g*p+h*d*_,this._z=c*d*_-h*g*p,this._w=c*d*p+h*g*_;break;case"YZX":this._x=h*d*p+c*g*_,this._y=c*g*p+h*d*_,this._z=c*d*_-h*g*p,this._w=c*d*p-h*g*_;break;case"XZY":this._x=h*d*p-c*g*_,this._y=c*g*p-h*d*_,this._z=c*d*_+h*g*p,this._w=c*d*p+h*g*_;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],p=t[10],h=n+a+p;if(h>0){let g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(d-l)*g,this._y=(r-c)*g,this._z=(o-s)*g}else if(n>a&&n>p){let g=2*Math.sqrt(1+n-a-p);this._w=(d-l)/g,this._x=.25*g,this._y=(s+o)/g,this._z=(r+c)/g}else if(a>p){let g=2*Math.sqrt(1+a-n-p);this._w=(r-c)/g,this._x=(s+o)/g,this._y=.25*g,this._z=(l+d)/g}else{let g=2*Math.sqrt(1+p-n-a);this._w=(o-s)/g,this._x=(r+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),d=2*(a*t-r*s),p=2*(r*n-o*t);return this.x=t+l*c+o*p-a*d,this.y=n+l*d+a*c-r*p,this.z=s+l*p+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gc=new W,Ou=new Mn,yt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],p=n[7],h=n[2],g=n[5],_=n[8],M=s[0],f=s[3],m=s[6],S=s[1],E=s[4],y=s[7],I=s[2],N=s[5],k=s[8];return r[0]=o*M+a*S+l*I,r[3]=o*f+a*E+l*N,r[6]=o*m+a*y+l*k,r[1]=c*M+d*S+p*I,r[4]=c*f+d*E+p*N,r[7]=c*m+d*y+p*k,r[2]=h*M+g*S+_*I,r[5]=h*f+g*E+_*N,r[8]=h*m+g*y+_*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],p=d*o-a*c,h=a*l-d*r,g=c*r-o*l,_=t*p+n*h+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=p*M,e[1]=(s*c-d*n)*M,e[2]=(a*n-s*o)*M,e[3]=h*M,e[4]=(d*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=g*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new yt,Bu=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?so:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ao("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ao("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:e,whitePoint:n,transfer:so,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var Ut=wp();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=ro("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ep=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=es(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Tp=0,qc=new W,Nn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=bn,o=cs,a=oi,l=kn,c=i.DEFAULT_ANISOTROPY,d=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=es(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fr:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fr:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Fh;Nn.DEFAULT_ANISOTROPY=1;var sn=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],p=l[8],h=l[1],g=l[5],_=l[9],M=l[2],f=l[6],m=l[10];if(Math.abs(d-h)<.01&&Math.abs(p-M)<.01&&Math.abs(_-f)<.01){if(Math.abs(d+h)<.1&&Math.abs(p+M)<.1&&Math.abs(_+f)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,y=(g+1)/2,I=(m+1)/2,N=(d+h)/4,k=(p+M)/4,v=(_+f)/4;return E>y&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=N/n,r=k/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=N/s,r=v/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=k/r,s=v/r),this.set(n,s,r,t),this}let S=Math.sqrt((f-_)*(f-_)+(p-M)*(p-M)+(h-d)*(h-d));return Math.abs(S)<.001&&(S=1),this.x=(f-_)/S,this.y=(p-M)/S,this.z=(h-d)/S,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Nn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Et=class i{constructor(e,t,n,s,r,o,a,l,c,d,p,h,g,_,M,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,d,p,h,g,_,M,f)}set(e,t,n,s,r,o,a,l,c,d,p,h,g,_,M,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=d,m[10]=p,m[14]=h,m[3]=g,m[7]=_,m[11]=M,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let h=o*d,g=o*p,_=a*d,M=a*p;t[0]=l*d,t[4]=-l*p,t[8]=c,t[1]=g+_*c,t[5]=h-M*c,t[9]=-a*l,t[2]=M-h*c,t[6]=_+g*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,g=l*p,_=c*d,M=c*p;t[0]=h+M*a,t[4]=_*a-g,t[8]=o*c,t[1]=o*p,t[5]=o*d,t[9]=-a,t[2]=g*a-_,t[6]=M+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,g=l*p,_=c*d,M=c*p;t[0]=h-M*a,t[4]=-o*p,t[8]=_+g*a,t[1]=g+_*a,t[5]=o*d,t[9]=M-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,g=o*p,_=a*d,M=a*p;t[0]=l*d,t[4]=_*c-g,t[8]=h*c+M,t[1]=l*p,t[5]=M*c+h,t[9]=g*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,g=o*c,_=a*l,M=a*c;t[0]=l*d,t[4]=M-h*p,t[8]=_*p+g,t[1]=p,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=g*p+_,t[10]=h-M*p}else if(e.order==="XZY"){let h=o*l,g=o*c,_=a*l,M=a*c;t[0]=l*d,t[4]=-p,t[8]=c*d,t[1]=h*p+M,t[5]=o*d,t[9]=g*p-_,t[2]=_*p-g,t[6]=a*d,t[10]=M*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ap,e,Rp)}lookAt(e,t,n){let s=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Yi.crossVectors(n,Yn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Yi.crossVectors(n,Yn)),Yi.normalize(),aa.crossVectors(Yn,Yi),s[0]=Yi.x,s[4]=aa.x,s[8]=Yn.x,s[1]=Yi.y,s[5]=aa.y,s[9]=Yn.y,s[2]=Yi.z,s[6]=aa.z,s[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],p=n[5],h=n[9],g=n[13],_=n[2],M=n[6],f=n[10],m=n[14],S=n[3],E=n[7],y=n[11],I=n[15],N=s[0],k=s[4],v=s[8],C=s[12],K=s[1],V=s[5],O=s[9],B=s[13],q=s[2],Z=s[6],H=s[10],u=s[14],x=s[3],T=s[7],ee=s[11],ge=s[15];return r[0]=o*N+a*K+l*q+c*x,r[4]=o*k+a*V+l*Z+c*T,r[8]=o*v+a*O+l*H+c*ee,r[12]=o*C+a*B+l*u+c*ge,r[1]=d*N+p*K+h*q+g*x,r[5]=d*k+p*V+h*Z+g*T,r[9]=d*v+p*O+h*H+g*ee,r[13]=d*C+p*B+h*u+g*ge,r[2]=_*N+M*K+f*q+m*x,r[6]=_*k+M*V+f*Z+m*T,r[10]=_*v+M*O+f*H+m*ee,r[14]=_*C+M*B+f*u+m*ge,r[3]=S*N+E*K+y*q+I*x,r[7]=S*k+E*V+y*Z+I*T,r[11]=S*v+E*O+y*H+I*ee,r[15]=S*C+E*B+y*u+I*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],p=e[6],h=e[10],g=e[14],_=e[3],M=e[7],f=e[11],m=e[15],S=l*g-c*h,E=a*g-c*p,y=a*h-l*p,I=o*g-c*d,N=o*h-l*d,k=o*p-a*d;return t*(M*S-f*E+m*y)-n*(_*S-f*I+m*N)+s*(_*E-M*I+m*k)-r*(_*y-M*N+f*k)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],p=e[9],h=e[10],g=e[11],_=e[12],M=e[13],f=e[14],m=e[15],S=t*a-n*o,E=t*l-s*o,y=t*c-r*o,I=n*l-s*a,N=n*c-r*a,k=s*c-r*l,v=d*M-p*_,C=d*f-h*_,K=d*m-g*_,V=p*f-h*M,O=p*m-g*M,B=h*m-g*f,q=S*B-E*O+y*V+I*K-N*C+k*v;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/q;return e[0]=(a*B-l*O+c*V)*Z,e[1]=(s*O-n*B-r*V)*Z,e[2]=(M*k-f*N+m*I)*Z,e[3]=(h*N-p*k-g*I)*Z,e[4]=(l*K-o*B-c*C)*Z,e[5]=(t*B-s*K+r*C)*Z,e[6]=(f*y-_*k-m*E)*Z,e[7]=(d*k-h*y+g*E)*Z,e[8]=(o*O-a*K+c*v)*Z,e[9]=(n*K-t*O-r*v)*Z,e[10]=(_*N-M*y+m*S)*Z,e[11]=(p*y-d*N-g*S)*Z,e[12]=(a*C-o*V-l*v)*Z,e[13]=(t*V-n*C+s*v)*Z,e[14]=(M*E-_*I-f*S)*Z,e[15]=(d*I-p*E+h*S)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,p=a+a,h=r*c,g=r*d,_=r*p,M=o*d,f=o*p,m=a*p,S=l*c,E=l*d,y=l*p,I=n.x,N=n.y,k=n.z;return s[0]=(1-(M+m))*I,s[1]=(g+y)*I,s[2]=(_-E)*I,s[3]=0,s[4]=(g-y)*N,s[5]=(1-(h+m))*N,s[6]=(f+S)*N,s[7]=0,s[8]=(_+E)*k,s[9]=(f-S)*k,s[10]=(1-(h+M))*k,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let c=1/o,d=1/a,p=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=d,hi.elements[5]*=d,hi.elements[6]*=d,hi.elements[8]*=p,hi.elements[9]*=p,hi.elements[10]*=p,t.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,d=2*r/(t-e),p=2*r/(n-s),h=(t+e)/(t-e),g=(n+s)/(n-s),_,M;if(l)_=r/(o-r),M=o*r/(o-r);else if(a===di)_=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===dr)_=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di,l=!1){let c=this.elements,d=2/(t-e),p=2/(n-s),h=-(t+e)/(t-e),g=-(n+s)/(n-s),_,M;if(l)_=1/(o-r),M=o/(o-r);else if(a===di)_=-2/(o-r),M=-(o+r)/(o-r);else if(a===dr)_=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new W,hi=new Et,Ap=new W(0,0,0),Rp=new W(1,1,1),Yi=new W,aa=new W,Yn=new W,zu=new Et,Hu=new Mn,xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],p=s[2],h=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cp=0,Vu=new W,Js=new Mn,Ui=new Et,la=new W,Xr=new W,Ip=new W,Pp=new Mn,Gu=new W(1,0,0),Wu=new W(0,1,0),Xu=new W(0,0,1),qu={type:"added"},Lp={type:"removed"},Ks={type:"childadded",child:null},$c={type:"childremoved",child:null},cn=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new xn,n=new Mn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new yt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Xr,la,this.up):Ui.lookAt(la,Xr,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Js.setFromRotationMatrix(Ui),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Lp),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,Ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),p=o(e.shapes),h=o(e.skeletons),g=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),g.length>0&&(n.animations=g),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new W(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let f=t.getJointPose(M,n),m=this._getHandJoint(c,M);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=d.position.distanceTo(p.position),g=.02,_=.005;c.inputState.pinching&&h>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Yc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=Sp(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Yc(o,r,e+1/3),this.g=Yc(o,r,e),this.b=Yc(o,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Ut.workingToColorSpace(Rn.copy(this),e),Math.round(It(Rn.r*255,0,255))*65536+Math.round(It(Rn.g*255,0,255))*256+Math.round(It(Rn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=d<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=vn){Ut.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zi),this.setHSL(Zi.h+e,Zi.s+t,Zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zi),e.getHSL(ca);let n=Vc(Zi.h,ca.h,t),s=Vc(Zi.s,ca.s,t),r=Vc(Zi.l,ca.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new ot;ot.NAMES=Kf;var ho=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var uo=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ui=new W,Fi=new W,Zc=new W,Oi=new W,js=new W,Qs=new W,$u=new W,Jc=new W,Kc=new W,jc=new W,Qc=new sn,eh=new sn,th=new sn,zi=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ui.subVectors(e,t),s.cross(ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ui.subVectors(s,t),Fi.subVectors(n,t),Zc.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Fi),l=ui.dot(Zc),c=Fi.dot(Fi),d=Fi.dot(Zc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let h=1/p,g=(c*l-a*d)*h,_=(o*d-a*l)*h;return r.set(1-g-_,_,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Qc.setScalar(0),eh.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,n),th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(eh,r.y),o.addScaledVector(th,r.z),o}static isFrontFacing(e,t,n,s){return ui.subVectors(n,t),Fi.subVectors(e,t),ui.cross(Fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ui.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Qs.subVectors(r,n),Jc.subVectors(e,n);let l=js.dot(Jc),c=Qs.dot(Jc);if(l<=0&&c<=0)return t.copy(n);Kc.subVectors(e,s);let d=js.dot(Kc),p=Qs.dot(Kc);if(d>=0&&p<=d)return t.copy(s);let h=l*p-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(js,o);jc.subVectors(e,r);let g=js.dot(jc),_=Qs.dot(jc);if(_>=0&&g<=_)return t.copy(r);let M=g*c-l*_;if(M<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Qs,a);let f=d*_-g*p;if(f<=0&&p-d>=0&&g-_>=0)return $u.subVectors(r,s),a=(p-d)/(p-d+(g-_)),t.copy(s).addScaledVector($u,a);let m=1/(f+M+h);return o=M*m,a=h*m,t.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),ua.subVectors(this.max,qr),er.subVectors(e.a,qr),tr.subVectors(e.b,qr),nr.subVectors(e.c,qr),Ji.subVectors(tr,er),Ki.subVectors(nr,tr),vs.subVectors(er,nr);let t=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-vs.z,vs.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,vs.z,0,-vs.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-vs.y,vs.x,0];return!nh(t,er,tr,nr,ua)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,er,tr,nr,ua))?!1:(fa.crossVectors(Ji,Ki),t=[fa.x,fa.y,fa.z],nh(t,er,tr,nr,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bi=[new W,new W,new W,new W,new W,new W,new W,new W],fi=new W,ha=new Bn,er=new W,tr=new W,nr=new W,Ji=new W,Ki=new W,vs=new W,qr=new W,ua=new W,fa=new W,bs=new W;function nh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),l=e.dot(bs),c=t.dot(bs),d=n.dot(bs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var rn=new W,da=new Ge,Np=0,Yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ya,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ya&&(e.usage=this.usage),e}};var fo=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Up=new Bn,$r=new W,ih=new W,Ei=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Up.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($r,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(ih)),this.expandByPoint($r.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fp=0,ii=new Et,sh=new cn,ir=new W,Zn=new Bn,Yr=new Bn,dn=new W,Bt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bp(e)?po:fo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return sh.lookAt(e),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Zn.min,Yr.min),Zn.expandByPoint(dn),dn.addVectors(Zn.max,Yr.max),Zn.expandByPoint(dn)):(Zn.expandByPoint(Yr.min),Zn.expandByPoint(Yr.max))}Zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)dn.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(e,c),dn.add(ir)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let v=0;v<n.count;v++)a[v]=new W,l[v]=new W;let c=new W,d=new W,p=new W,h=new Ge,g=new Ge,_=new Ge,M=new W,f=new W;function m(v,C,K){c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,C),p.fromBufferAttribute(n,K),h.fromBufferAttribute(r,v),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,K),d.sub(c),p.sub(c),g.sub(h),_.sub(h);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(M.copy(d).multiplyScalar(_.y).addScaledVector(p,-g.y).multiplyScalar(V),f.copy(p).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(V),a[v].add(M),a[C].add(M),a[K].add(M),l[v].add(f),l[C].add(f),l[K].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let v=0,C=S.length;v<C;++v){let K=S[v],V=K.start,O=K.count;for(let B=V,q=V+O;B<q;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let E=new W,y=new W,I=new W,N=new W;function k(v){I.fromBufferAttribute(s,v),N.copy(I);let C=a[v];E.copy(C),E.sub(I.multiplyScalar(I.dot(C))).normalize(),y.crossVectors(N,C);let V=y.dot(l[v])<0?-1:1;o.setXYZW(v,E.x,E.y,E.z,V)}for(let v=0,C=S.length;v<C;++v){let K=S[v],V=K.start,O=K.count;for(let B=V,q=V+O;B<q;B+=3)k(e.getX(B+0)),k(e.getX(B+1)),k(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,g=n.count;h<g;h++)n.setXYZ(h,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,d=new W,p=new W;if(e)for(let h=0,g=e.count;h<g;h+=3){let _=e.getX(h+0),M=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,f),d.subVectors(o,r),p.subVectors(s,r),d.cross(p),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,f),a.add(d),l.add(d),c.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,g=t.count;h<g;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,r),p.subVectors(s,r),d.cross(p),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,p=a.normalized,h=new c.constructor(l.length*d),g=0,_=0;for(let M=0,f=l.length;M<f;M++){a.isInterleavedBufferAttribute?g=l[M]*a.data.stride+a.offset:g=l[M]*d;for(let m=0;m<d;m++)h[_++]=c[g++]}return new Yt(h,d,p)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let d=0,p=c.length;d<p;d++){let h=c[d],g=e(h,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,h=c.length;p<h;p++){let g=c[p];d.push(g.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],p=r[c];for(let h=0,g=p.length;h<g;h++)d.push(p[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ya,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new W,_r=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Mi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Mi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){oo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){oo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Op=0,pi=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Es,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Rs=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sr,Zr=new W,rr=new W,or=new W,ar=new Ge,Jr=new Ge,jf=new Et,pa=new W,Kr=new W,ma=new W,Yu=new Ge,rh=new Ge,Zu=new Ge,ns=class extends cn{constructor(e=new Rs){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mo(t,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new _r(n,3,0,!1)),sr.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=sr,this.material=e,this.center=new Ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),jf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ga(pa.set(-.5,-.5,0),or,o,rr,s,r),ga(Kr.set(.5,-.5,0),or,o,rr,s,r),ga(ma.set(.5,.5,0),or,o,rr,s,r),Yu.set(0,0),rh.set(1,0),Zu.set(1,1);let a=e.ray.intersectTriangle(pa,Kr,ma,!1,Zr);if(a===null&&(ga(Kr.set(-.5,.5,0),or,o,rr,s,r),rh.set(0,1),a=e.ray.intersectTriangle(pa,ma,Kr,!1,Zr),a===null))return;let l=e.ray.origin.distanceTo(Zr);l<e.near||l>e.far||t.push({distance:l,point:Zr.clone(),uv:zi.getInterpolation(Zr,pa,Kr,ma,Yu,rh,Zu,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ga(i,e,t,n,s,r){ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Jr.x=r*ar.x-s*ar.y,Jr.y=s*ar.x+r*ar.y):Jr.copy(ar),i.copy(e),i.x+=Jr.x,i.y+=Jr.y,i.applyMatrix4(jf)}var ki=new W,oh=new W,xa=new W,ji=new W,ah=new W,_a=new W,lh=new W,Cs=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oh.copy(e).add(t).multiplyScalar(.5),xa.copy(t).sub(e).normalize(),ji.copy(this.origin).sub(oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(xa),a=ji.dot(this.direction),l=-ji.dot(xa),c=ji.lengthSq(),d=Math.abs(1-o*o),p,h,g,_;if(d>0)if(p=o*l-a,h=o*a-l,_=r*d,p>=0)if(h>=-_)if(h<=_){let M=1/d;p*=M,h*=M,g=p*(p+o*h+2*a)+h*(o*p+h+2*l)+c}else h=r,p=Math.max(0,-(o*h+a)),g=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(o*h+a)),g=-p*p+h*(h+2*l)+c;else h<=-_?(p=Math.max(0,-(-o*r+a)),h=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+h*(h+2*l)+c):h<=_?(p=0,h=Math.min(Math.max(-r,-l),r),g=h*(h+2*l)+c):(p=Math.max(0,-(o*r+a)),h=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+h*(h+2*l)+c);else h=o>0?-r:r,p=Math.max(0,-(o*h+a)),g=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(oh).addScaledVector(xa,h),g}intersectSphere(e,t){ki.subVectors(e.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,n,s,r){ah.subVectors(t,e),_a.subVectors(n,e),lh.crossVectors(ah,_a);let o=this.direction.dot(lh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ji.subVectors(this.origin,e);let l=a*this.direction.dot(_a.crossVectors(ji,_a));if(l<0)return null;let c=a*this.direction.dot(ah.cross(ji));if(c<0||l+c>o)return null;let d=-a*ji.dot(lh);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},en=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ju=new Et,Ms=new Cs,ya=new Ei,Ku=new W,va=new W,ba=new W,Ma=new W,ch=new W,Sa=new W,ju=new W,wa=new W,St=class extends cn{constructor(e=new Bt,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=a[l],p=r[l];d!==0&&(ch.fromBufferAttribute(p,e),o?Sa.addScaledVector(ch,d):Sa.addScaledVector(ch.sub(t),d))}t.add(Sa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(ya.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(ya,Ku)===null||Ms.origin.distanceToSquared(Ku)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&Ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,h=r.groups,g=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=h.length;_<M;_++){let f=h[_],m=o[f.materialIndex],S=Math.max(f.start,g.start),E=Math.min(a.count,Math.min(f.start+f.count,g.start+g.count));for(let y=S,I=E;y<I;y+=3){let N=a.getX(y),k=a.getX(y+1),v=a.getX(y+2);s=Ea(this,m,e,n,c,d,p,N,k,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),M=Math.min(a.count,g.start+g.count);for(let f=_,m=M;f<m;f+=3){let S=a.getX(f),E=a.getX(f+1),y=a.getX(f+2);s=Ea(this,o,e,n,c,d,p,S,E,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=h.length;_<M;_++){let f=h[_],m=o[f.materialIndex],S=Math.max(f.start,g.start),E=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let y=S,I=E;y<I;y+=3){let N=y,k=y+1,v=y+2;s=Ea(this,m,e,n,c,d,p,N,k,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let _=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let f=_,m=M;f<m;f+=3){let S=f,E=f+1,y=f+2;s=Ea(this,o,e,n,c,d,p,S,E,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function Bp(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Vi,a),l===null)return null;wa.copy(a),wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wa);return c<t.near||c>t.far?null:{distance:c,point:wa.clone(),object:i}}function Ea(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,va),i.getVertexPosition(l,ba),i.getVertexPosition(c,Ma);let d=Bp(i,e,t,n,va,ba,Ma,ju);if(d){let p=new W;zi.getBarycoord(ju,va,ba,Ma,p),s&&(d.uv=zi.getInterpolatedAttribute(s,a,l,c,p,new Ge)),r&&(d.uv1=zi.getInterpolatedAttribute(r,a,l,c,p,new Ge)),o&&(d.normal=zi.getInterpolatedAttribute(o,a,l,c,p,new W),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new W,materialIndex:0};zi.getNormal(va,ba,Ma,h.normal),d.face=h,d.barycoord=p}return d}var go=class extends Nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=gn,d=gn,p,h){super(null,o,a,l,c,d,s,r,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Et,Qu=new Et,Ta=[],ef=new Bn,kp=new Et,jr=new St,Qr=new Ei,xo=class extends St{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),ef.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(ef)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Qr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),e.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Qu.multiplyMatrices(n,lr),jr.matrixWorld=Qu,jr.raycast(e,Ta);for(let o=0,a=Ta.length;o<a;o++){let l=Ta[o];l.instanceId=r,l.object=this,t.push(l)}Ta.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new go(new Float32Array(s*this.count),s,this.count,Pl,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hh=new W,zp=new W,Hp=new yt,bi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hh.subVectors(n,t).cross(zp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(hh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hp.getNormalMatrix(e),s=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new Ei,Vp=new Ge(.5,.5),Aa=new W,vr=class{constructor(e=new bi,t=new bi,n=new bi,s=new bi,r=new bi,o=new bi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],d=r[4],p=r[5],h=r[6],g=r[7],_=r[8],M=r[9],f=r[10],m=r[11],S=r[12],E=r[13],y=r[14],I=r[15];if(s[0].setComponents(c-o,g-d,m-_,I-S).normalize(),s[1].setComponents(c+o,g+d,m+_,I+S).normalize(),s[2].setComponents(c+a,g+p,m+M,I+E).normalize(),s[3].setComponents(c-a,g-p,m-M,I-E).normalize(),n)s[4].setComponents(l,h,f,y).normalize(),s[5].setComponents(c-l,g-h,m-f,I-y).normalize();else if(s[4].setComponents(c-l,g-h,m-f,I-y).normalize(),t===di)s[5].setComponents(c+l,g+h,m+f,I+y).normalize();else if(t===dr)s[5].setComponents(l,h,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){Ss.center.set(0,0,0);let t=Vp.distanceTo(e.center);return Ss.radius=.7071067811865476+t,Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Aa.x=s.normal.x>0?e.max.x:e.min.x,Aa.y=s.normal.y>0?e.max.y:e.min.y,Aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ja=new W,Qa=new W,tf=new Et,eo=new Cs,Ra=new Ei,uh=new W,nf=new W,el=class extends cn{constructor(e=new Bt,t=new br){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ja.fromBufferAttribute(t,s-1),Qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ja.distanceTo(Qa);e.setAttribute("lineDistance",new pt(n,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;tf.copy(s).invert(),eo.copy(e.ray).applyMatrix4(tf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let g=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let M=g,f=_-1;M<f;M+=c){let m=d.getX(M),S=d.getX(M+1),E=Ca(this,e,eo,l,m,S,M);E&&t.push(E)}if(this.isLineLoop){let M=d.getX(_-1),f=d.getX(g),m=Ca(this,e,eo,l,M,f,_-1);m&&t.push(m)}}else{let g=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let M=g,f=_-1;M<f;M+=c){let m=Ca(this,e,eo,l,M,M+1,M);m&&t.push(m)}if(this.isLineLoop){let M=Ca(this,e,eo,l,_-1,g,_-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ca(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ja.fromBufferAttribute(a,s),Qa.fromBufferAttribute(a,r),t.distanceSqToSegment(ja,Qa,uh,nf)>n)return;uh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uh);if(!(c<e.near||c>e.far))return{distance:c,point:nf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var sf=new W,rf=new W,_o=class extends el{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sf.fromBufferAttribute(t,s),rf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sf.distanceTo(rf);e.setAttribute("lineDistance",new pt(n,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var is=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},of=new Et,bh=new Cs,Ia=new Ei,Pa=new W,Is=class extends cn{constructor(e=new Bt,t=new is){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;of.copy(s).invert(),bh.copy(e.ray).applyMatrix4(of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),g=Math.min(c.count,o.start+o.count);for(let _=h,M=g;_<M;_++){let f=c.getX(_);Pa.fromBufferAttribute(p,f),af(Pa,f,l,s,e,t,this)}}else{let h=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let _=h,M=g;_<M;_++)Pa.fromBufferAttribute(p,_),af(Pa,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function af(i,e,t,n,s,r,o){let a=bh.distanceSqToPoint(i);if(a<t){let l=new W;bh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yo=class extends Nn{constructor(e=[],t=ls,n,s,r,o,a,l,c,d){super(e,t,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ps=class extends Nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends Nn{constructor(e,t,n=xi,s,r,o,a=gn,l=gn,c,d=wi,p=1){if(d!==wi&&d!==hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},tl=class extends ss{constructor(e,t=xi,n=ls,s,r,o=gn,a=gn,l,c=wi){let d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},vo=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hn=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],d=[],p=[],h=0,g=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2));function _(M,f,m,S,E,y,I,N,k,v,C){let K=y/k,V=I/v,O=y/2,B=I/2,q=N/2,Z=k+1,H=v+1,u=0,x=0,T=new W;for(let ee=0;ee<H;ee++){let ge=ee*V-B;for(let Se=0;Se<Z;Se++){let Ie=Se*K-O;T[M]=Ie*S,T[f]=ge*E,T[m]=q,c.push(T.x,T.y,T.z),T[M]=0,T[f]=0,T[m]=N>0?1:-1,d.push(T.x,T.y,T.z),p.push(Se/k),p.push(1-ee/v),u+=1}}for(let ee=0;ee<v;ee++)for(let ge=0;ge<k;ge++){let Se=h+ge+Z*ee,Ie=h+ge+Z*(ee+1),Ye=h+(ge+1)+Z*(ee+1),ct=h+(ge+1)+Z*ee;l.push(Se,Ie,ct),l.push(Ie,Ye,ct),x+=6}a.addGroup(g,x,C),g+=x,h+=u}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ti=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],d=t/2,p=Math.PI/2*e,h=t,g=2*p+h,_=n*2+r,M=s+1,f=new W,m=new W;for(let S=0;S<=_;S++){let E=0,y=0,I=0,N=0;if(S<=n){let C=S/n,K=C*Math.PI/2;y=-d-e*Math.cos(K),I=e*Math.sin(K),N=-e*Math.cos(K),E=C*p}else if(S<=n+r){let C=(S-n)/r;y=-d+C*t,I=e,N=0,E=p+C*h}else{let C=(S-n-r)/n,K=C*Math.PI/2;y=d+e*Math.sin(K),I=e*Math.cos(K),N=e*Math.sin(K),E=p+h+C*p}let k=Math.max(0,Math.min(1,E/g)),v=0;S===0?v=.5/s:S===_&&(v=-.5/s);for(let C=0;C<=s;C++){let K=C/s,V=K*Math.PI*2,O=Math.sin(V),B=Math.cos(V);m.x=-I*B,m.y=y,m.z=I*O,a.push(m.x,m.y,m.z),f.set(-I*B,N,I*O),f.normalize(),l.push(f.x,f.y,f.z),c.push(K+v,k)}if(S>0){let C=(S-1)*M;for(let K=0;K<s;K++){let V=C+K,O=C+K+1,B=S*M+K,q=S*M+K+1;o.push(V,O,B),o.push(O,q,B)}}}this.setIndex(o),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(l,3)),this.setAttribute("uv",new pt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},mi=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new W,d=new Ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){let g=n+p/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("normal",new pt(a,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zt=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],h=[],g=[],_=0,M=[],f=n/2,m=0;S(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(g,2));function S(){let y=new W,I=new W,N=0,k=(t-e)/n;for(let v=0;v<=r;v++){let C=[],K=v/r,V=K*(t-e)+e;for(let O=0;O<=s;O++){let B=O/s,q=B*l+a,Z=Math.sin(q),H=Math.cos(q);I.x=V*Z,I.y=-K*n+f,I.z=V*H,p.push(I.x,I.y,I.z),y.set(Z,k,H).normalize(),h.push(y.x,y.y,y.z),g.push(B,1-K),C.push(_++)}M.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){let K=M[C][v],V=M[C+1][v],O=M[C+1][v+1],B=M[C][v+1];(e>0||C!==0)&&(d.push(K,V,B),N+=3),(t>0||C!==r-1)&&(d.push(V,O,B),N+=3)}c.addGroup(m,N,0),m+=N}function E(y){let I=_,N=new Ge,k=new W,v=0,C=y===!0?e:t,K=y===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,f*K,0),h.push(0,K,0),g.push(.5,.5),_++;let V=_;for(let O=0;O<=s;O++){let q=O/s*l+a,Z=Math.cos(q),H=Math.sin(q);k.x=C*H,k.y=f*K,k.z=C*Z,p.push(k.x,k.y,k.z),h.push(0,K,0),N.x=Z*.5+.5,N.y=H*.5*K+.5,g.push(N.x,N.y),_++}for(let O=0;O<s;O++){let B=I+O,q=V+O;y===!0?d.push(q,q+1,B):d.push(q+1,q,B),v+=3}c.addGroup(m,v,y===!0?1:2),m+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class i extends Zt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mr=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let E=new W,y=new W,I=new W;for(let N=0;N<t.length;N+=3)g(t[N+0],E),g(t[N+1],y),g(t[N+2],I),l(E,y,I,S)}function l(S,E,y,I){let N=I+1,k=[];for(let v=0;v<=N;v++){k[v]=[];let C=S.clone().lerp(y,v/N),K=E.clone().lerp(y,v/N),V=N-v;for(let O=0;O<=V;O++)O===0&&v===N?k[v][O]=C:k[v][O]=C.clone().lerp(K,O/V)}for(let v=0;v<N;v++)for(let C=0;C<2*(N-v)-1;C++){let K=Math.floor(C/2);C%2===0?(h(k[v][K+1]),h(k[v+1][K]),h(k[v][K])):(h(k[v][K+1]),h(k[v+1][K+1]),h(k[v+1][K]))}}function c(S){let E=new W;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(S),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function d(){let S=new W;for(let E=0;E<r.length;E+=3){S.x=r[E+0],S.y=r[E+1],S.z=r[E+2];let y=f(S)/2/Math.PI+.5,I=m(S)/Math.PI+.5;o.push(y,1-I)}_(),p()}function p(){for(let S=0;S<o.length;S+=6){let E=o[S+0],y=o[S+2],I=o[S+4],N=Math.max(E,y,I),k=Math.min(E,y,I);N>.9&&k<.1&&(E<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),I<.2&&(o[S+4]+=1))}}function h(S){r.push(S.x,S.y,S.z)}function g(S,E){let y=S*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function _(){let S=new W,E=new W,y=new W,I=new W,N=new Ge,k=new Ge,v=new Ge;for(let C=0,K=0;C<r.length;C+=9,K+=6){S.set(r[C+0],r[C+1],r[C+2]),E.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),N.set(o[K+0],o[K+1]),k.set(o[K+2],o[K+3]),v.set(o[K+4],o[K+5]),I.copy(S).add(E).add(y).divideScalar(3);let V=f(I);M(N,K+0,S,V),M(k,K+2,E,V),M(v,K+4,y,V)}}function M(S,E,y,I){I<0&&S.x===1&&(o[E]=S.x-1),y.x===0&&y.z===0&&(o[E]=I/2/Math.PI+.5)}function f(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},bo=class i extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],h=n[s+1]-d,g=(o-d)/h;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ge:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],o=[],a=new W,l=new Et;for(let g=0;g<=e;g++){let _=g/e;s[g]=this.getTangentAt(_,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(s[g-1],s[g]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(It(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(a,_))}o[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(It(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(g=-g);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],g*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mo=class extends si{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,g=c-this.aY;l=h*d-g*p+this.aX,c=h*p+g*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends Mo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,p){let h=(o-r)/c-(a-r)/(c+d)+(a-o)/d,g=(a-o)/d-(l-o)/(d+p)+(l-a)/p;h*=d,g*=d,s(o,a,h,g)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var La=new W,fh=new Xh,dh=new Xh,ph=new Xh,Sr=class extends si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(La.subVectors(s[0],s[1]).add(s[0]),c=La);let p=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(La.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=La),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(p),g),M=Math.pow(p.distanceToSquared(h),g),f=Math.pow(h.distanceToSquared(d),g);M<1e-4&&(M=1),_<1e-4&&(_=M),f<1e-4&&(f=M),fh.initNonuniformCatmullRom(c.x,p.x,h.x,d.x,_,M,f),dh.initNonuniformCatmullRom(c.y,p.y,h.y,d.y,_,M,f),ph.initNonuniformCatmullRom(c.z,p.z,h.z,d.z,_,M,f)}else this.curveType==="catmullrom"&&(fh.initCatmullRom(c.x,p.x,h.x,d.x,this.tension),dh.initCatmullRom(c.y,p.y,h.y,d.y,this.tension),ph.initCatmullRom(c.z,p.z,h.z,d.z,this.tension));return n.set(fh.calc(l),dh.calc(l),ph.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Gp(i,e){let t=1-i;return t*t*e}function Wp(i,e){return 2*(1-i)*i*e}function Xp(i,e){return i*i*e}function to(i,e,t,n){return Gp(i,e)+Wp(i,t)+Xp(i,n)}function qp(i,e){let t=1-i;return t*t*t*e}function $p(i,e){let t=1-i;return 3*t*t*i*e}function Yp(i,e){return 3*(1-i)*i*i*e}function Zp(i,e){return i*i*i*e}function no(i,e,t,n,s){return qp(i,e)+$p(i,t)+Yp(i,n)+Zp(i,s)}var il=class extends si{constructor(e=new Ge,t=new Ge,n=new Ge,s=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,s.x,r.x,o.x,a.x),no(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sl=class extends si{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(no(e,s.x,r.x,o.x,a.x),no(e,s.y,r.y,o.y,a.y),no(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rl=class extends si{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends si{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends si{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(to(e,s.x,r.x,o.x),to(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends si{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(to(e,s.x,r.x,o.x),to(e,s.y,r.y,o.y),to(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(lf(a,l.x,c.x,d.x,p.x),lf(a,l.y,c.y,d.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ge().fromArray(s))}return this}},Jp=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:Sr,CubicBezierCurve:il,CubicBezierCurve3:sl,EllipseCurve:Mo,LineCurve:rl,LineCurve3:ol,QuadraticBezierCurve:al,QuadraticBezierCurve3:So,SplineCurve:ll});var Ls=class i extends Mr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ds=class i extends Bt{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],d=1/t,p=new W,h=new Ge,g=new W,_=new W,M=new W,f=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:f=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,g.x=m*1,g.y=-f,g.z=m*0,M.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:l.push(M.x,M.y,M.z);break;default:f=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,g.x=m*1,g.y=-f,g.z=m*0,_.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),l.push(g.x,g.y,g.z),M.copy(_)}for(let S=0;S<=t;S++){let E=n+S*d*s,y=Math.sin(E),I=Math.cos(E);for(let N=0;N<=e.length-1;N++){p.x=e[N].x*y,p.y=e[N].y,p.z=e[N].x*I,o.push(p.x,p.y,p.z),h.x=S/t,h.y=N/(e.length-1),a.push(h.x,h.y);let k=l[3*N+0]*y,v=l[3*N+1],C=l[3*N+0]*I;c.push(k,v,C)}}for(let S=0;S<t;S++)for(let E=0;E<e.length-1;E++){let y=E+S*e.length,I=y,N=y+e.length,k=y+e.length+1,v=y+1;r.push(I,N,v),r.push(k,v,N)}this.setIndex(r),this.setAttribute("position",new pt(o,3)),this.setAttribute("uv",new pt(a,2)),this.setAttribute("normal",new pt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wo=class i extends Mr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},on=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,p=e/a,h=t/l,g=[],_=[],M=[],f=[];for(let m=0;m<d;m++){let S=m*h-o;for(let E=0;E<c;E++){let y=E*p-r;_.push(y,-S,0),M.push(0,0,1),f.push(E/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let E=S+c*m,y=S+c*(m+1),I=S+1+c*(m+1),N=S+1+c*m;g.push(E,y,N),g.push(y,I,N)}this.setIndex(g),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Eo=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],d=[],p=e,h=(t-e)/s,g=new W,_=new Ge;for(let M=0;M<=s;M++){for(let f=0;f<=n;f++){let m=r+f/n*o;g.x=p*Math.cos(m),g.y=p*Math.sin(m),l.push(g.x,g.y,g.z),c.push(0,0,1),_.x=(g.x/t+1)/2,_.y=(g.y/t+1)/2,d.push(_.x,_.y)}p+=h}for(let M=0;M<s;M++){let f=M*(n+1);for(let m=0;m<n;m++){let S=m+f,E=S,y=S+n+1,I=S+n+2,N=S+1;a.push(E,y,N),a.push(y,I,N)}}this.setIndex(a),this.setAttribute("position",new pt(l,3)),this.setAttribute("normal",new pt(c,3)),this.setAttribute("uv",new pt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gt=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],p=new W,h=new W,g=[],_=[],M=[],f=[];for(let m=0;m<=n;m++){let S=[],E=m/n,y=0;m===0&&o===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){let N=I/t;p.x=-e*Math.cos(s+N*r)*Math.sin(o+E*a),p.y=e*Math.cos(o+E*a),p.z=e*Math.sin(s+N*r)*Math.sin(o+E*a),_.push(p.x,p.y,p.z),h.copy(p).normalize(),M.push(h.x,h.y,h.z),f.push(N+y,1-E),S.push(c++)}d.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let E=d[m][S+1],y=d[m][S],I=d[m+1][S],N=d[m+1][S+1];(m!==0||o>0)&&g.push(E,y,N),(m!==n-1||l<Math.PI)&&g.push(y,I,N)}this.setIndex(g),this.setAttribute("position",new pt(_,3)),this.setAttribute("normal",new pt(M,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cn=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],p=[],h=new W,g=new W,_=new W;for(let M=0;M<=n;M++){let f=o+M/n*a;for(let m=0;m<=s;m++){let S=m/s*r;g.x=(e+t*Math.cos(f))*Math.cos(S),g.y=(e+t*Math.cos(f))*Math.sin(S),g.z=t*Math.sin(f),c.push(g.x,g.y,g.z),h.x=e*Math.cos(S),h.y=e*Math.sin(S),_.subVectors(g,h).normalize(),d.push(_.x,_.y,_.z),p.push(m/s),p.push(M/n)}}for(let M=1;M<=n;M++)for(let f=1;f<=s;f++){let m=(s+1)*M+f-1,S=(s+1)*(M-1)+f-1,E=(s+1)*(M-1)+f,y=(s+1)*M+f;l.push(m,S,y),l.push(S,E,y)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var To=class i extends Bt{constructor(e=new So(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new Ge,d=new W,p=[],h=[],g=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(g,2));function M(){for(let E=0;E<t;E++)f(E);f(r===!1?t:0),S(),m()}function f(E){d=e.getPointAt(E/t,d);let y=o.normals[E],I=o.binormals[E];for(let N=0;N<=s;N++){let k=N/s*Math.PI*2,v=Math.sin(k),C=-Math.cos(k);l.x=C*y.x+v*I.x,l.y=C*y.y+v*I.y,l.z=C*y.z+v*I.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,p.push(a.x,a.y,a.z)}}function m(){for(let E=1;E<=t;E++)for(let y=1;y<=s;y++){let I=(s+1)*(E-1)+(y-1),N=(s+1)*E+(y-1),k=(s+1)*E+y,v=(s+1)*(E-1)+y;_.push(I,N,v),_.push(N,k,v)}}function S(){for(let E=0;E<=t;E++)for(let y=0;y<=s;y++)c.x=E/t,c.y=y/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Jp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var Qf={clone:Bs,merge:In},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},cl=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ri=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ao=class extends Ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return It(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hl=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ul=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Da(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case _h:r=e,a=2*t-n;break;case yh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:o=e,l=2*n-t;break;case yh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,g=this._weightNext,_=(n-t)/(s-t),M=_*_,f=M*_,m=-h*f+2*h*M-h*_,S=(1+h)*f+(-1.5-2*h)*M+(-.5+h)*_+1,E=(-1-g)*f+(1.5+g)*M+.5*_,y=g*f-g*M;for(let I=0;I!==a;++I)r[I]=m*o[d+I]+S*o[c+I]+E*o[l+I]+y*o[p+I];return r}},dl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(s-t),p=1-d;for(let h=0;h!==a;++h)r[h]=o[c+h]*p+o[l+h]*d;return r}},pl=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ml=class extends rs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this.settings||this.DefaultSettings_,p=d.inTangents,h=d.outTangents;if(!p||!h){let M=(n-t)/(s-t),f=1-M;for(let m=0;m!==a;++m)r[m]=o[c+m]*f+o[l+m]*M;return r}let g=a*2,_=e-1;for(let M=0;M!==a;++M){let f=o[c+M],m=o[l+M],S=_*g+M*2,E=h[S],y=h[S+1],I=e*g+M*2,N=p[I],k=p[I+1],v=(n-t)/(s-t),C,K,V,O,B;for(let q=0;q<8;q++){C=v*v,K=C*v,V=1-v,O=V*V,B=O*V;let H=B*t+3*O*v*E+3*V*C*N+K*s-n;if(Math.abs(H)<1e-10)break;let u=3*O*(E-t)+6*V*v*(N-E)+3*C*(s-N);if(Math.abs(u)<1e-10)break;v=v-H/u,v=Math.max(0,Math.min(1,v))}r[M]=B*f+3*O*v*y+3*V*C*k+K*m}return r}},Kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Mp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(s)l=!0;else{let p=a*n,h=p-n,g=p+n;for(let _=0;_!==n;++_){let M=t[p+_];if(M!==t[h+_]||M!==t[g+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let p=a*n,h=o*n;for(let g=0;g!==n;++g)t[h+g]=t[p+g]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=$a;var os=class extends Kn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=io;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};gl.prototype.ValueTypeName="color";var xl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};xl.prototype.ValueTypeName="number";var _l=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let d=c+a;c!==d;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Kn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=io;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends Kn{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="vector";var vl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,h=c.length;p<h;p+=2){let g=c[p],_=c[p+1];if(g.global&&(g.lastIndex=0),g.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ed=new vl,bl=class{constructor(e){this.manager=e!==void 0?e:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends cn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Co=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},mh=new Et,cf=new W,hf=new W,Ml=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cf.setFromMatrixPosition(e.matrixWorld),t.position.copy(cf),hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hf),t.updateMatrixWorld(),mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===dr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Na=new W,Ua=new Mn,vi=new W,Io=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Na,Ua,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(Na,Ua,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qi=new W,uf=new Ge,ff=new Ge,pn=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,uf,ff),t.subVectors(ff,uf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mh=class extends Ml{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=lo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Po=class extends wr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Sh=class extends Ml{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},Lo=class extends wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Do=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var cr=-90,hr=1,Sl=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(cr,hr,e,t);s.layers=this.layers,this.add(s);let r=new pn(cr,hr,e,t);r.layers=this.layers,this.add(r);let o=new pn(cr,hr,e,t);o.layers=this.layers,this.add(o);let a=new pn(cr,hr,e,t);a.layers=this.layers,this.add(a);let l=new pn(cr,hr,e,t);l.layers=this.layers,this.add(l);let c=new pn(cr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,d]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=M,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(p,h,g),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},wl=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var $h="\\[\\]\\.:\\/",em=new RegExp("["+$h+"]","g"),Yh="[^"+$h+"]",tm="[^"+$h.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",Yh),im=/(WCOD+)?/.source.replace("WCOD",tm),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),om=new RegExp("^"+nm+im+sm+rm+"$"),am=["material","materials","bones","map"],wh=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(em,"")}static parseTrackName(e){let t=om.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=wh;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);var df=new Et,No=class{constructor(e,t,n=0,s=1/0){this.ray=new Cs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):at("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(df),this}intersectObject(e,t=!0,n=[]){return Eh(e,this,n,t),n.sort(pf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Eh(e[s],this,n,t);return n.sort(pf),n}};function pf(i,e){return i.distance-e.distance}function Eh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Eh(r[o],e,t,!0)}}function Zh(i,e,t,n){let s=lm(n);switch(t){case Hh:return i*e;case Pl:return i*e/s.components*s.byteLength;case Ll:return i*e/s.components*s.byteLength;case Os:return i*e*2/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case Vh:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case Nl:return i*e*4/s.components*s.byteLength;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fl:case Bl:return Math.max(i,16)*Math.max(e,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(e,8)/2;case kl:case zl:case Vl:case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hl:case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lm(i){switch(i){case kn:case Oh:return{byteLength:1,components:1};case Tr:case Bh:case Ii:return{byteLength:2,components:1};case Cl:case Il:return{byteLength:2,components:4};case xi:case Rl:case ri:return{byteLength:4,components:1};case kh:case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function Sd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dm(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,p=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let d=l.array,p=l.updateRanges;if(i.bindBuffer(c,a),p.length===0)i.bufferSubData(c,0,d);else{p.sort((g,_)=>g.start-_.start);let h=0;for(let g=1;g<p.length;g++){let _=p[h],M=p[g];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++h,p[h]=M)}p.length=h+1;for(let g=0,_=p.length;g<_;g++){let M=p[g];i.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,Bm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,km=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,o0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,f0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float v = 0.5 / ( gv + gl );
		return v;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d0=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,I0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,X0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,j0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
void main () {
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Ig=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Pg=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,kg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,Xg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:_m,alphatest_pars_fragment:ym,aomap_fragment:vm,aomap_pars_fragment:bm,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Em,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Fm,common:Om,cube_uv_reflection_fragment:Bm,defaultnormal_vertex:km,displacementmap_pars_vertex:zm,displacementmap_vertex:Hm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Gm,colorspace_fragment:Wm,colorspace_pars_fragment:Xm,envmap_fragment:qm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Ym,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:o0,envmap_vertex:Jm,fog_vertex:Km,fog_pars_vertex:jm,fog_fragment:Qm,fog_pars_fragment:e0,gradientmap_pars_fragment:t0,lightmap_pars_fragment:n0,lights_lambert_fragment:i0,lights_lambert_pars_fragment:s0,lights_pars_begin:r0,lights_toon_fragment:a0,lights_toon_pars_fragment:l0,lights_phong_fragment:c0,lights_phong_pars_fragment:h0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:d0,lights_fragment_maps:p0,lights_fragment_end:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:y0,map_fragment:v0,map_pars_fragment:b0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:E0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:I0,normal_fragment_begin:P0,normal_fragment_maps:L0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:z0,opaque_fragment:H0,packing:V0,premultiplied_alpha_fragment:G0,project_vertex:W0,dithering_fragment:X0,dithering_pars_fragment:q0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:K0,shadowmask_pars_fragment:j0,skinbase_vertex:Q0,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:xg,cube_frag:_g,depth_vert:yg,depth_frag:vg,distance_vert:bg,distance_frag:Mg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Eg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Ig,meshmatcap_vert:Pg,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Ng,meshphong_vert:Ug,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:kg,meshtoon_frag:zg,points_vert:Hg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Wg,sprite_vert:Xg,sprite_frag:qg},We={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Li={basic:{uniforms:In([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:In([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:In([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:In([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:In([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new ot(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:In([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:In([We.points,We.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:In([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:In([We.common,We.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:In([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:In([We.sprite,We.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:In([We.common,We.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:In([We.lights,We.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Li.physical={uniforms:In([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var mc={r:0,b:0,g:0},ks=new xn,$g=new Et;function Yg(i,e,t,n,s,r){let o=new ot(0),a=s===!0?0:1,l,c,d=null,p=0,h=null;function g(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let y=S.backgroundBlurriness>0;E=e.get(E,y)}return E}function _(S){let E=!1,y=g(S);y===null?f(o,a):y&&y.isColor&&(f(y,1),E=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,E){let y=g(E);y&&(y.isCubeTexture||y.mapping===Fo)?(c===void 0&&(c=new St(new hn(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Bs(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,N,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),ks.copy(E.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(ks)),c.material.toneMapped=Ut.getTransfer(y.colorSpace)!==zt,(d!==y||p!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new St(new on(2,2),new Un({name:"BackgroundMaterial",uniforms:Bs(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(y.colorSpace)!==zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,p=y.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,E){S.getRGB(mc,qh(i)),t.buffers.color.setClear(mc.r,mc.g,mc.b,E,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,E=1){o.set(S),a=E,f(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,f(o,a)},render:_,addToRenderList:M,dispose:m}}function Zg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(V,O,B,q,Z){let H=!1,u=p(V,q,B,O);r!==u&&(r=u,c(r.object)),H=g(V,q,B,Z),H&&_(V,q,B,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,y(V,O,B,q),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function d(V){return i.deleteVertexArray(V)}function p(V,O,B,q){let Z=q.wireframe===!0,H=n[O.id];H===void 0&&(H={},n[O.id]=H);let u=V.isInstancedMesh===!0?V.id:0,x=H[u];x===void 0&&(x={},H[u]=x);let T=x[B.id];T===void 0&&(T={},x[B.id]=T);let ee=T[Z];return ee===void 0&&(ee=h(l()),T[Z]=ee),ee}function h(V){let O=[],B=[],q=[];for(let Z=0;Z<t;Z++)O[Z]=0,B[Z]=0,q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:B,attributeDivisors:q,object:V,attributes:{},index:null}}function g(V,O,B,q){let Z=r.attributes,H=O.attributes,u=0,x=B.getAttributes();for(let T in x)if(x[T].location>=0){let ge=Z[T],Se=H[T];if(Se===void 0&&(T==="instanceMatrix"&&V.instanceMatrix&&(Se=V.instanceMatrix),T==="instanceColor"&&V.instanceColor&&(Se=V.instanceColor)),ge===void 0||ge.attribute!==Se||Se&&ge.data!==Se.data)return!0;u++}return r.attributesNum!==u||r.index!==q}function _(V,O,B,q){let Z={},H=O.attributes,u=0,x=B.getAttributes();for(let T in x)if(x[T].location>=0){let ge=H[T];ge===void 0&&(T==="instanceMatrix"&&V.instanceMatrix&&(ge=V.instanceMatrix),T==="instanceColor"&&V.instanceColor&&(ge=V.instanceColor));let Se={};Se.attribute=ge,ge&&ge.data&&(Se.data=ge.data),Z[T]=Se,u++}r.attributes=Z,r.attributesNum=u,r.index=q}function M(){let V=r.newAttributes;for(let O=0,B=V.length;O<B;O++)V[O]=0}function f(V){m(V,0)}function m(V,O){let B=r.newAttributes,q=r.enabledAttributes,Z=r.attributeDivisors;B[V]=1,q[V]===0&&(i.enableVertexAttribArray(V),q[V]=1),Z[V]!==O&&(i.vertexAttribDivisor(V,O),Z[V]=O)}function S(){let V=r.newAttributes,O=r.enabledAttributes;for(let B=0,q=O.length;B<q;B++)O[B]!==V[B]&&(i.disableVertexAttribArray(B),O[B]=0)}function E(V,O,B,q,Z,H,u){u===!0?i.vertexAttribIPointer(V,O,B,Z,H):i.vertexAttribPointer(V,O,B,q,Z,H)}function y(V,O,B,q){M();let Z=q.attributes,H=B.getAttributes(),u=O.defaultAttributeValues;for(let x in H){let T=H[x];if(T.location>=0){let ee=Z[x];if(ee===void 0&&(x==="instanceMatrix"&&V.instanceMatrix&&(ee=V.instanceMatrix),x==="instanceColor"&&V.instanceColor&&(ee=V.instanceColor)),ee!==void 0){let ge=ee.normalized,Se=ee.itemSize,Ie=e.get(ee);if(Ie===void 0)continue;let Ye=Ie.buffer,ct=Ie.type,ye=Ie.bytesPerElement,Te=ct===i.INT||ct===i.UNSIGNED_INT||ee.gpuType===Rl;if(ee.isInterleavedBufferAttribute){let Ce=ee.data,le=Ce.stride,et=ee.offset;if(Ce.isInstancedInterleavedBuffer){for(let Qe=0;Qe<T.locationSize;Qe++)m(T.location+Qe,Ce.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let Qe=0;Qe<T.locationSize;Qe++)f(T.location+Qe);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let Qe=0;Qe<T.locationSize;Qe++)E(T.location+Qe,Se/T.locationSize,ct,ge,le*ye,(et+Se/T.locationSize*Qe)*ye,Te)}else{if(ee.isInstancedBufferAttribute){for(let Ce=0;Ce<T.locationSize;Ce++)m(T.location+Ce,ee.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ce=0;Ce<T.locationSize;Ce++)f(T.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let Ce=0;Ce<T.locationSize;Ce++)E(T.location+Ce,Se/T.locationSize,ct,ge,Se*ye,Se/T.locationSize*Ce*ye,Te)}}else if(u!==void 0){let ge=u[x];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(T.location,ge);break;case 3:i.vertexAttrib3fv(T.location,ge);break;case 4:i.vertexAttrib4fv(T.location,ge);break;default:i.vertexAttrib1fv(T.location,ge)}}}}S()}function I(){C();for(let V in n){let O=n[V];for(let B in O){let q=O[B];for(let Z in q){let H=q[Z];for(let u in H)d(H[u].object),delete H[u];delete q[Z]}}delete n[V]}}function N(V){if(n[V.id]===void 0)return;let O=n[V.id];for(let B in O){let q=O[B];for(let Z in q){let H=q[Z];for(let u in H)d(H[u].object),delete H[u];delete q[Z]}}delete n[V.id]}function k(V){for(let O in n){let B=n[O];for(let q in B){let Z=B[q];if(Z[V.id]===void 0)continue;let H=Z[V.id];for(let u in H)d(H[u].object),delete H[u];delete Z[V.id]}}}function v(V){for(let O in n){let B=n[O],q=V.isInstancedMesh===!0?V.id:0,Z=B[q];if(Z!==void 0){for(let H in Z){let u=Z[H];for(let x in u)d(u[x].object),delete u[x];delete Z[H]}delete B[q],Object.keys(B).length===0&&delete n[O]}}}function C(){K(),o=!0,r!==s&&(r=s,c(r.object))}function K(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:K,dispose:I,releaseStatesOfGeometry:N,releaseStatesOfObject:v,releaseStatesOfProgram:k,initAttributes:M,enableAttribute:f,disableUnusedAttributes:S}}function Jg(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,p){p!==0&&(i.drawArraysInstanced(n,c,d,p),t.update(d,n,p))}function a(c,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];t.update(g,n,1)}function l(c,d,p,h){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<c.length;_++)o(c[_],d[_],h[_]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,p);let _=0;for(let M=0;M<p;M++)_+=d[M]*h[M];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Kg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let k=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==oi&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){let v=k===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==kn&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==ri&&!v)}function l(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(lt("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),N=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,maxSamples:I,samples:N}}function jg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bi,a=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let g=p.length!==0||h||n!==0||s;return s=h,n=p.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){t=d(p,h,0)},this.setState=function(p,h,g){let _=p.clippingPlanes,M=p.clipIntersection,f=p.clipShadows,m=i.get(p);if(!s||_===null||_.length===0||r&&!f)r?d(null):c();else{let S=r?0:n,E=S*4,y=m.clippingState||null;l.value=y,y=d(_,h,E,g);for(let I=0;I!==E;++I)y[I]=t[I];m.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(p,h,g,_){let M=p!==null?p.length:0,f=null;if(M!==0){if(f=l.value,_!==!0||f===null){let m=g+M*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,y=g;E!==M;++E,y+=4)o.copy(p[E]).applyMatrix4(S,a),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,f}}var us=4,td=[.125,.215,.35,.446,.526,.582],Hs=20,Qg=256,Vo=new Do,nd=new ot,Jh=null,Kh=0,jh=0,Qh=!1,e1=new W,xc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=e1}=r;Jh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Jh,Kh,jh),this._renderer.xr.enabled=Qh,e.scissorTest=!1,Rr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jh=this._renderer.getRenderTarget(),Kh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bn,minFilter:bn,generateMipmaps:!1,type:Ii,format:oi,colorSpace:As,depthBuffer:!1},s=id(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=id(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=t1(r)),this._blurMaterial=i1(r,e,t),this._ggxMaterial=n1(r,e,t)}return s}_compileMaterial(e){let t=new St(new Bt,e);this._renderer.compile(t,Vo)}_sceneToCubeUV(e,t,n,s,r){let l=new pn(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,g=p.toneMapping;p.getClearColor(nd),p.toneMapping=gi,p.autoClear=!1,p.state.buffers.depth.getReversed()&&(p.setRenderTarget(s),p.clearDepth(),p.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new St(new hn,new en({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1})));let M=this._backgroundBox,f=M.material,m=!1,S=e.background;S?S.isColor&&(f.color.copy(S),e.background=null,m=!0):(f.color.copy(nd),m=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[E],r.y,r.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[E]));let I=this._cubeSize;Rr(s,y*I,E>2?I:0,I,I),p.setRenderTarget(s),m&&p.render(M,l),p.render(e,l)}p.toneMapping=g,p.autoClear=h,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ls||e.mapping===Fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Rr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Vo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),p=Math.sqrt(c*c-d*d),h=0+c*1.25,g=p*h,{_lodMax:_}=this,M=this._sizeLods[n],f=3*M*(n>_-us?n-_+us:0),m=4*(this._cubeSize-M);l.envMap.value=e.texture,l.roughness.value=g,l.mipInt.value=_-t,Rr(r,f,m,3*M,2*M),s.setRenderTarget(r),s.render(a,Vo),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=_-n,Rr(e,f,m,3*M,2*M),s.setRenderTarget(e),s.render(a,Vo)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&at("blur direction must be either latitudinal or longitudinal!");let d=3,p=this._lodMeshes[s];p.material=c;let h=c.uniforms,g=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Hs-1),M=r/_,f=isFinite(r)?1+Math.floor(d*M):Hs;f>Hs&&lt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Hs}`);let m=[],S=0;for(let k=0;k<Hs;++k){let v=k/M,C=Math.exp(-v*v/2);m.push(C),k===0?S+=C:k<f&&(S+=2*C)}for(let k=0;k<m.length;k++)m[k]=m[k]/S;h.envMap.value=e.texture,h.samples.value=f,h.weights.value=m,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:E}=this;h.dTheta.value=_,h.mipInt.value=E-n;let y=this._sizeLods[s],I=3*y*(s>E-us?s-E+us:0),N=4*(this._cubeSize-y);Rr(t,I,N,3*y,2*y),l.setRenderTarget(t),l.render(p,Vo)}};function t1(i){let e=[],t=[],n=[],s=i,r=i-us+1+td.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-us?l=td[o-i+us-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),d=-c,p=1+c,h=[d,d,p,d,p,p,d,d,p,p,d,p],g=6,_=6,M=3,f=2,m=1,S=new Float32Array(M*_*g),E=new Float32Array(f*_*g),y=new Float32Array(m*_*g);for(let N=0;N<g;N++){let k=N%3*2/3-1,v=N>2?0:-1,C=[k,v,0,k+2/3,v,0,k+2/3,v+1,0,k,v,0,k+2/3,v+1,0,k,v+1,0];S.set(C,M*_*N),E.set(h,f*_*N);let K=[N,N,N,N,N,N];y.set(K,m*_*N)}let I=new Bt;I.setAttribute("position",new Yt(S,M)),I.setAttribute("uv",new Yt(E,f)),I.setAttribute("faceIndex",new Yt(y,m)),n.push(new St(I,null)),s>us&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function id(i,e,t){let n=new Jn(i,e,t);return n.texture.mapping=Fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function n1(i,e,t){return new Un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Qg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:vc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function i1(i,e,t){let n=new Float32Array(Hs),s=new W(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Hs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function sd(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function rd(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function vc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var _c=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hn(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ci});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===cs&&(t.minFilter=bn),new Sl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function s1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,g=!1){return h==null?null:g?o(h):r(h)}function r(h){if(h&&h.isTexture){let g=h.mapping;if(g===El||g===Tl)if(e.has(h)){let _=e.get(h).texture;return a(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let M=new _c(_.height);return M.fromEquirectangularTexture(i,h),e.set(h,M),h.addEventListener("dispose",c),a(M.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture){let g=h.mapping,_=g===El||g===Tl,M=g===ls||g===Fs;if(_||M){let f=t.get(h),m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new xc(i)),f=_?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{let S=h.image;return _&&S&&S.height>0||M&&S&&l(S)?(n===null&&(n=new xc(i)),f=_?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",d),f.texture):null}}}return h}function a(h,g){return g===El?h.mapping=ls:g===Tl&&(h.mapping=Fs),h}function l(h){let g=0,_=6;for(let M=0;M<_;M++)h[M]!==void 0&&g++;return g===_}function c(h){let g=h.target;g.removeEventListener("dispose",c);let _=e.get(g);_!==void 0&&(e.delete(g),_.dispose())}function d(h){let g=h.target;g.removeEventListener("dispose",d);let _=t.get(g);_!==void 0&&(t.delete(g),_.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function r1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ao("WebGLRenderer: "+n+" extension not supported."),s}}}function o1(i,e,t,n){let s={},r=new WeakMap;function o(p){let h=p.target;h.index!==null&&e.remove(h.index);for(let _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete s[h.id];let g=r.get(h);g&&(e.remove(g),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(p,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function l(p){let h=p.attributes;for(let g in h)e.update(h[g],i.ARRAY_BUFFER)}function c(p){let h=[],g=p.index,_=p.attributes.position,M=0;if(_===void 0)return;if(g!==null){let S=g.array;M=g.version;for(let E=0,y=S.length;E<y;E+=3){let I=S[E+0],N=S[E+1],k=S[E+2];h.push(I,N,N,k,k,I)}}else{let S=_.array;M=_.version;for(let E=0,y=S.length/3-1;E<y;E+=3){let I=E+0,N=E+1,k=E+2;h.push(I,N,N,k,k,I)}}let f=new(_.count>=65535?po:fo)(h,1);f.version=M;let m=r.get(p);m&&e.remove(m),r.set(p,f)}function d(p){let h=r.get(p);if(h){let g=p.index;g!==null&&h.version<g.version&&c(p)}else c(p);return r.get(p)}return{get:a,update:l,getWireframeAttribute:d}}function a1(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,g){i.drawElements(n,g,r,h*o),t.update(g,n,1)}function c(h,g,_){_!==0&&(i.drawElementsInstanced(n,g,r,h*o,_),t.update(g,n,_))}function d(h,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,h,0,_);let f=0;for(let m=0;m<_;m++)f+=g[m];t.update(f,n,1)}function p(h,g,_,M){if(_===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<h.length;m++)c(h[m]/o,g[m],M[m]);else{f.multiDrawElementsInstancedWEBGL(n,g,0,r,h,0,M,0,_);let m=0;for(let S=0;S<_;S++)m+=g[S]*M[S];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function l1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function c1(i,e,t){let n=new WeakMap,s=new sn;function r(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=d!==void 0?d.length:0,h=n.get(a);if(h===void 0||h.count!==p){let C=function(){k.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],E=0;g===!0&&(E=1),_===!0&&(E=2),M===!0&&(E=3);let y=a.attributes.position.count*E,I=1;y>e.maxTextureSize&&(I=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let N=new Float32Array(y*I*4*p),k=new co(N,y,I,p);k.type=ri,k.needsUpdate=!0;let v=E*4;for(let K=0;K<p;K++){let V=f[K],O=m[K],B=S[K],q=y*I*4*K;for(let Z=0;Z<V.count;Z++){let H=Z*v;g===!0&&(s.fromBufferAttribute(V,Z),N[q+H+0]=s.x,N[q+H+1]=s.y,N[q+H+2]=s.z,N[q+H+3]=0),_===!0&&(s.fromBufferAttribute(O,Z),N[q+H+4]=s.x,N[q+H+5]=s.y,N[q+H+6]=s.z,N[q+H+7]=0),M===!0&&(s.fromBufferAttribute(B,Z),N[q+H+8]=s.x,N[q+H+9]=s.y,N[q+H+10]=s.z,N[q+H+11]=B.itemSize===4?s.w:1)}}h={count:p,texture:k,size:new Ge(y,I)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function h1(i,e,t,n,s){let r=new WeakMap;function o(c){let d=s.render.frame,p=c.geometry,h=e.get(c,p);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return h}function a(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var u1={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Uo]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function f1(i,e,t,n,s){let r=new Jn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new Jn(e,t,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),a=new Bt;a.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new pt([0,2,0,0,2,0],2));let l=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new St(a,l),d=new Do(-1,1,1,-1,0,1),p=null,h=null,g=!1,_,M=null,f=[],m=!1;this.setSize=function(S,E){r.setSize(S,E),o.setSize(S,E);for(let y=0;y<f.length;y++){let I=f[y];I.setSize&&I.setSize(S,E)}},this.setEffects=function(S){f=S,m=f.length>0&&f[0].isRenderPass===!0;let E=r.width,y=r.height;for(let I=0;I<f.length;I++){let N=f[I];N.setSize&&N.setSize(E,y)}},this.begin=function(S,E){if(g||S.toneMapping===gi&&f.length===0)return!1;if(M=E,E!==null){let y=E.width,I=E.height;(r.width!==y||r.height!==I)&&this.setSize(y,I)}return m===!1&&S.setRenderTarget(r),_=S.toneMapping,S.toneMapping=gi,!0},this.hasRenderPass=function(){return m},this.end=function(S,E){S.toneMapping=_,g=!0;let y=r,I=o;for(let N=0;N<f.length;N++){let k=f[N];if(k.enabled!==!1&&(k.render(S,I,y,E),k.needsSwap!==!1)){let v=y;y=I,I=v}}if(p!==S.outputColorSpace||h!==S.toneMapping){p=S.outputColorSpace,h=S.toneMapping,l.defines={},Ut.getTransfer(p)===zt&&(l.defines.SRGB_TRANSFER="");let N=u1[h];N&&(l.defines[N]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,S.setRenderTarget(M),S.render(c,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var wd=new Nn,nu=new ss(1,1),Ed=new co,Td=new Ka,Ad=new yo,od=[],ad=[],ld=new Float32Array(16),cd=new Float32Array(9),hd=new Float32Array(4);function Ir(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=od[s];if(r===void 0&&(r=new Float32Array(s),od[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bc(i,e){let t=ad[e];t===void 0&&(t=new Int32Array(e),ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function d1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;hd.set(n),i.uniformMatrix2fv(this.addr,!1,hd),fn(t,n)}}function _1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;cd.set(n),i.uniformMatrix3fv(this.addr,!1,cd),fn(t,n)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;ld.set(n),i.uniformMatrix4fv(this.addr,!1,ld),fn(t,n)}}function v1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function w1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function R1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nu.compareFunction=t.isReversedDepthBuffer()?pc:dc,r=nu):r=wd,t.setTexture2D(e||r,s)}function C1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Td,s)}function I1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ad,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ed,s)}function L1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return v1;case 35667:case 35671:return b1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return E1;case 36295:return T1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}function D1(i,e){i.uniform1fv(this.addr,e)}function N1(i,e){let t=Ir(e,this.size,2);i.uniform2fv(this.addr,t)}function U1(i,e){let t=Ir(e,this.size,3);i.uniform3fv(this.addr,t)}function F1(i,e){let t=Ir(e,this.size,4);i.uniform4fv(this.addr,t)}function O1(i,e){let t=Ir(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function B1(i,e){let t=Ir(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function k1(i,e){let t=Ir(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z1(i,e){i.uniform1iv(this.addr,e)}function H1(i,e){i.uniform2iv(this.addr,e)}function V1(i,e){i.uniform3iv(this.addr,e)}function G1(i,e){i.uniform4iv(this.addr,e)}function W1(i,e){i.uniform1uiv(this.addr,e)}function X1(i,e){i.uniform2uiv(this.addr,e)}function q1(i,e){i.uniform3uiv(this.addr,e)}function $1(i,e){i.uniform4uiv(this.addr,e)}function Y1(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=nu:o=wd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Z1(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Td,r[o])}function J1(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ad,r[o])}function K1(i,e,t){let n=this.cache,s=e.length,r=bc(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ed,r[o])}function j1(i){switch(i){case 5126:return D1;case 35664:return N1;case 35665:return U1;case 35666:return F1;case 35674:return O1;case 35675:return B1;case 35676:return k1;case 5124:case 35670:return z1;case 35667:case 35671:return H1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return K1}}var iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=L1(t.type)}},su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j1(t.type)}},ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;function ud(i,e){i.seq.push(e),i.map[e.id]=e}function Q1(i,e,t){let n=i.name,s=n.length;for(eu.lastIndex=0;;){let r=eu.exec(n),o=eu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ud(t,c===void 0?new iu(a,i,e):new su(a,i,e));break}else{let p=t.map[a];p===void 0&&(p=new ru(a),ud(t,p)),t=p}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Q1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function fd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ex=37297,tx=0;function nx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dd=new yt;function ix(i){Ut._getMatrix(dd,Ut.workingColorSpace,i);let e=`mat3( ${dd.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case so:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+nx(i.getShaderSource(e),a)}else return r}function sx(i,e){let t=ix(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var rx={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Uo]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Dh]:"Custom"};function ox(i,e){let t=rx[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new W;function ax(){Ut.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function cx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Wo(i){return i!==""}function md(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(ux,dx)}var fx=new Map;function dx(i,e){let t=Tt[e];if(t===void 0){let n=fx.get(e);if(n!==void 0)t=Tt[n],lt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ou(t)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(i){return i.replace(px,mx)}function mx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var gx={[Ns]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function xx(i){return gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[ls]:"ENVMAP_TYPE_CUBE",[Fs]:"ENVMAP_TYPE_CUBE",[Fo]:"ENVMAP_TYPE_CUBE_UV"};function yx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":_x[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var vx={[Fs]:"ENVMAP_MODE_REFRACTION"};function bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[Ch]:"ENVMAP_BLENDING_MULTIPLY",[Ff]:"ENVMAP_BLENDING_MIX",[Of]:"ENVMAP_BLENDING_ADD"};function Sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[i.combine]||"ENVMAP_BLENDING_NONE"}function wx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ex(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xx(t),c=yx(t),d=bx(t),p=Sx(t),h=wx(t),g=lx(t),_=cx(r),M=s.createProgram(),f,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Wo).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Wo).join(`
`),m.length>0&&(m+=`
`)):(f=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),m=[_d(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+p:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==gi?ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,sx("linearToOutputTexel",t.outputColorSpace),ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),o=ou(o),o=md(o,t),o=gd(o,t),a=ou(a),a=md(a,t),a=gd(a,t),o=xd(o),a=xd(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=S+f+o,y=S+m+a,I=fd(s,s.VERTEX_SHADER,E),N=fd(s,s.FRAGMENT_SHADER,y);s.attachShader(M,I),s.attachShader(M,N),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function k(V){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(M)||"",B=s.getShaderInfoLog(I)||"",q=s.getShaderInfoLog(N)||"",Z=O.trim(),H=B.trim(),u=q.trim(),x=!0,T=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(x=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,I,N);else{let ee=pd(s,I,"vertex"),ge=pd(s,N,"fragment");at("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+Z+`
`+ee+`
`+ge)}else Z!==""?lt("WebGLProgram: Program Info Log:",Z):(H===""||u==="")&&(T=!1);T&&(V.diagnostics={runnable:x,programLog:Z,vertexShader:{log:H,prefix:f},fragmentShader:{log:u,prefix:m}})}s.deleteShader(I),s.deleteShader(N),v=new Cr(s,M),C=hx(s,M)}let v;this.getUniforms=function(){return v===void 0&&k(this),v};let C;this.getAttributes=function(){return C===void 0&&k(this),C};let K=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=s.getProgramParameter(M,ex)),K},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tx++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=N,this}var Tx=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lu(e),t.set(e,n)),n}},lu=class{constructor(e){this.id=Tx++,this.code=e,this.usedTimes=0}};function Ax(i,e,t,n,s,r){let o=new gr,a=new au,l=new Set,c=[],d=new Map,p=n.logarithmicDepthBuffer,h=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return l.add(v),v===0?"uv":`uv${v}`}function M(v,C,K,V,O){let B=V.fog,q=O.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?V.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,u=e.get(v.envMap||Z,H),x=u&&u.mapping===Fo?u.image.height:null,T=g[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&lt("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));let ee=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=ee!==void 0?ee.length:0,Se=0;q.morphAttributes.position!==void 0&&(Se=1),q.morphAttributes.normal!==void 0&&(Se=2),q.morphAttributes.color!==void 0&&(Se=3);let Ie,Ye,ct,ye;if(T){let it=Li[T];Ie=it.vertexShader,Ye=it.fragmentShader}else Ie=v.vertexShader,Ye=v.fragmentShader,a.update(v),ct=a.getVertexShaderID(v),ye=a.getFragmentShaderID(v);let Te=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),le=O.isInstancedMesh===!0,et=O.isBatchedMesh===!0,Qe=!!v.map,Ft=!!v.matcap,tt=!!u,bt=!!v.aoMap,rt=!!v.lightMap,He=!!v.bumpMap,Nt=!!v.normalMap,$=!!v.displacementMap,Ee=!!v.emissiveMap,Pe=!!v.metalnessMap,Pt=!!v.roughnessMap,Xe=v.anisotropy>0,F=v.clearcoat>0,w=v.dispersion>0,b=v.iridescence>0,A=v.sheen>0,D=v.transmission>0,U=Xe&&!!v.anisotropyMap,z=F&&!!v.clearcoatMap,G=F&&!!v.clearcoatNormalMap,ne=F&&!!v.clearcoatRoughnessMap,ce=b&&!!v.iridescenceMap,X=b&&!!v.iridescenceThicknessMap,ie=A&&!!v.sheenColorMap,xe=A&&!!v.sheenRoughnessMap,ve=!!v.specularMap,P=!!v.specularColorMap,j=!!v.specularIntensityMap,L=D&&!!v.transmissionMap,oe=D&&!!v.thicknessMap,ae=!!v.gradientMap,be=!!v.alphaMap,fe=v.alphaTest>0,re=!!v.alphaHash,Fe=!!v.extensions,Ze=gi;v.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let ht={shaderID:T,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:Ye,defines:v.defines,customVertexShaderID:ct,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:et,batchingColor:et&&O._colorsTexture!==null,instancing:le,instancingColor:le&&O.instanceColor!==null,instancingMorph:le&&O.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:As,alphaToCoverage:!!v.alphaToCoverage,map:Qe,matcap:Ft,envMap:tt,envMapMode:tt&&u.mapping,envMapCubeUVHeight:x,aoMap:bt,lightMap:rt,bumpMap:He,normalMap:Nt,displacementMap:$,emissiveMap:Ee,normalMapObjectSpace:Nt&&v.normalMapType===zf,normalMapTangentSpace:Nt&&v.normalMapType===Gh,metalnessMap:Pe,roughnessMap:Pt,anisotropy:Xe,anisotropyMap:U,clearcoat:F,clearcoatMap:z,clearcoatNormalMap:G,clearcoatRoughnessMap:ne,dispersion:w,iridescence:b,iridescenceMap:ce,iridescenceThicknessMap:X,sheen:A,sheenColorMap:ie,sheenRoughnessMap:xe,specularMap:ve,specularColorMap:P,specularIntensityMap:j,transmission:D,transmissionMap:L,thicknessMap:oe,gradientMap:ae,opaque:v.transparent===!1&&v.blending===Es&&v.alphaToCoverage===!1,alphaMap:be,alphaTest:fe,alphaHash:re,combine:v.combine,mapUv:Qe&&_(v.map.channel),aoMapUv:bt&&_(v.aoMap.channel),lightMapUv:rt&&_(v.lightMap.channel),bumpMapUv:He&&_(v.bumpMap.channel),normalMapUv:Nt&&_(v.normalMap.channel),displacementMapUv:$&&_(v.displacementMap.channel),emissiveMapUv:Ee&&_(v.emissiveMap.channel),metalnessMapUv:Pe&&_(v.metalnessMap.channel),roughnessMapUv:Pt&&_(v.roughnessMap.channel),anisotropyMapUv:U&&_(v.anisotropyMap.channel),clearcoatMapUv:z&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:G&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:X&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(v.sheenRoughnessMap.channel),specularMapUv:ve&&_(v.specularMap.channel),specularColorMapUv:P&&_(v.specularColorMap.channel),specularIntensityMapUv:j&&_(v.specularIntensityMap.channel),transmissionMapUv:L&&_(v.transmissionMap.channel),thicknessMapUv:oe&&_(v.thicknessMap.channel),alphaMapUv:be&&_(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Nt||Xe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(Qe||be),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&Nt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ce,skinning:O.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Se,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&K.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Qe&&v.map.isVideoTexture===!0&&Ut.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:Ee&&v.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Jt,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Fe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&v.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ht.vertexUv1s=l.has(1),ht.vertexUv2s=l.has(2),ht.vertexUv3s=l.has(3),l.clear(),ht}function f(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let K in v.defines)C.push(K),C.push(v.defines[K]);return v.isRawShaderMaterial===!1&&(m(C,v),S(C,v),C.push(i.outputColorSpace)),C.push(v.customProgramCacheKey),C.join()}function m(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapCubeUVHeight),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.morphAttributeCount),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbes),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function S(v,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),v.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),v.push(o.mask)}function E(v){let C=g[v.type],K;if(C){let V=Li[C];K=Qf.clone(V.uniforms)}else K=v.uniforms;return K}function y(v,C){let K=d.get(C);return K!==void 0?++K.usedTimes:(K=new Ex(i,C,v,s),c.push(K),d.set(C,K)),K}function I(v){if(--v.usedTimes===0){let C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function N(v){a.remove(v)}function k(){a.dispose()}return{getParameters:M,getProgramCacheKey:f,getUniforms:E,acquireProgram:y,releaseProgram:I,releaseShaderCache:N,programs:c,dispose:k}}function Rx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let g=0;return h.isInstancedMesh&&(g+=2),h.isSkinnedMesh&&(g+=1),g}function a(h,g,_,M,f,m){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:g,material:_,materialVariant:o(h),groupOrder:M,renderOrder:h.renderOrder,z:f,group:m},i[e]=S):(S.id=h.id,S.object=h,S.geometry=g,S.material=_,S.materialVariant=o(h),S.groupOrder=M,S.renderOrder=h.renderOrder,S.z=f,S.group=m),e++,S}function l(h,g,_,M,f,m){let S=a(h,g,_,M,f,m);_.transmission>0?n.push(S):_.transparent===!0?s.push(S):t.push(S)}function c(h,g,_,M,f,m){let S=a(h,g,_,M,f,m);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function d(h,g){t.length>1&&t.sort(h||Cx),n.length>1&&n.sort(g||yd),s.length>1&&s.sort(g||yd)}function p(){for(let h=e,g=i.length;h<g;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function Ix(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new vd,i.set(n,[o])):s>=r.length?(o=new vd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Px(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new ot};break;case"SpotLight":t={position:new W,direction:new W,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Lx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Dx=0;function Nx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ux(i){let e=new Px,t=Lx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new Et,o=new Et;function a(c){let d=0,p=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let g=0,_=0,M=0,f=0,m=0,S=0,E=0,y=0,I=0,N=0,k=0;c.sort(Nx);for(let C=0,K=c.length;C<K;C++){let V=c[C],O=V.color,B=V.intensity,q=V.distance,Z=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Os?Z=V.shadow.map.texture:Z=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)d+=O.r*B,p+=O.g*B,h+=O.b*B;else if(V.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(V.sh.coefficients[H],B);k++}else if(V.isDirectionalLight){let H=e.get(V);if(H.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let u=V.shadow,x=t.get(V);x.shadowIntensity=u.intensity,x.shadowBias=u.bias,x.shadowNormalBias=u.normalBias,x.shadowRadius=u.radius,x.shadowMapSize=u.mapSize,n.directionalShadow[g]=x,n.directionalShadowMap[g]=Z,n.directionalShadowMatrix[g]=V.shadow.matrix,S++}n.directional[g]=H,g++}else if(V.isSpotLight){let H=e.get(V);H.position.setFromMatrixPosition(V.matrixWorld),H.color.copy(O).multiplyScalar(B),H.distance=q,H.coneCos=Math.cos(V.angle),H.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),H.decay=V.decay,n.spot[M]=H;let u=V.shadow;if(V.map&&(n.spotLightMap[I]=V.map,I++,u.updateMatrices(V),V.castShadow&&N++),n.spotLightMatrix[M]=u.matrix,V.castShadow){let x=t.get(V);x.shadowIntensity=u.intensity,x.shadowBias=u.bias,x.shadowNormalBias=u.normalBias,x.shadowRadius=u.radius,x.shadowMapSize=u.mapSize,n.spotShadow[M]=x,n.spotShadowMap[M]=Z,y++}M++}else if(V.isRectAreaLight){let H=e.get(V);H.color.copy(O).multiplyScalar(B),H.halfWidth.set(V.width*.5,0,0),H.halfHeight.set(0,V.height*.5,0),n.rectArea[f]=H,f++}else if(V.isPointLight){let H=e.get(V);if(H.color.copy(V.color).multiplyScalar(V.intensity),H.distance=V.distance,H.decay=V.decay,V.castShadow){let u=V.shadow,x=t.get(V);x.shadowIntensity=u.intensity,x.shadowBias=u.bias,x.shadowNormalBias=u.normalBias,x.shadowRadius=u.radius,x.shadowMapSize=u.mapSize,x.shadowCameraNear=u.camera.near,x.shadowCameraFar=u.camera.far,n.pointShadow[_]=x,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=V.shadow.matrix,E++}n.point[_]=H,_++}else if(V.isHemisphereLight){let H=e.get(V);H.skyColor.copy(V.color).multiplyScalar(B),H.groundColor.copy(V.groundColor).multiplyScalar(B),n.hemi[m]=H,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=h;let v=n.hash;(v.directionalLength!==g||v.pointLength!==_||v.spotLength!==M||v.rectAreaLength!==f||v.hemiLength!==m||v.numDirectionalShadows!==S||v.numPointShadows!==E||v.numSpotShadows!==y||v.numSpotMaps!==I||v.numLightProbes!==k)&&(n.directional.length=g,n.spot.length=M,n.rectArea.length=f,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+I-N,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=k,v.directionalLength=g,v.pointLength=_,v.spotLength=M,v.rectAreaLength=f,v.hemiLength=m,v.numDirectionalShadows=S,v.numPointShadows=E,v.numSpotShadows=y,v.numSpotMaps=I,v.numLightProbes=k,n.version=Dx++)}function l(c,d){let p=0,h=0,g=0,_=0,M=0,f=d.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let E=c[m];if(E.isDirectionalLight){let y=n.directional[p];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),p++}else if(E.isSpotLight){let y=n.spot[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),g++}else if(E.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(f),o.identity(),r.copy(E.matrixWorld),r.premultiply(f),o.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(f),h++}else if(E.isHemisphereLight){let y=n.hemi[M];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(f),M++}}}return{setup:a,setupView:l,state:n}}function bd(i){let e=new Ux(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Fx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bd(i),e.set(s,[a])):r>=o.length?(a=new bd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],zx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Md=new Et,Go=new W,tu=new W;function Hx(i,e,t){let n=new vr,s=new Ge,r=new Ge,o=new sn,a=new hl,l=new ul,c={},d=t.maxTextureSize,p={[Vi]:Sn,[Sn]:Vi,[Jt]:Jt},h=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Ox,fragmentShader:Bx}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new Bt;_.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new St(_,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ns;let m=this.type;this.render=function(N,k,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||N.length===0)return;this.type===xf&&(lt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Ns);let C=i.getRenderTarget(),K=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ci),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=m!==this.type;B&&k.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(Z=>Z.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,Z=N.length;q<Z;q++){let H=N[q],u=H.shadow;if(u===void 0){lt("WebGLShadowMap:",H,"has no shadow.");continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;s.copy(u.mapSize);let x=u.getFrameExtents();s.multiply(x),r.copy(u.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/x.x),s.x=r.x*x.x,u.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/x.y),s.y=r.y*x.y,u.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(u.camera._reversedDepth=T,u.map===null||B===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===Er){if(H.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}u.map=new Jn(s.x,s.y,{format:Os,type:Ii,minFilter:bn,magFilter:bn,generateMipmaps:!1}),u.map.texture.name=H.name+".shadowMap",u.map.depthTexture=new ss(s.x,s.y,ri),u.map.depthTexture.name=H.name+".shadowMapDepth",u.map.depthTexture.format=wi,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=gn,u.map.depthTexture.magFilter=gn}else H.isPointLight?(u.map=new _c(s.x),u.map.depthTexture=new tl(s.x,xi)):(u.map=new Jn(s.x,s.y),u.map.depthTexture=new ss(s.x,s.y,xi)),u.map.depthTexture.name=H.name+".shadowMap",u.map.depthTexture.format=wi,this.type===Ns?(u.map.depthTexture.compareFunction=T?pc:dc,u.map.depthTexture.minFilter=bn,u.map.depthTexture.magFilter=bn):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=gn,u.map.depthTexture.magFilter=gn);u.camera.updateProjectionMatrix()}let ee=u.map.isWebGLCubeRenderTarget?6:1;for(let ge=0;ge<ee;ge++){if(u.map.isWebGLCubeRenderTarget)i.setRenderTarget(u.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(u.map),i.clear());let Se=u.getViewport(ge);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),O.viewport(o)}if(H.isPointLight){let Se=u.camera,Ie=u.matrix,Ye=H.distance||Se.far;Ye!==Se.far&&(Se.far=Ye,Se.updateProjectionMatrix()),Go.setFromMatrixPosition(H.matrixWorld),Se.position.copy(Go),tu.copy(Se.position),tu.add(kx[ge]),Se.up.copy(zx[ge]),Se.lookAt(tu),Se.updateMatrixWorld(),Ie.makeTranslation(-Go.x,-Go.y,-Go.z),Md.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Md,Se.coordinateSystem,Se.reversedDepth)}else u.updateMatrices(H);n=u.getFrustum(),y(k,v,u.camera,H,this.type)}u.isPointLightShadow!==!0&&this.type===Er&&S(u,v),u.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(C,K,V)};function S(N,k){let v=e.update(M);h.defines.VSM_SAMPLES!==N.blurSamples&&(h.defines.VSM_SAMPLES=N.blurSamples,g.defines.VSM_SAMPLES=N.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new Jn(s.x,s.y,{format:Os,type:Ii})),h.uniforms.shadow_pass.value=N.map.depthTexture,h.uniforms.resolution.value=N.mapSize,h.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(k,null,v,h,M,null),g.uniforms.shadow_pass.value=N.mapPass.texture,g.uniforms.resolution.value=N.mapSize,g.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(k,null,v,g,M,null)}function E(N,k,v,C){let K=null,V=v.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(V!==void 0)K=V;else if(K=v.isPointLight===!0?l:a,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let O=K.uuid,B=k.uuid,q=c[O];q===void 0&&(q={},c[O]=q);let Z=q[B];Z===void 0&&(Z=K.clone(),q[B]=Z,k.addEventListener("dispose",I)),K=Z}if(K.visible=k.visible,K.wireframe=k.wireframe,C===Er?K.side=k.shadowSide!==null?k.shadowSide:k.side:K.side=k.shadowSide!==null?k.shadowSide:p[k.side],K.alphaMap=k.alphaMap,K.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,K.map=k.map,K.clipShadows=k.clipShadows,K.clippingPlanes=k.clippingPlanes,K.clipIntersection=k.clipIntersection,K.displacementMap=k.displacementMap,K.displacementScale=k.displacementScale,K.displacementBias=k.displacementBias,K.wireframeLinewidth=k.wireframeLinewidth,K.linewidth=k.linewidth,v.isPointLight===!0&&K.isMeshDistanceMaterial===!0){let O=i.properties.get(K);O.light=v}return K}function y(N,k,v,C,K){if(N.visible===!1)return;if(N.layers.test(k.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&K===Er)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,N.matrixWorld);let B=e.update(N),q=N.material;if(Array.isArray(q)){let Z=B.groups;for(let H=0,u=Z.length;H<u;H++){let x=Z[H],T=q[x.materialIndex];if(T&&T.visible){let ee=E(N,T,C,K);N.onBeforeShadow(i,N,k,v,B,ee,x),i.renderBufferDirect(v,null,B,ee,N,x),N.onAfterShadow(i,N,k,v,B,ee,x)}}}else if(q.visible){let Z=E(N,q,C,K);N.onBeforeShadow(i,N,k,v,B,Z,null),i.renderBufferDirect(v,null,B,Z,N,null),N.onAfterShadow(i,N,k,v,B,Z,null)}}let O=N.children;for(let B=0,q=O.length;B<q;B++)y(O[B],k,v,C,K)}function I(N){N.target.removeEventListener("dispose",I);for(let v in c){let C=c[v],K=N.target.uuid;K in C&&(C[K].dispose(),delete C[K])}}}function Vx(i,e){function t(){let L=!1,oe=new sn,ae=null,be=new sn(0,0,0,0);return{setMask:function(fe){ae!==fe&&!L&&(i.colorMask(fe,fe,fe,fe),ae=fe)},setLocked:function(fe){L=fe},setClear:function(fe,re,Fe,Ze,ht){ht===!0&&(fe*=Ze,re*=Ze,Fe*=Ze),oe.set(fe,re,Fe,Ze),be.equals(oe)===!1&&(i.clearColor(fe,re,Fe,Ze),be.copy(oe))},reset:function(){L=!1,ae=null,be.set(-1,0,0,0)}}}function n(){let L=!1,oe=!1,ae=null,be=null,fe=null;return{setReversed:function(re){if(oe!==re){let Fe=e.get("EXT_clip_control");re?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),oe=re;let Ze=fe;fe=null,this.setClear(Ze)}},getReversed:function(){return oe},setTest:function(re){re?Te(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(re){ae!==re&&!L&&(i.depthMask(re),ae=re)},setFunc:function(re){if(oe&&(re=Jf[re]),be!==re){switch(re){case ka:i.depthFunc(i.NEVER);break;case za:i.depthFunc(i.ALWAYS);break;case Ha:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Wa:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=re}},setLocked:function(re){L=re},setClear:function(re){fe!==re&&(fe=re,oe&&(re=1-re),i.clearDepth(re))},reset:function(){L=!1,ae=null,be=null,fe=null,oe=!1}}}function s(){let L=!1,oe=null,ae=null,be=null,fe=null,re=null,Fe=null,Ze=null,ht=null;return{setTest:function(it){L||(it?Te(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(it){oe!==it&&!L&&(i.stencilMask(it),oe=it)},setFunc:function(it,Dt,Wt){(ae!==it||be!==Dt||fe!==Wt)&&(i.stencilFunc(it,Dt,Wt),ae=it,be=Dt,fe=Wt)},setOp:function(it,Dt,Wt){(re!==it||Fe!==Dt||Ze!==Wt)&&(i.stencilOp(it,Dt,Wt),re=it,Fe=Dt,Ze=Wt)},setLocked:function(it){L=it},setClear:function(it){ht!==it&&(i.clearStencil(it),ht=it)},reset:function(){L=!1,oe=null,ae=null,be=null,fe=null,re=null,Fe=null,Ze=null,ht=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,d={},p={},h=new WeakMap,g=[],_=null,M=!1,f=null,m=null,S=null,E=null,y=null,I=null,N=null,k=new ot(0,0,0),v=0,C=!1,K=null,V=null,O=null,B=null,q=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,u=0,x=i.getParameter(i.VERSION);x.indexOf("WebGL")!==-1?(u=parseFloat(/^WebGL (\d)/.exec(x)[1]),H=u>=1):x.indexOf("OpenGL ES")!==-1&&(u=parseFloat(/^OpenGL ES (\d)/.exec(x)[1]),H=u>=2);let T=null,ee={},ge=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Ie=new sn().fromArray(ge),Ye=new sn().fromArray(Se);function ct(L,oe,ae,be){let fe=new Uint8Array(4),re=i.createTexture();i.bindTexture(L,re),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<ae;Fe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(oe+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return re}let ye={};ye[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Te(i.DEPTH_TEST),o.setFunc(Ts),He(!1),Nt(Th),Te(i.CULL_FACE),bt(Ci);function Te(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function Ce(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function le(L,oe){return p[L]!==oe?(i.bindFramebuffer(L,oe),p[L]=oe,L===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=oe),L===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function et(L,oe){let ae=g,be=!1;if(L){ae=h.get(oe),ae===void 0&&(ae=[],h.set(oe,ae));let fe=L.textures;if(ae.length!==fe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Fe=fe.length;re<Fe;re++)ae[re]=i.COLOR_ATTACHMENT0+re;ae.length=fe.length,be=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,be=!0);be&&i.drawBuffers(ae)}function Qe(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let Ft={[ts]:i.FUNC_ADD,[yf]:i.FUNC_SUBTRACT,[vf]:i.FUNC_REVERSE_SUBTRACT};Ft[bf]=i.MIN,Ft[Mf]=i.MAX;let tt={[Sf]:i.ZERO,[wf]:i.ONE,[Ef]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[Pf]:i.SRC_ALPHA_SATURATE,[Cf]:i.DST_COLOR,[Af]:i.DST_ALPHA,[Tf]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[If]:i.ONE_MINUS_DST_COLOR,[Rf]:i.ONE_MINUS_DST_ALPHA,[Lf]:i.CONSTANT_COLOR,[Df]:i.ONE_MINUS_CONSTANT_COLOR,[Nf]:i.CONSTANT_ALPHA,[Uf]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(L,oe,ae,be,fe,re,Fe,Ze,ht,it){if(L===Ci){M===!0&&(Ce(i.BLEND),M=!1);return}if(M===!1&&(Te(i.BLEND),M=!0),L!==_f){if(L!==f||it!==C){if((m!==ts||y!==ts)&&(i.blendEquation(i.FUNC_ADD),m=ts,y=ts),it)switch(L){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",L);break}else switch(L){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",L);break}S=null,E=null,I=null,N=null,k.set(0,0,0),v=0,f=L,C=it}return}fe=fe||oe,re=re||ae,Fe=Fe||be,(oe!==m||fe!==y)&&(i.blendEquationSeparate(Ft[oe],Ft[fe]),m=oe,y=fe),(ae!==S||be!==E||re!==I||Fe!==N)&&(i.blendFuncSeparate(tt[ae],tt[be],tt[re],tt[Fe]),S=ae,E=be,I=re,N=Fe),(Ze.equals(k)===!1||ht!==v)&&(i.blendColor(Ze.r,Ze.g,Ze.b,ht),k.copy(Ze),v=ht),f=L,C=!1}function rt(L,oe){L.side===Jt?Ce(i.CULL_FACE):Te(i.CULL_FACE);let ae=L.side===Sn;oe&&(ae=!ae),He(ae),L.blending===Es&&L.transparent===!1?bt(Ci):bt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let be=L.stencilWrite;a.setTest(be),be&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(L){K!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),K=L)}function Nt(L){L!==mf?(Te(i.CULL_FACE),L!==V&&(L===Th?i.cullFace(i.BACK):L===gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),V=L}function $(L){L!==O&&(H&&i.lineWidth(L),O=L)}function Ee(L,oe,ae){L?(Te(i.POLYGON_OFFSET_FILL),(B!==oe||q!==ae)&&(B=oe,q=ae,o.getReversed()&&(oe=-oe),i.polygonOffset(oe,ae))):Ce(i.POLYGON_OFFSET_FILL)}function Pe(L){L?Te(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Pt(L){L===void 0&&(L=i.TEXTURE0+Z-1),T!==L&&(i.activeTexture(L),T=L)}function Xe(L,oe,ae){ae===void 0&&(T===null?ae=i.TEXTURE0+Z-1:ae=T);let be=ee[ae];be===void 0&&(be={type:void 0,texture:void 0},ee[ae]=be),(be.type!==L||be.texture!==oe)&&(T!==ae&&(i.activeTexture(ae),T=ae),i.bindTexture(L,oe||ye[L]),be.type=L,be.texture=oe)}function F(){let L=ee[T];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function b(){try{i.compressedTexImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function A(){try{i.texSubImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function D(){try{i.texSubImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function U(){try{i.compressedTexSubImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function z(){try{i.compressedTexSubImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function G(){try{i.texStorage2D(...arguments)}catch(L){at("WebGLState:",L)}}function ne(){try{i.texStorage3D(...arguments)}catch(L){at("WebGLState:",L)}}function ce(){try{i.texImage2D(...arguments)}catch(L){at("WebGLState:",L)}}function X(){try{i.texImage3D(...arguments)}catch(L){at("WebGLState:",L)}}function ie(L){Ie.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ie.copy(L))}function xe(L){Ye.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Ye.copy(L))}function ve(L,oe){let ae=c.get(oe);ae===void 0&&(ae=new WeakMap,c.set(oe,ae));let be=ae.get(L);be===void 0&&(be=i.getUniformBlockIndex(oe,L.name),ae.set(L,be))}function P(L,oe){let be=c.get(oe).get(L);l.get(oe)!==be&&(i.uniformBlockBinding(oe,be,L.__bindingPointIndex),l.set(oe,be))}function j(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},T=null,ee={},p={},h=new WeakMap,g=[],_=null,M=!1,f=null,m=null,S=null,E=null,y=null,I=null,N=null,k=new ot(0,0,0),v=0,C=!1,K=null,V=null,O=null,B=null,q=null,Ie.set(0,0,i.canvas.width,i.canvas.height),Ye.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Te,disable:Ce,bindFramebuffer:le,drawBuffers:et,useProgram:Qe,setBlending:bt,setMaterial:rt,setFlipSided:He,setCullFace:Nt,setLineWidth:$,setPolygonOffset:Ee,setScissorTest:Pe,activeTexture:Pt,bindTexture:Xe,unbindTexture:F,compressedTexImage2D:w,compressedTexImage3D:b,texImage2D:ce,texImage3D:X,updateUBOMapping:ve,uniformBlockBinding:P,texStorage2D:G,texStorage3D:ne,texSubImage2D:A,texSubImage3D:D,compressedTexSubImage2D:U,compressedTexSubImage3D:z,scissor:ie,viewport:xe,reset:j}}function Gx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ge,d=new WeakMap,p,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,w){return g?new OffscreenCanvas(F,w):ro("canvas")}function M(F,w,b){let A=1,D=Xe(F);if((D.width>b||D.height>b)&&(A=b/Math.max(D.width,D.height)),A<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let U=Math.floor(A*D.width),z=Math.floor(A*D.height);p===void 0&&(p=_(U,z));let G=w?_(U,z):p;return G.width=U,G.height=z,G.getContext("2d").drawImage(F,0,0,U,z),lt("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+U+"x"+z+")."),G}else return"data"in F&&lt("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),F;return F}function f(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function S(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(F,w,b,A,D=!1){if(F!==null){if(i[F]!==void 0)return i[F];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let U=w;if(w===i.RED&&(b===i.FLOAT&&(U=i.R32F),b===i.HALF_FLOAT&&(U=i.R16F),b===i.UNSIGNED_BYTE&&(U=i.R8)),w===i.RED_INTEGER&&(b===i.UNSIGNED_BYTE&&(U=i.R8UI),b===i.UNSIGNED_SHORT&&(U=i.R16UI),b===i.UNSIGNED_INT&&(U=i.R32UI),b===i.BYTE&&(U=i.R8I),b===i.SHORT&&(U=i.R16I),b===i.INT&&(U=i.R32I)),w===i.RG&&(b===i.FLOAT&&(U=i.RG32F),b===i.HALF_FLOAT&&(U=i.RG16F),b===i.UNSIGNED_BYTE&&(U=i.RG8)),w===i.RG_INTEGER&&(b===i.UNSIGNED_BYTE&&(U=i.RG8UI),b===i.UNSIGNED_SHORT&&(U=i.RG16UI),b===i.UNSIGNED_INT&&(U=i.RG32UI),b===i.BYTE&&(U=i.RG8I),b===i.SHORT&&(U=i.RG16I),b===i.INT&&(U=i.RG32I)),w===i.RGB_INTEGER&&(b===i.UNSIGNED_BYTE&&(U=i.RGB8UI),b===i.UNSIGNED_SHORT&&(U=i.RGB16UI),b===i.UNSIGNED_INT&&(U=i.RGB32UI),b===i.BYTE&&(U=i.RGB8I),b===i.SHORT&&(U=i.RGB16I),b===i.INT&&(U=i.RGB32I)),w===i.RGBA_INTEGER&&(b===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),b===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),b===i.UNSIGNED_INT&&(U=i.RGBA32UI),b===i.BYTE&&(U=i.RGBA8I),b===i.SHORT&&(U=i.RGBA16I),b===i.INT&&(U=i.RGBA32I)),w===i.RGB&&(b===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),b===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),w===i.RGBA){let z=D?so:Ut.getTransfer(A);b===i.FLOAT&&(U=i.RGBA32F),b===i.HALF_FLOAT&&(U=i.RGBA16F),b===i.UNSIGNED_BYTE&&(U=z===zt?i.SRGB8_ALPHA8:i.RGBA8),b===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),b===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function y(F,w){let b;return F?w===null||w===xi||w===Ar?b=i.DEPTH24_STENCIL8:w===ri?b=i.DEPTH32F_STENCIL8:w===Tr&&(b=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===xi||w===Ar?b=i.DEPTH_COMPONENT24:w===ri?b=i.DEPTH_COMPONENT32F:w===Tr&&(b=i.DEPTH_COMPONENT16),b}function I(F,w){return f(F)===!0||F.isFramebufferTexture&&F.minFilter!==gn&&F.minFilter!==bn?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function N(F){let w=F.target;w.removeEventListener("dispose",N),v(w),w.isVideoTexture&&d.delete(w)}function k(F){let w=F.target;w.removeEventListener("dispose",k),K(w)}function v(F){let w=n.get(F);if(w.__webglInit===void 0)return;let b=F.source,A=h.get(b);if(A){let D=A[w.__cacheKey];D.usedTimes--,D.usedTimes===0&&C(F),Object.keys(A).length===0&&h.delete(b)}n.remove(F)}function C(F){let w=n.get(F);i.deleteTexture(w.__webglTexture);let b=F.source,A=h.get(b);delete A[w.__cacheKey],o.memory.textures--}function K(F){let w=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(w.__webglFramebuffer[A]))for(let D=0;D<w.__webglFramebuffer[A].length;D++)i.deleteFramebuffer(w.__webglFramebuffer[A][D]);else i.deleteFramebuffer(w.__webglFramebuffer[A]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[A])}else{if(Array.isArray(w.__webglFramebuffer))for(let A=0;A<w.__webglFramebuffer.length;A++)i.deleteFramebuffer(w.__webglFramebuffer[A]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let A=0;A<w.__webglColorRenderbuffer.length;A++)w.__webglColorRenderbuffer[A]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[A]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let b=F.textures;for(let A=0,D=b.length;A<D;A++){let U=n.get(b[A]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),o.memory.textures--),n.remove(b[A])}n.remove(F)}let V=0;function O(){V=0}function B(){let F=V;return F>=s.maxTextures&&lt("WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),V+=1,F}function q(F){let w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function Z(F,w){let b=n.get(F);if(F.isVideoTexture&&Pe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&b.__version!==F.version){let A=F.image;if(A===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(A.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(b,F,w);return}}else F.isExternalTexture&&(b.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,b.__webglTexture,i.TEXTURE0+w)}function H(F,w){let b=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&b.__version!==F.version){ye(b,F,w);return}else F.isExternalTexture&&(b.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,b.__webglTexture,i.TEXTURE0+w)}function u(F,w){let b=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&b.__version!==F.version){ye(b,F,w);return}t.bindTexture(i.TEXTURE_3D,b.__webglTexture,i.TEXTURE0+w)}function x(F,w){let b=n.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&b.__version!==F.version){Te(b,F,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+w)}let T={[fr]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},ee={[gn]:i.NEAREST,[Bf]:i.NEAREST_MIPMAP_NEAREST,[Oo]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Al]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},ge={[Hf]:i.NEVER,[qf]:i.ALWAYS,[Vf]:i.LESS,[dc]:i.LEQUAL,[Gf]:i.EQUAL,[pc]:i.GEQUAL,[Wf]:i.GREATER,[Xf]:i.NOTEQUAL};function Se(F,w){if(w.type===ri&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===bn||w.magFilter===Al||w.magFilter===Oo||w.magFilter===cs||w.minFilter===bn||w.minFilter===Al||w.minFilter===Oo||w.minFilter===cs)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,T[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,T[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,T[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,ee[w.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,ee[w.minFilter]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gn||w.minFilter!==Oo&&w.minFilter!==cs||w.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let b=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,b.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ie(F,w){let b=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",N));let A=w.source,D=h.get(A);D===void 0&&(D={},h.set(A,D));let U=q(w);if(U!==F.__cacheKey){D[U]===void 0&&(D[U]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,b=!0),D[U].usedTimes++;let z=D[F.__cacheKey];z!==void 0&&(D[F.__cacheKey].usedTimes--,z.usedTimes===0&&C(w)),F.__cacheKey=U,F.__webglTexture=D[U].texture}return b}function Ye(F,w,b){return Math.floor(Math.floor(F/b)/w)}function ct(F,w,b,A){let U=F.updateRanges;if(U.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,b,A,w.data);else{U.sort((X,ie)=>X.start-ie.start);let z=0;for(let X=1;X<U.length;X++){let ie=U[z],xe=U[X],ve=ie.start+ie.count,P=Ye(xe.start,w.width,4),j=Ye(ie.start,w.width,4);xe.start<=ve+1&&P===j&&Ye(xe.start+xe.count-1,w.width,4)===P?ie.count=Math.max(ie.count,xe.start+xe.count-ie.start):(++z,U[z]=xe)}U.length=z+1;let G=i.getParameter(i.UNPACK_ROW_LENGTH),ne=i.getParameter(i.UNPACK_SKIP_PIXELS),ce=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let X=0,ie=U.length;X<ie;X++){let xe=U[X],ve=Math.floor(xe.start/4),P=Math.ceil(xe.count/4),j=ve%w.width,L=Math.floor(ve/w.width),oe=P,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,j,L,oe,ae,b,A,w.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,G),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function ye(F,w,b){let A=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(A=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(A=i.TEXTURE_3D);let D=Ie(F,w),U=w.source;t.bindTexture(A,F.__webglTexture,i.TEXTURE0+b);let z=n.get(U);if(U.version!==z.__version||D===!0){t.activeTexture(i.TEXTURE0+b);let G=Ut.getPrimaries(Ut.workingColorSpace),ne=w.colorSpace===Wi?null:Ut.getPrimaries(w.colorSpace),ce=w.colorSpace===Wi||G===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let X=M(w.image,!1,s.maxTextureSize);X=Pt(w,X);let ie=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),ve=E(w.internalFormat,ie,xe,w.colorSpace,w.isVideoTexture);Se(A,w);let P,j=w.mipmaps,L=w.isVideoTexture!==!0,oe=z.__version===void 0||D===!0,ae=U.dataReady,be=I(w,X);if(w.isDepthTexture)ve=y(w.format===hs,w.type),oe&&(L?t.texStorage2D(i.TEXTURE_2D,1,ve,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,ve,X.width,X.height,0,ie,xe,null));else if(w.isDataTexture)if(j.length>0){L&&oe&&t.texStorage2D(i.TEXTURE_2D,be,ve,j[0].width,j[0].height);for(let fe=0,re=j.length;fe<re;fe++)P=j[fe],L?ae&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,P.width,P.height,ie,xe,P.data):t.texImage2D(i.TEXTURE_2D,fe,ve,P.width,P.height,0,ie,xe,P.data);w.generateMipmaps=!1}else L?(oe&&t.texStorage2D(i.TEXTURE_2D,be,ve,X.width,X.height),ae&&ct(w,X,ie,xe)):t.texImage2D(i.TEXTURE_2D,0,ve,X.width,X.height,0,ie,xe,X.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){L&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,ve,j[0].width,j[0].height,X.depth);for(let fe=0,re=j.length;fe<re;fe++)if(P=j[fe],w.format!==oi)if(ie!==null)if(L){if(ae)if(w.layerUpdates.size>0){let Fe=Zh(P.width,P.height,w.format,w.type);for(let Ze of w.layerUpdates){let ht=P.data.subarray(Ze*Fe/P.data.BYTES_PER_ELEMENT,(Ze+1)*Fe/P.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ze,P.width,P.height,1,ie,ht)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,P.width,P.height,X.depth,ie,P.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,ve,P.width,P.height,X.depth,0,P.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,P.width,P.height,X.depth,ie,xe,P.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,ve,P.width,P.height,X.depth,0,ie,xe,P.data)}else{L&&oe&&t.texStorage2D(i.TEXTURE_2D,be,ve,j[0].width,j[0].height);for(let fe=0,re=j.length;fe<re;fe++)P=j[fe],w.format!==oi?ie!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,P.width,P.height,ie,P.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,ve,P.width,P.height,0,P.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,P.width,P.height,ie,xe,P.data):t.texImage2D(i.TEXTURE_2D,fe,ve,P.width,P.height,0,ie,xe,P.data)}else if(w.isDataArrayTexture)if(L){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,be,ve,X.width,X.height,X.depth),ae)if(w.layerUpdates.size>0){let fe=Zh(X.width,X.height,w.format,w.type);for(let re of w.layerUpdates){let Fe=X.data.subarray(re*fe/X.data.BYTES_PER_ELEMENT,(re+1)*fe/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,X.width,X.height,1,ie,xe,Fe)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ie,xe,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,X.width,X.height,X.depth,0,ie,xe,X.data);else if(w.isData3DTexture)L?(oe&&t.texStorage3D(i.TEXTURE_3D,be,ve,X.width,X.height,X.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ie,xe,X.data)):t.texImage3D(i.TEXTURE_3D,0,ve,X.width,X.height,X.depth,0,ie,xe,X.data);else if(w.isFramebufferTexture){if(oe)if(L)t.texStorage2D(i.TEXTURE_2D,be,ve,X.width,X.height);else{let fe=X.width,re=X.height;for(let Fe=0;Fe<be;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,ve,fe,re,0,ie,xe,null),fe>>=1,re>>=1}}else if(j.length>0){if(L&&oe){let fe=Xe(j[0]);t.texStorage2D(i.TEXTURE_2D,be,ve,fe.width,fe.height)}for(let fe=0,re=j.length;fe<re;fe++)P=j[fe],L?ae&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ie,xe,P):t.texImage2D(i.TEXTURE_2D,fe,ve,ie,xe,P);w.generateMipmaps=!1}else if(L){if(oe){let fe=Xe(X);t.texStorage2D(i.TEXTURE_2D,be,ve,fe.width,fe.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,xe,X)}else t.texImage2D(i.TEXTURE_2D,0,ve,ie,xe,X);f(w)&&m(A),z.__version=U.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function Te(F,w,b){if(w.image.length!==6)return;let A=Ie(F,w),D=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+b);let U=n.get(D);if(D.version!==U.__version||A===!0){t.activeTexture(i.TEXTURE0+b);let z=Ut.getPrimaries(Ut.workingColorSpace),G=w.colorSpace===Wi?null:Ut.getPrimaries(w.colorSpace),ne=w.colorSpace===Wi||z===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ce=w.isCompressedTexture||w.image[0].isCompressedTexture,X=w.image[0]&&w.image[0].isDataTexture,ie=[];for(let re=0;re<6;re++)!ce&&!X?ie[re]=M(w.image[re],!0,s.maxCubemapSize):ie[re]=X?w.image[re].image:w.image[re],ie[re]=Pt(w,ie[re]);let xe=ie[0],ve=r.convert(w.format,w.colorSpace),P=r.convert(w.type),j=E(w.internalFormat,ve,P,w.colorSpace),L=w.isVideoTexture!==!0,oe=U.__version===void 0||A===!0,ae=D.dataReady,be=I(w,xe);Se(i.TEXTURE_CUBE_MAP,w);let fe;if(ce){L&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,be,j,xe.width,xe.height);for(let re=0;re<6;re++){fe=ie[re].mipmaps;for(let Fe=0;Fe<fe.length;Fe++){let Ze=fe[Fe];w.format!==oi?ve!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Ze.width,Ze.height,ve,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,j,Ze.width,Ze.height,0,Ze.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,0,0,Ze.width,Ze.height,ve,P,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe,j,Ze.width,Ze.height,0,ve,P,Ze.data)}}}else{if(fe=w.mipmaps,L&&oe){fe.length>0&&be++;let re=Xe(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,be,j,re.width,re.height)}for(let re=0;re<6;re++)if(X){L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ie[re].width,ie[re].height,ve,P,ie[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,j,ie[re].width,ie[re].height,0,ve,P,ie[re].data);for(let Fe=0;Fe<fe.length;Fe++){let ht=fe[Fe].image[re].image;L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,ht.width,ht.height,ve,P,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,j,ht.width,ht.height,0,ve,P,ht.data)}}else{L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ve,P,ie[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,j,ve,P,ie[re]);for(let Fe=0;Fe<fe.length;Fe++){let Ze=fe[Fe];L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,0,0,ve,P,Ze.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Fe+1,j,ve,P,Ze.image[re])}}}f(w)&&m(i.TEXTURE_CUBE_MAP),U.__version=D.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function Ce(F,w,b,A,D,U){let z=r.convert(b.format,b.colorSpace),G=r.convert(b.type),ne=E(b.internalFormat,z,G,b.colorSpace),ce=n.get(w),X=n.get(b);if(X.__renderTarget=w,!ce.__hasExternalTextures){let ie=Math.max(1,w.width>>U),xe=Math.max(1,w.height>>U);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,U,ne,ie,xe,w.depth,0,z,G,null):t.texImage2D(D,U,ne,ie,xe,0,z,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,A,D,X.__webglTexture,0,$(w)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,A,D,X.__webglTexture,U),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(F,w,b){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){let A=w.depthTexture,D=A&&A.isDepthTexture?A.type:null,U=y(w.stencilBuffer,D),z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(w),U,w.width,w.height):b?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(w),U,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,U,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,F)}else{let A=w.textures;for(let D=0;D<A.length;D++){let U=A[D],z=r.convert(U.format,U.colorSpace),G=r.convert(U.type),ne=E(U.internalFormat,z,G,U.colorSpace);Ee(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(w),ne,w.width,w.height):b?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(w),ne,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ne,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(F,w,b){let A=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(w.depthTexture);if(D.__renderTarget=w,(!D.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),A){if(D.__webglInit===void 0&&(D.__webglInit=!0,w.depthTexture.addEventListener("dispose",N)),D.__webglTexture===void 0){D.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),Se(i.TEXTURE_CUBE_MAP,w.depthTexture);let ce=r.convert(w.depthTexture.format),X=r.convert(w.depthTexture.type),ie;w.depthTexture.format===wi?ie=i.DEPTH_COMPONENT24:w.depthTexture.format===hs&&(ie=i.DEPTH24_STENCIL8);for(let xe=0;xe<6;xe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ie,w.width,w.height,0,ce,X,null)}}else Z(w.depthTexture,0);let U=D.__webglTexture,z=$(w),G=A?i.TEXTURE_CUBE_MAP_POSITIVE_X+b:i.TEXTURE_2D,ne=w.depthTexture.format===hs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===wi)Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,G,U,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ne,G,U,0);else if(w.depthTexture.format===hs)Ee(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,G,U,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ne,G,U,0);else throw new Error("Unknown depthTexture format")}function Qe(F){let w=n.get(F),b=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){let A=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),A){let D=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,A.removeEventListener("dispose",D)};A.addEventListener("dispose",D),w.__depthDisposeCallback=D}w.__boundDepthTexture=A}if(F.depthTexture&&!w.__autoAllocateDepthBuffer)if(b)for(let A=0;A<6;A++)et(w.__webglFramebuffer[A],F,A);else{let A=F.texture.mipmaps;A&&A.length>0?et(w.__webglFramebuffer[0],F,0):et(w.__webglFramebuffer,F,0)}else if(b){w.__webglDepthbuffer=[];for(let A=0;A<6;A++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[A]),w.__webglDepthbuffer[A]===void 0)w.__webglDepthbuffer[A]=i.createRenderbuffer(),le(w.__webglDepthbuffer[A],F,!1);else{let D=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=w.__webglDepthbuffer[A];i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,U)}}else{let A=F.texture.mipmaps;if(A&&A.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),le(w.__webglDepthbuffer,F,!1);else{let D=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,U),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,U)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(F,w,b){let A=n.get(F);w!==void 0&&Ce(A.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),b!==void 0&&Qe(F)}function tt(F){let w=F.texture,b=n.get(F),A=n.get(w);F.addEventListener("dispose",k);let D=F.textures,U=F.isWebGLCubeRenderTarget===!0,z=D.length>1;if(z||(A.__webglTexture===void 0&&(A.__webglTexture=i.createTexture()),A.__version=w.version,o.memory.textures++),U){b.__webglFramebuffer=[];for(let G=0;G<6;G++)if(w.mipmaps&&w.mipmaps.length>0){b.__webglFramebuffer[G]=[];for(let ne=0;ne<w.mipmaps.length;ne++)b.__webglFramebuffer[G][ne]=i.createFramebuffer()}else b.__webglFramebuffer[G]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){b.__webglFramebuffer=[];for(let G=0;G<w.mipmaps.length;G++)b.__webglFramebuffer[G]=i.createFramebuffer()}else b.__webglFramebuffer=i.createFramebuffer();if(z)for(let G=0,ne=D.length;G<ne;G++){let ce=n.get(D[G]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&Ee(F)===!1){b.__webglMultisampledFramebuffer=i.createFramebuffer(),b.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,b.__webglMultisampledFramebuffer);for(let G=0;G<D.length;G++){let ne=D[G];b.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,b.__webglColorRenderbuffer[G]);let ce=r.convert(ne.format,ne.colorSpace),X=r.convert(ne.type),ie=E(ne.internalFormat,ce,X,ne.colorSpace,F.isXRRenderTarget===!0),xe=$(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ie,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,b.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(b.__webglDepthRenderbuffer=i.createRenderbuffer(),le(b.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(U){t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture),Se(i.TEXTURE_CUBE_MAP,w);for(let G=0;G<6;G++)if(w.mipmaps&&w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)Ce(b.__webglFramebuffer[G][ne],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,ne);else Ce(b.__webglFramebuffer[G],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);f(w)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(z){for(let G=0,ne=D.length;G<ne;G++){let ce=D[G],X=n.get(ce),ie=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ie=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,X.__webglTexture),Se(ie,ce),Ce(b.__webglFramebuffer,F,ce,i.COLOR_ATTACHMENT0+G,ie,0),f(ce)&&m(ie)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(G=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,A.__webglTexture),Se(G,w),w.mipmaps&&w.mipmaps.length>0)for(let ne=0;ne<w.mipmaps.length;ne++)Ce(b.__webglFramebuffer[ne],F,w,i.COLOR_ATTACHMENT0,G,ne);else Ce(b.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,G,0);f(w)&&m(G),t.unbindTexture()}F.depthBuffer&&Qe(F)}function bt(F){let w=F.textures;for(let b=0,A=w.length;b<A;b++){let D=w[b];if(f(D)){let U=S(F),z=n.get(D).__webglTexture;t.bindTexture(U,z),m(U),t.unbindTexture()}}}let rt=[],He=[];function Nt(F){if(F.samples>0){if(Ee(F)===!1){let w=F.textures,b=F.width,A=F.height,D=i.COLOR_BUFFER_BIT,U=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=n.get(F),G=w.length>1;if(G)for(let ce=0;ce<w.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,z.__webglMultisampledFramebuffer);let ne=F.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglFramebuffer);for(let ce=0;ce<w.length;ce++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);let X=n.get(w[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,b,A,0,0,b,A,D,i.NEAREST),l===!0&&(rt.length=0,He.length=0,rt.push(i.COLOR_ATTACHMENT0+ce),F.depthBuffer&&F.resolveDepthBuffer===!1&&(rt.push(U),He.push(U),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,He)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let ce=0;ce<w.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,z.__webglColorRenderbuffer[ce]);let X=n.get(w[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,z.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function $(F){return Math.min(s.maxSamples,F.samples)}function Ee(F){let w=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Pe(F){let w=o.render.frame;d.get(F)!==w&&(d.set(F,w),F.update())}function Pt(F,w){let b=F.colorSpace,A=F.format,D=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||b!==As&&b!==Wi&&(Ut.getTransfer(b)===zt?(A!==oi||D!==kn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",b)),w}function Xe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=u,this.setTextureCube=x,this.rebindTextures=Ft,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Wx(i,e){function t(n,s=Wi){let r,o=Ut.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Vh)return i.RGB;if(n===oi)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===hs)return i.DEPTH_STENCIL;if(n===Pl)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===Os)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===Bo||n===ko||n===zo||n===Ho)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===zl)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Hl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wl)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===$l||n===Yl||n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===uc||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qx=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new vo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:Xx,fragmentShader:qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hu=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,p=null,h=null,g=null,_=null,M=typeof XRWebGLBinding<"u",f=new cu,m={},S=t.getContextAttributes(),E=null,y=null,I=[],N=[],k=new Ge,v=null,C=new pn;C.viewport=new sn;let K=new pn;K.viewport=new sn;let V=[C,K],O=new wl,B=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ye){let Te=I[ye];return Te===void 0&&(Te=new xr,I[ye]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(ye){let Te=I[ye];return Te===void 0&&(Te=new xr,I[ye]=Te),Te.getGripSpace()},this.getHand=function(ye){let Te=I[ye];return Te===void 0&&(Te=new xr,I[ye]=Te),Te.getHandSpace()};function Z(ye){let Te=N.indexOf(ye.inputSource);if(Te===-1)return;let Ce=I[Te];Ce!==void 0&&(Ce.update(ye.inputSource,ye.frame,c||o),Ce.dispatchEvent({type:ye.type,data:ye.inputSource}))}function H(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",u);for(let ye=0;ye<I.length;ye++){let Te=N[ye];Te!==null&&(N[ye]=null,I[ye].disconnect(Te))}B=null,q=null,f.reset();for(let ye in m)delete m[ye];e.setRenderTarget(E),g=null,h=null,p=null,s=null,y=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ye){r=ye,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ye){a=ye,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ye){c=ye},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ye){if(s=ye,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",u),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(k),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,le=null,et=null;S.depth&&(et=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=S.stencil?hs:wi,le=S.stencil?Ar:xi);let Qe={colorFormat:t.RGBA8,depthFormat:et,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(Qe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Jn(h.textureWidth,h.textureHeight,{format:oi,type:kn,depthTexture:new ss(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let Ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Jn(g.framebufferWidth,g.framebufferHeight,{format:oi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function u(ye){for(let Te=0;Te<ye.removed.length;Te++){let Ce=ye.removed[Te],le=N.indexOf(Ce);le>=0&&(N[le]=null,I[le].disconnect(Ce))}for(let Te=0;Te<ye.added.length;Te++){let Ce=ye.added[Te],le=N.indexOf(Ce);if(le===-1){for(let Qe=0;Qe<I.length;Qe++)if(Qe>=N.length){N.push(Ce),le=Qe;break}else if(N[Qe]===null){N[Qe]=Ce,le=Qe;break}if(le===-1)break}let et=I[le];et&&et.connect(Ce)}}let x=new W,T=new W;function ee(ye,Te,Ce){x.setFromMatrixPosition(Te.matrixWorld),T.setFromMatrixPosition(Ce.matrixWorld);let le=x.distanceTo(T),et=Te.projectionMatrix.elements,Qe=Ce.projectionMatrix.elements,Ft=et[14]/(et[10]-1),tt=et[14]/(et[10]+1),bt=(et[9]+1)/et[5],rt=(et[9]-1)/et[5],He=(et[8]-1)/et[0],Nt=(Qe[8]+1)/Qe[0],$=Ft*He,Ee=Ft*Nt,Pe=le/(-He+Nt),Pt=Pe*-He;if(Te.matrixWorld.decompose(ye.position,ye.quaternion,ye.scale),ye.translateX(Pt),ye.translateZ(Pe),ye.matrixWorld.compose(ye.position,ye.quaternion,ye.scale),ye.matrixWorldInverse.copy(ye.matrixWorld).invert(),et[10]===-1)ye.projectionMatrix.copy(Te.projectionMatrix),ye.projectionMatrixInverse.copy(Te.projectionMatrixInverse);else{let Xe=Ft+Pe,F=tt+Pe,w=$-Pt,b=Ee+(le-Pt),A=bt*tt/F*Xe,D=rt*tt/F*Xe;ye.projectionMatrix.makePerspective(w,b,A,D,Xe,F),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert()}}function ge(ye,Te){Te===null?ye.matrixWorld.copy(ye.matrix):ye.matrixWorld.multiplyMatrices(Te.matrixWorld,ye.matrix),ye.matrixWorldInverse.copy(ye.matrixWorld).invert()}this.updateCamera=function(ye){if(s===null)return;let Te=ye.near,Ce=ye.far;f.texture!==null&&(f.depthNear>0&&(Te=f.depthNear),f.depthFar>0&&(Ce=f.depthFar)),O.near=K.near=C.near=Te,O.far=K.far=C.far=Ce,(B!==O.near||q!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),B=O.near,q=O.far),O.layers.mask=ye.layers.mask|6,C.layers.mask=O.layers.mask&-5,K.layers.mask=O.layers.mask&-3;let le=ye.parent,et=O.cameras;ge(O,le);for(let Qe=0;Qe<et.length;Qe++)ge(et[Qe],le);et.length===2?ee(O,C,K):O.projectionMatrix.copy(C.projectionMatrix),Se(ye,O,le)};function Se(ye,Te,Ce){Ce===null?ye.matrix.copy(Te.matrixWorld):(ye.matrix.copy(Ce.matrixWorld),ye.matrix.invert(),ye.matrix.multiply(Te.matrixWorld)),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.updateMatrixWorld(!0),ye.projectionMatrix.copy(Te.projectionMatrix),ye.projectionMatrixInverse.copy(Te.projectionMatrixInverse),ye.isPerspectiveCamera&&(ye.fov=lo*2*Math.atan(1/ye.projectionMatrix.elements[5]),ye.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&g===null))return l},this.setFoveation=function(ye){l=ye,h!==null&&(h.fixedFoveation=ye),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ye)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(ye){return m[ye]};let Ie=null;function Ye(ye,Te){if(d=Te.getViewerPose(c||o),_=Te,d!==null){let Ce=d.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let le=!1;Ce.length!==O.cameras.length&&(O.cameras.length=0,le=!0);for(let tt=0;tt<Ce.length;tt++){let bt=Ce[tt],rt=null;if(g!==null)rt=g.getViewport(bt);else{let Nt=p.getViewSubImage(h,bt);rt=Nt.viewport,tt===0&&(e.setRenderTargetTextures(y,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(y))}let He=V[tt];He===void 0&&(He=new pn,He.layers.enable(tt),He.viewport=new sn,V[tt]=He),He.matrix.fromArray(bt.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(bt.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(rt.x,rt.y,rt.width,rt.height),tt===0&&(O.matrix.copy(He.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),le===!0&&O.cameras.push(He)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=n.getBinding();let tt=p.getDepthInformation(Ce[0]);tt&&tt.isValid&&tt.texture&&f.init(tt,s.renderState)}if(et&&et.includes("camera-access")&&M){e.state.unbindTexture(),p=n.getBinding();for(let tt=0;tt<Ce.length;tt++){let bt=Ce[tt].camera;if(bt){let rt=m[bt];rt||(rt=new vo,m[bt]=rt);let He=p.getCameraImage(bt);rt.sourceTexture=He}}}}for(let Ce=0;Ce<I.length;Ce++){let le=N[Ce],et=I[Ce];le!==null&&et!==void 0&&et.update(le,Te,c||o)}Ie&&Ie(ye,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),_=null}let ct=new Sd;ct.setAnimationLoop(Ye),this.setAnimationLoop=function(ye){Ie=ye},this.dispose=function(){}}},zs=new xn,$x=new Et;function Yx(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,qh(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,S,E,y){m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),p(f,m)):m.isMeshPhongMaterial?(r(f,m),d(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&g(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),_(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),M(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,S,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Sn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Sn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let S=e.get(m),E=S.envMap,y=S.envMapRotation;E&&(f.envMap.value=E,zs.copy(y),zs.x*=-1,zs.y*=-1,zs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),f.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(zs)),f.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,S,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function p(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function g(f,m,S){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,m){m.matcap&&(f.matcap.value=m.matcap)}function M(f,m){let S=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,E){let y=E.program;n.uniformBlockBinding(S,y)}function c(S,E){let y=s[S.id];y===void 0&&(_(S),y=d(S),s[S.id]=y,S.addEventListener("dispose",f));let I=E.program;n.updateUBOMapping(S,I);let N=e.render.frame;r[S.id]!==N&&(h(S),r[S.id]=N)}function d(S){let E=p();S.__bindingPointIndex=E;let y=i.createBuffer(),I=S.__size,N=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,y),y}function p(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return at("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){let E=s[S.id],y=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let N=0,k=y.length;N<k;N++){let v=Array.isArray(y[N])?y[N]:[y[N]];for(let C=0,K=v.length;C<K;C++){let V=v[C];if(g(V,N,C,I)===!0){let O=V.__offset,B=Array.isArray(V.value)?V.value:[V.value],q=0;for(let Z=0;Z<B.length;Z++){let H=B[Z],u=M(H);typeof H=="number"||typeof H=="boolean"?(V.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,O+q,V.__data)):H.isMatrix3?(V.__data[0]=H.elements[0],V.__data[1]=H.elements[1],V.__data[2]=H.elements[2],V.__data[3]=0,V.__data[4]=H.elements[3],V.__data[5]=H.elements[4],V.__data[6]=H.elements[5],V.__data[7]=0,V.__data[8]=H.elements[6],V.__data[9]=H.elements[7],V.__data[10]=H.elements[8],V.__data[11]=0):(H.toArray(V.__data,q),q+=u.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,V.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(S,E,y,I){let N=S.value,k=E+"_"+y;if(I[k]===void 0)return typeof N=="number"||typeof N=="boolean"?I[k]=N:I[k]=N.clone(),!0;{let v=I[k];if(typeof N=="number"||typeof N=="boolean"){if(v!==N)return I[k]=N,!0}else if(v.equals(N)===!1)return v.copy(N),!0}return!1}function _(S){let E=S.uniforms,y=0,I=16;for(let k=0,v=E.length;k<v;k++){let C=Array.isArray(E[k])?E[k]:[E[k]];for(let K=0,V=C.length;K<V;K++){let O=C[K],B=Array.isArray(O.value)?O.value:[O.value];for(let q=0,Z=B.length;q<Z;q++){let H=B[q],u=M(H),x=y%I,T=x%u.boundary,ee=x+T;y+=T,ee!==0&&I-ee<u.storage&&(y+=I-ee),O.__data=new Float32Array(u.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=u.storage}}}let N=y%I;return N>0&&(y+=I-N),S.__size=y,S.__cache={},this}function M(S){let E={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(E.boundary=4,E.storage=4):S.isVector2?(E.boundary=8,E.storage=8):S.isVector3||S.isColor?(E.boundary=16,E.storage=12):S.isVector4?(E.boundary=16,E.storage=16):S.isMatrix3?(E.boundary=48,E.storage=48):S.isMatrix4?(E.boundary=64,E.storage=64):S.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):lt("WebGLRenderer: Unsupported uniform value type.",S),E}function f(S){let E=S.target;E.removeEventListener("dispose",f);let y=o.indexOf(E.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Kx(){return Pi===null&&(Pi=new go(Jx,16,16,Os,Ii),Pi.name="DFG_LUT",Pi.minFilter=bn,Pi.magFilter=bn,Pi.wrapS=Si,Pi.wrapT=Si,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var yc=class{constructor(e={}){let{canvas:t=$f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:g=kn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let M=g,f=new Set([Nl,Dl,Ll]),m=new Set([kn,xi,Tr,Ar,Cl,Il]),S=new Uint32Array(4),E=new Int32Array(4),y=null,I=null,N=[],k=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,K=!1;this._outputColorSpace=vn;let V=0,O=0,B=null,q=-1,Z=null,H=new sn,u=new sn,x=null,T=new ot(0),ee=0,ge=t.width,Se=t.height,Ie=1,Ye=null,ct=null,ye=new sn(0,0,ge,Se),Te=new sn(0,0,ge,Se),Ce=!1,le=new vr,et=!1,Qe=!1,Ft=new Et,tt=new W,bt=new sn,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Nt(){return B===null?Ie:1}let $=n;function Ee(R,te){return t.getContext(R,te)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",ht,!1),$===null){let te="webgl2";if($=Ee(te,R),$===null)throw Ee(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw at("WebGLRenderer: "+R.message),R}let Pe,Pt,Xe,F,w,b,A,D,U,z,G,ne,ce,X,ie,xe,ve,P,j,L,oe,ae,be;function fe(){Pe=new r1($),Pe.init(),oe=new Wx($,Pe),Pt=new Kg($,Pe,e,oe),Xe=new Vx($,Pe),Pt.reversedDepthBuffer&&h&&Xe.buffers.depth.setReversed(!0),F=new l1($),w=new Rx,b=new Gx($,Pe,Xe,w,Pt,oe,F),A=new s1(C),D=new dm($),ae=new Zg($,D),U=new o1($,D,F,ae),z=new h1($,U,D,ae,F),P=new c1($,Pt,b),ie=new jg(w),G=new Ax(C,A,Pe,Pt,ae,ie),ne=new Yx(C,w),ce=new Ix,X=new Fx(Pe),ve=new Yg(C,A,Xe,z,_,l),xe=new Hx(C,z,Pt),be=new Zx($,F,Pt,Xe),j=new Jg($,Pe,F),L=new a1($,Pe,F),F.programs=G.programs,C.capabilities=Pt,C.extensions=Pe,C.properties=w,C.renderLists=ce,C.shadowMap=xe,C.state=Xe,C.info=F}fe(),M!==kn&&(v=new f1(M,t.width,t.height,s,r));let re=new hu(C,$);this.xr=re,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let R=Pe.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Pe.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(R){R!==void 0&&(Ie=R,this.setSize(ge,Se,!1))},this.getSize=function(R){return R.set(ge,Se)},this.setSize=function(R,te,pe=!0){if(re.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=R,Se=te,t.width=Math.floor(R*Ie),t.height=Math.floor(te*Ie),pe===!0&&(t.style.width=R+"px",t.style.height=te+"px"),v!==null&&v.setSize(t.width,t.height),this.setViewport(0,0,R,te)},this.getDrawingBufferSize=function(R){return R.set(ge*Ie,Se*Ie).floor()},this.setDrawingBufferSize=function(R,te,pe){ge=R,Se=te,Ie=pe,t.width=Math.floor(R*pe),t.height=Math.floor(te*pe),this.setViewport(0,0,R,te)},this.setEffects=function(R){if(M===kn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let te=0;te<R.length;te++)if(R[te].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(ye)},this.setViewport=function(R,te,pe,ue){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,te,pe,ue),Xe.viewport(H.copy(ye).multiplyScalar(Ie).round())},this.getScissor=function(R){return R.copy(Te)},this.setScissor=function(R,te,pe,ue){R.isVector4?Te.set(R.x,R.y,R.z,R.w):Te.set(R,te,pe,ue),Xe.scissor(u.copy(Te).multiplyScalar(Ie).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(R){Xe.setScissorTest(Ce=R)},this.setOpaqueSort=function(R){Ye=R},this.setTransparentSort=function(R){ct=R},this.getClearColor=function(R){return R.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(R=!0,te=!0,pe=!0){let ue=0;if(R){let de=!1;if(B!==null){let Be=B.texture.format;de=f.has(Be)}if(de){let Be=B.texture.type,qe=m.has(Be),ze=ve.getClearColor(),Je=ve.getClearAlpha(),je=ze.r,ut=ze.g,_t=ze.b;qe?(S[0]=je,S[1]=ut,S[2]=_t,S[3]=Je,$.clearBufferuiv($.COLOR,0,S)):(E[0]=je,E[1]=ut,E[2]=_t,E[3]=Je,$.clearBufferiv($.COLOR,0,E))}else ue|=$.COLOR_BUFFER_BIT}te&&(ue|=$.DEPTH_BUFFER_BIT),pe&&(ue|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&$.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ht,!1),ve.dispose(),ce.dispose(),X.dispose(),w.dispose(),A.dispose(),z.dispose(),ae.dispose(),be.dispose(),G.dispose(),re.dispose(),re.removeEventListener("sessionstart",Xn),re.removeEventListener("sessionend",Tn),qn.stop()};function Fe(R){R.preventDefault(),oo("WebGLRenderer: Context Lost."),K=!0}function Ze(){oo("WebGLRenderer: Context Restored."),K=!1;let R=F.autoReset,te=xe.enabled,pe=xe.autoUpdate,ue=xe.needsUpdate,de=xe.type;fe(),F.autoReset=R,xe.enabled=te,xe.autoUpdate=pe,xe.needsUpdate=ue,xe.type=de}function ht(R){at("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){let te=R.target;te.removeEventListener("dispose",it),Dt(te)}function Dt(R){Wt(R),w.remove(R)}function Wt(R){let te=w.get(R).programs;te!==void 0&&(te.forEach(function(pe){G.releaseProgram(pe)}),R.isShaderMaterial&&G.releaseShaderCache(R))}this.renderBufferDirect=function(R,te,pe,ue,de,Be){te===null&&(te=rt);let qe=de.isMesh&&de.matrixWorld.determinant()<0,ze=Le(R,te,pe,ue,de);Xe.setMaterial(ue,qe);let Je=pe.index,je=1;if(ue.wireframe===!0){if(Je=U.getWireframeAttribute(pe),Je===void 0)return;je=2}let ut=pe.drawRange,_t=pe.attributes.position,nt=ut.start*je,Ot=(ut.start+ut.count)*je;Be!==null&&(nt=Math.max(nt,Be.start*je),Ot=Math.min(Ot,(Be.start+Be.count)*je)),Je!==null?(nt=Math.max(nt,0),Ot=Math.min(Ot,Je.count)):_t!=null&&(nt=Math.max(nt,0),Ot=Math.min(Ot,_t.count));let jt=Ot-nt;if(jt<0||jt===1/0)return;ae.setup(de,ue,ze,pe,Je);let Y,se=j;if(Je!==null&&(Y=D.get(Je),se=L,se.setIndex(Y)),de.isMesh)ue.wireframe===!0?(Xe.setLineWidth(ue.wireframeLinewidth*Nt()),se.setMode($.LINES)):se.setMode($.TRIANGLES);else if(de.isLine){let _e=ue.linewidth;_e===void 0&&(_e=1),Xe.setLineWidth(_e*Nt()),de.isLineSegments?se.setMode($.LINES):de.isLineLoop?se.setMode($.LINE_LOOP):se.setMode($.LINE_STRIP)}else de.isPoints?se.setMode($.POINTS):de.isSprite&&se.setMode($.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)ao("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))se.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let _e=de._multiDrawStarts,me=de._multiDrawCounts,De=de._multiDrawCount,Ae=Je?D.get(Je).bytesPerElement:1,Ke=w.get(ue).currentProgram.getUniforms();for(let $e=0;$e<De;$e++)Ke.setValue($,"_gl_DrawID",$e),se.render(_e[$e]/Ae,me[$e])}else if(de.isInstancedMesh)se.renderInstances(nt,jt,de.count);else if(pe.isInstancedBufferGeometry){let _e=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,me=Math.min(pe.instanceCount,_e);se.renderInstances(nt,jt,me)}else se.render(nt,jt)};function tn(R,te,pe){R.transparent===!0&&R.side===Jt&&R.forceSinglePass===!1?(R.side=Sn,R.needsUpdate=!0,he(R,te,pe),R.side=Vi,R.needsUpdate=!0,he(R,te,pe),R.side=Jt):he(R,te,pe)}this.compile=function(R,te,pe=null){pe===null&&(pe=R),I=X.get(pe),I.init(te),k.push(I),pe.traverseVisible(function(de){de.isLight&&de.layers.test(te.layers)&&(I.pushLight(de),de.castShadow&&I.pushShadow(de))}),R!==pe&&R.traverseVisible(function(de){de.isLight&&de.layers.test(te.layers)&&(I.pushLight(de),de.castShadow&&I.pushShadow(de))}),I.setupLights();let ue=new Set;return R.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Be=de.material;if(Be)if(Array.isArray(Be))for(let qe=0;qe<Be.length;qe++){let ze=Be[qe];tn(ze,pe,de),ue.add(ze)}else tn(Be,pe,de),ue.add(Be)}),I=k.pop(),ue},this.compileAsync=function(R,te,pe=null){let ue=this.compile(R,te,pe);return new Promise(de=>{function Be(){if(ue.forEach(function(qe){w.get(qe).currentProgram.isReady()&&ue.delete(qe)}),ue.size===0){de(R);return}setTimeout(Be,10)}Pe.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Kt=null;function On(R){Kt&&Kt(R)}function Xn(){qn.stop()}function Tn(){qn.start()}let qn=new Sd;qn.setAnimationLoop(On),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(R){Kt=R,re.setAnimationLoop(R),R===null?qn.stop():qn.start()},re.addEventListener("sessionstart",Xn),re.addEventListener("sessionend",Tn),this.render=function(R,te){if(te!==void 0&&te.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;let pe=re.enabled===!0&&re.isPresenting===!0,ue=v!==null&&(B===null||pe)&&v.begin(C,B);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(v===null||v.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(te),te=re.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,te,B),I=X.get(R,k.length),I.init(te),k.push(I),Ft.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),le.setFromProjectionMatrix(Ft,di,te.reversedDepth),Qe=this.localClippingEnabled,et=ie.init(this.clippingPlanes,Qe),y=ce.get(R,N.length),y.init(),N.push(y),re.enabled===!0&&re.isPresenting===!0){let qe=C.xr.getDepthSensingMesh();qe!==null&&Pn(qe,te,-1/0,C.sortObjects)}Pn(R,te,0,C.sortObjects),y.finish(),C.sortObjects===!0&&y.sort(Ye,ct),He=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,He&&ve.addToRenderList(y,R),this.info.render.frame++,et===!0&&ie.beginShadows();let de=I.state.shadowsArray;if(xe.render(de,R,te),et===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ue&&v.hasRenderPass())===!1){let qe=y.opaque,ze=y.transmissive;if(I.setupLights(),te.isArrayCamera){let Je=te.cameras;if(ze.length>0)for(let je=0,ut=Je.length;je<ut;je++){let _t=Je[je];$s(qe,ze,R,_t)}He&&ve.render(R);for(let je=0,ut=Je.length;je<ut;je++){let _t=Je[je];ci(y,R,_t,_t.viewport)}}else ze.length>0&&$s(qe,ze,R,te),He&&ve.render(R),ci(y,R,te)}B!==null&&O===0&&(b.updateMultisampleRenderTarget(B),b.updateRenderTargetMipmap(B)),ue&&v.end(C),R.isScene===!0&&R.onAfterRender(C,R,te),ae.resetDefaultState(),q=-1,Z=null,k.pop(),k.length>0?(I=k[k.length-1],et===!0&&ie.setGlobalState(C.clippingPlanes,I.state.camera)):I=null,N.pop(),N.length>0?y=N[N.length-1]:y=null};function Pn(R,te,pe,ue){if(R.visible===!1)return;if(R.layers.test(te.layers)){if(R.isGroup)pe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(te);else if(R.isLight)I.pushLight(R),R.castShadow&&I.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||le.intersectsSprite(R)){ue&&bt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ft);let qe=z.update(R),ze=R.material;ze.visible&&y.push(R,qe,ze,pe,bt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||le.intersectsObject(R))){let qe=z.update(R),ze=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),bt.copy(R.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),bt.copy(qe.boundingSphere.center)),bt.applyMatrix4(R.matrixWorld).applyMatrix4(Ft)),Array.isArray(ze)){let Je=qe.groups;for(let je=0,ut=Je.length;je<ut;je++){let _t=Je[je],nt=ze[_t.materialIndex];nt&&nt.visible&&y.push(R,qe,nt,pe,bt.z,_t)}}else ze.visible&&y.push(R,qe,ze,pe,bt.z,null)}}let Be=R.children;for(let qe=0,ze=Be.length;qe<ze;qe++)Pn(Be[qe],te,pe,ue)}function ci(R,te,pe,ue){let{opaque:de,transmissive:Be,transparent:qe}=R;I.setupLightsView(pe),et===!0&&ie.setGlobalState(C.clippingPlanes,pe),ue&&Xe.viewport(H.copy(ue)),de.length>0&&J(de,te,pe),Be.length>0&&J(Be,te,pe),qe.length>0&&J(qe,te,pe),Xe.buffers.depth.setTest(!0),Xe.buffers.depth.setMask(!0),Xe.buffers.color.setMask(!0),Xe.setPolygonOffset(!1)}function $s(R,te,pe,ue){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[ue.id]===void 0){let nt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[ue.id]=new Jn(1,1,{generateMipmaps:!0,type:nt?Ii:kn,minFilter:cs,samples:Pt.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let Be=I.state.transmissionRenderTarget[ue.id],qe=ue.viewport||H;Be.setSize(qe.z*C.transmissionResolutionScale,qe.w*C.transmissionResolutionScale);let ze=C.getRenderTarget(),Je=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();C.setRenderTarget(Be),C.getClearColor(T),ee=C.getClearAlpha(),ee<1&&C.setClearColor(16777215,.5),C.clear(),He&&ve.render(pe);let ut=C.toneMapping;C.toneMapping=gi;let _t=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),I.setupLightsView(ue),et===!0&&ie.setGlobalState(C.clippingPlanes,ue),J(R,pe,ue),b.updateMultisampleRenderTarget(Be),b.updateRenderTargetMipmap(Be),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ot=0,jt=te.length;Ot<jt;Ot++){let Y=te[Ot],{object:se,geometry:_e,material:me,group:De}=Y;if(me.side===Jt&&se.layers.test(ue.layers)){let Ae=me.side;me.side=Sn,me.needsUpdate=!0,Q(se,pe,ue,_e,me,De),me.side=Ae,me.needsUpdate=!0,nt=!0}}nt===!0&&(b.updateMultisampleRenderTarget(Be),b.updateRenderTargetMipmap(Be))}C.setRenderTarget(ze,Je,je),C.setClearColor(T,ee),_t!==void 0&&(ue.viewport=_t),C.toneMapping=ut}function J(R,te,pe){let ue=te.isScene===!0?te.overrideMaterial:null;for(let de=0,Be=R.length;de<Be;de++){let qe=R[de],{object:ze,geometry:Je,group:je}=qe,ut=qe.material;ut.allowOverride===!0&&ue!==null&&(ut=ue),ze.layers.test(pe.layers)&&Q(ze,te,pe,Je,ut,je)}}function Q(R,te,pe,ue,de,Be){R.onBeforeRender(C,te,pe,ue,de,Be),R.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),de.onBeforeRender(C,te,pe,ue,R,Be),de.transparent===!0&&de.side===Jt&&de.forceSinglePass===!1?(de.side=Sn,de.needsUpdate=!0,C.renderBufferDirect(pe,te,ue,de,R,Be),de.side=Vi,de.needsUpdate=!0,C.renderBufferDirect(pe,te,ue,de,R,Be),de.side=Jt):C.renderBufferDirect(pe,te,ue,de,R,Be),R.onAfterRender(C,te,pe,ue,de,Be)}function he(R,te,pe){te.isScene!==!0&&(te=rt);let ue=w.get(R),de=I.state.lights,Be=I.state.shadowsArray,qe=de.state.version,ze=G.getParameters(R,de.state,Be,te,pe),Je=G.getProgramCacheKey(ze),je=ue.programs;ue.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?te.environment:null,ue.fog=te.fog;let ut=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ue.envMap=A.get(R.envMap||ue.environment,ut),ue.envMapRotation=ue.environment!==null&&R.envMap===null?te.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",it),je=new Map,ue.programs=je);let _t=je.get(Je);if(_t!==void 0){if(ue.currentProgram===_t&&ue.lightsStateVersion===qe)return Re(R,ze),_t}else ze.uniforms=G.getUniforms(R),R.onBeforeCompile(ze,C),_t=G.acquireProgram(ze,Je),je.set(Je,_t),ue.uniforms=ze.uniforms;let nt=ue.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(nt.clippingPlanes=ie.uniform),Re(R,ze),ue.needsLights=ke(R),ue.lightsStateVersion=qe,ue.needsLights&&(nt.ambientLightColor.value=de.state.ambient,nt.lightProbe.value=de.state.probe,nt.directionalLights.value=de.state.directional,nt.directionalLightShadows.value=de.state.directionalShadow,nt.spotLights.value=de.state.spot,nt.spotLightShadows.value=de.state.spotShadow,nt.rectAreaLights.value=de.state.rectArea,nt.ltc_1.value=de.state.rectAreaLTC1,nt.ltc_2.value=de.state.rectAreaLTC2,nt.pointLights.value=de.state.point,nt.pointLightShadows.value=de.state.pointShadow,nt.hemisphereLights.value=de.state.hemi,nt.directionalShadowMatrix.value=de.state.directionalShadowMatrix,nt.spotLightMatrix.value=de.state.spotLightMatrix,nt.spotLightMap.value=de.state.spotLightMap,nt.pointShadowMatrix.value=de.state.pointShadowMatrix),ue.currentProgram=_t,ue.uniformsList=null,_t}function Ne(R){if(R.uniformsList===null){let te=R.currentProgram.getUniforms();R.uniformsList=Cr.seqWithValue(te.seq,R.uniforms)}return R.uniformsList}function Re(R,te){let pe=w.get(R);pe.outputColorSpace=te.outputColorSpace,pe.batching=te.batching,pe.batchingColor=te.batchingColor,pe.instancing=te.instancing,pe.instancingColor=te.instancingColor,pe.instancingMorph=te.instancingMorph,pe.skinning=te.skinning,pe.morphTargets=te.morphTargets,pe.morphNormals=te.morphNormals,pe.morphColors=te.morphColors,pe.morphTargetsCount=te.morphTargetsCount,pe.numClippingPlanes=te.numClippingPlanes,pe.numIntersection=te.numClipIntersection,pe.vertexAlphas=te.vertexAlphas,pe.vertexTangents=te.vertexTangents,pe.toneMapping=te.toneMapping}function Le(R,te,pe,ue,de){te.isScene!==!0&&(te=rt),b.resetTextureUnits();let Be=te.fog,qe=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?te.environment:null,ze=B===null?C.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:As,Je=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,je=A.get(ue.envMap||qe,Je),ut=ue.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,_t=!!pe.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),nt=!!pe.morphAttributes.position,Ot=!!pe.morphAttributes.normal,jt=!!pe.morphAttributes.color,Y=gi;ue.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Y=C.toneMapping);let se=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,_e=se!==void 0?se.length:0,me=w.get(ue),De=I.state.lights;if(et===!0&&(Qe===!0||R!==Z)){let Mt=R===Z&&ue.id===q;ie.setState(ue,R,Mt)}let Ae=!1;ue.version===me.__version?(me.needsLights&&me.lightsStateVersion!==De.state.version||me.outputColorSpace!==ze||de.isBatchedMesh&&me.batching===!1||!de.isBatchedMesh&&me.batching===!0||de.isBatchedMesh&&me.batchingColor===!0&&de.colorTexture===null||de.isBatchedMesh&&me.batchingColor===!1&&de.colorTexture!==null||de.isInstancedMesh&&me.instancing===!1||!de.isInstancedMesh&&me.instancing===!0||de.isSkinnedMesh&&me.skinning===!1||!de.isSkinnedMesh&&me.skinning===!0||de.isInstancedMesh&&me.instancingColor===!0&&de.instanceColor===null||de.isInstancedMesh&&me.instancingColor===!1&&de.instanceColor!==null||de.isInstancedMesh&&me.instancingMorph===!0&&de.morphTexture===null||de.isInstancedMesh&&me.instancingMorph===!1&&de.morphTexture!==null||me.envMap!==je||ue.fog===!0&&me.fog!==Be||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==ie.numPlanes||me.numIntersection!==ie.numIntersection)||me.vertexAlphas!==ut||me.vertexTangents!==_t||me.morphTargets!==nt||me.morphNormals!==Ot||me.morphColors!==jt||me.toneMapping!==Y||me.morphTargetsCount!==_e)&&(Ae=!0):(Ae=!0,me.__version=ue.version);let Ke=me.currentProgram;Ae===!0&&(Ke=he(ue,te,de));let $e=!1,gt=!1,wt=!1,Ve=Ke.getUniforms(),dt=me.uniforms;if(Xe.useProgram(Ke.program)&&($e=!0,gt=!0,wt=!0),ue.id!==q&&(q=ue.id,gt=!0),$e||Z!==R){Xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ve.setValue($,"projectionMatrix",R.projectionMatrix),Ve.setValue($,"viewMatrix",R.matrixWorldInverse);let Ht=Ve.map.cameraPosition;Ht!==void 0&&Ht.setValue($,tt.setFromMatrixPosition(R.matrixWorld)),Pt.logarithmicDepthBuffer&&Ve.setValue($,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Ve.setValue($,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,gt=!0,wt=!0)}if(me.needsLights&&(De.state.directionalShadowMap.length>0&&Ve.setValue($,"directionalShadowMap",De.state.directionalShadowMap,b),De.state.spotShadowMap.length>0&&Ve.setValue($,"spotShadowMap",De.state.spotShadowMap,b),De.state.pointShadowMap.length>0&&Ve.setValue($,"pointShadowMap",De.state.pointShadowMap,b)),de.isSkinnedMesh){Ve.setOptional($,de,"bindMatrix"),Ve.setOptional($,de,"bindMatrixInverse");let Mt=de.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),Ve.setValue($,"boneTexture",Mt.boneTexture,b))}de.isBatchedMesh&&(Ve.setOptional($,de,"batchingTexture"),Ve.setValue($,"batchingTexture",de._matricesTexture,b),Ve.setOptional($,de,"batchingIdTexture"),Ve.setValue($,"batchingIdTexture",de._indirectTexture,b),Ve.setOptional($,de,"batchingColorTexture"),de._colorsTexture!==null&&Ve.setValue($,"batchingColorTexture",de._colorsTexture,b));let kt=pe.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&P.update(de,pe,Ke),(gt||me.receiveShadow!==de.receiveShadow)&&(me.receiveShadow=de.receiveShadow,Ve.setValue($,"receiveShadow",de.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&te.environment!==null&&(dt.envMapIntensity.value=te.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=Kx()),gt&&(Ve.setValue($,"toneMappingExposure",C.toneMappingExposure),me.needsLights&&Ue(dt,wt),Be&&ue.fog===!0&&ne.refreshFogUniforms(dt,Be),ne.refreshMaterialUniforms(dt,ue,Ie,Se,I.state.transmissionRenderTarget[R.id]),Cr.upload($,Ne(me),dt,b)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Cr.upload($,Ne(me),dt,b),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Ve.setValue($,"center",de.center),Ve.setValue($,"modelViewMatrix",de.modelViewMatrix),Ve.setValue($,"normalMatrix",de.normalMatrix),Ve.setValue($,"modelMatrix",de.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Mt=ue.uniformsGroups;for(let Ht=0,Qt=Mt.length;Ht<Qt;Ht++){let nn=Mt[Ht];be.update(nn,Ke),be.bind(nn,Ke)}}return Ke}function Ue(R,te){R.ambientLightColor.needsUpdate=te,R.lightProbe.needsUpdate=te,R.directionalLights.needsUpdate=te,R.directionalLightShadows.needsUpdate=te,R.pointLights.needsUpdate=te,R.pointLightShadows.needsUpdate=te,R.spotLights.needsUpdate=te,R.spotLightShadows.needsUpdate=te,R.rectAreaLights.needsUpdate=te,R.hemisphereLights.needsUpdate=te}function ke(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,te,pe){let ue=w.get(R);ue.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),w.get(R.texture).__webglTexture=te,w.get(R.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:pe,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,te){let pe=w.get(R);pe.__webglFramebuffer=te,pe.__useDefaultFramebuffer=te===void 0};let st=$.createFramebuffer();this.setRenderTarget=function(R,te=0,pe=0){B=R,V=te,O=pe;let ue=null,de=!1,Be=!1;if(R){let ze=w.get(R);if(ze.__useDefaultFramebuffer!==void 0){Xe.bindFramebuffer($.FRAMEBUFFER,ze.__webglFramebuffer),H.copy(R.viewport),u.copy(R.scissor),x=R.scissorTest,Xe.viewport(H),Xe.scissor(u),Xe.setScissorTest(x),q=-1;return}else if(ze.__webglFramebuffer===void 0)b.setupRenderTarget(R);else if(ze.__hasExternalTextures)b.rebindTextures(R,w.get(R.texture).__webglTexture,w.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ut=R.depthTexture;if(ze.__boundDepthTexture!==ut){if(ut!==null&&w.has(ut)&&(R.width!==ut.image.width||R.height!==ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(R)}}let Je=R.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Be=!0);let je=w.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[te])?ue=je[te][pe]:ue=je[te],de=!0):R.samples>0&&b.useMultisampledRTT(R)===!1?ue=w.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?ue=je[pe]:ue=je,H.copy(R.viewport),u.copy(R.scissor),x=R.scissorTest}else H.copy(ye).multiplyScalar(Ie).floor(),u.copy(Te).multiplyScalar(Ie).floor(),x=Ce;if(pe!==0&&(ue=st),Xe.bindFramebuffer($.FRAMEBUFFER,ue)&&Xe.drawBuffers(R,ue),Xe.viewport(H),Xe.scissor(u),Xe.setScissorTest(x),de){let ze=w.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+te,ze.__webglTexture,pe)}else if(Be){let ze=te;for(let Je=0;Je<R.textures.length;Je++){let je=w.get(R.textures[Je]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Je,je.__webglTexture,pe,ze)}}else if(R!==null&&pe!==0){let ze=w.get(R.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ze.__webglTexture,pe)}q=-1},this.readRenderTargetPixels=function(R,te,pe,ue,de,Be,qe,ze=0){if(!(R&&R.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=w.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je){Xe.bindFramebuffer($.FRAMEBUFFER,Je);try{let je=R.textures[ze],ut=je.format,_t=je.type;if(R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ze),!Pt.textureFormatReadable(ut)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(_t)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=R.width-ue&&pe>=0&&pe<=R.height-de&&$.readPixels(te,pe,ue,de,oe.convert(ut),oe.convert(_t),Be)}finally{let je=B!==null?w.get(B).__webglFramebuffer:null;Xe.bindFramebuffer($.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,te,pe,ue,de,Be,qe,ze=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=w.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(Je=Je[qe]),Je)if(te>=0&&te<=R.width-ue&&pe>=0&&pe<=R.height-de){Xe.bindFramebuffer($.FRAMEBUFFER,Je);let je=R.textures[ze],ut=je.format,_t=je.type;if(R.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+ze),!Pt.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,nt),$.bufferData($.PIXEL_PACK_BUFFER,Be.byteLength,$.STREAM_READ),$.readPixels(te,pe,ue,de,oe.convert(ut),oe.convert(_t),0);let Ot=B!==null?w.get(B).__webglFramebuffer:null;Xe.bindFramebuffer($.FRAMEBUFFER,Ot);let jt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await Zf($,jt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,nt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Be),$.deleteBuffer(nt),$.deleteSync(jt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,te=null,pe=0){let ue=Math.pow(2,-pe),de=Math.floor(R.image.width*ue),Be=Math.floor(R.image.height*ue),qe=te!==null?te.x:0,ze=te!==null?te.y:0;b.setTexture2D(R,0),$.copyTexSubImage2D($.TEXTURE_2D,pe,0,0,qe,ze,de,Be),Xe.unbindTexture()};let Rt=$.createFramebuffer(),Ct=$.createFramebuffer();this.copyTextureToTexture=function(R,te,pe=null,ue=null,de=0,Be=0){let qe,ze,Je,je,ut,_t,nt,Ot,jt,Y=R.isCompressedTexture?R.mipmaps[Be]:R.image;if(pe!==null)qe=pe.max.x-pe.min.x,ze=pe.max.y-pe.min.y,Je=pe.isBox3?pe.max.z-pe.min.z:1,je=pe.min.x,ut=pe.min.y,_t=pe.isBox3?pe.min.z:0;else{let dt=Math.pow(2,-de);qe=Math.floor(Y.width*dt),ze=Math.floor(Y.height*dt),R.isDataArrayTexture?Je=Y.depth:R.isData3DTexture?Je=Math.floor(Y.depth*dt):Je=1,je=0,ut=0,_t=0}ue!==null?(nt=ue.x,Ot=ue.y,jt=ue.z):(nt=0,Ot=0,jt=0);let se=oe.convert(te.format),_e=oe.convert(te.type),me;te.isData3DTexture?(b.setTexture3D(te,0),me=$.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(b.setTexture2DArray(te,0),me=$.TEXTURE_2D_ARRAY):(b.setTexture2D(te,0),me=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,te.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,te.unpackAlignment);let De=$.getParameter($.UNPACK_ROW_LENGTH),Ae=$.getParameter($.UNPACK_IMAGE_HEIGHT),Ke=$.getParameter($.UNPACK_SKIP_PIXELS),$e=$.getParameter($.UNPACK_SKIP_ROWS),gt=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Y.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Y.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,je),$.pixelStorei($.UNPACK_SKIP_ROWS,ut),$.pixelStorei($.UNPACK_SKIP_IMAGES,_t);let wt=R.isDataArrayTexture||R.isData3DTexture,Ve=te.isDataArrayTexture||te.isData3DTexture;if(R.isDepthTexture){let dt=w.get(R),kt=w.get(te),Mt=w.get(dt.__renderTarget),Ht=w.get(kt.__renderTarget);Xe.bindFramebuffer($.READ_FRAMEBUFFER,Mt.__webglFramebuffer),Xe.bindFramebuffer($.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let Qt=0;Qt<Je;Qt++)wt&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,w.get(R).__webglTexture,de,_t+Qt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,w.get(te).__webglTexture,Be,jt+Qt)),$.blitFramebuffer(je,ut,qe,ze,nt,Ot,qe,ze,$.DEPTH_BUFFER_BIT,$.NEAREST);Xe.bindFramebuffer($.READ_FRAMEBUFFER,null),Xe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(de!==0||R.isRenderTargetTexture||w.has(R)){let dt=w.get(R),kt=w.get(te);Xe.bindFramebuffer($.READ_FRAMEBUFFER,Rt),Xe.bindFramebuffer($.DRAW_FRAMEBUFFER,Ct);for(let Mt=0;Mt<Je;Mt++)wt?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dt.__webglTexture,de,_t+Mt):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,dt.__webglTexture,de),Ve?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,kt.__webglTexture,Be,jt+Mt):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,kt.__webglTexture,Be),de!==0?$.blitFramebuffer(je,ut,qe,ze,nt,Ot,qe,ze,$.COLOR_BUFFER_BIT,$.NEAREST):Ve?$.copyTexSubImage3D(me,Be,nt,Ot,jt+Mt,je,ut,qe,ze):$.copyTexSubImage2D(me,Be,nt,Ot,je,ut,qe,ze);Xe.bindFramebuffer($.READ_FRAMEBUFFER,null),Xe.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ve?R.isDataTexture||R.isData3DTexture?$.texSubImage3D(me,Be,nt,Ot,jt,qe,ze,Je,se,_e,Y.data):te.isCompressedArrayTexture?$.compressedTexSubImage3D(me,Be,nt,Ot,jt,qe,ze,Je,se,Y.data):$.texSubImage3D(me,Be,nt,Ot,jt,qe,ze,Je,se,_e,Y):R.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Be,nt,Ot,qe,ze,se,_e,Y.data):R.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Be,nt,Ot,Y.width,Y.height,se,Y.data):$.texSubImage2D($.TEXTURE_2D,Be,nt,Ot,qe,ze,se,_e,Y);$.pixelStorei($.UNPACK_ROW_LENGTH,De),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ae),$.pixelStorei($.UNPACK_SKIP_PIXELS,Ke),$.pixelStorei($.UNPACK_SKIP_ROWS,$e),$.pixelStorei($.UNPACK_SKIP_IMAGES,gt),Be===0&&te.generateMipmaps&&$.generateMipmap(me),Xe.unbindTexture()},this.initRenderTarget=function(R){w.get(R).__webglFramebuffer===void 0&&b.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?b.setTextureCube(R,0):R.isData3DTexture?b.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?b.setTexture2DArray(R,0):b.setTexture2D(R,0),Xe.unbindTexture()},this.resetState=function(){V=0,O=0,B=null,Xe.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var uu="/.netlify/functions/",Rd="deaddrop_v1",jx=new URLSearchParams(location.search),Mc=jx.has("preview"),Xt=i=>String(i??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Pr=i=>i?new Date(i).toLocaleDateString(void 0,{weekday:"short",month:"short",day:"numeric"}):"soon";function Sc(i){let e=Math.max(0,Math.ceil((Date.parse(i)-Date.now())/6e4)),t=Math.floor(e/1440),n=Math.floor(e%1440/60);return t?`${t}d ${n}h`:n?`${n}h ${e%60}m`:`${e}m`}var Qx=new Set("p b i u em strong br hr table thead tbody tr th td div span h3 h4 small ul ol li blockquote sup sub".split(" ")),e_=new Set(["class","style","colspan","rowspan"]),t_=new Set("script style iframe object embed link meta img svg form input button a video audio".split(" "));function fu(i){let e=document.createElement("template");return e.innerHTML=String(i||""),(function t(n){for(let s of[...n.childNodes]){if(s.nodeType===3)continue;if(s.nodeType!==1){s.remove();continue}let r=s.tagName.toLowerCase();if(t_.has(r)){s.remove();continue}if(t(s),!Qx.has(r)){s.replaceWith(...s.childNodes);continue}for(let o of[...s.attributes]){let a=o.name.toLowerCase();(!e_.has(a)||a==="style"&&/url\s*\(|expression|javascript:|@import|position\s*:\s*fixed/i.test(o.value))&&s.removeAttribute(o.name)}}})(e.content),e.innerHTML}async function Cd(i){if(!i)return null;let e=await fetch(uu+"dd-cases"+(Mc?"?preview=1":""),{credentials:"same-origin"});if(!e.ok)throw new Error("cases");let t=((await e.json()).cases||[]).find(r=>r.id===i);if(!t)return null;t.drops.forEach(r=>(r.docs||[]).forEach(o=>{o.html=fu(o.html)}));let n=()=>{try{return JSON.parse(localStorage.getItem(Rd)||"{}")||{}}catch{return{}}},s={seen:{},read:{},solved:{},hints:{},misses:{},notes:"",sus:{},accusation:null,debrief:{},...n()[i]||{}};return{case:t,state:s,save(){try{let r=n();r[i]=s,localStorage.setItem(Rd,JSON.stringify(r))}catch{}}}}async function du(i){let e=await fetch(uu+"dd-check",{method:"POST",headers:{"content-type":"application/json"},credentials:"same-origin",body:JSON.stringify({...i,preview:Mc})});if(!e.ok){let t=new Error("check");try{t.closed=!!(await e.json()).closed}catch{}throw t}return e.json()}function pu(i){let e=r=>Object.values(r).reduce((o,a)=>o+a,0),t=e(i.hints),n=e(i.misses),s=Math.max(0,100-t*8-n*5);return{score:s,hints:t,misses:n,rank:s>=95?"Chief of Detectives":s>=80?"Lead Investigator":s>=60?"Detective":s>=40?"Junior Detective":"Rookie"}}async function Id(i){let e=async s=>{try{let r=await fetch(s,{credentials:"same-origin"});return r.ok?await r.json():{}}catch{return{}}},[t,n]=await Promise.all([e("/api/auth/me"),e(uu+"dd-badges")]);return{me:t.user||null,badge:(n.badges||{})[i.id]||null}}var n_=Mc?"&preview=1":"",fs={text:i=>{location.href=`/deaddrop/?case=${encodeURIComponent(i||"")}&mode=text${n_}`},home:()=>{location.href="/deaddrop/"+(Mc?"?preview=1":"")}};function wc(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Bt,c=0;for(let d=0;d<i.length;++d){let p=i[d],h=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[g]===void 0&&(o[g]=[]),o[g].push(p.morphAttributes[g])}if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,d),c+=g}}if(t){let d=0,p=[];for(let h=0;h<i.length;++h){let g=i[h].index;for(let _=0;_<g.count;++_)p.push(g.getX(_)+d);d+=i[h].attributes.position.count}l.setIndex(p)}for(let d in r){let p=Pd(r[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,p)}for(let d in o){let p=o[d][0].length;if(p===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<p;++h){let g=[];for(let M=0;M<o[d].length;++M)g.push(o[d][M][h]);let _=Pd(g);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(_)}}return l}function Pd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new Yt(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let p=l/t;for(let h=0,g=d.count;h<g;h++)for(let _=0;_<t;_++){let M=d.getComponent(h,_);a.setComponent(h+p,_,M)}}else o.set(d.array,l);l+=d.count*t}return s!==void 0&&(a.gpuType=s),a}var Me=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})(),ds=3.5,ei=2.35,jn=1.3;function Lt(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Ps(s);return n&&(r.colorSpace=vn),r.anisotropy=8,r.wrapS=r.wrapT=fr,r}function Qn(i,e,t,n){return Lt(1024,1024,(s,r,o)=>{n&&(s.translate(r,0),s.rotate(Math.PI/2));let a=o/e;for(let l=0;l<e;l++){let c=-Me()*500;for(;c<r;){let d=n?3e3:420+Me()*420,p=i[2]+(Me()-.5)*t;s.fillStyle=`hsl(${i[0]+(Me()-.5)*5} ${i[1]}% ${p}%)`,s.fillRect(c,l*a,d,a),s.save(),s.beginPath(),s.rect(c,l*a,d,a),s.clip();for(let h=0;h<26;h++){s.strokeStyle=`rgba(${Me()>.6?"255,225,190":"0,0,0"},${Me()*.09})`,s.lineWidth=.6+Me()*1.6,s.beginPath();let g=l*a+Me()*a;s.moveTo(c,g),s.bezierCurveTo(c+d*.3,g+Me()*9-4,c+d*.6,g+Me()*9-4,c+d,g),s.stroke()}s.restore(),s.fillStyle="rgba(0,0,0,.6)",s.fillRect(c+d-2,l*a,3,a),c+=d}s.fillStyle="rgba(0,0,0,.62)",s.fillRect(0,l*a,r,3)}})}var an=(i,e,t,n=5)=>Lt(512,512,(s,r)=>{s.fillStyle=`hsl(${i} ${e}% ${t}%)`,s.fillRect(0,0,r,r);for(let o=0;o<900;o++){let a=4+Me()*38;s.fillStyle=`hsla(${i} ${e}% ${t+(Me()-.5)*n*2}% / .12)`;let l=Me()*r,c=Me()*r;for(let d of[-r,0,r])for(let p of[-r,0,r])s.beginPath(),s.arc(l+d,c+p,a,0,7),s.fill()}}),i_=()=>Lt(512,512,(i,e)=>{i.fillStyle="#25221f",i.fillRect(0,0,e,e);for(let t=0,n=0;t<512;t+=64,n++)for(let s=n%2*-64;s<512;s+=128)i.fillStyle=`hsl(25 7% ${27+Me()*13}%)`,i.beginPath(),i.roundRect(s+4,t+4,120,56,9),i.fill()}),_i=(i,e,t)=>Lt(1024,640,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),n.strokeStyle=e,n.lineWidth=16,n.strokeRect(34,34,s-68,r-68),n.lineWidth=4,n.strokeRect(66,66,s-132,r-132),n.fillStyle=e;for(let o=0;o<15;o++)for(let a of[50,r-50])n.save(),n.translate(80+o*62,a),n.rotate(.785),n.fillStyle=t,n.fillRect(-9,-9,18,18),n.restore();for(let o=0;o<5;o++)n.save(),n.translate(s/2+(o-2)*165,r/2),n.scale(1,1.5),n.rotate(.785),n.strokeStyle=t,n.lineWidth=8,n.strokeRect(-46,-46,92,92),n.fillStyle=e,n.fillRect(-24,-24,48,48),n.restore();for(let o=0;o<15e3;o++)n.fillStyle=`rgba(0,0,0,${Me()*.16})`,n.fillRect(Me()*s,Me()*r,3,1)});function Lr(i,e){let t=A=>new Ri({roughness:.82,...A}),n={floor:t({map:Qn([26,34,25],8,8),roughness:.62}),dark:t({map:Qn([20,38,17],6,5,!0),roughness:.5}),wall:t({map:an(150,10,33)}),wallS:t({map:an(8,34,25)}),wallL:t({map:an(212,24,27)}),wallB:t({map:Qn([32,15,34],8,10,!0)}),white:t({map:an(42,12,66,4)}),ceil:t({map:Qn([28,20,22],8,5)}),stone:t({map:i_()}),wood:t({map:Qn([25,42,27],4,6),roughness:.55}),brass:t({color:12160067,metalness:.85,roughness:.32}),iron:t({color:3816253,metalness:.7,roughness:.5}),black:t({color:1249810,roughness:.7}),green:t({color:2375727,roughness:.75}),leather:t({color:5907481,roughness:.42}),cream:t({color:13615778}),rope:t({color:10125913}),red:t({color:9314587,roughness:.5}),blue:t({color:2112867,roughness:.95}),rock:t({color:2434858,roughness:1,flatShading:!0}),glassy:t({color:3955262,roughness:.12,transparent:!0,opacity:.75}),hull:t({color:12171176,side:Jt,roughness:.6}),grey:t({color:5659228,roughness:.9})},s={x:0,z:0,ry:0,c:1,s:0},r=(A=0,D=0,U=0)=>{s={x:A,z:D,ry:U,c:Math.round(Math.cos(U)),s:Math.round(Math.sin(U))}},o=(A,D)=>[s.x+A*s.c+D*s.s,s.z-A*s.s+D*s.c],a={},l=[],c=[],d=[],p={},h=new Et,g=new Mn,_=new xn;function M(A,D,U,z,G,ne=0,ce=0,X=0,ie=0){let xe=D.index?D.toNonIndexed():D.clone();if(ie){let ve=xe.attributes.position,P=xe.attributes.normal,j=xe.attributes.uv;for(let L=0;L<ve.count;L++){let oe=Math.abs(P.getX(L)),ae=Math.abs(P.getY(L));j.setXY(L,(oe>.6?ve.getZ(L):ve.getX(L))*ie+(oe>.6?G:U)*ie,(ae>.6?ve.getZ(L)+G:ve.getY(L)+z)*ie)}}xe.applyMatrix4(h.compose(new W(o(U,G)[0],z,o(U,G)[1]),g.setFromEuler(_.set(ce,ne+s.ry,X,"YXZ")),new W(1,1,1)));for(let ve of Object.keys(xe.attributes))["position","normal","uv"].includes(ve)||xe.deleteAttribute(ve);(a[A]||=[]).push(xe)}let f=(A,D,U,z,G,ne,ce,X=0,ie={})=>M(A,new hn(D,U,z),G,ne,ce,X,ie.rx||0,ie.rz||0,ie.uv??.4),m=(A,D,U,z,G,ne,ce,X={})=>M(A,new Zt(D,U,z,X.s||18),G,ne,ce,X.ry||0,X.rx||0,X.rz||0),S=(A,D,U,z,G)=>M(A,new Gt(D,18,12),U,z,G),E=(A,D,U,z,G,ne,ce={})=>M(A,new Cn(D,U,8,28),z,G,ne,ce.ry||0,ce.rx||0),y=(A,D,U,z)=>{let[G,ne]=o(A,D),[ce,X]=s.c?[U,z]:[z,U];l.push([G-ce/2,G+ce/2,ne-X/2,ne+X/2])},I=(A,D,U,z,G,ne=!0)=>{let ce=new St(A,D);return ce.position.set(o(U,G)[0],z,o(U,G)[1]),ce.rotation.y=s.ry,ce.castShadow=ne,ce.receiveShadow=!0,i.add(ce),ce},N=(A,D,U,z,G,ne,ce=0,X=0,ie={})=>{let xe=new St(new on(D,U),t({map:A,roughness:.9,...ie}));return xe.position.set(o(z,ne)[0],G,o(z,ne)[1]),xe.rotation.set(X,ce+s.ry,0,"YXZ"),xe.receiveShadow=!0,i.add(xe),xe},k=(A,D,U,z,G,ne)=>Lt(D,U,ce=>{ce.fillStyle=z,ce.fillRect(0,0,D,U),ce.fillStyle=G,ce.textAlign="center",ce.textBaseline="middle",ce.font=ne,A.forEach((X,ie)=>ce.fillText(X,D/2,U*(ie+.5)/A.length+3,D-16))}),v=(A,D,U,z,G,ne=11)=>{let ce=new Lo(A,D,ne,1.7);return ce.position.set(o(U,G)[0],z,o(U,G)[1]),i.add(ce),ce},C=o;function K(A,D,U,z,G="dark",ne=ds,ce="dark"){let[X,ie,xe,ve]=A,P=D==="n"||D==="s",j=P?X:xe,L=P?ie:ve,oe=.14,ae={n:xe+oe/2,s:ve-oe/2,w:X+oe/2,e:ie-oe/2}[D],be=D==="n"||D==="w"?1:-1,fe=(Ze,ht,it,Dt,Wt,tn=oe,Kt=0)=>{if(it-ht<.01||Wt-Dt<.01)return;let On=(ht+it)/2,Xn=ae+Kt*be;P?f(Ze,it-ht,Wt-Dt,tn,On,(Dt+Wt)/2,Xn):f(Ze,tn,Wt-Dt,it-ht,Xn,(Dt+Wt)/2,On)},re=j,Fe=(Ze,ht)=>{G&&(fe(G,Ze,ht,0,1.05,.05,.08),fe(G,Ze,ht,1.05,1.13,.1,.1),fe(G,Ze,ht,0,.16,.09,.1))};for(let[Ze,ht,it,Dt,Wt]of U.sort((tn,Kt)=>tn[0]-Kt[0])){let tn=Ze-ht/2,Kt=Ze+ht/2;if(fe(z,re,tn,0,ne),fe(z,tn,Kt,Dt,ne),it>0&&fe(z,tn,Kt,0,it),Fe(re,tn-(Wt==="door"?.1:0)),Wt==="win"&&Fe(tn,Kt),fe(ce,tn-.1,tn,it,Dt+.1,.26,.02),fe(ce,Kt,Kt+.1,it,Dt+.1,.26,.02),fe(ce,tn-.1,Kt+.1,Dt,Dt+.12,.28,.03),Wt==="win"){fe(ce,tn-.12,Kt+.12,it-.06,it+.02,.34,.08),fe(ce,Ze-.025,Ze+.025,it,Dt,.05),fe(ce,tn,Kt,(it+Dt)/2-.025,(it+Dt)/2+.025,.05);let On=new St(new on(ht,Dt-it),p.pane);{let[Xn,Tn]=C(P?Ze:ae,P?ae:Ze);On.position.set(Xn,(it+Dt)/2,Tn)}On.rotation.y=(P?0:Math.PI/2)+s.ry,i.add(On)}re=Kt+0,Wt==="door"&&fe(ce,Kt,Kt+.1,0,Dt,.27,.02)}fe(z,re,L,0,ne),Fe(re+.1,L),fe(ce,j,L,ne-.14,ne,.1,.1)}p.pane=new Ri({color:9416908,transparent:!0,opacity:.13,roughness:.05,metalness:.2,side:Jt,depthWrite:!1});let V=[0,jn,0,ei,"door"],O=(A,D=1.5)=>[A,D,1.15,2.75,"win"],B={};function q(A,D,U,z,G,ne,ce="hall"){let X=new mn,ie=U-Math.cos(G)*jn/2,xe=z+Math.sin(G)*jn/2;X.position.set(ie,0,xe),X.rotation.y=G;let ve=new St(new hn(jn,ei,.07),n.wood);ve.position.set(jn/2,ei/2,0),ve.castShadow=ve.receiveShadow=!0,X.add(ve);for(let[oe,ae]of[[.62,.8],[1.65,.95]])for(let be of[.36,.94])for(let fe of[1,-1]){let re=new St(new hn(.4,ae,.03),n.dark);re.position.set(be,oe,fe*.035),X.add(re)}for(let oe of[1,-1]){let ae=new St(new Gt(.045,14,10),n.brass);ae.position.set(jn-.11,1.05,oe*.09),X.add(ae)}i.add(X);let P=new mn,j=k(["DROP "+D+"  SEALED   DROP "+D+"  SEALED"],1024,84,"#a3241f","#f7ead2","700 54px Oswald, sans-serif");for(let oe of[.5,-.5]){let ae=new St(new on(1.72,.14),t({map:j,side:Jt,emissive:5902348,emissiveIntensity:.35}));ae.rotation.z=oe,ae.position.z=oe>0?.012:0,P.add(ae)}let L=.17;P.position.set(U+Math.sin(G)*L,1.45,z+Math.cos(G)*L),P.rotation.y=G,i.add(P),B[A]={g:X,tape:P,base:G,ry:G,swing:ne,open:!1,k:0,drop:D,x:U,z},Z({kind:"door",id:A,room:ce,x:U+Math.sin(G)*.2,y:1.35,z:z+Math.cos(G)*.2,r:.85,reach:3})}function Z(A){[A.x,A.z]=o(A.x,A.z);let D=new St(new Gt(A.r||.4,8,6),new en({visible:!1}));return D.position.set(A.x,A.y,A.z),D.userData.pick=A,i.add(D),A.mesh=D,c.push(A),A}let H={};for(let A of["typed","hand"])H[A]=Lt(256,352,(D,U,z)=>{if(D.fillStyle="#efe6d2",D.fillRect(0,0,U,z),D.strokeStyle=D.fillStyle="#40362e",A==="typed"){D.fillRect(26,26,150,12);for(let G=62;G<320;G+=17)D.fillRect(26,G,120+Me()*84,4)}else{D.lineWidth=3;for(let G=46;G<320;G+=30){D.beginPath(),D.moveTo(26,G);for(let ne=26;ne<150+Me()*70;ne+=9)D.lineTo(ne,G+Me()*11-5);D.stroke()}}});let u={typed:t({map:H.typed,emissive:7036745,emissiveIntensity:.35,side:Jt}),hand:t({map:H.hand,emissive:7036745,emissiveIntensity:.35,side:Jt})},x=Lt(64,64,A=>{A.translate(32,32),A.rotate(.785),A.fillStyle="#d9a441",A.fillRect(-15,-15,30,30),A.fillStyle="#2a2015",A.fillRect(-6,-6,12,12)});function T(A,D){let U=new ns(new Rs({map:x,depthWrite:!1,transparent:!0}));U.scale.setScalar(.13),U.position.set(A.x,D,A.z),U.userData.y=D,i.add(U),A.marker=U}function ee(A,D,U,z,G,ne=0,ce=!1){let X=ge(A);if(!X)return null;let ie=new St(new on(.32,.44),u[X.style]);ie.rotation.set(ce?0:-Math.PI/2,ne,0,"YXZ"),ie.position.set(U,z,G),ie.receiveShadow=!0,i.add(ie),T(Z({kind:"doc",id:X.id,room:D,x:U,y:z,z:G,r:.36}),z+(ce?.38:.34))}let ge=A=>e.docs.find(D=>(D.prop||D.id)===A),Se=(A,D,U,z,G,ne,ce)=>{let X=ge(A);X&&T(Z({kind:"doc",id:X.id,room:D,x:U,y:z,z:G,r:ne}),ce)};function Ie(A,D,U,z,G,ne=.76,ce=0,X=.06){f(A,z,X,G,D,ne-X/2,U,ce);let ie=Math.cos(ce),xe=Math.sin(ce);for(let j of[-1,1])for(let L of[-1,1]){let oe=j*(z/2-.07),ae=L*(G/2-.07);f(A,.07,ne-X,.07,D+oe*ie+ae*xe,(ne-X)/2,U-oe*xe+ae*ie,ce)}let ve=Math.abs(z*ie)+Math.abs(G*xe),P=Math.abs(z*xe)+Math.abs(G*ie);y(D,U,ve,P)}function Ye(A,D,U,z="wood"){let G=Math.cos(U),ne=Math.sin(U),ce=(X,ie,xe,ve,P,j,L=z)=>f(L,ve,P,j,A+X*G+xe*ne,ie,D-X*ne+xe*G,U);ce(0,.45,0,.44,.05,.44);for(let X of[-1,1])for(let ie of[-1,1])ce(X*.19,.22,ie*.19,.045,.44,.045);for(let X of[-1,1])ce(X*.19,.75,-.2,.045,.6,.045);for(let X of[.65,.82,.98])ce(0,X,-.2,.36,.08,.03);y(A,D,.46,.46)}let ct=new Rs({map:Lt(128,128,A=>{let D=A.createRadialGradient(64,64,0,64,64,64);D.addColorStop(0,"rgba(255,196,96,.95)"),D.addColorStop(.25,"rgba(255,150,50,.38)"),D.addColorStop(1,"rgba(255,120,20,0)"),A.fillStyle=D,A.fillRect(0,0,128,128)}),blending:Us,transparent:!0,depthWrite:!1}),ye=new Ri({color:854794,transparent:!0,opacity:.9,roughness:.2,depthWrite:!1}),Te=new en({color:16751135,toneMapped:!1,transparent:!0,depthWrite:!1}),Ce=new Ri({color:16770749,transparent:!0,opacity:.26,roughness:.08,depthWrite:!1});function le(A,D,U,z=!0,G=1){m("brass",.075*G,.09*G,.1*G,A,D+.05*G,U),m("brass",.035*G,.06*G,.05*G,A,D+.125*G,U);let ne=I(new Ds([[.045,0],[.068,.07],[.055,.14],[.034,.24]].map(ce=>new Ge(ce[0]*G,ce[1]*G)),18),z?Ce:ye,A,D+.15*G,U,!1);if(ne.renderOrder=2,z){let ce=I(new Gt(.03*G,12,10),Te,A,D+.24*G,U,!1);ce.scale.y=2.3,ce.renderOrder=4;let X=new ns(ct);X.scale.setScalar(.6*G),X.position.set(o(A,U)[0],D+.25*G,o(A,U)[1]),X.renderOrder=3,i.add(X)}}function et(A,D,U,z,G=0,ne="x"){let ce=-z/2,X=["leather","green","blue","black","cream","red"];for(;ce<z/2-.05;){let ie=.028+Me()*.038,xe=.2+Me()*.09;Me()>.07&&f(X[Me()*6|0],ne==="x"?ie:.17,xe,ne==="x"?.17:ie,A+(ne==="x"?ce:0),D+xe/2,U+(ne==="x"?0:ce)),ce+=ie+.004}}let Qe=A=>k([String(A)],64,64,"#d9c78f","#241c12","700 46px Oswald, sans-serif");function Ft(A,D,U,z,G,ne,ce){f("brass",ne%Math.PI?.04:z+.1,G+.1,ne%Math.PI?z+.1:.04,A,D,U),N(ce,z,G,A+Math.sin(ne)*.026,D,U+Math.cos(ne)*.026,ne)}let tt=A=>Lt(384,256,(D,U,z)=>{let G=D.createLinearGradient(0,0,0,z);G.addColorStop(0,`hsl(${A} 22% 48%)`),G.addColorStop(.55,`hsl(${A+14} 30% 62%)`),G.addColorStop(.56,`hsl(${A+8} 28% 25%)`),G.addColorStop(1,`hsl(${A} 34% 13%)`),D.fillStyle=G,D.fillRect(0,0,U,z),D.fillStyle="#211d1b",D.beginPath(),D.moveTo(120,142),D.lineTo(256,142),D.lineTo(236,166),D.lineTo(140,166),D.fill(),D.fillRect(186,70,4,74),D.fillRect(150,124,62,18),D.fillRect(206,98,13,28);for(let ne=0;ne<70;ne++)D.fillStyle=`rgba(255,255,255,${Me()*.16})`,D.fillRect(Me()*U,146+Me()*110,12+Me()*34,1.5)});function bt(A,D){f("stone",.5,1.25,.62,A-.95,.62,D),f("stone",.5,1.25,.62,A+.95,.62,D),f("stone",2.4,.32,.62,A,1.36,D),f("stone",2.05,1.9,.42,A,2.5,D-.08),f("stone",2.7,.09,1,A,.045,D+.25),f("black",1.45,1.2,.1,A,.62,D-.24),f("dark",2.8,.1,.56,A,1.57,D+.08),y(A,D+.1,2.6,.9);let U=[];for(let G=0;G<4;G++)m("dark",.06,.07,.8,A-.15+G*.1,.18+G%2*.1,D+G%3*.07,{rz:1.5+G%2*.25,ry:G*.3});let z=I(new Gt(.24,14,8),new Ri({color:1705988,emissive:16730642,emissiveIntensity:1.5,roughness:1}),A,.12,D,!1);z.scale.set(1.7,.45,.8),m("iron",.012,.012,.8,A+1.35,.5,D+.35,{rz:.12}),m("iron",.012,.012,.8,A+1.43,.5,D+.33,{rz:.06}),m("iron",.13,.15,.05,A+1.39,.12,D+.34),d.push(G=>{z.material.emissiveIntensity=1.4+.4*Math.sin(G*3.1)+.2*Math.sin(G*7.7)})}let rt=()=>{};function He(A,D,U){f("wood",3.1,1.75,.06,A,1.98,D-.03);let z={},G=e.suspects.slice(0,8),ne=G.length,ce=Math.min(372,1480/ne),X=Math.min(1,ce/300),ie=(P,j,L)=>{if(j=String(j||""),P.measureText(j).width<=L*1.25)return j;for(;j&&P.measureText(j+"\u2026").width>L*1.25;)j=j.slice(0,-1);return j.trim()+"\u2026"},xe=(P,j,L)=>{P.fillStyle="#8b6840",P.fillRect(0,0,j,L);for(let ae=0;ae<9e3;ae++)P.fillStyle=`rgba(${Me()>.5?"40,24,10":"225,185,130"},${Me()*.25})`,P.fillRect(Me()*j,Me()*L,3+Me()*4,3);P.textAlign="center";let oe=G.map((ae,be)=>[j/2+(be-(ne-1)/2)*ce,510,ae]);P.fillStyle="#efe6d2",P.fillRect(j/2-230,50,460,130),P.fillStyle="#2a2420",P.font="700 52px Oswald",P.fillText("Who did it?",j/2,107),P.font='34px "Special Elite"',P.fillText(ie(P,e.title,420),j/2,160,420),P.strokeStyle="#b3241d",P.lineWidth=6;for(let[ae,be]of oe)P.beginPath(),P.moveTo(j/2,178),P.lineTo(ae,be-160*X),P.stroke();oe.forEach(([ae,be,fe],re)=>{P.save(),P.translate(ae,be),P.scale(X,X),P.save(),P.rotate((re%2?1:-1)*.025),P.fillStyle="#f1ead9",P.fillRect(-135,-170,270,390),P.fillStyle="#4b4a47",P.fillRect(-115,-150,230,240),P.fillStyle="#1e1d1c",P.beginPath(),P.arc(0,-52,48,0,7),P.fill(),P.beginPath(),P.ellipse(0,78,88,78,0,Math.PI,0),P.fill(),P.fillStyle="#efe6d2",P.font="700 40px Oswald",P.fillText(fe.init||"",0,-38),P.fillStyle="#2a2420",P.font="700 42px Oswald",P.fillText(fe.name||"",0,145,250),P.font='30px "Special Elite"',P.fillText(ie(P,fe.role,250),0,186,250),P.restore(),P.fillStyle="#c8312b",P.beginPath(),P.arc(0,-160,13,0,7),P.fill(),z[fe.id]===1&&(P.strokeStyle="#c8241d",P.lineWidth=13,P.beginPath(),P.ellipse(0,-25,165,185,-.12,0,6.6),P.stroke()),z[fe.id]===2&&(P.strokeStyle="#1c1a19",P.lineWidth=15,P.lineCap="round",P.beginPath(),P.moveTo(-115,-145),P.lineTo(115,85),P.moveTo(115,-145),P.lineTo(-115,85),P.stroke()),P.restore()})},ve=Lt(1536,830,xe);rt=P=>{z=P;let j=ve.image;xe(j.getContext("2d"),j.width,j.height),ve.needsUpdate=!0},N(ve,2.94,1.59,A,1.98,D+.005),p.board=v(16771532,4.5,A,2.7,D+1.8,7.5),Z({kind:"board",id:"board",room:U,x:A,y:1.9,z:D+.1,r:1,reach:3.4})}let Nt=(A,D,U)=>Lt(256,256,z=>{z.fillStyle=U,z.fillRect(0,0,256,256),z.translate(128,128),z.fillStyle="#1d1712",z.font="700 30px Oswald",z.textAlign="center",z.textBaseline="middle";for(let ne=1;ne<=12;ne++)z.fillText(ne,Math.sin(ne*Math.PI/6)*96,-Math.cos(ne*Math.PI/6)*96+2);let G=(ne,ce,X)=>{z.save(),z.rotate(ne),z.fillRect(-X/2,-ce,X,ce+12),z.restore()};G((A%12+D/60)*Math.PI/6,54,12),G(D*Math.PI/30,84,7),z.beginPath(),z.arc(0,0,9,0,7),z.fill()});function $(A,D,U){let z=Math.cos(U),G=Math.sin(U),ne=(ce,X,ie,xe,ve,P)=>f("leather",xe,ve,P,A+ce*z+ie*G,X,D-ce*G+ie*z,U);ne(0,.28,0,.82,.34,.8),ne(0,.5,.05,.6,.14,.66),ne(0,.78,-.34,.8,.75,.18),ne(-.38,.5,.02,.16,.4,.8),ne(.38,.5,.02,.16,.4,.8),y(A,D,.95,.95)}let Ee=Lt(512,1024,A=>{A.strokeStyle="#f3efe2",A.lineWidth=17,A.lineJoin="round",A.lineCap="round",A.beginPath(),A.arc(270,120,66,2.2,7.3),A.stroke(),A.beginPath(),A.moveTo(222,176),A.lineTo(150,226),A.lineTo(52,150),A.lineTo(24,196),A.lineTo(150,330),A.lineTo(176,560),A.lineTo(120,920),A.lineTo(180,944),A.lineTo(262,640),A.lineTo(368,900),A.lineTo(424,868),A.lineTo(338,540),A.lineTo(352,330),A.lineTo(452,478),A.lineTo(496,446),A.lineTo(390,236),A.lineTo(310,178),A.stroke()});function Pe(A,D,U,z){let G=k([String(A)],128,128,"#dba528","#1b1507","700 96px Oswald");for(let ne of[0,Math.PI]){let ce=N(G,.2,.24,D+Math.sin(z+ne)*.055,.115,U+Math.cos(z+ne)*.055,z+ne,-.42,{side:Jt})}}let Pt=new St(new Gt(150,32,16),new Un({side:Sn,depthWrite:!1,fog:!1,uniforms:{flash:{value:0},hor:{value:new W(.03,.052,.082)},zen:{value:new W(.006,.011,.022)}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float flash;uniform vec3 hor;uniform vec3 zen;void main(){float h=clamp(p.y,0.,1.);vec3 c=mix(hor,zen,smoothstep(0.,.45,h));float n=sin(p.x*9.+sin(p.z*7.)*2.)*sin(p.y*16.+p.x*5.);c+=n*.0035;c+=flash*vec3(.34,.42,.58)*(1.-h*.7);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));i.add(Pt),p.sky=Pt.material.uniforms.flash;function Xe(A,D){let z=new Float32Array(9e3);for(let X=0;X<1500;X++){let ie,xe;do ie=(Me()-.5)*46,xe=(Me()-.5)*46;while(A(ie,xe));let ve=Me()*9;z.set([ie,ve,xe,ie+.02,ve+.42,xe],X*6)}let G=new Bt;G.setAttribute("position",new Yt(z,3));let ne=new _o(G,new br({color:10336460,transparent:!0,opacity:.3,depthWrite:!1}));ne.frustumCulled=!1,i.add(ne);let ce=0;d.push(X=>{let ie=Math.min(X-ce,.1)*13;ce=X;for(let xe=0;xe<1500;xe++){let ve=z[xe*6+1]-ie;ve<-1&&(ve+=9.5),z[xe*6+1]=ve,z[xe*6+4]=ve+.42}G.attributes.position.needsUpdate=!0})}let F={};function w(){for(let[D,U]of Object.entries(a)){let z=new St(wc(U),n[D]);z.castShadow=z.receiveShadow=!0,z.matrixAutoUpdate=!1,i.add(z),U.forEach(G=>G.dispose())}i.add(p.hemi=new Co(9414333,4863268,.62));let A=Object.fromEntries(Object.entries(p).filter(([D,U])=>U.isPointLight&&F[D]!==0).map(([D,U])=>[D,U.intensity]));d.push(D=>{let U=0;for(let z in A){U++;let G=F[z]??.055;p[z].intensity=A[z]*(1+G*(Math.sin(D*(5.1+U))*.5+Math.sin(D*(11.3+U*1.7))*.5))}})}function b(A,D){for(let U of d)U(A);for(let U in B){let z=B[U];if(z.open&&z.k<1){z.k=Math.min(1,z.k+D*.8);let G=1-(1-z.k)**3;z.g.rotation.y=z.base+G*z.swing}z.open&&z.tape.visible&&(z.tape.position.y-=D*2.6,z.tape.rotation.x+=D*2,z.tape.position.y<.1&&(z.tape.visible=!1))}for(let U of c)U.marker?.visible&&(U.marker.position.y=U.marker.userData.y+Math.sin(A*2+U.x)*.02)}return{dome:Pt,M:n,S:p,std:t,buckets:a,obstacles:l,picks:c,anim:d,flick:F,setFrame:r,at:o,add:M,box:f,cyl:m,sph:S,tor:E,block:y,mesh:I,plane:N,text:k,light:v,wall:K,door:V,win:O,doors:B,hang:q,pick:Z,marker:T,docFor:ge,paper:ee,look:Se,table:Ie,chair:Ye,glowM:ct,flameM:Te,lamp:le,books:et,tagT:Qe,framed:Ft,seaPic:tt,hearth:bt,board:He,setMarks:A=>rt(A),face:Nt,arm:$,outT:Ee,tent:Pe,weather:Xe,finish:w,update:b}}var mt={x:0,z:-10.4,r:5},Xo={hall:[-6,6,-5,5],study:[-14.2,-6,-4,4],lounge:[6,15,-4.5,4.5],boat:[-5,5,5,14],lantern:null};function Ld(i,e){let t=Lr(i,e),{M:n,S:s,std:r,obstacles:o,picks:a,anim:l,flick:c,add:d,box:p,cyl:h,sph:g,tor:_,block:M,mesh:f,plane:m,light:S,door:E,win:y,doors:I,hang:N,pick:k,paper:v,look:C,table:K,chair:V,flameM:O,lamp:B,books:q,tagT:Z,framed:H,seaPic:u,hearth:x,board:T,face:ee,arm:ge,outT:Se,tent:Ie}=t,Ye=(P,...j)=>t.wall(Xo[P],...j);Ye("hall","n",[[...E]],"wall"),Ye("hall","s",[[...E],y(-3.6)],"wall"),Ye("hall","w",[[...E]],"wall"),Ye("hall","e",[[...E]],"wall"),Ye("study","e",[[...E]],"wallS"),Ye("study","w",[y(0,2)],"wallS"),Ye("study","n",[],"wallS"),Ye("study","s",[y(-10)],"wallS"),Ye("lounge","w",[[...E]],"wallL"),Ye("lounge","e",[y(-2.2),y(2.2)],"wallL"),Ye("lounge","n",[],"wallL"),Ye("lounge","s",[y(10.5,2.2)],"wallL"),Ye("boat","n",[[...E]],"wallB",null),Ye("boat","s",[y(-2.6),y(2.6)],"wallB",null),Ye("boat","w",[],"wallB",null),Ye("boat","e",[],"wallB",null);for(let P of["hall","study","lounge","boat"]){let[j,L,oe,ae]=Xo[P];p(P==="boat"?"grey":"floor",L-j,.2,ae-oe,(j+L)/2,-.1,(oe+ae)/2,0,{uv:.34}),p("ceil",L-j,.2,ae-oe,(j+L)/2,ds+.1,(oe+ae)/2,0,{uv:.34});for(let be=j+1.5;be<L;be+=2.4)p("dark",.18,.2,ae-oe,be,ds-.1,(oe+ae)/2)}let ct=20;d("white",new Zt(mt.r+.1,mt.r+.1,.2,40),mt.x,-.1,mt.z),d("ceil",new Zt(mt.r+.3,mt.r+.3,.2,40),mt.x,4.3,mt.z);for(let P=0;P<ct;P++){let j=P/ct*2*Math.PI,L=2*mt.r*Math.tan(Math.PI/ct)+.03,oe=mt.x+Math.sin(j)*mt.r,ae=mt.z+Math.cos(j)*mt.r;if(P===0){p("white",L,4.3-ei,.14,oe,(4.3+ei)/2,ae,j),p("white",.16,ei,.3,-.73,ei/2,-5.3),p("white",.16,ei,.3,.73,ei/2,-5.3),p("white",1.6,.1,.5,0,ei+.02,-5.2);continue}p("white",L,1,.14,oe,.5,ae,j),p("dark",L+.02,.07,.28,oe,1.02,ae,j),p("white",L,.5,.14,oe,4.05,ae,j),p("dark",L,.07,.2,oe,3.8,ae,j);let be=new St(new on(L,2.8),s.pane);be.position.set(oe,2.4,ae),be.rotation.y=j,i.add(be);let fe=j+Math.PI/ct;p("iron",.07,2.8,.1,mt.x+Math.sin(fe)*mt.r*1.012,2.4,mt.z+Math.cos(fe)*mt.r*1.012,fe)}h("iron",.7,.9,.35,mt.x,.18,mt.z,{s:32}),h("iron",.42,.5,.9,mt.x,.75,mt.z,{s:24}),h("brass",.82,.82,.1,mt.x,1.24,mt.z,{s:40}),h("brass",.62,.82,.12,mt.x,3.12,mt.z,{s:40}),h("brass",.1,.55,.35,mt.x,3.34,mt.z,{s:32}),o.push([mt.x-.85,mt.x+.85,mt.z-.85,mt.z+.85]);let ye=[];for(let P=0;P<=14;P++){let j=P/14*1.78,L=.54+.22*Math.sin(P/14*Math.PI);ye.push(new Ge(L+.05,j),new Ge(L-.015,j+.1))}let Te=new mn;Te.position.set(mt.x,1.3,mt.z),i.add(Te),Te.add(new St(new Ds(ye,48),new Ao({color:14282726,transparent:!0,opacity:.42,roughness:.06,metalness:.1,clearcoat:1,side:Jt,depthWrite:!1,emissive:16766346,emissiveIntensity:.16})));for(let P=0;P<8;P++){let j=new St(new Zt(.018,.018,1.8,6),n.brass),L=P/8*6.283;j.position.set(Math.sin(L)*.8,.9,Math.cos(L)*.8),Te.add(j)}let Ce=new St(new Gt(.13,16,12),new en({color:16769700}));Ce.position.y=.9,Te.add(Ce);let le=Lt(8,256,(P,j,L)=>{let oe=P.createLinearGradient(0,0,0,L);oe.addColorStop(0,"#6b5a38"),oe.addColorStop(.35,"#241e12"),oe.addColorStop(1,"#000"),P.fillStyle=oe,P.fillRect(0,0,j,L)}),et=[];for(let P of[1,-1]){let L=new Zt(.35,2.6,34,24,1,!0);L.translate(0,-34/2,0),L.rotateX(-Math.PI/2*P);let oe=new St(L,new en({map:le,blending:Us,transparent:!0,depthWrite:!1,side:Jt,fog:!1,opacity:.55}));oe.position.y=.9,Te.add(oe),et.push(oe)}l.push(P=>{Te.rotation.y=P*.28}),N("study",2,-6,0,Math.PI/2,1.85),N("lounge",3,6,0,-Math.PI/2,1.85),N("boat",4,0,5,Math.PI,1.85),N("lantern",5,0,-5,0,1.75),m(_i("#5f1d19","#c0a16c","#22364a"),5.6,3.3,0,.012,.2,0,-Math.PI/2);let Qe=-3.4,Ft=-4.62;x(Qe,Ft),[[-1.1,1],[-.62,0],[-.05,1],[.5,1],[1.08,0]].forEach(([P,j])=>B(Qe+P,1.62,Ft+.1,!!j,1.25)),s.hearth=S(16754257,24,Qe,2.15,Ft+1.1,12),s.fire=S(16734750,9,Qe,.6,Ft+.75,7),C("lamps","hall",Qe-.3,1.85,Ft+.15,.5,2.28),v("cipher","hall",Qe+1,1.33,Ft+.325,0,!0),a.at(-1).marker.userData.y=1.02,H(-5.8,2.15,-2.75,1.15,.78,Math.PI/2,u(205)),H(5.8,2.15,2.6,1.15,.78,-Math.PI/2,u(28)),T(3.4,-4.8,"hall"),K("wood",4.5,-1.95+5,2.1,.75,.98),p("dark",2,.8,.06,4.5,.5,3.4),B(5.25,.98,3.05,!0,1.1),q(4.15,.98,3.18,.3),v("register","hall",4.72,.985,2.95),s.desk=S(16756837,9,4.9,1.75,2.7,7),p("dark",.56,.45,.36,-5.62,.22,3.2,Math.PI/2),p("dark",.42,1.25,.28,-5.62,1.05,3.2,Math.PI/2),p("dark",.58,.58,.36,-5.62,1.95,3.2,Math.PI/2),M(-5.6,3.2,.5,.7),m(ee(6,25,"#d8cba7"),.46,.46,-5.425,1.95,3.2,Math.PI/2),p("wood",.5,.07,1.7,-5.45,.47,1.75-0,0);for(let P of[1.05,2.45])p("wood",.45,.44,.07,-5.45,.22,P);M(-5.45,1.75,.55,1.8),v("report","hall",-5.42,.515,1.7,Math.PI/2),m(_i("#24372e","#b89a62","#6d211b"),4.2,2.6,-10.2,.012,.2,0,-Math.PI/2);let tt=-10.4;p("wood",2.1,.07,.95,tt,.77,-.5),p("dark",.5,.72,.85,tt-.75,.37,-.5),p("dark",.5,.72,.85,tt+.75,.37,-.5),p("dark",1,.5,.05,tt,.48,-.88);for(let P of[-1,1])for(let j of[.2,.43,.64])p("wood",.42,.17,.03,tt+P*.75,j,-.06),g("brass",.018,tt+P*.75,j,-.035);M(tt,-.5,2.1,.95),V(tt,.52,Math.PI),B(tt-.8,.805,-.65,!0,1.4),s.study=S(16757086,22,tt-.5,1.75,-.3,11),v("ledger","study",tt+.1,.812,-.42,Math.PI),p("black",.42,.1,.38,tt+.72,.86,-.5),p("black",.4,.12,.14,tt+.72,.95,-.6),h("black",.035,.035,.5,tt+.72,1.03,-.6,{rz:Math.PI/2});for(let P=0;P<3;P++)for(let j=0;j<9;j++)h("cream",.014,.014,.015,tt+.56+j*.04,.92-P*.008,-.44+P*.045,{s:8});v("letter","study",tt+.72,1.25,-.63,0,!0),a.at(-1).mesh.position.y=1.12;for(let P of[-13.05,-11.35,-8.6]){p("dark",1.6,2.6,.05,P,1.3,-3.8);for(let j of[-1,1])p("dark",.05,2.6,.32,P+j*.8,1.3,-3.68);for(let j=.06;j<2.7;j+=.5)p("dark",1.6,.04,.32,P,j,-3.68),j<2.4&&q(P,j+.02,-3.66,1.42);M(P,-3.68,1.65,.4)}p("green",.52,1.35,.6,-7,.68,3.4);for(let P of[.25,.68,1.1])p("grey",.44,.36,.02,-7,P,3.09),p("brass",.14,.025,.03,-7,P+.06,3.07);M(-7,3.4,.55,.65),v("will","study",-7,1.362,3.38),h("wood",.03,.2,.72,-13.2,.36,2.7),d("blue",new Gt(.32,24,16),-13.2,1.1,2.7),_("brass",.37,.014,-13.2,1.1,2.7,{ry:.5}),M(-13.2,2.7,.7,.7),H(-7.6,2.15,-3.82,.8,.56,0,u(190)),ge(-12.7,.4,Math.PI/2),m(_i("#1f3049","#b99b67","#7c2a21"),4.8,3,10.4,.012,.6,0,-Math.PI/2),p("dark",3.6,1.05,.6,11.6,.53,-3),p("wood",3.8,.07,.75,11.6,1.09,-3),M(11.6,-3,3.8,.8),M(11.6,-4.1,3.8,.7);for(let P of[1.45,1.95,2.45]){p("wood",3.4,.05,.26,11.6,P,-4.22);for(let j=10.05;j<13.2;j+=.17+Me()*.13)if(!(P>1.9&&Math.abs(j-11.6)<.48)){let L=.22+Me()*.08;h(["glassy","glassy","leather","cream"][Me()*4|0],.038,.04,L,j,P+.025+L/2,-4.22,{s:10}),h("black",.014,.02,.08,j,P+.06+L,-4.22,{s:8})}}for(let P of[10.4,11.6,12.8])h("leather",.19,.19,.08,P,.76,-2.15),h("iron",.025,.025,.72,P,.36,-2.15),h("iron",.17,.19,.03,P,.02,-2.15),M(P,-2.15,.36,.36);h("black",.3,.3,.07,11.6,2.27,-4.1,{rx:Math.PI/2,s:36});let bt=new St(new mi(.265,36),r({map:ee(12,20,"#e6dcc0"),emissive:6248255,emissiveIntensity:.4,emissiveMap:null}));bt.position.set(11.6,2.27,-4.06),i.add(bt),C("clock","lounge",11.6,2.27,-3.9,.4,2.75),a.at(-1).reach=3.6,K("wood",8,-3.7,.95,.55,.72),p("wood",.82,.55,.36,8,1,-3.75),p("rope",.36,.3,.02,7.82,1.04,-3.56);for(let P=0;P<6;P++)p("dark",.34,.012,.012,7.82,.92+P*.05,-3.545);p("black",.3,.1,.02,8.2,1.14,-3.56);for(let P of[8.1,8.3])h("brass",.035,.035,.04,P,.92,-3.55,{rx:Math.PI/2});for(let P=0;P<8;P++)p("black",.025,.1,.025,7.45-P*.028,.62-P*.075,-3.95);C("radio","lounge",8,1.02,-3.6,.42,1.5),p("leather",2.3,.36,.85,10.4,.3,2.55),p("leather",2.3,.75,.2,10.4,.72,2.95);for(let P of[9.2,11.6])p("leather",.2,.5,.9,P,.5,2.53);for(let P of[9.75,10.4,11.05])p("leather",.62,.14,.68,P,.54,2.45);M(10.4,2.6,2.7,1.1),K("wood",10.4,.9,1.35,.7,.46),v("womenst","lounge",10.15,.465,.9,.15),h("cream",.03,.03,.16,10.8,.54,.95),h("brass",.07,.08,.02,10.8,.47,.95);let rt=f(new Gt(.018,8,8),O,10.8,.655,.95,!1);rt.scale.y=2,ge(13.3,.5,-Math.PI/2),K("wood",13.45,1.65,.55,.55,.6),v("pellst","lounge",13.42,.605,1.6,-Math.PI/2),B(12.9,1.125,-3,!0,1.3),s.lounge=S(16758899,20,11.2,1.9,-.4,12),s.bar=S(16754256,7,12.7,1.75,-2.5,6),p("grey",.62,.85,.12,7.5,1.6,4.27);for(let P=0;P<6;P++)p("black",.06,.11,.03,7.32+P%3*.18,1.72+(P/3|0)*.18,4.2);v("panel","lounge",7.5,1.4,4.195,Math.PI,!0),H(14.8,1.95,0,.9,.62,-Math.PI/2,u(220));let He=[],Nt=[],$=24,Ee=12;for(let P=0;P<=$;P++)for(let j=0;j<=Ee;j++){let L=P/$,oe=j/Ee*2-1,ae=.66*Math.pow(Math.sin(Math.PI*(.18+L*.82)),.55)*(L>.995?.02:1),be=.5*(1-.35*L*L),fe=.16*(L-.4)**2*2;if(He.push(ae*Math.sin(oe*1.57),-be*Math.cos(oe*1.57)**.8+fe,(L-.5)*3.3),P<$&&j<Ee){let re=P*(Ee+1)+j;Nt.push(re,re+1,re+Ee+1,re+1,re+Ee+2,re+Ee+1)}}let Pe=new Bt;Pe.setAttribute("position",new pt(He,3)),Pe.setIndex(Nt),Pe.computeVertexNormals();let Pt=f(Pe,n.hull,-1.7,1.08,10.4);Pt.rotation.y=0;for(let P of[-1,1]){let j=[];for(let oe=0;oe<=$;oe++){let ae=(oe*(Ee+1)+(P>0?Ee:0))*3;j.push(new W(He[ae],He[ae+1],He[ae+2]))}let L=f(new To(new Sr(j),40,.03,6),n.wood,-1.7,1.08,10.4)}for(let P of[9.6,10.5,11.2])p("wood",1.12,.04,.24,-1.7,.92,P);p("wood",.82,.5,.05,-1.7,.84,8.77);for(let P of[9.4,11.3]){p("wood",1.2,.1,.12,-1.7,.5,P);for(let j of[-1,1])p("wood",.08,.75,.08,-1.7+j*.42,.3,P,0,{rz:j*.22})}M(-1.7,10.4,1.5,3.4),p("iron",.8,.12,.6,3.6,.06,11.6);for(let P of[3.3,3.9])p("iron",.07,.75,.45,P,.48,11.6);h("rope",.19,.19,.5,3.6,.62,11.6,{rz:Math.PI/2});for(let P=0;P<9;P++)_("rope",.195,.02,3.38+P*.055,.62,11.6,{ry:Math.PI/2});h("iron",.28,.28,.05,3.96,.62,11.6,{rz:Math.PI/2,s:24}),p("brass",.26,.055,.055,3.17,.62,11.6),M(3.6,11.6,.95,.75),C("winch","boat",3.45,.66,11.6,.5,1.12),p("wood",.05,.16,3.5,4.83,1.86,8.2);let Xe=(P,j,L)=>{let oe=new Zt(.13,.29,1.02,14,6,!1),ae=oe.attributes.position;for(let be=0;be<ae.count;be++){let fe=ae.getY(be),re=Math.atan2(ae.getZ(be),ae.getX(be));ae.setX(be,ae.getX(be)*.48*(1+.12*Math.sin(re*6)*(.5-fe))),ae.setZ(be,ae.getZ(be)*(1+.1*Math.sin(re*5)*(.5-fe)))}oe.computeVertexNormals(),d(j,oe,4.68,1.27,P);for(let be of[-1,1])d(j,new Zt(.065,.06,.7,10),4.68,1.3,P+be*.25,0,be*-.12);d(j,new Cn(.1,.045,8,16),4.68,1.77,P,0,Math.PI/2)};n.wet=r({color:1321548,roughness:.22}),["cream","green","black","wet",null].forEach((P,j)=>{let L=6.8+j*.7;h("brass",.016,.016,.13,4.77,1.84,L,{rz:Math.PI/2,s:8}),m(Z(j+1),.13,.13,4.8,2.02,L,-Math.PI/2),P&&Xe(L,P)});let F=f(new mi(.48,28),r({color:2831932,roughness:.06,metalness:.1,transparent:!0,opacity:.75}),4.42,.008,8.9,!1);F.rotation.x=-Math.PI/2,F.scale.set(.75,1.15,1);let w=f(new Gt(.014,6,6),r({color:11455453,roughness:.05,emissive:3362911}),4.6,.7,8.9,!1);l.push(P=>{let j=P*.8%1;w.position.y=.74-.74*j*j}),C("coats","boat",4.62,1.4,8.7,.6,2.3),a.at(-1).reach=3.2,p("wood",.05,.75,1.25,-4.83,1.7,7.3);for(let P=0;P<8;P++){let j=7.75-P%4*.3,L=1.86-(P/4|0)*.36;m(Z(P+1),.1,.1,-4.8,L+.09,j,Math.PI/2),h("brass",.008,.008,.07,-4.77,L,j,{rz:Math.PI/2,s:6}),P!==6&&(_("brass",.028,.007,-4.75,L-.025,j,{ry:Math.PI/2}),p("brass",.01,.1,.014,-4.75,L-.1,j),p("brass",.01,.02,.035,-4.75,L-.14,j+.014))}C("keys","boat",-4.7,1.7,7.3,.5,2.22),K("wood",-4.35,9.7,.85,1.9,.86),v("keybook","boat",-4.3,.865,9.3,Math.PI/2),v("survey","boat",-4.3,.865,10.15,Math.PI/2),h("red",.1,.1,.22,-4.5,.97,10.5),K("wood",1.4,13.3,1.5,.65,.82),v("tide","boat",1.4,.825,13.25,0),B(1.95,.82,13.4,!0,1.3);for(let[P,j]of[[4.3,13.2],[3.65,13.35]]){h("wood",.29,.29,.85,P,.43,j,{s:16});for(let L of[.12,.43,.74])h("iron",.305,.305,.04,P,L,j,{s:16});M(P,j,.62,.62)}for(let[P,j]of[[12,.2],[12.4,.16]])h("wood",.022,.022,2.6,-4.6,1.35,P,{rz:j*.35}),p("wood",.03,.5,.15,-4.6+j*.2-.1,2.4,P);for(let P=0;P<6;P++)_("rope",.2-P%2*.02,.028,.1,.04+P*.045,12.9,{rx:Math.PI/2});s.boat=S(16760954,24,.8,2.35,9.2,13),h("iron",.008,.008,.85,.8,3.05,9.2,{s:6}),B(.8,2.35,9.2,!0,1.4),s.boat2=S(11060448,8,2.8,2.3,12.4,8);{let P=m(Se,.95,1.9,2.15,.012,-9.3,.7,-Math.PI/2,{transparent:!0,depthWrite:!1,emissive:5591109,emissiveMap:Se})}Ie(1,1.35,-8.7,.4),Ie(2,2.95,-10,.2),Ie(3,-.9,-11.6,.5);let b=m(ee(12,52,"#ddd2b5"),.09,.09,2.7,.02,-9.95,.3,-Math.PI/2);K("wood",-3,-9.9,.75,1.5,.8),v("lab","lantern",-2.95,.805,-10.25,Math.PI/2),v("phone","lantern",-2.95,.805,-9.55,Math.PI/2),K("wood",1.9,-13.2,1.1,.6,.8,.55),v("company","lantern",1.85,.805,-13.1,.3),B(2.25,.8,-13.45,!0,1.2);for(let P=0;P<5;P++)d("red",new Zt(.05,.07,2.6,8),-2.6+P*.1,2.4,-13.9-P*.06+.1);s.lens=S(16768926,26,mt.x,3.75,mt.z,11),s.lens2=S(12571880,7,2.2,2.2,-8.6,7);let A=new on(260,260,70,70);A.rotateX(-Math.PI/2);let D=f(A,r({color:660508,roughness:.24,metalness:.35,flatShading:!0}),0,-3.4,0,!1),U=A.attributes.position,z=-1;l.push(P=>{if(!(P-z<.05)){z=P;for(let j=0;j<U.count;j++){let L=U.getX(j),oe=U.getZ(j);U.setY(j,Math.sin(L*.19+P*.9)*.38+Math.sin(oe*.24+L*.1-P*1.1)*.34)}U.needsUpdate=!0}}),d("rock",new Zt(20,27,4,22,3),0,-2.3,1);for(let P=0;P<40;P++){let j=Me()*6.28,L=19.5+Me()*6;d("rock",new bo(.7+Me()*1.9),Math.cos(j)*L,-1.3+Me()*.8,1+Math.sin(j)*L,Me()*6)}let G=(P,j)=>Object.values(Xo).some(L=>L&&P>L[0]-.5&&P<L[1]+.5&&j>L[2]-.5&&j<L[3]+.5)||Math.hypot(P-mt.x,j-mt.z)<mt.r+.6;t.weather(G),Object.assign(c,{fire:.22,lens:.03,board:0,boat2:0,lens2:0}),t.finish();let ne=.3,ce=(P,j,L,oe)=>j>P[0]+oe&&j<P[1]-oe&&L>P[2]+oe&&L<P[3]-oe;function X(P,j){for(let L of["hall","study","lounge","boat"])if(ce(Xo[L],P,j,0))return L;return Math.hypot(P-mt.x,j-mt.z)<mt.r+.4&&j<-5?"lantern":null}function ie(P,j){let L=!1;for(let ae of["hall","study","lounge","boat"])ce(Xo[ae],P,j,ne+.14)&&(L=!0);Math.hypot(P-mt.x,j-mt.z)<mt.r-ne-.12&&(L=!0);let oe=jn/2-ne+.06;for(let ae in I){let be=I[ae];if(be.k<.55)continue;(Math.abs(be.x)<1?Math.abs(P)<oe&&Math.abs(j-be.z)<1:Math.abs(j)<oe&&Math.abs(P-be.x)<.75)&&(L=!0)}if(!L)return!1;for(let ae of o)if(P>ae[0]-ne&&P<ae[1]+ne&&j>ae[2]-ne&&j<ae[3]+ne)return!1;return!0}return{...t,beams:et,free:ie,roomAt:X,lights:s,hub:"hall",order:["hall","study","lounge","boat","lantern"],names:["the hall","the study","the lounge","the boat room","the lantern house"],hard:["boat","lantern"],start:{x:.4,z:3.9,yaw:.06}}}function Dr(i){if(i.as)return i.as;let e=`${i.title} ${i.sub||""}`.toLowerCase(),t=i.title.toLowerCase();return/voicemail|recording|911|dispatch|answering|cassette|\btape\b/.test(e)?"tape":/binder|ledger|register|logbook|diary|journal|\bbook\b/.test(t)?"book":/camera|cctv|stream|controller|badge|access|gps|e-?mail|computer|server|alarm|text messages|\bchat\b/.test(e)?"screen":/phone|call detail|call log/.test(t)?"phone":/photo|still|capture|polaroid|snapshot/.test(t)?"photo":/rounds|roster|checklist|schedule|manifest|inventory|\brota\b|log\b/.test(t)?"clip":/card\b|ticket|receipt|\btag\b|coupon/.test(t)?"card":i.style==="hand"?"letter":/interview|statement|police|report|examiner|incident|warrant|subpoena|evidence|autopsy|transcript/.test(e)?"folder":"paper"}var Ec=new Set(["photo","clip"]);function Tc(i){let{std:e,box:t,cyl:n,sph:s,mesh:r,pick:o,marker:a,anim:l}=i,c=Math.PI,d=(M,f,m,S)=>{let E=[],y="";for(let I of String(f).split(" "))y&&M.measureText(y+" "+I).width>m?(E.push(y),y=I):y=y?y+" "+I:I;return E.push(y),E.slice(0,S)},p=M=>Lt(256,352,(f,m)=>{let S=M.style==="hand";f.fillStyle=S?"#f2ecda":"#efe6d2",f.fillRect(0,0,m,352),f.fillStyle=S?"#2b3f6f":"#2f2822",f.font=S?"700 34px Caveat":"700 25px Oswald";let E=d(f,M.title,212,3);E.forEach((I,N)=>f.fillText(I,22,42+N*30,214));let y=50+E.length*30;for(S||f.fillRect(22,y-14,212,3);y<325;y+=S?24:15)if(S){f.strokeStyle="#3c4f7c",f.lineWidth=2.4,f.beginPath(),f.moveTo(22,y);let I=120+Me()*105;for(let N=22;N<I;N+=8)f.lineTo(N,y+Me()*9-4);f.stroke()}else f.globalAlpha=.62,f.fillRect(22,y,110+Me()*100,4),f.globalAlpha=1}),h=M=>e({map:M,emissive:16777215,emissiveMap:M,emissiveIntensity:.3,side:Jt}),g=(M,f,m,S,E,y,I,N)=>{let k=r(new on(f,m),M,S,E,y,!1),v=k.rotation.y;return k.rotation.set(N?0:-c/2,v+I,0,"YXZ"),k};function _(M,f,m){let{x:S,y:E,z:y,ry:I=0,wall:N}=f,k=Dr(M),v=Math.cos(I),C=Math.sin(I),K=(B,q,Z)=>[S+B*v+q*C,Z,y-B*C+q*v],V=o({kind:"doc",id:M.id,room:m,x:S,y:E+(N?0:.06),z:y,r:.38});if(a(V,E+(N?.42:k==="screen"?.62:.36)),N){if(k==="photo"){t("black",.5,.4,.03,S,E,y,I),g(h(Lt(256,200,(B,q,Z)=>{let H=B.createLinearGradient(0,0,0,Z);H.addColorStop(0,"#59616a"),H.addColorStop(1,"#17191b"),B.fillStyle=H,B.fillRect(0,0,q,Z),B.fillStyle="#0d0e0f";for(let u=0;u<3;u++){let x=60+u*66;B.beginPath(),B.arc(x,96,17,0,7),B.fill(),B.beginPath(),B.ellipse(x,168,32,50,0,0,7),B.fill()}B.fillStyle="#f0d79a",B.font='22px "Special Elite"',B.fillText(M.title,12,26,232)})),.44,.34,...K(0,.02,E),I,!0);return}k==="clip"&&(t("tan",.38,.54,.02,S,E,y,I),t("steel",.16,.05,.03,...K(0,.015,E+.24),I)),k==="screen"&&t("plastic",.42,.54,.03,S,E,y,I),g(h(p(M)),.32,.44,...K(0,.022,E-(k==="clip"?.02:0)),I,!0),s("red",.014,...K(0,.026,E+.2));return}if(k==="screen"){t("plastic",.46,.36,.3,S,E+.26,y,I),t("plastic",.2,.08,.2,S,E+.04,y,I),t("plastic",.4,.025,.15,...K(0,.26,E+.015),I),g(new en({map:Lt(256,190,(B,q,Z)=>{B.fillStyle="#04150d",B.fillRect(0,0,q,Z),B.fillStyle="#6dffa8",B.font='700 22px "Special Elite", monospace',d(B,M.title,232,2).forEach((H,u)=>B.fillText(H,12,30+u*26,232)),B.globalAlpha=.7;for(let H=0;H<7;H++)B.fillRect(12,84+H*14,52,5),B.fillRect(76,84+H*14,60+Me()*90,5)})}),.39,.28,...K(0,.152,E+.27),I,!0);return}if(k==="tape"){t("plastic",.34,.09,.24,S,E+.045,y,I);for(let q of[-.07,.07])n("cream",.038,.038,.012,...K(q,-.03,E+.095));for(let q=0;q<4;q++)t("steel",.035,.02,.03,...K(-.09+q*.06,.08,E+.095),I);let B=r(new Gt(.011,8,8),new en({color:16724770}),...K(.14,.08,E+.1),!1);l.push(q=>{B.visible=Math.sin(q*4)>-.2});return}if(k==="phone"&&(t("black",.2,.08,.22,...K(-.2,0,E+.04),I),n("cream",.06,.06,.02,...K(-.2,.03,E+.09)),t("black",.25,.045,.055,...K(-.2,-.07,E+.12),I)),k==="book"){t("leather",.5,.035,.36,S,E+.018,y,I),g(h(p(M)),.22,.32,...K(-.115,0,E+.04),I),g(i.blank||=e({color:15064260,emissive:5064247}),.22,.32,...K(.115,0,E+.04),I);return}k==="bag"&&(t("carton",.3,.012,.1,...K(0,-.2,E+.012),I),r(new hn(.34,.05,.44),e({color:13622754,transparent:!0,opacity:.38,roughness:.15,depthWrite:!1}),S,E+.035,y,!1).rotation.y+=I),k==="folder"&&t("carton",.46,.012,.5,S,E+.006,y,I+.05),k==="letter"&&t("cream",.3,.008,.16,...K(.2,.1,E+.004),I+.5);let O=k==="card"||k==="bag"?.7:1;g(h(p(M)),.32*O,.44*O,S,E+.016,y,I)}return _}var Nr={security:["the security office",/badge|cctv|camera|security|alarm|access|guard|surveillance|stakeout/g],photostudio:["the photo studio",/photo|studio|kiosk|portrait|darkroom/g],mailroom:["the mail room",/letter|mail\b|post(al|card|ed)|archive|records?\b|parcel|envelope|librar/g],lab:["the examiner\u2019s lab",/medical|examiner|autops|morgue|\blab\b|forensic|toxic|hospital|clinic|coroner|funeral|embalm/g],dock:["the loading dock",/dock\b|boat|marina|warehouse|harbou?r|shipment|cargo|truck|garage|ferry|pier|fishing/g],kitchen:["the kitchen",/kitchen|cook|chef|recipe|restaurant|diner\b|menu|poison|bakery|dinner/g],bedroom:["the bedroom",/bedroom|hotel|motel|\binn\b|room \d|diary|guest|suite/g],lounge:["the lounge",/\bbar\b|lounge|club|party|gala|casino|tavern|radio|theat|cabaret/g],workshop:["the workshop",/workshop|tool|repair|mechanic|forge|\bmill\b|farm|barn|carpent/g],office:["the office",/ledger|bank|account|office|\bwill\b|estate|contract|lawyer|financ|insurance|payroll|receipt/g]},V2=Object.keys(Nr),Dd={house:{rug:["#5f1d19","#c0a16c","#22364a"]},holiday:{rug:["#7a1a1c","#d8bd7c","#1f4a30"],snow:!0,xmas:!0},santa:{rug:["#7a1a1c","#d8bd7c","#1f4a30"],snow:!0,xmas:!0},waterfront:{rug:["#1f3049","#b99b67","#7c2a21"],sea:!0},office:{rug:["#2c3236","#8d9396","#4b1f1c"],cool:!0}};function s_(i){return/pemberton/i.test(i.id+" "+i.title)?"santa":Dd[i.set]?i.set:{snow:"holiday",harbor:"waterfront",lighthouse:"waterfront"}[i.art]||"house"}function r_(i,e){let t=new Set,n=e==="santa"?{2:"security",3:"mailroom",4:"photostudio"}:{},s={};for(let r of i.drops.slice(1))(Nr[r.room]||n[r.n])&&t.add(s[r.n]=Nr[r.room]?r.room:n[r.n]);for(let r of i.drops.slice(1)){if(s[r.n]||!r.open)continue;let o=`${r.title} ${r.blurb||""}`.toLowerCase(),a=(r.docs||[]).map(p=>`${p.title} ${p.sub||""}`).join(" ").toLowerCase(),l=p=>(o.match(Nr[p][1])||[]).length*3+(a.match(Nr[p][1])||[]).length,d=["office","lounge","mailroom","lab","workshop","bedroom","kitchen","security","photostudio","dock"].map((p,h)=>[l(p)-(t.has(p)?100:0)-h*.01,p]).sort((p,h)=>h[0]-p[0])[0][1];t.add(s[r.n]=d)}return s}function Nd(i,e){let t=s_(e),n=Dd[t],s=t==="santa",r=Lr(i,e),{M:o,S:a,std:l,obstacles:c,picks:d,anim:p,flick:h,setFrame:g,at:_,add:M,box:f,cyl:m,sph:S,tor:E,block:y,mesh:I,plane:N,text:k,light:v,wall:C,door:K,win:V,doors:O,hang:B,pick:q,marker:Z,table:H,chair:u,glowM:x,lamp:T,books:ee,framed:ge,seaPic:Se,hearth:Ie,board:Ye,face:ct,arm:ye,outT:Te,tent:Ce}=r,le=Math.PI,et=r_(e,t),Qe=e.drops.length,Ft=["the main hall"],tt=[],bt=Qe<=5?1:Math.ceil((Qe-2)/2),rt=5.5,He=rt-11*bt,Nt=[-6,6,He,rt];n.cool&&(o.wall=l({map:an(200,6,44)}),o.wallS=l({map:an(40,8,42)}),o.wallL=l({map:an(215,12,34)}),o.floor=l({map:an(60,5,34),roughness:.35}),o.dark=l({color:4014147,roughness:.6}),o.ceil=l({map:an(50,5,60,2)})),n.xmas&&(o.wall=l({map:an(352,42,s?27:23)}),o.wallS=l({map:an(150,26,24)}),o.wallL=l({map:an(40,24,50)})),n.sea&&(o.wall=l({map:Qn([200,16,33],8,8,!0)})),o.snow=l({color:15134452,roughness:.9}),o.gold=l({color:14264639,metalness:.8,roughness:.28}),o.pine=l({color:1788459,roughness:.95,flatShading:!0}),o.steel=l({color:11120820,metalness:.65,roughness:.34}),o.tan=l({color:9068344,roughness:.9}),o.sheet=l({color:14212316,roughness:.95}),o.plastic=l({color:2369322,roughness:.45}),o.carton=l({color:10123083,roughness:.95});let $=Tc(r),Ee=(J,Q,he,Ne=0)=>({x:J,y:Q,z:he,ry:Ne}),Pe=(J,Q,he,Ne=0)=>({x:J,y:Q,z:he,ry:Ne,wall:!0});function Pt(J,Q,he,Ne){let Re=[...Q],Le=[...he];for(let Ue of J){let ke=Ec.has(Dr(Ue)),st=Re.findIndex(Ct=>!!Ct.wall===ke);st<0&&(st=0);let Rt=Re.length?Re.splice(st,1)[0]:Le.shift();Rt?$(Ue,Rt,Ne):$(Ue,Pe(0,1.6,0),Ne)}}function Xe(J,Q,he,Ne="books",Re=1.6){let Le=Math.cos(he),Ue=Math.sin(he),ke=(st,Rt,Ct,R,te,pe,ue="dark")=>f(ue,R,te,pe,J+st*Le+Ct*Ue,Rt,Q-st*Ue+Ct*Le,he);ke(0,1.2,-.15,Re,2.4,.04);for(let st of[-1,1])ke(st*Re/2,1.2,0,.05,2.4,.34);for(let st=0;st<6;st++){let Rt=.06+st*.47;if(ke(0,Rt,0,Re,.04,.34),!(st>4))if(Ne==="books"&&Math.abs(Ue)<.5)ee(J,Rt+.02,Q,Re-.18);else for(let Ct=-Re/2+.22;Ct<Re/2-.1;Ct+=.34)Me()>.12&&ke(Ct,Rt+.15,0,.29,.24+Me()*.06,.28,Ne==="books"?["leather","green","blue","black"][Me()*4|0]:"carton")}y(J,Q,Math.abs(Re*Le)+Math.abs(.36*Ue),Math.abs(Re*Ue)+Math.abs(.36*Le))}function F(J,Q,he,Ne="green"){let Re=Math.cos(he),Le=Math.sin(he);f(Ne,.5,1.3,.6,J,.65,Q,he);for(let Ue of[.24,.65,1.06])f("grey",.42,.35,.02,J+.305*Le,Ue,Q+.305*Re,he),f("brass",.14,.025,.03,J+.32*Le,Ue+.06,Q+.32*Re,he);y(J,Q,Math.abs(.5*Re)+Math.abs(.6*Le),Math.abs(.5*Le)+Math.abs(.6*Re))}function w(J,Q,he=.8,Ne=0,Re=0){f("tan",he,he,he,J,Ne+he/2,Q,Re);for(let Le of[-1,1])for(let Ue of[-1,1])f("wood",.08,he+.02,.08,J+Le*he/2*Math.cos(Re)+Ue*he/2*Math.sin(Re),Ne+he/2,Q-Le*he/2*Math.sin(Re)+Ue*he/2*Math.cos(Re),Re);f("wood",he+.04,.08,he+.04,J,Ne+he-.04,Q,Re),f("wood",he+.04,.08,he+.04,J,Ne+.06,Q,Re),Ne||y(J,Q,he+.06,he+.06)}let b=(J,Q)=>{m("wood",.29,.29,.85,J,.43,Q,{s:16});for(let he of[.12,.43,.74])m("iron",.305,.305,.04,J,he,Q,{s:16});y(J,Q,.62,.62)},A=[],D=["#ff5a45","#ffd36a","#58e08a","#6ab8ff"].map(J=>new en({color:J,toneMapped:!1}));function U(J){J.forEach((Q,he)=>A.push([he%4,..._(Q[0],Q[2]),Q[1]]))}function z(J,Q,he,Ne,Re){let Le=Math.round(Math.hypot(he-J,Ne-Q)*6),Ue=[];for(let ke=0;ke<=Le;ke++){let st=ke/Le,Rt=Math.abs(Math.sin(st*Le/11*le))*-.14,Ct=J+(he-J)*st,R=Q+(Ne-Q)*st;M("pine",new Ls(.115,0),Ct,Re+Rt,R,Me()*6,Me()*6),ke%2&&Ue.push([Ct,Re+Rt-.1,R])}U(Ue)}function G(J,Q,he=2.6){m("dark",.08,.1,.4,J,.2,Q);for(let Ne=0;Ne<5;Ne++){let Re=he*.32*(1-Ne*.17),Le=.35+he*.17*Ne;M("pine",new Ai(Re,he*.34,11),J,Le+he*.17,Q,Ne);let Ue=[];for(let ke=0;ke<12;ke++){let st=ke/12*6.283+Ne;Ue.push([J+Math.sin(st)*Re*.9,Le+.06*he,Q+Math.cos(st)*Re*.9])}U(Ue)}M("gold",new wo(.13),J,.42+he*1.02,Q),y(J,Q,he*.5,he*.5)}function ne(J,Q,he,Ne,Re=0){f(Ne,he,he*.75,he,J,Re+he*.375,Q,.3),f("gold",he*1.02,he*.76,he*.14,J,Re+he*.375,Q,.3),f("gold",he*.14,he*.76,he*1.02,J,Re+he*.375,Q,.3)}let ce=[-3.6,-2.9,-2.2,2.2,2.9,3.6].map(J=>Pe(J,1.62,-.15,le)),X=-4.33,ie=4.33,xe=-7.83,ve={office(){f("wood",2.3,.07,1,0,.77,-5.1);for(let J of[-1,1])f("dark",.5,.72,.9,J*.85,.37,-5.1);return f("dark",1.2,.5,.05,0,.48,-4.7),y(0,-5.1,2.3,1),u(0,-6.1,0),T(-.95,.805,-5.3,!0,1.4),Xe(-2.9,-7.6,0),Xe(2.9,-7.6,0),F(-3.95,-5.4,le/2),F(-3.95,-4.8,le/2),ye(3.4,-2.2,-2.2),m("wood",.28,.28,.04,3.5,.55,-3.4),m("wood",.03,.16,.54,3.5,.27,-3.4),y(3.5,-3.4,.5,.5),ge(0,2.2,-7.83,1.1,.75,0,Se(n.sea?205:30)),N(_i(...n.rug),4.4,2.8,0,.012,-3.4,0,-le/2),[Ee(-.35,.81,-5),Ee(.35,.81,-5),Pe(ie,1.62,-5.4,-le/2),Ee(-3.95,1.305,-5.4,le/2),Pe(X,1.62,-2.6,le/2),Ee(.95,.81,-5.1),Ee(3.5,.575,-3.4,-le/2),Pe(ie,1.62,-6.2,-le/2),Ee(-3.95,1.305,-4.8,le/2)]},security(){let J=Q=>Lt(200,140,(he,Ne,Re)=>{he.fillStyle="#0b1613",he.fillRect(0,0,Ne,Re),he.strokeStyle="#4c7d6d",he.lineWidth=2;let Le=60+Q*14;he.beginPath();for(let[Ue,ke]of[[0,0],[Ne,0],[0,Re],[Ne,Re]])he.moveTo(Ue,ke),he.lineTo(Le+(Ue?40:0),50+(ke?34:0));he.stroke(),he.strokeRect(Le,50,40,34),(Q===1||Q===4)&&(he.fillStyle="#7fb8a4",he.beginPath(),he.arc(120,78,7,0,7),he.fill(),he.fillRect(113,86,14,28)),he.fillStyle="#b7f5dc",he.font="14px monospace",he.fillText("CAM 0"+(Q+1),8,18);for(let Ue=0;Ue<Re;Ue+=4)he.fillStyle="rgba(0,0,0,.25)",he.fillRect(0,Ue,Ne,1)});f("plastic",3.6,1.7,.12,0,2,-7.78);for(let Q=0;Q<6;Q++){let he=-1.15+Q%3*1.15,Ne=2.4-(Q/3|0)*.8,Re=I(new on(1,.7),new en({map:J(Q)}),he,Ne,-7.71,!1);p.push(Le=>{Re.material.color.setScalar(.8+.2*Math.sin(Le*9+Q*2)*Math.sin(Le*1.3+Q))})}f("grey",4.2,.06,.9,0,.8,-7.2);for(let Q of[-2,0,2])f("plastic",.06,.8,.8,Q,.4,-7.2);y(0,-7.2,4.2,1),u(.3,-6.1,le,"black");for(let Q=0;Q<5;Q++)f("grey",.5,1.9,.55,4.05,.95,-5.9+Q*.57,le/2),f("black",.03,.02,.3,3.79,1.6,-5.9+Q*.57),f("steel",.03,.12,.03,3.76,1,-5.75+Q*.57);y(4.05,-4.76,.6,2.9),H("grey",-3.85,-4.2,.8,2.2,.78),f("steel",.04,.7,1.2,-4.32,1.75,-6.4);for(let Q=0;Q<10;Q++)f("brass",.02,.1,.03,-4.27,1.92-(Q/5|0)*.35,-6.85+Q%5*.22);return[Ee(-1.3,.84,-7.05),Ee(0,.84,-7.05),Ee(1.3,.84,-7.05),Pe(X,1.65,-4.7,le/2),Ee(-3.8,.79,-4.8,le/2),Ee(-3.8,.79,-4.1,le/2),Pe(X,1.65,-3.8,le/2),Ee(-3.8,.79,-3.45,le/2),Pe(ie,1.62,-2.4,-le/2)]},photostudio(){N(Lt(1024,700,(J,Q,he)=>{let Ne=J.createLinearGradient(0,0,0,he);if(Ne.addColorStop(0,n.xmas?"#17305c":"#5b6670"),Ne.addColorStop(1,n.xmas?"#8db3d6":"#2c3338"),J.fillStyle=Ne,J.fillRect(0,0,Q,he),n.xmas){for(let Re=0;Re<9;Re++){let Le=Re*128+20,Ue=120+Re*53%110;J.fillStyle="#123a2a";for(let ke=0;ke<3;ke++)J.beginPath(),J.moveTo(Le,640-Ue-60+ke*Ue*.3),J.lineTo(Le-Ue*(.22+ke*.1),640-Ue*.45+ke*Ue*.3),J.lineTo(Le+Ue*(.22+ke*.1),640-Ue*.45+ke*Ue*.3),J.fill()}J.fillStyle="#eaf3fa",J.fillRect(0,630,Q,80);for(let Re=0;Re<240;Re++)J.fillStyle="rgba(255,255,255,.8)",J.beginPath(),J.arc(Me()*Q,Me()*he,1+Me()*3,0,7),J.fill()}}),3.6,2.5,-1.7,1.5,-7.6),m("steel",.06,.06,3.8,-1.7,2.78,-7.6,{rz:le/2}),f(n.xmas?"snow":"grey",3.6,.02,2.2,-1.7,.015,-6.5),f(n.xmas?"red":"black",1.3,.45,.5,-1.7,.24,-6.9),y(-1.7,-6.9,1.3,.5),n.xmas&&(ne(-2.9,-6.7,.45,"green"),ne(-3.2,-6.1,.3,"red"));for(let J of[0,2.1,4.2])m("black",.015,.015,1.45,-1.7+Math.sin(J)*.2,.68,-4.2+Math.cos(J)*.2,{ry:J,rx:-.28});f("plastic",.24,.18,.18,-1.7,1.47,-4.2),m("black",.06,.07,.16,-1.7,1.47,-4.36,{rx:le/2}),y(-1.7,-4.2,.6,.6);for(let J of[-3.7,.4]){m("black",.015,.02,1.9,J,.95,-4.9);let Q=N(Lt(8,8,he=>{he.fillStyle="#fff",he.fillRect(0,0,8,8)}),.7,.7,J,2,-4.95,J<-2?2.6:-2.6,0,{emissive:16773853,emissiveIntensity:.75,side:Jt});y(J,-4.9,.3,.3)}return f("tan",2.6,.9,.7,3,.45,-5,le/2),f("wood",2.7,.05,.8,3,.92,-5,le/2),y(3,-5,.8,2.7),f("leather",1.1,.5,.6,2.9,.25,-7.3),f("brass",1.12,.05,.62,2.9,.4,-7.3),y(2.9,-7.3,1.1,.6),H("wood",-3.8,-2.4,.7,1.4,.76),[Ee(2.95,.95,-4.1,-le/2),Ee(2.95,.95,-4.75,-le/2),Pe(ie,1.65,-3,-le/2),Ee(2.95,.95,-5.4,-le/2),Ee(2.9,.505,-7.25),Ee(-3.75,.77,-2.75,le/2),Pe(ie,1.65,-2.2,-le/2),Ee(-3.75,.77,-2.05,le/2),Pe(X,1.65,-3.6,le/2),Ee(2.95,.95,-6.05,-le/2)]},mailroom(){Xe(-4.05,-3.2,le/2,"box"),Xe(-4.05,-5,le/2,"box"),Xe(4.05,-3.2,-le/2,"box"),Xe(4.05,-5,-le/2,"box"),H("wood",0,-4.2,3,1.25,.84),T(1.3,.84,-4.55,!0,1.3),T(-1.3,.84,-4.55,!0,1.1),f("wood",3,1.6,.06,0,1.75,-7.8);for(let J=0;J<=8;J++)f("dark",.035,1.6,.28,-1.5+J*.375,1.75,-7.64);for(let J=0;J<=5;J++)f("dark",3.03,.035,.28,0,.95+J*.32,-7.64);for(let J=0;J<8;J++)for(let Q=0;Q<5;Q++)Me()>.35&&f(Me()>.8?"red":"cream",.24,.03+Me()*.05,.22,-1.31+J*.375,1+Q*.32,-7.6,0);y(0,-7.65,3.1,.4);for(let[J,Q]of[[-2.7,-7.1],[2.6,-7.2],[3.3,-7]])M("rope",new Gt(.38,14,10),J,.34,Q),M("rope",new Ai(.2,.36,10),J,.74,Q),y(J,Q,.65,.65);return n.xmas&&z(-1.6,-7.5,1.6,-7.5,2.68),[Ee(-1.05,.845,-4.05),Ee(-.35,.845,-4.05),Ee(.35,.845,-4.05),Ee(1,.845,-4),Pe(-2.3,1.65,xe),Pe(2.3,1.65,xe),Ee(-.7,.845,-4.55,le),Ee(0,.845,-4.55,le),Ee(.7,.845,-4.55,le)]},lounge(){f("dark",3.6,1.05,.6,0,.53,-6.6),f("wood",3.8,.07,.75,0,1.09,-6.6),y(0,-7.1,3.8,1.75);for(let J of[1.45,1.95,2.45]){f("wood",3.4,.05,.26,0,J,-7.7);for(let Q=-1.6;Q<1.6;Q+=.17+Me()*.13){let he=.22+Me()*.08;m(["glassy","glassy","leather","cream"][Me()*4|0],.038,.04,he,Q,J+.025+he/2,-7.7,{s:10}),m("black",.014,.02,.08,Q,J+.06+he,-7.7,{s:8})}}for(let J of[-1.2,0,1.2])m("leather",.19,.19,.08,J,.76,-5.75),m("iron",.025,.025,.72,J,.36,-5.75),m("iron",.17,.19,.03,J,.02,-5.75),y(J,-5.75,.36,.36);T(1.6,1.125,-6.6,!0,1.3),f("leather",.85,.36,2.3,-3.6,.3,-3.6),f("leather",.2,.75,2.3,-4.05,.72,-3.6);for(let J of[-4.75,-2.45])f("leather",.9,.5,.2,-3.6,.5,J);return y(-3.75,-3.6,1,2.6),H("wood",-2.3,-3.6,.7,1.35,.46),ye(3.4,-3,-le/2),H("wood",3.6,-4.1,.55,.55,.6),N(_i(...n.rug),4.8,3,0,.012,-3.4,0,-le/2),ge(4.34,2,-5.6,1.1,.75,-le/2,Se(210)),[Ee(-2.25,.465,-3.95,le/2),Ee(-2.25,.465,-3.25,le/2),Ee(-1.2,1.13,-6.45),Pe(ie,1.65,-2,-le/2),Ee(-.4,1.13,-6.45),Ee(3.6,.605,-4.1,-le/2),Ee(.45,1.13,-6.45),Pe(X,1.65,-5.6,le/2),Pe(X,1.65,-6.3,le/2)]},workshop(){f("wood",4.4,.1,.85,0,.88,-7.3);for(let J of[-2,0,2])f("wood",.1,.85,.7,J,.42,-7.3);y(0,-7.3,4.4,.9),f("tan",3.6,1.1,.04,0,1.95,-7.82);for(let J=0;J<9;J++){let Q=-1.6+J*.4;J%3===0?(m("wood",.02,.02,.42,Q,1.9,-7.76,{s:8}),f("iron",.2,.07,.06,Q,2.13,-7.76)):J%3===1?(f("steel",.05,.4,.02,Q,1.95,-7.77),f("wood",.09,.16,.04,Q,2.2,-7.77)):E("steel",.1,.015,Q,1.98,-7.76)}w(3.6,-5.6,.9),w(3.65,-4.5,.8,0,.2),w(3.6,-5.5,.6,.9,.3),b(-3.8,-5.9),b(-3.75,-5.2),H("wood",-1.2,-3.8,1.8,.9,.8),T(-1.85,.8,-4,!0,1.2);for(let J=0;J<5;J++)E("rope",.2-J%2*.02,.028,-3.7,.04+J*.045,-3.4,{rx:le/2});return[Ee(-1.4,.935,-7.15),Ee(-.5,.935,-7.15),Ee(-1.4,.805,-3.7),Ee(-.7,.805,-3.7),Ee(.5,.935,-7.15),Pe(X,1.65,-4.4,le/2),Pe(ie,1.65,-3,-le/2),Ee(3.65,.815,-4.5,-le/2),Ee(1.4,.935,-7.15)]},dock(){let J=Lt(64,512,(Q,he,Ne)=>{for(let Re=0;Re<Ne;Re+=32){let Le=Q.createLinearGradient(0,Re,0,Re+32);Le.addColorStop(0,"#7b8184"),Le.addColorStop(1,"#474c4f"),Q.fillStyle=Le,Q.fillRect(0,Re,he,32)}});N(J,3.2,2.7,0,1.4,-7.8),f("iron",.12,2.8,.16,-1.66,1.4,-7.8),f("iron",.12,2.8,.16,1.66,1.4,-7.8);for(let Q=0;Q<9;Q++)f(Q%2?"black":"gold",.36,.02,.3,-1.44+Q*.36,.012,-7.2);w(-3.5,-7,1),w(-3.4,-5.8,.9,0,.15),w(-3.5,-7,.7,1,.25),w(3.4,-7,1,0,.1),b(3.7,-5.6),b(3.1,-5.8),H("wood",3.6,-3.3,.85,1.9,.86),T(3.6,.86,-2.55,!0,1.2),H("wood",-.6,-4.3,1.6,.8,.8),f("grey",.4,.55,.12,2.3,1.55,-7.8);for(let Q=0;Q<9;Q++)f("cream",.07,.06,.02,2.2+Q%3*.1,1.68-(Q/3|0)*.1,-7.73);return[Ee(3.55,.865,-3.9,-le/2),Ee(-1,.805,-4.2),Ee(-.3,.805,-4.2),Ee(3.55,.865,-3.2,-le/2),Pe(ie,1.65,-4.8,-le/2),Pe(X,1.65,-3.8,le/2),Ee(-3.4,.915,-5.8,le/2),Pe(X,1.65,-3,le/2),Pe(X,1.65,-4.6,le/2)]},lab(){f("steel",.85,.05,2.2,-.9,.86,-4.6),f("steel",.3,.84,.5,-.9,.42,-4.6),M("sheet",new Ti(.2,1.25,6,14),-.9,1,-4.5,0,le/2),M("sheet",new Gt(.16,14,10),-.9,1.03,-5.42),f("sheet",.8,.03,2,-.9,.9,-4.55),y(-.9,-4.6,.95,2.3);let J=N(Lt(512,256,(Q,he,Ne)=>{Q.fillStyle="#dff1f7",Q.fillRect(0,0,he,Ne);for(let Re=0;Re<2;Re++){Q.fillStyle="#10181d",Q.fillRect(20+Re*246,20,226,216),Q.strokeStyle="#9fc0cc",Q.lineWidth=6;let Le=133+Re*246;if(Re)Q.beginPath(),Q.ellipse(Le,100,46,58,0,0,7),Q.stroke(),Q.beginPath(),Q.moveTo(Le-20,160),Q.lineTo(Le+20,160),Q.moveTo(Le-30,60),Q.lineTo(Le-5,90),Q.stroke();else for(let Ue=0;Ue<7;Ue++)Q.beginPath(),Q.ellipse(Le,60+Ue*22,70-Ue*3,12,0,0,le),Q.stroke()}}),1.8,.9,-.9,1.95,-7.8,0,0,{emissive:16777215,emissiveIntensity:.7});J.material.emissiveMap=J.material.map,f("grey",.7,.86,4.6,3.95,.43,-5),f("steel",.75,.04,4.7,3.93,.88,-5),y(3.95,-5,.8,4.7);for(let Q=0;Q<6;Q++)m(["glassy","cream","leather"][Q%3],.04,.045,.14+Q%2*.06,4.1,.98,-3.1-Q*.12,{s:10});for(let Q=0;Q<3;Q++)for(let he=0;he<3;he++)f("steel",.05,.68,.92,-4.25,.4+he*.74,-6.9+Q*1),f("black",.05,.05,.2,-4.2,.5+he*.74,-6.9+Q*1);return y(-4.25,-5.9,.3,3.1),m("steel",.28,.3,.09,-.9,2.75,-4.6,{s:24}),m("steel",.02,.02,.7,-.9,3.12,-4.6),H("steel",1.1,-4.4,.6,1,.82),[Ee(3.85,.905,-3.6,-le/2),Ee(3.85,.905,-4.4,-le/2),Ee(1.1,.825,-4.4,-le/2),Pe(.8,1.65,xe),Ee(3.85,.905,-5.2,-le/2),Pe(1.6,1.65,xe),Ee(3.85,.905,-6,-le/2),Pe(X,1.65,-3.4,le/2),Ee(3.85,.905,-6.8,-le/2)]},kitchen(){f("cream",4.6,.84,.7,-.9,.42,-7.5),f("dark",4.7,.05,.78,-.9,.87,-7.48),y(-.9,-7.5,4.7,.8);for(let J=0;J<6;J++)f("white",.66,.62,.02,-2.8+J*.76,.44,-7.14),S("brass",.018,-2.55+J*.76,.6,-7.12);f("cream",2,.7,.35,-2.1,2.1,-7.65),f("black",.8,.95,.75,2,.48,-7.45);for(let[J,Q]of[[-.18,-.15],[.18,-.15],[-.18,.18],[.18,.18]])m("iron",.11,.11,.02,2+J,.97,-7.45+Q);m("steel",.16,.15,.2,1.82,1.08,-7.6),y(2,-7.45,.85,.8),f("white",.8,1.85,.7,3.7,.93,-7.4),f("steel",.03,.5,.04,3.4,1.2,-7.03),y(3.7,-7.4,.85,.75),H("wood",0,-4,1.9,1.1,.78),u(-1.35,-4,le/2),u(1.35,-4,-le/2),u(0,-5,0);for(let[J,Q]of[[-2.9,"steel"],[-2.6,"brass"],[-2.3,"steel"]])m(Q,.11,.1,.15,J,.97,-7.6);return T(.7,.78,-4.25,!0,1),[Ee(-.45,.785,-3.9),Ee(.2,.785,-3.8),Ee(-1.6,.9,-7.35),Pe(X,1.65,-4.5,le/2),Ee(-.8,.9,-7.35),Pe(ie,1.65,-4.6,-le/2),Ee(.1,.9,-7.35),Pe(ie,1.65,-3.7,-le/2),Pe(X,1.65,-3.6,le/2)]},bedroom(){f("dark",2,1.2,.1,-2.3,.7,-7.7),f("wood",1.9,.35,2.2,-2.3,.28,-6.55),f("sheet",1.8,.22,2.1,-2.3,.53,-6.55),f("red",1.86,.08,1.35,-2.3,.63,-6.15);for(let J of[-2.75,-1.85])f("white",.65,.14,.4,J,.7,-7.3);y(-2.3,-6.6,2,2.3),H("wood",-.85,-7.45,.55,.5,.62),T(-.95,.62,-7.55,!0,1.2),f("dark",1.3,2.1,.6,3.75,1.05,-6.8,le/2);for(let J of[-1,1])f("wood",.03,1.8,.58,3.44,1.05,-6.8+J*.31);return y(3.75,-6.8,.65,1.35),f("wood",1.5,.8,.5,1.5,.4,-7.5),N(Lt(64,64,J=>{let Q=J.createLinearGradient(0,0,64,64);Q.addColorStop(0,"#9fb0ba"),Q.addColorStop(1,"#3a464d"),J.fillStyle=Q,J.fillRect(0,0,64,64)}),.8,.8,1.5,1.85,-7.78,0,0,{roughness:.1,metalness:.5}),y(1.5,-7.5,1.5,.55),H("wood",3.8,-3.6,.75,1.5,.76),u(3,-3.6,le/2),ye(-3.5,-3,le/2),N(_i(...n.rug),3.4,2.4,-.2,.012,-4,0,-le/2),[Ee(1.15,.805,-7.4),Ee(3.75,.765,-3.95,-le/2),Ee(1.75,.805,-7.4),Ee(3.75,.765,-3.25,-le/2),Pe(X,1.65,-4.4,le/2),Ee(-2.3,.68,-5.85),Pe(ie,1.65,-5.2,-le/2),Ee(-.75,.625,-7.35),Pe(ie,1.65,-2.2,-le/2)]}},P={office:"wallS",security:"wallL",photostudio:"white",mailroom:"wallL",lounge:"wallL",workshop:"wallB",dock:"wallB",lab:"white",kitchen:"white",bedroom:"wallS"},j={security:1,lab:1,dock:1},L={},oe=[],ae=[],be=Qe-2;for(let J=0;J<be;J++){if(Qe===5&&J===2){ae.push([0,rt,le]);continue}ae.push([J%2?6:-6,-11*(J/2|0),J%2?-le/2:le/2])}Qe>1&&ae.push([0,He,0]);let fe=(J,Q)=>ae.some(he=>he[0]===J&&he[1]===Q),re=J=>[J,...K.slice(1)],Fe="wall";C(Nt,"n",Qe>1?[re(0)]:[],Fe),C(Nt,"s",fe(0,rt)?[re(0)]:[V(-3.4),V(3.4)],Fe);for(let[J,Q]of[["w",-6],["e",6]])C(Nt,J,ae.filter(he=>he[0]===Q).map(he=>re(he[1])),Fe);let Ze=(J,Q)=>{let[he,Ne,Re,Le]=J;if(f(Q,Ne-he,.2,Le-Re,(he+Ne)/2,-.1,(Re+Le)/2,0,{uv:.34}),f("ceil",Ne-he,.2,Le-Re,(he+Ne)/2,ds+.1,(Re+Le)/2,0,{uv:.34}),!n.cool)for(let Ue=he+1.5;Ue<Ne;Ue+=2.4)f("dark",.18,.2,Le-Re,Ue,ds-.1,(Re+Le)/2)};Ze(Nt,"floor");let ht=[];if(n.cool)for(let J=He+2.5;J<rt;J+=3)I(new hn(2.4,.05,.3),new en({color:14674672}),0,ds-.05,J,!1);Ye(3.4,He+.2,"hub");let it=4.4,Dt=3.1;if(s)tn();else{if(N(_i(...n.rug),5.6,3.3,0,.012,.2,0,-le/2),n.cool)F(-5,He+.5,0),F(-4.4,He+.5,0),F(-3.8,He+.5,0),Xe(-2.2,He+.35,0),a.hearth=v(15134965,26,-2.5,3,He+3,14),h.hearth=0,ht.push(Ee(-5,1.305,He+.5),Ee(-3.8,1.305,He+.5));else{Ie(-3.4,He+.38);for(let J of[-1.1,-.05,1])T(-3.4+J,1.62,He+.48,!0,1.25);a.hearth=v(16754257,24,-3.4,2.15,He+1.5,12),a.fire=v(16734750,9,-3.4,.6,He+1.13,7),h.fire=.22}H("wood",it,Dt,2.3,.8,.96),f("dark",2.2,.8,.06,it,.5,Dt+.36),T(it+.9,.96,Dt,!0,1.2),u(it,Dt+1,le),f("wood",.5,.07,1.7,-5.45,.47,2.6);for(let J of[1.9,3.3])f("wood",.45,.44,.07,-5.45,.22,J);if(y(-5.45,2.6,.55,1.8),H("wood",-5.45,-2.4,.7,1.3,.8),n.xmas){G(-4.7,4.5,2.7);for(let[J,Q,he,Ne]of[[-3.7,4.7,.42,"red"],[-3.6,4.1,.3,"green"],[-4.1,3.6,.36,"blue"],[-5.3,3.75,.3,"red"]])ne(J,Q,he,Ne);z(-4.6,He+.85,-2.2,He+.85,1.72),z(-5.8,rt-.2,5.8,rt-.2,3)}else f("dark",.56,.45,.36,-5.62,.22,4.4,le/2),f("dark",.42,1.25,.28,-5.62,1.05,4.4,le/2),f("dark",.58,.58,.36,-5.62,1.95,4.4,le/2),y(-5.6,4.4,.5,.7),N(ct(6,25,"#d8cba7"),.46,.46,-5.425,1.95,4.4,le/2);ge(5.83,2,2.4,1.15,.78,-le/2,Se(28)),ht=[Ee(3.7,.965,Dt-.1),Ee(4.4,.965,Dt-.1),Ee(-5.42,.515,2.3,le/2),Ee(-5.4,.805,-2.05,le/2),Pe(5.83,1.62,-1.9,-le/2),Ee(-5.42,.515,3,le/2),Ee(-5.4,.805,-2.75,le/2),Pe(-5.83,1.75,2,le/2),...ht,Pe(5.83,1.62,-2.7,-le/2),Pe(-5.83,1.75,2.8,le/2)],a.desk=v(n.cool?15134965:16756837,n.cool?22:11,4.2,2.1,2.4,10)}for(let J=1;J<bt;J++){a["aisle"+J]=v(n.cool?15134965:16756837,24,0,2.9,-11*J,13);for(let Q of[-1,1])H("wood",Q*5.4,-11*J+3.2,.7,1.6,.8)}let Wt=[];for(let J of[rt-1,-4.4,1.4])Wt.push(Pe(5.83,1.62,J,-le/2));for(let J of[1.4,4.8,-4.8,-1.4])Wt.push(Pe(J,1.62,rt-.17,le));function tn(){Ft[0]="the North Pole",M("snow",new mi(1,40).scale(5.2,4.6,1),0,.012,.2,0,-le/2),M("snow",new Gt(1,20,10).scale(.9,.24,.9),4.9,0,-1.7),M("snow",new Gt(1,20,10).scale(1,.24,.75),-4.85,0,4.7);let J=-3.8,Q=He+1.55;f("red",4,1,2.7,J,.5,Q),f("snow",4.1,.06,2.8,J,1.02,Q),y(J,Q,4.1,2.8);for(let ke=0;ke<6;ke++){let st=1-(ke+1)*.143;f("wood",1.3,st,.22,J+1,st/2,Q+1.35+.11+ke*.22)}y(J+1,Q+2,1.35,1.35);for(let ke=-5.7;ke<=-1.9;ke+=.42)m(Math.round(ke*10)%2?"snow":"red",.035,.035,.5,ke,.5,Q+1.38,{rz:.6});let he=J-.5,Ne=1.05;f("red",1.9,.5,1.05,he,Ne+.5,Q),f("red",.16,.75,1.05,he-.92,Ne+.95,Q,0,{rz:.22}),f("red",.14,.55,1.05,he+.98,Ne+.75,Q,0,{rz:-.5}),f("gold",1.95,.05,1.1,he,Ne+.77,Q);for(let ke of[-1,1]){f("gold",2.5,.05,.06,he+.1,Ne+.06,Q+ke*.42),M("gold",new Cn(.2,.028,8,20,le*1.35),he+1.34,Ne+.26,Q+ke*.42,0,0,-le/2);for(let st of[-.6,.6])f("gold",.05,.25,.05,he+st,Ne+.17,Q+ke*.42)}M("tan",new Gt(.42,16,12),he-.35,Ne+1.02,Q),ne(he+.3,Q+.1,.4,"green",Ne+.76),ne(he+.1,Q-.25,.3,"blue",Ne+.76);function Re(ke,st,Rt,Ct){let R=new mn,te=(pe,ue,de,Be,qe,ze=0,Je=0)=>{let je=new St(pe,o[ue]);je.position.set(de,Be,qe),je.rotation.set(ze,0,Je),je.castShadow=je.receiveShadow=!0,R.add(je)};te(new Ti(.2,.6,6,14),"tan",0,.85,0,0,le/2);for(let pe of[-.3,.3])for(let ue of[-.12,.12])te(new Zt(.035,.028,.72,8),"tan",pe,.36,ue);te(new Zt(.09,.13,.5,10),"tan",.46,1.16,0,0,-.5),te(new Ti(.09,.2,5,10),"tan",.66,1.4,0,0,1.2),te(new Gt(.035,8,8),"black",.82,1.35,0),te(new Cn(.13,.025,6,16),"red",.46,1.12,0,le/2,-.5);for(let pe of[-1,1])te(new Zt(.013,.02,.42,6),"wood",.56,1.66,pe*.13,pe*.5,.15),te(new Zt(.01,.014,.2,6),"wood",.64,1.74,pe*.17,pe*.5,-.8);R.position.set(ke,Ct?.22:.08,st),R.rotation.set(Ct?-le/2:0,Rt,0,"YXZ"),i.add(R),y(ke,st,Ct?1.3:1.15,Ct?1:.55)}f("iron",4.2,.04,.1,2.8,.03,-2.9),Re(3.9,-2.9,0),Re(2.2,-2.9,0),Re(-1.15,-2.15,.5,!0),tt.push({id:"x-deer",title:"Dasher",text:"One of the display reindeer, off its track and on its side at the foot of the sleigh steps.",x:-1.15,y:.5,z:-2.15,r:.5}),N(Te,.95,1.9,-3.7,.03,.35,1.3,-le/2,{transparent:!0,depthWrite:!1,color:11542552}),Ce(1,-2.75,1.15,.3),Ce(2,-1.9,-.55,.2);{let ke=N(Lt(256,256,st=>{st.clearRect(0,0,256,256),st.fillStyle="rgba(120,150,165,.5)",st.beginPath();for(let Rt=0;Rt<40;Rt++){let Ct=Rt/40*6.283,R=88+Math.sin(Rt*1.7)*14+Math.sin(Rt*.6)*14;st.lineTo(128+Math.cos(Ct)*R,128+Math.sin(Ct)*R)}st.fill();for(let Rt=0;Rt<260;Rt++){let Ct=Me()*6.283,R=Me()*84;st.fillStyle=Me()>.4?"#ffd768":"#fff1b8",st.fillRect(128+Math.cos(Ct)*R,128+Math.sin(Ct)*R,3,3)}}),.75,.75,-2.55,.034,.35,0,-le/2,{transparent:!0,roughness:.08,depthWrite:!1});ke.renderOrder=1,tt.push({id:"x-glitter",title:"Puddle on the floor",text:"Clear liquid, dried at the edges, with gold glitter in it. The report calls it a spilled drink.",x:-2.55,y:.1,z:.35,r:.4})}let Le=4.7,Ue=3;f("red",1,.5,1,Le,.35,Ue),f("gold",1.08,.08,1.08,Le,.62,Ue),f("red",.22,1.5,1,Le+.5,1.15,Ue),M("gold",new Cn(.42,.07,8,24,le),Le+.5,1.88,Ue,le/2);for(let ke of[-1,1])f("red",.9,.3,.18,Le,.78,Ue+ke*.5),S("gold",.1,Le-.45,.95,Ue+ke*.5),S("gold",.09,Le+.5,2,Ue+ke*.48);y(Le+.05,Ue,1.2,1.25),H("wood",4.3,1.55,1.15,.75,.7),m("cream",.05,.045,.11,4.75,.755,1.4),E("cream",.035,.01,4.81,.755,1.4),m("gold",.02,.075,.1,4.7,.75,1.75),m("wood",.014,.014,.09,4.7,.84,1.75);{let ke=I(new Eo(.075,.115,28),l({color:1905163,side:Jt}),4.45,.702,1.4,!1);ke.rotation.x=-le/2}tt.push({id:"x-table",title:"Santa\u2019s side table",text:"A hand bell, a full mug of cold cocoa, and a round mark in the dust where something heavy used to stand.",x:4.6,y:.85,z:1.5,r:.32}),H("wood",-5,3.1,.95,2,.78),T(-5.2,.78,3.9,!0,1.2),u(-4,3.1,-le/2,"red"),m("red",.24,.24,.75,5.35,.55,-4.6,{rx:le/2}),f("red",.46,.5,.75,5.35,.32,-4.6),f("white",.3,.03,.02,5.35,.62,-4.2),G(1.55,4.7,1.9),G(-2.2,4.6,2.5),G(5.2,4.8,1.9);for(let[ke,st,Rt,Ct]of[[-1.2,4.9,.36,"red"],[-3,4.2,.3,"blue"],[2.4,4.9,.4,"green"],[3,4.7,.28,"red"],[4.2,4.8,.4,"blue"]])ne(ke,st,Rt,Ct);for(let[ke,st]of[[-.95,He+.35],[.95,He+.35]])for(let Rt=0;Rt<9;Rt++)m(Rt%2?"snow":"red",.07,.07,.2,ke,.1+Rt*.2,st);N(k(["NORTH POLE"],1024,170,"#8d1c1a","#ffe9b0","700 128px Oswald"),2.5,.42,0,2.86,He+.19,0,0,{emissive:5909010,emissiveIntensity:.5}),z(-5.8,He+.3,5.8,He+.3,3.2),z(-5.8,rt-.2,5.8,rt-.2,3.2),z(-5.8,He+.3,-5.8,rt-.2,3.2),z(5.8,He+.3,5.8,rt-.2,3.2),ht=[Ee(-4.95,.785,2.45,le/2),Ee(-4.95,.785,3.1,le/2),Ee(3.95,.705,1.6),Pe(-5.83,1.75,2.1,le/2),Pe(5.83,1.7,-2,-le/2),Pe(5.83,1.7,-2.8,-le/2),Ee(4.6,.665,3,-le/2),Pe(-5.83,1.75,2.9,le/2),Pe(-5.83,1.75,3.6,le/2)],a.hearth=v(16763274,26,-2.2,2.9,-.6,13),a.desk=v(16756837,20,3.4,2.5,2.4,11),a.tree=v(16743002,7,-3.4,1.9,3.7,6)}Pt(e.drops[0].docs||[],ht,Wt,"hub"),ae.forEach(([J,Q,he],Ne)=>{let Re=e.drops[Ne+1],Le="r"+Re.n,Ue=et[Re.n]||"office";Ft[Ne+1]=Re.open?Nr[Ue][0]:`the room behind door ${Re.n}`,g(),B(Le,Re.n,J,Q,he,1.85,"hub"),g(J,Q,he);let ke=[-4.5,4.5,-8,0],st=_(-4.5,-8),Rt=_(4.5,0);if(L[Le]=[Math.min(st[0],Rt[0]),Math.max(st[0],Rt[0]),Math.min(st[1],Rt[1]),Math.max(st[1],Rt[1])],!Re.open){L[Le]=null,g();return}let Ct=P[Ue],R={office:[],security:[],photostudio:[],mailroom:[],lounge:[],workshop:[],dock:[],lab:[],kitchen:[V(.6,1.3)],bedroom:[]}[Ue];C(ke,"s",[[...K]],Ct,Ct==="wallB"?null:"dark"),C(ke,"n",R,Ct,Ct==="wallB"?null:"dark"),C(ke,"w",["office","bedroom"].includes(Ue)?[V(Ue==="office"?-3.9:-5.4,1.4)].slice(Ue==="office"?1:0):[],Ct,Ct==="wallB"?null:"dark"),C(ke,"e",Ue==="office"?[V(-3.9,1.5)]:[],Ct,Ct==="wallB"?null:"dark");let te=["workshop","dock","lab","security"].includes(Ue);te&&oe.push(Le),Ze(ke,te?"grey":"floor");let pe=ve[Ue]();n.xmas&&z(-4.3,-.2,4.3,-.2,3.15);let ue=j[Ue]||n.cool;a[Le]=v(ue?13952752:16760184,25,0,2.75,-3.9,13),ue?(I(new hn(1.6,.06,.24),new en({color:15267066}),0,3.05,-3.9,!1),h[Le]=.015):(m("iron",.008,.008,.55,0,3.25,-3.9,{s:6}),T(0,2.75,-3.9,!0,1.3)),Pt(Re.docs||[],pe,ce,Le),g()});for(let J of tt)q({kind:"extra",room:"hub",...J});if(A.length){let J=new Gt(.026,6,5),Q=new Et;for(let he=0;he<4;he++){let Ne=A.filter(Ue=>Ue[0]===he),Re=new xo(J,D[he],Ne.length);Ne.forEach((Ue,ke)=>Re.setMatrixAt(ke,Q.setPosition(Ue[1],Ue[3],Ue[2]))),Re.frustumCulled=!1,i.add(Re);let Le=D[he].color.clone();p.push(Ue=>{D[he].color.copy(Le).multiplyScalar(.75+.35*Math.sin(Ue*1.6+he*1.57))})}}let Kt=[Nt,...Object.values(L).filter(Boolean)],On=(J,Q)=>Kt.some(he=>J>he[0]-.5&&J<he[1]+.5&&Q>he[2]-.5&&Q<he[3]+.5),Xn=I(new mi(140,40),l({color:n.snow?9413557:n.sea?727072:1316891,roughness:n.sea?.3:.95,metalness:n.sea?.3:0}),0,n.sea?-1.6:-.25,0,!1);if(Xn.rotation.x=-le/2,n.snow){let Q=new Float32Array(4200);for(let Le=0;Le<1400;Le++){let Ue,ke;do Ue=(Me()-.5)*52,ke=(Me()-.5)*52;while(On(Ue,ke));Q.set([Ue,Me()*9,ke],Le*3)}let he=new Bt;he.setAttribute("position",new Yt(Q,3));let Ne=new Is(he,new is({color:15923195,size:.06,transparent:!0,opacity:.85,depthWrite:!1}));Ne.frustumCulled=!1,i.add(Ne);let Re=0;p.push(Le=>{let Ue=Math.min(Le-Re,.1);Re=Le;for(let ke=0;ke<1400;ke++){let st=Q[ke*3+1]-Ue*(.8+ke%5*.12);st<-.2&&(st+=9),Q[ke*3+1]=st}he.attributes.position.needsUpdate=!0})}else r.weather(On);h.board=0,r.finish(),(n.cool||n.xmas)&&(a.hemi.intensity=.8);let Tn=.3,qn=(J,Q,he,Ne)=>J&&Q>J[0]+Ne&&Q<J[1]-Ne&&he>J[2]+Ne&&he<J[3]-Ne,Pn={hub:Nt,...L};function ci(J,Q){for(let he in Pn)if(qn(Pn[he],J,Q,0))return he;return null}function $s(J,Q){let he=!1;for(let Re in Pn)qn(Pn[Re],J,Q,Tn+.14)&&(he=!0);let Ne=jn/2-Tn+.06;for(let Re in O){let Le=O[Re];Le.k<.55||(Math.abs(Math.cos(Le.ry))>.5?Math.abs(J-Le.x)<Ne&&Math.abs(Q-Le.z)<.8:Math.abs(Q-Le.z)<Ne&&Math.abs(J-Le.x)<.8)&&(he=!0)}if(!he)return!1;for(let Re of c)if(J>Re[0]-Tn&&J<Re[1]+Tn&&Q>Re[2]-Tn&&Q<Re[3]+Tn)return!1;return!0}return{...r,beams:[],free:$s,roomAt:ci,lights:a,hub:"hub",order:["hub",...ae.map((J,Q)=>"r"+(Q+2))],names:Ft,hard:oe,extras:tt,snow:!!n.snow,start:{x:.4,z:3.6,yaw:.06}}}var ft=Math.PI,Ud=i=>i*ft/180;function Fd(i,e){let{std:t}=i,n=(O,B)=>{let q=t({map:O,vertexColors:!0,...B});return q.color.setScalar(1.75),q},s={matte:t({vertexColors:!0,roughness:.88}),wood:n(Qn([30,5,76],5,12),{roughness:.6}),fabric:n(an(30,3,78,5),{roughness:1}),stone:n(an(30,3,76,14),{roughness:.95}),metal:t({vertexColors:!0,metalness:.6,roughness:.36}),gloss:t({vertexColors:!0,roughness:.2}),glass:t({vertexColors:!0,roughness:.08,transparent:!0,opacity:.38,depthWrite:!1}),glow:new en({vertexColors:!0,toneMapped:!1})},r={},o=new ot,a=new Et,l=new Et,c=new Mn,d=new xn,p=new W(1,1,1),h={},g=(O,B)=>h[O]||=B();function _(O,B,q,Z,H,u,x,T,ee="matte",ge=p){let Se=O.index?O.toNonIndexed():O.clone(),Ie=Se.attributes.position.count;if(Se.applyMatrix4(l.compose(new W(B,q,Z),c.setFromEuler(d.set(H,u,x)),ge).premultiply(a)),ee==="wood"||ee==="fabric"||ee==="stone"){let ct=Se.attributes.position,ye=Se.attributes.normal,Te=Se.attributes.uv;for(let Ce=0;Ce<Ie;Ce++){let le=Math.abs(ye.getX(Ce))>.6,et=Math.abs(ye.getY(Ce))>.6;Te.setXY(Ce,(le?ct.getZ(Ce):ct.getX(Ce))*.5,(et?ct.getZ(Ce):ct.getY(Ce))*.5)}}o.set(T);let Ye=new Float32Array(Ie*3);for(let ct=0;ct<Ie;ct++)Ye.set([o.r,o.g,o.b],ct*3);Se.setAttribute("color",new Yt(Ye,3)),(r[s[ee]?ee:"matte"]||=[]).push(Se)}let M={box:()=>new hn(1,1,1),cylinder:()=>new Zt(.5,.5,1,20),cone:()=>new Ai(.5,1,20),sphere:()=>new Gt(.5,18,12)},f=O=>O.shape==="torus"?new Cn(Math.max(.01,(O.size[0]-O.size[1])/2),O.size[1]/2,8,26):O.shape==="capsule"?new Ti(O.size[0]/2,Math.max(.01,O.size[1]-O.size[0]),5,14):g(O.shape,M[O.shape]||M.box),m=O=>O.shape==="torus"||O.shape==="capsule"?p:new W(...O.size);function S(O){let B=new Bn,q=new Bn,Z=null;for(let H of O){let u=f(H),x=new Bn().setFromBufferAttribute(u.attributes.position),T=new Et().compose(new W(...H.at),new Mn().setFromEuler(new xn(...H.rot.map(Ud))),m(H));x.applyMatrix4(T),B.union(x),x.min.y<1.9&&q.union(x);let ee=H.finish!=="glow"&&(H.shape==="box"||H.shape==="cylinder")&&H.rot[0]%180===0&&H.rot[2]%180===0,ge=x.max.x-x.min.x,Se=x.max.z-x.min.z;ee&&x.max.y>.3&&x.max.y<1.35&&ge>=.38&&Se>=.3&&(Z||=[]).push({y:x.max.y,w:ge,d:Se,x:(x.max.x+x.min.x)/2,z:(x.max.z+x.min.z)/2})}return Z=(Z||[]).filter(H=>!O.some(u=>Math.abs(u.at[0]-H.x)<.12&&Math.abs(u.at[2]-H.z)<.12&&u.at[1]-u.size[1]/2>=H.y-.02&&u.at[1]<H.y+.6)).sort((H,u)=>u.w*u.d-H.w*H.d)[0]||null,{all:B,low:q.isEmpty()?B:q,top:Z}}let E=(O,B,q,Z)=>{for(let H of O)_(f(H),H.at[0]+B,H.at[1]+q,H.at[2]+Z,...H.rot.map(Ud),H.color,H.finish,m(H))},y,I={B:(O,B,q,Z,H,u,x,T,ee=[0,0,0])=>_(g("box",M.box),Z,H+B/2,u,...ee,x,T,new W(O,B,q)),C:(O,B,q,Z,H,u,x,T,ee=[0,0,0],ge=16)=>_(new Zt(O,B,q,ge),Z,H+q/2,u,...ee,x,T),S:(O,B,q,Z,H,u,x=[1,1,1])=>_(g("ball",()=>new Gt(1,16,11)),B,q,Z,0,0,0,H,u,new W(O*x[0],O*x[1],O*x[2])),O:(O,B,q,Z,H,u,x,T=[0,0,0],ee=2*ft)=>_(new Cn(O,B,7,24,ee),q,Z,H,...T,u,x),K:(O,B,q,Z,H,u,x,T=[0,0,0])=>_(new Ti(O,B,5,12),q,Z,H,...T,u,x),I:(O,B,q,Z,H,u,x=[1,1,1])=>_(new Ls(O,0),B,q,Z,Me()*3,Me()*6,0,H,u,new W(...x)),legs:(O,B,q,Z,H,u="wood")=>{for(let x of[-1,1])for(let T of[-1,1])I.B(Z,q,Z,x*(O/2-Z/2-.02),0,T*(B/2-Z/2-.02),H,u)},pic:(O,B,q,Z,H,u,x={},T=0)=>{let ee=y.scale,[ge,Se]=v(Z*ee,u*ee);return i.plane(O,B*ee,q*ee,ge,y.y+H*ee,Se,y.ry,T,x)},halo:(O,B,q,Z,H)=>{let u=y.scale,[x,T]=i.at(...v(B*u,Z*u)),ee=new ns(H?k(H):i.glowM);ee.scale.setScalar(O*u),ee.position.set(x,y.y+q*u,T),ee.renderOrder=3,e.add(ee)},flame:(O,B,q,Z=1)=>{I.S(.022*Z,O,B+.05*Z,q,"#ffc45a","glow",[1,2.3,1]),I.halo(.55*Z,O,B+.05*Z,q)},say:(O,B,q,Z,H,u,x,T,ee,ge)=>I.pic(i.text(O,1024,Math.round(1024*q/B),x,T,`700 ${Math.round(1024*q/B/O.length*.62)}px ${ee||"Oswald, sans-serif"}`),B,q,Z,H,u,ge),books:(O,B,q,Z,H=.2)=>{let u=B-O/2,x=["#5a2419","#24402f","#203d63","#2a2522","#b5a682","#7d241c","#6a4a2a"];for(;u<B+O/2-.05;){let T=.03+Me()*.035,ee=.2+Me()*.09;Me()>.06&&I.B(T,ee,H,u+T/2,q,Z,x[Me()*7|0],"matte"),u+=T+.005}},bottles:(O,B,q,Z)=>{let H=["#3c5a3e","#5a2a16","#2c4050","#a8a27c","#6a1f1c"];for(let u=B-O/2+.05;u<B+O/2;u+=.11+Me()*.07){let x=.15+Me()*.08;I.C(.036,.038,x,u,q,Z,H[Me()*5|0],"gloss",void 0,9),I.C(.012,.018,.07,u,q+x,Z,"#1b1a18","gloss",void 0,7)}},clock:(O,B,q,Z,H)=>{let u=/(\d{1,2})[:.](\d\d)/.exec(H||"")||[0,10,9];I.pic(i.face(+u[1],+u[2],"#ddd2b4"),O,O,B,q,Z)}},N={},k=O=>N[O]||=Object.assign(i.glowM.clone(),{color:new ot(O)}),v=(O,B)=>{let q=Math.cos(y.ry),Z=Math.sin(y.ry);return[y.x+O*q+B*Z,y.z-O*Z+B*q]},C=o_(I,i);function K(O,B){y={x:O.x,y:O.y||0,z:O.z,ry:O.ry||0,scale:O.scale||1},a=new Et().compose(new W(B.x,0,B.z),new Mn().setFromEuler(new xn(0,B.ry,0)),p).multiply(new Et().compose(new W(y.x,y.y,y.z),new Mn().setFromEuler(new xn(0,y.ry,0)),new W(y.scale,y.scale,y.scale))),O.parts?E(O.parts,...O.shift):C[O.type]?.(O.color,O.color2,O.text,O)}function V(){for(let[O,B]of Object.entries(r)){let q=new St(wc(B),s[O]);q.castShadow=!["glow","glass"].includes(O),q.receiveShadow=O!=="glow",O==="glass"&&(q.renderOrder=1),q.matrixAutoUpdate=!1,e.add(q),B.forEach(Z=>Z.dispose())}}return{draw:K,finish:V,measure:S,G:I,types:Object.keys(C)}}var Od={desk:[.78,1.8,.84],table:[.77,1.5,.85],long_table:[.8,2.9,1],round_table:[.76,.85,.8],side_table:[.6,.55,.5],coffee_table:[.45,1.2,.6],picnic_table:[.76,1.65,.7],counter:[.95,2.5,.7],bar:[1.1,3.1,.5,.12],workbench:[.92,2.3,.75],display_case:[1.05,1.5,.6],altar:[1,1.7,.75],podium:[1.15,.5,.4],monitor_desk:[.8,2.3,.7,.05],shelves:[1.02,1.3,.4],filing_cabinet:[1.32,.5,.55],dresser:[.88,1.3,.48],safe:[1,.7,.6],bed:[.66,1.4,.8,.5],sofa:[.47,1.5,.5,.12],bench:[.48,1.6,.45],piano:[1.25,1.2,.35,-.1],fireplace:[1.67,2.2,.4,.05],sink:[.9,.4,.5,0],crate:[.8,.7,.7],crate_stack:[.8,.65,.7,0],barrel:[.87,.5,.5],cardboard_boxes:[.55,.5,.5,.1],gurney:[.84,.65,1.2,.2],coffin:[1.05,1.4,.5],stage:[.35,2.6,.8,.4],hay_bale:[.65,1.05,.6],stool:[.78,.4,.4],tombstone:[.03,.5,.3,.42],rock:[.8,.5,.45],stove:[.97,.6,.5],boat:[1.12,.5,.5],machine:[1.2,.6,.5,.2]},qo={fireplace:[.7,"#ff8a3c",1],campfire:[.5,"#ff8030",0],lamp_post:[2.8,"#ffd9a0",0],chandelier:[-.7,"#ffc98a",0],neon_sign:[2.2,"",.5],christmas_tree:[1.6,"#ff9a6a",0],candle_stand:[1.5,"#ffb060",0],floor_lamp:[1.5,"#ffc583",0],monitor_desk:[1.6,"#9fd8d0",.6],hanging_lamp:[-.7,"#ffc98a",0],jukebox:[1,"#ff9ab0",.6],lamp:[1.2,"#ffc583",0],candles:[1.2,"#ffb060",0],arcade_cabinet:[1.2,"#7fb8ff",.7]};function o_(i,e){let{B:t,C:n,S:s,O:r,K:o,I:a,legs:l,pic:c,halo:d,flame:p,say:h,books:g,bottles:_,clock:M}=i,f="#5d3a20",m="#3a2415",S="#3a3b3d",E="#a3a9ad",y="#b98c43",I="#1a1a1b",N="#cdbf9e",k=(u,x,T,ee,ge,Se,Ie,Ye,ct=y)=>{t(u,x,T,ee,ge,Se,Ye,"wood");for(let ye=0;ye<Ie;ye++)t(u-.08,x/Ie-.04,.02,ee,ge+ye*x/Ie+.02,Se+T/2,Ye,"wood"),s(.018,ee,ge+(ye+.5)*x/Ie,Se+T/2+.025,ct,"metal")},v=(u,x)=>Lt(384,256,(T,ee,ge)=>{let Se=T.createLinearGradient(0,0,0,ge);Se.addColorStop(0,x||"#6f7f86"),Se.addColorStop(.6,"#b5a98a"),Se.addColorStop(.61,"#3d4632"),Se.addColorStop(1,"#191d15"),T.fillStyle=Se,T.fillRect(0,0,ee,ge);for(let Ie=0;Ie<3;Ie++){T.fillStyle=["#4f5b52","#36423a","#232c26"][Ie],T.beginPath(),T.moveTo(0,ge);for(let Ye=0;Ye<=12;Ye++)T.lineTo(Ye*32,120+Ie*32+Math.sin(Ye*(.6+Ie*.3)+u+Ie)*(26-Ie*5));T.lineTo(ee,ge),T.fill()}}),C=(u,x,T,ee,ge,Se,Ie=9)=>{for(let Ye=0;Ye<Ie;Ye++)n(u/Ie*.62,u/Ie*.62,x,T-u/2+(Ye+.5)*u/Ie,ee,ge,Se,"fabric",void 0,8)},K=(u,x,T,ee,ge,Se=7)=>{for(let Ie=0;Ie<Se;Ie++){let Ye=Ie/Se*6.28;a(u*(.5+Me()*.2),x+Math.cos(Ye)*u*.55,T+(Me()-.4)*u*.8,ee+Math.sin(Ye)*u*.55,ge,"matte")}a(u*.7,x,T+u*.25,ee,ge,"matte")},V=(u,x,T,ee)=>{t(u,T,.03,0,0,-x/2+.02,ee,"wood");for(let ge of[-1,1])t(.05,T,x,ge*(u/2-.025),0,0,ee,"wood")},O=(u=f)=>{l(.46,.46,.45,.045,u),t(.46,.05,.46,0,.44,0,u,"wood");for(let x of[-1,1])t(.045,.55,.045,x*.19,.47,-.2,u,"wood");for(let x of[.6,.76,.92])t(.36,.08,.03,0,x,-.2,u,"wood")},B=(u,x,T,ee,ge="#7d5a38")=>{t(u,u,u,x,T,ee,ge,"wood");for(let Se of[-1,1])for(let Ie of[-1,1])t(.07,u+.01,.07,x+Se*u/2,T,ee+Ie*u/2,m,"wood");for(let Se of[.03,u-.09])t(u+.04,.06,u+.04,x,T+Se,ee,m,"wood")},q=(u="#6a4526")=>{n(.27,.27,.85,0,0,0,u,"wood"),n(.31,.31,.4,0,.22,0,u,"wood");for(let x of[.1,.7])n(.295,.295,.04,0,x,0,S,"metal");t(.4,.01,.4,0,.855,0,u,"wood")},Z=(u,x,T,ee=.2)=>{n(u,u,ee,x,u-ee/2,T,"#141414","matte",[0,0,ft/2]),n(u*.55,u*.55,ee+.02,x,u-ee/2-.01,T,E,"metal",[0,0,ft/2])},H=(u,x=1,T="#e8c88c")=>{n(.09*x,.15*x,.17*x,0,u,0,T,"glow"),d(.75*x,0,u+.1*x,0)};return{desk:(u=f,x=y)=>{t(1.9,.05,.9,0,.73,0,u,"wood");for(let T of[-1,1])k(.48,.7,.8,T*.68,.03,0,3,u,x);t(.9,.45,.04,0,.28,-.3,u,"wood")},table:(u=f)=>{l(1.6,.9,.72,.07,u),t(1.6,.05,.9,0,.72,0,u,"wood"),t(1.4,.08,.7,0,.64,0,u,"wood")},long_table:(u=f)=>{t(3,.06,1.1,0,.74,0,u,"wood");for(let x of[-1,1])t(.12,.7,.7,x*1.1,.04,0,u,"wood"),t(.14,.06,.95,x*1.1,0,0,u,"wood");t(2.1,.1,.06,0,.3,0,u,"wood")},round_table:(u=f)=>{n(.55,.55,.045,0,.715,0,u,"wood",void 0,28),n(.05,.07,.7,0,.03,0,u,"wood"),n(.1,.3,.05,0,0,0,u,"wood")},side_table:(u=f)=>{l(.6,.55,.56,.045,u),t(.6,.04,.55,0,.56,0,u,"wood"),t(.5,.12,.45,0,.43,0,u,"wood"),s(.016,0,.49,.24,y,"metal")},coffee_table:(u=f)=>{l(1.25,.65,.41,.06,u),t(1.25,.04,.65,0,.41,0,u,"wood"),t(1.1,.03,.5,0,.14,0,u,"wood")},picnic_table:(u="#6f5a3e")=>{for(let x=0;x<5;x++)t(1.7,.04,.14,0,.72,-.32+x*.16,u,"wood");for(let x of[-1,1]){t(1.7,.04,.26,0,.42,x*.62,u,"wood");for(let T of[-1,1])t(.07,.85,.07,x*.6,-.02,T*.32,u,"wood",[T*-.5,0,0]);t(.07,.07,1.4,x*.6,.36,0,u,"wood")}},counter:(u="#6b4d33",x="#3a2a1e")=>{t(2.5,.88,.62,0,.03,0,u,"wood"),t(2.6,.05,.75,0,.9,0,x,"gloss");for(let T=0;T<4;T++)t(.54,.66,.02,-.93+T*.62,.12,.315,u,"wood");t(2.5,.06,.64,0,0,0,I,"matte")},bar:(u="#4a2c1a",x="#2a1a10")=>{t(3.1,1.03,.45,0,0,.1,u,"wood"),t(3.2,.06,.6,0,1.04,.1,x,"gloss");for(let T=0;T<5;T++)t(.5,.7,.02,-1.22+T*.61,.18,.33,u,"wood");n(.022,.022,3.1,0,-1.35,.42,y,"metal",[0,0,ft/2]);for(let T of[1.4,1.8,2.2])t(3,.035,.2,0,T,-.29,u,"wood"),_(2.8,0,T+.035,-.29);t(3.05,1.3,.03,0,1.3,-.385,x,"wood")},workbench:(u="#7a5a3a")=>{t(2.4,.09,.8,0,.83,0,u,"wood");for(let x of[-1,1])for(let T of[-.3,.3])t(.1,.83,.1,x*1.05,0,T,u,"wood");t(2.1,.05,.6,0,.22,0,u,"wood"),B(.32,-.6,.27,0),n(.12,.12,.25,.5,.27,0,S,"metal"),t(.2,.14,.16,1.02,.92,.3,S,"metal")},display_case:(u="#4a3020",x="#7a2a2a")=>{t(1.6,.55,.65,0,0,0,u,"wood"),t(1.5,.02,.56,0,.58,0,x,"fabric"),t(1.58,.44,.63,0,.58,0,"#bcd4dc","glass"),t(1.6,.03,.65,0,1.02,0,"#c8dce2","glass");for(let T of[-1,1])for(let ee of[-1,1])t(.03,.5,.03,T*.785,.55,ee*.31,y,"metal");for(let T=0;T<4;T++)s(.05,-.5+T*.33,.64,0,[y,E,"#7f98a6","#8d6a3a"][T],"metal")},altar:(u="#d6cdb8",x="#7a1f22")=>{t(1.7,.95,.7,0,0,0,"#5a5048","stone"),t(1.8,.05,.8,0,.95,0,u,"fabric"),t(1.84,.32,.02,0,.66,.4,u,"fabric"),t(.5,.8,.02,0,.19,.415,x,"fabric"),t(.05,.3,.01,0,.42,.43,y,"metal"),t(.2,.05,.01,0,.58,.43,y,"metal")},podium:(u=f)=>{t(.5,1.05,.4,0,.05,0,u,"wood"),t(.62,.05,.48,0,0,0,u,"wood"),t(.65,.05,.5,0,1.1,0,u,"wood"),t(.32,.5,.02,0,.4,.205,m,"wood")},monitor_desk:(u="#4b5054")=>{t(2.4,.05,.85,0,.75,0,u,"metal");for(let x of[-1.12,0,1.12])t(.05,.75,.75,x,0,0,I,"matte");t(2.3,1.15,.07,0,1.15,-.38,I,"matte");for(let x=0;x<6;x++)c(Lt(200,140,(T,ee,ge)=>{T.fillStyle="#0d1c18",T.fillRect(0,0,ee,ge),T.strokeStyle="#5b9482",T.lineWidth=2;let Se=55+x*13;for(let[Ie,Ye]of[[0,0],[ee,0],[0,ge],[ee,ge]])T.beginPath(),T.moveTo(Ie,Ye),T.lineTo(Se+(Ie?42:0),50+(Ye?34:0)),T.stroke();T.strokeRect(Se,50,42,34),T.fillStyle="#b7f5dc",T.font="14px monospace",T.fillText("CAM "+(x+1),8,18)}),.68,.48,-.75+x%3*.75,x<3?2.02:1.46,-.34,{emissive:16777215,emissiveIntensity:.25})},bookcase:(u=m)=>{V(1.6,.4,2.4,u);for(let x=0;x<6;x++)t(1.52,.035,.37,0,.06+x*.46,0,u,"wood"),x<5&&g(1.42,0,.095+x*.46,.02,.22)},shelves:(u="#5a4a38")=>{V(1.6,.45,2.1,u),[.06,.5,.98,1.55,2.05].forEach((x,T)=>{if(t(1.52,.035,.42,0,x,0,u,"wood"),!(T===2||T>3))for(let ee=-.58;ee<.6;ee+=.3)Me()>.35?t(.25,.2+Me()*.1,.3,ee,x+.035,0,["#9a774b","#7f8a78","#8a6a4a"][Me()*3|0],"matte"):n(.08,.08,.22,ee,x+.035,.02,"#9fb4a4","gloss")})},filing_cabinet:(u="#4d5a50")=>{t(.55,1.32,.62,0,0,0,u,"metal");for(let x=0;x<4;x++)t(.48,.29,.02,0,.04+x*.32,.315,u,"metal"),t(.14,.025,.03,0,.2+x*.32,.33,E,"metal"),t(.12,.05,.01,0,.25+x*.32,.327,N,"matte")},lockers:(u="#56656c")=>{for(let x=0;x<4;x++){t(.39,1.85,.52,-.6+x*.4,.05,0,u,"metal");for(let T=0;T<3;T++)t(.2,.015,.01,-.6+x*.4,1.6+T*.05,.264,I,"matte");t(.025,.12,.03,-.46+x*.4,.95,.27,E,"metal")}t(1.6,.05,.5,0,0,0,I,"matte")},wardrobe:(u=f)=>{t(1.24,1.98,.6,0,.08,0,u,"wood"),t(1.3,.06,.65,0,2.04,0,u,"wood"),t(1.3,.1,.65,0,0,0,u,"wood");for(let x of[-1,1])t(.56,1.8,.025,x*.3,.16,.305,u,"wood"),t(.38,1.5,.02,x*.3,.3,.32,u,"wood"),s(.022,x*.06,1.05,.34,y,"metal")},dresser:(u=f)=>{k(1.36,.8,.48,0,.05,0,3,u),t(1.4,.04,.52,0,.84,0,u,"wood");for(let x of[-.35,.35])for(let T=0;T<3;T++)s(.018,x,.18+T*.27,.265,y,"metal")},safe:(u="#2f3a38")=>{t(.8,.96,.66,0,.04,0,u,"metal"),t(.66,.8,.04,0,.12,.33,u,"metal"),n(.08,.08,.04,.02,.58,.36,E,"metal",[ft/2,0,0]),r(.1,.012,-.18,.5,.38,y,"metal");for(let x of[-1,1])t(.12,.05,.5,x*.3,0,0,I,"matte")},body_drawers:()=>{t(2.1,2.2,.45,0,0,-.02,"#8f999d","metal");for(let u=0;u<3;u++)for(let x=0;x<3;x++)t(.64,.66,.04,-.68+u*.68,.06+x*.71,.22,"#b5bdc0","metal"),t(.04,.2,.05,-.45+u*.68,.28+x*.71,.26,I,"metal"),t(.14,.08,.01,-.72+u*.68,.5+x*.71,.245,N,"matte")},bed:(u="#7a2f2c",x=f)=>{t(1.7,1.15,.08,0,0,-1.06,x,"wood"),t(1.7,.6,.07,0,0,1.06,x,"wood"),t(1.6,.25,2.05,0,.14,0,x,"wood"),t(1.55,.22,2,0,.38,0,"#d5d2c6","fabric"),t(1.62,.08,1.35,0,.57,.32,u,"fabric");for(let T of[-.38,.38])t(.62,.14,.4,T,.6,-.75,"#e2ded0","fabric")},sofa:(u="#4d3b34")=>{t(2.2,.28,.9,0,.1,0,u,"fabric"),t(2.2,.75,.22,0,.1,-.36,u,"fabric");for(let x of[-1,1])t(.2,.52,.9,x*1,.1,0,u,"fabric"),t(.86,.13,.64,x*.45,.37,.1,u,"fabric"),t(.8,.4,.16,x*.45,.48,-.22,u,"fabric");l(2.1,.8,.1,.06,m)},armchair:(u="#5a2419")=>{t(.9,.3,.85,0,.1,0,u,"fabric"),t(.9,.8,.2,0,.1,-.34,u,"fabric");for(let x of[-1,1])t(.17,.52,.85,x*.38,.1,0,u,"fabric");t(.58,.13,.62,0,.38,.08,u,"fabric"),l(.8,.8,.1,.06,m)},chair:u=>O(u),stool:(u=f)=>{n(.19,.19,.06,0,.72,0,u,"wood");for(let x=0;x<4;x++){let T=x*ft/2+.78;n(.018,.022,.73,Math.cos(T)*.13,0,Math.sin(T)*.13,u,"wood",void 0,8)}r(.15,.012,0,.28,0,u,"metal",[ft/2,0,0])},bench:(u=f)=>{t(1.7,.06,.45,0,.42,0,u,"wood");for(let x of[-1,1])t(.07,.42,.4,x*.7,0,0,u,"wood");t(1.3,.06,.05,0,.2,0,u,"wood")},pew:(u=f)=>{t(2.3,.05,.42,0,.42,.05,u,"wood"),t(2.3,.6,.05,0,.4,-.2,u,"wood",[-.12,0,0]);for(let x of[-1,1])t(.07,.98,.6,x*1.16,0,0,u,"wood");t(2.3,.04,.2,0,.8,-.32,u,"wood")},piano:(u="#2a1812")=>{t(1.5,1.2,.38,0,0,-.16,u,"gloss"),t(1.5,.05,.42,0,1.2,-.15,u,"gloss"),t(1.46,.16,.36,0,.58,.18,u,"gloss"),t(1.32,.03,.2,0,.735,.24,"#ece6d6","gloss");for(let x=0;x<18;x++)x%7!==2&&x%7!==6&&t(.03,.025,.11,-.61+x*.072,.76,.2,I,"gloss");for(let x of[-1,1])t(.09,.6,.1,x*.66,0,.3,u,"gloss");t(.55,.3,.02,0,.86,.05,u,"gloss",[-.2,0,0]),t(.3,.22,.005,0,.88,.075,N,"matte",[-.2,0,0])},fireplace:(u="#77706a")=>{for(let x of[-1,1])t(.5,1.45,.62,x*.95,0,-.15,u,"stone");t(2.4,.36,.62,0,1.2,-.15,u,"stone"),t(2,1.4,.42,0,1.6,-.26,u,"stone"),t(2.6,.09,1,0,0,0,u,"stone"),t(1.42,1.2,.06,0,.09,-.4,"#0c0a09","matte"),t(2.6,.1,.6,0,1.56,-.08,m,"wood");for(let x=0;x<4;x++)n(.055,.065,.85,-.12+x*.08,-.2+x%2*.1,-.18+x%3*.07,"#2a1a10","wood",[0,x*.3,1.5+x%2*.2]);s(.24,0,.16,-.15,"#ff6a1c","glow",[1.6,.35,.7]);for(let x=0;x<6;x++)s(.05,-.25+x*.1,.32+x%3*.08,-.15+x%2*.06,x%2?"#ffb347":"#ff7a22","glow",[1,2.6,1]);d(2,0,.45,-.05),n(.01,.01,.8,1.35,.1,.3,S,"metal",[0,0,.1])},stove:(u="#23262a")=>{t(.8,.9,.7,0,.02,0,u,"gloss"),t(.8,.03,.72,0,.92,0,I,"metal");for(let x of[-1,1])for(let T of[-1,1])r(.09,.015,x*.19,.96,T*.17,S,"metal",[ft/2,0,0]);t(.62,.45,.02,0,.2,.355,"#3a4048","gloss"),n(.014,.014,.6,0,.42,.4,E,"metal",[0,0,ft/2]);for(let x=0;x<4;x++)n(.025,.025,.03,-.24+x*.16,.8,.36,E,"metal",[ft/2,0,0])},fridge:(u="#cfd2cc")=>{t(.8,1.83,.66,0,.02,0,u,"gloss"),t(.78,.015,.02,0,1.2,.33,I,"matte"),t(.03,.4,.05,-.32,.75,.36,E,"metal"),t(.03,.3,.05,-.32,1.3,.36,E,"metal")},sink:(u="#d8d6cc")=>{t(1.1,.84,.56,0,0,0,"#7c7468","wood"),t(1.1,.06,.6,0,.84,0,u,"gloss"),t(.42,.012,.36,.28,.9,.02,"#5d6468","metal"),n(.015,.015,.25,.28,.9,-.22,E,"metal"),n(.013,.013,.18,.28,1.05,-.14,E,"metal",[ft/2,0,0])},bathtub:(u="#dcd9cf")=>{o(.36,.9,0,.36,0,u,"gloss",[0,0,ft/2]),t(1.55,.05,.74,0,.56,0,u,"gloss"),t(1.35,.02,.54,0,.605,0,"#8fa3a8","gloss"),n(.015,.015,.3,.7,.6,0,y,"metal");for(let x of[-1,1])for(let T of[-1,1])s(.06,x*.55,.05,T*.24,y,"metal")},tall_clock:(u=m,x,T)=>{t(.55,.45,.4,0,0,0,u,"wood"),t(.4,1.2,.3,0,.45,0,u,"wood"),t(.55,.55,.4,0,1.62,0,u,"wood"),t(.58,.06,.42,0,2.17,0,u,"wood"),t(.24,.9,.01,0,.6,.155,"#0f0c0a","gloss"),n(.07,.07,.015,0,.78,.165,y,"metal",[ft/2,0,0]),t(.012,.55,.01,0,.85,.165,y,"metal"),M(.44,0,1.9,.205,T)},vending_machine:(u="#8a1f22")=>{t(1,1.9,.75,0,0,0,u,"gloss"),t(.62,1.25,.02,-.12,.5,.38,"#eaf4f0","glow");for(let x=0;x<4;x++)for(let T=0;T<5;T++)n(.05,.05,.16,-.34+T*.11,.56+x*.3,.4,["#b5302a","#2c6a9a","#3f8a4a","#d9a030"][(x+T)%4],"gloss",void 0,9);t(.18,.4,.02,.35,.9,.38,I,"gloss"),t(.6,.16,.02,-.12,.2,.38,I,"matte")},arcade_cabinet:(u="#2a2f55",x="#d9a030",T="PLAY")=>{t(.75,.95,.8,0,0,0,u,"matte"),t(.75,.85,.5,0,.95,-.15,u,"matte"),t(.6,.45,.03,0,1.08,.1,"#7fc4ff","glow",[-.2,0,0]),t(.7,.05,.35,0,.96,.2,I,"matte"),s(.03,-.18,1.08,.24,"#d3342c","gloss");for(let ee=0;ee<3;ee++)n(.02,.02,.02,.05+ee*.09,1,.24,x,"gloss");h([T],.68,.18,0,1.68,.115,u,x,"",{emissive:16777215,emissiveIntensity:.15})},jukebox:(u="#7a3a1c",x="#ffb347")=>{t(.92,.95,.6,0,0,0,u,"gloss"),n(.46,.46,.6,0,.65,0,u,"gloss",[ft/2,0,0],26),r(.4,.035,0,.95,.31,x,"glow",[0,0,0],ft);for(let T of[-1,1])t(.06,.75,.04,T*.4,.15,.31,x,"glow");t(.6,.3,.02,0,.85,.31,"#ffe2b0","glow"),t(.55,.5,.02,0,.15,.31,I,"metal")},mannequin:(u="#c7ab88",x="#5a2f3a")=>{n(.2,.24,.04,0,0,0,m,"wood"),n(.02,.02,.85,0,0,0,S,"metal"),s(.19,0,1.3,0,x,"fabric",[1,1.35,.75]),s(.18,0,.98,0,x,"fabric",[1,.8,.8]),n(.05,.06,.12,0,1.52,0,u,"matte"),s(.09,0,1.68,0,u,"matte",[1,1.25,1.1])},statue:(u="#8c8a80")=>{t(.8,.6,.8,0,0,0,u,"stone"),t(.88,.07,.88,0,.58,0,u,"stone"),n(.16,.32,.95,0,.65,0,u,"stone"),s(.2,0,1.6,0,u,"stone",[1.15,1,.75]),s(.12,0,1.95,0,u,"stone",[.9,1.15,1]);for(let x of[-1,1])o(.055,.4,x*.21,1.42,.1,u,"stone",[-.6,0,x*.25])},coat_rack:(u=f,x="#3d4238")=>{n(.025,.03,1.75,0,0,0,u,"wood"),n(.05,.28,.06,0,0,0,u,"wood");for(let T=0;T<4;T++){let ee=T*ft/2;o(.014,.2,Math.cos(ee)*.1,1.68,Math.sin(ee)*.1,u,"wood",[Math.sin(ee)*.7,0,-Math.cos(ee)*.7])}n(.13,.22,.85,.14,.72,.08,x,"fabric",void 0,10),s(.13,-.12,1.76,0,m,"fabric",[1,.45,1])},easel:(u=f,x)=>{for(let T of[-1,1])t(.04,1.7,.04,T*.26,0,.02,u,"wood",[-.12,0,T*.1]);t(.04,1.6,.04,0,0,-.25,u,"wood",[.2,0,0]),t(.7,.04,.1,0,.68,.12,u,"wood"),t(.72,.56,.03,0,.74,.08,N,"matte",[-.12,0,0]),c(v(2,x),.68,.52,0,1.02,.1,{},-.12)},camera_tripod:()=>{for(let u=0;u<3;u++){let x=u*2.1;n(.012,.015,1.4,Math.sin(x)*.16,0,Math.cos(x)*.16,I,"matte",[-Math.cos(x)*.22,0,Math.sin(x)*.22],7)}t(.24,.18,.18,0,1.38,0,I,"gloss"),n(.055,.065,.16,0,1.39,.14,I,"gloss",[ft/2,0,0])},studio_light:()=>{n(.012,.015,1.9,0,0,0,I,"matte");for(let u=0;u<3;u++)o(.01,.3,Math.sin(u*2.1)*.14,.1,Math.cos(u*2.1)*.14,I,"matte",[Math.cos(u*2.1)*1.1,0,-Math.sin(u*2.1)*1.1]);t(.6,.6,.06,0,1.6,.05,"#fff1d8","glow"),t(.66,.66,.12,0,1.57,-.03,I,"matte"),d(1.2,0,1.9,.15)},floor_lamp:(u=y,x)=>{n(.15,.17,.03,0,0,0,u,"metal"),n(.013,.013,1.35,0,0,0,u,"metal"),H(1.33,1.35,x)},candle_stand:(u=y)=>{n(.03,.17,.05,0,0,0,u,"metal"),n(.015,.015,1.1,0,0,0,u,"metal"),t(.36,.02,.03,0,1.08,0,u,"metal");for(let x of[-.16,0,.16])n(.022,.022,.16,x,1.1,0,"#e8dfc6","matte"),p(x,1.27,0)},plant:(u="#2f4f2c",x="#8a4a2c")=>{n(.2,.14,.34,0,0,0,x,"matte"),n(.03,.03,.4,0,.3,0,m,"wood"),K(.36,0,.92,0,u)},crate:u=>B(.76,0,0,0,u),crate_stack:u=>{B(.76,.36,0,0,u),B(.68,-.38,0,0,u),B(.6,-.36,.7,0,u)},barrel:q,cardboard_boxes:(u="#9a774b")=>{t(.6,.53,.5,.05,0,.1,u,"matte"),t(.45,.4,.45,-.36,0,-.18,u,"matte",[0,.2,0]),t(.5,.5,.42,.34,0,-.2,u,"matte"),t(.4,.4,.38,.33,.5,-.2,u,"matte",[0,.25,0]),t(.605,.06,.1,.05,.3,.1,"#c5a878","matte")},sacks:(u="#8d7a56")=>{for(let[x,T,ee,ge]of[[-.28,.22,.05,1],[.28,.22,0,1],[0,.54,.02,.9]])s(.3*ge,x,T,ee,u,"fabric",[1,.72,.85]);n(.05,.09,.12,0,.72,.02,u,"fabric")},machine:(u="#4d5d58",x="#b8862c")=>{t(1.6,.9,.95,0,0,0,u,"metal"),t(.8,.45,.7,-.36,.9,0,u,"metal"),n(.22,.22,.55,.4,.75,-.1,u,"metal",[0,0,ft/2]),n(.06,.06,.8,.55,.9,-.3,E,"metal"),r(.17,.02,.5,.62,.5,x,"metal"),t(.4,.28,.02,-.36,.98,.36,I,"gloss"),s(.02,-.48,1.16,.38,"#ff4a34","glow"),s(.02,-.4,1.16,.38,"#5dff8a","glow"),n(.07,.07,.015,-.22,1.1,.37,N,"gloss",[ft/2,0,0]);for(let T=0;T<5;T++)t(.5,.02,.01,-.3,.3+T*.06,.48,I,"matte")},exam_table:()=>{t(.9,.05,2.1,0,.72,0,E,"metal"),t(.3,.72,.6,0,0,0,"#7f878a","metal"),t(.86,.03,1.95,0,.77,0,"#a5abaa","fabric"),o(.21,1.15,0,.84,.15,"#aeb4b2","fabric",[ft/2,0,0]),s(.14,0,.87,-.8,"#aeb4b2","fabric")},gurney:(u="#b9c4c2")=>{t(.72,.1,1.95,0,.72,0,u,"fabric"),t(.75,.04,2,0,.68,0,E,"metal");for(let x of[-1,1])for(let T of[-1,1])n(.015,.015,.62,x*.3,.08,T*.8,E,"metal"),n(.05,.05,.03,x*.3,.035,T*.8,I,"matte",[0,0,ft/2]);for(let x of[-1,1])n(.013,.013,1.2,x*.36,.3,0,E,"metal",[ft/2,0,0]);t(.76,.02,.1,0,.82,-.3,m,"fabric")},coffin:(u="#4a2816",x="#6a1f26")=>{t(1.7,.42,.6,0,0,0,x,"fabric"),t(2.05,.36,.66,0,.44,0,u,"gloss"),t(2.1,.06,.72,0,.78,0,u,"gloss"),t(1.95,.13,.56,0,.84,0,u,"gloss"),t(1.8,.08,.42,0,.965,0,u,"gloss"),n(.018,.018,1.7,0,-.24,.37,y,"metal",[0,0,ft/2]);for(let T of[-.7,0,.7])t(.05,.1,.06,T,.58,.35,y,"metal")},stage:(u="#5a4028",x="#6d1a20")=>{t(3.6,.33,2,0,0,0,u,"wood"),t(3.6,.06,.04,0,.29,1,m,"wood"),C(1,2.35,-1.25,.35,-.85,x,8),C(1,2.35,1.25,.35,-.85,x,8),t(3.6,.3,.1,0,2.6,-.85,x,"fabric"),n(.012,.012,1.25,0,.35,.1,E,"metal"),n(.12,.14,.03,0,.35,.1,I,"metal"),s(.045,0,1.63,.1,I,"metal")},car:(u="#27435a")=>{t(1.75,.55,4.1,0,.35,0,u,"gloss"),t(1.5,.5,2.1,0,.9,-.2,u,"gloss"),t(1.52,.34,1.9,0,.97,-.2,"#10161b","gloss"),t(1.36,.34,2.13,0,.97,-.2,"#10161b","gloss");for(let x of[-1,1]){for(let T of[-1.3,1.3])Z(.33,x*.8,T);s(.1,x*.6,.68,2.04,"#e9e2c8","gloss",[1,1,.4]),t(.3,.1,.02,x*.62,.62,-2.06,"#8a1614","gloss")}t(1.7,.12,.08,0,.38,2.08,E,"metal"),t(.5,.13,.01,0,.5,2.06,N,"matte")},boat:(u="#4d6470",x="#8a6a44")=>{for(let T of[-1,1]){t(1.1,.07,.1,0,.42,T,m,"wood");for(let ee of[-1,1])t(.07,.46,.07,ee*.4,0,T,m,"wood",[0,0,ee*-.2])}for(let T of[-1,1])t(.05,.48,2.5,T*.56,.6,-.35,u,"wood",[0,0,T*-.28]),t(.05,.48,1.25,T*.33,.6,1.4,u,"wood",[0,T*-.45,T*-.2]),t(.09,.04,2.5,T*.63,1.06,-.35,x,"wood");t(.75,.05,2.8,0,.55,-.2,u,"wood"),t(1.2,.45,.05,0,.6,-1.6,u,"wood");for(let T of[-.9,.3])t(1.15,.04,.26,0,.92,T,x,"wood");t(.16,.52,.12,0,.6,1.93,m,"wood",[.12,0,0]),n(.018,.018,2.4,.2,-.1,-.2,x,"wood",[ft/2,0,.1])},tree:(u="#2c4527",x="#4a3524")=>{n(.13,.22,2.5,0,0,0,x,"wood"),o(.06,.9,.35,2.3,0,x,"wood",[0,0,-.8]),o(.06,.8,-.3,2.4,.1,x,"wood",[0,0,.8]),K(1.05,0,3.35,0,u,9)},pine_tree:(u="#1f4430",x="#3f2c1c")=>{n(.09,.13,.6,0,0,0,x,"wood");for(let T=0;T<5;T++)n(.02,.85-T*.15,.95,0,.4+T*.58,0,u,"matte",[0,T,0],9)},bush:(u="#33502c")=>K(.48,0,.42,0,u,8),rock:(u="#6a6a64")=>{a(.52,0,.28,0,u,"stone",[1.1,.95,.9]),a(.3,.4,.15,.25,u,"stone")},tombstone:(u="#82837c",x,T="IN MEMORY")=>{t(.75,.1,.35,0,0,0,u,"stone"),t(.6,.62,.14,0,.1,0,u,"stone"),n(.3,.3,.14,0,.65,0,u,"stone",[ft/2,0,0],24),h(T.length>12&&T.includes(" ")?[T.slice(0,T.lastIndexOf(" ",Math.ceil(T.length/2)+2)+1)||T,T.slice(T.lastIndexOf(" ",Math.ceil(T.length/2)+2)+1)]:[T],.5,.26,0,.52,.073,"#74756f","#2a2a28","Georgia, serif")},lamp_post:(u="#23282a")=>{n(.04,.07,2.6,0,0,0,u,"metal"),n(.12,.16,.2,0,0,0,u,"metal"),n(.13,.09,.28,0,2.6,0,"#ffe2ab","glow",void 0,8),n(.02,.18,.12,0,2.88,0,u,"metal",void 0,8),d(1.8,0,2.74,0)},fountain:(u="#8a877c")=>{n(1.1,1.1,.42,0,0,0,u,"stone",void 0,28),n(.98,.98,.02,0,.42,0,"#3f5b66","gloss",void 0,28),n(.1,.16,.75,0,.3,0,u,"stone"),n(.45,.14,.14,0,1,0,u,"stone",void 0,24),n(.38,.38,.015,0,1.14,0,"#5d7f8a","gloss"),s(.09,0,1.24,0,u,"stone")},well:(u="#77736a")=>{n(.65,.68,.75,0,0,0,u,"stone",void 0,20),n(.5,.5,.02,0,.745,0,"#060708","matte");for(let x of[-1,1])t(.09,1.5,.09,x*.6,.3,0,m,"wood");for(let x of[-1,1])t(1.5,.04,.65,0,1.75,x*.27,"#5a3a24","wood",[x*.65,0,0]);n(.05,.05,1.2,0,.9,0,f,"wood",[0,0,ft/2]),n(.1,.08,.2,.1,1,0,f,"wood")},tent:(u="#5f6b46")=>{for(let x of[-1,1])t(.03,2.05,2.1,x*.55,-.16,0,u,"fabric",[0,0,x*.6]);n(.02,.02,1.7,0,0,1.05,f,"wood"),t(1.6,1.1,.02,0,.02,-1,u,"fabric")},campfire:()=>{for(let u=0;u<9;u++)a(.1,Math.cos(u*.7)*.42,.05,Math.sin(u*.7)*.42,"#5d5a55","stone");for(let u=0;u<4;u++)o(.045,.5,0,.14,0,"#2a1a10","wood",[1.2,u*.8,0]);for(let u=0;u<6;u++)s(.05,Math.cos(u)*.1,.22+u%3*.08,Math.sin(u)*.1,u%2?"#ffb347":"#ff7a22","glow",[1,2.4,1]);d(1.8,0,.35,0)},hay_bale:(u="#a88c46")=>{t(1.2,.63,.66,0,0,0,u,"fabric");for(let x of[-.3,.3])t(.02,.64,.67,x,0,0,"#6d5a30","matte")},fence:(u="#6b5a44")=>{for(let x=0;x<9;x++)t(.1,1+x%2*.05,.03,-1+x*.25,0,.03,u,"wood");for(let x of[.25,.75])t(2.2,.08,.04,0,x,0,u,"wood")},christmas_tree:(u="#1c4a2c")=>{n(.08,.1,.3,0,0,0,m,"wood");for(let x=0;x<5;x++){n(.02,.74-x*.13,.65,0,.28+x*.42,0,u,"matte",[0,x,0],11);for(let T=0;T<9;T++){let ee=T*.7+x,ge=(.74-x*.13)*.9;s(.03,Math.cos(ee)*ge,.33+x*.42,Math.sin(ee)*ge,["#ff5a45","#ffd36a","#58e08a","#6ab8ff"][(x+T)%4],"glow")}}a(.12,0,2.62,0,"#ffd977","glow"),d(1.1,0,2.62,0)},gifts:(u="#8e211b",x="#d9a93f")=>{for(let[T,ee,ge,Se]of[[-.35,0,.42,u],[.2,.1,.34,"#24503a"],[.42,-.22,.5,"#203d63"]])t(ge,ge*.8,ge,T,0,ee,Se,"gloss"),t(ge*1.02,ge*.81,ge*.14,T,0,ee,x,"metal"),t(ge*.14,ge*.81,ge*1.02,T,0,ee,x,"metal"),r(ge*.11,.012,T,ge*.88,ee,x,"metal")},painting:(u=y,x)=>{t(1.2,.85,.04,0,-.425,0,u,"metal"),c(v(Me()*9,x),1.06,.71,0,0,.025)},mirror:(u=y)=>{t(.8,1.1,.04,0,-.55,0,u,"metal"),t(.68,.98,.02,0,-.49,.02,"#93a5ad","metal")},wall_clock:(u=m,x,T)=>{n(.28,.28,.05,0,-.025,0,u,"wood",[ft/2,0,0],28),M(.36,0,0,.03,T)},tool_board:(u="#8a6a44")=>{t(1.9,1,.03,0,-.5,-.03,u,"wood");for(let x=0;x<7;x++){let T=-.75+x*.25;x%3===0?(n(.018,.018,.4,T,-.25,.01,f,"wood",void 0,8),t(.18,.07,.05,T,.12,.01,S,"metal")):x%3===1?(t(.05,.42,.015,T,-.25,.01,E,"metal"),t(.08,.15,.035,T,.15,.01,f,"wood")):r(.1,.014,T,0,.01,E,"metal")}},wall_shelf:(u=f)=>{t(1.4,.035,.26,0,-.2,0,u,"wood");for(let x of[-.5,.5])t(.03,.16,.2,x,-.36,0,u,"wood");_(.6,-.32,-.165,0),g(.55,.35,-.165,0,.17)},banner:(u="#6d1a20",x="#f0dca8",T="")=>{n(.018,.018,1.2,0,.08,.02,y,"metal",[0,0,ft/2]),t(1.1,1.35,.015,0,-.68,0,u,"fabric"),T&&h(T.split(" ").length>1&&T.length>8?T.split(" ").slice(0,5):[T],.96,.9,0,.05,.012,u,x)},sign:(u="#3d2a1a",x="#ead9ae",T="")=>{t(1.9,.5,.04,0,-.25,0,x,"matte"),h([T||" "],1.84,.44,0,0,.023,u,x)},neon_sign:(u="#ff4f7a",x,T="OPEN")=>{t(1.8,.5,.03,0,-.25,-.01,"#121214","gloss"),h([T],1.7,.42,0,0,.012,"#121214",u,"",{emissive:16777215,emissiveIntensity:0}).material=new en({map:e.text([T],1024,253,"#121214",u,"700 170px Oswald, sans-serif"),toneMapped:!1});for(let ee of[-.21,.19])t(1.65,.018,.02,0,ee,.015,u,"glow");d(2.2,0,0,-.06,u)},blackboard:(u="#1f2f28",x="#e8e6da",T="")=>{t(2.1,1.15,.04,0,-.575,0,f,"wood"),h(T.length>26?[T.slice(0,T.lastIndexOf(" ",26)+1),T.slice(T.lastIndexOf(" ",26)+1)]:[T||" "],1.98,1.03,0,0,.023,u,x,'"Special Elite", serif')},map:()=>{t(1.6,1.1,.02,0,-.55,0,m,"wood"),c(Lt(512,352,(u,x,T)=>{u.fillStyle="#d8c89c",u.fillRect(0,0,x,T),u.fillStyle="#8ea9a4",u.beginPath(),u.moveTo(0,230);for(let ee=0;ee<=16;ee++)u.lineTo(ee*32,235+Math.sin(ee*.9)*26+ee*3);u.lineTo(x,T),u.lineTo(0,T),u.fill(),u.strokeStyle="#7a5a3a";for(let ee=0;ee<11;ee++)u.lineWidth=ee%3?1.5:4,u.beginPath(),u.moveTo(Me()*x,0),u.lineTo(Me()*x,230),u.stroke(),u.beginPath(),u.moveTo(0,ee*21),u.lineTo(x,ee*21+30),u.stroke();u.strokeStyle="#b3241d",u.lineWidth=5,u.strokeRect(12,12,x-24,T-24)}),1.52,1.02,0,0,.014)},curtain:(u="#5a1c22")=>{C(1.8,2.5,0,-1.3,.02,u,12),n(.02,.02,1.95,0,.28,.04,y,"metal",[0,0,ft/2])},coat_pegs:(u=f)=>{t(1.7,.12,.03,0,.5,-.06,u,"wood"),["#3d4238","#4a2f28","#2c3646","#6a5a3e"].forEach((x,T)=>{o(.012,.08,-.6+T*.4,.54,0,y,"metal",[ft/2,0,0]),n(.06,.17,.95,-.6+T*.4,-.5,.02,x,"fabric",void 0,9)})},key_rack:(u=f)=>{t(1,.6,.03,0,-.3,0,u,"wood");for(let x=0;x<12;x++)if(x!==7){let T=-.4+x%6*.16,ee=x<6?.15:-.1;r(.022,.006,T,ee,.03,y,"metal"),t(.012,.08,.008,T,ee-.1,.03,y,"metal")}},lamp:(u=y,x)=>{n(.05,.09,.03,0,0,0,u,"metal"),n(.012,.02,.2,0,.02,0,u,"metal"),H(.2,1,x)},candles:()=>{for(let[u,x]of[[-.08,.12],[.02,.2],[.1,.08]])n(.028,.03,x,u,0,0,"#e6dcc2","matte"),p(u,x+.01,0,.9)},typewriter:(u="#23282a")=>{t(.4,.1,.36,0,0,0,u,"gloss"),t(.36,.1,.18,0,.1,-.08,u,"gloss"),n(.03,.03,.44,0,.01,-.1,I,"matte",[0,0,ft/2]),t(.22,.16,.005,0,.24,-.12,"#ece4d0","matte",[-.2,0,0]);for(let x=0;x<3;x++)for(let T=0;T<8;T++)n(.013,.013,.015,-.14+T*.04,.1-x*.012,.05+x*.045,N,"gloss",void 0,7)},telephone:(u=I)=>{t(.2,.08,.2,0,0,0,u,"gloss"),n(.06,.06,.015,0,.08,.02,N,"gloss",[.25,0,0]),t(.24,.04,.05,0,.12,-.06,u,"gloss");for(let x of[-1,1])s(.035,x*.1,.12,-.06,u,"gloss")},computer:(u="#2a2d30")=>{t(.46,.3,.03,0,.13,-.1,u,"gloss"),t(.42,.26,.005,0,.15,-.083,"#8fc6d8","glow"),t(.06,.14,.04,0,0,-.12,u,"gloss"),t(.2,.015,.16,0,0,-.1,u,"gloss"),t(.38,.02,.13,0,0,.12,u,"matte")},radio:(u="#6a3f22")=>{t(.5,.3,.22,0,0,0,u,"gloss"),t(.24,.2,.01,-.1,.05,.112,"#b09a68","fabric"),t(.14,.06,.01,.14,.18,.112,"#ffdf9a","glow");for(let x of[.1,.18])n(.02,.02,.02,x,.07,.115,y,"metal",[ft/2,0,0])},bottles:()=>_(.32,0,0,0),books:()=>{t(.3,.05,.22,0,0,0,"#5a2419","matte"),t(.27,.045,.2,.01,.05,0,"#24402f","matte",[0,.2,0]),t(.28,.04,.2,0,.095,0,"#203d63","matte",[0,-.15,0])},vase:(u="#4d6a78",x="#b5423a")=>{s(.07,0,.08,0,u,"gloss",[1,1.15,1]),n(.045,.04,.08,0,.14,0,u,"gloss");for(let T=0;T<6;T++){let ee=T*1.05,ge=T?.08:0;n(.004,.004,.2,Math.cos(ee)*ge*.5,.18,Math.sin(ee)*ge*.5,"#3f5a30","matte",void 0,5),a(.04,Math.cos(ee)*ge,.38+T%2*.04,Math.sin(ee)*ge,x,"matte")}},dishes:(u="#d9d4c6")=>{for(let x=0;x<4;x++)n(.11,.08,.015,-.08,x*.017,0,u,"gloss");n(.035,.03,.08,.12,0,.04,u,"gloss"),n(.035,.03,.08,.13,0,-.08,u,"gloss")},mug:(u="#8a4a3a")=>{n(.04,.036,.1,0,0,0,u,"gloss"),r(.028,.008,.045,.05,0,u,"gloss")},jars:(u="#c7a45a")=>{for(let x=0;x<3;x++){let T=-.13+x*.13;n(.045,.045,.11,T,.005,0,[u,"#7f8f6a","#8a4a3a"][x],"matte"),n(.052,.052,.14,T,0,0,"#cfe0e4","glass"),n(.05,.05,.025,T,.14,0,E,"metal")}},cash_register:(u="#6a5a34")=>{t(.42,.12,.4,0,0,0,u,"metal"),t(.38,.16,.2,0,.12,-.08,u,"metal"),t(.3,.08,.06,0,.28,-.1,I,"gloss");for(let x=0;x<3;x++)for(let T=0;T<5;T++)n(.014,.014,.02,-.12+T*.06,.13+x*.03,.13-x*.04,N,"gloss",void 0,7)},tools:()=>{n(.014,.014,.3,-.1,-.13,0,f,"wood",[ft/2,0,.3]),t(.12,.035,.04,-.14,0,-.14,S,"metal",[0,.3,0]),t(.03,.012,.34,.06,0,0,E,"metal",[0,-.2,0]),r(.03,.01,.16,.01,.08,E,"metal",[ft/2,0,0]),t(.02,.012,.2,.16,0,-.05,E,"metal")},globe:(u="#3f6a78")=>{n(.09,.11,.03,0,0,0,f,"wood"),n(.012,.012,.08,0,.03,0,y,"metal"),s(.14,0,.24,0,u,"gloss"),r(.155,.008,0,.24,0,y,"metal",[0,0,.4]);for(let x=0;x<5;x++)s(.05,Math.cos(x*1.3)*.105,.24+Math.sin(x*2)*.06,Math.sin(x*1.3)*.105,"#a8935a","matte",[1,1.2,1])},photo_frame:(u=y,x)=>{t(.24,.28,.02,0,0,0,u,"metal",[-.15,0,0]),c(v(4,x||"#a89a7c"),.19,.23,0,.14,.018,{},-.15)},trophy:(u="#c79a3a")=>{t(.14,.08,.14,0,0,0,m,"wood"),n(.015,.04,.09,0,.08,0,u,"metal"),n(.08,.035,.15,0,.16,0,u,"metal");for(let x of[-1,1])r(.035,.008,x*.08,.24,0,u,"metal")},sewing_machine:(u=I)=>{t(.44,.05,.18,0,0,0,f,"wood"),t(.09,.22,.1,.14,.05,0,u,"gloss"),t(.34,.08,.09,0,.22,0,u,"gloss"),t(.06,.16,.08,-.14,.09,0,u,"gloss"),r(.06,.014,.21,.2,0,E,"metal",[0,ft/2,0])},microscope:(u="#d2d4d0")=>{t(.15,.03,.2,0,0,0,I,"gloss"),t(.04,.26,.05,0,.02,-.07,u,"gloss"),t(.13,.015,.12,0,.12,.02,I,"gloss"),n(.022,.022,.2,0,.17,.02,u,"gloss",[-.25,0,0])},cake:(u="#e8d6c4",x="#b5423a")=>{n(.17,.15,.015,0,.05,0,"#cfd4d3","gloss"),n(.04,.08,.05,0,0,0,"#cfd4d3","gloss"),n(.14,.14,.1,0,.065,0,u,"matte"),n(.09,.09,.08,0,.165,0,u,"matte");for(let T=0;T<7;T++)s(.018,Math.cos(T*.9)*.11,.175,Math.sin(T*.9)*.11,x,"gloss")},rug:(u="#5a2320",x="#c2a36a")=>c(_i(u,x,"#223244"),3.2,2.1,0,.012,0,{},-ft/2),body_outline:(u="#f3efe2")=>c(e.outT,1,1.95,0,.022,0,{transparent:!0,depthWrite:!1,color:new ot(u)},-ft/2),evidence_markers:()=>{for(let[u,x,T]of[[1,-.5,.3],[2,.1,-.3],[3,.55,.25]])t(.18,.22,.012,x,0,T+.035,"#dba528","matte",[-.3,0,0]),t(.18,.22,.012,x,0,T-.035,"#dba528","matte",[.3,0,0]),h([String(u)],.15,.15,x,.11,T+.046,"#dba528","#1b1507","",{}).rotation.x=-.3},puddle:(u="#4a6470")=>c(Lt(256,256,x=>{x.fillStyle="#fff",x.beginPath();for(let T=0;T<40;T++){let ee=T/40*6.283,ge=92+Math.sin(T*1.7)*14+Math.sin(T*.6)*14;x.lineTo(128+Math.cos(ee)*ge,128+Math.sin(ee)*ge)}x.fill()}),1,.9,0,.024,0,{transparent:!0,opacity:.55,roughness:.06,depthWrite:!1,color:new ot(u)},-ft/2),footprints:(u="#2a1e16")=>c(Lt(160,512,x=>{x.fillStyle="#fff";for(let T=0;T<6;T++){let ee=T%2?108:52,ge=45+T*84;x.beginPath(),x.ellipse(ee,ge,15,24,0,0,7),x.fill(),x.beginPath(),x.ellipse(ee,ge+36,11,12,0,0,7),x.fill()}}),.7,2.2,0,.023,0,{transparent:!0,opacity:.6,depthWrite:!1,color:new ot(u)},-ft/2),scattered_papers:()=>{for(let u=0;u<9;u++)t(.21,.003,.3,(Me()-.5)*1.2,.012+u*.002,(Me()-.5)*.8,"#ddd3ba","matte",[0,Me()*6,0])},leaves:(u="#7a4a22")=>{for(let x=0;x<46;x++)t(.07,.004,.045,(Me()-.5)*2,.01+Me()*.01,(Me()-.5)*1.6,u,"matte",[0,Me()*6,0])},chandelier:(u=y)=>{n(.01,.01,.35,0,-.35,0,u,"metal"),r(.38,.018,0,-.62,0,u,"metal",[ft/2,0,0]),s(.08,0,-.5,0,u,"metal");for(let x=0;x<6;x++){let T=x*ft/3;o(.01,.34,Math.cos(T)*.19,-.56,Math.sin(T)*.19,u,"metal",[0,-T,ft/2-.3]),n(.016,.016,.1,Math.cos(T)*.38,-.6,Math.sin(T)*.38,"#eee4cc","matte"),p(Math.cos(T)*.38,-.49,Math.sin(T)*.38,.7)}},hanging_lamp:(u="#2f3a38")=>{n(.006,.006,.5,0,-.5,0,I,"matte"),n(.04,.24,.2,0,-.7,0,u,"metal",void 0,22),s(.06,0,-.7,0,"#ffe4ae","glow"),d(1.1,0,-.72,0)},ceiling_fan:(u=f)=>{n(.02,.02,.25,0,-.25,0,y,"metal"),n(.1,.1,.1,0,-.35,0,y,"metal")},string_lights:()=>{let u=-2,x=0;for(let T=0;T<=20;T++){let ee=-2+T*.2,ge=-.12-.22*Math.sin(T%10/10*ft);T&&o(.004,.2,(ee+u)/2,(ge+x)/2,0,I,"matte",[0,0,ft/2+Math.atan2(ge-x,ee-u)]),s(.03,ee,ge-.04,0,["#ffcf70","#ff7a5a","#8ad0ff","#9ae08a"][T%4],"glow"),u=ee,x=ge}}}}var Ws={desk:[1.9,.9,.78,"floor","writing desk with drawers, 5 evidence spots"],table:[1.6,.9,.77,"floor","plain table, 4 spots"],long_table:[3,1.1,.8,"floor","dining, sorting or conference table, 8 spots"],round_table:[1.1,1.1,.76,"floor","3 spots"],side_table:[.6,.55,.6,"floor","1 spot"],coffee_table:[1.25,.65,.45,"floor","3 spots"],picnic_table:[1.7,1.5,.76,"floor","outdoor table with benches, 4 spots"],counter:[2.6,.75,.95,"floor","shop, kitchen or reception counter, 5 spots"],bar:[3.2,.8,1.1,"floor","bar top with bottles on shelves behind when it is against a wall, 5 spots"],workbench:[2.4,.8,.92,"floor","5 spots"],display_case:[1.6,.65,1.05,"floor","glass-topped case, 3 spots"],altar:[1.8,.8,1,"floor","altar or ceremonial table with cloth, 4 spots"],podium:[.65,.5,1.15,"floor","lectern, 1 spot"],monitor_desk:[2.4,.85,.8,"floor","desk with a bank of live screens on the wall behind, 4 spots"],bookcase:[1.6,.4,2.4,"floor","full of books"],shelves:[1.6,.45,2.1,"floor","open shelves of boxes and jars, 2 spots"],filing_cabinet:[.55,.65,1.32,"floor","1 spot on top"],lockers:[1.6,.55,1.9,"floor","row of metal lockers"],wardrobe:[1.3,.65,2.1,"floor",""],dresser:[1.4,.52,.88,"floor","3 spots"],safe:[.8,.7,1,"floor","heavy safe with dial, 1 spot"],body_drawers:[2.1,.5,2.2,"floor","mortuary cold drawers"],bed:[1.7,2.2,.62,"floor","1 spot"],sofa:[2.2,.95,.85,"floor","1 spot"],armchair:[.95,.95,.9,"floor",""],chair:[.5,.5,1,"floor",""],stool:[.42,.42,.78,"floor",""],bench:[1.7,.5,.48,"floor","2 spots"],pew:[2.4,.7,1,"floor","church pew"],piano:[1.5,.75,1.25,"floor","upright piano, 1 spot"],fireplace:[2.6,1,3,"floor","stone hearth with a live fire, 2 spots on the mantel"],stove:[.8,.75,.97,"floor","kitchen range"],fridge:[.8,.72,1.85,"floor",""],sink:[1.1,.6,.9,"floor","1 spot"],bathtub:[1.7,.8,.62,"floor",""],tall_clock:[.55,.42,2.25,"floor","long-case clock; text sets the time it shows, such as 9:40"],vending_machine:[1,.8,1.9,"floor",""],arcade_cabinet:[.75,.85,1.8,"floor",""],jukebox:[.95,.65,1.55,"floor",""],mannequin:[.5,.5,1.75,"floor","dressmaker or shop dummy"],statue:[.8,.8,2.2,"floor","stone figure on a plinth"],coat_rack:[.6,.6,1.8,"floor","stand with a coat"],easel:[.8,.7,1.7,"floor","painting on an easel"],camera_tripod:[.7,.7,1.6,"floor",""],studio_light:[.6,.6,2.1,"floor",""],floor_lamp:[.42,.42,1.6,"floor","lit"],candle_stand:[.4,.4,1.4,"floor","lit candles"],plant:[.6,.6,1.3,"floor","potted plant"],crate:[.8,.8,.8,"floor","wooden crate, 1 spot"],crate_stack:[1.5,.9,1.5,"floor","1 spot"],barrel:[.64,.64,.87,"floor","1 spot"],cardboard_boxes:[1.2,.9,1.1,"floor","1 spot"],sacks:[1.1,.7,.8,"floor",""],machine:[1.6,1,1.5,"floor","industrial machine with a panel and pipes"],exam_table:[.9,2.1,.9,"floor","steel table with a sheeted figure"],gurney:[.75,2,.9,"floor","empty wheeled stretcher, 1 spot"],coffin:[2.1,.75,1.05,"floor","closed coffin on a bier, 1 spot"],stage:[3.6,2,.35,"floor","low stage with a microphone and curtain"],car:[1.9,4.2,1.45,"floor",""],boat:[1.5,3.6,1.15,"floor","rowing boat on trestles"],tree:[1,1,4.4,"floor","outdoors"],pine_tree:[1.7,1.7,3.8,"floor","outdoors"],bush:[1.1,.9,.9,"floor","outdoors"],rock:[1.2,1,.8,"floor","outdoors"],tombstone:[.75,.35,1,"floor","text is carved on it"],lamp_post:[.35,.35,3,"floor","lit street lamp"],fountain:[2.2,2.2,1.3,"floor",""],well:[1.4,1.4,2.1,"floor",""],tent:[2.4,2.2,1.75,"floor",""],campfire:[1,1,.5,"floor","lit"],hay_bale:[1.2,.7,.65,"floor","1 spot"],fence:[2.2,.15,1.1,"floor",""],christmas_tree:[1.5,1.5,2.7,"floor","lit and decorated"],gifts:[1.2,.8,.6,"floor",""],painting:[1.2,.06,.85,"wall","framed picture"],mirror:[.8,.06,1.1,"wall",""],wall_clock:[.55,.06,.55,"wall","text sets the time"],tool_board:[1.9,.1,1,"wall","pegboard with tools"],wall_shelf:[1.4,.28,.5,"wall","bottles, jars or books"],banner:[1.1,.04,1.4,"wall","hanging cloth, text"],sign:[1.9,.06,.5,"wall","painted sign, text"],neon_sign:[1.8,.06,.5,"wall","glowing sign, text"],blackboard:[2.1,.06,1.15,"wall","chalk writing, text"],map:[1.6,.04,1.1,"wall",""],curtain:[1.9,.14,2.6,"wall","full-length drape"],coat_pegs:[1.7,.2,1.3,"wall","row of hung coats"],key_rack:[1,.06,.6,"wall",""],lamp:[.2,.2,.4,"top","lit table lamp"],candles:[.3,.2,.3,"top","lit"],typewriter:[.42,.38,.25,"top",""],telephone:[.24,.24,.16,"top",""],computer:[.46,.4,.45,"top",""],radio:[.5,.25,.32,"top",""],bottles:[.35,.2,.3,"top",""],books:[.4,.22,.24,"top",""],vase:[.2,.2,.45,"top","flowers"],dishes:[.4,.3,.12,"top",""],mug:[.12,.1,.11,"top",""],jars:[.4,.16,.2,"top",""],cash_register:[.42,.4,.36,"top",""],tools:[.45,.3,.08,"top",""],globe:[.32,.32,.42,"top",""],photo_frame:[.24,.1,.28,"top",""],trophy:[.18,.18,.36,"top",""],sewing_machine:[.45,.2,.32,"top",""],microscope:[.2,.26,.38,"top",""],cake:[.34,.34,.3,"top",""],rug:[3.2,2.1,.02,"flat",""],body_outline:[1.1,2,.02,"flat","chalk outline, only in the room where the victim was found"],evidence_markers:[1.4,1,.25,"flat","numbered yellow tents"],puddle:[1,.9,.02,"flat","set color"],footprints:[.7,2.2,.02,"flat","set color"],scattered_papers:[1.5,1.1,.02,"flat",""],leaves:[2,1.6,.02,"flat","fallen leaves or petals, set color"],chandelier:[1,1,.8,"ceiling","lit"],hanging_lamp:[.5,.5,.8,"ceiling","lit"],ceiling_fan:[1.5,1.5,.4,"ceiling","turns slowly"],string_lights:[4,.2,.4,"ceiling","coloured bulbs across the room"]},Bd=["back","back-left","back-right","left","left-back","left-front","right","right-back","right-front","front-left","front-right","center","center-back","center-front","center-left","center-right"],kd=["plaster","wallpaper","wood","log","brick","stone","tile","concrete","metal"],zd=["fence","hedge","stone","railing","none"],Hd=["wood","tile","checker","carpet","concrete","stone","metal","dirt","grass","sand","snow","cobble","asphalt"],a_=["paper","letter","folder","book","card","photo","clip","screen","tape","phone","bag"],l_=["box","cylinder","cone","sphere","torus","capsule"],Vd=["matte","wood","metal","gloss","fabric","glass","glow","stone"],c_=["back","left","right"],h_=6,u_=40,f_=30,Ur=(i,e,t,n)=>(i=typeof i=="string"?parseFloat(i):i,Number.isFinite(i)?Math.round(Math.min(t,Math.max(e,i))*1e3)/1e3:n),zn=(i,e)=>typeof i=="string"||typeof i=="number"?String(i).replace(/[<>]/g,"").replace(/\s+/g," ").trim().slice(0,e):"",Hn=(i,e,t)=>(i=zn(i,40).toLowerCase().replace(/[ -]+/g,"_"),e.find(n=>n.replace(/-/g,"_")===i)||t),Gs=(i,e="")=>{i=zn(i,9);let t=/^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(i);if(!t)return e;let n=t[1].toLowerCase();return n.length===3&&(n=[...n].map(s=>s+s).join("")),"#"+n},$o=i=>Array.isArray(i)?i.filter(e=>e&&typeof e=="object"&&!Array.isArray(e)):[],mu=(i,e,t,n)=>{let s=Array.isArray(i)?i:typeof i=="number"?[i]:[];return[0,1,2].map(r=>Ur(s[r],e,t,n[r]))},ps=(i,e,t)=>{t!==""&&t!==void 0&&t!==null&&(i[e]=t)};function Gd(i){return i=i&&typeof i=="object"?i:{},{time:Hn(i.time,["night","dusk","dawn","day"],"night"),weather:Hn(i.weather,["clear","rain","storm","snow","fog"],"clear"),ground:Hn(i.ground,["grass","dirt","sand","snow","water","street"],"grass")}}function Wd(i,e=[]){if(!i||typeof i!="object"||Array.isArray(i))return null;let t=i.outdoor===!0||i.outdoor==="true",n=i.wall||{},s=i.floor||{},r=i.light||{},o=Array.isArray(i.size)?i.size:[],a={name:zn(i.name,60)||"the next room",about:zn(i.about,400),outdoor:t,size:[Ur(o[0],6,13,9),Ur(o[1],6,13,8),Ur(o[2],2.7,5,3.4)],wall:{style:Hn(n.style,t?zd:kd,t?"fence":"plaster"),color:Gs(n.color,t?"#5a4632":"#6a6257"),trim:Gs(n.trim,"#3a2618")},floor:{style:Hn(s.style,Hd,t?"grass":"wood"),color:Gs(s.color,t?"#3f5532":"#6b4a2e")},light:{color:Gs(r.color,t?"#a9c0dc":"#ffbd78"),level:Hn(r.level,["dim","normal","bright"],"normal")},windows:t?[]:[...new Set((Array.isArray(i.windows)?i.windows:[]).map(h=>Hn(h,c_,"")).filter(Boolean))],props:[],evidence:[],notes:[]},l=new Set,c=0;for(let h of $o(i.props)){if(a.props.length>=f_)break;let g=Hn(h.type,[...Object.keys(Ws),"custom"],""),_=[];if(!g&&$o(h.parts).length&&(g="custom"),!g||g==="custom"&&(++c>h_||(_=$o(h.parts).slice(0,u_).map(m=>({shape:Hn(m.shape,l_,"box"),size:mu(m.size,.005,5,[.3,.3,.3]),at:mu(m.at,-3,4.5,[0,.15,0]),rot:mu(m.rot,-360,360,[0,0,0]),color:Gs(m.color,"#7a6a58"),finish:Hn(m.finish,Vd,"matte")})),!_.length)))continue;let M=zn(h.id,40)||g;for(;l.has(M);)M+="-2";l.add(M);let f={id:M,type:g};if(g==="custom"){f.name=zn(h.name,60)||"object",f.parts=_,f.mount=Hn(h.mount,["floor","wall","top"],"floor");let m=Ur(h.top,.1,2,null);m&&(f.top=m)}ps(f,"place",Hn(h.place,Bd,"")),ps(f,"on",zn(h.on,40)),ps(f,"near",zn(h.near,40)),ps(f,"face",Hn(h.face,["front","back","left","right"],"")),ps(f,"color",Gs(h.color)),ps(f,"color2",Gs(h.color2)),ps(f,"text",zn(h.text,60)),h.scale!=null&&(f.scale=Ur(h.scale,.6,1.6,1)),a.props.push(f)}let d=new Set,p=h=>zn(h,200).toLowerCase().replace(/[^a-z0-9]/g,"");return $o(i.evidence).forEach(h=>{let g=h.doc??h.id,_=e.findIndex((f,m)=>!d.has(f.id)&&(f.id===g||Number(g)===m+1||p(g)&&p(g)===p(f.title)));if(_<0)return;d.add(e[_].id);let M={id:e[_].id,on:zn(h.on,40)||"wall"};ps(M,"as",Hn(h.as,a_,"")),a.evidence.push(M)}),a.notes=$o(i.notes).map(h=>({on:zn(h.on,40),title:zn(h.title,60),text:zn(h.text,280)})).filter(h=>h.text&&l.has(h.on)).slice(0,5),a.evidence=a.evidence.map(h=>l.has(h.on)||h.on==="wall"?h:{...h,on:"wall"}),a}var Yo=i=>Object.entries(Ws).filter(([,e])=>e[3]===i).map(([e,t])=>t[4]?`${e} (${t[4]})`:e).join(", "),$2=`You are the set designer for "Dead Drop", a murder mystery that can also be walked through in first person in 3D. You receive the secret case plan and the finished documents, and you design the places the player walks through, so that the 3D version could only belong to THIS story.

How the building works:
- Drop 1 is the main scene, where the player starts. Every later drop is one more place, entered through a sealed door off the main scene. Choose real places from the story: where the victim was found, worked, lived, or where a suspect hides something. Never reuse one place for two drops, and avoid generic "offices" unless the story has one.
- Places may be indoors or outdoors (a graveyard, a dock, an orchard, an alley). Outdoor places have ground, a low boundary and open sky.
- The player finds each document as an object lying on furniture or pinned to a wall.

Coordinates: you do not give coordinates for rooms. The player comes in through the door in the middle of the "front" side and looks toward "back". Say where each prop goes with "place", one of: ${Bd.join(", ")}. Things placed at back, left, right or front stand against that side and face into the room. "center" places stand free. The game moves things apart so they never overlap and paths stay clear.

Props you can use, by "type":
- Furniture and floor objects: ${Yo("floor")}
- Hung on walls: ${Yo("wall")}
- Standing on another prop, given by "on": ${Yo("top")}
- Flat on the floor: ${Yo("flat")}
- Ceiling: ${Yo("ceiling")}
Each prop may set "color" and "color2" (hex), "text" where noted, "scale" 0.6-1.6, and "near": id of another prop to stand beside and face (use it for chairs).

Custom objects. Give every place 1 to 3 objects that belong to this story alone and are not in the list, built from simple parts: {"id":"organ","type":"custom","name":"Pump organ","place":"back","parts":[{"shape":"box","size":[1.6,1.1,0.6],"at":[0,0.55,0],"rot":[0,0,0],"color":"#4a2c1a","finish":"wood"}]}
- Units are metres. "at" is the CENTRE of the part: x is left/right, y is height above the floor, z is toward the viewer. The object's middle is at x 0, z 0 and it stands on y 0, so a box 1.1 tall resting on the floor has y 0.55. +z is its front.
- shape: box size [width,height,depth]; cylinder and cone size [diameter,height,diameter]; sphere size [width,height,depth]; torus size [outer diameter, tube thickness, 0], standing upright facing the viewer; capsule size [diameter, total height, diameter]. Cylinders, cones and capsules stand upright. "rot" is degrees around x, y, z.
- finish: ${Vd.join(", ")}. Use glow only for lights, flames and lit screens.
- Use 8 to 25 parts, so the shape reads at a glance: silhouette first, then trim and detail. At most 3 metres wide and 3 tall. If it has a flat top evidence can lie on, give its height as "top". Set "mount":"wall" for something hung on a wall (y is then height above the floor) or "mount":"top" with "on" for something small that stands on another prop (y 0 is the surface).

Rules:
- 12 to 20 props per place, mixing big pieces along the walls, something in the middle, and small lived-in details on surfaces. Colours should agree with each other and with the mood. Walls and floors are mid to dark tones, not white, unless the place really is.
- Place EVERY document of the drop once in "evidence", by its number, on a prop with a free spot or on "wall". Pick where it would really be found in the story: the coroner's note on the gurney, the threatening letter inside the piano stool. Do not put more documents on a prop than it has spots.
- "as" is how it looks: paper, letter (envelope), folder, book, card, photo, clip (clipboard), screen (computer), tape (recorder), phone (phone log), bag (evidence bag).
- "notes" are 2 to 4 things worth a look that are NOT evidence: one or two short sentences of atmosphere about a prop. FAIR PLAY: a note, a sign or an object must never add a clue, contradict a document, or hint at who did it. Physical facts may only repeat what the documents of this drop or an earlier one already say. If the documents say something is missing or broken, the room should agree.
- Long things (animals, vehicles, boats, sleighs) are easier to recognise from the side: build their length along x, or give them "face":"left" or "right".
- body_outline goes in the one place where the victim was found, if the story allows it. Nothing gory.
- Keep names the player can see in "text" spelled as in the documents.

Return ONLY JSON, no commentary:
{"look":{"time":"night|dusk|dawn|day","weather":"clear|rain|storm|snow|fog","ground":"grass|dirt|sand|snow|water|street"},
 "rooms":[{"drop":1,"name":"the embalming room","about":"one line on the idea behind this place","outdoor":false,"size":[width 7-13, depth 7-13, height 2.8-5],
  "wall":{"style":"${kd.join("|")} (outdoors: ${zd.join("|")})","color":"#hex","trim":"#hex"},"floor":{"style":"${Hd.join("|")}","color":"#hex"},"light":{"color":"#hex","level":"dim|normal|bright"},"windows":["back","left","right"],
  "props":[{"id":"short-id","type":"desk","place":"back-left","color":"#hex"}],
  "evidence":[{"doc":1,"on":"prop id or wall","as":"folder"}],
  "notes":[{"on":"prop id","title":"2-4 words","text":""}]}]}
The names of rooms start with "the" or a proper name, in lower case, because the game writes "The door to {name} is opening."`;var _n=Math.PI,d_={night:[[.03,.052,.082],[.006,.011,.022],.62,9414333,.55],dusk:[[.42,.19,.1],[.05,.05,.12],.85,13213834,.8],dawn:[[.46,.3,.24],[.1,.15,.25],.95,13154484,.9],day:[[.42,.52,.6],[.16,.29,.48],1.5,14674160,1.6]},gu=(i,e,t,n)=>Lt(512,512,(s,r)=>{s.fillStyle="#6d6a66",s.fillRect(0,0,r,r);for(let o=0,a=0;o<512;o+=e,a++)for(let l=a%2*-i/2;l<512;l+=i){let c=70+(Me()-.5)*n;s.fillStyle=`hsl(28 5% ${c}%)`,s.fillRect(l+t,o+t,i-t*2,e-t*2)}}),Xd=(i,e)=>Lt(512,512,(t,n)=>{let s=n/i;for(let r=0;r<i;r++)for(let o=0;o<i;o++)t.fillStyle=e&&(r+o)%2?"#3a3936":`hsl(40 4% ${82+(Me()-.5)*5}%)`,t.fillRect(r*s,o*s,s,s);t.strokeStyle="rgba(40,38,34,.7)",t.lineWidth=3;for(let r=0;r<=i;r++)t.beginPath(),t.moveTo(r*s,0),t.lineTo(r*s,n),t.moveTo(0,r*s),t.lineTo(n,r*s),t.stroke()}),p_=()=>Lt(512,512,(i,e,t)=>{for(let n=0;n<e;n+=64){let s=i.createLinearGradient(n,0,n+64,0);s.addColorStop(0,"#8f9294"),s.addColorStop(.5,"#d6d8d9"),s.addColorStop(1,"#868a8c"),i.fillStyle=s,i.fillRect(n,0,64,t)}}),m_=()=>Lt(512,512,(i,e)=>{i.fillStyle="#c4c1ba",i.fillRect(0,0,e,e);for(let t=0;t<4;t++)for(let n=0;n<4;n++){i.save(),i.translate(64+t*128,64+n*128+t%2*0),i.fillStyle="rgba(255,255,250,.42)";for(let s=0;s<4;s++)i.rotate(_n/2),i.beginPath(),i.ellipse(0,-24,9,22,0,0,7),i.fill();i.fillStyle="rgba(60,55,45,.35)",i.beginPath(),i.arc(0,0,7,0,7),i.fill(),i.restore(),i.fillStyle="rgba(60,55,45,.12)",i.fillRect(t*128-2,0,5,e)}}),Zo=i=>Lt(512,512,(e,t)=>{e.fillStyle="#c2c0b8",e.fillRect(0,0,t,t);for(let n=0;n<14e3;n++)e.fillStyle=`rgba(${Me()>.5?"255,255,245":"30,30,20"},${Me()*i})`,e.fillRect(Me()*t,Me()*t,1+Me()*4,1+Me()*9)}),qd={plaster:()=>an(35,4,78,4),wallpaper:m_,wood:()=>Qn([30,8,74],6,12,!0),log:()=>Qn([30,8,72],9,16),brick:()=>gu(128,48,4,18),stone:()=>gu(170,102,6,24),tile:()=>Xd(8),concrete:()=>an(40,2,74,8),metal:p_,fwood:()=>Qn([30,8,74],8,12),checker:()=>Xd(4,!0),carpet:()=>Zo(.16),dirt:()=>Zo(.34),grass:()=>Zo(.42),sand:()=>Zo(.14),snow:()=>an(210,4,88,2),cobble:()=>gu(74,58,6,30),asphalt:()=>Zo(.3)},g_=new Set(["tile","checker","concrete","stone","metal","cobble","asphalt"]),x_=new Set(["plaster","wallpaper"]);function $d(i,e){let t=Lr(i,e),{M:n,S:s,std:r,obstacles:o,anim:a,flick:l,setFrame:c,at:d,box:p,mesh:h,wall:g,doors:_,hang:M,pick:f,board:m,block:S,light:E}=t;Object.assign(n,{steel:r({color:11120820,metalness:.65,roughness:.34}),tan:r({color:9068344,roughness:.9}),plastic:r({color:2369322,roughness:.45}),carton:r({color:10123083,roughness:.95})});let y=Fd(t,i),I=y.G,N=Tc(t),k=Gd(e.look3d),v=d_[k.time],C=e.drops.length,K=[],V=[],O=[],B={},q=[],Z=b=>Wd(b.room3d||{name:"a storage room",wall:{style:"plaster",color:"#5d564c"},props:[{type:"desk",place:"back"},{type:"filing_cabinet",place:"back-left"},{type:"shelves",place:"left"},{type:"table",place:"right"},{type:"lamp",on:"desk"}]},b.docs||[]),H=(b,A,D,U={})=>{let z=r({map:B[A]||=qd[A](),roughness:.86,...U});return z.color.set(D).multiplyScalar(1.5),n[b]=z,b},u=e.drops.map((b,A)=>({d:b,i:A,id:A?"r"+b.n:"hub",open:!!b.open||!A,spec:b.open||!A?Z(b):null})),x=u[0],T={n:[],w:[],e:[],s:[]},ee=u.slice(1);ee.length&&T.n.push(ee.pop()),["w","e","s","w","e","w","e","w","e"].forEach(b=>ee.length&&T[b].push(ee.shift())),ee.forEach(b=>T.w.push(b));for(let b in T)for(let A of T[b]){let D=A.spec?A.spec.size:[6,6,3];A.w=T[b].length>1?Math.min(9.5,D[0]):D[0],A.dp=D[1],A.h=D[2]}let ge=b=>T[b].reduce((A,D)=>A+D.w,0);x.w=Math.max(x.spec.size[0],8.6),x.dp=Math.max(x.spec.size[1],7.5,ge("w"),ge("e")),x.h=x.spec.size[2];let Se=x.w/2,Ie=x.dp/2;Object.assign(x,{x:0,z:Ie,ry:0,b:[-Se,Se,-Ie,Ie]});for(let b of["w","e"]){let A=-ge(b)/2;for(let D of T[b])Object.assign(D,{x:b==="w"?-Se:Se,z:A+D.w/2,ry:b==="w"?_n/2:-_n/2}),A+=D.w}for(let b of T.n)Object.assign(b,{x:0,z:-Ie,ry:0});for(let b of T.s)Object.assign(b,{x:0,z:Ie,ry:_n});let Ye=b=>({x:b.x,z:b.z,ry:b.ry});for(let b of u)if(b.spec){let A=b.spec;if(b.out=A.outdoor,b.local=[-b.w/2,b.w/2,-b.dp,0],b.id!=="hub"){c(b.x,b.z,b.ry);let D=d(-b.w/2,-b.dp),U=d(b.w/2,0);b.b=[Math.min(D[0],U[0]),Math.max(D[0],U[0]),Math.min(D[1],U[1]),Math.max(D[1],U[1])],c()}H("f_"+b.id,A.floor.style==="wood"?"fwood":A.floor.style,A.floor.color,{roughness:["tile","checker","wood"].includes(A.floor.style)?.5:.95}),b.out||H("w_"+b.id,A.wall.style,A.wall.color),n["t_"+b.id]=r({color:A.wall.trim,roughness:.6}),g_.has(A.floor.style)&&O.push(b.id)}let ct={n:T.n.map(()=>0),s:T.s.map(()=>0),w:T.w.map(b=>b.z-Ie),e:T.e.map(b=>b.z-Ie)},ye=b=>[b,jn,0,ei,"door"],Te=x.w/2-2;function Ce(b){let A=b.spec,D=b.local,U="w_"+b.id,z="t_"+b.id,G=x_.has(A.wall.style)?z:null,ne=b===x,ce=Math.min(2.75,b.h-.35),X=ne?ct:{n:[],w:[],e:[],s:[0]},ie={n:[],w:[],e:[],s:[]};b.doors=X;let xe=(ve,P)=>{for(let j of P)if(!X[ve].some(L=>Math.abs(L-j)<1.9)&&!(ne&&ve==="n"&&Math.abs(j-Te)<2.6)&&(ve==="n"?Math.abs(j)<b.w/2-1.1:j>-b.dp+1.1&&j<-1.1)){ie[ve].push(j);return}};A.windows.includes("back")&&(ne?xe("n",[-b.w/4-.2,-b.w/3]):b.w>9?(xe("n",[-b.w/4]),xe("n",[b.w/4])):xe("n",[0])),A.windows.includes("left")&&xe("w",[-b.dp/2,-b.dp*.72,-b.dp*.28]),A.windows.includes("right")&&xe("e",[-b.dp/2,-b.dp*.72,-b.dp*.28]),ne&&A.windows.length&&!X.s.length&&xe("s",[]),b.wins=ie;for(let ve of["n","s","w","e"])g(D,ve,[...X[ve].map(ye),...ie[ve].map(P=>[P,1.4,1.15,ce,"win"])],U,G,b.h,z);if(p("f_"+b.id,b.w,.2,b.dp,0,-.1,-b.dp/2,0,{uv:.34}),n["c_"+b.id]||=r({color:new ot(A.wall.color).lerp(new ot("#8d8576"),.45).multiplyScalar(.7),roughness:.95}),p("c_"+b.id,b.w,.2,b.dp,0,b.h+.1,-b.dp/2),["wood","log","plaster","stone"].includes(A.wall.style))for(let ve=-b.w/2+1.5;ve<b.w/2-.5;ve+=2.4)p(z,.16,.18,b.dp,ve,b.h-.09,-b.dp/2)}function le(b){let A=b.spec,D=b===x;b.doors=D?ct:{n:[],w:[],e:[],s:[0]},b.wins={n:[],s:[],w:[],e:[]},p("f_"+b.id,b.w,.2,b.dp,0,-.1,-b.dp/2,0,{uv:.34});let U=A.wall.color,z=Ye(b),G=X=>y.draw({type:"",parts:X,shift:[0,0,0],x:0,z:0},z),ne=(X,ie,xe,ve,P="wood",j=[0,0,0])=>({shape:X,size:ie,at:xe,rot:j,color:ve,finish:P}),ce=(X,ie,xe)=>{let ve=xe-ie;if(ve<.3)return;let P=X==="n"||X==="s",j=X==="n"?-b.dp+.12:X==="s"?-.12:X==="w"?-b.w/2+.12:b.w/2-.12,L=(fe,re)=>P?[fe,re,j]:[j,re,fe],oe=(fe,re,Fe)=>P?[fe,re,Fe]:[Fe,re,fe],ae=(ie+xe)/2,be=[];if(A.wall.style!=="none"){if(A.wall.style==="stone")be.push(ne("box",oe(ve,1.05,.3),L(ae,.52),U,"stone"),ne("box",oe(ve,.1,.4),L(ae,1.1),U,"stone"));else if(A.wall.style==="hedge")for(let fe=ie+.3;fe<xe;fe+=.5)be.push(ne("sphere",[.95,1.5+Me()*.25,.95],L(fe,.72),U,"matte",[0,Me()*90,0]));else if(A.wall.style==="railing"){for(let fe=ie+.05;fe<=xe;fe+=Math.max(.6,ve/Math.ceil(ve/1.3)))be.push(ne("cylinder",[.05,1.05,.05],L(fe,.52),U,"metal"));for(let fe of[.5,1.05])be.push(ne("box",oe(ve,.04,.05),L(ae,fe),U,"metal"))}else{for(let fe=ie+.08;fe<xe;fe+=.22)be.push(ne("box",oe(.13,1.25+Me()*.08,.03),L(fe,.63),U));for(let fe of[.3,.95])be.push(ne("box",oe(ve,.09,.06),L(ae,fe),U))}G(be)}};for(let X of["n","w","e","s"]){let ie=X==="n"||X==="s",xe=ie?-b.w/2:-b.dp,ve=ie?b.w/2:0;if(!D&&X==="s"){let L=x.out?1.35:b.ry===0||b.ry===_n?x.w/2:99;ce(X,xe,-L),ce(X,L,ve);continue}let P=b.doors[X].map(L=>{let oe=T[X].find(ae=>Math.abs((ie?ae.x:ae.z-Ie)-L)<.01);return{u:L,half:oe&&oe.spec&&!oe.spec.outdoor?oe.w/2:1.3,gate:!(oe&&oe.spec&&!oe.spec.outdoor)}}).sort((L,oe)=>L.u-oe.u),j=xe;for(let L of P)if(ce(X,j,L.u-L.half),j=L.u+L.half,L.gate){let oe=X==="n"?-b.dp+.1:X==="s"?-.1:X==="w"?-b.w/2+.1:b.w/2-.1,ae=(re,Fe)=>ie?[re,Fe,oe]:[oe,Fe,re],be=(re,Fe,Ze)=>ie?[re,Fe,Ze]:[Ze,Fe,re],fe="#6a655c";G([ne("box",be(.62,2.75,.3),ae(L.u-.98,1.37),fe,"stone"),ne("box",be(.62,2.75,.3),ae(L.u+.98,1.37),fe,"stone"),ne("box",be(2.8,.38,.34),ae(L.u,2.56),fe,"stone"),ne("box",be(3,.1,.46),ae(L.u,2.8),fe,"stone")])}ce(X,j,ve)}}for(let b of u)b.spec&&(c(b.x,b.z,b.ry),b.out?le(b):Ce(b),c());u.forEach((b,A)=>{K[A]=b.spec?b.spec.name:`the room behind door ${b.d.n}`,A&&(c(),M(b.id,b.d.n,b.x,b.z,b.ry,1.85,"hub"))});let et=[],Qe=C>5?3:99;function Ft(b){let A=b.spec,D=Ye(b),U=b.w/2,z=b.dp,G=[],ne=[],ce={n:[],s:[],w:[],e:[]},X={},ie={},xe=b===x;c(D.x,D.z,D.ry);let ve=b.out?.34:.16,P={n:[],s:[],w:[],e:[]};for(let Y in b.doors)for(let se of b.doors[Y])ne.push(Y==="n"?[se-.95,se+.95,-z,-z+1.35]:Y==="s"?[se-.95,se+.95,-1.35,0]:Y==="w"?[-U,-U+1.35,se-.95,se+.95]:[U-1.35,U,se-.95,se+.95]),ce[Y].push([se-1,se+1]);xe&&ne.push([-.9,.9,-2,0]);for(let Y in b.wins)for(let se of b.wins[Y])ce[Y].push([se-.9,se+.9]),P[Y].push([se-.75,se+.75]);xe&&(m(Te,-z+(b.out?.5:.2),"hub"),ne.push([Te-1.6,Te+1.6,-z,-z+1.25]),ce.n.push([Te-1.7,Te+1.7]),b.out&&(y.draw({parts:[-1.5,1.5].map(Y=>({shape:"box",size:[.1,2.9,.1],at:[Y,1.45,-.06],rot:[0,0,0],color:"#4a3524",finish:"wood"})),shift:[0,0,0],x:Te,z:-z+.4},D),S(Te,-z+.4,3.2,.3)));let j=(Y,se,_e=.06)=>Y[0]<se[1]+_e&&Y[1]>se[0]-_e&&Y[2]<se[3]+_e&&Y[3]>se[2]-_e,L=(Y,se,_e,me,De)=>{let Ae=Math.abs(Math.sin(De))>.5,Ke=Ae?me:_e,$e=Ae?_e:me;return[Y-Ke/2,Y+Ke/2,se-$e/2,se+$e/2]},oe=.22,ae=.43,be=[];for(let Y in b.doors)for(let se of b.doors[Y])be.push(Y==="n"?[se,-z+.6]:Y==="s"?[se,-.6]:Y==="w"?[-U+.6,se]:[U-.6,se]);xe&&be.push([0,-1.2]);let fe=Math.floor((b.w-.92)/oe),re=Math.floor((z-.92)/oe),Fe=(Y,se)=>[-U+.46+Y*oe,-z+.46+se*oe],Ze=(Y,se)=>[Math.max(0,Math.min(fe,Math.round((Y+U-.46)/oe))),Math.max(0,Math.min(re,Math.round((se+z-.46)/oe)))];function ht(Y){let se=new Uint8Array((fe+1)*(re+1));for(let Ke=0;Ke<=fe;Ke++)for(let $e=0;$e<=re;$e++){let[gt,wt]=Fe(Ke,$e);se[Ke*(re+1)+$e]=Y.some(Ve=>gt>Ve[0]-ae&&gt<Ve[1]+ae&&wt>Ve[2]-ae&&wt<Ve[3]+ae)?0:1}let[_e,me]=Ze(...be.at(-1)),De=[[_e,me]],Ae=new Uint8Array(se.length);if(!se[_e*(re+1)+me])return null;for(Ae[_e*(re+1)+me]=1;De.length;){let[Ke,$e]=De.pop();for(let[gt,wt]of[[Ke+1,$e],[Ke-1,$e],[Ke,$e+1],[Ke,$e-1]]){if(gt<0||wt<0||gt>fe||wt>re)continue;let Ve=gt*(re+1)+wt;se[Ve]&&!Ae[Ve]&&(Ae[Ve]=1,De.push([gt,wt]))}}return Ae}let it=(Y,se,_e,me)=>{for(let De=0;De<=fe;De++)for(let Ae=0;Ae<=re;Ae++)if(Y[De*(re+1)+Ae]){let[Ke,$e]=Fe(De,Ae);if(Math.hypot(Ke-se,$e-_e)<me)return!0}return!1},Dt=[],Wt=Y=>{let se=ht([...G,Y]);return!!se&&se.reduce((_e,me)=>_e+me,0)>se.length*.28&&be.every(_e=>{let[me,De]=Ze(..._e);return se[me*(re+1)+De]})&&Dt.every(_e=>it(se,_e[0],_e[1],1.9))},tn={back:"n",left:"w",right:"e",front:"s"},Kt={n:0,s:_n,w:_n/2,e:-_n/2},On=Y=>Y[0]>=-U+ve-.01&&Y[1]<=U-ve+.01&&Y[2]>=-z+ve-.01&&Y[3]<=-ve+.01,Xn=Y=>{let[se,_e]=String(Y.place||"").split("-");return[se,_e]},Tn=(Y,se)=>{let _e=Y==="n"||Y==="s"?b.w:z,me=Y==="n"||Y==="s"?0:-z/2,De={left:-.3,right:.3,back:-.3,front:.3}[se]||0;return me+De*_e};function*qn(Y,se,_e){let[me,De]=Xn(Y),Ae=Y.near&&X[Y.near],Ke=function*(Ve,dt){let kt=Ve==="n"||Ve==="s";for(let Mt=0;Mt<60;Mt++){let Ht=dt+(Mt%2?1:-1)*Math.ceil(Mt/2)*.22,Qt=Kt[Ve],nn=ve+_e/2+.01;yield kt?[Ht,Ve==="n"?-z+nn:-nn,Qt,Ve]:[Ve==="w"?-U+nn:U-nn,Ht,Qt,Ve]}},$e=function*(Ve,dt,kt,Mt=26){for(let Ht=0;Ht<Mt*6;Ht++){let Qt=.3*Math.sqrt(Ht),nn=Ht*2.4;yield[Ve+Math.cos(nn)*Qt,dt+Math.sin(nn)*Qt,kt]}};if(Ae){let Ve=Ae,dt=Math.cos(Ve.ry),kt=Math.sin(Ve.ry),Mt=["chair","stool","armchair","bench","pew"].includes(Y.type),Ht=Mt?.02:.12;for(let[Qt,nn,Ln]of[[0,1,_n],[-1,0,_n/2],[1,0,-_n/2],[0,-1,0]])for(let yn of[0,.35,-.35,.7,-.7]){let $n=Qt*(Ve.w/2+Ht+(Mt?_e:se)/2)+(nn?yn*Ve.w*.8:0),ys=nn*(Ve.d/2+Ht+_e/2)+(Qt?yn*Ve.d*.8:0);yield[Ve.x+$n*dt+ys*kt,Ve.z-$n*kt+ys*dt,Ve.ry+(Mt?Ln:0)]}yield*$e(Ve.x,Ve.z,Ve.ry)}let gt=!me||me==="center",wt=Y.face&&{front:0,back:_n,left:-_n/2,right:_n/2}[Y.face];if(gt){let Ve=De==="left"?-b.w*.26:De==="right"?b.w*.26:0,dt=-z/2+(De==="back"?-z*.22:De==="front"?z*.2:0);yield*$e(Ve,dt,wt??0),yield*$e(Ve,dt,(wt??0)+_n/2,8)}else{let Ve=tn[me]||"n";yield*Ke(Ve,Tn(Ve,De));for(let dt of["w","e","n","s"])dt!==Ve&&(yield*Ke(dt,Tn(dt)));yield*$e(0,-z/2,0)}}let Pn=Y=>{if(Y.type!=="custom"){let gt=Ws[Y.type],wt=Y.scale||1;return{w:gt[0]*wt,d:gt[1]*wt,h:gt[2]*wt,k:wt}}let se=y.measure(Y.parts),_e=new W;se.low.getSize(_e);let me=se.all.max.y-Math.min(0,se.all.min.y),De=Y.mount==="top"?.7:3.4,Ae=Math.min(Y.scale||1,De/Math.max(_e.x,.05),De/Math.max(_e.z,.05),(Y.mount==="top"?.8:b.out?4.5:b.h-.1)/Math.max(me,.05)),Ke=(se.low.max.x+se.low.min.x)/2,$e=(se.low.max.z+se.low.min.z)/2;return{w:Math.max(.1,_e.x*Ae),d:Math.max(.1,_e.z*Ae),h:me*Ae,k:Ae,m:se,shift:[-Ke,-(Y.mount==="wall"?0:se.all.min.y),-$e]}};function ci(Y,se,_e,me,De,Ae){y.draw({...Y,parts:Y.type==="custom"?Y.parts:null,shift:Ae.shift,x:se,y:_e,z:me,ry:De,scale:Ae.k},D),qo[Y.type]&&et.push([Y,se,_e,me,De])}function $s(Y,se,_e,me,De,Ae){let Ke=Od[Y.type];if(Y.type==="custom"&&(Ke=se.m.top&&[se.m.top.y+se.shift[1],se.m.top.w-.06,se.m.top.d-.04,se.m.top.z+se.shift[2],se.m.top.x+se.shift[0]]),!Ke)return;let[$e,gt,wt,Ve=0,dt=0]=Ke,kt=se.k,Mt=Math.max(1,Math.floor(gt*kt/.5)),Ht=Math.max(1,Math.floor(wt*kt/.44)),Qt=[];for(let nn=0;nn<Ht;nn++)for(let Ln=0;Ln<Mt;Ln++){let yn=(Mt>1?(Ln/(Mt-1)-.5)*(gt*kt-.42):0)+dt*kt,$n=(Ht>1?(.5-nn/(Ht-1))*(wt*kt-.42):0)+Ve*kt,ys=Math.cos(Ae),Wr=Math.sin(Ae);Qt.push({x:_e+yn*ys+$n*Wr,z:De-yn*Wr+$n*ys,y:me+$e*kt+.004,ry:Ae,rank:Math.abs(yn)+nn*.45,wide:gt*kt})}ie[Y.id]=Qt.sort((nn,Ln)=>nn.rank-Ln.rank)}let J=Y=>Y.type==="custom"?Y.mount:Ws[Y.type][3],Q=new Set(A.evidence.map(Y=>Y.on)),he=b.out?["sign","neon_sign","banner","custom","blackboard","map"]:[],Ne=A.props.filter(Y=>J(Y)==="floor"||b.out&&J(Y)==="wall"&&he.includes(Y.type)),Re=Y=>{let se=Pn(Y);return se.w*se.d},Le=Y=>Y.near?3:Q.has(Y.id)?0:2,Ue=A.props.filter(Y=>J(Y)==="flat"),ke=[...Ne].sort((Y,se)=>Le(Y)-Le(se)||Re(se)-Re(Y)),st=[];function Rt(){for(let Y of Ue){let se=Pn(Y),_e=Y.type==="rug"||Y.type==="leaves",me=null;for(let[De,Ae,Ke]of qn({...Y,place:Y.place||"center"},se.w,se.d)){let $e=L(De,Ae,se.w,se.d,Ke);if(On($e)&&(me||=[De,Ae,Ke],!(!_e&&[...G,...st].some(gt=>j($e,gt,0))))){me=[De,Ae,Ke],_e||st.push($e);break}}me&&(ci(Y,me[0],0,me[1],me[2],se),X[Y.id]={x:me[0],z:me[1],ry:me[2],w:se.w,d:se.d,h:.1})}}let Ct=!1;for(let Y of ke){!Ct&&Le(Y)>0&&(Rt(),Ct=!0);let se=J(Y)==="wall",_e=Pn(Y),me={monitor_desk:2.3,bar:2.5}[Y.type]||_e.h;se&&(_e.d=Math.max(.2,_e.d));let De=null,Ae=[...G,...ne,...!xe&&_e.h>1.1?[[-1.1,1.1,-2.6,0]]:[]],Ke=0;for(let Mt of[!0,!1]){for(let[Ht,Qt,nn,Ln]of qn(Y,_e.w,_e.d)){let yn=L(Ht,Qt,_e.w,_e.d,nn);if(!(!On(yn)||Ae.some($n=>j(yn,$n))||Mt&&st.some($n=>j(yn,$n,0)))){if(Mt&&Ln&&me>1.2){let $n=Ln==="n"||Ln==="s"?yn[0]:yn[2],ys=Ln==="n"||Ln==="s"?yn[1]:yn[3];if(P[Ln].some(Wr=>$n<Wr[1]&&ys>Wr[0]))continue}if(++Ke>45)break;if(Wt(yn)&&!(Q.has(Y.id)&&!(()=>{let $n=ht([...G,yn]);return it($n,Ht,Qt,1.8)})())){De=[Ht,Qt,nn,yn,Ln];break}}}if(De)break}if(!De)continue;let[$e,gt,wt,Ve,dt]=De;G.push(Ve),Q.has(Y.id)&&Dt.push([$e,gt]);let kt=Math.abs(Math.sin(wt))>.5;if(S($e,gt,kt?_e.d:_e.w,kt?_e.w:_e.d),dt&&me>1.15&&ce[dt].push(dt==="n"||dt==="s"?[Ve[0],Ve[1]]:[Ve[2],Ve[3]]),se){ci(Y,$e,1.65,gt,wt,_e);let Mt=Math.cos(wt),Ht=Math.sin(wt);y.draw({parts:[-1,1].map(Qt=>({shape:"box",size:[.08,1.95,.08],at:[Qt*(_e.w/2-.1),.97,-.07],rot:[0,0,0],color:"#4a3524",finish:"wood"})),shift:[0,0,0],x:$e,z:gt,ry:wt},D),X[Y.id]={x:$e,z:gt,ry:wt,w:_e.w,d:_e.d,h:1.7};continue}ci(Y,$e,0,gt,wt,_e),X[Y.id]={x:$e,z:gt,ry:wt,w:_e.w,d:_e.d,h:_e.h},$s(Y,_e,$e,0,gt,wt),Y.type==="custom"&&Y.top&&!ie[Y.id]&&Y.top*_e.k<1.4&&(ie[Y.id]=[{x:$e,z:gt,y:Y.top*_e.k+.004,ry:wt,rank:0,wide:_e.w}])}Ct||Rt();let R=ht(G)||new Uint8Array((fe+1)*(re+1)),te=b.out?1.5:1.62;function pe(Y,se,_e){let me=Y==="n"||Y==="s",De=me?[-U+.3+_e/2,U-.3-_e/2]:[-z+.3+_e/2,-.3-_e/2];if(se<De[0]||se>De[1]||ce[Y].some(Ke=>se-_e/2<Ke[1]&&se+_e/2>Ke[0]))return null;let Ae=.165;return{x:me?se:Y==="w"?-U+Ae:U-Ae,z:me?Y==="n"?-z+Ae:-Ae:se,y:te,ry:Kt[Y],wall:!0,k:Y,u:se}}function ue(Y,se,_e,me=!0){for(let De of[...new Set([Y,"w","e","n","s"])]){let Ae=De===Y&&se!=null?se:Tn(De);for(let Ke=0;Ke<70;Ke++){let $e=pe(De,Ae+(Ke%2?1:-1)*Math.ceil(Ke/2)*.2,_e);if($e&&(!me||it(R,$e.x,$e.z,1.9)))return ce[De].push([$e.u-_e/2-.04,$e.u+_e/2+.04]),$e}}return null}let de=b.d.docs||[],Be=[],qe={},ze=0,Je=(Y,se,_e)=>N(_e?{...Y,as:_e}:Y,se,b.id),je=Y=>{let se=null;for(let _e=0;_e<=fe&&!se;_e+=2)for(let me=re;me>=0;me-=2){let[De,Ae]=Fe(_e,me);if(R[_e*(re+1)+me]&&!ne.some(Ke=>j([De-.3,De+.3,Ae-.3,Ae+.3],Ke))&&!Object.values(qe).some(Ke=>Math.hypot(Ke[0]-De,Ke[1]-Ae)<.7)){se=[De,Ae];break}}se||=[0,-z/2],qe[Y.id]=se,Je(Y,{x:se[0],y:.03,z:se[1],ry:0},"folder")},ut=Y=>{let se=ie[Y];if(!se)return null;let _e=se.findIndex(me=>it(R,me.x,me.z,1.95));return _e<0?null:se.splice(_e,1)[0]};for(let Y of de){let se=A.evidence.find(De=>De.id===Y.id),_e=se&&se.as,me=se&&se.on!=="wall"&&ut(se.on);me?Je(Y,me,_e):Be.push([Y,_e,se?se.on:Ec.has(Dr(Y))?"wall":""])}for(let[Y,se,_e]of Be){let me=null,De=()=>{for(let Ke of Object.keys(ie).sort(($e,gt)=>ie[gt].length-ie[$e].length))if(me=ut(Ke))return!0;return!1},Ae=X[_e];Ae&&!b.out&&_e!=="wall"&&(me=ue(Math.abs(Ae.x)>U*.5?Ae.x<0?"w":"e":Ae.z<-z/2?"n":"s",Math.abs(Ae.x)>U*.5?Ae.z:Ae.x,.55)),!me&&_e==="wall"&&!b.out&&(me=ue(["w","n","e"][ze++%3],null,.55)),me||De(),!me&&!b.out&&(me=ue("n",null,.55)),me?Je(Y,me,me.wall&&["screen","tape","phone","book"].includes(se||Dr(Y))?"clip":se):je(Y)}if(!b.out)for(let Y of A.props.filter(se=>J(se)==="wall")){let se=Pn(Y),[_e,me]=Xn(Y),De=tn[_e]||["n","w","e"][A.props.indexOf(Y)%3],Ae=ue(De,Tn(De,me),se.w,!1);if(!Ae)continue;let Ke=Y.type==="custom"?0:Y.type==="curtain"?1.32:["sign","neon_sign"].includes(Y.type)?Math.min(2.35,b.h-.4):Y.type==="coat_pegs"?1.35:1.8,$e=Y.type==="custom"?se.d/2:.02+(Ws[Y.type][1]>.15?Ws[Y.type][1]/2:0),gt=Math.sin(Ae.ry),wt=Math.cos(Ae.ry);ci(Y,Ae.x+gt*($e-.02),Ke,Ae.z+wt*($e-.02),Ae.ry,se),X[Y.id]={x:Ae.x,z:Ae.z,ry:Ae.ry,w:se.w,d:.1,h:Ke,wall:!0}}for(let Y of A.props.filter(se=>J(se)==="top")){let se=Pn(Y),_e=ie[Y.on]&&ie[Y.on].length?ie[Y.on]:Object.values(ie).find(De=>De.length>1&&De!==ie[Y.on]);if(!_e||!_e.length)continue;let me=_e.pop();ci(Y,me.x,me.y-.004,me.z,me.ry,se),X[Y.id]={x:me.x,z:me.z,ry:me.ry,w:se.w,d:se.d,h:me.y+se.h}}for(let Y of A.props.filter(se=>J(se)==="ceiling")){if(b.out&&Y.type!=="string_lights")continue;let se=Pn(Y),[_e,me]=Xn(Y),De=_e==="left"||me==="left"?-b.w*.25:_e==="right"||me==="right"?b.w*.25:0,Ae=-z/2+(_e==="back"||me==="back"?-z*.25:_e==="front"||me==="front"?z*.25:0),Ke=b.out?2.9:b.h-.12;if(ci(Y,De,Ke,Ae,0,se),X[Y.id]={x:De,z:Ae,ry:0,w:se.w,d:se.d,h:2},b.out&&y.draw({parts:[-2,2].map($e=>({shape:"cylinder",size:[.06,2.95,.06],at:[$e,1.47,0],rot:[0,0,0],color:"#2a2723",finish:"wood"})),shift:[0,0,0],x:De,z:Ae},D),Y.type==="ceiling_fan"){let $e=new mn,[gt,wt]=d(De,Ae),Ve=r({color:Y.color||"#5d3a20"});for(let dt=0;dt<4;dt++){let kt=new St(new hn(.62,.015,.14),Ve),Mt=dt*_n/2;kt.position.set(Math.cos(Mt)*.42,0,Math.sin(Mt)*.42),kt.rotation.y=-Mt,$e.add(kt)}$e.position.set(gt,Ke-.3,wt),i.add($e),a.push(dt=>{$e.rotation.y=dt*1.6})}}A.notes.forEach((Y,se)=>{let _e=X[Y.on];if(_e){let me=Math.min(1.5,Math.max(.25,_e.wall?_e.h:_e.h*(de.length&&A.evidence.some(De=>De.on===Y.on)?.35:.7)));if(it(R,_e.x,_e.z,2.2)){let De=de.length&&A.evidence.some(Ke=>Ke.on===Y.on)?_e.w*.32:0,Ae={kind:"extra",id:`x-${b.id}-${se}`,room:b.id,title:Y.title||"A closer look",text:Y.text,x:_e.x+Math.cos(_e.ry)*De,y:me,z:_e.z-Math.sin(_e.ry)*De,r:Math.min(.5,Math.max(.25,Math.max(_e.w,_e.d)/2.5))};f(Ae),V.push(Ae)}}});let _t={dim:.62,normal:1,bright:1.45}[A.light.level],nt=Math.sqrt(b.w*z/64),Ot=new ot(A.light.color);Ot.lerp(new ot("#fff0dc"),.5),s["m"+b.id]=E(Ot,(b.out?34:25)*_t*nt,0,b.out?5:Math.min(b.h-.5,2.9),-z*.5,b.out?24:13*Math.max(1,nt)),l["m"+b.id]=.015,xe&&!b.out&&(s.fillH=E(Ot,12*_t*nt,-b.w*.28,2.3,-z*.22,11),l.fillH=.015);let jt=et.filter(Y=>Y[0].type).sort((Y,se)=>Object.keys(qo).indexOf(Y[0].type)-Object.keys(qo).indexOf(se[0].type))[0];if(jt&&Qe-- >0){let[Y,se,_e,me,De]=jt,[Ae,Ke,$e]=qo[Y.type];s["a"+b.id]=E(Ke||Y.color||"#ff4f7a",9,se+Math.sin(De)*$e,Math.min(b.out?9:b.h-.3,_e+Ae*.9+.1),me+Math.cos(De)*$e,7),l["a"+b.id]=["fireplace","campfire","candles","candle_stand"].includes(Y.type)?.2:.03}et.length=0,!b.out&&!A.props.some(Y=>["chandelier","hanging_lamp","ceiling_fan"].includes(Y.type))&&y.draw({type:"hanging_lamp",x:0,y:b.h-.1,z:-z/2},D),b.missing=Ne.filter(Y=>!X[Y.id]).map(Y=>Y.id),c()}for(let b of u)b.spec&&Ft(b);let tt=u.filter(b=>b.spec),bt=(b,A,D=.5,U=!1)=>tt.some(z=>(U||!z.out)&&b>z.b[0]-D&&b<z.b[1]+D&&A>z.b[2]-D&&A<z.b[3]+D);if(t.dome.material.uniforms.hor.value.set(...v[0]),t.dome.material.uniforms.zen.value.set(...v[1]),k.weather!=="clear"){let b=k.time==="night"?.8:.6;t.dome.material.uniforms.hor.value.multiplyScalar(b),t.dome.material.uniforms.zen.value.multiplyScalar(b)}let rt=k.ground==="water",He=k.ground==="snow"||k.weather==="snow",Nt={grass:2568991,dirt:3812898,sand:8022604,snow:10465472,water:992816,street:2369322}[He&&!rt?"snow":k.ground],$=rt?null:(B.grass||=qd.grass()).clone();$&&($.repeat.set(90,90),$.needsUpdate=!0);let Ee=h(new mi(140,40),r({color:Nt,map:$,roughness:rt?.25:.95,metalness:rt?.35:0}),0,rt?-1.1:-.06,0,!1);Ee.rotation.x=-_n/2,$&&Ee.material.color.multiplyScalar(1.6);{let b=[],A=k.ground==="street"?16:rt?0:46;for(let D=0;D<A;D++){let U=D/A*6.283+Me()*.1,z=k.ground==="street"?32+Me()*8:21+Me()*22,G=Math.cos(U)*z,ne=Math.sin(U)*z;if(!bt(G,ne,3,!0))if(k.ground==="street"){let ce=7+Me()*9,X=6+Me()*4;b.push({shape:"box",size:[X,ce,6],at:[G,ce/2,ne],rot:[0,-U*57.3+90,0],color:"#17191c",finish:"matte"});for(let ie=0;ie<7;ie++)if(Me()>.45){let xe=-X/2+1+Me()*(X-2),ve=1.5+Me()*(ce-2.5),P=-U+_n/2;b.push({shape:"box",size:[.7,.9,.05],at:[G-Math.cos(U)*3.02+Math.cos(P)*xe,ve,ne-Math.sin(U)*3.02-Math.sin(P)*xe],rot:[0,P*57.3,0],color:"#b98f4a",finish:"glow"})}}else if(k.ground==="sand")b.push({shape:"sphere",size:[6+Me()*6,1.6+Me(),5],at:[G,-.1,ne],rot:[0,0,0],color:"#6a5c42",finish:"matte"});else{let ce=4+Me()*4,X=He?"#3c5048":["#1c2b1c","#223320","#19261c"][D%3];if(b.push({shape:"cylinder",size:[.3,1.6,.3],at:[G,.8,ne],rot:[0,0,0],color:"#241b13",finish:"matte"}),D%3)for(let ie=0;ie<3;ie++)b.push({shape:"cone",size:[3-ie*.7,ce*.5,3-ie*.7],at:[G,1.2+ce*(.2+ie*.24),ne],rot:[0,D*20,0],color:X,finish:"matte"});else b.push({shape:"sphere",size:[3.6,3.4,3.6],at:[G,3.2,ne],rot:[0,0,0],color:X,finish:"matte"})}}if(b.length&&y.draw({parts:b,shift:[0,0,0],x:0,z:0},{x:0,z:0,ry:0}),rt){for(let D of tt)if(D.out){c(D.x,D.z,D.ry);for(let U of[-.48,0,.48])for(let z of[.04,.5,.96])p("dark",.24,1.6,.24,U*D.w,-.95,-z*D.dp);c()}}}if(k.weather==="snow"){let A=new Float32Array(4200);for(let G=0;G<1400;G++){let ne,ce,X=0;do ne=(Me()-.5)*52,ce=(Me()-.5)*52;while(bt(ne,ce)&&++X<40);A.set([ne,Me()*9,ce],G*3)}let D=new Bt;D.setAttribute("position",new Yt(A,3));let U=new Is(D,new is({color:15923195,size:.06,transparent:!0,opacity:.85,depthWrite:!1}));U.frustumCulled=!1,i.add(U);let z=0;a.push(G=>{let ne=Math.min(G-z,.1);z=G;for(let ce=0;ce<1400;ce++){let X=A[ce*3+1]-ne*(.8+ce%5*.12);X<-.2&&(X+=9),A[ce*3+1]=X}D.attributes.position.needsUpdate=!0})}else(k.weather==="rain"||k.weather==="storm")&&t.weather(bt);i.fog&&(i.fog.color.setRGB(...v[0].map(b=>b*.7)),i.fog.density=k.weather==="fog"?.06:.01),y.finish(),l.board=0,t.finish(),s.hemi.color.set(v[3]),s.hemi.intensity=v[2];let Pe=.3,Pt=(b,A,D,U)=>b&&A>b[0]+U&&A<b[1]-U&&D>b[2]+U&&D<b[3]-U;function Xe(b,A){for(let D of u)if(Pt(D.b,b,A,0))return D.id;return null}function F(b,A){let D=tt.some(z=>Pt(z.b,b,A,Pe+.14)),U=jn/2-Pe+.06;for(let z in _){let G=_[z];G.k<.55||(Math.abs(Math.cos(G.ry))>.5?Math.abs(b-G.x)<U&&Math.abs(A-G.z)<.8:Math.abs(A-G.z)<U&&Math.abs(b-G.x)<.8)&&(D=!0)}if(!D)return!1;for(let z of o)if(b>z[0]-Pe&&b<z[1]+Pe&&A>z[2]-Pe&&A<z[3]+Pe)return!1;return!0}let w=b=>{c(b.x,b.z,b.ry);let[A,D]=d(0,-1.1);return c(),{x:A,z:D,yaw:b.ry}};return{...t,beams:[],free:F,roomAt:Xe,lights:s,hub:"hub",order:u.map(b=>b.id),names:K,hard:O,extras:V,snow:k.weather!=="storm",quiet:!["rain","storm"].includes(k.weather),hemi:v[2],start:{x:0,z:Ie-1.1,yaw:0,pitch:-.04},title:[0,Ie-1.3],entry:b=>w(u[b-1]),report:u.filter(b=>b.spec).map(b=>({id:b.id,w:b.w,d:b.dp,missing:b.missing}))}}var qt,ms,Ac,xu=!1,Yd=(i,e,t,n,s=qt.currentTime)=>{i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(t,s+e),i.gain.exponentialRampToValueAtTime(1e-4,s+e+n)};function Xi(i,e,t,n,s="bandpass",r=.004){if(!qt)return;let o=qt.createBufferSource(),a=qt.createBiquadFilter(),l=qt.createGain();o.buffer=Ac,a.type=s,a.frequency.value=i,a.Q.value=e,Yd(l,r,t,n),o.connect(a).connect(l).connect(ms),o.start(0,Math.random()*2,n+r+.1)}function Xs(i,e,t,n="sine",s=0,r=.01){if(!qt)return;let o=qt.createOscillator(),a=qt.createGain();o.type=n,o.frequency.value=i,Yd(a,r,e,t,qt.currentTime+s),o.connect(a).connect(ms),o.start(qt.currentTime+s),o.stop(qt.currentTime+s+t+r+.1)}var Fn={start(i){if(qt)return qt.resume();let e=window.AudioContext||window.webkitAudioContext;if(!e)return;qt=new e,ms=qt.createGain(),ms.gain.value=xu?0:.8,ms.connect(qt.destination),Ac=qt.createBuffer(1,qt.sampleRate*4,qt.sampleRate);let t=Ac.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;let n=(a,l,c,d,p)=>{let h=qt.createBufferSource(),g=qt.createBiquadFilter(),_=qt.createGain(),M=qt.createOscillator(),f=qt.createGain();h.buffer=Ac,h.loop=!0,g.type=a,g.frequency.value=l,_.gain.value=c,M.frequency.value=d,f.gain.value=p,M.connect(f).connect(_.gain),h.connect(g).connect(_).connect(ms),h.start(),M.start()};i||n("highpass",3200,.012,.13,.004),n("lowpass",260,.11,.07,.06);let s=[[55,82.4,130.8,164.8],[43.7,87.3,130.8,174.6],[49,73.4,116.5,146.8],[41.2,82.4,123.5,155.6]],r=0,o=()=>{if(qt.state==="running"&&!xu){for(let[a,l]of s[r++%4].entries())Xs(l,a?.016:.045,8,a?"triangle":"sine",a*.3,3.2);r%2&&Xs(s[(r-1)%4][3]*2,.014,4,"sine",4.2,.02),r%5===0&&Xs(98,.07,3.6,"sawtooth",2,.5)}};o(),setInterval(o,9e3)},mute(i){xu=i,ms&&ms.gain.setTargetAtTime(i?0:.8,qt.currentTime,.05)},step(i){Xi(i?210:140,1.1,.16,.09),Xi(1500,.8,.012,.04)},paper(){Xi(3600,.6,.07,.16),setTimeout(()=>Xi(4700,.7,.045,.12),90)},click(){Xi(2200,3,.08,.035)},bad(){Xs(150,.1,.22,"triangle"),Xs(112,.1,.35,"triangle",.13)},unlock(){Xi(900,5,.3,.07),setTimeout(()=>Xi(500,3,.35,.12),170),setTimeout(()=>Xi(240,7,.13,1.1,"bandpass",.25),330),[220,277,330].forEach((i,e)=>Xs(i,.05,1.8,"triangle",.5+e*.13))},thunder(){Xi(95,.7,.5,3.6,"lowpass",.25)},win(){[110,164.8,220,277.2,330].forEach((i,e)=>Xs(i,.07,4,"triangle",e*.22,.05))}};var we=i=>document.getElementById(i),li=we("view"),ia=new URLSearchParams(location.search),Su=matchMedia("(prefers-reduced-motion: reduce)").matches,Lc=matchMedia("(pointer: coarse)").matches,Oe={mode:"title",torch:!0,x:.4,z:3.9,yaw:.06,pitch:-.03,muted:!1,tab:"evidence",room:null},ep=2.7,__=1.62,gs=ia.has("preview")&&+ia.get("room")||0,xt,vt,Wn,Hr=[],sa=null,na=null,ni,Fr,ln,At,Vn,_u=0,wu=0,tp=0,yu=0,xs=null,Br=null,Jo=0,vu=14,Qo=0,ea=0,Or=Math.min(devicePixelRatio||1,2),Ko=0,Zd,Dc=()=>{clearTimeout(Zd),Zd=setTimeout(()=>Wn(),300)};addEventListener("pagehide",()=>Wn?.());var np=i=>{let e=document.createElement("div");return e.innerHTML=i,e.textContent.replace(/\s+/g," ").trim()},qs=()=>!!(vt&&vt.accusation&&vt.accusation.correct),Nc=i=>i.final?qs():!!vt.solved[i.n],Uc=i=>i.open&&(gs||i.n===1||!!vt.seen[i.n]||Nc(xt.drops[i.n-2])),Fc=i=>Hr.filter(e=>e.drop===i),qi=i=>!!vt.read[i],Ru=i=>At.names[i.n-1];function Cu(){let i=xt.drops[At.order.indexOf(Oe.room)],e=xt.drops.filter(t=>Uc(t)&&!Nc(t));return e.includes(i)?i:e[0]||null}var y_=()=>xt.drops.find(i=>!i.open);function jo(i,e){we("start").disabled=!0,we("start").textContent=i,we("intro").textContent=e}async function v_(){we("start").disabled=!0;let i;try{i=await Cd(ia.get("case"))}catch{return jo("Case not loaded","The case server could not be reached. Check your connection and reload the page.")}if(!i){fs.home();return}if({case:xt,state:vt,save:Wn}=i,gs&&(Wn=()=>{}),Hr=xt.drops.flatMap(n=>(n.docs||[]).map(s=>({...s,drop:n.n,kind:s.type==="scene"?"scene":"doc"}))),document.title=`${xt.title} | Dead Drop 3D`,we("tTitle").textContent=xt.title,we("tNum").textContent=[xt.number,xt.location].filter(Boolean).join(" \xB7 "),we("intro").textContent=xt.intro,Gn.value=vt.notes||"",xt.closed)return we("textBtn").textContent="All cases",we("textBtn").onclick=fs.home,jo("Case closed","This case is no longer open to play.");if(!xt.drops[0]?.open)return jo("Not open yet",`Drop 1 opens ${Pr(xt.drops[0]?.release)}.`);if(xt.play3d===!1)return jo("Text only","This case is played as a text case file.");we("start").textContent="Preparing the scene";try{ni=new yc({canvas:li,antialias:!0,powerPreference:"high-performance"})}catch{return jo("3D is not available","This browser could not start 3D graphics. Turn on hardware acceleration, try another browser, or play the text version. Your progress is the same in both.")}await Promise.race([Promise.all(["700 40px Oswald",'30px "Special Elite"',"700 30px Caveat"].map(n=>document.fonts.load(n))),new Promise(n=>setTimeout(n,2500))]).catch(()=>{}),ni.toneMapping=Uo,ni.toneMappingExposure=1.12,ni.shadowMap.enabled=!0,ni.shadowMap.type=Ns,Fr=new uo,Fr.fog=new ho(659737,.012),ln=new pn(68,1,.06,320),ln.rotation.order="YXZ",Fr.add(ln);let e=xt.drops.flatMap(n=>n.docs||[]);At=(xt.set==="lighthouse"&&xt.drops.length===5&&e.every(n=>n.prop)?Ld:xt.drops[0].room3d&&!xt.set?$d:Nd)(Fr,{...xt,docs:e}),Object.assign(Oe,gs&&At.entry&&xt.drops[gs-1]?.open?At.entry(gs):At.start),Oe.room=gs&&At.roomAt(Oe.x,Oe.z)||At.hub;for(let n of xt.drops)Uc(n)&&sp(n);At.setMarks(ip()),Vn=new Po(16773336,22,17,.58,.95,1.5),Vn.castShadow=!0,Vn.shadow.mapSize.set(1024,1024),Vn.shadow.bias=-6e-4,Vn.shadow.normalBias=.02,Vn.shadow.camera.near=.25,Vn.position.set(.2,-.22,.05),Vn.target.position.set(0,-.05,-5),ln.add(Vn,Vn.target),L_(),Eu(),addEventListener("resize",Eu),Oc(),dp(),ni.compile(Fr,ln),Ic(),we("start").disabled=!1,we("start").textContent=Object.keys(vt.read).length?"Carry on":"Walk in",wu=performance.now(),requestAnimationFrame(op),Id(xt).then(n=>{sa=n.me,na=n.badge})}var ip=()=>Object.fromEntries(Object.entries(vt.sus).map(([i,e])=>[i,e.mark||0]));function sp(i){let e=Object.values(At.doors).find(t=>t.drop===i.n);e&&(e.open=!0)}function b_(){let i=At.roomAt(Oe.x,Oe.z);if(!i||i===Oe.room)return;Oe.room=i;let e=xt.drops[At.order.indexOf(i)];e&&!vt.seen[e.n]&&(vt.seen[e.n]=!0,Wn(),Vr(`Drop ${e.n}: ${e.title}. ${e.blurb||""}`,5e3)),Gr()}function Eu(){let i=innerWidth,e=innerHeight;ni.setPixelRatio(Or),ni.setSize(i,e,!1),ln.aspect=i/e,ln.fov=i<e?78:68,ln.updateProjectionMatrix();let t=Math.tan(ln.fov*Math.PI/360)*.5;ai.position.set(t*ln.aspect-(i<e?.072:.115),Lc?-t+(e<500?.2:.19):-t+.055,-.5),ai.scale.setScalar(i<e?.72:1)}function Oc(){ln.position.set(Oe.x,__+(Su?0:Math.sin(tp*2)*.022),Oe.z),ln.rotation.set(Oe.pitch,Oe.yaw,0)}function Ic(){ni.render(Fr,ln)}var M_=0,ti={},_s={x:0,y:0};function rp(i){if(_u+=i,Oe.mode==="title"){let t=Su?0:Math.sin(_u*.13),n=gs?[Oe.x,Oe.z]:At.title||[-.8,3.6];ln.position.set(n[0]+t*.6,1.6,n[1]),ln.rotation.set(0,(gs?Oe.yaw:-.02)+t*.1,0)}if(Oe.mode==="play"){let t=(ti.w||ti.arrowup?1:0)-(ti.s||ti.arrowdown?1:0)-_s.y,n=(ti.d?1:0)-(ti.a?1:0)+_s.x;Oe.yaw+=((ti.arrowleft?1:0)-(ti.arrowright?1:0))*i*2;let s=Math.max(1,Math.hypot(t,n)),r=ti.shift?4.3:2.75;t=t/s*r,n=n/s*r;let o=Math.cos(Oe.yaw),a=Math.sin(Oe.yaw),l=1-Math.exp(-i*11);Qo+=(n*o-t*a-Qo)*l,ea+=(-n*a-t*o-ea)*l;let c=Oe.x+Qo*i,d=Oe.z+ea*i,p=Oe.x,h=Oe.z;At.free(c,Oe.z)?Oe.x=c:Qo=0,At.free(Oe.x,d)?Oe.z=d:ea=0;let g=Math.hypot(Oe.x-p,Oe.z-h);if(tp+=g*2.1,yu+=g,yu>.78&&(yu=0,Fn.step(At.hard.includes(At.roomAt(Oe.x,Oe.z)))),Oc(),b_(),cp(),Oe.torch){let _=w_()*22;Vn.intensity+=(_-Vn.intensity)*(1-Math.exp(-i*6))}}if(!Su&&!At.snow){vu-=i,vu<0&&(vu=22+Math.random()*26,Jo=1,Oe.mode!=="title"&&setTimeout(()=>Fn.thunder(),1500)),Jo=Math.max(0,Jo-i*1.5);let t=Jo*Jo*.7;At.lights.sky.value=t,At.lights.hemi.intensity=(At.hemi??.62)+t*.5}let e=Oe.mode!=="title"&&At.roomAt(Oe.x,Oe.z)==="lantern";for(let t of At.beams)t.visible=e;At.update(_u,i)}function op(i){requestAnimationFrame(op);let e=(i-wu)/1e3;wu=i;let t=Math.min(e,.25);if(!Cc){let n=t;for(;n>1e-4;){let s=Math.min(n,.03333333333333333);rp(s),n-=s}}e>.036&&e<1?Ko++:Ko=Math.max(0,Ko-1),Ko>45&&Or>.6&&(Or=Math.max(.6,Or*.8),Ko=0,Eu(),Or<.9&&(Vn.castShadow=!1)),(Oe.mode!=="modal"||++M_%10===0)&&Ic(),ap&&S_(e)}var ap=ia.has("debug"),bu=0;function S_(i){we("debug").hidden=!1,bu=bu*.9+.1/Math.max(i,.001),we("debug").textContent=`FPS ${bu.toFixed(0)}  draws ${ni.info.render.calls}  tris ${ni.info.render.triangles}  geo ${ni.info.memory.geometries}  tex ${ni.info.memory.textures}  dpr ${Or.toFixed(2)}`}var Rc=new W,Jd=new W,Mu=new No,Kd=new Ge;function lp(i){return i.kind==="door"?!At.doors[i.id].open&&At.roomAt(Oe.x,Oe.z)===At.hub:At.roomAt(Oe.x,Oe.z)===i.room}function w_(){let i=Math.sin(Oe.yaw),e=Math.cos(Oe.yaw);for(let t=.4;t<3.2;t+=.3)if(!At.free(Oe.x-i*t,Oe.z-e*t))return Math.max(.14,t*t/10);return 1}var Tu=i=>Math.hypot(i.x-Oe.x,i.z-Oe.z);function cp(){ln.getWorldDirection(Jd);let i=null,e=.8;for(let t of At.picks){if(!lp(t)||Tu(t)>(t.reach||ep))continue;Rc.copy(t.mesh.position).sub(ln.position),t.kind==="door"&&Tu(t)<1.4&&(Rc.y=0),Rc.normalize();let n=Rc.dot(Jd)-(t.kind==="doc"&&!qi(t.id)?0:.05);n>e&&(e=n,i=t)}i!==xs&&(xs=i,we("prompt").hidden=!i,i&&(we("prompt").textContent=(Lc?"":"E   ")+E_(i)))}function E_(i){if(i.kind==="board")return"Look at the suspect board";if(i.kind==="extra")return"Look at: "+i.title;if(i.kind==="door"){let t=xt.drops[At.doors[i.id].drop-1];return t.open?`Sealed. Solve drop ${t.n-1} to open it`:`Sealed until ${Pr(t.release)}`}let e=Hr.find(t=>t.id===i.id);return(e.kind==="doc"?"Read: ":"Look at: ")+e.title}function Bc(i){if(i){if(i.kind==="door"){let e=xt.drops[At.doors[i.id].drop-1],t=xt.drops[e.n-2];return e.open&&Uc(t)?ra(t):(Fn.bad(),Vr(e.open?`This door opens when drop ${e.n-1} is solved.`:Date.parse(e.release)<=Date.now()?"New evidence is in. Reload the page to open this door.":`This evidence drops ${Pr(e.release)}, in ${Sc(e.release)}.`))}if(i.kind==="board")return Lu();if(i.kind==="extra")return Fn.paper(),$i(i.title,`<p>${Xt(i.text)}</p>`);Pu(i.id)}}function jd(i,e){if(Kd.set(i/innerWidth*2-1,1-e/innerHeight*2),Mu.setFromCamera(Kd,ln),ai.visible&&Mu.intersectObjects(ai.children,!1).length)return Du();let t=Mu.intersectObjects(At.picks.filter(lp).map(s=>s.mesh),!1);if(!t.length)return;let n=t[0].object.userData.pick;Tu(n)<=(n.reach||ep)+.5?Bc(n):Vr("Move closer to look at that.")}addEventListener("keydown",i=>{let e=i.key.toLowerCase(),t=i.ctrlKey||i.metaKey||i.altKey,n=/^(textarea|input)$/i.test(i.target.tagName)&&i.target.type!=="radio";if(Oe.mode!=="title"){if(i.target.closest?.("#pad")){e==="escape"&&oa(),e==="tab"&&Oe.mode==="modal"&&Au(i);return}if(!n&&!t&&!i.repeat){if(e==="n"&&!qs())return i.preventDefault(),mp();if(e==="b"&&!qs())return i.preventDefault(),Lu()}if(Oe.mode==="modal"){e==="escape"&&kc(),e==="tab"&&Au(i);return}Oe.mode!=="play"||i.ctrlKey||i.metaKey||i.altKey||(/^(arrow|w$|a$|s$|d$|shift)/.test(e)&&(ti[e]=!0,e.startsWith("arrow")&&i.preventDefault()),!i.repeat&&(e==="e"&&(i.preventDefault(),Bc(xs)),e==="f"&&fp(),e==="c"&&zr(),e==="q"&&(i.preventDefault(),ra())))}});addEventListener("keyup",i=>{ti[i.key.toLowerCase()]=!1});addEventListener("blur",Iu);function Iu(){for(let i in ti)ti[i]=!1;_s.x=_s.y=0,Qo=ea=0,we("stick").firstChild.style.transform=""}var yi=null,wn=null;li.addEventListener("pointerdown",i=>{if(Oe.mode==="play"){li.focus({preventScroll:!0});try{li.setPointerCapture(i.pointerId)}catch{}if(i.pointerType==="touch"&&!wn&&i.clientX<innerWidth*.42&&i.clientY>innerHeight*.5){let e=we("stick").getBoundingClientRect();wn={id:i.pointerId,x:e.left+e.width/2,y:e.top+e.height/2,sx:i.clientX,sy:i.clientY,d:0,at:performance.now()},Math.hypot(i.clientX-wn.x,i.clientY-wn.y)>80&&(wn.x=i.clientX,wn.y=i.clientY),hp(i);return}yi||={id:i.pointerId,x:i.clientX,y:i.clientY,d:0}}});function hp(i){let e=(i.clientX-wn.x)/46,t=(i.clientY-wn.y)/46,n=Math.hypot(e,t);n>1&&(e/=n,t/=n),_s.x=Math.abs(e)<.12?0:e,_s.y=Math.abs(t)<.12?0:t,we("stick").firstChild.style.transform=`translate(${e*34}px,${t*34}px)`}li.addEventListener("pointermove",i=>{if(wn?.id===i.pointerId)return wn.d=Math.max(wn.d,Math.hypot(i.clientX-wn.sx,i.clientY-wn.sy)),hp(i);if(yi?.id!==i.pointerId)return;let e=i.clientX-yi.x,t=i.clientY-yi.y;yi.x=i.clientX,yi.y=i.clientY,yi.d+=Math.hypot(e,t);let n=i.pointerType==="touch"?.0055:.0042;Oe.yaw+=e*n,Oe.pitch=Math.max(-1.25,Math.min(1.1,Oe.pitch+t*n))});var up=(i,e)=>{if(wn?.id===i.pointerId){let t=wn;wn=null,_s.x=_s.y=0,we("stick").firstChild.style.transform="",e&&t.d<7&&performance.now()-t.at<220&&jd(i.clientX,i.clientY)}else if(yi?.id===i.pointerId){let t=yi;yi=null,e&&t.d<7&&Oe.mode==="play"&&jd(i.clientX,i.clientY)}};li.addEventListener("pointerup",i=>up(i,!0));li.addEventListener("pointercancel",i=>up(i,!1));function fp(){Oe.torch=!Oe.torch,Vn.intensity=Oe.torch?22:0,Fn.click()}var Qd;function Vr(i,e=3600){we("toast").textContent=i,we("toast").classList.add("on"),clearTimeout(Qd),Qd=setTimeout(()=>we("toast").classList.remove("on"),e)}function Gr(){let i=Cu(),e=`of ${xt.drops.length}`,t=we("answerBtn");if(!i){if(we("gCount").textContent="",qs()){we("gDrop").textContent="Case closed",we("gText").textContent="You named the killer. Look around as long as you like.",t.hidden=!1,t.textContent="See the result";return}let r=y_();we("gDrop").textContent=r?`Waiting for drop ${r.n} ${e}`:"Look around",t.hidden=!0,we("gText").textContent=r?Date.parse(r.release)<=Date.now()?"New evidence is in. Reload the page to open the next door.":`Everything so far is solved. The next door opens ${Pr(r.release)}, in ${Sc(r.release)}.`:"";return}let n=Fc(i.n),s=n.filter(r=>qi(r.id)).length;t.hidden=!1,we("gDrop").textContent=`Drop ${i.n} ${e}: ${i.title}`,we("gText").textContent=i.final?s<n.length?`Read the evidence in ${Ru(i)}. Then name the killer.`:"You have read everything. Name the killer.":i.objective.prompt,t.textContent=i.final?"Accuse":"Answer",we("gCount").textContent=`${s} of ${n.length} clues found`}setInterval(()=>{At&&Oe.mode==="play"&&!Cu()&&Gr()},2e4);function dp(){for(let i of At.picks)i.marker&&(i.marker.visible=!qi(i.id))}var En=we("body"),Ni=null,kr="";function $i(i,e,t){Ni=null,kr="",we("mBoard").hidden=we("mPad").hidden=!1,Oe.mode==="play"&&(Br=document.activeElement,Iu(),yi=wn=null),Oe.mode="modal",we("mTitle").textContent=i,En.innerHTML=e,En.scrollTop=0,we("modal").hidden=!1,we("close").textContent="Close",(t&&En.querySelector(t)||we("sheet")).focus({preventScroll:!0})}var Di=null;function kc(){we("modal").hidden=!0,Oe.mode="play",Ni=null;let i=Di;if(Di=null,i)return i();(Br&&Br!==document.body?Br:li).focus?.({preventScroll:!0}),xs=null,we("prompt").hidden=!0}function Au(i){let e=[...we("sheet").querySelectorAll("button,input,textarea"),...we("pad").hidden?[]:we("pad").querySelectorAll("button,textarea")].filter(n=>!n.disabled&&n.offsetParent),t=document.activeElement;e.length&&(i.shiftKey&&(t===e[0]||t===we("sheet"))?(i.preventDefault(),e.at(-1).focus()):!i.shiftKey&&t===e.at(-1)&&(i.preventDefault(),e[0].focus()))}we("close").onclick=kc;we("modal").addEventListener("pointerdown",i=>{i.target===we("modal")&&kc()});var T_=i=>(i.kind==="doc"?`<p class="muted">${Xt(i.sub)}</p><article class="paper ${i.style==="hand"?"hand":"typed"}">${i.html}</article>`:`<div class="seen">${i.html}</div>`)+'<div class="row note"><button id="jot">Add to notepad</button><span class="muted">Select a line first to copy just that line.</span></div>';function Pu(i,e,t){let n=Hr.find(r=>r.id===i),s=t||!qi(i);qi(i)||(vt.read[i]=!0,Wn(),we("dot").hidden=!1),t||Fn.paper(),dp(),Gr(),$i(n.title,T_(n)),Ni=()=>Pu(i,e,s),we("jot").onpointerdown=r=>r.preventDefault(),we("jot").onclick=()=>D_(n),e?(we("close").textContent="Back",Di=e):s&&(Di=()=>{Br=null,li.focus({preventScroll:!0}),xs=null,we("prompt").hidden=!0;let r=xt.drops[n.drop-1];!Nc(r)&&Fc(r.n).every(o=>qi(o.id))&&Vr(r.final?"That is everything. Time to name the killer.":"You have every clue in this drop. Time to answer.")})}var A_=[["evidence","Evidence"],["suspects","Suspects"],["notes","Notepad"]],R_=[[0,"Unsure"],[1,"Suspect"],[2,"Cleared"]];function zr(i=Oe.tab,e=null){Oe.tab=i,i==="evidence"&&(we("dot").hidden=!0),i==="notes"&&!we("pad").hidden&&oa(),$i("Case file",`<div class="tabs" role="tablist">${A_.map(([n,s])=>`<button role="tab" data-tab="${n}" aria-selected="${i===n}">${s}</button>`).join("")}</div>${i==="evidence"?C_():i==="suspects"?I_():'<label class="f" for="fileNotes">Your notes</label><textarea id="fileNotes" class="lined" spellcheck="false" placeholder="Times, names, anything that does not fit"></textarea><p class="muted">The same page as the notepad in your hand, and the Notebook in the text version. It saves in this browser.</p>'}`),we("mBoard").hidden=we("mPad").hidden=!0,Ni=()=>zr(i,e),e&&(we("close").textContent="Back",Di=e),En.querySelectorAll("[data-tab]").forEach(n=>n.onclick=()=>{zr(n.dataset.tab,e),En.querySelector("[aria-selected=true]").focus()}),En.querySelectorAll("[data-ev]").forEach(n=>n.onclick=()=>Pu(n.dataset.ev,()=>zr("evidence",e)));let t=we("fileNotes");t&&(t.value=vt.notes,t.oninput=()=>{vt.notes=Gn.value=t.value,Dc(),zc()}),i==="suspects"&&P_()}function C_(){let i=t=>Fc(t).filter(n=>qi(n.id)),e=xt.drops.filter(t=>i(t.n).length);return e.length?e.map(t=>`<h3 class="sec">Drop ${t.n}: ${Xt(t.title)}</h3><div class="list">${i(t.n).map(n=>n.kind==="doc"?`<button data-ev="${Xt(n.id)}">${Xt(n.title)}<small>${Xt(n.sub)}</small></button>`:`<div class="obs"><b>${Xt(n.title)}</b><small>${Xt(np(n.html))}</small></div>`).join("")}</div>${vt.solved[t.n]?`<p class="muted">Solved: ${Xt(vt.solved[t.n])}</p>`:""}`).join(""):"<p>Nothing yet. Papers and objects marked with a gold diamond are worth a look.</p>"}function Lu(){if(En.querySelector(".tabs")?Oe.mode==="modal":!1)return En.querySelector("[data-tab=suspects]").click();zr("suspects",Oe.mode==="modal"?Ni:null)}function I_(){let i=xt.drops.at(-1);return`<div class="cork">${xt.suspects.map(e=>{let t=(vt.sus[e.id]||{}).mark||0;return`<article class="card" data-s="${Xt(e.id)}" data-mark="${t}"><div class="who"><div class="ini" aria-hidden="true">${Xt(e.init)}</div><div><h3>${Xt(e.name)}</h3><small>${Xt(e.role)}</small></div></div><p>${Xt(e.bio)}</p><div class="marks" role="group" aria-label="Your view of ${Xt(e.name)}">${R_.map(([n,s])=>`<button type="button" data-m="${n}" aria-pressed="${t===n}">${s}</button>`).join("")}</div><input type="text" aria-label="Note about ${Xt(e.name)}" placeholder="Pin a note"></article>`}).join("")}</div>${qs()?"":i.final&&Uc(i)?'<button id="toAccuse" class="red">Make the accusation</button>':`<p class="muted">You can make your accusation here once you reach drop ${i.n}.</p>`}`}function P_(){En.querySelectorAll(".card").forEach(e=>{let t=e.dataset.s,n=e.querySelector("input"),s=r=>{vt.sus[t]={...vt.sus[t]||{},...r},Dc()};n.value=(vt.sus[t]||{}).note||"",n.oninput=()=>s({note:n.value}),e.querySelectorAll("[data-m]").forEach(r=>r.onclick=()=>{let o=+r.dataset.m;s({mark:o}),Fn.click(),At.setMarks(ip()),e.dataset.mark=o,e.querySelectorAll("[data-m]").forEach(a=>a.setAttribute("aria-pressed",+a.dataset.m===o))})});let i=we("toAccuse");i&&(i.onclick=()=>{Di=null,Pc()})}var ai=new mn,pp,ta;function L_(){let i=document.createElement("canvas");i.width=384,i.height=512,pp=i.getContext("2d"),ta=new Ps(i),ta.colorSpace=vn,ta.anisotropy=8;let e=(s,r,o,a,l,c)=>{let d=new St(s,new en({depthTest:!1,depthWrite:!1,transparent:!0,fog:!1,...r}));return d.position.set(o,a,l),d.renderOrder=c,ai.add(d),d};e(new on(.136,.184),{color:2823954},.003,-.003,-.004,50),e(new on(.128,.171),{map:ta,color:13222062},0,-.003,0,51);for(let s=0;s<11;s++)e(new Cn(.0052,.0011,5,12),{color:10263189},-.055+s*.011,.085,.002,52).rotation.y=1.1;let t=e(new Zt(.0034,.0034,.12,10),{color:8199448},.058,-.005,.008,53);t.rotation.z=-.32;let n=e(new Ai(.0034,.013,10),{color:12160067},.0371,-.0683,.008,53);n.rotation.z=Math.PI-.32,ai.rotation.set(-.32,-.2,-.07),ai.visible=!1,ln.add(ai),zc()}function zc(){let i=pp;i.fillStyle="#f0e8d2",i.fillRect(0,0,384,512),i.strokeStyle="rgba(60,90,130,.35)",i.lineWidth=2;for(let t=112;t<512;t+=38)i.beginPath(),i.moveTo(0,t),i.lineTo(384,t),i.stroke();i.strokeStyle="rgba(190,50,40,.5)",i.beginPath(),i.moveTo(44,0),i.lineTo(44,512),i.stroke(),i.fillStyle="#2a2420",i.font="700 38px Oswald",i.fillText("Notepad",56,66),i.font="700 32px Caveat",i.fillStyle="#23324f";let e=[];for(let t of vt.notes.slice(-600).split(`
`)){let n="";for(let s of t.split(" "))n&&i.measureText(n+" "+s).width>312?(e.push(n),n=s):n=n?n+" "+s:s;e.push(n)}for(;e.length&&!e.at(-1);)e.pop();(e.length?e.slice(-10):["Nothing written yet"]).forEach((t,n)=>i.fillText(t,56,142+n*38,318)),ta.needsUpdate=!0}var Gn=we("notes");Gn.oninput=()=>{vt.notes=Gn.value,Dc(),zc()};function Du(i=!0){Oe.mode!=="title"&&(Iu(),we("pad").hidden=!1,ai.visible=!1,document.body.classList.add("padOpen"),we("sheet").setAttribute("aria-modal","false"),we("padBtn").setAttribute("aria-pressed",!0),Fn.paper(),i&&(Gn.focus({preventScroll:!0}),Gn.setSelectionRange(Gn.value.length,Gn.value.length),Gn.scrollTop=Gn.scrollHeight))}function oa(){we("pad").hidden=!0,ai.visible=!0,document.body.classList.remove("padOpen"),we("sheet").setAttribute("aria-modal","true"),we("padBtn").setAttribute("aria-pressed",!1),(Oe.mode==="modal"?we("sheet"):li).focus({preventScroll:!0})}var mp=()=>Oe.mode==="modal"&&En.querySelector(".tabs")?(Oe.tab==="notes"||En.querySelector("[data-tab=notes]").click(),we("fileNotes").focus()):we("pad").hidden?Du():oa();document.addEventListener("selectionchange",()=>{let i=getSelection();i.rangeCount&&!i.isCollapsed&&En.contains(i.anchorNode)&&En.contains(i.focusNode)?kr=i.toString().replace(/\s+/g," ").trim():document.activeElement!==Gn&&!we("jot")?.matches(":active")&&(kr="")});function D_(i){let e=kr?`${i.title}: \u201C${kr}\u201D`:i.kind==="scene"?`${i.title}: ${np(i.html)}`:`${i.title}: `;vt.notes=Gn.value=(vt.notes.trimEnd()?vt.notes.trimEnd()+`
`:"")+e,kr="",getSelection().removeAllRanges(),Dc(),zc(),Du(!Lc),Gn.scrollTop=Gn.scrollHeight}we("padBtn").onclick=we("mPad").onclick=mp;we("padClose").onclick=oa;we("boardBtn").onclick=we("mBoard").onclick=Lu;function gp(i,e=[]){let t=Math.min(vt.hints[i]||0,e.length);return`<div class="hints">${t?`<ol>${e.slice(0,t).map(n=>`<li>${Xt(n)}</li>`).join("")}</ol>`:""}${t<e.length?`<button type="button" id="hint">Show ${t?"another":"a"} hint (${e.length-t} left)</button>`:e.length?'<p class="muted">No hints left.</p>':""}</div>`}var xp=i=>{vt.hints[i]=(vt.hints[i]||0)+1,Wn()},_p=i=>{vt.misses[i]=(vt.misses[i]||0)+1,Wn(),Fn.bad()},yp="The case server did not answer. Try again in a moment.";function Nu(){Wn(),$i("This case has closed","<p>It is no longer open to play, so answers are not being taken any more.</p>"),we("mBoard").hidden=we("mPad").hidden=!0,we("close").textContent="All cases",we("close").focus(),Ni=Nu,Di=fs.home}function ra(i=Cu(),e="",t=""){if(!i)return qs()?Uu():null;if(i.final)return Pc();if(Nc(i))return;let n=i.objective;$i(`Drop ${i.n}: ${i.title}`,`<form class="form" autocomplete="off"><label class="f" for="ans">${Xt(n.prompt)}</label><input type="text" id="ans" placeholder="${Xt(n.placeholder)}" ${n.numeric?'inputmode="numeric"':""} autocapitalize="off" spellcheck="false"><div class="row"><button class="red">Check answer</button></div><p class="err" id="err" role="alert"></p></form>${gp("o"+i.n,n.hints)}`,"#ans");let s=we("ans");s.value=e,Ni=()=>ra(i,s.value),we("err").textContent=t,s.onkeydown=l=>l.stopPropagation(),s.addEventListener("keydown",l=>{l.key==="Escape"&&kc(),l.key==="Tab"&&Au(l)});let r=we("hint");r&&(r.onclick=()=>{xp("o"+i.n),ra(i,s.value)});let o=En.querySelector("form"),a=o.querySelector("button");o.onsubmit=async l=>{if(l.preventDefault(),!/[a-z0-9]/i.test(s.value)){we("err").textContent="Type an answer first.";return}if(a.disabled)return;a.disabled=!0;let c;try{c=await du({caseId:xt.id,n:i.n,answer:s.value})}catch(d){if(d.closed)return Nu();o.isConnected&&(a.disabled=!1,we("err").textContent=yp);return}if(c.correct)return vt.solved[i.n]=s.value.toUpperCase().trim(),vt.debrief[i.n]=c.debrief||"",Wn(),N_(i);_p("o"+i.n),o.isConnected&&(a.disabled=!1,we("err").textContent="That does not match the evidence. Check it again, or use a hint.",s.select())}}function N_(i){let e=xt.drops[i.n],t=vt.debrief[i.n];Gr(),Fn.click(),Di=null,$i(`Drop ${i.n} solved`,`${t?`<p>${Xt(t)}</p>`:""}<p><b>${e.open?`The door to ${Xt(Ru(e))} is opening.`:`The next door opens ${Pr(e.release)}, in ${Sc(e.release)}.`}</b></p>`),we("mBoard").hidden=we("mPad").hidden=!0,we("close").textContent="Continue",we("close").focus(),Di=()=>{Br=null,li.focus({preventScroll:!0}),e.open&&(Fn.unlock(),sp(e),Vr(`${e.blurb||"New evidence is waiting."}`,5e3))}}function Pc(i={},e=""){let t=xt.drops.at(-1),n=t.accusation,s=Fc(t.n).filter(d=>!qi(d.id)).length,r=(d,p,h)=>`<fieldset><legend>${p}</legend>${h.map(([g,_])=>`<label class="opt"><input type="radio" name="${d}" value="${Xt(g)}" ${i[d]===g?"checked":""}>${Xt(_)}</label>`).join("")}</fieldset>`;$i("Name the killer",`${s?`<p>There ${s===1?"is 1 clue":`are ${s} clues`} in ${Xt(Ru(t))} you have not looked at. You can still accuse now.</p>`:""}<form>${r("k","Who did it?",xt.suspects.map(d=>[d.id,d.name]))}${r("m","Why?",n.motives.map(d=>[d.id,d.t]))}${r("w","With what?",n.weapons.map(d=>[d.id,d.t]))}<button class="red">Make the accusation</button><p class="err" id="err" role="alert"></p></form>${gp("acc",n.hints)}`),we("err").textContent=e;let o=En.querySelector("form"),a=o.querySelector("button"),l=()=>Object.fromEntries(new FormData(o));Ni=()=>Pc(l());let c=we("hint");c&&(c.onclick=()=>{xp("acc");let d=En.scrollTop;Pc(l()),En.scrollTop=d+60}),o.onsubmit=async d=>{d.preventDefault();let p=l();if(!p.k||!p.m||!p.w){we("err").textContent="Choose a person, a motive and a weapon.";return}if(a.disabled)return;a.disabled=!0;let h;try{h=await du({caseId:xt.id,accuse:p,result:pu(vt)})}catch(g){if(g.closed)return Nu();o.isConnected&&(a.disabled=!1,we("err").textContent=yp);return}if(h.correct)return vt.accusation={...p,correct:!0,at:Date.now()},vt.solutionHtml=fu(h.solution||""),h.recorded&&sa&&(vt.recorded=sa.id),h.badge&&(na=h.badge),Wn(),Gr(),Fn.win(),Uu();_p("acc"),o.isConnected&&(a.disabled=!1,we("err").textContent=h.right?`The case does not hold. ${h.right} of the 3 parts ${h.right===1?"stands":"stand"} up.`:"The case does not hold. None of it stands up.")}}function Uu(){let i=pu(vt),e=Hr.filter(t=>qi(t.id)).length;Di=null,$i("Case closed",`<p class="rank">${i.rank}: ${i.score}/100</p>${na?`<div class="won${sa?"":" locked"}"><img src="${Xt(na.image)}" alt=""><div><b>${Xt(na.name)}</b><p>${sa?'Badge earned. It is on <a href="/profile">your profile</a>.':'Log in with Discord to put this badge on your profile. <a href="/api/auth/login?next=/deaddrop/">Log in</a>'}</p></div></div>`:""}<div class="seen">${vt.solutionHtml||""}</div><dl><dt>Clues found</dt><dd>${e} of ${Hr.length}</dd><dt>Hints used</dt><dd>${i.hints}</dd><dt>Wrong answers</dt><dd>${i.misses}</dd></dl><div class="row"><button id="share" class="red">Copy result for Discord</button><button id="home">All cases</button></div>`),we("pad").hidden||oa(),we("mBoard").hidden=we("mPad").hidden=!0,we("close").textContent="Keep looking around",Ni=Uu,we("home").onclick=fs.home,we("share").onclick=()=>(navigator.clipboard?navigator.clipboard.writeText(`\u{1F50E} DEAD DROP 3D \u2014 ${xt.number}: ${xt.title}
Case closed \u2705 | ${i.rank} (${i.score}/100)
${i.hints} hints \xB7 ${i.misses} wrong answers
${location.origin}/deaddrop/`):Promise.reject()).then(()=>{we("share").textContent="Copied"}).catch(()=>{we("share").textContent="Could not copy on this device"})}function vp(){$i("Menu",`<div class="row menu"><button id="toText">Switch to the text version</button><button id="toHome">All cases</button><button id="muteBtn"></button></div><p class="muted">Your progress is the same in both versions.</p><h3 class="sec">Controls</h3><dl>${(Lc?[["Walk","Left thumb on the circle"],["Look","Drag anywhere else"],["Inspect","Tap an object or the prompt"],["Notepad","Tap it in your hand, or use the button"]]:[["Walk","W A S D, or up and down arrows"],["Look","Drag, or left and right arrows"],["Inspect","E or click"],["Hurry","Hold Shift"],["Answer","Q"],["Notepad","N, or click it in your hand"],["Suspect board","B"],["Case file","C"],["Torch","F"]]).map(([n,s])=>`<dt>${n}</dt><dd>${s}</dd>`).join("")}</dl><p>Gold diamonds mark clues you have not looked at. Solve each drop to open the next door.</p>`),Ni=vp;let e=we("muteBtn"),t=()=>{e.setAttribute("aria-pressed",!Oe.muted),e.textContent=Oe.muted?"Sound is off":"Sound is on"};t(),e.onclick=()=>{Oe.muted=!Oe.muted,Fn.mute(Oe.muted),t()},we("toText").onclick=()=>{Wn(),fs.text(xt.id)},we("toHome").onclick=()=>{Wn(),fs.home()}}we("answerBtn").onclick=()=>ra();we("fileBtn").onclick=()=>zr(Oe.tab);we("helpBtn").onclick=vp;we("torchBtn").onclick=fp;we("prompt").onclick=()=>Bc(xs);we("textBtn").onclick=()=>fs.text(xt?.id||ia.get("case"));we("start").onclick=()=>{Fn.start(At.quiet??At.snow),we("title").hidden=!0,we("hud").hidden=!1,Oe.mode="play",ai.visible=!0,vt.seen[1]=!0,Wn(),Oc(),Gr(),li.focus({preventScroll:!0}),qs()||Vr("Look for the gold diamonds. Each one is evidence.",5e3)};var Cc=!1;ap&&(window.advanceTime=i=>{Cc=!0;for(let e=0;e<Math.max(1,Math.round(i/(1e3/60)));e++)rp(1/60);Ic()},window.__t={st:Oe,held:ai,get s(){return vt},get CASE(){return xt},get camera(){return ln},get W(){return At},get target(){return xs},use:Bc,place:Oc,aim(){xs=null,cp()},render:Ic,freeze(){Cc=!0},realtime(){Cc=!1}});v_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
