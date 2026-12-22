(()=>{var gr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},L0=0,Gf=1,I0=2;var Vf=1,ed=2,ds=3,Vi=0,Dn=1,Dt=2,Hs=0,Wr=1,oo=2,Wf=3,Xf=4,k0=5,ar=100,D0=101,B0=102,N0=103,F0=104,U0=200,O0=201,z0=202,H0=203,Cu=204,Ru=205,G0=206,V0=207,W0=208,X0=209,q0=210,Y0=211,j0=212,K0=213,Z0=214,td=0,nd=1,id=2,Xr=3,sd=4,rd=5,od=6,ad=7,Wl=0,J0=1,$0=2,Gs=0,Q0=1,ex=2,tx=3,nx=4,ix=5,sx=6,rx=7,Lf="attached",ox="detached",qf=300,ao=301,lo=302,ld=303,cd=304,Xl=306,ss=1e3,ns=1001,la=1002,en=1003,ud=1004;var hs=1005;var qn=1006,va=1007;var Xi=1008;var qi=1009,Yf=1010,jf=1011,Ma=1012,dd=1013,_r=1014,Mi=1015,wa=1016,hd=1017,fd=1018,Sa=1020,Kf=35902,Zf=35899,Jf=1021,$f=1022,hi=1023,ca=1026,Ta=1027,pd=1028,md=1029,Qf=1030,gd=1031;var xd=1033,ql=33776,Yl=33777,jl=33778,Kl=33779,_d=35840,yd=35841,bd=35842,vd=35843,Md=36196,wd=37492,Sd=37496,Td=37808,Ad=37809,Ed=37810,Cd=37811,Rd=37812,Pd=37813,Ld=37814,Id=37815,kd=37816,Dd=37817,Bd=37818,Nd=37819,Fd=37820,Ud=37821,Od=36492,zd=36494,Hd=36495,Gd=36283,Vd=36284,Wd=36285,Xd=36286;var qr=2300,Yr=2301,Eu=2302,If=2400,kf=2401,Df=2402,ax=2500;var ep=0,Zl=1,Aa=2,lx=3200,cx=3201;var Jl=0,ux=1,Vs="",Qt="srgb",Pn="srgb-linear",_l="linear",Pt="srgb";var Is=7680,tp=7681;var np=517;var yl=519,dx=512,hx=513,fx=514,ip=515,px=516,mx=517,gx=518,xx=519,Pu=35044,sp=35048;var rp="300 es",Hi=2e3,bl=2001;var rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wg=1234567,oa=Math.PI/180,jr=180/Math.PI;function Gi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function op(n,e){return(n%e+e)%e}function hb(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function fb(n,e,t){return n!==e?(t-n)/(e-n):0}function ml(n,e,t){return(1-t)*n+t*e}function pb(n,e,t,i){return ml(n,e,1-Math.exp(-t*i))}function mb(n,e=1){return e-Math.abs(op(n,e*2)-e)}function gb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function xb(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function _b(n,e){return n+Math.floor(Math.random()*(e-n+1))}function yb(n,e){return n+Math.random()*(e-n)}function bb(n){return n*(.5-Math.random())}function vb(n){n!==void 0&&(Wg=n);let e=Wg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mb(n){return n*oa}function wb(n){return n*jr}function Sb(n){return(n&n-1)===0&&n!==0}function Tb(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ab(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Eb(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $l={DEG2RAD:oa,RAD2DEG:jr,generateUUID:Gi,clamp:st,euclideanModulo:op,mapLinear:hb,inverseLerp:fb,lerp:ml,damp:pb,pingpong:mb,smoothstep:gb,smootherstep:xb,randInt:_b,randFloat:yb,randFloatSpread:bb,seededRandom:vb,degToRad:Mb,radToDeg:wb,isPowerOfTwo:Sb,ceilPowerOfTwo:Tb,floorPowerOfTwo:Ab,setQuaternionFromProperEuler:Eb,normalize:Rt,denormalize:zi},pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==h||l!==f||u!==g){let m=1-a,p=c*h+l*f+u*g+d*x,v=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),R=Math.atan2(T,p*v);m=Math.sin(m*R)/T,a=Math.sin(a*R)/T}let _=a*v;if(c=c*m+h*_,l=l*m+f*_,u=u*m+g*_,d=d*m+x*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $h.copy(this).projectOnVector(e),this.sub($h)}reflect(e){return this.sub($h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$h=new F,Xg=new Mn,nt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],M=s[4],_=s[7],T=s[2],R=s[5],B=s[8];return r[0]=o*x+a*v+c*T,r[3]=o*m+a*M+c*R,r[6]=o*p+a*_+c*B,r[1]=l*x+u*v+d*T,r[4]=l*m+u*M+d*R,r[7]=l*p+u*_+d*B,r[2]=h*x+f*v+g*T,r[5]=h*m+f*M+g*R,r[8]=h*p+f*_+g*B,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qh.makeScale(e,t)),this}rotate(e){return this.premultiply(Qh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Qh=new nt;function ap(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _x(){let n=ua("canvas");return n.style.display="block",n}var qg={};function da(n){n in qg||(qg[n]=!0,console.warn(n))}function yx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Yg=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jg=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cb(){let n={enabled:!0,workingColorSpace:Pn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=aa(s.r),s.g=aa(s.g),s.b=aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?_l:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return da("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return da("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pn]:{primaries:e,whitePoint:i,transfer:_l,toXYZ:Yg,fromXYZ:jg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:Yg,fromXYZ:jg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),n}var dt=Cb();function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function aa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Go,Lu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Go===void 0&&(Go=ua("canvas")),Go.width=e.width,Go.height=e.height;let s=Go.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Go}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ks(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ks(t[i]/255)*255):t[i]=ks(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rb=0,lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=Gi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ef(s[o].image)):r.push(ef(s[o]))}else r=ef(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ef(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pb=0,tf=new F,fn=class n extends rs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ns,s=ns,r=qn,o=Xi,a=hi,c=qi,l=n.DEFAULT_ANISOTROPY,u=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Gi(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(tf).x}get height(){return this.source.getSize(tf).y}get depth(){return this.source.getSize(tf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case ns:e.x=e.x<0?0:1;break;case la:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case ns:e.y=e.y<0?0:1;break;case la:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=qf;fn.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,_=(f+1)/2,T=(p+1)/2,R=(u+h)/4,B=(d+x)/4,k=(g+m)/4;return M>_&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=R/i,r=B/i):_>T?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=R/s,r=k/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=B/r,s=k/r),this.set(i,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Iu=class extends rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},os=class extends Iu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},vl=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ku=class extends fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zc.copy(i.boundingBox)),Zc.applyMatrix4(e.matrixWorld),this.union(Zc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sl),Jc.subVectors(this.max,sl),Vo.subVectors(e.a,sl),Wo.subVectors(e.b,sl),Xo.subVectors(e.c,sl),tr.subVectors(Wo,Vo),nr.subVectors(Xo,Wo),zr.subVectors(Vo,Xo);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-zr.z,zr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,zr.z,0,-zr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-zr.y,zr.x,0];return!nf(t,Vo,Wo,Xo,Jc)||(t=[1,0,0,0,1,0,0,0,1],!nf(t,Vo,Wo,Xo,Jc))?!1:($c.crossVectors(tr,nr),t=[$c.x,$c.y,$c.z],nf(t,Vo,Wo,Xo,Jc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},As=[new F,new F,new F,new F,new F,new F,new F,new F],Fi=new F,Zc=new un,Vo=new F,Wo=new F,Xo=new F,tr=new F,nr=new F,zr=new F,sl=new F,Jc=new F,$c=new F,Hr=new F;function nf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hr.fromArray(n,r);let a=s.x*Math.abs(Hr.x)+s.y*Math.abs(Hr.y)+s.z*Math.abs(Hr.z),c=e.dot(Hr),l=t.dot(Hr),u=i.dot(Hr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Lb=new un,rl=new F,sf=new F,Ln=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);let t=rl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(rl,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(sf)),this.expandByPoint(rl.copy(e.center).sub(sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Es=new F,rf=new F,Qc=new F,ir=new F,of=new F,eu=new F,af=new F,yi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){rf.copy(e).add(t).multiplyScalar(.5),Qc.copy(t).sub(e).normalize(),ir.copy(this.origin).sub(rf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qc),a=ir.dot(this.direction),c=-ir.dot(Qc),l=ir.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rf).addScaledVector(Qc,h),f}intersectSphere(e,t){Es.subVectors(e.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,i,s,r){of.subVectors(t,e),eu.subVectors(i,e),af.crossVectors(of,eu);let o=this.direction.dot(af),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ir.subVectors(this.origin,e);let c=a*this.direction.dot(eu.crossVectors(ir,eu));if(c<0)return null;let l=a*this.direction.dot(of.cross(ir));if(l<0||c+l>o)return null;let u=-a*ir.dot(af);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class n{constructor(e,t,i,s,r,o,a,c,l,u,d,h,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,h,f,g,x,m)}set(e,t,i,s,r,o,a,c,l,u,d,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/qo.setFromMatrixColumn(e,0).length(),r=1/qo.setFromMatrixColumn(e,1).length(),o=1/qo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ib,e,kb)}lookAt(e,t,i){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),sr.crossVectors(i,ai),sr.lengthSq()===0&&(Math.abs(i.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),sr.crossVectors(i,ai)),sr.normalize(),tu.crossVectors(ai,sr),s[0]=sr.x,s[4]=tu.x,s[8]=ai.x,s[1]=sr.y,s[5]=tu.y,s[9]=ai.y,s[2]=sr.z,s[6]=tu.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],M=i[7],_=i[11],T=i[15],R=s[0],B=s[4],k=s[8],w=s[12],C=s[1],A=s[5],N=s[9],P=s[13],y=s[2],L=s[6],I=s[10],z=s[14],O=s[3],j=s[7],K=s[11],ee=s[15];return r[0]=o*R+a*C+c*y+l*O,r[4]=o*B+a*A+c*L+l*j,r[8]=o*k+a*N+c*I+l*K,r[12]=o*w+a*P+c*z+l*ee,r[1]=u*R+d*C+h*y+f*O,r[5]=u*B+d*A+h*L+f*j,r[9]=u*k+d*N+h*I+f*K,r[13]=u*w+d*P+h*z+f*ee,r[2]=g*R+x*C+m*y+p*O,r[6]=g*B+x*A+m*L+p*j,r[10]=g*k+x*N+m*I+p*K,r[14]=g*w+x*P+m*z+p*ee,r[3]=v*R+M*C+_*y+T*O,r[7]=v*B+M*A+_*L+T*j,r[11]=v*k+M*N+_*I+T*K,r[15]=v*w+M*P+_*z+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*a*h+i*l*h+s*a*f-i*c*f)+x*(+t*c*f-t*l*h+r*o*h-s*o*f+s*l*u-r*c*u)+m*(+t*l*d-t*a*f-r*o*d+i*o*f+r*a*u-i*l*u)+p*(-s*a*u-t*c*d+t*a*h+s*o*d-i*o*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],v=d*m*l-x*h*l+x*c*f-a*m*f-d*c*p+a*h*p,M=g*h*l-u*m*l-g*c*f+o*m*f+u*c*p-o*h*p,_=u*x*l-g*d*l+g*a*f-o*x*f-u*a*p+o*d*p,T=g*d*c-u*x*c-g*a*h+o*x*h+u*a*m-o*d*m,R=t*v+i*M+s*_+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return e[0]=v*B,e[1]=(x*h*r-d*m*r-x*s*f+i*m*f+d*s*p-i*h*p)*B,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*B,e[3]=(d*c*r-a*h*r-d*s*l+i*h*l+a*s*f-i*c*f)*B,e[4]=M*B,e[5]=(u*m*r-g*h*r+g*s*f-t*m*f-u*s*p+t*h*p)*B,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*B,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*f+t*c*f)*B,e[8]=_*B,e[9]=(g*d*r-u*x*r-g*i*f+t*x*f+u*i*p-t*d*p)*B,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*B,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*f-t*a*f)*B,e[12]=T*B,e[13]=(u*x*s-g*d*s+g*i*h-t*x*h-u*i*m+t*d*m)*B,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*B,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*h+t*a*h)*B,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,g=r*d,x=o*u,m=o*d,p=a*d,v=c*l,M=c*u,_=c*d,T=i.x,R=i.y,B=i.z;return s[0]=(1-(x+p))*T,s[1]=(f+_)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(f-_)*R,s[5]=(1-(h+p))*R,s[6]=(m+v)*R,s[7]=0,s[8]=(g+M)*B,s[9]=(m-v)*B,s[10]=(1-(h+x))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=qo.set(s[0],s[1],s[2]).length(),o=qo.set(s[4],s[5],s[6]).length(),a=qo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ui.copy(this);let l=1/r,u=1/o,d=1/a;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=d,Ui.elements[9]*=d,Ui.elements[10]*=d,t.setFromRotationMatrix(Ui),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Hi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Hi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===bl)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Hi,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Hi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===bl)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},qo=new F,Ui=new Fe,Ib=new F(0,0,0),kb=new F(1,1,1),sr=new F,tu=new F,ai=new F,Kg=new Fe,Zg=new Mn,ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zg.setFromEuler(this),this.setFromQuaternion(Zg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Db=0,Jg=new F,Yo=new Mn,Cs=new Fe,nu=new F,ol=new F,Bb=new F,Nb=new Mn,$g=new F(1,0,0),Qg=new F(0,1,0),e0=new F(0,0,1),t0={type:"added"},Fb={type:"removed"},jo={type:"childadded",child:null},lf={type:"childremoved",child:null},Xt=class n extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new ci,i=new Mn,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new nt}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yo.setFromAxisAngle(e,t),this.quaternion.multiply(Yo),this}rotateOnWorldAxis(e,t){return Yo.setFromAxisAngle(e,t),this.quaternion.premultiply(Yo),this}rotateX(e){return this.rotateOnAxis($g,e)}rotateY(e){return this.rotateOnAxis(Qg,e)}rotateZ(e){return this.rotateOnAxis(e0,e)}translateOnAxis(e,t){return Jg.copy(e).applyQuaternion(this.quaternion),this.position.add(Jg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($g,e)}translateY(e){return this.translateOnAxis(Qg,e)}translateZ(e){return this.translateOnAxis(e0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nu.copy(e):nu.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(ol,nu,this.up):Cs.lookAt(nu,ol,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),Yo.setFromRotationMatrix(Cs),this.quaternion.premultiply(Yo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(t0),jo.child=e,this.dispatchEvent(jo),jo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fb),lf.child=e,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(t0),jo.child=e,this.dispatchEvent(jo),jo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,e,Bb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,Nb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new F(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new F,Rs=new F,cf=new F,Ps=new F,Ko=new F,Zo=new F,n0=new F,uf=new F,df=new F,hf=new F,ff=new yt,pf=new yt,mf=new yt,ts=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Oi.subVectors(e,t),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Oi.subVectors(s,t),Rs.subVectors(i,t),cf.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(Rs),c=Oi.dot(cf),l=Rs.dot(Rs),u=Rs.dot(cf),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ps.x),c.addScaledVector(o,Ps.y),c.addScaledVector(a,Ps.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return ff.setScalar(0),pf.setScalar(0),mf.setScalar(0),ff.fromBufferAttribute(e,t),pf.fromBufferAttribute(e,i),mf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ff,r.x),o.addScaledVector(pf,r.y),o.addScaledVector(mf,r.z),o}static isFrontFacing(e,t,i,s){return Oi.subVectors(i,t),Rs.subVectors(e,t),Oi.cross(Rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),Oi.cross(Rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Ko.subVectors(s,i),Zo.subVectors(r,i),uf.subVectors(e,i);let c=Ko.dot(uf),l=Zo.dot(uf);if(c<=0&&l<=0)return t.copy(i);df.subVectors(e,s);let u=Ko.dot(df),d=Zo.dot(df);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ko,o);hf.subVectors(e,r);let f=Ko.dot(hf),g=Zo.dot(hf);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Zo,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return n0.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(n0,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector(Ko,o).addScaledVector(Zo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},iu={h:0,s:0,l:0};function gf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=op(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=gf(o,r,e+1/3),this.g=gf(o,r,e),this.b=gf(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let i=bx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return dt.workingToColorSpace(Un.copy(this),e),Math.round(st(Un.r*255,0,255))*65536+Math.round(st(Un.g*255,0,255))*256+Math.round(st(Un.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Un.copy(this),t);let i=Un.r,s=Un.g,r=Un.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Qt){dt.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,s=Un.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(iu);let i=ml(rr.h,iu.h,t),s=ml(rr.s,iu.s,t),r=ml(rr.l,iu.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new _e;_e.NAMES=bx;var Ub=0,In=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Wr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Ru,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Is,this.stencilZFail=Is,this.stencilZPass=Is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==Vi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Cu&&(i.blendSrc=this.blendSrc),this.blendDst!==Ru&&(i.blendDst=this.blendDst),this.blendEquation!==ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Is&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Is&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Is&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ln=new F,su=new pe,Ob=0,Wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ob++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pu,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)su.fromBufferAttribute(this,t),su.applyMatrix3(e),this.setXY(t,su.x,su.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pu&&(e.usage=this.usage),e}};var Ml=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var wl=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},zb=0,_i=new Fe,xf=new Xt,Jo=new F,li=new un,al=new un,vn=new F,ht=class n extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ap(e)?wl:Ml)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return xf.lookAt(e),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jo).negate(),this.translate(Jo.x,Jo.y,Jo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(vn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(vn),vn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(vn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];al.setFromBufferAttribute(a),this.morphTargetsRelative?(vn.addVectors(li.min,al.min),li.expandByPoint(vn),vn.addVectors(li.max,al.max),li.expandByPoint(vn)):(li.expandByPoint(al.min),li.expandByPoint(al.max))}li.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)vn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)vn.fromBufferAttribute(a,l),c&&(Jo.fromBufferAttribute(e,l),vn.add(Jo)),s=Math.max(s,i.distanceToSquared(vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let k=0;k<i.count;k++)a[k]=new F,c[k]=new F;let l=new F,u=new F,d=new F,h=new pe,f=new pe,g=new pe,x=new F,m=new F;function p(k,w,C){l.fromBufferAttribute(i,k),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,C),h.fromBufferAttribute(r,k),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,C),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(A),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(A),a[k].add(x),a[w].add(x),a[C].add(x),c[k].add(m),c[w].add(m),c[C].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let k=0,w=v.length;k<w;++k){let C=v[k],A=C.start,N=C.count;for(let P=A,y=A+N;P<y;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new F,_=new F,T=new F,R=new F;function B(k){T.fromBufferAttribute(s,k),R.copy(T);let w=a[k];M.copy(w),M.sub(T.multiplyScalar(T.dot(w))).normalize(),_.crossVectors(R,w);let A=_.dot(c[k])<0?-1:1;o.setXYZW(k,M.x,M.y,M.z,A)}for(let k=0,w=v.length;k<w;++k){let C=v[k],A=C.start,N=C.count;for(let P=A,y=A+N;P<y;P+=3)B(e.getX(P+0)),B(e.getX(P+1)),B(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,d=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vn.fromBufferAttribute(e,t),vn.normalize(),e.setXYZ(t,vn.x,vn.y,vn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new Wt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},i0=new Fe,Gr=new yi,ru=new Ln,s0=new F,ou=new F,au=new F,lu=new F,_f=new F,cu=new F,r0=new F,uu=new F,At=class extends Xt{constructor(e=new ht,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){cu.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(_f.fromBufferAttribute(d,e),o?cu.addScaledVector(_f,u):cu.addScaledVector(_f.sub(t),u))}t.add(cu)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ru.copy(i.boundingSphere),ru.applyMatrix4(r),Gr.copy(e.ray).recast(e.near),!(ru.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(ru,s0)===null||Gr.origin.distanceToSquared(s0)>(e.far-e.near)**2))&&(i0.copy(r).invert(),Gr.copy(e.ray).applyMatrix4(i0),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=M;_<T;_+=3){let R=a.getX(_),B=a.getX(_+1),k=a.getX(_+2);s=du(this,p,e,i,l,u,d,R,B,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=du(this,o,e,i,l,u,d,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,T=M;_<T;_+=3){let R=_,B=_+1,k=_+2;s=du(this,p,e,i,l,u,d,R,B,k),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,M=m+1,_=m+2;s=du(this,o,e,i,l,u,d,v,M,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hb(n,e,t,i,s,r,o,a){let c;if(e.side===Dn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Vi,a),c===null)return null;uu.copy(a),uu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(uu);return l<t.near||l>t.far?null:{distance:l,point:uu.clone(),object:n}}function du(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,ou),n.getVertexPosition(c,au),n.getVertexPosition(l,lu);let u=Hb(n,e,t,i,ou,au,lu,r0);if(u){let d=new F;ts.getBarycoord(r0,ou,au,lu,d),s&&(u.uv=ts.getInterpolatedAttribute(s,a,c,l,d,new pe)),r&&(u.uv1=ts.getInterpolatedAttribute(r,a,c,l,d,new pe)),o&&(u.normal=ts.getInterpolatedAttribute(o,a,c,l,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new F,materialIndex:0};ts.getNormal(ou,au,lu,h.normal),u.face=h,u.barycoord=d}return u}var dn=class n extends ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(d,2));function g(x,m,p,v,M,_,T,R,B,k,w){let C=_/B,A=T/k,N=_/2,P=T/2,y=R/2,L=B+1,I=k+1,z=0,O=0,j=new F;for(let K=0;K<I;K++){let ee=K*A-P;for(let J=0;J<L;J++){let se=J*C-N;j[x]=se*v,j[m]=ee*M,j[p]=y,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=R>0?1:-1,u.push(j.x,j.y,j.z),d.push(J/B),d.push(1-K/k),z+=1}}for(let K=0;K<k;K++)for(let ee=0;ee<B;ee++){let J=h+ee+L*K,se=h+ee+L*(K+1),oe=h+(ee+1)+L*(K+1),he=h+(ee+1)+L*K;c.push(J,se,he),c.push(se,oe,he),O+=6}a.addGroup(f,O,w),f+=O,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function co(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=co(n[t]);for(let s in i)e[s]=i[s]}return e}function Gb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var vx={clone:co,merge:On},Vb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vb,this.fragmentShader=Wb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=co(e.uniforms),this.uniformsGroups=Gb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sl=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},or=new F,o0=new pe,a0=new pe,cn=class extends Sl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return jr*2*Math.atan(Math.tan(oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,o0,a0),t.subVectors(a0,o0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$o=-90,Qo=1,Du=class extends Xt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn($o,Qo,e,t);s.layers=this.layers,this.add(s);let r=new cn($o,Qo,e,t);r.layers=this.layers,this.add(r);let o=new cn($o,Qo,e,t);o.layers=this.layers,this.add(o);let a=new cn($o,Qo,e,t);a.layers=this.layers,this.add(a);let c=new cn($o,Qo,e,t);c.layers=this.layers,this.add(c);let l=new cn($o,Qo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Tl=class extends fn{constructor(e=[],t=ao,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bu=class extends os{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Tl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new dn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Hs});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=qn),new Du(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},xt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xb={type:"move"},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var pa=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wn=new F,cr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=zi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),i=Rt(i,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zr=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ea,ll=new F,ta=new F,na=new F,ia=new pe,cl=new pe,Mx=new Fe,hu=new F,ul=new F,fu=new F,l0=new pe,yf=new pe,c0=new pe,ma=class extends Xt{constructor(e=new Zr){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Kr(t,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new cr(i,3,0,!1)),ea.setAttribute("uv",new cr(i,2,3,!1))}this.geometry=ea,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),Mx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-na.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;pu(hu.set(-.5,-.5,0),na,o,ta,s,r),pu(ul.set(.5,-.5,0),na,o,ta,s,r),pu(fu.set(.5,.5,0),na,o,ta,s,r),l0.set(0,0),yf.set(1,0),c0.set(1,1);let a=e.ray.intersectTriangle(hu,ul,fu,!1,ll);if(a===null&&(pu(ul.set(-.5,.5,0),na,o,ta,s,r),yf.set(0,1),a=e.ray.intersectTriangle(hu,fu,ul,!1,ll),a===null))return;let c=e.ray.origin.distanceTo(ll);c<e.near||c>e.far||t.push({distance:c,point:ll.clone(),uv:ts.getInterpolation(ll,hu,ul,fu,l0,yf,c0,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function pu(n,e,t,i,s,r){ia.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(cl.x=r*ia.x-s*ia.y,cl.y=s*ia.x+r*ia.y):cl.copy(ia),n.copy(e),n.x+=cl.x,n.y+=cl.y,n.applyMatrix4(Mx)}var u0=new F,d0=new yt,h0=new yt,qb=new F,f0=new Fe,mu=new F,bf=new Ln,p0=new Fe,vf=new yi,Al=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Lf,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new un),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mu),this.boundingBox.expandByPoint(mu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ln),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,mu),this.boundingSphere.expandByPoint(mu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bf.copy(this.boundingSphere),bf.applyMatrix4(s),e.ray.intersectsSphere(bf)!==!1&&(p0.copy(s).invert(),vf.copy(e.ray).applyMatrix4(p0),!(this.boundingBox!==null&&vf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,vf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Lf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ox?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;d0.fromBufferAttribute(s.attributes.skinIndex,e),h0.fromBufferAttribute(s.attributes.skinWeight,e),u0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=h0.getComponent(r);if(o!==0){let a=d0.getComponent(r);f0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(qb.copy(u0).applyMatrix4(f0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ga=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},El=class extends fn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=en,u=en,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},m0=new Fe,Yb=new Fe,Cl=class n{constructor(e=[],t=[]){this.uuid=Gi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Fe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Yb;m0.multiplyMatrices(a,t[r]),m0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new El(t,e,e,hi,Mi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new ga),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ur=class extends Wt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sa=new Fe,g0=new Fe,gu=[],x0=new un,jb=new Fe,dl=new At,hl=new Ln,ui=class extends At{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,jb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sa),x0.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(x0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sa),hl.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(hl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(dl.geometry=this.geometry,dl.material=this.material,dl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(i),e.ray.intersectsSphere(hl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),g0.multiplyMatrices(i,sa),dl.matrixWorld=g0,dl.raycast(e,gu);for(let o=0,a=gu.length;o<a;o++){let c=gu[o];c.instanceId=r,c.object=this,t.push(c)}gu.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new El(new Float32Array(s*this.count),s,this.count,pd,Mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mf=new F,Kb=new F,Zb=new nt,Xn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Mf.subVectors(i,t).cross(Kb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Zb.getNormalMatrix(e),s=this.coplanarPoint(Mf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vr=new Ln,Jb=new pe(.5,.5),xu=new F,dr=class{constructor(e=new Xn,t=new Xn,i=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],M=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,f-u,p-g,T-v).normalize(),s[1].setComponents(l+o,f+u,p+g,T+v).normalize(),s[2].setComponents(l+a,f+d,p+x,T+M).normalize(),s[3].setComponents(l-a,f-d,p-x,T-M).normalize(),i)s[4].setComponents(c,h,m,_).normalize(),s[5].setComponents(l-c,f-h,p-m,T-_).normalize();else if(s[4].setComponents(l-c,f-h,p-m,T-_).normalize(),t===Hi)s[5].setComponents(l+c,f+h,p+m,T+_).normalize();else if(t===bl)s[5].setComponents(c,h,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=Jb.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(xu.x=s.normal.x>0?e.max.x:e.min.x,xu.y=s.normal.y>0?e.max.y:e.min.y,xu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hr=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nu=new F,Fu=new F,_0=new Fe,fl=new yi,_u=new Ln,wf=new F,y0=new F,Jr=class extends Xt{constructor(e=new ht,t=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Nu.fromBufferAttribute(t,s-1),Fu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Nu.distanceTo(Fu);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_u.copy(i.boundingSphere),_u.applyMatrix4(s),_u.radius+=r,e.ray.intersectsSphere(_u)===!1)return;_0.copy(s).invert(),fl.copy(e.ray).applyMatrix4(_0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),v=u.getX(x+1),M=yu(this,e,fl,c,p,v,x);M&&t.push(M)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=yu(this,e,fl,c,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=yu(this,e,fl,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=yu(this,e,fl,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yu(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Nu.fromBufferAttribute(a,s),Fu.fromBufferAttribute(a,r),t.distanceSqToSegment(Nu,Fu,wf,y0)>i)return;wf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(wf);if(!(l<e.near||l>e.far))return{distance:l,point:y0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var b0=new F,v0=new F,Ds=class extends Jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)b0.fromBufferAttribute(t,s),v0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+b0.distanceTo(v0);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$r=class extends Jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xa=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},M0=new Fe,Bf=new yi,bu=new Ln,vu=new F,Qr=class extends Xt{constructor(e=new ht,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bu.copy(i.boundingSphere),bu.applyMatrix4(s),bu.radius+=r,e.ray.intersectsSphere(bu)===!1)return;M0.copy(s).invert(),Bf.copy(e.ray).applyMatrix4(M0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let m=l.getX(g);vu.fromBufferAttribute(d,m),w0(vu,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,x=f;g<x;g++)vu.fromBufferAttribute(d,g),w0(vu,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function w0(n,e,t,i,s,r,o){let a=Bf.distanceSqToPoint(n);if(a<t){let c=new F;Bf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var eo=class extends fn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rl=class extends fn{constructor(e,t,i=_r,s,r,o,a=en,c=en,l,u=ca,d=1){if(u!==ca&&u!==Ta)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pl=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var to=class n extends ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new F,u=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},di=class n extends ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2));function v(){let _=new F,T=new F,R=0,B=(t-e)/i;for(let k=0;k<=r;k++){let w=[],C=k/r,A=C*(t-e)+e;for(let N=0;N<=s;N++){let P=N/s,y=P*c+a,L=Math.sin(y),I=Math.cos(y);T.x=A*L,T.y=-C*i+m,T.z=A*I,d.push(T.x,T.y,T.z),_.set(L,B,I).normalize(),h.push(_.x,_.y,_.z),f.push(P,1-C),w.push(g++)}x.push(w)}for(let k=0;k<s;k++)for(let w=0;w<r;w++){let C=x[w][k],A=x[w+1][k],N=x[w+1][k+1],P=x[w][k+1];(e>0||w!==0)&&(u.push(C,A,P),R+=3),(t>0||w!==r-1)&&(u.push(A,N,P),R+=3)}l.addGroup(p,R,0),p+=R}function M(_){let T=g,R=new pe,B=new F,k=0,w=_===!0?e:t,C=_===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),g++;let A=g;for(let N=0;N<=s;N++){let y=N/s*c+a,L=Math.cos(y),I=Math.sin(y);B.x=w*I,B.y=m*C,B.z=w*L,d.push(B.x,B.y,B.z),h.push(0,C,0),R.x=L*.5+.5,R.y=I*.5*C+.5,f.push(R.x,R.y),g++}for(let N=0;N<s;N++){let P=T+N,y=A+N;_===!0?u.push(y,y+1,P):u.push(y+1,y,P),k+=3}l.addGroup(p,k,_===!0?1:2),p+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class n extends di{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mu=new F,wu=new F,Sf=new F,Su=new ts,Ll=class extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(oa*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=Su;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Su.getNormal(Sf),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){let M=(v+1)%3,_=d[v],T=d[M],R=Su[u[v]],B=Su[u[M]],k=`${_}_${T}`,w=`${T}_${_}`;w in h&&h[w]?(Sf.dot(h[w].normal)<=r&&(f.push(R.x,R.y,R.z),f.push(B.x,B.y,B.z)),h[w]=null):k in h||(h[k]={index0:l[v],index1:l[M],normal:Sf.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:m}=h[g];Mu.fromBufferAttribute(a,x),wu.fromBufferAttribute(a,m),f.push(Mu.x,Mu.y,Mu.z),f.push(wu.x,wu.y,wu.z)}this.setAttribute("position",new $e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new pe:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],o=[],a=new F,c=new Fe;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(st(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Il=class extends bi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uu=class extends Il{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cp(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Tu=new F,Tf=new cp,Af=new cp,Ef=new cp,_a=class extends bi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Tu.subVectors(s[0],s[1]).add(s[0]),l=Tu);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Tf.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,x,m),Af.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,x,m),Ef.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Tf.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),Af.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Ef.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(Tf.calc(c),Af.calc(c),Ef.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function S0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function $b(n,e){let t=1-n;return t*t*e}function Qb(n,e){return 2*(1-n)*n*e}function ev(n,e){return n*n*e}function gl(n,e,t,i){return $b(n,e)+Qb(n,t)+ev(n,i)}function tv(n,e){let t=1-n;return t*t*t*e}function nv(n,e){let t=1-n;return 3*t*t*n*e}function iv(n,e){return 3*(1-n)*n*n*e}function sv(n,e){return n*n*n*e}function xl(n,e,t,i,s){return tv(n,e)+nv(n,t)+iv(n,i)+sv(n,s)}var Ou=class extends bi{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xl(e,s.x,r.x,o.x,a.x),xl(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zu=class extends bi{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(xl(e,s.x,r.x,o.x,a.x),xl(e,s.y,r.y,o.y,a.y),xl(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hu=class extends bi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gu=class extends bi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vu=class extends bi{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(gl(e,s.x,r.x,o.x),gl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends bi{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(gl(e,s.x,r.x,o.x),gl(e,s.y,r.y,o.y),gl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wu=class extends bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(S0(a,c.x,l.x,u.x,d.x),S0(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},rv=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:_a,CubicBezierCurve:Ou,CubicBezierCurve3:zu,EllipseCurve:Il,LineCurve:Hu,LineCurve3:Gu,QuadraticBezierCurve:Vu,QuadraticBezierCurve3:kl,SplineCurve:Wu});var vi=class n extends ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*h-o;for(let M=0;M<l;M++){let _=M*d-r;g.push(_,-v,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let M=v+l*p,_=v+l*(p+1),T=v+1+l*(p+1),R=v+1+l*p;f.push(M,_,R),f.push(_,T,R)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},io=class n extends ht{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/s,f=new F,g=new pe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,M=v,_=v+i+1,T=v+i+2,R=v+1;a.push(M,_,R),a.push(_,T,R)}}this.setIndex(a),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var kn=class n extends ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new F,h=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],M=p/i,_=0;p===0&&o===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let R=T/t;d.x=-e*Math.cos(s+R*r)*Math.sin(o+M*a),d.y=e*Math.cos(o+M*a),d.z=e*Math.sin(s+R*r)*Math.sin(o+M*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(R+_,1-M),v.push(l++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let M=u[p][v+1],_=u[p][v],T=u[p+1][v],R=u[p+1][v+1];(p!==0||o>0)&&f.push(M,_,R),(p!==i-1||c<Math.PI)&&f.push(_,T,R)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var so=class n extends ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new F,d=new F,h=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Dl=class n extends ht{constructor(e=new kl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new pe,u=new F,d=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2));function x(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),v(),p()}function m(M){u=e.getPointAt(M/t,u);let _=o.normals[M],T=o.binormals[M];for(let R=0;R<=s;R++){let B=R/s*Math.PI*2,k=Math.sin(B),w=-Math.cos(B);c.x=w*_.x+k*T.x,c.y=w*_.y+k*T.y,c.z=w*_.z+k*T.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){let T=(s+1)*(M-1)+(_-1),R=(s+1)*M+(_-1),B=(s+1)*M+_,k=(s+1)*(M-1)+_;g.push(T,R,k),g.push(R,B,k)}}function v(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)l.x=M/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Bs=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$n=class extends Bs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Bl=class extends In{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wi=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xu=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qu=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Au(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ov(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function av(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function T0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function wx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Ns=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yu=class extends Ns{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case kf:r=e,a=2*t-i;break;case Df:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case kf:o=e,c=2*i-t;break;case Df:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,v=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,M=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+v*o[l+T]+M*o[c+T]+_*o[d+T];return r}},ju=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},Ku=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Au(t,this.TimeBufferType),this.values=Au(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Au(e.times,Array),values:Au(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ku(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qr:t=this.InterpolantFactoryMethodDiscrete;break;case Yr:t=this.InterpolantFactoryMethodLinear;break;case Eu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Yr;case this.InterpolantFactoryMethodSmooth:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ov(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Eu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Yr;var Fs=class extends Qn{constructor(e,t,i){super(e,t,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=qr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Nl=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}};Nl.prototype.ValueTypeName="color";var as=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}};as.prototype.ValueTypeName="number";var Zu=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Mn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ls=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Zu(this.times,this.values,this.getValueSize(),e)}};ls.prototype.ValueTypeName="quaternion";ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends Qn{constructor(e,t,i){super(e,t,i)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=qr;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Qn{constructor(e,t,i,s){super(e,t,i,s)}};cs.prototype.ValueTypeName="vector";var Fl=class{constructor(e="",t=-1,i=[],s=ax){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Gi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(cv(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Qn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=av(c);c=T0(c,1,u),l=T0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new as(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(d,h,f,g,x){if(f.length!==0){let m=[],p=[];wx(f,m,p,g),m.length!==0&&x.push(new d(h,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let h=l[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let v=0;v!==h[g].morphTargets.length;++v){let M=h[g];m.push(M.time),p.push(M.morphTarget===x?1:0)}s.push(new as(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[d].name+"]";i(cs,f+".position",h,"pos",s),i(ls,f+".quaternion",h,"rot",s),i(cs,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function lv(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return as;case"vector":case"vector2":case"vector3":case"vector4":return cs;case"color":return Nl;case"quaternion":return ls;case"bool":case"boolean":return Fs;case"string":return Us}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function cv(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=lv(n.type);if(n.times===void 0){let t=[],i=[];wx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var is={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ju=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sx=new Ju,us=class{constructor(e){this.manager=e!==void 0?e:Sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ls={},Nf=class extends Error{constructor(e,t){super(e),this.response=t}},ya=class extends us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=is.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ls[e]!==void 0){Ls[e].push({onLoad:t,onProgress:i,onError:s});return}Ls[e]=[],Ls[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ls[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,x=0,m=new ReadableStream({start(p){v();function v(){d.read().then(({done:M,value:_})=>{if(M)p.close();else{x+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let R=0,B=u.length;R<B;R++){let k=u[R];k.onProgress&&k.onProgress(T)}p.enqueue(_),v()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Nf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{is.add(`file:${e}`,l);let u=Ls[e];delete Ls[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Ls[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ls[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ra=new WeakMap,$u=class extends us{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=is.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=ra.get(o);d===void 0&&(d=[],ra.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=ua("img");function c(){u(),t&&t(this);let d=ra.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}ra.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),is.remove(`image:${e}`);let h=ra.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}ra.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),is.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ul=class extends us{constructor(e){super(e)}load(e,t,i,s){let r=new fn,o=new $u(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},ro=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ba=class extends ro{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cf=new Fe,A0=new F,E0=new F,Ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;A0.setFromMatrixPosition(e.matrixWorld),t.position.copy(A0),E0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(E0),t.updateMatrixWorld(),Cf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ff=class extends Ol{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=jr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},zl=class extends ro{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ff}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},C0=new Fe,pl=new F,Rf=new F,Uf=class extends Ol{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),pl.setFromMatrixPosition(e.matrixWorld),i.position.copy(pl),Rf.copy(i.position),Rf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Rf),i.updateMatrixWorld(),s.makeTranslation(-pl.x,-pl.y,-pl.z),C0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(C0,i.coordinateSystem,i.reversedDepth)}},fr=class extends ro{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Uf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Os=class extends Sl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Of=class extends Ol{constructor(){super(new Os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var zs=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pf=new WeakMap,Hl=class extends us{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=is.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Pf.has(o)===!0)s&&s(Pf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return is.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Pf.set(c,l),is.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});is.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Qu=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var up="\\[\\]\\.:\\/",uv=new RegExp("["+up+"]","g"),dp="[^"+up+"]",dv="[^"+up.replace("\\.","")+"]",hv=/((?:WC+[\/:])*)/.source.replace("WC",dp),fv=/(WCOD+)?/.source.replace("WCOD",dv),pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dp),mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dp),gv=new RegExp("^"+hv+fv+pv+mv+"$"),xv=["material","materials","bones","map"],zf=class{constructor(e,t,i){let s=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uv,"")}static parseTrackName(e){let t=gv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);xv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=zf;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XT=new Float32Array(1);var R0=new Fe,Gl=class{constructor(e,t,i=0,s=1/0){this.ray=new yi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ha,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return R0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(e,t=!0,i=[]){return Hf(e,this,i,t),i.sort(P0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hf(e[s],this,i,t);return i.sort(P0),i}};function P0(n,e){return n.distance-e.distance}function Hf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Hf(r[o],e,t,!0)}}var mr=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vl=class extends rs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function hp(n,e,t,i){let s=_v(i);switch(t){case Jf:return n*e;case pd:return n*e/s.components*s.byteLength;case md:return n*e/s.components*s.byteLength;case Qf:return n*e*2/s.components*s.byteLength;case gd:return n*e*2/s.components*s.byteLength;case $f:return n*e*3/s.components*s.byteLength;case hi:return n*e*4/s.components*s.byteLength;case xd:return n*e*4/s.components*s.byteLength;case ql:case Yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case jl:case Kl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:case vd:return Math.max(n,16)*Math.max(e,8)/4;case _d:case bd:return Math.max(n,8)*Math.max(e,8)/2;case Md:case wd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ad:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ed:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Rd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Pd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Id:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ud:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Od:case zd:case Hd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gd:case Vd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wd:case Xd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _v(n){switch(n){case qi:case Yf:return{byteLength:1,components:1};case Ma:case jf:case wa:return{byteLength:2,components:1};case hd:case fd:return{byteLength:2,components:4};case _r:case dd:case Mi:return{byteLength:4,components:1};case Kf:case Zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function jx(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function bv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mv=`#ifdef USE_ALPHAHASH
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
#endif`,wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ev=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rv=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dv=`#ifdef USE_IRIDESCENCE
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
#endif`,Bv=`#ifdef USE_BUMPMAP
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wv=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qv=`vec3 transformedNormal = objectNormal;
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
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",$v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qv=`#ifdef USE_ENVMAP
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
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,n1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l1=`#ifdef USE_GRADIENTMAP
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
}`,c1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h1=`uniform bool receiveShadow;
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
#endif`,f1=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,p1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,y1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,b1=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,M1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P1=`#if defined( USE_POINTS_UV )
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
#endif`,L1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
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
#endif`,W1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,J1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rM=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,oM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,lM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cM=`#ifdef USE_SKINNING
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
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pM=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,MM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`#include <common>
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
}`,EM=`#if DEPTH_PACKING == 3200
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
}`,CM=`#define DISTANCE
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
}`,RM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`uniform float scale;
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
}`,kM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,BM=`uniform vec3 diffuse;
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
}`,NM=`#define LAMBERT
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
}`,FM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,UM=`#define MATCAP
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
}`,OM=`#define MATCAP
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
}`,zM=`#define NORMAL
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
}`,HM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,GM=`#define PHONG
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
}`,VM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,WM=`#define STANDARD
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
}`,XM=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,qM=`#define TOON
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
}`,YM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,jM=`uniform float size;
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
}`,KM=`uniform vec3 diffuse;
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
}`,ZM=`#include <common>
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
}`,JM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$M=`uniform float rotation;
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
}`,QM=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:vv,alphahash_pars_fragment:Mv,alphamap_fragment:wv,alphamap_pars_fragment:Sv,alphatest_fragment:Tv,alphatest_pars_fragment:Av,aomap_fragment:Ev,aomap_pars_fragment:Cv,batching_pars_vertex:Rv,batching_vertex:Pv,begin_vertex:Lv,beginnormal_vertex:Iv,bsdfs:kv,iridescence_fragment:Dv,bumpmap_pars_fragment:Bv,clipping_planes_fragment:Nv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:Uv,clipping_planes_vertex:Ov,color_fragment:zv,color_pars_fragment:Hv,color_pars_vertex:Gv,color_vertex:Vv,common:Wv,cube_uv_reflection_fragment:Xv,defaultnormal_vertex:qv,displacementmap_pars_vertex:Yv,displacementmap_vertex:jv,emissivemap_fragment:Kv,emissivemap_pars_fragment:Zv,colorspace_fragment:Jv,colorspace_pars_fragment:$v,envmap_fragment:Qv,envmap_common_pars_fragment:e1,envmap_pars_fragment:t1,envmap_pars_vertex:n1,envmap_physical_pars_fragment:f1,envmap_vertex:i1,fog_vertex:s1,fog_pars_vertex:r1,fog_fragment:o1,fog_pars_fragment:a1,gradientmap_pars_fragment:l1,lightmap_pars_fragment:c1,lights_lambert_fragment:u1,lights_lambert_pars_fragment:d1,lights_pars_begin:h1,lights_toon_fragment:p1,lights_toon_pars_fragment:m1,lights_phong_fragment:g1,lights_phong_pars_fragment:x1,lights_physical_fragment:_1,lights_physical_pars_fragment:y1,lights_fragment_begin:b1,lights_fragment_maps:v1,lights_fragment_end:M1,logdepthbuf_fragment:w1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:T1,logdepthbuf_vertex:A1,map_fragment:E1,map_pars_fragment:C1,map_particle_fragment:R1,map_particle_pars_fragment:P1,metalnessmap_fragment:L1,metalnessmap_pars_fragment:I1,morphinstance_vertex:k1,morphcolor_vertex:D1,morphnormal_vertex:B1,morphtarget_pars_vertex:N1,morphtarget_vertex:F1,normal_fragment_begin:U1,normal_fragment_maps:O1,normal_pars_fragment:z1,normal_pars_vertex:H1,normal_vertex:G1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:W1,clearcoat_normal_fragment_maps:X1,clearcoat_pars_fragment:q1,iridescence_pars_fragment:Y1,opaque_fragment:j1,packing:K1,premultiplied_alpha_fragment:Z1,project_vertex:J1,dithering_fragment:$1,dithering_pars_fragment:Q1,roughnessmap_fragment:eM,roughnessmap_pars_fragment:tM,shadowmap_pars_fragment:nM,shadowmap_pars_vertex:iM,shadowmap_vertex:sM,shadowmask_pars_fragment:rM,skinbase_vertex:oM,skinning_pars_vertex:aM,skinning_vertex:lM,skinnormal_vertex:cM,specularmap_fragment:uM,specularmap_pars_fragment:dM,tonemapping_fragment:hM,tonemapping_pars_fragment:fM,transmission_fragment:pM,transmission_pars_fragment:mM,uv_pars_fragment:gM,uv_pars_vertex:xM,uv_vertex:_M,worldpos_vertex:yM,background_vert:bM,background_frag:vM,backgroundCube_vert:MM,backgroundCube_frag:wM,cube_vert:SM,cube_frag:TM,depth_vert:AM,depth_frag:EM,distanceRGBA_vert:CM,distanceRGBA_frag:RM,equirect_vert:PM,equirect_frag:LM,linedashed_vert:IM,linedashed_frag:kM,meshbasic_vert:DM,meshbasic_frag:BM,meshlambert_vert:NM,meshlambert_frag:FM,meshmatcap_vert:UM,meshmatcap_frag:OM,meshnormal_vert:zM,meshnormal_frag:HM,meshphong_vert:GM,meshphong_frag:VM,meshphysical_vert:WM,meshphysical_frag:XM,meshtoon_vert:qM,meshtoon_frag:YM,points_vert:jM,points_frag:KM,shadow_vert:ZM,shadow_frag:JM,sprite_vert:$M,sprite_frag:QM},xe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},fs={basic:{uniforms:On([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:On([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new _e(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:On([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:On([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:On([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new _e(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:On([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:On([xe.points,xe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:On([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:On([xe.common,xe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:On([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:On([xe.sprite,xe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:On([xe.common,xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:On([xe.lights,xe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};fs.physical={uniforms:On([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var qd={r:0,b:0,g:0},uo=new ci,ew=new Fe;function tw(n,e,t,i,s,r,o){let a=new _e(0),c=r===!0?0:1,l,u,d=null,h=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1,T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Xl)?(u===void 0&&(u=new At(new dn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:co(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),uo.copy(_.backgroundRotation),uo.x*=-1,uo.y*=-1,uo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ew.makeRotationFromEuler(uo)),u.material.toneMapped=dt.getTransfer(T.colorSpace)!==Pt,(d!==T||h!==T.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new At(new vi(2,2),new wn({name:"BackgroundMaterial",uniforms:co(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=dt.getTransfer(T.colorSpace)!==Pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(qd,lp(n)),i.buffers.color.setClear(qd.r,qd.g,qd.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:v}}function nw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(C,A,N,P,y){let L=!1,I=d(P,N,A);r!==I&&(r=I,l(r.object)),L=f(C,P,N,y),L&&g(C,P,N,y),y!==null&&e.update(y,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,_(C,A,N,P),y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))}function c(){return n.createVertexArray()}function l(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function d(C,A,N){let P=N.wireframe===!0,y=i[C.id];y===void 0&&(y={},i[C.id]=y);let L=y[A.id];L===void 0&&(L={},y[A.id]=L);let I=L[P];return I===void 0&&(I=h(c()),L[P]=I),I}function h(C){let A=[],N=[],P=[];for(let y=0;y<t;y++)A[y]=0,N[y]=0,P[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:N,attributeDivisors:P,object:C,attributes:{},index:null}}function f(C,A,N,P){let y=r.attributes,L=A.attributes,I=0,z=N.getAttributes();for(let O in z)if(z[O].location>=0){let K=y[O],ee=L[O];if(ee===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor)),K===void 0||K.attribute!==ee||ee&&K.data!==ee.data)return!0;I++}return r.attributesNum!==I||r.index!==P}function g(C,A,N,P){let y={},L=A.attributes,I=0,z=N.getAttributes();for(let O in z)if(z[O].location>=0){let K=L[O];K===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(K=C.instanceColor));let ee={};ee.attribute=K,K&&K.data&&(ee.data=K.data),y[O]=ee,I++}r.attributes=y,r.attributesNum=I,r.index=P}function x(){let C=r.newAttributes;for(let A=0,N=C.length;A<N;A++)C[A]=0}function m(C){p(C,0)}function p(C,A){let N=r.newAttributes,P=r.enabledAttributes,y=r.attributeDivisors;N[C]=1,P[C]===0&&(n.enableVertexAttribArray(C),P[C]=1),y[C]!==A&&(n.vertexAttribDivisor(C,A),y[C]=A)}function v(){let C=r.newAttributes,A=r.enabledAttributes;for(let N=0,P=A.length;N<P;N++)A[N]!==C[N]&&(n.disableVertexAttribArray(N),A[N]=0)}function M(C,A,N,P,y,L,I){I===!0?n.vertexAttribIPointer(C,A,N,y,L):n.vertexAttribPointer(C,A,N,P,y,L)}function _(C,A,N,P){x();let y=P.attributes,L=N.getAttributes(),I=A.defaultAttributeValues;for(let z in L){let O=L[z];if(O.location>=0){let j=y[z];if(j===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let K=j.normalized,ee=j.itemSize,J=e.get(j);if(J===void 0)continue;let se=J.buffer,oe=J.type,he=J.bytesPerElement,W=oe===n.INT||oe===n.UNSIGNED_INT||j.gpuType===dd;if(j.isInterleavedBufferAttribute){let Z=j.data,ie=Z.stride,me=j.offset;if(Z.isInstancedInterleavedBuffer){for(let te=0;te<O.locationSize;te++)p(O.location+te,Z.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let te=0;te<O.locationSize;te++)m(O.location+te);n.bindBuffer(n.ARRAY_BUFFER,se);for(let te=0;te<O.locationSize;te++)M(O.location+te,ee/O.locationSize,oe,K,ie*he,(me+ee/O.locationSize*te)*he,W)}else{if(j.isInstancedBufferAttribute){for(let Z=0;Z<O.locationSize;Z++)p(O.location+Z,j.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Z=0;Z<O.locationSize;Z++)m(O.location+Z);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Z=0;Z<O.locationSize;Z++)M(O.location+Z,ee/O.locationSize,oe,K,ee*he,ee/O.locationSize*Z*he,W)}}else if(I!==void 0){let K=I[z];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(O.location,K);break;case 3:n.vertexAttrib3fv(O.location,K);break;case 4:n.vertexAttrib4fv(O.location,K);break;default:n.vertexAttrib1fv(O.location,K)}}}}v()}function T(){k();for(let C in i){let A=i[C];for(let N in A){let P=A[N];for(let y in P)u(P[y].object),delete P[y];delete A[N]}delete i[C]}}function R(C){if(i[C.id]===void 0)return;let A=i[C.id];for(let N in A){let P=A[N];for(let y in P)u(P[y].object),delete P[y];delete A[N]}delete i[C.id]}function B(C){for(let A in i){let N=i[A];if(N[C.id]===void 0)continue;let P=N[C.id];for(let y in P)u(P[y].object),delete P[y];delete N[C.id]}}function k(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:B,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function iw(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sw(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let B=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==hi&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){let k=B===wa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==qi&&i.convert(B)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==Mi&&!k)}function c(B){if(B==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:R}}function rw(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Xn,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:i,M=v*4,_=p.clippingState||null;c.value=_,_=u(g,h,M,f);for(let T=0;T!==M;++T)_[T]=t[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==x;++M,_+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function ow(n){let e=new WeakMap;function t(o,a){return a===ld?o.mapping=ao:a===cd&&(o.mapping=lo),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ld||a===cd)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ca=4,Tx=[.125,.215,.35,.446,.526,.582],po=20,fp=new Os,Ax=new _e,pp=null,mp=0,gp=0,xp=!1,fo=(1+Math.sqrt(5))/2,Ea=1/fo,Ex=[new F(-fo,Ea,0),new F(fo,Ea,0),new F(-Ea,0,fo),new F(Ea,0,fo),new F(0,fo,-Ea),new F(0,fo,Ea),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],aw=new F,Kd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=aw}=r;pp=this._renderer.getRenderTarget(),mp=this._renderer.getActiveCubeFace(),gp=this._renderer.getActiveMipmapLevel(),xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Px(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pp,mp,gp),this._renderer.xr.enabled=xp,e.scissorTest=!1,Yd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ao||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pp=this._renderer.getRenderTarget(),mp=this._renderer.getActiveCubeFace(),gp=this._renderer.getActiveMipmapLevel(),xp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:wa,format:hi,colorSpace:Pn,depthBuffer:!1},s=Cx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cx(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lw(r)),this._blurMaterial=cw(r,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,fp)}_sceneToCubeUV(e,t,i,s,r){let c=new cn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Ax),d.toneMapping=Gs,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Lt({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),m=new At(new dn,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Ax),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let T=this._cubeSize;Yd(s,_*T,M>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===ao||e.mapping===lo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Px()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rx());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Yd(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,fp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ex[(s-r-1)%Ex.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new At(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*po-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):po;m>po&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${po}`);let p=[],v=0;for(let B=0;B<po;++B){let k=B/x,w=Math.exp(-k*k/2);p.push(w),B===0?v+=w:B<m&&(v+=2*w)}for(let B=0;B<p.length;B++)p[B]=p[B]/v;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-i;let _=this._sizeLods[s],T=3*_*(s>M-Ca?s-M+Ca:0),R=4*(this._cubeSize-_);Yd(t,T,R,3*_,2*_),c.setRenderTarget(t),c.render(d,fp)}};function lw(n){let e=[],t=[],i=[],s=n,r=n-Ca+1+Tx.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Ca?c=Tx[o-n+Ca-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let R=0;R<f;R++){let B=R%3*2/3-1,k=R>2?0:-1,w=[B,k,0,B+2/3,k,0,B+2/3,k+1,0,B,k,0,B+2/3,k+1,0,B,k+1,0];v.set(w,x*g*R),M.set(h,m*g*R);let C=[R,R,R,R,R,R];_.set(C,p*g*R)}let T=new ht;T.setAttribute("position",new Wt(v,x)),T.setAttribute("uv",new Wt(M,m)),T.setAttribute("faceIndex",new Wt(_,p)),e.push(T),s>Ca&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Cx(n,e,t){let i=new os(n,e,t);return i.texture.mapping=Xl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Yd(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function cw(n,e,t){let i=new Float32Array(po),s=new F(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:po,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ep(),fragmentShader:`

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
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function Rx(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ep(),fragmentShader:`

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
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function Px(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ep(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hs,depthTest:!1,depthWrite:!1})}function Ep(){return`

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
	`}function uw(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===ld||c===cd,u=c===ao||c===lo;if(l||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Kd(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Kd(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function dw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&da("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function hw(n,e,t,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function l(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let M=0,_=v.length;M<_;M+=3){let T=v[M+0],R=v[M+1],B=v[M+2];h.push(T,R,R,B,B,T)}}else if(g!==void 0){let v=g.array;x=g.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let T=M+0,R=M+1,B=M+2;h.push(T,R,R,B,B,T)}}else return;let m=new(ap(h)?wl:Ml)(h,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function fw(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function l(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,h*o,g),t.update(f,i,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=f[v]*x[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function pw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mw(n,e,t){let i=new WeakMap,s=new yt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let w=function(){B.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*T*4*d),B=new vl(R,_,T,d);B.type=Mi,B.needsUpdate=!0;let k=M*4;for(let C=0;C<d;C++){let A=m[C],N=p[C],P=v[C],y=_*T*4*C;for(let L=0;L<A.count;L++){let I=L*k;f===!0&&(s.fromBufferAttribute(A,L),R[y+I+0]=s.x,R[y+I+1]=s.y,R[y+I+2]=s.z,R[y+I+3]=0),g===!0&&(s.fromBufferAttribute(N,L),R[y+I+4]=s.x,R[y+I+5]=s.y,R[y+I+6]=s.z,R[y+I+7]=0),x===!0&&(s.fromBufferAttribute(P,L),R[y+I+8]=s.x,R[y+I+9]=s.y,R[y+I+10]=s.z,R[y+I+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:B,size:new pe(_,T)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function gw(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Kx=new fn,Lx=new Rl(1,1),Zx=new vl,Jx=new ku,$x=new Tl,Ix=[],kx=[],Dx=new Float32Array(16),Bx=new Float32Array(9),Nx=new Float32Array(4);function Pa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ix[s];if(r===void 0&&(r=new Float32Array(s),Ix[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zd(n,e){let t=kx[e];t===void 0&&(t=new Int32Array(e),kx[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _w(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function vw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Nx.set(i),n.uniformMatrix2fv(this.addr,!1,Nx),mn(t,i)}}function Mw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Bx.set(i),n.uniformMatrix3fv(this.addr,!1,Bx),mn(t,i)}}function ww(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;Dx.set(i),n.uniformMatrix4fv(this.addr,!1,Dx),mn(t,i)}}function Sw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function Aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function Ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function Cw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function Lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function Iw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Lx.compareFunction=ip,r=Lx):r=Kx,t.setTexture2D(e||r,s)}function kw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jx,s)}function Dw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||$x,s)}function Bw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Zx,s)}function Nw(n){switch(n){case 5126:return xw;case 35664:return _w;case 35665:return yw;case 35666:return bw;case 35674:return vw;case 35675:return Mw;case 35676:return ww;case 5124:case 35670:return Sw;case 35667:case 35671:return Tw;case 35668:case 35672:return Aw;case 35669:case 35673:return Ew;case 5125:return Cw;case 36294:return Rw;case 36295:return Pw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Iw;case 35679:case 36299:case 36307:return kw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Bw}}function Fw(n,e){n.uniform1fv(this.addr,e)}function Uw(n,e){let t=Pa(e,this.size,2);n.uniform2fv(this.addr,t)}function Ow(n,e){let t=Pa(e,this.size,3);n.uniform3fv(this.addr,t)}function zw(n,e){let t=Pa(e,this.size,4);n.uniform4fv(this.addr,t)}function Hw(n,e){let t=Pa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gw(n,e){let t=Pa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Vw(n,e){let t=Pa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ww(n,e){n.uniform1iv(this.addr,e)}function Xw(n,e){n.uniform2iv(this.addr,e)}function qw(n,e){n.uniform3iv(this.addr,e)}function Yw(n,e){n.uniform4iv(this.addr,e)}function jw(n,e){n.uniform1uiv(this.addr,e)}function Kw(n,e){n.uniform2uiv(this.addr,e)}function Zw(n,e){n.uniform3uiv(this.addr,e)}function Jw(n,e){n.uniform4uiv(this.addr,e)}function $w(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Kx,r[o])}function Qw(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jx,r[o])}function eS(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||$x,r[o])}function tS(n,e,t){let i=this.cache,s=e.length,r=Zd(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zx,r[o])}function nS(n){switch(n){case 5126:return Fw;case 35664:return Uw;case 35665:return Ow;case 35666:return zw;case 35674:return Hw;case 35675:return Gw;case 35676:return Vw;case 5124:case 35670:return Ww;case 35667:case 35671:return Xw;case 35668:case 35672:return qw;case 35669:case 35673:return Yw;case 5125:return jw;case 36294:return Kw;case 36295:return Zw;case 36296:return Jw;case 35678:case 36198:case 36298:case 36306:case 35682:return $w;case 35679:case 36299:case 36307:return Qw;case 35680:case 36300:case 36308:case 36293:return eS;case 36289:case 36303:case 36311:case 36292:return tS}}var yp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Nw(t.type)}},bp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nS(t.type)}},vp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},_p=/(\w+)(\])?(\[|\.)?/g;function Fx(n,e){n.seq.push(e),n.map[e.id]=e}function iS(n,e,t){let i=n.name,s=i.length;for(_p.lastIndex=0;;){let r=_p.exec(i),o=_p.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Fx(t,l===void 0?new yp(a,n,e):new bp(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new vp(a),Fx(t,d)),t=d}}}var Ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);iS(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Ux(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var sS=37297,rS=0;function oS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ox=new nt;function aS(n){dt._getMatrix(Ox,dt.workingColorSpace,n);let e=`mat3( ${Ox.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case _l:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+oS(n.getShaderSource(e),a)}else return r}function lS(n,e){let t=aS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cS(n,e){let t;switch(e){case Q0:t="Linear";break;case ex:t="Reinhard";break;case tx:t="Cineon";break;case nx:t="ACESFilmic";break;case sx:t="AgX";break;case rx:t="Neutral";break;case ix:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var jd=new F;function uS(){dt.getLuminanceCoefficients(jd);let n=jd.x.toFixed(4),e=jd.y.toFixed(4),t=jd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function hS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ql(n){return n!==""}function Hx(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gx(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mp(n){return n.replace(pS,gS)}var mS=new Map;function gS(n,e){let t=ot[e];if(t===void 0){let i=mS.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mp(t)}var xS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vx(n){return n.replace(xS,_S)}function _S(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wx(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function yS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ed?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ds&&(e="SHADOWMAP_TYPE_VSM"),e}function bS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ao:case lo:e="ENVMAP_TYPE_CUBE";break;case Xl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vS(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===lo&&(e="ENVMAP_MODE_REFRACTION"),e}function MS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wl:e="ENVMAP_BLENDING_MULTIPLY";break;case J0:e="ENVMAP_BLENDING_MIX";break;case $0:e="ENVMAP_BLENDING_ADD";break}return e}function wS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function SS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=yS(t),l=bS(t),u=vS(t),d=MS(t),h=wS(t),f=dS(t),g=hS(r),x=s.createProgram(),m,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ql).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ql).join(`
`),p.length>0&&(p+=`
`)):(m=[Wx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),p=[Wx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gs?"#define TONE_MAPPING":"",t.toneMapping!==Gs?ot.tonemapping_pars_fragment:"",t.toneMapping!==Gs?cS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,lS("linearToOutputTexel",t.outputColorSpace),uS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ql).join(`
`)),o=Mp(o),o=Hx(o,t),o=Gx(o,t),a=Mp(a),a=Hx(a,t),a=Gx(a,t),o=Vx(o),a=Vx(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+m+o,_=v+p+a,T=Ux(s,s.VERTEX_SHADER,M),R=Ux(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function B(A){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(T)||"",y=s.getShaderInfoLog(R)||"",L=N.trim(),I=P.trim(),z=y.trim(),O=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,R);else{let K=zx(s,T,"vertex"),ee=zx(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+K+`
`+ee)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||z==="")&&(j=!1);j&&(A.diagnostics={runnable:O,programLog:L,vertexShader:{log:I,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(T),s.deleteShader(R),k=new Ra(s,x),w=fS(s,x)}let k;this.getUniforms=function(){return k===void 0&&B(this),k};let w;this.getAttributes=function(){return w===void 0&&B(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(x,sS)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=R,this}var TS=0,wp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sp(e),t.set(e,i)),i}},Sp=class{constructor(e){this.id=TS++,this.code=e,this.usedTimes=0}};function AS(n,e,t,i,s,r,o){let a=new ha,c=new wp,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,C,A,N,P){let y=N.fog,L=P.geometry,I=w.isMeshStandardMaterial?N.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||I),O=z&&z.mapping===Xl?z.image.height:null,j=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=K!==void 0?K.length:0,J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let se,oe,he,W;if(j){let Tt=fs[j];se=Tt.vertexShader,oe=Tt.fragmentShader}else se=w.vertexShader,oe=w.fragmentShader,c.update(w),he=c.getVertexShaderID(w),W=c.getFragmentShaderID(w);let Z=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),me=P.isInstancedMesh===!0,te=P.isBatchedMesh===!0,Le=!!w.map,mt=!!w.matcap,U=!!z,Je=!!w.aoMap,Ue=!!w.lightMap,Ae=!!w.bumpMap,ve=!!w.normalMap,lt=!!w.displacementMap,Ee=!!w.emissiveMap,Ye=!!w.metalnessMap,qt=!!w.roughnessMap,Ct=w.anisotropy>0,D=w.clearcoat>0,S=w.dispersion>0,X=w.iridescence>0,Q=w.sheen>0,re=w.transmission>0,$=Ct&&!!w.anisotropyMap,He=D&&!!w.clearcoatMap,fe=D&&!!w.clearcoatNormalMap,Ne=D&&!!w.clearcoatRoughnessMap,Oe=X&&!!w.iridescenceMap,ue=X&&!!w.iridescenceThicknessMap,Se=Q&&!!w.sheenColorMap,Ke=Q&&!!w.sheenRoughnessMap,ze=!!w.specularMap,ye=!!w.specularColorMap,it=!!w.specularIntensityMap,H=re&&!!w.transmissionMap,de=re&&!!w.thicknessMap,ge=!!w.gradientMap,Pe=!!w.alphaMap,ae=w.alphaTest>0,ne=!!w.alphaHash,De=!!w.extensions,Qe=Gs;w.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let Gt={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:se,fragmentShader:oe,defines:w.defines,customVertexShaderID:he,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:te,batchingColor:te&&P._colorsTexture!==null,instancing:me,instancingColor:me&&P.instanceColor!==null,instancingMorph:me&&P.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Pn,alphaToCoverage:!!w.alphaToCoverage,map:Le,matcap:mt,envMap:U,envMapMode:U&&z.mapping,envMapCubeUVHeight:O,aoMap:Je,lightMap:Ue,bumpMap:Ae,normalMap:ve,displacementMap:h&&lt,emissiveMap:Ee,normalMapObjectSpace:ve&&w.normalMapType===ux,normalMapTangentSpace:ve&&w.normalMapType===Jl,metalnessMap:Ye,roughnessMap:qt,anisotropy:Ct,anisotropyMap:$,clearcoat:D,clearcoatMap:He,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ne,dispersion:S,iridescence:X,iridescenceMap:Oe,iridescenceThicknessMap:ue,sheen:Q,sheenColorMap:Se,sheenRoughnessMap:Ke,specularMap:ze,specularColorMap:ye,specularIntensityMap:it,transmission:re,transmissionMap:H,thicknessMap:de,gradientMap:ge,opaque:w.transparent===!1&&w.blending===Wr&&w.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ae,alphaHash:ne,combine:w.combine,mapUv:Le&&x(w.map.channel),aoMapUv:Je&&x(w.aoMap.channel),lightMapUv:Ue&&x(w.lightMap.channel),bumpMapUv:Ae&&x(w.bumpMap.channel),normalMapUv:ve&&x(w.normalMap.channel),displacementMapUv:lt&&x(w.displacementMap.channel),emissiveMapUv:Ee&&x(w.emissiveMap.channel),metalnessMapUv:Ye&&x(w.metalnessMap.channel),roughnessMapUv:qt&&x(w.roughnessMap.channel),anisotropyMapUv:$&&x(w.anisotropyMap.channel),clearcoatMapUv:He&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(w.sheenRoughnessMap.channel),specularMapUv:ze&&x(w.specularMap.channel),specularColorMapUv:ye&&x(w.specularColorMap.channel),specularIntensityMapUv:it&&x(w.specularIntensityMap.channel),transmissionMapUv:H&&x(w.transmissionMap.channel),thicknessMapUv:de&&x(w.thicknessMap.channel),alphaMapUv:Pe&&x(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ve||Ct),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Le||Pe),fog:!!y,useFog:w.fog===!0,fogExp2:!!y&&y.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:P.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:J,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Le&&w.map.isVideoTexture===!0&&dt.getTransfer(w.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ee&&w.emissiveMap.isVideoTexture===!0&&dt.getTransfer(w.emissiveMap.colorSpace)===Pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Dt,flipSided:w.side===Dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:De&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&w.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function p(w){let C=[];if(w.shaderID?C.push(w.shaderID):(C.push(w.customVertexShaderID),C.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)C.push(A),C.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(v(C,w),M(C,w),C.push(n.outputColorSpace)),C.push(w.customProgramCacheKey),C.join()}function v(w,C){w.push(C.precision),w.push(C.outputColorSpace),w.push(C.envMapMode),w.push(C.envMapCubeUVHeight),w.push(C.mapUv),w.push(C.alphaMapUv),w.push(C.lightMapUv),w.push(C.aoMapUv),w.push(C.bumpMapUv),w.push(C.normalMapUv),w.push(C.displacementMapUv),w.push(C.emissiveMapUv),w.push(C.metalnessMapUv),w.push(C.roughnessMapUv),w.push(C.anisotropyMapUv),w.push(C.clearcoatMapUv),w.push(C.clearcoatNormalMapUv),w.push(C.clearcoatRoughnessMapUv),w.push(C.iridescenceMapUv),w.push(C.iridescenceThicknessMapUv),w.push(C.sheenColorMapUv),w.push(C.sheenRoughnessMapUv),w.push(C.specularMapUv),w.push(C.specularColorMapUv),w.push(C.specularIntensityMapUv),w.push(C.transmissionMapUv),w.push(C.thicknessMapUv),w.push(C.combine),w.push(C.fogExp2),w.push(C.sizeAttenuation),w.push(C.morphTargetsCount),w.push(C.morphAttributeCount),w.push(C.numDirLights),w.push(C.numPointLights),w.push(C.numSpotLights),w.push(C.numSpotLightMaps),w.push(C.numHemiLights),w.push(C.numRectAreaLights),w.push(C.numDirLightShadows),w.push(C.numPointLightShadows),w.push(C.numSpotLightShadows),w.push(C.numSpotLightShadowsWithMaps),w.push(C.numLightProbes),w.push(C.shadowMapType),w.push(C.toneMapping),w.push(C.numClippingPlanes),w.push(C.numClipIntersection),w.push(C.depthPacking)}function M(w,C){a.disableAll(),C.supportsVertexTextures&&a.enable(0),C.instancing&&a.enable(1),C.instancingColor&&a.enable(2),C.instancingMorph&&a.enable(3),C.matcap&&a.enable(4),C.envMap&&a.enable(5),C.normalMapObjectSpace&&a.enable(6),C.normalMapTangentSpace&&a.enable(7),C.clearcoat&&a.enable(8),C.iridescence&&a.enable(9),C.alphaTest&&a.enable(10),C.vertexColors&&a.enable(11),C.vertexAlphas&&a.enable(12),C.vertexUv1s&&a.enable(13),C.vertexUv2s&&a.enable(14),C.vertexUv3s&&a.enable(15),C.vertexTangents&&a.enable(16),C.anisotropy&&a.enable(17),C.alphaHash&&a.enable(18),C.batching&&a.enable(19),C.dispersion&&a.enable(20),C.batchingColor&&a.enable(21),C.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let C=g[w.type],A;if(C){let N=fs[C];A=vx.clone(N.uniforms)}else A=w.uniforms;return A}function T(w,C){let A;for(let N=0,P=u.length;N<P;N++){let y=u[N];if(y.cacheKey===C){A=y,++A.usedTimes;break}}return A===void 0&&(A=new SS(n,C,w,r),u.push(A)),A}function R(w){if(--w.usedTimes===0){let C=u.indexOf(w);u[C]=u[u.length-1],u.pop(),w.destroy()}}function B(w){c.remove(w)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:R,releaseShaderCache:B,programs:u,dispose:k}}function ES(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function CS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,f,g,x,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,h,f,g,x,m){let p=o(d,h,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(d,h,f,g,x,m){let p=o(d,h,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,h){t.length>1&&t.sort(d||CS),i.length>1&&i.sort(h||Xx),s.length>1&&s.sort(h||Xx)}function u(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function RS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new qx,n.set(i,[o])):s>=r.length?(o=new qx,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function PS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new _e};break;case"SpotLight":t={position:new F,direction:new F,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function LS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var IS=0;function kS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function DS(n){let e=new PS,t=LS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new Fe,o=new Fe;function a(l){let u=0,d=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,v=0,M=0,_=0,T=0,R=0,B=0;l.sort(kS);for(let w=0,C=l.length;w<C;w++){let A=l[w],N=A.color,P=A.intensity,y=A.distance,L=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=N.r*P,d+=N.g*P,h+=N.b*P;else if(A.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(A.sh.coefficients[I],P);B++}else if(A.isDirectionalLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,O=t.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[f]=O,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=A.shadow.matrix,v++}i.directional[f]=I,f++}else if(A.isSpotLight){let I=e.get(A);I.position.setFromMatrixPosition(A.matrixWorld),I.color.copy(N).multiplyScalar(P),I.distance=y,I.coneCos=Math.cos(A.angle),I.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),I.decay=A.decay,i.spot[x]=I;let z=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,z.updateMatrices(A),A.castShadow&&R++),i.spotLightMatrix[x]=z.matrix,A.castShadow){let O=t.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=L,_++}x++}else if(A.isRectAreaLight){let I=e.get(A);I.color.copy(N).multiplyScalar(P),I.halfWidth.set(A.width*.5,0,0),I.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=I,m++}else if(A.isPointLight){let I=e.get(A);if(I.color.copy(A.color).multiplyScalar(A.intensity),I.distance=A.distance,I.decay=A.decay,A.castShadow){let z=A.shadow,O=t.get(A);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=A.shadow.matrix,M++}i.point[g]=I,g++}else if(A.isHemisphereLight){let I=e.get(A);I.skyColor.copy(A.color).multiplyScalar(P),I.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[p]=I,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let k=i.hash;(k.directionalLength!==f||k.pointLength!==g||k.spotLength!==x||k.rectAreaLength!==m||k.hemiLength!==p||k.numDirectionalShadows!==v||k.numPointShadows!==M||k.numSpotShadows!==_||k.numSpotMaps!==T||k.numLightProbes!==B)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+T-R,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=B,k.directionalLength=f,k.pointLength=g,k.spotLength=x,k.rectAreaLength=m,k.hemiLength=p,k.numDirectionalShadows=v,k.numPointShadows=M,k.numSpotShadows=_,k.numSpotMaps=T,k.numLightProbes=B,i.version=IS++)}function c(l,u){let d=0,h=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let M=l[p];if(M.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=i.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Yx(n){let e=new DS(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function BS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yx(n),e.set(s,[a])):r>=o.length?(a=new Yx(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var NS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function US(n,e,t){let i=new dr,s=new pe,r=new pe,o=new yt,a=new Xu({depthPacking:cx}),c=new qu,l={},u=t.maxTextureSize,d={[Vi]:Dn,[Dn]:Vi,[Dt]:Dt},h=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:NS,fragmentShader:FS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vf;let p=this.type;this.render=function(R,B,k){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let w=n.getRenderTarget(),C=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Hs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=p!==ds&&this.type===ds,y=p===ds&&this.type!==ds;for(let L=0,I=R.length;L<I;L++){let z=R[L],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||P===!0||y===!0){let ee=this.type!==ds?{minFilter:en,magFilter:en}:{};O.map!==null&&O.map.dispose(),O.map=new os(s.x,s.y,ee),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let K=O.getViewportCount();for(let ee=0;ee<K;ee++){let J=O.getViewport(ee);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(o),O.updateMatrices(z,ee),i=O.getFrustum(),_(B,k,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===ds&&v(O,k),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,C,A)};function v(R,B){let k=e.update(x);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new os(s.x,s.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(B,null,k,h,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(B,null,k,f,x,null)}function M(R,B,k,w){let C=null,A=k.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)C=A;else if(C=k.isPointLight===!0?c:a,n.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0||B.alphaToCoverage===!0){let N=C.uuid,P=B.uuid,y=l[N];y===void 0&&(y={},l[N]=y);let L=y[P];L===void 0&&(L=C.clone(),y[P]=L,B.addEventListener("dispose",T)),C=L}if(C.visible=B.visible,C.wireframe=B.wireframe,w===ds?C.side=B.shadowSide!==null?B.shadowSide:B.side:C.side=B.shadowSide!==null?B.shadowSide:d[B.side],C.alphaMap=B.alphaMap,C.alphaTest=B.alphaToCoverage===!0?.5:B.alphaTest,C.map=B.map,C.clipShadows=B.clipShadows,C.clippingPlanes=B.clippingPlanes,C.clipIntersection=B.clipIntersection,C.displacementMap=B.displacementMap,C.displacementScale=B.displacementScale,C.displacementBias=B.displacementBias,C.wireframeLinewidth=B.wireframeLinewidth,C.linewidth=B.linewidth,k.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let N=n.properties.get(C);N.light=k}return C}function _(R,B,k,w,C){if(R.visible===!1)return;if(R.layers.test(B.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&C===ds)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,R.matrixWorld);let P=e.update(R),y=R.material;if(Array.isArray(y)){let L=P.groups;for(let I=0,z=L.length;I<z;I++){let O=L[I],j=y[O.materialIndex];if(j&&j.visible){let K=M(R,j,w,C);R.onBeforeShadow(n,R,B,k,P,K,O),n.renderBufferDirect(k,null,P,K,R,O),R.onAfterShadow(n,R,B,k,P,K,O)}}}else if(y.visible){let L=M(R,y,w,C);R.onBeforeShadow(n,R,B,k,P,L,null),n.renderBufferDirect(k,null,P,L,R,null),R.onAfterShadow(n,R,B,k,P,L,null)}}let N=R.children;for(let P=0,y=N.length;P<y;P++)_(N[P],B,k,w,C)}function T(R){R.target.removeEventListener("dispose",T);for(let k in l){let w=l[k],C=R.target.uuid;C in w&&(w[C].dispose(),delete w[C])}}}var OS={[td]:nd,[id]:od,[sd]:ad,[Xr]:rd,[nd]:td,[od]:id,[ad]:sd,[rd]:Xr};function zS(n,e){function t(){let H=!1,de=new yt,ge=null,Pe=new yt(0,0,0,0);return{setMask:function(ae){ge!==ae&&!H&&(n.colorMask(ae,ae,ae,ae),ge=ae)},setLocked:function(ae){H=ae},setClear:function(ae,ne,De,Qe,Gt){Gt===!0&&(ae*=Qe,ne*=Qe,De*=Qe),de.set(ae,ne,De,Qe),Pe.equals(de)===!1&&(n.clearColor(ae,ne,De,Qe),Pe.copy(de))},reset:function(){H=!1,ge=null,Pe.set(-1,0,0,0)}}}function i(){let H=!1,de=!1,ge=null,Pe=null,ae=null;return{setReversed:function(ne){if(de!==ne){let De=e.get("EXT_clip_control");ne?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),de=ne;let Qe=ae;ae=null,this.setClear(Qe)}},getReversed:function(){return de},setTest:function(ne){ne?Z(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(ne){ge!==ne&&!H&&(n.depthMask(ne),ge=ne)},setFunc:function(ne){if(de&&(ne=OS[ne]),Pe!==ne){switch(ne){case td:n.depthFunc(n.NEVER);break;case nd:n.depthFunc(n.ALWAYS);break;case id:n.depthFunc(n.LESS);break;case Xr:n.depthFunc(n.LEQUAL);break;case sd:n.depthFunc(n.EQUAL);break;case rd:n.depthFunc(n.GEQUAL);break;case od:n.depthFunc(n.GREATER);break;case ad:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=ne}},setLocked:function(ne){H=ne},setClear:function(ne){ae!==ne&&(de&&(ne=1-ne),n.clearDepth(ne),ae=ne)},reset:function(){H=!1,ge=null,Pe=null,ae=null,de=!1}}}function s(){let H=!1,de=null,ge=null,Pe=null,ae=null,ne=null,De=null,Qe=null,Gt=null;return{setTest:function(Tt){H||(Tt?Z(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(Tt){de!==Tt&&!H&&(n.stencilMask(Tt),de=Tt)},setFunc:function(Tt,Ts,es){(ge!==Tt||Pe!==Ts||ae!==es)&&(n.stencilFunc(Tt,Ts,es),ge=Tt,Pe=Ts,ae=es)},setOp:function(Tt,Ts,es){(ne!==Tt||De!==Ts||Qe!==es)&&(n.stencilOp(Tt,Ts,es),ne=Tt,De=Ts,Qe=es)},setLocked:function(Tt){H=Tt},setClear:function(Tt){Gt!==Tt&&(n.clearStencil(Tt),Gt=Tt)},reset:function(){H=!1,de=null,ge=null,Pe=null,ae=null,ne=null,De=null,Qe=null,Gt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,T=null,R=null,B=new _e(0,0,0),k=0,w=!1,C=null,A=null,N=null,P=null,y=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),I=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),I=z>=2);let j=null,K={},ee=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),se=new yt().fromArray(ee),oe=new yt().fromArray(J);function he(H,de,ge,Pe){let ae=new Uint8Array(4),ne=n.createTexture();n.bindTexture(H,ne),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<ge;De++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(de+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ne}let W={};W[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Xr),Ae(!1),ve(Gf),Z(n.CULL_FACE),Je(Hs);function Z(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function ie(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function me(H,de){return d[H]!==de?(n.bindFramebuffer(H,de),d[H]=de,H===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=de),H===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=de),!0):!1}function te(H,de){let ge=f,Pe=!1;if(H){ge=h.get(de),ge===void 0&&(ge=[],h.set(de,ge));let ae=H.textures;if(ge.length!==ae.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,De=ae.length;ne<De;ne++)ge[ne]=n.COLOR_ATTACHMENT0+ne;ge.length=ae.length,Pe=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(ge)}function Le(H){return g!==H?(n.useProgram(H),g=H,!0):!1}let mt={[ar]:n.FUNC_ADD,[D0]:n.FUNC_SUBTRACT,[B0]:n.FUNC_REVERSE_SUBTRACT};mt[N0]=n.MIN,mt[F0]=n.MAX;let U={[U0]:n.ZERO,[O0]:n.ONE,[z0]:n.SRC_COLOR,[Cu]:n.SRC_ALPHA,[q0]:n.SRC_ALPHA_SATURATE,[W0]:n.DST_COLOR,[G0]:n.DST_ALPHA,[H0]:n.ONE_MINUS_SRC_COLOR,[Ru]:n.ONE_MINUS_SRC_ALPHA,[X0]:n.ONE_MINUS_DST_COLOR,[V0]:n.ONE_MINUS_DST_ALPHA,[Y0]:n.CONSTANT_COLOR,[j0]:n.ONE_MINUS_CONSTANT_COLOR,[K0]:n.CONSTANT_ALPHA,[Z0]:n.ONE_MINUS_CONSTANT_ALPHA};function Je(H,de,ge,Pe,ae,ne,De,Qe,Gt,Tt){if(H===Hs){x===!0&&(ie(n.BLEND),x=!1);return}if(x===!1&&(Z(n.BLEND),x=!0),H!==k0){if(H!==m||Tt!==w){if((p!==ar||_!==ar)&&(n.blendEquation(n.FUNC_ADD),p=ar,_=ar),Tt)switch(H){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oo:n.blendFunc(n.ONE,n.ONE);break;case Wf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}v=null,M=null,T=null,R=null,B.set(0,0,0),k=0,m=H,w=Tt}return}ae=ae||de,ne=ne||ge,De=De||Pe,(de!==p||ae!==_)&&(n.blendEquationSeparate(mt[de],mt[ae]),p=de,_=ae),(ge!==v||Pe!==M||ne!==T||De!==R)&&(n.blendFuncSeparate(U[ge],U[Pe],U[ne],U[De]),v=ge,M=Pe,T=ne,R=De),(Qe.equals(B)===!1||Gt!==k)&&(n.blendColor(Qe.r,Qe.g,Qe.b,Gt),B.copy(Qe),k=Gt),m=H,w=!1}function Ue(H,de){H.side===Dt?ie(n.CULL_FACE):Z(n.CULL_FACE);let ge=H.side===Dn;de&&(ge=!ge),Ae(ge),H.blending===Wr&&H.transparent===!1?Je(Hs):Je(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Pe=H.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ee(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(H){C!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),C=H)}function ve(H){H!==L0?(Z(n.CULL_FACE),H!==A&&(H===Gf?n.cullFace(n.BACK):H===I0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),A=H}function lt(H){H!==N&&(I&&n.lineWidth(H),N=H)}function Ee(H,de,ge){H?(Z(n.POLYGON_OFFSET_FILL),(P!==de||y!==ge)&&(n.polygonOffset(de,ge),P=de,y=ge)):ie(n.POLYGON_OFFSET_FILL)}function Ye(H){H?Z(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function qt(H){H===void 0&&(H=n.TEXTURE0+L-1),j!==H&&(n.activeTexture(H),j=H)}function Ct(H,de,ge){ge===void 0&&(j===null?ge=n.TEXTURE0+L-1:ge=j);let Pe=K[ge];Pe===void 0&&(Pe={type:void 0,texture:void 0},K[ge]=Pe),(Pe.type!==H||Pe.texture!==de)&&(j!==ge&&(n.activeTexture(ge),j=ge),n.bindTexture(H,de||W[H]),Pe.type=H,Pe.texture=de)}function D(){let H=K[j];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Q(){try{n.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function re(){try{n.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function fe(){try{n.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ne(){try{n.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Oe(){try{n.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ue(){try{n.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Se(H){se.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),se.copy(H))}function Ke(H){oe.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function ze(H,de){let ge=l.get(de);ge===void 0&&(ge=new WeakMap,l.set(de,ge));let Pe=ge.get(H);Pe===void 0&&(Pe=n.getUniformBlockIndex(de,H.name),ge.set(H,Pe))}function ye(H,de){let Pe=l.get(de).get(H);c.get(de)!==Pe&&(n.uniformBlockBinding(de,Pe,H.__bindingPointIndex),c.set(de,Pe))}function it(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,K={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,v=null,M=null,_=null,T=null,R=null,B=new _e(0,0,0),k=0,w=!1,C=null,A=null,N=null,P=null,y=null,se.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:ie,bindFramebuffer:me,drawBuffers:te,useProgram:Le,setBlending:Je,setMaterial:Ue,setFlipSided:Ae,setCullFace:ve,setLineWidth:lt,setPolygonOffset:Ee,setScissorTest:Ye,activeTexture:qt,bindTexture:Ct,unbindTexture:D,compressedTexImage2D:S,compressedTexImage3D:X,texImage2D:Oe,texImage3D:ue,updateUBOMapping:ze,uniformBlockBinding:ye,texStorage2D:fe,texStorage3D:Ne,texSubImage2D:Q,texSubImage3D:re,compressedTexSubImage2D:$,compressedTexSubImage3D:He,scissor:Se,viewport:Ke,reset:it}}function HS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return f?new OffscreenCanvas(D,S):ua("canvas")}function x(D,S,X){let Q=1,re=Ct(D);if((re.width>X||re.height>X)&&(Q=X/Math.max(re.width,re.height)),Q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let $=Math.floor(Q*re.width),He=Math.floor(Q*re.height);d===void 0&&(d=g($,He));let fe=S?g($,He):d;return fe.width=$,fe.height=He,fe.getContext("2d").drawImage(D,0,0,$,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+$+"x"+He+")."),fe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function v(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,S,X,Q,re=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $=S;if(S===n.RED&&(X===n.FLOAT&&($=n.R32F),X===n.HALF_FLOAT&&($=n.R16F),X===n.UNSIGNED_BYTE&&($=n.R8)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.R8UI),X===n.UNSIGNED_SHORT&&($=n.R16UI),X===n.UNSIGNED_INT&&($=n.R32UI),X===n.BYTE&&($=n.R8I),X===n.SHORT&&($=n.R16I),X===n.INT&&($=n.R32I)),S===n.RG&&(X===n.FLOAT&&($=n.RG32F),X===n.HALF_FLOAT&&($=n.RG16F),X===n.UNSIGNED_BYTE&&($=n.RG8)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RG8UI),X===n.UNSIGNED_SHORT&&($=n.RG16UI),X===n.UNSIGNED_INT&&($=n.RG32UI),X===n.BYTE&&($=n.RG8I),X===n.SHORT&&($=n.RG16I),X===n.INT&&($=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RGB8UI),X===n.UNSIGNED_SHORT&&($=n.RGB16UI),X===n.UNSIGNED_INT&&($=n.RGB32UI),X===n.BYTE&&($=n.RGB8I),X===n.SHORT&&($=n.RGB16I),X===n.INT&&($=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&($=n.RGBA8UI),X===n.UNSIGNED_SHORT&&($=n.RGBA16UI),X===n.UNSIGNED_INT&&($=n.RGBA32UI),X===n.BYTE&&($=n.RGBA8I),X===n.SHORT&&($=n.RGBA16I),X===n.INT&&($=n.RGBA32I)),S===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),S===n.RGBA){let He=re?_l:dt.getTransfer(Q);X===n.FLOAT&&($=n.RGBA32F),X===n.HALF_FLOAT&&($=n.RGBA16F),X===n.UNSIGNED_BYTE&&($=He===Pt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function _(D,S){let X;return D?S===null||S===_r||S===Sa?X=n.DEPTH24_STENCIL8:S===Mi?X=n.DEPTH32F_STENCIL8:S===Ma&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_r||S===Sa?X=n.DEPTH_COMPONENT24:S===Mi?X=n.DEPTH_COMPONENT32F:S===Ma&&(X=n.DEPTH_COMPONENT16),X}function T(D,S){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==en&&D.minFilter!==qn?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function R(D){let S=D.target;S.removeEventListener("dispose",R),k(S),S.isVideoTexture&&u.delete(S)}function B(D){let S=D.target;S.removeEventListener("dispose",B),C(S)}function k(D){let S=i.get(D);if(S.__webglInit===void 0)return;let X=D.source,Q=h.get(X);if(Q){let re=Q[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&w(D),Object.keys(Q).length===0&&h.delete(X)}i.remove(D)}function w(D){let S=i.get(D);n.deleteTexture(S.__webglTexture);let X=D.source,Q=h.get(X);delete Q[S.__cacheKey],o.memory.textures--}function C(D){let S=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let re=0;re<S.__webglFramebuffer[Q].length;re++)n.deleteFramebuffer(S.__webglFramebuffer[Q][re]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let X=D.textures;for(let Q=0,re=X.length;Q<re;Q++){let $=i.get(X[Q]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(D)}let A=0;function N(){A=0}function P(){let D=A;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),A+=1,D}function y(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function L(D,S){let X=i.get(D);if(D.isVideoTexture&&Ye(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let Q=D.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(X,D,S);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function I(D,S){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){W(X,D,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function z(D,S){let X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){W(X,D,S);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function O(D,S){let X=i.get(D);if(D.version>0&&X.__version!==D.version){Z(X,D,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}let j={[ss]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},K={[en]:n.NEAREST,[ud]:n.NEAREST_MIPMAP_NEAREST,[hs]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[va]:n.LINEAR_MIPMAP_NEAREST,[Xi]:n.LINEAR_MIPMAP_LINEAR},ee={[dx]:n.NEVER,[xx]:n.ALWAYS,[hx]:n.LESS,[ip]:n.LEQUAL,[fx]:n.EQUAL,[gx]:n.GEQUAL,[px]:n.GREATER,[mx]:n.NOTEQUAL};function J(D,S){if(S.type===Mi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===qn||S.magFilter===va||S.magFilter===hs||S.magFilter===Xi||S.minFilter===qn||S.minFilter===va||S.minFilter===hs||S.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,j[S.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,j[S.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,j[S.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,K[S.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===en||S.minFilter!==hs&&S.minFilter!==Xi||S.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function se(D,S){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",R));let Q=S.source,re=h.get(Q);re===void 0&&(re={},h.set(Q,re));let $=y(S);if($!==D.__cacheKey){re[$]===void 0&&(re[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[$].usedTimes++;let He=re[D.__cacheKey];He!==void 0&&(re[D.__cacheKey].usedTimes--,He.usedTimes===0&&w(S)),D.__cacheKey=$,D.__webglTexture=re[$].texture}return X}function oe(D,S,X){return Math.floor(Math.floor(D/X)/S)}function he(D,S,X,Q){let $=D.updateRanges;if($.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,X,Q,S.data);else{$.sort((ue,Se)=>ue.start-Se.start);let He=0;for(let ue=1;ue<$.length;ue++){let Se=$[He],Ke=$[ue],ze=Se.start+Se.count,ye=oe(Ke.start,S.width,4),it=oe(Se.start,S.width,4);Ke.start<=ze+1&&ye===it&&oe(Ke.start+Ke.count-1,S.width,4)===ye?Se.count=Math.max(Se.count,Ke.start+Ke.count-Se.start):(++He,$[He]=Ke)}$.length=He+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ue=0,Se=$.length;ue<Se;ue++){let Ke=$[ue],ze=Math.floor(Ke.start/4),ye=Math.ceil(Ke.count/4),it=ze%S.width,H=Math.floor(ze/S.width),de=ye,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,it),n.pixelStorei(n.UNPACK_SKIP_ROWS,H),t.texSubImage2D(n.TEXTURE_2D,0,it,H,de,ge,X,Q,S.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function W(D,S,X){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let re=se(D,S),$=S.source;t.bindTexture(Q,D.__webglTexture,n.TEXTURE0+X);let He=i.get($);if($.version!==He.__version||re===!0){t.activeTexture(n.TEXTURE0+X);let fe=dt.getPrimaries(dt.workingColorSpace),Ne=S.colorSpace===Vs?null:dt.getPrimaries(S.colorSpace),Oe=S.colorSpace===Vs||fe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ue=x(S.image,!1,s.maxTextureSize);ue=qt(S,ue);let Se=r.convert(S.format,S.colorSpace),Ke=r.convert(S.type),ze=M(S.internalFormat,Se,Ke,S.colorSpace,S.isVideoTexture);J(Q,S);let ye,it=S.mipmaps,H=S.isVideoTexture!==!0,de=He.__version===void 0||re===!0,ge=$.dataReady,Pe=T(S,ue);if(S.isDepthTexture)ze=_(S.format===Ta,S.type),de&&(H?t.texStorage2D(n.TEXTURE_2D,1,ze,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,ze,ue.width,ue.height,0,Se,Ke,null));else if(S.isDataTexture)if(it.length>0){H&&de&&t.texStorage2D(n.TEXTURE_2D,Pe,ze,it[0].width,it[0].height);for(let ae=0,ne=it.length;ae<ne;ae++)ye=it[ae],H?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ye.width,ye.height,Se,Ke,ye.data):t.texImage2D(n.TEXTURE_2D,ae,ze,ye.width,ye.height,0,Se,Ke,ye.data);S.generateMipmaps=!1}else H?(de&&t.texStorage2D(n.TEXTURE_2D,Pe,ze,ue.width,ue.height),ge&&he(S,ue,Se,Ke)):t.texImage2D(n.TEXTURE_2D,0,ze,ue.width,ue.height,0,Se,Ke,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){H&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,ze,it[0].width,it[0].height,ue.depth);for(let ae=0,ne=it.length;ae<ne;ae++)if(ye=it[ae],S.format!==hi)if(Se!==null)if(H){if(ge)if(S.layerUpdates.size>0){let De=hp(ye.width,ye.height,S.format,S.type);for(let Qe of S.layerUpdates){let Gt=ye.data.subarray(Qe*De/ye.data.BYTES_PER_ELEMENT,(Qe+1)*De/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Qe,ye.width,ye.height,1,Se,Gt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,ue.depth,Se,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,ze,ye.width,ye.height,ue.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,ue.depth,Se,Ke,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,ze,ye.width,ye.height,ue.depth,0,Se,Ke,ye.data)}else{H&&de&&t.texStorage2D(n.TEXTURE_2D,Pe,ze,it[0].width,it[0].height);for(let ae=0,ne=it.length;ae<ne;ae++)ye=it[ae],S.format!==hi?Se!==null?H?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,ye.width,ye.height,Se,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,ze,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ye.width,ye.height,Se,Ke,ye.data):t.texImage2D(n.TEXTURE_2D,ae,ze,ye.width,ye.height,0,Se,Ke,ye.data)}else if(S.isDataArrayTexture)if(H){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Pe,ze,ue.width,ue.height,ue.depth),ge)if(S.layerUpdates.size>0){let ae=hp(ue.width,ue.height,S.format,S.type);for(let ne of S.layerUpdates){let De=ue.data.subarray(ne*ae/ue.data.BYTES_PER_ELEMENT,(ne+1)*ae/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ue.width,ue.height,1,Se,Ke,De)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Se,Ke,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,ue.width,ue.height,ue.depth,0,Se,Ke,ue.data);else if(S.isData3DTexture)H?(de&&t.texStorage3D(n.TEXTURE_3D,Pe,ze,ue.width,ue.height,ue.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Se,Ke,ue.data)):t.texImage3D(n.TEXTURE_3D,0,ze,ue.width,ue.height,ue.depth,0,Se,Ke,ue.data);else if(S.isFramebufferTexture){if(de)if(H)t.texStorage2D(n.TEXTURE_2D,Pe,ze,ue.width,ue.height);else{let ae=ue.width,ne=ue.height;for(let De=0;De<Pe;De++)t.texImage2D(n.TEXTURE_2D,De,ze,ae,ne,0,Se,Ke,null),ae>>=1,ne>>=1}}else if(it.length>0){if(H&&de){let ae=Ct(it[0]);t.texStorage2D(n.TEXTURE_2D,Pe,ze,ae.width,ae.height)}for(let ae=0,ne=it.length;ae<ne;ae++)ye=it[ae],H?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Se,Ke,ye):t.texImage2D(n.TEXTURE_2D,ae,ze,Se,Ke,ye);S.generateMipmaps=!1}else if(H){if(de){let ae=Ct(ue);t.texStorage2D(n.TEXTURE_2D,Pe,ze,ae.width,ae.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Ke,ue)}else t.texImage2D(n.TEXTURE_2D,0,ze,Se,Ke,ue);m(S)&&p(Q),He.__version=$.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function Z(D,S,X){if(S.image.length!==6)return;let Q=se(D,S),re=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+X);let $=i.get(re);if(re.version!==$.__version||Q===!0){t.activeTexture(n.TEXTURE0+X);let He=dt.getPrimaries(dt.workingColorSpace),fe=S.colorSpace===Vs?null:dt.getPrimaries(S.colorSpace),Ne=S.colorSpace===Vs||He===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Oe=S.isCompressedTexture||S.image[0].isCompressedTexture,ue=S.image[0]&&S.image[0].isDataTexture,Se=[];for(let ne=0;ne<6;ne++)!Oe&&!ue?Se[ne]=x(S.image[ne],!0,s.maxCubemapSize):Se[ne]=ue?S.image[ne].image:S.image[ne],Se[ne]=qt(S,Se[ne]);let Ke=Se[0],ze=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),it=M(S.internalFormat,ze,ye,S.colorSpace),H=S.isVideoTexture!==!0,de=$.__version===void 0||Q===!0,ge=re.dataReady,Pe=T(S,Ke);J(n.TEXTURE_CUBE_MAP,S);let ae;if(Oe){H&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,it,Ke.width,Ke.height);for(let ne=0;ne<6;ne++){ae=Se[ne].mipmaps;for(let De=0;De<ae.length;De++){let Qe=ae[De];S.format!==hi?ze!==null?H?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,Qe.width,Qe.height,ze,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,it,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,Qe.width,Qe.height,ze,ye,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,it,Qe.width,Qe.height,0,ze,ye,Qe.data)}}}else{if(ae=S.mipmaps,H&&de){ae.length>0&&Pe++;let ne=Ct(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pe,it,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ue){H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Se[ne].width,Se[ne].height,ze,ye,Se[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,Se[ne].width,Se[ne].height,0,ze,ye,Se[ne].data);for(let De=0;De<ae.length;De++){let Gt=ae[De].image[ne].image;H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,Gt.width,Gt.height,ze,ye,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,it,Gt.width,Gt.height,0,ze,ye,Gt.data)}}else{H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ze,ye,Se[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,it,ze,ye,Se[ne]);for(let De=0;De<ae.length;De++){let Qe=ae[De];H?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,ze,ye,Qe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,it,ze,ye,Qe.image[ne])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),$.__version=re.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function ie(D,S,X,Q,re,$){let He=r.convert(X.format,X.colorSpace),fe=r.convert(X.type),Ne=M(X.internalFormat,He,fe,X.colorSpace),Oe=i.get(S),ue=i.get(X);if(ue.__renderTarget=S,!Oe.__hasExternalTextures){let Se=Math.max(1,S.width>>$),Ke=Math.max(1,S.height>>$);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,$,Ne,Se,Ke,S.depth,0,He,fe,null):t.texImage2D(re,$,Ne,Se,Ke,0,He,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,re,ue.__webglTexture,0,lt(S)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,re,ue.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(D,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,D),S.depthBuffer){let Q=S.depthTexture,re=Q&&Q.isDepthTexture?Q.type:null,$=_(S.stencilBuffer,re),He=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=lt(S);Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,$,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,$,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,$,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,He,n.RENDERBUFFER,D)}else{let Q=S.textures;for(let re=0;re<Q.length;re++){let $=Q[re],He=r.convert($.format,$.colorSpace),fe=r.convert($.type),Ne=M($.internalFormat,He,fe,$.colorSpace),Oe=lt(S);X&&Ee(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Ne,S.width,S.height):Ee(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,Ne,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(D,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);let re=Q.__webglTexture,$=lt(S);if(S.depthTexture.format===ca)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(S.depthTexture.format===Ta)Ee(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Le(D){let S=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let Q=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",re)};Q.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=Q}if(D.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Q=D.texture.mipmaps;Q&&Q.length>0?te(S.__webglFramebuffer[0],D):te(S.__webglFramebuffer,D)}else if(X){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),me(S.__webglDepthbuffer[Q],D,!1);else{let re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}else{let Q=D.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),me(S.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,$)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(D,S,X){let Q=i.get(D);S!==void 0&&ie(Q.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Le(D)}function U(D){let S=D.texture,X=i.get(D),Q=i.get(S);D.addEventListener("dispose",B);let re=D.textures,$=D.isWebGLCubeRenderTarget===!0,He=re.length>1;if(He||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,o.memory.textures++),$){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)X.__webglFramebuffer[fe][Ne]=n.createFramebuffer()}else X.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)X.__webglFramebuffer[fe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(He)for(let fe=0,Ne=re.length;fe<Ne;fe++){let Oe=i.get(re[fe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&Ee(D)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){let Ne=re[fe];X.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);let Oe=r.convert(Ne.format,Ne.colorSpace),ue=r.convert(Ne.type),Se=M(Ne.internalFormat,Oe,ue,Ne.colorSpace,D.isXRRenderTarget===!0),Ke=lt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,Se,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),me(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),J(n.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ie(X.__webglFramebuffer[fe][Ne],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ne);else ie(X.__webglFramebuffer[fe],D,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let fe=0,Ne=re.length;fe<Ne;fe++){let Oe=re[fe],ue=i.get(Oe),Se=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Se=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,ue.__webglTexture),J(Se,Oe),ie(X.__webglFramebuffer,D,Oe,n.COLOR_ATTACHMENT0+fe,Se,0),m(Oe)&&p(Se)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),J(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ie(X.__webglFramebuffer[Ne],D,S,n.COLOR_ATTACHMENT0,fe,Ne);else ie(X.__webglFramebuffer,D,S,n.COLOR_ATTACHMENT0,fe,0);m(S)&&p(fe),t.unbindTexture()}D.depthBuffer&&Le(D)}function Je(D){let S=D.textures;for(let X=0,Q=S.length;X<Q;X++){let re=S[X];if(m(re)){let $=v(D),He=i.get(re).__webglTexture;t.bindTexture($,He),p($),t.unbindTexture()}}}let Ue=[],Ae=[];function ve(D){if(D.samples>0){if(Ee(D)===!1){let S=D.textures,X=D.width,Q=D.height,re=n.COLOR_BUFFER_BIT,$=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,He=i.get(D),fe=S.length>1;if(fe)for(let Oe=0;Oe<S.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer);let Ne=D.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Oe=0;Oe<S.length;Oe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,He.__webglColorRenderbuffer[Oe]);let ue=i.get(S[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,X,Q,0,0,X,Q,re,n.NEAREST),c===!0&&(Ue.length=0,Ae.length=0,Ue.push(n.COLOR_ATTACHMENT0+Oe),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ue.push($),Ae.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Oe=0;Oe<S.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,He.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,He.__webglColorRenderbuffer[Oe]);let ue=i.get(S[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,He.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let S=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function lt(D){return Math.min(s.maxSamples,D.samples)}function Ee(D){let S=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(D){let S=o.render.frame;u.get(D)!==S&&(u.set(D,S),D.update())}function qt(D,S){let X=D.colorSpace,Q=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Pn&&X!==Vs&&(dt.getTransfer(X)===Pt?(Q!==hi||re!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Ct(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=N,this.setTexture2D=L,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=mt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ee}function GS(n,e){function t(i,s=Vs){let r,o=dt.getTransfer(s);if(i===qi)return n.UNSIGNED_BYTE;if(i===hd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yf)return n.BYTE;if(i===jf)return n.SHORT;if(i===Ma)return n.UNSIGNED_SHORT;if(i===dd)return n.INT;if(i===_r)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===wa)return n.HALF_FLOAT;if(i===Jf)return n.ALPHA;if(i===$f)return n.RGB;if(i===hi)return n.RGBA;if(i===ca)return n.DEPTH_COMPONENT;if(i===Ta)return n.DEPTH_STENCIL;if(i===pd)return n.RED;if(i===md)return n.RED_INTEGER;if(i===Qf)return n.RG;if(i===gd)return n.RG_INTEGER;if(i===xd)return n.RGBA_INTEGER;if(i===ql||i===Yl||i===jl||i===Kl)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ql)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ql)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===jl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_d||i===yd||i===bd||i===vd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_d)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Md||i===wd||i===Sd)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Md||i===wd)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Td||i===Ad||i===Ed||i===Cd||i===Rd||i===Pd||i===Ld||i===Id||i===kd||i===Dd||i===Bd||i===Nd||i===Fd||i===Ud)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Td)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ad)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ed)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ld)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Id)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fd)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ud)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Od||i===zd||i===Hd)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Od)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Hd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gd||i===Vd||i===Wd||i===Xd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var VS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WS=`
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

}`,Tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Pl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new wn({vertexShader:VS,fragmentShader:WS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new vi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ap=class extends rs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Tp,p={},v=t.getContextAttributes(),M=null,_=null,T=[],R=[],B=new pe,k=null,w=new cn;w.viewport=new yt;let C=new cn;C.viewport=new yt;let A=[w,C],N=new Qu,P=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Z=T[W];return Z===void 0&&(Z=new fa,T[W]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(W){let Z=T[W];return Z===void 0&&(Z=new fa,T[W]=Z),Z.getGripSpace()},this.getHand=function(W){let Z=T[W];return Z===void 0&&(Z=new fa,T[W]=Z),Z.getHandSpace()};function L(W){let Z=R.indexOf(W.inputSource);if(Z===-1)return;let ie=T[Z];ie!==void 0&&(ie.update(W.inputSource,W.frame,l||o),ie.dispatchEvent({type:W.type,data:W.inputSource}))}function I(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let W=0;W<T.length;W++){let Z=R[W];Z!==null&&(R[W]=null,T[W].disconnect(Z))}P=null,y=null,m.reset();for(let W in p)delete p[W];e.setRenderTarget(M),f=null,h=null,d=null,s=null,_=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(B),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,me=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=v.stencil?Ta:ca,me=v.stencil?Sa:_r);let Le={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Le),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new os(h.textureWidth,h.textureHeight,{format:hi,type:qi,depthTexture:new Rl(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new os(f.framebufferWidth,f.framebufferHeight,{format:hi,type:qi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(W){for(let Z=0;Z<W.removed.length;Z++){let ie=W.removed[Z],me=R.indexOf(ie);me>=0&&(R[me]=null,T[me].disconnect(ie))}for(let Z=0;Z<W.added.length;Z++){let ie=W.added[Z],me=R.indexOf(ie);if(me===-1){for(let Le=0;Le<T.length;Le++)if(Le>=R.length){R.push(ie),me=Le;break}else if(R[Le]===null){R[Le]=ie,me=Le;break}if(me===-1)break}let te=T[me];te&&te.connect(ie)}}let O=new F,j=new F;function K(W,Z,ie){O.setFromMatrixPosition(Z.matrixWorld),j.setFromMatrixPosition(ie.matrixWorld);let me=O.distanceTo(j),te=Z.projectionMatrix.elements,Le=ie.projectionMatrix.elements,mt=te[14]/(te[10]-1),U=te[14]/(te[10]+1),Je=(te[9]+1)/te[5],Ue=(te[9]-1)/te[5],Ae=(te[8]-1)/te[0],ve=(Le[8]+1)/Le[0],lt=mt*Ae,Ee=mt*ve,Ye=me/(-Ae+ve),qt=Ye*-Ae;if(Z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(qt),W.translateZ(Ye),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),te[10]===-1)W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let Ct=mt+Ye,D=U+Ye,S=lt-qt,X=Ee+(me-qt),Q=Je*U/D*Ct,re=Ue*U/D*Ct;W.projectionMatrix.makePerspective(S,X,Q,re,Ct,D),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ee(W,Z){Z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Z=W.near,ie=W.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),N.near=C.near=w.near=Z,N.far=C.far=w.far=ie,(P!==N.near||y!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,y=N.far),N.layers.mask=W.layers.mask|6,w.layers.mask=N.layers.mask&3,C.layers.mask=N.layers.mask&5;let me=W.parent,te=N.cameras;ee(N,me);for(let Le=0;Le<te.length;Le++)ee(te[Le],me);te.length===2?K(N,w,C):N.projectionMatrix.copy(w.projectionMatrix),J(W,N,me)};function J(W,Z,ie){ie===null?W.matrix.copy(Z.matrixWorld):(W.matrix.copy(ie.matrixWorld),W.matrix.invert(),W.matrix.multiply(Z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Z.projectionMatrix),W.projectionMatrixInverse.copy(Z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=jr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(W){c=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(W){return p[W]};let se=null;function oe(W,Z){if(u=Z.getViewerPose(l||o),g=Z,u!==null){let ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let me=!1;ie.length!==N.cameras.length&&(N.cameras.length=0,me=!0);for(let U=0;U<ie.length;U++){let Je=ie[U],Ue=null;if(f!==null)Ue=f.getViewport(Je);else{let ve=d.getViewSubImage(h,Je);Ue=ve.viewport,U===0&&(e.setRenderTargetTextures(_,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(_))}let Ae=A[U];Ae===void 0&&(Ae=new cn,Ae.layers.enable(U),Ae.viewport=new yt,A[U]=Ae),Ae.matrix.fromArray(Je.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Je.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),U===0&&(N.matrix.copy(Ae.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),me===!0&&N.cameras.push(Ae)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let U=d.getDepthInformation(ie[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let U=0;U<ie.length;U++){let Je=ie[U].camera;if(Je){let Ue=p[Je];Ue||(Ue=new Pl,p[Je]=Ue);let Ae=d.getCameraImage(Je);Ue.sourceTexture=Ae}}}}for(let ie=0;ie<T.length;ie++){let me=R[ie],te=T[ie];me!==null&&te!==void 0&&te.update(me,Z,l||o)}se&&se(W,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let he=new jx;he.setAnimationLoop(oe),this.setAnimationLoop=function(W){se=W},this.dispose=function(){}}},ho=new ci,XS=new Fe;function qS(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,lp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,ho.copy(_),ho.x*=-1,ho.y*=-1,ho.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ho.y*=-1,ho.z*=-1),m.envMapRotation.value.setFromMatrix4(XS.makeRotationFromEuler(ho)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function YS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let _=M.program;i.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(v,T);let R=e.render.frame;r[v.id]!==R&&(h(v),r[v.id]=R)}function u(v){let M=d();v.__bindingPointIndex=M;let _=n.createBuffer(),T=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,T,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){let M=s[v.id],_=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let R=0,B=_.length;R<B;R++){let k=Array.isArray(_[R])?_[R]:[_[R]];for(let w=0,C=k.length;w<C;w++){let A=k[w];if(f(A,R,w,T)===!0){let N=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],y=0;for(let L=0;L<P.length;L++){let I=P[L],z=x(I);typeof I=="number"||typeof I=="boolean"?(A.__data[0]=I,n.bufferSubData(n.UNIFORM_BUFFER,N+y,A.__data)):I.isMatrix3?(A.__data[0]=I.elements[0],A.__data[1]=I.elements[1],A.__data[2]=I.elements[2],A.__data[3]=0,A.__data[4]=I.elements[3],A.__data[5]=I.elements[4],A.__data[6]=I.elements[5],A.__data[7]=0,A.__data[8]=I.elements[6],A.__data[9]=I.elements[7],A.__data[10]=I.elements[8],A.__data[11]=0):(I.toArray(A.__data,y),y+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,M,_,T){let R=v.value,B=M+"_"+_;if(T[B]===void 0)return typeof R=="number"||typeof R=="boolean"?T[B]=R:T[B]=R.clone(),!0;{let k=T[B];if(typeof R=="number"||typeof R=="boolean"){if(k!==R)return T[B]=R,!0}else if(k.equals(R)===!1)return k.copy(R),!0}return!1}function g(v){let M=v.uniforms,_=0,T=16;for(let B=0,k=M.length;B<k;B++){let w=Array.isArray(M[B])?M[B]:[M[B]];for(let C=0,A=w.length;C<A;C++){let N=w[C],P=Array.isArray(N.value)?N.value:[N.value];for(let y=0,L=P.length;y<L;y++){let I=P[y],z=x(I),O=_%T,j=O%z.boundary,K=O+j;_+=j,K!==0&&T-K<z.storage&&(_+=T-K),N.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=z.storage}}}let R=_%T;return R>0&&(_+=T-R),v.__size=_,v.__cache={},this}function x(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function m(v){let M=v.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ec=class{constructor(e={}){let{canvas:t=_x(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=Qt;let R=0,B=0,k=null,w=-1,C=null,A=new yt,N=new yt,P=null,y=new _e(0),L=0,I=t.width,z=t.height,O=1,j=null,K=null,ee=new yt(0,0,I,z),J=new yt(0,0,I,z),se=!1,oe=new dr,he=!1,W=!1,Z=new Fe,ie=new F,me=new yt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function mt(){return k===null?O:1}let U=i;function Je(E,G){return t.getContext(E,G)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ae,!1),U===null){let G="webgl2";if(U=Je(G,E),U===null)throw Je(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ue,Ae,ve,lt,Ee,Ye,qt,Ct,D,S,X,Q,re,$,He,fe,Ne,Oe,ue,Se,Ke,ze,ye,it;function H(){Ue=new dw(U),Ue.init(),ze=new GS(U,Ue),Ae=new sw(U,Ue,e,ze),ve=new zS(U,Ue),Ae.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),lt=new pw(U),Ee=new ES,Ye=new HS(U,Ue,ve,Ee,Ae,ze,lt),qt=new ow(_),Ct=new uw(_),D=new bv(U),ye=new nw(U,D),S=new hw(U,D,lt,ye),X=new gw(U,S,D,lt),ue=new mw(U,Ae,Ye),fe=new rw(Ee),Q=new AS(_,qt,Ct,Ue,Ae,ye,fe),re=new qS(_,Ee),$=new RS,He=new BS(Ue),Oe=new tw(_,qt,Ct,ve,X,f,c),Ne=new US(_,X,Ae),it=new YS(U,lt,Ae,ve),Se=new iw(U,Ue,lt),Ke=new fw(U,Ue,lt),lt.programs=Q.programs,_.capabilities=Ae,_.extensions=Ue,_.properties=Ee,_.renderLists=$,_.shadowMap=Ne,_.state=ve,_.info=lt}H();let de=new Ap(_,U);this.xr=de,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(E){E!==void 0&&(O=E,this.setSize(I,z,!1))},this.getSize=function(E){return E.set(I,z)},this.setSize=function(E,G,q=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=E,z=G,t.width=Math.floor(E*O),t.height=Math.floor(G*O),q===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(I*O,z*O).floor()},this.setDrawingBufferSize=function(E,G,q){I=E,z=G,O=q,t.width=Math.floor(E*q),t.height=Math.floor(G*q),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(A)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,G,q,Y){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,G,q,Y),ve.viewport(A.copy(ee).multiplyScalar(O).round())},this.getScissor=function(E){return E.copy(J)},this.setScissor=function(E,G,q,Y){E.isVector4?J.set(E.x,E.y,E.z,E.w):J.set(E,G,q,Y),ve.scissor(N.copy(J).multiplyScalar(O).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){ve.setScissorTest(se=E)},this.setOpaqueSort=function(E){j=E},this.setTransparentSort=function(E){K=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,q=!0){let Y=0;if(E){let V=!1;if(k!==null){let le=k.texture.format;V=le===xd||le===gd||le===md}if(V){let le=k.texture.type,Me=le===qi||le===_r||le===Ma||le===Sa||le===hd||le===fd,Ie=Oe.getClearColor(),Re=Oe.getClearAlpha(),je=Ie.r,Ze=Ie.g,Ge=Ie.b;Me?(g[0]=je,g[1]=Ze,g[2]=Ge,g[3]=Re,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=je,x[1]=Ze,x[2]=Ge,x[3]=Re,U.clearBufferiv(U.COLOR,0,x))}else Y|=U.COLOR_BUFFER_BIT}G&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Oe.dispose(),$.dispose(),He.dispose(),Ee.dispose(),qt.dispose(),Ct.dispose(),X.dispose(),ye.dispose(),it.dispose(),Q.dispose(),de.dispose(),de.removeEventListener("sessionstart",es),de.removeEventListener("sessionend",Ug),Ur.stop()};function ge(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=lt.autoReset,G=Ne.enabled,q=Ne.autoUpdate,Y=Ne.needsUpdate,V=Ne.type;H(),lt.autoReset=E,Ne.enabled=G,Ne.autoUpdate=q,Ne.needsUpdate=Y,Ne.type=V}function ae(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ne(E){let G=E.target;G.removeEventListener("dispose",ne),De(G)}function De(E){Qe(E),Ee.remove(E)}function Qe(E){let G=Ee.get(E).programs;G!==void 0&&(G.forEach(function(q){Q.releaseProgram(q)}),E.isShaderMaterial&&Q.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,q,Y,V,le){G===null&&(G=te);let Me=V.isMesh&&V.matrixWorld.determinant()<0,Ie=ob(E,G,q,Y,V);ve.setMaterial(Y,Me);let Re=q.index,je=1;if(Y.wireframe===!0){if(Re=S.getWireframeAttribute(q),Re===void 0)return;je=2}let Ze=q.drawRange,Ge=q.attributes.position,ut=Ze.start*je,kt=(Ze.start+Ze.count)*je;le!==null&&(ut=Math.max(ut,le.start*je),kt=Math.min(kt,(le.start+le.count)*je)),Re!==null?(ut=Math.max(ut,0),kt=Math.min(kt,Re.count)):Ge!=null&&(ut=Math.max(ut,0),kt=Math.min(kt,Ge.count));let $t=kt-ut;if($t<0||$t===1/0)return;ye.setup(V,Y,Ie,q,Re);let Vt,Ft=Se;if(Re!==null&&(Vt=D.get(Re),Ft=Ke,Ft.setIndex(Vt)),V.isMesh)Y.wireframe===!0?(ve.setLineWidth(Y.wireframeLinewidth*mt()),Ft.setMode(U.LINES)):Ft.setMode(U.TRIANGLES);else if(V.isLine){let Xe=Y.linewidth;Xe===void 0&&(Xe=1),ve.setLineWidth(Xe*mt()),V.isLineSegments?Ft.setMode(U.LINES):V.isLineLoop?Ft.setMode(U.LINE_LOOP):Ft.setMode(U.LINE_STRIP)}else V.isPoints?Ft.setMode(U.POINTS):V.isSprite&&Ft.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)da("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))Ft.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Xe=V._multiDrawStarts,Kt=V._multiDrawCounts,_t=V._multiDrawCount,ri=Re?D.get(Re).bytesPerElement:1,Ho=Ee.get(Y).currentProgram.getUniforms();for(let oi=0;oi<_t;oi++)Ho.setValue(U,"_gl_DrawID",oi),Ft.render(Xe[oi]/ri,Kt[oi])}else if(V.isInstancedMesh)Ft.renderInstances(ut,$t,V.count);else if(q.isInstancedBufferGeometry){let Xe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Kt=Math.min(q.instanceCount,Xe);Ft.renderInstances(ut,$t,Kt)}else Ft.render(ut,$t)};function Gt(E,G,q){E.transparent===!0&&E.side===Dt&&E.forceSinglePass===!1?(E.side=Dn,E.needsUpdate=!0,Kc(E,G,q),E.side=Vi,E.needsUpdate=!0,Kc(E,G,q),E.side=Dt):Kc(E,G,q)}this.compile=function(E,G,q=null){q===null&&(q=E),p=He.get(q),p.init(G),M.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Y=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let le=V.material;if(le)if(Array.isArray(le))for(let Me=0;Me<le.length;Me++){let Ie=le[Me];Gt(Ie,q,V),Y.add(Ie)}else Gt(le,q,V),Y.add(le)}),p=M.pop(),Y},this.compileAsync=function(E,G,q=null){let Y=this.compile(E,G,q);return new Promise(V=>{function le(){if(Y.forEach(function(Me){Ee.get(Me).currentProgram.isReady()&&Y.delete(Me)}),Y.size===0){V(E);return}setTimeout(le,10)}Ue.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Tt=null;function Ts(E){Tt&&Tt(E)}function es(){Ur.stop()}function Ug(){Ur.start()}let Ur=new jx;Ur.setAnimationLoop(Ts),typeof self<"u"&&Ur.setContext(self),this.setAnimationLoop=function(E){Tt=E,de.setAnimationLoop(E),E===null?Ur.stop():Ur.start()},de.addEventListener("sessionstart",es),de.addEventListener("sessionend",Ug),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,G,k),p=He.get(E,M.length),p.init(G),M.push(p),Z.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),oe.setFromProjectionMatrix(Z,Hi,G.reversedDepth),W=this.localClippingEnabled,he=fe.init(this.clippingPlanes,W),m=$.get(E,v.length),m.init(),v.push(m),de.enabled===!0&&de.isPresenting===!0){let le=_.xr.getDepthSensingMesh();le!==null&&Zh(le,G,-1/0,_.sortObjects)}Zh(E,G,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(j,K),Le=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Le&&Oe.addToRenderList(m,E),this.info.render.frame++,he===!0&&fe.beginShadows();let q=p.state.shadowsArray;Ne.render(q,E,G),he===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){let le=G.cameras;if(V.length>0)for(let Me=0,Ie=le.length;Me<Ie;Me++){let Re=le[Me];zg(Y,V,E,Re)}Le&&Oe.render(E);for(let Me=0,Ie=le.length;Me<Ie;Me++){let Re=le[Me];Og(m,E,Re,Re.viewport)}}else V.length>0&&zg(Y,V,E,G),Le&&Oe.render(E),Og(m,E,G);k!==null&&B===0&&(Ye.updateMultisampleRenderTarget(k),Ye.updateRenderTargetMipmap(k)),E.isScene===!0&&E.onAfterRender(_,E,G),ye.resetDefaultState(),w=-1,C=null,M.pop(),M.length>0?(p=M[M.length-1],he===!0&&fe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Zh(E,G,q,Y){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||oe.intersectsSprite(E)){Y&&me.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Z);let Me=X.update(E),Ie=E.material;Ie.visible&&m.push(E,Me,Ie,q,me.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||oe.intersectsObject(E))){let Me=X.update(E),Ie=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),me.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),me.copy(Me.boundingSphere.center)),me.applyMatrix4(E.matrixWorld).applyMatrix4(Z)),Array.isArray(Ie)){let Re=Me.groups;for(let je=0,Ze=Re.length;je<Ze;je++){let Ge=Re[je],ut=Ie[Ge.materialIndex];ut&&ut.visible&&m.push(E,Me,ut,q,me.z,Ge)}}else Ie.visible&&m.push(E,Me,Ie,q,me.z,null)}}let le=E.children;for(let Me=0,Ie=le.length;Me<Ie;Me++)Zh(le[Me],G,q,Y)}function Og(E,G,q,Y){let V=E.opaque,le=E.transmissive,Me=E.transparent;p.setupLightsView(q),he===!0&&fe.setGlobalState(_.clippingPlanes,q),Y&&ve.viewport(A.copy(Y)),V.length>0&&jc(V,G,q),le.length>0&&jc(le,G,q),Me.length>0&&jc(Me,G,q),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function zg(E,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new os(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?wa:qi,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let le=p.state.transmissionRenderTarget[Y.id],Me=Y.viewport||A;le.setSize(Me.z*_.transmissionResolutionScale,Me.w*_.transmissionResolutionScale);let Ie=_.getRenderTarget(),Re=_.getActiveCubeFace(),je=_.getActiveMipmapLevel();_.setRenderTarget(le),_.getClearColor(y),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),Le&&Oe.render(q);let Ze=_.toneMapping;_.toneMapping=Gs;let Ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),he===!0&&fe.setGlobalState(_.clippingPlanes,Y),jc(E,q,Y),Ye.updateMultisampleRenderTarget(le),Ye.updateRenderTargetMipmap(le),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let kt=0,$t=G.length;kt<$t;kt++){let Vt=G[kt],Ft=Vt.object,Xe=Vt.geometry,Kt=Vt.material,_t=Vt.group;if(Kt.side===Dt&&Ft.layers.test(Y.layers)){let ri=Kt.side;Kt.side=Dn,Kt.needsUpdate=!0,Hg(Ft,q,Y,Xe,Kt,_t),Kt.side=ri,Kt.needsUpdate=!0,ut=!0}}ut===!0&&(Ye.updateMultisampleRenderTarget(le),Ye.updateRenderTargetMipmap(le))}_.setRenderTarget(Ie,Re,je),_.setClearColor(y,L),Ge!==void 0&&(Y.viewport=Ge),_.toneMapping=Ze}function jc(E,G,q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let V=0,le=E.length;V<le;V++){let Me=E[V],Ie=Me.object,Re=Me.geometry,je=Me.group,Ze=Me.material;Ze.allowOverride===!0&&Y!==null&&(Ze=Y),Ie.layers.test(q.layers)&&Hg(Ie,G,q,Re,Ze,je)}}function Hg(E,G,q,Y,V,le){E.onBeforeRender(_,G,q,Y,V,le),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(_,G,q,Y,E,le),V.transparent===!0&&V.side===Dt&&V.forceSinglePass===!1?(V.side=Dn,V.needsUpdate=!0,_.renderBufferDirect(q,G,Y,V,E,le),V.side=Vi,V.needsUpdate=!0,_.renderBufferDirect(q,G,Y,V,E,le),V.side=Dt):_.renderBufferDirect(q,G,Y,V,E,le),E.onAfterRender(_,G,q,Y,V,le)}function Kc(E,G,q){G.isScene!==!0&&(G=te);let Y=Ee.get(E),V=p.state.lights,le=p.state.shadowsArray,Me=V.state.version,Ie=Q.getParameters(E,V.state,le,G,q),Re=Q.getProgramCacheKey(Ie),je=Y.programs;Y.environment=E.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(E.isMeshStandardMaterial?Ct:qt).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,je===void 0&&(E.addEventListener("dispose",ne),je=new Map,Y.programs=je);let Ze=je.get(Re);if(Ze!==void 0){if(Y.currentProgram===Ze&&Y.lightsStateVersion===Me)return Vg(E,Ie),Ze}else Ie.uniforms=Q.getUniforms(E),E.onBeforeCompile(Ie,_),Ze=Q.acquireProgram(Ie,Re),je.set(Re,Ze),Y.uniforms=Ie.uniforms;let Ge=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=fe.uniform),Vg(E,Ie),Y.needsLights=lb(E),Y.lightsStateVersion=Me,Y.needsLights&&(Ge.ambientLightColor.value=V.state.ambient,Ge.lightProbe.value=V.state.probe,Ge.directionalLights.value=V.state.directional,Ge.directionalLightShadows.value=V.state.directionalShadow,Ge.spotLights.value=V.state.spot,Ge.spotLightShadows.value=V.state.spotShadow,Ge.rectAreaLights.value=V.state.rectArea,Ge.ltc_1.value=V.state.rectAreaLTC1,Ge.ltc_2.value=V.state.rectAreaLTC2,Ge.pointLights.value=V.state.point,Ge.pointLightShadows.value=V.state.pointShadow,Ge.hemisphereLights.value=V.state.hemi,Ge.directionalShadowMap.value=V.state.directionalShadowMap,Ge.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ge.spotShadowMap.value=V.state.spotShadowMap,Ge.spotLightMatrix.value=V.state.spotLightMatrix,Ge.spotLightMap.value=V.state.spotLightMap,Ge.pointShadowMap.value=V.state.pointShadowMap,Ge.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Ze,Y.uniformsList=null,Ze}function Gg(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Ra.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Vg(E,G){let q=Ee.get(E);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function ob(E,G,q,Y,V){G.isScene!==!0&&(G=te),Ye.resetTextureUnits();let le=G.fog,Me=Y.isMeshStandardMaterial?G.environment:null,Ie=k===null?_.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Pn,Re=(Y.isMeshStandardMaterial?Ct:qt).get(Y.envMap||Me),je=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ge=!!q.morphAttributes.position,ut=!!q.morphAttributes.normal,kt=!!q.morphAttributes.color,$t=Gs;Y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&($t=_.toneMapping);let Vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ft=Vt!==void 0?Vt.length:0,Xe=Ee.get(Y),Kt=p.state.lights;if(he===!0&&(W===!0||E!==C)){let Vn=E===C&&Y.id===w;fe.setState(Y,E,Vn)}let _t=!1;Y.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Kt.state.version||Xe.outputColorSpace!==Ie||V.isBatchedMesh&&Xe.batching===!1||!V.isBatchedMesh&&Xe.batching===!0||V.isBatchedMesh&&Xe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Xe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Xe.instancing===!1||!V.isInstancedMesh&&Xe.instancing===!0||V.isSkinnedMesh&&Xe.skinning===!1||!V.isSkinnedMesh&&Xe.skinning===!0||V.isInstancedMesh&&Xe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Xe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Xe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Xe.instancingMorph===!1&&V.morphTexture!==null||Xe.envMap!==Re||Y.fog===!0&&Xe.fog!==le||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==fe.numPlanes||Xe.numIntersection!==fe.numIntersection)||Xe.vertexAlphas!==je||Xe.vertexTangents!==Ze||Xe.morphTargets!==Ge||Xe.morphNormals!==ut||Xe.morphColors!==kt||Xe.toneMapping!==$t||Xe.morphTargetsCount!==Ft)&&(_t=!0):(_t=!0,Xe.__version=Y.version);let ri=Xe.currentProgram;_t===!0&&(ri=Kc(Y,G,V));let Ho=!1,oi=!1,il=!1,Zt=ri.getUniforms(),gi=Xe.uniforms;if(ve.useProgram(ri.program)&&(Ho=!0,oi=!0,il=!0),Y.id!==w&&(w=Y.id,oi=!0),Ho||C!==E){ve.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Zt.setValue(U,"projectionMatrix",E.projectionMatrix),Zt.setValue(U,"viewMatrix",E.matrixWorldInverse);let Jn=Zt.map.cameraPosition;Jn!==void 0&&Jn.setValue(U,ie.setFromMatrixPosition(E.matrixWorld)),Ae.logarithmicDepthBuffer&&Zt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Zt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),C!==E&&(C=E,oi=!0,il=!0)}if(V.isSkinnedMesh){Zt.setOptional(U,V,"bindMatrix"),Zt.setOptional(U,V,"bindMatrixInverse");let Vn=V.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Zt.setValue(U,"boneTexture",Vn.boneTexture,Ye))}V.isBatchedMesh&&(Zt.setOptional(U,V,"batchingTexture"),Zt.setValue(U,"batchingTexture",V._matricesTexture,Ye),Zt.setOptional(U,V,"batchingIdTexture"),Zt.setValue(U,"batchingIdTexture",V._indirectTexture,Ye),Zt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Zt.setValue(U,"batchingColorTexture",V._colorsTexture,Ye));let xi=q.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&ue.update(V,q,ri),(oi||Xe.receiveShadow!==V.receiveShadow)&&(Xe.receiveShadow=V.receiveShadow,Zt.setValue(U,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(gi.envMap.value=Re,gi.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(gi.envMapIntensity.value=G.environmentIntensity),oi&&(Zt.setValue(U,"toneMappingExposure",_.toneMappingExposure),Xe.needsLights&&ab(gi,il),le&&Y.fog===!0&&re.refreshFogUniforms(gi,le),re.refreshMaterialUniforms(gi,Y,O,z,p.state.transmissionRenderTarget[E.id]),Ra.upload(U,Gg(Xe),gi,Ye)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ra.upload(U,Gg(Xe),gi,Ye),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Zt.setValue(U,"center",V.center),Zt.setValue(U,"modelViewMatrix",V.modelViewMatrix),Zt.setValue(U,"normalMatrix",V.normalMatrix),Zt.setValue(U,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Vn=Y.uniformsGroups;for(let Jn=0,Jh=Vn.length;Jn<Jh;Jn++){let Or=Vn[Jn];it.update(Or,ri),it.bind(Or,ri)}}return ri}function ab(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function lb(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,G,q){let Y=Ee.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ee.get(E.texture).__webglTexture=G,Ee.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let q=Ee.get(E);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};let cb=U.createFramebuffer();this.setRenderTarget=function(E,G=0,q=0){k=E,R=G,B=q;let Y=!0,V=null,le=!1,Me=!1;if(E){let Re=Ee.get(E);if(Re.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Re.__webglFramebuffer===void 0)Ye.setupRenderTarget(E);else if(Re.__hasExternalTextures)Ye.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ge=E.depthTexture;if(Re.__boundDepthTexture!==Ge){if(Ge!==null&&Ee.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(E)}}let je=E.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Me=!0);let Ze=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?V=Ze[G][q]:V=Ze[G],le=!0):E.samples>0&&Ye.useMultisampledRTT(E)===!1?V=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?V=Ze[q]:V=Ze,A.copy(E.viewport),N.copy(E.scissor),P=E.scissorTest}else A.copy(ee).multiplyScalar(O).floor(),N.copy(J).multiplyScalar(O).floor(),P=se;if(q!==0&&(V=cb),ve.bindFramebuffer(U.FRAMEBUFFER,V)&&Y&&ve.drawBuffers(E,V),ve.viewport(A),ve.scissor(N),ve.setScissorTest(P),le){let Re=Ee.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Re.__webglTexture,q)}else if(Me){let Re=G;for(let je=0;je<E.textures.length;je++){let Ze=Ee.get(E.textures[je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+je,Ze.__webglTexture,q,Re)}}else if(E!==null&&q!==0){let Re=Ee.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Re.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(E,G,q,Y,V,le,Me,Ie=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re){ve.bindFramebuffer(U.FRAMEBUFFER,Re);try{let je=E.textures[Ie],Ze=je.format,Ge=je.type;if(!Ae.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Y&&q>=0&&q<=E.height-V&&(E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(G,q,Y,V,ze.convert(Ze),ze.convert(Ge),le))}finally{let je=k!==null?Ee.get(k).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(E,G,q,Y,V,le,Me,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Re=Re[Me]),Re)if(G>=0&&G<=E.width-Y&&q>=0&&q<=E.height-V){ve.bindFramebuffer(U.FRAMEBUFFER,Re);let je=E.textures[Ie],Ze=je.format,Ge=je.type;if(!Ae.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(G,q,Y,V,ze.convert(Ze),ze.convert(Ge),0);let kt=k!==null?Ee.get(k).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,kt);let $t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await yx(U,$t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.deleteBuffer(ut),U.deleteSync($t),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,q=0){let Y=Math.pow(2,-q),V=Math.floor(E.image.width*Y),le=Math.floor(E.image.height*Y),Me=G!==null?G.x:0,Ie=G!==null?G.y:0;Ye.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Me,Ie,V,le),ve.unbindTexture()};let ub=U.createFramebuffer(),db=U.createFramebuffer();this.copyTextureToTexture=function(E,G,q=null,Y=null,V=0,le=null){le===null&&(V!==0?(da("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=V,V=0):le=0);let Me,Ie,Re,je,Ze,Ge,ut,kt,$t,Vt=E.isCompressedTexture?E.mipmaps[le]:E.image;if(q!==null)Me=q.max.x-q.min.x,Ie=q.max.y-q.min.y,Re=q.isBox3?q.max.z-q.min.z:1,je=q.min.x,Ze=q.min.y,Ge=q.isBox3?q.min.z:0;else{let xi=Math.pow(2,-V);Me=Math.floor(Vt.width*xi),Ie=Math.floor(Vt.height*xi),E.isDataArrayTexture?Re=Vt.depth:E.isData3DTexture?Re=Math.floor(Vt.depth*xi):Re=1,je=0,Ze=0,Ge=0}Y!==null?(ut=Y.x,kt=Y.y,$t=Y.z):(ut=0,kt=0,$t=0);let Ft=ze.convert(G.format),Xe=ze.convert(G.type),Kt;G.isData3DTexture?(Ye.setTexture3D(G,0),Kt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ye.setTexture2DArray(G,0),Kt=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(G,0),Kt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let _t=U.getParameter(U.UNPACK_ROW_LENGTH),ri=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ho=U.getParameter(U.UNPACK_SKIP_PIXELS),oi=U.getParameter(U.UNPACK_SKIP_ROWS),il=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Vt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Vt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,je),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge);let Zt=E.isDataArrayTexture||E.isData3DTexture,gi=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let xi=Ee.get(E),Vn=Ee.get(G),Jn=Ee.get(xi.__renderTarget),Jh=Ee.get(Vn.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,Jn.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Jh.__webglFramebuffer);for(let Or=0;Or<Re;Or++)Zt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,V,Ge+Or),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(G).__webglTexture,le,$t+Or)),U.blitFramebuffer(je,Ze,Me,Ie,ut,kt,Me,Ie,U.DEPTH_BUFFER_BIT,U.NEAREST);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Ee.has(E)){let xi=Ee.get(E),Vn=Ee.get(G);ve.bindFramebuffer(U.READ_FRAMEBUFFER,ub),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,db);for(let Jn=0;Jn<Re;Jn++)Zt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xi.__webglTexture,V,Ge+Jn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xi.__webglTexture,V),gi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vn.__webglTexture,le,$t+Jn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vn.__webglTexture,le),V!==0?U.blitFramebuffer(je,Ze,Me,Ie,ut,kt,Me,Ie,U.COLOR_BUFFER_BIT,U.NEAREST):gi?U.copyTexSubImage3D(Kt,le,ut,kt,$t+Jn,je,Ze,Me,Ie):U.copyTexSubImage2D(Kt,le,ut,kt,je,Ze,Me,Ie);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gi?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Kt,le,ut,kt,$t,Me,Ie,Re,Ft,Xe,Vt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Kt,le,ut,kt,$t,Me,Ie,Re,Ft,Vt.data):U.texSubImage3D(Kt,le,ut,kt,$t,Me,Ie,Re,Ft,Xe,Vt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,le,ut,kt,Me,Ie,Ft,Xe,Vt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,le,ut,kt,Vt.width,Vt.height,Ft,Vt.data):U.texSubImage2D(U.TEXTURE_2D,le,ut,kt,Me,Ie,Ft,Xe,Vt);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ri),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ho),U.pixelStorei(U.UNPACK_SKIP_ROWS,oi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,il),le===0&&G.generateMipmaps&&U.generateMipmap(Kt),ve.unbindTexture()},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&Ye.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ye.setTextureCube(E,0):E.isData3DTexture?Ye.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ye.setTexture2DArray(E,0):Ye.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){R=0,B=0,k=null,ve.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function e_(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ht,l=0;for(let u=0;u<n.length;++u){let d=n[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Qx(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][h]);let g=Qx(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Qx(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Wt(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){let x=u.getComponent(h,g);a.setComponent(h+d,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Cp(n,e){if(e===ep)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Aa||e===Zl){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Aa)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var $d=class extends us{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Xp(t)}),this.register(function(t){return new qp(t)}),this.register(function(t){return new Yp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Op(t)}),this.register(function(t){return new zp(t)}),this.register(function(t){return new Hp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Gp(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Wp(t)}),this.register(function(t){return new Vp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new jp(t)}),this.register(function(t){return new Kp(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=zs.extractUrlBase(e);o=zs.resolveURL(l,this.path)}else o=zs.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ya(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===r_){try{o[ct.KHR_BINARY_GLTF]=new Zp(e)}catch(d){s&&s(d);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new im(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case ct.KHR_MATERIALS_UNLIT:o[d]=new kp;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[d]=new Jp(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[d]=new $p;break;case ct.KHR_MESH_QUANTIZATION:o[d]=new Qp;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function jS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ip=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Pn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new pr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new fr(u),l.distance=d;break;case"spot":l=new zl(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ps(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},kp=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,i){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Pn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Qt))}return Promise.all(s)}},Dp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Bp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(r)}},Np=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Fp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Up=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Pn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Qt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Op=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},zp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(a[0],a[1],a[2],Pn),Promise.all(r)}},Hp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Gp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(a[0],a[1],a[2],Pn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Qt)),Promise.all(r)}},Vp=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Wp=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:$n}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Xp=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},qp=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Yp=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},jp=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},Kp=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==wi.TRIANGLES&&l.mode!==wi.TRIANGLE_STRIP&&l.mode!==wi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let x=new Fe,m=new F,p=new Mn,v=new F(1,1,1),M=new ui(g.geometry,g.material,h);for(let _=0;_<h;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),M.setMatrixAt(_,x.compose(m,p,v));for(let _ in c)if(_==="_COLOR_0"){let T=c[_];M.instanceColor=new ur(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Xt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},r_="glTF",tc=12,t_={JSON:1313821514,BIN:5130562},Zp=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,tc),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==r_)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-tc,r=new DataView(e,tc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===t_.JSON){let l=new Uint8Array(e,tc+o,a);this.content=i.decode(l)}else if(c===t_.BIN){let l=tc+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Jp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=tm[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=tm[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],f=La[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}d(f)},a,l,Pn,h)})})}},$p=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Qp=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Qd=class extends Ns{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,d=(i-t)/u,h=d*d,f=h*d,g=e*l,x=g-l,m=-2*f+3*h,p=f-h,v=1-m,M=p-h+d;for(let _=0;_!==a;_++){let T=o[x+_+a],R=o[x+_+c]*u,B=o[g+_+a],k=o[g+_]*u;r[_]=v*T+M*R+m*B+p*k}return r}},KS=new Mn,em=class extends Qd{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return KS.fromArray(r).normalize().toArray(r),r}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},La={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n_={9728:en,9729:qn,9984:ud,9985:va,9986:hs,9987:Xi},i_={33071:ns,33648:la,10497:ss},Rp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tm={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ZS={CUBICSPLINE:void 0,LINEAR:Yr,STEP:qr},Pp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function JS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Bs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vi})),n.DefaultMaterial}function mo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ps(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $S(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(i){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function QS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function e2(n){let e,t=n.extensions&&n.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Lp(t.attributes):e=n.indices+":"+Lp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Lp(n.targets[i]);return e}function Lp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function nm(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function t2(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var n2=new Fe,im=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new Ul(this.options.manager):this.textureLoader=new Hl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ya(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return mo(r,a,s),ps(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(zs.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Rp[s.type],a=La[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Wt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Rp[s.type],l=La[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==d){let p=Math.floor(h/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(v);M||(x=new l(a,p*f,s.count*f/u),M=new Kr(x,f/u),t.cache.add(v,M)),m=new cr(M,c,h%f/u,g)}else a===null?x=new l(s.count*c):x=new l(a,h,s.count*c),m=new Wt(x,c,g);if(s.sparse!==void 0){let p=Rp.SCALAR,v=La[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new v(o[1],M,s.sparse.count*p),R=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let B=0,k=T.length;B<k;B++){let w=T[B];if(m.setX(w,R[B*c]),c>=2&&m.setY(w,R[B*c+1]),c>=3&&m.setZ(w,R[B*c+2]),c>=4&&m.setW(w,R[B*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=n_[h.magFilter]||qn,u.minFilter=n_[h.minFilter]||Xi,u.wrapS=i_[h.wrapS]||ss,u.wrapT=i_[h.wrapT]||ss,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==qn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let h=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new fn(x);m.needsUpdate=!0,h(m)}),t.load(zs.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),ps(d,o),d.userData.mimeType=o.mimeType||t2(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new xa,In.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new hr,In.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Bs}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let d=s[ct.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Pn),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Qt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Dt);let u=r.alphaMode||Pp.OPAQUE;if(u===Pp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Pp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Lt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Lt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Lt){let d=r.emissiveFactor;a.emissive=new _e().setRGB(d[0],d[1],d[2],Pn)}return r.emissiveTexture!==void 0&&o!==Lt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Qt)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),ps(d,r),t.associations.set(d,{materials:e}),r.extensions&&mo(s,d,r),d})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return s_(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=e2(l),d=s[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=s_(new ht,l,t),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?JS(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,v=l[f];if(m.mode===wi.TRIANGLES||m.mode===wi.TRIANGLE_STRIP||m.mode===wi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Al(x,v):new At(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===wi.TRIANGLE_STRIP?p.geometry=Cp(p.geometry,Zl):m.mode===wi.TRIANGLE_FAN&&(p.geometry=Cp(p.geometry,Aa));else if(m.mode===wi.LINES)p=new Ds(x,v);else if(m.mode===wi.LINE_STRIP)p=new Jr(x,v);else if(m.mode===wi.LINE_LOOP)p=new $r(x,v);else if(m.mode===wi.POINTS)p=new Qr(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&QS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ps(p,r),m.extensions&&mo(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&mo(s,d[0],r),d[0];let h=new xt;r.extensions&&mo(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new cn($l.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Os(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ps(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let h=new Fe;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Cl(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],x=d[3],m=d[4],p=[];for(let M=0,_=h.length;M<_;M++){let T=h[M],R=f[M],B=g[M],k=x[M],w=m[M];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let C=i._createAnimationTracks(T,R,B,k,w);if(C)for(let A=0;A<C.length;A++)p.push(C[A])}let v=new Fl(r,void 0,p);return ps(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,n2)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new ga:l.length>1?u=new xt:l.length===1?u=l[0]:u=new Xt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),ps(u,r),r.extensions&&mo(i,u,r),r.matrix!==void 0){let d=new Fe;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new xt;i.name&&(r.name=s.createUniqueName(i.name)),ps(r,i),i.extensions&&mo(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof In||h instanceof fn)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];yr[r.path]===yr.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(yr[r.path]){case yr.weights:l=as;break;case yr.rotation:l=ls;break;case yr.translation:case yr.scale:l=cs;break;default:i.itemSize===1?l=as:l=cs;break}let u=s.interpolation!==void 0?ZS[s.interpolation]:Yr,d=this._getArrayFromAccessor(i);for(let h=0,f=c.length;h<f;h++){let g=new l(c[h]+"."+yr[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=nm(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ls?em:Qd;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function i2(n,e,t){let i=e.attributes,s=new un;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let u=nm(La[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,c=new F;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=nm(La[h.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Ln;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function s_(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=tm[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return dt.workingColorSpace!==Pn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),ps(n,e),i2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?$S(n,e.targets,t):n})}var o_=[[26.8,-3.45,0],[28.4,-3.45,0],[30,-3.45,0],[31.6,-3.45,0],[33.2,-3.45,0],[26.54,-1.78,1],[26.54,-.18,1],[33.46,-1.78,1],[33.46,-.18,1],[28,.74,0],[29.6,.74,0]],s2=o_.map(([n,e,t])=>[n-(t?.31:.73),n+(t?.31:.73),-e-(t?.73:.31),-e+(t?.73:.31),.8]),sm=[...s2,[27,32.87,2.76,2.76,1.93],[26.47,33.54,-1.66,-1.34,.05],[26.98,33.04,.01,2.69,.05],[26.35,27.05,-1.19,-.74,.05],[32.9,33.65,-1.19,-.74,.05]],rm=[[26.04,33.96,.05,-3.96,1.96]];var a_=[[.23,2.97,1.9,2.04,.42],[1.3,1.96,.13,.46,.9446],[1.34,1.92,.16,.43,.4646],[.22,2.98,2.48,2.63,.74],[.17,.315,.58,1.57,.74],[2.885,3.03,.58,1.57,.74]];var yC=10+sm.length,om=[["C_Table_Long",.8,.4,.75],["L_Coffee_Table_Oval_",.558,.319,.42,!0],["L_Coffee_Table_Cloud_",.425,.24,.4,!0],["C_Table_Round_",.299,.299,.75,!0],["C_Table_Square_",.36,.36,.75],["K_Dining_Table_Round_",.479,.479,.75,!0],["B_Side_Table_",.248,.248,.556,!0],["B_Nightstand_",.225,.2,.56],["B_Dresser_",.52,.245,.885],["B_Bookshelf_Small_",.4,.15,1]],bt=n=>om.find(([e])=>e.endsWith("_")?n?.startsWith(e):n===e),eh=n=>!!bt(n)||/Rug_|Welcome_Mat/.test(n);function nc(n,[e,t,i]){let s=Math.cos(n.angle),r=Math.sin(n.angle),o=(e-n.pos[0])/n.size,a=(i-n.pos[2])/n.size;return[o*s-a*r,a*s+o*r]}function br(n,e,t){let i=Math.cos(n.angle),s=Math.sin(n.angle);return[n.pos[0]+(e*i+t*s)*n.size,n.pos[1]+bt(n.key)[3]*n.size,n.pos[2]+(t*i-e*s)*n.size]}function ic(n,e,t){if(!n?.pos||!bt(n.key))return!1;let[,i,s,,r]=bt(n.key);return r?(e/i)**2+(t/s)**2<=1.000001:Math.abs(e)<=i+1e-6&&Math.abs(t)<=s+1e-6}var go=[["GH_BackLeft",.81,-2.48,.75,.275,.66,"Left planting bench"],["GH_BackRight",2.39,-2.48,.75,.275,.66,"Right planting bench"],["GH_Left",.32,-1.075,.275,.625,.66,"Left side bench"],["GH_Right",2.88,-1.075,.275,.625,.66,"Right side bench"],["GH_Low",1.6,-1.97,1.5,.175,.34,"Low bench"],["GH_Potting",1.631575,-.292954,.45,.28,.8646,"Potting table"]];for(let[n,,,e,t,i]of go)om.push([n,e,t,i]);om.push(["GH_Lower",.4,.23,.3846]);var Ws=n=>n?.startsWith("GH_"),sc=n=>[1,4,5,26,27,28,29,30,31].includes(n);function Ia(n){return{...n,id:n.id+":low",key:"GH_Lower"}}function xo(n,e){if(typeof e!="string")return;let t=e.endsWith(":low"),i=n.find(s=>s.id===(t?e.slice(0,-4):e));return t?i?.key==="GH_Potting"?Ia(i):void 0:i}function l_(n,e,t){let[,i,s]=bt(n),r=Math.abs(Math.cos(e)),o=Math.abs(Math.sin(e)),a=(r*i+o*s)*t,c=(o*i+r*s)*t;return Ws(n)?[.04+a,3.16-a,-2.76+c,-.01-c,.08]:[26+a,34-a,-4+c,2-c,.05]}var Ot={ElephantEar:["Giant elephant ear","Alocasia macrorrhizos",2,"Monstera","ear",3764819,12245647],Flamingo:["Flamingo flower","Anthurium andraeanum",2,"PeaceLily","heart",3437140,14235985],Prayer:["Prayer plant","Maranta leuconeura",1,"Calathea","vein",7640654,12077138],Rattler:["Rattlesnake plant","Goeppertia insignis",2,"Calathea","vein",9681236,2510641],Shamrock:["Purple shamrock","Oxalis triangularis",1,"Pilea","clover",7420013,15976680],Clover:["Lucky clover","Oxalis tetraphylla",0,"Pilea","clover",7907137,14971274],PurpleHeart:["Purple heart","Tradescantia pallida",0,"Pothos","trail",8408722,16423879],SilverInch:["Silver inch plant","Tradescantia zebrina",1,"Pothos","trail",7820159,12768969],Spiderwort:["River spiderwort","Tradescantia fluminensis",0,"Pothos","trail",5019988,16777215],BoatLily:["Boat lily","Tradescantia spathacea",1,"Aloe","rosette",4749394,8205425],Century:["Century plant","Agave americana",1,"Aloe","rosette",6526866,11783089],RoyalAgave:["Royal agave","Agave victoriae-reginae",2,"Echeveria","rosette",4286794,16050370],LaceAloe:["Lace aloe","Aristaloe aristata",1,"Echeveria","rosette",4751458,13427891],Houseleek:["Common houseleek","Sempervivum tectorum",0,"Echeveria","rosette",8169310,10109010],WaxAgave:["Moulded wax succulent","Echeveria agavoides",1,"Echeveria","rosette",10534003,14963528],Beans:["Jelly bean plant","Sedum \xD7 rubrotinctum",1,"JadePlant","bean",8563541,14312e3],Spear:["African spear","Dracaena angolensis",0,"SnakePlant","spear",5212523,10733715],Clivia:["Bush lily","Clivia miniata",1,"PeaceLily","fan",3699270,16742705],Barbados:["Barbados lily","Hippeastrum puniceum",2,"PeaceLily","fan",4950862,15747377],FairyLily:["White rain lily","Zephyranthes candida",0,"Pilea","fan",5603900,16775908],RainLily:["Pink rain lily","Zephyranthes carinata",1,"Pilea","fan",5606983,16222893],Paperwhite:["Paperwhite","Narcissus papyraceus",1,"Pilea","fan",6459993,16776171],Cyclamen:["Persian cyclamen","Cyclamen persicum",2,"AfricanViolet","heart",4417874,15287161],Gerbera:["Barberton daisy","Gerbera jamesonii",1,"AfricanViolet","daisy",4950073,16740936]},Si={ElephantEar:[0,1,2,3,5,7],Flamingo:[0,1,3,5],Prayer:[0,1,6,7],Rattler:[0,1,6],Shamrock:[0,6],Clover:[0,5,7],PurpleHeart:[0,4,6],SilverInch:[0,4,5,6],Spiderwort:[0,3,4,5,7],BoatLily:[0,4,5,6],Century:[0,1,5,6],RoyalAgave:[0,5,6],LaceAloe:[0,1,5],Houseleek:[0,1,4,5],WaxAgave:[0,1,4,5],Beans:[0,4],Spear:[0,5,6],Clivia:[0,2,5,6],Barbados:[0,6],FairyLily:[0,5],RainLily:[0,5],Paperwhite:[0,6],Cyclamen:[0,1,6],Gerbera:[0,5]},c_={ZebraEar:["Zebra alocasia","Alocasia zebrina",2,"Monstera","shield",4749634,15195274],VelvetEar:["Black velvet alocasia","Alocasia reginula",2,"Calathea","shield",1523253,15331039],Taro:["Taro","Colocasia esculenta",1,"Monstera","shield",6854722,13100152],AngelWings:["Angel wings","Caladium bicolor",1,"Calathea","shield",4227913,16099771],Arrowhead:["Arrowhead plant","Syngonium podophyllum",0,"Pothos","shield",8631898,14740151],Glory:["Glorious philodendron","Philodendron gloriosum",2,"Monstera","shield",2251843,13822402],Evergreen:["Chinese evergreen","Aglaonema commutatum",1,"PeaceLily","broad",3302982,11717804],DumbCane:["Dumb cane","Dieffenbachia seguine",1,"PeaceLily","broad",5018435,14739349],FragrantEar:["Night-scented lily","Alocasia odora",2,"Monstera","shield",4556870,9812050],Peacock:["Peacock plant","Goeppertia makoyana",2,"Calathea","broad",10537326,2708805],Pinstripe:["Pinstripe calathea","Goeppertia ornata",2,"Calathea","broad",1919288,16556473],Fishbone:["Fishbone prayer plant","Ctenanthe burle-marxii",1,"Calathea","broad",10466962,2251579],BabyRubber:["Baby rubber plant","Peperomia obtusifolia",0,"JadePlant","mound",4818246,9284185],Watermelon:["Watermelon peperomia","Peperomia argyreia",1,"Pilea","mound",3438147,12047297],Ripple:["Ripple peperomia","Peperomia caperata",1,"Pilea","mound",5929026,2112560],Aluminium:["Aluminium plant","Pilea cadierei",0,"Pilea","mound",3769169,14016453],Nerve:["Nerve plant","Fittonia albivenis",0,"Pilea","mound",3434819,16573660],Polka:["Polka dot plant","Hypoestes phyllostachya",0,"Pilea","mound",4489811,16161464],TorchAloe:["Torch aloe","Aloe arborescens",1,"Aloe","spike",5540466,16079919],Foxtail:["Foxtail agave","Agave attenuata",1,"Aloe","spike",8760698,11915669],Yucca:["Adam\u2019s needle","Yucca filamentosa",0,"Aloe","spike",5797705,16117724],Dragon:["Madagascar dragon tree","Dracaena reflexa var. angustifolia",1,"SnakePlant","palm",5601611,12008011],Ponytail:["Ponytail palm","Beaucarnea recurvata",2,"SnakePlant","palm",7971906,12437331],TiPlant:["Ti plant","Cordyline fruticosa",1,"SnakePlant","palm",8729685,15360650],Buttons:["String of buttons","Crassula perforata",1,"JadePlant","chain",9547406,13198429],Burro:["Burro\u2019s tail","Sedum morganianum",1,"Pothos","chain",8500642,11851438],ElephantBush:["Elephant bush","Portulacaria afra",0,"JadePlant","chain",6004552,9584451],Kalanchoe:["Florist\u2019s kalanchoe","Kalanchoe blossfeldiana",0,"JadePlant","chain",3639629,15225426],WaxPlant:["Wax plant","Hoya carnosa",2,"Pothos","chain",3303760,16761300],Hearts:["String of hearts","Ceropegia woodii",1,"Pothos","chain",9545625,6435925],Viola:["Wild pansy","Viola tricolor",0,"Pilea","bloom",5801028,7619984],Violet:["Sweet violet","Viola odorata",0,"Pilea","bloom",4031037,8608691],Primrose:["Primrose","Primula vulgaris",0,"AfricanViolet","bloom",6328628,16769924],Daisy:["English daisy","Bellis perennis",0,"Pilea","bloom",4818759,16774891],Gazania:["Treasure flower","Gazania rigens",1,"AfricanViolet","bloom",6328410,16480041],Calendula:["Pot marigold","Calendula officinalis",0,"AfricanViolet","bloom",6393914,16758054],Tulip:["Garden tulip","Tulipa gesneriana",1,"Pilea","bulb",5473639,14234704],Daffodil:["Wild daffodil","Narcissus pseudonarcissus",1,"Pilea","bulb",6000965,16440130],Muscari:["Grape hyacinth","Muscari armeniacum",1,"Pilea","bulb",6521930,4414660],Hyacinth:["Garden hyacinth","Hyacinthus orientalis",2,"Pilea","bulb",5474114,14782653],Crocus:["Spring crocus","Crocus vernus",1,"Pilea","bulb",4484150,11699679],Snowdrop:["Snowdrop","Galanthus nivalis",1,"Pilea","bulb",6653287,16776692]};Object.assign(Ot,c_);for(let[n,e]of Object.entries(c_))Si[n]=["bulb","bloom"].includes(e[4])?[0,5]:["palm","broad","shield"].includes(e[4])?[0,1,3,5,6]:[0,1,5,7];var r2=[["Sunflower","Sunflower","Helianthus annuus","ray",19,16763934,16749092,5712151,0],["BrownEye","Black-eyed Susan","Rudbeckia hirta","ray",13,16756235,16153369,3744053,0],["Coneflower","Purple coneflower","Echinacea purpurea","cone",16,14312881,16751547,12013601,1],["Cosmos","Garden cosmos","Cosmos bipinnatus","ray",8,15152520,16764128,16759583,0],["Sulphur","Sulphur cosmos","Cosmos sulphureus","ray",8,16738311,16763691,9521443,0],["Zinnia","Elegant zinnia","Zinnia elegans","ruffle",11,16730494,16744759,16767796,1],["Gaillardia","Blanket flower","Gaillardia aristata","ray",13,14956077,16746264,7740707,1],["Coreopsis","Lanceleaf tickseed","Coreopsis lanceolata","ray",8,16766250,16757516,12806663,0],["Cornflower","Cornflower","Centaurea cyanus","ruffle",10,4479470,6917887,2696281,1],["Chamomile","German chamomile","Matricaria chamomilla","cone",15,16776692,16775909,16758555,0],["Marigold","French marigold","Tagetes patula","ruffle",10,16747794,15091987,16763668,0],["Aztec","African marigold","Tagetes erecta","ruffle",14,16757015,16766817,16217864,1],["Dahlia","Scarlet dahlia","Dahlia coccinea","ruffle",12,14557507,16737071,16759300,2],["ChinaAster","China aster","Callistephus chinensis","ruffle",16,11564783,15506643,16564805,1],["Buttercup","Persian buttercup","Ranunculus asiaticus","rose",9,16759679,16729976,8865053,2],["ChinaRose","China rose","Rosa chinensis","rose",6,15673676,16746408,16756256,2],["Peony","Chinese peony","Paeonia lactiflora","rose",8,16753868,16772591,16760865,2],["Camellia","Japanese camellia","Camellia japonica","rose",7,13768517,16741009,16431666,2],["Carnation","Carnation","Dianthus caryophyllus","ruffle",8,16074608,16760026,13706089,1],["Gardenia","Cape jasmine","Gardenia jasminoides","rose",6,16777200,16773326,16767865,2],["Poppy","Corn poppy","Papaver rhoeas","cup",4,16067368,16736085,2103081,0],["California","California poppy","Eschscholzia californica","cup",4,16744964,16760601,16562199,0],["Anemone","Poppy anemone","Anemone coronaria","cup",7,7556834,16137575,2496568,1],["Flax","Blue flax","Linum perenne","cup",5,6594047,9686015,16773052,0],["MossRose","Moss rose","Portulaca grandiflora","cup",6,16719240,16752150,16769332,0],["Hibiscus","Chinese hibiscus","Hibiscus rosa-sinensis","flared",5,16724545,16747589,16766505,2],["Petunia","Violet petunia","Petunia integrifolia","flared",5,9840837,13386450,4331092,0],["Bells","Canterbury bells","Campanula medium","flared",5,9662972,14260715,16774341,1],["Lisianthus","Prairie gentian","Eustoma grandiflorum","flared",5,6835417,16762601,16768883,2],["Balsam","Busy Lizzie","Impatiens walleriana","cup",5,16732546,16742739,16773597,0],["Lavender","English lavender","Lavandula angustifolia","spires",7,9593038,7558363,12953339,0],["Salvia","Scarlet sage","Salvia splendens","spires",6,16724002,15013430,16742727,1],["GrapeSage","Mealycup sage","Salvia farinacea","spires",8,6441965,7896575,13293823,1],["Lupine","Bigleaf lupine","Lupinus polyphyllus","spires",9,6706907,15758015,16772567,2],["Snapdragon","Snapdragon","Antirrhinum majus","spires",6,16740498,16762435,16773540,1],["Foxglove","Common foxglove","Digitalis purpurea","spires",7,12267910,15894466,16769775,2],["Heather","Common heather","Calluna vulgaris","spires",8,12798102,15706842,16767222,0],["BlazingStar","Dense blazing star","Liatris spicata","spires",8,12802258,10043324,15707644,1],["Catnip","Catmint","Nepeta racemosa","spires",6,8091119,11051244,15264254,0],["Hollyhock","Hollyhock","Alcea rosea","spires",5,12590417,16757451,16374884,1],["Hydrangea","Bigleaf hydrangea","Hydrangea macrophylla","cluster",4,7575295,16422607,16775900,2],["Yarrow","Common yarrow","Achillea millefolium","cluster",5,16776172,16751530,16764510,0],["Lantana","Common lantana","Lantana camara","cluster",4,16739391,16759320,16772932,1],["Phlox","Garden phlox","Phlox paniculata","cluster",5,14569892,16764405,16645616,1],["SweetWilliam","Sweet William","Dianthus barbatus","cluster",5,15218533,16751030,16777215,0],["ForgetMeNot","Wood forget-me-not","Myosotis sylvatica","cluster",5,5675007,9096191,16767526,0],["TigerLily","Tiger lily","Lilium lancifolium","lily",6,16737042,16748583,6694408,2],["EasterLily","Easter lily","Lilium longiflorum","lily",6,16777204,16775644,15380274,1],["Daylily","Orange daylily","Hemerocallis fulva","lily",6,16282913,15025687,16767538,0],["Agapanthus","African lily","Agapanthus africanus","cluster",6,6315235,9874175,15789567,1]];for(let[n,e,t,i,s,r,o,a,c]of r2){let l=["spires","lily","rose"].includes(i)||n==="Sunflower"?"PeaceLily":"Pilea";Ot[n]=[e,t,c,l,"meadow",i==="spires"?5870183:4687678,r,{form:i,n:s,b:o,centre:a}],Si[n]=[0,5]}var vr={Harakeke:["Harakeke","Phormium tenax",0,"New Zealand flax",4617800,12008228,"Summer"],Wharariki:["Wharariki","Phormium cookianum",1,"Mountain flax",9218888,13677867,"Summer"],TiKouka:["T\u012B k\u014Duka","Cordyline australis",1,"Cabbage tree",5798703,16774094,"Spring"],Rengarenga:["Rengarenga","Arthropodium cirratum",0,"Rock lily",8366403,16775920,"Spring"],Kowhai:["K\u014Dwhai","Sophora microphylla",1,"Small-leaved k\u014Dwhai",6853698,16760857,"Spring"],Kakabeak:["K\u0101k\u0101beak","Clianthus puniceus",2,"K\u014Dwhai ngutu-k\u0101k\u0101",3903567,14954792,"Spring"],Pohutukawa:["P\u014Dhutukawa","Metrosideros excelsa",2,"New Zealand Christmas tree",3765084,14754604,"Summer"],Manuka:["M\u0101nuka","Leptospermum scoparium",0,"Tea tree",4289867,16775922,"Spring"],PurpleHebe:["Purple hebe","Veronica speciosa",0,"Hebe",2648648,11937656,"Summer"],Nikau:["N\u012Bkau","Rhopalostylis sapida",2,"N\u012Bkau palm",3308857],Ponga:["Ponga","Alsophila dealbata",2,"Silver fern",4290631],Horoeka:["Horoeka","Pseudopanax crassifolius",1,"Lancewood",6641476]};for(let[n,[e,t,i,,s,r]]of Object.entries(vr))Ot[n]=[e,t,i,["Manuka","Rengarenga","PurpleHebe"].includes(n)?"Pilea":"PeaceLily","native",s,r],Si[n]=["Harakeke","Wharariki","TiKouka","PurpleHebe"].includes(n)?[0,5,6]:[0,1];var am={StarCactus:["Star cactus","Astrophytum asterias","globe",8,.69,.75,5867382,16767562,0,2],GoatHorn:["Goat\u2019s horn cactus","Astrophytum capricorne","globe",8,.52,1.27,3699024,16767806,8469801,1],BishopCap:["Bishop\u2019s cap","Astrophytum myriostigma","star",5,.65,1.23,9547423,16772482,0,1],MonkHood:["Monk\u2019s hood cactus","Astrophytum ornatum","star",8,.56,1.55,5149799,16764485,16109430,1],BlueBarrel:["Blue barrel cactus","Ferocactus glaucescens","globe",13,.67,1.1,6594206,16768054,16768633,1],DevilsTongue:["Devil\u2019s tongue cactus","Ferocactus latispinus","globe",14,.74,.88,7510346,11744391,13385771,1],GoldenBall:["Golden ball cactus","Parodia leninghausii","cluster",16,.38,1.54,9283911,16769860,16759608,0],Snowball:["Snowball cactus","Mammillaria candida","wreath",18,.58,1.03,9155749,16751294,16775662,1],OldLady:["Old lady cactus","Mammillaria hahniana","wreath",16,.64,1.03,8955e3,14947184,16773076,0],GoldLace:["Gold lace cactus","Mammillaria elongata","cluster",11,.215,1.12,10005070,16774578,16033362,0],Thimble:["Thimble cactus","Mammillaria vetula subsp. gracilis","cluster",9,.24,.77,4621912,16771993,16775144,0],Peanut:["Peanut cactus","Echinopsis chamaecereus","cluster",9,.168,.93,8434240,16730402,16772038,0],CrownCactus:["Crown cactus","Rebutia minuscula","cluster",10,.34,.65,4559957,16724006,16771502,0],EasterLilyCactus:["Easter lily cactus","Echinopsis oxygona","trumpet",12,.6,1.04,3765568,16762602,14991218,1],Domino:["Domino cactus","Echinopsis subdenudata","trumpet",10,.6,.88,2912580,16775154,0,1],Rainbow:["Rainbow hedgehog","Echinocereus rigidissimus","pillar",18,.38,1.52,7640164,15737241,16291222,2],BlueTorch:["Blue torch cactus","Pilosocereus pachycladus","pillar",9,.365,2.08,4689579,16775919,15844443,2],PeruvianApple:["Peruvian apple cactus","Cereus repandus","pillar",7,.41,2.17,3901812,16773600,9785661,1],IndianFig:["Indian fig cactus","Opuntia ficus-indica","pad",0,.42,1,6922336,16756248,16768668,0],VioletPear:["Violet prickly pear","Opuntia macrocentra","pad",0,.39,.94,9462917,16767520,5583685,2],Thanksgiving:["Thanksgiving cactus","Schlumbergera truncata","joint",0,0,0,4555841,16729910,0,0],Russelliana:["Russell\u2019s holiday cactus","Schlumbergera russelliana","joint",0,0,0,3441495,16265607,0,1],AstroMix:["Hybrid star cactus","Astrophytum asterias \xD7 A. capricorne","globe",8,.606,1,5341547,16763432,9852729,2]};for(let[n,[e,t,,,,,i,s,,r]]of Object.entries(am))Ot[n]=[e,t,r,"BarrelCactus","cactus",i,s],Si[n]=[0,1,7];for(let[n,e,t,i]of[["Formosa","Formosa lily","Lilium formosanum",16772585],["Formolongi","Hybrid trumpet lily","Lilium \xD7 formolongi",16775670]])Ot[n]=[e,t,1,"PeaceLily","meadow",5542211,i,{form:"lily",n:6,b:16775659,centre:16758598}],Si[n]=[0,5];for(let[n,e,t,i]of[["Equestris","Horse orchid","Phalaenopsis equestris",16287678],["Aphrodite","Aphrodite\u2019s moth orchid","Phalaenopsis aphrodite",16776175],["Intermedia","Intermediate moth orchid","Phalaenopsis \xD7 intermedia",16366286],["Artemis","Artemis orchid","Phalaenopsis Artemis",14785750]])Ot[n]=[e,t,2,"PeaceLily","orchid",4552523,i],Si[n]=[0,1,5];Ot.FlaxMix=["Hybrid flax","Phormium tenax \xD7 P. cookianum",1,"PeaceLily","native",6721863,13795888];Si.FlaxMix=[0,5,6];Ot.WaxMix=["Hybrid wax rosette","Echeveria agavoides \xD7 E. elegans",1,"Echeveria","rosette",9881243,16749148];Si.WaxMix=[0,1,5];Ot.Echeveria=["Mexican snowball","Echeveria elegans",1,"Echeveria","rosette",8960942,16746865];Si.Echeveria=[0,1,5];var _o=Object.fromEntries(Object.entries({Aroid:"Monstera Pothos Plant_HeartVine PeaceLily ZZPlant",Ficus:"FiddleLeafFig RubberPlant",Agave:"SnakePlant SpiderPlant Plant_Bamboo Plant_SpikyHanging",BirdOfParadise:"BirdOfParadise",Palm:"ArecaPalm",Olive:"OliveTree",Aloe:"Aloe Haworthia Echeveria",Crassula:"JadePlant Plant_Small",Calathea:"Calathea",Pilea:"Pilea",AfricanViolet:"AfricanViolet",Orchid:"Orchid",Cactus:"ChristmasCactus BarrelCactus SaguaroCactus BunnyEarCactus",Fern:"Fern",Senecio:"StringOfPearls",Ivy:"Ivy",Herb:"HerbPot_Basil HerbPot_Mint HerbPot_Rosemary",AirPlant:"AirPlant_Stand"}).flatMap(([n,e])=>e.split(" ").map(t=>[t,n])));for(let[n,e]of Object.entries(Ot))_o[n]=_o[e[3]];var rc={"Jade glaze":[2717798,10150595,0],"Blue porcelain":[16380366,3165866,1],Honeycomb:[14915624,16772498,2],"Plum velvet":[6829662,15516830,0],"Coral stripes":[16086884,16770227,1],"Midnight gold":[2176595,15380831,2],"Lilac mist":[11639512,16771583,3],"Sea glass":[7456712,2254210,3],Matcha:[9152593,14871980,1],"Rose quartz":[15176367,16773083,2],Charcoal:[4277067,10918280,3],"Winter berry":[10825020,16772556,0]},th=["Cream","Pink","Terracotta",...Object.keys(rc)],gn=36e5;function zn(n,e){let t=(e-n.born)/gn+n.boost;return t>=120?3:t>=60?2:t>=24?1:0}function nh(n,e){let t=Ot[n.type]?.[3]||n.type;return(e===0?"Sprout_"+_o[n.type]:t+["","_Seedling","_Young",""][e])+"_"+(rc[n.color]?"Cream":n.color)+".glb"}var oc=[[.22,2.98,2.61,2.65,1.15],[.22,2.98,2.32,2.37,.74],[.16,.19,.58,1.57,1.15],[3.01,3.04,.58,1.57,1.15],[.43,.48,.58,1.57,.74],[2.72,2.77,.58,1.57,.74],[.31,.83,.22,.25,.08],[2.37,2.89,.22,.25,.08],[.78,.78,.7,2.1,1.87],[2.42,2.42,.7,2.1,1.87],...sm,...a_,[26.13,33.87,-1.87,3.87,.05],[.16,3.04,.16,2.64,.08]];function ka([n,e,t],i=[]){if(typeof n=="string")return br(xo(i,n),e,t);let[s,r,o,a,c]=oc[n];return[s+e*(r-s),c,-o-t*(a-o)]}function lm(n,e,t,i=[]){if(!Array.isArray(n)||n.length!==3||!n.slice(1).every(Number.isFinite))return!1;let[s,r,o]=n;if(typeof s=="string"){if(!ic(xo(i,s),r,o))return!1}else if(!Number.isInteger(s)||!oc[s]||i.length&&sc(s)||s>=10&&s<=20||!n.slice(1).every(u=>u>=0&&u<=1))return!1;let[a,c,l]=ka(n,i);return!e.some((u,d)=>{if(!u?.pos||d===t)return!1;let[h,f,g]=ka(u.pos,i);return Math.abs(f-c)<.3&&Math.hypot(a-h,l-g)<.315})}function u_(n,e,t,i,s,r){let o=i<.2,a=o?s?1.05:.86:r?.5:.64,c=o?1.48:r?s?.63:.58:s?.87:.74,l=[.42,.62,.82,1][n];return Math.min([.8,.86,.96,1][n],l*a/e,l*c/t)}var d_=`<style>
*{box-sizing:border-box}body{margin:0;color:#263f34;background:#faf5e6;font:15px system-ui}button,input,select{font:inherit;border:1px solid #c9c6ac;color:inherit;background:#fffaf0;border-radius:12px;padding:10px 15px}button{cursor:pointer;font-weight:600}button:hover{background:#eee5c9}button:disabled{opacity:.5}.green{background:#255940;color:#fff7df;border-color:transparent}.green:hover{background:#397455}
h1,h2{font:normal clamp(26px,3vw,40px) Georgia;margin:0}header,footer,.row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}header,footer{padding:14px 4vw}header{background:#173e34;color:#fff0ce;border-bottom:4px solid #bf8650}header button{background:#2a5347;border-color:#648074;color:#fff7df}header button:hover{background:#396756}small,.kicker{font:bold 11px system-ui;letter-spacing:2px;text-transform:uppercase}.kicker{color:#a05c34}header small{color:#e9c184}
body{height:100dvh;display:flex;flex-direction:column}#room{flex:1;min-height:180px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 65%,#ffdfa7,#b8c4bc 49%,#718a93 80%,#324e60)}
#view{width:100%;height:100%;display:block;touch-action:none}
nav{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:9px;background:#fff8ea;border-bottom:1px solid #d3bfa4}
nav button{font-size:14px;border-radius:24px}
#entries{display:grid;gap:6px;max-height:48vh;overflow:auto}
textarea{font:inherit;color:inherit;padding:8px;border-radius:10px;background:#fffcf3;border:1px solid #c9c6ac}
footer{font-size:14px}dialog{border:1px solid #e6c696;background:#fff8e8;color:inherit;border-radius:24px;width:min(94vw,410px);padding:28px;box-shadow:0 24px 64px #281b1840}dialog::backdrop{background:#102b25a6;backdrop-filter:blur(4px)}form,label{display:grid;gap:8px}form{gap:16px}p{line-height:1.55;margin:0}input,select{width:100%;min-width:0}input[type=color]{height:44px;padding:4px}.row label{flex:1}.danger{color:#983d28}#toast{position:fixed;bottom:6%;left:50%;transform:translateX(-50%);background:#163e35;color:white;padding:12px 20px;border-radius:15px;z-index:10}#toast:empty{display:none}
.hand{position:fixed;left:0;top:0;display:none;z-index:100;pointer-events:none;filter:drop-shadow(0 2px 2px #24160955)}.hand svg{overflow:visible;width:100%}.hand-name{position:absolute;font:bold 11px system-ui;background:#173e34;color:white;padding:2px 6px;border-radius:8px;white-space:nowrap}.custom-pointer *{cursor:none!important}
@media(max-width:720px){header{gap:5px}header button,nav button{font-size:12px;padding:7px}header small,footer span{display:none}footer{font-size:12px}#status{font-size:12px}}
#money,.money{white-space:nowrap;color:#8b5120;background:#ffebbb;border:1px solid #e4ba72;font-weight:700;padding:5px 10px;border-radius:20px;font-size:13px}
dialog[data-page=shop]{width:min(94vw,815px)}
dialog[data-page=plant] form{gap:10px}
dialog[data-page=plant] h2,dialog[data-page=shop] h2{font-size:32px}
#stock{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#stock button,#entries button:not(.row){display:grid;justify-items:start;text-align:left;gap:5px;padding:12px;align-content:start}
#stock canvas{max-width:100%;height:92px;justify-self:center}
.bot{display:grid;gap:2px}
.bot em,dialog em{color:#657161;font-weight:400;font-family:Georgia,serif;font-size:15px}
.trait,.hint,#lineage{font-size:13px;color:#59715c;font-weight:500}
#stock small{color:#a15e31;letter-spacing:1px;font-size:10px}
#album{display:grid;gap:10px;padding:12px}
#messageBody{white-space:pre-wrap;overflow-wrap:anywhere;font:19px/1.6 Georgia}
dialog[data-page=reveal]{text-align:center;color:#f5db99;background:radial-gradient(#275a46,#0d3028);border:2px solid #d6b86f;padding:38px}
dialog[data-page=reveal]::backdrop{background:#0c2322f7}
#unwrap{background:#fbe7ba;color:#3c4b35}
#parcel{margin:66px auto 12px;position:relative;width:180px;height:142px;background:linear-gradient(90deg,transparent 41%,#edbb57 41% 59%,transparent 59%),linear-gradient(145deg,#c74945,#8d2531);border:0;border-radius:6px;box-shadow:0 18px 20px #001a1988;transition:transform .7s,opacity .7s}
#parcel i{position:absolute;top:0;left:-5%;width:110%;height:27%;background:linear-gradient(90deg,#ca4541 42%,#ffdc7c 42% 58%,#ba3940 58%);box-shadow:0 4px 4px #4d191745;transition:transform .65s}
#parcel i:before,#parcel i:after{content:"";position:absolute;width:52px;height:27px;border:9px solid #edb04c;bottom:95%;border-radius:60% 100% 12% 100%;right:48%;transform:rotate(14deg)}
#parcel i:after{right:auto;left:48%;transform:scaleX(-1) rotate(14deg)}
#parcel.unwrapped i{transform:translateY(-100px) rotate(-15deg)}
#parcel.unwrapped{opacity:0;transform:translateY(35px)}
@media(prefers-reduced-motion:reduce){#room:after{animation:none!important}#parcel,#parcel i{transition:none}}
@media(max-width:680px){#stock{grid-template-columns:repeat(2,minmax(0,1fr))}#stock canvas{height:auto}dialog{padding:15px}header .row{gap:5px}#weather{font-size:10px;display:block;letter-spacing:1px}#stock button{padding:7px;font-size:13px}}
#room.still:after{animation:none}summary{cursor:pointer;font-weight:600}details p{margin-top:8px}#entries strong{overflow-wrap:anywhere}#stock small{letter-spacing:1.1px}body{overflow:hidden;background:#1a2724;font-family:"Trebuchet MS",system-ui,sans-serif}
#room{position:fixed;inset:0}#view{outline:none}
.wood,#plantCard,dialog,#hoverTag,#tip,#toast:not(:empty){border:3px solid #3c241d;border-radius:14px;background:linear-gradient(110deg,#ffe9b7,#ffe0a2);color:#4a2c1c;box-shadow:inset 0 0 0 2px #fff0c5,0 3px #875435,0 6px #39251e,0 10px 18px #28120240}
#resources,#clockPlate,#views,#settings,#belt,#tip,#plantCard,#hoverTag{position:fixed;user-select:none}
#clockPlate,#resources{top:17px;display:flex;align-items:center;gap:10px}
#clockPlate{left:18px;padding:6px 15px 6px 8px;pointer-events:none}
#skyicon{width:45px;border:2px solid #653b27;border-radius:50%;background:#58919a}
#clockPlate b,#clockPlate span{display:block}#clockPlate b{font:700 18px Georgia}#weather{font-weight:bold;font-size:13px;margin-top:2px}
#resources{right:18px}#money,#me{padding:10px 14px;color:#452616;font-size:15px;font-weight:700;border:3px solid #40261e}
#money:before{content:'\u2726';display:inline-grid;place-items:center;background:#eba22e;color:#ffe791;width:19px;height:19px;border:2px solid #8d4917;border-radius:50%;margin-right:7px}
#me:before{content:'';display:inline-block;border:2px solid #405626;background:#98c95c;width:9px;height:9px;border-radius:50%;margin-right:7px}
#views{right:18px;top:90px;display:grid;gap:11px}
#views button,#belt button{position:relative;padding:4px;background:linear-gradient(#fce3a3,#eab876);border:2px solid #48281a;box-shadow:0 3px #603923,inset 0 0 0 2px #fff0bc;border-radius:9px;color:#452617;transition:transform .13s}
#views button{width:45px;height:45px}
#views svg,#belt svg{display:block;stroke:#4f3023;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;margin:auto;filter:drop-shadow(0 2px 0 #65321540)}
#belt{display:flex;gap:5px;padding:7px 8px 10px;left:50%;transform:translateX(-50%);bottom:20px;background:repeating-linear-gradient(2deg,#9b5937 0 5px,#995531 6px 10px);box-shadow:inset 0 0 0 2px #d98f56,0 4px #593022,0 6px #341e19,0 10px 24px #29150870}
#belt button{width:75px;font-size:12px;font-weight:bold;padding:4px 0}#belt svg{width:41px;margin-bottom:2px}
#belt button:hover,#views button:hover,#belt button.hot{transform:translateY(-5px);background:#fff1b8}#belt button.hot{outline:3px solid #90de7c}#belt button:active{transform:translateY(2px)}
#stored{position:absolute;right:-4px;top:-6px;background:#38614b;color:#fff3c8;border:2px solid #372416;border-radius:20px;font-size:12px;padding:1px 5px}
#settings{right:78px;top:85px;padding:8px;width:195px;max-height:70vh;overflow:auto}
#settings button{display:block;width:100%;margin:4px 0}
#tip,#toast{bottom:132px;left:50%;transform:translateX(-50%);padding:8px 15px;font-weight:bold;pointer-events:none;max-width:90vw}
#tip:empty,#toast:empty{display:none}#hoverTag{padding:6px 10px;pointer-events:none;white-space:nowrap;font-weight:bold;font-size:13px}
#plantCard{width:min(275px,90vw);max-height:calc(100dvh - 32px);overflow:auto;padding:13px;z-index:5;animation:pop .14s ease-out}
#plantCard header{background:none;color:inherit;padding:0;border:none;gap:3px;flex-wrap:nowrap}
#plantCard header b{font:700 20px Georgia;overflow-wrap:anywhere}#plantCard header button{padding:3px 9px}
#plantCard em{display:block;margin:2px 0 8px;font:italic 15px Georgia}
#plantCard .trait{color:#684b2c;font-size:12px}#plantCard .actions{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-top:10px}
#plantCard button,dialog button,#settings button{border:2px solid #785033;border-radius:8px;background:#fff1c8;color:#4e321e;box-shadow:0 2px #a27443;padding:7px;font-size:13px;font-weight:700}
#plantCard button.green,dialog button.green{background:#49794a;color:#fff5d7;border-color:#254633}
#plantCard button:not(:disabled):hover,dialog button:not(:disabled):hover,#settings button:hover{filter:brightness(1.08);border-color:#3e281c}
#plantCard button.danger{color:#a03528}
#plantCard .row{gap:5px}#plantCard progress{accent-color:#598545;width:100%;height:9px}
dialog{padding:20px}dialog::backdrop{backdrop-filter:none;background:#1b130b69}dialog h2{font-size:29px}dialog input,dialog textarea,dialog select{background:#fff5d9;border:1px solid #af7e4a}dialog[data-page=shop]{background:#ffebc2}
#entries{padding-bottom:5px}#entries button{text-align:left;overflow-wrap:anywhere}
#modal[data-page=bag] #entries button{display:flex;align-items:center;justify-content:space-between}
@keyframes pop{from{opacity:.4;transform:scale(.95)}}
@media(max-width:660px),(max-height:530px){#clockPlate{left:7px;top:8px;gap:4px;padding:5px 8px}#clockPlate b{font-size:14px}#skyicon{width:30px}#weather,#status{font-size:11px}#resources{top:8px;right:7px;gap:4px}#money,#me{font-size:12px;padding:6px}#money:before{width:14px;height:14px;margin-right:2px}#views{top:66px;right:8px}#views button{width:36px;height:36px}#belt{bottom:10px;gap:3px;padding:4px 4px 7px}#belt button{width:min(17.9vw,65px);font-size:10px}#belt svg{width:30px}#tip,#toast{bottom:92px;font-size:12px}#settings{right:53px;top:63px}}
#settings button[hidden]{display:none}
#pieceTools{position:fixed;left:12px;top:100px;padding:6px}
#pieceTools button{font-size:13px;padding:6px}
dialog[data-page=decor]{width:min(94vw,760px)}
#wares{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;padding-bottom:4px}
#wares button{display:grid;justify-items:center;align-content:start;gap:6px}
#wares canvas{width:100%;max-width:145px}
#cheats{display:grid;gap:8px;grid-template-columns:1fr 1fr}
#grant{display:grid;gap:9px;grid-column:1/-1}
#entries .row{padding:5px;border-bottom:1px solid #ba824c}
@media(max-width:580px){#wares{grid-template-columns:repeat(2,minmax(0,1fr))}}
dialog[data-page=gallery]{width:min(95vw,940px)}
#trials{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}
#trials canvas{width:100%;max-width:176px}
#trials .bot em{font-size:13px}
@media(max-width:640px){#trials{grid-template-columns:repeat(2,minmax(0,1fr))}}
#views button.active{background:#a3cf94}#entries b{overflow-wrap:anywhere}#modal[data-page=bag]{width:min(94vw,880px);padding:18px 22px;overflow:hidden;max-height:94dvh}
#modal[data-page=bag] form{display:flex;flex-direction:column;gap:10px;max-height:calc(94dvh - 44px)}

#invTabs{display:flex;gap:5px;border-bottom:3px solid #6b4429}
#invTabs button{flex:1;border-radius:12px 12px 0 0;box-shadow:none;border-bottom:none;font-size:16px;background:#e3bd83}
#invTabs [aria-selected=true]{background:#375e43;color:#fff8d9;border-color:#233e29}
#invTabs span{display:inline-block;background:#43261d22;border-radius:12px;font:700 12px system-ui;padding:2px 8px;margin-left:4px}
#invTabs [aria-selected=true] span{background:#ffdc8a;color:#483212}
#invPanel{min-height:0;display:flex;flex-direction:column;gap:10px}
.invBar{display:flex;gap:9px}.invBar select{width:155px}.invBar :is(select,input){min-width:0;font-size:14px;padding:8px 11px}
#invGrid{display:grid;grid-auto-rows:max-content;align-content:start;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;overflow-y:auto;min-height:0;padding:2px 3px 6px;overscroll-behavior:contain}
#invGrid>p{grid-column:1/-1;text-align:center;padding:40px 10px}
#invGrid article{display:flex;flex-direction:column;background:#fff3cf;border:2px solid #bd905b;border-radius:11px;box-shadow:0 3px #91623b;overflow:hidden}
#invGrid article[data-location=stored]{border-color:#58805a}
#invGrid .invSelect{flex:1;display:flex;flex-direction:column;align-items:center;border:0;background:none;box-shadow:none;width:100%;gap:2px;padding:6px}
#invGrid .invSelect:hover{background:#fce3a6}
.invSelect canvas{width:100%;height:clamp(60px,11vh,110px);object-fit:contain}
#invGrid .loc{font-size:11px;line-height:18px;align-self:start;padding:0 7px;border-radius:7px;color:#72421f;background:#efd6a1}
#invGrid [data-location=stored] .loc{color:#f8f6df;background:#46734f}
#invGrid strong{font-size:14px;overflow-wrap:anywhere;max-width:100%;line-height:1.15}
#invGrid small{font:12px/1.2 system-ui;text-transform:none;letter-spacing:0;color:#754d31;overflow-wrap:anywhere}
.invActions{display:flex;padding:2px 5px 6px;gap:4px}
#invGrid .invActions button{flex:1;min-width:0;padding:4px 0;font-size:12px;box-shadow:none;border-width:1px}
#invGrid .invUse{background:#46734f;color:#fff9e4;border-color:#264430}
#invPages{display:flex;gap:10px;align-items:center;font-weight:bold;font-size:13px}#invPages button{font:700 21px/19px Georgia;width:34px}
@media(max-width:790px){#invGrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:559px){#invGrid{grid-template-columns:repeat(2,minmax(0,1fr))}#modal[data-page=bag]{padding:12px}#invTabs button{font-size:13px;padding:6px 2px}#invBottom{gap:4px}#invBottom button{font-size:12px}.invBar select{width:132px;flex:none}#invTabs span{padding:2px 4px}}
#tip[data-state=ready],.plantResult{color:#fff6cb;background:#345c42;border:2px solid #e7c17c;box-shadow:0 3px 0 #47301ed9}
#tip[data-state=blocked]{background:#913e31;color:#fff4ce;border-color:#f2c57e}
.plantResult{position:fixed;pointer-events:none;border-radius:20px;transform:translate(-50%,-50%);font:bold 14px system-ui;padding:6px 12px;white-space:nowrap;z-index:4}
#surfaceTools{position:fixed;left:12px;top:168px;z-index:3}#surfaceMode{min-width:92px;background:#345c42;color:#fff6cb;border:2px solid #e7c17c;border-radius:10px;font-size:14px;padding:7px 12px}
#noteBadge{position:absolute;top:-7px;right:-7px;min-width:21px;padding:2px 4px;border:2px solid #ffe5ad;border-radius:16px;background:#a33835;color:white;font:bold 12px system-ui}
#memoList,.flowerList{display:grid;gap:10px;max-height:45dvh;overflow:auto;padding:6px 3px 8px;margin:10px 0}
.memoRow,.flowerOption{text-align:left;display:flex;align-items:center;gap:10px;min-width:0;width:100%;padding:7px 10px}
.memoRow{display:grid;gap:4px;box-shadow:0 2px #8e633f}
.memoRow span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:16px Georgia}
.memoRow small,.flowerOption small{display:block;letter-spacing:0;text-transform:none;font:12px/1.4 system-ui;color:#60442f}
.paperPad{margin:12px 2px 20px;padding:19px;border:1px solid #8f673a66;box-shadow:1px 4px 1px #65432130;transform:rotate(-.6deg);color:#482e22}
.paperPad em{display:block;text-align:right;font:italic 19px Georgia}
#memoText,#memoBody{width:100%;font:19px/28px Georgia;white-space:pre-wrap;overflow-wrap:anywhere;border:none;border-radius:0;margin:14px 0;padding:0;min-height:140px;background:repeating-linear-gradient(transparent 0 27px,#55321a24 27px 28px);color:#3e2e25}
#memoText{height:170px;resize:vertical}
#paperChoice{display:flex;gap:10px;padding:8px}
#paperChoice button{border-radius:50%;width:28px;height:28px;padding:0;box-shadow:none}
#paperChoice button[aria-pressed=true]{outline:2px solid #3c6247;outline-offset:2px}
#writerActions[hidden],#fileMemo[hidden],#crossPreview[hidden]{display:none}
#writerActions{margin-top:14px}
#modal:is([data-page=flowers],[data-page=breed],[data-page=notebook],[data-page=write],[data-page=readMemo]){width:min(94vw,500px)}
.flowerOption canvas{width:82px;height:62px;flex-shrink:0}
.flowerOption span{min-width:0;overflow-wrap:anywhere}
.flowerOption i{width:20px;height:20px;flex-shrink:0;border-radius:50%;margin-left:auto;border:2px solid #67452c}
.flowerOption[aria-pressed=true]{background:#ddeaba;border-color:#446944}
#modal[data-page=breed]{width:min(95vw,576px)}
#modal:is([data-page=breed],[data-page=offspring]) form{gap:9px;grid-template-columns:minmax(0,1fr);font-size:13px}


#pairLine{display:grid;grid-template-columns:1fr 16px 1fr;align-items:center;gap:5px;text-align:center}
#pairLine>b{font:24px Georgia}
#pairLine>div,#inheritance{min-width:0;background:#fff5d8;border:1px solid #c59a61;border-radius:13px;padding:8px;overflow-wrap:anywhere}
#pairLine canvas{display:block;height:86px;margin:auto;max-width:100%;object-fit:contain}
#pairLine strong,#newType{font:bold 19px Georgia;display:block}
#pairLine span{font-size:12px;color:#426433;font-weight:650}
#pairLine>div>div,#inheritRows{margin-top:6px;border-top:1px solid #dec598;padding-top:5px;font-size:12px;line-height:1.5}
.pigment{display:inline-block;border-radius:50%;width:13px;height:13px;vertical-align:-2px;border:1px solid #724d3690;margin-right:3px}
#pairHint,#chance{text-align:center;font-weight:600;color:#684421}
#modal #donors{grid-auto-flow:column;grid-auto-columns:76%;overflow:auto;margin:0;padding:4px 2px 8px;scroll-snap-type:x proximity}
#modal #donors[hidden]{display:none}
#donors button{scroll-snap-align:start}
#donors canvas{width:58px;height:44px}
#predictions section{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-bottom:7px}
#predictions small{width:79px;letter-spacing:1px}
#predictions button{background:#fff8e4;padding:5px 7px;border:1px solid #bb935e;box-shadow:none;font-weight:500}
#predictions button[aria-pressed=true]{background:#305c40;color:white;border-color:#183725}
#chance,#inheritance strong{display:block;padding:8px;background:#e2ebc6;color:#344d2d;border-radius:8px;text-align:center}
#modal details{margin:7px 0;line-height:1.6}
#modal summary{font-weight:700;cursor:pointer}
#inheritRows>b{display:block;margin-top:6px}
#pollinate{width:100%;font-size:16px;margin-bottom:6px}
#crossPreview .hint{text-align:center;font-size:12px}
#childView{position:relative;display:flex;align-items:center;justify-content:space-around;font:24px Georgia;background:#fef3ce;border-radius:12px}
#childView canvas{width:44%}
#inheritance .row{margin:5px}
#parents{overflow-wrap:anywhere}
@media(prefers-reduced-motion:no-preference){
	#adultPic{animation:unfold .75s ease-out both;transform-origin:bottom center}
	@keyframes unfold{0%{transform:scale(.1);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
}
@media(max-width:540px){
	#modal[data-page=breed]{padding:12px}
	#pairLine>div{padding:4px}
	#pairLine canvas{height:62px}
	#pairLine>div>div{font-size:11px}
	#predictions small{width:100%}
	#modal #donors{grid-auto-columns:92%}
	
}
#plantCard #breedPlant{grid-column:1/-1}
#bloomDetails,#flowerCalendar{width:100%;margin:8px 0}
#modal[data-page=breed] .flowerList{max-height:27dvh}
#layoutBar{position:fixed;top:18px;left:50%;transform:translateX(-50%);display:flex;gap:6px;align-items:center;padding:7px 10px;font-weight:bold}
#layoutBar[hidden]{display:none}
#layoutBar button,#editRoom{background:#fff1c8;border:2px solid #81592c;border-radius:9px;padding:7px 11px;font-weight:bold;color:#523019}
#layoutBar button[aria-pressed=true],#editRoom,#belt button.active{background:#345c42;color:#fff1bd}
#layoutBar #doneArrange{background:#ffcf7c}
#layoutHint{font-size:13px;margin-right:6px}
#editRoom{width:100%;margin:12px 0}
.editingRoom #belt,.editingRoom #clockPlate,.editingRoom #views,.editingRoom #resources{display:none}
.editingRoom #tip,.editingRoom #toast{bottom:18px}
@media(max-width:830px){#layoutHint{display:none}#layoutBar{white-space:nowrap;top:10px}#layoutBar button{font-size:13px;padding:7px}}
@media(max-width:600px){#belt{gap:3px;padding:5px}#belt button{width:min(14vw,62px);font-size:10px}#belt svg{max-width:90%}}
.panelTitle{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:9px;border-bottom:1px solid #95612d80}
#modal .panelTitle h2{font:normal 28px/1.1 Georgia,serif;color:#482b19;overflow-wrap:anywhere}
#modal .panelTitle #cancel{flex:none;border:0;background:transparent;box-shadow:none;color:#754227;text-decoration:underline;text-underline-offset:3px;padding:7px 4px}
#modal .panelTitle #cancel:hover{color:#2e452d}
#modal form{grid-template-columns:minmax(0,1fr)}
#modal:not([data-page=reveal]){background:#ffebbe}
#modal[data-page=reveal] em{color:#ffebbe;font-size:20px}
#modal small,.invSelect small,#stock small,#predictions small{font-size:12px;letter-spacing:0;text-transform:none}
#modal .hint,#lineage,.trait{color:#485e40}
#modal #stock button{grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto 1fr;align-items:center;align-content:start;position:relative;gap:4px 6px;background:#fff5d4;border:1px solid #ae7948;box-shadow:0 2px #ba8854;border-radius:5px}
#stock canvas,#stock .bot,#stock .trait{grid-column:1/-1}
#stock small{position:absolute;left:8px;top:7px;font:italic 14px Georgia;background:#fff5d4e6;padding:1px 3px}
#stock .money{position:absolute;right:8px;top:6px}
#modal .money{background:transparent;border:0;padding:1px;color:#6b3919;line-height:1.6;white-space:nowrap}
.money:before{content:'';display:inline-block;width:10px;height:10px;background:#f5b436;border:1px solid #814918;border-radius:50%;box-shadow:inset 1px 1px #ffe483;margin-right:4px}
#stock .bot b{font:bold 17px Georgia}
#stock .trait{line-height:1.45;align-self:start}
.season{display:block;font-style:italic;color:#844528}
#modal[data-page=journal],#modal[data-page=help]{width:min(94vw,505px)}
#modal[data-page=journal] form{gap:10px}
#modal #entries{gap:0;background:#fff6dc;padding:0 11px;border-block:1px solid #ca985d}
#modal #entries button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 6px;border:0;box-shadow:none;border-bottom:1px solid #dfc99f;border-radius:0;padding:10px 3px;background:transparent}
#modal #entries button:hover{background:#f1deaf;filter:none}
#entries strong{font:bold 17px Georgia}
#entries .where,#entries .flowerState{font-size:12px;align-self:center;text-align:right;font-weight:500}
#entries .where{color:#775534}
#entries .flowerState{color:#37633c;font-weight:bold}
#entries .trait{grid-column:1/-1}
@media(min-width:561px){#entries .flowerState{grid-column:2;grid-row:2}}
#modal #flowerCalendar{margin:0}
#modal #inFlower .canPair{border-color:#3e6846;background:#e8efc9}
#modal .keys{display:grid;grid-template-columns:92px minmax(0,1fr);gap:14px;margin:0;font-size:14px;line-height:1.45}
.keys dt{font-weight:bold;color:#365534}
.keys dd{margin:0}
.keys kbd{font:bold 13px system-ui}
#modal #invPages[hidden]{display:none}
#invGrid .loc,#invGrid [data-location=stored] .loc{background:none;color:#674325;font-weight:500;padding:0 2px}
#invGrid [data-location=stored] .loc{color:#365636;font-weight:bold}
#invGrid article{border-width:1px;box-shadow:0 2px #bb8b51;border-radius:6px}
#invTabs span,#invTabs [aria-selected=true] span{background:transparent;color:inherit;padding:0;font-weight:500}
#invTabs span:before{content:'('}#invTabs span:after{content:')'}
#parentGenes{margin-top:8px}
#pairLine .pigment{width:20px;height:15px;border-radius:4px}
#chance{background:none;padding:4px 0}
#modal #predictions button[aria-pressed=true]{outline:1px solid #294531}
#modal #predictions button[aria-pressed=true]:before{content:'\u2713 '}
#modal .panelTitle #cancel:focus-visible{outline:2px solid #355e3d}
#modal #pairLine>div{border-radius:6px}
#modal #pairLine>div>div{line-height:1.55}
#modal #pairLine>div>div b{color:#6d4b2d}
#modal[data-page=plant] #lineage{white-space:pre-line;overflow-wrap:anywhere}
#modal[data-page=plant] #bloomDetails{margin:0}
#modal[data-page=plant] form{gap:8px}
@media(max-width:560px){
	#modal .panelTitle h2{font-size:23px}
	#modal #stock button{padding:7px;grid-template-columns:minmax(0,1fr)}
	#modal #stock canvas{margin-top:19px;width:100%}
	#modal #stock .bot b{font-size:15px}
	#modal #stock .trait,#modal #stock small{font-size:12px}
	#modal .keys{grid-template-columns:1fr;gap:3px}
	.keys dd{margin-bottom:8px}
	#modal #entries button{grid-template-columns:minmax(0,1fr) auto}
	#modal #entries em{grid-column:1/-1}
	#modal .flowerState{text-align:left;grid-column:1/-1}
}

#layoutBar button:disabled{opacity:.48;cursor:default}
#modal .starPlant,#plantCard .starPlant{display:inline-grid;place-items:center;background:transparent;box-shadow:none;border:0;color:#79411a;font:24px/1 system-ui;padding:0;min-width:32px;min-height:32px;vertical-align:middle}
#plantCard #nick{flex:1;min-width:0}
#modal .starPlant[aria-pressed=true],#plantCard .starPlant[aria-pressed=true]{color:#ffb70e;-webkit-text-stroke:1px #834612}
#modal .starPlant:hover,#plantCard .starPlant:hover{background:#ecd48b}
#invGrid article{position:relative}
#invGrid .starPlant{position:absolute;right:2px;top:0}
#invGrid .loc{padding-right:26px}
#modal #protectedBy{color:#724119}
#modal #sell:disabled{opacity:1;color:#65411d;background:#f3d88e}
@media(max-width:420px){#layoutBar{padding:5px;gap:3px}#layoutBar button{font-size:12px;padding:8px 5px}}

#crossGuide>div{padding:8px 0;border-bottom:1px solid #c9985b;font-size:14px}
#hybridGuide{max-height:32dvh;overflow:auto}
#linePreview{display:flex;align-items:center;justify-content:center;gap:8px;border-block:1px solid #c49962;margin:5px 0 10px;padding:6px 0}
#linePreview canvas{width:118px;max-width:38%;object-fit:contain}
#linePreview strong{font:700 19px Georgia}
#linePreview div{display:grid;gap:3px}
#lineRule{font-weight:bold;color:#3d5d33}
#parentGenes{display:grid;line-height:1.45}
#parentGenes hr{width:100%;border:none;border-top:1px solid #bd935a}
#modal #predictions small{width:82px}
#modal #predictions button{font-size:12px;padding:4px 6px}
@media(max-width:540px){#modal #predictions small{width:100%}}

#guaranteed{font:13px/1.55 system-ui;color:#53412c;margin-bottom:9px}
#guaranteed b{color:#365533;margin-right:4px}
#commitCross{position:sticky;bottom:-20px;z-index:2;padding:8px 1px;background:#ffebbe}
#commitCross #pollinate{margin:0}
#modal[data-page=breed]{scroll-padding-bottom:62px}
@media(max-width:680px){#commitCross{bottom:-12px}}

#storeTabs{display:flex;border-bottom:2px solid #734728;gap:4px}
#storeTabs button{flex:1;border-radius:8px 8px 0 0;box-shadow:none;border-bottom:0}
#storeTabs [aria-pressed=true]{color:#fff3cc;background:#365934}
#wares.large{grid-template-columns:repeat(3,minmax(0,1fr))}
#wares .rareFigure{background:linear-gradient(#fff2bd,#ffdbbc);border-color:#a45a28}
#wares .rareFigure .trait{color:#803613}
@media(max-width:560px){#wares.large{grid-template-columns:repeat(2,minmax(0,1fr))}}
.turnPlant{display:flex;align-items:center;gap:7px;margin-top:7px;padding:3px 0;color:#614226;font-weight:bold;font-size:13px}
.turnPlant input{flex:1;padding:0;margin:0;height:27px;accent-color:#376540;touch-action:none;cursor:ew-resize}
.turnPlant output{width:36px;text-align:right;font-variant-numeric:tabular-nums}
#modal[data-page=decorGallery]{width:min(94vw,920px);max-height:94dvh;overflow:hidden;padding:18px}
#modal[data-page=decorGallery] form{display:flex;flex-direction:column;gap:10px;height:min(80dvh,735px);max-height:calc(94dvh - 44px)}
#decorQuery{flex:1}
#modal #decorGroup{width:min(42%,210px)}
.spawnSummary{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#654125;font:14px/1.2 system-ui}
.spawnSummary button,#decorCapacity{flex:none}
#spawnGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(142px,44%),1fr));gap:10px;overflow:auto;min-height:0;flex:1;align-content:start;overscroll-behavior:contain;padding:3px 6px 6px 2px}
#modal #spawnGrid button{display:flex;flex-direction:column;align-items:center;position:relative;background:#fff5d9;border:1px solid #bb8953;padding:6px;box-shadow:0 2px #bb8b51;border-radius:7px}
#modal #spawnGrid button:is(:hover,:focus-visible){background:#ffe8af;border-color:#507148;outline:2px solid #507148}
#spawnGrid canvas{display:block;width:100%;max-width:176px;height:clamp(68px,12vh,108px);object-fit:contain}
#spawnGrid strong{font-size:14px;line-height:1.15;overflow-wrap:anywhere}
#spawnGrid span:not(:empty){position:absolute;top:5px;right:6px;border-radius:10px;background:#345c42;color:#fff6d6;padding:2px 7px;font-size:12px}
/* Two independent selectors make room and camera state visible together. */
#cameraBar{display:flex;position:fixed;align-items:center;left:50%;transform:translateX(-50%);top:17px;padding:4px;gap:5px;user-select:none;white-space:nowrap}
#cameraBar>div{display:flex;gap:2px}
#cameraBar>div+div{padding-left:5px;border-left:1px solid #aa7544}
#cameraBar button{display:flex;align-items:center;justify-content:center;gap:5px;font-size:13px;padding:0 10px;height:34px;border:none;background:transparent;border-radius:5px;color:#59351e}
#cameraBar svg{width:26px;height:26px;stroke:#4f3023;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
#cameraBar button:hover{background:#fff3ce}
#cameraBar button.active{background:#355d44;color:#fff9dc;box-shadow:inset 0 2px 3px #243b2e88}
.editingRoom #cameraBar{display:none}
:is(#resources,#cameraBar,#clockPlate,#settings,#layoutBar,#pieceTools).wood{border:2px solid #57351f;border-radius:9px;box-shadow:inset 0 0 0 1px #fff1c6,0 3px #784423,0 6px 10px #28120235}
#resources .wood,#views button{border:2px solid #57351f;border-radius:8px;box-shadow:inset 0 0 0 1px #fff1c6,0 3px #784423,0 6px 10px #28120235}
#settings button{border:none;border-bottom:1px solid #bc935f77;border-radius:0;box-shadow:none;text-align:left;background:transparent;padding:8px}
#settings button:hover{background:#ffefc6;filter:none}
#belt.wood{gap:2px;padding:5px;border-width:2px;background:#9c5f38;box-shadow:inset 0 0 0 1px #deb078,0 3px #542e1e,0 8px 16px #28120244}
#belt button{border:0;border-radius:5px;box-shadow:inset 0 1px #fff0bc,0 2px #6b4329;background:linear-gradient(#ffe8b2,#edc68c)}
#belt button:is(:hover,.hot){background:#fff3c6;transform:translateY(-3px)}
#hoverTag,#tip,#toast:not(:empty){font-size:13px;border-radius:5px;border:0;box-shadow:0 2px 5px #31190b44;color:#fff7de;background:#34281df2;padding:7px 11px}
#tip[data-state=blocked]{color:#ffe7da;background:#803f2e}
#modal:not([data-page=reveal]),#plantCard{border:2px solid #634225;border-radius:10px;color:#443020;background:#fff4d9;box-shadow:0 4px #9a6037,0 15px 42px #25150e55}
#modal:not([data-page=reveal]){max-height:92dvh}
#modal:not([data-page=reveal]) button:not(.invSelect,.starPlant),#plantCard button{box-shadow:none;border-width:1px;border-radius:5px}
#modal :is(input,select,textarea){border-radius:5px;background:#fffaf0;border:1px solid #bda580}
#modal .panelTitle{border-bottom:1px solid #c9aa77;padding-bottom:10px}
#modal .panelTitle h2,#plantCard header b{color:#244e39}
#modal .panelTitle h2{display:flex;align-items:center;gap:10px}
#modal .panelTitle h2:before{content:'';display:inline-block;width:23px;height:27px;flex:none;background:center/contain no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 30'%3E%3Cpath fill='%23457050' d='M12 20C2 21 1 14 1 10c8 0 12 4 11 10m2-6C12 6 18 2 24 2c1 7-3 12-10 12'/%3E%3Cpath fill='%2395a859' d='M14 23c1-6 6-8 12-7-1 5-5 9-12 7'/%3E%3Cpath stroke='%23457050' stroke-width='1.7' fill='none' d='M10 29q4-9 5-18M12 23l-4-6'/%3E%3C/svg%3E")}
#modal #invTabs,#modal #storeTabs{display:flex;gap:22px;border-bottom:1px solid #c8ac79}
#modal #invTabs button,#modal #storeTabs button{flex:none;padding:6px 2px 8px;color:#815d40;background:none;border:none;border-bottom:3px solid transparent;border-radius:0;font-size:15px;box-shadow:none}
#modal #invTabs button[aria-selected=true],#modal #storeTabs button[aria-pressed=true]{color:#25563a;border-color:#37714f}
#modal #invTabs button:hover,#modal #storeTabs button:hover{color:#244e39;filter:none}
#modal .shopInfo,.shopLinks{display:flex;align-items:center;justify-content:space-between;gap:10px}
#modal .shopInfo{font:italic 15px Georgia;color:#70533a}
#modal .shopInfo .money{font:bold 15px system-ui}
#modal:is([data-page=shop],[data-page=decor]) form{gap:10px}
#modal .shopLinks{padding-top:8px;border-top:1px solid #c9aa77}
#modal .shopLinks button{width:auto;margin:0;padding:6px 9px;background:transparent;border:0;color:#355d44}
#modal #stock,#modal #wares,#modal #invGrid,#modal #spawnGrid{gap:8px 12px}
#modal #stock button,#modal #wares button,#modal #spawnGrid button,#modal #invGrid article{background:transparent;box-shadow:none;border:0;border-radius:0;border-bottom:1px solid #d9bd905e;padding:6px 4px 12px}
#modal #stock button,#modal #wares button{position:relative}
#modal #stock button:hover:not(:disabled),#modal #wares button:hover:not(:disabled),#modal #spawnGrid button:hover,#modal #invGrid .invSelect:hover{filter:none;background:#f6e3b9;border-radius:5px}
#modal #stock canvas,#modal #wares canvas,#modal #invGrid canvas,#modal #spawnGrid canvas{background:radial-gradient(ellipse 55% 18% at 50% 91%,#a878382e,transparent 88%);object-fit:contain}
#modal #stock canvas{width:100%;height:clamp(80px,14vh,122px);margin-top:22px}
#modal #stock small{background:none;padding:0;color:#86522a;top:6px}
#modal #stock .money{top:2px}
#modal #stock .bot b,#modal #wares b,#invGrid strong,#modal #spawnGrid strong{font:700 16px/1.15 Georgia;color:#46321f}
#modal #stock .trait{font-size:12px;line-height:1.3}
#modal #wares button{gap:3px}
#modal #wares canvas{height:clamp(72px,12vh,118px)}
#modal #wares .rareFigure{background:linear-gradient(#ffedbb88,#ffdfa67a);border-bottom:2px solid #be8043}
#modal #wares .rareFigure .trait{font:italic 14px Georgia}
#modal #invGrid article{padding:0 2px 8px}
#invGrid .invSelect{gap:4px}
#modal #invGrid .invActions{gap:3px;padding:3px 4px}
#modal #invGrid .invStore{border-color:transparent;color:#734927;background:none}
#modal #invGrid .invUse{background:#e3ecd1;border:1px solid #a4b58e;color:#2c4a33}
#modal #invGrid .invUse:hover{background:#c8dcad}
#plantCard{padding:14px}
#plantCard em{font-size:14px;color:#6e5a44}
#plantCard .actions{border-top:1px solid #cfb389;padding-top:9px;gap:7px}
#plantCard #closeCard,#plantCard #closePiece{background:transparent;border:0;font-size:19px;padding:0 4px}
#plantCard #store,#plantCard #more{border:0;background:none;color:#6e4429}
#plantCard button:hover{background:#f3deaf}
#plantCard button.green:hover{background:#366340}
#plantCard .trait{color:#446246}
@media(max-width:1099px){
	#cameraBar button{padding:0 8px;font-size:12px}
	#cameraBar button span{display:none}
	#cameraBar svg{width:25px}
}
@media(max-width:899px){
	#cameraBar{top:94px}
	#cameraBar button{height:29px}
	#views{top:144px}
	#cameraBar button{font-size:12px;padding-inline:6px}
	#settings{top:142px;max-height:calc(100dvh - 217px)}
	#pieceTools{top:144px}
	#modal #wares{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media(max-width:660px),(max-height:530px){
	#cameraBar{top:63px}
	#clockPlate b{font-size:13px}
	#modal #stock,#modal #wares{gap:6px}
	#modal #stock .bot b,#modal #wares b,#invGrid strong{font-size:14px}
	#modal #stock .bot em{font-size:13px}
	#modal #stock small{font-size:12px}
	#modal #stock canvas{height:80px}
	#modal #stock{grid-template-columns:repeat(2,minmax(0,1fr))}
	#modal #storeTabs button,#modal #invTabs button{font-size:13px}
	#invTabs,#modal #invTabs{gap:12px}
}
@media(max-width:520px){
	#modal #wares,#modal #wares.large{grid-template-columns:repeat(2,minmax(0,1fr))}
	#resources #me,#resources #money{padding:5px;font-size:11px}
	#modal:not([data-page=reveal]){padding:12px}
	#clockPlate{padding:4px}
	#clockPlate #skyicon{width:23px}
	#clockPlate #weather{font-size:10px}
	#cameraBar button span{display:inline}
	#cameraBar button{font-size:11px;padding:0 5px}
	#cameraBar svg{width:19px}
}
@media(max-width:359px){#resources #status{max-width:62px;display:inline-block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;vertical-align:middle}}
@media(max-width:359px){#cameraBar button span{display:none}#skyicon{display:none}}
#stored[hidden]{display:none}
@media(min-width:521px){#modal #wares.bonus{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:761px) and (max-width:1099px){#cameraBar button span{display:inline}#cameraBar button{font-size:11px;padding:0 5px}#cameraBar svg{width:19px}}
@media(min-width:521px) and (max-width:760px){#cameraBar button span{display:inline}}
@media(max-height:530px) and (min-width:900px){#cameraBar{top:10px}}
#plantCard .sizeAction{grid-column:1/-1}
#placeDial[hidden]{display:none}
#placeDial{width:min(226px,65vw);margin:0 2px 5px}
.turnPlant input{min-width:0}
.turnPlant output{text-align:right}
body:has(#pieceTools:not([hidden])) #surfaceTools{top:208px}
@media(max-width:899px){body:has(#pieceTools:not([hidden])) #surfaceTools{top:252px}}
#modal[data-page=hand] form{gap:12px}
.handProfile{display:grid;grid-template-columns:112px minmax(0,1fr);gap:16px;align-items:center;border:1px solid #d9b57d;border-radius:16px;background:#fff6dc;padding:10px 14px}
.handPortrait{height:100px;display:grid;place-items:center}
.handPortrait svg{width:88px;height:88px;overflow:visible}
.handColours{display:grid;gap:6px}
#modal .handColours label{grid-template-columns:4.2em minmax(0,1fr);align-items:center;gap:8px}
#modal .handColours input[type=color]{height:32px;width:100%}
#modal .handRange{grid-template-columns:minmax(0,1fr) auto;gap:4px 8px}
#modal .handRange input{grid-column:1/-1}
.handChecks{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#modal .handChecks label{display:flex;align-items:center;justify-content:flex-start;gap:8px;text-align:left;font-weight:600}
#modal .handChecks input{flex:none;width:18px;height:18px;margin:0}
@media(max-width:420px){.handProfile{grid-template-columns:76px minmax(0,1fr);gap:8px}.handPortrait svg{width:68px;height:68px}.handChecks{grid-template-columns:1fr}}
</style>

<main id="room"><canvas id="view" aria-label="Glasshouse"></canvas></main>
<div id="clockPlate" class="wood"><svg viewBox="0 0 48 48" id="skyicon"><circle cx="24" cy="24" r="22" fill="#87c3bc"/><g id="sunIcon" fill="#ffe389" stroke="#ffe389" stroke-width="3"><circle cx="22" cy="21" r="8"/><path d="M22 5v4m0 24v5M6 21h4m24 0h4M11 10l3 3m16 16 3 3M11 32l3-3m16-16 3-3"/></g><path d="M10 36q-5-9 6-9 4-14 15-5 12-1 11 10-1 5-10 5Z" fill="#fff1ce"/></svg><div><b id="date"></b><span id="weather"></span></div></div>
<div id="resources"><span class="wood" id="money"></span><button id="me" disabled class="wood"><span id="status">Connecting\u2026</span></button></div>
<div id="cameraBar" class="wood"><div role="group" aria-label="Room"><button id="inside" aria-label="Glasshouse"><svg viewBox="0 0 40 40"><path fill="#9bcec4" d="M4 34V15L20 4l16 11v19z"/><path d="M5 16h30M20 5v10M13 16 15 9m12 7-2-7M15 34V20h10v14" fill="#af7352"/><path d="M3 35h34"/></svg><span>Glasshouse</span></button><button id="suite" aria-label="Sunroom"><svg viewBox="0 0 40 40"><path fill="#c8e4df" d="M4 35V10h32v25Z"/><path fill="#de7e57" d="m2 16 4-10h28l4 10q-4 6-9 0-4 6-9 0-4 6-9 0-4 6-9 0Z"/><path fill="#fff4c1" d="M12 35V23h16v12Z"/><path d="M4 35h32M20 24v11"/></svg><span>Sunroom</span></button></div>
<div role="group" aria-label="Camera"><button id="eyeView">Inside</button><button id="home">Overview</button></div></div>
<div id="views" class="rail">
<button id="notes" title="Notebook" aria-label="Notebook"><svg viewBox="0 0 40 40" aria-hidden="true"><path fill="#fff3a9" d="M5 7h30v20l-8 8H5z"/><path fill="#ffbc6a" d="M27 35v-8h8"/><path fill="#ef9681" d="M13 3h14v8H13z"/><path fill="#e46760" d="M19 29l-7-7c-4-6 4-10 7-5 4-5 11-1 7 5z"/></svg><span id="noteBadge" hidden></span></button>
<button id="options" title="View options" aria-label="View options"><svg viewBox="0 0 40 40"><path d="M5 10h30M5 20h30M5 30h30"/><g fill="#e9ab54"><circle cx="12" cy="10" r="4"/><circle cx="27" cy="20" r="4"/><circle cx="16" cy="30" r="4"/></g></svg></button></div>
<div id="settings" class="wood" hidden><button id="roof">Lift roof</button><button id="recenter" hidden>Reset view</button><button id="lights">Lights off</button><button id="motion">Pause wildlife</button><button id="quality">Graphics</button><button id="debug" hidden>Testing tools</button><button id="help">Controls</button></div>
<div id="layoutBar" class="wood" hidden><span id="layoutHint">Tables locked</span><button id="pickAll" aria-pressed="true">Decor</button><button id="pickTables" aria-pressed="false">Tables</button><button id="undo" title="Undo move (Ctrl / Cmd + Z)" disabled>Undo</button><button id="redo" title="Redo move (Ctrl / Cmd + Shift + Z)" disabled>Redo</button><button id="doneArrange">Done</button></div>
<div id="belt" class="wood">
<button id="plant"><svg viewBox="0 0 48 48"><path fill="#ffd398" d="M7 18h34v24H7z"/><path fill="#82513e" d="M12 26h11v16H12z"/><path fill="#8bc2ab" d="M27 26h10v10H27z"/><path fill="#d25742" d="M3 17 9 5h30l6 12v3q-5 7-11 0-5 7-10 0-5 7-10 0-5 7-11 0Z"/><path fill="#ffefc3" d="M14 20v-3l3-12h7v15q-5 7-10 0M34 20V17L31 5h8l6 12v3q-5 7-11 0Z"/></svg><span id="shopLabel">Nursery</span></button>
<button id="bag"><svg viewBox="0 0 48 48"><path fill="#bc7340" d="M18 10Q18 1 24 2q6 0 6 8M11 22H4v17h40V22h-7"/><rect x="9" y="8" width="30" height="35" rx="7" fill="#d58b4a"/><path fill="#b96337" d="M9 13q15 12 30 0v9q-15 10-30 0Z"/><rect x="20" y="20" width="8" height="9" fill="#ffdb6d"/><path d="M14 32h20v7H14z" fill="#f4b969"/></svg><span>Inventory</span><b id="stored">0</b></button>
<button id="count" title="Plant journal"><svg viewBox="0 0 48 48"><path fill="#f7d296" d="M8 8h31v36H8Z"/><path fill="#6a9d69" d="M7 6 38 2v36L7 42z"/><path d="M13 6v34"/><path fill="#c7df7e" d="M19 28q-3-14 14-16-1 17-14 16Z"/><path d="m18 32 10-14"/></svg><span>Journal</span></button>
<button id="arrange" aria-pressed="false"><svg viewBox="0 0 48 48"><path fill="#75a980" d="M24 3l8 8h-5v10h10v-5l8 8-8 8v-5H27v10h5l-8 8-8-8h5V27H11v5l-8-8 8-8v5h10V11h-5z"/></svg><span>Arrange</span></button>
<button id="decor"><svg viewBox="0 0 48 48"><path fill="#e8ae66" d="m12 17 12-9 12 9-3 21H15Z"/><circle cx="24" cy="7" r="5" fill="none"/><path fill="#fff09b" d="M17 19h14l-2 17H19z"/><path fill="#749771" d="m9 17 9-8h12l9 8ZM11 43l4-6h18l4 6z"/></svg><span>Decor</span></button>
<button id="letter"><svg viewBox="0 0 48 48"><path fill="#f7d494" d="M3 10h42v28H3Z"/><path fill="#ffe8b7" d="m3 38 21-16 21 16ZM3 10l21 17 21-17Z"/><path fill="#cd5445" d="M24 34C4 20 22 16 24 22c4-6 19-1 0 12Z"/></svg><span>Letter</span></button>
</div>
<div id="surfaceTools" hidden><button id="surfaceMode" title="Placement (F)">Auto</button></div><div id="pieceTools" class="wood" hidden><button id="wallLeft" title="Look left (Q)" hidden>\u2190</button><button id="wallRight" title="Look right (E)" hidden>\u2192</button><label id="placeDial" class="turnPlant">Turn <input id="placeAngle" type="range" min="0" max="360" step="any" aria-label="Turn decoration while placing"><output for="placeAngle"></output></label><button id="smaller">\u2212</button><button id="larger">+</button><button id="cancelPiece">Cancel</button></div><div id="tip" hidden></div><div id="hoverTag" hidden></div><aside id="plantCard" hidden></aside>
<div id="toast" role="status"></div><div class="hand" id="ownCursor"></div><div class="hand" id="remote"></div><dialog id="modal"></dialog>
`;var h_={type:"change"},um={type:"start"},p_={type:"end"},ih=new yi,f_=new Xn,a2=Math.cos(70*$l.DEG2RAD),xn=new F,ei=2*Math.PI,Bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cm=1e-6,sh=class extends Vl{constructor(e,t=null){super(e,t),this.state=Bt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gr.ROTATE,MIDDLE:gr.DOLLY,RIGHT:gr.PAN},this.touches={ONE:xr.ROTATE,TWO:xr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Mn,this._lastTargetPosition=new F,this._quat=new Mn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new mr,this._sphericalDelta=new mr,this._scale=1,this._panOffset=new F,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new F,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=c2.bind(this),this._onPointerDown=l2.bind(this),this._onPointerUp=u2.bind(this),this._onContextMenu=x2.bind(this),this._onMouseWheel=f2.bind(this),this._onKeyDown=p2.bind(this),this._onTouchStart=m2.bind(this),this._onTouchMove=g2.bind(this),this._onMouseDown=d2.bind(this),this._onMouseMove=h2.bind(this),this._interceptControlDown=_2.bind(this),this._interceptControlUp=y2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(h_),this.update(),this.state=Bt.NONE}update(e=null){let t=this.object.position;xn.copy(t).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ei:i>Math.PI&&(i-=ei),s<-Math.PI?s+=ei:s>Math.PI&&(s-=ei),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),t.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=xn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ih.origin.copy(this.object.position),ih.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ih.direction))<a2?this.object.lookAt(this.target):(f_.setFromNormalAndCoplanarPoint(this.object.up,this.target),ih.intersectPlane(f_,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>cm||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cm||this._lastTargetPosition.distanceToSquared(this.target)>cm?(this.dispatchEvent(h_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ei/60*this.autoRotateSpeed*e:ei/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){xn.setFromMatrixColumn(t,0),xn.multiplyScalar(-e),this._panOffset.add(xn)}_panUp(e,t){this.screenSpacePanning===!0?xn.setFromMatrixColumn(t,1):(xn.setFromMatrixColumn(t,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(e),this._panOffset.add(xn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/t.clientHeight),this._rotateUp(ei*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/t.clientHeight),this._rotateUp(ei*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function l2(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function c2(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function u2(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(p_),this.state=Bt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function d2(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case gr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Bt.DOLLY;break;case gr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Bt.ROTATE}break;case gr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Bt.PAN}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(um)}function h2(n){switch(this.state){case Bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function f2(n){this.enabled===!1||this.enableZoom===!1||this.state!==Bt.NONE||(n.preventDefault(),this.dispatchEvent(um),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(p_))}function p2(n){this.enabled!==!1&&this._handleKeyDown(n)}function m2(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Bt.TOUCH_ROTATE;break;case xr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Bt.TOUCH_PAN;break;default:this.state=Bt.NONE}break;case 2:switch(this.touches.TWO){case xr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Bt.TOUCH_DOLLY_PAN;break;case xr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Bt.TOUCH_DOLLY_ROTATE;break;default:this.state=Bt.NONE}break;default:this.state=Bt.NONE}this.state!==Bt.NONE&&this.dispatchEvent(um)}function g2(n){switch(this._trackPointer(n),this.state){case Bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Bt.NONE}}function x2(n){this.enabled!==!1&&n.preventDefault()}function _2(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function y2(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function b2(n){if(n.deltaMode!==0)return!0;if(n.deltaX)return!1;let e=Math.abs(n.deltaY)/4.000244140625;return!!n.wheelDeltaY&&n.wheelDeltaY%120===0||!Number.isInteger(n.deltaY)&&Math.abs(e-Math.round(e))<1e-6}function m_(n=250){let e=null,t=-1/0;return i=>{let s=b2(i);return i.ctrlKey?"pinch":(i.timeStamp-t>n&&(e=null),t=i.timeStamp,e!=="swipe"&&(e=s||i.shiftKey&&!i.deltaY?"wheel":"swipe"),e)}}var Da={C_Table_Long:["Long planting table",36],B_Alarm_Clock_Mint:["Alarm Clock Mint",13],B_Alarm_Clock_Pink:["Alarm Clock Pink",20],B_Alarm_Clock_Red:["Alarm Clock Red",18],B_Beanbag_Mint:["Beanbag Mint",21],B_Beanbag_Pink:["Beanbag Pink",15],B_Beanbag_Plum:["Beanbag Plum",14],B_Blanket_Basket:["Blanket Basket",14],B_Book_Open:["Book Open",11],B_Books_Stack_Pastel:["Books Stack Pastel",15],B_Books_Stack_Warm:["Books Stack Warm",13],B_Bookshelf_Small_Empty:["Bookshelf Small Empty",18],B_Bookshelf_Small_Filled:["Bookshelf Small Filled",18],B_Candle_Lit:["Candle Lit",16],B_Candle_Unlit:["Candle Unlit",22],B_Cat_Bed_Mint:["Cat Bed Mint",17],B_Cat_Bed_Pink:["Cat Bed Pink",11],B_Cat_Tree_Mint:["Cat Tree Mint",36],B_Cat_Tree_Pink:["Cat Tree Pink",30],B_Computer_Retro_Off:["Computer Retro Off",14],B_Computer_Retro_On:["Computer Retro On",11],B_Console_Retro_Lilac:["Console Retro Lilac",14],B_Console_Retro_Mint:["Console Retro Mint",15],B_Controller_Lilac:["Controller Lilac",18],B_Controller_Mint:["Controller Mint",19],B_Controller_Pink:["Controller Pink",13],B_Desk_Chair_Mint:["Desk Chair Mint",23],B_Desk_Chair_Pink:["Desk Chair Pink",17],B_Desk_Chair_Plum:["Desk Chair Plum",16],B_Desk_Lamp_Mint:["Desk Lamp Mint",21],B_Desk_Lamp_Pink:["Desk Lamp Pink",15],B_Desk_Lamp_Plum:["Desk Lamp Plum",14],B_Dresser_Birch:["Dresser Birch",30],B_Dresser_Honey:["Dresser Honey",31],B_Fishbowl:["Fishbowl",14],B_Floor_Lamp_Cream:["Floor Lamp Cream",16],B_Floor_Lamp_Pink:["Floor Lamp Pink",21],B_Game_Cartridges:["Game Cartridges",13],B_Globe:["Globe",11],B_Handheld_Lilac:["Handheld Lilac",23],B_Handheld_Mint:["Handheld Mint",11],B_Handheld_Pink:["Handheld Pink",18],B_Headphones_Mint:["Headphones Mint",21],B_Headphones_Pink:["Headphones Pink",15],B_Headphones_White:["Headphones White",22],B_Lamp_Bedside_Mint:["Lamp Bedside Mint",19],B_Lamp_Bedside_Pink:["Lamp Bedside Pink",13],B_Lamp_Bedside_Plum:["Lamp Bedside Plum",12],B_Laundry_Basket:["Laundry Basket",18],B_Nightstand_Birch:["Nightstand Birch",18],B_Nightstand_Honey:["Nightstand Honey",19],B_Photo_Frame_Table_Kitty:["Photo Frame Table Kitty",21],B_Photo_Frame_Table_Sunset:["Photo Frame Table Sunset",13],B_Piggy_Bank_Mint:["Piggy Bank Mint",11],B_Piggy_Bank_Pink:["Piggy Bank Pink",18],B_Plush_Bear_Honey:["Plush Bear Honey",11],B_Plush_Bear_Pink:["Plush Bear Pink",15],B_Plush_Bunny_Cream:["Plush Bunny Cream",13],B_Plush_Bunny_Pink:["Plush Bunny Pink",18],B_Plush_Duck_Mint:["Plush Duck Mint",21],B_Plush_Duck_Yellow:["Plush Duck Yellow",15],B_Pouf_Mint:["Pouf Mint",19],B_Pouf_Pink:["Pouf Pink",13],B_Pouf_Plum:["Pouf Plum",12],B_Radio_Retro_Red:["Radio Retro Red",13],B_Radio_Retro_Wood:["Radio Retro Wood",22],B_Record_Player:["Record Player",13],B_Rug_Cloud_Mint:["Rug Cloud Mint",31],B_Rug_Cloud_Pink:["Rug Cloud Pink",38],B_Rug_Heart_Lilac:["Rug Heart Lilac",27],B_Rug_Heart_Pink:["Rug Heart Pink",35],B_Rug_Round_Mint:["Rug Round Mint",35],B_Rug_Round_Pink:["Rug Round Pink",29],B_Rug_Round_Plum:["Rug Round Plum",28],B_Side_Table_Birch:["Side Table Birch",11],B_Side_Table_Honey:["Side Table Honey",12],B_Slippers_Lilac:["Slippers Lilac",16],B_Slippers_Mint:["Slippers Mint",17],B_Slippers_Pink:["Slippers Pink",11],B_Snow_Globe:["Snow Globe",22],B_Table_Lamp_Mint:["Table Lamp Mint",30],B_Table_Lamp_Pink:["Table Lamp Pink",37],B_Table_Lamp_Plum:["Table Lamp Plum",36],B_Tissue_Box_Mint:["Tissue Box Mint",14],B_Tissue_Box_Pink:["Tissue Box Pink",21],B_Toy_Chest_Mint:["Toy Chest Mint",16],B_Toy_Chest_Pink:["Toy Chest Pink",23],B_Vanity_Set_Mint:["Vanity Set Mint",15],B_Vanity_Set_Pink:["Vanity Set Pink",22],C_Armchair_Mint:["Armchair Mint",30],C_Armchair_Pink:["Armchair Pink",37],C_Armchair_Plum:["Armchair Plum",36],C_CakeStand:["Cake Stand",11],C_Cake_Slice_Chocolate:["Cake Slice Chocolate",13],C_Cake_Slice_Matcha:["Cake Slice Matcha",14],C_Cake_Slice_Strawberry:["Cake Slice Strawberry",20],C_Cake_Whole_Chocolate:["Cake Whole Chocolate",15],C_Cake_Whole_Matcha:["Cake Whole Matcha",16],C_Cake_Whole_Strawberry:["Cake Whole Strawberry",22],C_Cappuccino:["Cappuccino",19],C_Chair_Cushion_Mint:["Chair Cushion Mint",27],C_Chair_Cushion_Pink:["Chair Cushion Pink",34],C_Chair_Cushion_Plum:["Chair Cushion Plum",33],C_Chair_Wood:["Chair Wood",36],C_Chalkboard_AFrame:["Chalkboard AFrame",20],C_CinnamonRoll:["Cinnamon Roll",23],C_Cookie:["Cookie",21],C_Cookie_Bitten:["Cookie Bitten",15],C_Croissant:["Croissant",18],C_Croissant_Bitten:["Croissant Bitten",12],C_Cup_Hot:["Cup Hot",18],C_Donut_Chocolate:["Donut Chocolate",14],C_Donut_Pink:["Donut Pink",22],C_Donut_Sugar:["Donut Sugar",17],C_EspressoMachine_Cherry:["Espresso Machine Cherry",16],C_EspressoMachine_Mint:["Espresso Machine Mint",11],C_EspressoMachine_Pink:["Espresso Machine Pink",18],C_Glass_Iced:["Glass Iced",16],C_Grinder_Black:["Grinder Black",17],C_Grinder_Pink:["Grinder Pink",20],C_HotChocolate:["Hot Chocolate",21],C_IcedCoffee:["Iced Coffee",12],C_Latte:["Latte",16],C_Macarons:["Macarons",18],C_MatchaLatte:["Matcha Latte",21],C_MilkJug:["Milk Jug",19],C_Muffin_Blueberry:["Muffin Blueberry",14],C_Muffin_Chocolate:["Muffin Chocolate",14],C_Mug:["Mug",15],C_NapkinHolder:["Napkin Holder",23],C_PastryCase_Stocked:["Pastry Case Stocked",19],C_Plate:["Plate",12],C_Saucer:["Saucer",17],C_Stool_Bar_Mint:["Stool Bar Mint",17],C_Stool_Bar_Pink:["Stool Bar Pink",11],C_Stool_Bar_Plum:["Stool Bar Plum",23],C_Table_Round_Marble:["Table Round Marble",32],C_Table_Round_Wood:["Table Round Wood",28],C_Table_Square_Pink:["Table Square Pink",35],C_Table_Square_Wood:["Table Square Wood",29],C_TakeawayCup_Kraft:["Takeaway Cup Kraft",19],C_TakeawayCup_Pink:["Takeaway Cup Pink",21],C_Tea:["Tea",13],C_TipJar:["Tip Jar",18],C_Tray_Mint:["Tray Mint",13],C_Tray_Pink:["Tray Pink",20],C_Tray_Wood:["Tray Wood",14],C_Vase_Flowers_Peach:["Vase Flowers Peach",18],C_Vase_Flowers_Pink:["Vase Flowers Pink",17],K_Apple_Sliced:["Apple Sliced",18],K_Apple_Whole:["Apple Whole",11],K_Baking_Tray_Cookies:["Baking Tray Cookies",12],K_Baking_Tray_Empty:["Baking Tray Empty",17],K_Banana_Bunch:["Banana Bunch",23],K_Banana_Single:["Banana Single",20],K_Blender_Cream:["Blender Cream",21],K_Blender_Mint:["Blender Mint",19],K_Blender_Pink:["Blender Pink",13],K_Bread_Box_Birch:["Bread Box Birch",22],K_Bread_Box_Honey:["Bread Box Honey",23],K_Bread_Loaf:["Bread Loaf",22],K_Canister_Set_Cream:["Canister Set Cream",21],K_Canister_Set_Mint:["Canister Set Mint",19],K_Canister_Set_Pink:["Canister Set Pink",13],K_Carrot_Chopped:["Carrot Chopped",16],K_Carrot_Whole:["Carrot Whole",15],K_Cheese_Slice:["Cheese Slice",22],K_Cheese_Wedge:["Cheese Wedge",18],K_Cookie_Jar_Bear:["Cookie Jar Bear",11],K_Cookie_Jar_Cat:["Cookie Jar Cat",17],K_Counter_Stool_Mint_Birch:["Counter Stool Mint Birch",14],K_Counter_Stool_Mint_Honey:["Counter Stool Mint Honey",15],K_Counter_Stool_Pink_Birch:["Counter Stool Pink Birch",21],K_Counter_Stool_Pink_Honey:["Counter Stool Pink Honey",22],K_Counter_Stool_Plum_Birch:["Counter Stool Plum Birch",20],K_Counter_Stool_Plum_Honey:["Counter Stool Plum Honey",21],K_Cutting_Board_Birch:["Cutting Board Birch",14],K_Cutting_Board_Honey:["Cutting Board Honey",15],K_Dining_Chair_Spindle_Birch:["Dining Chair Spindle Birch",18],K_Dining_Chair_Spindle_Honey:["Dining Chair Spindle Honey",19],K_Dining_Table_Round_Birch:["Dining Table Round Birch",15],K_Dining_Table_Round_Honey:["Dining Table Round Honey",16],K_Dinnerware_Stack_Bowls:["Dinnerware Stack Bowls",13],K_Dinnerware_Stack_Plates:["Dinnerware Stack Plates",20],K_Egg_Carton_Closed:["Egg Carton Closed",17],K_Egg_Carton_Open:["Egg Carton Open",12],K_Fruit_Bowl_Empty:["Fruit Bowl Empty",17],K_Fruit_Bowl_Full:["Fruit Bowl Full",23],K_Kettle_Cream:["Kettle Cream",16],K_Kettle_Mint:["Kettle Mint",14],K_Kettle_Pink:["Kettle Pink",21],K_Kitchen_Timer_Egg:["Kitchen Timer Egg",23],K_Kitchen_Timer_Tomato:["Kitchen Timer Tomato",12],K_Knife_Block:["Knife Block",12],K_Lunchbox_Bento_Cream:["Lunchbox Bento Cream",14],K_Lunchbox_Bento_Mint:["Lunchbox Bento Mint",12],K_Lunchbox_Bento_Pink:["Lunchbox Bento Pink",19],K_Milk_Bottle_Empty:["Milk Bottle Empty",15],K_Milk_Bottle_Full:["Milk Bottle Full",21],K_Mixing_Bowls_Batter:["Mixing Bowls Batter",14],K_Mixing_Bowls_Nested:["Mixing Bowls Nested",15],K_Pancake_Stack_Berries:["Pancake Stack Berries",18],K_Pancake_Stack_Plain:["Pancake Stack Plain",23],K_Pie_Slice:["Pie Slice",18],K_Pie_Whole:["Pie Whole",20],K_Preserve_Jars_Jam:["Preserve Jars Jam",23],K_Preserve_Jars_Pickles:["Preserve Jars Pickles",16],K_Rice_Cooker_Cream:["Rice Cooker Cream",11],K_Rice_Cooker_Mint:["Rice Cooker Mint",22],K_Rice_Cooker_Pink:["Rice Cooker Pink",16],K_Rolling_Pin:["Rolling Pin",11],K_Spice_Rack:["Spice Rack",17],K_Stand_Mixer_Cream:["Stand Mixer Cream",23],K_Stand_Mixer_Mint:["Stand Mixer Mint",21],K_Stand_Mixer_Pink:["Stand Mixer Pink",15],K_Step_Stool_Cream:["Step Stool Cream",19],K_Step_Stool_Mint:["Step Stool Mint",17],K_Step_Stool_Pink:["Step Stool Pink",11],K_Strawberry_Halved:["Strawberry Halved",12],K_Strawberry_Whole:["Strawberry Whole",18],K_Teapot_Cream:["Teapot Cream",20],K_Teapot_Mint:["Teapot Mint",18],K_Teapot_Pink:["Teapot Pink",12],K_Toaster_Cream:["Toaster Cream",20],K_Toaster_Mint:["Toaster Mint",18],K_Toaster_Pink:["Toaster Pink",12],K_Tomato_Sliced:["Tomato Sliced",18],K_Tomato_Whole:["Tomato Whole",11],K_Utensil_Crock:["Utensil Crock",19],L_Armchair_Scallop_Mint:["Armchair Scallop Mint",33],L_Armchair_Scallop_Pink:["Armchair Scallop Pink",27],L_Armchair_Scallop_Plum:["Armchair Scallop Plum",39],L_Armchair_Wingback_Mint:["Armchair Wingback Mint",30],L_Armchair_Wingback_Pink:["Armchair Wingback Pink",37],L_Armchair_Wingback_Plum:["Armchair Wingback Plum",36],L_Bird_Cage:["Bird Cage",16],L_Board_Games_Open:["Board Games Open",13],L_Board_Games_Stack:["Board Games Stack",22],L_Bookcase_Tall_Empty:["Bookcase Tall Empty",39],L_Bookcase_Tall_Filled:["Bookcase Tall Filled",39],L_Candle_Lantern_Lit:["Candle Lantern Lit",13],L_Candle_Lantern_Unlit:["Candle Lantern Unlit",19],L_Coat_Rack_Birch:["Coat Rack Birch",11],L_Coat_Rack_Honey:["Coat Rack Honey",12],L_Coffee_Table_Cloud_Pink:["Coffee Table Cloud Pink",13],L_Coffee_Table_Cloud_White:["Coffee Table Cloud White",20],L_Coffee_Table_Oval_Birch:["Coffee Table Oval Birch",11],L_Coffee_Table_Oval_Honey:["Coffee Table Oval Honey",12],L_Cushions_Novelty_Cloud:["Cushions Novelty Cloud",15],L_Cushions_Novelty_Moon:["Cushions Novelty Moon",12],L_Cushions_Novelty_Star:["Cushions Novelty Star",13],L_Decor_Tray:["Decor Tray",16],L_Display_Cabinet_Empty:["Display Cabinet Empty",34],L_Display_Cabinet_Filled:["Display Cabinet Filled",34],L_Dog_Bed_Mint:["Dog Bed Mint",16],L_Dog_Bed_Pink:["Dog Bed Pink",23],L_Dog_Bowl_Mint:["Dog Bowl Mint",23],L_Dog_Bowl_Pink:["Dog Bowl Pink",17],L_End_Table_Mushroom_Pink:["End Table Mushroom Pink",11],L_End_Table_Mushroom_Red:["End Table Mushroom Red",22],L_Fireplace_Lit:["Fireplace Lit",28],L_Floor_Cushion_Mint:["Floor Cushion Mint",21],L_Floor_Cushion_Pink:["Floor Cushion Pink",15],L_Floor_Cushion_Plum:["Floor Cushion Plum",14],L_Floor_Lamp_Arc_Cream:["Floor Lamp Arc Cream",22],L_Floor_Lamp_Arc_Pink:["Floor Lamp Arc Pink",14],L_Guitar_Stand_Pink:["Guitar Stand Pink",15],L_Guitar_Stand_Wood:["Guitar Stand Wood",22],L_Jigsaw_Puzzle_Finished:["Jigsaw Puzzle Finished",14],L_Jigsaw_Puzzle_Started:["Jigsaw Puzzle Started",22],L_Knitting_Basket_Cool:["Knitting Basket Cool",14],L_Knitting_Basket_Warm:["Knitting Basket Warm",11],L_Lamp_Ginger_Jar_Mint:["Lamp Ginger Jar Mint",13],L_Lamp_Ginger_Jar_Pink:["Lamp Ginger Jar Pink",20],L_Lamp_Ginger_Jar_Plum:["Lamp Ginger Jar Plum",19],L_Lava_Lamp_Lilac:["Lava Lamp Lilac",14],L_Lava_Lamp_Mint:["Lava Lamp Mint",15],L_Lava_Lamp_Pink:["Lava Lamp Pink",22],L_Log_Basket:["Log Basket",12],L_Magazine_Belle:["Magazine Belle",13],L_Magazine_Gamer:["Magazine Gamer",21],L_Mantel_Clock_Birch:["Mantel Clock Birch",11],L_Mantel_Clock_Black:["Mantel Clock Black",13],L_Ottoman_Tufted_Mint:["Ottoman Tufted Mint",19],L_Ottoman_Tufted_Pink:["Ottoman Tufted Pink",13],L_Ottoman_Tufted_Plum:["Ottoman Tufted Plum",12],L_Piano_Upright_Birch:["Piano Upright Birch",38],L_Piano_Upright_Black:["Piano Upright Black",27],L_Recliner_Mint:["Recliner Mint",23],L_Recliner_Pink:["Recliner Pink",17],L_Recliner_Plum:["Recliner Plum",16],L_Remote_Control_Grey:["Remote Control Grey",17],L_Remote_Control_Pink:["Remote Control Pink",12],L_Rocking_Chair_Birch:["Rocking Chair Birch",23],L_Rocking_Chair_Honey:["Rocking Chair Honey",11],L_Rug_Checker_Mint:["Rug Checker Mint",36],L_Rug_Checker_Pink:["Rug Checker Pink",30],L_Rug_Flower_Lilac:["Rug Flower Lilac",30],L_Rug_Flower_Pink:["Rug Flower Pink",38],L_Rug_Rectangle_Diamond:["Rug Rectangle Diamond",32],L_Rug_Rectangle_Floral:["Rug Rectangle Floral",31],L_Rug_Rectangle_Stripe:["Rug Rectangle Stripe",28],L_Serving_Cart_Mint:["Serving Cart Mint",23],L_Serving_Cart_Pink:["Serving Cart Pink",17],L_Shoe_Rack_Birch:["Shoe Rack Birch",19],L_Shoe_Rack_Honey:["Shoe Rack Honey",20],L_Sideboard_Birch:["Sideboard Birch",39],L_Sideboard_Honey:["Sideboard Honey",27],L_Sofa_2Seat_Mint:["Sofa Loveseat Mint",37],L_Sofa_2Seat_Pink:["Sofa Loveseat Pink",31],L_Sofa_2Seat_Plum:["Sofa Loveseat Plum",30],L_Sofa_3Seat_Mint:["Sofa Three Seat Mint",38],L_Sofa_3Seat_Pink:["Sofa Three Seat Pink",32],L_Sofa_3Seat_Plum:["Sofa Three Seat Plum",31],L_Speakers_White:["Speakers White",21],L_Speakers_Wood:["Speakers Wood",21],L_Storage_Cubes_Baskets:["Storage Cubes Baskets",11],L_Storage_Cubes_Empty:["Storage Cubes Empty",16],L_TV_CRT_Off:["TV CRT Off",18],L_TV_CRT_On:["TV CRT On",15],L_TV_Flat_Off:["TV Flat Off",20],L_TV_Flat_On:["TV Flat On",17],L_Telephone_Retro_Mint:["Telephone Retro Mint",13],L_Telephone_Retro_Pink:["Telephone Retro Pink",20],L_Telephone_Retro_Plum:["Telephone Retro Plum",19],L_Throw_Blanket_Mint:["Throw Blanket Mint",15],L_Throw_Blanket_Pink:["Throw Blanket Pink",22],L_Throw_Blanket_Plum:["Throw Blanket Plum",21],L_Umbrella_Stand_Mint:["Umbrella Stand Mint",13],L_Umbrella_Stand_Pink:["Umbrella Stand Pink",20],L_VCR_Player:["VCR Player",15],L_VHS_Tapes_Spread:["VHS Tapes Spread",13],L_VHS_Tapes_Stack:["VHS Tapes Stack",12],L_Vase_Set_Blush:["Vase Set Blush",21],L_Vase_Set_Sea:["Vase Set Sea",13],L_Vinyl_Crate:["Vinyl Crate",15],L_Welcome_Mat_Heart:["Welcome Mat Heart",19],L_Welcome_Mat_Hi:["Welcome Mat Hi",21]};var g_={F_StrawberryKing:["Strawberry King",45],F_Cinnamoroll:["Cinnamoroll",45],F_Kuromi:["Kuromi",45],F_Keroppi:["Keroppi",45],F_MyMelody:["My Melody",45],F_Pompompurin:["Pompompurin",45],F_BadtzMaru:["Badtz-Maru",45],F_Pochacco:["Pochacco",45]},rh=Object.keys(g_);function x_(n,e=0){let t=(Date.parse(n+"T00:00:00Z")-Date.UTC(2026,11,25))/864e5+e;return!Number.isInteger(t)||t%3!==0?null:rh[(t/3%rh.length+rh.length)%rh.length]}var dm={...g_,F_Kitty:["Hello Kitty",25],F_Twins:["Kiki & Lala",30],F_SamLauren:["Sam & Lauren",45],F_Burbler:["Burbler",17],F_Gawkle:["Gawkle",19],F_Goose:["White goose",15],F_Lemon:["Smiling lemon",16]},ac={...Da,...dm};var hm=new WeakMap,__=new WeakMap;function v2(n){let e=[],{center:t,min:i,pivot:s}=n.userData.fit,r=s||t,o=new Fe,a=n.matrixWorld.clone().invert(),c=new F;return n.traverse(l=>{if(!l.isMesh)return;o.multiplyMatrices(a,l.matrixWorld);let u=__.get(l.geometry)||l.geometry,d=u.attributes.position,h=u.index;for(let f=0;f<(h?.count||d.count);f+=3){let g=0,x=0,m=0,p=0;for(let v=0;v<3;v++)c.fromBufferAttribute(d,h?h.getX(f+v):f+v).applyMatrix4(o),n.rotation.y&&c.sub(r).applyQuaternion(n.quaternion).add(r),g=Math.max(g,c.y-i),p=Math.max(p,r.z-c.z),x=Math.max(x,r.x-c.x),m=Math.max(m,c.x-r.x);g>.369&&e.push(g,p,x,m)}}),new Float32Array(e)}function y_(n,e,t,i,s){if(e!==1&&e!==4&&e!==5||n.userData.fit.dim.y*s<=.369)return s;hm.has(n)||(n.updateWorldMatrix(!0,!0),hm.set(n,v2(n)));let r=hm.get(n),o=e===1?1:e===4?2:3,a=e===1?2.495+i:e===4?t-.305:2.895-t;for(let c=0;c<r.length;c+=4){let l=r[c+o];l>0&&(s=Math.min(s,Math.max(.369/r[c],(a-.005)/l)))}return s}function M2(n){let e=n.geometry,t=e.clone(),i=e.attributes.position,s=t.attributes.position,r=new Float32Array(i.count),o=n.name.startsWith("Ivy_"),a=n.name.startsWith("AirPlant_Stand_");a&&!e.boundingBox&&e.computeBoundingBox();let c=a?e.boundingBox.max.y*.68:0;s.setUsage(sp);let l=1e-4;for(let x=0;x<i.count;x++){let m=i.getX(x),p=i.getY(x),v=i.getZ(x);o&&p>.065||(r[x]=a?Math.max(0,p-c):Math.hypot(m,p,v),l=Math.max(l,r[x]))}for(let x=0;x<r.length;x++)r[x]=Math.max(0,(r[x]/l-.07)/.93)*2;__.set(t,e),n.geometry=t;let u=[0,1,2].map(()=>new Fe),d=new F,h=new F,f=new F;function g(x,m,p){let v=Math.hypot(x,m);d.set(m,0,-x).normalize(),v<1e-7&&d.set(1,0,0),u[1].makeRotationAxis(d,v*.54),u[2].makeRotationAxis(d,v);for(let M=0;M<r.length;M++){let _=r[M];if(!_)continue;let T=_>=1?1:0;h.fromBufferAttribute(i,M),h.y-=c,f.copy(h);let R=h.y<0;R&&(h.y=f.y=-h.y),h.applyMatrix4(u[T]).lerp(f.applyMatrix4(u[T+1]),_-T),s.setXYZ(M,h.x,c+(R?-h.y:h.y)+p*l*_*.5,h.z)}s.needsUpdate=!0}return{bend:g,dispose(){n.geometry=e,t.dispose()}}}function b_(n,e){let t=[];n.traverse(l=>{l.isMesh&&(l.name.includes("_Plant")||l.name.startsWith("AirPlant_Stand_"))&&t.push(M2(l))});let i=n.position.clone(),s=new F,r=new F,o=new F,a=0;function c(l){o.subVectors(i,n.position),i.copy(n.position),o.lengthSq()>1e-10&&(o.clampLength(0,.24),r.addScaledVector(o,.36),a=0),a+=l;let u=e?22:15,d=e?10:6.4,h=Math.exp(-d*l),f=Math.sin(u*l)/u,g=Math.cos(u*l);o.copy(r),r.multiplyScalar(g+d*f).addScaledVector(s,f).multiplyScalar(h).clampLength(0,.14),s.multiplyScalar(g-d*f).addScaledVector(o,-(u*u+d*d)*f).multiplyScalar(h);let x=e?.32:1;for(let m of t)m.bend(r.x*x,r.z*x,r.y*x*.43);return a<1}return{step:c,kick(l,u,d){s.set(l,u,d),a=0},dispose(){t.forEach(l=>l.dispose())}}}var Sn={paper:["Little note",0],parcel:["Ribboned presents",12],mushrooms:["Toadstool patch",18],arch:["Rose arch",36],lanterns:["Amber lanterns",28],snowman:["Snowman",25],teapot:["Sage teapot",18],cup:["Cup of cocoa",9],cake:["Strawberry cake",13],books:["Garden almanacs",16],mail:["Love letters",11],stool:["Oak stool",15],house:["Little cottage",25],birdhouse:["Bluebird house",20],windmill:["Dutch windmill",32],well:["Wishing well",31],frog:["Pond frog",22],bunny:["Snow bunny",23],cat:["Ginger cat",24],bear:["Teddy bear",30],duck:["Duckling",15],crystals:["Amethyst cluster",27],candle:["Beeswax candle",8],clock:["Mantel clock",22],telescope:["Brass telescope",29],globe:["Snow globe",35],pumpkin:["Harvest pumpkin",12],pine:["Decorated fir",30],wreath:["Holly wreath",23],bell:["Golden bell",14],star:["Star on a stand",21],wagon:["Flower cart",32],bridge:["Garden bridge",26],fountain:["Stone fountain",38],seat:["Garden bench",23],mortar:["Mortar and pestle",16],boots:["Rain boots",17],camera:["Film camera",21],pail:["Wooden pail",9],benchSign:["Heart sign",12],nest:["Robin nest",19]};Object.assign(Sn,Da,dm);for(let[n,,,,,,e]of go)Sn[n]=[e,n==="GH_Potting"?38:26];var w2={"Stack of books warm":"Autumn book stack","Pastel stack of books":"Pastel book stack","Photo frame table kitty":"Framed kitten","Photo frame table sunset":"Framed sunset","Honey oak plush bear":"Honey teddy bear","Plush duck yellow":"Yellow duck plush","Chalkboard aframe":"A-frame chalkboard","Cookie bitten":"Half-eaten cookie","Croissant bitten":"Half-eaten croissant","Cup hot":"Hot drink","Glass iced":"Glass of ice","Donut chocolate":"Chocolate doughnut","Donut sugar":"Sugar doughnut","Pink donut":"Pink doughnut","Espresso machine cherry":"Cherry red espresso machine","Pastry case stocked":"Pastry display","Takeaway cup kraft":"Paper takeaway cup","Apple sliced":"Apple slices","Apple whole":"Apple","Baking tray cookies":"Tray of cookies","Banana bunch":"Bunch of bananas","Banana single":"Banana","Bread loaf":"Loaf of bread","Carrot chopped":"Chopped carrot","Carrot whole":"Carrot","Cheese slice":"Slice of cheese","Cheese wedge":"Wedge of cheese","Cookie jar bear":"Bear cookie jar","Cookie jar cat":"Cat cookie jar","Dinnerware stack bowls":"Stack of bowls","Dinnerware stack plates":"Stack of plates","Egg carton closed":"Egg carton","Egg carton open":"Open egg carton","Kitchen timer egg":"Egg timer","Kitchen timer tomato":"Tomato timer","Milk bottle full":"Bottle of milk","Mixing bowls batter":"Bowl of batter","Mixing bowls nested":"Nested mixing bowls","Pancake stack berries":"Berry pancakes","Pancake stack plain":"Pancakes","Pie slice":"Slice of pie","Pie whole":"Pie","Preserve jars jam":"Jam jars","Preserve jars pickles":"Pickle jars","Strawberry halved":"Strawberry halves","Strawberry whole":"Strawberry","Tomato sliced":"Tomato slices","Tomato whole":"Tomato","Board games open":"Open board game","Board games stack":"Stack of board games","Jigsaw puzzle finished":"Finished jigsaw","Jigsaw puzzle started":"Unfinished jigsaw","Knitting basket cool":"Blue yarn basket","Knitting basket warm":"Autumn yarn basket","Magazine belle":"Belle magazine","Magazine gamer":"Gaming magazine","Remote control grey":"Grey remote","Rectangular rug diamond":"Diamond rug","Rectangular rug stripe":"Striped rug","Floral rectangular rug":"Floral rug","Storage cubes baskets":"Cubbies with baskets","Vcr player":"VCR","VHS tapes spread":"Loose VHS tapes","VHS tapes stack":"Stack of VHS tapes","Vase set blush":"Blush vases","Vase set sea":"Sea glass vases","Welcome mat heart":"Heart doormat","Welcome mat hi":"Hello doormat"};function S2(n){let e=n.replace("Bookshelf Small","Small bookshelf").replace("Rug Rectangle","Rectangular rug").replace("Coffee Table Oval","Oval coffee table").replace("Coffee Table Cloud","Cloud coffee table").replace("Armchair Scallop","Scalloped armchair").replace("Lamp Bedside","Bedside lamp").replace("Floor Lamp Arc","Arched floor lamp").replace("Books Stack","Stack of books").replace("Vase Flowers","Flower vase").replace("Clock Mantel","Mantel clock").replace("Table Round","Round table").replace("Table Square","Square table").replace("Plush Bunny","Bunny plush").replace("Book Open","Open book").replace("Chair Cushion","Cushioned chair").replace("Cushions Novelty","Cushion").replace("Computer Retro","Retro computer").replace("Console Retro","Retro console").replace("Fruit Bowl Full","Fruit bowl").replace("Bookcase Tall","Tall bookcase").split(" ");if(e.length>1&&/^(Mint|Cream|Pink|Rose|White|Black|Brown|Blue|Plum|Red|Birch|Floral|Pastel|Lilac|Honey|Wood|Marble|Peach|Sage|Lit|Unlit|Filled|Empty)$/.test(e.at(-1))){let s=e.pop();e.unshift({Wood:"Wooden",Honey:"Honey oak",Filled:"Stocked"}[s]||s)}let t=e.join(" ").toLowerCase().replace(/^cake slice (.*)/,"slice of $1 cake").replace(/^cake whole (.*)/,"$1 cake").replace(/^(muffin|cushion) (.*)/,"$2 $1").replace(/rug (cloud|heart|round|checker|flower)$/,"$1 rug").replace("armchair wingback","wingback armchair").replace("radio retro","retro radio").replace("stool bar","bar stool").replace("dining chair spindle","spindle chair").replace("dining round table","round dining table").replace("lunchbox bento","bento box").replace("end table mushroom","mushroom table").replace("lamp ginger jar","ginger jar lamp").replace("ottoman tufted","tufted ottoman").replace("piano upright","upright piano").replace("sofa loveseat","loveseat").replace("sofa three seat","three-seat sofa").replace("telephone retro","retro phone").replace("tv crt","CRT TV").replace("tv flat","flat-screen TV").replace(/ (on|off)$/," ($1)").replace(/counter stool (.*)/,"bar stool with $1 seat").replace(/\b(tv|crt|vhs)\b/g,s=>s.toUpperCase()),i=t[0].toUpperCase()+t.slice(1);return w2[i]||i}for(let[n,[e,t]]of Object.entries(Da))Sn[n]=[S2(e),t];var ft={wallClock:"wall",berryHoop:"wall",starMobile:"rail",windChime:"rail"};Object.assign(Sn,{wallClock:["Walnut wall clock",22],berryHoop:["Winter berry wreath",18],starMobile:["Moon and stars mobile",20],windChime:["Brass wind chime",16]});var fm=.15,ms=n=>typeof n?.tilt=="number";function oh(n,e,t){if(ft[n]==="wall"||n==="paper"){let i=(n==="paper"?fm:.27)*t,[s,r,o,a,c,l]=e?[26.115,33.885,-3.885,1.885,.05,2.8]:[.068,3.132,-2.732,-.068,.08,2.04],u=c+i,d=l-i,h=[{axis:0,a:[s,u,o+i],b:[s,d,a-i],angle:Math.PI/2},{axis:0,a:[r,u,o+i],b:[r,d,a-i],angle:-Math.PI/2},{axis:2,a:[s+i,u,o],b:[r-i,d,o],angle:0}];for(let[f,g]of e?[[s,r]]:[[s,.74],[2.46,r]])g-f>=2*i&&h.push({axis:2,a:[f+i,u,a],b:[g-i,d,a],angle:Math.PI});return h}return ft[n]!=="rail"?[]:e?[{a:[27,2.58,-2.76],b:[32.87,2.58,-2.76]}]:[.78,2.42].map(i=>({a:[i,2.47,-2.1],b:[i,2.47,-.7]}))}var pm=[...rm,[.06,3.14,1.15,-2.755,-2.495],[.045,.305,1.15,-1.7,-.45],[2.895,3.155,1.15,-1.7,-.45],[.05,3.15,.08,-2.75,-.05],[-1.42,4.62,.02,-3.86,1.56]];function v_(n){if(!Array.isArray(n)||n.length!==3||!n.every(Number.isFinite))return!1;let[e,t,i]=n;return e>15&&t===.05&&rm.some(([s,r,o,a,c])=>o>.05&&e>=s&&e<=r&&i>=a&&i<=c)||t===.02&&(((e-1.6)/2.92)**2+((i+1.15)/2.62)**2>1||e>-.05&&e<3.25&&i>-2.85&&i<.05)?!1:pm.some(([s,r,o,a,c])=>t===o&&e>=s&&e<=r&&i>=a&&i<=c)}var M_=[[],[],[],[],["GH_BackLeft","GH_Left","GH_Low","GH_Potting"]];for(let n of Object.keys(Da)){let e=bt(n)&&n.includes("Table")?1:/Chair|Armchair|Stool|Sofa|Recliner|Beanbag|Pouf|Ottoman/.test(n)?2:bt(n)||/Bookcase|Cabinet|Fireplace|Sideboard|Serving_Cart|Storage_Cubes|Shoe_Rack|Piano|Toy_Chest|End_Table/.test(n)?3:0;M_[e].push(n)}function w_(n){let e=0;for(let r of n.day+"-decor-"+n.decorRoll)e=Math.imul(e,31)+r.charCodeAt(0)>>>0;let t=M_.flatMap((r,o)=>{let a=r.slice();return Array.from({length:[8,2,2,1,1][o]},()=>(e=Math.imul(e,1664525)+1013904223>>>0,a.splice(Math.floor(e/4294967296*a.length),1)[0]))}),i=Math.floor(Date.parse(n.day+"T12:00:00Z")/864e5)+(n.decorRoll||0);t[6]=Object.keys(ft)[i%4],t[7]=["F_Burbler","F_Gawkle","F_Goose","F_Lemon"][i%4];let s=x_(n.day,n.decorRoll);return s&&t.push(s),t}var rt={Monstera:["Monstera","Monstera deliciosa",2],Pothos:["Golden pothos","Epipremnum aureum",0],Plant_HeartVine:["Heartleaf philodendron","Philodendron hederaceum",1],PeaceLily:["Peace lily","Spathiphyllum wallisii",1],ZZPlant:["ZZ plant","Zamioculcas zamiifolia",1],FiddleLeafFig:["Fiddle-leaf fig","Ficus lyrata",2],RubberPlant:["Rubber plant","Ficus elastica",1],SnakePlant:["Snake plant","Dracaena trifasciata",0],SpiderPlant:["Spider plant","Chlorophytum comosum",0],Plant_Bamboo:["Lucky bamboo","Dracaena sanderiana",0],Plant_SpikyHanging:["Mistletoe cactus","Rhipsalis baccifera",1],BirdOfParadise:["Bird of paradise","Strelitzia reginae",2],ArecaPalm:["Areca palm","Chrysalidocarpus lutescens",1],OliveTree:["Olive tree","Olea europaea",2],Aloe:["Aloe vera","Aloe vera",0],Haworthia:["Zebra haworthia","Haworthiopsis attenuata",1],Echeveria:["Mexican snowball","Echeveria elegans",1],JadePlant:["Jade plant","Crassula ovata",0],Plant_Small:["Ghost plant","Graptopetalum paraguayense",0],Calathea:["Round-leaf calathea","Goeppertia orbifolia",2],Pilea:["Chinese money plant","Pilea peperomioides",0],AfricanViolet:["African violet","Streptocarpus ionanthus",1],Orchid:["Moth orchid","Phalaenopsis amabilis",2],ChristmasCactus:["Christmas cactus","Schlumbergera \xD7 buckleyi",1],BarrelCactus:["Golden barrel cactus","Kroenleinia grusonii",1],SaguaroCactus:["Saguaro","Carnegiea gigantea",2],BunnyEarCactus:["Bunny ears cactus","Opuntia microdasys",1],Fern:["Boston fern","Nephrolepis exaltata",0],StringOfPearls:["String of pearls","Curio rowleyanus",2],Ivy:["English ivy","Hedera helix",0],HerbPot_Basil:["Sweet basil","Ocimum basilicum",0],HerbPot_Mint:["Spearmint","Mentha spicata",0],HerbPot_Rosemary:["Rosemary","Salvia rosmarinus",0],AirPlant_Stand:["Sky plant","Tillandsia ionantha",1]};for(let[n,e]of Object.entries(Ot))rt[n]=e.slice(0,3);var gs=["Classic","Mint","Golden fleck","Snow marbled","Blush variegated","Cream margin","Silver stripe","Lime splash"];function ah(n,e){let t=Si[n];return!t||t.includes(e)?e:t[1+(e-1)%(t.length-1)]}var A_=["Common","Uncommon","Rare"],Xs=n=>gs[n.gene]+", "+(n.vigour?"quick rooting":"steady growth"),lh=n=>[14,25,43][rt[n.type][2]]+[0,6,12,23,37,17,14,9][n.gene]+(n.vigour?5:0),mm=(n,e)=>Math.max(1,Math.floor(lh(n)*[.35,.62,.9,1.55][zn(n,e)])),T2=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});function gm(n){let{year:e,month:t,day:i,hour:s,minute:r}=Object.fromEntries(T2.formatToParts(n).map(f=>[f.type,f.value])),o=[e,t,i].join("-"),a=+s+r/60,c=Math.cos((t-1)*Math.PI/6),l=18.6-1.65*c,u=Math.max(0,Math.min(1,a-5.6-.85*c,l-a+.85)),d=fi(o+"weather"+Math.floor(a/4))(),h=c>.75&&d<.055?"Snow":d<.11+.09*c?"Rain":d<.34+.1*c?"Cloudy":d<.41+.1*c?"Mist":"Clear";return{date:o,time:a,light:u,sky:h,label:s+":"+r,season:["Winter","Spring","Summer","Autumn"][Math.floor(+t%12/3)]}}function fi(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Ti={FlaxMix:["Harakeke","Wharariki","fertile"],Formolongi:["EasterLily","Formosa","fertile"],Intermedia:["Equestris","Aphrodite","fertile"],Artemis:["Equestris","Orchid","backcross"],WaxMix:["WaxAgave","Echeveria","cuttings"],AstroMix:["StarCactus","GoatHorn","backcross"],ChristmasCactus:["Thanksgiving","Russelliana","fertile"]};function Na(n,e){if(!Ei(n)||!Ei(e))return null;if(n===e)return!Ti[n]||Ti[n][2]==="fertile"?n:null;for(let[t,[i,s,r]]of Object.entries(Ti))if(n===i&&e===s||e===i&&n===s||r!=="cuttings"&&(n===t&&(e===i||e===s)||e===t&&(n===i||n===s)))return t;return null}var A2=Object.keys(_o).filter(n=>!Ti[n]||n==="ChristmasCactus"),xm=["Winter","Spring","Summer","Autumn"],ch={height:["Short","Medium","Tall"],habit:["Spreading","Balanced","Upright"],length:["Short","Medium","Long"],width:["Narrow","Medium","Broad"],shape:["Pointed","Oval","Rounded"],flower:["Open","Bowl","Cupped"],season:xm},Ba=([n,e])=>n+e;function S_(n){let e=fi("form/"+n.type+"/"+n.seed),t={Harakeke:2,Wharariki:0,StarCactus:0,GoatHorn:2,Equestris:0,Aphrodite:2,Formosa:2,WaxAgave:2,Echeveria:0},i={};for(let r of Object.keys(ch)){let o=r==="height"||r==="habit"?t[n.type]:void 0;i[r]=o!=null?[o/2,o/2]:[+(e()<.5),+(e()<.5)]}let s=xm.indexOf(Ei(n.type));return i.season=[s,s],i}function Fa(n){let e=yo(n);return Object.fromEntries(Object.entries(e).map(([t,i])=>[t,uh[t](i)]))}var _m=n=>n?.dna?.season?xm[uh.season(n.dna.season)]:Ei(n?.type);function ym(n,e=0){let t=Math.floor(Date.parse(n+"T00:00:00Z")/864e5);e&&(n+="."+e);let i=fi("garden-"+n),s=A2.slice();return[0,0,0,1,1,i()<.38||t%3===0?2:1].map((r,o)=>{let a=s.filter(h=>rt[h][2]===r),c=r===2&&!e&&t%3===0&&t>=0,l=a[c?t/3%a.length:Math.floor(i()*a.length)];s.splice(s.indexOf(l),1);let u=i(),d=o===0?0:u<.025?4:u<.08?3:u<.15?2:u<.23?1:u<.29?5:u<.35?6:u<.41?7:0;return{type:l,gene:ah(l,d),vigour:o!==0&&i()<.19,seed:Math.floor(i()*1e6),key:n+"-"+o}})}var Ai={ChristmasCactus:{colour:16730757,peak:"Winter",start:32,end:60},Orchid:{colour:16292054,peak:"Spring",start:38,end:45},AfricanViolet:{colour:12019157,peak:"Spring",start:36,end:39}};function Ei(n){if(["Echeveria","WaxAgave","WaxMix","Artemis","Aphrodite","StarCactus","BishopCap"].includes(n))return"Spring";if(["Thanksgiving","Russelliana"].includes(n))return"Winter";if(["Formosa","Equestris"].includes(n))return"Autumn";if(["FlaxMix","Formolongi"].includes(n)||["orchid","cactus"].includes(Ot[n]?.[4]))return"Summer";if(vr[n])return vr[n][6]||null;if(Ai[n])return Ai[n].peak;let e=Ot[n]?.[4];return!["meadow","bulb","bloom","clover","fan","daisy","heart"].includes(e)&&!["WaxPlant","Kalanchoe","TorchAloe","PurpleHeart","Spiderwort"].includes(n)?null:["Cyclamen","Camellia","Snowdrop","Kalanchoe","Paperwhite","TorchAloe"].includes(n)?"Winter":["Dahlia","ChinaAster","Heather","Aztec","Marigold","Zinnia","Cosmos","Sulphur","BlazingStar","BrownEye"].includes(n)?"Autumn":["bulb","bloom","clover"].includes(e)||["Peony","Anemone","Poppy","California","Buttercup","ForgetMeNot","Flax","Bells","SweetWilliam","Clivia"].includes(n)?"Spring":"Summer"}function T_(n,e,t){if(n==="ChristmasCactus"&&["12-24","12-25","12-26"].includes(e.slice(5)))return!0;let i=Date.parse(e+"T12:00:00Z"),s=["Winter","Spring","Summer","Autumn"][Math.floor((new Date(i).getUTCMonth()+1)%12/3)];return(Math.floor(i/864e5)+Math.floor(fi(n+"bloom")()*12))%12<(t===s?9:5)}function lc(n,e,t){let i=_m(n);if(!i)return null;let s=t.day,r=zn(n,e)===3,o=r&&(t.bloomTest?t.bloomTest==="Open":e-n.born<192*gn||T_(n.type,s,i)),a=0;if(r&&!o&&!t.bloomTest){let c=Date.parse(s+"T12:00:00Z");for(let l=1;l<=12;l++)if(T_(n.type,new Date(c+l*864e5).toISOString().slice(0,10),i)){a=l;break}}return{peak:i,active:o,next:a,mature:r,used:n.pollinated===s}}function cc(n){let e=Ot[n?.type];return n.petals??Ai[n.type]?.colour??(e?.[7]&&n.seed%2===0?e[7].b:e?.[6])}function E_(n,e,t){return[16,8,0].reduce((i,s)=>{let r=n>>s&255,o=e>>s&255;return i|Math.round(r+(o-r)*t)<<s},0)}function yo(n){if(n.dna)return{...S_(n),...n.dna};let e=fi("inherit/"+n.type+"/"+n.seed),t=(Si[n.type]||gs.map((r,o)=>o)).filter(r=>r>n.gene),i=t.length&&e()<.6?t[Math.floor(e()*t.length)]:n.gene,s=cc(n);return{leaf:[n.gene,i],root:n.vigour?[1,1]:[0,+(e()<.55)],pigment:[s,s],...S_(n)}}var uh={leaf:([n,e])=>Math.min(n,e),root:([n,e])=>n*e,pigment:([n,e])=>E_(n,e,.5),height:Ba,habit:Ba,length:Ba,width:Ba,shape:Ba,flower:Ba,season:([n,e])=>Math.floor((n+e+(e-n>2?4:0))/2)%4};function E2(n,e){let t=yo(n),i=yo(e),s={};for(let r of Object.keys(uh)){let o=[],a=Na(n.type,e.type)||n.type;if(!(["length","width","shape"].includes(r)&&["cactus"].includes(Ot[a]?.[4]))&&!(["length","width","shape","flower"].includes(r)&&Ai[a])){for(let c of t[r])for(let l of i[r]){let u=[c,l].sort((d,h)=>d-h);r==="pigment"?o.push({pair:u,prob:.875/4},{pair:u.map(d=>E_(d,16775146,.35)),prob:.125/4}):o.push({pair:u,prob:.25})}s[r]=o}}return s}function bm(n,e){let t=E2(n,e);for(let[i,s]of Object.entries(t)){let r=new Map;for(let{pair:o,prob:a}of s){let c=uh[i](o);r.has(c)||r.set(c,{value:c,prob:0,copies:[]});let l=r.get(c);l.prob+=a;let u=l.copies.find(d=>d.pair.join()===o.join());u?u.prob+=a:l.copies.push({pair:o,prob:a})}t[i]=[...r.values()].sort((o,a)=>a.prob-o.prob)}return t}var C_=["Butter","Rose","Sky","Sage"];function R_(n){let e={value:0},t={value:0},i={value:0},s={value:0},r={value:1},o={value:0},a={value:0},c={uDew:a,uRoom:o,uTime:e,uRain:t,uSnow:i,uMist:s,uDay:r},l=fi("garden sky 6"),u=[];for(let k=0;k<3400;k++)u.push(l()*13-4.9,l(),l()*13-7.9);let d=new ht;d.setAttribute("position",new $e(u,3));let h=new Qr(d,new wn({uniforms:c,transparent:!0,depthWrite:!1,vertexShader:`
			uniform float uRoom,uTime,uSnow;
			varying float alpha;
			void main(){
				float seed=fract(position.x*34.51+position.z*7.43);
				float v=mix(4.1+seed*2.,.42+seed*.52,uSnow);
				float y=mod(position.y*5.-v*uTime,5.);
				vec3 p=vec3(position.x+.105*y+uSnow*.13*sin(2.*y+seed*103.+uTime),y,position.z+.09*y);
				float inside=step(-.13,p.x)*step(p.x,3.33)*step(-2.96,p.z)*step(p.z,.14);
				float roof=2.99-.51*abs(p.x-1.6);
				vec4 mv=modelViewMatrix*vec4(p,1.);
				vec2 dist=abs((modelMatrix*vec4(p,1.)).xz-vec2(30.,-1.));
				float outdoors=max(step(4.21,dist.x),step(3.21,dist.y));
				alpha=mix(1.-inside*step(p.y,roof),outdoors,uRoom)*smoothstep(.12,1.0,-mv.z)*(1.-smoothstep(3.9,5.,y))*(.47+.53*seed);
				gl_Position=projectionMatrix*mv;
				gl_PointSize=clamp((16.+seed*10.)/max(.2,-mv.z),2.,10.);
			}`,fragmentShader:`
			uniform float uSnow,uDay;
			varying float alpha;
			void main(){
				vec2 q=gl_PointCoord-.5;
				float a=1.-smoothstep(.15,.49,length(q));
				gl_FragColor=vec4(vec3(.82,.91,1.),a*alpha*(.66+.34*uDay));
			}`}));h.frustumCulled=!1,h.renderOrder=3,n.add(h);let f=[];for(let k=0;k<u.length;k+=3)for(let w=0;w<2;w++)f.push(u[k],u[k+1]+w*2,u[k+2]);let g=new ht;g.setAttribute("position",new $e(f,3));let x=new Ds(g,new wn({uniforms:c,transparent:!0,depthWrite:!1,vertexShader:`
			uniform float uRoom,uTime;
			varying float alpha;
			void main(){
				float seed=fract(position.x*34.51+position.z*7.43);
				float endTip=step(1.5,position.y);
				float y=mod(fract(position.y)*5.-(3.9+seed*2.6)*uTime,5.);
				float wind=.108+.06*sin(uTime*.73);
				vec3 p=vec3(position.x+wind*y,y,position.z+.05*y);
				float roof=3.15-.51*abs(p.x-1.6);
				float inside=step(-.17,p.x)*step(p.x,3.37)*step(-3.,p.z)*step(p.z,.18);
				float len=.043+.085*seed;
				p+=vec3(wind,1.,.05)*len*endTip;
				vec4 mv=modelViewMatrix*vec4(p,1.);
				vec2 dist=abs((modelMatrix*vec4(p,1.)).xz-vec2(30.,-1.));
				float outdoors=max(step(4.21,dist.x),step(3.21,dist.y));
				alpha=mix(1.-inside*step(y,roof),outdoors,uRoom)*smoothstep(.15,1.45,-mv.z)*(1.-smoothstep(3.7,5.,y))*(.24+.38*seed)*(1.-.92*endTip);
				gl_Position=projectionMatrix*mv;
			}`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(.73,.85,.96,alpha);}"}));x.frustumCulled=!1,x.renderOrder=3,n.add(x);let m=new wn({uniforms:c,side:Dt,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 wp; varying vec3 wn;
		void main(){wp=(modelMatrix*vec4(position,1.)).xyz;wn=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`
		varying vec3 wp;varying vec3 wn;uniform float uRain,uTime,uDay,uDew;
		float hash(vec2 p){return fract(sin(dot(p,vec2(41.61,91.32)))*3378.53);}
		float beads(vec2 uv,float scale,float slide){
			vec2 p=uv*scale;
			p.y+=slide*(.21+.33*hash(vec2(floor(p.x),1.)));
			vec2 id=floor(p),q=fract(p)-.5;
			float r=hash(id);
			q+=vec2(r-.5,hash(id+7.)-.5)*.64;
			q.y*=.7;
			float d=length(q);
			return smoothstep(.06,.98,r)*(.5*(1.-smoothstep(.026,.064,d))+.48*(1.-smoothstep(.01,.045,length(q-vec2(.018,.021)))));
		}
		void main(){
			// Lay the beads out along each pane's own slope: uv.y runs uphill, so
			// sliding beads run downhill on walls and on every roof pane alike.
			// The glass meshes carry averaged corner normals, so take the flat face
			// direction from the surface itself. Gentler slopes slide more slowly;
			// flat glass keeps its beads still.
			vec3 nn=normalize(cross(dFdx(wp),dFdy(wp)));
			if(dot(nn,wn)<0.)nn=-nn;
			vec3 down=vec3(0.,-1.,0.)+nn*nn.y;
			float slope=length(down),flow=0.;
			vec2 uv=wp.xz;
			if(slope>.08){
				down/=slope;
				uv=vec2(dot(wp,normalize(cross(nn,down))),-dot(wp,down));
				flow=.35+.65*slope;
			}
			float rim=pow(1.-abs(dot(normalize(cameraPosition-wp),normalize(wn))),3.);
			vec3 view=normalize(cameraPosition-wp);
			float glint=dot(reflect(-view,normalize(wn)),normalize(vec3(.45,.58,-.9)));
			float sheen=smoothstep(.78,.98,glint)*.09;
			float haze=uDew*(1.-smoothstep(.7,1.6,wp.y+.046*sin(uv.x*19.)))*.23;
			float a=.055+.17*rim+sheen+haze;
			if(uDew>.0)a+=haze*beads(uv,12.,0.);
			if(uRain>.0)a+=.55*beads(uv,6.,uTime*flow)+.29*beads(uv,15.,0.);
			gl_FragColor=vec4(mix(vec3(.42,.63,.86),vec3(.78,.93,1.),uDay),a);
		}`});m.forceSinglePass=!0;let p=new At(new di(4.4,4.6,5,48,1,!0),new wn({uniforms:c,transparent:!0,depthWrite:!1,side:Dt,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float uTime,uDay;
		void main(){float h=sin(2.*p.x+.16*uTime)+sin(2.6*p.z+.23*uTime);
			float a=(1.-smoothstep(-1.2,1.8,p.y+.21*h))*smoothstep(-2.4,-1.9,p.y);
			gl_FragColor=vec4(mix(vec3(.18,.24,.39),vec3(.85,.9,.93),uDay),a*.58);
		}`}));p.position.set(1.6,1.97,-1.4),p.material.forceSinglePass=!0,n.add(p);let v=new ui(new io(.88,1,12).rotateX(-Math.PI/2),new Lt({color:11462138,transparent:!0,opacity:.62,depthWrite:!1}),68),M=[];for(;M.length<v.count;){let k=l()*5.8-2.9,w=l()*5.2-2.6;(k/2.9)**2+(w/2.6)**2<1&&(Math.abs(k)>1.72||w>1.24||w<-1.8)&&M.push([k+1.6,w-1.15,l()])}v.frustumCulled=!1,n.add(v);let _=new Fe;function T(k){t.value=+(k.sky==="Rain"),i.value=+(k.sky==="Snow"),s.value=+(k.sky==="Mist"),a.value=(k.season==="Winter"?1:.45)*Math.max(0,1-Math.abs(k.time-7)/3),r.value=k.light,x.visible=v.visible=!!t.value,h.visible=!!i.value,p.visible=!!s.value}T({sky:"Clear",light:1});function R(k){e.value=k%300,v.visible&&M.forEach(([w,C,A],N)=>{let P=(A+k*1.62)%1,y=P>.7?0:P*.103;v.setMatrixAt(N,_.makeScale(y,1,y).setPosition(w,.026,C))}),v.visible&&(v.instanceMatrix.needsUpdate=!0)}function B(k){o.value=k?1:0;for(let w of[h,x])w.scale.set(k?1.4:1,1,1),w.position.set(k?27.76:0,0,k?-1.23:0);p.position.x=k?30:1.6,p.scale.set(k?1.32:1,1,k?1.35:1)}return{panes:m,update:T,step:R,room:B}}var we=(...n)=>new F(...n),Tn=2*Math.PI,Sm=we(0,1,0),uc=new Wi({vertexColors:!0,side:Dt,flatShading:!0}),bo=new Map;function Tm(){let n=[];function e(a,c,l,u){if(a.index){let d=a.toNonIndexed();a.dispose(),a=d}if(a.deleteAttribute("uv"),a.attributes.normal||a.computeVertexNormals(),u&&a.applyQuaternion(u),a.translate(...c),!a.attributes.color){let d=new Float32Array(a.attributes.position.count*3),h=new _e(l);for(let f=0;f<d.length;f+=3)h.toArray(d,f);a.setAttribute("color",new Wt(d,3))}n.push(a)}let t=(a,c,l,u,d,h,f)=>e(new kn(1,8,5).scale(u,d,h),[a,c,l],f),i=(a,c,l,u,d,h,f,g=0)=>e(new dn(u,d,h).rotateZ(g),[a,c,l],f),s=(a,c,l,u,d=l,h=7)=>{let f=c.clone().sub(a);f.length()<1e-4||e(new di(d,l,f.length(),h),a.clone().lerp(c,.5).toArray(),u,new Mn().setFromUnitVectors(Sm,f.normalize()))},r=(a,c,l,u,d,h,f=!1)=>e(new so(u,d,5,16).rotateX(f?Math.PI/2:0),[a,c,l],h);function o(){let a=e_(n,!1);return n.forEach(c=>c.dispose()),a}return{add:e,ball:t,box:i,tube:s,ring:r,finish:o}}var C2=[0,9690039,14994785,16773584,15772336,16772027,10734013,11852626];function R2(n,e){let{type:t,gene:i,seed:s}=n,[,,,r,o,a]=Ot[t],c=Fa(n),l=A=>(c[A]??1)-1,u=cc(n),d=e===3&&!n.resting,h=fi(t+"-"+s),{add:f,ball:g,tube:x,finish:m}=Tm(),p=4682308,v=C2[i],M=.83+h()*.31,_=h()*Tn,T=(A,N,P)=>we(Math.cos(A)*N,P,Math.sin(A)*N),R=(A,N,P=.016)=>x(A,N,P,p,P*.74,5),B=A=>Math.max(2,Math.floor(A*[.18,.35,.65,1][e]));function k(A,N,P,y,L,I,z=a,O="plain",j=!1){j?(P*=1-.12*l("flower"),L+=P*.34*l("flower")):(P*=1+.21*l("length"),y*=1+.27*l("width"),L+=P*.14*l("habit"));let K=[],ee=[],J=8,se=6,oe=new _e(z).multiplyScalar(.76+.38*h()),he=T(N+Math.PI/2,1,0),W=T(N,1,0),Z=[];for(let me=0;me<=J;me++){let te=me/J,Le=Math.sin(te*Math.PI),mt=y*(O==="clover"?Math.pow(te,.75)*(1-.12*te):O==="strap"?Math.pow(1-te,.35):Math.pow(Le,O==="heart"?.56:.8))*(O==="heart"?1.4-.85*te:1),U=j?1:1+l("shape")*(.54*te-.08),Je=A.clone().addScaledVector(W,te*P);Je.y+=L*te+I*Le;let Ue=[];for(let Ae=0;Ae<=se;Ae++){let ve=Ae/se*2-1,lt=Je.clone().addScaledVector(he,mt*U*ve);lt.y+=Math.abs(ve)*mt*.23,O==="heart"&&lt.addScaledVector(W,-Math.abs(ve)*(1-te)*mt*.7),O==="clover"&&lt.addScaledVector(W,-P*.2*te**4*(1-Math.abs(ve))),Ue.push(lt)}Z.push(Ue)}for(let me=0;me<J;me++)for(let te=0;te<se;te++){let Le=te===0||te===5,mt=te===2||te===3,U=oe.clone();O==="spots"&&h()<.34&&U.lerp(new _e(u),.87),O==="vein"&&((me+te)%3===0||mt)&&U.lerp(new _e(u),.72),O==="stripe"&&(t==="LaceAloe"?h()<.15:!mt&&!Le)&&U.lerp(new _e(u),.8),O==="tip"&&me>=6&&U.lerp(new _e(u),.82),O==="clover"&&me<3&&U.multiplyScalar(.43),!j&&v&&(i===1||i===5&&Le||i===6&&mt||![1,5,6].includes(i)&&h()<.33)&&U.lerp(new _e(v),i===1?.58:.84),U.multiplyScalar((te<3?.82:1)*(.83+me*.035));let Je=Z[me],Ue=Z[me+1];for(let Ae of[Je[te],Ue[te],Je[te+1],Je[te+1],Ue[te],Ue[te+1]])K.push(...Ae.toArray()),ee.push(...U.toArray())}let ie=new ht;ie.setAttribute("position",new $e(K,3)),ie.setAttribute("color",new $e(ee,3)),f(ie,[0,0,0],0)}function w(A,N,P,y,L=.06){for(let I=0;I<P;I++)k(A,_+I*Tn/P,N,N*(P>10?.155:.38),L,.025,y,"plain",!0);g(A.x,A.y+.022,A.z,N*.32,.037,N*.32,16759609)}if(o==="cactus"){let j=function(J,se,oe,he){let W=we(-se.z,0,se.x).normalize().multiplyScalar(oe),Z=J.clone().add(W),ie=J.clone().sub(W),me=J.clone().add(we(0,oe*1.6,0)),te=J.clone().add(se),Le=new _e(he);for(let mt of[Z,ie,te,ie,me,te,me,Z,te])z.push(...mt.toArray()),O.push(...Le.toArray())},K=function(J,se){w(J,se,12,u,.095),w(J.clone().add(we(0,.026,0)),se*.62,8,u,.133),g(J.x,J.y+.12,J.z,.055,.072,.055,16760366)},ee=function(J,se,oe,he,W){let Z=A==="pillar"||A==="cluster"?.36:A==="star"?.59:.76;function ie(te,Le,mt=1){let U=.5-.5*Math.cos(Math.PI*Le),Je=Math.sin(Math.PI*Le)**Z;return J.clone().add(T(te,se*mt*Je,oe*(U-.073))).add(T(W,U*he,0))}let me=ie(0,1);for(let te=0;te<N;te++){let Le=_+te*Tn/N,mt=[],U=A==="star"?.54:N<10?.75:.91;for(let Ae=0;Ae<10;Ae++)for(let ve of[-1,1]){let lt=Le+ve*Math.PI/N,Ee=Ae/10,Ye=(Ae+1)/10,qt=ie(Le,Ee),Ct=ie(Le,Ye),D=ie(lt,Ee,U),S=ie(lt,Ye,U);for(let X of ve>0?[qt,Ct,D,D,Ct,S]:[D,Ct,qt,S,Ct,D])mt.push(...X.toArray())}let Je=new ht;Je.setAttribute("position",new $e(mt,3)),f(Je,[0,0,0],new _e(v&&te%4===1?v:a).multiplyScalar(.85+h()*.24));let Ue=oe>1.4?10:se<.4?5:7;for(let Ae=0;Ae<Ue;Ae++){let ve=.22+.65*Ae/Ue,lt=ie(Le,ve),Ee=t==="GoatHorn"||t==="DevilsTongue",Ye=Math.min(.027,se*.068),qt=t==="Rainbow"&&Ae%4<2?11153755:I||16774093;if(j(lt,T(Le,.034,.018),Ye,qt),I)for(let Ct of[-1,1])j(lt,T(Le+Ct*.61,Ee?.145:.062,(ve-.5)*.096+Ct*(Ee?.155:.053)),Ye*.43,qt)}}return me},[,,A,N,P,y,,L,I]=am[t],z=[],O=[];if(A==="joint")for(let J=0;J<B(8);J++){let se=J*2.4+_,oe=we();for(let he=0;he<e+1;he++){let W=oe.clone().add(T(se,.12+.061*he,.41-.164*he)),Z=W.clone().sub(oe);f(new kn(1,7,6).scale(.145,Z.length()*.63,.056),oe.clone().lerp(W,.5).toArray(),v&&J%3===1?v:a,new Mn().setFromUnitVectors(Sm,Z.normalize())),oe=W}d&&K(oe,.193)}else if(A==="pad"){let J=(se,oe,he,W,Z)=>{f(new kn(1,14,10).scale(P*W,y*.53*W,.158*W).rotateZ(Z),[se,oe,he],v&&Z<0?v:a);for(let ie of[-1,1])for(let me=-2;me<=2;me++)for(let te=-1;te<=1;te++){let Le=we(.16*te,.156*me,ie*.158*Math.sqrt(1-.15*te*te-.092*me*me)).multiplyScalar(W).applyAxisAngle(we(0,0,1),Z).add(we(se,oe,he));j(Le,we(.02,.035,ie*.077),.022,I)}};J(0,.394,0,1,0);for(let se of[-1,1])e===1&&se>0||(J(se*.423,1.04,se*.075,.81,-se*.55),d&&K(we(se*.55,1.38,se*.08),.206))}else{let J=ee(we(),P,y,0,0);if(A==="cluster")for(let se=0;se<B(P<.29?8:5);se++){let oe=_+se*2.4,he=ee(T(oe,P*1.4,0),P*.78,y*(.47+h()*.42),P*.67,oe);d&&se%2===0&&K(he,t==="Peanut"||t==="CrownCactus"?.22:.12)}if(d)if(A==="wreath")for(let se=0;se<9;se++)K(J.clone().add(T(se*Tn/9,.33,-.067)),.094);else if(A==="trumpet")for(let se of[-1,1]){let oe=J.clone().add(we(se*.67,.57,0));x(J.clone().add(we(0,-.27,0)),oe,.041,9874774,.111),K(oe,.424)}else K(J,t==="Rainbow"?.41:A==="cluster"?.155:.281)}if(z.length){let J=new ht;J.setAttribute("position",new $e(z,3)),J.setAttribute("color",new $e(O,3)),f(J,[0,0,0],0)}}else if(o==="orchid"){for(let A=0;A<B(7);A++)k(we(),_+2.4*A,.735,.238,.04+.05*A,.191,a);for(let A of[-1,1]){let N=we();for(let P=1;P<=8;P++){let y=we(A*(.05*P+.087*Math.max(P-4,0)),Math.sin(P*.234)*(A>0?1.62:1.32),-.07*P);if(R(N,y,.022),P>4)if(d){let L=(t==="Equestris"?.115:.157)*(1-.16*l("flower"));for(let I=0;I<5;I++){let z=I*Tn/5;f(new kn(1,8,5).scale(L*.74,L,.04).rotateZ(-z),[y.x+L*.69*Math.sin(z),y.y+L*.69*Math.cos(z),y.z+.04],u)}g(y.x,y.y-.04,y.z+.106,.062,.079,.07,11347289)}else g(...y.toArray(),.055,.069,.055,a);N=y}}}else if(o==="native"){let N=function(P,y,L,I,z,O=a,j=!0){let K=(W,Z,ie)=>P.clone().add(T(y,L*W,z*W+ie)).add(T(y+Math.PI/2,Z*I,0)),ee=K(.52,0,I*.42),J=K(1,0,0),se=[P,K(.35,-1,0),K(.76,-.72,0),J,K(.76,.72,0),K(.35,1,0)],oe=new ht,he=[];for(let W=0;W<6;W++)he.push(...ee.toArray(),...se[W].toArray(),...se[(W+1)%6].toArray());oe.setAttribute("position",new $e(he,3)),f(oe,[0,0,0],j&&v&&h()<.28?v:O)};if(["FlaxMix","Harakeke","Wharariki","TiKouka","Rengarenga"].includes(t)){let P=t==="TiKouka",y=t==="Rengarenga",L=!(P||y),I=t==="Wharariki",z=we(0,P?1.05:0,0);P&&x(we(),z,.104,8475704,.068);let O=B(P?30:y?17:20);for(let j=0;j<O;j++){let K=j/O,ee=_+(L?j%2*Math.PI+Math.floor(j/10)*1.24+h()*.27:j*2.4);k(z,ee,.1+K*(y?.72:.93),P?.043:y?.11:.076,(y?.67:P?.92:1.51)*(1-K)-(P?.65:I?.25:0)*K,I?.51:t==="FlaxMix"?.42:P?.24:.32,a,"strap")}if(d)for(let j=0;j<(y?3:1);j++){let K=_+2.1*j,ee=T(K,y?.48:.23,P?1.98:y?1.25:2);x(z,ee,y?.012:.026,L?9389620:p,.011);for(let J=0;J<6;J++){let se=K+J*2.4,oe=z.clone().lerp(ee,.6+J*.068),he=oe.clone().add(T(se,.34-J*.043,.17));if(R(oe,he),y)w(he,.127,6,u,.034);else for(let W=0;W<5;W++){let Z=he.clone().add(T(se+W*2.4,.085,h()*.075));P?g(Z.x,Z.y,Z.z,.078,.093,.078,u):x(he,Z.clone().add(we(0,.127+.046*l("flower"),0)),.014,u,.04-.014*l("flower"),5)}}}}else if(t==="Horoeka"){x(we(),we(0,1.94,0),.054,8475704,.025);for(let P=0;P<B(15);P++){let y=1.94-P*.084,L=_+P*2.4,I=we(0,y,0),z=P<3?.47-P*.31:-.65;k(I,L,.67,.053,z,.045,a,"strap"),x(I,I.clone().add(T(L,.53,z*.79+.04)),.009,15250777,.005,4)}}else if(t==="Ponga"||t==="Nikau"){let P=t==="Ponga",y=we(0,P?.77:1.38,0);x(we(),y,.147,P?5387811:9996651,.102),P||x(we(0,.89,0),y,.117,8170053,.193);for(let L=0;L<B(9);L++){let I=_+L*2.4,z=P?1.13:.65+L*.041,O=(P?.53:1.13)-L*.083,j=y;for(let K=1;K<=10;K++){let ee=K/10,J=y.clone().add(T(I,z*ee,O*ee+Math.sin(Math.PI*ee)*.31));if(R(j,J,.022-.012*ee),K>1)for(let se of[-1,1]){let oe=Math.sin(ee*2.82);N(J,I+se*1.17,(P?.246:.32)*oe,P?.046:.038,P?-.052:.34*oe,K%3?a:P?9878437:7580495)}j=J}}}else{let P=t==="Kowhai",y=t==="Kakabeak",L=t==="Pohutukawa",I=t==="PurpleHebe",z=we(0,I||y?.13:.46,0);x(we(),z,.08,8475704,.055);for(let O=0;O<B(7);O++){let j=_+O*2.4,K=T(j,.32+.47*h(),(I?.61:y?.91:1.26)+h()*.38);if(x(z,K,.036,8475704,.013,5),P||y){for(let ee=0;ee<3;ee++){let J=j+(ee-1)*1.8,se=z.clone().lerp(K,.5+ee*.24),oe=se.clone().add(T(J,.62,.12-ee*.12));R(se,oe,.01);for(let he=1;he<=6;he++)for(let W of[-1,1])N(se.clone().lerp(oe,he/6),J+W*1.1,y?.17:.119,.043,.03)}if(d)for(let ee=0;ee<4;ee++){let J=j+ee*1.57,se=K.clone().add(T(J,.15,-.083));R(K,se);let oe=se.clone().add(T(J,.063,-.177)),he=oe.clone().add(T(J,y?-.102:.051,-.13));x(se,oe,.029,u,.079,6),x(oe,he,.079,u,y?.005:.047,6),P&&x(he,he.clone().add(we(0,-.06,0)),.009,8538384)}}else{for(let ee=0;ee<7;ee++){let J=z.clone().lerp(K,.28+.12*ee);for(let se of[-1,1])N(J,j+ee*1.55+se*1.57,I?.282:L?.33:.172,I?.134:L?.109:.041,.108);if(t==="Manuka"&&ee%2===0){let se=J.clone().add(T(j+ee,.24,.21));x(J,se,.014,8475704,.005,5);for(let oe=1;oe<=4;oe++)for(let he of[-1,1])N(J.clone().lerp(se,oe/4),j+ee+oe+he*1.4,.145,.036,.067)}if(d&&!L&&!I&&ee%2===0){let se=J.clone().add(T(j+ee,.15,.057));R(J,se),w(se,.116,5,u,.025),g(se.x,se.y+.036,se.z,.03,.022,.03,11219027)}}if(d&&L)for(let ee=0;ee<30;ee++){let J=K.clone().add(T(2.4*ee,.29*Math.sqrt(ee/30),.29-ee*.007));x(K,J,.023,u,.014,4),g(J.x,J.y,J.z,.021,.021,.021,16758081)}if(d&&I)for(let ee=0;ee<16;ee++){let J=K.clone().add(T(j,.018*ee,ee*.024)).add(T(ee*2.4,.06,0));g(J.x,J.y,J.z,.071,.07,.071,u)}}}}}else if(o==="meadow"){let J=function(oe,he,W,Z,ie,me=1){let te=h()*Tn;ie+=l("flower")*.25;let Le=O?.26:t==="Sunflower"?.95:.44+h()*.41,mt=(h()-.5)*1.4;for(let Je=0;Je<me;Je++){let Ue=he*(1-.22*Je);for(let Ae=0;Ae<W;Ae++){let ve=te+Ae*Tn/W+Je*.42,lt=new _e(Z).multiplyScalar(1-.12*Je+.1*h()),Ee=W<8?.56:W<12?.32:.17,Ye=new kn(1,6,4).scale(Ue*.53,he*.097,Ue*Ee);Ye.rotateZ(ie+Je*.29).translate(Ue*.46,Ue*(.42*Math.sin(ie+Je*.29)+.12*Je),0).rotateY(-ve).rotateX(Le).rotateY(mt),f(Ye,oe.toArray(),lt)}}let U=we(0,he*.1,0).applyAxisAngle(we(1,0,0),Le).applyAxisAngle(Sm,mt).add(oe);g(U.x,U.y,U.z,he*.29,A==="cone"?he*.36:he*.21,he*.29,y)},{form:A,n:N,b:P,centre:y}=Ot[t][7],L=u,I=A==="spires",z=A==="lily",O=A==="cluster",j=["rose","ruffle"].includes(A),K=z||t==="Agapanthus",ee=(I?2.2:K?1.65:1.36)*(.92+h()*.22);for(let oe=0;oe<B(9);oe++){let he=_+oe*2.4;k(we(),he,.42+h()*.36,K?.075:I?.11:.184,K?.86:.19+h()*.24,.16,a,K?"strap":"plain")}let se=t==="Sunflower"?1:I?5:O||j||z?3:5;for(let oe=0;oe<(se===1?1:B(se));oe++){let he=_+oe*2.4,W=T(he,oe===0?.03:.4+h()*.24,ee*(oe===0?1:.67+h()*.26)),Z=W.clone().multiplyScalar(I?.53:1);R(we(),W,I?.019:.023);for(let ie of[-1,1])k(Z.clone().multiplyScalar(.47+ie*.17),he+ie*1.36,.37,I?.045:.107,.23,.065);if(!d){e>=2&&g(W.x,W.y,W.z,.075,.11,.075,L);continue}if(I)for(let ie=0;ie<N*2;ie++){let me=ie/(N*2),te=(1-.54*me)*.105,Le=Z.clone().lerp(W,me).add(T(ie*2.4,te*.58,0));g(Le.x,Le.y,Le.z,te,te*1.16,te,ie%4?L:y)}else if(O)for(let ie=0;ie<11;ie++){let me=W.clone().add(T(ie*2.4,.235*Math.sqrt(ie/11),.18*(1-ie/11)));R(W,me,.009),J(me,.102,N,ie%4?L:P,.29)}else if(z)for(let ie=0;ie<6;ie++){let me=ie*Tn/6+_;k(W,me,.38,.117,.083,.12,L,"plain",!0);let te=W.clone().add(T(me,.09,.24));x(W,te,.009,16771476),g(te.x,te.y,te.z,.027,.02,.027,y)}else{let ie={cone:-.31,ray:.08,cup:.49,flared:.63,rose:.32,ruffle:.13}[A];J(W,t==="Sunflower"?.58:j?.37:.319,N,L,ie,j?3:1),t==="Hibiscus"&&x(W,W.clone().add(we(.08,.32,.06)),.023,y)}}}else if(["shield","broad","mound"].includes(o)){let A=o==="shield",N=o==="mound",P=B(A?7:N?16:10);for(let y=0;y<P;y++){let L=y*2.4+_,I=(.45+h()*.65)*(A?t==="ZebraEar"?1.82:1.27:N?.38:.84),z=T(L,.14+h()*(N?.5:.34),I);if(R(we(),z,A?.025:.014),t==="ZebraEar")for(let J=1;J<10;J++)x(z.clone().multiplyScalar(J*.096),z.clone().multiplyScalar(J*.096+.044),.027,u);let O=A?.85:N?.39:.64,j=A?t==="Arrowhead"?.24:.41:N?.16:.207,K=A?"heart":{Watermelon:"stripe",Ripple:"stripe",Aluminium:"spots",Polka:"spots",Nerve:"vein",Peacock:"spots",Evergreen:"stripe",DumbCane:"stripe",BabyRubber:"plain"}[t]||"vein",ee=A?-.14:N?.095:.29;if(k(z,L,O,j,ee,.13,a,K),A){let J=z.clone().add(T(L,O*.5,.14+ee*.5));if(x(z,J,.012,u),x(J,z.clone().add(T(L,O,ee)),.01,u,.002),t==="AngelWings"||t==="VelvetEar"||t==="Glory")for(let se of[-1,1])for(let oe=1;oe<=3;oe++){let he=z.clone().lerp(J,oe*.28);x(he,he.clone().add(T(L+se*1.2,j*.76,.055)),.009,u,.002)}}}}else if(o==="palm"||o==="spike"){let A=o==="palm",N=A?1.32:.04;A&&(x(we(),we(0,N,0),t==="Ponytail"?.19:.08,9724989,.046),t==="Ponytail"&&g(0,.17,0,.26,.26,.26,8741704));for(let P=0;P<B(t==="TiPlant"?15:28);P++){let y=P/28,L=t==="Foxtail"||t==="TiPlant";k(we(0,N,0),_+P*2.4,.61+h()*.43,L?.16:t==="Ponytail"?.018:.05,(t==="Ponytail"?-.95:A?-.47:.09)+y*.98,.31,a,t==="TiPlant"||t==="Dragon"?"stripe":"strap")}if(t==="TorchAloe"&&d){R(we(),we(0,1.65,0),.033);for(let P=0;P<23;P++)g(...T(_+2.4*P,.08,1.19+P*.023).toArray(),.052,.115,.052,u)}}else if(o==="chain"){let A=["Burro","Hearts","WaxPlant"].includes(t);for(let N=0;N<B(6);N++){let P=_+N*2.4,y=we(),L=t==="Burro"?19:9;for(let I=1;I<=L;I++){let z=I/L,O=T(P,A?.84*Math.sin(z*1.8):z*.48,A?.41*Math.sin(z*3.4)-z*z*.58:z*(.62+N*.08));R(y,O,t==="Hearts"?.009:.021),y=O;let j=P+I*2.4;if(t==="Burro"||t==="ElephantBush")g(...O.clone().add(T(j,.084,.02)).toArray(),.088,.075,.082,a);else if(t==="Buttons")for(let K of[0,Math.PI])k(O,j+K,.16,.106,.06,.04,a,"tip");else I%2===1&&k(O,P+(I%4===1?1:-1),t==="Hearts"?.18:.27,.096,.06,.041,a,t==="Hearts"?"heart":"plain")}if(d&&["Kalanchoe","WaxPlant"].includes(t))for(let I=0;I<5;I++)w(y.clone().add(T(1.26*I,.106,.06)),.077,5,u,.02)}}else if(o==="bulb"||o==="bloom"){let A=o==="bulb",N=["Tulip","Crocus"].includes(t),P=["Muscari","Hyacinth"].includes(t);for(let y=0;y<B(13);y++)k(we(),y*2.4+_,A?.32+h()*.35:.49+h()*.22,A?N?.075:.041:.129,A?.4+h()*.39:.08,.145,a,A?"strap":"plain");if(d)for(let y=0;y<(P?3:A?4:6);y++){let L=_+y*2.4,I=T(L,.14+h()*.32,(A?1.03:.6)+h()*.35);if(R(we(),I,.018),P)for(let z=0;z<18;z++)g(...I.clone().add(T(z*2.4,.074-z*.002,-.28+z*.025)).toArray(),.063,.066,.063,u);else if(t==="Snowdrop"){let z=I.clone().add(T(L,.15,-.04));R(I,z),w(z,.088,6,u,-.19)}else if(N)w(I,.145,6,u,.26);else if(t==="Daffodil")w(I,.22,6,u,.045),x(I,I.clone().add(we(0,.14,0)),.05,16096025,.09);else if(t==="Viola"){for(let z=0;z<5;z++)k(I,z*Tn/5,.19,.103,.055,.035,z<2?u:16772786,"plain",!0);g(...I.toArray(),.05,.035,.05,16756257)}else w(I,t==="Violet"?.115:.2,["Primrose","Violet"].includes(t)?5:14,u,.07)}}else if(o==="rosette"){let A=B(t==="BoatLily"?13:26);for(let N=0;N<A;N++){let P=N/A,y=N*2.4+_,L=["Century","BoatLily"].includes(t),I=(1-P)*(.77+h()*.19)+.12;k(T(y,.035,.025),y,I,L?.113:t==="LaceAloe"?.084:.17,(L?.63:t==="RoyalAgave"?.28:.1)+P*.77,.12,a,["RoyalAgave","LaceAloe"].includes(t)?"stripe":"tip")}if(d&&["Echeveria","WaxAgave","WaxMix"].includes(t)){let N=T(_,.49,1.56);R(we(),N,.029);for(let P=0;P<6;P++){let y=N.clone().add(T(P*2.4,.24,-P*.064));R(N,y),w(y,.097,5,u,-.185)}}}else if(o==="trail")for(let A=0;A<B(6);A++){let N=A*2.4+_,P=we();for(let y=1;y<=e+3;y++){let L=y/(e+3),I=T(N+.19*Math.sin(y),L*.84,.58*Math.sin(2.9*L)-L*L*.42);R(P,I,.024),P=I,k(I,N+(y%2?.94:-.94),t==="PurpleHeart"?.55:.33,.113,.09,.08,a,t==="SilverInch"?"stripe":"plain")}d&&t!=="SilverInch"&&w(P,.095,3,u)}else if(o==="spear")for(let A=0;A<B(9);A++){let N=_+A*2.4,P=T(N,h()*.7,.85+h()*.91),y=T(N,.2,0);x(y,P,.075,a,.018);for(let L=1;L<6;L++)x(y.clone().lerp(P,L/7),y.clone().lerp(P,L/7+.03),.081-.008*L,u)}else if(o==="bean")for(let A=0;A<B(6);A++){let N=_+A*2.4,P=T(N,h()*.52,.48+h()*.54);R(we(),P,.029);for(let y=0;y<12;y++){let L=P.clone().multiplyScalar(.4+y*.054),I=L.clone().add(T(y*2.4,.14,.125));x(L,I,.055,a,.073),g(...I.toArray(),.074,.077,.074,v||u)}}else if(o==="clover"){let A=t==="Shamrock"?3:4;for(let N=0;N<B(12);N++){let P=N*2.4+_,y=T(P,h()*.57,.47+h()*.53);R(we(),y,.012);for(let L=0;L<A;L++)k(y,P+L*Tn/A,.29,.16,.07,.024,a,"clover")}if(d)for(let N=0;N<3;N++){let P=T(N*2.4,.33,1.08+h()*.24);R(we(),P),w(P,.114,5,u)}}else if(o==="fan"||o==="daisy"){for(let A=0;A<B(12);A++){let N=t==="Clivia"?_+A*Math.PI+h()*.27:_+A*2.4;k(we(),N,.35+h()*.57,o==="daisy"?.19:t.includes("Lily")?.025:.078,o==="daisy"?.13:.45+h()*.47,.25,a,o==="daisy"?"plain":"strap")}if(d){let A=["Clivia","Paperwhite"].includes(t),N=A?8:t==="Barbados"?3:4;for(let P=0;P<N;P++){let y=P*2.4+_,L=T(y,A?.04:.22,A?1:.79+h()*.48),I=L.clone().add(T(y,A?.23:.15,.17));R(we(),L,.021),R(L,I),w(I,o==="daisy"?.254:t==="Barbados"?.28:A?.124:.17,o==="daisy"?18:6,u,o==="daisy"?.04:.14)}}}else{let A=o==="ear",N=t==="Cyclamen";for(let P=0;P<B(A?7:11);P++){let y=P*2.4+_,L=T(y,.15+h()*.29,(A?.8:N?.23:.39)+h()*(A?.86:.43));R(we(),L,A?.028:.016),k(L,y,A?.96:.56,A?.45:t==="Rattler"?.095:.235,A?-.23:t==="Rattler"?.46:.08,.15,a,o==="vein"?"vein":"heart")}if(o==="heart"&&d)for(let P=0;P<4;P++){let y=P*2.4+_,L=T(y,.32,.91+h()*.29);R(we(),L),N?w(L,.09,5,u,.23):(k(L,y,.195,.16,.29,.04,u,"heart",!0),x(L,L.clone().add(T(y,.24,.19)),.022,16767602))}}let C=M*(1-.16*l("habit"));return m().scale(C,1+.19*l("height"),C)}var vm=new Map,Mm=new WeakMap;function P_(n,e,t=!1){if(Mm.has(n))return Mm.get(n);let i=[],s=n.attributes.position;for(let o=0;o<(n.index?.count||s.count);o+=3){let a=[o,o+1,o+2].map(c=>n.index?n.index.getX(c):c);t&&a.every(c=>n.attributes.uv.getX(c)>=.4374&&n.attributes.uv.getX(c)<=.4845&&n.attributes.uv.getY(c)<.189)||a.every(c=>s.getY(c)<e)&&i.push(...a)}let r=new ht;for(let[o,a]of Object.entries(n.attributes)){let c=[];for(let l of i)for(let u=0;u<a.itemSize;u++)c.push(a.getComponent(l,u));r.setAttribute(o,new $e(c,a.itemSize))}return Mm.set(n,r),r}function P2(n,e,t){let i=[n,e,t].join(":");if(vm.has(i))return vm.get(i);let[s,r,o]=rc[n],{tube:a,finish:c}=Tm(),l=[14,16,8,12][o],u=(g,x,m,p,v)=>a(we(0,t*g,0),we(0,t*x,0),e*m,v,e*p,l),d=[.63,.68,.62,.81][o],h=[.94,.84,1,.86][o];if(u(0,.07,d,d,r),u(.07,.5,d,h,s),u(.5,.9,h,.93,s),o===1)for(let g of[.26,.34,.67,.75]){let x=g<.5?d+(h-d)*(g-.07)/.43:h+(.93-h)*(g-.5)/.4;u(g,g+.039,x+.01,x+.026,r)}if(o===2&&u(.47,.54,1.016,1.016,r),o===3)for(let g=0;g<12;g++){let x=Tn*g/12;a(we(.8*e*Math.cos(x),.08*t,.8*e*Math.sin(x)),we(.92*e*Math.cos(x),.92*t,.92*e*Math.sin(x)),.052*e,s,.052*e,5)}u(.9,.99,.98,1,r),u(.99,1,.85,.85,5518630);let f=c();return vm.set(i,f),f}function L2(n,e,t){n.traverse(i=>{if(!i.isMesh||(/^Ivy(_Young)?_.*_Plant/.test(i.name)&&t>=2&&(i.geometry=P_(i.geometry,t===3?.089:.055,!0)),!i.name.endsWith("_Pot"))||(/^(Pothos|StringOfPearls|SpiderPlant|Plant_SpikyHanging)_/.test(i.name)&&t>=2&&(i.geometry=P_(i.geometry,t===3?.15:.09)),!rc[e.color]))return;i.geometry.boundingBox||i.geometry.computeBoundingBox();let s=i.geometry.boundingBox,r=i.children.find(o=>o.name.includes("_Plant"))?.position.y||s.max.y;i.geometry=P2(e.color,(s.max.x-s.min.x)/2,r),i.material=uc})}var wm=new WeakMap;function I2(n,e){n.traverse(t=>{if(!t.isMesh||!t.name.endsWith("_Plant"))return;let i=t.geometry;if(!wm.has(i)){let{start:s,end:r}=Ai[e],o=i.attributes.uv,a=[];for(let l=0;l<(i.index?.count||o.count);l+=3){let u=[l,l+1,l+2].map(h=>i.index?i.index.getX(h):h),d=u.reduce((h,f)=>h+o.getX(f),0)*64/3;d>=s&&d<r||e==="AfricanViolet"&&(d<31||d>=39)||a.push(...u)}let c=i.clone();c.setIndex(a),wm.set(i,c)}t.geometry=wm.get(i)})}function hh(n,e,t){if(e.resting&&t===3&&Ai[e.type]&&I2(n,e.type),L2(n,e,t),Ai[e.type]&&e.dna&&t){let r=Fa(e);n.traverse(o=>{if(o.isMesh&&o.name.includes("_Plant")){let a=1-.16*(r.habit-1);o.scale.multiply(we(a,1+.19*(r.height-1),a))}})}if(!Ot[e.type]||!t)return!1;let i;if(n.traverse(r=>{r.isMesh&&r.name.includes("_Plant")&&(i=r)}),!i)return!1;let s=[e.type,e.seed,e.gene,t,e.petals,JSON.stringify(e.dna),!!e.resting].join(":");if(!bo.has(s)&&(bo.set(s,R2(e,t)),bo.size>72)){let r=bo.keys().next().value;bo.get(r).dispose(),bo.delete(r)}return i.geometry=bo.get(s),i.material=uc,i.scale.setScalar(i.position.y*[0,.58,.81,1.14][t]*(Ot[e.type][4]==="trail"?1.52:1)),!0}var dh=new Map,k2=new Wi({color:4203555}),D2=[new dn(.018,.118,.007).translate(0,.051,0),new dn(.011,.159,.006).translate(0,.071,0)];function fh(n,e){for(let t=0;t<2;t++)n.children[t].rotation.z=-Math.PI*2*(t?e%1:e/12)}function L_(n){let e=new At(n,uc);for(let[t,i]of D2.entries()){let s=new At(i,k2);s.position.z=.098+t*.008,e.add(s)}return fh(e,10+10/60),e}function dc(n){if(dh.has(n))return n==="wallClock"?L_(dh.get(n)):new At(dh.get(n),uc);let{tube:e,box:t,ball:i,ring:s,finish:r}=Tm(),o=9982008,a=14853223,c=4553287,l=14042171,u=16760374,d=16769706,h=3417908,f=6460845,g=16774372,x=9472134,m=15434134,p=(y,L,I,z,O,j,K=z)=>e(we(y,L,I),we(y,L+O,I),z,j,K,12),v=(y,L,I=.17)=>{for(let z of[-I,I])i(z,y,L,.045,.058,.04,h)},M=(y,L,I,z)=>e(we(...y),we(...L),I,z),_=(y,L,I,z)=>{for(let O=0;O<5;O++)i(y+.092*Math.cos(O*Tn/5),L+.092*Math.sin(O*Tn/5),I,.075,.071,.068,z);i(y,L,I+.05,.066,.066,.06,u)},T=(y,L,I)=>{for(let z of[-1,1])t(y+z*.083,L,I,.22,.36,.07,l,-z*.74)};switch(n){case"wallClock":i(0,0,0,.48,.48,.075,o),i(0,0,.047,.43,.43,.049,d),s(0,0,.063,.43,.017,u);for(let y=0;y<12;y++){let L=y*Tn/12;t(.352*Math.sin(L),.352*Math.cos(L),.1,.022,y%3?.047:.084,.02,h,-L)}i(0,0,.119,.043,.043,.019,u);break;case"berryHoop":s(0,0,0,.36,.074,2643011);for(let y=0;y<24;y++){let L=y*Tn/24,I=.36*Math.sin(L),z=.36*Math.cos(L);if(i(I,z,.04,.089,.085,.046,y%2?4686163:3696964),y%3===0)for(let O=-1;O<=1;O++)i(I+O*.048,z+.029*Math.abs(O),.1,.032,.033,.033,l)}for(let y of[-1,1])i(.106*y,-.333,.117,.124,.076,.046,l),t(.086*y,-.422,.11,.079,.181,.04,l,y*.48);i(0,-.338,.161,.064,.059,.04,u);break;case"starMobile":case"windChime":{let y=n==="starMobile";s(0,-.039,0,.04,.012,u);for(let L of[-1,1])M([0,-.071,0],[L*.375,-.29,0],.009,a);t(0,-.29,0,.82,.035,.036,o);for(let L=-2;L<=2;L++){let I=L*.175,z=-.68+.092*Math.abs(L);if(M([I,-.29,0],[I,z,0],.007,a),y)if(L===0)for(let O=0;O<=14;O++){let j=.85+O*(Tn-1.7)/14,K=.013+.042*Math.sin(O*Math.PI/14);i(.12*Math.cos(j),z-.11+.12*Math.sin(j),0,K,K,K,d)}else for(let O=0;O<5;O++){let j=O*Tn/5;M([I,z-.045,0],[I+.092*Math.sin(j),z-.045+.092*Math.cos(j),0],.046,L%2?u:m)}else p(I,z-.22,0,.031,.32,u),p(I,z-.221,0,.034,.025,o),i(I,z+.108,0,.042,.042,.042,5748647)}break}case"paper":case"paperButter":case"paperRose":case"paperSky":case"paperSage":{let y={paperRose:16754861,paperSky:10213366,paperSage:12312475}[n]||16768630;t(0,.087,0,.215,.17,.013,y),t(0,.165,0,.058,.046,.019,d,-.14);for(let L of[-.009,.009]){for(let I=0;I<3;I++)t(-.02,.117-I*.025,L,.126-I*.015,.006,.004,8869184);for(let I of[-1,1])t(.059+I*.009,.044,L,.017,.033,.005,l,-I*.77)}t(0,.01,0,.212,.019,.065,o);break}case"pinnedButter":case"pinnedRose":case"pinnedSky":case"pinnedSage":{let y={pinnedRose:16754861,pinnedSky:10213366,pinnedSage:12312475}[n]||16768630;t(0,.087,.0065,.215,.17,.013,y),t(0,.165,.009,.058,.046,.019,d,-.14);for(let L=0;L<3;L++)t(-.02,.117-L*.025,.0155,.126-L*.015,.006,.004,8869184);for(let L of[-1,1])t(.059+L*.009,.044,.0155,.017,.033,.005,l,-L*.77);i(0,.152,.022,.011,.011,.008,l);break}case"parcel":for(let[y,L,I,z]of[[-.23,0,.56,l],[.28,.12,.37,c],[.04,.31,.24,f]]){t(y,I/2,L,I,I,I,z),t(y,I/2,L,I+.01,I+.02,.07,u),t(y,I/2,L,.07,I+.02,I+.01,u);for(let O of[-1,1])s(y+O*.07,I+.045,L,.067,.02,u)}break;case"mushrooms":for(let[y,L,I]of[[-.25,0,.39],[.23,-.18,.56],[.16,.31,.26]]){p(y,0,L,.098,I,d,.075),i(y,I,L,.27,.17,.27,l);for(let z=0;z<5;z++)i(y+.16*Math.cos(z*1.26),I+.13,L+.16*Math.sin(z*1.26),.05,.022,.05,g)}break;case"arch":for(let y of[-.5,.5])p(y,0,0,.045,.86,c);for(let y=0;y<13;y++){let L=y*Math.PI/12;i(.5*Math.cos(L),.85+.5*Math.sin(L),0,.104,.11,.102,c),y%2===0&&_(.5*Math.cos(L),.85+.5*Math.sin(L),.084,y%4?m:l)}break;case"lanterns":p(0,0,0,.33,.1,h),p(0,.1,0,.235,.52,u),p(0,.62,0,.35,.24,c,.04),s(0,.9,0,.09,.024,h);for(let y of[-.2,.2])t(y,.35,.15,.028,.53,.03,h);break;case"snowman":i(0,.31,0,.36,.36,.36,g),i(0,.8,0,.25,.25,.25,g),v(.84,.23,.086),e(we(0,.77,.21),we(0,.77,.45),.042,16544545,.002),s(0,.59,0,.21,.064,l,!0),p(0,1,0,.29,.04,h),p(0,1,0,.19,.24,h);break;case"teapot":i(0,.32,0,.4,.31,.35,7186840),p(0,.57,0,.23,.06,u,.14),i(0,.68,0,.068,.06,.068,o),e(we(.24,.18,0),we(.6,.58,0),.115,7186840,.054),s(-.37,.36,0,.2,.048,7186840);break;case"cup":p(0,0,0,.3,.54,l,.36),p(0,.54,0,.31,.01,o),s(.38,.29,0,.16,.048,l);for(let y=-1;y<=1;y++)t(y*.16,.58,y*.09,.11,.1,.12,g,y);break;case"cake":p(0,0,0,.53,.07,f),p(0,.07,0,.44,.4,d),p(0,.2,0,.448,.07,m),p(0,.45,0,.45,.07,g);for(let y=0;y<6;y++)i(.3*Math.sin(y*1.05),.58,.3*Math.cos(y*1.05),.09,.12,.09,l);break;case"books":for(let y=0;y<3;y++){let L=.16*y,I=Math.sin(5*y)*.08,z=[l,f,c][y];t(I,L+.08,0,.85,.12,.56,d),t(I-.42,L+.08,0,.065,.16,.59,z);for(let O of[.015,.145])t(I,L+O,0,.94,.03,.61,z)}break;case"mail":t(0,.32,0,.93,.62,.1,d);for(let y of[-1,1])M([.44*y,.61,.06],[0,.29,.06],.018,a);T(0,.33,.1);break;case"seat":case"stool":for(let y of[-.37,.37])for(let L of[-.18,.18])t(y,.2,L,.08,.4,.08,o);for(let y of[-.2,0,.2])t(0,.44,y,1,.08,.18,a);if(n==="seat"){for(let y of[-.38,.38])t(y,.68,-.21,.07,.56,.07,o);t(0,.86,-.21,1,.2,.07,a)}break;case"house":case"birdhouse":case"windmill":case"well":if(n==="well"){p(0,0,0,.52,.4,x),p(0,.39,0,.4,.02,f);for(let y of[-.35,.35])t(y,.65,0,.07,.6,.07,o)}else t(0,.435,0,.78,.87,.62,n==="house"?u:d),t(0,.24,.32,.22,.48,.03,o);for(let y of[-1,1])t(y*.24,1,0,.65,.09,.86,n==="birdhouse"?f:l,-y*.63);if(n==="birdhouse"&&(i(0,.65,.32,.16,.16,.03,h),M([0,.36,.3],[0,.36,.62],.035,o)),n==="house"){for(let y of[-.25,.25])t(y,.6,.32,.18,.22,.04,f);t(.25,1.18,-.18,.13,.35,.16,o)}if(n==="windmill"){for(let y of[-1,1])t(0,.79,.49,.13,1.36,.084,a,y*.785);i(0,.79,.56,.118,.118,.09,h)}break;case"frog":case"cat":case"duck":case"bunny":case"bear":{let y={frog:8698709,cat:15174964,duck:u,bunny:g,bear:11364420}[n];i(0,.26,0,.36,.29,.32,y),i(0,.58,.04,.33,.3,.29,y);for(let L of[-1,1])n==="bunny"&&(i(.146*L,.98,0,.1,.32,.092,y),i(.146*L,1,.06,.057,.21,.044,m)),(n==="frog"||n==="bear")&&i(.214*L,.81,.076,.14,.14,.12,y),n==="cat"&&p(.211*L,.74,.03,.15,.28,y,0),i(.21*L,.09,.22,.152,.09,.16,y);n==="frog"?v(.835,.195,.21):v(.627,.308,.13),n==="duck"?i(0,.51,.365,.155,.054,.145,16351254):n!=="frog"?(i(0,.5,.326,.139,.106,.07,d),i(0,.54,.397,.044,.033,.027,h)):i(0,.51,.322,.092,.016,.018,h);break}case"crystals":for(let y=0;y<7;y++){let L=y*2.4,I=.28+.17*(y%4),z=.24*Math.cos(L),O=.24*Math.sin(L),j=[10048715,14660850,9988812][y%3];p(z,0,O,.127,I,j),p(z,I,O,.127,.22,13410542,0)}break;case"candle":p(0,0,0,.36,.09,o),p(0,.08,0,.24,.58,d),i(0,.82,0,.078,.177,.078,u);break;case"clock":t(0,.14,0,1,.28,.33,o),i(0,.47,0,.45,.45,.16,o),i(0,.47,.16,.365,.365,.02,d),M([0,.47,.19],[.15,.56,.19],.023,h),M([0,.47,.19],[0,.75,.19],.021,h);break;case"telescope":for(let y of[-1,1])M([y*.42,0,.18],[0,.66,0],.035,o);M([0,0,-.35],[0,.66,0],.04,o),e(we(-.38,.48,0),we(.45,.9,0),.088,u,.148),M([.4,.88,0],[.5,.93,0],.16,h);break;case"globe":p(0,0,0,.34,.15,o),i(0,.54,0,.43,.43,.43,10211810),p(0,.26,.34,.22,.48,c,0),i(0,.24,.306,.26,.07,.1,g);break;case"pumpkin":for(let y=0;y<8;y++)i(.19*Math.cos(y*.786),.31,.19*Math.sin(y*.786),.24,.31,.24,y%2?15895328:16291890);p(0,.53,0,.054,.24,c);break;case"pine":p(0,0,0,.085,.22,o);for(let y=0;y<3;y++)p(0,.17+y*.28,0,.48-y*.092,.57,c,0);for(let y=0;y<11;y++)i((.39-y*.02)*Math.cos(y*2.4),.23+y*.066,(.39-y*.02)*Math.sin(y*2.4),.068,.07,.068,y%2?u:l);i(0,1.28,0,.09,.11,.09,u);break;case"wreath":s(0,.45,0,.35,.12,c);for(let y=0;y<10;y++)i(.35*Math.sin(.63*y),.45+.35*Math.cos(.63*y),.11,.057,.057,.057,l);T(0,.15,.18);break;case"bell":p(0,.08,0,.39,.6,u,.18),s(0,.08,0,.38,.044,a,!0),s(0,.75,0,.115,.04,u),i(0,.08,0,.08,.08,.08,o);break;case"star":case"benchSign":if(p(0,0,0,.27,.07,o),p(0,0,0,.038,.64,a),n==="star")for(let y=0;y<5;y++){let L=y*Tn/5;e(we(0,.69,0),we(.39*Math.sin(L),.69+.39*Math.cos(L),0),.159,u,0)}else t(0,.66,0,.93,.43,.08,a),T(0,.69,.066);break;case"wagon":t(0,.36,0,.88,.25,.49,c);for(let y of[-.32,.32])for(let L of[-.27,.27])s(y,.18,L,.15,.054,o);for(let y of[-.29,0,.29])_(y,.6,0,y?m:g);break;case"bridge":for(let y=-4;y<=4;y++){let L=.24-y*y*.011;t(y*.145,L,0,.14,.085,.59,a,-.145*y);for(let I of[-.26,.26])t(y*.145,L+.2,I,.042,.4,.04,l)}break;case"fountain":case"mortar":p(0,0,0,.26,.33,x,.46),p(0,.335,0,.38,.012,n==="fountain"?f:h),n==="fountain"?(p(0,.32,0,.09,.33,x),p(0,.65,0,.12,.14,x,.27),i(0,.85,0,.075,.12,.075,f)):M([0,.3,0],[.49,.82,0],.076,a);break;case"boots":for(let y of[-.22,.22])p(y,0,0,.17,.69,u),i(y,.133,.18,.18,.132,.3,u),p(y,.684,0,.142,.015,o);break;case"camera":t(0,.33,0,1,.66,.36,h),t(0,.56,0,1.01,.19,.38,x),i(0,.3,.21,.26,.26,.155,f),s(0,.3,.29,.23,.038,h),t(-.31,.71,0,.19,.1,.14,l);break;case"pail":p(0,0,0,.29,.52,a,.38),p(0,.51,0,.32,.02,o),s(0,.44,0,.37,.022,h);break;case"nest":for(let y=0;y<4;y++)s(0,.08+y*.068,0,.29+y*.029,.08,y%2?o:a,!0);for(let y=-1;y<=1;y++)i(.17*y,.3,.12*Math.cos(3*y),.11,.17,.11,9624532);break;default:throw Error(n)}let R=r();R.computeBoundingBox();let B=R.boundingBox,k=B.getCenter(we()),w=B.getSize(we()),C=n.startsWith("pinned"),A=C||n==="wallClock"||n==="berryHoop",N=n==="starMobile"||n==="windChime";R.translate(-k.x,A?-k.y:N?-B.max.y:-B.min.y,A?-B.min.z:-k.z);let P=(C?.227:A?.52:N?.58:.227)/Math.max(w.x,w.y,w.z);return R.scale(P,P,P),dh.set(n,R),n==="wallClock"?L_(R):new At(R,uc)}document.body.className="";document.body.innerHTML=d_;document.title="Garden";var Mh=location.origin==="https://lemons.party"?"https://our-glasshouse.lemonscrap.workers.dev/garden/api/":new URL("./api/",location.href).href,q_="garden.session",wh=()=>{try{return localStorage.getItem(q_)||""}catch{return""}},ng=(n={})=>wh()?{...n,headers:{...n.headers,Authorization:"Bearer "+wh()}}:n;function Fm(){try{localStorage.removeItem(q_)}catch{}location.reload()}var b=n=>document.getElementById(n),Ce=b("modal"),an=matchMedia("(prefers-reduced-motion: reduce)"),It={A:"Sam",B:"Lauren",gift:"the nursery"},ys=()=>et==="A"?"B":"A";var We=null,Po=null,Am=0,et,ig,si={visible:!0},Nt=!1,Ha,Te=Array(18).fill(null),Mr=0,ni=null,Mc,I_=()=>Fg()||si,Y_=n=>n?b("spot"+n):null,kr={postMessage:n=>{Ha?.readyState===1&&Ha.send(JSON.stringify(n))}};function sn(n){b("toast").textContent=n,clearTimeout(Mc),Mc=setTimeout(()=>b("toast").textContent="",3400)}var j_={point:{body:"M29 65 C18 62 12 53 13 43 C13 37 16 34 22 35 L24 36 L13 18 C9 11 12 5 18 4 C23 3 26 7 29 12 L39 28 C42 24 48 24 51 29 C56 26 62 29 63 35 C69 34 73 39 72 46 C72 58 64 66 53 69 L32 69 Z",cuff:"M29 63 Q43 67 58 63 L60 73 Q60 77 56 77 L31 77 Q27 77 27 73 Z",crease:"M22 35 Q27 35 30 42 M40 29 L43 35 M52 30 L54 36 M63 36 L64 41",highlight:"M17 10 Q15 11 17 16 L25 29 M18 43 Q17 48 20 52",face:[42,48],hot:[17,5],angle:-20,shadow:"M15 49 Q20 62 33 64 Q55 69 65 54 Q63 65 53 69 L32 69 Q19 65 15 49 Z"},open:{body:"M29 66 C18 62 13 53 10 46 L5 36 C2 30 5 25 10 25 Q15 24 18 30 L23 37 L20 16 Q19 8 25 7 Q32 6 33 14 L36 29 L38 10 Q39 3 45 4 Q51 5 51 13 L50 29 L55 17 Q58 10 63 13 Q69 15 66 23 L61 37 L67 30 Q72 25 76 30 Q80 34 75 41 L69 53 Q62 67 52 70 L32 70 Z",cuff:"M29 64 Q44 68 57 64 L60 74 Q60 78 55 78 H31 Q27 78 27 74 Z",crease:"M23 37 Q29 39 30 45 M36 29 L37 34 M50 29 L49 34 M61 37 L58 41",highlight:"M25 13 L28 25 M43 10 L42 22 M13 33 L18 42",face:[43,49],hot:[44,8],shadow:"M14 49 Q25 65 42 65 Q59 66 68 53 Q63 68 52 70 H32 Q20 66 14 49 Z"},grab:{body:"M24 63 Q11 56 12 44 Q12 35 19 32 L23 32 L23 25 Q23 17 31 17 Q37 17 39 22 Q44 16 50 20 Q54 21 55 25 Q62 22 66 28 Q69 31 68 36 Q75 38 73 47 Q71 62 55 68 H33 Z",cuff:"M29 62 Q42 66 57 62 L59 73 Q59 77 55 77 H31 Q27 77 27 73 Z",crease:"M24 32 Q32 29 36 35 M39 23 L39 32 M55 26 L54 34 M67 36 L63 40",highlight:"M28 24 Q29 21 33 23 M43 25 Q46 22 49 25 M17 43 Q16 48 19 51",face:[44,48],hot:[32,18],shadow:"M14 48 Q21 61 36 63 Q57 68 69 50 Q67 63 55 68 H33 Q17 63 14 48 Z"},reach:{body:"M16 27 Q22 17 34 20 L43 22 L55 15 Q61 12 65 17 Q68 22 62 26 L56 30 L69 30 Q76 30 77 36 Q77 42 70 43 L61 43 Q67 47 63 52 Q60 57 53 54 Q54 61 47 63 L34 62 Q23 62 16 53 L10 48 L10 32 Z",cuff:"M6 25 L17 27 Q20 40 16 56 L6 57 Q2 57 2 52 V30 Q2 25 6 25 Z",crease:"M55 30 Q50 34 50 39 M61 43 L55 44 M53 54 L48 50",highlight:"M24 27 Q34 23 43 28 M56 20 L61 18",face:[34,42],hot:[73,36],shadow:"M17 50 Q31 59 44 57 Q58 58 63 51 Q60 57 53 54 Q54 61 47 63 L34 62 Q23 62 16 53 Z"},heart:{body:"M29 65 C19 62 13 55 13 47 Q13 39 21 31 L27 25 L19 15 C15 9 18 4 23 4 Q28 3 32 9 L39 17 L49 6 Q54 1 59 5 Q64 9 60 15 L48 31 Q55 26 60 30 Q65 33 64 39 Q70 36 74 41 Q78 45 75 51 Q79 51 78 57 Q76 65 63 69 H33 Z",cuff:"M29 63 Q43 67 58 63 L60 73 Q60 77 56 77 L31 77 Q27 77 27 73 Z",crease:"M27 25 L39 17 M48 31 Q44 37 39 43 M64 39 Q61 43 59 47 M75 51 L72 55",highlight:"M22 9 Q24 7 27 11 M53 8 Q55 6 57 9 M19 43 Q17 48 20 52",face:[43,53],hot:[39,21],shadow:"M24 21 L30 13 L39 17 L27 25 Z M15 50 Q26 63 41 63 Q62 65 76 55 Q73 65 63 69 H33 Q19 64 15 50 Z"},clasp:{body:"M16 27 Q24 18 35 20 L47 24 Q55 20 62 24 Q69 27 68 33 Q77 35 75 42 Q74 49 67 49 Q67 56 60 56 Q58 63 50 62 L35 61 Q23 61 16 53 L10 48 V32 Z",cuff:"M6 25 L17 27 Q20 40 16 56 L6 57 Q2 57 2 52 V30 Q2 25 6 25 Z",crease:"M47 24 Q54 29 55 36 M68 33 Q61 33 58 38 M67 49 L59 47 M60 56 L53 52",highlight:"M24 27 Q34 23 42 27 M58 28 Q62 27 64 30",face:[34,42],hot:[70,39],shadow:"M16 50 Q32 59 48 56 Q63 57 70 47 Q67 56 60 56 Q58 63 50 62 L35 61 Q23 61 16 53 Z"}},tt=(n,e,t)=>Math.max(e,Math.min(t,n)),En=(n,e,t)=>n+(e-n)*t,B2="http://www.w3.org/2000/svg";function _c(n){return[1,3,5].map(e=>parseInt(n.slice(e,e+2),16))}function hc(n,e,t){return"#"+_c(n).map((i,s)=>Math.round(En(i,_c(e)[s],t)).toString(16).padStart(2,"0")).join("")}function N2(n,e,t){let i=_c(n)[0]*.2126+_c(n)[1]*.7152+_c(n)[2]*.0722>115;return{skin:n,cuff:e,cheek:t,outline:hc(n,i?"#39261f":"#e6c8a0",i?.68:.46),shadow:hc(n,"#603b32",.27),shine:hc(n,"#fff3db",.55),cuffEdge:hc(e,"#211b19",.64),cuffShine:hc(e,"#fff3db",.42),ink:i?"#57382e":"#fff0cf"}}function K_(){return`<svg viewBox="0 0 80 80" xmlns="${B2}" aria-hidden="true"><g class="body"><path class="shape" stroke-width="2.4" stroke-linejoin="round"/><path class="shade" opacity=".7"/><path class="crease" fill="none" stroke-width="1.55" stroke-linecap="round" opacity=".52"/><path class="shine" fill="none" stroke-width="2.6" stroke-linecap="round" opacity=".8"/><path class="cuff" stroke-width="2.4" stroke-linejoin="round"/><path class="cuffline" fill="none" stroke-width="1.6" stroke-linecap="round" opacity=".75"/></g><g class="face"><ellipse class="face-shadow" cx="0" cy="4" rx="15" ry="10" fill="#39251e" opacity=".055"/><g class="cheeks"><ellipse cx="-12.5" cy="4" rx="4.2" ry="2.6"/><ellipse cx="12.5" cy="4" rx="4.2" ry="2.6"/></g><g class="eyes"><ellipse class="eyeL" cx="-6.5" cy="-2.5" rx="2.5" ry="3.6"/><ellipse class="eyeR" cx="6.5" cy="-2.5" rx="2.5" ry="3.6"/><path class="eyeLines" stroke-width="2.2" fill="none" stroke-linecap="round"/></g><path class="mouth" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g class="heart-accent" opacity="0"><path d="M0 5 C-13 -3 -10 -12 -4 -11 Q0 -11 0 -7 Q3 -13 8 -10 C16 -5 8 1 0 5Z" fill="#d87a83" stroke="#773c49" stroke-width="1.6" stroke-linejoin="round"/><path d="M-6 -7 Q-4 -10 -2 -7" fill="none" stroke="#ffd5ca" stroke-width="1.6" stroke-linecap="round"/></g></svg>`}function zt(n,e,t){{let i=String(t);n.getAttribute(e)!==i&&n.setAttribute(e,i)}}function Z_(n,e,t){let i=(n.angle||0)*Math.PI/180,s=e[0]-40,r=e[1]-40,o=40+s*Math.cos(i)-r*Math.sin(i),a=40+s*Math.sin(i)+r*Math.cos(i);return[t?80-o:o,a]}function J_(n,e,t,i,s,r,o,a,c,l,u=1,d={angle:0,sx:1,sy:1,pivot:[40,40],heart:0}){let h=j_[e],f=oe=>n.querySelector(oe),g=f(".body"),x=f(".face"),{angle:m,sx:p,sy:v,pivot:[M,_],heart:T}=d,R=`translate(${M} ${_}) rotate(${m}) scale(${p} ${v}) translate(${-M} ${-_})`;zt(g,"transform",`${R} ${s?"translate(80 0) scale(-1 1) ":""}rotate(${h.angle||0} 40 40)`);for(let[oe,he]of[[".shape",h.body],[".shade",h.shadow],[".crease",h.crease],[".shine",h.highlight],[".cuff",h.cuff]])zt(f(oe),"d",he);zt(f(".shape"),"fill",i.skin),zt(f(".shape"),"stroke",i.outline),zt(f(".shade"),"fill",i.shadow),zt(f(".crease"),"stroke",i.outline),zt(f(".crease"),"opacity",e==="heart"?.93:.52),zt(f(".crease"),"stroke-width",e==="heart"?2:1.55),zt(f(".shine"),"stroke",i.shine),zt(f(".cuff"),"fill",i.cuff),zt(f(".cuff"),"stroke",i.cuffEdge),zt(f(".cuffline"),"d",e==="reach"||e==="clasp"?"M7 31 V51":"M32 72 Q44 74 54 71"),zt(f(".cuffline"),"stroke",i.cuffShine);let[B,k]=Z_(h,h.face,s),w=m*Math.PI/180,C=(B-M)*p,A=(k-_)*v,N=M+C*Math.cos(w)-A*Math.sin(w),P=_+C*Math.sin(w)+A*Math.cos(w),y=f(".heart-accent");zt(y,"opacity",e==="heart"?T:0);let L=s?41:39,I=-5,z=(L-M)*p,O=(I-_)*v;zt(y,"transform",`translate(${M+z*Math.cos(w)-O*Math.sin(w)} ${_+z*Math.sin(w)+O*Math.cos(w)}) scale(${.64+T*.17})`),zt(x,"transform",`translate(${N+r} ${P+o}) scale(${u} ${1+(1-u)*.35})`),x.style.display=i.faces?"":"none",zt(f(".cheeks"),"fill",i.cheek),zt(f(".cheeks"),"opacity",t==="blush"?.95:.54),zt(f(".eyes"),"transform",`translate(${a} ${c})`);let j=l||["blush","delight","sleep"].includes(t),K=t==="surprise",ee=t==="focus";for(let oe of[f(".eyeL"),f(".eyeR")])oe.style.display=j?"none":"",zt(oe,"fill",i.ink),zt(oe,"rx",K?3.4:i.eyes==="dot"?2.4:2.5),zt(oe,"ry",K?3.6:i.eyes==="dot"?2.4:ee?2.8:3.6);let J=f(".eyeLines");zt(J,"stroke",i.ink),zt(J,"d",j?t==="delight"?"M-10 -1 Q-6.5 -6 -3 -1 M3 -1 Q6.5 -6 10 -1":"M-10 -3 Q-6.5 1 -3 -3 M3 -3 Q6.5 1 10 -3":ee?"M-10 -7 L-4 -5 M4 -5 L10 -7":"");let se=f(".mouth");zt(se,"stroke",i.ink),zt(se,"d",K?"M-2 6 C-2 2 3 2 3 6 C3 10 -2 10 -2 6 Z":t==="sleep"?"M-2 6 Q0 3 2 6 Q0 9 -2 6":ee?"M-3 6 Q0 5 3 6":t==="delight"?"M-4 4 H4 Q0 12 -4 4 Z":"M-3 5 Q0 9 3 5"),zt(se,"fill",t==="delight"||K?i.ink:"none")}var ph=n=>typeof n=="string"&&/^#[0-9a-f]{6}$/i.test(n);function Dr(n={}){let e=n.hand||{};return{skin:ph(e.skin)?e.skin:ph(n.color)?n.color:"#efc49e",cuff:ph(e.cuff)?e.cuff:"#853e48",cheek:ph(e.cheek)?e.cheek:"#d77f7d",size:Number.isInteger(e.size)&&e.size>=32&&e.size<=96?e.size:48,float:Number.isInteger(e.float)&&e.float>=0&&e.float<=150?e.float:85,eyes:e.eyes==="dot"?"dot":"oval",faces:e.faces!==!1,auto:e.auto!==!1,motion:e.motion!==!1}}function $_(n){return{...N2(n.skin,n.cuff,n.cheek),faces:n.faces,eyes:n.eyes}}function Q_(n,e=!1){return n.innerHTML=K_()+'<span class="hand-name"></span>',{el:n,remote:e,data:null,seen:0,x:0,y:0,lastX:0,lastY:0,fx:0,fy:0,vx:0,vy:0,lastMotion:performance.now(),stretch:0,blinkAt:performance.now()+2200+(e?1e3:0),blinkUntil:0}}var ti=Q_(b("ownCursor")),at=Q_(b("remote"),!0),_n="apart",qs=0,k_=!0,Fh=0,xs=null,_s=null,Ms=!1,ey=0,Um=!1,Em=performance.now(),Sh={wave:1250,highfive:1100,poke:600,heart:1150,squeeze:650},Uh=()=>({list:"garden"});function Uc(n){let e=Uh();return n&&e.list===n.list&&e.view===n.view&&e.type===n.type&&e.sort===n.sort}function Oc(n,e){return document.elementFromPoint(n,e)?.closest("input,textarea,select,[contenteditable=true],iframe")}function ty(){return Po?.active||Ms&&Po||performance.now()<ey?"grab":document.elementFromPoint(We.x,We.y)?.closest(".poster,.grip")?"open":"point"}function Nr(n=performance.now()){_n="apart",qs=0,Fh=n+350,xs=null,_s=null}function Ii(){Um&&(kr?.postMessage({kind:"cursorleave",sender:ig}),Um=!1)}function wc(){if(!We)return;let n=ti.el,e=b("modal").open?b("modal"):document.body;n.parentNode!==e&&e.append(n);let t=!Oc(We.x,We.y);document.documentElement.classList.toggle("custom-pointer",t),t||(n.style.display="none"),(e!==document.body||!t)&&Ii()}function ny(){Ms=!1,We=null,ti.el.style.display="none",document.documentElement.classList.remove("custom-pointer"),Ii(),Nr()}b("modal").addEventListener("close",()=>{document.body.append(ti.el),wc(),Nr()});var F2=new MutationObserver(()=>{b("modal").open&&(Ii(),Nr(),at.el.style.display="none"),wc()});F2.observe(b("modal"),{attributes:!0,attributeFilter:["open"]});var Lo=n=>Array.isArray(n)&&n.length===3&&n.every(e=>Number.isFinite(e)&&Math.abs(e)<100),mi=null,Cm=null,Yt=null,xh=!1;function iy(n,e){if(mi)return mi;if(be?.preview&&be.ghost.visible&&!be.draft)return{world:be.preview,piece:be.id,angle:be.pin?be.face:be.angle,size:be.size,...be.pin?{tilt:be.tilt}:{}};if(Ve){let a=Ve.obj.position;return{world:(Ve.target||a.clone().sub(Ve.start).add(Ve.bottom)).toArray(),carry:a.toArray(),scale:Ve.obj.scale.x,hung:!!pg.get(Ve.obj)?.hung,plant:Ve.id,index:Ve.i}}if(document.elementFromPoint(n,e)!==St)return{};let t=[n,e,Di].join("/");if(Cm?.key===t)return Cm.data;js(n,e);let o={world:(Bn.intersectObjects([Rr,Nn,...qe?[An]:Ys?[Ys]:[]],!0).find(a=>{if(a.object.material.transparent||a.object.name.includes("Glass"))return!1;for(let c=a.object;c;c=c.parent)if(!c.visible)return!1;return!0})?.point||(qe?Bn.ray.intersectPlane(new Xn(ce(0,1,0),-.05),ce()):Bn.ray.intersectBox(W2,ce()))||Bn.ray.at(Ht?1.65:Be.position.distanceTo(wt.target),ce())).toArray()};return Cm={key:t,data:o},o}function Om(n){if(!Lo(n?.world)||!jn(n.world[0]))return null;let e=ce(...n.world);Yt&&Yt.id===n.plant&&e.add(Yt.obj.position).sub(Yt.goal),Be.updateMatrixWorld();let t=Tc(e);return t.z<-1||t.z>1||t.x<0||t.x>innerWidth||t.y<0||t.y>innerHeight?null:[t.x,t.y]}function sy(){return{...iy(We.x,We.y),...Uh()}}function ki(n,e,t=!1){if(!xh||!kr||!Nt||!si.visible||Ce.open||!mi&&!be&&Oc(n,e)){Ii();return}if(!t&&performance.now()-Am<(Ve||be?39:55))return;let i=iy(n,e);if(!i.world){Ii();return}Am=performance.now(),Um=!0,kr.postMessage({kind:"cursor",sender:ig,name:si.name,visible:!0,hand:Dr(si),...i,...Uh(),pose:be?"grab":ty(),down:Ms||!!Ve||!!be,active:Am-ti.lastMotion<7e3})}function Io(){if(!Yt)return;let{obj:n,original:e}=Yt;Wc(n),qc(n,Yt.wasHung),n.position.copy(e),n.scale.setScalar(Yt.scale),n.userData.base.visible=!0,Yt=null,St.removeAttribute("data-remote-carry"),pt()}function U2(n){let e=n.index,t=Number.isInteger(e)&&Te[e],i=on.get(e);if(!t||!i||!t.pos||!jn(Gn(t.pos)[0])||t.id!==n.plant||Ve?.i===e||!Lo(n.carry)){Io();return}let s=ce(...n.carry);if(!Yt||Yt.id!==t.id||Yt.obj!==i){Io();let r=i.position.clone();Yt={obj:i,id:t.id,wasHung:Fr(t.pos[0]),original:r,scale:i.scale.x,goal:s},Qa(i,e),i.userData.base.visible=!1,St.dataset.remoteCarry=String(e)}else Yt.goal=s;qc(i,n.hung===!0),Yt.size=Number.isFinite(n.scale)&&n.scale>0&&n.scale<=1?n.scale:Yt.scale}function O2(n,e){if(!Yt)return;if(!at.data||e-at.seen>1400){Io();return}let{obj:t,goal:i,size:s}=Yt;t.position.distanceToSquared(i)<1e-8&&t.scale.x===s||(t.position.lerp(i,an.matches?1:1-Math.exp(-n/40)),t.scale.setScalar(s),pt())}function z2(n){if(!n.visible||!Uc(n)||!Lo(n.world)||!jn(n.world[0])){yc(n.sender);return}["point","open","grab"].includes(n.pose)||(n.pose="point");let e=at.data;(!e||n.world.some((t,i)=>t!==e.world[i]))&&(at.lastMotion=performance.now()),e?.sender!==n.sender&&Nr(),at.data=n,at.seen=performance.now(),U2(n),mT(n)}function yc(n){n&&at.data?.sender!==n||(Eo(),Io(),at.data=null,at.el.style.display="none",Nr())}function ry(n,e){return!n||!e||!Uc(e)||!Lo(n.world)||!Lo(e.world)?1/0:ce(...n.world).distanceTo(ce(...e.world))*450}function Rm(n,e){let t=Om(n)?.[0],i=Om(e)?.[0];return t===i?et==="A":t<i}function Th(){return We&&at.data&&Uc(at.data)&&(!at.data.card||!!Y_(at.data.card))&&performance.now()-at.seen<1300&&!b("modal").open&&!Oc(We.x,We.y)&&si.visible&&at.data.visible&&Dr(si).auto&&Dr(at.data).auto}function oy(n=72){return Th()&&ry(sy(),at.data)<=n}function H2(n){if(!Object.hasOwn(Sh,n)||!We||Ms||Po||b("modal").open||Oc(We.x,We.y)||!Dr(si).auto)return;if(n==="squeeze"&&_n!=="hold"){sn("Hold hands and press 5 to squeeze.");return}if(["highfive","poke"].includes(n)&&!oy(100)){sn("Move near the other hand and press "+(n==="highfive"?"2":"3")+".");return}let e=performance.now();xs={kind:n,start:e,end:e+Sh[n]},n!=="squeeze"&&(_n="apart",qs=0,Fh=xs.end+250),si.visible&&Nt&&(ki(We.x,We.y,!0),kr?.postMessage({kind:"gesture",gesture:n,...Uh()}))}function G2(n){if(!Object.hasOwn(Sh,n.gesture)||!Th()||!Uc(n)||n.sender!==at.data.sender||Ms||Po||["highfive","poke"].includes(n.gesture)&&!oy(110)||n.gesture==="squeeze"&&_n!=="hold")return;let e=performance.now();_s={kind:n.gesture,start:e,end:e+Sh[n.gesture]},n.gesture!=="squeeze"&&(_n="apart",qs=0,Fh=_s.end+250)}function D_(n,e,t,i,s,r,o,a,c,l,u,d=0,h=null){let f=e.size,g=j_[i],x=f/80,[m,p]=Z_(g,g.hot,r),v=e.motion&&!an.matches,M=v?e.float/100:0,_=n.x-n.lastX,T=n.y-n.lastY;n.lastX=n.x,n.lastY=n.y;let R=tt(-_*.65,-5,5)*M,B=tt(-T*.65,-5,5)*M+Math.sin(l/520+(n.remote?1.7:0))*1.2*M,k=Math.min(u/16.67,2);n.vx=(n.vx+(R-n.fx)*.2*k)*Math.pow(.7,k),n.vy=(n.vy+(B-n.fy)*.2*k)*Math.pow(.7,k),n.fx=tt(n.fx+n.vx*k,-5,5),n.fy=tt(n.fy+n.vy*k,-5,5),v||(n.fx=n.fy=n.vx=n.vy=0),l>n.blinkAt&&(n.blinkUntil=l+110,n.blinkAt=l+2800+(n.remote?900:0)+Math.random()*2200);let w=c?c.x-n.x:0,C=c?c.y-n.y:0,A=c&&Math.hypot(w,C)<125,N=v?tt((A?w:_)*.055,-2.2,2.2):0,P=v?tt((A?C:T)*.055,-1.6,1.6):0;n.el.style.display="block",n.el.style.width=n.el.style.height=f+"px",n.el.style.transform=`translate3d(${o-m*x}px,${a-p*x+(v?d:0)}px,0)`,n.el.dataset.pose=i,n.el.dataset.expression=s;let y=n.el.querySelector(".hand-name");y.textContent!==t&&(y.textContent=t),y.style.left=i==="point"?r?"37%":"63%":["clasp","reach"].includes(i)?r?"75%":"25%":"50%",y.style.top=i==="point"?"92%":"95%",y.style.borderColor=e.cuff;let L=v?tt(Math.hypot(_,T)*.013,0,.22):0;n.stretch=En(n.stretch,L,Math.min(1,u/65));let I=h?h.phase:0,z=Math.sin(Math.PI*I),O=h?Math.sin(I*Math.PI*4)*z:0,j=h?.kind==="wave",K=h?.kind==="heart",ee=v&&j?Math.sin(I*Math.PI*6)*29*z:0,J=v?tt(n.stretch+(h?O*.2:0)+(i==="grab"?-.14:0),-.29,.32):0,se={angle:ee,sx:1-J*.83,sy:1+J,pivot:j?[40,70]:[m,p],heart:K?Math.min(1,I*8,(1-I)*8):0};J_(n.el,i,s,$_(e),r,n.fx,n.fy,N,P,v&&l<n.blinkUntil,v?1+Math.abs(n.vy)*.045+Math.abs(O)*.07:1,se)}function ay(n){requestAnimationFrame(ay);let e=!Yt&&!nn&&(!We||n-ti.lastMotion>1250)&&(!at.data||n-at.lastMotion>1600)&&!_s&&!xs&&!Ms;if(n-Em<(e?98:15))return;let t=Math.min(40,n-Em);Em=n,O2(t,n),Py(t,n);let i=at.data,s=Om(i),r=!!We&&!Oc(We.x,We.y)&&!document.hidden,o=!!s&&Uc(i)&&n-at.seen<1300&&!b("modal").open&&!document.hidden&&(!i.card||!!Y_(i.card));if(r||(ti.el.style.display="none",document.documentElement.classList.remove("custom-pointer")),o||(at.el.style.display="none"),!r&&!o){_n="apart",qs=0;return}if(r&&(ti.x=We.x,ti.y=We.y),o){let[A,N]=s,P=an.matches||Yt||at.el.style.display==="none"||Di!==at.viewStamp?1:Math.min(1,t/45);at.viewStamp=Di,at.x=En(at.x,A,P),at.y=En(at.y,N,P)}xs&&n>xs.end&&(xs=null),_s&&n>_s.end&&(_s=null);let a=Dr(I_()),c=Dr(i||{}),l=r&&o?sy():null,u=ry(l,i),d=Math.min(a.size,c.size)/48,h=r&&o&&Th()&&!Ms&&!Po&&!i.down&&i.pose!=="grab"&&n>Fh&&(!xs||xs.kind==="squeeze")&&(!_s||_s.kind==="squeeze");!h||u>78*d?(_n="apart",qs=0):_n!=="hold"&&(u<=48*d?(qs||(qs=n),n-qs>=400?(_n="hold",k_=Rm(l,i)):_n="reach"):(qs=0,_n=u<=68*d?"reach":"apart"));let f=r?ty():"point",g=i?.pose||"point",x=f==="grab"?"focus":n-ti.lastMotion>7e3?"sleep":"happy",m=g==="grab"?"focus":i?.active===!1?"sleep":"happy",p=!1,v=!1,M=ti.x,_=ti.y,T=at.x,R=at.y,B=0,k=0,w=null,C=null;if(h&&(_n==="reach"||_n==="hold")){let A=_n==="hold"?k_:Rm(l,i);p=!A,v=A,f=g=_n==="hold"?"clasp":"reach",x=m=_n==="hold"?"blush":"delight";let N=(M+T)/2,P=(_+R)/2,y=_n==="hold"?1:.4;M=En(M,N+(A?3:-3)*d,y),_=En(_,P,y),T=En(T,N+(A?-3:3)*d,y),R=En(R,P,y),_n==="hold"&&(B=k=Math.sin(n/350)*.6)}for(let[A,N]of[[xs,!1],[_s,!0]]){if(!A)continue;let P=tt((n-A.start)/(A.end-A.start),0,1),y=Math.sin(P*Math.PI);if(A.kind==="wave"||A.kind==="heart")N?C={kind:A.kind,phase:P}:w={kind:A.kind,phase:P},N?(g=A.kind==="wave"?"open":"heart",m=A.kind==="wave"?"delight":"blush",k=A.kind==="heart"?-3*y:0):(f=A.kind==="wave"?"open":"heart",x=A.kind==="wave"?"delight":"blush",B=A.kind==="heart"?-3*y:0);else if(A.kind==="highfive"&&Th()&&r&&o&&u<115){w=C={kind:A.kind,phase:P},f=g="open",x=m="delight";let L=Rm(l,i),I=(M+T)/2,z=(_+R)/2;M=En(M,I+(L?-12:12)*d,y),T=En(T,I+(L?12:-12)*d,y),_=En(_,z-6,y),R=En(R,z-6,y),B=k=-5*y}else A.kind==="poke"?N?(w={kind:A.kind,phase:P},x="surprise",B=-7*y):(C={kind:A.kind,phase:P},m="surprise",k=-7*y):A.kind==="squeeze"&&_n==="hold"&&(w=C={kind:A.kind,phase:P},x=m="delight",B=k=Math.sin(P*Math.PI*2)*2)}r&&(document.documentElement.classList.add("custom-pointer"),D_(ti,a,I_().name,f,x,p,M,_,o?at:null,n,t,B,w)),o&&D_(at,c,i.name,g,m,v,T,R,r?ti:null,n,t,k,C)}requestAnimationFrame(ay);setInterval(()=>{We&&!document.hidden?ki(We.x,We.y,!0):Ii()},550);document.addEventListener("pointerdown",n=>{n.pointerType==="touch"||n.button!==0||(Ms=!0,ey=performance.now()+160,Nr(),We&&ki(We.x,We.y,!0))},!0);for(let n of["pointerup","pointercancel"])document.addEventListener(n,()=>{Ms=!1,We&&ki(We.x,We.y,!0)});window.addEventListener("blur",()=>{Ms=!1});document.addEventListener("keydown",n=>{if(n.key==="Escape"){Nr();return}if(n.repeat||n.ctrlKey||n.altKey||n.metaKey||n.shiftKey||n.target.closest("input,textarea,select,[contenteditable]:not([contenteditable=false])")||b("modal").open)return;let e={1:"wave",2:"highfive",3:"poke",4:"heart",5:"squeeze"}[n.key];e&&(n.preventDefault(),H2(e))});document.addEventListener("pointermove",n=>{if(et){if(n.pointerType==="touch"){(Ve||be)&&ki(n.clientX,n.clientY);return}We={x:n.clientX,y:n.clientY},ti.lastMotion=performance.now(),wc(),ki(We.x,We.y)}});document.documentElement.addEventListener("pointerleave",ny);window.addEventListener("blur",ny);var ce=(...n)=>new F(...n),vt=new pa,Be=new cn(35,1,.025,65),St=b("view"),V2=new $d().setRequestHeader(ng().headers||{}),mh=new Map,Rr=new xt,Li=new xt,Ci=new xt,Kn=new ec({canvas:St,alpha:!0,antialias:!1,stencil:!0,powerPreference:"high-performance"}),ii=localStorage.getItem("glassQuality")||"Fine";function ly(){b("quality").textContent="Graphics: "+ii,Kn.shadowMap.enabled=ii==="Fine",Kn.shadowMap.needsUpdate=!0,sg()}b("quality").onclick=()=>{ii=ii==="Balanced"?"Fast":ii==="Fast"?"Fine":"Balanced",localStorage.setItem("glassQuality",ii),ly(),Xh()};var wt=new sh(Be,St);wt.minDistance=.43;wt.maxDistance=16;wt.maxPolarAngle=Math.PI*.495;wt.zoomSpeed=1.1;var W2=new un(ce(0,0,-2.8),ce(3.2,2.15,0)),Di=0,Pm=!1,Ys,qa=!0,tn=!1,Cn;var B_=0,$s=0;function pt(){Pm||(Pm=!0,requestAnimationFrame(()=>{Pm=!1,Kn.render(vt,Be);let{calls:n,triangles:e}=Kn.info.render;St.dataset.stats=n+" draws \xB7 "+e+" triangles"}))}wt.addEventListener("change",()=>{Di++,tn&&We&&xg(),pt()});wt.addEventListener("start",()=>{$s++});function sg(){let n=St.clientWidth,e=St.clientHeight;Di++,Be.aspect=n/e,Be.updateProjectionMatrix();let t=ii==="Fine"?42e5:ii==="Fast"?95e4:21e5;Kn.setPixelRatio(Math.min(ii==="Fine"?1.5:1,devicePixelRatio,Math.sqrt(t/Math.max(1,n*e)))),Kn.setSize(n,e,!1),pt()}new ResizeObserver(sg).observe(St);sg();var zm=new ba(16774367,13348012,1.95);vt.add(Rr,Li,Ci,zm);var Yn=new pr(16768942,2.15);Yn.position.set(3,7,5);vt.add(Yn);Yn.position.set(5,8,2);Yn.target.position.set(1.6,0,-1.4);vt.add(Yn.target);Kn.shadowMap.enabled=ii==="Fine";Kn.shadowMap.type=ed;Kn.shadowMap.autoUpdate=!1;Yn.castShadow=!0;Object.assign(Yn.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.2,far:18});Yn.shadow.camera.updateProjectionMatrix();Yn.shadow.mapSize.set(1024,1024);Yn.shadow.normalBias=.012;Yn.shadow.bias=-3e-4;var Ya=new fr(16757087,3,4);Ya.position.set(1.6,1.99,-1.45);vt.add(Ya);function Jt(n,e,t,i,s,r=vt){let o=new At(n,e);return o.position.set(t,i,s),r.add(o),o}var Bi=n=>new Bs({color:n,flatShading:!0});function rg(n,e,t,i){let s=Jt(new di(n,n+.04,e,48),Bi(i),1.6,t,-1.15);return s.scale.z=.9,s.receiveShadow=!0,s}rg(3.03,.2,-.19,5649206);rg(3.02,.045,-.079,14061890);var X2=rg(3.02,.09,-.025,14938367);function ko(n,e,t,i){let s=new ui(n,e,t.length);return t.forEach(([r,o,a,c],l)=>s.setMatrixAt(l,new Fe().makeScale(c,c,c).setPosition(r,o,a))),i===vt&&(s.castShadow=s.receiveShadow=!0),i.add(s),s}var q2=[[-.52,0,-2.51,.87],[.3,0,-3.23,.57],[2.6,0,-3.35,.79],[3.72,0,-2.5,1.1],[4.05,0,-1.75,.62],[-.95,0,-1.12,.56]];for(let n=0;n<3;n++){let e=q2.map(([t,i,s,r])=>[t,r*(.47+n*.34),s,r*(1-n*.14)]);ko(new no(.5,1.02,8),Bi(n===1?2908759:2314315),e,vt),ko(new no(.46,.91,8),Bi(14872063),e.map(([t,i,s,r])=>[t,i+.105*r,s,r]),vt)}var og=new xt;Ci.add(og);for(let n of[.01,-2.78]){let e=[],t=n>0?og:Ci,i=[];for(let s=0;s<=48;s++){let r=s/48,o=3.2*r,a=2.025-.18*Math.abs(Math.sin(r*Math.PI*3));i.push(ce(o,a,n)),s%2&&e.push([o,a-.023,n,.03])}Jt(new Dl(new _a(i),48,.007,4),Bi(4337703),0,0,0,t),ko(new kn(1,8,5),new Lt({color:16773035}),e,t),ko(new kn(1,8,5),new Lt({color:16758347,transparent:!0,opacity:.23,depthWrite:!1,blending:oo}),e.map(([s,r,o])=>[s,r,o,.064]),t)}function $a(n){return mh.has(n)||mh.set(n,V2.loadAsync(Mh+n+({"F_StrawberryKing.glb":"?v=2","F_SamLauren.glb":"?v=3"}[n]||"")).then(e=>e.scene).catch(e=>{throw mh.delete(n),e})),mh.get(n)}function Br(n){Di++,Kn.shadowMap.needsUpdate=!0,qa=n,og.visible=n,Ys?.traverse(e=>{e.name.startsWith("Roof")&&(e.visible=n)}),b("roof").textContent=qa?"Lift roof":"Replace roof",pt()}var Hm=new Map;function Y2(n){let e=n.geometry,t=e.attributes.position,i=new Map,s=ce(),r=ce(),o=ce();for(let u=0;u<e.index.count;u+=3){let d=[e.index.getX(u),e.index.getX(u+1),e.index.getX(u+2)];s.fromBufferAttribute(t,d[0]),r.fromBufferAttribute(t,d[1]),o.fromBufferAttribute(t,d[2]),s.add(r).add(o).multiplyScalar(.8).floor();let h=s.x+32*s.y+1024*s.z;i.has(h)||i.set(h,[]),i.get(h).push(...d)}let a=[];for(let u of i.values()){let d=new ht;d.attributes=e.attributes,d.setIndex(u),d.boundingBox=new un;for(let h of u)d.boundingBox.expandByPoint(s.fromBufferAttribute(t,h));d.boundingSphere=d.boundingBox.getBoundingSphere(new Ln),a.push(new At(d,n.material))}let c=new yi,l=new Fe;n.raycast=function(u,d){c.copy(u.ray).applyMatrix4(l.copy(this.matrixWorld).invert());for(let h of a){if(!c.intersectsBox(h.geometry.boundingBox))continue;h.matrixWorld.copy(this.matrixWorld);let f=d.length;h.raycast(u,d);for(let g=f;g<d.length;g++)d[g].object=this}}}function j2(n){let e=n.children.find(c=>c.name.startsWith("Greenhouse_Body")),t=n.children.find(c=>c.name.startsWith("Potting_Table"));if(!e||!t)throw Error("Unexpected greenhouse export");t.removeFromParent(),t.position.set(0,.14457132,0);let i=new xt;i.add(t),Hm.set("GH_Potting",i);let s=e.geometry,r=s.attributes.position,o=[],a=go.slice(0,5).map(()=>[]);for(let c=0;c<s.index.count;c+=3){let l=[0,1,2].map(d=>s.index.getX(c+d)),u=a.findIndex((d,h)=>{let[,f,g,x,m,p]=go[h];return l.some(v=>r.getY(v)>.081)&&l.every(v=>r.getY(v)>=.0799&&r.getY(v)<=p+.0801&&Math.abs(r.getX(v)-f)<=x+1e-4&&Math.abs(r.getZ(v)-g)<=m+1e-4)});(u<0?o:a[u]).push(...l)}a.forEach((c,l)=>{let[u,d,h]=go[l];if(!c.length)throw Error("Missing workbench "+u);let f=new ht;for(let[g,x]of Object.entries(s.attributes)){let m=[];for(let p of c)for(let v=0;v<x.itemSize;v++)m.push(x.getComponent(p,v));f.setAttribute(g,new $e(m,x.itemSize))}f.translate(-d,-.08,-h),Hm.set(u,new At(f,e.material))}),s.setIndex(o),Y2(e)}function ag(n){let e=Hm.get(n);if(!e)throw Error("Greenhouse not ready");return e.clone()}async function cy(){if(Ys)return;let n=await $a("House151.glb");if(!Ys){Ys=n,n.traverse(e=>{if(!e.isMesh)return;if(e.name.includes("Glass"))e.material=No.panes,e.renderOrder=5;else{let i=e.material.map;i&&(i.magFilter=en,i.minFilter=hs),e.castShadow=e.receiveShadow=!0,e.material=new Wi({map:i,side:Dt})}});for(let e of[.78,2.42]){let t=Jt(new dn(.025,.024,1.54),Bi(8934199),e,2.47,-1.4,n);t.name="Roof_HangingRail"}j2(n),vt.add(n),Br(qa),pt()}}function zc(n,e,t=!0,i=Be.fov){let s=Be.fov,r=++$s,o=wt.target.clone(),a=Be.position.clone(),c=n.clone().add(e),l=performance.now();function u(){if(r!==$s)return;let d=an.matches||!t?1:Math.min(1,(performance.now()-l)/570),h=d*d*(3-2*d);i!==s&&(Be.fov=En(i,s,h),Be.updateProjectionMatrix()),Be.position.lerpVectors(a,c,h),wt.target.lerpVectors(o,n,h),wt.update(),pt(),d<1&&requestAnimationFrame(u)}u()}var Qs=!1,Ht=!1,bn=0,Zn=-.21,rn=1,Ki=null,bs=-1,Sc=-1,vo=null,on=new Map,Ve=null,Gm=0,Tc=n=>{let e=n.clone().project(Be);return{x:(e.x+1)*innerWidth/2,y:(1-e.y)*innerHeight/2,z:e.z}},Ah=(()=>{let n=document.createElement("canvas");n.width=2048,n.height=512;let e=n.getContext("2d"),t=new eo(n);t.wrapS=ss,t.colorSpace=Qt;let i=new di(15,15,23.56,64,1,!1),{normal:s,uv:r}=i.attributes;for(let l=0;l<s.count;l++)s.getY(l)!==0&&r.setXY(l,.5,s.getY(l)>0?1:0);let o=Jt(i,new Lt({side:Dn,map:t,fog:!1,depthWrite:!1}),1.6,1.48,-1.36);o.renderOrder=-10;let a="";function c(l){let u=[l.season,l.sky,Math.round(l.light*10)].join();if(a===u)return;a=u;let d=fi("hills"),h=l.season==="Winter",f=l.light,g=(m,p)=>new _e(m).lerp(new _e(p),f).getStyle(),x=e.createLinearGradient(0,50,0,280);if(x.addColorStop(0,g("#09112e",l.sky==="Clear"?"#4c93ac":"#7e9eae")),x.addColorStop(1,g("#48527b",l.sky==="Rain"?"#abc2c5":"#ffdaa0")),e.fillStyle=x,e.fillRect(0,0,2048,512),l.sky==="Clear"){e.fillStyle="#fff4bf";for(let m=0;m<580;m++){let p=d()*2048,v=d()*230;f<.5&&e.fillRect(p,v,d()*1.5,1)}e.beginPath(),e.arc(1100,194,20,0,Math.PI*2),e.fill()}for(let m=0;m<16;m++){let p=m*128+50,v=194+d()*32,M=92+d()*44;if(e.fillStyle=g("#273256","#93b3bb"),e.beginPath(),e.moveTo(p-M,273),e.lineTo(p,v),e.lineTo(p+M,273),e.fill(),e.fillStyle=g("#38436a","#b0c6c6"),e.beginPath(),e.moveTo(p,v),e.lineTo(p-13,274),e.lineTo(p+M,274),e.fill(),h){let _=13+d()*10,T=M*_/(273-v);e.fillStyle=g("#65779b","#f4eee1"),e.beginPath(),e.moveTo(p,v),e.lineTo(p-T,v+_),e.lineTo(p-6,v+_*.61),e.lineTo(p+3,v+_*.95),e.lineTo(p+T*.48,v+_*.58),e.lineTo(p+T,v+_),e.fill()}}for(let m=0;m<3;m++){let p=254+m*20,v=M=>p+Math.sin(M*Math.PI/128+m*3)*14+Math.cos(M*Math.PI/256+m)*10;e.fillStyle=g(["#313e63","#263358","#142b3e"][m],["#a1b2ad","#77999b","#4d7974"][m]),e.beginPath(),e.moveTo(0,512);for(let M=0;M<=2048;M+=8)e.lineTo(M,v(M));e.lineTo(2048,512),e.fill();for(let M=0;M<2048;M+=4+d()*10){let _=v(M)+6,T=8+d()*(m+1)*12;for(let R=0;R<3;R++){let B=_-T+R*T*.22,k=B+T*.5,w=(.12+R*.036)*T;e.beginPath(),e.moveTo(M,B),e.lineTo(M-w,k),e.lineTo(M+w,k),e.fill(),h&&m===2&&(e.save(),e.fillStyle=g("#567186","#deebe1"),e.beginPath(),e.moveTo(M,B),e.lineTo(M-w*.71,k-T*.14),e.lineTo(M,k-T*.25),e.lineTo(M+w*.66,k-T*.16),e.fill(),e.restore())}}}for(let m=0;m<28;m++){let p=12+d()*2021,v=285+d()*40,M=9+d()*10;e.fillStyle=g("#243150","#99644c"),e.fillRect(p,v,M,9),e.fillStyle=g("#495476",h?"#fff2da":"#82463b"),e.beginPath(),e.moveTo(p-3,v+1),e.lineTo(p+4,v-6),e.lineTo(p+M-2,v-6),e.lineTo(p+M+3,v+1),e.fill(),e.fillStyle=g("#ffd881","#fbc887");for(let _=2;_<M-2;_+=5)e.fillRect(p+_,v+3,2,3)}t.needsUpdate=!0}return{dome:o,update:c}})(),An=new xt,Pr=new xt;An.add(Pr);var uy=ce(30.28,1.55,.34),Zi=uy.clone(),Eh=null;function lg(n){return Iy(n)&&n.pos?.[0]>15&&n.angle===Math.PI}function Ac(){Pr.visible=qe&&Ht;for(let n of Nn.children)lg(n.userData.item)&&(n.visible=Pr.visible&&n.userData.item.id!==nn?.id);Ah.dome.visible=qe||Ht,Ah.dome.position.y=qe&&!Ht?-3.25:1.48,b("roof").hidden=qe,b("roof").textContent=qa?"Lift roof":"Replace roof",b("roof").disabled=jt,b("recenter").hidden=jt;for(let[n,e]of[["inside",!qe],["suite",qe],["eyeView",Ht],["home",!Ht&&!Qs]])b(n).classList.toggle("active",e),b(n).setAttribute("aria-pressed",String(e))}async function K2(n){let e=await Hc("C_Shopfront_Window");e.traverse(a=>{a.isMesh&&a.name.includes("Glass")&&(a.material=No.panes)});for(let a of[27,29,31,33]){let c=e.clone();c.rotation.y=Math.PI,c.position.set(a,.05,2),Pr.add(c)}let t=[];function i(a,c,l,u,d,h,f=0){t.push(new Fe().makeRotationX(f).scale(ce(u,d,h)).setPosition(a,c,l))}let s=Math.atan2(.96,3),r=Math.hypot(.96,3);for(let a=26;a<=34;a++){a%2===0&&i(a,1.46,1.91,.072,2.78,.072);for(let c of[-1,1])i(a,3.34,-1+1.5*c,.064,.086,r,c*s)}for(let a of[-1,1]){i(30,3.34,-1+1.5*a,8.05,.053,.053);let c=Jt(new vi(8,r),No.panes,30,3.36,-1+1.5*a,Pr);c.rotation.x=-Math.PI/2+a*s}i(30,3.82,-1,8.12,.125,.115),i(30,2.86,1.95,8.13,.12,.12);for(let a of[26,34])i(a,3.34,-1,.072,.96,.072);let o=new ui(new dn,n,t.length);t.forEach((a,c)=>o.setMatrixAt(c,a)),Pr.add(o)}vt.add(An);var qe=!1,Lm=null,Im=0,ws=n=>n>15;function jn(n){return ws(n)===qe}async function Hc(n){let t=await $a(n+".glb");return t.userData.prepared||(t.userData.prepared=!0,t.traverse(i=>{if(!i.isMesh)return;if(n.startsWith("F_")){let r=i.material;i.material=new Wi({map:r.map,vertexColors:!!i.geometry.attributes.color,side:Dt,alphaTest:r.alphaTest,color:r.color}),r.map&&(r.map.magFilter=en,r.map.minFilter=en,r.map.generateMipmaps=!1,r.map.needsUpdate=!0),i.castShadow=i.receiveShadow=!0;return}if(!i.material.transparent&&!i.material.userData.kit){let r=new Wi({side:Dt,map:i.material.map,alphaTest:i.material.alphaTest,color:15985631});r.userData.kit=!0,i.material=r}let s=i.material.map;s&&(s.magFilter=en,s.minFilter=hs),i.castShadow=!i.material.transparent,i.receiveShadow=!0})),t.clone()}var Z2=Bi(2644560),dy=Bi(13492187);async function J2(){let n=[];for(let o=27;o<34;o+=2){for(let a=-3;a<2;a+=2)n.push(["L_Floor_Parquet_Honey",o,0,a]);n.push(["C_Shopfront_Window",o,.05,-4])}for(let o=-3;o<2;o+=2)for(let a of[-1,1])n.push([o===-1?"L_Wall_Plain_SageWainscot":"L_Wall_Window_SageWainscot",30-4*a,.05,o,a*Math.PI/2]);for(let o of[27.45,29.98,32.53])n.push(["C_Lamp_Pendant_Brass",o,2.11,-2.64]);await Promise.all(n.map(async([o,a,c,l,u=0])=>{let d=await Hc(o);d.position.set(a,c,l),d.rotation.y=u,o==="C_Lamp_Pendant_Brass"&&d.traverse(h=>{h.userData.overhead=!0,h.visible=!jt}),d.traverse(h=>{h.isMesh&&h.name.includes("Glass")&&(h.material=No.panes)}),An.add(d)}));let e=Bi(8802618),t=[],i=[],s=fi("winter trees");for(let o=0;o<16;o++){let a=23.6+o*.84+.47*s(),c=-7.3-2*s(),l=.32+.47*s();for(let u=0;u<3;u++){let d=l*(.88-u*.15);t.push(new Fe().makeScale(d,1.72*l,d).setPosition(a,l*(.98+u*.78),c));let h=u===2?.73:.52+.32*s();i.push(new Fe().makeScale(h*d,1.68*h*l,h*d).setPosition(a,l*(1.91-.84*h+u*.78),c))}}for(let[o,a]of[[t,Z2],[i,dy]]){let c=new no(1,1,9);if(o===i){let u=c.attributes.position;for(let d=0;d<u.count;d++)if(u.getY(d)<0){let h=Math.sin(5*Math.atan2(u.getX(d),u.getZ(d)));u.setXYZ(d,u.getX(d)*(1+.095*h),-.5-.1*h,u.getZ(d)*(1+.095*h))}c.computeVertexNormals()}let l=new ui(c,a,o.length);o.forEach((u,d)=>l.setMatrixAt(d,u)),An.add(l)}let r=new Map;An.updateMatrixWorld(!0),An.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material.transparent)return;let a=o.geometry.uuid+o.material.uuid;r.has(a)||r.set(a,[]),r.get(a).push(o)});for(let o of r.values()){if(o.length<2)continue;let a=new ui(o[0].geometry,o[0].material,o.length);o.forEach((c,l)=>{a.setMatrixAt(l,c.matrixWorld),c.removeFromParent()}),a.castShadow=a.receiveShadow=!0,An.add(a),o[0].userData.overhead&&(a.userData.overhead=!0,a.visible=!jt)}for(let o of[26,28,30,32,34])(o===26||o===34)&&Jt(new dn(.085,.09,6.1),e,o,2.86,-1,An),Jt(new dn(.07,2.78,.07),e,o,1.46,-3.9,An);for(let o of[-3.94,-2.64])Jt(new dn(8.13,.12,.12),e,30,2.86,o,An);Jt(new dn(8.1,.18,6.1),e,30,-.09,-1,An),Jt(new dn(6.24,.045,.045),e,30,2.58,-2.76,An),await K2(e);for(let o of An.children)o.position.y>2.5&&(o.userData.overhead=!0,o.visible=!jt);Kn.shadowMap.needsUpdate=!0,pt()}function Oh(n){tn&&Bo(null,Ri),Io(),yc(),qe=n,An.visible=n,n&&!Lm&&(Lm=J2().catch(e=>{console.error(e),sn("The sunroom didn\u2019t load. Try refreshing."),Lm=null})),Be.far=n?27:20,Be.updateProjectionMatrix(),wt.maxDistance=n?17:14,Ah.dome.position.x=n?30:1.6,No.room(n),Yn.target.position.x=n?30:1.6,Ya.position.x=n?30:1.6,Ya.position.y=n?2.8:1.99,Ac(),Di++,Ii(),Nr(),ft[be?.key]&&Rg(),ke&&(yg(),qh(),Rh())}function zh(n=!1){if(jt&&Ji(!1),ft[be?.key]==="wall"&&(n=!1),Et(),Uo(!n),Oh(!0),n){zc(ce(30,.74,-1.15),ce(.12,4.7,8.35).multiplyScalar(Math.min(1.65,Math.max(1,1.42/Be.aspect))),!1);return}Eh?{yaw:bn,pitch:Zn,zoom:rn}=Eh:(bn=.83,Zn=-.365,rn=1),Ss()}function Hh(n,e){n===qe&&e===Ht&&!Qs||(!e&&ft[be?.key]==="wall"&&Ni(),n?zh(!e):e?Gc():hy())}b("suite").onclick=()=>Hh(!0,Ht||Qs);b("inside").onclick=()=>Hh(!1,Ht||Qs);b("eyeView").onclick=()=>Hh(qe,!0);b("home").onclick=()=>Hh(qe,!1);b("recenter").onclick=()=>{let n=!Ht&&!Qs;qe?(Eh=null,Zi.copy(uy),zh(n)):n?hy():Gc()};function Ss(){Di++;let n=ce(Math.sin(bn),0,-Math.cos(bn));qe?(Eh={yaw:bn,pitch:Zn,zoom:rn},Be.position.copy(Zi).addScaledVector(n,-.59)):Be.position.copy(ce(1.6,1.53,-1.36).addScaledVector(n,-.87)),Be.lookAt(Be.position.clone().add(n).add(ce(0,Math.tan(Zn),0))),Be.fov=tt(65/rn,32,88),Be.updateProjectionMatrix(),Be.updateMatrixWorld(),tn&&We&&xg(),be&&We&&ft[be.key]&&er(We.x,We.y),We&&Nt&&!Ve&&ki(We.x,We.y),pt()}function Uo(n){if(Qs=!1,yy(),$s++,Ht===n){!n&&Be.fov!==35&&(Be.fov=35,Be.updateProjectionMatrix());return}Ht=n,Ac(),n?(wt.disconnect(),wt.enabled=!1,St.style.touchAction="none"):(wt.connect(St),wt.enabled=!0),Be.fov=n?65:35,Be.updateProjectionMatrix()}function hy(n=!0){ft[be?.key]==="wall"&&Ni(),jt&&Ji(!1),Et(),Uo(!1),Oh(!1),Br(!0),zc(ce(1.6,.77,-1.12),ce(3.15,3.15,7.68).multiplyScalar(Math.max(1,1.32/Be.aspect)),!1)}function Gc(){jt&&Ji(!1),Et(),Uo(!0),Oh(!1),Br(!0),bn=0,Zn=-.21,rn=1,Ss()}function fy(n){if(!Te[n]?.pos)return;let[e,t,i]=Gn(Te[n].pos),s=jn(e),r=Be.fov;Ht&&s&&wt.target.copy(Be.position).addScaledVector(Be.getWorldDirection(ce()),1),Et(),Uo(!1),jn(e)||Oh(ws(e)),Qs=!0,Ac(),qe||Br(!1);let o=e>(qe?30:1.6)?-1:1,a=t<.2?ce(o*.82,1.08,0):i<-2?ce(0,.27,.96):ce(o*.94,.29,-.04),c=on.get(n)?.userData.bounds,l=ce(e,t+(t<.2?.32:.16),i);if(c&&s){let u=c.getSize(ce());c.getCenter(l);let d=Math.max(u.x,u.z),h=Math.max(u.y+.24*d,d/Be.aspect),f=tt(h/(1.56*Math.tan(Math.PI*Be.fov/360))+.24*d,.72,2.1),g=qe?f:Math.min(1.12,f);Be.fov=tt(2*Math.atan(Math.tan(Math.PI*35/360)*f/g)*180/Math.PI,35,70),Be.updateProjectionMatrix(),a.setLength(g)}else a.multiplyScalar(Math.min(1.18,Math.max(1,.86/Be.aspect)));zc(l,a,s,r)}var Bn=new Gl,N_=new pe;function js(n,e){let t=St.getBoundingClientRect();N_.set((n-t.left)/t.width*2-1,1-(e-t.top)/t.height*2),Bn.setFromCamera(N_,Be)}function py(n,e){return js(n,e),Bn.intersectObjects([...Rr.children,...Nn.children],!0).find(t=>t.object.userData.slot!=null||t.object.userData.item)?.object.userData.slot}var _h=new Lt({color:16767858,transparent:!0,opacity:.62,side:Dt,depthWrite:!1}),my=[],gy=[],Fr=n=>n===8||n===9||n===21,Vm=(n,e)=>n===21?[n,e,.5]:[n,.5,e],Gh=ce(0,1,0);function Wm(n,e,t,i,s){let r=Jt(e,t,0,0,0,n);return r.position.lerpVectors(i,s,.5),r.scale.y=i.distanceTo(s),r.quaternion.setFromUnitVectors(Gh,s.clone().sub(i).normalize()),r}function Gn(n){return typeof n[0]=="string"?ka(n,ke.objects):ka(n)}function cg(n,e,t){return lm(n,e,t,ke.objects)}oc.forEach(([n,e,t,i,s],r)=>{if(r>=10&&r<=20||r>=22&&r<=25||sc(r))return;if(Fr(r)){let d=ce(...Gn(Vm(r,0))),h=ce(...Gn(Vm(r,1)));gy.push({i:r,a:d,end:h}),Wm(Li,new di(.016,.016,1,8),_h,d,h);for(let f of[d,h])Jt(new kn(.032,10,6),_h,f.x,f.y,f.z,Li);return}let[o,a,c,l]=[n-.105,e+.105,-i-.105,-t+.105],u=Jt(new vi(a-o,l-c),_h,(o+a)/2,s+.002,(c+l)/2,Li);u.rotation.x=-Math.PI/2,u.userData.area=r,my.push(u)});var wr=Jt(new io(.115,.142,32),new Lt({color:16777215,side:Dt}),0,0,0,Li);wr.rotation.x=-Math.PI/2;Li.visible=!1;function Vc(n,e){js(n,e);let t=15,i=null;for(let{i:f,a:g,end:x}of gy){if(!jn(g.x)||Fo||Ir==="floor")continue;let m=ce();Bn.ray.distanceSqToSegment(g,x,ce(),m);let p=Tc(m),v=Math.hypot(p.x-n,p.y-e);p.z>=-1&&p.z<=1&&v<t&&(t=v,i=Vm(f,tt(g.distanceTo(m)/g.distanceTo(x),0,1)))}if(i)return i;let s=Xy(my)[0];if(!s)return null;let r=s.object.userData.table;if(r){let[f,g]=nc(r,s.point.toArray()),[,x,m,,p]=bt(r.key),v=Math.max(1,p?Math.hypot(f/x,g/m)/.82:Math.max(Math.abs(f/x),Math.abs(g/m))/.88);return[r.id,f/v,g/v]}let o=s.object.userData.area,{x:a,z:c}=Wy()||s.point,[l,u,d,h]=oc[o];return[o,tt((a-l)/(u-l),0,1),tt((-c-d)/(h-d),0,1)]}function Do(n){if(n===Sc)return;Sc=n,vo&&(vt.remove(vo),vo.traverse(t=>{t.isMesh&&t.material.dispose()}),vo=null),b("hoverTag").hidden=!0,St.dataset.hover=n,pt();let e=on.get(n);!e||!Te[n]||(vo=new xt,e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(!(!t.isMesh||t.parent?.name==="Moisture"))for(let i=-1;i<8;i++){let s=i===-1,r=i*Math.PI/4,o=new Lt({map:t.material.map,alphaTest:.28,side:Dt,depthWrite:!1,depthTest:!1,colorWrite:!s,stencilWrite:!0,stencilRef:1,stencilFunc:s?yl:np,stencilZPass:s?tp:Is});o.onBeforeCompile=c=>{c.uniforms.shift={value:new pe(s?0:6*Math.cos(r)/innerWidth,s?0:6*Math.sin(r)/innerHeight)},c.vertexShader=`uniform vec2 shift;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
gl_Position.xy+=shift*gl_Position.w;`),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=vec3(1.,.8,.24);
#include <opaque_fragment>`)};let a=new At(t.geometry,o);a.matrixAutoUpdate=!1,a.matrix.copy(t.matrixWorld),a.renderOrder=s?50:51,vo.add(a)}}),vt.add(vo))}function Xm(n){let e=on.get(n);if(!e)return null;let t=e.userData.bounds;return Tc(t.getCenter(ce()))}function $2(){let n=b("plantCard"),e=Xm(bs);if(!e||n.hidden)return;let t=n.offsetWidth,i=n.offsetHeight;n.style.left=tt(e.x+(e.x+t+66<innerWidth?58:-t-58),9,innerWidth-t-9)+"px",n.style.top=tt(e.y-i*.48,9,innerHeight-i-14)+"px"}function Et(){bs=-1,b("plantCard").cancelTurn?.(),b("plantCard").cancelTurn=null,b("plantCard").hidden=!0,Do(-1),b("settings").hidden=!0}function Q2(n,e){if(Ce.open||Ki||Ve||tn||be||bs>=0||!Nt)return;let t=Ny(n,e);b("hoverTag").hidden=!0;let i=t||jt?-1:py(n,e)??-1;i!=null&&i>=0&&i!==Sc&&!Lr.has(on.get(i))&&Qa(on.get(i),i,!1,!0),Do(i);let s=b("hoverTag");(t||i>=0&&Te[i])&&(s.textContent=t?t.key==="paper"?"Note from "+It[t.writer]:Sn[t.key][0]:Te[i].name||rt[Te[i].type][0],s.hidden=!1,s.style.left=tt(n+23,6,innerWidth-s.offsetWidth-6)+"px",s.style.top=Math.max(8,e-44)+"px")}function Qi(n){clearTimeout(Mc),b("toast").textContent="",Et(),tn=Li.visible=n,Ir="auto",nl(),Sy(),b("tip").dataset.state="",n&&oT().catch(()=>sn("Preview unavailable")),b("shopLabel").textContent=n?"Cancel":"Nursery",b("tip").hidden=!n,b("tip").textContent=n?"Choose a spot":"",n||(ni=null,Pi=null),pt()}var Lr=new Map;function Wc(n){let e=Lr.get(n);if(e&&(e.dispose(),Lr.delete(n),on.get(Sc)===n)){let t=Sc;Do(-1),Do(t)}}function Qa(n,e,t=!1,i=!1){if(!n||an.matches)return;let s=Lr.get(n);if(!s){let a=["Cactus","Crassula","Aloe"].includes(_o[Te[e]?.type]);s=b_(n,a),Lr.set(n,s)}s.kick(i?.19:t?1.6:.65,i?-.24:t?-2.1:1.2,i?.08:.45);let r=performance.now();function o(a){if(Lr.get(n)!==s)return;let c=tt((a-r)/1e3,0,.1);r=a,!an.matches&&!document.hidden&&n.parent&&(s.step(c)||Ve?.obj===n||Yt?.obj===n)?requestAnimationFrame(o):Wc(n),pt()}s.running||(s.running=!0,requestAnimationFrame(o))}function qm(n,e){let t=on.get(n);if(!t||Ce.open)return;Qa(t,n,!0);let i=document.createElement("span");i.className="plantResult",i.textContent=e,document.body.append(i);let s=t.userData.bounds.getCenter(ce()),r=performance.now();function o(a){let c=(a-r)/1150;if(c>=1||on.get(n)!==t||Ce.open||Ve?.obj===t){i.remove();return}let l=Tc(s);i.hidden=l.z>1||l.z<-1||l.x<0||l.x>innerWidth||l.y<0||l.y>innerHeight;let u=l.x>innerWidth*.65?-1:1,d=Math.abs(Tc(s.clone().addScaledVector(ce(1,0,0).applyQuaternion(Be.quaternion),t.userData.fit.dim.x*t.scale.x*.5)).x-l.x);i.style.left=tt(l.x+u*(d+i.offsetWidth*.5+12),75,innerWidth-75)+"px",i.style.top=Math.max(16,l.y-14-(an.matches?0:16*c))+"px",i.style.opacity=tt((1-c)*4,0,1),requestAnimationFrame(o)}requestAnimationFrame(o)}function eT(n,e,t){let i=b("tip");if(i.dataset.state=n?e?"ready":"blocked":"",!n){i.textContent="Choose a spot";return}if(!e){i.textContent="Too close to another plant";return}let[s]=n,r=Ve?"Release to ":"Click to ",o=t?.scale.x,a=t?.userData.fit.normal;i.textContent=o<a-.005?"Fits at "+Math.round(100*o/a)+"%":Fr(s)?r+"hang":""}function tT(n,e){if(Yt?.id===Te[n]?.id){sn(It[ys()]+" is moving this plant.");return}let t=on.get(n);if(!t)return;let i=t.userData.bounds;Ve={active:!0,i:n,sourceArea:Te[n].pos[0],id:Te[n].id,obj:t,start:t.position.clone(),bottom:ce(...Gn(Te[n].pos)),scale:t.scale.x,length:Be.position.distanceTo(i.getCenter(ce()))},clearTimeout(Mc),b("toast").textContent="",Qa(t,n),Ve.saved=[],t.traverse(s=>{s.isMesh&&(Ve.saved.push([s,s.material]),s.material=s.material.clone(),s.material.depthTest=!1,s.material.depthWrite=!1,s.material.transparent=!0,s.material.opacity=.94,s.renderOrder=80)}),Po=Ve,Li.visible=!0,Ir="auto",nl(),t.userData.base.visible=!1,b("tip").textContent="Choose a spot",b("tip").hidden=!1,ug(e.clientX,e.clientY),ki(e.clientX,e.clientY,!0)}function Vh(n,e){let t=b("bag").getBoundingClientRect();return n>=t.left-10&&n<=t.right+10&&e>=t.top-12&&e<=t.bottom+10}function ug(n,e){let t=Vh(n,e),i=Vc(n,e),s=Bo(t?null:i,Ve.obj);if(b("bag").classList.toggle("hot",t),Ve.target=s?ce(...Gn(i)):null,!s){qc(Ve.obj,!1),t&&js(n,b("belt").getBoundingClientRect().top-32);let r=Bn.ray.at(Ve.length,ce()).add(ce(0,t?0:-.07,0));Ve.obj.scale.setScalar(Ve.scale),Ve.obj.position.copy(Ve.start).add(r).sub(Ve.bottom)}t&&(b("tip").textContent="Release to store",b("tip").dataset.state="ready"),pt()}function xy(n,e,t=!1){if(!Ve)return;let{i,id:s,obj:r,start:o}=Ve,a=Vc(n,e),c=Vh(n,e);for(let[l,u]of Ve.saved)l.material.dispose(),l.material=u,l.renderOrder=0;Wc(r),qc(r,Fr(Ve.sourceArea)),r.position.copy(o),r.scale.setScalar(Ve.scale),r.userData.base.visible=!0,Sy(),t||(c?gt("store",{i,id:s}):a&&cg(a,Te,i)&&gt("move",{i,id:s,pos:a})),Ve=Po=null,Di++,We?ki(We.x,We.y,!0):Ii(),b("bag").classList.remove("hot"),wr.visible=Li.visible=!1,nl(),b("tip").hidden=!0,pt()}function Xc(){mi&&b("plantCard").cancelTurn?.(),hn=null,be?.held&&Ni(),Ve&&xy(0,0,!0),Ki=Cn=null,wt.enabled=!Ht&&!jt}b("options").onclick=()=>{b("settings").hidden=!b("settings").hidden};b("roof").onclick=()=>Br(!qa);b("lights").onclick=()=>{Ci.visible=!Ci.visible,Ya.visible=Ci.visible,Xh(),b("lights").textContent=Ci.visible?"Lights off":"Lights on",pt()};b("help").onclick=()=>Rn("help","Controls",`
	<dl class="keys">
		<dt>Look around</dt><dd>Drag, or use the arrow keys or <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>, to turn. On a trackpad, swipe with two fingers to turn and pinch to zoom. With a mouse, scroll to zoom, or press + and \u2212. In the sunroom, right-drag or hold <kbd>Shift</kbd> with the arrow keys to move around. Select Overview to see the whole room.</dd>
		<dt>Hanging decorations</dt><dd>Hang clocks and wreaths on walls or glass in either room. Right-drag to turn or press Q / E. Mobiles and chimes use the gold rails.</dd>
		<dt>Change rooms</dt><dd>Pick Glasshouse or Sunroom to change rooms and keep the same view.</dd>
		<dt>Plants</dt><dd>Click a plant and drag the Turn handle to rotate it. Drag a plant to Inventory to move it between rooms.</dd>
		<dt>Furniture</dt><dd>Open Arrange and choose Tables to move a table or bench. Choose Decor to lock it again. Storing a table packs everything on it.</dd>
		<dt>Placement</dt><dd>Drag Turn for free rotation. <kbd>R</kbd> turns decor one step. While you hold a piece, + and \u2212 resize it instead of zooming. <kbd>F</kbd> switches surfaces. Hold <kbd>Shift</kbd> to reach the floor under a table. <kbd>Esc</kbd> cancels.</dd>
		<dt>Undo moves</dt><dd>Use Undo and Redo in Arrange, or Ctrl+Z and Ctrl+Shift+Z. On Mac, use Command. You can undo your own moves.</dd>
		<dt>Favourites</dt><dd>Star a plant to protect it from sale. You can each remove your own star.</dd>
		<dt>Hands</dt><dd>Bring your hands together to hold hands.<br>1 Wave, 2 High five, 3 Poke, 4 Heart, 5 Squeeze</dd>
	</dl>`);addEventListener("keydown",n=>{n.key==="Escape"&&!Ce.open&&(jt&&!be&&!tn&&!Ve?Ji(!1):(Xc(),Qi(!1)))});addEventListener("blur",Xc);St.addEventListener("contextmenu",n=>{Ht&&n.preventDefault()});var Ec=0,Oa,Ym;function _y(){let n=performance.now();rn+=(1-Math.exp(-(n-Ym)/47))*(Oa-rn),Ym=n,(Math.abs(Oa-rn)<.002||an.matches)&&(rn=Oa),Ss(),Ec=rn===Oa?0:requestAnimationFrame(_y)}function yy(){cancelAnimationFrame(Ec),Ec=0}function dg(n){Oa=tt((Ec?Oa:rn)*n,.74,2),Ec||(Ym=performance.now()-12,_y())}var nT=m_();St.addEventListener("wheel",n=>{let e=nT(n);if(Et(),e==="swipe"){if(n.preventDefault(),n.stopImmediatePropagation(),!Nt||Cn||Ve||hn)return;$s++;let i=-n.deltaX,s=-n.deltaY;if(Ht)bn-=i*.004/rn,Zn=tt(Zn+s*.003/rn,-1.14,.84),Ss();else{let r=2*Math.PI/St.clientHeight;hg(-i*r,-s*r)}fg();return}if(!Ht)return;n.preventDefault();let t=n.deltaY*(n.deltaMode===1?16:n.deltaMode===2?St.clientHeight:1);dg(Math.exp(e==="pinch"?-tt(t,-25,25)*.01:-t*.001))},{passive:!1,capture:!0});if(!navigator.maxTouchPoints){let n=1;St.addEventListener("gesturestart",e=>{e.preventDefault(),n=1}),St.addEventListener("gesturechange",e=>{e.preventDefault(),Et();let t=e.scale/n;n=e.scale,Ht?dg(t):My(1/t)})}var jm={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down"},Cc=new Set,Mo=new mr,Ch=0,Km=0,Rc=!1,fc=0,pc=1,gh=n=>[...Cc].some(e=>jm[e]===n);function iT(n){return Ce.open||n.ctrlKey||n.metaKey||n.altKey||Cn||Ve||hn||n.target.closest?.("input,textarea,select,[contenteditable]:not([contenteditable=false])")}function hg(n,e,t=1){let i=Be.position.clone().sub(wt.target);Mo.setFromVector3(i),Mo.theta+=n,Mo.phi=tt(Mo.phi+e,.05,wt.maxPolarAngle),Mo.radius=tt(Mo.radius*t,wt.minDistance,wt.maxDistance),Be.position.copy(wt.target).add(i.setFromSpherical(Mo)),wt.update()}function fg(){be?.last&&er(...be.last)}function by(n,e,t){if(!Ht)hg(n*1.1*t,-e*.75*t);else if(qe&&Rc){let i=Math.cos(bn),s=Math.sin(bn),r=1.3*t;Zi.x=tt(Zi.x+r*(e*s+n*i),27.6,32.4),Zi.z=tt(Zi.z+r*(n*s-e*i),-2.36,.36),Ss()}else bn+=n*1.2*t/rn,Zn=tt(Zn+e*.8*t/rn,-1.14,.84),Ss();fg()}function vy(n){let e=Math.min(.05,(n-Km)/1e3),t=gh("right")-gh("left"),i=gh("up")-gh("down");if(Km=n,Ce.open||!t&&!i){Ch=0;return}by(t,i,e),Ch=requestAnimationFrame(vy)}function My(n){let e=$s;if(pc=tt((fc?pc:Be.position.distanceTo(wt.target))*n,wt.minDistance,wt.maxDistance),fc)return;let t=performance.now(),i=s=>{if(e!==$s||Ht){fc=0;return}let r=Be.position.distanceTo(wt.target),o=an.matches?pc:r+(1-Math.exp(-(s-t)/47))*(pc-r);t=s,hg(0,0,o/r),fg(),fc=Math.abs(pc-o)<.002?0:requestAnimationFrame(i)};fc=requestAnimationFrame(i)}addEventListener("keydown",n=>{if(n.key==="Shift"&&(Rc=!0),iT(n))return;if(jm[n.code]){if(n.preventDefault(),Rc=n.shiftKey,Ch||($s++,Et(),Km=performance.now(),Ch=requestAnimationFrame(vy)),!Cc.has(n.code)){let t=jm[n.code];by((t==="right")-(t==="left"),(t==="up")-(t==="down"),.07)}Cc.add(n.code);return}let e=["+","="].includes(n.key)?1:["-","_"].includes(n.key)?-1:0;!e||be||(n.preventDefault(),Et(),Ht?dg(Math.exp(e*.16)):My(Math.exp(-e*.16)))});addEventListener("keyup",n=>{n.key==="Shift"&&(Rc=!1),Cc.delete(n.code)});addEventListener("blur",()=>{Cc.clear(),Rc=!1});St.addEventListener("pointerdown",n=>{if(!n.isPrimary||!Nt)return;if(Fo=n.shiftKey,n.button===0&&!tn){let t=be||Ny(n.clientX,n.clientY);if(t){Et(),hn={item:t,x:n.clientX,y:n.clientY,id:n.pointerId},St.setPointerCapture(n.pointerId),n.stopImmediatePropagation();return}}$s++,Et();let e=tn||jt||n.button!==0?null:py(n.clientX,n.clientY);Cn={x:n.clientX,y:n.clientY,i:e,id:n.pointerId},(e!=null||Ht)&&(n.stopImmediatePropagation(),St.setPointerCapture(n.pointerId),e==null&&(yy(),Ki={yaw:bn,pitch:Zn,pan:qe&&n.button===2&&!be?Zi.clone():null}))},!0);St.addEventListener("pointermove",n=>{if(!Nt)return;let e=n.clientX,t=n.clientY;if(hn&&hn.id===n.pointerId&&!be&&Math.hypot(e-hn.x,t-hn.y)>(bt(hn.item.key)?10:5)&&tl(hn.item,!0),be&&!(Ki&&ft[be.key])){b("hoverTag").hidden=!0,er(e,t);return}if(Cn&&n.pointerId===Cn.id){let i=e-Cn.x,s=t-Cn.y;if(Math.hypot(i,s)>5&&(Cn.moved=!0),Cn.i!=null&&Cn.moved){Ve?ug(e,t):tT(Cn.i,n);return}if(Ki&&Cn.moved){if(tn&&Bo(null,Ri),Ki.pan){let r=Math.cos(bn),o=Math.sin(bn),a=3.6/(St.clientHeight*rn);Zi.x=tt(Ki.pan.x+a*(-i*r+s*o),27.6,32.4),Zi.z=tt(Ki.pan.z+a*(-i*o-s*r),-2.36,.36)}else bn=Ki.yaw-i*.004/rn,Zn=tt(Ki.pitch+s*.003/rn,-1.14,.84);Ss(),be&&er(e,t);return}}tn?(Bo(Vc(e,t),Ri),pt()):!Cn&&n.pointerType!=="touch"&&(cancelAnimationFrame(Gm),Gm=requestAnimationFrame(()=>Q2(e,t)))});St.addEventListener("pointerleave",()=>{tn&&(Bo(null,Ri),pt()),cancelAnimationFrame(Gm),bs<0&&Do(-1)});St.addEventListener("pointercancel",Xc);St.addEventListener("pointerup",n=>{if(hn&&hn.id===n.pointerId){let t=hn.item;hn=null,be?(er(n.clientX,n.clientY),Ni(!0,Vh(n.clientX,n.clientY))):jy(t,n.clientX,n.clientY);return}if(!Cn||n.pointerId!==Cn.id)return;let e=Cn;if(Cn=Ki=null,Ve){xy(n.clientX,n.clientY);return}if(!(e.moved||n.button!==0))if(tn){let t=Vc(n.clientX,n.clientY);if(!t||!cg(t,Te,ni?.i))return sn("Can\u2019t place here.");ni?gt("move",{...ni,pos:t}):Pi&&gt(Pi.op,{...Pi,pos:t,color:"Terracotta"}),Qi(!1)}else e.i!=null&&Fc(e.i)});addEventListener("resize",()=>{Et()});var sT=new to(1,20),rT=new Lt({color:4138009,transparent:!0,opacity:.24,depthWrite:!1}),F_=new di(.004,.004,1,5),U_=Bi(12023622);function O_(n,e){let t=new un().setFromObject(n),i=t.getSize(ce()),s=t.getCenter(ce()),r;n.traverse(c=>{c.isMesh&&c.name.includes("_Pot")&&(c.geometry.boundingBox||c.geometry.computeBoundingBox(),r=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld))});let o=r||t,a=o.getCenter(ce());a.y=o.min.y,n.userData.fit={dim:i,center:s,min:t.min.y,pivot:a,height:o.max.y-a.y,radius:(o.max.x-o.min.x)*.45,s:e,above:t.max.y-a.y}}var pg=new WeakMap,z_=new WeakMap;function mg(n,e){O_(n,e);let t=n.userData.fit;if(t.min>=t.pivot.y-.003)return;let i=[];n.traverse(s=>{if(!s.isMesh||!s.name.endsWith("_Plant"))return;let r=s.geometry,o=(s.matrixWorld.elements[13]-t.pivot.y)/s.matrixWorld.elements[5];if(o<=0)return;let a=z_.get(r);if(!a){a=r.clone();let c=a.attributes.position;for(let l=0;l<c.count;l++){let u=c.getX(l),d=c.getY(l),h=c.getZ(l);if(d>=-o*.2)continue;let f=-d-o*.2,g=Math.hypot(u,h),x=Math.atan2(h,u)+Math.min(f/o,4)*.23,m=g+o*.56*Math.log1p(f/o),p=o*(.2+.66*Math.tanh(f/o));c.setXYZ(l,Math.cos(x)*m,-p,Math.sin(x)*m)}a.computeVertexNormals(),a.computeBoundingBox(),a.computeBoundingSphere(),z_.set(r,a)}i.push({n:s,flat:a,original:r}),s.geometry=a}),i.length&&(O_(n,e),pg.set(n,{full:t,compact:n.userData.fit,nodes:i,hung:!1}))}function qc(n,e){let t=pg.get(n);if(!t||t.hung===e)return;let i=Lr.has(n);i&&Wc(n);for(let{n:s,flat:r,original:o}of t.nodes)s.geometry=e?o:r;t.hung=e,n.userData.fit=e?t.full:t.compact,i&&Qa(n,Ve?.obj===n?Ve.i:Te.findIndex(s=>s?.id===Yt?.id))}function wy(n,e,t){let[i,s,r]=Gn(e),o=Fr(e[0]);qc(n,o);let{dim:a,center:c,min:l,pivot:u,height:d,radius:h,s:f,above:g}=n.userData.fit,x=u_(f,Math.max(a.x,a.z),o?g:a.y,s,qe,o);n.userData.fit.normal=x;let m=xo(ke.objects,e[0]),p=!qe&&Math.abs(s-.74)<.01?r<-2?1:i<.65?4:i>2.55?5:-1:-1,v=m?.key==="GH_Lower"?Math.min(x,.425*m.size/a.y,.39*m.size/Math.max(a.x,a.z)):y_(n,p,i,r,x);if(n.scale.setScalar(v),n.position.set(i,s,r).addScaledVector(u.clone().applyAxisAngle(Gh,n.rotation.y),-v),o){let M=ce(i,qe?2.58:2.47,r),_=s+d*v,T=ce(i,_+(M.y-_)*.57,r);for(let R=0;R<3;R++){let B=R*Math.PI*2/3;Wm(t,F_,U_,ce(i+h*v*Math.cos(B),_-.008,r+h*v*Math.sin(B)),T)}Wm(t,F_,U_,T,M)}return a.x*v}var Pc=new xt;Li.add(Pc);var Ri=null,gg=null,Zm=0;function Sy(){Zm++,Pc.clear(),gg=null,wr.visible=!1,Ri&&(Ri.removeFromParent(),Ri.traverse(n=>{n.isMesh&&n.material.dispose()}),Ri=null)}async function oT(){let n=Zm,e=ni?Te[ni.i]:{...Pi.op==="buy"?ym(ke.day,ke.shopRoll).find(r=>r.key===Pi.key):Te[Pi.i],type:Pi.type,color:"Terracotta"},t=ni?zn(e,Hn()):0,i=await $a(nh(e,t));if(n!==Zm)return;let s=i.clone();hh(s,Lg(e),t)||_g(s,e,t),mg(s,t),s.traverse(r=>{r.isMesh&&(r.material=r.material.clone(),r.material.transparent=!0,r.material.opacity=.78,r.material.depthWrite=!1)}),s.rotation.y=ni&&e.angle||0,Ri=s,Li.add(s),Bo(gg,s),pt()}function xg(){Be.updateMatrixWorld(),Bo(document.elementFromPoint(We.x,We.y)===St?Vc(We.x,We.y):null,Ri)}function Bo(n,e){gg=n,Pc.clear();let t=!!n&&cg(n,Te,Ve?.i??ni?.i);return wr.visible=!!n,e===Ri&&e&&(e.visible=t),n&&(wr.position.set(...Gn(n)),Fr(n[0])||(wr.position.y+=.016),wr.material.color.set(t?8454033:16729139),t&&e&&wy(e,n,Pc)),eT(n,t,e),t}async function Rh(n){if(!Nt)return;let e=++B_,t=Date.now()+Mr;b("count").title=Te.filter(Boolean).length+" plants";try{await cy();let i=new xt,s=new Map,r=[];if(await Promise.all(Te.map(async(a,c)=>{if(!a?.pos||!jn(Gn(a.pos)[0]))return;let l=zn(a,t),u=Lg(a),[d,h,f]=Gn(a.pos),g=[a.id,a.type,a.color,a.angle||0,a.seed,a.gene,a.petals,l,!!u.resting,...a.pos,d,h,f,xo(ke.objects,a.pos[0])?.size].join("|"),x=on.get(c);if(x?.userData.drawKey===g){r.push(x),s.set(c,x);return}let m=(await $a(nh(a,l))).clone();m.userData.drawKey=g,hh(m,u,l)||_g(m,a,l),mg(m,l),m.rotation.y=a.angle||0;let p=wy(m,a.pos,m.userData.base=new xt);if(m.traverse(v=>{v.isMesh&&(v.userData.slot=c,v.castShadow=!0)}),i.add(m),s.set(c,m),m.userData.bounds=new un().setFromObject(m),!Fr(a.pos[0])&&!m.userData.base.children.length){let v=Jt(sT,rT,d,h+.003,f,i);m.userData.base=v,v.scale.setScalar(Math.min(.14,p*.42)),v.rotation.x=-Math.PI/2}else i.add(m.userData.base);Tg(m,a,t),m.userData.rest=m.position.clone(),m.userData.baseRest=m.userData.base.position.clone()})),e!==B_)return;if(r.length===s.size&&s.size===on.size&&Rr.children.length){n&&qm(...n),bs>=0&&!Ce.open&&Fc(bs);return}Ve&&Xc();for(let a of r)i.add(a,a.userData.base);Io(),Di++;let o=bs;Et();for(let a of Lr.keys())Wc(a);on=s,Rr.clear(),Rr.add(i),cT(),Kn.shadowMap.needsUpdate=!0,pt(),o>=0&&on.has(o)&&!Ce.open&&Fc(o),n&&qm(...n)}catch(i){console.error(i),sn("Part of the garden didn\u2019t load. Try refreshing.")}}var km=Date.now();function Ty(){if(!Nt||document.hidden)return;yg();let n=Date.now();Te.some(e=>e&&(zn(e,n+Mr)!==zn(e,km+Mr)||e.born+192*gn>km+Mr&&e.born+192*gn<=n+Mr))&&(Rh(),yn("flowers")&&kc(),yn("breed")&&zo(Te.findIndex(e=>e?.id===Xa),!0));for(let[e,t]of on)Te[e]&&Tg(t,Te[e],n+Mr);pt(),km=n}setInterval(Ty,6e4);document.addEventListener("visibilitychange",Ty);async function aT(n){let e=Te[n];if(an.matches||!e?.pos)return;let t=Gn(e.pos),i=(await $a("WateringCan_Cream.glb")).clone(),s=new xt;vt.add(s),s.position.set(...t);let r=.78,o=ce(.275,.214,0).multiplyScalar(r);i.scale.setScalar(r),s.add(i);let a=ko(new kn(.009,6,4),new Lt({color:7920639}),Array.from({length:16},()=>[0,0,0,1]),s);a.frustumCulled=!1;let c=performance.now(),l=Math.min(.3,(on.get(n)?.userData.bounds?.max.y-t[1]||.25)*.44),u=Math.max(.36,l+.23);function d(){let h=Math.min(1,(performance.now()-c)/2e3),f=Math.min(1,h*4,(1-h)*4);s.rotation.y=Math.atan2(Be.position.x-t[0],Be.position.z-t[2]),i.rotation.set(0,Math.PI,-.14-f*1.06,"YXZ");let g=ce(.012+.15*(1-f),u+.07*(1-f),.055);i.position.copy(g).sub(o.clone().applyQuaternion(i.quaternion));for(let x=0;x<16;x++){let m=(h*3+x/16)%1,p=h-m/3,v=x*2.4,M=.008+.017*m,_=new Fe().makeScale(1,1.25+m,1);(p<.19||p>.66)&&_.makeScale(0,0,0),_.setPosition(.012-.054*m+Math.cos(v)*M,u-(u-l)*m*m,.055*(1-m)+Math.sin(v)*M),a.setMatrixAt(x,_)}a.instanceMatrix.needsUpdate=!0,h>.32&&!s.userData.splashed&&(s.userData.splashed=!0,Te[n]?.id===e.id&&qm(n,"Watered (+6h)")),h<1?requestAnimationFrame(d):(vt.remove(s),a.geometry.dispose(),a.material.dispose(),a.dispose()),pt()}d()}function Ay(n,e){Cr?.disconnect(),Cr=null,be&&Ni(),Et(),Ce.removeAttribute("aria-labelledby"),Ce.innerHTML="<form>"+n+"</form>",Ce.querySelector("form").onsubmit=t=>{t.preventDefault(),e?.()},Ce.open||Ce.showModal(),b("cancel")&&(b("cancel").onclick=()=>Ce.close())}var lT='<button type="button" id="cancel">Close</button>';function Sr(n,e,t=i=>i){return n.map(i=>"<option "+(i===e?"selected":"")+' value="'+i+'">'+t(i)+"</option>").join("")}var Ga=new Map;function cT(){if(Ga.size<96)return;let n=new Set;Rr.traverse(e=>{e.isMesh&&n.add(e.material)});for(let[e,t]of Ga)n.has(t)||(t.map.dispose(),t.dispose(),Ga.delete(e))}function _g(n,e,t){let i=t===3&&e.petals!=null&&Ai[e.type];!e.gene&&!i||n.traverse(s=>{if(!s.isMesh||!s.material.map||!/_Plant|_Body/.test(s.name))return;let r=[s.material.uuid,e.gene,e.seed,e.petals].join("-");if(!Ga.has(r)){let o=s.material.map.image,a=document.createElement("canvas");a.width=o.width,a.height=o.height;let c=a.getContext("2d");c.drawImage(o,0,0);let l=c.getImageData(0,0,a.width,a.height),u=l.data,d=[[0,0,0],[130,226,191],[249,206,78],[255,249,214],[255,174,193],[255,239,180],[200,224,210],[185,228,99]][e.gene];for(let f=0;f<u.length;f+=4){let[g,x,m]=[u[f],u[f+1],u[f+2]];if(!u[f+3])continue;let p=(f/4%a.width+.5)*64/a.width;if(i&&p>=i.start&&p<i.end){let T=Math.max(g,x,m)/255;for(let R=0;R<3;R++)u[f+R]=(e.petals>>16-8*R&255)*T;continue}if(!e.gene||x<=g*.98||x<m*.93)continue;let v=f/4%a.width,M=Math.floor(f/4/a.width),_=Math.sin(v*.42+M*.17+e.seed)+Math.cos(M*.51+e.seed*.1)+.56*Math.sin(v*1.5-M*.7);if(e.gene===5){if(v>1&&v<a.width-2&&M>1&&M<a.height-2&&[f-8,f+8,f-a.width*8,f+a.width*8].every(T=>u[T+1]>u[T]&&u[T+3]))continue}else if(e.gene===6?Math.cos(v*.57+M*.13+e.seed)<.47:e.gene!==1&&_<(e.gene===2?1.25:.48))continue;for(let T=0;T<3;T++)u[f+T]=u[f+T]*.18+d[T]*Math.min(.85,.28+x/255)}c.putImageData(l,0,0);let h=s.material.clone();h.map=s.material.map.clone(),h.map.source=new lr(a),h.map.needsUpdate=!0,Ga.set(r,h)}s.material=Ga.get(r)})}var uT=vt.children.filter(n=>n.isInstancedMesh&&n.material.color?.getHex()===14872063);function ja(n,e,t,i,s,r){return Jt(new kn(s,12,8),Bi(r),e,t,i,n)}function dT(n,e,t,i,s,r,o,a){return Jt(new dn(s,r,o),Bi(a),e,t,i,n)}var Ks=new xt,Tr=new xt,Ey=[];vt.add(Ks,Tr);ja(Ks,0,.045,0,.08,15182419).scale.set(1.85,.52,.8);ja(Ks,-.016,.116,0,.096,10834733);Jt(new so(.046,.012,5,12),Bi(16762758),-.016,.122,.083,Ks);for(let n of[-.036,.036])dT(Ks,.109,.118,n,.012,.115,.012,15182419),ja(Ks,.109,.18,n,.021,3416869);ja(Tr,0,0,0,.026,4399669).scale.z=3;for(let n of[-1,1]){let e=new xt;Tr.add(e),Ey.push(e),ja(e,.07*n,0,-.04,.084,16750674).scale.set(1,.16,1.12),ja(e,.06*n,0,.051,.06,16371309).scale.y=.2}var Jm=ko(new kn(1,6,5),new Lt({color:16772483}),Array.from({length:12},(n,e)=>[1.6+Math.cos(e*7)*2.66,1.1+e%5*.23,-1.36+Math.sin(e*7)*2.62,.018]),vt),No=R_(vt),Zs;function yg(){if(!ke)return;let n=Zs=gm(Hn());ke.weather&&(n.sky=ke.weather),Ah.update(n),No.update(n);for(let a of Nn.children)a.userData.item.key==="wallClock"&&fh(a,n.time);Nt&&!document.hidden&&(!ke.paidThrough||ke.paidThrough<n.date?gt("visit"):ke.day!==n.date&&kr.postMessage({kind:"refresh"}));let e=n.light,t=["Rain","Snow"].includes(n.sky),i=n.season==="Winter",s=Math.floor(n.time);b("weather").textContent=(s%12||12)+n.label.slice(2)+(s>=12?" PM":" AM")+" \xB7 "+n.sky,b("date").textContent=new Date(n.date+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",weekday:"short",day:"numeric",timeZone:"UTC"}),b("skyicon").style.filter=e<.3?"hue-rotate(55deg) brightness(.72)":"",b("room").dataset.weather=n.sky;let r=new _e(2570079).lerp(new _e(t?9282733:16770748),e),o=new _e(529196).lerp(new _e(t?3427430:5733256),e);b("room").style.background="radial-gradient(ellipse at 50% 62%,#"+r.getHexString()+",#"+o.getHexString()+")",dy.color.set(i?14872063:5409107);for(let a of uT)a.visible=i;X2.material.color.set(i?14938367:n.season==="Autumn"?13148510:9615206),vt.fog=null,zm.intensity=.46+1.45*e,Yn.intensity=(n.sky==="Clear"?2.3:1.25)*e+.09,Yn.position.set((qe?30:1.6)+6*Math.sin((n.time-12)*.21),3+e*5,3.6),Ya.intensity=(qe?1.9:3)+(1-e)*5,zm.color.set(9608652).lerp(new _e(16774367),e),Yn.color.set(16758140).lerp(new _e(16769979),tt(1-Math.abs(n.time-12)/6,0,1)),Xh(),Tr.visible=!t&&e>.38,Jm.visible=e<.4&&!t,Kn.shadowMap.needsUpdate=!0,vg()}var Ka=()=>an.matches||localStorage.getItem("stillGarden6")==="yes";b("motion").onclick=()=>{localStorage.setItem("stillGarden6",Ka()?"no":"yes"),bg(),vg()};function bg(){b("motion").disabled=an.matches,b("motion").textContent=Ka()?"Resume world":"Pause world",b("room").classList.toggle("still",Ka())}bg();an.addEventListener("change",bg);var yh=new dr,hT=new Fe,Ar=new Ln(ce(),.28),Cy=new ht,xc=new Wt(new Float32Array(54),3);Cy.setAttribute("position",xc);var Ao=new At(Cy,new Lt({color:3162194,side:Dt}));Ao.frustumCulled=!1;Ao.visible=!1;vt.add(Ao);function fT(n){let e=n%83;if(Ao.visible=!Ka()&&Zs.light>.45&&Zs.sky==="Clear"&&(qe||Ht)&&e<13,!Ao.visible)return!1;Ao.position.set((qe?30:1.6)+(e-6.5)*1.43,3.26+.16*Math.sin(n*.8),qe?-9.3:-8),Ar.center.copy(Ao.position),Ar.radius=1.1;let t=yh.intersectsSphere(Ar);if(Ar.radius=.28,!t)return!1;let i=0;for(let s=0;s<3;s++){let r=-.43*s,o=Math.sin(n*1.85+s)*.075+(s===1?.21:0),a=-.31*s;for(let c of[-1,1])xc.setXYZ(i++,r,o,a),xc.setXYZ(i++,r+.083*c,o+.068,a),xc.setXYZ(i++,r+.19*c,o+.136*Math.sin(8*n+s),a+.072)}return xc.needsUpdate=!0,!0}var wo=!1;function vg(n=!0){if(!Zs||document.hidden)return;let e=Ka()?1:Hn()/1e3;No.step(e),Ks.position.set(1.62+.47*Math.sin(e*.16),.023,1.04),Ks.rotation.y=Math.cos(e*.16)<0?Math.PI:0;let t=e*.38;Tr.position.set(1.6+2.66*Math.sin(t),1.83+.24*Math.sin(e*1.4),-1.36+2.62*Math.cos(t)),Tr.rotation.y=t+Math.PI/2,Ey.forEach((s,r)=>s.rotation.z=(r?1:-1)*Math.sin(e*11)*.83),Jm.position.y=.11*Math.sin(e);let i=wo;yh.setFromProjectionMatrix(hT.multiplyMatrices(Be.projectionMatrix,Be.matrixWorldInverse)),Ar.center.copy(Ks.position),wo=yh.intersectsSphere(Ar),!wo&&Tr.visible&&(Ar.center.copy(Tr.position),wo=yh.intersectsSphere(Ar)),wo=fT(e)||wo,(n||i||wo||Jm.visible&&!qe||["Rain","Snow","Mist"].includes(Zs.sky))&&pt()}var H_=0;function Ry(n){requestAnimationFrame(Ry),!(!Nt||document.hidden||Ka()||n-H_<1e3/(Ce.open?6:ii==="Fast"?12:ii==="Fine"?30:22)-1)&&(H_=n,vg(!1))}requestAnimationFrame(Ry);var ke,Pi,el="",Hn=()=>Date.now()+Mr,gt=(n,e={})=>{if(!Nt)return sn("Waiting for the garden to reconnect.");kr.postMessage({kind:"edit",op:n,...e})},Mg=n=>'<div class="bot"><b>'+rt[n][0]+"</b><em>"+rt[n][1]+"</em></div>",Ph=n=>'<span class="money" aria-label="'+n+' coins">'+n+"</span>";function Rn(n,e,t){tn&&Qi(!1),jt&&Ji(!1),el=n,Ay('<div class="panelTitle"><h2 id="pageHeading">'+e+"</h2>"+lT+"</div>"+t),Ce.setAttribute("aria-labelledby","pageHeading"),Ce.dataset.page=n,Ce.scrollTop=0}Ce.addEventListener("close",()=>{Ce.open||(Cr?.disconnect(),Cr=null,el="",Ce.dataset.page="")});function wg(){let n=ym(ke.day,ke.shopRoll);Rn("shop","Nursery",'<div class="shopInfo"><span>Restocks at midnight</span>'+Ph(ke.balance)+'</div><div id="stock"></div>'),n.forEach(e=>{let t=document.createElement("button"),i=ke.sold.includes(e.key);t.type="button",t.innerHTML='<canvas width="176" height="132"></canvas><small>'+A_[rt[e.type][2]]+"</small>"+Mg(e.type)+'<span class="trait">'+Xs(e)+"</span>"+(i?"<b>Sold</b>":Ph(lh(e))),Ei(e.type)&&t.querySelector(".trait").insertAdjacentHTML("beforeend",'<span class="season">Peak bloom in '+Ei(e.type).toLowerCase()+"</span>"),t.disabled=i||lh(e)>ke.balance,t.onclick=()=>Wh({op:"buy",key:e.key,type:e.type}),b("stock").append(t),$i(e,t.querySelector("canvas"))})}var mc;async function $i(n,e,t=3){let i=e.version=(e.version||0)+1;e.hidden=!1;try{let s=n.prop?Ws(n.prop)?ag(n.prop):ac[n.prop]?await Hc(n.prop):dc(n.prop):(await $a(nh({color:"Terracotta",...n},t))).clone();if(!e.isConnected||!Ce.open||e.version!==i)return;!n.prop&&!hh(s,Lg(n),t)&&_g(s,n,t),n.prop||mg(s,t);let r=new pa,o=new Os(-1.34,1.34,1,-1,.01,10);o.position.set(.45,Ot[n.type]?1.55:.68,4),o.lookAt(0,0,0);let a=new un().setFromObject(s),c=a.getSize(ce()),l=Math.max(c.x,c.y,c.z),u=e.closest("#invGrid")&&!n.prop?Math.min(2.32/c.x,1.81/(c.y+c.z*.18),2.32/c.z)*tt(Math.pow(l/.5,.25),.62,1):1.84/l;s.scale.setScalar(u),s.position.copy(a.getCenter(ce())).multiplyScalar(-u),r.add(s,new ba(16776170,12165273,2.15));let d=new pr(16773853,2);d.position.set(3,6,4),r.add(d),mc||(mc=new ec({alpha:!0,antialias:!0}),mc.setSize(176,132,!1)),mc.render(r,o),e.getContext("2d").clearRect(0,0,176,132),e.getContext("2d").drawImage(mc.domElement,0,0)}catch{e.hidden=!0}}function Wh(n){if(!Te.includes(null))return alert("Make room for a new plant first.");Pi=n,Ce.close(),Qi(!0),b("tip").textContent="Choose a spot or Inventory",n.op==="cut"&&(b("tip").textContent="Place or store the cutting")}var Nn=new xt,Oo=new xt;vt.add(Nn,Oo);var pT=new Lt({color:16768393,transparent:!0,opacity:.14,side:Dt,depthWrite:!1});for(let[n,e,t,i,s]of pm){let r=Jt(new vi(e-n,s-i),pT,(n+e)/2,t+.003,(i+s)/2,Oo);r.rotation.x=-Math.PI/2,r.userData.y=t}Oo.visible=!1;var be=null,hn=null,nn=null;function Eo(){let n=nn;n&&(nn=null,n.ghost&&vt.remove(n.ghost),n.source&&(n.source.visible=!lg(n.source.userData.item)||Pr.visible),Yc(n,n),delete St.dataset.remotePiece,pt())}async function mT(n){let e=n.piece&&ke.objects.find(i=>i.id===n.piece);if(!e||e.id===mi?.piece||e.id===be?.id||!Lo(n.world)||!Number.isFinite(n.angle)||!(Number.isFinite(n.size)&&n.size>=.5&&n.size<=2)||n.tilt!==void 0&&(e.key!=="paper"||!Number.isFinite(n.tilt))){Eo();return}let t=n.tilt!==void 0;if(nn?.id===e.id&&nn.pin!==t&&Eo(),nn?.id!==e.id){Eo();let i=Nn.children.find(r=>r.userData.item?.id===e.id),s=nn={...e,source:i,baseAngle:e.angle,baseSize:e.size,goal:ce(...n.world),turn:n.angle,scale:n.size,pin:t,tilt:n.tilt||0};try{let r=i&&ms(e)===t?i.clone():await ky({...e,tilt:t?n.tilt:void 0});if(nn!==s)return;s.ghost=r,r.visible=!0,r.position.copy(s.goal),i&&(i.visible=!1),r.rotation.y=s.turn,r.rotation.z=s.tilt,r.scale.setScalar(s.scale),vt.add(r),St.dataset.remotePiece=s.id,Py(40,performance.now()),pt()}catch{nn===s&&Eo()}}else nn.goal.fromArray(n.world),nn.turn=n.angle,nn.scale=n.size,nn.tilt=n.tilt||0}function Py(n,e){let t=nn;if(!t)return;if(!at.data||e-at.seen>1400){Eo();return}let i=t.ghost;if(!i)return;let s=an.matches?1:1-Math.exp(-n/38),r=i.position.distanceToSquared(t.goal)<1e-8&&Math.abs(t.turn-i.rotation.y)<1e-4&&Math.abs((t.tilt||0)-i.rotation.z)<1e-4&&Math.abs(t.scale-i.scale.x)<1e-4;t.settled&&r||(t.settled=r,i.position.lerp(t.goal,r?1:s),i.rotation.y=En(i.rotation.y,t.turn,r?1:s),t.key==="paper"&&(i.rotation.z=En(i.rotation.z,t.tilt||0,r?1:s)),i.scale.setScalar(En(i.scale.x,t.scale,r?1:s)),Yc(t,{...t,pos:i.position.toArray(),angle:i.rotation.y,size:i.scale.x}),pt())}var Ly=n=>n.key==="paper"?(ms(n)?"pinned":"paper")+n.paper:n.key,Iy=n=>ft[n.key]==="wall"||ms(n);function ky(n){return Ws(n.key)?ag(n.key):ac[n.key]?Hc(n.key):dc(Ly(n))}var Dy=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);for(let[i,s]of[[0,1],[.48,.77],[.78,.26],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new eo(n)})(),Va=new ui(new vi(1,1).rotateX(-Math.PI/2),new Lt({map:Dy,color:3282468,transparent:!0,opacity:.41,depthWrite:!1}),240);Va.count=0;Va.frustumCulled=!1;vt.add(Va);var $m=new WeakMap,Dm=new Fe;function Lh(){let n=0;for(let e of Nn.children){let t=e.userData.item;if(!e.visible||ft[t.key]||t.key==="paper"||/Rug_|Mat_/.test(t.key))continue;let[i,s]=$m.get(e)||[.1,.1];Dm.makeRotationY(e.rotation.y).scale(ce(i*e.scale.x,1,s*e.scale.z)),Dm.setPosition(e.position.x,t.pos[1]+.004,e.position.z),Va.setMatrixAt(n++,Dm)}Va.count=n,Va.instanceMatrix.needsUpdate=!0}var G_=new WeakMap;function gT(n,e){if(an.matches||ft[e.key]||ms(e)||bt(e.key)||eh(e.key))return;let t=performance.now();G_.set(n,t);function i(s){if(G_.get(n)!==t||!n.parent||n.userData.item!==e)return;let r=tt((s-t)/260,0,1);n.position.y=e.pos[1]+.034*Math.sin(r*Math.PI*1.55)**2*(1-r)**2,pt(),r<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}var By=new Zr({map:Dy,color:16756039,transparent:!0,depthWrite:!1,blending:oo}),Qm=new wn({transparent:!0,depthWrite:!1,blending:oo,uniforms:{power:{value:0},slant:{value:0}},vertexShader:"varying vec2 floorPos;void main(){vec4 world=modelMatrix*vec4(position,1.);floorPos=world.xz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
		varying vec2 floorPos;uniform float power,slant;
		void main(){
			float depth=floorPos.y+4.;
			float x=floorPos.x-26.+depth*slant;
			float beam=smoothstep(.025,.095,abs(fract(x*.5)-.5));
			float edge=smoothstep(0.,.27,x)*(1.-smoothstep(7.73,8.,x));
			float crossbar=smoothstep(.02,.12,abs(depth-2.66));
			float sun=power*edge*beam*crossbar*smoothstep(.86,1.18,depth)*(1.-smoothstep(3.78,4.21,depth));
			gl_FragColor=vec4(1.,.72,.32,sun);
		}`}),Sg=Jt(new vi(7.93,5.94),Qm,30,.053,-1,An);Sg.rotation.x=-Math.PI/2;Sg.raycast=()=>{};var xT=[27.45,29.98,32.53].map(n=>{let e=new fr(16759400,0,2.42);e.position.set(n,2.02,-2.64),An.add(e);let t=new ma(By);return t.scale.set(.64,.54,1),t.position.y=.11,t.raycast=()=>{},e.add(t),e});function Xh(){let n=Zs?.light??1;By.opacity=Ci.visible?.06+.34*(1-n):0,Sg.visible=Zs?.sky==="Clear"&&n>0&&ii!=="Fast",Qm.uniforms.power.value=n*.14,Qm.uniforms.slant.value=(12-(Zs?.time??12))*.14;for(let e of xT)e.intensity=Ci.visible&&ii!=="Fast"?.32+3.3*(1-n):0}var _T=new to(1,18).rotateX(-Math.PI/2),yT=new Wi({color:3152919}),bT=new kn(1,6,4),vT=new Bl({color:10477546,specular:16777215,shininess:20,transparent:!0,opacity:.82});function Tg(n,e,t){let i=e.water>0&&t-e.water<3*gn,s=i&&t-e.water<12*6e4,r=i?s?2:1:0;if((n.userData.moisture||0)===r)return;n.userData.moisture=r;for(let x of n.children.filter(m=>m.name==="Moisture"))x.traverse(m=>{m.isInstancedMesh&&m.dispose()}),n.remove(x);if(!i)return;let o=new xt;o.name="Moisture";let{radius:a,pivot:c,height:l}=n.userData.fit,u,d;if(n.traverse(x=>{x.isMesh&&x.name.endsWith("_Pot")&&(u=x),x.isMesh&&x.name.endsWith("_Plant")&&(d=x)}),!u)return;n.updateWorldMatrix(!0,!0);let h=n.matrixWorld.clone().invert(),f=d?ce().applyMatrix4(d.matrixWorld).applyMatrix4(h).y:c.y+l,g=Jt(_T,yT,c.x,f+.001,c.z,o);if(g.scale.setScalar(a*.84),g.raycast=()=>{},s&&d){let x=d.geometry.attributes.position,m=fi(e.id),p=[],v=h.multiply(d.matrixWorld);for(let M=0;M<150&&p.length<12;M++){let _=ce().fromBufferAttribute(x,Math.floor(x.count*m())).applyMatrix4(v);_.y<f+.01||p.some(T=>T.distanceTo(_)<a*.45)||p.push(_)}if(p.length){let M=ko(bT,vT,p.map(_=>[_.x,_.y,_.z,a*(.04+m()*.035)]),o);M.raycast=()=>{}}}n.add(o)}function MT(n){if(!n||an.matches)return;let e=Ce.open?Ce.querySelector(".row .money"):b("money");if(!e)return;let t=e.getBoundingClientRect(),i=document.createElement("b");i.textContent=(n>0?"+":"\u2212")+Math.abs(n),Object.assign(i.style,{position:"fixed",left:t.left+"px",top:t.bottom+3+"px",zIndex:"200",background:"#fff1be",color:n>0?"#225937":"#943b21",border:"2px solid #825731",borderRadius:"12px",padding:"3px 9px",pointerEvents:"none"}),(Ce.open?Ce:document.body).append(i);let s=i.animate([{opacity:0,transform:"translateY(-8px)"},{opacity:1,offset:.15},{opacity:1,offset:.7},{opacity:0,transform:"translateY(23px)"}],{duration:1020});s.onfinish=()=>i.remove()}async function qh(n){Ys||await cy(),ET(),Di++;let e=++Im,t=ke.objects.filter(r=>r.pos&&jn(r.pos[0])&&r.id!==be?.id),i=new Map(Nn.children.map(r=>[r.userData.item.id,r])),s=await Promise.all(t.map(async r=>{let o=i.get(r.id),a=o&&o.userData.item.paper===r.paper&&ms(o.userData.item)===ms(r)?o:await ky(r);if(e===Im){if(!$m.has(a)){let c=new un().setFromObject(a).getSize(ce());$m.set(a,[Math.max(.068,c.x*1.26),Math.max(.068,c.z*1.26)])}return a.visible=r.id!==nn?.id&&(!lg(r)||Pr.visible),r.id===nn?.id&&(nn.source=a),a.position.set(...r.pos),a.rotation.y=r.angle,a.scale.setScalar(r.size),r.key==="paper"&&(a.rotation.z=r.tilt||0),a.userData.item=r,r.key==="wallClock"&&fh(a,Zs?.time??12),a.traverse(c=>{c.isMesh&&(c.userData.item=r,c.castShadow=c.receiveShadow=!0)}),a}}));if(e===Im){Nn.clear();for(let r of s)Nn.add(r),n===r.userData.item.id&&gT(r,r.userData.item);Lh(),Kn.shadowMap.needsUpdate=!0,pt()}}function Ny(n,e){if(js(n,e),jt&&Er)return(Bn.intersectObjects(To.children,!1)[0]||Bn.intersectObjects(Nn.children,!0).find(r=>bt(r.object.userData.item?.key)))?.object.userData.item;let t=jt?Nn.children:[...Nn.children,...Rr.children],i=Bn.intersectObjects(t,!0).find(s=>{for(let r=s.object;r;r=r.parent)if(!r.visible)return!1;return!0})?.object.userData.item;return i&&!bt(i.key)?i:null}async function tl(n,e=!1){if(nn?.id===n.id&&n.id)return hn=null,sn(It[ys()]+" is moving this.");if(e&&bt(n.key)&&!(jt&&Er))return;if(tn&&Qi(!1),Ce.open&&Ce.close(),Et(),b("hoverTag").hidden=!0,bt(n.key)&&Ws(n.key)===qe&&(jt&&Ji(!1),qe?Gc():zh()),bt(n.key)&&!jt&&Ji(!0,!0),ft[n.key]){jt&&Ji(!1);let l=ft[n.key]==="wall"?n.pos&&jn(n.pos[0])?ce(...n.pos):qe?ce(30,1.65,-3.885):ce(1.6,1.56,-2.732):qe?ce(30,2.42,-2.76):ce(n.pos?.[0]===2.42?2.42:.78,2.32,-1.42);if(!Ht||ft[n.key]==="rail"&&(!n.pos||!e||!jn(n.pos[0]))){Uo(!0),qe&&Zi.set(30,1.54,-1);let u=l.sub(qe?Zi:ce(1.6,1.53,-1.36));bn=Math.atan2(u.x,-u.z),Zn=Math.atan2(u.y,Math.hypot(u.x,u.z)+(qe?.59:.87)),rn=.9,Ss()}}let t=Nn.children.find(l=>l.userData.item?.id===n.id),i=t?t.clone():Ws(n.key)?ag(n.key):ac[n.key]?await Hc(n.key):dc(Ly(n));if(e&&hn?.item.id!==n.id)return;let s=bt(n.key)?(Ws(n.key)?.08:.05)+bt(n.key)[3]*n.size:0,r=0,o=0;if(e&&bt(n.key)&&n.pos){let l=Gy(hn.x,hn.y,s);l&&(r=n.pos[0]-l.x,o=n.pos[2]-l.z)}if(Ir="auto",be={...n,held:e,ghost:i,point:null,baseAngle:n.angle,baseSize:n.size,dx:r,dz:o,planeY:s},n.key==="paper"){let l=be;l.pin=ms(n),l.face=n.angle,l.tilt=n.tilt||0,l.pin&&(l.angle=0),l.alt=dc((l.pin?"paper":"pinned")+n.paper),l.alt.material=V_,l.alt.visible=!1,vt.add(l.alt)}ft[n.key]==="rail"&&(!n.pos&&!n.angle||n.pos&&!jn(n.pos[0]))&&(be.angle=qe?0:n.pos?.[0]===2.42?-Math.PI/2:Math.PI/2);let a=be.ghost;!t&&!ac[n.key]&&!Ws(n.key)&&(a.material=V_),a.visible=!1,vt.add(a),Rg();let c=ft[n.key]==="wall";b("placeDial").hidden=c,Js(b("placeAngle"),be.pin?be.tilt:be.angle),Yy(!!be.pin),b("wallLeft").hidden=b("wallRight").hidden=!c,Oo.visible=!ft[n.key],clearTimeout(Mc),b("toast").textContent="",b("tip").hidden=!1,b("tip").dataset.state="",b("tip").textContent=c?"Choose a wall or window":ft[n.key]?"Choose a rail":"Choose a spot",b("pieceTools").hidden=e,qh()}var V_=new Lt({vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1,side:Dt}),Ir="auto",Fo=!1,vs=new xt;vt.add(vs);var Fy=new vi(2,2).rotateX(-Math.PI/2),Uy=new to(1,36).rotateX(-Math.PI/2),Oy=_h.clone();Oy.opacity=.39;var jt=!1,Er=!1,Yi=null,To=new xt;vt.add(To);var wT=new Lt({color:16765788,transparent:!0,opacity:.24,depthWrite:!1,side:Dt}),W_=new hr({color:16770204,transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),ST=new Ll(Fy),TT=(()=>{let n=document.createElement("canvas");n.width=n.height=96;let e=n.getContext("2d");e.translate(48,48);for(let[i,s]of[[47,"#4c2e1d"],[42,"#fff3cb"],[38,"#32644b"]])e.beginPath(),e.arc(0,0,i,0,Math.PI*2),e.fillStyle=s,e.fill();e.fillStyle="#fff1c1";for(let i=0;i<4;i++)e.beginPath(),e.moveTo(-4,0),e.lineTo(-4,-16),e.lineTo(-13,-16),e.lineTo(0,-30),e.lineTo(13,-16),e.lineTo(4,-16),e.lineTo(4,0),e.fill(),e.rotate(Math.PI/2);let t=new eo(n);return t.colorSpace=Qt,new Zr({map:t,depthTest:!1,depthWrite:!1,transparent:!0})})(),AT=new ht().setFromPoints(Array.from({length:48},(n,e)=>ce(Math.cos(e*Math.PI/24),0,Math.sin(e*Math.PI/24))));function Ag(){if(To.clear(),To.visible=jt&&Er&&!be&&!tn&&!Ve,!!To.visible){for(let n of vs.children){if(n.userData.table.key==="GH_Lower")continue;let e=n.clone();e.material=wT,e.position.y+=.006,e.userData.item=n.userData.table;let t=new ma(TT),i=(qe?.34:.18)*Math.max(1,(qe?1.42:1.04)/Be.aspect);t.scale.set(i/e.scale.x,i,i/e.scale.z),t.renderOrder=99,e.add(t);let s=n.geometry===Uy?new $r(AT,W_):new Ds(ST,W_);s.renderOrder=9,e.add(s),To.add(e)}To.updateMatrixWorld(!0)}}addEventListener("resize",()=>{jt&&(zy(),Ag())});function zy(){let n=Math.max(1,(qe?1.42:1.04)/Be.aspect);Uo(!1),qe||Br(!1),Be.far=Math.max(qe?27:20,16*n+8),Be.updateProjectionMatrix(),zc(qe?ce(30,.3,-1):ce(1.6,.38,-1.4),qe?ce(0,12.3*n,1.8*n):ce(0,6.9*n,.8*n),!1),qe||Ys?.traverse(e=>{e.name.startsWith("Greenhouse_Glass")&&(e.visible=!1)}),wt.enabled=!1}function Ji(n,e=!1){n&&!Nt||n===jt||(Ce.open&&Ce.close(),Et(),Xc(),be&&Ni(),tn&&Qi(!1),jt=n,b("layoutBar").hidden=!n,Ac(),b("arrange").classList.toggle("active",n),b("arrange").setAttribute("aria-pressed",String(n)),document.body.classList.toggle("editingRoom",n),n?(b("toast").textContent="",b("hoverTag").hidden=!0,Yi={indoors:Ht,closeUp:Qs,yaw:bn,pitch:Zn,zoom:rn,roof:qa,position:Be.position.clone(),at:wt.target.clone(),lounge:qe,lights:Ci.visible},Ci.visible=!1,Er=e,zy()):(Ys?.traverse(t=>{t.name.startsWith("Greenhouse_Glass")&&(t.visible=!0)}),Ci.visible=Yi.lights,Be.far=qe?27:20,Be.updateProjectionMatrix(),wt.enabled=!0,Yi.lounge!==qe?qe?zh():Gc():Yi.indoors?(Uo(!0),Br(Yi.roof),{yaw:bn,pitch:Zn,zoom:rn}=Yi,Ss()):(Br(Yi.roof),Qs=Yi.closeUp,Ac(),zc(Yi.at,Yi.position.sub(Yi.at),!1))),Xh(),An.traverse(t=>{t.userData.overhead&&(t.visible=!n)}),Kn.shadowMap.needsUpdate=!0,Eg(n&&e))}function Hy(n){let e=ke?.turns?.[et]?.[n];if(!(!e||Ce.open||!Nt)){if(be||tn||Ve||hn)return sn("Finish placing the item first.");Et(),gt(n,{key:e})}}for(let n of["undo","redo"])b(n).onclick=()=>Hy(n);addEventListener("keydown",n=>{if(n.defaultPrevented||Ce.open||n.altKey||!(n.ctrlKey||n.metaKey)||n.target.closest("input,textarea,select,[contenteditable]"))return;let e=n.key.toLowerCase();e!=="z"&&e!=="y"||(n.preventDefault(),n.repeat||Hy(e==="y"||n.shiftKey?"redo":"undo"))});b("arrange").onclick=()=>Ji(!jt);b("doneArrange").onclick=()=>Ji(!1);function Eg(n){be&&Ni(),Et(),Er=n,b("pickTables").setAttribute("aria-pressed",String(Er)),b("pickAll").setAttribute("aria-pressed",String(!Er)),b("layoutHint").textContent=Er?"Tables unlocked":"Tables locked",Ag(),pt()}b("pickTables").onclick=()=>Eg(!0);b("pickAll").onclick=()=>Eg(!1);function Gy(n,e,t){return js(n,e),Bn.ray.intersectPlane(new Xn(Gh,-t),ce())}function Ih(n,e,t){let[i,s,r,o,a]=l_(n.key,n.angle,n.size);return i>s||r>o?null:[tt(e,i,s),a,tt(t,r,o)]}function nl(){let n=eh(be?.key)||!!ft[be?.key],e=Fo||n?"floor":Ir,t=!!(be||tn||Ve);Ag(),vs.visible=t&&e!=="floor";for(let i of[Li,Oo])for(let s of i.children){if(s===wr||s===Pc||s===Ri)continue;let r=s.position.y<.15;s.visible=e==="auto"||r===(e==="floor")}return b("surfaceMode").textContent=e==="auto"?"Auto":e==="floor"?"Floor":"Tops",b("surfaceMode").disabled=!!n,b("surfaceTools").hidden=!t||!!n,e}function Vy(){Ir=Ir==="auto"?"tops":Ir==="tops"?"floor":"auto",Cg()}function Cg(){nl(),be?.last?er(...be.last):Ve&&We?ug(We.x,We.y):tn&&We&&xg(),pt()}b("surfaceMode").onclick=Vy;addEventListener("keydown",n=>{Ce.open||!(Ve||tn||be)||n.repeat||(n.key==="Shift"&&(Fo=!0,Cg()),n.key.toLowerCase()==="f"&&Vy())});addEventListener("keyup",n=>{n.key==="Shift"&&Fo&&(Fo=!1,Cg())});addEventListener("blur",()=>{Fo=!1,nl()});function ET(){vs.clear();for(let n of ke.objects.flatMap(e=>e.key==="GH_Potting"?[e,Ia(e)]:[e])){let e=bt(n.key);if(!e||!n.pos||!jn(n.pos[0])||n.id===be?.id||n.id===be?.id+":low")continue;let[,t,i,,s]=e,[r,o,a]=br(n,0,0),c=Jt(s?Uy:Fy,Oy,r,o+.002,a,vs);c.scale.set(t*n.size,1,i*n.size),c.rotation.y=n.angle,c.userData.table=n}vs.updateMatrixWorld(!0),nl()}function Wy(){return vs.visible||bt(be?.key)?null:Bn.intersectObjects(vs.children,!1)[0]?.point}function Xy(n){let e=n.filter(t=>t.visible);return vs.visible&&e.push(...vs.children),Bn.intersectObjects(e,!1).filter(t=>jn(t.point.x))}function Yc(n,e){if(!n.pos||!bt(n.key)){n.source&&Lh();return}for(let t of Nn.children){let i=t.userData.item;i?.parent!==n.id&&i?.parent!==n.id+":low"||(t.position.set(...br(i.parent===n.id?e:Ia(e),...nc({...n,angle:n.baseAngle,size:n.baseSize},i.pos))),t.rotation.y=i.angle+e.angle-n.baseAngle)}Lh();for(let[t,i]of on){let s=Te[t]?.pos;if(s?.[0]!==n.id&&s?.[0]!==n.id+":low")continue;let r=ce(...br(s[0]===n.id?e:Ia(e),s[1],s[2])).sub(ce(...Gn(s)));i.position.copy(i.userData.rest).add(r),i.userData.base.position.copy(i.userData.baseRest).add(r)}}var Wa=new xt,CT=new dn(1,1,1),RT=new Lt({color:16766569,transparent:!0,depthWrite:!1,opacity:.36});vt.add(Wa);function Rg(){Wa.clear();let n=be;if(ft[n?.key]==="rail"){for(let e of oh(n.key,qe,n.size)){let t=ce(...e.a),i=ce(...e.b),s=t.clone().lerp(i,.5),r=Jt(CT,RT,...s.toArray(),Wa);r.scale.copy(i.sub(t)).max(ce(.036,.036,.036)),r.userData.zone=e}Wa.updateMatrixWorld(!0)}}function qy(n,e){if(!Ht)return null;let t=Bn.ray,i=(n==="paper"?fm:.27)*e,s=null;for(let{a:r,b:o,angle:a,axis:c}of oh(n,qe,e)){let l=t.direction.getComponent(c);if(Math.abs(l)<1e-7)continue;let u=(r[c]-t.origin.getComponent(c))/l;if(u<=0||u>=(s?.distance??1/0))continue;let d=t.at(u,ce()),h=2-c,f=d.getComponent(h);f<r[h]-i||f>o[h]+i||d.y<r[1]-i||d.y>o[1]+i||(s={distance:u,angle:a,point:d.clamp(ce(...r),ce(...o)).toArray()})}return s}function Yy(n){b("placeDial").firstChild.textContent=n?"Tilt ":"Turn ",b("placeAngle").setAttribute("aria-label",n?"Tilt note while placing":"Turn decoration while placing")}function PT(n,e){n.pin!==e&&(n.ghost.visible=!1,[n.ghost,n.alt]=[n.alt,n.ghost],n.pin=e,Js(b("placeAngle"),e?n.tilt:n.angle),Yy(e))}function LT(n){let e=1/0;if(ft[n.key]==="wall"){let t=qy(n.key,n.size);t&&(n.point=t.point,n.angle=t.angle);return}for(let t of Wa.children){let{a:i,b:s}=t.userData.zone,r=ce();if(Bn.ray.distanceSqToSegment(ce(...i),ce(...s),ce(),r)>.36**2)continue;let a=r.distanceTo(Be.position);a<e&&(e=a,n.point=r.toArray())}}function Pg(n){if(ft[be?.key]!=="wall")return;let e=Math.PI/2;bn=(Math.round(bn/e)+n)*e,Zn=0,Ss(),er(innerWidth/2,innerHeight/2)}b("wallLeft").onclick=()=>Pg(-1);b("wallRight").onclick=()=>Pg(1);function er(n,e){if(!be)return;let t=be;if(t.last=[n,e],js(n,e),t.point=null,t.support=null,ft[t.key])LT(t);else if(bt(t.key)){let r=Gy(n,e,t.planeY);r&&(t.point=Ih(t,r.x+t.dx,r.z+t.dz))}else{let r=1/0;for(let o of Xy(Oo.children)){let a=o.object.userData.table;if(a){let[u,d]=nc(a,o.point.toArray());if(!ic(a,u,d))continue;t.point=br(a,u,d),t.support=a.id,r=o.distance;break}let c=Wy()||o.point,l=[c.x,o.object.userData.y,c.z];if(v_(l)){t.point=l,r=o.distance;break}}if(t.key==="paper"){js(n,e);let o=qy("paper",t.size),a=!!o&&o.distance<r;PT(t,a),a&&(t.point=o.point,t.support=null,t.face=o.angle)}}let i=t.ghost,s=Vh(n,e);if(t.point&&(t.depth=Be.position.distanceTo(ce(...t.point))),t.preview=t.point,!t.point&&!bt(t.key)&&!ft[t.key]){js(n,e);let r=Bn.ray.at(t.depth||Be.position.distanceTo(t.pos?ce(...t.pos):wt.target),ce());r.y-=.05,Lo(r.toArray())&&jn(r.x)&&(t.preview=r.toArray())}if(i.visible=!!t.preview&&!s,t.preview&&i.position.set(...t.preview),t.pin?i.rotation.set(0,t.face,t.tilt):i.rotation.y=t.angle,i.scale.setScalar(t.size),t.point&&Yc(t,{...t,pos:t.point}),b("bag").classList.toggle("hot",s),ft[t.key]){b("tip").textContent=s?"Store":t.point?t.held?"Release to hang":"Click to hang":ft[t.key]==="wall"?"Choose a wall or window":"Choose a rail",pt();return}b("tip").textContent=s?"Store":t.point?"":bt(t.key)?"No room here":t.key==="paper"&&Ht?"Choose a surface, wall or window":"Choose a surface",pt()}function Ni(n=!1,e=!1){let t=be;if(!t)return;if(n&&!e&&!t.point){if(!t.held){b("tip").textContent=ft[t.key]==="wall"?"Choose a wall or window away from the doorway.":ft[t.key]?"Choose a highlighted "+ft[t.key]:bt(t.key)?"Turn or shrink the table to fit":"Point at a shelf, floor or garden border.";return}n=!1}Yc(t,{...t,angle:t.baseAngle,size:t.baseSize}),Wa.clear(),vt.remove(t.ghost),t.alt&&vt.remove(t.alt),be=hn=null,Oo.visible=!1,Ii(),b("pieceTools").hidden=b("tip").hidden=!0,b("bag").classList.remove("hot");let i=t.pin&&!e;n?gt(t.draft?"writeMemo":"arrange",{id:t.id,pos:e?null:t.point,parent:i?void 0:t.support,angle:i?t.face:t.angle,size:t.size,...i?{tilt:t.tilt}:{},...t.draft?{paper:t.paper,text:t.text}:{}}):t.draft&&sn("Draft kept in Notebook."),qh()}function bh(n){let e=be;e&&(n==="turn"&&ft[e.key]==="wall"||(n==="turn"&&e.pin?(e.tilt+=Math.PI/8,Js(b("placeAngle"),e.tilt)):n==="turn"?(e.angle+=Math.PI/8,Js(b("placeAngle"),e.angle)):e.size=tt(e.size+(n==="larger"?.25:-.25),.5,2),Rg(),e.pin?e.ghost.rotation.set(0,e.face,e.tilt):e.ghost.rotation.y=e.angle,e.ghost.scale.setScalar(e.size),e.last&&(er(...e.last),ki(...e.last,!0)),pt()))}b("placeAngle").oninput=()=>{let n=be;!n||ft[n.key]==="wall"||(n.pin?(n.tilt=Lc(b("placeAngle")),n.ghost.rotation.set(0,n.face,n.tilt)):(n.angle=Lc(b("placeAngle")),n.ghost.rotation.y=n.angle),n.last&&(er(...n.last),ki(...n.last)),pt())};for(let n of["larger","smaller"])b(n).onclick=()=>bh(n);b("cancelPiece").onclick=()=>Ni();addEventListener("keydown",n=>{!be||Ce.open||(n.key==="Escape"?Ni():!n.repeat&&!n.ctrlKey&&!n.metaKey&&["q","e"].includes(n.key.toLowerCase())?Pg(n.key.toLowerCase()==="q"?-1:1):n.key.toLowerCase()==="r"?bh("turn"):["+","="].includes(n.key)?bh("larger"):n.key==="-"&&bh("smaller"))});function Js(n,e){n.value=(e*180/Math.PI%360+360)%360,Lc(n)}function Lc(n){let e=+n.value,t=Math.round(e)+"\xB0";return n.nextElementSibling.textContent=t,n.setAttribute("aria-valuetext",t),e*Math.PI/180}function IT(n,e){let t=Nn.children.find(l=>l.userData.item.id===e.id);if(!t||ft[e.key]==="wall")return;let i=ms(e),s=i?"tilt":"angle";n.querySelector(".actions").insertAdjacentHTML("beforebegin",'<label class="turnPlant">'+(i?"Tilt":"Turn")+' <input type="range" min="0" max="360" step="any" id="decorAngle" aria-label="'+(i?"Tilt note":e.key==="paper"?"Turn note":"Turn decoration")+'"><output for="decorAngle"></output></label>');let r=b("decorAngle");Js(r,e[s]);let o={...e,baseAngle:e.angle,baseSize:e.size};function a(l){t.position.set(...l.pos),t.rotation.y=l.angle,i&&(t.rotation.z=l.tilt),t.updateMatrixWorld(!0),bt(e.key)?Yc(o,l):Lh(),Di++,pt()}function c(){mi?.piece===e.id&&(mi=null,Ii(),a(e),Js(r,e[s]))}n.cancelTurn=r.onpointercancel=c,r.oninput=()=>{let l=Lc(r),u=i?e.angle:l,d=bt(e.key)?Ih({...e,angle:u},e.pos[0],e.pos[2]):e.pos;if(!d||nn?.id===e.id){c(),Js(r,e[s]),sn(d?It[ys()]+" is moving this.":"No room to turn here.");return}mi={piece:e.id,world:d,angle:u,size:e.size,...i?{tilt:l}:{}},a({...e,pos:d,angle:u,...i?{tilt:l}:{}}),ki(0,0)},r.onchange=()=>{if(mi?.piece!==e.id)return;let{world:l,angle:u}=mi,d=mi[s];if(!Nt){c();return}if(mi=null,Ii(),Math.abs(Math.sin((d-e[s])/2))<1e-8){a(e);return}gt("arrange",{id:e.id,pos:l,angle:u,size:e.size,parent:e.parent,...i?{tilt:d}:{}}),Et()}}function kT(n){let e=Nn.children.find(s=>s.userData.item?.id===n.id);if(!e){tl(n);return}let t=ce().setFromMatrixPosition(e.matrixWorld).project(Be),i=St.getBoundingClientRect();jy(n,i.left+(t.x+1)/2*i.width,i.top+(1-t.y)/2*i.height,!0)}function jy(n,e,t,i=!1){let s=n.key==="paper";if(s&&!i){Nh(n);return}Et();let r=b("plantCard");r.innerHTML="<header><b>"+(s?"Note from "+It[n.writer]:Sn[n.key][0])+'</b><button id="closePiece">\xD7</button></header><div class="actions">'+(s?'<button id="readNote">Read</button>':"")+'<button id="relocate">Move</button><button id="pack">'+(s?"Put away":bt(n.key)?"Store all":"Store")+'</button><button id="scale">Size '+n.size+"\xD7</button></div>",s&&(b("readNote").onclick=()=>{Et(),Nh(n)}),b("scale").classList.add("sizeAction"),IT(r,n),r.hidden=!1;let o=r.offsetWidth,a=r.offsetHeight,c=Math.max(innerWidth-e,e)>o+76;r.style.left=tt(c?e+o+76<innerWidth?e+64:e-o-64:e-o/2,8,innerWidth-o-8)+"px",r.style.top=tt(c?t-a/2:t>a+72?t-a-64:t+64,8,innerHeight-a-12)+"px",b("closePiece").onclick=Et,b("relocate").onclick=()=>tl(n);function l(u){let d={id:n.id,pos:n.pos,parent:n.parent,angle:n.angle,size:n.size,...ms(n)?{tilt:n.tilt}:{},...u};if(Iy(n)&&d.pos){let h=oh(n.key,ws(n.pos[0]),d.size).find(f=>f.angle===n.angle&&(ws(n.pos[0])||f.angle!==Math.PI||f.a[0]<1.6==n.pos[0]<1.6));if(!h){sn("That size is too wide beside the door.");return}d.pos=ce(...d.pos).clamp(ce(...h.a),ce(...h.b)).toArray()}if(bt(n.key)&&d.pos&&(d.pos=Ih({...n,...d},n.pos[0],n.pos[2]),!d.pos&&u.size&&(d.size=.5,d.pos=Ih({...n,...d},n.pos[0],n.pos[2])),!d.pos)){sn("Shrink the table before turning it here.");return}gt("arrange",d),Et()}b("pack").onclick=()=>l({pos:null}),b("scale").onclick=()=>l({size:n.size>=2?.5:n.size+.25})}var gc=!1;function Yh(){Rn("decor","Decor",'<div class="shopInfo"><span>Restocks at midnight</span>'+Ph(ke.balance)+'</div><div id="storeTabs"><button type="button" id="smallGoods">Objects</button><button type="button" id="bigGoods">Furniture</button></div><div id="wares"></div><div class="shopLinks"><button type="button" id="owned">Inventory</button></div>'),b("owned").insertAdjacentHTML("beforebegin",'<button id="editRoom" type="button" class="green">Arrange room</button>'),b("editRoom").onclick=()=>Ji(!0),b("owned").onclick=DT;for(let[t,i]of[["smallGoods",!1],["bigGoods",!0]])b(t).setAttribute("aria-pressed",String(gc===i)),b(t).onclick=()=>{gc=i,Yh()};b("wares").classList.toggle("large",gc);let n=w_(ke),e=n.slice(0,8);n[14]&&e.unshift(n[14]),b("wares").classList.toggle("bonus",!!n[14]&&!gc);for(let t of gc?n.slice(8,14):e){let i=document.createElement("button"),[s,r]=Sn[t],o=ke.bought.includes(t);i.type="button",i.innerHTML='<canvas width="176" height="132"></canvas><b>'+s+"</b>"+(o?"Sold":Ph(r)),t===n[14]&&(i.classList.add("rareFigure"),i.insertAdjacentHTML("beforeend",'<span class="trait">Rare figurine</span>')),i.disabled=o||r>ke.balance||Dh().length>=218,i.onclick=()=>{i.disabled=!0,gt("order",{key:t,day:ke.day,roll:ke.decorRoll})},b("wares").append(i),$i({prop:t},i.firstChild)}}function DT(){Nc("decor")}function vh(n=0,e=0){if(et!=="A"||!ke.debug)return;Rn("gallery","Plant gallery",'<div class="row"><label>Leaf pattern<select id="patternChoice">'+Sr(gs,gs[n])+'</select></label><button id="backTools" type="button">Testing tools</button></div><div id="trials"></div>'),b("patternChoice").onchange=()=>vh(b("patternChoice").selectedIndex),b("backTools").onclick=Ic;let t=Object.keys(Ot).filter(r=>ah(r,n)===n),i=Math.ceil(t.length/12),s=document.createElement("div");s.className="row",s.innerHTML='<button type="button" id="prevPlants">Previous</button><span> '+(e+1)+" / "+i+" \xB7 "+t.length+' species</span><button id="nextPlants" type="button">Next</button>',b("trials").before(s),b("prevPlants").disabled=!e,b("nextPlants").disabled=e+1>=i,b("prevPlants").onclick=()=>vh(n,e-1),b("nextPlants").onclick=()=>vh(n,e+1);for(let r of t.slice(e*12,e*12+12)){let o=document.createElement("button");o.type="button",o.innerHTML='<canvas width="176" height="132"></canvas>'+Mg(r),o.onclick=()=>{gt("debug",{tool:"plant",type:r,gene:n}),Ce.close()},b("trials").append(o),$i({type:r,gene:n,seed:3740},o.firstChild)}}var Cr;function X_(n){return n.startsWith("F_")?"Figurines":ft[n]?"Hanging":bt(n)?"Tables & shelves":/Chair|Sofa|Stool|Beanbag|Recliner|Pouf|Ottoman|^seat$/.test(n)?"Seating":/Lamp|Candle|Light|Lantern|^lanterns$|^candle$/.test(n)?"Lighting":n.startsWith("K_")||n.startsWith("C_")?"Kitchen & caf\xE9":n.startsWith("L_")||n.startsWith("B_")?"Home":"Garden"}function Ky(){if(!yn("decorGallery"))return;let n=new Map,e=Dh();for(let t of e)n.set(t.key,(n.get(t.key)||0)+1);b("decorCapacity").textContent=e.length+" / 218 owned";for(let t of b("spawnGrid").children){let i=n.get(t.dataset.key)||0;t.disabled=e.length>=218,t.lastChild.textContent=i?"\xD7"+i:""}}function BT(){if(et!=="A"||!ke.debug)return;let n=Object.keys(Sn).filter(s=>s!=="paper"&&!Ws(s));n.sort((s,r)=>Sn[s][0].localeCompare(Sn[r][0]));let e=["All decorations",...new Set(n.map(X_).sort())];Rn("decorGallery","Decoration gallery",`
		<div class="invBar"><input id="decorQuery" type="search" aria-label="Search decorations" placeholder="Search decorations" autocomplete="off">
		<select id="decorGroup" aria-label="Category">${Sr(e,e[0])}</select></div>
		<div class="spawnSummary"><span id="decorMatches"></span><span id="decorCapacity"></span></div>
		<div id="spawnGrid"></div>
		<div class="spawnSummary"><span role="status" id="spawnStatus"></span><button type="button" id="backTools">Testing tools</button></div>`);let t=b("spawnGrid");Cr=new IntersectionObserver(s=>{for(let{target:r,isIntersecting:o}of s)!o||!r.isConnected||!Ce.open||(Cr?.unobserve(r),$i({prop:r.dataset.key},r.firstChild))},{root:t,rootMargin:"90px 0px"});function i(){let s=b("decorGroup").value,r=b("decorQuery").value.toLowerCase().trim().split(/\s+/);Cr.disconnect(),t.replaceChildren();for(let a of n){let c=Sn[a][0],l=X_(a);if(s!==e[0]&&l!==s)continue;let u=[c,l,a.replaceAll("_"," "),ft[a]||"",a==="F_Twins"?"little twin stars":""].join(" ").toLowerCase();if(!r.every(h=>u.includes(h)))continue;let d=document.createElement("button");d.type="button",d.dataset.key=a,d.innerHTML='<canvas width="176" height="132"></canvas><strong></strong><span></span>',d.children[1].textContent=c,d.setAttribute("aria-label","Add "+c),d.onclick=()=>{ke.debug&&gt("debug",{tool:"ornament",key:a})},t.append(d),Cr.observe(d)}t.scrollTop=0;let o=t.childElementCount;b("decorMatches").textContent=o?o+(o===1?" design":" designs"):"No matches. Try another name or category.",Ky()}b("decorQuery").oninput=i,b("decorGroup").onchange=i,b("backTools").onclick=Ic,i()}function Ic(){if(et!=="A"||(Rn("debug","Testing tools",'<p>Both of you will see these changes. They save automatically.</p><button type="button" id="debugToggle">'+(ke.debug?"Disable cheats":"Enable cheats")+'</button><div id="cheats"></div>'),b("debugToggle").onclick=()=>gt("debug",{tool:"toggle",enabled:!ke.debug}),!ke.debug))return;for(let[o,a]of Object.entries({coins:"+500 coins",grow:"Mature all plants",ready:"Clear care timers",restock:"Restock nursery",refreshDecor:"Restock decor"})){let c=document.createElement("button");c.type="button",c.textContent=a,c.id=o,c.onclick=()=>gt("debug",{tool:o}),b("cheats").append(c)}let n=document.createElement("select");n.id="flowerTest",n.innerHTML=Sr(["Automatic","Open","Rest"],ke.bloomTest||"Automatic",o=>"Bloom: "+o),n.onchange=()=>gt("debug",{tool:"bloom",mode:n.value}),b("cheats").append(n);let e=document.createElement("select");e.id="weatherTest",e.setAttribute("aria-label","Weather override"),e.innerHTML=Sr(["Automatic","Clear","Cloudy","Rain","Mist","Snow"],ke.weather||"Automatic",o=>"Weather: "+o),e.onchange=()=>gt("debug",{tool:"weather",sky:e.value}),b("cheats").append(e);let t=document.createElement("button");t.id="trialsButton",t.type="button",t.textContent="Plant gallery",t.onclick=()=>vh();let i=document.createElement("button");i.type="button",i.id="decorGalleryButton",i.textContent="Decoration gallery",i.onclick=BT;let s=document.createElement("button");s.type="button",s.id="giftTest",s.textContent=ke.opened?"Mark letter unopened":"Mark letter opened",s.title=ke.opened?It.B+" has opened the gift. She will see it wrapped again.":It.B+" hasn\u2019t opened the gift yet.",s.onclick=()=>{confirm(ke.opened?"Wrap the gift again? "+It.B+" will see the ribbon and unwrap the letter next time.":"Mark the gift as opened? "+It.B+" won\u2019t see it wrapped.")&&gt("debug",{tool:"gift",opened:!ke.opened})},b("cheats").append(t,i,s);let r=document.createElement("div");r.id="grant",r.innerHTML='<label>Species<select id="debugSpecies">'+Sr(Object.keys(rt).sort((o,a)=>rt[o][0].localeCompare(rt[a][0])),"ElephantEar",o=>rt[o][0])+'</select></label><label>Pattern<select id="debugGene">'+Sr(gs,gs[3])+'</select></label><button type="button" id="grantPlant">Add mature plant</button>',b("cheats").append(r),b("debugSpecies").onchange=()=>{let o=b("debugGene");for(let a of o.options)a.disabled=ah(b("debugSpecies").value,a.index)!==a.index;o.selectedOptions[0]?.disabled&&(o.selectedIndex=0)},b("debugSpecies").onchange(),b("grantPlant").onclick=()=>gt("debug",{tool:"plant",type:b("debugSpecies").value,gene:b("debugGene").selectedIndex})}b("debug").onclick=Ic;var Za=n=>"#"+n.toString(16).padStart(6,"0"),Lg=n=>n.born!=null&&ke&&lc(n,Hn(),ke)?.active===!1?{...n,resting:!0}:n,ji=(n,e=Hn())=>{let t=lc(n,e,ke);return t?.active&&!t.used&&Ti[n.type]?.[2]!=="cuttings"},jh=n=>n.name||rt[n.type][0];function Ro(n){let e=lc(n,Hn(),ke);return e?e.mature?Ti[n.type]?.[2]==="cuttings"?"Cuttings only":e.used?"Pollinated today":e.active?"In bloom":e.next?"Blooms in "+e.next+(e.next===1?" day":" days"):"Resting":"First flowers at maturity":""}function NT(n,e){let t=document.createElement("button");return t.type="button",t.className="flowerOption",t.innerHTML='<canvas width="176" height="132"></canvas><span><strong></strong><small></small></span><i></i>',t.querySelector("strong").textContent=jh(n),t.querySelector("small").textContent=(n.name?rt[n.type][0]+" \xB7 ":"")+Ro(n)+" \xB7 "+(n.pos?ws(Gn(n.pos)[0])?"Sunroom":"Glasshouse":"Stored"),t.querySelector("i").style.background=Za(cc(n)),t.onclick=()=>zo(e),t}function Zy(n,e,t){let i=NT(e,t);return n.append(i),$i(e,i.firstChild,zn(e,Hn())),i}function kc(){Rn("flowers","Flower calendar",'<div class="row"><b id="seasonTitle"></b><button type="button" id="backJournal">Journal</button></div><p>Pick two compatible plants in bloom. Each can take part once a day.</p><details id="hybridGuide"><summary>Which species can I cross?</summary><div id="crossGuide"></div></details><div class="flowerList" id="inFlower"></div>'),b("backJournal").onclick=kg;let n=Te.map((r,o)=>({p:r,i:o})).filter(({p:r})=>Ei(r?.type));for(let[r,[o,a]]of Object.entries(Ti)){let c=document.createElement("div");c.innerHTML="<b>"+rt[o][0]+" \xD7 "+rt[a][0]+"</b><br>"+rt[r][0]+", "+Kh(r),b("crossGuide").append(c)}let e=new Map,t=n.filter(({p:r})=>ji(r));for(let{p:r}of t)e.set(r.id,t.filter(({p:o})=>o!==r&&Na(r.type,o.type)).length);let i=r=>e.has(r.id)?e.get(r.id)?0:1:2;n.sort((r,o)=>i(r.p)-i(o.p)||r.p.type.localeCompare(o.p.type)),b("seasonTitle").textContent=gm(Hn()).season+": "+n.filter(r=>lc(r.p,Hn(),ke).active).length+" in bloom",n.length||(b("inFlower").textContent="The nursery lists the flowering season for each plant that blooms.");let s=[...e.values()].reduce((r,o)=>r+o/2,0);b("seasonTitle").textContent+=", "+s+(s===1?" possible pair":" possible pairs");for(let{p:r,i:o}of n){let a=Zy(b("inFlower"),r,o);if(i(r)===0){a.classList.add("canPair");let c=e.get(r.id);a.querySelector("small").textContent=a.querySelector("small").textContent.replace("In bloom",c+(c===1?" partner":" partners"))}}}function Kh(n){return{fertile:"Fertile",backcross:"Parent species only",cuttings:"Cuttings only"}[Ti[n]?.[2]]||"Fertile"}var bc={height:"Height",habit:"Habit",width:"Leaf width",length:"Leaf length",shape:"Leaf shape",flower:"Flower",season:"Peak",leaf:"Foliage",root:"Rooting",pigment:"Petals"},vc=n=>Number((n*100).toPrecision(9))+"%",Jy=n=>'<i class="pigment" style="background:'+Za(n)+'"></i>',Co=(n,e)=>ch[n]?.[e]??(n==="leaf"?gs[e]:n==="root"?e?"Quick":"Steady":Jy(e)+Za(e).toUpperCase()),$y=(n,e)=>e.map(t=>ch[n]&&n!=="season"?Co(n,t*2):Co(n,t)).join(" / ");function Dc(n,e=!1){return Object.entries(yo(n)).filter(([t])=>e?["leaf","root","pigment"].includes(t):!((Ai[n.type]||Ot[n.type]?.[4]==="cactus")&&["shape","length","width"].includes(t)||Ai[n.type]&&t==="flower")).map(([t,i])=>"<div><b>"+bc[t]+"</b> "+(e&&t==="pigment"?i.map(s=>'<span title="'+Za(s)+'" aria-label="'+Za(s)+'">'+Jy(s)+"</span>").join(" "):$y(t,i))+"</div>").join("")}function FT(n,e){let t=bm(n,e),i=Na(n.type,e.type);for(let c in pi)t[c]||delete pi[c];b("lineName").textContent=rt[i][0],b("lineLatin").textContent=rt[i][1],b("lineRule").textContent=Kh(i),b("parentGenes").innerHTML="<b>"+rt[n.type][0]+"</b>"+Dc(n)+"<hr><b>"+rt[e.type][0]+"</b>"+Dc(e),b("crossPreview").hidden=!1;let s=Object.entries(t),r=s.filter(([,c])=>c.length===1);b("predictions").innerHTML=s.filter(([,c])=>c.length>1).map(([c,l])=>"<section><small>"+bc[c]+"</small>"+l.map(({value:u,prob:d},h)=>'<button type="button" data-locus="'+c+'" data-n="'+h+'" aria-pressed="false">'+Co(c,u)+" <b>"+vc(d)+"</b></button>").join("")+"</section>").join(""),b("guaranteed").innerHTML=r.length?"<b>Guaranteed</b> "+r.map(([c,[l]])=>bc[c]+" "+Co(c,l.value)).join(" \xB7 "):"",b("inheritRows").innerHTML=Object.entries(t).map(([c,l])=>"<b>"+bc[c]+"</b>"+l.flatMap(u=>u.copies.map(({pair:d,prob:h})=>"<div>"+$y(c,d)+" \u2192 "+Co(c,u.value)+" \xB7 "+vc(h)+"</div>")).join("")).join("");let o=[...b("predictions").querySelectorAll("button")];function a(){let c=1,l=0,u={type:i,seed:4277,color:"Terracotta",dna:{}};for(let[h,f]of Object.entries(t)){let g=f.find(x=>x.value===pi[h])||f[0];u.dna[h]=g.copies[0].pair}let d=Fa(u);Object.assign(u,{petals:d.pigment,gene:d.leaf,vigour:!!d.root}),c&&$i(u,b("future"));for(let[h,f]of Object.entries(pi)){let g=t[h].find(x=>x.value===f);c*=g?.prob||0,l++}for(let h of o)h.setAttribute("aria-pressed",String(pi[h.dataset.locus]===t[h.dataset.locus][h.dataset.n].value));if(b("chance").textContent=l?vc(c)+" chance of matching "+(l===1?"this trait":"all "+l+" traits"):"Select traits to see their combined odds.",l&&c&&Object.keys(pi).some(h=>t[h].length===1)&&(b("chance").insertAdjacentHTML("beforeend",' <button type="button" id="clearFixed">Clear targets</button>'),b("clearFixed").onclick=()=>{pi={},a()}),!c){b("future").hidden=!0;let h=Object.entries(pi).filter(([f,g])=>!t[f].some(x=>x.value===g));b("chance").insertAdjacentHTML("beforeend","<div>Unavailable with this partner: "+h.map(([f,g])=>Co(f,g)).join(", ")+' <button type="button" id="resetOdds">Clear targets</button></div>'),b("resetOdds").onclick=()=>{pi={},a()}}}for(let c of o)c.onclick=()=>{let l=c.dataset.locus,u=t[l][c.dataset.n].value;pi[l]===u?delete pi[l]:pi[l]=u,a()};a()}var Xa=null,Bm=null,pi={};function zo(n,e=!1){let t=Te[n];if(!t||!Ei(t.type))return kc();(!e||Xa!==t.id)&&(pi={});let i=e&&Xa===t.id?Bm:null,s=e?Ce.scrollTop:0,r=e&&b("geneInfo")?.open;Rn("breed","Cross-pollinate",`
		<div id="pairLine"><div id="firstFlower"></div><b>\xD7</b><div id="secondFlower">Choose a partner</div></div>
		<div id="pairHint"></div><div class="flowerList" id="donors"></div>
		<div id="crossPreview" hidden>
			<div id="linePreview"><canvas id="future" width="176" height="132"></canvas><div><small>Possible bloom</small><strong id="lineName"></strong><em id="lineLatin"></em><span id="lineRule"></span></div></div>
			<div id="guaranteed"></div><div id="predictions"></div><div id="chance" role="status"></div>
			<details id="geneInfo"><summary>How the genes combine</summary>
				<p>Each parent passes on one copy of each gene at random. The lower number sets the leaf pattern. Two Quick copies give the sprout a 12-hour head start. Petals mix both colours equally. One in eight crosses lightens both colours. Plant proportions and flower form fall between the two inherited copies. The peak season is the midpoint, rounded down along the shorter arc. These are game rules.</p>
				<div id="leafKey"></div><div id="parentGenes"></div><div id="inheritRows"></div>
			</details>
			<div id="commitCross"><button class="green" type="button" id="pollinate">Pollinate</button></div>
			<div class="hint">The sprout goes into inventory. Both parents rest until midnight.</div>
		</div>
		<div class="row"><button id="allFlowers" type="button">Flower calendar</button><button id="seeParent" type="button">Plant details</button></div>`),Xa=t.id,Bm=null,b("allFlowers").onclick=kc,b("seeParent").onclick=()=>Ja(n);function o(d,h){let f=b(d);f.innerHTML='<canvas width="176" height="132"></canvas><strong></strong><span>'+Xs(h)+"</span><div>"+Dc(h,!0)+"</div>",f.querySelector("strong").textContent=jh(h),$i(h,f.firstChild,zn(h,Hn()))}o("firstFlower",t);let a=Te.map((d,h)=>({q:d,j:h})).filter(({q:d})=>d&&d.id!==t.id&&Na(t.type,d.type));a.sort((d,h)=>Number(ji(h.q))-Number(ji(d.q)));let c=Ti[t.type]?.[2],l=ji(t),u=a.filter(({q:d})=>ji(d));if(b("pairHint").textContent=rt[t.type][0]+" \xB7 "+(c==="cuttings"?"Cuttings only. This hybrid is sterile.":l?a.length?u.length?u.length===1?"Ready to pollinate":u.length+" partners available":"No partner is ready today.":c==="backcross"?"Needs "+Ti[t.type].slice(0,2).map(d=>rt[d][0]).join(" or ")+".":"Grow a cutting or check the flower calendar.":Ro(t)),!u.length&&zn(t,Hn())===3){let d=document.createElement("button");d.type="button";let h=Math.ceil(((t.cut||0)+24*gn-Hn())/gn);d.textContent=h>0?"Cutting available in "+h+"h":"Take a cutting",d.disabled=h>0||!Te.includes(null),d.onclick=()=>Wh({op:"cut",i:n,id:t.id,type:t.type}),b("pairHint").append(" ",d)}for(let{q:d,j:h}of a){let f=Zy(b("donors"),d,h);f.querySelector("small").append(" \xB7 "+Xs(d)),f.title=rt[d.type][0]+" \xD7 "+rt[t.type][0]+" \u2192 "+rt[Na(t.type,d.type)][0],f.onclick=()=>{Bm=d.id;for(let x of b("donors").children)x.setAttribute("aria-pressed",String(x===f));o("secondFlower",d),FT(t,d),b("leafKey").textContent=[...new Set([...yo(t).leaf,...yo(d).leaf])].sort().map(x=>x+" "+gs[x]).join(" \xB7 ");let g=l&&ji(d)&&Te.includes(null);b("pollinate").disabled=!g,b("pollinate").textContent=l?ji(d)?g?"Pollinate":"Make room in inventory first":Ro(d):Ro(t),b("pollinate").onclick=()=>{if(!ji(t)||!ji(d)||!Te.includes(null))return zo(n,!0);if(Ha?.readyState!==1||!g){b("pairHint").textContent="Waiting for the garden to reconnect.";return}b("pollinate").disabled=!0,b("pollinate").textContent="Transferring pollen\u2026",gt("cross",{i:n,id:t.id,j:h,donor:d.id})}}}if(a.length){let d=a.findIndex(({q:h})=>h.id===i);b("donors").children[Math.max(0,d)].click(),b("donors").hidden=a.length===1,d>0&&(b("donors").scrollLeft=b("donors").children[d].offsetLeft-b("donors").children[0].offsetLeft),r&&(b("geneInfo").open=!0)}else b("donors").hidden=!0;Ce.scrollTop=s}function UT(n){let e=Te[n],t=Te.find(a=>a?.id===e.parents[0]),i=Te.find(a=>a?.id===e.parents[1]);if(!t||!i||!e.dna)return Ja(n);let s=bm(t,i);if(Rn("offspring","A new sprout",`
		<div id="childView"><canvas id="seedPic" width="176" height="132"></canvas>\u2192<canvas id="adultPic" width="176" height="132"></canvas></div>
		<div class="row"><small>In inventory</small><small>At full bloom</small></div>
		<strong id="newType"></strong><p id="parents"></p><div id="inheritance"></div>
		<details><summary>Inherited gene pairs</summary>${Dc(e)}</details>
		<div class="row"><button type="button" class="green" id="setDown">Place sprout</button><button type="button" id="nameChild">Give it a name</button></div>`),$i(e,b("seedPic"),0),$i({...e,born:void 0},b("adultPic")),!an.matches)for(let a=0;a<14;a++){let c=document.createElement("i");c.style.cssText="position:absolute;left:24%;top:52%;width:7px;height:7px;border-radius:50%;background:"+(a%3?"#ffce44":Za(e.petals))+";box-shadow:0 0 4px #ffbd35;pointer-events:none",b("childView").append(c),c.animate([{opacity:0},{opacity:1,left:"48%",top:10+a*4+"%"},{opacity:0,left:"76%",top:"35%"}],{duration:630,delay:18*a,fill:"both",easing:"ease-in-out"}).onfinish=()=>c.remove()}b("newType").textContent=rt[e.type][0]+", generation "+e.generation+", "+Kh(e.type),b("parents").textContent=e.parent;let r=1,o=Fa(e);for(let a of Object.keys(s)){let c=o[a],l=s[a].find(u=>u.value===c).prob;r*=l,b("inheritance").insertAdjacentHTML("beforeend",'<div class="row"><span>'+bc[a]+" \xB7 "+Co(a,c)+"</span><b>"+vc(l)+"</b></div>")}b("inheritance").insertAdjacentHTML("beforeend","<strong>"+vc(r)+" chance of this combination</strong>"),b("setDown").onclick=()=>{if(Te[n]?.id!==e.id)return Nc();ni={i:n,id:e.id},Ce.close(),Qi(!0)},b("nameChild").onclick=()=>Te[n]?.id===e.id?Ja(n):Nc()}var kh={Butter:"#fff0ad",Rose:"#ffc8cd",Sky:"#cbe6ff",Sage:"#d7ebbb"},eg=()=>ke.objects.filter(n=>n.key==="paper"),Dh=()=>ke.objects.filter(n=>n.key!=="paper"),za=n=>n.writer!==et&&!n.read,Ig=n=>new Date(n.written).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Los_Angeles"}),Bh=null,Qy=null;function Bc(){Rn("notebook","Notebook",'<div class="row"><span id="memoCount"></span><button id="newNote" type="button" class="green">Write a note</button></div><div id="memoList"></div>');let n=eg().sort((t,i)=>Number(za(i))-Number(za(t))||i.written-t.written),e=n.filter(za).length;b("memoCount").textContent=n.length?(e?e+" unread":"")+(n.length>=50?" ("+n.length+" of 60 notes)":""):b("newNote").textContent=Bh?"Continue writing":"Write a note",b("newNote").onclick=()=>eb(),n.length||(b("memoList").textContent="Leave a note for "+It[ys()]+" on a table or shelf.");for(let t of n){let i=document.createElement("button");i.type="button",i.className="memoRow",i.style.background=kh[t.paper],i.innerHTML="<b></b><span></span><small></small>",i.firstChild.textContent=(za(t)?"\u25CF  ":"")+It[t.writer]+", "+Ig(t),i.querySelector("span").textContent=t.text,i.lastChild.textContent=t.pos?ws(t.pos[0])?"Sunroom":"Glasshouse":"In notebook",i.onclick=()=>Nh(t),b("memoList").append(i)}}function eb(n){let e=n||Bh||{paper:"Butter",text:""};Rn("write",n?"Edit note":"Write a note",'<div class="paperPad"><b id="recipient"></b><textarea id="memoText" aria-label="Note" maxlength="280" required></textarea><em id="signature"></em></div><div class="row"><div id="paperChoice"></div><small id="remaining"></small></div><div class="row"><button type="button" id="toBook">Notebook</button><button type="submit" class="green" id="leaveNote"></button></div>'),b("recipient").textContent="For "+It[ys()],b("signature").textContent="From "+It[et],b("toBook").onclick=Bc,b("leaveNote").textContent=n?"Save changes":"Choose a spot";let t=b("memoText"),i=e.paper;t.value=e.text;function s(){n||(Bh=t.value.trim()?{paper:i,text:t.value}:null),t.parentNode.style.backgroundColor=kh[i],b("remaining").textContent=t.value.length+" / 280",b("leaveNote").disabled=!t.value.trim();for(let r of b("paperChoice").children)r.setAttribute("aria-pressed",String(r.title===i))}for(let r of C_){let o=document.createElement("button");o.type="button",o.title=r,o.setAttribute("aria-label",r),o.style.background=kh[r],o.onclick=()=>{i=r,s()},b("paperChoice").append(o)}t.oninput=s,s(),t.focus(),Ce.querySelector("form").onsubmit=r=>{r.preventDefault();let o=t.value.trim();o&&(n?(gt("editMemo",{id:n.id,revision:n.revision,text:o,paper:i}),Ce.close()):tl({key:"paper",paper:i,text:o,draft:!0,size:1,angle:0,pos:null}))}}function Nh(n){Qy=n.id,Rn("readMemo","Note",'<div class="paperPad"><b id="memoFrom"></b><p id="memoBody"></p><em id="memoSigned"></em></div><div class="row"><button type="button" id="backNotes">Notebook</button><button type="button" id="moveMemo"></button><button type="button" id="turnMemo">Turn</button><button type="button" id="fileMemo">Put away</button></div><div id="writerActions" class="row"><button type="button" id="editMemo">Edit</button><button type="button" class="danger" id="eraseMemo">Delete</button></div>'),b("memoFrom").textContent="For "+It[n.writer==="A"?"B":"A"]+", "+Ig(n),b("memoBody").textContent=n.text,b("memoBody").parentNode.style.backgroundColor=kh[n.paper],b("memoSigned").textContent="From "+It[n.writer],b("backNotes").onclick=Bc,b("moveMemo").textContent=n.pos?"Move":"Place",b("moveMemo").onclick=()=>tl(n),b("fileMemo").hidden=!n.pos,b("turnMemo").hidden=!n.pos||!jn(n.pos[0]),b("turnMemo").onclick=()=>{Ce.close(),kT(n)},b("fileMemo").onclick=()=>{Ce.close(),gt("arrange",{id:n.id,pos:null,size:n.size,angle:n.angle})},b("writerActions").hidden=n.writer!==et,b("editMemo").onclick=()=>eb(n),b("eraseMemo").onclick=()=>{confirm("Delete this note for both of you?")&&(Ce.close(),gt("eraseMemo",{id:n.id,revision:n.revision}))},za(n)&&gt("readMemo",{id:n.id,revision:n.revision})}b("notes").onclick=()=>{Nt&&Bc()};function kg(){Rn("journal","Plant journal","<p>"+ke.album.length+" of "+Object.keys(rt).length+' species collected</p><div id="entries"></div><details><summary>Collected species</summary><div id="album"></div></details><details><summary>How cuttings work</summary><p>Take one cutting per mature plant every 24 hours. A cutting has a 14% chance of a different leaf pattern and a 10% chance of a different rooting speed. Quick rooting saves 12 hours.</p></details>'),b("entries").insertAdjacentHTML("beforebegin",'<button type="button" id="flowerCalendar" class="green">Flower calendar</button>'),b("flowerCalendar").onclick=kc,b("album").innerHTML=ke.album.map(Mg).join(""),Te.forEach((n,e)=>{if(!n)return;let t=document.createElement("button");if(t.type="button",t.innerHTML='<strong></strong><span class="where"></span><em></em><span class="trait"></span>',t.querySelector("strong").textContent=(n.stars?.includes(et)?"\u2605 ":"")+jh(n),t.querySelector(".where").textContent=n.pos?ws(Gn(n.pos)[0])?"Sunroom":"Glasshouse":"Stored",t.querySelector("em").textContent=n.name?rt[n.type][0]:rt[n.type][1],t.querySelector(".trait").textContent=Xs(n),Ei(n.type)){let i=document.createElement("span");i.className="flowerState",i.textContent=Ro(n),t.append(i)}n.note&&t.querySelector("strong").append(" \u2709"),t.onclick=()=>{n.pos?(fy(e),Fc(e)):Ja(e)},b("entries").append(t)})}var Mt={tab:"plants",filter:"all",query:"",page:0};function Nc(n=Mt.tab){Mt.tab=n,Mt.filter="all",Mt.query="",Mt.page=0,Rn("bag","Inventory",`<div id="invTabs" role="tablist" aria-label="Inventory">
		<button type="button" role="tab" id="tabPlants" aria-controls="invPanel">Plants <span></span></button>
		<button type="button" role="tab" id="tabDecor" aria-controls="invPanel">Decor <span></span></button>
	</div><div id="invPanel" role="tabpanel">
		<div class="invBar"><input type="search" id="invSearch" placeholder="Search" aria-label="Search inventory">
		<select id="invFilter" aria-label="Inventory filter"><option value="all">All</option><option value="stars">Favourites</option><option value="stored">Stored</option><option value="placed">Placed</option><option value="garden">Glasshouse</option><option value="lounge">Sunroom</option></select></div>
		<div id="invGrid"></div>
		<div class="row" id="invBottom"><button type="button" id="invShop"></button><div id="invPages"><button type="button" id="invBack" aria-label="Previous page">\u2039</button><span aria-live="polite" id="invPage"></span><button type="button" id="invNext" aria-label="Next page">\u203A</button></div></div>
	</div>`);function e(t){Mt.tab=t,Mt.query=b("invSearch").value="",Mt.filter=b("invFilter").value="all",So(!0)}b("tabPlants").onclick=()=>e("plants"),b("tabDecor").onclick=()=>e("decor"),b("invTabs").onkeydown=t=>{["ArrowLeft","ArrowRight"].includes(t.key)&&(t.preventDefault(),e(Mt.tab==="plants"?"decor":"plants"),b(Mt.tab==="plants"?"tabPlants":"tabDecor").focus())},b("invFilter").onchange=t=>{Mt.filter=t.target.value,So(!0)},b("invSearch").oninput=t=>{Mt.query=tb(t.target.value.trim()),So(!0)},b("invBack").onclick=()=>{Mt.page--,So()},b("invNext").onclick=()=>{Mt.page++,So()},So()}function So(n=!1){if(!yn("bag"))return;let e=Mt.tab==="plants",t=b("invGrid"),i=Te.filter(Boolean).length;for(let[l,u,d]of[["tabPlants",e,i],["tabDecor",!e,Dh().length]])b(l).setAttribute("aria-selected",String(u)),b(l).tabIndex=u?0:-1,b(l).querySelector("span").textContent=d;b("invFilter").querySelector("[value=stars]").hidden=!e,b("invPanel").setAttribute("aria-labelledby",e?"tabPlants":"tabDecor"),b("invShop").textContent=e?"Nursery":"Decor",b("invShop").onclick=e?wg:Yh;let s=e?Te:Dh(),r=[];s.forEach((l,u)=>{if(!l)return;let d=l.pos?ws(e?Gn(l.pos)[0]:l.pos[0])?"lounge":"garden":"stored";if(Mt.filter==="stars"?!l.stars?.includes(et):Mt.filter!=="all"&&d!==Mt.filter&&!(Mt.filter==="placed"&&l.pos))return;let h=e?l.name||rt[l.type][0]:Sn[l.key][0],f=e?[l.name,...rt[l.type],vr[l.type]?.[3],l.color,Xs(l)].join(" "):h;Mt.query&&!tb(f).includes(Mt.query)||r.push({p:l,i:u,name:h,place:d})}),r.sort((l,u)=>+!!l.p.pos-+!!u.p.pos||l.name.localeCompare(u.name));let o=innerWidth<560?6:10,a=Math.max(1,Math.ceil(r.length/o));Mt.page=n?0:tt(Mt.page,0,a-1),b("invPages").hidden=a<=1,b("invPage").textContent=Mt.page+1+" / "+a,b("invBack").disabled=Mt.page===0,b("invNext").disabled=Mt.page===a-1;let c=t.scrollTop;if(t.replaceChildren(),!r.length){let l=document.createElement("p");l.textContent=Mt.query?"No matches.":Mt.filter==="stars"?"Select the star on a plant to save it here.":Mt.filter==="stored"?"Drag an item onto inventory to store it here.":"Nothing in this location.",t.append(l)}for(let{p:l,i:u,name:d,place:h}of r.slice(Mt.page*o,(Mt.page+1)*o)){let f=document.createElement("article"),g=!l.pos;f.dataset.location=h,f.innerHTML='<button type="button" class="invSelect"><span class="loc"></span><canvas width="176" height="132"></canvas><strong></strong><small></small></button><div class="invActions"><button class="invUse" type="button">'+(g?"Place":"Move")+"</button>"+(g?"":'<button type="button" class="invStore">Store</button>')+"</div>";let x=f.querySelector(".invSelect"),m=f.querySelector(".invUse");e&&f.append(Dg(u)),f.querySelector(".loc").textContent={stored:"Stored",garden:"Glasshouse",lounge:"Sunroom"}[h],f.querySelector("strong").textContent=d;let p=e?zn(l,Hn()):0;f.querySelector("small").textContent=e?(l.name?rt[l.type][0]+" \xB7 ":"")+["Sprout","Seedling","Young","Mature"][p]+", "+gs[l.gene]:l.size===1?"":Math.round(l.size*100)+"%",e&&(x.title=rt[l.type][1]+`
`+Xs(l)),m.onclick=()=>{if(!e){tl(l);return}ni={i:u,id:l.id},Ce.close(),Qi(!0)},x.onclick=e&&!g?()=>Ja(u):m.onclick,g||(f.querySelector(".invStore").onclick=()=>e?gt("store",{i:u,id:l.id}):gt("arrange",{id:l.id,pos:null,angle:l.angle,size:l.size})),t.append(f),$i(e?l:{prop:l.key},f.querySelector("canvas"),p)}t.scrollTop=n?0:c}b("bag").onclick=()=>{if(Nt){if(be){Ni(!0,!0);return}tn?(ni?gt("store",ni):Pi&&gt(Pi.op,{...Pi,pos:null,color:"Terracotta"}),Qi(!1)):Nc()}};var tb=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function Dg(n){let e=document.createElement("button");return e.type="button",e.className="starPlant",e.dataset.plant=Te[n].id,e.onclick=()=>{let t=Te[n];t?.id===e.dataset.plant&&gt("favourite",{i:n,id:t.id,enabled:!t.stars?.includes(et)})},nb(e,Te[n]),e}function nb(n,e){let t=e?.stars||[],i=t.includes(et),s=i?"Remove from my favourites":"Add to my favourites";n.textContent=i?"\u2605":"\u2606",n.disabled=!e,n.setAttribute("aria-pressed",String(i)),n.title=s+(t.length?" ("+t.map(r=>It[r]).join(" & ")+")":""),n.setAttribute("aria-label",n.title)}function ib(){for(let n of document.querySelectorAll(".starPlant")){let e=Te.find(t=>t&&t.id===n.dataset.plant);if(nb(n,e),n.closest("#pageHeading")&&b("sell")){let t=e?.stars?.length;b("sell").disabled=!e||!!t,b("sell").textContent=e?t?"\u2605 Protected":"Sell for "+mm(e,Hn()):"Unavailable",b("sell").title=t?"Favourited by "+e.stars.map(i=>It[i]).join(" and "):"",b("protectedBy").textContent=t?"Favourited by "+e.stars.map(i=>It[i]).join(" and "):"",b("protectedBy").hidden=!t}}}function OT(n,e,t){let i=on.get(n);if(!i)return;let s=b("plantAngle"),r=e.angle||0;Js(s,r);function o(l){i.rotation.y=l,i.position.set(...Gn(e.pos)).addScaledVector(i.userData.fit.pivot.clone().applyAxisAngle(Gh,l),-i.scale.x),i.updateMatrixWorld(!0),pt()}let a=!1;s.oninput=()=>{a||(a=!0,Do(-1)),o(Lc(s))};function c(){a&&(a=!1,o(r),Js(s,r))}s.onpointercancel=c,s.onchange=()=>{if(!a)return;a=!1;let l=+s.value*Math.PI/180;o(r),Nt&&Te[n]?.id===e.id&&gt("rotate",{i:n,id:e.id,angle:l})},t.cancelTurn=c}function Fc(n){let e=Te[n];if(!Nt||!e)return;if(Ce.open&&Ce.close(),Et(),!e.pos){Nc();return}bs=n,Do(n);let t=b("plantCard"),i=Hn(),s=zn(e,i),r=Math.ceil((e.water+12*gn-i)/gn),o=e.cut?Math.ceil((e.cut+24*gn-i)/gn):0,a=(i-e.born)/gn+e.boost;t.innerHTML='<header><b id="nick"></b><button id="closeCard" aria-label="Close">\xD7</button></header><em id="latin"></em><div class="trait">'+Xs(e)+'</div><progress max="120" value="'+Math.min(120,a)+'"></progress><div class="trait">'+["Sprout","Seedling","Young","Mature"][s]+(s<3?", next stage in "+Math.ceil([24,60,120][s]-a)+"h":"")+'</div><div class="actions"><button class="green" id="water" '+(r>0?"disabled":"")+">"+(r>0?"Water in "+r+"h":"Water")+'</button><button id="cut" '+(s<3||o>0?"disabled":"")+">"+(o>0?"Cut in "+o+"h":"Take cutting")+'</button><button id="store">Store</button><button id="more">Details</button></div>',Ei(e.type)&&(t.querySelector(".actions").insertAdjacentHTML("beforeend",'<button id="breedPlant"></button>'),b("breedPlant").textContent=ji(e)?"Cross-pollinate":Ro(e),b("breedPlant").onclick=()=>zo(n)),t.querySelector(".actions").insertAdjacentHTML("beforebegin",'<label class="turnPlant">Turn <input type="range" min="0" max="360" step="any" id="plantAngle" aria-label="Turn plant"><output id="degrees" for="plantAngle"></output></label>'),OT(n,e,t),b("closeCard").before(Dg(n)),b("nick").textContent=e.name||rt[e.type][0],t.querySelector("progress").hidden=s===3,b("latin").textContent=(e.name?rt[e.type][0]+" \xB7 ":"")+rt[e.type][1],t.hidden=!1,$2(),b("closeCard").onclick=Et,b("water").onclick=()=>{gt("water",{i:n,id:e.id}),Et()},b("cut").onclick=()=>{Et(),Wh({op:"cut",i:n,id:e.id,type:e.type})},b("store").onclick=()=>{gt("store",{i:n,id:e.id}),Et()},b("more").onclick=()=>Ja(n)}function Ja(n){let e=Te[n];if(!Nt||!e)return;let t=Hn(),i=zn(e,t),s=Math.ceil((e.water+12*gn-t)/gn),r=e.cut?Math.ceil((e.cut+24*gn-t)/gn):0,o=mm(e,t),a=i<3?"Available when mature":r>0?"Next cutting in "+r+"h":"Take a cutting",c=["Sprout","Seedling","Young","Mature"][i];Rn("plant",rt[e.type][0],"<em>"+rt[e.type][1]+'</em><div class="row"><span class="trait">'+Xs(e)+"</span><small>"+c+'</small></div><p id="lineage"></p><div class="row"><button class="green" id="water" type="button" '+(s>0?"disabled":"")+">"+(s>0?"Water in "+s+"h":i===3?"Water":"Water +6h")+'</button><button type="button" id="cut" '+(i<3||r>0?"disabled":"")+">"+a+'</button></div><div class="row"><label>Nickname<input id="label" maxlength="32" placeholder="Optional"></label><label>Pot<select id="pot">'+Sr(e.type==="AirPlant_Stand"&&i>0?th.slice(0,3):th,e.color)+"</select></label></div><label>Note "+(e.author?"from "+It[e.author]:"")+'<textarea id="note" maxlength="160"></textarea></label><button class="green" id="save">Save changes</button><div class="row"><button type="button" id="focus">Close-up</button><button type="button" id="move">Move</button><button type="button" id="sell" class="danger">Sell for '+o+"</button></div>"),Ei(e.type)&&(b("lineage").insertAdjacentHTML("afterend",'<button type="button" id="bloomDetails"></button>'),b("bloomDetails").insertAdjacentHTML("beforebegin",'<span class="trait">'+Ro(e)+". Peak bloom in "+_m(e).toLowerCase()+". "+(Ti[e.type]?Kh(e.type):"")+"</span>"),b("bloomDetails").textContent=ji(e)?"Cross-pollinate":"Plan a cross",b("bloomDetails").onclick=()=>zo(n),b("bloomDetails").insertAdjacentHTML("afterend","<details><summary>Genetics</summary>"+Dc(e)+"</details>")),vr[e.type]&&Ce.querySelector("em").prepend(vr[e.type][3]+" \xB7 "),b("pageHeading").append(Dg(n)),b("lineage").insertAdjacentHTML("afterend",'<span class="trait" id="protectedBy" hidden></span>'),ib();let l=document.createElement("canvas");l.width=176,l.height=132,l.style.cssText="display:block;margin:auto;height:105px",b("pot").parentNode.parentNode.after(l);function u(){$i({...e,color:b("pot").value},l,i)}b("pot").onchange=u,u(),b("lineage").textContent="Planted by "+It[e.by]+" on "+Ig({written:e.born})+(e.last?`
Last watered by `+It[e.last]:"")+(e.parent?(e.parents?`
Crossed from `:`
Cutting from `)+e.parent+" (generation "+e.generation+")":""),i<3&&(b("lineage").textContent+=`
Next stage in `+Math.ceil([24,60,120][i]-(t-e.born)/gn-e.boost)+"h"),e.pos||(b("focus").hidden=!0,b("move").textContent="Place"),b("label").value=e.name,b("note").value=e.note||"";let d=(h,f={})=>{gt(h,{i:n,id:e.id,...f}),Ce.close()};Ce.querySelector("form").onsubmit=h=>{h.preventDefault(),d("label",{name:b("label").value,note:b("note").value,color:b("pot").value})},b("water").onclick=()=>d("water"),b("focus").onclick=()=>{Ce.close(),fy(n)},b("move").onclick=()=>{ni={i:n,id:e.id},Ce.close(),Qi(!0)},b("sell").onclick=()=>{confirm("Sell "+(e.name||rt[e.type][0])+" for "+o+" coins?"+(e.note?" This also deletes the note.":""))&&d("sell",{quote:o})},b("cut").onclick=()=>Wh({op:"cut",i:n,id:e.id,type:e.type})}var Ua=null;function sb(){et==="A"&&!ke.opened?(Rn("letter","For Lauren",'<p>You can edit this letter until Lauren opens it.</p><textarea rows="10" maxlength="1600" id="message" required></textarea><button class="green" id="saveletter">Save letter</button><button type="button" id="preview">Preview gift</button>'),b("message").value=Ua??ke.letter,Ce.querySelector("form").onsubmit=n=>{if(n.preventDefault(),!b("message").value.trim())return alert("Please write a message first.");Ua=b("message").value,gt("letter",{text:Ua}),Ce.close()},b("preview").onclick=()=>{Ua=b("message").value,Ng(Ua)}):(Bg(ke.letter),b("enter").hidden=!0)}function Bg(n){Rn("letter","For Lauren",'<p id="messageBody"></p><button class="green" type="button" id="enter">Go inside</button>'),b("messageBody").textContent=n,et==="A"&&!ke.opened?(b("enter").textContent="Back to letter",b("enter").onclick=sb):b("enter").onclick=()=>Ce.close()}function Ng(n){el="reveal",Ay('<h2>For Lauren</h2><button id="parcel" type="button" aria-label="Unwrap your Christmas gift"><i></i></button><em>From Sam</em><button class="green" id="unwrap">Untie the ribbon</button>'),Ce.dataset.page="reveal",Ce.querySelector("form").onsubmit=e=>{e.preventDefault(),!b("unwrap").disabled&&(b("unwrap").disabled=!0,b("parcel").classList.add("unwrapped"),setTimeout(()=>{if(et==="B"){if(!Nt){Ng(ke.letter);return}gt("unwrap")}else Bg(n)},an.matches?0:780))},b("parcel").onclick=()=>b("unwrap").click()}b("letter").onclick=()=>{Nt&&sb()};b("decor").onclick=()=>{Nt&&Yh()};b("count").onclick=()=>{Nt&&kg()};b("plant").onclick=()=>{tn?Qi(!1):Nt&&wg()};function zT(n,e){if(an.matches||document.hidden)return;let t=Te[n].id,i=Te[e].id,s=document.createElement("div");s.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:20;overflow:hidden",s.innerHTML=`<svg width="100%" height="100%" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(1px 3px 2px #321b1655)">
		<g class="sprig" stroke="#29432a" stroke-width="2.4">
			<path d="M0 3 Q-5 -21 7 -45" stroke-width="5" fill="none"/>
			<path d="M0 3 Q-5 -21 7 -45" stroke-width="2" stroke="#d7e87b" fill="none"/>
			<path d="M-1 -14 Q-27 -10 -32 -37 Q-4 -39 -1 -14" fill="#79ac46"/>
			<path d="M1 -21 Q14 -45 36 -34 Q26 -12 1 -21" fill="#add860"/>
			<path d="M5 -35 Q-5 -55 18 -65 Q26 -43 5 -35" fill="#cee780"/>
			<path d="M-2 -15L-23 -30 M2 -21L24 -31 M6 -37L15 -55" fill="none" stroke-width="1.7"/>
		</g>
		<g class="shears" stroke="#482e27" stroke-width="3">
			<g><path fill="#93a7a7" d="M-57 -7 Q-40 9 -3 -5 L21 -4 L21 4 L-2 7 Q-44 20 -57 -7Z"/>
				<path fill="#ac4931" d="M12 -6 Q45 -10 70 1 Q79 11 65 14 Q42 5 12 6Z"/>
				<path d="M22 -2 Q46 -4 64 3" stroke="#ffb564" fill="none"/></g>
			<g><path fill="#fff8e5" d="M-58 1 Q-35 -24 1 -7 L24 -4 L21 5 Q-7 0 -58 1Z"/>
				<path fill="#ccd8d6" stroke="none" d="M-51 -1 Q-25 -11 -3 -4 L-4 0Z"/>
				<path fill="#e2673d" d="M11 -5 Q49 -4 69 -14 Q82 -11 72 -2 Q49 10 12 6Z"/>
				<path d="M19 -1 Q49 0 67 -9" stroke="#ffc775" fill="none"/></g>
			<circle r="9" fill="#ffce6b"/><circle r="4" fill="#825137" stroke="none"/>
		</g>
		<g class="glints" fill="#fffac2" stroke="#eba647">${'<path d="M0 -9L2 -2L7 0L2 2L0 9L-2 2L-7 0L-2 -2Z"/>'.repeat(7)}</g>
	</svg>`,document.body.append(s);let[r,o,a]=s.firstChild.children,c=h=>h&&Math.abs(h.z)<1&&h.x>18&&h.y>22&&h.x<innerWidth-18&&h.y<innerHeight-22,l=performance.now(),u=!1;function d(h){let f=h-l;if(f>1530||document.hidden||an.matches){s.remove();return}let g=(z,O)=>tt((f-z)/(O-z),0,1),x=z=>z*z*(3-2*z),m=x(g(0,370)),p=x(g(385,510)),v=x(g(600,980)),M=Te[n]?.id===t&&Xm(n),_=Te[e]?.id===i&&Xm(e),T=c(M)?M.x:innerWidth*.5,R=c(M)?Math.max(88,M.y-12):innerHeight*.5,B=b("bag").getBoundingClientRect(),k=x(g(525,1430)),w=c(_)?_.x:B.x+B.width/2,C=c(_)?_.y:B.y+12,A=T>innerWidth*.67?-1:1,N=Math.min(1,innerWidth/420),P=(z,O)=>z.setAttribute("transform",O);o.style.opacity=m*(1-v),P(o,`translate(${T+A*(31+92*(1-m)+65*v)*N} ${R+6+38*(1-m)+54*v}) scale(${A*N} ${N}) rotate(${11+v*21})`);let y=23-25*p+10*v;P(o.children[0],"rotate("+-y+")"),P(o.children[1],"rotate("+y+")"),r.style.opacity=g(0,140)*(1-g(1310,1510));let L=Math.sin(Math.PI*k);P(r,`translate(${En(T,w,k)+A*24*L} ${En(R,C,k)-Math.min(125,R*.6)*L}) rotate(${-13*p+37*L}) scale(${N*(.7+.3*m-.57*k)})`),f>=480&&!u&&(u=!0,Te[n]?.id===t&&Qa(on.get(n),n,!0));let I=g(465,925);a.style.opacity=Math.sin(Math.PI*I),Array.from(a.children).forEach((z,O)=>{let j=12+I*(37+12*(O%3));P(z,`translate(${T+j*Math.cos(O*.898)} ${R+j*Math.sin(O*.898)-20*I}) scale(${1.2-I*.7})`)}),requestAnimationFrame(d)}requestAnimationFrame(d)}function HT(n){let e=ke?.objects?.length??0,t=n.op==="arrange"?new Map(ke?.objects.map(l=>[l.id,l])):null,i=Te[n.i],s=ke?n.balance-ke.balance:0,r=t&&n.objects.find(l=>l.pos&&t.get(l.id)?.pos?.join()!==l.pos.join())?.id;mi&&["arrange","undo","redo"].includes(n.op)&&Et(),nn&&["arrange","undo","redo","eraseMemo"].includes(n.op)&&Eo();let o=["cross","buy","cut"].includes(n.op)?n.plants.findIndex((l,u)=>l&&!Te[u]):-1,a=n.op==="move"?[n.i,Fr(n.plants[n.i].pos[0])?"Hung":"Placed"]:o>=0?[o,"Planted"]:null;n.op==="letter"&&(Ua=null),ke=n,Te=n.plants,Mr=n.now-Date.now();for(let l of["undo","redo"])b(l).disabled=!ke.turns?.[et]?.[l];["undo","redo"].includes(n.op)&&(be&&n.by===et&&Ni(),n.by===et&&Et(),sn((n.by===et?"You":It[n.by])+(n.op==="undo"?" undid a move":" redid a move"))),(n.op==="favourite"||n.op==="sell"||!n.op)&&ib(),b("debug").hidden=et!=="A",Yt&&["store","move","rotate","sell"].includes(n.op)&&n.i===at.data?.index&&Io();let c=eg().filter(za).length;if(b("noteBadge").hidden=!c,b("noteBadge").textContent=c,b("notes").title=c?c+" unread in Notebook":"Notebook",n.op==="writeMemo"&&n.by===et&&(Bh=null),yn("notebook")&&Bc(),yn("readMemo")&&["editMemo","eraseMemo","arrange","undo","redo"].includes(n.op)){let l=eg().find(u=>u.id===Qy);l?Nh(l):Bc()}if(yn("flowers")&&kc(),n.op==="cross"&&n.by===et&&o>=0&&yn("breed")?UT(o):yn("breed")&&n.op!=="readMemo"&&zo(Te.findIndex(l=>l?.id===Xa),!0),(!n.op||["writeMemo","eraseMemo","editMemo","order","arrange","debug","undo","redo"].includes(n.op))&&(be&&!be.draft&&!n.objects.some(l=>l.id===be.id)&&Ni(),qh(r)),b("stored").textContent=Te.filter(l=>l&&!l.pos).length+ke.objects.filter(l=>!l.pos).length,b("stored").hidden=b("stored").textContent==="0",yn("debug")){let l=["debugSpecies","debugGene"].map(u=>b(u)?.value);Ic(),["debugSpecies","debugGene"].forEach((u,d)=>{b(u)&&l[d]&&(b(u).value=l[d])}),b("debugSpecies")?.onchange()}if(yn("decorGallery")&&n.debug&&(Ky(),n.op==="debug"&&n.by===et&&n.objects.length>e)){let l=n.objects.at(-1);b("spawnStatus").textContent=Sn[l.key][0]+" added to inventory."}if((yn("gallery")||yn("decorGallery"))&&!n.debug&&Ic(),b("money").textContent=n.balance,et==="A"&&!n.opened?b("letter").title="Write letter":b("letter").removeAttribute("title"),et==="B"&&!n.opened&&(!yn("reveal")||b("unwrap")?.disabled&&!n.op)&&Ng(n.letter),yn("shop")&&wg(),yn("decor")&&(Yh(),n.op==="order"&&n.by===et)){let l=Sn[n.bought.at(-1)];if(l){let u=document.createElement("div");u.setAttribute("role","status"),u.textContent=l[0]+" added to inventory.",b("wares").before(u)}}if(yn("journal")&&kg(),yn("bag")&&So(),Ce.open&&b("unwrap")&&et==="B"&&n.opened&&Bg(n.letter),n.op==="cut"&&o>=0&&zT(n.i,o),s&&["buy","order","sell","visit"].includes(n.op)&&MT(s),n.op==="water"&&on.has(n.i)&&Tg(on.get(n.i),Te[n.i],n.now),n.op==="water"&&aT(n.i).catch(()=>sn("Watered")),n.op&&n.op!=="readMemo"){let l=Te[n.i]||i,u=l?.name||rt[l?.type]?.[0]||"a plant",d=t&&n.objects.find(g=>{let x=t.get(g.id);return x&&(!!x.pos!=!!g.pos||g.pos&&ws(x.pos[0])!==ws(g.pos[0]))}),h=n.op==="order"?Sn[n.bought.at(-1)]?.[0]:null,f={cross:"grew a new sprout",writeMemo:"left a note",editMemo:"edited a note",eraseMemo:"removed a note",buy:"bought "+(Te[o]?jh(Te[o]):"a plant"),cut:"took a cutting from "+u,sell:"sold "+u,move:"moved "+u,store:"put "+u+" in inventory",water:"watered "+u,label:"updated "+u,order:h?"bought "+h:null,arrange:d?(d.pos?"moved ":"stored ")+(d.key==="paper"?"a note":Sn[d.key][0]):null,letter:"saved the Christmas letter",unwrap:"opened the gift"};if(n.by!==et&&It[n.by]&&f[n.op])sn(It[n.by]+" "+f[n.op]);else if(n.by===et){let g={store:"Stored in inventory",buy:Te[o]?.pos?"":"Plant added to inventory",cut:Te[o]?.pos?"":"Cutting added to inventory",writeMemo:"Note placed",editMemo:"Note updated",eraseMemo:"Note removed",letter:"Letter saved",cross:Ce.open?"":"New sprout in inventory"};g[n.op]&&sn(g[n.op])}}n.op==="visit"&&an.matches&&sn("+50 coins"),b("money").setAttribute("aria-label",n.balance+" shared coins"),(!n.op||n.op==="debug"||n.op==="visit")&&yg(),!n.op||["cross","arrange","debug","rotate","move","store","label","buy","cut","sell","undo","redo"].includes(n.op)?Rh(a):n.op==="water"&&(Te[n.i]&&zn(Te[n.i],n.now)!==zn({...Te[n.i],boost:Te[n.i].boost-6},n.now)&&Rh(),bs===n.i&&Fc(bs))}function yn(n){return Ce.open&&el===n}var GT=["#efc49e","#f6d7b8","#e0ac7e","#c68863","#8d5a3b","#5c3a24","#ffd2e1","#cfe6ff","#d6f2c4","#fff0a6","#e3d2ff"],VT=["#853e48","#2f5d62","#3b4a8c","#7a5c2e","#5a3d6b","#2e6b3f","#8c2f2f","#30302f"],WT=["#d77f7d","#f29cb5","#e8836b","#c96b8f","#ff9e7a"];function Fg(){return!Ce.open||el!=="hand"||!b("handSkin")?null:{...si,visible:b("handShare").checked,hand:{skin:b("handSkin").value,cuff:b("handCuff").value,cheek:b("handCheek").value,size:+b("handSize").value,float:+b("handFloat").value,eyes:b("handEyes").value,faces:b("handFaces").checked,auto:b("handAuto").checked,motion:b("handMotion").checked}}}function Nm(){let n=b("handPortrait");if(!n)return;let e=Dr(Fg());n.firstChild||(n.innerHTML=K_()),J_(n,"point","happy",$_(e),!1,0,0,0,0,!1),b("handSizeOut").textContent=e.size+" px",b("handFloatOut").textContent=e.float+"%"}b("me").onclick=()=>{let n=Dr(si),e=(i,s,r)=>'<label><input type="checkbox" id="'+i+'"'+(s?" checked":"")+"> "+r+"</label>";Rn("hand",It[et]+"\u2019s hand",'<div class="handProfile"><div class="handPortrait" id="handPortrait" aria-hidden="true"></div><div class="handColours">'+[["handSkin","Hand",n.skin],["handCuff","Cuff",n.cuff],["handCheek","Cheeks",n.cheek]].map(([i,s,r])=>"<label>"+s+'<input type="color" id="'+i+'" value="'+r+'"></label>').join("")+'<button type="button" id="shuffleHand">Shuffle colours</button></div></div><small class="hint">Your hand is shared with the Picturehouse. '+It[ys()]+' sees it whenever you\u2019re here together.</small><label class="handRange">Size <output id="handSizeOut"></output><input type="range" id="handSize" min="32" max="96" step="1" value="'+n.size+'"></label><label>Eyes<select id="handEyes">'+Sr(["oval","dot"],n.eyes,i=>i==="oval"?"Oval":"Dot")+'</select></label><label class="handRange">Face movement <output id="handFloatOut"></output><input type="range" id="handFloat" min="0" max="150" value="'+n.float+'"></label><div class="handChecks">'+e("handFaces",n.faces,"Facial expressions")+e("handAuto",n.auto,"Hand interactions")+e("handMotion",n.motion,"Character animation")+e("handShare",si.visible,"Share cursor")+'</div><div class="row"><button type="button" id="out">Sign out</button><button class="green">Save</button></div>');let t=Ce.querySelector("form");Nm(),t.oninput=()=>{Nm(),wc()},b("shuffleHand").onclick=()=>{let i=s=>s[Math.floor(Math.random()*s.length)];b("handSkin").value=i(GT),b("handCuff").value=i(VT),b("handCheek").value=i(WT),Nm(),wc()},t.onsubmit=i=>{i.preventDefault();let s=Fg();si.visible=s.visible,localStorage.setItem("glassShare"+et,s.visible?"yes":"no"),s.visible||Ii(),rb(s.hand),kr.postMessage({kind:"hand",hand:s.hand}),Ce.close()},b("out").onclick=async()=>{if(confirm("Sign out of the garden on this device?")){try{await fetch(Mh+"logout",ng({method:"POST"}))}catch{}Fm()}}};function rb(n){si.hand=n,localStorage.setItem("glasshand"+et,JSON.stringify(n))}document.addEventListener("visibilitychange",()=>{!document.hidden&&Nt&&kr.postMessage({kind:"hands"})});Ce.oncancel=n=>{(!et||el==="reveal"&&et==="B")&&n.preventDefault()};ly();Gc();async function tg(){try{let n=await fetch(Mh+"check",ng({cache:"no-store"}));if(n.status===401)return Fm();if(!n.ok)throw Error();et=ig=(await n.json()).id,si={name:It[et],visible:localStorage.getItem("glassShare"+et)!=="no",hand:JSON.parse(localStorage.getItem("glasshand"+et)||"null")||{cuff:et==="A"?"#427c62":"#bc5870"}},Ha=new WebSocket(Mh.replace(/^http/,"ws")+"live",wh()?["garden.v1","g1."+wh()]:[]),Ha.onclose=e=>{Nt=!1,yc(),b("status").textContent="Reconnecting\u2026",e.code===4001?Fm():setTimeout(tg,2e3)},Ha.onmessage=e=>{let t=JSON.parse(e.data);t.kind==="state"?(Nt=!0,b("me").disabled=!1,HT(t)):t.kind==="hands"?t.hands?.[et]&&rb(t.hands[et]):t.kind==="handerror"?sn("Your hand couldn\u2019t be shared with the Picturehouse, so it\u2019s only saved on this device."):t.kind==="presence"?(xh=t.ids.includes(ys()),xh||yc(),b("status").textContent=xh?It[ys()]+" is here":"Just you"):t.kind==="error"?yn("breed")?(zo(Te.findIndex(i=>i?.id===Xa),!0),b("pairHint").textContent=t.message):sn(t.message||"That changed. Try again."):t.sender===ys()&&(t.kind==="cursor"&&z2({...t,name:It[ys()]}),t.kind==="gesture"&&G2(t),t.kind==="cursorleave"&&yc())}}catch{b("status").textContent="Reconnecting\u2026",setTimeout(tg,5e3)}}tg();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
