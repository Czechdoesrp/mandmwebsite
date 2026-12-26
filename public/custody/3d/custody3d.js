var Zd=0,ru=1,Jd=2;var ks=1,Kd=2,Vr=3,zi=0,on=1,Bt=2,Si=0,Ls=1,Yi=2,ou=3,au=4,jd=5;var cs=100,Qd=101,ef=102,tf=103,nf=104,sf=200,rf=201,of=202,af=203,al=204,ll=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,cl=0,hl=1,ul=2,Ns=3,dl=4,fl=5,pl=6,ml=7,ql=0,xf=1,_f=2,hi=0,lu=1,cu=2,hu=3,jo=4,uu=5,du=6,fu=7;var pu=300,xs=301,Bs=302,$l=303,Yl=304,Qo=306,hs=1e3,xi=1001,gl=1002,pn=1003,yf=1004;var ea=1005;var ln=1006,Zl=1007;var _s=1008;var Un=1009,mu=1010,gu=1011,Hr=1012,Jl=1013,ui=1014,ei=1015,wi=1016,Kl=1017,jl=1018,Gr=1020,xu=35902,_u=35899,yu=1021,vu=1022,ti=1023,yi=1026,ys=1027,Ql=1028,ec=1029,zs=1030,tc=1031;var nc=1033,ta=33776,na=33777,ia=33778,sa=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37488,uc=37489,dc=37490,fc=37491,pc=37808,mc=37809,gc=37810,xc=37811,_c=37812,yc=37813,vc=37814,bc=37815,Mc=37816,Sc=37817,wc=37818,Tc=37819,Ec=37820,Ac=37821,Rc=36492,Cc=36494,Ic=36495,Pc=36283,Dc=36284,Lc=36285,Nc=36286;var _o=2300,xl=2301,ol=2302,qh=2303,$h=2400,Yh=2401,Zh=2402;var vf=3200;var Uc=0,bf=1,Zi="",en="srgb",Us="srgb-linear",yo="linear",Lt="srgb";var Ds=7680;var Jh=519,Mf=512,Sf=513,wf=514,Fc=515,Tf=516,Ef=517,Oc=518,Af=519,_l=35044;var bu="300 es",li=2e3,Sr=2001;function _p(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=vo("canvas");return i.style.display="block",i}var gd={},wr=null;function bo(...i){let e="THREE."+i.shift();wr?wr("log",e,...i):console.log(e,...i)}function Cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function dt(...i){i=Cf(i);let e="THREE."+i.shift();if(wr)wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Cf(i);let e="THREE."+i.shift();if(wr)wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mo(...i){let e=i.join(" ");e in gd||(gd[e]=!0,dt(...i))}function If(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pf={[cl]:hl,[ul]:pl,[dl]:ml,[Ns]:fl,[hl]:cl,[pl]:ul,[ml]:dl,[fl]:Ns},Vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,So=180/Math.PI;function ki(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function vp(i,e){return(i%e+e)%e}function _h(i,e,t){return(1-t)*i+t*e}function gi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*_;m<0&&(d=-d,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);p=Math.sin(p*x)/M,a=Math.sin(a*x)/M,l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+_*a}else{l=l*p+d*a,c=c*p+f*a,h=h*p+g*a,u=u*p+_*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new U,xd=new Jt,_t=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],M=s[4],S=s[7],R=s[2],T=s[5],N=s[8];return r[0]=o*_+a*x+l*R,r[3]=o*m+a*M+l*T,r[6]=o*p+a*S+l*N,r[1]=c*_+h*x+u*R,r[4]=c*m+h*M+u*T,r[7]=c*p+h*S+u*N,r[2]=d*_+f*x+g*R,r[5]=d*m+f*M+g*T,r[8]=d*p+f*S+g*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vh.makeScale(e,t)),this}rotate(e){return this.premultiply(vh.makeRotation(-e)),this}translate(e,t){return this.premultiply(vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vh=new _t,_d=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Mo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Mo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Us]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:_d,fromXYZ:yd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:_d,fromXYZ:yd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Et=bp();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=vo("canvas")),rr.width=e.width,rr.height=e.height;let s=rr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mp=0,Tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ki(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bh(s[o].image)):r.push(bh(s[o]))}else r=bh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}var Sp=0,Mh=new U,Cn=class i extends Vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xi,s=xi,r=ln,o=_s,a=ti,l=Un,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ki(),this.name="",this.source=new Tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case gl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case gl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=pu;Cn.DEFAULT_ANISOTROPY=1;var $t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,S=(f+1)/2,R=(p+1)/2,T=(h+d)/4,N=(u+_)/4,y=(g+m)/4;return M>S&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=N/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=T/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=N/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends Vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:n.depth},r=new Cn(s),o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Tr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends vl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mt=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wp,e,Tp)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),is.crossVectors(n,Vn),is.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),is.crossVectors(n,Vn)),is.normalize(),Pa.crossVectors(Vn,is),s[0]=is.x,s[4]=Pa.x,s[8]=Vn.x,s[1]=is.y,s[5]=Pa.y,s[9]=Vn.y,s[2]=is.z,s[6]=Pa.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],M=n[7],S=n[11],R=n[15],T=s[0],N=s[4],y=s[8],w=s[12],V=s[1],C=s[5],H=s[9],$=s[13],B=s[2],F=s[6],q=s[10],k=s[14],D=s[3],z=s[7],le=s[11],be=s[15];return r[0]=o*T+a*V+l*B+c*D,r[4]=o*N+a*C+l*F+c*z,r[8]=o*y+a*H+l*q+c*le,r[12]=o*w+a*$+l*k+c*be,r[1]=h*T+u*V+d*B+f*D,r[5]=h*N+u*C+d*F+f*z,r[9]=h*y+u*H+d*q+f*le,r[13]=h*w+u*$+d*k+f*be,r[2]=g*T+_*V+m*B+p*D,r[6]=g*N+_*C+m*F+p*z,r[10]=g*y+_*H+m*q+p*le,r[14]=g*w+_*$+m*k+p*be,r[3]=x*T+M*V+S*B+R*D,r[7]=x*N+M*C+S*F+R*z,r[11]=x*y+M*H+S*q+R*le,r[15]=x*w+M*$+S*k+R*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],x=l*f-c*d,M=a*f-c*u,S=a*d-l*u,R=o*f-c*h,T=o*d-l*h,N=o*u-a*h;return t*(_*x-m*M+p*S)-n*(g*x-m*R+p*T)+s*(g*M-_*R+p*N)-r*(g*S-_*T+m*N)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],x=t*a-n*o,M=t*l-s*o,S=t*c-r*o,R=n*l-s*a,T=n*c-r*a,N=s*c-r*l,y=h*_-u*g,w=h*m-d*g,V=h*p-f*g,C=u*m-d*_,H=u*p-f*_,$=d*p-f*m,B=x*$-M*H+S*C+R*V-T*w+N*y;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/B;return e[0]=(a*$-l*H+c*C)*F,e[1]=(s*H-n*$-r*C)*F,e[2]=(_*N-m*T+p*R)*F,e[3]=(d*T-u*N-f*R)*F,e[4]=(l*V-o*$-c*w)*F,e[5]=(t*$-s*V+r*w)*F,e[6]=(m*S-g*N-p*M)*F,e[7]=(h*N-d*S+f*M)*F,e[8]=(o*H-a*V+c*y)*F,e[9]=(n*V-t*H-r*y)*F,e[10]=(g*T-_*S+p*x)*F,e[11]=(u*S-h*T-f*x)*F,e[12]=(a*w-o*C-l*y)*F,e[13]=(t*C-n*w+s*y)*F,e[14]=(_*M-g*R-m*x)*F,e[15]=(h*R-u*M+d*x)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,x=l*c,M=l*h,S=l*u,R=n.x,T=n.y,N=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+S)*R,s[2]=(g-M)*R,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(d+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+M)*N,s[9]=(m-x)*N,s[10]=(1-(d+_))*N,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let o=or.set(s[0],s[1],s[2]).length(),a=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ri.copy(this);let c=1/o,h=1/a,u=1/l;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=li,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Sr)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=li,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===li)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Sr)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new U,ri=new Mt,wp=new U(0,0,0),Tp=new U(1,1,1),is=new U,Pa=new U,Vn=new U,vd=new Mt,bd=new Jt,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bd.setFromEuler(this),this.setFromQuaternion(bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ep=0,Md=new U,ar=new Jt,Di=new Mt,Da=new U,so=new U,Ap=new U,Rp=new Jt,Sd=new U(1,0,0),wd=new U(0,1,0),Td=new U(0,0,1),Ed={type:"added"},Cp={type:"removed"},lr={type:"childadded",child:null},Sh={type:"childremoved",child:null},Kt=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Pn,n=new Jt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new _t}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Td,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Td,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Da.copy(e):Da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(so,Da,this.up):Di.lookAt(Da,so,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Di),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),lr.child=e,this.dispatchEvent(lr),lr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cp),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),lr.child=e,this.dispatchEvent(lr),lr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,Ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new U(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var At=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},La={h:0,s:0,l:0};function wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Et.workingColorSpace){return this.r=e,this.g=t,this.b=n,Et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Et.workingColorSpace){if(e=vp(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=wh(o,r,e+1/3),this.g=wh(o,r,e),this.b=wh(o,r,e-1/3)}return Et.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Et.workingToColorSpace(Mn.copy(this),e),Math.round(St(Mn.r*255,0,255))*65536+Math.round(St(Mn.g*255,0,255))*256+Math.round(St(Mn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=en){Et.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(La);let n=_h(ss.h,La.h,t),s=_h(ss.s,La.s,t),r=_h(ss.l,La.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new pt;pt.NAMES=Df;var To=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new pt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vi=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new U,Li=new U,Th=new U,Ni=new U,cr=new U,hr=new U,Ad=new U,Eh=new U,Ah=new U,Rh=new U,Ch=new $t,Ih=new $t,Ph=new $t,Oi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Li.subVectors(n,t),Th.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Li),l=oi.dot(Th),c=Li.dot(Li),h=Li.dot(Th),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(o,Ni.y),l.addScaledVector(a,Ni.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ch.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Ch.fromBufferAttribute(e,t),Ih.fromBufferAttribute(e,n),Ph.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ch,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Li.subVectors(e,t),oi.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),oi.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;cr.subVectors(s,n),hr.subVectors(r,n),Eh.subVectors(e,n);let l=cr.dot(Eh),c=hr.dot(Eh);if(l<=0&&c<=0)return t.copy(n);Ah.subVectors(e,s);let h=cr.dot(Ah),u=hr.dot(Ah);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(cr,o);Rh.subVectors(e,r);let f=cr.dot(Rh),g=hr.dot(Rh);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(hr,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Ad.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Ad,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Na.copy(n.boundingBox)),Na.applyMatrix4(e.matrixWorld),this.union(Na)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),Ua.subVectors(this.max,ro),ur.subVectors(e.a,ro),dr.subVectors(e.b,ro),fr.subVectors(e.c,ro),rs.subVectors(dr,ur),os.subVectors(fr,dr),Rs.subVectors(ur,fr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Rs.z,Rs.y,rs.z,0,-rs.x,os.z,0,-os.x,Rs.z,0,-Rs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Rs.y,Rs.x,0];return!Dh(t,ur,dr,fr,Ua)||(t=[1,0,0,0,1,0,0,0,1],!Dh(t,ur,dr,fr,Ua))?!1:(Fa.crossVectors(rs,os),t=[Fa.x,Fa.y,Fa.z],Dh(t,ur,dr,fr,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new U,new U,new U,new U,new U,new U,new U,new U],ai=new U,Na=new bi,ur=new U,dr=new U,fr=new U,rs=new U,os=new U,Rs=new U,ro=new U,Ua=new U,Fa=new U,Cs=new U;function Dh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=e.dot(Cs),c=t.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qt=new U,Oa=new Re,Pp=0,nn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var Eo=class extends nn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ao=class extends nn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends nn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dp=new bi,oo=new U,Lh=new U,Hi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(Lh)),this.expandByPoint(oo.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Lp=0,Kn=new Mt,Nh=new Kt,pr=new U,Hn=new bi,ao=new bi,fn=new U,Pt=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?Ao:Eo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new _t().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Hn.min,ao.min),Hn.expandByPoint(fn),fn.addVectors(Hn.max,ao.max),Hn.expandByPoint(fn)):(Hn.expandByPoint(ao.min),Hn.expandByPoint(ao.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(e,c),fn.add(pr)),s=Math.max(s,n.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let y=0;y<n.count;y++)a[y]=new U,l[y]=new U;let c=new U,h=new U,u=new U,d=new Re,f=new Re,g=new Re,_=new U,m=new U;function p(y,w,V){c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,V),d.fromBufferAttribute(r,y),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,V),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[y].add(_),a[w].add(_),a[V].add(_),l[y].add(m),l[w].add(m),l[V].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let y=0,w=x.length;y<w;++y){let V=x[y],C=V.start,H=V.count;for(let $=C,B=C+H;$<B;$+=3)p(e.getX($+0),e.getX($+1),e.getX($+2))}let M=new U,S=new U,R=new U,T=new U;function N(y){R.fromBufferAttribute(s,y),T.copy(R);let w=a[y];M.copy(w),M.sub(R.multiplyScalar(R.dot(w))).normalize(),S.crossVectors(T,w);let C=S.dot(l[y])<0?-1:1;o.setXYZW(y,M.x,M.y,M.z,C)}for(let y=0,w=x.length;y<w;++y){let V=x[y],C=V.start,H=V.count;for(let $=C,B=C+H;$<B;$+=3)N(e.getX($+0)),N(e.getX($+1)),N(e.getX($+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new nn(d,h,u)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new U,Rr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Np=0,ci=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Ls,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=ll,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==al&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Mi=class extends ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mr,lo=new U,gr=new U,xr=new U,_r=new Re,co=new Re,Lf=new Mt,ka=new U,ho=new U,Ba=new U,Rd=new Re,Uh=new Re,Cd=new Re,Gi=class extends Kt{constructor(e=new Mi){if(super(),this.isSprite=!0,this.type="Sprite",mr===void 0){mr=new Pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ro(t,5);mr.setIndex([0,1,2,0,2,3]),mr.setAttribute("position",new Rr(n,3,0,!1)),mr.setAttribute("uv",new Rr(n,2,3,!1))}this.geometry=mr,this.material=e,this.center=new Re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gr.setFromMatrixScale(this.matrixWorld),Lf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gr.multiplyScalar(-xr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;za(ka.set(-.5,-.5,0),xr,o,gr,s,r),za(ho.set(.5,-.5,0),xr,o,gr,s,r),za(Ba.set(.5,.5,0),xr,o,gr,s,r),Rd.set(0,0),Uh.set(1,0),Cd.set(1,1);let a=e.ray.intersectTriangle(ka,ho,Ba,!1,lo);if(a===null&&(za(ho.set(-.5,.5,0),xr,o,gr,s,r),Uh.set(0,1),a=e.ray.intersectTriangle(ka,Ba,ho,!1,lo),a===null))return;let l=e.ray.origin.distanceTo(lo);l<e.near||l>e.far||t.push({distance:l,point:lo.clone(),uv:Oi.getInterpolation(lo,ka,ho,Ba,Rd,Uh,Cd,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function za(i,e,t,n,s,r){_r.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(co.x=r*_r.x-s*_r.y,co.y=s*_r.x+r*_r.y):co.copy(_r),i.copy(e),i.x+=co.x,i.y+=co.y,i.applyMatrix4(Lf)}var Fi=new U,Fh=new U,Va=new U,as=new U,Oh=new U,Ha=new U,kh=new U,Cr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fh.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),as.copy(this.origin).sub(Fh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Va),a=as.dot(this.direction),l=-as.dot(Va),c=as.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fh).addScaledVector(Va,d),f}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){Oh.subVectors(t,e),Ha.subVectors(n,e),kh.crossVectors(Oh,Ha);let o=this.direction.dot(kh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,e);let l=a*this.direction.dot(Ha.crossVectors(as,Ha));if(l<0)return null;let c=a*this.direction.dot(Oh.cross(as));if(c<0||l+c>o)return null;let h=-a*as.dot(kh);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Id=new Mt,Is=new Cr,Ga=new Hi,Pd=new U,Wa=new U,Xa=new U,qa=new U,Bh=new U,$a=new U,Dd=new U,Ya=new U,at=class extends Kt{constructor(e=new Pt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){$a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Bh.fromBufferAttribute(u,e),o?$a.addScaledVector(Bh,h):$a.addScaledVector(Bh.sub(t),h))}t.add($a)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(Ga.containsPoint(Is.origin)===!1&&(Is.intersectSphere(Ga,Pd)===null||Is.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Id.copy(r).invert(),Is.copy(e.ray).applyMatrix4(Id),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,R=M;S<R;S+=3){let T=a.getX(S),N=a.getX(S+1),y=a.getX(S+2);s=Za(this,p,e,n,c,h,u,T,N,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=Za(this,o,e,n,c,h,u,x,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=x,R=M;S<R;S+=3){let T=S,N=S+1,y=S+2;s=Za(this,p,e,n,c,h,u,T,N,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let x=m,M=m+1,S=m+2;s=Za(this,o,e,n,c,h,u,x,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Up(i,e,t,n,s,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===zi,a),l===null)return null;Ya.copy(a),Ya.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ya);return c<t.near||c>t.far?null:{distance:c,point:Ya.clone(),object:i}}function Za(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Wa),i.getVertexPosition(l,Xa),i.getVertexPosition(c,qa);let h=Up(i,e,t,n,Wa,Xa,qa,Dd);if(h){let u=new U;Oi.getBarycoord(Dd,Wa,Xa,qa,u),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,l,c,u,new Re)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,l,c,u,new Re)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Oi.getNormal(Wa,Xa,qa,d.normal),h.face=d,h.barycoord=u}return h}var Co=class extends Cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=pn,h=pn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends nn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},yr=new Mt,Ld=new Mt,Ja=[],Nd=new bi,Fp=new Mt,uo=new at,fo=new Hi,Io=class extends at{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),Nd.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(Nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),fo.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),Ld.multiplyMatrices(n,yr),uo.matrixWorld=Ld,uo.raycast(e,Ja);for(let o=0,a=Ja.length;o<a;o++){let l=Ja[o];l.instanceId=r,l.object=this,t.push(l)}Ja.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Co(new Float32Array(s*this.count),s,this.count,Ql,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zh=new U,Op=new U,kp=new _t,jn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zh.subVectors(n,t).cross(Op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kp.getNormalMatrix(e),s=this.coplanarPoint(zh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new Hi,Bp=new Re(.5,.5),Ka=new U,Pr=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],M=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-o,f-h,p-g,R-x).normalize(),s[1].setComponents(c+o,f+h,p+g,R+x).normalize(),s[2].setComponents(c+a,f+u,p+_,R+M).normalize(),s[3].setComponents(c-a,f-u,p-_,R-M).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,p-m,R-S).normalize();else if(s[4].setComponents(c-l,f-d,p-m,R-S).normalize(),t===li)s[5].setComponents(c+l,f+d,p+m,R+S).normalize();else if(t===Sr)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=Bp.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ka.x=s.normal.x>0?e.max.x:e.min.x,Ka.y=s.normal.y>0?e.max.y:e.min.y,Ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wi=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ml=new U,Sl=new U,Ud=new Mt,po=new Cr,ja=new Hi,Vh=new U,Fd=new U,Dr=class extends Kt{constructor(e=new Pt,t=new Wi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ml.fromBufferAttribute(t,s-1),Sl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ml.distanceTo(Sl);e.setAttribute("lineDistance",new ft(n,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Ud.copy(s).invert(),po.copy(e.ray).applyMatrix4(Ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=h.getX(_),x=h.getX(_+1),M=Qa(this,e,po,l,p,x,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Qa(this,e,po,l,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=c){let p=Qa(this,e,po,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Qa(this,e,po,l,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ml.fromBufferAttribute(a,s),Sl.fromBufferAttribute(a,r),t.distanceSqToSegment(Ml,Sl,Vh,Fd)>n)return;Vh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Vh);if(!(c<e.near||c>e.far))return{distance:c,point:Fd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Od=new U,kd=new U,Lr=class extends Dr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Od.fromBufferAttribute(t,s),kd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Od.distanceTo(kd);e.setAttribute("lineDistance",new ft(n,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Po=class extends Cn{constructor(e=[],t=xs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends Cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},us=class extends Cn{constructor(e,t,n=ui,s,r,o,a=pn,l=pn,c,h=yi,u=1){if(h!==yi&&h!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},wl=class extends us{constructor(e,t=ui,n=xs,s,r,o=pn,a=pn,l,c=yi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Do=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rn=class i extends Pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(_,m,p,x,M,S,R,T,N,y,w){let V=S/N,C=R/y,H=S/2,$=R/2,B=T/2,F=N+1,q=y+1,k=0,D=0,z=new U;for(let le=0;le<q;le++){let be=le*C-$;for(let _e=0;_e<F;_e++){let fe=_e*V-H;z[_]=fe*x,z[m]=be*M,z[p]=B,c.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[p]=T>0?1:-1,h.push(z.x,z.y,z.z),u.push(_e/N),u.push(1-le/y),k+=1}}for(let le=0;le<y;le++)for(let be=0;be<N;be++){let _e=d+be+F*le,fe=d+be+F*(le+1),$e=d+(be+1)+F*(le+1),nt=d+(be+1)+F*le;l.push(_e,fe,nt),l.push(fe,$e,nt),D+=6}a.addGroup(f,D,w),f+=D,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Nr=class i extends Pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,_=s+1,m=new U,p=new U;for(let x=0;x<=g;x++){let M=0,S=0,R=0,T=0;if(x<=n){let w=x/n,V=w*Math.PI/2;S=-h-e*Math.cos(V),R=e*Math.sin(V),T=-e*Math.cos(V),M=w*u}else if(x<=n+r){let w=(x-n)/r;S=-h+w*t,R=e,T=0,M=u+w*d}else{let w=(x-n-r)/n,V=w*Math.PI/2;S=h+e*Math.sin(V),R=e*Math.cos(V),T=e*Math.sin(V),M=u+d+w*u}let N=Math.max(0,Math.min(1,M/f)),y=0;x===0?y=.5/s:x===g&&(y=-.5/s);for(let w=0;w<=s;w++){let V=w/s,C=V*Math.PI*2,H=Math.sin(C),$=Math.cos(C);p.x=-R*$,p.y=S,p.z=R*H,a.push(p.x,p.y,p.z),m.set(-R*$,T,R*H),m.normalize(),l.push(m.x,m.y,m.z),c.push(V+y,N)}if(x>0){let w=(x-1)*_;for(let V=0;V<s;V++){let C=w+V,H=w+V+1,$=x*_+V,B=x*_+V+1;o.push(C,H,$),o.push(H,B,$)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Lo=class i extends Pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new Re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gn=class i extends Pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function x(){let S=new U,R=new U,T=0,N=(t-e)/n;for(let y=0;y<=r;y++){let w=[],V=y/r,C=V*(t-e)+e;for(let H=0;H<=s;H++){let $=H/s,B=$*l+a,F=Math.sin(B),q=Math.cos(B);R.x=C*F,R.y=-V*n+m,R.z=C*q,u.push(R.x,R.y,R.z),S.set(F,N,q).normalize(),d.push(S.x,S.y,S.z),f.push($,1-V),w.push(g++)}_.push(w)}for(let y=0;y<s;y++)for(let w=0;w<r;w++){let V=_[w][y],C=_[w+1][y],H=_[w+1][y+1],$=_[w][y+1];(e>0||w!==0)&&(h.push(V,C,$),T+=3),(t>0||w!==r-1)&&(h.push(C,H,$),T+=3)}c.addGroup(p,T,0),p+=T}function M(S){let R=g,T=new Re,N=new U,y=0,w=S===!0?e:t,V=S===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*V,0),d.push(0,V,0),f.push(.5,.5),g++;let C=g;for(let H=0;H<=s;H++){let B=H/s*l+a,F=Math.cos(B),q=Math.sin(B);N.x=w*q,N.y=m*V,N.z=w*F,u.push(N.x,N.y,N.z),d.push(0,V,0),T.x=F*.5+.5,T.y=q*.5*V+.5,f.push(T.x,T.y),g++}for(let H=0;H<s;H++){let $=R+H,B=C+H;S===!0?h.push(B,B+1,$):h.push(B+1,B,$),y+=3}c.addGroup(p,y,S===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},No=class i extends Gn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tl=class i extends Pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new U,S=new U,R=new U;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],S),f(t[T+2],R),l(M,S,R,x)}function l(x,M,S,R){let T=R+1,N=[];for(let y=0;y<=T;y++){N[y]=[];let w=x.clone().lerp(S,y/T),V=M.clone().lerp(S,y/T),C=T-y;for(let H=0;H<=C;H++)H===0&&y===T?N[y][H]=w:N[y][H]=w.clone().lerp(V,H/C)}for(let y=0;y<T;y++)for(let w=0;w<2*(T-y)-1;w++){let V=Math.floor(w/2);w%2===0?(d(N[y][V+1]),d(N[y+1][V]),d(N[y][V])):(d(N[y][V+1]),d(N[y+1][V+1]),d(N[y+1][V]))}}function c(x){let M=new U;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(x),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){let x=new U;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let S=m(x)/2/Math.PI+.5,R=p(x)/Math.PI+.5;o.push(S,1-R)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let M=o[x+0],S=o[x+2],R=o[x+4],T=Math.max(M,S,R),N=Math.min(M,S,R);T>.9&&N<.1&&(M<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){let S=x*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function g(){let x=new U,M=new U,S=new U,R=new U,T=new Re,N=new Re,y=new Re;for(let w=0,V=0;w<r.length;w+=9,V+=6){x.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),S.set(r[w+6],r[w+7],r[w+8]),T.set(o[V+0],o[V+1]),N.set(o[V+2],o[V+3]),y.set(o[V+4],o[V+5]),R.copy(x).add(M).add(S).divideScalar(3);let C=m(R);_(T,V+0,x,C),_(N,V+2,M,C),_(y,V+4,S,C)}}function _(x,M,S,R){R<0&&x.x===1&&(o[M]=x.x-1),S.x===0&&S.z===0&&(o[M]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Re:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new Mt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(St(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(St(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ur=class extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},El=class extends Ur{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var el=new U,Hh=new Mu,Gh=new Mu,Wh=new Mu,Fr=class extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(el.subVectors(s[0],s[1]).add(s[0]),c=el);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(el.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=el),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Hh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Gh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Wh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Hh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Gh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Wh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Hh.calc(l),Gh.calc(l),Wh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function zp(i,e){let t=1-i;return t*t*e}function Vp(i,e){return 2*(1-i)*i*e}function Hp(i,e){return i*i*e}function go(i,e,t,n){return zp(i,e)+Vp(i,t)+Hp(i,n)}function Gp(i,e){let t=1-i;return t*t*t*e}function Wp(i,e){let t=1-i;return 3*t*t*i*e}function Xp(i,e){return 3*(1-i)*i*i*e}function qp(i,e){return i*i*i*e}function xo(i,e,t,n,s){return Gp(i,e)+Wp(i,t)+Xp(i,n)+qp(i,s)}var Uo=class extends Wn{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,s.x,r.x,o.x,a.x),xo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Al=class extends Wn{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(xo(e,s.x,r.x,o.x,a.x),xo(e,s.y,r.y,o.y,a.y),xo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends Wn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rl=class extends Wn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Wn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(go(e,s.x,r.x,o.x),go(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Wn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(go(e,s.x,r.x,o.x),go(e,s.y,r.y,o.y),go(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Bd(a,l.x,c.x,h.x,u.x),Bd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:El,CatmullRomCurve3:Fr,CubicBezierCurve:Uo,CubicBezierCurve3:Al,EllipseCurve:Ur,LineCurve:Fo,LineCurve3:Rl,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:ko,SplineCurve:Bo}),Il=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cl[s.type]().fromJSON(s))}return this}},zo=class extends Il{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Fo(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Oo(this.currentPoint.clone(),new Re(e,t),new Re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Uo(this.currentPoint.clone(),new Re(e,t),new Re(n,s),new Re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Ur(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xn=class extends zo{constructor(e){super(e),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new zo().fromJSON(s))}return this}};function $p(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Nf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=jp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Vo(r,o,t,a,l,c,0),o}function Nf(i,e,t,n,s){let r;if(s===cm(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=zd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=zd(o/n|0,i[o],i[o+1],r);return r&&Or(r,r.next)&&(Go(r),r=r.next),r}function Fs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Or(t,t.next)||qt(t.prev,t,t.next)===0)){if(Go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&im(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Zp(i,n,s,r):Yp(i)){e.push(l.i,i.i,c.i),Go(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Jp(Fs(i),e),Vo(i,e,t,n,s,r,2)):o===2&&Kp(i,e,t,n,s,r):Vo(Fs(i),e,t,n,s,r,1);break}}}function Yp(i){let e=i.prev,t=i,n=i.next;if(qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&mo(s,a,r,l,o,c,g.x,g.y)&&qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Zp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),p=Kh(f,g,e,t,n),x=Kh(_,m,e,t,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=p&&S&&S.z<=x;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&mo(a,h,l,u,c,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&mo(a,h,l,u,c,d,S.x,S.y)&&qt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&mo(a,h,l,u,c,d,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&mo(a,h,l,u,c,d,S.x,S.y)&&qt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Jp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Or(n,s)&&Ff(n,t,t.next,s)&&Ho(n,s)&&Ho(s,n)&&(e.push(n.i,t.i,s.i),Go(t),Go(t.next),t=i=s),t=t.next}while(t!==i);return Fs(t)}function Kp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&om(o,a)){let l=Of(o,a);o=Fs(o,o.next),l=Fs(l,l.next),Vo(o,e,t,n,s,r,0),Vo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function jp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Nf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(rm(c))}s.sort(Qp);for(let r=0;r<s.length;r++)t=em(s[r],t);return t}function Qp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function em(i,e){let t=tm(i,e);if(!t)return e;let n=Of(t,i);return Fs(n,n.next),Fs(t,t.next)}function tm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Or(i,t))return t;do{if(Or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Uf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ho(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&nm(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function nm(i,e){return qt(i.prev,i,e.prev)<0&&qt(e.next,i,i.next)<0}function im(i,e,t,n){let s=i;do s.z===0&&(s.z=Kh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,sm(s)}function sm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Kh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function rm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Uf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function mo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Uf(i,e,t,n,s,r,o,a)}function om(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!am(i,e)&&(Ho(i,e)&&Ho(e,i)&&lm(i,e)&&(qt(i.prev,i,e.prev)||qt(i,e.prev,e))||Or(i,e)&&qt(i.prev,i,i.next)>0&&qt(e.prev,e,e.next)>0)}function qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Or(i,e){return i.x===e.x&&i.y===e.y}function Ff(i,e,t,n){let s=nl(qt(i,e,t)),r=nl(qt(i,e,n)),o=nl(qt(t,n,i)),a=nl(qt(t,n,e));return!!(s!==r&&o!==a||s===0&&tl(i,t,e)||r===0&&tl(i,n,e)||o===0&&tl(t,i,n)||a===0&&tl(t,e,n))}function tl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function nl(i){return i>0?1:i<0?-1:0}function am(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ff(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ho(i,e){return qt(i.prev,i,i.next)<0?qt(i,e,i.next)>=0&&qt(i,i.prev,e)>=0:qt(i,e,i.prev)<0||qt(i,i.next,e)<0}function lm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Of(i,e){let t=jh(i.i,i.x,i.y),n=jh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zd(i,e,t,n){let s=jh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cm(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qh=class{static triangulate(e,t,n=2){return $p(e,t,n)}},_i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Vd(e),Hd(n,e);let o=e.length;t.forEach(Vd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Hd(n,t[l]);let a=Qh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Vd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Hd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qi=class i extends Pt{constructor(e=new Xn([new Re(.5,.5),new Re(-.5,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(s,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:hm,M,S=!1,R,T,N,y;if(p){M=p.getSpacedPoints(h),S=!0,d=!1;let Q=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,Q),T=new U,N=new U,y=new U}d||(m=0,f=0,g=0,_=0);let w=a.extractPoints(c),V=w.shape,C=w.holes;if(!_i.isClockWise(V)){V=V.reverse();for(let Q=0,ue=C.length;Q<ue;Q++){let de=C[Q];_i.isClockWise(de)&&(C[Q]=de.reverse())}}function $(Q){let de=10000000000000001e-36,Ce=Q[0];for(let b=1;b<=Q.length;b++){let Z=b%Q.length,W=Q[Z],ee=W.x-Ce.x,te=W.y-Ce.y,E=ee*ee+te*te,v=Math.max(Math.abs(W.x),Math.abs(W.y),Math.abs(Ce.x),Math.abs(Ce.y)),O=de*v*v;if(E<=O){Q.splice(Z,1),b--;continue}Ce=W}}$(V),C.forEach($);let B=C.length,F=V;for(let Q=0;Q<B;Q++){let ue=C[Q];V=V.concat(ue)}function q(Q,ue,de){return ue||ut("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ue,de)}let k=V.length;function D(Q,ue,de){let Ce,b,Z,W=Q.x-ue.x,ee=Q.y-ue.y,te=de.x-Q.x,E=de.y-Q.y,v=W*W+ee*ee,O=W*E-ee*te;if(Math.abs(O)>Number.EPSILON){let K=Math.sqrt(v),pe=Math.sqrt(te*te+E*E),se=ue.x-ee/K,Oe=ue.y+W/K,Pe=de.x-E/pe,Ge=de.y+te/pe,Ke=((Pe-se)*E-(Ge-Oe)*te)/(W*E-ee*te);Ce=se+W*Ke-Q.x,b=Oe+ee*Ke-Q.y;let Ie=Ce*Ce+b*b;if(Ie<=2)return new Re(Ce,b);Z=Math.sqrt(Ie/2)}else{let K=!1;W>Number.EPSILON?te>Number.EPSILON&&(K=!0):W<-Number.EPSILON?te<-Number.EPSILON&&(K=!0):Math.sign(ee)===Math.sign(E)&&(K=!0),K?(Ce=-ee,b=W,Z=Math.sqrt(v)):(Ce=W,b=ee,Z=Math.sqrt(v/2))}return new Re(Ce/Z,b/Z)}let z=[];for(let Q=0,ue=F.length,de=ue-1,Ce=Q+1;Q<ue;Q++,de++,Ce++)de===ue&&(de=0),Ce===ue&&(Ce=0),z[Q]=D(F[Q],F[de],F[Ce]);let le=[],be,_e=z.concat();for(let Q=0,ue=B;Q<ue;Q++){let de=C[Q];be=[];for(let Ce=0,b=de.length,Z=b-1,W=Ce+1;Ce<b;Ce++,Z++,W++)Z===b&&(Z=0),W===b&&(W=0),be[Ce]=D(de[Ce],de[Z],de[W]);le.push(be),_e=_e.concat(be)}let fe;if(m===0)fe=_i.triangulateShape(F,C);else{let Q=[],ue=[];for(let de=0;de<m;de++){let Ce=de/m,b=f*Math.cos(Ce*Math.PI/2),Z=g*Math.sin(Ce*Math.PI/2)+_;for(let W=0,ee=F.length;W<ee;W++){let te=q(F[W],z[W],Z);he(te.x,te.y,-b),Ce===0&&Q.push(te)}for(let W=0,ee=B;W<ee;W++){let te=C[W];be=le[W];let E=[];for(let v=0,O=te.length;v<O;v++){let K=q(te[v],be[v],Z);he(K.x,K.y,-b),Ce===0&&E.push(K)}Ce===0&&ue.push(E)}}fe=_i.triangulateShape(Q,ue)}let $e=fe.length,nt=g+_;for(let Q=0;Q<k;Q++){let ue=d?q(V[Q],_e[Q],nt):V[Q];S?(N.copy(R.normals[0]).multiplyScalar(ue.x),T.copy(R.binormals[0]).multiplyScalar(ue.y),y.copy(M[0]).add(N).add(T),he(y.x,y.y,y.z)):he(ue.x,ue.y,0)}for(let Q=1;Q<=h;Q++)for(let ue=0;ue<k;ue++){let de=d?q(V[ue],_e[ue],nt):V[ue];S?(N.copy(R.normals[Q]).multiplyScalar(de.x),T.copy(R.binormals[Q]).multiplyScalar(de.y),y.copy(M[Q]).add(N).add(T),he(y.x,y.y,y.z)):he(de.x,de.y,u/h*Q)}for(let Q=m-1;Q>=0;Q--){let ue=Q/m,de=f*Math.cos(ue*Math.PI/2),Ce=g*Math.sin(ue*Math.PI/2)+_;for(let b=0,Z=F.length;b<Z;b++){let W=q(F[b],z[b],Ce);he(W.x,W.y,u+de)}for(let b=0,Z=C.length;b<Z;b++){let W=C[b];be=le[b];for(let ee=0,te=W.length;ee<te;ee++){let E=q(W[ee],be[ee],Ce);S?he(E.x,E.y+M[h-1].y,M[h-1].x+de):he(E.x,E.y,u+de)}}}re(),Te();function re(){let Q=s.length/3;if(d){let ue=0,de=k*ue;for(let Ce=0;Ce<$e;Ce++){let b=fe[Ce];ye(b[2]+de,b[1]+de,b[0]+de)}ue=h+m*2,de=k*ue;for(let Ce=0;Ce<$e;Ce++){let b=fe[Ce];ye(b[0]+de,b[1]+de,b[2]+de)}}else{for(let ue=0;ue<$e;ue++){let de=fe[ue];ye(de[2],de[1],de[0])}for(let ue=0;ue<$e;ue++){let de=fe[ue];ye(de[0]+k*h,de[1]+k*h,de[2]+k*h)}}n.addGroup(Q,s.length/3-Q,0)}function Te(){let Q=s.length/3,ue=0;Ee(F,ue),ue+=F.length;for(let de=0,Ce=C.length;de<Ce;de++){let b=C[de];Ee(b,ue),ue+=b.length}n.addGroup(Q,s.length/3-Q,1)}function Ee(Q,ue){let de=Q.length;for(;--de>=0;){let Ce=de,b=de-1;b<0&&(b=Q.length-1);for(let Z=0,W=h+m*2;Z<W;Z++){let ee=k*Z,te=k*(Z+1),E=ue+Ce+ee,v=ue+b+ee,O=ue+b+te,K=ue+Ce+te;Ae(E,v,O,K)}}}function he(Q,ue,de){l.push(Q),l.push(ue),l.push(de)}function ye(Q,ue,de){Ze(Q),Ze(ue),Ze(de);let Ce=s.length/3,b=x.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);xe(b[0]),xe(b[1]),xe(b[2])}function Ae(Q,ue,de,Ce){Ze(Q),Ze(ue),Ze(Ce),Ze(ue),Ze(de),Ze(Ce);let b=s.length/3,Z=x.generateSideWallUV(n,s,b-6,b-3,b-2,b-1);xe(Z[0]),xe(Z[1]),xe(Z[3]),xe(Z[1]),xe(Z[2]),xe(Z[3])}function Ze(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function xe(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return um(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,e.options)}},hm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Re(r,o),new Re(a,l),new Re(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Re(o,1-l),new Re(c,1-u),new Re(d,1-g),new Re(_,1-p)]:[new Re(a,1-l),new Re(h,1-u),new Re(f,1-g),new Re(m,1-p)]}};function um(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wo=class i extends Tl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},kr=class i extends Pt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=St(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,d=new Re,f=new U,g=new U,_=new U,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=t;x++){let M=n+x*h*s,S=Math.sin(M),R=Math.cos(M);for(let T=0;T<=e.length-1;T++){u.x=e[T].x*S,u.y=e[T].y,u.z=e[T].x*R,o.push(u.x,u.y,u.z),d.x=x/t,d.y=T/(e.length-1),a.push(d.x,d.y);let N=l[3*T+0]*S,y=l[3*T+1],w=l[3*T+0]*R;c.push(N,y,w)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let S=M+x*e.length,R=S,T=S+e.length,N=S+e.length+1,y=S+1;r.push(R,T,y),r.push(N,y,T)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ht=class i extends Pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let x=p*d-o;for(let M=0;M<c;M++){let S=M*u-r;g.push(S,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let M=x+c*p,S=x+c*(p+1),R=x+1+c*(p+1),T=x+1+c*p;f.push(M,S,T),f.push(S,R,T)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xo=class i extends Pt{constructor(e=new Xn([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ft(s,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let x=g[m];_i.isClockWise(x)===!0&&(g[m]=x.reverse())}let _=_i.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let x=g[m];f=f.concat(x)}for(let m=0,p=f.length;m<p;m++){let x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=_.length;m<p;m++){let x=_[m],M=x[0]+u,S=x[1]+u,R=x[2]+u;n.push(M,S,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return dm(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function dm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Dn=class i extends Pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let x=[],M=p/n,S=0;p===0&&o===0?S=.5/t:p===n&&l===Math.PI&&(S=-.5/t);for(let R=0;R<=t;R++){let T=R/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+M*a),u.y=e*Math.cos(o+M*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+S,1-M),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){let M=h[p][x+1],S=h[p][x],R=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(M,S,T),(p!==n-1||l<Math.PI)&&f.push(S,R,T)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $i=class i extends Pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,g=new U;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let p=0;p<=s;p++){let x=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,S=(s+1)*_+m;l.push(p,x,S),l.push(x,M,S)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qo=class i extends Pt{constructor(e=new ko(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Re,h=new U,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(f,2));function _(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),x(),p()}function m(M){h=e.getPointAt(M/t,h);let S=o.normals[M],R=o.binormals[M];for(let T=0;T<=s;T++){let N=T/s*Math.PI*2,y=Math.sin(N),w=-Math.cos(N);l.x=w*S.x+y*R.x,l.y=w*S.y+y*R.y,l.z=w*S.z+y*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let S=1;S<=s;S++){let R=(s+1)*(M-1)+(S-1),T=(s+1)*M+(S-1),N=(s+1)*M+S,y=(s+1)*(M-1)+S;g.push(R,T,y),g.push(T,N,y)}}function x(){for(let M=0;M<=t;M++)for(let S=0;S<=s;S++)c.x=M/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function fm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Su(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var kf={clone:Vs,merge:wn},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=fm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Pl=class extends Sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wt=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $o=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Dl=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ll=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function il(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yh:r=e,a=2*t-n;break;case Zh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yh:o=e,l=2*n-t;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,x=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*m+(1.5+f)*_+.5*g,S=f*m-f*_;for(let R=0;R!==a;++R)r[R]=p*o[h+R]+x*o[c+R]+M*o[l+R]+S*o[u+R];return r}},Ul=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Fl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ol=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let _=(n-t)/(s-t),m=1-_;for(let p=0;p!==a;++p)r[p]=o[c+p]*m+o[l+p]*_;return r}let f=a*2,g=e-1;for(let _=0;_!==a;++_){let m=o[c+_],p=o[l+_],x=g*f+_*2,M=d[x],S=d[x+1],R=e*f+_*2,T=u[R],N=u[R+1],y=(n-t)/(s-t),w,V,C,H,$;for(let B=0;B<8;B++){w=y*y,V=w*y,C=1-y,H=C*C,$=H*C;let q=$*t+3*H*y*M+3*C*w*T+V*s-n;if(Math.abs(q)<1e-10)break;let k=3*H*(M-t)+6*C*y*(T-M)+3*w*(s-T);if(Math.abs(k)<1e-10)break;y=y-q/k,y=Math.max(0,Math.min(1,y))}r[_]=$*m+3*H*y*S+3*C*w*N+V*p}return r}},qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=il(t,this.TimeBufferType),this.values=il(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:il(e.times,Array),values:il(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case xl:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break;case qh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&yp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ol,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=xl;var fs=class extends qn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=_o;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="color";var Bl=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Bl.prototype.ValueTypeName="number";var zl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Jt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zl(this.times,this.values,this.getValueSize(),e)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends qn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=_o;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends qn{constructor(e,t,n,s){super(e,t,n,s)}};Vl.prototype.ValueTypeName="vector";var Hl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Hl,Gl=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ms=class extends Os{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xh=new Mt,Gd=new U,Wd=new U,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Sr||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},sl=new U,rl=new Jt,mi=new U,Jo=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sl,rl,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(sl,rl,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sl,rl,mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ls=new U,Xd=new Re,qd=new Re,tn=class extends Jo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends Zo{constructor(){super(new tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=So*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},gs=class extends Os{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new eu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tu=class extends Zo{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0}},Qn=class extends Os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Br=class extends Jo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nu=class extends Zo{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new nu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vr=-90,br=1,Wl=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new tn(vr,br,e,t);s.layers=this.layers,this.add(s);let r=new tn(vr,br,e,t);r.layers=this.layers,this.add(r);let o=new tn(vr,br,e,t);o.layers=this.layers,this.add(o);let a=new tn(vr,br,e,t);a.layers=this.layers,this.add(a);let l=new tn(vr,br,e,t);l.layers=this.layers,this.add(l);let c=new tn(vr,br,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var wu="\\[\\]\\.:\\/",gm=new RegExp("["+wu+"]","g"),Tu="[^"+wu+"]",xm="[^"+wu.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",Tu),ym=/(WCOD+)?/.source.replace("WCOD",xm),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tu),bm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tu),Mm=new RegExp("^"+_m+ym+vm+bm+"$"),Sm=["material","materials","bones","map"],iu=class{constructor(e,t,n){let s=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(e){let t=Mm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=iu;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cv=new Float32Array(1);var $d=new Mt,Ko=class{constructor(e,t,n=0,s=1/0){this.ray=new Cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $d.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($d),this}intersectObject(e,t=!0,n=[]){return su(e,this,n,t),n.sort(Yd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)su(e[s],this,n,t);return n.sort(Yd),n}};function Yd(i,e){return i.distance-e.distance}function su(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)su(r[o],e,t,!0)}}function Eu(i,e,t,n){let s=wm(n);switch(t){case yu:return i*e;case Ql:return i*e/s.components*s.byteLength;case ec:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case tc:return i*e*2/s.components*s.byteLength;case vu:return i*e*3/s.components*s.byteLength;case ti:return i*e*4/s.components*s.byteLength;case nc:return i*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:case oc:return Math.max(i,16)*Math.max(e,8)/4;case ic:case rc:return Math.max(i,8)*Math.max(e,8)/2;case ac:case lc:case hc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case cc:case dc:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Cc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pc:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wm(i){switch(i){case Un:case mu:return{byteLength:1,components:1};case Hr:case gu:case wi:return{byteLength:2,components:1};case Kl:case jl:return{byteLength:2,components:4};case ui:case Jl:case ei:return{byteLength:4,components:1};case xu:case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function l0(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Cm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pm=`#ifdef USE_ALPHAHASH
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
#endif`,Dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fm=`#ifdef USE_AOMAP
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
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Wm=`#ifdef USE_BUMPMAP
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
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qm=`#define PI 3.141592653589793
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
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
}`,Cg=`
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,zg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,n1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,i1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,s1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,r1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,o1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,a1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,h1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,p1=`float getShadowMask() {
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
}`,m1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,I1=`uniform sampler2D t2D;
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U1=`#include <common>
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
}`,F1=`#if DEPTH_PACKING == 3200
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
}`,O1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,H1=`uniform vec3 diffuse;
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
}`,G1=`#include <common>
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#define LAMBERT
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
}`,q1=`#define LAMBERT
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
}`,$1=`#define MATCAP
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
}`,Y1=`#define MATCAP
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define NORMAL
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
}`,K1=`#define PHONG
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
}`,j1=`#define PHONG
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
}`,Q1=`#define STANDARD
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
}`,ex=`#define STANDARD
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
}`,tx=`#define TOON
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
}`,nx=`#define TOON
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
}`,ix=`uniform float size;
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
}`,sx=`uniform vec3 diffuse;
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
}`,rx=`#include <common>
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
}`,ox=`uniform vec3 color;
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
}`,ax=`uniform float rotation;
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
}`,lx=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:Im,alphahash_pars_fragment:Pm,alphamap_fragment:Dm,alphamap_pars_fragment:Lm,alphatest_fragment:Nm,alphatest_pars_fragment:Um,aomap_fragment:Fm,aomap_pars_fragment:Om,batching_pars_vertex:km,batching_vertex:Bm,begin_vertex:zm,beginnormal_vertex:Vm,bsdfs:Hm,iridescence_fragment:Gm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Ym,color_fragment:Zm,color_pars_fragment:Jm,color_pars_vertex:Km,color_vertex:jm,common:Qm,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ng,displacementmap_vertex:ig,emissivemap_fragment:sg,emissivemap_pars_fragment:rg,colorspace_fragment:og,colorspace_pars_fragment:ag,envmap_fragment:lg,envmap_common_pars_fragment:cg,envmap_pars_fragment:hg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Mg,envmap_vertex:dg,fog_vertex:fg,fog_pars_vertex:pg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:yg,lights_lambert_pars_fragment:vg,lights_pars_begin:bg,lights_toon_fragment:Sg,lights_toon_pars_fragment:wg,lights_phong_fragment:Tg,lights_phong_pars_fragment:Eg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Ig,lights_fragment_end:Pg,logdepthbuf_fragment:Dg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Ug,map_fragment:Fg,map_pars_fragment:Og,map_particle_fragment:kg,map_particle_pars_fragment:Bg,metalnessmap_fragment:zg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Hg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:$g,normal_fragment_maps:Yg,normal_pars_fragment:Zg,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e1,clearcoat_pars_fragment:t1,iridescence_pars_fragment:n1,opaque_fragment:i1,packing:s1,premultiplied_alpha_fragment:r1,project_vertex:o1,dithering_fragment:a1,dithering_pars_fragment:l1,roughnessmap_fragment:c1,roughnessmap_pars_fragment:h1,shadowmap_pars_fragment:u1,shadowmap_pars_vertex:d1,shadowmap_vertex:f1,shadowmask_pars_fragment:p1,skinbase_vertex:m1,skinning_pars_vertex:g1,skinning_vertex:x1,skinnormal_vertex:_1,specularmap_fragment:y1,specularmap_pars_fragment:v1,tonemapping_fragment:b1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:w1,uv_pars_fragment:T1,uv_pars_vertex:E1,uv_vertex:A1,worldpos_vertex:R1,background_vert:C1,background_frag:I1,backgroundCube_vert:P1,backgroundCube_frag:D1,cube_vert:L1,cube_frag:N1,depth_vert:U1,depth_frag:F1,distance_vert:O1,distance_frag:k1,equirect_vert:B1,equirect_frag:z1,linedashed_vert:V1,linedashed_frag:H1,meshbasic_vert:G1,meshbasic_frag:W1,meshlambert_vert:X1,meshlambert_frag:q1,meshmatcap_vert:$1,meshmatcap_frag:Y1,meshnormal_vert:Z1,meshnormal_frag:J1,meshphong_vert:K1,meshphong_frag:j1,meshphysical_vert:Q1,meshphysical_frag:ex,meshtoon_vert:tx,meshtoon_frag:nx,points_vert:ix,points_frag:sx,shadow_vert:rx,shadow_frag:ox,sprite_vert:ax,sprite_frag:lx},qe={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Ei={basic:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:wn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:wn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new pt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:wn([qe.points,qe.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:wn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:wn([qe.common,qe.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:wn([qe.sprite,qe.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:wn([qe.common,qe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:wn([qe.lights,qe.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ei.physical={uniforms:wn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var kc={r:0,b:0,g:0},Hs=new Pn,cx=new Mt;function hx(i,e,t,n,s,r){let o=new pt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let S=x.backgroundBlurriness>0;M=e.get(M,S)}return M}function g(x){let M=!1,S=f(x);S===null?m(o,a):S&&S.isColor&&(m(S,1),M=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(x,M){let S=f(M);S&&(S.isCubeTexture||S.mapping===Qo)?(c===void 0&&(c=new at(new rn(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Vs(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),Hs.copy(M.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),c.material.uniforms.envMap.value=S,c.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(cx.makeRotationFromEuler(Hs)),c.material.toneMapped=Et.getTransfer(S.colorSpace)!==Lt,(h!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new at(new Ht(2,2),new Sn({name:"BackgroundMaterial",uniforms:Vs(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Et.getTransfer(S.colorSpace)!==Lt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(kc,Su(i)),t.buffers.color.setClear(kc.r,kc.g,kc.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:g,addToRenderList:_,dispose:p}}function ux(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(C,H,$,B,F){let q=!1,k=u(C,B,$,H);r!==k&&(r=k,c(r.object)),q=f(C,B,$,F),q&&g(C,B,$,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(C,H,$,B),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,H,$,B){let F=B.wireframe===!0,q=n[H.id];q===void 0&&(q={},n[H.id]=q);let k=C.isInstancedMesh===!0?C.id:0,D=q[k];D===void 0&&(D={},q[k]=D);let z=D[$.id];z===void 0&&(z={},D[$.id]=z);let le=z[F];return le===void 0&&(le=d(l()),z[F]=le),le}function d(C){let H=[],$=[],B=[];for(let F=0;F<t;F++)H[F]=0,$[F]=0,B[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:$,attributeDivisors:B,object:C,attributes:{},index:null}}function f(C,H,$,B){let F=r.attributes,q=H.attributes,k=0,D=$.getAttributes();for(let z in D)if(D[z].location>=0){let be=F[z],_e=q[z];if(_e===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(_e=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(_e=C.instanceColor)),be===void 0||be.attribute!==_e||_e&&be.data!==_e.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(C,H,$,B){let F={},q=H.attributes,k=0,D=$.getAttributes();for(let z in D)if(D[z].location>=0){let be=q[z];be===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(be=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(be=C.instanceColor));let _e={};_e.attribute=be,be&&be.data&&(_e.data=be.data),F[z]=_e,k++}r.attributes=F,r.attributesNum=k,r.index=B}function _(){let C=r.newAttributes;for(let H=0,$=C.length;H<$;H++)C[H]=0}function m(C){p(C,0)}function p(C,H){let $=r.newAttributes,B=r.enabledAttributes,F=r.attributeDivisors;$[C]=1,B[C]===0&&(i.enableVertexAttribArray(C),B[C]=1),F[C]!==H&&(i.vertexAttribDivisor(C,H),F[C]=H)}function x(){let C=r.newAttributes,H=r.enabledAttributes;for(let $=0,B=H.length;$<B;$++)H[$]!==C[$]&&(i.disableVertexAttribArray($),H[$]=0)}function M(C,H,$,B,F,q,k){k===!0?i.vertexAttribIPointer(C,H,$,F,q):i.vertexAttribPointer(C,H,$,B,F,q)}function S(C,H,$,B){_();let F=B.attributes,q=$.getAttributes(),k=H.defaultAttributeValues;for(let D in q){let z=q[D];if(z.location>=0){let le=F[D];if(le===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(le=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(le=C.instanceColor)),le!==void 0){let be=le.normalized,_e=le.itemSize,fe=e.get(le);if(fe===void 0)continue;let $e=fe.buffer,nt=fe.type,re=fe.bytesPerElement,Te=nt===i.INT||nt===i.UNSIGNED_INT||le.gpuType===Jl;if(le.isInterleavedBufferAttribute){let Ee=le.data,he=Ee.stride,ye=le.offset;if(Ee.isInstancedInterleavedBuffer){for(let Ae=0;Ae<z.locationSize;Ae++)p(z.location+Ae,Ee.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ae=0;Ae<z.locationSize;Ae++)m(z.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Ae=0;Ae<z.locationSize;Ae++)M(z.location+Ae,_e/z.locationSize,nt,be,he*re,(ye+_e/z.locationSize*Ae)*re,Te)}else{if(le.isInstancedBufferAttribute){for(let Ee=0;Ee<z.locationSize;Ee++)p(z.location+Ee,le.meshPerAttribute);C.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ee=0;Ee<z.locationSize;Ee++)m(z.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,$e);for(let Ee=0;Ee<z.locationSize;Ee++)M(z.location+Ee,_e/z.locationSize,nt,be,_e*re,_e/z.locationSize*Ee*re,Te)}}else if(k!==void 0){let be=k[D];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(z.location,be);break;case 3:i.vertexAttrib3fv(z.location,be);break;case 4:i.vertexAttrib4fv(z.location,be);break;default:i.vertexAttrib1fv(z.location,be)}}}}x()}function R(){w();for(let C in n){let H=n[C];for(let $ in H){let B=H[$];for(let F in B){let q=B[F];for(let k in q)h(q[k].object),delete q[k];delete B[F]}}delete n[C]}}function T(C){if(n[C.id]===void 0)return;let H=n[C.id];for(let $ in H){let B=H[$];for(let F in B){let q=B[F];for(let k in q)h(q[k].object),delete q[k];delete B[F]}}delete n[C.id]}function N(C){for(let H in n){let $=n[H];for(let B in $){let F=$[B];if(F[C.id]===void 0)continue;let q=F[C.id];for(let k in q)h(q[k].object),delete q[k];delete F[C.id]}}}function y(C){for(let H in n){let $=n[H],B=C.isInstancedMesh===!0?C.id:0,F=$[B];if(F!==void 0){for(let q in F){let k=F[q];for(let D in k)h(k[D].object),delete k[D];delete F[q]}delete $[B],Object.keys($).length===0&&delete n[H]}}}function w(){V(),o=!0,r!==s&&(r=s,c(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:V,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:N,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function dx(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let N=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==ti&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let y=N===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Un&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==ei&&!y)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(dt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:S,maxSamples:R,samples:T}}function px(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,M=x*4,S=p.clippingState||null;l.value=S,S=h(g,d,M,f);for(let R=0;R!==M;++R)S[R]=t[R];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,S=f;M!==_;++M,S+=4)o.copy(u[M]).applyMatrix4(x,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var vs=4,zf=[.125,.215,.35,.446,.526,.582],Ws=20,mx=256,ra=new Br,Vf=new pt,Au=null,Ru=0,Cu=0,Iu=!1,gx=new U,Xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=gx}=r;Au=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Au,Ru,Cu),this._renderer.xr.enabled=Iu,e.scissorTest=!1,Wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Au=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:wi,format:ti,colorSpace:Us,depthBuffer:!1},s=Hf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hf(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=xx(r)),this._blurMaterial=yx(r,e,t),this._ggxMaterial=_x(r,e,t)}return s}_compileMaterial(e){let t=new at(new Pt,e);this._renderer.compile(t,ra)}_sceneToCubeUV(e,t,n,s,r){let l=new tn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Vf),u.toneMapping=hi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new at(new rn,new sn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,x=e.background;x?x.isColor&&(m.color.copy(x),e.background=null,p=!0):(m.color.copy(Vf),p=!0);for(let M=0;M<6;M++){let S=M%3;S===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[M],r.y,r.z)):S===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[M]));let R=this._cubeSize;Wr(s,S*R,M>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(_,l),u.render(e,l)}u.toneMapping=f,u.autoClear=d,e.background=x}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===xs||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Wr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ra)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[n];a.material=o;let l=o.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h),d=0+c*1.25,f=u*d,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-vs?n-g+vs:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Wr(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(a,ra),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Wr(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(a,ra)}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ut("blur direction must be either latitudinal or longitudinal!");let h=3,u=this._lodMeshes[s];u.material=c;let d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ws-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ws;m>Ws&&dt(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let p=[],x=0;for(let N=0;N<Ws;++N){let y=N/_,w=Math.exp(-y*y/2);p.push(w),N===0?x+=w:N<m&&(x+=2*w)}for(let N=0;N<p.length;N++)p[N]=p[N]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;let S=this._sizeLods[s],R=3*S*(s>M-vs?s-M+vs:0),T=4*(this._cubeSize-S);Wr(t,R,T,3*S,2*S),l.setRenderTarget(t),l.render(u,ra)}};function xx(i){let e=[],t=[],n=[],s=i,r=i-vs+1+zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-vs?l=zf[o-i+vs-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),M=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let T=0;T<f;T++){let N=T%3*2/3-1,y=T>2?0:-1,w=[N,y,0,N+2/3,y,0,N+2/3,y+1,0,N,y,0,N+2/3,y+1,0,N,y+1,0];x.set(w,_*g*T),M.set(d,m*g*T);let V=[T,T,T,T,T,T];S.set(V,p*g*T)}let R=new Pt;R.setAttribute("position",new nn(x,_)),R.setAttribute("uv",new nn(M,m)),R.setAttribute("faceIndex",new nn(S,p)),n.push(new at(R,null)),s>vs&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Hf(i,e,t){let n=new In(i,e,t);return n.texture.mapping=Qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function _x(i,e,t){return new Sn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:mx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function yx(i,e,t){let n=new Float32Array(Ws),s=new U(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Gf(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Wf(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}var zc=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Po(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Si});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===_s&&(t.minFilter=ln),new Wl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};function vx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===$l||f===Yl)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new zc(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture){let f=d.mapping,g=f===$l||f===Yl,_=f===xs||f===Bs;if(g||_){let m=t.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Xs(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Xs(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===$l?d.mapping=xs:f===Yl&&(d.mapping=Bs),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mo("WebGLRenderer: "+n+" extension not supported."),s}}}function Mx(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(g===void 0)return;if(f!==null){let x=f.array;_=f.version;for(let M=0,S=x.length;M<S;M+=3){let R=x[M+0],T=x[M+1],N=x[M+2];d.push(R,T,T,N,N,R)}}else{let x=g.array;_=g.version;for(let M=0,S=x.length/3-1;M<S;M+=3){let R=M+0,T=M+1,N=M+2;d.push(R,T,T,N,N,R)}}let m=new(g.count>=65535?Ao:Eo)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Sx(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function wx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Tx(i,e,t){let n=new WeakMap,s=new $t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let S=a.attributes.position.count*M,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let T=new Float32Array(S*R*4*u),N=new wo(T,S,R,u);N.type=ei,N.needsUpdate=!0;let y=M*4;for(let V=0;V<u;V++){let C=m[V],H=p[V],$=x[V],B=S*R*4*V;for(let F=0;F<C.count;F++){let q=F*y;f===!0&&(s.fromBufferAttribute(C,F),T[B+q+0]=s.x,T[B+q+1]=s.y,T[B+q+2]=s.z,T[B+q+3]=0),g===!0&&(s.fromBufferAttribute(H,F),T[B+q+4]=s.x,T[B+q+5]=s.y,T[B+q+6]=s.z,T[B+q+7]=0),_===!0&&(s.fromBufferAttribute($,F),T[B+q+8]=s.x,T[B+q+9]=s.y,T[B+q+10]=s.z,T[B+q+11]=$.itemSize===4?s.w:1)}}d={count:u,texture:N,size:new Re(S,R)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ex(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Ax={[lu]:"LINEAR_TONE_MAPPING",[cu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[jo]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[uu]:"CUSTOM_TONE_MAPPING"};function Rx(i,e,t,n,s){let r=new In(e,t,{type:i,depthBuffer:n,stencilBuffer:s}),o=new In(e,t,{type:wi,depthBuffer:!1,stencilBuffer:!1}),a=new Pt;a.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new ft([0,2,0,0,2,0],2));let l=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new at(a,l),h=new Br(-1,1,1,-1,0,1),u=null,d=null,f=!1,g,_=null,m=[],p=!1;this.setSize=function(x,M){r.setSize(x,M),o.setSize(x,M);for(let S=0;S<m.length;S++){let R=m[S];R.setSize&&R.setSize(x,M)}},this.setEffects=function(x){m=x,p=m.length>0&&m[0].isRenderPass===!0;let M=r.width,S=r.height;for(let R=0;R<m.length;R++){let T=m[R];T.setSize&&T.setSize(M,S)}},this.begin=function(x,M){if(f||x.toneMapping===hi&&m.length===0)return!1;if(_=M,M!==null){let S=M.width,R=M.height;(r.width!==S||r.height!==R)&&this.setSize(S,R)}return p===!1&&x.setRenderTarget(r),g=x.toneMapping,x.toneMapping=hi,!0},this.hasRenderPass=function(){return p},this.end=function(x,M){x.toneMapping=g,f=!0;let S=r,R=o;for(let T=0;T<m.length;T++){let N=m[T];if(N.enabled!==!1&&(N.render(x,R,S,M),N.needsSwap!==!1)){let y=S;S=R,R=y}}if(u!==x.outputColorSpace||d!==x.toneMapping){u=x.outputColorSpace,d=x.toneMapping,l.defines={},Et.getTransfer(u)===Lt&&(l.defines.SRGB_TRANSFER="");let T=Ax[d];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=S.texture,x.setRenderTarget(_),x.render(c,h),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var c0=new Cn,Lu=new us(1,1),h0=new wo,u0=new bl,d0=new Po,Xf=[],qf=[],$f=new Float32Array(16),Yf=new Float32Array(9),Zf=new Float32Array(4);function qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gc(i,e){let t=qf[e];t===void 0&&(t=new Int32Array(e),qf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function Lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Zf.set(n),i.uniformMatrix2fv(this.addr,!1,Zf),hn(t,n)}}function Nx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;Yf.set(n),i.uniformMatrix3fv(this.addr,!1,Yf),hn(t,n)}}function Ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(cn(t,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),hn(t,n)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lu.compareFunction=t.isReversedDepthBuffer()?Oc:Fc,r=Lu):r=c0,t.setTexture2D(e||r,s)}function Xx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||u0,s)}function qx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||d0,s)}function $x(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||h0,s)}function Yx(i){switch(i){case 5126:return Cx;case 35664:return Ix;case 35665:return Px;case 35666:return Dx;case 35674:return Lx;case 35675:return Nx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return kx;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Vx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return $x}}function Zx(i,e){i.uniform1fv(this.addr,e)}function Jx(i,e){let t=qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kx(i,e){let t=qr(e,this.size,3);i.uniform3fv(this.addr,t)}function jx(i,e){let t=qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Qx(i,e){let t=qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e_(i,e){let t=qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t_(i,e){let t=qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n_(i,e){i.uniform1iv(this.addr,e)}function i_(i,e){i.uniform2iv(this.addr,e)}function s_(i,e){i.uniform3iv(this.addr,e)}function r_(i,e){i.uniform4iv(this.addr,e)}function o_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function l_(i,e){i.uniform3uiv(this.addr,e)}function c_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Lu:o=c0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||u0,r[o])}function d_(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||d0,r[o])}function f_(i,e,t){let n=this.cache,s=e.length,r=Gc(t,s);cn(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||h0,r[o])}function p_(i){switch(i){case 5126:return Zx;case 35664:return Jx;case 35665:return Kx;case 35666:return jx;case 35674:return Qx;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}var Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yx(t.type)}},Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},Fu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Pu=/(\w+)(\])?(\[|\.)?/g;function Jf(i,e){i.seq.push(e),i.map[e.id]=e}function m_(i,e,t){let n=i.name,s=n.length;for(Pu.lastIndex=0;;){let r=Pu.exec(n),o=Pu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jf(t,c===void 0?new Nu(a,i,e):new Uu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Fu(a),Jf(t,u)),t=u}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);m_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g_=37297,x_=0;function __(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jf=new _t;function y_(i){Et._getMatrix(jf,Et.workingColorSpace,i);let e=`mat3( ${jf.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(i)){case yo:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+__(i.getShaderSource(e),a)}else return r}function v_(i,e){let t=y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var b_={[lu]:"Linear",[cu]:"Reinhard",[hu]:"Cineon",[jo]:"ACESFilmic",[du]:"AgX",[fu]:"Neutral",[uu]:"Custom"};function M_(i,e){let t=b_[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bc=new U;function S_(){Et.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),e=Bc.y.toFixed(4),t=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function T_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function aa(i){return i!==""}function e0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function t0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ou(i){return i.replace(A_,C_)}var R_=new Map;function C_(i,e){let t=yt[e];if(t===void 0){let n=R_.get(e);if(n!==void 0)t=yt[n],dt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ou(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(i){return i.replace(I_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var D_={[ks]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function L_(i){return D_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N_={[xs]:"ENVMAP_TYPE_CUBE",[Bs]:"ENVMAP_TYPE_CUBE",[Qo]:"ENVMAP_TYPE_CUBE_UV"};function U_(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":N_[i.envMapMode]||"ENVMAP_TYPE_CUBE"}var F_={[Bs]:"ENVMAP_MODE_REFRACTION"};function O_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":F_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k_={[ql]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[_f]:"ENVMAP_BLENDING_ADD"};function B_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":k_[i.combine]||"ENVMAP_BLENDING_NONE"}function z_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function V_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=L_(t),c=U_(t),h=O_(t),u=B_(t),d=z_(t),f=w_(t),g=T_(r),_=s.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(aa).join(`
`),p.length>0&&(p+=`
`)):(m=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),p=[i0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?yt.tonemapping_pars_fragment:"",t.toneMapping!==hi?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,v_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),o=Ou(o),o=e0(o,t),o=t0(o,t),a=Ou(a),a=e0(a,t),a=t0(a,t),o=n0(o),a=n0(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+m+o,S=x+p+a,R=Kf(s,s.VERTEX_SHADER,M),T=Kf(s,s.FRAGMENT_SHADER,S);s.attachShader(_,R),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function N(C){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(_)||"",$=s.getShaderInfoLog(R)||"",B=s.getShaderInfoLog(T)||"",F=H.trim(),q=$.trim(),k=B.trim(),D=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,T);else{let le=Qf(s,R,"vertex"),be=Qf(s,T,"fragment");ut("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+le+`
`+be)}else F!==""?dt("WebGLProgram: Program Info Log:",F):(q===""||k==="")&&(z=!1);z&&(C.diagnostics={runnable:D,programLog:F,vertexShader:{log:q,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(R),s.deleteShader(T),y=new Xr(s,_),w=E_(s,_)}let y;this.getUniforms=function(){return y===void 0&&N(this),y};let w;this.getAttributes=function(){return w===void 0&&N(this),w};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(_,g_)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}var H_=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bu(e),t.set(e,n)),n}},Bu=class{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}};function G_(i,e,t,n,s,r){let o=new Er,a=new ku,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function _(y,w,V,C,H){let $=C.fog,B=H.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||F,q),D=k&&k.mapping===Qo?k.image.height:null,z=f[y.type];y.precision!==null&&(d=n.getMaxPrecision(y.precision),d!==y.precision&&dt("WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let le=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,be=le!==void 0?le.length:0,_e=0;B.morphAttributes.position!==void 0&&(_e=1),B.morphAttributes.normal!==void 0&&(_e=2),B.morphAttributes.color!==void 0&&(_e=3);let fe,$e,nt,re;if(z){let ce=Ei[z];fe=ce.vertexShader,$e=ce.fragmentShader}else fe=y.vertexShader,$e=y.fragmentShader,a.update(y),nt=a.getVertexShaderID(y),re=a.getFragmentShaderID(y);let Te=i.getRenderTarget(),Ee=i.state.buffers.depth.getReversed(),he=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,Ae=!!y.map,Ze=!!y.matcap,xe=!!k,Q=!!y.aoMap,ue=!!y.lightMap,de=!!y.bumpMap,Ce=!!y.normalMap,b=!!y.displacementMap,Z=!!y.emissiveMap,W=!!y.metalnessMap,ee=!!y.roughnessMap,te=y.anisotropy>0,E=y.clearcoat>0,v=y.dispersion>0,O=y.iridescence>0,K=y.sheen>0,pe=y.transmission>0,se=te&&!!y.anisotropyMap,Oe=E&&!!y.clearcoatMap,Pe=E&&!!y.clearcoatNormalMap,Ge=E&&!!y.clearcoatRoughnessMap,Ke=O&&!!y.iridescenceMap,Ie=O&&!!y.iridescenceThicknessMap,Le=K&&!!y.sheenColorMap,je=K&&!!y.sheenRoughnessMap,Qe=!!y.specularMap,Ve=!!y.specularColorMap,gt=!!y.specularIntensityMap,X=pe&&!!y.transmissionMap,Fe=pe&&!!y.thicknessMap,Ne=!!y.gradientMap,I=!!y.alphaMap,P=y.alphaTest>0,L=!!y.alphaHash,G=!!y.extensions,Y=hi;y.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Y=i.toneMapping);let me={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:fe,fragmentShader:$e,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:he,instancingColor:he&&H.instanceColor!==null,instancingMorph:he&&H.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Us,alphaToCoverage:!!y.alphaToCoverage,map:Ae,matcap:Ze,envMap:xe,envMapMode:xe&&k.mapping,envMapCubeUVHeight:D,aoMap:Q,lightMap:ue,bumpMap:de,normalMap:Ce,displacementMap:b,emissiveMap:Z,normalMapObjectSpace:Ce&&y.normalMapType===bf,normalMapTangentSpace:Ce&&y.normalMapType===Uc,metalnessMap:W,roughnessMap:ee,anisotropy:te,anisotropyMap:se,clearcoat:E,clearcoatMap:Oe,clearcoatNormalMap:Pe,clearcoatRoughnessMap:Ge,dispersion:v,iridescence:O,iridescenceMap:Ke,iridescenceThicknessMap:Ie,sheen:K,sheenColorMap:Le,sheenRoughnessMap:je,specularMap:Qe,specularColorMap:Ve,specularIntensityMap:gt,transmission:pe,transmissionMap:X,thicknessMap:Fe,gradientMap:Ne,opaque:y.transparent===!1&&y.blending===Ls&&y.alphaToCoverage===!1,alphaMap:I,alphaTest:P,alphaHash:L,combine:y.combine,mapUv:Ae&&g(y.map.channel),aoMapUv:Q&&g(y.aoMap.channel),lightMapUv:ue&&g(y.lightMap.channel),bumpMapUv:de&&g(y.bumpMap.channel),normalMapUv:Ce&&g(y.normalMap.channel),displacementMapUv:b&&g(y.displacementMap.channel),emissiveMapUv:Z&&g(y.emissiveMap.channel),metalnessMapUv:W&&g(y.metalnessMap.channel),roughnessMapUv:ee&&g(y.roughnessMap.channel),anisotropyMapUv:se&&g(y.anisotropyMap.channel),clearcoatMapUv:Oe&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:Pe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:je&&g(y.sheenRoughnessMap.channel),specularMapUv:Qe&&g(y.specularMap.channel),specularColorMapUv:Ve&&g(y.specularColorMap.channel),specularIntensityMapUv:gt&&g(y.specularIntensityMap.channel),transmissionMapUv:X&&g(y.transmissionMap.channel),thicknessMapUv:Fe&&g(y.thicknessMap.channel),alphaMapUv:I&&g(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ce||te),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!B.attributes.uv&&(Ae||I),fog:!!$,useFog:y.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&Ce===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:H.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:_e,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Y,decodeVideoTexture:Ae&&y.map.isVideoTexture===!0&&Et.getTransfer(y.map.colorSpace)===Lt,decodeVideoTextureEmissive:Z&&y.emissiveMap.isVideoTexture===!0&&Et.getTransfer(y.emissiveMap.colorSpace)===Lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bt,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:G&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(G&&y.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function m(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let V in y.defines)w.push(V),w.push(y.defines[V]);return y.isRawShaderMaterial===!1&&(p(w,y),x(w,y),w.push(i.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function p(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function x(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){let w=f[y.type],V;if(w){let C=Ei[w];V=kf.clone(C.uniforms)}else V=y.uniforms;return V}function S(y,w){let V=h.get(w);return V!==void 0?++V.usedTimes:(V=new V_(i,w,y,s),c.push(V),h.set(w,V)),V}function R(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){a.remove(y)}function N(){a.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:M,acquireProgram:S,releaseProgram:R,releaseShaderCache:T,programs:c,dispose:N}}function W_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function X_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function s0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function r0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,_,m,p){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=o(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=m,x.group=p),e++,x}function l(d,f,g,_,m,p){let x=a(d,f,g,_,m,p);g.transmission>0?n.push(x):g.transparent===!0?s.push(x):t.push(x)}function c(d,f,g,_,m,p){let x=a(d,f,g,_,m,p);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||X_),n.length>1&&n.sort(f||s0),s.length>1&&s.sort(f||s0)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function q_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new r0,i.set(n,[o])):s>=r.length?(o=new r0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new pt};break;case"SpotLight":t={position:new U,direction:new U,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Y_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z_=0;function J_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function K_(i){let e=new $_,t=Y_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new Mt,o=new Mt;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,M=0,S=0,R=0,T=0,N=0;c.sort(J_);for(let w=0,V=c.length;w<V;w++){let C=c[w],H=C.color,$=C.intensity,B=C.distance,F=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===zs?F=C.shadow.map.texture:F=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=H.r*$,u+=H.g*$,d+=H.b*$;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],$);N++}else if(C.isDirectionalLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,D=t.get(C);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=q,f++}else if(C.isSpotLight){let q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(H).multiplyScalar($),q.distance=B,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[_]=q;let k=C.shadow;if(C.map&&(n.spotLightMap[R]=C.map,R++,k.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=k.matrix,C.castShadow){let D=t.get(C);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=F,S++}_++}else if(C.isRectAreaLight){let q=e.get(C);q.color.copy(H).multiplyScalar($),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=q,m++}else if(C.isPointLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let k=C.shadow,D=t.get(C);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=q,g++}else if(C.isHemisphereLight){let q=e.get(C);q.skyColor.copy(C.color).multiplyScalar($),q.groundColor.copy(C.groundColor).multiplyScalar($),n.hemi[p]=q,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let y=n.hash;(y.directionalLength!==f||y.pointLength!==g||y.spotLength!==_||y.rectAreaLength!==m||y.hemiLength!==p||y.numDirectionalShadows!==x||y.numPointShadows!==M||y.numSpotShadows!==S||y.numSpotMaps!==R||y.numLightProbes!==N)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=S+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=N,y.directionalLength=f,y.pointLength=g,y.spotLength=_,y.rectAreaLength=m,y.hemiLength=p,y.numDirectionalShadows=x,y.numPointShadows=M,y.numSpotShadows=S,y.numSpotMaps=R,y.numLightProbes=N,n.version=Z_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let M=c[p];if(M.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(M.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let S=n.rectArea[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let S=n.hemi[_];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function o0(i){let e=new K_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function j_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new o0(i),e.set(s,[a])):r>=o.length?(a=new o0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Q_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ey=`uniform sampler2D shadow_pass;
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
}`,ty=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ny=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],a0=new Mt,oa=new U,Du=new U;function iy(i,e,t){let n=new Pr,s=new Re,r=new Re,o=new $t,a=new Dl,l=new Ll,c={},h=t.maxTextureSize,u={[zi]:on,[on]:zi,[Bt]:Bt},d=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:Q_,fragmentShader:ey}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let p=this.type;this.render=function(T,N,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Kd&&(dt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ks);let w=i.getRenderTarget(),V=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Si),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let $=p!==this.type;$&&N.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(F=>F.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,F=T.length;B<F;B++){let q=T[B],k=q.shadow;if(k===void 0){dt("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let D=k.getFrameExtents();s.multiply(D),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,k.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=z,k.map===null||$===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Vr){if(q.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new In(s.x,s.y,{format:zs,type:wi,minFilter:ln,magFilter:ln,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new us(s.x,s.y,ei),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=yi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn}else q.isPointLight?(k.map=new zc(s.x),k.map.depthTexture=new wl(s.x,ui)):(k.map=new In(s.x,s.y),k.map.depthTexture=new us(s.x,s.y,ui)),k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=yi,this.type===ks?(k.map.depthTexture.compareFunction=z?Oc:Fc,k.map.depthTexture.minFilter=ln,k.map.depthTexture.magFilter=ln):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=pn,k.map.depthTexture.magFilter=pn);k.camera.updateProjectionMatrix()}let le=k.map.isWebGLCubeRenderTarget?6:1;for(let be=0;be<le;be++){if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,be),i.clear();else{be===0&&(i.setRenderTarget(k.map),i.clear());let _e=k.getViewport(be);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),H.viewport(o)}if(q.isPointLight){let _e=k.camera,fe=k.matrix,$e=q.distance||_e.far;$e!==_e.far&&(_e.far=$e,_e.updateProjectionMatrix()),oa.setFromMatrixPosition(q.matrixWorld),_e.position.copy(oa),Du.copy(_e.position),Du.add(ty[be]),_e.up.copy(ny[be]),_e.lookAt(Du),_e.updateMatrixWorld(),fe.makeTranslation(-oa.x,-oa.y,-oa.z),a0.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse),k._frustum.setFromProjectionMatrix(a0,_e.coordinateSystem,_e.reversedDepth)}else k.updateMatrices(q);n=k.getFrustum(),S(N,y,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===Vr&&x(k,y),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,V,C)};function x(T,N){let y=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new In(s.x,s.y,{format:zs,type:wi})),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(N,null,y,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(N,null,y,f,_,null)}function M(T,N,y,w){let V=null,C=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)V=C;else if(V=y.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){let H=V.uuid,$=N.uuid,B=c[H];B===void 0&&(B={},c[H]=B);let F=B[$];F===void 0&&(F=V.clone(),B[$]=F,N.addEventListener("dispose",R)),V=F}if(V.visible=N.visible,V.wireframe=N.wireframe,w===Vr?V.side=N.shadowSide!==null?N.shadowSide:N.side:V.side=N.shadowSide!==null?N.shadowSide:u[N.side],V.alphaMap=N.alphaMap,V.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,V.map=N.map,V.clipShadows=N.clipShadows,V.clippingPlanes=N.clippingPlanes,V.clipIntersection=N.clipIntersection,V.displacementMap=N.displacementMap,V.displacementScale=N.displacementScale,V.displacementBias=N.displacementBias,V.wireframeLinewidth=N.wireframeLinewidth,V.linewidth=N.linewidth,y.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let H=i.properties.get(V);H.light=y}return V}function S(T,N,y,w,V){if(T.visible===!1)return;if(T.layers.test(N.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&V===Vr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let $=e.update(T),B=T.material;if(Array.isArray(B)){let F=$.groups;for(let q=0,k=F.length;q<k;q++){let D=F[q],z=B[D.materialIndex];if(z&&z.visible){let le=M(T,z,w,V);T.onBeforeShadow(i,T,N,y,$,le,D),i.renderBufferDirect(y,null,$,le,T,D),T.onAfterShadow(i,T,N,y,$,le,D)}}}else if(B.visible){let F=M(T,B,w,V);T.onBeforeShadow(i,T,N,y,$,F,null),i.renderBufferDirect(y,null,$,F,T,null),T.onAfterShadow(i,T,N,y,$,F,null)}}let H=T.children;for(let $=0,B=H.length;$<B;$++)S(H[$],N,y,w,V)}function R(T){T.target.removeEventListener("dispose",R);for(let y in c){let w=c[y],V=T.target.uuid;V in w&&(w[V].dispose(),delete w[V])}}}function sy(i,e){function t(){let X=!1,Fe=new $t,Ne=null,I=new $t(0,0,0,0);return{setMask:function(P){Ne!==P&&!X&&(i.colorMask(P,P,P,P),Ne=P)},setLocked:function(P){X=P},setClear:function(P,L,G,Y,me){me===!0&&(P*=Y,L*=Y,G*=Y),Fe.set(P,L,G,Y),I.equals(Fe)===!1&&(i.clearColor(P,L,G,Y),I.copy(Fe))},reset:function(){X=!1,Ne=null,I.set(-1,0,0,0)}}}function n(){let X=!1,Fe=!1,Ne=null,I=null,P=null;return{setReversed:function(L){if(Fe!==L){let G=e.get("EXT_clip_control");L?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT),Fe=L;let Y=P;P=null,this.setClear(Y)}},getReversed:function(){return Fe},setTest:function(L){L?Te(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(L){Ne!==L&&!X&&(i.depthMask(L),Ne=L)},setFunc:function(L){if(Fe&&(L=Pf[L]),I!==L){switch(L){case cl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}I=L}},setLocked:function(L){X=L},setClear:function(L){P!==L&&(P=L,Fe&&(L=1-L),i.clearDepth(L))},reset:function(){X=!1,Ne=null,I=null,P=null,Fe=!1}}}function s(){let X=!1,Fe=null,Ne=null,I=null,P=null,L=null,G=null,Y=null,me=null;return{setTest:function(ce){X||(ce?Te(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(ce){Fe!==ce&&!X&&(i.stencilMask(ce),Fe=ce)},setFunc:function(ce,ge,De){(Ne!==ce||I!==ge||P!==De)&&(i.stencilFunc(ce,ge,De),Ne=ce,I=ge,P=De)},setOp:function(ce,ge,De){(L!==ce||G!==ge||Y!==De)&&(i.stencilOp(ce,ge,De),L=ce,G=ge,Y=De)},setLocked:function(ce){X=ce},setClear:function(ce){me!==ce&&(i.clearStencil(ce),me=ce)},reset:function(){X=!1,Fe=null,Ne=null,I=null,P=null,L=null,G=null,Y=null,me=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,M=null,S=null,R=null,T=null,N=new pt(0,0,0),y=0,w=!1,V=null,C=null,H=null,$=null,B=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,k=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),q=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),q=k>=2);let z=null,le={},be=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),fe=new $t().fromArray(be),$e=new $t().fromArray(_e);function nt(X,Fe,Ne,I){let P=new Uint8Array(4),L=i.createTexture();i.bindTexture(X,L),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let G=0;G<Ne;G++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Fe,0,i.RGBA,1,1,I,0,i.RGBA,i.UNSIGNED_BYTE,P):i.texImage2D(Fe+G,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,P);return L}let re={};re[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Te(i.DEPTH_TEST),o.setFunc(Ns),de(!1),Ce(ru),Te(i.CULL_FACE),Q(Si);function Te(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function Ee(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function he(X,Fe){return u[X]!==Fe?(i.bindFramebuffer(X,Fe),u[X]=Fe,X===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Fe),X===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Fe),!0):!1}function ye(X,Fe){let Ne=f,I=!1;if(X){Ne=d.get(Fe),Ne===void 0&&(Ne=[],d.set(Fe,Ne));let P=X.textures;if(Ne.length!==P.length||Ne[0]!==i.COLOR_ATTACHMENT0){for(let L=0,G=P.length;L<G;L++)Ne[L]=i.COLOR_ATTACHMENT0+L;Ne.length=P.length,I=!0}}else Ne[0]!==i.BACK&&(Ne[0]=i.BACK,I=!0);I&&i.drawBuffers(Ne)}function Ae(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let Ze={[cs]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};Ze[tf]=i.MIN,Ze[nf]=i.MAX;let xe={[sf]:i.ZERO,[rf]:i.ONE,[of]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(X,Fe,Ne,I,P,L,G,Y,me,ce){if(X===Si){_===!0&&(Ee(i.BLEND),_=!1);return}if(_===!1&&(Te(i.BLEND),_=!0),X!==jd){if(X!==m||ce!==w){if((p!==cs||S!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,S=cs),ce)switch(X){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFunc(i.ONE,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case au:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",X);break}else switch(X){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ou:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",X);break}x=null,M=null,R=null,T=null,N.set(0,0,0),y=0,m=X,w=ce}return}P=P||Fe,L=L||Ne,G=G||I,(Fe!==p||P!==S)&&(i.blendEquationSeparate(Ze[Fe],Ze[P]),p=Fe,S=P),(Ne!==x||I!==M||L!==R||G!==T)&&(i.blendFuncSeparate(xe[Ne],xe[I],xe[L],xe[G]),x=Ne,M=I,R=L,T=G),(Y.equals(N)===!1||me!==y)&&(i.blendColor(Y.r,Y.g,Y.b,me),N.copy(Y),y=me),m=X,w=!1}function ue(X,Fe){X.side===Bt?Ee(i.CULL_FACE):Te(i.CULL_FACE);let Ne=X.side===on;Fe&&(Ne=!Ne),de(Ne),X.blending===Ls&&X.transparent===!1?Q(Si):Q(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let I=X.stencilWrite;a.setTest(I),I&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Z(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(X){V!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),V=X)}function Ce(X){X!==Zd?(Te(i.CULL_FACE),X!==C&&(X===ru?i.cullFace(i.BACK):X===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),C=X}function b(X){X!==H&&(q&&i.lineWidth(X),H=X)}function Z(X,Fe,Ne){X?(Te(i.POLYGON_OFFSET_FILL),($!==Fe||B!==Ne)&&($=Fe,B=Ne,o.getReversed()&&(Fe=-Fe),i.polygonOffset(Fe,Ne))):Ee(i.POLYGON_OFFSET_FILL)}function W(X){X?Te(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function ee(X){X===void 0&&(X=i.TEXTURE0+F-1),z!==X&&(i.activeTexture(X),z=X)}function te(X,Fe,Ne){Ne===void 0&&(z===null?Ne=i.TEXTURE0+F-1:Ne=z);let I=le[Ne];I===void 0&&(I={type:void 0,texture:void 0},le[Ne]=I),(I.type!==X||I.texture!==Fe)&&(z!==Ne&&(i.activeTexture(Ne),z=Ne),i.bindTexture(X,Fe||re[X]),I.type=X,I.texture=Fe)}function E(){let X=le[z];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function v(){try{i.compressedTexImage2D(...arguments)}catch(X){ut("WebGLState:",X)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(X){ut("WebGLState:",X)}}function K(){try{i.texSubImage2D(...arguments)}catch(X){ut("WebGLState:",X)}}function pe(){try{i.texSubImage3D(...arguments)}catch(X){ut("WebGLState:",X)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(X){ut("WebGLState:",X)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(X){ut("WebGLState:",X)}}function Pe(){try{i.texStorage2D(...arguments)}catch(X){ut("WebGLState:",X)}}function Ge(){try{i.texStorage3D(...arguments)}catch(X){ut("WebGLState:",X)}}function Ke(){try{i.texImage2D(...arguments)}catch(X){ut("WebGLState:",X)}}function Ie(){try{i.texImage3D(...arguments)}catch(X){ut("WebGLState:",X)}}function Le(X){fe.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),fe.copy(X))}function je(X){$e.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),$e.copy(X))}function Qe(X,Fe){let Ne=c.get(Fe);Ne===void 0&&(Ne=new WeakMap,c.set(Fe,Ne));let I=Ne.get(X);I===void 0&&(I=i.getUniformBlockIndex(Fe,X.name),Ne.set(X,I))}function Ve(X,Fe){let I=c.get(Fe).get(X);l.get(Fe)!==I&&(i.uniformBlockBinding(Fe,I,X.__bindingPointIndex),l.set(Fe,I))}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,le={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,M=null,S=null,R=null,T=null,N=new pt(0,0,0),y=0,w=!1,V=null,C=null,H=null,$=null,B=null,fe.set(0,0,i.canvas.width,i.canvas.height),$e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Te,disable:Ee,bindFramebuffer:he,drawBuffers:ye,useProgram:Ae,setBlending:Q,setMaterial:ue,setFlipSided:de,setCullFace:Ce,setLineWidth:b,setPolygonOffset:Z,setScissorTest:W,activeTexture:ee,bindTexture:te,unbindTexture:E,compressedTexImage2D:v,compressedTexImage3D:O,texImage2D:Ke,texImage3D:Ie,updateUBOMapping:Qe,uniformBlockBinding:Ve,texStorage2D:Pe,texStorage3D:Ge,texSubImage2D:K,texSubImage3D:pe,compressedTexSubImage2D:se,compressedTexSubImage3D:Oe,scissor:Le,viewport:je,reset:gt}}function ry(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return f?new OffscreenCanvas(E,v):vo("canvas")}function _(E,v,O){let K=1,pe=te(E);if((pe.width>O||pe.height>O)&&(K=O/Math.max(pe.width,pe.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let se=Math.floor(K*pe.width),Oe=Math.floor(K*pe.height);u===void 0&&(u=g(se,Oe));let Pe=v?g(se,Oe):u;return Pe.width=se,Pe.height=Oe,Pe.getContext("2d").drawImage(E,0,0,se,Oe),dt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+se+"x"+Oe+")."),Pe}else return"data"in E&&dt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,v,O,K,pe=!1){if(E!==null){if(i[E]!==void 0)return i[E];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let se=v;if(v===i.RED&&(O===i.FLOAT&&(se=i.R32F),O===i.HALF_FLOAT&&(se=i.R16F),O===i.UNSIGNED_BYTE&&(se=i.R8)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.R8UI),O===i.UNSIGNED_SHORT&&(se=i.R16UI),O===i.UNSIGNED_INT&&(se=i.R32UI),O===i.BYTE&&(se=i.R8I),O===i.SHORT&&(se=i.R16I),O===i.INT&&(se=i.R32I)),v===i.RG&&(O===i.FLOAT&&(se=i.RG32F),O===i.HALF_FLOAT&&(se=i.RG16F),O===i.UNSIGNED_BYTE&&(se=i.RG8)),v===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.RG8UI),O===i.UNSIGNED_SHORT&&(se=i.RG16UI),O===i.UNSIGNED_INT&&(se=i.RG32UI),O===i.BYTE&&(se=i.RG8I),O===i.SHORT&&(se=i.RG16I),O===i.INT&&(se=i.RG32I)),v===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.RGB8UI),O===i.UNSIGNED_SHORT&&(se=i.RGB16UI),O===i.UNSIGNED_INT&&(se=i.RGB32UI),O===i.BYTE&&(se=i.RGB8I),O===i.SHORT&&(se=i.RGB16I),O===i.INT&&(se=i.RGB32I)),v===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),O===i.UNSIGNED_INT&&(se=i.RGBA32UI),O===i.BYTE&&(se=i.RGBA8I),O===i.SHORT&&(se=i.RGBA16I),O===i.INT&&(se=i.RGBA32I)),v===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),v===i.RGBA){let Oe=pe?yo:Et.getTransfer(K);O===i.FLOAT&&(se=i.RGBA32F),O===i.HALF_FLOAT&&(se=i.RGBA16F),O===i.UNSIGNED_BYTE&&(se=Oe===Lt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function S(E,v){let O;return E?v===null||v===ui||v===Gr?O=i.DEPTH24_STENCIL8:v===ei?O=i.DEPTH32F_STENCIL8:v===Hr&&(O=i.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ui||v===Gr?O=i.DEPTH_COMPONENT24:v===ei?O=i.DEPTH_COMPONENT32F:v===Hr&&(O=i.DEPTH_COMPONENT16),O}function R(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==pn&&E.minFilter!==ln?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function T(E){let v=E.target;v.removeEventListener("dispose",T),y(v),v.isVideoTexture&&h.delete(v)}function N(E){let v=E.target;v.removeEventListener("dispose",N),V(v)}function y(E){let v=n.get(E);if(v.__webglInit===void 0)return;let O=E.source,K=d.get(O);if(K){let pe=K[v.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&w(E),Object.keys(K).length===0&&d.delete(O)}n.remove(E)}function w(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let O=E.source,K=d.get(O);delete K[v.__cacheKey],o.memory.textures--}function V(E){let v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let pe=0;pe<v.__webglFramebuffer[K].length;pe++)i.deleteFramebuffer(v.__webglFramebuffer[K][pe]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let O=E.textures;for(let K=0,pe=O.length;K<pe;K++){let se=n.get(O[K]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(O[K])}n.remove(E)}let C=0;function H(){C=0}function $(){let E=C;return E>=s.maxTextures&&dt("WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function B(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function F(E,v){let O=n.get(E);if(E.isVideoTexture&&W(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&O.__version!==E.version){let K=E.image;if(K===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{re(O,E,v);return}}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function q(E,v){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){re(O,E,v);return}else E.isExternalTexture&&(O.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function k(E,v){let O=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&O.__version!==E.version){re(O,E,v);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function D(E,v){let O=n.get(E);if(E.isCubeDepthTexture!==!0&&E.version>0&&O.__version!==E.version){Te(O,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let z={[hs]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[gl]:i.MIRRORED_REPEAT},le={[pn]:i.NEAREST,[yf]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Zl]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},be={[Mf]:i.NEVER,[Af]:i.ALWAYS,[Sf]:i.LESS,[Fc]:i.LEQUAL,[wf]:i.EQUAL,[Oc]:i.GEQUAL,[Tf]:i.GREATER,[Ef]:i.NOTEQUAL};function _e(E,v){if(v.type===ei&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===ln||v.magFilter===Zl||v.magFilter===ea||v.magFilter===_s||v.minFilter===ln||v.minFilter===Zl||v.minFilter===ea||v.minFilter===_s)&&dt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,z[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,z[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,z[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,le[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,le[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===pn||v.minFilter!==ea&&v.minFilter!==_s||v.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function fe(E,v){let O=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",T));let K=v.source,pe=d.get(K);pe===void 0&&(pe={},d.set(K,pe));let se=B(v);if(se!==E.__cacheKey){pe[se]===void 0&&(pe[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),pe[se].usedTimes++;let Oe=pe[E.__cacheKey];Oe!==void 0&&(pe[E.__cacheKey].usedTimes--,Oe.usedTimes===0&&w(v)),E.__cacheKey=se,E.__webglTexture=pe[se].texture}return O}function $e(E,v,O){return Math.floor(Math.floor(E/O)/v)}function nt(E,v,O,K){let se=E.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,O,K,v.data);else{se.sort((Ie,Le)=>Ie.start-Le.start);let Oe=0;for(let Ie=1;Ie<se.length;Ie++){let Le=se[Oe],je=se[Ie],Qe=Le.start+Le.count,Ve=$e(je.start,v.width,4),gt=$e(Le.start,v.width,4);je.start<=Qe+1&&Ve===gt&&$e(je.start+je.count-1,v.width,4)===Ve?Le.count=Math.max(Le.count,je.start+je.count-Le.start):(++Oe,se[Oe]=je)}se.length=Oe+1;let Pe=i.getParameter(i.UNPACK_ROW_LENGTH),Ge=i.getParameter(i.UNPACK_SKIP_PIXELS),Ke=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ie=0,Le=se.length;Ie<Le;Ie++){let je=se[Ie],Qe=Math.floor(je.start/4),Ve=Math.ceil(je.count/4),gt=Qe%v.width,X=Math.floor(Qe/v.width),Fe=Ve,Ne=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),t.texSubImage2D(i.TEXTURE_2D,0,gt,X,Fe,Ne,O,K,v.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ke)}}function re(E,v,O){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);let pe=fe(E,v),se=v.source;t.bindTexture(K,E.__webglTexture,i.TEXTURE0+O);let Oe=n.get(se);if(se.version!==Oe.__version||pe===!0){t.activeTexture(i.TEXTURE0+O);let Pe=Et.getPrimaries(Et.workingColorSpace),Ge=v.colorSpace===Zi?null:Et.getPrimaries(v.colorSpace),Ke=v.colorSpace===Zi||Pe===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let Ie=_(v.image,!1,s.maxTextureSize);Ie=ee(v,Ie);let Le=r.convert(v.format,v.colorSpace),je=r.convert(v.type),Qe=M(v.internalFormat,Le,je,v.colorSpace,v.isVideoTexture);_e(K,v);let Ve,gt=v.mipmaps,X=v.isVideoTexture!==!0,Fe=Oe.__version===void 0||pe===!0,Ne=se.dataReady,I=R(v,Ie);if(v.isDepthTexture)Qe=S(v.format===ys,v.type),Fe&&(X?t.texStorage2D(i.TEXTURE_2D,1,Qe,Ie.width,Ie.height):t.texImage2D(i.TEXTURE_2D,0,Qe,Ie.width,Ie.height,0,Le,je,null));else if(v.isDataTexture)if(gt.length>0){X&&Fe&&t.texStorage2D(i.TEXTURE_2D,I,Qe,gt[0].width,gt[0].height);for(let P=0,L=gt.length;P<L;P++)Ve=gt[P],X?Ne&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,Ve.width,Ve.height,Le,je,Ve.data):t.texImage2D(i.TEXTURE_2D,P,Qe,Ve.width,Ve.height,0,Le,je,Ve.data);v.generateMipmaps=!1}else X?(Fe&&t.texStorage2D(i.TEXTURE_2D,I,Qe,Ie.width,Ie.height),Ne&&nt(v,Ie,Le,je)):t.texImage2D(i.TEXTURE_2D,0,Qe,Ie.width,Ie.height,0,Le,je,Ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){X&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,I,Qe,gt[0].width,gt[0].height,Ie.depth);for(let P=0,L=gt.length;P<L;P++)if(Ve=gt[P],v.format!==ti)if(Le!==null)if(X){if(Ne)if(v.layerUpdates.size>0){let G=Eu(Ve.width,Ve.height,v.format,v.type);for(let Y of v.layerUpdates){let me=Ve.data.subarray(Y*G/Ve.data.BYTES_PER_ELEMENT,(Y+1)*G/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,Y,Ve.width,Ve.height,1,Le,me)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,Ve.width,Ve.height,Ie.depth,Le,Ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,P,Qe,Ve.width,Ve.height,Ie.depth,0,Ve.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,Ve.width,Ve.height,Ie.depth,Le,je,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,P,Qe,Ve.width,Ve.height,Ie.depth,0,Le,je,Ve.data)}else{X&&Fe&&t.texStorage2D(i.TEXTURE_2D,I,Qe,gt[0].width,gt[0].height);for(let P=0,L=gt.length;P<L;P++)Ve=gt[P],v.format!==ti?Le!==null?X?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,P,0,0,Ve.width,Ve.height,Le,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,P,Qe,Ve.width,Ve.height,0,Ve.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Ne&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,Ve.width,Ve.height,Le,je,Ve.data):t.texImage2D(i.TEXTURE_2D,P,Qe,Ve.width,Ve.height,0,Le,je,Ve.data)}else if(v.isDataArrayTexture)if(X){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,I,Qe,Ie.width,Ie.height,Ie.depth),Ne)if(v.layerUpdates.size>0){let P=Eu(Ie.width,Ie.height,v.format,v.type);for(let L of v.layerUpdates){let G=Ie.data.subarray(L*P/Ie.data.BYTES_PER_ELEMENT,(L+1)*P/Ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,L,Ie.width,Ie.height,1,Le,je,G)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ie.width,Ie.height,Ie.depth,Le,je,Ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Qe,Ie.width,Ie.height,Ie.depth,0,Le,je,Ie.data);else if(v.isData3DTexture)X?(Fe&&t.texStorage3D(i.TEXTURE_3D,I,Qe,Ie.width,Ie.height,Ie.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ie.width,Ie.height,Ie.depth,Le,je,Ie.data)):t.texImage3D(i.TEXTURE_3D,0,Qe,Ie.width,Ie.height,Ie.depth,0,Le,je,Ie.data);else if(v.isFramebufferTexture){if(Fe)if(X)t.texStorage2D(i.TEXTURE_2D,I,Qe,Ie.width,Ie.height);else{let P=Ie.width,L=Ie.height;for(let G=0;G<I;G++)t.texImage2D(i.TEXTURE_2D,G,Qe,P,L,0,Le,je,null),P>>=1,L>>=1}}else if(gt.length>0){if(X&&Fe){let P=te(gt[0]);t.texStorage2D(i.TEXTURE_2D,I,Qe,P.width,P.height)}for(let P=0,L=gt.length;P<L;P++)Ve=gt[P],X?Ne&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,Le,je,Ve):t.texImage2D(i.TEXTURE_2D,P,Qe,Le,je,Ve);v.generateMipmaps=!1}else if(X){if(Fe){let P=te(Ie);t.texStorage2D(i.TEXTURE_2D,I,Qe,P.width,P.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,je,Ie)}else t.texImage2D(i.TEXTURE_2D,0,Qe,Le,je,Ie);m(v)&&p(K),Oe.__version=se.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Te(E,v,O){if(v.image.length!==6)return;let K=fe(E,v),pe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+O);let se=n.get(pe);if(pe.version!==se.__version||K===!0){t.activeTexture(i.TEXTURE0+O);let Oe=Et.getPrimaries(Et.workingColorSpace),Pe=v.colorSpace===Zi?null:Et.getPrimaries(v.colorSpace),Ge=v.colorSpace===Zi||Oe===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let Ke=v.isCompressedTexture||v.image[0].isCompressedTexture,Ie=v.image[0]&&v.image[0].isDataTexture,Le=[];for(let L=0;L<6;L++)!Ke&&!Ie?Le[L]=_(v.image[L],!0,s.maxCubemapSize):Le[L]=Ie?v.image[L].image:v.image[L],Le[L]=ee(v,Le[L]);let je=Le[0],Qe=r.convert(v.format,v.colorSpace),Ve=r.convert(v.type),gt=M(v.internalFormat,Qe,Ve,v.colorSpace),X=v.isVideoTexture!==!0,Fe=se.__version===void 0||K===!0,Ne=pe.dataReady,I=R(v,je);_e(i.TEXTURE_CUBE_MAP,v);let P;if(Ke){X&&Fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,I,gt,je.width,je.height);for(let L=0;L<6;L++){P=Le[L].mipmaps;for(let G=0;G<P.length;G++){let Y=P[G];v.format!==ti?Qe!==null?X?Ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,G,0,0,Y.width,Y.height,Qe,Y.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,G,gt,Y.width,Y.height,0,Y.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,G,0,0,Y.width,Y.height,Qe,Ve,Y.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,G,gt,Y.width,Y.height,0,Qe,Ve,Y.data)}}}else{if(P=v.mipmaps,X&&Fe){P.length>0&&I++;let L=te(Le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,I,gt,L.width,L.height)}for(let L=0;L<6;L++)if(Ie){X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,Le[L].width,Le[L].height,Qe,Ve,Le[L].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,gt,Le[L].width,Le[L].height,0,Qe,Ve,Le[L].data);for(let G=0;G<P.length;G++){let me=P[G].image[L].image;X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,G+1,0,0,me.width,me.height,Qe,Ve,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,G+1,gt,me.width,me.height,0,Qe,Ve,me.data)}}else{X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,Qe,Ve,Le[L]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,gt,Qe,Ve,Le[L]);for(let G=0;G<P.length;G++){let Y=P[G];X?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,G+1,0,0,Qe,Ve,Y.image[L]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+L,G+1,gt,Qe,Ve,Y.image[L])}}}m(v)&&p(i.TEXTURE_CUBE_MAP),se.__version=pe.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Ee(E,v,O,K,pe,se){let Oe=r.convert(O.format,O.colorSpace),Pe=r.convert(O.type),Ge=M(O.internalFormat,Oe,Pe,O.colorSpace),Ke=n.get(v),Ie=n.get(O);if(Ie.__renderTarget=v,!Ke.__hasExternalTextures){let Le=Math.max(1,v.width>>se),je=Math.max(1,v.height>>se);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,se,Ge,Le,je,v.depth,0,Oe,Pe,null):t.texImage2D(pe,se,Ge,Le,je,0,Oe,Pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Z(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,pe,Ie.__webglTexture,0,b(v)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,pe,Ie.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(E,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let K=v.depthTexture,pe=K&&K.isDepthTexture?K.type:null,se=S(v.stencilBuffer,pe),Oe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,b(v),se,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,b(v),se,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,se,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,E)}else{let K=v.textures;for(let pe=0;pe<K.length;pe++){let se=K[pe],Oe=r.convert(se.format,se.colorSpace),Pe=r.convert(se.type),Ge=M(se.internalFormat,Oe,Pe,se.colorSpace);Z(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,b(v),Ge,v.width,v.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,b(v),Ge,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(E,v,O){let K=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let pe=n.get(v.depthTexture);if(pe.__renderTarget=v,(!pe.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),K){if(pe.__webglInit===void 0&&(pe.__webglInit=!0,v.depthTexture.addEventListener("dispose",T)),pe.__webglTexture===void 0){pe.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),_e(i.TEXTURE_CUBE_MAP,v.depthTexture);let Ke=r.convert(v.depthTexture.format),Ie=r.convert(v.depthTexture.type),Le;v.depthTexture.format===yi?Le=i.DEPTH_COMPONENT24:v.depthTexture.format===ys&&(Le=i.DEPTH24_STENCIL8);for(let je=0;je<6;je++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+je,0,Le,v.width,v.height,0,Ke,Ie,null)}}else F(v.depthTexture,0);let se=pe.__webglTexture,Oe=b(v),Pe=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,Ge=v.depthTexture.format===ys?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===yi)Z(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ge,Pe,se,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ge,Pe,se,0);else if(v.depthTexture.format===ys)Z(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ge,Pe,se,0,Oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ge,Pe,se,0);else throw new Error("Unknown depthTexture format")}function Ae(E){let v=n.get(E),O=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let K=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){let pe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",pe)};K.addEventListener("dispose",pe),v.__depthDisposeCallback=pe}v.__boundDepthTexture=K}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(O)for(let K=0;K<6;K++)ye(v.__webglFramebuffer[K],E,K);else{let K=E.texture.mipmaps;K&&K.length>0?ye(v.__webglFramebuffer[0],E,0):ye(v.__webglFramebuffer,E,0)}else if(O){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=i.createRenderbuffer(),he(v.__webglDepthbuffer[K],E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}else{let K=E.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),he(v.__webglDepthbuffer,E,!1);else{let pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,se)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(E,v,O){let K=n.get(E);v!==void 0&&Ee(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ae(E)}function xe(E){let v=E.texture,O=n.get(E),K=n.get(v);E.addEventListener("dispose",N);let pe=E.textures,se=E.isWebGLCubeRenderTarget===!0,Oe=pe.length>1;if(Oe||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,o.memory.textures++),se){O.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[Pe]=[];for(let Ge=0;Ge<v.mipmaps.length;Ge++)O.__webglFramebuffer[Pe][Ge]=i.createFramebuffer()}else O.__webglFramebuffer[Pe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let Pe=0;Pe<v.mipmaps.length;Pe++)O.__webglFramebuffer[Pe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let Pe=0,Ge=pe.length;Pe<Ge;Pe++){let Ke=n.get(pe[Pe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Z(E)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Pe=0;Pe<pe.length;Pe++){let Ge=pe[Pe];O.__webglColorRenderbuffer[Pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Pe]);let Ke=r.convert(Ge.format,Ge.colorSpace),Ie=r.convert(Ge.type),Le=M(Ge.internalFormat,Ke,Ie,Ge.colorSpace,E.isXRRenderTarget===!0),je=b(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,je,Le,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,O.__webglColorRenderbuffer[Pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),he(O.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),_e(i.TEXTURE_CUBE_MAP,v);for(let Pe=0;Pe<6;Pe++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ge=0;Ge<v.mipmaps.length;Ge++)Ee(O.__webglFramebuffer[Pe][Ge],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Ge);else Ee(O.__webglFramebuffer[Pe],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);m(v)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Pe=0,Ge=pe.length;Pe<Ge;Pe++){let Ke=pe[Pe],Ie=n.get(Ke),Le=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Le=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Le,Ie.__webglTexture),_e(Le,Ke),Ee(O.__webglFramebuffer,E,Ke,i.COLOR_ATTACHMENT0+Pe,Le,0),m(Ke)&&p(Le)}t.unbindTexture()}else{let Pe=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Pe=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,K.__webglTexture),_e(Pe,v),v.mipmaps&&v.mipmaps.length>0)for(let Ge=0;Ge<v.mipmaps.length;Ge++)Ee(O.__webglFramebuffer[Ge],E,v,i.COLOR_ATTACHMENT0,Pe,Ge);else Ee(O.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,Pe,0);m(v)&&p(Pe),t.unbindTexture()}E.depthBuffer&&Ae(E)}function Q(E){let v=E.textures;for(let O=0,K=v.length;O<K;O++){let pe=v[O];if(m(pe)){let se=x(E),Oe=n.get(pe).__webglTexture;t.bindTexture(se,Oe),p(se),t.unbindTexture()}}}let ue=[],de=[];function Ce(E){if(E.samples>0){if(Z(E)===!1){let v=E.textures,O=E.width,K=E.height,pe=i.COLOR_BUFFER_BIT,se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(E),Pe=v.length>1;if(Pe)for(let Ke=0;Ke<v.length;Ke++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);let Ge=E.texture.mipmaps;Ge&&Ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ke=0;Ke<v.length;Ke++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ke]);let Ie=n.get(v[Ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,pe,i.NEAREST),l===!0&&(ue.length=0,de.length=0,ue.push(i.COLOR_ATTACHMENT0+Ke),E.depthBuffer&&E.resolveDepthBuffer===!1&&(ue.push(se),de.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,de)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pe)for(let Ke=0;Ke<v.length;Ke++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ke]);let Ie=n.get(v[Ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ke,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function b(E){return Math.min(s.maxSamples,E.samples)}function Z(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function W(E){let v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function ee(E,v){let O=E.colorSpace,K=E.format,pe=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||O!==Us&&O!==Zi&&(Et.getTransfer(O)===Lt?(K!==ti||pe!==Un)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",O)),v}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=H,this.setTexture2D=F,this.setTexture2DArray=q,this.setTexture3D=k,this.setTextureCube=D,this.rebindTextures=Ze,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Z,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function oy(i,e){function t(n,s=Zi){let r,o=Et.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Kl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Jl)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===wi)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===vu)return i.RGB;if(n===ti)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===ys)return i.DEPTH_STENCIL;if(n===Ql)return i.RED;if(n===ec)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===tc)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ac||n===lc)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===uc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===dc)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===bc||n===Mc||n===Sc||n===wc||n===Tc||n===Ec||n===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tc)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ec)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Cc||n===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Dc||n===Lc||n===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ly=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Do(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Sn({vertexShader:ay,fragmentShader:ly,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new zu,p={},x=t.getContextAttributes(),M=null,S=null,R=[],T=[],N=new Re,y=null,w=new tn;w.viewport=new $t;let V=new tn;V.viewport=new $t;let C=[w,V],H=new Xl,$=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Te=R[re];return Te===void 0&&(Te=new Ar,R[re]=Te),Te.getTargetRaySpace()},this.getControllerGrip=function(re){let Te=R[re];return Te===void 0&&(Te=new Ar,R[re]=Te),Te.getGripSpace()},this.getHand=function(re){let Te=R[re];return Te===void 0&&(Te=new Ar,R[re]=Te),Te.getHandSpace()};function F(re){let Te=T.indexOf(re.inputSource);if(Te===-1)return;let Ee=R[Te];Ee!==void 0&&(Ee.update(re.inputSource,re.frame,c||o),Ee.dispatchEvent({type:re.type,data:re.inputSource}))}function q(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",k);for(let re=0;re<R.length;re++){let Te=T[re];Te!==null&&(T[re]=null,R[re].disconnect(Te))}$=null,B=null,m.reset();for(let re in p)delete p[re];e.setRenderTarget(M),f=null,d=null,u=null,s=null,S=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,n.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",q),s.addEventListener("inputsourceschange",k),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(N),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,he=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=x.stencil?ys:yi,he=x.stencil?Gr:ui);let Ae={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ae),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new In(d.textureWidth,d.textureHeight,{format:ti,type:Un,depthTexture:new us(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new In(f.framebufferWidth,f.framebufferHeight,{format:ti,type:Un,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(re){for(let Te=0;Te<re.removed.length;Te++){let Ee=re.removed[Te],he=T.indexOf(Ee);he>=0&&(T[he]=null,R[he].disconnect(Ee))}for(let Te=0;Te<re.added.length;Te++){let Ee=re.added[Te],he=T.indexOf(Ee);if(he===-1){for(let Ae=0;Ae<R.length;Ae++)if(Ae>=T.length){T.push(Ee),he=Ae;break}else if(T[Ae]===null){T[Ae]=Ee,he=Ae;break}if(he===-1)break}let ye=R[he];ye&&ye.connect(Ee)}}let D=new U,z=new U;function le(re,Te,Ee){D.setFromMatrixPosition(Te.matrixWorld),z.setFromMatrixPosition(Ee.matrixWorld);let he=D.distanceTo(z),ye=Te.projectionMatrix.elements,Ae=Ee.projectionMatrix.elements,Ze=ye[14]/(ye[10]-1),xe=ye[14]/(ye[10]+1),Q=(ye[9]+1)/ye[5],ue=(ye[9]-1)/ye[5],de=(ye[8]-1)/ye[0],Ce=(Ae[8]+1)/Ae[0],b=Ze*de,Z=Ze*Ce,W=he/(-de+Ce),ee=W*-de;if(Te.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(ee),re.translateZ(W),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),ye[10]===-1)re.projectionMatrix.copy(Te.projectionMatrix),re.projectionMatrixInverse.copy(Te.projectionMatrixInverse);else{let te=Ze+W,E=xe+W,v=b-ee,O=Z+(he-ee),K=Q*xe/E*te,pe=ue*xe/E*te;re.projectionMatrix.makePerspective(v,O,K,pe,te,E),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function be(re,Te){Te===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Te.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Te=re.near,Ee=re.far;m.texture!==null&&(m.depthNear>0&&(Te=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),H.near=V.near=w.near=Te,H.far=V.far=w.far=Ee,($!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),$=H.near,B=H.far),H.layers.mask=re.layers.mask|6,w.layers.mask=H.layers.mask&-5,V.layers.mask=H.layers.mask&-3;let he=re.parent,ye=H.cameras;be(H,he);for(let Ae=0;Ae<ye.length;Ae++)be(ye[Ae],he);ye.length===2?le(H,w,V):H.projectionMatrix.copy(w.projectionMatrix),_e(re,H,he)};function _e(re,Te,Ee){Ee===null?re.matrix.copy(Te.matrixWorld):(re.matrix.copy(Ee.matrixWorld),re.matrix.invert(),re.matrix.multiply(Te.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Te.projectionMatrix),re.projectionMatrixInverse.copy(Te.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=So*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(re){return p[re]};let fe=null;function $e(re,Te){if(h=Te.getViewerPose(c||o),g=Te,h!==null){let Ee=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let he=!1;Ee.length!==H.cameras.length&&(H.cameras.length=0,he=!0);for(let xe=0;xe<Ee.length;xe++){let Q=Ee[xe],ue=null;if(f!==null)ue=f.getViewport(Q);else{let Ce=u.getViewSubImage(d,Q);ue=Ce.viewport,xe===0&&(e.setRenderTargetTextures(S,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(S))}let de=C[xe];de===void 0&&(de=new tn,de.layers.enable(xe),de.viewport=new $t,C[xe]=de),de.matrix.fromArray(Q.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Q.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(ue.x,ue.y,ue.width,ue.height),xe===0&&(H.matrix.copy(de.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),he===!0&&H.cameras.push(de)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let xe=u.getDepthInformation(Ee[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let xe=0;xe<Ee.length;xe++){let Q=Ee[xe].camera;if(Q){let ue=p[Q];ue||(ue=new Do,p[Q]=ue);let de=u.getCameraImage(Q);ue.sourceTexture=de}}}}for(let Ee=0;Ee<R.length;Ee++){let he=T[Ee],ye=R[Ee];he!==null&&ye!==void 0&&ye.update(he,Te,c||o)}fe&&fe(re,Te),Te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Te}),g=null}let nt=new l0;nt.setAnimationLoop($e),this.setAnimationLoop=function(re){fe=re},this.dispose=function(){}}},Gs=new Pn,cy=new Mt;function hy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,M,S){p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),M=x.envMap,S=x.envMapRotation;M&&(m.envMap.value=M,Gs.copy(S),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),m.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(Gs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uy(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){let S=M.program;n.uniformBlockBinding(x,S)}function c(x,M){let S=s[x.id];S===void 0&&(g(x),S=h(x),s[x.id]=S,x.addEventListener("dispose",m));let R=M.program;n.updateUBOMapping(x,R);let T=e.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){let M=u();x.__bindingPointIndex=M;let S=i.createBuffer(),R=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let M=s[x.id],S=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,N=S.length;T<N;T++){let y=Array.isArray(S[T])?S[T]:[S[T]];for(let w=0,V=y.length;w<V;w++){let C=y[w];if(f(C,T,w,R)===!0){let H=C.__offset,$=Array.isArray(C.value)?C.value:[C.value],B=0;for(let F=0;F<$.length;F++){let q=$[F],k=_(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,H+B,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,B),B+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,M,S,R){let T=x.value,N=M+"_"+S;if(R[N]===void 0)return typeof T=="number"||typeof T=="boolean"?R[N]=T:R[N]=T.clone(),!0;{let y=R[N];if(typeof T=="number"||typeof T=="boolean"){if(y!==T)return R[N]=T,!0}else if(y.equals(T)===!1)return y.copy(T),!0}return!1}function g(x){let M=x.uniforms,S=0,R=16;for(let N=0,y=M.length;N<y;N++){let w=Array.isArray(M[N])?M[N]:[M[N]];for(let V=0,C=w.length;V<C;V++){let H=w[V],$=Array.isArray(H.value)?H.value:[H.value];for(let B=0,F=$.length;B<F;B++){let q=$[B],k=_(q),D=S%R,z=D%k.boundary,le=D+z;S+=z,le!==0&&R-le<k.storage&&(S+=R-le),H.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=S,S+=k.storage}}}let T=S%R;return T>0&&(S+=R-T),x.__size=S,x.__cache={},this}function _(x){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):dt("WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){let M=x.target;M.removeEventListener("dispose",m);let S=o.indexOf(M.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ti=null;function fy(){return Ti===null&&(Ti=new Co(dy,16,16,zs,wi),Ti.name="DFG_LUT",Ti.minFilter=ln,Ti.magFilter=ln,Ti.wrapS=xi,Ti.wrapT=xi,Ti.generateMipmaps=!1,Ti.needsUpdate=!0),Ti}var Vc=class{constructor(e={}){let{canvas:t=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Un}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,m=new Set([nc,tc,ec]),p=new Set([Un,ui,Hr,Gr,Kl,jl]),x=new Uint32Array(4),M=new Int32Array(4),S=null,R=null,T=[],N=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,V=!1;this._outputColorSpace=en;let C=0,H=0,$=null,B=-1,F=null,q=new $t,k=new $t,D=null,z=new pt(0),le=0,be=t.width,_e=t.height,fe=1,$e=null,nt=null,re=new $t(0,0,be,_e),Te=new $t(0,0,be,_e),Ee=!1,he=new Pr,ye=!1,Ae=!1,Ze=new Mt,xe=new U,Q=new $t,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Ce(){return $===null?fe:1}let b=n;function Z(A,j){return t.getContext(A,j)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",G,!1),t.addEventListener("webglcontextrestored",Y,!1),t.addEventListener("webglcontextcreationerror",me,!1),b===null){let j="webgl2";if(b=Z(j,A),b===null)throw Z(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw ut("WebGLRenderer: "+A.message),A}let W,ee,te,E,v,O,K,pe,se,Oe,Pe,Ge,Ke,Ie,Le,je,Qe,Ve,gt,X,Fe,Ne,I;function P(){W=new bx(b),W.init(),Fe=new oy(b,W),ee=new fx(b,W,e,Fe),te=new sy(b,W),ee.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),E=new wx(b),v=new W_,O=new ry(b,W,te,v,ee,Fe,E),K=new vx(w),pe=new Cm(b),Ne=new ux(b,pe),se=new Mx(b,pe,E,Ne),Oe=new Ex(b,se,pe,Ne,E),Ve=new Tx(b,ee,O),Le=new px(v),Pe=new G_(w,K,W,ee,Ne,Le),Ge=new hy(w,v),Ke=new q_,Ie=new j_(W),Qe=new hx(w,K,te,Oe,g,l),je=new iy(w,Oe,ee),I=new uy(b,E,ee,te),gt=new dx(b,W,E),X=new Sx(b,W,E),E.programs=Pe.programs,w.capabilities=ee,w.extensions=W,w.properties=v,w.renderLists=Ke,w.shadowMap=je,w.state=te,w.info=E}P(),_!==Un&&(y=new Rx(_,t.width,t.height,s,r));let L=new Vu(w,b);this.xr=L,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let A=W.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=W.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(A){A!==void 0&&(fe=A,this.setSize(be,_e,!1))},this.getSize=function(A){return A.set(be,_e)},this.setSize=function(A,j,oe=!0){if(L.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}be=A,_e=j,t.width=Math.floor(A*fe),t.height=Math.floor(j*fe),oe===!0&&(t.style.width=A+"px",t.style.height=j+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,A,j)},this.getDrawingBufferSize=function(A){return A.set(be*fe,_e*fe).floor()},this.setDrawingBufferSize=function(A,j,oe){be=A,_e=j,fe=oe,t.width=Math.floor(A*oe),t.height=Math.floor(j*oe),this.setViewport(0,0,A,j)},this.setEffects=function(A){if(_===Un){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let j=0;j<A.length;j++)if(A[j].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(re)},this.setViewport=function(A,j,oe,ie){A.isVector4?re.set(A.x,A.y,A.z,A.w):re.set(A,j,oe,ie),te.viewport(q.copy(re).multiplyScalar(fe).round())},this.getScissor=function(A){return A.copy(Te)},this.setScissor=function(A,j,oe,ie){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,j,oe,ie),te.scissor(k.copy(Te).multiplyScalar(fe).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){te.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){$e=A},this.setTransparentSort=function(A){nt=A},this.getClearColor=function(A){return A.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(A=!0,j=!0,oe=!0){let ie=0;if(A){let ne=!1;if($!==null){let He=$.texture.format;ne=m.has(He)}if(ne){let He=$.texture.type,Je=p.has(He),We=Qe.getClearColor(),et=Qe.getClearAlpha(),st=We.r,xt=We.g,bt=We.b;Je?(x[0]=st,x[1]=xt,x[2]=bt,x[3]=et,b.clearBufferuiv(b.COLOR,0,x)):(M[0]=st,M[1]=xt,M[2]=bt,M[3]=et,b.clearBufferiv(b.COLOR,0,M))}else ie|=b.COLOR_BUFFER_BIT}j&&(ie|=b.DEPTH_BUFFER_BIT),oe&&(ie|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&b.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",G,!1),t.removeEventListener("webglcontextrestored",Y,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Qe.dispose(),Ke.dispose(),Ie.dispose(),v.dispose(),K.dispose(),Oe.dispose(),Ne.dispose(),I.dispose(),Pe.dispose(),L.dispose(),L.removeEventListener("sessionstart",ae),L.removeEventListener("sessionend",Me),Se.stop()};function G(A){A.preventDefault(),bo("WebGLRenderer: Context Lost."),V=!0}function Y(){bo("WebGLRenderer: Context Restored."),V=!1;let A=E.autoReset,j=je.enabled,oe=je.autoUpdate,ie=je.needsUpdate,ne=je.type;P(),E.autoReset=A,je.enabled=j,je.autoUpdate=oe,je.needsUpdate=ie,je.type=ne}function me(A){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ce(A){let j=A.target;j.removeEventListener("dispose",ce),ge(j)}function ge(A){De(A),v.remove(A)}function De(A){let j=v.get(A).programs;j!==void 0&&(j.forEach(function(oe){Pe.releaseProgram(oe)}),A.isShaderMaterial&&Pe.releaseShaderCache(A))}this.renderBufferDirect=function(A,j,oe,ie,ne,He){j===null&&(j=ue);let Je=ne.isMesh&&ne.matrixWorld.determinant()<0,We=fi(A,j,oe,ie,ne);te.setMaterial(ie,Je);let et=oe.index,st=1;if(ie.wireframe===!0){if(et=se.getWireframeAttribute(oe),et===void 0)return;st=2}let xt=oe.drawRange,bt=oe.attributes.position,ot=xt.start*st,Ut=(xt.start+xt.count)*st;He!==null&&(ot=Math.max(ot,He.start*st),Ut=Math.min(Ut,(He.start+He.count)*st)),et!==null?(ot=Math.max(ot,0),Ut=Math.min(Ut,et.count)):bt!=null&&(ot=Math.max(ot,0),Ut=Math.min(Ut,bt.count));let jt=Ut-ot;if(jt<0||jt===1/0)return;Ne.setup(ne,ie,We,oe,et);let Zt,Ft=gt;if(et!==null&&(Zt=pe.get(et),Ft=X,Ft.setIndex(Zt)),ne.isMesh)ie.wireframe===!0?(te.setLineWidth(ie.wireframeLinewidth*Ce()),Ft.setMode(b.LINES)):Ft.setMode(b.TRIANGLES);else if(ne.isLine){let vn=ie.linewidth;vn===void 0&&(vn=1),te.setLineWidth(vn*Ce()),ne.isLineSegments?Ft.setMode(b.LINES):ne.isLineLoop?Ft.setMode(b.LINE_LOOP):Ft.setMode(b.LINE_STRIP)}else ne.isPoints?Ft.setMode(b.POINTS):ne.isSprite&&Ft.setMode(b.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)Mo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let vn=ne._multiDrawStarts,tt=ne._multiDrawCounts,zn=ne._multiDrawCount,It=et?pe.get(et).bytesPerElement:1,si=v.get(ie).currentProgram.getUniforms();for(let pi=0;pi<zn;pi++)si.setValue(b,"_gl_DrawID",pi),Ft.render(vn[pi]/It,tt[pi])}else if(ne.isInstancedMesh)Ft.renderInstances(ot,jt,ne.count);else if(oe.isInstancedBufferGeometry){let vn=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,tt=Math.min(oe.instanceCount,vn);Ft.renderInstances(ot,jt,tt)}else Ft.render(ot,jt)};function we(A,j,oe){A.transparent===!0&&A.side===Bt&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,Tt(A,j,oe),A.side=zi,A.needsUpdate=!0,Tt(A,j,oe),A.side=Bt):Tt(A,j,oe)}this.compile=function(A,j,oe=null){oe===null&&(oe=A),R=Ie.get(oe),R.init(j),N.push(R),oe.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),A!==oe&&A.traverseVisible(function(ne){ne.isLight&&ne.layers.test(j.layers)&&(R.pushLight(ne),ne.castShadow&&R.pushShadow(ne))}),R.setupLights();let ie=new Set;return A.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let He=ne.material;if(He)if(Array.isArray(He))for(let Je=0;Je<He.length;Je++){let We=He[Je];we(We,oe,ne),ie.add(We)}else we(He,oe,ne),ie.add(He)}),R=N.pop(),ie},this.compileAsync=function(A,j,oe=null){let ie=this.compile(A,j,oe);return new Promise(ne=>{function He(){if(ie.forEach(function(Je){v.get(Je).currentProgram.isReady()&&ie.delete(Je)}),ie.size===0){ne(A);return}setTimeout(He,10)}W.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let rt=null;function J(A){rt&&rt(A)}function ae(){Se.stop()}function Me(){Se.start()}let Se=new l0;Se.setAnimationLoop(J),typeof self<"u"&&Se.setContext(self),this.setAnimationLoop=function(A){rt=A,L.setAnimationLoop(A),A===null?Se.stop():Se.start()},L.addEventListener("sessionstart",ae),L.addEventListener("sessionend",Me),this.render=function(A,j){if(j!==void 0&&j.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;let oe=L.enabled===!0&&L.isPresenting===!0,ie=y!==null&&($===null||oe)&&y.begin(w,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(L.cameraAutoUpdate===!0&&L.updateCamera(j),j=L.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,j,$),R=Ie.get(A,N.length),R.init(j),N.push(R),Ze.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),he.setFromProjectionMatrix(Ze,li,j.reversedDepth),Ae=this.localClippingEnabled,ye=Le.init(this.clippingPlanes,Ae),S=Ke.get(A,T.length),S.init(),T.push(S),L.enabled===!0&&L.isPresenting===!0){let Je=w.xr.getDepthSensingMesh();Je!==null&&Be(Je,j,-1/0,w.sortObjects)}Be(A,j,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort($e,nt),de=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,de&&Qe.addToRenderList(S,A),this.info.render.frame++,ye===!0&&Le.beginShadows();let ne=R.state.shadowsArray;if(je.render(ne,A,j),ye===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ie&&y.hasRenderPass())===!1){let Je=S.opaque,We=S.transmissive;if(R.setupLights(),j.isArrayCamera){let et=j.cameras;if(We.length>0)for(let st=0,xt=et.length;st<xt;st++){let bt=et[st];ze(Je,We,A,bt)}de&&Qe.render(A);for(let st=0,xt=et.length;st<xt;st++){let bt=et[st];Xe(S,A,bt,bt.viewport)}}else We.length>0&&ze(Je,We,A,j),de&&Qe.render(A),Xe(S,A,j)}$!==null&&H===0&&(O.updateMultisampleRenderTarget($),O.updateRenderTargetMipmap($)),ie&&y.end(w),A.isScene===!0&&A.onAfterRender(w,A,j),Ne.resetDefaultState(),B=-1,F=null,N.pop(),N.length>0?(R=N[N.length-1],ye===!0&&Le.setGlobalState(w.clippingPlanes,R.state.camera)):R=null,T.pop(),T.length>0?S=T[T.length-1]:S=null};function Be(A,j,oe,ie){if(A.visible===!1)return;if(A.layers.test(j.layers)){if(A.isGroup)oe=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(j);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||he.intersectsSprite(A)){ie&&Q.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ze);let Je=Oe.update(A),We=A.material;We.visible&&S.push(A,Je,We,oe,Q.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||he.intersectsObject(A))){let Je=Oe.update(A),We=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Q.copy(A.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),Q.copy(Je.boundingSphere.center)),Q.applyMatrix4(A.matrixWorld).applyMatrix4(Ze)),Array.isArray(We)){let et=Je.groups;for(let st=0,xt=et.length;st<xt;st++){let bt=et[st],ot=We[bt.materialIndex];ot&&ot.visible&&S.push(A,Je,ot,oe,Q.z,bt)}}else We.visible&&S.push(A,Je,We,oe,Q.z,null)}}let He=A.children;for(let Je=0,We=He.length;Je<We;Je++)Be(He[Je],j,oe,ie)}function Xe(A,j,oe,ie){let{opaque:ne,transmissive:He,transparent:Je}=A;R.setupLightsView(oe),ye===!0&&Le.setGlobalState(w.clippingPlanes,oe),ie&&te.viewport(q.copy(ie)),ne.length>0&&ke(ne,j,oe),He.length>0&&ke(He,j,oe),Je.length>0&&ke(Je,j,oe),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function ze(A,j,oe,ie){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ie.id]===void 0){let ot=W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ie.id]=new In(1,1,{generateMipmaps:!0,type:ot?wi:Un,minFilter:_s,samples:ee.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let He=R.state.transmissionRenderTarget[ie.id],Je=ie.viewport||q;He.setSize(Je.z*w.transmissionResolutionScale,Je.w*w.transmissionResolutionScale);let We=w.getRenderTarget(),et=w.getActiveCubeFace(),st=w.getActiveMipmapLevel();w.setRenderTarget(He),w.getClearColor(z),le=w.getClearAlpha(),le<1&&w.setClearColor(16777215,.5),w.clear(),de&&Qe.render(oe);let xt=w.toneMapping;w.toneMapping=hi;let bt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),R.setupLightsView(ie),ye===!0&&Le.setGlobalState(w.clippingPlanes,ie),ke(A,oe,ie),O.updateMultisampleRenderTarget(He),O.updateRenderTargetMipmap(He),W.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let Ut=0,jt=j.length;Ut<jt;Ut++){let Zt=j[Ut],{object:Ft,geometry:vn,material:tt,group:zn}=Zt;if(tt.side===Bt&&Ft.layers.test(ie.layers)){let It=tt.side;tt.side=on,tt.needsUpdate=!0,ct(Ft,oe,ie,vn,tt,zn),tt.side=It,tt.needsUpdate=!0,ot=!0}}ot===!0&&(O.updateMultisampleRenderTarget(He),O.updateRenderTargetMipmap(He))}w.setRenderTarget(We,et,st),w.setClearColor(z,le),bt!==void 0&&(ie.viewport=bt),w.toneMapping=xt}function ke(A,j,oe){let ie=j.isScene===!0?j.overrideMaterial:null;for(let ne=0,He=A.length;ne<He;ne++){let Je=A[ne],{object:We,geometry:et,group:st}=Je,xt=Je.material;xt.allowOverride===!0&&ie!==null&&(xt=ie),We.layers.test(oe.layers)&&ct(We,j,oe,et,xt,st)}}function ct(A,j,oe,ie,ne,He){A.onBeforeRender(w,j,oe,ie,ne,He),A.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ne.onBeforeRender(w,j,oe,ie,A,He),ne.transparent===!0&&ne.side===Bt&&ne.forceSinglePass===!1?(ne.side=on,ne.needsUpdate=!0,w.renderBufferDirect(oe,j,ie,ne,A,He),ne.side=zi,ne.needsUpdate=!0,w.renderBufferDirect(oe,j,ie,ne,A,He),ne.side=Bt):w.renderBufferDirect(oe,j,ie,ne,A,He),A.onAfterRender(w,j,oe,ie,ne,He)}function Tt(A,j,oe){j.isScene!==!0&&(j=ue);let ie=v.get(A),ne=R.state.lights,He=R.state.shadowsArray,Je=ne.state.version,We=Pe.getParameters(A,ne.state,He,j,oe),et=Pe.getProgramCacheKey(We),st=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?j.environment:null,ie.fog=j.fog;let xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=K.get(A.envMap||ie.environment,xt),ie.envMapRotation=ie.environment!==null&&A.envMap===null?j.environmentRotation:A.envMapRotation,st===void 0&&(A.addEventListener("dispose",ce),st=new Map,ie.programs=st);let bt=st.get(et);if(bt!==void 0){if(ie.currentProgram===bt&&ie.lightsStateVersion===Je)return Bn(A,We),bt}else We.uniforms=Pe.getUniforms(A),A.onBeforeCompile(We,w),bt=Pe.acquireProgram(We,et),st.set(et,bt),ie.uniforms=We.uniforms;let ot=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ot.clippingPlanes=Le.uniform),Bn(A,We),ie.needsLights=Vt(A),ie.lightsStateVersion=Je,ie.needsLights&&(ot.ambientLightColor.value=ne.state.ambient,ot.lightProbe.value=ne.state.probe,ot.directionalLights.value=ne.state.directional,ot.directionalLightShadows.value=ne.state.directionalShadow,ot.spotLights.value=ne.state.spot,ot.spotLightShadows.value=ne.state.spotShadow,ot.rectAreaLights.value=ne.state.rectArea,ot.ltc_1.value=ne.state.rectAreaLTC1,ot.ltc_2.value=ne.state.rectAreaLTC2,ot.pointLights.value=ne.state.point,ot.pointLightShadows.value=ne.state.pointShadow,ot.hemisphereLights.value=ne.state.hemi,ot.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,ot.spotLightMatrix.value=ne.state.spotLightMatrix,ot.spotLightMap.value=ne.state.spotLightMap,ot.pointShadowMatrix.value=ne.state.pointShadowMatrix),ie.currentProgram=bt,ie.uniformsList=null,bt}function Gt(A){if(A.uniformsList===null){let j=A.currentProgram.getUniforms();A.uniformsList=Xr.seqWithValue(j.seq,A.uniforms)}return A.uniformsList}function Bn(A,j){let oe=v.get(A);oe.outputColorSpace=j.outputColorSpace,oe.batching=j.batching,oe.batchingColor=j.batchingColor,oe.instancing=j.instancing,oe.instancingColor=j.instancingColor,oe.instancingMorph=j.instancingMorph,oe.skinning=j.skinning,oe.morphTargets=j.morphTargets,oe.morphNormals=j.morphNormals,oe.morphColors=j.morphColors,oe.morphTargetsCount=j.morphTargetsCount,oe.numClippingPlanes=j.numClippingPlanes,oe.numIntersection=j.numClipIntersection,oe.vertexAlphas=j.vertexAlphas,oe.vertexTangents=j.vertexTangents,oe.toneMapping=j.toneMapping}function fi(A,j,oe,ie,ne){j.isScene!==!0&&(j=ue),O.resetTextureUnits();let He=j.fog,Je=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?j.environment:null,We=$===null?w.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Us,et=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,st=K.get(ie.envMap||Je,et),xt=ie.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,bt=!!oe.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),ot=!!oe.morphAttributes.position,Ut=!!oe.morphAttributes.normal,jt=!!oe.morphAttributes.color,Zt=hi;ie.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Zt=w.toneMapping);let Ft=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,vn=Ft!==void 0?Ft.length:0,tt=v.get(ie),zn=R.state.lights;if(ye===!0&&(Ae===!0||A!==F)){let dn=A===F&&ie.id===B;Le.setState(ie,A,dn)}let It=!1;ie.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==zn.state.version||tt.outputColorSpace!==We||ne.isBatchedMesh&&tt.batching===!1||!ne.isBatchedMesh&&tt.batching===!0||ne.isBatchedMesh&&tt.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&tt.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&tt.instancing===!1||!ne.isInstancedMesh&&tt.instancing===!0||ne.isSkinnedMesh&&tt.skinning===!1||!ne.isSkinnedMesh&&tt.skinning===!0||ne.isInstancedMesh&&tt.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&tt.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&tt.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&tt.instancingMorph===!1&&ne.morphTexture!==null||tt.envMap!==st||ie.fog===!0&&tt.fog!==He||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Le.numPlanes||tt.numIntersection!==Le.numIntersection)||tt.vertexAlphas!==xt||tt.vertexTangents!==bt||tt.morphTargets!==ot||tt.morphNormals!==Ut||tt.morphColors!==jt||tt.toneMapping!==Zt||tt.morphTargetsCount!==vn)&&(It=!0):(It=!0,tt.__version=ie.version);let si=tt.currentProgram;It===!0&&(si=Tt(ie,j,ne));let pi=!1,As=!1,ir=!1,kt=si.getUniforms(),_n=tt.uniforms;if(te.useProgram(si.program)&&(pi=!0,As=!0,ir=!0),ie.id!==B&&(B=ie.id,As=!0),pi||F!==A){te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),kt.setValue(b,"projectionMatrix",A.projectionMatrix),kt.setValue(b,"viewMatrix",A.matrixWorldInverse);let ns=kt.map.cameraPosition;ns!==void 0&&ns.setValue(b,xe.setFromMatrixPosition(A.matrixWorld)),ee.logarithmicDepthBuffer&&kt.setValue(b,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&kt.setValue(b,"isOrthographic",A.isOrthographicCamera===!0),F!==A&&(F=A,As=!0,ir=!0)}if(tt.needsLights&&(zn.state.directionalShadowMap.length>0&&kt.setValue(b,"directionalShadowMap",zn.state.directionalShadowMap,O),zn.state.spotShadowMap.length>0&&kt.setValue(b,"spotShadowMap",zn.state.spotShadowMap,O),zn.state.pointShadowMap.length>0&&kt.setValue(b,"pointShadowMap",zn.state.pointShadowMap,O)),ne.isSkinnedMesh){kt.setOptional(b,ne,"bindMatrix"),kt.setOptional(b,ne,"bindMatrixInverse");let dn=ne.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),kt.setValue(b,"boneTexture",dn.boneTexture,O))}ne.isBatchedMesh&&(kt.setOptional(b,ne,"batchingTexture"),kt.setValue(b,"batchingTexture",ne._matricesTexture,O),kt.setOptional(b,ne,"batchingIdTexture"),kt.setValue(b,"batchingIdTexture",ne._indirectTexture,O),kt.setOptional(b,ne,"batchingColorTexture"),ne._colorsTexture!==null&&kt.setValue(b,"batchingColorTexture",ne._colorsTexture,O));let ts=oe.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&Ve.update(ne,oe,si),(As||tt.receiveShadow!==ne.receiveShadow)&&(tt.receiveShadow=ne.receiveShadow,kt.setValue(b,"receiveShadow",ne.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&j.environment!==null&&(_n.envMapIntensity.value=j.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=fy()),As&&(kt.setValue(b,"toneMappingExposure",w.toneMappingExposure),tt.needsLights&&gh(_n,ir),He&&ie.fog===!0&&Ge.refreshFogUniforms(_n,He),Ge.refreshMaterialUniforms(_n,ie,fe,_e,R.state.transmissionRenderTarget[A.id]),Xr.upload(b,Gt(tt),_n,O)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Xr.upload(b,Gt(tt),_n,O),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&kt.setValue(b,"center",ne.center),kt.setValue(b,"modelViewMatrix",ne.modelViewMatrix),kt.setValue(b,"normalMatrix",ne.normalMatrix),kt.setValue(b,"modelMatrix",ne.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let dn=ie.uniformsGroups;for(let ns=0,sr=dn.length;ns<sr;ns++){let md=dn[ns];I.update(md,si),I.bind(md,si)}}return si}function gh(A,j){A.ambientLightColor.needsUpdate=j,A.lightProbe.needsUpdate=j,A.directionalLights.needsUpdate=j,A.directionalLightShadows.needsUpdate=j,A.pointLights.needsUpdate=j,A.pointLightShadows.needsUpdate=j,A.spotLights.needsUpdate=j,A.spotLightShadows.needsUpdate=j,A.rectAreaLights.needsUpdate=j,A.hemisphereLights.needsUpdate=j}function Vt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,j,oe){let ie=v.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),v.get(A.texture).__webglTexture=j,v.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:oe,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,j){let oe=v.get(A);oe.__webglFramebuffer=j,oe.__useDefaultFramebuffer=j===void 0};let un=b.createFramebuffer();this.setRenderTarget=function(A,j=0,oe=0){$=A,C=j,H=oe;let ie=null,ne=!1,He=!1;if(A){let We=v.get(A);if(We.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(b.FRAMEBUFFER,We.__webglFramebuffer),q.copy(A.viewport),k.copy(A.scissor),D=A.scissorTest,te.viewport(q),te.scissor(k),te.setScissorTest(D),B=-1;return}else if(We.__webglFramebuffer===void 0)O.setupRenderTarget(A);else if(We.__hasExternalTextures)O.rebindTextures(A,v.get(A.texture).__webglTexture,v.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let xt=A.depthTexture;if(We.__boundDepthTexture!==xt){if(xt!==null&&v.has(xt)&&(A.width!==xt.image.width||A.height!==xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(A)}}let et=A.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(He=!0);let st=v.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(st[j])?ie=st[j][oe]:ie=st[j],ne=!0):A.samples>0&&O.useMultisampledRTT(A)===!1?ie=v.get(A).__webglMultisampledFramebuffer:Array.isArray(st)?ie=st[oe]:ie=st,q.copy(A.viewport),k.copy(A.scissor),D=A.scissorTest}else q.copy(re).multiplyScalar(fe).floor(),k.copy(Te).multiplyScalar(fe).floor(),D=Ee;if(oe!==0&&(ie=un),te.bindFramebuffer(b.FRAMEBUFFER,ie)&&te.drawBuffers(A,ie),te.viewport(q),te.scissor(k),te.setScissorTest(D),ne){let We=v.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+j,We.__webglTexture,oe)}else if(He){let We=j;for(let et=0;et<A.textures.length;et++){let st=v.get(A.textures[et]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+et,st.__webglTexture,oe,We)}}else if(A!==null&&oe!==0){let We=v.get(A.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,We.__webglTexture,oe)}B=-1},this.readRenderTargetPixels=function(A,j,oe,ie,ne,He,Je,We=0){if(!(A&&A.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=v.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Je!==void 0&&(et=et[Je]),et){te.bindFramebuffer(b.FRAMEBUFFER,et);try{let st=A.textures[We],xt=st.format,bt=st.type;if(A.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+We),!ee.textureFormatReadable(xt)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(bt)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=A.width-ie&&oe>=0&&oe<=A.height-ne&&b.readPixels(j,oe,ie,ne,Fe.convert(xt),Fe.convert(bt),He)}finally{let st=$!==null?v.get($).__webglFramebuffer:null;te.bindFramebuffer(b.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(A,j,oe,ie,ne,He,Je,We=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=v.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Je!==void 0&&(et=et[Je]),et)if(j>=0&&j<=A.width-ie&&oe>=0&&oe<=A.height-ne){te.bindFramebuffer(b.FRAMEBUFFER,et);let st=A.textures[We],xt=st.format,bt=st.type;if(A.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+We),!ee.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ot=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,ot),b.bufferData(b.PIXEL_PACK_BUFFER,He.byteLength,b.STREAM_READ),b.readPixels(j,oe,ie,ne,Fe.convert(xt),Fe.convert(bt),0);let Ut=$!==null?v.get($).__webglFramebuffer:null;te.bindFramebuffer(b.FRAMEBUFFER,Ut);let jt=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await If(b,jt,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,ot),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,He),b.deleteBuffer(ot),b.deleteSync(jt),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,j=null,oe=0){let ie=Math.pow(2,-oe),ne=Math.floor(A.image.width*ie),He=Math.floor(A.image.height*ie),Je=j!==null?j.x:0,We=j!==null?j.y:0;O.setTexture2D(A,0),b.copyTexSubImage2D(b.TEXTURE_2D,oe,0,0,Je,We,ne,He),te.unbindTexture()};let xn=b.createFramebuffer(),Nn=b.createFramebuffer();this.copyTextureToTexture=function(A,j,oe=null,ie=null,ne=0,He=0){let Je,We,et,st,xt,bt,ot,Ut,jt,Zt=A.isCompressedTexture?A.mipmaps[He]:A.image;if(oe!==null)Je=oe.max.x-oe.min.x,We=oe.max.y-oe.min.y,et=oe.isBox3?oe.max.z-oe.min.z:1,st=oe.min.x,xt=oe.min.y,bt=oe.isBox3?oe.min.z:0;else{let _n=Math.pow(2,-ne);Je=Math.floor(Zt.width*_n),We=Math.floor(Zt.height*_n),A.isDataArrayTexture?et=Zt.depth:A.isData3DTexture?et=Math.floor(Zt.depth*_n):et=1,st=0,xt=0,bt=0}ie!==null?(ot=ie.x,Ut=ie.y,jt=ie.z):(ot=0,Ut=0,jt=0);let Ft=Fe.convert(j.format),vn=Fe.convert(j.type),tt;j.isData3DTexture?(O.setTexture3D(j,0),tt=b.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(O.setTexture2DArray(j,0),tt=b.TEXTURE_2D_ARRAY):(O.setTexture2D(j,0),tt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,j.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,j.unpackAlignment);let zn=b.getParameter(b.UNPACK_ROW_LENGTH),It=b.getParameter(b.UNPACK_IMAGE_HEIGHT),si=b.getParameter(b.UNPACK_SKIP_PIXELS),pi=b.getParameter(b.UNPACK_SKIP_ROWS),As=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,Zt.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Zt.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,st),b.pixelStorei(b.UNPACK_SKIP_ROWS,xt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,bt);let ir=A.isDataArrayTexture||A.isData3DTexture,kt=j.isDataArrayTexture||j.isData3DTexture;if(A.isDepthTexture){let _n=v.get(A),ts=v.get(j),dn=v.get(_n.__renderTarget),ns=v.get(ts.__renderTarget);te.bindFramebuffer(b.READ_FRAMEBUFFER,dn.__webglFramebuffer),te.bindFramebuffer(b.DRAW_FRAMEBUFFER,ns.__webglFramebuffer);for(let sr=0;sr<et;sr++)ir&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,v.get(A).__webglTexture,ne,bt+sr),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,v.get(j).__webglTexture,He,jt+sr)),b.blitFramebuffer(st,xt,Je,We,ot,Ut,Je,We,b.DEPTH_BUFFER_BIT,b.NEAREST);te.bindFramebuffer(b.READ_FRAMEBUFFER,null),te.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(ne!==0||A.isRenderTargetTexture||v.has(A)){let _n=v.get(A),ts=v.get(j);te.bindFramebuffer(b.READ_FRAMEBUFFER,xn),te.bindFramebuffer(b.DRAW_FRAMEBUFFER,Nn);for(let dn=0;dn<et;dn++)ir?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,_n.__webglTexture,ne,bt+dn):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,_n.__webglTexture,ne),kt?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,ts.__webglTexture,He,jt+dn):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,ts.__webglTexture,He),ne!==0?b.blitFramebuffer(st,xt,Je,We,ot,Ut,Je,We,b.COLOR_BUFFER_BIT,b.NEAREST):kt?b.copyTexSubImage3D(tt,He,ot,Ut,jt+dn,st,xt,Je,We):b.copyTexSubImage2D(tt,He,ot,Ut,st,xt,Je,We);te.bindFramebuffer(b.READ_FRAMEBUFFER,null),te.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else kt?A.isDataTexture||A.isData3DTexture?b.texSubImage3D(tt,He,ot,Ut,jt,Je,We,et,Ft,vn,Zt.data):j.isCompressedArrayTexture?b.compressedTexSubImage3D(tt,He,ot,Ut,jt,Je,We,et,Ft,Zt.data):b.texSubImage3D(tt,He,ot,Ut,jt,Je,We,et,Ft,vn,Zt):A.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,He,ot,Ut,Je,We,Ft,vn,Zt.data):A.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,He,ot,Ut,Zt.width,Zt.height,Ft,Zt.data):b.texSubImage2D(b.TEXTURE_2D,He,ot,Ut,Je,We,Ft,vn,Zt);b.pixelStorei(b.UNPACK_ROW_LENGTH,zn),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,It),b.pixelStorei(b.UNPACK_SKIP_PIXELS,si),b.pixelStorei(b.UNPACK_SKIP_ROWS,pi),b.pixelStorei(b.UNPACK_SKIP_IMAGES,As),He===0&&j.generateMipmaps&&b.generateMipmap(tt),te.unbindTexture()},this.initRenderTarget=function(A){v.get(A).__webglFramebuffer===void 0&&O.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?O.setTextureCube(A,0):A.isData3DTexture?O.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?O.setTexture2DArray(A,0):O.setTexture2D(A,0),te.unbindTexture()},this.resetState=function(){C=0,H=0,$=null,te.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};function Hu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Pt,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=f0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);let g=f0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function f0(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new nn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var yn=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})();function ca(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Xi(s);return n&&(r.colorSpace=en),r.anisotropy=8,r.wrapS=r.wrapT=hs,r}var ha=class extends vi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new rn;e.deleteAttribute("uv");let t=new wt({side:on}),n=new wt,s=new Qn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new at(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Io(e,n,6),a=new Kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new at(e,$r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new at(e,$r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new at(e,$r(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new at(e,$r(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new at(e,$r(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new at(e,$r(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function $r(i){return new $o({color:0,emissive:16777215,emissiveIntensity:i})}var ua=new U;function ni(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ua.copy(e),ua[n]=0,ua.normalize();let c=.5*o/(o+a),h=1-ua.angleTo(i)/l;return Math.sign(ua[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Yr=class i extends rn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new U,m=.5/o;for(let p=0,x=0;p<u.length;p+=3,x+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[x+0]=ni(_,c,"z","y",r,n),f[x+1]=1-ni(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[x+0]=1-ni(_,c,"z","y",r,n),f[x+1]=1-ni(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[x+0]=1-ni(_,c,"x","z",r,e),f[x+1]=ni(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-ni(_,c,"x","z",r,e),f[x+1]=1-ni(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-ni(_,c,"x","y",r,e),f[x+1]=1-ni(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[x+0]=ni(_,c,"x","y",r,e),f[x+1]=1-ni(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var p0=7,ve=()=>(p0=p0*16807%2147483647)/2147483647;function Dt(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Xi(s);return n&&(r.colorSpace=en),r.anisotropy=8,r.wrapS=r.wrapT=hs,r}var eh=(i,e,t,n,s,r=.5)=>{for(let o=0;o<n;o++)i.fillStyle=`rgba(${ve()<r?"255,255,255":"0,0,0"},${ve()*s})`,i.fillRect(ve()*e,ve()*t,1+ve()*2,1+ve()*2)},Yu=(i,e,t,n,s)=>{for(let r=0;r<n;r++){let o=12+ve()*70,a=ve()*e,l=ve()*t;i.fillStyle=`rgba(${ve()<.5?"255,255,255":"0,0,0"},${ve()*s})`;for(let c of[-e,0,e])for(let h of[-t,0,t])i.beginPath(),i.arc(a+c,l+h,o,0,7),i.fill()}},da=(i,e,t,n,s=7)=>Dt(1024,1024,(r,o,a)=>{let l=a/n;for(let c=0;c<n;c++){let h=-ve()*500;for(;h<o;){let u=380+ve()*460,d=t+(ve()-.5)*s;r.save(),r.beginPath(),r.rect(h,c*l,u,l),r.clip(),r.fillStyle=`hsl(${i+(ve()-.5)*5} ${e}% ${d}%)`,r.fillRect(h,c*l,u,l);for(let f=0;f<22;f++){r.strokeStyle=`rgba(${ve()>.6?"255,225,190":"20,8,0"},${ve()*.13})`,r.lineWidth=.6+ve()*1.8;let g=c*l+ve()*l;r.beginPath(),r.moveTo(h,g),r.bezierCurveTo(h+u*.3,g+ve()*9-4,h+u*.6,g+ve()*9-4,h+u,g),r.stroke()}r.restore(),r.fillStyle="rgba(15,6,0,.55)",r.fillRect(h+u-1.5,c*l,2.5,l),h+=u}r.fillStyle="rgba(15,6,0,.55)",r.fillRect(0,c*l,o,2.5)}}),Wc=(i,e,t,n)=>Dt(512,512,(s,r)=>{s.fillStyle=n,s.fillRect(0,0,r,r);let o=r/t;for(let a=0;a<t;a++)for(let l=0;l<t;l++)s.fillStyle=(l+a)%2?i:e,s.fillRect(l*o+2,a*o+2,o-4,o-4);eh(s,r,r,3e3,.07)}),Tn=(i,e=9e3,t=.07,n=60)=>Dt(512,512,(s,r)=>{s.fillStyle=i,s.fillRect(0,0,r,r),Yu(s,r,r,n,.025),eh(s,r,r,e,t)}),m0=(i,e)=>Dt(512,512,(t,n)=>{t.fillStyle=e,t.fillRect(0,0,n,n);for(let s=0,r=0;s<512;s+=32,r++)for(let o=-(r%2)*48;o<512;o+=96){let a=ve()*26-13;t.fillStyle=`rgb(${i.map(l=>l+a).join()})`,t.fillRect(o+2,s+2,92,28)}eh(t,n,n,6e3,.1)}),py=()=>Dt(1024,1024,(i,e)=>{i.fillStyle="#4a4e52",i.fillRect(0,0,e,e),Yu(i,e,e,80,.05),eh(i,e,e,3e4,.22)}),my=()=>Dt(1024,1024,(i,e)=>{i.fillStyle="#4c5a35",i.fillRect(0,0,e,e),Yu(i,e,e,120,.05);for(let t=0;t<26e3;t++){i.strokeStyle=`hsla(${70+ve()*35} 30% ${18+ve()*26}% / .6)`;let n=ve()*e,s=ve()*e;i.beginPath(),i.moveTo(n,s),i.lineTo(n+ve()*6-3,s-4-ve()*7),i.stroke()}}),ma={},gy={oak:[()=>da(29,36,40,8),.42,{roughness:.5}],pine:[()=>da(32,44,46,6,9),.5,{roughness:.62}],walnut:[()=>da(22,38,24,4,5),.5,{roughness:.42}],logs:[()=>da(28,34,34,6,9),.55,{roughness:.8}],deck:[()=>da(30,12,42,7,10),.55,{roughness:.9}],carpetR:[()=>Tn("#6f4a44",26e3,.13),.8,{roughness:1}],carpetB:[()=>Tn("#4d5a66",26e3,.13),.8,{roughness:1}],tile:[()=>Wc("#d8dcd8","#cdd2cf",4,"#8f9896"),.9,{roughness:.3}],tileD:[()=>Wc("#e7e2d6","#58616a",4,"#77736a"),.7,{roughness:.32}],concrete:[()=>Tn("#85888a",22e3,.1,160),.3,{roughness:.92}],asphalt:[py,.28,{roughness:.95}],grass:[my,.25,{roughness:1}],gravel:[()=>Dt(512,512,(i,e)=>{i.fillStyle="#6a665f",i.fillRect(0,0,e,e);for(let t=0;t<5200;t++)i.fillStyle=`hsl(35 ${4+ve()*7}% ${28+ve()*32}%)`,i.beginPath(),i.ellipse(ve()*e,ve()*e,2+ve()*4,2+ve()*3,ve()*3,0,7),i.fill()}),.5,{roughness:1}],brick:[()=>m0([132,74,58],"#a59c90"),.55,{roughness:.95}],block:[()=>m0([140,143,143],"#6f7272"),.3,{roughness:.95}],sage:[()=>Tn("#a9b3a2"),.4,{}],cream:[()=>Tn("#d3c7ae"),.4,{}],rose:[()=>Tn("#c2a493"),.4,{}],greyw:[()=>Tn("#b9c0c5"),.4,{}],blue:[()=>Tn("#8097aa"),.4,{}],navy:[()=>Tn("#2c4256"),.4,{}],ceil:[()=>Tn("#d9d7d0"),.4,{roughness:1}],bath:[()=>Wc("#bcd0cf","#c6d8d6",5,"#8fa3a2"),.8,{roughness:.35}],ceilT:[()=>Wc("#d6d8d6","#d0d3d1",2,"#9aa09e"),.8,{roughness:1}],white:[null,1,{color:15328991,roughness:.5}],trim:[null,1,{color:14999765,roughness:.55}],black:[null,1,{color:1513755,roughness:.5}],dark:[null,1,{color:2830131,roughness:.7}],grey:[null,1,{color:8226187,roughness:.7}],steel:[null,1,{color:11844802,metalness:.85,roughness:.3}],iron:[null,1,{color:3422010,metalness:.6,roughness:.55}],brass:[null,1,{color:12884554,metalness:.85,roughness:.3}],porcelain:[null,1,{color:15856626,roughness:.14}],fabG:[()=>Tn("#4b6153",2e4,.13),2,{roughness:1}],fabB:[()=>Tn("#3f536b",2e4,.13),2,{roughness:1}],fabR:[()=>Tn("#7c3b35",2e4,.13),2,{roughness:1}],fabT:[()=>Tn("#a58d6b",2e4,.13),2,{roughness:1}],linen:[()=>Tn("#dfdacd",14e3,.06),2,{roughness:1}],leather:[()=>Tn("#4a2c20",9e3,.08),2,{roughness:.4}],paper:[null,1,{color:16183778,roughness:.9}],tape:[null,1,{color:16053486,roughness:.7}],yellow:[null,1,{color:16106776,roughness:.55}],red:[null,1,{color:10826282,roughness:.5}],green:[null,1,{color:3496255,roughness:.7}],bluep:[null,1,{color:3104655,roughness:.5}],orange:[null,1,{color:13133866,roughness:.6}],leaf:[null,1,{color:4156220,roughness:.9,side:Bt}],bark:[null,1,{color:4930092,roughness:1}],pineleaf:[null,1,{color:2506030,roughness:1}],blood:[null,1,{color:6165263,roughness:.3}],mud:[null,1,{color:4864552,roughness:.7}],rubber:[null,1,{color:2105636,roughness:.9}],rope:[null,1,{color:11573352,roughness:1}],glass:[null,1,{color:12572902,transparent:!0,opacity:.2,roughness:.05,metalness:.1,depthWrite:!1,side:Bt}],glassD:[null,1,{color:2109500,transparent:!0,opacity:.72,roughness:.06,metalness:.3,side:Bt}],shard:[null,1,{color:13954808,transparent:!0,opacity:.62,roughness:.04,metalness:.4,side:Bt}],wine:[null,1,{color:4853531,roughness:.1}],amber:[null,1,{color:9062930,roughness:.1,transparent:!0,opacity:.85}],bottle:[null,1,{color:1847328,roughness:.1,transparent:!0,opacity:.88}],lampOn:[null,1,{color:16773846,emissive:16768926,emissiveIntensity:1.6}],panelOn:[null,1,{color:16777215,emissive:15266815,emissiveIntensity:1.5}],screen:[null,1,{color:861494,emissive:3110824,emissiveIntensity:.7,roughness:.3}],ledR:[null,1,{color:3145728,emissive:16724e3,emissiveIntensity:2}],ledG:[null,1,{color:12304,emissive:3211136,emissiveIntensity:1.6}],ember:[null,1,{color:4198400,emissive:16734740,emissiveIntensity:1.6}]};function Zc(i){if(ma[i])return ma[i];if(/^#/.test(i))return ma[i]=Object.assign(new wt({color:i,roughness:.85}),{uvs:1});let e=gy[i];if(!e)throw new Error("material "+i);let t=new wt({roughness:.85,...e[2]});return e[0]&&(t.map=e[0](),/brick|block|logs|deck|gravel|oak|pine|tile/.test(i)&&(t.bumpMap=t.map,t.bumpScale=/oak|pine|tile/.test(i)?.6:1.6)),My(t,i),t.uvs=e[1],t.name=i,ma[i]=t}var xy=/^(glass|shard|tape|lampOn|panelOn|ceilX)$/,Jc=class{constructor(i){this.root=i,this.b={},this.m=new Mt,this.stack=[],this.geos=[],this.block=[],this.sight=[]}at(i,e,t,n,s){this.stack.push(this.m.clone()),this.m.multiply(new Mt().makeRotationY(n||0).setPosition(i,e,t));let r=s(this);return this.m=this.stack.pop(),r}geo(i,e,t=0,n=0,s=0,r=0,o=0,a=0,l=!1){let c=e.index?e.toNonIndexed():e;c.applyMatrix4(new Mt().compose(new U(t,n,s),new Jt().setFromEuler(new Pn(r,o,a,"YXZ")),new U(1,1,1))),c.applyMatrix4(this.m);let h=Zc(i).uvs,u=c.attributes.position,d=c.attributes.normal,f=c.attributes.uv;if(l)for(let g=0;g<u.count;g++){let _=Math.abs(d.getX(g)),m=Math.abs(d.getY(g)),p=Math.abs(d.getZ(g));m>=_&&m>=p?f.setXY(g,u.getX(g)*h,u.getZ(g)*h):_>p?f.setXY(g,u.getZ(g)*h,u.getY(g)*h):f.setXY(g,u.getX(g)*h,u.getY(g)*h)}for(let g of Object.keys(c.attributes))["position","normal","uv"].includes(g)||c.deleteAttribute(g);(this.b[i]||=[]).push(c)}box(i,e,t,n,s,r,o,a=0,l=0,c=0){let h=Math.min(e,t,n),u=Math.max(e,t,n),d=h>=.022&&u<2.65&&u>.12&&/^(walnut|oak|pine|iron|brass|steel|grey|black|white|dark|porcelain|trim|fab.|leather|linen|yellow|bluep)$/.test(i),f=Math.min(h*.24,/^(fab.|leather|linen)$/.test(i)?.046:.011);this.geo(i,d?new Yr(e,t,n,1,f):new rn(e,t,n),s,r,o,l,a,c,!0)}rbox(i,e,t,n,s,r,o,a=.05,l=0,c=0,h=0){this.geo(i,new Yr(e,t,n,a<=.018?1:a<=.045?2:3,Math.min(a,e/2.01,t/2.01,n/2.01)),s,r,o,c,l,h,!0)}cyl(i,e,t,n,s,r,o,a=0,l=0,c=20){this.geo(i,new Gn(e,t,n,c),s,r,o,a,0,l)}sph(i,e,t,n,s,r=1){let o=new Dn(e,28,18);o.scale(1,r,1),this.geo(i,o,t,n,s)}tor(i,e,t,n,s,r,o=0,a=0,l=6.2832){this.geo(i,new $i(e,t,8,26,l),n,s,r,o,a)}lathe(i,e,t,n,s,r=0,o=0){this.geo(i,new kr(e.map(a=>new Re(a[0],a[1])),20),t,n,s,r,0,o)}solid(i,e,t,n){let s=new U(i-t/2,0,e-n/2).applyMatrix4(this.m),r=new U(i+t/2,0,e+n/2).applyMatrix4(this.m);this.block.push([Math.min(s.x,r.x),Math.max(s.x,r.x),Math.min(s.z,r.z),Math.max(s.z,r.z)])}world(i,e,t){return new U(i,e,t).applyMatrix4(this.m)}finish(){for(let[i,e]of Object.entries(this.b)){let t=Hu(e,!1);e.forEach(s=>s.dispose());let n=new at(t,Zc(i));n.name=i,n.castShadow=!xy.test(i),n.receiveShadow=!/glass|lampOn|panelOn/.test(i),n.matrixAutoUpdate=!1,/glass|shard/.test(i)&&(n.renderOrder=2),this.root.add(n)}this.b={}}},$s=(i,e,t,n={})=>{let s=new at(new Ht(e,t),new wt({map:i,roughness:.9,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,...n}));return s.receiveShadow=!0,s},_y=(i,e,t,n=16777215)=>new at(new Ht(e,t),new sn({map:i,color:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,blending:Yi,fog:!1}));function Js(i,e,t,n,s,r){return Dt(e,t,o=>{o.fillStyle=n,o.fillRect(0,0,e,t),o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.font=r,i.forEach((a,l)=>o.fillText(a,e/2,t*(l+.5)/i.length+2,e-14))})}var g0;function ga(i,e,t,n,s,r=.012){g0||=Dt(128,128,a=>{let l=a.createRadialGradient(64,64,18,64,64,64);l.addColorStop(0,"rgba(0,0,0,.62)"),l.addColorStop(.6,"rgba(0,0,0,.3)"),l.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=l,a.fillRect(0,0,128,128)});let o=new at(new Ht(n*1.35,s*1.35),ma.contact||=new sn({map:g0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));o.rotation.x=-Math.PI/2,o.position.set(e,r,t),o.renderOrder=1,i.add(o)}var di={};function T0(){return di.shoe||(di.shoe=Dt(128,256,i=>{i.fillStyle="rgba(40,28,16,.85)",i.beginPath(),i.ellipse(64,80,36,66,0,0,7),i.fill(),i.beginPath(),i.ellipse(64,210,27,34,0,0,7),i.fill(),i.globalCompositeOperation="destination-out",i.fillStyle="#000";for(let e=24;e<146;e+=15)i.fillRect(22,e,84,5);for(let e=186;e<240;e+=13)i.fillRect(30,e,68,5)}),di.tire=Dt(128,512,i=>{i.fillStyle="rgba(28,24,20,.72)",i.fillRect(16,0,96,512),i.globalCompositeOperation="destination-out",i.lineWidth=6;for(let e=-30;e<540;e+=26)i.beginPath(),i.moveTo(16,e),i.lineTo(52,e+16),i.moveTo(112,e),i.lineTo(76,e+16),i.stroke();i.fillRect(60,0,7,512),i.fillRect(34,0,3,512),i.fillRect(92,0,3,512)}),di.spat=Dt(256,256,i=>{i.fillStyle="#5c120e";for(let e=0;e<46;e++){let t=-.9+(ve()-.5)*.7,n=20+ve()*190,s=30+Math.cos(t)*n,r=240+Math.sin(t)*n,o=1.5+ve()*5*(1-n/260);i.save(),i.translate(s,r),i.rotate(t),i.beginPath(),i.ellipse(0,0,o*2,o,0,0,7),i.fill(),i.restore()}}),di.pool=Dt(256,256,i=>{i.fillStyle="rgba(78,14,10,.9)",i.beginPath();for(let e=0;e<=40;e++){let t=e/40*6.283,n=84+Math.sin(t*3)*10+Math.sin(t*5+1)*8;i.lineTo(128+Math.cos(t)*n,128+Math.sin(t)*n*.8)}i.fill()}),di.hole=Dt(64,64,i=>{let e=i.createRadialGradient(32,32,3,32,32,28);e.addColorStop(0,"#050505"),e.addColorStop(.3,"#15110e"),e.addColorStop(.36,"rgba(210,200,185,.9)"),e.addColorStop(1,"rgba(210,200,185,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),di.hand=Dt(256,256,i=>{i.fillStyle="#cfc4ff",i.filter="blur(2px)",i.beginPath(),i.ellipse(128,170,44,50,0,0,7),i.fill(),[[74,92,-.35],[104,66,-.12],[134,60,.04],[164,76,.2]].forEach(([e,t,n])=>{i.save(),i.translate(e,t),i.rotate(n),i.beginPath(),i.ellipse(0,0,13,40,0,0,7),i.fill(),i.restore()}),i.save(),i.translate(188,150),i.rotate(.9),i.beginPath(),i.ellipse(0,0,13,34,0,0,7),i.fill(),i.restore()}),di.wipe=Dt(256,256,i=>{i.lineCap="round";for(let e=0;e<26;e++){i.strokeStyle=`rgba(170,150,255,${.12+ve()*.3})`,i.lineWidth=3+ve()*10;let t=40+ve()*170;i.beginPath(),i.moveTo(30+ve()*30,t),i.quadraticCurveTo(128,t-40+ve()*20,200+ve()*30,t+ve()*20),i.stroke()}}),di.q=Dt(128,128,i=>{i.fillStyle="rgba(12,33,50,.9)",i.beginPath(),i.arc(64,64,52,0,7),i.fill(),i.lineWidth=9,i.strokeStyle="#f5c518",i.stroke(),i.fillStyle="#fff",i.font='700 72px "Barlow Condensed"',i.textAlign="center",i.textBaseline="middle",i.fillText("?",64,68)}),di.puff=Dt(64,64,i=>{let e=i.createRadialGradient(32,32,1,32,32,31);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)})),di}function yy(i){let e=new At,t=new Xn([new Re(-.09,0),new Re(.09,0),new Re(.066,.17),new Re(-.066,.17)]),n=Dt(128,128,l=>{l.fillStyle="#f5c518",l.fillRect(0,0,128,128),l.fillStyle="#17130a",l.font='700 104px "Barlow Condensed"',l.textAlign="center",l.textBaseline="middle",l.fillText(i,64,70)}),s=new Xo(t),r=s.attributes.uv,o=s.attributes.position;for(let l=0;l<o.count;l++)r.setXY(l,(o.getX(l)+.09)/.18,o.getY(l)/.17);let a=new wt({map:n,side:Bt,roughness:.5,emissive:16106776,emissiveIntensity:.12});for(let l of[0,1]){let c=new at(s,a);c.rotation.order="YXZ",c.rotation.set(-.42,l*Math.PI,0),c.position.z=l?-.072:.072,c.castShadow=!0,e.add(c)}return e}var vy=class{constructor(i,e,t,n=.23){this.walls=i,this.solids=e,this.zones=t,this.r=n;let s=this.c=.16;this.x0=Math.min(...t.map(r=>r[0])),this.z0=Math.min(...t.map(r=>r[2])),this.nx=Math.ceil((Math.max(...t.map(r=>r[1]))-this.x0)/s),this.nz=Math.ceil((Math.max(...t.map(r=>r[3]))-this.z0)/s),this.g=new Uint8Array(this.nx*this.nz);for(let r=0;r<this.nz;r++)for(let o=0;o<this.nx;o++)this.g[r*this.nx+o]=this.free(this.x0+(o+.5)*s,this.z0+(r+.5)*s,n+.03)?1:0}free(i,e,t=this.r){if(!this.zones.some(n=>i>n[0]&&i<n[1]&&e>n[2]&&e<n[3]))return!1;for(let n of[this.walls,this.solids])for(let s of n){let r=Math.max(s[0]-i,0,i-s[1]),o=Math.max(s[2]-e,0,e-s[3]);if(r*r+o*o<t*t)return!1}return!0}see(i,e,t,n,s=.12){let r=Math.hypot(t-i,n-e),o=Math.ceil(r/.06);for(let a=1;a<o;a++){let l=a/o;if((1-l)*r<s)break;let c=i+(t-i)*l,h=e+(n-e)*l;for(let u of this.walls)if(c>u[0]&&c<u[1]&&h>u[2]&&h<u[3])return!1}return!0}cell(i,e){let t=Math.floor((i-this.x0)/this.c),n=Math.floor((e-this.z0)/this.c);for(let s=0;s<8;s++){let r=-1,o=1e9;for(let a=-s;a<=s;a++)for(let l=-s;l<=s;l++){let c=t+a,h=n+l;if(c<0||h<0||c>=this.nx||h>=this.nz||!this.g[h*this.nx+c])continue;let u=a*a+l*l;u<o&&(o=u,r=h*this.nx+c)}if(r>=0)return r}return-1}flood(i,e){let t=new Float32Array(this.nx*this.nz).fill(1e9),n=new Int32Array(t.length).fill(-1),s=this.cell(i,e);if(s<0)return{D:t,P:n};t[s]=0;let r=[s];for(;r.length;){let o=[];for(let a of r){let l=a%this.nx,c=a/this.nx|0;for(let h=-1;h<=1;h++)for(let u=-1;u<=1;u++){if(!h&&!u)continue;let d=l+h,f=c+u;if(d<0||f<0||d>=this.nx||f>=this.nz)continue;let g=f*this.nx+d;if(!this.g[g]||h&&u&&(!this.g[c*this.nx+d]||!this.g[f*this.nx+l]))continue;let _=t[a]+(h&&u?1.414:1);_<t[g]-.001&&(t[g]=_,n[g]=a,o.push(g))}}r=o}return{D:t,P:n}}xy(i){return[this.x0+(i%this.nx+.5)*this.c,this.z0+((i/this.nx|0)+.5)*this.c]}path(i,e,t,n=.85){let{D:s,P:r}=this.flood(i,e),o=(t[0]+t[1])/2,a=(t[2]+t[3])/2,l=-1,c=1e9;for(let f=0;f<s.length;f++){if(s[f]>1e8)continue;let[g,_]=this.xy(f),m=Zu(t,g,_);if(m>1.6)continue;let p=Math.max(t[0],Math.min(t[1],g))*.5+o*.5,x=Math.max(t[2],Math.min(t[3],_))*.5+a*.5,M=s[f]*this.c*.12+Math.abs(m-n)*3+Math.hypot(g-o,_-a)*.35+(this.see(g,_,p,x,.25)?0:50);M<c&&(c=M,l=f)}if(l<0)return null;let h=[];for(let f=l;f>=0;f=r[f])h.unshift(this.xy(f));let u=[[i,e]],d=0;for(;d<h.length-1;){let f=h.length-1;for(;f>d+1&&!this.clear(u.at(-1),h[f]);)f--;u.push(h[f]),d=f}return u.length===1&&u.push(h[0]),{pts:u,score:c}}clear(i,e){let t=Math.ceil(Math.hypot(e[0]-i[0],e[1]-i[1])/.08);for(let n=1;n<=t;n++)if(!this.free(i[0]+(e[0]-i[0])*n/t,i[1]+(e[1]-i[1])*n/t,this.r-.01))return!1;return!0}},Zu=(i,e,t)=>Math.hypot(Math.max(i[0]-e,0,e-i[1]),Math.max(i[2]-t,0,t-i[3]));function by(i,e,t){let n=new U(0,1,0);function s(r,o,a,l){let c=a.clone().sub(o),h=a.clone().lerp(o,.5),u=new Gn(l,l,c.length(),14);u.applyQuaternion(new Jt().setFromUnitVectors(n,c.normalize())),i.geo(r,u,h.x,h.y,h.z)}i.cyl("black",.052,.056,.095,0,.69,0),i.cyl("steel",.015,.015,.38,0,.49,0),i.cyl("black",.036,.036,.06,0,.31,0);for(let r=0;r<3;r++){let o=.25+r*2*Math.PI/3,a=Math.sin(o)*.415,l=Math.cos(o)*.415,c=i.world(a,0,l),h=c.x*60+470,u=c.z*60+320,d=t&&h>t[0]&&u>t[1]&&h<t[0]+t[2]&&u<t[1]+t[3]?.026:0,f=new U(a,d+.026,l),g=new U(a*.075,.69,l*.075);s("yellow",g,f,.017),s("black",new U(0,.31,0),g.clone().lerp(f,.49),.009),s("black",f,f.clone().lerp(g,.115),.021),i.cyl("black",.025,.034,.034,a,d+.017,l),ga(e,c.x,c.z,.16,.14,d+.002)}}var x0=1729,an=()=>((x0=Math.imul(x0,1664525)+1013904223|0)>>>0)/4294967296;function My(i,e){let t={oak:8,pine:6,logs:6,walnut:4,deck:7}[e];if(t){let n=i.map.image.getContext("2d"),s=1024/t;n.globalCompositeOperation="multiply";for(let r=0;r<t;r++){let o=Array.from({length:3},()=>[an()*1024,(.2+an()*.6)*s,10+16*an()]);n.save(),n.translate(0,s*r),n.beginPath(),n.rect(0,0,1024,s),n.clip();for(let l=0;l<s*1.3;l++){let c=an()*s,h=an()*.75;n.lineWidth=.4+an()*1.9,n.strokeStyle="rgba(65,32,14,"+(.025+an()*.18)+")",n.beginPath();for(let u=0;u<=1024;u+=5){let d=c+2*Math.sin(u/43+c/16)+1.2*Math.sin(u/15+h+c/24);for(let[f,g,_]of o)d+=Math.sign(c-g)*_*.37*Math.exp(-((u-f)**2/(_*_*4)+(c-g)**2/320));n.lineTo(u,d+an()*.7)}n.stroke()}for(let[l,c,h]of o)for(let u=1;u<7;u++)n.strokeStyle="rgba(48,20,7,.32)",n.beginPath(),n.ellipse(l,c,h*u*.16,h*u*.053,.03,0,Math.PI*2),n.stroke();let a=n.createLinearGradient(0,0,0,s);a.addColorStop(0,"#4f3221"),a.addColorStop(.03,"#ffffff"),a.addColorStop(.95,"#ffffff"),a.addColorStop(1,"#81583b"),n.fillStyle=a,n.fillRect(0,0,1024,s),n.restore()}n.globalCompositeOperation="source-over",i.bumpMap=i.map,i.bumpScale=.22,i.roughness=e==="logs"?.84:.49}if(/^(fab.|linen|carpet.)$/.test(e)){let n=i.map.image.getContext("2d");for(let s=0;s<512;s+=4)n.fillStyle="#130f1430",n.fillRect(0,s,512,1),n.fillRect(s,0,1,512),n.fillStyle="#fff3d717",n.fillRect(0,s+1,512,1)}if(e==="concrete"||e==="asphalt"||e==="block"){let n=i.map.image.getContext("2d"),s=n.canvas.width;for(let r=0;r<130;r++){let o=an()*s,a=an()*s,l=an()*6.28;n.beginPath(),n.moveTo(o,a);for(let c=0;c<12;c++)l+=an()-.5,o+=Math.cos(l)*an()*4,a+=Math.sin(l)*an()*4,n.lineTo(o,a);n.strokeStyle="#1e22252b",n.lineWidth=.5+an(),n.stroke()}i.bumpMap=i.map,i.bumpScale=.36}}function E0(i,e,t){let n=Dt(1024,768,r=>{for(let[o,a]of[[e,.28],[t,.2]])for(let[l,c,h,u]of o){let d=(c-l)*64,f=(u-h)*64;if(!(d<2||f<2))for(let[g,_]of[[23,.85],[7,1.3]])r.save(),r.filter="blur("+g+"px)",r.fillStyle="rgba(12,9,7,"+a*_+")",r.fillRect(512+l*64,384+h*64,d,f),r.restore()}}),s=new at(new Ht(16,12),new sn({map:n,transparent:!0,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.y=.001,s.renderOrder=1,s.userData.localMap=!0,i.add(s)}var _0;function Sy(i,e,t,n,s){_0||=Dt(1024,768,o=>{o.fillStyle="#773334",o.fillRect(0,0,1024,768);let a=(c,h,u)=>{o.lineWidth=u,o.strokeStyle=h,o.strokeRect(c,c,1024-c*2,768-c*2)},l=(c,h,u,d)=>{o.fillStyle=d,o.beginPath(),o.moveTo(c,h-u),o.lineTo(c+u,h),o.lineTo(c,h+u),o.lineTo(c-u,h),o.fill()};a(41,"#282d36",66);for(let c of[6,15,65,75,88])a(c,"#caa477",c===75?8:3);for(let c=0;c<30;c++)for(let h=0;h<22;h++){let u=48+32*c,d=48+32*h;c===0||c===29||h===0||h===21?(l(u,d,14,"#ca9764"),l(u,d,8,"#753526"),l(u,d,4,"#ffe0b2")):(c+h)%2===0&&(l(u,d,13,"#5d2727"),l(u,d,7,"#ac6146"),l(u,d,4,"#683433"))}for(let c of[256,512,768])for(let[h,u]of[[131,"#572729"],[120,"#c39666"],[111,"#272f35"],[88,"#9b5639"],[81,"#59212a"],[52,"#d1a96c"],[38,"#26343c"],[18,"#a04e38"]])l(c,384,h,u);for(let c=0;c<1024;c+=3)o.fillStyle="#12040333",o.fillRect(c,0,1,768),o.fillRect(0,c,1024,1);for(let c=0;c<56e3;c++)o.fillStyle=an()<.5?"#e9cda52b":"#16090435",o.fillRect(an()*1024,an()*768,1+an()*4,1+an()*2)});let r=new at(new Ht(n-.035,s-.035),new wt({map:_0,roughness:1}));r.rotation.x=-Math.PI/2,r.position.set(e,.026,t),r.receiveShadow=!0,i.add(r)}var y0;function v0(i,e,t,n,s,r){y0||=Dt(128,128,a=>{let l=a.createRadialGradient(64,64,0,64,64,64);for(let[c,h]of[[0,.33],[.15,.15],[.42,.055],[1,0]])l.addColorStop(c,"rgba(255,255,255,"+h+")");a.fillStyle=l,a.fillRect(0,0,128,128)});let o=new Gi(new Mi({map:y0,color:s,blending:Yi,depthWrite:!1}));return o.scale.setScalar(r),o.position.set(e,t,n),i.add(o),o}var bs=(i,e,t,n,s,r=.05)=>{for(let o of[-1,1])for(let a of[-1,1])i.box(e,r,s,r,o*(t/2-r),s/2,a*(n/2-r))},A0=["#7c3b35","#3f536b","#4b6153","#b08a4a","#d6cdb8","#2b2f33","#8a5a3b","#5b4a6b"],wy=(i,e,t,n,s,r=.26)=>{let o=e;for(;o<t-.05;){let a=.022+ve()*.03,l=r*(.68+ve()*.3);i.box(A0[ve()*8|0],a,l,.16,o+a/2,n+l/2,s,0,0,ve()>.93?.18:0),o+=a+.003,ve()>.9&&(o+=.1)}},Ys=(i,e,t,n,s=5,r=.2)=>{for(let o=0;o<s;o++)i.box("paper",.21,.0025,.297,e+(ve()-.5)*r,t+.003+o*.003,n+(ve()-.5)*r,ve()*1.4-.7)},xa=(i,e,t,n,s="white")=>{i.lathe(s,[[0,0],[.036,0],[.04,.09],[.034,.09],[.032,.01],[0,.01]],e,t,n),i.tor(s,.025,.006,e+.044,t+.046,n)},Ty=(i,e,t,n,s,r=!0)=>{let o=[[0,0],[.034,.002],[.005,.012],[.004,.085],[.03,.11],[.04,.15],[.032,.2]];r?(i.lathe("glass",o,e,t,n),s&&i.lathe("wine",[[0,.1],[.028,.11],[.037,.145],[0,.146]],e,t,n)):i.lathe("glass",o,e,t+.2,n,Math.PI)},Ey=(i,e,t,n,s,r=!0,o="glass")=>{let a=[[0,.004],[.034,.004],[.04,.1],[.037,.1],[.032,.012]];i.lathe(o,a,e,r?t:t+.1,n,r?0:Math.PI),s&&i.cyl("amber",.034,.032,.035,e,t+.025,n)},Ay=(i,e,t,n,s="bottle")=>{i.lathe(s,[[0,0],[.038,0],[.039,.18],[.03,.22],[.014,.25],[.014,.31],[0,.31]],e,t,n),i.cyl("paper",.0395,.0395,.08,e,t+.1,n)},Zs=(i,e,t,n,s="walnut",r="fabG")=>i.at(e,0,t,n,()=>{bs(i,s,.42,.42,.44,.035),i.rbox(r,.43,.06,.43,0,.46,0,.025);for(let o of[-1,1])i.box(s,.035,.5,.035,o*.185,.7,-.19);for(let o of[.62,.76,.9])i.box(s,.38,.06,.02,0,o,-.19);i.solid(0,0,.36,.36)}),_a=(i,e,t,n)=>i.at(e,0,t,n,()=>{for(let s=0;s<5;s++){let r=s*1.2566;i.box("black",.3,.03,.04,Math.sin(r)*.14,.08,Math.cos(r)*.14,r+1.57),i.sph("black",.03,Math.sin(r)*.28,.03,Math.cos(r)*.28)}i.cyl("steel",.025,.025,.34,0,.26,0),i.rbox("dark",.48,.08,.46,0,.46,0,.035),i.rbox("dark",.44,.56,.07,0,.84,-.22,.035,0,-.08),i.solid(0,0,.4,.4)}),th=(i,e,t,n,s=!0)=>{i.cyl("brass",.07,.08,.02,e,t+.01,n),i.cyl("brass",.012,.012,.26,e,t+.14,n),i.lathe(s?"lampOn":"linen",[[.12,.24],[.075,.42]],e,t,n)},Xu=(i,e,t,n=1)=>{i.lathe("#8d5a42",[[0,0],[.13*n,0],[.17*n,.3*n],[.15*n,.3*n],[0,.27*n]],e,0,t);for(let s=0;s<16;s++){let r=new Dn(.17*n,7,5);r.scale(.32,1.5,.08),r.translate(0,.26*n,0),i.geo("leaf",r,e,.3*n,t,.3+ve()*.8,s*2.4,0)}i.solid(e,t,.3*n,.3*n)},Kc=(i,e,t,n,s=0,r="screen")=>i.at(e,t,n,s,()=>{i.box("black",.22,.012,.16,0,.006,0),i.box("black",.03,.16,.03,0,.08,-.03),i.rbox("black",.56,.34,.03,0,.32,0,.012),i.box(r,.52,.3,.004,0,.32,.017)}),R0=(i,e,t,n,s=0)=>i.at(e,t,n,s,()=>{i.rbox("steel",.33,.016,.23,0,.008,0,.006),i.box("black",.28,.002,.1,0,.018,-.02),i.box("steel",.33,.22,.01,0,.12,-.15,0,-.25),i.box("screen",.3,.19,.004,0,.122,-.143,0,-.25)}),jc=(i,e,t,n)=>{i.cyl("steel",.014,.018,.2,e,t+.1,n),i.tor("steel",.07,.011,e,t+.2,n+.07,0,Math.PI/2,Math.PI);for(let s of[-1,1])i.box("steel",.05,.018,.018,e+s*.09,t+.05,n)};function Yn(i,e,t,n=.92,s="white",r="fabT"){let o=Math.max(2,Math.round(e/.55));i.box(r,e,n-.13,t-.03,0,.1+(n-.13)/2,-.015),i.box("dark",e,.1,t-.1,0,.05,-.05),i.rbox(s,e+.03,.04,t+.03,0,n-.01,.005,.012);for(let a=0;a<o;a++){let l=-e/2+(a+.5)*e/o;i.rbox(r,e/o-.02,n-.2,.02,l,.1+(n-.16)/2,t/2-.022,.008),i.box("steel",.012,.14,.02,l+(a%2?-1:1)*(e/o/2-.06),n-.32,t/2)}i.solid(0,0,e,t)}var C0=(i,e,t,n)=>{i.box(n,e,.62,.32,0,1.75,-t/2+.16);for(let s=0;s<3;s++)i.rbox(n,e/3-.02,.58,.02,(s-1)*e/3,1.75,-t/2+.33,.008)};function Xc(i="fabT",e="white"){return(t,n,s)=>(Yn(t,n,s,.92,e,i),t.box("steel",.56,.02,.42,0,.935,.02),t.box("dark",.5,.012,.36,0,.942,.02),jc(t,0,.94,-s/2+.1),C0(t,n,s,i),t.rbox("orange",.1,.03,.07,.38,.96,.1,.01),t.cyl("green",.03,.034,.17,-.4,1.03,-.12),{h:1.05,uv:[.1,.955,.05]})}function b0(i,e,t){return Yn(i,e,t,.84,"porcelain","white"),i.lathe("porcelain",[[0,0],[.17,.03],[.23,.1],[.21,.1],[.15,.035],[0,.02]],0,.84,.02),jc(i,0,.85,-t/2+.08),i.box("steel",e*.8,.8,.02,0,1.62,-t/2+.02),i.box("glassD",e*.77,.76,.01,0,1.62,-t/2+.034),i.box("lampOn",e*.6,.06,.07,0,2.1,-t/2+.06),{h:1.9,uv:[.15,1.55,-t/2+.05,1]}}function Ai(i){return(e,t,n)=>{e.rbox(i,t,.26,n-.1,0,.25,.02,.06),e.rbox(i,t,.56,.24,0,.52,-n/2+.14,.09);for(let o of[-1,1])e.rbox(i,.2,.42,n-.04,o*(t/2-.1),.39,0,.08);let s=t>2.6?3:2,r=(t-.42)/s;for(let o=0;o<s;o++){let a=-t/2+.21+r*(o+.5);e.rbox(i,r-.02,.16,n-.34,a,.45,.1,.05),e.rbox(i,r-.04,.38,.15,a,.7,-n/2+.3,.06,0,-.14)}e.rbox("fabT",.4,.38,.13,-t/2+.43,.7,.04,.06,.35,-.3);for(let o of[-1,1])for(let a of[-1,1])e.cyl("walnut",.025,.018,.12,o*(t/2-.12),.06,a*(n/2-.12));return e.solid(0,0,t,n),{h:.85,uv:[.3,.55,.15]}}}function fa(i="walnut",e="home"){return(t,n,s,r)=>{t.rbox(i,n,.045,s,0,.745,0,.012),t.box(i,.4,.66,s-.08,n/2-.24,.36,0),t.box(i,.04,.72,s-.08,-n/2+.05,.36,0);for(let l=0;l<3;l++){let c=r.C.staging==="burglary"&&l===0&&r.scene==="apartment";t.box(i,.36,.19,c?.3:.02,n/2-.24,.15+l*.21,s/2-.03+(c?.1:0)),t.box("brass",.1,.015,.02,n/2-.24,.15+l*.21,s/2-.01+(c?.25:0))}e==="exec"?(Kc(t,-.5,.77,-.12,.2),t.rbox("dark",.5,.01,.3,0,.772,.08,.004)):e==="home"&&R0(t,-.25,.77,0,.12),Ys(t,n*.16,.77,.04,6,.12);let o=r.scene==="apartment"||r.scene==="motel";if(th(t,n/2-.2,.77,o?.03:-s/2+.14),xa(t,-n/2+.22,.768,.1),r.C.staging==="burglary"&&r.scene==="apartment")for(let l=0;l<9;l++)t.box("paper",.21,.003,.297,n/2-.6+ve()*.9,.006,s/2+.15+ve()*.35,ve()*3);t.solid(0,0,n,s);let a=s/2+.28;return e==="exec"||e==="home"?_a(t,-.25,a,Math.PI*(.9+ve()*.2)):Zs(t,-.2,a,Math.PI*.95),{h:1.05,uv:[n*.16,.79,.05]}}}function qc(i){return(e,t,n,s=.22)=>{let r=(o,a,l)=>i==="wine"?Ty(e,o,t,a,l,!n):Ey(e,o,t,a,l,!n,i==="cup"?"white":"glass");n&&e.box("linen",.4,.006,.26,0,t+.003,0),r(-s*(n?.4:1),n?0:.04,!1),r(s*(n?.4:1),n?0:-.05,!0),n||Ay(e,.02,t,-.12,i==="wine"?"bottle":"amber")}}function M0(i){return(e,t,n)=>{e.box("walnut",t,.28,n,0,.16,0),e.rbox("linen",t-.04,.24,n-.03,0,.4,0,.08),e.rbox(i,t-.7,.1,n+.04,.32,.51,0,.045),e.rbox("linen",.3,.09,n+.02,-t/2+.85,.53,0,.04);for(let s of[-1,1])e.rbox("linen",.42,.15,n*.4,-t/2+.3,.58,s*n*.23,.07);return e.rbox("walnut",.07,1.05,n+.08,-t/2-.01,.53,0,.03),e.solid(0,0,t,n),{h:.75,uv:[.2,.57,.3]}}}function I0(i,e,t,n,s){if(i.box(n,e,t,.045,0,t/2,0),s)i.box("glass",e*.6,t*.36,.05,0,t*.7,0);else for(let r of[.3,.72])for(let o of[-1,1])for(let a of[-1,1])i.rbox(n,e*.36,t*(r>.5?.4:.32),.012,o*e*.21,t*r,a*.024,.005)}var Qc=(i,e=256,t=128,n="#7df0a4")=>Js([i],e,t,"#07130d",n,`700 ${t*.55}px "Barlow Condensed"`),Ri=(i,e,t,n,s,r,o,a=0,l=!1)=>{let c=new at(new Ht(t,n),l?new sn({map:e}):new wt({map:e,roughness:.6})),h=i.world(s,r,o);return c.position.copy(h),c.quaternion.setFromRotationMatrix(i.m),c.rotateY(a),i.root.add(c),c};function Yc(i,e,t="#5d7486",n=!0,s=!1,r){let o=e/4.3,a=1.62,l=x=>{let M=new Xn;return x.forEach((S,R)=>R?M.lineTo(...S):M.moveTo(...S)),M},c=new Xn;c.moveTo(-2.1,.3),c.lineTo(-2.15,.62),c.quadraticCurveTo(-2.12,.84,-1.85,.88),c.lineTo(-1.2,.93),c.lineTo(1.05,.93),c.quadraticCurveTo(1.95,.86,2.1,.68),c.lineTo(2.15,.4),c.lineTo(2.1,.28),c.lineTo(1.78,.28),c.absarc(1.38,.3,.38,0,Math.PI,!1),c.lineTo(-.95,.28),c.absarc(-1.33,.3,.38,0,Math.PI,!1);let h=(x,M,S=.05)=>{let R=new qi(x,{depth:M-S*2,bevelEnabled:!0,bevelSize:S,bevelThickness:S,bevelSegments:3,curveSegments:14});return R.translate(0,0,-M/2+S),R.scale(o,1,1),R};i.geo(t,h(c,a));let u=l([[-1.05,1.38],[-.55,1.43],[.35,1.41],[.45,1.36],[-.95,1.33]]);i.geo(t,h(u,a-.3,.03));let d=(x,M,S)=>new U(x*o,M,S);function f(x,M,S,R){let T=M.clone().sub(x),N=x.clone().lerp(M,.5),y=new rn(S,S,T.length()+S*.4);y.applyQuaternion(new Jt().setFromUnitVectors(new U(0,0,1),T.normalize())),i.geo(R,y,N.x,N.y,N.z)}function g(x,M=!0,S=.026,R="black"){if(M){let T=new Pt().setFromPoints(x);T.setAttribute("uv",new ft([0,0,1,0,1,1,0,1],2)),T.setIndex([0,1,2,0,2,3]),T.computeVertexNormals(),i.geo("glassD",T)}x.forEach((T,N)=>f(T,x[(N+1)%4],S,R))}let _=[-1,1].map(x=>{let M=w=>d(w,.942,x*.766),S=w=>d(w,1.355,x*.645),R=M(-1.58),T=S(-.963),N=M(1.067),y=S(.393);return f(R,T,.083,t),f(N,y,.066,t),f(M(-.33),S(-.33),.073,"black"),f(T,y,.048,t),f(R,N,.035,"black"),g([R,M(-.35),S(-.35),T]),(x<0||!n)&&g([M(-.31),N,y,S(-.31)],!s||x>0),{front:N,frontTop:y,rear:R,rearTop:T}}),[m,p]=_;g([p.front,m.front,m.frontTop,p.frontTop]),g([m.rear,p.rear,p.rearTop,m.rearTop]),i.box("dark",1.6*o,.05,1.3,-.2*o,.5,0);for(let x of[-.35,.35])i.rbox("dark",.48,.16,.46,.2*o,.62,x,.06),i.rbox("dark",.14,.6,.46,-.12*o,.92,x,.06,0,0,.15);i.box("black",.3,.16,1.34,.88*o,.86,0),i.tor("black",.17,.015,.62*o,.93,.35,0,Math.PI/2);for(let x of[-1.33,1.38])for(let M of[-1,1])i.cyl("rubber",.32,.32,.2,x*o,.32,M*.7,Math.PI/2,0,28),i.cyl("steel",.19,.19,.21,x*o,.32,M*.7,Math.PI/2,0,10),i.cyl("dark",.06,.06,.22,x*o,.32,M*.7,Math.PI/2);for(let x of[-.6,.6])i.rbox("lampOn",.06,.12,.3,2.13*o,.68,x,.03),i.rbox("red",.05,.12,.28,-2.16*o,.7,x,.03);if(i.box("black",.05,.14,.8,2.16*o,.45,0),n){i.at(1.067*o,0,.808,.82,()=>{i.rbox(t,1.36*o,.62,.073,-.68*o,.626,0,.03),i.box("dark",1.28*o,.5,.03,-.68*o,.62,-.044),g([d(-1.35,.935,0),d(0,.935,0),d(-.674,1.35,-.121),d(-1.35,1.35,-.121)],!0,.04,t),i.box("steel",.145,.025,.03,-1.18*o,.792,.046)});for(let x=1;x<=6;x++){let M=x*1.36*o/6;i.solid(1.067*o-M*Math.cos(.82),.808+M*Math.sin(.82),.16,.16)}}r&&r()}var Ry=(i,e,t,n)=>{i.box("steel",e+.14,t+.1,.07,0,(t+.1)/2,0);for(let s of[-1,1])i.box(n,e/2-.01,t-.02,.05,s*e/4,t/2,.03)},$c={panel:(i,e)=>(t,n,s)=>{t.rbox("white",.2,.26,.04,0,1.4,-s/2+.03,.012),Ri(t,Qc(i,256,128,e),.15,.075,0,1.45,-s/2+.053,0,!0);for(let r=0;r<6;r++)t.rbox("grey",.03,.022,.012,(r%3-1)*.045,1.35-(r/3|0)*.035,-s/2+.054,.004);return{h:.4,y:1.2,uv:[0,1.38,-s/2+.07,1]}}},Cy={"apartment.shelf"(i,e,t){i.box("walnut",.03,1.95,t,-e/2+.015,1.95/2,0),i.box("walnut",.03,1.95,t,e/2-.015,1.95/2,0),i.box("walnut",e,1.95,.015,0,1.95/2,-t/2+.01);for(let n=0;n<6;n++){let s=.06+n*.37;i.box("walnut",e-.04,.025,t-.02,0,s,0),n<5&&wy(i,-e/2+.06,n===2?.2:e/2-.1,s+.013,-.05)}for(let n=0;n<8;n++)i.box(A0[n],.16,.035,.23,-e/2+.4+ve()*(e-.8),.02+n%3*.034,t/2+.1+ve()*.3,ve()*3);return i.solid(0,0,e,t),{h:1.95,uv:[.6,1.2,t/2,1]}},"apartment.clock"(i,e,t){let n=Math.floor(9),s=Dt(256,256,o=>{o.fillStyle="#f4efe2",o.beginPath(),o.arc(128,128,126,0,7),o.fill(),o.fillStyle=o.strokeStyle="#1c1c1c",o.lineWidth=5;for(let a=0;a<12;a++){let l=a*Math.PI/6;o.beginPath(),o.moveTo(128+Math.sin(l)*100,128-Math.cos(l)*100),o.lineTo(128+Math.sin(l)*114,128-Math.cos(l)*114),o.stroke()}o.lineWidth=9,o.lineCap="round",o.beginPath(),o.moveTo(128,128),o.lineTo(80,96),o.moveTo(128,128),o.lineTo(150,42),o.stroke()});i.cyl("walnut",.19,.19,.05,0,1.75,-t/2+.03,Math.PI/2,0,32);let r=Ri(i,s,.34,.34,0,1.75,-t/2+.058);return r.geometry=new Lo(.17,32),{h:.5,y:1.5,uv:[0,1.7,-t/2+.07,1]}},"apartment.table"(i,e,t,n){return i.rbox("oak",e,.05,t,0,.43,0,.02),bs(i,"oak",e-.1,t-.1,.41),i.box("oak",e-.2,.025,t-.2,0,.16,0),Ys(i,-.5,.175,0,3),qc("wine")(i,.455,n.careful),i.box("#3f536b",.2,.025,.28,.6,.468,.1,.3),i.solid(0,0,e,t),{h:.75,uv:[.2,.47,.15]}},"apartment.couch":Ai("fabG"),"townhouse.sofa":Ai("fabB"),"apartment.desk":fa("oak"),"motel.desk":fa("pine","plain"),"office.desk":fa("walnut","exec"),"townhouse.desk":fa("walnut"),"cabin.desk":fa("pine","plain"),"apartment.counter"(i,e,t){return Yn(i,e,t),C0(i,e,t,"fabT"),Ys(i,-.5,.935,.05,5,.1),i.rbox("steel",.3,.2,.2,.7,1.03,-.1,.05),i.lathe("red",[[0,0],[.1,0],[.13,.14],[0,.16]],1.1,.935,0),{h:1.1,uv:[-.5,.95,.1]}},"apartment.sink":Xc(),"townhouse.sink":Xc("green","white"),"cabin.sink":Xc("pine","walnut"),"office.bsink":Xc("grey","white"),"motel.sink":b0,"apartment.bsink":b0,"apartment.tub"(i,e,t){i.rbox("porcelain",e,.56,t,0,.3,0,.1),i.rbox("grey",e-.22,.02,t-.2,0,.575,0,.01),i.rbox("dark",e-.34,.01,t-.34,0,.586,0,.005),jc(i,-e/2+.1,.56,0);for(let n=0;n<3;n++)i.cyl(["bluep","orange","green"][n],.03,.034,.2,e/2-.14,.68,-.2+n*.1);i.cyl("steel",.012,.012,e,0,2.1,t/2,0,Math.PI/2);for(let n=0;n<9;n++)i.cyl("linen",.055,.065,1.7,-e/2+.08+n*.055,1.24,t/2,0,0,8);return i.solid(0,0,e,t),{h:.7,uv:[0,.6,0]}},"motel.dresser"(i,e,t){i.rbox("pine",e,.72,t,0,.4,0,.02);for(let n=0;n<6;n++){let s=(n%3-1)*e/3,r=.25+(n/3|0)*.32;i.rbox("pine",e/3-.03,.29,.025,s,r,t/2,.008),i.sph("brass",.018,s,r,t/2+.025)}return i.rbox("black",1.15,.68,.06,.1,1.16,-.05,.02,.16,0,-.07),i.box("screen",1.07,.6,.01,.11,1.16,-.012,.16,0,-.07),i.box("orange",.3,.003,.2,-1.2,.764,.05,.4),i.lathe("white",[[0,0],[.09,0],[.05,.1],[.07,.2],[.02,.26]],-1.2,.03,.55,1.4,.5),i.solid(0,0,e,t),{h:1.5,uv:[-.7,.78,.1]}},"motel.bed":M0("fabR"),"cabin.bed":M0("fabG"),"motel.night"(i,e,t,n){return i.rbox("pine",.62,.55,.62,0,.3,0,.02),i.rbox("pine",.62-.06,.2,.02,0,.4,.62/2,.008),i.sph("brass",.018,0,.4,.62/2+.02),i.at(0,0,0,0,()=>qc("cup")(i,.577,n.careful,.13)),th(i,.2,.577,-.18),i.solid(0,0,.62,.62),{h:.95,uv:[-.1,.59,.15]}},"motel.suit"(i,e,t,n){let s=n.C.staging==="burglary";if(i.rbox("bluep",.95,.2,.62,0,.12,0,.06),s){i.rbox("bluep",.95,.1,.62,0,.42,-.42,.04,0,-1.25);for(let r=0;r<9;r++)i.rbox(["fabR","linen","fabG","fabT","fabB"][r%5],.26+ve()*.2,.05,.2+ve()*.2,(ve()-.5)*1.5,.05+(Math.abs(r-4)<3?.2:0),(ve()-.2)*.9,.03,ve()*3)}else i.box("black",.97,.012,.64,0,.14,0),i.rbox("black",.24,.035,.04,0,.15,.33,.015);return i.solid(0,0,.8,.5),{h:.45,uv:[0,.27,.1]}},"motel.lock":$c.panel("OPEN 9:41","#7df0a4"),"townhouse.alarm":$c.panel("READY","#ffd36b"),"cabin.lock":$c.panel("LOG","#7df0a4"),"office.badge":$c.panel("SCAN","#7ec8ff"),"motel.shower"(i,e,t){i.box("porcelain",e,.1,t,0,.05,0),i.box("bath",e,2.1,.03,0,1.1,-t/2+.02),i.box("glass",.02,1.9,t,e/2,1.05,0),i.box("glass",e*.5,1.9,.02,-e*.25,1.05,t/2);for(let n of[-e/2+.02,0,e/2])i.box("steel",.025,1.95,.025,n,1.05,t/2);i.box("steel",e,.03,.03,0,2.02,t/2),i.cyl("steel",.01,.01,.4,0,2,-t/2+.2,Math.PI/2),i.cyl("steel",.09,.03,.04,0,1.97,-t/2+.4);for(let n=0;n<3;n++)i.rbox("linen",.4,.06,.26,0,.14+n*.06,.1,.025);return i.solid(0,0,e,t),{h:2,uv:[0,.15,.2]}},"motel.vanity"(i,e,t){Yn(i,e,t,.8,"white","pine"),i.box("brass",1.7,1.05,.02,0,1.55,-t/2+.02),i.box("glassD",1.64,.99,.012,0,1.55,-t/2+.034);for(let n=0;n<7;n++)i.sph("lampOn",.035,(n-3)*.25,2.15,-t/2+.06);return i.tor("red",.03,.006,.3,.82,.1,1.57),i.lathe("porcelain",[[0,0],[.17,.02],[.22,.08],[0,.03]],-.5,.8,0),{h:2,uv:[.4,1.5,-t/2+.05,1]}},"motel.chair"(i,e,t){return Ai("fabT")(i,1,.95),i.rbox("leather",.26,.1,.8,-.42,.64,.02,.04,.1),i.rbox("leather",.5,.4,.06,-.2,.7,-.12,.03,0,-.3),i.rbox("black",.1,.02,.08,-.38,.7,.2,.006),{h:.9}},"office.conf"(i,e,t,n){i.rbox("walnut",e,.06,t,0,.74,0,.03);for(let s of[-1,1])i.box("dark",.12,.7,t*.55,s*e*.3,.36,0);for(let s=0;s<3;s++)for(let r of[-1,1])s===2&&r>0||_a(i,(s-1)*e*.3,r*(t/2+.22),r>0?Math.PI:0);if(n.careful){i.box("linen",.4,.006,.24,.6,.775,0);for(let s of[.52,.68])xa(i,s,.778,0)}else xa(i,.5,.77,.22),i.cyl("#3a2112",.031,.031,.004,.5,.84,.22),xa(i,.85,.77,-.2,"bluep");return Ys(i,-.4,.772,.1,5),R0(i,-1.1,.77,-.2,.3),i.solid(0,0,e,t),{h:1,uv:[.5,.775,.1]}},"office.cubes"(i,e,t){for(let n of[-1,1])for(let s=0;s<2;s++){let r=(s-.5)*e/2,o=n*t*.22;i.rbox("white",e/2-.12,.04,.72,r,.73,o,.01),Kc(i,r,.75,o-n*.16,n>0?0:Math.PI,"black"),i.box("dark",.44,.02,.15,r,.765,o+n*.16),_a(i,r+.1,n*(t/2-.06),n>0?Math.PI:0),Ys(i,r+.5,.752,o,3,.06)}i.box("fabB",e,1.25,.06,0,.63,0);for(let n of[-e/2,0,e/2])i.box("fabB",.06,1.25,t*.72,n,.63,0);return i.solid(0,0,e,t*.74),{h:1.25}},"office.closet"(i,e,t){i.box("grey",e,2.1,t-.06,0,2.1/2,-.03);for(let n of[-1,1]){i.box("grey",e/2-.02,2.1-.08,.04,n*e/4,2.1/2,t/2-.04),i.box("steel",.02,.3,.04,n*.07,1.05,t/2);for(let s=0;s<5;s++)i.box("dark",e/2-.3,.012,.01,n*e/4,1.75+s*.045,t/2-.018)}return i.rbox("orange",.28,.3,.28,e/2-.3,.15,t/2+.2,.03),i.solid(0,0,e,t),{h:2.1,uv:[.1,1.1,t/2+.02,1]}},"office.cab"(i,e,t){for(let n=0;n<3;n++){let s=(n-1)*e/3;i.rbox("grey",e/3-.02,1.35,t,s,.68,0,.015);for(let r=0;r<4;r++){let o=n===1&&r===2?.3:0;i.box("grey",e/3-.05,.3,.03+o,s,.2+r*.32,t/2+o/2),i.box("steel",.14,.02,.03,s,.24+r*.32,t/2+o+.02),o&&i.box("paper",e/3-.1,.24,.24,s,.87,t/2+.14)}}for(let n=0;n<9;n++)i.box("paper",.21,.003,.297,(ve()-.5)*1.4,.006+n*6e-4,t/2+.25+ve()*.4,ve()*3);return i.solid(0,0,e,t),{h:1.4,uv:[.3,1,t/2+.03,1]}},"office.fridge"(i,e,t){i.rbox("steel",.9,1.85,.78,0,.94,-t/2+.42,.03),i.box("dark",.88,.012,.02,0,1.25,-t/2+.81);for(let n of[1.45,.95])i.box("dark",.02,.35,.04,-.36,n,-t/2+.84);for(let n=0;n<4;n++)i.box(["yellow","paper","red","paper"][n],.1,.12,.004,.1+n%2*.18,1.4+(n/2|0)*.17,-t/2+.815,0,0,ve()*.3-.15);return i.solid(0,-.1,.9,t-.2),{h:1.9,uv:[-.2,1.1,-t/2+.83,1]}},"garage.pay"(i,e,t){i.rbox("bluep",.72,1.6,.5,0,.85,0,.05),i.box("dark",.6,.1,.52,0,.05,0),Ri(i,Qc("$ 12.00",256,110,"#ffd36b"),.42,.18,0,1.3,.256,0,!0),i.box("dark",.3,.02,.02,0,1.08,.255);for(let n=0;n<9;n++)i.rbox("steel",.04,.035,.02,(n%3-1)*.055-.1,.97-(n/3|0)*.05,.255,.006);return Ri(i,Js(["PAY HERE"],256,64,"#f5c518","#1b1400",'700 48px "Barlow Condensed"'),.62,.16,0,1.55,.256),i.solid(0,0,.72,.5),{h:1.7,uv:[0,1.1,.27,1]}},"garage.car"(i,e,t,n){return Yc(i,e,"#49697f",!0,n.C.staging==="burglary",()=>{if(!n.careful)for(let s of[-.05,.05])i.cyl("white",.035,.028,.12,.45,.76,s),i.cyl("dark",.037,.037,.012,.45,.82,s);i.rbox("black",.34,.26,.1,.25,.82,-.35,.03,0,-.3)}),i.solid(0,0,e,1.5),{h:1.45,uv:[.3,1,.74,1]}},"garage.pillar"(i,e,t){i.box("concrete",e,3,t,0,1.5,0),i.box("yellow",e+.012,1,t+.012,0,.6,0);for(let n=0;n<4;n++)i.box("black",e+.02,.1,t+.02,0,.22+n*.26,0);return Ri(i,Js(["P2"],128,128,"#85888a","#1c3a54",'700 90px "Barlow Condensed"'),.5,.5,0,1.75,t/2+.008),i.solid(0,0,e,t),{h:1.9,uv:[0,1.2,t/2+.02,1]}},"garage.brief"(i){return i.rbox("leather",.5,.12,.36,0,.07,0,.03,.2),i.rbox("leather",.5,.05,.36,-.03,.24,-.23,.02,.2,-1.2),Ys(i,0,.13,.02,6,.1),{h:.4,uv:[0,.16,.05]}},"garage.dump"(i,e,t){i.box("green",e,1.05,t,0,.66,0);for(let n=0;n<6;n++)i.box("green",.07,1,t+.08,-e/2+.2+n*(e-.4)/5,.66,0);i.box("iron",e+.08,.07,t+.08,0,1.2,0),i.box("dark",e/2-.02,.05,t+.05,-e/4,1.26,0),i.box("dark",e/2-.02,.05,t+.05,e/4,1.42,-.12,0,.35);for(let n of[-1,1])i.sph("rubber",.08,n*(e/2-.15),.08,t/2-.1),i.rbox("black",.5,.4,.4,e/4+n*.25,1.15,.05,.16);return i.solid(0,0,e,t),{h:1.4,uv:[.3,1.05,t/2+.05,1]}},"garage.jsink"(i,e,t){return i.rbox("porcelain",.9,.32,.56,0,.7,0,.05),i.box("grey",.78,.01,.44,0,.865,0),bs(i,"steel",.85,.5,.56,.04),jc(i,0,.86,-.22),i.box("steel",e,.3,.02,0,1.1,-t/2+.03),i.lathe("yellow",[[0,0],[.14,0],[.17,.3],[.15,.3],[0,.28]],.62,0,.1),i.cyl("oak",.012,.012,1.4,.68,.8,-.05,.1,-.12),i.solid(0,0,1.1,.56),{h:1.2,uv:[0,.88,.1]}},"garage.elev"(i,e,t){i.box("block",e,3,t-.1,0,1.5,-.05),i.at(0,0,t/2-.04,0,()=>Ry(i,1,2.1,"steel")),i.rbox("steel",.1,.22,.02,.63,1.2,t/2-.01,.01);for(let n of[1.24,1.16])i.cyl("lampOn",.02,.02,.02,.63,n,t/2+.005,Math.PI/2);return Ri(i,Qc("P2",128,64,"#ff8a5a"),.24,.12,0,2.32,t/2+.01,0,!0),i.solid(0,0,e,t),{h:2.3,uv:[.6,1.2,t/2+.03,1]}},"garage.cam"(i,e,t){return i.box("grey",.06,.5,.06,0,2.7,0),i.at(0,2.42,0,-.5,()=>{i.rbox("white",.16,.13,.36,0,0,.05,.03,0,.25),i.cyl("black",.04,.04,.04,0,-.05,.23,Math.PI/2+.25),i.sph("ledR",.01,.05,-.02,.235)}),{h:.6,y:2.1}},"townhouse.closet"(i,e,t){i.box("white",e,2.15,.04,0,2.15/2,-t/2+.02);for(let s of[-1,1])i.box("white",.04,2.15,t,s*(e/2-.02),2.15/2,0);i.box("white",e,.08,t,0,2.15,0),i.cyl("steel",.014,.014,e-.1,0,1.85,0,0,Math.PI/2);let n=["fabG","fabT","fabR","fabB","dark"];for(let s=0;s<9;s++)i.rbox(n[s%5],.09,1,.5,-e/2+.2+s*.17,1.28,0,.04);for(let s of[-1,1])i.at(s*(e/2-.03),0,t/2,s*.3,()=>i.box("white",.03,2.15-.06,e/2.6,0,2.15/2,e/5.2));for(let s=0;s<3;s++)i.rbox("leather",.1,.09,.28,-.4+s*.3,.06,.05,.04);return i.solid(0,0,e,t),{h:2.15,uv:[0,1.2,t/2-.1,1]}},"townhouse.table"(i,e,t,n){i.rbox("walnut",e,.05,t,0,.75,0,.02),bs(i,"walnut",e-.1,t-.1,.73,.08);for(let s of[-1,1])Zs(i,s*e*.24,-t/2-.06,0,"walnut","fabT");for(let s of[-1,1])Zs(i,s*e*.24,t/2+.12,Math.PI,"walnut","fabT");return i.at(0,0,0,0,()=>{if(n.careful)i.rbox("linen",.4,.02,.25,.3,.785,0,.008);else{qc("wine")(i,.775,!1,.5);for(let s of[-1,1])i.cyl("porcelain",.13,.09,.015,s*.75,.783,.1*s)}i.lathe("brass",[[0,0],[.05,0],[.012,.03],[.012,.16],[.022,.17]],-.15,.775,.1),i.cyl("linen",.009,.009,.14,-.15,1.01,.1)}),i.solid(0,0,e,t),{h:1.05,uv:[.4,.79,.1]}},"townhouse.landing"(i,e,t,{rise:n}){i.box("white",e,n-.045,t,0,(n-.045)/2,0),i.box("oak",e,.045,t,0,n-.0225,0);let s=-e/2+.05;for(let r=0;r<=6;r++)i.box("white",.037,.89,.037,s,n+.44,t*(r/6-.5));i.box("walnut",.075,.065,t,s,n+.9,0),i.solid(s,0,.1,t),i.lathe("porcelain",[[0,0],[.08,0],[.12,.15],[.05,.26],[.06,.3]],e*.28,n+.116,-.22,1.5,.5);for(let r=0;r<8;r++)i.box("porcelain",.04+ve()*.055,.01,.04,.16+ve()*.57,n+.006,ve()*.5-.25,ve()*3);return{h:.31,y:n,uv:[-.2,n+.005,-.09]}},"townhouse.stairs"(i,e,t,{rise:n,steps:s}){let r=t/s,o=n/s,a=-e/2+.05;for(let l=0;l<s;l++){let c=(l+1)*o,h=t/2-(l+.5)*r;i.box("white",e,c-.05,r,0,(c-.05)/2,h),i.box("oak",e,.04,r+.024,0,c-.03,h+.012),i.rbox("fabR",e*.64,.016,r+.022,0,c-.008,h+.011,.007),i.box("fabR",e*.64,o-.012,.012,0,c-o/2-.006,h+r/2+.01);for(let u of[-.25,.25]){let d=.9+o*(u-.5);i.box("white",.035,d,.035,a,c+d/2,h-u*r)}}return i.box("walnut",.075,.065,Math.hypot(t,n),a,n/2+.9,0,0,Math.atan2(n,t)),i.box("walnut",.098,.94,.098,a,.47,t/2),i.box("walnut",.098,.94,.098,a,n+.47,-t/2),i.solid(a,0,.105,t+.08),{h:n,uv:[0,n+.006,-t/2+.09]}},"townhouse.mirror"(i,e,t){i.rbox("oak",e,.05,.36,0,.85,-t/2+.2,.015);for(let n of[-1,1])i.box("iron",.03,.83,.3,n*(e/2-.15),.42,-t/2+.2);return i.rbox("brass",.8,.9,.03,0,1.6,-t/2+.03,.012),i.box("glassD",.74,.84,.01,0,1.6,-t/2+.05),i.rbox("fabT",.22,.05,.06,.5,.9,-t/2+.22,.02,.4),i.cyl("white",.03,.03,.1,-.5,.92,-t/2+.2),i.box("bluep",.012,.16,.012,-.5,.99,-t/2+.2,0,0,.2),i.lathe("green",[[0,0],[.07,0],[.09,.12],[.03,.24]],-.85,.875,-t/2+.2),i.solid(0,-t/2+.2,e,.38),{h:1.95,uv:[.4,.885,-t/2+.25]}},"cabin.table"(i,e,t,n){return i.rbox("pine",e,.06,t,0,.75,0,.02),bs(i,"bark",e-.1,t-.1,.73,.09),Zs(i,0,-t/2-.02,0,"pine","fabR"),Zs(i,.5,t/2+.06,Math.PI,"pine","fabR"),qc("whiskey")(i,.78,n.careful,.3),i.lathe("iron",[[0,0],[.07,0],[.08,.06],[.03,.1],[.05,.22],[.02,.26]],-.8,.78,-.2),i.solid(0,0,e,t),{h:1.05,uv:[.2,.79,.15]}},"cabin.stove"(i,e,t){i.box("brick",1.3,.06,1.2,0,.03,0),i.rbox("iron",.85,.7,.65,0,.62,0,.05);for(let n of[-1,1])for(let s of[-1,1])i.cyl("iron",.03,.02,.26,n*.34,.15,s*.24);i.rbox("dark",.52,.4,.03,0,.62,.33,.02),i.box("ember",.4,.24,.02,0,.62,.345);for(let n=0;n<3;n++)i.box("iron",.02,.26,.03,(n-1)*.13,.62,.35);i.cyl("iron",.08,.08,1.9,0,1.9,-.15),i.lathe("dark",[[0,0],[.12,0],[.13,.1],[.05,.15]],.2,.97,.05);for(let n=0;n<4;n++)i.cyl("bark",.05,.05,.4,.85+ve()*.3,.06,.3+n*.13,Math.PI/2,ve());return i.cyl("iron",.012,.012,.7,-.75,.05,.45,1.5,.5),i.solid(0,0,1,.9),{h:1.2,uv:[0,.98,.2]}},"cabin.wood"(i,e,t){for(let n=0;n<5;n++)for(let s=0;s<12-n%2;s++){let r=-e/2+.11+s*.19+n%2*.095;i.cyl("bark",.09,.09,t*.82,r,.1+n*.165,0,Math.PI/2,0,9),i.cyl("fabT",.078,.078,t*.83,r,.1+n*.165,0,Math.PI/2,0,9)}for(let n of[-1,1])i.box("iron",.04,1.1,t*.7,n*(e/2+.01),.55,0);return i.solid(0,0,e,t),{h:1,uv:[.2,.6,t/2,1]}},"cabin.hooks"(i,e,t){i.box("pine",e*.95,.14,.03,0,1.65,-t/2+.03);for(let n=0;n<6;n++)i.cyl("iron",.008,.008,.09,-.75+n*.3,1.64,-t/2+.08,1.2);i.rbox("yellow",.42,.85,.13,-.45,1.2,-t/2+.12,.06);for(let n of[-1,1])i.rbox("yellow",.1,.6,.1,-.45+n*.24,1.28,-t/2+.12,.04,0,0,n*.12);i.rbox("fabB",.4,.7,.1,.45,1.28,-t/2+.11,.05),i.rbox("pine",e*.95,.05,.4,0,.45,-.05,.015);for(let n of[-1,1])i.box("pine",.05,.43,.36,n*e*.42,.22,-.05);for(let n=0;n<4;n++)i.rbox("rubber",.1,.22,.26,-.7+n*.16,.12,.02,.04);return i.rbox("orange",.05,.015,.02,.3,.485,0,.004),i.solid(0,-.05,e*.95,.42),{h:1.8,uv:[.25,.49,0]}},"cabin.gear"(i,e,t){i.rbox("green",.5,.24,.28,-.4,.13,0,.03),i.box("dark",.5,.02,.28,-.4,.2,0),i.rbox("dark",.16,.04,.04,-.4,.27,0,.015);for(let n=0;n<3;n++)i.cyl("iron",.006,.01,2,.2+n*.15,1,-t/2+.16,-.09,-.05+n*.05),i.cyl("steel",.04,.04,.05,.2+n*.15,.42,-t/2+.26,0,1.57);i.rbox("rubber",.3,.9,.1,.78,.95,-t/2+.1,.04);for(let n of[-1,1])i.rbox("rubber",.12,.6,.1,.78+n*.08,.36,-t/2+.1,.04);return i.solid(0,-.05,e,t*.7),{h:1.3}}};function Iy(i,e,t,n){let s=(u,d,f,g)=>i.at(t(u),0,n(d),f,g),r=(u,d,f)=>Xu(i,t(u),n(d),f);function o(u,d,f="oak"){s(u,d,0,()=>{i.rbox(f,.51,.05,.48,0,.54,0,.015),bs(i,f,.45,.42,.52,.04),th(i,0,.565,0),i.solid(0,0,.5,.47)})}function a(u,d,f,g,_=1){s(u,d,f,()=>{if(g){Yn(i,2.15*_,.4,.51,"walnut","walnut");for(let p=0;p<3;p++)i.box(["linen","fabB","fabG"][p],.28,.034,.19,-.78*_,.54+p*.036,.02,p*.11);i.rbox("black",.88*_,.06,.09,0,.559,.11,.018)}let m=g?1.27:1.52;i.rbox("black",1.68*_,.975*_,.068,0,m,-.125,.018),i.box("#1c2c39",1.63*_,.92*_,.009,0,m,-.087),i.sph("ledR",.006,.74*_,m-.476*_,-.088)})}function l(u,d){s(u,d,Math.PI/2,()=>{i.rbox("walnut",1.42,.065,.71,0,.423,0,.029),bs(i,"walnut",1.28,.58,.4,.05);for(let f=0;f<2;f++)i.box(f?"linen":"fabG",.26,.028,.2,.34,.47+.028*f,0,.2*f);i.lathe("porcelain",[[0,0],[.093,.01],[.12,.116],[.047,.21],[.047,.245]],-.3,.458,0),i.solid(0,0,1.42,.71)})}function c(u,d,f){s(u,d,f,()=>{i.rbox("porcelain",.46,.47,.17,0,.59,-.25,.05),i.rbox("porcelain",.48,.045,.19,0,.831,-.25,.015),i.box("steel",.08,.022,.025,-.14,.745,-.153),i.rbox("porcelain",.27,.34,.44,0,.17,0,.095),i.rbox("porcelain",.405,.19,.57,0,.32,.065,.09),i.rbox("linen",.41,.048,.57,0,.437,.065,.023),i.solid(0,0,.46,.71)})}function h(u,d,f,g=.155){s(u,d,0,()=>{i.cyl("walnut",.019,.019,f+.75,0,2.37,.02,0,Math.PI/2);for(let _ of[-1,1])for(let m=0;m<7;m++)i.rbox(m%2?"#ac9a81":"#cabca2",.077,2.345-g,.064,_*(f/2-.02+m*.053),(2.345+g)/2,.03*Math.cos(m*3.14),.028)})}e==="apartment"?(c(708,574,Math.PI),a(58,217,Math.PI/2,!0),o(349,318),r(75,115,1.65),r(529,74,1.12),h(430,54,1.67,.94),s(476,513,Math.PI,()=>Ai("fabT")(i,.97,.9)),o(419,516),s(126,583,Math.PI,()=>Yn(i,1.72,.39,.75,"oak","walnut"))):e==="townhouse"?(o(77,151),l(159,257),a(502,345,-Math.PI/2,!0,.68),s(258,192,-Math.PI/2,()=>Ai("fabT")(i,.96,.91)),s(258,307,-Math.PI/2,()=>Ai("fabT")(i,.96,.91)),r(477,86,1.75),r(79,535,1.45),s(704,65,0,()=>Yn(i,1.9,.67,.92,"white","green")),s(857,275,Math.PI,()=>Yn(i,1.17,.59,.78,"oak","white"))):e==="motel"?(c(857,67,0),h(360,54,2,.94),o(616,474,"pine"),o(823,371,"pine"),s(142,64,0,()=>Yn(i,1.48,.56,.89,"pine","walnut")),s(525,64,0,()=>Ai("fabT")(i,1.73,.65)),i.rbox("walnut",.065,1.16,3.17,t(632),.95,n(394),.021),r(864,338,1.37)):e==="office"?(a(307,56,0,!1),s(682,65,0,()=>Yn(i,1.33,.66,.92,"white","grey")),s(113,435,Math.PI/2,()=>Ai("fabB")(i,1.82,.86)),o(113,363,"walnut"),r(510,81,1.6),r(861,560,1.42),s(333,575,Math.PI,()=>Yn(i,2.67,.53,.77,"walnut","grey"))):e==="cabin"&&(h(750,54,1.66),o(871,134,"pine"),s(78,351,Math.PI/2,()=>Ai("fabG")(i,2.22,.91)),o(78,448,"pine"),s(490,283,Math.PI,()=>Ai("fabT")(i,1.04,.93)),o(541,283,"pine"),s(464,569,Math.PI,()=>Yn(i,2.4,.62,.81,"pine","pine")))}function S0(i,e,t){if(e==="poison"){i.lathe("orange",[[0,0],[.022,0],[.022,.065],[0,.065]],0,.024,0,0,Math.PI/2),i.cyl("white",.024,.024,.018,-.072,.024,0,0,Math.PI/2);for(let n=0;n<5;n++)i.sph("white",.006,.05+ve()*.07,.006,(ve()-.5)*.1);return}if(e==="gun"){i.box("iron",.19,.022,.032,0,.014,0),i.box("black",.05,.024,.11,.06,.014,.06,.2),i.tor("iron",.018,.003,.025,.014,.03,Math.PI/2);return}if(e==="lig"){for(let n=0;n<4;n++)i.tor(/rope|strap|tieback/.test(t)?"rope":"black",.11+n*.012,.007,n*.01,.01+n*.01,0,Math.PI/2);i.box("black",.16,.008,.012,.17,.01,.08,.5);return}if(e==="knife"){let n=new Xn;n.moveTo(0,0),n.lineTo(.19,0),n.quadraticCurveTo(.15,.034,0,.034),i.geo("steel",new qi(n,{depth:.004,bevelEnabled:!1}),0,.008,.015,-Math.PI/2),i.rbox("walnut",.12,.02,.03,-.06,.012,0,.008);return}if(/lamp/.test(t)){i.lathe("brass",[[0,0],[.08,0],[.08,.02],[.03,.05],[.05,.16],[.015,.3],[0,.3]],.15,.08,0,0,Math.PI/2);return}if(/award/.test(t)){i.box("shard",.26,.07,.12,0,.04,0),i.box("black",.05,.1,.16,-.14,.05,0);return}if(/iron|poker/.test(t)&&!/door/.test(t)){i.cyl("iron",.012,.012,.55,0,.014,0,0,Math.PI/2),i.box("iron",.02,.02,.09,.27,.014,.035),i.tor("iron",.03,.008,-.29,.014,0,Math.PI/2);return}i.box("brass",.16,.05,.12,0,.028,0),i.sph("brass",.055,.04,.09,0),i.box("brass",.02,.16,.12,-.08,.08,0)}function Py(i,e,t,n,s,r,o,a){let l=a?2:1,c=document.createElement("canvas");c.width=192*l,c.height=256*l;let h=c.getContext("2d");h.setTransform(l,0,0,l,96*l,128*l);let u=new Xi(c);u.colorSpace=en,u.generateMipmaps=!1,u.minFilter=ln,i.material=new wt({map:u,roughness:.78});let d=i.geometry.attributes.position,f=[];for(let B=0;B<d.count;B++)f.push(d.getZ(B)>0?.5+d.getX(B)/.192:.003,.5+d.getY(B)/.256);i.geometry.setAttribute("uv",new ft(f,2));let g=["#594133","#4e645f","#755538","#414d56","#473226"][s%5],_=Math.max(0,Math.min(1,(n-28)/38)),m=(B,F,q,k,D)=>{h.fillStyle=D,h.beginPath(),h.ellipse(B,F,q,k,0,0,Math.PI*2),h.fill()};function p(B,F,q,k,D){let z=h.createRadialGradient(B,F,0,B,F,q);z.addColorStop(0,D),z.addColorStop(1,D.slice(0,7)+"00"),x(B,F,q,k,z)}function x(B,F,q,k,D){h.save(),h.translate(B,F),h.scale(1,k/q),h.translate(-B,-F),m(B,F,q,q,D),h.restore()}function M(B,F,q){h.strokeStyle=F,h.lineCap="round",h.lineWidth=q,h.stroke(new Path2D(B))}function S(B,F){h.fillStyle=F,h.fill(new Path2D(B))}h.fillStyle=e,h.fillRect(-96,-128,192,256),p(0,-42,52,43,"#ffdebc24"),p(0,74,28,7,"#4c1b1745"),p(0,44,20,10,"#58231645"),p(0,16,7,21,"#ffd6b935");for(let B of[-1,1])h.save(),h.scale(B,1),p(34,-7,32,22,"#39182286"),p(33,5,23,12,"#602c314c"),p(44,24,32,21,"#b53f3752"),p(39,16,22,8,"#ffe1c536"),p(12,22,9,20,"#762e2438"),p(7,36,7,4,"#3e1818a8"),m(7.3,36,3.7,1.5,"#341415b0"),h.globalAlpha=.13+.24*_,M("M17 5 Q31 13 46 5 M15 38 Q24 42 30 60","#592724",1.05),n>43&&M("M46 0 L54 3 M46 2 L52 7 M24 66 Q27 70 27 74","#522c27",.8),h.restore();n>44&&(h.globalAlpha=_*.2,M("M-34 -40 Q0 -37 35 -41 M-27 -48 Q0 -45 26 -49","#452119",.9),h.globalAlpha=1);let R=s+59,T=()=>(R=Math.imul(R,1664525)+1013904223>>>0)/4294967296;for(let B=0;B<650;B++){let F=T()*126-63,q=T()*146-55;m(F,q,.18+T()*.48,.4,"#4e201720")}let N=document.createElement("canvas");N.width=c.width,N.height=c.height,N.getContext("2d").drawImage(c,0,0);let y=-100,w=-1,V=-10,C=0,H=0;function $(B,F,q,k,D){let z=k?.length||0;w>=0&&z>w&&!o&&(V=F,C=Math.min(5,.55+(k[z-1].a||"").length*.036)),w=z;let le=F-y;if(le>=0&&le<(a?1/25:1/9))return;y=F,H+=(B*.01-H)*(1-Math.exp(-Math.abs(le)*5));let be=H,_e=F+q*1.57+s%13,fe=F-V,$e=D?!!D.talk:fe>=0&&fe<C,nt=_e+Math.sin(_e*.79)*.32,re=Math.max(0,1-Math.abs(nt%3.85-2.55)/.114),Te=Math.max(0,Math.min(1,(Math.sin(_e*1.47)-.75)*7)),Ee=D?D.gx+.3*Math.sin(_e*3):Te*(2.5+2*be)*Math.sign(Math.sin(_e*.66))+.4*Math.sin(_e*3),he=D?D.gy:be*Te*1.7+.35*Math.sin(_e*1.2),ye=$e&&!D?Math.exp(-fe*2.6):0,Ae=D?D.brow:0,Ze=D?Math.max(-.25,Math.min(.75,D.lid)):0;D&&(fe=F),h.drawImage(N,-96,-128,192,256);for(let de of[-1,1]){h.save(),h.scale(de,1),h.translate(32,-3);let Ce=o?0:(1-re)*(1-.21*be+.14*ye+.048*Math.sin(_e*2+de*.4))*(1-Ze*.75),b="M-15 1 C-9 "+(2-10*Ce)+" 5 "+(2-10*Ce)+" 15 -1",Z=" Q0 "+(4+6*Ce)+" -15 1 Z";if(Ce>.06){h.save(),h.clip(new Path2D(b+Z)),h.fillStyle="#d8c7ba",h.fillRect(-16,-12,32,26);let W=Ee*de-.7,ee=he-.4;m(W,ee,6.4,6.5,"#241d1b"),m(W,ee,5.6,5.7,g),m(W,ee,3.2,3.3,"#100e0c"),m(W-de*2,ee-2,1.25,1.25,"#fff9e8"),m(W+de*2.7,ee+2,.6,.6,"#f8edd586"),h.restore(),M("M15 -1 Q0 "+(4+6*Ce)+" -15 1","#54241e9c",.95),M("M-14 -3 Q-2 "+(-4-10*Ce)+" 14 -4","#471f1c80",1.2)}M(b,"#301c1a",r?2:1.55),h.translate(0,-17+(o?0:(Ae<0?-3.5*Ae:-1.5*Ae)+(D?1.5:4.8)*be-ye*(de>0?7:3)+de*Math.sin(_e*1.8)*.8)),h.rotate(o?0:D?Ae*.24+.03*de:-.23*be+.06*de),h.globalAlpha=.82,S("M-19 1 Q-20 -4 -16 -4 C-3 -5 7 -11 22 1 Q12 -4 6 -3 Q-14 3 -19 1",t),h.globalAlpha=.55;for(let W=0;W<5;W++)M("M-17 "+(1-W)+" Q6 "+(-5-W)+" 20 0","#422d24",.76);h.restore()}let xe=$e?(.5+.5*Math.sin(fe*19))*(3+4*Math.sin(fe*7)**2):0;h.save(),h.translate(0,61),h.scale(.98-be*.08+.045*Math.sin(s),r?1:.83);let Q=o?1:-.9+4*be-(D?D.smile*5:0)+Math.sin(_e*1.4)*.44,ue="M-25 "+Q+" Q-14 -1 0 0 Q14 -1 25 "+Q;S(ue+" C13 -3 9 -8 0 -5 C-9 -8 -13 -3 -25 "+Q,"#783430ae"),S(ue+" Q0 "+(xe*2+1)+" -25 "+Q,"#381c1b"),xe>3&&S("M-13 0 Q0 3 13 0 Z","#eee0cd"),S("M-25 "+Q+" Q0 "+(xe*2+1)+" 25 "+Q+" Q0 "+(15+xe*1.7)+" -25 "+Q,"#b9515095"),M(ue,"#42191ac9",1.3),M("M-9 "+(xe+4)+" q7 1 13 0","#ffe7ce65",1.1),h.restore(),u.needsUpdate=!0}return $(0,0,0),$}function Gu(i,e){for(let t of new Set(e.map(n=>n.material))){let n=e.filter(o=>o.material===t);if(n.length<2)continue;let s=n.map(o=>{o.updateMatrix();let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry;return a.applyMatrix4(o.matrix),i.remove(o),a});s.forEach(o=>o.deleteAttribute("uv"));let r=new at(Hu(s),t);r.castShadow=r.receiveShadow=!0,i.add(r)}}function qs(i,e,t=24){let n=[],s=[];i.forEach(([o,a,l=a,c=0],h)=>{for(let u=0;u<t;u++){let d=u*Math.PI*2/t,f=a*Math.sin(d),g=c+l*Math.cos(d);n.push(...(e?e(f,o,g,d,h):[f,o,g]).map(p=>p*.001));let _=h*t+u,m=h*t+(u+1)%t;h&&s.push(_-t,m-t,_,_,m-t,m)}});let r=new Pt;return r.setAttribute("position",new ft(n,3)),r.setIndex(s),r.computeVertexNormals(),r}var pa=i=>qs(i,(e,t,n,s,r)=>{let o=1+.022*Math.sin(5*s+t*.013)+.014*Math.cos(9*s-t*.027);return[e*o,t+Math.sin(2*s+r*.44)*3,n*o]});function Zr({age:i=38,identity:e,coat:t="#33475a",skin:n="#c99a74",hair:s="#2b1d14",pants:r="#2a2e36",shoes:o="#1c1a19",shirt:a="#d9d4c8",pose:l="stand",long:c=!1,bald:h=!1,tie:u=null,robe:d=!1,glasses:f=!1}){let g=new At,_=he=>new wt({color:he,roughness:.8}),m=_(t),p=_(n),x=_(s),M=_(d?t:r),S=_(o),R=_(a),T=_("#1b1512"),N=_("#f4f1ea");p.roughness=.6;let y=(he,ye,Ae,Ze,xe,Q,ue=0,de=0,Ce=0,b)=>{let Z=new at(ye,Ae);return Z.position.set(Ze,xe,Q),Z.rotation.set(ue,de,Ce),b&&Z.scale.set(...b),Z.castShadow=!0,Z.receiveShadow=!0,he.add(Z),Z},w=new At;g.add(w);let V=[[0,0],[.168,0],[.175,.032],[.171,.09],[.157,.19],[.16,.23],[.18,.35],[.19,.425],[.183,.48],[.16,.513],[.073,.568],[0,.58]].map(he=>new Re(...he));y(w,pa(V.map(he=>[he.y*1e3,he.x*1120,he.x*720])),m,0,0,0),y(w,qs([[505,74,62],[565,56,55],[612,49,53],[689,58,60]]),p,0,0,-.009);let C=new At;C.position.set(0,.734,.012),w.add(C);let H=(he,ye,Ae,Ze,xe,Q,ue,de,Ce=0)=>y(he,new Dn(1,16,12),ye,Ae*.001,Ze*.001,xe*.001,0,0,Ce,[Q*.001,ue*.001,de*.001]),$=(he,ye,Ae,Ze)=>y(he,new qo(new Fr(Ze.map(xe=>new U(...xe).multiplyScalar(.001))),10,Ae*.001,6,!1),ye,0,0,0),B=(he,ye)=>{let Ae=he.clone();return Ae.color.multiplyScalar(ye),Ae},F=e??x.color.getHex()^p.color.getHex(),q=B(p,.52),k=(c?56:62)+F%7-3,D=(he,ye)=>Math.exp(-he*he-ye*ye),z=[[-112,0,0,65],[-108,24,29,58],[-101,36,46,44],[-90,k-9,62,26],[-77,k,74,14],[-64,k+5,81,7],[-53,69,85,1],[-43,72,89,-3],[-37,74,90,-5],[-31,75,92,-7],[-24,77,94,-9],[-14,79,96,-11],[-5,80,97,-12],[3,81,98,-13],[10,82,99,-13],[18,82,100,-13],[26,82,101,-13],[42,82,100,-13],[60,79,96,-14],[78,72,87,-15],[94,61,73,-16],[108,43,53,-16],[117,23,29,-16],[120,0,0,-16]],le=y(C,qs(z,(he,ye,Ae,Ze)=>{let xe=Math.abs(he);return Ae>0&&(Ae+=9*D((xe-44)/23,(ye+21)/20)-4*D((xe-32)/21,(ye-3)/11)+6*D((xe-33)/26,(ye-19)/10)+(20+F%6)*D(he/12,(ye+28)/14)+13*D(he/10,(ye+6)/26)+6*D(he/24,(ye+62)/14)+4*D(he/20,(ye+99)/10)),[he,ye,Ae]},96),p,0,0,0);le.userData.localMap=!0;let be=Py(le,n,s,i,F,c,l==="lie",e!=null||l==="lie"),_e=B(x,.76);C.scale.set(.97+F%9*.009,1.02-F%5*.008,1);for(let he of[-1,1])H(C,p,he*80,-16,-9,11,29,16,-he*.12),H(C,q,he*86,-14,1,4,15,6),H(C,p,he*11,-32,93,7,5,6),f&&(y(C,new $i(.022,.0018,6,32),T,he*.033,.004,.098,0,he*.13,0,[1.22,.82,1]),$(C,T,1.7,[[he*59,8,95],[he*79,9,73],[he*83,8,-12]]));if(f&&$(C,T,1.7,[[-8,8,102],[0,10,105],[8,8,102]]),!h){let he=qs(Array.from({length:18},(ye,Ae)=>[Ae,1]),(ye,Ae,Ze,xe)=>{let Q=Math.cos(xe),ue=(1.75-.72*Q-.16*Q*Q+.07*Math.sin(3*xe+.3))*(1-Ae/17),de=Math.sin(ue)*(1+.012*Math.sin(20*xe+4*ue));return[94*de*Math.sin(xe)-3*Math.cos(ue),137*Math.cos(ue)-4,123*de*Q-14]},64);if(x.side=Bt,y(C,he,x,0,0,0),c){H(C,x,0,-82,-74,93,137,46);for(let ye of[-1,1])for(let Ae=0;Ae<5;Ae++)$(C,Ae%2?x:_e,15,[[ye*52,69,-42+Ae*17],[ye*81,24,-54+Ae*21],[ye*84,-18,-63+Ae*23],[ye*93,-101,-65+Ae*26],[ye*(97+Ae*3),-189+Ae*6,-65+Ae*32]])}}let fe=[],$e=[];for(let he of[-1,1]){let ye=new At,Ae=new At;w.add(ye),ye.position.set(he*.194,.45,0),ye.add(Ae),Ae.position.y=-.279,ye.fore=Ae,fe.push(ye),y(ye,pa([[-327,0],[-316,39],[-289,55],[-268,56],[-251,62],[-239,55],[-219,60],[-172,63],[-98,71],[-26,75],[18,65],[47,45],[62,0]]),m,0,0,0),y(Ae,pa([[-214,0],[-211,43],[-165,45],[-116,52],[-83,58],[-66,54],[-53,61],[-27,57],[0,55],[36,41],[48,0]]),m,0,0,0);let Ze=new At;Ae.add(Ze),Ze.position.y=-.216,Ze.rotation.y=he*(l==="stand"?1.28:.22),y(Ze,qs([[-100,0],[-91,34,13],[-73,40,19],[-45,36,21],[-19,29,22],[5,29,23]]),p,0,0,0);for(let ue=0;ue<4;ue++){let de=he*(ue-1.5)*18,Ce=[68,76,70,54][ue];$(Ze,p,ue===3?7.4:8.5,[[de,-79,0],[de*1.08,-108,0],[de*1.15,-81-Ce*.8,-7],[de*1.15,-81-Ce,-16]]),H(Ze,p,de*1.15,-81-Ce,-16,8,8,8)}$(Ze,p,11,[[-he*21,-33,-1],[-he*41,-60,-9],[-he*50,-87,-18]]),H(Ze,p,-he*50,-87,-18,11,11,11),Gu(Ze,Ze.children.slice());let xe=new At,Q=new At;xe.position.set(he*.091,.02,0),g.add(xe),xe.add(Q),Q.position.y=-.42,xe.shin=Q,$e.push(xe),y(xe,pa([[-477,0],[-465,46],[-440,66],[-406,68],[-390,75],[-374,68],[-350,76],[-260,82,86],[-165,90,104],[-68,94,116],[5,92,108],[69,64,77],[84,0]]),M,0,0,0),y(Q,pa([[-371,0],[-365,62],[-344,60],[-328,67],[-303,57],[-227,61,69,-5],[-151,70,79,-8],[-85,70,72,-4],[-62,66],[-49,72],[-27,65],[14,67],[48,44],[58,0]]),M,0,0,0),y(Q,qs([[-426,53,131,63],[-408,55,134,64],[-385,53,129,61],[-369,51,106,41],[-344,49,71,5],[-303,46,55],[-302,0]]),S,0,0,0),y(Q,qs([[-442,0,0,64],[-440,55,135,64],[-422,56,136,64],[-419,0,0,64]]),T,0,0,0)}d&&y(g,new Gn(.2,.3,.85,20),m,0,-.38,0,0,0,0,[1,1,.8]);let nt={g,head:C,torso:w,arms:fe,legs:$e,animate:be},re=m.clone();re.color.multiplyScalar(.56);let Te=_("#8a8d8b");Te.metalness=.6,Te.roughness=.37,S.roughness=.42,x.roughness=.68;function Ee(he,ye,Ae=.006){function Ze([Z,W]){let ee=V.findIndex(O=>O.y>=W),te=V[ee-1],E=V[ee],v=te.x+(E.x-te.x)*(W-te.y)/(E.y-te.y);return[Z,W,Math.sqrt(Math.max(0,v*v-(Z/1.12)**2))*.72+Ae]}let xe=[],Q=(Z,W)=>[(Z[0]+W[0])/2,(Z[1]+W[1])/2];function ue(Z,W,ee,te){if(!te){xe.push(...Ze(Z),...Ze(W),...Ze(ee));return}let E=Q(Z,W),v=Q(W,ee),O=Q(Z,ee);ue(Z,E,O,te-1),ue(E,W,v,te-1),ue(O,v,ee,te-1),ue(E,v,O,te-1)}ue(...he,3);let de=new Pt;de.setAttribute("position",new ft(xe,3)),de.computeVertexNormals(),ye.side=Bt;let Ce=de.attributes.normal,b=Math.sign(Ce.getZ(0))||1;for(let Z=0;Z<xe.length;Z+=3){let W=new U(xe[Z]*3,(xe[Z+1]-.4)*1.5,1).normalize().multiplyScalar(b);Ce.setXYZ(Z/3,W.x,W.y,W.z)}y(w,de,ye,0,0,0)}for(let he of[-1,1]){let ye=he===-1?0:1;Ee([[he*.077,.565],[0,.568],[0,.298]],R),Ee([[he*.077,.565],[he*.123,.479],[0,.298]],re,.009),Ee([[he*.1,.45],[he*.131,.433],[0,.298]],re,.01),u&&Ee([[he*.017,.552],[0,.552],[0,.325]],_(u),.013),y(fe[ye].fore,new Gn(.044,.042,.035,18),re,0,-.198,0),y(fe[ye].fore,new Gn(.038,.038,.012,18),R,0,-.222,0)}if(!d)for(let he=0;he<3;he++)y(w,new Dn(.008,10,8),Te,0,.102+he*.079,he===0?.125:.121);return Gu(C,C.children.filter(he=>he.isMesh&&he!==le)),Gu(w,w.children.filter(he=>he.isMesh&&!he.geometry.attributes.uv)),l==="sit"&&($e.forEach((he,ye)=>{he.rotation.x=-1.5,he.shin.rotation.x=1.5,he.rotation.z=(ye?1:-1)*.08}),fe.forEach((he,ye)=>{he.rotation.x=-.62,he.fore.rotation.x=-1,he.fore.rotation.z=(ye?-1:1)*.55})),l==="stand"&&fe.forEach((he,ye)=>{he.rotation.z=(ye?1:-1)*.09,he.fore.rotation.x=-.15}),l==="lie"&&(fe[0].rotation.set(.19,0,-1.12,"ZXY"),fe[0].fore.rotation.set(.06,0,.55),fe[1].rotation.set(.21,0,.61,"ZXY"),fe[1].fore.rotation.set(.035,0,.05),$e[0].rotation.set(.067,-.26,-.11),$e[0].shin.rotation.x=.015,$e[1].rotation.set(-.34,.33,.32,"ZXY"),$e[1].shin.rotation.x=.77,C.rotation.set(.065,-.57,.09),C.position.z=-.012),nt}function Dy(i,e,t,n=0,s){i.animate(e,t,n,s)}function P0(i){let e=i|0;return()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296}function qu(i,e,t){let n=i*60+470,s=e*60+320;return t&&n>t[0]&&n<t[0]+t[2]&&s>t[1]&&s<t[1]+t[3]?.026:0}function Ly(i,e,t,n,s){let r=e.weapon.kind,o={knife:[-.31,.24,1.63],gun:[-.4,.19,1.38],blunt:[-.78,-.07,1.19]}[r];if(!o)return;let[a,l,c]=o,h=P0(e.seed),u=Math.PI*2,d=Dt(768,768,g=>{g.translate(384,384);let _=h()*u;function m(x,M){g.beginPath();for(let S=0;S<360;S++){let R=S*u/360,T=x*(143+14*Math.sin(3*R+_)+10*Math.sin(6*R)+6*Math.cos(13*R)+3*Math.sin(27*R)+h()*3);g.lineTo(Math.cos(R)*T*1.14,Math.sin(R)*T*.95)}g.closePath(),g.fillStyle=M,g.fill()}m(1.04,"#530d1388"),m(1,"#721018");let p=g.createRadialGradient(-20,15,20,0,0,175);p.addColorStop(0,"#420811"),p.addColorStop(.72,"#83121b"),p.addColorStop(1,"#ac2125"),m(.96,p);for(let x=0;x<(r==="gun"?145:79);x++){let M=h()*u,S=120+Math.pow(h(),1.8)*224,R=1.2+h()**3*12*(1-S/400);g.fillStyle=h()<.6?"#87101a":"#670d13",g.beginPath(),g.ellipse(Math.cos(M)*S,Math.sin(M)*S,R*1.6,R,M,0,u),g.fill()}}),f=$s(d,c,c,{roughness:qu(t,n,s)?.89:.48,alphaTest:.03});f.rotation.x=-Math.PI/2,f.position.set(t+a,qu(t+a,n+l,s)+.003,n+l),f.name="injury-"+r,f.renderOrder=4,i.add(f)}function Ny(i,e,t,n,s){if(!t||e.weapon.kind==="poison")return;let r=P0(e.seed+891),o=e.scene,a=t.rect,l=o==="office"||o==="townhouse"||o==="garage",c=[];for(let h=0;h<(e.staging==="careful"?17:36);h++){let u=(r()-.5)*1.45,d=.09+r()**1.4*(l?.61:1.02),f=l?a[0]-d:(a[0]+a[1])/2+u,g=l?(a[2]+a[3])/2+u:a[3]+d,_=h<5&&(o==="office"||o==="apartment"||o==="motel")&&e.staging!=="careful",m=_?.155:.025;Math.hypot(n[0]-f,n[1]-g)<1.03+m||i.block.some(p=>Zu(p,f,g)<m)||c.some(([p,x,M])=>Math.hypot(p-f,x-g)<M+m)||(c.push([f,g,m]),i.at(f,qu(f,g,s)+.002,g,r()*6.28,()=>{if(_){let p=o==="apartment"&&h<3;if(p&&i.box(h?"red":"dark",.17,.033,.225,0,.017,0),i.box("paper",.16,p?.024:.002,.215,0,p?.017:.002,0),!p)for(let x=0;x<6;x++)i.box("grey",.065+r()*.055,.001,.003,0,.0036,-.06+x*.014)}else{let p=o==="cabin"||o==="townhouse"||o==="apartment",x=o==="cabin"?r()<.72?"black":"bark":p?r()<.5?"pine":"walnut":o==="garage"?r()<.7?"concrete":"yellow":o==="office"?"paper":"porcelain",M=x==="paper"?.002:.005+r()*.015,S=.032+r()*(p?.135:.058),R=.012+r()*.035;if(x==="paper")i.box(x,S,M,R,0,M/2,0);else{let T=new Xn;T.moveTo(-S*.5,-R*.45),T.lineTo(S*.5,-R*.22),T.lineTo(S*.15,R*.5),T.lineTo(-S*.32,R*.21),T.closePath(),i.geo(x,new qi(T,{depth:M,bevelEnabled:!1}),0,0,0,-Math.PI/2,0,0)}}}))}if(o==="cabin"){let h=Dt(256,128,d=>{for(let f=0;f<1100;f++)d.fillStyle=r()<.85?"#241d18a0":"#bdb7aa99",d.fillRect((r()+r())*125,(r()+r())*61,r()*5,r()*4)}),u=$s(h,1.08,.46);u.rotation.x=-Math.PI/2,u.position.set((a[0]+a[1])/2,.004,a[3]+.29),i.root.add(u)}}var ht=i=>(i-470)/60,it=i=>(i-320)/60,Xt=1/60,$n=.14,Uy={apartment:{H:2.75,ext:"brick",out:"concrete",door:"white",rooms:[["Living room",40,40,560,600,"oak","sage"],["Kitchen",560,40,900,330,"tile","cream"],["Bathroom",560,330,900,600,"tileD","bath"]],rug:[126,114,241,196,"fabR"],city:1},motel:{H:2.6,ext:"rose",out:"gravel",door:"bluep",rooms:[["Room 14",40,40,640,600,"carpetR","rose"],["Vanity",640,300,900,600,"carpetR","rose"],["Bathroom",640,40,900,300,"tileD","bath"]],city:0},office:{H:2.85,ext:"concrete",out:"concrete",door:"grey",rooms:[["Open office",40,40,560,600,"carpetB","greyw"],["Break room",560,40,900,330,"tile","cream"],["Private office",560,330,900,600,"walnut","navy"]],city:1,ceil:"ceilT"},garage:{H:3,ext:"block",out:"asphalt",door:"green",rooms:[["Stairs",40,40,200,200,"concrete","block"],["Level P2",40,40,900,600,"concrete","block"]],city:1,ceil:"concrete"},townhouse:{H:2.75,ext:"brick",out:"grass",door:"walnut",rooms:[["Living room",40,40,520,600,"oak","blue"],["Kitchen",520,40,900,300,"tile","cream"],["Stair hall",520,300,900,600,"oak","cream"]],rug:[79,149,243,217,"fabT"],city:0},cabin:{H:2.7,ext:"logs",out:"deck",door:"pine",rooms:[["Main room",40,40,600,600,"pine","logs"],["Bedroom",600,40,900,320,"pine","logs"],["Mudroom",600,320,900,600,"deck","logs"]],rug:[110,255,304,204,"fabR"],city:0,ceil:"pine"}},$u=6,Wu=$u*.14,Fy={apartment:{shelf:[70,45,138,26,"n"],clock:[256,45,36,32,"n"],couch:[319,142,59,150,"e"],table:[245,166,44,102,"e"],desk:[404,45,110,43,"n"],phone:[260,381,26,40],counter:[575,45,185,41,"n"],sink:[760,45,126,41,"n"],tub:[565,432,50,128,"w"],bsink:[775,556,109,39,"s"]},motel:{bed:[498,340,137,108,"s"],night:[596,296,38,38,"e"],dresser:[45,308,36,172,"w"],desk:[289,45,142,40,"n"],suit:[178,538,62,41,"s"],body:[246,318,150,90],phone:[383,404,26,40],chair:[741,344,60,57,"n"],vanity:[712,554,156,41,"s"],shower:[815,211,80,84,"e"],sink:[682,45,111,40,"n"]},office:{conf:[214,117,186,74,"n"],cubes:[229,369,212,124,"n"],closet:[61,549,123,46,"s"],badge:[45,210,34,36,"w"],desk:[597,335,141,46,"n"],cab:[858,386,37,127,"e"],fridge:[586,45,58,52,"n"],bsink:[723,45,130,40,"n"]},garage:{car:[346,106,258,98,"n"],pillar:[670,204,38,38,"n"],pay:[229,45,52,40,"n"],jsink:[78,205,65,37,"n"],dump:[739,546,135,49,"s"],brief:[342,376,48,32,"n"]},townhouse:{sofa:[46,178,60,159,"w"],phone:[279,317,26,40],desk:[348,553,125,42,"s"],closet:[50,45,109,43,"n"],alarm:[180,45,42,35,"n"],table:[579,122,136,62,"n"],sink:[761,45,123,40,"n"],mirror:[525,309,33,80,"w"],landing:[787,305,108,90,"n"],stairs:[787,395,108,128,"n"]},cabin:{table:[103,151,128,62,"n"],sink:[101,45,116,40,"n"],stove:[315,60,80,74,"n"],wood:[448,45,139,36,"n"],bed:[757,160,138,102,"s"],desk:[605,62,42,110,"w"],gear:[696,325,134,38,"n"],hooks:[736,556,125,39,"s"],lock:[858,377,37,40,"e"]}},Oy={"garage.elev":"s","motel.lock":"s","office.stair":"e"},ky={n:0,s:Math.PI,w:Math.PI/2,e:-Math.PI/2};function By(i){let e={},t={},n=0,s=0;for(let r of i.matchAll(/([MHVL])\s*(-?\d+)(?:\s+(-?\d+))?/g)){let o=+r[2],a=+r[3];r[1]==="M"?(n=o,s=a):r[1]==="H"?((e[s]||=[]).push([Math.min(n,o),Math.max(n,o)]),n=o):r[1]==="V"&&((t[n]||=[]).push([Math.min(s,o),Math.max(s,o)]),s=o)}return{H:e,V:t}}function D0(i,e,t){let n=e.scene,s=Uy[n],r=e.sc,o=new vi,a=new Jc(o),l=T0(),c=s.H,h=[],u={},d=e.staging==="careful",f=new Xs(i);o.environment=f.fromScene(new ha,.04).texture,f.dispose(),o.environmentIntensity=.22;let g=(I,P)=>s.rooms.find(L=>I>L[1]&&I<L[3]&&P>L[2]&&P<L[4]),_=(I,P,L,G)=>h.push([ht(I),ht(P),it(L),it(G)].map((Y,me)=>Y+(me%2?1:-1)*(Math.abs(me<2?P-I:G-L)<1?$n/2:0))),{H:m,V:p}=By(r.walls),x=[...new Set(s.rooms.flatMap(I=>[I[1],I[3]]))],M=[...new Set(s.rooms.flatMap(I=>[I[2],I[4]]))];function S(I,P,L,G,Y,me){let ce=[L,...(I?x:M).filter(ge=>ge>L+2&&ge<G-2),G].sort((ge,De)=>ge-De);for(let ge=0;ge<ce.length-1;ge++){let De=ce[ge],we=ce[ge+1],rt=(De+we)/2,J=(we-De)*Xt+(ge===0||ce.length-2,0);for(let ae of[-1,1]){let Me=I?g(rt,P+ae*5):g(P+ae*5,rt),Se=Me?Me[6]:s.ext,Be=ae*$n/4;if(I?a.box(Se,J+$n*.9,me-Y,$n/2,ht(rt),(Y+me)/2,it(P)+Be):a.box(Se,$n/2,me-Y,J+$n*.9,ht(P)+Be,(Y+me)/2,it(rt)),Me&&Y===0&&n!=="garage"&&me>2){let Xe=n==="cabin"?"pine":"trim";I?a.box(Xe,J,.1,.016,ht(rt),.05,it(P)+ae*($n/2+.008)):a.box(Xe,.016,.1,J,ht(P)+ae*($n/2+.008),.05,it(rt))}}}}let R={};function T(I,P,L){L.sort((G,Y)=>G[0]-Y[0]),L.forEach(([G,Y])=>{S(I,P,G,Y,0,c),I?_(G,Y,P,P):_(P,P,G,Y)});for(let G=0;G<L.length-1;G++){let Y=L[G][1],me=L[G+1][0],ce=me-Y;if(ce<25||ce>145)continue;let ge=(Y+me)/2,De=r.objs.find(Be=>{let[Xe,ze,ke,ct]=Be.r;return I?ct<=16&&Math.abs(ze+ct/2-P)<12&&Xe<ge&&Xe+ke>ge:ke<=16&&Math.abs(Xe+ke/2-P)<14&&ze<ge&&ze+ct>ge}),we=ce*Xt,rt=De&&/indow/.test(De.name),J=De&&De.id==="glass",ae=De&&De.id==="patio",Me=rt?2.1:J||ae?2.3:2.12,Se=g(I?ge:P-6,I?P-6:ge)?-1:1;if(n==="garage"&&!De){S(I,P,Y,me,2.5,c),a.at(ht(P),0,it(ge),Math.PI/2,()=>{for(let Be=0;Be<4;Be++)a.box("steel",we,.1,.05,0,2.45-Be*.02,.1-Be*.03);a.box("yellow",we,.09,.1,0,2.38,.1)});continue}S(I,P,Y,me,Me,c),rt&&S(I,P,Y,me,0,.95),a.at(ht(I?ge:P),0,it(I?P:ge),I?Se<0?0:Math.PI:Se<0?Math.PI/2:-Math.PI/2,()=>{let Be=n==="office"||n==="garage"?"iron":n==="cabin"?"pine":"trim",Xe=rt?.95:0;for(let Vt of[-1,1])a.box(Be,.07,Me-Xe,$n+.06,Vt*(we/2-.02),(Me+Xe)/2,0);if(a.box(Be,we+.1,.08,$n+.06,0,Me+.02,0),rt&&a.box(Be,we+.16,.05,$n+.16,0,.95,-.03),!De)return;let ze=()=>I?_(Y,me,P,P):_(P,P,Y,me),ke=De.role==="stage"&&e.staging==="burglary",ct=we-.1,Tt=null,Gt=(Vt,un)=>{for(let xn=0;xn<Vt;xn++){let Nn=new Xn,A=.02+ve()*.06;Nn.moveTo(-A,0),Nn.lineTo(A*.8,A*.4*ve()),Nn.lineTo(A*(ve()-.3),A*1.5);let j=ve();a.geo("shard",new qi(Nn,{depth:.003,bevelEnabled:!1}),(ve()-.5)*ct*1.3,.012+ve()*.006,un+j*j*.9,-Math.PI/2+(ve()-.5)*.3,ve()*6,0)}},Bn=(Vt,un)=>{let xn=(Vt+un)/2,Nn=(un-Vt)/2;for(let A=0;A<18;A++){let j=A/18*6.283,oe=(A+1)/18*6.283,ie=(He,Je)=>{let We=Math.min(1/Math.abs(Math.cos(He)||1e-6),1/Math.abs(Math.sin(He)||1e-6))*Je;return[Math.cos(He)*We*ct/2,xn+Math.sin(He)*We*Nn]};if(ve()<.12)continue;let ne=new Xn;ne.moveTo(...ie(j,1)),ne.lineTo(...ie(oe,1)),ne.lineTo(...ie((j+oe)/2,.45+ve()*.4)),a.geo("shard",new qi(ne,{depth:.004,bevelEnabled:!1}))}};if(rt){ze();for(let Vt of[.97,1.53,2.08])a.box(Be,ct,.045,.05,0,Vt,0);a.box(Be,.035,1.1,.05,0,1.53,0),ke?(Bn(.99,2.06),Gt(34,.15)):a.box("glass",ct,1.1,.008,0,1.53,0);for(let Vt of[-1,1])for(let un=0;un<4;un++)a.cyl("linen",.035,.045,1.35,Vt*(we/2+.06+un*.055),1.5,-.15,0,0,8);a.cyl("brass",.012,.012,we+.7,0,2.2,-.15,0,Math.PI/2)}else if(J||ae){let Vt=ae?2:1;for(let un=0;un<Vt;un++){let xn=(un-(Vt-1)/2)*ct/Vt,Nn=ct/Vt,A=J?-1.35:0;a.at(J?-ct/2:xn,0,J?-.05:0,A,()=>{let j=J?Nn/2:0;a.at(j,0,0,0,()=>{for(let oe of[-1,1])a.box("iron",.05,2.25,.05,oe*(Nn/2-.025),1.13,0);for(let oe of[.05,2.22])a.box("iron",Nn,.08,.05,0,oe,0);a.box("steel",.03,.5,.1,Nn/2-.09,1.05,0),ke&&un===Vt-1||a.box("glass",Nn-.1,2.1,.008,0,1.13,0)})})}ke&&(Gt(46,J?.1:.2),ae&&a.at(ct/4,0,0,0,()=>{let un=ct;Bn.call(null,.1,2.18)})),J||ze()}else if(De.id==="elev"){ze();for(let Vt of[-1,1])a.box("steel",ct/2,2.1,.04,Vt*ct/4,1.05,0);a.box("dark",.008,2.1,.045,0,1.05,0),a.rbox("steel",.1,.2,.02,we/2+.2,1.15,-$n/2-.01,.01),Ri(a,Qc("9",128,64,"#ff8a5a"),.24,.12,0,2.3,-$n/2-.02,Math.PI,!0)}else{let Vt=De.role==="entry",un=["back","porch"].includes(De.id);a.at(-ct/2,0,Vt?.05:0,Vt?-1.75:0,()=>a.at(ct/2,0,0,0,()=>{I0(a,ct,Me-.02,s.door,un);for(let xn of[-1,1])a.sph("brass",.03,ct/2-.08,1,xn*.06),a.cyl("brass",.012,.012,.06,ct/2-.08,1,xn*.03,Math.PI/2);if(!Vt&&n!=="garage"&&(a.box("brass",.07,.07,.03,ct/2-.08,1.18,-.03),n==="apartment"))for(let xn=0;xn<7;xn++)a.tor("brass",.012,.003,ct/2-.04-xn*.02,1.42-Math.sin(xn/6*3.14)*.04,-.05,0,xn%2*1.57)})),Vt||ze(),Vt&&a.rbox("dark",ct+.1,.02,.6,0,.012,-.45,.008)}let fi=a.world(0,0,0),gh=I;u[De.id]={o:De,rect:gh?[fi.x-we/2,fi.x+we/2,fi.z-.1,fi.z+.1]:[fi.x-.1,fi.x+.1,fi.z-we/2,fi.z+we/2],h:rt?1.15:Me,y:rt?.95:0,uv:a.world(ct*.28,rt?1.5:1.02,-.1),uvq:new Jt().setFromRotationMatrix(a.m).multiply(new Jt().setFromAxisAngle(new U(0,1,0),Math.PI))}})}}for(let[I,P]of Object.entries(m))T(!0,+I,P);for(let[I,P]of Object.entries(p))T(!1,+I,P);let N=[];for(let I of s.rooms){let[,P,L,G,Y,me]=I;n==="garage"&&I[0]==="Stairs"||(a.box(me,(G-P)*Xt,.1,(Y-L)*Xt,ht((P+G)/2),-.05,it((L+Y)/2)),N.push(I))}if(a.box(s.ceil||"ceil",860*Xt+.4,.12,560*Xt+.4,ht(470),c+.06,it(320)),n==="cabin")for(let I=90;I<900;I+=130)a.box("walnut",.16,.2,560*Xt,ht(I),c-.1,it(320));if(n==="garage"){for(let I=120;I<900;I+=180)a.box("concrete",.4,.35,560*Xt,ht(I),c-.17,it(320));for(let I of[90,150])a.cyl("red",.05,.05,700*Xt,ht(550),c-.42,it(I),0,Math.PI/2);for(let I of[320,630])a.box("tape",.083,.005,2.77,ht(I),.004,it(155)),a.box("yellow",.16,.115,1.12,ht(I===320?335:615),.058,it(155));for(let I of[72,238])a.box("tape",5.2,.005,.082,ht(475),.004,it(I));for(let I=229;I<=768;I+=46)a.box("tape",.4,.004,.065,ht(I),.004,it(318))}if(s.rug){let[I,P,L,G,Y]=s.rug;Sy(o,ht(I+L/2),it(P+G/2),L*Xt,G*Xt),a.rbox(Y,L*Xt,.024,G*Xt,ht(I+L/2),.012,it(P+G/2),.01)}let y=(I,P,L,G)=>{let Y=[I+L/2,P+G/2],me={n:1e9,s:1e9,w:1e9,e:1e9};for(let[ce,ge]of Object.entries(m))for(let[De,we]of ge)if(Y[0]>De&&Y[0]<we){let rt=+ce<=P+4?["n",P-ce]:+ce>=P+G-4?["s",ce-P-G]:null;rt&&rt[1]<me[rt[0]]&&(me[rt[0]]=rt[1])}for(let[ce,ge]of Object.entries(p))for(let[De,we]of ge)if(Y[1]>De&&Y[1]<we){let rt=+ce<=I+4?["w",I-ce]:+ce>=I+L-4?["e",ce-I-L]:null;rt&&rt[1]<me[rt[0]]&&(me[rt[0]]=rt[1])}return me},w=[],V={C:e,scene:n,careful:d,rise:Wu,steps:$u},C=null,H=[],$;for(let I of r.objs){let P=n+"."+I.id;if(u[I.id]||I.id==="pwin")continue;let L=Fy[n]?.[I.id],[G,Y,me,ce]=L||I.r,ge=L?.[4]?L[4]+"-":Oy[P],De=y(G,Y,me,ce),we=Cy[P];if(I.role==="body"){C=[ht(G+me/2),it(Y+ce/2)],F(I,C);continue}if(I.role==="phone"){let ze=[ht(G+me/2),it(Y+ce/2)],ke=s.rug,ct=ke&&G+me/2>ke[0]&&G+me/2<ke[0]+ke[2]&&Y+ce/2>ke[1]&&Y+ce/2<ke[1]+ke[3]?.027:0,Tt=new at(new Yr(.078,.01,.16,2,.004),Zc("black"));Tt.position.set(ze[0],ct+.008,ze[1]),Tt.rotation.y=.5,Tt.castShadow=!0,o.add(Tt),H=[Tt];let Gt=new at(new Ht(.07,.148),new sn({map:Js(["7:52","3 missed"],128,256,"#123247","#dff1ff","600 34px Barlow")}));Gt.position.set(ze[0],ct+.0145,ze[1]),Gt.rotation.set(-Math.PI/2,0,.5),o.add(Gt),H.push(Gt),u[I.id]={o:I,rect:[ze[0]-.12,ze[0]+.12,ze[1]-.14,ze[1]+.14],h:.12,y:0,uv:new U(ze[0],ct+.02,ze[1]),s:.14};continue}if(I.role==="outside"){q(I,[ht(G),ht(G+me),it(Y),it(Y+ce)]);continue}if(!we){console.warn("no model",P);continue}let rt=ge?.endsWith("-");ge=ge?.[0];let J=me/ce;if(!ge){let ze=Object.entries(De).filter(([ke])=>J>1.3?"ns".includes(ke):J<.77?"we".includes(ke):!0).sort((ke,ct)=>ke[1]-ct[1])[0];ge=ze[1]<1e8?ze[0]:"n"}if(!rt&&De[ge]<=45){let ze=De[ge]-5;ge==="n"&&(Y-=ze),ge==="s"&&(Y+=ze),ge==="w"&&(G-=ze),ge==="e"&&(G+=ze)}let ae=ge==="w"||ge==="e",Me=(ae?ce:me)*Xt,Se=(ae?me:ce)*Xt,Be=ht(G+me/2),Xe=it(Y+ce/2);a.at(Be,0,Xe,ky[ge],()=>{let ze=we(a,Me,Se,V)||{},ke=ze.uv||[0,(ze.h||1)+.01,0];u[I.id]={o:I,rect:[ht(G),ht(G+me),it(Y),it(Y+ce)],h:ze.h||1,y:ze.y||0,uv:a.world(ke[0],ke[1],ke[2]),upright:!!ke[3],uvq:new Jt().setFromRotationMatrix(a.m)}}),B(I)||ga(o,Be,Xe,me*Xt,ce*Xt,n==="motel"||n==="office"?.012:.03)}function B(I){return I.role==="timer"&&I.id!=="pay"||I.id==="cam"||I.id==="mirror"||I.id==="hooks"}if(n==="garage"){let I=u.car.rect;if(u.pwin={o:r.objs.find(P=>P.id==="pwin"),rect:[I[0]+1.6,I[0]+2.9,I[2]-.1,I[2]+.15],h:.5,y:.9,uv:new U(I[0]+2.2,1,I[2]-.02),uvq:new Jt().setFromAxisAngle(new U(0,1,0),Math.PI),upright:!0},e.staging==="burglary")for(let P=0;P<40;P++)a.box("shard",.02+ve()*.03,.01,.02+ve()*.02,I[0]+1.5+ve()*1.3,.008,I[2]-.1-ve()*ve()*.8,ve()*3)}function F(I,[P,L]){let G=Zr({coat:["#5b6b7c","#8a3f38","#54655a","#6b5a72"][e.seed%4],skin:["#d9bb9c","#b98a66","#7d5036","#e3c7af"][(e.seed>>2)%4],hair:["#2b1d14","#6b4a2b","#8a8a86","#a5762f"][(e.seed>>3)%4],pose:"lie",long:e.seed%2===1}),Y=new Mt().makeBasis(new U(0,0,-1),new U(-1,0,0),new U(0,1,0));$=G.g,G.g.quaternion.setFromRotationMatrix(Y),G.g.position.set(P,.15,L),o.add(G.g);let me=[[-.96,-.15],[-.92,.15],[-.59,.21],[-.46,.52],[-.04,.8],[.12,.61],[-.23,.39],[-.18,.28],[.56,.32],[.95,.31],[.95,.06],[.38,.016],[.95,-.12],[.98,-.4],[.42,-.39],[.04,-.27],[-.16,-.32],[.23,-.55],[.09,-.73],[-.51,-.35],[-.68,-.2]];me.forEach((ge,De)=>{let we=me[(De+1)%me.length],rt=Math.hypot(we[0]-ge[0],we[1]-ge[1]);a.box("tape",rt+.015,.003,.023,P+(ge[0]+we[0])/2,.03,L+(ge[1]+we[1])/2,-Math.atan2(we[1]-ge[1],we[0]-ge[0]))}),G.g.updateMatrixWorld(!0);for(let ge of[G.head,...G.arms,...G.arms.map(De=>De.fore),...G.legs,...G.legs.map(De=>De.shin)])for(let De of ge===G.head?[0]:[-.08,-.24,-.33]){let we=ge.localToWorld(new U(0,De,0));we.y<.2&&ga(o,we.x,we.z,.29,.23,.033)}ga(o,P,L,1.7,.7,.034);let ce=e.weapon.kind;if(Ly(o,e,P,L,s.rug),ce==="lig"&&a.at(P-.55,.1,L,0,()=>a.tor("iron",.066,.004,-.02,.05,0,0,Math.PI/2)),e.staging==="suicide"){a.at(P-.1,.03,L+.72,.4,()=>S0(a,ce,e.weapon.name)),a.box("paper",.21,.003,.297,P+.5,.034,L+.62,.3);for(let ge=0;ge<4;ge++)a.box("dark",.15,.001,.008,P+.5,.037,L+.54+ge*.04,.3)}u[I.id]={o:I,rect:[P-1,P+.95,L-.4,L+.5],h:.5,y:0,uv:new U(P-.15,.31,L-.05),s:.3}}function q(I,P){let L=(P[0]+P[1])/2,G=(P[2]+P[3])/2,Y=r.outsideKind==="tire",me=new At;o.add(me);let ce=Dt(256,256,De=>{let we=De.createRadialGradient(128,128,20,128,128,126);we.addColorStop(0,Y&&n==="garage"?"rgba(22,24,27,.9)":"rgba(74,56,38,.95)"),we.addColorStop(.7,Y&&n==="garage"?"rgba(30,34,38,.6)":"rgba(84,66,46,.7)"),we.addColorStop(1,"rgba(80,62,44,0)"),De.fillStyle=we,De.fillRect(0,0,256,256)}),ge=$s(ce,P[1]-P[0]+.5,P[3]-P[2]+.4,{roughness:.35});if(ge.rotation.x=-Math.PI/2,ge.position.set(L,.004,G),ge.renderOrder=1,o.add(ge),Y)for(let De of[-.32,.32]){let we=$s(l.tire,.24,P[3]-P[2]+1);we.rotation.set(-Math.PI/2,0,.04),we.position.set(L+De,.012,G),we.renderOrder=2,me.add(we),w.push(we.material)}else for(let De=0;De<2;De++){let we=$s(l.shoe,.13,.31);we.rotation.set(-Math.PI/2,0,-1.7+De*.15),we.position.set(L-.22+De*.5,.012,G+(De?.16:-.12)),we.renderOrder=2,me.add(we),w.push(we.material)}u[I.id]={o:I,rect:[L-.4,L+.4,G-.45,G+.45],h:.16,y:0,uv:new U(L,.02,G),g:me}}let k=ht(900),D=ht(1040),z=it(60),le=it(n==="motel"?700:600),be={cabin:"grass",townhouse:"grass"}[n]||(n==="motel"?"gravel":"asphalt");if(a.box(be,70,.1,60,6,-.09,0),a.box(s.out,D-k+(n==="garage"?9:0),.06,le-z+.2,(k+D)/2+(n==="garage"?4.5:0),-.032,(z+le)/2),n==="motel"){a.box("concrete",950*Xt,.1,90*Xt,ht(470),-.04,it(645));for(let I=60;I<1e3;I+=155)a.box("trim",.1,2.6,.1,ht(I),1.3,it(692));a.box("rose",970*Xt,.12,105*Xt,ht(480),2.66,it(650)),a.sph("lampOn",.09,ht(500),2.2,it(608)),Ri(a,Js(["14"],128,128,"#14344a","#f5c518",'700 90px "Barlow Condensed"'),.22,.22,ht(500),1.7,it(600)+.08)}let _e=(I,P,L,G,Y,me=1)=>{let ce=Math.hypot(L-P,Y-G),ge=-Math.atan2(Y-G,L-P),De=Math.max(2,Math.round(ce/1.4));a.at((P+L)/2,0,(G+Y)/2,ge,()=>{for(let we=0;we<=De;we++)a.box(I,.08,me,.08,-ce/2+we*ce/De,me/2,0);for(let we of[me*.45,me*.9])a.box(I,ce,.06,.04,0,we,0)})},fe=(I,P,L,G,Y,me)=>{let ce=Math.hypot(L-P,Y-G);a.box(I,ce,me,.16,(P+L)/2,me/2,(G+Y)/2,-Math.atan2(Y-G,L-P))};if(n==="apartment"&&(fe("brick",D,D,z,le,2.6),fe("brick",k,D,z,z,2.6),fe("brick",k,D,le,le,2.6),a.rbox("green",.6,1,.55,D-.45,.52,le-.6,.06),a.rbox("grey",.6,.9,.55,D-.45,.47,le-1.25,.06),a.solid(D-.45,le-.9,.65,1.3),a.box("lampOn",.12,.2,.12,k+.14,2.2,it(275))),n==="office"){fe("concrete",D,D,z,le,3.2),fe("concrete",k,D,z,z,3.2),fe("concrete",k,D,le,le,3.2);for(let I=0;I<9;I++)a.box(I%2?"black":"yellow",.06,.16,.5,D-.11,.5,it(270)+I*.5-.3);for(let[I,P]of[[.4,0],[.4,.62],[.95,.02]])a.rbox("fabT",.52,.5,.52,D-I,.27+0,le-.5-P,.02,.1);a.solid(D-.6,le-.75,1.1,1.15),a.box("lampOn",.12,.2,.3,k+.14,2.3,it(230))}if(n==="garage"&&(fe("block",k,k+9,z,z,3),fe("block",k,k+9,le,le,3),a.box("concrete",9,.3,le-z,k+4.5,3.15,(z+le)/2),a.box("yellow",.07,.9,.07,D,.45,it(260)),a.box("yellow",.07,.9,.07,D,.45,it(540)),a.box("red",.06,.07,280*Xt,D,.85,it(400))),n==="townhouse"){for(let[I,P,L,G]of[[D+.2,D+.2,z,le],[k,D,z-.1,z-.1],[k,D,le,le]]){let Y=Math.hypot(P-I,G-L);for(let me=0;me<Y/.45;me++){let ce=(me+.5)/(Y/.45),ge=new Wo(.42,1);I===P&&Math.abs(L+(G-L)*ce-it(160))<1.68||(ge.scale(1,1.25,1),a.geo("pineleaf",ge,I+(P-I)*ce,.48+ve()*.1,L+(G-L)*ce,0,ve()*6))}}a.box("concrete",390*Xt,.03,150*Xt,ht(1095),0,it(160)),a.at(ht(1150),.022,it(160),0,()=>Yc(a,4.2,"#8d3f38",!1))}if(n==="motel"){_e("trim",D,D,z,le,.9),_e("trim",k,D,z,z,.9),_e("trim",ht(40),D,le+.05,le+.05,.9),a.at(ht(1185),0,it(310),0,()=>Yc(a,4.3,"#9aa3a8",!1)),a.at(ht(1185),0,it(480),0,()=>Yc(a,4.4,"#4a5f4c",!1)),a.box("iron",.2,5,.2,ht(1090),2.5,it(740));let I=Ri(a,Js(["SUNSET","MOTOR INN"],512,256,"#14344a","#f5c518",'700 100px "Barlow Condensed"'),2.8,1.4,ht(1090),5,it(740)-.13,Math.PI,!0);I.material.side=Bt}n==="cabin"&&(_e("pine",D,D,z,le,.95),_e("pine",k,D,z,z,.95),_e("pine",k,D,le,le,.95),a.box("deck",1.3,.08,9,D+3,.02,2));let $e=(I,P,L)=>{a.cyl("bark",.1*L,.16*L,1.6*L,I,.8*L,P,0,0,7);for(let G=0;G<4;G++)a.geo("pineleaf",new No((1.35-G*.28)*L,1.7*L,9),I,(1.7+G*.95)*L,P,0,ve()*6)};if(n==="cabin"||n==="townhouse"||n==="motel")for(let I=0;I<44;I++){let P=I/44*6.283,L=15+ve()*10,G=Math.cos(P)*L*1.15+1,Y=Math.sin(P)*L;n==="cabin"&&G>9||n==="motel"&&G>6&&Math.abs(Y)<12||$e(G,Y,.9+ve()*.9)}if(n==="cabin"){let I=new at(new Ht(60,70),new wt({color:3362910,roughness:.12,metalness:.55}));I.rotation.x=-Math.PI/2,I.position.set(D+31,-.03,0),o.add(I);for(let P=0;P<18;P++)$e(D+38+ve()*8,-34+P*4,1.5+ve())}if(s.city){let I=Dt(256,512,L=>{L.fillStyle="#454d56",L.fillRect(0,0,256,512);for(let G=12;G<512;G+=32)for(let Y=12;Y<256;Y+=32)L.fillStyle=ve()>.82?"#e8cf94":`hsl(207 18% ${30+ve()*16}%)`,L.fillRect(Y,G,19,21)}),P=new wt({map:I,roughness:.8});for(let L=0;L<22;L++){let G=L/22*6.283,Y=21+ve()*8,me=7+ve()*16,ce=new at(new rn(5+ve()*4,me,5+ve()*4),P);ce.position.set(Math.cos(G)*Y*1.1,me/2-(n==="office"?5:.1),Math.sin(G)*Y),o.add(ce)}}Iy(a,n,ht,it);let nt=[],re=(I,P,L,G,Y,me=9,ce=!1)=>{let ge=new Qn(I,P,me,1.55);return ge.position.set(L,G,Y),ce&&(ge.castShadow=!0,ge.shadow.mapSize.set(1024,1024),ge.shadow.radius=2.25,ge.shadow.bias=-.003,ge.shadow.normalBias=.03,ge.shadow.camera.near=.2),o.add(ge),nt.push({l:ge,i:P}),ge},Te=[],Ee=[],he={office:15397887,garage:15003878}[n]||16765857;for(let[I,P,L,G,Y]of s.rooms){let me=(G-P)*(Y-L)>2e5;(me?[[P+(G-P)*(n==="garage"?.4:.28),(L+Y)/2-40],[P+(G-P)*.8,(L+Y)/2+60]]:[[(P+G)/2,(L+Y)/2]]).forEach(([ce,ge],De)=>{let we=n==="office"||n==="garage";we?(a.box("panelOn",n==="garage"?.14:1.15,.05,1.2,ht(ce),c-(n==="garage"?.42:.02),it(ge)),n==="garage"&&a.box("grey",.24,.06,1.3,ht(ce),c-.37,it(ge))):(a.cyl("brass",.16,.16,.03,ht(ce),c-.015,it(ge)),a.sph("lampOn",.14,ht(ce),c-.07,it(ge),.55)),Ee.push(v0(o,ht(ce),c-(n==="garage"?.47:.19),it(ge),we?12049919:16763778,1.7)),Te.push(re(he,I==="Stairs"?3:me?5.7:4.95,ht(ce),c-.5,it(ge),9,me&&De===0))})}{let I=null;for(let P=0;P<16;P++){let L=C[0]+Math.cos(P/16*6.283)*1.55,G=C[1]+Math.sin(P/16*6.283)*1.3,Y=!a.block.concat(h).some(ce=>L>ce[0]-.35&&L<ce[1]+.35&&G>ce[2]-.35&&G<ce[3]+.35)&&!Object.values(u).some(ce=>ce.o.role!=="body"&&Zu(ce.rect,L,G)<.3),me=!h.some(ce=>{for(let ge=.1;ge<1;ge+=.1){let De=L+(C[0]-L)*ge,we=G+(C[1]-G)*ge;if(De>ce[0]&&De<ce[1]&&we>ce[2]&&we<ce[3])return!0}return!1});if(Y&&me){let ce=Math.abs(G-C[1])+(G<C[1]?.5:0);(!I||ce>I[2])&&(I=[L,G,ce])}}if(I){let[P,L]=I,G=Math.atan2(C[0]-P,C[1]-L);a.at(P,0,L,G,()=>{by(a,o,s.rug),a.cyl("yellow",.024,.024,.46,0,.87,0),a.cyl("black",.032,.032,.052,0,1.1,0),a.cyl("steel",.015,.015,.48,0,1.33,0),a.rbox("yellow",.3,.22,.07,0,1.62,.02,.02,0,.5),a.rbox("panelOn",.26,.18,.02,0,1.6,.065,.008,0,.5),a.solid(0,0,.3,.3)}),Ee.push(v0(o,P+Math.sin(G)*.13,1.6,L+Math.cos(G)*.13,14150399,.85));let Y=new gs(15070207,16,6,.75,.7,1.4);Y.position.set(P,1.6,L),Y.target.position.set(C[0],0,C[1]),Y.castShadow=!0,Y.shadow.mapSize.set(1024,1024),Y.shadow.bias=-.001,Y.shadow.camera.near=.3,o.add(Y,Y.target),Y.shadow.radius=2,nt.push({l:Y,i:12})}}if(u[r.objs.find(I=>I.role==="entry").id]?.rect){let I=Dt(1024,64,G=>{G.fillStyle="#f5c518",G.fillRect(0,0,1024,64),G.fillStyle="#141414",G.font='700 44px "Barlow Condensed"',G.textBaseline="middle";for(let Y=0;Y<2;Y++)G.fillText("CRIME SCENE   DO NOT CROSS",26+Y*512,35,470)}),P=le-.25,L=new at(new Ht(D-k,.09),new wt({map:I,side:Bt,roughness:.5}));L.position.set((k+D)/2,.95,n==="motel"?z+.3:P),o.add(L)}let ye=u[r.objs.find(I=>I.role==="struggle").id],Ae=e.weapon.kind,Ze=null;if(Ny(a,e,ye,C,s.rug),ye&&(Ae==="blunt"||Ae==="knife")){let I=$s(l.spat,.55,.55,{roughness:.35});I.position.copy(ye.uv),ye.upright?(I.quaternion.copy(ye.uvq),I.translateZ(.012)):(I.rotation.x=-Math.PI/2,I.position.y+=.012),I.renderOrder=3,o.add(I)}ye&&Ae==="gun"&&(Ze=$s(l.hole,.1,.1),Ze.position.copy(ye.uv),ye.upright?(Ze.quaternion.copy(ye.uvq),Ze.translateX(-.3),Ze.translateY(.15),Ze.translateZ(.012)):(Ze.rotation.x=-Math.PI/2,Ze.position.y+=.012),Ze.renderOrder=3,o.add(Ze)),E0(o,h,a.block),a.finish();let xe=[[ht(40),ht(900)+.01,it(40),it(600)],[k-.01,D,z,le]];n==="motel"&&xe.push([ht(40),D,it(600)-.01,le]);let Q=new vy(h,a.block,xe);if(n==="townhouse"){let I=u.stairs.rect,P=u.landing.rect,L=(I[0]+I[1])/2;Q.height=(G,Y)=>G<I[0]||G>I[1]||Y<P[2]?0:Wu*Math.min(1,Math.max(0,(I[3]-Y)/(I[3]-I[2]-Wu/$u))),u.landing.walk=[L,P[3]-.28],u.stairs.walk=[L,I[2]+.34],u.stairs.exit=[L,I[3]+.41]}let ue=u[r.objs.find(I=>I.role==="entry").id].rect,de=n==="motel"?[(ue[0]+ue[1])/2,ue[2]-.8]:n==="garage"?[ue[1]+.9,(ue[2]+ue[3])/2+.1]:[ue[0]-.7,(ue[2]+ue[3])/2],Ce=Q.xy(Q.cell(...de)),b=[...Ce],Z=0;{let{D:I}=Q.flood(...Ce),P=Object.entries(u).filter(([,G])=>G.rect).map(([,G])=>[(G.rect[0]+G.rect[1])/2,(G.rect[2]+G.rect[3])/2,G.o.role==="outside"?0:1]),L=-1e9;for(let G=0;G<I.length;G+=3){if(I[G]>1e8)continue;let[Y,me]=Q.xy(G),ce=Math.hypot(C[0]-Y,C[1]-me);if(Q.height?.(Y,me)>0||ce<1.9||ce>6.5||!Q.free(Y,me,ce<2.6?.3:.45)||!Q.see(Y,me,...C,.3))continue;let ge=Math.atan2(-(C[0]-Y),-(C[1]-me));for(let De of[-.35,0,.35]){let we=ge+De,rt=-Math.abs(ce-4.2)*.5-Math.abs(De)-I[G]*.004;for(let[J,ae,Me]of P){let Se=Math.atan2(-(J-Y),-(ae-me))-we,Be=Math.hypot(J-Y,ae-me);Math.abs(Math.atan2(Math.sin(Se),Math.cos(Se)))<.55&&Be>1&&Q.see(Y,me,J,ae,.4)&&(rt+=Me)}for(let J of a.block){let ae=(J[0]+J[1])/2-Y,Me=(J[2]+J[3])/2-me,Se=Math.atan2(-ae,-Me)-we;Math.hypot(ae,Me)<1.5&&Math.abs(Math.atan2(Math.sin(Se),Math.cos(Se)))<.9&&(rt-=1)}rt>L&&(L=rt,b[0]=Y,b[1]=me,Z=we)}}L<-1e8&&(Z=Math.atan2(-(C[0]-b[0]),-(C[1]-b[1])))}let W=new sn({visible:!1}),ee=Object.entries(u).map(([I,P])=>{P.id=I,P.name=P.o.name;let L=P.rect[1]-P.rect[0],G=P.rect[3]-P.rect[2];P.mesh=new at(new rn(Math.max(L,.3),P.h,Math.max(G,.3)),W),P.x=(P.rect[0]+P.rect[1])/2,P.z=(P.rect[2]+P.rect[3])/2,P.cy=P.y+P.h/2,P.mesh.position.set(P.x,P.cy,P.z),P.mesh.userData.pick=P,o.add(P.mesh);let Y=new Gi(new Mi({map:l.q,depthTest:!0,transparent:!0,fog:!1}));return Y.scale.setScalar(.22),Y.position.set(P.x,Math.min(c-.25,P.y+P.h+.28),P.z),(P.o.r[2]<=16||P.o.r[3]<=16)&&(Y.position.y=Math.max(1.3,P.y+P.h*.6),Y.position.x+=P.x>6.9?-.35:0,Y.position.z+=P.z>4.4?-.3:P.z<-4.4?.3:0),Y.visible=!1,o.add(Y),P.cue=Y,P.cy0=Y.position.y,P}),te=Dt(192,192,I=>{I.translate(96,96),I.lineCap="round";for(let P=0;P<4;P++)I.rotate(Math.PI/2),I.beginPath(),I.moveTo(40,82),I.lineTo(61,82),I.quadraticCurveTo(82,82,82,61),I.lineTo(82,40),I.strokeStyle="#0a131c",I.lineWidth=15,I.stroke(),I.lineWidth=9,I.strokeStyle="#ffcf4b",I.stroke()}),E=new Gi(new Mi({map:te,depthWrite:!1,depthTest:!1,transparent:!0}));E.visible=!1,E.renderOrder=14,o.add(E);let v=new at(new Dn(70,24,16),new Sn({side:on,depthWrite:!1,fog:!1,uniforms:{k:{value:0}},vertexShader:"varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float k;void main(){float h=clamp(p.y*1.6+.12,0.,1.);vec3 d=mix(vec3(.62,.67,.70),vec3(.30,.40,.50),h);vec3 r=mix(vec3(.27,.31,.35),vec3(.13,.17,.21),h);gl_FragColor=vec4(mix(d,r,k),1.);
#include <colorspace_fragment>
}`}));o.add(v),o.fog=new To(10792370,14,62);let O=new ms(11390195,7824723,.85),K=new zr(16773336,2.1);K.position.set(13,9,5),K.castShadow=!0,K.shadow.mapSize.set(2048,2048),Object.assign(K.shadow.camera,{left:-11,right:11,top:9,bottom:-9,near:1,far:34}),K.shadow.radius=2.4,K.shadow.bias=-8e-4,K.shadow.normalBias=.03,o.add(O,K);let pe=1500,se=new Float32Array(pe*6),Oe=[];for(let I=0;I<pe;I++){let P,L;do P=-14+ve()*34,L=-12+ve()*24;while(P>ht(30)&&P<ht(n==="garage"?1600:910)&&L>it(30)&&L<it(n==="motel"?700:610));Oe.push([P,ve()*8,L,7+ve()*3])}let Pe=new Pt;Pe.setAttribute("position",new nn(se,3));let Ge=new Lr(Pe,new Wi({color:12900066,transparent:!0,opacity:.42,fog:!1}));Ge.frustumCulled=!1,Ge.visible=!1,o.add(Ge);let Ke=new Qn(8015359,0,6,1.2);o.add(Ke);let Ie=0,Le=0,je=null,Qe=[],Ve=[];function gt(I,P){let L=yy(P),G=I.stand?{pts:[I.stand]}:Q.path(b[0],b[1],I.rect),Y=I.x,me=I.z;if(G){let ce=G.pts.at(-1),ge=Math.max(I.rect[0],Math.min(I.rect[1],ce[0])),De=Math.max(I.rect[2],Math.min(I.rect[3],ce[1])),we=Math.hypot(ce[0]-ge,ce[1]-De)||1;Y=ge+(ce[0]-ge)/we*.16+(ce[1]-De)/we*.22,me=De+(ce[1]-De)/we*.16-(ce[0]-ge)/we*.22,L.rotation.y=Math.atan2(ce[0]-Y,ce[1]-me),I.stand=ce}return L.position.set(Y,1,me),o.add(L),Ve.push({t:0,up(ce,ge){ge.t+=ce;let De=Math.min(1,ge.t/.45),we=Math.abs(Math.cos(De*3.14*1.5))*(1-De)*.6;if(L.position.y=.015+we,De>=1)return i.shadowMap.needsUpdate=!0,!0}}),L}let X=0,Fe;function Ne(){let I=u[r.objs.find(De=>De.role==="weaponHide").id],P=new At,L=new Jc(P);S0(L,Ae,e.weapon.name),L.finish();let G=(I.stand||Q.path(b[0],b[1],I.rect)?.pts.at(-1))??[I.x,I.z+1],Y=Math.max(I.rect[0],Math.min(I.rect[1],G[0])),me=Math.max(I.rect[2],Math.min(I.rect[3],G[1])),ce=Math.hypot(G[0]-Y,G[1]-me)||1;P.position.set(Y+(G[0]-Y)/ce*.3,.02,me+(G[1]-me)/ce*.3),P.rotation.y=.5;let ge=new at(new Ht(.62,.34),Zc("paper"));ge.rotation.x=-Math.PI/2,ge.position.y=.002,ge.receiveShadow=!0,P.add(ge),o.add(P),je=P,i.shadowMap.needsUpdate=!0}return Fe={kind:"scene",scene:o,nav:Q,picks:ee,victim:$,phone:H,door:Ce,lifted:s.rug,sky:v,sun:K,hemi:O,rain:Ge,lamps:nt,halos:Ee,get weapon(){return je},get busy(){return Ve.length>0},spawn:{x:b[0],z:b[1],yaw:Z},H:c,lightL:Ke,floorHard:!/carpet/.test(s.rooms[0][5]),room:(I,P)=>{let L=g(I*60+470,P*60+320);return L?L[0]:"Outside"},outline(I){E.visible=!!I,I&&(E.position.copy(I.mesh.position),E.scale.setScalar(.24))},sync(I,P){for(let L of ee)L.want=I.phase==="scene"&&P(L.o)&&!I.used[L.id+"examine"];for(;X<I.tents.length;){let L=u[I.tents[X++]];L&&(L.tent=gt(L,X))}!je&&I.clues.has("weapon")&&e.staging!=="suicide"&&Ne(),Le=I.t>=e.rain?1:I.t>e.rain-45?.55:0},act(I,P,L,G){let Y=u[I];if(P==="uv"){let me=_y(Y.o.role==="contact"&&!d||Y.o.role==="entry"?l.hand:l.wipe,Y.s||.42,Y.s||.42);me.position.copy(Y.uv),Y.upright||Y.uvq&&!("upright"in Y)?(me.quaternion.copy(Y.uvq),me.translateZ(.02)):(me.rotation.x=-Math.PI/2,me.position.y+=.02),me.renderOrder=5,o.add(me),Qe.push(me)}if(P==="prints"){let me=[];for(let ce=0;ce<14;ce++){let ge=new Gi(new Mi({map:l.puff,color:2896182,transparent:!0,opacity:.5,depthWrite:!1}));ge.position.copy(Y.uv).add(new U((ve()-.5)*.3,.05+ve()*.1,(ve()-.5)*.3)),ge.scale.setScalar(.06),ge.v=new U((ve()-.5)*.3,.12+ve()*.2,(ve()-.5)*.3),o.add(ge),me.push(ge)}Ve.push({t:0,up(ce,ge){ge.t+=ce;for(let De of me)De.position.addScaledVector(De.v,ce),De.scale.addScalar(ce*.22),De.material.opacity=Math.max(0,.5-ge.t*.4);if(ge.t>1.3)return me.forEach(De=>{o.remove(De),De.material.dispose()}),!0}})}},get uv(){return Ie},objs:u,update(I,P,L,G,Y){for(let we of ee){let rt=we.want&&G!==we;we.cue.visible=!!rt,rt&&(we.cue.position.y=we.cy0+Math.sin(I*2.2+we.x)*.03)}E.material.opacity=.55+Math.sin(I*5)*.25;let me=v.material.uniforms.k;me.value+=(Le-me.value)*Math.min(1,P*.8);let ce=me.value,ge=Y,De=1-ge*.9;K.intensity=(2.1-ce*1.65)*De,O.intensity=(.66-ce*.21)*De;for(let we of Ee)we.material.opacity=De;o.environmentIntensity=(.22-ce*.06)*De;for(let we of nt)we.l.intensity=we.i*De*(1+ce*.12);if(Ke.intensity=ge*11,ge&&Ke.position.copy(L.position),Qe.forEach(we=>we.material.opacity=.12+ge*.88),o.fog.color.setRGB(.36-ce*.2,.41-ce*.21,.45-ce*.2),Ge.visible=Le===1,Ge.visible){for(let we=0;we<pe;we++){let rt=Oe[we];rt[1]-=rt[3]*P,rt[1]<0&&(rt[1]+=8);let J=we*6;se[J]=rt[0],se[J+1]=rt[1],se[J+2]=rt[2],se[J+3]=rt[0]+.02,se[J+4]=rt[1]+.28,se[J+5]=rt[2]}Pe.attributes.position.needsUpdate=!0}for(let we of w)we.opacity=Math.max(0,we.opacity+((Le===1?0:1)-we.opacity)*Math.min(1,P*.5));for(let we=Ve.length-1;we>=0;we--)Ve[we].up(P,Ve[we])&&Ve.splice(we,1)}}}var w0=new Set(["Lena","Ruth","Dana","Priya","Celeste","Nora","Ingrid","Joelle","Mae","Sloane","Beatriz"]),L0=(i,e,t)=>{let n=i.sus[e];return{...t,skin:t.skin==="#f1d5bd"?"#e4bd9f":t.skin,age:n.age,identity:i.seed*13+37*e>>>0,hair:n.age>56?"#9a9a96":t.hair,long:w0.has(n.first),bald:!w0.has(n.first)&&(i.seed+e*7)%6===0,glasses:(i.seed+e*5)%4===0,shirt:["#e7e2d6","#9fb2c4","#3a3f46","#c9a9a0"][(i.seed+e)%4]}},zy=(i,e,t)=>{let n=new Xs(i);e.environment=n.fromScene(new ha,.04).texture,n.dispose(),e.environmentIntensity=t};function N0(i,e){let t=new In(192,192,{samples:4,colorSpace:en}),n=new tn(24,1,.1,10),s=[];return n.position.set(.06,.72,1.28),n.lookAt(0,.68,0),e.forEach((r,o)=>{let a=new vi;a.background=new pt(12175056);let l=Zr(r);Dy(l,[14,4,22,40][o],.5,o),l.g.rotation.y=-.16,a.add(l.g,new ms(16777215,7831432,2));let c=new zr(16773856,2.6);c.position.set(1.5,2,2.5),a.add(c),i.setRenderTarget(t),i.render(a,n);let h=new Uint8Array(36864*4);i.readRenderTargetPixels(t,0,0,192,192,h);let u=document.createElement("canvas");u.width=u.height=192;let d=u.getContext("2d"),f=d.createImageData(192,192),g=_=>_;for(let _=0;_<192;_++)for(let m=0;m<192;m++){let p=(_*192+m)*4,x=((191-_)*192+m)*4;for(let M=0;M<3;M++)f.data[p+M]=g(h[x+M]);f.data[p+3]=255}d.putImageData(f,0,0),s.push(u),ya(a)}),i.setRenderTarget(null),t.dispose(),s}var ya=i=>i.traverse(e=>{e.userData?.localMap&&e.material.map.dispose(),e.geometry&&!e.isSprite&&e.geometry.dispose(),e.shadow&&e.shadow.dispose()});function U0(i,e,t,n){let s=e.c,r=new At,o=new Jc(r),a=3,l=T0(),c=-7,h=7,u=-5,d=5,f=[];zy(i,n,.22),n.background=new pt(858919),n.add(r);let g=(D,z,le,be,_e,fe=0,$e=a,nt=!0)=>{o.box(D,le-z,$e-fe,_e-be,(z+le)/2,(fe+$e)/2,(be+_e)/2),nt&&f.push([z,le,be,_e])};o.box("carpetB",14,.1,10,0,-.05,0),o.box("ceilT",14.4,.1,10.4,0,a+.05,0),o.box("tile",3.5,.02,5.4,-5.25,.005,-1.7),g("navy",c,h,u-.15,u),g("greyw",c-.15,c,u,d),g("greyw",h,h+.15,u,d),g("greyw",c,h,d,d+.15,0,.95),g("greyw",c,h,d,d+.15,2.35,a,!1);for(let D=0;D<7;D++)o.box("greyw",.22,1.4,.15,c+.1+D*2.3,1.65,d+.075);o.box("glass",14,1.4,.02,0,1.65,d+.08);let _=new sn({map:Dt(1024,256,D=>{D.fillStyle="#fff",D.fillRect(0,0,1024,256);let z=0;for(;z<1024;){let le=34+ve()*60,be=70+ve()*130;D.fillStyle=`hsl(210 14% ${32+ve()*16}%)`,D.fillRect(z,256-be,le,be),D.fillStyle="#ffe2a0";for(let _e=262-be;_e<250;_e+=12)for(let fe=z+5;fe<z+le-6;fe+=11)ve()>.72&&D.fillRect(fe,_e,5,6);z+=le}})}),m=new at(new Ht(26,6.4),_);m.position.set(0,2.4,d+3.4),m.rotation.y=Math.PI,r.add(m);let p=3.2,x=.4;g("greyw",p-.08,p,x,d,0,.95),g("greyw",p-.08,p,x,d,2.3,a,!1),o.box("glass",.03,1.35,d-x,p-.04,1.62,(x+d)/2);for(let D of[x+.03,2.7,d-.03])o.box("dark",.1,1.4,.06,p-.04,1.62,D);g("greyw",p,5.2,x-.08,x),g("greyw",6.2,h,x-.08,x),g("greyw",5.2,6.2,x-.08,x,2.15,a,!1),o.box("concrete",h-p,.02,d-x,(h+p)/2,.008,(d+x)/2),o.at(6.2,0,x,1.75,()=>o.at(-.5,0,0,0,()=>{I0(o,1,2.12,"bluep")}));for(let D of[-1,1])o.box("dark",.06,2.15,.14,5.7+D*.5,1.07,x-.04);Ri(o,Js(["INTERVIEW 1"],512,96,"#14344a","#f5c518",'700 72px "Barlow Condensed"'),1,.19,5.7,2.38,x-.09,Math.PI),o.rbox("steel",2,.05,.82,5.1,.751,2.9,.015);for(let D of[-1,1])o.box("dark",.06,.73,.5,5.1+D*.85,.37,2.9);Zs(o,5.1,3.72,Math.PI,"dark","dark"),o.sph("ledR",.008,6.9,2.6,2);for(let D=0;D<20;D++)o.box(D%2?"dark":"grey",.6,.6,.05,3.55+D%5*.7,.75+(D/5|0)*.66,d-.32+0);o.box("greyw",3.7,3,.1,5.1,1.5,d-.27),o.at(c+.4,0,-1.7,Math.PI/2,()=>{Yn(o,4.6,.75,.95,"black","white"),o.at(-1.5,.95,0,.2,()=>{o.rbox("white",.2,.03,.26,0,.02,0,.01),o.box("white",.06,.34,.07,0,.2,-.09),o.cyl("black",.03,.03,.2,0,.42,0,.5),o.cyl("steel",.022,.016,.12,0,.26,.04),o.box("black",.14,.015,.12,0,.16,.04),o.box("panelOn",.04,.005,.04,0,.13,.04)}),o.at(-.6,.95,-.05,0,()=>{o.rbox("white",.6,.42,.46,0,.21,0,.04),o.box("screen",.3,.12,.01,-.08,.3,.235);for(let D=0;D<3;D++)o.cyl("ledG",.01,.01,.01,.18,.34-D*.06,.235,Math.PI/2)}),o.box("oak",.4,.06,.09,.25,1.03,.1);for(let D=0;D<6;D++)o.cyl("glass",.012,.012,.15,.1+D*.058,1.06,.1),o.cyl(["wine","amber","bluep","green","wine","amber"][D],.01,.01,.07,.1+D*.058,1.03,.1);Kc(o,.95,.95,-.12,-.1),o.box("dark",.42,.02,.14,.95,.965,.16),o.lathe("glass",[[0,0],[.07,0],[.075,.02],[.02,.13],[.02,.17]],1.55,.95,.05),o.lathe("bluep",[[0,.005],[.066,.005],[.05,.06],[0,.06]],1.55,.95,.05),o.at(0,0,0,0,()=>{o.box("white",4.6,.7,.34,0,2,-.2);for(let D=0;D<6;D++)o.box("glassD",.7,.6,.01,-1.92+D*.766,2,-.02);o.box("panelOn",4.4,.03,.1,0,1.63,-.05)})}),o.at(c+.45,0,1.35,Math.PI/2,()=>{o.rbox("steel",.9,2,.8,0,1,0,.03),o.box("ledG",.12,.05,.01,.25,1.7,.405),o.box("dark",.02,.5,.05,-.36,1.2,.42)}),_a(o,-5.5,-1.4,-1.2),o.box("walnut",4.2,2,.06,.7,1.65,u+.04);let M=document.createElement("canvas");M.width=1024,M.height=480;let S=M.getContext("2d"),R=new Xi(M);R.colorSpace=en,R.anisotropy=8;let T=new at(new Ht(4.06,1.88),new wt({map:R,roughness:.95}));T.position.set(.7,1.65,u+.075),T.receiveShadow=!0,r.add(T);let N=Dt(640,480,D=>{D.fillStyle="#e9e2cf",D.fillRect(0,0,640,480),D.strokeStyle="#fff",D.lineWidth=26;for(let z of[120,270,400])D.beginPath(),D.moveTo(0,z),D.lineTo(640,z+20),D.stroke();for(let z of[120,300,480])D.beginPath(),D.moveTo(z,0),D.lineTo(z-20,480),D.stroke();D.fillStyle="#c9d6c0",D.fillRect(330,145,130,110),D.fillStyle="#b9cad6",D.fillRect(510,0,130,100),D.fillStyle="#d4c9b0";for(let z=0;z<40;z++)D.fillRect(20+z%10*62,20+(z/10|0)*122,34,40);D.strokeStyle="#b8322b",D.lineWidth=5,D.beginPath(),D.arc(300,250,120,0,7),D.stroke(),D.fillStyle="#b8322b",D.font='700 30px "Barlow Condensed"',D.fillText("SCENE",262,258)});o.box("dark",2.5,1.9,.04,-2.75-.1,1.65,u+.03);let y=new at(new Ht(2.4,1.8),new wt({map:N,roughness:.9}));y.position.set(-2.85,1.65,u+.055),r.add(y);let w=s.leads.map((D,z)=>{let le=new at(new Dn(.035,14,10),new wt({color:16106776,roughness:.3}));return le.position.set(-2.85+[-.8,.75,-.55,.2,.85][z],1.65+[.5,.55,-.45,-.62,-.3][z],u+.085),r.add(le),le});o.box("steel",4.2,.05,.06,.7,2.76,u+.4);for(let D=0;D<3;D++)o.cyl("dark",.05,.07,.14,-.7+D*1.4,2.7,u+.42,.5);for(let[D,z,le]of[[-1.7,.2,0],[.9,.2,0],[-1.7,2.7,Math.PI],[.9,2.7,Math.PI]])o.at(D,0,z,le,()=>{o.rbox("oak",1.6,.04,.8,0,.74,0,.01),bs(o,"dark",1.55,.75,.72,.05),Kc(o,.2,.76,.12,Math.PI+.1),Ys(o,-.45,.762,-.1,6,.1),xa(o,-.65,.76,.2,["white","bluep","red","green"][ve()*4|0]),o.solid(0,0,1.6,.8),_a(o,.1,-.68,.2),D<0&&th(o,-.6,.76,.2)});Xu(o,-6.5,4.4,1.3),Xu(o,2.7,-4.5,1.2),o.at(4.9,0,u+.28,0,()=>{for(let D=0;D<4;D++){o.rbox("grey",.55,1.4,.5,-1+D*.58,.7,0,.015);for(let z=0;z<4;z++)o.box("grey",.5,.3,.02,-1+D*.58,.2+z*.34,.255),o.box("steel",.14,.02,.03,-1+D*.58,.25+z*.34,.27)}for(let D=0;D<3;D++)o.rbox("fabT",.4,.26,.36,-.9+D*.6,1.53,0,.01);o.solid(0,0,2.6,.55)}),o.solid(c+.4,-1.7,.8,4.6),o.solid(c+.45,1.35,.85,.95),o.solid(5.1,2.9,1.3,.85);let V=[],C=(D,z,le,be)=>{o.box("panelOn",1.15,.04,.6,D,a-.01,z);let _e=new Qn(16773338,le,9,1.5);_e.position.set(D,a-.4,z),be&&(_e.castShadow=!0,_e.shadow.autoUpdate=!1,_e.shadow.needsUpdate=!0,_e.shadow.mapSize.set(1024,1024),_e.shadow.bias=-.003,_e.shadow.normalBias=.03),r.add(_e),V.push(_e)};C(-4.8,-1.5,6.5),C(-.6,1.2,7,!0),C(1,-2.8,7);let H=new gs(16774119,5.2,6,.95,.8,1.3);H.position.set(4.25,2.15,1.75),H.target.position.set(5.1,.85,3.5);{let D=new Qn(14674162,.42,3.2,1.2);D.position.set(5.6,1.25,2.1),r.add(D)}H.castShadow=!0,H.shadow.mapSize.set(1024,1024),H.shadow.bias=-.001,r.add(H,H.target),o.lathe("dark",[[.05,.2],[.22,0]],5.1,2.72,2.9),o.sph("lampOn",.07,5.1,2.74,2.9);let $=new ms(12176348,4866616,.55),B=new Qn(10469600,1.6,4,1.5);B.position.set(4.2,1.5,1.6),r.add($,B),E0(r,f,o.block),o.finish();for(let[D,z,le,be]of[[-1.7,.2,1.6,.8],[.9,.2,1.6,.8],[-1.7,2.7,1.6,.8],[.9,2.7,1.6,.8],[5.1,2.9,2,.8]])ga(r,D,z,le,be,.022);function F(D){let z=S;z.fillStyle="#b58a55",z.fillRect(0,0,1024,480);for(let fe=0;fe<9e3;fe++)z.fillStyle=`rgba(${fe%2?"70,40,15":"240,205,150"},.22)`,z.fillRect(fe*137.5%1024,(fe*61.7+fe%7*13)%480,2,2);let le=Object.keys(D.pin).map(fe=>({key:fe})),be=s.sus.map((fe,$e)=>[130+$e*250,60]),_e=[];le.forEach((fe,$e)=>{let nt=D.pin[fe.key];if(nt==null)_e.push([90+$e%8*118,410,fe]);else{let re=_e.filter(Te=>Te[3]===nt).length;_e.push([be[nt][0]-62+re%3*70,312+(re/3|0)*40,fe,nt])}}),z.lineWidth=3,z.strokeStyle="#b3261e";for(let[fe,$e,nt,re]of _e)re!=null&&(z.beginPath(),z.moveTo(fe+24,$e+4),z.lineTo(be[re][0],72),z.stroke());s.sus.forEach((fe,$e)=>{z.save(),z.translate(be[$e][0],be[$e][1]+100),z.rotate(($e%2?1:-1)*.035),z.shadowColor="rgba(0,0,0,.45)",z.shadowBlur=10,z.shadowOffsetY=5,z.fillStyle="#fbfaf6",z.fillRect(-82,-100,164,206),z.shadowColor="transparent",z.drawImage(t[$e],-70,-88,140,140),z.fillStyle="#1b1b1b",z.textAlign="center",z.font='700 26px "Barlow Condensed"',z.fillText(fe.name,0,78,150),z.font="500 17px Barlow",z.fillText(fe.rel.label,0,98,150),z.fillStyle="#c0392b",z.beginPath(),z.arc(0,-90,9,0,7),z.fill(),z.restore()});for(let[fe,$e,nt]of _e){z.fillStyle="#fffdf4",z.shadowColor="rgba(0,0,0,.4)",z.shadowBlur=5,z.fillRect(fe,$e,62,34),z.shadowColor="transparent",z.fillStyle="#58616a";for(let re=0;re<3;re++)z.fillRect(fe+7,$e+9+re*8,48-re*10,2.5);z.fillStyle="#f5c518",z.beginPath(),z.arc(fe+31,$e+2,5,0,7),z.fill()}R.needsUpdate=!0}let q=new At,k=new Jc(q);return Zs(k,0,0,0,"dark","dark"),k.finish(),r.add(q),{root:r,chair:q,spot:H,fills:V,paint(D){F(D),w.forEach((z,le)=>{let be=D.lead[le];z.material.color.set(be?be.gone?7829367:3516520:16106776)})},time(D){let z=D/60%24,le=Math.max(0,Math.min(1,z<12?(z-5.5)/2:(20-z)/2));_.color.setRGB(.1+le*.62,.14+le*.66,.22+le*.66),$.intensity=.4+le*.3}}}var Ks=1/60,F0=i=>(i-470)*Ks,O0=i=>(i-320)*Ks,k0=Math.PI,Ku={box:new rn(1,1,1),ball:new Dn(1,16,12),cap:new Nr(1,1,5,12)},Vy={},V0=(i,e={})=>Vy[i+JSON.stringify(e)]||=new wt({color:i,roughness:.7,...e}),ih=i=>(i.userData.own=!0,i);function mn(){let i=new At,e=null,t=(n,s,r,o,a,l=[0,0,0],c,h)=>{let u=new at(n,e||(typeof s=="string"?V0(s):s));return u.position.set(r,o,a),u.rotation.set(...l),c&&u.scale.set(...c),u.castShadow=!0,u.receiveShadow=!0,h&&ih(u),i.add(u),u};return{g:i,ghost:n=>{e=n},B:(n,s,r,o,a,l,c,h)=>t(Ku.box,c,o,a,l,h,[n,s,r]),S:(n,s,r,o,a,l=[1,1,1])=>t(Ku.ball,a,s,r,o,void 0,l.map(c=>c*n)),C:(n,s,r,o,a,l,c,h)=>t(new Gn(n,s,r,16),c,o,a,l,h,void 0,1),K:(n,s,r,o,a,l,c,h)=>t(new Nr(n,s,5,12),l,r,o,a,c,h,1),O:(n,s,r,o,a,l,c,h=6.283)=>t(new $i(n,s,7,22,h),l,r,o,a,c,void 0,1),P:(n,s,r,o,a,l,c)=>t(new Ht(n,s),r,o,a,l,c,void 0,1)}}function Ms({cap:i,ghost:e,...t}){let n=Zr({pose:"stand",...t}),s=new At;if(n.g.position.y=.87,s.add(n.g),s.userData.rig=n,i){let r=mn();r.C(.118,.108,.06,0,.2,-.008,i),r.C(.112,.112,.01,0,.172,.04,"#11151c"),r.S(.014,0,.2,.108,"#d9b24a"),n.head.add(r.g)}return e&&s.traverse(r=>{r.isMesh&&(r.material=e)}),s}var Hy={},nh=(i,e,t,n)=>Hy[i]||=ca(e,t,n),Gy=(i,e,t,n=46)=>{i.fillStyle=t;for(let s=0;s<n;s++){let r=yn()*6.28,o=yn()**1.6*e*.44,a=(1-o/e*1.6)*e*.026*yn()+1;i.globalAlpha=.55+yn()*.45,i.beginPath(),i.ellipse(e/2+Math.cos(r)*o,e/2+Math.sin(r)*o*.8,a*(1.2+yn()*2),a,r,0,7),i.fill()}},Ju={glow:()=>nh("glow",256,256,i=>Gy(i,256,"#fff",120)),smear:()=>nh("smear",256,256,i=>{i.strokeStyle="#fff",i.lineCap="round";for(let e=0;e<26;e++){i.lineWidth=2+yn()*7,i.globalAlpha=.15+yn()*.5;let t=yn()*6;i.beginPath(),i.ellipse(128+(yn()-.5)*50,128+(yn()-.5)*40,15+yn()*65,8+yn()*45,yn()*.8,t,t+.5+yn()*1.4),i.stroke()}}),drops:()=>nh("drops",64,64,i=>{i.fillStyle="#fff",i.beginPath(),i.ellipse(32,32,9,7,.4,0,7),i.fill(),i.beginPath(),i.arc(48,22,3,0,7),i.fill()}),print:()=>nh("print",96,128,i=>{i.strokeStyle="#fff",i.lineWidth=3;for(let e=5;e<42;e+=6)i.beginPath(),i.ellipse(48,66,e*.8,e*1.25,.15,2.2,8.2),i.stroke()})},B0=(i,e,t={})=>new wt({map:i,color:e,transparent:!0,depthWrite:!1,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Bt,...t}),Wy=(i,e="#69e0ff")=>new sn({map:i,color:e,transparent:!0,depthWrite:!1,toneMapped:!1,blending:Yi,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:Bt});function H0(i,e,t){let n=i.c,s=n.sc,r=n.scene,o=n.weapon.kind,a=n.staging,l=D0(t,n,i),{scene:c,nav:h,objs:u}=l,d=b=>s.objs.find(Z=>Z.role===b),f=(b,Z)=>h.height?.(b,Z)||0,g=(b,Z)=>b>F0(40)&&b<F0(900)&&Z>O0(40)&&Z<O0(600),_=(b,Z)=>h.free(b,Z),m=h.walls,p={...l.spawn},x=h.flood(p.x,p.z).D,M=[];for(let b=0;b<x.length;b++)x[b]<1e8&&M.push(h.xy(b));let S=l.picks.map(b=>{let[Z,W,ee,te]=b.rect,E=(v,O,K)=>O-v<K?[(v+O-K)/2,(v+O+K)/2]:[v,O];return{id:b.id,o:b.o,L:b,r:[...E(Z,W,.12),...E(ee,te,.12)],y:[b.y,b.y+b.h],x:b.x,z:b.z,cy:b.cy}}),R=(b,Z,W)=>[Math.max(b.r[0],Math.min(b.r[1],Z)),Math.max(b.r[2],Math.min(b.r[3],W))],T=(b,Z,W)=>{let[ee,te]=R(b,Z,W);return Math.hypot(ee-Z,te-W)},N=(b,Z,W)=>{let[ee,te]=R(b,Z,W),E=ee*.7+b.x*.3,v=te*.7+b.z*.3,O=Math.hypot(E-Z,v-W)||1,K=Math.max(0,O-.24)/O;return!m.some(pe=>z0(Z,W,Z+(E-Z)*K,W+(v-W)*K,pe))};for(let b of S){let Z=b.L.walk,W=null,ee=1e9;for(let[se,Oe]of M){let Pe=T(b,se,Oe);if(Pe>1.7||Pe<.3&&b.y[1]<.6||!Z&&f(se,Oe)>0)continue;let Ge=Z?Math.hypot(se-(b.L.exit||Z)[0],Oe-(b.L.exit||Z)[1]):Pe*2+Math.hypot(se-b.x,Oe-b.z)*.5+(b.o.room==="Outside"&&se<b.r[1]?3:0)+(b.o.role==="body"?0:Math.hypot(se-b.L.uv.x,Oe-b.L.uv.z))+(Pe<.5&&b.y[1]<.6?3:0);Ge<ee&&N(b,se,Oe)&&(ee=Ge,W=[se,Oe])}b.ok=!!W;let[te,E]=W||[b.x,b.z];b.fx=te,b.fz=E;let[v,O]=R(b,te,E),K=te-v,pe=E-O;b.n=Math.abs(K)>Math.abs(pe)?[Math.sign(K)||1,0]:[0,Math.sign(pe)||1],b.nx=v,b.nz=O,Z||(b.L.stand=[te,E]),b.ry=Math.atan2(b.n[0],b.n[1])}let y=b=>S.find(Z=>Z.id===b),w=b=>{let Z=d(b);return Z&&y(Z.id)},V=w("body"),C=(b,Z)=>{let W=[b,Z],ee=1e9;for(let te of M){let E=(te[0]-b)**2+(te[1]-Z)**2;E<ee&&(ee=E,W=te)}return W},H=(b,Z,W,ee)=>(h.path(b,Z,[W-.01,W+.01,ee-.01,ee+.01],0)?.pts||[[b,Z]]).concat([[W,ee]]),$=(b,Z,W,ee)=>m.some(te=>z0(b,Z,W,ee,te)),B=[],F=["#e7c9a9","#c99a74","#8d5a3b","#f1d5bd"],q=(b,Z,W,ee,te)=>{b.position.set(Z,0,W),b.rotation.y=Math.atan2(ee-Z,te-W),c.add(b),B.push(b)},k=b=>{let Z=null,W=1e9;for(let[ee,te]of M){let E=b(ee,te);E<W&&(W=E,Z=[ee,te])}return Z},D=(b,Z,W)=>S.every(ee=>Math.hypot(ee.fx-b,ee.fz-Z)>W),z=k((b,Z)=>g(b,Z)||!D(b,Z,.45)?1e9:Math.abs(Math.hypot(b-l.door[0],Z-l.door[1])-1.15));z&&q(Ms({coat:"#22314f",pants:"#1b2436",skin:F[(n.seed+1)%4],hair:"#2b2018",shirt:"#22314f",identity:n.seed+5,cap:"#1b2740"}),...z,l.door[0],l.door[1]);let le=Math.atan2(V.x-p.x,V.z-p.z),be=i.partner&&k((b,Z)=>{let W=Math.hypot(b-V.x,Z-V.z),ee=Math.hypot(b-p.x,Z-p.z),te=Math.abs(Math.atan2(Math.sin(Math.atan2(b-p.x,Z-p.z)-le),Math.cos(Math.atan2(b-p.x,Z-p.z)-le)));return f(b,Z)||W<1.35||W>3.6||ee<1.7||!h.free(b,Z,.32)||!D(b,Z,.5)||!h.see(b,Z,V.x,V.z,.3)?1e9:Math.abs(te-.5)*4+Math.abs(W-1.8)+(te<.3?9:0)+Math.max(0,3-ee)*2}),_e=Ms({coat:"#b08d57",pants:"#26282d",skin:"#c08a62",hair:"#1d1512",long:!0,identity:77,shirt:"#e7e2d6"});if(be&&q(_e,...be,V.x,V.z),n.nem){let b=mn();/pawn/.test(n.nem.card)?(b.C(.018,.026,.06,0,.03,0,"#f4f1e8"),b.S(.02,0,.075,0,"#f4f1e8")):b.B(.063,.004,.09,0,0,0,"#f4f1e8"),b.g.position.set(V.x-.25,.32,V.z),b.g.rotation.y=.3,c.add(b.g)}let fe=null,$e=[],nt=new Set,re=[],Te=(b,Z)=>{let W=d(b);return!!(W&&i.used[W.id+Z])},Ee=(b,Z,W,ee,te=0,E=0,v)=>{let O=b.L,K=ih(new at(new Ht(ee,ee*1.3),B0(Z,W,v)));return K.userData.mat=1,K.position.copy(O.uv),O.upright||O.uvq&&!("upright"in O)?(K.quaternion.copy(O.uvq),K.translateX(te),K.translateY(E),K.translateZ(.015)):(K.rotation.x=-k0/2,K.position.x+=te,K.position.z-=E,K.position.y+=.012),K.renderOrder=4,fe.add(K),K};function he(){l.sync(i,e.cued);for(let b of s.objs)i.used[b.id+"uv"]&&!nt.has(b.id)&&(nt.add(b.id),(i.logs[b.id]||[]).some(W=>/UV/.test(W.tool)&&W.k!=="none"&&!/No blood/.test(W.t))&&l.act(b.id,"uv"));fe&&(c.remove(fe),fe.traverse(b=>{b.userData.own&&b.geometry.dispose(),b.userData.mat&&b.material.dispose()})),fe=new At,c.add(fe),re.length=0,l.victim.visible=i.phase==="scene";for(let b of l.phone)b.visible=!Te("phone","collect");l.weapon&&(l.weapon.visible=!Te("weaponHide","collect"));for(let b of s.objs)if(i.used[b.id+"prints"]&&i.ev.some(Z=>Z.type==="print"&&Z.obj===b.id))for(let Z=0;Z<3;Z++)Ee(y(b.id),Ju.print(),"#14110f",.07,-.09+Z*.09,Z%2*.05);if(i.reveal.has("cleanup")&&o!=="poison"){let b=w("struggle"),Z=w("cleanup"),W=H(b.fx,b.fz,Z.fx,Z.fz),ee=0;for(let te=1;te<W.length;te++){let[E,v]=W[te-1],[O,K]=W[te],pe=Math.max(1,Math.round(Math.hypot(O-E,K-v)/.38));for(let se=0;se<pe;se++,ee++){let Oe=E+(O-E)*se/pe+Math.sin(ee*2.3)*.12,Pe=v+(K-v)*se/pe+Math.cos(ee*1.9)*.12;for(let Ge of[0,1]){let Ke=ih(new at(new Ht(Ge?.2:.13,Ge?.2:.13),Ge?Wy(Ju.drops(),"#66dcff"):B0(Ju.drops(),"#5a2018",{opacity:.55})));Ke.userData.mat=1,Ke.rotation.set(-k0/2,0,ee),Ke.position.set(Oe,.034+Ge*.002,Pe),fe.add(Ke),Ge&&re.push(Ke)}}}}if(Te("outside","collect")&&i.ev.some(b=>b.obj===d("outside").id)){let b=w("outside"),Z=mn();Z.B(.42,.025,.55,0,.012,0,"#e9e6dc"),Z.g.position.set(b.x,0,b.z),Z.g.rotation.y=.1,fe.add(Z.g)}if(Te("struggle","spatter")&&(o==="blunt"||o==="knife")){let b=w("struggle"),Z=b.L.uv,W=new Wi({color:16734794}),ee=i.spatAns!=null,te=b.n,E=new U(b.nx+te[0]*.95,1.55,b.nz+te[1]*.95),v=(O,K,pe,se)=>{let Oe=new at(Ku.ball,V0(pe,se));Oe.scale.setScalar(K),Oe.position.copy(O),fe.add(Oe)};for(let O=0;O<3;O++){let K=new U(Z.x+te[0]*.03+te[1]*(-.3+O*.3),Z.y+(b.L.upright?-.12+O*.1:.02),Z.z+te[1]*.03+te[0]*(-.3+O*.3)),pe=ih(new Dr(new Pt().setFromPoints([K,ee?E:K.clone().lerp(E,.3)]),W));fe.add(pe),v(K,.012,"#ff5a4a")}ee&&v(E,.011,"#ffd24a",{emissive:16756736,emissiveIntensity:.8})}t.shadowMap.needsUpdate=!0}let ye=!1;function Ae(b,Z,W,ee,te){l.outline(i.phase==="scene"||te?te?.L:null),l.update(b,Z,ee,te?.L,W);for(let E of re)E.visible=W>.4,E.material.opacity=W*.85;for(let E of B)E.userData.rig.animate(12,b,E.id%5);l.busy&&(t.shadowMap.needsUpdate=!0)}let Ze=(b,Z)=>l.room(b,Z),xe=(b,Z)=>g(b,Z)?l.floorHard:!0;function Q(){ya(c),c.environment?.dispose(),c.traverse(b=>{ue.has(b)&&(b.material=ue.get(b))})}let ue=new Map;function de(){let b=new jn(new U(0,-1,0),1.72),Z=new Map;t.localClippingEnabled=!0;for(let W of[l.victim,fe,...B,l.rain,l.sky])W.visible=!1;for(let W of c.children)W.isMesh&&(!W.name||/injury/.test(W.name))&&W.position.y<.08&&(W.geometry.parameters?.width||0)<2.2&&Math.hypot(W.position.x-V.x,W.position.z-V.z)<1.4&&(W.visible=!1);for(let W of l.halos)W.visible=!1;for(let W of l.picks)W.cue.visible=!1,W.tent&&(W.tent.visible=!1);l.outline(null),l.weapon&&(l.weapon.visible=!1),c.traverse(W=>{if(!W.isMesh||!W.visible||W===l.sky||!W.material.visible)return;if(/pineleaf|bark/.test(W.name)||Math.hypot(W.position.x,W.position.z)>16){W.visible=!1;return}let ee=Z.get(W.material);ee||(ee=W.material.clone(),ee.clippingPlanes=[b],ee.clipShadows=!0,ee.side=Bt,Z.set(W.material,ee)),ue.set(W,W.material),W.material=ee}),c.background=new pt(659479),c.fog.color.set(659479),c.fog.near=24,c.fog.far=60,l.hemi.intensity=.55,l.hemi.color.set(9414872),l.sun.color.set(10336511),l.sun.intensity=.6,l.sun.position.set(6,16,5);for(let W of l.lamps)W.l.intensity=W.i*1.05;c.environmentIntensity=.16,t.shadowMap.needsUpdate=!0}function Ce(b,Z,W){if(b.L.walk)return[b.fx,b.fz];let ee=null,te=1e9;for(let[E,v]of M){let O=T(b,E,v);if(O<.7||O>2.1||f(E,v)>0)continue;let K=((E-b.x)*b.n[0]+(v-b.z)*b.n[1])/(Math.hypot(E-b.x,v-b.z)||1),pe=Math.abs(O-1.35)*1.5+Math.hypot(E-Z,v-W)*.35-K*1.2+Math.hypot(E-b.L.uv.x,v-b.L.uv.z)*.6;pe<te&&N(b,E,v)&&(te=pe,ee=[E,v])}return ee||[b.fx,b.fz]}return he(),{replay:de,freeNear:C,viewSpot:Ce,scene:c,name:r,picks:S,pick:y,role:w,start:p,free:_,walls:m,distTo:T,near:R,seen:N,route:H,sync:he,update:Ae,roomAt:Ze,hard:xe,hAt:f,dispose:Q,cast:B,body:V,hitWall:$,inside:g,L:l}}function z0(i,e,t,n,[s,r,o,a]){let l=0,c=1;for(let[h,u,d,f]of[[i,t-i,s,r],[e,n-e,o,a]]){if(Math.abs(u)<1e-9){if(h<d||h>f)return!1;continue}let g=(d-h)/u,_=(f-h)/u;if(g>_&&([g,_]=[_,g]),l=Math.max(l,g),c=Math.min(c,_),l>c)return!1}return!0}var zt,Ss,sh,ju=!1,Qu,G0=(i,e,t,n,s=zt.currentTime)=>{i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(t,s+e),i.gain.exponentialRampToValueAtTime(1e-4,s+e+n)};function En(i,e,t,n,s="bandpass",r=.004){if(!zt)return;let o=zt.createBufferSource(),a=zt.createBiquadFilter(),l=zt.createGain();o.buffer=sh,a.type=s,a.frequency.value=i,a.Q.value=e,G0(l,r,t,n),o.connect(a).connect(l).connect(Ss),o.start(0,Math.random()*2,n+r+.1)}function Ci(i,e,t,n="sine",s=0,r=.01){if(!zt)return;let o=zt.createOscillator(),a=zt.createGain();o.type=n,o.frequency.value=i,G0(a,r,e,t,zt.currentTime+s),o.connect(a).connect(Ss),o.start(zt.currentTime+s),o.stop(zt.currentTime+s+t+r+.1)}var gn={start(i){if(zt)return zt.resume();let e=window.AudioContext||window.webkitAudioContext;if(!e)return;zt=new e,Ss=zt.createGain(),Ss.gain.value=ju?0:.8,Ss.connect(zt.destination),sh=zt.createBuffer(1,zt.sampleRate*4,zt.sampleRate);let t=sh.getChannelData(0);for(let a=0;a<t.length;a++)t[a]=Math.random()*2-1;let n=(a,l,c,h,u)=>{let d=zt.createBufferSource(),f=zt.createBiquadFilter(),g=zt.createGain(),_=zt.createOscillator(),m=zt.createGain();return d.buffer=sh,d.loop=!0,f.type=a,f.frequency.value=l,g.gain.value=c,_.frequency.value=h,m.gain.value=u,_.connect(m).connect(g.gain),d.connect(f).connect(g).connect(Ss),d.start(),_.start(),g};Qu=n("highpass",2600,0,.13,.003),n("lowpass",260,.07,.07,.04);let s=[[55,82.4,130.8,164.8],[43.7,87.3,130.8,174.6],[49,73.4,116.5,146.8],[41.2,82.4,123.5,155.6]],r=0,o=()=>{if(zt.state==="running"&&!ju){for(let[a,l]of s[r++%4].entries())Ci(l,a?.016:.045,8,a?"triangle":"sine",a*.3,3.2);r%2&&Ci(s[(r-1)%4][3]*2,.014,4,"sine",4.2,.02),r%5===0&&Ci(98,.07,3.6,"sawtooth",2,.5)}};o(),setInterval(o,9e3)},rain(i){Qu&&Qu.gain.setTargetAtTime(i?.035:0,zt.currentTime,.8)},dust(){for(let i=0;i<4;i++)setTimeout(()=>En(5200,.5,.03,.1),i*130)},zip(){En(2600,2,.06,.3)},hum(){Ci(120,.03,.8,"sawtooth")},mute(i){ju=i,Ss&&Ss.gain.setTargetAtTime(i?0:.8,zt.currentTime,.05)},step(i){En(i?210:140,1.1,.16,.09),En(1500,.8,.012,.04)},voice(i){let e=[118,142,171,131,156,185,124][i%7]*(.94+Math.random()*.14);Ci(e,.035,.07,"triangle",0,.012),En(e*5,3,.012,.05)},slam(){En(110,.8,.55,.25,"lowpass"),En(900,.7,.12,.08)},door(){En(420,3,.12,.08),setTimeout(()=>En(150,1.2,.25,.16),260)},ring(){for(let i of[0,.42])for(let e=0;e<6;e++)Ci(e%2?920:780,.022,.05,"sine",i+e*.05)},paper(){En(3600,.6,.07,.16),setTimeout(()=>En(4700,.7,.045,.12),90)},click(){En(2200,3,.08,.035)},bad(){Ci(150,.1,.22,"triangle"),Ci(112,.1,.35,"triangle",.13)},unlock(){En(900,5,.3,.07),setTimeout(()=>En(500,3,.35,.12),170),setTimeout(()=>En(240,7,.13,1.1,"bandpass",.25),330),[220,277,330].forEach((i,e)=>Ci(i,.05,1.8,"triangle",.5+e*.13))},thunder(){En(95,.7,.5,3.6,"lowpass",.25)},win(){[110,164.8,220,277.2,330].forEach((i,e)=>Ci(i,.07,4,"triangle",e*.22,.05))}};var W0=`
#d3{position:fixed;inset:0;z-index:40;background:#08111b;color:#f3efe4;font:16px/1.4 Barlow,system-ui,sans-serif;user-select:none;-webkit-user-select:none;overflow:hidden}
#d3 canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none;cursor:crosshair}
#d3 button{font:600 16px Barlow,system-ui,sans-serif;color:#f3efe4;background:rgba(9,18,28,.82);border:1px solid rgba(243,239,228,.22);border-radius:6px;min-height:44px;padding:6px 12px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;box-shadow:none}
#d3 button:hover:not(:disabled){background:#1c2e40}#d3 button:focus-visible{outline:3px solid #f5c518;outline-offset:2px}#d3 button:disabled{opacity:.45;cursor:default}
#d3 .y{background:#f5c518;color:#1b1400;border-color:#f5c518}#d3 .y:hover:not(:disabled){background:#ffd84a}
#d3 [hidden],#d3:not(.touch) .d3use{display:none!important}
.d3top{position:absolute;left:12px;right:12px;top:12px;display:flex;gap:10px;align-items:flex-start;justify-content:space-between;pointer-events:none}.d3top>*{pointer-events:auto}
.d3clock{background:rgba(9,18,28,.82);border-radius:6px;padding:8px 14px 10px;width:min(330px,46vw)}
.d3clock b{white-space:nowrap}#d3.iv .d3clock{width:min(350px,46vw)}#d3.iv .d3clock b{font-size:27px;line-height:1.1}.d3clock .d3r{display:flex;align-items:baseline;gap:10px;justify-content:space-between}.d3clock b{font:700 30px/1 "Barlow Condensed",sans-serif;font-variant-numeric:tabular-nums}.d3clock span{text-align:right;line-height:1.25;font-size:14px;color:#b9c8d4}
.d3track{position:relative;height:8px;background:#2a3b4b;margin-top:8px;border-radius:4px}.d3track i{position:absolute;left:0;top:0;bottom:0;background:#f5c518;border-radius:4px;transition:width .5s}.d3track i.late{background:#ff6a4a}.d3track em{position:absolute;top:-5px;width:4px;height:18px;margin-left:-2px;background:#6fc3ff;border-radius:2px}
.d3cost{position:absolute;left:14px;top:100%;text-shadow:0 1px 4px #000;font:700 26px "Barlow Condensed",sans-serif;color:#ff9a7a;opacity:0}.d3cost.go{animation:d3cost 1.5s}@keyframes d3cost{0%{opacity:1;transform:none}100%{opacity:0;transform:translateY(30px)}}
.d3acts{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}
.d3map{position:absolute;left:12px;bottom:12px;width:230px;background:rgba(9,18,28,.78);border-radius:6px;padding:6px}.d3map svg{display:block;width:100%}.d3map .w{stroke:#dfe6ea;stroke-width:9;fill:none}
.d3dock{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:6px}
#d3 .d3tool{flex-direction:column;gap:1px;width:74px;min-height:72px;padding:6px 2px;position:relative;font-size:15px}.d3tool small{font-size:13px;color:#b9c8d4;font-weight:500}.d3tool kbd{position:absolute;left:6px;top:3px;font:600 13px Barlow,sans-serif;color:#91a5b5}
#d3 .d3tool[aria-pressed=true]{background:#f3efe4;color:#14202b;border-color:#f3efe4}#d3 .d3tool[aria-pressed=true] small,#d3 .d3tool[aria-pressed=true] kbd{color:#4d5d6a}
#d3 .d3tool.hot{box-shadow:0 0 0 3px #f5c518}#d3 .d3tool.used:not([aria-pressed=true]){opacity:.55}.d3tool .ck{position:absolute;right:5px;top:4px;color:#63d08a}
.d3aim{position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.35);pointer-events:none}.d3aim.on{background:#f5c518;width:12px;height:12px;margin:-6px}
.d3ring{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px;transform:rotate(-90deg);pointer-events:none}
.d3prompt{position:absolute;left:50%;top:calc(50% + 40px);transform:translateX(-50%);background:rgba(9,18,28,.86);border-radius:6px;padding:7px 14px;text-align:center;pointer-events:none;white-space:nowrap;max-width:92vw}.d3prompt b{font:700 21px/1.15 "Barlow Condensed",sans-serif;display:block}.d3prompt span{font-size:15px;color:#cfdae2}
.d3card{position:absolute;right:12px;top:78px;width:340px;background:#f4efe2;color:#16202a;border-radius:4px;border-top:7px solid #8fa3b3;padding:12px 16px 14px;box-shadow:0 14px 40px rgba(0,0,0,.45);animation:d3in .25s}.d3card.clue{border-color:#f5c518}.d3card.ev{border-color:#2fa866}.d3card.uv{border-color:#2aa6d6}@keyframes d3in{from{transform:translateX(24px);opacity:0}}
.d3card h3{font:700 22px/1.1 "Barlow Condensed",sans-serif;margin:0 28px 6px 0;color:#16202a}.d3card p{margin:0;font-size:16px;line-height:1.45}.d3card .d3tag{display:inline-block;font-weight:700;font-size:14px;margin-top:8px;color:#1f6f45}.d3card .d3try{margin-top:9px;font-size:15px;color:#5a4a08;font-weight:600}
#d3 .d3card .cx{position:absolute;right:4px;top:4px;min-height:36px;width:36px;padding:0;background:transparent;border:0;color:#16202a;font-size:22px}
.d3shot{position:absolute;right:26px;bottom:110px;width:220px;background:#f7f3e8;padding:9px 9px 6px;box-shadow:0 14px 40px rgba(0,0,0,.5);color:#16202a;font:600 15px Barlow,sans-serif;text-align:center;animation:d3shot 3.6s forwards;pointer-events:none}.d3shot img{display:block;width:100%;margin-bottom:5px}@keyframes d3shot{0%{transform:translateY(60px) rotate(6deg);opacity:0}10%,82%{transform:rotate(-3deg);opacity:1}100%{transform:translateY(20px) rotate(-3deg);opacity:0}}
.d3flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none}.d3flash.go{animation:d3fl .5s}@keyframes d3fl{0%{opacity:.95}100%{opacity:0}}
.d3vf{position:absolute;inset:16% 22%;pointer-events:none;border:0}.d3vf i{position:absolute;width:44px;height:44px;border:3px solid rgba(255,255,255,.8)}.d3vf i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0}.d3vf i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0}.d3vf i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0}.d3vf i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0}
.d3uv{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 50%,transparent 22%,rgba(18,4,48,.55) 75%);opacity:0;transition:opacity .4s}
.d3say{position:absolute;left:50%;bottom:104px;transform:translateX(-50%);max-width:min(560px,calc(100vw - 24px));background:rgba(9,18,28,.86);padding:9px 15px;border-radius:6px;font-size:16px;text-align:center}.d3say b{color:#f5c518}
.d3sheet{position:absolute;right:0;top:0;bottom:0;width:min(430px,100vw);background:#f4efe2;color:#16202a;overflow:auto;padding:16px 18px 30px;box-shadow:-14px 0 40px rgba(0,0,0,.45);user-select:text;-webkit-user-select:text;color-scheme:light;--ink:#16202a;--paper:#f4efe2;--soft:#5a6470;--line:#cfc5ae;--bad:#b3261e;--good:#1f6f45}
.d3sheet h2{font:700 30px/1.1 "Barlow Condensed",sans-serif;margin:0 0 10px;color:#16202a}#d3 .d3sheet button{background:#e6dec9;color:#16202a;border-color:#cfc5ae;white-space:normal;text-align:left}#d3 .d3sheet button:hover{background:#dcd1b6}
.d3chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 18px}.d3photos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:6px 0 18px}.d3photos figure{margin:0;background:#fff;padding:5px 5px 3px;box-shadow:0 2px 6px rgba(0,0,0,.2);font-size:13px;text-align:center}.d3photos img{width:100%;display:block;margin-bottom:3px}
.d3mid{position:absolute;inset:0;background:rgba(6,13,21,.72);display:grid;place-items:center;padding:16px;overflow:auto}.d3mid>div{background:#f4efe2;color:#16202a;border-top:9px solid #f5c518;border-radius:4px;max-width:480px;width:100%;padding:22px;--ink:#16202a;--soft:#5a6470;--bad:#b3261e;--good:#1f6f45}.d3mid h2{font:700 34px/1.05 "Barlow Condensed",sans-serif;margin:0 0 8px;color:#16202a}.d3mid p{margin:0 0 14px;font-size:17px}.d3mid .d3row{display:flex;flex-wrap:wrap;gap:8px}.d3mid .d3row button{flex:1 1 150px}#d3 .d3mid button:not(.y){background:#16202a;color:#f3efe4}
.d3mid h3{font:700 19px/1.2 Barlow,sans-serif;margin:0 0 6px;color:#16202a}.d3mid .d3look{margin-bottom:16px}#d3 .d3mid .d3look button{flex:1 1 130px;flex-direction:column;gap:0;background:#e6dec9;color:#16202a;border:2px solid #cfc5ae}#d3 .d3mid .d3look button[aria-pressed=true]{background:#16202a;color:#f3efe4;border-color:#16202a}.d3look small{text-align:center;font-weight:500;font-size:14px}.d3mid .d3keys{font-size:16px}
.d3opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}#d3 .d3opts button{flex-direction:column;gap:0}.d3opts small{font-weight:500}
.d3st{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 14px}.d3st span{border:1px solid #cfc5ae;border-radius:4px;padding:4px 9px;font-weight:600}
.d3stick,.d3use{position:absolute;bottom:104px;display:none}.d3stick{left:16px;width:112px;height:112px;border-radius:50%;background:rgba(243,239,228,.13);border:2px solid rgba(243,239,228,.35);pointer-events:none}.d3stick i{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px;border-radius:50%;background:rgba(243,239,228,.55)}#d3 .d3use{right:16px;width:92px;height:92px;border-radius:50%;font:700 19px "Barlow Condensed",sans-serif;flex-direction:column;gap:0;padding:0}
#d3.touch .d3stick{display:block}#d3.touch .d3use{display:inline-flex}#d3.touch kbd{display:none}
.d3help{position:absolute;left:50%;top:22%;transform:translateX(-50%);background:rgba(9,18,28,.86);border-radius:6px;padding:12px 18px;text-align:center;width:max-content;max-width:calc(100vw - 24px);pointer-events:none;font-size:16px;line-height:1.6}.d3help b{color:#f5c518}
.d3rep{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);width:min(640px,calc(100vw - 24px));background:rgba(9,18,28,.88);border-radius:6px;padding:14px 18px}.d3rep p{margin:0 0 12px;font:600 22px/1.25 "Barlow Condensed",sans-serif;min-height:54px}.d3rep .d3row{display:flex;gap:8px}.d3rep .d3row button{flex:1}.d3rep .d3bar{display:flex;gap:4px;margin-bottom:10px}.d3rep .d3bar i{flex:1;height:6px;border-radius:3px;background:#33465a}.d3rep .d3bar i.on{background:#f5c518}
.d3key{position:absolute;left:12px;top:12px;background:rgba(9,18,28,.82);border-radius:6px;padding:10px 14px;font-weight:600}.d3key i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:7px}
/* interview room */
#d3.iv .d3map{display:none}#d3.iv .d3help{top:96px}#d3.iv .d3clock b{overflow:hidden;text-overflow:ellipsis}#d3.iv .d3clock .d3r span{flex:none}#d3 .ivcost{left:14px;right:auto;top:100px}#d3.iv .d3card{top:196px}
.d3mood{display:flex;justify-content:space-between;gap:10px;margin-top:5px}#d3.iv .d3clock .d3mood span{font-size:16px;color:#f3efe4;font-weight:600}#d3.iv .d3clock .d3track i{transition:width .9s;background:#e8a13a}#d3.iv .d3clock .d3track i.late{background:#ff6a4a}
#d3.iv .d3dock .d3tool{width:80px}#d3 .d3dock.off .d3tool{opacity:.45}#d3 .d3dock .d3tool:disabled{cursor:default}#d3.iv .d3tool.hot{width:112px}.d3dock.nudge{animation:d3nudge .4s}@keyframes d3nudge{30%{transform:translate(calc(-50% - 7px))}70%{transform:translate(calc(-50% + 7px))}}
.d3sub{position:absolute;left:50%;bottom:100px;transform:translateX(-50%);width:min(720px,calc(100vw - 24px));background:rgba(9,18,28,.9);border-radius:6px;border-left:6px solid #f5c518;padding:10px 18px 12px;pointer-events:none}.d3sub b{font:700 18px/1.2 "Barlow Condensed",sans-serif;color:#f5c518}.d3sub p{margin:1px 0 0;font-size:20px;line-height:1.4;min-height:28px}.d3sub.you{border-color:#6fc3ff}.d3sub.you b{color:#6fc3ff}.d3sub.tell{border-color:#ff6a4a}
#d3 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}#d3.iv .d3say{bottom:auto;top:128px}.d3card.bad{border-color:#b3261e}
.d3fade{position:absolute;inset:0;background:#05080b;opacity:0;pointer-events:none}.d3fade.go{animation:d3fade 1s}@keyframes d3fade{0%,45%{opacity:1}100%{opacity:0}}
.d3who{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-bottom:12px}#d3 .d3mid .d3who button{justify-content:flex-start;text-align:left;background:#e6dec9;color:#16202a;border:2px solid #cfc5ae;padding:8px;gap:10px;line-height:1.25}#d3 .d3mid .d3who button[aria-pressed=true]{border-color:#16202a;background:#f7f0dd}.d3who svg{flex:none;width:52px;height:auto}.d3who span>*{display:block}.d3who small{font-weight:500;font-size:14px;color:#5a6470}
.d3facts{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;margin:12px 0 20px}.d3facts dt{color:#5a6470}.d3facts dd{margin:0;font-weight:600}.d3read{list-style:none;margin:0 0 18px;padding:0}.d3read li{padding:5px 9px;border-radius:4px}.d3read li.on{background:#f5c518}.d3qa{padding:8px 0;border-top:1px solid #cfc5ae}.d3qa p{margin:2px 0 0}.d3qa.tell p{color:#a3241f}
@media(max-width:760px){
 .d3who{grid-template-columns:1fr}#d3.iv .d3dock{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}#d3.iv .d3dock .d3tool,#d3.iv .d3tool.hot{width:auto;min-height:56px}#d3.iv .d3tool small{display:none}#d3.iv .d3tool.hot{grid-column:1/-1;flex-direction:row;min-height:44px;gap:8px}.d3dock.nudge{animation:none}
 #d3.iv .d3stick,#d3.iv .d3use{bottom:142px}#d3.iv .d3sub{bottom:auto;top:134px;padding:8px 13px 10px}.d3sub p{font-size:17px}#d3.iv .d3say{top:238px}#d3.iv .d3card{top:auto;bottom:262px}#d3 .ivcost{top:326px}
 .d3top{left:8px;right:8px;top:8px;gap:6px}.d3clock{width:auto;flex:1;padding:7px 10px 9px}.d3clock b{font-size:25px}.d3clock .d3r{flex-wrap:wrap;gap:2px 8px}.d3clock span{text-align:left}.d3acts{width:148px}#d3 .d3acts button{padding:4px 8px;font-size:15px;flex:1 1 auto}#d3 .d3acts .lbl{display:none}
 .d3cost{left:auto;right:12px;top:7px}.d3map{width:112px;left:8px;top:108px;bottom:auto;padding:4px}
 .d3dock{left:8px;right:8px;bottom:8px;transform:none;gap:4px}#d3 .d3tool{flex:1 1 0;width:auto;min-height:66px;font-size:14px;padding:5px 0}
 .d3card{left:8px;right:8px;top:auto;bottom:228px;width:auto;padding:10px 14px 12px;max-height:34vh;overflow:auto;animation:none}.d3card p{font-size:15px}
 .d3shot{width:150px;right:14px;bottom:auto;top:286px}.d3say{bottom:auto;top:202px;font-size:15px;width:calc(100vw - 16px)}.d3vf{inset:24% 8% 40%}.d3help{top:30%}.d3stick,.d3use{bottom:90px}
 .d3prompt{top:calc(50% + 20px)}.d3rep p{font-size:19px;min-height:72px}
}
@media(max-height:480px){#d3.iv .d3sub{top:auto;bottom:84px;width:min(480px,56vw);padding:6px 12px}.d3sub p{font-size:16px;line-height:1.3}#d3.iv .d3say{top:66px;left:auto;right:8px;transform:none;max-width:320px;font-size:14px}#d3.iv .d3card{top:128px;bottom:auto}#d3 .ivcost{top:92px}#d3.iv .d3dock .d3tool,#d3.iv .d3tool.hot{width:56px;font-size:13px}#d3 .d3acts .lbl{display:none}.d3acts{flex-wrap:nowrap}.d3map{display:none}.d3card{bottom:auto;top:70px;left:auto;right:8px;width:330px;max-height:55vh}#d3 .d3tool{min-height:52px;width:64px}#d3 .d3tool small{display:none}.d3stick,.d3use{bottom:70px}}
@media(prefers-reduced-motion:reduce){#d3 *{animation-duration:.01s!important;transition:none!important}.d3shot{animation:none!important}}
`;var Fn=(i=0,e=0,t=0)=>new U(i,e,t),X0=Fn(0,-1,0),va=.279,ed=.216,q0=.5,$0={neutral:{lean:.1,roll:0,head:.02,sh:0,l:[-.15,.81,.31],r:[.15,.81,.31],smile:0,brow:0,lid:0},nervous:{lean:.19,roll:.02,head:.08,sh:.025,l:[-.085,.81,.31],r:[.085,.815,.32],smile:-.25,brow:.75,lid:-.25},arrogant:{lean:-.12,roll:-.03,head:-.08,sh:0,l:[.03,.8,.19],r:[-.03,.845,.2],smile:.35,brow:-.25,lid:.35},charming:{lean:.06,roll:.05,head:.02,sh:0,l:[-.22,.81,.3],r:[.12,.81,.34],smile:.8,brow:.25,lid:.1},hostile:{lean:.24,roll:0,head:-.02,sh:.02,l:[-.23,.82,.33],r:[.23,.82,.33],smile:-.5,brow:-1,lid:.15},lawyer:{lean:-.09,roll:0,head:.05,sh:0,l:[.03,.8,.19],r:[-.03,.84,.2],smile:-.4,brow:-.3,lid:.2},broken:{lean:.28,roll:0,head:.24,sh:-.02,l:[-.09,.81,.33],r:[.09,.81,.33],smile:-.7,brow:1,lid:.35}},Xy=[[/Glances at the door/,"door",1.5],[/Rubs their wrist/,"wrist",2.6],[/Swallows hard/,"swallow",1.1],[/Won’t meet your eyes/,"avoid",3.2],[/Long pause|Long silence/,"pause",2.2],[/Smirks|Preens/,"smirk",2.2],[/Smiles|tired smile/,"smile",2.4],[/Slams the table/,"slam",.9],[/Shoulders drop/,"drop",2.6],[/Jaw tight/,"jaw",2.4],[/Hands shaking/,"shake",5],[/Leans back/,"back",3],[/Hands over proof/,"offer",2.4],[/They wait you out/,"pause",2.6],[/\(Stops\.\)/,"swallow",1.1]],Y0=i=>Xy.filter(([e])=>e.test(i)).map(([,e,t])=>[e,t]);function Z0(i){let e=Zr({...i,pose:"sit"}),t=new At,{torso:n,head:s}=e;e.g.position.y=q0,t.add(e.g),s.rotation.order="YXZ";let r=s.children.filter(y=>y.isMesh),o=r.find(y=>y.userData.localMap)?.material,a=new pt("#ffffff"),l=new pt("#ffc4b4"),c=e.arms.map((y,w)=>({s:w?1:-1,g:y,at:Fn(),to:Fn()})),h=new Mt,u=new Jt,d=e.legs.map(y=>y.shin);function f(y){let w=y.g.position,V=Fn().copy(y.at).applyMatrix4(h),C=V.sub(w),H=Math.min(C.length(),va+ed-.004);C.normalize();let $=(va*va-ed*ed+H*H)/(2*H),B=Math.sqrt(Math.max(0,va*va-$*$)),F=Fn(y.s*.8,-.75,-.2);F.addScaledVector(C,-F.dot(C)).normalize();let q=Fn().addScaledVector(C,$).addScaledVector(F,B);y.g.quaternion.setFromUnitVectors(X0,Fn().copy(q).normalize()),y.g.fore.quaternion.copy(u.copy(y.g.quaternion).invert()).multiply(new Jt().setFromUnitVectors(X0,C.multiplyScalar(H).sub(q).normalize()))}let g=[],_=mn();{let y=new wt({color:"#dff4ff",roughness:.05,transparent:!0,opacity:.75});for(let[w,V,C]of[[-.046,.058,.086],[.04,.066,.083],[.062,.012,.066],[-.064,-.02,.062],[.012,.072,.087],[-.018,.05,.094]]){let H=_.S(.0027,w,V,C,y,[.8,1.35,.8]);H.visible=!1,H.castShadow=!1,H.userData.y=V,g.push(H)}s.add(_.g)}let m=JSON.parse(JSON.stringify($0.neutral)),p=0,x=1,M=[0,0],S=Math.random()*9,R={yaw:0,pitch:0,ey:0,ep:0},T=[],N={root:t,pose:"neutral",stress:0,talking:!1,get moves(){return T},head:s,move(y,w){T.push({n:y,d:w,t:0})},clear(){T.length=0},update(y,w,V){S+=y;let C=S,H=$0[N.pose],$=1-Math.exp(-y*3.2);p+=(N.stress-p)*$;let B=p/100,F=V?0:1;for(let xe of T)xe.t+=y;for(let xe=T.length;xe--;)T[xe].t>=T[xe].d&&T.splice(xe,1);let q=xe=>{let Q=T.find(ue=>ue.n===xe);return Q?Math.sin(Math.min(1,Q.t/Q.d)*Math.PI)**.6:0},k={};for(let xe of["door","wrist","swallow","avoid","pause","smirk","smile","slam","drop","jaw","shake","back","offer"])k[xe]=q(xe);for(let xe of["lean","roll","head","sh","smile","brow","lid"])m[xe]+=(H[xe]-m[xe])*$;for(let xe of["l","r"])for(let Q=0;Q<3;Q++)m[xe][Q]+=(H[xe][Q]-m[xe][Q])*$;let D=Math.sin(C*(1.3+B*2.2))*(.006+B*.008)*F;n.rotation.set(m.lean+D*.8-k.back*.2+k.slam*.14+k.drop*.06,Math.sin(C*.37)*.03*F,m.roll),n.position.y=D*.4+m.sh+B*.012-k.drop*.02,n.scale.set(1,1,1+D),n.updateMatrix(),h.copy(n.matrix).setPosition(n.position.x,n.position.y+q0,n.position.z).invert();let z=(B>.55?(B-.5)*.012:0)*F+k.shake*.006;if(c.forEach((xe,Q)=>{xe.to.set(...Q?m.r:m.l),k.wrist&&xe.to.lerp(Q?Fn(.02+Math.sin(C*7)*.022,.85,.27):Fn(-.06,.81,.3),k.wrist),k.slam&&xe.to.lerp(Fn(xe.s*.2,.82+Math.max(0,.5-(T.find(ue=>ue.n==="slam")?.t??1))*.5,.34),k.slam),k.offer&&Q&&xe.to.lerp(Fn(.12,.84,.38),k.offer),N.talking&&Q&&N.pose!=="lawyer"&&xe.to.add(Fn(Math.sin(C*2.3)*.025,Math.max(0,Math.sin(C*1.7))*.06,.01).multiplyScalar(F)),xe.to.x+=Math.sin(C*31+Q)*z,xe.to.y+=Math.sin(C*37+Q*2)*z,xe.at.lengthSq()===0&&xe.at.copy(xe.to),xe.at.lerp(xe.to,1-Math.exp(-y*11)),f(xe)}),d[1].rotation.x=1.5+(B>.3?Math.abs(Math.sin(C*9))*.05*B*F:0),(x-=y)<0){x=.7+Math.random()*(2.8-B*1.6);let xe=B>.4?.34*B:.07;M=[(Math.random()-.5)*2*xe,(Math.random()-.7)*xe]}t.updateMatrixWorld(!0);let le=s.getWorldPosition(Fn()),be=Fn().copy(w).sub(le),_e=t.rotation.y,fe=Math.atan2(be.x,be.z)-_e,$e=-Math.atan2(be.y,Math.hypot(be.x,be.z));fe=Math.atan2(Math.sin(fe),Math.cos(fe)),Math.abs(fe)>1.9&&(fe*=.35);let nt=Math.max(k.avoid,k.pause*.7,N.pose==="broken"?.75:0);fe=fe*(1-nt*.7)+(nt?-.42*nt:0)+M[0],$e+=.42*nt+M[1];let re=k.door;fe=fe*(1-re)+-.55*re,$e=$e*(1-re)+.02*re;let Te=Math.max(-1.05,Math.min(1.05,fe)),Ee=1-Math.exp(-y*6);R.yaw+=(Te*.78-R.yaw)*Ee,R.pitch+=(Math.max(-.35,Math.min(.5,$e*.6+m.head))-R.pitch)*Ee,s.rotation.set(R.pitch-n.rotation.x*.85+k.swallow*.12+k.drop*.1-k.smirk*.06+(N.talking?Math.sin(C*5.2)*.018*F:0),R.yaw,-m.roll*.6+(N.talking?Math.sin(C*2.1)*.03*F:0)+k.smile*.05);let he=1-Math.exp(-y*20),ye=Math.max(-.5,Math.min(.5,fe-R.yaw)),Ae=Math.max(-.3,Math.min(.35,$e-R.pitch+m.head));R.ey+=(ye-R.ey)*he,R.ep+=(Ae-R.ep)*he;let Ze=N.pose==="broken";e.animate(p,C,i.identity%4,null,{talk:N.talking,gx:R.ey*11,gy:R.ep*7,smile:Math.max(-1,Math.min(1,m.smile-(Ze?0:B*.4)+k.smirk*.7+k.smile*.8-k.jaw*.4)),brow:m.brow+k.jaw*-.6+(/nervous|neutral|charming/.test(N.pose)?B*.4:-B*.25),lid:m.lid-B*.2+k.smirk*.2+nt*.3}),o?.color.copy(a).lerp(l,Math.max(0,B-.45)*1.6),g.forEach((xe,Q)=>{xe.visible=p>=40+Q*9,xe.position.y=xe.userData.y-(C*.006+Q*.013)%.024*F})},dispose(){t.traverse(y=>{y.isMesh&&(y.geometry!==g[0].geometry&&y.geometry.dispose(),y.userData.localMap&&y.material.map.dispose(),y.material.dispose())})}};return N}var Zn=Math.PI,J0=1.86,td=-1.76,rh=2.44;var nd={x:0,z:1.02,eye:1.32},oh={x:0,z:-.7},Ln=.777,qy=[{k:"alibi",t:"Where?",ic:"ask",q:"Where were you last night?",done:"Where"},{k:"rel",t:"How?",ic:"ask",q:"How did you know them?",done:"How"},{k:"last",t:"When?",ic:"ask",q:"When did you last see them?",done:"When"},{k:"who",t:"Who?",ic:"ask",q:"Who would want to hurt them?",done:"Who"},{k:"silent",t:"Silence",ic:"silent",q:"(Say nothing and wait.)",m:30},{k:"flatter",t:"Flatter",ic:"star",q:"Flatter them"},{k:"good",t:"Good cop",ic:"heart",q:"I\u2019m on your side here."},{k:"press",t:"Press",ic:"press",q:"You did it. We both know it."},{k:"contra",t:"Contradiction",ic:"bolt",q:"Point out the contradiction"}],$y=(i,e,t,n,s,r,o=4)=>{let a="",l=0;for(let c of e.split(" ")){if(i.measureText(a+c).width>s&&a&&(i.fillText(a.trim(),t,n+l*r),a="",++l>=o))return;a+=c+" "}i.fillText(a.trim(),t,n+l*r)};function K0(i){let{G:e,st:t,camera:n,audio:s,$:r,say:o,dialog:a,reduced:l,coarse:c}=i,h=e.esc,u=[],d=J=>(u.push(J),J),f=(J,ae,Me)=>d(ca(J,ae,Me)),g=J=>d(new wt({roughness:.85,...J})),_=e.S,m=_.c,p=new vi,x=m.sus.map((J,ae)=>L0(m,ae,e.look(ae))),M=N0(i.renderer,x),S=M.map(J=>J.toDataURL("image/jpeg",.9)),R=g({color:"#9aa3a8",metalness:.75,roughness:.38}),T=U0(i.renderer,_,M,p);T.root.rotation.y=Zn,T.root.position.set(5.1,0,2.9);let N=T.chair,y=J=>N.position.set(5.1,0,2.9-J),w=-.6,V=[new At,new At];{let J=mn();J.C(.17,.17,.035,0,0,0,"#1b2024",[Zn/2,0,0]),J.P(.31,.31,g({transparent:!0,map:f(256,256,ae=>{ae.fillStyle="#f4efe2",ae.beginPath(),ae.arc(128,128,126,0,7),ae.fill(),ae.fillStyle="#16202a";for(let Me=0;Me<60;Me++)ae.save(),ae.translate(128,128),ae.rotate(Me*Zn/30),ae.fillRect(-(Me%5?1:3),-118,Me%5?2:6,Me%5?8:18),ae.restore()})}),0,0,.019),V.forEach((ae,Me)=>{let Se=mn();Se.B(Me?.008:.013,Me?.12:.08,.004,0,Me?.05:.033,0,"#16202a"),ae.add(Se.g),ae.position.z=.023+Me*.004,J.g.add(ae)}),J.g.position.set(1.12,1.62,td+.03),p.add(J.g)}let C=mn();C.B(.09,.08,.18,0,0,0,"#d5d9da"),C.C(.028,.028,.03,0,0,.1,"#111",[Zn/2,0,0]),C.B(.03,.16,.03,0,.1,-.05,"#8a9296"),C.g.position.set(-J0+.2,2.6,td+.2),C.g.rotation.set(.5,.72,0,"YXZ"),p.add(C.g);let H=new at(new Dn(.007,8,6),d(new sn({color:16722458})));H.position.set(.03,.025,.092),C.g.add(H);let $=mn();p.add($.g);{let J=mn();J.B(.2,.045,.22,0,.022,0,"#22282c",[.08,0,0]),J.K(.022,.15,-.055,.068,0,"#171b1e",[Zn/2,0,0]);for(let Xe=0;Xe<12;Xe++)J.B(.018,.008,.018,.02+Xe%3*.026,.05,-.045+(Xe/3|0)*.028,"#cdd3d5");J.g.position.set(-.78,Ln,.02),J.g.rotation.y=.25,$.g.add(J.g);let ae=mn();ae.B(.17,.05,.11,0,.025,0,"#3b4247");for(let Xe of[-1,1])ae.C(.028,.028,.006,Xe*.038,.053,-.012,"#c9ced0");ae.B(.012,.006,.012,.06,.054,.038,g({color:"#ff3b28",emissive:"#ff2a14",emissiveIntensity:1.6})),ae.g.position.set(-.55,Ln,-.05),$.g.add(ae.g);let Me=mn();Me.C(.036,.028,.09,0,.045,0,"#efe9da"),Me.C(.032,.032,.004,0,.084,0,"#3a2413"),Me.g.position.set(-.5,Ln,.28),$.g.add(Me.g);let Se=mn();Se.B(.25,.018,.33,0,.009,0,"#c9a45e"),Se.B(.22,.004,.3,.008,.02,.004,"#f1ead8"),Se.B(.25,.003,.33,0,.025,0,"#d2ae69",[0,.02,0]),Se.P(.18,.05,g({map:f(256,72,Xe=>{Xe.fillStyle="#f4efe2",Xe.fillRect(0,0,256,72),Xe.fillStyle="#16202a",Xe.font='700 46px "Barlow Condensed",sans-serif',Xe.textAlign="center",Xe.fillText("CASE FILE",128,52)})}),0,.0275,-.09,[-Zn/2,0,0]),Se.g.position.set(.6,Ln,.08),Se.g.rotation.y=-.12,$.g.add(Se.g);let Be=mn();Be.B(.23,.008,.32,0,.004,0,"#6b4a2b"),Be.B(.09,.014,.03,0,.013,-.145,R),Be.P(.2,.27,g({map:f(256,346,Xe=>{Xe.fillStyle="#fbf8ee",Xe.fillRect(0,0,256,346),Xe.fillStyle="#16202a",Xe.font='700 40px "Barlow Condensed",sans-serif',Xe.textAlign="center",Xe.fillText("SEARCH WARRANT",128,62,230),Xe.fillStyle="#8a857a";for(let ze=96;ze<260;ze+=20)Xe.fillRect(24,ze,150+yn()*58,5);Xe.fillRect(24,306,120,3)})}),0,.0095,.008,[-Zn/2,0,0]),Be.g.position.set(.88,Ln,.04),Be.g.rotation.y=-.2,$.g.add(Be.g)}let B=null,F=0,q=null,k=null,D={stress:0,lawyer:0},z=Ms({coat:"#b08d57",pants:"#26282d",skin:"#c08a62",hair:"#1d1512",long:!0,identity:77,shirt:"#e7e2d6"});z.position.set(2.5,0,-.55),z.rotation.y=-Zn/2.3,p.add(z),z.visible=!!_.partner;function le(){B&&(p.remove(B.root),B.dispose()),q&&(p.remove(q),q=null),k=null;let J=e.S,ae=m.sus[F];B=Z0({...x[F],shoes:/dress|loafer/.test(ae.shoe)?"#1d1512":/sneaker/.test(ae.shoe)?"#cfd3d6":"#4a3524"}),B.root.position.set(oh.x,0,oh.z),p.add(B.root),D.stress=B.stress=J.stress[F],D.lawyer=J.lawyer[F],D.lawyer&&!J.confessed&&be(!0),_e()}function be(J){let ae=Ms({coat:"#23262c",pants:"#23262c",tie:"#7a1f1a",hair:"#4a3a2a",skin:"#d9b591",glasses:!0,identity:40}),Me=mn();Me.B(.34,.25,.09,.3,.58,.02,"#5a3a20"),Me.O(.05,.009,.3,.715,.02,"#2b1d14",void 0,Zn),ae.add(Me.g),q=ae,p.add(ae);let Se=[[w,rh-.1],[-1.45,1.3],[-1.45,-.6],[-1.1,-1.15],[-.62,-1.2]];J||l?(ae.position.set(-.62,0,-1.2),ae.rotation.y=.3):(k={p:ae,path:Se,d:0},s.door())}let _e=()=>{let J=e.S;B.stress=D.stress,B.pose=J.confessed&&F===m.k?"broken":D.lawyer?"lawyer":J.persSeen.has(F)&&D.seen!==!1?m.sus[F].pers:"neutral"},fe=new At,$e=[];p.add(fe);let nt={},re=(J,ae,Me)=>ca(320,230,(Se,Be,Xe)=>{Se.fillStyle="#f7f3e8",Se.fillRect(0,0,Be,Xe),Se.fillStyle="#c0281c",Se.fillRect(0,0,Be,46),Se.fillStyle="#fff",Se.font='700 32px "Barlow Condensed",sans-serif',Se.textAlign="left",Se.fillText(ae,14,34),Se.fillStyle="#16202a",Se.font='700 38px "Barlow Condensed",sans-serif',$y(Se,J,14,92,290,40,3)}),Te=()=>{let J=e.S;return Object.keys(J.pin).filter(ae=>J.pin[ae]===F)};function Ee(){for(let Se of $e)Se.dispose();$e=[],fe.clear();let J=e.S,ae=0,Me=0;for(let Se of Te()){let Be=J.conf[F+":"+Se],Xe=re(e.cardName(Se),Se[0]==="e"?"EVIDENCE":"WITNESS"),ze=new wt({map:Xe,roughness:.6,transparent:!0}),ke=new Ht(.17,.122),ct=new at(ke,ze),Tt=new at(new rn(.182,.008,.134),he(new wt({color:"#cfd8dc",roughness:.25})));$e.push(Xe,ze,ke,Tt.geometry),ct.rotation.x=-Zn/2,ct.position.y=.0045,Tt.add(ct),Tt.castShadow=!0,Tt.receiveShadow=!0;let Gt=Be?Me++:ae++;Tt.userData.to=Be?[(Gt%5-2)*.13,Ln+.005+Gt*.001,-.24-(Gt/5|0)*.03,Zn+(Gt%2?.12:-.1)]:[Gt%4*.2-.3,Ln+.005,-.08+(Gt/4|0)*.15,Gt%2?.06:-.05];let Bn=nt[F+Se]||Tt.userData.to;Tt.position.set(Bn[0],Bn[1],Bn[2]),Tt.rotation.y=Bn[3],Tt.userData.k=Se,fe.add(Tt)}ye=Ze()}let he=J=>($e.push(J),J),ye=[],Ae=(J,ae,Me,Se,Be,Xe,ze,ke,ct=2.2,Tt={})=>({id:J,o:{name:ae,role:J},r:[Me,Se,ze,ke],y:[Be,Xe],x:(Me+Se)/2,z:(ze+ke)/2,cy:(Be+Xe)/2,reach:ct,...Tt});function Ze(){let J=m.sus[F],ae=[Ae("sus",J.name,-.27,.27,.8,1.42,oh.z-.15,oh.z+.22,3.2),Ae("phone","Phone",-.9,-.66,Ln,Ln+.1,-.1,.14),Ae("file","Case file",.47,.73,Ln,Ln+.04,-.09,.25),Ae("warrant","Search warrant",.76,1,Ln,Ln+.03,-.12,.2),Ae("door","Door",w-.5,w+.5,.1,2.1,rh,rh+.08,2.6)];Q||ae.push(Ae("chair","Your chair",-.24,.24,.4,1,1,1.45,2));for(let Me of fe.children)if(!e.S.conf[F+":"+Me.userData.k]){let[Se,,Be]=Me.userData.to;ae.push(Ae("ev",e.cardName(Me.userData.k),Se-.09,Se+.09,Ln,Ln+.012,Be-.067,Be+.067,2.2,{k:Me.userData.k}))}return ae}function xe(J){let ae=n.position,Me=null,Se=1e9;for(let Be of ye){if(Math.hypot(Be.x-ae.x,Be.z-ae.z)>Be.reach)continue;let ze=i.boxHit(ae,J,Be.r,Be.y,0),ke;if(ze!==null)ke=ze;else{let ct=Be.x-ae.x,Tt=Be.cy-ae.y,Gt=Be.z-ae.z,Bn=Math.acos(Math.min(1,(ct*J.x+Tt*J.y+Gt*J.z)/Math.hypot(ct,Tt,Gt)));if(Bn>(Be.id==="sus"?.2:.055))continue;ke=20+Bn}ke<Se&&(Se=ke,Me=Be)}return Me}let Q=!0,ue=1,de=(J,ae)=>Math.abs(J)<J0-.28&&ae>td+.28&&ae<rh-.28&&!(Math.abs(J)<1.24&&Math.abs(ae)<.64)&&!(Math.abs(J)<.46&&ae<-.4&&ae>-1.32)&&!(q&&Math.hypot(J+.62,ae+1.25)<.45);function Ce(){Q&&(Q=!1,t.x=0,t.z=1.02,ye=Ze())}function b(){Q=!0,t.x=nd.x,t.z=nd.z,t.yaw=0,t.pitch=innerWidth<innerHeight?-.14:-.2,ye=Ze()}let Z=null,W=[],ee=null,te=!1,E=!1,v=0,O=()=>e.S.iv[F]||[],K=J=>O().some(ae=>ae.q.startsWith(J)),pe=()=>qy.filter(J=>J.k!=="contra"||e.contraOK(F)),se=J=>!e.S.lawyer[F]&&!(J.done&&K(J.done));function Oe(J){if(te)return;let ae=pe().find(Me=>Me.k===J);!ae||!se(ae)||(Z=Z===J?null:J,s.click(),i.refresh())}let Pe=J=>J==="(You say nothing and wait.)"?J:/^Confronted with: /.test(J)?"Explain this: "+J.slice(17).toLowerCase()+".":J;function Ge(J,ae){let Me=e.S,Se=O().length,Be=Me.t;Me.msg="",D.stress=Me.stress[F],D.lawyer=Me.lawyer[F],D.seen=Me.persSeen.has(F),te=!0,Z=null,i.hideCard(),J(),Me.modal?.kind==="conf"&&(Me.modal=null,E=!0,e.render());let Xe=O().slice(Se),ze=Me.t-Be;i.cost(`\u2212${ze} min`);for(let ke of Xe){if(ke.q==="Alibi check"||ke.q==="Warrant"){W.push({who:"note",head:ke.q==="Warrant"?"Warrant signed":"Alibi check",text:ke.a,bad:ke.q!=="Warrant"&&Me.alibi[F]==="broken"});continue}if(ke.q==="Confession"){W.push({who:"you",text:ae}),e.story().forEach((ct,Tt)=>W.push({who:"them",text:ct,live:!Tt,conf:1})),W.push({who:"end"});continue}if(ke.q==="\u2014"){W.push({who:"them",text:ke.a,law:1});continue}W.push({who:"you",text:Pe(ke.q)},{who:"them",text:ke.a,tell:ke.tell,live:1})}Ke()}function Ke(){ee=W.shift()||null,B.talking=!1;let J=r(".d3sub");if(!ee){te=!1,v=7,Ee(),i.refresh();return}if(ee.who==="end"){ee=null,te=!1,E=!1,Ee(),i.refresh(),a(`<h2>Confession on record</h2><p>${h(m.sus[F].name)} told you what happened that night. The recording counts as strong evidence at trial.</p><div class="d3row"><button class="y" data-iv="conf">Get it on record</button></div>`);return}if(ee.t=0,ee.n=0,ee.who==="note")return J.hidden=!0,r(".d3card").hidden=!1,r(".d3card").className="d3card "+(ee.bad?"bad":"ev"),r(".d3card").innerHTML=`<button class="cx" data-q="card" aria-label="Close">\xD7</button><h3>${h(ee.head)}</h3><p>${h(ee.text)}</p>`,s.paper(),ee.head==="Alibi check"&&ee.bad&&s.bad(),Ke();if(J.hidden=!1,J.className=`d3sub ${ee.who} ${ee.tell?"tell":""}`,J.innerHTML=`<b>${ee.who==="you"?"You":h(m.sus[F].first)}</b><p aria-hidden="true"></p><span class="sr" role="status">${h(ee.text)}</span>`,ee.p=J.querySelector("p"),ee.who==="them"){ee.live&&(D.stress=e.S.stress[F],D.seen=!0),ee.law&&(D.stress=e.S.stress[F],D.lawyer=1,q||be()),ee.conf&&(D.lawyer=1),_e();for(let[ae,Me]of Y0(ee.text))B.move(ae,Me),ae==="slam"&&setTimeout(()=>i.alive()&&s.slam(),260);ee.wait=/Long pause|Long silence/.test(ee.text)?1.6:0,i.refresh()}l&&(ee.n=1e4)}function Ie(){ee&&(ee.n<ee.text.length?ee.n=ee.text.length:Ke())}function Le(J){if(!ee){v>0&&(v-=J)<=0&&(r(".d3sub").hidden=!0,i.refresh());return}let ae=ee.text;if(ee.t+=J,ee.wait>0){ee.wait-=J,ee.p.textContent="\u2026";return}let Me=Math.floor(ee.n);ee.n=Math.min(ae.length,ee.n+J*(ee.who==="you"?60:40));let Se=Math.floor(ee.n);if(Se!==Me||ee.last!==Se){ee.p.textContent=ae.slice(0,Se),ee.last=Se;let Be=ae.slice(0,Se),Xe=Be.lastIndexOf("(")>Be.lastIndexOf(")");B.talking=ee.who==="them"&&Se<ae.length&&!Xe,B.talking&&Se%3===0&&s.voice(F+m.seed%4)}Se>=ae.length&&(B.talking=!1,ee.hold=(ee.hold||0)+J,ee.hold>(ee.who==="you"?.5:W.length?1.5+ae.length*.022:.35)&&Ke())}function je(J){if(te)return Ie();if(!J)return;let ae=e.S,Me=m.sus[F];if(ae.phase!=="investigate")return o("The interviews are over. The case has moved on.",5);if(J.id==="chair")return b();if(J.id==="file")return gt();if(J.id==="door")return X();if(J.id==="phone")return ae.alibi[F]&&K("Alibi")?Qe("Alibi check",O().find(Se=>Se.q==="Alibi check").a,ae.alibi[F]==="broken"):K("Where")?(s.ring(),Ge(()=>e.ask(F,"verify"))):o(`Ask ${h(Me.first)} where they were first. Then you can check it by phone.`,5);if(J.id==="warrant")return ae.war[F]!=null?Qe(e.granted(F)?"Warrant served":"Warrant pending",O().find(Se=>Se.q==="Warrant")?.a||""):e.pc(F)?Ge(()=>e.ask(F,"warrant")):o(`No judge would sign yet. Pin evidence to ${h(Me.first)} on the case board, break their alibi or catch them in a lie.`,7);if(ae.lawyer[F])return o(ae.confessed&&F===m.k?`${h(Me.first)} has confessed. There is nothing left to ask.`:`${h(Me.first)} has a lawyer now and won\u2019t answer anything else.`,5);if(J.id==="ev"){let Se=fe.children.find(Be=>Be.userData.k===J.k);return nt[F+J.k]=[Se.position.x,Se.position.y,Se.position.z,Se.rotation.y],s.paper(),Ge(()=>e.confront(F,J.k),"Explain this: "+e.cardName(J.k).toLowerCase()+".")}if(J.id==="sus"){let Se=pe().find(Be=>Be.k===Z);return!Se||!se(Se)?(i.nudge(),o(c?"Pick what to say below, then tap them.":`Pick what to say first, <b>1 to ${pe().length}</b>. Then press <b>E</b>.`,4)):Ge(()=>e.ask(F,Se.k),Se.k==="flatter"?"You strike me as someone who\u2019d do things right.":Se.k==="good"?"Hey. I\u2019m on your side here. Help me understand.":Se.q)}}function Qe(J,ae,Me){let Se=r(".d3card");Se.hidden=!1,Se.className="d3card "+(Me?"bad":""),Se.innerHTML=`<button class="cx" data-q="card" aria-label="Close">\xD7</button><h3>${h(J)}</h3><p>${h(ae)}</p>`}let Ve=[["nervous","crack when you stay silent"],["arrogant","get careless when you flatter them"],["charming","trip over contradictions"],["hostile","open up to a good cop"]];function gt(){let J=e.S,ae=m.sus[F],Me=J.persSeen.has(F);t.ui="book";let Se=r(".d3sheet");Se.innerHTML=`<button data-q="x" style="float:right">Close</button><h2>${h(ae.name)}</h2><p style="margin:0">${ae.age}, ${h(ae.rel.label)}</p><dl class="d3facts"><dt>Shoes</dt><dd>${h(ae.shoe)}</dd><dt>Coat</dt><dd>${h(ae.coat)}</dd><dt>Car</dt><dd>${h(ae.car)}, plate ${h(ae.plate)}</dd><dt>Prints</dt><dd>${ae.onFile?"On file":"Not on file"}</dd><dt>Gun</dt><dd>${ae.gun?h(ae.gun):"None"}</dd>${ae.rx?`<dt>Medicine</dt><dd>${h(ae.rx)}</dd>`:""}</dl><h2>Reading people</h2><ul class="d3read">${Ve.map(([Be,Xe])=>`<li class="${Me&&ae.pers===Be?"on":""}"><b>${e.PERS[Be]}</b> people ${Xe}.</li>`).join("")}</ul>${Te().length?"":`<p>No evidence points to ${h(ae.first)} yet. Pin a lab result or a witness to them on the case board, and it will be on this table.</p>`}<h2>Transcript</h2>${O().length?O().map(Be=>`<div class="d3qa ${Be.tell?"tell":""}"><b>${h(Be.q==="\u2014"?"Lawyer":Pe(Be.q))}</b><p>${h(Be.a)}</p></div>`).join(""):"<p>Nothing on tape yet.</p>"}`,Se.hidden=!1,Se.scrollTop=0,i.halt()}function X(){let J=e.S,ae=Me=>J.lawyer[Me]?J.confessed&&Me===m.k?"Confessed":"Lawyered up":J.persSeen.has(Me)?`${e.PERS[m.sus[Me].pers]}, ${e.mood(Me).toLowerCase()}`:"Not questioned yet";a(`<h2>Who\u2019s next?</h2><div class="d3who">${m.sus.map((Me,Se)=>`<button data-iv="sus${Se}" aria-pressed="${Se===F}"><img src="${S[Se]}" width="64" height="64" alt=""><span><b>${h(Me.name)}</b><small>${h(Me.rel.label)}</small><small>${ae(Se)}</small></span></button>`).join("")}</div><div class="d3row"><button data-q="x">Back</button></div>`)}function Fe(J){if(!te){if(J!==F){F=J,e.S.vxSus=J;let ae=r(".d3fade");ae.classList.remove("go"),ae.offsetWidth,ae.classList.add("go"),s.door(),r(".d3sub").hidden=!0,i.hideCard(),Z=null,D.seen=void 0,le(),Ee(),b()}i.refresh()}}function Ne(){let J=e.S,ae=m.sus[F],Me=D.stress,Se=J.phase==="investigate";r(".d3clock").innerHTML=`<div class="d3r"><b>${h(ae.name)}</b><span>${e.when(J.t)}</span></div><div class="d3mood"><span>${D.seen??J.persSeen.has(F)?e.PERS[ae.pers]:"Personality unknown"}</span><span>${D.lawyer?J.confessed&&F===m.k?"Confessed":"Lawyered up":e.moodOf(Me)}</span></div><div class="d3track" role="img" aria-label="Stress ${Me} of 100"><i class="${Me>=70?"late":""}" style="width:${Me}%"></i></div>`,r(".d3acts").innerHTML=`<button data-iv="who">${e.vi("person",20)}<span class="lbl">Suspects</span></button><button data-iv="file" aria-label="Case file">${e.vi("docs",20)}<span class="lbl">Case file</span></button><button data-q="controls" aria-label="Controls">${i.gear}<span class="lbl">Controls</span></button><button data-a="sound" aria-label="Sound ${J.sound?"on":"off"}">${e.vi(J.sound?"son":"soff",20)}</button><button data-iv="out">Leave room</button>`}function I(){let J=r(".d3dock"),ae=te||D.lawyer||e.S.phase!=="investigate";J.classList.toggle("off",!!ae),J.innerHTML=pe().map((Me,Se)=>{let Be=Me.done&&K(Me.done);return`<button class="d3tool ${Me.k==="contra"?"hot":""} ${Be?"used":""}" data-iv="q${Me.k}" aria-pressed="${Z===Me.k}" ${Be||ae?"disabled":""} aria-label="${h(Me.q)} ${Me.m||45} minutes"><kbd>${Se+1}</kbd>${Be?`<span class="ck">${e.vi("check",16)}</span>`:""}${e.vi(Me.ic,24)}${Me.t}<small>${Me.m||45} min</small></button>`}).join("")}function P(J){let ae=e.S,Me=r(".d3prompt"),Se=r(".d3use"),Be=m.sus[F],Xe=c?"Tap":"E";if(r(".d3aim").classList.toggle("on",!!J),Se.disabled=!J&&!te,Se.innerHTML=te?e.vi("next",30)+"Next":e.vi(J?.id==="sus"?"ask":"hand",30)+(J?.id==="sus"?"Ask":"Use"),Me.hidden=!J||te||J.id==="sus"&&!Z&&!r(".d3sub").hidden,Me.hidden)return;let ze=pe().find(ct=>ct.k===Z),ke;J.id==="sus"?ke=D.lawyer?"Not talking anymore":ze?`${Xe}: ${ze.k==="flatter"||ze.k==="contra"||ze.k==="silent"?ze.q:`\u201C${ze.q}\u201D`} (${ze.m||45} min)`:c?"Pick what to say below":`Pick what to say, 1 to ${pe().length}`:J.id==="ev"?ke=D.lawyer?"They won\u2019t answer without the lawyer":`${Xe}: confront ${h(Be.first)} with this (45 min)`:J.id==="phone"?ke=K("Alibi")?`${Xe}: read the alibi check`:K("Where")?`${Xe}: check ${h(Be.first)}\u2019s alibi (90 min)`:"Ask where they were first":J.id==="warrant"?ke=ae.war[F]!=null?`${Xe}: ${e.granted(F)?"served":"pending"}`:e.pc(F)?`${Xe}: request a warrant (30 min)`:"No cause for a warrant yet":ke=`${Xe}: ${{file:"open it",door:"bring in another suspect",chair:"sit down"}[J.id]}`,Me.innerHTML=`<b>${h(J.o.name)}</b><span>${ke}</span>`}let L=0,G=0,Y=-1;function me(J){L+=J,Le(J),ue+=((Q?1:0)-ue)*(1-Math.exp(-J*7)),y(.95+(1-ue)*.3),B.update(J,n.position,l),H.visible=L%1.6<.8,z.userData.rig.animate(10,L,2),q?.userData.rig.animate(20,L,1),T.time(e.S.t),i.renderer.shadowMap.needsUpdate=!0;for(let Xe of fe.children){let[ze,ke,ct,Tt]=Xe.userData.to,Gt=1-Math.exp(-J*5);Xe.position.x+=(ze-Xe.position.x)*Gt,Xe.position.z+=(ct-Xe.position.z)*Gt,Xe.position.y=ke,Xe.rotation.y+=(Tt-Xe.rotation.y)*Gt}if(k){k.d+=J*1.7;let Xe=k.d,ze=0,ke=k.path;for(;ze<ke.length-1;ze++){let ct=Math.hypot(ke[ze+1][0]-ke[ze][0],ke[ze+1][1]-ke[ze][1]);if(Xe<ct){let Tt=Xe/ct;k.p.position.set(ke[ze][0]+(ke[ze+1][0]-ke[ze][0])*Tt,Math.abs(Math.sin(k.d*4.5))*.02,ke[ze][1]+(ke[ze+1][1]-ke[ze][1])*Tt),k.p.rotation.y=Math.atan2(ke[ze+1][0]-ke[ze][0],ke[ze+1][1]-ke[ze][1]);break}Xe-=ct}ze===ke.length-1&&(k.p.position.set(ke[ze][0],0,ke[ze][1]),k.p.rotation.y=.3,k=null)}let ae=e.S.t;Y!==ae&&(Y=Y<0?ae:Y+(ae-Y)*(1-Math.exp(-J*3)),Math.abs(Y-ae)<.2&&(Y=ae),V[0].rotation.z=-Y/720*Zn*2,V[1].rotation.z=-Y/60*Zn*2);let Me=innerWidth<innerHeight,Se=Me?66:57,Be=Se-(Q&&te?13:0);G+=((G?Be:Se)-G)*(G?1-Math.exp(-J*3):1),G||(G=Se),Math.abs(n.fov-G)>.02&&(n.fov=G,n.updateProjectionMatrix())}function ce(){te||(D.stress=e.S.stress[F],D.lawyer=e.S.lawyer[F],D.seen=void 0,_e())}function ge(J){if(J==="who")return te||X();if(J==="file")return te||gt();if(J==="conf")return i.shut();if(J.startsWith("sus"))return i.shut(),Fe(+J[3]);if(J[0]==="q")return Oe(J.slice(1))}let De=()=>{F=e.S.vxSus??0,W=[],ee=null,te=!1,Z=null,D.seen=void 0,r(".d3sub").hidden=!0,le(),Ee(),b(),T.paint(e.S)};function we(){E&&(E=!1,e.S.modal={kind:"conf"}),W=[],ee=null,te=!1}function rt(){B&&(p.remove(B.root),B.dispose());for(let J of $e)J.dispose();for(let J of u)J.dispose();ya(T.root),p.environment?.dispose()}return{scene:p,rid:_.rid,reopen:De,leave:we,dispose:rt,aim:xe,free:de,use:je,select:Oe,slots:pe,hud:Ne,dock:I,prompt:P,update:me,sync:ce,button:ge,stand:Ce,file:gt,choose:X,bring:Fe,skip:Ie,get busy(){return te},get seated(){return Q},get who(){return F},get sus(){return B},get picks(){return ye},get sel(){return Z},eye:()=>1.6+(nd.eye-1.6)*ue,help:c?"Pick what to say below, then <b>tap the suspect</b>.<br>Tap evidence on the table to confront them with it.<br>Watch their face and hands. Lies leak out.":"Pick what to say with <b>1 to 8</b>, look at the suspect, press <b>E</b>.<br>Aim at evidence on the table and press <b>E</b> to confront them.<br>Watch their face and hands. <b>W A S D</b> to get up and walk around."}}var Ye,mt,Rt=null,ws,On,kn,Ct,ji,vt=null,ah=null,jr=0,ch=0,ad=0,Jr=1,ba=0,j0=!1,ld=!1,Es=matchMedia("(pointer: coarse)").matches,Ra=matchMedia("(prefers-reduced-motion: reduce)").matches,Ue={x:0,z:0,yaw:0,pitch:0,tool:"examine",ui:null},lp=1.6,Yy=1.95,Yt=null,Nt=null,Ji=0,Ea=0,id=0,js=0,Qs=0,lh=!1,Ki=null,Q0=1,Ma=null,Sa="",hh=!0,no=null,wa=0,Qr={},es=null,Ii=null,An=null,lt=i=>ws.querySelector(i),Jn={},Ts={x:0,y:0},er={x:!1,y:!1},cp="coc3d-look";try{let i=JSON.parse(localStorage.getItem(cp));i&&(er.x=i.x===!0,er.y=i.y===!0)}catch{}var sd=["examine","photo","prints","uv","collect"],hp={examine:"Look",photo:"Photograph",prints:"Dust for prints",uv:"Check under UV",collect:"Collect",bodyexam:"Examine the body",spatter:"Measure the spatter"},Zy={examine:.7,photo:.55,prints:1.5,uv:1.3,collect:1.2,bodyexam:1.8,spatter:1.8};async function kM(i,e){Ye=i,ws||Qy(),ws.hidden=!1,ws.classList.toggle("touch",Es);let t=Ye.S;if(ws.classList.toggle("iv",e==="iv"),e==="iv")return Jy();(e==="replay"||!mt||ah!==t.rid||mt.replayed)&&(await up(),mt&&mt.dispose(),mt=H0(t,Ye,kn),ah!==t.rid&&(Qr={},Ma=null),ah=t.rid,mt.scene.add(Ct),Object.assign(Ue,{x:mt.start.x,z:mt.start.z,yaw:mt.start.yaw,pitch:-.03,tool:"examine"}),Ji=0,Ki=null),vt=e,hh=t.phase==="scene",Nt=null,Yt=null,js=Qs=0,lh=t.t>=t.c.rain,no=null,Ue.ui=null;for(let n of[".d3card",".d3mid",".d3sheet",".d3say",".d3shot"])lt(n).hidden=!0;lt(".d3walk").hidden=e==="replay",lt(".d3replayui").hidden=e!=="replay",Pi.visible=e!=="replay",gn.start(),gn.mute(!t.sound),ph(),e==="replay"?lv():(ji.intensity=0,t.phase==="scene"&&t.t===Ye.START&&Q0?(Q0=0,lt(".d3help").innerHTML=jy,lt(".d3help").hidden=!1,clearTimeout(uh),uh=setTimeout(()=>lt(".d3help").hidden=!0,9e3)):lt(".d3help").hidden=!0,Aa()),mt.scene.add(Ct),nr(),kn.compile(mt.scene,Ct),eo(),ch=performance.now(),cancelAnimationFrame(jr),jr=requestAnimationFrame(dd),On.focus({preventScroll:!0})}async function Jy(){let i=Ye.S;await up(),Rt&&Rt.rid!==i.rid&&(Rt.dispose(),Rt=null),vt="iv",Nt=null,Yt=null,no=null,Ue.ui=null,js=Qs=0,Ea=0,hh=!1,Sa=i.msg,Rt||=K0({G:Ye,st:Ue,camera:Ct,renderer:kn,audio:gn,$:lt,say:Kr,dialog:Ca,reduced:Ra,coarse:Es,gear:gp,boxHit:pp,halt:io,hideCard:to,shut:Ta,target:()=>Yt,alive:()=>vt==="iv",refresh:()=>{Aa(),ii()},cost:Ky,nudge:()=>{let t=lt(".d3dock");t.classList.remove("nudge"),t.offsetWidth,t.classList.add("nudge")}});for(let t of[".d3card",".d3mid",".d3sheet",".d3say",".d3shot"])lt(t).hidden=!0;lt(".d3walk").hidden=!1,lt(".d3replayui").hidden=!0,Pi.visible=!1,ji.intensity=0,Ji=0,lt(".d3uv").style.opacity=0,lt(".d3vf").hidden=!0,lt(".d3ring").hidden=!0,Rt.scene.add(Ct),Rt.reopen(),gn.start(),gn.mute(!i.sound),gn.rain(!1),ph();let e=lt(".d3help");e.hidden=!rd,rd&&(e.innerHTML=Rt.help,rd=0,clearTimeout(uh),uh=setTimeout(()=>e.hidden=!0,11e3)),Aa(),ii(),nr(),kn.compile(Rt.scene,Ct),eo(),ch=performance.now(),cancelAnimationFrame(jr),jr=requestAnimationFrame(dd),On.focus({preventScroll:!0})}var rd=1,uh=0,up=()=>Promise.race([Promise.all(['700 40px "Barlow Condensed"',"600 20px Barlow"].map(i=>document.fonts.load(i))),new Promise(i=>setTimeout(i,1500))]).catch(()=>{});function Ky(i){let e=lt(".ivcost");e&&(e.textContent=i,e.classList.remove("go"),e.offsetWidth,e.classList.add("go"))}function tr(){vt==="iv"&&Rt.leave(),cancelAnimationFrame(jr),vt=null,io(),gn.mute(!0),ws.hidden=!0,es&&(es=null,mt.replayed=!0),Ye.closed()}function BM(){if(!vt||vt==="replay")return;let i=Ye.S;if(vt==="iv"){if(!Rt||Rt.rid!==i.rid)return tr();Rt.sync(),gn.mute(!i.sound),i.msg&&i.msg!==Sa&&Kr(Ye.esc(i.msg),7),Sa=i.msg,i.partner&&i.tip&&i.tip!==Ma&&(Ma=i.tip,Kr(`<b>${Ye.esc(Ye.partner)}:</b> ${Ye.esc(i.tip)}`,8)),Aa(),ii();return}if(!mt)return;if(ah!==i.rid)return tr();mt.sync(),gn.mute(!i.sound);let e=i.t>=i.c.rain;if(e!==lh&&(lh=e,gn.rain(!0),lh&&gn.thunder()),i.msg&&i.msg!==Sa&&Kr(Ye.esc(i.msg),7),Sa=i.msg,i.partner&&i.tip&&i.tip!==Ma&&(Ma=i.tip,Kr(`<b>${Ye.esc(Ye.partner)}:</b> ${Ye.esc(i.tip)}`,9)),hh&&i.phase!=="scene"){hh=!1;let t=i.ev.filter(n=>!n.photo).length;Ca(`<h2>Scene released</h2><p>You placed ${i.tents.length} marker${i.tents.length===1?"":"s"} and bagged ${i.ev.length} piece${i.ev.length===1?"":"s"} of evidence.${t?` ${t} ${t===1?"was":"were"} not photographed first, which counts for half.`:""}</p><p>Next: send it to the lab, knock on doors and question the suspects.</p><div class="d3row"><button class="y" data-q="lab">Go to the lab</button><button data-q="x">Look around a bit longer</button></div>`)}Ue.ui==="spat"&&fd(),Ue.ui==="book"&&ud(),Aa()}var Pi=new At,jy=`${Es?"Left thumb walks, right thumb looks around.<br>Pick a tool, aim at something, then <b>tap it</b>.":"<b>W A S D</b> to walk, <b>drag</b> to look around.<br>Pick a tool with <b>1 to 5</b>, aim, then press <b>E</b> to use it."}<br>Looking feels backwards? Change it in <b>Controls</b>.<br>Yellow <b>?</b> signs mark what the first officer noticed.`;function Qy(){document.head.insertAdjacentHTML("beforeend",`<style>${W0}</style>`),document.body.insertAdjacentHTML("beforeend",`<div id="d3"><canvas tabindex="0" aria-label="The crime scene in 3D. W A S D to walk, drag or arrow keys to look, E to use the tool in your hand."></canvas>
  <div class="d3walk"><div class="d3uv"></div><div class="d3vf" hidden><i></i><i></i><i></i><i></i></div><div class="d3aim"></div><svg class="d3ring" viewBox="0 0 64 64" hidden><circle cx="32" cy="32" r="27" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="7"/><circle class="p" cx="32" cy="32" r="27" fill="none" stroke="#f5c518" stroke-width="6" pathLength="100" stroke-dasharray="0 100"/></svg>
  <div class="d3prompt" hidden></div><div class="d3map" aria-hidden="true"></div><div class="d3say" role="status" hidden></div><div class="d3stick"><i></i></div><button class="d3use y"></button>
  <div class="d3top"><div class="d3clock"></div><div class="d3acts"></div><div class="d3cost ivcost"></div></div><div class="d3dock" role="toolbar" aria-label="Forensic kit"></div><div class="d3card" role="status" hidden></div><div class="d3shot" hidden></div>
  <div class="d3sub" hidden></div><div class="d3fade"></div><div class="d3help" hidden></div><div class="d3flash"></div></div>
  <div class="d3replayui" hidden><div class="d3key"></div><div class="d3rep"></div></div><aside class="d3sheet" aria-label="Notebook" hidden></aside><div class="d3mid" role="dialog" aria-modal="true" hidden></div></div>`),ws=document.getElementById("d3"),On=lt("canvas"),Jr=Math.min(devicePixelRatio||1,Es?1.5:2),kn=new Vc({canvas:On,antialias:!0,powerPreference:"high-performance"}),kn.toneMapping=jo,kn.toneMappingExposure=1.02,kn.shadowMap.enabled=!0,kn.shadowMap.type=ks,kn.shadowMap.autoUpdate=!1,Ct=new tn(66,1,.05,260),Ct.rotation.order="YXZ",ji=new gs(9063935,0,9,.5,.7,1.2),ji.position.set(.15,-.15,0),ji.target.position.set(0,0,-4),Ct.add(ji,ji.target),ev(),addEventListener("resize",()=>vt&&ph()),av()}function ph(){let i=innerWidth,e=innerHeight;kn.setPixelRatio(Jr),kn.setSize(i,e,!1),Ct.aspect=i/e,Ct.fov=vt==="replay"?42:i<e?80:66,Ct.updateProjectionMatrix();let t=Math.tan(Ct.fov*Math.PI/360)*.42;Pi.position.set(t*Ct.aspect*(i<e?.6:.66),i<e?-t*.4:-t*.74,-.42),Pi.scale.setScalar(i<e?.78:1)}var eo=()=>kn.render(vt==="iv"?Rt.scene:mt.scene,Ct),Qi={},dp=[];function ev(){let i=(n,s)=>{let r=mn(),o=new wt({color:13212276,roughness:.8});dp.push(o),s(r),r.K(.021,.09,.012,-.075,.035,"#2c3846",[.9,0,-.12]),r.S(.026,0,-.03,.008,o,[.95,1.2,.8]);for(let a=0;a<4;a++)r.K(.0075,.022,-.02,-.012-a*.0145,.006,o,[0,0,1.45]);r.K(.0085,.026,.021,-.005,.006,o,[0,0,.35]),r.g.traverse(a=>{a.castShadow=!1,a.receiveShadow=!1}),r.g.visible=!1,Qi[n]=r.g,Pi.add(r.g)},e=new wt({color:12107716,metalness:.7,roughness:.3}),t=new wt({color:13625586,transparent:!0,opacity:.28,roughness:.03,side:Bt});i("examine",n=>{n.C(.008,.009,.1,0,0,0,"#2a1c12"),n.O(.042,.0045,0,.092,0,e),n.C(.041,.041,.002,0,.092,0,t,[Math.PI/2,0,0]),n.g.rotation.set(-.15,.25,-.2)}),i("photo",n=>{n.B(.12,.078,.045,-.045,.035,0,"#1b1c1f"),n.B(.04,.02,.035,-.045,.08,0,"#1b1c1f"),n.C(.027,.029,.05,-.045,.033,-.045,"#111214",[Math.PI/2,0,0]),n.B(.075,.048,.002,-.045,.034,.024,"#31424f"),n.B(.022,.012,.006,0,.078,0,"#c9402f")}),i("prints",n=>{n.C(.0055,.0055,.12,0,.02,0,"#1a1a1c"),n.C(.021,.007,.05,0,.1,0,"#e9e0cf"),n.S(.0215,0,.124,0,"#3a3634",[1,.5,1]),n.g.rotation.set(-.5,0,.35)}),i("uv",n=>{n.C(.013,.013,.11,0,0,-.01,"#141416",[Math.PI/2-.1,0,0]),n.C(.021,.014,.04,0,.006,-.08,"#26262a",[-Math.PI/2-.1,0,0]);let s=n.C(.018,.018,.003,0,.008,-.101,"#7a4dff",[Math.PI/2-.1,0,0]);s.material=new sn({color:10120191,toneMapped:!1})}),i("collect",n=>{n.B(.095,.125,.004,-.03,.05,0,new wt({color:13215610,roughness:.9}),[-.12,.15,.1]),n.B(.075,.03,.001,-.03,.07,.004,"#c8362b",[-.12,.15,.1]),n.B(.075,.045,.001,-.03,.028,.008,"#f1ead8",[-.12,.15,.1])}),Qi.bodyexam=Qi.examine,Qi.spatter=Qi.examine,Pi.position.set(.2,-.2,-.42),Ct.add(Pi)}function nr(){Ct.position.set(Ue.x,(vt==="iv"?Rt.eye():lp+(mt.hAt(Ue.x,Ue.z)||0))+(Ra?0:Math.sin(Ea*2)*.02)-(Nt&&Nt.p.y[1]<.5?Math.sin(Math.min(1,Nt.t/Nt.d)*Math.PI)*.45:0),Ue.z),Ct.rotation.set(Ue.pitch,Ue.yaw,0)}function fp(i){if(ad+=i,vt==="replay")return xp(i);if(!Ue.ui&&!Nt){let e=vt==="iv"?Rt:mt,t=(Jn.w||Jn.arrowup?1:0)-(Jn.s||Jn.arrowdown?1:0)-Ts.y,n=(Jn.d?1:0)-(Jn.a?1:0)+Ts.x;Ue.yaw+=((Jn.arrowleft?1:0)-(Jn.arrowright?1:0))*i*2.1,vt==="iv"&&Rt.seated&&(Math.hypot(t,n)>.3&&Rt.stand(),t=n=0);let s=Math.max(1,Math.hypot(t,n)),r=Jn.shift?3.9:2.5;t=t/s*r,n=n/s*r;let o=Math.cos(Ue.yaw),a=Math.sin(Ue.yaw),l=1-Math.exp(-i*11);js+=(n*o-t*a-js)*l,Qs+=(-n*a-t*o-Qs)*l;let c=Ue.x+js*i,h=Ue.z+Qs*i,u=Ue.x,d=Ue.z;e.free(c,Ue.z)?Ue.x=c:js=0,e.free(Ue.x,h)?Ue.z=h:Qs=0;let f=Math.hypot(Ue.x-u,Ue.z-d);Ea+=f*2.1,id+=f,id>.75&&(id=0,gn.step(vt==="iv"||mt.hard(Ue.x,Ue.z)))}if(vt==="iv"){Rt.update(i),nr(),np(),wa>0&&(wa-=i)<=0&&(lt(".d3say").hidden=!0);return}if(Nt){Nt.t+=i;let e=Math.min(1,Nt.t/Nt.d);lt(".d3ring .p").setAttribute("stroke-dasharray",`${e*100} 100`),e>=1&&sv()}Ji+=((Ue.tool==="uv"?1:0)-Ji)*(1-Math.exp(-i*6)),Ji<.002&&(Ji=0),ji.intensity=Ji*26,lt(".d3uv").style.opacity=Ji,nr(),mt.update(ad,i,Ji,Ct,Nt?null:Yt),np(),nv(),++tv%6===0&&pd(),wa>0&&(wa-=i)<=0&&(lt(".d3say").hidden=!0)}var tv=0;function nv(){let i=Qi[Nt?Nt.tool:Ue.tool];for(let s in Qi)Qi[s]!==i&&(Qi[s].visible=!1);i.visible=!0;let e=Nt?Nt.t:0,t=Ra?0:1;i.position.set(Math.sin(Ea)*.006*t+(Nt?.tool==="prints"?Math.sin(e*17)*.025-.06:Nt?-.05*Math.sin(Math.min(1,e/Nt.d)*Math.PI):0),Math.abs(Math.cos(Ea))*.006*t+(Nt?.035*Math.sin(Math.min(1,e/Nt.d)*Math.PI):0),Nt?-.05:0);let n=Ye.S.suit?4882384:13212276;for(let s of dp)s.color.set(n)}function dd(i){if(!vt)return;jr=requestAnimationFrame(dd);let e=(i-ch)/1e3;if(ch=i,!ld){let t=Math.min(e,.25);for(;t>1e-4&&vt;){let n=Math.min(t,.03333333333333333);fp(n),t-=n}if(!vt)return}e>.036&&e<1?ba++:ba=Math.max(0,ba-1),ba>45&&Jr>.6&&(Jr=Math.max(.6,Jr*.8),ba=0,ph(),Jr<1&&!j0&&(j0=!0,(vt==="iv"?Rt.scene:mt.scene).traverse(n=>{n.isPointLight&&(n.castShadow=!1)}))),ld||eo()}var iv=new U,ep=new Ko,tp=new Re,pp=(i,e,[t,n,s,r],[o,a],l)=>{let c=0,h=60;for(let[u,d,f,g]of[[i.x,e.x,t-l,n+l],[i.y,e.y,o-l,a+l],[i.z,e.z,s-l,r+l]]){if(Math.abs(d)<1e-7){if(u<f||u>g)return null;continue}let _=(f-u)/d,m=(g-u)/d;if(_>m&&([_,m]=[m,_]),c=Math.max(c,_),h=Math.min(h,m),c>h)return null}return c};function mp(i){if(vt==="iv")return Rt.aim(i);let e=Ct.position,t=null,n=1e9;for(let s of mt.picks){if(mt.distTo(s,Ue.x,Ue.z)>Yy+(s.y[0]>1.8?.8:0)||!mt.seen(s,Ue.x,Ue.z))continue;let r=(s.r[1]-s.r[0])*(s.r[3]-s.r[2])*(s.y[1]-s.y[0]),o=pp(e,i,s.r,s.y,r<.06?.1:.03),a;if(o!==null)a=o+r*.15;else{let l=s.x-e.x,c=s.cy-e.y,h=s.z-e.z,u=Math.hypot(l,c,h),d=(l*i.x+c*i.y+h*i.z)/u;if(d<.93)continue;a=5+(1-d)*30}a<n&&(n=a,t=s)}return t}function np(){if(Nt)return;Ct.updateMatrixWorld();let i=Ue.ui?null:mp(Ct.getWorldDirection(iv));i!==Yt&&(Yt=i,Ia(),ii())}var mh=i=>i?.o.role==="body"?[...sd,"bodyexam"]:i?.o.role==="struggle"?[...sd,"spatter"]:sd;function ii(){if(vt==="iv")return Rt.prompt(Yt);let i=lt(".d3prompt"),e=Ye.S,t=lt(".d3use");lt(".d3aim").classList.toggle("on",!!Yt),i.hidden=!Yt||!!Nt||Es&&!!no,t.disabled=!Yt;let n=e.phase==="scene";if(t.innerHTML=Ye.vi(n?Ue.tool:"examine",30)+(n?Ye.TOOLS[Ue.tool][0]:"Look"),!Yt)return;let s=e.used[Yt.id+Ue.tool];i.innerHTML=`<b>${Ye.esc(Yt.o.name)}</b><span>${n?s?`${Ye.TOOLS[Ue.tool][0]}: already done`:`${Es?"Tap":"E"}: ${hp[Ue.tool]} (${Ye.TOOLS[Ue.tool][1]} min)`:(Es?"Tap":"Press E")+" to see what you found here"}</span>`}function ip(i,e){tp.set(i/innerWidth*2-1,1-e/innerHeight*2),ep.setFromCamera(tp,Ct);let t=mp(ep.ray.direction);if(vt==="iv"&&Rt.busy)return Rt.skip();t?(Yt=t,Ia(),dh(t)):no&&to()}function dh(i=Yt){if(vt==="iv"){Ue.ui||Rt.use(i);return}let e=Ye.S;if(!i||Nt||Ue.ui)return;if(e.phase!=="scene")return hd(i);let t=mh(i).includes(Ue.tool)?Ue.tool:Ue.tool="examine";if(e.used[i.id+t])return t==="spatter"?fd():hd(i,t);to(),Nt={p:i,tool:t,t:0,d:Ra?.2:Zy[t]},io(),lt(".d3ring").hidden=!1,ii(),t==="prints"?gn.dust():t==="collect"?gn.zip():t==="uv"&&gn.hum()}function sv(){let{p:i,tool:e}=Nt,t=Ye.S,n=t.t;if(Nt=null,lt(".d3ring").hidden=!0,nr(),e==="photo"&&cd(i),t.sel=i.id,t.msg="",Ye.act(e),!vt)return;let s=lt(".d3cost");s&&(s.textContent=`\u2212${Ye.S.t-n} min`,s.classList.remove("go"),s.offsetWidth,s.classList.add("go")),e==="spatter"&&mt.role("struggle")&&["blunt","knife"].includes(t.c.weapon.kind)?fd():hd(i,e),e!=="photo"&&(lt(".d3shot").hidden=!0),Ia(),ii()}function cd(i){let e=Pi.visible;Pi.visible=!1;let t=[Ue.yaw,Ue.pitch,Ue.x,Ue.z];[Ue.x,Ue.z]=mt.viewSpot(i,Ue.x,Ue.z);let n=i.x-Ue.x,s=i.z-Ue.z,r=i.cy-lp-mt.hAt(Ue.x,Ue.z);Ue.yaw=Math.atan2(-n,-s),Ue.pitch=Math.atan2(r,Math.hypot(n,s)),nr();let o=Ct.fov;Ct.fov=innerWidth<innerHeight?80:56,Ct.updateProjectionMatrix(),eo();let a=document.createElement("canvas");a.width=360,a.height=270;let l=On.width,c=On.height,h=Math.min(l/4,c/3);a.getContext("2d").drawImage(On,(l-h*4)/2,(c-h*3)/2,h*4,h*3,0,0,360,270),Qr[i.id]=a.toDataURL("image/jpeg",.8),Ct.fov=o,Ct.updateProjectionMatrix(),[Ue.yaw,Ue.pitch,Ue.x,Ue.z]=t,nr(),Pi.visible=e,eo();let u=lt(".d3flash");u.classList.remove("go"),u.offsetWidth,Ra||u.classList.add("go");let d=lt(".d3shot"),f=d.cloneNode(!1);f.hidden=!1,f.innerHTML=`<img src="${Qr[i.id]}" alt="">${Ye.esc(i.o.name)}`,d.replaceWith(f),clearTimeout(cd.t),cd.t=setTimeout(()=>f.hidden=!0,3600)}var rv=i=>({examine:"Examine",photo:"Photograph",prints:"Dust for prints",uv:"UV light",collect:"Collect / swab",bodyexam:"Body exam",spatter:"Spatter analysis"})[i];function hd(i,e){let t=Ye.S,n=t.logs[i.id]||[],s=e?n.filter(c=>c.tool===rv(e)).at(-1):null,r=s?[s]:n.filter(c=>c.k!=="photo"&&c.k!=="none");if(e==="photo"){to();return}let o=t.phase==="scene"&&t.used[i.id+"examine"]?mh(i).filter(c=>!t.used[i.id+c]&&Ye.worth(i.o,c)):[],a=t.tents.indexOf(i.id)+1;no=i;let l=lt(".d3card").cloneNode(!1);lt(".d3card").replaceWith(l),l.hidden=!1,l.className="d3card "+(s?s.k:""),l.innerHTML=`<button class="cx" data-q="card" aria-label="Close">\xD7</button><h3>${Ye.esc(i.o.name)}</h3>${r.length?r.map(c=>`<p>${Ye.esc(c.t)}</p>`).join(""):"<p>Nothing was found here.</p>"}${s&&(s.k==="ev"||s.k==="clue"||s.k==="uv")&&a?`<span class="d3tag">${s.k==="ev"?"Evidence bagged. ":""}Marker ${a}</span>`:""}${o.length?`<div class="d3try">Worth trying: ${o.map(c=>Ye.TOOLS[c][0]).join(", ")}</div>`:""}`,ii()}function to(){no=null,lt(".d3card").hidden=!0}var gp='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg>';function sp(i){let e=(t,n,s,r)=>`<h3>${n}</h3><div class="d3row d3look" role="group" aria-label="${n}">${[[0,"Not inverted",s],[1,"Inverted",r]].map(([o,a,l])=>`<button data-look="${t}${o}" aria-pressed="${er[t]===!!o}">${a}<small>${l}</small></button>`).join("")}</div>`;Ca(`<h2>Controls</h2>${e("y","Looking up and down","Drag up to look up","Drag up to look down")}${e("x","Looking left and right","Drag right to look right","Drag right to look left")}<p class="d3keys">${Es?"Left thumb walks. Tap an object or press the round button to use your tool.":vt==="iv"?"<b>1 to 8</b> pick what to say, <b>E</b> say it or use what you aim at, <b>W A S D</b> get up and walk, <b>N</b> case file.":"<b>W A S D</b> walk, <b>Shift</b> hurry, <b>1 to 5</b> pick a tool, <b>E</b> use it, <b>N</b> notebook."}</p><div class="d3row"><button class="y" data-q="x">Done</button></div>`),i&&lt(`[data-look="${i}"]`).focus()}function Ca(i){Ue.ui=Ue.ui==="spat"?"spat":"mid",io();let e=lt(".d3mid");e.innerHTML=`<div>${i}</div>`,e.hidden=!1,e.querySelector("button")?.focus()}function fd(){let i=Ye.S,e=i.c.spat;Ue.ui="spat",Ca(`<h2>Where was the victim\u2019s head?</h2><p>Three stains, strung with red cord. They meet ${e.d} ft from the wall.</p><div class="d3st">${e.s.map((t,n)=>`<span>Stain ${n+1}: ${t}</span>`).join("")}</div><p>Angle = arcsin(width \xF7 length). Height \u2248 ${e.d} ft \xD7 tan(angle).</p>${i.spatAns==null?`<div class="d3opts">${[["1 ft","on the floor"],["3 ft","sitting or kneeling"],["5 ft","standing"]].map(([t,n],s)=>`<button data-a="spat" data-v="${s}">${t}<small>${n}</small></button>`).join("")}</div>`:`<p><b style="color:var(--${i.spatAns===2?"good":"bad"})">${i.spatAns===2?"Correct. About 5 ft: the victim was standing when struck.":"Off. The math puts the head about 5 ft up: standing."}</b></p><div class="d3row"><button class="y" data-q="x">See the strings</button></div>`}`)}function Kr(i,e){let t=lt(".d3say");t.innerHTML=i,t.hidden=!1,wa=e}function Aa(){if(vt==="iv"){Rt.hud(),Rt.dock();return}let i=Ye.S,e=i.c,t=i.phase==="scene",n=r=>Math.max(0,Math.min(100,(r-Ye.START)/(i.end-Ye.START)*100)),s=e.rain>Ye.START&&e.rain<i.end;lt(".d3clock").innerHTML=t?`<div class="d3r"><b>${Ye.clk(i.t)}</b><span>${i.t>=e.rain?"Raining":`Rain ~${Ye.clk(e.rain)}`}<br>Scene closes ${Ye.clk(i.end)}</span></div><div class="d3track"><i class="${i.t>=i.end-30?"late":""}" style="width:${n(i.t)}%"></i>${s?`<em style="left:${n(e.rain)}%"></em>`:""}</div><div class="d3cost"></div>`:`<div class="d3r"><b>${Ye.esc(e.sc.label)}</b><span>Looking back</span></div>`,lt(".d3acts").innerHTML=`${t&&!i.suit?`<button class="y" data-a="suit">${Ye.vi("suit",20)}Suit up <span class="lbl">(10 min)</span></button>`:""}<button data-q="book" aria-label="Notebook">${Ye.vi("list",20)}<span class="lbl">Notebook</span></button><button data-q="plan" aria-label="Floor plan">${Ye.vi("scene",20)}<span class="lbl">Floor plan</span></button><button data-q="controls" aria-label="Controls">${gp}<span class="lbl">Controls</span></button><button data-a="sound" aria-label="Sound ${i.sound?"on":"off"}">${Ye.vi(i.sound?"son":"soff",20)}</button>${t?'<button data-q="leave">Leave scene</button>':""}`,Ia(),ii(),pd()}function Ia(){if(vt==="iv")return Rt.dock();let i=Ye.S,e=lt(".d3dock");if(e.hidden=i.phase!=="scene",e.hidden)return;let t=mh(Yt);t.includes(Ue.tool)||(Ue.tool="examine"),lt(".d3vf").hidden=Ue.tool!=="photo",e.innerHTML=t.map((n,s)=>{let r=Yt&&i.used[Yt.id+n],o=Yt&&!r&&i.used[Yt.id+"examine"]&&Ye.worth(Yt.o,n);return`<button class="d3tool ${o?"hot":""} ${r?"used":""}" data-tool="${n}" aria-pressed="${Ue.tool===n}" aria-label="${hp[n]}, ${Ye.TOOLS[n][1]} minutes${o?", worth a look":""}"><kbd>${s+1}</kbd>${r?`<span class="ck">${Ye.vi("check",16)}</span>`:""}${Ye.vi(n,26)}${Ye.TOOLS[n][0]}<small>${Ye.TOOLS[n][1]} min</small></button>`}).join("")}function pd(){let i=Ye.S,e=i.c,t=Ue.x/Ks+470,n=Ue.z/Ks+320,s=mt.name==="motel"?830:650,r=1.6;lt(".d3map").innerHTML=`<svg viewBox="20 10 1190 ${s}"><path class="w" d="${e.sc.walls}"/>${mt.picks.map(o=>{let[a,l,c,h]=o.o.r,u=i.tents.indexOf(o.id)+1,d=i.phase==="scene"&&Ye.cued(o.o)&&!i.used[o.id+"examine"];return`<rect x="${a}" y="${l}" width="${c}" height="${h}" rx="4" fill="${u?"#2fa866":"#51677a"}" opacity=".8"/>${d?`<circle cx="${a+c/2}" cy="${l+h/2}" r="${14*r}" fill="#f5c518"/>`:""}`}).join("")}${Ki?`<circle cx="${Ki.x/Ks+470}" cy="${Ki.z/Ks+320}" r="${44+Math.sin(ad*6)*12}" fill="none" stroke="#f5c518" stroke-width="9"/>`:""}<path d="M0 -34L22 26L0 12L-22 26Z" fill="#ff5a4a" stroke="#fff" stroke-width="5" transform="translate(${t},${n}) rotate(${-Ue.yaw*180/Math.PI})"/></svg>`,Ki&&mt.distTo(Ki,Ue.x,Ue.z)<1.4&&(Ki=null)}function ud(){let i=Ye.S,e=Object.keys(Qr);Ue.ui="book",io();let t=lt(".d3sheet"),n=t.scrollTop;t.innerHTML=`<button data-q="x" style="float:right">Close</button><h2>Notebook</h2><p style="margin:0">First officer\u2019s notes. Tap one to mark it on the map:</p><div class="d3chips">${Ye.chips().map(s=>`<button data-go="${s.id}">${Ye.vi(s.ic,18)}${Ye.esc(s.t)}</button>`).join("")}</div>${e.length?`<h2>Your photos</h2><div class="d3photos">${e.map(s=>`<figure><img src="${Qr[s]}" alt="">${Ye.esc(mt.pick(s).o.name)}</figure>`).join("")}</div>`:""}${Ye.notebook().replace("Notebook</h2>","What you found</h2>").replaceAll('data-x="go"','data-go2="1"')}`,t.hidden=!1,t.scrollTop=n}function Ta(){Ue.ui=null,lt(".d3sheet").hidden=lt(".d3mid").hidden=!0,On.focus({preventScroll:!0}),ii()}function ov(i){Ki=mt.pick(i),Ta(),Kr(`${Ye.esc(Ki.o.name)} is circled on the map.`,4),pd()}function io(){for(let e in Jn)Jn[e]=!1;Ts.x=Ts.y=0,js=Qs=0;let i=lt(".d3stick i");i&&(i.style.transform="")}function rp(i){Nt||(Ue.tool=i,Ia(),ii(),gn.click())}function av(){ws.addEventListener("click",t=>{let n=t.target.closest("button");if(!n)return;let s=n.dataset.q;if(n.dataset.tool)return rp(n.dataset.tool);if(n.classList.contains("d3use"))return dh();if(n.dataset.go||n.dataset.go2)return t.stopPropagation(),ov(n.dataset.go||n.dataset.v);if(n.dataset.r)return od(n.dataset.r);if(n.dataset.look){er[n.dataset.look[0]]=n.dataset.look[1]==="1";try{localStorage.setItem(cp,JSON.stringify(er))}catch{}return sp(n.dataset.look)}if(n.dataset.iv==="out")return Ye.S.tab="sus",tr();if(n.dataset.iv)return t.stopPropagation(),Rt.button(n.dataset.iv);if(s==="card")to(),ii();else if(s==="x")Ta();else if(s==="controls")sp();else if(s==="book")Ue.ui==="book"?Ta():ud();else if(s==="plan")Ye.S.tab="notes",tr();else if(s==="lab")Ye.S.tab="lab",Ye.S.sel=null,tr(),scrollTo(0,0);else if(s==="leave"){let r=Ye.S,o=mt.picks.filter(a=>Ye.cued(a.o)&&!r.used[a.id+"examine"]).length;Ca(`<h2>Leave the scene?</h2><p>You can\u2019t collect anything after you go. ${o?`${o} marked spot${o===1?" is":"s are"} still unchecked`:"You checked every marked spot"}, and you have until ${Ye.clk(r.end)}.</p><div class="d3row"><button class="y" data-q="x">Keep working</button><button data-a="leave">Leave now</button></div>`)}}),document.addEventListener("keydown",t=>{if(!vt)return;let n=t.key.toLowerCase();if(!(t.ctrlKey||t.metaKey||t.altKey)){if(vt==="replay"){n==="escape"&&tr(),n==="arrowright"&&od("next"),n==="arrowleft"&&od("prev");return}if(Ue.ui){(n==="escape"||n==="n"&&Ue.ui==="book")&&(t.preventDefault(),Ta());return}if(/^(arrow|[wasd]$|shift)/.test(n)&&(Jn[n]=!0,n.startsWith("arrow")&&t.preventDefault()),!t.repeat){if(n==="e"&&(t.preventDefault(),dh()),n==="n"&&(vt==="iv"?Rt.busy||Rt.file():ud()),n==="escape"&&(to(),ii()),vt==="iv"){let s=/^[1-9]$/.test(n)&&Rt.slots()[+n-1];s&&Rt.select(s.k);return}if(/^[1-6]$/.test(n)){let s=mh(Yt)[+n-1];s&&rp(s)}}}}),document.addEventListener("keyup",t=>{Jn[t.key.toLowerCase()]=!1}),addEventListener("blur",()=>vt&&io()),On.addEventListener("pointerdown",t=>{if(!(!vt||Ue.ui)){On.focus({preventScroll:!0});try{On.setPointerCapture(t.pointerId)}catch{}if(lt(".d3help").hidden=!0,vt!=="replay"&&t.pointerType==="touch"&&!An&&t.clientX<innerWidth*.45&&t.clientY>innerHeight*.5){let n=lt(".d3stick").getBoundingClientRect();return An={id:t.pointerId,x:n.left+n.width/2,y:n.top+n.height/2,sx:t.clientX,sy:t.clientY,d:0,at:performance.now()},Math.hypot(t.clientX-An.x,t.clientY-An.y)>75&&(An.x=t.clientX,An.y=t.clientY),i(t)}Ii||={id:t.pointerId,x:t.clientX,y:t.clientY,d:0}}});let i=t=>{let n=(t.clientX-An.x)/44,s=(t.clientY-An.y)/44,r=Math.hypot(n,s);r>1&&(n/=r,s/=r),Ts.x=Math.abs(n)<.12?0:n,Ts.y=Math.abs(s)<.12?0:s,lt(".d3stick i").style.transform=`translate(${n*33}px,${s*33}px)`};On.addEventListener("pointermove",t=>{if(An?.id===t.pointerId)return An.d=Math.max(An.d,Math.hypot(t.clientX-An.sx,t.clientY-An.sy)),i(t);if(Ii?.id!==t.pointerId)return;let n=t.clientX-Ii.x,s=t.clientY-Ii.y;if(Ii.x=t.clientX,Ii.y=t.clientY,Ii.d+=Math.hypot(n,s),vt==="replay"){es&&(es.yaw-=n*.006);return}if(Nt)return;let r=t.pointerType==="touch"?.0056:.0042;Ue.yaw+=n*r*(er.x?1:-1),Ue.pitch=Math.max(-1.3,Math.min(1.1,Ue.pitch+s*r*(er.y?1:-1)))});let e=(t,n)=>{if(An?.id===t.pointerId){let s=An;An=null,Ts.x=Ts.y=0,lt(".d3stick i").style.transform="",n&&s.d<7&&performance.now()-s.at<220&&ip(t.clientX,t.clientY)}else if(Ii?.id===t.pointerId){let s=Ii;Ii=null,n&&s.d<7&&t.pointerType==="touch"&&vt!=="replay"&&!Ue.ui&&ip(t.clientX,t.clientY)}};On.addEventListener("pointerup",t=>e(t,!0)),On.addEventListener("pointercancel",t=>e(t,!1))}function lv(){let i=Ye.S,e=i.c,t=e.sus[e.k],n=e.weapon.kind,s=p=>{let x=mt.role(p);return[x.fx,x.fz]},r=s("contact"),o=mt.freeNear(r[0]+.75,r[1]+.1),a=[mt.start.x,mt.start.z],l=[mt.body.x,mt.body.z],c=[mt.body.fx,mt.body.fz];mt.replay();let h=(p,x)=>new wt({color:p,emissive:p,emissiveIntensity:.45,transparent:!0,opacity:x,roughness:.6}),u=Ms({ghost:h(14696495,.92)}),d=Ms({ghost:h(12574975,.92)});mt.scene.add(u,d),ji.intensity=0;let f=a,g=o,_=!1;es={steps:e.tl.filter(p=>p.ok).sort((p,x)=>p.o-x.o).map(({t:p})=>{let x={text:p,k:[f],v:[g],down0:_,down:_},M=(...T)=>{for(let N of T)x.k.push(...mt.route(...f,...N)),f=N},S=T=>{x.v.push(...mt.route(...g,...T)),g=T},R=T=>mt.freeNear(T[0]-.55,T[1]-.35);if(/arrives/.test(p))M(r);else if(/argument/.test(p))x.shake=1;else if(/slips a sedative/.test(p))x.shake=.4,x.fall=1,S(c);else if(/is attacked|is shot/.test(p)){let T=s("struggle");S(T),M(R(T)),x.fall=1,x.flash=1}else/washes up/.test(p)&&M(s("cleanup")),/hides|drops/.test(p)&&M(s("weaponHide")),/broken from inside/.test(p)&&M(s("stage")),/note left|left beside/.test(p)&&M(c,s("docs")),/body is moved/.test(p)&&M(c),/wipes down/.test(p)&&M(s("contact"),s("struggle")),/leaves through|flees/.test(p)&&M(a);return x.fall&&(_=!0,g=l),x.down=_,x.kl=op(x.k),x.vl=op(x.v),x.d=Math.max(2.6,Math.max(x.kl,x.vl)/1.9+1.4)+(x.fall?1.6:0),x}),i:0,t:0,k:u,v:d,play:!0,yaw:0,zoom:innerWidth<innerHeight?27:15.5,cx:0,cz:0,body:l},lt(".d3key").innerHTML=`<div><i style="background:#e0402f"></i>${Ye.esc(t.name)}</div><div><i style="background:#bfe0ff"></i>${Ye.esc(e.victim)}</div>`,Ct.fov=42,Ct.updateProjectionMatrix(),fh(),xp(0)}var op=i=>{let e=0;for(let t=1;t<i.length;t++)e+=Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]);return e};function ap(i,e){for(let t=1;t<i.length;t++){let n=Math.hypot(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1]);if(e<=n&&n>0){let s=e/n;return[i[t-1][0]+(i[t][0]-i[t-1][0])*s,i[t-1][1]+(i[t][1]-i[t-1][1])*s,Math.atan2(i[t][0]-i[t-1][0],i[t][1]-i[t-1][1])]}e-=n}return[...i.at(-1),null]}function xp(i){let e=es;if(!e)return;let t=e.steps[e.i];e.play&&(e.t+=i);let n=e.t,s=ap(t.k,n*1.9),r=ap(t.v,n*1.9),o=Math.max(t.kl,t.vl)/1.9,a=t.fall?Math.max(0,Math.min(1,(n-o-.5)/.7)):t.down0?1:0,l=t.shake&&n<3?Math.sin(n*13)*.035*t.shake:0;e.k.position.set(s[0]+l,Math.abs(Math.sin(n*9))*(s[2]!==null?.03:0),s[1]);let c=t.down0?e.body[0]:r[0]+(e.body[0]-r[0])*a,h=t.down0?e.body[1]:r[1]+(e.body[1]-r[1])*a;e.v.position.set(c-l+a*.8,a*.15,h);let u=Math.atan2(c-s[0],h-s[1]);if(e.k.rotation.y=s[2]??(t.down0?e.k.rotation.y:u),e.v.rotation.set(0,r[2]??u+Math.PI,0),a&&(e.v.rotation.set(-Math.PI/2*a,0,Math.PI/2*a,"YXZ"),a===1&&e.v.quaternion.setFromRotationMatrix(new Mt().makeBasis(new U(0,0,-1),new U(-1,0,0),new U(0,1,0)))),t.flash&&n>o+.3&&n-i<=o+.3&&i){let _=lt(".d3flash");_.parentElement.hidden||_.classList.add("go"),gn.bad()}let d=1-Math.exp(-(i||9)*1.6),f=Math.max(-5,Math.min(5,s[0]))*.45,g=s[1]*.35+.4;e.cx+=(f-e.cx)*d,e.cz+=(g-e.cz)*d,Ct.position.set(e.cx+Math.sin(e.yaw)*e.zoom*.52,e.zoom*.86,e.cz+Math.cos(e.yaw)*e.zoom*.52),Ct.lookAt(e.cx,0,e.cz),e.play&&n>t.d&&(e.i<e.steps.length-1?(e.i++,e.t=0,fh()):(e.play=!1,fh()))}function fh(){let i=es;lt(".d3rep").innerHTML=`<div class="d3bar">${i.steps.map((e,t)=>`<i class="${t<=i.i?"on":""}"></i>`).join("")}</div><p>${Ye.esc(i.steps[i.i].text)}.</p><div class="d3row"><button data-r="prev" ${i.i?"":"disabled"}>Back</button><button data-r="play">${i.play?"Pause":i.i===i.steps.length-1&&i.t>i.steps[i.i].d?"Play again":"Play"}</button><button data-r="next" ${i.i<i.steps.length-1?"":"disabled"}>Next</button><button class="y" data-r="close">Close</button></div>`}function od(i){let e=es;if(e){if(i==="close")return tr();i==="play"&&(!e.play&&e.i===e.steps.length-1&&e.t>e.steps[e.i].d&&(e.i=0,e.t=0),e.play=!e.play),i==="next"&&e.i<e.steps.length-1&&(e.i++,e.t=0),i==="prev"&&e.i&&(e.i--,e.t=0),fh()}}window.__d3={get IV(){return Rt},get mode(){return vt},get W(){return mt},st:Ue,get target(){return Yt},get rep(){return es},get camera(){return Ct},get info(){return kn.info},manual(i){ld=i},advance(i){for(let e=0;e<i/33&&vt;e++)fp(1/30)},draw:eo,use:dh,get shots(){return Qr}};export{kM as open,BM as sync};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
