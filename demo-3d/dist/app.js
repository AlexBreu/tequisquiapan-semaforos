(()=>{var Kc="170",Yi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mf=0,Vh=1,bf=2;var nd=1,Qc=2,Xn=3,xi=0,je=1,We=2,gi=0,ys=1,Pa=2,Gh=3,Wh=4,Sf=5,Oi=100,wf=101,Ef=102,Tf=103,Af=104,Rf=200,Cf=201,Pf=202,If=203,Al=204,Rl=205,Lf=206,Df=207,Uf=208,Nf=209,Of=210,Ff=211,kf=212,Bf=213,zf=214,Cl=0,Pl=1,Il=2,Es=3,Ll=4,Dl=5,Ul=6,Nl=7,th=0,Hf=1,Vf=2,_i=0,Gf=1,Wf=2,Xf=3,eh=4,qf=5,Yf=6,Zf=7;var id=300,Ts=301,As=302,Ol=303,Fl=304,mo=306,kl=1e3,ki=1001,Bl=1002,on=1003,$f=1004;var Xr=1005;var In=1006,qo=1007;var Bi=1008;var $n=1009,sd=1010,rd=1011,pr=1012,nh=1013,Hi=1014,Ln=1015,Cr=1016,ih=1017,sh=1018,Rs=1020,ad=35902,od=1021,ld=1022,Mn=1023,cd=1024,hd=1025,Ms=1026,Cs=1027,rh=1028,ah=1029,ud=1030,oh=1031;var lh=1033,Ea=33776,Ta=33777,Aa=33778,Ra=33779,zl=35840,Hl=35841,Vl=35842,Gl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37808,Zl=37809,$l=37810,Jl=37811,jl=37812,Kl=37813,Ql=37814,tc=37815,ec=37816,nc=37817,ic=37818,sc=37819,rc=37820,ac=37821,Ca=36492,oc=36494,lc=36495,dd=36283,cc=36284,hc=36285,uc=36286;var Ia=2300,dc=2301,Yo=2302,Xh=2400,qh=2401,Yh=2402;var Jf=3200,jf=3201;var ch=0,Kf=1,mi="",Ze="srgb",Ns="srgb-linear",go="linear",oe="srgb";var Qi=7680;var Zh=519,Qf=512,tp=513,ep=514,fd=515,np=516,ip=517,sp=518,rp=519,fc=35044;var $h="300 es",Yn=2e3,La=2001,Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,bs=Math.PI/180,mr=180/Math.PI;function Dn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function hh(i,t){return(i%t+t)%t}function ap(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function op(i,t,e){return i!==t?(e-i)/(t-i):0}function hr(i,t,e){return(1-e)*i+e*t}function lp(i,t,e,n){return hr(i,t,1-Math.exp(-e*n))}function cp(i,t=1){return t-Math.abs(hh(i,t*2)-t)}function hp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function dp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fp(i,t){return i+Math.random()*(t-i)}function pp(i){return i*(.5-Math.random())}function mp(i){i!==void 0&&(Jh=i);let t=Jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gp(i){return i*bs}function _p(i){return i*mr}function xp(i){return(i&i-1)===0&&i!==0}function vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pd={DEG2RAD:bs,RAD2DEG:mr,generateUUID:Dn,clamp:Oe,euclideanModulo:hh,mapLinear:ap,inverseLerp:op,lerp:hr,damp:lp,pingpong:cp,smoothstep:hp,smootherstep:up,randInt:dp,randFloat:fp,randFloatSpread:pp,seededRandom:mp,degToRad:gp,radToDeg:_p,isPowerOfTwo:xp,ceilPowerOfTwo:vp,floorPowerOfTwo:yp,setQuaternionFromProperEuler:Mp,normalize:ae,denormalize:yn},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],M=s[1],b=s[4],y=s[7],O=s[2],R=s[5],P=s[8];return r[0]=a*x+o*M+l*O,r[3]=a*g+o*b+l*R,r[6]=a*p+o*y+l*P,r[1]=c*x+h*M+u*O,r[4]=c*g+h*b+u*R,r[7]=c*p+h*y+u*P,r[2]=d*x+f*M+m*O,r[5]=d*g+f*b+m*R,r[8]=d*p+f*y+m*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zo.makeScale(t,e)),this}rotate(t){return this.premultiply(Zo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zo=new Vt;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bp(){let i=Da("canvas");return i.style.display="block",i}var jh={};function lr(i){i in jh||(jh[i]=!0,console.warn(i))}function Sp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ep(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=Ss(i.r),i.g=Ss(i.g),i.b=Ss(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?go:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kh=[.64,.33,.3,.6,.15,.06],Qh=[.2126,.7152,.0722],tu=[.3127,.329],eu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Ns]:{primaries:Kh,whitePoint:tu,transfer:go,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:Qh,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:Kh,whitePoint:tu,transfer:oe,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:Qh,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}});var ts,pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=Da("canvas")),ts.width=t.width,ts.height=t.height;let n=ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tp=0,Ua=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Dn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($o(s[a].image)):r.push($o(s[a]))}else r=$o(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $o(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ap=0,Ke=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ki,s=ki,r=In,a=Bi,o=Mn,l=$n,c=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Dn(),this.name="",this.source=new Ua(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kl:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kl:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=id;Ke.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,O=(p+1)/2,R=(h+d)/4,P=(u+x)/4,U=(m+g)/4;return b>y&&b>O?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=P/n):y>O?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=U/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=P/r,s=U/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ua(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends mc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==m){let g=1-o,p=l*d+c*f+h*m+u*x,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let O=Math.sqrt(b),R=Math.atan2(O,p*M);g=Math.sin(g*R)/O,o=Math.sin(o*R)/O}let y=o*M;if(l=l*g+d*y,c=c*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-o){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*f-c*d,t[e+1]=l*m+h*d+c*u-o*f,t[e+2]=c*m+h*f+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new I,iu=new bn,Kn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),Yr.subVectors(this.max,Ks),es.subVectors(t.a,Ks),ns.subVectors(t.b,Ks),is.subVectors(t.c,Ks),ci.subVectors(ns,es),hi.subVectors(is,ns),Ci.subVectors(es,is);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ci.y,Ci.x,0];return!jo(e,es,ns,is,Yr)||(e=[1,0,0,0,1,0,0,0,1],!jo(e,es,ns,is,Yr))?!1:(Zr.crossVectors(ci,hi),e=[Zr.x,Zr.y,Zr.z],jo(e,es,ns,is,Yr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zn=[new I,new I,new I,new I,new I,new I,new I,new I],gn=new I,qr=new Kn,es=new I,ns=new I,is=new I,ci=new I,hi=new I,Ci=new I,Ks=new I,Yr=new I,Zr=new I,Pi=new I;function jo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Rp=new Kn,Qs=new I,Ko=new I,vi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Ko)),this.expandByPoint(Qs.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new I,Qo=new I,$r=new I,ui=new I,tl=new I,Jr=new I,el=new I,Ps=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qo.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=ui.dot(this.direction),l=-ui.dot($r),c=ui.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qo).addScaledVector($r,d),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){tl.subVectors(e,t),Jr.subVectors(n,t),el.crossVectors(tl,Jr);let a=this.direction.dot(el),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,t);let l=o*this.direction.dot(Jr.crossVectors(ui,Jr));if(l<0)return null;let c=o*this.direction.dot(tl.cross(ui));if(c<0||l+c>a)return null;let h=-o*ui.dot(el);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=m+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d+x*o,e[4]=m*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,m=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Pp)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),di.crossVectors(n,rn),di.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),di.crossVectors(n,rn)),di.normalize(),jr.crossVectors(rn,di),s[0]=di.x,s[4]=jr.x,s[8]=rn.x,s[1]=di.y,s[5]=jr.y,s[9]=rn.y,s[2]=di.z,s[6]=jr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],b=n[7],y=n[11],O=n[15],R=s[0],P=s[4],U=s[8],E=s[12],S=s[1],N=s[5],$=s[9],X=s[13],K=s[2],at=s[6],et=s[10],ft=s[14],Q=s[3],vt=s[7],yt=s[11],Rt=s[15];return r[0]=a*R+o*S+l*K+c*Q,r[4]=a*P+o*N+l*at+c*vt,r[8]=a*U+o*$+l*et+c*yt,r[12]=a*E+o*X+l*ft+c*Rt,r[1]=h*R+u*S+d*K+f*Q,r[5]=h*P+u*N+d*at+f*vt,r[9]=h*U+u*$+d*et+f*yt,r[13]=h*E+u*X+d*ft+f*Rt,r[2]=m*R+x*S+g*K+p*Q,r[6]=m*P+x*N+g*at+p*vt,r[10]=m*U+x*$+g*et+p*yt,r[14]=m*E+x*X+g*ft+p*Rt,r[3]=M*R+b*S+y*K+O*Q,r[7]=M*P+b*N+y*at+O*vt,r[11]=M*U+b*$+y*et+O*yt,r[15]=M*E+b*X+y*ft+O*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+g*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*c-x*d*c+x*l*f-o*g*f-u*l*p+o*d*p,b=m*d*c-h*g*c-m*l*f+a*g*f+h*l*p-a*d*p,y=h*x*c-m*u*c+m*o*f-a*x*f-h*o*p+a*u*p,O=m*u*l-h*x*l-m*o*d+a*x*d+h*o*g-a*u*g,R=e*M+n*b+s*y+r*O;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/R;return t[0]=M*P,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*P,t[2]=(o*g*r-x*l*r+x*s*c-n*g*c-o*s*p+n*l*p)*P,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*P,t[4]=b*P,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*P,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*p-e*l*p)*P,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*P,t[8]=y*P,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*P,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*P,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*P,t[12]=O*P,t[13]=(h*x*s-m*u*s+m*n*d-e*x*d-h*n*g+e*u*g)*P,t[14]=(m*o*s-a*x*s-m*n*l+e*x*l+a*n*g-e*o*g)*P,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,x=a*h,g=a*u,p=o*u,M=l*c,b=l*h,y=l*u,O=n.x,R=n.y,P=n.z;return s[0]=(1-(x+p))*O,s[1]=(f+y)*O,s[2]=(m-b)*O,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+p))*R,s[6]=(g+M)*R,s[7]=0,s[8]=(m+b)*P,s[9]=(g-M)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ss.set(s[0],s[1],s[2]).length(),a=ss.set(s[4],s[5],s[6]).length(),o=ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let c=1/r,h=1/a,u=1/o;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,m;if(o===Yn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===La)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,f=(n+s)*h,m,x;if(o===Yn)m=(a+r)*u,x=-2*u;else if(o===La)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ss=new I,_n=new ue,Cp=new I(0,0,0),Pp=new I(1,1,1),di=new I,jr=new I,rn=new I,su=new ue,ru=new bn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,au=new I,rs=new bn,Vn=new ue,Kr=new I,tr=new I,Lp=new I,Dp=new bn,ou=new I(1,0,0),lu=new I(0,1,0),cu=new I(0,0,1),hu={type:"added"},Up={type:"removed"},as={type:"childadded",child:null},nl={type:"childremoved",child:null},Ce=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Sn,n=new bn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Vt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(tr,Kr,this.up):Vn.lookAt(Kr,tr,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(Vn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),as.child=t,this.dispatchEvent(as),as.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Up),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),as.child=t,this.dispatchEvent(as),as.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,t,Lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new I(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new I,Gn=new I,il=new I,Wn=new I,os=new I,ls=new I,uu=new I,sl=new I,rl=new I,al=new I,ol=new Se,ll=new Se,cl=new Se,qn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Gn.subVectors(n,e),il.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Gn),l=xn.dot(il),c=Gn.dot(Gn),h=Gn.dot(il),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ol,r.x),a.addScaledVector(ll,r.y),a.addScaledVector(cl,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Gn.subVectors(t,e),xn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),xn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;os.subVectors(s,n),ls.subVectors(r,n),sl.subVectors(t,n);let l=os.dot(sl),c=ls.dot(sl);if(l<=0&&c<=0)return e.copy(n);rl.subVectors(t,s);let h=os.dot(rl),u=ls.dot(rl);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(os,a);al.subVectors(t,r);let f=os.dot(al),m=ls.dot(al);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(ls,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return uu.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(uu,o);let p=1/(g+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=hh(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hl(a,r,t+1/3),this.g=hl(a,r,t),this.b=hl(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=gd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Kt.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Oe(Ge.r*255,0,255))*65536+Math.round(Oe(Ge.g*255,0,255))*256+Math.round(Oe(Ge.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Ze){Kt.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Qr);let n=hr(fi.h,Qr.h,e),s=hr(fi.s,Qr.s,e),r=hr(fi.l,Qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new kt;kt.NAMES=gd;var Np=0,Un=class extends Jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Dn(),this.name="",this.blending=ys,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Rl,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Al&&(n.blendSrc=this.blendSrc),this.blendDst!==Rl&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xe=class extends Un{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new I,ta=new mt,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}};var Fa=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ka=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Op=0,hn=new ue,ul=new Ce,cs=new I,an=new Kn,er=new Kn,Ne=new I,Me=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?ka:Fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(an.min,er.min),an.expandByPoint(Ne),Ne.addVectors(an.max,er.max),an.expandByPoint(Ne)):(an.expandByPoint(er.min),an.expandByPoint(er.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ne.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(t,c),Ne.add(cs)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new I,l[U]=new I;let c=new I,h=new I,u=new I,d=new mt,f=new mt,m=new mt,x=new I,g=new I;function p(U,E,S){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),f.sub(d),m.sub(d);let N=1/(f.x*m.y-m.x*f.y);isFinite(N)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(N),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(N),o[U].add(x),o[E].add(x),o[S].add(x),l[U].add(g),l[E].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let U=0,E=M.length;U<E;++U){let S=M[U],N=S.start,$=S.count;for(let X=N,K=N+$;X<K;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let b=new I,y=new I,O=new I,R=new I;function P(U){O.fromBufferAttribute(s,U),R.copy(O);let E=o[U];b.copy(E),b.sub(O.multiplyScalar(O.dot(E))).normalize(),y.crossVectors(R,E);let N=y.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,N)}for(let U=0,E=M.length;U<E;++U){let S=M[U],N=S.start,$=S.count;for(let X=N,K=N+$;X<K;X+=3)P(t.getX(X+0)),P(t.getX(X+1)),P(t.getX(X+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new _e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new ue,Ii=new Ps,ea=new vi,fu=new I,na=new I,ia=new I,sa=new I,dl=new I,ra=new I,pu=new I,aa=new I,$t=class extends Ce{constructor(t=new Me,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(dl.fromBufferAttribute(u,t),a?ra.addScaledVector(dl,h):ra.addScaledVector(dl.sub(e),h))}e.add(ra)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(ea.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(ea,fu)===null||Ii.origin.distanceToSquared(fu)>(t.far-t.near)**2))&&(du.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,O=b;y<O;y+=3){let R=o.getX(y),P=o.getX(y+1),U=o.getX(y+2);s=oa(this,p,t,n,c,h,u,R,P,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=oa(this,a,t,n,c,h,u,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,O=b;y<O;y+=3){let R=y,P=y+1,U=y+2;s=oa(this,p,t,n,c,h,u,R,P,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let M=g,b=g+1,y=g+2;s=oa(this,a,t,n,c,h,u,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fp(i,t,e,n,s,r,a,o){let l;if(t.side===je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xi,o),l===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:i}}function oa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,sa);let h=Fp(i,t,e,n,na,ia,sa,pu);if(h){let u=new I;qn.getBarycoord(pu,na,ia,sa,u),s&&(h.uv=qn.getInterpolatedAttribute(s,o,l,c,u,new mt)),r&&(h.uv1=qn.getInterpolatedAttribute(r,o,l,c,u,new mt)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};qn.getNormal(na,ia,sa,d.normal),h.face=d,h.barycoord=u}return h}var Fe=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function m(x,g,p,M,b,y,O,R,P,U,E){let S=y/P,N=O/U,$=y/2,X=O/2,K=R/2,at=P+1,et=U+1,ft=0,Q=0,vt=new I;for(let yt=0;yt<et;yt++){let Rt=yt*N-X;for(let Xt=0;Xt<at;Xt++){let se=Xt*S-$;vt[x]=se*M,vt[g]=Rt*b,vt[p]=K,c.push(vt.x,vt.y,vt.z),vt[x]=0,vt[g]=0,vt[p]=R>0?1:-1,h.push(vt.x,vt.y,vt.z),u.push(Xt/P),u.push(1-yt/U),ft+=1}}for(let yt=0;yt<U;yt++)for(let Rt=0;Rt<P;Rt++){let Xt=d+Rt+at*yt,se=d+Rt+at*(yt+1),tt=d+(Rt+1)+at*(yt+1),ht=d+(Rt+1)+at*yt;l.push(Xt,se,ht),l.push(se,tt,ht),Q+=6}o.addGroup(f,Q,E),f+=Q,d+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Is(i[e]);for(let s in n)t[s]=n[s]}return t}function kp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _d(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Bp={clone:Is,merge:Ye},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends Un{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ba=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new I,mu=new mt,gu=new mt,$e=class extends Ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,mu,gu),e.subVectors(gu,mu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hs=-90,us=1,_c=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(hs,us,t,e);s.layers=this.layers,this.add(s);let r=new $e(hs,us,t,e);r.layers=this.layers,this.add(r);let a=new $e(hs,us,t,e);a.layers=this.layers,this.add(a);let o=new $e(hs,us,t,e);o.layers=this.layers,this.add(o);let l=new $e(hs,us,t,e);l.layers=this.layers,this.add(l);let c=new $e(hs,us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===La)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},za=class extends Ke{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ts,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xc=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new za(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fe(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:gi});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===Bi&&(e.minFilter=In),new _c(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},fl=new I,Vp=new I,Gp=new Vt,vn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=fl.subVectors(n,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(fl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Gp.getNormalMatrix(t),s=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new vi,la=new I,gr=class{constructor(t=new vn,e=new vn,n=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],x=s[10],g=s[11],p=s[12],M=s[13],b=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,g-f,y-p).normalize(),n[1].setComponents(l+r,d+c,g+f,y+p).normalize(),n[2].setComponents(l+a,d+h,g+m,y+M).normalize(),n[3].setComponents(l-a,d-h,g-m,y-M).normalize(),n[4].setComponents(l-o,d-u,g-x,y-b).normalize(),e===Yn)n[5].setComponents(l+o,d+u,g+x,y+b).normalize();else if(e===La)n[5].setComponents(o,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yi=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let M=p*d-a;for(let b=0;b<c;b++){let y=b*u-r;m.push(y,-M,0),x.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,y=M+c*(p+1),O=M+1+c*(p+1),R=M+1+c*p;f.push(b,y,R),f.push(y,O,R)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jp=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gm=`vec3 transformedNormal = objectNormal;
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
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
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
}`,Dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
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
#endif`,Gm=`struct PhysicalMaterial {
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
}`,Wm=`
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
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
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ym=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C0=`float getShadowMask() {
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,_1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,M1=`uniform vec3 color;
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
}`,b1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:$p,alphatest_pars_fragment:Jp,aomap_fragment:jp,aomap_pars_fragment:Kp,batching_pars_vertex:Qp,batching_vertex:tm,begin_vertex:em,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:dm,color_vertex:fm,common:pm,cube_uv_reflection_fragment:mm,defaultnormal_vertex:gm,displacementmap_pars_vertex:_m,displacementmap_vertex:xm,emissivemap_fragment:vm,emissivemap_pars_fragment:ym,colorspace_fragment:Mm,colorspace_pars_fragment:bm,envmap_fragment:Sm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Em,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:Fm,envmap_vertex:Am,fog_vertex:Rm,fog_pars_vertex:Cm,fog_fragment:Pm,fog_pars_fragment:Im,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Dm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Nm,lights_pars_begin:Om,lights_toon_fragment:km,lights_toon_pars_fragment:Bm,lights_phong_fragment:zm,lights_phong_pars_fragment:Hm,lights_physical_fragment:Vm,lights_physical_pars_fragment:Gm,lights_fragment_begin:Wm,lights_fragment_maps:Xm,lights_fragment_end:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Zm,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Jm,map_fragment:jm,map_pars_fragment:Km,map_particle_fragment:Qm,map_particle_pars_fragment:t0,metalnessmap_fragment:e0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:a0,morphtarget_vertex:o0,normal_fragment_begin:l0,normal_fragment_maps:c0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:d0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:_0,opaque_fragment:x0,packing:v0,premultiplied_alpha_fragment:y0,project_vertex:M0,dithering_fragment:b0,dithering_pars_fragment:S0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:R0,shadowmask_pars_fragment:C0,skinbase_vertex:P0,skinning_pars_vertex:I0,skinning_vertex:L0,skinnormal_vertex:D0,specularmap_fragment:U0,specularmap_pars_fragment:N0,tonemapping_fragment:O0,tonemapping_pars_fragment:F0,transmission_fragment:k0,transmission_pars_fragment:B0,uv_pars_fragment:z0,uv_pars_vertex:H0,uv_vertex:V0,worldpos_vertex:G0,background_vert:W0,background_frag:X0,backgroundCube_vert:q0,backgroundCube_frag:Y0,cube_vert:Z0,cube_frag:$0,depth_vert:J0,depth_frag:j0,distanceRGBA_vert:K0,distanceRGBA_frag:Q0,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:a1,meshlambert_frag:o1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:d1,meshphong_frag:f1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:_1,points_vert:x1,points_frag:v1,shadow_vert:y1,shadow_frag:M1,sprite_vert:b1,sprite_frag:S1},_t={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Pn={basic:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new kt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ye([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ye([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ye([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new kt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ye([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ye([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ye([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ye([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ye([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ye([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ye([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ye([_t.lights,_t.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Pn.physical={uniforms:Ye([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var ca={r:0,b:0,g:0},Di=new Sn,w1=new ue;function E1(i,t,e,n,s,r,a){let o=new kt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function m(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function x(M){let b=!1,y=m(M);y===null?p(o,l):y&&y.isColor&&(p(y,1),b=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,b){let y=m(b);y&&(y.isCubeTexture||y.mapping===mo)?(h===void 0&&(h=new $t(new Fe(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Is(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(b.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(w1.makeRotationFromEuler(Di)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==oe,(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $t(new yi(2,2),new Nn({name:"BackgroundMaterial",uniforms:Is(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,b){M.getRGB(ca,_d(i)),n.buffers.color.setClear(ca.r,ca.g,ca.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:g}}function T1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(S,N,$,X,K){let at=!1,et=u(X,$,N);r!==et&&(r=et,c(r.object)),at=f(S,X,$,K),at&&m(S,X,$,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,y(S,N,$,X),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,N,$){let X=$.wireframe===!0,K=n[S.id];K===void 0&&(K={},n[S.id]=K);let at=K[N.id];at===void 0&&(at={},K[N.id]=at);let et=at[X];return et===void 0&&(et=d(l()),at[X]=et),et}function d(S){let N=[],$=[],X=[];for(let K=0;K<e;K++)N[K]=0,$[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:$,attributeDivisors:X,object:S,attributes:{},index:null}}function f(S,N,$,X){let K=r.attributes,at=N.attributes,et=0,ft=$.getAttributes();for(let Q in ft)if(ft[Q].location>=0){let yt=K[Q],Rt=at[Q];if(Rt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),yt===void 0||yt.attribute!==Rt||Rt&&yt.data!==Rt.data)return!0;et++}return r.attributesNum!==et||r.index!==X}function m(S,N,$,X){let K={},at=N.attributes,et=0,ft=$.getAttributes();for(let Q in ft)if(ft[Q].location>=0){let yt=at[Q];yt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));let Rt={};Rt.attribute=yt,yt&&yt.data&&(Rt.data=yt.data),K[Q]=Rt,et++}r.attributes=K,r.attributesNum=et,r.index=X}function x(){let S=r.newAttributes;for(let N=0,$=S.length;N<$;N++)S[N]=0}function g(S){p(S,0)}function p(S,N){let $=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;$[S]=1,X[S]===0&&(i.enableVertexAttribArray(S),X[S]=1),K[S]!==N&&(i.vertexAttribDivisor(S,N),K[S]=N)}function M(){let S=r.newAttributes,N=r.enabledAttributes;for(let $=0,X=N.length;$<X;$++)N[$]!==S[$]&&(i.disableVertexAttribArray($),N[$]=0)}function b(S,N,$,X,K,at,et){et===!0?i.vertexAttribIPointer(S,N,$,K,at):i.vertexAttribPointer(S,N,$,X,K,at)}function y(S,N,$,X){x();let K=X.attributes,at=$.getAttributes(),et=N.defaultAttributeValues;for(let ft in at){let Q=at[ft];if(Q.location>=0){let vt=K[ft];if(vt===void 0&&(ft==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),ft==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),vt!==void 0){let yt=vt.normalized,Rt=vt.itemSize,Xt=t.get(vt);if(Xt===void 0)continue;let se=Xt.buffer,tt=Xt.type,ht=Xt.bytesPerElement,St=tt===i.INT||tt===i.UNSIGNED_INT||vt.gpuType===nh;if(vt.isInterleavedBufferAttribute){let xt=vt.data,Ut=xt.stride,Ft=vt.offset;if(xt.isInstancedInterleavedBuffer){for(let zt=0;zt<Q.locationSize;zt++)p(Q.location+zt,xt.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let zt=0;zt<Q.locationSize;zt++)g(Q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let zt=0;zt<Q.locationSize;zt++)b(Q.location+zt,Rt/Q.locationSize,tt,yt,Ut*ht,(Ft+Rt/Q.locationSize*zt)*ht,St)}else{if(vt.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)p(Q.location+xt,vt.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let xt=0;xt<Q.locationSize;xt++)g(Q.location+xt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let xt=0;xt<Q.locationSize;xt++)b(Q.location+xt,Rt/Q.locationSize,tt,yt,Rt*ht,Rt/Q.locationSize*xt*ht,St)}}else if(et!==void 0){let yt=et[ft];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(Q.location,yt);break;case 3:i.vertexAttrib3fv(Q.location,yt);break;case 4:i.vertexAttrib4fv(Q.location,yt);break;default:i.vertexAttrib1fv(Q.location,yt)}}}}M()}function O(){U();for(let S in n){let N=n[S];for(let $ in N){let X=N[$];for(let K in X)h(X[K].object),delete X[K];delete N[$]}delete n[S]}}function R(S){if(n[S.id]===void 0)return;let N=n[S.id];for(let $ in N){let X=N[$];for(let K in X)h(X[K].object),delete X[K];delete N[$]}delete n[S.id]}function P(S){for(let N in n){let $=n[N];if($[S.id]===void 0)continue;let X=$[S.id];for(let K in X)h(X[K].object),delete X[K];delete $[S.id]}}function U(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:E,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function A1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function R1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Mn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let U=P===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==$n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ln&&!U)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=m>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:O,maxSamples:R}}function C1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new vn,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,b=M*4,y=p.clippingState||null;l.value=y,y=h(m,d,b,f);for(let O=0;O!==b;++O)y[O]=e[O];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function P1(i){let t=new WeakMap;function e(a,o){return o===Ol?a.mapping=Ts:o===Fl&&(a.mapping=As),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ol||o===Fl)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new xc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ha=class extends Ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xs=4,_u=[.125,.215,.35,.446,.526,.582],Fi=20,pl=new Ha,xu=new kt,ml=null,gl=0,_l=0,xl=!1,Ni=(1+Math.sqrt(5))/2,ds=1/Ni,vu=[new I(-Ni,ds,0),new I(Ni,ds,0),new I(-ds,0,Ni),new I(ds,0,Ni),new I(0,Ni,-ds),new I(0,Ni,ds),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Va=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ml,gl,_l),this._renderer.xr.enabled=xl,t.scissorTest=!1,ha(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ml=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),xl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Cr,format:Mn,colorSpace:Ns,depthBuffer:!1},s=yu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=I1(r)),this._blurMaterial=L1(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,pl)}_sceneToCubeUV(t,e,n,s){let o=new $e(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(xu),h.toneMapping=_i,h.autoClear=!1;let f=new xe({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new $t(new Fe,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(xu),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;ha(s,M*b,p>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ts||t.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ha(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,pl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=vu[(s-r-1)%vu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);let p=[],M=0;for(let P=0;P<Fi;++P){let U=P/x,E=Math.exp(-U*U/2);p.push(E),P===0?M+=E:P<g&&(M+=2*E)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=m,d.mipInt.value=b-n;let y=this._sizeLods[s],O=3*y*(s>b-xs?s-b+xs:0),R=4*(this._cubeSize-y);ha(e,O,R,3*y,2*y),l.setRenderTarget(e),l.render(u,pl)}};function I1(i){let t=[],e=[],n=[],s=i,r=i-xs+1+_u.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-xs?l=_u[a-i+xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*f),b=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let R=0;R<f;R++){let P=R%3*2/3-1,U=R>2?0:-1,E=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];M.set(E,x*m*R),b.set(d,g*m*R);let S=[R,R,R,R,R,R];y.set(S,p*m*R)}let O=new Me;O.setAttribute("position",new _e(M,x)),O.setAttribute("uv",new _e(b,g)),O.setAttribute("faceIndex",new _e(y,p)),t.push(O),s>xs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yu(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ha(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function L1(i,t,e){let n=new Float32Array(Fi),s=new I(0,1,0);return new Nn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Mu(){return new Nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function bu(){return new Nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function D1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ol||l===Fl,h=l===Ts||l===As;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Va(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Va(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function U1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function N1(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let x=d.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let b=0,y=M.length;b<y;b+=3){let O=M[b+0],R=M[b+1],P=M[b+2];d.push(O,R,R,P,P,O)}}else if(m!==void 0){let M=m.array;x=m.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let O=b+0,R=b+1,P=b+2;d.push(O,R,R,P,P,O)}}else return;let g=new(md(d)?ka:Fa)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function O1(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*x[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function F1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k1(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let E=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),m===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,O=1;y>t.maxTextureSize&&(O=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*O*4*u),P=new Na(R,y,O,u);P.type=Ln,P.needsUpdate=!0;let U=b*4;for(let S=0;S<u;S++){let N=g[S],$=p[S],X=M[S],K=y*O*4*S;for(let at=0;at<N.count;at++){let et=at*U;f===!0&&(s.fromBufferAttribute(N,at),R[K+et+0]=s.x,R[K+et+1]=s.y,R[K+et+2]=s.z,R[K+et+3]=0),m===!0&&(s.fromBufferAttribute($,at),R[K+et+4]=s.x,R[K+et+5]=s.y,R[K+et+6]=s.z,R[K+et+7]=0),x===!0&&(s.fromBufferAttribute(X,at),R[K+et+8]=s.x,R[K+et+9]=s.y,R[K+et+10]=s.z,R[K+et+11]=X.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new mt(y,O)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function B1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ga=class extends Ke{constructor(t,e,n,s,r,a,o,l,c,h=Ms){if(h!==Ms&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ms&&(n=Hi),n===void 0&&h===Cs&&(n=Rs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vd=new Ke,Su=new Ga(1,1),yd=new Na,Md=new gc,bd=new za,wu=[],Eu=[],Tu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=wu[s];if(r===void 0&&(r=new Float32Array(s),wu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _o(i,t){let e=Eu[t];e===void 0&&(e=new Int32Array(t),Eu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Ru.set(n),i.uniformMatrix2fv(this.addr,!1,Ru),Ie(e,n)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Au.set(n),i.uniformMatrix3fv(this.addr,!1,Au),Ie(e,n)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Ie(e,n)}}function Y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function J1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function j1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Su.compareFunction=fd,r=Su):r=vd,e.setTexture2D(t||r,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Md,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bd,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yd,s)}function rg(i){switch(i){case 5126:return z1;case 35664:return H1;case 35665:return V1;case 35666:return G1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return $1;case 35669:case 35673:return J1;case 5125:return j1;case 36294:return K1;case 36295:return Q1;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(i,t){i.uniform1fv(this.addr,t)}function og(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function lg(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function cg(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function hg(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ug(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dg(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fg(i,t){i.uniform1iv(this.addr,t)}function pg(i,t){i.uniform2iv(this.addr,t)}function mg(i,t){i.uniform3iv(this.addr,t)}function gg(i,t){i.uniform4iv(this.addr,t)}function _g(i,t){i.uniform1uiv(this.addr,t)}function xg(i,t){i.uniform2uiv(this.addr,t)}function vg(i,t){i.uniform3uiv(this.addr,t)}function yg(i,t){i.uniform4uiv(this.addr,t)}function Mg(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||vd,r[a])}function bg(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Md,r[a])}function Sg(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||bd,r[a])}function wg(i,t,e){let n=this.cache,s=t.length,r=_o(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yd,r[a])}function Eg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return xg;case 36295:return vg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}var vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},vl=/(\w+)(\])?(\[|\.)?/g;function Cu(i,t){i.seq.push(t),i.map[t.id]=t}function Tg(i,t,e){let n=i.name,s=n.length;for(vl.lastIndex=0;;){let r=vl.exec(n),a=vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(e,c===void 0?new vc(o,i,t):new yc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Mc(o),Cu(e,u)),e=u}}}var ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Tg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Pu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ag=37297,Rg=0;function Cg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Iu=new Vt;function Pg(i){Kt._getMatrix(Iu,Kt.workingColorSpace,i);let t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Lu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cg(i.getShaderSource(t),a)}else return s}function Ig(i,t){let e=Pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lg(i,t){let e;switch(t){case Gf:e="Linear";break;case Wf:e="Reinhard";break;case Xf:e="Cineon";break;case eh:e="ACESFilmic";break;case Yf:e="AgX";break;case Zf:e="Neutral";break;case qf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ua=new I;function Dg(){Kt.getLuminanceCoefficients(ua);let i=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Ng(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function cr(i){return i!==""}function Du(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(i){return i.replace(Fg,Bg)}var kg=new Map;function Bg(i,t){let e=Wt[t];if(e===void 0){let n=kg.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bc(e)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nu(i){return i.replace(zg,Hg)}function Hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ou(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function Gg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ts:case As:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case As:t="ENVMAP_MODE_REFRACTION";break}return t}function Xg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case Hf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function qg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Yg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Vg(e),c=Gg(e),h=Wg(e),u=Xg(e),d=qg(e),f=Ug(e),m=Ng(r),x=s.createProgram(),g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(cr).join(`
`),p.length>0&&(p+=`
`)):(g=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),p=[Ou(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Wt.tonemapping_pars_fragment:"",e.toneMapping!==_i?Lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=bc(a),a=Du(a,e),a=Uu(a,e),o=bc(o),o=Du(o,e),o=Uu(o,e),a=Nu(a),o=Nu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+g+a,y=M+p+o,O=Pu(s,s.VERTEX_SHADER,b),R=Pu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,O),s.attachShader(x,R),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(N){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(x).trim(),X=s.getShaderInfoLog(O).trim(),K=s.getShaderInfoLog(R).trim(),at=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,O,R);else{let ft=Lu(s,O,"vertex"),Q=Lu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+ft+`
`+Q)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(X===""||K==="")&&(et=!1);et&&(N.diagnostics={runnable:at,programLog:$,vertexShader:{log:X,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(O),s.deleteShader(R),U=new ws(s,x),E=Og(s,x)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Ag)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=R,this}var Zg=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wc(t),e.set(t,n)),n}},wc=class{constructor(t){this.id=Zg++,this.code=t,this.usedTimes=0}};function $g(i,t,e,n,s,r,a){let o=new Oa,l=new Sc,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,S,N,$,X){let K=$.fog,at=X.geometry,et=E.isMeshStandardMaterial?$.environment:null,ft=(E.isMeshStandardMaterial?e:t).get(E.envMap||et),Q=ft&&ft.mapping===mo?ft.image.height:null,vt=m[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let yt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Rt=yt!==void 0?yt.length:0,Xt=0;at.morphAttributes.position!==void 0&&(Xt=1),at.morphAttributes.normal!==void 0&&(Xt=2),at.morphAttributes.color!==void 0&&(Xt=3);let se,tt,ht,St;if(vt){let Dt=Pn[vt];se=Dt.vertexShader,tt=Dt.fragmentShader}else se=E.vertexShader,tt=E.fragmentShader,l.update(E),ht=l.getVertexShaderID(E),St=l.getFragmentShaderID(E);let xt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Ft=X.isInstancedMesh===!0,zt=X.isBatchedMesh===!0,he=!!E.map,Yt=!!E.matcap,jt=!!ft,z=!!E.aoMap,ze=!!E.lightMap,Gt=!!E.bumpMap,Zt=!!E.normalMap,T=!!E.displacementMap,C=!!E.emissiveMap,L=!!E.metalnessMap,v=!!E.roughnessMap,_=E.anisotropy>0,A=E.clearcoat>0,B=E.dispersion>0,k=E.iridescence>0,F=E.sheen>0,q=E.transmission>0,W=_&&!!E.anisotropyMap,nt=A&&!!E.clearcoatMap,it=A&&!!E.clearcoatNormalMap,J=A&&!!E.clearcoatRoughnessMap,st=k&&!!E.iridescenceMap,ut=k&&!!E.iridescenceThicknessMap,ot=F&&!!E.sheenColorMap,dt=F&&!!E.sheenRoughnessMap,Pt=!!E.specularMap,Ot=!!E.specularColorMap,Lt=!!E.specularIntensityMap,D=q&&!!E.transmissionMap,gt=q&&!!E.thicknessMap,j=!!E.gradientMap,rt=!!E.alphaMap,G=E.alphaTest>0,ct=!!E.alphaHash,wt=!!E.extensions,re=_i;E.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(re=i.toneMapping);let we={shaderID:vt,shaderType:E.type,shaderName:E.name,vertexShader:se,fragmentShader:tt,defines:E.defines,customVertexShaderID:ht,customFragmentShaderID:St,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:zt,batchingColor:zt&&X._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&X.instanceColor!==null,instancingMorph:Ft&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:Ns,alphaToCoverage:!!E.alphaToCoverage,map:he,matcap:Yt,envMap:jt,envMapMode:jt&&ft.mapping,envMapCubeUVHeight:Q,aoMap:z,lightMap:ze,bumpMap:Gt,normalMap:Zt,displacementMap:d&&T,emissiveMap:C,normalMapObjectSpace:Zt&&E.normalMapType===Kf,normalMapTangentSpace:Zt&&E.normalMapType===ch,metalnessMap:L,roughnessMap:v,anisotropy:_,anisotropyMap:W,clearcoat:A,clearcoatMap:nt,clearcoatNormalMap:it,clearcoatRoughnessMap:J,dispersion:B,iridescence:k,iridescenceMap:st,iridescenceThicknessMap:ut,sheen:F,sheenColorMap:ot,sheenRoughnessMap:dt,specularMap:Pt,specularColorMap:Ot,specularIntensityMap:Lt,transmission:q,transmissionMap:D,thicknessMap:gt,gradientMap:j,opaque:E.transparent===!1&&E.blending===ys&&E.alphaToCoverage===!1,alphaMap:rt,alphaTest:G,alphaHash:ct,combine:E.combine,mapUv:he&&x(E.map.channel),aoMapUv:z&&x(E.aoMap.channel),lightMapUv:ze&&x(E.lightMap.channel),bumpMapUv:Gt&&x(E.bumpMap.channel),normalMapUv:Zt&&x(E.normalMap.channel),displacementMapUv:T&&x(E.displacementMap.channel),emissiveMapUv:C&&x(E.emissiveMap.channel),metalnessMapUv:L&&x(E.metalnessMap.channel),roughnessMapUv:v&&x(E.roughnessMap.channel),anisotropyMapUv:W&&x(E.anisotropyMap.channel),clearcoatMapUv:nt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(E.sheenRoughnessMap.channel),specularMapUv:Pt&&x(E.specularMap.channel),specularColorMapUv:Ot&&x(E.specularColorMap.channel),specularIntensityMapUv:Lt&&x(E.specularIntensityMap.channel),transmissionMapUv:D&&x(E.transmissionMap.channel),thicknessMapUv:gt&&x(E.thicknessMap.channel),alphaMapUv:rt&&x(E.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Zt||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!at.attributes.uv&&(he||rt),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:X.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:he&&E.map.isVideoTexture===!0&&Kt.getTransfer(E.map.colorSpace)===oe,decodeVideoTextureEmissive:C&&E.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(E.emissiveMap.colorSpace)===oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===We,flipSided:E.side===je,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:wt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&E.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function p(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let N in E.defines)S.push(N),S.push(E.defines[N]);return E.isRawShaderMaterial===!1&&(M(S,E),b(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function b(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){let S=m[E.type],N;if(S){let $=Pn[S];N=Bp.clone($.uniforms)}else N=E.uniforms;return N}function O(E,S){let N;for(let $=0,X=h.length;$<X;$++){let K=h[$];if(K.cacheKey===S){N=K,++N.usedTimes;break}}return N===void 0&&(N=new Yg(i,S,E,r),h.push(N)),N}function R(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function P(E){l.remove(E)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:O,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:U}}function Jg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ku(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,m,x,g){let p=a(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||jg),n.length>1&&n.sort(d||Fu),s.length>1&&s.sort(d||Fu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Kg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ku,i.set(n,[a])):s>=r.length?(a=new ku,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Qg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new kt};break;case"SpotLight":e={position:new I,direction:new I,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function t_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var e_=0;function n_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function i_(i){let t=new Qg,e=t_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new ue,a=new ue;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,M=0,b=0,y=0,O=0,R=0,P=0;c.sort(n_);for(let E=0,S=c.length;E<S;E++){let N=c[E],$=N.color,X=N.intensity,K=N.distance,at=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=$.r*X,u+=$.g*X,d+=$.b*X;else if(N.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(N.sh.coefficients[et],X);P++}else if(N.isDirectionalLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ft=N.shadow,Q=e.get(N);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=at,n.directionalShadowMatrix[f]=N.shadow.matrix,M++}n.directional[f]=et,f++}else if(N.isSpotLight){let et=t.get(N);et.position.setFromMatrixPosition(N.matrixWorld),et.color.copy($).multiplyScalar(X),et.distance=K,et.coneCos=Math.cos(N.angle),et.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),et.decay=N.decay,n.spot[x]=et;let ft=N.shadow;if(N.map&&(n.spotLightMap[O]=N.map,O++,ft.updateMatrices(N),N.castShadow&&R++),n.spotLightMatrix[x]=ft.matrix,N.castShadow){let Q=e.get(N);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=at,y++}x++}else if(N.isRectAreaLight){let et=t.get(N);et.color.copy($).multiplyScalar(X),et.halfWidth.set(N.width*.5,0,0),et.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=et,g++}else if(N.isPointLight){let et=t.get(N);if(et.color.copy(N.color).multiplyScalar(N.intensity),et.distance=N.distance,et.decay=N.decay,N.castShadow){let ft=N.shadow,Q=e.get(N);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,Q.shadowCameraNear=ft.camera.near,Q.shadowCameraFar=ft.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=N.shadow.matrix,b++}n.point[m]=et,m++}else if(N.isHemisphereLight){let et=t.get(N);et.skyColor.copy(N.color).multiplyScalar(X),et.groundColor.copy(N.groundColor).multiplyScalar(X),n.hemi[p]=et,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==m||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==b||U.numSpotShadows!==y||U.numSpotMaps!==O||U.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+O-R,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=P,U.directionalLength=f,U.pointLength=m,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=b,U.numSpotShadows=y,U.numSpotMaps=O,U.numLightProbes=P,n.version=e_++)}function l(c,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let b=c[p];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Bu(i){let t=new i_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function s_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bu(i),t.set(s,[o])):r>=a.length?(o=new Bu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ec=class extends Un{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tc=class extends Un{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a_=`uniform sampler2D shadow_pass;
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
}`;function o_(i,t,e){let n=new gr,s=new mt,r=new mt,a=new Se,o=new Ec({depthPacking:jf}),l=new Tc,c={},h=e.maxTextureSize,u={[xi]:je,[je]:xi,[We]:We},d=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:r_,fragmentShader:a_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new Me;m.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let p=this.type;this.render=function(R,P,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||R.length===0)return;let E=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),$=i.state;$.setBlending(gi),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let X=p!==Xn&&this.type===Xn,K=p===Xn&&this.type!==Xn;for(let at=0,et=R.length;at<et;at++){let ft=R[at],Q=ft.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let vt=Q.getFrameExtents();if(s.multiply(vt),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,Q.mapSize.y=r.y)),Q.map===null||X===!0||K===!0){let Rt=this.type!==Xn?{minFilter:on,magFilter:on}:{};Q.map!==null&&Q.map.dispose(),Q.map=new jn(s.x,s.y,Rt),Q.map.texture.name=ft.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let yt=Q.getViewportCount();for(let Rt=0;Rt<yt;Rt++){let Xt=Q.getViewport(Rt);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),$.viewport(a),Q.updateMatrices(ft,Rt),n=Q.getFrustum(),y(P,U,Q.camera,ft,this.type)}Q.isPointLightShadow!==!0&&this.type===Xn&&M(Q,U),Q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,S,N)};function M(R,P){let U=t.update(x);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(P,null,U,d,x,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(P,null,U,f,x,null)}function b(R,P,U,E){let S=null,N=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(N!==void 0)S=N;else if(S=U.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let $=S.uuid,X=P.uuid,K=c[$];K===void 0&&(K={},c[$]=K);let at=K[X];at===void 0&&(at=S.clone(),K[X]=at,P.addEventListener("dispose",O)),S=at}if(S.visible=P.visible,S.wireframe=P.wireframe,E===Xn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,U.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let $=i.properties.get(S);$.light=U}return S}function y(R,P,U,E,S){if(R.visible===!1)return;if(R.layers.test(P.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&S===Xn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let X=t.update(R),K=R.material;if(Array.isArray(K)){let at=X.groups;for(let et=0,ft=at.length;et<ft;et++){let Q=at[et],vt=K[Q.materialIndex];if(vt&&vt.visible){let yt=b(R,vt,E,S);R.onBeforeShadow(i,R,P,U,X,yt,Q),i.renderBufferDirect(U,null,X,yt,R,Q),R.onAfterShadow(i,R,P,U,X,yt,Q)}}}else if(K.visible){let at=b(R,K,E,S);R.onBeforeShadow(i,R,P,U,X,at,null),i.renderBufferDirect(U,null,X,at,R,null),R.onAfterShadow(i,R,P,U,X,at,null)}}let $=R.children;for(let X=0,K=$.length;X<K;X++)y($[X],P,U,E,S)}function O(R){R.target.removeEventListener("dispose",O);for(let U in c){let E=c[U],S=R.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var l_={[Cl]:Pl,[Il]:Ul,[Ll]:Nl,[Es]:Dl,[Pl]:Cl,[Ul]:Il,[Nl]:Ll,[Dl]:Es};function c_(i,t){function e(){let D=!1,gt=new Se,j=null,rt=new Se(0,0,0,0);return{setMask:function(G){j!==G&&!D&&(i.colorMask(G,G,G,G),j=G)},setLocked:function(G){D=G},setClear:function(G,ct,wt,re,we){we===!0&&(G*=re,ct*=re,wt*=re),gt.set(G,ct,wt,re),rt.equals(gt)===!1&&(i.clearColor(G,ct,wt,re),rt.copy(gt))},reset:function(){D=!1,j=null,rt.set(-1,0,0,0)}}}function n(){let D=!1,gt=!1,j=null,rt=null,G=null;return{setReversed:function(ct){if(gt!==ct){let wt=t.get("EXT_clip_control");gt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);let re=G;G=null,this.setClear(re)}gt=ct},getReversed:function(){return gt},setTest:function(ct){ct?xt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(ct){j!==ct&&!D&&(i.depthMask(ct),j=ct)},setFunc:function(ct){if(gt&&(ct=l_[ct]),rt!==ct){switch(ct){case Cl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Il:i.depthFunc(i.LESS);break;case Es:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Dl:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=ct}},setLocked:function(ct){D=ct},setClear:function(ct){G!==ct&&(gt&&(ct=1-ct),i.clearDepth(ct),G=ct)},reset:function(){D=!1,j=null,rt=null,G=null,gt=!1}}}function s(){let D=!1,gt=null,j=null,rt=null,G=null,ct=null,wt=null,re=null,we=null;return{setTest:function(Dt){D||(Dt?xt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Dt){gt!==Dt&&!D&&(i.stencilMask(Dt),gt=Dt)},setFunc:function(Dt,Ee,He){(j!==Dt||rt!==Ee||G!==He)&&(i.stencilFunc(Dt,Ee,He),j=Dt,rt=Ee,G=He)},setOp:function(Dt,Ee,He){(ct!==Dt||wt!==Ee||re!==He)&&(i.stencilOp(Dt,Ee,He),ct=Dt,wt=Ee,re=He)},setLocked:function(Dt){D=Dt},setClear:function(Dt){we!==Dt&&(i.clearStencil(Dt),we=Dt)},reset:function(){D=!1,gt=null,j=null,rt=null,G=null,ct=null,wt=null,re=null,we=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,b=null,y=null,O=null,R=null,P=new kt(0,0,0),U=0,E=!1,S=null,N=null,$=null,X=null,K=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,ft=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(Q)[1]),et=ft>=1):Q.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),et=ft>=2);let vt=null,yt={},Rt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),se=new Se().fromArray(Rt),tt=new Se().fromArray(Xt);function ht(D,gt,j,rt){let G=new Uint8Array(4),ct=i.createTexture();i.bindTexture(D,ct),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<j;wt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,G):i.texImage2D(gt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,G);return ct}let St={};St[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(Es),Gt(!1),Zt(Vh),xt(i.CULL_FACE),z(gi);function xt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Ut(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ft(D,gt){return u[D]!==gt?(i.bindFramebuffer(D,gt),u[D]=gt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function zt(D,gt){let j=f,rt=!1;if(D){j=d.get(gt),j===void 0&&(j=[],d.set(gt,j));let G=D.textures;if(j.length!==G.length||j[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,wt=G.length;ct<wt;ct++)j[ct]=i.COLOR_ATTACHMENT0+ct;j.length=G.length,rt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,rt=!0);rt&&i.drawBuffers(j)}function he(D){return m!==D?(i.useProgram(D),m=D,!0):!1}let Yt={[Oi]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};Yt[Tf]=i.MIN,Yt[Af]=i.MAX;let jt={[Rf]:i.ZERO,[Cf]:i.ONE,[Pf]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Rl]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function z(D,gt,j,rt,G,ct,wt,re,we,Dt){if(D===gi){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),D!==Sf){if(D!==g||Dt!==E){if((p!==Oi||y!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,y=Oi),Dt)switch(D){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.ONE,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,b=null,O=null,R=null,P.set(0,0,0),U=0,g=D,E=Dt}return}G=G||gt,ct=ct||j,wt=wt||rt,(gt!==p||G!==y)&&(i.blendEquationSeparate(Yt[gt],Yt[G]),p=gt,y=G),(j!==M||rt!==b||ct!==O||wt!==R)&&(i.blendFuncSeparate(jt[j],jt[rt],jt[ct],jt[wt]),M=j,b=rt,O=ct,R=wt),(re.equals(P)===!1||we!==U)&&(i.blendColor(re.r,re.g,re.b,we),P.copy(re),U=we),g=D,E=!1}function ze(D,gt){D.side===We?Ut(i.CULL_FACE):xt(i.CULL_FACE);let j=D.side===je;gt&&(j=!j),Gt(j),D.blending===ys&&D.transparent===!1?z(gi):z(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let rt=D.stencilWrite;o.setTest(rt),rt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),C(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function Zt(D){D!==Mf?(xt(i.CULL_FACE),D!==N&&(D===Vh?i.cullFace(i.BACK):D===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),N=D}function T(D){D!==$&&(et&&i.lineWidth(D),$=D)}function C(D,gt,j){D?(xt(i.POLYGON_OFFSET_FILL),(X!==gt||K!==j)&&(i.polygonOffset(gt,j),X=gt,K=j)):Ut(i.POLYGON_OFFSET_FILL)}function L(D){D?xt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function v(D){D===void 0&&(D=i.TEXTURE0+at-1),vt!==D&&(i.activeTexture(D),vt=D)}function _(D,gt,j){j===void 0&&(vt===null?j=i.TEXTURE0+at-1:j=vt);let rt=yt[j];rt===void 0&&(rt={type:void 0,texture:void 0},yt[j]=rt),(rt.type!==D||rt.texture!==gt)&&(vt!==j&&(i.activeTexture(j),vt=j),i.bindTexture(D,gt||St[D]),rt.type=D,rt.texture=gt)}function A(){let D=yt[vt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function W(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(D){se.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),se.copy(D))}function dt(D){tt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),tt.copy(D))}function Pt(D,gt){let j=c.get(gt);j===void 0&&(j=new WeakMap,c.set(gt,j));let rt=j.get(D);rt===void 0&&(rt=i.getUniformBlockIndex(gt,D.name),j.set(D,rt))}function Ot(D,gt){let rt=c.get(gt).get(D);l.get(gt)!==rt&&(i.uniformBlockBinding(gt,rt,D.__bindingPointIndex),l.set(gt,rt))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},vt=null,yt={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,M=null,b=null,y=null,O=null,R=null,P=new kt(0,0,0),U=0,E=!1,S=null,N=null,$=null,X=null,K=null,se.set(0,0,i.canvas.width,i.canvas.height),tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ut,bindFramebuffer:Ft,drawBuffers:zt,useProgram:he,setBlending:z,setMaterial:ze,setFlipSided:Gt,setCullFace:Zt,setLineWidth:T,setPolygonOffset:C,setScissorTest:L,activeTexture:v,bindTexture:_,unbindTexture:A,compressedTexImage2D:B,compressedTexImage3D:k,texImage2D:st,texImage3D:ut,updateUBOMapping:Pt,uniformBlockBinding:Ot,texStorage2D:it,texStorage3D:J,texSubImage2D:F,texSubImage3D:q,compressedTexSubImage2D:W,compressedTexSubImage3D:nt,scissor:ot,viewport:dt,reset:Lt}}function zu(i,t,e,n){let s=h_(n);switch(e){case od:return i*t;case cd:return i*t;case hd:return i*t*2;case rh:return i*t/s.components*s.byteLength;case ah:return i*t/s.components*s.byteLength;case ud:return i*t*2/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case ld:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case lh:return i*t*4/s.components*s.byteLength;case Ea:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:case Gl:return Math.max(i,16)*Math.max(t,8)/4;case zl:case Vl:return Math.max(i,8)*Math.max(t,8)/2;case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ca:case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dd:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function h_(i){switch(i){case $n:case sd:return{byteLength:1,components:1};case pr:case rd:case Cr:return{byteLength:2,components:1};case ih:case sh:return{byteLength:2,components:4};case Hi:case nh:case Ln:return{byteLength:4,components:1};case ad:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function u_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new mt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(v,_){return f?new OffscreenCanvas(v,_):Da("canvas")}function x(v,_,A){let B=1,k=L(v);if((k.width>A||k.height>A)&&(B=A/Math.max(k.width,k.height)),B<1)if(typeof HTMLImageElement!="undefined"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&v instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&v instanceof ImageBitmap||typeof VideoFrame!="undefined"&&v instanceof VideoFrame){let F=Math.floor(B*k.width),q=Math.floor(B*k.height);u===void 0&&(u=m(F,q));let W=_?m(F,q):u;return W.width=F,W.height=q,W.getContext("2d").drawImage(v,0,0,F,q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+F+"x"+q+")."),W}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),v;return v}function g(v){return v.generateMipmaps}function p(v){i.generateMipmap(v)}function M(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(v,_,A,B,k=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let F=_;if(_===i.RED&&(A===i.FLOAT&&(F=i.R32F),A===i.HALF_FLOAT&&(F=i.R16F),A===i.UNSIGNED_BYTE&&(F=i.R8)),_===i.RED_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.R8UI),A===i.UNSIGNED_SHORT&&(F=i.R16UI),A===i.UNSIGNED_INT&&(F=i.R32UI),A===i.BYTE&&(F=i.R8I),A===i.SHORT&&(F=i.R16I),A===i.INT&&(F=i.R32I)),_===i.RG&&(A===i.FLOAT&&(F=i.RG32F),A===i.HALF_FLOAT&&(F=i.RG16F),A===i.UNSIGNED_BYTE&&(F=i.RG8)),_===i.RG_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RG8UI),A===i.UNSIGNED_SHORT&&(F=i.RG16UI),A===i.UNSIGNED_INT&&(F=i.RG32UI),A===i.BYTE&&(F=i.RG8I),A===i.SHORT&&(F=i.RG16I),A===i.INT&&(F=i.RG32I)),_===i.RGB_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RGB8UI),A===i.UNSIGNED_SHORT&&(F=i.RGB16UI),A===i.UNSIGNED_INT&&(F=i.RGB32UI),A===i.BYTE&&(F=i.RGB8I),A===i.SHORT&&(F=i.RGB16I),A===i.INT&&(F=i.RGB32I)),_===i.RGBA_INTEGER&&(A===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),A===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),A===i.UNSIGNED_INT&&(F=i.RGBA32UI),A===i.BYTE&&(F=i.RGBA8I),A===i.SHORT&&(F=i.RGBA16I),A===i.INT&&(F=i.RGBA32I)),_===i.RGB&&A===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),_===i.RGBA){let q=k?go:Kt.getTransfer(B);A===i.FLOAT&&(F=i.RGBA32F),A===i.HALF_FLOAT&&(F=i.RGBA16F),A===i.UNSIGNED_BYTE&&(F=q===oe?i.SRGB8_ALPHA8:i.RGBA8),A===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),A===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function y(v,_){let A;return v?_===null||_===Hi||_===Rs?A=i.DEPTH24_STENCIL8:_===Ln?A=i.DEPTH32F_STENCIL8:_===pr&&(A=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hi||_===Rs?A=i.DEPTH_COMPONENT24:_===Ln?A=i.DEPTH_COMPONENT32F:_===pr&&(A=i.DEPTH_COMPONENT16),A}function O(v,_){return g(v)===!0||v.isFramebufferTexture&&v.minFilter!==on&&v.minFilter!==In?Math.log2(Math.max(_.width,_.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?_.mipmaps.length:1}function R(v){let _=v.target;_.removeEventListener("dispose",R),U(_),_.isVideoTexture&&h.delete(_)}function P(v){let _=v.target;_.removeEventListener("dispose",P),S(_)}function U(v){let _=n.get(v);if(_.__webglInit===void 0)return;let A=v.source,B=d.get(A);if(B){let k=B[_.__cacheKey];k.usedTimes--,k.usedTimes===0&&E(v),Object.keys(B).length===0&&d.delete(A)}n.remove(v)}function E(v){let _=n.get(v);i.deleteTexture(_.__webglTexture);let A=v.source,B=d.get(A);delete B[_.__cacheKey],a.memory.textures--}function S(v){let _=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(_.__webglFramebuffer[B]))for(let k=0;k<_.__webglFramebuffer[B].length;k++)i.deleteFramebuffer(_.__webglFramebuffer[B][k]);else i.deleteFramebuffer(_.__webglFramebuffer[B]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[B])}else{if(Array.isArray(_.__webglFramebuffer))for(let B=0;B<_.__webglFramebuffer.length;B++)i.deleteFramebuffer(_.__webglFramebuffer[B]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let B=0;B<_.__webglColorRenderbuffer.length;B++)_.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[B]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let A=v.textures;for(let B=0,k=A.length;B<k;B++){let F=n.get(A[B]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),a.memory.textures--),n.remove(A[B])}n.remove(v)}let N=0;function $(){N=0}function X(){let v=N;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),N+=1,v}function K(v){let _=[];return _.push(v.wrapS),_.push(v.wrapT),_.push(v.wrapR||0),_.push(v.magFilter),_.push(v.minFilter),_.push(v.anisotropy),_.push(v.internalFormat),_.push(v.format),_.push(v.type),_.push(v.generateMipmaps),_.push(v.premultiplyAlpha),_.push(v.flipY),_.push(v.unpackAlignment),_.push(v.colorSpace),_.join()}function at(v,_){let A=n.get(v);if(v.isVideoTexture&&T(v),v.isRenderTargetTexture===!1&&v.version>0&&A.__version!==v.version){let B=v.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(A,v,_);return}}e.bindTexture(i.TEXTURE_2D,A.__webglTexture,i.TEXTURE0+_)}function et(v,_){let A=n.get(v);if(v.version>0&&A.__version!==v.version){tt(A,v,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,A.__webglTexture,i.TEXTURE0+_)}function ft(v,_){let A=n.get(v);if(v.version>0&&A.__version!==v.version){tt(A,v,_);return}e.bindTexture(i.TEXTURE_3D,A.__webglTexture,i.TEXTURE0+_)}function Q(v,_){let A=n.get(v);if(v.version>0&&A.__version!==v.version){ht(A,v,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+_)}let vt={[kl]:i.REPEAT,[ki]:i.CLAMP_TO_EDGE,[Bl]:i.MIRRORED_REPEAT},yt={[on]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[Xr]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Rt={[Qf]:i.NEVER,[rp]:i.ALWAYS,[tp]:i.LESS,[fd]:i.LEQUAL,[ep]:i.EQUAL,[sp]:i.GEQUAL,[np]:i.GREATER,[ip]:i.NOTEQUAL};function Xt(v,_){if(_.type===Ln&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===In||_.magFilter===qo||_.magFilter===Xr||_.magFilter===Bi||_.minFilter===In||_.minFilter===qo||_.minFilter===Xr||_.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,vt[_.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,vt[_.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,vt[_.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,yt[_.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,yt[_.minFilter]),_.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===on||_.minFilter!==Xr&&_.minFilter!==Bi||_.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let A=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,A.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function se(v,_){let A=!1;v.__webglInit===void 0&&(v.__webglInit=!0,_.addEventListener("dispose",R));let B=_.source,k=d.get(B);k===void 0&&(k={},d.set(B,k));let F=K(_);if(F!==v.__cacheKey){k[F]===void 0&&(k[F]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,A=!0),k[F].usedTimes++;let q=k[v.__cacheKey];q!==void 0&&(k[v.__cacheKey].usedTimes--,q.usedTimes===0&&E(_)),v.__cacheKey=F,v.__webglTexture=k[F].texture}return A}function tt(v,_,A){let B=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(B=i.TEXTURE_3D);let k=se(v,_),F=_.source;e.bindTexture(B,v.__webglTexture,i.TEXTURE0+A);let q=n.get(F);if(F.version!==q.__version||k===!0){e.activeTexture(i.TEXTURE0+A);let W=Kt.getPrimaries(Kt.workingColorSpace),nt=_.colorSpace===mi?null:Kt.getPrimaries(_.colorSpace),it=_.colorSpace===mi||W===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let J=x(_.image,!1,s.maxTextureSize);J=C(_,J);let st=r.convert(_.format,_.colorSpace),ut=r.convert(_.type),ot=b(_.internalFormat,st,ut,_.colorSpace,_.isVideoTexture);Xt(B,_);let dt,Pt=_.mipmaps,Ot=_.isVideoTexture!==!0,Lt=q.__version===void 0||k===!0,D=F.dataReady,gt=O(_,J);if(_.isDepthTexture)ot=y(_.format===Cs,_.type),Lt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,ot,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,ot,J.width,J.height,0,st,ut,null));else if(_.isDataTexture)if(Pt.length>0){Ot&&Lt&&e.texStorage2D(i.TEXTURE_2D,gt,ot,Pt[0].width,Pt[0].height);for(let j=0,rt=Pt.length;j<rt;j++)dt=Pt[j],Ot?D&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,dt.width,dt.height,st,ut,dt.data):e.texImage2D(i.TEXTURE_2D,j,ot,dt.width,dt.height,0,st,ut,dt.data);_.generateMipmaps=!1}else Ot?(Lt&&e.texStorage2D(i.TEXTURE_2D,gt,ot,J.width,J.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,st,ut,J.data)):e.texImage2D(i.TEXTURE_2D,0,ot,J.width,J.height,0,st,ut,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ot&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,ot,Pt[0].width,Pt[0].height,J.depth);for(let j=0,rt=Pt.length;j<rt;j++)if(dt=Pt[j],_.format!==Mn)if(st!==null)if(Ot){if(D)if(_.layerUpdates.size>0){let G=zu(dt.width,dt.height,_.format,_.type);for(let ct of _.layerUpdates){let wt=dt.data.subarray(ct*G/dt.data.BYTES_PER_ELEMENT,(ct+1)*G/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,ct,dt.width,dt.height,1,st,wt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,dt.width,dt.height,J.depth,st,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,ot,dt.width,dt.height,J.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,dt.width,dt.height,J.depth,st,ut,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,ot,dt.width,dt.height,J.depth,0,st,ut,dt.data)}else{Ot&&Lt&&e.texStorage2D(i.TEXTURE_2D,gt,ot,Pt[0].width,Pt[0].height);for(let j=0,rt=Pt.length;j<rt;j++)dt=Pt[j],_.format!==Mn?st!==null?Ot?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,dt.width,dt.height,st,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,ot,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?D&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,dt.width,dt.height,st,ut,dt.data):e.texImage2D(i.TEXTURE_2D,j,ot,dt.width,dt.height,0,st,ut,dt.data)}else if(_.isDataArrayTexture)if(Ot){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,ot,J.width,J.height,J.depth),D)if(_.layerUpdates.size>0){let j=zu(J.width,J.height,_.format,_.type);for(let rt of _.layerUpdates){let G=J.data.subarray(rt*j/J.data.BYTES_PER_ELEMENT,(rt+1)*j/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,J.width,J.height,1,st,ut,G)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,st,ut,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ot,J.width,J.height,J.depth,0,st,ut,J.data);else if(_.isData3DTexture)Ot?(Lt&&e.texStorage3D(i.TEXTURE_3D,gt,ot,J.width,J.height,J.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,st,ut,J.data)):e.texImage3D(i.TEXTURE_3D,0,ot,J.width,J.height,J.depth,0,st,ut,J.data);else if(_.isFramebufferTexture){if(Lt)if(Ot)e.texStorage2D(i.TEXTURE_2D,gt,ot,J.width,J.height);else{let j=J.width,rt=J.height;for(let G=0;G<gt;G++)e.texImage2D(i.TEXTURE_2D,G,ot,j,rt,0,st,ut,null),j>>=1,rt>>=1}}else if(Pt.length>0){if(Ot&&Lt){let j=L(Pt[0]);e.texStorage2D(i.TEXTURE_2D,gt,ot,j.width,j.height)}for(let j=0,rt=Pt.length;j<rt;j++)dt=Pt[j],Ot?D&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,st,ut,dt):e.texImage2D(i.TEXTURE_2D,j,ot,st,ut,dt);_.generateMipmaps=!1}else if(Ot){if(Lt){let j=L(J);e.texStorage2D(i.TEXTURE_2D,gt,ot,j.width,j.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,ut,J)}else e.texImage2D(i.TEXTURE_2D,0,ot,st,ut,J);g(_)&&p(B),q.__version=F.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function ht(v,_,A){if(_.image.length!==6)return;let B=se(v,_),k=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+A);let F=n.get(k);if(k.version!==F.__version||B===!0){e.activeTexture(i.TEXTURE0+A);let q=Kt.getPrimaries(Kt.workingColorSpace),W=_.colorSpace===mi?null:Kt.getPrimaries(_.colorSpace),nt=_.colorSpace===mi||q===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let it=_.isCompressedTexture||_.image[0].isCompressedTexture,J=_.image[0]&&_.image[0].isDataTexture,st=[];for(let rt=0;rt<6;rt++)!it&&!J?st[rt]=x(_.image[rt],!0,s.maxCubemapSize):st[rt]=J?_.image[rt].image:_.image[rt],st[rt]=C(_,st[rt]);let ut=st[0],ot=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),Pt=b(_.internalFormat,ot,dt,_.colorSpace),Ot=_.isVideoTexture!==!0,Lt=F.__version===void 0||B===!0,D=k.dataReady,gt=O(_,ut);Xt(i.TEXTURE_CUBE_MAP,_);let j;if(it){Ot&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Pt,ut.width,ut.height);for(let rt=0;rt<6;rt++){j=st[rt].mipmaps;for(let G=0;G<j.length;G++){let ct=j[G];_.format!==Mn?ot!==null?Ot?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,G,0,0,ct.width,ct.height,ot,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,G,Pt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,G,0,0,ct.width,ct.height,ot,dt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,G,Pt,ct.width,ct.height,0,ot,dt,ct.data)}}}else{if(j=_.mipmaps,Ot&&Lt){j.length>0&&gt++;let rt=L(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Pt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(J){Ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,st[rt].width,st[rt].height,ot,dt,st[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Pt,st[rt].width,st[rt].height,0,ot,dt,st[rt].data);for(let G=0;G<j.length;G++){let wt=j[G].image[rt].image;Ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,G+1,0,0,wt.width,wt.height,ot,dt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,G+1,Pt,wt.width,wt.height,0,ot,dt,wt.data)}}else{Ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,ot,dt,st[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Pt,ot,dt,st[rt]);for(let G=0;G<j.length;G++){let ct=j[G];Ot?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,G+1,0,0,ot,dt,ct.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,G+1,Pt,ot,dt,ct.image[rt])}}}g(_)&&p(i.TEXTURE_CUBE_MAP),F.__version=k.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function St(v,_,A,B,k,F){let q=r.convert(A.format,A.colorSpace),W=r.convert(A.type),nt=b(A.internalFormat,q,W,A.colorSpace),it=n.get(_),J=n.get(A);if(J.__renderTarget=_,!it.__hasExternalTextures){let st=Math.max(1,_.width>>F),ut=Math.max(1,_.height>>F);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?e.texImage3D(k,F,nt,st,ut,_.depth,0,q,W,null):e.texImage2D(k,F,nt,st,ut,0,q,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,k,J.__webglTexture,0,Gt(_)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,k,J.__webglTexture,F),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(v,_,A){if(i.bindRenderbuffer(i.RENDERBUFFER,v),_.depthBuffer){let B=_.depthTexture,k=B&&B.isDepthTexture?B.type:null,F=y(_.stencilBuffer,k),q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=Gt(_);Zt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,F,_.width,_.height):A?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,F,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,F,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,v)}else{let B=_.textures;for(let k=0;k<B.length;k++){let F=B[k],q=r.convert(F.format,F.colorSpace),W=r.convert(F.type),nt=b(F.internalFormat,q,W,F.colorSpace),it=Gt(_);A&&Zt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,nt,_.width,_.height):Zt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,nt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,nt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(v,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(_.depthTexture);B.__renderTarget=_,(!B.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),at(_.depthTexture,0);let k=B.__webglTexture,F=Gt(_);if(_.depthTexture.format===Ms)Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,k,0);else if(_.depthTexture.format===Cs)Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,k,0);else throw new Error("Unknown depthTexture format")}function Ft(v){let _=n.get(v),A=v.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==v.depthTexture){let B=v.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),B){let k=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,B.removeEventListener("dispose",k)};B.addEventListener("dispose",k),_.__depthDisposeCallback=k}_.__boundDepthTexture=B}if(v.depthTexture&&!_.__autoAllocateDepthBuffer){if(A)throw new Error("target.depthTexture not supported in Cube render targets");Ut(_.__webglFramebuffer,v)}else if(A){_.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[B]),_.__webglDepthbuffer[B]===void 0)_.__webglDepthbuffer[B]=i.createRenderbuffer(),xt(_.__webglDepthbuffer[B],v,!1);else{let k=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=_.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,F)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),xt(_.__webglDepthbuffer,v,!1);else{let B=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,k)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(v,_,A){let B=n.get(v);_!==void 0&&St(B.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),A!==void 0&&Ft(v)}function he(v){let _=v.texture,A=n.get(v),B=n.get(_);v.addEventListener("dispose",P);let k=v.textures,F=v.isWebGLCubeRenderTarget===!0,q=k.length>1;if(q||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=_.version,a.memory.textures++),F){A.__webglFramebuffer=[];for(let W=0;W<6;W++)if(_.mipmaps&&_.mipmaps.length>0){A.__webglFramebuffer[W]=[];for(let nt=0;nt<_.mipmaps.length;nt++)A.__webglFramebuffer[W][nt]=i.createFramebuffer()}else A.__webglFramebuffer[W]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){A.__webglFramebuffer=[];for(let W=0;W<_.mipmaps.length;W++)A.__webglFramebuffer[W]=i.createFramebuffer()}else A.__webglFramebuffer=i.createFramebuffer();if(q)for(let W=0,nt=k.length;W<nt;W++){let it=n.get(k[W]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&Zt(v)===!1){A.__webglMultisampledFramebuffer=i.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let W=0;W<k.length;W++){let nt=k[W];A.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,A.__webglColorRenderbuffer[W]);let it=r.convert(nt.format,nt.colorSpace),J=r.convert(nt.type),st=b(nt.internalFormat,it,J,nt.colorSpace,v.isXRRenderTarget===!0),ut=Gt(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,st,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,A.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(A.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(A.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,_);for(let W=0;W<6;W++)if(_.mipmaps&&_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)St(A.__webglFramebuffer[W][nt],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,nt);else St(A.__webglFramebuffer[W],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);g(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(q){for(let W=0,nt=k.length;W<nt;W++){let it=k[W],J=n.get(it);e.bindTexture(i.TEXTURE_2D,J.__webglTexture),Xt(i.TEXTURE_2D,it),St(A.__webglFramebuffer,v,it,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,0),g(it)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(W=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,B.__webglTexture),Xt(W,_),_.mipmaps&&_.mipmaps.length>0)for(let nt=0;nt<_.mipmaps.length;nt++)St(A.__webglFramebuffer[nt],v,_,i.COLOR_ATTACHMENT0,W,nt);else St(A.__webglFramebuffer,v,_,i.COLOR_ATTACHMENT0,W,0);g(_)&&p(W),e.unbindTexture()}v.depthBuffer&&Ft(v)}function Yt(v){let _=v.textures;for(let A=0,B=_.length;A<B;A++){let k=_[A];if(g(k)){let F=M(v),q=n.get(k).__webglTexture;e.bindTexture(F,q),p(F),e.unbindTexture()}}}let jt=[],z=[];function ze(v){if(v.samples>0){if(Zt(v)===!1){let _=v.textures,A=v.width,B=v.height,k=i.COLOR_BUFFER_BIT,F=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(v),W=_.length>1;if(W)for(let nt=0;nt<_.length;nt++)e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let nt=0;nt<_.length;nt++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let it=n.get(_[nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,A,B,0,0,A,B,k,i.NEAREST),l===!0&&(jt.length=0,z.length=0,jt.push(i.COLOR_ATTACHMENT0+nt),v.depthBuffer&&v.resolveDepthBuffer===!1&&(jt.push(F),z.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let nt=0;nt<_.length;nt++){e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,q.__webglColorRenderbuffer[nt]);let it=n.get(_[nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.TEXTURE_2D,it,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&l){let _=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Gt(v){return Math.min(s.maxSamples,v.samples)}function Zt(v){let _=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function T(v){let _=a.render.frame;h.get(v)!==_&&(h.set(v,_),v.update())}function C(v,_){let A=v.colorSpace,B=v.format,k=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||A!==Ns&&A!==mi&&(Kt.getTransfer(A)===oe?(B!==Mn||k!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",A)),_}function L(v){return typeof HTMLImageElement!="undefined"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame!="undefined"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=$,this.setTexture2D=at,this.setTexture2DArray=et,this.setTexture3D=ft,this.setTextureCube=Q,this.rebindTextures=zt,this.setupRenderTarget=he,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Zt}function d_(i,t){function e(n,s=mi){let r,a=Kt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===ih)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ad)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.BYTE;if(n===rd)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===nh)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===od)return i.ALPHA;if(n===ld)return i.RGB;if(n===Mn)return i.RGBA;if(n===cd)return i.LUMINANCE;if(n===hd)return i.LUMINANCE_ALPHA;if(n===Ms)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===rh)return i.RED;if(n===ah)return i.RED_INTEGER;if(n===ud)return i.RG;if(n===oh)return i.RG_INTEGER;if(n===lh)return i.RGBA_INTEGER;if(n===Ea||n===Ta||n===Aa||n===Ra)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Hl||n===Vl||n===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Xl)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yl||n===Zl||n===$l||n===Jl||n===jl||n===Kl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ca||n===oc||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ca)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dd||n===cc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ac=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},f_={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Nn({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null,x=new Rc,g=e.getContextAttributes(),p=null,M=null,b=[],y=[],O=new mt,R=null,P=new $e;P.viewport=new Se;let U=new $e;U.viewport=new Se;let E=[P,U],S=new Ac,N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let ht=b[tt];return ht===void 0&&(ht=new ur,b[tt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(tt){let ht=b[tt];return ht===void 0&&(ht=new ur,b[tt]=ht),ht.getGripSpace()},this.getHand=function(tt){let ht=b[tt];return ht===void 0&&(ht=new ur,b[tt]=ht),ht.getHandSpace()};function X(tt){let ht=y.indexOf(tt.inputSource);if(ht===-1)return;let St=b[ht];St!==void 0&&(St.update(tt.inputSource,tt.frame,c||a),St.dispatchEvent({type:tt.type,data:tt.inputSource}))}function K(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",at);for(let tt=0;tt<b.length;tt++){let ht=y[tt];ht!==null&&(y[tt]=null,b[tt].disconnect(ht))}N=null,$=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",K),s.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new jn(f.framebufferWidth,f.framebufferHeight,{format:Mn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,St=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?Cs:Ms,St=g.stencil?Rs:Hi);let Ut={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new jn(d.textureWidth,d.textureHeight,{format:Mn,type:$n,depthTexture:new Ga(d.textureWidth,d.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at(tt){for(let ht=0;ht<tt.removed.length;ht++){let St=tt.removed[ht],xt=y.indexOf(St);xt>=0&&(y[xt]=null,b[xt].disconnect(St))}for(let ht=0;ht<tt.added.length;ht++){let St=tt.added[ht],xt=y.indexOf(St);if(xt===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=y.length){y.push(St),xt=Ft;break}else if(y[Ft]===null){y[Ft]=St,xt=Ft;break}if(xt===-1)break}let Ut=b[xt];Ut&&Ut.connect(St)}}let et=new I,ft=new I;function Q(tt,ht,St){et.setFromMatrixPosition(ht.matrixWorld),ft.setFromMatrixPosition(St.matrixWorld);let xt=et.distanceTo(ft),Ut=ht.projectionMatrix.elements,Ft=St.projectionMatrix.elements,zt=Ut[14]/(Ut[10]-1),he=Ut[14]/(Ut[10]+1),Yt=(Ut[9]+1)/Ut[5],jt=(Ut[9]-1)/Ut[5],z=(Ut[8]-1)/Ut[0],ze=(Ft[8]+1)/Ft[0],Gt=zt*z,Zt=zt*ze,T=xt/(-z+ze),C=T*-z;if(ht.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(C),tt.translateZ(T),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Ut[10]===-1)tt.projectionMatrix.copy(ht.projectionMatrix),tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let L=zt+T,v=he+T,_=Gt-C,A=Zt+(xt-C),B=Yt*he/v*L,k=jt*he/v*L;tt.projectionMatrix.makePerspective(_,A,B,k,L,v),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function vt(tt,ht){ht===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(ht.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let ht=tt.near,St=tt.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(St=x.depthFar)),S.near=U.near=P.near=ht,S.far=U.far=P.far=St,(N!==S.near||$!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),N=S.near,$=S.far),P.layers.mask=tt.layers.mask|2,U.layers.mask=tt.layers.mask|4,S.layers.mask=P.layers.mask|U.layers.mask;let xt=tt.parent,Ut=S.cameras;vt(S,xt);for(let Ft=0;Ft<Ut.length;Ft++)vt(Ut[Ft],xt);Ut.length===2?Q(S,P,U):S.projectionMatrix.copy(P.projectionMatrix),yt(tt,S,xt)};function yt(tt,ht,St){St===null?tt.matrix.copy(ht.matrixWorld):(tt.matrix.copy(St.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(ht.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(ht.projectionMatrix),tt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=mr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Rt=null;function Xt(tt,ht){if(h=ht.getViewerPose(c||a),m=ht,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let xt=!1;St.length!==S.cameras.length&&(S.cameras.length=0,xt=!0);for(let Ft=0;Ft<St.length;Ft++){let zt=St[Ft],he=null;if(f!==null)he=f.getViewport(zt);else{let jt=u.getViewSubImage(d,zt);he=jt.viewport,Ft===0&&(t.setRenderTargetTextures(M,jt.colorTexture,d.ignoreDepthValues?void 0:jt.depthStencilTexture),t.setRenderTarget(M))}let Yt=E[Ft];Yt===void 0&&(Yt=new $e,Yt.layers.enable(Ft),Yt.viewport=new Se,E[Ft]=Yt),Yt.matrix.fromArray(zt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(zt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(he.x,he.y,he.width,he.height),Ft===0&&(S.matrix.copy(Yt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),xt===!0&&S.cameras.push(Yt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let Ft=u.getDepthInformation(St[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,s.renderState)}}for(let St=0;St<b.length;St++){let xt=y[St],Ut=b[St];xt!==null&&Ut!==void 0&&Ut.update(xt,ht,c||a)}Rt&&Rt(tt,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),m=null}let se=new xd;se.setAnimationLoop(Xt),this.setAnimationLoop=function(tt){Rt=tt},this.dispose=function(){}}},Ui=new Sn,g_=new ue;function __(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,_d(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===je&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===je&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,y=M.envMapRotation;b&&(g.envMap.value=b,Ui.copy(y),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),g.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(Ui)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function c(M,b){let y=s[M.id];y===void 0&&(m(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",g));let O=b.program;n.updateUBOMapping(M,O);let R=t.render.frame;r[M.id]!==R&&(d(M),r[M.id]=R)}function h(M){let b=u();M.__bindingPointIndex=b;let y=i.createBuffer(),O=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,O,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],y=M.uniforms,O=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,P=y.length;R<P;R++){let U=Array.isArray(y[R])?y[R]:[y[R]];for(let E=0,S=U.length;E<S;E++){let N=U[E];if(f(N,R,E,O)===!0){let $=N.__offset,X=Array.isArray(N.value)?N.value:[N.value],K=0;for(let at=0;at<X.length;at++){let et=X[at],ft=x(et);typeof et=="number"||typeof et=="boolean"?(N.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,$+K,N.__data)):et.isMatrix3?(N.__data[0]=et.elements[0],N.__data[1]=et.elements[1],N.__data[2]=et.elements[2],N.__data[3]=0,N.__data[4]=et.elements[3],N.__data[5]=et.elements[4],N.__data[6]=et.elements[5],N.__data[7]=0,N.__data[8]=et.elements[6],N.__data[9]=et.elements[7],N.__data[10]=et.elements[8],N.__data[11]=0):(et.toArray(N.__data,K),K+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,y,O){let R=M.value,P=b+"_"+y;if(O[P]===void 0)return typeof R=="number"||typeof R=="boolean"?O[P]=R:O[P]=R.clone(),!0;{let U=O[P];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return O[P]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function m(M){let b=M.uniforms,y=0,O=16;for(let P=0,U=b.length;P<U;P++){let E=Array.isArray(b[P])?b[P]:[b[P]];for(let S=0,N=E.length;S<N;S++){let $=E[S],X=Array.isArray($.value)?$.value:[$.value];for(let K=0,at=X.length;K<at;K++){let et=X[K],ft=x(et),Q=y%O,vt=Q%ft.boundary,yt=Q+vt;y+=vt,yt!==0&&O-yt<ft.storage&&(y+=O-yt),$.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=ft.storage}}}let R=y%O;return R>0&&(y+=O-R),M.__size=y,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function g(M){let b=M.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Wa=class{constructor(t={}){let{canvas:e=bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ze,this.toneMapping=_i,this.toneMappingExposure=1;let y=this,O=!1,R=0,P=0,U=null,E=-1,S=null,N=new Se,$=new Se,X=null,K=new kt(0),at=0,et=e.width,ft=e.height,Q=1,vt=null,yt=null,Rt=new Se(0,0,et,ft),Xt=new Se(0,0,et,ft),se=!1,tt=new gr,ht=!1,St=!1,xt=new ue,Ut=new ue,Ft=new I,zt=new Se,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function jt(){return U===null?Q:1}let z=n;function ze(w,H){return e.getContext(w,H)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Kc}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",ct,!1),z===null){let H="webgl2";if(z=ze(H,w),z===null)throw ze(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Gt,Zt,T,C,L,v,_,A,B,k,F,q,W,nt,it,J,st,ut,ot,dt,Pt,Ot,Lt,D;function gt(){Gt=new U1(z),Gt.init(),Ot=new d_(z,Gt),Zt=new R1(z,Gt,t,Ot),T=new c_(z,Gt),Zt.reverseDepthBuffer&&d&&T.buffers.depth.setReversed(!0),C=new F1(z),L=new Jg,v=new u_(z,Gt,T,L,Zt,Ot,C),_=new P1(y),A=new D1(y),B=new Wp(z),Lt=new T1(z,B),k=new N1(z,B,C,Lt),F=new B1(z,k,B,C),ot=new k1(z,Zt,v),J=new C1(L),q=new $g(y,_,A,Gt,Zt,Lt,J),W=new __(y,L),nt=new Kg,it=new s_(Gt),ut=new E1(y,_,A,T,F,f,l),st=new o_(y,F,Zt),D=new x_(z,C,Zt,T),dt=new A1(z,Gt,C),Pt=new O1(z,Gt,C),C.programs=q.programs,y.capabilities=Zt,y.extensions=Gt,y.properties=L,y.renderLists=nt,y.shadowMap=st,y.state=T,y.info=C}gt();let j=new Cc(y,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(et,ft,!1))},this.getSize=function(w){return w.set(et,ft)},this.setSize=function(w,H,Y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=w,ft=H,e.width=Math.floor(w*Q),e.height=Math.floor(H*Q),Y===!0&&(e.style.width=w+"px",e.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(et*Q,ft*Q).floor()},this.setDrawingBufferSize=function(w,H,Y){et=w,ft=H,Q=Y,e.width=Math.floor(w*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(Rt)},this.setViewport=function(w,H,Y,Z){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,H,Y,Z),T.viewport(N.copy(Rt).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(Xt)},this.setScissor=function(w,H,Y,Z){w.isVector4?Xt.set(w.x,w.y,w.z,w.w):Xt.set(w,H,Y,Z),T.scissor($.copy(Xt).multiplyScalar(Q).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){T.setScissorTest(se=w)},this.setOpaqueSort=function(w){vt=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(w=!0,H=!0,Y=!0){let Z=0;if(w){let V=!1;if(U!==null){let pt=U.texture.format;V=pt===lh||pt===oh||pt===ah}if(V){let pt=U.texture.type,Mt=pt===$n||pt===Hi||pt===pr||pt===Rs||pt===ih||pt===sh,Et=ut.getClearColor(),Tt=ut.getClearAlpha(),Bt=Et.r,Ht=Et.g,At=Et.b;Mt?(m[0]=Bt,m[1]=Ht,m[2]=At,m[3]=Tt,z.clearBufferuiv(z.COLOR,0,m)):(x[0]=Bt,x[1]=Ht,x[2]=At,x[3]=Tt,z.clearBufferiv(z.COLOR,0,x))}else Z|=z.COLOR_BUFFER_BIT}H&&(Z|=z.DEPTH_BUFFER_BIT),Y&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),nt.dispose(),it.dispose(),L.dispose(),_.dispose(),A.dispose(),F.dispose(),Lt.dispose(),D.dispose(),q.dispose(),j.dispose(),j.removeEventListener("sessionstart",kn),j.removeEventListener("sessionend",Nh),Ri.stop()};function rt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let w=C.autoReset,H=st.enabled,Y=st.autoUpdate,Z=st.needsUpdate,V=st.type;gt(),C.autoReset=w,st.enabled=H,st.autoUpdate=Y,st.needsUpdate=Z,st.type=V}function ct(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let H=w.target;H.removeEventListener("dispose",wt),re(H)}function re(w){we(w),L.remove(w)}function we(w){let H=L.get(w).programs;H!==void 0&&(H.forEach(function(Y){q.releaseProgram(Y)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Y,Z,V,pt){H===null&&(H=he);let Mt=V.isMesh&&V.matrixWorld.determinant()<0,Et=xf(w,H,Y,Z,V);T.setMaterial(Z,Mt);let Tt=Y.index,Bt=1;if(Z.wireframe===!0){if(Tt=k.getWireframeAttribute(Y),Tt===void 0)return;Bt=2}let Ht=Y.drawRange,At=Y.attributes.position,Qt=Ht.start*Bt,fe=(Ht.start+Ht.count)*Bt;pt!==null&&(Qt=Math.max(Qt,pt.start*Bt),fe=Math.min(fe,(pt.start+pt.count)*Bt)),Tt!==null?(Qt=Math.max(Qt,0),fe=Math.min(fe,Tt.count)):At!=null&&(Qt=Math.max(Qt,0),fe=Math.min(fe,At.count));let pe=fe-Qt;if(pe<0||pe===1/0)return;Lt.setup(V,Z,Et,Y,Tt);let Je,ne=dt;if(Tt!==null&&(Je=B.get(Tt),ne=Pt,ne.setIndex(Je)),V.isMesh)Z.wireframe===!0?(T.setLineWidth(Z.wireframeLinewidth*jt()),ne.setMode(z.LINES)):ne.setMode(z.TRIANGLES);else if(V.isLine){let Ct=Z.linewidth;Ct===void 0&&(Ct=1),T.setLineWidth(Ct*jt()),V.isLineSegments?ne.setMode(z.LINES):V.isLineLoop?ne.setMode(z.LINE_LOOP):ne.setMode(z.LINE_STRIP)}else V.isPoints?ne.setMode(z.POINTS):V.isSprite&&ne.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ne.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ct=V._multiDrawStarts,Bn=V._multiDrawCounts,ie=V._multiDrawCount,mn=Tt?B.get(Tt).bytesPerElement:1,Ki=L.get(Z).currentProgram.getUniforms();for(let sn=0;sn<ie;sn++)Ki.setValue(z,"_gl_DrawID",sn),ne.render(Ct[sn]/mn,Bn[sn])}else if(V.isInstancedMesh)ne.renderInstances(Qt,pe,V.count);else if(Y.isInstancedBufferGeometry){let Ct=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Bn=Math.min(Y.instanceCount,Ct);ne.renderInstances(Qt,pe,Bn)}else ne.render(Qt,pe)};function Dt(w,H,Y){w.transparent===!0&&w.side===We&&w.forceSinglePass===!1?(w.side=je,w.needsUpdate=!0,Wr(w,H,Y),w.side=xi,w.needsUpdate=!0,Wr(w,H,Y),w.side=We):Wr(w,H,Y)}this.compile=function(w,H,Y=null){Y===null&&(Y=w),p=it.get(Y),p.init(H),b.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),w!==Y&&w.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Z=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let Et=pt[Mt];Dt(Et,Y,V),Z.add(Et)}else Dt(pt,Y,V),Z.add(pt)}),b.pop(),p=null,Z},this.compileAsync=function(w,H,Y=null){let Z=this.compile(w,H,Y);return new Promise(V=>{function pt(){if(Z.forEach(function(Mt){L.get(Mt).currentProgram.isReady()&&Z.delete(Mt)}),Z.size===0){V(w);return}setTimeout(pt,10)}Gt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ee=null;function He(w){Ee&&Ee(w)}function kn(){Ri.stop()}function Nh(){Ri.start()}let Ri=new xd;Ri.setAnimationLoop(He),typeof self!="undefined"&&Ri.setContext(self),this.setAnimationLoop=function(w){Ee=w,j.setAnimationLoop(w),w===null?Ri.stop():Ri.start()},j.addEventListener("sessionstart",kn),j.addEventListener("sessionend",Nh),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(H),H=j.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,H,U),p=it.get(w,b.length),p.init(H),b.push(p),Ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),tt.setFromProjectionMatrix(Ut),St=this.localClippingEnabled,ht=J.init(this.clippingPlanes,St),g=nt.get(w,M.length),g.init(),M.push(g),j.enabled===!0&&j.isPresenting===!0){let pt=y.xr.getDepthSensingMesh();pt!==null&&Xo(pt,H,-1/0,y.sortObjects)}Xo(w,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(vt,yt),Yt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Yt&&ut.addToRenderList(g,w),this.info.render.frame++,ht===!0&&J.beginShadows();let Y=p.state.shadowsArray;st.render(Y,w,H),ht===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,V=g.transmissive;if(p.setupLights(),H.isArrayCamera){let pt=H.cameras;if(V.length>0)for(let Mt=0,Et=pt.length;Mt<Et;Mt++){let Tt=pt[Mt];Fh(Z,V,w,Tt)}Yt&&ut.render(w);for(let Mt=0,Et=pt.length;Mt<Et;Mt++){let Tt=pt[Mt];Oh(g,w,Tt,Tt.viewport)}}else V.length>0&&Fh(Z,V,w,H),Yt&&ut.render(w),Oh(g,w,H);U!==null&&(v.updateMultisampleRenderTarget(U),v.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(y,w,H),Lt.resetDefaultState(),E=-1,S=null,b.pop(),b.length>0?(p=b[b.length-1],ht===!0&&J.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Xo(w,H,Y,Z){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||tt.intersectsSprite(w)){Z&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ut);let Mt=F.update(w),Et=w.material;Et.visible&&g.push(w,Mt,Et,Y,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||tt.intersectsObject(w))){let Mt=F.update(w),Et=w.material;if(Z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),zt.copy(Mt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(Ut)),Array.isArray(Et)){let Tt=Mt.groups;for(let Bt=0,Ht=Tt.length;Bt<Ht;Bt++){let At=Tt[Bt],Qt=Et[At.materialIndex];Qt&&Qt.visible&&g.push(w,Mt,Qt,Y,zt.z,At)}}else Et.visible&&g.push(w,Mt,Et,Y,zt.z,null)}}let pt=w.children;for(let Mt=0,Et=pt.length;Mt<Et;Mt++)Xo(pt[Mt],H,Y,Z)}function Oh(w,H,Y,Z){let V=w.opaque,pt=w.transmissive,Mt=w.transparent;p.setupLightsView(Y),ht===!0&&J.setGlobalState(y.clippingPlanes,Y),Z&&T.viewport(N.copy(Z)),V.length>0&&Gr(V,H,Y),pt.length>0&&Gr(pt,H,Y),Mt.length>0&&Gr(Mt,H,Y),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Fh(w,H,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new jn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Cr:$n,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let pt=p.state.transmissionRenderTarget[Z.id],Mt=Z.viewport||N;pt.setSize(Mt.z,Mt.w);let Et=y.getRenderTarget();y.setRenderTarget(pt),y.getClearColor(K),at=y.getClearAlpha(),at<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&ut.render(Y);let Tt=y.toneMapping;y.toneMapping=_i;let Bt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ht===!0&&J.setGlobalState(y.clippingPlanes,Z),Gr(w,Y,Z),v.updateMultisampleRenderTarget(pt),v.updateRenderTargetMipmap(pt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let At=0,Qt=H.length;At<Qt;At++){let fe=H[At],pe=fe.object,Je=fe.geometry,ne=fe.material,Ct=fe.group;if(ne.side===We&&pe.layers.test(Z.layers)){let Bn=ne.side;ne.side=je,ne.needsUpdate=!0,kh(pe,Y,Z,Je,ne,Ct),ne.side=Bn,ne.needsUpdate=!0,Ht=!0}}Ht===!0&&(v.updateMultisampleRenderTarget(pt),v.updateRenderTargetMipmap(pt))}y.setRenderTarget(Et),y.setClearColor(K,at),Bt!==void 0&&(Z.viewport=Bt),y.toneMapping=Tt}function Gr(w,H,Y){let Z=H.isScene===!0?H.overrideMaterial:null;for(let V=0,pt=w.length;V<pt;V++){let Mt=w[V],Et=Mt.object,Tt=Mt.geometry,Bt=Z===null?Mt.material:Z,Ht=Mt.group;Et.layers.test(Y.layers)&&kh(Et,H,Y,Tt,Bt,Ht)}}function kh(w,H,Y,Z,V,pt){w.onBeforeRender(y,H,Y,Z,V,pt),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(y,H,Y,Z,w,pt),V.transparent===!0&&V.side===We&&V.forceSinglePass===!1?(V.side=je,V.needsUpdate=!0,y.renderBufferDirect(Y,H,Z,V,w,pt),V.side=xi,V.needsUpdate=!0,y.renderBufferDirect(Y,H,Z,V,w,pt),V.side=We):y.renderBufferDirect(Y,H,Z,V,w,pt),w.onAfterRender(y,H,Y,Z,V,pt)}function Wr(w,H,Y){H.isScene!==!0&&(H=he);let Z=L.get(w),V=p.state.lights,pt=p.state.shadowsArray,Mt=V.state.version,Et=q.getParameters(w,V.state,pt,H,Y),Tt=q.getProgramCacheKey(Et),Bt=Z.programs;Z.environment=w.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(w.isMeshStandardMaterial?A:_).get(w.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",wt),Bt=new Map,Z.programs=Bt);let Ht=Bt.get(Tt);if(Ht!==void 0){if(Z.currentProgram===Ht&&Z.lightsStateVersion===Mt)return zh(w,Et),Ht}else Et.uniforms=q.getUniforms(w),w.onBeforeCompile(Et,y),Ht=q.acquireProgram(Et,Tt),Bt.set(Tt,Ht),Z.uniforms=Et.uniforms;let At=Z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=J.uniform),zh(w,Et),Z.needsLights=yf(w),Z.lightsStateVersion=Mt,Z.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.lightProbe.value=V.state.probe,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.directionalShadowMap.value=V.state.directionalShadowMap,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotShadowMap.value=V.state.spotShadowMap,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMap.value=V.state.pointShadowMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Ht,Z.uniformsList=null,Ht}function Bh(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=ws.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function zh(w,H){let Y=L.get(w);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function xf(w,H,Y,Z,V){H.isScene!==!0&&(H=he),v.resetTextureUnits();let pt=H.fog,Mt=Z.isMeshStandardMaterial?H.environment:null,Et=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Ns,Tt=(Z.isMeshStandardMaterial?A:_).get(Z.envMap||Mt),Bt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ht=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),At=!!Y.morphAttributes.position,Qt=!!Y.morphAttributes.normal,fe=!!Y.morphAttributes.color,pe=_i;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(pe=y.toneMapping);let Je=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ne=Je!==void 0?Je.length:0,Ct=L.get(Z),Bn=p.state.lights;if(ht===!0&&(St===!0||w!==S)){let cn=w===S&&Z.id===E;J.setState(Z,w,cn)}let ie=!1;Z.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Bn.state.version||Ct.outputColorSpace!==Et||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==Tt||Z.fog===!0&&Ct.fog!==pt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==J.numPlanes||Ct.numIntersection!==J.numIntersection)||Ct.vertexAlphas!==Bt||Ct.vertexTangents!==Ht||Ct.morphTargets!==At||Ct.morphNormals!==Qt||Ct.morphColors!==fe||Ct.toneMapping!==pe||Ct.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Ct.__version=Z.version);let mn=Ct.currentProgram;ie===!0&&(mn=Wr(Z,H,V));let Ki=!1,sn=!1,Js=!1,me=mn.getUniforms(),Cn=Ct.uniforms;if(T.useProgram(mn.program)&&(Ki=!0,sn=!0,Js=!0),Z.id!==E&&(E=Z.id,sn=!0),Ki||S!==w){T.buffers.depth.getReversed()?(xt.copy(w.projectionMatrix),wp(xt),Ep(xt),me.setValue(z,"projectionMatrix",xt)):me.setValue(z,"projectionMatrix",w.projectionMatrix),me.setValue(z,"viewMatrix",w.matrixWorldInverse);let oi=me.map.cameraPosition;oi!==void 0&&oi.setValue(z,Ft.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&me.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&me.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,sn=!0,Js=!0)}if(V.isSkinnedMesh){me.setOptional(z,V,"bindMatrix"),me.setOptional(z,V,"bindMatrixInverse");let cn=V.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),me.setValue(z,"boneTexture",cn.boneTexture,v))}V.isBatchedMesh&&(me.setOptional(z,V,"batchingTexture"),me.setValue(z,"batchingTexture",V._matricesTexture,v),me.setOptional(z,V,"batchingIdTexture"),me.setValue(z,"batchingIdTexture",V._indirectTexture,v),me.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&me.setValue(z,"batchingColorTexture",V._colorsTexture,v));let js=Y.morphAttributes;if((js.position!==void 0||js.normal!==void 0||js.color!==void 0)&&ot.update(V,Y,mn),(sn||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,me.setValue(z,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Cn.envMap.value=Tt,Cn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(Cn.envMapIntensity.value=H.environmentIntensity),sn&&(me.setValue(z,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&vf(Cn,Js),pt&&Z.fog===!0&&W.refreshFogUniforms(Cn,pt),W.refreshMaterialUniforms(Cn,Z,Q,ft,p.state.transmissionRenderTarget[w.id]),ws.upload(z,Bh(Ct),Cn,v)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ws.upload(z,Bh(Ct),Cn,v),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&me.setValue(z,"center",V.center),me.setValue(z,"modelViewMatrix",V.modelViewMatrix),me.setValue(z,"normalMatrix",V.normalMatrix),me.setValue(z,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let cn=Z.uniformsGroups;for(let oi=0,li=cn.length;oi<li;oi++){let Hh=cn[oi];D.update(Hh,mn),D.bind(Hh,mn)}}return mn}function vf(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function yf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,H,Y){L.get(w.texture).__webglTexture=H,L.get(w.depthTexture).__webglTexture=Y;let Z=L.get(w);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,H){let Y=L.get(w);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,Y=0){U=w,R=H,P=Y;let Z=!0,V=null,pt=!1,Mt=!1;if(w){let Tt=L.get(w);if(Tt.__useDefaultFramebuffer!==void 0)T.bindFramebuffer(z.FRAMEBUFFER,null),Z=!1;else if(Tt.__webglFramebuffer===void 0)v.setupRenderTarget(w);else if(Tt.__hasExternalTextures)v.rebindTextures(w,L.get(w.texture).__webglTexture,L.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let At=w.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&L.has(At)&&(w.width!==At.image.width||w.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(w)}}let Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Mt=!0);let Ht=L.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?V=Ht[H][Y]:V=Ht[H],pt=!0):w.samples>0&&v.useMultisampledRTT(w)===!1?V=L.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?V=Ht[Y]:V=Ht,N.copy(w.viewport),$.copy(w.scissor),X=w.scissorTest}else N.copy(Rt).multiplyScalar(Q).floor(),$.copy(Xt).multiplyScalar(Q).floor(),X=se;if(T.bindFramebuffer(z.FRAMEBUFFER,V)&&Z&&T.drawBuffers(w,V),T.viewport(N),T.scissor($),T.setScissorTest(X),pt){let Tt=L.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,Y)}else if(Mt){let Tt=L.get(w.texture),Bt=H||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.__webglTexture,Y||0,Bt)}E=-1},this.readRenderTargetPixels=function(w,H,Y,Z,V,pt,Mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=L.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){T.bindFramebuffer(z.FRAMEBUFFER,Et);try{let Tt=w.texture,Bt=Tt.format,Ht=Tt.type;if(!Zt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Z&&Y>=0&&Y<=w.height-V&&z.readPixels(H,Y,Z,V,Ot.convert(Bt),Ot.convert(Ht),pt)}finally{let Tt=U!==null?L.get(U).__webglFramebuffer:null;T.bindFramebuffer(z.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(w,H,Y,Z,V,pt,Mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=L.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){let Tt=w.texture,Bt=Tt.format,Ht=Tt.type;if(!Zt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=w.width-Z&&Y>=0&&Y<=w.height-V){T.bindFramebuffer(z.FRAMEBUFFER,Et);let At=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,At),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),z.readPixels(H,Y,Z,V,Ot.convert(Bt),Ot.convert(Ht),0);let Qt=U!==null?L.get(U).__webglFramebuffer:null;T.bindFramebuffer(z.FRAMEBUFFER,Qt);let fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sp(z,fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,At),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.deleteBuffer(At),z.deleteSync(fe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,H=null,Y=0){w.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1]);let Z=Math.pow(2,-Y),V=Math.floor(w.image.width*Z),pt=Math.floor(w.image.height*Z),Mt=H!==null?H.x:0,Et=H!==null?H.y:0;v.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,Y,0,0,Mt,Et,V,pt),T.unbindTexture()},this.copyTextureToTexture=function(w,H,Y=null,Z=null,V=0){w.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,w=arguments[1],H=arguments[2],V=arguments[3]||0,Y=null);let pt,Mt,Et,Tt,Bt,Ht,At,Qt,fe,pe=w.isCompressedTexture?w.mipmaps[V]:w.image;Y!==null?(pt=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,Et=Y.isBox3?Y.max.z-Y.min.z:1,Tt=Y.min.x,Bt=Y.min.y,Ht=Y.isBox3?Y.min.z:0):(pt=pe.width,Mt=pe.height,Et=pe.depth||1,Tt=0,Bt=0,Ht=0),Z!==null?(At=Z.x,Qt=Z.y,fe=Z.z):(At=0,Qt=0,fe=0);let Je=Ot.convert(H.format),ne=Ot.convert(H.type),Ct;H.isData3DTexture?(v.setTexture3D(H,0),Ct=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(v.setTexture2DArray(H,0),Ct=z.TEXTURE_2D_ARRAY):(v.setTexture2D(H,0),Ct=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);let Bn=z.getParameter(z.UNPACK_ROW_LENGTH),ie=z.getParameter(z.UNPACK_IMAGE_HEIGHT),mn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ki=z.getParameter(z.UNPACK_SKIP_ROWS),sn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Tt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Bt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ht);let Js=w.isDataArrayTexture||w.isData3DTexture,me=H.isDataArrayTexture||H.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Cn=L.get(w),js=L.get(H),cn=L.get(Cn.__renderTarget),oi=L.get(js.__renderTarget);T.bindFramebuffer(z.READ_FRAMEBUFFER,cn.__webglFramebuffer),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let li=0;li<Et;li++)Js&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,L.get(w).__webglTexture,V,Ht+li),w.isDepthTexture?(me&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,L.get(H).__webglTexture,V,fe+li),z.blitFramebuffer(Tt,Bt,pt,Mt,At,Qt,pt,Mt,z.DEPTH_BUFFER_BIT,z.NEAREST)):me?z.copyTexSubImage3D(Ct,V,At,Qt,fe+li,Tt,Bt,pt,Mt):z.copyTexSubImage2D(Ct,V,At,Qt,fe+li,Tt,Bt,pt,Mt);T.bindFramebuffer(z.READ_FRAMEBUFFER,null),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else me?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ct,V,At,Qt,fe,pt,Mt,Et,Je,ne,pe.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Ct,V,At,Qt,fe,pt,Mt,Et,Je,pe.data):z.texSubImage3D(Ct,V,At,Qt,fe,pt,Mt,Et,Je,ne,pe):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,V,At,Qt,pt,Mt,Je,ne,pe.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,V,At,Qt,pe.width,pe.height,Je,pe.data):z.texSubImage2D(z.TEXTURE_2D,V,At,Qt,pt,Mt,Je,ne,pe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Bn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ie),z.pixelStorei(z.UNPACK_SKIP_PIXELS,mn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ki),z.pixelStorei(z.UNPACK_SKIP_IMAGES,sn),V===0&&H.generateMipmaps&&z.generateMipmap(Ct),T.unbindTexture()},this.copyTextureToTexture3D=function(w,H,Y=null,Z=null,V=0){return w.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,w=arguments[2],H=arguments[3],V=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,H,Y,Z,V)},this.initRenderTarget=function(w){L.get(w).__webglFramebuffer===void 0&&v.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?v.setTextureCube(w,0):w.isData3DTexture?v.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?v.setTexture2DArray(w,0):v.setTexture2D(w,0),T.unbindTexture()},this.resetState=function(){R=0,P=0,U=null,T.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}},Xa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qa=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},qe=new I,_r=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=yn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=yn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},xr=class extends Un{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},fs,nr=new I,ps=new I,ms=new I,gs=new mt,ir=new mt,Sd=new ue,da=new I,sr=new I,fa=new I,Hu=new mt,yl=new mt,Vu=new mt,Za=class extends Ce{constructor(t=new xr){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ya(e,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new _r(n,3,0,!1)),fs.setAttribute("uv",new _r(n,2,3,!1))}this.geometry=fs,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ps.setFromMatrixScale(this.matrixWorld),Sd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ps.multiplyScalar(-ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;pa(da.set(-.5,-.5,0),ms,a,ps,s,r),pa(sr.set(.5,-.5,0),ms,a,ps,s,r),pa(fa.set(.5,.5,0),ms,a,ps,s,r),Hu.set(0,0),yl.set(1,0),Vu.set(1,1);let o=t.ray.intersectTriangle(da,sr,fa,!1,nr);if(o===null&&(pa(sr.set(-.5,.5,0),ms,a,ps,s,r),yl.set(0,1),o=t.ray.intersectTriangle(da,fa,sr,!1,nr),o===null))return;let l=t.ray.origin.distanceTo(nr);l<t.near||l>t.far||e.push({distance:l,point:nr.clone(),uv:qn.getInterpolation(nr,da,sr,fa,Hu,yl,Vu,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function pa(i,t,e,n,s,r){gs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ir.x=r*gs.x-s*gs.y,ir.y=s*gs.x+r*gs.y):ir.copy(gs),i.copy(t),i.x+=ir.x,i.y+=ir.y,i.applyMatrix4(Sd)}var Pc=class extends Ke{constructor(t=null,e=1,n=1,s,r,a,o,l,c=on,h=on,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new ue,Gu=new ue,ma=[],Wu=new Kn,v_=new ue,rr=new $t,ar=new vi,Qn=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),Wu.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),ar.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(rr.geometry=this.geometry,rr.material=this.material,rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),Gu.multiplyMatrices(n,_s),rr.matrixWorld=Gu,rr.raycast(t,ma);for(let a=0,o=ma.length;a<o;a++){let l=ma[a];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pc(new Float32Array(s*this.count),s,this.count,rh,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ls=class extends Un{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new I,Ja=new I,Xu=new ue,or=new Ps,ga=new vi,Ml=new I,qu=new I,yr=class extends Ce{constructor(t=new Me,e=new Ls){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$a.fromBufferAttribute(e,s-1),Ja.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Ja);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,t.ray.intersectsSphere(ga)===!1)return;Xu.copy(s).invert(),or.copy(t.ray).applyMatrix4(Xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=h.getX(x),M=h.getX(x+1),b=_a(this,t,or,l,p,M);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(f),p=_a(this,t,or,l,x,g);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,g=m-1;x<g;x+=c){let p=_a(this,t,or,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=_a(this,t,or,l,m-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _a(i,t,e,n,s,r){let a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),Ja.fromBufferAttribute(a,r),e.distanceSqToSegment($a,Ja,Ml,qu)>n)return;Ml.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ml);if(!(l<t.near||l>t.far))return{distance:l,point:qu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Yu=new I,Zu=new I,ja=class extends yr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yu.fromBufferAttribute(e,s),Zu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yu.distanceTo(Zu);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vi=class extends Ke{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new mt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,l=new ue;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Mr=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ic=class extends Mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xa=new I,bl=new dh,Sl=new dh,wl=new dh,Lc=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xa.subVectors(s[0],s[1]).add(s[0]),c=xa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),bl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Sl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),wl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Sl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),wl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(bl.calc(l),Sl.calc(l),wl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $u(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function y_(i,t){let e=1-i;return e*e*t}function M_(i,t){return 2*(1-i)*i*t}function b_(i,t){return i*i*t}function dr(i,t,e,n){return y_(i,t)+M_(i,e)+b_(i,n)}function S_(i,t){let e=1-i;return e*e*e*t}function w_(i,t){let e=1-i;return 3*e*e*i*t}function E_(i,t){return 3*(1-i)*i*i*t}function T_(i,t){return i*i*i*t}function fr(i,t,e,n,s){return S_(i,t)+w_(i,e)+E_(i,n)+T_(i,s)}var Ka=class extends un{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dc=class extends un{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(fr(t,s.x,r.x,a.x,o.x),fr(t,s.y,r.y,a.y,o.y),fr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Qa=class extends un{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uc=class extends un{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},to=class extends un{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(t,s.x,r.x,a.x),dr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Nc=class extends un{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(dr(t,s.x,r.x,a.x),dr(t,s.y,r.y,a.y),dr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set($u(o,l.x,c.x,h.x,u.x),$u(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:Lc,CubicBezierCurve:Ka,CubicBezierCurve3:Dc,EllipseCurve:Mr,LineCurve:Qa,LineCurve3:Uc,QuadraticBezierCurve:to,QuadraticBezierCurve3:Nc,SplineCurve:eo}),Oc=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ju[s.type]().fromJSON(s))}return this}},no=class extends Oc{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Qa(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new to(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ka(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new eo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var br=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function M(){let y=new I,O=new I,R=0,P=(e-t)/n;for(let U=0;U<=r;U++){let E=[],S=U/r,N=S*(e-t)+t;for(let $=0;$<=s;$++){let X=$/s,K=X*l+o,at=Math.sin(K),et=Math.cos(K);O.x=N*at,O.y=-S*n+g,O.z=N*et,u.push(O.x,O.y,O.z),y.set(at,P,et).normalize(),d.push(y.x,y.y,y.z),f.push(X,1-S),E.push(m++)}x.push(E)}for(let U=0;U<s;U++)for(let E=0;E<r;E++){let S=x[E][U],N=x[E+1][U],$=x[E+1][U+1],X=x[E][U+1];(t>0||E!==0)&&(h.push(S,N,X),R+=3),(e>0||E!==r-1)&&(h.push(N,$,X),R+=3)}c.addGroup(p,R,0),p+=R}function b(y){let O=m,R=new mt,P=new I,U=0,E=y===!0?t:e,S=y===!0?1:-1;for(let $=1;$<=s;$++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;let N=m;for(let $=0;$<=s;$++){let K=$/s*l+o,at=Math.cos(K),et=Math.sin(K);P.x=E*et,P.y=g*S,P.z=E*at,u.push(P.x,P.y,P.z),d.push(0,S,0),R.x=at*.5+.5,R.y=et*.5*S+.5,f.push(R.x,R.y),m++}for(let $=0;$<s;$++){let X=O+$,K=N+$;y===!0?h.push(K,K+1,X):h.push(K+1,K,X),U+=3}c.addGroup(p,U,y===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sr=class i extends Gi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fc=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new I,y=new I,O=new I;for(let R=0;R<e.length;R+=3)f(e[R+0],b),f(e[R+1],y),f(e[R+2],O),l(b,y,O,M)}function l(M,b,y,O){let R=O+1,P=[];for(let U=0;U<=R;U++){P[U]=[];let E=M.clone().lerp(y,U/R),S=b.clone().lerp(y,U/R),N=R-U;for(let $=0;$<=N;$++)$===0&&U===R?P[U][$]=E:P[U][$]=E.clone().lerp(S,$/N)}for(let U=0;U<R;U++)for(let E=0;E<2*(R-U)-1;E++){let S=Math.floor(E/2);E%2===0?(d(P[U][S+1]),d(P[U+1][S]),d(P[U][S])):(d(P[U][S+1]),d(P[U+1][S+1]),d(P[U+1][S]))}}function c(M){let b=new I;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let M=new I;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=g(M)/2/Math.PI+.5,O=p(M)/Math.PI+.5;a.push(y,1-O)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){let b=a[M+0],y=a[M+2],O=a[M+4],R=Math.max(b,y,O),P=Math.min(b,y,O);R>.9&&P<.1&&(b<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),O<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function m(){let M=new I,b=new I,y=new I,O=new I,R=new mt,P=new mt,U=new mt;for(let E=0,S=0;E<r.length;E+=9,S+=6){M.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),R.set(a[S+0],a[S+1]),P.set(a[S+2],a[S+3]),U.set(a[S+4],a[S+5]),O.copy(M).add(b).add(y).divideScalar(3);let N=g(O);x(R,S+0,M,N),x(P,S+2,b,N),x(U,S+4,y,N)}}function x(M,b,y,O){O<0&&M.x===1&&(a[b]=M.x-1),y.x===0&&y.z===0&&(a[b]=O/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var va=new I,ya=new I,El=new I,Ma=new qn,io=class extends Me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(bs*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Ma;if(x.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Ma.getNormal(El),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let b=(M+1)%3,y=u[M],O=u[b],R=Ma[h[M]],P=Ma[h[b]],U=`${y}_${O}`,E=`${O}_${y}`;E in d&&d[E]?(El.dot(d[E].normal)<=r&&(f.push(R.x,R.y,R.z),f.push(P.x,P.y,P.z)),d[E]=null):U in d||(d[U]={index0:c[M],index1:c[b],normal:El.clone()})}}for(let m in d)if(d[m]){let{index0:x,index1:g}=d[m];va.fromBufferAttribute(o,x),ya.fromBufferAttribute(o,g),f.push(va.x,va.y,va.z),f.push(ya.x,ya.y,ya.z)}this.setAttribute("position",new ee(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},wr=class extends no{constructor(t){super(t),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new no().fromJSON(s))}return this}},A_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(n&&(r=L_(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],d=i[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Er(r,a,e,o,l,f,0),a}};function wd(i,t,e,n,s){let r,a;if(s===G_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=ju(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=ju(r,i[r],i[r+1],a);return a&&xo(a,a.next)&&(Ar(a),a=a.next),a}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xo(e,e.next)||ye(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Er(i,t,e,n,s,r,a){if(!i)return;!a&&r&&F_(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?C_(i,n,s,r):R_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Ar(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=P_(Wi(i),t,e),Er(i,t,e,n,s,r,2)):a===2&&I_(i,t,e,n,s,r):Er(Wi(i),t,e,n,s,r,1);break}}}function R_(i){let t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&vs(s,o,r,l,a,c,m.x,m.y)&&ye(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function C_(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,p=kc(f,m,t,e,n),M=kc(x,g,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=p&&y&&y.z<=M;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&vs(o,h,l,u,c,d,b.x,b.y)&&ye(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&vs(o,h,l,u,c,d,y.x,y.y)&&ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=x&&b.y>=m&&b.y<=g&&b!==s&&b!==a&&vs(o,h,l,u,c,d,b.x,b.y)&&ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&vs(o,h,l,u,c,d,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function P_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!xo(s,r)&&Ed(s,n,n.next,r)&&Tr(s,r)&&Tr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ar(n),Ar(n.next),n=i=r),n=n.next}while(n!==i);return Wi(n)}function I_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z_(a,o)){let l=Td(a,o);a=Wi(a,a.next),l=Wi(l,l.next),Er(a,t,e,n,s,r,0),Er(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function L_(i,t,e,n){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=wd(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(B_(c));for(s.sort(D_),r=0;r<s.length;r++)e=U_(s[r],e);return e}function D_(i,t){return i.x-t.x}function U_(i,t){let e=N_(i,t);if(!e)return t;let n=Td(e,i);return Wi(n,n.next),Wi(e,e.next)}function N_(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&vs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Tr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&O_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function O_(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function F_(i,t,e,n){let s=i;do s.z===0&&(s.z=kc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k_(s)}function k_(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function kc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function B_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function vs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function z_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H_(i,t)&&(Tr(i,t)&&Tr(t,i)&&V_(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||xo(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xo(i,t){return i.x===t.x&&i.y===t.y}function Ed(i,t,e,n){let s=Sa(ye(i,t,e)),r=Sa(ye(i,t,n)),a=Sa(ye(e,n,i)),o=Sa(ye(e,n,t));return!!(s!==r&&a!==o||s===0&&ba(i,e,t)||r===0&&ba(i,n,t)||a===0&&ba(e,i,n)||o===0&&ba(e,t,n))}function ba(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sa(i){return i>0?1:i<0?-1:0}function H_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function V_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Td(i,t){let e=new Bc(i.i,i.x,i.y),n=new Bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ju(i,t,e,n){let s=new Bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ar(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function G_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),Qu(n,t);let a=t.length;e.forEach(Ku);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Qu(n,e[l]);let o=A_.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var so=class i extends Fc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ro=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,m=new mt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let M=p+g,b=M,y=M+n+1,O=M+n+2,R=M+1;o.push(b,y,R),o.push(y,O,R)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ao=class i extends Me{constructor(t=new wr([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function c(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,m=d.holes;zi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let M=m[g];zi.isClockWise(M)===!0&&(m[g]=M.reverse())}let x=zi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let M=m[g];f=f.concat(M)}for(let g=0,p=f.length;g<p;g++){let M=f[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=x.length;g<p;g++){let M=x[g],b=M[0]+u,y=M[1]+u,O=M[2]+u;n.push(b,y,O),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return W_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function W_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ds=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let M=[],b=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let O=0;O<=e;O++){let R=O/e;u.x=-t*Math.cos(s+R*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+R*r)*Math.sin(a+b*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(R+y,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let b=h[p][M+1],y=h[p][M],O=h[p+1][M],R=h[p+1][M+1];(p!==0||a>0)&&f.push(b,y,R),(p!==n-1||l<Math.PI)&&f.push(y,O,R)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var wn=class extends Un{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var oo=class extends Un{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var lo=class extends Ls{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function wa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function X_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zc=class extends Us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-n;break;case Yh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,l=2*n-e;break;case Yh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,b=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let O=0;O!==o;++O)r[O]=p*a[h+O]+M*a[c+O]+b*a[l+O]+y*a[u+O];return r}},Hc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Vc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wa(e,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wa(t.times,Array),values:wa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case dc:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return dc;case this.InterpolantFactoryMethodSmooth:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&X_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=dc;var Xi=class extends En{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Ia;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends En{};Gc.prototype.ValueTypeName="color";var Wc=class extends En{};Wc.prototype.ValueTypeName="number";var Xc=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},co=class extends En{InterpolantFactoryMethodLinear(t){return new Xc(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends En{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ia;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends En{};qc.prototype.ValueTypeName="vector";var Yc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},q_=new Yc,Zc=class{constructor(t){this.manager=t!==void 0?t:q_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},uo=class extends ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tl=new ue,td=new I,ed=new I,$c=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;td.setFromMatrixPosition(t.matrixWorld),e.position.copy(td),ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ed),e.updateMatrixWorld(),Tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Jc=class extends $c{constructor(){super(new Ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fo=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fh="\\[\\]\\.:\\/",Y_=new RegExp("["+fh+"]","g"),ph="[^"+fh+"]",Z_="[^"+fh.replace("\\.","")+"]",$_=/((?:WC+[\/:])*)/.source.replace("WC",ph),J_=/(WCOD+)?/.source.replace("WCOD",Z_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Q_=new RegExp("^"+$_+J_+j_+K_+"$"),tx=["material","materials","bones","map"],jc=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y_,"")}static parseTrackName(t){let e=Q_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=jc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var Rr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var po=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kc);var Ad={type:"change"},gh={type:"start"},Cd={type:"end"},yo=new Ps,Rd=new vn,ex=Math.cos(70*pd.DEG2RAD),Le=new I,Qe=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mh=1e-6,Mo=class extends po{constructor(t,e=null){super(t,e),this.state=le.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yi.ROTATE,MIDDLE:Yi.DOLLY,RIGHT:Yi.PAN},this.touches={ONE:Zi.ROTATE,TWO:Zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new bn,this._lastTargetPosition=new I,this._quat=new bn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Rr,this._sphericalDelta=new Rr,this._scale=1,this._panOffset=new I,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new I,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ix.bind(this),this._onPointerDown=nx.bind(this),this._onPointerUp=sx.bind(this),this._onContextMenu=ux.bind(this),this._onMouseWheel=ox.bind(this),this._onKeyDown=lx.bind(this),this._onTouchStart=cx.bind(this),this._onTouchMove=hx.bind(this),this._onMouseDown=rx.bind(this),this._onMouseMove=ax.bind(this),this._interceptControlDown=dx.bind(this),this._interceptControlUp=fx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ad),this.update(),this.state=le.NONE}update(t=null){let e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Qe:n>Math.PI&&(n-=Qe),s<-Math.PI?s+=Qe:s>Math.PI&&(s-=Qe),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Le.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(yo.origin.copy(this.object.position),yo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yo.direction))<ex?this.object.lookAt(this.target):(Rd.setFromNormalAndCoplanarPoint(this.object.up,this.target),yo.intersectPlane(Rd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mh||this._lastTargetPosition.distanceToSquared(this.target)>mh?(this.dispatchEvent(Ad),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Qe/60*this.autoRotateSpeed*t:Qe/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Le.copy(s).sub(this.target);let r=Le.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Qe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Qe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Qe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function nx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function ix(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function sx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Cd),this.state=le.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case Yi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case Yi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(gh)}function ax(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function ox(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(gh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Cd))}function lx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function cx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case Zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case Zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case Zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(gh)}function hx(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function ux(i){this.enabled!==!1&&i.preventDefault()}function dx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Id(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Me,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Pd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let m=Pd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Pd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new _e(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ld=new Map;function px(i){let t=Ld.get(i);if(!t){let e=new kt(i);t=[e.r,e.g,e.b],Ld.set(i,t)}return t}var mx=(()=>{let i=new so(1,0).toNonIndexed(),t=i.attributes.position.array,e=[];for(let n=0;n<t.length;n+=9)e.push([[t[n],t[n+1],t[n+2]],[t[n+3],t[n+4],t[n+5]],[t[n+6],t[n+7],t[n+8]]]);return e})(),dn=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r=!1){let a=e[0]-t[0],o=e[1]-t[1],l=e[2]-t[2],c=n[0]-t[0],h=n[1]-t[1],u=n[2]-t[2],d=o*u-l*h,f=l*c-a*u,m=a*h-o*c;if(r&&f<0){let p=e;e=n,n=p,d=-d,f=-f,m=-m}let x=Math.hypot(d,f,m)||1;d/=x,f/=x,m/=x;let g=px(s);for(let p of[t,e,n])this.p.push(p[0],p[1],p[2]),this.n.push(d,f,m),this.c.push(g[0],g[1],g[2]);return this}quad(t,e,n,s,r,a=!1){return this.tri(t,e,n,r,a),this.tri(t,n,s,r,a),this}caja(t,e,n,s,r,a,o,l=0){let c=Math.cos(l),h=Math.sin(l),u=t/2,d=n/2,f=(x,g,p)=>[s+x*c+p*h,r+g,a-x*h+p*c],m=[f(-u,0,-d),f(u,0,-d),f(u,0,d),f(-u,0,d),f(-u,e,-d),f(u,e,-d),f(u,e,d),f(-u,e,d)];return this.quad(m[4],m[7],m[6],m[5],o),this.quad(m[0],m[1],m[2],m[3],o),this.quad(m[0],m[4],m[5],m[1],o),this.quad(m[1],m[5],m[6],m[2],o),this.quad(m[2],m[6],m[7],m[3],o),this.quad(m[3],m[7],m[4],m[0],o),this}piramide(t,e,n,s,r,a,o,l=0){let c=Math.cos(l),h=Math.sin(l),u=t/2,d=n/2,f=(b,y,O)=>[s+b*c+O*h,r+y,a-b*h+O*c],m=f(-u,0,-d),x=f(u,0,-d),g=f(u,0,d),p=f(-u,0,d),M=f(0,e,0);return this.tri(m,M,x,o),this.tri(x,M,g,o),this.tri(g,M,p,o),this.tri(p,M,m,o),this}dosAguas(t,e,n,s,r,a,o,l=0){let c=Math.cos(l),h=Math.sin(l),u=t/2,d=n/2,f=(y,O,R)=>[s+y*c+R*h,r+O,a-y*h+R*c],m=f(-u,0,-d),x=f(u,0,-d),g=f(u,0,d),p=f(-u,0,d),M=f(0,e,-d),b=f(0,e,d);return this.quad(m,p,b,M,o),this.quad(x,M,b,g,o),this.tri(m,M,x,o),this.tri(p,g,b,o),this}cilindro(t,e,n,s,r,a,o=8){for(let l=0;l<o;l++){let c=l/o*Math.PI*2,h=(l+1)/o*Math.PI*2,u=[n+Math.cos(c)*t,s,r+Math.sin(c)*t],d=[n+Math.cos(h)*t,s,r+Math.sin(h)*t],f=[u[0],s+e,u[2]],m=[d[0],s+e,d[2]];this.quad(u,f,m,d,a),this.tri([n,s+e,r],m,f,a)}return this}esfera(t,e,n,s,r,a=1){for(let o of mx)this.tri(...o.map(l=>[e+l[0]*t,n+l[1]*t*a,s+l[2]*t]),r);return this}poligono(t,e,n){let s=zi.triangulateShape(t.map(r=>new mt(r[0],r[1])),[]);for(let[r,a,o]of s)this.tri([t[r][0],e,t[r][1]],[t[a][0],e,t[a][1]],[t[o][0],e,t[o][1]],n,!0);return this}prisma(t,e,n,s,r){for(let a=0;a<t.length;a++){let o=t[a],l=t[(a+1)%t.length];this.quad([o[0],e,o[1]],[l[0],e,l[1]],[l[0],n,l[1]],[o[0],n,o[1]],s)}return this.poligono(t,n,r!=null?r:s)}cinta(t,e,n,s,r=0){let a=t.length;if(a<2)return this;let o=[],l=[];for(let c=0;c<a;c++){let h=t[Math.max(0,c-1)],u=t[Math.min(a-1,c+1)],d=u[0]-h[0],f=u[1]-h[1],m=Math.hypot(d,f)||1;d/=m,f/=m;let x=(typeof e=="function"?e(c):e)/2;o.push([t[c][0]+f*x,n,t[c][1]-d*x]),l.push([t[c][0]-f*x,n,t[c][1]+d*x])}for(let c=r;c<a-1;c++)this.quad(o[c],o[c+1],l[c+1],l[c],s,!0);return this}geometria(){let t=new Me;return t.setAttribute("position",new _e(new Float32Array(this.p),3)),t.setAttribute("normal",new _e(new Float32Array(this.n),3)),t.setAttribute("color",new _e(new Float32Array(this.c),3)),t}malla(t,e=!0,n=!0){let s=new $t(this.geometria(),t);return s.castShadow=e,s.receiveShadow=n,s.frustumCulled=!1,s}get tris(){return this.p.length/9}};var be={cl:{s0:-300,ds:4,p:[[-230.1,188.1],[-226.8,185.8],[-223.5,183.5],[-220.3,181.2],[-217,178.9],[-213.7,176.6],[-210.4,174.3],[-207.2,172.1],[-203.9,169.8],[-200.6,167.5],[-197.3,165.2],[-194.1,162.9],[-190.8,160.6],[-187.5,158.3],[-184.2,156],[-180.9,153.8],[-177.6,151.5],[-174.3,149.2],[-171.1,146.9],[-167.8,144.6],[-164.5,142.3],[-161.2,140.1],[-157.9,137.7],[-154.7,135.4],[-151.4,133.1],[-148.1,130.8],[-144.9,128.5],[-141.6,126.2],[-138.4,123.9],[-135.1,121.6],[-131.8,119.2],[-128.6,116.9],[-125.3,114.6],[-122.1,112.3],[-118.8,110],[-115.6,107.6],[-112.3,105.3],[-109.1,103],[-105.8,100.6],[-102.5,98.3],[-99.3,96],[-96,93.7],[-92.8,91.3],[-89.5,89],[-86.3,86.7],[-83,84.4],[-79.8,82],[-76.5,79.7],[-73.3,77.4],[-70,75.1],[-66.7,72.7],[-63.5,70.4],[-60.2,68.1],[-57,65.7],[-53.8,63.3],[-50.6,60.9],[-47.4,58.5],[-44.3,56],[-41.3,53.4],[-38.3,50.8],[-35.2,48.1],[-32.3,45.4],[-29.5,42.5],[-26.8,39.6],[-24,36.8],[-21.2,33.9],[-18.7,30.8],[-16.4,27.5],[-14.1,24.2],[-11.8,21],[-9.5,17.7],[-7.5,14.2],[-5.7,10.7],[-3.9,7.1],[-2,3.5],[-1,-.3],[.1,-4.1],[1.1,-8],[2.1,-11.8],[2.6,-15.7],[3,-19.7],[3.4,-23.6],[3.8,-27.6],[4.2,-31.5],[4.6,-35.5],[5,-39.4],[5.4,-43.4],[5.5,-47.3],[5.4,-51.3],[5.3,-55.3],[5.2,-59.2],[5,-63.2],[4.9,-67.2],[4.8,-71.1],[4.7,-75.1],[4.5,-79.1],[4.4,-83],[4.3,-87],[3.8,-90.9],[3.3,-94.9],[2.8,-98.8],[2.3,-102.7],[1.8,-106.7],[1.4,-110.6],[.9,-114.6],[.4,-118.5],[-.1,-122.4],[-.6,-126.4],[-1.1,-130.3],[-1.7,-134.2],[-2.2,-138.2],[-2.8,-142.1],[-3.3,-146],[-3.9,-150],[-4.4,-153.9],[-5,-157.8],[-5.5,-161.8],[-6.1,-165.7],[-6.6,-169.6],[-7.2,-173.5],[-7.7,-177.5],[-8.3,-181.4],[-8.9,-185.3],[-9.5,-189.3],[-10,-193.2],[-10.6,-197.1],[-11.2,-201],[-11.8,-205],[-12.4,-208.9],[-12.9,-212.8],[-13.5,-216.7],[-14.1,-220.7],[-14.7,-224.6],[-15.3,-228.5],[-15.8,-232.4],[-16.4,-236.4],[-17,-240.3],[-17.6,-244.2],[-18.2,-248.1],[-18.8,-252.1],[-19.4,-256],[-20,-259.9],[-20.6,-263.8],[-21.2,-267.7],[-21.8,-271.7],[-22.4,-275.6],[-23,-279.5],[-23.6,-283.4],[-24.2,-287.4],[-24.8,-291.3],[-25.4,-295.2],[-26,-299.1],[-26.7,-303],[-27.3,-307],[-27.9,-310.9],[-28.5,-314.8],[-29.2,-318.7],[-29.8,-322.7],[-30.4,-326.6],[-31,-330.6],[-31.7,-334.6],[-32.3,-338.5],[-32.9,-342.5],[-33.6,-346.4],[-34.2,-350.4],[-34.8,-354.3],[-35.5,-358.3],[-36.1,-362.2],[-36.8,-366.2],[-37.4,-370.1],[-38.1,-374.1],[-38.7,-378],[-39.4,-382],[-40.1,-385.9],[-40.7,-389.9],[-41.4,-393.8],[-42,-397.8],[-42.7,-401.7],[-43.4,-405.7],[-44,-409.6],[-44.7,-413.6],[-45.4,-417.5],[-46.1,-421.5],[-46.7,-425.4],[-47.4,-429.3],[-48.1,-433.3],[-48.8,-437.3],[-49.4,-441.2],[-50.1,-445.2],[-50.8,-449.2],[-51.4,-453.1],[-52.1,-457.1],[-52.8,-461.1],[-53.4,-465],[-54.1,-469],[-54.8,-473],[-55.4,-477],[-56.1,-480.9],[-56.8,-484.9],[-57.4,-488.9],[-58.1,-492.8],[-58.8,-496.8],[-59.4,-500.8],[-60.1,-504.7],[-60.7,-508.7],[-61.4,-512.7],[-62,-516.7],[-62.7,-520.6],[-63.3,-524.6],[-64,-528.6],[-64.6,-532.6],[-65.3,-536.5],[-65.9,-540.5],[-66.6,-544.5],[-67.2,-548.4],[-67.9,-552.4],[-68.5,-556.4],[-69.2,-560.4],[-69.8,-564.3],[-70.5,-568.3],[-71.2,-572.3],[-71.8,-576.2],[-72.5,-580.2],[-73.1,-584.2],[-73.8,-588.1],[-74.5,-592.1],[-75.1,-596.1],[-75.8,-600.1],[-76.5,-604],[-77.2,-608],[-77.9,-611.9],[-78.6,-615.9],[-79.3,-619.9],[-80.1,-623.8],[-80.8,-627.8],[-81.5,-631.7],[-82.2,-635.7],[-82.9,-639.7],[-83.5,-643.6],[-84.2,-647.6],[-84.9,-651.6],[-85.6,-655.5],[-86.2,-659.4],[-86.9,-663.3],[-87.6,-667.3],[-88.3,-671.2],[-88.9,-675.1],[-89.6,-679],[-90.3,-682.9],[-90.9,-686.9],[-91.5,-690.8],[-92.2,-694.7],[-92.8,-698.6],[-93.5,-702.6],[-94.1,-706.5],[-94.8,-710.4],[-95.4,-714.3],[-96.1,-718.3],[-96.7,-722.2],[-97.4,-726.1],[-98,-730],[-98.7,-734],[-99.3,-737.9],[-99.9,-741.8],[-100.6,-745.7],[-101.2,-749.7],[-101.9,-753.6],[-102.5,-757.5],[-103.2,-761.5],[-103.8,-765.4],[-104.5,-769.3],[-105.1,-773.2],[-105.8,-777.2],[-106.4,-781.1],[-107.1,-785],[-107.7,-788.9],[-108.3,-792.9],[-109,-796.8],[-109.6,-800.7],[-110.3,-804.6],[-110.9,-808.6],[-111.6,-812.5],[-112.2,-816.4],[-112.9,-820.3],[-113.5,-824.3],[-114.2,-828.2],[-114.8,-832.1],[-115.5,-836],[-116.1,-840],[-116.8,-843.9],[-117.4,-847.8],[-118.1,-851.7],[-118.7,-855.7],[-119.4,-859.6],[-120,-863.5],[-120.7,-867.4],[-121.3,-871.4],[-122,-875.3],[-122.6,-879.3],[-123.3,-883.2],[-124,-887.1],[-124.6,-891.1],[-125.3,-895],[-125.9,-899],[-126.6,-902.9],[-127.3,-906.9],[-127.9,-910.8],[-128.6,-914.8],[-129.2,-918.7],[-129.9,-922.7],[-130.6,-926.6],[-131.2,-930.6],[-131.9,-934.5],[-132.5,-938.5],[-133.2,-942.4],[-133.8,-946.3],[-134.5,-950.3],[-135.1,-954.2],[-135.8,-958.2],[-136.5,-962.1],[-137.1,-966.1],[-137.8,-970],[-138.4,-974],[-139.1,-977.9],[-139.7,-981.9],[-140.4,-985.8],[-141,-989.8],[-141.7,-993.7],[-142.3,-997.7],[-143,-1001.6],[-143.7,-1005.6],[-144.3,-1009.5],[-144.9,-1013.5],[-145.6,-1017.4],[-146.2,-1021.3],[-146.9,-1025.3],[-147.5,-1029.2],[-148.2,-1033.2],[-148.8,-1037.1],[-149.5,-1041.1],[-150.1,-1045],[-150.8,-1049],[-151.4,-1052.9],[-152,-1056.9],[-152.7,-1060.8],[-153.3,-1064.8],[-154,-1068.7],[-154.6,-1072.7],[-155.2,-1076.6],[-155.9,-1080.6],[-156.5,-1084.5],[-157.2,-1088.5],[-157.8,-1092.4],[-158.4,-1096.4],[-159.1,-1100.3],[-159.7,-1104.3],[-160.3,-1108.2],[-161,-1112.2],[-161.6,-1116.1],[-162.2,-1120.1],[-162.9,-1124],[-163.5,-1128],[-164.2,-1131.9],[-164.8,-1135.9],[-165.5,-1139.8],[-166.1,-1143.8],[-166.8,-1147.7],[-167.4,-1151.7],[-168.1,-1155.6],[-168.7,-1159.6],[-169.4,-1163.5],[-170,-1167.5],[-170.7,-1171.4],[-171.4,-1175.4],[-172,-1179.3],[-172.7,-1183.2],[-173.4,-1187.2],[-174,-1191.1],[-174.7,-1195.1],[-175.4,-1199],[-176,-1203],[-176.7,-1206.9],[-177.3,-1210.9],[-178,-1214.8],[-178.6,-1218.8],[-179.3,-1222.7],[-180,-1226.7],[-180.6,-1230.6],[-181.2,-1234.6],[-181.8,-1238.5],[-182.4,-1242.5],[-183,-1246.4],[-183.6,-1250.4],[-184.3,-1254.3],[-184.9,-1258.3],[-185.5,-1262.2],[-186.2,-1266.2],[-186.8,-1270.1],[-187.5,-1274.1],[-188.2,-1278],[-188.9,-1281.9],[-189.6,-1285.9],[-190.3,-1289.8],[-190.9,-1293.8],[-191.6,-1297.7],[-192.3,-1301.6],[-193,-1305.6],[-193.6,-1309.5],[-194.3,-1313.5],[-195,-1317.4],[-195.7,-1321.4],[-196.4,-1325.3],[-197,-1329.2],[-197.7,-1333.2],[-198.4,-1337.1],[-199,-1341.1],[-199.7,-1345],[-200.4,-1349],[-201.1,-1352.9],[-201.7,-1356.8],[-202.4,-1360.8],[-203.1,-1364.7],[-203.8,-1368.7],[-204.4,-1372.6],[-205.1,-1376.6],[-205.8,-1380.5],[-206.5,-1384.4],[-207.1,-1388.4],[-207.8,-1392.3],[-208.4,-1396.3],[-209.1,-1400.2],[-209.7,-1404.2],[-210.4,-1408.1],[-211,-1412.1],[-211.7,-1416],[-212.4,-1420],[-213,-1423.9],[-213.7,-1427.8],[-214.3,-1431.8],[-215,-1435.7],[-215.6,-1439.7],[-216.3,-1443.6],[-216.9,-1447.6],[-217.6,-1451.5],[-218.2,-1455.5],[-218.9,-1459.4],[-219.6,-1463.4],[-220.2,-1467.3],[-220.8,-1471.3],[-221.5,-1475.2],[-222.1,-1479.2],[-222.7,-1483.1],[-223.4,-1487.1],[-224,-1491],[-224.6,-1495],[-225.3,-1498.9],[-225.9,-1502.9],[-226.6,-1506.8],[-227.2,-1510.8],[-227.8,-1514.7],[-228.5,-1518.6],[-229.1,-1522.6],[-229.7,-1526.5],[-230.4,-1530.5],[-231,-1534.4],[-231.6,-1538.4]]},lat:{"0E":{in:[[13.1,-.5],[19.8,.9],[28.7,5.4],[32.9,14.1]],out:[[11.6,4.8],[20.6,9.7],[32.9,14.1]],uno:1,w:6,k:"residential",Lin:45,inv:[[[13.1,-.5],[19.8,.9],[28.7,5.4],[32.9,14.1],[-23.8,55.1],[-45.4,63.2]],[[13.1,-.5],[19.8,.9],[28.7,5.4],[32.9,14.1],[59.6,164.8]]],outv:[[[11.6,4.8],[20.6,9.7],[32.9,14.1],[20.9,-39.3],[14.3,-44.6]],[[11.6,4.8],[20.6,9.7],[32.9,14.1],[59.6,164.8]],[[11.6,4.8],[20.6,9.7],[32.9,14.1],[45.4,3.9]]]},"0W":{in:[[-24.9,16.1],[-38.6,23.2],[-46.5,44.5],[-47.2,52.7]],out:[[-24.9,16.1],[-38.6,23.2],[-46.5,44.5],[-47.2,52.7]],uno:0,w:5,k:"living_street",Lin:59},"1E":{in:[[-14.4,-311.8],[8.2,-306]],out:[[-14.4,-311.8],[8.2,-306]],uno:0,w:6,k:"residential",Lin:31,inv:[[[-14.4,-311.8],[8.2,-306],[3.3,-202.8]],[[-14.4,-311.8],[8.2,-306],[19,-431.9]]],outv:[[[-14.4,-311.8],[8.2,-306],[3.3,-202.8]],[[-14.4,-311.8],[8.2,-306],[19,-431.9]]]},"1W":{in:[[-42.9,-319],[-117.2,-322.9],[-278.5,-328.1]],out:[[-42.9,-319],[-117.2,-322.9],[-278.5,-328.1]],uno:0,w:6,k:"residential",Lin:700},"2E":{in:[[-34.6,-434.2],[9.5,-447.6]],out:[[-34.2,-432.3],[11.4,-431.2]],uno:1,w:8,k:"tertiary",Lin:52,inv:[[[-34.6,-434.2],[9.5,-447.6],[67.4,-444.5]],[[-34.6,-434.2],[9.5,-447.6],[.6,-582.9]]],outv:[[[-34.2,-432.3],[11.4,-431.2],[55.2,-438.3]]]},"2W":{in:null,out:[[-61.5,-431.3],[-133.9,-421.2],[-291.2,-395.4]],uno:1,w:6,k:"residential",Lin:0},"3E":{in:[[-71.2,-651.8],[7.7,-673.3],[172.9,-723.8]],out:[[-71.2,-651.8],[7.7,-673.3],[172.9,-723.8]],uno:0,w:8,k:"tertiary",Lin:718},"3W":{in:null,out:[[-98.3,-650.1],[-169.3,-640.1],[-326.1,-614.6]],uno:1,w:6,k:"residential",Lin:0},"4W":{in:null,out:[[-134.5,-868.2],[-360.6,-831.1]],uno:1,w:6,k:"residential",Lin:0}},acc:[{s:-127.1,k:"service",w:4.6,way:"912655176",ent:[[13.5,-127.4],[45.3,-128],[48.1,-83.8]],sal:[[13.5,-127.4],[45.3,-128],[48.1,-83.8]]},{s:-81.3,k:"residential",w:6,way:"701093233",ent:[[13.5,-85],[48.1,-83.8],[131.3,-88.9]],sal:[[13.5,-85],[48.1,-83.8],[131.3,-88.9]]},{s:125.6,k:"residential",w:6,way:"498403937",ent:[[13.2,120.3],[120.1,56.7]],sal:[[13.2,120.3],[120.1,56.7]]},{s:183.1,k:"unclassified",w:6.5,way:"498952658",ent:[[13.5,201],[33.7,300.4]],sal:[[13.5,201],[33.7,300.4]]},{s:489,k:"residential",w:6,way:"709381073",ent:[[13.4,484],[59.6,449]],sal:null},{s:603.5,k:"residential",w:6,way:"319495415",ent:null,sal:[[13.5,601.8],[151.7,548]]},{s:1057,k:"residential",w:6,way:"418862626",ent:[[13.5,1056.9],[158.4,1052]],sal:[[13.5,1056.9],[158.4,1052]]},{s:1107.7,k:"service",w:4.6,way:"912655173",ent:null,sal:[[13.5,1107.5],[119.1,1105.3]]},{s:1137.4,k:"service",w:4.6,way:"912655171",ent:null,sal:[[13.5,1137.1],[74,1135.8]]},{s:1282.6,k:"service",w:4.6,way:"912655166",ent:[[13.5,1282.7],[50.4,1283],[76.3,1268]],sal:[[13.5,1282.7],[50.4,1283],[76.3,1268]]},{s:1302.1,k:"service",w:4.6,way:"912655189",ent:[[13.5,1301.6],[72,1295.3],[81.2,1238.2]],sal:[[13.5,1301.6],[72,1295.3],[81.2,1238.2]]},{s:1334.3,k:"service",w:4.6,way:"912655188",ent:[[13.5,1334.2],[59.4,1333.1],[61.7,1315.8]],sal:[[13.5,1334.2],[59.4,1333.1],[61.7,1315.8]]}],calles:[{k:"tertiary",w:8,p:[[36.9,-1385.3],[31.2,-1375.2],[29.4,-1302.2],[24.8,-1286.4],[16.2,-1272.3],[4.9,-1259.4],[-17.4,-1246.8],[-132.3,-1231.5]],u:1},{k:"secondary",w:9,p:[[-228.3,-1216.5],[-437.8,-1191.3],[-568.9,-1179.1],[-622.7,-1169.4]],u:1},{k:"primary_link",w:5.5,p:[[-194,-1260.7],[-204,-1236.5],[-213.6,-1224.4]],u:1},{k:"secondary",w:9,p:[[-128,-1219.3],[-17.2,-1233.2],[2.2,-1241.3],[19.6,-1253.5],[32.5,-1268.2],[40.3,-1284.6],[45.4,-1301.5],[46.4,-1324.1],[40.2,-1474.7],[35.2,-1490.5]],u:1},{k:"primary_link",w:5.5,p:[[-161.1,-1172.6],[-154.9,-1189.8],[-141.8,-1205.2]],u:1},{k:"secondary",w:9,p:[[35.2,-1490.5],[33.2,-1475],[39.7,-1324.1],[38.7,-1302.7],[26.8,-1271.9],[15,-1258.5],[-1.1,-1247.2],[-19,-1239.7],[-128.7,-1226]],u:1},{k:"secondary",w:9,p:[[-622.7,-1169.4],[-597.3,-1168.1],[-577,-1170.1],[-227.5,-1209.9]],u:1},{k:"tertiary",w:8,p:[[-132.3,-1231.5],[-217.5,-1224.2]],u:1},{k:"tertiary",w:8,p:[[-528.2,-1175.2],[-493.7,-1169.3],[-416,-1178.7],[-200.7,-1198.6],[-185.6,-1203.4],[-167,-1205.3]],u:1},{k:"tertiary",w:8,p:[[382.1,-315],[423.2,-310.3],[522.5,-306.9],[587.7,-302],[608.9,-296.2],[624.6,-288.5],[635.6,-271.5],[641.2,-256.9],[643.6,-255.6],[719,-238.6],[766.3,-166.3]],u:1},{k:"tertiary",w:8,p:[[66.9,-439.6],[88.6,-431.9],[210.7,-375.4],[311.2,-332.2],[382.1,-315]],u:1},{k:"secondary",w:9,p:[[-1468.6,-1077.6],[-1442.6,-1078.7],[-1375.2,-1088],[-1135.1,-1114.4],[-942.5,-1132.9],[-622.7,-1169.4]],u:0},{k:"tertiary",w:8,p:[[55.2,-438.3],[66.9,-439.6]],u:1},{k:"tertiary",w:8,p:[[67.4,-444.5],[9.5,-447.6]],u:1},{k:"tertiary",w:8,p:[[-40.6,-432.4],[11.4,-431.2]],u:1},{k:"residential",w:6,p:[[-66.2,-596.9],[83.6,-566.5],[141.6,-557.7],[207.7,-551.5],[280.3,-550.8],[369.6,-567.1],[417.9,-583.7],[538.1,-631.7]],u:1},{k:"residential",w:6,p:[[-45.4,63.2],[-23.8,55.1],[32.9,14.1]],u:1},{k:"residential",w:6,p:[[45.4,3.9],[125.3,-59.1],[231.3,-154.2],[235.3,-163.1],[250.5,-178],[330.6,-250.7],[360.7,-284.3],[382.1,-315]],u:0},{k:"tertiary",w:8,p:[[98.7,475.8],[245.2,531.6],[305.2,557.1],[364.5,598.9]],u:0},{k:"tertiary",w:8,p:[[-194.1,172.1],[-172.4,194.9],[-117.2,266.2],[-7.1,390.6],[65.9,456.8]],u:0},{k:"residential",w:6,p:[[107.1,239.3],[59.6,164.8],[32.9,14.1],[20.9,-39.3],[14.3,-44.6]],u:0},{k:"tertiary",w:8,p:[[-203.2,160],[-194.1,172.1]],u:0},{k:"tertiary_link",w:5.5,p:[[-132.3,-1231.5],[-128.3,-1206.7]],u:1},{k:"residential",w:6,p:[[-113.8,-871.6],[-128.1,-869.2]],u:0},{k:"tertiary_link",w:5.5,p:[[-214.1,-1197.6],[-217.5,-1224.2]],u:1},{k:"tertiary",w:8,p:[[562,-919.2],[535.5,-861],[522.6,-841.1],[504.9,-828.7],[470.6,-813.4],[7.7,-673.3],[-76.8,-650.3]],u:0},{k:"residential",w:6,p:[[-1.9,-619.6],[9.5,-447.6]],u:0},{k:"residential",w:6,p:[[-21.6,-313.7],[-35.6,-319.9]],u:0},{k:"residential",w:6,p:[[-152,125.1],[-144.1,136.6]],u:1},{k:"tertiary",w:8,p:[[-217.5,-1224.2],[-427.9,-1202.3],[-496.1,-1192.9],[-519.8,-1183.9]],u:1},{k:"primary_link",w:5.5,p:[[-200.7,-1198.6],[-188.2,-1189.3],[-181.5,-1179.1]],u:1},{k:"primary_link",w:5.5,p:[[-143.5,-1230.6],[-159.8,-1240.4],[-175.4,-1256.3]],u:1},{k:"residential",w:6,p:[[-120,-904.9],[168.4,-895.9],[241,-898],[349.9,-895.5],[406.8,-886.4]],u:0},{k:"residential",w:6,p:[[-103.2,-904.4],[29.3,-627.2]],u:0},{k:"residential",w:6,p:[[-67.8,-830.7],[97.7,-898.3]],u:0},{k:"residential",w:6,p:[[-28.8,-749.8],[448.7,-899.4]],u:0},{k:"residential",w:6,p:[[142.9,-804.3],[172.9,-723.8]],u:0},{k:"residential",w:6,p:[[309,497.4],[396.6,564.6]],u:0},{k:"residential",w:6,p:[[495.3,145.4],[475.1,174.2],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[336,262.5],[384.9,231.7],[404.3,209.8],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[116,-51.5],[291.1,54],[350.2,75.5],[453.5,104.8]],u:0},{k:"residential",w:6,p:[[495.3,145.4],[500,138.4],[500.1,130.8],[496.2,123.6],[462.3,106.3],[453.5,104.8]],u:1},{k:"residential",w:6,p:[[495.5,138.9],[511.6,138.5],[520,135.2]],u:0},{k:"residential",w:6,p:[[171.5,-99.5],[296.4,-72.1],[352.5,-63.4],[405.9,-57.8],[553.8,-34.4]],u:0},{k:"residential",w:6,p:[[387.8,85.4],[378.8,120.2],[377.5,152.3],[361.4,184.4],[322.1,170.1],[296.4,222.1]],u:0},{k:"residential",w:6,p:[[130.3,215.9],[162.8,213.3],[255,149.6],[273.9,149.2],[332.4,109],[350.2,75.5]],u:0},{k:"residential",w:6,p:[[-143.4,484.9],[107.1,239.3],[291.1,54],[398.3,-58.6]],u:0},{k:"track",w:3.2,p:[[-272,514.4],[-267.1,492.7],[-250.4,465.6],[-218.1,439.2],[-181.4,434.2],[-126.5,468.4]],u:0},{k:"track",w:3.2,p:[[-143.4,484.9],[-131.3,541],[-51.2,560.4]],u:0},{k:"residential",w:6,p:[[93.5,76.3],[93.5,76.3]],u:0},{k:"residential",w:6,p:[[122.3,176.5],[122.3,176.5]],u:0},{k:"residential",w:6,p:[[143.6,37],[143.6,37]],u:0},{k:"residential",w:6,p:[[219.1,9.5],[208.6,35],[171.6,60.3],[159.2,83.4],[144.1,95.7],[122.2,92.3],[97.8,73.3]],u:0},{k:"residential",w:6,p:[[145.7,18.7],[139.7,7.4],[119.3,-1.3],[96.6,19.6],[100.7,42.4],[92.9,60.6]],u:0},{k:"residential",w:6,p:[[84.1,72.6],[93.5,156.6],[108.3,166.4]],u:0},{k:"residential",w:6,p:[[125.4,162.9],[185.5,113.8],[193.8,90.7],[217.9,74.9],[221.8,46.4],[208.6,35]],u:0},{k:"residential",w:6,p:[[217.9,74.9],[233.3,67.8],[235.3,54.2],[221.8,46.4]],u:0},{k:"residential",w:6,p:[[166.3,-57.1],[190,-72.6],[227.8,-44.7],[265.8,-29.2],[294.4,-47.1],[311.4,-50.8]],u:0},{k:"residential",w:6,p:[[222,-68.4],[221.3,-48.6]],u:0},{k:"residential",w:6,p:[[219.1,9.5],[300.4,-23],[352.5,-63.4]],u:0},{k:"residential",w:6,p:[[393.6,86.9],[407.5,-9.5],[405.9,-57.8]],u:0},{k:"residential",w:6,p:[[405.9,-57.8],[413.1,-179.5],[420.6,-238.5]],u:1},{k:"residential",w:6,p:[[231.3,-154.2],[275.1,-104],[279.3,-101.5]],u:0},{k:"residential",w:6,p:[[250.5,-178],[349.6,-124.7],[353.1,-124.9]],u:0},{k:"residential",w:6,p:[[574.1,-219.4],[516.1,-227.8],[420.6,-238.5],[399.5,-238.7],[330.6,-250.7]],u:1},{k:"residential",w:6,p:[[409.6,-131.9],[516.1,-136.1],[553.8,-134.5]],u:0},{k:"residential",w:6,p:[[425.6,-341.5],[460.2,-360.1],[497.9,-384.5],[545,-398],[551.3,-397]],u:0},{k:"residential",w:6,p:[[448.7,-899.4],[560.9,-927.3]],u:0},{k:"residential",w:6,p:[[39.6,-609.2],[114,-604.4],[226.7,-605.3],[269.9,-602.1],[292.8,-608.4],[389.6,-659],[423.7,-682.2],[441.7,-690.8],[487.6,-697.8],[502.7,-705.3]],u:0},{k:"residential",w:6,p:[[538.1,-631.7],[502.7,-705.3],[479.2,-768.1],[470.6,-813.4],[398.7,-1087.6],[363.5,-1246.3],[357.6,-1266.5],[343.2,-1283.8],[312.6,-1327.2],[304.2,-1345],[294,-1379.4],[286.9,-1394.8],[275.9,-1409.5],[267.1,-1429.8],[262.8,-1467.7],[264.5,-1488.3],[272.3,-1510.9],[289,-1544.1],[329.3,-1639]],u:0},{k:"residential",w:6,p:[[-141.6,-1043.3],[7.6,-1062.1],[249.1,-1089.3],[385.6,-1141.9]],u:0},{k:"residential",w:6,p:[[-41.5,-902.7],[-66.2,-1052.8]],u:1},{k:"residential",w:6,p:[[7.6,-1062.1],[30.6,-900.6]],u:0},{k:"residential",w:6,p:[[76.4,-1070.1],[97.7,-898.3]],u:0},{k:"residential",w:6,p:[[148.9,-1078.3],[168.4,-895.9]],u:0},{k:"residential",w:6,p:[[199,-1084],[253.2,-838.6]],u:0},{k:"residential",w:6,p:[[285.3,-1103.2],[357,-870.9]],u:0},{k:"residential",w:6,p:[[293.9,-851.2],[321.4,-767.1]],u:0},{k:"residential",w:6,p:[[29.3,-627.2],[310,-707.4]],u:0},{k:"residential",w:6,p:[[308.5,-763.1],[313.1,-619.2]],u:0},{k:"residential",w:6,p:[[357,-870.9],[384.9,-787.7],[389.6,-659],[408.9,-626.1],[414.2,-611.4],[417.9,-583.7]],u:0},{k:"residential",w:6,p:[[535.5,-861],[561,-799.8],[552.1,-785.7],[498,-720.3]],u:0},{k:"residential",w:6,p:[[51,-1282.7],[69.9,-1274],[199,-1084]],u:0},{k:"residential",w:6,p:[[76.4,-1070.1],[90.1,-1084.8],[234.7,-1178.6],[354.5,-1270.2]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[278.6,-1100.7]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[67.1,-1476.8],[87.2,-1595.1],[116.9,-1718.2],[194,-1875.2]],u:0},{k:"residential",w:6,p:[[28.5,-1693.1],[102.8,-1662.2],[276,-1581.4],[299.2,-1567.2]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[160.8,-1512.2],[267.3,-1584.6]],u:0},{k:"residential",w:6,p:[[160.8,-1512.2],[240.8,-1486.8],[251.4,-1480.7],[262.8,-1467.7]],u:0},{k:"residential",w:6,p:[[55.1,-1321.8],[120.4,-1383.6],[148.5,-1406.4],[159.1,-1412.7],[206,-1453.1],[240.8,-1486.8]],u:0},{k:"residential",w:6,p:[[69.9,-1274],[210.7,-1357.9],[222,-1370.2],[234.4,-1406.5],[267.1,-1429.8]],u:0},{k:"residential",w:6,p:[[206,-1453.1],[234.4,-1406.5]],u:0},{k:"residential",w:6,p:[[280.8,-1529],[307.1,-1471.2],[324.3,-1440.5],[329.9,-1436.2],[351.7,-1429.7],[390.9,-1414.3],[406.7,-1403.3],[441.7,-1332.4],[447.8,-1297.4],[452.3,-1210.7],[530,-1070.7],[557.3,-974.5],[560.5,-952.9],[562,-919.2]],u:0},{k:"residential",w:6,p:[[-232.1,-1588.3],[30.6,-1629.8]],u:0},{k:"residential",w:6,p:[[-129.7,-1767.4],[-85.9,-1502.5]],u:0},{k:"residential",w:6,p:[[14.1,-1627.2],[20.5,-1519.5],[16.9,-1513.2]],u:0},{k:"residential",w:6,p:[[16.8,-1593],[87.2,-1595.1]],u:0},{k:"residential",w:6,p:[[-116.2,-1682.2],[-58.8,-1697.1],[28,-1708.1]],u:0},{k:"residential",w:6,p:[[-295.9,-1972],[-278.3,-1947.2],[-270.5,-1930.6],[-268.4,-1919.9],[-240.6,-1750.8],[-249.3,-1699.5]],u:0},{k:"residential",w:6,p:[[284.5,-1672.4],[281.7,-1745.1],[283.6,-1764],[312.2,-1866.9],[340.7,-1953.1],[375.5,-1996],[381.5,-2028.4],[389.2,-2096.3]],u:0},{k:"residential",w:6,p:[[207.3,-1709.1],[244,-1694.8],[261.7,-1683.6],[284.5,-1672.4],[322.6,-1647.4],[329.3,-1639]],u:0},{k:"residential",w:6,p:[[242.1,-1667.5],[261.7,-1683.6]],u:0},{k:"residential",w:6,p:[[-368.2,-1899.2],[-354.1,-1791.5],[-316.8,-1575.5],[-301.2,-1472.6],[-303.2,-1442.2],[-299,-1428.1]],u:0},{k:"residential",w:6,p:[[-299,-1428.1],[-292.5,-1405.8]],u:0},{k:"residential",w:6,p:[[-420.2,-1506.5],[-392,-1535.9],[-366.6,-1551.7],[-250.5,-1607]],u:0},{k:"residential",w:6,p:[[-408.8,-1646.9],[-364.6,-1670.8],[-334.8,-1682.7],[-265,-1695.6]],u:0},{k:"residential",w:6,p:[[-605.4,-2079.4],[-565,-1983.8],[-476.4,-1792.9],[-459.2,-1762.4],[-421.1,-1668.9],[-408.8,-1646.9],[-366.6,-1551.7]],u:0},{k:"residential",w:6,p:[[-405.4,-1764.5],[-390,-1723.7],[-364.6,-1670.8]],u:0},{k:"residential",w:6,p:[[-117.5,-317.8],[-258.7,-1193.5]],u:1},{k:"residential",w:6,p:[[-328.9,-1186.9],[-187.5,-320.1]],u:1},{k:"residential",w:6,p:[[-280.1,-333.7],[-291.2,-395.4],[-416,-1178.7]],u:1},{k:"residential",w:6,p:[[-507.7,-1170.5],[-369.5,-325.1]],u:1},{k:"residential",w:6,p:[[-469.3,-366.1],[-597.3,-1168.1]],u:1},{k:"residential",w:6,p:[[-688.6,-1161.1],[-575.2,-461],[-559,-352.8],[-561.2,-343.9]],u:1},{k:"residential",w:6,p:[[-128.1,-869.2],[-885.8,-745.3]],u:1},{k:"residential",w:6,p:[[-239.4,-1073.9],[-928.8,-962.4]],u:1},{k:"residential",w:6,p:[[-913,-852.2],[-221.8,-964.9]],u:1},{k:"residential",w:6,p:[[-867.3,-640.1],[-110.9,-759.8]],u:1},{k:"residential",w:6,p:[[-93.2,-650.8],[-169.3,-640.1],[-858.4,-528.2]],u:1},{k:"residential",w:6,p:[[-831.9,-420.8],[-668.2,-445.8],[-74.7,-542.9]],u:1},{k:"residential",w:6,p:[[-55.2,-432.2],[-133.9,-421.2],[-559,-352.8],[-593.8,-345.7]],u:1},{k:"residential",w:6,p:[[-561.2,-343.9],[-568.1,-292.5],[-573.8,-214.1],[-579.7,-170.5],[-628.9,76.5]],u:0},{k:"residential",w:6,p:[[-674.7,-293.1],[-568.1,-292.5]],u:0},{k:"residential",w:6,p:[[-682.6,-254.3],[-571,-252.5]],u:0},{k:"residential",w:6,p:[[-690.4,-216.1],[-573.8,-214.1]],u:0},{k:"residential",w:6,p:[[-698.8,-174.8],[-579.7,-170.5]],u:0},{k:"residential",w:6,p:[[-728,-108.1],[-598,-81.8]],u:0},{k:"residential",w:6,p:[[-618.4,18.3],[-749.9,-9.2]],u:0},{k:"residential",w:6,p:[[-626.2,61.2],[-757.6,32.9]],u:0},{k:"residential",w:6,p:[[-258.6,-161.6],[-210.4,-160.6],[-169.3,-164.5],[-87.2,-168.3],[-11.7,-167.9]],u:0},{k:"residential",w:6,p:[[-11.7,-167.9],[-177.6,-51.1],[-247.9,-4.6]],u:0},{k:"residential",w:6,p:[[-258.6,-161.6],[-177.6,-51.1]],u:0},{k:"residential",w:6,p:[[-210.4,-160.6],[-181.8,-125.2],[-144.6,-74.4]],u:0},{k:"residential",w:6,p:[[-87.2,-168.3],[-138.6,-129.3]],u:0},{k:"residential",w:6,p:[[-169.3,-164.5],[-149.6,-143.7],[-122.3,-109.9],[-113.5,-95.8]],u:0},{k:"residential",w:6,p:[[-262.4,-41.7],[-201,-85]],u:0},{k:"residential",w:6,p:[[-158.7,106.8],[-238.6,-9.8],[-318.2,-120.6],[-334.7,-120.4]],u:1},{k:"residential",w:6,p:[[-334.7,-120.4],[-247.9,-4.6],[-166.4,111.7]],u:1},{k:"residential",w:6,p:[[-454.3,-119.6],[-465.4,-87],[-417.3,-19.7]],u:0},{k:"residential",w:6,p:[[-451.2,3],[-362.3,132.1]],u:0},{k:"track",w:3.2,p:[[-566.3,-170.5],[-576,-101]],u:0},{k:"residential",w:6,p:[[-341,232.2],[-158.7,106.8]],u:0},{k:"residential",w:6,p:[[-372.1,188],[-189.6,60.4]],u:0},{k:"residential",w:6,p:[[-395.4,155],[-252.2,56.1]],u:0},{k:"residential",w:6,p:[[-383.9,100.7],[-275.1,23.5]],u:0},{k:"residential",w:6,p:[[-406,68.7],[-296.9,-7.7]],u:0},{k:"residential",w:6,p:[[-427.8,37],[-278.9,-64.9]],u:0},{k:"residential",w:6,p:[[-318.2,-38],[-229.6,88.4]],u:0},{k:"residential",w:6,p:[[-486.2,26.4],[-311.2,-90.6]],u:0},{k:"residential",w:6,p:[[83.6,-566.5],[67.4,-444.5]],u:0},{k:"residential",w:6,p:[[207.7,-551.5],[203.1,-445.4],[184.9,-388.1]],u:0},{k:"residential",w:6,p:[[315.5,-556.5],[348.2,-322.2]],u:0},{k:"residential",w:6,p:[[45.9,299.8],[65.9,321.5],[87.4,348.7]],u:0},{k:"residential",w:6,p:[[37.2,412.8],[59.4,396.4],[87.4,348.7],[126.6,321]],u:0},{k:"residential",w:6,p:[[35.7,360.6],[65.9,321.5],[108.9,292.7]],u:0},{k:"residential",w:6,p:[[5.7,-124.8],[125.3,-59.1]],u:0},{k:"unclassified",w:6.5,p:[[8.2,-306],[3.3,-202.8],[-2.5,-181.4]],u:0},{k:"residential",w:6,p:[[127.2,-1496.1],[135.3,-1447.6],[148.5,-1406.4]],u:0},{k:"residential",w:6,p:[[159.1,-1412.7],[199.4,-1351.7]],u:0},{k:"living_street",w:5,p:[[-12.5,13.8],[-19.6,14.2],[-38.6,23.2],[-46.5,44.5],[-47.2,52.7]],u:0},{k:"residential",w:6,p:[[-69.4,452.5],[-7.1,390.6]],u:0},{k:"residential",w:6,p:[[800.4,-26.9],[772,2.9],[717.5,113.5],[638.2,169.3],[460,306.4]],u:0},{k:"residential",w:6,p:[[279.3,-101.5],[305.3,-148.5]],u:0},{k:"residential",w:6,p:[[332.4,-298.9],[331.1,-295],[298.2,-262.7],[200.2,-186]],u:0},{k:"residential",w:6,p:[[317.1,-239.7],[310.1,-247.5]],u:0},{k:"residential",w:6,p:[[236,-334.5],[332.4,-298.9],[350.5,-294.4]],u:0},{k:"residential",w:6,p:[[225.8,-291.4],[244.6,-331.6]],u:0},{k:"residential",w:6,p:[[138.1,-604.6],[311.8,-656.6]],u:0},{k:"residential",w:6,p:[[289,-1544.1],[300.9,-1540.2],[313.9,-1540.9],[346.4,-1560.4],[367.1,-1565.7],[419.6,-1558.1],[462,-1561.4]],u:0},{k:"residential",w:6,p:[[-390,-1603.4],[-327.5,-1631.2]],u:0},{k:"residential",w:6,p:[[-420.2,-1506.5],[-439.2,-1499],[-459.9,-1494],[-562,-1485.4],[-605,-1485.1],[-708.5,-1471.2],[-744.5,-1469.4],[-793.4,-1459.2],[-993.2,-1440.9]],u:0},{k:"residential",w:6,p:[[-463.2,-1441.8],[-493.8,-1433.6],[-546.7,-1426.4],[-597.2,-1416.8],[-792.1,-1404.3],[-985.8,-1382.5]],u:0},{k:"residential",w:6,p:[[-1439.9,-1455.2],[-1345,-1462],[-1300.2,-1467.7],[-1283.8,-1474.7],[-1252.6,-1472.2],[-1201.3,-1473.7],[-1176,-1471.8],[-1127.4,-1486.7],[-1096.2,-1491.8],[-1064.8,-1495.3],[-1015.7,-1498.5],[-997.1,-1497.6],[-864.8,-1507.1],[-834.9,-1517],[-778.4,-1526.5],[-568.8,-1545.9],[-456.7,-1548.9]],u:0},{k:"residential",w:6,p:[[-591.5,-1348.9],[-803.5,-1326.8],[-976.5,-1304.6]],u:0},{k:"residential",w:6,p:[[-969.4,-1235.8],[-930.6,-1229.2],[-901.3,-1228.7],[-799.9,-1242.6],[-581,-1262.9]],u:0},{k:"residential",w:6,p:[[-421.1,-1668.9],[-491,-1626.2],[-529.6,-1617.3],[-620.5,-1610.3],[-741,-1592.6],[-761.4,-1581.7],[-781.4,-1575.5]],u:0},{k:"path",w:2,p:[[-585.1,-1613.9],[-573.9,-1637.3],[-551.1,-1659.5],[-533.9,-1684],[-527.9,-1708.9],[-503,-1737.3],[-498.8,-1746.6],[-476.9,-1753.2],[-459.2,-1762.4]],u:0},{k:"track",w:3.2,p:[[-440.7,-1275.2],[-445.6,-1314.1],[-445.8,-1356.3],[-450.3,-1384.2],[-459.3,-1409.2],[-463.2,-1441.8]],u:0},{k:"residential",w:6,p:[[-463.2,-1441.8],[-460.5,-1451.8],[-461.9,-1470.1],[-459.9,-1494]],u:0},{k:"residential",w:6,p:[[-588.2,-129.4],[-572.7,-125.4],[-454.3,-119.6]],u:0},{k:"residential",w:6,p:[[-564.7,-84.9],[-465.4,-87]],u:0},{k:"residential",w:6,p:[[-589.9,-120.8],[-329.2,248.9]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[-117.2,266.2]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[31.1,184.8],[59.6,164.8]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[-24.8,101.7],[-51.8,68.2]],u:0},{k:"residential",w:6,p:[[-226.4,566.7],[-486.9,377.4]],u:0},{k:"pedestrian",w:4,p:[[425.6,-341.5],[425.6,-341.5]],u:0},{k:"residential",w:6,p:[[298.2,-262.7],[227.8,-289.3],[225.8,-291.4]],u:0},{k:"residential",w:6,p:[[193,-248],[184,-231],[183.5,-214.9],[200.2,-186],[219,-163.8]],u:0},{k:"residential",w:6,p:[[219,-163.8],[231.3,-154.2]],u:0},{k:"service",w:4.6,p:[[177.6,-105.1],[173.8,-108.3]],u:0},{k:"service",w:4.6,p:[[318.4,-330.2],[322.9,-364.8]],u:0},{k:"residential",w:6,p:[[456.2,298.3],[536.5,479.6]],u:0},{k:"residential",w:6,p:[[601.7,-453.7],[548.6,-456],[203.1,-445.4],[67.4,-444.5]],u:1},{k:"track",w:3.2,p:[[-581,-1262.9],[-455.1,-1272.5],[-440.7,-1275.2]],u:0},{k:"residential",w:6,p:[[-252.8,-1624.8],[-264.9,-1613.3],[-265.8,-1600.1]],u:1},{k:"residential",w:6,p:[[16.9,-1513.2],[13.4,-1511.2],[-68.6,-1497.9]],u:0},{k:"residential",w:6,p:[[-68.6,-1497.9],[29.4,-1302.2]],u:0},{k:"residential",w:6,p:[[344.7,-1718.7],[322.6,-1647.4]],u:0},{k:"residential",w:6,p:[[329.3,-1639],[414.4,-1795.9],[440.3,-1838.3],[527.8,-2051.1],[559,-2144.3]],u:0},{k:"residential",w:6,p:[[34.3,-1483.6],[55.3,-1482.2],[67.1,-1476.8]],u:0},{k:"residential",w:6,p:[[-85.9,-1502.5],[-81.8,-1498.1],[-68.6,-1497.9]],u:0},{k:"secondary",w:9,p:[[35.2,-1490.5],[17.7,-2022.9],[15.8,-2131.8],[24.7,-2165.2],[44.2,-2193.1],[77.9,-2220.1]],u:0},{k:"track",w:3.2,p:[[-566.3,-170.5],[-542,-124]],u:0},{k:"track",w:3.2,p:[[-579.7,-170.5],[-258.6,-161.6]],u:0},{k:"residential",w:6,p:[[-334.7,-120.4],[-454.3,-119.6]],u:0},{k:"primary_link",w:5.5,p:[[-172.4,194.9],[-169,154.4]],u:1},{k:"residential",w:6,p:[[-166.4,111.7],[-156.7,117.4]],u:1},{k:"residential",w:6,p:[[-542,-124],[-451.2,3]],u:0},{k:"residential",w:6,p:[[453.5,104.8],[458,109.1],[492.1,129.7],[495.5,138.9],[495.3,145.4]],u:1},{k:"residential",w:6,p:[[274.4,507.8],[260.2,485.3]],u:0},{k:"residential",w:6,p:[[189,-8.3],[227.8,-44.7]],u:1},{k:"residential",w:6,p:[[224.7,-47],[184,-11.3]],u:1},{k:"residential",w:6,p:[[153.3,23.1],[189,-8.3]],u:1},{k:"residential",w:6,p:[[184,-11.3],[148.7,19.3]],u:1},{k:"residential",w:6,p:[[-5.3,-1.7],[32.9,14.1]],u:1},{k:"residential",w:6,p:[[32.9,14.1],[28.7,5.4],[19.8,.9],[-4.6,-4.8]],u:1},{k:"residential",w:6,p:[[520,135.2],[492.1,129.7]],u:0},{k:"residential",w:6,p:[[420.9,201.9],[417.5,213.7],[444.8,274.4]],u:0},{k:"residential",w:6,p:[[245.2,531.6],[274.4,507.8],[295.7,494.6]],u:0},{k:"residential",w:6,p:[[420.4,184.9],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[353.1,-124.9],[355.8,-126.2],[371.9,-166.2]],u:0},{k:"unclassified",w:6.5,p:[[19,-431.9],[8.2,-306]],u:0},{k:"residential",w:6,p:[[9.1,-452.5],[-49.3,-483.1]],u:1},{k:"residential",w:6,p:[[524.6,-562.7],[502,-618.6]],u:1},{k:"residential",w:6,p:[[310.1,-247.5],[298.2,-262.7]],u:0},{k:"residential",w:6,p:[[210.7,-375.4],[183.7,-312]],u:0},{k:"residential",w:6,p:[[-459.9,-1494],[-453.2,-1519.1],[-456.7,-1548.9]],u:0},{k:"residential",w:6,p:[[-620.5,-1610.3],[-597.2,-1416.8],[-591.5,-1348.9],[-568.9,-1179.1]],u:0},{k:"residential",w:6,p:[[-278.7,-322.6],[-280.1,-333.7]],u:0},{k:"residential",w:6,p:[[1.9,39.4],[45.4,3.9]],u:1},{k:"residential",w:6,p:[[-156.7,117.4],[-158.7,106.8]],u:1},{k:"service",w:4.6,p:[[13.3,-18.5],[54,-44.4],[72.5,-17.4]],u:0},{k:"service",w:4.6,p:[[15.9,-42.6],[33.1,-31.1],[51.5,-.9]],u:0},{k:"service",w:4.6,p:[[-520.8,425.5],[-565.3,455.3],[-556,469.1],[-463.7,407.4]],u:0},{k:"service",w:4.6,p:[[-520.8,425.5],[-479.2,396.7]],u:0},{k:"service",w:4.6,p:[[-533.9,409.8],[-520.8,425.5]],u:0},{k:"service",w:4.6,p:[[-496.7,384.2],[-456,412.7],[-452.8,418.7],[-454.2,429.4],[-483.1,449.8]],u:0},{k:"service",w:4.6,p:[[-5.3,-1.7],[-7.2,-25],[-43.7,-65.8]],u:0},{k:"service",w:4.6,p:[[-33.2,31],[-95.2,-59.7]],u:0},{k:"service",w:4.6,p:[[-90.5,82],[-113.9,37.2],[-89.3,21.5],[-57.4,59.9]],u:0},{k:"service",w:4.6,p:[[-177.4,-1266.3],[-136.4,-1273.9],[-108.4,-1263.5]],u:0},{k:"service",w:4.6,p:[[-39.7,-1107.9],[-41.8,-1161.9]],u:0},{k:"service",w:4.6,p:[[-57,-1105.6],[-55.7,-1135],[-58.5,-1159.8]],u:0},{k:"service",w:4.6,p:[[-70,-1103.9],[-73.5,-1157.9]],u:0},{k:"service",w:4.6,p:[[-87.1,-1101.6],[-89,-1130.9]],u:0},{k:"service",w:4.6,p:[[-153.6,-1123.1],[-89,-1130.9]],u:1},{k:"service",w:4.6,p:[[-89,-1130.9],[-89,-1130.9]],u:0},{k:"service",w:4.6,p:[[-149.1,-1093.4],[-23.1,-1110.1],[-24.2,-1164.1],[-29.6,-1218.9]],u:1},{k:"service",w:4.6,p:[[-75.2,108.4],[-52.1,94.5],[-40.6,111.7]],u:0},{k:"service",w:4.6,p:[[-85.2,93.5],[-63.3,126],[-24.8,101.7]],u:0},{k:"service",w:4.6,p:[[-161.3,149.1],[-137.4,152.7],[-97.4,124.7],[-94,100]],u:0},{k:"service",w:4.6,p:[[-144.8,230.5],[-57,172.3]],u:0},{k:"service",w:4.6,p:[[-154,218.7],[-166.8,229]],u:0},{k:"service",w:4.6,p:[[-166.8,229],[-166.8,229]],u:0},{k:"service",w:4.6,p:[[-417,364.9],[-384.8,402.7]],u:0},{k:"service",w:4.6,p:[[-452.9,353.6],[-432,374.1]],u:0},{k:"service",w:4.6,p:[[-432,374.1],[-432,374.1]],u:0},{k:"service",w:4.6,p:[[-644.3,513.6],[-644.3,513.6]],u:0},{k:"service",w:4.6,p:[[-176.6,-1410.8],[-183.9,-1429.5]],u:0},{k:"service",w:4.6,p:[[-202,-1399.4],[-141.6,-1426.5]],u:0},{k:"service",w:4.6,p:[[-186.9,-1317.1],[-136,-1325.1],[-130.8,-1308.4]],u:0},{k:"service",w:4.6,p:[[-181.1,-1285.4],[-117.2,-1290],[-99.1,-1235.3]],u:0},{k:"residential",w:6,p:[[-21.6,-313.7],[8.2,-306]],u:0},{k:"tertiary",w:8,p:[[364.5,598.9],[396.6,564.6],[479.9,508.5],[497.3,504]],u:0},{k:"path",w:2,p:[[276,-1581.4],[284.5,-1672.4]],u:0},{k:"service",w:4.6,p:[[-329.2,248.9],[-371.1,244.8],[-413.6,260.3],[-430.6,274.2],[-448.6,297.3],[-445.2,329.7]],u:0},{k:"tertiary",w:8,p:[[67.4,-444.5],[66.9,-439.6]],u:0},{k:"residential",w:6,p:[[-238,-1626.1],[-252.8,-1624.8]],u:1},{k:"residential",w:6,p:[[-484.2,-1492],[-490.7,-1547.2]],u:0},{k:"footway",w:1.6,p:[[-464.5,562.9],[-464.5,562.9]],u:0},{k:"footway",w:1.6,p:[[-165.7,-1087.1],[-148.5,-1089]],u:0},{k:"service",w:4.6,p:[[58.2,-1147.1],[65.4,-1131.6],[76.4,-1070.1]],u:0},{k:"footway",w:1.6,p:[[-556.1,484.5],[-578,499.6]],u:0},{k:"footway",w:1.6,p:[[-560.5,487.6],[-532.6,513.3],[-509.3,518.7]],u:0},{k:"footway",w:1.6,p:[[-585.2,460],[-578,466.8],[-585.1,474.7],[-573.7,485.1],[-581.9,494],[-578,499.6]],u:0},{k:"footway",w:1.6,p:[[-573.7,485.1],[-565.8,477],[-556.1,484.5]],u:0},{k:"residential",w:6,p:[[423.2,-310.3],[427.9,-376.5],[425.7,-452.5]],u:1},{k:"residential",w:6,p:[[425.7,-452.5],[417.9,-583.7]],u:1},{k:"residential",w:6,p:[[420.6,-238.5],[423.2,-310.3]],u:0},{k:"tertiary",w:8,p:[[-55.2,-432.2],[-40.6,-432.4]],u:0},{k:"tertiary",w:8,p:[[-76.8,-650.3],[-93.2,-650.8]],u:0},{k:"tertiary",w:8,p:[[-167,-1205.3],[-141.8,-1205.2],[-14.7,-1221],[7.1,-1229.8],[22.4,-1242.4],[39.3,-1260.4],[51,-1282.7],[53.1,-1295.2],[55.1,-1321.8],[52.4,-1376.5],[44.8,-1385.7]],u:1},{k:"tertiary",w:8,p:[[9.5,-447.6],[-40.6,-432.4]],u:1},{k:"residential",w:6,p:[[9.5,-447.6],[11.4,-431.2]],u:1},{k:"tertiary",w:8,p:[[11.4,-431.2],[55.2,-438.3]],u:1},{k:"residential",w:6,p:[[39.6,-609.2],[29.3,-627.2]],u:1},{k:"residential",w:6,p:[[29.3,-627.2],[-1.9,-619.6]],u:1},{k:"residential",w:6,p:[[-75.2,-643.1],[-1.9,-619.6]],u:0},{k:"residential",w:6,p:[[-1.9,-619.6],[39.6,-609.2]],u:1},{k:"residential",w:6,p:[[-152,125.1],[-156.7,117.4]],u:0},{k:"residential",w:6,p:[[-40.5,-319.3],[-35.6,-319.9]],u:1},{k:"residential",w:6,p:[[-739.5,-336.9],[-712.3,-339.9],[-644.6,-341.1],[-40.5,-319.3]],u:0}],puentes:[{k:"secondary",p:[[-227.5,-1209.9],[-128,-1219.3]]},{k:"secondary",p:[[-128.7,-1226],[-228.3,-1216.5]]},{k:"tertiary",p:[[65.9,456.8],[98.7,475.8]]},{k:"residential",p:[[444.8,274.4],[456.2,298.3]]}],qro:[{id:"189059105",br:0,p:[[-228.3,-1216.5],[-437.8,-1191.3],[-519.8,-1183.9],[-568.9,-1179.1],[-600.3,-1174.6],[-622.7,-1169.4]]},{id:"189059107",br:0,p:[[-128,-1219.3],[-17.2,-1233.2],[2.2,-1241.3],[19.6,-1253.5],[32.5,-1268.2],[40.3,-1284.6],[45.4,-1301.5],[46.4,-1324.1],[44.8,-1385.7],[40.2,-1474.7],[37.6,-1483.2],[35.2,-1490.5]]},{id:"189059109",br:1,p:[[-227.5,-1209.9],[-128,-1219.3]]},{id:"189059111",br:0,p:[[35.2,-1490.5],[34.3,-1483.6],[33.2,-1475],[35.8,-1413],[36.9,-1385.3],[39.7,-1324.1],[38.7,-1302.7],[33.9,-1287],[26.8,-1271.9],[15,-1258.5],[-1.1,-1247.2],[-19,-1239.7],[-128.7,-1226]]},{id:"189059112",br:0,p:[[-622.7,-1169.4],[-597.3,-1168.1],[-577,-1170.1],[-528.2,-1175.2],[-227.5,-1209.9]]},{id:"189059113",br:1,p:[[-128.7,-1226],[-228.3,-1216.5]]}],areas:[{k:"residential",p:[[1659.5,-2426.2],[1659.5,-2426.2]]},{k:"edificio",p:[[370.7,-873.7],[370.7,-873.7]]},{k:"mall",p:[[-133.3,-69.5],[-133.3,-69.5]]},{k:"fuel",p:[[26.5,-28.9],[26.5,-28.9]]},{k:"hotel",p:[[54.8,-875.7],[54.8,-875.7]]},{k:"department_store",p:[[-148.7,-1151.6],[-148.7,-1151.6]]},{k:"parking",p:[[-106.6,-1152.4],[-106.6,-1152.4]]},{k:"mall",p:[[-147.8,-1084.8],[-147.8,-1084.8]]},{k:"cemetery",p:[[112,-308.7],[112,-308.7]]},{k:"churchyard",p:[[276.9,-396.7],[276.9,-396.7]]},{k:"church",p:[[281.1,-390.4],[281.1,-390.4]]},{k:"park",p:[[246.6,-889.3],[246.6,-889.3]]},{k:"edificio",p:[[-388.7,-1307.8],[-388.7,-1307.8]]},{k:"edificio",p:[[-65.5,141.6],[-65.5,141.6]]},{k:"swimming_pool",p:[[253.8,-472.9],[253.8,-472.9]]},{k:"swimming_pool",p:[[345.6,-402.1],[345.6,-402.1]]},{k:"track",p:[[-436.3,556.8],[-436.3,556.8]]},{k:"park",p:[[-216.4,-514.5],[-216.4,-514.5]]},{k:"place_of_worship",p:[[-256.7,-500.5],[-256.7,-500.5]]},{k:"place_of_worship",p:[[-243,-457.2],[-243,-457.2]]},{k:"school",p:[[-236.1,-314.1],[-236.1,-314.1]]},{k:"school",p:[[-566.8,-253.7],[-566.8,-253.7]]},{k:"school",p:[[-236.1,-314.1],[-236.1,-314.1]]},{k:"school",p:[[-297.6,-316.6],[-297.6,-316.6]]},{k:"sports_centre",p:[[-496,-321.9],[-496,-321.9]]},{k:"pitch",p:[[-196.9,339.9],[-196.9,339.9]]},{k:"grandstand",p:[[-221.9,313.3],[-221.9,313.3]]},{k:"sports_centre",p:[[-450.5,410],[-450.5,410]]},{k:"university",p:[[-483.1,337.7],[-483.1,337.7]]},{k:"park",p:[[-153.4,108.5],[-153.4,108.5]]},{k:"commercial",p:[[-353,394.9],[-353,394.9]]},{k:"parking",p:[[-89.8,111.9],[-89.8,111.9]]},{k:"bus_station",p:[[-121.9,242],[-121.9,242]]},{k:"doityourself",p:[[-243.5,-1141.1],[-243.5,-1141.1]]},{k:"edificio",p:[[-199.9,-862.2],[-199.9,-862.2]]}],pois:[{k:"attraction",p:[-216.6,-1293]},{k:"hotel",p:[294.8,-191]},{k:"supermarket",p:[-31.3,-1085.9]},{k:"restaurant",p:[-10.7,-449.3]},{k:"pharmacy",p:[-103.8,-1107.7]},{k:"restaurant",p:[-69.8,4.5]},{k:"bank",p:[-119.3,-1112.1]},{k:"bank",p:[-123.8,-1084.9]},{k:"convenience",p:[368.6,-868.8]},{k:"cheese",p:[448.9,-821.8]},{k:"fountain",p:[318.1,-876]},{k:"hotel",p:[360.7,-798.5]},{k:"childcare",p:[425.2,-808.1]},{k:"childcare",p:[385.9,-821.9]},{k:"mall",p:[440.9,-793.9]},{k:"cheese",p:[395.6,-801.8]},{k:"bus_station",p:[-25.7,133.3]},{k:"fuel",p:[49.5,-28.3]},{k:"clinic",p:[2.8,-424.1]},{k:"hotel",p:[59.8,5.1]},{k:"restaurant",p:[79.9,-9.4]},{k:"restaurant",p:[383.4,-440.6]}],agua:[{k:"canal",p:[[-19041.5,9308.7],[-18927.7,8893.1],[-18811.6,8497.6],[-18793.2,8409.7],[-18793.2,8367.6],[-18807.9,8312.7],[-18852.2,8067.3],[-18850.3,8027],[-18810.2,7965],[-18737.9,7884.2],[-18726.9,7834.8],[-18737.9,7745.1],[-18842.4,6665.7],[-18837.4,6617.2],[-18642.1,5987.4],[-18594.2,5826.3],[-18515,5526.1],[-18418,5234.1],[-18325.2,4905.5],[-18222,4557.7],[-18021,3913.2],[-17919.9,3772.3],[-17910.6,3726.6],[-17888.5,3452],[-17866.4,3137.2],[-17840.6,3102.4],[-17805.8,3074.7],[-17618.1,2948],[-17381.9,2945],[-17160.7,2956.3],[-16971.8,3029.5],[-16912.4,3040],[-16886.2,3029.5],[-16861.6,3009.8],[-16812.6,2946.8],[-16763.9,2895.1],[-16735.1,2886.8],[-16703.4,2887.9],[-16656.2,2906.9],[-16633.8,2932.1],[-16593.3,2955.7],[-16577.3,2982.2],[-16514,3012.7],[-16379.5,3062.1],[-16333.5,3084.1],[-16287.4,3126.2],[-16273.3,3164.3],[-16253.8,3185.6],[-16242.5,3202.2],[-16213.7,3225],[-16184.2,3252.5],[-16086.6,3258],[-16003.7,3267.1],[-15950.2,3292.7],[-15887.6,3307.4],[-15843,3328.2],[-15773,3318.6],[-15758.6,3281.8],[-15739.7,3258.3],[-15683.8,3139.9],[-15662.8,3120.7],[-15548.6,3102.4],[-15489.6,3080.4],[-15465.7,3063.9],[-15408.6,3063.9],[-15012,3093.3],[-14980.2,3091.4],[-14938.7,3040.1],[-14924,3014.5],[-14861.3,3014.5],[-14831.9,3027.3],[-14809.8,3040.1],[-14791.3,3065.8],[-14789.5,3100.5],[-14749,3146.3],[-14723.2,3151.8],[-14699.2,3133.5],[-14686.3,3118.8],[-14684.5,3063.9],[-14666,3051.1],[-14642.1,3049.3],[-14612.6,3063.9],[-14594.2,3085.9],[-14592.3,3151.8],[-14551.8,3188.4],[-14538.9,3219.5],[-14546.3,3245.1],[-14546.3,3263.4],[-14529.7,3292.7],[-14435.7,3366],[-14387.8,3367.8],[-14356.5,3375.1],[-14334.4,3402.6],[-14244.1,3442.8],[-14218.3,3452],[-14198,3474],[-14190.7,3495.9],[-14172.3,3514.2],[-14170.4,3534.4],[-14146.5,3561.8],[-14131.7,3561.8],[-14076.5,3547.2],[-14031.7,3495.3],[-13995.4,3490.4],[-13960.4,3499.6],[-13909.1,3530.8],[-13867,3537.7],[-13766.3,3528.4],[-13579.6,3502.6],[-13510.8,3516.1],[-13455.5,3561.8],[-13422.4,3602.1],[-13356,3671.7],[-13291.5,3717.4],[-13236.3,3733.9],[-13175.5,3743],[-13063.1,3768.7],[-12794.1,3838.2],[-12707.5,3849.2],[-12665.1,3867.5],[-12593.3,3922.4],[-12460.6,4046.9],[-12383.2,4123.8],[-12274.5,4211.7],[-12204.5,4275.7],[-12156.6,4330.7],[-12130.8,4370.9],[-12125.3,4480.8],[-12101.3,4541.2],[-12055.3,4599.8],[-12023.9,4656.5],[-11996.3,4713.2],[-11917.1,4788.3],[-11681.2,4943.9],[-11568.8,5072.1],[-11497,5161.8],[-11395.6,5246],[-11331.2,5291.8],[-11242.7,5346.7],[-11176.4,5407.1],[-11049.3,5515.1],[-10944.2,5619.4],[-10852.1,5700],[-10741.6,5787.9],[-10631,5864.8],[-10526,5912.4],[-10321.5,5991.1],[-10067.2,6066.1],[-9951.1,6102.8],[-9866.4,6100.9],[-9827.7,6093.6],[-9755.8,6051.5],[-9700.6,6036.9],[-9553.2,6003.9],[-9403.9,5958.1],[-9302.6,5938],[-9182.8,5899.6],[-9101.8,5850.1],[-8993.1,5800.7],[-8939.6,5793.4],[-8910.1,5804.3],[-8801.4,5866.6],[-8755.4,5866.6],[-8654,5938],[-8514,6002.1],[-8453.2,6018.6],[-8446.6,6008.4],[-8370.4,5991.2],[-8287,5994.4],[-8201.6,6004.1],[-8094.9,6037.5],[-8085.7,6032.1],[-8054.2,6042.9],[-7987.1,6050.5],[-7929.2,6047.2],[-7784.5,6032.5],[-7590.6,6022.4],[-7548.4,6011.7],[-7471.2,6007.9],[-7427.5,5993.9],[-7393.9,5967.4],[-7332.9,5949.2],[-7304.4,5921.9],[-7282.8,5912.3],[-7227.8,5904.2],[-7179.1,5883.5],[-7157.5,5883.5],[-7124.8,5915.2],[-7095.6,5927.8],[-7076.8,5923.4],[-7083,5920.6],[-7057.9,5888.1],[-7024.5,5867.5],[-6979,5908.9],[-6936.3,5928.3],[-6844.3,5931.1],[-6818.5,5929.5],[-6776.8,5932.4],[-6693.2,5929.5],[-6654.3,5914.7],[-6540.1,5858.6],[-6498.4,5849.8],[-6414.8,5820.2],[-6373.1,5826.1],[-6331.3,5837.9],[-6295.2,5861.6],[-6256.2,5882.2],[-6217.2,5897],[-6119.8,5894],[-6080.8,5888.1],[-6044.6,5876.3],[-5969.4,5837.9],[-5936,5814.3],[-5911,5781.8],[-5869.2,5702.1],[-5869.2,5622.4],[-5855.3,5536.8],[-5860.9,5409.8],[-5852.5,5365.5],[-5824.7,5336],[-5791.3,5312.4],[-5752.3,5309.4],[-5716.1,5324.2],[-5702.2,5336],[-5657.6,5341.9],[-5613.1,5341.9],[-5487.8,5380.3],[-5446.1,5386.2],[-5404.3,5383.3],[-5365.3,5371.4],[-5329.1,5350.8],[-5306.9,5312.4],[-5276.3,5229.7],[-5281.8,5111.6],[-5287.4,5073.2],[-5331.9,5005.3],[-5348.6,4972.9],[-5418.2,4946.3],[-5454.4,4928.6],[-5485,4904.9],[-5521.2,4893.1],[-5560.2,4890.2],[-5585.3,4896.1],[-5649.3,4845.9],[-5671.6,4813.4],[-5685.5,4778],[-5696.6,4736.6],[-5716.1,4615.6],[-5716.1,4574.3],[-5710.5,4532.9],[-5679.9,4456.2],[-5657.6,4420.7],[-5629.8,4388.3],[-5590.8,4379.4],[-5543.5,4361.7],[-5479.5,4352.8],[-5401.5,4329.2],[-5362.5,4329.2],[-5279,4346.9],[-5209.4,4293.8],[-5162.1,4228.8],[-5098.1,4119.6],[-5075.8,4039.9],[-5045.2,3966],[-5022.9,3889.3],[-4950.5,3859.8],[-4911.6,3871.6],[-4878.2,3892.2],[-4825.3,3963.1],[-4805.8,4004.4],[-4780.7,4039.9],[-4764,4084.1],[-4744.5,4122.5],[-4736.2,4163.9],[-4708.3,4196.3],[-4649.9,4217],[-4583.1,4160.9],[-4521.9,4100],[-4527.4,4084.1],[-4502.3,4051.7],[-4471.7,3969],[-4452.2,3933.6],[-4418.8,3895.2],[-4396.5,3862.7],[-4368.7,3833.2],[-4327,3833.2],[-4243.4,3853.8],[-4221.2,3892.2],[-4210,3933.6],[-4204.5,3974.9],[-4179.4,4013.3],[-4143.2,4031],[-4087.5,4051.7],[-4037.4,4060.5],[-3965.6,4055.9],[-3922.9,4058.8],[-3876,4036.9],[-3856.5,4001.5],[-3825.8,3971.9],[-3806.4,3939.5],[-3767.4,3933.6],[-3764.6,3939.5],[-3728.4,3960.1],[-3689.4,3966],[-3650.5,3980.8],[-3614.3,4001.5],[-3589.2,4036.9],[-3553,4051.7],[-3466.7,4063.5],[-3425,4051.7],[-3313.6,3986.7],[-3277.4,3974.9],[-3244,3954.2],[-3216.2,3921.8],[-3199.5,3883.4],[-3191.1,3842],[-3174.4,3800.7],[-3141,3777.1],[-3124.3,3738.7],[-3096.5,3709.2],[-3065.9,3685.6],[-3063.1,3644.2],[-3090.9,3567.4],[-3093.7,3529.1],[-3121.5,3481.8],[-3168.9,3413.9],[-3180,3375.5],[-3174.4,3251.5],[-3166.1,3207.2],[-3146.6,3171.8],[-3113.2,3142.3],[-3071.4,3133.4],[-3035.2,3115.7],[-2968.4,3074.4],[-2960.1,3030.1],[-2932.2,2997.6],[-2935,2956.3],[-2943.4,2914.9],[-2946.2,2832.3],[-2954.5,2790.9],[-2948.9,2752.6],[-2954.5,2714.2],[-2954.5,2675.8],[-2937.8,2637.4],[-2904.4,2619.7],[-2862.6,2625.6],[-2820.9,2640.4],[-2754.1,2711.2],[-2704,2785],[-2662.2,2858.8],[-2651.1,2903.1],[-2637.1,2988.7],[-2623.2,3030.1],[-2562,3109.8],[-2556.4,3151.1],[-2528.6,3183.6],[-2506.3,3222],[-2489.6,3260.4],[-2503.5,3301.7],[-2509.1,3343.1],[-2489.6,3381.4],[-2461.8,3413.9],[-2436.7,3452.3],[-2420,3493.6],[-2408.9,3617.6],[-2414.4,3700.3],[-2403.3,3744.6],[-2372.7,3777.1],[-2317,3847.9],[-2239,3868.6],[-2202.9,3892.2],[-2136,3948.3],[-2097.1,3948.3],[-2060.9,3924.7],[-2038.6,3886.3],[-2033,3847.9],[-2005.2,3768.2],[-1941.2,3712.1],[-1899.4,3647.2],[-1899.4,3567.4],[-1879.9,3487.7],[-1891.1,3408],[-1891.1,3369.6],[-1874.4,3289.9],[-1881.2,3192.7],[-1902.9,3135.8],[-1906.4,3095.1],[-1891.6,3056.4],[-1888.6,3023],[-1901.4,2965.6],[-1902.4,2910.3],[-1894.5,2872.2],[-1886.2,2855.2],[-1853.7,2826],[-1830.1,2833],[-1735.4,2880.2],[-1615.7,2889.1],[-1432,2924.5],[-1167.5,2850.7],[-1078.5,2511.1],[-986.6,1991.5],[-630.2,1719.9],[-262.8,1362.6],[-54,834.1],[-47.1,603.9],[-12.5,566.5],[-12.4,551.6],[-6.5,540.1],[25.3,522.5],[62.6,507.7],[70.1,502.2],[74,480.6],[96.1,438.6],[121.8,422.8],[166.3,404.1],[258.3,359.9],[522.4,251.1],[567.1,199.9],[645.8,149.6],[701.8,104.3],[723.9,48.2],[718,-19.7],[749.6,-120.1],[777.1,-167.6],[815.4,-209.4],[858,-242.9],[936,-277.1],[979.5,-310.6],[1142.8,-518],[1171.6,-633.9],[975.1,-924.6],[820.1,-962],[655.2,-1421.8],[663,-1543],[834.5,-1738.1],[889.6,-1930.8],[984.9,-1994.6],[1059.9,-1991.7],[1425,-1854.7],[1473.9,-1882.8],[1504.9,-1944.3],[1518.6,-2203.1],[1554.5,-2238.9],[1610.5,-2259.1],[1769.1,-2264.3],[2205.1,-2229.4],[2294,-2249.2],[2331.3,-2293.5],[2340.8,-2413.7],[2372.6,-2520.5],[2468.2,-2609.3],[2555.3,-2633.9],[2720.7,-2506.3],[2879.8,-2393.2],[3433.1,-2378.7],[3553.6,-2445.1],[3880.2,-2426.7],[4148.7,-2631.8],[4297.1,-2632.9],[4435.3,-2728.8],[4676.8,-2704.7],[4773.9,-2608.4],[4856.9,-2521.9],[5124.2,-2495.6],[5171.9,-2441],[5224.8,-2482.3],[5243.4,-2588.3],[5362.2,-2676.8],[5452.7,-2755.7],[5541.5,-2846.6],[5585,-2937.2],[5644.4,-2947.4],[5710,-2968.5],[5840.7,-3019.4],[5906.9,-2973.4],[5982.5,-2967.2],[6099.1,-2932],[6205.7,-2909.3],[6329.2,-2920],[6425.9,-2960.6],[6480,-2980.6],[6598.6,-2948.9],[6764.1,-2859.4],[6833.1,-2802.7],[7281.2,-2695.5]]},{k:"stream",p:[[-473.9,376.7],[-213.6,571.6],[-172.4,592.5]]},{k:"stream",p:[[-495,350.7],[-473.9,376.7]]},{k:"stream",p:[[-982.4,-280.3],[-765.6,-23.3],[-771.5,52.9],[-761.9,62.5],[-689.9,76.4],[-577.4,180.5],[-495,350.7]]}],fuente:"\xA9 colaboradores de OpenStreetMap (ODbL 1.0), recorte del 15-dic-2026; sin nombres ni datos de contacto"};var{s0:bo,ds:So,p:$i}=be.cl,Pr=$i.length,Fs=bo,_h=bo+So*(Pr-1);function gx(i){let t=(Math.min(Math.max(i,Fs),_h)-bo)/So,e=Math.min(Pr-2,Math.floor(t));return[e,t-e]}function Ji(i){if(i<Fs||i>_h){let r=i<Fs?0:Pr-1,a=$i[r],o=$i[i<Fs?1:Pr-2],l=Math.hypot(a[0]-o[0],a[1]-o[1])||1,c=Math.abs(i-(i<Fs?Fs:_h));return[a[0]+(a[0]-o[0])/l*c,a[1]+(a[1]-o[1])/l*c]}let[t,e]=gx(i),n=$i[t],s=$i[t+1];return[n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e]}function Dd(i){let t=So*1.5,e=Ji(i-t),n=Ji(i+t),s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[s/a,r/a]}function _x(i){let[t,e]=Dd(i);return[-e,t]}function ti(i){let[t,e]=Dd(i);return Math.atan2(-t,-e)}function de(i,t){let e=Ji(t),n=_x(t);return[e[0]+i*n[0],e[1]+i*n[1]]}function fn(i,t,e=0){let n=-t,s=de(i,n);return[s[0],s[1],e+ti(n)]}function ji(i,t,e){let n=fn(i,e);return[n[0],t,n[1]]}function Tn(i,t){let e=1e18,n=0;for(let s=0;s<Pr;s++){let r=($i[s][0]-i)**2+($i[s][1]-t)**2;r<e&&(e=r,n=s)}return[Math.sqrt(e),bo+n*So]}var ei=13.5,xx=35,xh=50,Ud=1.75,wo={};function ks(i,t,e,n){let s=be.lat&&be.lat[i+t]&&be.lat[i+t][e==="in"?"inv":"outv"],r=n!=null&&s?Math.min(n,s.length-1):null,a=i+t+e+(r==null?"":"#"+r);if(a in wo)return wo[a];let o=be.lat&&be.lat[i+t],l=o&&(r==null?o[e]:s[r]);if(!l)return wo[a]=null;let c=[0];for(let u=1;u<l.length;u++)c.push(c[u-1]+Math.hypot(l[u][0]-l[u-1][0],l[u][1]-l[u-1][1]));let h=c[c.length-1];if(r!=null){let u=o[e];h=0;for(let d=1;d<u.length;d++)h+=Math.hypot(u[d][0]-u[d-1][0],u[d][1]-u[d-1][1])}return wo[a]={pts:l,acum:c,L:c[c.length-1],par:!o.uno,w:o.w||6,k:o.k,F:Math.max(6,Math.min(xx,h))}}var Lr=(i,t,e)=>!!ks(i,t,e);var Fd=(i,t)=>{let e=ks(i,t,"in")||ks(i,t,"out");return!!(e&&e.par)};var kd=(i,t,e)=>{let n=ks(i,t,"in",e);return n?n.L:0},Eo=(i,t,e="in")=>{let n=be.lat&&be.lat[i+t]&&be.lat[i+t][e==="in"?"inv":"outv"];return n?n.length:0},Nd=(i,t)=>{if(!i||!t)return null;let e=i.r2!=null?i.r2:i.seq!=null?(i.seq*2654435761+(i.dir|0)*40503>>>0)/4294967296:0;return Math.min(t-1,Math.floor(e*t))};function vh(i,t){let e=i.pts.length;if(t<=0||t>=i.L){let l=t<=0?0:e-1,c=t<=0?1:e-2,h=i.pts[l],u=i.pts[c],d=(h[0]-u[0])*(t<=0?-1:1),f=(h[1]-u[1])*(t<=0?-1:1),m=Math.hypot(d,f)||1;d/=m,f/=m;let x=t<=0?t:t-i.L;return[h[0]+d*x,h[1]+f*x,d,f]}let n=1;for(;n<e-1&&i.acum[n]<t;)n++;let s=i.pts[n-1],r=i.pts[n],a=Math.max(i.acum[n]-i.acum[n-1],1e-6),o=(t-i.acum[n-1])/a;return[s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,(r[0]-s[0])/a,(r[1]-s[1])/a]}function Od(i,t,e){let n=vh(i,e),s=vh(i,e-3),r=vh(i,e+3),a=r[0]-s[0],o=r[1]-s[1],l=Math.hypot(a,o)||1;if(a/=l,o/=l,!i.par)return[n[0],n[1],a,o];let c=t==="in"?Ud:-Ud;return[n[0]+o*c,n[1]-a*c,a,o]}function Ir(i,t,e,n,s,r=ei,a){let o=ks(i,t,e,a);if(!o)return null;let l=t==="E"?1:-1,c=r-ei,h=Math.abs(n)-ei,u=fn(l*r,s,0),d=Od(o,e,c),f=Od(o,e,h),m=Math.max(0,1-Math.max(0,h-c)/o.F),x=f[0]+(u[0]-d[0])*m,g=f[1]+(u[1]-d[1])*m,p=e==="in"?Math.atan2(f[2],f[3]):Math.atan2(-f[2],-f[3]),b=fn(l*Math.abs(n),s,e==="in"==l>0?Math.PI/2:-Math.PI/2)[2]-p;return b=Math.atan2(Math.sin(b),Math.cos(b)),[x,g,p+m*b]}function yh(i,t,e,n){if(i.tipo==="lat"){if(Math.abs(t)<=ei+.01||i.c>4)return null;let s=t>0?"E":"W";return s==="E"==(i.lado==="E")?Ir(i.c,s,"in",t,e,ei,n&&n.via):Ir(i.c,s,"out",t,e,ei,Nd(n,Eo(i.c,s,"out")))}if(i.tipo==="izq"&&i.c<=4&&Math.abs(t)>=16){let s=t>0?"E":"W";return Ir(i.c,s,"out",t,e,16,Nd(n,Eo(i.c,s,"out")))}return null}function To(i,t,e,n,s=!1,r=3){let a=t==="E"?1:-1,o=ks(i,t,e);if(!o)return null;let l=[fn(a*9,n,0).slice(0,2),fn(a*ei,n,0).slice(0,2)],c=Math.min(xh,o.L);for(let h=r;h<c+1e-6;h+=r){let u=Ir(i,t,e,a*(ei+h),n);l.push([u[0],u[1]])}if(o.L<xh-1e-6){let h=Ir(i,t,e,a*(ei+o.L),n);l.push([h[0],h[1]])}return l.termina=o.L<=xh,l.w=o.w,l.k=o.k,l}var ni={semana:{nombre:"Entre semana, hora pico",mult:1,D:.506,C:80,saturado:!1,peorX:.853,qNB:1050,qSB:1025,qLat:250,qLat6:280,off:[0,26,34,79,0,42],cr:[{Gi:6.2,Gm:37.4,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:3,gped:13.9,Xm:.676,Xl:.602,cola:88},{Gi:6.3,Gm:38.5,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.6,gped:17,Xm:.657,Xl:.602,cola:86},{Gi:6.3,Gm:38.5,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.6,gped:17,Xm:.657,Xl:.602,cola:86},{Gi:6.3,Gm:38.3,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.8,gped:18.2,Xm:.66,Xl:.602,cola:87},{Gi:6.3,Gm:38.6,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.5,gped:16.4,Xm:.655,Xl:.602,cola:86},{Gi:6,Gm:29.6,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:.853,Xl:.674,cola:102}],prog:{coord:{NB:{demora:29.8,paradas:1.93,sin_parar:.138},SB:{demora:30.7,paradas:2.26,sin_parar:.125}},azar:{NB:{demora:70.4,paradas:3.24,sin_parar:.009},SB:{demora:71,paradas:3.25,sin_parar:.008}}}},finde:{nombre:"Fin de semana normal",mult:1.3,D:.55,C:85,saturado:!0,peorX:1.108,qNB:1500,qSB:1227,qLat:300,qLat6:364,off:[0,56,47,52,16,16],cr:[{Gi:7,Gm:36.6,y1:4.6,ar1:.6,Gl:25,y2:3,ar2:3,gped:13.9,Xm:1.049,Xl:.614,cola:225},{Gi:7.2,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.019,Xl:.614,cola:184},{Gi:7.2,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.019,Xl:.614,cola:184},{Gi:7.1,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.8,gped:18.2,Xm:1.024,Xl:.614,cola:191},{Gi:7.2,Gm:37.7,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.5,gped:16.4,Xm:1.016,Xl:.614,cola:181},{Gi:6,Gm:34.6,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:1.108,Xl:.931,cola:298}],prog:{coord:{NB:{demora:36.4,paradas:2.41,sin_parar:.076},SB:{demora:33.2,paradas:1.29,sin_parar:.059}},azar:{NB:{demora:80.8,paradas:3.38,sin_parar:.006},SB:{demora:82.8,paradas:3.4,sin_parar:.007}}}},feria:{nombre:"Feria o puente: \xE9xodo del domingo",mult:1.6,D:.65,C:85,saturado:!0,peorX:1.595,qNB:2150,qSB:1158,qLat:400,qLat6:448,off:[0,26,34,54,69,15],cr:[{Gi:7.2,Gm:36.4,y1:4.6,ar1:.6,Gl:25,y2:3,ar2:3,gped:13.9,Xm:1.508,Xl:.818,cola:974},{Gi:7.3,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.465,Xl:.818,cola:930},{Gi:7.3,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.465,Xl:.818,cola:930},{Gi:7.3,Gm:37.3,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.8,gped:18.2,Xm:1.472,Xl:.818,cola:937},{Gi:7.3,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.5,gped:16.4,Xm:1.462,Xl:.818,cola:926},{Gi:6.1,Gm:34.5,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:1.595,Xl:1.145,cola:1054}],prog:{coord:{NB:{demora:15.1,paradas:2.34,sin_parar:.406},SB:{demora:68.6,paradas:3.54,sin_parar:0}},azar:{NB:{demora:81.9,paradas:3.48,sin_parar:.007},SB:{demora:83.1,paradas:3.43,sin_parar:.005}}}}};var It=[0,322,439,659,883,1233],bh=["Ni\xF1os H\xE9roes","V. Carranza","Ju\xE1rez Pte.","Lucio Blanco","\xC1. Obreg\xF3n","Entronque QRO 200"],tn=-150,en=1403,Rn=[1233-11.5,1233+11.5],pn=100,Bs=13.5,Mi=[4.75,8.25],Re=9,ke=It[1]-12-72,vx=7,Dr=15,yx=7,Mx=5,Bd={semana:[0,19,26,55,24,28],finde:[0,20,28,59,25,29],feria:[0,20,28,59,25,29]},ii=[[!1,!0,!0,!0,!0,!0],[!0,!1,!0,!0,!1,!1]],An=75,si=1.75,bx=.14,Sx=60,zd=(i,t)=>t===5?Rn[i]:It[t];function wx(i,t){let e=zd(i,t),n=i===0?1:-1,s=i===0?e-Re:e+Re,r=i===0?e+1.75:e-1.75,a=[n*si,s],o=[n*si,r],l=[-n*16,r],c=[],h=0;for(let u=0;u<=24;u++){let d=u/24,f=(1-d)*(1-d),m=2*d*(1-d),x=d*d,g=[f*a[0]+m*o[0]+x*l[0],f*a[1]+m*o[1]+x*l[1]];u&&(h+=Math.hypot(g[0]-c[u-1][0],g[1]-c[u-1][1])),c.push([g[0],g[1],h])}return{P0:a,P2:l,pts:c,L:h,s0:s,st:r,sg:n}}var Xe=[{c:0,lado:"E",carriles:1,fase:0,sOff:0,mov:[["N",1]]},{c:1,lado:"W",carriles:1,fase:0,sOff:0,mov:[["N",.5],["S",.5]]},{c:1,lado:"E",carriles:1,fase:0,sOff:0,mov:[["N",1]],fr:.5},{c:2,lado:"E",carriles:1,fase:0,sOff:0},{c:3,lado:"E",carriles:1,fase:0,sOff:0},{c:4,lado:"E",carriles:1,fase:0,sOff:0},{c:5,lado:"W",carriles:2,fase:0,sOff:-11.5},{c:5,lado:"E",carriles:2,fase:1,sOff:11.5}];function Ex(i,t,e){let n=e==="N"?1:-1,s=(e==="N"?1:-1)*(Math.sign(i)===(e==="N"?1:-1)?Mi[1]:Mi[0]),r=[i,t],a=[s,t],o=[s,t+n*Math.abs(i-s)],l=[],c=0;for(let h=0;h<=20;h++){let u=h/20,d=(1-u)*(1-u),f=2*u*(1-u),m=u*u,x=[d*r[0]+f*a[0]+m*o[0],d*r[1]+f*a[1]+m*o[1]];h&&(c+=Math.hypot(x[0]-l[h-1][0],x[1]-l[h-1][1])),l.push([x[0],x[1],c])}return{pts:l,L:c,fin:n}}function On(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Mh=class{constructor(t,e){this.sim=t,this.i=e,this.nLat=e===5?2:1,this.estado="MG",this.tIn=0,this.lat=0,this.forceOff=0,this.pedCall=!1,this.pedAct=!1,this.pedDisplay="DW",this.preempt=null,this.latCall=[!1,!1],this.vacio=[0,0],this.servir=[!1,!1],this.salto=0,this.latLanes=[t.latLane(e,0),t.latLane(e,1)],this.izqCall=!1,this.vacioIzq=0,this.izqCallD=[!1,!1],this.vacioIzqD=[0,0],this.aSolo=-1,this.hist=[]}tHastaVerde(){let t=this.plan,e=this.estado;return e==="MG"?0:e[0]==="A"?1e3:e==="MY"?t.y1+t.ar1+1e3:e==="MR"?1e3:e==="LG"?this.glFase()-this.tIn+t.y2+t.ar2:e==="LY"?t.y2-this.tIn+t.ar2:t.ar2-this.tIn}get plan(){return this.sim.plan.cr[this.i]}get tieneBahia(){return ii[0][this.i]||ii[1][this.i]}get C(){return this.sim.plan.C}get off(){return this.sim.offsets[this.i]}glFase(){return this.plan.Gl/this.nLat}proximoForceOff(t,e){let n=this.C,s=this.plan.Gm,r=this.off,a=Math.ceil((t+e-s-r)/n);return r+a*n+s}inicializar(t){let e=this.C,n=this.plan,s=this.nLat,r=this.glFase(),a=[["MG",n.Gm],["MY",n.y1],["MR",n.ar1]];for(let c=0;c<s;c++)a.push(["LG",r,c],["LY",n.y2,c],["LR",n.ar2,c]);this.tieneBahia&&n.Gi>0&&a.push(["AG",n.Gi],["AY",n.y1],["AR",n.ar1]);let o=((t-this.off)%e+e)%e,l=0;for(let[c,h,u]of a){if(o<l+h){this.estado=c,this.tIn=o-l,this.lat=u||0;break}l+=h}this.hist.push([t-this.tIn,this.estado==="MG"?1:this.estado==="AG"?2:0]),this.forceOff=this.estado==="MG"?t-this.tIn+n.Gm:this.proximoForceOff(t,0),this.servir=[!0,!0],this.estado==="LG"&&(this.pedAct=this.sim.opts.peaton)}tras(){let t=this.sim.opts;!this.preempt&&this.tieneBahia&&this.plan.Gi>0&&(!t.deteccion||this.izqCall)?(this.aSolo=t.deteccion&&t.anticipado&&this.izqCallD[0]!==this.izqCallD[1]?this.izqCallD[0]?0:1:-1,this.irA("AG")):this.irA("MG")}cabezal(t,e){let n=this.estado;return t==="M"?n==="MG"?"G":n==="MY"?"Y":this.aSolo===e&&(n==="AG"||n==="AY"||n==="AR")?"G":"R":t==="A"?this.aSolo>=0&&this.aSolo!==e?"R":n==="AG"?"G":n==="AY"?"Y":"R":n==="LG"&&this.lat===e?"G":n==="LY"&&this.lat===e?"Y":"R"}llamarPeaton(){return!this.sim.opts.peaton||this.i===5?!1:(this.pedCall||(this.pedCall=!0,this.sim.msg(this.i,this.i,"ped","bot\xF3n peatonal")),!0)}solicitarPreempt(t,e){if(this.preempt){this.preempt.vence=e+6;return}this.preempt={dir:t,desde:e,vence:e+6,ya:!1},this.sim.msg(this.i,this.i,"preempt","ambulancia "+(t>0?"\u2191":"\u2193"))}paso(t,e){let n=this.sim,s=n.opts,r=this.plan;this.tIn+=e;for(let o=0;o<this.nLat;o++){let l=this.latLanes[o],c=!1;for(let h of l)for(let u of h.cars)if(u.u>h.stopU-40&&u.u<h.stopU+3){c=!0;break}this.latCall[o]=c,this.vacio[o]=c?0:this.vacio[o]+e}{let o=!1;for(let l of[0,1]){let c=n.izqLane[l][this.i];if(c){for(let h of c.cars)if(h.u>c.stopU-40&&h.u<c.stopU+3){o=!0;break}}}this.izqCall=o,this.vacioIzq=o?0:this.vacioIzq+e;for(let l of[0,1]){let c=n.izqLane[l][this.i],h=!1;if(c){for(let u of c.cars)if(u.u>c.stopU-40&&u.u<c.stopU+3){h=!0;break}}this.izqCallD[l]=h,this.vacioIzqD[l]=h?0:this.vacioIzqD[l]+e}}if(this.preempt){let o=this.preempt;t>o.vence?(this.preempt=null,this.recuperar(t)):s.preempcion||(this.preempt=null)}let a=this.preempt;switch(this.estado){case"MG":if(a){this.forceOff=Math.max(this.forceOff,t+4);break}if(t>=this.forceOff&&this.tIn>=Dr){if(!(s.deteccion?this.latCall[0]||this.latCall[1]||this.pedCall||this.tieneBahia&&this.plan.Gi>0&&this.izqCall:!0)){this.forceOff=this.proximoForceOff(t+1,1),this.salto++;break}this.servir=s.deteccion?[this.latCall[0]||this.nLat===1&&this.pedCall,this.latCall[1]]:[!0,!0],this.irA("MY")}break;case"MY":this.tIn>=r.y1&&this.irA("MR");break;case"MR":if(this.tIn>=r.ar1){if(a){this.irA("MG");break}let o=this.servir[0]?0:this.nLat>1&&this.servir[1]?1:-1;o<0?this.tras():(this.lat=o,this.irA("LG"))}break;case"LG":{let o=this.glFase(),l=this.pedAct?Math.min(r.gped,o):0;this.pedDisplay=this.pedAct?this.tIn<vx?"W":this.tIn<l?"F":"DW":"DW";let c=this.tIn>=o;if(s.deteccion&&!c){let h=Math.max(yx,l);c=this.tIn>=h&&this.vacio[this.lat]>=2.5}a&&this.tIn>=3&&(c=!0),c&&this.irA("LY");break}case"LY":this.tIn>=r.y2&&this.irA("LR");break;case"LR":if(this.tIn>=r.ar2){let o=this.lat+1;!a&&o<this.nLat&&this.servir[o]?(this.lat=o,this.irA("LG")):this.tras()}break;case"AG":{let o=this.tIn>=r.Gi;s.deteccion&&!o&&(o=this.tIn>=Mx&&(this.aSolo>=0?this.vacioIzqD[this.aSolo]:this.vacioIzq)>=2),a&&this.tIn>=2&&(o=!0),o&&this.irA("AY");break}case"AY":this.tIn>=r.y1&&this.irA("AR");break;case"AR":this.tIn>=r.ar1&&this.irA("MG");break}this.estado!=="LG"&&(this.pedDisplay="DW")}irA(t){let e=this.sim.opts;this.estado=t,this.tIn=0,this.hist.push([this.sim.t,t==="MG"?1:t==="AG"?2:0]),this.hist.length>500&&this.hist.shift(),t==="LG"&&(this.pedAct=!!(e.peaton&&this.i!==5&&(this.pedCall||!e.deteccion)),this.pedAct&&(this.pedCall=!1)),t==="MG"&&(this.aSolo=-1,this.forceOff=this.proximoForceOff(this.sim.t,Dr),this.servir=[!0,!0])}recuperar(t){this.estado==="MG"&&(this.forceOff=this.proximoForceOff(t,Dr)),this.sim.msg(this.i,this.i,"sync","recupera coordinaci\xF3n")}},Ur=class{constructor(t={}){this.opts=Object.assign({escenario:"semana",coordinar:!0,deteccion:!0,preempcion:!0,peaton:!0,puente:!1,anticipado:!0,semilla:20261214,auto:!1},t),this.t=0,this.plan=ni[this.opts.escenario],this.planKey=this.opts.escenario,this.msgs=[],this.bitacora=[],this.rngA=[On(this.opts.semilla),On(this.opts.semilla+1)],this.seqDir=[0,0],this.trayObj=null,this.tray=null,this.rngV=On(this.opts.semilla+7),this.rngL=Xe.map((e,n)=>On(this.opts.semilla+100+n)),this.rngP=On(this.opts.semilla+500),this.offsets=this.calcOffsets(this.planKey),this.lanes=[],this.armarCarriles(),this.ctrls=[];for(let e=0;e<6;e++)this.ctrls.push(new Mh(this,e));for(let e of this.ctrls)e.inicializar(0);this.nextArr=[[0,0],[0,0]],this.pend=[[],[]],this.latNext=Xe.map(()=>0),this.latSeq=Xe.map(()=>0),this.latPend=Xe.map(()=>[]);for(let e=0;e<2;e++)this.nextArr[e]=this.expo(e,this.qDir(e));this.latNext=Xe.map((e,n)=>this.expo(n+2,this.qLat(n))),this.ambs=[],this.peds=[],this.pedNext=[0,0,0,0,0,0],this.pedNext=this.pedNext.map((e,n)=>this.expoPed(n)),this.id=1,this.M={n:0,demora:[],paradas:[],sinParar:[],porDir:[[],[]],amb:[],pedEsperas:[],pedTPuente:[],pedTNivel:[],pedExpuestos:0,pedPuente:0,pedNivel:0,pedRefugio:0,salidas:0,latDemora:[],izq:0},this.conteo=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],this.ventana=[],this.planDesde=0,this.cicloN=-1,this.trazas=[],this.nTraza=0}reaplicar(){this.offsets=this.calcOffsets(this.planKey);for(let t of this.ctrls)t.estado==="MG"&&(t.forceOff=t.proximoForceOff(this.t,Dr))}calcOffsets(t){let e=ni[t];return this.opts.coordinar?e.off.slice():(Bd[t]||Bd.finde).slice()}msg(t,e,n,s){this.msgs.push({de:t,a:e,tipo:n,texto:s,t:this.t}),(n!=="sync"||s)&&(this.bitacora.unshift({t:this.t,de:t,a:e,tipo:n,texto:s}),this.bitacora.length>12&&this.bitacora.pop())}expo(t,e){let n=t<2?this.rngA[t]:this.rngL[t-2];return this.t-Math.log(1-n())/Math.max(e/3600,1e-6)}expoPed(t){let e=this.lamPed(t)/3600;return this.t-Math.log(1-this.rngP())/Math.max(e,1e-6)}lamPed(t){if(t===5)return 0;let e=this.opts.escenario,n=e==="feria"?55:e==="finde"?38:20;return t===1?n*2.2:n}get esc(){return ni[this.opts.escenario]}qDir(t){return t===0?this.esc.qNB:this.esc.qSB}qLat(t){var n;let e=Xe[t];return(e.c===5?this.esc.qLat6:this.esc.qLat)*((n=e.fr)!=null?n:1)}iniLateral(t,e){let n=pn-Bs;return Lr(t.c,t.lado,"in")?n-Math.min(n,Math.max(25,kd(t.c,t.lado,e))):0}pickVia(t,e){let n=Eo(t.c,t.lado);return n?Math.min(n-1,Math.floor(e*n)):null}pickMov(t,e){if(!t.mov)return null;let n=0;for(let[s,r]of t.mov)if(n+=r,e<n)return s;return t.mov[t.mov.length-1][0]}armarCarriles(){this.main=[[],[]];for(let t=0;t<2;t++)for(let e=0;e<2;e++){let n=en-tn,s={tipo:"main",dir:t,k:e,len:n,cars:[],stops:[],pedU:null};for(let r=0;r<6;r++){let a=r===5?Rn:[It[r]];for(let o of a){let l=t===0?o-Re:o+Re;s.stops.push({u:t===0?l-tn:en-l,c:r,cab:"M"+t,s:l})}}s.stops.sort((r,a)=>r.u-a.u),s.bays=[],this.main[t].push(s),this.lanes.push(s)}this.izqLane=[[null,null,null,null,null,null],[null,null,null,null,null,null]];for(let t=0;t<2;t++)for(let e=0;e<6;e++){if(!ii[t][e])continue;let n=wx(t,e),s=zd(t,e),r=t===0?s-Re:s+Re,a={tipo:"izq",dir:t,c:e,k:0,tr:n,cars:[],stopU:An,len:An+n.L+Sx,stops:[{u:An,c:e,cab:"A"+t,s:r}]};this.izqLane[t][e]=a,this.lanes.push(a);let o=t===0?r-An-tn:en-(r+An);this.main[t][0].bays.push({c:e,uStart:o,lane:a})}this.lat=Xe.map((t,e)=>{let n=[];for(let s=0;s<t.carriles;s++){let r={tipo:"lat",idx:e,c:t.c,lado:t.lado,k:s,len:2*pn,cars:[],stopU:pn-Bs,stops:[{u:pn-Bs,c:t.c,cab:"L"+t.fase}]};if(t.mov){let a=t.lado==="E"?1:-1,o=It[t.c]+t.sOff+a*(1.75+3.5*s);r.movs={};let l=0;for(let[c]of t.mov)r.movs[c]=Ex(a*Bs,o,c),l=Math.max(l,r.movs[c].L);r.len=pn-Bs+l+45}n.push(r),this.lanes.push(r)}return n})}latLane(t,e){let n=[];return Xe.forEach((s,r)=>{s.c===t&&s.fase===e&&n.push(...this.lat[r])}),n}pose(t,e,n){if(t.tipo==="main"){let o=t.dir===0?tn+e:en-e;return[(t.dir===0?1:-1)*Mi[t.k],-o,t.dir===0?0:Math.PI]}if(t.tipo==="izq"){let o=t.tr,l=o.sg;if(e<=An)return[l*si,-(o.s0-l*(An-e)),t.dir===0?0:Math.PI];let c=e-An;if(c<=o.L){let h=1;for(;h<o.pts.length-1&&o.pts[h][2]<c;)h++;let u=o.pts[h-1],d=o.pts[h],f=(c-u[2])/Math.max(d[2]-u[2],1e-6),m=u[0]+f*(d[0]-u[0]),x=u[1]+f*(d[1]-u[1]);return[m,-x,Math.atan2(-(d[0]-u[0]),d[1]-u[1])]}return[o.P2[0]-l*(c-o.L),-o.st,l>0?Math.PI/2:-Math.PI/2]}if(t.movs){let o=Xe[t.idx],l=o.lado==="E"?1:-1,c=t.movs[n&&n.mov||Object.keys(t.movs)[0]],h=pn-Bs,u=It[t.c]+o.sOff+l*(1.75+3.5*t.k);if(e<=h)return[l*(pn-e),-u,l>0?Math.PI/2:-Math.PI/2];let d=e-h;if(d<=c.L){let m=1;for(;m<c.pts.length-1&&c.pts[m][2]<d;)m++;let x=c.pts[m-1],g=c.pts[m],p=(d-x[2])/Math.max(g[2]-x[2],1e-6);return[x[0]+p*(g[0]-x[0]),-(x[1]+p*(g[1]-x[1])),Math.atan2(-(g[0]-x[0]),g[1]-x[1])]}let f=c.pts[c.pts.length-1];return[f[0],-(f[1]+c.fin*(d-c.L)),c.fin>0?0:Math.PI]}let s=Xe[t.idx],r=It[s.c]+s.sOff,a=(s.lado==="E"?1:-1)*(1.75+3.5*t.k);return s.lado==="E"?[pn-e,-(r+a),Math.PI/2]:[-pn+e,-(r+a),-Math.PI/2]}nuevoVehiculo(t){let e=this.rngV,n=t==="amb"?6.2:e()<.05?9:4.5,s=Math.floor(e()*7);return{id:this.id++,u:0,v:0,len:n,v0:t==="amb"?16.7:12.5*(.88+.24*e()),col:s,tipo:t,t0:this.t,paradas:0,parado:!1,desv:0}}spawnMain(){for(let t=0;t<2;t++){for(;this.t>=this.nextArr[t];){let e=this.nuevoVehiculo("car");e.dir=t,e.seq=this.seqDir[t]++;let n=On(((this.opts.semilla|0)+1)*2654435761+t*40503+e.seq*2246822519>>>0);e.len=n()<.05?9:4.5,e.col=Math.floor(n()*7),e.v0=12.5*(.88+.24*n()),this.trayObj&&this.trayObj.d===t&&e.seq===this.trayObj.seq&&(e.len=4.5,e.tray=!0,e.noGira=!0,this.tray=e,this.trayObj=null),this.pend[t].push(e),this.nextArr[t]=this.expo(t,this.qDir(t))}for(;this.pend[t].length;){let e=null,n=-1;for(let r of this.main[t]){let a=r.cars[r.cars.length-1],o=a?a.u-a.len:1e9;o>n&&(n=o,e=r)}let s=this.pend[t][0];if(n<9)break;this.pend[t].shift(),s.u=0,s.v=Math.min(s.v0*.9,n>40?99:6),s.lane=e,s.t0=this.t,this.nTraza++%9===0&&(s.traza={dir:t,pts:[]},this.trazas.push(s.traza)),e.cars.push(s)}}Xe.forEach((t,e)=>{for(;this.t>=this.latNext[e];){let n=this.latSeq[e]++,s=On(((this.opts.semilla|0)+1)*2654435761+(e+11)*40503+n*2246822519>>>0),r={L:this.lat[e][Math.floor(s()*this.lat[e].length)],mov:this.pickMov(t,s()),r:s(),len:s()<.05?9:4.5,col:Math.floor(s()*7),v0:9.5*(.9+.2*s()),t:this.t,r2:s()};r.via=this.pickVia(t,r.r),this.latPend[e].length<40&&this.latPend[e].push(r),this.latNext[e]=this.expo(e+2,this.qLat(e))}for(;this.latPend[e].length;){let n=this.latPend[e][0],s=n.L,r=this.iniLateral(t,n.via),a=s.cars[s.cars.length-1];if(a&&a.u-a.len<=r+9)break;this.latPend[e].shift(),s.cars.push({id:this.id++,u:r,u0:r,v:6,len:n.len,v0:n.v0,col:n.col,tipo:"car",t0:n.t,paradas:0,parado:!1,desv:0,mov:n.mov,via:n.via,r2:n.r2,lane:s,lat:!0})}})}acel(t,e,n){let l=e.v0,c=1e9,h=e.v;n&&(c=n.u-n.len-e.u,h=n.v);for(let m of t.stops){if(m.u<e.u+.01)continue;if(m.u-e.u>140)break;let g=this.ctrls[m.c].cabezal(m.cab[0],m.cab.length>1?+m.cab[1]:0);if(g==="G")continue;let p=m.u-e.u;if(!(g==="Y"&&p<e.v*e.v/(2*3.5))){p<c&&(c=p,h=0);break}}if(t.pedUs)for(let m of t.pedUs)m>e.u&&m-e.u<c&&(c=m-e.u-1.5,h=0);let u=e.v-h,d=2+Math.max(0,e.v*1.4+e.v*u/(2*Math.sqrt(1.5*2.5))),f=1.5*(1-Math.pow(e.v/l,4)-Math.pow(d/Math.max(c,.1),2));return Math.max(f,-9)}moverCarril(t,e){let n=t.cars,s=null;for(let r=0;r<n.length;r++){let a=n[r],o=r>0?n[r-1]:null,l=this.acel(t,a,o);if(a.acc=l,a.v=Math.max(0,a.v+l*e),a.u+=a.v*e,a.v<.5?a.parado||(a.parado=!0,a.paradas++):a.v>2.5&&(a.parado=!1),a.xoff&&(a.xoff*=Math.pow(.5,e/.55),Math.abs(a.xoff)<.01&&(a.xoff=0)),t.bays&&t.bays.length&&a.len<6&&a.tipo==="car"&&!a.noGira)for(let c of t.bays)a.u>=c.uStart&&a.u<c.uStart+12&&!(a.dec&&a.dec[c.c])&&((a.dec=a.dec||{})[c.c]=!0,this.rngV()<bx&&(s=s||[]).push([a,c]))}if(s)for(let[r,a]of s){let o=a.lane.cars[a.lane.cars.length-1];o&&o.u-o.len<9||(n.splice(n.indexOf(r),1),r.xoff=(t.dir===0?1:-1)*(Mi[0]-si),r.u=Math.max(0,r.u-a.uStart),r.lane=a.lane,r.izq=!0,r.nLeft=1,a.lane.cars.push(r),this.M.izq++)}for(;n.length&&n[0].u>t.len;){let r=n.shift();this.salida(t,r)}}seguirViaje(t,e=2){this.tray=null,this.trayObj={d:t,seq:this.seqDir[t]+e}}salida(t,e){t.tipo==="main"&&(e.fin=this.t);let n=this.t-e.t0;if(t.tipo!=="izq")if(t.tipo==="main"){let s=Math.max(0,n-(t.len-0)/e.v0);this.M.demora.push(s),this.M.paradas.push(e.paradas),this.M.sinParar.push(e.paradas===0?1:0),this.M.porDir[t.dir].push(s),this.M.demora.length>300&&(this.M.demora.shift(),this.M.paradas.shift(),this.M.sinParar.shift()),this.M.porDir[t.dir].length>200&&this.M.porDir[t.dir].shift(),this.M.salidas++}else this.M.latDemora.push(Math.max(0,n-(t.len-(e.u0||0))/e.v0)),this.M.latDemora.length>200&&this.M.latDemora.shift()}lanzarAmbulancia(t){let e=this.nuevoVehiculo("amb");return e.dir=t,e.u=0,e.v=14,e.t0=this.t,e.sigue=!0,e.cruzados=[],this.ambs.push(e),this.msg(0,0,"preempt","ambulancia en camino "+(t===0?"\u2191 norte":"\u2193 sur")),e}ambPos(t){return t.dir===0?tn+t.u:en-t.u}pasoAmb(t,e){let n=this.main[t.dir][0],s=this.opts,r=16.7;if(s.preempcion)for(let o of n.stops){let l=o.u-t.u;if(l<-2||l>330)continue;let c=this.ctrls[o.c];if(l/Math.max(t.v,8)<22){if(!c.preempt){let h=t.dir===0?o.c-1:o.c+1;h>=0&&h<=5&&h!==o.c&&this.msg(h,o.c,"preempt","aviso por la red")}c.solicitarPreempt(t.dir===0?1:-1,this.t)}}for(let o of n.stops){if(o.u<t.u-2)continue;let l=o.u-t.u;if(l>130)break;let c=this.ctrls[o.c],h=c.cabezal("M",t.dir);if(h!=="G"&&!(s.preempcion&&c.preempt)){l<40&&(r=Math.min(r,3.2+.18*Math.max(0,l-8)));break}if(h!=="G"&&s.preempcion&&c.preempt){l<25&&(r=Math.min(r,7));break}}let a=r>t.v?2.2:-4;t.v=Math.max(.5,t.v+Math.sign(r-t.v)*Math.min(Math.abs(r-t.v),Math.abs(a)*e)),t.u+=t.v*e;for(let o of n.stops)if(t.u>o.u+3&&!t.cruzados.includes(o.u)){t.cruzados.push(o.u);let l=this.ctrls[o.c];l.preempt&&t.cruzados.length&&(l.preempt.vence=Math.min(l.preempt.vence,this.t+1.5))}t.u>n.len&&(this.M.amb.push({t:this.t-t.t0,dir:t.dir}),this.ultimaAmb={tr:t.tr||[],dir:t.dir,t:this.t},this.ambs.splice(this.ambs.indexOf(t),1))}nuevoPeaton(t,e){let n=this.rngP,s=n()<.5?"W":"E",r=.85+.5*n()+(n()<.12?-.25:0),a=t===1&&this.opts.puente&&n()<Tx,o={id:this.id++,c:t,desde:s,v:Math.max(.6,r),x:s==="W"?-13:13,estado:"espera",t0:this.t,puente:a,ruta:null,k:0,y:0,dist:0};if(a){let l=s==="W"?-1:1;o.ruta=[[l*16,It[1],0],[l*16,ke+72,0],[l*16,ke,6.2],[-l*16,ke,6.2],[-l*16,ke+72,0],[-l*16,It[1],0]],o.estado="puente",o.x=l*16,o.s=It[1],o.seg=0,o.v=Math.min(o.v,1.05),this.M.pedPuente++}else o.s=It[t]+(n()<.5?-6:6),this.opts.peaton&&this.ctrls[t].llamarPeaton();return this.peds.push(o),o}pasoPeatones(t){for(let e of[0,1])for(let n of this.main[e])n.pedUs=[];for(let e=0;e<6;e++)this.t>=this.pedNext[e]&&(this.nuevoPeaton(e),this.pedNext[e]=this.expoPed(e));for(let e of this.peds){let n=this.ctrls[e.c];if(e.estado==="puente"){let r=e.ruta[e.seg],a=e.ruta[e.seg+1];if(!a){e.estado="fin",this.M.pedTPuente.push(this.t-e.t0);continue}let o=a[0]-e.x,l=a[1]-e.s,c=a[2]-e.y,h=Math.hypot(o,l),u=e.v*t*(c>.01?.9:1);h<=u?(e.x=a[0],e.s=a[1],e.y=a[2],e.seg++):(e.x+=o/h*u,e.s+=l/h*u,e.y=r[2]+(a[2]-r[2])*(1-Math.hypot(a[0]-e.x,a[1]-e.s)/Math.hypot(a[0]-r[0],a[1]-r[1])));continue}let s=e.desde==="W"?1:-1;if(e.estado==="espera")this.opts.peaton?n.pedDisplay==="W"&&13/e.v+1<=n.tHastaVerde()&&(e.estado="cruza",e.t1=this.t,this.M.pedNivel++):this.t-e.t0>4&&this.huecoPeaton(e)&&(e.estado="cruza",e.t1=this.t,this.M.pedExpuestos++,this.M.pedNivel++);else if(e.estado==="cruza"||e.estado==="refugio"){if(e.estado==="refugio"){n.pedDisplay==="W"&&13/e.v+1<=n.tHastaVerde()?e.estado="cruza":(n.llamarPeaton(),this.bloquear(e));continue}let r=e.x+s*e.v*t,a=e.x*s<0&&r*s>=0;if(this.opts.peaton&&a&&(13/e.v+1>n.tHastaVerde()||n.pedDisplay==="DW"&&n.estado!=="LG"&&n.estado!=="LY"&&n.estado!=="LR")){e.estado="refugio",e.xRef=e.x,this.M.pedRefugio++;continue}e.x=r,this.bloquear(e),e.x*s>13&&(e.estado="fin",this.M.pedEsperas.push(this.t-e.t0),this.M.pedTNivel.push(this.t-e.t0))}}this.peds=this.peds.filter(e=>e.estado!=="fin");for(let e of["pedEsperas","pedTPuente","pedTNivel"])this.M[e].length>120&&this.M[e].splice(0,this.M[e].length-120)}huecoPeaton(t){for(let e of[0,1])for(let n of this.main[e]){let s=t.s,r=e===0?s-tn:en-s;for(let a of n.cars){let o=r-a.u;if(o>-6&&o<a.v*5.5+6)return!1}}return!0}bloquear(t){for(let e of[0,1])for(let n of this.main[e]){let s=(e===0?1:-1)*Mi[n.k],r=e===0?t.s-tn:en-t.s;Math.abs(t.x-s)<2.4&&n.pedUs.push(r)}}fijarEscenario(t,e){this.opts.escenario=t,(e||!this.opts.auto)&&this.cambiarPlan(t)}cambiarPlan(t){if(t!==this.planKey){this.planKey=t,this.plan=ni[t],this.offsets=this.calcOffsets(t);for(let e of this.ctrls)e.estado==="MG"&&(e.forceOff=e.proximoForceOff(this.t,Dr));this.planDesde=this.t,this.msg(0,5,"plan","plan \xAB"+this.plan.nombre+"\xBB")}}detectarPlan(){let t=this.ventana.filter(s=>s>this.t-180);if(this.ventana=t,this.t-this.planDesde<150)return;let e=t.length*20,n=this.planKey;this.planKey==="semana"&&e>1300?n=e>1800?"feria":"finde":this.planKey==="finde"?e>1850?n="feria":e<1200&&(n="semana"):this.planKey==="feria"&&e<1700&&(n=e<1200?"semana":"finde"),n!==this.planKey&&this.cambiarPlan(n)}paso(t){this.t+=t,this.spawnMain();let e=Math.floor(this.t/this.plan.C);if(e!==this.cicloN&&(this.cicloN=e,this.opts.coordinar))for(let n=0;n<6;n++)n!==2&&this.msg(2,n,"sync","");for(let n of this.ctrls)n.paso(this.t,t);for(let n of this.lanes)this.moverCarril(n,t);for(let n of this.ambs.slice())this.pasoAmb(n,t);if(this.pasoPeatones(t),Math.abs(this.t*10%10)<1){for(let n of[0,1])for(let s of this.main[n])for(let r of s.cars)r.traza&&r.traza.pts.push([this.t,n===0?tn+r.u:en-r.u]);for(let n of this.ambs)n.tr=n.tr||[],n.tr.push([this.t,n.dir===0?tn+n.u:en-n.u]);for(;this.trazas.length&&this.trazas[0].pts.length&&this.trazas[0].pts[this.trazas[0].pts.length-1][0]<this.t-220;)this.trazas.shift()}for(let n=0;n<2;n++)for(let s of this.main[n])for(let r of s.cars){let a=n===0?It[0]-60-tn:en-(It[5]+60);!r.contado&&r.u>=a&&(r.contado=!0,this.conteo[0][n]++,n===0&&this.ventana.push(this.t))}this.opts.auto&&Math.floor(this.t*10)%20===0&&this.detectarPlan()}avanzar(t){let e=Math.round(t/.1);for(let n=0;n<e;n++)this.paso(.1)}stats(){let t=n=>n.length?n.reduce((s,r)=>s+r,0)/n.length:0,e=this.M;return{demora:t(e.demora),paradas:t(e.paradas),sinParar:t(e.sinParar),n:e.salidas,demoraNB:t(e.porDir[0]),demoraSB:t(e.porDir[1]),lat:t(e.latDemora),amb:e.amb.slice(),pedEspera:t(e.pedEsperas),tPuente:e.pedTPuente.length?t(e.pedTPuente):null,tNivel:e.pedTNivel.length?t(e.pedTNivel):null,expuestos:e.pedExpuestos,puente:e.pedPuente,nivel:e.pedNivel,refugio:e.pedRefugio,izq:e.izq}}colas(){let t=[];for(let e=0;e<6;e++){let n=[0,0];for(let s=0;s<2;s++){let r=e===5?s===0?Rn[0]-Re:Rn[1]+Re:s===0?It[e]-Re:It[e]+Re,a=s===0?r-tn:en-r,o=0;for(let l of this.main[s])for(let c of l.cars)c.v<2.5&&c.u<a+1&&c.u>a-160&&o++;n[s]=o*7/2}t.push(n)}return t}},Tx=.35;var Jt=i=>-i;function Ax(i,t){let e=new kt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new _e(s,3)),i}var Fn=class{constructor(){this.l=[]}caja(t,e,n,s,r,a,o,l=0,c=0){let h=new Fe(t,e,n);return c&&h.rotateX(c),l&&h.rotateY(l),h.translate(s,r,a),this.geo(h,o)}geo(t,e){return t.index&&(t=t.toNonIndexed()),this.l.push(Ax(t,e)),this}malla(t,e=!0){let n=Id(this.l,!1),s=new $t(n,t);return s.castShadow=e,s.receiveShadow=!0,s}},Ao=()=>new wn({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),Rx=()=>new xe({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Sh=3882821,Hd=4409165,zs=12432807,Cx=14078148,Px=7311938,wh=9404010,Vd=4869458,Ro=[15918019,15320170,14711391,16032353,14205861,16775920,10276832,11913626,14263731,13204323,16177312,15261904],Gd=[11818815,10570293,12871754],Wd=[14238266,15774761,2981816,3120746,15233866,9329576];function Ix(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],a=t[s];r[1]>i[1]!=a[1]>i[1]&&i[0]<(a[0]-r[0])*(i[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}var Lx=i=>{let t=0,e=0;for(let n of i)t+=n[0],e+=n[1];return[t/i.length,e/i.length]};function Xd(i){let t=null;for(let h=0;h<i.length-1;h++){let u=i[h],d=i[h+1],f=Math.hypot(d[0]-u[0],d[1]-u[1]);if(f<1)continue;let m=(d[0]-u[0])/f,x=(d[1]-u[1])/f,g=1e9,p=-1e9,M=1e9,b=-1e9;for(let O of i){let R=O[0]*m+O[1]*x,P=-O[0]*x+O[1]*m;g=Math.min(g,R),p=Math.max(p,R),M=Math.min(M,P),b=Math.max(b,P)}let y=(p-g)*(b-M);(!t||y<t.A)&&(t={A:y,ux:m,uz:x,u0:g,u1:p,v0:M,v1:b})}if(!t)return null;let{ux:e,uz:n,u0:s,u1:r,v0:a,v1:o}=t,l=(s+r)/2,c=(a+o)/2;return{x:l*e-c*n,z:l*n+c*e,w:r-s,d:o-a,ry:Math.atan2(-n,e)}}function qd(){let i=new Ae,t=On(7),e=(T,C)=>T+(C-T)*t(),n=T=>T[Math.floor(t()*T.length)],s=[],r=new dn,a=new dn,o=new dn,l=new dn,c=new dn,h=new dn,u=-210,d=1460,f=new Set,m=(T,C)=>Math.round(T/2)*100003+Math.round(C/2),x=(T,C,L)=>{for(let v=-L;v<=L;v+=2)for(let _=-L;_<=L;_+=2)v*v+_*_<=L*L&&f.add(m(T+v,C+_))},g=(T,C,L=0)=>{for(let v=-L;v<=L;v+=2)for(let _=-L;_<=L;_+=2)if(f.has(m(T+v,C+_)))return!1;return!0},p=(T,C=0)=>{let L=1e9,v=-1e9,_=1e9,A=-1e9;for(let B of T)L=Math.min(L,B[0]),v=Math.max(v,B[0]),_=Math.min(_,B[1]),A=Math.max(A,B[1]);for(let B=L-C;B<=v+C;B+=2)for(let k=_-C;k<=A+C;k+=2)f.add(m(B,k))},M=Ji(560);r.poligono([[M[0]-5e3,M[1]-5e3],[M[0]+5e3,M[1]-5e3],[M[0]+5e3,M[1]+5e3],[M[0]-5e3,M[1]+5e3]],-.08,10267498);let b=[9412703,11773034,8165973,12759674,8822883,11051359],y=[];for(let T=0;T<60;T++){let C=e(0,Math.PI*2),L=e(520,1700),v=M[0]+Math.cos(C)*L,_=M[1]+Math.sin(C)*L*.9,A=e(70,240),B=e(60,200),k=e(0,Math.PI),F=b[T%b.length];if(Tn(v,_)[0]<380)continue;let q=Math.cos(k),W=Math.sin(k),nt=[[-A/2,-B/2],[A/2,-B/2],[A/2,B/2],[-A/2,B/2]].map(it=>[v+it[0]*q+it[1]*W,_-it[0]*W+it[1]*q]);if(r.poligono(nt,-.07+T*4e-4,F),y.push({X:v,Zz:_,w:A,d:B,ry:k,col:F}),T%5===0)for(let it=-A/2+3;it<A/2-2;it+=3.2){let J=[it,-B/2+2],st=[it,B/2-2],ut=ot=>[v+ot[0]*q+ot[1]*W,_-ot[0]*W+ot[1]*q];c.cinta([ut(J),ut(st)],1.1,-.04,4155956)}}let O=(T,C,L,v,_,A,B,k=4)=>{let F=typeof v=="function"?v:()=>v,q=typeof _=="function"?_:()=>_;for(let W=C;W<L;W+=k){let nt=Math.min(W+k,L),it=(W+nt)/2,J=de(F(it),W),st=de(q(it),W),ut=de(q(it),nt),ot=de(F(it),nt);T.quad([J[0],A,J[1]],[ot[0],A,ot[1]],[ut[0],A,ut[1]],[st[0],A,st[1]],B,!0)}},R=(T,C,L,v,_,A,B)=>{let k=de(C,v),F=de(L,v),q=de(L,_),W=de(C,_);T.quad([k[0],A,k[1]],[W[0],A,W[1]],[q[0],A,q[1]],[F[0],A,F[1]],B,!0)},P=[...It.slice(0,5),1233],U=T=>{for(let C=0;C<5;C++)if(Math.abs(T-It[C])<7.5)return!0;return T>1212&&T<1254},E=[[],[]];for(let T=0;T<2;T++)for(let C=0;C<6;C++)if(ii[T][C]){let L=C===5?Rn[T]:It[C],v=T===0?L-Re:L+Re;E[T].push(T===0?[v-An,v]:[v,v+An])}let S=(T,C)=>E[T].some(L=>C>=L[0]-2&&C<=L[1]+2);O(a,u,d,3,10,.07,Sh),O(a,u,d,-10,-3,.07,Hd);for(let T=u;T<d;T+=4){let C=T+2;if(U(C)){R(a,-3.2,3.2,T,T+4,.07,Sh);continue}let L=S(1,C)?-.25:-3.2,v=S(0,C)?.25:3.2;R(a,L,v,T,T+4,.2,Cx),v-L>1.2&&R(h,L+.3,v-.3,T,T+4,.215,Px),S(0,C)&&R(a,.25,3,T,T+4,.07,Sh),S(1,C)&&R(a,-3,-.25,T,T+4,.07,Hd)}O(a,u,d,10,12.6,.12,zs),O(a,u,d,-12.6,-10,.12,zs),O(r,u,d,12.6,19.6,.05,8824148),O(r,u,d,-19.6,-12.6,.05,8824148);for(let T of[1,-1]){for(let C=u;C<d;C+=9)!U(C)&&!U(C+3.6)&&R(o,T*6.5-.07,T*6.5+.07,C,C+3.6,.14,15790056);for(let C=u;C<d;C+=4){let L=C+2;if(U(L))continue;let v=T>0?0:1,_=S(v,L);R(o,T*3.1-.07,T*3.1+.07,C,C+4,.14,_?15790056:15254588),R(o,T*9.85-.07,T*9.85+.07,C,C+4,.14,15790056)}}for(let T=0;T<5;T++){for(let C of[-6,6]){for(let v=-9.4;v<=9.4;v+=1.1)Math.abs(v)<3||R(o,v-.275,v+.275,It[T]+C-1.5,It[T]+C+1.5,.155,16118762);let L=de(0,It[T]+C);l.caja(1,.36,3.4,L[0],.07,L[1],13682872,ti(It[T]+C)),R(o,-.4,.4,It[T]+C-1.5,It[T]+C+1.5,.45,10133670)}R(o,3.2,10,It[T]-9.4,It[T]-8.95,.155,16118762),R(o,-10,-3.2,It[T]+8.95,It[T]+9.4,.155,16118762)}for(let T of Rn)R(o,3.2,10,T-9.4,T-8.95,.155,16118762),R(o,-10,-3.2,T+8.95,T+9.4,.155,16118762);for(let T=0;T<2;T++)for(let C=0;C<6;C++)if(ii[T][C]){let L=C===5?Rn[T]:It[C],v=T===0?L-Re:L+Re,_=T===0?1:-1,A=v-_*14,B=A+_*2.4,k=_*si;R(o,k-.17,k+.17,Math.min(A,B),Math.max(A,B),.15,16118762);let F=de(k-_*1.3,B),q=de(k,B-_*.8),W=de(k,B+_*.8);o.tri([F[0],.15,F[1]],[q[0],.15,q[1]],[W[0],.15,W[1]],16118762,!0)}let N=[],$=(T,C)=>T.map((L,v)=>{let _=T[Math.max(0,v-1)],A=T[Math.min(T.length-1,v+1)],B=A[0]-_[0],k=A[1]-_[1],F=Math.hypot(B,k)||1;return[L[0]-k/F*C,L[1]+B/F*C]}),X=(T,C,L,v,_=1)=>{let A=C==="E"?1:-1,B=It[T]+L+(_===2?A*3.5:0),k=A*1.75,F=Lr(T,C,"in"),q=Lr(T,C,"out");if(!F&&!q){let W=it=>{let J=[];for(let st=10;st<=10+pn+1e-6;st+=10)J.push(de(A*st,B+it));return J},nt=W(0);for(let it=1;it<nt.length;it++)N.push([nt[it-1],nt[it],5]);a.cinta(nt,8.2,.065,wh),s.push({k:"lat",id:T+C+"recta",pts:nt.map(it=>[it[0],it[1]]),termina:!1,w:8.2});for(let it of[5.3,-5.3])a.cinta(W(it),2,.1,zs);for(let it=0;it<pn;it+=8)R(o,A*(16+it)-1.5,A*(16+it)+1.5,B-.06,B+.06,.14,15261641)}else{let W=st=>st==="residential"||st==="living_street"||st==="pedestrian"||st==="unclassified"?wh:Vd,nt=(st,ut,ot=[1,-1])=>{for(let dt of ot)a.cinta($(st,dt*(ut/2+.6)),1.2,.07,zs)},it=(st,ut)=>{for(let ot=1;ot<st.length-2;ot++)N.push([st[ot-1],st[ot],ut/2+1.6])},J=(st,ut)=>{let ot=Math.floor(st.length/2),dt=st[ot],Pt=st[Math.min(st.length-1,ot+1)],Ot=[Pt[0]-dt[0],Pt[1]-dt[1]],Lt=[-Ot[1],Ot[0]],D=ut[Math.min(ot,ut.length-1)],gt=[D[0]-dt[0],D[1]-dt[1]];return Lt[0]*gt[0]+Lt[1]*gt[1]>0?[-1]:[1]};if(F&&q&&Fd(T,C)){let st=To(T,C,"in",-(B+k)),ut=To(T,C,"out",-(B-k)),ot=st.map((dt,Pt)=>[(dt[0]+ut[Pt][0])/2,(dt[1]+ut[Pt][1])/2]);ot.termina=st.termina,ot.w=st.w,a.cinta(ot,Math.max(ot.w,6),.065,W(st.k)),nt(ot,Math.max(ot.w,6)),it(ot,Math.max(ot.w,6)),s.push({k:"lat",id:T+C+"ambos",pts:ot.map(dt=>[dt[0],dt[1]]),termina:!!ot.termina,w:Math.max(ot.w,6)})}else{let st={};for(let ut of["in","out"])(ut==="in"?F:q)&&(st[ut]=To(T,C,ut,-(B+(ut==="in"?k:-k))));for(let ut of["in","out"]){let ot=st[ut];ot&&(a.cinta(ot,ot.w,.065,W(ot.k)),nt(ot,ot.w,st.in&&st.out?J(ot,st[ut==="in"?"out":"in"]):[1,-1]),it(ot,ot.w),s.push({k:"lat",id:T+C+ut,pts:ot.map(dt=>[dt[0],dt[1]]),termina:!!ot.termina,w:ot.w}))}}}if(v&&F)for(let W=-1;W<=1;W++)R(o,A*14.5,A*15.1,B+k+W*1.1-.27,B+k+W*1.1+.27,.15,16118762);else if(v)for(let W=-3;W<=3;W++)R(o,A*14.5,A*15.1,B+W*1.1-.27,B+W*1.1+.27,.15,16118762)};for(let T of Xe)X(T.c,T.lado,T.sOff,!0,T.carriles);for(let[T,C]of[[2,-1],[3,-1],[4,-1]])X(T,C>0?"E":"W",0,!1);let K=(T,C)=>{for(let[L,v,_]of N){let A=v[0]-L[0],B=v[1]-L[1],k=A*A+B*B,F=Math.max(0,Math.min(1,((T-L[0])*A+(C-L[1])*B)/k));if(Math.hypot(T-L[0]-F*A,C-L[1]-F*B)<_)return!0}return!1};function at(T){return T}for(let T=u;T<d;T+=3)for(let C=-23;C<=23;C+=2){let L=de(C,T);f.add(m(L[0],L[1]))}for(let[T,C]of N)for(let L=0;L<=1;L+=.02)x(T[0]+(C[0]-T[0])*L,T[1]+(C[1]-T[1])*L,7);let et={residential:1,service:1,tertiary:1,unclassified:1,living_street:1,secondary:1,pedestrian:1,track:1,tertiary_link:1,primary_link:1},ft=[],Q=new Set;for(let T of be.calles){if(!et[T.k])continue;let C=[];for(let k=0;k<T.p.length-1;k++){let F=T.p[k],q=T.p[k+1],W=Math.hypot(q[0]-F[0],q[1]-F[1]),nt=Math.min(Tn(F[0],F[1])[0],Tn(q[0],q[1])[0],Tn((F[0]+q[0])/2,(F[1]+q[1])/2)[0])<130,it=Math.max(1,Math.ceil(W/(nt?1:5)));for(let J=0;J<it;J++)C.push([F[0]+(q[0]-F[0])*J/it,F[1]+(q[1]-F[1])*J/it])}C.push(T.p[T.p.length-1]);let L=T.k==="residential"||T.k==="living_street"||T.k==="pedestrian"||T.k==="unclassified"?wh:T.k==="track"?12166526:Vd,v=[],_=0,A=0,B=()=>{if(v.length>=2&&(a.cinta(v,T.w,.065,L),s.push({k:"osm",id:be.calles.indexOf(T),kind:T.k,w:T.w,pts:v.map(k=>[k[0],k[1]]),realIni:_===0,realFin:A>=C.length}),T.k==="residential"||T.k==="tertiary"||T.k==="unclassified")){let k=[],F=[];for(let q=0;q<v.length;q++){let W=v[Math.max(0,q-1)],nt=v[Math.min(v.length-1,q+1)],it=nt[0]-W[0],J=nt[1]-W[1],st=Math.hypot(it,J)||1;it/=st,J/=st;let ut=T.w/2+.6;k.push([v[q][0]+J*ut,v[q][1]-it*ut]),F.push([v[q][0]-J*ut,v[q][1]+it*ut])}a.cinta(k,1.2,.07,zs),a.cinta(F,1.2,.07,zs)}v=[]};for(let k of C){let F=Tn(k[0],k[1])[0]<12.8||K(k[0],k[1]);F?(B(),_=A+1):v.push(k),A++,!F&&T.k!=="primary_link"&&T.k!=="tertiary_link"&&T.k!=="track"&&T.k!=="service"&&ft.push({p:k,w:T.w})}if(B(),T.k!=="tertiary_link"&&T.k!=="primary_link")for(let k of C){x(k[0],k[1],T.w/2+1);for(let F=-6;F<=6;F+=2)for(let q=-6;q<=6;q+=2)F*F+q*q<=36&&Q.add(m(k[0]+F,k[1]+q))}}for(let T of be.agua){r.cinta(T.p,T.k==="canal"?4:3,-.02,5935029);for(let C of T.p)x(C[0],C[1],5)}let vt=[],yt=(T,C,L=1)=>{c.cilindro(.2*L,2.4*L,T,0,C,7031346,5);let v=t()<.1?9134015:n([5212730,6134339,4160058,7514186,6723135]);c.esfera(2.1*L,T,3.6*L,C,v,.85),t()<.5&&c.esfera(1.4*L,T+e(-.9,.9),4.7*L,C+e(-.9,.9),v,.9)},Rt=(T,C,L)=>{let v=Xd(T);if(!v)return;let _=0,A=0;for(;_<C&&A++<C*20;){let B=e(-v.w/2,v.w/2),k=e(-v.d/2,v.d/2),F=Math.cos(v.ry),q=Math.sin(v.ry),W=[v.x+B*F+k*q,v.z-B*q+k*F];Ix(W,T)&&(L(W),_++)}};{let[T,C]=de(-33,It[0]-3),L=16,v=[];for(let _=0;_<24;_++){let A=_/24*Math.PI*2;v.push([T+Math.cos(A)*L,C+Math.sin(A)*L])}r.poligono(v,.05,13221800),l.cilindro(3.4,.45,T,.05,C,14275523,14),l.cilindro(2.7,.2,T,.5,C,10467232,14);for(let _=0;_<8;_++){let A=_/8*Math.PI*2+.2;yt(T+Math.cos(A)*11,C+Math.sin(A)*11,1.1),l.caja(1.8,.45,.5,T+Math.cos(A+.2)*7.5,0,C+Math.sin(A+.2)*7.5,8018494,-A)}x(T,C,L+2)}let Xt=(T,C,L)=>{l.cilindro(.65,1.25,T,C+.35,L,15921902,8),l.caja(1,.35,1,T,C,L,10132116)},se=[];for(let T of be.areas){let C=T.p.slice(0,-1);if(C.length<3)continue;let L=T.k,v=Lx(C),_=Xd(C);switch(Tn(v[0],v[1])[0]<22&&L!=="mall"&&p(C,2),L){case"park":r.poligono(C,0,7315530),Rt(C,14,A=>yt(A[0],A[1],e(.9,1.4))),p(C,2);break;case"cemetery":r.poligono(C,0,10134906),Rt(C,90,A=>l.caja(.9,e(.5,1.2),2,A[0],0,A[1],n([15789540,13223096,15196105]),_?_.ry:0)),p(C,2);for(let A=0;A<C.length;A++){let B=C[A],k=C[(A+1)%C.length];a.cinta([B,k],.5,.01,15261904)}break;case"churchyard":r.poligono(C,0,13221800),p(C,2);break;case"school":if(r.poligono(C,0,13223352),_){for(let A of[-.28,.28])l.caja(Math.min(_.w*.7,40),4.2,8,_.x+A*_.d*Math.sin(_.ry),0,_.z+A*_.d*Math.cos(_.ry),15984312,_.ry);l.caja(Math.min(_.w*.7,40),.5,8.6,_.x,4.2,_.z,12867644,_.ry)}p(C,3);break;case"swimming_pool":r.poligono(C,.03,4891608),p(C,2);break;case"pitch":r.poligono(C,.02,6266437),p(C,2);break;case"track":r.poligono(C,.02,11887935),p(C,2);break;case"sports_centre":r.poligono(C,.02,10135706),p(C,2);break;case"parking":r.poligono(C,.04,5264731),p(C,2);break;case"fuel":{if(r.poligono(C,.03,11184547),_){let A=_.ry,B=Math.cos(A),k=Math.sin(A),F=(nt,it)=>[_.x+nt*B+it*k,_.z-nt*k+it*B],q=F(0,0);l.caja(14,.5,8,q[0],4.5,q[1],15263970,A),l.caja(14.2,.35,8.2,q[0],4.2,q[1],14236203,A);for(let[nt,it]of[[-6,-3],[6,-3],[-6,3],[6,3]]){let J=F(nt,it);l.caja(.35,4.5,.35,J[0],0,J[1],14145488)}for(let nt of[-3.5,3.5]){let it=F(nt,0);l.caja(.8,1.5,.5,it[0],0,it[1],14236203,A)}let W=F(0,-_.d/2+3);l.caja(10,3.6,5,W[0],0,W[1],16052194,A)}p(C,3);break}case"mall":case"department_store":{let A=L==="mall"?8:7;l.prisma(C,0,A,n([15261643,14273972,15124896]),9078656),_&&l.caja(_.w*.5,1.4,.4,_.x,A-2.6,_.z,n(Wd),_.ry),p(C,8);break}case"church":{if(l.prisma(C,0,9,15260867,8211002),_){let A=Math.cos(_.ry),B=Math.sin(_.ry),k=[_.x+_.w/2*A,_.z-_.w/2*B];l.caja(4,17,4,k[0],0,k[1],14734260,_.ry),l.piramide(4.6,4,4.6,k[0],17,k[1],10570293,_.ry),l.caja(.3,2.2,.3,k[0],21,k[1],14275523),l.caja(1.4,.3,.3,k[0],22,k[1],14275523)}p(C,4);break}case"place_of_worship":l.prisma(C,0,6,15260867,9263686),p(C,3);break;case"university":l.prisma(C,0,8,15063231,10130570),p(C,4);break;case"hotel":l.prisma(C,0,7.5,15918019,11818815),se.push(v),p(C,3);break;case"grandstand":l.prisma(C,0,4,13617856,9210501),p(C,2);break;case"edificio":l.prisma(C,0,e(3.5,5.5),n(Ro),13617078),p(C,2);break;default:break}}for(let T of be.pois){let[C,L]=T.p;if(Tn(C,L)[0]<24||K(C,L))continue;let v=T.k,_=ti(Tn(C,L)[1])+Math.round(e(0,3))*Math.PI/2*0,A=(B,k,F,q,W)=>{l.caja(B,F,k,C,0,L,q,_),l.caja(B+.5,.45,k+.5,C,F,L,14209216,_),W&&l.caja(B*.8,.9,.3,C,F-1.3,L,W,_),x(C,L,Math.max(B,k)/2+3)};if(v==="clinic")A(12,16,5,16053486,3837904),l.caja(2.4,2.4,.2,C,2.2,L,16777215,_),l.caja(.7,2,.25,C,2.4,L,14236203,_),l.caja(2,.7,.25,C,3.05,L,14236203,_);else if(v==="hotel")A(14,20,8,15918019,11818815),l.piramide(12,2.4,18,C,8.45,L,n(Gd),_);else if(v==="supermarket")A(26,38,6.5,15262418,14236203);else if(v==="restaurant")A(9,12,4.4,n(Ro),15774761);else if(v==="cheese")A(8,10,4.2,16181168,15774761);else if(v==="pharmacy")A(8,11,4.4,16053486,3120746);else if(v==="bank")A(11,14,5,14276303,2973608);else if(v==="convenience")A(7,9,3.8,15261904,14236203);else if(v==="bus_station"){l.caja(14,.3,4,C,3.2,L,13222836,_);for(let B of[-6,6])l.caja(.3,3.2,.3,C+B,0,L,7829367,_);x(C,L,8)}else v==="fountain"?(l.cilindro(2.6,.7,C,0,L,14275523,12),l.cilindro(.5,2,C,.7,L,14275523,8),x(C,L,5)):v==="attraction"?(l.caja(2,6,2,C,0,L,14275523,_),x(C,L,4)):v==="place_of_worship"&&A(8,12,6,15260867,9263686)}let tt=new dn;{let T=Ji(1233),C=be.puentes.filter(L=>L.p.some(v=>Math.hypot(v[0]-T[0],v[1]-T[1])<160)).slice(0,2);if(C.length===2){let L=C[0].p,v=C[1].p,_=Math.hypot(L[0][0]-v[0][0],L[0][1]-v[0][1])<Math.hypot(L[0][0]-v[v.length-1][0],L[0][1]-v[v.length-1][1])?v:v.slice().reverse(),A=L[0],B=L[L.length-1],k=_[0],F=_[_.length-1],q=[(A[0]+k[0])/2,(A[1]+k[1])/2],W=[(B[0]+F[0])/2,(B[1]+F[1])/2],nt=Math.hypot(W[0]-q[0],W[1]-q[1]),it=(W[0]-q[0])/nt,J=(W[1]-q[1])/nt;i.userData.paso={c:[(q[0]+W[0])/2,(q[1]+W[1])/2],u:[it,J],L:nt};let st=8.2,ut=1.3,ot=115,dt=14.5,Pt=[];for(let G=-ot;G<=nt+ot;G+=5){let ct=G<0?st*(1+G/ot):G>nt?st*(1-(G-nt)/ot):st;Pt.push([q[0]+it*G,q[1]+J*G,Math.max(0,ct),G<0||G>nt])}let Ot=G=>Pt.map(ct=>[ct[0]+J*G,ct[1]-it*G]),Lt=Ot(dt/2),D=Ot(-dt/2),gt=11579046,j=9407878;for(let G=0;G<Pt.length-1;G++){let ct=Pt[G][2],wt=Pt[G+1][2],re=Pt[G][3]?0:ct-ut,we=Pt[G+1][3]?0:wt-ut;tt.quad([Lt[G][0],ct,Lt[G][1]],[Lt[G+1][0],wt,Lt[G+1][1]],[D[G+1][0],wt,D[G+1][1]],[D[G][0],ct,D[G][1]],4014150),tt.quad([Lt[G][0],re,Lt[G][1]],[Lt[G+1][0],we,Lt[G+1][1]],[Lt[G+1][0],wt,Lt[G+1][1]],[Lt[G][0],ct,Lt[G][1]],gt),tt.quad([D[G][0],re,D[G][1]],[D[G][0],ct,D[G][1]],[D[G+1][0],wt,D[G+1][1]],[D[G+1][0],we,D[G+1][1]],gt),!Pt[G][3]&&!Pt[G+1][3]&&tt.quad([Lt[G][0],re,Lt[G][1]],[D[G][0],re,D[G][1]],[D[G+1][0],we,D[G+1][1]],[Lt[G+1][0],we,Lt[G+1][1]],j);for(let[Dt,Ee]of[[Lt,1],[D,-1]]){let He=[Dt[G][0]-Ee*J*.3,Dt[G][1]+Ee*it*.3],kn=[Dt[G+1][0]-Ee*J*.3,Dt[G+1][1]+Ee*it*.3];tt.quad([Dt[G][0],ct,Dt[G][1]],[Dt[G+1][0],wt,Dt[G+1][1]],[Dt[G+1][0],wt+.95,Dt[G+1][1]],[Dt[G][0],ct+.95,Dt[G][1]],13618370),tt.quad([Dt[G][0],ct+.95,Dt[G][1]],[Dt[G+1][0],wt+.95,Dt[G+1][1]],[kn[0],wt+.95,kn[1]],[He[0],ct+.95,He[1]],14736850),tt.quad([He[0],ct,He[1]],[kn[0],wt,kn[1]],[kn[0],wt+.95,kn[1]],[He[0],ct+.95,He[1]],13618370)}{let Dt=[(Lt[G][0]+D[G][0])/2,(Lt[G][1]+D[G][1])/2],Ee=[(Lt[G+1][0]+D[G+1][0])/2,(Lt[G+1][1]+D[G+1][1])/2];o.quad([Dt[0]-J*.08,ct+.06,Dt[1]+it*.08],[Ee[0]-J*.08,wt+.06,Ee[1]+it*.08],[Ee[0]+J*.08,wt+.06,Ee[1]-it*.08],[Dt[0]+J*.08,ct+.06,Dt[1]-it*.08],15254588,!0)}}let rt=(T[0]-q[0])*it+(T[1]-q[1])*J;for(let G of[rt-24,rt+24,rt-12,rt+12])for(let ct of[-4.5,0,4.5]){let wt=q[0]+it*G+J*ct,re=q[1]+J*G-it*ct;tt.caja(2.2,st-ut,2.2,wt,0,re,11118495,Math.atan2(-J,it))}for(let G of[rt-24,rt+24]){let ct=q[0]+it*G,wt=q[1]+J*G;tt.caja(3,1,dt-1,ct,st-ut-1,wt,10197654,Math.atan2(-J,it))}for(let G of Pt)x(G[0],G[1],14)}}let ht=0,St=4200,xt=(T,C,L,v,_,A,B)=>{if(A){let W=e(4.6,7.2),nt=n(Ro);if(l.caja(L,W,v,T,0,C,nt,_),l.caja(L+.5,.5,v+.5,T,W,C,14209216,_),!B){let it=Math.cos(_),J=Math.sin(_),st=T-J*(v/2+.2)*0,ut=C;l.caja(L*.86,1.1,.35,st+-J*0+0,W-1.4,ut,n(Wd),_)}return W}let k=t()<.22?2:1,F=k*3.1+e(0,.5),q=n(Ro);if(l.caja(L,F,v,T,0,C,q,_),t()<.34&&!B)l.dosAguas(L+.6,1.7,v+.8,T,F,C,n(Gd),_+Math.PI/2*0);else if(l.caja(L+.4,.45,v+.4,T,F,C,14472390,_),!B&&t()<.55){let W=Math.cos(_),nt=Math.sin(_),it=e(-L/4,L/4),J=e(-v/4,v/4);Xt(T+it*W+J*nt,F+.45,C-it*nt+J*W)}return F},Ut=(T,C,L,v,_,A,B)=>{let k=Math.max(L,v)/2;if(!g(T,C,Math.min(k*.6,5)))return!1;if(xt(T,C,L,v,_,A,B),x(T,C,k*.7),ht++,!B&&t()<.5){let F=[T+e(-k,k),C+e(-k,k)];g(F[0],F[1],0)&&yt(F[0],F[1],e(.8,1.3))}return!0};for(let T of be.calles)if(["residential","tertiary","unclassified","living_street"].includes(T.k))for(let C=0;C<T.p.length-1&&ht<St;C++){let L=T.p[C],v=T.p[C+1],_=Math.hypot(v[0]-L[0],v[1]-L[1]);if(_<6)continue;let A=(v[0]-L[0])/_,B=(v[1]-L[1])/_,k=-B,F=A,q=Math.atan2(-B,A);for(let W of[1,-1]){let nt=e(2,6);for(;nt<_-6&&ht<St;){let it=e(7.5,13),J=e(8,13),st=T.w/2+2.6+J/2,ut=L[0]+A*(nt+it/2)+k*W*st,ot=L[1]+B*(nt+it/2)+F*W*st,dt=Tn(ut,ot)[0];if(dt>24&&!K(ut,ot)&&t()<.9){let Pt=dt<150&&t()<.3,Ot=dt>330;Ut(ut,ot,it,J,q,Pt,Ot)}nt+=it+e(.8,3.5)}}}for(let T of[1,-1]){let C=u+e(0,20);for(;C<d&&ht<St+600;){let k=function(F,q,W){let nt=W[0]-q[0],it=W[1]-q[1],J=nt*nt+it*it,st=Math.max(0,Math.min(1,((F[0]-q[0])*nt+(F[1]-q[1])*it)/J));return Math.hypot(F[0]-q[0]-st*nt,F[1]-q[1]-st*it)},L=e(11,26),v=e(11,20),_=T*(23.5+v/2),A=de(_,C+L/2),B=!1;for(let[F,q]of N){let W=[(F[0]+q[0])/2,(F[1]+q[1])/2];Math.hypot(W[0]-A[0],W[1]-A[1])<70&&k(A,F,q)<14+L/2&&(B=!0)}!B&&t()<.82&&Ut(A[0],A[1],v,L,ti(C+L/2),t()<.65,!1),C+=L+e(2,9)}}for(let T=u;T<d;T+=e(11,16)){if(T>1205&&T<1262)continue;let C=!0;for(let L of It)Math.abs(T-L)<16&&(C=!1);if(C){if(!S(0,T)&&!S(1,T)){let L=de(0,T);yt(L[0],L[1],.75)}for(let L of[1,-1])if(t()<.8){let v=de(L*14.8,T+e(-3,3));!K(v[0],v[1])&&!Q.has(m(v[0],v[1]))&&yt(v[0],v[1],e(.9,1.2))}}}for(let T=0;T<900;T++){let C=e(0,Math.PI*2),L=e(30,900),v=M[0]+Math.cos(C)*L*.9,_=M[1]+Math.sin(C)*L*1.5;g(v,_,3)&&Tn(v,_)[0]>26&&(yt(v,_,e(.8,1.5)),x(v,_,3))}let Ft=new Ae;Ft.name="puente";{let T=new Fn,C=6.2,L=7241100,v=14923322;T.caja(33,.35,2.6,0,C,Jt(ke),L),T.caja(33,1.1,.12,0,C+.7,Jt(ke)+1.3,v),T.caja(33,1.1,.12,0,C+.7,Jt(ke)-1.3,v);for(let _ of[-11.2,0,11.2])T.caja(.9,C,.9,_,C/2,Jt(ke),L);for(let _ of[1,-1]){let B=Math.hypot(72,C),k=-Math.atan2(C,72),F=Jt(ke+36),q=new Fe(2.6,.3,B);q.rotateX(k),q.translate(_*16,C/2,F),T.geo(q,L);for(let W of[-1.3,1.3]){let nt=new Fe(.12,1.1,B);nt.rotateX(k),nt.translate(_*16+W,C/2+.7,F),T.geo(nt,v)}for(let W=0;W<=8;W++)T.caja(.5,C*(1-W/8)*.95,.5,_*16,C*(1-W/8)/2*.95,Jt(ke+72*W/8),L);T.caja(2.6,.3,4,_*16,C,Jt(ke),L)}Ft.add(T.malla(Ao()))}let zt=new Ae,he=new Ae;{let T=de(0,ke);zt.position.set(T[0],0,T[1]),zt.rotation.y=ti(ke),he.position.z=ke,he.add(Ft),zt.add(he)}i.add(zt);let Yt=document.createElement("canvas");Yt.width=512,Yt.height=128;let jt=Yt.getContext("2d");jt.fillStyle="#2b5d3a",jt.fillRect(0,0,512,128),jt.strokeStyle="#f3efe2",jt.lineWidth=6,jt.strokeRect(8,8,496,112),jt.fillStyle="#f3efe2",jt.font="700 46px 'Barlow Semi Condensed', Arial Narrow, sans-serif",jt.textAlign="center",jt.fillText("TEQUISQUIAPAN",256,62),jt.font="500 26px 'IBM Plex Sans', Arial, sans-serif",jt.fillText("Bienvenidos",256,100);let z=new Vi(Yt);z.colorSpace=Ze,z.anisotropy=4;let ze=new $t(new yi(16,4),new xe({map:z}));{let T=de(24,1020);ze.position.set(T[0],6.2,T[1]),ze.rotation.y=ti(1020)-.5;let C=new dn;for(let L of[-7,7]){let v=de(24,1020+L*.8);C.caja(.4,6,.4,v[0],0,v[1],5592405)}i.add(C.malla(Ao()))}i.add(ze);let Gt=Ao(),Zt=Ao();return Zt.side=We,i.add(r.malla(Gt,!1),a.malla(Gt,!1),h.malla(Gt,!1),o.malla(Rx(),!1,!1),l.malla(Gt),c.malla(Gt),tt.malla(Zt)),i.userData.auditoria=s,i.userData.matPuente=Zt,i.userData.stats={casas:ht,tris:[r,a,o,l,c,tt].reduce((T,C)=>T+C.tris,0)},i}function Yd(i,t="tarde"){let e=document.createElement("canvas");e.width=8,e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);t==="dia"?(s.addColorStop(0,"#5f98d4"),s.addColorStop(.62,"#b9d8ee"),s.addColorStop(1,"#f1e8d4")):(s.addColorStop(0,"#2d3f75"),s.addColorStop(.35,"#7b82b3"),s.addColorStop(.6,"#e9a98a"),s.addColorStop(.78,"#f6cf93"),s.addColorStop(1,"#f6d9a8")),n.fillStyle=s,n.fillRect(0,0,8,256);let r=new Vi(e);r.colorSpace=Ze,i.background=r,i.fog=new Xa(t==="dia"?13623273:14924186,55e-5);let a=new uo(t==="dia"?12573183:11844070,9075285,.95);i.add(a);let o=new fo(t==="dia"?16773848:16763274,2.1);o.position.set(-260,210,-380),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let l=o.shadow.camera;l.left=-170,l.right=170,l.top=170,l.bottom=-170,l.near=10,l.far=900,o.shadow.bias=-6e-4,o.shadow.normalBias=.6,i.add(o,o.target);let c=new dn,h=On(11),u=Ji(560);for(let f=0;f<20;f++){let m=f/20*Math.PI*2+h()*.2,x=2300+h()*600,g=260+h()*220;c.esfera(g,u[0]+Math.cos(m)*x,-20,u[1]+Math.sin(m)*x,[8359849,9083566,7767914][f%3],.36+h()*.2)}let d=c.malla(new oo({vertexColors:!0,fog:!0}),!1);return d.receiveShadow=!1,i.add(d),o}var Dx=new Set(["residential","tertiary","unclassified","living_street","service","secondary"]),Ux=14.5,Co=(i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296})(20261215),bi=null;function Zd(){if(bi)return bi;let i=be.cl.p,t=(r,a)=>{let o=1e18;for(let l=0;l<i.length;l+=1){let c=(i[l][0]-r)**2+(i[l][1]-a)**2;c<o&&(o=c)}return Math.sqrt(o)},e=[];for(let r of Object.values(be.lat||{}))for(let a of["in","out"])if(r[a])for(let o=0;o<r[a].length-1;o++){let l=r[a][o],c=r[a][o+1],h=Math.max(1,Math.ceil(Math.hypot(c[0]-l[0],c[1]-l[1])/4));for(let u=0;u<=h;u++)e.push([l[0]+(c[0]-l[0])*u/h,l[1]+(c[1]-l[1])*u/h])}let n=(r,a)=>{for(let o of e)if((o[0]-r)**2+(o[1]-a)**2<49)return!0;return!1},s=[];for(let r of be.calles){if(!Dx.has(r.k))continue;let a=[];for(let c=0;c<r.p.length-1;c++){let h=r.p[c],u=r.p[c+1],d=Math.hypot(u[0]-h[0],u[1]-h[1]),f=Math.max(1,Math.ceil(d/3));for(let m=0;m<f;m++)a.push([h[0]+(u[0]-h[0])*m/f,h[1]+(u[1]-h[1])*m/f])}a.push(r.p[r.p.length-1]);let o=[],l=()=>{o.length>=10&&s.push({p:o,k:r.k,u:r.u}),o=[]};for(let c of a){let h=t(c[0],c[1]);h>Ux&&h<450&&!n(c[0],c[1])?o.push(c):l()}l()}bi=[];for(let r of s){let a=[0];for(let u=1;u<r.p.length;u++)a.push(a[u-1]+Math.hypot(r.p[u][0]-r.p[u-1][0],r.p[u][1]-r.p[u-1][1]));let o=a[a.length-1];if(o<30)continue;let l=r.p[Math.floor(r.p.length/2)];if(t(l[0],l[1])>320)continue;let h=Math.max(1,Math.min(3,Math.floor(o/(r.k==="service"?120:70))));for(let u=0;u<h;u++)bi.push({p:r.p,acum:a,L:o,u:r.u,v:3.5+Co()*4,fase:Co()*2*o,col:Math.floor(Co()*8),lado:r.k==="service"?1.7:2})}return bi.sort(()=>Co()-.5),bi=bi.slice(0,170),bi}function $d(i,t){let e=i.L,n=(i.fase+i.v*t)%(i.u?e:2*e),s=1;!i.u&&n>e&&(n=2*e-n,s=-1);let r=1;for(;r<i.acum.length-1&&i.acum[r]<n;)r++;let a=i.p[r-1],o=i.p[r],l=Math.max(i.acum[r]-i.acum[r-1],1e-6),c=(n-i.acum[r-1])/l,h=(o[0]-a[0])/l*s,u=(o[1]-a[1])/l*s,d=Math.hypot(h,u)||1;h/=d,u/=d;let f=a[0]+(o[0]-a[0])*c+-u*i.lado,m=a[1]+(o[1]-a[1])*c+h*i.lado,x=Math.min(n,e-n),g=Math.max(.001,Math.min(1,x/5));return[f,m,Math.atan2(-h,-u),g]}var Po=[It[0],It[1],It[2],It[3],It[4],1233],Nx=[15921386,12173255,2961462,12072493,3104670,14206880,4156235,14256683],zv=new I;function Ox(){let i=new Fn;i.caja(1.85,.62,4.5,0,.62,0,16777215),i.caja(1.62,.56,2.3,0,1.18,.35,16777215),i.caja(1.66,.4,2,0,1.2,.35,1779507),i.caja(1.86,.18,4.52,0,.36,0,4868682);for(let t of[-.92,.92])for(let e of[-1.4,1.4])i.caja(.18,.62,.62,t,.31,e,921102);return i.l.length?Lo(i):null}function Fx(){let i=new Fn;i.caja(2.5,2.7,9,0,1.75,0,16777215),i.caja(2.52,.9,8.4,0,2.2,0,1779507),i.caja(2.52,.3,9.02,0,.55,0,5592405);for(let t of[-1.2,1.2])for(let e of[-3,3])i.caja(.3,.9,.9,t,.45,e,921102);return Lo(i)}function Jd(){let i=new Fn;for(let t of[-.7,.7])i.caja(.34,.16,.08,t,.74,-2.27,16773572),i.caja(.34,.16,.08,t,.74,2.27,12591132);return Lo(i)}function kx(){let i=new Fn,t=new Gi(.2,.24,1.05,6);t.translate(0,.55,0),i.geo(t,16777215);let e=new Ds(.17,6,5);return e.translate(0,1.32,0),i.geo(e,14726282),Lo(i)}function Lo(i){return i.malla(new xe).geometry}var Io=new wn({vertexColors:!0,roughness:.55,metalness:.25}),jd=new xe({vertexColors:!0}),Bx=(()=>{let i=new wr;return i.moveTo(-.17,0),i.lineTo(-.03,.13),i.lineTo(-.03,.055),i.lineTo(.15,.055),i.lineTo(.15,-.055),i.lineTo(-.03,-.055),i.lineTo(-.03,-.13),i.closePath(),new ao(i)})();function zx(i,t=!1){return new $t(t?Bx:new br(.16,14),new xe({color:i,side:We}))}function Eh(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new Vi(t),r=new Za(new xr({map:s,color:i,transparent:!0,depthWrite:!1,blending:Pa,fog:!1}));return r.scale.set(2.6,2.6,1),r}var Kd=16726574,Qd=16761375,tf=2678890,ef={R:3804940,Y:3812616,G:797976},Nr=class{constructor(t,e,n){this.escena=t,this.sim=e,this.mundo=n,this.grupo=new Ae,t.add(this.grupo),this.autos=new Qn(Ox(),Io,1e3),this.autos.castShadow=!0,this.buses=new Qn(Fx(),Io,120),this.buses.castShadow=!0,this.luces=new Qn(Jd(),jd,1e3),this.lucesB=new Qn(Jd(),jd,120),this.peat=new Qn(kx(),Io,160);for(let l of[this.autos,this.buses,this.luces,this.lucesB,this.peat])l.frustumCulled=!1,l.count=0,this.grupo.add(l);this.freno=new Qn(new Fe(1.5,.22,.12),new xe({color:16722460}),700),this.freno.count=0,this.freno.frustumCulled=!1,this.grupo.add(this.freno),this.marca=new Ae;let s=new xe({color:16765503,depthTest:!1,transparent:!0,opacity:.95}),r=new $t(new Sr(.6,1.4,4),s);r.rotation.x=Math.PI,r.position.y=4.6,r.renderOrder=20;let a=new $t(new Gi(.05,.05,3.6,6),new xe({color:16765503,transparent:!0,opacity:.45,depthTest:!1}));a.position.y=2.4,a.renderOrder=19,this.marca.add(r,a),this.marca.visible=!1,this.marca.frustumCulled=!1,this.grupo.add(this.marca);let o=Nx.map(l=>new kt(l));this.cols=o,this.tmp=new Ce,this.c3=new kt,this.pivotes=Po.map(l=>this.pivote(l,this.grupo)),this.construirSemaforos(),this.construirAmbulancias(),this.construirIngenieria(),this.k={puente:e.opts.puente?1:0}}pivote(t,e){let n=new Ae,s=new Ae,r=de(0,t);return n.position.set(r[0],0,r[1]),n.rotation.y=ti(t),s.position.z=t,n.add(s),e.add(n),s}cabezal(t,e,n,s,r){let a=new Ae;a.position.set(t,e,n),a.rotation.y=s;let o=r==="P"?2:3,l=new $t(new Fe(.42,o===3?1.25:.85,.36),new wn({color:1842979,roughness:.7}));l.castShadow=!0,a.add(l);let c=[],h=[];(r==="P"?["R","G"]:["R","Y","G"]).forEach((f,m)=>{let x=zx(ef[f],r==="A");x.position.set(0,(o===3?.4:.22)-m*(o===3?.4:.44),.19),a.add(x);let g=Eh(f==="R"?Kd:f==="Y"?Qd:tf);g.position.copy(x.position),g.position.z+=.08,g.visible=!1,a.add(g),c.push(x),h.push(g)});let d=new $t(new Fe(.46,.04,.3),l.material);return d.position.set(0,o===3?.66:.46,.2),a.add(d),a.userData={lamps:c,glows:h,tipo:r},a}construirSemaforos(){this.heads=[];let t=Po.map(()=>new Fn),e=(n,s,r,a)=>{this.pivotes[s].add(n),this.heads.push({g:n,c:s,cab:r,tipo:a})};for(let n=0;n<6;n++){let s=t[n];(n===5?Rn:[It[n]]).forEach((a,o)=>{let l=a-Re,c=a+Re,h=ii[0][n]&&(n<5||o===0),u=ii[1][n]&&(n<5||o===1),d=h?12.6:8.4,f=u?12.6:8.4;s.caja(.3,7,.3,11.7,3.5,Jt(l)+1.6,4935509),s.caja(d,.22,.22,11.7-d/2,6.6,Jt(l)+1.6,4935509);for(let m of Mi)e(this.cabezal(m,5.9,Jt(l)+1.55,0,"V"),n,"M0","V");e(this.cabezal(11.4,3.3,Jt(l)+1.2,0,"V"),n,"M0","V"),h&&e(this.cabezal(si,5.9,Jt(l)+1.55,0,"A"),n,"A0","A"),s.caja(.3,7,.3,-11.7,3.5,Jt(c)-1.6,4935509),s.caja(f,.22,.22,-11.7+f/2,6.6,Jt(c)-1.6,4935509);for(let m of Mi)e(this.cabezal(-m,5.9,Jt(c)-1.55,Math.PI,"V"),n,"M1","V");e(this.cabezal(-11.4,3.3,Jt(c)-1.2,Math.PI,"V"),n,"M1","V"),u&&e(this.cabezal(-si,5.9,Jt(c)-1.55,Math.PI,"A"),n,"A1","A")})}for(let[n,s]of Xe.entries()){let r=s.lado==="E"?1:-1,a=It[s.c]+s.sOff,o=Jt(a)+(r>0?-6.2:6.2);t[s.c].caja(.3,5,.3,r*14.6,2.5,o,4935509),e(this.cabezal(r*14.5,4.4,o,r>0?Math.PI/2:-Math.PI/2,"V"),s.c,"L"+s.fase,"V")}this.botones=[];for(let n=0;n<5;n++)for(let s of[-6,6])for(let r of[1,-1]){let a=Jt(It[n]+s)+1.9;t[n].caja(.16,3,.16,r*12.4,1.5,a,5922662),e(this.cabezal(r*12.4,2.7,a,r>0?-Math.PI/2:Math.PI/2,"P"),n,"P","P");let o=new $t(new Fe(.16,.22,.12),new wn({color:13617072,emissive:0}));o.position.set(r*12.4,1.15,a+0),this.pivotes[n].add(o),this.botones.push({m:o,c:n})}t.forEach((n,s)=>this.pivotes[s].add(n.malla(new wn({vertexColors:!0,roughness:.6}))))}escalaBrillo(t){for(let e of this.heads)for(let n of e.g.userData.glows)n.scale.set(2.6*t,2.6*t,1)}actualizarSemaforos(t){let e=this.sim,n=Math.floor(t*2)%2===0;for(let s of this.heads){let r=e.ctrls[s.c],a=s.g.userData,o;if(s.tipo==="P"){let c=r.pedDisplay;o=c==="W"?"G":c==="F"?n?"R":"":"R",e.opts.peaton||(o="R")}else o=r.cabezal(s.cab[0],s.cab.length>1?+s.cab[1]:0);(a.tipo==="P"?["R","G"]:["R","Y","G"]).forEach((c,h)=>{let u=o===c;a.lamps[h].material.color.setHex(u?c==="R"?Kd:c==="Y"?Qd:tf:ef[c]),a.glows[h].visible=u})}for(let s of this.botones){let r=e.ctrls[s.c];s.m.material.emissive.setHex(r.pedCall&&e.opts.peaton?n?3842303:1067648:0)}}construirAmbulancias(){this.ambM=[];for(let t=0;t<4;t++){let e=new Ae,n=new Fn;n.caja(2.3,1.5,6.2,0,1.25,0,16185074),n.caja(2.32,.4,6.22,0,1,0,12988464),n.caja(2,.7,1.6,0,1.75,-2.3,1779507),n.caja(2,.2,6,0,2.1,0,15198176);for(let l of[-1.1,1.1])for(let c of[-1.9,1.9])n.caja(.25,.8,.8,l,.4,c,921102);e.add(n.malla(Io));let s=new $t(new Fe(.9,.22,.4),new xe({color:16719904}));s.position.set(-.55,2.3,-1.9);let r=new $t(new Fe(.9,.22,.4),new xe({color:2777343}));r.position.set(.55,2.3,-1.9);let a=Eh(16719904);a.position.copy(s.position),a.scale.set(7,7,1);let o=Eh(3830015);o.position.copy(r.position),o.scale.set(7,7,1),e.add(s,r,a,o),e.visible=!1,e.userData={rl:s,al:r,gl1:a,gl2:o},this.grupo.add(e),this.ambM.push(e)}}construirIngenieria(){let t=this.ing=new Ae;t.visible=!1,this.grupo.add(t),this.ingP=Po.map(d=>this.pivote(d,t)),this.lazos=[];let e=new yi(1,1);e.rotateX(-Math.PI/2);let n=new io(e),s=(d,f,m,x=3)=>{let g=new $t(e,new xe({color:4577023,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6})),[p,M]=this.sim.pose(d,(f+m)/2),[b,y,O]=fn(p,M,0);g.position.set(b,.2,y),g.rotation.y=O,d.tipo==="main"||d.tipo==="izq"?g.scale.set(x,1,m-f):g.scale.set(m-f,1,x),t.add(g),this.lazos.push({m:g,L:d,u0:f,u1:m,ocupado:!1});let R=new ja(n,new Ls({color:10217983}));R.position.copy(g.position),R.position.y=.22,R.rotation.y=O,R.scale.copy(g.scale),t.add(R)};for(let d of[0,1])for(let f of this.sim.main[d])for(let m of f.stops)s(f,m.u-6.5,m.u-1.5),s(f,m.u-58,m.u-55);for(let d of[0,1])for(let f of this.sim.izqLane[d])f&&s(f,f.stopU-6.5,f.stopU-1.5,2.4);for(let d of this.sim.lat)for(let f of d)s(f,f.stopU-6.5,f.stopU-1.5);this.camaras=[];let r=(d,f,m,x,g,p,M,b,y=4577023)=>{let O=Math.tan(b)*M,R=new Sr(O,M,18,1,!0);R.translate(0,-M/2,0);let P=new $t(R,new xe({color:y,transparent:!0,opacity:.2,side:We,depthWrite:!1}));P.position.set(f,m,x);let U=new I(g*M,-m,p*M*1).normalize();P.quaternion.setFromUnitVectors(new I(0,-1,0),U),this.ingP[d].add(P);let E=new $t(new Fe(.35,.3,.6),new wn({color:2371642,emissive:682634}));return E.position.set(f,m,x),E.lookAt(f+g,m-1,x+p),this.ingP[d].add(E),this.camaras.push({m:P,cam:E,base:.2}),P};for(let d=0;d<6;d++){let f=d===5?Rn:[It[d]];for(let m of f)r(d,11.4,6.8,Jt(m-Re)+1.6,0,1,42,.3),r(d,-11.4,6.8,Jt(m+Re)-1.6,0,-1,42,.3)}for(let d of Xe){let f=d.lado==="E"?1:-1,m=It[d.c]+d.sOff;r(d.c,f*14.5,5.2,Jt(m)+(f>0?-6.2:6.2),f,0,36,.28,16757575)}this.zonasPeat=[];for(let d=0;d<5;d++)for(let f of[1,-1]){let m=new $t(new br(5.5,28),new xe({color:6091418,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));m.rotation.x=-Math.PI/2,m.position.set(f*14.5,.27,Jt(It[d]-6)),this.ingP[d].add(m),this.zonasPeat.push({m,c:d})}this.gab=[];for(let d=0;d<6;d++){let f=Po[d],m=new Ae;m.position.set(18.5,0,Jt(f)+4);let x=new $t(new Fe(1.1,1.7,.7),new wn({color:4938087,roughness:.6}));x.position.y=.85,m.add(x);let g=new $t(new Ds(.14,10,8),new xe({color:2678890}));g.position.set(0,1.45,-.38),m.add(g);let p=new $t(new Gi(.04,.04,2.2,5),new xe({color:10135475}));p.position.set(.3,2.8,0),m.add(p),this.ingP[d].add(m),this.gab.push({g:m,led:g,pos:new I(...ji(18.5,3.9,Jt(f)+4)),base:new I(...ji(14.5,.4,Jt(f)+4)),ring:null})}let a=this.gab.map(d=>d.pos),o=new Me().setFromPoints(a),l=new yr(o,new lo({color:4577023,dashSize:4,gapSize:3,transparent:!0,opacity:.8}));l.computeLineDistances(),t.add(l),this.paq=[];for(let d=0;d<40;d++){let f=new $t(new Ds(1.1,10,8),new xe({color:4577023,transparent:!0,opacity:.95}));f.visible=!1,t.add(f),this.paq.push({m:f,vivo:!1})}this.anillos=[];for(let d=0;d<12;d++){let f=new $t(new ro(.9,1,40),new xe({color:16730685,transparent:!0,opacity:.8,side:We,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.visible=!1,t.add(f),this.anillos.push({m:f,vivo:!1})}let c=26,h=new Me,u=[];h.setAttribute("position",new _e(new Float32Array(c*2*3),3));for(let d=0;d<c-1;d++){let f=d*2;u.push(f,f+2,f+1,f+1,f+2,f+3)}h.setIndex(u),this.zonaAmb=new $t(h,new xe({color:16730685,transparent:!0,opacity:.14,depthWrite:!1,side:We,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),this.zonaAmb.frustumCulled=!1,this.zonaAmb.visible=!1,t.add(this.zonaAmb)}poseTray(){let t=this.sim.tray;if(!t||!t.lane)return null;let[e,n,s]=this.sim.pose(t.lane,t.u,t),[r,a,o]=yh(t.lane,e,n,t)||fn(e+(t.xoff||0),n,s);return{X:r,Z:a,rot:o}}actualizar(t,e,n){var f;let s=this.sim,r=this.tmp,a=0,o=0,l=0,c=s.ambs;for(let m of s.lanes)for(let x of m.cars){let[g,p,M]=s.pose(m,x.u,x),b=g+(x.xoff||0),y=p,O=0;if(m.tipo==="main"&&m.k===0)for(let S of c)S.dir===m.dir&&S.u<x.u+8&&x.u-S.u<90&&(O=1.35);x.sh=(x.sh||0)+(O-(x.sh||0))*Math.min(1,e*3),x.sh>.01&&(b+=(m.dir===0?1:-1)*x.sh);let R=yh(m,b,y,x),[P,U,E]=R||fn(b,y,M);r.position.set(P,.14,U),r.rotation.set(0,E,0),r.updateMatrix(),x.len>6?o<120&&(this.buses.setMatrixAt(o,r.matrix),this.lucesB.setMatrixAt(o,r.matrix),this.buses.setColorAt(o,this.cols[(x.col+3)%8]),o++):a<1e3&&(this.autos.setMatrixAt(a,r.matrix),this.luces.setMatrixAt(a,r.matrix),this.autos.setColorAt(a,this.cols[x.col]),a++,(x.acc<-1&&x.v>.3||x.v<.5&&x.v>=0)&&l<700&&(r.position.set(P,.14,U),r.rotation.set(0,E,0),r.translateY(.75),r.translateZ(2.3),r.updateMatrix(),this.freno.setMatrixAt(l++,r.matrix)))}for(let m of Zd()){if(a>=1e3)break;let[x,g,p,M]=$d(m,t);r.position.set(x,.14,g),r.rotation.set(0,p,0),r.scale.set(M,M,M),r.updateMatrix(),r.scale.set(1,1,1),this.autos.setMatrixAt(a,r.matrix),this.luces.setMatrixAt(a,r.matrix),this.autos.setColorAt(a,this.cols[m.col]),a++}this.autos.count=this.luces.count=a,this.buses.count=this.lucesB.count=o,this.freno.count=l;let h=this.poseTray();h&&s.tray.fin===void 0?(this.marca.position.set(h.X,0,h.Z),this.marca.rotation.y+=e*2,this.marca.visible=!0):this.marca.visible=!1;for(let m of[this.autos,this.luces,this.buses,this.lucesB,this.freno])m.instanceMatrix.needsUpdate=!0;this.autos.instanceColor&&(this.autos.instanceColor.needsUpdate=!0),this.buses.instanceColor&&(this.buses.instanceColor.needsUpdate=!0);let u=0;for(let m of s.peds){if(u>=160)break;let x=Jt((f=m.s)!=null?f:It[m.c]),[g,p,M]=fn(m.x,x,m.estado==="puente"?Math.PI:m.desde==="W"?-Math.PI/2:Math.PI/2);r.position.set(g,(m.y||0)+(m.estado==="cruza"||m.estado==="refugio"?.14:.26),p),r.rotation.set(0,M,0),r.updateMatrix(),this.peat.setMatrixAt(u,r.matrix),this.c3.setHex(m.estado==="cruza"&&!s.opts.peaton?16734780:[15262420,8038102,14058586,9420666,13213916][m.id%5]),this.peat.setColorAt(u,this.c3),u++}this.peat.count=u,this.peat.instanceMatrix.needsUpdate=!0,this.peat.instanceColor&&(this.peat.instanceColor.needsUpdate=!0),this.ambM.forEach((m,x)=>{let g=c[x];if(m.visible=!!g,!g)return;let p=s.main[g.dir][0],[M,b,y]=s.pose(p,g.u),[O,R,P]=fn(M+(g.dir===0?-1.4:1.4),b,y);m.position.set(O,.14,R),m.rotation.y=P;let U=Math.floor(t*5)%2===0;m.userData.rl.visible=U,m.userData.gl1.visible=U,m.userData.al.visible=!U,m.userData.gl2.visible=!U}),this.actualizarSemaforos(t);let d=this.escena.getObjectByName("puente");if(d){let m=s.opts.puente?1:0;this.k.puente+=(m-this.k.puente)*Math.min(1,e*1.6),d.visible=this.k.puente>.02,d.position.y=-(1-this.k.puente)*9,d.scale.y=.2+.8*this.k.puente}this.ing.visible=n,n&&this.actualizarIngenieria(t,e)}actualizarIngenieria(t,e){let n=this.sim;for(let r of this.lazos){let a=!1;for(let o of r.L.cars)if(o.u>r.u0&&o.u-o.len<r.u1){a=!0;break}a!==r.ocupado&&(r.ocupado=a,r.m.material.color.setHex(a?16767050:4577023),r.m.material.opacity=a?.9:.55)}for(let r of this.camaras)r.m.material.opacity=r.base+.03*Math.sin(t*4);this.gab.forEach((r,a)=>{let o=n.ctrls[a],l=o.preempt?16726574:o.estado==="MG"?2678890:o.estado[0]==="L"?16761375:16769898;r.led.material.color.setHex(l)});for(let r of this.zonasPeat)r.m.material.opacity=n.ctrls[r.c].pedCall?.42:.14;for(let r of n.msgs)if(r.de===r.a){let a=this.anillos.find(l=>!l.vivo);if(!a)continue;let o=this.gab[r.de].base;a.vivo=!0,a.t=0,a.m.visible=!0,a.m.position.set(o.x,.4,o.z),a.m.material.color.setHex(r.tipo==="preempt"?16730685:r.tipo==="ped"?6091418:11898111)}else{let a=this.paq.find(o=>!o.vivo);if(!a)continue;a.vivo=!0,a.t=0,a.de=r.de,a.a=r.a,a.m.visible=!0,a.m.material.color.setHex(r.tipo==="preempt"?16730685:r.tipo==="plan"?11898111:4577023),a.dur=1.1+Math.abs(r.de-r.a)*.18}n.msgs.length=0;for(let r of this.paq)if(r.vivo){r.t+=e;let a=Math.min(1,r.t/r.dur);r.m.position.lerpVectors(this.gab[r.de].pos,this.gab[r.a].pos,a),r.m.position.y+=Math.sin(a*Math.PI)*6,a>=1&&(r.vivo=!1,r.m.visible=!1)}for(let r of this.anillos)if(r.vivo){r.t+=e;let a=r.t/1.4;r.m.scale.setScalar(1+a*14),r.m.material.opacity=.9*(1-a),a>=1&&(r.vivo=!1,r.m.visible=!1)}let s=n.ambs[0];if(this.zonaAmb.visible=!!s&&n.opts.preempcion,s){let r=n.main[s.dir][0],a=-n.pose(r,s.u)[1],o=-n.pose(r,s.u+330)[1],[l,c]=s.dir===0?[3,10]:[-10,-3],h=this.zonaAmb.geometry.attributes.position,u=h.count/2;for(let d=0;d<u;d++){let f=a+(o-a)*d/(u-1),m=de(l,f),x=de(c,f);h.setXYZ(d*2,m[0],.3,m[1]),h.setXYZ(d*2+1,x[0],.3,x[1])}h.needsUpdate=!0}}};var bt=i=>document.getElementById(i),Si=(i,t=0)=>Number(i).toFixed(t).replace(".",","),Ti=matchMedia("(max-width: 760px)").matches,kr=bt("lienzo");{let i=document.createElement("canvas");if(!(i.getContext("webgl2")||i.getContext("webgl")))throw document.body.innerHTML='<div style="max-width:520px;margin:12vh auto;padding:0 20px;font:16px/1.5 system-ui,sans-serif;color:#e9eef5"><h1 style="font-size:22px">Este navegador no puede mostrar el 3D</h1><p>La maqueta necesita WebGL y aqu\xED no est\xE1 disponible. Prueba con otro navegador, o abre el estudio con los datos y los c\xE1lculos, que no lo necesita.</p><p><a style="color:#45d6ff" href="../estudio/">Abrir el estudio \u2192</a></p><img alt="La curva del primer cruce en la maqueta" style="width:100%;border-radius:10px;margin-top:10px" src="capturas/01-curva-y-escenografia.png"></div>',document.body.style.background="#0b1118",new Error("WebGL no disponible")}var ce=new Wa({canvas:kr,antialias:!0,powerPreference:"high-performance"});ce.setPixelRatio(Math.min(devicePixelRatio,Ti?1.5:2));ce.shadowMap.enabled=!Ti;ce.shadowMap.type=Qc;ce.toneMapping=eh;ce.toneMappingExposure=1.05;var ve=new $e(42,1,1.5,7e3),De=new Mo(ve,kr);De.enableDamping=!0;De.dampingFactor=.08;De.maxPolarAngle=Math.PI*.49;De.minDistance=8;De.maxDistance=2600;De.screenSpacePanning=!1;var Zs=qd();function lf(){let i=new qa,t=Yd(i,"tarde");return i.add(Zs.clone(!0)),{e:i,sol:t}}var Hx={coordinar:!1,deteccion:!1,preempcion:!1,peaton:!1,puente:!0,anticipado:!1},Vx={coordinar:!0,deteccion:!0,preempcion:!0,peaton:!0,puente:!0,anticipado:!0},Xs=lf(),qs=lf(),Ue=new Ur(Object.assign({escenario:"semana"},Hx)),te=new Ur(Object.assign({escenario:"semana"},Vx)),Bo=new Nr(Xs.e,Ue,Zs),zo=new Nr(qs.e,te,Zs),Ho=[Ue,te];Ue.avanzar(120);te.avanzar(120);var lt={vista:"pro",velocidad:1,ing:!1,etiquetas:!0,auto:!1,esc:"semana",cruceSel:2,pausa:!1,tour:null,seguir:null},Ch={general:{p:[-110,120,120],t:[0,0,-380],n:"Vista general",r:!0,v:{p:[-40,150,260],t:[0,0,-420]}},todo:{p:[-120,330,330],t:[0,0,-640],n:"Todo el tramo",r:!0,v:{p:[-30,420,560],t:[0,0,-700]}},enlace:{p:[90,95,-250],t:[0,0,-540],n:"Enlace entre controladores",v:{p:[28,105,-190],t:[0,0,-500]}},c1:{p:[95,34,150],t:[0,2,-10],n:"La curva del primer cruce"},c2:{p:[-95,42,-218],t:[0,3,-300],n:"Cruce 2 y puente"},c3:{p:[75,34,-330],t:[0,2,-440],n:"Centro: cruces 2 y 3",v:{p:[24,28,-250],t:[0,0,-420]}},antesdespues:{p:[75,34,-330],t:[0,2,-440],n:"Antes y despu\xE9s",v:{p:[16,17,-284],t:[2,0,-378]}},c6:{p:[120,55,-1130],t:[0,4,-1233],n:"Entronque QRO 200",v:{p:[58,62,-1075],t:[0,2,-1215]}},puente:{p:[-52,22,-205],t:[0,4,-255],n:"Puente peatonal",v:{p:[4,24,-160],t:[0,3,-282]}},poste:{p:[14,8.5,-420],t:[-4,1,-470],n:"C\xE1mara del poste"},flecha:{p:[7,5.2,-408],t:[1.75,5.2,-430],n:"Flecha de izquierda"},boton:{p:[27,5,-290],t:[12.4,1.6,-314],n:"Bot\xF3n peatonal"},refugio:{p:[-24,8,-296],t:[0,.6,-316],n:"Refugio del camell\xF3n",v:{p:[-18,13,-280],t:[0,0,-318]}},lazos:{p:[26,17,-392],t:[4,1,-432],n:"Lazos y c\xE1maras"},dosCruces:{p:[-85,40,-300],t:[0,2,-382],n:"Carranza y Ju\xE1rez"}},Ys=ji(0,0,0),Fo=ji(0,0,-1233),nf=Math.hypot(Fo[0]-Ys[0],Fo[2]-Ys[2]),Do=[(Fo[0]-Ys[0])/nf,(Fo[2]-Ys[2])/nf],Gx=i=>new I(Ys[0]+Do[0]*-i[2]+-Do[1]*i[0],i[1],Ys[2]+Do[1]*-i[2]+Do[0]*i[0]),ri=(i,t=!1)=>t?Gx(i):new I(...ji(i[0],i[1],i[2])),ln=null,ko=innerHeight;function Wx(){let i=innerWidth,t=innerHeight;return i<t&&lt.vista==="cmp"?i/(ko/2):i<t?i/ko:i/t}function zr(i,t=2.4){let e=typeof i=="string"?Ch[i]:i,n=Wx(),s=innerWidth<innerHeight&&e.v,r=s?Object.assign({},e,e.v):e,a=ri(r.t,e.r),o=ri(r.p,e.r),l=!s&&n<1.3?Math.min(2.4,1.3/n):1;l>1&&o.sub(a).multiplyScalar(l).add(a),ln={t:0,dur:t,p0:ve.position.clone(),t0:De.target.clone(),p1:o,t1:a},lt.seguir=null}function Xx(i){if(!ln)return;ln.t+=i;let t=Math.min(1,ln.t/ln.dur),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;ve.position.lerpVectors(ln.p0,ln.p1,e),De.target.lerpVectors(ln.t0,ln.t1,e),t>=1&&(ln=null)}kr.addEventListener("pointerdown",()=>{ln=null,lt.seguir&&(lt.seguir=null)});ve.position.copy(ri(Ch.todo.p,!0));De.target.copy(ri(Ch.todo.t,!0));De.update();setTimeout(()=>zr("todo",.01),0);function ai(i,t){for(let e of document.querySelectorAll(`[data-g="${i}"]`))e.classList.toggle("on",e.dataset.v===String(t))}function nn(i,t){bt(i).classList.toggle("on",!!t),bt(i).setAttribute("aria-pressed",t?"true":"false")}function Vo(i){lt.esc=i;for(let t of Ho)t.opts.escenario=i,t===te&&lt.auto||t.cambiarPlan(i);ai("esc",i),Ph()}function Ai(i,t){let e=t!=null?t:!te.opts[i];if(te.opts[i]=e,i==="coordinar"&&te.reaplicar(),nn("t-"+i,e),i==="puente"&&(bt("t-puente").textContent=e?"Puente peatonal: se queda":"Puente peatonal: se retira"),!te.opts.peaton&&i==="peaton")for(let n of te.ctrls)n.pedCall=!1,n.pedAct=!1}function Ws(i=lt.cruceSel-1){if(i===5){Br("El entronque con la QRO 200 no tiene cruce peatonal en el modelo.");return}let t=qx()==="ref"?Ue:te;t.opts.peaton||Br("Sin fase peatonal: el peat\xF3n espera un hueco entre los autos."),t.nuevoPeaton(i)}var qx=()=>lt.vista;function Br(i,t=3500){let e=bt("aviso");e.textContent=i,e.classList.add("v"),clearTimeout(Br.h),Br.h=setTimeout(()=>e.classList.remove("v"),t)}function Go(i){for(let e of Ho)e.lanzarAmbulancia(i);let t=lt.vista==="ref"?Ue:te;lt.seguir={dir:i,sim:t},ln=null,Br("Ambulancia en camino "+(i===0?"hacia el norte":"hacia el sur")+". Arrastra la vista para soltar la c\xE1mara.",5e3)}function Hr(i){lt.vista=i,ai("vista",i),document.body.classList.toggle("comparar",i==="cmp"),Uh(),Ph()}function Ph(){let i=ni[te.planKey];bt("plan-info").textContent=`Plan activo: ${i.nombre} \xB7 ciclo ${i.C} s`,bt("flujo-info").textContent=`Demanda simulada: ${Si(ni[lt.esc].qNB)} veh/h hacia el norte, ${Si(ni[lt.esc].qSB)} hacia el sur`}for(let i of document.querySelectorAll("[data-g]"))i.addEventListener("click",()=>{let t=i.dataset.g,e=i.dataset.v;t==="esc"&&Vo(e),t==="vista"&&Hr(e),t==="vel"&&(lt.velocidad=+e,ai("vel",e)),t==="cam"&&zr(e),t==="cruce"&&(lt.cruceSel=+e,ai("cruce",e))});bt("t-coordinar").onclick=()=>Ai("coordinar");bt("t-deteccion").onclick=()=>Ai("deteccion");bt("t-peaton").onclick=()=>Ai("peaton");bt("t-preempcion").onclick=()=>Ai("preempcion");bt("t-anticipado").onclick=()=>Ai("anticipado");bt("t-puente").onclick=()=>Ai("puente");bt("t-auto").onclick=()=>{lt.auto=!lt.auto,te.opts.auto=lt.auto,nn("t-auto",lt.auto),lt.auto||te.cambiarPlan(lt.esc)};bt("t-ing").onclick=()=>{lt.ing=!lt.ing,nn("t-ing",lt.ing),document.body.classList.toggle("ing",lt.ing)};bt("t-etq").onclick=()=>{lt.etiquetas=!lt.etiquetas,nn("t-etq",lt.etiquetas)};bt("t-sombras").onclick=()=>{ce.shadowMap.enabled=!ce.shadowMap.enabled,nn("t-sombras",ce.shadowMap.enabled);for(let i of[Xs.e,qs.e])i.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})};bt("b-amb-n").onclick=()=>Go(0);bt("b-amb-s").onclick=()=>Go(1);bt("b-boton").onclick=()=>Ws();bt("b-info").onclick=()=>bt("modal").classList.add("v");bt("modal-x").onclick=()=>bt("modal").classList.remove("v");bt("b-panel").onclick=()=>{lt.tour?Wo():document.body.classList.toggle("panel-cerrado")};bt("b-pausa").onclick=()=>{lt.pausa=!lt.pausa,bt("b-pausa").textContent=lt.pausa?"\u25B6":"\u275A\u275A"};nn("t-coordinar",!0);nn("t-deteccion",!0);nn("t-peaton",!0);nn("t-preempcion",!0);nn("t-anticipado",!0);nn("t-puente",!0);nn("t-etq",!0);nn("t-sombras",ce.shadowMap.enabled);bt("t-puente").textContent="Puente peatonal: se queda";ai("esc","semana");ai("vista","pro");ai("vel",1);ai("cruce",2);Ti&&document.body.classList.add("panel-cerrado");Ph();function Yx(i={}){(i.esc||"semana")!==lt.esc&&Vo(i.esc||"semana"),lt.ing=!!i.ing,Jx();let t=i.vista||"pro";lt.vista!==t&&Hr(t);let e=i.puente===void 0?!0:i.puente;te.opts.puente!==e&&Ai("puente",e)}var Zx=Jt(It[1]-6)+1.9,cf=[{t:"Bienvenido a Tequisquiapan",v:"todo",o:{},d:"Esta maqueta muestra una propuesta ciudadana para los 6 sem\xE1foros de la carretera de acceso norte (MEX-120). La curva, las calles y el paso superior vienen de OpenStreetMap. Las casas y los comercios se generan sobre esa trama: no son los reales. Dura unos 6 minutos; puedes saltarla cuando quieras."},{t:"El tramo: 6 sem\xE1foros en 1,2 km",v:"todo",o:{},d:"De sur a norte: Ni\xF1os H\xE9roes, V. Carranza, Ju\xE1rez Poniente, Lucio Blanco, \xC1. Obreg\xF3n y el entronque con la QRO 200. Carranza y Ju\xE1rez est\xE1n a solo 117 m: sus colas se tocan, por eso deben decidir juntos."},{t:"La curva del primer cruce",v:"c1",o:{},marca:{pos:[0,10,55],txt:"Curva de unos 60\xB0"},d:"Viniendo de San Juan del R\xEDo, la carretera gira antes del primer sem\xE1foro. Est\xE1 dibujada con la geometr\xEDa real del mapa. Este primer cruce es un entronque en T: Ni\xF1os H\xE9roes llega solo por el oriente y del otro lado sigue una plaza, no una calle. Seg\xFAn el mapa, aqu\xED solo hay bah\xEDa de izquierda hacia el sur, y los autos de Ni\xF1os H\xE9roes giran a la derecha, hacia el norte. En los cruces 3 y 4 hay en los dos sentidos y en los dem\xE1s, hacia el norte."},{t:"Cada cruce tiene flecha de izquierda",v:"flecha",o:{},marca:{pos:[1.75,7.4,-430],txt:"Flecha de izquierda"},d:"Por testimonio ciudadano (por confirmar con un cron\xF3metro), el orden hoy es: flecha de izquierda del norte y del sur a la vez, rojo corto, verde de frente en los dos sentidos, todo rojo y, al final, la calle lateral. Las bah\xEDas vienen del mapa."},{t:"Piden la flecha con un lazo",v:"flecha",o:{ing:!0},marca:{pos:[1.75,1.5,-426],txt:"Lazo de la bah\xEDa"},d:"Un lazo en el pavimento detecta que hay autos esperando para girar. Si la bah\xEDa est\xE1 vac\xEDa, el controlador se salta la flecha y devuelve el verde a la carretera. Y si solo un sentido pide la flecha, la recibe junto con su verde de paso: ese sentido no se detiene, la flecha se quita en unos segundos y el otro sentido arranca despu\xE9s."},{t:"Lazos y c\xE1maras",v:"lazos",o:{ing:!0},marca:{pos:[11,9,-431],txt:"C\xE1mara"},d:"Rect\xE1ngulos azules: lazos de presencia y de conteo. Conos: el campo de visi\xF3n de las c\xE1maras de los postes. Ven la fila, cuentan autos y avisan cu\xE1ndo la calle lateral queda vac\xEDa. Es una ilustraci\xF3n del equipo propuesto, no un resultado del c\xE1lculo."},{t:"Los sem\xE1foros se hablan",v:"enlace",o:{ing:!0},marca:{pos:[18.5,6,-It[2]+4],txt:"Reloj maestro (cruce 3)"},d:"Cada gabinete est\xE1 enlazado por radio o fibra. El cruce 3 hace de reloj maestro y manda la hora a los dem\xE1s en cada ciclo (esferas azules). As\xED comparten ciclo y desfases. Cuando uno decide algo importante, como una ambulancia, avisa a los dem\xE1s."},{t:"La onda verde",v:"c3",o:{},d:"Los desfases del estudio hacen que un pelot\xF3n que sale con verde encuentre verde en el siguiente cruce. En el diagrama espacio-tiempo, las franjas verdes se desplazan de un cruce al siguiente y las l\xEDneas de los autos las siguen con menos paradas: en el mejor caso, cerca de 1 de cada 8 pasa sin detenerse. El \xE1mbar es la flecha de izquierda.",diag:!0},{t:"Cada cruce decide solo",v:"c3",o:{ing:!0},d:"El controlador sigue el plan del estudio, pero si no hay nadie en la calle lateral salta esa fase y regresa el verde a la carretera. Si la fila lateral se vac\xEDa antes, la termina antes. As\xED nadie espera verde sin autos."},{t:"El puente de hoy",v:"puente",o:{},marca:{pos:[0,10,Jt(ke)],txt:"Puente peatonal (ubicaci\xF3n aproximada)"},d:"Este puente queda del lado de San Juan del R\xEDo, antes de V. Carranza, y obliga a subir y bajar rampas. Con rampas accesibles, el estudio estima un recorrido de 234 a 379 m: de 4,8 a 7,1 veces el tiempo de cruzar a nivel (con una espera escalonada ideal, que es un supuesto). Seg\xFAn el autor, la parada del cami\xF3n est\xE1 del lado este, y muchos estudiantes cruzan por abajo, entre los autos, y se exponen (testimonio, sin medir). La ubicaci\xF3n es aproximada: falta una foto o medidas."},{t:"Sin puente, con fase peatonal",v:"puente",o:{puente:!1},d:"Se retira el puente y se sustituye por una fase peatonal a nivel, con bot\xF3n y refugio (los dos pasos siguientes). As\xED el cruce vuelve a ser corto y directo. Retirarlo depende de la SICT (la carretera es federal) y de un conteo previo de qui\xE9n lo usa realmente."},{t:"El bot\xF3n peatonal",v:"boton",o:{puente:!1},marca:{pos:[12.4,2.2,Zx],txt:"Bot\xF3n peatonal"},f(){Ws(1),setTimeout(()=>Ws(1),5e3)},d:"Un peat\xF3n pulsa el bot\xF3n: la luz azul indica que la llamada qued\xF3 registrada. El controlador la atiende en el siguiente cruce de fases, sin cortar el verde de golpe: avance peatonal, luego intermitente y despu\xE9s alto."},{t:"Cruzar en dos etapas",v:"refugio",o:{puente:!1},marca:{pos:[0,2.6,-316],txt:"Refugio del camell\xF3n"},f(){Ws(1),setTimeout(()=>Ws(1),4e3)},d:"El camell\xF3n sirve de refugio: el peat\xF3n cruza media calle, espera ah\xED protegido y termina en la siguiente ventana. Esto evita exponerse entre autos y mantiene corto el avance peatonal. El desfase entre las dos mitades a\xFAn hay que dise\xF1arlo con el controlador."},{t:"Ambulancia: el aviso",v:"general",o:{ing:!0,puente:!1},dur:15,f(){Go(0)},d:"La ambulancia sale con su equipo de aviso. Cada controlador recibe la se\xF1al y se prepara. La c\xE1mara la sigue: arrastra la vista cuando quieras soltarla. Las esferas rojas son el aviso viajando entre cruces."},{t:"Ambulancia: abren el paso",v:null,o:{ing:!0,puente:!1},dur:14,d:"Antes de que llegue, cada controlador termina su fase, da amarillo y todo rojo, y abre el verde de la carretera. Los autos del carril interior se orillan. Pasada la ambulancia, la coordinaci\xF3n se recupera en el siguiente ciclo."},{t:"El entronque con la QRO 200",v:"c6",o:{puente:!1},marca:{pos:"paso",txt:"Paso superior (QRO 200)"},d:"Aqu\xED el paso superior de la QRO 200 cruza por encima de la carretera, con la traza real del mapa. Abajo, el entronque tiene dos cruces a nivel a 23 m uno del otro y, seg\xFAn el mapa, bah\xEDa de izquierda hacia el norte. Es el cruce m\xE1s cargado y el que fija el ciclo del corredor. Un testimonio habla de flechas tambi\xE9n en los conectores; la maqueta no las dibuja."},{t:"Antes y despu\xE9s",v:"antesdespues",o:{vista:"cmp",puente:!1},d:"Misma demanda y mismos autos en ambos lados. Referencia (arriba o izquierda): sem\xE1foros sin coordinar, sin detecci\xF3n ni prioridad; no es el estado actual, que no se ha medido. Propuesta (abajo o derecha): onda verde, lazos y prioridad."},{t:"Fin de semana",v:"general",o:{esc:"finde",puente:!1},d:"Con flecha de izquierda, el fin de semana queda al l\xEDmite. Sin fase peatonal cabe con un ciclo largo, de 115 s (saturaci\xF3n 0,94). Con fase peatonal en dos etapas y un tope de 60 s de espera (un supuesto), se satura: 1,11, y la fila crece. Con un tope de 90 s cabe con el mismo ciclo (0,94). Cu\xE1nta espera se tolera al peat\xF3n decide el resultado."},{t:"D\xEDa de feria o puente",v:"todo",o:{esc:"feria",puente:!1},d:"Con la demanda de una feria o un puente largo la saturaci\xF3n sube a 1,6. Ah\xED los sem\xE1foros no bastan: hace falta gesti\xF3n de tr\xE1nsito, que este estudio no analiza."},{t:"Ahora te toca a ti",v:"general",o:{puente:!1},final:!0,d:"Recorre la carretera en \xABTu trayecto\xBB: un mismo auto con y sin la propuesta. O prueba el bot\xF3n peatonal, manda una ambulancia, cambia la demanda o compara antes y despu\xE9s. Todo vive en el panel. Los n\xFAmeros del estudio y los supuestos est\xE1n en el estudio completo.",dm:"Recorre la carretera en \xABTrayecto\xBB: un mismo auto con y sin la propuesta, en entre semana, fin de semana o feria. Los n\xFAmeros del estudio y sus supuestos est\xE1n en \xABEstudio\xBB."}],$x=["El puente de hoy","Sin puente, con fase peatonal","El bot\xF3n peatonal","Cruzar en dos etapas","El entronque con la QRO 200","Antes y despu\xE9s"];for(let i of cf)["La curva del primer cruce","Piden la flecha con un lazo"].includes(i.t)&&(i.sinDespl=!0);var wi=cf.filter(i=>!(Ti&&$x.includes(i.t)));function Jx(){nn("t-ing",lt.ing),document.body.classList.toggle("ing",lt.ing)}var jx=i=>i.dur||Math.max(10,Math.min(22,i.d.length/16+3));function Ei(i){if(i<0||i>=wi.length)return $s();let t=wi[i];if(lt.tour={n:i,t:0,dur:jx(t),pausa:lt.tour?lt.tour.pausa:!1},document.body.classList.add("en-tour"),bt("tour").classList.add("v"),bt("tour-t").textContent=`${i+1}/${wi.length} \xB7 ${t.t}`,bt("tour-d").textContent=Ti&&t.dm||t.d,bt("tour-sig").textContent=t.final?"Explorar":"Siguiente \u2192",bt("tour-pausa").textContent=lt.tour.pausa?"\u25B6":"\u275A\u275A",document.body.classList.toggle("final",!!t.final),document.body.classList.toggle("diag",!!t.diag),lt.seguir=null,Yx(t.o),t.v?zr(t.v,2.8):lt.seguir,t.f&&t.f(),!t.v){let e=lt.vista==="ref"?Ue:te;e.ambs.length&&(lt.seguir={dir:e.ambs[0].dir,sim:e})}}function $s(){lt.tour=null,bt("tour").classList.remove("v"),document.body.classList.remove("en-tour","final","diag"),Ti&&document.body.classList.add("panel-cerrado")}function Wo(){$s(),document.body.classList.remove("panel-cerrado")}bt("b-tour").onclick=()=>Ei(0);bt("tour-sig").onclick=()=>{lt.tour.n>=wi.length-1?Wo():Ei(lt.tour.n+1)};bt("tour-ant").onclick=()=>Ei(Math.max(0,lt.tour.n-1));bt("tour-x").onclick=$s;bt("tour-libre").onclick=Wo;bt("tour-pausa").onclick=()=>{lt.tour.pausa=!lt.tour.pausa,bt("tour-pausa").textContent=lt.tour.pausa?"\u25B6":"\u275A\u275A"};document.addEventListener("keydown",i=>{i.key==="ArrowRight"&&lt.tour&&Ei(lt.tour.n+1),i.key==="ArrowLeft"&&lt.tour&&Ei(Math.max(0,lt.tour.n-1)),i.key==="Escape"&&($s(),Nt.on&&Dh(),bt("modal").classList.remove("v")),i.key===" "&&(i.preventDefault(),bt("b-pausa").click())});var No=[];function Vr(i,t,e=""){let n=document.createElement("div");return n.className="etq "+e,n.textContent=i,bt("etqs").appendChild(n),No.push({d:n,pos:ri(t),solo:e}),No[No.length-1]}bh.forEach((i,t)=>Vr(`${t+1} \xB7 ${i}`,[0,15,Jt(It[t])],"cruce"));Vr("Puente peatonal actual (ubicaci\xF3n aproximada)",[0,10,Jt(ke)],"puente");Vr("Controlador maestro",[18.5,6,Jt(It[2])+4],"ing");Vr("Lazos y c\xE1maras",[11,9,Jt(It[2]-9)],"ing");wi.forEach((i,t)=>{if(!i.marca)return;let e=i.marca.pos,n=Vr(i.marca.txt,e==="paso"?[0,0,0]:e,"co");if(n.paso=t,e==="paso"){let s=Zs.userData.paso;s&&n.pos.set(s.c[0],15,s.c[1])}});function Kx(i){let t=kr.clientWidth,e=kr.clientHeight,n=lt.vista==="cmp";for(let s of No){let r=s.solo==="co"?lt.tour&&lt.tour.n===s.paso:lt.etiquetas&&!(lt.tour&&(Ti||s.solo!=="cruce"))&&(s.solo!=="ing"||lt.ing)&&(s.solo!=="puente"||Ue.opts.puente&&lt.vista!=="pro"||te.opts.puente||lt.vista==="ref");if(Hs.copy(s.pos).project(ve),s.solo!=="co"&&ve.position.distanceTo(s.pos)>650&&lt.vista!=="ref"){s.d.style.display="none";continue}let a=r&&Hs.z<1&&Hs.z>-1;if(s.d.style.display=a?"":"none",!a)continue;let o=n?t/2:t,l=(Hs.x*.5+.5)*o,c=(-Hs.y*.5+.5)*e;s.d.style.transform=`translate(${l}px, ${c}px) translate(-50%, -100%)`,s.d.style.opacity=Math.max(.15,1-Math.max(0,Hs.z-.985)*60)}}var Hs=new I,Vs=bt("diag"),qt=Vs.getContext("2d");function hf(i){let t=Math.min(devicePixelRatio,2),e=Vs.clientWidth,n=Vs.clientHeight;Vs.width!==Math.round(e*t)&&(Vs.width=Math.round(e*t),Vs.height=Math.round(n*t)),qt.setTransform(t,0,0,t,0,0),qt.clearRect(0,0,e,n);let s=160,r=i.t+8,a=r-s,o=28,l=6,c=20,h=14,u=f=>o+(f-a)/s*(e-o-l),d=f=>n-h-(f+20)/1273*(n-c-h);qt.fillStyle="rgba(10,16,24,.0)",qt.fillRect(0,0,e,n),i.ctrls.forEach((f,m)=>{let x=d(m===5?1233:It[m]),g=f.hist.slice();g.push([i.t+1,f.estado==="MG"?1:0]);for(let p=0;p<g.length-1;p++){let M=Math.max(g[p][0],a),b=Math.min(g[p+1][0],r);b<=M||(qt.fillStyle=g[p][1]===2?"rgba(255,159,67,.9)":g[p][1]?"rgba(40,224,106,.85)":"rgba(220,60,50,.55)",qt.fillRect(u(M),x-2.5,Math.max(1,u(b)-u(M)),5))}qt.fillStyle="#c8d3e0",qt.font="10px 'IBM Plex Mono', monospace",qt.textAlign="right",qt.fillText(String(m+1),o-6,x+3.5)}),qt.lineWidth=1;for(let f of i.trazas)f.pts.length<2||(qt.strokeStyle=f.dir===0?"rgba(255,255,255,.7)":"rgba(130,190,255,.7)",qt.beginPath(),f.pts.forEach((m,x)=>{let g=u(m[0]),p=d(m[1]);x?qt.lineTo(g,p):qt.moveTo(g,p)}),qt.stroke());for(let f of i.ambs)f.tr&&f.tr.length>1&&(qt.strokeStyle="#ff3a2e",qt.lineWidth=2.4,qt.beginPath(),f.tr.forEach((m,x)=>{let g=u(m[0]),p=d(m[1]);x?qt.lineTo(g,p):qt.moveTo(g,p)}),qt.stroke());if(i.ultimaAmb&&i.t-i.ultimaAmb.t<100){let f=i.ultimaAmb;qt.strokeStyle="rgba(255,58,46,.8)",qt.lineWidth=2.4,qt.beginPath(),f.tr.forEach((m,x)=>{let g=u(m[0]),p=d(m[1]);x?qt.lineTo(g,p):qt.moveTo(g,p)}),qt.stroke()}qt.fillStyle="#9fb0c3",qt.font="10px 'IBM Plex Mono', monospace",qt.textAlign="left",qt.fillText("\u2212160 s",o,n-3),qt.textAlign="right",qt.fillText("ahora",e-l,n-3),qt.strokeStyle="rgba(255,255,255,.35)",qt.beginPath(),qt.moveTo(u(i.t),c),qt.lineTo(u(i.t),n-h),qt.stroke()}var Gs=bt("anillo"),Be=Gs.getContext("2d");function uf(i){let t=lt.cruceSel-1,e=i.ctrls[t],n=e.plan,s=e.C,r=Math.min(devicePixelRatio,2),a=Gs.clientWidth,o=Gs.clientHeight;Gs.width!==Math.round(a*r)&&(Gs.width=Math.round(a*r),Gs.height=Math.round(o*r)),Be.setTransform(r,0,0,r,0,0),Be.clearRect(0,0,a,o);let l=e.nLat,c=n.Gl/l,h=[["Verde carretera",n.Gm,"#28e06a"],["Amarillo",n.y1,"#ffc21f"],["Todo rojo",n.ar1,"#d03a30"]];for(let M=0;M<l;M++)h.push([l>1?`Lateral ${M+1}`:"Verde lateral",c,"#5aa7ff"],["Amar.",n.y2,"#ffc21f"],["Todo rojo",n.ar2,"#d03a30"]);e.tieneBahia&&n.Gi>0&&h.push(["Flecha izq.",n.Gi,"#ff9f43"],["Amar.",n.y1,"#ffc21f"],["Todo rojo",n.ar1,"#d03a30"]);let u=8,d=a-16,f=26,m=0;h.forEach(([M,b,y])=>{Be.fillStyle=y,Be.globalAlpha=.9,Be.fillRect(u+m/s*d,f,Math.max(1,b/s*d-1),22),Be.globalAlpha=1,m+=b});let x=((i.t-e.off)%s+s)%s;Be.fillStyle="#fff",Be.fillRect(u+x/s*d-1,f-8,2.5,38),Be.fillStyle="#9fb0c3",Be.font="10px 'IBM Plex Mono', monospace",Be.textAlign="left",Be.fillText("0 s",u,14),Be.textAlign="right",Be.fillText(`ciclo ${s} s`,u+d,14),t!==5&&(Be.textAlign="left",Be.fillStyle="#9fb0c3",Be.fillText("Peat\xF3n: avance 7 s + intermitente (en el verde lateral)",u,70));let g={MG:"verde carretera",MY:"amarillo carretera",MR:"todo rojo",LG:"verde lateral",LY:"amarillo lateral",LR:"todo rojo",AG:"flecha de izquierda",AY:"amarillo de la flecha",AR:"todo rojo"},p={DW:"ALTO",W:"AVANCE",F:"INTERMITENTE"}[e.pedDisplay];bt("ctl-estado").innerHTML=`<b>${bh[t]}</b><br>Estado: ${g[e.estado]} (${Si(e.tIn,1)} s)<br>`+(t===5?"Sin cruce peatonal en el entronque":`Peat\xF3n: ${i.opts.peaton?p:"sin fase"}${e.pedCall?" \xB7 llamada registrada":""}`)+`<br>Laterales saltados: ${e.salto}${e.preempt?'<br><span class="rojo">PREEMPCI\xD3N ACTIVA</span>':""}`}function df(){let i=Ue.stats(),t=te.stats(),e=(r,a,o,l=1,c=!0,h="",u=!1)=>{let d=a!=null&&o!=null&&a>0?(o-a)/a*100:null,f=d==null||u?"":(c?d<-2:d>2)?"bien":(c?d>2:d<-2)?"mal":"";return`<tr><td>${r}</td><td class="num">${a==null?"\u2013":Si(a,l)+h}</td><td class="num">${o==null?"\u2013":Si(o,l)+h}</td><td class="num ${f}">${d==null?"":(d>0?"+":"")+Si(d,0)+" %"}</td></tr>`},n=r=>r.amb.length?r.amb[r.amb.length-1].t:null;bt("met").innerHTML="<tr><th></th><th class='num'>Ref.</th><th class='num'>Prop.</th><th class='num'>\u0394</th></tr>"+e("Demora por veh\xEDculo",i.demora,t.demora,0,!0," s")+e("Paradas por veh\xEDculo",i.paradas,t.paradas,1)+e("Pasan sin parar",i.sinParar*100,t.sinParar*100,0,!1," %")+e("\xDAltima ambulancia",n(i),n(t),0,!0," s")+e("Peatones que cruzan entre autos",i.expuestos,t.expuestos,0)+e("Peatones que suben al puente",i.puente,t.puente,0,!1,"",!0)+e("Peat\xF3n por el puente: tiempo total",i.tPuente,t.tPuente,0,!1," s",!0)+e("Peat\xF3n a nivel: espera + cruce",i.tNivel,t.tNivel,0,!1," s",!0);let s=te.colas();bt("colas").textContent="Colas (m, sentido norte): "+s.map((r,a)=>`${a+1}: ${Si(r[0],0)}`).join(" \xB7 "),bt("bit").innerHTML=te.bitacora.slice(0,6).map(r=>{let a=r.tipo==="sync"?"reloj":r.tipo==="preempt"?"prioridad":r.tipo==="ped"?"bot\xF3n":"plan";return`<li class="${r.tipo}"><span>${Si(r.t,0)} s</span> <b>${a}</b> ${r.tipo==="ped"?"cruce "+(r.de+1)+": ":r.tipo==="preempt"&&r.de!==r.a?"cruce "+(r.de+1)+" \u2192 "+(r.a+1)+": ":r.tipo==="preempt"?"cruce "+(r.de+1)+": ":""}${r.texto}</li>`}).join(""),bt("reloj").textContent=`${Math.floor(te.t/60)}:${String(Math.floor(te.t%60)).padStart(2,"0")}`}var Nt={on:!1,fase:"elige",d:0,vel:2,velAntes:1,hist:[],t:0,ref:{pos:new I,tgt:new I,ini:!1},pro:{pos:new I,tgt:new I,ini:!1}},Oo=i=>(i=Math.max(0,Math.round(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),Rh=i=>i+(i===1?" parada":" paradas");function Ih(i,t,e){bt("tray-t").textContent=i,bt("tray-d").textContent=t,bt("tray-f").innerHTML=e.map(n=>n.br?'<span class="br"></span>':`<button class="btn ${n.p?"princ ":""}sel" data-tr="${n.a}">${n.t}</button>`).join(""),bt("tray").classList.add("v")}function Lh(){lt.tour&&$s(),Nt.on||(Nt.velAntes=lt.velocidad),Nt.on=!0,Nt.fase="elige",document.body.classList.add("trayecto"),document.body.classList.remove("tr-activo"),pf()}var ff={semana:"Entre semana",finde:"Fin de semana",feria:"Feria o puente"};function pf(){let i=innerWidth<innerHeight;Ih("Tu trayecto",i?"El mismo auto cruza los 6 sem\xE1foros sin coordinar (arriba) y con la propuesta (abajo). Elige cu\xE1ndo y desde d\xF3nde sales.":"Un auto cruza los 6 sem\xE1foros y lo ves a la vez con sem\xE1foros sin coordinar (izquierda) y con la propuesta (derecha): mismo auto, misma llegada. Elige cu\xE1ndo y desde d\xF3nde sales.",[...Object.entries(ff).map(([t,e])=>({a:"e:"+t,t:e,p:lt.esc===t})),{br:1},{a:"n",t:"\u{1F697} San Juan del R\xEDo \u2192 Tequisquiapan"},{a:"s",t:"\u{1F697} Tequisquiapan \u2192 San Juan del R\xEDo"},{br:1},{a:"x",t:"Salir"}])}function Fr(i){Nt.d=i,Nt.fase="corre",Nt.t=0;for(let t of Ho)t.seguirViaje(i,2);Hr("cmp"),De.enabled=!1,ln=null,lt.seguir=null,lt.pausa=!1,lt.velocidad=Nt.vel,Nt.ref.ini=Nt.pro.ini=!1,document.body.classList.add("tr-activo");for(let t of[Bo,zo])t.escalaBrillo(.5);mf(!0),Ih("En camino",innerWidth<innerHeight?"El cono amarillo es tu auto, el mismo en los dos lados.":"El cono amarillo marca tu auto. Es el mismo en los dos lados: sale al mismo tiempo y va a la misma velocidad libre.",[{a:"vel",t:"Velocidad \xD7"+Nt.vel},{a:"x",t:"Salir"}])}function mf(i){let t=Zs.userData.matPuente;t&&(t.transparent=i,t.opacity=i?.22:1,t.depthWrite=!i,t.needsUpdate=!0)}function Dh(){Nt.on=!1,Nt.fase="elige",document.body.classList.remove("trayecto","tr-activo"),bt("tray").classList.remove("v");for(let i of[Bo,zo])i.escalaBrillo(1);mf(!1),De.enabled=!0,lt.velocidad=Nt.velAntes,ai("vel",lt.velocidad);for(let i of Ho)i.tray=null,i.trayObj=null;Hr("pro"),zr("general",1.5),Ti&&document.body.classList.add("panel-cerrado")}function Qx(){let i=Ue.tray,t=te.tray,e=Ue.main[Nt.d][0].len/i.v0,n=i.fin-i.t0,s=t.fin-t.t0,r=n-s;Nt.hist.push(r);let a=Nt.hist.reduce((l,c)=>l+c,0)/Nt.hist.length,o=`${ff[lt.esc]}. Sin ning\xFAn sem\xE1foro: ${Oo(e)}. Referencia: ${Oo(n)} (${Rh(i.paradas)}). Propuesta: ${Oo(s)} (${Rh(t.paradas)}). `+(r>=1?`Con la propuesta llegas ${Math.round(r)} s antes. `:r<=-1?`Esta vez la propuesta tard\xF3 ${Math.round(-r)} s m\xE1s. `:"Esta vez llegan casi juntos. ")+"Un solo auto no es un promedio: cambia con cada llegada."+(Nt.hist.length>1?` Promedio de tus ${Nt.hist.length} trayectos: ${a>=0?"la propuesta llega":"la propuesta tarda"} ${Math.abs(Math.round(a))} s ${a>=0?"antes":"m\xE1s"}.`:"")+(lt.esc==="feria"?" En feria el corredor ya est\xE1 saturado con o sin propuesta: ah\xED los sem\xE1foros solos no bastan.":"")+" La referencia son sem\xE1foros sin coordinar ni detectar, con desfases sorteados (el sorteo m\xE1s cercano al promedio de 24): no es el estado actual de Tequisquiapan.";Ih("Llegaste",o,[{a:"otro",t:"Otro trayecto",p:1},{a:"cambia",t:"Cambiar de sentido"},{a:"x",t:"Salir"}])}bt("tray-f").onclick=i=>{let t=i.target.closest("[data-tr]");if(!t)return;let e=t.dataset.tr;e.startsWith("e:")?(Vo(e.slice(2)),pf()):e==="n"?Fr(0):e==="s"?Fr(1):e==="otro"?Fr(Nt.d):e==="cambia"?Fr(1-Nt.d):e==="vel"?(Nt.vel=Nt.vel===1?2:Nt.vel===2?4:Nt.vel===4?8:1,lt.velocidad=Nt.vel,t.textContent="Velocidad \xD7"+Nt.vel):e==="x"&&Dh()};bt("b-tray").onclick=Lh;bt("tour-tray").onclick=Lh;function sf(i,t){let e=i.tray;if(!e||!e.lane){t.textContent="Esperando que salga\u2026";return}let n=e.fin!==void 0,s=(n?e.fin:i.t)-e.t0;t.innerHTML=`${n?"\u2714":"\u23F1"} ${Oo(s)} \xB7 ${Rh(e.paradas)}${n?"":` <small>${Math.min(99,Math.round(100*e.u/e.lane.len))} %</small>`}`}function rf(i,t,e){let n=t.poseTray(),s=t.sim.tray;if(!n){if(!i.ini){let h=Nt.d===0?[6,11,-tn+36]:[-6,11,-en-36],u=Nt.d===0?[0,1.5,-tn-24]:[0,1.5,-en+24];i.pos.copy(ri(h)),i.tgt.copy(ri(u)),i.ini=!0}return}if(s.fin!==void 0&&i.ini)return;let r=-Math.sin(n.rot),a=-Math.cos(n.rot),o=innerWidth<innerHeight?[23,12.5,15]:[19,9,17],l=new I(n.X-r*o[0],o[1],n.Z-a*o[0]),c=new I(n.X+r*o[2],.6,n.Z+a*o[2]);!i.ini||i.pos.distanceTo(l)>120?(i.pos.copy(l),i.tgt.copy(c),i.ini=!0):(i.pos.lerp(l,1-Math.exp(-e*4)),i.tgt.lerp(c,1-Math.exp(-e*7)))}function tv(i){!Nt.on||Nt.fase==="elige"||(rf(Nt.ref,Bo,i),rf(Nt.pro,zo,i),De.target.copy(Nt.pro.tgt),Nt.t+=i,Nt.t>.2&&(Nt.t=0,sf(Ue,bt("tr-a")),sf(te,bt("tr-b")),Nt.fase==="corre"&&Ue.tray&&te.tray&&Ue.tray.fin!==void 0&&te.tray.fin!==void 0&&(Nt.fase="listo",Qx())))}function Uh(){let i=innerWidth,t=innerHeight;ce.setSize(i,t,!1),document.body.classList.toggle("vert",i<t)}addEventListener("resize",Uh);Uh();var af=performance.now(),Or=0,Th=0,Ah=0,of=new I;function gf(i){if(!lt.pausa){Or+=i*lt.velocidad;let t=0;for(;Or>=.1&&t<40;)Ue.paso(.1),te.paso(.1),Or-=.1,t++;Or>1&&(Or=0)}if(Xx(i),tv(i),lt.seguir){let t=lt.seguir.sim,e=t.ambs[0];if(!e)lt.seguir=null;else{let[n,s]=t.pose(t.main[e.dir][0],e.u),r=e.dir===0?1:-1;of.copy(ri([n-18,15,s+r*34])),ve.position.lerp(of,.08),De.target.lerp(ri([n,1.5,s-r*18]),.12)}}De.update();for(let t of[Xs,qs])t.sol.position.set(De.target.x-260,210,De.target.z-380+380*0),t.sol.target.position.copy(De.target),t.sol.target.updateMatrixWorld();if(lt.tour){let t=lt.tour,e=wi[t.n].final;!t.pausa&&!lt.pausa&&!e&&(t.t+=i),bt("tour-barra").style.width=(e?100:Math.min(100,t.t/t.dur*100))+"%",t.t>t.dur&&!e&&Ei(t.n+1)}}var Uo=i=>{Nt.on&&Nt.fase!=="elige"&&i.ini&&(ve.position.copy(i.pos),ve.lookAt(i.tgt))};function _f(i){requestAnimationFrame(_f);let t=Math.min(.1,(i-af)/1e3);af=i,gf(t),Bo.actualizar(Ue.t,t,!1),zo.actualizar(te.t,t,lt.ing||Nt.on);let e=ce.domElement.width,n=ce.domElement.height,s=e<n,r=n/innerHeight,a=n,o=lt.tour?bt("tour"):Nt.on?bt("tray"):null;if(s&&o&&(a=Math.max(n*.3,Math.min(n,o.getBoundingClientRect().top*r-8*r))),ko=a/r,document.body.style.setProperty("--vis",ko+"px"),lt.vista==="cmp"){if(ce.setScissorTest(!0),ve.clearViewOffset(),e<n){let l=a/2;ve.aspect=e/l,ve.updateProjectionMatrix(),ce.setViewport(0,n-l,e,l),ce.setScissor(0,n-l,e,l),Uo(Nt.ref),ce.render(Xs.e,ve),ce.setViewport(0,n-2*l,e,l),ce.setScissor(0,n-2*l,e,l),Uo(Nt.pro),ce.render(qs.e,ve)}else ce.setViewport(0,0,e/2,n),ce.setScissor(0,0,e/2,n),ve.aspect=e/2/n,ve.updateProjectionMatrix(),Uo(Nt.ref),ce.render(Xs.e,ve),ce.setViewport(e/2,0,e/2,n),ce.setScissor(e/2,0,e/2,n),Uo(Nt.pro),ce.render(qs.e,ve);ce.setScissorTest(!1)}else ce.setViewport(0,0,e,n),ve.aspect=e/n,s&&a<n-2&&!(lt.tour&&wi[lt.tour.n].sinDespl)?ve.setViewOffset(e,n,0,(n-a)/2,e,n):ve.clearViewOffset(),ve.updateProjectionMatrix(),ce.render(lt.vista==="ref"?Xs.e:qs.e,ve);Kx(),Th+=t,Ah+=t,Th>.5&&(Th=0,df(),uf(lt.vista==="ref"?Ue:te)),Ah>.1&&(Ah=0,hf(lt.vista==="ref"?Ue:te))}requestAnimationFrame(_f);/[?&]libre/.test(location.search)||setTimeout(()=>Ei(0),900);function ev(i,t=.1){for(let e=0;e<i;e+=t)gf(t)}window.__demo={TR:Nt,trayectoAbrir:Lh,trayectoIniciar:Fr,trayectoSalir:Dh,correr:ev,stats:Zs.userData.stats,PASOS:wi,tourLibre:Wo,tourSalir:$s,simRef:Ue,simPro:te,est:lt,irA:zr,ponerVista:Hr,ambulancia:Go,tourIr:Ei,fijarEscenario:Vo,conmutar:Ai,cam:ve,ctl:De,pulsarBoton:Ws,refrescar(){df();let i=lt.vista==="ref"?Ue:te;uf(i),hf(i)}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
