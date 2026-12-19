(()=>{var lr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},cr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},g0=0,If=1,x0=2;var kf=1,Xu=2,us=3,zi=0,Rn=1,Pt=2,Fs=0,Fr=1,Qr=2,Df=3,Bf=4,_0=5,er=100,y0=101,b0=102,v0=103,M0=104,w0=200,S0=201,T0=202,A0=203,yu=204,bu=205,E0=206,C0=207,R0=208,P0=209,L0=210,I0=211,k0=212,D0=213,B0=214,qu=0,Yu=1,ju=2,Ur=3,Ku=4,Zu=5,Ju=6,$u=7,Ol=0,N0=1,F0=2,Us=0,U0=1,O0=2,z0=3,H0=4,G0=5,V0=6,W0=7,vf="attached",X0="detached",Nf=300,eo=301,to=302,Qu=303,ed=304,zl=306,is=1e3,ts=1001,ia=1002,$t=1003,td=1004;var ds=1005;var Xn=1006,xa=1007;var Gi=1008;var Vi=1009,Ff=1010,Uf=1011,_a=1012,nd=1013,ur=1014,yi=1015,ya=1016,id=1017,sd=1018,ba=1020,Of=35902,zf=35899,Hf=1021,Gf=1022,ui=1023,sa=1026,va=1027,rd=1028,od=1029,Vf=1030,ad=1031;var ld=1033,Hl=33776,Gl=33777,Vl=33778,Wl=33779,cd=35840,ud=35841,dd=35842,hd=35843,fd=36196,pd=37492,md=37496,gd=37808,xd=37809,_d=37810,yd=37811,bd=37812,vd=37813,Md=37814,wd=37815,Sd=37816,Td=37817,Ad=37818,Ed=37819,Cd=37820,Rd=37821,Pd=36492,Ld=36494,Id=36495,kd=36283,Dd=36284,Bd=36285,Nd=36286;var Or=2300,zr=2301,_u=2302,Mf=2400,wf=2401,Sf=2402,q0=2500;var Wf=0,Xl=1,Ma=2,Y0=3200,j0=3201;var ql=0,K0=1,Os="",Jt="srgb",Tn="srgb-linear",fl="linear",Et="srgb";var Cs=7680,Xf=7681;var qf=517;var pl=519,Z0=512,J0=513,$0=514,Yf=515,Q0=516,ex=517,tx=518,nx=519,vu=35044,jf=35048;var Kf="300 es",Ui=2e3,ml=2001;var ss=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rg=1234567,ta=Math.PI/180,Hr=180/Math.PI;function Oi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Zf(n,e){return(n%e+e)%e}function Uy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Oy(n,e,t){return n!==e?(t-n)/(e-n):0}function ul(n,e,t){return(1-t)*n+t*e}function zy(n,e,t,i){return ul(n,e,1-Math.exp(-t*i))}function Hy(n,e=1){return e-Math.abs(Zf(n,e*2)-e)}function Gy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wy(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xy(n,e){return n+Math.random()*(e-n)}function qy(n){return n*(.5-Math.random())}function Yy(n){n!==void 0&&(Rg=n);let e=Rg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jy(n){return n*ta}function Ky(n){return n*Hr}function Zy(n){return(n&n-1)===0&&n!==0}function Jy(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function $y(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qy(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),d=r((e-i)/2),h=o((e-i)/2),f=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*d,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*d,a*l);break;case"ZXZ":n.set(c*d,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function At(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Yl={DEG2RAD:ta,RAD2DEG:Hr,generateUUID:Oi,clamp:nt,euclideanModulo:Zf,mapLinear:Uy,inverseLerp:Oy,lerp:ul,damp:zy,pingpong:Hy,smoothstep:Gy,smootherstep:Vy,randInt:Wy,randFloat:Xy,randFloatSpread:qy,seededRandom:Yy,degToRad:jy,radToDeg:Ky,isPowerOfTwo:Zy,ceilPowerOfTwo:Jy,floorPowerOfTwo:$y,setQuaternionFromProperEuler:Qy,normalize:At,denormalize:Fi},pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],d=i[s+3],h=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(d!==x||c!==h||l!==f||u!==g){let m=1-a,p=c*h+l*f+u*g+d*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),P=Math.atan2(T,p*b);m=Math.sin(m*P)/T,a=Math.sin(a*P)/T}let y=a*b;if(c=c*m+h*y,l=l*m+f*y,u=u*m+g*y,d=d*m+x*y,m===1-a){let T=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=T,l*=T,u*=T,d*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),d=a(r/2),h=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=o*d+this._w*h,this._x=i*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*u,this.y=i+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new F,Pg=new _n,et=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],b=s[1],v=s[4],y=s[7],T=s[2],P=s[5],D=s[8];return r[0]=o*x+a*b+c*T,r[3]=o*m+a*v+c*P,r[6]=o*p+a*y+c*D,r[1]=l*x+u*b+d*T,r[4]=l*m+u*v+d*P,r[7]=l*p+u*y+d*D,r[2]=h*x+f*b+g*T,r[5]=h*m+f*v+g*P,r[8]=h*p+f*y+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*l-u*i)*x,e[2]=(a*i-s*o)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new et;function Jf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ix(){let n=ra("canvas");return n.style.display="block",n}var Lg={};function oa(n){n in Lg||(Lg[n]=!0,console.warn(n))}function sx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ig=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kg=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eb(){let n={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Et&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(s.r=na(s.r),s.g=na(s.g),s.b=na(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?fl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return oa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return oa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Tn]:{primaries:e,whitePoint:i,transfer:fl,toXYZ:Ig,fromXYZ:kg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Ig,fromXYZ:kg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var dt=eb();function Rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fo,Mu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fo===void 0&&(Fo=ra("canvas")),Fo.width=e.width,Fo.height=e.height;let s=Fo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Rs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rs(t[i]/255)*255):t[i]=Rs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tb=0,tr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tb++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nb=0,Xh=new F,un=class n extends ss{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ts,s=ts,r=Xn,o=Gi,a=ui,c=Vi,l=n.DEFAULT_ANISOTROPY,u=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=Oi(),this.name="",this.source=new tr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xh).x}get height(){return this.source.getSize(Xh).y}get depth(){return this.source.getSize(Xh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case is:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case is:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Nf;un.DEFAULT_ANISOTROPY=1;var yt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,y=(f+1)/2,T=(p+1)/2,P=(u+h)/4,D=(d+x)/4,I=(g+m)/4;return v>y&&v>T?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=P/i,r=D/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=P/s,r=I/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=D/r,s=I/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(h-u)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wu=class extends ss{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new un(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new tr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rs=class extends wu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gl=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Su=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hc.copy(i.boundingBox)),Hc.applyMatrix4(e.matrixWorld),this.union(Hc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),Gc.subVectors(this.max,Qa),Uo.subVectors(e.a,Qa),Oo.subVectors(e.b,Qa),zo.subVectors(e.c,Qa),js.subVectors(Oo,Uo),Ks.subVectors(zo,Oo),kr.subVectors(Uo,zo);let t=[0,-js.z,js.y,0,-Ks.z,Ks.y,0,-kr.z,kr.y,js.z,0,-js.x,Ks.z,0,-Ks.x,kr.z,0,-kr.x,-js.y,js.x,0,-Ks.y,Ks.x,0,-kr.y,kr.x,0];return!qh(t,Uo,Oo,zo,Gc)||(t=[1,0,0,0,1,0,0,0,1],!qh(t,Uo,Oo,zo,Gc))?!1:(Vc.crossVectors(js,Ks),t=[Vc.x,Vc.y,Vc.z],qh(t,Uo,Oo,zo,Gc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ms=[new F,new F,new F,new F,new F,new F,new F,new F],Di=new F,Hc=new an,Uo=new F,Oo=new F,zo=new F,js=new F,Ks=new F,kr=new F,Qa=new F,Gc=new F,Vc=new F,Dr=new F;function qh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Dr.fromArray(n,r);let a=s.x*Math.abs(Dr.x)+s.y*Math.abs(Dr.y)+s.z*Math.abs(Dr.z),c=e.dot(Dr),l=t.dot(Dr),u=i.dot(Dr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var ib=new an,el=new F,Yh=new F,An=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ib.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;el.subVectors(e,this.center);let t=el.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(el,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(el.copy(e.center).add(Yh)),this.expandByPoint(el.copy(e.center).sub(Yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ws=new F,jh=new F,Wc=new F,Zs=new F,Kh=new F,Xc=new F,Zh=new F,gi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ws.copy(this.origin).addScaledVector(this.direction,t),ws.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jh.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),Zs.copy(this.origin).sub(jh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Wc),a=Zs.dot(this.direction),c=-Zs.dot(Wc),l=Zs.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jh).addScaledVector(Wc,h),f}intersectSphere(e,t){ws.subVectors(e.center,this.origin);let i=ws.dot(this.direction),s=ws.dot(ws)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ws)!==null}intersectTriangle(e,t,i,s,r){Kh.subVectors(t,e),Xc.subVectors(i,e),Zh.crossVectors(Kh,Xc);let o=this.direction.dot(Zh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zs.subVectors(this.origin,e);let c=a*this.direction.dot(Xc.crossVectors(Zs,Xc));if(c<0)return null;let l=a*this.direction.dot(Kh.cross(Zs));if(l<0||c+l>o)return null;let u=-a*Zs.dot(Zh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(e,t,i,s,r,o,a,c,l,u,d,h,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,d,h,f,g,x,m)}set(e,t,i,s,r,o,a,c,l,u,d,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ho.setFromMatrixColumn(e,0).length(),r=1/Ho.setFromMatrixColumn(e,1).length(),o=1/Ho.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-x*l,t[9]=-a*c,t[2]=x-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,x=l*d;t[0]=h-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sb,e,rb)}lookAt(e,t,i){let s=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Js.crossVectors(i,ri),Js.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Js.crossVectors(i,ri)),Js.normalize(),qc.crossVectors(ri,Js),s[0]=Js.x,s[4]=qc.x,s[8]=ri.x,s[1]=Js.y,s[5]=qc.y,s[9]=ri.y,s[2]=Js.z,s[6]=qc.z,s[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],v=i[7],y=i[11],T=i[15],P=s[0],D=s[4],I=s[8],w=s[12],R=s[1],A=s[5],B=s[9],_=s[13],E=s[2],L=s[6],N=s[10],O=s[14],H=s[3],j=s[7],$=s[11],ee=s[15];return r[0]=o*P+a*R+c*E+l*H,r[4]=o*D+a*A+c*L+l*j,r[8]=o*I+a*B+c*N+l*$,r[12]=o*w+a*_+c*O+l*ee,r[1]=u*P+d*R+h*E+f*H,r[5]=u*D+d*A+h*L+f*j,r[9]=u*I+d*B+h*N+f*$,r[13]=u*w+d*_+h*O+f*ee,r[2]=g*P+x*R+m*E+p*H,r[6]=g*D+x*A+m*L+p*j,r[10]=g*I+x*B+m*N+p*$,r[14]=g*w+x*_+m*O+p*ee,r[3]=b*P+v*R+y*E+T*H,r[7]=b*D+v*A+y*L+T*j,r[11]=b*I+v*B+y*N+T*$,r[15]=b*w+v*_+y*O+T*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*a*h+i*l*h+s*a*f-i*c*f)+x*(+t*c*f-t*l*h+r*o*h-s*o*f+s*l*u-r*c*u)+m*(+t*l*d-t*a*f-r*o*d+i*o*f+r*a*u-i*l*u)+p*(-s*a*u-t*c*d+t*a*h+s*o*d-i*o*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=d*m*l-x*h*l+x*c*f-a*m*f-d*c*p+a*h*p,v=g*h*l-u*m*l-g*c*f+o*m*f+u*c*p-o*h*p,y=u*x*l-g*d*l+g*a*f-o*x*f-u*a*p+o*d*p,T=g*d*c-u*x*c-g*a*h+o*x*h+u*a*m-o*d*m,P=t*b+i*v+s*y+r*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/P;return e[0]=b*D,e[1]=(x*h*r-d*m*r-x*s*f+i*m*f+d*s*p-i*h*p)*D,e[2]=(a*m*r-x*c*r+x*s*l-i*m*l-a*s*p+i*c*p)*D,e[3]=(d*c*r-a*h*r-d*s*l+i*h*l+a*s*f-i*c*f)*D,e[4]=v*D,e[5]=(u*m*r-g*h*r+g*s*f-t*m*f-u*s*p+t*h*p)*D,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*D,e[7]=(o*h*r-u*c*r+u*s*l-t*h*l-o*s*f+t*c*f)*D,e[8]=y*D,e[9]=(g*d*r-u*x*r-g*i*f+t*x*f+u*i*p-t*d*p)*D,e[10]=(o*x*r-g*a*r+g*i*l-t*x*l-o*i*p+t*a*p)*D,e[11]=(u*a*r-o*d*r-u*i*l+t*d*l+o*i*f-t*a*f)*D,e[12]=T*D,e[13]=(u*x*s-g*d*s+g*i*h-t*x*h-u*i*m+t*d*m)*D,e[14]=(g*a*s-o*x*s-g*i*c+t*x*c+o*i*m-t*a*m)*D,e[15]=(o*d*s-u*a*s+u*i*c-t*d*c-o*i*h+t*a*h)*D,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,g=r*d,x=o*u,m=o*d,p=a*d,b=c*l,v=c*u,y=c*d,T=i.x,P=i.y,D=i.z;return s[0]=(1-(x+p))*T,s[1]=(f+y)*T,s[2]=(g-v)*T,s[3]=0,s[4]=(f-y)*P,s[5]=(1-(h+p))*P,s[6]=(m+b)*P,s[7]=0,s[8]=(g+v)*D,s[9]=(m-b)*D,s[10]=(1-(h+x))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ho.set(s[0],s[1],s[2]).length(),o=Ho.set(s[4],s[5],s[6]).length(),a=Ho.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bi.copy(this);let l=1/r,u=1/o,d=1/a;return Bi.elements[0]*=l,Bi.elements[1]*=l,Bi.elements[2]*=l,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=d,Bi.elements[9]*=d,Bi.elements[10]*=d,t.setFromRotationMatrix(Bi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ui,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ui)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ml)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ui,c=!1){let l=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ui)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ml)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ho=new F,Bi=new Be,sb=new F(0,0,0),rb=new F(1,1,1),Js=new F,qc=new F,ri=new F,Dg=new Be,Bg=new _n,ai=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bg.setFromEuler(this),this.setFromQuaternion(Bg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ob=0,Ng=new F,Go=new _n,Ss=new Be,Yc=new F,tl=new F,ab=new F,lb=new _n,Fg=new F(1,0,0),Ug=new F(0,1,0),Og=new F(0,0,1),zg={type:"added"},cb={type:"removed"},Vo={type:"childadded",child:null},Jh={type:"childremoved",child:null},Gt=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new ai,i=new _n,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new et}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Go.setFromAxisAngle(e,t),this.quaternion.multiply(Go),this}rotateOnWorldAxis(e,t){return Go.setFromAxisAngle(e,t),this.quaternion.premultiply(Go),this}rotateX(e){return this.rotateOnAxis(Fg,e)}rotateY(e){return this.rotateOnAxis(Ug,e)}rotateZ(e){return this.rotateOnAxis(Og,e)}translateOnAxis(e,t){return Ng.copy(e).applyQuaternion(this.quaternion),this.position.add(Ng.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fg,e)}translateY(e){return this.translateOnAxis(Ug,e)}translateZ(e){return this.translateOnAxis(Og,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yc.copy(e):Yc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(tl,Yc,this.up):Ss.lookAt(Yc,tl,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),Go.setFromRotationMatrix(Ss),this.quaternion.premultiply(Go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zg),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cb),Jh.child=e,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zg),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,e,ab),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,lb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new F(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new F,Ts=new F,$h=new F,As=new F,Wo=new F,Xo=new F,Hg=new F,Qh=new F,ef=new F,tf=new F,nf=new yt,sf=new yt,rf=new yt,es=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ni.subVectors(e,t),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ni.subVectors(s,t),Ts.subVectors(i,t),$h.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(Ts),c=Ni.dot($h),l=Ts.dot(Ts),u=Ts.dot($h),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,As)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,As.x),c.addScaledVector(o,As.y),c.addScaledVector(a,As.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return nf.setScalar(0),sf.setScalar(0),rf.setScalar(0),nf.fromBufferAttribute(e,t),sf.fromBufferAttribute(e,i),rf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(nf,r.x),o.addScaledVector(sf,r.y),o.addScaledVector(rf,r.z),o}static isFrontFacing(e,t,i,s){return Ni.subVectors(i,t),Ts.subVectors(e,t),Ni.cross(Ts).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Ni.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Wo.subVectors(s,i),Xo.subVectors(r,i),Qh.subVectors(e,i);let c=Wo.dot(Qh),l=Xo.dot(Qh);if(c<=0&&l<=0)return t.copy(i);ef.subVectors(e,s);let u=Wo.dot(ef),d=Xo.dot(ef);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Wo,o);tf.subVectors(e,r);let f=Wo.dot(tf),g=Xo.dot(tf);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Xo,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Hg.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Hg,a);let p=1/(m+x+h);return o=x*p,a=h*p,t.copy(i).addScaledVector(Wo,o).addScaledVector(Xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},jc={h:0,s:0,l:0};function of(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var _e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Zf(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=of(o,r,e+1/3),this.g=of(o,r,e),this.b=of(o,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=rx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return dt.workingToColorSpace(Bn.copy(this),e),Math.round(nt(Bn.r*255,0,255))*65536+Math.round(nt(Bn.g*255,0,255))*256+Math.round(nt(Bn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Jt){dt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,s=Bn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL($s),this.setHSL($s.h+e,$s.s+t,$s.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($s),e.getHSL(jc);let i=ul($s.h,jc.h,t),s=ul($s.s,jc.s,t),r=ul($s.l,jc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new _e;_e.NAMES=rx;var ub=0,En=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Fr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yu,this.blendDst=bu,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fr&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yu&&(i.blendSrc=this.blendSrc),this.blendDst!==bu&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends En{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var rn=new F,Kc=new pe,db=0,Ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:db++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Kc.fromBufferAttribute(this,t),Kc.applyMatrix3(e),this.setXY(t,Kc.x,Kc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vu&&(e.usage=this.usage),e}};var xl=class extends Ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var _l=class extends Ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},hb=0,mi=new Be,af=new Gt,qo=new F,oi=new an,nl=new an,xn=new F,ht=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jf(e)?_l:xl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qo).negate(),this.translate(qo.x,qo.y,qo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];oi.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];nl.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(oi.min,nl.min),oi.expandByPoint(xn),xn.addVectors(oi.max,nl.max),oi.expandByPoint(xn)):(oi.expandByPoint(nl.min),oi.expandByPoint(nl.max))}oi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)xn.fromBufferAttribute(a,l),c&&(qo.fromBufferAttribute(e,l),xn.add(qo)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new F,c[I]=new F;let l=new F,u=new F,d=new F,h=new pe,f=new pe,g=new pe,x=new F,m=new F;function p(I,w,R){l.fromBufferAttribute(i,I),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,R),h.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,R),u.sub(l),d.sub(l),f.sub(h),g.sub(h);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(A),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(A),a[I].add(x),a[w].add(x),a[R].add(x),c[I].add(m),c[w].add(m),c[R].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,w=b.length;I<w;++I){let R=b[I],A=R.start,B=R.count;for(let _=A,E=A+B;_<E;_+=3)p(e.getX(_+0),e.getX(_+1),e.getX(_+2))}let v=new F,y=new F,T=new F,P=new F;function D(I){T.fromBufferAttribute(s,I),P.copy(T);let w=a[I];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(P,w);let A=y.dot(c[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,A)}for(let I=0,w=b.length;I<w;++I){let R=b[I],A=R.start,B=R.count;for(let _=A,E=A+B;_<E;_+=3)D(e.getX(_+0)),D(e.getX(_+1)),D(e.getX(_+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,d=new F;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new Ht(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gg=new Be,Br=new gi,Zc=new An,Vg=new F,Jc=new F,$c=new F,Qc=new F,lf=new F,eu=new F,Wg=new F,tu=new F,wt=class extends Gt{constructor(e=new ht,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){eu.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(lf.fromBufferAttribute(d,e),o?eu.addScaledVector(lf,u):eu.addScaledVector(lf.sub(t),u))}t.add(eu)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zc.copy(i.boundingSphere),Zc.applyMatrix4(r),Br.copy(e.ray).recast(e.near),!(Zc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Zc,Vg)===null||Br.origin.distanceToSquared(Vg)>(e.far-e.near)**2))&&(Gg.copy(r).invert(),Br.copy(e.ray).applyMatrix4(Gg),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,T=v;y<T;y+=3){let P=a.getX(y),D=a.getX(y+1),I=a.getX(y+2);s=nu(this,p,e,i,l,u,d,P,D,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);s=nu(this,o,e,i,l,u,d,b,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,T=v;y<T;y+=3){let P=y,D=y+1,I=y+2;s=nu(this,p,e,i,l,u,d,P,D,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,v=m+1,y=m+2;s=nu(this,o,e,i,l,u,d,b,v,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fb(n,e,t,i,s,r,o,a){let c;if(e.side===Rn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===zi,a),c===null)return null;tu.copy(a),tu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(tu);return l<t.near||l>t.far?null:{distance:l,point:tu.clone(),object:n}}function nu(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Jc),n.getVertexPosition(c,$c),n.getVertexPosition(l,Qc);let u=fb(n,e,t,i,Jc,$c,Qc,Wg);if(u){let d=new F;es.getBarycoord(Wg,Jc,$c,Qc,d),s&&(u.uv=es.getInterpolatedAttribute(s,a,c,l,d,new pe)),r&&(u.uv1=es.getInterpolatedAttribute(r,a,c,l,d,new pe)),o&&(u.normal=es.getInterpolatedAttribute(o,a,c,l,d,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new F,materialIndex:0};es.getNormal(Jc,$c,Qc,h.normal),u.face=h,u.barycoord=d}return u}var ln=class n extends ht{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(d,2));function g(x,m,p,b,v,y,T,P,D,I,w){let R=y/D,A=T/I,B=y/2,_=T/2,E=P/2,L=D+1,N=I+1,O=0,H=0,j=new F;for(let $=0;$<N;$++){let ee=$*A-_;for(let Z=0;Z<L;Z++){let se=Z*R-B;j[x]=se*b,j[m]=ee*v,j[p]=E,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=P>0?1:-1,u.push(j.x,j.y,j.z),d.push(Z/D),d.push(1-$/I),O+=1}}for(let $=0;$<I;$++)for(let ee=0;ee<D;ee++){let Z=h+ee+L*$,se=h+ee+L*($+1),oe=h+(ee+1)+L*($+1),he=h+(ee+1)+L*$;c.push(Z,se,he),c.push(se,oe,he),H+=6}a.addGroup(f,H,w),f+=H,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function no(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Nn(n){let e={};for(let t=0;t<n.length;t++){let i=no(n[t]);for(let s in i)e[s]=i[s]}return e}function pb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $f(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var ox={clone:no,merge:Nn},mb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends En{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mb,this.fragmentShader=gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=no(e.uniforms),this.uniformsGroups=pb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yl=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qs=new F,Xg=new pe,qg=new pe,on=class extends yl{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qs.x,Qs.y).multiplyScalar(-e/Qs.z)}getViewSize(e,t){return this.getViewBounds(e,Xg,qg),t.subVectors(qg,Xg)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ta*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yo=-90,jo=1,Tu=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Yo,jo,e,t);s.layers=this.layers,this.add(s);let r=new on(Yo,jo,e,t);r.layers=this.layers,this.add(r);let o=new on(Yo,jo,e,t);o.layers=this.layers,this.add(o);let a=new on(Yo,jo,e,t);a.layers=this.layers,this.add(a);let c=new on(Yo,jo,e,t);c.layers=this.layers,this.add(c);let l=new on(Yo,jo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ml)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bl=class extends un{constructor(e=[],t=eo,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Au=class extends rs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new bl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ln(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:no(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Fs});r.uniforms.tEquirect.value=t;let o=new wt(s,r),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Xn),new Tu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},gt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xb={type:"move"},la=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xb)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ca=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vu,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new F,nr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=At(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Fi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=At(t,this.array),i=At(i,this.array),s=At(s,this.array),r=At(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vr=class extends En{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ko,il=new F,Zo=new F,Jo=new F,$o=new pe,sl=new pe,ax=new Be,iu=new F,rl=new F,su=new F,Yg=new pe,cf=new pe,jg=new pe,ua=class extends Gt{constructor(e=new Vr){if(super(),this.isSprite=!0,this.type="Sprite",Ko===void 0){Ko=new ht;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Gr(t,5);Ko.setIndex([0,1,2,0,2,3]),Ko.setAttribute("position",new nr(i,3,0,!1)),Ko.setAttribute("uv",new nr(i,2,3,!1))}this.geometry=Ko,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zo.setFromMatrixScale(this.matrixWorld),ax.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zo.multiplyScalar(-Jo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ru(iu.set(-.5,-.5,0),Jo,o,Zo,s,r),ru(rl.set(.5,-.5,0),Jo,o,Zo,s,r),ru(su.set(.5,.5,0),Jo,o,Zo,s,r),Yg.set(0,0),cf.set(1,0),jg.set(1,1);let a=e.ray.intersectTriangle(iu,rl,su,!1,il);if(a===null&&(ru(rl.set(-.5,.5,0),Jo,o,Zo,s,r),cf.set(0,1),a=e.ray.intersectTriangle(iu,su,rl,!1,il),a===null))return;let c=e.ray.origin.distanceTo(il);c<e.near||c>e.far||t.push({distance:c,point:il.clone(),uv:es.getInterpolation(il,iu,rl,su,Yg,cf,jg,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ru(n,e,t,i,s,r){$o.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(sl.x=r*$o.x-s*$o.y,sl.y=s*$o.x+r*$o.y):sl.copy($o),n.copy(e),n.x+=sl.x,n.y+=sl.y,n.applyMatrix4(ax)}var Kg=new F,Zg=new yt,Jg=new yt,_b=new F,$g=new Be,ou=new F,uf=new An,Qg=new Be,df=new gi,vl=class extends wt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vf,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ou),this.boundingBox.expandByPoint(ou)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new An),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ou),this.boundingSphere.expandByPoint(ou)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uf.copy(this.boundingSphere),uf.applyMatrix4(s),e.ray.intersectsSphere(uf)!==!1&&(Qg.copy(s).invert(),df.copy(e.ray).applyMatrix4(Qg),!(this.boundingBox!==null&&df.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,df)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===X0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Zg.fromBufferAttribute(s.attributes.skinIndex,e),Jg.fromBufferAttribute(s.attributes.skinWeight,e),Kg.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Jg.getComponent(r);if(o!==0){let a=Zg.getComponent(r);$g.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(_b.copy(Kg).applyMatrix4($g),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},da=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ml=class extends un{constructor(e=null,t=1,i=1,s,r,o,a,c,l=$t,u=$t,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},e0=new Be,yb=new Be,wl=class n{constructor(e=[],t=[]){this.uuid=Oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Be;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yb;e0.multiplyMatrices(a,t[r]),e0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ml(t,e,e,ui,yi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new da),this.bones.push(o),this.boneInverses.push(new Be().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},ir=class extends Ht{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qo=new Be,t0=new Be,au=[],n0=new an,bb=new Be,ol=new wt,al=new An,li=class extends wt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qo),n0.copy(e.boundingBox).applyMatrix4(Qo),this.boundingBox.union(n0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qo),al.copy(e.boundingSphere).applyMatrix4(Qo),this.boundingSphere.union(al)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(i),e.ray.intersectsSphere(al)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qo),t0.multiplyMatrices(i,Qo),ol.matrixWorld=t0,ol.raycast(e,au);for(let o=0,a=au.length;o<a;o++){let c=au[o];c.instanceId=r,c.object=this,t.push(c)}au.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ml(new Float32Array(s*this.count),s,this.count,rd,yi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hf=new F,vb=new F,Mb=new et,Wn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hf.subVectors(i,t).cross(vb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Mb.getNormalMatrix(e),s=this.coplanarPoint(hf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nr=new An,wb=new pe(.5,.5),lu=new F,sr=class{constructor(e=new Wn,t=new Wn,i=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],v=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-o,f-u,p-g,T-b).normalize(),s[1].setComponents(l+o,f+u,p+g,T+b).normalize(),s[2].setComponents(l+a,f+d,p+x,T+v).normalize(),s[3].setComponents(l-a,f-d,p-x,T-v).normalize(),i)s[4].setComponents(c,h,m,y).normalize(),s[5].setComponents(l-c,f-h,p-m,T-y).normalize();else if(s[4].setComponents(l-c,f-h,p-m,T-y).normalize(),t===Ui)s[5].setComponents(l+c,f+h,p+m,T+y).normalize();else if(t===ml)s[5].setComponents(c,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=wb.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(lu.x=s.normal.x>0?e.max.x:e.min.x,lu.y=s.normal.y>0?e.max.y:e.min.y,lu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rr=class extends En{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Eu=new F,Cu=new F,i0=new Be,ll=new gi,cu=new An,ff=new F,s0=new F,Wr=class extends Gt{constructor(e=new ht,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Eu.fromBufferAttribute(t,s-1),Cu.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Eu.distanceTo(Cu);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cu.copy(i.boundingSphere),cu.applyMatrix4(s),cu.radius+=r,e.ray.intersectsSphere(cu)===!1)return;i0.copy(s).invert(),ll.copy(e.ray).applyMatrix4(i0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),b=u.getX(x+1),v=uu(this,e,ll,c,p,b,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=uu(this,e,ll,c,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=uu(this,e,ll,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=uu(this,e,ll,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uu(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Eu.fromBufferAttribute(a,s),Cu.fromBufferAttribute(a,r),t.distanceSqToSegment(Eu,Cu,ff,s0)>i)return;ff.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ff);if(!(l<e.near||l>e.far))return{distance:l,point:s0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var r0=new F,o0=new F,Ps=class extends Wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)r0.fromBufferAttribute(t,s),o0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+r0.distanceTo(o0);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xr=class extends Wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ha=class extends En{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},a0=new Be,Tf=new gi,du=new An,hu=new F,qr=class extends Gt{constructor(e=new ht,t=new ha){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),du.copy(i.boundingSphere),du.applyMatrix4(s),du.radius+=r,e.ray.intersectsSphere(du)===!1)return;a0.copy(s).invert(),Tf.copy(e.ray).applyMatrix4(a0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,x=f;g<x;g++){let m=l.getX(g);hu.fromBufferAttribute(d,m),l0(hu,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,x=f;g<x;g++)hu.fromBufferAttribute(d,g),l0(hu,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function l0(n,e,t,i,s,r,o){let a=Tf.distanceSqToPoint(n);if(a<t){let c=new F;Tf.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Yr=class extends un{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sl=class extends un{constructor(e,t,i=ur,s,r,o,a=$t,c=$t,l,u=sa,d=1){if(u!==sa&&u!==va)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tl=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var jr=class n extends ht{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new F,u=new pe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=i+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ci=class n extends ht{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2));function b(){let y=new F,T=new F,P=0,D=(t-e)/i;for(let I=0;I<=r;I++){let w=[],R=I/r,A=R*(t-e)+e;for(let B=0;B<=s;B++){let _=B/s,E=_*c+a,L=Math.sin(E),N=Math.cos(E);T.x=A*L,T.y=-R*i+m,T.z=A*N,d.push(T.x,T.y,T.z),y.set(L,D,N).normalize(),h.push(y.x,y.y,y.z),f.push(_,1-R),w.push(g++)}x.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let R=x[w][I],A=x[w+1][I],B=x[w+1][I+1],_=x[w][I+1];(e>0||w!==0)&&(u.push(R,A,_),P+=3),(t>0||w!==r-1)&&(u.push(A,B,_),P+=3)}l.addGroup(p,P,0),p+=P}function v(y){let T=g,P=new pe,D=new F,I=0,w=y===!0?e:t,R=y===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),g++;let A=g;for(let B=0;B<=s;B++){let E=B/s*c+a,L=Math.cos(E),N=Math.sin(E);D.x=w*N,D.y=m*R,D.z=w*L,d.push(D.x,D.y,D.z),h.push(0,R,0),P.x=L*.5+.5,P.y=N*.5*R+.5,f.push(P.x,P.y),g++}for(let B=0;B<s;B++){let _=T+B,E=A+B;y===!0?u.push(E,E+1,_):u.push(E+1,E,_),I+=3}l.addGroup(p,I,y===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Kr=class n extends ci{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fu=new F,pu=new F,pf=new F,mu=new es,Al=class extends ht{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ta*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=mu;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),mu.getNormal(pf),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let v=(b+1)%3,y=d[b],T=d[v],P=mu[u[b]],D=mu[u[v]],I=`${y}_${T}`,w=`${T}_${y}`;w in h&&h[w]?(pf.dot(h[w].normal)<=r&&(f.push(P.x,P.y,P.z),f.push(D.x,D.y,D.z)),h[w]=null):I in h||(h[I]={index0:l[b],index1:l[v],normal:pf.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:m}=h[g];fu.fromBufferAttribute(a,x),pu.fromBufferAttribute(a,m),f.push(fu.x,fu.y,fu.z),f.push(pu.x,pu.y,pu.z)}this.setAttribute("position",new $e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],h=i[s+1]-u,f=(o-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new pe:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],o=[],a=new F,c=new Be;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(nt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(nt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},El=class extends xi{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ru=class extends El{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let h=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;h*=u,f*=u,s(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var gu=new F,mf=new Qf,gf=new Qf,xf=new Qf,fa=class extends xi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(gu.subVectors(s[0],s[1]).add(s[0]),l=gu);let d=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(gu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),mf.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,g,x,m),gf.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,g,x,m),xf.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(mf.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),gf.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),xf.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return i.set(mf.calc(c),gf.calc(c),xf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function c0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function Sb(n,e){let t=1-n;return t*t*e}function Tb(n,e){return 2*(1-n)*n*e}function Ab(n,e){return n*n*e}function dl(n,e,t,i){return Sb(n,e)+Tb(n,t)+Ab(n,i)}function Eb(n,e){let t=1-n;return t*t*t*e}function Cb(n,e){let t=1-n;return 3*t*t*n*e}function Rb(n,e){return 3*(1-n)*n*n*e}function Pb(n,e){return n*n*n*e}function hl(n,e,t,i,s){return Eb(n,e)+Cb(n,t)+Rb(n,i)+Pb(n,s)}var Pu=class extends xi{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hl(e,s.x,r.x,o.x,a.x),hl(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lu=class extends xi{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(hl(e,s.x,r.x,o.x,a.x),hl(e,s.y,r.y,o.y,a.y),hl(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Iu=class extends xi{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ku=class extends xi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Du=class extends xi{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(dl(e,s.x,r.x,o.x),dl(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends xi{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(dl(e,s.x,r.x,o.x),dl(e,s.y,r.y,o.y),dl(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bu=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(c0(a,c.x,l.x,u.x,d.x),c0(a,c.y,l.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Lb=Object.freeze({__proto__:null,ArcCurve:Ru,CatmullRomCurve3:fa,CubicBezierCurve:Pu,CubicBezierCurve3:Lu,EllipseCurve:El,LineCurve:Iu,LineCurve3:ku,QuadraticBezierCurve:Du,QuadraticBezierCurve3:Cl,SplineCurve:Bu});var _i=class n extends ht{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let b=p*h-o;for(let v=0;v<l;v++){let y=v*d-r;g.push(y,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let v=b+l*p,y=b+l*(p+1),T=b+1+l*(p+1),P=b+1+l*p;f.push(v,y,P),f.push(y,T,P)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Zr=class n extends ht{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=e,h=(t-e)/s,f=new F,g=new pe;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let b=p+m,v=b,y=b+i+1,T=b+i+2,P=b+1;a.push(v,y,P),a.push(y,T,P)}}this.setIndex(a),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Cn=class n extends ht{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new F,h=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let b=[],v=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let P=T/t;d.x=-e*Math.cos(s+P*r)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(s+P*r)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(P+y,1-v),b.push(l++)}u.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let v=u[p][b+1],y=u[p][b],T=u[p+1][b],P=u[p+1][b+1];(p!==0||o>0)&&f.push(v,y,P),(p!==i-1||c<Math.PI)&&f.push(y,T,P)}this.setIndex(f),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jr=class n extends ht{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new F,d=new F,h=new F;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rl=class n extends ht{constructor(e=new Cl(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,c=new F,l=new pe,u=new F,d=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new $e(d,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(f,2));function x(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),b(),p()}function m(v){u=e.getPointAt(v/t,u);let y=o.normals[v],T=o.binormals[v];for(let P=0;P<=s;P++){let D=P/s*Math.PI*2,I=Math.sin(D),w=-Math.cos(D);c.x=w*y.x+I*T.x,c.y=w*y.y+I*T.y,c.z=w*y.z+I*T.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=s;y++){let T=(s+1)*(v-1)+(y-1),P=(s+1)*v+(y-1),D=(s+1)*v+y,I=(s+1)*(v-1)+y;g.push(T,P,I),g.push(P,D,I)}}function b(){for(let v=0;v<=t;v++)for(let y=0;y<=s;y++)l.x=v/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Lb[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Ls=class extends En{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends Ls{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Pl=class extends En{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new _e(16777215),this.specular=new _e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Hi=class extends En{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ql,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Nu=class extends En{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Y0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fu=class extends En{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xu(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ib(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function u0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=n[a+c]}return s}function lx(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var Is=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Uu=class extends Is{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mf,endingEnd:Mf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wf:r=e,a=2*t-i;break;case Sf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wf:o=e,c=2*i-t;break;case Sf:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+b*o[l+T]+v*o[c+T]+y*o[d+T];return r}},Ou=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},zu=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xu(t,this.TimeBufferType),this.values=xu(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xu(e.times,Array),values:xu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case zr:t=this.InterpolantFactoryMethodLinear;break;case _u:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return zr;case this.InterpolantFactoryMethodSmooth:return _u}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ib(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_u,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=zr;var ks=class extends Jn{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Or;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};Ll.prototype.ValueTypeName="color";var os=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};os.prototype.ValueTypeName="number";var Hu=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)_n.slerpFlat(r,0,o,l-a,o,l,c);return r}},as=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Hu(this.times,this.values,this.getValueSize(),e)}};as.prototype.ValueTypeName="quaternion";as.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Jn{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Or;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Jn{constructor(e,t,i,s){super(e,t,i,s)}};ls.prototype.ValueTypeName="vector";var Il=class{constructor(e="",t=-1,i=[],s=q0){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(Bb(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(Jn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=kb(c);c=u0(c,1,u),l=u0(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new os(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(d,h,f,g,x){if(f.length!==0){let m=[],p=[];lx(f,m,p,g),m.length!==0&&x.push(new d(h,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let d=0;d<l.length;d++){let h=l[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let f={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)f[h[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let b=0;b!==h[g].morphTargets.length;++b){let v=h[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}s.push(new os(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[d].name+"]";i(ls,f+".position",h,"pos",s),i(as,f+".quaternion",h,"rot",s),i(ls,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Db(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return os;case"vector":case"vector2":case"vector3":case"vector4":return ls;case"color":return Ll;case"quaternion":return as;case"bool":case"boolean":return ks;case"string":return Ds}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Bb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Db(n.type);if(n.times===void 0){let t=[],i=[];lx(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var ns={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Gu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cx=new Gu,cs=class{constructor(e){this.manager=e!==void 0?e:cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es={},Af=class extends Error{constructor(e,t){super(e),this.response=t}},pa=class extends cs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ns.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Es[e]!==void 0){Es[e].push({onLoad:t,onProgress:i,onError:s});return}Es[e]=[],Es[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Es[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,x=0,m=new ReadableStream({start(p){b();function b(){d.read().then(({done:v,value:y})=>{if(v)p.close();else{x+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let P=0,D=u.length;P<D;P++){let I=u[P];I.onProgress&&I.onProgress(T)}p.enqueue(y),b()}},v=>{p.error(v)})}}});return new Response(m)}else throw new Af(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ns.add(`file:${e}`,l);let u=Es[e];delete Es[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Es[e];if(u===void 0)throw this.manager.itemError(e),l;delete Es[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ea=new WeakMap,Vu=class extends cs{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ns.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=ea.get(o);d===void 0&&(d=[],ea.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=ra("img");function c(){u(),t&&t(this);let d=ea.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}ea.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),ns.remove(`image:${e}`);let h=ea.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}ea.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ns.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var kl=class extends cs{constructor(e){super(e)}load(e,t,i,s){let r=new un,o=new Vu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},$r=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ma=class extends $r{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_f=new Be,d0=new F,h0=new F,Dl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;d0.setFromMatrixPosition(e.matrixWorld),t.position.copy(d0),h0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(h0),t.updateMatrixWorld(),_f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_f,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_f)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ef=class extends Dl{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Bl=class extends $r{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ef}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},f0=new Be,cl=new F,yf=new F,Cf=class extends Dl{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new yt(2,1,1,1),new yt(0,1,1,1),new yt(3,1,1,1),new yt(1,1,1,1),new yt(3,0,1,1),new yt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),cl.setFromMatrixPosition(e.matrixWorld),i.position.copy(cl),yf.copy(i.position),yf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(yf),i.updateMatrixWorld(),s.makeTranslation(-cl.x,-cl.y,-cl.z),f0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(f0,i.coordinateSystem,i.reversedDepth)}},or=class extends $r{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Cf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Bs=class extends yl{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rf=class extends Dl{constructor(){super(new Bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends $r{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Rf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ns=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bf=new WeakMap,Nl=class extends cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ns.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(bf.has(o)===!0)s&&s(bf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ns.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),bf.set(c,l),ns.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ns.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wu=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ep="\\[\\]\\.:\\/",Nb=new RegExp("["+ep+"]","g"),tp="[^"+ep+"]",Fb="[^"+ep.replace("\\.","")+"]",Ub=/((?:WC+[\/:])*)/.source.replace("WC",tp),Ob=/(WCOD+)?/.source.replace("WCOD",Fb),zb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tp),Hb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tp),Gb=new RegExp("^"+Ub+Ob+zb+Hb+"$"),Vb=["material","materials","bones","map"],Pf=class{constructor(e,t,i){let s=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nb,"")}static parseTrackName(e){let t=Gb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Pf;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fT=new Float32Array(1);var p0=new Be,Fl=class{constructor(e,t,i=0,s=1/0){this.ray=new gi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return p0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(p0),this}intersectObject(e,t=!0,i=[]){return Lf(e,this,i,t),i.sort(m0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Lf(e[s],this,i,t);return i.sort(m0),i}};function m0(n,e){return n.distance-e.distance}function Lf(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Lf(r[o],e,t,!0)}}var ga=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ul=class extends ss{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function np(n,e,t,i){let s=Wb(i);switch(t){case Hf:return n*e;case rd:return n*e/s.components*s.byteLength;case od:return n*e/s.components*s.byteLength;case Vf:return n*e*2/s.components*s.byteLength;case ad:return n*e*2/s.components*s.byteLength;case Gf:return n*e*3/s.components*s.byteLength;case ui:return n*e*4/s.components*s.byteLength;case ld:return n*e*4/s.components*s.byteLength;case Hl:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vl:case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ud:case hd:return Math.max(n,16)*Math.max(e,8)/4;case cd:case dd:return Math.max(n,8)*Math.max(e,8)/2;case fd:case pd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _d:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Md:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case wd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Cd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Pd:case Ld:case Id:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kd:case Dd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bd:case Nd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wb(n){switch(n){case Vi:case Ff:return{byteLength:1,components:1};case _a:case Uf:case ya:return{byteLength:2,components:1};case id:case sd:return{byteLength:2,components:4};case ur:case nd:case yi:return{byteLength:4,components:1};case Of:case zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function kx(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function qb(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Yb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jb=`#ifdef USE_ALPHAHASH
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
#endif`,Kb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$b=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qb=`#ifdef USE_AOMAP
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
#endif`,ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
#endif`,nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ov=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gv=`#define PI 3.141592653589793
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
} // validated`,xv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_v=`vec3 transformedNormal = objectNormal;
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
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dv=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uv=`uniform bool receiveShadow;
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
#endif`,Ov=`#ifdef USE_ENVMAP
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
#endif`,zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wv=`PhysicalMaterial material;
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
#endif`,Xv=`struct PhysicalMaterial {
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
}`,qv=`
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n1=`#if defined( USE_POINTS_UV )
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
#endif`,i1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m1=`#ifdef USE_NORMALMAP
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
#endif`,g1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k1=`#ifdef USE_SKINNING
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
#endif`,D1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y1=`uniform sampler2D t2D;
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
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`#include <common>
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
}`,Q1=`#if DEPTH_PACKING == 3200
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
}`,eM=`#define DISTANCE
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
}`,tM=`#define DISTANCE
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
}`,nM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sM=`uniform float scale;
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
}`,rM=`uniform vec3 diffuse;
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
}`,oM=`#include <common>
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
}`,aM=`uniform vec3 diffuse;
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
}`,lM=`#define LAMBERT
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
}`,cM=`#define LAMBERT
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
}`,uM=`#define MATCAP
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
}`,dM=`#define MATCAP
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
}`,hM=`#define NORMAL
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
}`,fM=`#define NORMAL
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
}`,pM=`#define PHONG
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
}`,mM=`#define PHONG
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
}`,gM=`#define STANDARD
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
}`,xM=`#define STANDARD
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
}`,_M=`#define TOON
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
}`,yM=`#define TOON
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
}`,bM=`uniform float size;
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
}`,vM=`uniform vec3 diffuse;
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
}`,MM=`#include <common>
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
}`,wM=`uniform vec3 color;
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
}`,SM=`uniform float rotation;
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
}`,TM=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Yb,alphahash_pars_fragment:jb,alphamap_fragment:Kb,alphamap_pars_fragment:Zb,alphatest_fragment:Jb,alphatest_pars_fragment:$b,aomap_fragment:Qb,aomap_pars_fragment:ev,batching_pars_vertex:tv,batching_vertex:nv,begin_vertex:iv,beginnormal_vertex:sv,bsdfs:rv,iridescence_fragment:ov,bumpmap_pars_fragment:av,clipping_planes_fragment:lv,clipping_planes_pars_fragment:cv,clipping_planes_pars_vertex:uv,clipping_planes_vertex:dv,color_fragment:hv,color_pars_fragment:fv,color_pars_vertex:pv,color_vertex:mv,common:gv,cube_uv_reflection_fragment:xv,defaultnormal_vertex:_v,displacementmap_pars_vertex:yv,displacementmap_vertex:bv,emissivemap_fragment:vv,emissivemap_pars_fragment:Mv,colorspace_fragment:wv,colorspace_pars_fragment:Sv,envmap_fragment:Tv,envmap_common_pars_fragment:Av,envmap_pars_fragment:Ev,envmap_pars_vertex:Cv,envmap_physical_pars_fragment:Ov,envmap_vertex:Rv,fog_vertex:Pv,fog_pars_vertex:Lv,fog_fragment:Iv,fog_pars_fragment:kv,gradientmap_pars_fragment:Dv,lightmap_pars_fragment:Bv,lights_lambert_fragment:Nv,lights_lambert_pars_fragment:Fv,lights_pars_begin:Uv,lights_toon_fragment:zv,lights_toon_pars_fragment:Hv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Wv,lights_physical_pars_fragment:Xv,lights_fragment_begin:qv,lights_fragment_maps:Yv,lights_fragment_end:jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:$v,map_fragment:Qv,map_pars_fragment:e1,map_particle_fragment:t1,map_particle_pars_fragment:n1,metalnessmap_fragment:i1,metalnessmap_pars_fragment:s1,morphinstance_vertex:r1,morphcolor_vertex:o1,morphnormal_vertex:a1,morphtarget_pars_vertex:l1,morphtarget_vertex:c1,normal_fragment_begin:u1,normal_fragment_maps:d1,normal_pars_fragment:h1,normal_pars_vertex:f1,normal_vertex:p1,normalmap_pars_fragment:m1,clearcoat_normal_fragment_begin:g1,clearcoat_normal_fragment_maps:x1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:y1,opaque_fragment:b1,packing:v1,premultiplied_alpha_fragment:M1,project_vertex:w1,dithering_fragment:S1,dithering_pars_fragment:T1,roughnessmap_fragment:A1,roughnessmap_pars_fragment:E1,shadowmap_pars_fragment:C1,shadowmap_pars_vertex:R1,shadowmap_vertex:P1,shadowmask_pars_fragment:L1,skinbase_vertex:I1,skinning_pars_vertex:k1,skinning_vertex:D1,skinnormal_vertex:B1,specularmap_fragment:N1,specularmap_pars_fragment:F1,tonemapping_fragment:U1,tonemapping_pars_fragment:O1,transmission_fragment:z1,transmission_pars_fragment:H1,uv_pars_fragment:G1,uv_pars_vertex:V1,uv_vertex:W1,worldpos_vertex:X1,background_vert:q1,background_frag:Y1,backgroundCube_vert:j1,backgroundCube_frag:K1,cube_vert:Z1,cube_frag:J1,depth_vert:$1,depth_frag:Q1,distanceRGBA_vert:eM,distanceRGBA_frag:tM,equirect_vert:nM,equirect_frag:iM,linedashed_vert:sM,linedashed_frag:rM,meshbasic_vert:oM,meshbasic_frag:aM,meshlambert_vert:lM,meshlambert_frag:cM,meshmatcap_vert:uM,meshmatcap_frag:dM,meshnormal_vert:hM,meshnormal_frag:fM,meshphong_vert:pM,meshphong_frag:mM,meshphysical_vert:gM,meshphysical_frag:xM,meshtoon_vert:_M,meshtoon_frag:yM,points_vert:bM,points_frag:vM,shadow_vert:MM,shadow_frag:wM,sprite_vert:SM,sprite_frag:TM},xe={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},hs={basic:{uniforms:Nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new _e(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Nn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Nn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Nn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new _e(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Nn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Nn([xe.points,xe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Nn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Nn([xe.common,xe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Nn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Nn([xe.sprite,xe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Nn([xe.common,xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Nn([xe.lights,xe.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};hs.physical={uniforms:Nn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Fd={r:0,b:0,g:0},io=new ai,AM=new Be;function EM(n,e,t,i,s,r,o){let a=new _e(0),c=r===!0?0:1,l,u,d=null,h=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,T=g(v);T===null?p(a,c):T&&T.isColor&&(p(T,1),y=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===zl)?(u===void 0&&(u=new wt(new ln(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:no(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),io.copy(y.backgroundRotation),io.x*=-1,io.y*=-1,io.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(io.y*=-1,io.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(AM.makeRotationFromEuler(io)),u.material.toneMapped=dt.getTransfer(T.colorSpace)!==Et,(d!==T||h!==T.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new wt(new _i(2,2),new yn({name:"BackgroundMaterial",uniforms:no(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=dt.getTransfer(T.colorSpace)!==Et,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||h!==T.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=T,h=T.version,f=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(Fd,$f(n)),i.buffers.color.setClear(Fd.r,Fd.g,Fd.b,y,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:m,dispose:b}}function CM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,o=!1;function a(R,A,B,_,E){let L=!1,N=d(_,B,A);r!==N&&(r=N,l(r.object)),L=f(R,_,B,E),L&&g(R,_,B,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(R,A,B,_),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function u(R){return n.deleteVertexArray(R)}function d(R,A,B){let _=B.wireframe===!0,E=i[R.id];E===void 0&&(E={},i[R.id]=E);let L=E[A.id];L===void 0&&(L={},E[A.id]=L);let N=L[_];return N===void 0&&(N=h(c()),L[_]=N),N}function h(R){let A=[],B=[],_=[];for(let E=0;E<t;E++)A[E]=0,B[E]=0,_[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:B,attributeDivisors:_,object:R,attributes:{},index:null}}function f(R,A,B,_){let E=r.attributes,L=A.attributes,N=0,O=B.getAttributes();for(let H in O)if(O[H].location>=0){let $=E[H],ee=L[H];if(ee===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(ee=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(ee=R.instanceColor)),$===void 0||$.attribute!==ee||ee&&$.data!==ee.data)return!0;N++}return r.attributesNum!==N||r.index!==_}function g(R,A,B,_){let E={},L=A.attributes,N=0,O=B.getAttributes();for(let H in O)if(O[H].location>=0){let $=L[H];$===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&($=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&($=R.instanceColor));let ee={};ee.attribute=$,$&&$.data&&(ee.data=$.data),E[H]=ee,N++}r.attributes=E,r.attributesNum=N,r.index=_}function x(){let R=r.newAttributes;for(let A=0,B=R.length;A<B;A++)R[A]=0}function m(R){p(R,0)}function p(R,A){let B=r.newAttributes,_=r.enabledAttributes,E=r.attributeDivisors;B[R]=1,_[R]===0&&(n.enableVertexAttribArray(R),_[R]=1),E[R]!==A&&(n.vertexAttribDivisor(R,A),E[R]=A)}function b(){let R=r.newAttributes,A=r.enabledAttributes;for(let B=0,_=A.length;B<_;B++)A[B]!==R[B]&&(n.disableVertexAttribArray(B),A[B]=0)}function v(R,A,B,_,E,L,N){N===!0?n.vertexAttribIPointer(R,A,B,E,L):n.vertexAttribPointer(R,A,B,_,E,L)}function y(R,A,B,_){x();let E=_.attributes,L=B.getAttributes(),N=A.defaultAttributeValues;for(let O in L){let H=L[O];if(H.location>=0){let j=E[O];if(j===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(j=R.instanceColor)),j!==void 0){let $=j.normalized,ee=j.itemSize,Z=e.get(j);if(Z===void 0)continue;let se=Z.buffer,oe=Z.type,he=Z.bytesPerElement,W=oe===n.INT||oe===n.UNSIGNED_INT||j.gpuType===nd;if(j.isInterleavedBufferAttribute){let K=j.data,ie=K.stride,me=j.offset;if(K.isInstancedInterleavedBuffer){for(let te=0;te<H.locationSize;te++)p(H.location+te,K.meshPerAttribute);R.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let te=0;te<H.locationSize;te++)m(H.location+te);n.bindBuffer(n.ARRAY_BUFFER,se);for(let te=0;te<H.locationSize;te++)v(H.location+te,ee/H.locationSize,oe,$,ie*he,(me+ee/H.locationSize*te)*he,W)}else{if(j.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,j.meshPerAttribute);R.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);n.bindBuffer(n.ARRAY_BUFFER,se);for(let K=0;K<H.locationSize;K++)v(H.location+K,ee/H.locationSize,oe,$,ee*he,ee/H.locationSize*K*he,W)}}else if(N!==void 0){let $=N[O];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(H.location,$);break;case 3:n.vertexAttrib3fv(H.location,$);break;case 4:n.vertexAttrib4fv(H.location,$);break;default:n.vertexAttrib1fv(H.location,$)}}}}b()}function T(){I();for(let R in i){let A=i[R];for(let B in A){let _=A[B];for(let E in _)u(_[E].object),delete _[E];delete A[B]}delete i[R]}}function P(R){if(i[R.id]===void 0)return;let A=i[R.id];for(let B in A){let _=A[B];for(let E in _)u(_[E].object),delete _[E];delete A[B]}delete i[R.id]}function D(R){for(let A in i){let B=i[A];if(B[R.id]===void 0)continue;let _=B[R.id];for(let E in _)u(_[E].object),delete _[E];delete B[R.id]}}function I(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function RM(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function c(l,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function PM(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==ui&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let I=D===ya&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Vi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==yi&&!I)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:P}}function LM(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Wn,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let b=r?0:i,v=b*4,y=p.clippingState||null;c.value=y,y=u(g,h,v,f);for(let T=0;T!==v;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,b=h.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function IM(n){let e=new WeakMap;function t(o,a){return a===Qu?o.mapping=eo:a===ed&&(o.mapping=to),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Qu||a===ed)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Au(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Sa=4,ux=[.125,.215,.35,.446,.526,.582],oo=20,ip=new Bs,dx=new _e,sp=null,rp=0,op=0,ap=!1,ro=(1+Math.sqrt(5))/2,wa=1/ro,hx=[new F(-ro,wa,0),new F(ro,wa,0),new F(-wa,0,ro),new F(wa,0,ro),new F(0,ro,-wa),new F(0,ro,wa),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],kM=new F,zd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=kM}=r;sp=this._renderer.getRenderTarget(),rp=this._renderer.getActiveCubeFace(),op=this._renderer.getActiveMipmapLevel(),ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=px(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sp,rp,op),this._renderer.xr.enabled=ap,e.scissorTest=!1,Ud(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===eo||e.mapping===to?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sp=this._renderer.getRenderTarget(),rp=this._renderer.getActiveCubeFace(),op=this._renderer.getActiveMipmapLevel(),ap=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:ya,format:ui,colorSpace:Tn,depthBuffer:!1},s=fx(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fx(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=DM(r)),this._blurMaterial=BM(r,e,t)}return s}_compileMaterial(e){let t=new wt(this._lodPlanes[0],e);this._renderer.compile(t,ip)}_sceneToCubeUV(e,t,i,s,r){let c=new on(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(dx),d.toneMapping=Us,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));let x=new Ct({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),m=new wt(new ln,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(dx),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;Ud(s,y*T,v>2?T:0,T,T),d.setRenderTarget(s),p&&d.render(m,c),d.render(e,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===eo||e.mapping===to;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=px());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new wt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ud(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ip)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=hx[(s-r-1)%hx.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new wt(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*oo-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):oo;m>oo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oo}`);let p=[],b=0;for(let D=0;D<oo;++D){let I=D/x,w=Math.exp(-I*I/2);p.push(w),D===0?b+=w:D<m&&(b+=2*w)}for(let D=0;D<p.length;D++)p[D]=p[D]/b;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-i;let y=this._sizeLods[s],T=3*y*(s>v-Sa?s-v+Sa:0),P=4*(this._cubeSize-y);Ud(t,T,P,3*y,2*y),c.setRenderTarget(t),c.render(d,ip)}};function DM(n){let e=[],t=[],i=[],s=n,r=n-Sa+1+ux.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Sa?c=ux[o-n+Sa-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),v=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let P=0;P<f;P++){let D=P%3*2/3-1,I=P>2?0:-1,w=[D,I,0,D+2/3,I,0,D+2/3,I+1,0,D,I,0,D+2/3,I+1,0,D,I+1,0];b.set(w,x*g*P),v.set(h,m*g*P);let R=[P,P,P,P,P,P];y.set(R,p*g*P)}let T=new ht;T.setAttribute("position",new Ht(b,x)),T.setAttribute("uv",new Ht(v,m)),T.setAttribute("faceIndex",new Ht(y,p)),e.push(T),s>Sa&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function fx(n,e,t){let i=new rs(n,e,t);return i.texture.mapping=zl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ud(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function BM(n,e,t){let i=new Float32Array(oo),s=new F(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:oo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xp(),fragmentShader:`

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
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function px(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xp(),fragmentShader:`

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
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function mx(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fs,depthTest:!1,depthWrite:!1})}function xp(){return`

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
	`}function NM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Qu||c===ed,u=c===eo||c===to;if(l||u){let d=e.get(a),h=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new zd(n)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new zd(n)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function FM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&oa("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function UM(n,e,t,i){let s={},r=new WeakMap;function o(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(d,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function l(d){let h=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,y=b.length;v<y;v+=3){let T=b[v+0],P=b[v+1],D=b[v+2];h.push(T,P,P,D,D,T)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let T=v+0,P=v+1,D=v+2;h.push(T,P,P,D,D,T)}}else return;let m=new(Jf(h)?_l:xl)(h,1);m.version=x;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function OM(n,e,t){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*o),t.update(f,i,1)}function l(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,h*o,g),t.update(f,i,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(h,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,h,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*x[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function zM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function HM(n,e,t){let i=new WeakMap,s=new yt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let w=function(){D.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let P=new Float32Array(y*T*4*d),D=new gl(P,y,T,d);D.type=yi,D.needsUpdate=!0;let I=v*4;for(let R=0;R<d;R++){let A=m[R],B=p[R],_=b[R],E=y*T*4*R;for(let L=0;L<A.count;L++){let N=L*I;f===!0&&(s.fromBufferAttribute(A,L),P[E+N+0]=s.x,P[E+N+1]=s.y,P[E+N+2]=s.z,P[E+N+3]=0),g===!0&&(s.fromBufferAttribute(B,L),P[E+N+4]=s.x,P[E+N+5]=s.y,P[E+N+6]=s.z,P[E+N+7]=0),x===!0&&(s.fromBufferAttribute(_,L),P[E+N+8]=s.x,P[E+N+9]=s.y,P[E+N+10]=s.z,P[E+N+11]=_.itemSize===4?s.w:1)}}h={count:d,texture:D,size:new pe(y,T)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function GM(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Dx=new un,gx=new Sl(1,1),Bx=new gl,Nx=new Su,Fx=new bl,xx=[],_x=[],yx=new Float32Array(16),bx=new Float32Array(9),vx=new Float32Array(4);function Aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=xx[s];if(r===void 0&&(r=new Float32Array(s),xx[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hd(n,e){let t=_x[e];t===void 0&&(t=new Int32Array(e),_x[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function VM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function XM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function qM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function YM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,i))return;vx.set(i),n.uniformMatrix2fv(this.addr,!1,vx),hn(t,i)}}function jM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,i))return;bx.set(i),n.uniformMatrix3fv(this.addr,!1,bx),hn(t,i)}}function KM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(dn(t,i))return;yx.set(i),n.uniformMatrix4fv(this.addr,!1,yx),hn(t,i)}}function ZM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function JM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function $M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function QM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function ew(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function sw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(gx.compareFunction=Yf,r=gx):r=Dx,t.setTexture2D(e||r,s)}function rw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Nx,s)}function ow(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Fx,s)}function aw(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bx,s)}function lw(n){switch(n){case 5126:return VM;case 35664:return WM;case 35665:return XM;case 35666:return qM;case 35674:return YM;case 35675:return jM;case 35676:return KM;case 5124:case 35670:return ZM;case 35667:case 35671:return JM;case 35668:case 35672:return $M;case 35669:case 35673:return QM;case 5125:return ew;case 36294:return tw;case 36295:return nw;case 36296:return iw;case 35678:case 36198:case 36298:case 36306:case 35682:return sw;case 35679:case 36299:case 36307:return rw;case 35680:case 36300:case 36308:case 36293:return ow;case 36289:case 36303:case 36311:case 36292:return aw}}function cw(n,e){n.uniform1fv(this.addr,e)}function uw(n,e){let t=Aa(e,this.size,2);n.uniform2fv(this.addr,t)}function dw(n,e){let t=Aa(e,this.size,3);n.uniform3fv(this.addr,t)}function hw(n,e){let t=Aa(e,this.size,4);n.uniform4fv(this.addr,t)}function fw(n,e){let t=Aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function pw(n,e){let t=Aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mw(n,e){let t=Aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gw(n,e){n.uniform1iv(this.addr,e)}function xw(n,e){n.uniform2iv(this.addr,e)}function _w(n,e){n.uniform3iv(this.addr,e)}function yw(n,e){n.uniform4iv(this.addr,e)}function bw(n,e){n.uniform1uiv(this.addr,e)}function vw(n,e){n.uniform2uiv(this.addr,e)}function Mw(n,e){n.uniform3uiv(this.addr,e)}function ww(n,e){n.uniform4uiv(this.addr,e)}function Sw(n,e,t){let i=this.cache,s=e.length,r=Hd(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Dx,r[o])}function Tw(n,e,t){let i=this.cache,s=e.length,r=Hd(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nx,r[o])}function Aw(n,e,t){let i=this.cache,s=e.length,r=Hd(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Fx,r[o])}function Ew(n,e,t){let i=this.cache,s=e.length,r=Hd(t,s);dn(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bx,r[o])}function Cw(n){switch(n){case 5126:return cw;case 35664:return uw;case 35665:return dw;case 35666:return hw;case 35674:return fw;case 35675:return pw;case 35676:return mw;case 5124:case 35670:return gw;case 35667:case 35671:return xw;case 35668:case 35672:return _w;case 35669:case 35673:return yw;case 5125:return bw;case 36294:return vw;case 36295:return Mw;case 36296:return ww;case 35678:case 36198:case 36298:case 36306:case 35682:return Sw;case 35679:case 36299:case 36307:return Tw;case 35680:case 36300:case 36308:case 36293:return Aw;case 36289:case 36303:case 36311:case 36292:return Ew}}var cp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=lw(t.type)}},up=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cw(t.type)}},dp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},lp=/(\w+)(\])?(\[|\.)?/g;function Mx(n,e){n.seq.push(e),n.map[e.id]=e}function Rw(n,e,t){let i=n.name,s=i.length;for(lp.lastIndex=0;;){let r=lp.exec(i),o=lp.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Mx(t,l===void 0?new cp(a,n,e):new up(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new dp(a),Mx(t,d)),t=d}}}var Ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Rw(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function wx(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Pw=37297,Lw=0;function Iw(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Sx=new et;function kw(n){dt._getMatrix(Sx,dt.workingColorSpace,n);let e=`mat3( ${Sx.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case fl:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tx(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Iw(n.getShaderSource(e),a)}else return r}function Dw(n,e){let t=kw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Bw(n,e){let t;switch(e){case U0:t="Linear";break;case O0:t="Reinhard";break;case z0:t="Cineon";break;case H0:t="ACESFilmic";break;case V0:t="AgX";break;case W0:t="Neutral";break;case G0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Od=new F;function Nw(){dt.getLuminanceCoefficients(Od);let n=Od.x.toFixed(4),e=Od.y.toFixed(4),t=Od.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jl).join(`
`)}function Uw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ow(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function jl(n){return n!==""}function Ax(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ex(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zw=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(n){return n.replace(zw,Gw)}var Hw=new Map;function Gw(n,e){let t=rt[e];if(t===void 0){let i=Hw.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hp(t)}var Vw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cx(n){return n.replace(Vw,Ww)}function Ww(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rx(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Xw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===us&&(e="SHADOWMAP_TYPE_VSM"),e}function qw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case eo:case to:e="ENVMAP_TYPE_CUBE";break;case zl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yw(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===to&&(e="ENVMAP_MODE_REFRACTION"),e}function jw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ol:e="ENVMAP_BLENDING_MULTIPLY";break;case N0:e="ENVMAP_BLENDING_MIX";break;case F0:e="ENVMAP_BLENDING_ADD";break}return e}function Kw(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Zw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Xw(t),l=qw(t),u=Yw(t),d=jw(t),h=Kw(t),f=Fw(t),g=Uw(r),x=s.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jl).join(`
`),p.length>0&&(p+=`
`)):(m=[Rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jl).join(`
`),p=[Rx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Us?"#define TONE_MAPPING":"",t.toneMapping!==Us?rt.tonemapping_pars_fragment:"",t.toneMapping!==Us?Bw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Dw("linearToOutputTexel",t.outputColorSpace),Nw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jl).join(`
`)),o=hp(o),o=Ax(o,t),o=Ex(o,t),a=hp(a),a=Ax(a,t),a=Ex(a,t),o=Cx(o),a=Cx(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+m+o,y=b+p+a,T=wx(s,s.VERTEX_SHADER,v),P=wx(s,s.FRAGMENT_SHADER,y);s.attachShader(x,T),s.attachShader(x,P),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(A){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",_=s.getShaderInfoLog(T)||"",E=s.getShaderInfoLog(P)||"",L=B.trim(),N=_.trim(),O=E.trim(),H=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,P);else{let $=Tx(s,T,"vertex"),ee=Tx(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+$+`
`+ee)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(N===""||O==="")&&(j=!1);j&&(A.diagnostics={runnable:H,programLog:L,vertexShader:{log:N,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(T),s.deleteShader(P),I=new Ta(s,x),w=Ow(s,x)}let I;this.getUniforms=function(){return I===void 0&&D(this),I};let w;this.getAttributes=function(){return w===void 0&&D(this),w};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,Pw)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lw++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=P,this}var Jw=0,fp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pp(e),t.set(e,i)),i}},pp=class{constructor(e){this.id=Jw++,this.code=e,this.usedTimes=0}};function $w(n,e,t,i,s,r,o){let a=new aa,c=new fp,l=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,R,A,B,_){let E=B.fog,L=_.geometry,N=w.isMeshStandardMaterial?B.environment:null,O=(w.isMeshStandardMaterial?t:e).get(w.envMap||N),H=O&&O.mapping===zl?O.image.height:null,j=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ee=$!==void 0?$.length:0,Z=0;L.morphAttributes.position!==void 0&&(Z=1),L.morphAttributes.normal!==void 0&&(Z=2),L.morphAttributes.color!==void 0&&(Z=3);let se,oe,he,W;if(j){let Mt=hs[j];se=Mt.vertexShader,oe=Mt.fragmentShader}else se=w.vertexShader,oe=w.fragmentShader,c.update(w),he=c.getVertexShaderID(w),W=c.getFragmentShaderID(w);let K=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),me=_.isInstancedMesh===!0,te=_.isBatchedMesh===!0,Pe=!!w.map,mt=!!w.matcap,U=!!O,Je=!!w.aoMap,Ne=!!w.lightMap,Te=!!w.bumpMap,be=!!w.normalMap,at=!!w.displacementMap,Ae=!!w.emissiveMap,Ye=!!w.metalnessMap,Vt=!!w.roughnessMap,Tt=w.anisotropy>0,k=w.clearcoat>0,S=w.dispersion>0,X=w.iridescence>0,Q=w.sheen>0,re=w.transmission>0,J=Tt&&!!w.anisotropyMap,ze=k&&!!w.clearcoatMap,fe=k&&!!w.clearcoatNormalMap,De=k&&!!w.clearcoatRoughnessMap,Fe=X&&!!w.iridescenceMap,ce=X&&!!w.iridescenceThicknessMap,we=Q&&!!w.sheenColorMap,Ke=Q&&!!w.sheenRoughnessMap,Ue=!!w.specularMap,ye=!!w.specularColorMap,tt=!!w.specularIntensityMap,z=re&&!!w.transmissionMap,ue=re&&!!w.thicknessMap,ge=!!w.gradientMap,Ce=!!w.alphaMap,ae=w.alphaTest>0,ne=!!w.alphaHash,ke=!!w.extensions,Qe=Us;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Qe=n.toneMapping);let Ut={shaderID:j,shaderType:w.type,shaderName:w.name,vertexShader:se,fragmentShader:oe,defines:w.defines,customVertexShaderID:he,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:te,batchingColor:te&&_._colorsTexture!==null,instancing:me,instancingColor:me&&_.instanceColor!==null,instancingMorph:me&&_.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Tn,alphaToCoverage:!!w.alphaToCoverage,map:Pe,matcap:mt,envMap:U,envMapMode:U&&O.mapping,envMapCubeUVHeight:H,aoMap:Je,lightMap:Ne,bumpMap:Te,normalMap:be,displacementMap:h&&at,emissiveMap:Ae,normalMapObjectSpace:be&&w.normalMapType===K0,normalMapTangentSpace:be&&w.normalMapType===ql,metalnessMap:Ye,roughnessMap:Vt,anisotropy:Tt,anisotropyMap:J,clearcoat:k,clearcoatMap:ze,clearcoatNormalMap:fe,clearcoatRoughnessMap:De,dispersion:S,iridescence:X,iridescenceMap:Fe,iridescenceThicknessMap:ce,sheen:Q,sheenColorMap:we,sheenRoughnessMap:Ke,specularMap:Ue,specularColorMap:ye,specularIntensityMap:tt,transmission:re,transmissionMap:z,thicknessMap:ue,gradientMap:ge,opaque:w.transparent===!1&&w.blending===Fr&&w.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ae,alphaHash:ne,combine:w.combine,mapUv:Pe&&x(w.map.channel),aoMapUv:Je&&x(w.aoMap.channel),lightMapUv:Ne&&x(w.lightMap.channel),bumpMapUv:Te&&x(w.bumpMap.channel),normalMapUv:be&&x(w.normalMap.channel),displacementMapUv:at&&x(w.displacementMap.channel),emissiveMapUv:Ae&&x(w.emissiveMap.channel),metalnessMapUv:Ye&&x(w.metalnessMap.channel),roughnessMapUv:Vt&&x(w.roughnessMap.channel),anisotropyMapUv:J&&x(w.anisotropyMap.channel),clearcoatMapUv:ze&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&x(w.sheenRoughnessMap.channel),specularMapUv:Ue&&x(w.specularMap.channel),specularColorMapUv:ye&&x(w.specularColorMap.channel),specularIntensityMapUv:tt&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:ue&&x(w.thicknessMap.channel),alphaMapUv:Ce&&x(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(be||Tt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!L.attributes.uv&&(Pe||Ce),fog:!!E,useFog:w.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:_.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Z,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Qe,decodeVideoTexture:Pe&&w.map.isVideoTexture===!0&&dt.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:Ae&&w.emissiveMap.isVideoTexture===!0&&dt.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pt,flipSided:w.side===Rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function p(w){let R=[];if(w.shaderID?R.push(w.shaderID):(R.push(w.customVertexShaderID),R.push(w.customFragmentShaderID)),w.defines!==void 0)for(let A in w.defines)R.push(A),R.push(w.defines[A]);return w.isRawShaderMaterial===!1&&(b(R,w),v(R,w),R.push(n.outputColorSpace)),R.push(w.customProgramCacheKey),R.join()}function b(w,R){w.push(R.precision),w.push(R.outputColorSpace),w.push(R.envMapMode),w.push(R.envMapCubeUVHeight),w.push(R.mapUv),w.push(R.alphaMapUv),w.push(R.lightMapUv),w.push(R.aoMapUv),w.push(R.bumpMapUv),w.push(R.normalMapUv),w.push(R.displacementMapUv),w.push(R.emissiveMapUv),w.push(R.metalnessMapUv),w.push(R.roughnessMapUv),w.push(R.anisotropyMapUv),w.push(R.clearcoatMapUv),w.push(R.clearcoatNormalMapUv),w.push(R.clearcoatRoughnessMapUv),w.push(R.iridescenceMapUv),w.push(R.iridescenceThicknessMapUv),w.push(R.sheenColorMapUv),w.push(R.sheenRoughnessMapUv),w.push(R.specularMapUv),w.push(R.specularColorMapUv),w.push(R.specularIntensityMapUv),w.push(R.transmissionMapUv),w.push(R.thicknessMapUv),w.push(R.combine),w.push(R.fogExp2),w.push(R.sizeAttenuation),w.push(R.morphTargetsCount),w.push(R.morphAttributeCount),w.push(R.numDirLights),w.push(R.numPointLights),w.push(R.numSpotLights),w.push(R.numSpotLightMaps),w.push(R.numHemiLights),w.push(R.numRectAreaLights),w.push(R.numDirLightShadows),w.push(R.numPointLightShadows),w.push(R.numSpotLightShadows),w.push(R.numSpotLightShadowsWithMaps),w.push(R.numLightProbes),w.push(R.shadowMapType),w.push(R.toneMapping),w.push(R.numClippingPlanes),w.push(R.numClipIntersection),w.push(R.depthPacking)}function v(w,R){a.disableAll(),R.supportsVertexTextures&&a.enable(0),R.instancing&&a.enable(1),R.instancingColor&&a.enable(2),R.instancingMorph&&a.enable(3),R.matcap&&a.enable(4),R.envMap&&a.enable(5),R.normalMapObjectSpace&&a.enable(6),R.normalMapTangentSpace&&a.enable(7),R.clearcoat&&a.enable(8),R.iridescence&&a.enable(9),R.alphaTest&&a.enable(10),R.vertexColors&&a.enable(11),R.vertexAlphas&&a.enable(12),R.vertexUv1s&&a.enable(13),R.vertexUv2s&&a.enable(14),R.vertexUv3s&&a.enable(15),R.vertexTangents&&a.enable(16),R.anisotropy&&a.enable(17),R.alphaHash&&a.enable(18),R.batching&&a.enable(19),R.dispersion&&a.enable(20),R.batchingColor&&a.enable(21),R.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let R=g[w.type],A;if(R){let B=hs[R];A=ox.clone(B.uniforms)}else A=w.uniforms;return A}function T(w,R){let A;for(let B=0,_=u.length;B<_;B++){let E=u[B];if(E.cacheKey===R){A=E,++A.usedTimes;break}}return A===void 0&&(A=new Zw(n,R,w,r),u.push(A)),A}function P(w){if(--w.usedTimes===0){let R=u.indexOf(w);u[R]=u[u.length-1],u.pop(),w.destroy()}}function D(w){c.remove(w)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:P,releaseShaderCache:D,programs:u,dispose:I}}function Qw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function eS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Px(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lx(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(d,h,f,g,x,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),e++,p}function a(d,h,f,g,x,m){let p=o(d,h,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(d,h,f,g,x,m){let p=o(d,h,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,h){t.length>1&&t.sort(d||eS),i.length>1&&i.sort(h||Px),s.length>1&&s.sort(h||Px)}function u(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function tS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Lx,n.set(i,[o])):s>=r.length?(o=new Lx,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new _e};break;case"SpotLight":t={position:new F,direction:new F,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function iS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var sS=0;function rS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function oS(n){let e=new nS,t=iS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new F);let s=new F,r=new Be,o=new Be;function a(l){let u=0,d=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,b=0,v=0,y=0,T=0,P=0,D=0;l.sort(rS);for(let w=0,R=l.length;w<R;w++){let A=l[w],B=A.color,_=A.intensity,E=A.distance,L=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=B.r*_,d+=B.g*_,h+=B.b*_;else if(A.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(A.sh.coefficients[N],_);D++}else if(A.isDirectionalLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let O=A.shadow,H=t.get(A);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=A.shadow.matrix,b++}i.directional[f]=N,f++}else if(A.isSpotLight){let N=e.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(B).multiplyScalar(_),N.distance=E,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,i.spot[x]=N;let O=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,O.updateMatrices(A),A.castShadow&&P++),i.spotLightMatrix[x]=O.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=L,y++}x++}else if(A.isRectAreaLight){let N=e.get(A);N.color.copy(B).multiplyScalar(_),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=N,m++}else if(A.isPointLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let O=A.shadow,H=t.get(A);H.shadowIntensity=O.intensity,H.shadowBias=O.bias,H.shadowNormalBias=O.normalBias,H.shadowRadius=O.radius,H.shadowMapSize=O.mapSize,H.shadowCameraNear=O.camera.near,H.shadowCameraFar=O.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=A.shadow.matrix,v++}i.point[g]=N,g++}else if(A.isHemisphereLight){let N=e.get(A);N.skyColor.copy(A.color).multiplyScalar(_),N.groundColor.copy(A.groundColor).multiplyScalar(_),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let I=i.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==v||I.numSpotShadows!==y||I.numSpotMaps!==T||I.numLightProbes!==D)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=v,I.numSpotShadows=y,I.numSpotMaps=T,I.numLightProbes=D,i.version=sS++)}function c(l,u){let d=0,h=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let v=l[p];if(v.isDirectionalLight){let y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=i.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=i.point[h];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Ix(n){let e=new oS(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function aS(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Ix(n),e.set(s,[a])):r>=o.length?(a=new Ix(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var lS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cS=`uniform sampler2D shadow_pass;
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
}`;function uS(n,e,t){let i=new sr,s=new pe,r=new pe,o=new yt,a=new Nu({depthPacking:j0}),c=new Fu,l={},u=t.maxTextureSize,d={[zi]:Rn,[Rn]:zi,[Pt]:Pt},h=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:lS,fragmentShader:cS}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ht;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let p=this.type;this.render=function(P,D,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let w=n.getRenderTarget(),R=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Fs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let _=p!==us&&this.type===us,E=p===us&&this.type!==us;for(let L=0,N=P.length;L<N;L++){let O=P[L],H=O.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();if(s.multiply(j),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,H.mapSize.y=r.y)),H.map===null||_===!0||E===!0){let ee=this.type!==us?{minFilter:$t,magFilter:$t}:{};H.map!==null&&H.map.dispose(),H.map=new rs(s.x,s.y,ee),H.map.texture.name=O.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let $=H.getViewportCount();for(let ee=0;ee<$;ee++){let Z=H.getViewport(ee);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(o),H.updateMatrices(O,ee),i=H.getFrustum(),y(D,I,H.camera,O,this.type)}H.isPointLightShadow!==!0&&this.type===us&&b(H,I),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,R,A)};function b(P,D){let I=e.update(x);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new rs(s.x,s.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(D,null,I,h,x,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(D,null,I,f,x,null)}function v(P,D,I,w){let R=null,A=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(A!==void 0)R=A;else if(R=I.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let B=R.uuid,_=D.uuid,E=l[B];E===void 0&&(E={},l[B]=E);let L=E[_];L===void 0&&(L=R.clone(),E[_]=L,D.addEventListener("dispose",T)),R=L}if(R.visible=D.visible,R.wireframe=D.wireframe,w===us?R.side=D.shadowSide!==null?D.shadowSide:D.side:R.side=D.shadowSide!==null?D.shadowSide:d[D.side],R.alphaMap=D.alphaMap,R.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,R.map=D.map,R.clipShadows=D.clipShadows,R.clippingPlanes=D.clippingPlanes,R.clipIntersection=D.clipIntersection,R.displacementMap=D.displacementMap,R.displacementScale=D.displacementScale,R.displacementBias=D.displacementBias,R.wireframeLinewidth=D.wireframeLinewidth,R.linewidth=D.linewidth,I.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=n.properties.get(R);B.light=I}return R}function y(P,D,I,w,R){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&R===us)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);let _=e.update(P),E=P.material;if(Array.isArray(E)){let L=_.groups;for(let N=0,O=L.length;N<O;N++){let H=L[N],j=E[H.materialIndex];if(j&&j.visible){let $=v(P,j,w,R);P.onBeforeShadow(n,P,D,I,_,$,H),n.renderBufferDirect(I,null,_,$,P,H),P.onAfterShadow(n,P,D,I,_,$,H)}}}else if(E.visible){let L=v(P,E,w,R);P.onBeforeShadow(n,P,D,I,_,L,null),n.renderBufferDirect(I,null,_,L,P,null),P.onAfterShadow(n,P,D,I,_,L,null)}}let B=P.children;for(let _=0,E=B.length;_<E;_++)y(B[_],D,I,w,R)}function T(P){P.target.removeEventListener("dispose",T);for(let I in l){let w=l[I],R=P.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}var dS={[qu]:Yu,[ju]:Ju,[Ku]:$u,[Ur]:Zu,[Yu]:qu,[Ju]:ju,[$u]:Ku,[Zu]:Ur};function hS(n,e){function t(){let z=!1,ue=new yt,ge=null,Ce=new yt(0,0,0,0);return{setMask:function(ae){ge!==ae&&!z&&(n.colorMask(ae,ae,ae,ae),ge=ae)},setLocked:function(ae){z=ae},setClear:function(ae,ne,ke,Qe,Ut){Ut===!0&&(ae*=Qe,ne*=Qe,ke*=Qe),ue.set(ae,ne,ke,Qe),Ce.equals(ue)===!1&&(n.clearColor(ae,ne,ke,Qe),Ce.copy(ue))},reset:function(){z=!1,ge=null,Ce.set(-1,0,0,0)}}}function i(){let z=!1,ue=!1,ge=null,Ce=null,ae=null;return{setReversed:function(ne){if(ue!==ne){let ke=e.get("EXT_clip_control");ne?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),ue=ne;let Qe=ae;ae=null,this.setClear(Qe)}},getReversed:function(){return ue},setTest:function(ne){ne?K(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(ne){ge!==ne&&!z&&(n.depthMask(ne),ge=ne)},setFunc:function(ne){if(ue&&(ne=dS[ne]),Ce!==ne){switch(ne){case qu:n.depthFunc(n.NEVER);break;case Yu:n.depthFunc(n.ALWAYS);break;case ju:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case Ku:n.depthFunc(n.EQUAL);break;case Zu:n.depthFunc(n.GEQUAL);break;case Ju:n.depthFunc(n.GREATER);break;case $u:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ne}},setLocked:function(ne){z=ne},setClear:function(ne){ae!==ne&&(ue&&(ne=1-ne),n.clearDepth(ne),ae=ne)},reset:function(){z=!1,ge=null,Ce=null,ae=null,ue=!1}}}function s(){let z=!1,ue=null,ge=null,Ce=null,ae=null,ne=null,ke=null,Qe=null,Ut=null;return{setTest:function(Mt){z||(Mt?K(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(Mt){ue!==Mt&&!z&&(n.stencilMask(Mt),ue=Mt)},setFunc:function(Mt,vs,Qi){(ge!==Mt||Ce!==vs||ae!==Qi)&&(n.stencilFunc(Mt,vs,Qi),ge=Mt,Ce=vs,ae=Qi)},setOp:function(Mt,vs,Qi){(ne!==Mt||ke!==vs||Qe!==Qi)&&(n.stencilOp(Mt,vs,Qi),ne=Mt,ke=vs,Qe=Qi)},setLocked:function(Mt){z=Mt},setClear:function(Mt){Ut!==Mt&&(n.clearStencil(Mt),Ut=Mt)},reset:function(){z=!1,ue=null,ge=null,Ce=null,ae=null,ne=null,ke=null,Qe=null,Ut=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,v=null,y=null,T=null,P=null,D=new _e(0,0,0),I=0,w=!1,R=null,A=null,B=null,_=null,E=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=O>=1):H.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=O>=2);let j=null,$={},ee=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),se=new yt().fromArray(ee),oe=new yt().fromArray(Z);function he(z,ue,ge,Ce){let ae=new Uint8Array(4),ne=n.createTexture();n.bindTexture(z,ne),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ge;ke++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(ue+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ne}let W={};W[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Ur),Te(!1),be(If),K(n.CULL_FACE),Je(Fs);function K(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function ie(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function me(z,ue){return d[z]!==ue?(n.bindFramebuffer(z,ue),d[z]=ue,z===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ue),z===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function te(z,ue){let ge=f,Ce=!1;if(z){ge=h.get(ue),ge===void 0&&(ge=[],h.set(ue,ge));let ae=z.textures;if(ge.length!==ae.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,ke=ae.length;ne<ke;ne++)ge[ne]=n.COLOR_ATTACHMENT0+ne;ge.length=ae.length,Ce=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ge)}function Pe(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let mt={[er]:n.FUNC_ADD,[y0]:n.FUNC_SUBTRACT,[b0]:n.FUNC_REVERSE_SUBTRACT};mt[v0]=n.MIN,mt[M0]=n.MAX;let U={[w0]:n.ZERO,[S0]:n.ONE,[T0]:n.SRC_COLOR,[yu]:n.SRC_ALPHA,[L0]:n.SRC_ALPHA_SATURATE,[R0]:n.DST_COLOR,[E0]:n.DST_ALPHA,[A0]:n.ONE_MINUS_SRC_COLOR,[bu]:n.ONE_MINUS_SRC_ALPHA,[P0]:n.ONE_MINUS_DST_COLOR,[C0]:n.ONE_MINUS_DST_ALPHA,[I0]:n.CONSTANT_COLOR,[k0]:n.ONE_MINUS_CONSTANT_COLOR,[D0]:n.CONSTANT_ALPHA,[B0]:n.ONE_MINUS_CONSTANT_ALPHA};function Je(z,ue,ge,Ce,ae,ne,ke,Qe,Ut,Mt){if(z===Fs){x===!0&&(ie(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),z!==_0){if(z!==m||Mt!==w){if((p!==er||y!==er)&&(n.blendEquation(n.FUNC_ADD),p=er,y=er),Mt)switch(z){case Fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qr:n.blendFunc(n.ONE,n.ONE);break;case Df:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Df:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,v=null,T=null,P=null,D.set(0,0,0),I=0,m=z,w=Mt}return}ae=ae||ue,ne=ne||ge,ke=ke||Ce,(ue!==p||ae!==y)&&(n.blendEquationSeparate(mt[ue],mt[ae]),p=ue,y=ae),(ge!==b||Ce!==v||ne!==T||ke!==P)&&(n.blendFuncSeparate(U[ge],U[Ce],U[ne],U[ke]),b=ge,v=Ce,T=ne,P=ke),(Qe.equals(D)===!1||Ut!==I)&&(n.blendColor(Qe.r,Qe.g,Qe.b,Ut),D.copy(Qe),I=Ut),m=z,w=!1}function Ne(z,ue){z.side===Pt?ie(n.CULL_FACE):K(n.CULL_FACE);let ge=z.side===Rn;ue&&(ge=!ge),Te(ge),z.blending===Fr&&z.transparent===!1?Je(Fs):Je(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let Ce=z.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Ae(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Te(z){R!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),R=z)}function be(z){z!==g0?(K(n.CULL_FACE),z!==A&&(z===If?n.cullFace(n.BACK):z===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),A=z}function at(z){z!==B&&(N&&n.lineWidth(z),B=z)}function Ae(z,ue,ge){z?(K(n.POLYGON_OFFSET_FILL),(_!==ue||E!==ge)&&(n.polygonOffset(ue,ge),_=ue,E=ge)):ie(n.POLYGON_OFFSET_FILL)}function Ye(z){z?K(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function Vt(z){z===void 0&&(z=n.TEXTURE0+L-1),j!==z&&(n.activeTexture(z),j=z)}function Tt(z,ue,ge){ge===void 0&&(j===null?ge=n.TEXTURE0+L-1:ge=j);let Ce=$[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},$[ge]=Ce),(Ce.type!==z||Ce.texture!==ue)&&(j!==ge&&(n.activeTexture(ge),j=ge),n.bindTexture(z,ue||W[z]),Ce.type=z,Ce.texture=ue)}function k(){let z=$[j];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function De(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function we(z){se.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),se.copy(z))}function Ke(z){oe.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function Ue(z,ue){let ge=l.get(ue);ge===void 0&&(ge=new WeakMap,l.set(ue,ge));let Ce=ge.get(z);Ce===void 0&&(Ce=n.getUniformBlockIndex(ue,z.name),ge.set(z,Ce))}function ye(z,ue){let Ce=l.get(ue).get(z);c.get(ue)!==Ce&&(n.uniformBlockBinding(ue,Ce,z.__bindingPointIndex),c.set(ue,Ce))}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,$={},d={},h=new WeakMap,f=[],g=null,x=!1,m=null,p=null,b=null,v=null,y=null,T=null,P=null,D=new _e(0,0,0),I=0,w=!1,R=null,A=null,B=null,_=null,E=null,se.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ie,bindFramebuffer:me,drawBuffers:te,useProgram:Pe,setBlending:Je,setMaterial:Ne,setFlipSided:Te,setCullFace:be,setLineWidth:at,setPolygonOffset:Ae,setScissorTest:Ye,activeTexture:Vt,bindTexture:Tt,unbindTexture:k,compressedTexImage2D:S,compressedTexImage3D:X,texImage2D:Fe,texImage3D:ce,updateUBOMapping:Ue,uniformBlockBinding:ye,texStorage2D:fe,texStorage3D:De,texSubImage2D:Q,texSubImage3D:re,compressedTexSubImage2D:J,compressedTexSubImage3D:ze,scissor:we,viewport:Ke,reset:tt}}function fS(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,S){return f?new OffscreenCanvas(k,S):ra("canvas")}function x(k,S,X){let Q=1,re=Tt(k);if((re.width>X||re.height>X)&&(Q=X/Math.max(re.width,re.height)),Q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let J=Math.floor(Q*re.width),ze=Math.floor(Q*re.height);d===void 0&&(d=g(J,ze));let fe=S?g(J,ze):d;return fe.width=J,fe.height=ze,fe.getContext("2d").drawImage(k,0,0,J,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+J+"x"+ze+")."),fe}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){n.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(k,S,X,Q,re=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let J=S;if(S===n.RED&&(X===n.FLOAT&&(J=n.R32F),X===n.HALF_FLOAT&&(J=n.R16F),X===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.R8UI),X===n.UNSIGNED_SHORT&&(J=n.R16UI),X===n.UNSIGNED_INT&&(J=n.R32UI),X===n.BYTE&&(J=n.R8I),X===n.SHORT&&(J=n.R16I),X===n.INT&&(J=n.R32I)),S===n.RG&&(X===n.FLOAT&&(J=n.RG32F),X===n.HALF_FLOAT&&(J=n.RG16F),X===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RG8UI),X===n.UNSIGNED_SHORT&&(J=n.RG16UI),X===n.UNSIGNED_INT&&(J=n.RG32UI),X===n.BYTE&&(J=n.RG8I),X===n.SHORT&&(J=n.RG16I),X===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGB8UI),X===n.UNSIGNED_SHORT&&(J=n.RGB16UI),X===n.UNSIGNED_INT&&(J=n.RGB32UI),X===n.BYTE&&(J=n.RGB8I),X===n.SHORT&&(J=n.RGB16I),X===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),X===n.UNSIGNED_INT&&(J=n.RGBA32UI),X===n.BYTE&&(J=n.RGBA8I),X===n.SHORT&&(J=n.RGBA16I),X===n.INT&&(J=n.RGBA32I)),S===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),S===n.RGBA){let ze=re?fl:dt.getTransfer(Q);X===n.FLOAT&&(J=n.RGBA32F),X===n.HALF_FLOAT&&(J=n.RGBA16F),X===n.UNSIGNED_BYTE&&(J=ze===Et?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(k,S){let X;return k?S===null||S===ur||S===ba?X=n.DEPTH24_STENCIL8:S===yi?X=n.DEPTH32F_STENCIL8:S===_a&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ur||S===ba?X=n.DEPTH_COMPONENT24:S===yi?X=n.DEPTH_COMPONENT32F:S===_a&&(X=n.DEPTH_COMPONENT16),X}function T(k,S){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==$t&&k.minFilter!==Xn?Math.log2(Math.max(S.width,S.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?S.mipmaps.length:1}function P(k){let S=k.target;S.removeEventListener("dispose",P),I(S),S.isVideoTexture&&u.delete(S)}function D(k){let S=k.target;S.removeEventListener("dispose",D),R(S)}function I(k){let S=i.get(k);if(S.__webglInit===void 0)return;let X=k.source,Q=h.get(X);if(Q){let re=Q[S.__cacheKey];re.usedTimes--,re.usedTimes===0&&w(k),Object.keys(Q).length===0&&h.delete(X)}i.remove(k)}function w(k){let S=i.get(k);n.deleteTexture(S.__webglTexture);let X=k.source,Q=h.get(X);delete Q[S.__cacheKey],o.memory.textures--}function R(k){let S=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let re=0;re<S.__webglFramebuffer[Q].length;re++)n.deleteFramebuffer(S.__webglFramebuffer[Q][re]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let X=k.textures;for(let Q=0,re=X.length;Q<re;Q++){let J=i.get(X[Q]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(k)}let A=0;function B(){A=0}function _(){let k=A;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),A+=1,k}function E(k){let S=[];return S.push(k.wrapS),S.push(k.wrapT),S.push(k.wrapR||0),S.push(k.magFilter),S.push(k.minFilter),S.push(k.anisotropy),S.push(k.internalFormat),S.push(k.format),S.push(k.type),S.push(k.generateMipmaps),S.push(k.premultiplyAlpha),S.push(k.flipY),S.push(k.unpackAlignment),S.push(k.colorSpace),S.join()}function L(k,S){let X=i.get(k);if(k.isVideoTexture&&Ye(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&X.__version!==k.version){let Q=k.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(X,k,S);return}}else k.isExternalTexture&&(X.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function N(k,S){let X=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){W(X,k,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function O(k,S){let X=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&X.__version!==k.version){W(X,k,S);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function H(k,S){let X=i.get(k);if(k.version>0&&X.__version!==k.version){K(X,k,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}let j={[is]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[ia]:n.MIRRORED_REPEAT},$={[$t]:n.NEAREST,[td]:n.NEAREST_MIPMAP_NEAREST,[ds]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[xa]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},ee={[Z0]:n.NEVER,[nx]:n.ALWAYS,[J0]:n.LESS,[Yf]:n.LEQUAL,[$0]:n.EQUAL,[tx]:n.GEQUAL,[Q0]:n.GREATER,[ex]:n.NOTEQUAL};function Z(k,S){if(S.type===yi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Xn||S.magFilter===xa||S.magFilter===ds||S.magFilter===Gi||S.minFilter===Xn||S.minFilter===xa||S.minFilter===ds||S.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,j[S.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,j[S.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,j[S.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,$[S.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,$[S.minFilter]),S.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===$t||S.minFilter!==ds&&S.minFilter!==Gi||S.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(k,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function se(k,S){let X=!1;k.__webglInit===void 0&&(k.__webglInit=!0,S.addEventListener("dispose",P));let Q=S.source,re=h.get(Q);re===void 0&&(re={},h.set(Q,re));let J=E(S);if(J!==k.__cacheKey){re[J]===void 0&&(re[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[J].usedTimes++;let ze=re[k.__cacheKey];ze!==void 0&&(re[k.__cacheKey].usedTimes--,ze.usedTimes===0&&w(S)),k.__cacheKey=J,k.__webglTexture=re[J].texture}return X}function oe(k,S,X){return Math.floor(Math.floor(k/X)/S)}function he(k,S,X,Q){let J=k.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,X,Q,S.data);else{J.sort((ce,we)=>ce.start-we.start);let ze=0;for(let ce=1;ce<J.length;ce++){let we=J[ze],Ke=J[ce],Ue=we.start+we.count,ye=oe(Ke.start,S.width,4),tt=oe(we.start,S.width,4);Ke.start<=Ue+1&&ye===tt&&oe(Ke.start+Ke.count-1,S.width,4)===ye?we.count=Math.max(we.count,Ke.start+Ke.count-we.start):(++ze,J[ze]=Ke)}J.length=ze+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),De=n.getParameter(n.UNPACK_SKIP_PIXELS),Fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let ce=0,we=J.length;ce<we;ce++){let Ke=J[ce],Ue=Math.floor(Ke.start/4),ye=Math.ceil(Ke.count/4),tt=Ue%S.width,z=Math.floor(Ue/S.width),ue=ye,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,tt,z,ue,ge,X,Q,S.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,De),n.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function W(k,S,X){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);let re=se(k,S),J=S.source;t.bindTexture(Q,k.__webglTexture,n.TEXTURE0+X);let ze=i.get(J);if(J.version!==ze.__version||re===!0){t.activeTexture(n.TEXTURE0+X);let fe=dt.getPrimaries(dt.workingColorSpace),De=S.colorSpace===Os?null:dt.getPrimaries(S.colorSpace),Fe=S.colorSpace===Os||fe===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let ce=x(S.image,!1,s.maxTextureSize);ce=Vt(S,ce);let we=r.convert(S.format,S.colorSpace),Ke=r.convert(S.type),Ue=v(S.internalFormat,we,Ke,S.colorSpace,S.isVideoTexture);Z(Q,S);let ye,tt=S.mipmaps,z=S.isVideoTexture!==!0,ue=ze.__version===void 0||re===!0,ge=J.dataReady,Ce=T(S,ce);if(S.isDepthTexture)Ue=y(S.format===va,S.type),ue&&(z?t.texStorage2D(n.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,Ue,ce.width,ce.height,0,we,Ke,null));else if(S.isDataTexture)if(tt.length>0){z&&ue&&t.texStorage2D(n.TEXTURE_2D,Ce,Ue,tt[0].width,tt[0].height);for(let ae=0,ne=tt.length;ae<ne;ae++)ye=tt[ae],z?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ye.width,ye.height,we,Ke,ye.data):t.texImage2D(n.TEXTURE_2D,ae,Ue,ye.width,ye.height,0,we,Ke,ye.data);S.generateMipmaps=!1}else z?(ue&&t.texStorage2D(n.TEXTURE_2D,Ce,Ue,ce.width,ce.height),ge&&he(S,ce,we,Ke)):t.texImage2D(n.TEXTURE_2D,0,Ue,ce.width,ce.height,0,we,Ke,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){z&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ue,tt[0].width,tt[0].height,ce.depth);for(let ae=0,ne=tt.length;ae<ne;ae++)if(ye=tt[ae],S.format!==ui)if(we!==null)if(z){if(ge)if(S.layerUpdates.size>0){let ke=np(ye.width,ye.height,S.format,S.type);for(let Qe of S.layerUpdates){let Ut=ye.data.subarray(Qe*ke/ye.data.BYTES_PER_ELEMENT,(Qe+1)*ke/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Qe,ye.width,ye.height,1,we,Ut)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,ce.depth,we,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,Ue,ye.width,ye.height,ce.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ye.width,ye.height,ce.depth,we,Ke,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,Ue,ye.width,ye.height,ce.depth,0,we,Ke,ye.data)}else{z&&ue&&t.texStorage2D(n.TEXTURE_2D,Ce,Ue,tt[0].width,tt[0].height);for(let ae=0,ne=tt.length;ae<ne;ae++)ye=tt[ae],S.format!==ui?we!==null?z?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,ye.width,ye.height,we,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,Ue,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ye.width,ye.height,we,Ke,ye.data):t.texImage2D(n.TEXTURE_2D,ae,Ue,ye.width,ye.height,0,we,Ke,ye.data)}else if(S.isDataArrayTexture)if(z){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,Ue,ce.width,ce.height,ce.depth),ge)if(S.layerUpdates.size>0){let ae=np(ce.width,ce.height,S.format,S.type);for(let ne of S.layerUpdates){let ke=ce.data.subarray(ne*ae/ce.data.BYTES_PER_ELEMENT,(ne+1)*ae/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,we,Ke,ke)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,we,Ke,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,we,Ke,ce.data);else if(S.isData3DTexture)z?(ue&&t.texStorage3D(n.TEXTURE_3D,Ce,Ue,ce.width,ce.height,ce.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,we,Ke,ce.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,we,Ke,ce.data);else if(S.isFramebufferTexture){if(ue)if(z)t.texStorage2D(n.TEXTURE_2D,Ce,Ue,ce.width,ce.height);else{let ae=ce.width,ne=ce.height;for(let ke=0;ke<Ce;ke++)t.texImage2D(n.TEXTURE_2D,ke,Ue,ae,ne,0,we,Ke,null),ae>>=1,ne>>=1}}else if(tt.length>0){if(z&&ue){let ae=Tt(tt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,Ue,ae.width,ae.height)}for(let ae=0,ne=tt.length;ae<ne;ae++)ye=tt[ae],z?ge&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,we,Ke,ye):t.texImage2D(n.TEXTURE_2D,ae,Ue,we,Ke,ye);S.generateMipmaps=!1}else if(z){if(ue){let ae=Tt(ce);t.texStorage2D(n.TEXTURE_2D,Ce,Ue,ae.width,ae.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,we,Ke,ce)}else t.texImage2D(n.TEXTURE_2D,0,Ue,we,Ke,ce);m(S)&&p(Q),ze.__version=J.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function K(k,S,X){if(S.image.length!==6)return;let Q=se(k,S),re=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+X);let J=i.get(re);if(re.version!==J.__version||Q===!0){t.activeTexture(n.TEXTURE0+X);let ze=dt.getPrimaries(dt.workingColorSpace),fe=S.colorSpace===Os?null:dt.getPrimaries(S.colorSpace),De=S.colorSpace===Os||ze===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Fe=S.isCompressedTexture||S.image[0].isCompressedTexture,ce=S.image[0]&&S.image[0].isDataTexture,we=[];for(let ne=0;ne<6;ne++)!Fe&&!ce?we[ne]=x(S.image[ne],!0,s.maxCubemapSize):we[ne]=ce?S.image[ne].image:S.image[ne],we[ne]=Vt(S,we[ne]);let Ke=we[0],Ue=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),tt=v(S.internalFormat,Ue,ye,S.colorSpace),z=S.isVideoTexture!==!0,ue=J.__version===void 0||Q===!0,ge=re.dataReady,Ce=T(S,Ke);Z(n.TEXTURE_CUBE_MAP,S);let ae;if(Fe){z&&ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,tt,Ke.width,Ke.height);for(let ne=0;ne<6;ne++){ae=we[ne].mipmaps;for(let ke=0;ke<ae.length;ke++){let Qe=ae[ke];S.format!==ui?Ue!==null?z?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,0,0,Qe.width,Qe.height,Ue,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,tt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,0,0,Qe.width,Qe.height,Ue,ye,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke,tt,Qe.width,Qe.height,0,Ue,ye,Qe.data)}}}else{if(ae=S.mipmaps,z&&ue){ae.length>0&&Ce++;let ne=Tt(we[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,tt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,we[ne].width,we[ne].height,Ue,ye,we[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,tt,we[ne].width,we[ne].height,0,Ue,ye,we[ne].data);for(let ke=0;ke<ae.length;ke++){let Ut=ae[ke].image[ne].image;z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,0,0,Ut.width,Ut.height,Ue,ye,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,tt,Ut.width,Ut.height,0,Ue,ye,Ut.data)}}else{z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ue,ye,we[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,tt,Ue,ye,we[ne]);for(let ke=0;ke<ae.length;ke++){let Qe=ae[ke];z?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,0,0,Ue,ye,Qe.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ke+1,tt,Ue,ye,Qe.image[ne])}}}m(S)&&p(n.TEXTURE_CUBE_MAP),J.__version=re.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function ie(k,S,X,Q,re,J){let ze=r.convert(X.format,X.colorSpace),fe=r.convert(X.type),De=v(X.internalFormat,ze,fe,X.colorSpace),Fe=i.get(S),ce=i.get(X);if(ce.__renderTarget=S,!Fe.__hasExternalTextures){let we=Math.max(1,S.width>>J),Ke=Math.max(1,S.height>>J);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,J,De,we,Ke,S.depth,0,ze,fe,null):t.texImage2D(re,J,De,we,Ke,0,ze,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,k),Ae(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,re,ce.__webglTexture,0,at(S)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,re,ce.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(k,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,k),S.depthBuffer){let Q=S.depthTexture,re=Q&&Q.isDepthTexture?Q.type:null,J=y(S.stencilBuffer,re),ze=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=at(S);Ae(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,J,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,k)}else{let Q=S.textures;for(let re=0;re<Q.length;re++){let J=Q[re],ze=r.convert(J.format,J.colorSpace),fe=r.convert(J.type),De=v(J.internalFormat,ze,fe,J.colorSpace),Fe=at(S);X&&Ae(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,De,S.width,S.height):Ae(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,De,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,De,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(k,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,k),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);let re=Q.__webglTexture,J=at(S);if(S.depthTexture.format===sa)Ae(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(S.depthTexture.format===va)Ae(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Pe(k){let S=i.get(k),X=k.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==k.depthTexture){let Q=k.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){let re=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",re)};Q.addEventListener("dispose",re),S.__depthDisposeCallback=re}S.__boundDepthTexture=Q}if(k.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Q=k.texture.mipmaps;Q&&Q.length>0?te(S.__webglFramebuffer[0],k):te(S.__webglFramebuffer,k)}else if(X){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),me(S.__webglDepthbuffer[Q],k,!1);else{let re=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,J)}}else{let Q=k.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),me(S.__webglDepthbuffer,k,!1);else{let re=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(k,S,X){let Q=i.get(k);S!==void 0&&ie(Q.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Pe(k)}function U(k){let S=k.texture,X=i.get(k),Q=i.get(S);k.addEventListener("dispose",D);let re=k.textures,J=k.isWebGLCubeRenderTarget===!0,ze=re.length>1;if(ze||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,o.memory.textures++),J){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let De=0;De<S.mipmaps.length;De++)X.__webglFramebuffer[fe][De]=n.createFramebuffer()}else X.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)X.__webglFramebuffer[fe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ze)for(let fe=0,De=re.length;fe<De;fe++){let Fe=i.get(re[fe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&Ae(k)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){let De=re[fe];X.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);let Fe=r.convert(De.format,De.colorSpace),ce=r.convert(De.type),we=v(De.internalFormat,Fe,ce,De.colorSpace,k.isXRRenderTarget===!0),Ke=at(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,we,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),me(X.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Z(n.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let De=0;De<S.mipmaps.length;De++)ie(X.__webglFramebuffer[fe][De],k,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,De);else ie(X.__webglFramebuffer[fe],k,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let fe=0,De=re.length;fe<De;fe++){let Fe=re[fe],ce=i.get(Fe),we=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(we=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(we,ce.__webglTexture),Z(we,Fe),ie(X.__webglFramebuffer,k,Fe,n.COLOR_ATTACHMENT0+fe,we,0),m(Fe)&&p(we)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(fe=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),Z(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let De=0;De<S.mipmaps.length;De++)ie(X.__webglFramebuffer[De],k,S,n.COLOR_ATTACHMENT0,fe,De);else ie(X.__webglFramebuffer,k,S,n.COLOR_ATTACHMENT0,fe,0);m(S)&&p(fe),t.unbindTexture()}k.depthBuffer&&Pe(k)}function Je(k){let S=k.textures;for(let X=0,Q=S.length;X<Q;X++){let re=S[X];if(m(re)){let J=b(k),ze=i.get(re).__webglTexture;t.bindTexture(J,ze),p(J),t.unbindTexture()}}}let Ne=[],Te=[];function be(k){if(k.samples>0){if(Ae(k)===!1){let S=k.textures,X=k.width,Q=k.height,re=n.COLOR_BUFFER_BIT,J=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(k),fe=S.length>1;if(fe)for(let Fe=0;Fe<S.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let De=k.texture.mipmaps;De&&De.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Fe=0;Fe<S.length;Fe++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Fe]);let ce=i.get(S[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ce,0)}n.blitFramebuffer(0,0,X,Q,0,0,X,Q,re,n.NEAREST),c===!0&&(Ne.length=0,Te.length=0,Ne.push(n.COLOR_ATTACHMENT0+Fe),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Ne.push(J),Te.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Te)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Fe=0;Fe<S.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Fe]);let ce=i.get(S[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){let S=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function at(k){return Math.min(s.maxSamples,k.samples)}function Ae(k){let S=i.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ye(k){let S=o.render.frame;u.get(k)!==S&&(u.set(k,S),k.update())}function Vt(k,S){let X=k.colorSpace,Q=k.format,re=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||X!==Tn&&X!==Os&&(dt.getTransfer(X)===Et?(Q!==ui||re!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Tt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=_,this.resetTextureUnits=B,this.setTexture2D=L,this.setTexture2DArray=N,this.setTexture3D=O,this.setTextureCube=H,this.rebindTextures=mt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ae}function pS(n,e){function t(i,s=Os){let r,o=dt.getTransfer(s);if(i===Vi)return n.UNSIGNED_BYTE;if(i===id)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Of)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ff)return n.BYTE;if(i===Uf)return n.SHORT;if(i===_a)return n.UNSIGNED_SHORT;if(i===nd)return n.INT;if(i===ur)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===ya)return n.HALF_FLOAT;if(i===Hf)return n.ALPHA;if(i===Gf)return n.RGB;if(i===ui)return n.RGBA;if(i===sa)return n.DEPTH_COMPONENT;if(i===va)return n.DEPTH_STENCIL;if(i===rd)return n.RED;if(i===od)return n.RED_INTEGER;if(i===Vf)return n.RG;if(i===ad)return n.RG_INTEGER;if(i===ld)return n.RGBA_INTEGER;if(i===Hl||i===Gl||i===Vl||i===Wl)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Hl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Hl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cd||i===ud||i===dd||i===hd)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ud)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fd||i===pd||i===md)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fd||i===pd)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===md)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gd||i===xd||i===_d||i===yd||i===bd||i===vd||i===Md||i===wd||i===Sd||i===Td||i===Ad||i===Ed||i===Cd||i===Rd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_d)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Md)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Td)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ad)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ed)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rd)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pd||i===Ld||i===Id)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Pd)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ld)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Id)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kd||i===Dd||i===Bd||i===Nd)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===kd)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ba?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gS=`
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

}`,mp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yn({vertexShader:mS,fragmentShader:gS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new wt(new _i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gp=class extends ss{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new mp,p={},b=t.getContextAttributes(),v=null,y=null,T=[],P=[],D=new pe,I=null,w=new on;w.viewport=new yt;let R=new on;R.viewport=new yt;let A=[w,R],B=new Wu,_=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let K=T[W];return K===void 0&&(K=new la,T[W]=K),K.getTargetRaySpace()},this.getControllerGrip=function(W){let K=T[W];return K===void 0&&(K=new la,T[W]=K),K.getGripSpace()},this.getHand=function(W){let K=T[W];return K===void 0&&(K=new la,T[W]=K),K.getHandSpace()};function L(W){let K=P.indexOf(W.inputSource);if(K===-1)return;let ie=T[K];ie!==void 0&&(ie.update(W.inputSource,W.frame,l||o),ie.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let W=0;W<T.length;W++){let K=P[W];K!==null&&(P[W]=null,T[W].disconnect(K))}_=null,E=null,m.reset();for(let W in p)delete p[W];e.setRenderTarget(v),f=null,h=null,d=null,s=null,y=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(D),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,me=null,te=null;b.depth&&(te=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=b.stencil?va:sa,me=b.stencil?ba:ur);let Pe={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Pe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new rs(h.textureWidth,h.textureHeight,{format:ui,type:Vi,depthTexture:new Sl(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ie={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new rs(f.framebufferWidth,f.framebufferHeight,{format:ui,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(W){for(let K=0;K<W.removed.length;K++){let ie=W.removed[K],me=P.indexOf(ie);me>=0&&(P[me]=null,T[me].disconnect(ie))}for(let K=0;K<W.added.length;K++){let ie=W.added[K],me=P.indexOf(ie);if(me===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=P.length){P.push(ie),me=Pe;break}else if(P[Pe]===null){P[Pe]=ie,me=Pe;break}if(me===-1)break}let te=T[me];te&&te.connect(ie)}}let H=new F,j=new F;function $(W,K,ie){H.setFromMatrixPosition(K.matrixWorld),j.setFromMatrixPosition(ie.matrixWorld);let me=H.distanceTo(j),te=K.projectionMatrix.elements,Pe=ie.projectionMatrix.elements,mt=te[14]/(te[10]-1),U=te[14]/(te[10]+1),Je=(te[9]+1)/te[5],Ne=(te[9]-1)/te[5],Te=(te[8]-1)/te[0],be=(Pe[8]+1)/Pe[0],at=mt*Te,Ae=mt*be,Ye=me/(-Te+be),Vt=Ye*-Te;if(K.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Vt),W.translateZ(Ye),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),te[10]===-1)W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Tt=mt+Ye,k=U+Ye,S=at-Vt,X=Ae+(me-Vt),Q=Je*U/k*Tt,re=Ne*U/k*Tt;W.projectionMatrix.makePerspective(S,X,Q,re,Tt,k),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ee(W,K){K===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(K.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let K=W.near,ie=W.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),B.near=R.near=w.near=K,B.far=R.far=w.far=ie,(_!==B.near||E!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),_=B.near,E=B.far),B.layers.mask=W.layers.mask|6,w.layers.mask=B.layers.mask&3,R.layers.mask=B.layers.mask&5;let me=W.parent,te=B.cameras;ee(B,me);for(let Pe=0;Pe<te.length;Pe++)ee(te[Pe],me);te.length===2?$(B,w,R):B.projectionMatrix.copy(w.projectionMatrix),Z(W,B,me)};function Z(W,K,ie){ie===null?W.matrix.copy(K.matrixWorld):(W.matrix.copy(ie.matrixWorld),W.matrix.invert(),W.matrix.multiply(K.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(K.projectionMatrix),W.projectionMatrixInverse.copy(K.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Hr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(W){c=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(W){return p[W]};let se=null;function oe(W,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let me=!1;ie.length!==B.cameras.length&&(B.cameras.length=0,me=!0);for(let U=0;U<ie.length;U++){let Je=ie[U],Ne=null;if(f!==null)Ne=f.getViewport(Je);else{let be=d.getViewSubImage(h,Je);Ne=be.viewport,U===0&&(e.setRenderTargetTextures(y,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(y))}let Te=A[U];Te===void 0&&(Te=new on,Te.layers.enable(U),Te.viewport=new yt,A[U]=Te),Te.matrix.fromArray(Je.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Je.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),U===0&&(B.matrix.copy(Te.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),me===!0&&B.cameras.push(Te)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let U=d.getDepthInformation(ie[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let U=0;U<ie.length;U++){let Je=ie[U].camera;if(Je){let Ne=p[Je];Ne||(Ne=new Tl,p[Je]=Ne);let Te=d.getCameraImage(Je);Ne.sourceTexture=Te}}}}for(let ie=0;ie<T.length;ie++){let me=P[ie],te=T[ie];me!==null&&te!==void 0&&te.update(me,K,l||o)}se&&se(W,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let he=new kx;he.setAnimationLoop(oe),this.setAnimationLoop=function(W){se=W},this.dispose=function(){}}},so=new ai,xS=new Be;function _S(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$f(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),v=b.envMap,y=b.envMapRotation;v&&(m.envMap.value=v,so.copy(y),so.x*=-1,so.y*=-1,so.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),m.envMapRotation.value.setFromMatrix4(xS.makeRotationFromEuler(so)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yS(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let y=v.program;i.uniformBlockBinding(b,y)}function l(b,v){let y=s[b.id];y===void 0&&(g(b),y=u(b),s[b.id]=y,b.addEventListener("dispose",m));let T=v.program;i.updateUBOMapping(b,T);let P=e.render.frame;r[b.id]!==P&&(h(b),r[b.id]=P)}function u(b){let v=d();b.__bindingPointIndex=v;let y=n.createBuffer(),T=b.__size,P=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(b){let v=s[b.id],y=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let P=0,D=y.length;P<D;P++){let I=Array.isArray(y[P])?y[P]:[y[P]];for(let w=0,R=I.length;w<R;w++){let A=I[w];if(f(A,P,w,T)===!0){let B=A.__offset,_=Array.isArray(A.value)?A.value:[A.value],E=0;for(let L=0;L<_.length;L++){let N=_[L],O=x(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,B+E,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,v,y,T){let P=b.value,D=v+"_"+y;if(T[D]===void 0)return typeof P=="number"||typeof P=="boolean"?T[D]=P:T[D]=P.clone(),!0;{let I=T[D];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return T[D]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function g(b){let v=b.uniforms,y=0,T=16;for(let D=0,I=v.length;D<I;D++){let w=Array.isArray(v[D])?v[D]:[v[D]];for(let R=0,A=w.length;R<A;R++){let B=w[R],_=Array.isArray(B.value)?B.value:[B.value];for(let E=0,L=_.length;E<L;E++){let N=_[E],O=x(N),H=y%T,j=H%O.boundary,$=H+j;y+=j,$!==0&&T-$<O.storage&&(y+=T-$),B.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=O.storage}}}let P=y%T;return P>0&&(y+=T-P),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Kl=class{constructor(e={}){let{canvas:t=ix(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Jt;let P=0,D=0,I=null,w=-1,R=null,A=new yt,B=new yt,_=null,E=new _e(0),L=0,N=t.width,O=t.height,H=1,j=null,$=null,ee=new yt(0,0,N,O),Z=new yt(0,0,N,O),se=!1,oe=new sr,he=!1,W=!1,K=new Be,ie=new F,me=new yt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function mt(){return I===null?H:1}let U=i;function Je(C,G){return t.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ae,!1),U===null){let G="webgl2";if(U=Je(G,C),U===null)throw Je(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ne,Te,be,at,Ae,Ye,Vt,Tt,k,S,X,Q,re,J,ze,fe,De,Fe,ce,we,Ke,Ue,ye,tt;function z(){Ne=new FM(U),Ne.init(),Ue=new pS(U,Ne),Te=new PM(U,Ne,e,Ue),be=new hS(U,Ne),Te.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),at=new zM(U),Ae=new Qw,Ye=new fS(U,Ne,be,Ae,Te,Ue,at),Vt=new IM(y),Tt=new NM(y),k=new qb(U),ye=new CM(U,k),S=new UM(U,k,at,ye),X=new GM(U,S,k,at),ce=new HM(U,Te,Ye),fe=new LM(Ae),Q=new $w(y,Vt,Tt,Ne,Te,ye,fe),re=new _S(y,Ae),J=new tS,ze=new aS(Ne),Fe=new EM(y,Vt,Tt,be,X,f,c),De=new uS(y,X,Te),tt=new yS(U,at,Te,be),we=new RM(U,Ne,at),Ke=new OM(U,Ne,at),at.programs=Q.programs,y.capabilities=Te,y.extensions=Ne,y.properties=Ae,y.renderLists=J,y.shadowMap=De,y.state=be,y.info=at}z();let ue=new gp(y,U);this.xr=ue,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=Ne.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ne.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(N,O,!1))},this.getSize=function(C){return C.set(N,O)},this.setSize=function(C,G,q=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,O=G,t.width=Math.floor(C*H),t.height=Math.floor(G*H),q===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(N*H,O*H).floor()},this.setDrawingBufferSize=function(C,G,q){N=C,O=G,H=q,t.width=Math.floor(C*q),t.height=Math.floor(G*q),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(ee)},this.setViewport=function(C,G,q,Y){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,G,q,Y),be.viewport(A.copy(ee).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(Z)},this.setScissor=function(C,G,q,Y){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,G,q,Y),be.scissor(B.copy(Z).multiplyScalar(H).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){be.setScissorTest(se=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){$=C},this.getClearColor=function(C){return C.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,q=!0){let Y=0;if(C){let V=!1;if(I!==null){let le=I.texture.format;V=le===ld||le===ad||le===od}if(V){let le=I.texture.type,ve=le===Vi||le===ur||le===_a||le===ba||le===id||le===sd,Le=Fe.getClearColor(),Ee=Fe.getClearAlpha(),je=Le.r,Ze=Le.g,Ge=Le.b;ve?(g[0]=je,g[1]=Ze,g[2]=Ge,g[3]=Ee,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=je,x[1]=Ze,x[2]=Ge,x[3]=Ee,U.clearBufferiv(U.COLOR,0,x))}else Y|=U.COLOR_BUFFER_BIT}G&&(Y|=U.DEPTH_BUFFER_BIT),q&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Fe.dispose(),J.dispose(),ze.dispose(),Ae.dispose(),Vt.dispose(),Tt.dispose(),X.dispose(),ye.dispose(),tt.dispose(),Q.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Qi),ue.removeEventListener("sessionend",wg),Lr.stop()};function ge(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=at.autoReset,G=De.enabled,q=De.autoUpdate,Y=De.needsUpdate,V=De.type;z(),at.autoReset=C,De.enabled=G,De.autoUpdate=q,De.needsUpdate=Y,De.type=V}function ae(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ne(C){let G=C.target;G.removeEventListener("dispose",ne),ke(G)}function ke(C){Qe(C),Ae.remove(C)}function Qe(C){let G=Ae.get(C).programs;G!==void 0&&(G.forEach(function(q){Q.releaseProgram(q)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,q,Y,V,le){G===null&&(G=te);let ve=V.isMesh&&V.matrixWorld.determinant()<0,Le=Iy(C,G,q,Y,V);be.setMaterial(Y,ve);let Ee=q.index,je=1;if(Y.wireframe===!0){if(Ee=S.getWireframeAttribute(q),Ee===void 0)return;je=2}let Ze=q.drawRange,Ge=q.attributes.position,ut=Ze.start*je,Rt=(Ze.start+Ze.count)*je;le!==null&&(ut=Math.max(ut,le.start*je),Rt=Math.min(Rt,(le.start+le.count)*je)),Ee!==null?(ut=Math.max(ut,0),Rt=Math.min(Rt,Ee.count)):Ge!=null&&(ut=Math.max(ut,0),Rt=Math.min(Rt,Ge.count));let Zt=Rt-ut;if(Zt<0||Zt===1/0)return;ye.setup(V,Y,Le,q,Ee);let zt,It=we;if(Ee!==null&&(zt=k.get(Ee),It=Ke,It.setIndex(zt)),V.isMesh)Y.wireframe===!0?(be.setLineWidth(Y.wireframeLinewidth*mt()),It.setMode(U.LINES)):It.setMode(U.TRIANGLES);else if(V.isLine){let We=Y.linewidth;We===void 0&&(We=1),be.setLineWidth(We*mt()),V.isLineSegments?It.setMode(U.LINES):V.isLineLoop?It.setMode(U.LINE_LOOP):It.setMode(U.LINE_STRIP)}else V.isPoints?It.setMode(U.POINTS):V.isSprite&&It.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)oa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))It.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let We=V._multiDrawStarts,qt=V._multiDrawCounts,_t=V._multiDrawCount,ii=Ee?k.get(Ee).bytesPerElement:1,No=Ae.get(Y).currentProgram.getUniforms();for(let si=0;si<_t;si++)No.setValue(U,"_gl_DrawID",si),It.render(We[si]/ii,qt[si])}else if(V.isInstancedMesh)It.renderInstances(ut,Zt,V.count);else if(q.isInstancedBufferGeometry){let We=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,qt=Math.min(q.instanceCount,We);It.renderInstances(ut,Zt,qt)}else It.render(ut,Zt)};function Ut(C,G,q){C.transparent===!0&&C.side===Pt&&C.forceSinglePass===!1?(C.side=Rn,C.needsUpdate=!0,zc(C,G,q),C.side=zi,C.needsUpdate=!0,zc(C,G,q),C.side=Pt):zc(C,G,q)}this.compile=function(C,G,q=null){q===null&&(q=C),p=ze.get(q),p.init(G),v.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),C!==q&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Y=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let le=V.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let Le=le[ve];Ut(Le,q,V),Y.add(Le)}else Ut(le,q,V),Y.add(le)}),p=v.pop(),Y},this.compileAsync=function(C,G,q=null){let Y=this.compile(C,G,q);return new Promise(V=>{function le(){if(Y.forEach(function(ve){Ae.get(ve).currentProgram.isReady()&&Y.delete(ve)}),Y.size===0){V(C);return}setTimeout(le,10)}Ne.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Mt=null;function vs(C){Mt&&Mt(C)}function Qi(){Lr.stop()}function wg(){Lr.start()}let Lr=new kx;Lr.setAnimationLoop(vs),typeof self<"u"&&Lr.setContext(self),this.setAnimationLoop=function(C){Mt=C,ue.setAnimationLoop(C),C===null?Lr.stop():Lr.start()},ue.addEventListener("sessionstart",Qi),ue.addEventListener("sessionend",wg),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(G),G=ue.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,G,I),p=ze.get(C,v.length),p.init(G),v.push(p),K.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),oe.setFromProjectionMatrix(K,Ui,G.reversedDepth),W=this.localClippingEnabled,he=fe.init(this.clippingPlanes,W),m=J.get(C,b.length),m.init(),b.push(m),ue.enabled===!0&&ue.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&zh(le,G,-1/0,y.sortObjects)}zh(C,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,$),Pe=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Pe&&Fe.addToRenderList(m,C),this.info.render.frame++,he===!0&&fe.beginShadows();let q=p.state.shadowsArray;De.render(q,C,G),he===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,V=m.transmissive;if(p.setupLights(),G.isArrayCamera){let le=G.cameras;if(V.length>0)for(let ve=0,Le=le.length;ve<Le;ve++){let Ee=le[ve];Tg(Y,V,C,Ee)}Pe&&Fe.render(C);for(let ve=0,Le=le.length;ve<Le;ve++){let Ee=le[ve];Sg(m,C,Ee,Ee.viewport)}}else V.length>0&&Tg(Y,V,C,G),Pe&&Fe.render(C),Sg(m,C,G);I!==null&&D===0&&(Ye.updateMultisampleRenderTarget(I),Ye.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(y,C,G),ye.resetDefaultState(),w=-1,R=null,v.pop(),v.length>0?(p=v[v.length-1],he===!0&&fe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function zh(C,G,q,Y){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||oe.intersectsSprite(C)){Y&&me.setFromMatrixPosition(C.matrixWorld).applyMatrix4(K);let ve=X.update(C),Le=C.material;Le.visible&&m.push(C,ve,Le,q,me.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||oe.intersectsObject(C))){let ve=X.update(C),Le=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),me.copy(C.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),me.copy(ve.boundingSphere.center)),me.applyMatrix4(C.matrixWorld).applyMatrix4(K)),Array.isArray(Le)){let Ee=ve.groups;for(let je=0,Ze=Ee.length;je<Ze;je++){let Ge=Ee[je],ut=Le[Ge.materialIndex];ut&&ut.visible&&m.push(C,ve,ut,q,me.z,Ge)}}else Le.visible&&m.push(C,ve,Le,q,me.z,null)}}let le=C.children;for(let ve=0,Le=le.length;ve<Le;ve++)zh(le[ve],G,q,Y)}function Sg(C,G,q,Y){let V=C.opaque,le=C.transmissive,ve=C.transparent;p.setupLightsView(q),he===!0&&fe.setGlobalState(y.clippingPlanes,q),Y&&be.viewport(A.copy(Y)),V.length>0&&Oc(V,G,q),le.length>0&&Oc(le,G,q),ve.length>0&&Oc(ve,G,q),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Tg(C,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new rs(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?ya:Vi,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let le=p.state.transmissionRenderTarget[Y.id],ve=Y.viewport||A;le.setSize(ve.z*y.transmissionResolutionScale,ve.w*y.transmissionResolutionScale);let Le=y.getRenderTarget(),Ee=y.getActiveCubeFace(),je=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(E),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),Pe&&Fe.render(q);let Ze=y.toneMapping;y.toneMapping=Us;let Ge=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),he===!0&&fe.setGlobalState(y.clippingPlanes,Y),Oc(C,q,Y),Ye.updateMultisampleRenderTarget(le),Ye.updateRenderTargetMipmap(le),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Rt=0,Zt=G.length;Rt<Zt;Rt++){let zt=G[Rt],It=zt.object,We=zt.geometry,qt=zt.material,_t=zt.group;if(qt.side===Pt&&It.layers.test(Y.layers)){let ii=qt.side;qt.side=Rn,qt.needsUpdate=!0,Ag(It,q,Y,We,qt,_t),qt.side=ii,qt.needsUpdate=!0,ut=!0}}ut===!0&&(Ye.updateMultisampleRenderTarget(le),Ye.updateRenderTargetMipmap(le))}y.setRenderTarget(Le,Ee,je),y.setClearColor(E,L),Ge!==void 0&&(Y.viewport=Ge),y.toneMapping=Ze}function Oc(C,G,q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let V=0,le=C.length;V<le;V++){let ve=C[V],Le=ve.object,Ee=ve.geometry,je=ve.group,Ze=ve.material;Ze.allowOverride===!0&&Y!==null&&(Ze=Y),Le.layers.test(q.layers)&&Ag(Le,G,q,Ee,Ze,je)}}function Ag(C,G,q,Y,V,le){C.onBeforeRender(y,G,q,Y,V,le),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(y,G,q,Y,C,le),V.transparent===!0&&V.side===Pt&&V.forceSinglePass===!1?(V.side=Rn,V.needsUpdate=!0,y.renderBufferDirect(q,G,Y,V,C,le),V.side=zi,V.needsUpdate=!0,y.renderBufferDirect(q,G,Y,V,C,le),V.side=Pt):y.renderBufferDirect(q,G,Y,V,C,le),C.onAfterRender(y,G,q,Y,V,le)}function zc(C,G,q){G.isScene!==!0&&(G=te);let Y=Ae.get(C),V=p.state.lights,le=p.state.shadowsArray,ve=V.state.version,Le=Q.getParameters(C,V.state,le,G,q),Ee=Q.getProgramCacheKey(Le),je=Y.programs;Y.environment=C.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(C.isMeshStandardMaterial?Tt:Vt).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,je===void 0&&(C.addEventListener("dispose",ne),je=new Map,Y.programs=je);let Ze=je.get(Ee);if(Ze!==void 0){if(Y.currentProgram===Ze&&Y.lightsStateVersion===ve)return Cg(C,Le),Ze}else Le.uniforms=Q.getUniforms(C),C.onBeforeCompile(Le,y),Ze=Q.acquireProgram(Le,Ee),je.set(Ee,Ze),Y.uniforms=Le.uniforms;let Ge=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ge.clippingPlanes=fe.uniform),Cg(C,Le),Y.needsLights=Dy(C),Y.lightsStateVersion=ve,Y.needsLights&&(Ge.ambientLightColor.value=V.state.ambient,Ge.lightProbe.value=V.state.probe,Ge.directionalLights.value=V.state.directional,Ge.directionalLightShadows.value=V.state.directionalShadow,Ge.spotLights.value=V.state.spot,Ge.spotLightShadows.value=V.state.spotShadow,Ge.rectAreaLights.value=V.state.rectArea,Ge.ltc_1.value=V.state.rectAreaLTC1,Ge.ltc_2.value=V.state.rectAreaLTC2,Ge.pointLights.value=V.state.point,Ge.pointLightShadows.value=V.state.pointShadow,Ge.hemisphereLights.value=V.state.hemi,Ge.directionalShadowMap.value=V.state.directionalShadowMap,Ge.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ge.spotShadowMap.value=V.state.spotShadowMap,Ge.spotLightMatrix.value=V.state.spotLightMatrix,Ge.spotLightMap.value=V.state.spotLightMap,Ge.pointShadowMap.value=V.state.pointShadowMap,Ge.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=Ze,Y.uniformsList=null,Ze}function Eg(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Ta.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Cg(C,G){let q=Ae.get(C);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function Iy(C,G,q,Y,V){G.isScene!==!0&&(G=te),Ye.resetTextureUnits();let le=G.fog,ve=Y.isMeshStandardMaterial?G.environment:null,Le=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Tn,Ee=(Y.isMeshStandardMaterial?Tt:Vt).get(Y.envMap||ve),je=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ge=!!q.morphAttributes.position,ut=!!q.morphAttributes.normal,Rt=!!q.morphAttributes.color,Zt=Us;Y.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Zt=y.toneMapping);let zt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,It=zt!==void 0?zt.length:0,We=Ae.get(Y),qt=p.state.lights;if(he===!0&&(W===!0||C!==R)){let Gn=C===R&&Y.id===w;fe.setState(Y,C,Gn)}let _t=!1;Y.version===We.__version?(We.needsLights&&We.lightsStateVersion!==qt.state.version||We.outputColorSpace!==Le||V.isBatchedMesh&&We.batching===!1||!V.isBatchedMesh&&We.batching===!0||V.isBatchedMesh&&We.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&We.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&We.instancing===!1||!V.isInstancedMesh&&We.instancing===!0||V.isSkinnedMesh&&We.skinning===!1||!V.isSkinnedMesh&&We.skinning===!0||V.isInstancedMesh&&We.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&We.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&We.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&We.instancingMorph===!1&&V.morphTexture!==null||We.envMap!==Ee||Y.fog===!0&&We.fog!==le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==fe.numPlanes||We.numIntersection!==fe.numIntersection)||We.vertexAlphas!==je||We.vertexTangents!==Ze||We.morphTargets!==Ge||We.morphNormals!==ut||We.morphColors!==Rt||We.toneMapping!==Zt||We.morphTargetsCount!==It)&&(_t=!0):(_t=!0,We.__version=Y.version);let ii=We.currentProgram;_t===!0&&(ii=zc(Y,G,V));let No=!1,si=!1,$a=!1,Yt=ii.getUniforms(),fi=We.uniforms;if(be.useProgram(ii.program)&&(No=!0,si=!0,$a=!0),Y.id!==w&&(w=Y.id,si=!0),No||R!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Yt.setValue(U,"projectionMatrix",C.projectionMatrix),Yt.setValue(U,"viewMatrix",C.matrixWorldInverse);let Kn=Yt.map.cameraPosition;Kn!==void 0&&Kn.setValue(U,ie.setFromMatrixPosition(C.matrixWorld)),Te.logarithmicDepthBuffer&&Yt.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Yt.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),R!==C&&(R=C,si=!0,$a=!0)}if(V.isSkinnedMesh){Yt.setOptional(U,V,"bindMatrix"),Yt.setOptional(U,V,"bindMatrixInverse");let Gn=V.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Yt.setValue(U,"boneTexture",Gn.boneTexture,Ye))}V.isBatchedMesh&&(Yt.setOptional(U,V,"batchingTexture"),Yt.setValue(U,"batchingTexture",V._matricesTexture,Ye),Yt.setOptional(U,V,"batchingIdTexture"),Yt.setValue(U,"batchingIdTexture",V._indirectTexture,Ye),Yt.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&Yt.setValue(U,"batchingColorTexture",V._colorsTexture,Ye));let pi=q.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&ce.update(V,q,ii),(si||We.receiveShadow!==V.receiveShadow)&&(We.receiveShadow=V.receiveShadow,Yt.setValue(U,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(fi.envMap.value=Ee,fi.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(fi.envMapIntensity.value=G.environmentIntensity),si&&(Yt.setValue(U,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&ky(fi,$a),le&&Y.fog===!0&&re.refreshFogUniforms(fi,le),re.refreshMaterialUniforms(fi,Y,H,O,p.state.transmissionRenderTarget[C.id]),Ta.upload(U,Eg(We),fi,Ye)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ta.upload(U,Eg(We),fi,Ye),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Yt.setValue(U,"center",V.center),Yt.setValue(U,"modelViewMatrix",V.modelViewMatrix),Yt.setValue(U,"normalMatrix",V.normalMatrix),Yt.setValue(U,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Gn=Y.uniformsGroups;for(let Kn=0,Hh=Gn.length;Kn<Hh;Kn++){let Ir=Gn[Kn];tt.update(Ir,ii),tt.bind(Ir,ii)}}return ii}function ky(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Dy(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,G,q){let Y=Ae.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ae.get(C.texture).__webglTexture=G,Ae.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let q=Ae.get(C);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};let By=U.createFramebuffer();this.setRenderTarget=function(C,G=0,q=0){I=C,P=G,D=q;let Y=!0,V=null,le=!1,ve=!1;if(C){let Ee=Ae.get(C);if(Ee.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Ee.__webglFramebuffer===void 0)Ye.setupRenderTarget(C);else if(Ee.__hasExternalTextures)Ye.rebindTextures(C,Ae.get(C.texture).__webglTexture,Ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ge=C.depthTexture;if(Ee.__boundDepthTexture!==Ge){if(Ge!==null&&Ae.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(C)}}let je=C.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(ve=!0);let Ze=Ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?V=Ze[G][q]:V=Ze[G],le=!0):C.samples>0&&Ye.useMultisampledRTT(C)===!1?V=Ae.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?V=Ze[q]:V=Ze,A.copy(C.viewport),B.copy(C.scissor),_=C.scissorTest}else A.copy(ee).multiplyScalar(H).floor(),B.copy(Z).multiplyScalar(H).floor(),_=se;if(q!==0&&(V=By),be.bindFramebuffer(U.FRAMEBUFFER,V)&&Y&&be.drawBuffers(C,V),be.viewport(A),be.scissor(B),be.setScissorTest(_),le){let Ee=Ae.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,q)}else if(ve){let Ee=G;for(let je=0;je<C.textures.length;je++){let Ze=Ae.get(C.textures[je]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+je,Ze.__webglTexture,q,Ee)}}else if(C!==null&&q!==0){let Ee=Ae.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ee.__webglTexture,q)}w=-1},this.readRenderTargetPixels=function(C,G,q,Y,V,le,ve,Le=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(Ee=Ee[ve]),Ee){be.bindFramebuffer(U.FRAMEBUFFER,Ee);try{let je=C.textures[Le],Ze=je.format,Ge=je.type;if(!Te.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Y&&q>=0&&q<=C.height-V&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Le),U.readPixels(G,q,Y,V,Ue.convert(Ze),Ue.convert(Ge),le))}finally{let je=I!==null?Ae.get(I).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(C,G,q,Y,V,le,ve,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ve!==void 0&&(Ee=Ee[ve]),Ee)if(G>=0&&G<=C.width-Y&&q>=0&&q<=C.height-V){be.bindFramebuffer(U.FRAMEBUFFER,Ee);let je=C.textures[Le],Ze=je.format,Ge=je.type;if(!Te.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.bufferData(U.PIXEL_PACK_BUFFER,le.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Le),U.readPixels(G,q,Y,V,Ue.convert(Ze),Ue.convert(Ge),0);let Rt=I!==null?Ae.get(I).__webglFramebuffer:null;be.bindFramebuffer(U.FRAMEBUFFER,Rt);let Zt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await sx(U,Zt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,le),U.deleteBuffer(ut),U.deleteSync(Zt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,q=0){let Y=Math.pow(2,-q),V=Math.floor(C.image.width*Y),le=Math.floor(C.image.height*Y),ve=G!==null?G.x:0,Le=G!==null?G.y:0;Ye.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,ve,Le,V,le),be.unbindTexture()};let Ny=U.createFramebuffer(),Fy=U.createFramebuffer();this.copyTextureToTexture=function(C,G,q=null,Y=null,V=0,le=null){le===null&&(V!==0?(oa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=V,V=0):le=0);let ve,Le,Ee,je,Ze,Ge,ut,Rt,Zt,zt=C.isCompressedTexture?C.mipmaps[le]:C.image;if(q!==null)ve=q.max.x-q.min.x,Le=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,je=q.min.x,Ze=q.min.y,Ge=q.isBox3?q.min.z:0;else{let pi=Math.pow(2,-V);ve=Math.floor(zt.width*pi),Le=Math.floor(zt.height*pi),C.isDataArrayTexture?Ee=zt.depth:C.isData3DTexture?Ee=Math.floor(zt.depth*pi):Ee=1,je=0,Ze=0,Ge=0}Y!==null?(ut=Y.x,Rt=Y.y,Zt=Y.z):(ut=0,Rt=0,Zt=0);let It=Ue.convert(G.format),We=Ue.convert(G.type),qt;G.isData3DTexture?(Ye.setTexture3D(G,0),qt=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ye.setTexture2DArray(G,0),qt=U.TEXTURE_2D_ARRAY):(Ye.setTexture2D(G,0),qt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);let _t=U.getParameter(U.UNPACK_ROW_LENGTH),ii=U.getParameter(U.UNPACK_IMAGE_HEIGHT),No=U.getParameter(U.UNPACK_SKIP_PIXELS),si=U.getParameter(U.UNPACK_SKIP_ROWS),$a=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,zt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,zt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,je),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge);let Yt=C.isDataArrayTexture||C.isData3DTexture,fi=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let pi=Ae.get(C),Gn=Ae.get(G),Kn=Ae.get(pi.__renderTarget),Hh=Ae.get(Gn.__renderTarget);be.bindFramebuffer(U.READ_FRAMEBUFFER,Kn.__webglFramebuffer),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,Hh.__webglFramebuffer);for(let Ir=0;Ir<Ee;Ir++)Yt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(C).__webglTexture,V,Ge+Ir),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ae.get(G).__webglTexture,le,Zt+Ir)),U.blitFramebuffer(je,Ze,ve,Le,ut,Rt,ve,Le,U.DEPTH_BUFFER_BIT,U.NEAREST);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Ae.has(C)){let pi=Ae.get(C),Gn=Ae.get(G);be.bindFramebuffer(U.READ_FRAMEBUFFER,Ny),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,Fy);for(let Kn=0;Kn<Ee;Kn++)Yt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pi.__webglTexture,V,Ge+Kn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pi.__webglTexture,V),fi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gn.__webglTexture,le,Zt+Kn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gn.__webglTexture,le),V!==0?U.blitFramebuffer(je,Ze,ve,Le,ut,Rt,ve,Le,U.COLOR_BUFFER_BIT,U.NEAREST):fi?U.copyTexSubImage3D(qt,le,ut,Rt,Zt+Kn,je,Ze,ve,Le):U.copyTexSubImage2D(qt,le,ut,Rt,je,Ze,ve,Le);be.bindFramebuffer(U.READ_FRAMEBUFFER,null),be.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else fi?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(qt,le,ut,Rt,Zt,ve,Le,Ee,It,We,zt.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(qt,le,ut,Rt,Zt,ve,Le,Ee,It,zt.data):U.texSubImage3D(qt,le,ut,Rt,Zt,ve,Le,Ee,It,We,zt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,le,ut,Rt,ve,Le,It,We,zt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,le,ut,Rt,zt.width,zt.height,It,zt.data):U.texSubImage2D(U.TEXTURE_2D,le,ut,Rt,ve,Le,It,We,zt);U.pixelStorei(U.UNPACK_ROW_LENGTH,_t),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ii),U.pixelStorei(U.UNPACK_SKIP_PIXELS,No),U.pixelStorei(U.UNPACK_SKIP_ROWS,si),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$a),le===0&&G.generateMipmaps&&U.generateMipmap(qt),be.unbindTexture()},this.initRenderTarget=function(C){Ae.get(C).__webglFramebuffer===void 0&&Ye.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ye.setTextureCube(C,0):C.isData3DTexture?Ye.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ye.setTexture2DArray(C,0):Ye.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){P=0,D=0,I=null,be.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};function Ox(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ht,l=0;for(let u=0;u<n.length;++u){let d=n[u],h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,d=[];for(let h=0;h<n.length;++h){let f=n[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=n[h].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Ux(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][h]);let g=Ux(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Ux(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ht(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let d=c/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){let x=u.getComponent(h,g);a.setComponent(h+d,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function _p(n,e){if(e===Wf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Ma||e===Xl){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Ma)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var Vd=class extends cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Bp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new kp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Op(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ns.extractUrlBase(e);o=Ns.resolveURL(l,this.path)}else o=Ns.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new pa(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Wx){try{o[lt.KHR_BINARY_GLTF]=new zp(e)}catch(d){s&&s(d);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Yp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case lt.KHR_MATERIALS_UNLIT:o[d]=new wp;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[d]=new Hp(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[d]=new Gp;break;case lt.KHR_MESH_QUANTIZATION:o[d]=new Vp;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function bS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Mp=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Tn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ar(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new or(u),l.distance=d;break;case"spot":l=new Bl(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),fs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},wp=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,i){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Jt))}return Promise.all(s)}},Sp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ep=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Jt)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Pp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(a[0],a[1],a[2],Tn),Promise.all(r)}},Lp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ip=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(a[0],a[1],a[2],Tn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,Jt)),Promise.all(r)}},kp=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Dp=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Bp=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Np=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Fp=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Up=class{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},Op=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==bi.TRIANGLES&&l.mode!==bi.TRIANGLE_STRIP&&l.mode!==bi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let x=new Be,m=new F,p=new _n,b=new F(1,1,1),v=new li(g.geometry,g.material,h);for(let y=0;y<h;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&b.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,x.compose(m,p,b));for(let y in c)if(y==="_COLOR_0"){let T=c[y];v.instanceColor=new ir(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);Gt.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Wx="glTF",Zl=12,zx={JSON:1313821514,BIN:5130562},zp=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zl),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Wx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zl,r=new DataView(e,Zl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===zx.JSON){let l=new Uint8Array(e,Zl+o,a);this.content=i.decode(l)}else if(c===zx.BIN){let l=Zl+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Hp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=Xp[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=Xp[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],f=Ea[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}d(f)},a,l,Tn,h)})})}},Gp=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vp=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},Wd=class extends Is{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,d=(i-t)/u,h=d*d,f=h*d,g=e*l,x=g-l,m=-2*f+3*h,p=f-h,b=1-m,v=p-h+d;for(let y=0;y!==a;y++){let T=o[x+y+a],P=o[x+y+c]*u,D=o[g+y+a],I=o[g+y]*u;r[y]=b*T+v*P+m*D+p*I}return r}},vS=new _n,Wp=class extends Wd{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return vS.fromArray(r).normalize().toArray(r),r}},bi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ea={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hx={9728:$t,9729:Xn,9984:td,9985:xa,9986:ds,9987:Gi},Gx={33071:ts,33648:ia,10497:is},yp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},dr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},MS={CUBICSPLINE:void 0,LINEAR:zr,STEP:Or},bp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function wS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ls({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:zi})),n.DefaultMaterial}function ao(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function fs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function SS(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(i){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):n.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):n.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=d),r&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function TS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function AS(n){let e,t=n.extensions&&n.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+vp(t.attributes):e=n.indices+":"+vp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+vp(n.targets[i]);return e}function vp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function qp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ES(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var CS=new Be,Yp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new kl(this.options.manager):this.textureLoader=new Nl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pa(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return ao(r,a,s),fs(a,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Ns.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=yp[s.type],a=Ea[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ht(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=yp[s.type],l=Ea[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==d){let p=Math.floor(h/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,v=t.cache.get(b);v||(x=new l(a,p*f,s.count*f/u),v=new Gr(x,f/u),t.cache.add(b,v)),m=new nr(v,c,h%f/u,g)}else a===null?x=new l(s.count*c):x=new l(a,h,s.count*c),m=new Ht(x,c,g);if(s.sparse!==void 0){let p=yp.SCALAR,b=Ea[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new b(o[1],v,s.sparse.count*p),P=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let D=0,I=T.length;D<I;D++){let w=T[D];if(m.setX(w,P[D*c]),c>=2&&m.setY(w,P[D*c+1]),c>=3&&m.setZ(w,P[D*c+2]),c>=4&&m.setW(w,P[D*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=Hx[h.magFilter]||Xn,u.minFilter=Hx[h.minFilter]||Gi,u.wrapS=Gx[h.wrapS]||is,u.wrapT=Gx[h.wrapT]||is,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==$t&&u.minFilter!==Xn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let h=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(h),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new un(x);m.needsUpdate=!0,h(m)}),t.load(Ns.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),fs(d,o),d.userData.mimeType=o.mimeType||ES(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new ha,En.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new rr,En.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ls}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let d=s[lt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Tn),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,Jt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Pt);let u=r.alphaMode||bp.OPAQUE;if(u===bp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===bp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ct&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Ct&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ct){let d=r.emissiveFactor;a.emissive=new _e().setRGB(d[0],d[1],d[2],Tn)}return r.emissiveTexture!==void 0&&o!==Ct&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Jt)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),fs(d,r),t.associations.set(d,{materials:e}),r.extensions&&ao(s,d,r),d})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Vx(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=AS(l),d=s[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Vx(new ht,l,t),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?wS(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,b=l[f];if(m.mode===bi.TRIANGLES||m.mode===bi.TRIANGLE_STRIP||m.mode===bi.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new vl(x,b):new wt(x,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===bi.TRIANGLE_STRIP?p.geometry=_p(p.geometry,Xl):m.mode===bi.TRIANGLE_FAN&&(p.geometry=_p(p.geometry,Ma));else if(m.mode===bi.LINES)p=new Ps(x,b);else if(m.mode===bi.LINE_STRIP)p=new Wr(x,b);else if(m.mode===bi.LINE_LOOP)p=new Xr(x,b);else if(m.mode===bi.POINTS)p=new qr(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&TS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),fs(p,r),m.extensions&&ao(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&ao(s,d[0],r),d[0];let h=new gt;r.extensions&&ao(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new on(Yl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Bs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),fs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let h=new Be;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new wl(a,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",b)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],x=d[3],m=d[4],p=[];for(let v=0,y=h.length;v<y;v++){let T=h[v],P=f[v],D=g[v],I=x[v],w=m[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=i._createAnimationTracks(T,P,D,I,w);if(R)for(let A=0;A<R.length;A++)p.push(R[A])}let b=new Il(r,void 0,p);return fs(b,s),b})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,CS)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new da:l.length>1?u=new gt:l.length===1?u=l[0]:u=new Gt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),fs(u,r),r.extensions&&ao(i,u,r),r.matrix!==void 0){let d=new Be;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new gt;i.name&&(r.name=s.createUniqueName(i.name)),fs(r,i),i.extensions&&ao(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++)r.add(c[u]);let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof En||h instanceof un)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];dr[r.path]===dr.weights?e.traverse(function(h){h.morphTargetInfluences&&c.push(h.name?h.name:h.uuid)}):c.push(a);let l;switch(dr[r.path]){case dr.weights:l=os;break;case dr.rotation:l=as;break;case dr.translation:case dr.scale:l=ls;break;default:i.itemSize===1?l=os:l=ls;break}let u=s.interpolation!==void 0?MS[s.interpolation]:zr,d=this._getArrayFromAccessor(i);for(let h=0,f=c.length;h<f;h++){let g=new l(c[h]+"."+dr[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=qp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof as?Wp:Wd;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function RS(n,e,t){let i=e.attributes,s=new an;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let u=qp(Ea[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,c=new F;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let x=qp(Ea[h.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new An;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Vx(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Xp[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return dt.workingColorSpace!==Tn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),fs(n,e),RS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?SS(n,e.targets,t):n})}var Xx=[[26.8,-3.45,0],[28.4,-3.45,0],[30,-3.45,0],[31.6,-3.45,0],[33.2,-3.45,0],[26.54,-1.78,1],[26.54,-.18,1],[33.46,-1.78,1],[33.46,-.18,1],[28,.74,0],[29.6,.74,0]],PS=Xx.map(([n,e,t])=>[n-(t?.31:.73),n+(t?.31:.73),-e-(t?.73:.31),-e+(t?.73:.31),.8]),jp=[...PS,[27,32.87,2.76,2.76,1.93],[26.47,33.54,-1.66,-1.34,.05],[26.98,33.04,.01,2.69,.05],[26.35,27.05,-1.19,-.74,.05],[32.9,33.65,-1.19,-.74,.05]],Kp=[[26.04,33.96,.05,-3.96,1.96]];var qx=[[.23,2.97,1.9,2.04,.42],[1.3,1.96,.13,.46,.9446],[1.34,1.92,.16,.43,.4646],[.22,2.98,2.48,2.63,.74],[.17,.315,.58,1.57,.74],[2.885,3.03,.58,1.57,.74]];var HE=10+jp.length,Zp=[["C_Table_Long",.8,.4,.75],["L_Coffee_Table_Oval_",.558,.319,.42,!0],["L_Coffee_Table_Cloud_",.425,.24,.4,!0],["C_Table_Round_",.299,.299,.75,!0],["C_Table_Square_",.36,.36,.75],["K_Dining_Table_Round_",.479,.479,.75,!0],["B_Side_Table_",.248,.248,.556,!0],["B_Nightstand_",.225,.2,.56],["B_Dresser_",.52,.245,.885],["B_Bookshelf_Small_",.4,.15,1]],bt=n=>Zp.find(([e])=>e.endsWith("_")?n?.startsWith(e):n===e),Xd=n=>!!bt(n)||/Rug_|Welcome_Mat/.test(n);function Jl(n,[e,t,i]){let s=Math.cos(n.angle),r=Math.sin(n.angle),o=(e-n.pos[0])/n.size,a=(i-n.pos[2])/n.size;return[o*s-a*r,a*s+o*r]}function hr(n,e,t){let i=Math.cos(n.angle),s=Math.sin(n.angle);return[n.pos[0]+(e*i+t*s)*n.size,n.pos[1]+bt(n.key)[3]*n.size,n.pos[2]+(t*i-e*s)*n.size]}function $l(n,e,t){if(!n?.pos||!bt(n.key))return!1;let[,i,s,,r]=bt(n.key);return r?(e/i)**2+(t/s)**2<=1.000001:Math.abs(e)<=i+1e-6&&Math.abs(t)<=s+1e-6}var lo=[["GH_BackLeft",.81,-2.48,.75,.275,.66,"Left planting bench"],["GH_BackRight",2.39,-2.48,.75,.275,.66,"Right planting bench"],["GH_Left",.32,-1.075,.275,.625,.66,"Left side bench"],["GH_Right",2.88,-1.075,.275,.625,.66,"Right side bench"],["GH_Low",1.6,-1.97,1.5,.175,.34,"Low bench"],["GH_Potting",1.631575,-.292954,.45,.28,.8646,"Potting table"]];for(let[n,,,e,t,i]of lo)Zp.push([n,e,t,i]);Zp.push(["GH_Lower",.4,.23,.3846]);var zs=n=>n?.startsWith("GH_"),Ql=n=>[1,4,5,26,27,28,29,30,31].includes(n);function Ca(n){return{...n,id:n.id+":low",key:"GH_Lower"}}function co(n,e){if(typeof e!="string")return;let t=e.endsWith(":low"),i=n.find(s=>s.id===(t?e.slice(0,-4):e));return t?i?.key==="GH_Potting"?Ca(i):void 0:i}function Yx(n,e,t){let[,i,s]=bt(n),r=Math.abs(Math.cos(e)),o=Math.abs(Math.sin(e)),a=(r*i+o*s)*t,c=(o*i+r*s)*t;return zs(n)?[.04+a,3.16-a,-2.76+c,-.01-c,.08]:[26+a,34-a,-4+c,2-c,.05]}var Dt={ElephantEar:["Giant elephant ear","Alocasia macrorrhizos",2,"Monstera","ear",3764819,12245647],Flamingo:["Flamingo flower","Anthurium andraeanum",2,"PeaceLily","heart",3437140,14235985],Prayer:["Prayer plant","Maranta leuconeura",1,"Calathea","vein",7640654,12077138],Rattler:["Rattlesnake plant","Goeppertia insignis",2,"Calathea","vein",9681236,2510641],Shamrock:["Purple shamrock","Oxalis triangularis",1,"Pilea","clover",7420013,15976680],Clover:["Lucky clover","Oxalis tetraphylla",0,"Pilea","clover",7907137,14971274],PurpleHeart:["Purple heart","Tradescantia pallida",0,"Pothos","trail",8408722,16423879],SilverInch:["Silver inch plant","Tradescantia zebrina",1,"Pothos","trail",7820159,12768969],Spiderwort:["River spiderwort","Tradescantia fluminensis",0,"Pothos","trail",5019988,16777215],BoatLily:["Boat lily","Tradescantia spathacea",1,"Aloe","rosette",4749394,8205425],Century:["Century plant","Agave americana",1,"Aloe","rosette",6526866,11783089],RoyalAgave:["Royal agave","Agave victoriae-reginae",2,"Echeveria","rosette",4286794,16050370],LaceAloe:["Lace aloe","Aristaloe aristata",1,"Echeveria","rosette",4751458,13427891],Houseleek:["Common houseleek","Sempervivum tectorum",0,"Echeveria","rosette",8169310,10109010],WaxAgave:["Moulded wax succulent","Echeveria agavoides",1,"Echeveria","rosette",10534003,14963528],Beans:["Jelly bean plant","Sedum \xD7 rubrotinctum",1,"JadePlant","bean",8563541,14312e3],Spear:["African spear","Dracaena angolensis",0,"SnakePlant","spear",5212523,10733715],Clivia:["Bush lily","Clivia miniata",1,"PeaceLily","fan",3699270,16742705],Barbados:["Barbados lily","Hippeastrum puniceum",2,"PeaceLily","fan",4950862,15747377],FairyLily:["White rain lily","Zephyranthes candida",0,"Pilea","fan",5603900,16775908],RainLily:["Pink rain lily","Zephyranthes carinata",1,"Pilea","fan",5606983,16222893],Paperwhite:["Paperwhite","Narcissus papyraceus",1,"Pilea","fan",6459993,16776171],Cyclamen:["Persian cyclamen","Cyclamen persicum",2,"AfricanViolet","heart",4417874,15287161],Gerbera:["Barberton daisy","Gerbera jamesonii",1,"AfricanViolet","daisy",4950073,16740936]},vi={ElephantEar:[0,1,2,3,5,7],Flamingo:[0,1,3,5],Prayer:[0,1,6,7],Rattler:[0,1,6],Shamrock:[0,6],Clover:[0,5,7],PurpleHeart:[0,4,6],SilverInch:[0,4,5,6],Spiderwort:[0,3,4,5,7],BoatLily:[0,4,5,6],Century:[0,1,5,6],RoyalAgave:[0,5,6],LaceAloe:[0,1,5],Houseleek:[0,1,4,5],WaxAgave:[0,1,4,5],Beans:[0,4],Spear:[0,5,6],Clivia:[0,2,5,6],Barbados:[0,6],FairyLily:[0,5],RainLily:[0,5],Paperwhite:[0,6],Cyclamen:[0,1,6],Gerbera:[0,5]},jx={ZebraEar:["Zebra alocasia","Alocasia zebrina",2,"Monstera","shield",4749634,15195274],VelvetEar:["Black velvet alocasia","Alocasia reginula",2,"Calathea","shield",1523253,15331039],Taro:["Taro","Colocasia esculenta",1,"Monstera","shield",6854722,13100152],AngelWings:["Angel wings","Caladium bicolor",1,"Calathea","shield",4227913,16099771],Arrowhead:["Arrowhead plant","Syngonium podophyllum",0,"Pothos","shield",8631898,14740151],Glory:["Glorious philodendron","Philodendron gloriosum",2,"Monstera","shield",2251843,13822402],Evergreen:["Chinese evergreen","Aglaonema commutatum",1,"PeaceLily","broad",3302982,11717804],DumbCane:["Dumb cane","Dieffenbachia seguine",1,"PeaceLily","broad",5018435,14739349],FragrantEar:["Night-scented lily","Alocasia odora",2,"Monstera","shield",4556870,9812050],Peacock:["Peacock plant","Goeppertia makoyana",2,"Calathea","broad",10537326,2708805],Pinstripe:["Pinstripe calathea","Goeppertia ornata",2,"Calathea","broad",1919288,16556473],Fishbone:["Fishbone prayer plant","Ctenanthe burle-marxii",1,"Calathea","broad",10466962,2251579],BabyRubber:["Baby rubber plant","Peperomia obtusifolia",0,"JadePlant","mound",4818246,9284185],Watermelon:["Watermelon peperomia","Peperomia argyreia",1,"Pilea","mound",3438147,12047297],Ripple:["Ripple peperomia","Peperomia caperata",1,"Pilea","mound",5929026,2112560],Aluminium:["Aluminium plant","Pilea cadierei",0,"Pilea","mound",3769169,14016453],Nerve:["Nerve plant","Fittonia albivenis",0,"Pilea","mound",3434819,16573660],Polka:["Polka dot plant","Hypoestes phyllostachya",0,"Pilea","mound",4489811,16161464],TorchAloe:["Torch aloe","Aloe arborescens",1,"Aloe","spike",5540466,16079919],Foxtail:["Foxtail agave","Agave attenuata",1,"Aloe","spike",8760698,11915669],Yucca:["Adam\u2019s needle","Yucca filamentosa",0,"Aloe","spike",5797705,16117724],Dragon:["Madagascar dragon tree","Dracaena reflexa var. angustifolia",1,"SnakePlant","palm",5601611,12008011],Ponytail:["Ponytail palm","Beaucarnea recurvata",2,"SnakePlant","palm",7971906,12437331],TiPlant:["Ti plant","Cordyline fruticosa",1,"SnakePlant","palm",8729685,15360650],Buttons:["String of buttons","Crassula perforata",1,"JadePlant","chain",9547406,13198429],Burro:["Burro\u2019s tail","Sedum morganianum",1,"Pothos","chain",8500642,11851438],ElephantBush:["Elephant bush","Portulacaria afra",0,"JadePlant","chain",6004552,9584451],Kalanchoe:["Florist\u2019s kalanchoe","Kalanchoe blossfeldiana",0,"JadePlant","chain",3639629,15225426],WaxPlant:["Wax plant","Hoya carnosa",2,"Pothos","chain",3303760,16761300],Hearts:["String of hearts","Ceropegia woodii",1,"Pothos","chain",9545625,6435925],Viola:["Wild pansy","Viola tricolor",0,"Pilea","bloom",5801028,7619984],Violet:["Sweet violet","Viola odorata",0,"Pilea","bloom",4031037,8608691],Primrose:["Primrose","Primula vulgaris",0,"AfricanViolet","bloom",6328628,16769924],Daisy:["English daisy","Bellis perennis",0,"Pilea","bloom",4818759,16774891],Gazania:["Treasure flower","Gazania rigens",1,"AfricanViolet","bloom",6328410,16480041],Calendula:["Pot marigold","Calendula officinalis",0,"AfricanViolet","bloom",6393914,16758054],Tulip:["Garden tulip","Tulipa gesneriana",1,"Pilea","bulb",5473639,14234704],Daffodil:["Wild daffodil","Narcissus pseudonarcissus",1,"Pilea","bulb",6000965,16440130],Muscari:["Grape hyacinth","Muscari armeniacum",1,"Pilea","bulb",6521930,4414660],Hyacinth:["Garden hyacinth","Hyacinthus orientalis",2,"Pilea","bulb",5474114,14782653],Crocus:["Spring crocus","Crocus vernus",1,"Pilea","bulb",4484150,11699679],Snowdrop:["Snowdrop","Galanthus nivalis",1,"Pilea","bulb",6653287,16776692]};Object.assign(Dt,jx);for(let[n,e]of Object.entries(jx))vi[n]=["bulb","bloom"].includes(e[4])?[0,5]:["palm","broad","shield"].includes(e[4])?[0,1,3,5,6]:[0,1,5,7];var LS=[["Sunflower","Sunflower","Helianthus annuus","ray",19,16763934,16749092,5712151,0],["BrownEye","Black-eyed Susan","Rudbeckia hirta","ray",13,16756235,16153369,3744053,0],["Coneflower","Purple coneflower","Echinacea purpurea","cone",16,14312881,16751547,12013601,1],["Cosmos","Garden cosmos","Cosmos bipinnatus","ray",8,15152520,16764128,16759583,0],["Sulphur","Sulphur cosmos","Cosmos sulphureus","ray",8,16738311,16763691,9521443,0],["Zinnia","Elegant zinnia","Zinnia elegans","ruffle",11,16730494,16744759,16767796,1],["Gaillardia","Blanket flower","Gaillardia aristata","ray",13,14956077,16746264,7740707,1],["Coreopsis","Lanceleaf tickseed","Coreopsis lanceolata","ray",8,16766250,16757516,12806663,0],["Cornflower","Cornflower","Centaurea cyanus","ruffle",10,4479470,6917887,2696281,1],["Chamomile","German chamomile","Matricaria chamomilla","cone",15,16776692,16775909,16758555,0],["Marigold","French marigold","Tagetes patula","ruffle",10,16747794,15091987,16763668,0],["Aztec","African marigold","Tagetes erecta","ruffle",14,16757015,16766817,16217864,1],["Dahlia","Scarlet dahlia","Dahlia coccinea","ruffle",12,14557507,16737071,16759300,2],["ChinaAster","China aster","Callistephus chinensis","ruffle",16,11564783,15506643,16564805,1],["Buttercup","Persian buttercup","Ranunculus asiaticus","rose",9,16759679,16729976,8865053,2],["ChinaRose","China rose","Rosa chinensis","rose",6,15673676,16746408,16756256,2],["Peony","Chinese peony","Paeonia lactiflora","rose",8,16753868,16772591,16760865,2],["Camellia","Japanese camellia","Camellia japonica","rose",7,13768517,16741009,16431666,2],["Carnation","Carnation","Dianthus caryophyllus","ruffle",8,16074608,16760026,13706089,1],["Gardenia","Cape jasmine","Gardenia jasminoides","rose",6,16777200,16773326,16767865,2],["Poppy","Corn poppy","Papaver rhoeas","cup",4,16067368,16736085,2103081,0],["California","California poppy","Eschscholzia californica","cup",4,16744964,16760601,16562199,0],["Anemone","Poppy anemone","Anemone coronaria","cup",7,7556834,16137575,2496568,1],["Flax","Blue flax","Linum perenne","cup",5,6594047,9686015,16773052,0],["MossRose","Moss rose","Portulaca grandiflora","cup",6,16719240,16752150,16769332,0],["Hibiscus","Chinese hibiscus","Hibiscus rosa-sinensis","flared",5,16724545,16747589,16766505,2],["Petunia","Violet petunia","Petunia integrifolia","flared",5,9840837,13386450,4331092,0],["Bells","Canterbury bells","Campanula medium","flared",5,9662972,14260715,16774341,1],["Lisianthus","Prairie gentian","Eustoma grandiflorum","flared",5,6835417,16762601,16768883,2],["Balsam","Busy Lizzie","Impatiens walleriana","cup",5,16732546,16742739,16773597,0],["Lavender","English lavender","Lavandula angustifolia","spires",7,9593038,7558363,12953339,0],["Salvia","Scarlet sage","Salvia splendens","spires",6,16724002,15013430,16742727,1],["GrapeSage","Mealycup sage","Salvia farinacea","spires",8,6441965,7896575,13293823,1],["Lupine","Bigleaf lupine","Lupinus polyphyllus","spires",9,6706907,15758015,16772567,2],["Snapdragon","Snapdragon","Antirrhinum majus","spires",6,16740498,16762435,16773540,1],["Foxglove","Common foxglove","Digitalis purpurea","spires",7,12267910,15894466,16769775,2],["Heather","Common heather","Calluna vulgaris","spires",8,12798102,15706842,16767222,0],["BlazingStar","Dense blazing star","Liatris spicata","spires",8,12802258,10043324,15707644,1],["Catnip","Catmint","Nepeta racemosa","spires",6,8091119,11051244,15264254,0],["Hollyhock","Hollyhock","Alcea rosea","spires",5,12590417,16757451,16374884,1],["Hydrangea","Bigleaf hydrangea","Hydrangea macrophylla","cluster",4,7575295,16422607,16775900,2],["Yarrow","Common yarrow","Achillea millefolium","cluster",5,16776172,16751530,16764510,0],["Lantana","Common lantana","Lantana camara","cluster",4,16739391,16759320,16772932,1],["Phlox","Garden phlox","Phlox paniculata","cluster",5,14569892,16764405,16645616,1],["SweetWilliam","Sweet William","Dianthus barbatus","cluster",5,15218533,16751030,16777215,0],["ForgetMeNot","Wood forget-me-not","Myosotis sylvatica","cluster",5,5675007,9096191,16767526,0],["TigerLily","Tiger lily","Lilium lancifolium","lily",6,16737042,16748583,6694408,2],["EasterLily","Easter lily","Lilium longiflorum","lily",6,16777204,16775644,15380274,1],["Daylily","Orange daylily","Hemerocallis fulva","lily",6,16282913,15025687,16767538,0],["Agapanthus","African lily","Agapanthus africanus","cluster",6,6315235,9874175,15789567,1]];for(let[n,e,t,i,s,r,o,a,c]of LS){let l=["spires","lily","rose"].includes(i)||n==="Sunflower"?"PeaceLily":"Pilea";Dt[n]=[e,t,c,l,"meadow",i==="spires"?5870183:4687678,r,{form:i,n:s,b:o,centre:a}],vi[n]=[0,5]}var fr={Harakeke:["Harakeke","Phormium tenax",0,"New Zealand flax",4617800,12008228,"Summer"],Wharariki:["Wharariki","Phormium cookianum",1,"Mountain flax",9218888,13677867,"Summer"],TiKouka:["T\u012B k\u014Duka","Cordyline australis",1,"Cabbage tree",5798703,16774094,"Spring"],Rengarenga:["Rengarenga","Arthropodium cirratum",0,"Rock lily",8366403,16775920,"Spring"],Kowhai:["K\u014Dwhai","Sophora microphylla",1,"Small-leaved k\u014Dwhai",6853698,16760857,"Spring"],Kakabeak:["K\u0101k\u0101beak","Clianthus puniceus",2,"K\u014Dwhai ngutu-k\u0101k\u0101",3903567,14954792,"Spring"],Pohutukawa:["P\u014Dhutukawa","Metrosideros excelsa",2,"New Zealand Christmas tree",3765084,14754604,"Summer"],Manuka:["M\u0101nuka","Leptospermum scoparium",0,"Tea tree",4289867,16775922,"Spring"],PurpleHebe:["Purple hebe","Veronica speciosa",0,"Hebe",2648648,11937656,"Summer"],Nikau:["N\u012Bkau","Rhopalostylis sapida",2,"N\u012Bkau palm",3308857],Ponga:["Ponga","Alsophila dealbata",2,"Silver fern",4290631],Horoeka:["Horoeka","Pseudopanax crassifolius",1,"Lancewood",6641476]};for(let[n,[e,t,i,,s,r]]of Object.entries(fr))Dt[n]=[e,t,i,["Manuka","Rengarenga","PurpleHebe"].includes(n)?"Pilea":"PeaceLily","native",s,r],vi[n]=["Harakeke","Wharariki","TiKouka","PurpleHebe"].includes(n)?[0,5,6]:[0,1];var Jp={StarCactus:["Star cactus","Astrophytum asterias","globe",8,.69,.75,5867382,16767562,0,2],GoatHorn:["Goat\u2019s horn cactus","Astrophytum capricorne","globe",8,.52,1.27,3699024,16767806,8469801,1],BishopCap:["Bishop\u2019s cap","Astrophytum myriostigma","star",5,.65,1.23,9547423,16772482,0,1],MonkHood:["Monk\u2019s hood cactus","Astrophytum ornatum","star",8,.56,1.55,5149799,16764485,16109430,1],BlueBarrel:["Blue barrel cactus","Ferocactus glaucescens","globe",13,.67,1.1,6594206,16768054,16768633,1],DevilsTongue:["Devil\u2019s tongue cactus","Ferocactus latispinus","globe",14,.74,.88,7510346,11744391,13385771,1],GoldenBall:["Golden ball cactus","Parodia leninghausii","cluster",16,.38,1.54,9283911,16769860,16759608,0],Snowball:["Snowball cactus","Mammillaria candida","wreath",18,.58,1.03,9155749,16751294,16775662,1],OldLady:["Old lady cactus","Mammillaria hahniana","wreath",16,.64,1.03,8955e3,14947184,16773076,0],GoldLace:["Gold lace cactus","Mammillaria elongata","cluster",11,.215,1.12,10005070,16774578,16033362,0],Thimble:["Thimble cactus","Mammillaria vetula subsp. gracilis","cluster",9,.24,.77,4621912,16771993,16775144,0],Peanut:["Peanut cactus","Echinopsis chamaecereus","cluster",9,.168,.93,8434240,16730402,16772038,0],CrownCactus:["Crown cactus","Rebutia minuscula","cluster",10,.34,.65,4559957,16724006,16771502,0],EasterLilyCactus:["Easter lily cactus","Echinopsis oxygona","trumpet",12,.6,1.04,3765568,16762602,14991218,1],Domino:["Domino cactus","Echinopsis subdenudata","trumpet",10,.6,.88,2912580,16775154,0,1],Rainbow:["Rainbow hedgehog","Echinocereus rigidissimus","pillar",18,.38,1.52,7640164,15737241,16291222,2],BlueTorch:["Blue torch cactus","Pilosocereus pachycladus","pillar",9,.365,2.08,4689579,16775919,15844443,2],PeruvianApple:["Peruvian apple cactus","Cereus repandus","pillar",7,.41,2.17,3901812,16773600,9785661,1],IndianFig:["Indian fig cactus","Opuntia ficus-indica","pad",0,.42,1,6922336,16756248,16768668,0],VioletPear:["Violet prickly pear","Opuntia macrocentra","pad",0,.39,.94,9462917,16767520,5583685,2],Thanksgiving:["Thanksgiving cactus","Schlumbergera truncata","joint",0,0,0,4555841,16729910,0,0],Russelliana:["Russell\u2019s holiday cactus","Schlumbergera russelliana","joint",0,0,0,3441495,16265607,0,1],AstroMix:["Hybrid star cactus","Astrophytum asterias \xD7 A. capricorne","globe",8,.606,1,5341547,16763432,9852729,2]};for(let[n,[e,t,,,,,i,s,,r]]of Object.entries(Jp))Dt[n]=[e,t,r,"BarrelCactus","cactus",i,s],vi[n]=[0,1,7];for(let[n,e,t,i]of[["Formosa","Formosa lily","Lilium formosanum",16772585],["Formolongi","Hybrid trumpet lily","Lilium \xD7 formolongi",16775670]])Dt[n]=[e,t,1,"PeaceLily","meadow",5542211,i,{form:"lily",n:6,b:16775659,centre:16758598}],vi[n]=[0,5];for(let[n,e,t,i]of[["Equestris","Horse orchid","Phalaenopsis equestris",16287678],["Aphrodite","Aphrodite\u2019s moth orchid","Phalaenopsis aphrodite",16776175],["Intermedia","Intermediate moth orchid","Phalaenopsis \xD7 intermedia",16366286],["Artemis","Artemis orchid","Phalaenopsis Artemis",14785750]])Dt[n]=[e,t,2,"PeaceLily","orchid",4552523,i],vi[n]=[0,1,5];Dt.FlaxMix=["Hybrid flax","Phormium tenax \xD7 P. cookianum",1,"PeaceLily","native",6721863,13795888];vi.FlaxMix=[0,5,6];Dt.WaxMix=["Hybrid wax rosette","Echeveria agavoides \xD7 E. elegans",1,"Echeveria","rosette",9881243,16749148];vi.WaxMix=[0,1,5];Dt.Echeveria=["Mexican snowball","Echeveria elegans",1,"Echeveria","rosette",8960942,16746865];vi.Echeveria=[0,1,5];var uo=Object.fromEntries(Object.entries({Aroid:"Monstera Pothos Plant_HeartVine PeaceLily ZZPlant",Ficus:"FiddleLeafFig RubberPlant",Agave:"SnakePlant SpiderPlant Plant_Bamboo Plant_SpikyHanging",BirdOfParadise:"BirdOfParadise",Palm:"ArecaPalm",Olive:"OliveTree",Aloe:"Aloe Haworthia Echeveria",Crassula:"JadePlant Plant_Small",Calathea:"Calathea",Pilea:"Pilea",AfricanViolet:"AfricanViolet",Orchid:"Orchid",Cactus:"ChristmasCactus BarrelCactus SaguaroCactus BunnyEarCactus",Fern:"Fern",Senecio:"StringOfPearls",Ivy:"Ivy",Herb:"HerbPot_Basil HerbPot_Mint HerbPot_Rosemary",AirPlant:"AirPlant_Stand"}).flatMap(([n,e])=>e.split(" ").map(t=>[t,n])));for(let[n,e]of Object.entries(Dt))uo[n]=uo[e[3]];var ec={"Jade glaze":[2717798,10150595,0],"Blue porcelain":[16380366,3165866,1],Honeycomb:[14915624,16772498,2],"Plum velvet":[6829662,15516830,0],"Coral stripes":[16086884,16770227,1],"Midnight gold":[2176595,15380831,2],"Lilac mist":[11639512,16771583,3],"Sea glass":[7456712,2254210,3],Matcha:[9152593,14871980,1],"Rose quartz":[15176367,16773083,2],Charcoal:[4277067,10918280,3],"Winter berry":[10825020,16772556,0]},qd=["Cream","Pink","Terracotta",...Object.keys(ec)],fn=36e5;function Fn(n,e){let t=(e-n.born)/fn+n.boost;return t>=120?3:t>=60?2:t>=24?1:0}function Yd(n,e){let t=Dt[n.type]?.[3]||n.type;return(e===0?"Sprout_"+uo[n.type]:t+["","_Seedling","_Young",""][e])+"_"+(ec[n.color]?"Cream":n.color)+".glb"}var tc=[[.22,2.98,2.61,2.65,1.15],[.22,2.98,2.32,2.37,.74],[.16,.19,.58,1.57,1.15],[3.01,3.04,.58,1.57,1.15],[.43,.48,.58,1.57,.74],[2.72,2.77,.58,1.57,.74],[.31,.83,.22,.25,.08],[2.37,2.89,.22,.25,.08],[.78,.78,.7,2.1,1.87],[2.42,2.42,.7,2.1,1.87],...jp,...qx,[26.13,33.87,-1.87,3.87,.05],[.16,3.04,.16,2.64,.08]];function Ra([n,e,t],i=[]){if(typeof n=="string")return hr(co(i,n),e,t);let[s,r,o,a,c]=tc[n];return[s+e*(r-s),c,-o-t*(a-o)]}function $p(n,e,t,i=[]){if(!Array.isArray(n)||n.length!==3||!n.slice(1).every(Number.isFinite))return!1;let[s,r,o]=n;if(typeof s=="string"){if(!$l(co(i,s),r,o))return!1}else if(!Number.isInteger(s)||!tc[s]||i.length&&Ql(s)||s>=10&&s<=20||!n.slice(1).every(u=>u>=0&&u<=1))return!1;let[a,c,l]=Ra(n,i);return!e.some((u,d)=>{if(!u?.pos||d===t)return!1;let[h,f,g]=Ra(u.pos,i);return Math.abs(f-c)<.3&&Math.hypot(a-h,l-g)<.315})}function Kx(n,e,t,i,s,r){let o=i<.2,a=o?s?1.05:.86:r?.5:.64,c=o?1.48:r?s?.63:.58:s?.87:.74,l=[.42,.62,.82,1][n];return Math.min([.8,.86,.96,1][n],l*a/e,l*c/t)}var Zx=`<style>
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
`;var Jx={type:"change"},em={type:"start"},Qx={type:"end"},jd=new gi,$x=new Wn,kS=Math.cos(70*Yl.DEG2RAD),pn=new F,$n=2*Math.PI,Lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qp=1e-6,Kd=class extends Ul{constructor(e,t=null){super(e,t),this.state=Lt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lr.ROTATE,MIDDLE:lr.DOLLY,RIGHT:lr.PAN},this.touches={ONE:cr.ROTATE,TWO:cr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new _n,this._lastTargetPosition=new F,this._quat=new _n().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ga,this._sphericalDelta=new ga,this._scale=1,this._panOffset=new F,this._rotateStart=new pe,this._rotateEnd=new pe,this._rotateDelta=new pe,this._panStart=new pe,this._panEnd=new pe,this._panDelta=new pe,this._dollyStart=new pe,this._dollyEnd=new pe,this._dollyDelta=new pe,this._dollyDirection=new F,this._mouse=new pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=BS.bind(this),this._onPointerDown=DS.bind(this),this._onPointerUp=NS.bind(this),this._onContextMenu=VS.bind(this),this._onMouseWheel=OS.bind(this),this._onKeyDown=zS.bind(this),this._onTouchStart=HS.bind(this),this._onTouchMove=GS.bind(this),this._onMouseDown=FS.bind(this),this._onMouseMove=US.bind(this),this._interceptControlDown=WS.bind(this),this._interceptControlUp=XS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jx),this.update(),this.state=Lt.NONE}update(e=null){let t=this.object.position;pn.copy(t).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=$n:i>Math.PI&&(i-=$n),s<-Math.PI?s+=$n:s>Math.PI&&(s-=$n),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),t.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=pn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(jd.origin.copy(this.object.position),jd.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jd.direction))<kS?this.object.lookAt(this.target):($x.setFromNormalAndCoplanarPoint(this.object.up,this.target),jd.intersectPlane($x,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qp||this._lastTargetPosition.distanceToSquared(this.target)>Qp?(this.dispatchEvent(Jx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){pn.setFromMatrixColumn(t,0),pn.multiplyScalar(-e),this._panOffset.add(pn)}_panUp(e,t){this.screenSpacePanning===!0?pn.setFromMatrixColumn(t,1):(pn.setFromMatrixColumn(t,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(e),this._panOffset.add(pn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;pn.copy(s).sub(this.target);let r=pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function DS(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function BS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function NS(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qx),this.state=Lt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function FS(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case lr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Lt.DOLLY;break;case lr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Lt.ROTATE}break;case lr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Lt.PAN}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(em)}function US(n){switch(this.state){case Lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function OS(n){this.enabled===!1||this.enableZoom===!1||this.state!==Lt.NONE||(n.preventDefault(),this.dispatchEvent(em),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Qx))}function zS(n){this.enabled!==!1&&this._handleKeyDown(n)}function HS(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case cr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Lt.TOUCH_ROTATE;break;case cr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Lt.TOUCH_PAN;break;default:this.state=Lt.NONE}break;case 2:switch(this.touches.TWO){case cr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Lt.TOUCH_DOLLY_PAN;break;case cr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Lt.TOUCH_DOLLY_ROTATE;break;default:this.state=Lt.NONE}break;default:this.state=Lt.NONE}this.state!==Lt.NONE&&this.dispatchEvent(em)}function GS(n){switch(this._trackPointer(n),this.state){case Lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Lt.NONE}}function VS(n){this.enabled!==!1&&n.preventDefault()}function WS(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function XS(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Pa={C_Table_Long:["Long planting table",36],B_Alarm_Clock_Mint:["Alarm Clock Mint",13],B_Alarm_Clock_Pink:["Alarm Clock Pink",20],B_Alarm_Clock_Red:["Alarm Clock Red",18],B_Beanbag_Mint:["Beanbag Mint",21],B_Beanbag_Pink:["Beanbag Pink",15],B_Beanbag_Plum:["Beanbag Plum",14],B_Blanket_Basket:["Blanket Basket",14],B_Book_Open:["Book Open",11],B_Books_Stack_Pastel:["Books Stack Pastel",15],B_Books_Stack_Warm:["Books Stack Warm",13],B_Bookshelf_Small_Empty:["Bookshelf Small Empty",18],B_Bookshelf_Small_Filled:["Bookshelf Small Filled",18],B_Candle_Lit:["Candle Lit",16],B_Candle_Unlit:["Candle Unlit",22],B_Cat_Bed_Mint:["Cat Bed Mint",17],B_Cat_Bed_Pink:["Cat Bed Pink",11],B_Cat_Tree_Mint:["Cat Tree Mint",36],B_Cat_Tree_Pink:["Cat Tree Pink",30],B_Computer_Retro_Off:["Computer Retro Off",14],B_Computer_Retro_On:["Computer Retro On",11],B_Console_Retro_Lilac:["Console Retro Lilac",14],B_Console_Retro_Mint:["Console Retro Mint",15],B_Controller_Lilac:["Controller Lilac",18],B_Controller_Mint:["Controller Mint",19],B_Controller_Pink:["Controller Pink",13],B_Desk_Chair_Mint:["Desk Chair Mint",23],B_Desk_Chair_Pink:["Desk Chair Pink",17],B_Desk_Chair_Plum:["Desk Chair Plum",16],B_Desk_Lamp_Mint:["Desk Lamp Mint",21],B_Desk_Lamp_Pink:["Desk Lamp Pink",15],B_Desk_Lamp_Plum:["Desk Lamp Plum",14],B_Dresser_Birch:["Dresser Birch",30],B_Dresser_Honey:["Dresser Honey",31],B_Fishbowl:["Fishbowl",14],B_Floor_Lamp_Cream:["Floor Lamp Cream",16],B_Floor_Lamp_Pink:["Floor Lamp Pink",21],B_Game_Cartridges:["Game Cartridges",13],B_Globe:["Globe",11],B_Handheld_Lilac:["Handheld Lilac",23],B_Handheld_Mint:["Handheld Mint",11],B_Handheld_Pink:["Handheld Pink",18],B_Headphones_Mint:["Headphones Mint",21],B_Headphones_Pink:["Headphones Pink",15],B_Headphones_White:["Headphones White",22],B_Lamp_Bedside_Mint:["Lamp Bedside Mint",19],B_Lamp_Bedside_Pink:["Lamp Bedside Pink",13],B_Lamp_Bedside_Plum:["Lamp Bedside Plum",12],B_Laundry_Basket:["Laundry Basket",18],B_Nightstand_Birch:["Nightstand Birch",18],B_Nightstand_Honey:["Nightstand Honey",19],B_Photo_Frame_Table_Kitty:["Photo Frame Table Kitty",21],B_Photo_Frame_Table_Sunset:["Photo Frame Table Sunset",13],B_Piggy_Bank_Mint:["Piggy Bank Mint",11],B_Piggy_Bank_Pink:["Piggy Bank Pink",18],B_Plush_Bear_Honey:["Plush Bear Honey",11],B_Plush_Bear_Pink:["Plush Bear Pink",15],B_Plush_Bunny_Cream:["Plush Bunny Cream",13],B_Plush_Bunny_Pink:["Plush Bunny Pink",18],B_Plush_Duck_Mint:["Plush Duck Mint",21],B_Plush_Duck_Yellow:["Plush Duck Yellow",15],B_Pouf_Mint:["Pouf Mint",19],B_Pouf_Pink:["Pouf Pink",13],B_Pouf_Plum:["Pouf Plum",12],B_Radio_Retro_Red:["Radio Retro Red",13],B_Radio_Retro_Wood:["Radio Retro Wood",22],B_Record_Player:["Record Player",13],B_Rug_Cloud_Mint:["Rug Cloud Mint",31],B_Rug_Cloud_Pink:["Rug Cloud Pink",38],B_Rug_Heart_Lilac:["Rug Heart Lilac",27],B_Rug_Heart_Pink:["Rug Heart Pink",35],B_Rug_Round_Mint:["Rug Round Mint",35],B_Rug_Round_Pink:["Rug Round Pink",29],B_Rug_Round_Plum:["Rug Round Plum",28],B_Side_Table_Birch:["Side Table Birch",11],B_Side_Table_Honey:["Side Table Honey",12],B_Slippers_Lilac:["Slippers Lilac",16],B_Slippers_Mint:["Slippers Mint",17],B_Slippers_Pink:["Slippers Pink",11],B_Snow_Globe:["Snow Globe",22],B_Table_Lamp_Mint:["Table Lamp Mint",30],B_Table_Lamp_Pink:["Table Lamp Pink",37],B_Table_Lamp_Plum:["Table Lamp Plum",36],B_Tissue_Box_Mint:["Tissue Box Mint",14],B_Tissue_Box_Pink:["Tissue Box Pink",21],B_Toy_Chest_Mint:["Toy Chest Mint",16],B_Toy_Chest_Pink:["Toy Chest Pink",23],B_Vanity_Set_Mint:["Vanity Set Mint",15],B_Vanity_Set_Pink:["Vanity Set Pink",22],C_Armchair_Mint:["Armchair Mint",30],C_Armchair_Pink:["Armchair Pink",37],C_Armchair_Plum:["Armchair Plum",36],C_CakeStand:["Cake Stand",11],C_Cake_Slice_Chocolate:["Cake Slice Chocolate",13],C_Cake_Slice_Matcha:["Cake Slice Matcha",14],C_Cake_Slice_Strawberry:["Cake Slice Strawberry",20],C_Cake_Whole_Chocolate:["Cake Whole Chocolate",15],C_Cake_Whole_Matcha:["Cake Whole Matcha",16],C_Cake_Whole_Strawberry:["Cake Whole Strawberry",22],C_Cappuccino:["Cappuccino",19],C_Chair_Cushion_Mint:["Chair Cushion Mint",27],C_Chair_Cushion_Pink:["Chair Cushion Pink",34],C_Chair_Cushion_Plum:["Chair Cushion Plum",33],C_Chair_Wood:["Chair Wood",36],C_Chalkboard_AFrame:["Chalkboard AFrame",20],C_CinnamonRoll:["Cinnamon Roll",23],C_Cookie:["Cookie",21],C_Cookie_Bitten:["Cookie Bitten",15],C_Croissant:["Croissant",18],C_Croissant_Bitten:["Croissant Bitten",12],C_Cup_Hot:["Cup Hot",18],C_Donut_Chocolate:["Donut Chocolate",14],C_Donut_Pink:["Donut Pink",22],C_Donut_Sugar:["Donut Sugar",17],C_EspressoMachine_Cherry:["Espresso Machine Cherry",16],C_EspressoMachine_Mint:["Espresso Machine Mint",11],C_EspressoMachine_Pink:["Espresso Machine Pink",18],C_Glass_Iced:["Glass Iced",16],C_Grinder_Black:["Grinder Black",17],C_Grinder_Pink:["Grinder Pink",20],C_HotChocolate:["Hot Chocolate",21],C_IcedCoffee:["Iced Coffee",12],C_Latte:["Latte",16],C_Macarons:["Macarons",18],C_MatchaLatte:["Matcha Latte",21],C_MilkJug:["Milk Jug",19],C_Muffin_Blueberry:["Muffin Blueberry",14],C_Muffin_Chocolate:["Muffin Chocolate",14],C_Mug:["Mug",15],C_NapkinHolder:["Napkin Holder",23],C_PastryCase_Stocked:["Pastry Case Stocked",19],C_Plate:["Plate",12],C_Saucer:["Saucer",17],C_Stool_Bar_Mint:["Stool Bar Mint",17],C_Stool_Bar_Pink:["Stool Bar Pink",11],C_Stool_Bar_Plum:["Stool Bar Plum",23],C_Table_Round_Marble:["Table Round Marble",32],C_Table_Round_Wood:["Table Round Wood",28],C_Table_Square_Pink:["Table Square Pink",35],C_Table_Square_Wood:["Table Square Wood",29],C_TakeawayCup_Kraft:["Takeaway Cup Kraft",19],C_TakeawayCup_Pink:["Takeaway Cup Pink",21],C_Tea:["Tea",13],C_TipJar:["Tip Jar",18],C_Tray_Mint:["Tray Mint",13],C_Tray_Pink:["Tray Pink",20],C_Tray_Wood:["Tray Wood",14],C_Vase_Flowers_Peach:["Vase Flowers Peach",18],C_Vase_Flowers_Pink:["Vase Flowers Pink",17],K_Apple_Sliced:["Apple Sliced",18],K_Apple_Whole:["Apple Whole",11],K_Baking_Tray_Cookies:["Baking Tray Cookies",12],K_Baking_Tray_Empty:["Baking Tray Empty",17],K_Banana_Bunch:["Banana Bunch",23],K_Banana_Single:["Banana Single",20],K_Blender_Cream:["Blender Cream",21],K_Blender_Mint:["Blender Mint",19],K_Blender_Pink:["Blender Pink",13],K_Bread_Box_Birch:["Bread Box Birch",22],K_Bread_Box_Honey:["Bread Box Honey",23],K_Bread_Loaf:["Bread Loaf",22],K_Canister_Set_Cream:["Canister Set Cream",21],K_Canister_Set_Mint:["Canister Set Mint",19],K_Canister_Set_Pink:["Canister Set Pink",13],K_Carrot_Chopped:["Carrot Chopped",16],K_Carrot_Whole:["Carrot Whole",15],K_Cheese_Slice:["Cheese Slice",22],K_Cheese_Wedge:["Cheese Wedge",18],K_Cookie_Jar_Bear:["Cookie Jar Bear",11],K_Cookie_Jar_Cat:["Cookie Jar Cat",17],K_Counter_Stool_Mint_Birch:["Counter Stool Mint Birch",14],K_Counter_Stool_Mint_Honey:["Counter Stool Mint Honey",15],K_Counter_Stool_Pink_Birch:["Counter Stool Pink Birch",21],K_Counter_Stool_Pink_Honey:["Counter Stool Pink Honey",22],K_Counter_Stool_Plum_Birch:["Counter Stool Plum Birch",20],K_Counter_Stool_Plum_Honey:["Counter Stool Plum Honey",21],K_Cutting_Board_Birch:["Cutting Board Birch",14],K_Cutting_Board_Honey:["Cutting Board Honey",15],K_Dining_Chair_Spindle_Birch:["Dining Chair Spindle Birch",18],K_Dining_Chair_Spindle_Honey:["Dining Chair Spindle Honey",19],K_Dining_Table_Round_Birch:["Dining Table Round Birch",15],K_Dining_Table_Round_Honey:["Dining Table Round Honey",16],K_Dinnerware_Stack_Bowls:["Dinnerware Stack Bowls",13],K_Dinnerware_Stack_Plates:["Dinnerware Stack Plates",20],K_Egg_Carton_Closed:["Egg Carton Closed",17],K_Egg_Carton_Open:["Egg Carton Open",12],K_Fruit_Bowl_Empty:["Fruit Bowl Empty",17],K_Fruit_Bowl_Full:["Fruit Bowl Full",23],K_Kettle_Cream:["Kettle Cream",16],K_Kettle_Mint:["Kettle Mint",14],K_Kettle_Pink:["Kettle Pink",21],K_Kitchen_Timer_Egg:["Kitchen Timer Egg",23],K_Kitchen_Timer_Tomato:["Kitchen Timer Tomato",12],K_Knife_Block:["Knife Block",12],K_Lunchbox_Bento_Cream:["Lunchbox Bento Cream",14],K_Lunchbox_Bento_Mint:["Lunchbox Bento Mint",12],K_Lunchbox_Bento_Pink:["Lunchbox Bento Pink",19],K_Milk_Bottle_Empty:["Milk Bottle Empty",15],K_Milk_Bottle_Full:["Milk Bottle Full",21],K_Mixing_Bowls_Batter:["Mixing Bowls Batter",14],K_Mixing_Bowls_Nested:["Mixing Bowls Nested",15],K_Pancake_Stack_Berries:["Pancake Stack Berries",18],K_Pancake_Stack_Plain:["Pancake Stack Plain",23],K_Pie_Slice:["Pie Slice",18],K_Pie_Whole:["Pie Whole",20],K_Preserve_Jars_Jam:["Preserve Jars Jam",23],K_Preserve_Jars_Pickles:["Preserve Jars Pickles",16],K_Rice_Cooker_Cream:["Rice Cooker Cream",11],K_Rice_Cooker_Mint:["Rice Cooker Mint",22],K_Rice_Cooker_Pink:["Rice Cooker Pink",16],K_Rolling_Pin:["Rolling Pin",11],K_Spice_Rack:["Spice Rack",17],K_Stand_Mixer_Cream:["Stand Mixer Cream",23],K_Stand_Mixer_Mint:["Stand Mixer Mint",21],K_Stand_Mixer_Pink:["Stand Mixer Pink",15],K_Step_Stool_Cream:["Step Stool Cream",19],K_Step_Stool_Mint:["Step Stool Mint",17],K_Step_Stool_Pink:["Step Stool Pink",11],K_Strawberry_Halved:["Strawberry Halved",12],K_Strawberry_Whole:["Strawberry Whole",18],K_Teapot_Cream:["Teapot Cream",20],K_Teapot_Mint:["Teapot Mint",18],K_Teapot_Pink:["Teapot Pink",12],K_Toaster_Cream:["Toaster Cream",20],K_Toaster_Mint:["Toaster Mint",18],K_Toaster_Pink:["Toaster Pink",12],K_Tomato_Sliced:["Tomato Sliced",18],K_Tomato_Whole:["Tomato Whole",11],K_Utensil_Crock:["Utensil Crock",19],L_Armchair_Scallop_Mint:["Armchair Scallop Mint",33],L_Armchair_Scallop_Pink:["Armchair Scallop Pink",27],L_Armchair_Scallop_Plum:["Armchair Scallop Plum",39],L_Armchair_Wingback_Mint:["Armchair Wingback Mint",30],L_Armchair_Wingback_Pink:["Armchair Wingback Pink",37],L_Armchair_Wingback_Plum:["Armchair Wingback Plum",36],L_Bird_Cage:["Bird Cage",16],L_Board_Games_Open:["Board Games Open",13],L_Board_Games_Stack:["Board Games Stack",22],L_Bookcase_Tall_Empty:["Bookcase Tall Empty",39],L_Bookcase_Tall_Filled:["Bookcase Tall Filled",39],L_Candle_Lantern_Lit:["Candle Lantern Lit",13],L_Candle_Lantern_Unlit:["Candle Lantern Unlit",19],L_Coat_Rack_Birch:["Coat Rack Birch",11],L_Coat_Rack_Honey:["Coat Rack Honey",12],L_Coffee_Table_Cloud_Pink:["Coffee Table Cloud Pink",13],L_Coffee_Table_Cloud_White:["Coffee Table Cloud White",20],L_Coffee_Table_Oval_Birch:["Coffee Table Oval Birch",11],L_Coffee_Table_Oval_Honey:["Coffee Table Oval Honey",12],L_Cushions_Novelty_Cloud:["Cushions Novelty Cloud",15],L_Cushions_Novelty_Moon:["Cushions Novelty Moon",12],L_Cushions_Novelty_Star:["Cushions Novelty Star",13],L_Decor_Tray:["Decor Tray",16],L_Display_Cabinet_Empty:["Display Cabinet Empty",34],L_Display_Cabinet_Filled:["Display Cabinet Filled",34],L_Dog_Bed_Mint:["Dog Bed Mint",16],L_Dog_Bed_Pink:["Dog Bed Pink",23],L_Dog_Bowl_Mint:["Dog Bowl Mint",23],L_Dog_Bowl_Pink:["Dog Bowl Pink",17],L_End_Table_Mushroom_Pink:["End Table Mushroom Pink",11],L_End_Table_Mushroom_Red:["End Table Mushroom Red",22],L_Fireplace_Lit:["Fireplace Lit",28],L_Floor_Cushion_Mint:["Floor Cushion Mint",21],L_Floor_Cushion_Pink:["Floor Cushion Pink",15],L_Floor_Cushion_Plum:["Floor Cushion Plum",14],L_Floor_Lamp_Arc_Cream:["Floor Lamp Arc Cream",22],L_Floor_Lamp_Arc_Pink:["Floor Lamp Arc Pink",14],L_Guitar_Stand_Pink:["Guitar Stand Pink",15],L_Guitar_Stand_Wood:["Guitar Stand Wood",22],L_Jigsaw_Puzzle_Finished:["Jigsaw Puzzle Finished",14],L_Jigsaw_Puzzle_Started:["Jigsaw Puzzle Started",22],L_Knitting_Basket_Cool:["Knitting Basket Cool",14],L_Knitting_Basket_Warm:["Knitting Basket Warm",11],L_Lamp_Ginger_Jar_Mint:["Lamp Ginger Jar Mint",13],L_Lamp_Ginger_Jar_Pink:["Lamp Ginger Jar Pink",20],L_Lamp_Ginger_Jar_Plum:["Lamp Ginger Jar Plum",19],L_Lava_Lamp_Lilac:["Lava Lamp Lilac",14],L_Lava_Lamp_Mint:["Lava Lamp Mint",15],L_Lava_Lamp_Pink:["Lava Lamp Pink",22],L_Log_Basket:["Log Basket",12],L_Magazine_Belle:["Magazine Belle",13],L_Magazine_Gamer:["Magazine Gamer",21],L_Mantel_Clock_Birch:["Mantel Clock Birch",11],L_Mantel_Clock_Black:["Mantel Clock Black",13],L_Ottoman_Tufted_Mint:["Ottoman Tufted Mint",19],L_Ottoman_Tufted_Pink:["Ottoman Tufted Pink",13],L_Ottoman_Tufted_Plum:["Ottoman Tufted Plum",12],L_Piano_Upright_Birch:["Piano Upright Birch",38],L_Piano_Upright_Black:["Piano Upright Black",27],L_Recliner_Mint:["Recliner Mint",23],L_Recliner_Pink:["Recliner Pink",17],L_Recliner_Plum:["Recliner Plum",16],L_Remote_Control_Grey:["Remote Control Grey",17],L_Remote_Control_Pink:["Remote Control Pink",12],L_Rocking_Chair_Birch:["Rocking Chair Birch",23],L_Rocking_Chair_Honey:["Rocking Chair Honey",11],L_Rug_Checker_Mint:["Rug Checker Mint",36],L_Rug_Checker_Pink:["Rug Checker Pink",30],L_Rug_Flower_Lilac:["Rug Flower Lilac",30],L_Rug_Flower_Pink:["Rug Flower Pink",38],L_Rug_Rectangle_Diamond:["Rug Rectangle Diamond",32],L_Rug_Rectangle_Floral:["Rug Rectangle Floral",31],L_Rug_Rectangle_Stripe:["Rug Rectangle Stripe",28],L_Serving_Cart_Mint:["Serving Cart Mint",23],L_Serving_Cart_Pink:["Serving Cart Pink",17],L_Shoe_Rack_Birch:["Shoe Rack Birch",19],L_Shoe_Rack_Honey:["Shoe Rack Honey",20],L_Sideboard_Birch:["Sideboard Birch",39],L_Sideboard_Honey:["Sideboard Honey",27],L_Sofa_2Seat_Mint:["Sofa Loveseat Mint",37],L_Sofa_2Seat_Pink:["Sofa Loveseat Pink",31],L_Sofa_2Seat_Plum:["Sofa Loveseat Plum",30],L_Sofa_3Seat_Mint:["Sofa Three Seat Mint",38],L_Sofa_3Seat_Pink:["Sofa Three Seat Pink",32],L_Sofa_3Seat_Plum:["Sofa Three Seat Plum",31],L_Speakers_White:["Speakers White",21],L_Speakers_Wood:["Speakers Wood",21],L_Storage_Cubes_Baskets:["Storage Cubes Baskets",11],L_Storage_Cubes_Empty:["Storage Cubes Empty",16],L_TV_CRT_Off:["TV CRT Off",18],L_TV_CRT_On:["TV CRT On",15],L_TV_Flat_Off:["TV Flat Off",20],L_TV_Flat_On:["TV Flat On",17],L_Telephone_Retro_Mint:["Telephone Retro Mint",13],L_Telephone_Retro_Pink:["Telephone Retro Pink",20],L_Telephone_Retro_Plum:["Telephone Retro Plum",19],L_Throw_Blanket_Mint:["Throw Blanket Mint",15],L_Throw_Blanket_Pink:["Throw Blanket Pink",22],L_Throw_Blanket_Plum:["Throw Blanket Plum",21],L_Umbrella_Stand_Mint:["Umbrella Stand Mint",13],L_Umbrella_Stand_Pink:["Umbrella Stand Pink",20],L_VCR_Player:["VCR Player",15],L_VHS_Tapes_Spread:["VHS Tapes Spread",13],L_VHS_Tapes_Stack:["VHS Tapes Stack",12],L_Vase_Set_Blush:["Vase Set Blush",21],L_Vase_Set_Sea:["Vase Set Sea",13],L_Vinyl_Crate:["Vinyl Crate",15],L_Welcome_Mat_Heart:["Welcome Mat Heart",19],L_Welcome_Mat_Hi:["Welcome Mat Hi",21]};var e_={F_StrawberryKing:["Strawberry King",45],F_Cinnamoroll:["Cinnamoroll",45],F_Kuromi:["Kuromi",45],F_Keroppi:["Keroppi",45],F_MyMelody:["My Melody",45],F_Pompompurin:["Pompompurin",45],F_BadtzMaru:["Badtz-Maru",45],F_Pochacco:["Pochacco",45]},Zd=Object.keys(e_);function t_(n,e=0){let t=(Date.parse(n+"T00:00:00Z")-Date.UTC(2026,11,25))/864e5+e;return!Number.isInteger(t)||t%3!==0?null:Zd[(t/3%Zd.length+Zd.length)%Zd.length]}var tm={...e_,F_Kitty:["Hello Kitty",25],F_Twins:["Kiki & Lala",30],F_Burbler:["Burbler",17],F_Gawkle:["Gawkle",19],F_Goose:["White goose",15],F_Lemon:["Smiling lemon",16]},nc={...Pa,...tm};var nm=new WeakMap,n_=new WeakMap;function qS(n){let e=[],{center:t,min:i,pivot:s}=n.userData.fit,r=s||t,o=new Be,a=n.matrixWorld.clone().invert(),c=new F;return n.traverse(l=>{if(!l.isMesh)return;o.multiplyMatrices(a,l.matrixWorld);let u=n_.get(l.geometry)||l.geometry,d=u.attributes.position,h=u.index;for(let f=0;f<(h?.count||d.count);f+=3){let g=0,x=0,m=0,p=0;for(let b=0;b<3;b++)c.fromBufferAttribute(d,h?h.getX(f+b):f+b).applyMatrix4(o),n.rotation.y&&c.sub(r).applyQuaternion(n.quaternion).add(r),g=Math.max(g,c.y-i),p=Math.max(p,r.z-c.z),x=Math.max(x,r.x-c.x),m=Math.max(m,c.x-r.x);g>.369&&e.push(g,p,x,m)}}),new Float32Array(e)}function i_(n,e,t,i,s){if(e!==1&&e!==4&&e!==5||n.userData.fit.dim.y*s<=.369)return s;nm.has(n)||(n.updateWorldMatrix(!0,!0),nm.set(n,qS(n)));let r=nm.get(n),o=e===1?1:e===4?2:3,a=e===1?2.495+i:e===4?t-.305:2.895-t;for(let c=0;c<r.length;c+=4){let l=r[c+o];l>0&&(s=Math.min(s,Math.max(.369/r[c],(a-.005)/l)))}return s}function YS(n){let e=n.geometry,t=e.clone(),i=e.attributes.position,s=t.attributes.position,r=new Float32Array(i.count),o=n.name.startsWith("Ivy_"),a=n.name.startsWith("AirPlant_Stand_");a&&!e.boundingBox&&e.computeBoundingBox();let c=a?e.boundingBox.max.y*.68:0;s.setUsage(jf);let l=1e-4;for(let x=0;x<i.count;x++){let m=i.getX(x),p=i.getY(x),b=i.getZ(x);o&&p>.065||(r[x]=a?Math.max(0,p-c):Math.hypot(m,p,b),l=Math.max(l,r[x]))}for(let x=0;x<r.length;x++)r[x]=Math.max(0,(r[x]/l-.07)/.93)*2;n_.set(t,e),n.geometry=t;let u=[0,1,2].map(()=>new Be),d=new F,h=new F,f=new F;function g(x,m,p){let b=Math.hypot(x,m);d.set(m,0,-x).normalize(),b<1e-7&&d.set(1,0,0),u[1].makeRotationAxis(d,b*.54),u[2].makeRotationAxis(d,b);for(let v=0;v<r.length;v++){let y=r[v];if(!y)continue;let T=y>=1?1:0;h.fromBufferAttribute(i,v),h.y-=c,f.copy(h);let P=h.y<0;P&&(h.y=f.y=-h.y),h.applyMatrix4(u[T]).lerp(f.applyMatrix4(u[T+1]),y-T),s.setXYZ(v,h.x,c+(P?-h.y:h.y)+p*l*y*.5,h.z)}s.needsUpdate=!0}return{bend:g,dispose(){n.geometry=e,t.dispose()}}}function s_(n,e){let t=[];n.traverse(l=>{l.isMesh&&(l.name.includes("_Plant")||l.name.startsWith("AirPlant_Stand_"))&&t.push(YS(l))});let i=n.position.clone(),s=new F,r=new F,o=new F,a=0;function c(l){o.subVectors(i,n.position),i.copy(n.position),o.lengthSq()>1e-10&&(o.clampLength(0,.24),r.addScaledVector(o,.36),a=0),a+=l;let u=e?22:15,d=e?10:6.4,h=Math.exp(-d*l),f=Math.sin(u*l)/u,g=Math.cos(u*l);o.copy(r),r.multiplyScalar(g+d*f).addScaledVector(s,f).multiplyScalar(h).clampLength(0,.14),s.multiplyScalar(g-d*f).addScaledVector(o,-(u*u+d*d)*f).multiplyScalar(h);let x=e?.32:1;for(let m of t)m.bend(r.x*x,r.z*x,r.y*x*.43);return a<1}return{step:c,kick(l,u,d){s.set(l,u,d),a=0},dispose(){t.forEach(l=>l.dispose())}}}var bn={paper:["Little note",0],parcel:["Ribboned presents",12],mushrooms:["Toadstool patch",18],arch:["Rose arch",36],lanterns:["Amber lanterns",28],snowman:["Snowman",25],teapot:["Sage teapot",18],cup:["Cup of cocoa",9],cake:["Strawberry cake",13],books:["Garden almanacs",16],mail:["Love letters",11],stool:["Oak stool",15],house:["Little cottage",25],birdhouse:["Bluebird house",20],windmill:["Dutch windmill",32],well:["Wishing well",31],frog:["Pond frog",22],bunny:["Snow bunny",23],cat:["Ginger cat",24],bear:["Teddy bear",30],duck:["Duckling",15],crystals:["Amethyst cluster",27],candle:["Beeswax candle",8],clock:["Mantel clock",22],telescope:["Brass telescope",29],globe:["Snow globe",35],pumpkin:["Harvest pumpkin",12],pine:["Decorated fir",30],wreath:["Holly wreath",23],bell:["Golden bell",14],star:["Star on a stand",21],wagon:["Flower cart",32],bridge:["Garden bridge",26],fountain:["Stone fountain",38],seat:["Garden bench",23],mortar:["Mortar and pestle",16],boots:["Rain boots",17],camera:["Film camera",21],pail:["Wooden pail",9],benchSign:["Heart sign",12],nest:["Robin nest",19]};Object.assign(bn,Pa,tm);for(let[n,,,,,,e]of lo)bn[n]=[e,n==="GH_Potting"?38:26];var jS={"Stack of books warm":"Autumn book stack","Pastel stack of books":"Pastel book stack","Photo frame table kitty":"Framed kitten","Photo frame table sunset":"Framed sunset","Honey oak plush bear":"Honey teddy bear","Plush duck yellow":"Yellow duck plush","Chalkboard aframe":"A-frame chalkboard","Cookie bitten":"Half-eaten cookie","Croissant bitten":"Half-eaten croissant","Cup hot":"Hot drink","Glass iced":"Glass of ice","Donut chocolate":"Chocolate doughnut","Donut sugar":"Sugar doughnut","Pink donut":"Pink doughnut","Espresso machine cherry":"Cherry red espresso machine","Pastry case stocked":"Pastry display","Takeaway cup kraft":"Paper takeaway cup","Apple sliced":"Apple slices","Apple whole":"Apple","Baking tray cookies":"Tray of cookies","Banana bunch":"Bunch of bananas","Banana single":"Banana","Bread loaf":"Loaf of bread","Carrot chopped":"Chopped carrot","Carrot whole":"Carrot","Cheese slice":"Slice of cheese","Cheese wedge":"Wedge of cheese","Cookie jar bear":"Bear cookie jar","Cookie jar cat":"Cat cookie jar","Dinnerware stack bowls":"Stack of bowls","Dinnerware stack plates":"Stack of plates","Egg carton closed":"Egg carton","Egg carton open":"Open egg carton","Kitchen timer egg":"Egg timer","Kitchen timer tomato":"Tomato timer","Milk bottle full":"Bottle of milk","Mixing bowls batter":"Bowl of batter","Mixing bowls nested":"Nested mixing bowls","Pancake stack berries":"Berry pancakes","Pancake stack plain":"Pancakes","Pie slice":"Slice of pie","Pie whole":"Pie","Preserve jars jam":"Jam jars","Preserve jars pickles":"Pickle jars","Strawberry halved":"Strawberry halves","Strawberry whole":"Strawberry","Tomato sliced":"Tomato slices","Tomato whole":"Tomato","Board games open":"Open board game","Board games stack":"Stack of board games","Jigsaw puzzle finished":"Finished jigsaw","Jigsaw puzzle started":"Unfinished jigsaw","Knitting basket cool":"Blue yarn basket","Knitting basket warm":"Autumn yarn basket","Magazine belle":"Belle magazine","Magazine gamer":"Gaming magazine","Remote control grey":"Grey remote","Rectangular rug diamond":"Diamond rug","Rectangular rug stripe":"Striped rug","Floral rectangular rug":"Floral rug","Storage cubes baskets":"Cubbies with baskets","Vcr player":"VCR","VHS tapes spread":"Loose VHS tapes","VHS tapes stack":"Stack of VHS tapes","Vase set blush":"Blush vases","Vase set sea":"Sea glass vases","Welcome mat heart":"Heart doormat","Welcome mat hi":"Hello doormat"};function KS(n){let e=n.replace("Bookshelf Small","Small bookshelf").replace("Rug Rectangle","Rectangular rug").replace("Coffee Table Oval","Oval coffee table").replace("Coffee Table Cloud","Cloud coffee table").replace("Armchair Scallop","Scalloped armchair").replace("Lamp Bedside","Bedside lamp").replace("Floor Lamp Arc","Arched floor lamp").replace("Books Stack","Stack of books").replace("Vase Flowers","Flower vase").replace("Clock Mantel","Mantel clock").replace("Table Round","Round table").replace("Table Square","Square table").replace("Plush Bunny","Bunny plush").replace("Book Open","Open book").replace("Chair Cushion","Cushioned chair").replace("Cushions Novelty","Cushion").replace("Computer Retro","Retro computer").replace("Console Retro","Retro console").replace("Fruit Bowl Full","Fruit bowl").replace("Bookcase Tall","Tall bookcase").split(" ");if(e.length>1&&/^(Mint|Cream|Pink|Rose|White|Black|Brown|Blue|Plum|Red|Birch|Floral|Pastel|Lilac|Honey|Wood|Marble|Peach|Sage|Lit|Unlit|Filled|Empty)$/.test(e.at(-1))){let s=e.pop();e.unshift({Wood:"Wooden",Honey:"Honey oak",Filled:"Stocked"}[s]||s)}let t=e.join(" ").toLowerCase().replace(/^cake slice (.*)/,"slice of $1 cake").replace(/^cake whole (.*)/,"$1 cake").replace(/^(muffin|cushion) (.*)/,"$2 $1").replace(/rug (cloud|heart|round|checker|flower)$/,"$1 rug").replace("armchair wingback","wingback armchair").replace("radio retro","retro radio").replace("stool bar","bar stool").replace("dining chair spindle","spindle chair").replace("dining round table","round dining table").replace("lunchbox bento","bento box").replace("end table mushroom","mushroom table").replace("lamp ginger jar","ginger jar lamp").replace("ottoman tufted","tufted ottoman").replace("piano upright","upright piano").replace("sofa loveseat","loveseat").replace("sofa three seat","three-seat sofa").replace("telephone retro","retro phone").replace("tv crt","CRT TV").replace("tv flat","flat-screen TV").replace(/ (on|off)$/," ($1)").replace(/counter stool (.*)/,"bar stool with $1 seat").replace(/\b(tv|crt|vhs)\b/g,s=>s.toUpperCase()),i=t[0].toUpperCase()+t.slice(1);return jS[i]||i}for(let[n,[e,t]]of Object.entries(Pa))bn[n]=[KS(e),t];var ct={wallClock:"wall",berryHoop:"wall",starMobile:"rail",windChime:"rail"};Object.assign(bn,{wallClock:["Walnut wall clock",22],berryHoop:["Winter berry wreath",18],starMobile:["Moon and stars mobile",20],windChime:["Brass wind chime",16]});function Jd(n,e,t){if(ct[n]==="wall"){let i=.27*t,[s,r,o,a,c,l]=e?[26.115,33.885,-3.885,1.885,.05,2.8]:[.068,3.132,-2.732,-.068,.08,2.04],u=c+i,d=l-i,h=[{axis:0,a:[s,u,o+i],b:[s,d,a-i],angle:Math.PI/2},{axis:0,a:[r,u,o+i],b:[r,d,a-i],angle:-Math.PI/2},{axis:2,a:[s+i,u,o],b:[r-i,d,o],angle:0}];for(let[f,g]of e?[[s,r]]:[[s,.74],[2.46,r]])g-f>=2*i&&h.push({axis:2,a:[f+i,u,a],b:[g-i,d,a],angle:Math.PI});return h}return ct[n]!=="rail"?[]:e?[{a:[27,2.58,-2.76],b:[32.87,2.58,-2.76]}]:[.78,2.42].map(i=>({a:[i,2.47,-2.1],b:[i,2.47,-.7]}))}var im=[...Kp,[.06,3.14,1.15,-2.755,-2.495],[.045,.305,1.15,-1.7,-.45],[2.895,3.155,1.15,-1.7,-.45],[.05,3.15,.08,-2.75,-.05],[-1.42,4.62,.02,-3.86,1.56]];function r_(n){if(!Array.isArray(n)||n.length!==3||!n.every(Number.isFinite))return!1;let[e,t,i]=n;return e>15&&t===.05&&Kp.some(([s,r,o,a,c])=>o>.05&&e>=s&&e<=r&&i>=a&&i<=c)||t===.02&&(((e-1.6)/2.92)**2+((i+1.15)/2.62)**2>1||e>-.05&&e<3.25&&i>-2.85&&i<.05)?!1:im.some(([s,r,o,a,c])=>t===o&&e>=s&&e<=r&&i>=a&&i<=c)}var o_=[[],[],[],[],["GH_BackLeft","GH_Left","GH_Low","GH_Potting"]];for(let n of Object.keys(Pa)){let e=bt(n)&&n.includes("Table")?1:/Chair|Armchair|Stool|Sofa|Recliner|Beanbag|Pouf|Ottoman/.test(n)?2:bt(n)||/Bookcase|Cabinet|Fireplace|Sideboard|Serving_Cart|Storage_Cubes|Shoe_Rack|Piano|Toy_Chest|End_Table/.test(n)?3:0;o_[e].push(n)}function a_(n){let e=0;for(let r of n.day+"-decor-"+n.decorRoll)e=Math.imul(e,31)+r.charCodeAt(0)>>>0;let t=o_.flatMap((r,o)=>{let a=r.slice();return Array.from({length:[8,2,2,1,1][o]},()=>(e=Math.imul(e,1664525)+1013904223>>>0,a.splice(Math.floor(e/4294967296*a.length),1)[0]))}),i=Math.floor(Date.parse(n.day+"T12:00:00Z")/864e5)+(n.decorRoll||0);t[6]=Object.keys(ct)[i%4],t[7]=["F_Burbler","F_Gawkle","F_Goose","F_Lemon"][i%4];let s=t_(n.day,n.decorRoll);return s&&t.push(s),t}var it={Monstera:["Monstera","Monstera deliciosa",2],Pothos:["Golden pothos","Epipremnum aureum",0],Plant_HeartVine:["Heartleaf philodendron","Philodendron hederaceum",1],PeaceLily:["Peace lily","Spathiphyllum wallisii",1],ZZPlant:["ZZ plant","Zamioculcas zamiifolia",1],FiddleLeafFig:["Fiddle-leaf fig","Ficus lyrata",2],RubberPlant:["Rubber plant","Ficus elastica",1],SnakePlant:["Snake plant","Dracaena trifasciata",0],SpiderPlant:["Spider plant","Chlorophytum comosum",0],Plant_Bamboo:["Lucky bamboo","Dracaena sanderiana",0],Plant_SpikyHanging:["Mistletoe cactus","Rhipsalis baccifera",1],BirdOfParadise:["Bird of paradise","Strelitzia reginae",2],ArecaPalm:["Areca palm","Chrysalidocarpus lutescens",1],OliveTree:["Olive tree","Olea europaea",2],Aloe:["Aloe vera","Aloe vera",0],Haworthia:["Zebra haworthia","Haworthiopsis attenuata",1],Echeveria:["Mexican snowball","Echeveria elegans",1],JadePlant:["Jade plant","Crassula ovata",0],Plant_Small:["Ghost plant","Graptopetalum paraguayense",0],Calathea:["Round-leaf calathea","Goeppertia orbifolia",2],Pilea:["Chinese money plant","Pilea peperomioides",0],AfricanViolet:["African violet","Streptocarpus ionanthus",1],Orchid:["Moth orchid","Phalaenopsis amabilis",2],ChristmasCactus:["Christmas cactus","Schlumbergera \xD7 buckleyi",1],BarrelCactus:["Golden barrel cactus","Kroenleinia grusonii",1],SaguaroCactus:["Saguaro","Carnegiea gigantea",2],BunnyEarCactus:["Bunny ears cactus","Opuntia microdasys",1],Fern:["Boston fern","Nephrolepis exaltata",0],StringOfPearls:["String of pearls","Curio rowleyanus",2],Ivy:["English ivy","Hedera helix",0],HerbPot_Basil:["Sweet basil","Ocimum basilicum",0],HerbPot_Mint:["Spearmint","Mentha spicata",0],HerbPot_Rosemary:["Rosemary","Salvia rosmarinus",0],AirPlant_Stand:["Sky plant","Tillandsia ionantha",1]};for(let[n,e]of Object.entries(Dt))it[n]=e.slice(0,3);var ps=["Classic","Mint","Golden fleck","Snow marbled","Blush variegated","Cream margin","Silver stripe","Lime splash"];function $d(n,e){let t=vi[n];return!t||t.includes(e)?e:t[1+(e-1)%(t.length-1)]}var u_=["Common","Uncommon","Rare"],Hs=n=>ps[n.gene]+", "+(n.vigour?"quick rooting":"steady growth"),Qd=n=>[14,25,43][it[n.type][2]]+[0,6,12,23,37,17,14,9][n.gene]+(n.vigour?5:0),sm=(n,e)=>Math.max(1,Math.floor(Qd(n)*[.35,.62,.9,1.55][Fn(n,e)])),ZS=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Los_Angeles",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});function rm(n){let{year:e,month:t,day:i,hour:s,minute:r}=Object.fromEntries(ZS.formatToParts(n).map(f=>[f.type,f.value])),o=[e,t,i].join("-"),a=+s+r/60,c=Math.cos((t-1)*Math.PI/6),l=18.6-1.65*c,u=Math.max(0,Math.min(1,a-5.6-.85*c,l-a+.85)),d=di(o+"weather"+Math.floor(a/4))(),h=c>.75&&d<.055?"Snow":d<.11+.09*c?"Rain":d<.34+.1*c?"Cloudy":d<.41+.1*c?"Mist":"Clear";return{date:o,time:a,light:u,sky:h,label:s+":"+r,season:["Winter","Spring","Summer","Autumn"][Math.floor(+t%12/3)]}}function di(n){let e=2166136261;for(let t of n)e=Math.imul(e^t.charCodeAt(0),16777619);return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Mi={FlaxMix:["Harakeke","Wharariki","fertile"],Formolongi:["EasterLily","Formosa","fertile"],Intermedia:["Equestris","Aphrodite","fertile"],Artemis:["Equestris","Orchid","backcross"],WaxMix:["WaxAgave","Echeveria","cuttings"],AstroMix:["StarCactus","GoatHorn","backcross"],ChristmasCactus:["Thanksgiving","Russelliana","fertile"]};function Ia(n,e){if(!Si(n)||!Si(e))return null;if(n===e)return!Mi[n]||Mi[n][2]==="fertile"?n:null;for(let[t,[i,s,r]]of Object.entries(Mi))if(n===i&&e===s||e===i&&n===s||r!=="cuttings"&&(n===t&&(e===i||e===s)||e===t&&(n===i||n===s)))return t;return null}var JS=Object.keys(uo).filter(n=>!Mi[n]||n==="ChristmasCactus"),om=["Winter","Spring","Summer","Autumn"],eh={height:["Short","Medium","Tall"],habit:["Spreading","Balanced","Upright"],length:["Short","Medium","Long"],width:["Narrow","Medium","Broad"],shape:["Pointed","Oval","Rounded"],flower:["Open","Bowl","Cupped"],season:om},La=([n,e])=>n+e;function l_(n){let e=di("form/"+n.type+"/"+n.seed),t={Harakeke:2,Wharariki:0,StarCactus:0,GoatHorn:2,Equestris:0,Aphrodite:2,Formosa:2,WaxAgave:2,Echeveria:0},i={};for(let r of Object.keys(eh)){let o=r==="height"||r==="habit"?t[n.type]:void 0;i[r]=o!=null?[o/2,o/2]:[+(e()<.5),+(e()<.5)]}let s=om.indexOf(Si(n.type));return i.season=[s,s],i}function ka(n){let e=ho(n);return Object.fromEntries(Object.entries(e).map(([t,i])=>[t,th[t](i)]))}var am=n=>n?.dna?.season?om[th.season(n.dna.season)]:Si(n?.type);function lm(n,e=0){let t=Math.floor(Date.parse(n+"T00:00:00Z")/864e5);e&&(n+="."+e);let i=di("garden-"+n),s=JS.slice();return[0,0,0,1,1,i()<.38||t%3===0?2:1].map((r,o)=>{let a=s.filter(h=>it[h][2]===r),c=r===2&&!e&&t%3===0&&t>=0,l=a[c?t/3%a.length:Math.floor(i()*a.length)];s.splice(s.indexOf(l),1);let u=i(),d=o===0?0:u<.025?4:u<.08?3:u<.15?2:u<.23?1:u<.29?5:u<.35?6:u<.41?7:0;return{type:l,gene:$d(l,d),vigour:o!==0&&i()<.19,seed:Math.floor(i()*1e6),key:n+"-"+o}})}var wi={ChristmasCactus:{colour:16730757,peak:"Winter",start:32,end:60},Orchid:{colour:16292054,peak:"Spring",start:38,end:45},AfricanViolet:{colour:12019157,peak:"Spring",start:36,end:39}};function Si(n){if(["Echeveria","WaxAgave","WaxMix","Artemis","Aphrodite","StarCactus","BishopCap"].includes(n))return"Spring";if(["Thanksgiving","Russelliana"].includes(n))return"Winter";if(["Formosa","Equestris"].includes(n))return"Autumn";if(["FlaxMix","Formolongi"].includes(n)||["orchid","cactus"].includes(Dt[n]?.[4]))return"Summer";if(fr[n])return fr[n][6]||null;if(wi[n])return wi[n].peak;let e=Dt[n]?.[4];return!["meadow","bulb","bloom","clover","fan","daisy","heart"].includes(e)&&!["WaxPlant","Kalanchoe","TorchAloe","PurpleHeart","Spiderwort"].includes(n)?null:["Cyclamen","Camellia","Snowdrop","Kalanchoe","Paperwhite","TorchAloe"].includes(n)?"Winter":["Dahlia","ChinaAster","Heather","Aztec","Marigold","Zinnia","Cosmos","Sulphur","BlazingStar","BrownEye"].includes(n)?"Autumn":["bulb","bloom","clover"].includes(e)||["Peony","Anemone","Poppy","California","Buttercup","ForgetMeNot","Flax","Bells","SweetWilliam","Clivia"].includes(n)?"Spring":"Summer"}function c_(n,e,t){if(n==="ChristmasCactus"&&["12-24","12-25","12-26"].includes(e.slice(5)))return!0;let i=Date.parse(e+"T12:00:00Z"),s=["Winter","Spring","Summer","Autumn"][Math.floor((new Date(i).getUTCMonth()+1)%12/3)];return(Math.floor(i/864e5)+Math.floor(di(n+"bloom")()*12))%12<(t===s?9:5)}function ic(n,e,t){let i=am(n);if(!i)return null;let s=t.day,r=Fn(n,e)===3,o=r&&(t.bloomTest?t.bloomTest==="Open":e-n.born<192*fn||c_(n.type,s,i)),a=0;if(r&&!o&&!t.bloomTest){let c=Date.parse(s+"T12:00:00Z");for(let l=1;l<=12;l++)if(c_(n.type,new Date(c+l*864e5).toISOString().slice(0,10),i)){a=l;break}}return{peak:i,active:o,next:a,mature:r,used:n.pollinated===s}}function sc(n){let e=Dt[n?.type];return n.petals??wi[n.type]?.colour??(e?.[7]&&n.seed%2===0?e[7].b:e?.[6])}function d_(n,e,t){return[16,8,0].reduce((i,s)=>{let r=n>>s&255,o=e>>s&255;return i|Math.round(r+(o-r)*t)<<s},0)}function ho(n){if(n.dna)return{...l_(n),...n.dna};let e=di("inherit/"+n.type+"/"+n.seed),t=(vi[n.type]||ps.map((r,o)=>o)).filter(r=>r>n.gene),i=t.length&&e()<.6?t[Math.floor(e()*t.length)]:n.gene,s=sc(n);return{leaf:[n.gene,i],root:n.vigour?[1,1]:[0,+(e()<.55)],pigment:[s,s],...l_(n)}}var th={leaf:([n,e])=>Math.min(n,e),root:([n,e])=>n*e,pigment:([n,e])=>d_(n,e,.5),height:La,habit:La,length:La,width:La,shape:La,flower:La,season:([n,e])=>Math.floor((n+e+(e-n>2?4:0))/2)%4};function $S(n,e){let t=ho(n),i=ho(e),s={};for(let r of Object.keys(th)){let o=[],a=Ia(n.type,e.type)||n.type;if(!(["length","width","shape"].includes(r)&&["cactus"].includes(Dt[a]?.[4]))&&!(["length","width","shape","flower"].includes(r)&&wi[a])){for(let c of t[r])for(let l of i[r]){let u=[c,l].sort((d,h)=>d-h);r==="pigment"?o.push({pair:u,prob:.875/4},{pair:u.map(d=>d_(d,16775146,.35)),prob:.125/4}):o.push({pair:u,prob:.25})}s[r]=o}}return s}function cm(n,e){let t=$S(n,e);for(let[i,s]of Object.entries(t)){let r=new Map;for(let{pair:o,prob:a}of s){let c=th[i](o);r.has(c)||r.set(c,{value:c,prob:0,copies:[]});let l=r.get(c);l.prob+=a;let u=l.copies.find(d=>d.pair.join()===o.join());u?u.prob+=a:l.copies.push({pair:o,prob:a})}t[i]=[...r.values()].sort((o,a)=>a.prob-o.prob)}return t}var h_=["Butter","Rose","Sky","Sage"];function f_(n){let e={value:0},t={value:0},i={value:0},s={value:0},r={value:1},o={value:0},a={value:0},c={uDew:a,uRoom:o,uTime:e,uRain:t,uSnow:i,uMist:s,uDay:r},l=di("garden sky 6"),u=[];for(let I=0;I<3400;I++)u.push(l()*13-4.9,l(),l()*13-7.9);let d=new ht;d.setAttribute("position",new $e(u,3));let h=new qr(d,new yn({uniforms:c,transparent:!0,depthWrite:!1,vertexShader:`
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
			}`}));h.frustumCulled=!1,h.renderOrder=3,n.add(h);let f=[];for(let I=0;I<u.length;I+=3)for(let w=0;w<2;w++)f.push(u[I],u[I+1]+w*2,u[I+2]);let g=new ht;g.setAttribute("position",new $e(f,3));let x=new Ps(g,new yn({uniforms:c,transparent:!0,depthWrite:!1,vertexShader:`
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
			}`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(.73,.85,.96,alpha);}"}));x.frustumCulled=!1,x.renderOrder=3,n.add(x);let m=new yn({uniforms:c,side:Pt,transparent:!0,depthWrite:!1,vertexShader:`varying vec3 wp; varying vec3 wn;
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
			vec3 n=abs(normalize(wn));
			vec2 uv=n.y>.6?wp.xz:(n.z>n.x?wp.xy:wp.zy);
			float rim=pow(1.-abs(dot(normalize(cameraPosition-wp),normalize(wn))),3.);
			vec3 view=normalize(cameraPosition-wp);
			float glint=dot(reflect(-view,normalize(wn)),normalize(vec3(.45,.58,-.9)));
			float sheen=smoothstep(.78,.98,glint)*.09;
			float haze=uDew*(1.-smoothstep(.7,1.6,wp.y+.046*sin(uv.x*19.)))*.23;
			float a=.055+.17*rim+sheen+haze;
			if(uDew>.0)a+=haze*beads(uv,12.,0.);
			if(uRain>.0)a+=.55*beads(uv,6.,uTime)+.29*beads(uv,15.,0.);
			gl_FragColor=vec4(mix(vec3(.42,.63,.86),vec3(.78,.93,1.),uDay),a);
		}`});m.forceSinglePass=!0;let p=new wt(new ci(4.4,4.6,5,48,1,!0),new yn({uniforms:c,transparent:!0,depthWrite:!1,side:Pt,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 p;uniform float uTime,uDay;
		void main(){float h=sin(2.*p.x+.16*uTime)+sin(2.6*p.z+.23*uTime);
			float a=(1.-smoothstep(-1.2,1.8,p.y+.21*h))*smoothstep(-2.4,-1.9,p.y);
			gl_FragColor=vec4(mix(vec3(.18,.24,.39),vec3(.85,.9,.93),uDay),a*.58);
		}`}));p.position.set(1.6,1.97,-1.4),p.material.forceSinglePass=!0,n.add(p);let b=new li(new Zr(.88,1,12).rotateX(-Math.PI/2),new Ct({color:11462138,transparent:!0,opacity:.62,depthWrite:!1}),68),v=[];for(;v.length<b.count;){let I=l()*5.8-2.9,w=l()*5.2-2.6;(I/2.9)**2+(w/2.6)**2<1&&(Math.abs(I)>1.72||w>1.24||w<-1.8)&&v.push([I+1.6,w-1.15,l()])}b.frustumCulled=!1,n.add(b);let y=new Be;function T(I){t.value=+(I.sky==="Rain"),i.value=+(I.sky==="Snow"),s.value=+(I.sky==="Mist"),a.value=(I.season==="Winter"?1:.45)*Math.max(0,1-Math.abs(I.time-7)/3),r.value=I.light,x.visible=b.visible=!!t.value,h.visible=!!i.value,p.visible=!!s.value}T({sky:"Clear",light:1});function P(I){e.value=I%300,b.visible&&v.forEach(([w,R,A],B)=>{let _=(A+I*1.62)%1,E=_>.7?0:_*.103;b.setMatrixAt(B,y.makeScale(E,1,E).setPosition(w,.026,R))}),b.visible&&(b.instanceMatrix.needsUpdate=!0)}function D(I){o.value=I?1:0;for(let w of[h,x])w.scale.set(I?1.4:1,1,1),w.position.set(I?27.76:0,0,I?-1.23:0);p.position.x=I?30:1.6,p.scale.set(I?1.32:1,1,I?1.35:1)}return{panes:m,update:T,step:P,room:D}}var Me=(...n)=>new F(...n),vn=2*Math.PI,fm=Me(0,1,0),rc=new Hi({vertexColors:!0,side:Pt,flatShading:!0}),fo=new Map;function pm(){let n=[];function e(a,c,l,u){if(a.index){let d=a.toNonIndexed();a.dispose(),a=d}if(a.deleteAttribute("uv"),a.attributes.normal||a.computeVertexNormals(),u&&a.applyQuaternion(u),a.translate(...c),!a.attributes.color){let d=new Float32Array(a.attributes.position.count*3),h=new _e(l);for(let f=0;f<d.length;f+=3)h.toArray(d,f);a.setAttribute("color",new Ht(d,3))}n.push(a)}let t=(a,c,l,u,d,h,f)=>e(new Cn(1,8,5).scale(u,d,h),[a,c,l],f),i=(a,c,l,u,d,h,f,g=0)=>e(new ln(u,d,h).rotateZ(g),[a,c,l],f),s=(a,c,l,u,d=l,h=7)=>{let f=c.clone().sub(a);f.length()<1e-4||e(new ci(d,l,f.length(),h),a.clone().lerp(c,.5).toArray(),u,new _n().setFromUnitVectors(fm,f.normalize()))},r=(a,c,l,u,d,h,f=!1)=>e(new Jr(u,d,5,16).rotateX(f?Math.PI/2:0),[a,c,l],h);function o(){let a=Ox(n,!1);return n.forEach(c=>c.dispose()),a}return{add:e,ball:t,box:i,tube:s,ring:r,finish:o}}var QS=[0,9690039,14994785,16773584,15772336,16772027,10734013,11852626];function e2(n,e){let{type:t,gene:i,seed:s}=n,[,,,r,o,a]=Dt[t],c=ka(n),l=A=>(c[A]??1)-1,u=sc(n),d=e===3&&!n.resting,h=di(t+"-"+s),{add:f,ball:g,tube:x,finish:m}=pm(),p=4682308,b=QS[i],v=.83+h()*.31,y=h()*vn,T=(A,B,_)=>Me(Math.cos(A)*B,_,Math.sin(A)*B),P=(A,B,_=.016)=>x(A,B,_,p,_*.74,5),D=A=>Math.max(2,Math.floor(A*[.18,.35,.65,1][e]));function I(A,B,_,E,L,N,O=a,H="plain",j=!1){j?(_*=1-.12*l("flower"),L+=_*.34*l("flower")):(_*=1+.21*l("length"),E*=1+.27*l("width"),L+=_*.14*l("habit"));let $=[],ee=[],Z=8,se=6,oe=new _e(O).multiplyScalar(.76+.38*h()),he=T(B+Math.PI/2,1,0),W=T(B,1,0),K=[];for(let me=0;me<=Z;me++){let te=me/Z,Pe=Math.sin(te*Math.PI),mt=E*(H==="clover"?Math.pow(te,.75)*(1-.12*te):H==="strap"?Math.pow(1-te,.35):Math.pow(Pe,H==="heart"?.56:.8))*(H==="heart"?1.4-.85*te:1),U=j?1:1+l("shape")*(.54*te-.08),Je=A.clone().addScaledVector(W,te*_);Je.y+=L*te+N*Pe;let Ne=[];for(let Te=0;Te<=se;Te++){let be=Te/se*2-1,at=Je.clone().addScaledVector(he,mt*U*be);at.y+=Math.abs(be)*mt*.23,H==="heart"&&at.addScaledVector(W,-Math.abs(be)*(1-te)*mt*.7),H==="clover"&&at.addScaledVector(W,-_*.2*te**4*(1-Math.abs(be))),Ne.push(at)}K.push(Ne)}for(let me=0;me<Z;me++)for(let te=0;te<se;te++){let Pe=te===0||te===5,mt=te===2||te===3,U=oe.clone();H==="spots"&&h()<.34&&U.lerp(new _e(u),.87),H==="vein"&&((me+te)%3===0||mt)&&U.lerp(new _e(u),.72),H==="stripe"&&(t==="LaceAloe"?h()<.15:!mt&&!Pe)&&U.lerp(new _e(u),.8),H==="tip"&&me>=6&&U.lerp(new _e(u),.82),H==="clover"&&me<3&&U.multiplyScalar(.43),!j&&b&&(i===1||i===5&&Pe||i===6&&mt||![1,5,6].includes(i)&&h()<.33)&&U.lerp(new _e(b),i===1?.58:.84),U.multiplyScalar((te<3?.82:1)*(.83+me*.035));let Je=K[me],Ne=K[me+1];for(let Te of[Je[te],Ne[te],Je[te+1],Je[te+1],Ne[te],Ne[te+1]])$.push(...Te.toArray()),ee.push(...U.toArray())}let ie=new ht;ie.setAttribute("position",new $e($,3)),ie.setAttribute("color",new $e(ee,3)),f(ie,[0,0,0],0)}function w(A,B,_,E,L=.06){for(let N=0;N<_;N++)I(A,y+N*vn/_,B,B*(_>10?.155:.38),L,.025,E,"plain",!0);g(A.x,A.y+.022,A.z,B*.32,.037,B*.32,16759609)}if(o==="cactus"){let j=function(Z,se,oe,he){let W=Me(-se.z,0,se.x).normalize().multiplyScalar(oe),K=Z.clone().add(W),ie=Z.clone().sub(W),me=Z.clone().add(Me(0,oe*1.6,0)),te=Z.clone().add(se),Pe=new _e(he);for(let mt of[K,ie,te,ie,me,te,me,K,te])O.push(...mt.toArray()),H.push(...Pe.toArray())},$=function(Z,se){w(Z,se,12,u,.095),w(Z.clone().add(Me(0,.026,0)),se*.62,8,u,.133),g(Z.x,Z.y+.12,Z.z,.055,.072,.055,16760366)},ee=function(Z,se,oe,he,W){let K=A==="pillar"||A==="cluster"?.36:A==="star"?.59:.76;function ie(te,Pe,mt=1){let U=.5-.5*Math.cos(Math.PI*Pe),Je=Math.sin(Math.PI*Pe)**K;return Z.clone().add(T(te,se*mt*Je,oe*(U-.073))).add(T(W,U*he,0))}let me=ie(0,1);for(let te=0;te<B;te++){let Pe=y+te*vn/B,mt=[],U=A==="star"?.54:B<10?.75:.91;for(let Te=0;Te<10;Te++)for(let be of[-1,1]){let at=Pe+be*Math.PI/B,Ae=Te/10,Ye=(Te+1)/10,Vt=ie(Pe,Ae),Tt=ie(Pe,Ye),k=ie(at,Ae,U),S=ie(at,Ye,U);for(let X of be>0?[Vt,Tt,k,k,Tt,S]:[k,Tt,Vt,S,Tt,k])mt.push(...X.toArray())}let Je=new ht;Je.setAttribute("position",new $e(mt,3)),f(Je,[0,0,0],new _e(b&&te%4===1?b:a).multiplyScalar(.85+h()*.24));let Ne=oe>1.4?10:se<.4?5:7;for(let Te=0;Te<Ne;Te++){let be=.22+.65*Te/Ne,at=ie(Pe,be),Ae=t==="GoatHorn"||t==="DevilsTongue",Ye=Math.min(.027,se*.068),Vt=t==="Rainbow"&&Te%4<2?11153755:N||16774093;if(j(at,T(Pe,.034,.018),Ye,Vt),N)for(let Tt of[-1,1])j(at,T(Pe+Tt*.61,Ae?.145:.062,(be-.5)*.096+Tt*(Ae?.155:.053)),Ye*.43,Vt)}}return me},[,,A,B,_,E,,L,N]=Jp[t],O=[],H=[];if(A==="joint")for(let Z=0;Z<D(8);Z++){let se=Z*2.4+y,oe=Me();for(let he=0;he<e+1;he++){let W=oe.clone().add(T(se,.12+.061*he,.41-.164*he)),K=W.clone().sub(oe);f(new Cn(1,7,6).scale(.145,K.length()*.63,.056),oe.clone().lerp(W,.5).toArray(),b&&Z%3===1?b:a,new _n().setFromUnitVectors(fm,K.normalize())),oe=W}d&&$(oe,.193)}else if(A==="pad"){let Z=(se,oe,he,W,K)=>{f(new Cn(1,14,10).scale(_*W,E*.53*W,.158*W).rotateZ(K),[se,oe,he],b&&K<0?b:a);for(let ie of[-1,1])for(let me=-2;me<=2;me++)for(let te=-1;te<=1;te++){let Pe=Me(.16*te,.156*me,ie*.158*Math.sqrt(1-.15*te*te-.092*me*me)).multiplyScalar(W).applyAxisAngle(Me(0,0,1),K).add(Me(se,oe,he));j(Pe,Me(.02,.035,ie*.077),.022,N)}};Z(0,.394,0,1,0);for(let se of[-1,1])e===1&&se>0||(Z(se*.423,1.04,se*.075,.81,-se*.55),d&&$(Me(se*.55,1.38,se*.08),.206))}else{let Z=ee(Me(),_,E,0,0);if(A==="cluster")for(let se=0;se<D(_<.29?8:5);se++){let oe=y+se*2.4,he=ee(T(oe,_*1.4,0),_*.78,E*(.47+h()*.42),_*.67,oe);d&&se%2===0&&$(he,t==="Peanut"||t==="CrownCactus"?.22:.12)}if(d)if(A==="wreath")for(let se=0;se<9;se++)$(Z.clone().add(T(se*vn/9,.33,-.067)),.094);else if(A==="trumpet")for(let se of[-1,1]){let oe=Z.clone().add(Me(se*.67,.57,0));x(Z.clone().add(Me(0,-.27,0)),oe,.041,9874774,.111),$(oe,.424)}else $(Z,t==="Rainbow"?.41:A==="cluster"?.155:.281)}if(O.length){let Z=new ht;Z.setAttribute("position",new $e(O,3)),Z.setAttribute("color",new $e(H,3)),f(Z,[0,0,0],0)}}else if(o==="orchid"){for(let A=0;A<D(7);A++)I(Me(),y+2.4*A,.735,.238,.04+.05*A,.191,a);for(let A of[-1,1]){let B=Me();for(let _=1;_<=8;_++){let E=Me(A*(.05*_+.087*Math.max(_-4,0)),Math.sin(_*.234)*(A>0?1.62:1.32),-.07*_);if(P(B,E,.022),_>4)if(d){let L=(t==="Equestris"?.115:.157)*(1-.16*l("flower"));for(let N=0;N<5;N++){let O=N*vn/5;f(new Cn(1,8,5).scale(L*.74,L,.04).rotateZ(-O),[E.x+L*.69*Math.sin(O),E.y+L*.69*Math.cos(O),E.z+.04],u)}g(E.x,E.y-.04,E.z+.106,.062,.079,.07,11347289)}else g(...E.toArray(),.055,.069,.055,a);B=E}}}else if(o==="native"){let B=function(_,E,L,N,O,H=a,j=!0){let $=(W,K,ie)=>_.clone().add(T(E,L*W,O*W+ie)).add(T(E+Math.PI/2,K*N,0)),ee=$(.52,0,N*.42),Z=$(1,0,0),se=[_,$(.35,-1,0),$(.76,-.72,0),Z,$(.76,.72,0),$(.35,1,0)],oe=new ht,he=[];for(let W=0;W<6;W++)he.push(...ee.toArray(),...se[W].toArray(),...se[(W+1)%6].toArray());oe.setAttribute("position",new $e(he,3)),f(oe,[0,0,0],j&&b&&h()<.28?b:H)};if(["FlaxMix","Harakeke","Wharariki","TiKouka","Rengarenga"].includes(t)){let _=t==="TiKouka",E=t==="Rengarenga",L=!(_||E),N=t==="Wharariki",O=Me(0,_?1.05:0,0);_&&x(Me(),O,.104,8475704,.068);let H=D(_?30:E?17:20);for(let j=0;j<H;j++){let $=j/H,ee=y+(L?j%2*Math.PI+Math.floor(j/10)*1.24+h()*.27:j*2.4);I(O,ee,.1+$*(E?.72:.93),_?.043:E?.11:.076,(E?.67:_?.92:1.51)*(1-$)-(_?.65:N?.25:0)*$,N?.51:t==="FlaxMix"?.42:_?.24:.32,a,"strap")}if(d)for(let j=0;j<(E?3:1);j++){let $=y+2.1*j,ee=T($,E?.48:.23,_?1.98:E?1.25:2);x(O,ee,E?.012:.026,L?9389620:p,.011);for(let Z=0;Z<6;Z++){let se=$+Z*2.4,oe=O.clone().lerp(ee,.6+Z*.068),he=oe.clone().add(T(se,.34-Z*.043,.17));if(P(oe,he),E)w(he,.127,6,u,.034);else for(let W=0;W<5;W++){let K=he.clone().add(T(se+W*2.4,.085,h()*.075));_?g(K.x,K.y,K.z,.078,.093,.078,u):x(he,K.clone().add(Me(0,.127+.046*l("flower"),0)),.014,u,.04-.014*l("flower"),5)}}}}else if(t==="Horoeka"){x(Me(),Me(0,1.94,0),.054,8475704,.025);for(let _=0;_<D(15);_++){let E=1.94-_*.084,L=y+_*2.4,N=Me(0,E,0),O=_<3?.47-_*.31:-.65;I(N,L,.67,.053,O,.045,a,"strap"),x(N,N.clone().add(T(L,.53,O*.79+.04)),.009,15250777,.005,4)}}else if(t==="Ponga"||t==="Nikau"){let _=t==="Ponga",E=Me(0,_?.77:1.38,0);x(Me(),E,.147,_?5387811:9996651,.102),_||x(Me(0,.89,0),E,.117,8170053,.193);for(let L=0;L<D(9);L++){let N=y+L*2.4,O=_?1.13:.65+L*.041,H=(_?.53:1.13)-L*.083,j=E;for(let $=1;$<=10;$++){let ee=$/10,Z=E.clone().add(T(N,O*ee,H*ee+Math.sin(Math.PI*ee)*.31));if(P(j,Z,.022-.012*ee),$>1)for(let se of[-1,1]){let oe=Math.sin(ee*2.82);B(Z,N+se*1.17,(_?.246:.32)*oe,_?.046:.038,_?-.052:.34*oe,$%3?a:_?9878437:7580495)}j=Z}}}else{let _=t==="Kowhai",E=t==="Kakabeak",L=t==="Pohutukawa",N=t==="PurpleHebe",O=Me(0,N||E?.13:.46,0);x(Me(),O,.08,8475704,.055);for(let H=0;H<D(7);H++){let j=y+H*2.4,$=T(j,.32+.47*h(),(N?.61:E?.91:1.26)+h()*.38);if(x(O,$,.036,8475704,.013,5),_||E){for(let ee=0;ee<3;ee++){let Z=j+(ee-1)*1.8,se=O.clone().lerp($,.5+ee*.24),oe=se.clone().add(T(Z,.62,.12-ee*.12));P(se,oe,.01);for(let he=1;he<=6;he++)for(let W of[-1,1])B(se.clone().lerp(oe,he/6),Z+W*1.1,E?.17:.119,.043,.03)}if(d)for(let ee=0;ee<4;ee++){let Z=j+ee*1.57,se=$.clone().add(T(Z,.15,-.083));P($,se);let oe=se.clone().add(T(Z,.063,-.177)),he=oe.clone().add(T(Z,E?-.102:.051,-.13));x(se,oe,.029,u,.079,6),x(oe,he,.079,u,E?.005:.047,6),_&&x(he,he.clone().add(Me(0,-.06,0)),.009,8538384)}}else{for(let ee=0;ee<7;ee++){let Z=O.clone().lerp($,.28+.12*ee);for(let se of[-1,1])B(Z,j+ee*1.55+se*1.57,N?.282:L?.33:.172,N?.134:L?.109:.041,.108);if(t==="Manuka"&&ee%2===0){let se=Z.clone().add(T(j+ee,.24,.21));x(Z,se,.014,8475704,.005,5);for(let oe=1;oe<=4;oe++)for(let he of[-1,1])B(Z.clone().lerp(se,oe/4),j+ee+oe+he*1.4,.145,.036,.067)}if(d&&!L&&!N&&ee%2===0){let se=Z.clone().add(T(j+ee,.15,.057));P(Z,se),w(se,.116,5,u,.025),g(se.x,se.y+.036,se.z,.03,.022,.03,11219027)}}if(d&&L)for(let ee=0;ee<30;ee++){let Z=$.clone().add(T(2.4*ee,.29*Math.sqrt(ee/30),.29-ee*.007));x($,Z,.023,u,.014,4),g(Z.x,Z.y,Z.z,.021,.021,.021,16758081)}if(d&&N)for(let ee=0;ee<16;ee++){let Z=$.clone().add(T(j,.018*ee,ee*.024)).add(T(ee*2.4,.06,0));g(Z.x,Z.y,Z.z,.071,.07,.071,u)}}}}}else if(o==="meadow"){let Z=function(oe,he,W,K,ie,me=1){let te=h()*vn;ie+=l("flower")*.25;let Pe=H?.26:t==="Sunflower"?.95:.44+h()*.41,mt=(h()-.5)*1.4;for(let Je=0;Je<me;Je++){let Ne=he*(1-.22*Je);for(let Te=0;Te<W;Te++){let be=te+Te*vn/W+Je*.42,at=new _e(K).multiplyScalar(1-.12*Je+.1*h()),Ae=W<8?.56:W<12?.32:.17,Ye=new Cn(1,6,4).scale(Ne*.53,he*.097,Ne*Ae);Ye.rotateZ(ie+Je*.29).translate(Ne*.46,Ne*(.42*Math.sin(ie+Je*.29)+.12*Je),0).rotateY(-be).rotateX(Pe).rotateY(mt),f(Ye,oe.toArray(),at)}}let U=Me(0,he*.1,0).applyAxisAngle(Me(1,0,0),Pe).applyAxisAngle(fm,mt).add(oe);g(U.x,U.y,U.z,he*.29,A==="cone"?he*.36:he*.21,he*.29,E)},{form:A,n:B,b:_,centre:E}=Dt[t][7],L=u,N=A==="spires",O=A==="lily",H=A==="cluster",j=["rose","ruffle"].includes(A),$=O||t==="Agapanthus",ee=(N?2.2:$?1.65:1.36)*(.92+h()*.22);for(let oe=0;oe<D(9);oe++){let he=y+oe*2.4;I(Me(),he,.42+h()*.36,$?.075:N?.11:.184,$?.86:.19+h()*.24,.16,a,$?"strap":"plain")}let se=t==="Sunflower"?1:N?5:H||j||O?3:5;for(let oe=0;oe<(se===1?1:D(se));oe++){let he=y+oe*2.4,W=T(he,oe===0?.03:.4+h()*.24,ee*(oe===0?1:.67+h()*.26)),K=W.clone().multiplyScalar(N?.53:1);P(Me(),W,N?.019:.023);for(let ie of[-1,1])I(K.clone().multiplyScalar(.47+ie*.17),he+ie*1.36,.37,N?.045:.107,.23,.065);if(!d){e>=2&&g(W.x,W.y,W.z,.075,.11,.075,L);continue}if(N)for(let ie=0;ie<B*2;ie++){let me=ie/(B*2),te=(1-.54*me)*.105,Pe=K.clone().lerp(W,me).add(T(ie*2.4,te*.58,0));g(Pe.x,Pe.y,Pe.z,te,te*1.16,te,ie%4?L:E)}else if(H)for(let ie=0;ie<11;ie++){let me=W.clone().add(T(ie*2.4,.235*Math.sqrt(ie/11),.18*(1-ie/11)));P(W,me,.009),Z(me,.102,B,ie%4?L:_,.29)}else if(O)for(let ie=0;ie<6;ie++){let me=ie*vn/6+y;I(W,me,.38,.117,.083,.12,L,"plain",!0);let te=W.clone().add(T(me,.09,.24));x(W,te,.009,16771476),g(te.x,te.y,te.z,.027,.02,.027,E)}else{let ie={cone:-.31,ray:.08,cup:.49,flared:.63,rose:.32,ruffle:.13}[A];Z(W,t==="Sunflower"?.58:j?.37:.319,B,L,ie,j?3:1),t==="Hibiscus"&&x(W,W.clone().add(Me(.08,.32,.06)),.023,E)}}}else if(["shield","broad","mound"].includes(o)){let A=o==="shield",B=o==="mound",_=D(A?7:B?16:10);for(let E=0;E<_;E++){let L=E*2.4+y,N=(.45+h()*.65)*(A?t==="ZebraEar"?1.82:1.27:B?.38:.84),O=T(L,.14+h()*(B?.5:.34),N);if(P(Me(),O,A?.025:.014),t==="ZebraEar")for(let Z=1;Z<10;Z++)x(O.clone().multiplyScalar(Z*.096),O.clone().multiplyScalar(Z*.096+.044),.027,u);let H=A?.85:B?.39:.64,j=A?t==="Arrowhead"?.24:.41:B?.16:.207,$=A?"heart":{Watermelon:"stripe",Ripple:"stripe",Aluminium:"spots",Polka:"spots",Nerve:"vein",Peacock:"spots",Evergreen:"stripe",DumbCane:"stripe",BabyRubber:"plain"}[t]||"vein",ee=A?-.14:B?.095:.29;if(I(O,L,H,j,ee,.13,a,$),A){let Z=O.clone().add(T(L,H*.5,.14+ee*.5));if(x(O,Z,.012,u),x(Z,O.clone().add(T(L,H,ee)),.01,u,.002),t==="AngelWings"||t==="VelvetEar"||t==="Glory")for(let se of[-1,1])for(let oe=1;oe<=3;oe++){let he=O.clone().lerp(Z,oe*.28);x(he,he.clone().add(T(L+se*1.2,j*.76,.055)),.009,u,.002)}}}}else if(o==="palm"||o==="spike"){let A=o==="palm",B=A?1.32:.04;A&&(x(Me(),Me(0,B,0),t==="Ponytail"?.19:.08,9724989,.046),t==="Ponytail"&&g(0,.17,0,.26,.26,.26,8741704));for(let _=0;_<D(t==="TiPlant"?15:28);_++){let E=_/28,L=t==="Foxtail"||t==="TiPlant";I(Me(0,B,0),y+_*2.4,.61+h()*.43,L?.16:t==="Ponytail"?.018:.05,(t==="Ponytail"?-.95:A?-.47:.09)+E*.98,.31,a,t==="TiPlant"||t==="Dragon"?"stripe":"strap")}if(t==="TorchAloe"&&d){P(Me(),Me(0,1.65,0),.033);for(let _=0;_<23;_++)g(...T(y+2.4*_,.08,1.19+_*.023).toArray(),.052,.115,.052,u)}}else if(o==="chain"){let A=["Burro","Hearts","WaxPlant"].includes(t);for(let B=0;B<D(6);B++){let _=y+B*2.4,E=Me(),L=t==="Burro"?19:9;for(let N=1;N<=L;N++){let O=N/L,H=T(_,A?.84*Math.sin(O*1.8):O*.48,A?.41*Math.sin(O*3.4)-O*O*.58:O*(.62+B*.08));P(E,H,t==="Hearts"?.009:.021),E=H;let j=_+N*2.4;if(t==="Burro"||t==="ElephantBush")g(...H.clone().add(T(j,.084,.02)).toArray(),.088,.075,.082,a);else if(t==="Buttons")for(let $ of[0,Math.PI])I(H,j+$,.16,.106,.06,.04,a,"tip");else N%2===1&&I(H,_+(N%4===1?1:-1),t==="Hearts"?.18:.27,.096,.06,.041,a,t==="Hearts"?"heart":"plain")}if(d&&["Kalanchoe","WaxPlant"].includes(t))for(let N=0;N<5;N++)w(E.clone().add(T(1.26*N,.106,.06)),.077,5,u,.02)}}else if(o==="bulb"||o==="bloom"){let A=o==="bulb",B=["Tulip","Crocus"].includes(t),_=["Muscari","Hyacinth"].includes(t);for(let E=0;E<D(13);E++)I(Me(),E*2.4+y,A?.32+h()*.35:.49+h()*.22,A?B?.075:.041:.129,A?.4+h()*.39:.08,.145,a,A?"strap":"plain");if(d)for(let E=0;E<(_?3:A?4:6);E++){let L=y+E*2.4,N=T(L,.14+h()*.32,(A?1.03:.6)+h()*.35);if(P(Me(),N,.018),_)for(let O=0;O<18;O++)g(...N.clone().add(T(O*2.4,.074-O*.002,-.28+O*.025)).toArray(),.063,.066,.063,u);else if(t==="Snowdrop"){let O=N.clone().add(T(L,.15,-.04));P(N,O),w(O,.088,6,u,-.19)}else if(B)w(N,.145,6,u,.26);else if(t==="Daffodil")w(N,.22,6,u,.045),x(N,N.clone().add(Me(0,.14,0)),.05,16096025,.09);else if(t==="Viola"){for(let O=0;O<5;O++)I(N,O*vn/5,.19,.103,.055,.035,O<2?u:16772786,"plain",!0);g(...N.toArray(),.05,.035,.05,16756257)}else w(N,t==="Violet"?.115:.2,["Primrose","Violet"].includes(t)?5:14,u,.07)}}else if(o==="rosette"){let A=D(t==="BoatLily"?13:26);for(let B=0;B<A;B++){let _=B/A,E=B*2.4+y,L=["Century","BoatLily"].includes(t),N=(1-_)*(.77+h()*.19)+.12;I(T(E,.035,.025),E,N,L?.113:t==="LaceAloe"?.084:.17,(L?.63:t==="RoyalAgave"?.28:.1)+_*.77,.12,a,["RoyalAgave","LaceAloe"].includes(t)?"stripe":"tip")}if(d&&["Echeveria","WaxAgave","WaxMix"].includes(t)){let B=T(y,.49,1.56);P(Me(),B,.029);for(let _=0;_<6;_++){let E=B.clone().add(T(_*2.4,.24,-_*.064));P(B,E),w(E,.097,5,u,-.185)}}}else if(o==="trail")for(let A=0;A<D(6);A++){let B=A*2.4+y,_=Me();for(let E=1;E<=e+3;E++){let L=E/(e+3),N=T(B+.19*Math.sin(E),L*.84,.58*Math.sin(2.9*L)-L*L*.42);P(_,N,.024),_=N,I(N,B+(E%2?.94:-.94),t==="PurpleHeart"?.55:.33,.113,.09,.08,a,t==="SilverInch"?"stripe":"plain")}d&&t!=="SilverInch"&&w(_,.095,3,u)}else if(o==="spear")for(let A=0;A<D(9);A++){let B=y+A*2.4,_=T(B,h()*.7,.85+h()*.91),E=T(B,.2,0);x(E,_,.075,a,.018);for(let L=1;L<6;L++)x(E.clone().lerp(_,L/7),E.clone().lerp(_,L/7+.03),.081-.008*L,u)}else if(o==="bean")for(let A=0;A<D(6);A++){let B=y+A*2.4,_=T(B,h()*.52,.48+h()*.54);P(Me(),_,.029);for(let E=0;E<12;E++){let L=_.clone().multiplyScalar(.4+E*.054),N=L.clone().add(T(E*2.4,.14,.125));x(L,N,.055,a,.073),g(...N.toArray(),.074,.077,.074,b||u)}}else if(o==="clover"){let A=t==="Shamrock"?3:4;for(let B=0;B<D(12);B++){let _=B*2.4+y,E=T(_,h()*.57,.47+h()*.53);P(Me(),E,.012);for(let L=0;L<A;L++)I(E,_+L*vn/A,.29,.16,.07,.024,a,"clover")}if(d)for(let B=0;B<3;B++){let _=T(B*2.4,.33,1.08+h()*.24);P(Me(),_),w(_,.114,5,u)}}else if(o==="fan"||o==="daisy"){for(let A=0;A<D(12);A++){let B=t==="Clivia"?y+A*Math.PI+h()*.27:y+A*2.4;I(Me(),B,.35+h()*.57,o==="daisy"?.19:t.includes("Lily")?.025:.078,o==="daisy"?.13:.45+h()*.47,.25,a,o==="daisy"?"plain":"strap")}if(d){let A=["Clivia","Paperwhite"].includes(t),B=A?8:t==="Barbados"?3:4;for(let _=0;_<B;_++){let E=_*2.4+y,L=T(E,A?.04:.22,A?1:.79+h()*.48),N=L.clone().add(T(E,A?.23:.15,.17));P(Me(),L,.021),P(L,N),w(N,o==="daisy"?.254:t==="Barbados"?.28:A?.124:.17,o==="daisy"?18:6,u,o==="daisy"?.04:.14)}}}else{let A=o==="ear",B=t==="Cyclamen";for(let _=0;_<D(A?7:11);_++){let E=_*2.4+y,L=T(E,.15+h()*.29,(A?.8:B?.23:.39)+h()*(A?.86:.43));P(Me(),L,A?.028:.016),I(L,E,A?.96:.56,A?.45:t==="Rattler"?.095:.235,A?-.23:t==="Rattler"?.46:.08,.15,a,o==="vein"?"vein":"heart")}if(o==="heart"&&d)for(let _=0;_<4;_++){let E=_*2.4+y,L=T(E,.32,.91+h()*.29);P(Me(),L),B?w(L,.09,5,u,.23):(I(L,E,.195,.16,.29,.04,u,"heart",!0),x(L,L.clone().add(T(E,.24,.19)),.022,16767602))}}let R=v*(1-.16*l("habit"));return m().scale(R,1+.19*l("height"),R)}var um=new Map,dm=new WeakMap;function p_(n,e,t=!1){if(dm.has(n))return dm.get(n);let i=[],s=n.attributes.position;for(let o=0;o<(n.index?.count||s.count);o+=3){let a=[o,o+1,o+2].map(c=>n.index?n.index.getX(c):c);t&&a.every(c=>n.attributes.uv.getX(c)>=.4374&&n.attributes.uv.getX(c)<=.4845&&n.attributes.uv.getY(c)<.189)||a.every(c=>s.getY(c)<e)&&i.push(...a)}let r=new ht;for(let[o,a]of Object.entries(n.attributes)){let c=[];for(let l of i)for(let u=0;u<a.itemSize;u++)c.push(a.getComponent(l,u));r.setAttribute(o,new $e(c,a.itemSize))}return dm.set(n,r),r}function t2(n,e,t){let i=[n,e,t].join(":");if(um.has(i))return um.get(i);let[s,r,o]=ec[n],{tube:a,finish:c}=pm(),l=[14,16,8,12][o],u=(g,x,m,p,b)=>a(Me(0,t*g,0),Me(0,t*x,0),e*m,b,e*p,l),d=[.63,.68,.62,.81][o],h=[.94,.84,1,.86][o];if(u(0,.07,d,d,r),u(.07,.5,d,h,s),u(.5,.9,h,.93,s),o===1)for(let g of[.26,.34,.67,.75]){let x=g<.5?d+(h-d)*(g-.07)/.43:h+(.93-h)*(g-.5)/.4;u(g,g+.039,x+.01,x+.026,r)}if(o===2&&u(.47,.54,1.016,1.016,r),o===3)for(let g=0;g<12;g++){let x=vn*g/12;a(Me(.8*e*Math.cos(x),.08*t,.8*e*Math.sin(x)),Me(.92*e*Math.cos(x),.92*t,.92*e*Math.sin(x)),.052*e,s,.052*e,5)}u(.9,.99,.98,1,r),u(.99,1,.85,.85,5518630);let f=c();return um.set(i,f),f}function n2(n,e,t){n.traverse(i=>{if(!i.isMesh||(/^Ivy(_Young)?_.*_Plant/.test(i.name)&&t>=2&&(i.geometry=p_(i.geometry,t===3?.089:.055,!0)),!i.name.endsWith("_Pot"))||(/^(Pothos|StringOfPearls|SpiderPlant|Plant_SpikyHanging)_/.test(i.name)&&t>=2&&(i.geometry=p_(i.geometry,t===3?.15:.09)),!ec[e.color]))return;i.geometry.boundingBox||i.geometry.computeBoundingBox();let s=i.geometry.boundingBox,r=i.children.find(o=>o.name.includes("_Plant"))?.position.y||s.max.y;i.geometry=t2(e.color,(s.max.x-s.min.x)/2,r),i.material=rc})}var hm=new WeakMap;function i2(n,e){n.traverse(t=>{if(!t.isMesh||!t.name.endsWith("_Plant"))return;let i=t.geometry;if(!hm.has(i)){let{start:s,end:r}=wi[e],o=i.attributes.uv,a=[];for(let l=0;l<(i.index?.count||o.count);l+=3){let u=[l,l+1,l+2].map(h=>i.index?i.index.getX(h):h),d=u.reduce((h,f)=>h+o.getX(f),0)*64/3;d>=s&&d<r||e==="AfricanViolet"&&(d<31||d>=39)||a.push(...u)}let c=i.clone();c.setIndex(a),hm.set(i,c)}t.geometry=hm.get(i)})}function ih(n,e,t){if(e.resting&&t===3&&wi[e.type]&&i2(n,e.type),n2(n,e,t),wi[e.type]&&e.dna&&t){let r=ka(e);n.traverse(o=>{if(o.isMesh&&o.name.includes("_Plant")){let a=1-.16*(r.habit-1);o.scale.multiply(Me(a,1+.19*(r.height-1),a))}})}if(!Dt[e.type]||!t)return!1;let i;if(n.traverse(r=>{r.isMesh&&r.name.includes("_Plant")&&(i=r)}),!i)return!1;let s=[e.type,e.seed,e.gene,t,e.petals,JSON.stringify(e.dna),!!e.resting].join(":");if(!fo.has(s)&&(fo.set(s,e2(e,t)),fo.size>72)){let r=fo.keys().next().value;fo.get(r).dispose(),fo.delete(r)}return i.geometry=fo.get(s),i.material=rc,i.scale.setScalar(i.position.y*[0,.58,.81,1.14][t]*(Dt[e.type][4]==="trail"?1.52:1)),!0}var nh=new Map,s2=new Hi({color:4203555}),r2=[new ln(.018,.118,.007).translate(0,.051,0),new ln(.011,.159,.006).translate(0,.071,0)];function sh(n,e){for(let t=0;t<2;t++)n.children[t].rotation.z=-Math.PI*2*(t?e%1:e/12)}function m_(n){let e=new wt(n,rc);for(let[t,i]of r2.entries()){let s=new wt(i,s2);s.position.z=.098+t*.008,e.add(s)}return sh(e,10+10/60),e}function rh(n){if(nh.has(n))return n==="wallClock"?m_(nh.get(n)):new wt(nh.get(n),rc);let{tube:e,box:t,ball:i,ring:s,finish:r}=pm(),o=9982008,a=14853223,c=4553287,l=14042171,u=16760374,d=16769706,h=3417908,f=6460845,g=16774372,x=9472134,m=15434134,p=(_,E,L,N,O,H,j=N)=>e(Me(_,E,L),Me(_,E+O,L),N,H,j,12),b=(_,E,L=.17)=>{for(let N of[-L,L])i(N,_,E,.045,.058,.04,h)},v=(_,E,L,N)=>e(Me(..._),Me(...E),L,N),y=(_,E,L,N)=>{for(let O=0;O<5;O++)i(_+.092*Math.cos(O*vn/5),E+.092*Math.sin(O*vn/5),L,.075,.071,.068,N);i(_,E,L+.05,.066,.066,.06,u)},T=(_,E,L)=>{for(let N of[-1,1])t(_+N*.083,E,L,.22,.36,.07,l,-N*.74)};switch(n){case"wallClock":i(0,0,0,.48,.48,.075,o),i(0,0,.047,.43,.43,.049,d),s(0,0,.063,.43,.017,u);for(let _=0;_<12;_++){let E=_*vn/12;t(.352*Math.sin(E),.352*Math.cos(E),.1,.022,_%3?.047:.084,.02,h,-E)}i(0,0,.119,.043,.043,.019,u);break;case"berryHoop":s(0,0,0,.36,.074,2643011);for(let _=0;_<24;_++){let E=_*vn/24,L=.36*Math.sin(E),N=.36*Math.cos(E);if(i(L,N,.04,.089,.085,.046,_%2?4686163:3696964),_%3===0)for(let O=-1;O<=1;O++)i(L+O*.048,N+.029*Math.abs(O),.1,.032,.033,.033,l)}for(let _ of[-1,1])i(.106*_,-.333,.117,.124,.076,.046,l),t(.086*_,-.422,.11,.079,.181,.04,l,_*.48);i(0,-.338,.161,.064,.059,.04,u);break;case"starMobile":case"windChime":{let _=n==="starMobile";s(0,-.039,0,.04,.012,u);for(let E of[-1,1])v([0,-.071,0],[E*.375,-.29,0],.009,a);t(0,-.29,0,.82,.035,.036,o);for(let E=-2;E<=2;E++){let L=E*.175,N=-.68+.092*Math.abs(E);if(v([L,-.29,0],[L,N,0],.007,a),_)if(E===0)for(let O=0;O<=14;O++){let H=.85+O*(vn-1.7)/14,j=.013+.042*Math.sin(O*Math.PI/14);i(.12*Math.cos(H),N-.11+.12*Math.sin(H),0,j,j,j,d)}else for(let O=0;O<5;O++){let H=O*vn/5;v([L,N-.045,0],[L+.092*Math.sin(H),N-.045+.092*Math.cos(H),0],.046,E%2?u:m)}else p(L,N-.22,0,.031,.32,u),p(L,N-.221,0,.034,.025,o),i(L,N+.108,0,.042,.042,.042,5748647)}break}case"paper":case"paperButter":case"paperRose":case"paperSky":case"paperSage":{let _={paperRose:16754861,paperSky:10213366,paperSage:12312475}[n]||16768630;t(0,.087,0,.215,.17,.013,_),t(0,.165,0,.058,.046,.019,d,-.14);for(let E of[-.009,.009]){for(let L=0;L<3;L++)t(-.02,.117-L*.025,E,.126-L*.015,.006,.004,8869184);for(let L of[-1,1])t(.059+L*.009,.044,E,.017,.033,.005,l,-L*.77)}t(0,.01,0,.212,.019,.065,o);break}case"parcel":for(let[_,E,L,N]of[[-.23,0,.56,l],[.28,.12,.37,c],[.04,.31,.24,f]]){t(_,L/2,E,L,L,L,N),t(_,L/2,E,L+.01,L+.02,.07,u),t(_,L/2,E,.07,L+.02,L+.01,u);for(let O of[-1,1])s(_+O*.07,L+.045,E,.067,.02,u)}break;case"mushrooms":for(let[_,E,L]of[[-.25,0,.39],[.23,-.18,.56],[.16,.31,.26]]){p(_,0,E,.098,L,d,.075),i(_,L,E,.27,.17,.27,l);for(let N=0;N<5;N++)i(_+.16*Math.cos(N*1.26),L+.13,E+.16*Math.sin(N*1.26),.05,.022,.05,g)}break;case"arch":for(let _ of[-.5,.5])p(_,0,0,.045,.86,c);for(let _=0;_<13;_++){let E=_*Math.PI/12;i(.5*Math.cos(E),.85+.5*Math.sin(E),0,.104,.11,.102,c),_%2===0&&y(.5*Math.cos(E),.85+.5*Math.sin(E),.084,_%4?m:l)}break;case"lanterns":p(0,0,0,.33,.1,h),p(0,.1,0,.235,.52,u),p(0,.62,0,.35,.24,c,.04),s(0,.9,0,.09,.024,h);for(let _ of[-.2,.2])t(_,.35,.15,.028,.53,.03,h);break;case"snowman":i(0,.31,0,.36,.36,.36,g),i(0,.8,0,.25,.25,.25,g),b(.84,.23,.086),e(Me(0,.77,.21),Me(0,.77,.45),.042,16544545,.002),s(0,.59,0,.21,.064,l,!0),p(0,1,0,.29,.04,h),p(0,1,0,.19,.24,h);break;case"teapot":i(0,.32,0,.4,.31,.35,7186840),p(0,.57,0,.23,.06,u,.14),i(0,.68,0,.068,.06,.068,o),e(Me(.24,.18,0),Me(.6,.58,0),.115,7186840,.054),s(-.37,.36,0,.2,.048,7186840);break;case"cup":p(0,0,0,.3,.54,l,.36),p(0,.54,0,.31,.01,o),s(.38,.29,0,.16,.048,l);for(let _=-1;_<=1;_++)t(_*.16,.58,_*.09,.11,.1,.12,g,_);break;case"cake":p(0,0,0,.53,.07,f),p(0,.07,0,.44,.4,d),p(0,.2,0,.448,.07,m),p(0,.45,0,.45,.07,g);for(let _=0;_<6;_++)i(.3*Math.sin(_*1.05),.58,.3*Math.cos(_*1.05),.09,.12,.09,l);break;case"books":for(let _=0;_<3;_++){let E=.16*_,L=Math.sin(5*_)*.08,N=[l,f,c][_];t(L,E+.08,0,.85,.12,.56,d),t(L-.42,E+.08,0,.065,.16,.59,N);for(let O of[.015,.145])t(L,E+O,0,.94,.03,.61,N)}break;case"mail":t(0,.32,0,.93,.62,.1,d);for(let _ of[-1,1])v([.44*_,.61,.06],[0,.29,.06],.018,a);T(0,.33,.1);break;case"seat":case"stool":for(let _ of[-.37,.37])for(let E of[-.18,.18])t(_,.2,E,.08,.4,.08,o);for(let _ of[-.2,0,.2])t(0,.44,_,1,.08,.18,a);if(n==="seat"){for(let _ of[-.38,.38])t(_,.68,-.21,.07,.56,.07,o);t(0,.86,-.21,1,.2,.07,a)}break;case"house":case"birdhouse":case"windmill":case"well":if(n==="well"){p(0,0,0,.52,.4,x),p(0,.39,0,.4,.02,f);for(let _ of[-.35,.35])t(_,.65,0,.07,.6,.07,o)}else t(0,.435,0,.78,.87,.62,n==="house"?u:d),t(0,.24,.32,.22,.48,.03,o);for(let _ of[-1,1])t(_*.24,1,0,.65,.09,.86,n==="birdhouse"?f:l,-_*.63);if(n==="birdhouse"&&(i(0,.65,.32,.16,.16,.03,h),v([0,.36,.3],[0,.36,.62],.035,o)),n==="house"){for(let _ of[-.25,.25])t(_,.6,.32,.18,.22,.04,f);t(.25,1.18,-.18,.13,.35,.16,o)}if(n==="windmill"){for(let _ of[-1,1])t(0,.79,.49,.13,1.36,.084,a,_*.785);i(0,.79,.56,.118,.118,.09,h)}break;case"frog":case"cat":case"duck":case"bunny":case"bear":{let _={frog:8698709,cat:15174964,duck:u,bunny:g,bear:11364420}[n];i(0,.26,0,.36,.29,.32,_),i(0,.58,.04,.33,.3,.29,_);for(let E of[-1,1])n==="bunny"&&(i(.146*E,.98,0,.1,.32,.092,_),i(.146*E,1,.06,.057,.21,.044,m)),(n==="frog"||n==="bear")&&i(.214*E,.81,.076,.14,.14,.12,_),n==="cat"&&p(.211*E,.74,.03,.15,.28,_,0),i(.21*E,.09,.22,.152,.09,.16,_);n==="frog"?b(.835,.195,.21):b(.627,.308,.13),n==="duck"?i(0,.51,.365,.155,.054,.145,16351254):n!=="frog"?(i(0,.5,.326,.139,.106,.07,d),i(0,.54,.397,.044,.033,.027,h)):i(0,.51,.322,.092,.016,.018,h);break}case"crystals":for(let _=0;_<7;_++){let E=_*2.4,L=.28+.17*(_%4),N=.24*Math.cos(E),O=.24*Math.sin(E),H=[10048715,14660850,9988812][_%3];p(N,0,O,.127,L,H),p(N,L,O,.127,.22,13410542,0)}break;case"candle":p(0,0,0,.36,.09,o),p(0,.08,0,.24,.58,d),i(0,.82,0,.078,.177,.078,u);break;case"clock":t(0,.14,0,1,.28,.33,o),i(0,.47,0,.45,.45,.16,o),i(0,.47,.16,.365,.365,.02,d),v([0,.47,.19],[.15,.56,.19],.023,h),v([0,.47,.19],[0,.75,.19],.021,h);break;case"telescope":for(let _ of[-1,1])v([_*.42,0,.18],[0,.66,0],.035,o);v([0,0,-.35],[0,.66,0],.04,o),e(Me(-.38,.48,0),Me(.45,.9,0),.088,u,.148),v([.4,.88,0],[.5,.93,0],.16,h);break;case"globe":p(0,0,0,.34,.15,o),i(0,.54,0,.43,.43,.43,10211810),p(0,.26,.34,.22,.48,c,0),i(0,.24,.306,.26,.07,.1,g);break;case"pumpkin":for(let _=0;_<8;_++)i(.19*Math.cos(_*.786),.31,.19*Math.sin(_*.786),.24,.31,.24,_%2?15895328:16291890);p(0,.53,0,.054,.24,c);break;case"pine":p(0,0,0,.085,.22,o);for(let _=0;_<3;_++)p(0,.17+_*.28,0,.48-_*.092,.57,c,0);for(let _=0;_<11;_++)i((.39-_*.02)*Math.cos(_*2.4),.23+_*.066,(.39-_*.02)*Math.sin(_*2.4),.068,.07,.068,_%2?u:l);i(0,1.28,0,.09,.11,.09,u);break;case"wreath":s(0,.45,0,.35,.12,c);for(let _=0;_<10;_++)i(.35*Math.sin(.63*_),.45+.35*Math.cos(.63*_),.11,.057,.057,.057,l);T(0,.15,.18);break;case"bell":p(0,.08,0,.39,.6,u,.18),s(0,.08,0,.38,.044,a,!0),s(0,.75,0,.115,.04,u),i(0,.08,0,.08,.08,.08,o);break;case"star":case"benchSign":if(p(0,0,0,.27,.07,o),p(0,0,0,.038,.64,a),n==="star")for(let _=0;_<5;_++){let E=_*vn/5;e(Me(0,.69,0),Me(.39*Math.sin(E),.69+.39*Math.cos(E),0),.159,u,0)}else t(0,.66,0,.93,.43,.08,a),T(0,.69,.066);break;case"wagon":t(0,.36,0,.88,.25,.49,c);for(let _ of[-.32,.32])for(let E of[-.27,.27])s(_,.18,E,.15,.054,o);for(let _ of[-.29,0,.29])y(_,.6,0,_?m:g);break;case"bridge":for(let _=-4;_<=4;_++){let E=.24-_*_*.011;t(_*.145,E,0,.14,.085,.59,a,-.145*_);for(let L of[-.26,.26])t(_*.145,E+.2,L,.042,.4,.04,l)}break;case"fountain":case"mortar":p(0,0,0,.26,.33,x,.46),p(0,.335,0,.38,.012,n==="fountain"?f:h),n==="fountain"?(p(0,.32,0,.09,.33,x),p(0,.65,0,.12,.14,x,.27),i(0,.85,0,.075,.12,.075,f)):v([0,.3,0],[.49,.82,0],.076,a);break;case"boots":for(let _ of[-.22,.22])p(_,0,0,.17,.69,u),i(_,.133,.18,.18,.132,.3,u),p(_,.684,0,.142,.015,o);break;case"camera":t(0,.33,0,1,.66,.36,h),t(0,.56,0,1.01,.19,.38,x),i(0,.3,.21,.26,.26,.155,f),s(0,.3,.29,.23,.038,h),t(-.31,.71,0,.19,.1,.14,l);break;case"pail":p(0,0,0,.29,.52,a,.38),p(0,.51,0,.32,.02,o),s(0,.44,0,.37,.022,h);break;case"nest":for(let _=0;_<4;_++)s(0,.08+_*.068,0,.29+_*.029,.08,_%2?o:a,!0);for(let _=-1;_<=1;_++)i(.17*_,.3,.12*Math.cos(3*_),.11,.17,.11,9624532);break;default:throw Error(n)}let P=r();P.computeBoundingBox();let D=P.boundingBox,I=D.getCenter(Me()),w=D.getSize(Me()),R=n==="wallClock"||n==="berryHoop",A=n==="starMobile"||n==="windChime";P.translate(-I.x,R?-I.y:A?-D.max.y:-D.min.y,R?-D.min.z:-I.z);let B=(R?.52:A?.58:.227)/Math.max(w.x,w.y,w.z);return P.scale(B,B,B),nh.set(n,P),n==="wallClock"?m_(P):new wt(P,rc)}document.body.className="";document.body.innerHTML=Zx;document.title="Our Glasshouse";var fh=location.origin==="https://lemons.party"?"https://our-glasshouse.lemonscrap.workers.dev/garden/api/":new URL("./api/",location.href).href,R_="garden.session",ph=()=>{try{return localStorage.getItem(R_)||""}catch{return""}},Gm=(n={})=>ph()?{...n,headers:{...n.headers,Authorization:"Bearer "+ph()}}:n;function Tm(){try{localStorage.removeItem(R_)}catch{}location.reload()}var M=n=>document.getElementById(n),Ie=M("modal"),cn=matchMedia("(prefers-reduced-motion: reduce)"),Kt={A:"Sam",B:"Lauren",gift:"the nursery"},Vs=()=>st==="A"?"B":"A";var Ve=null,Mo=null,mm=0,st,Vm,Yi={visible:!0},Ft=!1,Fa,Se=Array(18).fill(null),pr=0,ei=null,pc,g_=()=>Yi,P_=n=>n?M("spot"+n):null,Tr={postMessage:n=>{Fa?.readyState===1&&Fa.send(JSON.stringify(n))}};function en(n){M("toast").textContent=n,clearTimeout(pc),pc=setTimeout(()=>M("toast").textContent="",3400)}var L_={point:{body:"M29 65 C18 62 12 53 13 43 C13 37 16 34 22 35 L24 36 L13 18 C9 11 12 5 18 4 C23 3 26 7 29 12 L39 28 C42 24 48 24 51 29 C56 26 62 29 63 35 C69 34 73 39 72 46 C72 58 64 66 53 69 L32 69 Z",cuff:"M29 63 Q43 67 58 63 L60 73 Q60 77 56 77 L31 77 Q27 77 27 73 Z",crease:"M22 35 Q27 35 30 42 M40 29 L43 35 M52 30 L54 36 M63 36 L64 41",highlight:"M17 10 Q15 11 17 16 L25 29 M18 43 Q17 48 20 52",face:[42,48],hot:[17,5],angle:-20,shadow:"M15 49 Q20 62 33 64 Q55 69 65 54 Q63 65 53 69 L32 69 Q19 65 15 49 Z"},open:{body:"M29 66 C18 62 13 53 10 46 L5 36 C2 30 5 25 10 25 Q15 24 18 30 L23 37 L20 16 Q19 8 25 7 Q32 6 33 14 L36 29 L38 10 Q39 3 45 4 Q51 5 51 13 L50 29 L55 17 Q58 10 63 13 Q69 15 66 23 L61 37 L67 30 Q72 25 76 30 Q80 34 75 41 L69 53 Q62 67 52 70 L32 70 Z",cuff:"M29 64 Q44 68 57 64 L60 74 Q60 78 55 78 H31 Q27 78 27 74 Z",crease:"M23 37 Q29 39 30 45 M36 29 L37 34 M50 29 L49 34 M61 37 L58 41",highlight:"M25 13 L28 25 M43 10 L42 22 M13 33 L18 42",face:[43,49],hot:[44,8],shadow:"M14 49 Q25 65 42 65 Q59 66 68 53 Q63 68 52 70 H32 Q20 66 14 49 Z"},grab:{body:"M24 63 Q11 56 12 44 Q12 35 19 32 L23 32 L23 25 Q23 17 31 17 Q37 17 39 22 Q44 16 50 20 Q54 21 55 25 Q62 22 66 28 Q69 31 68 36 Q75 38 73 47 Q71 62 55 68 H33 Z",cuff:"M29 62 Q42 66 57 62 L59 73 Q59 77 55 77 H31 Q27 77 27 73 Z",crease:"M24 32 Q32 29 36 35 M39 23 L39 32 M55 26 L54 34 M67 36 L63 40",highlight:"M28 24 Q29 21 33 23 M43 25 Q46 22 49 25 M17 43 Q16 48 19 51",face:[44,48],hot:[32,18],shadow:"M14 48 Q21 61 36 63 Q57 68 69 50 Q67 63 55 68 H33 Q17 63 14 48 Z"},reach:{body:"M16 27 Q22 17 34 20 L43 22 L55 15 Q61 12 65 17 Q68 22 62 26 L56 30 L69 30 Q76 30 77 36 Q77 42 70 43 L61 43 Q67 47 63 52 Q60 57 53 54 Q54 61 47 63 L34 62 Q23 62 16 53 L10 48 L10 32 Z",cuff:"M6 25 L17 27 Q20 40 16 56 L6 57 Q2 57 2 52 V30 Q2 25 6 25 Z",crease:"M55 30 Q50 34 50 39 M61 43 L55 44 M53 54 L48 50",highlight:"M24 27 Q34 23 43 28 M56 20 L61 18",face:[34,42],hot:[73,36],shadow:"M17 50 Q31 59 44 57 Q58 58 63 51 Q60 57 53 54 Q54 61 47 63 L34 62 Q23 62 16 53 Z"},heart:{body:"M29 65 C19 62 13 55 13 47 Q13 39 21 31 L27 25 L19 15 C15 9 18 4 23 4 Q28 3 32 9 L39 17 L49 6 Q54 1 59 5 Q64 9 60 15 L48 31 Q55 26 60 30 Q65 33 64 39 Q70 36 74 41 Q78 45 75 51 Q79 51 78 57 Q76 65 63 69 H33 Z",cuff:"M29 63 Q43 67 58 63 L60 73 Q60 77 56 77 L31 77 Q27 77 27 73 Z",crease:"M27 25 L39 17 M48 31 Q44 37 39 43 M64 39 Q61 43 59 47 M75 51 L72 55",highlight:"M22 9 Q24 7 27 11 M53 8 Q55 6 57 9 M19 43 Q17 48 20 52",face:[43,53],hot:[39,21],shadow:"M24 21 L30 13 L39 17 L27 25 Z M15 50 Q26 63 41 63 Q62 65 76 55 Q73 65 63 69 H33 Q19 64 15 50 Z"},clasp:{body:"M16 27 Q24 18 35 20 L47 24 Q55 20 62 24 Q69 27 68 33 Q77 35 75 42 Q74 49 67 49 Q67 56 60 56 Q58 63 50 62 L35 61 Q23 61 16 53 L10 48 V32 Z",cuff:"M6 25 L17 27 Q20 40 16 56 L6 57 Q2 57 2 52 V30 Q2 25 6 25 Z",crease:"M47 24 Q54 29 55 36 M68 33 Q61 33 58 38 M67 49 L59 47 M60 56 L53 52",highlight:"M24 27 Q34 23 42 27 M58 28 Q62 27 64 30",face:[34,42],hot:[70,39],shadow:"M16 50 Q32 59 48 56 Q63 57 70 47 Q67 56 60 56 Q58 63 50 62 L35 61 Q23 61 16 53 Z"}},ft=(n,e,t)=>Math.max(e,Math.min(t,n)),Pn=(n,e,t)=>n+(e-n)*t,o2="http://www.w3.org/2000/svg";function uc(n){return[1,3,5].map(e=>parseInt(n.slice(e,e+2),16))}function oc(n,e,t){return"#"+uc(n).map((i,s)=>Math.round(Pn(i,uc(e)[s],t)).toString(16).padStart(2,"0")).join("")}function a2(n,e,t){let i=uc(n)[0]*.2126+uc(n)[1]*.7152+uc(n)[2]*.0722>115;return{skin:n,cuff:e,cheek:t,outline:oc(n,i?"#39261f":"#e6c8a0",i?.68:.46),shadow:oc(n,"#603b32",.27),shine:oc(n,"#fff3db",.55),cuffEdge:oc(e,"#211b19",.64),cuffShine:oc(e,"#fff3db",.42),ink:i?"#57382e":"#fff0cf"}}function l2(){return`<svg viewBox="0 0 80 80" xmlns="${o2}" aria-hidden="true"><g class="body"><path class="shape" stroke-width="2.4" stroke-linejoin="round"/><path class="shade" opacity=".7"/><path class="crease" fill="none" stroke-width="1.55" stroke-linecap="round" opacity=".52"/><path class="shine" fill="none" stroke-width="2.6" stroke-linecap="round" opacity=".8"/><path class="cuff" stroke-width="2.4" stroke-linejoin="round"/><path class="cuffline" fill="none" stroke-width="1.6" stroke-linecap="round" opacity=".75"/></g><g class="face"><ellipse class="face-shadow" cx="0" cy="4" rx="15" ry="10" fill="#39251e" opacity=".055"/><g class="cheeks"><ellipse cx="-12.5" cy="4" rx="4.2" ry="2.6"/><ellipse cx="12.5" cy="4" rx="4.2" ry="2.6"/></g><g class="eyes"><ellipse class="eyeL" cx="-6.5" cy="-2.5" rx="2.5" ry="3.6"/><ellipse class="eyeR" cx="6.5" cy="-2.5" rx="2.5" ry="3.6"/><path class="eyeLines" stroke-width="2.2" fill="none" stroke-linecap="round"/></g><path class="mouth" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g class="heart-accent" opacity="0"><path d="M0 5 C-13 -3 -10 -12 -4 -11 Q0 -11 0 -7 Q3 -13 8 -10 C16 -5 8 1 0 5Z" fill="#d87a83" stroke="#773c49" stroke-width="1.6" stroke-linejoin="round"/><path d="M-6 -7 Q-4 -10 -2 -7" fill="none" stroke="#ffd5ca" stroke-width="1.6" stroke-linecap="round"/></g></svg>`}function Bt(n,e,t){{let i=String(t);n.getAttribute(e)!==i&&n.setAttribute(e,i)}}function I_(n,e,t){let i=(n.angle||0)*Math.PI/180,s=e[0]-40,r=e[1]-40,o=40+s*Math.cos(i)-r*Math.sin(i),a=40+s*Math.sin(i)+r*Math.cos(i);return[t?80-o:o,a]}function c2(n,e,t,i,s,r,o,a,c,l,u=1,d={angle:0,sx:1,sy:1,pivot:[40,40],heart:0}){let h=L_[e],f=oe=>n.querySelector(oe),g=f(".body"),x=f(".face"),{angle:m,sx:p,sy:b,pivot:[v,y],heart:T}=d,P=`translate(${v} ${y}) rotate(${m}) scale(${p} ${b}) translate(${-v} ${-y})`;Bt(g,"transform",`${P} ${s?"translate(80 0) scale(-1 1) ":""}rotate(${h.angle||0} 40 40)`);for(let[oe,he]of[[".shape",h.body],[".shade",h.shadow],[".crease",h.crease],[".shine",h.highlight],[".cuff",h.cuff]])Bt(f(oe),"d",he);Bt(f(".shape"),"fill",i.skin),Bt(f(".shape"),"stroke",i.outline),Bt(f(".shade"),"fill",i.shadow),Bt(f(".crease"),"stroke",i.outline),Bt(f(".crease"),"opacity",e==="heart"?.93:.52),Bt(f(".crease"),"stroke-width",e==="heart"?2:1.55),Bt(f(".shine"),"stroke",i.shine),Bt(f(".cuff"),"fill",i.cuff),Bt(f(".cuff"),"stroke",i.cuffEdge),Bt(f(".cuffline"),"d",e==="reach"||e==="clasp"?"M7 31 V51":"M32 72 Q44 74 54 71"),Bt(f(".cuffline"),"stroke",i.cuffShine);let[D,I]=I_(h,h.face,s),w=m*Math.PI/180,R=(D-v)*p,A=(I-y)*b,B=v+R*Math.cos(w)-A*Math.sin(w),_=y+R*Math.sin(w)+A*Math.cos(w),E=f(".heart-accent");Bt(E,"opacity",e==="heart"?T:0);let L=s?41:39,N=-5,O=(L-v)*p,H=(N-y)*b;Bt(E,"transform",`translate(${v+O*Math.cos(w)-H*Math.sin(w)} ${y+O*Math.sin(w)+H*Math.cos(w)}) scale(${.64+T*.17})`),Bt(x,"transform",`translate(${B+r} ${_+o}) scale(${u} ${1+(1-u)*.35})`),x.style.display=i.faces?"":"none",Bt(f(".cheeks"),"fill",i.cheek),Bt(f(".cheeks"),"opacity",t==="blush"?.95:.54),Bt(f(".eyes"),"transform",`translate(${a} ${c})`);let j=l||["blush","delight","sleep"].includes(t),$=t==="surprise",ee=t==="focus";for(let oe of[f(".eyeL"),f(".eyeR")])oe.style.display=j?"none":"",Bt(oe,"fill",i.ink),Bt(oe,"rx",$?3.4:i.eyes==="dot"?2.4:2.5),Bt(oe,"ry",$?3.6:i.eyes==="dot"?2.4:ee?2.8:3.6);let Z=f(".eyeLines");Bt(Z,"stroke",i.ink),Bt(Z,"d",j?t==="delight"?"M-10 -1 Q-6.5 -6 -3 -1 M3 -1 Q6.5 -6 10 -1":"M-10 -3 Q-6.5 1 -3 -3 M3 -3 Q6.5 1 10 -3":ee?"M-10 -7 L-4 -5 M4 -5 L10 -7":"");let se=f(".mouth");Bt(se,"stroke",i.ink),Bt(se,"d",$?"M-2 6 C-2 2 3 2 3 6 C3 10 -2 10 -2 6 Z":t==="sleep"?"M-2 6 Q0 3 2 6 Q0 9 -2 6":ee?"M-3 6 Q0 5 3 6":t==="delight"?"M-4 4 H4 Q0 12 -4 4 Z":"M-3 5 Q0 9 3 5"),Bt(se,"fill",t==="delight"||$?i.ink:"none")}var oh=n=>typeof n=="string"&&/^#[0-9a-f]{6}$/i.test(n);function wo(n={}){let e=n.hand||{};return{skin:oh(e.skin)?e.skin:oh(n.color)?n.color:"#efc49e",cuff:oh(e.cuff)?e.cuff:"#853e48",cheek:oh(e.cheek)?e.cheek:"#d77f7d",size:Number.isInteger(e.size)&&e.size>=32&&e.size<=96?e.size:48,float:Number.isInteger(e.float)&&e.float>=0&&e.float<=150?e.float:85,eyes:e.eyes==="dot"?"dot":"oval",faces:e.faces!==!1,auto:e.auto!==!1,motion:e.motion!==!1}}function u2(n){return{...a2(n.skin,n.cuff,n.cheek),faces:n.faces,eyes:n.eyes}}function k_(n,e=!1){return n.innerHTML=l2()+'<span class="hand-name"></span>',{el:n,remote:e,data:null,seen:0,x:0,y:0,lastX:0,lastY:0,fx:0,fy:0,vx:0,vy:0,lastMotion:performance.now(),stretch:0,blinkAt:performance.now()+2200+(e?1e3:0),blinkUntil:0}}var Qn=k_(M("ownCursor")),ot=k_(M("remote"),!0),mn="apart",Gs=0,x_=!0,Ah=0,ms=null,gs=null,ys=!1,D_=0,Am=!1,gm=performance.now(),mh={wave:1250,highfive:1100,poke:600,heart:1150,squeeze:650},Eh=()=>({list:"garden"});function Ec(n){let e=Eh();return n&&e.list===n.list&&e.view===n.view&&e.type===n.type&&e.sort===n.sort}function Cc(n,e){return document.elementFromPoint(n,e)?.closest("input,textarea,select,[contenteditable=true],iframe")}function B_(){return Mo?.active||ys&&Mo||performance.now()<D_?"grab":document.elementFromPoint(Ve.x,Ve.y)?.closest(".poster,.grip")?"open":"point"}function Rr(n=performance.now()){mn="apart",Gs=0,Ah=n+350,ms=null,gs=null}function Ki(){Am&&(Tr?.postMessage({kind:"cursorleave",sender:Vm}),Am=!1)}function Wm(){if(!Ve)return;let n=Qn.el,e=M("modal").open?M("modal"):document.body;n.parentNode!==e&&e.append(n);let t=!Cc(Ve.x,Ve.y);document.documentElement.classList.toggle("custom-pointer",t),t||(n.style.display="none"),(e!==document.body||!t)&&Ki()}function N_(){ys=!1,Ve=null,Qn.el.style.display="none",document.documentElement.classList.remove("custom-pointer"),Ki(),Rr()}M("modal").addEventListener("close",()=>{document.body.append(Qn.el),Wm(),Rr()});var d2=new MutationObserver(()=>{M("modal").open&&(Ki(),Rr(),ot.el.style.display="none"),Wm()});d2.observe(M("modal"),{attributes:!0,attributeFilter:["open"]});var So=n=>Array.isArray(n)&&n.length===3&&n.every(e=>Number.isFinite(e)&&Math.abs(e)<100),Ti=null,xm=null,Wt=null,lh=!1;function F_(n,e){if(Ti)return Ti;if(Re?.preview&&Re.ghost.visible&&!Re.draft)return{world:Re.preview,piece:Re.id,angle:Re.angle,size:Re.size};if(Xe){let a=Xe.obj.position;return{world:(Xe.target||a.clone().sub(Xe.start).add(Xe.bottom)).toArray(),carry:a.toArray(),scale:Xe.obj.scale.x,hung:!!$m.get(Xe.obj)?.hung,plant:Xe.id,index:Xe.i}}if(document.elementFromPoint(n,e)!==Nt)return{};let t=[n,e,Li].join("/");if(xm?.key===t)return xm.data;Er(n,e);let o={world:(In.intersectObjects([vr,zn,...qe?[Mn]:Ws?[Ws]:[]],!0).find(a=>{if(a.object.material.transparent||a.object.name.includes("Glass"))return!1;for(let c=a.object;c;c=c.parent)if(!c.visible)return!1;return!0})?.point||(qe?In.ray.intersectPlane(new Wn(de(0,1,0),-.05),de()):In.ray.intersectBox(_2,de()))||In.ray.at(tn?1.65:He.position.distanceTo(nn.target),de())).toArray()};return xm={key:t,data:o},o}function Em(n){if(!So(n?.world)||!ni(n.world[0]))return null;let e=de(...n.world);Wt&&Wt.id===n.plant&&e.add(Wt.obj.position).sub(Wt.goal),He.updateMatrixWorld();let t=xc(e);return t.z<-1||t.z>1||t.x<0||t.x>innerWidth||t.y<0||t.y>innerHeight?null:[t.x,t.y]}function U_(){return{...F_(Ve.x,Ve.y),...Eh()}}function Pi(n,e,t=!1){if(!lh||!Tr||!Ft||!Yi.visible||Ie.open||!Ti&&!Re&&Cc(n,e)){Ki();return}if(!t&&performance.now()-mm<(Xe||Re?39:55))return;let i=F_(n,e);if(!i.world){Ki();return}mm=performance.now(),Am=!0,Tr.postMessage({kind:"cursor",sender:Vm,name:Yi.name,visible:!0,hand:wo(Yi),...i,...Eh(),pose:Re?"grab":B_(),down:ys||!!Xe||!!Re,active:mm-Qn.lastMotion<7e3})}function To(){if(!Wt)return;let{obj:n,original:e}=Wt;kc(n),Bc(n,Wt.wasHung),n.position.copy(e),n.scale.setScalar(Wt.scale),n.userData.base.visible=!0,Wt=null,Nt.removeAttribute("data-remote-carry"),pt()}function h2(n){let e=n.index,t=Number.isInteger(e)&&Se[e],i=sn.get(e);if(!t||!i||!t.pos||!ni(Hn(t.pos)[0])||t.id!==n.plant||Xe?.i===e||!So(n.carry)){To();return}let s=de(...n.carry);if(!Wt||Wt.id!==t.id||Wt.obj!==i){To();let r=i.position.clone();Wt={obj:i,id:t.id,wasHung:Pr(t.pos[0]),original:r,scale:i.scale.x,goal:s},Za(i,e),i.userData.base.visible=!1,Nt.dataset.remoteCarry=String(e)}else Wt.goal=s;Bc(i,n.hung===!0),Wt.size=Number.isFinite(n.scale)&&n.scale>0&&n.scale<=1?n.scale:Wt.scale}function f2(n,e){if(!Wt)return;if(!ot.data||e-ot.seen>1400){To();return}let{obj:t,goal:i,size:s}=Wt;t.position.distanceToSquared(i)<1e-8&&t.scale.x===s||(t.position.lerp(i,cn.matches?1:1-Math.exp(-n/40)),t.scale.setScalar(s),pt())}function p2(n){if(!n.visible||!Ec(n)||!So(n.world)||!ni(n.world[0])){dc(n.sender);return}["point","open","grab"].includes(n.pose)||(n.pose="point");let e=ot.data;(!e||n.world.some((t,i)=>t!==e.world[i]))&&(ot.lastMotion=performance.now()),e?.sender!==n.sender&&Rr(),ot.data=n,ot.seen=performance.now(),h2(n),z2(n)}function dc(n){n&&ot.data?.sender!==n||(Oa(),To(),ot.data=null,ot.el.style.display="none",Rr())}function O_(n,e){return!n||!e||!Ec(e)||!So(n.world)||!So(e.world)?1/0:de(...n.world).distanceTo(de(...e.world))*450}function _m(n,e){let t=Em(n)?.[0],i=Em(e)?.[0];return t===i?st==="A":t<i}function gh(){return Ve&&ot.data&&Ec(ot.data)&&(!ot.data.card||!!P_(ot.data.card))&&performance.now()-ot.seen<1300&&!M("modal").open&&!Cc(Ve.x,Ve.y)&&Yi.visible&&ot.data.visible&&wo(Yi).auto&&wo(ot.data).auto}function z_(n=72){return gh()&&O_(U_(),ot.data)<=n}function m2(n){if(!Object.hasOwn(mh,n)||!Ve||ys||Mo||M("modal").open||Cc(Ve.x,Ve.y)||!wo(Yi).auto)return;if(n==="squeeze"&&mn!=="hold"){en("Hold hands and press 5 to squeeze.");return}if(["highfive","poke"].includes(n)&&!z_(100)){en("Move near the other hand and press "+(n==="highfive"?"2":"3")+".");return}let e=performance.now();ms={kind:n,start:e,end:e+mh[n]},n!=="squeeze"&&(mn="apart",Gs=0,Ah=ms.end+250),Yi.visible&&Ft&&(Pi(Ve.x,Ve.y,!0),Tr?.postMessage({kind:"gesture",gesture:n,...Eh()}))}function g2(n){if(!Object.hasOwn(mh,n.gesture)||!gh()||!Ec(n)||n.sender!==ot.data.sender||ys||Mo||["highfive","poke"].includes(n.gesture)&&!z_(110)||n.gesture==="squeeze"&&mn!=="hold")return;let e=performance.now();gs={kind:n.gesture,start:e,end:e+mh[n.gesture]},n.gesture!=="squeeze"&&(mn="apart",Gs=0,Ah=gs.end+250)}function __(n,e,t,i,s,r,o,a,c,l,u,d=0,h=null){let f=e.size,g=L_[i],x=f/80,[m,p]=I_(g,g.hot,r),b=e.motion&&!cn.matches,v=b?e.float/100:0,y=n.x-n.lastX,T=n.y-n.lastY;n.lastX=n.x,n.lastY=n.y;let P=ft(-y*.65,-5,5)*v,D=ft(-T*.65,-5,5)*v+Math.sin(l/520+(n.remote?1.7:0))*1.2*v,I=Math.min(u/16.67,2);n.vx=(n.vx+(P-n.fx)*.2*I)*Math.pow(.7,I),n.vy=(n.vy+(D-n.fy)*.2*I)*Math.pow(.7,I),n.fx=ft(n.fx+n.vx*I,-5,5),n.fy=ft(n.fy+n.vy*I,-5,5),b||(n.fx=n.fy=n.vx=n.vy=0),l>n.blinkAt&&(n.blinkUntil=l+110,n.blinkAt=l+2800+(n.remote?900:0)+Math.random()*2200);let w=c?c.x-n.x:0,R=c?c.y-n.y:0,A=c&&Math.hypot(w,R)<125,B=b?ft((A?w:y)*.055,-2.2,2.2):0,_=b?ft((A?R:T)*.055,-1.6,1.6):0;n.el.style.display="block",n.el.style.width=n.el.style.height=f+"px",n.el.style.transform=`translate3d(${o-m*x}px,${a-p*x+(b?d:0)}px,0)`,n.el.dataset.pose=i,n.el.dataset.expression=s;let E=n.el.querySelector(".hand-name");E.textContent!==t&&(E.textContent=t),E.style.left=i==="point"?r?"37%":"63%":["clasp","reach"].includes(i)?r?"75%":"25%":"50%",E.style.top=i==="point"?"92%":"95%",E.style.borderColor=e.cuff;let L=b?ft(Math.hypot(y,T)*.013,0,.22):0;n.stretch=Pn(n.stretch,L,Math.min(1,u/65));let N=h?h.phase:0,O=Math.sin(Math.PI*N),H=h?Math.sin(N*Math.PI*4)*O:0,j=h?.kind==="wave",$=h?.kind==="heart",ee=b&&j?Math.sin(N*Math.PI*6)*29*O:0,Z=b?ft(n.stretch+(h?H*.2:0)+(i==="grab"?-.14:0),-.29,.32):0,se={angle:ee,sx:1-Z*.83,sy:1+Z,pivot:j?[40,70]:[m,p],heart:$?Math.min(1,N*8,(1-N)*8):0};c2(n.el,i,s,u2(e),r,n.fx,n.fy,B,_,b&&l<n.blinkUntil,b?1+Math.abs(n.vy)*.045+Math.abs(H)*.07:1,se)}function H_(n){requestAnimationFrame(H_);let e=!Wt&&!wn&&(!Ve||n-Qn.lastMotion>1250)&&(!ot.data||n-ot.lastMotion>1600)&&!gs&&!ms&&!ys;if(n-gm<(e?98:15))return;let t=Math.min(40,n-gm);gm=n,f2(t,n),ay(t,n);let i=ot.data,s=Em(i),r=!!Ve&&!Cc(Ve.x,Ve.y)&&!document.hidden,o=!!s&&Ec(i)&&n-ot.seen<1300&&!M("modal").open&&!document.hidden&&(!i.card||!!P_(i.card));if(r||(Qn.el.style.display="none",document.documentElement.classList.remove("custom-pointer")),o||(ot.el.style.display="none"),!r&&!o){mn="apart",Gs=0;return}if(r&&(Qn.x=Ve.x,Qn.y=Ve.y),o){let[A,B]=s,_=cn.matches||Wt||ot.el.style.display==="none"||Li!==ot.viewStamp?1:Math.min(1,t/45);ot.viewStamp=Li,ot.x=Pn(ot.x,A,_),ot.y=Pn(ot.y,B,_)}ms&&n>ms.end&&(ms=null),gs&&n>gs.end&&(gs=null);let a=wo(g_()),c=wo(i||{}),l=r&&o?U_():null,u=O_(l,i),d=Math.min(a.size,c.size)/48,h=r&&o&&gh()&&!ys&&!Mo&&!i.down&&i.pose!=="grab"&&n>Ah&&(!ms||ms.kind==="squeeze")&&(!gs||gs.kind==="squeeze");!h||u>78*d?(mn="apart",Gs=0):mn!=="hold"&&(u<=48*d?(Gs||(Gs=n),n-Gs>=400?(mn="hold",x_=_m(l,i)):mn="reach"):(Gs=0,mn=u<=68*d?"reach":"apart"));let f=r?B_():"point",g=i?.pose||"point",x=f==="grab"?"focus":n-Qn.lastMotion>7e3?"sleep":"happy",m=g==="grab"?"focus":i?.active===!1?"sleep":"happy",p=!1,b=!1,v=Qn.x,y=Qn.y,T=ot.x,P=ot.y,D=0,I=0,w=null,R=null;if(h&&(mn==="reach"||mn==="hold")){let A=mn==="hold"?x_:_m(l,i);p=!A,b=A,f=g=mn==="hold"?"clasp":"reach",x=m=mn==="hold"?"blush":"delight";let B=(v+T)/2,_=(y+P)/2,E=mn==="hold"?1:.4;v=Pn(v,B+(A?3:-3)*d,E),y=Pn(y,_,E),T=Pn(T,B+(A?-3:3)*d,E),P=Pn(P,_,E),mn==="hold"&&(D=I=Math.sin(n/350)*.6)}for(let[A,B]of[[ms,!1],[gs,!0]]){if(!A)continue;let _=ft((n-A.start)/(A.end-A.start),0,1),E=Math.sin(_*Math.PI);if(A.kind==="wave"||A.kind==="heart")B?R={kind:A.kind,phase:_}:w={kind:A.kind,phase:_},B?(g=A.kind==="wave"?"open":"heart",m=A.kind==="wave"?"delight":"blush",I=A.kind==="heart"?-3*E:0):(f=A.kind==="wave"?"open":"heart",x=A.kind==="wave"?"delight":"blush",D=A.kind==="heart"?-3*E:0);else if(A.kind==="highfive"&&gh()&&r&&o&&u<115){w=R={kind:A.kind,phase:_},f=g="open",x=m="delight";let L=_m(l,i),N=(v+T)/2,O=(y+P)/2;v=Pn(v,N+(L?-12:12)*d,E),T=Pn(T,N+(L?12:-12)*d,E),y=Pn(y,O-6,E),P=Pn(P,O-6,E),D=I=-5*E}else A.kind==="poke"?B?(w={kind:A.kind,phase:_},x="surprise",D=-7*E):(R={kind:A.kind,phase:_},m="surprise",I=-7*E):A.kind==="squeeze"&&mn==="hold"&&(w=R={kind:A.kind,phase:_},x=m="delight",D=I=Math.sin(_*Math.PI*2)*2)}r&&(document.documentElement.classList.add("custom-pointer"),__(Qn,a,g_().name,f,x,p,v,y,o?ot:null,n,t,D,w)),o&&__(ot,c,i.name,g,m,b,T,P,r?Qn:null,n,t,I,R)}requestAnimationFrame(H_);setInterval(()=>{Ve&&!document.hidden?Pi(Ve.x,Ve.y,!0):Ki()},550);document.addEventListener("pointerdown",n=>{n.pointerType==="touch"||n.button!==0||(ys=!0,D_=performance.now()+160,Rr(),Ve&&Pi(Ve.x,Ve.y,!0))},!0);for(let n of["pointerup","pointercancel"])document.addEventListener(n,()=>{ys=!1,Ve&&Pi(Ve.x,Ve.y,!0)});window.addEventListener("blur",()=>{ys=!1});document.addEventListener("keydown",n=>{if(n.key==="Escape"){Rr();return}if(n.repeat||n.ctrlKey||n.altKey||n.metaKey||n.shiftKey||n.target.closest("input,textarea,select,[contenteditable]:not([contenteditable=false])")||M("modal").open)return;let e={1:"wave",2:"highfive",3:"poke",4:"heart",5:"squeeze"}[n.key];e&&(n.preventDefault(),m2(e))});document.addEventListener("pointermove",n=>{if(st){if(n.pointerType==="touch"){(Xe||Re)&&Pi(n.clientX,n.clientY);return}Ve={x:n.clientX,y:n.clientY},Qn.lastMotion=performance.now(),Wm(),Pi(Ve.x,Ve.y)}});document.documentElement.addEventListener("pointerleave",N_);window.addEventListener("blur",N_);var de=(...n)=>new F(...n),St=new ca,He=new on(35,1,.025,65),Nt=M("view"),x2=new Vd().setRequestHeader(Gm().headers||{}),ah=new Map,vr=new gt,Ri=new gt,Ai=new gt,jn=new Kl({canvas:Nt,alpha:!0,antialias:!1,stencil:!0,powerPreference:"high-performance"}),ti=localStorage.getItem("glassQuality")||"Fine";function G_(){M("quality").textContent="Graphics: "+ti,jn.shadowMap.enabled=ti==="Fine",jn.shadowMap.needsUpdate=!0,Xm()}M("quality").onclick=()=>{ti=ti==="Balanced"?"Fast":ti==="Fast"?"Fine":"Balanced",localStorage.setItem("glassQuality",ti),G_(),Dh()};var nn=new Kd(He,Nt);nn.minDistance=.43;nn.maxDistance=16;nn.maxPolarAngle=Math.PI*.495;nn.zoomSpeed=1.1;var _2=new an(de(0,0,-2.8),de(3.2,2.15,0)),Li=0,ym=!1,Ws,Va=!0,Qt=!1,Un;var y_=0,mc=0;function pt(){ym||(ym=!0,requestAnimationFrame(()=>{ym=!1,jn.render(St,He);let{calls:n,triangles:e}=jn.info.render;Nt.dataset.stats=n+" draws \xB7 "+e+" triangles"}))}nn.addEventListener("change",()=>{Li++,Qt&&Ve&&tg(),pt()});nn.addEventListener("start",()=>{mc++});function Xm(){let n=Nt.clientWidth,e=Nt.clientHeight;Li++,He.aspect=n/e,He.updateProjectionMatrix();let t=ti==="Fine"?42e5:ti==="Fast"?95e4:21e5;jn.setPixelRatio(Math.min(ti==="Fine"?1.5:1,devicePixelRatio,Math.sqrt(t/Math.max(1,n*e)))),jn.setSize(n,e,!1),pt()}new ResizeObserver(Xm).observe(Nt);Xm();var Cm=new ma(16774367,13348012,1.95);St.add(vr,Ri,Ai,Cm);var qn=new ar(16768942,2.15);qn.position.set(3,7,5);St.add(qn);qn.position.set(5,8,2);qn.target.position.set(1.6,0,-1.4);St.add(qn.target);jn.shadowMap.enabled=ti==="Fine";jn.shadowMap.type=Xu;jn.shadowMap.autoUpdate=!1;qn.castShadow=!0;Object.assign(qn.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.2,far:18});qn.shadow.camera.updateProjectionMatrix();qn.shadow.mapSize.set(1024,1024);qn.shadow.normalBias=.012;qn.shadow.bias=-3e-4;var Wa=new or(16757087,3,4);Wa.position.set(1.6,1.99,-1.45);St.add(Wa);function jt(n,e,t,i,s,r=St){let o=new wt(n,e);return o.position.set(t,i,s),r.add(o),o}var Ii=n=>new Ls({color:n,flatShading:!0});function qm(n,e,t,i){let s=jt(new ci(n,n+.04,e,48),Ii(i),1.6,t,-1.15);return s.scale.z=.9,s.receiveShadow=!0,s}qm(3.03,.2,-.19,5649206);qm(3.02,.045,-.079,14061890);var y2=qm(3.02,.09,-.025,14938367);function Ao(n,e,t,i){let s=new li(n,e,t.length);return t.forEach(([r,o,a,c],l)=>s.setMatrixAt(l,new Be().makeScale(c,c,c).setPosition(r,o,a))),i===St&&(s.castShadow=s.receiveShadow=!0),i.add(s),s}var b2=[[-.52,0,-2.51,.87],[.3,0,-3.23,.57],[2.6,0,-3.35,.79],[3.72,0,-2.5,1.1],[4.05,0,-1.75,.62],[-.95,0,-1.12,.56]];for(let n=0;n<3;n++){let e=b2.map(([t,i,s,r])=>[t,r*(.47+n*.34),s,r*(1-n*.14)]);Ao(new Kr(.5,1.02,8),Ii(n===1?2908759:2314315),e,St),Ao(new Kr(.46,.91,8),Ii(14872063),e.map(([t,i,s,r])=>[t,i+.105*r,s,r]),St)}var Ym=new gt;Ai.add(Ym);for(let n of[.01,-2.78]){let e=[],t=n>0?Ym:Ai,i=[];for(let s=0;s<=48;s++){let r=s/48,o=3.2*r,a=2.025-.18*Math.abs(Math.sin(r*Math.PI*3));i.push(de(o,a,n)),s%2&&e.push([o,a-.023,n,.03])}jt(new Rl(new fa(i),48,.007,4),Ii(4337703),0,0,0,t),Ao(new Cn(1,8,5),new Ct({color:16773035}),e,t),Ao(new Cn(1,8,5),new Ct({color:16758347,transparent:!0,opacity:.23,depthWrite:!1,blending:Qr}),e.map(([s,r,o])=>[s,r,o,.064]),t)}function Ka(n){return ah.has(n)||ah.set(n,x2.loadAsync(fh+n+(n==="F_StrawberryKing.glb"?"?v=2":"")).then(e=>e.scene).catch(e=>{throw ah.delete(n),e})),ah.get(n)}function Ar(n){Li++,jn.shadowMap.needsUpdate=!0,Va=n,Ym.visible=n,Ws?.traverse(e=>{e.name.startsWith("Roof")&&(e.visible=n)}),M("roof").textContent=Va?"Lift roof":"Replace roof",pt()}var Rm=new Map;function v2(n){let e=n.geometry,t=e.attributes.position,i=new Map,s=de(),r=de(),o=de();for(let u=0;u<e.index.count;u+=3){let d=[e.index.getX(u),e.index.getX(u+1),e.index.getX(u+2)];s.fromBufferAttribute(t,d[0]),r.fromBufferAttribute(t,d[1]),o.fromBufferAttribute(t,d[2]),s.add(r).add(o).multiplyScalar(.8).floor();let h=s.x+32*s.y+1024*s.z;i.has(h)||i.set(h,[]),i.get(h).push(...d)}let a=[];for(let u of i.values()){let d=new ht;d.attributes=e.attributes,d.setIndex(u),d.boundingBox=new an;for(let h of u)d.boundingBox.expandByPoint(s.fromBufferAttribute(t,h));d.boundingSphere=d.boundingBox.getBoundingSphere(new An),a.push(new wt(d,n.material))}let c=new gi,l=new Be;n.raycast=function(u,d){c.copy(u.ray).applyMatrix4(l.copy(this.matrixWorld).invert());for(let h of a){if(!c.intersectsBox(h.geometry.boundingBox))continue;h.matrixWorld.copy(this.matrixWorld);let f=d.length;h.raycast(u,d);for(let g=f;g<d.length;g++)d[g].object=this}}}function M2(n){let e=n.children.find(c=>c.name.startsWith("Greenhouse_Body")),t=n.children.find(c=>c.name.startsWith("Potting_Table"));if(!e||!t)throw Error("Unexpected greenhouse export");t.removeFromParent(),t.position.set(0,.14457132,0);let i=new gt;i.add(t),Rm.set("GH_Potting",i);let s=e.geometry,r=s.attributes.position,o=[],a=lo.slice(0,5).map(()=>[]);for(let c=0;c<s.index.count;c+=3){let l=[0,1,2].map(d=>s.index.getX(c+d)),u=a.findIndex((d,h)=>{let[,f,g,x,m,p]=lo[h];return l.some(b=>r.getY(b)>.081)&&l.every(b=>r.getY(b)>=.0799&&r.getY(b)<=p+.0801&&Math.abs(r.getX(b)-f)<=x+1e-4&&Math.abs(r.getZ(b)-g)<=m+1e-4)});(u<0?o:a[u]).push(...l)}a.forEach((c,l)=>{let[u,d,h]=lo[l];if(!c.length)throw Error("Missing workbench "+u);let f=new ht;for(let[g,x]of Object.entries(s.attributes)){let m=[];for(let p of c)for(let b=0;b<x.itemSize;b++)m.push(x.getComponent(p,b));f.setAttribute(g,new $e(m,x.itemSize))}f.translate(-d,-.08,-h),Rm.set(u,new wt(f,e.material))}),s.setIndex(o),v2(e)}function jm(n){let e=Rm.get(n);if(!e)throw Error("Greenhouse not ready");return e.clone()}async function V_(){if(Ws)return;let n=await Ka("House151.glb");if(!Ws){Ws=n,n.traverse(e=>{if(!e.isMesh)return;if(e.name.includes("Glass"))e.material=Po.panes,e.renderOrder=5;else{let i=e.material.map;i&&(i.magFilter=$t,i.minFilter=ds),e.castShadow=e.receiveShadow=!0,e.material=new Hi({map:i,side:Pt})}});for(let e of[.78,2.42]){let t=jt(new ln(.025,.024,1.54),Ii(8934199),e,2.47,-1.4,n);t.name="Roof_HangingRail"}M2(n),St.add(n),Ar(Va),pt()}}function Rc(n,e,t=!0,i=He.fov){let s=He.fov,r=++mc,o=nn.target.clone(),a=He.position.clone(),c=n.clone().add(e),l=performance.now();function u(){if(r!==mc)return;let d=cn.matches||!t?1:Math.min(1,(performance.now()-l)/570),h=d*d*(3-2*d);i!==s&&(He.fov=Pn(i,s,h),He.updateProjectionMatrix()),He.position.lerpVectors(a,c,h),nn.target.lerpVectors(o,n,h),nn.update(),pt(),d<1&&requestAnimationFrame(u)}u()}var Ys=!1,tn=!1,Yn=0,Zi=-.21,Ln=1,qi=null,xs=-1,gc=-1,po=null,sn=new Map,Xe=null,Pm=0,xc=n=>{let e=n.clone().project(He);return{x:(e.x+1)*innerWidth/2,y:(1-e.y)*innerHeight/2,z:e.z}},xh=(()=>{let n=document.createElement("canvas");n.width=2048,n.height=512;let e=n.getContext("2d"),t=new Yr(n);t.wrapS=is,t.colorSpace=Jt;let i=new ci(15,15,23.56,64,1,!1),{normal:s,uv:r}=i.attributes;for(let l=0;l<s.count;l++)s.getY(l)!==0&&r.setXY(l,.5,s.getY(l)>0?1:0);let o=jt(i,new Ct({side:Rn,map:t,fog:!1,depthWrite:!1}),1.6,1.48,-1.36);o.renderOrder=-10;let a="";function c(l){let u=[l.season,l.sky,Math.round(l.light*10)].join();if(a===u)return;a=u;let d=di("hills"),h=l.season==="Winter",f=l.light,g=(m,p)=>new _e(m).lerp(new _e(p),f).getStyle(),x=e.createLinearGradient(0,50,0,280);if(x.addColorStop(0,g("#09112e",l.sky==="Clear"?"#4c93ac":"#7e9eae")),x.addColorStop(1,g("#48527b",l.sky==="Rain"?"#abc2c5":"#ffdaa0")),e.fillStyle=x,e.fillRect(0,0,2048,512),l.sky==="Clear"){e.fillStyle="#fff4bf";for(let m=0;m<580;m++){let p=d()*2048,b=d()*230;f<.5&&e.fillRect(p,b,d()*1.5,1)}e.beginPath(),e.arc(1100,194,20,0,Math.PI*2),e.fill()}for(let m=0;m<16;m++){let p=m*128+50,b=194+d()*32,v=92+d()*44;if(e.fillStyle=g("#273256","#93b3bb"),e.beginPath(),e.moveTo(p-v,273),e.lineTo(p,b),e.lineTo(p+v,273),e.fill(),e.fillStyle=g("#38436a","#b0c6c6"),e.beginPath(),e.moveTo(p,b),e.lineTo(p-13,274),e.lineTo(p+v,274),e.fill(),h){let y=13+d()*10,T=v*y/(273-b);e.fillStyle=g("#65779b","#f4eee1"),e.beginPath(),e.moveTo(p,b),e.lineTo(p-T,b+y),e.lineTo(p-6,b+y*.61),e.lineTo(p+3,b+y*.95),e.lineTo(p+T*.48,b+y*.58),e.lineTo(p+T,b+y),e.fill()}}for(let m=0;m<3;m++){let p=254+m*20,b=v=>p+Math.sin(v*Math.PI/128+m*3)*14+Math.cos(v*Math.PI/256+m)*10;e.fillStyle=g(["#313e63","#263358","#142b3e"][m],["#a1b2ad","#77999b","#4d7974"][m]),e.beginPath(),e.moveTo(0,512);for(let v=0;v<=2048;v+=8)e.lineTo(v,b(v));e.lineTo(2048,512),e.fill();for(let v=0;v<2048;v+=4+d()*10){let y=b(v)+6,T=8+d()*(m+1)*12;for(let P=0;P<3;P++){let D=y-T+P*T*.22,I=D+T*.5,w=(.12+P*.036)*T;e.beginPath(),e.moveTo(v,D),e.lineTo(v-w,I),e.lineTo(v+w,I),e.fill(),h&&m===2&&(e.save(),e.fillStyle=g("#567186","#deebe1"),e.beginPath(),e.moveTo(v,D),e.lineTo(v-w*.71,I-T*.14),e.lineTo(v,I-T*.25),e.lineTo(v+w*.66,I-T*.16),e.fill(),e.restore())}}}for(let m=0;m<28;m++){let p=12+d()*2021,b=285+d()*40,v=9+d()*10;e.fillStyle=g("#243150","#99644c"),e.fillRect(p,b,v,9),e.fillStyle=g("#495476",h?"#fff2da":"#82463b"),e.beginPath(),e.moveTo(p-3,b+1),e.lineTo(p+4,b-6),e.lineTo(p+v-2,b-6),e.lineTo(p+v+3,b+1),e.fill(),e.fillStyle=g("#ffd881","#fbc887");for(let y=2;y<v-2;y+=5)e.fillRect(p+y,b+3,2,3)}t.needsUpdate=!0}return{dome:o,update:c}})(),Mn=new gt,Mr=new gt;Mn.add(Mr);var W_=de(30.28,1.55,.34),Eo=W_.clone(),_h=null;function Km(n){return ct[n.key]==="wall"&&n.pos?.[0]>15&&n.angle===Math.PI}function _c(){Mr.visible=qe&&tn;for(let n of zn.children)Km(n.userData.item)&&(n.visible=Mr.visible&&n.userData.item.id!==wn?.id);xh.dome.visible=qe||tn,xh.dome.position.y=qe&&!tn?-3.25:1.48,M("roof").hidden=qe,M("roof").textContent=Va?"Lift roof":"Replace roof",M("roof").disabled=Xt,M("recenter").hidden=Xt;for(let[n,e]of[["inside",!qe],["suite",qe],["eyeView",tn],["home",!tn&&!Ys]])M(n).classList.toggle("active",e),M(n).setAttribute("aria-pressed",String(e))}async function w2(n){let e=await Pc("C_Shopfront_Window");e.traverse(a=>{a.isMesh&&a.name.includes("Glass")&&(a.material=Po.panes)});for(let a of[27,29,31,33]){let c=e.clone();c.rotation.y=Math.PI,c.position.set(a,.05,2),Mr.add(c)}let t=[];function i(a,c,l,u,d,h,f=0){t.push(new Be().makeRotationX(f).scale(de(u,d,h)).setPosition(a,c,l))}let s=Math.atan2(.96,3),r=Math.hypot(.96,3);for(let a=26;a<=34;a++){a%2===0&&i(a,1.46,1.91,.072,2.78,.072);for(let c of[-1,1])i(a,3.34,-1+1.5*c,.064,.086,r,c*s)}for(let a of[-1,1]){i(30,3.34,-1+1.5*a,8.05,.053,.053);let c=jt(new _i(8,r),Po.panes,30,3.36,-1+1.5*a,Mr);c.rotation.x=-Math.PI/2+a*s}i(30,3.82,-1,8.12,.125,.115),i(30,2.86,1.95,8.13,.12,.12);for(let a of[26,34])i(a,3.34,-1,.072,.96,.072);let o=new li(new ln,n,t.length);t.forEach((a,c)=>o.setMatrixAt(c,a)),Mr.add(o)}St.add(Mn);var qe=!1,bm=null,vm=0,bs=n=>n>15;function ni(n){return bs(n)===qe}async function Pc(n){let t=await Ka(n+".glb");return t.userData.prepared||(t.userData.prepared=!0,t.traverse(i=>{if(!i.isMesh)return;if(n.startsWith("F_")){let r=i.material;i.material=new Hi({map:r.map,vertexColors:!!i.geometry.attributes.color,side:Pt,alphaTest:r.alphaTest,color:r.color}),r.map&&(r.map.magFilter=$t,r.map.minFilter=$t,r.map.generateMipmaps=!1,r.map.needsUpdate=!0),i.castShadow=i.receiveShadow=!0;return}if(!i.material.transparent&&!i.material.userData.kit){let r=new Hi({side:Pt,map:i.material.map,alphaTest:i.material.alphaTest,color:15985631});r.userData.kit=!0,i.material=r}let s=i.material.map;s&&(s.magFilter=$t,s.minFilter=ds),i.castShadow=!i.material.transparent,i.receiveShadow=!0})),t.clone()}var S2=Ii(2644560),X_=Ii(13492187);async function T2(){let n=[];for(let o=27;o<34;o+=2){for(let a=-3;a<2;a+=2)n.push(["L_Floor_Parquet_Honey",o,0,a]);n.push(["C_Shopfront_Window",o,.05,-4])}for(let o=-3;o<2;o+=2)for(let a of[-1,1])n.push([o===-1?"L_Wall_Plain_SageWainscot":"L_Wall_Window_SageWainscot",30-4*a,.05,o,a*Math.PI/2]);for(let o of[27.45,29.98,32.53])n.push(["C_Lamp_Pendant_Brass",o,2.11,-2.64]);await Promise.all(n.map(async([o,a,c,l,u=0])=>{let d=await Pc(o);d.position.set(a,c,l),d.rotation.y=u,o==="C_Lamp_Pendant_Brass"&&d.traverse(h=>{h.userData.overhead=!0,h.visible=!Xt}),d.traverse(h=>{h.isMesh&&h.name.includes("Glass")&&(h.material=Po.panes)}),Mn.add(d)}));let e=Ii(8802618),t=[],i=[],s=di("winter trees");for(let o=0;o<16;o++){let a=23.6+o*.84+.47*s(),c=-7.3-2*s(),l=.32+.47*s();for(let u=0;u<3;u++){let d=l*(.88-u*.15);t.push(new Be().makeScale(d,1.72*l,d).setPosition(a,l*(.98+u*.78),c));let h=u===2?.73:.52+.32*s();i.push(new Be().makeScale(h*d,1.68*h*l,h*d).setPosition(a,l*(1.91-.84*h+u*.78),c))}}for(let[o,a]of[[t,S2],[i,X_]]){let c=new Kr(1,1,9);if(o===i){let u=c.attributes.position;for(let d=0;d<u.count;d++)if(u.getY(d)<0){let h=Math.sin(5*Math.atan2(u.getX(d),u.getZ(d)));u.setXYZ(d,u.getX(d)*(1+.095*h),-.5-.1*h,u.getZ(d)*(1+.095*h))}c.computeVertexNormals()}let l=new li(c,a,o.length);o.forEach((u,d)=>l.setMatrixAt(d,u)),Mn.add(l)}let r=new Map;Mn.updateMatrixWorld(!0),Mn.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.material.transparent)return;let a=o.geometry.uuid+o.material.uuid;r.has(a)||r.set(a,[]),r.get(a).push(o)});for(let o of r.values()){if(o.length<2)continue;let a=new li(o[0].geometry,o[0].material,o.length);o.forEach((c,l)=>{a.setMatrixAt(l,c.matrixWorld),c.removeFromParent()}),a.castShadow=a.receiveShadow=!0,Mn.add(a),o[0].userData.overhead&&(a.userData.overhead=!0,a.visible=!Xt)}for(let o of[26,28,30,32,34])(o===26||o===34)&&jt(new ln(.085,.09,6.1),e,o,2.86,-1,Mn),jt(new ln(.07,2.78,.07),e,o,1.46,-3.9,Mn);for(let o of[-3.94,-2.64])jt(new ln(8.13,.12,.12),e,30,2.86,o,Mn);jt(new ln(8.1,.18,6.1),e,30,-.09,-1,Mn),jt(new ln(6.24,.045,.045),e,30,2.58,-2.76,Mn),await w2(e);for(let o of Mn.children)o.position.y>2.5&&(o.userData.overhead=!0,o.visible=!Xt);jn.shadowMap.needsUpdate=!0,pt()}function Ch(n){Qt&&Ro(null,Ei),To(),dc(),qe=n,Mn.visible=n,n&&!bm&&(bm=T2().catch(e=>{console.error(e),en("The sunroom didn\u2019t load. Try refreshing."),bm=null})),He.far=n?27:20,He.updateProjectionMatrix(),nn.maxDistance=n?17:14,xh.dome.position.x=n?30:1.6,Po.room(n),qn.target.position.x=n?30:1.6,Wa.position.x=n?30:1.6,Wa.position.y=n?2.8:1.99,_c(),Li++,Ki(),Rr(),ct[Re?.key]&&pg(),Oe&&(sg(),Bh(),yh())}function Rh(n=!1){if(Xt&&ji(!1),ct[Re?.key]==="wall"&&(n=!1),Ot(),ko(!n),Ch(!0),n){Rc(de(30,.74,-1.15),de(.12,4.7,8.35).multiplyScalar(Math.min(1.65,Math.max(1,1.42/He.aspect))),!1);return}_h?{yaw:Yn,pitch:Zi,zoom:Ln}=_h:(Yn=.83,Zi=-.365,Ln=1),Io()}function Ph(n,e){n===qe&&e===tn&&!Ys||(!e&&ct[Re?.key]==="wall"&&ki(),n?Rh(!e):e?Lc():q_())}M("suite").onclick=()=>Ph(!0,tn||Ys);M("inside").onclick=()=>Ph(!1,tn||Ys);M("eyeView").onclick=()=>Ph(qe,!0);M("home").onclick=()=>Ph(qe,!1);M("recenter").onclick=()=>{let n=!tn&&!Ys;qe?(_h=null,Eo.copy(W_),Rh(n)):n?q_():Lc()};function Io(){Li++;let n=de(Math.sin(Yn),0,-Math.cos(Yn));qe?(_h={yaw:Yn,pitch:Zi,zoom:Ln},He.position.copy(Eo).addScaledVector(n,-.59)):He.position.copy(de(1.6,1.53,-1.36).addScaledVector(n,-.87)),He.lookAt(He.position.clone().add(n).add(de(0,Math.tan(Zi),0))),He.fov=ft(65/Ln,32,88),He.updateProjectionMatrix(),He.updateMatrixWorld(),Qt&&Ve&&tg(),Re&&Ve&&ct[Re.key]&&Cr(Ve.x,Ve.y),Ve&&Ft&&!Xe&&Pi(Ve.x,Ve.y),pt()}function ko(n){if(Ys=!1,Q_(),mc++,tn===n){!n&&He.fov!==35&&(He.fov=35,He.updateProjectionMatrix());return}tn=n,_c(),n?(nn.disconnect(),nn.enabled=!1,Nt.style.touchAction="none"):(nn.connect(Nt),nn.enabled=!0),He.fov=n?65:35,He.updateProjectionMatrix()}function q_(n=!0){ct[Re?.key]==="wall"&&ki(),Xt&&ji(!1),Ot(),ko(!1),Ch(!1),Ar(!0),Rc(de(1.6,.77,-1.12),de(3.15,3.15,7.68).multiplyScalar(Math.max(1,1.32/He.aspect)),!1)}function Lc(){Xt&&ji(!1),Ot(),ko(!0),Ch(!1),Ar(!0),Yn=0,Zi=-.21,Ln=1,Io()}function Y_(n){if(!Se[n]?.pos)return;let[e,t,i]=Hn(Se[n].pos),s=ni(e),r=He.fov;tn&&s&&nn.target.copy(He.position).addScaledVector(He.getWorldDirection(de()),1),Ot(),ko(!1),ni(e)||Ch(bs(e)),Ys=!0,_c(),qe||Ar(!1);let o=e>(qe?30:1.6)?-1:1,a=t<.2?de(o*.82,1.08,0):i<-2?de(0,.27,.96):de(o*.94,.29,-.04),c=sn.get(n)?.userData.bounds,l=de(e,t+(t<.2?.32:.16),i);if(c&&s){let u=c.getSize(de());c.getCenter(l);let d=Math.max(u.x,u.z),h=Math.max(u.y+.24*d,d/He.aspect),f=ft(h/(1.56*Math.tan(Math.PI*He.fov/360))+.24*d,.72,2.1),g=qe?f:Math.min(1.12,f);He.fov=ft(2*Math.atan(Math.tan(Math.PI*35/360)*f/g)*180/Math.PI,35,70),He.updateProjectionMatrix(),a.setLength(g)}else a.multiplyScalar(Math.min(1.18,Math.max(1,.86/He.aspect)));Rc(l,a,s,r)}var In=new Fl,b_=new pe;function Er(n,e){let t=Nt.getBoundingClientRect();b_.set((n-t.left)/t.width*2-1,1-(e-t.top)/t.height*2),In.setFromCamera(b_,He)}function j_(n,e){return Er(n,e),In.intersectObjects([...vr.children,...zn.children],!0).find(t=>t.object.userData.slot!=null||t.object.userData.item)?.object.userData.slot}var ch=new Ct({color:16767858,transparent:!0,opacity:.62,side:Pt,depthWrite:!1}),K_=[],Z_=[],Pr=n=>n===8||n===9||n===21,Lm=(n,e)=>n===21?[n,e,.5]:[n,.5,e],Lh=de(0,1,0);function Im(n,e,t,i,s){let r=jt(e,t,0,0,0,n);return r.position.lerpVectors(i,s,.5),r.scale.y=i.distanceTo(s),r.quaternion.setFromUnitVectors(Lh,s.clone().sub(i).normalize()),r}function Hn(n){return typeof n[0]=="string"?Ra(n,Oe.objects):Ra(n)}function Zm(n,e,t){return $p(n,e,t,Oe.objects)}tc.forEach(([n,e,t,i,s],r)=>{if(r>=10&&r<=20||r>=22&&r<=25||Ql(r))return;if(Pr(r)){let d=de(...Hn(Lm(r,0))),h=de(...Hn(Lm(r,1)));Z_.push({i:r,a:d,end:h}),Im(Ri,new ci(.016,.016,1,8),ch,d,h);for(let f of[d,h])jt(new Cn(.032,10,6),ch,f.x,f.y,f.z,Ri);return}let[o,a,c,l]=[n-.105,e+.105,-i-.105,-t+.105],u=jt(new _i(a-o,l-c),ch,(o+a)/2,s+.002,(c+l)/2,Ri);u.rotation.x=-Math.PI/2,u.userData.area=r,K_.push(u)});var mr=jt(new Zr(.115,.142,32),new Ct({color:16777215,side:Pt}),0,0,0,Ri);mr.rotation.x=-Math.PI/2;Ri.visible=!1;function Ic(n,e){Er(n,e);let t=15,i=null;for(let{i:f,a:g,end:x}of Z_){if(!ni(g.x)||Lo||Sr==="floor")continue;let m=de();In.ray.distanceSqToSegment(g,x,de(),m);let p=xc(m),b=Math.hypot(p.x-n,p.y-e);p.z>=-1&&p.z<=1&&b<t&&(t=b,i=Lm(f,ft(g.distanceTo(m)/g.distanceTo(x),0,1)))}if(i)return i;let s=by(K_)[0];if(!s)return null;let r=s.object.userData.table;if(r){let[f,g]=Jl(r,s.point.toArray()),[,x,m,,p]=bt(r.key),b=Math.max(1,p?Math.hypot(f/x,g/m)/.82:Math.max(Math.abs(f/x),Math.abs(g/m))/.88);return[r.id,f/b,g/b]}let o=s.object.userData.area,{x:a,z:c}=yy()||s.point,[l,u,d,h]=tc[o];return[o,ft((a-l)/(u-l),0,1),ft((-c-d)/(h-d),0,1)]}function Co(n){if(n===gc)return;gc=n,po&&(St.remove(po),po.traverse(t=>{t.isMesh&&t.material.dispose()}),po=null),M("hoverTag").hidden=!0,Nt.dataset.hover=n,pt();let e=sn.get(n);!e||!Se[n]||(po=new gt,e.updateWorldMatrix(!0,!0),e.traverse(t=>{if(!(!t.isMesh||t.parent?.name==="Moisture"))for(let i=-1;i<8;i++){let s=i===-1,r=i*Math.PI/4,o=new Ct({map:t.material.map,alphaTest:.28,side:Pt,depthWrite:!1,depthTest:!1,colorWrite:!s,stencilWrite:!0,stencilRef:1,stencilFunc:s?pl:qf,stencilZPass:s?Xf:Cs});o.onBeforeCompile=c=>{c.uniforms.shift={value:new pe(s?0:6*Math.cos(r)/innerWidth,s?0:6*Math.sin(r)/innerHeight)},c.vertexShader=`uniform vec2 shift;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
gl_Position.xy+=shift*gl_Position.w;`),c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=vec3(1.,.8,.24);
#include <opaque_fragment>`)};let a=new wt(t.geometry,o);a.matrixAutoUpdate=!1,a.matrix.copy(t.matrixWorld),a.renderOrder=s?50:51,po.add(a)}}),St.add(po))}function km(n){let e=sn.get(n);if(!e)return null;let t=e.userData.bounds;return xc(t.getCenter(de()))}function A2(){let n=M("plantCard"),e=km(xs);if(!e||n.hidden)return;let t=n.offsetWidth,i=n.offsetHeight;n.style.left=ft(e.x+(e.x+t+66<innerWidth?58:-t-58),9,innerWidth-t-9)+"px",n.style.top=ft(e.y-i*.48,9,innerHeight-i-14)+"px"}function Ot(){xs=-1,M("plantCard").cancelTurn?.(),M("plantCard").cancelTurn=null,M("plantCard").hidden=!0,Co(-1),M("settings").hidden=!0}function E2(n,e){if(Ie.open||qi||Xe||Qt||Re||xs>=0||!Ft)return;let t=dy(n,e);M("hoverTag").hidden=!0;let i=t||Xt?-1:j_(n,e)??-1;i!=null&&i>=0&&i!==gc&&!wr.has(sn.get(i))&&Za(sn.get(i),i,!1,!0),Co(i);let s=M("hoverTag");(t||i>=0&&Se[i])&&(s.textContent=t?t.key==="paper"?"Note from "+Kt[t.writer]:bn[t.key][0]:Se[i].name||it[Se[i].type][0],s.hidden=!1,s.style.left=ft(n+23,6,innerWidth-s.offsetWidth-6)+"px",s.style.top=Math.max(8,e-44)+"px")}function $i(n){clearTimeout(pc),M("toast").textContent="",Ot(),Qt=Ri.visible=n,Sr="auto",Ja(),ty(),M("tip").dataset.state="",n&&I2().catch(()=>en("Preview unavailable")),M("shopLabel").textContent=n?"Cancel":"Nursery",M("tip").hidden=!n,M("tip").textContent=n?"Choose a spot":"",n||(ei=null,Ci=null),pt()}var wr=new Map;function kc(n){let e=wr.get(n);if(e&&(e.dispose(),wr.delete(n),sn.get(gc)===n)){let t=gc;Co(-1),Co(t)}}function Za(n,e,t=!1,i=!1){if(!n||cn.matches)return;let s=wr.get(n);if(!s){let a=["Cactus","Crassula","Aloe"].includes(uo[Se[e]?.type]);s=s_(n,a),wr.set(n,s)}s.kick(i?.19:t?1.6:.65,i?-.24:t?-2.1:1.2,i?.08:.45);let r=performance.now();function o(a){if(wr.get(n)!==s)return;let c=ft((a-r)/1e3,0,.1);r=a,!cn.matches&&!document.hidden&&n.parent&&(s.step(c)||Xe?.obj===n||Wt?.obj===n)?requestAnimationFrame(o):kc(n),pt()}s.running||(s.running=!0,requestAnimationFrame(o))}function Dm(n,e){let t=sn.get(n);if(!t||Ie.open)return;Za(t,n,!0);let i=document.createElement("span");i.className="plantResult",i.textContent=e,document.body.append(i);let s=t.userData.bounds.getCenter(de()),r=performance.now();function o(a){let c=(a-r)/1150;if(c>=1||sn.get(n)!==t||Ie.open||Xe?.obj===t){i.remove();return}let l=xc(s);i.hidden=l.z>1||l.z<-1||l.x<0||l.x>innerWidth||l.y<0||l.y>innerHeight;let u=l.x>innerWidth*.65?-1:1,d=Math.abs(xc(s.clone().addScaledVector(de(1,0,0).applyQuaternion(He.quaternion),t.userData.fit.dim.x*t.scale.x*.5)).x-l.x);i.style.left=ft(l.x+u*(d+i.offsetWidth*.5+12),75,innerWidth-75)+"px",i.style.top=Math.max(16,l.y-14-(cn.matches?0:16*c))+"px",i.style.opacity=ft((1-c)*4,0,1),requestAnimationFrame(o)}requestAnimationFrame(o)}function C2(n,e,t){let i=M("tip");if(i.dataset.state=n?e?"ready":"blocked":"",!n){i.textContent="Choose a spot";return}if(!e){i.textContent="Too close to another plant";return}let[s]=n,r=Xe?"Release to ":"Click to ",o=t?.scale.x,a=t?.userData.fit.normal;i.textContent=o<a-.005?"Fits at "+Math.round(100*o/a)+"%":Pr(s)?r+"hang":""}function R2(n,e){if(Wt?.id===Se[n]?.id){en(Kt[Vs()]+" is moving this plant.");return}let t=sn.get(n);if(!t)return;let i=t.userData.bounds;Xe={active:!0,i:n,sourceArea:Se[n].pos[0],id:Se[n].id,obj:t,start:t.position.clone(),bottom:de(...Hn(Se[n].pos)),scale:t.scale.x,length:He.position.distanceTo(i.getCenter(de()))},clearTimeout(pc),M("toast").textContent="",Za(t,n),Xe.saved=[],t.traverse(s=>{s.isMesh&&(Xe.saved.push([s,s.material]),s.material=s.material.clone(),s.material.depthTest=!1,s.material.depthWrite=!1,s.material.transparent=!0,s.material.opacity=.94,s.renderOrder=80)}),Mo=Xe,Ri.visible=!0,Sr="auto",Ja(),t.userData.base.visible=!1,M("tip").textContent="Choose a spot",M("tip").hidden=!1,Jm(e.clientX,e.clientY),Pi(e.clientX,e.clientY,!0)}function Ih(n,e){let t=M("bag").getBoundingClientRect();return n>=t.left-10&&n<=t.right+10&&e>=t.top-12&&e<=t.bottom+10}function Jm(n,e){let t=Ih(n,e),i=Ic(n,e),s=Ro(t?null:i,Xe.obj);if(M("bag").classList.toggle("hot",t),Xe.target=s?de(...Hn(i)):null,!s){Bc(Xe.obj,!1),t&&Er(n,M("belt").getBoundingClientRect().top-32);let r=In.ray.at(Xe.length,de()).add(de(0,t?0:-.07,0));Xe.obj.scale.setScalar(Xe.scale),Xe.obj.position.copy(Xe.start).add(r).sub(Xe.bottom)}t&&(M("tip").textContent="Release to store",M("tip").dataset.state="ready"),pt()}function J_(n,e,t=!1){if(!Xe)return;let{i,id:s,obj:r,start:o}=Xe,a=Ic(n,e),c=Ih(n,e);for(let[l,u]of Xe.saved)l.material.dispose(),l.material=u,l.renderOrder=0;kc(r),Bc(r,Pr(Xe.sourceArea)),r.position.copy(o),r.scale.setScalar(Xe.scale),r.userData.base.visible=!0,ty(),t||(c?xt("store",{i,id:s}):a&&Zm(a,Se,i)&&xt("move",{i,id:s,pos:a})),Xe=Mo=null,Li++,Ve?Pi(Ve.x,Ve.y,!0):Ki(),M("bag").classList.remove("hot"),mr.visible=Ri.visible=!1,Ja(),M("tip").hidden=!0,pt()}function Dc(){Ti&&M("plantCard").cancelTurn?.(),Sn=null,Re?.held&&ki(),Xe&&J_(0,0,!0),qi=Un=null,nn.enabled=!tn&&!Xt}M("options").onclick=()=>{M("settings").hidden=!M("settings").hidden};M("roof").onclick=()=>Ar(!Va);M("lights").onclick=()=>{Ai.visible=!Ai.visible,Wa.visible=Ai.visible,Dh(),M("lights").textContent=Ai.visible?"Lights off":"Lights on",pt()};M("help").onclick=()=>kn("help","Controls",`
	<dl class="keys">
		<dt>Look around</dt><dd>Drag to turn. Scroll to zoom. In the sunroom, right-drag to move around. Select Overview to see the whole room.</dd>
		<dt>Hanging decorations</dt><dd>Hang clocks and wreaths on walls or glass in either room. Right-drag to turn or press Q / E. Mobiles and chimes use the gold rails.</dd>
		<dt>Change rooms</dt><dd>Pick Glasshouse or Sunroom to change rooms and keep the same view.</dd>
		<dt>Plants</dt><dd>Click a plant and drag the Turn handle to rotate it. Drag a plant to Inventory to move it between rooms.</dd>
		<dt>Furniture</dt><dd>Open Arrange and choose Tables to move a table or bench. Choose Decor to lock it again. Storing a table packs everything on it.</dd>
		<dt>Placement</dt><dd>Drag Turn for free rotation. <kbd>R</kbd> turns decor one step. Use + and \u2212 to resize it. <kbd>F</kbd> switches surfaces. Hold <kbd>Shift</kbd> to reach the floor under a table. <kbd>Esc</kbd> cancels.</dd>
		<dt>Undo moves</dt><dd>Use Undo and Redo in Arrange, or Ctrl+Z and Ctrl+Shift+Z. On Mac, use Command. You can undo your own moves.</dd>
		<dt>Favourites</dt><dd>Star a plant to protect it from sale. You can each remove your own star.</dd>
		<dt>Hands</dt><dd>Bring your hands together to hold hands.<br>1 Wave, 2 High five, 3 Poke, 4 Heart, 5 Squeeze</dd>
	</dl>`);addEventListener("keydown",n=>{n.key==="Escape"&&!Ie.open&&(Xt&&!Re&&!Qt&&!Xe?ji(!1):(Dc(),$i(!1)))});addEventListener("blur",Dc);Nt.addEventListener("contextmenu",n=>{tn&&n.preventDefault()});var yc=0,Ba,Bm;function $_(){let n=performance.now();Ln+=(1-Math.exp(-(n-Bm)/47))*(Ba-Ln),Bm=n,(Math.abs(Ba-Ln)<.002||cn.matches)&&(Ln=Ba),Io(),yc=Ln===Ba?0:requestAnimationFrame($_)}function Q_(){cancelAnimationFrame(yc),yc=0}Nt.addEventListener("wheel",n=>{if(Ot(),!tn)return;n.preventDefault();let e=n.deltaY*(n.deltaMode===1?16:n.deltaMode===2?Nt.clientHeight:1);Ba=ft((yc?Ba:Ln)*Math.exp(-e*.001),.74,2),yc||(Bm=performance.now()-12,$_())},{passive:!1});Nt.addEventListener("pointerdown",n=>{if(!n.isPrimary||!Ft)return;if(Lo=n.shiftKey,n.button===0&&!Qt){let t=Re||dy(n.clientX,n.clientY);if(t){Ot(),Sn={item:t,x:n.clientX,y:n.clientY,id:n.pointerId},Nt.setPointerCapture(n.pointerId),n.stopImmediatePropagation();return}}mc++,Ot();let e=Qt||Xt||n.button!==0?null:j_(n.clientX,n.clientY);Un={x:n.clientX,y:n.clientY,i:e,id:n.pointerId},(e!=null||tn)&&(n.stopImmediatePropagation(),Nt.setPointerCapture(n.pointerId),e==null&&(Q_(),qi={yaw:Yn,pitch:Zi,pan:qe&&n.button===2&&!Re?Eo.clone():null}))},!0);Nt.addEventListener("pointermove",n=>{if(!Ft)return;let e=n.clientX,t=n.clientY;if(Sn&&Sn.id===n.pointerId&&!Re&&Math.hypot(e-Sn.x,t-Sn.y)>(bt(Sn.item.key)?10:5)&&Fc(Sn.item,!0),Re&&!(qi&&ct[Re.key])){M("hoverTag").hidden=!0,Cr(e,t);return}if(Un&&n.pointerId===Un.id){let i=e-Un.x,s=t-Un.y;if(Math.hypot(i,s)>5&&(Un.moved=!0),Un.i!=null&&Un.moved){Xe?Jm(e,t):R2(Un.i,n);return}if(qi&&Un.moved){if(Qt&&Ro(null,Ei),qi.pan){let r=Math.cos(Yn),o=Math.sin(Yn),a=3.6/(Nt.clientHeight*Ln);Eo.x=ft(qi.pan.x+a*(-i*r+s*o),27.6,32.4),Eo.z=ft(qi.pan.z+a*(-i*o-s*r),-2.36,.36)}else Yn=qi.yaw-i*.004/Ln,Zi=ft(qi.pitch+s*.003/Ln,-1.14,.84);Io(),Re&&Cr(e,t);return}}Qt?(Ro(Ic(e,t),Ei),pt()):!Un&&n.pointerType!=="touch"&&(cancelAnimationFrame(Pm),Pm=requestAnimationFrame(()=>E2(e,t)))});Nt.addEventListener("pointerleave",()=>{Qt&&(Ro(null,Ei),pt()),cancelAnimationFrame(Pm),xs<0&&Co(-1)});Nt.addEventListener("pointercancel",Dc);Nt.addEventListener("pointerup",n=>{if(Sn&&Sn.id===n.pointerId){let t=Sn.item;Sn=null,Re?(Cr(n.clientX,n.clientY),ki(!0,Ih(n.clientX,n.clientY))):sT(t,n.clientX,n.clientY);return}if(!Un||n.pointerId!==Un.id)return;let e=Un;if(Un=qi=null,Xe){J_(n.clientX,n.clientY);return}if(!(e.moved||n.button!==0))if(Qt){let t=Ic(n.clientX,n.clientY);if(!t||!Zm(t,Se,ei?.i))return en("Can\u2019t place here.");ei?xt("move",{...ei,pos:t}):Ci&&xt(Ci.op,{...Ci,pos:t,color:"Terracotta"}),$i(!1)}else e.i!=null&&Ac(e.i)});addEventListener("resize",()=>{Ot()});var P2=new jr(1,20),L2=new Ct({color:4138009,transparent:!0,opacity:.24,depthWrite:!1}),v_=new ci(.004,.004,1,5),M_=Ii(12023622);function w_(n,e){let t=new an().setFromObject(n),i=t.getSize(de()),s=t.getCenter(de()),r;n.traverse(c=>{c.isMesh&&c.name.includes("_Pot")&&(c.geometry.boundingBox||c.geometry.computeBoundingBox(),r=c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld))});let o=r||t,a=o.getCenter(de());a.y=o.min.y,n.userData.fit={dim:i,center:s,min:t.min.y,pivot:a,height:o.max.y-a.y,radius:(o.max.x-o.min.x)*.45,s:e,above:t.max.y-a.y}}var $m=new WeakMap,S_=new WeakMap;function Qm(n,e){w_(n,e);let t=n.userData.fit;if(t.min>=t.pivot.y-.003)return;let i=[];n.traverse(s=>{if(!s.isMesh||!s.name.endsWith("_Plant"))return;let r=s.geometry,o=(s.matrixWorld.elements[13]-t.pivot.y)/s.matrixWorld.elements[5];if(o<=0)return;let a=S_.get(r);if(!a){a=r.clone();let c=a.attributes.position;for(let l=0;l<c.count;l++){let u=c.getX(l),d=c.getY(l),h=c.getZ(l);if(d>=-o*.2)continue;let f=-d-o*.2,g=Math.hypot(u,h),x=Math.atan2(h,u)+Math.min(f/o,4)*.23,m=g+o*.56*Math.log1p(f/o),p=o*(.2+.66*Math.tanh(f/o));c.setXYZ(l,Math.cos(x)*m,-p,Math.sin(x)*m)}a.computeVertexNormals(),a.computeBoundingBox(),a.computeBoundingSphere(),S_.set(r,a)}i.push({n:s,flat:a,original:r}),s.geometry=a}),i.length&&(w_(n,e),$m.set(n,{full:t,compact:n.userData.fit,nodes:i,hung:!1}))}function Bc(n,e){let t=$m.get(n);if(!t||t.hung===e)return;let i=wr.has(n);i&&kc(n);for(let{n:s,flat:r,original:o}of t.nodes)s.geometry=e?o:r;t.hung=e,n.userData.fit=e?t.full:t.compact,i&&Za(n,Xe?.obj===n?Xe.i:Se.findIndex(s=>s?.id===Wt?.id))}function ey(n,e,t){let[i,s,r]=Hn(e),o=Pr(e[0]);Bc(n,o);let{dim:a,center:c,min:l,pivot:u,height:d,radius:h,s:f,above:g}=n.userData.fit,x=Kx(f,Math.max(a.x,a.z),o?g:a.y,s,qe,o);n.userData.fit.normal=x;let m=co(Oe.objects,e[0]),p=!qe&&Math.abs(s-.74)<.01?r<-2?1:i<.65?4:i>2.55?5:-1:-1,b=m?.key==="GH_Lower"?Math.min(x,.425*m.size/a.y,.39*m.size/Math.max(a.x,a.z)):i_(n,p,i,r,x);if(n.scale.setScalar(b),n.position.set(i,s,r).addScaledVector(u.clone().applyAxisAngle(Lh,n.rotation.y),-b),o){let v=de(i,qe?2.58:2.47,r),y=s+d*b,T=de(i,y+(v.y-y)*.57,r);for(let P=0;P<3;P++){let D=P*Math.PI*2/3;Im(t,v_,M_,de(i+h*b*Math.cos(D),y-.008,r+h*b*Math.sin(D)),T)}Im(t,v_,M_,T,v)}return a.x*b}var bc=new gt;Ri.add(bc);var Ei=null,eg=null,Nm=0;function ty(){Nm++,bc.clear(),eg=null,mr.visible=!1,Ei&&(Ei.removeFromParent(),Ei.traverse(n=>{n.isMesh&&n.material.dispose()}),Ei=null)}async function I2(){let n=Nm,e=ei?Se[ei.i]:{...Ci.op==="buy"?lm(Oe.day,Oe.shopRoll).find(r=>r.key===Ci.key):Se[Ci.i],type:Ci.type,color:"Terracotta"},t=ei?Fn(e,On()):0,i=await Ka(Yd(e,t));if(n!==Nm)return;let s=i.clone();ih(s,gg(e),t)||ig(s,e,t),Qm(s,t),s.traverse(r=>{r.isMesh&&(r.material=r.material.clone(),r.material.transparent=!0,r.material.opacity=.78,r.material.depthWrite=!1)}),s.rotation.y=ei&&e.angle||0,Ei=s,Ri.add(s),Ro(eg,s),pt()}function tg(){He.updateMatrixWorld(),Ro(document.elementFromPoint(Ve.x,Ve.y)===Nt?Ic(Ve.x,Ve.y):null,Ei)}function Ro(n,e){eg=n,bc.clear();let t=!!n&&Zm(n,Se,Xe?.i??ei?.i);return mr.visible=!!n,e===Ei&&e&&(e.visible=t),n&&(mr.position.set(...Hn(n)),Pr(n[0])||(mr.position.y+=.016),mr.material.color.set(t?8454033:16729139),t&&e&&ey(e,n,bc)),C2(n,t,e),t}async function yh(n){if(!Ft)return;let e=++y_,t=Date.now()+pr;M("count").title=Se.filter(Boolean).length+" plants";try{await V_();let i=new gt,s=new Map,r=[];if(await Promise.all(Se.map(async(a,c)=>{if(!a?.pos||!ni(Hn(a.pos)[0]))return;let l=Fn(a,t),u=gg(a),[d,h,f]=Hn(a.pos),g=[a.id,a.type,a.color,a.angle||0,a.seed,a.gene,a.petals,l,!!u.resting,...a.pos,d,h,f,co(Oe.objects,a.pos[0])?.size].join("|"),x=sn.get(c);if(x?.userData.drawKey===g){r.push(x),s.set(c,x);return}let m=(await Ka(Yd(a,l))).clone();m.userData.drawKey=g,ih(m,u,l)||ig(m,a,l),Qm(m,l),m.rotation.y=a.angle||0;let p=ey(m,a.pos,m.userData.base=new gt);if(m.traverse(b=>{b.isMesh&&(b.userData.slot=c,b.castShadow=!0)}),i.add(m),s.set(c,m),m.userData.bounds=new an().setFromObject(m),!Pr(a.pos[0])&&!m.userData.base.children.length){let b=jt(P2,L2,d,h+.003,f,i);m.userData.base=b,b.scale.setScalar(Math.min(.14,p*.42)),b.rotation.x=-Math.PI/2}else i.add(m.userData.base);ug(m,a,t),m.userData.rest=m.position.clone(),m.userData.baseRest=m.userData.base.position.clone()})),e!==y_)return;if(r.length===s.size&&s.size===sn.size&&vr.children.length){n&&Dm(...n),xs>=0&&!Ie.open&&Ac(xs);return}Xe&&Dc();for(let a of r)i.add(a,a.userData.base);To(),Li++;let o=xs;Ot();for(let a of wr.keys())kc(a);sn=s,vr.clear(),vr.add(i),D2(),jn.shadowMap.needsUpdate=!0,pt(),o>=0&&sn.has(o)&&!Ie.open&&Ac(o),n&&Dm(...n)}catch(i){console.error(i),en("Part of the garden didn\u2019t load. Try refreshing.")}}var Mm=Date.now();function ny(){if(!Ft||document.hidden)return;sg();let n=Date.now();Se.some(e=>e&&(Fn(e,n+pr)!==Fn(e,Mm+pr)||e.born+192*fn>Mm+pr&&e.born+192*fn<=n+pr))&&(yh(),gn("flowers")&&Mc(),gn("breed")&&Bo(Se.findIndex(e=>e?.id===Ga),!0));for(let[e,t]of sn)Se[e]&&ug(t,Se[e],n+pr);pt(),Mm=n}setInterval(ny,6e4);document.addEventListener("visibilitychange",ny);async function k2(n){let e=Se[n];if(cn.matches||!e?.pos)return;let t=Hn(e.pos),i=(await Ka("WateringCan_Cream.glb")).clone(),s=new gt;St.add(s),s.position.set(...t);let r=.78,o=de(.275,.214,0).multiplyScalar(r);i.scale.setScalar(r),s.add(i);let a=Ao(new Cn(.009,6,4),new Ct({color:7920639}),Array.from({length:16},()=>[0,0,0,1]),s);a.frustumCulled=!1;let c=performance.now(),l=Math.min(.3,(sn.get(n)?.userData.bounds?.max.y-t[1]||.25)*.44),u=Math.max(.36,l+.23);function d(){let h=Math.min(1,(performance.now()-c)/2e3),f=Math.min(1,h*4,(1-h)*4);s.rotation.y=Math.atan2(He.position.x-t[0],He.position.z-t[2]),i.rotation.set(0,Math.PI,-.14-f*1.06,"YXZ");let g=de(.012+.15*(1-f),u+.07*(1-f),.055);i.position.copy(g).sub(o.clone().applyQuaternion(i.quaternion));for(let x=0;x<16;x++){let m=(h*3+x/16)%1,p=h-m/3,b=x*2.4,v=.008+.017*m,y=new Be().makeScale(1,1.25+m,1);(p<.19||p>.66)&&y.makeScale(0,0,0),y.setPosition(.012-.054*m+Math.cos(b)*v,u-(u-l)*m*m,.055*(1-m)+Math.sin(b)*v),a.setMatrixAt(x,y)}a.instanceMatrix.needsUpdate=!0,h>.32&&!s.userData.splashed&&(s.userData.splashed=!0,Se[n]?.id===e.id&&Dm(n,"Watered (+6h)")),h<1?requestAnimationFrame(d):(St.remove(s),a.geometry.dispose(),a.material.dispose(),a.dispose()),pt()}d()}function ng(n,e){br?.disconnect(),br=null,Re&&ki(),Ot(),Ie.removeAttribute("aria-labelledby"),Ie.innerHTML="<form>"+n+"</form>",Ie.querySelector("form").onsubmit=t=>{t.preventDefault(),e?.()},Ie.open||Ie.showModal(),M("cancel")&&(M("cancel").onclick=()=>Ie.close())}var iy='<button type="button" id="cancel">Close</button>';function gr(n,e,t=i=>i){return n.map(i=>"<option "+(i===e?"selected":"")+' value="'+i+'">'+t(i)+"</option>").join("")}var Ua=new Map;function D2(){if(Ua.size<96)return;let n=new Set;vr.traverse(e=>{e.isMesh&&n.add(e.material)});for(let[e,t]of Ua)n.has(t)||(t.map.dispose(),t.dispose(),Ua.delete(e))}function ig(n,e,t){let i=t===3&&e.petals!=null&&wi[e.type];!e.gene&&!i||n.traverse(s=>{if(!s.isMesh||!s.material.map||!/_Plant|_Body/.test(s.name))return;let r=[s.material.uuid,e.gene,e.seed,e.petals].join("-");if(!Ua.has(r)){let o=s.material.map.image,a=document.createElement("canvas");a.width=o.width,a.height=o.height;let c=a.getContext("2d");c.drawImage(o,0,0);let l=c.getImageData(0,0,a.width,a.height),u=l.data,d=[[0,0,0],[130,226,191],[249,206,78],[255,249,214],[255,174,193],[255,239,180],[200,224,210],[185,228,99]][e.gene];for(let f=0;f<u.length;f+=4){let[g,x,m]=[u[f],u[f+1],u[f+2]];if(!u[f+3])continue;let p=(f/4%a.width+.5)*64/a.width;if(i&&p>=i.start&&p<i.end){let T=Math.max(g,x,m)/255;for(let P=0;P<3;P++)u[f+P]=(e.petals>>16-8*P&255)*T;continue}if(!e.gene||x<=g*.98||x<m*.93)continue;let b=f/4%a.width,v=Math.floor(f/4/a.width),y=Math.sin(b*.42+v*.17+e.seed)+Math.cos(v*.51+e.seed*.1)+.56*Math.sin(b*1.5-v*.7);if(e.gene===5){if(b>1&&b<a.width-2&&v>1&&v<a.height-2&&[f-8,f+8,f-a.width*8,f+a.width*8].every(T=>u[T+1]>u[T]&&u[T+3]))continue}else if(e.gene===6?Math.cos(b*.57+v*.13+e.seed)<.47:e.gene!==1&&y<(e.gene===2?1.25:.48))continue;for(let T=0;T<3;T++)u[f+T]=u[f+T]*.18+d[T]*Math.min(.85,.28+x/255)}c.putImageData(l,0,0);let h=s.material.clone();h.map=s.material.map.clone(),h.map.source=new tr(a),h.map.needsUpdate=!0,Ua.set(r,h)}s.material=Ua.get(r)})}var B2=St.children.filter(n=>n.isInstancedMesh&&n.material.color?.getHex()===14872063);function Xa(n,e,t,i,s,r){return jt(new Cn(s,12,8),Ii(r),e,t,i,n)}function N2(n,e,t,i,s,r,o,a){return jt(new ln(s,r,o),Ii(a),e,t,i,n)}var Xs=new gt,xr=new gt,sy=[];St.add(Xs,xr);Xa(Xs,0,.045,0,.08,15182419).scale.set(1.85,.52,.8);Xa(Xs,-.016,.116,0,.096,10834733);jt(new Jr(.046,.012,5,12),Ii(16762758),-.016,.122,.083,Xs);for(let n of[-.036,.036])N2(Xs,.109,.118,n,.012,.115,.012,15182419),Xa(Xs,.109,.18,n,.021,3416869);Xa(xr,0,0,0,.026,4399669).scale.z=3;for(let n of[-1,1]){let e=new gt;xr.add(e),sy.push(e),Xa(e,.07*n,0,-.04,.084,16750674).scale.set(1,.16,1.12),Xa(e,.06*n,0,.051,.06,16371309).scale.y=.2}var Fm=Ao(new Cn(1,6,5),new Ct({color:16772483}),Array.from({length:12},(n,e)=>[1.6+Math.cos(e*7)*2.66,1.1+e%5*.23,-1.36+Math.sin(e*7)*2.62,.018]),St),Po=f_(St),qs;function sg(){if(!Oe)return;let n=qs=rm(On());Oe.weather&&(n.sky=Oe.weather),xh.update(n),Po.update(n);for(let a of zn.children)a.userData.item.key==="wallClock"&&sh(a,n.time);Ft&&!document.hidden&&(!Oe.paidThrough||Oe.paidThrough<n.date?xt("visit"):Oe.day!==n.date&&Tr.postMessage({kind:"refresh"}));let e=n.light,t=["Rain","Snow"].includes(n.sky),i=n.season==="Winter",s=Math.floor(n.time);M("weather").textContent=(s%12||12)+n.label.slice(2)+(s>=12?" PM":" AM")+" \xB7 "+n.sky,M("date").textContent=new Date(n.date+"T12:00:00Z").toLocaleDateString("en-US",{month:"short",weekday:"short",day:"numeric",timeZone:"UTC"}),M("skyicon").style.filter=e<.3?"hue-rotate(55deg) brightness(.72)":"",M("room").dataset.weather=n.sky;let r=new _e(2570079).lerp(new _e(t?9282733:16770748),e),o=new _e(529196).lerp(new _e(t?3427430:5733256),e);M("room").style.background="radial-gradient(ellipse at 50% 62%,#"+r.getHexString()+",#"+o.getHexString()+")",X_.color.set(i?14872063:5409107);for(let a of B2)a.visible=i;y2.material.color.set(i?14938367:n.season==="Autumn"?13148510:9615206),St.fog=null,Cm.intensity=.46+1.45*e,qn.intensity=(n.sky==="Clear"?2.3:1.25)*e+.09,qn.position.set((qe?30:1.6)+6*Math.sin((n.time-12)*.21),3+e*5,3.6),Wa.intensity=(qe?1.9:3)+(1-e)*5,Cm.color.set(9608652).lerp(new _e(16774367),e),qn.color.set(16758140).lerp(new _e(16769979),ft(1-Math.abs(n.time-12)/6,0,1)),Dh(),xr.visible=!t&&e>.38,Fm.visible=e<.4&&!t,jn.shadowMap.needsUpdate=!0,og()}var qa=()=>cn.matches||localStorage.getItem("stillGarden6")==="yes";M("motion").onclick=()=>{localStorage.setItem("stillGarden6",qa()?"no":"yes"),rg(),og()};function rg(){M("motion").disabled=cn.matches,M("motion").textContent=qa()?"Resume world":"Pause world",M("room").classList.toggle("still",qa())}rg();cn.addEventListener("change",rg);var uh=new sr,F2=new Be,_r=new An(de(),.28),ry=new ht,cc=new Ht(new Float32Array(54),3);ry.setAttribute("position",cc);var _o=new wt(ry,new Ct({color:3162194,side:Pt}));_o.frustumCulled=!1;_o.visible=!1;St.add(_o);function U2(n){let e=n%83;if(_o.visible=!qa()&&qs.light>.45&&qs.sky==="Clear"&&(qe||tn)&&e<13,!_o.visible)return!1;_o.position.set((qe?30:1.6)+(e-6.5)*1.43,3.26+.16*Math.sin(n*.8),qe?-9.3:-8),_r.center.copy(_o.position),_r.radius=1.1;let t=uh.intersectsSphere(_r);if(_r.radius=.28,!t)return!1;let i=0;for(let s=0;s<3;s++){let r=-.43*s,o=Math.sin(n*1.85+s)*.075+(s===1?.21:0),a=-.31*s;for(let c of[-1,1])cc.setXYZ(i++,r,o,a),cc.setXYZ(i++,r+.083*c,o+.068,a),cc.setXYZ(i++,r+.19*c,o+.136*Math.sin(8*n+s),a+.072)}return cc.needsUpdate=!0,!0}var mo=!1;function og(n=!0){if(!qs||document.hidden)return;let e=qa()?1:On()/1e3;Po.step(e),Xs.position.set(1.62+.47*Math.sin(e*.16),.023,1.04),Xs.rotation.y=Math.cos(e*.16)<0?Math.PI:0;let t=e*.38;xr.position.set(1.6+2.66*Math.sin(t),1.83+.24*Math.sin(e*1.4),-1.36+2.62*Math.cos(t)),xr.rotation.y=t+Math.PI/2,sy.forEach((s,r)=>s.rotation.z=(r?1:-1)*Math.sin(e*11)*.83),Fm.position.y=.11*Math.sin(e);let i=mo;uh.setFromProjectionMatrix(F2.multiplyMatrices(He.projectionMatrix,He.matrixWorldInverse)),_r.center.copy(Xs.position),mo=uh.intersectsSphere(_r),!mo&&xr.visible&&(_r.center.copy(xr.position),mo=uh.intersectsSphere(_r)),mo=U2(e)||mo,(n||i||mo||Fm.visible&&!qe||["Rain","Snow","Mist"].includes(qs.sky))&&pt()}var T_=0;function oy(n){requestAnimationFrame(oy),!(!Ft||document.hidden||qa()||n-T_<1e3/(Ie.open?6:ti==="Fast"?12:ti==="Fine"?30:22)-1)&&(T_=n,og(!1))}requestAnimationFrame(oy);var Oe,Ci,Nc="",On=()=>Date.now()+pr,xt=(n,e={})=>{if(!Ft)return en("Waiting for the garden to reconnect.");Tr.postMessage({kind:"edit",op:n,...e})},ag=n=>'<div class="bot"><b>'+it[n][0]+"</b><em>"+it[n][1]+"</em></div>",bh=n=>'<span class="money" aria-label="'+n+' coins">'+n+"</span>";function kn(n,e,t){Qt&&$i(!1),Xt&&ji(!1),Nc=n,ng('<div class="panelTitle"><h2 id="pageHeading">'+e+"</h2>"+iy+"</div>"+t),Ie.setAttribute("aria-labelledby","pageHeading"),Ie.dataset.page=n,Ie.scrollTop=0}Ie.addEventListener("close",()=>{Ie.open||(br?.disconnect(),br=null,Nc="",Ie.dataset.page="")});function lg(){let n=lm(Oe.day,Oe.shopRoll);kn("shop","Nursery",'<div class="shopInfo"><span>Restocks at midnight</span>'+bh(Oe.balance)+'</div><div id="stock"></div>'),n.forEach(e=>{let t=document.createElement("button"),i=Oe.sold.includes(e.key);t.type="button",t.innerHTML='<canvas width="176" height="132"></canvas><small>'+u_[it[e.type][2]]+"</small>"+ag(e.type)+'<span class="trait">'+Hs(e)+"</span>"+(i?"<b>Sold</b>":bh(Qd(e))),Si(e.type)&&t.querySelector(".trait").insertAdjacentHTML("beforeend",'<span class="season">Peak bloom in '+Si(e.type).toLowerCase()+"</span>"),t.disabled=i||Qd(e)>Oe.balance,t.onclick=()=>kh({op:"buy",key:e.key,type:e.type}),M("stock").append(t),Ji(e,t.querySelector("canvas"))})}var ac;async function Ji(n,e,t=3){let i=e.version=(e.version||0)+1;e.hidden=!1;try{let s=n.prop?zs(n.prop)?jm(n.prop):nc[n.prop]?await Pc(n.prop):rh(n.prop):(await Ka(Yd({color:"Terracotta",...n},t))).clone();if(!e.isConnected||!Ie.open||e.version!==i)return;!n.prop&&!ih(s,gg(n),t)&&ig(s,n,t),n.prop||Qm(s,t);let r=new ca,o=new Bs(-1.34,1.34,1,-1,.01,10);o.position.set(.45,Dt[n.type]?1.55:.68,4),o.lookAt(0,0,0);let a=new an().setFromObject(s),c=a.getSize(de()),l=Math.max(c.x,c.y,c.z),u=e.closest("#invGrid")&&!n.prop?Math.min(2.32/c.x,1.81/(c.y+c.z*.18),2.32/c.z)*ft(Math.pow(l/.5,.25),.62,1):1.84/l;s.scale.setScalar(u),s.position.copy(a.getCenter(de())).multiplyScalar(-u),r.add(s,new ma(16776170,12165273,2.15));let d=new ar(16773853,2);d.position.set(3,6,4),r.add(d),ac||(ac=new Kl({alpha:!0,antialias:!0}),ac.setSize(176,132,!1)),ac.render(r,o),e.getContext("2d").clearRect(0,0,176,132),e.getContext("2d").drawImage(ac.domElement,0,0)}catch{e.hidden=!0}}function kh(n){if(!Se.includes(null))return alert("Make room for a new plant first.");Ci=n,Ie.close(),$i(!0),M("tip").textContent="Choose a spot or Inventory",n.op==="cut"&&(M("tip").textContent="Place or store the cutting")}var zn=new gt,Do=new gt;St.add(zn,Do);var O2=new Ct({color:16768393,transparent:!0,opacity:.14,side:Pt,depthWrite:!1});for(let[n,e,t,i,s]of im){let r=jt(new _i(e-n,s-i),O2,(n+e)/2,t+.003,(i+s)/2,Do);r.rotation.x=-Math.PI/2,r.userData.y=t}Do.visible=!1;var Re=null,Sn=null,wn=null;function Oa(){let n=wn;n&&(wn=null,n.ghost&&St.remove(n.ghost),n.source&&(n.source.visible=!Km(n.source.userData.item)||Mr.visible),Uc(n,n),delete Nt.dataset.remotePiece,pt())}async function z2(n){let e=n.piece&&Oe.objects.find(t=>t.id===n.piece);if(!e||e.id===Ti?.piece||e.id===Re?.id||!So(n.world)||!Number.isFinite(n.angle)||!(Number.isFinite(n.size)&&n.size>=.5&&n.size<=2)){Oa();return}if(wn?.id!==e.id){Oa();let t=zn.children.find(s=>s.userData.item?.id===e.id),i=wn={...e,source:t,baseAngle:e.angle,baseSize:e.size,goal:de(...n.world),turn:n.angle,scale:n.size};try{let s=t?t.clone():await ly(e);if(wn!==i)return;i.ghost=s,s.visible=!0,s.position.copy(i.goal),t&&(t.visible=!1),s.rotation.y=i.turn,s.scale.setScalar(i.scale),St.add(s),Nt.dataset.remotePiece=i.id,ay(40,performance.now()),pt()}catch{wn===i&&Oa()}}else wn.goal.fromArray(n.world),wn.turn=n.angle,wn.scale=n.size}function ay(n,e){let t=wn;if(!t)return;if(!ot.data||e-ot.seen>1400){Oa();return}let i=t.ghost;if(!i)return;let s=cn.matches?1:1-Math.exp(-n/38),r=i.position.distanceToSquared(t.goal)<1e-8&&Math.abs(t.turn-i.rotation.y)<1e-4&&Math.abs(t.scale-i.scale.x)<1e-4;t.settled&&r||(t.settled=r,i.position.lerp(t.goal,r?1:s),i.rotation.y=Pn(i.rotation.y,t.turn,r?1:s),i.scale.setScalar(Pn(i.scale.x,t.scale,r?1:s)),Uc(t,{...t,pos:i.position.toArray(),angle:i.rotation.y,size:i.scale.x}),pt())}function ly(n){return zs(n.key)?jm(n.key):nc[n.key]?Pc(n.key):rh(n.key==="paper"?"paper"+n.paper:n.key)}var cy=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);for(let[i,s]of[[0,1],[.48,.77],[.78,.26],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,64,64),new Yr(n)})(),za=new li(new _i(1,1).rotateX(-Math.PI/2),new Ct({map:cy,color:3282468,transparent:!0,opacity:.41,depthWrite:!1}),240);za.count=0;za.frustumCulled=!1;St.add(za);var Um=new WeakMap,wm=new Be;function vh(){let n=0;for(let e of zn.children){let t=e.userData.item;if(!e.visible||ct[t.key]||t.key==="paper"||/Rug_|Mat_/.test(t.key))continue;let[i,s]=Um.get(e)||[.1,.1];wm.makeRotationY(e.rotation.y).scale(de(i*e.scale.x,1,s*e.scale.z)),wm.setPosition(e.position.x,t.pos[1]+.004,e.position.z),za.setMatrixAt(n++,wm)}za.count=n,za.instanceMatrix.needsUpdate=!0}var A_=new WeakMap;function H2(n,e){if(cn.matches||ct[e.key]||bt(e.key)||Xd(e.key))return;let t=performance.now();A_.set(n,t);function i(s){if(A_.get(n)!==t||!n.parent||n.userData.item!==e)return;let r=ft((s-t)/260,0,1);n.position.y=e.pos[1]+.034*Math.sin(r*Math.PI*1.55)**2*(1-r)**2,pt(),r<1&&requestAnimationFrame(i)}requestAnimationFrame(i)}var uy=new Vr({map:cy,color:16756039,transparent:!0,depthWrite:!1,blending:Qr}),Om=new yn({transparent:!0,depthWrite:!1,blending:Qr,uniforms:{power:{value:0},slant:{value:0}},vertexShader:"varying vec2 floorPos;void main(){vec4 world=modelMatrix*vec4(position,1.);floorPos=world.xz;gl_Position=projectionMatrix*viewMatrix*world;}",fragmentShader:`
		varying vec2 floorPos;uniform float power,slant;
		void main(){
			float depth=floorPos.y+4.;
			float x=floorPos.x-26.+depth*slant;
			float beam=smoothstep(.025,.095,abs(fract(x*.5)-.5));
			float edge=smoothstep(0.,.27,x)*(1.-smoothstep(7.73,8.,x));
			float crossbar=smoothstep(.02,.12,abs(depth-2.66));
			float sun=power*edge*beam*crossbar*smoothstep(.86,1.18,depth)*(1.-smoothstep(3.78,4.21,depth));
			gl_FragColor=vec4(1.,.72,.32,sun);
		}`}),cg=jt(new _i(7.93,5.94),Om,30,.053,-1,Mn);cg.rotation.x=-Math.PI/2;cg.raycast=()=>{};var G2=[27.45,29.98,32.53].map(n=>{let e=new or(16759400,0,2.42);e.position.set(n,2.02,-2.64),Mn.add(e);let t=new ua(uy);return t.scale.set(.64,.54,1),t.position.y=.11,t.raycast=()=>{},e.add(t),e});function Dh(){let n=qs?.light??1;uy.opacity=Ai.visible?.06+.34*(1-n):0,cg.visible=qs?.sky==="Clear"&&n>0&&ti!=="Fast",Om.uniforms.power.value=n*.14,Om.uniforms.slant.value=(12-(qs?.time??12))*.14;for(let e of G2)e.intensity=Ai.visible&&ti!=="Fast"?.32+3.3*(1-n):0}var V2=new jr(1,18).rotateX(-Math.PI/2),W2=new Hi({color:3152919}),X2=new Cn(1,6,4),q2=new Pl({color:10477546,specular:16777215,shininess:20,transparent:!0,opacity:.82});function ug(n,e,t){let i=e.water>0&&t-e.water<3*fn,s=i&&t-e.water<12*6e4,r=i?s?2:1:0;if((n.userData.moisture||0)===r)return;n.userData.moisture=r;for(let x of n.children.filter(m=>m.name==="Moisture"))x.traverse(m=>{m.isInstancedMesh&&m.dispose()}),n.remove(x);if(!i)return;let o=new gt;o.name="Moisture";let{radius:a,pivot:c,height:l}=n.userData.fit,u,d;if(n.traverse(x=>{x.isMesh&&x.name.endsWith("_Pot")&&(u=x),x.isMesh&&x.name.endsWith("_Plant")&&(d=x)}),!u)return;n.updateWorldMatrix(!0,!0);let h=n.matrixWorld.clone().invert(),f=d?de().applyMatrix4(d.matrixWorld).applyMatrix4(h).y:c.y+l,g=jt(V2,W2,c.x,f+.001,c.z,o);if(g.scale.setScalar(a*.84),g.raycast=()=>{},s&&d){let x=d.geometry.attributes.position,m=di(e.id),p=[],b=h.multiply(d.matrixWorld);for(let v=0;v<150&&p.length<12;v++){let y=de().fromBufferAttribute(x,Math.floor(x.count*m())).applyMatrix4(b);y.y<f+.01||p.some(T=>T.distanceTo(y)<a*.45)||p.push(y)}if(p.length){let v=Ao(X2,q2,p.map(y=>[y.x,y.y,y.z,a*(.04+m()*.035)]),o);v.raycast=()=>{}}}n.add(o)}function Y2(n){if(!n||cn.matches)return;let e=Ie.open?Ie.querySelector(".row .money"):M("money");if(!e)return;let t=e.getBoundingClientRect(),i=document.createElement("b");i.textContent=(n>0?"+":"\u2212")+Math.abs(n),Object.assign(i.style,{position:"fixed",left:t.left+"px",top:t.bottom+3+"px",zIndex:"200",background:"#fff1be",color:n>0?"#225937":"#943b21",border:"2px solid #825731",borderRadius:"12px",padding:"3px 9px",pointerEvents:"none"}),(Ie.open?Ie:document.body).append(i);let s=i.animate([{opacity:0,transform:"translateY(-8px)"},{opacity:1,offset:.15},{opacity:1,offset:.7},{opacity:0,transform:"translateY(23px)"}],{duration:1020});s.onfinish=()=>i.remove()}async function Bh(n){Ws||await V_(),Q2(),Li++;let e=++vm,t=Oe.objects.filter(r=>r.pos&&ni(r.pos[0])&&r.id!==Re?.id),i=new Map(zn.children.map(r=>[r.userData.item.id,r])),s=await Promise.all(t.map(async r=>{let o=i.get(r.id),a=o&&o.userData.item.paper===r.paper?o:await ly(r);if(e===vm){if(!Um.has(a)){let c=new an().setFromObject(a).getSize(de());Um.set(a,[Math.max(.068,c.x*1.26),Math.max(.068,c.z*1.26)])}return a.visible=r.id!==wn?.id&&(!Km(r)||Mr.visible),r.id===wn?.id&&(wn.source=a),a.position.set(...r.pos),a.rotation.y=r.angle,a.scale.setScalar(r.size),a.userData.item=r,r.key==="wallClock"&&sh(a,qs?.time??12),a.traverse(c=>{c.isMesh&&(c.userData.item=r,c.castShadow=c.receiveShadow=!0)}),a}}));if(e===vm){zn.clear();for(let r of s)zn.add(r),n===r.userData.item.id&&H2(r,r.userData.item);vh(),jn.shadowMap.needsUpdate=!0,pt()}}function dy(n,e){if(Er(n,e),Xt&&yr)return(In.intersectObjects(xo.children,!1)[0]||In.intersectObjects(zn.children,!0).find(r=>bt(r.object.userData.item?.key)))?.object.userData.item;let t=Xt?zn.children:[...zn.children,...vr.children],i=In.intersectObjects(t,!0).find(s=>{for(let r=s.object;r;r=r.parent)if(!r.visible)return!1;return!0})?.object.userData.item;return i&&!bt(i.key)?i:null}async function Fc(n,e=!1){if(wn?.id===n.id&&n.id)return Sn=null,en(Kt[Vs()]+" is moving this.");if(e&&bt(n.key)&&!(Xt&&yr))return;if(Qt&&$i(!1),Ie.open&&Ie.close(),Ot(),M("hoverTag").hidden=!0,bt(n.key)&&zs(n.key)===qe&&(Xt&&ji(!1),qe?Lc():Rh()),bt(n.key)&&!Xt&&ji(!0,!0),ct[n.key]){Xt&&ji(!1);let l=ct[n.key]==="wall"?n.pos&&ni(n.pos[0])?de(...n.pos):qe?de(30,1.65,-3.885):de(1.6,1.56,-2.732):qe?de(30,2.42,-2.76):de(n.pos?.[0]===2.42?2.42:.78,2.32,-1.42);if(!tn||ct[n.key]==="rail"&&(!n.pos||!e||!ni(n.pos[0]))){ko(!0),qe&&Eo.set(30,1.54,-1);let u=l.sub(qe?Eo:de(1.6,1.53,-1.36));Yn=Math.atan2(u.x,-u.z),Zi=Math.atan2(u.y,Math.hypot(u.x,u.z)+(qe?.59:.87)),Ln=.9,Io()}}let t=zn.children.find(l=>l.userData.item?.id===n.id),i=t?t.clone():zs(n.key)?jm(n.key):nc[n.key]?await Pc(n.key):rh(n.key==="paper"?"paper"+n.paper:n.key);if(e&&Sn?.item.id!==n.id)return;let s=bt(n.key)?(zs(n.key)?.08:.05)+bt(n.key)[3]*n.size:0,r=0,o=0;if(e&&bt(n.key)&&n.pos){let l=xy(Sn.x,Sn.y,s);l&&(r=n.pos[0]-l.x,o=n.pos[2]-l.z)}Sr="auto",Re={...n,held:e,ghost:i,point:null,baseAngle:n.angle,baseSize:n.size,dx:r,dz:o,planeY:s},ct[n.key]==="rail"&&(!n.pos&&!n.angle||n.pos&&!ni(n.pos[0]))&&(Re.angle=qe?0:n.pos?.[0]===2.42?-Math.PI/2:Math.PI/2);let a=Re.ghost;!t&&!nc[n.key]&&!zs(n.key)&&(a.material=j2),a.visible=!1,St.add(a),pg();let c=ct[n.key]==="wall";M("placeDial").hidden=c,bo(M("placeAngle"),Re.angle),M("wallLeft").hidden=M("wallRight").hidden=!c,Do.visible=!ct[n.key],clearTimeout(pc),M("toast").textContent="",M("tip").hidden=!1,M("tip").dataset.state="",M("tip").textContent=c?"Choose a wall or window":ct[n.key]?"Choose a rail":"Choose a spot",M("pieceTools").hidden=e,Bh()}var j2=new Ct({vertexColors:!0,transparent:!0,opacity:.88,depthWrite:!1,side:Pt}),Sr="auto",Lo=!1,_s=new gt;St.add(_s);var hy=new _i(2,2).rotateX(-Math.PI/2),fy=new jr(1,36).rotateX(-Math.PI/2),py=ch.clone();py.opacity=.39;var Xt=!1,yr=!1,Wi=null,xo=new gt;St.add(xo);var K2=new Ct({color:16765788,transparent:!0,opacity:.24,depthWrite:!1,side:Pt}),E_=new rr({color:16770204,transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1}),Z2=new Al(hy),J2=(()=>{let n=document.createElement("canvas");n.width=n.height=96;let e=n.getContext("2d");e.translate(48,48);for(let[i,s]of[[47,"#4c2e1d"],[42,"#fff3cb"],[38,"#32644b"]])e.beginPath(),e.arc(0,0,i,0,Math.PI*2),e.fillStyle=s,e.fill();e.fillStyle="#fff1c1";for(let i=0;i<4;i++)e.beginPath(),e.moveTo(-4,0),e.lineTo(-4,-16),e.lineTo(-13,-16),e.lineTo(0,-30),e.lineTo(13,-16),e.lineTo(4,-16),e.lineTo(4,0),e.fill(),e.rotate(Math.PI/2);let t=new Yr(n);return t.colorSpace=Jt,new Vr({map:t,depthTest:!1,depthWrite:!1,transparent:!0})})(),$2=new ht().setFromPoints(Array.from({length:48},(n,e)=>de(Math.cos(e*Math.PI/24),0,Math.sin(e*Math.PI/24))));function dg(){if(xo.clear(),xo.visible=Xt&&yr&&!Re&&!Qt&&!Xe,!!xo.visible){for(let n of _s.children){if(n.userData.table.key==="GH_Lower")continue;let e=n.clone();e.material=K2,e.position.y+=.006,e.userData.item=n.userData.table;let t=new ua(J2),i=(qe?.34:.18)*Math.max(1,(qe?1.42:1.04)/He.aspect);t.scale.set(i/e.scale.x,i,i/e.scale.z),t.renderOrder=99,e.add(t);let s=n.geometry===fy?new Xr($2,E_):new Ps(Z2,E_);s.renderOrder=9,e.add(s),xo.add(e)}xo.updateMatrixWorld(!0)}}addEventListener("resize",()=>{Xt&&(my(),dg())});function my(){let n=Math.max(1,(qe?1.42:1.04)/He.aspect);ko(!1),qe||Ar(!1),He.far=Math.max(qe?27:20,16*n+8),He.updateProjectionMatrix(),Rc(qe?de(30,.3,-1):de(1.6,.38,-1.4),qe?de(0,12.3*n,1.8*n):de(0,6.9*n,.8*n),!1),qe||Ws?.traverse(e=>{e.name.startsWith("Greenhouse_Glass")&&(e.visible=!1)}),nn.enabled=!1}function ji(n,e=!1){n&&!Ft||n===Xt||(Ie.open&&Ie.close(),Ot(),Dc(),Re&&ki(),Qt&&$i(!1),Xt=n,M("layoutBar").hidden=!n,_c(),M("arrange").classList.toggle("active",n),M("arrange").setAttribute("aria-pressed",String(n)),document.body.classList.toggle("editingRoom",n),n?(M("toast").textContent="",M("hoverTag").hidden=!0,Wi={indoors:tn,closeUp:Ys,yaw:Yn,pitch:Zi,zoom:Ln,roof:Va,position:He.position.clone(),at:nn.target.clone(),lounge:qe,lights:Ai.visible},Ai.visible=!1,yr=e,my()):(Ws?.traverse(t=>{t.name.startsWith("Greenhouse_Glass")&&(t.visible=!0)}),Ai.visible=Wi.lights,He.far=qe?27:20,He.updateProjectionMatrix(),nn.enabled=!0,Wi.lounge!==qe?qe?Rh():Lc():Wi.indoors?(ko(!0),Ar(Wi.roof),{yaw:Yn,pitch:Zi,zoom:Ln}=Wi,Io()):(Ar(Wi.roof),Ys=Wi.closeUp,_c(),Rc(Wi.at,Wi.position.sub(Wi.at),!1))),Dh(),Mn.traverse(t=>{t.userData.overhead&&(t.visible=!n)}),jn.shadowMap.needsUpdate=!0,hg(n&&e))}function gy(n){let e=Oe?.turns?.[st]?.[n];if(!(!e||Ie.open||!Ft)){if(Re||Qt||Xe||Sn)return en("Finish placing the item first.");Ot(),xt(n,{key:e})}}for(let n of["undo","redo"])M(n).onclick=()=>gy(n);addEventListener("keydown",n=>{if(n.defaultPrevented||Ie.open||n.altKey||!(n.ctrlKey||n.metaKey)||n.target.closest("input,textarea,select,[contenteditable]"))return;let e=n.key.toLowerCase();e!=="z"&&e!=="y"||(n.preventDefault(),n.repeat||gy(e==="y"||n.shiftKey?"redo":"undo"))});M("arrange").onclick=()=>ji(!Xt);M("doneArrange").onclick=()=>ji(!1);function hg(n){Re&&ki(),Ot(),yr=n,M("pickTables").setAttribute("aria-pressed",String(yr)),M("pickAll").setAttribute("aria-pressed",String(!yr)),M("layoutHint").textContent=yr?"Tables unlocked":"Tables locked",dg(),pt()}M("pickTables").onclick=()=>hg(!0);M("pickAll").onclick=()=>hg(!1);function xy(n,e,t){return Er(n,e),In.ray.intersectPlane(new Wn(Lh,-t),de())}function Mh(n,e,t){let[i,s,r,o,a]=Yx(n.key,n.angle,n.size);return i>s||r>o?null:[ft(e,i,s),a,ft(t,r,o)]}function Ja(){let n=Xd(Re?.key)||!!ct[Re?.key],e=Lo||n?"floor":Sr,t=!!(Re||Qt||Xe);dg(),_s.visible=t&&e!=="floor";for(let i of[Ri,Do])for(let s of i.children){if(s===mr||s===bc||s===Ei)continue;let r=s.position.y<.15;s.visible=e==="auto"||r===(e==="floor")}return M("surfaceMode").textContent=e==="auto"?"Auto":e==="floor"?"Floor":"Tops",M("surfaceMode").disabled=!!n,M("surfaceTools").hidden=!t||!!n,e}function _y(){Sr=Sr==="auto"?"tops":Sr==="tops"?"floor":"auto",fg()}function fg(){Ja(),Re?.last?Cr(...Re.last):Xe&&Ve?Jm(Ve.x,Ve.y):Qt&&Ve&&tg(),pt()}M("surfaceMode").onclick=_y;addEventListener("keydown",n=>{Ie.open||!(Xe||Qt||Re)||n.repeat||(n.key==="Shift"&&(Lo=!0,fg()),n.key.toLowerCase()==="f"&&_y())});addEventListener("keyup",n=>{n.key==="Shift"&&Lo&&(Lo=!1,fg())});addEventListener("blur",()=>{Lo=!1,Ja()});function Q2(){_s.clear();for(let n of Oe.objects.flatMap(e=>e.key==="GH_Potting"?[e,Ca(e)]:[e])){let e=bt(n.key);if(!e||!n.pos||!ni(n.pos[0])||n.id===Re?.id||n.id===Re?.id+":low")continue;let[,t,i,,s]=e,[r,o,a]=hr(n,0,0),c=jt(s?fy:hy,py,r,o+.002,a,_s);c.scale.set(t*n.size,1,i*n.size),c.rotation.y=n.angle,c.userData.table=n}_s.updateMatrixWorld(!0),Ja()}function yy(){return _s.visible||bt(Re?.key)?null:In.intersectObjects(_s.children,!1)[0]?.point}function by(n){let e=n.filter(t=>t.visible);return _s.visible&&e.push(..._s.children),In.intersectObjects(e,!1).filter(t=>ni(t.point.x))}function Uc(n,e){if(!n.pos||!bt(n.key)){n.source&&vh();return}for(let t of zn.children){let i=t.userData.item;i?.parent!==n.id&&i?.parent!==n.id+":low"||(t.position.set(...hr(i.parent===n.id?e:Ca(e),...Jl({...n,angle:n.baseAngle,size:n.baseSize},i.pos))),t.rotation.y=i.angle+e.angle-n.baseAngle)}vh();for(let[t,i]of sn){let s=Se[t]?.pos;if(s?.[0]!==n.id&&s?.[0]!==n.id+":low")continue;let r=de(...hr(s[0]===n.id?e:Ca(e),s[1],s[2])).sub(de(...Hn(s)));i.position.copy(i.userData.rest).add(r),i.userData.base.position.copy(i.userData.baseRest).add(r)}}var Ha=new gt,eT=new ln(1,1,1),tT=new Ct({color:16766569,transparent:!0,depthWrite:!1,opacity:.36});St.add(Ha);function pg(){Ha.clear();let n=Re;if(ct[n?.key]==="rail"){for(let e of Jd(n.key,qe,n.size)){let t=de(...e.a),i=de(...e.b),s=t.clone().lerp(i,.5),r=jt(eT,tT,...s.toArray(),Ha);r.scale.copy(i.sub(t)).max(de(.036,.036,.036)),r.userData.zone=e}Ha.updateMatrixWorld(!0)}}function nT(n){let e=1/0;if(ct[n.key]==="wall"){if(!tn)return;let t=In.ray,i=.27*n.size;for(let{a:s,b:r,angle:o,axis:a}of Jd(n.key,qe,n.size)){let c=t.direction.getComponent(a);if(Math.abs(c)<1e-7)continue;let l=(s[a]-t.origin.getComponent(a))/c;if(l<=0||l>=e)continue;let u=t.at(l,de()),d=2-a,h=u.getComponent(d);h<s[d]-i||h>r[d]+i||u.y<s[1]-i||u.y>r[1]+i||(e=l,n.point=u.clamp(de(...s),de(...r)).toArray(),n.angle=o)}return}for(let t of Ha.children){let{a:i,b:s}=t.userData.zone,r=de();if(In.ray.distanceSqToSegment(de(...i),de(...s),de(),r)>.36**2)continue;let a=r.distanceTo(He.position);a<e&&(e=a,n.point=r.toArray())}}function mg(n){if(ct[Re?.key]!=="wall")return;let e=Math.PI/2;Yn=(Math.round(Yn/e)+n)*e,Zi=0,Io(),Cr(innerWidth/2,innerHeight/2)}M("wallLeft").onclick=()=>mg(-1);M("wallRight").onclick=()=>mg(1);function Cr(n,e){if(!Re)return;let t=Re,i=t.ghost;if(t.last=[n,e],Er(n,e),t.point=null,t.support=null,ct[t.key])nT(t);else if(bt(t.key)){let r=xy(n,e,t.planeY);r&&(t.point=Mh(t,r.x+t.dx,r.z+t.dz))}else for(let r of by(Do.children)){let o=r.object.userData.table;if(o){let[l,u]=Jl(o,r.point.toArray());if(!$l(o,l,u))continue;t.point=hr(o,l,u),t.support=o.id;break}let a=yy()||r.point,c=[a.x,r.object.userData.y,a.z];if(r_(c)){t.point=c;break}}let s=Ih(n,e);if(t.point&&(t.depth=He.position.distanceTo(de(...t.point))),t.preview=t.point,!t.point&&!bt(t.key)&&!ct[t.key]){Er(n,e);let r=In.ray.at(t.depth||He.position.distanceTo(t.pos?de(...t.pos):nn.target),de());r.y-=.05,So(r.toArray())&&ni(r.x)&&(t.preview=r.toArray())}if(i.visible=!!t.preview&&!s,t.preview&&i.position.set(...t.preview),i.rotation.y=t.angle,i.scale.setScalar(t.size),t.point&&Uc(t,{...t,pos:t.point}),M("bag").classList.toggle("hot",s),ct[t.key]){M("tip").textContent=s?"Store":t.point?t.held?"Release to hang":"Click to hang":ct[t.key]==="wall"?"Choose a wall or window":"Choose a rail",pt();return}M("tip").textContent=s?"Store":t.point?"":bt(t.key)?"No room here":"Choose a surface",pt()}function ki(n=!1,e=!1){let t=Re;if(t){if(n&&!e&&!t.point){if(!t.held){M("tip").textContent=ct[t.key]==="wall"?"Choose a wall or window away from the doorway.":ct[t.key]?"Choose a highlighted "+ct[t.key]:bt(t.key)?"Turn or shrink the table to fit":"Point at a shelf, floor or garden border.";return}n=!1}Uc(t,{...t,angle:t.baseAngle,size:t.baseSize}),Ha.clear(),St.remove(t.ghost),Re=Sn=null,Do.visible=!1,Ki(),M("pieceTools").hidden=M("tip").hidden=!0,M("bag").classList.remove("hot"),n?xt(t.draft?"writeMemo":"arrange",{id:t.id,pos:e?null:t.point,parent:t.support,angle:t.angle,size:t.size,...t.draft?{paper:t.paper,text:t.text}:{}}):t.draft&&en("Draft kept in Notebook."),Bh()}}function dh(n){let e=Re;e&&(n==="turn"&&ct[e.key]==="wall"||(n==="turn"?(e.angle+=Math.PI/8,bo(M("placeAngle"),e.angle)):e.size=ft(e.size+(n==="larger"?.25:-.25),.5,2),pg(),e.ghost.rotation.y=e.angle,e.ghost.scale.setScalar(e.size),e.last&&(Cr(...e.last),Pi(...e.last,!0)),pt()))}M("placeAngle").oninput=()=>{let n=Re;!n||ct[n.key]==="wall"||(n.angle=Nh(M("placeAngle")),n.ghost.rotation.y=n.angle,n.last&&(Cr(...n.last),Pi(...n.last)),pt())};for(let n of["larger","smaller"])M(n).onclick=()=>dh(n);M("cancelPiece").onclick=()=>ki();addEventListener("keydown",n=>{!Re||Ie.open||(n.key==="Escape"?ki():!n.repeat&&!n.ctrlKey&&!n.metaKey&&["q","e"].includes(n.key.toLowerCase())?mg(n.key.toLowerCase()==="q"?-1:1):n.key.toLowerCase()==="r"?dh("turn"):["+","="].includes(n.key)?dh("larger"):n.key==="-"&&dh("smaller"))});function bo(n,e){n.value=(e*180/Math.PI%360+360)%360,Nh(n)}function Nh(n){let e=+n.value,t=Math.round(e)+"\xB0";return n.nextElementSibling.textContent=t,n.setAttribute("aria-valuetext",t),e*Math.PI/180}function iT(n,e){let t=zn.children.find(a=>a.userData.item.id===e.id);if(!t||ct[e.key]==="wall")return;n.querySelector(".actions").insertAdjacentHTML("beforebegin",'<label class="turnPlant">Turn <input type="range" min="0" max="360" step="any" id="decorAngle" aria-label="Turn decoration"><output for="decorAngle"></output></label>');let i=M("decorAngle");bo(i,e.angle);let s={...e,baseAngle:e.angle,baseSize:e.size};function r(a){t.position.set(...a.pos),t.rotation.y=a.angle,t.updateMatrixWorld(!0),bt(e.key)?Uc(s,a):vh(),Li++,pt()}function o(){Ti?.piece===e.id&&(Ti=null,Ki(),r(e),bo(i,e.angle))}n.cancelTurn=i.onpointercancel=o,i.oninput=()=>{let a=Nh(i),c=bt(e.key)?Mh({...e,angle:a},e.pos[0],e.pos[2]):e.pos;if(!c||wn?.id===e.id){o(),bo(i,e.angle),en(c?Kt[Vs()]+" is moving this.":"No room to turn here.");return}Ti={piece:e.id,world:c,angle:a,size:e.size},r({...e,pos:c,angle:a}),Pi(0,0)},i.onchange=()=>{if(Ti?.piece!==e.id)return;let{world:a,angle:c}=Ti;if(!Ft){o();return}if(Ti=null,Ki(),Math.abs(Math.sin((c-e.angle)/2))<1e-8){r(e);return}xt("arrange",{id:e.id,pos:a,angle:c,size:e.size,parent:e.parent}),Ot()}}function sT(n,e,t){if(n.key==="paper"){_g(n);return}Ot();let i=M("plantCard");i.innerHTML="<header><b>"+bn[n.key][0]+'</b><button id="closePiece">\xD7</button></header><div class="actions"><button id="relocate">Move</button><button id="pack">'+(bt(n.key)?"Store all":"Store")+'</button><button id="scale">Size '+n.size+"\xD7</button></div>",M("scale").classList.add("sizeAction"),iT(i,n),i.hidden=!1;let s=i.offsetWidth,r=i.offsetHeight,o=Math.max(innerWidth-e,e)>s+76;i.style.left=ft(o?e+s+76<innerWidth?e+64:e-s-64:e-s/2,8,innerWidth-s-8)+"px",i.style.top=ft(o?t-r/2:t>r+72?t-r-64:t+64,8,innerHeight-r-12)+"px",M("closePiece").onclick=Ot,M("relocate").onclick=()=>Fc(n);function a(c){let l={id:n.id,pos:n.pos,parent:n.parent,angle:n.angle,size:n.size,...c};if(ct[n.key]==="wall"&&l.pos){let u=Jd(n.key,bs(n.pos[0]),l.size).find(d=>d.angle===n.angle&&(bs(n.pos[0])||d.angle!==Math.PI||d.a[0]<1.6==n.pos[0]<1.6));if(!u){en("That size is too wide beside the door.");return}l.pos=de(...l.pos).clamp(de(...u.a),de(...u.b)).toArray()}if(bt(n.key)&&l.pos&&(l.pos=Mh({...n,...l},n.pos[0],n.pos[2]),!l.pos&&c.size&&(l.size=.5,l.pos=Mh({...n,...l},n.pos[0],n.pos[2])),!l.pos)){en("Shrink the table before turning it here.");return}xt("arrange",l),Ot()}M("pack").onclick=()=>a({pos:null}),M("scale").onclick=()=>a({size:n.size>=2?.5:n.size+.25})}var lc=!1;function Fh(){kn("decor","Decor",'<div class="shopInfo"><span>Restocks at midnight</span>'+bh(Oe.balance)+'</div><div id="storeTabs"><button type="button" id="smallGoods">Objects</button><button type="button" id="bigGoods">Furniture</button></div><div id="wares"></div><div class="shopLinks"><button type="button" id="owned">Inventory</button></div>'),M("owned").insertAdjacentHTML("beforebegin",'<button id="editRoom" type="button" class="green">Arrange room</button>'),M("editRoom").onclick=()=>ji(!0),M("owned").onclick=rT;for(let[t,i]of[["smallGoods",!1],["bigGoods",!0]])M(t).setAttribute("aria-pressed",String(lc===i)),M(t).onclick=()=>{lc=i,Fh()};M("wares").classList.toggle("large",lc);let n=a_(Oe),e=n.slice(0,8);n[14]&&e.unshift(n[14]),M("wares").classList.toggle("bonus",!!n[14]&&!lc);for(let t of lc?n.slice(8,14):e){let i=document.createElement("button"),[s,r]=bn[t],o=Oe.bought.includes(t);i.type="button",i.innerHTML='<canvas width="176" height="132"></canvas><b>'+s+"</b>"+(o?"Sold":bh(r)),t===n[14]&&(i.classList.add("rareFigure"),i.insertAdjacentHTML("beforeend",'<span class="trait">Rare figurine</span>')),i.disabled=o||r>Oe.balance||Sh().length>=218,i.onclick=()=>{i.disabled=!0,xt("order",{key:t,day:Oe.day,roll:Oe.decorRoll})},M("wares").append(i),Ji({prop:t},i.firstChild)}}function rT(){Tc("decor")}function hh(n=0,e=0){if(st!=="A"||!Oe.debug)return;kn("gallery","Plant gallery",'<div class="row"><label>Leaf pattern<select id="patternChoice">'+gr(ps,ps[n])+'</select></label><button id="backTools" type="button">Testing tools</button></div><div id="trials"></div>'),M("patternChoice").onchange=()=>hh(M("patternChoice").selectedIndex),M("backTools").onclick=vc;let t=Object.keys(Dt).filter(r=>$d(r,n)===n),i=Math.ceil(t.length/12),s=document.createElement("div");s.className="row",s.innerHTML='<button type="button" id="prevPlants">Previous</button><span> '+(e+1)+" / "+i+" \xB7 "+t.length+' species</span><button id="nextPlants" type="button">Next</button>',M("trials").before(s),M("prevPlants").disabled=!e,M("nextPlants").disabled=e+1>=i,M("prevPlants").onclick=()=>hh(n,e-1),M("nextPlants").onclick=()=>hh(n,e+1);for(let r of t.slice(e*12,e*12+12)){let o=document.createElement("button");o.type="button",o.innerHTML='<canvas width="176" height="132"></canvas>'+ag(r),o.onclick=()=>{xt("debug",{tool:"plant",type:r,gene:n}),Ie.close()},M("trials").append(o),Ji({type:r,gene:n,seed:3740},o.firstChild)}}var br;function C_(n){return n.startsWith("F_")?"Figurines":ct[n]?"Hanging":bt(n)?"Tables & shelves":/Chair|Sofa|Stool|Beanbag|Recliner|Pouf|Ottoman|^seat$/.test(n)?"Seating":/Lamp|Candle|Light|Lantern|^lanterns$|^candle$/.test(n)?"Lighting":n.startsWith("K_")||n.startsWith("C_")?"Kitchen & caf\xE9":n.startsWith("L_")||n.startsWith("B_")?"Home":"Garden"}function vy(){if(!gn("decorGallery"))return;let n=new Map,e=Sh();for(let t of e)n.set(t.key,(n.get(t.key)||0)+1);M("decorCapacity").textContent=e.length+" / 218 owned";for(let t of M("spawnGrid").children){let i=n.get(t.dataset.key)||0;t.disabled=e.length>=218,t.lastChild.textContent=i?"\xD7"+i:""}}function oT(){if(st!=="A"||!Oe.debug)return;let n=Object.keys(bn).filter(s=>s!=="paper"&&!zs(s));n.sort((s,r)=>bn[s][0].localeCompare(bn[r][0]));let e=["All decorations",...new Set(n.map(C_).sort())];kn("decorGallery","Decoration gallery",`
		<div class="invBar"><input id="decorQuery" type="search" aria-label="Search decorations" placeholder="Search decorations" autocomplete="off">
		<select id="decorGroup" aria-label="Category">${gr(e,e[0])}</select></div>
		<div class="spawnSummary"><span id="decorMatches"></span><span id="decorCapacity"></span></div>
		<div id="spawnGrid"></div>
		<div class="spawnSummary"><span role="status" id="spawnStatus"></span><button type="button" id="backTools">Testing tools</button></div>`);let t=M("spawnGrid");br=new IntersectionObserver(s=>{for(let{target:r,isIntersecting:o}of s)!o||!r.isConnected||!Ie.open||(br?.unobserve(r),Ji({prop:r.dataset.key},r.firstChild))},{root:t,rootMargin:"90px 0px"});function i(){let s=M("decorGroup").value,r=M("decorQuery").value.toLowerCase().trim().split(/\s+/);br.disconnect(),t.replaceChildren();for(let a of n){let c=bn[a][0],l=C_(a);if(s!==e[0]&&l!==s)continue;let u=[c,l,a.replaceAll("_"," "),ct[a]||"",a==="F_Twins"?"little twin stars":""].join(" ").toLowerCase();if(!r.every(h=>u.includes(h)))continue;let d=document.createElement("button");d.type="button",d.dataset.key=a,d.innerHTML='<canvas width="176" height="132"></canvas><strong></strong><span></span>',d.children[1].textContent=c,d.setAttribute("aria-label","Add "+c),d.onclick=()=>{Oe.debug&&xt("debug",{tool:"ornament",key:a})},t.append(d),br.observe(d)}t.scrollTop=0;let o=t.childElementCount;M("decorMatches").textContent=o?o+(o===1?" design":" designs"):"No matches. Try another name or category.",vy()}M("decorQuery").oninput=i,M("decorGroup").onchange=i,M("backTools").onclick=vc,i()}function vc(){if(st!=="A"||(kn("debug","Testing tools",'<p>Both of you will see these changes. They save automatically.</p><button type="button" id="debugToggle">'+(Oe.debug?"Disable cheats":"Enable cheats")+'</button><div id="cheats"></div>'),M("debugToggle").onclick=()=>xt("debug",{tool:"toggle",enabled:!Oe.debug}),!Oe.debug))return;for(let[r,o]of Object.entries({coins:"+500 coins",grow:"Mature all plants",ready:"Clear care timers",restock:"Restock nursery",refreshDecor:"Restock decor"})){let a=document.createElement("button");a.type="button",a.textContent=o,a.id=r,a.onclick=()=>xt("debug",{tool:r}),M("cheats").append(a)}let n=document.createElement("select");n.id="flowerTest",n.innerHTML=gr(["Automatic","Open","Rest"],Oe.bloomTest||"Automatic",r=>"Bloom: "+r),n.onchange=()=>xt("debug",{tool:"bloom",mode:n.value}),M("cheats").append(n);let e=document.createElement("select");e.id="weatherTest",e.setAttribute("aria-label","Weather override"),e.innerHTML=gr(["Automatic","Clear","Cloudy","Rain","Mist","Snow"],Oe.weather||"Automatic",r=>"Weather: "+r),e.onchange=()=>xt("debug",{tool:"weather",sky:e.value}),M("cheats").append(e);let t=document.createElement("button");t.id="trialsButton",t.type="button",t.textContent="Plant gallery",t.onclick=()=>hh();let i=document.createElement("button");i.type="button",i.id="decorGalleryButton",i.textContent="Decoration gallery",i.onclick=oT,M("cheats").append(t,i);let s=document.createElement("div");s.id="grant",s.innerHTML='<label>Species<select id="debugSpecies">'+gr(Object.keys(it).sort((r,o)=>it[r][0].localeCompare(it[o][0])),"ElephantEar",r=>it[r][0])+'</select></label><label>Pattern<select id="debugGene">'+gr(ps,ps[3])+'</select></label><button type="button" id="grantPlant">Add mature plant</button>',M("cheats").append(s),M("debugSpecies").onchange=()=>{let r=M("debugGene");for(let o of r.options)o.disabled=$d(M("debugSpecies").value,o.index)!==o.index;r.selectedOptions[0]?.disabled&&(r.selectedIndex=0)},M("debugSpecies").onchange(),M("grantPlant").onclick=()=>xt("debug",{tool:"plant",type:M("debugSpecies").value,gene:M("debugGene").selectedIndex})}M("debug").onclick=vc;var Ya=n=>"#"+n.toString(16).padStart(6,"0"),gg=n=>n.born!=null&&Oe&&ic(n,On(),Oe)?.active===!1?{...n,resting:!0}:n,Xi=(n,e=On())=>{let t=ic(n,e,Oe);return t?.active&&!t.used&&Mi[n.type]?.[2]!=="cuttings"},Uh=n=>n.name||it[n.type][0];function vo(n){let e=ic(n,On(),Oe);return e?e.mature?Mi[n.type]?.[2]==="cuttings"?"Cuttings only":e.used?"Pollinated today":e.active?"In bloom":e.next?"Blooms in "+e.next+(e.next===1?" day":" days"):"Resting":"First flowers at maturity":""}function aT(n,e){let t=document.createElement("button");return t.type="button",t.className="flowerOption",t.innerHTML='<canvas width="176" height="132"></canvas><span><strong></strong><small></small></span><i></i>',t.querySelector("strong").textContent=Uh(n),t.querySelector("small").textContent=(n.name?it[n.type][0]+" \xB7 ":"")+vo(n)+" \xB7 "+(n.pos?bs(Hn(n.pos)[0])?"Sunroom":"Glasshouse":"Stored"),t.querySelector("i").style.background=Ya(sc(n)),t.onclick=()=>Bo(e),t}function My(n,e,t){let i=aT(e,t);return n.append(i),Ji(e,i.firstChild,Fn(e,On())),i}function Mc(){kn("flowers","Flower calendar",'<div class="row"><b id="seasonTitle"></b><button type="button" id="backJournal">Journal</button></div><p>Pick two compatible plants in bloom. Each can take part once a day.</p><details id="hybridGuide"><summary>Which species can I cross?</summary><div id="crossGuide"></div></details><div class="flowerList" id="inFlower"></div>'),M("backJournal").onclick=yg;let n=Se.map((r,o)=>({p:r,i:o})).filter(({p:r})=>Si(r?.type));for(let[r,[o,a]]of Object.entries(Mi)){let c=document.createElement("div");c.innerHTML="<b>"+it[o][0]+" \xD7 "+it[a][0]+"</b><br>"+it[r][0]+", "+Oh(r),M("crossGuide").append(c)}let e=new Map,t=n.filter(({p:r})=>Xi(r));for(let{p:r}of t)e.set(r.id,t.filter(({p:o})=>o!==r&&Ia(r.type,o.type)).length);let i=r=>e.has(r.id)?e.get(r.id)?0:1:2;n.sort((r,o)=>i(r.p)-i(o.p)||r.p.type.localeCompare(o.p.type)),M("seasonTitle").textContent=rm(On()).season+": "+n.filter(r=>ic(r.p,On(),Oe).active).length+" in bloom",n.length||(M("inFlower").textContent="The nursery lists the flowering season for each plant that blooms.");let s=[...e.values()].reduce((r,o)=>r+o/2,0);M("seasonTitle").textContent+=", "+s+(s===1?" possible pair":" possible pairs");for(let{p:r,i:o}of n){let a=My(M("inFlower"),r,o);if(i(r)===0){a.classList.add("canPair");let c=e.get(r.id);a.querySelector("small").textContent=a.querySelector("small").textContent.replace("In bloom",c+(c===1?" partner":" partners"))}}}function Oh(n){return{fertile:"Fertile",backcross:"Parent species only",cuttings:"Cuttings only"}[Mi[n]?.[2]]||"Fertile"}var hc={height:"Height",habit:"Habit",width:"Leaf width",length:"Leaf length",shape:"Leaf shape",flower:"Flower",season:"Peak",leaf:"Foliage",root:"Rooting",pigment:"Petals"},fc=n=>Number((n*100).toPrecision(9))+"%",wy=n=>'<i class="pigment" style="background:'+Ya(n)+'"></i>',yo=(n,e)=>eh[n]?.[e]??(n==="leaf"?ps[e]:n==="root"?e?"Quick":"Steady":wy(e)+Ya(e).toUpperCase()),Sy=(n,e)=>e.map(t=>eh[n]&&n!=="season"?yo(n,t*2):yo(n,t)).join(" / ");function wc(n,e=!1){return Object.entries(ho(n)).filter(([t])=>e?["leaf","root","pigment"].includes(t):!((wi[n.type]||Dt[n.type]?.[4]==="cactus")&&["shape","length","width"].includes(t)||wi[n.type]&&t==="flower")).map(([t,i])=>"<div><b>"+hc[t]+"</b> "+(e&&t==="pigment"?i.map(s=>'<span title="'+Ya(s)+'" aria-label="'+Ya(s)+'">'+wy(s)+"</span>").join(" "):Sy(t,i))+"</div>").join("")}function lT(n,e){let t=cm(n,e),i=Ia(n.type,e.type);for(let c in hi)t[c]||delete hi[c];M("lineName").textContent=it[i][0],M("lineLatin").textContent=it[i][1],M("lineRule").textContent=Oh(i),M("parentGenes").innerHTML="<b>"+it[n.type][0]+"</b>"+wc(n)+"<hr><b>"+it[e.type][0]+"</b>"+wc(e),M("crossPreview").hidden=!1;let s=Object.entries(t),r=s.filter(([,c])=>c.length===1);M("predictions").innerHTML=s.filter(([,c])=>c.length>1).map(([c,l])=>"<section><small>"+hc[c]+"</small>"+l.map(({value:u,prob:d},h)=>'<button type="button" data-locus="'+c+'" data-n="'+h+'" aria-pressed="false">'+yo(c,u)+" <b>"+fc(d)+"</b></button>").join("")+"</section>").join(""),M("guaranteed").innerHTML=r.length?"<b>Guaranteed</b> "+r.map(([c,[l]])=>hc[c]+" "+yo(c,l.value)).join(" \xB7 "):"",M("inheritRows").innerHTML=Object.entries(t).map(([c,l])=>"<b>"+hc[c]+"</b>"+l.flatMap(u=>u.copies.map(({pair:d,prob:h})=>"<div>"+Sy(c,d)+" \u2192 "+yo(c,u.value)+" \xB7 "+fc(h)+"</div>")).join("")).join("");let o=[...M("predictions").querySelectorAll("button")];function a(){let c=1,l=0,u={type:i,seed:4277,color:"Terracotta",dna:{}};for(let[h,f]of Object.entries(t)){let g=f.find(x=>x.value===hi[h])||f[0];u.dna[h]=g.copies[0].pair}let d=ka(u);Object.assign(u,{petals:d.pigment,gene:d.leaf,vigour:!!d.root}),c&&Ji(u,M("future"));for(let[h,f]of Object.entries(hi)){let g=t[h].find(x=>x.value===f);c*=g?.prob||0,l++}for(let h of o)h.setAttribute("aria-pressed",String(hi[h.dataset.locus]===t[h.dataset.locus][h.dataset.n].value));if(M("chance").textContent=l?fc(c)+" chance of matching "+(l===1?"this trait":"all "+l+" traits"):"Select traits to see their combined odds.",l&&c&&Object.keys(hi).some(h=>t[h].length===1)&&(M("chance").insertAdjacentHTML("beforeend",' <button type="button" id="clearFixed">Clear targets</button>'),M("clearFixed").onclick=()=>{hi={},a()}),!c){M("future").hidden=!0;let h=Object.entries(hi).filter(([f,g])=>!t[f].some(x=>x.value===g));M("chance").insertAdjacentHTML("beforeend","<div>Unavailable with this partner: "+h.map(([f,g])=>yo(f,g)).join(", ")+' <button type="button" id="resetOdds">Clear targets</button></div>'),M("resetOdds").onclick=()=>{hi={},a()}}}for(let c of o)c.onclick=()=>{let l=c.dataset.locus,u=t[l][c.dataset.n].value;hi[l]===u?delete hi[l]:hi[l]=u,a()};a()}var Ga=null,Sm=null,hi={};function Bo(n,e=!1){let t=Se[n];if(!t||!Si(t.type))return Mc();(!e||Ga!==t.id)&&(hi={});let i=e&&Ga===t.id?Sm:null,s=e?Ie.scrollTop:0,r=e&&M("geneInfo")?.open;kn("breed","Cross-pollinate",`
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
		<div class="row"><button id="allFlowers" type="button">Flower calendar</button><button id="seeParent" type="button">Plant details</button></div>`),Ga=t.id,Sm=null,M("allFlowers").onclick=Mc,M("seeParent").onclick=()=>ja(n);function o(d,h){let f=M(d);f.innerHTML='<canvas width="176" height="132"></canvas><strong></strong><span>'+Hs(h)+"</span><div>"+wc(h,!0)+"</div>",f.querySelector("strong").textContent=Uh(h),Ji(h,f.firstChild,Fn(h,On()))}o("firstFlower",t);let a=Se.map((d,h)=>({q:d,j:h})).filter(({q:d})=>d&&d.id!==t.id&&Ia(t.type,d.type));a.sort((d,h)=>Number(Xi(h.q))-Number(Xi(d.q)));let c=Mi[t.type]?.[2],l=Xi(t),u=a.filter(({q:d})=>Xi(d));if(M("pairHint").textContent=it[t.type][0]+" \xB7 "+(c==="cuttings"?"Cuttings only. This hybrid is sterile.":l?a.length?u.length?u.length===1?"Ready to pollinate":u.length+" partners available":"No partner is ready today.":c==="backcross"?"Needs "+Mi[t.type].slice(0,2).map(d=>it[d][0]).join(" or ")+".":"Grow a cutting or check the flower calendar.":vo(t)),!u.length&&Fn(t,On())===3){let d=document.createElement("button");d.type="button";let h=Math.ceil(((t.cut||0)+24*fn-On())/fn);d.textContent=h>0?"Cutting available in "+h+"h":"Take a cutting",d.disabled=h>0||!Se.includes(null),d.onclick=()=>kh({op:"cut",i:n,id:t.id,type:t.type}),M("pairHint").append(" ",d)}for(let{q:d,j:h}of a){let f=My(M("donors"),d,h);f.querySelector("small").append(" \xB7 "+Hs(d)),f.title=it[d.type][0]+" \xD7 "+it[t.type][0]+" \u2192 "+it[Ia(t.type,d.type)][0],f.onclick=()=>{Sm=d.id;for(let x of M("donors").children)x.setAttribute("aria-pressed",String(x===f));o("secondFlower",d),lT(t,d),M("leafKey").textContent=[...new Set([...ho(t).leaf,...ho(d).leaf])].sort().map(x=>x+" "+ps[x]).join(" \xB7 ");let g=l&&Xi(d)&&Se.includes(null);M("pollinate").disabled=!g,M("pollinate").textContent=l?Xi(d)?g?"Pollinate":"Make room in inventory first":vo(d):vo(t),M("pollinate").onclick=()=>{if(!Xi(t)||!Xi(d)||!Se.includes(null))return Bo(n,!0);if(Fa?.readyState!==1||!g){M("pairHint").textContent="Waiting for the garden to reconnect.";return}M("pollinate").disabled=!0,M("pollinate").textContent="Transferring pollen\u2026",xt("cross",{i:n,id:t.id,j:h,donor:d.id})}}}if(a.length){let d=a.findIndex(({q:h})=>h.id===i);M("donors").children[Math.max(0,d)].click(),M("donors").hidden=a.length===1,d>0&&(M("donors").scrollLeft=M("donors").children[d].offsetLeft-M("donors").children[0].offsetLeft),r&&(M("geneInfo").open=!0)}else M("donors").hidden=!0;Ie.scrollTop=s}function cT(n){let e=Se[n],t=Se.find(a=>a?.id===e.parents[0]),i=Se.find(a=>a?.id===e.parents[1]);if(!t||!i||!e.dna)return ja(n);let s=cm(t,i);if(kn("offspring","A new sprout",`
		<div id="childView"><canvas id="seedPic" width="176" height="132"></canvas>\u2192<canvas id="adultPic" width="176" height="132"></canvas></div>
		<div class="row"><small>In inventory</small><small>At full bloom</small></div>
		<strong id="newType"></strong><p id="parents"></p><div id="inheritance"></div>
		<details><summary>Inherited gene pairs</summary>${wc(e)}</details>
		<div class="row"><button type="button" class="green" id="setDown">Place sprout</button><button type="button" id="nameChild">Give it a name</button></div>`),Ji(e,M("seedPic"),0),Ji({...e,born:void 0},M("adultPic")),!cn.matches)for(let a=0;a<14;a++){let c=document.createElement("i");c.style.cssText="position:absolute;left:24%;top:52%;width:7px;height:7px;border-radius:50%;background:"+(a%3?"#ffce44":Ya(e.petals))+";box-shadow:0 0 4px #ffbd35;pointer-events:none",M("childView").append(c),c.animate([{opacity:0},{opacity:1,left:"48%",top:10+a*4+"%"},{opacity:0,left:"76%",top:"35%"}],{duration:630,delay:18*a,fill:"both",easing:"ease-in-out"}).onfinish=()=>c.remove()}M("newType").textContent=it[e.type][0]+", generation "+e.generation+", "+Oh(e.type),M("parents").textContent=e.parent;let r=1,o=ka(e);for(let a of Object.keys(s)){let c=o[a],l=s[a].find(u=>u.value===c).prob;r*=l,M("inheritance").insertAdjacentHTML("beforeend",'<div class="row"><span>'+hc[a]+" \xB7 "+yo(a,c)+"</span><b>"+fc(l)+"</b></div>")}M("inheritance").insertAdjacentHTML("beforeend","<strong>"+fc(r)+" chance of this combination</strong>"),M("setDown").onclick=()=>{if(Se[n]?.id!==e.id)return Tc();ei={i:n,id:e.id},Ie.close(),$i(!0)},M("nameChild").onclick=()=>Se[n]?.id===e.id?ja(n):Tc()}var wh={Butter:"#fff0ad",Rose:"#ffc8cd",Sky:"#cbe6ff",Sage:"#d7ebbb"},zm=()=>Oe.objects.filter(n=>n.key==="paper"),Sh=()=>Oe.objects.filter(n=>n.key!=="paper"),Na=n=>n.writer!==st&&!n.read,xg=n=>new Date(n.written).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"America/Los_Angeles"}),Th=null,Ty=null;function Sc(){kn("notebook","Notebook",'<div class="row"><span id="memoCount"></span><button id="newNote" type="button" class="green">Write a note</button></div><div id="memoList"></div>');let n=zm().sort((t,i)=>Number(Na(i))-Number(Na(t))||i.written-t.written),e=n.filter(Na).length;M("memoCount").textContent=n.length?(e?e+" unread":"")+(n.length>=50?" ("+n.length+" of 60 notes)":""):M("newNote").textContent=Th?"Continue writing":"Write a note",M("newNote").onclick=()=>Ay(),n.length||(M("memoList").textContent="Leave a note for "+Kt[Vs()]+" on a table or shelf.");for(let t of n){let i=document.createElement("button");i.type="button",i.className="memoRow",i.style.background=wh[t.paper],i.innerHTML="<b></b><span></span><small></small>",i.firstChild.textContent=(Na(t)?"\u25CF  ":"")+Kt[t.writer]+", "+xg(t),i.querySelector("span").textContent=t.text,i.lastChild.textContent=t.pos?bs(t.pos[0])?"Sunroom":"Glasshouse":"In notebook",i.onclick=()=>_g(t),M("memoList").append(i)}}function Ay(n){let e=n||Th||{paper:"Butter",text:""};kn("write",n?"Edit note":"Write a note",'<div class="paperPad"><b id="recipient"></b><textarea id="memoText" aria-label="Note" maxlength="280" required></textarea><em id="signature"></em></div><div class="row"><div id="paperChoice"></div><small id="remaining"></small></div><div class="row"><button type="button" id="toBook">Notebook</button><button type="submit" class="green" id="leaveNote"></button></div>'),M("recipient").textContent="For "+Kt[Vs()],M("signature").textContent="From "+Kt[st],M("toBook").onclick=Sc,M("leaveNote").textContent=n?"Save changes":"Choose a spot";let t=M("memoText"),i=e.paper;t.value=e.text;function s(){n||(Th=t.value.trim()?{paper:i,text:t.value}:null),t.parentNode.style.backgroundColor=wh[i],M("remaining").textContent=t.value.length+" / 280",M("leaveNote").disabled=!t.value.trim();for(let r of M("paperChoice").children)r.setAttribute("aria-pressed",String(r.title===i))}for(let r of h_){let o=document.createElement("button");o.type="button",o.title=r,o.setAttribute("aria-label",r),o.style.background=wh[r],o.onclick=()=>{i=r,s()},M("paperChoice").append(o)}t.oninput=s,s(),t.focus(),Ie.querySelector("form").onsubmit=r=>{r.preventDefault();let o=t.value.trim();o&&(n?(xt("editMemo",{id:n.id,revision:n.revision,text:o,paper:i}),Ie.close()):Fc({key:"paper",paper:i,text:o,draft:!0,size:1,angle:0,pos:null}))}}function _g(n){Ty=n.id,kn("readMemo","Note",'<div class="paperPad"><b id="memoFrom"></b><p id="memoBody"></p><em id="memoSigned"></em></div><div class="row"><button type="button" id="backNotes">Notebook</button><button type="button" id="moveMemo"></button><button type="button" id="fileMemo">Put away</button></div><div id="writerActions" class="row"><button type="button" id="editMemo">Edit</button><button type="button" class="danger" id="eraseMemo">Delete</button></div>'),M("memoFrom").textContent="For "+Kt[n.writer==="A"?"B":"A"]+", "+xg(n),M("memoBody").textContent=n.text,M("memoBody").parentNode.style.backgroundColor=wh[n.paper],M("memoSigned").textContent="From "+Kt[n.writer],M("backNotes").onclick=Sc,M("moveMemo").textContent=n.pos?"Move":"Place",M("moveMemo").onclick=()=>Fc(n),M("fileMemo").hidden=!n.pos,M("fileMemo").onclick=()=>{Ie.close(),xt("arrange",{id:n.id,pos:null,size:n.size,angle:n.angle})},M("writerActions").hidden=n.writer!==st,M("editMemo").onclick=()=>Ay(n),M("eraseMemo").onclick=()=>{confirm("Delete this note for both of you?")&&(Ie.close(),xt("eraseMemo",{id:n.id,revision:n.revision}))},Na(n)&&xt("readMemo",{id:n.id,revision:n.revision})}M("notes").onclick=()=>{Ft&&Sc()};function yg(){kn("journal","Plant journal","<p>"+Oe.album.length+" of "+Object.keys(it).length+' species collected</p><div id="entries"></div><details><summary>Collected species</summary><div id="album"></div></details><details><summary>How cuttings work</summary><p>Take one cutting per mature plant every 24 hours. A cutting has a 14% chance of a different leaf pattern and a 10% chance of a different rooting speed. Quick rooting saves 12 hours.</p></details>'),M("entries").insertAdjacentHTML("beforebegin",'<button type="button" id="flowerCalendar" class="green">Flower calendar</button>'),M("flowerCalendar").onclick=Mc,M("album").innerHTML=Oe.album.map(ag).join(""),Se.forEach((n,e)=>{if(!n)return;let t=document.createElement("button");if(t.type="button",t.innerHTML='<strong></strong><span class="where"></span><em></em><span class="trait"></span>',t.querySelector("strong").textContent=(n.stars?.includes(st)?"\u2605 ":"")+Uh(n),t.querySelector(".where").textContent=n.pos?bs(Hn(n.pos)[0])?"Sunroom":"Glasshouse":"Stored",t.querySelector("em").textContent=n.name?it[n.type][0]:it[n.type][1],t.querySelector(".trait").textContent=Hs(n),Si(n.type)){let i=document.createElement("span");i.className="flowerState",i.textContent=vo(n),t.append(i)}n.note&&t.querySelector("strong").append(" \u2709"),t.onclick=()=>{n.pos?(Y_(e),Ac(e)):ja(e)},M("entries").append(t)})}var vt={tab:"plants",filter:"all",query:"",page:0};function Tc(n=vt.tab){vt.tab=n,vt.filter="all",vt.query="",vt.page=0,kn("bag","Inventory",`<div id="invTabs" role="tablist" aria-label="Inventory">
		<button type="button" role="tab" id="tabPlants" aria-controls="invPanel">Plants <span></span></button>
		<button type="button" role="tab" id="tabDecor" aria-controls="invPanel">Decor <span></span></button>
	</div><div id="invPanel" role="tabpanel">
		<div class="invBar"><input type="search" id="invSearch" placeholder="Search" aria-label="Search inventory">
		<select id="invFilter" aria-label="Inventory filter"><option value="all">All</option><option value="stars">Favourites</option><option value="stored">Stored</option><option value="placed">Placed</option><option value="garden">Glasshouse</option><option value="lounge">Sunroom</option></select></div>
		<div id="invGrid"></div>
		<div class="row" id="invBottom"><button type="button" id="invShop"></button><div id="invPages"><button type="button" id="invBack" aria-label="Previous page">\u2039</button><span aria-live="polite" id="invPage"></span><button type="button" id="invNext" aria-label="Next page">\u203A</button></div></div>
	</div>`);function e(t){vt.tab=t,vt.query=M("invSearch").value="",vt.filter=M("invFilter").value="all",go(!0)}M("tabPlants").onclick=()=>e("plants"),M("tabDecor").onclick=()=>e("decor"),M("invTabs").onkeydown=t=>{["ArrowLeft","ArrowRight"].includes(t.key)&&(t.preventDefault(),e(vt.tab==="plants"?"decor":"plants"),M(vt.tab==="plants"?"tabPlants":"tabDecor").focus())},M("invFilter").onchange=t=>{vt.filter=t.target.value,go(!0)},M("invSearch").oninput=t=>{vt.query=Ey(t.target.value.trim()),go(!0)},M("invBack").onclick=()=>{vt.page--,go()},M("invNext").onclick=()=>{vt.page++,go()},go()}function go(n=!1){if(!gn("bag"))return;let e=vt.tab==="plants",t=M("invGrid"),i=Se.filter(Boolean).length;for(let[l,u,d]of[["tabPlants",e,i],["tabDecor",!e,Sh().length]])M(l).setAttribute("aria-selected",String(u)),M(l).tabIndex=u?0:-1,M(l).querySelector("span").textContent=d;M("invFilter").querySelector("[value=stars]").hidden=!e,M("invPanel").setAttribute("aria-labelledby",e?"tabPlants":"tabDecor"),M("invShop").textContent=e?"Nursery":"Decor",M("invShop").onclick=e?lg:Fh;let s=e?Se:Sh(),r=[];s.forEach((l,u)=>{if(!l)return;let d=l.pos?bs(e?Hn(l.pos)[0]:l.pos[0])?"lounge":"garden":"stored";if(vt.filter==="stars"?!l.stars?.includes(st):vt.filter!=="all"&&d!==vt.filter&&!(vt.filter==="placed"&&l.pos))return;let h=e?l.name||it[l.type][0]:bn[l.key][0],f=e?[l.name,...it[l.type],fr[l.type]?.[3],l.color,Hs(l)].join(" "):h;vt.query&&!Ey(f).includes(vt.query)||r.push({p:l,i:u,name:h,place:d})}),r.sort((l,u)=>+!!l.p.pos-+!!u.p.pos||l.name.localeCompare(u.name));let o=innerWidth<560?6:10,a=Math.max(1,Math.ceil(r.length/o));vt.page=n?0:ft(vt.page,0,a-1),M("invPages").hidden=a<=1,M("invPage").textContent=vt.page+1+" / "+a,M("invBack").disabled=vt.page===0,M("invNext").disabled=vt.page===a-1;let c=t.scrollTop;if(t.replaceChildren(),!r.length){let l=document.createElement("p");l.textContent=vt.query?"No matches.":vt.filter==="stars"?"Select the star on a plant to save it here.":vt.filter==="stored"?"Drag an item onto inventory to store it here.":"Nothing in this location.",t.append(l)}for(let{p:l,i:u,name:d,place:h}of r.slice(vt.page*o,(vt.page+1)*o)){let f=document.createElement("article"),g=!l.pos;f.dataset.location=h,f.innerHTML='<button type="button" class="invSelect"><span class="loc"></span><canvas width="176" height="132"></canvas><strong></strong><small></small></button><div class="invActions"><button class="invUse" type="button">'+(g?"Place":"Move")+"</button>"+(g?"":'<button type="button" class="invStore">Store</button>')+"</div>";let x=f.querySelector(".invSelect"),m=f.querySelector(".invUse");e&&f.append(bg(u)),f.querySelector(".loc").textContent={stored:"Stored",garden:"Glasshouse",lounge:"Sunroom"}[h],f.querySelector("strong").textContent=d;let p=e?Fn(l,On()):0;f.querySelector("small").textContent=e?(l.name?it[l.type][0]+" \xB7 ":"")+["Sprout","Seedling","Young","Mature"][p]+", "+ps[l.gene]:l.size===1?"":Math.round(l.size*100)+"%",e&&(x.title=it[l.type][1]+`
`+Hs(l)),m.onclick=()=>{if(!e){Fc(l);return}ei={i:u,id:l.id},Ie.close(),$i(!0)},x.onclick=e&&!g?()=>ja(u):m.onclick,g||(f.querySelector(".invStore").onclick=()=>e?xt("store",{i:u,id:l.id}):xt("arrange",{id:l.id,pos:null,angle:l.angle,size:l.size})),t.append(f),Ji(e?l:{prop:l.key},f.querySelector("canvas"),p)}t.scrollTop=n?0:c}M("bag").onclick=()=>{if(Ft){if(Re){ki(!0,!0);return}Qt?(ei?xt("store",ei):Ci&&xt(Ci.op,{...Ci,pos:null,color:"Terracotta"}),$i(!1)):Tc()}};var Ey=n=>n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();function bg(n){let e=document.createElement("button");return e.type="button",e.className="starPlant",e.dataset.plant=Se[n].id,e.onclick=()=>{let t=Se[n];t?.id===e.dataset.plant&&xt("favourite",{i:n,id:t.id,enabled:!t.stars?.includes(st)})},Cy(e,Se[n]),e}function Cy(n,e){let t=e?.stars||[],i=t.includes(st),s=i?"Remove from my favourites":"Add to my favourites";n.textContent=i?"\u2605":"\u2606",n.disabled=!e,n.setAttribute("aria-pressed",String(i)),n.title=s+(t.length?" ("+t.map(r=>Kt[r]).join(" & ")+")":""),n.setAttribute("aria-label",n.title)}function Ry(){for(let n of document.querySelectorAll(".starPlant")){let e=Se.find(t=>t&&t.id===n.dataset.plant);if(Cy(n,e),n.closest("#pageHeading")&&M("sell")){let t=e?.stars?.length;M("sell").disabled=!e||!!t,M("sell").textContent=e?t?"\u2605 Protected":"Sell for "+sm(e,On()):"Unavailable",M("sell").title=t?"Favourited by "+e.stars.map(i=>Kt[i]).join(" and "):"",M("protectedBy").textContent=t?"Favourited by "+e.stars.map(i=>Kt[i]).join(" and "):"",M("protectedBy").hidden=!t}}}function uT(n,e,t){let i=sn.get(n);if(!i)return;let s=M("plantAngle"),r=e.angle||0;bo(s,r);function o(l){i.rotation.y=l,i.position.set(...Hn(e.pos)).addScaledVector(i.userData.fit.pivot.clone().applyAxisAngle(Lh,l),-i.scale.x),i.updateMatrixWorld(!0),pt()}let a=!1;s.oninput=()=>{a||(a=!0,Co(-1)),o(Nh(s))};function c(){a&&(a=!1,o(r),bo(s,r))}s.onpointercancel=c,s.onchange=()=>{if(!a)return;a=!1;let l=+s.value*Math.PI/180;o(r),Ft&&Se[n]?.id===e.id&&xt("rotate",{i:n,id:e.id,angle:l})},t.cancelTurn=c}function Ac(n){let e=Se[n];if(!Ft||!e)return;if(Ie.open&&Ie.close(),Ot(),!e.pos){Tc();return}xs=n,Co(n);let t=M("plantCard"),i=On(),s=Fn(e,i),r=Math.ceil((e.water+12*fn-i)/fn),o=e.cut?Math.ceil((e.cut+24*fn-i)/fn):0,a=(i-e.born)/fn+e.boost;t.innerHTML='<header><b id="nick"></b><button id="closeCard" aria-label="Close">\xD7</button></header><em id="latin"></em><div class="trait">'+Hs(e)+'</div><progress max="120" value="'+Math.min(120,a)+'"></progress><div class="trait">'+["Sprout","Seedling","Young","Mature"][s]+(s<3?", next stage in "+Math.ceil([24,60,120][s]-a)+"h":"")+'</div><div class="actions"><button class="green" id="water" '+(r>0?"disabled":"")+">"+(r>0?"Water in "+r+"h":"Water")+'</button><button id="cut" '+(s<3||o>0?"disabled":"")+">"+(o>0?"Cut in "+o+"h":"Take cutting")+'</button><button id="store">Store</button><button id="more">Details</button></div>',Si(e.type)&&(t.querySelector(".actions").insertAdjacentHTML("beforeend",'<button id="breedPlant"></button>'),M("breedPlant").textContent=Xi(e)?"Cross-pollinate":vo(e),M("breedPlant").onclick=()=>Bo(n)),t.querySelector(".actions").insertAdjacentHTML("beforebegin",'<label class="turnPlant">Turn <input type="range" min="0" max="360" step="any" id="plantAngle" aria-label="Turn plant"><output id="degrees" for="plantAngle"></output></label>'),uT(n,e,t),M("closeCard").before(bg(n)),M("nick").textContent=e.name||it[e.type][0],t.querySelector("progress").hidden=s===3,M("latin").textContent=(e.name?it[e.type][0]+" \xB7 ":"")+it[e.type][1],t.hidden=!1,A2(),M("closeCard").onclick=Ot,M("water").onclick=()=>{xt("water",{i:n,id:e.id}),Ot()},M("cut").onclick=()=>{Ot(),kh({op:"cut",i:n,id:e.id,type:e.type})},M("store").onclick=()=>{xt("store",{i:n,id:e.id}),Ot()},M("more").onclick=()=>ja(n)}function ja(n){let e=Se[n];if(!Ft||!e)return;let t=On(),i=Fn(e,t),s=Math.ceil((e.water+12*fn-t)/fn),r=e.cut?Math.ceil((e.cut+24*fn-t)/fn):0,o=sm(e,t),a=i<3?"Available when mature":r>0?"Next cutting in "+r+"h":"Take a cutting",c=["Sprout","Seedling","Young","Mature"][i];kn("plant",it[e.type][0],"<em>"+it[e.type][1]+'</em><div class="row"><span class="trait">'+Hs(e)+"</span><small>"+c+'</small></div><p id="lineage"></p><div class="row"><button class="green" id="water" type="button" '+(s>0?"disabled":"")+">"+(s>0?"Water in "+s+"h":i===3?"Water":"Water +6h")+'</button><button type="button" id="cut" '+(i<3||r>0?"disabled":"")+">"+a+'</button></div><div class="row"><label>Nickname<input id="label" maxlength="32" placeholder="Optional"></label><label>Pot<select id="pot">'+gr(e.type==="AirPlant_Stand"&&i>0?qd.slice(0,3):qd,e.color)+"</select></label></div><label>Note "+(e.author?"from "+Kt[e.author]:"")+'<textarea id="note" maxlength="160"></textarea></label><button class="green" id="save">Save changes</button><div class="row"><button type="button" id="focus">Close-up</button><button type="button" id="move">Move</button><button type="button" id="sell" class="danger">Sell for '+o+"</button></div>"),Si(e.type)&&(M("lineage").insertAdjacentHTML("afterend",'<button type="button" id="bloomDetails"></button>'),M("bloomDetails").insertAdjacentHTML("beforebegin",'<span class="trait">'+vo(e)+". Peak bloom in "+am(e).toLowerCase()+". "+(Mi[e.type]?Oh(e.type):"")+"</span>"),M("bloomDetails").textContent=Xi(e)?"Cross-pollinate":"Plan a cross",M("bloomDetails").onclick=()=>Bo(n),M("bloomDetails").insertAdjacentHTML("afterend","<details><summary>Genetics</summary>"+wc(e)+"</details>")),fr[e.type]&&Ie.querySelector("em").prepend(fr[e.type][3]+" \xB7 "),M("pageHeading").append(bg(n)),M("lineage").insertAdjacentHTML("afterend",'<span class="trait" id="protectedBy" hidden></span>'),Ry();let l=document.createElement("canvas");l.width=176,l.height=132,l.style.cssText="display:block;margin:auto;height:105px",M("pot").parentNode.parentNode.after(l);function u(){Ji({...e,color:M("pot").value},l,i)}M("pot").onchange=u,u(),M("lineage").textContent="Planted by "+Kt[e.by]+" on "+xg({written:e.born})+(e.last?`
Last watered by `+Kt[e.last]:"")+(e.parent?(e.parents?`
Crossed from `:`
Cutting from `)+e.parent+" (generation "+e.generation+")":""),i<3&&(M("lineage").textContent+=`
Next stage in `+Math.ceil([24,60,120][i]-(t-e.born)/fn-e.boost)+"h"),e.pos||(M("focus").hidden=!0,M("move").textContent="Place"),M("label").value=e.name,M("note").value=e.note||"";let d=(h,f={})=>{xt(h,{i:n,id:e.id,...f}),Ie.close()};Ie.querySelector("form").onsubmit=h=>{h.preventDefault(),d("label",{name:M("label").value,note:M("note").value,color:M("pot").value})},M("water").onclick=()=>d("water"),M("focus").onclick=()=>{Ie.close(),Y_(n)},M("move").onclick=()=>{ei={i:n,id:e.id},Ie.close(),$i(!0)},M("sell").onclick=()=>{confirm("Sell "+(e.name||it[e.type][0])+" for "+o+" coins?"+(e.note?" This also deletes the note.":""))&&d("sell",{quote:o})},M("cut").onclick=()=>kh({op:"cut",i:n,id:e.id,type:e.type})}var Da=null;function Py(){st==="A"&&!Oe.opened?(kn("letter","For Lauren",'<p>You can edit this letter until Lauren opens it.</p><textarea rows="10" maxlength="1600" id="message" required></textarea><button class="green" id="saveletter">Save letter</button><button type="button" id="preview">Preview gift</button>'),M("message").value=Da??Oe.letter,Ie.querySelector("form").onsubmit=n=>{if(n.preventDefault(),!M("message").value.trim())return alert("Please write a message first.");Da=M("message").value,xt("letter",{text:Da}),Ie.close()},M("preview").onclick=()=>{Da=M("message").value,Mg(Da)}):(vg(Oe.letter),M("enter").hidden=!0)}function vg(n){kn("letter","For Lauren",'<p id="messageBody"></p><button class="green" type="button" id="enter">Go inside</button>'),M("messageBody").textContent=n,st==="A"&&!Oe.opened?(M("enter").textContent="Back to letter",M("enter").onclick=Py):M("enter").onclick=()=>Ie.close()}function Mg(n){Nc="reveal",ng('<h2>For Lauren</h2><button id="parcel" type="button" aria-label="Unwrap your Christmas gift"><i></i></button><em>From Sam</em><button class="green" id="unwrap">Untie the ribbon</button>'),Ie.dataset.page="reveal",Ie.querySelector("form").onsubmit=e=>{e.preventDefault(),!M("unwrap").disabled&&(M("unwrap").disabled=!0,M("parcel").classList.add("unwrapped"),setTimeout(()=>{if(st==="B"){if(!Ft){Mg(Oe.letter);return}xt("unwrap")}else vg(n)},cn.matches?0:780))},M("parcel").onclick=()=>M("unwrap").click()}M("letter").onclick=()=>{Ft&&Py()};M("decor").onclick=()=>{Ft&&Fh()};M("count").onclick=()=>{Ft&&yg()};M("plant").onclick=()=>{Qt?$i(!1):Ft&&lg()};function dT(n,e){if(cn.matches||document.hidden)return;let t=Se[n].id,i=Se[e].id,s=document.createElement("div");s.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:20;overflow:hidden",s.innerHTML=`<svg width="100%" height="100%" stroke-linejoin="round" stroke-linecap="round" style="filter:drop-shadow(1px 3px 2px #321b1655)">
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
	</svg>`,document.body.append(s);let[r,o,a]=s.firstChild.children,c=h=>h&&Math.abs(h.z)<1&&h.x>18&&h.y>22&&h.x<innerWidth-18&&h.y<innerHeight-22,l=performance.now(),u=!1;function d(h){let f=h-l;if(f>1530||document.hidden||cn.matches){s.remove();return}let g=(O,H)=>ft((f-O)/(H-O),0,1),x=O=>O*O*(3-2*O),m=x(g(0,370)),p=x(g(385,510)),b=x(g(600,980)),v=Se[n]?.id===t&&km(n),y=Se[e]?.id===i&&km(e),T=c(v)?v.x:innerWidth*.5,P=c(v)?Math.max(88,v.y-12):innerHeight*.5,D=M("bag").getBoundingClientRect(),I=x(g(525,1430)),w=c(y)?y.x:D.x+D.width/2,R=c(y)?y.y:D.y+12,A=T>innerWidth*.67?-1:1,B=Math.min(1,innerWidth/420),_=(O,H)=>O.setAttribute("transform",H);o.style.opacity=m*(1-b),_(o,`translate(${T+A*(31+92*(1-m)+65*b)*B} ${P+6+38*(1-m)+54*b}) scale(${A*B} ${B}) rotate(${11+b*21})`);let E=23-25*p+10*b;_(o.children[0],"rotate("+-E+")"),_(o.children[1],"rotate("+E+")"),r.style.opacity=g(0,140)*(1-g(1310,1510));let L=Math.sin(Math.PI*I);_(r,`translate(${Pn(T,w,I)+A*24*L} ${Pn(P,R,I)-Math.min(125,P*.6)*L}) rotate(${-13*p+37*L}) scale(${B*(.7+.3*m-.57*I)})`),f>=480&&!u&&(u=!0,Se[n]?.id===t&&Za(sn.get(n),n,!0));let N=g(465,925);a.style.opacity=Math.sin(Math.PI*N),Array.from(a.children).forEach((O,H)=>{let j=12+N*(37+12*(H%3));_(O,`translate(${T+j*Math.cos(H*.898)} ${P+j*Math.sin(H*.898)-20*N}) scale(${1.2-N*.7})`)}),requestAnimationFrame(d)}requestAnimationFrame(d)}function hT(n){let e=Oe?.objects?.length??0,t=n.op==="arrange"?new Map(Oe?.objects.map(l=>[l.id,l])):null,i=Se[n.i],s=Oe?n.balance-Oe.balance:0,r=t&&n.objects.find(l=>l.pos&&t.get(l.id)?.pos?.join()!==l.pos.join())?.id;Ti&&["arrange","undo","redo"].includes(n.op)&&Ot(),wn&&["arrange","undo","redo","eraseMemo"].includes(n.op)&&Oa();let o=["cross","buy","cut"].includes(n.op)?n.plants.findIndex((l,u)=>l&&!Se[u]):-1,a=n.op==="move"?[n.i,Pr(n.plants[n.i].pos[0])?"Hung":"Placed"]:o>=0?[o,"Planted"]:null;n.op==="letter"&&(Da=null),Oe=n,Se=n.plants,pr=n.now-Date.now();for(let l of["undo","redo"])M(l).disabled=!Oe.turns?.[st]?.[l];["undo","redo"].includes(n.op)&&(Re&&n.by===st&&ki(),n.by===st&&Ot(),en((n.by===st?"You":Kt[n.by])+(n.op==="undo"?" undid a move":" redid a move"))),(n.op==="favourite"||n.op==="sell"||!n.op)&&Ry(),M("debug").hidden=st!=="A",Wt&&["store","move","rotate","sell"].includes(n.op)&&n.i===ot.data?.index&&To();let c=zm().filter(Na).length;if(M("noteBadge").hidden=!c,M("noteBadge").textContent=c,M("notes").title=c?c+" unread in Notebook":"Notebook",n.op==="writeMemo"&&n.by===st&&(Th=null),gn("notebook")&&Sc(),gn("readMemo")&&["editMemo","eraseMemo","arrange","undo","redo"].includes(n.op)){let l=zm().find(u=>u.id===Ty);l?_g(l):Sc()}if(gn("flowers")&&Mc(),n.op==="cross"&&n.by===st&&o>=0&&gn("breed")?cT(o):gn("breed")&&n.op!=="readMemo"&&Bo(Se.findIndex(l=>l?.id===Ga),!0),(!n.op||["writeMemo","eraseMemo","editMemo","order","arrange","debug","undo","redo"].includes(n.op))&&(Re&&!Re.draft&&!n.objects.some(l=>l.id===Re.id)&&ki(),Bh(r)),M("stored").textContent=Se.filter(l=>l&&!l.pos).length+Oe.objects.filter(l=>!l.pos).length,M("stored").hidden=M("stored").textContent==="0",gn("debug")){let l=["debugSpecies","debugGene"].map(u=>M(u)?.value);vc(),["debugSpecies","debugGene"].forEach((u,d)=>{M(u)&&l[d]&&(M(u).value=l[d])}),M("debugSpecies")?.onchange()}if(gn("decorGallery")&&n.debug&&(vy(),n.op==="debug"&&n.by===st&&n.objects.length>e)){let l=n.objects.at(-1);M("spawnStatus").textContent=bn[l.key][0]+" added to inventory."}if((gn("gallery")||gn("decorGallery"))&&!n.debug&&vc(),M("money").textContent=n.balance,st==="A"&&!n.opened?M("letter").title="Write letter":M("letter").removeAttribute("title"),st==="B"&&!n.opened&&(!gn("reveal")||M("unwrap")?.disabled&&!n.op)&&Mg(n.letter),gn("shop")&&lg(),gn("decor")&&(Fh(),n.op==="order"&&n.by===st)){let l=bn[n.bought.at(-1)];if(l){let u=document.createElement("div");u.setAttribute("role","status"),u.textContent=l[0]+" added to inventory.",M("wares").before(u)}}if(gn("journal")&&yg(),gn("bag")&&go(),Ie.open&&M("unwrap")&&st==="B"&&n.opened&&vg(n.letter),n.op==="cut"&&o>=0&&dT(n.i,o),s&&["buy","order","sell","visit"].includes(n.op)&&Y2(s),n.op==="water"&&sn.has(n.i)&&ug(sn.get(n.i),Se[n.i],n.now),n.op==="water"&&k2(n.i).catch(()=>en("Watered")),n.op&&n.op!=="readMemo"){let l=Se[n.i]||i,u=l?.name||it[l?.type]?.[0]||"a plant",d=t&&n.objects.find(g=>{let x=t.get(g.id);return x&&(!!x.pos!=!!g.pos||g.pos&&bs(x.pos[0])!==bs(g.pos[0]))}),h=n.op==="order"?bn[n.bought.at(-1)]?.[0]:null,f={cross:"grew a new sprout",writeMemo:"left a note",editMemo:"edited a note",eraseMemo:"removed a note",buy:"bought "+(Se[o]?Uh(Se[o]):"a plant"),cut:"took a cutting from "+u,sell:"sold "+u,move:"moved "+u,store:"put "+u+" in inventory",water:"watered "+u,label:"updated "+u,order:h?"bought "+h:null,arrange:d?(d.pos?"moved ":"stored ")+(d.key==="paper"?"a note":bn[d.key][0]):null,letter:"saved the Christmas letter",unwrap:"opened the gift"};if(n.by!==st&&Kt[n.by]&&f[n.op])en(Kt[n.by]+" "+f[n.op]);else if(n.by===st){let g={store:"Stored in inventory",buy:Se[o]?.pos?"":"Plant added to inventory",cut:Se[o]?.pos?"":"Cutting added to inventory",writeMemo:"Note placed",editMemo:"Note updated",eraseMemo:"Note removed",letter:"Letter saved",cross:Ie.open?"":"New sprout in inventory"};g[n.op]&&en(g[n.op])}}n.op==="visit"&&cn.matches&&en("+50 coins"),M("money").setAttribute("aria-label",n.balance+" shared coins"),(!n.op||n.op==="debug"||n.op==="visit")&&sg(),!n.op||["cross","arrange","debug","rotate","move","store","label","buy","cut","sell","undo","redo"].includes(n.op)?yh(a):n.op==="water"&&(Se[n.i]&&Fn(Se[n.i],n.now)!==Fn({...Se[n.i],boost:Se[n.i].boost-6},n.now)&&yh(),xs===n.i&&Ac(xs))}function gn(n){return Ie.open&&Nc===n}M("me").onclick=()=>{let n=wo(Yi);ng("<h2>"+Kt[st]+'\u2019s hand</h2><div class="row">'+["skin","cuff","cheek"].map(e=>"<label>"+e+'<input type="color" id="'+e+'" value="'+n[e]+'"></label>').join("")+'</div><label>Size<input type="range" id="size" min="32" max="96" value="'+n.size+'"></label><label>Float<input type="range" id="float" max="150" value="'+n.float+'"></label><label>Eyes<select id="eyes">'+gr(["dot","oval"],n.eyes)+'</select></label><p>Rest your hands together to hold hands. Press 5 to squeeze.</p><div class="row"><button type="button" id="out">Sign out</button>'+iy+'<button class="green">Save</button></div>',()=>{for(let e of["skin","cuff","cheek","eyes","size","float"])n[e]=["size","float"].includes(e)?+M(e).value:M(e).value;Ly(n),Tr.postMessage({kind:"hand",hand:n}),Ie.close()}),M("out").onclick=async()=>{try{await fetch(fh+"logout",Gm({method:"POST"}))}catch{}Tm()}};function Ly(n){Yi.hand=n,localStorage.setItem("glasshand"+st,JSON.stringify(n))}document.addEventListener("visibilitychange",()=>{!document.hidden&&Ft&&Tr.postMessage({kind:"hands"})});Ie.oncancel=n=>{(!st||Nc==="reveal"&&st==="B")&&n.preventDefault()};G_();Lc();async function Hm(){try{let n=await fetch(fh+"check",Gm({cache:"no-store"}));if(n.status===401)return Tm();if(!n.ok)throw Error();st=Vm=(await n.json()).id,Yi={name:Kt[st],visible:!0,hand:JSON.parse(localStorage.getItem("glasshand"+st)||"null")||{cuff:st==="A"?"#427c62":"#bc5870"}},Fa=new WebSocket(fh.replace(/^http/,"ws")+"live",ph()?["garden.v1","g1."+ph()]:[]),Fa.onclose=e=>{Ft=!1,dc(),M("status").textContent="Reconnecting\u2026",e.code===4001?Tm():setTimeout(Hm,2e3)},Fa.onmessage=e=>{let t=JSON.parse(e.data);t.kind==="state"?(Ft=!0,M("me").disabled=!1,hT(t)):t.kind==="hands"?t.hands?.[st]&&Ly(t.hands[st]):t.kind==="handerror"?en("Your hand couldn\u2019t be shared with the Picturehouse, so it\u2019s only saved on this device."):t.kind==="presence"?(lh=t.ids.includes(Vs()),lh||dc(),M("status").textContent=lh?Kt[Vs()]+" is here":"Just you"):t.kind==="error"?gn("breed")?(Bo(Se.findIndex(i=>i?.id===Ga),!0),M("pairHint").textContent=t.message):en(t.message||"That changed. Try again."):t.sender===Vs()&&(t.kind==="cursor"&&p2({...t,name:Kt[Vs()]}),t.kind==="gesture"&&g2(t),t.kind==="cursorleave"&&dc())}}catch{M("status").textContent="Reconnecting\u2026",setTimeout(Hm,5e3)}}Hm();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
