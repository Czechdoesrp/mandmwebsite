var Vu=0,Vh=1,Hu=2;var bs=1,Gu=2,Er=3,Mi=0,$t=1,vt=2,li=0,fs=1,ys=2,Hh=3,Gh=4,Wu=5;var zi=100,Xu=101,qu=102,Yu=103,$u=104,Zu=200,Ju=201,Ku=202,ju=203,Ga=204,Wa=205,Qu=206,ef=207,tf=208,nf=209,sf=210,rf=211,of=212,af=213,lf=214,Xa=0,qa=1,Ya=2,ds=3,$a=4,Za=5,Ja=6,Ka=7,Cl=0,cf=1,hf=2,jn=0,Wh=1,Xh=2,qh=3,Fo=4,Yh=5,$h=6,Zh=7;var Jh=300,$i=301,vs=302,Il=303,Pl=304,Oo=306,Vi=1e3,ri=1001,ja=1002,on=1003,uf=1004;var ko=1005;var Kt=1006,Dl=1007;var Zi=1008;var wn=1009,Kh=1010,jh=1011,Ar=1012,Ll=1013,Qn=1014,zn=1015,ci=1016,Ul=1017,Nl=1018,Rr=1020,Qh=35902,e0=35899,t0=1021,n0=1022,Vn=1023,ai=1026,Ji=1027,Fl=1028,Ol=1029,Ms=1030,kl=1031;var Bl=1033,Bo=33776,zo=33777,Vo=33778,Ho=33779,zl=35840,Vl=35841,Hl=35842,Gl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37488,$l=37489,Zl=37490,Jl=37491,Kl=37808,jl=37809,Ql=37810,ec=37811,tc=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,uc=36492,fc=36494,dc=36495,pc=36283,mc=36284,gc=36285,xc=36286;var no=2300,Qa=2301,Ha=2302,Rh=2303,Ch=2400,Ih=2401,Ph=2402;var ff=3200;var _c=0,df=1,Ai="",Xt="srgb",ps="srgb-linear",io="linear",gt="srgb";var us=7680;var Dh=519,pf=512,mf=513,gf=514,bc=515,xf=516,_f=517,yc=518,bf=519,el=35044;var i0="300 es",Jn=2e3,or=2001;function gp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=so("canvas");return i.style.display="block",i}var lu={},ar=null;function ro(...i){let e="THREE."+i.shift();ar?ar("log",e,...i):console.log(e,...i)}function vf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=vf(i);let e="THREE."+i.shift();if(ar)ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=vf(i);let e="THREE."+i.shift();if(ar)ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function oo(...i){let e=i.join(" ");e in lu||(lu[e]=!0,tt(...i))}function Mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sf={[Xa]:qa,[Ya]:Ja,[$a]:Ka,[ds]:Za,[qa]:Xa,[Ja]:Ya,[Ka]:$a,[Za]:ds},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qc=Math.PI/180,ao=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function _p(i,e){return(i%e+e)%e}function eh(i,e,t){return(1-t)*i+t*e}function si(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],m=r[o+1],x=r[o+2],E=r[o+3];if(f!==E||c!==d||l!==m||h!==x){let g=c*d+l*m+h*x+f*E;g<0&&(d=-d,m=-m,x=-x,E=-E,g=-g);let p=1-a;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);p=Math.sin(p*v)/w,a=Math.sin(a*v)/w,c=c*p+d*a,l=l*p+m*a,h=h*p+x*a,f=f*p+E*a}else{c=c*p+d*a,l=l*p+m*a,h=h*p+x*a,f=f*p+E*a;let v=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=v,l*=v,h*=v,f*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return e[t]=a*x+h*f+c*m-l*d,e[t+1]=c*x+h*d+l*f-a*m,e[t+2]=l*x+h*m+a*d-c*f,e[t+3]=h*x-a*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f-d*m*x;break;case"YXZ":this._x=d*h*f+l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f+d*m*x;break;case"ZXY":this._x=d*h*f-l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f-d*m*x;break;case"ZYX":this._x=d*h*f-l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f+d*m*x;break;case"YZX":this._x=d*h*f+l*m*x,this._y=l*m*f+d*h*x,this._z=l*h*x-d*m*f,this._w=l*h*f-d*m*x;break;case"XZY":this._x=d*h*f-l*m*x,this._y=l*m*f-d*h*x,this._z=l*h*x+d*m*f,this._w=l*h*f+d*m*x;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new B,cu=new Lt,at=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],m=n[5],x=n[8],E=s[0],g=s[3],p=s[6],v=s[1],w=s[4],M=s[7],_=s[2],S=s[5],C=s[8];return r[0]=o*E+a*v+c*_,r[3]=o*g+a*w+c*S,r[6]=o*p+a*M+c*C,r[1]=l*E+h*v+f*_,r[4]=l*g+h*w+f*S,r[7]=l*p+h*M+f*C,r[2]=d*E+m*v+x*_,r[5]=d*g+m*w+x*S,r[8]=d*p+m*M+x*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*r,m=l*r-o*c,x=t*f+n*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=f*E,e[1]=(s*l-h*n)*E,e[2]=(a*n-s*o)*E,e[3]=d*E,e[4]=(h*t-s*c)*E,e[5]=(s*r-a*t)*E,e[6]=m*E,e[7]=(n*c-l*t)*E,e[8]=(o*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nh.makeScale(e,t)),this}rotate(e){return this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new at,hu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:e,whitePoint:n,transfer:io,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var pt=bp();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hs,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hs===void 0&&(Hs=so("canvas")),Hs.width=e.width,Hs.height=e.height;let s=Hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=vi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yp=0,lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ih(s[o].image)):r.push(ih(s[o]))}else r=ih(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var vp=0,sh=new B,Mn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=Kt,o=Zi,a=Vn,c=wn,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=yi(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vi:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vi:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Jh;Mn.DEFAULT_ANISOTROPY=1;var Ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],x=c[9],E=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-E)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+E)<.1&&Math.abs(x+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,M=(m+1)/2,_=(p+1)/2,S=(h+d)/4,C=(f+E)/4,y=(x+g)/4;return w>M&&w>_?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=C/n):M>_?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=y/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=C/r,s=y/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-x)*(g-x)+(f-E)*(f-E)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-x)/v,this.y=(f-E)/v,this.z=(d-h)/v,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Mn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lo=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var it=class i{constructor(e,t,n,s,r,o,a,c,l,h,f,d,m,x,E,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,f,d,m,x,E,g)}set(e,t,n,s,r,o,a,c,l,h,f,d,m,x,E,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=m,p[7]=x,p[11]=E,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,m=o*f,x=a*h,E=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+x*l,t[5]=d-E*l,t[9]=-a*c,t[2]=E-d*l,t[6]=x+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,m=c*f,x=l*h,E=l*f;t[0]=d+E*a,t[4]=x*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-x,t[6]=E+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,m=c*f,x=l*h,E=l*f;t[0]=d-E*a,t[4]=-o*f,t[8]=x+m*a,t[1]=m+x*a,t[5]=o*h,t[9]=E-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,m=o*f,x=a*h,E=a*f;t[0]=c*h,t[4]=x*l-m,t[8]=d*l+E,t[1]=c*f,t[5]=E*l+d,t[9]=m*l-x,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,x=a*c,E=a*l;t[0]=c*h,t[4]=E-d*f,t[8]=x*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*f+x,t[10]=d-E*f}else if(e.order==="XZY"){let d=o*c,m=o*l,x=a*c,E=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+E,t[5]=o*h,t[9]=m*f-x,t[2]=x*f-m,t[6]=a*h,t[10]=E*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Mp,e,Sp)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Ui.crossVectors(n,Pn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Ui.crossVectors(n,Pn)),Ui.normalize(),da.crossVectors(Pn,Ui),s[0]=Ui.x,s[4]=da.x,s[8]=Pn.x,s[1]=Ui.y,s[5]=da.y,s[9]=Pn.y,s[2]=Ui.z,s[6]=da.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],m=n[13],x=n[2],E=n[6],g=n[10],p=n[14],v=n[3],w=n[7],M=n[11],_=n[15],S=s[0],C=s[4],y=s[8],R=s[12],F=s[1],N=s[5],J=s[9],ee=s[13],j=s[2],L=s[6],z=s[10],u=s[14],b=s[3],A=s[7],V=s[11],Q=s[15];return r[0]=o*S+a*F+c*j+l*b,r[4]=o*C+a*N+c*L+l*A,r[8]=o*y+a*J+c*z+l*V,r[12]=o*R+a*ee+c*u+l*Q,r[1]=h*S+f*F+d*j+m*b,r[5]=h*C+f*N+d*L+m*A,r[9]=h*y+f*J+d*z+m*V,r[13]=h*R+f*ee+d*u+m*Q,r[2]=x*S+E*F+g*j+p*b,r[6]=x*C+E*N+g*L+p*A,r[10]=x*y+E*J+g*z+p*V,r[14]=x*R+E*ee+g*u+p*Q,r[3]=v*S+w*F+M*j+_*b,r[7]=v*C+w*N+M*L+_*A,r[11]=v*y+w*J+M*z+_*V,r[15]=v*R+w*ee+M*u+_*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],m=e[14],x=e[3],E=e[7],g=e[11],p=e[15],v=c*m-l*d,w=a*m-l*f,M=a*d-c*f,_=o*m-l*h,S=o*d-c*h,C=o*f-a*h;return t*(E*v-g*w+p*M)-n*(x*v-g*_+p*S)+s*(x*w-E*_+p*C)-r*(x*M-E*S+g*C)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],m=e[11],x=e[12],E=e[13],g=e[14],p=e[15],v=t*a-n*o,w=t*c-s*o,M=t*l-r*o,_=n*c-s*a,S=n*l-r*a,C=s*l-r*c,y=h*E-f*x,R=h*g-d*x,F=h*p-m*x,N=f*g-d*E,J=f*p-m*E,ee=d*p-m*g,j=v*ee-w*J+M*N+_*F-S*R+C*y;if(j===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/j;return e[0]=(a*ee-c*J+l*N)*L,e[1]=(s*J-n*ee-r*N)*L,e[2]=(E*C-g*S+p*_)*L,e[3]=(d*S-f*C-m*_)*L,e[4]=(c*F-o*ee-l*R)*L,e[5]=(t*ee-s*F+r*R)*L,e[6]=(g*M-x*C-p*w)*L,e[7]=(h*C-d*M+m*w)*L,e[8]=(o*J-a*F+l*y)*L,e[9]=(n*F-t*J-r*y)*L,e[10]=(x*S-E*M+p*v)*L,e[11]=(f*M-h*S-m*v)*L,e[12]=(a*R-o*N-c*y)*L,e[13]=(t*N-n*R+s*y)*L,e[14]=(E*w-x*_-g*v)*L,e[15]=(h*_-f*w+d*v)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,f=a+a,d=r*l,m=r*h,x=r*f,E=o*h,g=o*f,p=a*f,v=c*l,w=c*h,M=c*f,_=n.x,S=n.y,C=n.z;return s[0]=(1-(E+p))*_,s[1]=(m+M)*_,s[2]=(x-w)*_,s[3]=0,s[4]=(m-M)*S,s[5]=(1-(d+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(x+w)*C,s[9]=(g-v)*C,s[10]=(1-(d+E))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),c=Gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Yn.copy(this);let l=1/o,h=1/a,f=1/c;return Yn.elements[0]*=l,Yn.elements[1]*=l,Yn.elements[2]*=l,Yn.elements[4]*=h,Yn.elements[5]*=h,Yn.elements[6]*=h,Yn.elements[8]*=f,Yn.elements[9]*=f,Yn.elements[10]*=f,t.setFromRotationMatrix(Yn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),x,E;if(c)x=r/(o-r),E=o*r/(o-r);else if(a===Jn)x=-(o+r)/(o-r),E=-2*o*r/(o-r);else if(a===or)x=-o/(o-r),E=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=E,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),m=-(n+s)/(n-s),x,E;if(c)x=1/(o-r),E=o/(o-r);else if(a===Jn)x=-2/(o-r),E=-(o+r)/(o-r);else if(a===or)x=-1/(o-r),E=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=E,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new B,Yn=new it,Mp=new B(0,0,0),Sp=new B(1,1,1),Ui=new B,da=new B,Pn=new B,fu=new it,du=new Lt,Vt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wp=0,pu=new B,Ws=new Lt,pi=new it,pa=new B,Gr=new B,Tp=new B,Ep=new Lt,mu=new B(1,0,0),gu=new B(0,1,0),xu=new B(0,0,1),_u={type:"added"},Ap={type:"removed"},Xs={type:"childadded",child:null},rh={type:"childremoved",child:null},Ot=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new Vt,n=new Lt,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new at}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pa.copy(e):pa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Gr,pa,this.up):pi.lookAt(pa,Gr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(pi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_u),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ap),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_u),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Ep,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new B(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yt=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let E of e.hand.values()){let g=t.getJointPose(E,n),p=this._getHandJoint(l,E);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&d>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ma={h:0,s:0,l:0};function oh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=_p(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=oh(o,r,e+1/3),this.g=oh(o,r,e),this.b=oh(o,r,e-1/3)}return pt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=wf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return pt.workingToColorSpace(mn.copy(this),e),Math.round(ut(mn.r*255,0,255))*65536+Math.round(ut(mn.g*255,0,255))*256+Math.round(ut(mn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Xt){pt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ma);let n=eh(Ni.h,ma.h,t),s=eh(Ni.s,ma.s,t),r=eh(Ni.l,ma.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ke;Ke.NAMES=wf;var co=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var kn=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new B,mi=new B,ah=new B,gi=new B,qs=new B,Ys=new B,bu=new B,lh=new B,ch=new B,hh=new B,uh=new Ut,fh=new Ut,dh=new Ut,bi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),mi.subVectors(n,t),ah.subVectors(e,t);let o=$n.dot($n),a=$n.dot(mi),c=$n.dot(ah),l=mi.dot(mi),h=mi.dot(ah),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-m-x,x,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return uh.setScalar(0),fh.setScalar(0),dh.setScalar(0),uh.fromBufferAttribute(e,t),fh.fromBufferAttribute(e,n),dh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uh,r.x),o.addScaledVector(fh,r.y),o.addScaledVector(dh,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),mi.subVectors(e,t),$n.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),$n.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;qs.subVectors(s,n),Ys.subVectors(r,n),lh.subVectors(e,n);let c=qs.dot(lh),l=Ys.dot(lh);if(c<=0&&l<=0)return t.copy(n);ch.subVectors(e,s);let h=qs.dot(ch),f=Ys.dot(ch);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(qs,o);hh.subVectors(e,r);let m=qs.dot(hh),x=Ys.dot(hh);if(x>=0&&m<=x)return t.copy(r);let E=m*l-c*x;if(E<=0&&l>=0&&x<=0)return a=l/(l-x),t.copy(n).addScaledVector(Ys,a);let g=h*x-m*f;if(g<=0&&f-h>=0&&m-x>=0)return bu.subVectors(r,s),a=(f-h)/(f-h+(m-x)),t.copy(s).addScaledVector(bu,a);let p=1/(g+E+d);return o=E*p,a=d*p,t.copy(n).addScaledVector(qs,o).addScaledVector(Ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Sn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),xa.subVectors(this.max,Wr),$s.subVectors(e.a,Wr),Zs.subVectors(e.b,Wr),Js.subVectors(e.c,Wr),Fi.subVectors(Zs,$s),Oi.subVectors(Js,Zs),as.subVectors($s,Js);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-as.z,as.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,as.z,0,-as.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-as.y,as.x,0];return!ph(t,$s,Zs,Js,xa)||(t=[1,0,0,0,1,0,0,0,1],!ph(t,$s,Zs,Js,xa))?!1:(_a.crossVectors(Fi,Oi),t=[_a.x,_a.y,_a.z],ph(t,$s,Zs,Js,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new B,new B,new B,new B,new B,new B,new B,new B],Zn=new B,ga=new Sn,$s=new B,Zs=new B,Js=new B,Fi=new B,Oi=new B,as=new B,Wr=new B,xa=new B,_a=new B,ls=new B;function ph(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=e.dot(ls),l=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Wt=new B,ba=new Re,Cp=0,It=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=si(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=si(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=si(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=si(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}};var ho=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var uo=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ip=new Sn,Xr=new B,mh=new B,wi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ip.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);let t=Xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(mh)),this.expandByPoint(Xr.copy(e.center).sub(mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pp=0,On=new it,gh=new Ot,Ks=new B,Dn=new Sn,qr=new Sn,rn=new B,xt=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gp(e)?uo:ho)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Dn.min,qr.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,qr.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(qr.min),Dn.expandByPoint(qr.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(Ks.fromBufferAttribute(e,l),rn.add(Ks)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let y=0;y<n.count;y++)a[y]=new B,c[y]=new B;let l=new B,h=new B,f=new B,d=new Re,m=new Re,x=new Re,E=new B,g=new B;function p(y,R,F){l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,F),d.fromBufferAttribute(r,y),m.fromBufferAttribute(r,R),x.fromBufferAttribute(r,F),h.sub(l),f.sub(l),m.sub(d),x.sub(d);let N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(E.copy(h).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(N),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(N),a[y].add(E),a[R].add(E),a[F].add(E),c[y].add(g),c[R].add(g),c[F].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let y=0,R=v.length;y<R;++y){let F=v[y],N=F.start,J=F.count;for(let ee=N,j=N+J;ee<j;ee+=3)p(e.getX(ee+0),e.getX(ee+1),e.getX(ee+2))}let w=new B,M=new B,_=new B,S=new B;function C(y){_.fromBufferAttribute(s,y),S.copy(_);let R=a[y];w.copy(R),w.sub(_.multiplyScalar(_.dot(R))).normalize(),M.crossVectors(S,R);let N=M.dot(c[y])<0?-1:1;o.setXYZW(y,w.x,w.y,w.z,N)}for(let y=0,R=v.length;y<R;++y){let F=v[y],N=F.start,J=F.count;for(let ee=N,j=N+J;ee<j;ee+=3)C(e.getX(ee+0)),C(e.getX(ee+1)),C(e.getX(ee+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,f=new B;if(e)for(let d=0,m=e.count;d<m;d+=3){let x=e.getX(d+0),E=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,E),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,E),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(E,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),m=0,x=0;for(let E=0,g=c.length;E<g;E++){a.isInterleavedBufferAttribute?m=c[E]*a.data.stride+a.offset:m=c[E]*h;for(let p=0;p<h;p++)d[x++]=l[m++]}return new It(d,h,f)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=e(d,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new B,ur=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=si(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=si(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=si(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=si(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=si(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),s=wt(s,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ro("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ro("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Dp=0,Kn=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=fs,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ga,this.blendDst=Wa,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ga&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ti=class extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,Yr=new B,Qs=new B,er=new B,tr=new Re,$r=new Re,Tf=new it,ya=new B,Zr=new B,va=new B,yu=new Re,xh=new Re,vu=new Re,Bn=class extends Ot{constructor(e=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fo(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new ur(n,3,0,!1)),js.setAttribute("uv",new ur(n,2,3,!1))}this.geometry=js,this.material=e,this.center=new Re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qs.setFromMatrixScale(this.matrixWorld),Tf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qs.multiplyScalar(-er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ma(ya.set(-.5,-.5,0),er,o,Qs,s,r),Ma(Zr.set(.5,-.5,0),er,o,Qs,s,r),Ma(va.set(.5,.5,0),er,o,Qs,s,r),yu.set(0,0),xh.set(1,0),vu.set(1,1);let a=e.ray.intersectTriangle(ya,Zr,va,!1,Yr);if(a===null&&(Ma(Zr.set(-.5,.5,0),er,o,Qs,s,r),xh.set(0,1),a=e.ray.intersectTriangle(ya,va,Zr,!1,Yr),a===null))return;let c=e.ray.origin.distanceTo(Yr);c<e.near||c>e.far||t.push({distance:c,point:Yr.clone(),uv:bi.getInterpolation(Yr,ya,Zr,va,yu,xh,vu,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ma(i,e,t,n,s,r){tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?($r.x=r*tr.x-s*tr.y,$r.y=s*tr.x+r*tr.y):$r.copy(tr),i.copy(e),i.x+=$r.x,i.y+=$r.y,i.applyMatrix4(Tf)}var _i=new B,_h=new B,Sa=new B,ki=new B,bh=new B,wa=new B,yh=new B,fr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_h.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(_h);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sa),a=ki.dot(this.direction),c=-ki.dot(Sa),l=ki.lengthSq(),h=Math.abs(1-o*o),f,d,m,x;if(h>0)if(f=o*c-a,d=o*a-c,x=r*h,f>=0)if(d>=-x)if(d<=x){let E=1/h;f*=E,d*=E,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(_h).addScaledVector(Sa,d),m}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){bh.subVectors(t,e),wa.subVectors(n,e),yh.crossVectors(bh,wa);let o=this.direction.dot(yh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let c=a*this.direction.dot(wa.crossVectors(ki,wa));if(c<0)return null;let l=a*this.direction.dot(bh.cross(ki));if(l<0||c+l>o)return null;let h=-a*ki.dot(yh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mu=new it,cs=new fr,Ta=new wi,Su=new B,Ea=new B,Aa=new B,Ra=new B,vh=new B,Ca=new B,wu=new B,Ia=new B,Je=class extends Ot{constructor(e=new xt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(vh.fromBufferAttribute(f,e),o?Ca.addScaledVector(vh,h):Ca.addScaledVector(vh.sub(t),h))}t.add(Ca)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(Ta.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Ta,Su)===null||cs.origin.distanceToSquared(Su)>(e.far-e.near)**2))&&(Mu.copy(r).invert(),cs.copy(e.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,E=d.length;x<E;x++){let g=d[x],p=o[g.materialIndex],v=Math.max(g.start,m.start),w=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,_=w;M<_;M+=3){let S=a.getX(M),C=a.getX(M+1),y=a.getX(M+2);s=Pa(this,p,e,n,l,h,f,S,C,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),E=Math.min(a.count,m.start+m.count);for(let g=x,p=E;g<p;g+=3){let v=a.getX(g),w=a.getX(g+1),M=a.getX(g+2);s=Pa(this,o,e,n,l,h,f,v,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,E=d.length;x<E;x++){let g=d[x],p=o[g.materialIndex],v=Math.max(g.start,m.start),w=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,_=w;M<_;M+=3){let S=M,C=M+1,y=M+2;s=Pa(this,p,e,n,l,h,f,S,C,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,m.start),E=Math.min(c.count,m.start+m.count);for(let g=x,p=E;g<p;g+=3){let v=g,w=g+1,M=g+2;s=Pa(this,o,e,n,l,h,f,v,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Lp(i,e,t,n,s,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Mi,a),c===null)return null;Ia.copy(a),Ia.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ia);return l<t.near||l>t.far?null:{distance:l,point:Ia.clone(),object:i}}function Pa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ea),i.getVertexPosition(c,Aa),i.getVertexPosition(l,Ra);let h=Lp(i,e,t,n,Ea,Aa,Ra,wu);if(h){let f=new B;bi.getBarycoord(wu,Ea,Aa,Ra,f),s&&(h.uv=bi.getInterpolatedAttribute(s,a,c,l,f,new Re)),r&&(h.uv1=bi.getInterpolatedAttribute(r,a,c,l,f,new Re)),o&&(h.normal=bi.getInterpolatedAttribute(o,a,c,l,f,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};bi.getNormal(Ea,Aa,Ra,d.normal),h.face=d,h.barycoord=f}return h}var po=class extends Mn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=on,h=on,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new it,Tu=new it,Da=[],Eu=new Sn,Up=new it,Jr=new Je,Kr=new wi,mo=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Eu.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Kr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Tu.multiplyMatrices(n,nr),Jr.matrixWorld=Tu,Jr.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let c=Da[o];c.instanceId=r,c.object=this,t.push(c)}Da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new po(new Float32Array(s*this.count),s,this.count,Fl,zn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mh=new B,Np=new B,Fp=new at,ii=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mh.subVectors(n,t).cross(Np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Mh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fp.getNormalMatrix(e),s=this.coplanarPoint(Mh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new wi,Op=new Re(.5,.5),La=new B,pr=class{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,o=new ii){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],m=r[7],x=r[8],E=r[9],g=r[10],p=r[11],v=r[12],w=r[13],M=r[14],_=r[15];if(s[0].setComponents(l-o,m-h,p-x,_-v).normalize(),s[1].setComponents(l+o,m+h,p+x,_+v).normalize(),s[2].setComponents(l+a,m+f,p+E,_+w).normalize(),s[3].setComponents(l-a,m-f,p-E,_-w).normalize(),n)s[4].setComponents(c,d,g,M).normalize(),s[5].setComponents(l-c,m-d,p-g,_-M).normalize();else if(s[4].setComponents(l-c,m-d,p-g,_-M).normalize(),t===Jn)s[5].setComponents(l+c,m+d,p+g,_+M).normalize();else if(t===or)s[5].setComponents(c,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=Op.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ms=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new B,rl=new B,Au=new it,jr=new fr,Ua=new wi,Sh=new B,Ru=new B,ol=class extends Ot{constructor(e=new xt,t=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)sl.fromBufferAttribute(t,s-1),rl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=sl.distanceTo(rl);e.setAttribute("lineDistance",new nt(n,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;Au.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Au);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let E=m,g=x-1;E<g;E+=l){let p=h.getX(E),v=h.getX(E+1),w=Na(this,e,jr,c,p,v,E);w&&t.push(w)}if(this.isLineLoop){let E=h.getX(x-1),g=h.getX(m),p=Na(this,e,jr,c,E,g,x-1);p&&t.push(p)}}else{let m=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let E=m,g=x-1;E<g;E+=l){let p=Na(this,e,jr,c,E,E+1,E);p&&t.push(p)}if(this.isLineLoop){let E=Na(this,e,jr,c,x-1,m,x-1);E&&t.push(E)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(sl.fromBufferAttribute(a,s),rl.fromBufferAttribute(a,r),t.distanceSqToSegment(sl,rl,Sh,Ru)>n)return;Sh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sh);if(!(l<e.near||l>e.far))return{distance:l,point:Ru.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Cu=new B,Iu=new B,mr=class extends ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cu.fromBufferAttribute(t,s),Iu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cu.distanceTo(Iu);e.setAttribute("lineDistance",new nt(n,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var go=class extends Mn{constructor(e=[],t=$i,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hi=class extends Mn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gi=class extends Mn{constructor(e,t,n=Qn,s,r,o,a=on,c=on,l,h=ai,f=1){if(h!==ai&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},al=class extends Gi{constructor(e,t=Qn,n=$i,s,r,o=on,a=on,c,l=ai){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xo=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ht=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,m=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(f,2));function x(E,g,p,v,w,M,_,S,C,y,R){let F=M/C,N=_/y,J=M/2,ee=_/2,j=S/2,L=C+1,z=y+1,u=0,b=0,A=new B;for(let V=0;V<z;V++){let Q=V*N-ee;for(let ce=0;ce<L;ce++){let xe=ce*F-J;A[E]=xe*v,A[g]=Q*w,A[p]=j,l.push(A.x,A.y,A.z),A[E]=0,A[g]=0,A[p]=S>0?1:-1,h.push(A.x,A.y,A.z),f.push(ce/C),f.push(1-V/y),u+=1}}for(let V=0;V<y;V++)for(let Q=0;Q<C;Q++){let ce=d+Q+L*V,xe=d+Q+L*(V+1),Pe=d+(Q+1)+L*(V+1),He=d+(Q+1)+L*V;c.push(ce,xe,He),c.push(xe,Pe,He),b+=6}a.addGroup(m,b,R),m+=b,d+=u}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},gr=class i extends xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],h=t/2,f=Math.PI/2*e,d=t,m=2*f+d,x=n*2+r,E=s+1,g=new B,p=new B;for(let v=0;v<=x;v++){let w=0,M=0,_=0,S=0;if(v<=n){let R=v/n,F=R*Math.PI/2;M=-h-e*Math.cos(F),_=e*Math.sin(F),S=-e*Math.cos(F),w=R*f}else if(v<=n+r){let R=(v-n)/r;M=-h+R*t,_=e,S=0,w=f+R*d}else{let R=(v-n-r)/n,F=R*Math.PI/2;M=h+e*Math.sin(F),_=e*Math.cos(F),S=e*Math.sin(F),w=f+d+R*f}let C=Math.max(0,Math.min(1,w/m)),y=0;v===0?y=.5/s:v===x&&(y=-.5/s);for(let R=0;R<=s;R++){let F=R/s,N=F*Math.PI*2,J=Math.sin(N),ee=Math.cos(N);p.x=-_*ee,p.y=M,p.z=_*J,a.push(p.x,p.y,p.z),g.set(-_*ee,S,_*J),g.normalize(),c.push(g.x,g.y,g.z),l.push(F+y,C)}if(v>0){let R=(v-1)*E;for(let F=0;F<s;F++){let N=R+F,J=R+F+1,ee=v*E+F,j=v*E+F+1;o.push(N,J,ee),o.push(J,j,ee)}}}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},_o=class i extends xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new B,h=new Re;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let m=n+f/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},jt=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],m=[],x=0,E=[],g=n/2,p=0;v(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(m,2));function v(){let M=new B,_=new B,S=0,C=(t-e)/n;for(let y=0;y<=r;y++){let R=[],F=y/r,N=F*(t-e)+e;for(let J=0;J<=s;J++){let ee=J/s,j=ee*c+a,L=Math.sin(j),z=Math.cos(j);_.x=N*L,_.y=-F*n+g,_.z=N*z,f.push(_.x,_.y,_.z),M.set(L,C,z).normalize(),d.push(M.x,M.y,M.z),m.push(ee,1-F),R.push(x++)}E.push(R)}for(let y=0;y<s;y++)for(let R=0;R<r;R++){let F=E[R][y],N=E[R+1][y],J=E[R+1][y+1],ee=E[R][y+1];(e>0||R!==0)&&(h.push(F,N,ee),S+=3),(t>0||R!==r-1)&&(h.push(N,J,ee),S+=3)}l.addGroup(p,S,0),p+=S}function w(M){let _=x,S=new Re,C=new B,y=0,R=M===!0?e:t,F=M===!0?1:-1;for(let J=1;J<=s;J++)f.push(0,g*F,0),d.push(0,F,0),m.push(.5,.5),x++;let N=x;for(let J=0;J<=s;J++){let j=J/s*c+a,L=Math.cos(j),z=Math.sin(j);C.x=R*z,C.y=g*F,C.z=R*L,f.push(C.x,C.y,C.z),d.push(0,F,0),S.x=L*.5+.5,S.y=z*.5*F+.5,m.push(S.x,S.y),x++}for(let J=0;J<s;J++){let ee=_+J,j=N+J;M===!0?h.push(j,j+1,ee):h.push(j+1,j,ee),y+=3}l.addGroup(p,y,M===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xr=class i extends jt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ll=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new B,M=new B,_=new B;for(let S=0;S<t.length;S+=3)m(t[S+0],w),m(t[S+1],M),m(t[S+2],_),c(w,M,_,v)}function c(v,w,M,_){let S=_+1,C=[];for(let y=0;y<=S;y++){C[y]=[];let R=v.clone().lerp(M,y/S),F=w.clone().lerp(M,y/S),N=S-y;for(let J=0;J<=N;J++)J===0&&y===S?C[y][J]=R:C[y][J]=R.clone().lerp(F,J/N)}for(let y=0;y<S;y++)for(let R=0;R<2*(S-y)-1;R++){let F=Math.floor(R/2);R%2===0?(d(C[y][F+1]),d(C[y+1][F]),d(C[y][F])):(d(C[y][F+1]),d(C[y+1][F+1]),d(C[y+1][F]))}}function l(v){let w=new B;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(v),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let v=new B;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let M=g(v)/2/Math.PI+.5,_=p(v)/Math.PI+.5;o.push(M,1-_)}x(),f()}function f(){for(let v=0;v<o.length;v+=6){let w=o[v+0],M=o[v+2],_=o[v+4],S=Math.max(w,M,_),C=Math.min(w,M,_);S>.9&&C<.1&&(w<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),_<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function m(v,w){let M=v*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function x(){let v=new B,w=new B,M=new B,_=new B,S=new Re,C=new Re,y=new Re;for(let R=0,F=0;R<r.length;R+=9,F+=6){v.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),S.set(o[F+0],o[F+1]),C.set(o[F+2],o[F+3]),y.set(o[F+4],o[F+5]),_.copy(v).add(w).add(M).divideScalar(3);let N=g(_);E(S,F+0,v,N),E(C,F+2,w,N),E(y,F+4,M,N)}}function E(v,w,M,_){_<0&&v.x===1&&(o[w]=v.x-1),M.x===0&&M.z===0&&(o[w]=_/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,m=(o-h)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Re:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,s=[],r=[],o=[],a=new B,c=new it;for(let m=0;m<=e;m++){let x=m/e;s[m]=this.getTangentAt(x,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ut(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,x))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(ut(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_r=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*f+this.aX,l=d*f+m*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cl=class extends _r{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function s0(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,m*=h,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Fa=new B,wh=new s0,Th=new s0,Eh=new s0,br=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new B){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Fa.subVectors(s[0],s[1]).add(s[0]),l=Fa);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),m),E=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(h),m);E<1e-4&&(E=1),x<1e-4&&(x=E),g<1e-4&&(g=E),wh.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,x,E,g),Th.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,x,E,g),Eh.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,x,E,g)}else this.curveType==="catmullrom"&&(wh.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Th.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Eh.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(wh.calc(c),Th.calc(c),Eh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function kp(i,e){let t=1-i;return t*t*e}function Bp(i,e){return 2*(1-i)*i*e}function zp(i,e){return i*i*e}function eo(i,e,t,n){return kp(i,e)+Bp(i,t)+zp(i,n)}function Vp(i,e){let t=1-i;return t*t*t*e}function Hp(i,e){let t=1-i;return 3*t*t*i*e}function Gp(i,e){return 3*(1-i)*i*i*e}function Wp(i,e){return i*i*i*e}function to(i,e,t,n,s){return Vp(i,e)+Hp(i,t)+Gp(i,n)+Wp(i,s)}var bo=class extends Ln{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends Ln{constructor(e=new B,t=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(to(e,s.x,r.x,o.x,a.x),to(e,s.y,r.y,o.y,a.y),to(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yo=class extends Ln{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Ln{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Ln{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Ln{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(eo(e,s.x,r.x,o.x),eo(e,s.y,r.y,o.y),eo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},So=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Pu(a,c.x,l.x,h.x,f.x),Pu(a,c.y,l.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:br,CubicBezierCurve:bo,CubicBezierCurve3:hl,EllipseCurve:_r,LineCurve:yo,LineCurve3:ul,QuadraticBezierCurve:vo,QuadraticBezierCurve3:Mo,SplineCurve:So}),dl=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fl[s.type]().fromJSON(s))}return this}},wo=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yo(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vo(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new bo(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new So(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new _r(e,t,n,s,r,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ei=class extends wo{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new wo().fromJSON(s))}return this}};function Xp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ef(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Jp(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,f=c;for(let d=t;d<s;d+=t){let m=i[d],x=i[d+1];m<a&&(a=m),x<c&&(c=x),m>h&&(h=m),x>f&&(f=x)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return To(r,o,t,a,c,l,0),o}function Ef(i,e,t,n,s){let r;if(s===am(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Du(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Du(o/n|0,i[o],i[o+1],r);return r&&yr(r,r.next)&&(Ao(r),r=r.next),r}function gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(yr(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Ao(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(i,e,t,n,s,r,o){if(!i)return;!o&&r&&tm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Yp(i,n,s,r):qp(i)){e.push(c.i,i.i,l.i),Ao(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=$p(gs(i),e),To(i,e,t,n,s,r,2)):o===2&&Zp(i,e,t,n,s,r):To(gs(i),e,t,n,s,r,1);break}}}function qp(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),f=Math.min(a,c,l),d=Math.max(s,r,o),m=Math.max(a,c,l),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=d&&x.y>=f&&x.y<=m&&Qr(s,a,r,c,o,l,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Yp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,f=r.y,d=o.y,m=Math.min(a,c,l),x=Math.min(h,f,d),E=Math.max(a,c,l),g=Math.max(h,f,d),p=Lh(m,x,e,t,n),v=Lh(E,g,e,t,n),w=i.prevZ,M=i.nextZ;for(;w&&w.z>=p&&M&&M.z<=v;){if(w.x>=m&&w.x<=E&&w.y>=x&&w.y<=g&&w!==s&&w!==o&&Qr(a,h,c,f,l,d,w.x,w.y)&&Dt(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=m&&M.x<=E&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&Qr(a,h,c,f,l,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=m&&w.x<=E&&w.y>=x&&w.y<=g&&w!==s&&w!==o&&Qr(a,h,c,f,l,d,w.x,w.y)&&Dt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=v;){if(M.x>=m&&M.x<=E&&M.y>=x&&M.y<=g&&M!==s&&M!==o&&Qr(a,h,c,f,l,d,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function $p(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yr(n,s)&&Rf(n,t,t.next,s)&&Eo(n,s)&&Eo(s,n)&&(e.push(n.i,t.i,s.i),Ao(t),Ao(t.next),t=i=s),t=t.next}while(t!==i);return gs(t)}function Zp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&sm(o,a)){let c=Cf(o,a);o=gs(o,o.next),c=gs(c,c.next),To(o,e,t,n,s,r,0),To(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Jp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Ef(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(im(l))}s.sort(Kp);for(let r=0;r<s.length;r++)t=jp(s[r],t);return t}function Kp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function jp(i,e){let t=Qp(i,e);if(!t)return e;let n=Cf(t,i);return gs(n,n.next),gs(t,t.next)}function Qp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Af(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Eo(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&em(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function em(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function tm(i,e,t,n){let s=i;do s.z===0&&(s.z=Lh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,nm(s)}function nm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function im(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Af(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Qr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Af(i,e,t,n,s,r,o,a)}function sm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rm(i,e)&&(Eo(i,e)&&Eo(e,i)&&om(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||yr(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Rf(i,e,t,n){let s=ka(Dt(i,e,t)),r=ka(Dt(i,e,n)),o=ka(Dt(t,n,i)),a=ka(Dt(t,n,e));return!!(s!==r&&o!==a||s===0&&Oa(i,t,e)||r===0&&Oa(i,n,e)||o===0&&Oa(t,i,n)||a===0&&Oa(t,e,n))}function Oa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function rm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Eo(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function om(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cf(i,e){let t=Uh(i.i,i.x,i.y),n=Uh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Du(i,e,t,n){let s=Uh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function am(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nh=class{static triangulate(e,t,n=2){return Xp(e,t,n)}},oi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lu(e),Uu(n,e);let o=e.length;t.forEach(Lu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Uu(n,t[c]);let a=Nh.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Lu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ro=class i extends xt{constructor(e=new Ei([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:lm,w,M=!1,_,S,C,y;if(p){w=p.getSpacedPoints(h),M=!0,d=!1;let k=p.isCatmullRomCurve3?p.closed:!1;_=p.computeFrenetFrames(h,k),S=new B,C=new B,y=new B}d||(g=0,m=0,x=0,E=0);let R=a.extractPoints(l),F=R.shape,N=R.holes;if(!oi.isClockWise(F)){F=F.reverse();for(let k=0,ne=N.length;k<ne;k++){let G=N[k];oi.isClockWise(G)&&(N[k]=G.reverse())}}function ee(k){let G=10000000000000001e-36,re=k[0];for(let D=1;D<=k.length;D++){let Se=D%k.length,ye=k[Se],be=ye.x-re.x,ge=ye.y-re.y,I=be*be+ge*ge,T=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(re.x),Math.abs(re.y)),Y=G*T*T;if(I<=Y){k.splice(Se,1),D--;continue}re=ye}}ee(F),N.forEach(ee);let j=N.length,L=F;for(let k=0;k<j;k++){let ne=N[k];F=F.concat(ne)}function z(k,ne,G){return ne||et("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(ne,G)}let u=F.length;function b(k,ne,G){let re,D,Se,ye=k.x-ne.x,be=k.y-ne.y,ge=G.x-k.x,I=G.y-k.y,T=ye*ye+be*be,Y=ye*I-be*ge;if(Math.abs(Y)>Number.EPSILON){let U=Math.sqrt(T),O=Math.sqrt(ge*ge+I*I),H=ne.x-be/U,ie=ne.y+ye/U,Z=G.x-I/O,pe=G.y+ge/O,ve=((Z-H)*I-(pe-ie)*ge)/(ye*I-be*ge);re=H+ye*ve-k.x,D=ie+be*ve-k.y;let oe=re*re+D*D;if(oe<=2)return new Re(re,D);Se=Math.sqrt(oe/2)}else{let U=!1;ye>Number.EPSILON?ge>Number.EPSILON&&(U=!0):ye<-Number.EPSILON?ge<-Number.EPSILON&&(U=!0):Math.sign(be)===Math.sign(I)&&(U=!0),U?(re=-be,D=ye,Se=Math.sqrt(T)):(re=ye,D=be,Se=Math.sqrt(T/2))}return new Re(re/Se,D/Se)}let A=[];for(let k=0,ne=L.length,G=ne-1,re=k+1;k<ne;k++,G++,re++)G===ne&&(G=0),re===ne&&(re=0),A[k]=b(L[k],L[G],L[re]);let V=[],Q,ce=A.concat();for(let k=0,ne=j;k<ne;k++){let G=N[k];Q=[];for(let re=0,D=G.length,Se=D-1,ye=re+1;re<D;re++,Se++,ye++)Se===D&&(Se=0),ye===D&&(ye=0),Q[re]=b(G[re],G[Se],G[ye]);V.push(Q),ce=ce.concat(Q)}let xe;if(g===0)xe=oi.triangulateShape(L,N);else{let k=[],ne=[];for(let G=0;G<g;G++){let re=G/g,D=m*Math.cos(re*Math.PI/2),Se=x*Math.sin(re*Math.PI/2)+E;for(let ye=0,be=L.length;ye<be;ye++){let ge=z(L[ye],A[ye],Se);de(ge.x,ge.y,-D),re===0&&k.push(ge)}for(let ye=0,be=j;ye<be;ye++){let ge=N[ye];Q=V[ye];let I=[];for(let T=0,Y=ge.length;T<Y;T++){let U=z(ge[T],Q[T],Se);de(U.x,U.y,-D),re===0&&I.push(U)}re===0&&ne.push(I)}}xe=oi.triangulateShape(k,ne)}let Pe=xe.length,He=x+E;for(let k=0;k<u;k++){let ne=d?z(F[k],ce[k],He):F[k];M?(C.copy(_.normals[0]).multiplyScalar(ne.x),S.copy(_.binormals[0]).multiplyScalar(ne.y),y.copy(w[0]).add(C).add(S),de(y.x,y.y,y.z)):de(ne.x,ne.y,0)}for(let k=1;k<=h;k++)for(let ne=0;ne<u;ne++){let G=d?z(F[ne],ce[ne],He):F[ne];M?(C.copy(_.normals[k]).multiplyScalar(G.x),S.copy(_.binormals[k]).multiplyScalar(G.y),y.copy(w[k]).add(C).add(S),de(y.x,y.y,y.z)):de(G.x,G.y,f/h*k)}for(let k=g-1;k>=0;k--){let ne=k/g,G=m*Math.cos(ne*Math.PI/2),re=x*Math.sin(ne*Math.PI/2)+E;for(let D=0,Se=L.length;D<Se;D++){let ye=z(L[D],A[D],re);de(ye.x,ye.y,f+G)}for(let D=0,Se=N.length;D<Se;D++){let ye=N[D];Q=V[D];for(let be=0,ge=ye.length;be<ge;be++){let I=z(ye[be],Q[be],re);M?de(I.x,I.y+w[h-1].y,w[h-1].x+G):de(I.x,I.y,f+G)}}}ue(),Ee();function ue(){let k=s.length/3;if(d){let ne=0,G=u*ne;for(let re=0;re<Pe;re++){let D=xe[re];we(D[2]+G,D[1]+G,D[0]+G)}ne=h+g*2,G=u*ne;for(let re=0;re<Pe;re++){let D=xe[re];we(D[0]+G,D[1]+G,D[2]+G)}}else{for(let ne=0;ne<Pe;ne++){let G=xe[ne];we(G[2],G[1],G[0])}for(let ne=0;ne<Pe;ne++){let G=xe[ne];we(G[0]+u*h,G[1]+u*h,G[2]+u*h)}}n.addGroup(k,s.length/3-k,0)}function Ee(){let k=s.length/3,ne=0;Ae(L,ne),ne+=L.length;for(let G=0,re=N.length;G<re;G++){let D=N[G];Ae(D,ne),ne+=D.length}n.addGroup(k,s.length/3-k,1)}function Ae(k,ne){let G=k.length;for(;--G>=0;){let re=G,D=G-1;D<0&&(D=k.length-1);for(let Se=0,ye=h+g*2;Se<ye;Se++){let be=u*Se,ge=u*(Se+1),I=ne+re+be,T=ne+D+be,Y=ne+D+ge,U=ne+re+ge;Ce(I,T,Y,U)}}}function de(k,ne,G){c.push(k),c.push(ne),c.push(G)}function we(k,ne,G){Oe(k),Oe(ne),Oe(G);let re=s.length/3,D=v.generateTopUV(n,s,re-3,re-2,re-1);q(D[0]),q(D[1]),q(D[2])}function Ce(k,ne,G,re){Oe(k),Oe(ne),Oe(re),Oe(ne),Oe(G),Oe(re);let D=s.length/3,Se=v.generateSideWallUV(n,s,D-6,D-3,D-2,D-1);q(Se[0]),q(Se[1]),q(Se[3]),q(Se[1]),q(Se[2]),q(Se[3])}function Oe(k){s.push(c[k*3+0]),s.push(c[k*3+1]),s.push(c[k*3+2])}function q(k){r.push(k.x),r.push(k.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fl[s.type]().fromJSON(s)),new i(n,e.options)}},lm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Re(r,o),new Re(a,c),new Re(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],m=e[s*3+1],x=e[s*3+2],E=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Re(o,1-c),new Re(l,1-f),new Re(d,1-x),new Re(E,1-p)]:[new Re(a,1-c),new Re(h,1-f),new Re(m,1-x),new Re(g,1-p)]}};function cm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var vr=class i extends ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},xs=class i extends xt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,f=new B,d=new Re,m=new B,x=new B,E=new B,g=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,m.x=p*1,m.y=-g,m.z=p*0,E.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(E.x,E.y,E.z);break;default:g=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.x+=E.x,m.y+=E.y,m.z+=E.z,m.normalize(),c.push(m.x,m.y,m.z),E.copy(x)}for(let v=0;v<=t;v++){let w=n+v*h*s,M=Math.sin(w),_=Math.cos(w);for(let S=0;S<=e.length-1;S++){f.x=e[S].x*M,f.y=e[S].y,f.z=e[S].x*_,o.push(f.x,f.y,f.z),d.x=v/t,d.y=S/(e.length-1),a.push(d.x,d.y);let C=c[3*S+0]*M,y=c[3*S+1],R=c[3*S+0]*_;l.push(C,y,R)}}for(let v=0;v<t;v++)for(let w=0;w<e.length-1;w++){let M=w+v*e.length,_=M,S=M+e.length,C=M+e.length+1,y=M+1;r.push(_,S,y),r.push(C,y,S)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(a,2)),this.setAttribute("normal",new nt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var kt=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=e/a,d=t/c,m=[],x=[],E=[],g=[];for(let p=0;p<h;p++){let v=p*d-o;for(let w=0;w<l;w++){let M=w*f-r;x.push(M,-v,0),E.push(0,0,1),g.push(w/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let w=v+l*p,M=v+l*(p+1),_=v+1+l*(p+1),S=v+1+l*p;m.push(w,M,S),m.push(M,_,S)}this.setIndex(m),this.setAttribute("position",new nt(x,3)),this.setAttribute("normal",new nt(E,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Co=class i extends xt{constructor(e=new Ei([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(r,3)),this.setAttribute("uv",new nt(o,2));function l(h){let f=s.length/3,d=h.extractPoints(t),m=d.shape,x=d.holes;oi.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=x.length;g<p;g++){let v=x[g];oi.isClockWise(v)===!0&&(x[g]=v.reverse())}let E=oi.triangulateShape(m,x);for(let g=0,p=x.length;g<p;g++){let v=x[g];m=m.concat(v)}for(let g=0,p=m.length;g<p;g++){let v=m[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=E.length;g<p;g++){let v=E[g],w=v[0]+f,M=v[1]+f,_=v[2]+f;n.push(w,M,_),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function hm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Yt=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new B,d=new B,m=[],x=[],E=[],g=[];for(let p=0;p<=n;p++){let v=[],w=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&c===Math.PI&&(M=-.5/t);for(let _=0;_<=t;_++){let S=_/t;f.x=-e*Math.cos(s+S*r)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(s+S*r)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),E.push(d.x,d.y,d.z),g.push(S+M,1-w),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let w=h[p][v+1],M=h[p][v],_=h[p+1][v],S=h[p+1][v+1];(p!==0||o>0)&&m.push(w,M,S),(p!==n-1||c<Math.PI)&&m.push(M,_,S)}this.setIndex(m),this.setAttribute("position",new nt(x,3)),this.setAttribute("normal",new nt(E,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Un=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],d=new B,m=new B,x=new B;for(let E=0;E<=n;E++){let g=o+E/n*a;for(let p=0;p<=s;p++){let v=p/s*r;m.x=(e+t*Math.cos(g))*Math.cos(v),m.y=(e+t*Math.cos(g))*Math.sin(v),m.z=t*Math.sin(g),l.push(m.x,m.y,m.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),x.subVectors(m,d).normalize(),h.push(x.x,x.y,x.z),f.push(p/s),f.push(E/n)}}for(let E=1;E<=n;E++)for(let g=1;g<=s;g++){let p=(s+1)*E+g-1,v=(s+1)*(E-1)+g-1,w=(s+1)*(E-1)+g,M=(s+1)*E+g;c.push(p,v,M),c.push(v,w,M)}this.setIndex(c),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Io=class i extends xt{constructor(e=new Mo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,c=new B,l=new Re,h=new B,f=[],d=[],m=[],x=[];E(),this.setIndex(x),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(m,2));function E(){for(let w=0;w<t;w++)g(w);g(r===!1?t:0),v(),p()}function g(w){h=e.getPointAt(w/t,h);let M=o.normals[w],_=o.binormals[w];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,y=Math.sin(C),R=-Math.cos(C);c.x=R*M.x+y*_.x,c.y=R*M.y+y*_.y,c.z=R*M.z+y*_.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=t;w++)for(let M=1;M<=s;M++){let _=(s+1)*(w-1)+(M-1),S=(s+1)*w+(M-1),C=(s+1)*w+M,y=(s+1)*(w-1)+M;x.push(_,S,y),x.push(S,C,y)}}function v(){for(let w=0;w<=t;w++)for(let M=0;M<=s;M++)l.x=w/t,l.y=M/s,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=Ss(i[t]);for(let s in n)e[s]=n[s]}return e}function um(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function r0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var If={clone:Ss,merge:_n},fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=um(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},pl=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ct=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Po=class extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_c,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ml=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gl=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ba(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var Wi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ih:r=e,a=2*t-n;break;case Ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ih:o=e,c=2*n-t;break;case Ph:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(n-t)/(s-t),E=x*x,g=E*x,p=-d*g+2*d*E-d*x,v=(1+d)*g+(-1.5-2*d)*E+(-.5+d)*x+1,w=(-1-m)*g+(1.5+m)*E+.5*x,M=m*g-m*E;for(let _=0;_!==a;++_)r[_]=p*o[h+_]+v*o[l+_]+w*o[c+_]+M*o[f+_];return r}},_l=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},bl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends Wi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.settings||this.DefaultSettings_,f=h.inTangents,d=h.outTangents;if(!f||!d){let E=(n-t)/(s-t),g=1-E;for(let p=0;p!==a;++p)r[p]=o[l+p]*g+o[c+p]*E;return r}let m=a*2,x=e-1;for(let E=0;E!==a;++E){let g=o[l+E],p=o[c+E],v=x*m+E*2,w=d[v],M=d[v+1],_=e*m+E*2,S=f[_],C=f[_+1],y=(n-t)/(s-t),R,F,N,J,ee;for(let j=0;j<8;j++){R=y*y,F=R*y,N=1-y,J=N*N,ee=J*N;let z=ee*t+3*J*y*w+3*N*R*S+F*s-n;if(Math.abs(z)<1e-10)break;let u=3*J*(w-t)+6*N*y*(S-w)+3*R*(s-S);if(Math.abs(u)<1e-10)break;y=y-z/u,y=Math.max(0,Math.min(1,y))}r[E]=ee*g+3*J*y*M+3*N*R*C+F*p}return r}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Ha:t=this.InterpolantFactoryMethodSmooth;break;case Rh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){et("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){et("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&xp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let f=a*n,d=f-n,m=f+n;for(let x=0;x!==n;++x){let E=t[f+x];if(E!==t[d+x]||E!==t[m+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Qa;var Xi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=no;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="color";var Ml=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="number";var Sl=class extends Wi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Lt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Do=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Sl(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Nn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=no;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};wl.prototype.ValueTypeName="vector";var Tl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pf=new Tl,El=class{constructor(e){this.manager=e!==void 0?e:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mr=class extends _s{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ah=new it,Nu=new B,Fu=new B,Lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nu),Fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fu),t.updateMatrixWorld(),Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===or||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new B,Va=new Lt,ni=new B,Uo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Va,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Va,ni.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(za,Va,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Va,ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Bi=new B,Ou=new Re,ku=new Re,zt=class extends Uo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(Qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,ku),t.subVectors(ku,Ou)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Fh=class extends Lo{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ao*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Sr=class extends _s{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Oh=class extends Lo{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},Yi=class extends _s{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Oh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wr=class extends Uo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kh=class extends Lo{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tr=class extends _s{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new kh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ir=-90,sr=1,Al=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new zt(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new zt(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new zt(ir,sr,e,t);a.layers=this.layers,this.add(a);let c=new zt(ir,sr,e,t);c.layers=this.layers,this.add(c);let l=new zt(ir,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=E,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Rl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var o0="\\[\\]\\.:\\/",pm=new RegExp("["+o0+"]","g"),a0="[^"+o0+"]",mm="[^"+o0.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",a0),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",a0),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",a0),ym=new RegExp("^"+gm+xm+_m+bm+"$"),vm=["material","materials","bones","map"],Bh=class{constructor(e,t,n){let s=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(e){let t=ym.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Bh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);var Bu=new it,No=class{constructor(e,t,n=0,s=1/0){this.ray=new fr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bu),this}intersectObject(e,t=!0,n=[]){return zh(e,this,n,t),n.sort(zu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)zh(e[s],this,n,t);return n.sort(zu),n}};function zu(i,e){return i.distance-e.distance}function zh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)zh(r[o],e,t,!0)}}function l0(i,e,t,n){let s=Mm(n);switch(t){case t0:return i*e;case Fl:return i*e/s.components*s.byteLength;case Ol:return i*e/s.components*s.byteLength;case Ms:return i*e*2/s.components*s.byteLength;case kl:return i*e*2/s.components*s.byteLength;case n0:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Bl:return i*e*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case zl:case Hl:return Math.max(i,8)*Math.max(e,8)/2;case Wl:case Xl:case Yl:case $l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ql:case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case uc:case fc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gc:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mm(i){switch(i){case wn:case Kh:return{byteLength:1,components:1};case Ar:case jh:case ci:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case Qn:case Ll:case zn:return{byteLength:4,components:1};case Qh:case e0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function ed(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rm(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,x)=>m.start-x.start);let d=0;for(let m=1;m<f.length;m++){let x=f[d],E=f[m];E.start<=x.start+x.count+1?x.count=Math.max(x.count,E.start+E.count-x.start):(++d,f[d]=E)}f.length=d+1;for(let m=0,x=f.length;m<x;m++){let E=f[m];i.bufferSubData(l,E.start*h.BYTES_PER_ELEMENT,h,E.start,E.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Im=`#ifdef USE_ALPHAHASH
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
#endif`,Pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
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
#endif`,Fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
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
#endif`,km=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hm=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e1=`vec3 transformedNormal = objectNormal;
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
#endif`,t1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,n1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,i1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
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
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E1=`PhysicalMaterial material;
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
#endif`,A1=`uniform sampler2D dfgLUT;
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
}`,R1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,P1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,D1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,k1=`#if defined( USE_POINTS_UV )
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
#endif`,B1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`#ifdef USE_MORPHTARGETS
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
#endif`,X1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ig=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cg=`uniform sampler2D t2D;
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
}`,Fg=`#define DISTANCE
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
}`,Og=`#define DISTANCE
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Wg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,$g=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,e2=`#define TOON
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
}`,t2=`#define TOON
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
}`,n2=`uniform float size;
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
}`,i2=`uniform vec3 diffuse;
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
}`,s2=`#include <common>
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
}`,r2=`uniform vec3 color;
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
}`,o2=`uniform float rotation;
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
}`,a2=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Cm,alphahash_pars_fragment:Im,alphamap_fragment:Pm,alphamap_pars_fragment:Dm,alphatest_fragment:Lm,alphatest_pars_fragment:Um,aomap_fragment:Nm,aomap_pars_fragment:Fm,batching_pars_vertex:Om,batching_vertex:km,begin_vertex:Bm,beginnormal_vertex:zm,bsdfs:Vm,iridescence_fragment:Hm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Wm,clipping_planes_pars_fragment:Xm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Ym,color_fragment:$m,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:Km,common:jm,cube_uv_reflection_fragment:Qm,defaultnormal_vertex:e1,displacementmap_pars_vertex:t1,displacementmap_vertex:n1,emissivemap_fragment:i1,emissivemap_pars_fragment:s1,colorspace_fragment:r1,colorspace_pars_fragment:o1,envmap_fragment:a1,envmap_common_pars_fragment:l1,envmap_pars_fragment:c1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:v1,envmap_vertex:u1,fog_vertex:f1,fog_pars_vertex:d1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:x1,lights_lambert_fragment:_1,lights_lambert_pars_fragment:b1,lights_pars_begin:y1,lights_toon_fragment:M1,lights_toon_pars_fragment:S1,lights_phong_fragment:w1,lights_phong_pars_fragment:T1,lights_physical_fragment:E1,lights_physical_pars_fragment:A1,lights_fragment_begin:R1,lights_fragment_maps:C1,lights_fragment_end:I1,logdepthbuf_fragment:P1,logdepthbuf_pars_fragment:D1,logdepthbuf_pars_vertex:L1,logdepthbuf_vertex:U1,map_fragment:N1,map_pars_fragment:F1,map_particle_fragment:O1,map_particle_pars_fragment:k1,metalnessmap_fragment:B1,metalnessmap_pars_fragment:z1,morphinstance_vertex:V1,morphcolor_vertex:H1,morphnormal_vertex:G1,morphtarget_pars_vertex:W1,morphtarget_vertex:X1,normal_fragment_begin:q1,normal_fragment_maps:Y1,normal_pars_fragment:$1,normal_pars_vertex:Z1,normal_vertex:J1,normalmap_pars_fragment:K1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:Q1,clearcoat_pars_fragment:eg,iridescence_pars_fragment:tg,opaque_fragment:ng,packing:ig,premultiplied_alpha_fragment:sg,project_vertex:rg,dithering_fragment:og,dithering_pars_fragment:ag,roughnessmap_fragment:lg,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:hg,shadowmap_pars_vertex:ug,shadowmap_vertex:fg,shadowmask_pars_fragment:dg,skinbase_vertex:pg,skinning_pars_vertex:mg,skinning_vertex:gg,skinnormal_vertex:xg,specularmap_fragment:_g,specularmap_pars_fragment:bg,tonemapping_fragment:yg,tonemapping_pars_fragment:vg,transmission_fragment:Mg,transmission_pars_fragment:Sg,uv_pars_fragment:wg,uv_pars_vertex:Tg,uv_vertex:Eg,worldpos_vertex:Ag,background_vert:Rg,background_frag:Cg,backgroundCube_vert:Ig,backgroundCube_frag:Pg,cube_vert:Dg,cube_frag:Lg,depth_vert:Ug,depth_frag:Ng,distance_vert:Fg,distance_frag:Og,equirect_vert:kg,equirect_frag:Bg,linedashed_vert:zg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Gg,meshlambert_vert:Wg,meshlambert_frag:Xg,meshmatcap_vert:qg,meshmatcap_frag:Yg,meshnormal_vert:$g,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:Kg,meshphysical_vert:jg,meshphysical_frag:Qg,meshtoon_vert:e2,meshtoon_frag:t2,points_vert:n2,points_frag:i2,shadow_vert:s2,shadow_frag:r2,sprite_vert:o2,sprite_frag:a2},Fe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ui={basic:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:_n([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:_n([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:_n([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:_n([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:_n([Fe.points,Fe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:_n([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:_n([Fe.common,Fe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:_n([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:_n([Fe.sprite,Fe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:_n([Fe.common,Fe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:_n([Fe.lights,Fe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ui.physical={uniforms:_n([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var vc={r:0,b:0,g:0},ws=new Vt,l2=new it;function c2(i,e,t,n,s,r){let o=new Ke(0),a=s===!0?0:1,c,l,h=null,f=0,d=null;function m(v){let w=v.isScene===!0?v.background:null;if(w&&w.isTexture){let M=v.backgroundBlurriness>0;w=e.get(w,M)}return w}function x(v){let w=!1,M=m(v);M===null?g(o,a):M&&M.isColor&&(g(M,1),w=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(v,w){let M=m(w);M&&(M.isCubeTexture||M.mapping===Oo)?(l===void 0&&(l=new Je(new Ht(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ss(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),ws.copy(w.backgroundRotation),ws.x*=-1,ws.y*=-1,ws.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ws.y*=-1,ws.z*=-1),l.material.uniforms.envMap.value=M,l.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l2.makeRotationFromEuler(ws)),l.material.toneMapped=pt.getTransfer(M.colorSpace)!==gt,(h!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Je(new kt(2,2),new xn({name:"BackgroundMaterial",uniforms:Ss(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=pt.getTransfer(M.colorSpace)!==gt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,w){v.getRGB(vc,r0(i)),t.buffers.color.setClear(vc.r,vc.g,vc.b,w,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,w=1){o.set(v),a=w,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:x,addToRenderList:E,dispose:p}}function h2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(N,J,ee,j,L){let z=!1,u=f(N,j,ee,J);r!==u&&(r=u,l(r.object)),z=m(N,j,ee,L),z&&x(N,j,ee,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(N,J,ee,j),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function f(N,J,ee,j){let L=j.wireframe===!0,z=n[J.id];z===void 0&&(z={},n[J.id]=z);let u=N.isInstancedMesh===!0?N.id:0,b=z[u];b===void 0&&(b={},z[u]=b);let A=b[ee.id];A===void 0&&(A={},b[ee.id]=A);let V=A[L];return V===void 0&&(V=d(c()),A[L]=V),V}function d(N){let J=[],ee=[],j=[];for(let L=0;L<t;L++)J[L]=0,ee[L]=0,j[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ee,attributeDivisors:j,object:N,attributes:{},index:null}}function m(N,J,ee,j){let L=r.attributes,z=J.attributes,u=0,b=ee.getAttributes();for(let A in b)if(b[A].location>=0){let Q=L[A],ce=z[A];if(ce===void 0&&(A==="instanceMatrix"&&N.instanceMatrix&&(ce=N.instanceMatrix),A==="instanceColor"&&N.instanceColor&&(ce=N.instanceColor)),Q===void 0||Q.attribute!==ce||ce&&Q.data!==ce.data)return!0;u++}return r.attributesNum!==u||r.index!==j}function x(N,J,ee,j){let L={},z=J.attributes,u=0,b=ee.getAttributes();for(let A in b)if(b[A].location>=0){let Q=z[A];Q===void 0&&(A==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),A==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor));let ce={};ce.attribute=Q,Q&&Q.data&&(ce.data=Q.data),L[A]=ce,u++}r.attributes=L,r.attributesNum=u,r.index=j}function E(){let N=r.newAttributes;for(let J=0,ee=N.length;J<ee;J++)N[J]=0}function g(N){p(N,0)}function p(N,J){let ee=r.newAttributes,j=r.enabledAttributes,L=r.attributeDivisors;ee[N]=1,j[N]===0&&(i.enableVertexAttribArray(N),j[N]=1),L[N]!==J&&(i.vertexAttribDivisor(N,J),L[N]=J)}function v(){let N=r.newAttributes,J=r.enabledAttributes;for(let ee=0,j=J.length;ee<j;ee++)J[ee]!==N[ee]&&(i.disableVertexAttribArray(ee),J[ee]=0)}function w(N,J,ee,j,L,z,u){u===!0?i.vertexAttribIPointer(N,J,ee,L,z):i.vertexAttribPointer(N,J,ee,j,L,z)}function M(N,J,ee,j){E();let L=j.attributes,z=ee.getAttributes(),u=J.defaultAttributeValues;for(let b in z){let A=z[b];if(A.location>=0){let V=L[b];if(V===void 0&&(b==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),b==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),V!==void 0){let Q=V.normalized,ce=V.itemSize,xe=e.get(V);if(xe===void 0)continue;let Pe=xe.buffer,He=xe.type,ue=xe.bytesPerElement,Ee=He===i.INT||He===i.UNSIGNED_INT||V.gpuType===Ll;if(V.isInterleavedBufferAttribute){let Ae=V.data,de=Ae.stride,we=V.offset;if(Ae.isInstancedInterleavedBuffer){for(let Ce=0;Ce<A.locationSize;Ce++)p(A.location+Ce,Ae.meshPerAttribute);N.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Ce=0;Ce<A.locationSize;Ce++)g(A.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Ce=0;Ce<A.locationSize;Ce++)w(A.location+Ce,ce/A.locationSize,He,Q,de*ue,(we+ce/A.locationSize*Ce)*ue,Ee)}else{if(V.isInstancedBufferAttribute){for(let Ae=0;Ae<A.locationSize;Ae++)p(A.location+Ae,V.meshPerAttribute);N.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Ae=0;Ae<A.locationSize;Ae++)g(A.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Ae=0;Ae<A.locationSize;Ae++)w(A.location+Ae,ce/A.locationSize,He,Q,ce*ue,ce/A.locationSize*Ae*ue,Ee)}}else if(u!==void 0){let Q=u[b];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(A.location,Q);break;case 3:i.vertexAttrib3fv(A.location,Q);break;case 4:i.vertexAttrib4fv(A.location,Q);break;default:i.vertexAttrib1fv(A.location,Q)}}}}v()}function _(){R();for(let N in n){let J=n[N];for(let ee in J){let j=J[ee];for(let L in j){let z=j[L];for(let u in z)h(z[u].object),delete z[u];delete j[L]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let J=n[N.id];for(let ee in J){let j=J[ee];for(let L in j){let z=j[L];for(let u in z)h(z[u].object),delete z[u];delete j[L]}}delete n[N.id]}function C(N){for(let J in n){let ee=n[J];for(let j in ee){let L=ee[j];if(L[N.id]===void 0)continue;let z=L[N.id];for(let u in z)h(z[u].object),delete z[u];delete L[N.id]}}}function y(N){for(let J in n){let ee=n[J],j=N.isInstancedMesh===!0?N.id:0,L=ee[j];if(L!==void 0){for(let z in L){let u=L[z];for(let b in u)h(u[b].object),delete u[b];delete L[z]}delete ee[j],Object.keys(ee).length===0&&delete n[J]}}}function R(){F(),o=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:F,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfObject:y,releaseStatesOfProgram:C,initAttributes:E,enableAttribute:g,disableUnusedAttributes:v}}function u2(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),t.update(h,n,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x];t.update(m,n,1)}function c(l,h,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let x=0;for(let E=0;E<f;E++)x+=h[E]*d[E];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function f2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==Vn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let y=C===ci&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==wn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zn&&!y)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(tt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:M,maxSamples:_,samples:S}}function d2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ii,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){let x=f.clippingPlanes,E=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,w=v*4,M=p.clippingState||null;c.value=M,M=h(x,d,w,m);for(let _=0;_!==w;++_)M[_]=t[_];p.clippingState=M,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,m,x){let E=f!==null?f.length:0,g=null;if(E!==0){if(g=c.value,x!==!0||g===null){let p=m+E*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,M=m;w!==E;++w,M+=4)o.copy(f[w]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,g}}var Ki=4,Df=[.125,.215,.35,.446,.526,.582],Es=20,p2=256,Go=new wr,Lf=new Ke,c0=null,h0=0,u0=0,f0=!1,m2=new B,Pr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=m2}=r;c0=this._renderer.getRenderTarget(),h0=this._renderer.getActiveCubeFace(),u0=this._renderer.getActiveMipmapLevel(),f0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(c0,h0,u0),this._renderer.xr.enabled=f0,e.scissorTest=!1,Cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),c0=this._renderer.getRenderTarget(),h0=this._renderer.getActiveCubeFace(),u0=this._renderer.getActiveMipmapLevel(),f0=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kt,minFilter:Kt,generateMipmaps:!1,type:ci,format:Vn,colorSpace:ps,depthBuffer:!1},s=Uf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=g2(r)),this._blurMaterial=_2(r,e,t),this._ggxMaterial=x2(r,e,t)}return s}_compileMaterial(e){let t=new Je(new xt,e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,n,s,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Lf),f.toneMapping=jn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Je(new Ht,new qt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1})));let E=this._backgroundBox,g=E.material,p=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,p=!0):(g.color.copy(Lf),p=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[w],r.y,r.z)):M===1?(c.up.set(0,0,l[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[w],r.z)):(c.up.set(0,l[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[w]));let _=this._cubeSize;Cr(s,M*_,w>2?_:0,_,_),f.setRenderTarget(s),p&&f.render(E,c),f.render(e,c)}f.toneMapping=m,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$i||e.mapping===vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Cr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Go)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let c=o.uniforms,l=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),f=Math.sqrt(l*l-h*h),d=0+l*1.25,m=f*d,{_lodMax:x}=this,E=this._sizeLods[n],g=3*E*(n>x-Ki?n-x+Ki:0),p=4*(this._cubeSize-E);c.envMap.value=e.texture,c.roughness.value=m,c.mipInt.value=x-t,Cr(r,g,p,3*E,2*E),s.setRenderTarget(r),s.render(a,Go),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=x-n,Cr(e,g,p,3*E,2*E),s.setRenderTarget(e),s.render(a,Go)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&et("blur direction must be either latitudinal or longitudinal!");let h=3,f=this._lodMeshes[s];f.material=l;let d=l.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Es-1),E=r/x,g=isFinite(r)?1+Math.floor(h*E):Es;g>Es&&tt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);let p=[],v=0;for(let C=0;C<Es;++C){let y=C/E,R=Math.exp(-y*y/2);p.push(R),C===0?v+=R:C<g&&(v+=2*R)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=x,d.mipInt.value=w-n;let M=this._sizeLods[s],_=3*M*(s>w-Ki?s-w+Ki:0),S=4*(this._cubeSize-M);Cr(t,_,S,3*M,2*M),c.setRenderTarget(t),c.render(f,Go)}};function g2(i){let e=[],t=[],n=[],s=i,r=i-Ki+1+Df.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ki?c=Df[o-i+Ki-1]:o===0&&(c=0),t.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,x=6,E=3,g=2,p=1,v=new Float32Array(E*x*m),w=new Float32Array(g*x*m),M=new Float32Array(p*x*m);for(let S=0;S<m;S++){let C=S%3*2/3-1,y=S>2?0:-1,R=[C,y,0,C+2/3,y,0,C+2/3,y+1,0,C,y,0,C+2/3,y+1,0,C,y+1,0];v.set(R,E*x*S),w.set(d,g*x*S);let F=[S,S,S,S,S,S];M.set(F,p*x*S)}let _=new xt;_.setAttribute("position",new It(v,E)),_.setAttribute("uv",new It(w,g)),_.setAttribute("faceIndex",new It(M,p)),n.push(new Je(_,null)),s>Ki&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Uf(i,e,t){let n=new gn(i,e,t);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function x2(i,e,t){return new xn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:p2,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function _2(i,e,t){let n=new Float32Array(Es),s=new B(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Nf(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ff(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Tc(){return`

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
	`}var Sc=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:li});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=Kt),new Al(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function b2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Il||m===Pl)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let E=new Sc(x.height);return E.fromEquirectangularTexture(i,d),e.set(d,E),d.addEventListener("dispose",l),a(E.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let m=d.mapping,x=m===Il||m===Pl,E=m===$i||m===vs;if(x||E){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Pr(i)),g=x?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return x&&v&&v.height>0||E&&v&&c(v)?(n===null&&(n=new Pr(i)),g=x?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,m){return m===Il?d.mapping=$i:m===Pl&&(d.mapping=vs),d}function c(d){let m=0,x=6;for(let E=0;E<x;E++)d[E]!==void 0&&m++;return m===x}function l(d){let m=d.target;m.removeEventListener("dispose",l);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(d){let m=d.target;m.removeEventListener("dispose",h);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function y2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&oo("WebGLRenderer: "+n+" extension not supported."),s}}}function v2(i,e,t,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function l(f){let d=[],m=f.index,x=f.attributes.position,E=0;if(x===void 0)return;if(m!==null){let v=m.array;E=m.version;for(let w=0,M=v.length;w<M;w+=3){let _=v[w+0],S=v[w+1],C=v[w+2];d.push(_,S,S,C,C,_)}}else{let v=x.array;E=x.version;for(let w=0,M=v.length/3-1;w<M;w+=3){let _=w+0,S=w+1,C=w+2;d.push(_,S,S,C,C,_)}}let g=new(x.count>=65535?uo:ho)(d,1);g.version=E;let p=r.get(f);p&&e.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function M2(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*o),t.update(m,n,1)}function l(d,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,d*o,x),t.update(m,n,x))}function h(d,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,n,1)}function f(d,m,x,E){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],E[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,E,0,x);let p=0;for(let v=0;v<x;v++)p+=m[v]*E[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function S2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:et("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w2(i,e,t){let n=new WeakMap,s=new Ut;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let R=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,E=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;m===!0&&(w=1),x===!0&&(w=2),E===!0&&(w=3);let M=a.attributes.position.count*w,_=1;M>e.maxTextureSize&&(_=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*_*4*f),C=new lo(S,M,_,f);C.type=zn,C.needsUpdate=!0;let y=w*4;for(let F=0;F<f;F++){let N=g[F],J=p[F],ee=v[F],j=M*_*4*F;for(let L=0;L<N.count;L++){let z=L*y;m===!0&&(s.fromBufferAttribute(N,L),S[j+z+0]=s.x,S[j+z+1]=s.y,S[j+z+2]=s.z,S[j+z+3]=0),x===!0&&(s.fromBufferAttribute(J,L),S[j+z+4]=s.x,S[j+z+5]=s.y,S[j+z+6]=s.z,S[j+z+7]=0),E===!0&&(s.fromBufferAttribute(ee,L),S[j+z+8]=s.x,S[j+z+9]=s.y,S[j+z+10]=s.z,S[j+z+11]=ee.itemSize===4?s.w:1)}}d={count:f,texture:C,size:new Re(M,_)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let E=0;E<l.length;E++)m+=l[E];let x=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function T2(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,f=l.geometry,d=e.get(l,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return d}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var E2={[Wh]:"LINEAR_TONE_MAPPING",[Xh]:"REINHARD_TONE_MAPPING",[qh]:"CINEON_TONE_MAPPING",[Fo]:"ACES_FILMIC_TONE_MAPPING",[$h]:"AGX_TONE_MAPPING",[Zh]:"NEUTRAL_TONE_MAPPING",[Yh]:"CUSTOM_TONE_MAPPING"};function A2(i,e,t,n,s){let r=new gn(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new gn(e,t,{type:ci,depthBuffer:!1,stencilBuffer:!1}),a=new xt;a.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new nt([0,2,0,0,2,0],2));let c=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),l=new Je(a,c),h=new wr(-1,1,1,-1,0,1),f=null,d=null,m=!1,x,E=null,g=[],p=!1;this.setSize=function(v,w){r.setSize(v,w),o.setSize(v,w);for(let M=0;M<g.length;M++){let _=g[M];_.setSize&&_.setSize(v,w)}},this.setEffects=function(v){g=v,p=g.length>0&&g[0].isRenderPass===!0;let w=r.width,M=r.height;for(let _=0;_<g.length;_++){let S=g[_];S.setSize&&S.setSize(w,M)}},this.begin=function(v,w){if(m||v.toneMapping===jn&&g.length===0)return!1;if(E=w,w!==null){let M=w.width,_=w.height;(r.width!==M||r.height!==_)&&this.setSize(M,_)}return p===!1&&v.setRenderTarget(r),x=v.toneMapping,v.toneMapping=jn,!0},this.hasRenderPass=function(){return p},this.end=function(v,w){v.toneMapping=x,m=!0;let M=r,_=o;for(let S=0;S<g.length;S++){let C=g[S];if(C.enabled!==!1&&(C.render(v,_,M,w),C.needsSwap!==!1)){let y=M;M=_,_=y}}if(f!==v.outputColorSpace||d!==v.toneMapping){f=v.outputColorSpace,d=v.toneMapping,c.defines={},pt.getTransfer(f)===gt&&(c.defines.SRGB_TRANSFER="");let S=E2[d];S&&(c.defines[S]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=M.texture,v.setRenderTarget(E),v.render(l,h),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),c.dispose()}}var td=new Mn,m0=new Gi(1,1),nd=new lo,id=new il,sd=new go,Of=[],kf=[],Bf=new Float32Array(16),zf=new Float32Array(9),Vf=new Float32Array(4);function Dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Of[s];if(r===void 0&&(r=new Float32Array(s),Of[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ec(i,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function I2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function P2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function D2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),en(t,n)}}function L2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;zf.set(n),i.uniformMatrix3fv(this.addr,!1,zf),en(t,n)}}function U2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Bf.set(n),i.uniformMatrix4fv(this.addr,!1,Bf),en(t,n)}}function N2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function O2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function k2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function B2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function V2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function H2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function G2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(m0.compareFunction=t.isReversedDepthBuffer()?yc:bc,r=m0):r=td,t.setTexture2D(e||r,s)}function W2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||id,s)}function X2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sd,s)}function q2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nd,s)}function Y2(i){switch(i){case 5126:return R2;case 35664:return C2;case 35665:return I2;case 35666:return P2;case 35674:return D2;case 35675:return L2;case 35676:return U2;case 5124:case 35670:return N2;case 35667:case 35671:return F2;case 35668:case 35672:return O2;case 35669:case 35673:return k2;case 5125:return B2;case 36294:return z2;case 36295:return V2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return G2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}function $2(i,e){i.uniform1fv(this.addr,e)}function Z2(i,e){let t=Dr(e,this.size,2);i.uniform2fv(this.addr,t)}function J2(i,e){let t=Dr(e,this.size,3);i.uniform3fv(this.addr,t)}function K2(i,e){let t=Dr(e,this.size,4);i.uniform4fv(this.addr,t)}function j2(i,e){let t=Dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q2(i,e){let t=Dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ex(i,e){let t=Dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tx(i,e){i.uniform1iv(this.addr,e)}function nx(i,e){i.uniform2iv(this.addr,e)}function ix(i,e){i.uniform3iv(this.addr,e)}function sx(i,e){i.uniform4iv(this.addr,e)}function rx(i,e){i.uniform1uiv(this.addr,e)}function ox(i,e){i.uniform2uiv(this.addr,e)}function ax(i,e){i.uniform3uiv(this.addr,e)}function lx(i,e){i.uniform4uiv(this.addr,e)}function cx(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=m0:o=td;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function hx(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||id,r[o])}function ux(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||sd,r[o])}function fx(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||nd,r[o])}function dx(i){switch(i){case 5126:return $2;case 35664:return Z2;case 35665:return J2;case 35666:return K2;case 35674:return j2;case 35675:return Q2;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var g0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y2(t.type)}},x0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dx(t.type)}},_0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},d0=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function px(i,e,t){let n=i.name,s=n.length;for(d0.lastIndex=0;;){let r=d0.exec(n),o=d0.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hf(t,l===void 0?new g0(a,i,e):new x0(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new _0(a),Hf(t,f)),t=f}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);px(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mx=37297,gx=0;function xx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Wf=new at;function _x(i){pt._getMatrix(Wf,pt.workingColorSpace,i);let e=`mat3( ${Wf.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case io:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xx(i.getShaderSource(e),a)}else return r}function bx(i,e){let t=_x(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var yx={[Wh]:"Linear",[Xh]:"Reinhard",[qh]:"Cineon",[Fo]:"ACESFilmic",[$h]:"AgX",[Zh]:"Neutral",[Yh]:"Custom"};function vx(i,e){let t=yx[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new B;function Mx(){pt.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function wx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Xo(i){return i!==""}function qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function b0(i){return i.replace(Ex,Rx)}var Ax=new Map;function Rx(i,e){let t=lt[e];if(t===void 0){let n=Ax.get(e);if(n!==void 0)t=lt[n],tt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return b0(t)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Cx,Ix)}function Ix(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Px={[bs]:"SHADOWMAP_TYPE_PCF",[Er]:"SHADOWMAP_TYPE_VSM"};function Dx(i){return Px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lx={[$i]:"ENVMAP_TYPE_CUBE",[vs]:"ENVMAP_TYPE_CUBE",[Oo]:"ENVMAP_TYPE_CUBE_UV"};function Ux(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Lx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var Nx={[vs]:"ENVMAP_MODE_REFRACTION"};function Fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ox={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[cf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function kx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ox[i.combine]||"ENVMAP_BLENDING_NONE"}function Bx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function zx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Dx(t),l=Ux(t),h=Fx(t),f=kx(t),d=Bx(t),m=Sx(t),x=wx(r),E=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Xo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Xo).join(`
`),p.length>0&&(p+=`
`)):(g=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),p=[Zf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?lt.tonemapping_pars_fragment:"",t.toneMapping!==jn?vx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,bx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),o=b0(o),o=qf(o,t),o=Yf(o,t),a=b0(a),a=qf(a,t),a=Yf(a,t),o=$f(o),a=$f(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===i0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===i0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=v+g+o,M=v+p+a,_=Gf(s,s.VERTEX_SHADER,w),S=Gf(s,s.FRAGMENT_SHADER,M);s.attachShader(E,_),s.attachShader(E,S),t.index0AttributeName!==void 0?s.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(E,0,"position"),s.linkProgram(E);function C(N){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(E)||"",ee=s.getShaderInfoLog(_)||"",j=s.getShaderInfoLog(S)||"",L=J.trim(),z=ee.trim(),u=j.trim(),b=!0,A=!0;if(s.getProgramParameter(E,s.LINK_STATUS)===!1)if(b=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,E,_,S);else{let V=Xf(s,_,"vertex"),Q=Xf(s,S,"fragment");et("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(E,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+L+`
`+V+`
`+Q)}else L!==""?tt("WebGLProgram: Program Info Log:",L):(z===""||u==="")&&(A=!1);A&&(N.diagnostics={runnable:b,programLog:L,vertexShader:{log:z,prefix:g},fragmentShader:{log:u,prefix:p}})}s.deleteShader(_),s.deleteShader(S),y=new Ir(s,E),R=Tx(s,E)}let y;this.getUniforms=function(){return y===void 0&&C(this),y};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(E,mx)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=_,this.fragmentShader=S,this}var Vx=0,y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new v0(e),t.set(e,n)),n}},v0=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};function Hx(i,e,t,n,s,r){let o=new cr,a=new y0,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,d=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function E(y,R,F,N,J){let ee=N.fog,j=J.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?N.environment:null,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,u=e.get(y.envMap||L,z),b=u&&u.mapping===Oo?u.image.height:null,A=m[y.type];y.precision!==null&&(d=n.getMaxPrecision(y.precision),d!==y.precision&&tt("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let V=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Q=V!==void 0?V.length:0,ce=0;j.morphAttributes.position!==void 0&&(ce=1),j.morphAttributes.normal!==void 0&&(ce=2),j.morphAttributes.color!==void 0&&(ce=3);let xe,Pe,He,ue;if(A){let ke=ui[A];xe=ke.vertexShader,Pe=ke.fragmentShader}else xe=y.vertexShader,Pe=y.fragmentShader,a.update(y),He=a.getVertexShaderID(y),ue=a.getFragmentShaderID(y);let Ee=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),de=J.isInstancedMesh===!0,we=J.isBatchedMesh===!0,Ce=!!y.map,Oe=!!y.matcap,q=!!u,k=!!y.aoMap,ne=!!y.lightMap,G=!!y.bumpMap,re=!!y.normalMap,D=!!y.displacementMap,Se=!!y.emissiveMap,ye=!!y.metalnessMap,be=!!y.roughnessMap,ge=y.anisotropy>0,I=y.clearcoat>0,T=y.dispersion>0,Y=y.iridescence>0,U=y.sheen>0,O=y.transmission>0,H=ge&&!!y.anisotropyMap,ie=I&&!!y.clearcoatMap,Z=I&&!!y.clearcoatNormalMap,pe=I&&!!y.clearcoatRoughnessMap,ve=Y&&!!y.iridescenceMap,oe=Y&&!!y.iridescenceThicknessMap,Me=U&&!!y.sheenColorMap,Te=U&&!!y.sheenRoughnessMap,De=!!y.specularMap,ae=!!y.specularColorMap,Ne=!!y.specularIntensityMap,X=O&&!!y.transmissionMap,Ie=O&&!!y.thicknessMap,W=!!y.gradientMap,K=!!y.alphaMap,te=y.alphaTest>0,$=!!y.alphaHash,me=!!y.extensions,fe=jn;y.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(fe=i.toneMapping);let Le={shaderID:A,shaderType:y.type,shaderName:y.name,vertexShader:xe,fragmentShader:Pe,defines:y.defines,customVertexShaderID:He,customFragmentShaderID:ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:we,batchingColor:we&&J._colorsTexture!==null,instancing:de,instancingColor:de&&J.instanceColor!==null,instancingMorph:de&&J.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ps,alphaToCoverage:!!y.alphaToCoverage,map:Ce,matcap:Oe,envMap:q,envMapMode:q&&u.mapping,envMapCubeUVHeight:b,aoMap:k,lightMap:ne,bumpMap:G,normalMap:re,displacementMap:D,emissiveMap:Se,normalMapObjectSpace:re&&y.normalMapType===df,normalMapTangentSpace:re&&y.normalMapType===_c,metalnessMap:ye,roughnessMap:be,anisotropy:ge,anisotropyMap:H,clearcoat:I,clearcoatMap:ie,clearcoatNormalMap:Z,clearcoatRoughnessMap:pe,dispersion:T,iridescence:Y,iridescenceMap:ve,iridescenceThicknessMap:oe,sheen:U,sheenColorMap:Me,sheenRoughnessMap:Te,specularMap:De,specularColorMap:ae,specularIntensityMap:Ne,transmission:O,transmissionMap:X,thicknessMap:Ie,gradientMap:W,opaque:y.transparent===!1&&y.blending===fs&&y.alphaToCoverage===!1,alphaMap:K,alphaTest:te,alphaHash:$,combine:y.combine,mapUv:Ce&&x(y.map.channel),aoMapUv:k&&x(y.aoMap.channel),lightMapUv:ne&&x(y.lightMap.channel),bumpMapUv:G&&x(y.bumpMap.channel),normalMapUv:re&&x(y.normalMap.channel),displacementMapUv:D&&x(y.displacementMap.channel),emissiveMapUv:Se&&x(y.emissiveMap.channel),metalnessMapUv:ye&&x(y.metalnessMap.channel),roughnessMapUv:be&&x(y.roughnessMap.channel),anisotropyMapUv:H&&x(y.anisotropyMap.channel),clearcoatMapUv:ie&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Z&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(y.sheenRoughnessMap.channel),specularMapUv:De&&x(y.specularMap.channel),specularColorMapUv:ae&&x(y.specularColorMap.channel),specularIntensityMapUv:Ne&&x(y.specularIntensityMap.channel),transmissionMapUv:X&&x(y.transmissionMap.channel),thicknessMapUv:Ie&&x(y.thicknessMap.channel),alphaMapUv:K&&x(y.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(re||ge),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!j.attributes.uv&&(Ce||K),fog:!!ee,useFog:y.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||j.attributes.normal===void 0&&re===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ae,skinning:J.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:ce,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:Ce&&y.map.isVideoTexture===!0&&pt.getTransfer(y.map.colorSpace)===gt,decodeVideoTextureEmissive:Se&&y.emissiveMap.isVideoTexture===!0&&pt.getTransfer(y.emissiveMap.colorSpace)===gt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===vt,flipSided:y.side===$t,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:me&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&y.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function g(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let F in y.defines)R.push(F),R.push(y.defines[F]);return y.isRawShaderMaterial===!1&&(p(R,y),v(R,y),R.push(i.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function p(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapCubeUVHeight),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.morphAttributeCount),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function v(y,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),y.push(o.mask)}function w(y){let R=m[y.type],F;if(R){let N=ui[R];F=If.clone(N.uniforms)}else F=y.uniforms;return F}function M(y,R){let F=h.get(R);return F!==void 0?++F.usedTimes:(F=new zx(i,R,y,s),l.push(F),h.set(R,F)),F}function _(y){if(--y.usedTimes===0){let R=l.indexOf(y);l[R]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function C(){a.dispose()}return{getParameters:E,getProgramCacheKey:g,getUniforms:w,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:l,dispose:C}}function Gx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,x,E,g,p){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:m,material:x,materialVariant:o(d),groupOrder:E,renderOrder:d.renderOrder,z:g,group:p},i[e]=v):(v.id=d.id,v.object=d,v.geometry=m,v.material=x,v.materialVariant=o(d),v.groupOrder=E,v.renderOrder=d.renderOrder,v.z=g,v.group=p),e++,v}function c(d,m,x,E,g,p){let v=a(d,m,x,E,g,p);x.transmission>0?n.push(v):x.transparent===!0?s.push(v):t.push(v)}function l(d,m,x,E,g,p){let v=a(d,m,x,E,g,p);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(d,m){t.length>1&&t.sort(d||Wx),n.length>1&&n.sort(m||Jf),s.length>1&&s.sort(m||Jf)}function f(){for(let d=e,m=i.length;d<m;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Xx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kf,i.set(n,[o])):s>=r.length?(o=new Kf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ke};break;case"SpotLight":t={position:new B,direction:new B,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $x=0;function Zx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jx(i){let e=new qx,t=Yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let s=new B,r=new it,o=new it;function a(l){let h=0,f=0,d=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let m=0,x=0,E=0,g=0,p=0,v=0,w=0,M=0,_=0,S=0,C=0;l.sort(Zx);for(let R=0,F=l.length;R<F;R++){let N=l[R],J=N.color,ee=N.intensity,j=N.distance,L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ms?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=J.r*ee,f+=J.g*ee,d+=J.b*ee;else if(N.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(N.sh.coefficients[z],ee);C++}else if(N.isDirectionalLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let u=N.shadow,b=t.get(N);b.shadowIntensity=u.intensity,b.shadowBias=u.bias,b.shadowNormalBias=u.normalBias,b.shadowRadius=u.radius,b.shadowMapSize=u.mapSize,n.directionalShadow[m]=b,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=N.shadow.matrix,v++}n.directional[m]=z,m++}else if(N.isSpotLight){let z=e.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(J).multiplyScalar(ee),z.distance=j,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,n.spot[E]=z;let u=N.shadow;if(N.map&&(n.spotLightMap[_]=N.map,_++,u.updateMatrices(N),N.castShadow&&S++),n.spotLightMatrix[E]=u.matrix,N.castShadow){let b=t.get(N);b.shadowIntensity=u.intensity,b.shadowBias=u.bias,b.shadowNormalBias=u.normalBias,b.shadowRadius=u.radius,b.shadowMapSize=u.mapSize,n.spotShadow[E]=b,n.spotShadowMap[E]=L,M++}E++}else if(N.isRectAreaLight){let z=e.get(N);z.color.copy(J).multiplyScalar(ee),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=z,g++}else if(N.isPointLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){let u=N.shadow,b=t.get(N);b.shadowIntensity=u.intensity,b.shadowBias=u.bias,b.shadowNormalBias=u.normalBias,b.shadowRadius=u.radius,b.shadowMapSize=u.mapSize,b.shadowCameraNear=u.camera.near,b.shadowCameraFar=u.camera.far,n.pointShadow[x]=b,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=N.shadow.matrix,w++}n.point[x]=z,x++}else if(N.isHemisphereLight){let z=e.get(N);z.skyColor.copy(N.color).multiplyScalar(ee),z.groundColor.copy(N.groundColor).multiplyScalar(ee),n.hemi[p]=z,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Fe.LTC_FLOAT_1,n.rectAreaLTC2=Fe.LTC_FLOAT_2):(n.rectAreaLTC1=Fe.LTC_HALF_1,n.rectAreaLTC2=Fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let y=n.hash;(y.directionalLength!==m||y.pointLength!==x||y.spotLength!==E||y.rectAreaLength!==g||y.hemiLength!==p||y.numDirectionalShadows!==v||y.numPointShadows!==w||y.numSpotShadows!==M||y.numSpotMaps!==_||y.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=E,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+_-S,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=C,y.directionalLength=m,y.pointLength=x,y.spotLength=E,y.rectAreaLength=g,y.hemiLength=p,y.numDirectionalShadows=v,y.numPointShadows=w,y.numSpotShadows=M,y.numSpotMaps=_,y.numLightProbes=C,n.version=$x++)}function c(l,h){let f=0,d=0,m=0,x=0,E=0,g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let w=l[p];if(w.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),f++}else if(w.isSpotLight){let M=n.spot[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(w.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let M=n.hemi[E];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(g),E++}}}return{setup:a,setupView:c,state:n}}function jf(i){let e=new Jx(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Kx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new jf(i),e.set(s,[a])):r>=o.length?(a=new jf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`,e_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],t_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Qf=new it,Wo=new B,p0=new B;function n_(i,e,t){let n=new pr,s=new Re,r=new Re,o=new Ut,a=new ml,c=new gl,l={},h=t.maxTextureSize,f={[Mi]:$t,[$t]:Mi,[vt]:vt},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:jx,fragmentShader:Qx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new xt;x.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Je(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let p=this.type;this.render=function(S,C,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Gu&&(tt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=bs);let R=i.getRenderTarget(),F=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),J=i.state;J.setBlending(li),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let ee=p!==this.type;ee&&C.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(L=>L.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,L=S.length;j<L;j++){let z=S[j],u=z.shadow;if(u===void 0){tt("WebGLShadowMap:",z,"has no shadow.");continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;s.copy(u.mapSize);let b=u.getFrameExtents();s.multiply(b),r.copy(u.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/b.x),s.x=r.x*b.x,u.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/b.y),s.y=r.y*b.y,u.mapSize.y=r.y));let A=i.state.buffers.depth.getReversed();if(u.camera._reversedDepth=A,u.map===null||ee===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===Er){if(z.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}u.map=new gn(s.x,s.y,{format:Ms,type:ci,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),u.map.texture.name=z.name+".shadowMap",u.map.depthTexture=new Gi(s.x,s.y,zn),u.map.depthTexture.name=z.name+".shadowMapDepth",u.map.depthTexture.format=ai,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=on,u.map.depthTexture.magFilter=on}else z.isPointLight?(u.map=new Sc(s.x),u.map.depthTexture=new al(s.x,Qn)):(u.map=new gn(s.x,s.y),u.map.depthTexture=new Gi(s.x,s.y,Qn)),u.map.depthTexture.name=z.name+".shadowMap",u.map.depthTexture.format=ai,this.type===bs?(u.map.depthTexture.compareFunction=A?yc:bc,u.map.depthTexture.minFilter=Kt,u.map.depthTexture.magFilter=Kt):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=on,u.map.depthTexture.magFilter=on);u.camera.updateProjectionMatrix()}let V=u.map.isWebGLCubeRenderTarget?6:1;for(let Q=0;Q<V;Q++){if(u.map.isWebGLCubeRenderTarget)i.setRenderTarget(u.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(u.map),i.clear());let ce=u.getViewport(Q);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),J.viewport(o)}if(z.isPointLight){let ce=u.camera,xe=u.matrix,Pe=z.distance||ce.far;Pe!==ce.far&&(ce.far=Pe,ce.updateProjectionMatrix()),Wo.setFromMatrixPosition(z.matrixWorld),ce.position.copy(Wo),p0.copy(ce.position),p0.add(e_[Q]),ce.up.copy(t_[Q]),ce.lookAt(p0),ce.updateMatrixWorld(),xe.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Qf.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Qf,ce.coordinateSystem,ce.reversedDepth)}else u.updateMatrices(z);n=u.getFrustum(),M(C,y,u.camera,z,this.type)}u.isPointLightShadow!==!0&&this.type===Er&&v(u,y),u.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(R,F,N)};function v(S,C){let y=e.update(E);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new gn(s.x,s.y,{format:Ms,type:ci})),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(C,null,y,d,E,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(C,null,y,m,E,null)}function w(S,C,y,R){let F=null,N=y.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)F=N;else if(F=y.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let J=F.uuid,ee=C.uuid,j=l[J];j===void 0&&(j={},l[J]=j);let L=j[ee];L===void 0&&(L=F.clone(),j[ee]=L,C.addEventListener("dispose",_)),F=L}if(F.visible=C.visible,F.wireframe=C.wireframe,R===Er?F.side=C.shadowSide!==null?C.shadowSide:C.side:F.side=C.shadowSide!==null?C.shadowSide:f[C.side],F.alphaMap=C.alphaMap,F.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,F.map=C.map,F.clipShadows=C.clipShadows,F.clippingPlanes=C.clippingPlanes,F.clipIntersection=C.clipIntersection,F.displacementMap=C.displacementMap,F.displacementScale=C.displacementScale,F.displacementBias=C.displacementBias,F.wireframeLinewidth=C.wireframeLinewidth,F.linewidth=C.linewidth,y.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let J=i.properties.get(F);J.light=y}return F}function M(S,C,y,R,F){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Er)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,S.matrixWorld);let ee=e.update(S),j=S.material;if(Array.isArray(j)){let L=ee.groups;for(let z=0,u=L.length;z<u;z++){let b=L[z],A=j[b.materialIndex];if(A&&A.visible){let V=w(S,A,R,F);S.onBeforeShadow(i,S,C,y,ee,V,b),i.renderBufferDirect(y,null,ee,V,S,b),S.onAfterShadow(i,S,C,y,ee,V,b)}}}else if(j.visible){let L=w(S,j,R,F);S.onBeforeShadow(i,S,C,y,ee,L,null),i.renderBufferDirect(y,null,ee,L,S,null),S.onAfterShadow(i,S,C,y,ee,L,null)}}let J=S.children;for(let ee=0,j=J.length;ee<j;ee++)M(J[ee],C,y,R,F)}function _(S){S.target.removeEventListener("dispose",_);for(let y in l){let R=l[y],F=S.target.uuid;F in R&&(R[F].dispose(),delete R[F])}}}function i_(i,e){function t(){let X=!1,Ie=new Ut,W=null,K=new Ut(0,0,0,0);return{setMask:function(te){W!==te&&!X&&(i.colorMask(te,te,te,te),W=te)},setLocked:function(te){X=te},setClear:function(te,$,me,fe,Le){Le===!0&&(te*=fe,$*=fe,me*=fe),Ie.set(te,$,me,fe),K.equals(Ie)===!1&&(i.clearColor(te,$,me,fe),K.copy(Ie))},reset:function(){X=!1,W=null,K.set(-1,0,0,0)}}}function n(){let X=!1,Ie=!1,W=null,K=null,te=null;return{setReversed:function($){if(Ie!==$){let me=e.get("EXT_clip_control");$?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),Ie=$;let fe=te;te=null,this.setClear(fe)}},getReversed:function(){return Ie},setTest:function($){$?Ee(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function($){W!==$&&!X&&(i.depthMask($),W=$)},setFunc:function($){if(Ie&&($=Sf[$]),K!==$){switch($){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=$}},setLocked:function($){X=$},setClear:function($){te!==$&&(te=$,Ie&&($=1-$),i.clearDepth($))},reset:function(){X=!1,W=null,K=null,te=null,Ie=!1}}}function s(){let X=!1,Ie=null,W=null,K=null,te=null,$=null,me=null,fe=null,Le=null;return{setTest:function(ke){X||(ke?Ee(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(ke){Ie!==ke&&!X&&(i.stencilMask(ke),Ie=ke)},setFunc:function(ke,st,Qe){(W!==ke||K!==st||te!==Qe)&&(i.stencilFunc(ke,st,Qe),W=ke,K=st,te=Qe)},setOp:function(ke,st,Qe){($!==ke||me!==st||fe!==Qe)&&(i.stencilOp(ke,st,Qe),$=ke,me=st,fe=Qe)},setLocked:function(ke){X=ke},setClear:function(ke){Le!==ke&&(i.clearStencil(ke),Le=ke)},reset:function(){X=!1,Ie=null,W=null,K=null,te=null,$=null,me=null,fe=null,Le=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,m=[],x=null,E=!1,g=null,p=null,v=null,w=null,M=null,_=null,S=null,C=new Ke(0,0,0),y=0,R=!1,F=null,N=null,J=null,ee=null,j=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,u=0,b=i.getParameter(i.VERSION);b.indexOf("WebGL")!==-1?(u=parseFloat(/^WebGL (\d)/.exec(b)[1]),z=u>=1):b.indexOf("OpenGL ES")!==-1&&(u=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),z=u>=2);let A=null,V={},Q=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),xe=new Ut().fromArray(Q),Pe=new Ut().fromArray(ce);function He(X,Ie,W,K){let te=new Uint8Array(4),$=i.createTexture();i.bindTexture(X,$),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<W;me++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(Ie+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return $}let ue={};ue[i.TEXTURE_2D]=He(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=He(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=He(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=He(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(i.DEPTH_TEST),o.setFunc(ds),G(!1),re(Vh),Ee(i.CULL_FACE),k(li);function Ee(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function Ae(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function de(X,Ie){return f[X]!==Ie?(i.bindFramebuffer(X,Ie),f[X]=Ie,X===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ie),X===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function we(X,Ie){let W=m,K=!1;if(X){W=d.get(Ie),W===void 0&&(W=[],d.set(Ie,W));let te=X.textures;if(W.length!==te.length||W[0]!==i.COLOR_ATTACHMENT0){for(let $=0,me=te.length;$<me;$++)W[$]=i.COLOR_ATTACHMENT0+$;W.length=te.length,K=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,K=!0);K&&i.drawBuffers(W)}function Ce(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let Oe={[zi]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};Oe[Yu]=i.MIN,Oe[$u]=i.MAX;let q={[Zu]:i.ZERO,[Ju]:i.ONE,[Ku]:i.SRC_COLOR,[Ga]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[Qu]:i.DST_ALPHA,[ju]:i.ONE_MINUS_SRC_COLOR,[Wa]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[rf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function k(X,Ie,W,K,te,$,me,fe,Le,ke){if(X===li){E===!0&&(Ae(i.BLEND),E=!1);return}if(E===!1&&(Ee(i.BLEND),E=!0),X!==Wu){if(X!==g||ke!==R){if((p!==zi||M!==zi)&&(i.blendEquation(i.FUNC_ADD),p=zi,M=zi),ke)switch(X){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFunc(i.ONE,i.ONE);break;case Hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",X);break}else switch(X){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",X);break}v=null,w=null,_=null,S=null,C.set(0,0,0),y=0,g=X,R=ke}return}te=te||Ie,$=$||W,me=me||K,(Ie!==p||te!==M)&&(i.blendEquationSeparate(Oe[Ie],Oe[te]),p=Ie,M=te),(W!==v||K!==w||$!==_||me!==S)&&(i.blendFuncSeparate(q[W],q[K],q[$],q[me]),v=W,w=K,_=$,S=me),(fe.equals(C)===!1||Le!==y)&&(i.blendColor(fe.r,fe.g,fe.b,Le),C.copy(fe),y=Le),g=X,R=!1}function ne(X,Ie){X.side===vt?Ae(i.CULL_FACE):Ee(i.CULL_FACE);let W=X.side===$t;Ie&&(W=!W),G(W),X.blending===fs&&X.transparent===!1?k(li):k(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let K=X.stencilWrite;a.setTest(K),K&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Se(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Ee(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function G(X){F!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),F=X)}function re(X){X!==Vu?(Ee(i.CULL_FACE),X!==N&&(X===Vh?i.cullFace(i.BACK):X===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),N=X}function D(X){X!==J&&(z&&i.lineWidth(X),J=X)}function Se(X,Ie,W){X?(Ee(i.POLYGON_OFFSET_FILL),(ee!==Ie||j!==W)&&(ee=Ie,j=W,o.getReversed()&&(Ie=-Ie),i.polygonOffset(Ie,W))):Ae(i.POLYGON_OFFSET_FILL)}function ye(X){X?Ee(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function be(X){X===void 0&&(X=i.TEXTURE0+L-1),A!==X&&(i.activeTexture(X),A=X)}function ge(X,Ie,W){W===void 0&&(A===null?W=i.TEXTURE0+L-1:W=A);let K=V[W];K===void 0&&(K={type:void 0,texture:void 0},V[W]=K),(K.type!==X||K.texture!==Ie)&&(A!==W&&(i.activeTexture(W),A=W),i.bindTexture(X,Ie||ue[X]),K.type=X,K.texture=Ie)}function I(){let X=V[A];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(X){et("WebGLState:",X)}}function Y(){try{i.compressedTexImage3D(...arguments)}catch(X){et("WebGLState:",X)}}function U(){try{i.texSubImage2D(...arguments)}catch(X){et("WebGLState:",X)}}function O(){try{i.texSubImage3D(...arguments)}catch(X){et("WebGLState:",X)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(X){et("WebGLState:",X)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(X){et("WebGLState:",X)}}function Z(){try{i.texStorage2D(...arguments)}catch(X){et("WebGLState:",X)}}function pe(){try{i.texStorage3D(...arguments)}catch(X){et("WebGLState:",X)}}function ve(){try{i.texImage2D(...arguments)}catch(X){et("WebGLState:",X)}}function oe(){try{i.texImage3D(...arguments)}catch(X){et("WebGLState:",X)}}function Me(X){xe.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),xe.copy(X))}function Te(X){Pe.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),Pe.copy(X))}function De(X,Ie){let W=l.get(Ie);W===void 0&&(W=new WeakMap,l.set(Ie,W));let K=W.get(X);K===void 0&&(K=i.getUniformBlockIndex(Ie,X.name),W.set(X,K))}function ae(X,Ie){let K=l.get(Ie).get(X);c.get(Ie)!==K&&(i.uniformBlockBinding(Ie,K,X.__bindingPointIndex),c.set(Ie,K))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},A=null,V={},f={},d=new WeakMap,m=[],x=null,E=!1,g=null,p=null,v=null,w=null,M=null,_=null,S=null,C=new Ke(0,0,0),y=0,R=!1,F=null,N=null,J=null,ee=null,j=null,xe.set(0,0,i.canvas.width,i.canvas.height),Pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:Ae,bindFramebuffer:de,drawBuffers:we,useProgram:Ce,setBlending:k,setMaterial:ne,setFlipSided:G,setCullFace:re,setLineWidth:D,setPolygonOffset:Se,setScissorTest:ye,activeTexture:be,bindTexture:ge,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:Y,texImage2D:ve,texImage3D:oe,updateUBOMapping:De,uniformBlockBinding:ae,texStorage2D:Z,texStorage3D:pe,texSubImage2D:U,texSubImage3D:O,compressedTexSubImage2D:H,compressedTexSubImage3D:ie,scissor:Me,viewport:Te,reset:Ne}}function s_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Re,h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return m?new OffscreenCanvas(I,T):so("canvas")}function E(I,T,Y){let U=1,O=ge(I);if((O.width>Y||O.height>Y)&&(U=Y/Math.max(O.width,O.height)),U<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let H=Math.floor(U*O.width),ie=Math.floor(U*O.height);f===void 0&&(f=x(H,ie));let Z=T?x(H,ie):f;return Z.width=H,Z.height=ie,Z.getContext("2d").drawImage(I,0,0,H,ie),tt("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+H+"x"+ie+")."),Z}else return"data"in I&&tt("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,T,Y,U,O=!1){if(I!==null){if(i[I]!==void 0)return i[I];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let H=T;if(T===i.RED&&(Y===i.FLOAT&&(H=i.R32F),Y===i.HALF_FLOAT&&(H=i.R16F),Y===i.UNSIGNED_BYTE&&(H=i.R8)),T===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(H=i.R8UI),Y===i.UNSIGNED_SHORT&&(H=i.R16UI),Y===i.UNSIGNED_INT&&(H=i.R32UI),Y===i.BYTE&&(H=i.R8I),Y===i.SHORT&&(H=i.R16I),Y===i.INT&&(H=i.R32I)),T===i.RG&&(Y===i.FLOAT&&(H=i.RG32F),Y===i.HALF_FLOAT&&(H=i.RG16F),Y===i.UNSIGNED_BYTE&&(H=i.RG8)),T===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(H=i.RG8UI),Y===i.UNSIGNED_SHORT&&(H=i.RG16UI),Y===i.UNSIGNED_INT&&(H=i.RG32UI),Y===i.BYTE&&(H=i.RG8I),Y===i.SHORT&&(H=i.RG16I),Y===i.INT&&(H=i.RG32I)),T===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(H=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(H=i.RGB16UI),Y===i.UNSIGNED_INT&&(H=i.RGB32UI),Y===i.BYTE&&(H=i.RGB8I),Y===i.SHORT&&(H=i.RGB16I),Y===i.INT&&(H=i.RGB32I)),T===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),Y===i.UNSIGNED_INT&&(H=i.RGBA32UI),Y===i.BYTE&&(H=i.RGBA8I),Y===i.SHORT&&(H=i.RGBA16I),Y===i.INT&&(H=i.RGBA32I)),T===i.RGB&&(Y===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),T===i.RGBA){let ie=O?io:pt.getTransfer(U);Y===i.FLOAT&&(H=i.RGBA32F),Y===i.HALF_FLOAT&&(H=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(H=ie===gt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function M(I,T){let Y;return I?T===null||T===Qn||T===Rr?Y=i.DEPTH24_STENCIL8:T===zn?Y=i.DEPTH32F_STENCIL8:T===Ar&&(Y=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===Rr?Y=i.DEPTH_COMPONENT24:T===zn?Y=i.DEPTH_COMPONENT32F:T===Ar&&(Y=i.DEPTH_COMPONENT16),Y}function _(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==on&&I.minFilter!==Kt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function S(I){let T=I.target;T.removeEventListener("dispose",S),y(T),T.isVideoTexture&&h.delete(T)}function C(I){let T=I.target;T.removeEventListener("dispose",C),F(T)}function y(I){let T=n.get(I);if(T.__webglInit===void 0)return;let Y=I.source,U=d.get(Y);if(U){let O=U[T.__cacheKey];O.usedTimes--,O.usedTimes===0&&R(I),Object.keys(U).length===0&&d.delete(Y)}n.remove(I)}function R(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let Y=I.source,U=d.get(Y);delete U[T.__cacheKey],o.memory.textures--}function F(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(T.__webglFramebuffer[U]))for(let O=0;O<T.__webglFramebuffer[U].length;O++)i.deleteFramebuffer(T.__webglFramebuffer[U][O]);else i.deleteFramebuffer(T.__webglFramebuffer[U]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[U])}else{if(Array.isArray(T.__webglFramebuffer))for(let U=0;U<T.__webglFramebuffer.length;U++)i.deleteFramebuffer(T.__webglFramebuffer[U]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let U=0;U<T.__webglColorRenderbuffer.length;U++)T.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[U]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=I.textures;for(let U=0,O=Y.length;U<O;U++){let H=n.get(Y[U]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(Y[U])}n.remove(I)}let N=0;function J(){N=0}function ee(){let I=N;return I>=s.maxTextures&&tt("WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),N+=1,I}function j(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function L(I,T){let Y=n.get(I);if(I.isVideoTexture&&ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let U=I.image;if(U===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(Y,I,T);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+T)}function z(I,T){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){ue(Y,I,T);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+T)}function u(I,T){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){ue(Y,I,T);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+T)}function b(I,T){let Y=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&Y.__version!==I.version){Ee(Y,I,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+T)}let A={[Vi]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},V={[on]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Dl]:i.LINEAR_MIPMAP_NEAREST,[Zi]:i.LINEAR_MIPMAP_LINEAR},Q={[pf]:i.NEVER,[bf]:i.ALWAYS,[mf]:i.LESS,[bc]:i.LEQUAL,[gf]:i.EQUAL,[yc]:i.GEQUAL,[xf]:i.GREATER,[_f]:i.NOTEQUAL};function ce(I,T){if(T.type===zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Kt||T.magFilter===Dl||T.magFilter===ko||T.magFilter===Zi||T.minFilter===Kt||T.minFilter===Dl||T.minFilter===ko||T.minFilter===Zi)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,A[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,A[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,A[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,V[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==ko&&T.minFilter!==Zi||T.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xe(I,T){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",S));let U=T.source,O=d.get(U);O===void 0&&(O={},d.set(U,O));let H=j(T);if(H!==I.__cacheKey){O[H]===void 0&&(O[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),O[H].usedTimes++;let ie=O[I.__cacheKey];ie!==void 0&&(O[I.__cacheKey].usedTimes--,ie.usedTimes===0&&R(T)),I.__cacheKey=H,I.__webglTexture=O[H].texture}return Y}function Pe(I,T,Y){return Math.floor(Math.floor(I/Y)/T)}function He(I,T,Y,U){let H=I.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Y,U,T.data);else{H.sort((oe,Me)=>oe.start-Me.start);let ie=0;for(let oe=1;oe<H.length;oe++){let Me=H[ie],Te=H[oe],De=Me.start+Me.count,ae=Pe(Te.start,T.width,4),Ne=Pe(Me.start,T.width,4);Te.start<=De+1&&ae===Ne&&Pe(Te.start+Te.count-1,T.width,4)===ae?Me.count=Math.max(Me.count,Te.start+Te.count-Me.start):(++ie,H[ie]=Te)}H.length=ie+1;let Z=i.getParameter(i.UNPACK_ROW_LENGTH),pe=i.getParameter(i.UNPACK_SKIP_PIXELS),ve=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let oe=0,Me=H.length;oe<Me;oe++){let Te=H[oe],De=Math.floor(Te.start/4),ae=Math.ceil(Te.count/4),Ne=De%T.width,X=Math.floor(De/T.width),Ie=ae,W=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,Ne,X,Ie,W,Y,U,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Z),i.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ue(I,T,Y){let U=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(U=i.TEXTURE_3D);let O=xe(I,T),H=T.source;t.bindTexture(U,I.__webglTexture,i.TEXTURE0+Y);let ie=n.get(H);if(H.version!==ie.__version||O===!0){t.activeTexture(i.TEXTURE0+Y);let Z=pt.getPrimaries(pt.workingColorSpace),pe=T.colorSpace===Ai?null:pt.getPrimaries(T.colorSpace),ve=T.colorSpace===Ai||Z===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let oe=E(T.image,!1,s.maxTextureSize);oe=be(T,oe);let Me=r.convert(T.format,T.colorSpace),Te=r.convert(T.type),De=w(T.internalFormat,Me,Te,T.colorSpace,T.isVideoTexture);ce(U,T);let ae,Ne=T.mipmaps,X=T.isVideoTexture!==!0,Ie=ie.__version===void 0||O===!0,W=H.dataReady,K=_(T,oe);if(T.isDepthTexture)De=M(T.format===Ji,T.type),Ie&&(X?t.texStorage2D(i.TEXTURE_2D,1,De,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,De,oe.width,oe.height,0,Me,Te,null));else if(T.isDataTexture)if(Ne.length>0){X&&Ie&&t.texStorage2D(i.TEXTURE_2D,K,De,Ne[0].width,Ne[0].height);for(let te=0,$=Ne.length;te<$;te++)ae=Ne[te],X?W&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Me,Te,ae.data):t.texImage2D(i.TEXTURE_2D,te,De,ae.width,ae.height,0,Me,Te,ae.data);T.generateMipmaps=!1}else X?(Ie&&t.texStorage2D(i.TEXTURE_2D,K,De,oe.width,oe.height),W&&He(T,oe,Me,Te)):t.texImage2D(i.TEXTURE_2D,0,De,oe.width,oe.height,0,Me,Te,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,K,De,Ne[0].width,Ne[0].height,oe.depth);for(let te=0,$=Ne.length;te<$;te++)if(ae=Ne[te],T.format!==Vn)if(Me!==null)if(X){if(W)if(T.layerUpdates.size>0){let me=l0(ae.width,ae.height,T.format,T.type);for(let fe of T.layerUpdates){let Le=ae.data.subarray(fe*me/ae.data.BYTES_PER_ELEMENT,(fe+1)*me/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,fe,ae.width,ae.height,1,Me,Le)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,oe.depth,Me,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,De,ae.width,ae.height,oe.depth,0,ae.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ae.width,ae.height,oe.depth,Me,Te,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,De,ae.width,ae.height,oe.depth,0,Me,Te,ae.data)}else{X&&Ie&&t.texStorage2D(i.TEXTURE_2D,K,De,Ne[0].width,Ne[0].height);for(let te=0,$=Ne.length;te<$;te++)ae=Ne[te],T.format!==Vn?Me!==null?X?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Me,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,te,De,ae.width,ae.height,0,ae.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?W&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ae.width,ae.height,Me,Te,ae.data):t.texImage2D(i.TEXTURE_2D,te,De,ae.width,ae.height,0,Me,Te,ae.data)}else if(T.isDataArrayTexture)if(X){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,K,De,oe.width,oe.height,oe.depth),W)if(T.layerUpdates.size>0){let te=l0(oe.width,oe.height,T.format,T.type);for(let $ of T.layerUpdates){let me=oe.data.subarray($*te/oe.data.BYTES_PER_ELEMENT,($+1)*te/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,oe.width,oe.height,1,Me,Te,me)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,Te,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,oe.width,oe.height,oe.depth,0,Me,Te,oe.data);else if(T.isData3DTexture)X?(Ie&&t.texStorage3D(i.TEXTURE_3D,K,De,oe.width,oe.height,oe.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,Te,oe.data)):t.texImage3D(i.TEXTURE_3D,0,De,oe.width,oe.height,oe.depth,0,Me,Te,oe.data);else if(T.isFramebufferTexture){if(Ie)if(X)t.texStorage2D(i.TEXTURE_2D,K,De,oe.width,oe.height);else{let te=oe.width,$=oe.height;for(let me=0;me<K;me++)t.texImage2D(i.TEXTURE_2D,me,De,te,$,0,Me,Te,null),te>>=1,$>>=1}}else if(Ne.length>0){if(X&&Ie){let te=ge(Ne[0]);t.texStorage2D(i.TEXTURE_2D,K,De,te.width,te.height)}for(let te=0,$=Ne.length;te<$;te++)ae=Ne[te],X?W&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,Me,Te,ae):t.texImage2D(i.TEXTURE_2D,te,De,Me,Te,ae);T.generateMipmaps=!1}else if(X){if(Ie){let te=ge(oe);t.texStorage2D(i.TEXTURE_2D,K,De,te.width,te.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Te,oe)}else t.texImage2D(i.TEXTURE_2D,0,De,Me,Te,oe);g(T)&&p(U),ie.__version=H.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ee(I,T,Y){if(T.image.length!==6)return;let U=xe(I,T),O=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let H=n.get(O);if(O.version!==H.__version||U===!0){t.activeTexture(i.TEXTURE0+Y);let ie=pt.getPrimaries(pt.workingColorSpace),Z=T.colorSpace===Ai?null:pt.getPrimaries(T.colorSpace),pe=T.colorSpace===Ai||ie===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let ve=T.isCompressedTexture||T.image[0].isCompressedTexture,oe=T.image[0]&&T.image[0].isDataTexture,Me=[];for(let $=0;$<6;$++)!ve&&!oe?Me[$]=E(T.image[$],!0,s.maxCubemapSize):Me[$]=oe?T.image[$].image:T.image[$],Me[$]=be(T,Me[$]);let Te=Me[0],De=r.convert(T.format,T.colorSpace),ae=r.convert(T.type),Ne=w(T.internalFormat,De,ae,T.colorSpace),X=T.isVideoTexture!==!0,Ie=H.__version===void 0||U===!0,W=O.dataReady,K=_(T,Te);ce(i.TEXTURE_CUBE_MAP,T);let te;if(ve){X&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,K,Ne,Te.width,Te.height);for(let $=0;$<6;$++){te=Me[$].mipmaps;for(let me=0;me<te.length;me++){let fe=te[me];T.format!==Vn?De!==null?X?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,0,0,fe.width,fe.height,De,fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,Ne,fe.width,fe.height,0,fe.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,0,0,fe.width,fe.height,De,ae,fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,me,Ne,fe.width,fe.height,0,De,ae,fe.data)}}}else{if(te=T.mipmaps,X&&Ie){te.length>0&&K++;let $=ge(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,K,Ne,$.width,$.height)}for(let $=0;$<6;$++)if(oe){X?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Me[$].width,Me[$].height,De,ae,Me[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ne,Me[$].width,Me[$].height,0,De,ae,Me[$].data);for(let me=0;me<te.length;me++){let Le=te[me].image[$].image;X?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,0,0,Le.width,Le.height,De,ae,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,Ne,Le.width,Le.height,0,De,ae,Le.data)}}else{X?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,De,ae,Me[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ne,De,ae,Me[$]);for(let me=0;me<te.length;me++){let fe=te[me];X?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,0,0,De,ae,fe.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,me+1,Ne,De,ae,fe.image[$])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),H.__version=O.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ae(I,T,Y,U,O,H){let ie=r.convert(Y.format,Y.colorSpace),Z=r.convert(Y.type),pe=w(Y.internalFormat,ie,Z,Y.colorSpace),ve=n.get(T),oe=n.get(Y);if(oe.__renderTarget=T,!ve.__hasExternalTextures){let Me=Math.max(1,T.width>>H),Te=Math.max(1,T.height>>H);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,H,pe,Me,Te,T.depth,0,ie,Z,null):t.texImage2D(O,H,pe,Me,Te,0,ie,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Se(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,O,oe.__webglTexture,0,D(T)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,O,oe.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(I,T,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let U=T.depthTexture,O=U&&U.isDepthTexture?U.type:null,H=M(T.stencilBuffer,O),ie=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D(T),H,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,D(T),H,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,H,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,I)}else{let U=T.textures;for(let O=0;O<U.length;O++){let H=U[O],ie=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),pe=w(H.internalFormat,ie,Z,H.colorSpace);Se(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,D(T),pe,T.width,T.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,D(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(I,T,Y){let U=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=n.get(T.depthTexture);if(O.__renderTarget=T,(!O.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U){if(O.__webglInit===void 0&&(O.__webglInit=!0,T.depthTexture.addEventListener("dispose",S)),O.__webglTexture===void 0){O.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),ce(i.TEXTURE_CUBE_MAP,T.depthTexture);let ve=r.convert(T.depthTexture.format),oe=r.convert(T.depthTexture.type),Me;T.depthTexture.format===ai?Me=i.DEPTH_COMPONENT24:T.depthTexture.format===Ji&&(Me=i.DEPTH24_STENCIL8);for(let Te=0;Te<6;Te++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Me,T.width,T.height,0,ve,oe,null)}}else L(T.depthTexture,0);let H=O.__webglTexture,ie=D(T),Z=U?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,pe=T.depthTexture.format===Ji?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ai)Se(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Z,H,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Z,H,0);else if(T.depthTexture.format===Ji)Se(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,Z,H,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,pe,Z,H,0);else throw new Error("Unknown depthTexture format")}function Ce(I){let T=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let U=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),U){let O=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,U.removeEventListener("dispose",O)};U.addEventListener("dispose",O),T.__depthDisposeCallback=O}T.__boundDepthTexture=U}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let U=0;U<6;U++)we(T.__webglFramebuffer[U],I,U);else{let U=I.texture.mipmaps;U&&U.length>0?we(T.__webglFramebuffer[0],I,0):we(T.__webglFramebuffer,I,0)}else if(Y){T.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[U]),T.__webglDepthbuffer[U]===void 0)T.__webglDepthbuffer[U]=i.createRenderbuffer(),de(T.__webglDepthbuffer[U],I,!1);else{let O=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=T.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,H)}}else{let U=I.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),de(T.__webglDepthbuffer,I,!1);else{let O=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(I,T,Y){let U=n.get(I);T!==void 0&&Ae(U.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ce(I)}function q(I){let T=I.texture,Y=n.get(I),U=n.get(T);I.addEventListener("dispose",C);let O=I.textures,H=I.isWebGLCubeRenderTarget===!0,ie=O.length>1;if(ie||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=T.version,o.memory.textures++),H){Y.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[Z]=[];for(let pe=0;pe<T.mipmaps.length;pe++)Y.__webglFramebuffer[Z][pe]=i.createFramebuffer()}else Y.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)Y.__webglFramebuffer[Z]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(ie)for(let Z=0,pe=O.length;Z<pe;Z++){let ve=n.get(O[Z]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Se(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Z=0;Z<O.length;Z++){let pe=O[Z];Y.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Z]);let ve=r.convert(pe.format,pe.colorSpace),oe=r.convert(pe.type),Me=w(pe.internalFormat,ve,oe,pe.colorSpace,I.isXRRenderTarget===!0),Te=D(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,Me,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),de(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),ce(i.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps&&T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Ae(Y.__webglFramebuffer[Z][pe],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe);else Ae(Y.__webglFramebuffer[Z],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ie){for(let Z=0,pe=O.length;Z<pe;Z++){let ve=O[Z],oe=n.get(ve),Me=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Me=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,oe.__webglTexture),ce(Me,ve),Ae(Y.__webglFramebuffer,I,ve,i.COLOR_ATTACHMENT0+Z,Me,0),g(ve)&&p(Me)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,U.__webglTexture),ce(Z,T),T.mipmaps&&T.mipmaps.length>0)for(let pe=0;pe<T.mipmaps.length;pe++)Ae(Y.__webglFramebuffer[pe],I,T,i.COLOR_ATTACHMENT0,Z,pe);else Ae(Y.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,Z,0);g(T)&&p(Z),t.unbindTexture()}I.depthBuffer&&Ce(I)}function k(I){let T=I.textures;for(let Y=0,U=T.length;Y<U;Y++){let O=T[Y];if(g(O)){let H=v(I),ie=n.get(O).__webglTexture;t.bindTexture(H,ie),p(H),t.unbindTexture()}}}let ne=[],G=[];function re(I){if(I.samples>0){if(Se(I)===!1){let T=I.textures,Y=I.width,U=I.height,O=i.COLOR_BUFFER_BIT,H=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(I),Z=T.length>1;if(Z)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer);let pe=I.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ve]);let oe=n.get(T[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,oe,0)}i.blitFramebuffer(0,0,Y,U,0,0,Y,U,O,i.NEAREST),c===!0&&(ne.length=0,G.length=0,ne.push(i.COLOR_ATTACHMENT0+ve),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push(H),G.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ve]);let oe=n.get(T[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function D(I){return Math.min(s.maxSamples,I.samples)}function Se(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ye(I){let T=o.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function be(I,T){let Y=I.colorSpace,U=I.format,O=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==ps&&Y!==Ai&&(pt.getTransfer(Y)===gt?(U!==Vn||O!==wn)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",Y)),T}function ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=ee,this.resetTextureUnits=J,this.setTexture2D=L,this.setTexture2DArray=z,this.setTexture3D=u,this.setTextureCube=b,this.rebindTextures=Oe,this.setupRenderTarget=q,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Se,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function r_(i,e){function t(n,s=Ai){let r,o=pt.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===e0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===jh)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===t0)return i.ALPHA;if(n===n0)return i.RGB;if(n===Vn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===Ms)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===Bo||n===zo||n===Vo||n===Ho)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Vl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===Jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Xl)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Zl)return r.COMPRESSED_RG11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kl||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uc||n===fc||n===dc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===uc)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,M0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:o_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},S0=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,x=null,E=typeof XRWebGLBinding<"u",g=new M0,p={},v=t.getContextAttributes(),w=null,M=null,_=[],S=[],C=new Re,y=null,R=new zt;R.viewport=new Ut;let F=new zt;F.viewport=new Ut;let N=[R,F],J=new Rl,ee=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Ee=_[ue];return Ee===void 0&&(Ee=new hr,_[ue]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ue){let Ee=_[ue];return Ee===void 0&&(Ee=new hr,_[ue]=Ee),Ee.getGripSpace()},this.getHand=function(ue){let Ee=_[ue];return Ee===void 0&&(Ee=new hr,_[ue]=Ee),Ee.getHandSpace()};function L(ue){let Ee=S.indexOf(ue.inputSource);if(Ee===-1)return;let Ae=_[Ee];Ae!==void 0&&(Ae.update(ue.inputSource,ue.frame,l||o),Ae.dispatchEvent({type:ue.type,data:ue.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",u);for(let ue=0;ue<_.length;ue++){let Ee=S[ue];Ee!==null&&(S[ue]=null,_[ue].disconnect(Ee))}ee=null,j=null,g.reset();for(let ue in p)delete p[ue];e.setRenderTarget(w),m=null,d=null,f=null,s=null,M=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){a=ue,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ue){l=ue},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&E&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",u),v.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(C),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,de=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=v.stencil?Ji:ai,de=v.stencil?Rr:Qn);let Ce={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new gn(d.textureWidth,d.textureHeight,{format:Vn,type:wn,depthTexture:new Gi(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new gn(m.framebufferWidth,m.framebufferHeight,{format:Vn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function u(ue){for(let Ee=0;Ee<ue.removed.length;Ee++){let Ae=ue.removed[Ee],de=S.indexOf(Ae);de>=0&&(S[de]=null,_[de].disconnect(Ae))}for(let Ee=0;Ee<ue.added.length;Ee++){let Ae=ue.added[Ee],de=S.indexOf(Ae);if(de===-1){for(let Ce=0;Ce<_.length;Ce++)if(Ce>=S.length){S.push(Ae),de=Ce;break}else if(S[Ce]===null){S[Ce]=Ae,de=Ce;break}if(de===-1)break}let we=_[de];we&&we.connect(Ae)}}let b=new B,A=new B;function V(ue,Ee,Ae){b.setFromMatrixPosition(Ee.matrixWorld),A.setFromMatrixPosition(Ae.matrixWorld);let de=b.distanceTo(A),we=Ee.projectionMatrix.elements,Ce=Ae.projectionMatrix.elements,Oe=we[14]/(we[10]-1),q=we[14]/(we[10]+1),k=(we[9]+1)/we[5],ne=(we[9]-1)/we[5],G=(we[8]-1)/we[0],re=(Ce[8]+1)/Ce[0],D=Oe*G,Se=Oe*re,ye=de/(-G+re),be=ye*-G;if(Ee.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(be),ue.translateZ(ye),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),we[10]===-1)ue.projectionMatrix.copy(Ee.projectionMatrix),ue.projectionMatrixInverse.copy(Ee.projectionMatrixInverse);else{let ge=Oe+ye,I=q+ye,T=D-be,Y=Se+(de-be),U=k*q/I*ge,O=ne*q/I*ge;ue.projectionMatrix.makePerspective(T,Y,U,O,ge,I),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function Q(ue,Ee){Ee===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Ee.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let Ee=ue.near,Ae=ue.far;g.texture!==null&&(g.depthNear>0&&(Ee=g.depthNear),g.depthFar>0&&(Ae=g.depthFar)),J.near=F.near=R.near=Ee,J.far=F.far=R.far=Ae,(ee!==J.near||j!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),ee=J.near,j=J.far),J.layers.mask=ue.layers.mask|6,R.layers.mask=J.layers.mask&-5,F.layers.mask=J.layers.mask&-3;let de=ue.parent,we=J.cameras;Q(J,de);for(let Ce=0;Ce<we.length;Ce++)Q(we[Ce],de);we.length===2?V(J,R,F):J.projectionMatrix.copy(R.projectionMatrix),ce(ue,J,de)};function ce(ue,Ee,Ae){Ae===null?ue.matrix.copy(Ee.matrixWorld):(ue.matrix.copy(Ae.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Ee.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Ee.projectionMatrix),ue.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=ao*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(ue){c=ue,d!==null&&(d.fixedFoveation=ue),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ue)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(J)},this.getCameraTexture=function(ue){return p[ue]};let xe=null;function Pe(ue,Ee){if(h=Ee.getViewerPose(l||o),x=Ee,h!==null){let Ae=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let de=!1;Ae.length!==J.cameras.length&&(J.cameras.length=0,de=!0);for(let q=0;q<Ae.length;q++){let k=Ae[q],ne=null;if(m!==null)ne=m.getViewport(k);else{let re=f.getViewSubImage(d,k);ne=re.viewport,q===0&&(e.setRenderTargetTextures(M,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(M))}let G=N[q];G===void 0&&(G=new zt,G.layers.enable(q),G.viewport=new Ut,N[q]=G),G.matrix.fromArray(k.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(k.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(ne.x,ne.y,ne.width,ne.height),q===0&&(J.matrix.copy(G.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),de===!0&&J.cameras.push(G)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){f=n.getBinding();let q=f.getDepthInformation(Ae[0]);q&&q.isValid&&q.texture&&g.init(q,s.renderState)}if(we&&we.includes("camera-access")&&E){e.state.unbindTexture(),f=n.getBinding();for(let q=0;q<Ae.length;q++){let k=Ae[q].camera;if(k){let ne=p[k];ne||(ne=new xo,p[k]=ne);let G=f.getCameraImage(k);ne.sourceTexture=G}}}}for(let Ae=0;Ae<_.length;Ae++){let de=S[Ae],we=_[Ae];de!==null&&we!==void 0&&we.update(de,Ee,l||o)}xe&&xe(ue,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),x=null}let He=new ed;He.setAnimationLoop(Pe),this.setAnimationLoop=function(ue){xe=ue},this.dispose=function(){}}},Ts=new Vt,l_=new it;function c_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,r0(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,w,M){p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&m(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),E(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,w):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$t&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$t&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),w=v.envMap,M=v.envMapRotation;w&&(g.envMap.value=w,Ts.copy(M),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),g.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(Ts)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function E(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,w){let M=w.program;n.uniformBlockBinding(v,M)}function l(v,w){let M=s[v.id];M===void 0&&(x(v),M=h(v),s[v.id]=M,v.addEventListener("dispose",g));let _=w.program;n.updateUBOMapping(v,_);let S=e.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let w=f();v.__bindingPointIndex=w;let M=i.createBuffer(),_=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return et("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let w=s[v.id],M=v.uniforms,_=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,C=M.length;S<C;S++){let y=Array.isArray(M[S])?M[S]:[M[S]];for(let R=0,F=y.length;R<F;R++){let N=y[R];if(m(N,S,R,_)===!0){let J=N.__offset,ee=Array.isArray(N.value)?N.value:[N.value],j=0;for(let L=0;L<ee.length;L++){let z=ee[L],u=E(z);typeof z=="number"||typeof z=="boolean"?(N.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,J+j,N.__data)):z.isMatrix3?(N.__data[0]=z.elements[0],N.__data[1]=z.elements[1],N.__data[2]=z.elements[2],N.__data[3]=0,N.__data[4]=z.elements[3],N.__data[5]=z.elements[4],N.__data[6]=z.elements[5],N.__data[7]=0,N.__data[8]=z.elements[6],N.__data[9]=z.elements[7],N.__data[10]=z.elements[8],N.__data[11]=0):(z.toArray(N.__data,j),j+=u.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,w,M,_){let S=v.value,C=w+"_"+M;if(_[C]===void 0)return typeof S=="number"||typeof S=="boolean"?_[C]=S:_[C]=S.clone(),!0;{let y=_[C];if(typeof S=="number"||typeof S=="boolean"){if(y!==S)return _[C]=S,!0}else if(y.equals(S)===!1)return y.copy(S),!0}return!1}function x(v){let w=v.uniforms,M=0,_=16;for(let C=0,y=w.length;C<y;C++){let R=Array.isArray(w[C])?w[C]:[w[C]];for(let F=0,N=R.length;F<N;F++){let J=R[F],ee=Array.isArray(J.value)?J.value:[J.value];for(let j=0,L=ee.length;j<L;j++){let z=ee[j],u=E(z),b=M%_,A=b%u.boundary,V=b+A;M+=A,V!==0&&_-V<u.storage&&(M+=_-V),J.__data=new Float32Array(u.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=M,M+=u.storage}}}let S=M%_;return S>0&&(M+=_-S),v.__size=M,v.__cache={},this}function E(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):tt("WebGLRenderer: Unsupported uniform value type.",v),w}function g(v){let w=v.target;w.removeEventListener("dispose",g);let M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function f_(){return hi===null&&(hi=new po(u_,16,16,Ms,ci),hi.name="DFG_LUT",hi.minFilter=Kt,hi.magFilter=Kt,hi.wrapS=ri,hi.wrapT=ri,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var wc=class{constructor(e={}){let{canvas:t=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:m=wn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let E=m,g=new Set([Bl,kl,Ol]),p=new Set([wn,Qn,Ar,Rr,Ul,Nl]),v=new Uint32Array(4),w=new Int32Array(4),M=null,_=null,S=[],C=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1;this._outputColorSpace=Xt;let N=0,J=0,ee=null,j=-1,L=null,z=new Ut,u=new Ut,b=null,A=new Ke(0),V=0,Q=t.width,ce=t.height,xe=1,Pe=null,He=null,ue=new Ut(0,0,Q,ce),Ee=new Ut(0,0,Q,ce),Ae=!1,de=new pr,we=!1,Ce=!1,Oe=new it,q=new B,k=new Ut,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function re(){return ee===null?xe:1}let D=n;function Se(P,se){return t.getContext(P,se)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),D===null){let se="webgl2";if(D=Se(se,P),D===null)throw Se(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw et("WebGLRenderer: "+P.message),P}let ye,be,ge,I,T,Y,U,O,H,ie,Z,pe,ve,oe,Me,Te,De,ae,Ne,X,Ie,W,K;function te(){ye=new y2(D),ye.init(),Ie=new r_(D,ye),be=new f2(D,ye,e,Ie),ge=new i_(D,ye),be.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),I=new S2(D),T=new Gx,Y=new s_(D,ye,ge,T,be,Ie,I),U=new b2(R),O=new Rm(D),W=new h2(D,O),H=new v2(D,O,I,W),ie=new T2(D,H,O,W,I),ae=new w2(D,be,Y),Me=new d2(T),Z=new Hx(R,U,ye,be,W,Me),pe=new c_(R,T),ve=new Xx,oe=new Kx(ye),De=new c2(R,U,ge,ie,x,c),Te=new n_(R,ie,be),K=new h_(D,I,be,ge),Ne=new u2(D,ye,I),X=new M2(D,ye,I),I.programs=Z.programs,R.capabilities=be,R.extensions=ye,R.properties=T,R.renderLists=ve,R.shadowMap=Te,R.state=ge,R.info=I}te(),E!==wn&&(y=new A2(E,t.width,t.height,s,r));let $=new S0(R,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=ye.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ye.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(P){P!==void 0&&(xe=P,this.setSize(Q,ce,!1))},this.getSize=function(P){return P.set(Q,ce)},this.setSize=function(P,se,_e=!0){if($.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=P,ce=se,t.width=Math.floor(P*xe),t.height=Math.floor(se*xe),_e===!0&&(t.style.width=P+"px",t.style.height=se+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,P,se)},this.getDrawingBufferSize=function(P){return P.set(Q*xe,ce*xe).floor()},this.setDrawingBufferSize=function(P,se,_e){Q=P,ce=se,xe=_e,t.width=Math.floor(P*_e),t.height=Math.floor(se*_e),this.setViewport(0,0,P,se)},this.setEffects=function(P){if(E===wn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let se=0;se<P.length;se++)if(P[se].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(z)},this.getViewport=function(P){return P.copy(ue)},this.setViewport=function(P,se,_e,he){P.isVector4?ue.set(P.x,P.y,P.z,P.w):ue.set(P,se,_e,he),ge.viewport(z.copy(ue).multiplyScalar(xe).round())},this.getScissor=function(P){return P.copy(Ee)},this.setScissor=function(P,se,_e,he){P.isVector4?Ee.set(P.x,P.y,P.z,P.w):Ee.set(P,se,_e,he),ge.scissor(u.copy(Ee).multiplyScalar(xe).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(P){ge.setScissorTest(Ae=P)},this.setOpaqueSort=function(P){Pe=P},this.setTransparentSort=function(P){He=P},this.getClearColor=function(P){return P.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(P=!0,se=!0,_e=!0){let he=0;if(P){let le=!1;if(ee!==null){let Be=ee.texture.format;le=g.has(Be)}if(le){let Be=ee.texture.type,Ge=p.has(Be),ze=De.getClearColor(),Xe=De.getClearAlpha(),Ye=ze.r,ot=ze.g,ct=ze.b;Ge?(v[0]=Ye,v[1]=ot,v[2]=ct,v[3]=Xe,D.clearBufferuiv(D.COLOR,0,v)):(w[0]=Ye,w[1]=ot,w[2]=ct,w[3]=Xe,D.clearBufferiv(D.COLOR,0,w))}else he|=D.COLOR_BUFFER_BIT}se&&(he|=D.DEPTH_BUFFER_BIT),_e&&(he|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&D.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),De.dispose(),ve.dispose(),oe.dispose(),T.dispose(),U.dispose(),ie.dispose(),W.dispose(),K.dispose(),Z.dispose(),$.dispose(),$.removeEventListener("sessionstart",ss),$.removeEventListener("sessionend",ha),rs.stop()};function me(P){P.preventDefault(),ro("WebGLRenderer: Context Lost."),F=!0}function fe(){ro("WebGLRenderer: Context Restored."),F=!1;let P=I.autoReset,se=Te.enabled,_e=Te.autoUpdate,he=Te.needsUpdate,le=Te.type;te(),I.autoReset=P,Te.enabled=se,Te.autoUpdate=_e,Te.needsUpdate=he,Te.type=le}function Le(P){et("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ke(P){let se=P.target;se.removeEventListener("dispose",ke),st(se)}function st(P){Qe(P),T.remove(P)}function Qe(P){let se=T.get(P).programs;se!==void 0&&(se.forEach(function(_e){Z.releaseProgram(_e)}),P.isShaderMaterial&&Z.releaseShaderCache(P))}this.renderBufferDirect=function(P,se,_e,he,le,Be){se===null&&(se=ne);let Ge=le.isMesh&&le.matrixWorld.determinant()<0,ze=hp(P,se,_e,he,le);ge.setMaterial(he,Ge);let Xe=_e.index,Ye=1;if(he.wireframe===!0){if(Xe=H.getWireframeAttribute(_e),Xe===void 0)return;Ye=2}let ot=_e.drawRange,ct=_e.attributes.position,$e=ot.start*Ye,Mt=(ot.start+ot.count)*Ye;Be!==null&&($e=Math.max($e,Be.start*Ye),Mt=Math.min(Mt,(Be.start+Be.count)*Ye)),Xe!==null?($e=Math.max($e,0),Mt=Math.min(Mt,Xe.count)):ct!=null&&($e=Math.max($e,0),Mt=Math.min(Mt,ct.count));let Bt=Mt-$e;if(Bt<0||Bt===1/0)return;W.setup(le,he,ze,_e,Xe);let Ft,St=Ne;if(Xe!==null&&(Ft=O.get(Xe),St=X,St.setIndex(Ft)),le.isMesh)he.wireframe===!0?(ge.setLineWidth(he.wireframeLinewidth*re()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(le.isLine){let dn=he.linewidth;dn===void 0&&(dn=1),ge.setLineWidth(dn*re()),le.isLineSegments?St.setMode(D.LINES):le.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else le.isPoints?St.setMode(D.POINTS):le.isSprite&&St.setMode(D.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)oo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(ye.get("WEBGL_multi_draw"))St.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let dn=le._multiDrawStarts,qe=le._multiDrawCounts,In=le._multiDrawCount,mt=Xe?O.get(Xe).bytesPerElement:1,qn=T.get(he).currentProgram.getUniforms();for(let ti=0;ti<In;ti++)qn.setValue(D,"_gl_DrawID",ti),St.render(dn[ti]/mt,qe[ti])}else if(le.isInstancedMesh)St.renderInstances($e,Bt,le.count);else if(_e.isInstancedBufferGeometry){let dn=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,qe=Math.min(_e.instanceCount,dn);St.renderInstances($e,Bt,qe)}else St.render($e,Bt)};function ft(P,se,_e){P.transparent===!0&&P.side===vt&&P.forceSinglePass===!1?(P.side=$t,P.needsUpdate=!0,fa(P,se,_e),P.side=Mi,P.needsUpdate=!0,fa(P,se,_e),P.side=vt):fa(P,se,_e)}this.compile=function(P,se,_e=null){_e===null&&(_e=P),_=oe.get(_e),_.init(se),C.push(_),_e.traverseVisible(function(le){le.isLight&&le.layers.test(se.layers)&&(_.pushLight(le),le.castShadow&&_.pushShadow(le))}),P!==_e&&P.traverseVisible(function(le){le.isLight&&le.layers.test(se.layers)&&(_.pushLight(le),le.castShadow&&_.pushShadow(le))}),_.setupLights();let he=new Set;return P.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Be=le.material;if(Be)if(Array.isArray(Be))for(let Ge=0;Ge<Be.length;Ge++){let ze=Be[Ge];ft(ze,_e,le),he.add(ze)}else ft(Be,_e,le),he.add(Be)}),_=C.pop(),he},this.compileAsync=function(P,se,_e=null){let he=this.compile(P,se,_e);return new Promise(le=>{function Be(){if(he.forEach(function(Ge){T.get(Ge).currentProgram.isReady()&&he.delete(Ge)}),he.size===0){le(P);return}setTimeout(Be,10)}ye.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Nt=null;function ei(P){Nt&&Nt(P)}function ss(){rs.stop()}function ha(){rs.start()}let rs=new ed;rs.setAnimationLoop(ei),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(P){Nt=P,$.setAnimationLoop(P),P===null?rs.stop():rs.start()},$.addEventListener("sessionstart",ss),$.addEventListener("sessionend",ha),this.render=function(P,se){if(se!==void 0&&se.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;let _e=$.enabled===!0&&$.isPresenting===!0,he=y!==null&&(ee===null||_e)&&y.begin(R,ee);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(se),se=$.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,se,ee),_=oe.get(P,C.length),_.init(se),C.push(_),Oe.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),de.setFromProjectionMatrix(Oe,Jn,se.reversedDepth),Ce=this.localClippingEnabled,we=Me.init(this.clippingPlanes,Ce),M=ve.get(P,S.length),M.init(),S.push(M),$.enabled===!0&&$.isPresenting===!0){let Ge=R.xr.getDepthSensingMesh();Ge!==null&&jc(Ge,se,-1/0,R.sortObjects)}jc(P,se,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(Pe,He),G=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,G&&De.addToRenderList(M,P),this.info.render.frame++,we===!0&&Me.beginShadows();let le=_.state.shadowsArray;if(Te.render(le,P,se),we===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset(),(he&&y.hasRenderPass())===!1){let Ge=M.opaque,ze=M.transmissive;if(_.setupLights(),se.isArrayCamera){let Xe=se.cameras;if(ze.length>0)for(let Ye=0,ot=Xe.length;Ye<ot;Ye++){let ct=Xe[Ye];iu(Ge,ze,P,ct)}G&&De.render(P);for(let Ye=0,ot=Xe.length;Ye<ot;Ye++){let ct=Xe[Ye];nu(M,P,ct,ct.viewport)}}else ze.length>0&&iu(Ge,ze,P,se),G&&De.render(P),nu(M,P,se)}ee!==null&&J===0&&(Y.updateMultisampleRenderTarget(ee),Y.updateRenderTargetMipmap(ee)),he&&y.end(R),P.isScene===!0&&P.onAfterRender(R,P,se),W.resetDefaultState(),j=-1,L=null,C.pop(),C.length>0?(_=C[C.length-1],we===!0&&Me.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,S.pop(),S.length>0?M=S[S.length-1]:M=null};function jc(P,se,_e,he){if(P.visible===!1)return;if(P.layers.test(se.layers)){if(P.isGroup)_e=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(se);else if(P.isLight)_.pushLight(P),P.castShadow&&_.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||de.intersectsSprite(P)){he&&k.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Oe);let Ge=ie.update(P),ze=P.material;ze.visible&&M.push(P,Ge,ze,_e,k.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||de.intersectsObject(P))){let Ge=ie.update(P),ze=P.material;if(he&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),k.copy(P.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),k.copy(Ge.boundingSphere.center)),k.applyMatrix4(P.matrixWorld).applyMatrix4(Oe)),Array.isArray(ze)){let Xe=Ge.groups;for(let Ye=0,ot=Xe.length;Ye<ot;Ye++){let ct=Xe[Ye],$e=ze[ct.materialIndex];$e&&$e.visible&&M.push(P,Ge,$e,_e,k.z,ct)}}else ze.visible&&M.push(P,Ge,ze,_e,k.z,null)}}let Be=P.children;for(let Ge=0,ze=Be.length;Ge<ze;Ge++)jc(Be[Ge],se,_e,he)}function nu(P,se,_e,he){let{opaque:le,transmissive:Be,transparent:Ge}=P;_.setupLightsView(_e),we===!0&&Me.setGlobalState(R.clippingPlanes,_e),he&&ge.viewport(z.copy(he)),le.length>0&&ua(le,se,_e),Be.length>0&&ua(Be,se,_e),Ge.length>0&&ua(Ge,se,_e),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function iu(P,se,_e,he){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[he.id]===void 0){let $e=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[he.id]=new gn(1,1,{generateMipmaps:!0,type:$e?ci:wn,minFilter:Zi,samples:be.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Be=_.state.transmissionRenderTarget[he.id],Ge=he.viewport||z;Be.setSize(Ge.z*R.transmissionResolutionScale,Ge.w*R.transmissionResolutionScale);let ze=R.getRenderTarget(),Xe=R.getActiveCubeFace(),Ye=R.getActiveMipmapLevel();R.setRenderTarget(Be),R.getClearColor(A),V=R.getClearAlpha(),V<1&&R.setClearColor(16777215,.5),R.clear(),G&&De.render(_e);let ot=R.toneMapping;R.toneMapping=jn;let ct=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),_.setupLightsView(he),we===!0&&Me.setGlobalState(R.clippingPlanes,he),ua(P,_e,he),Y.updateMultisampleRenderTarget(Be),Y.updateRenderTargetMipmap(Be),ye.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Mt=0,Bt=se.length;Mt<Bt;Mt++){let Ft=se[Mt],{object:St,geometry:dn,material:qe,group:In}=Ft;if(qe.side===vt&&St.layers.test(he.layers)){let mt=qe.side;qe.side=$t,qe.needsUpdate=!0,su(St,_e,he,dn,qe,In),qe.side=mt,qe.needsUpdate=!0,$e=!0}}$e===!0&&(Y.updateMultisampleRenderTarget(Be),Y.updateRenderTargetMipmap(Be))}R.setRenderTarget(ze,Xe,Ye),R.setClearColor(A,V),ct!==void 0&&(he.viewport=ct),R.toneMapping=ot}function ua(P,se,_e){let he=se.isScene===!0?se.overrideMaterial:null;for(let le=0,Be=P.length;le<Be;le++){let Ge=P[le],{object:ze,geometry:Xe,group:Ye}=Ge,ot=Ge.material;ot.allowOverride===!0&&he!==null&&(ot=he),ze.layers.test(_e.layers)&&su(ze,se,_e,Xe,ot,Ye)}}function su(P,se,_e,he,le,Be){P.onBeforeRender(R,se,_e,he,le,Be),P.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),le.onBeforeRender(R,se,_e,he,P,Be),le.transparent===!0&&le.side===vt&&le.forceSinglePass===!1?(le.side=$t,le.needsUpdate=!0,R.renderBufferDirect(_e,se,he,le,P,Be),le.side=Mi,le.needsUpdate=!0,R.renderBufferDirect(_e,se,he,le,P,Be),le.side=vt):R.renderBufferDirect(_e,se,he,le,P,Be),P.onAfterRender(R,se,_e,he,le,Be)}function fa(P,se,_e){se.isScene!==!0&&(se=ne);let he=T.get(P),le=_.state.lights,Be=_.state.shadowsArray,Ge=le.state.version,ze=Z.getParameters(P,le.state,Be,se,_e),Xe=Z.getProgramCacheKey(ze),Ye=he.programs;he.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?se.environment:null,he.fog=se.fog;let ot=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;he.envMap=U.get(P.envMap||he.environment,ot),he.envMapRotation=he.environment!==null&&P.envMap===null?se.environmentRotation:P.envMapRotation,Ye===void 0&&(P.addEventListener("dispose",ke),Ye=new Map,he.programs=Ye);let ct=Ye.get(Xe);if(ct!==void 0){if(he.currentProgram===ct&&he.lightsStateVersion===Ge)return ou(P,ze),ct}else ze.uniforms=Z.getUniforms(P),P.onBeforeCompile(ze,R),ct=Z.acquireProgram(ze,Xe),Ye.set(Xe,ct),he.uniforms=ze.uniforms;let $e=he.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&($e.clippingPlanes=Me.uniform),ou(P,ze),he.needsLights=fp(P),he.lightsStateVersion=Ge,he.needsLights&&($e.ambientLightColor.value=le.state.ambient,$e.lightProbe.value=le.state.probe,$e.directionalLights.value=le.state.directional,$e.directionalLightShadows.value=le.state.directionalShadow,$e.spotLights.value=le.state.spot,$e.spotLightShadows.value=le.state.spotShadow,$e.rectAreaLights.value=le.state.rectArea,$e.ltc_1.value=le.state.rectAreaLTC1,$e.ltc_2.value=le.state.rectAreaLTC2,$e.pointLights.value=le.state.point,$e.pointLightShadows.value=le.state.pointShadow,$e.hemisphereLights.value=le.state.hemi,$e.directionalShadowMatrix.value=le.state.directionalShadowMatrix,$e.spotLightMatrix.value=le.state.spotLightMatrix,$e.spotLightMap.value=le.state.spotLightMap,$e.pointShadowMatrix.value=le.state.pointShadowMatrix),he.currentProgram=ct,he.uniformsList=null,ct}function ru(P){if(P.uniformsList===null){let se=P.currentProgram.getUniforms();P.uniformsList=Ir.seqWithValue(se.seq,P.uniforms)}return P.uniformsList}function ou(P,se){let _e=T.get(P);_e.outputColorSpace=se.outputColorSpace,_e.batching=se.batching,_e.batchingColor=se.batchingColor,_e.instancing=se.instancing,_e.instancingColor=se.instancingColor,_e.instancingMorph=se.instancingMorph,_e.skinning=se.skinning,_e.morphTargets=se.morphTargets,_e.morphNormals=se.morphNormals,_e.morphColors=se.morphColors,_e.morphTargetsCount=se.morphTargetsCount,_e.numClippingPlanes=se.numClippingPlanes,_e.numIntersection=se.numClipIntersection,_e.vertexAlphas=se.vertexAlphas,_e.vertexTangents=se.vertexTangents,_e.toneMapping=se.toneMapping}function hp(P,se,_e,he,le){se.isScene!==!0&&(se=ne),Y.resetTextureUnits();let Be=se.fog,Ge=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?se.environment:null,ze=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ps,Xe=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,Ye=U.get(he.envMap||Ge,Xe),ot=he.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,ct=!!_e.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),$e=!!_e.morphAttributes.position,Mt=!!_e.morphAttributes.normal,Bt=!!_e.morphAttributes.color,Ft=jn;he.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ft=R.toneMapping);let St=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,dn=St!==void 0?St.length:0,qe=T.get(he),In=_.state.lights;if(we===!0&&(Ce===!0||P!==L)){let sn=P===L&&he.id===j;Me.setState(he,P,sn)}let mt=!1;he.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==In.state.version||qe.outputColorSpace!==ze||le.isBatchedMesh&&qe.batching===!1||!le.isBatchedMesh&&qe.batching===!0||le.isBatchedMesh&&qe.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&qe.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&qe.instancing===!1||!le.isInstancedMesh&&qe.instancing===!0||le.isSkinnedMesh&&qe.skinning===!1||!le.isSkinnedMesh&&qe.skinning===!0||le.isInstancedMesh&&qe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&qe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&qe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&qe.instancingMorph===!1&&le.morphTexture!==null||qe.envMap!==Ye||he.fog===!0&&qe.fog!==Be||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==Me.numPlanes||qe.numIntersection!==Me.numIntersection)||qe.vertexAlphas!==ot||qe.vertexTangents!==ct||qe.morphTargets!==$e||qe.morphNormals!==Mt||qe.morphColors!==Bt||qe.toneMapping!==Ft||qe.morphTargetsCount!==dn)&&(mt=!0):(mt=!0,qe.__version=he.version);let qn=qe.currentProgram;mt===!0&&(qn=fa(he,se,le));let ti=!1,os=!1,zs=!1,Tt=qn.getUniforms(),an=qe.uniforms;if(ge.useProgram(qn.program)&&(ti=!0,os=!0,zs=!0),he.id!==j&&(j=he.id,os=!0),ti||L!==P){ge.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Tt.setValue(D,"projectionMatrix",P.projectionMatrix),Tt.setValue(D,"viewMatrix",P.matrixWorldInverse);let Li=Tt.map.cameraPosition;Li!==void 0&&Li.setValue(D,q.setFromMatrixPosition(P.matrixWorld)),be.logarithmicDepthBuffer&&Tt.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Tt.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),L!==P&&(L=P,os=!0,zs=!0)}if(qe.needsLights&&(In.state.directionalShadowMap.length>0&&Tt.setValue(D,"directionalShadowMap",In.state.directionalShadowMap,Y),In.state.spotShadowMap.length>0&&Tt.setValue(D,"spotShadowMap",In.state.spotShadowMap,Y),In.state.pointShadowMap.length>0&&Tt.setValue(D,"pointShadowMap",In.state.pointShadowMap,Y)),le.isSkinnedMesh){Tt.setOptional(D,le,"bindMatrix"),Tt.setOptional(D,le,"bindMatrixInverse");let sn=le.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Tt.setValue(D,"boneTexture",sn.boneTexture,Y))}le.isBatchedMesh&&(Tt.setOptional(D,le,"batchingTexture"),Tt.setValue(D,"batchingTexture",le._matricesTexture,Y),Tt.setOptional(D,le,"batchingIdTexture"),Tt.setValue(D,"batchingIdTexture",le._indirectTexture,Y),Tt.setOptional(D,le,"batchingColorTexture"),le._colorsTexture!==null&&Tt.setValue(D,"batchingColorTexture",le._colorsTexture,Y));let Di=_e.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&ae.update(le,_e,qn),(os||qe.receiveShadow!==le.receiveShadow)&&(qe.receiveShadow=le.receiveShadow,Tt.setValue(D,"receiveShadow",le.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&se.environment!==null&&(an.envMapIntensity.value=se.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=f_()),os&&(Tt.setValue(D,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&up(an,zs),Be&&he.fog===!0&&pe.refreshFogUniforms(an,Be),pe.refreshMaterialUniforms(an,he,xe,ce,_.state.transmissionRenderTarget[P.id]),Ir.upload(D,ru(qe),an,Y)),he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(Ir.upload(D,ru(qe),an,Y),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Tt.setValue(D,"center",le.center),Tt.setValue(D,"modelViewMatrix",le.modelViewMatrix),Tt.setValue(D,"normalMatrix",le.normalMatrix),Tt.setValue(D,"modelMatrix",le.matrixWorld),he.isShaderMaterial||he.isRawShaderMaterial){let sn=he.uniformsGroups;for(let Li=0,Vs=sn.length;Li<Vs;Li++){let au=sn[Li];K.update(au,qn),K.bind(au,qn)}}return qn}function up(P,se){P.ambientLightColor.needsUpdate=se,P.lightProbe.needsUpdate=se,P.directionalLights.needsUpdate=se,P.directionalLightShadows.needsUpdate=se,P.pointLights.needsUpdate=se,P.pointLightShadows.needsUpdate=se,P.spotLights.needsUpdate=se,P.spotLightShadows.needsUpdate=se,P.rectAreaLights.needsUpdate=se,P.hemisphereLights.needsUpdate=se}function fp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(P,se,_e){let he=T.get(P);he.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),T.get(P.texture).__webglTexture=se,T.get(P.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:_e,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,se){let _e=T.get(P);_e.__webglFramebuffer=se,_e.__useDefaultFramebuffer=se===void 0};let dp=D.createFramebuffer();this.setRenderTarget=function(P,se=0,_e=0){ee=P,N=se,J=_e;let he=null,le=!1,Be=!1;if(P){let ze=T.get(P);if(ze.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(D.FRAMEBUFFER,ze.__webglFramebuffer),z.copy(P.viewport),u.copy(P.scissor),b=P.scissorTest,ge.viewport(z),ge.scissor(u),ge.setScissorTest(b),j=-1;return}else if(ze.__webglFramebuffer===void 0)Y.setupRenderTarget(P);else if(ze.__hasExternalTextures)Y.rebindTextures(P,T.get(P.texture).__webglTexture,T.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ot=P.depthTexture;if(ze.__boundDepthTexture!==ot){if(ot!==null&&T.has(ot)&&(P.width!==ot.image.width||P.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Be=!0);let Ye=T.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ye[se])?he=Ye[se][_e]:he=Ye[se],le=!0):P.samples>0&&Y.useMultisampledRTT(P)===!1?he=T.get(P).__webglMultisampledFramebuffer:Array.isArray(Ye)?he=Ye[_e]:he=Ye,z.copy(P.viewport),u.copy(P.scissor),b=P.scissorTest}else z.copy(ue).multiplyScalar(xe).floor(),u.copy(Ee).multiplyScalar(xe).floor(),b=Ae;if(_e!==0&&(he=dp),ge.bindFramebuffer(D.FRAMEBUFFER,he)&&ge.drawBuffers(P,he),ge.viewport(z),ge.scissor(u),ge.setScissorTest(b),le){let ze=T.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze.__webglTexture,_e)}else if(Be){let ze=se;for(let Xe=0;Xe<P.textures.length;Xe++){let Ye=T.get(P.textures[Xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,_e,ze)}}else if(P!==null&&_e!==0){let ze=T.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ze.__webglTexture,_e)}j=-1},this.readRenderTargetPixels=function(P,se,_e,he,le,Be,Ge,ze=0){if(!(P&&P.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=T.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe){ge.bindFramebuffer(D.FRAMEBUFFER,Xe);try{let Ye=P.textures[ze],ot=Ye.format,ct=Ye.type;if(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ze),!be.textureFormatReadable(ot)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(ct)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=P.width-he&&_e>=0&&_e<=P.height-le&&D.readPixels(se,_e,he,le,Ie.convert(ot),Ie.convert(ct),Be)}finally{let Ye=ee!==null?T.get(ee).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(P,se,_e,he,le,Be,Ge,ze=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=T.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Xe=Xe[Ge]),Xe)if(se>=0&&se<=P.width-he&&_e>=0&&_e<=P.height-le){ge.bindFramebuffer(D.FRAMEBUFFER,Xe);let Ye=P.textures[ze],ot=Ye.format,ct=Ye.type;if(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ze),!be.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.bufferData(D.PIXEL_PACK_BUFFER,Be.byteLength,D.STREAM_READ),D.readPixels(se,_e,he,le,Ie.convert(ot),Ie.convert(ct),0);let Mt=ee!==null?T.get(ee).__webglFramebuffer:null;ge.bindFramebuffer(D.FRAMEBUFFER,Mt);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Mf(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,$e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Be),D.deleteBuffer($e),D.deleteSync(Bt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,se=null,_e=0){let he=Math.pow(2,-_e),le=Math.floor(P.image.width*he),Be=Math.floor(P.image.height*he),Ge=se!==null?se.x:0,ze=se!==null?se.y:0;Y.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,_e,0,0,Ge,ze,le,Be),ge.unbindTexture()};let pp=D.createFramebuffer(),mp=D.createFramebuffer();this.copyTextureToTexture=function(P,se,_e=null,he=null,le=0,Be=0){let Ge,ze,Xe,Ye,ot,ct,$e,Mt,Bt,Ft=P.isCompressedTexture?P.mipmaps[Be]:P.image;if(_e!==null)Ge=_e.max.x-_e.min.x,ze=_e.max.y-_e.min.y,Xe=_e.isBox3?_e.max.z-_e.min.z:1,Ye=_e.min.x,ot=_e.min.y,ct=_e.isBox3?_e.min.z:0;else{let an=Math.pow(2,-le);Ge=Math.floor(Ft.width*an),ze=Math.floor(Ft.height*an),P.isDataArrayTexture?Xe=Ft.depth:P.isData3DTexture?Xe=Math.floor(Ft.depth*an):Xe=1,Ye=0,ot=0,ct=0}he!==null?($e=he.x,Mt=he.y,Bt=he.z):($e=0,Mt=0,Bt=0);let St=Ie.convert(se.format),dn=Ie.convert(se.type),qe;se.isData3DTexture?(Y.setTexture3D(se,0),qe=D.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Y.setTexture2DArray(se,0),qe=D.TEXTURE_2D_ARRAY):(Y.setTexture2D(se,0),qe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,se.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,se.unpackAlignment);let In=D.getParameter(D.UNPACK_ROW_LENGTH),mt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),qn=D.getParameter(D.UNPACK_SKIP_PIXELS),ti=D.getParameter(D.UNPACK_SKIP_ROWS),os=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ye),D.pixelStorei(D.UNPACK_SKIP_ROWS,ot),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ct);let zs=P.isDataArrayTexture||P.isData3DTexture,Tt=se.isDataArrayTexture||se.isData3DTexture;if(P.isDepthTexture){let an=T.get(P),Di=T.get(se),sn=T.get(an.__renderTarget),Li=T.get(Di.__renderTarget);ge.bindFramebuffer(D.READ_FRAMEBUFFER,sn.__webglFramebuffer),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,Li.__webglFramebuffer);for(let Vs=0;Vs<Xe;Vs++)zs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,T.get(P).__webglTexture,le,ct+Vs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,T.get(se).__webglTexture,Be,Bt+Vs)),D.blitFramebuffer(Ye,ot,Ge,ze,$e,Mt,Ge,ze,D.DEPTH_BUFFER_BIT,D.NEAREST);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(le!==0||P.isRenderTargetTexture||T.has(P)){let an=T.get(P),Di=T.get(se);ge.bindFramebuffer(D.READ_FRAMEBUFFER,pp),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,mp);for(let sn=0;sn<Xe;sn++)zs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,an.__webglTexture,le,ct+sn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,an.__webglTexture,le),Tt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Di.__webglTexture,Be,Bt+sn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Di.__webglTexture,Be),le!==0?D.blitFramebuffer(Ye,ot,Ge,ze,$e,Mt,Ge,ze,D.COLOR_BUFFER_BIT,D.NEAREST):Tt?D.copyTexSubImage3D(qe,Be,$e,Mt,Bt+sn,Ye,ot,Ge,ze):D.copyTexSubImage2D(qe,Be,$e,Mt,Ye,ot,Ge,ze);ge.bindFramebuffer(D.READ_FRAMEBUFFER,null),ge.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Tt?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(qe,Be,$e,Mt,Bt,Ge,ze,Xe,St,dn,Ft.data):se.isCompressedArrayTexture?D.compressedTexSubImage3D(qe,Be,$e,Mt,Bt,Ge,ze,Xe,St,Ft.data):D.texSubImage3D(qe,Be,$e,Mt,Bt,Ge,ze,Xe,St,dn,Ft):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Be,$e,Mt,Ge,ze,St,dn,Ft.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Be,$e,Mt,Ft.width,Ft.height,St,Ft.data):D.texSubImage2D(D.TEXTURE_2D,Be,$e,Mt,Ge,ze,St,dn,Ft);D.pixelStorei(D.UNPACK_ROW_LENGTH,In),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qn),D.pixelStorei(D.UNPACK_SKIP_ROWS,ti),D.pixelStorei(D.UNPACK_SKIP_IMAGES,os),Be===0&&se.generateMipmaps&&D.generateMipmap(qe),ge.unbindTexture()},this.initRenderTarget=function(P){T.get(P).__webglFramebuffer===void 0&&Y.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Y.setTextureCube(P,0):P.isData3DTexture?Y.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Y.setTexture2DArray(P,0):Y.setTexture2D(P,0),ge.unbindTexture()},this.resetState=function(){N=0,J=0,ee=null,ge.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};function Ri(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new xt,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=rd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let m=[];for(let E=0;E<o[h].length;++E)m.push(o[h][E][d]);let x=rd(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}return c}function rd(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new It(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,m=h.count;d<m;d++)for(let x=0;x<t;x++){let E=h.getComponent(d,x);a.setComponent(d+f,x,E)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var Ve=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})(),d_=3.5,w0=2.35,Lr=1.3;function _t(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Hi(s);return n&&(r.colorSpace=Xt),r.anisotropy=8,r.wrapS=r.wrapT=Vi,r}function qo(i,e,t,n){return _t(1024,1024,(s,r,o)=>{n&&(s.translate(r,0),s.rotate(Math.PI/2));let a=o/e;for(let c=0;c<e;c++){let l=-Ve()*500;for(;l<r;){let h=n?3e3:420+Ve()*420,f=i[2]+(Ve()-.5)*t;s.fillStyle=`hsl(${i[0]+(Ve()-.5)*5} ${i[1]}% ${f}%)`,s.fillRect(l,c*a,h,a),s.save(),s.beginPath(),s.rect(l,c*a,h,a),s.clip();for(let d=0;d<26;d++){s.strokeStyle=`rgba(${Ve()>.6?"255,225,190":"0,0,0"},${Ve()*.09})`,s.lineWidth=.6+Ve()*1.6,s.beginPath();let m=c*a+Ve()*a;s.moveTo(l,m),s.bezierCurveTo(l+h*.3,m+Ve()*9-4,l+h*.6,m+Ve()*9-4,l+h,m),s.stroke()}s.restore(),s.fillStyle="rgba(0,0,0,.6)",s.fillRect(l+h-2,c*a,3,a),l+=h}s.fillStyle="rgba(0,0,0,.62)",s.fillRect(0,c*a,r,3)}})}var Ac=(i,e,t,n=5)=>_t(512,512,(s,r)=>{s.fillStyle=`hsl(${i} ${e}% ${t}%)`,s.fillRect(0,0,r,r);for(let o=0;o<900;o++){let a=4+Ve()*38;s.fillStyle=`hsla(${i} ${e}% ${t+(Ve()-.5)*n*2}% / .12)`;let c=Ve()*r,l=Ve()*r;for(let h of[-r,0,r])for(let f of[-r,0,r])s.beginPath(),s.arc(c+h,l+f,a,0,7),s.fill()}}),p_=()=>_t(512,512,(i,e)=>{i.fillStyle="#25221f",i.fillRect(0,0,e,e);for(let t=0,n=0;t<512;t+=64,n++)for(let s=n%2*-64;s<512;s+=128)i.fillStyle=`hsl(25 7% ${27+Ve()*13}%)`,i.beginPath(),i.roundRect(s+4,t+4,120,56,9),i.fill()}),od=(i,e,t)=>_t(1024,640,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),n.strokeStyle=e,n.lineWidth=16,n.strokeRect(34,34,s-68,r-68),n.lineWidth=4,n.strokeRect(66,66,s-132,r-132),n.fillStyle=e;for(let o=0;o<15;o++)for(let a of[50,r-50])n.save(),n.translate(80+o*62,a),n.rotate(.785),n.fillStyle=t,n.fillRect(-9,-9,18,18),n.restore();for(let o=0;o<5;o++)n.save(),n.translate(s/2+(o-2)*165,r/2),n.scale(1,1.5),n.rotate(.785),n.strokeStyle=t,n.lineWidth=8,n.strokeRect(-46,-46,92,92),n.fillStyle=e,n.fillRect(-24,-24,48,48),n.restore();for(let o=0;o<15e3;o++)n.fillStyle=`rgba(0,0,0,${Ve()*.16})`,n.fillRect(Ve()*s,Ve()*r,3,1)});function Rc(i,e){let t=U=>new Ct({roughness:.82,...U}),n={floor:t({map:qo([26,34,25],8,8),roughness:.62}),dark:t({map:qo([20,38,17],6,5,!0),roughness:.5}),wall:t({map:Ac(150,10,33)}),wallS:t({map:Ac(8,34,25)}),wallL:t({map:Ac(212,24,27)}),wallB:t({map:qo([32,15,34],8,10,!0)}),white:t({map:Ac(42,12,66,4)}),ceil:t({map:qo([28,20,22],8,5)}),stone:t({map:p_()}),wood:t({map:qo([25,42,27],4,6),roughness:.55}),brass:t({color:12160067,metalness:.85,roughness:.32}),iron:t({color:3816253,metalness:.7,roughness:.5}),black:t({color:1249810,roughness:.7}),green:t({color:2375727,roughness:.75}),leather:t({color:5907481,roughness:.42}),cream:t({color:13615778}),rope:t({color:10125913}),red:t({color:9314587,roughness:.5}),blue:t({color:2112867,roughness:.95}),rock:t({color:2434858,roughness:1,flatShading:!0}),glassy:t({color:3955262,roughness:.12,transparent:!0,opacity:.75}),hull:t({color:12171176,side:vt,roughness:.6}),grey:t({color:5659228,roughness:.9})},s={x:0,z:0,ry:0,c:1,s:0},r=(U=0,O=0,H=0)=>{s={x:U,z:O,ry:H,c:Math.round(Math.cos(H)),s:Math.round(Math.sin(H))}},o=(U,O)=>[s.x+U*s.c+O*s.s,s.z-U*s.s+O*s.c],a={},c=[],l=[],h=[],f={},d=new it,m=new Lt,x=new Vt;function E(U,O,H,ie,Z,pe=0,ve=0,oe=0,Me=0){let Te=O.index?O.toNonIndexed():O.clone();if(Me){let De=Te.attributes.position,ae=Te.attributes.normal,Ne=Te.attributes.uv;for(let X=0;X<De.count;X++){let Ie=Math.abs(ae.getX(X)),W=Math.abs(ae.getY(X));Ne.setXY(X,(Ie>.6?De.getZ(X):De.getX(X))*Me+(Ie>.6?Z:H)*Me,(W>.6?De.getZ(X)+Z:De.getY(X)+ie)*Me)}}Te.applyMatrix4(d.compose(new B(o(H,Z)[0],ie,o(H,Z)[1]),m.setFromEuler(x.set(ve,pe+s.ry,oe,"YXZ")),new B(1,1,1)));for(let De of Object.keys(Te.attributes))["position","normal","uv"].includes(De)||Te.deleteAttribute(De);(a[U]||=[]).push(Te)}let g=(U,O,H,ie,Z,pe,ve,oe=0,Me={})=>E(U,new Ht(O,H,ie),Z,pe,ve,oe,Me.rx||0,Me.rz||0,Me.uv??.4),p=(U,O,H,ie,Z,pe,ve,oe={})=>E(U,new jt(O,H,ie,oe.s||18),Z,pe,ve,oe.ry||0,oe.rx||0,oe.rz||0),v=(U,O,H,ie,Z)=>E(U,new Yt(O,18,12),H,ie,Z),w=(U,O,H,ie,Z,pe,ve={})=>E(U,new Un(O,H,8,28),ie,Z,pe,ve.ry||0,ve.rx||0),M=(U,O,H,ie)=>{let[Z,pe]=o(U,O),[ve,oe]=s.c?[H,ie]:[ie,H];c.push([Z-ve/2,Z+ve/2,pe-oe/2,pe+oe/2])},_=(U,O,H,ie,Z,pe=!0)=>{let ve=new Je(U,O);return ve.position.set(o(H,Z)[0],ie,o(H,Z)[1]),ve.rotation.y=s.ry,ve.castShadow=pe,ve.receiveShadow=!0,i.add(ve),ve},S=(U,O,H,ie,Z,pe,ve=0,oe=0,Me={})=>{let Te=new Je(new kt(O,H),t({map:U,roughness:.9,...Me}));return Te.position.set(o(ie,pe)[0],Z,o(ie,pe)[1]),Te.rotation.set(oe,ve+s.ry,0,"YXZ"),Te.receiveShadow=!0,i.add(Te),Te},C=(U,O,H,ie,Z,pe)=>_t(O,H,ve=>{ve.fillStyle=ie,ve.fillRect(0,0,O,H),ve.fillStyle=Z,ve.textAlign="center",ve.textBaseline="middle",ve.font=pe,U.forEach((oe,Me)=>ve.fillText(oe,O/2,H*(Me+.5)/U.length+3,O-16))}),y=(U,O,H,ie,Z,pe=11)=>{let ve=new Yi(U,O,pe,1.7);return ve.position.set(o(H,Z)[0],ie,o(H,Z)[1]),i.add(ve),ve},R=o;function F(U,O,H,ie,Z="dark",pe=d_,ve="dark"){let[oe,Me,Te,De]=U,ae=O==="n"||O==="s",Ne=ae?oe:Te,X=ae?Me:De,Ie=.14,W={n:Te+Ie/2,s:De-Ie/2,w:oe+Ie/2,e:Me-Ie/2}[O],K=O==="n"||O==="w"?1:-1,te=(fe,Le,ke,st,Qe,ft=Ie,Nt=0)=>{if(ke-Le<.01||Qe-st<.01)return;let ei=(Le+ke)/2,ss=W+Nt*K;ae?g(fe,ke-Le,Qe-st,ft,ei,(st+Qe)/2,ss):g(fe,ft,Qe-st,ke-Le,ss,(st+Qe)/2,ei)},$=Ne,me=(fe,Le)=>{Z&&(te(Z,fe,Le,0,1.05,.05,.08),te(Z,fe,Le,1.05,1.13,.1,.1),te(Z,fe,Le,0,.16,.09,.1))};for(let[fe,Le,ke,st,Qe]of H.sort((ft,Nt)=>ft[0]-Nt[0])){let ft=fe-Le/2,Nt=fe+Le/2;if(te(ie,$,ft,0,pe),te(ie,ft,Nt,st,pe),ke>0&&te(ie,ft,Nt,0,ke),me($,ft-(Qe==="door"?.1:0)),Qe==="win"&&me(ft,Nt),te(ve,ft-.1,ft,ke,st+.1,.26,.02),te(ve,Nt,Nt+.1,ke,st+.1,.26,.02),te(ve,ft-.1,Nt+.1,st,st+.12,.28,.03),Qe==="win"){te(ve,ft-.12,Nt+.12,ke-.06,ke+.02,.34,.08),te(ve,fe-.025,fe+.025,ke,st,.05),te(ve,ft,Nt,(ke+st)/2-.025,(ke+st)/2+.025,.05);let ei=new Je(new kt(Le,st-ke),f.pane);{let[ss,ha]=R(ae?fe:W,ae?W:fe);ei.position.set(ss,(ke+st)/2,ha)}ei.rotation.y=(ae?0:Math.PI/2)+s.ry,i.add(ei)}$=Nt+0,Qe==="door"&&te(ve,Nt,Nt+.1,0,st,.27,.02)}te(ie,$,X,0,pe),me($+.1,X),te(ve,Ne,X,pe-.14,pe,.1,.1)}f.pane=new Ct({color:9416908,transparent:!0,opacity:.13,roughness:.05,metalness:.2,side:vt,depthWrite:!1});let N=[0,Lr,0,w0,"door"],J=(U,O=1.5)=>[U,O,1.15,2.75,"win"],ee={};function j(U,O,H,ie,Z,pe,ve="hall"){let oe=new yt,Me=H-Math.cos(Z)*Lr/2,Te=ie+Math.sin(Z)*Lr/2;oe.position.set(Me,0,Te),oe.rotation.y=Z;let De=new Je(new Ht(Lr,w0,.07),n.wood);De.position.set(Lr/2,w0/2,0),De.castShadow=De.receiveShadow=!0,oe.add(De);for(let[Ie,W]of[[.62,.8],[1.65,.95]])for(let K of[.36,.94])for(let te of[1,-1]){let $=new Je(new Ht(.4,W,.03),n.dark);$.position.set(K,Ie,te*.035),oe.add($)}for(let Ie of[1,-1]){let W=new Je(new Yt(.045,14,10),n.brass);W.position.set(Lr-.11,1.05,Ie*.09),oe.add(W)}i.add(oe);let ae=new yt,Ne=C(["DROP "+O+"  SEALED   DROP "+O+"  SEALED"],1024,84,"#a3241f","#f7ead2","700 54px Oswald, sans-serif");for(let Ie of[.5,-.5]){let W=new Je(new kt(1.72,.14),t({map:Ne,side:vt,emissive:5902348,emissiveIntensity:.35}));W.rotation.z=Ie,W.position.z=Ie>0?.012:0,ae.add(W)}let X=.17;ae.position.set(H+Math.sin(Z)*X,1.45,ie+Math.cos(Z)*X),ae.rotation.y=Z,i.add(ae),ee[U]={g:oe,tape:ae,base:Z,ry:Z,swing:pe,open:!1,k:0,drop:O,x:H,z:ie},L({kind:"door",id:U,room:ve,x:H+Math.sin(Z)*.2,y:1.35,z:ie+Math.cos(Z)*.2,r:.85,reach:3})}function L(U){[U.x,U.z]=o(U.x,U.z);let O=new Je(new Yt(U.r||.4,8,6),new qt({visible:!1}));return O.position.set(U.x,U.y,U.z),O.userData.pick=U,i.add(O),U.mesh=O,l.push(U),U}let z={};for(let U of["typed","hand"])z[U]=_t(256,352,(O,H,ie)=>{if(O.fillStyle="#efe6d2",O.fillRect(0,0,H,ie),O.strokeStyle=O.fillStyle="#40362e",U==="typed"){O.fillRect(26,26,150,12);for(let Z=62;Z<320;Z+=17)O.fillRect(26,Z,120+Ve()*84,4)}else{O.lineWidth=3;for(let Z=46;Z<320;Z+=30){O.beginPath(),O.moveTo(26,Z);for(let pe=26;pe<150+Ve()*70;pe+=9)O.lineTo(pe,Z+Ve()*11-5);O.stroke()}}});let u={typed:t({map:z.typed,emissive:7036745,emissiveIntensity:.35,side:vt}),hand:t({map:z.hand,emissive:7036745,emissiveIntensity:.35,side:vt})},b=_t(64,64,U=>{U.translate(32,32),U.rotate(.785),U.fillStyle="#d9a441",U.fillRect(-15,-15,30,30),U.fillStyle="#2a2015",U.fillRect(-6,-6,12,12)});function A(U,O){let H=new Bn(new Ti({map:b,depthWrite:!1,transparent:!0}));H.scale.setScalar(.13),H.position.set(U.x,O,U.z),H.userData.y=O,i.add(H),U.marker=H}function V(U,O,H,ie,Z,pe=0,ve=!1){let oe=Q(U);if(!oe)return null;let Me=new Je(new kt(.32,.44),u[oe.style]);Me.rotation.set(ve?0:-Math.PI/2,pe,0,"YXZ"),Me.position.set(H,ie,Z),Me.receiveShadow=!0,i.add(Me),A(L({kind:"doc",id:oe.id,room:O,x:H,y:ie,z:Z,r:.36}),ie+(ve?.38:.34))}let Q=U=>e.docs.find(O=>(O.prop||O.id)===U),ce=(U,O,H,ie,Z,pe,ve)=>{let oe=Q(U);oe&&A(L({kind:"doc",id:oe.id,room:O,x:H,y:ie,z:Z,r:pe}),ve)};function xe(U,O,H,ie,Z,pe=.76,ve=0,oe=.06){g(U,ie,oe,Z,O,pe-oe/2,H,ve);let Me=Math.cos(ve),Te=Math.sin(ve);for(let Ne of[-1,1])for(let X of[-1,1]){let Ie=Ne*(ie/2-.07),W=X*(Z/2-.07);g(U,.07,pe-oe,.07,O+Ie*Me+W*Te,(pe-oe)/2,H-Ie*Te+W*Me,ve)}let De=Math.abs(ie*Me)+Math.abs(Z*Te),ae=Math.abs(ie*Te)+Math.abs(Z*Me);M(O,H,De,ae)}function Pe(U,O,H,ie="wood"){let Z=Math.cos(H),pe=Math.sin(H),ve=(oe,Me,Te,De,ae,Ne,X=ie)=>g(X,De,ae,Ne,U+oe*Z+Te*pe,Me,O-oe*pe+Te*Z,H);ve(0,.45,0,.44,.05,.44);for(let oe of[-1,1])for(let Me of[-1,1])ve(oe*.19,.22,Me*.19,.045,.44,.045);for(let oe of[-1,1])ve(oe*.19,.75,-.2,.045,.6,.045);for(let oe of[.65,.82,.98])ve(0,oe,-.2,.36,.08,.03);M(U,O,.46,.46)}let He=new Ti({map:_t(128,128,U=>{let O=U.createRadialGradient(64,64,0,64,64,64);O.addColorStop(0,"rgba(255,196,96,.95)"),O.addColorStop(.25,"rgba(255,150,50,.38)"),O.addColorStop(1,"rgba(255,120,20,0)"),U.fillStyle=O,U.fillRect(0,0,128,128)}),blending:ys,transparent:!0,depthWrite:!1}),ue=new Ct({color:854794,transparent:!0,opacity:.9,roughness:.2,depthWrite:!1}),Ee=new qt({color:16751135,toneMapped:!1,transparent:!0,depthWrite:!1}),Ae=new Ct({color:16770749,transparent:!0,opacity:.26,roughness:.08,depthWrite:!1});function de(U,O,H,ie=!0,Z=1){p("brass",.075*Z,.09*Z,.1*Z,U,O+.05*Z,H),p("brass",.035*Z,.06*Z,.05*Z,U,O+.125*Z,H);let pe=_(new xs([[.045,0],[.068,.07],[.055,.14],[.034,.24]].map(ve=>new Re(ve[0]*Z,ve[1]*Z)),18),ie?Ae:ue,U,O+.15*Z,H,!1);if(pe.renderOrder=2,ie){let ve=_(new Yt(.03*Z,12,10),Ee,U,O+.24*Z,H,!1);ve.scale.y=2.3,ve.renderOrder=4;let oe=new Bn(He);oe.scale.setScalar(.6*Z),oe.position.set(o(U,H)[0],O+.25*Z,o(U,H)[1]),oe.renderOrder=3,i.add(oe)}}function we(U,O,H,ie,Z=0,pe="x"){let ve=-ie/2,oe=["leather","green","blue","black","cream","red"];for(;ve<ie/2-.05;){let Me=.028+Ve()*.038,Te=.2+Ve()*.09;Ve()>.07&&g(oe[Ve()*6|0],pe==="x"?Me:.17,Te,pe==="x"?.17:Me,U+(pe==="x"?ve:0),O+Te/2,H+(pe==="x"?0:ve)),ve+=Me+.004}}let Ce=U=>C([String(U)],64,64,"#d9c78f","#241c12","700 46px Oswald, sans-serif");function Oe(U,O,H,ie,Z,pe,ve){g("brass",pe%Math.PI?.04:ie+.1,Z+.1,pe%Math.PI?ie+.1:.04,U,O,H),S(ve,ie,Z,U+Math.sin(pe)*.026,O,H+Math.cos(pe)*.026,pe)}let q=U=>_t(384,256,(O,H,ie)=>{let Z=O.createLinearGradient(0,0,0,ie);Z.addColorStop(0,`hsl(${U} 22% 48%)`),Z.addColorStop(.55,`hsl(${U+14} 30% 62%)`),Z.addColorStop(.56,`hsl(${U+8} 28% 25%)`),Z.addColorStop(1,`hsl(${U} 34% 13%)`),O.fillStyle=Z,O.fillRect(0,0,H,ie),O.fillStyle="#211d1b",O.beginPath(),O.moveTo(120,142),O.lineTo(256,142),O.lineTo(236,166),O.lineTo(140,166),O.fill(),O.fillRect(186,70,4,74),O.fillRect(150,124,62,18),O.fillRect(206,98,13,28);for(let pe=0;pe<70;pe++)O.fillStyle=`rgba(255,255,255,${Ve()*.16})`,O.fillRect(Ve()*H,146+Ve()*110,12+Ve()*34,1.5)});function k(U,O){g("stone",.5,1.25,.62,U-.95,.62,O),g("stone",.5,1.25,.62,U+.95,.62,O),g("stone",2.4,.32,.62,U,1.36,O),g("stone",2.05,1.9,.42,U,2.5,O-.08),g("stone",2.7,.09,1,U,.045,O+.25),g("black",1.45,1.2,.1,U,.62,O-.24),g("dark",2.8,.1,.56,U,1.57,O+.08),M(U,O+.1,2.6,.9);let H=[];for(let Z=0;Z<4;Z++)p("dark",.06,.07,.8,U-.15+Z*.1,.18+Z%2*.1,O+Z%3*.07,{rz:1.5+Z%2*.25,ry:Z*.3});let ie=_(new Yt(.24,14,8),new Ct({color:1705988,emissive:16730642,emissiveIntensity:1.5,roughness:1}),U,.12,O,!1);ie.scale.set(1.7,.45,.8),p("iron",.012,.012,.8,U+1.35,.5,O+.35,{rz:.12}),p("iron",.012,.012,.8,U+1.43,.5,O+.33,{rz:.06}),p("iron",.13,.15,.05,U+1.39,.12,O+.34),h.push(Z=>{ie.material.emissiveIntensity=1.4+.4*Math.sin(Z*3.1)+.2*Math.sin(Z*7.7)})}let ne=()=>{};function G(U,O,H){g("wood",3.1,1.75,.06,U,1.98,O-.03);let ie={},Z=e.suspects.slice(0,8),pe=Z.length,ve=Math.min(372,1480/pe),oe=Math.min(1,ve/300),Me=(ae,Ne,X)=>{if(Ne=String(Ne||""),ae.measureText(Ne).width<=X*1.25)return Ne;for(;Ne&&ae.measureText(Ne+"\u2026").width>X*1.25;)Ne=Ne.slice(0,-1);return Ne.trim()+"\u2026"},Te=(ae,Ne,X)=>{ae.fillStyle="#8b6840",ae.fillRect(0,0,Ne,X);for(let W=0;W<9e3;W++)ae.fillStyle=`rgba(${Ve()>.5?"40,24,10":"225,185,130"},${Ve()*.25})`,ae.fillRect(Ve()*Ne,Ve()*X,3+Ve()*4,3);ae.textAlign="center";let Ie=Z.map((W,K)=>[Ne/2+(K-(pe-1)/2)*ve,510,W]);ae.fillStyle="#efe6d2",ae.fillRect(Ne/2-230,50,460,130),ae.fillStyle="#2a2420",ae.font="700 52px Oswald",ae.fillText("Who did it?",Ne/2,107),ae.font='34px "Special Elite"',ae.fillText(Me(ae,e.title,420),Ne/2,160,420),ae.strokeStyle="#b3241d",ae.lineWidth=6;for(let[W,K]of Ie)ae.beginPath(),ae.moveTo(Ne/2,178),ae.lineTo(W,K-160*oe),ae.stroke();Ie.forEach(([W,K,te],$)=>{ae.save(),ae.translate(W,K),ae.scale(oe,oe),ae.save(),ae.rotate(($%2?1:-1)*.025),ae.fillStyle="#f1ead9",ae.fillRect(-135,-170,270,390),ae.fillStyle="#4b4a47",ae.fillRect(-115,-150,230,240),ae.fillStyle="#1e1d1c",ae.beginPath(),ae.arc(0,-52,48,0,7),ae.fill(),ae.beginPath(),ae.ellipse(0,78,88,78,0,Math.PI,0),ae.fill(),ae.fillStyle="#efe6d2",ae.font="700 40px Oswald",ae.fillText(te.init||"",0,-38),ae.fillStyle="#2a2420",ae.font="700 42px Oswald",ae.fillText(te.name||"",0,145,250),ae.font='30px "Special Elite"',ae.fillText(Me(ae,te.role,250),0,186,250),ae.restore(),ae.fillStyle="#c8312b",ae.beginPath(),ae.arc(0,-160,13,0,7),ae.fill(),ie[te.id]===1&&(ae.strokeStyle="#c8241d",ae.lineWidth=13,ae.beginPath(),ae.ellipse(0,-25,165,185,-.12,0,6.6),ae.stroke()),ie[te.id]===2&&(ae.strokeStyle="#1c1a19",ae.lineWidth=15,ae.lineCap="round",ae.beginPath(),ae.moveTo(-115,-145),ae.lineTo(115,85),ae.moveTo(115,-145),ae.lineTo(-115,85),ae.stroke()),ae.restore()})},De=_t(1536,830,Te);ne=ae=>{ie=ae;let Ne=De.image;Te(Ne.getContext("2d"),Ne.width,Ne.height),De.needsUpdate=!0},S(De,2.94,1.59,U,1.98,O+.005),f.board=y(16771532,4.5,U,2.7,O+1.8,7.5),L({kind:"board",id:"board",room:H,x:U,y:1.9,z:O+.1,r:1,reach:3.4})}let re=(U,O,H)=>_t(256,256,ie=>{ie.fillStyle=H,ie.fillRect(0,0,256,256),ie.translate(128,128),ie.fillStyle="#1d1712",ie.font="700 30px Oswald",ie.textAlign="center",ie.textBaseline="middle";for(let pe=1;pe<=12;pe++)ie.fillText(pe,Math.sin(pe*Math.PI/6)*96,-Math.cos(pe*Math.PI/6)*96+2);let Z=(pe,ve,oe)=>{ie.save(),ie.rotate(pe),ie.fillRect(-oe/2,-ve,oe,ve+12),ie.restore()};Z((U%12+O/60)*Math.PI/6,54,12),Z(O*Math.PI/30,84,7),ie.beginPath(),ie.arc(0,0,9,0,7),ie.fill()});function D(U,O,H){let ie=Math.cos(H),Z=Math.sin(H),pe=(ve,oe,Me,Te,De,ae)=>g("leather",Te,De,ae,U+ve*ie+Me*Z,oe,O-ve*Z+Me*ie,H);pe(0,.28,0,.82,.34,.8),pe(0,.5,.05,.6,.14,.66),pe(0,.78,-.34,.8,.75,.18),pe(-.38,.5,.02,.16,.4,.8),pe(.38,.5,.02,.16,.4,.8),M(U,O,.95,.95)}let Se=_t(512,1024,U=>{U.strokeStyle="#f3efe2",U.lineWidth=17,U.lineJoin="round",U.lineCap="round",U.beginPath(),U.arc(270,120,66,2.2,7.3),U.stroke(),U.beginPath(),U.moveTo(222,176),U.lineTo(150,226),U.lineTo(52,150),U.lineTo(24,196),U.lineTo(150,330),U.lineTo(176,560),U.lineTo(120,920),U.lineTo(180,944),U.lineTo(262,640),U.lineTo(368,900),U.lineTo(424,868),U.lineTo(338,540),U.lineTo(352,330),U.lineTo(452,478),U.lineTo(496,446),U.lineTo(390,236),U.lineTo(310,178),U.stroke()});function ye(U,O,H,ie){let Z=C([String(U)],128,128,"#dba528","#1b1507","700 96px Oswald");for(let pe of[0,Math.PI]){let ve=S(Z,.2,.24,O+Math.sin(ie+pe)*.055,.115,H+Math.cos(ie+pe)*.055,ie+pe,-.42,{side:vt})}}let be=new Je(new Yt(150,32,16),new xn({side:$t,depthWrite:!1,fog:!1,uniforms:{flash:{value:0},hor:{value:new B(.03,.052,.082)},zen:{value:new B(.006,.011,.022)}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float flash;uniform vec3 hor;uniform vec3 zen;void main(){float h=clamp(p.y,0.,1.);vec3 c=mix(hor,zen,smoothstep(0.,.45,h));float n=sin(p.x*9.+sin(p.z*7.)*2.)*sin(p.y*16.+p.x*5.);c+=n*.0035;c+=flash*vec3(.34,.42,.58)*(1.-h*.7);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));i.add(be),f.sky=be.material.uniforms.flash;function ge(U,O){let ie=new Float32Array(9e3);for(let oe=0;oe<1500;oe++){let Me,Te;do Me=(Ve()-.5)*46,Te=(Ve()-.5)*46;while(U(Me,Te));let De=Ve()*9;ie.set([Me,De,Te,Me+.02,De+.42,Te],oe*6)}let Z=new xt;Z.setAttribute("position",new It(ie,3));let pe=new mr(Z,new ms({color:10336460,transparent:!0,opacity:.3,depthWrite:!1}));pe.frustumCulled=!1,i.add(pe);let ve=0;h.push(oe=>{let Me=Math.min(oe-ve,.1)*13;ve=oe;for(let Te=0;Te<1500;Te++){let De=ie[Te*6+1]-Me;De<-1&&(De+=9.5),ie[Te*6+1]=De,ie[Te*6+4]=De+.42}Z.attributes.position.needsUpdate=!0})}let I={};function T(){for(let[O,H]of Object.entries(a)){let ie=new Je(Ri(H),n[O]);ie.castShadow=ie.receiveShadow=!0,ie.matrixAutoUpdate=!1,i.add(ie),H.forEach(Z=>Z.dispose())}i.add(f.hemi=new Mr(9414333,4863268,.62));let U=Object.fromEntries(Object.entries(f).filter(([O,H])=>H.isPointLight&&I[O]!==0).map(([O,H])=>[O,H.intensity]));h.push(O=>{let H=0;for(let ie in U){H++;let Z=I[ie]??.055;f[ie].intensity=U[ie]*(1+Z*(Math.sin(O*(5.1+H))*.5+Math.sin(O*(11.3+H*1.7))*.5))}})}function Y(U,O){for(let H of h)H(U);for(let H in ee){let ie=ee[H];if(ie.open&&ie.k<1){ie.k=Math.min(1,ie.k+O*.8);let Z=1-(1-ie.k)**3;ie.g.rotation.y=ie.base+Z*ie.swing}ie.open&&ie.tape.visible&&(ie.tape.position.y-=O*2.6,ie.tape.rotation.x+=O*2,ie.tape.position.y<.1&&(ie.tape.visible=!1))}for(let H of l)H.marker?.visible&&(H.marker.position.y=H.marker.userData.y+Math.sin(U*2+H.x)*.02)}return{dome:be,M:n,S:f,std:t,buckets:a,obstacles:c,picks:l,anim:h,flick:I,setFrame:r,at:o,add:E,box:g,cyl:p,sph:v,tor:w,block:M,mesh:_,plane:S,text:C,light:y,wall:F,door:N,win:J,doors:ee,hang:j,pick:L,marker:A,docFor:Q,paper:V,look:ce,table:xe,chair:Pe,glowM:He,flameM:Ee,lamp:de,books:we,tagT:Ce,framed:Oe,seaPic:q,hearth:k,board:G,setMarks:U=>ne(U),face:re,arm:D,outT:Se,tent:ye,weather:ge,finish:T,update:Y}}var Yo=new B;function Hn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Yo.copy(e),Yo[n]=0,Yo.normalize();let l=.5*o/(o+a),h=1-Yo.angleTo(i)/c;return Math.sign(Yo[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Rs=class i extends Ht{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,h=new B(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,x=f.length/6,E=new B,g=.5/o;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[p+0]=h.x*Math.sign(c.x)+l.x*r,f[p+1]=h.y*Math.sign(c.y)+l.y*r,f[p+2]=h.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/x)){case 0:E.set(1,0,0),m[v+0]=Hn(E,l,"z","y",r,n),m[v+1]=1-Hn(E,l,"y","z",r,t);break;case 1:E.set(-1,0,0),m[v+0]=1-Hn(E,l,"z","y",r,n),m[v+1]=1-Hn(E,l,"y","z",r,t);break;case 2:E.set(0,1,0),m[v+0]=1-Hn(E,l,"x","z",r,e),m[v+1]=Hn(E,l,"z","x",r,n);break;case 3:E.set(0,-1,0),m[v+0]=1-Hn(E,l,"x","z",r,e),m[v+1]=1-Hn(E,l,"z","x",r,n);break;case 4:E.set(0,0,1),m[v+0]=1-Hn(E,l,"x","y",r,e),m[v+1]=1-Hn(E,l,"y","x",r,t);break;case 5:E.set(0,0,-1),m[v+0]=Hn(E,l,"x","y",r,e),m[v+1]=1-Hn(E,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Cc=class extends kn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ht;e.deleteAttribute("uv");let t=new Ct({side:$t}),n=new Ct,s=new Yi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new mo(e,n,6),a=new Ot;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Je(e,Ur(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Je(e,Ur(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Je(e,Ur(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Je(e,Ur(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Je(e,Ur(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let m=new Je(e,Ur(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ur(i){return new Po({color:0,emissive:16777215,emissiveIntensity:i})}var ad=7,We=()=>(ad=ad*16807%2147483647)/2147483647;function Tn(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Hi(s);return n&&(r.colorSpace=Xt),r.anisotropy=8,r.wrapS=r.wrapT=Vi,r}var Oc=(i,e,t,n,s,r=.5)=>{for(let o=0;o<n;o++)i.fillStyle=`rgba(${We()<r?"255,255,255":"0,0,0"},${We()*s})`,i.fillRect(We()*e,We()*t,1+We()*2,1+We()*2)},C0=(i,e,t,n,s)=>{for(let r=0;r<n;r++){let o=12+We()*70,a=We()*e,c=We()*t;i.fillStyle=`rgba(${We()<.5?"255,255,255":"0,0,0"},${We()*s})`;for(let l of[-e,0,e])for(let h of[-t,0,t])i.beginPath(),i.arc(a+l,c+h,o,0,7),i.fill()}},Is=(i,e,t,n,s=7)=>Tn(1024,1024,(r,o,a)=>{let c=a/n;for(let l=0;l<n;l++){let h=-We()*500;for(;h<o;){let f=380+We()*460,d=t+(We()-.5)*s;r.save(),r.beginPath(),r.rect(h,l*c,f,c),r.clip(),r.fillStyle=`hsl(${i+(We()-.5)*5} ${e}% ${d}%)`,r.fillRect(h,l*c,f,c);for(let m=0;m<22;m++){r.strokeStyle=`rgba(${We()>.6?"255,225,190":"20,8,0"},${We()*.13})`,r.lineWidth=.6+We()*1.8;let x=l*c+We()*c;r.beginPath(),r.moveTo(h,x),r.bezierCurveTo(h+f*.3,x+We()*9-4,h+f*.6,x+We()*9-4,h+f,x),r.stroke()}r.restore(),r.fillStyle="rgba(15,6,0,.55)",r.fillRect(h+f-1.5,l*c,2.5,c),h+=f}r.fillStyle="rgba(15,6,0,.55)",r.fillRect(0,l*c,o,2.5)}}),Qi=(i,e,t,n)=>Tn(512,512,(s,r)=>{s.fillStyle=n,s.fillRect(0,0,r,r);let o=r/t;for(let a=0;a<t;a++)for(let c=0;c<t;c++)s.fillStyle=(c+a)%2?i:e,s.fillRect(c*o+2,a*o+2,o-4,o-4);Oc(s,r,r,3e3,.07)}),tn=(i,e=9e3,t=.07,n=60)=>Tn(512,512,(s,r)=>{s.fillStyle=i,s.fillRect(0,0,r,r),C0(s,r,r,n,.025),Oc(s,r,r,e,t)}),Lc=(i,e)=>Tn(512,512,(t,n)=>{t.fillStyle=e,t.fillRect(0,0,n,n);for(let s=0,r=0;s<512;s+=32,r++)for(let o=-(r%2)*48;o<512;o+=96){let a=We()*26-13;t.fillStyle=`rgb(${i.map(c=>c+a).join()})`,t.fillRect(o+2,s+2,92,28)}Oc(t,n,n,6e3,.1)}),m_=()=>Tn(1024,1024,(i,e)=>{i.fillStyle="#4a4e52",i.fillRect(0,0,e,e),C0(i,e,e,80,.018),Oc(i,e,e,3e4,.22)}),g_=()=>Tn(1024,1024,(i,e)=>{i.fillStyle="#4c5a35",i.fillRect(0,0,e,e),C0(i,e,e,120,.05);for(let t=0;t<26e3;t++){i.strokeStyle=`hsla(${70+We()*35} 30% ${18+We()*26}% / .6)`;let n=We()*e,s=We()*e;i.beginPath(),i.moveTo(n,s),i.lineTo(n+We()*6-3,s-4-We()*7),i.stroke()}}),Jo={},x_={oak:[()=>Is(29,36,40,8),.42,{roughness:.5}],pine:[()=>Is(32,44,46,6,9),.5,{roughness:.62}],walnut:[()=>Is(22,38,24,4,5),.5,{roughness:.42}],logs:[()=>Is(28,34,34,6,9),.55,{roughness:.8}],deck:[()=>Is(30,12,42,7,10),.55,{roughness:.9}],carpetR:[()=>tn("#6f4a44",26e3,.13),.8,{roughness:1}],carpetB:[()=>tn("#4d5a66",26e3,.13),.8,{roughness:1}],tile:[()=>Qi("#d8dcd8","#cdd2cf",4,"#8f9896"),.9,{roughness:.3}],tileD:[()=>Qi("#e7e2d6","#58616a",4,"#77736a"),.7,{roughness:.32}],concrete:[()=>tn("#85888a",22e3,.1,160),.3,{roughness:.92}],asphalt:[m_,.28,{roughness:.95}],grass:[g_,.25,{roughness:1}],gravel:[()=>Tn(512,512,(i,e)=>{i.fillStyle="#6a665f",i.fillRect(0,0,e,e);for(let t=0;t<5200;t++)i.fillStyle=`hsl(35 ${4+We()*7}% ${28+We()*32}%)`,i.beginPath(),i.ellipse(We()*e,We()*e,2+We()*4,2+We()*3,We()*3,0,7),i.fill()}),.5,{roughness:1}],brick:[()=>Lc([132,74,58],"#a59c90"),.55,{roughness:.95}],block:[()=>Lc([140,143,143],"#6f7272"),.3,{roughness:.95}],sage:[()=>tn("#a9b3a2"),.4,{}],cream:[()=>tn("#d3c7ae"),.4,{}],rose:[()=>tn("#c2a493"),.4,{}],greyw:[()=>tn("#b9c0c5"),.4,{}],blue:[()=>tn("#8097aa"),.4,{}],navy:[()=>tn("#2c4256"),.4,{}],ceil:[()=>tn("#d9d7d0"),.4,{roughness:1}],bath:[()=>Qi("#bcd0cf","#c6d8d6",5,"#8fa3a2"),.8,{roughness:.35}],ceilT:[()=>Qi("#d6d8d6","#d0d3d1",2,"#9aa09e"),.8,{roughness:1}],white:[null,1,{color:15328991,roughness:.5}],trim:[null,1,{color:14999765,roughness:.55}],black:[null,1,{color:1513755,roughness:.5}],dark:[null,1,{color:2830131,roughness:.7}],grey:[null,1,{color:8226187,roughness:.7}],steel:[null,1,{color:11844802,metalness:.85,roughness:.3}],iron:[null,1,{color:3422010,metalness:.6,roughness:.55}],brass:[null,1,{color:12884554,metalness:.85,roughness:.3}],porcelain:[null,1,{color:15856626,roughness:.14}],fabG:[()=>tn("#4b6153",2e4,.13),2,{roughness:1}],fabB:[()=>tn("#3f536b",2e4,.13),2,{roughness:1}],fabR:[()=>tn("#7c3b35",2e4,.13),2,{roughness:1}],fabT:[()=>tn("#a58d6b",2e4,.13),2,{roughness:1}],linen:[()=>tn("#dfdacd",14e3,.06),2,{roughness:1}],leather:[()=>tn("#4a2c20",9e3,.08),2,{roughness:.4}],paper:[null,1,{color:16183778,roughness:.9}],tape:[null,1,{color:16053486,roughness:.7}],yellow:[null,1,{color:16106776,roughness:.55}],red:[null,1,{color:10826282,roughness:.5}],green:[null,1,{color:3496255,roughness:.7}],bluep:[null,1,{color:3104655,roughness:.5}],orange:[null,1,{color:13133866,roughness:.6}],leaf:[null,1,{color:4156220,roughness:.9,side:vt}],bark:[null,1,{color:4930092,roughness:1}],pineleaf:[null,1,{color:2506030,roughness:1}],blood:[null,1,{color:6165263,roughness:.3}],mud:[null,1,{color:4864552,roughness:.7}],rubber:[null,1,{color:2105636,roughness:.9}],rope:[null,1,{color:11573352,roughness:1}],glass:[null,1,{color:12572902,transparent:!0,opacity:.2,roughness:.05,metalness:.1,depthWrite:!1,side:vt}],glassD:[null,1,{color:2109500,transparent:!0,opacity:.72,roughness:.06,metalness:.3,side:vt}],shard:[null,1,{color:13954808,transparent:!0,opacity:.62,roughness:.04,metalness:.4,side:vt}],wine:[null,1,{color:4853531,roughness:.1}],amber:[null,1,{color:9062930,roughness:.1,transparent:!0,opacity:.85}],bottle:[null,1,{color:1847328,roughness:.1,transparent:!0,opacity:.88}],lampOn:[null,1,{color:16773846,emissive:16768926,emissiveIntensity:1.6}],panelOn:[null,1,{color:16777215,emissive:15266815,emissiveIntensity:1.5}],screen:[null,1,{color:861494,emissive:3110824,emissiveIntensity:.7,roughness:.3}],ledR:[null,1,{color:3145728,emissive:16724e3,emissiveIntensity:2}],ledG:[null,1,{color:12304,emissive:3211136,emissiveIntensity:1.6}],copR:[null,1,{color:5900812,emissive:16718362,emissiveIntensity:1.1}],copB:[null,1,{color:662106,emissive:2775807,emissiveIntensity:1.3}],bulb:[null,1,{color:15328470,emissive:16773336,emissiveIntensity:0}],ember:[null,1,{color:4198400,emissive:16734740,emissiveIntensity:1.6}]};function Uc(i){if(Jo[i])return Jo[i];if(/^#/.test(i))return Jo[i]=Object.assign(new Ct({color:i,roughness:.85}),{uvs:1});let e=x_[i];if(!e)throw new Error("material "+i);let t=new Ct({roughness:.85,...e[2]});return e[0]&&(t.map=e[0](),/brick|block|logs|deck|gravel|oak|pine|tile/.test(i)&&(t.bumpMap=t.map,t.bumpScale=/oak|pine|tile/.test(i)?.6:1.6)),I0(t,i),t.uvs=e[1],t.name=i,Jo[i]=t}var __=/^(glass|shard|tape|lampOn|panelOn|ceilX)$/,kc=class{constructor(i){this.root=i,this.b={},this.m=new it,this.stack=[],this.geos=[],this.block=[],this.sight=[]}at(i,e,t,n,s){this.stack.push(this.m.clone()),this.m.multiply(new it().makeRotationY(n||0).setPosition(i,e,t));let r=s(this);return this.m=this.stack.pop(),r}geo(i,e,t=0,n=0,s=0,r=0,o=0,a=0,c=!1){let l=e.index?e.toNonIndexed():e;l.applyMatrix4(new it().compose(new B(t,n,s),new Lt().setFromEuler(new Vt(r,o,a,"YXZ")),new B(1,1,1))),l.applyMatrix4(this.m);let h=Uc(i).uvs,f=l.attributes.position,d=l.attributes.normal,m=l.attributes.uv;if(c)for(let x=0;x<f.count;x++){let E=Math.abs(d.getX(x)),g=Math.abs(d.getY(x)),p=Math.abs(d.getZ(x));g>=E&&g>=p?m.setXY(x,f.getX(x)*h,f.getZ(x)*h):E>p?m.setXY(x,f.getZ(x)*h,f.getY(x)*h):m.setXY(x,f.getX(x)*h,f.getY(x)*h)}for(let x of Object.keys(l.attributes))["position","normal","uv"].includes(x)||l.deleteAttribute(x);(this.b[i]||=[]).push(l)}box(i,e,t,n,s,r,o,a=0,c=0,l=0){let h=Math.min(e,t,n),f=Math.max(e,t,n),d=h>=.022&&f<2.65&&f>.12&&/^(walnut|oak|pine|iron|brass|steel|grey|black|white|dark|porcelain|trim|fab.|leather|linen|yellow|bluep)$/.test(i),m=Math.min(h*.24,/^(fab.|leather|linen)$/.test(i)?.046:.011);this.geo(i,d?new Rs(e,t,n,1,m):new Ht(e,t,n),s,r,o,c,a,l,!0)}rbox(i,e,t,n,s,r,o,a=.05,c=0,l=0,h=0){this.geo(i,new Rs(e,t,n,a<=.018?1:a<=.045?2:3,Math.min(a,e/2.01,t/2.01,n/2.01)),s,r,o,l,c,h,!0)}cyl(i,e,t,n,s,r,o,a=0,c=0,l=20){this.geo(i,new jt(e,t,n,l),s,r,o,a,0,c)}sph(i,e,t,n,s,r=1){let o=new Yt(e,28,18);o.scale(1,r,1),this.geo(i,o,t,n,s)}tor(i,e,t,n,s,r,o=0,a=0,c=6.2832){this.geo(i,new Un(e,t,8,26,c),n,s,r,o,a)}lathe(i,e,t,n,s,r=0,o=0){this.geo(i,new xs(e.map(a=>new Re(a[0],a[1])),20),t,n,s,r,0,o)}solid(i,e,t,n){let s=new B(i-t/2,0,e-n/2).applyMatrix4(this.m),r=new B(i+t/2,0,e+n/2).applyMatrix4(this.m);this.block.push([Math.min(s.x,r.x),Math.max(s.x,r.x),Math.min(s.z,r.z),Math.max(s.z,r.z)])}world(i,e,t){return new B(i,e,t).applyMatrix4(this.m)}finish(){for(let[i,e]of Object.entries(this.b)){let t=Ri(e,!1);e.forEach(s=>s.dispose());let n=new Je(t,Uc(i));n.name=i,n.castShadow=!__.test(i),n.receiveShadow=!/glass|lampOn|panelOn/.test(i),n.matrixAutoUpdate=!1,/glass|shard/.test(i)&&(n.renderOrder=2),this.root.add(n)}this.b={}}};function A0(i,e,t,n,s,r){return Tn(e,t,o=>{o.fillStyle=n,o.fillRect(0,0,e,t),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.font=r,i.forEach((a,c)=>o.fillText(a,e/2,t*(c+.5)/i.length+2,e-14))})}var ld;function ln(i,e,t,n,s,r=.012){ld||=Tn(128,128,a=>{let c=a.createRadialGradient(64,64,18,64,64,64);c.addColorStop(0,"rgba(0,0,0,.62)"),c.addColorStop(.6,"rgba(0,0,0,.3)"),c.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=c,a.fillRect(0,0,128,128)});let o=new Je(new kt(n*1.35,s*1.35),Jo.contact||=new qt({map:ld,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));o.rotation.x=-Math.PI/2,o.position.set(e,r,t),o.renderOrder=1,i.add(o)}function pd(i){let e=new yt,t=new Ei([new Re(-.09,0),new Re(.09,0),new Re(.066,.17),new Re(-.066,.17)]),n=Tn(128,128,c=>{c.fillStyle="#f5c518",c.fillRect(0,0,128,128),c.fillStyle="#17130a",c.font='700 104px "Barlow Condensed"',c.textAlign="center",c.textBaseline="middle",c.fillText(i,64,70)}),s=new Co(t),r=s.attributes.uv,o=s.attributes.position;for(let c=0;c<o.count;c++)r.setXY(c,(o.getX(c)+.09)/.18,o.getY(c)/.17);let a=new Ct({map:n,side:vt,roughness:.5,emissive:16106776,emissiveIntensity:.12});for(let c of[0,1]){let l=new Je(s,a);l.rotation.order="YXZ",l.rotation.set(-.42,c*Math.PI,0),l.position.z=c?-.072:.072,l.castShadow=!0,e.add(l)}return e}function md(i,e,t){let n=new B(0,1,0);function s(r,o,a,c){let l=a.clone().sub(o),h=a.clone().lerp(o,.5),f=new jt(c,c,l.length(),14);f.applyQuaternion(new Lt().setFromUnitVectors(n,l.normalize())),i.geo(r,f,h.x,h.y,h.z)}i.cyl("black",.052,.056,.095,0,.69,0),i.cyl("steel",.015,.015,.38,0,.49,0),i.cyl("black",.036,.036,.06,0,.31,0);for(let r=0;r<3;r++){let o=.25+r*2*Math.PI/3,a=Math.sin(o)*.415,c=Math.cos(o)*.415,l=i.world(a,0,c),h=l.x*60+470,f=l.z*60+320,d=t&&h>t[0]&&f>t[1]&&h<t[0]+t[2]&&f<t[1]+t[3]?.026:0,m=new B(a,d+.026,c),x=new B(a*.075,.69,c*.075);s("yellow",x,m,.017),s("black",new B(0,.31,0),x.clone().lerp(m,.49),.009),s("black",m,m.clone().lerp(x,.115),.021),i.cyl("black",.025,.034,.034,a,d+.017,c),ln(e,l.x,l.z,.16,.14,d+.002)}}var cd=1729,Zt=()=>((cd=Math.imul(cd,1664525)+1013904223|0)>>>0)/4294967296;function I0(i,e){let t={oak:8,pine:6,logs:6,walnut:4,deck:7}[e];if(t){let n=i.map.image.getContext("2d"),s=1024/t;n.globalCompositeOperation="multiply";for(let r=0;r<t;r++){let o=Array.from({length:3},()=>[Zt()*1024,(.2+Zt()*.6)*s,10+16*Zt()]);n.save(),n.translate(0,s*r),n.beginPath(),n.rect(0,0,1024,s),n.clip();for(let c=0;c<s*1.3;c++){let l=Zt()*s,h=Zt()*.75;n.lineWidth=.4+Zt()*1.9,n.strokeStyle="rgba(65,32,14,"+(.025+Zt()*.18)+")",n.beginPath();for(let f=0;f<=1024;f+=5){let d=l+2*Math.sin(f/43+l/16)+1.2*Math.sin(f/15+h+l/24);for(let[m,x,E]of o)d+=Math.sign(l-x)*E*.37*Math.exp(-((f-m)**2/(E*E*4)+(l-x)**2/320));n.lineTo(f,d+Zt()*.7)}n.stroke()}for(let[c,l,h]of o)for(let f=1;f<7;f++)n.strokeStyle="rgba(48,20,7,.32)",n.beginPath(),n.ellipse(c,l,h*f*.16,h*f*.053,.03,0,Math.PI*2),n.stroke();let a=n.createLinearGradient(0,0,0,s);a.addColorStop(0,"#4f3221"),a.addColorStop(.03,"#ffffff"),a.addColorStop(.95,"#ffffff"),a.addColorStop(1,"#81583b"),n.fillStyle=a,n.fillRect(0,0,1024,s),n.restore()}n.globalCompositeOperation="source-over",i.bumpMap=i.map,i.bumpScale=.22,i.roughness=e==="logs"?.84:.49}if(/^(fab.|linen|carpet.)$/.test(e)){let n=i.map.image.getContext("2d");for(let s=0;s<512;s+=4)n.fillStyle="#130f1430",n.fillRect(0,s,512,1),n.fillRect(s,0,1,512),n.fillStyle="#fff3d717",n.fillRect(0,s+1,512,1)}if(e==="concrete"||e==="asphalt"||e==="block"){let n=i.map.image.getContext("2d"),s=n.canvas.width;for(let r=0;r<130;r++){let o=Zt()*s,a=Zt()*s,c=Zt()*6.28;n.beginPath(),n.moveTo(o,a);for(let l=0;l<12;l++)c+=Zt()-.5,o+=Math.cos(c)*Zt()*4,a+=Math.sin(c)*Zt()*4,n.lineTo(o,a);n.strokeStyle="#1e22252b",n.lineWidth=.5+Zt(),n.stroke()}i.bumpMap=i.map,i.bumpScale=.36}}function Bc(i,e,t){let n=Tn(1024,768,r=>{for(let[o,a]of[[e,.28],[t,.2]])for(let[c,l,h,f]of o){let d=(l-c)*64,m=(f-h)*64;if(!(d<2||m<2))for(let[x,E]of[[23,.85],[7,1.3]])r.save(),r.filter="blur("+x+"px)",r.fillStyle="rgba(12,9,7,"+a*E+")",r.fillRect(512+c*64,384+h*64,d,m),r.restore()}}),s=new Je(new kt(16,12),new qt({map:n,transparent:!0,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.001,s.renderOrder=1,s.userData.localMap=!0,i.add(s)}var hd;function gd(i,e,t,n,s){hd||=Tn(1024,768,o=>{o.fillStyle="#773334",o.fillRect(0,0,1024,768);let a=(l,h,f)=>{o.lineWidth=f,o.strokeStyle=h,o.strokeRect(l,l,1024-l*2,768-l*2)},c=(l,h,f,d)=>{o.fillStyle=d,o.beginPath(),o.moveTo(l,h-f),o.lineTo(l+f,h),o.lineTo(l,h+f),o.lineTo(l-f,h),o.fill()};a(41,"#282d36",66);for(let l of[6,15,65,75,88])a(l,"#caa477",l===75?8:3);for(let l=0;l<30;l++)for(let h=0;h<22;h++){let f=48+32*l,d=48+32*h;l===0||l===29||h===0||h===21?(c(f,d,14,"#ca9764"),c(f,d,8,"#753526"),c(f,d,4,"#ffe0b2")):(l+h)%2===0&&(c(f,d,13,"#5d2727"),c(f,d,7,"#ac6146"),c(f,d,4,"#683433"))}for(let l of[256,512,768])for(let[h,f]of[[131,"#572729"],[120,"#c39666"],[111,"#272f35"],[88,"#9b5639"],[81,"#59212a"],[52,"#d1a96c"],[38,"#26343c"],[18,"#a04e38"]])c(l,384,h,f);for(let l=0;l<1024;l+=3)o.fillStyle="#12040333",o.fillRect(l,0,1,768),o.fillRect(0,l,1024,1);for(let l=0;l<56e3;l++)o.fillStyle=Zt()<.5?"#e9cda52b":"#16090435",o.fillRect(Zt()*1024,Zt()*768,1+Zt()*4,1+Zt()*2)});let r=new Je(new kt(n-.035,s-.035),new Ct({map:hd,roughness:1}));r.rotation.x=-Math.PI/2,r.position.set(e,.026,t),r.receiveShadow=!0,i.add(r)}var ud;function Ds(i,e,t,n,s,r){ud||=Tn(128,128,a=>{let c=a.createRadialGradient(64,64,0,64,64,64);for(let[l,h]of[[0,.33],[.15,.15],[.42,.055],[1,0]])c.addColorStop(l,"rgba(255,255,255,"+h+")");a.fillStyle=c,a.fillRect(0,0,128,128)});let o=new Bn(new Ti({map:ud,color:s,blending:ys,depthWrite:!1}));return o.scale.setScalar(r),o.position.set(e,t,n),i.add(o),o}var Ko=(i,e,t,n,s,r=.05)=>{for(let o of[-1,1])for(let a of[-1,1])i.box(e,r,s,r,o*(t/2-r),s/2,a*(n/2-r))},xd=["#7c3b35","#3f536b","#4b6153","#b08a4a","#d6cdb8","#2b2f33","#8a5a3b","#5b4a6b"],b_=(i,e,t,n,s,r=.26)=>{let o=e;for(;o<t-.05;){let a=.022+We()*.03,c=r*(.68+We()*.3);i.box(xd[We()*8|0],a,c,.16,o+a/2,n+c/2,s,0,0,We()>.93?.18:0),o+=a+.003,We()>.9&&(o+=.1)}},ji=(i,e,t,n,s=5,r=.2)=>{for(let o=0;o<s;o++)i.box("paper",.21,.0025,.297,e+(We()-.5)*r,t+.003+o*.003,n+(We()-.5)*r,We()*1.4-.7)},Fr=(i,e,t,n,s="white")=>{i.lathe(s,[[0,0],[.036,0],[.04,.09],[.034,.09],[.032,.01],[0,.01]],e,t,n),i.tor(s,.025,.006,e+.044,t+.046,n)},y_=(i,e,t,n,s,r=!0)=>{let o=[[0,0],[.034,.002],[.005,.012],[.004,.085],[.03,.11],[.04,.15],[.032,.2]];r?(i.lathe("glass",o,e,t,n),s&&i.lathe("wine",[[0,.1],[.028,.11],[.037,.145],[0,.146]],e,t,n)):i.lathe("glass",o,e,t+.2,n,Math.PI)},v_=(i,e,t,n,s,r=!0,o="glass")=>{let a=[[0,.004],[.034,.004],[.04,.1],[.037,.1],[.032,.012]];i.lathe(o,a,e,r?t:t+.1,n,r?0:Math.PI),s&&i.cyl("amber",.034,.032,.035,e,t+.025,n)},M_=(i,e,t,n,s="bottle")=>{i.lathe(s,[[0,0],[.038,0],[.039,.18],[.03,.22],[.014,.25],[.014,.31],[0,.31]],e,t,n),i.cyl("paper",.0395,.0395,.08,e,t+.1,n)},Ps=(i,e,t,n,s="walnut",r="fabG")=>i.at(e,0,t,n,()=>{Ko(i,s,.42,.42,.44,.035),i.rbox(r,.43,.06,.43,0,.46,0,.025);for(let o of[-1,1])i.box(s,.035,.5,.035,o*.185,.7,-.19);for(let o of[.62,.76,.9])i.box(s,.38,.06,.02,0,o,-.19);i.solid(0,0,.36,.36)}),jo=(i,e,t,n)=>i.at(e,0,t,n,()=>{for(let s=0;s<5;s++){let r=s*1.2566;i.box("black",.3,.03,.04,Math.sin(r)*.14,.08,Math.cos(r)*.14,r+1.57),i.sph("black",.03,Math.sin(r)*.28,.03,Math.cos(r)*.28)}i.cyl("steel",.025,.025,.34,0,.26,0),i.rbox("dark",.48,.08,.46,0,.46,0,.035),i.rbox("dark",.44,.56,.07,0,.84,-.22,.035,0,-.08),i.solid(0,0,.4,.4)}),Qo=(i,e,t,n,s=!0)=>{i.cyl("brass",.07,.08,.02,e,t+.01,n),i.cyl("brass",.012,.012,.26,e,t+.14,n),i.lathe(s?"lampOn":"linen",[[.12,.24],[.075,.42]],e,t,n)},_d=(i,e,t,n=1)=>{i.lathe("#8d5a42",[[0,0],[.13*n,0],[.17*n,.3*n],[.15*n,.3*n],[0,.27*n]],e,0,t);for(let s=0;s<16;s++){let r=new Yt(.17*n,7,5);r.scale(.32,1.5,.08),r.translate(0,.26*n,0),i.geo("leaf",r,e,.3*n,t,.3+We()*.8,s*2.4,0)}i.solid(e,t,.3*n,.3*n)},bd=(i,e,t,n,s=0,r="screen")=>i.at(e,t,n,s,()=>{i.box("black",.22,.012,.16,0,.006,0),i.box("black",.03,.16,.03,0,.08,-.03),i.rbox("black",.56,.34,.03,0,.32,0,.012),i.box(r,.52,.3,.004,0,.32,.017)}),yd=(i,e,t,n,s=0)=>i.at(e,t,n,s,()=>{i.rbox("steel",.33,.016,.23,0,.008,0,.006),i.box("black",.28,.002,.1,0,.018,-.02),i.box("steel",.33,.22,.01,0,.12,-.15,0,-.25),i.box("screen",.3,.19,.004,0,.122,-.143,0,-.25)}),Nc=(i,e,t,n)=>{i.cyl("steel",.014,.018,.2,e,t+.1,n),i.tor("steel",.07,.011,e,t+.2,n+.07,0,Math.PI/2,Math.PI);for(let s of[-1,1])i.box("steel",.05,.018,.018,e+s*.09,t+.05,n)};function Fc(i,e,t,n=.92,s="white",r="fabT"){let o=Math.max(2,Math.round(e/.55));i.box(r,e,n-.13,t-.03,0,.1+(n-.13)/2,-.015),i.box("dark",e,.1,t-.1,0,.05,-.05),i.rbox(s,e+.03,.04,t+.03,0,n-.01,.005,.012);for(let a=0;a<o;a++){let c=-e/2+(a+.5)*e/o;i.rbox(r,e/o-.02,n-.2,.02,c,.1+(n-.16)/2,t/2-.022,.008),i.box("steel",.012,.14,.02,c+(a%2?-1:1)*(e/o/2-.06),n-.32,t/2)}i.solid(0,0,e,t)}var vd=(i,e,t,n)=>{i.box(n,e,.62,.32,0,1.75,-t/2+.16);for(let s=0;s<3;s++)i.rbox(n,e/3-.02,.58,.02,(s-1)*e/3,1.75,-t/2+.33,.008)};function Ic(i="fabT",e="white"){return(t,n,s)=>(Fc(t,n,s,.92,e,i),t.box("steel",.56,.02,.42,0,.935,.02),t.box("dark",.5,.012,.36,0,.942,.02),Nc(t,0,.94,-s/2+.1),vd(t,n,s,i),t.rbox("orange",.1,.03,.07,.38,.96,.1,.01),t.cyl("green",.03,.034,.17,-.4,1.03,-.12),{h:1.05,uv:[.1,.955,.05]})}function fd(i,e,t){return Fc(i,e,t,.84,"porcelain","white"),i.lathe("porcelain",[[0,0],[.17,.03],[.23,.1],[.21,.1],[.15,.035],[0,.02]],0,.84,.02),Nc(i,0,.85,-t/2+.08),i.box("steel",e*.8,.8,.02,0,1.62,-t/2+.02),i.box("glassD",e*.77,.76,.01,0,1.62,-t/2+.034),i.box("lampOn",e*.6,.06,.07,0,2.1,-t/2+.06),{h:1.9,uv:[.15,1.55,-t/2+.05,1]}}function T0(i){return(e,t,n)=>{e.rbox(i,t,.26,n-.1,0,.25,.02,.06),e.rbox(i,t,.56,.24,0,.52,-n/2+.14,.09);for(let o of[-1,1])e.rbox(i,.2,.42,n-.04,o*(t/2-.1),.39,0,.08);let s=t>2.6?3:2,r=(t-.42)/s;for(let o=0;o<s;o++){let a=-t/2+.21+r*(o+.5);e.rbox(i,r-.02,.16,n-.34,a,.45,.1,.05),e.rbox(i,r-.04,.38,.15,a,.7,-n/2+.3,.06,0,-.14)}e.rbox("fabT",.4,.38,.13,-t/2+.43,.7,.04,.06,.35,-.3);for(let o of[-1,1])for(let a of[-1,1])e.cyl("walnut",.025,.018,.12,o*(t/2-.12),.06,a*(n/2-.12));return e.solid(0,0,t,n),{h:.85,uv:[.3,.55,.15]}}}function $o(i="walnut",e="home"){return(t,n,s,r)=>{t.rbox(i,n,.045,s,0,.745,0,.012),t.box(i,.4,.66,s-.08,n/2-.24,.36,0),t.box(i,.04,.72,s-.08,-n/2+.05,.36,0);for(let c=0;c<3;c++){let l=r.C.staging==="burglary"&&c===0&&r.scene==="apartment";t.box(i,.36,.19,l?.3:.02,n/2-.24,.15+c*.21,s/2-.03+(l?.1:0)),t.box("brass",.1,.015,.02,n/2-.24,.15+c*.21,s/2-.01+(l?.25:0))}e==="exec"?(bd(t,-.5,.77,-.12,.2),t.rbox("dark",.5,.01,.3,0,.772,.08,.004)):e==="home"&&yd(t,-.25,.77,0,.12),ji(t,n*.16,.77,.04,6,.12);let o=r.scene==="apartment"||r.scene==="motel";if(Qo(t,n/2-.2,.77,o?.03:-s/2+.14),Fr(t,-n/2+.22,.768,.1),r.C.staging==="burglary"&&r.scene==="apartment")for(let c=0;c<9;c++)t.box("paper",.21,.003,.297,n/2-.6+We()*.9,.006,s/2+.15+We()*.35,We()*3);t.solid(0,0,n,s);let a=s/2+.28;return e==="exec"||e==="home"?jo(t,-.25,a,Math.PI*(.9+We()*.2)):Ps(t,-.2,a,Math.PI*.95),{h:1.05,uv:[n*.16,.79,.05]}}}function Pc(i){return(e,t,n,s=.22)=>{let r=(o,a,c)=>i==="wine"?y_(e,o,t,a,c,!n):v_(e,o,t,a,c,!n,i==="cup"?"white":"glass");n&&e.box("linen",.4,.006,.26,0,t+.003,0),r(-s*(n?.4:1),n?0:.04,!1),r(s*(n?.4:1),n?0:-.05,!0),n||M_(e,.02,t,-.12,i==="wine"?"bottle":"amber")}}function dd(i){return(e,t,n)=>{e.box("walnut",t,.28,n,0,.16,0),e.rbox("linen",t-.04,.24,n-.03,0,.4,0,.08),e.rbox(i,t-.7,.1,n+.04,.32,.51,0,.045),e.rbox("linen",.3,.09,n+.02,-t/2+.85,.53,0,.04);for(let s of[-1,1])e.rbox("linen",.42,.15,n*.4,-t/2+.3,.58,s*n*.23,.07);return e.rbox("walnut",.07,1.05,n+.08,-t/2-.01,.53,0,.03),e.solid(0,0,t,n),{h:.75,uv:[.2,.57,.3]}}}var R0=(i,e=256,t=128,n="#7df0a4")=>A0([i],e,t,"#07130d",n,`700 ${t*.55}px "Barlow Condensed"`),Nr=(i,e,t,n,s,r,o,a=0,c=!1)=>{let l=new Je(new kt(t,n),c?new qt({map:e}):new Ct({map:e,roughness:.6})),h=i.world(s,r,o);return l.position.copy(h),l.quaternion.setFromRotationMatrix(i.m),l.rotateY(a),i.root.add(l),l};function P0(i,e,t="#5d7486",n=!0,s=!1,r){let o=e/4.3,a=1.62,c=v=>{let w=new Ei;return v.forEach((M,_)=>_?w.lineTo(...M):w.moveTo(...M)),w},l=new Ei;l.moveTo(-2.1,.3),l.lineTo(-2.15,.62),l.quadraticCurveTo(-2.12,.84,-1.85,.88),l.lineTo(-1.2,.93),l.lineTo(1.05,.93),l.quadraticCurveTo(1.95,.86,2.1,.68),l.lineTo(2.15,.4),l.lineTo(2.1,.28),l.lineTo(1.78,.28),l.absarc(1.38,.3,.38,0,Math.PI,!1),l.lineTo(-.95,.28),l.absarc(-1.33,.3,.38,0,Math.PI,!1);let h=(v,w,M=.05)=>{let _=new Ro(v,{depth:w-M*2,bevelEnabled:!0,bevelSize:M,bevelThickness:M,bevelSegments:3,curveSegments:14});return _.translate(0,0,-w/2+M),_.scale(o,1,1),_};i.geo(t,h(l,a));let f=c([[-1.05,1.38],[-.55,1.43],[.35,1.41],[.45,1.36],[-.95,1.33]]);i.geo(t,h(f,a-.3,.03));let d=(v,w,M)=>new B(v*o,w,M);function m(v,w,M,_){let S=w.clone().sub(v),C=v.clone().lerp(w,.5),y=new Ht(M,M,S.length()+M*.4);y.applyQuaternion(new Lt().setFromUnitVectors(new B(0,0,1),S.normalize())),i.geo(_,y,C.x,C.y,C.z)}function x(v,w=!0,M=.026,_="black"){if(w){let S=new xt().setFromPoints(v);S.setAttribute("uv",new nt([0,0,1,0,1,1,0,1],2)),S.setIndex([0,1,2,0,2,3]),S.computeVertexNormals(),i.geo("glassD",S)}v.forEach((S,C)=>m(S,v[(C+1)%4],M,_))}let E=[-1,1].map(v=>{let w=R=>d(R,.942,v*.766),M=R=>d(R,1.355,v*.645),_=w(-1.58),S=M(-.963),C=w(1.067),y=M(.393);return m(_,S,.083,t),m(C,y,.066,t),m(w(-.33),M(-.33),.073,"black"),m(S,y,.048,t),m(_,C,.035,"black"),x([_,w(-.35),M(-.35),S]),(v<0||!n)&&x([w(-.31),C,y,M(-.31)],!s||v>0),{front:C,frontTop:y,rear:_,rearTop:S}}),[g,p]=E;x([p.front,g.front,g.frontTop,p.frontTop]),x([g.rear,p.rear,p.rearTop,g.rearTop]),i.box("dark",1.6*o,.05,1.3,-.2*o,.5,0);for(let v of[-.35,.35])i.rbox("dark",.48,.16,.46,.2*o,.62,v,.06),i.rbox("dark",.14,.6,.46,-.12*o,.92,v,.06,0,0,.15);i.box("black",.3,.16,1.34,.88*o,.86,0),i.tor("black",.17,.015,.62*o,.93,.35,0,Math.PI/2);for(let v of[-1.33,1.38])for(let w of[-1,1])i.cyl("rubber",.32,.32,.2,v*o,.32,w*.7,Math.PI/2,0,28),i.cyl("steel",.19,.19,.21,v*o,.32,w*.7,Math.PI/2,0,10),i.cyl("dark",.06,.06,.22,v*o,.32,w*.7,Math.PI/2);for(let v of[-.6,.6])i.rbox("lampOn",.06,.12,.3,2.13*o,.68,v,.03),i.rbox("red",.05,.12,.28,-2.16*o,.7,v,.03);if(i.box("black",.05,.14,.8,2.16*o,.45,0),n){i.at(1.067*o,0,.808,.82,()=>{i.rbox(t,1.36*o,.62,.073,-.68*o,.626,0,.03),i.box("dark",1.28*o,.5,.03,-.68*o,.62,-.044),x([d(-1.35,.935,0),d(0,.935,0),d(-.674,1.35,-.121),d(-1.35,1.35,-.121)],!0,.04,t),i.box("steel",.145,.025,.03,-1.18*o,.792,.046)});for(let v=1;v<=6;v++){let w=v*1.36*o/6;i.solid(1.067*o-w*Math.cos(.82),.808+w*Math.sin(.82),.16,.16)}}r&&r()}var S_=(i,e,t,n)=>{i.box("steel",e+.14,t+.1,.07,0,(t+.1)/2,0);for(let s of[-1,1])i.box(n,e/2-.01,t-.02,.05,s*e/4,t/2,.03)},Dc={panel:(i,e)=>(t,n,s)=>{t.rbox("white",.2,.26,.04,0,1.4,-s/2+.03,.012),Nr(t,R0(i,256,128,e),.15,.075,0,1.45,-s/2+.053,0,!0);for(let r=0;r<6;r++)t.rbox("grey",.03,.022,.012,(r%3-1)*.045,1.35-(r/3|0)*.035,-s/2+.054,.004);return{h:.4,y:1.2,uv:[0,1.38,-s/2+.07,1]}}},o3={"apartment.shelf"(i,e,t){i.box("walnut",.03,1.95,t,-e/2+.015,1.95/2,0),i.box("walnut",.03,1.95,t,e/2-.015,1.95/2,0),i.box("walnut",e,1.95,.015,0,1.95/2,-t/2+.01);for(let n=0;n<6;n++){let s=.06+n*.37;i.box("walnut",e-.04,.025,t-.02,0,s,0),n<5&&b_(i,-e/2+.06,n===2?.2:e/2-.1,s+.013,-.05)}for(let n=0;n<8;n++)i.box(xd[n],.16,.035,.23,-e/2+.4+We()*(e-.8),.02+n%3*.034,t/2+.1+We()*.3,We()*3);return i.solid(0,0,e,t),{h:1.95,uv:[.6,1.2,t/2,1]}},"apartment.clock"(i,e,t){let n=Math.floor(9),s=Tn(256,256,o=>{o.fillStyle="#f4efe2",o.beginPath(),o.arc(128,128,126,0,7),o.fill(),o.fillStyle=o.strokeStyle="#1c1c1c",o.lineWidth=5;for(let a=0;a<12;a++){let c=a*Math.PI/6;o.beginPath(),o.moveTo(128+Math.sin(c)*100,128-Math.cos(c)*100),o.lineTo(128+Math.sin(c)*114,128-Math.cos(c)*114),o.stroke()}o.lineWidth=9,o.lineCap="round",o.beginPath(),o.moveTo(128,128),o.lineTo(80,96),o.moveTo(128,128),o.lineTo(150,42),o.stroke()});i.cyl("walnut",.19,.19,.05,0,1.75,-t/2+.03,Math.PI/2,0,32);let r=Nr(i,s,.34,.34,0,1.75,-t/2+.058);return r.geometry=new _o(.17,32),{h:.5,y:1.5,uv:[0,1.7,-t/2+.07,1]}},"apartment.table"(i,e,t,n){return i.rbox("oak",e,.05,t,0,.43,0,.02),Ko(i,"oak",e-.1,t-.1,.41),i.box("oak",e-.2,.025,t-.2,0,.16,0),ji(i,-.5,.175,0,3),Pc("wine")(i,.455,n.careful),i.box("#3f536b",.2,.025,.28,.6,.468,.1,.3),i.solid(0,0,e,t),{h:.75,uv:[.2,.47,.15]}},"apartment.couch":T0("fabG"),"townhouse.sofa":T0("fabB"),"apartment.desk":$o("oak"),"motel.desk":$o("pine","plain"),"office.desk":$o("walnut","exec"),"townhouse.desk":$o("walnut"),"cabin.desk":$o("pine","plain"),"apartment.counter"(i,e,t){return Fc(i,e,t),vd(i,e,t,"fabT"),ji(i,-.5,.935,.05,5,.1),i.rbox("steel",.3,.2,.2,.7,1.03,-.1,.05),i.lathe("red",[[0,0],[.1,0],[.13,.14],[0,.16]],1.1,.935,0),{h:1.1,uv:[-.5,.95,.1]}},"apartment.sink":Ic(),"townhouse.sink":Ic("green","white"),"cabin.sink":Ic("pine","walnut"),"office.bsink":Ic("grey","white"),"motel.sink":fd,"apartment.bsink":fd,"apartment.tub"(i,e,t){i.rbox("porcelain",e,.56,t,0,.3,0,.1),i.rbox("grey",e-.22,.02,t-.2,0,.575,0,.01),i.rbox("dark",e-.34,.01,t-.34,0,.586,0,.005),Nc(i,-e/2+.1,.56,0);for(let n=0;n<3;n++)i.cyl(["bluep","orange","green"][n],.03,.034,.2,e/2-.14,.68,-.2+n*.1);i.cyl("steel",.012,.012,e,0,2.1,t/2,0,Math.PI/2);for(let n=0;n<9;n++)i.cyl("linen",.055,.065,1.7,-e/2+.08+n*.055,1.24,t/2,0,0,8);return i.solid(0,0,e,t),{h:.7,uv:[0,.6,0]}},"motel.dresser"(i,e,t){i.rbox("pine",e,.72,t,0,.4,0,.02);for(let n=0;n<6;n++){let s=(n%3-1)*e/3,r=.25+(n/3|0)*.32;i.rbox("pine",e/3-.03,.29,.025,s,r,t/2,.008),i.sph("brass",.018,s,r,t/2+.025)}return i.rbox("black",1.15,.68,.06,.1,1.16,-.05,.02,.16,0,-.07),i.box("screen",1.07,.6,.01,.11,1.16,-.012,.16,0,-.07),i.box("orange",.3,.003,.2,-1.2,.764,.05,.4),i.lathe("white",[[0,0],[.09,0],[.05,.1],[.07,.2],[.02,.26]],-1.2,.03,.55,1.4,.5),i.solid(0,0,e,t),{h:1.5,uv:[-.7,.78,.1]}},"motel.bed":dd("fabR"),"cabin.bed":dd("fabG"),"motel.night"(i,e,t,n){return i.rbox("pine",.62,.55,.62,0,.3,0,.02),i.rbox("pine",.62-.06,.2,.02,0,.4,.62/2,.008),i.sph("brass",.018,0,.4,.62/2+.02),i.at(0,0,0,0,()=>Pc("cup")(i,.577,n.careful,.13)),Qo(i,.2,.577,-.18),i.solid(0,0,.62,.62),{h:.95,uv:[-.1,.59,.15]}},"motel.suit"(i,e,t,n){let s=n.C.staging==="burglary";if(i.rbox("bluep",.95,.2,.62,0,.12,0,.06),s){i.rbox("bluep",.95,.1,.62,0,.42,-.42,.04,0,-1.25);for(let r=0;r<9;r++)i.rbox(["fabR","linen","fabG","fabT","fabB"][r%5],.26+We()*.2,.05,.2+We()*.2,(We()-.5)*1.5,.05+(Math.abs(r-4)<3?.2:0),(We()-.2)*.9,.03,We()*3)}else i.box("black",.97,.012,.64,0,.14,0),i.rbox("black",.24,.035,.04,0,.15,.33,.015);return i.solid(0,0,.8,.5),{h:.45,uv:[0,.27,.1]}},"motel.lock":Dc.panel("OPEN 9:41","#7df0a4"),"townhouse.alarm":Dc.panel("READY","#ffd36b"),"cabin.lock":Dc.panel("LOG","#7df0a4"),"office.badge":Dc.panel("SCAN","#7ec8ff"),"motel.shower"(i,e,t){i.box("porcelain",e,.1,t,0,.05,0),i.box("bath",e,2.1,.03,0,1.1,-t/2+.02),i.box("glass",.02,1.9,t,e/2,1.05,0),i.box("glass",e*.5,1.9,.02,-e*.25,1.05,t/2);for(let n of[-e/2+.02,0,e/2])i.box("steel",.025,1.95,.025,n,1.05,t/2);i.box("steel",e,.03,.03,0,2.02,t/2),i.cyl("steel",.01,.01,.4,0,2,-t/2+.2,Math.PI/2),i.cyl("steel",.09,.03,.04,0,1.97,-t/2+.4);for(let n=0;n<3;n++)i.rbox("linen",.4,.06,.26,0,.14+n*.06,.1,.025);return i.solid(0,0,e,t),{h:2,uv:[0,.15,.2]}},"motel.vanity"(i,e,t){Fc(i,e,t,.8,"white","pine"),i.box("brass",1.7,1.05,.02,0,1.55,-t/2+.02),i.box("glassD",1.64,.99,.012,0,1.55,-t/2+.034);for(let n=0;n<7;n++)i.sph("lampOn",.035,(n-3)*.25,2.15,-t/2+.06);return i.tor("red",.03,.006,.3,.82,.1,1.57),i.lathe("porcelain",[[0,0],[.17,.02],[.22,.08],[0,.03]],-.5,.8,0),{h:2,uv:[.4,1.5,-t/2+.05,1]}},"motel.chair"(i,e,t){return T0("fabT")(i,1,.95),i.rbox("leather",.26,.1,.8,-.42,.64,.02,.04,.1),i.rbox("leather",.5,.4,.06,-.2,.7,-.12,.03,0,-.3),i.rbox("black",.1,.02,.08,-.38,.7,.2,.006),{h:.9}},"office.conf"(i,e,t,n){i.rbox("walnut",e,.06,t,0,.74,0,.03);for(let s of[-1,1])i.box("dark",.12,.7,t*.55,s*e*.3,.36,0);for(let s=0;s<3;s++)for(let r of[-1,1])s===2&&r>0||jo(i,(s-1)*e*.3,r*(t/2+.22),r>0?Math.PI:0);if(n.careful){i.box("linen",.4,.006,.24,.6,.775,0);for(let s of[.52,.68])Fr(i,s,.778,0)}else Fr(i,.5,.77,.22),i.cyl("#3a2112",.031,.031,.004,.5,.84,.22),Fr(i,.85,.77,-.2,"bluep");return ji(i,-.4,.772,.1,5),yd(i,-1.1,.77,-.2,.3),i.solid(0,0,e,t),{h:1,uv:[.5,.775,.1]}},"office.cubes"(i,e,t){for(let n of[-1,1])for(let s=0;s<2;s++){let r=(s-.5)*e/2,o=n*t*.22;i.rbox("white",e/2-.12,.04,.72,r,.73,o,.01),bd(i,r,.75,o-n*.16,n>0?0:Math.PI,"black"),i.box("dark",.44,.02,.15,r,.765,o+n*.16),jo(i,r+.1,n*(t/2-.06),n>0?Math.PI:0),ji(i,r+.5,.752,o,3,.06)}i.box("fabB",e,1.25,.06,0,.63,0);for(let n of[-e/2,0,e/2])i.box("fabB",.06,1.25,t*.72,n,.63,0);return i.solid(0,0,e,t*.74),{h:1.25}},"office.closet"(i,e,t){i.box("grey",e,2.1,t-.06,0,2.1/2,-.03);for(let n of[-1,1]){i.box("grey",e/2-.02,2.1-.08,.04,n*e/4,2.1/2,t/2-.04),i.box("steel",.02,.3,.04,n*.07,1.05,t/2);for(let s=0;s<5;s++)i.box("dark",e/2-.3,.012,.01,n*e/4,1.75+s*.045,t/2-.018)}return i.rbox("orange",.28,.3,.28,e/2-.3,.15,t/2+.2,.03),i.solid(0,0,e,t),{h:2.1,uv:[.1,1.1,t/2+.02,1]}},"office.cab"(i,e,t){for(let n=0;n<3;n++){let s=(n-1)*e/3;i.rbox("grey",e/3-.02,1.35,t,s,.68,0,.015);for(let r=0;r<4;r++){let o=n===1&&r===2?.3:0;i.box("grey",e/3-.05,.3,.03+o,s,.2+r*.32,t/2+o/2),i.box("steel",.14,.02,.03,s,.24+r*.32,t/2+o+.02),o&&i.box("paper",e/3-.1,.24,.24,s,.87,t/2+.14)}}for(let n=0;n<9;n++)i.box("paper",.21,.003,.297,(We()-.5)*1.4,.006+n*6e-4,t/2+.25+We()*.4,We()*3);return i.solid(0,0,e,t),{h:1.4,uv:[.3,1,t/2+.03,1]}},"office.fridge"(i,e,t){i.rbox("steel",.9,1.85,.78,0,.94,-t/2+.42,.03),i.box("dark",.88,.012,.02,0,1.25,-t/2+.81);for(let n of[1.45,.95])i.box("dark",.02,.35,.04,-.36,n,-t/2+.84);for(let n=0;n<4;n++)i.box(["yellow","paper","red","paper"][n],.1,.12,.004,.1+n%2*.18,1.4+(n/2|0)*.17,-t/2+.815,0,0,We()*.3-.15);return i.solid(0,-.1,.9,t-.2),{h:1.9,uv:[-.2,1.1,-t/2+.83,1]}},"garage.pay"(i,e,t){i.rbox("bluep",.72,1.6,.5,0,.85,0,.05),i.box("dark",.6,.1,.52,0,.05,0),Nr(i,R0("$ 12.00",256,110,"#ffd36b"),.42,.18,0,1.3,.256,0,!0),i.box("dark",.3,.02,.02,0,1.08,.255);for(let n=0;n<9;n++)i.rbox("steel",.04,.035,.02,(n%3-1)*.055-.1,.97-(n/3|0)*.05,.255,.006);return Nr(i,A0(["PAY HERE"],256,64,"#f5c518","#1b1400",'700 48px "Barlow Condensed"'),.62,.16,0,1.55,.256),i.solid(0,0,.72,.5),{h:1.7,uv:[0,1.1,.27,1]}},"garage.car"(i,e,t,n){return P0(i,e,"#49697f",!0,n.C.staging==="burglary",()=>{if(!n.careful)for(let s of[-.05,.05])i.cyl("white",.035,.028,.12,.45,.76,s),i.cyl("dark",.037,.037,.012,.45,.82,s);i.rbox("black",.34,.26,.1,.25,.82,-.35,.03,0,-.3)}),i.solid(0,0,e,1.5),{h:1.45,uv:[.3,1,.74,1]}},"garage.pillar"(i,e,t){i.box("concrete",e,3,t,0,1.5,0),i.box("yellow",e+.012,1,t+.012,0,.6,0);for(let n=0;n<4;n++)i.box("black",e+.02,.1,t+.02,0,.22+n*.26,0);return Nr(i,A0(["P2"],128,128,"#85888a","#1c3a54",'700 90px "Barlow Condensed"'),.5,.5,0,1.75,t/2+.008),i.solid(0,0,e,t),{h:1.9,uv:[0,1.2,t/2+.02,1]}},"garage.brief"(i){return i.rbox("leather",.5,.12,.36,0,.07,0,.03,.2),i.rbox("leather",.5,.05,.36,-.03,.24,-.23,.02,.2,-1.2),ji(i,0,.13,.02,6,.1),{h:.4,uv:[0,.16,.05]}},"garage.dump"(i,e,t){i.box("green",e,1.05,t,0,.66,0);for(let n=0;n<6;n++)i.box("green",.07,1,t+.08,-e/2+.2+n*(e-.4)/5,.66,0);i.box("iron",e+.08,.07,t+.08,0,1.2,0),i.box("dark",e/2-.02,.05,t+.05,-e/4,1.26,0),i.box("dark",e/2-.02,.05,t+.05,e/4,1.42,-.12,0,.35);for(let n of[-1,1])i.sph("rubber",.08,n*(e/2-.15),.08,t/2-.1),i.rbox("black",.5,.4,.4,e/4+n*.25,1.15,.05,.16);return i.solid(0,0,e,t),{h:1.4,uv:[.3,1.05,t/2+.05,1]}},"garage.jsink"(i,e,t){return i.rbox("porcelain",.9,.32,.56,0,.7,0,.05),i.box("grey",.78,.01,.44,0,.865,0),Ko(i,"steel",.85,.5,.56,.04),Nc(i,0,.86,-.22),i.box("steel",e,.3,.02,0,1.1,-t/2+.03),i.lathe("yellow",[[0,0],[.14,0],[.17,.3],[.15,.3],[0,.28]],.62,0,.1),i.cyl("oak",.012,.012,1.4,.68,.8,-.05,.1,-.12),i.solid(0,0,1.1,.56),{h:1.2,uv:[0,.88,.1]}},"garage.elev"(i,e,t){i.box("block",e,3,t-.1,0,1.5,-.05),i.at(0,0,t/2-.04,0,()=>S_(i,1,2.1,"steel")),i.rbox("steel",.1,.22,.02,.63,1.2,t/2-.01,.01);for(let n of[1.24,1.16])i.cyl("lampOn",.02,.02,.02,.63,n,t/2+.005,Math.PI/2);return Nr(i,R0("P2",128,64,"#ff8a5a"),.24,.12,0,2.32,t/2+.01,0,!0),i.solid(0,0,e,t),{h:2.3,uv:[.6,1.2,t/2+.03,1]}},"garage.cam"(i,e,t){return i.box("grey",.06,.5,.06,0,2.7,0),i.at(0,2.42,0,-.5,()=>{i.rbox("white",.16,.13,.36,0,0,.05,.03,0,.25),i.cyl("black",.04,.04,.04,0,-.05,.23,Math.PI/2+.25),i.sph("ledR",.01,.05,-.02,.235)}),{h:.6,y:2.1}},"townhouse.closet"(i,e,t){i.box("white",e,2.15,.04,0,2.15/2,-t/2+.02);for(let s of[-1,1])i.box("white",.04,2.15,t,s*(e/2-.02),2.15/2,0);i.box("white",e,.08,t,0,2.15,0),i.cyl("steel",.014,.014,e-.1,0,1.85,0,0,Math.PI/2);let n=["fabG","fabT","fabR","fabB","dark"];for(let s=0;s<9;s++)i.rbox(n[s%5],.09,1,.5,-e/2+.2+s*.17,1.28,0,.04);for(let s of[-1,1])i.at(s*(e/2-.03),0,t/2,s*.3,()=>i.box("white",.03,2.15-.06,e/2.6,0,2.15/2,e/5.2));for(let s=0;s<3;s++)i.rbox("leather",.1,.09,.28,-.4+s*.3,.06,.05,.04);return i.solid(0,0,e,t),{h:2.15,uv:[0,1.2,t/2-.1,1]}},"townhouse.table"(i,e,t,n){i.rbox("walnut",e,.05,t,0,.75,0,.02),Ko(i,"walnut",e-.1,t-.1,.73,.08);for(let s of[-1,1])Ps(i,s*e*.24,-t/2-.06,0,"walnut","fabT");for(let s of[-1,1])Ps(i,s*e*.24,t/2+.12,Math.PI,"walnut","fabT");return i.at(0,0,0,0,()=>{if(n.careful)i.rbox("linen",.4,.02,.25,.3,.785,0,.008);else{Pc("wine")(i,.775,!1,.5);for(let s of[-1,1])i.cyl("porcelain",.13,.09,.015,s*.75,.783,.1*s)}i.lathe("brass",[[0,0],[.05,0],[.012,.03],[.012,.16],[.022,.17]],-.15,.775,.1),i.cyl("linen",.009,.009,.14,-.15,1.01,.1)}),i.solid(0,0,e,t),{h:1.05,uv:[.4,.79,.1]}},"townhouse.landing"(i,e,t,{rise:n}){i.box("white",e,n-.045,t,0,(n-.045)/2,0),i.box("oak",e,.045,t,0,n-.0225,0);let s=-e/2+.05;for(let r=0;r<=6;r++)i.box("white",.037,.89,.037,s,n+.44,t*(r/6-.5));i.box("walnut",.075,.065,t,s,n+.9,0),i.solid(s,0,.1,t),i.lathe("porcelain",[[0,0],[.08,0],[.12,.15],[.05,.26],[.06,.3]],e*.28,n+.116,-.22,1.5,.5);for(let r=0;r<8;r++)i.box("porcelain",.04+We()*.055,.01,.04,.16+We()*.57,n+.006,We()*.5-.25,We()*3);return{h:.31,y:n,uv:[-.2,n+.005,-.09]}},"townhouse.stairs"(i,e,t,{rise:n,steps:s}){let r=t/s,o=n/s,a=-e/2+.05;for(let c=0;c<s;c++){let l=(c+1)*o,h=t/2-(c+.5)*r;i.box("white",e,l-.05,r,0,(l-.05)/2,h),i.box("oak",e,.04,r+.024,0,l-.03,h+.012),i.rbox("fabR",e*.64,.016,r+.022,0,l-.008,h+.011,.007),i.box("fabR",e*.64,o-.012,.012,0,l-o/2-.006,h+r/2+.01);for(let f of[-.25,.25]){let d=.9+o*(f-.5);i.box("white",.035,d,.035,a,l+d/2,h-f*r)}}return i.box("walnut",.075,.065,Math.hypot(t,n),a,n/2+.9,0,0,Math.atan2(n,t)),i.box("walnut",.098,.94,.098,a,.47,t/2),i.box("walnut",.098,.94,.098,a,n+.47,-t/2),i.solid(a,0,.105,t+.08),{h:n,uv:[0,n+.006,-t/2+.09]}},"townhouse.mirror"(i,e,t){i.rbox("oak",e,.05,.36,0,.85,-t/2+.2,.015);for(let n of[-1,1])i.box("iron",.03,.83,.3,n*(e/2-.15),.42,-t/2+.2);return i.rbox("brass",.8,.9,.03,0,1.6,-t/2+.03,.012),i.box("glassD",.74,.84,.01,0,1.6,-t/2+.05),i.rbox("fabT",.22,.05,.06,.5,.9,-t/2+.22,.02,.4),i.cyl("white",.03,.03,.1,-.5,.92,-t/2+.2),i.box("bluep",.012,.16,.012,-.5,.99,-t/2+.2,0,0,.2),i.lathe("green",[[0,0],[.07,0],[.09,.12],[.03,.24]],-.85,.875,-t/2+.2),i.solid(0,-t/2+.2,e,.38),{h:1.95,uv:[.4,.885,-t/2+.25]}},"cabin.table"(i,e,t,n){return i.rbox("pine",e,.06,t,0,.75,0,.02),Ko(i,"bark",e-.1,t-.1,.73,.09),Ps(i,0,-t/2-.02,0,"pine","fabR"),Ps(i,.5,t/2+.06,Math.PI,"pine","fabR"),Pc("whiskey")(i,.78,n.careful,.3),i.lathe("iron",[[0,0],[.07,0],[.08,.06],[.03,.1],[.05,.22],[.02,.26]],-.8,.78,-.2),i.solid(0,0,e,t),{h:1.05,uv:[.2,.79,.15]}},"cabin.stove"(i,e,t){i.box("brick",1.3,.06,1.2,0,.03,0),i.rbox("iron",.85,.7,.65,0,.62,0,.05);for(let n of[-1,1])for(let s of[-1,1])i.cyl("iron",.03,.02,.26,n*.34,.15,s*.24);i.rbox("dark",.52,.4,.03,0,.62,.33,.02),i.box("ember",.4,.24,.02,0,.62,.345);for(let n=0;n<3;n++)i.box("iron",.02,.26,.03,(n-1)*.13,.62,.35);i.cyl("iron",.08,.08,1.9,0,1.9,-.15),i.lathe("dark",[[0,0],[.12,0],[.13,.1],[.05,.15]],.2,.97,.05);for(let n=0;n<4;n++)i.cyl("bark",.05,.05,.4,.85+We()*.3,.06,.3+n*.13,Math.PI/2,We());return i.cyl("iron",.012,.012,.7,-.75,.05,.45,1.5,.5),i.solid(0,0,1,.9),{h:1.2,uv:[0,.98,.2]}},"cabin.wood"(i,e,t){for(let n=0;n<5;n++)for(let s=0;s<12-n%2;s++){let r=-e/2+.11+s*.19+n%2*.095;i.cyl("bark",.09,.09,t*.82,r,.1+n*.165,0,Math.PI/2,0,9),i.cyl("fabT",.078,.078,t*.83,r,.1+n*.165,0,Math.PI/2,0,9)}for(let n of[-1,1])i.box("iron",.04,1.1,t*.7,n*(e/2+.01),.55,0);return i.solid(0,0,e,t),{h:1,uv:[.2,.6,t/2,1]}},"cabin.hooks"(i,e,t){i.box("pine",e*.95,.14,.03,0,1.65,-t/2+.03);for(let n=0;n<6;n++)i.cyl("iron",.008,.008,.09,-.75+n*.3,1.64,-t/2+.08,1.2);i.rbox("yellow",.42,.85,.13,-.45,1.2,-t/2+.12,.06);for(let n of[-1,1])i.rbox("yellow",.1,.6,.1,-.45+n*.24,1.28,-t/2+.12,.04,0,0,n*.12);i.rbox("fabB",.4,.7,.1,.45,1.28,-t/2+.11,.05),i.rbox("pine",e*.95,.05,.4,0,.45,-.05,.015);for(let n of[-1,1])i.box("pine",.05,.43,.36,n*e*.42,.22,-.05);for(let n=0;n<4;n++)i.rbox("rubber",.1,.22,.26,-.7+n*.16,.12,.02,.04);return i.rbox("orange",.05,.015,.02,.3,.485,0,.004),i.solid(0,-.05,e*.95,.42),{h:1.8,uv:[.25,.49,0]}},"cabin.gear"(i,e,t){i.rbox("green",.5,.24,.28,-.4,.13,0,.03),i.box("dark",.5,.02,.28,-.4,.2,0),i.rbox("dark",.16,.04,.04,-.4,.27,0,.015);for(let n=0;n<3;n++)i.cyl("iron",.006,.01,2,.2+n*.15,1,-t/2+.16,-.09,-.05+n*.05),i.cyl("steel",.04,.04,.05,.2+n*.15,.42,-t/2+.26,0,1.57);i.rbox("rubber",.3,.9,.1,.78,.95,-t/2+.1,.04);for(let n of[-1,1])i.rbox("rubber",.12,.6,.1,.78+n*.08,.36,-t/2+.1,.04);return i.solid(0,-.05,e,t*.7),{h:1.3}}};function w_(i,e,t,n,s,r,o,a){let c=a?2:1,l=document.createElement("canvas");l.width=192*c,l.height=256*c;let h=l.getContext("2d");h.setTransform(c,0,0,c,96*c,128*c);let f=new Hi(l);f.colorSpace=Xt,f.generateMipmaps=!1,f.minFilter=Kt,i.material=new Ct({map:f,roughness:.78});let d=i.geometry.attributes.position,m=[];for(let j=0;j<d.count;j++)m.push(d.getZ(j)>0?.5+d.getX(j)/.192:.003,.5+d.getY(j)/.256);i.geometry.setAttribute("uv",new nt(m,2));let x=["#594133","#4e645f","#755538","#414d56","#473226"][s%5],E=Math.max(0,Math.min(1,(n-28)/38)),g=(j,L,z,u,b)=>{h.fillStyle=b,h.beginPath(),h.ellipse(j,L,z,u,0,0,Math.PI*2),h.fill()};function p(j,L,z,u,b){let A=h.createRadialGradient(j,L,0,j,L,z);A.addColorStop(0,b),A.addColorStop(1,b.slice(0,7)+"00"),v(j,L,z,u,A)}function v(j,L,z,u,b){h.save(),h.translate(j,L),h.scale(1,u/z),h.translate(-j,-L),g(j,L,z,z,b),h.restore()}function w(j,L,z){h.strokeStyle=L,h.lineCap="round",h.lineWidth=z,h.stroke(new Path2D(j))}function M(j,L){h.fillStyle=L,h.fill(new Path2D(j))}h.fillStyle=e,h.fillRect(-96,-128,192,256),p(0,-42,52,43,"#ffdebc24"),p(0,74,28,7,"#4c1b1745"),p(0,44,20,10,"#58231645"),p(0,16,7,21,"#ffd6b935");for(let j of[-1,1])h.save(),h.scale(j,1),p(34,-7,32,22,"#39182286"),p(33,5,23,12,"#602c314c"),p(44,24,32,21,"#b53f3752"),p(39,16,22,8,"#ffe1c536"),p(12,22,9,20,"#762e2438"),p(7,36,7,4,"#3e1818a8"),g(7.3,36,3.7,1.5,"#341415b0"),h.globalAlpha=.13+.24*E,w("M17 5 Q31 13 46 5 M15 38 Q24 42 30 60","#592724",1.05),n>43&&w("M46 0 L54 3 M46 2 L52 7 M24 66 Q27 70 27 74","#522c27",.8),h.restore();n>44&&(h.globalAlpha=E*.2,w("M-34 -40 Q0 -37 35 -41 M-27 -48 Q0 -45 26 -49","#452119",.9),h.globalAlpha=1);let _=s+59,S=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296;for(let j=0;j<650;j++){let L=S()*126-63,z=S()*146-55;g(L,z,.18+S()*.48,.4,"#4e201720")}let C=document.createElement("canvas");C.width=l.width,C.height=l.height,C.getContext("2d").drawImage(l,0,0);let y=-100,R=-1,F=-10,N=0,J=0;function ee(j,L,z,u,b){let A=u?.length||0;R>=0&&A>R&&!o&&(F=L,N=Math.min(5,.55+(u[A-1].a||"").length*.036)),R=A;let V=L-y;if(V>=0&&V<(a?1/25:1/9))return;y=L,J+=(j*.01-J)*(1-Math.exp(-Math.abs(V)*5));let Q=J,ce=L+z*1.57+s%13,xe=L-F,Pe=b?!!b.talk:xe>=0&&xe<N,He=ce+Math.sin(ce*.79)*.32,ue=Math.max(0,1-Math.abs(He%3.85-2.55)/.114),Ee=Math.max(0,Math.min(1,(Math.sin(ce*1.47)-.75)*7)),Ae=b?b.gx+.3*Math.sin(ce*3):Ee*(2.5+2*Q)*Math.sign(Math.sin(ce*.66))+.4*Math.sin(ce*3),de=b?b.gy:Q*Ee*1.7+.35*Math.sin(ce*1.2),we=Pe&&!b?Math.exp(-xe*2.6):0,Ce=b?b.brow:0,Oe=b?Math.max(-.25,Math.min(.75,b.lid)):0;b&&(xe=L),h.drawImage(C,-96,-128,192,256);for(let G of[-1,1]){h.save(),h.scale(G,1),h.translate(32,-3);let re=o?0:(1-ue)*(1-.21*Q+.14*we+.048*Math.sin(ce*2+G*.4))*(1-Oe*.75),D="M-15 1 C-9 "+(2-10*re)+" 5 "+(2-10*re)+" 15 -1",Se=" Q0 "+(4+6*re)+" -15 1 Z";if(re>.06){h.save(),h.clip(new Path2D(D+Se)),h.fillStyle="#d8c7ba",h.fillRect(-16,-12,32,26);let ye=Ae*G-.7,be=de-.4;g(ye,be,6.4,6.5,"#241d1b"),g(ye,be,5.6,5.7,x),g(ye,be,3.2,3.3,"#100e0c"),g(ye-G*2,be-2,1.25,1.25,"#fff9e8"),g(ye+G*2.7,be+2,.6,.6,"#f8edd586"),h.restore(),w("M15 -1 Q0 "+(4+6*re)+" -15 1","#54241e9c",.95),w("M-14 -3 Q-2 "+(-4-10*re)+" 14 -4","#471f1c80",1.2)}w(D,"#301c1a",r?2:1.55),h.translate(0,-17+(o?0:(Ce<0?-3.5*Ce:-1.5*Ce)+(b?1.5:4.8)*Q-we*(G>0?7:3)+G*Math.sin(ce*1.8)*.8)),h.rotate(o?0:b?Ce*.24+.03*G:-.23*Q+.06*G),h.globalAlpha=.82,M("M-19 1 Q-20 -4 -16 -4 C-3 -5 7 -11 22 1 Q12 -4 6 -3 Q-14 3 -19 1",t),h.globalAlpha=.55;for(let ye=0;ye<5;ye++)w("M-17 "+(1-ye)+" Q6 "+(-5-ye)+" 20 0","#422d24",.76);h.restore()}let q=Pe?(.5+.5*Math.sin(xe*19))*(3+4*Math.sin(xe*7)**2):0;h.save(),h.translate(0,61),h.scale(.98-Q*.08+.045*Math.sin(s),r?1:.83);let k=o?1:-.9+4*Q-(b?b.smile*5:0)+Math.sin(ce*1.4)*.44,ne="M-25 "+k+" Q-14 -1 0 0 Q14 -1 25 "+k;M(ne+" C13 -3 9 -8 0 -5 C-9 -8 -13 -3 -25 "+k,"#783430ae"),M(ne+" Q0 "+(q*2+1)+" -25 "+k,"#381c1b"),q>3&&M("M-13 0 Q0 3 13 0 Z","#eee0cd"),M("M-25 "+k+" Q0 "+(q*2+1)+" 25 "+k+" Q0 "+(15+q*1.7)+" -25 "+k,"#b9515095"),w(ne,"#42191ac9",1.3),w("M-9 "+(q+4)+" q7 1 13 0","#ffe7ce65",1.1),h.restore(),f.needsUpdate=!0}return ee(0,0,0),ee}function E0(i,e){for(let t of new Set(e.map(n=>n.material))){let n=e.filter(o=>o.material===t);if(n.length<2)continue;let s=n.map(o=>{o.updateMatrix();let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry;return a.applyMatrix4(o.matrix),i.remove(o),a});s.forEach(o=>o.deleteAttribute("uv"));let r=new Je(Ri(s),t);r.castShadow=r.receiveShadow=!0,i.add(r)}}function Cs(i,e,t=24){let n=[],s=[];i.forEach(([o,a,c=a,l=0],h)=>{for(let f=0;f<t;f++){let d=f*Math.PI*2/t,m=a*Math.sin(d),x=l+c*Math.cos(d);n.push(...(e?e(m,o,x,d,h):[m,o,x]).map(p=>p*.001));let E=h*t+f,g=h*t+(f+1)%t;h&&s.push(E-t,g-t,E,E,g-t,g)}});let r=new xt;return r.setAttribute("position",new nt(n,3)),r.setIndex(s),r.computeVertexNormals(),r}var Zo=i=>Cs(i,(e,t,n,s,r)=>{let o=1+.022*Math.sin(5*s+t*.013)+.014*Math.cos(9*s-t*.027);return[e*o,t+Math.sin(2*s+r*.44)*3,n*o]});function Md({age:i=38,identity:e,coat:t="#33475a",skin:n="#c99a74",hair:s="#2b1d14",pants:r="#2a2e36",shoes:o="#1c1a19",shirt:a="#d9d4c8",pose:c="stand",long:l=!1,bald:h=!1,tie:f=null,robe:d=!1,glasses:m=!1}){let x=new yt,E=de=>new Ct({color:de,roughness:.8}),g=E(t),p=E(n),v=E(s),w=E(d&&d!=="coat"?t:r),M=E(o),_=E(a),S=E("#1b1512"),C=E("#f4f1ea");p.roughness=.6;let y=(de,we,Ce,Oe,q,k,ne=0,G=0,re=0,D)=>{let Se=new Je(we,Ce);return Se.position.set(Oe,q,k),Se.rotation.set(ne,G,re),D&&Se.scale.set(...D),Se.castShadow=!0,Se.receiveShadow=!0,de.add(Se),Se},R=new yt;x.add(R);let F=[[0,0],[.168,0],[.175,.032],[.171,.09],[.157,.19],[.16,.23],[.18,.35],[.19,.425],[.183,.48],[.16,.513],[.073,.568],[0,.58]].map(de=>new Re(...de));y(R,Zo(F.map(de=>[de.y*1e3,de.x*1120,de.x*720])),g,0,0,0),y(R,Cs([[505,74,62],[565,56,55],[612,49,53],[689,58,60]]),p,0,0,-.009);let N=new yt;N.position.set(0,.734,.012),R.add(N);let J=(de,we,Ce,Oe,q,k,ne,G,re=0)=>y(de,new Yt(1,16,12),we,Ce*.001,Oe*.001,q*.001,0,0,re,[k*.001,ne*.001,G*.001]),ee=(de,we,Ce,Oe)=>y(de,new Io(new br(Oe.map(q=>new B(...q).multiplyScalar(.001))),10,Ce*.001,6,!1),we,0,0,0),j=(de,we)=>{let Ce=de.clone();return Ce.color.multiplyScalar(we),Ce},L=e??v.color.getHex()^p.color.getHex(),z=j(p,.52),u=(l?56:62)+L%7-3,b=(de,we)=>Math.exp(-de*de-we*we),A=[[-112,0,0,65],[-108,24,29,58],[-101,36,46,44],[-90,u-9,62,26],[-77,u,74,14],[-64,u+5,81,7],[-53,69,85,1],[-43,72,89,-3],[-37,74,90,-5],[-31,75,92,-7],[-24,77,94,-9],[-14,79,96,-11],[-5,80,97,-12],[3,81,98,-13],[10,82,99,-13],[18,82,100,-13],[26,82,101,-13],[42,82,100,-13],[60,79,96,-14],[78,72,87,-15],[94,61,73,-16],[108,43,53,-16],[117,23,29,-16],[120,0,0,-16]],V=y(N,Cs(A,(de,we,Ce,Oe)=>{let q=Math.abs(de);return Ce>0&&(Ce+=9*b((q-44)/23,(we+21)/20)-4*b((q-32)/21,(we-3)/11)+6*b((q-33)/26,(we-19)/10)+(20+L%6)*b(de/12,(we+28)/14)+13*b(de/10,(we+6)/26)+6*b(de/24,(we+62)/14)+4*b(de/20,(we+99)/10)),[de,we,Ce]},96),p,0,0,0);V.userData.localMap=!0;let Q=w_(V,n,s,i,L,l,c==="lie",e!=null||c==="lie"),ce=j(v,.76);N.scale.set(.97+L%9*.009,1.02-L%5*.008,1);for(let de of[-1,1])J(N,p,de*80,-16,-9,11,29,16,-de*.12),J(N,z,de*86,-14,1,4,15,6),J(N,p,de*11,-32,93,7,5,6),m&&(y(N,new Un(.022,.0018,6,32),S,de*.033,.004,.098,0,de*.13,0,[1.22,.82,1]),ee(N,S,1.7,[[de*59,8,95],[de*79,9,73],[de*83,8,-12]]));if(m&&ee(N,S,1.7,[[-8,8,102],[0,10,105],[8,8,102]]),!h){let de=Cs(Array.from({length:18},(we,Ce)=>[Ce,1]),(we,Ce,Oe,q)=>{let k=Math.cos(q),ne=(1.75-.72*k-.16*k*k+.07*Math.sin(3*q+.3))*(1-Ce/17),G=Math.sin(ne)*(1+.012*Math.sin(20*q+4*ne));return[94*G*Math.sin(q)-3*Math.cos(ne),137*Math.cos(ne)-4,123*G*k-14]},64);if(v.side=vt,y(N,de,v,0,0,0),l){J(N,v,0,-82,-74,93,137,46);for(let we of[-1,1])for(let Ce=0;Ce<5;Ce++)ee(N,Ce%2?v:ce,15,[[we*52,69,-42+Ce*17],[we*81,24,-54+Ce*21],[we*84,-18,-63+Ce*23],[we*93,-101,-65+Ce*26],[we*(97+Ce*3),-189+Ce*6,-65+Ce*32]])}}let xe=[],Pe=[];for(let de of[-1,1]){let we=new yt,Ce=new yt;R.add(we),we.position.set(de*.194,.45,0),we.add(Ce),Ce.position.y=-.279,we.fore=Ce,xe.push(we),y(we,Zo([[-327,0],[-316,39],[-289,55],[-268,56],[-251,62],[-239,55],[-219,60],[-172,63],[-98,71],[-26,75],[18,65],[47,45],[62,0]]),g,0,0,0),y(Ce,Zo([[-214,0],[-211,43],[-165,45],[-116,52],[-83,58],[-66,54],[-53,61],[-27,57],[0,55],[36,41],[48,0]]),g,0,0,0);let Oe=new yt;Ce.add(Oe),Oe.position.y=-.216,Oe.rotation.y=de*(c==="stand"?1.28:.22),y(Oe,Cs([[-100,0],[-91,34,13],[-73,40,19],[-45,36,21],[-19,29,22],[5,29,23]]),p,0,0,0);for(let ne=0;ne<4;ne++){let G=de*(ne-1.5)*18,re=[68,76,70,54][ne];ee(Oe,p,ne===3?7.4:8.5,[[G,-79,0],[G*1.08,-108,0],[G*1.15,-81-re*.8,-7],[G*1.15,-81-re,-16]]),J(Oe,p,G*1.15,-81-re,-16,8,8,8)}ee(Oe,p,11,[[-de*21,-33,-1],[-de*41,-60,-9],[-de*50,-87,-18]]),J(Oe,p,-de*50,-87,-18,11,11,11),E0(Oe,Oe.children.slice());let q=new yt,k=new yt;q.position.set(de*.091,.02,0),x.add(q),q.add(k),k.position.y=-.42,q.shin=k,Pe.push(q),y(q,Zo([[-477,0],[-465,46],[-440,66],[-406,68],[-390,75],[-374,68],[-350,76],[-260,82,86],[-165,90,104],[-68,94,116],[5,92,108],[69,64,77],[84,0]]),w,0,0,0),y(k,Zo([[-371,0],[-365,62],[-344,60],[-328,67],[-303,57],[-227,61,69,-5],[-151,70,79,-8],[-85,70,72,-4],[-62,66],[-49,72],[-27,65],[14,67],[48,44],[58,0]]),w,0,0,0),y(k,Cs([[-426,53,131,63],[-408,55,134,64],[-385,53,129,61],[-369,51,106,41],[-344,49,71,5],[-303,46,55],[-302,0]]),M,0,0,0),y(k,Cs([[-442,0,0,64],[-440,55,135,64],[-422,56,136,64],[-419,0,0,64]]),S,0,0,0)}d&&(d==="coat"?y(x,new jt(.192,.235,.52,28),g,0,-.22,0,0,0,0,[1,1,.78]):y(x,new jt(.2,.3,.85,20),g,0,-.38,0,0,0,0,[1,1,.8]));let He={g:x,head:N,torso:R,arms:xe,legs:Pe,animate:Q},ue=g.clone();ue.color.multiplyScalar(.56);let Ee=E("#8a8d8b");Ee.metalness=.6,Ee.roughness=.37,M.roughness=.42,v.roughness=.68;function Ae(de,we,Ce=.006){function Oe([Se,ye]){let be=F.findIndex(Y=>Y.y>=ye),ge=F[be-1],I=F[be],T=ge.x+(I.x-ge.x)*(ye-ge.y)/(I.y-ge.y);return[Se,ye,Math.sqrt(Math.max(0,T*T-(Se/1.12)**2))*.72+Ce]}let q=[],k=(Se,ye)=>[(Se[0]+ye[0])/2,(Se[1]+ye[1])/2];function ne(Se,ye,be,ge){if(!ge){q.push(...Oe(Se),...Oe(ye),...Oe(be));return}let I=k(Se,ye),T=k(ye,be),Y=k(Se,be);ne(Se,I,Y,ge-1),ne(I,ye,T,ge-1),ne(Y,T,be,ge-1),ne(I,T,Y,ge-1)}ne(...de,3);let G=new xt;G.setAttribute("position",new nt(q,3)),G.computeVertexNormals(),we.side=vt;let re=G.attributes.normal,D=Math.sign(re.getZ(0))||1;for(let Se=0;Se<q.length;Se+=3){let ye=new B(q[Se]*3,(q[Se+1]-.4)*1.5,1).normalize().multiplyScalar(D);re.setXYZ(Se/3,ye.x,ye.y,ye.z)}y(R,G,we,0,0,0)}for(let de of[-1,1]){let we=de===-1?0:1;Ae([[de*.077,.565],[0,.568],[0,.298]],_),Ae([[de*.077,.565],[de*.123,.479],[0,.298]],ue,.009),Ae([[de*.1,.45],[de*.131,.433],[0,.298]],ue,.01),f&&Ae([[de*.017,.552],[0,.552],[0,.325]],E(f),.013),y(xe[we].fore,new jt(.044,.042,.035,18),ue,0,-.198,0),y(xe[we].fore,new jt(.038,.038,.012,18),_,0,-.222,0)}if(!d||d==="coat")for(let de=0;de<3;de++)y(R,new Yt(.008,10,8),Ee,0,.102+de*.079,de===0?.125:.121);return E0(N,N.children.filter(de=>de.isMesh&&de!==V)),E0(R,R.children.filter(de=>de.isMesh&&!de.geometry.attributes.uv)),c==="sit"&&(Pe.forEach((de,we)=>{de.rotation.x=-1.5,de.shin.rotation.x=1.5,de.rotation.z=(we?1:-1)*.08}),xe.forEach((de,we)=>{de.rotation.x=-.62,de.fore.rotation.x=-1,de.fore.rotation.z=(we?-1:1)*.55})),c==="stand"&&xe.forEach((de,we)=>{de.rotation.z=(we?1:-1)*.09,de.fore.rotation.x=-.15}),c==="lie"&&(xe[0].rotation.set(.19,0,-1.12,"ZXY"),xe[0].fore.rotation.set(.06,0,.55),xe[1].rotation.set(.21,0,.61,"ZXY"),xe[1].fore.rotation.set(.035,0,.05),Pe[0].rotation.set(.067,-.26,-.11),Pe[0].shin.rotation.x=.015,Pe[1].rotation.set(-.34,.33,.32,"ZXY"),Pe[1].shin.rotation.x=.77,N.rotation.set(.065,-.57,.09),N.position.z=-.012),He}var a3=1/60;var T_=6,l3=T_*.14;var c3={n:0,s:Math.PI,w:Math.PI/2,e:-Math.PI/2};var Sd=(i,e,t)=>{let n=new Pr(i);e.environment=n.fromScene(new Cc,.04).texture,n.dispose(),e.environmentIntensity=t};var rt=Math.PI,wd=i=>i*rt/180,E_=()=>_t(1024,1024,(i,e)=>{i.fillStyle="#77736d",i.fillRect(0,0,e,e);for(let t=0,n=0;t<e;t+=128,n++)for(let s=n%2*-128;s<e;s+=256){let r=72+Ve()*10;i.fillStyle=`hsl(35 3% ${r}%)`,i.beginPath(),i.roundRect(s+4,t+4,248,120,7),i.fill();for(let o=0;o<260;o++)i.fillStyle=`rgba(${Ve()>.5?"255,255,255":"0,0,0"},${Ve()*.1})`,i.fillRect(s+6+Ve()*240,t+6+Ve()*112,1+Ve()*5,1+Ve()*3)}}),D0=null,A_=()=>D0||=(()=>{let i=(e,t)=>(I0({map:e},t),e);return{wood:{map:i(Is(30,7,74,6,12),"pine"),gain:2.1,bump:.3},fabric:{map:i(tn("#c9c9c9",2e4,.13),"fabG"),gain:1.75,bump:.5},stone:{map:tn("#c2c2c2",34e3,.1,200),gain:1.8,bump:.5},block:{map:E_(),gain:1.85,bump:1.2},brick:{map:Lc([188,184,180],"#8b8781"),gain:1.45,bump:1.6}}})(),Td=i=>D0&&Object.values(D0).some(e=>e.map===i);function zc(i,e,t){let{std:n}=i,s=A_(),r=(L,z)=>{let u=n({map:L.map,vertexColors:!0,...z});return L.bump&&(u.bumpMap=L.map,u.bumpScale=L.bump),u.color.setScalar(L.gain),u},o={matte:n({vertexColors:!0,roughness:.82}),wood:r(s.wood,{roughness:.52}),fabric:r(s.fabric,{roughness:1}),stone:r(s.stone,{roughness:.9}),block:r(s.block,{roughness:.92}),brick:r(s.brick,{roughness:.93}),metal:n({vertexColors:!0,metalness:.5,roughness:.4}),gloss:n({vertexColors:!0,roughness:.22}),glass:n({vertexColors:!0,roughness:.06,metalness:.15,transparent:!0,opacity:.3,depthWrite:!1}),glow:new qt({vertexColors:!0,toneMapped:!1})},a={wood:.5,fabric:1.6,stone:.55,block:.36,brick:.5},c={},l=new Ke,h=new it,f=new it,d=new Lt,m=new Vt,x=new B(1,1,1),E={},g=(L,z)=>E[L]||=z();function p(L,z,u,b,A,V,Q,ce,xe="matte",Pe=x){let He=L.index?L.toNonIndexed():L.clone(),ue=He.attributes.position.count;if(He.applyMatrix4(f.compose(new B(z,u,b),d.setFromEuler(m.set(A,V,Q)),Pe).premultiply(h)),a[xe]){let Ae=a[xe],de=He.attributes.position,we=He.attributes.normal,Ce=He.attributes.uv;for(let Oe=0;Oe<ue;Oe++){let q=Math.abs(we.getX(Oe))>.6,k=Math.abs(we.getY(Oe))>.6;Ce.setXY(Oe,(q?de.getZ(Oe):de.getX(Oe))*Ae,(k?de.getZ(Oe):de.getY(Oe))*Ae)}}l.set(ce);let Ee=new Float32Array(ue*3);for(let Ae=0;Ae<ue;Ae++)Ee.set([l.r,l.g,l.b],Ae*3);He.setAttribute("color",new It(Ee,3)),(c[o[xe]?xe:"matte"]||=[]).push(He)}let v={box:()=>new Ht(1,1,1),cylinder:()=>new jt(.5,.5,1,20),cone:()=>new xr(.5,1,20),sphere:()=>new Yt(.5,18,12)},w=L=>L.shape==="torus"?new Un(Math.max(.01,(L.size[0]-L.size[1])/2),L.size[1]/2,8,26):L.shape==="capsule"?new gr(L.size[0]/2,Math.max(.01,L.size[1]-L.size[0]),5,14):g(L.shape,v[L.shape]||v.box),M=L=>L.shape==="torus"||L.shape==="capsule"?x:new B(...L.size);function _(L){let z=new Sn,u=new Sn,b=null;for(let A of L){let V=w(A),Q=new Sn().setFromBufferAttribute(V.attributes.position),ce=new it().compose(new B(...A.at),new Lt().setFromEuler(new Vt(...A.rot.map(wd))),M(A));Q.applyMatrix4(ce),z.union(Q),Q.min.y<1.9&&u.union(Q);let xe=A.finish!=="glow"&&(A.shape==="box"||A.shape==="cylinder")&&A.rot[0]%180===0&&A.rot[2]%180===0,Pe=Q.max.x-Q.min.x,He=Q.max.z-Q.min.z;xe&&Q.max.y>.3&&Q.max.y<1.35&&Pe>=.38&&He>=.3&&(b||=[]).push({y:Q.max.y,w:Pe,d:He,x:(Q.max.x+Q.min.x)/2,z:(Q.max.z+Q.min.z)/2})}return b=(b||[]).filter(A=>!L.some(V=>Math.abs(V.at[0]-A.x)<.12&&Math.abs(V.at[2]-A.z)<.12&&V.at[1]-V.size[1]/2>=A.y-.02&&V.at[1]<A.y+.6)).sort((A,V)=>V.w*V.d-A.w*A.d)[0]||null,{all:z,low:u.isEmpty()?z:u,top:b}}let S=(L,z,u,b)=>{for(let A of L)p(w(A),A.at[0]+z,A.at[1]+u,A.at[2]+b,...A.rot.map(wd),A.color,A.finish,M(A))},C,y={B:(L,z,u,b,A,V,Q,ce,xe=[0,0,0])=>{let Pe=Math.min(L,z,u),He=Math.max(L,z,u);Pe>=.022&&He>.12&&He<2.7&&!/glow|glass|brick|stone|block/.test(ce)?p(new Rs(L,z,u,1,Math.min(Pe*.24,ce==="fabric"?.045:.012)),b,A+z/2,V,...xe,Q,ce):p(g("box",v.box),b,A+z/2,V,...xe,Q,ce,new B(L,z,u))},C:(L,z,u,b,A,V,Q,ce,xe=[0,0,0],Pe=Math.max(L,z)>.12?26:16)=>p(new jt(L,z,u,Pe),b,A+u/2,V,...xe,Q,ce),S:(L,z,u,b,A,V,Q=[1,1,1])=>p(g("ball",()=>new Yt(1,22,14)),z,u,b,0,0,0,A,V,new B(L*Q[0],L*Q[1],L*Q[2])),O:(L,z,u,b,A,V,Q,ce=[0,0,0],xe=2*rt)=>p(new Un(L,z,7,24,xe),u,b,A,...ce,V,Q),K:(L,z,u,b,A,V,Q,ce=[0,0,0])=>p(new gr(L,z,5,12),u,b,A,...ce,V,Q),I:(L,z,u,b,A,V,Q=[1,1,1])=>p(new vr(L,0),z,u,b,Ve()*3,Ve()*6,0,A,V,new B(...Q)),legs:(L,z,u,b,A,V="wood")=>{for(let Q of[-1,1])for(let ce of[-1,1])y.B(b,u,b,Q*(L/2-b/2-.02),0,ce*(z/2-b/2-.02),A,V)},pic:(L,z,u,b,A,V,Q={},ce=0)=>{let xe=C.scale,[Pe,He]=N(b*xe,V*xe);return i.plane(L,z*xe,u*xe,Pe,C.y+A*xe,He,C.ry,ce,Q)},halo:(L,z,u,b,A)=>{let V=C.scale,[Q,ce]=i.at(...N(z*V,b*V)),xe=new Bn(A?F(A):i.glowM);xe.scale.setScalar(L*V),xe.position.set(Q,C.y+u*V,ce),xe.renderOrder=3,e.add(xe)},flame:(L,z,u,b=1)=>{y.S(.022*b,L,z+.05*b,u,"#ffc45a","glow",[1,2.3,1]),y.halo(.55*b,L,z+.05*b,u)},say:(L,z,u,b,A,V,Q,ce,xe,Pe)=>y.pic(i.text(L,1024,Math.round(1024*u/z),Q,ce,`700 ${Math.round(1024*u/z/L.length*.62)}px ${xe||"Oswald, sans-serif"}`),z,u,b,A,V,Pe),books:(L,z,u,b,A=.2)=>{let V=z-L/2,Q=["#5a2419","#24402f","#203d63","#2a2522","#b5a682","#7d241c","#6a4a2a"];for(;V<z+L/2-.05;){let ce=.03+Ve()*.035,xe=.2+Ve()*.09;Ve()>.06&&y.B(ce,xe,A,V+ce/2,u,b,Q[Ve()*7|0],"matte"),V+=ce+.005}},bottles:(L,z,u,b)=>{let A=["#3c5a3e","#5a2a16","#2c4050","#a8a27c","#6a1f1c"];for(let V=z-L/2+.05;V<z+L/2;V+=.11+Ve()*.07){let Q=.15+Ve()*.08;y.C(.036,.038,Q,V,u,b,A[Ve()*5|0],"gloss",void 0,9),y.C(.012,.018,.07,V,u+Q,b,"#1b1a18","gloss",void 0,7)}},clock:(L,z,u,b,A)=>{let V=/(\d{1,2})[:.](\d\d)/.exec(A||"")||[0,10,9];y.pic(i.face(+V[1],+V[2],"#ddd2b4"),L,L,z,u,b)}},R={},F=L=>R[L]||=Object.assign(i.glowM.clone(),{color:new Ke(L)}),N=(L,z)=>{let u=Math.cos(C.ry),b=Math.sin(C.ry);return[C.x+L*u+z*b,C.z-L*b+z*u]},J=R_(y,i);t&&Object.assign(J,t(y,i));function ee(L,z){C={x:L.x,y:L.y||0,z:L.z,ry:L.ry||0,scale:L.scale||1},h=new it().compose(new B(z.x,0,z.z),new Lt().setFromEuler(new Vt(0,z.ry,0)),x).multiply(new it().compose(new B(C.x,C.y,C.z),new Lt().setFromEuler(new Vt(0,C.ry,0)),new B(C.scale,L.sy||C.scale,C.scale))),L.parts?S(L.parts,...L.shift):J[L.type]?.(L.color,L.color2,L.text,L)}function j(){for(let[L,z]of Object.entries(c)){let u=new Je(Ri(z),o[L]);u.castShadow=!["glow","glass"].includes(L),u.receiveShadow=L!=="glow",L==="glass"&&(u.renderOrder=1),u.matrixAutoUpdate=!1,e.add(u),z.forEach(b=>b.dispose())}}return{draw:ee,finish:j,measure:_,G:y,types:Object.keys(J)}}function R_(i,e){let{B:t,C:n,S:s,O:r,K:o,I:a,legs:c,pic:l,halo:h,flame:f,say:d,books:m,bottles:x,clock:E}=i,g="#5d3a20",p="#3a2415",v="#3a3b3d",w="#a3a9ad",M="#b98c43",_="#1a1a1b",S="#cdbf9e",C=(u,b,A,V,Q,ce,xe,Pe,He=M)=>{t(u,b,A,V,Q,ce,Pe,"wood");for(let ue=0;ue<xe;ue++)t(u-.08,b/xe-.04,.02,V,Q+ue*b/xe+.02,ce+A/2,Pe,"wood"),s(.018,V,Q+(ue+.5)*b/xe,ce+A/2+.025,He,"metal")},y=(u,b)=>_t(384,256,(A,V,Q)=>{let ce=A.createLinearGradient(0,0,0,Q);ce.addColorStop(0,b||"#6f7f86"),ce.addColorStop(.6,"#b5a98a"),ce.addColorStop(.61,"#3d4632"),ce.addColorStop(1,"#191d15"),A.fillStyle=ce,A.fillRect(0,0,V,Q);for(let xe=0;xe<3;xe++){A.fillStyle=["#4f5b52","#36423a","#232c26"][xe],A.beginPath(),A.moveTo(0,Q);for(let Pe=0;Pe<=12;Pe++)A.lineTo(Pe*32,120+xe*32+Math.sin(Pe*(.6+xe*.3)+u+xe)*(26-xe*5));A.lineTo(V,Q),A.fill()}}),R=(u,b,A,V,Q,ce,xe=9)=>{for(let Pe=0;Pe<xe;Pe++)n(u/xe*.62,u/xe*.62,b,A-u/2+(Pe+.5)*u/xe,V,Q,ce,"fabric",void 0,8)},F=(u,b,A,V,Q,ce=7)=>{for(let xe=0;xe<ce;xe++){let Pe=xe/ce*6.28;a(u*(.5+Ve()*.2),b+Math.cos(Pe)*u*.55,A+(Ve()-.4)*u*.8,V+Math.sin(Pe)*u*.55,Q,"matte")}a(u*.7,b,A+u*.25,V,Q,"matte")},N=(u,b,A,V)=>{t(u,A,.03,0,0,-b/2+.02,V,"wood");for(let Q of[-1,1])t(.05,A,b,Q*(u/2-.025),0,0,V,"wood")},J=(u=g)=>{c(.46,.46,.45,.045,u),t(.46,.05,.46,0,.44,0,u,"wood");for(let b of[-1,1])t(.045,.55,.045,b*.19,.47,-.2,u,"wood");for(let b of[.6,.76,.92])t(.36,.08,.03,0,b,-.2,u,"wood")},ee=(u,b,A,V,Q="#7d5a38")=>{t(u,u,u,b,A,V,Q,"wood");for(let ce of[-1,1])for(let xe of[-1,1])t(.07,u+.01,.07,b+ce*u/2,A,V+xe*u/2,p,"wood");for(let ce of[.03,u-.09])t(u+.04,.06,u+.04,b,A+ce,V,p,"wood")},j=(u="#6a4526")=>{n(.27,.27,.85,0,0,0,u,"wood"),n(.31,.31,.4,0,.22,0,u,"wood");for(let b of[.1,.7])n(.295,.295,.04,0,b,0,v,"metal");t(.4,.01,.4,0,.855,0,u,"wood")},L=(u,b,A,V=.2)=>{n(u,u,V,b,u-V/2,A,"#141414","matte",[0,0,rt/2]),n(u*.55,u*.55,V+.02,b,u-V/2-.01,A,w,"metal",[0,0,rt/2])},z=(u,b=1,A="#e8c88c")=>{n(.09*b,.15*b,.17*b,0,u,0,A,"glow"),h(.75*b,0,u+.1*b,0)};return{desk:(u=g,b=M)=>{t(1.9,.05,.9,0,.73,0,u,"wood");for(let A of[-1,1])C(.48,.7,.8,A*.68,.03,0,3,u,b);t(.9,.45,.04,0,.28,-.3,u,"wood")},table:(u=g)=>{c(1.6,.9,.72,.07,u),t(1.6,.05,.9,0,.72,0,u,"wood"),t(1.4,.08,.7,0,.64,0,u,"wood")},long_table:(u=g)=>{t(3,.06,1.1,0,.74,0,u,"wood");for(let b of[-1,1])t(.12,.7,.7,b*1.1,.04,0,u,"wood"),t(.14,.06,.95,b*1.1,0,0,u,"wood");t(2.1,.1,.06,0,.3,0,u,"wood")},round_table:(u=g)=>{n(.55,.55,.045,0,.715,0,u,"wood",void 0,28),n(.05,.07,.7,0,.03,0,u,"wood"),n(.1,.3,.05,0,0,0,u,"wood")},side_table:(u=g)=>{c(.6,.55,.56,.045,u),t(.6,.04,.55,0,.56,0,u,"wood"),t(.5,.12,.45,0,.43,0,u,"wood"),s(.016,0,.49,.24,M,"metal")},coffee_table:(u=g)=>{c(1.25,.65,.41,.06,u),t(1.25,.04,.65,0,.41,0,u,"wood"),t(1.1,.03,.5,0,.14,0,u,"wood")},picnic_table:(u="#6f5a3e")=>{for(let b=0;b<5;b++)t(1.7,.04,.14,0,.72,-.32+b*.16,u,"wood");for(let b of[-1,1]){t(1.7,.04,.26,0,.42,b*.62,u,"wood");for(let A of[-1,1])t(.07,.85,.07,b*.6,-.02,A*.32,u,"wood",[A*-.5,0,0]);t(.07,.07,1.4,b*.6,.36,0,u,"wood")}},counter:(u="#6b4d33",b="#3a2a1e")=>{t(2.5,.88,.62,0,.03,0,u,"wood"),t(2.6,.05,.75,0,.9,0,b,"gloss");for(let A=0;A<4;A++)t(.54,.66,.02,-.93+A*.62,.12,.315,u,"wood");t(2.5,.06,.64,0,0,0,_,"matte")},bar:(u="#4a2c1a",b="#2a1a10")=>{t(3.1,1.03,.45,0,0,.1,u,"wood"),t(3.2,.06,.6,0,1.04,.1,b,"gloss");for(let A=0;A<5;A++)t(.5,.7,.02,-1.22+A*.61,.18,.33,u,"wood");n(.022,.022,3.1,0,-1.35,.42,M,"metal",[0,0,rt/2]);for(let A of[1.4,1.8,2.2])t(3,.035,.2,0,A,-.29,u,"wood"),x(2.8,0,A+.035,-.29);t(3.05,1.3,.03,0,1.3,-.385,b,"wood")},workbench:(u="#7a5a3a")=>{t(2.4,.09,.8,0,.83,0,u,"wood");for(let b of[-1,1])for(let A of[-.3,.3])t(.1,.83,.1,b*1.05,0,A,u,"wood");t(2.1,.05,.6,0,.22,0,u,"wood"),ee(.32,-.6,.27,0),n(.12,.12,.25,.5,.27,0,v,"metal"),t(.2,.14,.16,1.02,.92,.3,v,"metal")},display_case:(u="#4a3020",b="#7a2a2a")=>{t(1.6,.55,.65,0,0,0,u,"wood"),t(1.5,.02,.56,0,.58,0,b,"fabric"),t(1.58,.44,.63,0,.58,0,"#bcd4dc","glass"),t(1.6,.03,.65,0,1.02,0,"#c8dce2","glass");for(let A of[-1,1])for(let V of[-1,1])t(.03,.5,.03,A*.785,.55,V*.31,M,"metal");for(let A=0;A<4;A++)s(.05,-.5+A*.33,.64,0,[M,w,"#7f98a6","#8d6a3a"][A],"metal")},altar:(u="#d6cdb8",b="#7a1f22")=>{t(1.7,.95,.7,0,0,0,"#5a5048","stone"),t(1.8,.05,.8,0,.95,0,u,"fabric"),t(1.84,.32,.02,0,.66,.4,u,"fabric"),t(.5,.8,.02,0,.19,.415,b,"fabric"),t(.05,.3,.01,0,.42,.43,M,"metal"),t(.2,.05,.01,0,.58,.43,M,"metal")},podium:(u=g)=>{t(.5,1.05,.4,0,.05,0,u,"wood"),t(.62,.05,.48,0,0,0,u,"wood"),t(.65,.05,.5,0,1.1,0,u,"wood"),t(.32,.5,.02,0,.4,.205,p,"wood")},monitor_desk:(u="#4b5054")=>{t(2.4,.05,.85,0,.75,0,u,"metal");for(let b of[-1.12,0,1.12])t(.05,.75,.75,b,0,0,_,"matte");t(2.3,1.15,.07,0,1.15,-.38,_,"matte");for(let b=0;b<6;b++)l(_t(200,140,(A,V,Q)=>{A.fillStyle="#0d1c18",A.fillRect(0,0,V,Q),A.strokeStyle="#5b9482",A.lineWidth=2;let ce=55+b*13;for(let[xe,Pe]of[[0,0],[V,0],[0,Q],[V,Q]])A.beginPath(),A.moveTo(xe,Pe),A.lineTo(ce+(xe?42:0),50+(Pe?34:0)),A.stroke();A.strokeRect(ce,50,42,34),A.fillStyle="#b7f5dc",A.font="14px monospace",A.fillText("CAM "+(b+1),8,18)}),.68,.48,-.75+b%3*.75,b<3?2.02:1.46,-.34,{emissive:16777215,emissiveIntensity:.25})},bookcase:(u=p)=>{N(1.6,.4,2.4,u);for(let b=0;b<6;b++)t(1.52,.035,.37,0,.06+b*.46,0,u,"wood"),b<5&&m(1.42,0,.095+b*.46,.02,.22)},shelves:(u="#5a4a38")=>{N(1.6,.45,2.1,u),[.06,.5,.98,1.55,2.05].forEach((b,A)=>{if(t(1.52,.035,.42,0,b,0,u,"wood"),!(A===2||A>3))for(let V=-.58;V<.6;V+=.3)Ve()>.35?t(.25,.2+Ve()*.1,.3,V,b+.035,0,["#9a774b","#7f8a78","#8a6a4a"][Ve()*3|0],"matte"):n(.08,.08,.22,V,b+.035,.02,"#9fb4a4","gloss")})},filing_cabinet:(u="#4d5a50")=>{t(.55,1.32,.62,0,0,0,u,"metal");for(let b=0;b<4;b++)t(.48,.29,.02,0,.04+b*.32,.315,u,"metal"),t(.14,.025,.03,0,.2+b*.32,.33,w,"metal"),t(.12,.05,.01,0,.25+b*.32,.327,S,"matte")},lockers:(u="#56656c")=>{for(let b=0;b<4;b++){t(.39,1.85,.52,-.6+b*.4,.05,0,u,"metal");for(let A=0;A<3;A++)t(.2,.015,.01,-.6+b*.4,1.6+A*.05,.264,_,"matte");t(.025,.12,.03,-.46+b*.4,.95,.27,w,"metal")}t(1.6,.05,.5,0,0,0,_,"matte")},wardrobe:(u=g)=>{t(1.24,1.98,.6,0,.08,0,u,"wood"),t(1.3,.06,.65,0,2.04,0,u,"wood"),t(1.3,.1,.65,0,0,0,u,"wood");for(let b of[-1,1])t(.56,1.8,.025,b*.3,.16,.305,u,"wood"),t(.38,1.5,.02,b*.3,.3,.32,u,"wood"),s(.022,b*.06,1.05,.34,M,"metal")},dresser:(u=g)=>{C(1.36,.8,.48,0,.05,0,3,u),t(1.4,.04,.52,0,.84,0,u,"wood");for(let b of[-.35,.35])for(let A=0;A<3;A++)s(.018,b,.18+A*.27,.265,M,"metal")},safe:(u="#2f3a38")=>{t(.8,.96,.66,0,.04,0,u,"metal"),t(.66,.8,.04,0,.12,.33,u,"metal"),n(.08,.08,.04,.02,.58,.36,w,"metal",[rt/2,0,0]),r(.1,.012,-.18,.5,.38,M,"metal");for(let b of[-1,1])t(.12,.05,.5,b*.3,0,0,_,"matte")},body_drawers:()=>{t(2.1,2.2,.45,0,0,-.02,"#8f999d","metal");for(let u=0;u<3;u++)for(let b=0;b<3;b++)t(.64,.66,.04,-.68+u*.68,.06+b*.71,.22,"#b5bdc0","metal"),t(.04,.2,.05,-.45+u*.68,.28+b*.71,.26,_,"metal"),t(.14,.08,.01,-.72+u*.68,.5+b*.71,.245,S,"matte")},bed:(u="#7a2f2c",b=g)=>{t(1.7,1.15,.08,0,0,-1.06,b,"wood"),t(1.7,.6,.07,0,0,1.06,b,"wood"),t(1.6,.25,2.05,0,.14,0,b,"wood"),t(1.55,.22,2,0,.38,0,"#d5d2c6","fabric"),t(1.62,.08,1.35,0,.57,.32,u,"fabric");for(let A of[-.38,.38])t(.62,.14,.4,A,.6,-.75,"#e2ded0","fabric")},sofa:(u="#4d3b34")=>{t(2.2,.28,.9,0,.1,0,u,"fabric"),t(2.2,.75,.22,0,.1,-.36,u,"fabric");for(let b of[-1,1])t(.2,.52,.9,b*1,.1,0,u,"fabric"),t(.86,.13,.64,b*.45,.37,.1,u,"fabric"),t(.8,.4,.16,b*.45,.48,-.22,u,"fabric");c(2.1,.8,.1,.06,p)},armchair:(u="#5a2419")=>{t(.9,.3,.85,0,.1,0,u,"fabric"),t(.9,.8,.2,0,.1,-.34,u,"fabric");for(let b of[-1,1])t(.17,.52,.85,b*.38,.1,0,u,"fabric");t(.58,.13,.62,0,.38,.08,u,"fabric"),c(.8,.8,.1,.06,p)},chair:u=>J(u),stool:(u=g)=>{n(.19,.19,.06,0,.72,0,u,"wood");for(let b=0;b<4;b++){let A=b*rt/2+.78;n(.018,.022,.73,Math.cos(A)*.13,0,Math.sin(A)*.13,u,"wood",void 0,8)}r(.15,.012,0,.28,0,u,"metal",[rt/2,0,0])},bench:(u=g)=>{t(1.7,.06,.45,0,.42,0,u,"wood");for(let b of[-1,1])t(.07,.42,.4,b*.7,0,0,u,"wood");t(1.3,.06,.05,0,.2,0,u,"wood")},pew:(u=g)=>{t(2.3,.05,.42,0,.42,.05,u,"wood"),t(2.3,.6,.05,0,.4,-.2,u,"wood",[-.12,0,0]);for(let b of[-1,1])t(.07,.98,.6,b*1.16,0,0,u,"wood");t(2.3,.04,.2,0,.8,-.32,u,"wood")},piano:(u="#2a1812")=>{t(1.5,1.2,.38,0,0,-.16,u,"gloss"),t(1.5,.05,.42,0,1.2,-.15,u,"gloss"),t(1.46,.16,.36,0,.58,.18,u,"gloss"),t(1.32,.03,.2,0,.735,.24,"#ece6d6","gloss");for(let b=0;b<18;b++)b%7!==2&&b%7!==6&&t(.03,.025,.11,-.61+b*.072,.76,.2,_,"gloss");for(let b of[-1,1])t(.09,.6,.1,b*.66,0,.3,u,"gloss");t(.55,.3,.02,0,.86,.05,u,"gloss",[-.2,0,0]),t(.3,.22,.005,0,.88,.075,S,"matte",[-.2,0,0])},fireplace:(u="#77706a")=>{for(let b of[-1,1])t(.5,1.45,.62,b*.95,0,-.15,u,"stone");t(2.4,.36,.62,0,1.2,-.15,u,"stone"),t(2,1.4,.42,0,1.6,-.26,u,"stone"),t(2.6,.09,1,0,0,0,u,"stone"),t(1.42,1.2,.06,0,.09,-.4,"#0c0a09","matte"),t(2.6,.1,.6,0,1.56,-.08,p,"wood");for(let b=0;b<4;b++)n(.055,.065,.85,-.12+b*.08,-.2+b%2*.1,-.18+b%3*.07,"#2a1a10","wood",[0,b*.3,1.5+b%2*.2]);s(.24,0,.16,-.15,"#ff6a1c","glow",[1.6,.35,.7]);for(let b=0;b<6;b++)s(.05,-.25+b*.1,.32+b%3*.08,-.15+b%2*.06,b%2?"#ffb347":"#ff7a22","glow",[1,2.6,1]);h(2,0,.45,-.05),n(.01,.01,.8,1.35,.1,.3,v,"metal",[0,0,.1])},stove:(u="#23262a")=>{t(.8,.9,.7,0,.02,0,u,"gloss"),t(.8,.03,.72,0,.92,0,_,"metal");for(let b of[-1,1])for(let A of[-1,1])r(.09,.015,b*.19,.96,A*.17,v,"metal",[rt/2,0,0]);t(.62,.45,.02,0,.2,.355,"#3a4048","gloss"),n(.014,.014,.6,0,.42,.4,w,"metal",[0,0,rt/2]);for(let b=0;b<4;b++)n(.025,.025,.03,-.24+b*.16,.8,.36,w,"metal",[rt/2,0,0])},fridge:(u="#cfd2cc")=>{t(.8,1.83,.66,0,.02,0,u,"gloss"),t(.78,.015,.02,0,1.2,.33,_,"matte"),t(.03,.4,.05,-.32,.75,.36,w,"metal"),t(.03,.3,.05,-.32,1.3,.36,w,"metal")},sink:(u="#d8d6cc")=>{t(1.1,.84,.56,0,0,0,"#7c7468","wood"),t(1.1,.06,.6,0,.84,0,u,"gloss"),t(.42,.012,.36,.28,.9,.02,"#5d6468","metal"),n(.015,.015,.25,.28,.9,-.22,w,"metal"),n(.013,.013,.18,.28,1.05,-.14,w,"metal",[rt/2,0,0])},bathtub:(u="#dcd9cf")=>{o(.36,.9,0,.36,0,u,"gloss",[0,0,rt/2]),t(1.55,.05,.74,0,.56,0,u,"gloss"),t(1.35,.02,.54,0,.605,0,"#8fa3a8","gloss"),n(.015,.015,.3,.7,.6,0,M,"metal");for(let b of[-1,1])for(let A of[-1,1])s(.06,b*.55,.05,A*.24,M,"metal")},tall_clock:(u=p,b,A)=>{t(.55,.45,.4,0,0,0,u,"wood"),t(.4,1.2,.3,0,.45,0,u,"wood"),t(.55,.55,.4,0,1.62,0,u,"wood"),t(.58,.06,.42,0,2.17,0,u,"wood"),t(.24,.9,.01,0,.6,.155,"#0f0c0a","gloss"),n(.07,.07,.015,0,.78,.165,M,"metal",[rt/2,0,0]),t(.012,.55,.01,0,.85,.165,M,"metal"),E(.44,0,1.9,.205,A)},vending_machine:(u="#8a1f22")=>{t(1,1.9,.75,0,0,0,u,"gloss"),t(.62,1.25,.02,-.12,.5,.38,"#eaf4f0","glow");for(let b=0;b<4;b++)for(let A=0;A<5;A++)n(.05,.05,.16,-.34+A*.11,.56+b*.3,.4,["#b5302a","#2c6a9a","#3f8a4a","#d9a030"][(b+A)%4],"gloss",void 0,9);t(.18,.4,.02,.35,.9,.38,_,"gloss"),t(.6,.16,.02,-.12,.2,.38,_,"matte")},arcade_cabinet:(u="#2a2f55",b="#d9a030",A="PLAY")=>{t(.75,.95,.8,0,0,0,u,"matte"),t(.75,.85,.5,0,.95,-.15,u,"matte"),t(.6,.45,.03,0,1.08,.1,"#7fc4ff","glow",[-.2,0,0]),t(.7,.05,.35,0,.96,.2,_,"matte"),s(.03,-.18,1.08,.24,"#d3342c","gloss");for(let V=0;V<3;V++)n(.02,.02,.02,.05+V*.09,1,.24,b,"gloss");d([A],.68,.18,0,1.68,.115,u,b,"",{emissive:16777215,emissiveIntensity:.15})},jukebox:(u="#7a3a1c",b="#ffb347")=>{t(.92,.95,.6,0,0,0,u,"gloss"),n(.46,.46,.6,0,.65,0,u,"gloss",[rt/2,0,0],26),r(.4,.035,0,.95,.31,b,"glow",[0,0,0],rt);for(let A of[-1,1])t(.06,.75,.04,A*.4,.15,.31,b,"glow");t(.6,.3,.02,0,.85,.31,"#ffe2b0","glow"),t(.55,.5,.02,0,.15,.31,_,"metal")},mannequin:(u="#c7ab88",b="#5a2f3a")=>{n(.2,.24,.04,0,0,0,p,"wood"),n(.02,.02,.85,0,0,0,v,"metal"),s(.19,0,1.3,0,b,"fabric",[1,1.35,.75]),s(.18,0,.98,0,b,"fabric",[1,.8,.8]),n(.05,.06,.12,0,1.52,0,u,"matte"),s(.09,0,1.68,0,u,"matte",[1,1.25,1.1])},statue:(u="#8c8a80")=>{t(.8,.6,.8,0,0,0,u,"stone"),t(.88,.07,.88,0,.58,0,u,"stone"),n(.16,.32,.95,0,.65,0,u,"stone"),s(.2,0,1.6,0,u,"stone",[1.15,1,.75]),s(.12,0,1.95,0,u,"stone",[.9,1.15,1]);for(let b of[-1,1])o(.055,.4,b*.21,1.42,.1,u,"stone",[-.6,0,b*.25])},coat_rack:(u=g,b="#3d4238")=>{n(.025,.03,1.75,0,0,0,u,"wood"),n(.05,.28,.06,0,0,0,u,"wood");for(let A=0;A<4;A++){let V=A*rt/2;o(.014,.2,Math.cos(V)*.1,1.68,Math.sin(V)*.1,u,"wood",[Math.sin(V)*.7,0,-Math.cos(V)*.7])}n(.13,.22,.85,.14,.72,.08,b,"fabric",void 0,10),s(.13,-.12,1.76,0,p,"fabric",[1,.45,1])},easel:(u=g,b)=>{for(let A of[-1,1])t(.04,1.7,.04,A*.26,0,.02,u,"wood",[-.12,0,A*.1]);t(.04,1.6,.04,0,0,-.25,u,"wood",[.2,0,0]),t(.7,.04,.1,0,.68,.12,u,"wood"),t(.72,.56,.03,0,.74,.08,S,"matte",[-.12,0,0]),l(y(2,b),.68,.52,0,1.02,.1,{},-.12)},camera_tripod:()=>{for(let u=0;u<3;u++){let b=u*2.1;n(.012,.015,1.4,Math.sin(b)*.16,0,Math.cos(b)*.16,_,"matte",[-Math.cos(b)*.22,0,Math.sin(b)*.22],7)}t(.24,.18,.18,0,1.38,0,_,"gloss"),n(.055,.065,.16,0,1.39,.14,_,"gloss",[rt/2,0,0])},studio_light:()=>{n(.012,.015,1.9,0,0,0,_,"matte");for(let u=0;u<3;u++)o(.01,.3,Math.sin(u*2.1)*.14,.1,Math.cos(u*2.1)*.14,_,"matte",[Math.cos(u*2.1)*1.1,0,-Math.sin(u*2.1)*1.1]);t(.6,.6,.06,0,1.6,.05,"#fff1d8","glow"),t(.66,.66,.12,0,1.57,-.03,_,"matte"),h(1.2,0,1.9,.15)},floor_lamp:(u=M,b)=>{n(.15,.17,.03,0,0,0,u,"metal"),n(.013,.013,1.35,0,0,0,u,"metal"),z(1.33,1.35,b)},candle_stand:(u=M)=>{n(.03,.17,.05,0,0,0,u,"metal"),n(.015,.015,1.1,0,0,0,u,"metal"),t(.36,.02,.03,0,1.08,0,u,"metal");for(let b of[-.16,0,.16])n(.022,.022,.16,b,1.1,0,"#e8dfc6","matte"),f(b,1.27,0)},plant:(u="#2f4f2c",b="#8a4a2c")=>{n(.2,.14,.34,0,0,0,b,"matte"),n(.03,.03,.4,0,.3,0,p,"wood"),F(.36,0,.92,0,u)},crate:u=>ee(.76,0,0,0,u),crate_stack:u=>{ee(.76,.36,0,0,u),ee(.68,-.38,0,0,u),ee(.6,-.36,.7,0,u)},barrel:j,cardboard_boxes:(u="#9a774b")=>{t(.6,.53,.5,.05,0,.1,u,"matte"),t(.45,.4,.45,-.36,0,-.18,u,"matte",[0,.2,0]),t(.5,.5,.42,.34,0,-.2,u,"matte"),t(.4,.4,.38,.33,.5,-.2,u,"matte",[0,.25,0]),t(.605,.06,.1,.05,.3,.1,"#c5a878","matte")},sacks:(u="#8d7a56")=>{for(let[b,A,V,Q]of[[-.28,.22,.05,1],[.28,.22,0,1],[0,.54,.02,.9]])s(.3*Q,b,A,V,u,"fabric",[1,.72,.85]);n(.05,.09,.12,0,.72,.02,u,"fabric")},machine:(u="#4d5d58",b="#b8862c")=>{t(1.6,.9,.95,0,0,0,u,"metal"),t(.8,.45,.7,-.36,.9,0,u,"metal"),n(.22,.22,.55,.4,.75,-.1,u,"metal",[0,0,rt/2]),n(.06,.06,.8,.55,.9,-.3,w,"metal"),r(.17,.02,.5,.62,.5,b,"metal"),t(.4,.28,.02,-.36,.98,.36,_,"gloss"),s(.02,-.48,1.16,.38,"#ff4a34","glow"),s(.02,-.4,1.16,.38,"#5dff8a","glow"),n(.07,.07,.015,-.22,1.1,.37,S,"gloss",[rt/2,0,0]);for(let A=0;A<5;A++)t(.5,.02,.01,-.3,.3+A*.06,.48,_,"matte")},exam_table:()=>{t(.9,.05,2.1,0,.72,0,w,"metal"),t(.3,.72,.6,0,0,0,"#7f878a","metal"),t(.86,.03,1.95,0,.77,0,"#a5abaa","fabric"),o(.21,1.15,0,.84,.15,"#aeb4b2","fabric",[rt/2,0,0]),s(.14,0,.87,-.8,"#aeb4b2","fabric")},gurney:(u="#b9c4c2")=>{t(.72,.1,1.95,0,.72,0,u,"fabric"),t(.75,.04,2,0,.68,0,w,"metal");for(let b of[-1,1])for(let A of[-1,1])n(.015,.015,.62,b*.3,.08,A*.8,w,"metal"),n(.05,.05,.03,b*.3,.035,A*.8,_,"matte",[0,0,rt/2]);for(let b of[-1,1])n(.013,.013,1.2,b*.36,.3,0,w,"metal",[rt/2,0,0]);t(.76,.02,.1,0,.82,-.3,p,"fabric")},coffin:(u="#4a2816",b="#6a1f26")=>{t(1.7,.42,.6,0,0,0,b,"fabric"),t(2.05,.36,.66,0,.44,0,u,"gloss"),t(2.1,.06,.72,0,.78,0,u,"gloss"),t(1.95,.13,.56,0,.84,0,u,"gloss"),t(1.8,.08,.42,0,.965,0,u,"gloss"),n(.018,.018,1.7,0,-.24,.37,M,"metal",[0,0,rt/2]);for(let A of[-.7,0,.7])t(.05,.1,.06,A,.58,.35,M,"metal")},stage:(u="#5a4028",b="#6d1a20")=>{t(3.6,.33,2,0,0,0,u,"wood"),t(3.6,.06,.04,0,.29,1,p,"wood"),R(1,2.35,-1.25,.35,-.85,b,8),R(1,2.35,1.25,.35,-.85,b,8),t(3.6,.3,.1,0,2.6,-.85,b,"fabric"),n(.012,.012,1.25,0,.35,.1,w,"metal"),n(.12,.14,.03,0,.35,.1,_,"metal"),s(.045,0,1.63,.1,_,"metal")},car:(u="#27435a")=>{t(1.75,.55,4.1,0,.35,0,u,"gloss"),t(1.5,.5,2.1,0,.9,-.2,u,"gloss"),t(1.52,.34,1.9,0,.97,-.2,"#10161b","gloss"),t(1.36,.34,2.13,0,.97,-.2,"#10161b","gloss");for(let b of[-1,1]){for(let A of[-1.3,1.3])L(.33,b*.8,A);s(.1,b*.6,.68,2.04,"#e9e2c8","gloss",[1,1,.4]),t(.3,.1,.02,b*.62,.62,-2.06,"#8a1614","gloss")}t(1.7,.12,.08,0,.38,2.08,w,"metal"),t(.5,.13,.01,0,.5,2.06,S,"matte")},boat:(u="#4d6470",b="#8a6a44")=>{for(let A of[-1,1]){t(1.1,.07,.1,0,.42,A,p,"wood");for(let V of[-1,1])t(.07,.46,.07,V*.4,0,A,p,"wood",[0,0,V*-.2])}for(let A of[-1,1])t(.05,.48,2.5,A*.56,.6,-.35,u,"wood",[0,0,A*-.28]),t(.05,.48,1.25,A*.33,.6,1.4,u,"wood",[0,A*-.45,A*-.2]),t(.09,.04,2.5,A*.63,1.06,-.35,b,"wood");t(.75,.05,2.8,0,.55,-.2,u,"wood"),t(1.2,.45,.05,0,.6,-1.6,u,"wood");for(let A of[-.9,.3])t(1.15,.04,.26,0,.92,A,b,"wood");t(.16,.52,.12,0,.6,1.93,p,"wood",[.12,0,0]),n(.018,.018,2.4,.2,-.1,-.2,b,"wood",[rt/2,0,.1])},tree:(u="#2c4527",b="#4a3524")=>{n(.13,.22,2.5,0,0,0,b,"wood"),o(.06,.9,.35,2.3,0,b,"wood",[0,0,-.8]),o(.06,.8,-.3,2.4,.1,b,"wood",[0,0,.8]),F(1.05,0,3.35,0,u,9)},pine_tree:(u="#1f4430",b="#3f2c1c")=>{n(.09,.13,.6,0,0,0,b,"wood");for(let A=0;A<5;A++)n(.02,.85-A*.15,.95,0,.4+A*.58,0,u,"matte",[0,A,0],9)},bush:(u="#33502c")=>F(.48,0,.42,0,u,8),rock:(u="#6a6a64")=>{a(.52,0,.28,0,u,"stone",[1.1,.95,.9]),a(.3,.4,.15,.25,u,"stone")},tombstone:(u="#82837c",b,A="IN MEMORY")=>{t(.75,.1,.35,0,0,0,u,"stone"),t(.6,.62,.14,0,.1,0,u,"stone"),n(.3,.3,.14,0,.65,0,u,"stone",[rt/2,0,0],24),d(A.length>12&&A.includes(" ")?[A.slice(0,A.lastIndexOf(" ",Math.ceil(A.length/2)+2)+1)||A,A.slice(A.lastIndexOf(" ",Math.ceil(A.length/2)+2)+1)]:[A],.5,.26,0,.52,.073,"#74756f","#2a2a28","Georgia, serif")},lamp_post:(u="#23282a")=>{n(.04,.07,2.6,0,0,0,u,"metal"),n(.12,.16,.2,0,0,0,u,"metal"),n(.13,.09,.28,0,2.6,0,"#ffe2ab","glow",void 0,8),n(.02,.18,.12,0,2.88,0,u,"metal",void 0,8),h(1.8,0,2.74,0)},fountain:(u="#8a877c")=>{n(1.1,1.1,.42,0,0,0,u,"stone",void 0,28),n(.98,.98,.02,0,.42,0,"#3f5b66","gloss",void 0,28),n(.1,.16,.75,0,.3,0,u,"stone"),n(.45,.14,.14,0,1,0,u,"stone",void 0,24),n(.38,.38,.015,0,1.14,0,"#5d7f8a","gloss"),s(.09,0,1.24,0,u,"stone")},well:(u="#77736a")=>{n(.65,.68,.75,0,0,0,u,"stone",void 0,20),n(.5,.5,.02,0,.745,0,"#060708","matte");for(let b of[-1,1])t(.09,1.5,.09,b*.6,.3,0,p,"wood");for(let b of[-1,1])t(1.5,.04,.65,0,1.75,b*.27,"#5a3a24","wood",[b*.65,0,0]);n(.05,.05,1.2,0,.9,0,g,"wood",[0,0,rt/2]),n(.1,.08,.2,.1,1,0,g,"wood")},tent:(u="#5f6b46")=>{for(let b of[-1,1])t(.03,2.05,2.1,b*.55,-.16,0,u,"fabric",[0,0,b*.6]);n(.02,.02,1.7,0,0,1.05,g,"wood"),t(1.6,1.1,.02,0,.02,-1,u,"fabric")},campfire:()=>{for(let u=0;u<9;u++)a(.1,Math.cos(u*.7)*.42,.05,Math.sin(u*.7)*.42,"#5d5a55","stone");for(let u=0;u<4;u++)o(.045,.5,0,.14,0,"#2a1a10","wood",[1.2,u*.8,0]);for(let u=0;u<6;u++)s(.05,Math.cos(u)*.1,.22+u%3*.08,Math.sin(u)*.1,u%2?"#ffb347":"#ff7a22","glow",[1,2.4,1]);h(1.8,0,.35,0)},hay_bale:(u="#a88c46")=>{t(1.2,.63,.66,0,0,0,u,"fabric");for(let b of[-.3,.3])t(.02,.64,.67,b,0,0,"#6d5a30","matte")},fence:(u="#6b5a44")=>{for(let b=0;b<9;b++)t(.1,1+b%2*.05,.03,-1+b*.25,0,.03,u,"wood");for(let b of[.25,.75])t(2.2,.08,.04,0,b,0,u,"wood")},christmas_tree:(u="#1c4a2c")=>{n(.08,.1,.3,0,0,0,p,"wood");for(let b=0;b<5;b++){n(.02,.74-b*.13,.65,0,.28+b*.42,0,u,"matte",[0,b,0],11);for(let A=0;A<9;A++){let V=A*.7+b,Q=(.74-b*.13)*.9;s(.03,Math.cos(V)*Q,.33+b*.42,Math.sin(V)*Q,["#ff5a45","#ffd36a","#58e08a","#6ab8ff"][(b+A)%4],"glow")}}a(.12,0,2.62,0,"#ffd977","glow"),h(1.1,0,2.62,0)},gifts:(u="#8e211b",b="#d9a93f")=>{for(let[A,V,Q,ce]of[[-.35,0,.42,u],[.2,.1,.34,"#24503a"],[.42,-.22,.5,"#203d63"]])t(Q,Q*.8,Q,A,0,V,ce,"gloss"),t(Q*1.02,Q*.81,Q*.14,A,0,V,b,"metal"),t(Q*.14,Q*.81,Q*1.02,A,0,V,b,"metal"),r(Q*.11,.012,A,Q*.88,V,b,"metal")},painting:(u=M,b)=>{t(1.2,.85,.04,0,-.425,0,u,"metal"),l(y(Ve()*9,b),1.06,.71,0,0,.025)},mirror:(u=M)=>{t(.8,1.1,.04,0,-.55,0,u,"metal"),t(.68,.98,.02,0,-.49,.02,"#93a5ad","metal")},wall_clock:(u=p,b,A)=>{n(.28,.28,.05,0,-.025,0,u,"wood",[rt/2,0,0],28),E(.36,0,0,.03,A)},tool_board:(u="#8a6a44")=>{t(1.9,1,.03,0,-.5,-.03,u,"wood");for(let b=0;b<7;b++){let A=-.75+b*.25;b%3===0?(n(.018,.018,.4,A,-.25,.01,g,"wood",void 0,8),t(.18,.07,.05,A,.12,.01,v,"metal")):b%3===1?(t(.05,.42,.015,A,-.25,.01,w,"metal"),t(.08,.15,.035,A,.15,.01,g,"wood")):r(.1,.014,A,0,.01,w,"metal")}},wall_shelf:(u=g)=>{t(1.4,.035,.26,0,-.2,0,u,"wood");for(let b of[-.5,.5])t(.03,.16,.2,b,-.36,0,u,"wood");x(.6,-.32,-.165,0),m(.55,.35,-.165,0,.17)},banner:(u="#6d1a20",b="#f0dca8",A="")=>{n(.018,.018,1.2,0,.08,.02,M,"metal",[0,0,rt/2]),t(1.1,1.35,.015,0,-.68,0,u,"fabric"),A&&d(A.split(" ").length>1&&A.length>8?A.split(" ").slice(0,5):[A],.96,.9,0,.05,.012,u,b)},sign:(u="#3d2a1a",b="#ead9ae",A="")=>{t(1.9,.5,.04,0,-.25,0,b,"matte"),d([A||" "],1.84,.44,0,0,.023,u,b)},neon_sign:(u="#ff4f7a",b,A="OPEN")=>{t(1.8,.5,.03,0,-.25,-.01,"#121214","gloss"),d([A],1.7,.42,0,0,.012,"#121214",u,"",{emissive:16777215,emissiveIntensity:0}).material=new qt({map:e.text([A],1024,253,"#121214",u,"700 170px Oswald, sans-serif"),toneMapped:!1});for(let V of[-.21,.19])t(1.65,.018,.02,0,V,.015,u,"glow");h(2.2,0,0,-.06,u)},blackboard:(u="#1f2f28",b="#e8e6da",A="")=>{t(2.1,1.15,.04,0,-.575,0,g,"wood"),d(A.length>26?[A.slice(0,A.lastIndexOf(" ",26)+1),A.slice(A.lastIndexOf(" ",26)+1)]:[A||" "],1.98,1.03,0,0,.023,u,b,'"Special Elite", serif')},map:()=>{t(1.6,1.1,.02,0,-.55,0,p,"wood"),l(_t(512,352,(u,b,A)=>{u.fillStyle="#d8c89c",u.fillRect(0,0,b,A),u.fillStyle="#8ea9a4",u.beginPath(),u.moveTo(0,230);for(let V=0;V<=16;V++)u.lineTo(V*32,235+Math.sin(V*.9)*26+V*3);u.lineTo(b,A),u.lineTo(0,A),u.fill(),u.strokeStyle="#7a5a3a";for(let V=0;V<11;V++)u.lineWidth=V%3?1.5:4,u.beginPath(),u.moveTo(Ve()*b,0),u.lineTo(Ve()*b,230),u.stroke(),u.beginPath(),u.moveTo(0,V*21),u.lineTo(b,V*21+30),u.stroke();u.strokeStyle="#b3241d",u.lineWidth=5,u.strokeRect(12,12,b-24,A-24)}),1.52,1.02,0,0,.014)},curtain:(u="#5a1c22")=>{R(1.8,2.5,0,-1.3,.02,u,12),n(.02,.02,1.95,0,.28,.04,M,"metal",[0,0,rt/2])},coat_pegs:(u=g)=>{t(1.7,.12,.03,0,.5,-.06,u,"wood"),["#3d4238","#4a2f28","#2c3646","#6a5a3e"].forEach((b,A)=>{o(.012,.08,-.6+A*.4,.54,0,M,"metal",[rt/2,0,0]),n(.06,.17,.95,-.6+A*.4,-.5,.02,b,"fabric",void 0,9)})},key_rack:(u=g)=>{t(1,.6,.03,0,-.3,0,u,"wood");for(let b=0;b<12;b++)if(b!==7){let A=-.4+b%6*.16,V=b<6?.15:-.1;r(.022,.006,A,V,.03,M,"metal"),t(.012,.08,.008,A,V-.1,.03,M,"metal")}},lamp:(u=M,b)=>{n(.05,.09,.03,0,0,0,u,"metal"),n(.012,.02,.2,0,.02,0,u,"metal"),z(.2,1,b)},candles:()=>{for(let[u,b]of[[-.08,.12],[.02,.2],[.1,.08]])n(.028,.03,b,u,0,0,"#e6dcc2","matte"),f(u,b+.01,0,.9)},typewriter:(u="#23282a")=>{t(.4,.1,.36,0,0,0,u,"gloss"),t(.36,.1,.18,0,.1,-.08,u,"gloss"),n(.03,.03,.44,0,.01,-.1,_,"matte",[0,0,rt/2]),t(.22,.16,.005,0,.24,-.12,"#ece4d0","matte",[-.2,0,0]);for(let b=0;b<3;b++)for(let A=0;A<8;A++)n(.013,.013,.015,-.14+A*.04,.1-b*.012,.05+b*.045,S,"gloss",void 0,7)},telephone:(u=_)=>{t(.2,.08,.2,0,0,0,u,"gloss"),n(.06,.06,.015,0,.08,.02,S,"gloss",[.25,0,0]),t(.24,.04,.05,0,.12,-.06,u,"gloss");for(let b of[-1,1])s(.035,b*.1,.12,-.06,u,"gloss")},computer:(u="#2a2d30")=>{t(.46,.3,.03,0,.13,-.1,u,"gloss"),t(.42,.26,.005,0,.15,-.083,"#8fc6d8","glow"),t(.06,.14,.04,0,0,-.12,u,"gloss"),t(.2,.015,.16,0,0,-.1,u,"gloss"),t(.38,.02,.13,0,0,.12,u,"matte")},radio:(u="#6a3f22")=>{t(.5,.3,.22,0,0,0,u,"gloss"),t(.24,.2,.01,-.1,.05,.112,"#b09a68","fabric"),t(.14,.06,.01,.14,.18,.112,"#ffdf9a","glow");for(let b of[.1,.18])n(.02,.02,.02,b,.07,.115,M,"metal",[rt/2,0,0])},bottles:()=>x(.32,0,0,0),books:()=>{t(.3,.05,.22,0,0,0,"#5a2419","matte"),t(.27,.045,.2,.01,.05,0,"#24402f","matte",[0,.2,0]),t(.28,.04,.2,0,.095,0,"#203d63","matte",[0,-.15,0])},vase:(u="#4d6a78",b="#b5423a")=>{s(.07,0,.08,0,u,"gloss",[1,1.15,1]),n(.045,.04,.08,0,.14,0,u,"gloss");for(let A=0;A<6;A++){let V=A*1.05,Q=A?.08:0;n(.004,.004,.2,Math.cos(V)*Q*.5,.18,Math.sin(V)*Q*.5,"#3f5a30","matte",void 0,5),a(.04,Math.cos(V)*Q,.38+A%2*.04,Math.sin(V)*Q,b,"matte")}},dishes:(u="#d9d4c6")=>{for(let b=0;b<4;b++)n(.11,.08,.015,-.08,b*.017,0,u,"gloss");n(.035,.03,.08,.12,0,.04,u,"gloss"),n(.035,.03,.08,.13,0,-.08,u,"gloss")},mug:(u="#8a4a3a")=>{n(.04,.036,.1,0,0,0,u,"gloss"),r(.028,.008,.045,.05,0,u,"gloss")},jars:(u="#c7a45a")=>{for(let b=0;b<3;b++){let A=-.13+b*.13;n(.045,.045,.11,A,.005,0,[u,"#7f8f6a","#8a4a3a"][b],"matte"),n(.052,.052,.14,A,0,0,"#cfe0e4","glass"),n(.05,.05,.025,A,.14,0,w,"metal")}},cash_register:(u="#6a5a34")=>{t(.42,.12,.4,0,0,0,u,"metal"),t(.38,.16,.2,0,.12,-.08,u,"metal"),t(.3,.08,.06,0,.28,-.1,_,"gloss");for(let b=0;b<3;b++)for(let A=0;A<5;A++)n(.014,.014,.02,-.12+A*.06,.13+b*.03,.13-b*.04,S,"gloss",void 0,7)},tools:()=>{n(.014,.014,.3,-.1,-.13,0,g,"wood",[rt/2,0,.3]),t(.12,.035,.04,-.14,0,-.14,v,"metal",[0,.3,0]),t(.03,.012,.34,.06,0,0,w,"metal",[0,-.2,0]),r(.03,.01,.16,.01,.08,w,"metal",[rt/2,0,0]),t(.02,.012,.2,.16,0,-.05,w,"metal")},globe:(u="#3f6a78")=>{n(.09,.11,.03,0,0,0,g,"wood"),n(.012,.012,.08,0,.03,0,M,"metal"),s(.14,0,.24,0,u,"gloss"),r(.155,.008,0,.24,0,M,"metal",[0,0,.4]);for(let b=0;b<5;b++)s(.05,Math.cos(b*1.3)*.105,.24+Math.sin(b*2)*.06,Math.sin(b*1.3)*.105,"#a8935a","matte",[1,1.2,1])},photo_frame:(u=M,b)=>{t(.24,.28,.02,0,0,0,u,"metal",[-.15,0,0]),l(y(4,b||"#a89a7c"),.19,.23,0,.14,.018,{},-.15)},trophy:(u="#c79a3a")=>{t(.14,.08,.14,0,0,0,p,"wood"),n(.015,.04,.09,0,.08,0,u,"metal"),n(.08,.035,.15,0,.16,0,u,"metal");for(let b of[-1,1])r(.035,.008,b*.08,.24,0,u,"metal")},sewing_machine:(u=_)=>{t(.44,.05,.18,0,0,0,g,"wood"),t(.09,.22,.1,.14,.05,0,u,"gloss"),t(.34,.08,.09,0,.22,0,u,"gloss"),t(.06,.16,.08,-.14,.09,0,u,"gloss"),r(.06,.014,.21,.2,0,w,"metal",[0,rt/2,0])},microscope:(u="#d2d4d0")=>{t(.15,.03,.2,0,0,0,_,"gloss"),t(.04,.26,.05,0,.02,-.07,u,"gloss"),t(.13,.015,.12,0,.12,.02,_,"gloss"),n(.022,.022,.2,0,.17,.02,u,"gloss",[-.25,0,0])},cake:(u="#e8d6c4",b="#b5423a")=>{n(.17,.15,.015,0,.05,0,"#cfd4d3","gloss"),n(.04,.08,.05,0,0,0,"#cfd4d3","gloss"),n(.14,.14,.1,0,.065,0,u,"matte"),n(.09,.09,.08,0,.165,0,u,"matte");for(let A=0;A<7;A++)s(.018,Math.cos(A*.9)*.11,.175,Math.sin(A*.9)*.11,b,"gloss")},rug:(u="#5a2320",b="#c2a36a")=>l(od(u,b,"#223244"),3.2,2.1,0,.012,0,{},-rt/2),body_outline:(u="#f3efe2")=>l(e.outT,1,1.95,0,.022,0,{transparent:!0,depthWrite:!1,color:new Ke(u)},-rt/2),evidence_markers:()=>{for(let[u,b,A]of[[1,-.5,.3],[2,.1,-.3],[3,.55,.25]])t(.18,.22,.012,b,0,A+.035,"#dba528","matte",[-.3,0,0]),t(.18,.22,.012,b,0,A-.035,"#dba528","matte",[.3,0,0]),d([String(u)],.15,.15,b,.11,A+.046,"#dba528","#1b1507","",{}).rotation.x=-.3},puddle:(u="#4a6470")=>l(_t(256,256,b=>{b.fillStyle="#fff",b.beginPath();for(let A=0;A<40;A++){let V=A/40*6.283,Q=92+Math.sin(A*1.7)*14+Math.sin(A*.6)*14;b.lineTo(128+Math.cos(V)*Q,128+Math.sin(V)*Q)}b.fill()}),1,.9,0,.024,0,{transparent:!0,opacity:.55,roughness:.06,depthWrite:!1,color:new Ke(u)},-rt/2),footprints:(u="#2a1e16")=>l(_t(160,512,b=>{b.fillStyle="#fff";for(let A=0;A<6;A++){let V=A%2?108:52,Q=45+A*84;b.beginPath(),b.ellipse(V,Q,15,24,0,0,7),b.fill(),b.beginPath(),b.ellipse(V,Q+36,11,12,0,0,7),b.fill()}}),.7,2.2,0,.023,0,{transparent:!0,opacity:.6,depthWrite:!1,color:new Ke(u)},-rt/2),scattered_papers:()=>{for(let u=0;u<9;u++)t(.21,.003,.3,(Ve()-.5)*1.2,.012+u*.002,(Ve()-.5)*.8,"#ddd3ba","matte",[0,Ve()*6,0])},leaves:(u="#7a4a22")=>{for(let b=0;b<46;b++)t(.07,.004,.045,(Ve()-.5)*2,.01+Ve()*.01,(Ve()-.5)*1.6,u,"matte",[0,Ve()*6,0])},chandelier:(u=M)=>{n(.01,.01,.35,0,-.35,0,u,"metal"),r(.38,.018,0,-.62,0,u,"metal",[rt/2,0,0]),s(.08,0,-.5,0,u,"metal");for(let b=0;b<6;b++){let A=b*rt/3;o(.01,.34,Math.cos(A)*.19,-.56,Math.sin(A)*.19,u,"metal",[0,-A,rt/2-.3]),n(.016,.016,.1,Math.cos(A)*.38,-.6,Math.sin(A)*.38,"#eee4cc","matte"),f(Math.cos(A)*.38,-.49,Math.sin(A)*.38,.7)}},hanging_lamp:(u="#2f3a38")=>{n(.006,.006,.5,0,-.5,0,_,"matte"),n(.04,.24,.2,0,-.7,0,u,"metal",void 0,22),s(.06,0,-.7,0,"#ffe4ae","glow"),h(1.1,0,-.72,0)},ceiling_fan:(u=g)=>{n(.02,.02,.25,0,-.25,0,M,"metal"),n(.1,.1,.1,0,-.35,0,M,"metal")},string_lights:()=>{let u=-2,b=0;for(let A=0;A<=20;A++){let V=-2+A*.2,Q=-.12-.22*Math.sin(A%10/10*rt);A&&o(.004,.2,(V+u)/2,(Q+b)/2,0,_,"matte",[0,0,rt/2+Math.atan2(Q-b,V-u)]),s(.03,V,Q-.04,0,["#ffcf70","#ff7a5a","#8ad0ff","#9ae08a"][A%4],"glow"),u=V,b=Q}}}}var Et=Math.PI,Ed=[{id:"arch",floor:["rough"],ground2:"asphalt",wet:.5,hemi:.7,fill:[[-3.9,2.6,-2.6,"#ffb46a",7],[3.9,2.6,2.4,"#ffb46a",7]],half:4.4,duds:{Graffiti:[-4.35,1.5,.8,.75],"Pigeon nest":[4.2,2.15,-1.2,.4],Puddle:[2.3,.05,1.9,.6]},lamp:[0,4.1,5.2,"#ffb46a",9]},{id:"canal",floor:["rough"],ground2:"gravel",wet:.8,uv:.5,fill:[[3.4,3.9,-3,"#ffd9a0",8]],half:3.9,duds:{"Lock gate":[-1.4,1.5,-4,.9],Ladder:[3.75,1.4,-.8,.6],"Shopping cart":[2.5,.5,2.6,.6]},lamp:[-3.4,4.6,3.5,"#cfe0ff",9]},{id:"cinema",floor:["rough"],ground2:"asphalt",wet:.42,fill:[[3.9,3.2,-2.9,"#ffd9a0",7],[-4.9,2.9,2.6,"#ffd9a0",6]],half:5.4,duds:{Poster:[-3.5,1.6,-3.9,.7],Dumpster:[3.9,.8,-2.7,.9],Shutter:[.3,1.4,-3.95,.8]},lamp:[-1.2,3.7,-3.2,"#ff7a5a",8]},{id:"church",indoor:1,floor:["tile"],tiles:["#cbbd9d","#6e5b47",4,"#3b3129"],uv:.5,hemi:.75,fill:[[3.4,2.4,-3,"#ffb060",7],[0,3.5,2.6,"#ffd9a0",9]],half:4.3,duds:{"Collection box":[-3.75,1.1,-1.4,.45],"Hymn board":[3.98,1.8,-.9,.55],"Umbrella stand":[3.5,.45,1.9,.42]},lamp:[-3.2,1.7,-3.2,"#ffb060",6]},{id:"garden",floor:["rough"],ground2:"grass",wet:.9,hemi:.8,fill:[[-3.7,2.3,-2,"#ffd9a0",6]],half:5.2,duds:{Shed:[-3.7,1.2,-2.6,1],"Bean canes":[3.2,1.1,-2.6,.85],"Watering can":[3.6,.25,1.9,.4]},lamp:[4.9,2.7,4.6,"#ffd9a0",8]},{id:"stairs",indoor:1,floor:["rough"],ground2:"concrete",hemi:.75,fill:[[0,3.9,2.4,"#e8f0dc",11],[2.4,3.9,-2.2,"#e8f0dc",8]],half:3.8,duds:{"Exit sign":[-2.6,2.3,-3.9,.5],Handrail:[1.5,1.25,-2.2,.6],"Fire hose":[3.65,1.25,1.4,.5]},lamp:[-2.6,2.25,-3.5,"#5dff8a",4]},{id:"drain",floor:["rough"],ground2:"concrete",wet:.55,fill:[[-4.2,3.6,2,"#cfe0ff",8]],half:4.8,duds:{"Outfall pipe":[0,1.5,-4,1.1],Grate:[-3.1,.08,-1.6,.6],Fence:[4.7,1.1,.6,.8]},lamp:[4.2,4.2,-3.2,"#cfe0ff",8]},{id:"greenhouse",indoor:1,floor:["tile"],tiles:["#9a7a5e","#8c6d53",4,"#4a3b30"],uv:.6,hemi:.9,fill:[[0,2.7,-2,"#ffd9a0",8]],half:3.9,duds:{"Broken pane":[-3.8,1.8,-.4,.6],"Seed trays":[2.9,.95,-2.5,.7],"Clay pots":[3.2,.45,1.9,.5]},lamp:[0,3.1,6,"#cfe0ff",5]},{id:"shelter",floor:["rough"],ground2:"asphalt",wet:.4,fill:[[-.2,2.25,-2.3,"#e6f0ff",7]],half:5.6,duds:{Timetable:[-2,1.5,-2.72,.5],Bench:[1.35,.5,-2.3,.7],"Litter bin":[3.7,.55,-1.5,.45]},lamp:[4.7,3.1,-3.2,"#ffd9a0",11]},{id:"laundry",indoor:1,floor:["tile"],tiles:["#dcdccf","#8ba39d",4,"#6d716b"],uv:.5,hemi:.95,fill:[[0,2.8,2.5,"#eef4e6",11],[-1,2.8,-1.5,"#eef4e6",9]],half:4.7,duds:{Washer:[-2.6,.75,-3.5,.55],"Trash can":[4,.5,1.6,.42],"Folding table":[-3.6,.95,1.4,.65]},lamp:[3.7,2.3,-3.4,"#ff4a4a",5]},{id:"bridge",floor:["planks"],hemi:.8,fill:[[-2.1,3,6,"#ffd9a0",7]],half:2.35,duds:{Railing:[-2.3,1,.9,.6],"Lamp post":[2.1,1.6,-2.4,.5],Skyline:[0,2,-8,1.4,7]},ground:[[-1.6,2.4],[1.5,2.9],[-1.5,-2.7],[1.5,-.9]],back:-6.5,lamp:[2.1,3,-2.4,"#ffd9a0",11]},{id:"yard",floor:["rough"],ground2:"gravel",wet:.75,uv:.5,fill:[[4,3.6,3,"#ffd9a0",7]],half:5.6,duds:{Container:[-4.1,1.3,-2.6,1],"Container door":[4,1.3,-1.4,.8],Pallet:[3.3,.3,2.6,.6]},lamp:[-.4,4.9,-4,"#cfe0ff",11]}],Ad=[[-2.4,1.6],[2.3,.9],[-2.2,-1.7],[2,-2.1]],Vc=({B:i,C:e,S:t,O:n,K:s,say:r,halo:o,pic:a},c)=>{let l="#17181a",h="#3a3b3d",f="#8d9498",d="#4b3322",m="#6d665e",x="#7c7c76",E="#8a5a48",g=(_,S,C,y,R,F)=>{i(_,S,C,y,R,F,E,"brick")},p=(()=>{let _=77;return()=>(_=_*16807%2147483647)/2147483647})(),v=(_,S,C)=>{for(let y=0;y<C;y++)e(.13,.09,.16,_,y*.09,S,"#9a5636","matte")},w=(_,S,C,y,R)=>{let F=Math.round(_/.16);for(let N=0;N<=F;N++)R?i(.012,S,.012,C,0,y-_/2+N*_/F,f,"metal"):i(.012,S,.012,C-_/2+N*_/F,0,y,f,"metal");for(let N=.1;N<S;N+=.3)R?i(.01,.012,_,C,N,y,f,"metal"):i(_,.012,.01,C,N,y,f,"metal")},M=_=>{i(.92,1.15,.8,_,0,-3.9,"#cfcabd","gloss"),i(.9,.16,.02,_,.97,-3.49,"#4c5258","matte"),n(.27,.04,_,.55,-3.49,f,"metal"),e(.25,.25,.02,_,.54,-3.5,"#101a22","gloss",[Et/2,0,0],24);for(let S of[-.3,-.18])e(.03,.03,.03,_+S,1.03,-3.48,"#e8e4d8","gloss",[Et/2,0,0]);i(.22,.06,.02,_+.25,1.01,-3.48,"#c23b2c","gloss")};return{set_arch:()=>{for(let _ of[-1,1])g(1.6,3,15,_*5.3,0,-.5),i(.25,.22,15,_*4.5,1.72,-.5,m,"stone");for(let _=0;_<=14;_++){let S=Et*_/14;i(1.25,.7,15,Math.cos(S)*4.85,2.75+Math.sin(S)*2.3,-.5,_%2?E:"#55443d","brick",[0,0,S+Et/2])}for(let _ of[7.05,-8.05])g(4,3.4,.5,-6.6,3,_),g(4,3.4,.5,6.6,3,_),g(13,1.2,.5,0,5.35,_);i(17,.5,4,0,6.4,-.5,x,"stone");for(let _ of[-1.2,.2])i(17,.12,.1,0,6.9,_,f,"metal");w(9,2.6,0,-5);for(let _=0;_<26;_++)e(.012,.012,.22,4.05+p()*.4-.1,1.95,-1.2+(p()-.5)*.45,"#8a7448","matte",[p()*3,p()*3,1.3],5);for(let[_,S]of[[-3.7,-3.6],[3.6,-3.7],[3.8,4]])i(.5,.35,.4,_,0,S,"#8a7350","matte",[0,p(),0]);i(1.4,.14,.8,-3.4,0,-3.1,"#4c5563","fabric",[0,.2,0]),a(c.text(["KROWN"],512,220,"rgba(0,0,0,0)","#b04a92",'700 170px "Permanent Marker", cursive'),.01,.01,0,-5,0)},graffiti:()=>{r(["KROWN"],1.7,.8,0,0,0,"#5d4840","#c45aa4",'"Permanent Marker", cursive')},set_canal:()=>{for(let _ of[-1,1]){i(1.4,5,13,_*4.65,0,0,"#7a817d","block");for(let S=.6;S<5;S+=.62)i(.05,.03,13,_*3.95,S,0,"#3d4341","matte");i(.06,1.3,13,_*3.94,0,0,"#34402f","matte"),i(1.6,.16,13,_*4.6,5,0,m,"stone")}for(let _ of[-1,1]){i(4,4.4,.35,_*1.95,0,-4.35,d,"wood",[0,_*.1,0]);for(let S=.3;S<4.4;S+=.85)i(3.8,.2,.12,_*1.95,S,-4.1,"#34241a","wood",[0,_*.1,0]);i(.14,4.4,.14,_*.12,0,-3.95,h,"metal")}n(.16,.025,-1.4,1.5,-3.9,"#6b4a34","metal"),n(.16,.025,-1.22,1.36,-3.88,"#6b4a34","metal",[0,.9,0]),n(.16,.025,-1.05,1.24,-3.9,"#6b4a34","metal");for(let _ of[-1.05,-.55])e(.025,.025,5,3.85,0,_,h,"metal");for(let _=.3;_<5;_+=.32)e(.018,.018,.5,3.85,_-.25,-.8,h,"metal",[Et/2,0,0]);for(let _=0;_<24;_++){let S=(p()-.5)*7.2,C=(p()-.5)*9;(Math.abs(S)>1.4||Math.abs(C)>1.3)&&t(.05+p()*.1,S,.02,C,"#4a4a44","stone",[1.3,.6,1])}for(let _=0;_<5;_++)e(.035,.035,.2,2-_*.9,0,3.6-_*1.5,"#3f6b4a","gloss",[Et/2,_,0])},cart:()=>{for(let _=0;_<9;_++){let S=-.4+_*.1;i(.008,.45,.008,-.27,.5,S,f,"metal"),i(.008,.45,.008,.27,.5,S,f,"metal"),i(.54,.008,.008,0,.5,S,f,"metal")}for(let _ of[.5,.65,.8,.95]){for(let S of[-1,1])i(.01,.01,.85,S*.27,_,0,f,"metal");for(let S of[-1,1])i(.54,.01,.01,0,_,S*.42,f,"metal")}for(let _ of[-1,1]){e(.012,.012,.9,_*.26,.15,.35,f,"metal",[.35,0,0]),e(.012,.012,.5,_*.26,.12,-.35,f,"metal");for(let S of[-.38,.4])e(.06,.06,.03,_*.26,.05,S,l,"matte",[0,0,Et/2])}i(.56,.04,.04,0,1.02,.5,"#a32a22","gloss")},set_cinema:()=>{g(14,6.5,.5,0,0,-4.35);for(let _ of[-1,1])g(.5,6.5,11,_*6.05,0,.8);i(4.4,2.9,.1,.3,0,-4.05,"#4b4d50","metal");for(let _=0;_<19;_++)i(4.3,.11,.05,.3,.05+_*.148,-3.98,_%2?"#64676a":"#56595c","metal");i(.18,.1,.08,.3,.12,-3.93,"#c9a23c","metal"),i(6.4,.9,1.5,.3,3.3,-3.4,"#5a1d22","gloss"),r(["CLOSED FOR GOOD","THANK YOU"],5.8,.72,.3,3.76,-2.63,"#e6dcc0","#1c1512",'"Special Elite", serif',{emissive:6969914,emissiveIntensity:.35});for(let _=0;_<22;_++)t(.045,-2.75+_*.29,3.28,-2.66,_%5===1?"#ffcf7a":"#5a5040",_%5===1?"glow":"gloss");i(1.25,1.75,.06,-3.5,.75,-4.06,"#8a6a2c","metal"),r(["THE LAST","WITNESS","plus: NIGHT TRAIN"],1.08,1.55,-3.5,1.63,-4.02,"#5d2a22","#e6c77a",'"Permanent Marker", cursive');for(let[_,S,C]of[[4.9,.4,"#8a7350"],[-5.1,-2.9,"#7a6748"],[-5,2.8,"#8a7350"]])i(.6,.45,.5,_,0,S,C,"matte",[0,p(),0]),i(.42,.3,.4,_+.1,.45,S,C,"matte",[0,p(),0]);for(let _=0;_<8;_++)e(.05,.038,.1,3+p()*2,0,-1.8+p()*1.2,"#d8cfbd","matte",[1.4,p()*6,0]);e(.07,.07,6.4,-5.65,0,-3.95,h,"metal")},set_church:()=>{i(9.6,4.3,.5,0,0,-4.45,m,"block");for(let _ of[-1,1])i(.5,4.3,12,_*4.6,0,1.2,m,"block");for(let _ of[-1,1])i(3.2,4.3,.5,_*3.2,0,7,m,"block");i(9.6,1.6,.5,0,2.8,7,m,"block"),i(9.6,.3,12,0,4.3,1.2,"#3b2a1e","wood");for(let _=0;_<5;_++)i(9.2,.28,.22,0,4.04,-3.4+_*2.2,"#2f2016","wood");for(let _ of[-1,1]){i(1.25,3,.12,_*.64,0,-4.14,"#3b2414","wood");for(let S of[.5,1.5,2.45])i(1.05,.07,.03,_*.64,S,-4.06,h,"metal");n(.09,.014,_*.16,1.35,-4.03,h,"metal")}i(2.9,.25,.3,0,3,-4.1,m,"stone");for(let[_,S,C]of[[-1,"#2a4a8c","#8c2a34"],[1,"#2f6b4c","#b0862c"]])for(let y=0;y<3;y++)for(let R=0;R<5;R++)i(.03,.34,.24,_*4.33,1.75+R*.36,2.9+y*.26,(y+R)%2?S:C,"gloss");i(.36,.5,.3,-4.1,.86,-1.4,"#5a3b22","wood"),i(.16,.015,.05,-3.95,1.365,-1.4,l,"matte"),i(.1,.86,.1,-4.1,0,-1.4,"#4a301c","wood"),r(["FOR THE POOR"],.32,.1,-4.1,1.12,-1.245,"#d8cba6","#2a1d12"),e(.2,.17,.55,3.5,0,1.9,"#8a6a32","metal");for(let[_,S]of[[.1,"#1b1d22"],[-.13,"#3a2030"]])s(.035,.62,3.5+_*.6,.62,1.9,S,"fabric",[0,0,_]),n(.05,.01,3.5+_*1.2,1.06,1.9,d,"wood",[0,0,0],Et);i(1.7,.06,.4,-3.55,.44,1.1,"#4a301c","wood",[0,Et/2,0]);for(let _ of[.45,1.75])i(.35,.44,.07,-3.55,0,_,"#4a301c","wood");e(.33,.2,.22,2.3,.82,-3.5,m,"stone",void 0,20),e(.1,.16,.82,2.3,0,-3.5,m,"stone"),e(.28,.28,.01,2.3,1.03,-3.5,"#3f5b66","gloss")},hymns:()=>{i(.75,1.15,.06,0,-.57,0,"#3b2414","wood");for(let[_,S]of["HYMNS","214","87","340"].entries())r([S],.56,.2,0,.38-_*.25,.036,_?"#efe6d2":"#3b2414",_?"#241a12":"#d9b76a")},set_garden:()=>{i(2.5,2.1,2,-4,0,-3.4,"#4d3a28","wood");for(let _=0;_<9;_++)i(.02,2.05,.02,-5.15+_*.29,0,-2.39,"#2f2418","matte");for(let _ of[-1,1])i(1.55,.08,2.3,-4+_*.66,2.35,-3.4,"#2c2a28","matte",[0,0,_*-.5]);i(.85,1.8,.05,-3.7,0,-2.37,"#5d4630","wood"),t(.03,-3.4,.95,-2.33,f,"metal"),i(.5,.4,.03,-4.75,1.15,-2.38,"#1b2a33","gloss");for(let _ of[-2.2,-3])for(let S=0;S<6;S++){let C=2.1+S*.42;e(.013,.013,2.2,C,0,_,"#a58a52","wood",[_<-2.5?.33:-.33,0,0],6);for(let y=0;y<5;y++)t(.09,C+(p()-.5)*.15,.3+y*.33,_+(_<-2.5?1:-1)*(.05+y*.07),"#2f5a2c","matte",[1,.6,1])}e(.013,.013,2.6,3.15,.62,-2.6,"#a58a52","wood",[0,0,Et/2],6);for(let[_,S]of[[-4,1],[-4,2.6],[4.3,.2]]){i(1.7,.16,1,_,0,S,"#2f2117","stone");for(let C of[-1,1])i(1.75,.2,.05,_,0,S+C*.52,"#5d4630","wood");for(let C=0;C<6;C++)t(.15,_-.65+C*.26,.24,S-.2+C%2*.4,C%3?"#3d6b38":"#5a7a4a","matte",[1,.75,1])}e(.14,.16,.28,3.6,0,1.9,"#5f7a6c","metal"),e(.025,.035,.4,3.35,.12,1.9,"#5f7a6c","metal",[0,0,.85]),e(.06,.03,.05,3.18,.4,1.9,"#5f7a6c","metal",[0,0,.85]),n(.13,.014,3.66,.32,1.9,"#5f7a6c","metal",[0,0,0],Et);for(let _=0;_<30;_++){let S=_%2?1:-1,C=-4.8+_*.4;i(.1,1.1+p()*.1,.03,S*5.75,0,C,"#54432f","wood",[0,Et/2,0])}for(let _=0;_<40;_++)i(.24,1.15+p()*.1,.03,-5.6+_*.29,0,-4.9,"#54432f","wood");i(1.1,.02,11,0,.005,1,"#5a4a38","stone"),e(.05,.05,1.5,1.5,0,-4.1,"#6b5236","wood"),e(.035,.035,1.1,1.5,.6,-4.1,"#6b5236","wood",[0,0,Et/2]),t(.15,1.5,1.6,-4.1,"#b59a68","fabric"),e(.12,.3,.7,1.5,.75,-4.1,"#3f4a5a","fabric"),e(.24,.24,.02,1.5,1.7,-4.1,"#4a3a26","matte"),e(.1,.13,.14,1.5,1.71,-4.1,"#4a3a26","matte")},set_stairs:()=>{i(8.6,5.5,.3,0,0,-4.35,x,"stone");for(let _ of[-1,1])i(.3,5.5,12,_*4.1,0,1.2,x,"stone");for(let _ of[-1,1])i(2.9,5.5,.3,_*2.8,0,7,x,"stone");i(8.6,.25,12,0,4.4,1.2,"#6e6e69","stone");for(let _ of[-1,1])i(.02,.9,12,_*3.94,.1,1.2,"#8a7a2c","matte");for(let _=0;_<9;_++)i(.34,.19*(_+1),1.7,1.05+_*.32,0,-3.3,"#8b8b86","stone");for(let _=0;_<5;_++)e(.02,.02,.95,1.05+_*.64,.19+_*.38,-2.5,"#b98a22","metal");e(.028,.028,3.4,2.35,.62,-2.5,"#d2a21f","metal",[0,0,-1.036]),i(1,2.1,.06,-2.6,0,-4.17,"#6b2a22","metal"),i(.6,.06,.06,-2.6,1,-4.11,f,"metal"),r(["EXIT"],.62,.26,-2.6,2.4,-4.14,"#0c3a1c","#7dff9a","",{emissive:3866490,emissiveIntensity:.9}),r(["LEVEL 2"],1.3,.42,-.55,1.9,-4.19,"#7c7c76","#1f3d57");for(let[_,S]of[[-3.5,3],[-3.4,-3.4]])e(.17,.14,.4,_,0,S,"#5a5f60","metal");e(.045,.045,4.3,-3.85,0,-4.05,"#7a2a22","metal"),e(.045,.045,4.3,-3.7,0,-4.05,"#8a8f8f","metal")},hose:()=>{i(.8,.85,.16,0,-.42,0,"#a3201c","gloss"),i(.68,.72,.02,0,-.36,.08,"#2a2f33","gloss"),n(.22,.05,0,0,.1,"#d8cdb0","fabric"),n(.13,.05,0,0,.1,"#d8cdb0","fabric"),e(.05,.05,.06,0,-.03,.1,"#c9a23c","metal",[Et/2,0,0])},set_drain:()=>{i(14,5,.8,0,0,-4.8,x,"block");for(let _=.9;_<5;_+=.95)i(14,.04,.04,0,_,-4.38,"#5a5c57","matte");n(1.15,.16,0,1.5,-4.38,"#8b8e88","stone"),e(1.1,1.1,.05,0,1.475,-4.38,"#050606","matte",[Et/2,0,0],30);for(let _=-2;_<=2;_++)e(.025,.025,2.05-Math.abs(_)*.17,_*.42,.48+Math.abs(_)*.08,-4.3,"#5a4030","metal");for(let _ of[-1,1])i(.1,2.6,9,_*5.4,-.5,1,"#565a50","stone",[0,0,_*-.75]);i(1.1,.015,11,0,.004,1,"#1d2b30","gloss");for(let _=0;_<9;_++)t(.06+p()*.07,-.5+p(),.01,-3.4+_*1.05,"#4a4c46","stone",[1.5,.5,1]);i(1.1,.03,1.1,-3.1,0,-1.6,"#101112","matte");for(let _=0;_<8;_++)i(.05,.05,1.1,-3.6+_*.143,.01,-1.6,h,"metal");for(let _ of[-1,1])i(1.2,.06,.06,-3.1,.01,-1.6+_*.56,h,"metal");for(let _=0;_<16;_++)i(.09,.005,.06,-3.6+p()*1,.06,-2.1+p()*1,["#6a4a22","#7a5a2a","#4a3a1c"][_%3],"matte",[0,p()*6,0]);w(9,2.3,4.75,1,1);for(let _=0;_<4;_++)e(.035,.035,2.4,4.75,0,-3.2+_*2.9,f,"metal");e(.28,.28,.1,3.7,0,3.4,"#1a1a1a","matte"),n(.24,.09,3.7,.1,3.4,"#1c1c1c","matte",[Et/2,0,0])},set_greenhouse:()=>{let _="#7a8a80";for(let S of[-1,1]){i(.12,.7,11.5,S*4.05,0,1.2,E,"brick"),i(.03,1.75,11.5,S*4.05,.7,1.2,"#9fc0b0","glass");for(let C=0;C<9;C++)i(.07,2.45,.07,S*4.05,0,-4.4+C*1.4,_,"metal");for(let C of[.7,1.55,2.42])i(.08,.06,11.5,S*4.05,C,1.2,_,"metal")}for(let S of[-1,1]){i(4.4,.025,11.5,S*2.03,2.95,1.2,"#9fc0b0","glass",[0,0,S*-.27]);for(let C=0;C<9;C++)i(4.25,.06,.06,S*2.03,2.95,-4.4+C*1.4,_,"metal",[0,0,S*-.27])}i(.1,.1,11.5,0,3.5,1.2,_,"metal"),i(8.1,.7,.12,0,0,-4.5,E,"brick"),i(8.1,1.75,.03,0,.7,-4.5,"#9fc0b0","glass");for(let S=0;S<7;S++)i(.07,2.5,.07,-4.05+S*1.35,0,-4.5,_,"metal");i(8.1,.06,.08,0,1.55,-4.5,_,"metal"),i(3.4,.06,.85,2.1,.85,-3.3,"#6b5236","wood"),i(.85,.06,2.4,3.45,.85,-2,"#6b5236","wood");for(let[S,C]of[[.5,-3.6],[.5,-3],[3.1,-.9],[3.8,-.9],[3.7,-3.6]])i(.07,.85,.07,S,0,C,"#54402a","wood");for(let S=0;S<4;S++){i(.6,.07,.4,.85+S*.75,.91,-3.3,l,"matte");for(let C=0;C<6;C++)e(.004,.006,.12,.65+S*.75+C*.08,.97,-3.35+C%2*.1,"#8a7a4a","matte",[p()*.8-.4,0,p()*.8-.4],5)}for(let[S,C,y]of[[3,1.7,5],[3.4,1.8,6],[3.2,2.15,3],[3.55,2.3,4]])v(S,C,y);i(.03,.5,.4,-4.05,1.5,-.4,"#0b0f0d","matte");for(let S=0;S<9;S++)i(.1,.01,.07,-3.75+p()*.4,.005,-.7+p()*.7,"#bcd8cc","gloss",[0,p()*6,0]);for(let S=0;S<6;S++){let C=-3.6+S*1.7,y=-3.55;if(S!==2){e(.2,.15,.3,y,0,C,"#8a4a2c","matte");for(let R=0;R<7;R++)s(.018,.5+p()*.4,y+(p()-.5)*.3,.65,C+(p()-.5)*.3,R%2?"#3d5230":"#5a5a34","matte",[(p()-.5)*.8,0,(p()-.5)*.8])}}},set_shelter:()=>{i(5,.12,1.7,-.2,2.4,-2.35,"#454a4e","metal");for(let _ of[-2.6,2.2])for(let S of[-3.1,-1.65])e(.05,.05,2.4,_,0,S,"#555b60","metal");i(4.7,1.8,.03,-.2,.4,-3.12,"#9ab4c4","glass");for(let _ of[-1,.6])e(.03,.03,2.4,_,0,-3.12,"#555b60","metal");i(.03,1.8,1.4,-2.6,.4,-2.4,"#9ab4c4","glass"),i(.85,1.15,.06,-2,.92,-2.9,"#2c4a6b","gloss"),r(["NIGHT BUS","10:20  10:50","11:20  11:40","no service after"],.75,1.02,-2,1.5,-2.86,"#e6e0cc","#1b2430"),i(2,.07,.45,1.1,.44,-2.4,d,"wood");for(let _ of[.3,1.9])i(.07,.44,.4,_,0,-2.4,h,"metal");i(1.1,.3,.05,-.2,2.45,-1.47,"#1f3d57","gloss"),r(["BUS STOP"],1,.24,-.2,2.6,-1.44,"#1f3d57","#efe7da"),e(.24,.2,.85,3.7,0,-1.5,"#37503f","metal"),n(.24,.03,3.7,.86,-1.5,"#2c4033","metal",[Et/2,0,0]);for(let _=0;_<6;_++)i(.12,.02,.09,3.4+p()*.7,.01,-1.2+p()*.6,["#d8cfbd","#b5402c","#c9a23c"][_%3],"matte",[0,p()*6,0]);i(.3,.02,.4,3.65,.88,-1.5,"#e0dac8","matte",[.5,.3,.1]),i(13,.16,.3,0,0,4,x,"stone"),i(13,.005,.12,0,.002,6.6,"#cfc7a8","matte"),g(15,5,.5,0,0,-5.4);for(let _=0;_<5;_++)i(1,1.3,.06,-5.4+_*2.7,2.6,-5.12,_===3?"#e8b868":"#10151b",_===3?"glow":"gloss"),i(1.15,.1,.16,-5.4+_*2.7,2.5,-5.08,m,"stone")},set_laundry:()=>{i(10.2,3.2,.3,0,0,-4.45,"#8f897c","stone");for(let _ of[-1,1])i(.3,3.2,12,_*5.1,0,1.2,"#8f897c","stone");i(10.2,.2,12,0,3.1,1.2,"#7d786c","matte");for(let _ of[-1,1])i(3.6,3.2,.1,_*3.3,0,7,"#2c3136","gloss");for(let _=0;_<6;_++)M(-3.55+_*.98+(_>1,0));r(["CLOSED"],.9,.34,3.7,2.3,-4.28,"#1a0c0c","#ff5a5a","",{emissive:16724016,emissiveIntensity:.7}),r(["WASH 75c   DRY 25c","NO DYEING"],2.4,.5,-.9,2.25,-4.28,"#d8cda8","#7a2a22"),i(.85,.05,2,-3.7,.85,1.4,"#b9ad94","wood");for(let _ of[.5,2.3])for(let S of[-4,-3.4])i(.05,.85,.05,S,0,_,f,"metal");s(.035,.16,-3.65,.93,1.3,"#b5484a","fabric",[Et/2,.5,0]),s(.035,.16,-3.55,.93,1.5,"#b5484a","fabric",[Et/2,1.2,0]),e(.27,.23,.8,4,0,1.6,"#4b5a4f","metal"),n(.27,.02,4,.8,1.6,"#3a463e","metal",[Et/2,0,0]);for(let _=0;_<5;_++)t(.1,3.9+p()*.25,.78,1.5+p()*.25,_%2?"#e0dccf":"#a9c0c9","matte",[1,.5,1]);for(let _=0;_<4;_++)i(.5,.05,.48,4.6,.44,-2.4+_*.6,"#b0532c","gloss"),i(.05,.5,.48,4.85,.46,-2.4+_*.6,"#b0532c","gloss");i(.06,.44,2.2,4.6,0,-1.5,f,"metal");for(let _ of[-1.5,2.5])i(2.6,.05,.14,0,3.02,_,"#cfd2cc","matte")},set_bridge:()=>{for(let _ of[-1,1]){for(let S of[.35,.72,1.08])i(.07,.07,22,_*2.45,S,0,"#54606a","metal");for(let S=0;S<23;S++)i(.06,1.12,.06,_*2.45,0,-11+S,"#54606a","metal");i(.3,.5,22,_*2.6,-.55,0,"#3f4850","metal");for(let S=0;S<11;S++)i(.08,2.4,.08,_*2.55,.1,-10+S*2,"#3f4850","metal",[S%2?.75:-.75,0,0]);i(.16,.16,22,_*2.55,2.1,0,"#3f4850","metal")}r(["LOST CAT","answers to","BISCUIT"],.28,.36,2.1,1.55,-2.31,"#e9e2cc","#2a2018")},set_yard:()=>{let _=(S,C,y,R,F,N=0)=>{let J=Math.cos(y),ee=Math.sin(y),j=(L,z,u,b,A,V,Q,ce)=>i(L,z,u,S+b*J+V*ee,N+A,C-b*ee+V*J,Q,ce,[0,y,0]);j(5.6,2.5,2.3,0,.05,0,R,"metal");for(let L=0;L<19;L++)for(let z of[-1,1])j(.12,2.3,.06,-2.6+L*.29,.15,z*1.17,R,"metal");for(let L of[-1,1])for(let z of[-1,1])j(.14,2.6,.14,L*2.75,0,z*1.12,l,"metal");j(.05,2.3,1.1,2.83,.12,.56,R,"metal"),j(.05,2.3,1.1,2.83,.12,-.56,R,"metal");for(let L of[-.8,-.3,.3,.8])j(.05,2.4,.04,2.88,.08,L,f,"metal")};_(-4.4,-3.6,.12,"#7a3322"),_(-4.7,-3.7,.05,"#2f5468","",2.6),_(5.5,-2.9,-Et/2+.1,"#86722e"),_(8.9,2,Et/2,"#3d5a45");for(let S of[4.1,5.5])i(16,.1,.09,0,.02,S,"#7d746a","metal");for(let S=0;S<20;S++)i(.24,.04,2.2,-7.6+S*.8,0,4.8,"#3a2c20","wood");for(let S=0;S<2;S++){for(let C=0;C<5;C++)i(1.2,.03,.17,3.3,.13+S*.17,2.2+C*.2,"#8a6c44","wood");for(let C of[2.8,3.3,3.8])i(.1,.12,1,C,S*.17,2.6,"#7a5e3a","wood")}s(.045,.12,3.4,.36,2.5,"#9a8a52","fabric",[Et/2,.6,0]);for(let S of[-.4])e(.1,.14,5,S,0,-5,h,"metal"),i(1.2,.12,.4,S,4.95,-4.8,h,"metal"),i(1,.05,.3,S,4.92,-4.75,"#dce8ff","glow"),o(2.4,S,4.9,-4.6,"#bcd0ff");for(let[S,C]of[[1.4,-4.6],[2.1,-4.4]])e(.3,.3,.88,S,0,C,"#34566b","metal"),n(.3,.02,S,.3,C,"#2a4555","metal",[Et/2,0,0]),n(.3,.02,S,.6,C,"#2a4555","metal",[Et/2,0,0])},streetlamp:()=>{e(.05,.08,3.1,0,0,0,"#2b3034","metal"),e(.16,.1,.3,0,3,0,"#ffe2ab","glow",void 0,8),e(.02,.22,.12,0,3.3,0,"#2b3034","metal",void 0,8),o(2,0,3.15,0)},body_bag:()=>{for(let _ of[-1,1])for(let S of[-1,1])e(.015,.015,.62,_*.28,.08,S*.75,f,"metal"),e(.05,.05,.03,_*.28,.035,S*.75,l,"matte",[0,0,Et/2]);i(.7,.04,1.9,0,.68,0,f,"metal"),i(.64,.06,1.8,0,.72,0,"#1d2126","fabric")},nothing:()=>{},dumpster:()=>{i(2.05,.95,.85,0,.12,0,"#2f5a45","metal"),i(2.12,.07,.92,0,1.02,0,"#25493a","metal"),i(1,.05,.95,-.53,1.09,0,"#1b1c1d","matte",[.05,0,0]),i(1,.05,.95,.53,1.12,-.12,"#1b1c1d","matte",[-.28,0,0]);for(let _=0;_<5;_++)i(.06,.8,.04,-.85+_*.425,.18,.44,"#25493a","metal");for(let _ of[-.85,.85])for(let S of[-.3,.3])e(.07,.07,.05,_,.02,S,l,"matte",[0,0,Et/2]);t(.2,.4,1.1,.1,"#23262a","gloss",[1.3,.8,1])},podium_mic:()=>{i(.6,1.05,.45,0,0,0,d,"wood"),i(.7,.05,.55,0,1.05,0,d,"wood",[.12,0,0]),s(.02,.12,.1,1.25,0,l,"gloss"),s(.02,.12,-.1,1.25,0,l,"gloss")},folder:()=>{i(.34,.02,.26,0,0,0,"#c8a86b","matte"),i(.31,.012,.23,.01,.02,0,"#efe7d6","matte",[0,.06,0]),i(.34,.006,.26,0,.034,0,"#c8a86b","matte",[0,.03,0]),i(.12,.002,.05,0,.041,0,"#8f0d17","matte")},mailtray:()=>{i(.36,.02,.28,0,0,0,"#5a4028","wood");for(let _ of[-1,1])i(.02,.09,.28,_*.17,0,0,"#5a4028","wood");i(.36,.09,.02,0,0,-.13,"#5a4028","wood")}}};var Hc=Math.PI,C_=new Ht(1,1,1),N0=new Yt(1,18,13),ta=(i=0,e=0,t=0)=>new B(i,e,t),Cd={},I_=(i,e={})=>Cd[i+JSON.stringify(e)]||=new Ct({color:i,roughness:.75,...e}),F0=i=>Object.values(Cd).includes(i),O0=i=>i===C_||i===N0,na=i=>{let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0},Id=.87,L0=Id+.734,ea=.279,U0=.216,Rd=ta(0,-1,0);function P_(i,e,t,n=ta(e*.8,-.4,-.45)){let s=t.clone().sub(i.position),r=Math.min(s.length(),ea+U0-.004);s.normalize();let o=(ea*ea-U0*U0+r*r)/(2*r),a=Math.sqrt(Math.max(0,ea*ea-o*o));n.addScaledVector(s,-n.dot(s)).normalize();let c=ta().addScaledVector(s,o).addScaledVector(n,a);i.quaternion.setFromUnitVectors(Rd,c.clone().normalize()),i.fore.quaternion.copy(i.quaternion).invert().multiply(new Lt().setFromUnitVectors(Rd,s.multiplyScalar(r).sub(c).normalize()))}var D_={clasp:[[-.045,.045,.185,.5],[.045,.035,.2,.5]],back:[[-.06,.06,-.17,.3],[.06,.05,-.185,.3]],pray:[[-.035,.15,.175,.9],[.035,.15,.175,.9]],lie:[[-.275,-.02,-.085,.2],[.275,-.02,-.085,.2]]};function ia(i={}){let{coat:e="#46515c",pants:t="#2b2f36",skin:n="#d9a87e",hair:s="#3a281c",g:r="m",age:o=34,long:a,cap:c,lie:l,badge:h,pray:f,bare:d,palms:m,arms:x,worried:E,glasses:g,h:p=5}=i,v=r==="f",w=Md({age:o,identity:p*7919+13>>>0,coat:e,skin:n,hair:s,pants:t,shoes:d?"#5b5f66":["#1c1a19","#3a261a","#26211f"][p%3],shirt:["#e7e2d6","#9fb2c4","#cfc9bb","#c9a9a0"][p%4],tie:!v&&!l&&(i.tie||p%3===1&&o>24)?["#6a2a26","#2f3f5a","#4a4a2c"][p%3]:null,pose:l?"lie":"stand",long:v,robe:a&&!l?"coat":!1,glasses:g}),M=new yt,_=new yt,S=l?f?"pray":"lie":x;w.g.position.y=Id,_.add(w.g),w.head.rotation.set(0,0,0),l&&w.legs.forEach((A,V)=>{A.rotation.set(0,(V?1:-1)*.38,(V?1:-1)*.07),A.shin.rotation.set(0,0,0)}),S&&w.arms.forEach((A,V)=>{let[Q,ce,xe,Pe]=D_[S][V],He=V?1:-1;A.rotation.set(0,0,0),P_(A,He,ta(Q,ce,xe),l?ta(He,-.2,0):void 0),A.fore.children.find(ue=>ue.isGroup).rotation.y=He*Pe+(m?Hc:0)});let C=(A,V,Q,ce,xe,Pe,He)=>{let ue=new Je(V,I_(Q));ue.position.set(ce,xe,Pe),He&&ue.scale.set(...He),A.add(ue)};c&&(C(w.head,new jt(.128,.112,.062,28),c,0,.118,-.012),C(w.head,new jt(.112,.112,.012,28,1,!1,-Hc/2,Hc),"#11151c",0,.088,.035),C(w.head,N0,"#d9b24a",0,.118,.112,[.017,.02,.008])),h&&(C(w.torso,N0,"#d9b24a",.085,.4,.13,[.024,.03,.008]),C(w.torso,new Un(.172,.02,8,30),"#14161a",0,.03,0),w.torso.children.at(-1).rotation.x=Hc/2,w.torso.children.at(-1).scale.set(1.1,.74,1)),_.updateMatrixWorld(!0);let y=w.head.children.find(A=>A.userData.localMap),R=new Ke,F=new Ct({vertexColors:!0,roughness:.8,side:vt}),N=F.clone();N.roughness=.66;let J=(A,V,Q)=>{let ce=A.map(Pe=>{let He=(Pe.geometry.index?Pe.geometry.toNonIndexed():Pe.geometry.clone()).applyMatrix4(V.clone().multiply(Pe.matrixWorld)),ue=He.attributes.position.count,Ee=new Float32Array(ue*3);R.copy(Pe.material.color);for(let Ae=0;Ae<ue;Ae++)Ee.set([R.r,R.g,R.b],Ae*3);return He.setAttribute("color",new It(Ee,3)),He.deleteAttribute("uv"),O0(Pe.geometry)||Pe.geometry.dispose(),F0(Pe.material)||Pe.material.dispose(),He}),xe=new Je(Ri(ce),Q);return ce.forEach(Pe=>Pe.dispose()),xe.castShadow=xe.receiveShadow=!0,xe},ee=[],j=[];_.traverse(A=>{if(!A.isMesh||A===y)return;let V=A;for(;V&&V!==w.head;)V=V.parent;(V?ee:j).push(A)});let L=new yt;L.position.set(0,L0,.012);let z=new it().makeTranslation(0,-L0,-.012);L.add(J(ee,z,N)),y.geometry.applyMatrix4(z.multiply(y.matrixWorld)),y.position.set(0,0,0),y.rotation.set(0,0,0),y.scale.set(1,1,1),y.castShadow=!0,L.add(y);let u=J(j,new it,F);M.add(u,L),M.scale.setScalar((v?.965:1)*1.025);let b=M.userData={head:L,trunk:u,h:L0+.13,ph:p%60/10,paint:[F,N,y.material],nerve:E?34:6+p%9,look:[0,0]};return b.face=(A,V={})=>w.animate(V.stress??b.nerve,A,p%5,null,{talk:!1,gx:0,gy:0,smile:0,brow:E?.7:0,lid:0,...V}),l||b.face(p),M}function Gc(i){i.traverse(e=>{e.geometry&&!O0(e.geometry)&&e.geometry.dispose(),e.shadow?.dispose();for(let t of[].concat(e.material||[]))!F0(t)&&!t.uvs&&(t.map&&!Td(t.map)&&t.map.dispose(),t.dispose())}),i.clear()}var k0=null;function Wc(i,e,t){if(!k0){let n=new kn;Sd(i,n,t),k0=n.environment}e.environment=k0,e.environmentIntensity=t}var L_={black:"#17130f","dark brown":"#3b2416","light brown":"#8a5a33",blond:"#d3b25c",red:"#a3391c",gray:"#8d8d8d",white:"#e4e2da"},U_=new Set("Alma Carla Edith Greta Imogen Kendra Marta Opal Rhea Tessa Vera Xenia Zelda Bianca Dalia Freya Hattie Joan Lena Nadia Petra Sonja Una Willa".split(" ")),N_=["#d9b492","#c99a74","#8d5a3b","#d6ab8c","#a9744e","#6b4530"],F_=["#46515c","#5a4636","#3d4a3c","#5c2f33","#2f3b52","#6b6250","#4b3a52","#38424a"],O_=["#2b2f36","#3b3228","#22262b","#40434a"],sa=(i,e)=>({g:U_.has(i.name.split(" ")[0])||/^w\d/.test(i.name)&&e%2?"f":"m",age:i.age,hair:L_[i.hair]||"#3b2416",skin:N_[(e>>>3)%6],coat:F_[(e>>>6)%8],pants:O_[(e>>>9)%4],long:(e>>>11)%3===0,h:(e>>>13)%60});var En=Math.PI,dt=5.6,nn=-3.6,At=4.2,cn=3.15,ra=-6,B0=.88,fi=.16,Ci=i=>(i-5.5)*B0,k_={short:.885,average:.965,tall:1.06},B_={slight:.86,medium:1,heavyset:1.24};function Pd(i,e){let t=i.C,n=new kn,s=Rc(n,{docs:[],suspects:[],title:""}),{M:r,S:o,std:a,box:c}=s,l=zc(s,n,Vc),h=l.G,f={x:0,z:0,ry:0},d=(q,k,ne,G=0,re={})=>l.draw({type:q,x:k,z:ne,ry:G,y:0,...re},f),m=new yt,x=new kc(m);n.add(m),n.background=new Ke(724499),Wc(e,n,.24);let E=At-nn,g=(nn+At)/2;r.lino=a({map:Qi("#a39b88","#55554f",4,"#3a3833"),roughness:.34}),r.lino.bumpMap=r.lino.map,r.lino.bumpScale=.4,c("lino",dt*2,.1,E,0,-.05,g,0,{uv:.46}),x.box("ceilT",dt*2+.4,.1,E+.4,0,cn+.05,g);for(let q of[-1.6,1.1,3.4])x.box("trim",dt*2,.12,.14,0,cn-.05,q);let p=(q,k,ne,G)=>{let re=ne>G,D=re?ne:G,Se=Math.max(1,Math.round(D/.95)),ye=re?k>0?-1:1:q>0?-1:1,be=(ge,I,T,Y,U,O,H)=>re?x.box(ge,I,T,Y,q+U,O,k+ye*H):x.box(ge,Y,T,I,q+ye*H,O,k+U);be("sage",D,cn-1,.2,0,1+(cn-1)/2,0),be("walnut",D,1,.22,0,.5,0),be("walnut",D,.07,.3,0,1.03,0),be("walnut",D,.16,.26,0,.08,0),be("trim",D,.1,.28,0,cn-.06,0);for(let ge=0;ge<Se;ge++){let I=-D/2+(ge+.5)*D/Se;be("walnut",D/Se-.2,.6,.02,I,.58,.118)}};p(-dt-.1,g,.2,E),p(dt+.1,g,.2,E),p(-1.1,At+.1,dt*2-2.2,.2),p(dt-.5,At+.1,1,.2),x.box("sage",1.24,cn-2.2,.2,4,2.2+(cn-2.2)/2,At+.1);for(let q of[-.6,.6])x.box("walnut",.09,2.24,.3,4+q,1.12,At+.08);x.box("walnut",1.3,.1,.3,4,2.24,At+.08);let v=10.7;x.box("walnut",dt*2,.46,.2,0,.23,nn-.1);for(let q=0;q<12;q++)x.box("walnut",.74,.26,.02,Ci(q),.25,nn+.008);x.box("sage",dt*2,cn-2.62,.2,0,2.62+(cn-2.62)/2,nn-.1),x.box("trim",dt*2,.1,.26,0,cn-.06,nn-.08);for(let q of[-1,1])x.box("dark",.25,2.2,.24,q*(dt-.1),1.56,nn-.1);for(let q of[.48,2.24])x.box("dark",dt*2,.07,.28,0,q,nn-.1);for(let q of[-1,0,1])x.box("steel",.045,1.76,.1,q*B0*4,1.36,nn-.1);let w=new Je(new kt(v,1.75),new Ct({color:10469576,transparent:!0,opacity:.07,roughness:.03,metalness:.3,depthWrite:!1}));w.position.set(0,1.36,nn-.06),n.add(w),x.box("carpetB",dt*2,fi,-ra+nn-.2,0,fi/2,(ra+nn-.2)/2),x.box("steel",dt*2,.03,.03,0,fi,nn-.24);for(let q of[-1,1])x.box("greyw",.2,cn,2.6,q*(dt+.1),cn/2,-4.9);x.box("ceilT",dt*2,.1,2.6,0,cn-.1,-4.9);let M=[["5 ft",1.524],["5 ft 6",1.676],["6 ft",1.829],["6 ft 6",1.981]],_=2.75;s.plane(_t(2816,700,(q,k,ne)=>{q.fillStyle="#bdb7a8",q.fillRect(0,0,k,ne);for(let G=0;G<9e3;G++)q.fillStyle=G%2?"rgba(255,255,255,.05)":"rgba(30,20,10,.06)",q.fillRect(G*977%k,G*613%ne,3,3);for(let[G,re]of M){let D=ne-re/_*ne;q.fillStyle="#7d7566",q.fillRect(0,D-2,k,4),q.fillStyle="#5a5347",q.font='700 26px "Courier Prime", monospace';for(let Se=0;Se<11;Se++)q.fillText(G,262+Se*220+1,D-7)}}),dt*2,_,0,fi+_/2,ra+.02),x.box("greyw",dt*2,cn,.1,0,cn/2,ra-.05),x.box("dark",dt*2,.12,.04,0,fi+.06,ra+.03);let S=q=>(q.castShadow=!0,q.shadow.mapSize.set(1024,1024),q.shadow.bias=-.002,q.shadow.normalBias=.03,q.shadow.autoUpdate=!1,q.shadow.needsUpdate=!0,q),C=[];for(let q of[-3.6,0,3.6])x.box("panelOn",1.9,.05,.3,q,cn-.17,-4.1);o.l1=s.light(16773852,6.5,-3.6,2.8,-3.95,7.5),o.l2=s.light(16773852,6.5,0,2.8,-3.95,7.5),o.l3=s.light(16773852,6.5,3.6,2.8,-3.95,7.5),s.flick.l1=s.flick.l2=s.flick.l3=.008,C.push(S(o.l1),S(o.l3));let y="#5a3a22",R=[],F=(q,k,ne,G,re,D,Se=2.7)=>R.push({kind:"sheet",sheet:q,name:k,x:ne,y:G,z:re,r:D,reach:Se});for(let q of[-2.5,2.5])x.at(q,0,1.1,0,()=>{x.rbox("walnut",1.96,.05,.92,0,.755,0,.014),x.box("leather",1.2,.004,.6,0,.781,.02),x.box("walnut",.94,.5,.03,0,.46,-.36);for(let k of[-1,1]){x.rbox("walnut",.48,.7,.82,k*.7,.38,0,.012);for(let ne=0;ne<3;ne++)x.rbox("walnut",.42,.19,.025,k*.7,.15+ne*.22,.415,.008),x.box("brass",.11,.016,.025,k*.7,.17+ne*.22,.435),x.rbox("walnut",.4,.19,.02,k*.7,.15+ne*.22,-.415,.008)}}),s.block(q,1.1,2,1),jo(x,q+.1,2.02,En*.97),s.block(q+.1,2.02,.4,.4),ln(n,q,1.1,2,1,.006),ln(n,q+.1,2.02,.6,.6,.007),ji(x,q+(q<0?.35:-.15),.783,1.05,5,.12),Fr(x,q+(q<0?-.75:.1),.78,.82,q<0?"white":"green");d("typewriter",-3,1.05,.15,{y:.78}),d("folder",-2.25,1.15,.2,{y:.78}),Qo(x,-1.75,.78,.85),F("log","Case file",-2.25,.82,1.15,.28),d("telephone",1.85,1,-.2,{y:.78}),d("mailtray",3.05,.95,-.1,{y:.78}),Qo(x,3.33,.78,1.32),F("tonight","Phone: press, tips and patrols",1.85,.9,1,.24),F("letters","Letters",3.05,.86,.95,.24);for(let q of[3.3,2.65])x.at(-5.27,0,q,En/2,()=>{x.rbox("grey",.58,1.32,.6,0,.66,0,.016);for(let k=0;k<4;k++)x.rbox("grey",.52,.29,.02,0,.18+k*.32,.305,.006),x.box("steel",.14,.022,.03,0,.25+k*.32,.322),x.box("paper",.11,.05,.006,0,.16+k*.32,.317)}),s.block(-5.25,q,.7,.62),ln(n,-5.27,q,.7,.7,.006);x.at(-5.27,1.32,3.32,En/2,()=>{x.rbox("fabT",.4,.26,.36,0,.13,0,.012),x.box("paper",.2,.08,.005,0,.14,.182)}),d("coat_rack",-4.2,3.8),s.block(-4.2,3.8,.4,.4),_d(x,5.1,3.65,1.4),s.block(5.1,3.65,.5,.5),ln(n,5.1,3.65,.6,.6,.006),ln(n,-.7,3.85,1.7,.5,.006),ln(n,-4.2,3.8,.6,.6,.006),d("bench",-.7,3.85,En,{color:y}),gd(n,0,-.9,5.6,2.5);for(let q of[-5.1,5.1])Ps(x,q,-2.9,q<0?En/4:-En/4,"walnut","leather"),s.block(q,-2.9,.5,.5),ln(n,q,-2.9,.55,.55,.006);{let q=_t(1024,640,(ne,G,re)=>{let D=ne.createLinearGradient(0,0,0,re);D.addColorStop(0,"#101a2c"),D.addColorStop(1,"#33435a"),ne.fillStyle=D,ne.fillRect(0,0,G,re);let Se=0,ye=t.seed%97;for(;Se<G;){ye=(ye*37+11)%101;let be=60+ye,ge=160+ye*53%330;ne.fillStyle=`hsl(215 25% ${7+ye%7}%)`,ne.fillRect(Se,re-ge,be,ge);for(let I=9;I<be-9;I+=16)for(let T=14;T<ge;T+=24)(I*7+T*3+ye)%5<2&&(ne.fillStyle=(I+T)%3?"#f0b95a":"#9fb8c8",ne.fillRect(Se+I,re-ge+T,7,10));Se+=be+3}}),k=new Je(new kt(1.9,1.2),new qt({map:q}));k.position.set(-.7,1.95,At-.012),k.rotation.y=En,n.add(k);for(let ne of[1.32,2.58])x.box("trim",2.1,.08,.1,-.7,ne,At-.03);for(let ne of[-1.7,-.7,.3])x.box("trim",.07,1.3,.08,ne,1.95,At-.03);x.box("trim",2.2,.05,.2,-.7,1.28,At-.08);for(let ne=0;ne<9;ne++)x.box("linen",1.9,.004,.05,-.7,2.52-ne*.06,At-.06,0,.5)}s.block(-.7,3.85,1.7,.5),d("wall_clock",1.6,At-.06,En,{y:2.3,text:"9:10"}),d("radio",-5.25,2.95,En/2,{y:1.33}),d("nothing",0,0),h.B(1.14,2.18,.07,4,0,At+.08,"#6a452a","wood"),h.B(.7,.8,.03,4,1.2,At+.035,"#27343a","gloss"),h.B(.8,.5,.02,4,.35,At+.04,"#7a5233","wood"),h.S(.045,3.5,1.02,At+.01,"#b98c43","metal"),h.say(["HOMICIDE"],.56,.12,4,1.62,At+.015,"#27343a","#e2b100");{let q=n.children[n.children.length-1];q.rotation.y=En}R.push({kind:"where",name:"Out to the car",x:4,y:1.25,z:At,r:.5,reach:2.7},{kind:"end",name:"Hat and coat: end the day",x:-4.2,y:1.35,z:3.8,r:.42,reach:2.6});for(let q of[-2.5,2.5])x.lathe("green",[[.045,.2],[.12,.17],[.3,0],[.31,0],[.13,.19],[.05,.23]],q,2.42,1.1),x.cyl("black",.008,.008,.55,q,2.9,1.1),x.lathe("trim",[[.29,.005],[.11,.165],[.045,.19]],q,2.42,1.1),x.sph("lampOn",.065,q,2.45,1.1),Ds(n,q,2.42,1.1,"#ffd9a0",1);o.d1=s.light(16768170,11,-2.5,2.3,1.1,9),o.d2=s.light(16768170,11,2.5,2.3,1.1,9),s.flick.d1=s.flick.d2=.008,i.lite||C.push(S(o.d1),S(o.d2)),o.mid=s.light(16771532,4.5,0,2.6,-1,8),s.flick.mid=.006,x.box("panelOn",1.2,.04,.5,0,cn-.02,-1);let N=(q,k,ne,G,re,D,Se,ye,be=0,ge)=>{let I=_t(ne,G,()=>{});return{m:s.plane(I,q,k,re,D,Se,ye,be,{emissive:16777215,emissiveMap:I,emissiveIntensity:.22,...ge}),draw:Y=>{let U=I.image.getContext("2d");U.save(),Y(U,ne,G),U.restore(),I.needsUpdate=!0}}},J=N(.44,.58,512,676,2.42,.79,1.2,.1,-En/2);F("paper","Tonight\u2019s paper",2.42,.8,1.2,.24),x.box("walnut",.08,2.16,3.9,-dt+.03,1.75,.3);let ee=N(3.76,2.02,1880,1010,-dt+.09,1.75,.3,En/2);F("cork","Evidence board",-dt+.1,1.7,.3,1.15,3.6),o.cork=s.light(16770752,4.5,-4,2.8,.3,5),s.flick.cork=.008,x.box("walnut",.08,1.96,3.1,dt-.03,1.75,.3);let j=N(2.96,1.82,1480,910,dt-.09,1.75,.3,-En/2);F("victims","City map and victims",dt-.1,1.7,.3,1.05,3.6),o.map=s.light(16770752,4.5,4,2.8,.3,5),s.flick.map=.008,x.box("walnut",1.66,1.06,.05,-2.9,1.75,At-.03);let L=N(1.56,.96,780,480,-2.9,1.75,At-.07,En),z=N(v,.36,4096,138,0,2.43,nn+.02,0);z.m.material.emissiveIntensity=.5;let u=t.suspects.map((q,k)=>{let ne=na(q.name+q.occ),G=sa(q,ne),re=ia({...G,glasses:ne%6===1,arms:["clasp","back",void 0,"clasp",void 0][ne%5]}),D=k_[q.height]/(G.g==="f"?.965:1),Se=B_[q.build];return re.userData.trunk.scale.set(Se,1,1+(Se-1)*1.1),re.scale.setScalar(re.scale.x*D),re.position.set(Ci(k),fi,-5.15),n.add(re),R.push({kind:"sus",i:k,name:q.name,x:Ci(k),y:1.4,z:-4.6,r:.42,reach:6.8}),re});u.forEach((q,k)=>ln(n,Ci(k),-5.15,.5,.42,fi+.006)),l.finish(),s.finish(),Bc(n,[[-dt-.2,-dt,nn,At],[dt,dt+.2,nn,At],[-dt,dt,At,At+.2],[-dt,dt,nn-.2,nn]],s.obstacles),x.finish(),o.hemi.intensity=.5,o.hemi.color.set(14012612);let b={},A=(q,k,ne)=>new Promise(G=>{let re=new Image;re.onload=()=>G(re),re.onerror=()=>G(null),re.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(q.replace("<svg ",`<svg xmlns="http://www.w3.org/2000/svg" width="${k}" height="${ne}" `))}),V='"Special Elite", "Courier New", monospace',Q='"Permanent Marker", cursive',ce=!1,xe=0;{let ne=new gn(240,288,{samples:4,colorSpace:Xt}),G=new zt(22,240/288,.1,6),re=new Uint8Array(240*288*4),D=e.shadowMap.enabled,Se=[w,z.m];Se.forEach(be=>{be.visible=!1});let ye=o.hemi.intensity;o.hemi.intensity=1.5,u.forEach((be,ge)=>{let I=fi+be.userData.head.position.y*be.scale.y;G.position.set(Ci(ge),I-.03,-5.15+1.45),G.lookAt(Ci(ge),I-.06,-5.15),e.setRenderTarget(ne),e.render(n,G),e.readRenderTargetPixels(ne,0,0,240,288,re);let T=document.createElement("canvas");T.width=240,T.height=288;let Y=T.getContext("2d"),U=Y.createImageData(240,288);for(let O=0;O<288;O++)U.data.set(re.subarray((287-O)*240*4,(288-O)*240*4),O*240*4);Y.putImageData(U,0,0),b[ge]=T}),e.setRenderTarget(null),ne.dispose(),o.hemi.intensity=ye,Se.forEach(be=>{be.visible=!0}),e.shadowMap.enabled=D;for(let be of C)be.shadow.needsUpdate=!0}let Pe=(q,k,ne,G,re)=>{if(k=String(k),q.measureText(k).width>re){for(;k.length>3&&q.measureText(k+"\u2026").width>re;)k=k.slice(0,-1);k+="\u2026"}q.fillText(k,ne,G)};function He(){let q=i.boardClues().slice(0,18);ee.draw((k,ne,G)=>{k.fillStyle="#8b6840",k.fillRect(0,0,ne,G);let re=9;for(let be=0;be<5e3;be++)re=re*16807%2147483647,k.fillStyle=be%2?"rgba(40,24,10,.14)":"rgba(225,185,130,.12)",k.fillRect(re%ne,(re>>9)%G,5,3);let D=be=>[(be%6<3?40+be%3*178:ne-574+be%3*178)+80,(be<6?60:540)+0],Se=be=>[ne/2-212+be%3*212,215+(be/3|0)*128],ye=be=>be%6+(be>=6?6:0);t.suspects.forEach((be,ge)=>{let[I,T]=D(ye(ge)),Y=i.isOut(ge);k.save(),k.translate(I,T),k.rotate((ge*5%7-3)*.012),k.fillStyle="#efe7da",k.fillRect(-78,0,156,236),b[ge]&&k.drawImage(b[ge],-68,10,136,163),k.fillStyle="#1b1512",k.font=`22px ${V}`,k.textAlign="center",Pe(k,be.name,0,203,148),Y?(k.fillStyle="rgba(20,12,10,.55)",k.fillRect(-78,0,156,236),k.rotate(-.3),k.fillStyle="#ff4040",k.font=`34px ${Q}`,k.fillText(Y,0,130)):i.P.tags[ge]==="sus"&&(k.strokeStyle="#d0141e",k.lineWidth=9,k.beginPath(),k.ellipse(0,92,92,104,.1,0,7),k.stroke()),k.restore()}),k.lineWidth=4,q.forEach((be,ge)=>t.suspects.forEach((I,T)=>{if(i.isOut(T)||i.match(be,T)<=0)return;let[Y,U]=Se(ge),[O,H]=D(ye(T));k.strokeStyle=be.sure?"rgba(208,20,30,.85)":"rgba(226,177,0,.7)",k.beginPath(),k.moveTo(Y,U+6),k.quadraticCurveTo((Y+O)/2,(U+H)/2+40,O,H+6),k.stroke()})),k.textAlign="center",k.fillStyle="#14110f",k.fillRect(ne/2-260,34,520,104),k.fillStyle="#e2b100",k.font=`46px ${Q}`,Pe(k,t.mo.moniker,ne/2,102,490),q.forEach((be,ge)=>{let[I,T]=Se(ge);k.save(),k.translate(I,T),k.rotate((ge*37%5-2)*.015),k.fillStyle=be.sure?"#f3ead6":"#e6cf83",k.fillRect(-98,0,196,106),k.fillStyle="#6a5a44",k.font=`19px ${V}`,k.fillText(i.TL[be.trait],0,36),k.fillStyle="#17110c",k.font='700 25px "Courier Prime", monospace',Pe(k,i.tv(be),0,76,184),k.fillStyle="#c1121f",k.beginPath(),k.arc(0,7,8,0,7),k.fill(),k.restore()}),q.length||(k.fillStyle="#efe7da",k.fillRect(ne/2-230,330,460,150),k.fillStyle="#1b1512",k.font=`27px ${V}`,k.fillText("No evidence pinned yet.",ne/2,395),k.fillText("Go and work a scene.",ne/2,437))})}function ue(){let q=i.P.vs.map(re=>[re,0]).concat(i.P.saved.map(re=>[re,1])).sort((re,D)=>re[0]-D[0]),k=/<svg class="map"[\s\S]*?<\/svg>/.exec(i.mapHTML(q)),ne=++xe;if(!k)return;A(k[0].replace(">",">"+'<style>.d polygon{stroke:#5a3a36;stroke-width:2}.d.pat polygon{stroke:#e2b100;stroke-width:4}text{fill:#e4d8c8;font:15px "Courier New",monospace}.pl{fill:#e2b100;font-size:11px}.st{stroke:#3a2826;fill:none}.river{stroke:#1d3a4a;stroke-width:16;fill:none}.string{stroke:#e0202c;stroke-width:2;fill:none;stroke-dasharray:5 4}.pin circle{fill:#c1121f}.pin.live circle{fill:#3f7d5c}.pin circle.ring{fill:none;stroke:#ff4040;stroke-width:2}.pin text{fill:#fff;font-weight:700;font-size:12px}</style>'),1200,720).then(re=>{ce||ne!==xe||j.draw((D,Se,ye)=>{D.fillStyle="#120d0c",D.fillRect(0,0,Se,ye),re&&D.drawImage(re,20,40,Se-40,ye-60)})})}function Ee(){let q=i.P,k=i.boardClues();z.draw((G,re,D)=>{G.fillStyle="#14100e",G.fillRect(0,0,re,D),t.suspects.forEach((Se,ye)=>{let be=re/2+Ci(ye)/v*re,[ge,I]=i.fitCount(ye,k),T=i.isOut(ye),Y=B0/v*re-14;G.textAlign="center",G.fillStyle=T?"#3a3230":q.tags[ye]==="sus"?"#8f0d17":"#efe7da",G.fillRect(be-Y/2,8,Y,D-16),G.fillStyle=T||q.tags[ye]==="sus"?"#efe7da":"#17110c",G.font='700 38px "Courier Prime", monospace',G.fillText(Se.name,be,55,Y-16),G.font='700 38px "Courier Prime", monospace',T?(G.fillStyle="#ff7a6a",G.fillText(T,be,108)):(G.fillStyle=q.tags[ye]==="sus"?"#b8f0c4":"#23683f",G.fillText("+"+ge,be-62,108),G.fillStyle=q.tags[ye]==="sus"?"#ffc2b8":"#a3121e",G.fillText("\u2212"+I,be+40,108),q.stake===ye&&(G.fillStyle="#e2b100",G.beginPath(),G.arc(be+118,96,12,0,7),G.fill()))})}),u.forEach((G,re)=>{let D=!!i.isOut(re);G.userData.out=D;for(let Se of G.userData.paint)Se.color.setScalar(D?.28:1)}),He(),ue(),L.draw((G,re,D)=>{G.fillStyle="#1f2f28",G.fillRect(0,0,re,D),G.fillStyle="#e8e6da",G.font=`58px ${Q}`,G.fillText("Day "+q.day,40,90),G.font=`44px ${Q}`,G.fillText(`${i.dead()} dead of ${i.D().max}`,40,180),G.fillText(`Panic ${q.panic}%`,40,250),G.fillStyle="#e2b100",Pe(G,"Watching: "+(q.stake===null?"nobody":t.suspects[q.stake].name),40,340,re-80),Pe(G,"Patrols: "+(q.patrol||"none"),40,410,re-80)});let ne=(q.news||[])[0];J.draw((G,re,D)=>{G.fillStyle="#e6dcc3",G.fillRect(0,0,re,D),G.fillStyle="#1b1512",G.textAlign="center",G.font=`40px ${V}`,Pe(G,"The "+t.city,re/2,58,re-40),G.fillRect(24,76,re-48,4),G.font='700 52px "Courier Prime", monospace';let Se=(ne?ne.head:`${t.mo.moniker} hunted`).split(" "),ye="",be=145;for(let ge of Se)G.measureText(ye+ge).width>re-60&&(G.fillText(ye,re/2,be),be+=56,ye=""),ye+=ge+" ";for(G.fillText(ye,re/2,be),G.fillStyle="#8d846f",be+=40;be<D-24;be+=16)G.fillRect(30,be,210,6),G.fillRect(272,be,210,6)})}let Ae=(q,k)=>{if(q<-dt+.25+.1||q>dt-.25-.1||k<nn+.25+.15||k>At-.25)return!1;for(let[G,re,D,Se]of s.obstacles)if(q>G-.25&&q<re+.25&&k>D-.25&&k<Se+.25)return!1;return!0},de={},we=-1,Ce=null,Oe=0;return Ee(),{kind:"office",scene:n,kit:s,picks:R,free:Ae,sync:Ee,start:{x:0,z:2.9,yaw:0,pitch:-.02},floor:"tile",indoor:!0,seed:t.seed,stepUp(q){we=q},headY:q=>fi+u[q].userData.head.position.y*u[q].scale.y,talk(q,k){Ce=q<0?null:{face:k,t0:0}},photo:q=>b[q]&&(de[q]||=b[q].toDataURL("image/jpeg",.88)),update(q,k,ne){s.update(q,k),Oe=(Oe+1)%12,we<0?u[Oe].userData.out||u[Oe].userData.face(q):u[we].userData.face(q,Ce?{talk:(Ce.t0+=k)<Ce.face.talk}:{}),u.forEach((G,re)=>{let D=re===we,Se=ne.position.x-G.position.x,ye=ne.position.z-G.position.z,be=G.userData.head,ge=G.userData.out?0:Math.max(-.85,Math.min(.85,Math.atan2(Se,ye))),I=D&&!i.calm?Math.sin(q*2.3)*.02:0;be.rotation.y+=(ge-be.rotation.y)*Math.min(1,k*2.2),be.rotation.x+=((G.userData.out?.3:D?.06:0)-be.rotation.x)*Math.min(1,k*2),G.position.z+=((D?-4.35:-5.15)-G.position.z)*Math.min(1,k*3.2),G.position.y=fi+Math.sin(q*1.3+G.userData.ph)*.004,G.rotation.z=i.calm?0:Math.sin(q*.5+G.userData.ph*3)*.008+I})},dispose(){ce=!0,Gc(n)}}}var bt=Math.PI,z0={arch:[],canal:[[2,3,2.1,3.1]],cinema:[[2.9,5,-3.6,-1.9],[-5.6,-4.6,-3.4,-2.4],[4.5,5.4,0,.8],[-5.5,-4.6,2.4,3.2]],church:[[-4.4,-3.7,-1.8,-1],[3.2,3.9,1.6,2.2],[-3.9,-3.2,.2,2],[1.9,2.7,-3.9,-3.1]],garden:[[-5.3,-2.7,-4.6,-2.3],[1.9,4.5,-3.4,-1.9],[-5,-3.1,.4,3.2],[3.4,5.2,-.4,.8],[3.3,3.9,1.6,2.2]],stairs:[[.8,4,-4.2,-2.4],[-3.8,-3.2,2.7,3.3]],drain:[[3.3,4.1,3,3.8]],greenhouse:[[.3,3.9,-3.8,-2.8],[3,3.9,-3.3,-.7],[2.8,3.8,1.4,2.6],[-3.9,-3.2,-4,5.4]],shelter:[[-2.75,2.35,-3.4,-2.05],[3.4,4,-1.8,-1.2]],laundry:[[-4.2,2.1,-4.4,-3.4],[-4.3,-3.2,.3,2.5],[3.7,4.3,1.3,1.9],[4.3,5,-2.7,-.2]],bridge:[[1.95,2.3,-2.6,-2.2]],yard:[[-7.4,-1.5,-5,-2.2],[4.1,7,-6,.1],[2.6,4,2,3.2],[1,2.5,-5,-4]]},z_=new it().makeBasis(new B(0,0,-1),new B(-1,0,0),new B(0,1,0));function Dd(i,e,t,n){let s=i.C,r=s.victims[e],o=Math.max(0,i.LOCS.indexOf(r.loc)),a=Ed[o],c=new kn,l=Rc(c,{docs:[],suspects:[],title:""}),{M:h,S:f,std:d}=l,m=zc(l,c,Vc),x={x:0,z:0,ry:0},E=(W,K,te,$=0,me={})=>m.draw({type:W,x:K,z:te,ry:$,y:me.y||0,scale:me.s||1,...me},x),g=m.G,p=i.SIGS.indexOf(s.mo.sig),v=!r.copy,w=new yt,M=new kc(w);c.add(w),Wc(n,c,a.indoor?.2:.13),c.fog=new co(0,a.indoor?.012:.034),c.fog.color.setRGB(.062,.095,.142),l.dome.material.uniforms.hor.value.set(.075,.115,.17),l.dome.material.uniforms.zen.value.set(.014,.024,.045),c.background=null;let _=(W,K)=>{let te=Uc(W).clone();return K&&(te.roughness=K),te};h.rough=a.ground2?_(a.ground2,a.indoor?0:a.wet):_("concrete"),a.ground2==="concrete"&&h.rough.color.set("#a3a5a2"),h.around=_("asphalt",.6),h.planks=_("deck",.62),a.tiles&&(h.tile=d({map:Qi(...a.tiles),roughness:.3}),h.tile.bumpMap=h.tile.map,h.tile.bumpScale=.5);function S(){let W=_t(2048,256,(te,$,me)=>{te.clearRect(0,0,$,me);let fe=0,Le=s.seed%97;for(;fe<$;){Le=(Le*37+11)%101;let ke=46+Le,st=50+Le*53%170;te.fillStyle=`rgb(${34+Le%9},${46+Le%9},${60+Le%9})`,te.fillRect(fe,me-st,ke,st);for(let Qe=7;Qe<ke-7;Qe+=12)for(let ft=10;ft<st;ft+=15)(Qe*7+ft*3+Le)%7<2&&(te.fillStyle=(Qe+ft)%3?"#d3a050":"#8fa3b0",te.fillRect(fe+Qe,me-st+ft,4,5));fe+=ke+Le%3*9}}),K=new qt({map:W,transparent:!0,fog:!1});for(let[te,$,me]of[[0,-21.9,0],[0,21.9,bt],[-21.9,0,bt/2],[21.9,0,-bt/2]]){let fe=new Je(new kt(44,6.5),K);fe.position.set(te,3.2,$),fe.rotation.y=me,fe.renderOrder=-1,c.add(fe)}}a.id==="bridge"?l.box("planks",4.9,.1,40,0,-.05,0,0,{uv:.55}):l.box(a.floor[0],a.indoor?12:44,.1,a.indoor?13:44,0,-.05,a.indoor?1.2:0,0,{uv:a.uv||.28}),a.indoor&&l.box("around",50,.1,50,0,-.12,0,0,{uv:.28}),a.id==="arch"&&E("puddle",2.3,1.9,.3,{s:1.5}),!a.indoor&&!["bridge","canal"].includes(a.id)&&S(),E("set_"+a.id,0,0);let C={arch:[["graffiti",-4.42,.8,bt/2,{y:1.5}],["tree",9,12]],canal:[["cart",2.5,2.6,.5]],cinema:[["dumpster",3.9,-2.7]],church:[["hymns",4.31,-.9,-bt/2,{y:1.8}]],stairs:[["hose",3.86,1.4,-bt/2,{y:1.25}]],shelter:[["streetlamp",4.7,-3.2]],bridge:[["streetlamp",2.1,-2.4]],garden:[["streetlamp",5.2,4.4]]}[a.id]||[];for(let[W,K,te,$,me]of C)m.types.includes(W)&&E(W,K,te,$,me);if(a.id==="bridge"){let W=_t(2048,512,(te,$,me)=>{te.clearRect(0,0,$,me);let fe=0,Le=s.seed%97;for(;fe<$;){Le=(Le*37+11)%101;let ke=50+Le,st=120+Le*53%330;te.fillStyle="#0a0f16",te.fillRect(fe,me-st,ke,st);for(let Qe=8;Qe<ke-8;Qe+=14)for(let ft=14;ft<st;ft+=20)(Qe*7+ft*3+Le)%5<2&&(te.fillStyle=(Qe+ft)%3?"#b98a3c":"#5f6f7c",te.fillRect(fe+Qe,me-st+ft,5,7));fe+=ke+3}});for(let[te,$]of[[-46,0],[46,bt]]){let me=new Je(new kt(130,32),new qt({map:W,transparent:!0,fog:!1}));me.position.set(0,5,te),me.rotation.y=$,c.add(me)}let K=new Je(new kt(140,140),d({color:726043,roughness:.15,metalness:.5}));K.rotation.x=-bt/2,K.position.y=-9,c.add(K)}let y=na(r.name),R=.13,F=-.6,N=sa({name:r.name,age:r.age,hair:["black","dark brown","light brown","blond","gray"][y%5]},y),J=ia({...N,long:!1,lie:!0,pray:v&&p===4,bare:v&&p===6,palms:v&&p===14,skin:{"#d9b492":"#c7ab95","#d6ab8c":"#c2a48f"}[N.skin]||N.skin}),ee=new yt;ee.add(J),ee.applyMatrix4(z_),ee.position.set(.88,R,F),c.add(ee),ln(c,.02,F,1.75,.62,.008),ln(c,-.72,F,.34,.3,.009);let j=[-.76,R,F],L=[-.27,.27,F],z=[.09,.1,F+.29],u=[.86,.1,F];if(/stab|incision|blunt/.test(s.mo.method)){let W=!/stab/.test(s.mo.method),K=_t(256,256,$=>{$.clearRect(0,0,256,256),$.fillStyle="#fff",$.beginPath();for(let me=0;me<=60;me++){let fe=me/60*2*bt,Le=78+Math.sin(fe*3+y%7)*13+Math.sin(fe*5+2)*8;$.lineTo(128+Math.cos(fe)*Le*1.15,128+Math.sin(fe)*Le)}$.fill();for(let me=0;me<12;me++){let fe=me*2.4+y%5,Le=100+me*37%22;$.beginPath(),$.arc(128+Math.cos(fe)*Le,128+Math.sin(fe)*Le,2+me%4,0,7),$.fill()}}),te=l.plane(K,W?.8:.7,W?.62:.6,W?-.68:-.16,.011,F+(W?.08:.26),y%6,-bt/2,{transparent:!0,depthWrite:!1,color:new Ke("#4d0b0c"),roughness:.16});te.renderOrder=2}let b=[[.92,.24,F+.1],[.02,.13,F+.3],[-.72,.26,F],[-.7,.26,F],[-.15,.33,F],[-.3,.28,F],[1.15,.1,F+.1],[.5,.02,F+.75],[-1,.1,F+.25],[-.76,.25,F],[-.27,.32,F],[.02,.2,F+.24],[.02,.13,F+.3],[.13,.09,F+.3],[.09,.11,F+.3],[.2,.28,F],[-1.05,.1,F+.12],[-.52,.27,F+.08]][Math.max(0,p)],A=0;if(v&&p>=0){let W=(K,te,$,me,fe,Le="#e9e2cc",ke=[0,0,0])=>g.B(me,.004,fe,K,te,$,Le,"matte",ke);E("nothing",...{1:[-.19,0,0,{y:-.13}],12:[-.19,0,0,{y:-.13}],13:[.02,0,0,{y:-.145}],14:[-.01,0,0,{y:-.15}]}[p]||[0,0]),[()=>{W(.93,.2,F+.1,.06,.09,"#f4efe2",[0,0,1.2]),g.S(.012,.93,.24,F+.11,"#b3241d","matte")},()=>{g.O(.045,.012,.2,.2,F+.29,"#3a2a1e","matte",[0,bt/2,0]),g.C(.026,.026,.012,.2,.245,F+.29,"#e9e2cc","gloss"),g.C(.03,.03,.008,.2,.242,F+.29,"#c9a23c","metal")},()=>{for(let K of[-1,1])g.C(.018,.018,.006,-.722,.234,F+K*.032,"#c9a23c","metal")},()=>{g.C(.004,.004,.1,-.65,.24,F,"#4f7a3f","matte",[0,0,-1]);for(let K=0;K<6;K++)g.S(.018,-.7+Math.cos(K)*.022,.27,F+Math.sin(K)*.022,"#b9486a","matte",[1,.4,1]);g.S(.01,-.7,.28,F,"#e2b63c","matte")},()=>{g.O(.05,.012,-.12,.305,F,"#b9a57a","fabric",[0,bt/2,0]),g.O(.05,.012,-.1,.305,F,"#b9a57a","fabric",[0,bt/2,0])},()=>{W(-.28,.272,F+.02,.2,.15,"#efe6cf",[0,.2,.06]);for(let K=0;K<5;K++)W(-.35+K*.032,.277,F+.02,.006,.11,"#5b5146",[0,.2,.06]);g.S(.008,-.34,.285,F+.06,"#c9c9c9","metal")},()=>{for(let K of[0,1])g.B(.27,.05,.09,1.35,0,F-.06+K*.13,"#1d1714","gloss"),g.B(.12,.06,.085,1.43,.04,F-.06+K*.13,"#1d1714","gloss")},()=>{A=1},()=>{for(let K=0;K<14;K++)g.K(.004,.09,-1+K%5*.012,.02+K%3*.008,F+.22+K%4*.014,N.hair,"matte",[.1,K*.13,1.5]);g.B(.02,.006,.05,-.98,.035,F+.25,"#8c2a34","fabric")},()=>{g.B(.16,.012,.035,-.95,0,F+.32,"#5a2a1c","gloss");for(let K=0;K<14;K++)g.B(.004,.01,.03,-1.02+K*.011,0,F+.35,"#5a2a1c","gloss");W(-1.15,.012,F+.1,.3,.22,"#dfe5e6",[0,.4,0])},()=>{g.B(.17,.01,.07,-.27,.275,F,"#efe9d8","matte");for(let K of[-1,1])g.B(.17,.05,.004,-.27,.28,F+K*.04,"#efe9d8","matte",[K*.35,0,0]),g.B(.05,.05,.004,-.27+K*.1,.29,F,"#efe9d8","matte",[0,bt/2-K*.4,0]);g.C(.001,.05,.09,-.27,.285,F,"#f7f3e6","matte",[0,0,0],4)},()=>{for(let K=0;K<9;K++)g.S(.022+K%3*.006,-.05+K%5*.05,K<5?.23:.02,F+(K<5?.16:.42)+K%2*.05,K%2?"#77787a":"#5d625f","stone",[1.2,.7,1])},()=>{g.O(.042,.005,.2,.2,F+.29,"#8f8a7c","fabric",[0,bt/2,0]),g.O(.016,.005,.24,.25,F+.33,"#b98c43","metal",[bt/2,0,0]),g.B(.06,.006,.008,.29,.248,F+.33,"#b98c43","metal"),g.B(.008,.006,.02,.315,.248,F+.34,"#b98c43","metal")},()=>{for(let K=0;K<4;K++)g.O(.014,.004,.1+K*.008,.22,F+.3,"#d0202a","fabric",[0,bt/2,0]);g.K(.003,.16,.16,.2,F+.4,"#d0202a","fabric",[1.3,.4,0])},()=>{for(let K of[-1,1])g.S(.02,.1,.255,F+K*.29,K>0?"#3c8bd0":"#d08a3c","gloss")},()=>{g.S(1,.04,.1,F,"#dcdcd4","fabric",[1.08,.27,.4]),g.S(.17,-.78,.17,F,"#e2e2da","fabric",[1.1,.85,1]);for(let K of[-.45,0,.45])g.O(.33,.012,K,.02,F,"#c4c4ba","fabric",[0,bt/2,0],bt)},()=>{g.C(.035,.055,.05,-1.05,0,F+.12,"#e8dfc4","gloss"),g.C(.075,.085,.012,-1.05,0,F+.12,"#d8cfb4","gloss"),g.C(.003,.003,.02,-1.05,.05,F+.12,"#1b1512","matte")},()=>{W(-.52,.262,F+.08,.1,.05,"#d9c48a",[0,.3,.25]),W(-.52,.267,F+.08,.06,.008,"#8f2a22",[0,.3,.25])}][p]()}let V=i.sceneSpots(e),Q=i.G0,ce=a.ground||Ad,xe=[],Pe=[],He=W=>W.trait,ue=new Ke("#ffe9a8"),Ee=(W,K,te,$,me,fe,Le=.006)=>l.plane(W,K,te,$,Le,me,fe,-bt/2,{transparent:!0,depthWrite:!1}),Ae=()=>_t(128,300,(W,K,te)=>{W.clearRect(0,0,K,te),W.fillStyle="rgba(214,198,166,.92)",W.beginPath(),W.ellipse(64,95,45,84,.06,0,7),W.fill(),W.beginPath(),W.ellipse(60,244,34,44,0,0,7),W.fill(),W.globalCompositeOperation="destination-out";for(let $=20;$<290;$+=15)W.fillRect(0,$,K,5)}),de=()=>_t(256,256,W=>{W.clearRect(0,0,256,256);for(let K=0;K<40;K++)W.fillStyle=`rgba(200,190,150,${.15+K%5*.08})`,W.beginPath(),W.arc(128+Math.cos(K*2.4)*K*2.4,128+Math.sin(K*2.4)*K*1.4,4+K%7*2,0,7),W.fill()});A&&Ee(_t(1024,640,(W,K,te)=>{W.clearRect(0,0,K,te);for(let $=0;$<900;$++){let me=$/900*2*bt,fe=Math.sin($*12.9)*3;W.fillStyle=`rgba(232,230,218,${.5+$*37%10/22})`,W.beginPath(),W.arc(K/2+Math.cos(me)*(488+fe),te/2+Math.sin(me)*(296+fe),6+$*7%4,0,7),W.fill()}}),3,1.9,.05,F,0);let we=(W,K,te)=>{let $=W.val+"";if(W.trait==="shoe")Ee(Ae(),.15,.35,K,te,.5),Ee(Ae(),.15,.35,K+.3,te-.4,.42);else if(W.trait==="habit"){let me=fe=>[K+Math.cos(fe*2.1)*.11,te+Math.sin(fe*2.1)*.09];if(/cig|menthol|clove/.test($))for(let fe=0;fe<(/unfilt/.test($)?3:1);fe++){let[Le,ke]=me(fe);g.C(.009,.008,.055,Le,-.018,ke,"#e9e2d0","matte",[bt/2,0,fe]),g.C(.0092,.0092,.018,Le+.02,-0,ke+.02,/unfilt/.test($)?"#3a322c":"#c98a4a","matte",[bt/2,0,fe])}else if(/gum/.test($))g.S(.028,K,.015,te,"#c9603c","gloss",[1.2,.6,1]);else if(/tooth/.test($))for(let fe=0;fe<6;fe++){let[Le,ke]=me(fe);g.B(.07,.004,.004,Le,.003,ke,"#d9bf8a","matte",[0,fe*1.3,0])}else if(/tobacco/.test($))for(let fe=0;fe<5;fe++){let[Le,ke]=me(fe);g.C(.03+fe%2*.02,.04,.004,Le,0,ke,"#2a1a0e","gloss")}else for(let fe=0;fe<26;fe++)g.S(.012,K+Math.cos(fe*2.4)*fe*.006,.008,te+Math.sin(fe*2.4)*fe*.005,fe%2?"#d8cfb8":"#2b2723","matte",[1.5,.4,.7])}else Ee(de(),.5,.5,K,te,.3)};E("nothing",0,0),V.forEach((W,K)=>{let te,$=.06,me,fe=.34,Le=2.4,ke=0,st=W.label;if(W.sig)[te,$,me]=b,fe=.2;else if(W.dud)[te,$,me,fe,ke]=a.duds[W.label]||[0,1,-3,.5],Le=Math.max(2.6,(ke||0)+0)+fe;else if(W.label==="Hands")[te,$,me]=z,$+=.02,fe=.18;else if(W.label==="Collar")[te,$,me]=[-.55,.25,F+.06],fe=.18;else if(W.label==="Wounds")[te,$,me]=[-.12,.26,F+.1],fe=.18;else{let Qe=Math.max(0,Q.findIndex(ft=>ft[0]===W.x&&ft[1]===W.y));[te,me]=ce[Qe],we(W.clue,te,me)}if(W.label==="Collar"&&g.K(.002,.12,-.56,.275,F+.06,i.HAIRC[W.clue.val]||"#333","gloss",[1.2,0,.5]),W.clue){let Qe=new Bn(l.glowM.clone());Qe.material.color=ue,Qe.material.opacity=0,Qe.scale.setScalar(.34),Qe.position.set(te,$+.04,me),Qe.renderOrder=5,c.add(Qe),Pe.push({k:K,sp:Qe})}xe.push({kind:"spot",k:K,name:st,x:te,y:$,z:me,r:fe,reach:Le,s:W})});let Ce=a.half,Oe=[],q=(W,K,te,$)=>{let me=ia(W);return me.position.set(K,0,te),me.rotation.y=$,c.add(me),Oe.push(me),ln(c,K,te,.5,.4,.007),me},k=-(Ce-.65),ne=Ce-(a.id==="bridge"?.55:1.4),G=na(r.name+r.witness.who),re=t?q({...sa({name:"w"+G,age:30+G%40,hair:i.HAIR[G%i.HAIR.length]},G),worried:!0,arms:"clasp"},k,4.7,bt*.8):null,D=q({coat:"#c9ccc8",pants:"#2b2f36",skin:"#c99a74",hair:"#8d8d8d",age:58,g:s.seed%2?"f":"m",long:!0,glasses:!0,h:10},ne,4.6,-bt*.85),Se=q({coat:"#22314f",pants:"#1b2436",cap:"#1b2740",badge:!0,age:30,arms:"back",h:4},a.id==="bridge"?1.6:a.indoor?-1.15:k+1.3,7.5,bt);a.id!=="bridge"&&(E("body_bag",ne+.75,5.2,.1),l.block(ne+.75,5.2,.7,1.9)),xe.push({kind:"witness",name:"Witness",x:k,y:1.45,z:4.7,r:.4,reach:2.6},{kind:"autopsy",name:"The coroner",x:ne,y:1.45,z:4.6,r:.4,reach:2.6},{kind:"leave",name:"Your car",x:0,y:1.1,z:7.4,r:.75,reach:2.6});let ye=l.text(["POLICE LINE   DO NOT CROSS   POLICE LINE   DO NOT CROSS"],2048,64,"#d8ab1e","#17130a","700 46px Oswald, sans-serif"),be=Math.min(Ce*2,8.4);l.plane(ye,be,.09,0,.95,6.72,bt,0,{side:vt,emissive:3812358});for(let W of[-1,1])g.C(.02,.03,1.05,W*be/2,0,6.72,"#c9a23c","metal");let ge=a.indoor?10.6:10,I=a.id==="bridge"?0:1;M.at(I,0,ge,a.id==="bridge"?bt/2:.12,()=>{P0(M,4.6,"#17233a",!1);for(let W of[-1,1])M.box("white",1.7,.4,.02,-.12,.68,W*.815);M.rbox("black",.24,.09,1.05,-.1,1.475,0,.02);for(let W of[-1,1])M.rbox(W<0?"copR":"copB",.2,.1,.4,-.1,1.56,W*.28,.03)}),ln(c,I,ge,a.id==="bridge"?2:4.6,a.id==="bridge"?4.6:2,.006);{let W=l.text(["POLICE"],512,128,"rgba(0,0,0,0)","#17233a","700 118px Oswald, sans-serif"),K=l.plane(W,1.1,.27,0,.68,0,0,0,{transparent:!0});K.position.set(...M.world(0,0,0).toArray());let te=a.id==="bridge"?bt/2:.12;K.position.set(I-.12*Math.cos(te)-.83*Math.sin(te),.68,ge+.12*Math.sin(te)-.83*Math.cos(te)),K.rotation.y=te+bt}let T=Ds(c,I-.3,1.6,ge-.2,"#ff2a20",1.6),Y=Ds(c,I+.3,1.6,ge-.2,"#2f6bff",1.6);f.red=l.light(16722464,0,I-.3,2,ge-1.2,17),f.blu=l.light(3107839,0,I+.3,2,ge-1.2,17),l.flick.red=l.flick.blu=0;let U=W=>(W.castShadow=!0,W.shadow.mapSize.set(1024,1024),W.shadow.bias=-.002,W.shadow.normalBias=.03,W.shadow.autoUpdate=!1,W.shadow.needsUpdate=!0,W),O=a.lamp;f.lamp=U(l.light(O[3],O[4]*1.7,O[0],O[1],O[2],17)),l.flick.lamp=a.id==="stairs"||a.id==="cinema"?.16:.012,(a.fill||[]).forEach(([W,K,te,$,me],fe)=>{f["fill"+fe]=l.light($,me,W,K,te,12),l.flick["fill"+fe]=.012,Ds(c,W,K,te,$,1.1)});let H=new Tr(11126015,a.indoor?0:.75);a.indoor||(H.position.set(-7,13,9),Object.assign(H.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:34}),U(H),H.shadow.mapSize.set(2048,2048),c.add(H));let ie=a.id==="bridge"?[[-1.9,-4.2,2.7],[1.9,-4.3,3.6]]:[[-Math.min(Ce-.7,2.6),3.7,.5],[Math.min(Ce-.7,3),-2.9,3.6]],Z=[l.light(16773336,0,ie[0][0]+.2,1.95,ie[0][1]-.2,16),l.light(16773336,0,ie[1][0]-.2,1.95,ie[1][1]+.2,16)],pe=[];for(let[W,K,te]of ie){M.at(W,0,K,te,()=>{md(M,c),M.cyl("steel",.014,.014,1.2,0,1.25,0),M.rbox("yellow",.42,.3,.09,0,1.95,0,.02),M.rbox("bulb",.36,.24,.02,0,1.95,-.05,.008)});let $=Ds(c,W-Math.sin(te)*.1,1.95,K-Math.cos(te)*.1,"#fff0d8",1.5);$.material.opacity=0,pe.push($),l.block(W,K,.5,.5)}m.finish(),l.finish(),M.finish(),f.hemi.intensity=a.hemi||.62,f.hemi.color.set(a.indoor?11774876:9677768);let ve=f.hemi.intensity,oe=w.children.find(W=>W.name==="bulb").material;oe.emissiveIntensity=0,a.indoor&&Bc(c,z0[a.id],[]);for(let[W,K,te,$]of z0[a.id])ln(c,(W+K)/2,(te+$)/2,K-W,$-te,.005);l.weather((W,K)=>a.indoor?Math.abs(W)<6.2&&K>-5&&K<7.4:a.id==="arch"?Math.abs(W)<6.5&&Math.abs(K)<7.2:a.id==="shelter"&&Math.abs(W+.2)<2.6&&K>-3.3&&K<-1.4);let Me=[...z0[a.id],...l.obstacles,[-.95,1.05,-.92,-.28]],Te=(W,K)=>{let $=Ce-.3;if(W<-$||W>$||K<-3.75||K>6.35)return!1;for(let[me,fe,Le,ke]of Me)if(W>me-.24&&W<fe+.24&&K>Le-.24&&K<ke+.24)return!1;for(let me of Oe)if(me.position.z<6.4&&Math.hypot(W-me.position.x,K-me.position.z)<.48)return!1;return!0},De={},ae=(W,K)=>{if(De[W]!==void 0)return;De[W]=K;let te=xe.find(fe=>fe.k===W),$=c.children.length,me=pd(String(K));return me.position.set(te.x+(te.y>.15?0:.22),.004,te.y>.08&&te.z<.2&&Math.abs(te.x)<1.2?F+.72:te.z+.12),me.rotation.y=.15,me.scale.setScalar(.92),c.add(me),ln(c,me.position.x,me.position.z,.2,.2,.007),c.children.slice($)},Ne=0,X=0;return{kind:"scene",id:a.id,vi:e,scene:c,kit:l,picks:xe,free:Te,spots:V,tents:De,tent:ae,start:{x:.2,z:5.1,yaw:0,pitch:-.16},floor:a.floor[0],indoor:!!a.indoor,light(W,K){X=W?1:0,K&&(Ne=X)},get lit(){return X},hideWitness(){re&&(re.visible=!1)},update(W,K,te,$){l.update(W,K),Ne+=(X-Ne)*(1-Math.exp(-K*3));for(let fe of Z)fe.intensity=Ne*(a.id==="bridge"?9:15);for(let fe of pe)fe.material.opacity=Ne;oe.emissiveIntensity=Ne*2.4,f.hemi.intensity=ve+Ne*.75,c.environmentIntensity=(a.indoor?.2:.13)+Ne*.08;let me=i.calm?.5:Math.sin(W*6.5)>0?1:0;f.red.intensity=me*14,f.blu.intensity=(1-me)*20,T.material.opacity=me,Y.material.opacity=1-me;for(let fe of Oe){let Le=te.position.x-fe.position.x,ke=te.position.z-fe.position.z,st=fe.userData.head,Qe=Math.atan2(Le,ke)-fe.rotation.y;Qe=Math.atan2(Math.sin(Qe),Math.cos(Qe)),st.rotation.y+=(Math.max(-1.1,Math.min(1.1,Qe))-st.rotation.y)*Math.min(1,K*4),fe.position.y=Math.sin(W*1.4+fe.userData.ph)*.004,Math.hypot(Le,ke)<6&&fe.userData.face(W)}for(let fe of Pe){let Le=fe.sp.position,ke=Le.x-te.position.x,st=Le.y-te.position.y,Qe=Le.z-te.position.z,ft=Math.hypot(ke,st,Qe),Nt=(ke*$.x+st*$.y+Qe*$.z)/ft,ei=De[fe.k]===void 0&&!X&&ft<5.5&&Nt>.9;fe.sp.material.opacity+=((ei?(Nt-.9)*10*(.55+.45*Math.sin(W*4+fe.k*2)):0)-fe.sp.material.opacity)*Math.min(1,K*7)}},dispose(){Gc(c)}}}var Jt,Us,V0,Ld=!1,Ud=(i,e,t,n,s=Jt.currentTime)=>{i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(t,s+e),i.gain.exponentialRampToValueAtTime(1e-4,s+e+n)};function bn(i,e,t,n,s="bandpass",r=.004){if(!Jt)return;let o=Jt.createBufferSource(),a=Jt.createBiquadFilter(),c=Jt.createGain();o.buffer=V0,a.type=s,a.frequency.value=i,a.Q.value=e,Ud(c,r,t,n),o.connect(a).connect(c).connect(Us),o.start(0,Math.random()*2,n+r+.1)}function Ls(i,e,t,n="sine",s=0,r=.01){if(!Jt)return;let o=Jt.createOscillator(),a=Jt.createGain();o.type=n,o.frequency.value=i,Ud(a,r,e,t,Jt.currentTime+s),o.connect(a).connect(Us),o.start(Jt.currentTime+s),o.stop(Jt.currentTime+s+t+r+.1)}var An={start(i){if(Jt)return Jt.resume();let e=window.AudioContext||window.webkitAudioContext;if(!e)return;Jt=new e,Us=Jt.createGain(),Us.gain.value=Ld?0:.8,Us.connect(Jt.destination),V0=Jt.createBuffer(1,Jt.sampleRate*4,Jt.sampleRate);let t=V0.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1},dust(){for(let i=0;i<4;i++)setTimeout(()=>bn(5200,.5,.03,.1),i*130)},zip(){bn(2600,2,.06,.3)},hum(){Ls(120,.03,.8,"sawtooth")},mute(i){Ld=i,Us&&Us.gain.setTargetAtTime(i?0:.8,Jt.currentTime,.05)},step(i){bn(i?210:140,1.1,.16,.09),bn(1500,.8,.012,.04)},voice(i=3){let e=[118,142,171,131,156,185,124][i%7]*(.94+Math.random()*.14);Ls(e,.035,.07,"triangle",0,.012),bn(e*5,3,.012,.05)},slam(){bn(110,.8,.55,.25,"lowpass"),bn(900,.7,.12,.08)},door(){bn(420,3,.12,.08),setTimeout(()=>bn(150,1.2,.25,.16),260)},ring(){for(let i of[0,.42])for(let e=0;e<6;e++)Ls(e%2?920:780,.022,.05,"sine",i+e*.05)},paper(){bn(3600,.6,.07,.16),setTimeout(()=>bn(4700,.7,.045,.12),90)},click(){bn(2200,3,.08,.035)},bad(){Ls(150,.1,.22,"triangle"),Ls(112,.1,.35,"triangle",.13)},unlock(){bn(900,5,.3,.07),setTimeout(()=>bn(500,3,.35,.12),170),setTimeout(()=>bn(240,7,.13,1.1,"bandpass",.25),330),[220,277,330].forEach((i,e)=>Ls(i,.05,1.8,"triangle",.5+e*.13))},thunder(){bn(95,.7,.5,3.6,"lowpass",.25)},win(){[110,164.8,220,277.2,330].forEach((i,e)=>Ls(i,.07,4,"triangle",e*.22,.05))}};var Nd=`
#d3{--c-bg:rgba(12,8,8,.86);position:fixed;inset:0;z-index:40;background:#0c0808;color:#efe7da;font:16px/1.45 "Courier Prime","Courier New",monospace;overflow:hidden}
#d3>canvas,.d3top,.d3prompt,.d3stick,.d3use{user-select:none;-webkit-user-select:none}
#d3>canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none;cursor:grab}#d3>canvas:active{cursor:grabbing}
#d3 [hidden]{display:none!important}#d3:not(.touch) .d3use,#d3:not(.touch) .d3stick{display:none}
#d3 :focus-visible{outline:3px solid #e2b100;outline-offset:2px}#d3>canvas:focus-visible{outline:none}
.d3acts button,.d3row button,.d3list button,.d3tabs button,.d3who button,.d3use{font:700 16px "Courier Prime","Courier New",monospace;min-height:44px;padding:7px 13px;background:#191111;color:#efe7da;border:2px solid #6d5f58;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-align:center}
.d3acts button:hover,.d3row button:hover:not(:disabled),.d3tabs button:hover{background:#efe7da;color:#191111}.d3row button:disabled,.d3list button:disabled,.d3use:disabled{opacity:.45;cursor:default}
#d3 .d3acts .y,#d3 .d3row .y,#d3 .d3list .y{background:#a5121d;border-color:#a5121d;color:#fff}#d3 .d3acts .y:hover,#d3 .d3row .y:hover:not(:disabled),#d3 .d3list .y:hover:not(:disabled){background:#c8202b}
.d3top{position:absolute;left:12px;right:12px;top:12px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;pointer-events:none}.d3top>*{pointer-events:auto}.d3acts{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}
.d3stat{background:var(--c-bg);padding:9px 14px 10px;min-width:250px}.d3r,.d3r2{display:flex;align-items:center;gap:14px;justify-content:space-between}.d3r b{font:28px/1 "Permanent Marker","Courier Prime",cursive;white-space:nowrap}.d3r2{margin-top:7px;font-size:15px}.hrs{display:flex;align-items:center;gap:3px}.hrs i{width:7px;height:17px;background:#e2b100}.hrs i.off{background:#4a3e3a}.hrs em{font-style:normal;font-size:15px;margin-left:6px;white-space:nowrap}
.pan{display:flex;align-items:center;gap:7px}.pan>i{width:84px;height:9px;background:#3a2c2a;display:block}.pan i i{display:block;height:100%;background:#ff4040}.srch{display:flex;align-items:center;gap:4px;margin-top:9px;padding-top:8px;border-top:1px solid #4a3e3a}.srch i{color:#5e524d;display:flex}.srch i.on{color:#e2b100}.srch em{font-style:normal;font-size:15px;margin-left:7px}
.d3aim{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.4);pointer-events:none}.d3aim.on{width:12px;height:12px;margin:-6px;background:#e2b100}.d3ring{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px;transform:rotate(-90deg);pointer-events:none}
.d3prompt{position:absolute;left:50%;top:calc(50% + 38px);transform:translateX(-50%);background:var(--c-bg);padding:7px 15px 8px;text-align:center;pointer-events:none;width:max-content;max-width:min(440px,92vw)}.d3prompt b{display:block;font:21px/1.2 "Special Elite","Courier Prime",serif}.d3prompt span{color:#e8cf7a;font-size:16px}
.d3help,.d3toast{position:absolute;left:50%;transform:translateX(-50%);background:var(--c-bg);padding:12px 18px;text-align:center;width:max-content;max-width:min(620px,calc(100vw - 24px));pointer-events:none}.d3help{top:17%;line-height:1.6}.d3help b{color:#e2b100}.d3toast{bottom:26px;border-left:6px solid #e2b100;text-align:left}
.d3card{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);width:min(560px,calc(100vw - 24px));background:#efe7da;color:#191111;padding:13px 18px 14px;border-left:9px solid #8a837a;box-shadow:0 14px 40px rgba(0,0,0,.55);animation:d3in .25s;pointer-events:none}@keyframes d3in{from{transform:translate(-50%,18px);opacity:0}}.d3card.ok{border-color:#d9a400}.d3card.sig{border-color:#a5121d}.d3card.wit{border-color:#3f6d8c}.d3card h3{font:21px/1.2 "Special Elite","Courier Prime",serif;margin:0 0 4px;color:#191111}.d3card p{margin:0;font-size:17px}.d3card small{display:block;margin-top:6px;font-size:15px;color:#5c4f48}
.d3sub{position:absolute;left:50%;bottom:40px;transform:translateX(-50%);width:min(700px,calc(100vw - 24px));background:rgba(12,8,8,.92);border-left:8px solid #efe7da;padding:13px 20px}.d3sub b{font:19px/1.2 "Special Elite","Courier Prime",serif}.d3sub p{margin:3px 0 6px;font-size:21px;line-height:1.35}.d3sub small{font-size:15px;color:#c3b5a6}.d3sub.you{border-color:#e2b100}.d3sub.you b{color:#e2b100}.d3sub.act p{font-style:italic}.d3sub.tell{border-color:#ff4040}.d3sub.tell p{color:#ffa79c}
.d3sheet{position:absolute;right:0;top:0;bottom:0;width:min(640px,100vw);background:#0c0808;border-left:3px solid #6d5f58;overflow:auto;overscroll-behavior:contain}.d3sheet.k-cork{width:min(1120px,100vw)}.d3sheet.k-victims,.d3sheet.k-log,.d3sheet.k-desk{width:min(780px,100vw)}
.d3tabs{position:sticky;top:0;z-index:9;display:flex;flex-wrap:wrap;gap:5px;padding:10px 60px 10px 12px;background:#191111;border-bottom:2px solid #6d5f58}#d3 .d3tabs button{padding:5px 10px;font-size:15px;min-height:44px;gap:6px}#d3 .d3tabs [aria-selected=true]{background:#efe7da;color:#191111;border-color:#efe7da}#d3 .d3tabs .cx{position:absolute;right:10px;top:10px;width:44px;padding:0}.d3body{padding:16px 16px 60px}
.d3who{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:14px}#d3 .d3who button{font-size:15px;line-height:1.15;padding:5px 7px}#d3 .d3who .out{opacity:.5;text-decoration:line-through}#d3 .d3who .sus{border-color:#ff4040}#d3 .d3who [aria-pressed=true]{background:#efe7da;color:#191111;opacity:1}
.d3body .lu-tip{display:none}.d3side .side{position:static;width:auto;max-height:none}.d3body .paper{max-width:none}
.d3mid{position:absolute;inset:0;background:rgba(5,2,2,.76);display:grid;place-items:center;padding:16px;overflow:auto}.d3mid>div{background:#efe7da;color:#191111;border-top:10px solid #a5121d;width:min(560px,100%);padding:22px 24px 24px;box-shadow:0 20px 60px #000}.d3mid h2{font:34px/1.1 "Special Elite","Courier Prime",serif;margin:0 0 9px;color:#191111}.d3mid p{margin:0 0 15px;font-size:17px;color:#191111}.d3mid .d3k{margin:0 0 4px;font-size:16px;color:#8f0d17;font-weight:700}.d3mid h3{font:700 18px/1.2 "Courier Prime",monospace;margin:0 0 6px;color:#191111}.d3mid .paper{margin:0 0 14px}.d3row{display:flex;flex-wrap:wrap;gap:8px}.d3row button{flex:1 1 150px}
.d3list{display:grid;gap:8px;margin-bottom:12px;max-height:50vh;overflow:auto}#d3 .d3list button{display:grid;grid-template-columns:1fr auto;gap:0 12px;text-align:left;justify-items:start;padding:10px 14px}.d3list button b{font-size:18px}.d3list button span{grid-column:1;font-weight:400}.d3list button em{grid-column:2;grid-row:1/3;align-self:center;font-style:normal}#d3 .d3list button:not(.y){background:#d8cdbb;color:#191111;border-color:#a99c89}
.d3look{margin-bottom:15px}#d3 .d3look button{flex-direction:column;gap:0;background:#d8cdbb;color:#191111;border-color:#a99c89}#d3 .d3look [aria-pressed=true]{background:#191111;color:#efe7da;border-color:#191111}.d3look small{font-weight:400;font-size:15px}
.d3stick{position:absolute;left:18px;bottom:24px;width:112px;height:112px;border-radius:50%;background:rgba(239,231,218,.1);border:2px solid rgba(239,231,218,.35);pointer-events:none}.d3stick i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:rgba(239,231,218,.5)}
#d3 .d3use{position:absolute;right:18px;bottom:32px;width:88px;height:88px;border-radius:50%;background:#a5121d;border-color:#efe7da;color:#fff;font-size:19px}#d3.touch .d3card,#d3.touch .d3toast,#d3.touch .d3help{bottom:150px;top:auto}
.d3fade{position:absolute;inset:0;background:#0c0808;display:grid;place-content:center;text-align:center;gap:6px;opacity:0;pointer-events:none;transition:opacity .3s;padding:20px}.d3fade.on{opacity:1;pointer-events:auto}.d3fade b{font:44px/1.1 "Permanent Marker","Courier Prime",cursive}.d3fade span{font-size:18px;color:#d8cdbb}
@media(max-width:760px){.d3top{left:8px;right:8px;top:8px;gap:6px}.d3stat{min-width:0;flex:1;padding:7px 10px}.d3r{flex-wrap:wrap;gap:3px 9px}.d3r b{font-size:22px}.d3r2{flex-wrap:wrap;gap:3px 9px}.pan>i{width:44px}.srch{flex-wrap:wrap}.srch em{margin-left:0}.d3acts{width:158px}.d3acts button{flex:1 1 auto;padding:5px 8px;font-size:15px}.d3acts .lbl{display:none}.d3acts .y{flex-basis:100%}.d3body{padding:12px 10px 60px}.d3who{grid-template-columns:repeat(2,minmax(0,1fr))}.d3mid>div{padding:18px 16px}.d3mid h2{font-size:28px}.d3sub{bottom:150px;padding:11px 15px}.d3sub p{font-size:18px}.d3fade b{font-size:34px}}
@media(max-height:480px){.d3acts{flex-wrap:nowrap;width:auto}.d3acts .lbl{display:none}.d3acts .y{flex-basis:auto}.d3prompt{top:calc(50% + 24px);padding:4px 12px}#d3.touch .d3card,#d3.touch .d3toast,#d3.touch .d3help,.d3sub{bottom:12px;width:min(460px,50vw)}.d3stick{width:96px;height:96px}#d3 .d3use{width:76px;height:76px}.d3help{font-size:15px;line-height:1.4!important;padding:8px 12px}.srch{margin-top:5px;padding-top:4px}}
@media(prefers-reduced-motion:reduce){#d3 *{animation:none!important;transition:none!important}}
`;var Ue,je=null,Pt=null,un=!1,Os,Wn,Xn,fn,Rn,$c=0,G0=0,Fd=0,kr=1,oa=0,Hd=!1,es=null,hn=null,Ii=!1,Od=!1,qc=1,j0=0,H0=0,Br=0,zr=0,W0=0,X0={},la="",Or=!1,Jc=null,Kc="sus:0",Zc=0,kd=!1,Bd=!1,Gt=null,Gn=null,Xc=!1,Gd=0,q0=null,Pi=matchMedia("(pointer: coarse)").matches,ts=matchMedia("(prefers-reduced-motion: reduce)").matches,Wd=1.62,Ze={x:0,z:0,yaw:0,pitch:0,ui:null},Fn={},di={x:0,y:0},ht=i=>Os.querySelector(i),yn=i=>Ue.escH(String(i)),Fs={x:!1,y:!1},Xd="mm3d-look";try{let i=JSON.parse(localStorage.getItem(Xd));i&&(Fs.x=i.x===!0,Fs.y=i.y===!0)}catch{}async function $3(i){Ue=i,Ue.calm=ts,Ue.lite=Pi,Os||Z_(),Os.hidden=!1,await Promise.race([Promise.all(['40px "Special Elite"','40px "Permanent Marker"','700 30px "Courier Prime"'].map(e=>document.fonts.load(e))),new Promise(e=>setTimeout(e,1500))]).catch(()=>{}),un=!0,Yd(),An.start(),qd(),Q0(Ue.P.cs?"scene":"office",Ue.P.cs?.v),G0=performance.now(),cancelAnimationFrame($c),$c=requestAnimationFrame(lp),Wn.focus({preventScroll:!0})}function Z3(){un&&(un=!1,cancelAnimationFrame($c),Bs(),Cn(),An.mute(!0),je&&je!==Pt&&je.dispose(),Pt?.dispose(),je=Pt=null,Os.hidden=!0)}var qd=()=>An.mute(!(Ue.SND.on&&Ue.SND.sfx));function Yd(){let i=Ue.P;Gd=Ue.C.seed,W0=i.day,X0={...i.talked},la=i.notice||"",Or=!!i.cs,q0={vs:i.vs.length,saved:i.saved.length,letters:i.letters.length},Jc=null,Kc="sus:0",Gt=null}function Q0(i,e){Cn(),ks(),hn=null,Gt=null,Gn=null,ht(".d3sub").hidden=!0,ht(".d3ring").hidden=!0,je&&je!==Pt&&je.dispose(),i==="office"?(!Pt||Pt.seed!==Ue.C.seed?(Pt?.dispose(),Pt=Pd(Ue,Xn)):Pt.sync(),je=Pt,je.stepUp(-1)):(je=Dd(Ue,e,!Ue.P.done["w"+e],Xn),Ue.P.cs||je.light(!0,!0),Kd()),Object.assign(Ze,je.start),Br=zr=j0=0,es=null,Rn.intensity=i==="office"?0:1,je.scene.add(fn),op(),eu(),Xn.compile(je.scene,fn),Ns(),is(),Z0(),tu()}function $d(i,e,t,n,s){if(Ii)return;Ii=!0,Bs(),Cn();let r=ht(".d3fade");r.innerHTML=`<b>${yn(t)}</b><span>${yn(n)}</span>`,r.classList.add("on"),An.door(),setTimeout(()=>{try{Q0(i,e),s?.()}catch(o){console.error(o)}setTimeout(()=>{r.classList.remove("on"),Ii=!1},ts?50:350)},ts?60:420)}var Y0=i=>$d("office",0,"Homicide",`${Ue.C.city} Police`,i),Zd=i=>{let e=Ue.C.victims[i];$d("scene",i,e.name,`Found ${e.loc}, ${e.district}`)};function J3(){if(!un)return;let i=Ue.P,e=Ue.C;if(qd(),Gd!==e.seed)return Yd(),je&&je!==Pt&&je.dispose(),je=null,Pt?.dispose(),Pt=null,Q0(i.cs?"scene":"office",i.cs?.v);let t=i.notice||"",n=t&&t!==la;if(la=t,i.cs){if(je.kind!=="scene"||je.vi!==i.cs.v){if(!Or)return Or=!0,la=t,Ns(),Zd(i.cs.v)}else Kd();Or=!0}else if(Or)return Or=!1,Ns(),Y0(()=>{t&&Vr(t)});if(i.day!==W0){W0=i.day;let r=q0;return q0={vs:i.vs.length,saved:i.saved.length,letters:i.letters.length},Ns(),Y0(()=>V_(t,r))}Pt&&je===Pt&&Pt.sync();let s=Object.keys(i.talked).find(r=>i.talked[r]&&!X0[r]);if(X0={...i.talked},s!==void 0&&je===Pt)return Ns(),Y_(+s);n&&!hn&&Vr(t),Ze.ui==="sheet"?tp(!0):Ze.ui==="mid"&&ht(".d3mid [data-a]")&&!i.pend&&Cn(),Jd(),Ns(),is()}function Jd(){let i=Ue.P.pend;i&&!Xc?(Xc=!0,Hr(`<p class="d3k">Day ${Ue.P.day}</p><h2>${i.t}</h2><p>${i.x}</p><div class="d3row">${i.c.map((e,t)=>`<button class="${t?"":"y"}" data-a="pev" data-i="${t}">${e}</button>`).join("")}</div>`,1)):!i&&Xc&&(Xc=!1,Cn())}function V_(i,e){let t=Ue.P,n=Ue.C,s=t.vs.length>e.vs?t.vs[t.vs.length-1]:null,r=t.letters.length>e.letters;if(t.pend)return Jd();Hr(`<p class="d3k">Morning, day ${t.day}</p><h2>${s!==null?"Another body":t.saved.length>e.saved?"A life saved":r?"You have mail":"A new day"}</h2>${Ue.paperHTML().replace(/<details[\s\S]*<\/details>/,"")}<p>${i?yn(i):"A quiet night. The coffee is already cold."}</p><div class="d3row">${s!==null?`<button class="y" data-a="scene" data-i="${s}" ${t.hours<Ue.cost("scene")?"disabled":""}>Go to the scene (${Ue.cost("scene")}h)</button>`:""}${r?'<button data-m="sheet:letters">Read the letter</button>':""}<button class="${s===null?"y":""}" data-m="x">Start the day</button></div>`)}var ca=i=>i.clue&&Ue.P.clues.some(e=>e.v===je.vi&&e.src===i.clue.src&&e.text===i.clue.text);function Kd(){if(je.kind!=="scene")return;let i=Ue.P.cs,e=i?i.hit:je.spots.map((n,s)=>ca(n)?s:-1).filter(n=>n>=0),t=Object.values(je.tents).filter(n=>typeof n=="number").length;for(let n of e)if(je.tents[n]===void 0){let s=je.spots[n];s.clue?je.tent(n,++t):s.sig?je.tent(n,"!"):je.tents[n]="-"}if(i?.end&&!je.lit){je.light(!0),je.spots.forEach((s,r)=>{s.clue&&je.tents[r]===void 0&&je.tent(r,"?")}),An.click();let n=je.spots.filter(s=>s.clue).length;setTimeout(()=>{un&&Ue.P.cs?.end&&Vr(t===n?`Lights on. You bagged all ${n}. Clean sweep.`:`Lights on. You bagged ${t} of ${n}. The markers with a ? show what you walked past.`,8)},2600)}}function H_(i){let e=Ue.P.cs,t=i.k,n=i.s;if(!e||e.end||e.hit.includes(t)){(!e||e.hit.includes(t)||e.end)&&J0(n.label,n.clue?ca(n)?n.clue.text:e||!ca(n)?"You walked past something here. The technicians have it now, but it never reached your file.":"":n.sig?G_():n.dud,n.clue&&ca(n)?"ok":n.sig?"sig":"");return}Bs(),hn={t:0,d:ts?.15:.75,low:i.y<.6,done(){Ue.spot(t);let s=Ue.P.cs;s&&(J0(n.clue?n.label:n.sig?"The mark":n.label,s.msg,s.ok===1?"ok":s.ok===2?"sig":""),n.clue?An.zip():An.step(!0))}},ks(),ht(".d3ring").hidden=!1,is()}var G_=()=>Ue.C.victims[je.vi].copy?"The held-back detail is not here. Whoever did this read the papers, but not the file.":`${Ue.C.mo.sig} The same mark as the others.`;function W_(i){let e=Ue.P,t=je.vi,n={witness:"w",autopsy:"a"}[i],s=Ue.cost(i),r={witness:"Witness",autopsy:"Autopsy"}[i],o=Ue.C.victims[t],a=()=>e.clues.find(l=>l.v===t&&l.src===r);if(!e.done[n+t]){if(e.hours<s)return Vr(`That takes ${s} hours and you have ${e.hours} left today.`);if(Ue.act(i,t),!un)return;la=e.notice}let c=a();i==="witness"?An.voice?.():An.paper?.(),J0(i==="witness"?`Witness${c?.who?": "+c.who:""}`:"Autopsy report",c?c.text:e.notice||"The report comes tomorrow morning.",i==="witness"?"wit":"ok",i==="witness"?"Witnesses are right about three times in four.":"")}function jd(){let i=Ue.P;if(!i.cs)return Y0();if(i.cs.end)return Ue.act("csClose");let e=i.cs.max-i.cs.hit.length-(i.cs.miss||0);Hr(`<h2>Leave the scene?</h2><p>You have ${e} search${e===1?"":"es"} left. Rain and sweepers take whatever you leave behind.</p><div class="d3row"><button class="y" data-m="x">Keep looking</button><button data-m="leave">Leave</button></div>`)}var X_={shoe:"What size shoe do you wear?",blood:"Do you know your blood type?",hand:"Which hand do you write with?",habit:"Everybody has a vice. What is yours?",vehicle:"What do you drive?",age:"How old are you?",field:"What kind of work have you done?",hair:"Is that your natural hair?",height:"How tall are you?",build:"How would you describe yourself?",district:"Where do you live?"},q_=(i,e)=>i==="shoe"?`Size ${e}.`:i==="blood"?`Type ${e}.`:i==="hand"?`${e[0].toUpperCase()+e.slice(1)}.`:i==="vehicle"?`A ${e}.`:i==="habit"?`Me? If you must know: ${e.replace(/^(\w+?)s? /,(t,n)=>({smoke:"I smoke ",chew:"I chew ",use:"I use ",eat:"I eat "})[n]||t)}.`:`${e}.`;function Y_(i){let e=Ue.C.suspects[i],t=e.talk,n=e.name;Cn(),Ze.ui="talk",Bs(),Pt.stepUp(i),Gn={x:Ci(i),z:-2.75,y:Pt.headY(i)-.06},ks(),ht(".d3toast").hidden=!0,ht(".d3help").hidden=!0,Gt={i,n:0,lines:[["You",X_[t.trait]||`Tell me about your ${Ue.TL[t.trait].toLowerCase()}.`,"you"],[n,q_(t.trait,String(t.claim)),""],["You","You describe the scene, and leave one detail out.","you act"],[n,t.react,"act"],...t.slip?[[n,"They mentioned the held-back detail before you did. It was never released.","tell act"]]:[],["Your notes",Ue.P.dug[i]?t.claim!==e[t.trait]?`Their records say otherwise. ${n} lied to you.`:"The answer matches their records.":"A background check would show whether that answer was true.",Ue.P.dug[i]&&t.claim!==e[t.trait]?"tell act":"act"]]},Qd()}function Qd(){let i=Gt.lines[Gt.n];Pt.talk(Gt.i,{talk:i[2]===""?Math.min(3.2,.7+String(i[1]).length*.06):0});let e=ht(".d3sub");e.className="d3sub "+i[2],e.hidden=!1,e.innerHTML=`<b>${yn(i[0])}</b><p>${yn(i[1])}</p><small>${Pi?"Tap":"Press E"} ${Gt.n<Gt.lines.length-1?"to go on":"to finish"}</small>`,/you/.test(i[2])||An.voice?.(),/tell/.test(i[2])&&An.bad?.(),Ns(),is()}function $0(){if(++Gt.n<Gt.lines.length)return Qd();let i=Gt.i;Gt=null,Gn=null,Pt.talk(-1),Pt.stepUp(-1),ht(".d3sub").hidden=!0,Ze.ui=null,ns("sus:"+i)}var $_=[["sus","Suspects","build"],["victims","Victims","scene"],["cork","Board","board"],["log","Evidence","blood"],["letters","Letters","letter"],["tonight","Tonight","night"],["desk","Desk","bg"]];function Z_(){document.head.insertAdjacentHTML("beforeend",`<style>${Nd}</style>`),document.body.insertAdjacentHTML("beforeend",`<div id="d3"><canvas tabindex="0" aria-label="The case in 3D. W A S D to walk, drag or arrow keys to look, E to use what you are looking at."></canvas>
  <div class="d3aim"></div><svg class="d3ring" viewBox="0 0 64 64" hidden aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(0,0,0,.5)" stroke-width="7"/><circle class="p" cx="32" cy="32" r="27" fill="none" stroke="#e2b100" stroke-width="6" pathLength="100" stroke-dasharray="0 100"/></svg><div class="d3prompt" hidden></div>
  <div class="d3stick" aria-hidden="true"><i></i></div><button class="d3use">Use</button><div class="d3top"><div class="d3stat"></div><div class="d3acts"></div></div><div class="d3help" hidden></div><div class="d3toast" role="status" hidden></div><div class="d3card" role="status" hidden></div><div class="d3sub" role="status" hidden></div>
  <aside class="d3sheet" aria-label="Case file" hidden></aside><div class="d3mid" role="dialog" aria-modal="true" hidden></div><div class="d3fade" aria-live="polite"></div></div>`),Os=document.getElementById("d3"),Os.classList.toggle("touch",Pi),Wn=ht("canvas"),kr=Math.min(devicePixelRatio||1,Pi?1.5:2),Xn=new wc({canvas:Wn,antialias:!0,powerPreference:"high-performance"}),Xn.toneMapping=Fo,Xn.toneMappingExposure=1.02,Xn.shadowMap.enabled=!0,Xn.shadowMap.type=bs,fn=new zt(66,1,.05,260),fn.rotation.order="YXZ",Rn=new Sr(16773590,0,17,.46,.7,1.25),Rn.position.set(.18,-.2,.1),Rn.target.position.set(0,0,-5),Rn.castShadow=!0,Rn.shadow.mapSize.set(1024,1024),Rn.shadow.bias=-.002,Rn.shadow.camera.near=.3,Rn.shadow.camera.far=16,fn.add(Rn,Rn.target),addEventListener("resize",()=>un&&eu()),eb()}function eu(){let i=innerWidth,e=innerHeight;Xn.setPixelRatio(kr),Xn.setSize(i,e,!1),fn.aspect=i/e,ep()}function ep(){fn.fov=(innerWidth<innerHeight?78:66)*qc,fn.updateProjectionMatrix()}var tu=()=>Xn.render(je.scene,fn);function Z0(){let i=ht(".d3help"),e=je.kind==="scene";if(e?Bd||!Ue.P.cs:kd)return i.hidden=!0;e?Bd=!0:kd=!0,i.innerHTML=e?`Sweep your flashlight around. Something that <b>glints</b> is worth a closer look.<br>${Pi?"<b>Tap it</b> or press the round button":"Press <b>E</b>"} to search it. You have <b>${Ue.P.cs.max} searches</b>.`:`${Pi?"Left thumb walks, right thumb looks around.<br><b>Tap</b> something, or press the round button, to use it.":"<b>W A S D</b> to walk, <b>drag</b> to look around, <b>E</b> to use what you look at."}<br>Your twelve suspects are behind the glass. The door takes you to the crime scenes.`,i.hidden=!1,clearTimeout(Z0.t),Z0.t=setTimeout(()=>i.hidden=!0,11e3)}var aa=(i,e=20)=>Ue.ic(i,e),J_='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg>';function Ns(){let i=Ue.P,e=i.cs,t=Math.max(Ue.maxHours(),i.hours),n=e?e.max-e.hit.length-(e.miss||0):0,s=je?.kind==="scene";ht(".d3stat").innerHTML=`<div class="d3r"><b>Day ${i.day}</b><span class="hrs" aria-label="${i.hours} hours left today">${Array.from({length:t},(r,o)=>`<i class="${o<i.hours?"":"off"}"></i>`).join("")}<em>${i.hours}h left</em></span></div><div class="d3r2"><span>${Ue.dead()} of ${Ue.D().max} dead</span><span class="pan" aria-label="Panic ${i.panic}%">Panic <i><i style="width:${i.panic}%"></i></i></span></div>${e?`<div class="srch" aria-label="${n} searches left">${Array.from({length:e.max},(r,o)=>`<i class="${o<n&&!e.end?"on":""}">${aa("scene",20)}</i>`).join("")}<em>${e.end?"Search over":n+" searches left"}</em></div>`:""}`,ht(".d3acts").innerHTML=`${s?`<button class="${e&&!e.end?"":"y"}" data-m="leave?">Back to the office</button>`:`<button class="y" data-m="where">${aa("scene")}Crime scenes</button>`}<button data-m="file" aria-label="Case file">${aa("bg")}<span class="lbl">Case file</span></button>${e?"":`<button data-m="end" aria-label="End the day">${aa("night")}<span class="lbl">End the day</span></button>`}<button data-m="controls" aria-label="Controls and menu">${J_}<span class="lbl">Menu</span></button>`}function Vr(i,e=6){let t=ht(".d3toast");t.textContent=i,t.hidden=!1,clearTimeout(Vr.t),Vr.t=setTimeout(()=>t.hidden=!0,e*1e3+i.length*18)}function J0(i,e,t,n){let s=ht(".d3card");s.className="d3card "+(t||""),s.innerHTML=`<h3>${yn(i)}</h3><p>${yn(e)}</p>${n?`<small>${yn(n)}</small>`:""}`,s.hidden=!1,s.style.animation="none",s.offsetWidth,s.style.animation="",Zc=11+e.length*.03,ht(".d3toast").hidden=!0,ht(".d3help").hidden=!0}function ks(){Zc=0,ht(".d3card").hidden=!0}var Bs=()=>{for(let e in Fn)Fn[e]=!1;di.x=di.y=0,Br=zr=0;let i=ht(".d3stick i");i&&(i.style.transform="")};function Cn(){Ze.ui!=="talk"&&(Ze.ui=null,Jc=null,ht(".d3sheet").hidden=!0,ht(".d3sheet").innerHTML="",ht(".d3mid").hidden=!0,ht(".d3mid").innerHTML="",un&&Wn.focus({preventScroll:!0}),je&&is())}function Hr(i){Cn(),ht(".d3toast").hidden=!0,ks(),Ze.ui="mid",Bs();let e=ht(".d3mid");e.innerHTML=`<div>${i}</div>`,e.hidden=!1,e.scrollTop=0,e.querySelector("button.y,button")?.focus({preventScroll:!0}),is()}function ns(i){!un||Gt||(Cn(),Ze.ui="sheet",Bs(),Jc=Kc=i,ks(),ht(".d3help").hidden=!0,An.paper?.(),tp(),is())}function tp(i){let e=ht(".d3sheet"),[t,n]=Jc.split(":"),s=e.scrollTop,r=document.activeElement,o=i&&e.contains(r)&&r.dataset.a?`[data-a="${r.dataset.a}"]${r.dataset.i!==void 0?`[data-i="${CSS.escape(r.dataset.i)}"]`:""}`:"",a=+n||0,c=Ue.C,l=t==="sus"?`<div class="d3who">${c.suspects.map((m,x)=>`<button data-m="sheet:sus:${x}" aria-pressed="${x===a}" class="${Ue.isOut(x)?"out":""} ${Ue.P.tags[x]==="sus"?"sus":""}">${yn(m.name)}</button>`).join("")}</div>${Ue.folderHTML(a)}`:t==="cork"?Ue.corkTab():t==="victims"?Ue.victimsTab():t==="log"?Ue.logTab():t==="letters"?Ue.lettersTab():t==="paper"?Ue.paperHTML():t==="desk"?Ue.deskTab():`<div class="d3side">${Ue.side()}</div>`,h=m=>m.replace(/class="pt[^"]*"/,""),f=Pt?c.suspects.map(m=>h(Ue.portrait(m))):[],d=l.replace(/<svg class="pt[\s\S]*?<\/svg>/g,m=>{let x=f.indexOf(h(m)),E=x>=0&&Pt.photo(x);return E?`<img class="${/class="([^"]*)"/.exec(m)[1]}" alt="" src="${E}">`:m});e.className="d3sheet k-"+t,e.innerHTML=`<div class="d3tabs" role="tablist">${$_.map(([m,x,E])=>`<button role="tab" aria-selected="${m===t}" data-m="sheet:${m}">${aa(E,18)}${x}</button>`).join("")}<button class="cx" data-m="x" aria-label="Close the case file">\u2715</button></div><div class="d3body">${d}</div>`,e.hidden=!1,e.scrollTop=i?s:0,t==="cork"&&requestAnimationFrame(Ue.drawStrings),o?e.querySelector(o)?.focus({preventScroll:!0}):i||e.querySelector(".cx").focus({preventScroll:!0})}function K3(i){let e=Ue.sel;ns(i==="suspects"?"sus:"+(e&&e[0]==="s"?e.slice(1):0):i)}function np(){let i=Ue.P,e=Ue.C,t=Ue.cost("scene");Hr(`<h2>Where to?</h2><p>Searching a scene takes ${t} hours. You have ${i.hours} left today.</p><div class="d3list">${i.vs.slice().reverse().map(n=>{let s=e.victims[n],r=i.done["s"+n];return`<button ${r?`data-m="visit:${n}"`:`class="y" data-a="scene" data-i="${n}" ${i.hours<t?"disabled":""}`}><b>${yn(s.name)}</b><span>${yn(s.loc)}, ${yn(s.district)}</span><em>${r?"Searched. Look again, free":`Search it, ${t}h`}</em></button>`}).join("")}</div><div class="d3row"><button data-m="x">Stay here</button></div>`)}function ip(){let i=Ue.P;Hr(`<h2>End day ${i.day}?</h2><p>${i.hours>=2?`You still have ${i.hours} hours to spend.`:"There is not much day left."} Tonight: ${i.stake===null?"nobody is being watched":`you watch ${yn(Ue.C.suspects[i.stake].name)}`}, ${i.patrol?`extra patrols cover ${yn(i.patrol)}`:"no extra patrols"}.</p><div class="d3row"><button class="y" data-a="endDay">End the day</button>${i.stake===null||!i.patrol?'<button data-m="sheet:tonight">Plan tonight</button>':""}<button data-m="x">Not yet</button></div>`)}function sp(i){let e=(t,n,s,r)=>`<h3>${n}</h3><div class="d3row d3look" role="group" aria-label="${n}">${[[0,"Not inverted",s],[1,"Inverted",r]].map(([o,a,c])=>`<button data-look="${t}${o}" aria-pressed="${Fs[t]===!!o}">${a}<small>${c}</small></button>`).join("")}</div>`;Hr(`<h2>Controls</h2>${e("y","Looking up and down","Drag up to look up","Drag up to look down")}${e("x","Looking left and right","Drag right to look right","Drag right to look left")}<p class="d3keys">${Pi?"Left thumb walks, right thumb looks. Tap something or press the round button to use it.":"<b>W A S D</b> walk, <b>Shift</b> hurry, <b>E</b> use, <b>N</b> case file, <b>Esc</b> close."}</p><div class="d3row"><button data-a="sndToggle">Sound: ${Ue.SND.on?"on":"off"}</button><button data-m="classic">Classic view</button><button data-a="menu">Main menu</button><button class="y" data-m="x">Done</button></div>`),i&&ht(`[data-look="${i}"]`)?.focus()}function rp(i){if(Ii)return;let[e,...t]=i.split(":");e==="x"?Cn():e==="sheet"?ns(t.length>1?t.join(":"):t[0]==="sus"?"sus:0":t[0]):e==="where"?np():e==="end"?ip():e==="controls"?sp():e==="file"?Ze.ui==="sheet"?Cn():ns(Kc):e==="visit"?Zd(+t[0]):e==="classic"?Ue.classic():e==="leave?"?hn||jd():e==="leave"&&(Cn(),Ue.act("csEnd",void 0,1),Ue.act("csClose"))}function op(){let i=hn?.low&&!ts?Math.sin(Math.min(1,hn.t/hn.d)*Math.PI)*.4:0;fn.position.set(Ze.x,Wd-i+(ts?0:Math.sin(j0*2)*.02),Ze.z),fn.rotation.set(Ze.pitch,Ze.yaw,0)}function ap(i){if(Fd+=i,!Ze.ui&&!hn&&!Ii){let e=(Fn.w?1:0)-(Fn.s?1:0)-di.y,t=(Fn.d?1:0)-(Fn.a?1:0)+di.x;Ze.yaw+=((Fn.arrowleft?1:0)-(Fn.arrowright?1:0))*i*2,Ze.pitch=Math.max(-1.35,Math.min(1.2,Ze.pitch+((Fn.arrowup?1:0)-(Fn.arrowdown?1:0))*i*1.5));let n=Math.max(1,Math.hypot(e,t)),s=Fn.shift?4.1:2.6;e=e/n*s,t=t/n*s;let r=Math.cos(Ze.yaw),o=Math.sin(Ze.yaw),a=1-Math.exp(-i*11);Br+=(t*r-e*o-Br)*a,zr+=(-t*o-e*r-zr)*a;let c=Ze.x,l=Ze.z,h=Ze.x+Br*i,f=Ze.z+zr*i;je.free(h,Ze.z)?Ze.x=h:Br=0,je.free(Ze.x,f)?Ze.z=f:zr=0;let d=Math.hypot(Ze.x-c,Ze.z-l);j0+=d*2.1,H0+=d,H0>.78&&(H0=0,An.step(je.floor==="tile"))}if(Gn){let e=ts?1:1-Math.exp(-i*3.4);Ze.x+=(Gn.x-Ze.x)*e,Ze.z+=(Gn.z-Ze.z)*e;let t=Math.atan2(-(Gn.x-Ze.x),-(-4.35-Ze.z))-Ze.yaw;t=Math.atan2(Math.sin(t),Math.cos(t)),Ze.yaw+=t*e,Ze.pitch+=(Math.atan2(Gn.y-Wd,1.6)-Ze.pitch)*e}if((!!Gn!==Od||Math.abs(qc-(Gn?.8:1))>.002)&&(Od=!!Gn,qc+=((Gn?.8:1)-qc)*(ts?1:1-Math.exp(-i*3)),ep()),hn){hn.t+=i;let e=Math.min(1,hn.t/hn.d);if(ht(".d3ring .p").setAttribute("stroke-dasharray",`${e*100} 100`),e>=1){let t=hn;if(hn=null,ht(".d3ring").hidden=!0,t.done(),!un)return}}op(),fn.updateMatrixWorld(),fn.getWorldDirection(K0),je.kind==="scene"&&(Rn.intensity+=((je.lit?2:/wit|aut/.test(es?.kind)?9:Ue.dim?30:52)-Rn.intensity)*Math.min(1,i*5)),je.update(Fd,i,fn,K0),j_(),Zc>0&&(Zc-=i)<=0&&ks()}function lp(i){if(!un)return;$c=requestAnimationFrame(lp);let e=(i-G0)/1e3;if(G0=i,Hd)return;let t=Math.min(e,.25);for(;t>1e-4&&un;){let n=Math.min(t,.03333333333333333);ap(n),t-=n}un&&(e>.036&&e<1?oa++:oa=Math.max(0,oa-1),oa>45&&kr>.6&&(kr=Math.max(.6,kr*.8),oa=0,eu(),kr<1&&(Rn.castShadow=!1)),Ue.playing()||tu())}var K0=new B,zd=new No,Vd=new Re,K_=i=>i.kind==="witness"&&je.tookW||i.kind==="spot"&&!Ue.P.cs&&!i.s.sig&&i.s.dud===void 0&&!ca(i.s);function cp(i,e=0){let t=fn.position,n=null,s=1e9;for(let r of je.picks){if(K_(r))continue;let o=r.x-t.x,a=r.y-t.y,c=r.z-t.z,l=Math.hypot(o,a,c);if(Math.hypot(o,c)>r.reach+r.r*.5)continue;let h=Math.acos(Math.max(-1,Math.min(1,(o*i.x+a*i.y+c*i.z)/l))),f=Math.atan2(r.r,l)+.035+e;if(h>f)continue;let d=h/f*.5+l*.06+r.r*.5;d<s&&(s=d,n=r)}return n}function j_(){let i=Ze.ui||hn||Ii?null:cp(K0);i!==es&&(es=i,is())}function Q_(i){let e=Ue.P,t=e.cs,n=Pi?"Tap":"E";if(i.kind==="spot")return!t||t.end||t.hit.includes(i.k)?`${n}: look again`:`${n}: search here`;if(i.kind==="witness")return e.done["w"+je.vi]?`${n}: hear it again`:`${n}: talk to them (${Ue.cost("witness")}h)`;if(i.kind==="autopsy")return e.done["a"+je.vi]?`${n}: read the report again`:`${n}: ask for the autopsy (${Ue.cost("autopsy")}h)`;if(i.kind==="leave")return`${n}: back to the office`;if(i.kind==="sus"){let s=Ue.C.suspects[i.i];return`${yn(s.occ)}, ${s.age}. ${n}: open their file`}return i.kind==="where"?`${n}: choose a crime scene`:i.kind==="end"?`${n}: go home`:`${n}: look`}function is(){let i=ht(".d3prompt"),e=Ze.ui||hn?null:es;ht(".d3aim").classList.toggle("on",!!e),ht(".d3aim").hidden=!!Ze.ui,i.hidden=!e,ht(".d3use").disabled=!e&&!Gt,e&&(i.innerHTML=`<b>${yn(e.name)}</b><span>${Q_(e)}</span>`)}function Yc(i=es){if(Gt)return $0();Ze.ui||hn||Ii||!i||(i.kind==="spot"?H_(i):i.kind==="witness"||i.kind==="autopsy"?W_(i.kind):i.kind==="leave"?jd():i.kind==="sus"?ns("sus:"+i.i):i.kind==="where"?np():i.kind==="end"?ip():ns(i.sheet))}function eb(){let i={},t=null,n=null;addEventListener("keydown",r=>{if(!un||Ue.playing()||r.ctrlKey||r.metaKey||r.altKey||/INPUT|TEXTAREA|SELECT/.test(r.target.tagName))return;let o=r.key.toLowerCase();if(o==="escape"){Ze.ui&&Ze.ui!=="talk"&&!Ue.P.pend&&Cn();return}if(o==="n"&&!r.repeat&&!Gt&&!Ii&&Ze.ui!=="mid")return Ze.ui==="sheet"?Cn():ns(Kc);if(!(Ze.ui&&!Gt)){if(o==="e"||o==="enter"&&(Gt||r.target===Wn)){r.preventDefault(),r.repeat||Yc();return}/^arrow/.test(o)&&r.preventDefault(),Fn[o]=!0}}),addEventListener("keyup",r=>{Fn[r.key.toLowerCase()]=!1}),addEventListener("blur",()=>un&&Bs()),Wn.addEventListener("pointerdown",r=>{if(un){if(Gt&&r.pointerType!=="mouse")return $0();if(!Ze.ui){if(Wn.setPointerCapture?.(r.pointerId),r.pointerType!=="mouse"&&r.clientX<innerWidth*.42&&r.clientY>innerHeight*.4&&t===null){t=r.pointerId,n=[r.clientX,r.clientY],i[r.pointerId]={x:r.clientX,y:r.clientY,m:0,t:performance.now(),st:1};return}i[r.pointerId]={x:r.clientX,y:r.clientY,m:0,t:performance.now()}}}}),Wn.addEventListener("pointermove",r=>{let o=i[r.pointerId];if(!o||Ze.ui)return;let a=r.clientX-o.x,c=r.clientY-o.y;if(o.m+=Math.abs(a)+Math.abs(c),o.x=r.clientX,o.y=r.clientY,o.st){let h=(r.clientX-n[0])/46,f=(r.clientY-n[1])/46,d=Math.max(1,Math.hypot(h,f));di.x=h/d,di.y=f/d,ht(".d3stick i").style.transform=`translate(${di.x*33}px,${di.y*33}px)`;return}let l=r.pointerType==="mouse"?.0042:.0042*1.35;Ze.yaw-=a*l*(Fs.x?-1:1),Ze.pitch=Math.max(-1.35,Math.min(1.2,Ze.pitch-c*l*(Fs.y?-1:1)))});let s=r=>{let o=i[r.pointerId];if(o&&(delete i[r.pointerId],o.st&&(t=null,di.x=di.y=0,ht(".d3stick i").style.transform=""),r.type==="pointerup"&&r.pointerType!=="mouse"&&o.m<12&&performance.now()-o.t<450)){Vd.set(r.clientX/innerWidth*2-1,1-r.clientY/innerHeight*2),zd.setFromCamera(Vd,fn);let a=cp(zd.ray.direction,.07);a?(es=a,Yc(a)):ks()}};for(let r of["touchstart","touchmove"])Wn.addEventListener(r,o=>o.cancelable&&o.preventDefault(),{passive:!1});Wn.addEventListener("pointerup",s),Wn.addEventListener("pointercancel",s),Wn.addEventListener("contextmenu",r=>r.preventDefault()),ht(".d3use").addEventListener("click",()=>Yc()),ht(".d3sub").addEventListener("click",()=>Pi&&Gt&&$0()),Os.addEventListener("click",r=>{let o=r.target.closest("[data-look]");if(o){Fs[o.dataset.look[0]]=o.dataset.look[1]==="1";try{localStorage.setItem(Xd,JSON.stringify(Fs))}catch{}return sp(o.dataset.look)}let a=r.target.closest("[data-m]");a&&!a.disabled?rp(a.dataset.m):r.target===ht(".d3mid")&&!Ue.P.pend&&Cn()})}window.__d3={st:Ze,get camera(){return fn},get W(){return je},get target(){return es},get ui(){return Ze.ui},get talk(){return Gt},get moving(){return Ii},use:Yc,openSheet:ns,doMenu:rp,manual:i=>Hd=i,advance:i=>{for(let e=i/1e3;e>0&&un;e-=1/30)ap(1/30)},draw:()=>tu(),info:()=>Xn.info.render};export{Z3 as close,K3 as gotoTab,$3 as open,ns as openSheet,J3 as sync};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
