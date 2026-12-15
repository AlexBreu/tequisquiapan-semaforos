(()=>{var zl="170",Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qd=0,Ah=1,tf=2;var Hu=1,Hl=2,zn=3,pi=0,Ye=1,He=2,di=0,_s=1,wa=2,Rh=3,Ch=4,ef=5,Ii=100,nf=101,sf=102,rf=103,af=104,of=200,cf=201,lf=202,hf=203,mc=204,gc=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,_f=212,xf=213,yf=214,_c=0,xc=1,yc=2,bs=3,vc=4,Mc=5,bc=6,Sc=7,Vl=0,vf=1,Mf=2,fi=0,bf=1,Sf=2,wf=3,Gl=4,Ef=5,Tf=6,Af=7;var Vu=300,Ss=301,ws=302,wc=303,Ec=304,co=306,Tc=1e3,Di=1001,Ac=1002,sn=1003,Rf=1004;var Br=1005;var An=1006,Uo=1007;var Ui=1008;var Wn=1009,Gu=1010,Wu=1011,or=1012,Wl=1013,Oi=1014,Rn=1015,br=1016,Xl=1017,ql=1018,Es=1020,Xu=35902,qu=1021,Yu=1022,xn=1023,Zu=1024,$u=1025,xs=1026,Ts=1027,Yl=1028,Zl=1029,Ju=1030,$l=1031;var Jl=1033,ya=33776,va=33777,Ma=33778,ba=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,Lc=36196,Dc=37492,Uc=37496,Nc=37808,Oc=37809,Fc=37810,kc=37811,Bc=37812,zc=37813,Hc=37814,Vc=37815,Gc=37816,Wc=37817,Xc=37818,qc=37819,Yc=37820,Zc=37821,Sa=36492,$c=36494,Jc=36495,ju=36283,jc=36284,Kc=36285,Qc=36286;var Ea=2300,tl=2301,No=2302,Ph=2400,Ih=2401,Lh=2402;var Cf=3200,Pf=3201;var jl=0,If=1,ui="",We="srgb",Ls="srgb-linear",lo="linear",ce="srgb";var Ji=7680;var Dh=519,Lf=512,Df=513,Uf=514,Ku=515,Nf=516,Of=517,Ff=518,kf=519,el=35044;var Uh="300 es",Vn=2e3,Ta=2001,Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nh=1234567,ys=Math.PI/180,cr=180/Math.PI;function Cn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function Kl(i,t){return(i%t+t)%t}function Bf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zf(i,t,e){return i!==t?(e-i)/(t-i):0}function ir(i,t,e){return(1-e)*i+e*t}function Hf(i,t,e,n){return ir(i,t,1-Math.exp(-e*n))}function Vf(i,t=1){return t-Math.abs(Kl(i,t*2)-t)}function Gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Xf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function qf(i,t){return i+Math.random()*(t-i)}function Yf(i){return i*(.5-Math.random())}function Zf(i){i!==void 0&&(Nh=i);let t=Nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $f(i){return i*ys}function Jf(i){return i*cr}function jf(i){return(i&i-1)===0&&i!==0}function Kf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _n(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qu={DEG2RAD:ys,RAD2DEG:cr,generateUUID:Cn,clamp:Ne,euclideanModulo:Kl,mapLinear:Bf,inverseLerp:zf,lerp:ir,damp:Hf,pingpong:Vf,smoothstep:Gf,smootherstep:Wf,randInt:Xf,randFloat:qf,randFloatSpread:Yf,seededRandom:Zf,degToRad:$f,radToDeg:Jf,isPowerOfTwo:jf,ceilPowerOfTwo:Kf,floorPowerOfTwo:Qf,setQuaternionFromProperEuler:tp,normalize:ae,denormalize:_n},dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],b=s[1],M=s[4],y=s[7],L=s[2],A=s[5],R=s[8];return r[0]=a*_+o*b+c*L,r[3]=a*g+o*M+c*A,r[6]=a*p+o*y+c*R,r[1]=l*_+h*b+d*L,r[4]=l*g+h*M+d*A,r[7]=l*p+h*y+d*R,r[2]=u*_+f*b+m*L,r[5]=u*g+f*M+m*A,r[8]=u*p+f*y+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=e*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oo=new Wt;function td(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ep(){let i=Aa("canvas");return i.style.display="block",i}var Oh={};function er(i){i in Oh||(Oh[i]=!0,console.warn(i))}function np(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ip(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function sp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var jt={enabled:!0,workingColorSpace:Ls,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=Gn(i.r),i.g=Gn(i.g),i.b=Gn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=vs(i.r),i.g=vs(i.g),i.b=vs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ui?lo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Gn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fh=[.64,.33,.3,.6,.15,.06],kh=[.2126,.7152,.0722],Bh=[.3127,.329],zh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);jt.define({[Ls]:{primaries:Fh,whitePoint:Bh,transfer:lo,toXYZ:zh,fromXYZ:Hh,luminanceCoefficients:kh,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:Fh,whitePoint:Bh,transfer:ce,toXYZ:zh,fromXYZ:Hh,luminanceCoefficients:kh,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var ji,nl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=Aa("canvas")),ji.width=t.width,ji.height=t.height;let n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gn(e[n]/255)*255):e[n]=Gn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rp=0,Ra=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Cn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fo(s[a].image)):r.push(Fo(s[a]))}else r=Fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?nl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ap=0,Ze=class i extends Xn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=An,a=Ui,o=xn,c=Wn,l=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Cn(),this.name="",this.source=new Ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tc:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Ac:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tc:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Ac:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Vu;Ze.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(f+1)/2,L=(p+1)/2,A=(h+u)/4,R=(d+_)/4,D=(m+g)/4;return M>y&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=R/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=A/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=D/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},il=class extends Xn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ra(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ca=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==m){let g=1-o,p=c*u+l*f+h*m+d*_,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let L=Math.sqrt(M),A=Math.atan2(L,p*b);g=Math.sin(g*A)/L,o=Math.sin(o*A)/L}let y=o*b;if(c=c*g+u*y,l=l*g+f*y,h=h*g+m*y,d=d*g+_*y,g===1-o){let L=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=L,l*=L,h*=L,d*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*d+c*f-l*u,t[e+1]=c*m+h*u+l*d-o*f,t[e+2]=l*m+h*f+o*u-c*d,t[e+3]=h*m-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new P,Vh=new yn,Yn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Hr.subVectors(this.max,Xs),Ki.subVectors(t.a,Xs),Qi.subVectors(t.b,Xs),ts.subVectors(t.c,Xs),ri.subVectors(Qi,Ki),ai.subVectors(ts,Qi),wi.subVectors(Ki,ts);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-wi.z,wi.y,ri.z,0,-ri.x,ai.z,0,-ai.x,wi.z,0,-wi.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-wi.y,wi.x,0];return!Bo(e,Ki,Qi,ts,Hr)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,Ki,Qi,ts,Hr))?!1:(Vr.crossVectors(ri,ai),e=[Vr.x,Vr.y,Vr.z],Bo(e,Ki,Qi,ts,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Nn=[new P,new P,new P,new P,new P,new P,new P,new P],fn=new P,zr=new Yn,Ki=new P,Qi=new P,ts=new P,ri=new P,ai=new P,wi=new P,Xs=new P,Hr=new P,Vr=new P,Ei=new P;function Bo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),c=t.dot(Ei),l=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var op=new Yn,qs=new P,zo=new P,mi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(zo)),this.expandByPoint(qs.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new P,Ho=new P,Gr=new P,oi=new P,Vo=new P,Wr=new P,Go=new P,As=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ho.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(Ho);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=oi.dot(this.direction),c=-oi.dot(Gr),l=oi.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ho).addScaledVector(Gr,u),f}intersectSphere(t,e){On.subVectors(t.center,this.origin);let n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){Vo.subVectors(e,t),Wr.subVectors(n,t),Go.crossVectors(Vo,Wr);let a=this.direction.dot(Go),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,t);let c=o*this.direction.dot(Wr.crossVectors(oi,Wr));if(c<0)return null;let l=o*this.direction.dot(Vo.cross(oi));if(l<0||c+l>a)return null;let h=-o*oi.dot(Go);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,m,_,g)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,m=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+m*l,e[5]=u-_*l,e[9]=-o*c,e[2]=_-u*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,m=l*h,_=l*d;e[0]=u+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=_+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,m=l*h,_=l*d;e[0]=u-_*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,m=o*h,_=o*d;e[0]=c*h,e[4]=m*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=_-u*d,e[8]=m*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+m,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cp,t,lp)}lookAt(t,e,n){let s=this.elements;return en.subVectors(t,e),en.lengthSq()===0&&(en.z=1),en.normalize(),ci.crossVectors(n,en),ci.lengthSq()===0&&(Math.abs(n.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),ci.crossVectors(n,en)),ci.normalize(),Xr.crossVectors(en,ci),s[0]=ci.x,s[4]=Xr.x,s[8]=en.x,s[1]=ci.y,s[5]=Xr.y,s[9]=en.y,s[2]=ci.z,s[6]=Xr.z,s[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],b=n[3],M=n[7],y=n[11],L=n[15],A=s[0],R=s[4],D=s[8],w=s[12],S=s[1],U=s[5],j=s[9],$=s[13],Q=s[2],at=s[6],et=s[10],ct=s[14],K=s[3],xt=s[7],Mt=s[11],bt=s[15];return r[0]=a*A+o*S+c*Q+l*K,r[4]=a*R+o*U+c*at+l*xt,r[8]=a*D+o*j+c*et+l*Mt,r[12]=a*w+o*$+c*ct+l*bt,r[1]=h*A+d*S+u*Q+f*K,r[5]=h*R+d*U+u*at+f*xt,r[9]=h*D+d*j+u*et+f*Mt,r[13]=h*w+d*$+u*ct+f*bt,r[2]=m*A+_*S+g*Q+p*K,r[6]=m*R+_*U+g*at+p*xt,r[10]=m*D+_*j+g*et+p*Mt,r[14]=m*w+_*$+g*ct+p*bt,r[3]=b*A+M*S+y*Q+L*K,r[7]=b*R+M*U+y*at+L*xt,r[11]=b*D+M*j+y*et+L*Mt,r[15]=b*w+M*$+y*ct+L*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*f-n*c*f)+_*(+e*c*f-e*l*u+r*a*u-s*a*f+s*l*h-r*c*h)+g*(+e*l*d-e*o*f-r*a*d+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*d+e*o*u+s*a*d-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],b=d*g*l-_*u*l+_*c*f-o*g*f-d*c*p+o*u*p,M=m*u*l-h*g*l-m*c*f+a*g*f+h*c*p-a*u*p,y=h*_*l-m*d*l+m*o*f-a*_*f-h*o*p+a*d*p,L=m*d*c-h*_*c-m*o*u+a*_*u+h*o*g-a*d*g,A=e*b+n*M+s*y+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=b*R,t[1]=(_*u*r-d*g*r-_*s*f+n*g*f+d*s*p-n*u*p)*R,t[2]=(o*g*r-_*c*r+_*s*l-n*g*l-o*s*p+n*c*p)*R,t[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*f-n*c*f)*R,t[4]=M*R,t[5]=(h*g*r-m*u*r+m*s*f-e*g*f-h*s*p+e*u*p)*R,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*R,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*f+e*c*f)*R,t[8]=y*R,t[9]=(m*d*r-h*_*r-m*n*f+e*_*f+h*n*p-e*d*p)*R,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*f-e*o*f)*R,t[12]=L*R,t[13]=(h*_*s-m*d*s+m*n*u-e*_*u-h*n*g+e*d*g)*R,t[14]=(m*o*s-a*_*s-m*n*c+e*_*c+a*n*g-e*o*g)*R,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*u+e*o*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,_=a*h,g=a*d,p=o*d,b=c*l,M=c*h,y=c*d,L=n.x,A=n.y,R=n.z;return s[0]=(1-(_+p))*L,s[1]=(f+y)*L,s[2]=(m-M)*L,s[3]=0,s[4]=(f-y)*A,s[5]=(1-(u+p))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(m+M)*R,s[9]=(g-b)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);let l=1/r,h=1/a,d=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=d,pn.elements[9]*=d,pn.elements[10]*=d,e.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Vn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,m;if(o===Vn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ta)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Vn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*l,f=(n+s)*h,m,_;if(o===Vn)m=(a+r)*d,_=-2*d;else if(o===Ta)m=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new P,pn=new fe,cp=new P(0,0,0),lp=new P(1,1,1),ci=new P,Xr=new P,en=new P,Gh=new fe,Wh=new yn,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Pa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hp=0,Xh=new P,ns=new yn,Fn=new fe,qr=new P,Ys=new P,up=new P,dp=new yn,qh=new P(1,0,0),Yh=new P(0,1,0),Zh=new P(0,0,1),$h={type:"added"},fp={type:"removed"},is={type:"childadded",child:null},Wo={type:"childremoved",child:null},Re=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Cn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new vn,n=new yn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Wt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Zh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qr.copy(t):qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ys,qr,this.up):Fn.lookAt(qr,Ys,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Fn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fp),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new P(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new P,kn=new P,Xo=new P,Bn=new P,ss=new P,rs=new P,Jh=new P,qo=new P,Yo=new P,Zo=new P,$o=new we,Jo=new we,jo=new we,Hn=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),kn.subVectors(n,e),Xo.subVectors(t,e);let a=mn.dot(mn),o=mn.dot(kn),c=mn.dot(Xo),l=kn.dot(kn),h=kn.dot(Xo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return $o.setScalar(0),Jo.setScalar(0),jo.setScalar(0),$o.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector(jo,r.z),a}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),kn.subVectors(t,e),mn.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),mn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ss.subVectors(s,n),rs.subVectors(r,n),qo.subVectors(t,n);let c=ss.dot(qo),l=rs.dot(qo);if(c<=0&&l<=0)return e.copy(n);Yo.subVectors(t,s);let h=ss.dot(Yo),d=rs.dot(Yo);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ss,a);Zo.subVectors(t,r);let f=ss.dot(Zo),m=rs.dot(Zo);if(m>=0&&f<=m)return e.copy(r);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(rs,o);let g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return Jh.subVectors(r,s),o=(d-h)/(d-h+(f-m)),e.copy(s).addScaledVector(Jh,o);let p=1/(g+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=Kl(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ko(a,r,t+1/3),this.g=Ko(a,r,t),this.b=Ko(a,r,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=ed[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gn(t.r),this.g=Gn(t.g),this.b=Gn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return jt.fromWorkingColorSpace(ze.copy(this),t),Math.round(Ne(ze.r*255,0,255))*65536+Math.round(Ne(ze.g*255,0,255))*256+Math.round(Ne(ze.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(ze.copy(this),e);let n=ze.r,s=ze.g,r=ze.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=We){jt.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,n=ze.g,s=ze.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Yr);let n=ir(li.h,Yr.h,e),s=ir(li.s,Yr.s,e),r=ir(li.l,Yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Bt;Bt.NAMES=ed;var pp=0,Pn=class extends Xn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Cn(),this.name="",this.blending=_s,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=gc,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==mc&&(n.blendSrc=this.blendSrc),this.blendDst!==gc&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ye=class extends Pn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new P,Zr=new dt,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zr.fromBufferAttribute(this,e),Zr.applyMatrix3(t),this.setXY(e,Zr.x,Zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==el&&(t.usage=this.usage),t}};var Ia=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var La=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},mp=0,on=new fe,Qo=new Re,as=new P,nn=new Yn,Zs=new Yn,Ue=new P,Se=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Cn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(td(t)?La:Ia)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(nn.min,Zs.min),nn.expandByPoint(Ue),Ue.addVectors(nn.max,Zs.max),nn.expandByPoint(Ue)):(nn.expandByPoint(Zs.min),nn.expandByPoint(Zs.max))}nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ue.fromBufferAttribute(o,l),c&&(as.fromBufferAttribute(t,l),Ue.add(as)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new P,c[D]=new P;let l=new P,h=new P,d=new P,u=new dt,f=new dt,m=new dt,_=new P,g=new P;function p(D,w,S){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),h.sub(l),d.sub(l),f.sub(u),m.sub(u);let U=1/(f.x*m.y-m.x*f.y);isFinite(U)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(U),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(U),o[D].add(_),o[w].add(_),o[S].add(_),c[D].add(g),c[w].add(g),c[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,w=b.length;D<w;++D){let S=b[D],U=S.start,j=S.count;for(let $=U,Q=U+j;$<Q;$+=3)p(t.getX($+0),t.getX($+1),t.getX($+2))}let M=new P,y=new P,L=new P,A=new P;function R(D){L.fromBufferAttribute(s,D),A.copy(L);let w=o[D];M.copy(w),M.sub(L.multiplyScalar(L.dot(w))).normalize(),y.crossVectors(A,w);let U=y.dot(c[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,U)}for(let D=0,w=b.length;D<w;++D){let S=b[D],U=S.start,j=S.count;for(let $=U,Q=U+j;$<Q;$+=3)R(t.getX($+0)),R(t.getX($+1)),R(t.getX($+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new fe,Ti=new As,$r=new mi,Kh=new P,Jr=new P,jr=new P,Kr=new P,tc=new P,Qr=new P,Qh=new P,ta=new P,Zt=class extends Re{constructor(t=new Se,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(tc.fromBufferAttribute(d,t),a?Qr.addScaledVector(tc,h):Qr.addScaledVector(tc.sub(e),h))}e.add(Qr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Ti.copy(t.ray).recast(t.near),!($r.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere($r,Kh)===null||Ti.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Ti.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,L=M;y<L;y+=3){let A=o.getX(y),R=o.getX(y+1),D=o.getX(y+2);s=ea(this,p,t,n,l,h,d,A,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=o.getX(g),M=o.getX(g+1),y=o.getX(g+2);s=ea(this,a,t,n,l,h,d,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),M=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,L=M;y<L;y+=3){let A=y,R=y+1,D=y+2;s=ea(this,p,t,n,l,h,d,A,R,D),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let b=g,M=g+1,y=g+2;s=ea(this,a,t,n,l,h,d,b,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function gp(i,t,e,n,s,r,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===pi,o),c===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ta);return l<e.near||l>e.far?null:{distance:l,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Jr),i.getVertexPosition(c,jr),i.getVertexPosition(l,Kr);let h=gp(i,t,e,n,Jr,jr,Kr,Qh);if(h){let d=new P;Hn.getBarycoord(Qh,Jr,jr,Kr,d),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,c,l,d,new dt)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,o,c,l,d,new dt)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,c,l,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new P,materialIndex:0};Hn.getNormal(Jr,jr,Kr,u.normal),h.face=u,h.barycoord=d}return h}var Oe=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function m(_,g,p,b,M,y,L,A,R,D,w){let S=y/R,U=L/D,j=y/2,$=L/2,Q=A/2,at=R+1,et=D+1,ct=0,K=0,xt=new P;for(let Mt=0;Mt<et;Mt++){let bt=Mt*U-$;for(let Ht=0;Ht<at;Ht++){let ee=Ht*S-j;xt[_]=ee*b,xt[g]=bt*M,xt[p]=Q,l.push(xt.x,xt.y,xt.z),xt[_]=0,xt[g]=0,xt[p]=A>0?1:-1,h.push(xt.x,xt.y,xt.z),d.push(Ht/R),d.push(1-Mt/D),ct+=1}}for(let Mt=0;Mt<D;Mt++)for(let bt=0;bt<R;bt++){let Ht=u+bt+at*Mt,ee=u+bt+at*(Mt+1),nt=u+(bt+1)+at*(Mt+1),lt=u+(bt+1)+at*Mt;c.push(Ht,ee,lt),c.push(ee,nt,lt),K+=6}o.addGroup(f,K,w),f+=K,u+=ct}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function _p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var xp={clone:Rs,merge:Ge},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends Pn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Da=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new P,tu=new dt,eu=new dt,Xe=class extends Da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cr*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,tu,eu),e.subVectors(eu,tu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,cs=1,rl=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(os,cs,t,e);s.layers=this.layers,this.add(s);let r=new Xe(os,cs,t,e);r.layers=this.layers,this.add(r);let a=new Xe(os,cs,t,e);a.layers=this.layers,this.add(a);let o=new Xe(os,cs,t,e);o.layers=this.layers,this.add(o);let c=new Xe(os,cs,t,e);c.layers=this.layers,this.add(c);let l=new Xe(os,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ua=class extends Ze{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},al=class extends qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Oe(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:di});r.uniforms.tEquirect.value=e;let a=new Zt(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=An),new rl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ec=new P,Mp=new P,bp=new Wt,gn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ec.subVectors(n,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new mi,na=new P,lr=class{constructor(t=new gn,e=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],b=s[13],M=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,g-f,y-p).normalize(),n[1].setComponents(c+r,u+l,g+f,y+p).normalize(),n[2].setComponents(c+a,u+h,g+m,y+b).normalize(),n[3].setComponents(c-a,u-h,g-m,y-b).normalize(),n[4].setComponents(c-o,u-d,g-_,y-M).normalize(),e===Vn)n[5].setComponents(c+o,u+d,g+_,y+M).normalize();else if(e===Ta)n[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function id(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var gi=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let b=p*u-a;for(let M=0;M<l;M++){let y=M*d-r;m.push(y,-b,0),_.push(0,0,1),g.push(M/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let M=b+l*p,y=b+l*(p+1),L=b+1+l*(p+1),A=b+1+l*p;f.push(M,y,A),f.push(y,L,A)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fp=`#ifdef USE_IRIDESCENCE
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
#endif`,kp=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$p=`vec3 transformedNormal = objectNormal;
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
#endif`,Jp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tm="gl_FragColor = linearToOutputTexel( gl_FragColor );",em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,um=`#ifdef USE_GRADIENTMAP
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
}`,dm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mm=`uniform bool receiveShadow;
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
#endif`,gm=`#ifdef USE_ENVMAP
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
#endif`,_m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mm=`PhysicalMaterial material;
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
#endif`,bm=`struct PhysicalMaterial {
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
}`,Sm=`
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dm=`#if defined( USE_POINTS_UV )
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
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qm=`#ifdef USE_NORMALMAP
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
#endif`,Ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,c0=`float getShadowMask() {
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
}`,l0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,f0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w0=`uniform sampler2D t2D;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,P0=`#if DEPTH_PACKING == 3200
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
}`,I0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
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
}`,H0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,W0=`#define NORMAL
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
}`,X0=`#define PHONG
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
}`,q0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,J0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,t1=`uniform vec3 color;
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
}`,e1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:wp,alphahash_pars_fragment:Ep,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Pp,aomap_pars_fragment:Ip,batching_pars_vertex:Lp,batching_vertex:Dp,begin_vertex:Up,beginnormal_vertex:Np,bsdfs:Op,iridescence_fragment:Fp,bumpmap_pars_fragment:kp,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Vp,color_fragment:Gp,color_pars_fragment:Wp,color_pars_vertex:Xp,color_vertex:qp,common:Yp,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:$p,displacementmap_pars_vertex:Jp,displacementmap_vertex:jp,emissivemap_fragment:Kp,emissivemap_pars_fragment:Qp,colorspace_fragment:tm,colorspace_pars_fragment:em,envmap_fragment:nm,envmap_common_pars_fragment:im,envmap_pars_fragment:sm,envmap_pars_vertex:rm,envmap_physical_pars_fragment:gm,envmap_vertex:am,fog_vertex:om,fog_pars_vertex:cm,fog_fragment:lm,fog_pars_fragment:hm,gradientmap_pars_fragment:um,lightmap_pars_fragment:dm,lights_lambert_fragment:fm,lights_lambert_pars_fragment:pm,lights_pars_begin:mm,lights_toon_fragment:_m,lights_toon_pars_fragment:xm,lights_phong_fragment:ym,lights_phong_pars_fragment:vm,lights_physical_fragment:Mm,lights_physical_pars_fragment:bm,lights_fragment_begin:Sm,lights_fragment_maps:wm,lights_fragment_end:Em,logdepthbuf_fragment:Tm,logdepthbuf_pars_fragment:Am,logdepthbuf_pars_vertex:Rm,logdepthbuf_vertex:Cm,map_fragment:Pm,map_pars_fragment:Im,map_particle_fragment:Lm,map_particle_pars_fragment:Dm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Nm,morphinstance_vertex:Om,morphcolor_vertex:Fm,morphnormal_vertex:km,morphtarget_pars_vertex:Bm,morphtarget_vertex:zm,normal_fragment_begin:Hm,normal_fragment_maps:Vm,normal_pars_fragment:Gm,normal_pars_vertex:Wm,normal_vertex:Xm,normalmap_pars_fragment:qm,clearcoat_normal_fragment_begin:Ym,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:$m,iridescence_pars_fragment:Jm,opaque_fragment:jm,packing:Km,premultiplied_alpha_fragment:Qm,project_vertex:t0,dithering_fragment:e0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:a0,shadowmap_vertex:o0,shadowmask_pars_fragment:c0,skinbase_vertex:l0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:d0,specularmap_fragment:f0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:_0,transmission_pars_fragment:x0,uv_pars_fragment:y0,uv_pars_vertex:v0,uv_vertex:M0,worldpos_vertex:b0,background_vert:S0,background_frag:w0,backgroundCube_vert:E0,backgroundCube_frag:T0,cube_vert:A0,cube_frag:R0,depth_vert:C0,depth_frag:P0,distanceRGBA_vert:I0,distanceRGBA_frag:L0,equirect_vert:D0,equirect_frag:U0,linedashed_vert:N0,linedashed_frag:O0,meshbasic_vert:F0,meshbasic_frag:k0,meshlambert_vert:B0,meshlambert_frag:z0,meshmatcap_vert:H0,meshmatcap_frag:V0,meshnormal_vert:G0,meshnormal_frag:W0,meshphong_vert:X0,meshphong_frag:q0,meshphysical_vert:Y0,meshphysical_frag:Z0,meshtoon_vert:$0,meshtoon_frag:J0,points_vert:j0,points_frag:K0,shadow_vert:Q0,shadow_frag:t1,sprite_vert:e1,sprite_frag:n1},_t={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Tn={basic:{uniforms:Ge([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ge([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ge([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ge([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ge([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ge([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ge([_t.points,_t.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ge([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ge([_t.common,_t.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ge([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ge([_t.sprite,_t.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ge([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ge([_t.lights,_t.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Tn.physical={uniforms:Ge([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var ia={r:0,b:0,g:0},Ri=new vn,i1=new fe;function s1(i,t,e,n,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function _(b){let M=!1,y=m(b);y===null?p(o,c):y&&y.isColor&&(p(y,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,M){let y=m(M);y&&(y.isCubeTexture||y.mapping===co)?(h===void 0&&(h=new Zt(new Oe(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Rs(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(M.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i1.makeRotationFromEuler(Ri)),h.material.toneMapped=jt.getTransfer(y.colorSpace)!==ce,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Zt(new gi(2,2),new In({name:"BackgroundMaterial",uniforms:Rs(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=jt.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,M){b.getRGB(ia,nd(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:_,addToRenderList:g}}function r1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(S,U,j,$,Q){let at=!1,et=d($,j,U);r!==et&&(r=et,l(r.object)),at=f(S,$,j,Q),at&&m(S,$,j,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,y(S,U,j,$),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,U,j){let $=j.wireframe===!0,Q=n[S.id];Q===void 0&&(Q={},n[S.id]=Q);let at=Q[U.id];at===void 0&&(at={},Q[U.id]=at);let et=at[$];return et===void 0&&(et=u(c()),at[$]=et),et}function u(S){let U=[],j=[],$=[];for(let Q=0;Q<e;Q++)U[Q]=0,j[Q]=0,$[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:j,attributeDivisors:$,object:S,attributes:{},index:null}}function f(S,U,j,$){let Q=r.attributes,at=U.attributes,et=0,ct=j.getAttributes();for(let K in ct)if(ct[K].location>=0){let Mt=Q[K],bt=at[K];if(bt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(bt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(bt=S.instanceColor)),Mt===void 0||Mt.attribute!==bt||bt&&Mt.data!==bt.data)return!0;et++}return r.attributesNum!==et||r.index!==$}function m(S,U,j,$){let Q={},at=U.attributes,et=0,ct=j.getAttributes();for(let K in ct)if(ct[K].location>=0){let Mt=at[K];Mt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor));let bt={};bt.attribute=Mt,Mt&&Mt.data&&(bt.data=Mt.data),Q[K]=bt,et++}r.attributes=Q,r.attributesNum=et,r.index=$}function _(){let S=r.newAttributes;for(let U=0,j=S.length;U<j;U++)S[U]=0}function g(S){p(S,0)}function p(S,U){let j=r.newAttributes,$=r.enabledAttributes,Q=r.attributeDivisors;j[S]=1,$[S]===0&&(i.enableVertexAttribArray(S),$[S]=1),Q[S]!==U&&(i.vertexAttribDivisor(S,U),Q[S]=U)}function b(){let S=r.newAttributes,U=r.enabledAttributes;for(let j=0,$=U.length;j<$;j++)U[j]!==S[j]&&(i.disableVertexAttribArray(j),U[j]=0)}function M(S,U,j,$,Q,at,et){et===!0?i.vertexAttribIPointer(S,U,j,Q,at):i.vertexAttribPointer(S,U,j,$,Q,at)}function y(S,U,j,$){_();let Q=$.attributes,at=j.getAttributes(),et=U.defaultAttributeValues;for(let ct in at){let K=at[ct];if(K.location>=0){let xt=Q[ct];if(xt===void 0&&(ct==="instanceMatrix"&&S.instanceMatrix&&(xt=S.instanceMatrix),ct==="instanceColor"&&S.instanceColor&&(xt=S.instanceColor)),xt!==void 0){let Mt=xt.normalized,bt=xt.itemSize,Ht=t.get(xt);if(Ht===void 0)continue;let ee=Ht.buffer,nt=Ht.type,lt=Ht.bytesPerElement,Et=nt===i.INT||nt===i.UNSIGNED_INT||xt.gpuType===Wl;if(xt.isInterleavedBufferAttribute){let pt=xt.data,Dt=pt.stride,kt=xt.offset;if(pt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<K.locationSize;Ft++)p(K.location+Ft,pt.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ft=0;Ft<K.locationSize;Ft++)g(K.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ft=0;Ft<K.locationSize;Ft++)M(K.location+Ft,bt/K.locationSize,nt,Mt,Dt*lt,(kt+bt/K.locationSize*Ft)*lt,Et)}else{if(xt.isInstancedBufferAttribute){for(let pt=0;pt<K.locationSize;pt++)p(K.location+pt,xt.meshPerAttribute);S.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let pt=0;pt<K.locationSize;pt++)g(K.location+pt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let pt=0;pt<K.locationSize;pt++)M(K.location+pt,bt/K.locationSize,nt,Mt,bt*lt,bt/K.locationSize*pt*lt,Et)}}else if(et!==void 0){let Mt=et[ct];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(K.location,Mt);break;case 3:i.vertexAttrib3fv(K.location,Mt);break;case 4:i.vertexAttrib4fv(K.location,Mt);break;default:i.vertexAttrib1fv(K.location,Mt)}}}}b()}function L(){D();for(let S in n){let U=n[S];for(let j in U){let $=U[j];for(let Q in $)h($[Q].object),delete $[Q];delete U[j]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let U=n[S.id];for(let j in U){let $=U[j];for(let Q in $)h($[Q].object),delete $[Q];delete U[j]}delete n[S.id]}function R(S){for(let U in n){let j=n[U];if(j[S.id]===void 0)continue;let $=j[S.id];for(let Q in $)h($[Q].object),delete $[Q];delete j[S.id]}}function D(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function a1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_]*u[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function o1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let D=R===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Wn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Rn&&!D)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:L,maxSamples:A}}function c1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gn,o=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,M=b*4,y=p.clippingState||null;c.value=y,y=h(m,u,M,f);for(let L=0;L!==M;++L)y[L]=e[L];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let p=f+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=f;M!==_;++M,y+=4)a.copy(d[M]).applyMatrix4(b,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function l1(i){let t=new WeakMap;function e(a,o){return o===wc?a.mapping=Ss:o===Ec&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===wc||o===Ec)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new al(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Na=class extends Da{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ms=4,nu=[.125,.215,.35,.446,.526,.582],Li=20,nc=new Na,iu=new Bt,ic=null,sc=0,rc=0,ac=!1,Pi=(1+Math.sqrt(5))/2,ls=1/Pi,su=[new P(-Pi,ls,0),new P(Pi,ls,0),new P(-ls,0,Pi),new P(ls,0,Pi),new P(0,Pi,-ls),new P(0,Pi,ls),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Oa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ou(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ic,sc,rc),this._renderer.xr.enabled=ac,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:br,format:xn,colorSpace:Ls,depthBuffer:!1},s=ru(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ru(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h1(r)),this._blurMaterial=u1(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,nc)}_sceneToCubeUV(t,e,n,s){let o=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(iu),h.toneMapping=fi,h.autoClear=!1;let f=new ye({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new Zt(new Oe,f),_=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(iu),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):b===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;sa(s,b*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ou()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;sa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,nc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=su[(s-r-1)%su.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Zt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Li-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):Li;g>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Li}`);let p=[],b=0;for(let R=0;R<Li;++R){let D=R/_,w=Math.exp(-D*D/2);p.push(w),R===0?b+=w:R<g&&(b+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;let y=this._sizeLods[s],L=3*y*(s>M-ms?s-M+ms:0),A=4*(this._cubeSize-y);sa(e,L,A,3*y,2*y),c.setRenderTarget(e),c.render(d,nc)}};function h1(i){let t=[],e=[],n=[],s=i,r=i-ms+1+nu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ms?c=nu[a-i+ms-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*f),M=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,D=A>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];b.set(w,_*m*A),M.set(u,g*m*A);let S=[A,A,A,A,A,A];y.set(S,p*m*A)}let L=new Se;L.setAttribute("position",new xe(b,_)),L.setAttribute("uv",new xe(M,g)),L.setAttribute("faceIndex",new xe(y,p)),t.push(L),s>ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ru(i,t,e){let n=new qn(i,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u1(i,t,e){let n=new Float32Array(Li),s=new P(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function au(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function ou(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function d1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===wc||c===Ec,h=c===Ss||c===ws;if(l||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Oa(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Oa(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function f1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let m in u)t.update(u[m],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let m in f){let _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],i.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,m=d.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let M=0,y=b.length;M<y;M+=3){let L=b[M+0],A=b[M+1],R=b[M+2];u.push(L,A,A,R,R,L)}}else if(m!==void 0){let b=m.array;_=m.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let L=M+0,A=M+1,R=M+2;u.push(L,A,A,R,R,L)}}else return;let g=new(td(u)?La:Ia)(u,1);g.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function m1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),e.update(f,n,m))}function h(u,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function d(u,f,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*_[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function g1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _1(i,t,e){let n=new WeakMap,s=new we;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let y=o.attributes.position.count*M,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*L*4*d),R=new Ca(A,y,L,d);R.type=Rn,R.needsUpdate=!0;let D=M*4;for(let S=0;S<d;S++){let U=g[S],j=p[S],$=b[S],Q=y*L*4*S;for(let at=0;at<U.count;at++){let et=at*D;f===!0&&(s.fromBufferAttribute(U,at),A[Q+et+0]=s.x,A[Q+et+1]=s.y,A[Q+et+2]=s.z,A[Q+et+3]=0),m===!0&&(s.fromBufferAttribute(j,at),A[Q+et+4]=s.x,A[Q+et+5]=s.y,A[Q+et+6]=s.z,A[Q+et+7]=0),_===!0&&(s.fromBufferAttribute($,at),A[Q+et+8]=s.x,A[Q+et+9]=s.y,A[Q+et+10]=s.z,A[Q+et+11]=$.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new dt(y,L)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function x1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Fa=class extends Ze{constructor(t,e,n,s,r,a,o,c,l,h=xs){if(h!==xs&&h!==Ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xs&&(n=Oi),n===void 0&&h===Ts&&(n=Es),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},sd=new Ze,cu=new Fa(1,1),rd=new Ca,ad=new sl,od=new Ua,lu=[],hu=[],uu=new Float32Array(16),du=new Float32Array(9),fu=new Float32Array(4);function Ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lu[s];if(r===void 0&&(r=new Float32Array(s),lu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ho(i,t){let e=hu[t];e===void 0&&(e=new Int32Array(t),hu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function S1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),Pe(e,n)}}function w1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;du.set(n),i.uniformMatrix3fv(this.addr,!1,du),Pe(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;uu.set(n),i.uniformMatrix4fv(this.addr,!1,uu),Pe(e,n)}}function T1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function P1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(cu.compareFunction=Ku,r=cu):r=sd,e.setTexture2D(t||r,s)}function N1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ad,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||od,s)}function F1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||rd,s)}function k1(i){switch(i){case 5126:return y1;case 35664:return v1;case 35665:return M1;case 35666:return b1;case 35674:return S1;case 35675:return w1;case 35676:return E1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return L1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return F1}}function B1(i,t){i.uniform1fv(this.addr,t)}function z1(i,t){let e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function H1(i,t){let e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function V1(i,t){let e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function G1(i,t){let e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W1(i,t){let e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X1(i,t){let e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function q1(i,t){i.uniform1iv(this.addr,t)}function Y1(i,t){i.uniform2iv(this.addr,t)}function Z1(i,t){i.uniform3iv(this.addr,t)}function $1(i,t){i.uniform4iv(this.addr,t)}function J1(i,t){i.uniform1uiv(this.addr,t)}function j1(i,t){i.uniform2uiv(this.addr,t)}function K1(i,t){i.uniform3uiv(this.addr,t)}function Q1(i,t){i.uniform4uiv(this.addr,t)}function tg(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||sd,r[a])}function eg(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ad,r[a])}function ng(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||od,r[a])}function ig(i,t,e){let n=this.cache,s=t.length,r=ho(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||rd,r[a])}function sg(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return H1;case 35666:return V1;case 35674:return G1;case 35675:return W1;case 35676:return X1;case 5124:case 35670:return q1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return $1;case 5125:return J1;case 36294:return j1;case 36295:return K1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function rg(i,t,e){let n=i.name,s=n.length;for(oc.lastIndex=0;;){let r=oc.exec(n),a=oc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){pu(e,l===void 0?new ol(o,i,t):new cl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ll(o),pu(e,d)),e=d}}}var Ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);rg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function mu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ag=37297,og=0;function cg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var gu=new Wt;function lg(i){jt._getMatrix(gu,jt.workingColorSpace,i);let t=`mat3( ${gu.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case lo:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _u(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cg(i.getShaderSource(t),a)}else return s}function hg(i,t){let e=lg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ug(i,t){let e;switch(t){case bf:e="Linear";break;case Sf:e="Reinhard";break;case wf:e="Cineon";break;case Gl:e="ACESFilmic";break;case Tf:e="AgX";break;case Af:e="Neutral";break;case Ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ra=new P;function dg(){jt.getLuminanceCoefficients(ra);let i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function pg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function nr(i){return i!==""}function xu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(i){return i.replace(gg,xg)}var _g=new Map;function xg(i,t){let e=Xt[t];if(e===void 0){let n=_g.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hl(e)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vu(i){return i.replace(yg,vg)}function vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Mg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case ws:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ws:t="ENVMAP_MODE_REFRACTION";break}return t}function wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vl:t="ENVMAP_BLENDING_MULTIPLY";break;case vf:t="ENVMAP_BLENDING_MIX";break;case Mf:t="ENVMAP_BLENDING_ADD";break}return t}function Eg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Tg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Mg(e),l=bg(e),h=Sg(e),d=wg(e),u=Eg(e),f=fg(e),m=pg(r),_=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(nr).join(`
`),p.length>0&&(p+=`
`)):(g=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),p=[Mu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==fi?ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,hg("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),a=hl(a),a=xu(a,e),a=yu(a,e),o=hl(o),o=xu(o,e),o=yu(o,e),a=vu(a),o=vu(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+g+a,y=b+p+o,L=mu(s,s.VERTEX_SHADER,M),A=mu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,L),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(U){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(_).trim(),$=s.getShaderInfoLog(L).trim(),Q=s.getShaderInfoLog(A).trim(),at=!0,et=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,A);else{let ct=_u(s,L,"vertex"),K=_u(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+j+`
`+ct+`
`+K)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):($===""||Q==="")&&(et=!1);et&&(U.diagnostics={runnable:at,programLog:j,vertexShader:{log:$,prefix:g},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(L),s.deleteShader(A),D=new Ms(s,_),w=mg(s,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,ag)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=og++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}var Ag=0,ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dl(t),e.set(t,n)),n}},dl=class{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}};function Rg(i,t,e,n,s,r,a){let o=new Pa,c=new ul,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,S,U,j,$){let Q=j.fog,at=$.geometry,et=w.isMeshStandardMaterial?j.environment:null,ct=(w.isMeshStandardMaterial?e:t).get(w.envMap||et),K=ct&&ct.mapping===co?ct.image.height:null,xt=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let Mt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,bt=Mt!==void 0?Mt.length:0,Ht=0;at.morphAttributes.position!==void 0&&(Ht=1),at.morphAttributes.normal!==void 0&&(Ht=2),at.morphAttributes.color!==void 0&&(Ht=3);let ee,nt,lt,Et;if(xt){let $t=Tn[xt];ee=$t.vertexShader,nt=$t.fragmentShader}else ee=w.vertexShader,nt=w.fragmentShader,c.update(w),lt=c.getVertexShaderID(w),Et=c.getFragmentShaderID(w);let pt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),kt=$.isInstancedMesh===!0,Ft=$.isBatchedMesh===!0,ue=!!w.map,Yt=!!w.matcap,de=!!ct,B=!!w.aoMap,C=!!w.lightMap,T=!!w.bumpMap,O=!!w.normalMap,N=!!w.displacementMap,G=!!w.emissiveMap,H=!!w.metalnessMap,v=!!w.roughnessMap,x=w.anisotropy>0,I=w.clearcoat>0,V=w.dispersion>0,W=w.iridescence>0,q=w.sheen>0,it=w.transmission>0,st=x&&!!w.anisotropyMap,ft=I&&!!w.clearcoatMap,Ut=I&&!!w.clearcoatNormalMap,rt=I&&!!w.clearcoatRoughnessMap,yt=W&&!!w.iridescenceMap,Tt=W&&!!w.iridescenceThicknessMap,Nt=q&&!!w.sheenColorMap,ht=q&&!!w.sheenRoughnessMap,Pt=!!w.specularMap,Vt=!!w.specularColorMap,oe=!!w.specularIntensityMap,F=it&&!!w.transmissionMap,X=it&&!!w.thicknessMap,Y=!!w.gradientMap,tt=!!w.alphaMap,mt=w.alphaTest>0,gt=!!w.alphaHash,wt=!!w.extensions,Kt=fi;w.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Kt=i.toneMapping);let Me={shaderID:xt,shaderType:w.type,shaderName:w.name,vertexShader:ee,fragmentShader:nt,defines:w.defines,customVertexShaderID:lt,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ft,batchingColor:Ft&&$._colorsTexture!==null,instancing:kt,instancingColor:kt&&$.instanceColor!==null,instancingMorph:kt&&$.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ls,alphaToCoverage:!!w.alphaToCoverage,map:ue,matcap:Yt,envMap:de,envMapMode:de&&ct.mapping,envMapCubeUVHeight:K,aoMap:B,lightMap:C,bumpMap:T,normalMap:O,displacementMap:u&&N,emissiveMap:G,normalMapObjectSpace:O&&w.normalMapType===If,normalMapTangentSpace:O&&w.normalMapType===jl,metalnessMap:H,roughnessMap:v,anisotropy:x,anisotropyMap:st,clearcoat:I,clearcoatMap:ft,clearcoatNormalMap:Ut,clearcoatRoughnessMap:rt,dispersion:V,iridescence:W,iridescenceMap:yt,iridescenceThicknessMap:Tt,sheen:q,sheenColorMap:Nt,sheenRoughnessMap:ht,specularMap:Pt,specularColorMap:Vt,specularIntensityMap:oe,transmission:it,transmissionMap:F,thicknessMap:X,gradientMap:Y,opaque:w.transparent===!1&&w.blending===_s&&w.alphaToCoverage===!1,alphaMap:tt,alphaTest:mt,alphaHash:gt,combine:w.combine,mapUv:ue&&_(w.map.channel),aoMapUv:B&&_(w.aoMap.channel),lightMapUv:C&&_(w.lightMap.channel),bumpMapUv:T&&_(w.bumpMap.channel),normalMapUv:O&&_(w.normalMap.channel),displacementMapUv:N&&_(w.displacementMap.channel),emissiveMapUv:G&&_(w.emissiveMap.channel),metalnessMapUv:H&&_(w.metalnessMap.channel),roughnessMapUv:v&&_(w.roughnessMap.channel),anisotropyMapUv:st&&_(w.anisotropyMap.channel),clearcoatMapUv:ft&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ht&&_(w.sheenRoughnessMap.channel),specularMapUv:Pt&&_(w.specularMap.channel),specularColorMapUv:Vt&&_(w.specularColorMap.channel),specularIntensityMapUv:oe&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:X&&_(w.thicknessMap.channel),alphaMapUv:tt&&_(w.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(O||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!at.attributes.uv&&(ue||tt),fog:!!Q,useFog:w.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Dt,skinning:$.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,decodeVideoTexture:ue&&w.map.isVideoTexture===!0&&jt.getTransfer(w.map.colorSpace)===ce,decodeVideoTextureEmissive:G&&w.emissiveMap.isVideoTexture===!0&&jt.getTransfer(w.emissiveMap.colorSpace)===ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===He,flipSided:w.side===Ye,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:wt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&w.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function p(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let U in w.defines)S.push(U),S.push(w.defines[U]);return w.isRawShaderMaterial===!1&&(b(S,w),M(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function b(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let S=m[w.type],U;if(S){let j=Tn[S];U=xp.clone(j.uniforms)}else U=w.uniforms;return U}function L(w,S){let U;for(let j=0,$=h.length;j<$;j++){let Q=h[j];if(Q.cacheKey===S){U=Q,++U.usedTimes;break}}return U===void 0&&(U=new Tg(i,S,w,r),h.push(U)),U}function A(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function Cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Su(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,m,_,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),t++,p}function o(d,u,f,m,_,g){let p=a(d,u,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,m,_,g){let p=a(d,u,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Pg),n.length>1&&n.sort(u||bu),s.length>1&&s.sort(u||bu)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ig(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Su,i.set(n,[a])):s>=r.length?(a=new Su,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Bt};break;case"SpotLight":e={position:new P,direction:new P,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ug=0;function Ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Og(i){let t=new Lg,e=Dg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new fe,a=new fe;function o(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,b=0,M=0,y=0,L=0,A=0,R=0;l.sort(Ng);for(let w=0,S=l.length;w<S;w++){let U=l[w],j=U.color,$=U.intensity,Q=U.distance,at=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=j.r*$,d+=j.g*$,u+=j.b*$;else if(U.isLightProbe){for(let et=0;et<9;et++)n.probe[et].addScaledVector(U.sh.coefficients[et],$);R++}else if(U.isDirectionalLight){let et=t.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ct=U.shadow,K=e.get(U);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=at,n.directionalShadowMatrix[f]=U.shadow.matrix,b++}n.directional[f]=et,f++}else if(U.isSpotLight){let et=t.get(U);et.position.setFromMatrixPosition(U.matrixWorld),et.color.copy(j).multiplyScalar($),et.distance=Q,et.coneCos=Math.cos(U.angle),et.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),et.decay=U.decay,n.spot[_]=et;let ct=U.shadow;if(U.map&&(n.spotLightMap[L]=U.map,L++,ct.updateMatrices(U),U.castShadow&&A++),n.spotLightMatrix[_]=ct.matrix,U.castShadow){let K=e.get(U);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=at,y++}_++}else if(U.isRectAreaLight){let et=t.get(U);et.color.copy(j).multiplyScalar($),et.halfWidth.set(U.width*.5,0,0),et.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=et,g++}else if(U.isPointLight){let et=t.get(U);if(et.color.copy(U.color).multiplyScalar(U.intensity),et.distance=U.distance,et.decay=U.decay,U.castShadow){let ct=U.shadow,K=e.get(U);K.shadowIntensity=ct.intensity,K.shadowBias=ct.bias,K.shadowNormalBias=ct.normalBias,K.shadowRadius=ct.radius,K.shadowMapSize=ct.mapSize,K.shadowCameraNear=ct.camera.near,K.shadowCameraFar=ct.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=at,n.pointShadowMatrix[m]=U.shadow.matrix,M++}n.point[m]=et,m++}else if(U.isHemisphereLight){let et=t.get(U);et.skyColor.copy(U.color).multiplyScalar($),et.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[p]=et,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==b||D.numPointShadows!==M||D.numSpotShadows!==y||D.numSpotMaps!==L||D.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.directionalLength=f,D.pointLength=m,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=b,D.numPointShadows=M,D.numSpotShadows=y,D.numSpotMaps=L,D.numLightProbes=R,n.version=Ug++)}function c(l,h){let d=0,u=0,f=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(M.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),u++}else if(M.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function wu(i){let t=new Og(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Fg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new wu(i),t.set(s,[o])):r>=a.length?(o=new wu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fl=class extends Pn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pl=class extends Pn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
}`;function zg(i,t,e){let n=new lr,s=new dt,r=new dt,a=new we,o=new fl({depthPacking:Pf}),c=new pl,l={},h=e.maxTextureSize,d={[pi]:Ye,[Ye]:pi,[He]:He},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:kg,fragmentShader:Bg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Se;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Zt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let p=this.type;this.render=function(A,R,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),j=i.state;j.setBlending(di),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let $=p!==zn&&this.type===zn,Q=p===zn&&this.type!==zn;for(let at=0,et=A.length;at<et;at++){let ct=A[at],K=ct.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",ct,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let xt=K.getFrameExtents();if(s.multiply(xt),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/xt.x),s.x=r.x*xt.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/xt.y),s.y=r.y*xt.y,K.mapSize.y=r.y)),K.map===null||$===!0||Q===!0){let bt=this.type!==zn?{minFilter:sn,magFilter:sn}:{};K.map!==null&&K.map.dispose(),K.map=new qn(s.x,s.y,bt),K.map.texture.name=ct.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let Mt=K.getViewportCount();for(let bt=0;bt<Mt;bt++){let Ht=K.getViewport(bt);a.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),j.viewport(a),K.updateMatrices(ct,bt),n=K.getFrustum(),y(R,D,K.camera,ct,this.type)}K.isPointLightShadow!==!0&&this.type===zn&&b(K,D),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,U)};function b(A,R){let D=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new qn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,D,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,D,f,_,null)}function M(A,R,D,w){let S=null,U=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)S=U;else if(S=D.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let j=S.uuid,$=R.uuid,Q=l[j];Q===void 0&&(Q={},l[j]=Q);let at=Q[$];at===void 0&&(at=S.clone(),Q[$]=at,R.addEventListener("dispose",L)),S=at}if(S.visible=R.visible,S.wireframe=R.wireframe,w===zn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:d[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let j=i.properties.get(S);j.light=D}return S}function y(A,R,D,w,S){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let $=t.update(A),Q=A.material;if(Array.isArray(Q)){let at=$.groups;for(let et=0,ct=at.length;et<ct;et++){let K=at[et],xt=Q[K.materialIndex];if(xt&&xt.visible){let Mt=M(A,xt,w,S);A.onBeforeShadow(i,A,R,D,$,Mt,K),i.renderBufferDirect(D,null,$,Mt,A,K),A.onAfterShadow(i,A,R,D,$,Mt,K)}}}else if(Q.visible){let at=M(A,Q,w,S);A.onBeforeShadow(i,A,R,D,$,at,null),i.renderBufferDirect(D,null,$,at,A,null),A.onAfterShadow(i,A,R,D,$,at,null)}}let j=A.children;for(let $=0,Q=j.length;$<Q;$++)y(j[$],R,D,w,S)}function L(A){A.target.removeEventListener("dispose",L);for(let D in l){let w=l[D],S=A.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var Hg={[_c]:xc,[yc]:bc,[vc]:Sc,[bs]:Mc,[xc]:_c,[bc]:yc,[Sc]:vc,[Mc]:bs};function Vg(i,t){function e(){let F=!1,X=new we,Y=null,tt=new we(0,0,0,0);return{setMask:function(mt){Y!==mt&&!F&&(i.colorMask(mt,mt,mt,mt),Y=mt)},setLocked:function(mt){F=mt},setClear:function(mt,gt,wt,Kt,Me){Me===!0&&(mt*=Kt,gt*=Kt,wt*=Kt),X.set(mt,gt,wt,Kt),tt.equals(X)===!1&&(i.clearColor(mt,gt,wt,Kt),tt.copy(X))},reset:function(){F=!1,Y=null,tt.set(-1,0,0,0)}}}function n(){let F=!1,X=!1,Y=null,tt=null,mt=null;return{setReversed:function(gt){if(X!==gt){let wt=t.get("EXT_clip_control");X?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);let Kt=mt;mt=null,this.setClear(Kt)}X=gt},getReversed:function(){return X},setTest:function(gt){gt?pt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!F&&(i.depthMask(gt),Y=gt)},setFunc:function(gt){if(X&&(gt=Hg[gt]),tt!==gt){switch(gt){case _c:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=gt}},setLocked:function(gt){F=gt},setClear:function(gt){mt!==gt&&(X&&(gt=1-gt),i.clearDepth(gt),mt=gt)},reset:function(){F=!1,Y=null,tt=null,mt=null,X=!1}}}function s(){let F=!1,X=null,Y=null,tt=null,mt=null,gt=null,wt=null,Kt=null,Me=null;return{setTest:function($t){F||($t?pt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function($t){X!==$t&&!F&&(i.stencilMask($t),X=$t)},setFunc:function($t,un,Dn){(Y!==$t||tt!==un||mt!==Dn)&&(i.stencilFunc($t,un,Dn),Y=$t,tt=un,mt=Dn)},setOp:function($t,un,Dn){(gt!==$t||wt!==un||Kt!==Dn)&&(i.stencilOp($t,un,Dn),gt=$t,wt=un,Kt=Dn)},setLocked:function($t){F=$t},setClear:function($t){Me!==$t&&(i.clearStencil($t),Me=$t)},reset:function(){F=!1,X=null,Y=null,tt=null,mt=null,gt=null,wt=null,Kt=null,Me=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,M=null,y=null,L=null,A=null,R=new Bt(0,0,0),D=0,w=!1,S=null,U=null,j=null,$=null,Q=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,ct=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(K)[1]),et=ct>=1):K.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),et=ct>=2);let xt=null,Mt={},bt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),ee=new we().fromArray(bt),nt=new we().fromArray(Ht);function lt(F,X,Y,tt){let mt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(F,gt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<Y;wt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(X,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(X+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return gt}let Et={};Et[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(bs),T(!1),O(Ah),pt(i.CULL_FACE),B(di);function pt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Dt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function kt(F,X){return d[F]!==X?(i.bindFramebuffer(F,X),d[F]=X,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=X),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=X),!0):!1}function Ft(F,X){let Y=f,tt=!1;if(F){Y=u.get(X),Y===void 0&&(Y=[],u.set(X,Y));let mt=F.textures;if(Y.length!==mt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,wt=mt.length;gt<wt;gt++)Y[gt]=i.COLOR_ATTACHMENT0+gt;Y.length=mt.length,tt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Y)}function ue(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let Yt={[Ii]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[sf]:i.FUNC_REVERSE_SUBTRACT};Yt[rf]=i.MIN,Yt[af]=i.MAX;let de={[of]:i.ZERO,[cf]:i.ONE,[lf]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[gc]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[xf]:i.CONSTANT_ALPHA,[yf]:i.ONE_MINUS_CONSTANT_ALPHA};function B(F,X,Y,tt,mt,gt,wt,Kt,Me,$t){if(F===di){_===!0&&(Dt(i.BLEND),_=!1);return}if(_===!1&&(pt(i.BLEND),_=!0),F!==ef){if(F!==g||$t!==w){if((p!==Ii||y!==Ii)&&(i.blendEquation(i.FUNC_ADD),p=Ii,y=Ii),$t)switch(F){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,M=null,L=null,A=null,R.set(0,0,0),D=0,g=F,w=$t}return}mt=mt||X,gt=gt||Y,wt=wt||tt,(X!==p||mt!==y)&&(i.blendEquationSeparate(Yt[X],Yt[mt]),p=X,y=mt),(Y!==b||tt!==M||gt!==L||wt!==A)&&(i.blendFuncSeparate(de[Y],de[tt],de[gt],de[wt]),b=Y,M=tt,L=gt,A=wt),(Kt.equals(R)===!1||Me!==D)&&(i.blendColor(Kt.r,Kt.g,Kt.b,Me),R.copy(Kt),D=Me),g=F,w=!1}function C(F,X){F.side===He?Dt(i.CULL_FACE):pt(i.CULL_FACE);let Y=F.side===Ye;X&&(Y=!Y),T(Y),F.blending===_s&&F.transparent===!1?B(di):B(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let tt=F.stencilWrite;o.setTest(tt),tt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),G(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function T(F){S!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),S=F)}function O(F){F!==Qd?(pt(i.CULL_FACE),F!==U&&(F===Ah?i.cullFace(i.BACK):F===tf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),U=F}function N(F){F!==j&&(et&&i.lineWidth(F),j=F)}function G(F,X,Y){F?(pt(i.POLYGON_OFFSET_FILL),($!==X||Q!==Y)&&(i.polygonOffset(X,Y),$=X,Q=Y)):Dt(i.POLYGON_OFFSET_FILL)}function H(F){F?pt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function v(F){F===void 0&&(F=i.TEXTURE0+at-1),xt!==F&&(i.activeTexture(F),xt=F)}function x(F,X,Y){Y===void 0&&(xt===null?Y=i.TEXTURE0+at-1:Y=xt);let tt=Mt[Y];tt===void 0&&(tt={type:void 0,texture:void 0},Mt[Y]=tt),(tt.type!==F||tt.texture!==X)&&(xt!==Y&&(i.activeTexture(Y),xt=Y),i.bindTexture(F,X||Et[F]),tt.type=F,tt.texture=X)}function I(){let F=Mt[xt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function V(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function it(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ut(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Nt(F){ee.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ee.copy(F))}function ht(F){nt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),nt.copy(F))}function Pt(F,X){let Y=l.get(X);Y===void 0&&(Y=new WeakMap,l.set(X,Y));let tt=Y.get(F);tt===void 0&&(tt=i.getUniformBlockIndex(X,F.name),Y.set(F,tt))}function Vt(F,X){let tt=l.get(X).get(F);c.get(X)!==tt&&(i.uniformBlockBinding(X,tt,F.__bindingPointIndex),c.set(X,tt))}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},xt=null,Mt={},d={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,b=null,M=null,y=null,L=null,A=null,R=new Bt(0,0,0),D=0,w=!1,S=null,U=null,j=null,$=null,Q=null,ee.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Dt,bindFramebuffer:kt,drawBuffers:Ft,useProgram:ue,setBlending:B,setMaterial:C,setFlipSided:T,setCullFace:O,setLineWidth:N,setPolygonOffset:G,setScissorTest:H,activeTexture:v,bindTexture:x,unbindTexture:I,compressedTexImage2D:V,compressedTexImage3D:W,texImage2D:yt,texImage3D:Tt,updateUBOMapping:Pt,uniformBlockBinding:Vt,texStorage2D:Ut,texStorage3D:rt,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:st,compressedTexSubImage3D:ft,scissor:Nt,viewport:ht,reset:oe}}function Eu(i,t,e,n){let s=Gg(n);switch(e){case qu:return i*t;case Zu:return i*t;case $u:return i*t*2;case Yl:return i*t/s.components*s.byteLength;case Zl:return i*t/s.components*s.byteLength;case Ju:return i*t*2/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case Yu:return i*t*3/s.components*s.byteLength;case xn:return i*t*4/s.components*s.byteLength;case Jl:return i*t*4/s.components*s.byteLength;case ya:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cc:case Ic:return Math.max(i,16)*Math.max(t,8)/4;case Rc:case Pc:return Math.max(i,8)*Math.max(t,8)/2;case Lc:case Dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sa:case $c:case Jc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ju:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kc:case Qc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gg(i){switch(i){case Wn:case Gu:return{byteLength:1,components:1};case or:case Wu:case br:return{byteLength:2,components:1};case Xl:case ql:return{byteLength:2,components:4};case Oi:case Wl:case Rn:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Wg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(v,x){return f?new OffscreenCanvas(v,x):Aa("canvas")}function _(v,x,I){let V=1,W=H(v);if((W.width>I||W.height>I)&&(V=I/Math.max(W.width,W.height)),V<1)if(typeof HTMLImageElement!="undefined"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&v instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&v instanceof ImageBitmap||typeof VideoFrame!="undefined"&&v instanceof VideoFrame){let q=Math.floor(V*W.width),it=Math.floor(V*W.height);d===void 0&&(d=m(q,it));let st=x?m(q,it):d;return st.width=q,st.height=it,st.getContext("2d").drawImage(v,0,0,q,it),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+q+"x"+it+")."),st}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),v;return v}function g(v){return v.generateMipmaps}function p(v){i.generateMipmap(v)}function b(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(v,x,I,V,W=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let q=x;if(x===i.RED&&(I===i.FLOAT&&(q=i.R32F),I===i.HALF_FLOAT&&(q=i.R16F),I===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.R8UI),I===i.UNSIGNED_SHORT&&(q=i.R16UI),I===i.UNSIGNED_INT&&(q=i.R32UI),I===i.BYTE&&(q=i.R8I),I===i.SHORT&&(q=i.R16I),I===i.INT&&(q=i.R32I)),x===i.RG&&(I===i.FLOAT&&(q=i.RG32F),I===i.HALF_FLOAT&&(q=i.RG16F),I===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RG8UI),I===i.UNSIGNED_SHORT&&(q=i.RG16UI),I===i.UNSIGNED_INT&&(q=i.RG32UI),I===i.BYTE&&(q=i.RG8I),I===i.SHORT&&(q=i.RG16I),I===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RGB8UI),I===i.UNSIGNED_SHORT&&(q=i.RGB16UI),I===i.UNSIGNED_INT&&(q=i.RGB32UI),I===i.BYTE&&(q=i.RGB8I),I===i.SHORT&&(q=i.RGB16I),I===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),I===i.UNSIGNED_INT&&(q=i.RGBA32UI),I===i.BYTE&&(q=i.RGBA8I),I===i.SHORT&&(q=i.RGBA16I),I===i.INT&&(q=i.RGBA32I)),x===i.RGB&&I===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){let it=W?lo:jt.getTransfer(V);I===i.FLOAT&&(q=i.RGBA32F),I===i.HALF_FLOAT&&(q=i.RGBA16F),I===i.UNSIGNED_BYTE&&(q=it===ce?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(v,x){let I;return v?x===null||x===Oi||x===Es?I=i.DEPTH24_STENCIL8:x===Rn?I=i.DEPTH32F_STENCIL8:x===or&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Oi||x===Es?I=i.DEPTH_COMPONENT24:x===Rn?I=i.DEPTH_COMPONENT32F:x===or&&(I=i.DEPTH_COMPONENT16),I}function L(v,x){return g(v)===!0||v.isFramebufferTexture&&v.minFilter!==sn&&v.minFilter!==An?Math.log2(Math.max(x.width,x.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?x.mipmaps.length:1}function A(v){let x=v.target;x.removeEventListener("dispose",A),D(x),x.isVideoTexture&&h.delete(x)}function R(v){let x=v.target;x.removeEventListener("dispose",R),S(x)}function D(v){let x=n.get(v);if(x.__webglInit===void 0)return;let I=v.source,V=u.get(I);if(V){let W=V[x.__cacheKey];W.usedTimes--,W.usedTimes===0&&w(v),Object.keys(V).length===0&&u.delete(I)}n.remove(v)}function w(v){let x=n.get(v);i.deleteTexture(x.__webglTexture);let I=v.source,V=u.get(I);delete V[x.__cacheKey],a.memory.textures--}function S(v){let x=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(x.__webglFramebuffer[V]))for(let W=0;W<x.__webglFramebuffer[V].length;W++)i.deleteFramebuffer(x.__webglFramebuffer[V][W]);else i.deleteFramebuffer(x.__webglFramebuffer[V]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[V])}else{if(Array.isArray(x.__webglFramebuffer))for(let V=0;V<x.__webglFramebuffer.length;V++)i.deleteFramebuffer(x.__webglFramebuffer[V]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let V=0;V<x.__webglColorRenderbuffer.length;V++)x.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[V]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let I=v.textures;for(let V=0,W=I.length;V<W;V++){let q=n.get(I[V]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(I[V])}n.remove(v)}let U=0;function j(){U=0}function $(){let v=U;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),U+=1,v}function Q(v){let x=[];return x.push(v.wrapS),x.push(v.wrapT),x.push(v.wrapR||0),x.push(v.magFilter),x.push(v.minFilter),x.push(v.anisotropy),x.push(v.internalFormat),x.push(v.format),x.push(v.type),x.push(v.generateMipmaps),x.push(v.premultiplyAlpha),x.push(v.flipY),x.push(v.unpackAlignment),x.push(v.colorSpace),x.join()}function at(v,x){let I=n.get(v);if(v.isVideoTexture&&N(v),v.isRenderTargetTexture===!1&&v.version>0&&I.__version!==v.version){let V=v.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(I,v,x);return}}e.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+x)}function et(v,x){let I=n.get(v);if(v.version>0&&I.__version!==v.version){nt(I,v,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+x)}function ct(v,x){let I=n.get(v);if(v.version>0&&I.__version!==v.version){nt(I,v,x);return}e.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+x)}function K(v,x){let I=n.get(v);if(v.version>0&&I.__version!==v.version){lt(I,v,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+x)}let xt={[Tc]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[Ac]:i.MIRRORED_REPEAT},Mt={[sn]:i.NEAREST,[Rf]:i.NEAREST_MIPMAP_NEAREST,[Br]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Uo]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},bt={[Lf]:i.NEVER,[kf]:i.ALWAYS,[Df]:i.LESS,[Ku]:i.LEQUAL,[Uf]:i.EQUAL,[Ff]:i.GEQUAL,[Nf]:i.GREATER,[Of]:i.NOTEQUAL};function Ht(v,x){if(x.type===Rn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===An||x.magFilter===Uo||x.magFilter===Br||x.magFilter===Ui||x.minFilter===An||x.minFilter===Uo||x.minFilter===Br||x.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,xt[x.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,xt[x.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,xt[x.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,Mt[x.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,Mt[x.minFilter]),x.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===sn||x.minFilter!==Br&&x.minFilter!==Ui||x.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let I=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(v,x){let I=!1;v.__webglInit===void 0&&(v.__webglInit=!0,x.addEventListener("dispose",A));let V=x.source,W=u.get(V);W===void 0&&(W={},u.set(V,W));let q=Q(x);if(q!==v.__cacheKey){W[q]===void 0&&(W[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),W[q].usedTimes++;let it=W[v.__cacheKey];it!==void 0&&(W[v.__cacheKey].usedTimes--,it.usedTimes===0&&w(x)),v.__cacheKey=q,v.__webglTexture=W[q].texture}return I}function nt(v,x,I){let V=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(V=i.TEXTURE_3D);let W=ee(v,x),q=x.source;e.bindTexture(V,v.__webglTexture,i.TEXTURE0+I);let it=n.get(q);if(q.version!==it.__version||W===!0){e.activeTexture(i.TEXTURE0+I);let st=jt.getPrimaries(jt.workingColorSpace),ft=x.colorSpace===ui?null:jt.getPrimaries(x.colorSpace),Ut=x.colorSpace===ui||st===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let rt=_(x.image,!1,s.maxTextureSize);rt=G(x,rt);let yt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),Nt=M(x.internalFormat,yt,Tt,x.colorSpace,x.isVideoTexture);Ht(V,x);let ht,Pt=x.mipmaps,Vt=x.isVideoTexture!==!0,oe=it.__version===void 0||W===!0,F=q.dataReady,X=L(x,rt);if(x.isDepthTexture)Nt=y(x.format===Ts,x.type),oe&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Nt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Nt,rt.width,rt.height,0,yt,Tt,null));else if(x.isDataTexture)if(Pt.length>0){Vt&&oe&&e.texStorage2D(i.TEXTURE_2D,X,Nt,Pt[0].width,Pt[0].height);for(let Y=0,tt=Pt.length;Y<tt;Y++)ht=Pt[Y],Vt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,ht.width,ht.height,yt,Tt,ht.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,ht.width,ht.height,0,yt,Tt,ht.data);x.generateMipmaps=!1}else Vt?(oe&&e.texStorage2D(i.TEXTURE_2D,X,Nt,rt.width,rt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,yt,Tt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,rt.width,rt.height,0,yt,Tt,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Vt&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,X,Nt,Pt[0].width,Pt[0].height,rt.depth);for(let Y=0,tt=Pt.length;Y<tt;Y++)if(ht=Pt[Y],x.format!==xn)if(yt!==null)if(Vt){if(F)if(x.layerUpdates.size>0){let mt=Eu(ht.width,ht.height,x.format,x.type);for(let gt of x.layerUpdates){let wt=ht.data.subarray(gt*mt/ht.data.BYTES_PER_ELEMENT,(gt+1)*mt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,gt,ht.width,ht.height,1,yt,wt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ht.width,ht.height,rt.depth,yt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,ht.width,ht.height,rt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ht.width,ht.height,rt.depth,yt,Tt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,ht.width,ht.height,rt.depth,0,yt,Tt,ht.data)}else{Vt&&oe&&e.texStorage2D(i.TEXTURE_2D,X,Nt,Pt[0].width,Pt[0].height);for(let Y=0,tt=Pt.length;Y<tt;Y++)ht=Pt[Y],x.format!==xn?yt!==null?Vt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,ht.width,ht.height,yt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Nt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,ht.width,ht.height,yt,Tt,ht.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,ht.width,ht.height,0,yt,Tt,ht.data)}else if(x.isDataArrayTexture)if(Vt){if(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,X,Nt,rt.width,rt.height,rt.depth),F)if(x.layerUpdates.size>0){let Y=Eu(rt.width,rt.height,x.format,x.type);for(let tt of x.layerUpdates){let mt=rt.data.subarray(tt*Y/rt.data.BYTES_PER_ELEMENT,(tt+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,yt,Tt,mt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,yt,Tt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,rt.width,rt.height,rt.depth,0,yt,Tt,rt.data);else if(x.isData3DTexture)Vt?(oe&&e.texStorage3D(i.TEXTURE_3D,X,Nt,rt.width,rt.height,rt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,yt,Tt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,rt.width,rt.height,rt.depth,0,yt,Tt,rt.data);else if(x.isFramebufferTexture){if(oe)if(Vt)e.texStorage2D(i.TEXTURE_2D,X,Nt,rt.width,rt.height);else{let Y=rt.width,tt=rt.height;for(let mt=0;mt<X;mt++)e.texImage2D(i.TEXTURE_2D,mt,Nt,Y,tt,0,yt,Tt,null),Y>>=1,tt>>=1}}else if(Pt.length>0){if(Vt&&oe){let Y=H(Pt[0]);e.texStorage2D(i.TEXTURE_2D,X,Nt,Y.width,Y.height)}for(let Y=0,tt=Pt.length;Y<tt;Y++)ht=Pt[Y],Vt?F&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt,Tt,ht):e.texImage2D(i.TEXTURE_2D,Y,Nt,yt,Tt,ht);x.generateMipmaps=!1}else if(Vt){if(oe){let Y=H(rt);e.texStorage2D(i.TEXTURE_2D,X,Nt,Y.width,Y.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Tt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Nt,yt,Tt,rt);g(x)&&p(V),it.__version=q.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function lt(v,x,I){if(x.image.length!==6)return;let V=ee(v,x),W=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+I);let q=n.get(W);if(W.version!==q.__version||V===!0){e.activeTexture(i.TEXTURE0+I);let it=jt.getPrimaries(jt.workingColorSpace),st=x.colorSpace===ui?null:jt.getPrimaries(x.colorSpace),ft=x.colorSpace===ui||it===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Ut=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,yt=[];for(let tt=0;tt<6;tt++)!Ut&&!rt?yt[tt]=_(x.image[tt],!0,s.maxCubemapSize):yt[tt]=rt?x.image[tt].image:x.image[tt],yt[tt]=G(x,yt[tt]);let Tt=yt[0],Nt=r.convert(x.format,x.colorSpace),ht=r.convert(x.type),Pt=M(x.internalFormat,Nt,ht,x.colorSpace),Vt=x.isVideoTexture!==!0,oe=q.__version===void 0||V===!0,F=W.dataReady,X=L(x,Tt);Ht(i.TEXTURE_CUBE_MAP,x);let Y;if(Ut){Vt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,X,Pt,Tt.width,Tt.height);for(let tt=0;tt<6;tt++){Y=yt[tt].mipmaps;for(let mt=0;mt<Y.length;mt++){let gt=Y[mt];x.format!==xn?Nt!==null?Vt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,gt.width,gt.height,Nt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,Pt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,0,0,gt.width,gt.height,Nt,ht,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt,Pt,gt.width,gt.height,0,Nt,ht,gt.data)}}}else{if(Y=x.mipmaps,Vt&&oe){Y.length>0&&X++;let tt=H(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,X,Pt,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,yt[tt].width,yt[tt].height,Nt,ht,yt[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Pt,yt[tt].width,yt[tt].height,0,Nt,ht,yt[tt].data);for(let mt=0;mt<Y.length;mt++){let wt=Y[mt].image[tt].image;Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,wt.width,wt.height,Nt,ht,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,Pt,wt.width,wt.height,0,Nt,ht,wt.data)}}else{Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Nt,ht,yt[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,Pt,Nt,ht,yt[tt]);for(let mt=0;mt<Y.length;mt++){let gt=Y[mt];Vt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,0,0,Nt,ht,gt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,mt+1,Pt,Nt,ht,gt.image[tt])}}}g(x)&&p(i.TEXTURE_CUBE_MAP),q.__version=W.version,x.onUpdate&&x.onUpdate(x)}v.__version=x.version}function Et(v,x,I,V,W,q){let it=r.convert(I.format,I.colorSpace),st=r.convert(I.type),ft=M(I.internalFormat,it,st,I.colorSpace),Ut=n.get(x),rt=n.get(I);if(rt.__renderTarget=x,!Ut.__hasExternalTextures){let yt=Math.max(1,x.width>>q),Tt=Math.max(1,x.height>>q);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?e.texImage3D(W,q,ft,yt,Tt,x.depth,0,it,st,null):e.texImage2D(W,q,ft,yt,Tt,0,it,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),O(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,W,rt.__webglTexture,0,T(x)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,W,rt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(v,x,I){if(i.bindRenderbuffer(i.RENDERBUFFER,v),x.depthBuffer){let V=x.depthTexture,W=V&&V.isDepthTexture?V.type:null,q=y(x.stencilBuffer,W),it=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=T(x);O(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,q,x.width,x.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,v)}else{let V=x.textures;for(let W=0;W<V.length;W++){let q=V[W],it=r.convert(q.format,q.colorSpace),st=r.convert(q.type),ft=M(q.internalFormat,it,st,q.colorSpace),Ut=T(x);I&&O(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,ft,x.width,x.height):O(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,ft,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ft,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(v,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let V=n.get(x.depthTexture);V.__renderTarget=x,(!V.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),at(x.depthTexture,0);let W=V.__webglTexture,q=T(x);if(x.depthTexture.format===xs)O(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,W,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,W,0);else if(x.depthTexture.format===Ts)O(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,W,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function kt(v){let x=n.get(v),I=v.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==v.depthTexture){let V=v.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),V){let W=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,V.removeEventListener("dispose",W)};V.addEventListener("dispose",W),x.__depthDisposeCallback=W}x.__boundDepthTexture=V}if(v.depthTexture&&!x.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");Dt(x.__webglFramebuffer,v)}else if(I){x.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[V]),x.__webglDepthbuffer[V]===void 0)x.__webglDepthbuffer[V]=i.createRenderbuffer(),pt(x.__webglDepthbuffer[V],v,!1);else{let W=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),pt(x.__webglDepthbuffer,v,!1);else{let V=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,W),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,W)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(v,x,I){let V=n.get(v);x!==void 0&&Et(V.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&kt(v)}function ue(v){let x=v.texture,I=n.get(v),V=n.get(x);v.addEventListener("dispose",R);let W=v.textures,q=v.isWebGLCubeRenderTarget===!0,it=W.length>1;if(it||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=x.version,a.memory.textures++),q){I.__webglFramebuffer=[];for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer[st]=[];for(let ft=0;ft<x.mipmaps.length;ft++)I.__webglFramebuffer[st][ft]=i.createFramebuffer()}else I.__webglFramebuffer[st]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){I.__webglFramebuffer=[];for(let st=0;st<x.mipmaps.length;st++)I.__webglFramebuffer[st]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(it)for(let st=0,ft=W.length;st<ft;st++){let Ut=n.get(W[st]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&O(v)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let st=0;st<W.length;st++){let ft=W[st];I.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[st]);let Ut=r.convert(ft.format,ft.colorSpace),rt=r.convert(ft.type),yt=M(ft.internalFormat,Ut,rt,ft.colorSpace,v.isXRRenderTarget===!0),Tt=T(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,yt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,I.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(I.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,x);for(let st=0;st<6;st++)if(x.mipmaps&&x.mipmaps.length>0)for(let ft=0;ft<x.mipmaps.length;ft++)Et(I.__webglFramebuffer[st][ft],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ft);else Et(I.__webglFramebuffer[st],v,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);g(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let st=0,ft=W.length;st<ft;st++){let Ut=W[st],rt=n.get(Ut);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Ht(i.TEXTURE_2D,Ut),Et(I.__webglFramebuffer,v,Ut,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),g(Ut)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(st=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,V.__webglTexture),Ht(st,x),x.mipmaps&&x.mipmaps.length>0)for(let ft=0;ft<x.mipmaps.length;ft++)Et(I.__webglFramebuffer[ft],v,x,i.COLOR_ATTACHMENT0,st,ft);else Et(I.__webglFramebuffer,v,x,i.COLOR_ATTACHMENT0,st,0);g(x)&&p(st),e.unbindTexture()}v.depthBuffer&&kt(v)}function Yt(v){let x=v.textures;for(let I=0,V=x.length;I<V;I++){let W=x[I];if(g(W)){let q=b(v),it=n.get(W).__webglTexture;e.bindTexture(q,it),p(q),e.unbindTexture()}}}let de=[],B=[];function C(v){if(v.samples>0){if(O(v)===!1){let x=v.textures,I=v.width,V=v.height,W=i.COLOR_BUFFER_BIT,q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(v),st=x.length>1;if(st)for(let ft=0;ft<x.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let ft=0;ft<x.length;ft++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let Ut=n.get(x[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,I,V,0,0,I,V,W,i.NEAREST),c===!0&&(de.length=0,B.length=0,de.push(i.COLOR_ATTACHMENT0+ft),v.depthBuffer&&v.resolveDepthBuffer===!1&&(de.push(q),B.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let ft=0;ft<x.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,it.__webglColorRenderbuffer[ft]);let Ut=n.get(x[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&c){let x=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function T(v){return Math.min(s.maxSamples,v.samples)}function O(v){let x=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function N(v){let x=a.render.frame;h.get(v)!==x&&(h.set(v,x),v.update())}function G(v,x){let I=v.colorSpace,V=v.format,W=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||I!==Ls&&I!==ui&&(jt.getTransfer(I)===ce?(V!==xn||W!==Wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),x}function H(v){return typeof HTMLImageElement!="undefined"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame!="undefined"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=$,this.resetTextureUnits=j,this.setTexture2D=at,this.setTexture2DArray=et,this.setTexture3D=ct,this.setTextureCube=K,this.rebindTextures=Ft,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=C,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=O}function Xg(i,t){function e(n,s=ui){let r,a=jt.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===Xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ql)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===Wl)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===br)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===xn)return i.RGBA;if(n===Zu)return i.LUMINANCE;if(n===$u)return i.LUMINANCE_ALPHA;if(n===xs)return i.DEPTH_COMPONENT;if(n===Ts)return i.DEPTH_STENCIL;if(n===Yl)return i.RED;if(n===Zl)return i.RED_INTEGER;if(n===Ju)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===ya||n===va||n===Ma||n===ba)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rc||n===Cc||n===Pc||n===Ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lc||n===Dc||n===Uc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lc||n===Dc)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nc||n===Oc||n===Fc||n===kc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===$c||n===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===jc||n===Kc||n===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ml=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Te=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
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

}`,gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:Yg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_l=class extends Xn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,_=new gl,g=e.getContextAttributes(),p=null,b=null,M=[],y=[],L=new dt,A=null,R=new Xe;R.viewport=new we;let D=new Xe;D.viewport=new we;let w=[R,D],S=new ml,U=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let lt=M[nt];return lt===void 0&&(lt=new sr,M[nt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(nt){let lt=M[nt];return lt===void 0&&(lt=new sr,M[nt]=lt),lt.getGripSpace()},this.getHand=function(nt){let lt=M[nt];return lt===void 0&&(lt=new sr,M[nt]=lt),lt.getHandSpace()};function $(nt){let lt=y.indexOf(nt.inputSource);if(lt===-1)return;let Et=M[lt];Et!==void 0&&(Et.update(nt.inputSource,nt.frame,l||a),Et.dispatchEvent({type:nt.type,data:nt.inputSource}))}function Q(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",at);for(let nt=0;nt<M.length;nt++){let lt=y[nt];lt!==null&&(y[nt]=null,M[nt].disconnect(lt))}U=null,j=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,b=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let lt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new qn(f.framebufferWidth,f.framebufferHeight,{format:xn,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let lt=null,Et=null,pt=null;g.depth&&(pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=g.stencil?Ts:xs,Et=g.stencil?Es:Oi);let Dt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new qn(u.textureWidth,u.textureHeight,{format:xn,type:Wn,depthTexture:new Fa(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ee.setContext(s),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function at(nt){for(let lt=0;lt<nt.removed.length;lt++){let Et=nt.removed[lt],pt=y.indexOf(Et);pt>=0&&(y[pt]=null,M[pt].disconnect(Et))}for(let lt=0;lt<nt.added.length;lt++){let Et=nt.added[lt],pt=y.indexOf(Et);if(pt===-1){for(let kt=0;kt<M.length;kt++)if(kt>=y.length){y.push(Et),pt=kt;break}else if(y[kt]===null){y[kt]=Et,pt=kt;break}if(pt===-1)break}let Dt=M[pt];Dt&&Dt.connect(Et)}}let et=new P,ct=new P;function K(nt,lt,Et){et.setFromMatrixPosition(lt.matrixWorld),ct.setFromMatrixPosition(Et.matrixWorld);let pt=et.distanceTo(ct),Dt=lt.projectionMatrix.elements,kt=Et.projectionMatrix.elements,Ft=Dt[14]/(Dt[10]-1),ue=Dt[14]/(Dt[10]+1),Yt=(Dt[9]+1)/Dt[5],de=(Dt[9]-1)/Dt[5],B=(Dt[8]-1)/Dt[0],C=(kt[8]+1)/kt[0],T=Ft*B,O=Ft*C,N=pt/(-B+C),G=N*-B;if(lt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(G),nt.translateZ(N),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Dt[10]===-1)nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let H=Ft+N,v=ue+N,x=T-G,I=O+(pt-G),V=Yt*ue/v*H,W=de*ue/v*H;nt.projectionMatrix.makePerspective(x,I,V,W,H,v),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function xt(nt,lt){lt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(lt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let lt=nt.near,Et=nt.far;_.texture!==null&&(_.depthNear>0&&(lt=_.depthNear),_.depthFar>0&&(Et=_.depthFar)),S.near=D.near=R.near=lt,S.far=D.far=R.far=Et,(U!==S.near||j!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),U=S.near,j=S.far),R.layers.mask=nt.layers.mask|2,D.layers.mask=nt.layers.mask|4,S.layers.mask=R.layers.mask|D.layers.mask;let pt=nt.parent,Dt=S.cameras;xt(S,pt);for(let kt=0;kt<Dt.length;kt++)xt(Dt[kt],pt);Dt.length===2?K(S,R,D):S.projectionMatrix.copy(R.projectionMatrix),Mt(nt,S,pt)};function Mt(nt,lt,Et){Et===null?nt.matrix.copy(lt.matrixWorld):(nt.matrix.copy(Et.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(lt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(lt.projectionMatrix),nt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=cr*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(nt){c=nt,u!==null&&(u.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let bt=null;function Ht(nt,lt){if(h=lt.getViewerPose(l||a),m=lt,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let pt=!1;Et.length!==S.cameras.length&&(S.cameras.length=0,pt=!0);for(let kt=0;kt<Et.length;kt++){let Ft=Et[kt],ue=null;if(f!==null)ue=f.getViewport(Ft);else{let de=d.getViewSubImage(u,Ft);ue=de.viewport,kt===0&&(t.setRenderTargetTextures(b,de.colorTexture,u.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(b))}let Yt=w[kt];Yt===void 0&&(Yt=new Xe,Yt.layers.enable(kt),Yt.viewport=new we,w[kt]=Yt),Yt.matrix.fromArray(Ft.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Ft.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),kt===0&&(S.matrix.copy(Yt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),pt===!0&&S.cameras.push(Yt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let kt=d.getDepthInformation(Et[0]);kt&&kt.isValid&&kt.texture&&_.init(t,kt,s.renderState)}}for(let Et=0;Et<M.length;Et++){let pt=y[Et],Dt=M[Et];pt!==null&&Dt!==void 0&&Dt.update(pt,lt,l||a)}bt&&bt(nt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let ee=new id;ee.setAnimationLoop(Ht),this.setAnimationLoop=function(nt){bt=nt},this.dispose=function(){}}},Ci=new vn,$g=new fe;function Jg(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,nd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,b,M):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ye&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ye&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,y=b.envMapRotation;M&&(g.envMap.value=M,Ci.copy(y),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),g.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(Ci)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=M*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function l(b,M){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let L=M.program;n.updateUBOMapping(b,L);let A=t.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),L=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let M=s[b.id],y=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,R=y.length;A<R;A++){let D=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,S=D.length;w<S;w++){let U=D[w];if(f(U,A,w,L)===!0){let j=U.__offset,$=Array.isArray(U.value)?U.value:[U.value],Q=0;for(let at=0;at<$.length;at++){let et=$[at],ct=_(et);typeof et=="number"||typeof et=="boolean"?(U.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,j+Q,U.__data)):et.isMatrix3?(U.__data[0]=et.elements[0],U.__data[1]=et.elements[1],U.__data[2]=et.elements[2],U.__data[3]=0,U.__data[4]=et.elements[3],U.__data[5]=et.elements[4],U.__data[6]=et.elements[5],U.__data[7]=0,U.__data[8]=et.elements[6],U.__data[9]=et.elements[7],U.__data[10]=et.elements[8],U.__data[11]=0):(et.toArray(U.__data,Q),Q+=ct.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,M,y,L){let A=b.value,R=M+"_"+y;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{let D=L[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return L[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function m(b){let M=b.uniforms,y=0,L=16;for(let R=0,D=M.length;R<D;R++){let w=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,U=w.length;S<U;S++){let j=w[S],$=Array.isArray(j.value)?j.value:[j.value];for(let Q=0,at=$.length;Q<at;Q++){let et=$[Q],ct=_(et),K=y%L,xt=K%ct.boundary,Mt=K+xt;y+=xt,Mt!==0&&L-Mt<ct.storage&&(y+=L-Mt),j.__data=new Float32Array(ct.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=y,y+=ct.storage}}}let A=y%L;return A>0&&(y+=L-A),b.__size=y,b.__cache={},this}function _(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function g(b){let M=b.target;M.removeEventListener("dispose",g);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ka=class{constructor(t={}){let{canvas:e=ep(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=fi,this.toneMappingExposure=1;let y=this,L=!1,A=0,R=0,D=null,w=-1,S=null,U=new we,j=new we,$=null,Q=new Bt(0),at=0,et=e.width,ct=e.height,K=1,xt=null,Mt=null,bt=new we(0,0,et,ct),Ht=new we(0,0,et,ct),ee=!1,nt=new lr,lt=!1,Et=!1,pt=new fe,Dt=new fe,kt=new P,Ft=new we,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function de(){return D===null?K:1}let B=n;function C(E,k){return e.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zl}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),B===null){let k="webgl2";if(B=C(k,E),B===null)throw C(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let T,O,N,G,H,v,x,I,V,W,q,it,st,ft,Ut,rt,yt,Tt,Nt,ht,Pt,Vt,oe,F;function X(){T=new f1(B),T.init(),Vt=new Xg(B,T),O=new o1(B,T,t,Vt),N=new Vg(B,T),O.reverseDepthBuffer&&u&&N.buffers.depth.setReversed(!0),G=new g1(B),H=new Cg,v=new Wg(B,T,N,H,O,Vt,G),x=new l1(y),I=new d1(y),V=new Sp(B),oe=new r1(B,V),W=new p1(B,V,G,oe),q=new x1(B,W,V,G),Nt=new _1(B,O,v),rt=new c1(H),it=new Rg(y,x,I,T,O,oe,rt),st=new Jg(y,H),ft=new Ig,Ut=new Fg(T),Tt=new s1(y,x,I,N,q,f,c),yt=new zg(y,q,O),F=new jg(B,G,O,N),ht=new a1(B,T,G),Pt=new m1(B,T,G),G.programs=it.programs,y.capabilities=O,y.extensions=T,y.properties=H,y.renderLists=ft,y.shadowMap=yt,y.state=N,y.info=G}X();let Y=new _l(y,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=T.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=T.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(E){E!==void 0&&(K=E,this.setSize(et,ct,!1))},this.getSize=function(E){return E.set(et,ct)},this.setSize=function(E,k,Z=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=E,ct=k,e.width=Math.floor(E*K),e.height=Math.floor(k*K),Z===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(et*K,ct*K).floor()},this.setDrawingBufferSize=function(E,k,Z){et=E,ct=k,K=Z,e.width=Math.floor(E*Z),e.height=Math.floor(k*Z),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(U)},this.getViewport=function(E){return E.copy(bt)},this.setViewport=function(E,k,Z,J){E.isVector4?bt.set(E.x,E.y,E.z,E.w):bt.set(E,k,Z,J),N.viewport(U.copy(bt).multiplyScalar(K).round())},this.getScissor=function(E){return E.copy(Ht)},this.setScissor=function(E,k,Z,J){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,k,Z,J),N.scissor(j.copy(Ht).multiplyScalar(K).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(E){N.setScissorTest(ee=E)},this.setOpaqueSort=function(E){xt=E},this.setTransparentSort=function(E){Mt=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(E=!0,k=!0,Z=!0){let J=0;if(E){let z=!1;if(D!==null){let ut=D.texture.format;z=ut===Jl||ut===$l||ut===Zl}if(z){let ut=D.texture.type,vt=ut===Wn||ut===Oi||ut===or||ut===Es||ut===Xl||ut===ql,At=Tt.getClearColor(),Rt=Tt.getClearAlpha(),zt=At.r,Gt=At.g,Ct=At.b;vt?(m[0]=zt,m[1]=Gt,m[2]=Ct,m[3]=Rt,B.clearBufferuiv(B.COLOR,0,m)):(_[0]=zt,_[1]=Gt,_[2]=Ct,_[3]=Rt,B.clearBufferiv(B.COLOR,0,_))}else J|=B.COLOR_BUFFER_BIT}k&&(J|=B.DEPTH_BUFFER_BIT),Z&&(J|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),ft.dispose(),Ut.dispose(),H.dispose(),x.dispose(),I.dispose(),q.dispose(),oe.dispose(),F.dispose(),it.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",yh),Y.removeEventListener("sessionend",vh),Si.stop()};function tt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let E=G.autoReset,k=yt.enabled,Z=yt.autoUpdate,J=yt.needsUpdate,z=yt.type;X(),G.autoReset=E,yt.enabled=k,yt.autoUpdate=Z,yt.needsUpdate=J,yt.type=z}function gt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function wt(E){let k=E.target;k.removeEventListener("dispose",wt),Kt(k)}function Kt(E){Me(E),H.remove(E)}function Me(E){let k=H.get(E).programs;k!==void 0&&(k.forEach(function(Z){it.releaseProgram(Z)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Z,J,z,ut){k===null&&(k=ue);let vt=z.isMesh&&z.matrixWorld.determinant()<0,At=Jd(E,k,Z,J,z);N.setMaterial(J,vt);let Rt=Z.index,zt=1;if(J.wireframe===!0){if(Rt=W.getWireframeAttribute(Z),Rt===void 0)return;zt=2}let Gt=Z.drawRange,Ct=Z.attributes.position,Qt=Gt.start*zt,pe=(Gt.start+Gt.count)*zt;ut!==null&&(Qt=Math.max(Qt,ut.start*zt),pe=Math.min(pe,(ut.start+ut.count)*zt)),Rt!==null?(Qt=Math.max(Qt,0),pe=Math.min(pe,Rt.count)):Ct!=null&&(Qt=Math.max(Qt,0),pe=Math.min(pe,Ct.count));let me=pe-Qt;if(me<0||me===1/0)return;oe.setup(z,J,At,Z,Rt);let qe,ie=ht;if(Rt!==null&&(qe=V.get(Rt),ie=Pt,ie.setIndex(qe)),z.isMesh)J.wireframe===!0?(N.setLineWidth(J.wireframeLinewidth*de()),ie.setMode(B.LINES)):ie.setMode(B.TRIANGLES);else if(z.isLine){let It=J.linewidth;It===void 0&&(It=1),N.setLineWidth(It*de()),z.isLineSegments?ie.setMode(B.LINES):z.isLineLoop?ie.setMode(B.LINE_LOOP):ie.setMode(B.LINE_STRIP)}else z.isPoints?ie.setMode(B.POINTS):z.isSprite&&ie.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)ie.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(T.get("WEBGL_multi_draw"))ie.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let It=z._multiDrawStarts,Un=z._multiDrawCounts,se=z._multiDrawCount,dn=Rt?V.get(Rt).bytesPerElement:1,$i=H.get(J).currentProgram.getUniforms();for(let tn=0;tn<se;tn++)$i.setValue(B,"_gl_DrawID",tn),ie.render(It[tn]/dn,Un[tn])}else if(z.isInstancedMesh)ie.renderInstances(Qt,me,z.count);else if(Z.isInstancedBufferGeometry){let It=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Un=Math.min(Z.instanceCount,It);ie.renderInstances(Qt,me,Un)}else ie.render(Qt,me)};function $t(E,k,Z){E.transparent===!0&&E.side===He&&E.forceSinglePass===!1?(E.side=Ye,E.needsUpdate=!0,kr(E,k,Z),E.side=pi,E.needsUpdate=!0,kr(E,k,Z),E.side=He):kr(E,k,Z)}this.compile=function(E,k,Z=null){Z===null&&(Z=E),p=Ut.get(Z),p.init(k),M.push(p),Z.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==Z&&E.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let J=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ut=z.material;if(ut)if(Array.isArray(ut))for(let vt=0;vt<ut.length;vt++){let At=ut[vt];$t(At,Z,z),J.add(At)}else $t(ut,Z,z),J.add(ut)}),M.pop(),p=null,J},this.compileAsync=function(E,k,Z=null){let J=this.compile(E,k,Z);return new Promise(z=>{function ut(){if(J.forEach(function(vt){H.get(vt).currentProgram.isReady()&&J.delete(vt)}),J.size===0){z(E);return}setTimeout(ut,10)}T.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let un=null;function Dn(E){un&&un(E)}function yh(){Si.stop()}function vh(){Si.start()}let Si=new id;Si.setAnimationLoop(Dn),typeof self!="undefined"&&Si.setContext(self),this.setAnimationLoop=function(E){un=E,Y.setAnimationLoop(E),E===null?Si.stop():Si.start()},Y.addEventListener("sessionstart",yh),Y.addEventListener("sessionend",vh),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,k,D),p=Ut.get(E,M.length),p.init(k),M.push(p),Dt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),nt.setFromProjectionMatrix(Dt),Et=this.localClippingEnabled,lt=rt.init(this.clippingPlanes,Et),g=ft.get(E,b.length),g.init(),b.push(g),Y.enabled===!0&&Y.isPresenting===!0){let ut=y.xr.getDepthSensingMesh();ut!==null&&Do(ut,k,-1/0,y.sortObjects)}Do(E,k,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(xt,Mt),Yt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Yt&&Tt.addToRenderList(g,E),this.info.render.frame++,lt===!0&&rt.beginShadows();let Z=p.state.shadowsArray;yt.render(Z,E,k),lt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,z=g.transmissive;if(p.setupLights(),k.isArrayCamera){let ut=k.cameras;if(z.length>0)for(let vt=0,At=ut.length;vt<At;vt++){let Rt=ut[vt];bh(J,z,E,Rt)}Yt&&Tt.render(E);for(let vt=0,At=ut.length;vt<At;vt++){let Rt=ut[vt];Mh(g,E,Rt,Rt.viewport)}}else z.length>0&&bh(J,z,E,k),Yt&&Tt.render(E),Mh(g,E,k);D!==null&&(v.updateMultisampleRenderTarget(D),v.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(y,E,k),oe.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],lt===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Do(E,k,Z,J){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||nt.intersectsSprite(E)){J&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Dt);let vt=q.update(E),At=E.material;At.visible&&g.push(E,vt,At,Z,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||nt.intersectsObject(E))){let vt=q.update(E),At=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ft.copy(vt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(Dt)),Array.isArray(At)){let Rt=vt.groups;for(let zt=0,Gt=Rt.length;zt<Gt;zt++){let Ct=Rt[zt],Qt=At[Ct.materialIndex];Qt&&Qt.visible&&g.push(E,vt,Qt,Z,Ft.z,Ct)}}else At.visible&&g.push(E,vt,At,Z,Ft.z,null)}}let ut=E.children;for(let vt=0,At=ut.length;vt<At;vt++)Do(ut[vt],k,Z,J)}function Mh(E,k,Z,J){let z=E.opaque,ut=E.transmissive,vt=E.transparent;p.setupLightsView(Z),lt===!0&&rt.setGlobalState(y.clippingPlanes,Z),J&&N.viewport(U.copy(J)),z.length>0&&Fr(z,k,Z),ut.length>0&&Fr(ut,k,Z),vt.length>0&&Fr(vt,k,Z),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function bh(E,k,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new qn(1,1,{generateMipmaps:!0,type:T.has("EXT_color_buffer_half_float")||T.has("EXT_color_buffer_float")?br:Wn,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));let ut=p.state.transmissionRenderTarget[J.id],vt=J.viewport||U;ut.setSize(vt.z,vt.w);let At=y.getRenderTarget();y.setRenderTarget(ut),y.getClearColor(Q),at=y.getClearAlpha(),at<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&Tt.render(Z);let Rt=y.toneMapping;y.toneMapping=fi;let zt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),lt===!0&&rt.setGlobalState(y.clippingPlanes,J),Fr(E,Z,J),v.updateMultisampleRenderTarget(ut),v.updateRenderTargetMipmap(ut),T.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Ct=0,Qt=k.length;Ct<Qt;Ct++){let pe=k[Ct],me=pe.object,qe=pe.geometry,ie=pe.material,It=pe.group;if(ie.side===He&&me.layers.test(J.layers)){let Un=ie.side;ie.side=Ye,ie.needsUpdate=!0,Sh(me,Z,J,qe,ie,It),ie.side=Un,ie.needsUpdate=!0,Gt=!0}}Gt===!0&&(v.updateMultisampleRenderTarget(ut),v.updateRenderTargetMipmap(ut))}y.setRenderTarget(At),y.setClearColor(Q,at),zt!==void 0&&(J.viewport=zt),y.toneMapping=Rt}function Fr(E,k,Z){let J=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ut=E.length;z<ut;z++){let vt=E[z],At=vt.object,Rt=vt.geometry,zt=J===null?vt.material:J,Gt=vt.group;At.layers.test(Z.layers)&&Sh(At,k,Z,Rt,zt,Gt)}}function Sh(E,k,Z,J,z,ut){E.onBeforeRender(y,k,Z,J,z,ut),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(y,k,Z,J,E,ut),z.transparent===!0&&z.side===He&&z.forceSinglePass===!1?(z.side=Ye,z.needsUpdate=!0,y.renderBufferDirect(Z,k,J,z,E,ut),z.side=pi,z.needsUpdate=!0,y.renderBufferDirect(Z,k,J,z,E,ut),z.side=He):y.renderBufferDirect(Z,k,J,z,E,ut),E.onAfterRender(y,k,Z,J,z,ut)}function kr(E,k,Z){k.isScene!==!0&&(k=ue);let J=H.get(E),z=p.state.lights,ut=p.state.shadowsArray,vt=z.state.version,At=it.getParameters(E,z.state,ut,k,Z),Rt=it.getProgramCacheKey(At),zt=J.programs;J.environment=E.isMeshStandardMaterial?k.environment:null,J.fog=k.fog,J.envMap=(E.isMeshStandardMaterial?I:x).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",wt),zt=new Map,J.programs=zt);let Gt=zt.get(Rt);if(Gt!==void 0){if(J.currentProgram===Gt&&J.lightsStateVersion===vt)return Eh(E,At),Gt}else At.uniforms=it.getUniforms(E),E.onBeforeCompile(At,y),Gt=it.acquireProgram(At,Rt),zt.set(Rt,Gt),J.uniforms=At.uniforms;let Ct=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),Eh(E,At),J.needsLights=Kd(E),J.lightsStateVersion=vt,J.needsLights&&(Ct.ambientLightColor.value=z.state.ambient,Ct.lightProbe.value=z.state.probe,Ct.directionalLights.value=z.state.directional,Ct.directionalLightShadows.value=z.state.directionalShadow,Ct.spotLights.value=z.state.spot,Ct.spotLightShadows.value=z.state.spotShadow,Ct.rectAreaLights.value=z.state.rectArea,Ct.ltc_1.value=z.state.rectAreaLTC1,Ct.ltc_2.value=z.state.rectAreaLTC2,Ct.pointLights.value=z.state.point,Ct.pointLightShadows.value=z.state.pointShadow,Ct.hemisphereLights.value=z.state.hemi,Ct.directionalShadowMap.value=z.state.directionalShadowMap,Ct.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ct.spotShadowMap.value=z.state.spotShadowMap,Ct.spotLightMatrix.value=z.state.spotLightMatrix,Ct.spotLightMap.value=z.state.spotLightMap,Ct.pointShadowMap.value=z.state.pointShadowMap,Ct.pointShadowMatrix.value=z.state.pointShadowMatrix),J.currentProgram=Gt,J.uniformsList=null,Gt}function wh(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Ms.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Eh(E,k){let Z=H.get(E);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Jd(E,k,Z,J,z){k.isScene!==!0&&(k=ue),v.resetTextureUnits();let ut=k.fog,vt=J.isMeshStandardMaterial?k.environment:null,At=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ls,Rt=(J.isMeshStandardMaterial?I:x).get(J.envMap||vt),zt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Gt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ct=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,pe=!!Z.morphAttributes.color,me=fi;J.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(me=y.toneMapping);let qe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ie=qe!==void 0?qe.length:0,It=H.get(J),Un=p.state.lights;if(lt===!0&&(Et===!0||E!==S)){let an=E===S&&J.id===w;rt.setState(J,E,an)}let se=!1;J.version===It.__version?(It.needsLights&&It.lightsStateVersion!==Un.state.version||It.outputColorSpace!==At||z.isBatchedMesh&&It.batching===!1||!z.isBatchedMesh&&It.batching===!0||z.isBatchedMesh&&It.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&It.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&It.instancing===!1||!z.isInstancedMesh&&It.instancing===!0||z.isSkinnedMesh&&It.skinning===!1||!z.isSkinnedMesh&&It.skinning===!0||z.isInstancedMesh&&It.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&It.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&It.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&It.instancingMorph===!1&&z.morphTexture!==null||It.envMap!==Rt||J.fog===!0&&It.fog!==ut||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==rt.numPlanes||It.numIntersection!==rt.numIntersection)||It.vertexAlphas!==zt||It.vertexTangents!==Gt||It.morphTargets!==Ct||It.morphNormals!==Qt||It.morphColors!==pe||It.toneMapping!==me||It.morphTargetsCount!==ie)&&(se=!0):(se=!0,It.__version=J.version);let dn=It.currentProgram;se===!0&&(dn=kr(J,k,z));let $i=!1,tn=!1,Gs=!1,ge=dn.getUniforms(),En=It.uniforms;if(N.useProgram(dn.program)&&($i=!0,tn=!0,Gs=!0),J.id!==w&&(w=J.id,tn=!0),$i||S!==E){N.buffers.depth.getReversed()?(pt.copy(E.projectionMatrix),ip(pt),sp(pt),ge.setValue(B,"projectionMatrix",pt)):ge.setValue(B,"projectionMatrix",E.projectionMatrix),ge.setValue(B,"viewMatrix",E.matrixWorldInverse);let ii=ge.map.cameraPosition;ii!==void 0&&ii.setValue(B,kt.setFromMatrixPosition(E.matrixWorld)),O.logarithmicDepthBuffer&&ge.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ge.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,tn=!0,Gs=!0)}if(z.isSkinnedMesh){ge.setOptional(B,z,"bindMatrix"),ge.setOptional(B,z,"bindMatrixInverse");let an=z.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ge.setValue(B,"boneTexture",an.boneTexture,v))}z.isBatchedMesh&&(ge.setOptional(B,z,"batchingTexture"),ge.setValue(B,"batchingTexture",z._matricesTexture,v),ge.setOptional(B,z,"batchingIdTexture"),ge.setValue(B,"batchingIdTexture",z._indirectTexture,v),ge.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null&&ge.setValue(B,"batchingColorTexture",z._colorsTexture,v));let Ws=Z.morphAttributes;if((Ws.position!==void 0||Ws.normal!==void 0||Ws.color!==void 0)&&Nt.update(z,Z,dn),(tn||It.receiveShadow!==z.receiveShadow)&&(It.receiveShadow=z.receiveShadow,ge.setValue(B,"receiveShadow",z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(En.envMap.value=Rt,En.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&k.environment!==null&&(En.envMapIntensity.value=k.environmentIntensity),tn&&(ge.setValue(B,"toneMappingExposure",y.toneMappingExposure),It.needsLights&&jd(En,Gs),ut&&J.fog===!0&&st.refreshFogUniforms(En,ut),st.refreshMaterialUniforms(En,J,K,ct,p.state.transmissionRenderTarget[E.id]),Ms.upload(B,wh(It),En,v)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ms.upload(B,wh(It),En,v),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ge.setValue(B,"center",z.center),ge.setValue(B,"modelViewMatrix",z.modelViewMatrix),ge.setValue(B,"normalMatrix",z.normalMatrix),ge.setValue(B,"modelMatrix",z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let an=J.uniformsGroups;for(let ii=0,si=an.length;ii<si;ii++){let Th=an[ii];F.update(Th,dn),F.bind(Th,dn)}}return dn}function jd(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Kd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,k,Z){H.get(E.texture).__webglTexture=k,H.get(E.depthTexture).__webglTexture=Z;let J=H.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||T.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let Z=H.get(E);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Z=0){D=E,A=k,R=Z;let J=!0,z=null,ut=!1,vt=!1;if(E){let Rt=H.get(E);if(Rt.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(B.FRAMEBUFFER,null),J=!1;else if(Rt.__webglFramebuffer===void 0)v.setupRenderTarget(E);else if(Rt.__hasExternalTextures)v.rebindTextures(E,H.get(E.texture).__webglTexture,H.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ct=E.depthTexture;if(Rt.__boundDepthTexture!==Ct){if(Ct!==null&&H.has(Ct)&&(E.width!==Ct.image.width||E.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(E)}}let zt=E.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(vt=!0);let Gt=H.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?z=Gt[k][Z]:z=Gt[k],ut=!0):E.samples>0&&v.useMultisampledRTT(E)===!1?z=H.get(E).__webglMultisampledFramebuffer:Array.isArray(Gt)?z=Gt[Z]:z=Gt,U.copy(E.viewport),j.copy(E.scissor),$=E.scissorTest}else U.copy(bt).multiplyScalar(K).floor(),j.copy(Ht).multiplyScalar(K).floor(),$=ee;if(N.bindFramebuffer(B.FRAMEBUFFER,z)&&J&&N.drawBuffers(E,z),N.viewport(U),N.scissor(j),N.setScissorTest($),ut){let Rt=H.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Rt.__webglTexture,Z)}else if(vt){let Rt=H.get(E.texture),zt=k||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,Z||0,zt)}w=-1},this.readRenderTargetPixels=function(E,k,Z,J,z,ut,vt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=H.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){N.bindFramebuffer(B.FRAMEBUFFER,At);try{let Rt=E.texture,zt=Rt.format,Gt=Rt.type;if(!O.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!O.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-J&&Z>=0&&Z<=E.height-z&&B.readPixels(k,Z,J,z,Vt.convert(zt),Vt.convert(Gt),ut)}finally{let Rt=D!==null?H.get(D).__webglFramebuffer:null;N.bindFramebuffer(B.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,k,Z,J,z,ut,vt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=H.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(At=At[vt]),At){let Rt=E.texture,zt=Rt.format,Gt=Rt.type;if(!O.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-J&&Z>=0&&Z<=E.height-z){N.bindFramebuffer(B.FRAMEBUFFER,At);let Ct=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ct),B.bufferData(B.PIXEL_PACK_BUFFER,ut.byteLength,B.STREAM_READ),B.readPixels(k,Z,J,z,Vt.convert(zt),Vt.convert(Gt),0);let Qt=D!==null?H.get(D).__webglFramebuffer:null;N.bindFramebuffer(B.FRAMEBUFFER,Qt);let pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await np(B,pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ct),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ut),B.deleteBuffer(Ct),B.deleteSync(pe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,Z=0){E.isTexture!==!0&&(er("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);let J=Math.pow(2,-Z),z=Math.floor(E.image.width*J),ut=Math.floor(E.image.height*J),vt=k!==null?k.x:0,At=k!==null?k.y:0;v.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,vt,At,z,ut),N.unbindTexture()},this.copyTextureToTexture=function(E,k,Z=null,J=null,z=0){E.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],k=arguments[2],z=arguments[3]||0,Z=null);let ut,vt,At,Rt,zt,Gt,Ct,Qt,pe,me=E.isCompressedTexture?E.mipmaps[z]:E.image;Z!==null?(ut=Z.max.x-Z.min.x,vt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Rt=Z.min.x,zt=Z.min.y,Gt=Z.isBox3?Z.min.z:0):(ut=me.width,vt=me.height,At=me.depth||1,Rt=0,zt=0,Gt=0),J!==null?(Ct=J.x,Qt=J.y,pe=J.z):(Ct=0,Qt=0,pe=0);let qe=Vt.convert(k.format),ie=Vt.convert(k.type),It;k.isData3DTexture?(v.setTexture3D(k,0),It=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(v.setTexture2DArray(k,0),It=B.TEXTURE_2D_ARRAY):(v.setTexture2D(k,0),It=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let Un=B.getParameter(B.UNPACK_ROW_LENGTH),se=B.getParameter(B.UNPACK_IMAGE_HEIGHT),dn=B.getParameter(B.UNPACK_SKIP_PIXELS),$i=B.getParameter(B.UNPACK_SKIP_ROWS),tn=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,me.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,me.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Rt),B.pixelStorei(B.UNPACK_SKIP_ROWS,zt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Gt);let Gs=E.isDataArrayTexture||E.isData3DTexture,ge=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let En=H.get(E),Ws=H.get(k),an=H.get(En.__renderTarget),ii=H.get(Ws.__renderTarget);N.bindFramebuffer(B.READ_FRAMEBUFFER,an.__webglFramebuffer),N.bindFramebuffer(B.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<At;si++)Gs&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(E).__webglTexture,z,Gt+si),E.isDepthTexture?(ge&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(k).__webglTexture,z,pe+si),B.blitFramebuffer(Rt,zt,ut,vt,Ct,Qt,ut,vt,B.DEPTH_BUFFER_BIT,B.NEAREST)):ge?B.copyTexSubImage3D(It,z,Ct,Qt,pe+si,Rt,zt,ut,vt):B.copyTexSubImage2D(It,z,Ct,Qt,pe+si,Rt,zt,ut,vt);N.bindFramebuffer(B.READ_FRAMEBUFFER,null),N.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ge?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(It,z,Ct,Qt,pe,ut,vt,At,qe,ie,me.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(It,z,Ct,Qt,pe,ut,vt,At,qe,me.data):B.texSubImage3D(It,z,Ct,Qt,pe,ut,vt,At,qe,ie,me):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,z,Ct,Qt,ut,vt,qe,ie,me.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,z,Ct,Qt,me.width,me.height,qe,me.data):B.texSubImage2D(B.TEXTURE_2D,z,Ct,Qt,ut,vt,qe,ie,me);B.pixelStorei(B.UNPACK_ROW_LENGTH,Un),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,se),B.pixelStorei(B.UNPACK_SKIP_PIXELS,dn),B.pixelStorei(B.UNPACK_SKIP_ROWS,$i),B.pixelStorei(B.UNPACK_SKIP_IMAGES,tn),z===0&&k.generateMipmaps&&B.generateMipmap(It),N.unbindTexture()},this.copyTextureToTexture3D=function(E,k,Z=null,J=null,z=0){return E.isTexture!==!0&&(er("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,E=arguments[2],k=arguments[3],z=arguments[4]||0),er('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,Z,J,z)},this.initRenderTarget=function(E){H.get(E).__webglFramebuffer===void 0&&v.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?v.setTextureCube(E,0):E.isData3DTexture?v.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?v.setTexture2DArray(E,0):v.setTexture2D(E,0),N.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,N.reset(),oe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}},Ba=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var za=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=Cn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ve=new P,hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_n(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ur=class extends Pn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hs,$s=new P,us=new P,ds=new P,fs=new dt,Js=new dt,cd=new fe,aa=new P,js=new P,oa=new P,Tu=new dt,cc=new dt,Au=new dt,Va=class extends Re{constructor(t=new ur){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ha(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new hr(n,3,0,!1)),hs.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new dt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-ds.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ca(aa.set(-.5,-.5,0),ds,a,us,s,r),ca(js.set(.5,-.5,0),ds,a,us,s,r),ca(oa.set(.5,.5,0),ds,a,us,s,r),Tu.set(0,0),cc.set(1,0),Au.set(1,1);let o=t.ray.intersectTriangle(aa,js,oa,!1,$s);if(o===null&&(ca(js.set(-.5,.5,0),ds,a,us,s,r),cc.set(0,1),o=t.ray.intersectTriangle(aa,oa,js,!1,$s),o===null))return;let c=t.ray.origin.distanceTo($s);c<t.near||c>t.far||e.push({distance:c,point:$s.clone(),uv:Hn.getInterpolation($s,aa,js,oa,Tu,cc,Au,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ca(i,t,e,n,s,r){fs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Js.x=r*fs.x-s*fs.y,Js.y=s*fs.x+r*fs.y):Js.copy(fs),i.copy(t),i.x+=Js.x,i.y+=Js.y,i.applyMatrix4(cd)}var xl=class extends Ze{constructor(t=null,e=1,n=1,s,r,a,o,c,l=sn,h=sn,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ps=new fe,Ru=new fe,la=[],Cu=new Yn,Kg=new fe,Ks=new Zt,Qs=new mi,Zn=class extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Cu.copy(t.boundingBox).applyMatrix4(ps),this.boundingBox.union(Cu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new mi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ps),Qs.copy(t.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(Qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),t.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Ru.multiplyMatrices(n,ps),Ks.matrixWorld=Ru,Ks.raycast(t,la);for(let a=0,o=la.length;a<o;a++){let c=la[a];c.instanceId=r,c.object=this,e.push(c)}la.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xl(new Float32Array(s*this.count),s,this.count,Yl,Rn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Cs=class extends Pn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ga=new P,Wa=new P,Pu=new fe,tr=new As,ha=new mi,lc=new P,Iu=new P,fr=class extends Re{constructor(t=new Se,e=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ga.fromBufferAttribute(e,s-1),Wa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Wa);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(s),ha.radius+=r,t.ray.intersectsSphere(ha)===!1)return;Pu.copy(s).invert(),tr.copy(t.ray).applyMatrix4(Pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){let p=h.getX(_),b=h.getX(_+1),M=ua(this,t,tr,c,p,b);M&&e.push(M)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(f),p=ua(this,t,tr,c,_,g);p&&e.push(p)}}else{let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){let p=ua(this,t,tr,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=ua(this,t,tr,c,m-1,f);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ua(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ga,Wa,lc,Iu)>n)return;lc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(lc);if(!(c<t.near||c>t.far))return{distance:c,point:Iu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Lu=new P,Du=new P,Xa=class extends fr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Du.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lu.distanceTo(Du);t.setAttribute("lineDistance",new ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fi=class extends Ze{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new dt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,c=new fe;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},pr=class extends cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yl=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function th(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var da=new P,hc=new th,uc=new th,dc=new th,vl=class extends cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),l=da);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=da),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),hc.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,_,g),uc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,_,g),dc.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),uc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),dc.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(hc.calc(c),uc.calc(c),dc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Qg(i,t){let e=1-i;return e*e*t}function t_(i,t){return 2*(1-i)*i*t}function e_(i,t){return i*i*t}function rr(i,t,e,n){return Qg(i,t)+t_(i,e)+e_(i,n)}function n_(i,t){let e=1-i;return e*e*e*t}function i_(i,t){let e=1-i;return 3*e*e*i*t}function s_(i,t){return 3*(1-i)*i*i*t}function r_(i,t){return i*i*i*t}function ar(i,t,e,n,s){return n_(i,t)+i_(i,e)+s_(i,n)+r_(i,s)}var qa=class extends cn{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(t,s.x,r.x,a.x,o.x),ar(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ml=class extends cn{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(t,s.x,r.x,a.x,o.x),ar(t,s.y,r.y,a.y,o.y),ar(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends cn{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bl=class extends cn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends cn{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(t,s.x,r.x,a.x),rr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sl=class extends cn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(t,s.x,r.x,a.x),rr(t,s.y,r.y,a.y),rr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Uu(o,c.x,l.x,h.x,d.x),Uu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:yl,CatmullRomCurve3:vl,CubicBezierCurve:qa,CubicBezierCurve3:Ml,EllipseCurve:pr,LineCurve:Ya,LineCurve3:bl,QuadraticBezierCurve:Za,QuadraticBezierCurve3:Sl,SplineCurve:$a}),wl=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nu[s.type]().fromJSON(s))}return this}},Ja=class extends wl{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ya(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Za(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new qa(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $a(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new pr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var mr=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new P,h=new dt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ki=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,_=[],g=n/2,p=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(u,3)),this.setAttribute("uv",new ne(f,2));function b(){let y=new P,L=new P,A=0,R=(e-t)/n;for(let D=0;D<=r;D++){let w=[],S=D/r,U=S*(e-t)+t;for(let j=0;j<=s;j++){let $=j/s,Q=$*c+o,at=Math.sin(Q),et=Math.cos(Q);L.x=U*at,L.y=-S*n+g,L.z=U*et,d.push(L.x,L.y,L.z),y.set(at,R,et).normalize(),u.push(y.x,y.y,y.z),f.push($,1-S),w.push(m++)}_.push(w)}for(let D=0;D<s;D++)for(let w=0;w<r;w++){let S=_[w][D],U=_[w+1][D],j=_[w+1][D+1],$=_[w][D+1];(t>0||w!==0)&&(h.push(S,U,$),A+=3),(e>0||w!==r-1)&&(h.push(U,j,$),A+=3)}l.addGroup(p,A,0),p+=A}function M(y){let L=m,A=new dt,R=new P,D=0,w=y===!0?t:e,S=y===!0?1:-1;for(let j=1;j<=s;j++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),m++;let U=m;for(let j=0;j<=s;j++){let Q=j/s*c+o,at=Math.cos(Q),et=Math.sin(Q);R.x=w*et,R.y=g*S,R.z=w*at,d.push(R.x,R.y,R.z),u.push(0,S,0),A.x=at*.5+.5,A.y=et*.5*S+.5,f.push(A.x,A.y),m++}for(let j=0;j<s;j++){let $=L+j,Q=U+j;y===!0?h.push(Q,Q+1,$):h.push(Q+1,Q,$),D+=3}l.addGroup(p,D,y===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gr=class i extends ki{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},El=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let M=new P,y=new P,L=new P;for(let A=0;A<e.length;A+=3)f(e[A+0],M),f(e[A+1],y),f(e[A+2],L),c(M,y,L,b)}function c(b,M,y,L){let A=L+1,R=[];for(let D=0;D<=A;D++){R[D]=[];let w=b.clone().lerp(y,D/A),S=M.clone().lerp(y,D/A),U=A-D;for(let j=0;j<=U;j++)j===0&&D===A?R[D][j]=w:R[D][j]=w.clone().lerp(S,j/U)}for(let D=0;D<A;D++)for(let w=0;w<2*(A-D)-1;w++){let S=Math.floor(w/2);w%2===0?(u(R[D][S+1]),u(R[D+1][S]),u(R[D][S])):(u(R[D][S+1]),u(R[D+1][S+1]),u(R[D+1][S]))}}function l(b){let M=new P;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(b),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let b=new P;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];let y=g(b)/2/Math.PI+.5,L=p(b)/Math.PI+.5;a.push(y,1-L)}m(),d()}function d(){for(let b=0;b<a.length;b+=6){let M=a[b+0],y=a[b+2],L=a[b+4],A=Math.max(M,y,L),R=Math.min(M,y,L);A>.9&&R<.1&&(M<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),L<.2&&(a[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,M){let y=b*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let b=new P,M=new P,y=new P,L=new P,A=new dt,R=new dt,D=new dt;for(let w=0,S=0;w<r.length;w+=9,S+=6){b.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),A.set(a[S+0],a[S+1]),R.set(a[S+2],a[S+3]),D.set(a[S+4],a[S+5]),L.copy(b).add(M).add(y).divideScalar(3);let U=g(L);_(A,S+0,b,U),_(R,S+2,M,U),_(D,S+4,y,U)}}function _(b,M,y,L){L<0&&b.x===1&&(a[M]=b.x-1),y.x===0&&y.z===0&&(a[M]=L/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var fa=new P,pa=new P,fc=new P,ma=new Hn,ja=class extends Se{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ys*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:_,b:g,c:p}=ma;if(_.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),ma.getNormal(fc),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let b=0;b<3;b++){let M=(b+1)%3,y=d[b],L=d[M],A=ma[h[b]],R=ma[h[M]],D=`${y}_${L}`,w=`${L}_${y}`;w in u&&u[w]?(fc.dot(u[w].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(R.x,R.y,R.z)),u[w]=null):D in u||(u[D]={index0:l[b],index1:l[M],normal:fc.clone()})}}for(let m in u)if(u[m]){let{index0:_,index1:g}=u[m];fa.fromBufferAttribute(o,_),pa.fromBufferAttribute(o,g),f.push(fa.x,fa.y,fa.z),f.push(pa.x,pa.y,pa.z)}this.setAttribute("position",new ne(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},_r=class extends Ja{constructor(t){super(t),this.uuid=Cn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ja().fromJSON(s))}return this}},a_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ld(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,f;if(n&&(r=u_(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let m=e;m<s;m+=e)d=i[m],u=i[m+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return xr(r,a,e,o,c,f,0),a}};function ld(i,t,e,n,s){let r,a;if(s===b_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Ou(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Ou(r,i[r],i[r+1],a);return a&&uo(a,a.next)&&(vr(a),a=a.next),a}function Bi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(uo(e,e.next)||be(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&g_(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?c_(i,n,s,r):o_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),vr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=l_(Bi(i),t,e),xr(i,t,e,n,s,r,2)):a===2&&h_(i,t,e,n,s,r):xr(Bi(i),t,e,n,s,r,1);break}}}function o_(i){let t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=f&&gs(s,o,r,c,a,l,m.x,m.y)&&be(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function c_(i,t,e,n){let s=i.prev,r=i,a=i.next;if(be(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=o<c?o<l?o:l:c<l?c:l,m=h<d?h<u?h:u:d<u?d:u,_=o>c?o>l?o:l:c>l?c:l,g=h>d?h>u?h:u:d>u?d:u,p=Tl(f,m,t,e,n),b=Tl(_,g,t,e,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=b;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&gs(o,h,c,d,l,u,M.x,M.y)&&be(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&gs(o,h,c,d,l,u,y.x,y.y)&&be(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&gs(o,h,c,d,l,u,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&gs(o,h,c,d,l,u,y.x,y.y)&&be(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function l_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!uo(s,r)&&hd(s,n,n.next,r)&&yr(s,r)&&yr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),vr(n),vr(n.next),n=i=r),n=n.next}while(n!==i);return Bi(n)}function h_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&y_(a,o)){let c=ud(a,o);a=Bi(a,a.next),c=Bi(c,c.next),xr(a,t,e,n,s,r,0),xr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function u_(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=ld(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(x_(l));for(s.sort(d_),r=0;r<s.length;r++)e=f_(s[r],e);return e}function d_(i,t){return i.x-t.x}function f_(i,t){let e=p_(i,t);if(!e)return t;let n=ud(e,i);return Bi(n,n.next),Bi(e,e.next)}function p_(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&gs(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),yr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&m_(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function m_(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function g_(i,t,e,n){let s=i;do s.z===0&&(s.z=Tl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,__(s)}function __(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Tl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function y_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!v_(i,t)&&(yr(i,t)&&yr(t,i)&&M_(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||uo(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function uo(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){let s=_a(be(i,t,e)),r=_a(be(i,t,n)),a=_a(be(e,n,i)),o=_a(be(e,n,t));return!!(s!==r&&a!==o||s===0&&ga(i,e,t)||r===0&&ga(i,n,t)||a===0&&ga(e,i,n)||o===0&&ga(e,t,n))}function ga(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _a(i){return i>0?1:i<0?-1:0}function v_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yr(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function M_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ud(i,t){let e=new Al(i.i,i.x,i.y),n=new Al(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ou(i,t,e,n){let s=new Al(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function vr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Al(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function b_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ni=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Fu(t),ku(n,t);let a=t.length;e.forEach(Fu);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,ku(n,e[c]);let o=a_.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Fu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ku(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ka=class i extends El{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Qa=class i extends Se{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=t,u=(e-t)/s,f=new P,m=new dt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}d+=u}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let b=p+g,M=b,y=b+n+1,L=b+n+2,A=b+1;o.push(M,y,A),o.push(y,L,A)}}this.setIndex(o),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},to=class i extends Se{constructor(t=new _r([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function l(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,m=u.holes;Ni.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let b=m[g];Ni.isClockWise(b)===!0&&(m[g]=b.reverse())}let _=Ni.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let b=m[g];f=f.concat(b)}for(let g=0,p=f.length;g<p;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let g=0,p=_.length;g<p;g++){let b=_[g],M=b[0]+d,y=b[1]+d,L=b[2]+d;n.push(M,y,L),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return S_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function S_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ps=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new P,u=new P,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let b=[],M=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let A=L/e;d.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),m.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(A+y,1-M),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let M=h[p][b+1],y=h[p][b],L=h[p+1][b],A=h[p+1][b+1];(p!==0||a>0)&&f.push(M,y,A),(p!==n-1||c<Math.PI)&&f.push(y,L,A)}this.setIndex(f),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Mn=class extends Pn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var eo=class extends Pn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var no=class extends Cs{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function xa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function w_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rl=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ph,endingEnd:Ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ih:r=t,o=2*e-n;break;case Lh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ih:a=t,c=2*n-e;break;case Lh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,b=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,M=(-1-f)*g+(1.5+f)*_+.5*m,y=f*g-f*_;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+b*a[l+L]+M*a[c+L]+y*a[d+L];return r}},Cl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Pl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xa(e,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xa(t.times,Array),values:xa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case tl:e=this.InterpolantFactoryMethodLinear;break;case No:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return tl;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&w_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===No,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let _=e[d+m];if(_!==e[u+m]||_!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=tl;var zi=class extends bn{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ea;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends bn{};Il.prototype.ValueTypeName="color";var Ll=class extends bn{};Ll.prototype.ValueTypeName="number";var Dl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)yn.slerpFlat(r,0,a,l-o,a,l,c);return r}},io=class extends bn{InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends bn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Ea;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends bn{};Ul.prototype.ValueTypeName="vector";var Nl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},E_=new Nl,Ol=class{constructor(t){this.manager=t!==void 0?t:E_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ro=class extends so{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},pc=new fe,Bu=new P,zu=new P,Fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),pc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var kl=class extends Fl{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends so{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new kl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var eh="\\[\\]\\.:\\/",T_=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",A_="[^"+eh.replace("\\.","")+"]",R_=/((?:WC+[\/:])*)/.source.replace("WC",nh),C_=/(WCOD+)?/.source.replace("WCOD",A_),P_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),I_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),L_=new RegExp("^"+R_+C_+P_+I_+"$"),D_=["material","materials","bones","map"],Bl=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(t){let e=L_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Bl;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);var Mr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var oo=class extends Xn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);var dd={type:"change"},sh={type:"start"},pd={type:"end"},po=new As,fd=new gn,U_=Math.cos(70*Qu.DEG2RAD),Ie=new P,$e=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ih=1e-6,mo=class extends oo{constructor(t,e=null){super(t,e),this.state=le.NONE,this.enabled=!0,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Gi.ROTATE,TWO:Gi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new yn,this._lastTargetPosition=new P,this._quat=new yn().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Mr,this._sphericalDelta=new Mr,this._scale=1,this._panOffset=new P,this._rotateStart=new dt,this._rotateEnd=new dt,this._rotateDelta=new dt,this._panStart=new dt,this._panEnd=new dt,this._panDelta=new dt,this._dollyStart=new dt,this._dollyEnd=new dt,this._dollyDelta=new dt,this._dollyDirection=new P,this._mouse=new dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=O_.bind(this),this._onPointerDown=N_.bind(this),this._onPointerUp=F_.bind(this),this._onContextMenu=W_.bind(this),this._onMouseWheel=z_.bind(this),this._onKeyDown=H_.bind(this),this._onTouchStart=V_.bind(this),this._onTouchMove=G_.bind(this),this._onMouseDown=k_.bind(this),this._onMouseMove=B_.bind(this),this._interceptControlDown=X_.bind(this),this._interceptControlUp=q_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dd),this.update(),this.state=le.NONE}update(t=null){let e=this.object.position;Ie.copy(e).sub(this.target),Ie.applyQuaternion(this._quat),this._spherical.setFromVector3(Ie),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=$e:n>Math.PI&&(n-=$e),s<-Math.PI?s+=$e:s>Math.PI&&(s-=$e),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ie.setFromSpherical(this._spherical),Ie.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ie),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ie.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new P(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ie.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(po.origin.copy(this.object.position),po.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(po.direction))<U_?this.object.lookAt(this.target):(fd.setFromNormalAndCoplanarPoint(this.object.up,this.target),po.intersectPlane(fd,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ih||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ih||this._lastTargetPosition.distanceToSquared(this.target)>ih?(this.dispatchEvent(dd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$e/60*this.autoRotateSpeed*t:$e/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ie.setFromMatrixColumn(e,0),Ie.multiplyScalar(-t),this._panOffset.add(Ie)}_panUp(t,e){this.screenSpacePanning===!0?Ie.setFromMatrixColumn(e,1):(Ie.setFromMatrixColumn(e,0),Ie.crossVectors(this.object.up,Ie)),Ie.multiplyScalar(t),this._panOffset.add(Ie)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ie.copy(s).sub(this.target);let r=Ie.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp($e*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-$e*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft($e*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-$e*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function N_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function O_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function F_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(pd),this.state=le.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function k_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case Vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case Vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(sh)}function B_(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function z_(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(sh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(pd))}function H_(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function V_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Gi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case Gi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case Gi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case Gi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(sh)}function G_(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function W_(i){this.enabled!==!1&&i.preventDefault()}function X_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function q_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function gd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Se,l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=md(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let m=md(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function md(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new xe(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<e;m++){let _=h.getComponent(u,m);o.setComponent(u+d,m,_)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var _d=new Map;function Y_(i){let t=_d.get(i);if(!t){let e=new Bt(i);t=[e.r,e.g,e.b],_d.set(i,t)}return t}var Z_=(()=>{let i=new Ka(1,0).toNonIndexed(),t=i.attributes.position.array,e=[];for(let n=0;n<t.length;n+=9)e.push([[t[n],t[n+1],t[n+2]],[t[n+3],t[n+4],t[n+5]],[t[n+6],t[n+7],t[n+8]]]);return e})(),ln=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r=!1){let a=e[0]-t[0],o=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],d=n[2]-t[2],u=o*d-c*h,f=c*l-a*d,m=a*h-o*l;if(r&&f<0){let p=e;e=n,n=p,u=-u,f=-f,m=-m}let _=Math.hypot(u,f,m)||1;u/=_,f/=_,m/=_;let g=Y_(s);for(let p of[t,e,n])this.p.push(p[0],p[1],p[2]),this.n.push(u,f,m),this.c.push(g[0],g[1],g[2]);return this}quad(t,e,n,s,r,a=!1){return this.tri(t,e,n,r,a),this.tri(t,n,s,r,a),this}caja(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),d=t/2,u=n/2,f=(_,g,p)=>[s+_*l+p*h,r+g,a-_*h+p*l],m=[f(-d,0,-u),f(d,0,-u),f(d,0,u),f(-d,0,u),f(-d,e,-u),f(d,e,-u),f(d,e,u),f(-d,e,u)];return this.quad(m[4],m[7],m[6],m[5],o),this.quad(m[0],m[1],m[2],m[3],o),this.quad(m[0],m[4],m[5],m[1],o),this.quad(m[1],m[5],m[6],m[2],o),this.quad(m[2],m[6],m[7],m[3],o),this.quad(m[3],m[7],m[4],m[0],o),this}piramide(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),d=t/2,u=n/2,f=(M,y,L)=>[s+M*l+L*h,r+y,a-M*h+L*l],m=f(-d,0,-u),_=f(d,0,-u),g=f(d,0,u),p=f(-d,0,u),b=f(0,e,0);return this.tri(m,b,_,o),this.tri(_,b,g,o),this.tri(g,b,p,o),this.tri(p,b,m,o),this}dosAguas(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),d=t/2,u=n/2,f=(y,L,A)=>[s+y*l+A*h,r+L,a-y*h+A*l],m=f(-d,0,-u),_=f(d,0,-u),g=f(d,0,u),p=f(-d,0,u),b=f(0,e,-u),M=f(0,e,u);return this.quad(m,p,M,b,o),this.quad(_,b,M,g,o),this.tri(m,b,_,o),this.tri(p,g,M,o),this}cilindro(t,e,n,s,r,a,o=8){for(let c=0;c<o;c++){let l=c/o*Math.PI*2,h=(c+1)/o*Math.PI*2,d=[n+Math.cos(l)*t,s,r+Math.sin(l)*t],u=[n+Math.cos(h)*t,s,r+Math.sin(h)*t],f=[d[0],s+e,d[2]],m=[u[0],s+e,u[2]];this.quad(d,f,m,u,a),this.tri([n,s+e,r],m,f,a)}return this}esfera(t,e,n,s,r,a=1){for(let o of Z_)this.tri(...o.map(c=>[e+c[0]*t,n+c[1]*t*a,s+c[2]*t]),r);return this}poligono(t,e,n){let s=Ni.triangulateShape(t.map(r=>new dt(r[0],r[1])),[]);for(let[r,a,o]of s)this.tri([t[r][0],e,t[r][1]],[t[a][0],e,t[a][1]],[t[o][0],e,t[o][1]],n,!0);return this}prisma(t,e,n,s,r){for(let a=0;a<t.length;a++){let o=t[a],c=t[(a+1)%t.length];this.quad([o[0],e,o[1]],[c[0],e,c[1]],[c[0],n,c[1]],[o[0],n,o[1]],s)}return this.poligono(t,n,r!=null?r:s)}cinta(t,e,n,s,r=0){let a=t.length;if(a<2)return this;let o=[],c=[];for(let l=0;l<a;l++){let h=t[Math.max(0,l-1)],d=t[Math.min(a-1,l+1)],u=d[0]-h[0],f=d[1]-h[1],m=Math.hypot(u,f)||1;u/=m,f/=m;let _=(typeof e=="function"?e(l):e)/2;o.push([t[l][0]+f*_,n,t[l][1]-u*_]),c.push([t[l][0]-f*_,n,t[l][1]+u*_])}for(let l=r;l<a-1;l++)this.quad(o[l],o[l+1],c[l+1],c[l],s,!0);return this}geometria(){let t=new Se;return t.setAttribute("position",new xe(new Float32Array(this.p),3)),t.setAttribute("normal",new xe(new Float32Array(this.n),3)),t.setAttribute("color",new xe(new Float32Array(this.c),3)),t}malla(t,e=!0,n=!0){let s=new Zt(this.geometria(),t);return s.castShadow=e,s.receiveShadow=n,s.frustumCulled=!1,s}get tris(){return this.p.length/9}};var $n={cl:{s0:-300,ds:4,p:[[-233.1,190.2],[-229.8,187.9],[-226.6,185.7],[-223.3,183.4],[-220,181.1],[-216.7,178.8],[-213.5,176.5],[-210.2,174.2],[-206.9,171.9],[-203.6,169.6],[-200.3,167.3],[-197.1,165],[-193.8,162.7],[-190.5,160.4],[-187.2,158.1],[-183.9,155.9],[-180.6,153.6],[-177.4,151.3],[-174.1,149],[-170.8,146.7],[-167.5,144.4],[-164.2,142.2],[-160.9,139.9],[-157.7,137.6],[-154.4,135.3],[-151.1,133],[-147.9,130.6],[-144.6,128.3],[-141.3,126],[-138.1,123.7],[-134.8,121.4],[-131.6,119.1],[-128.3,116.7],[-125.1,114.4],[-121.8,112.1],[-118.5,109.8],[-115.3,107.4],[-112,105.1],[-108.8,102.8],[-105.5,100.5],[-102.3,98.1],[-99,95.8],[-95.8,93.5],[-92.5,91.1],[-89.3,88.8],[-86,86.5],[-82.8,84.2],[-79.5,81.8],[-76.2,79.5],[-73,77.2],[-69.7,74.9],[-66.5,72.5],[-63.2,70.2],[-60,67.9],[-56.8,65.5],[-53.6,63.1],[-50.4,60.7],[-47.2,58.3],[-44.1,55.8],[-41,53.2],[-38,50.5],[-35,47.9],[-32.1,45.2],[-29.3,42.3],[-26.5,39.4],[-23.8,36.5],[-21,33.6],[-18.5,30.5],[-16.2,27.2],[-13.9,24],[-11.6,20.7],[-9.3,17.4],[-7.4,13.9],[-5.6,10.4],[-3.7,6.8],[-1.9,3.3],[-.9,-.4],[0,-4.1],[1,-7.8],[2,-11.4],[2.6,-15.2],[2.9,-18.9],[3.3,-22.7],[3.7,-26.5],[4.1,-30.3],[4.4,-34.1],[4.8,-37.8],[5.2,-41.6],[5.6,-45.4],[5.5,-49.2],[5.3,-53],[5.2,-56.8],[5.1,-60.6],[5,-64.4],[4.9,-68.2],[4.8,-72],[4.6,-75.8],[4.5,-79.6],[4.4,-83.4],[4.3,-87.1],[3.8,-90.9],[3.4,-94.7],[2.9,-98.5],[2.4,-102.2],[1.9,-106],[1.5,-109.8],[1,-113.5],[.5,-117.3],[0,-121.1],[-.4,-124.8],[-.9,-128.6],[-1.4,-132.4],[-1.9,-136.1],[-2.5,-139.9],[-3,-143.6],[-3.5,-147.4],[-4,-151.2],[-4.6,-154.9],[-5.1,-158.7],[-5.6,-162.4],[-6.1,-166.2],[-6.7,-170],[-7.2,-173.7],[-7.7,-177.5],[-8.3,-181.2],[-8.8,-185],[-9.4,-188.8],[-10,-192.5],[-10.5,-196.3],[-11.1,-200],[-11.6,-203.8],[-12.2,-207.5],[-12.7,-211.3],[-13.3,-215.1],[-13.8,-218.8],[-14.4,-222.6],[-14.9,-226.3],[-15.5,-230.1],[-16.1,-233.8],[-16.6,-237.6],[-17.2,-241.3],[-17.8,-245.1],[-18.4,-248.8],[-18.9,-252.6],[-19.5,-256.4],[-20.1,-260.1],[-20.7,-263.9],[-21.2,-267.6],[-21.8,-271.4],[-22.4,-275.1],[-22.9,-278.9],[-23.5,-282.6],[-24.1,-286.4],[-24.7,-290.1],[-25.2,-293.9],[-25.8,-297.6],[-26.5,-301.9],[-27.3,-306.8],[-28,-311.6],[-28.8,-316.4],[-29.6,-321.2],[-30.3,-326.1],[-31.1,-330.9],[-31.9,-335.7],[-32.6,-340.6],[-33.4,-345.4],[-34.2,-350.2],[-34.9,-355],[-35.7,-359.9],[-36.5,-364.7],[-37.3,-369.5],[-38.1,-374.3],[-38.9,-379.1],[-39.7,-384],[-40.5,-388.8],[-41.3,-393.6],[-42.1,-398.4],[-43,-403.2],[-43.8,-408.1],[-44.6,-412.9],[-45.4,-417.7],[-46.2,-422.5],[-47.1,-427.3],[-47.9,-432.2],[-48.7,-437],[-49.5,-441.4],[-50.1,-444.9],[-50.6,-448.3],[-51.2,-451.8],[-51.8,-455.2],[-52.4,-458.6],[-52.9,-462.1],[-53.5,-465.5],[-54.1,-469],[-54.7,-472.4],[-55.2,-475.8],[-55.8,-479.3],[-56.4,-482.7],[-57,-486.1],[-57.6,-489.6],[-58.1,-493],[-58.7,-496.5],[-59.3,-499.9],[-59.8,-503.3],[-60.4,-506.8],[-60.9,-510.2],[-61.5,-513.7],[-62.1,-517.1],[-62.6,-520.5],[-63.2,-524],[-63.8,-527.4],[-64.3,-530.9],[-64.9,-534.3],[-65.4,-537.7],[-66,-541.2],[-66.6,-544.6],[-67.1,-548.1],[-67.7,-551.5],[-68.2,-555],[-68.8,-558.4],[-69.4,-561.8],[-70,-565.3],[-70.5,-568.7],[-71.1,-572.2],[-71.7,-575.6],[-72.2,-579],[-72.8,-582.5],[-73.4,-585.9],[-73.9,-589.3],[-74.5,-592.8],[-75.1,-596.2],[-75.7,-599.7],[-76.2,-603.1],[-76.9,-606.5],[-77.5,-610],[-78.1,-613.4],[-78.7,-616.8],[-79.3,-620.3],[-80,-623.7],[-80.6,-627.1],[-81.2,-630.7],[-81.9,-634.8],[-82.6,-638.8],[-83.3,-642.8],[-84,-646.9],[-84.7,-650.9],[-85.4,-655],[-86.1,-659],[-86.8,-663.1],[-87.5,-667.1],[-88.2,-671.2],[-88.9,-675.2],[-89.6,-679.3],[-90.2,-683.3],[-90.9,-687.4],[-91.6,-691.4],[-92.2,-695.5],[-92.9,-699.5],[-93.6,-703.6],[-94.2,-707.6],[-94.9,-711.7],[-95.6,-715.7],[-96.3,-719.8],[-96.9,-723.8],[-97.6,-727.9],[-98.3,-731.9],[-98.9,-736],[-99.6,-740.1],[-100.3,-744.1],[-100.9,-748.2],[-101.6,-752.2],[-102.3,-756.3],[-103,-760.3],[-103.6,-764.4],[-104.3,-768.4],[-105,-772.5],[-105.6,-776.5],[-106.3,-780.6],[-107,-784.6],[-107.6,-788.7],[-108.3,-792.7],[-109,-796.8],[-109.6,-800.8],[-110.3,-804.9],[-111,-808.9],[-111.7,-813],[-112.3,-817],[-113,-821.1],[-113.7,-825.1],[-114.3,-829.2],[-115,-833.2],[-115.7,-837.3],[-116.3,-841.4],[-117,-845.4],[-117.7,-849.5],[-118.3,-853.5],[-119,-857.6],[-119.7,-861.8],[-120.4,-866.1],[-121.2,-870.3],[-121.9,-874.6],[-122.6,-878.8],[-123.3,-883.1],[-124,-887.3],[-124.7,-891.6],[-125.4,-895.8],[-126.1,-900],[-126.8,-904.3],[-127.5,-908.5],[-128.2,-912.8],[-129,-917],[-129.7,-921.3],[-130.4,-925.5],[-131.1,-929.7],[-131.8,-934],[-132.5,-938.2],[-133.2,-942.5],[-133.9,-946.7],[-134.6,-951],[-135.3,-955.2],[-136,-959.5],[-136.7,-963.7],[-137.4,-967.9],[-138.1,-972.2],[-138.8,-976.4],[-139.5,-980.7],[-140.2,-984.9],[-140.9,-989.2],[-141.6,-993.4],[-142.3,-997.7],[-143,-1001.9],[-143.7,-1006.1],[-144.4,-1010.4],[-145.1,-1014.6],[-145.8,-1018.9],[-146.5,-1023.1],[-147.2,-1027.4],[-147.9,-1031.6],[-148.6,-1035.9],[-149.3,-1040.1],[-150,-1044.4],[-150.7,-1048.6],[-151.4,-1052.9],[-152.1,-1057.1],[-152.7,-1061.3],[-153.4,-1065.6],[-154.1,-1069.8],[-154.8,-1074.1],[-155.5,-1078.3],[-156.2,-1082.6],[-156.9,-1086.8],[-157.6,-1091.1],[-158.3,-1095.3],[-158.9,-1099.6],[-159.6,-1103.8],[-160.3,-1108.1],[-161,-1112.3],[-161.7,-1116.6],[-162.4,-1120.8],[-163.1,-1125.1],[-163.7,-1129.3],[-164.4,-1133.5],[-165.1,-1137.8],[-165.8,-1142],[-166.5,-1146.3],[-167.2,-1150.5],[-167.9,-1154.8],[-168.6,-1159],[-169.3,-1163.3],[-170,-1167.5],[-170.7,-1171.7],[-171.5,-1176],[-172.2,-1180.2],[-172.9,-1184.5],[-173.6,-1188.7],[-174.3,-1193],[-175.1,-1197.2],[-175.8,-1201.4],[-176.5,-1205.7],[-177.2,-1209.9],[-177.9,-1214.2],[-178.6,-1218.4],[-179.3,-1222.7],[-180,-1226.9],[-180.6,-1230.9],[-181.2,-1234.9],[-181.8,-1238.8],[-182.4,-1242.8],[-183.1,-1246.7],[-183.7,-1250.7],[-184.3,-1254.6],[-184.9,-1258.6],[-185.6,-1262.5],[-186.2,-1266.5],[-186.9,-1270.4],[-187.6,-1274.4],[-188.3,-1278.3],[-189,-1282.3],[-189.6,-1286.2],[-190.3,-1290.1],[-191,-1294.1],[-191.7,-1298],[-192.4,-1302],[-193,-1305.9],[-193.7,-1309.9],[-194.4,-1313.8],[-195.1,-1317.7],[-195.7,-1321.7],[-196.4,-1325.6],[-197.1,-1329.6],[-197.8,-1333.5],[-198.4,-1337.5],[-199.1,-1341.4],[-199.8,-1345.3],[-200.5,-1349.3],[-201.1,-1353.2],[-201.8,-1357.2],[-202.5,-1361.1],[-203.1,-1365.1],[-203.8,-1369],[-204.5,-1372.9],[-205.2,-1376.9],[-205.8,-1380.8],[-206.5,-1384.8],[-207.2,-1388.7],[-207.8,-1392.7],[-208.5,-1396.6],[-209.1,-1400.5],[-209.8,-1404.5],[-210.4,-1408.4],[-211.1,-1412.4],[-211.8,-1416.3],[-212.4,-1420.3],[-213.1,-1424.2],[-213.7,-1428.2],[-214.4,-1432.1],[-215,-1436.1],[-215.7,-1440],[-216.3,-1444],[-217,-1447.9],[-217.6,-1451.8],[-218.3,-1455.8],[-219,-1459.7],[-219.6,-1463.7],[-220.2,-1467.6],[-220.9,-1471.6],[-221.5,-1475.5],[-222.1,-1479.5],[-222.8,-1483.4],[-223.4,-1487.4],[-224.1,-1491.3],[-224.7,-1495.3],[-225.3,-1499.2],[-226,-1503.2],[-226.6,-1507.1],[-227.2,-1511.1],[-227.9,-1515],[-228.5,-1519],[-229.1,-1522.9],[-229.8,-1526.9],[-230.4,-1530.8],[-231.1,-1534.8],[-231.7,-1538.7],[-232.3,-1542.7],[-233,-1546.6],[-233.6,-1550.6]]},calles:[{k:"tertiary",w:8,p:[[36.9,-1385.3],[31.2,-1375.2],[29.4,-1302.2],[24.8,-1286.4],[16.2,-1272.3],[4.9,-1259.4],[-17.4,-1246.8],[-132.3,-1231.5]],u:1},{k:"secondary",w:9,p:[[-228.3,-1216.5],[-437.8,-1191.3],[-568.9,-1179.1],[-622.7,-1169.4]],u:1},{k:"primary_link",w:5.5,p:[[-194,-1260.7],[-204,-1236.5],[-213.6,-1224.4]],u:1},{k:"secondary",w:9,p:[[-128,-1219.3],[-17.2,-1233.2],[2.2,-1241.3],[19.6,-1253.5],[32.5,-1268.2],[40.3,-1284.6],[45.4,-1301.5],[46.4,-1324.1],[40.2,-1474.7],[35.2,-1490.5]],u:1},{k:"primary_link",w:5.5,p:[[-161.1,-1172.6],[-154.9,-1189.8],[-141.8,-1205.2]],u:1},{k:"secondary",w:9,p:[[35.2,-1490.5],[33.2,-1475],[39.7,-1324.1],[38.7,-1302.7],[26.8,-1271.9],[15,-1258.5],[-1.1,-1247.2],[-19,-1239.7],[-128.7,-1226]],u:1},{k:"secondary",w:9,p:[[-622.7,-1169.4],[-597.3,-1168.1],[-577,-1170.1],[-227.5,-1209.9]],u:1},{k:"tertiary",w:8,p:[[-132.3,-1231.5],[-217.5,-1224.2]],u:1},{k:"tertiary",w:8,p:[[-528.2,-1175.2],[-493.7,-1169.3],[-416,-1178.7],[-200.7,-1198.6],[-185.6,-1203.4],[-167,-1205.3]],u:1},{k:"tertiary",w:8,p:[[382.1,-315],[423.2,-310.3],[522.5,-306.9],[587.7,-302],[608.9,-296.2],[624.6,-288.5],[635.6,-271.5],[641.2,-256.9],[643.6,-255.6],[719,-238.6],[766.3,-166.3]],u:1},{k:"tertiary",w:8,p:[[66.9,-439.6],[88.6,-431.9],[210.7,-375.4],[311.2,-332.2],[382.1,-315]],u:1},{k:"secondary",w:9,p:[[-1468.6,-1077.6],[-1442.6,-1078.7],[-1375.2,-1088],[-1135.1,-1114.4],[-942.5,-1132.9],[-622.7,-1169.4]],u:0},{k:"tertiary",w:8,p:[[55.2,-438.3],[66.9,-439.6]],u:1},{k:"tertiary",w:8,p:[[67.4,-444.5],[9.5,-447.6]],u:1},{k:"tertiary",w:8,p:[[-40.6,-432.4],[-24.9,-428.1],[11.4,-431.2]],u:1},{k:"residential",w:6,p:[[-66.2,-596.9],[83.6,-566.5],[141.6,-557.7],[207.7,-551.5],[280.3,-550.8],[369.6,-567.1],[417.9,-583.7],[538.1,-631.7]],u:1},{k:"residential",w:6,p:[[-45.4,63.2],[-23.8,55.1],[32.4,15.2]],u:1},{k:"residential",w:6,p:[[45.4,3.9],[125.3,-59.1],[231.3,-154.2],[235.3,-163.1],[250.5,-178],[330.6,-250.7],[360.7,-284.3],[382.1,-315]],u:0},{k:"tertiary",w:8,p:[[98.7,475.8],[245.2,531.6],[305.2,557.1],[364.5,598.9]],u:0},{k:"tertiary",w:8,p:[[-194.1,172.1],[-172.4,194.9],[-117.2,266.2],[-7.1,390.6],[65.9,456.8]],u:0},{k:"residential",w:6,p:[[107.1,239.3],[59.6,164.8],[30.1,3],[20.9,-39.3],[14.3,-44.6]],u:0},{k:"tertiary",w:8,p:[[-203.2,160],[-194.1,172.1]],u:0},{k:"tertiary_link",w:5.5,p:[[-132.3,-1231.5],[-128.3,-1206.7]],u:1},{k:"residential",w:6,p:[[-113.8,-871.6],[-128.1,-869.2]],u:0},{k:"tertiary_link",w:5.5,p:[[-214.1,-1197.6],[-217.5,-1224.2]],u:1},{k:"tertiary",w:8,p:[[562,-919.2],[535.5,-861],[522.6,-841.1],[504.9,-828.7],[470.6,-813.4],[7.7,-673.3],[-76.8,-650.3]],u:0},{k:"residential",w:6,p:[[-1.9,-622.6],[9.5,-447.6]],u:0},{k:"residential",w:6,p:[[-21.6,-313.7],[-35.6,-319.9]],u:0},{k:"residential",w:6,p:[[-152,125.1],[-144.1,136.6]],u:1},{k:"tertiary",w:8,p:[[-217.5,-1224.2],[-427.9,-1202.3],[-496.1,-1192.9],[-519.8,-1183.9]],u:1},{k:"primary_link",w:5.5,p:[[-200.7,-1198.6],[-188.2,-1189.3],[-181.5,-1179.1]],u:1},{k:"primary_link",w:5.5,p:[[-143.5,-1230.6],[-159.8,-1240.4],[-175.4,-1256.3]],u:1},{k:"residential",w:6,p:[[-120,-904.9],[168.4,-895.9],[241,-898],[349.9,-895.5],[406.8,-886.4]],u:0},{k:"residential",w:6,p:[[-103.2,-904.4],[7.7,-673.3],[32.1,-627.9]],u:0},{k:"residential",w:6,p:[[-67.8,-830.7],[97.7,-898.3]],u:0},{k:"residential",w:6,p:[[-28.8,-749.8],[448.7,-899.4]],u:0},{k:"residential",w:6,p:[[142.9,-804.3],[172.9,-723.8]],u:0},{k:"tertiary",w:8,p:[[497.3,504],[525.6,598.7],[582.4,637.4],[620.7,671.8],[684.8,734.4],[710,802.5],[729.1,842.9],[752.1,864.7],[808.6,906.9],[953.7,1004.2],[978.5,1017.8],[1039.4,1044.8],[1089.3,1072.6],[1174.9,1131.9],[1219.8,1154.2],[1236.8,1157.1],[1290.2,1154.2],[1353.7,1158.7]],u:0},{k:"residential",w:6,p:[[309,497.4],[396.6,564.6]],u:0},{k:"residential",w:6,p:[[497.3,504],[526.8,500.2],[544.2,500.5],[604.2,510],[653.5,530.1],[719.9,567.4],[770.8,611.2],[830.9,622],[909.6,643.5],[1011.3,680.3],[1103.9,677.5],[1147,684.5],[1162.5,683.8],[1199.6,669.9],[1217.6,668.1],[1236.8,670.3]],u:0},{k:"residential",w:6,p:[[495.3,145.4],[475.1,174.2],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[336,262.5],[384.9,231.7],[404.3,209.8],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[116,-51.5],[291.1,54],[350.2,75.5],[453.5,104.8]],u:0},{k:"residential",w:6,p:[[495.3,145.4],[500,138.4],[500.1,130.8],[496.2,123.6],[462.3,106.3],[453.5,104.8]],u:1},{k:"residential",w:6,p:[[495.5,138.9],[511.6,138.5],[520,135.2]],u:0},{k:"residential",w:6,p:[[171.5,-99.5],[296.4,-72.1],[352.5,-63.4],[405.9,-57.8],[553.8,-34.4]],u:0},{k:"residential",w:6,p:[[387.8,85.4],[378.8,120.2],[377.5,152.3],[361.4,184.4],[322.1,170.1],[296.4,222.1]],u:0},{k:"residential",w:6,p:[[130.3,215.9],[162.8,213.3],[255,149.6],[273.9,149.2],[332.4,109],[350.2,75.5]],u:0},{k:"residential",w:6,p:[[-143.4,484.9],[107.1,239.3],[291.1,54],[398.3,-58.6]],u:0},{k:"track",w:3.2,p:[[-272,514.4],[-267.1,492.7],[-250.4,465.6],[-218.1,439.2],[-181.4,434.2],[-126.5,468.4]],u:0},{k:"track",w:3.2,p:[[-143.4,484.9],[-131.3,541],[-51.2,560.4]],u:0},{k:"residential",w:6,p:[[93.5,76.3],[93.5,76.3]],u:0},{k:"residential",w:6,p:[[122.3,176.5],[122.3,176.5]],u:0},{k:"residential",w:6,p:[[143.6,37],[143.6,37]],u:0},{k:"residential",w:6,p:[[219.1,9.5],[208.6,35],[171.6,60.3],[159.2,83.4],[144.1,95.7],[122.2,92.3],[97.8,73.3]],u:0},{k:"residential",w:6,p:[[145.7,18.7],[139.7,7.4],[119.3,-1.3],[96.6,19.6],[100.7,42.4],[92.9,60.6]],u:0},{k:"residential",w:6,p:[[84.1,72.6],[93.5,156.6],[108.3,166.4]],u:0},{k:"residential",w:6,p:[[125.4,162.9],[185.5,113.8],[193.8,90.7],[217.9,74.9],[221.8,46.4],[208.6,35]],u:0},{k:"residential",w:6,p:[[217.9,74.9],[233.3,67.8],[235.3,54.2],[221.8,46.4]],u:0},{k:"residential",w:6,p:[[166.3,-57.1],[190,-72.6],[227.8,-44.7],[265.8,-29.2],[294.4,-47.1],[311.4,-50.8]],u:0},{k:"residential",w:6,p:[[222,-68.4],[221.3,-48.6]],u:0},{k:"residential",w:6,p:[[219.1,9.5],[300.4,-23],[352.5,-63.4]],u:0},{k:"residential",w:6,p:[[393.6,86.9],[407.5,-9.5],[405.9,-57.8]],u:0},{k:"residential",w:6,p:[[405.9,-57.8],[413.1,-179.5],[420.6,-238.5]],u:1},{k:"residential",w:6,p:[[231.3,-154.2],[275.1,-104],[279.3,-101.5]],u:0},{k:"residential",w:6,p:[[250.5,-178],[349.6,-124.7],[353.1,-124.9]],u:0},{k:"residential",w:6,p:[[574.1,-219.4],[516.1,-227.8],[420.6,-238.5],[399.5,-238.7],[330.6,-250.7]],u:1},{k:"residential",w:6,p:[[409.6,-131.9],[516.1,-136.1],[553.8,-134.5]],u:0},{k:"residential",w:6,p:[[425.6,-341.5],[460.2,-360.1],[497.9,-384.5],[545,-398],[551.3,-397]],u:0},{k:"residential",w:6,p:[[448.7,-899.4],[560.9,-927.3]],u:0},{k:"residential",w:6,p:[[40,-613.1],[51.6,-610.2],[114,-604.4],[226.7,-605.3],[269.9,-602.1],[292.8,-608.4],[389.6,-659],[423.7,-682.2],[441.7,-690.8],[487.6,-697.8],[502.7,-705.3]],u:0},{k:"residential",w:6,p:[[538.1,-631.7],[502.7,-705.3],[479.2,-768.1],[470.6,-813.4],[398.7,-1087.6],[363.5,-1246.3],[357.6,-1266.5],[343.2,-1283.8],[312.6,-1327.2],[304.2,-1345],[294,-1379.4],[286.9,-1394.8],[275.9,-1409.5],[267.1,-1429.8],[262.8,-1467.7],[264.5,-1488.3],[272.3,-1510.9],[289,-1544.1],[329.3,-1639]],u:0},{k:"residential",w:6,p:[[-141.6,-1043.3],[7.6,-1062.1],[249.1,-1089.3],[385.6,-1141.9]],u:0},{k:"residential",w:6,p:[[-41.5,-902.7],[-66.2,-1052.8]],u:1},{k:"residential",w:6,p:[[7.6,-1062.1],[30.6,-900.6]],u:0},{k:"residential",w:6,p:[[76.4,-1070.1],[97.7,-898.3]],u:0},{k:"residential",w:6,p:[[148.9,-1078.3],[168.4,-895.9]],u:0},{k:"residential",w:6,p:[[199,-1084],[253.2,-838.6]],u:0},{k:"residential",w:6,p:[[285.3,-1103.2],[357,-870.9]],u:0},{k:"residential",w:6,p:[[293.9,-851.2],[321.4,-767.1]],u:0},{k:"residential",w:6,p:[[32.1,-627.9],[310,-707.4]],u:0},{k:"residential",w:6,p:[[308.5,-763.1],[313.1,-619.2]],u:0},{k:"residential",w:6,p:[[357,-870.9],[384.9,-787.7],[389.6,-659],[408.9,-626.1],[414.2,-611.4],[417.9,-583.7]],u:0},{k:"residential",w:6,p:[[535.5,-861],[561,-799.8],[552.1,-785.7],[498,-720.3]],u:0},{k:"residential",w:6,p:[[51,-1282.7],[69.9,-1274],[199,-1084]],u:0},{k:"residential",w:6,p:[[76.4,-1070.1],[90.1,-1084.8],[234.7,-1178.6],[354.5,-1270.2]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[278.6,-1100.7]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[67.1,-1476.8],[87.2,-1595.1],[116.9,-1718.2],[194,-1875.2]],u:0},{k:"residential",w:6,p:[[28.5,-1693.1],[102.8,-1662.2],[276,-1581.4],[299.2,-1567.2]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[160.8,-1512.2],[267.3,-1584.6]],u:0},{k:"residential",w:6,p:[[160.8,-1512.2],[240.8,-1486.8],[251.4,-1480.7],[262.8,-1467.7]],u:0},{k:"residential",w:6,p:[[55.1,-1321.8],[120.4,-1383.6],[148.5,-1406.4],[159.1,-1412.7],[206,-1453.1],[240.8,-1486.8]],u:0},{k:"residential",w:6,p:[[69.9,-1274],[210.7,-1357.9],[222,-1370.2],[234.4,-1406.5],[267.1,-1429.8]],u:0},{k:"residential",w:6,p:[[206,-1453.1],[234.4,-1406.5]],u:0},{k:"residential",w:6,p:[[280.8,-1529],[307.1,-1471.2],[324.3,-1440.5],[329.9,-1436.2],[351.7,-1429.7],[390.9,-1414.3],[406.7,-1403.3],[441.7,-1332.4],[447.8,-1297.4],[452.3,-1210.7],[530,-1070.7],[557.3,-974.5],[560.5,-952.9],[562,-919.2]],u:0},{k:"residential",w:6,p:[[-232.1,-1588.3],[30.6,-1629.8]],u:0},{k:"residential",w:6,p:[[-129.7,-1767.4],[-85.9,-1502.5]],u:0},{k:"residential",w:6,p:[[14.1,-1627.2],[20.5,-1519.5],[16.9,-1513.2]],u:0},{k:"residential",w:6,p:[[16.8,-1593],[87.2,-1595.1]],u:0},{k:"residential",w:6,p:[[-116.2,-1682.2],[-58.8,-1697.1],[28,-1708.1]],u:0},{k:"residential",w:6,p:[[-295.9,-1972],[-278.3,-1947.2],[-270.5,-1930.6],[-268.4,-1919.9],[-240.6,-1750.8],[-249.3,-1699.5]],u:0},{k:"residential",w:6,p:[[284.5,-1672.4],[281.7,-1745.1],[283.6,-1764],[312.2,-1866.9],[340.7,-1953.1],[375.5,-1996],[381.5,-2028.4],[389.2,-2096.3]],u:0},{k:"residential",w:6,p:[[207.3,-1709.1],[244,-1694.8],[261.7,-1683.6],[284.5,-1672.4],[322.6,-1647.4],[329.3,-1639]],u:0},{k:"residential",w:6,p:[[242.1,-1667.5],[261.7,-1683.6]],u:0},{k:"residential",w:6,p:[[-368.2,-1899.2],[-354.1,-1791.5],[-316.8,-1575.5],[-301.2,-1472.6],[-303.2,-1442.2],[-299,-1428.1]],u:0},{k:"residential",w:6,p:[[-299,-1428.1],[-292.5,-1405.8]],u:0},{k:"residential",w:6,p:[[-420.2,-1506.5],[-392,-1535.9],[-366.6,-1551.7],[-250.5,-1607]],u:0},{k:"residential",w:6,p:[[-408.8,-1646.9],[-364.6,-1670.8],[-334.8,-1682.7],[-265,-1695.6]],u:0},{k:"residential",w:6,p:[[-605.4,-2079.4],[-565,-1983.8],[-476.4,-1792.9],[-459.2,-1762.4],[-421.1,-1668.9],[-408.8,-1646.9],[-366.6,-1551.7]],u:0},{k:"residential",w:6,p:[[-405.4,-1764.5],[-390,-1723.7],[-364.6,-1670.8]],u:0},{k:"residential",w:6,p:[[-117.5,-317.8],[-258.7,-1193.5]],u:1},{k:"residential",w:6,p:[[-328.9,-1186.9],[-187.5,-320.1]],u:1},{k:"residential",w:6,p:[[-280.1,-333.7],[-291.2,-395.4],[-416,-1178.7]],u:1},{k:"residential",w:6,p:[[-507.7,-1170.5],[-369.5,-325.1]],u:1},{k:"residential",w:6,p:[[-469.3,-366.1],[-597.3,-1168.1]],u:1},{k:"residential",w:6,p:[[-688.6,-1161.1],[-575.2,-461],[-559,-352.8],[-561.2,-343.9]],u:1},{k:"residential",w:6,p:[[-128.1,-869.2],[-885.8,-745.3]],u:1},{k:"residential",w:6,p:[[-239.4,-1073.9],[-928.8,-962.4]],u:1},{k:"residential",w:6,p:[[-913,-852.2],[-221.8,-964.9]],u:1},{k:"residential",w:6,p:[[-867.3,-640.1],[-110.9,-759.8]],u:1},{k:"residential",w:6,p:[[-102.1,-651],[-858.4,-528.2]],u:1},{k:"residential",w:6,p:[[-831.9,-420.8],[-668.2,-445.8],[-74.7,-542.9]],u:1},{k:"residential",w:6,p:[[-68.3,-431.2],[-559,-352.8],[-593.8,-345.7]],u:1},{k:"residential",w:6,p:[[-738.7,-331.8],[-712.2,-334.8],[-644.8,-335],[-64,-315.5],[-47.1,-315.9],[-40.5,-319.3]],u:1},{k:"residential",w:6,p:[[-561.2,-343.9],[-568.1,-292.5],[-573.8,-214.1],[-579.7,-170.5],[-628.9,76.5]],u:0},{k:"residential",w:6,p:[[-674.7,-293.1],[-568.1,-292.5]],u:0},{k:"residential",w:6,p:[[-682.6,-254.3],[-571,-252.5]],u:0},{k:"residential",w:6,p:[[-690.4,-216.1],[-573.8,-214.1]],u:0},{k:"residential",w:6,p:[[-698.8,-174.8],[-579.7,-170.5]],u:0},{k:"residential",w:6,p:[[-728,-108.1],[-598,-81.8]],u:0},{k:"residential",w:6,p:[[-618.4,18.3],[-749.9,-9.2]],u:0},{k:"residential",w:6,p:[[-626.2,61.2],[-757.6,32.9]],u:0},{k:"residential",w:6,p:[[-251.1,-169],[-11.7,-167.9]],u:0},{k:"residential",w:6,p:[[-11.7,-167.9],[-177.6,-51.1],[-247.9,-4.6]],u:0},{k:"residential",w:6,p:[[-251.1,-169],[-201,-85],[-177.6,-51.1]],u:0},{k:"residential",w:6,p:[[-205.4,-168.8],[-144.6,-74.4]],u:0},{k:"residential",w:6,p:[[-87.2,-168.3],[-135.6,-130.7]],u:0},{k:"residential",w:6,p:[[-154.9,-167.7],[-146.4,-146.1],[-128.9,-117.8],[-111.1,-98.8]],u:0},{k:"residential",w:6,p:[[-262.4,-41.7],[-201,-85]],u:0},{k:"residential",w:6,p:[[-158.7,106.8],[-238.6,-9.8],[-318.2,-120.6],[-334.7,-120.4]],u:1},{k:"residential",w:6,p:[[-334.7,-120.4],[-247.9,-4.6],[-166.4,111.7]],u:1},{k:"residential",w:6,p:[[-454.3,-119.6],[-465.4,-87],[-417.3,-19.7]],u:0},{k:"residential",w:6,p:[[-451.2,3],[-362.3,132.1]],u:0},{k:"track",w:3.2,p:[[-566.3,-170.5],[-576,-101]],u:0},{k:"residential",w:6,p:[[-341,232.2],[-158.7,106.8]],u:0},{k:"residential",w:6,p:[[-372.1,188],[-189.6,60.4]],u:0},{k:"residential",w:6,p:[[-395.4,155],[-252.2,56.1]],u:0},{k:"residential",w:6,p:[[-383.9,100.7],[-275.1,23.5]],u:0},{k:"residential",w:6,p:[[-406,68.7],[-296.9,-7.7]],u:0},{k:"residential",w:6,p:[[-427.8,37],[-278.9,-64.9]],u:0},{k:"residential",w:6,p:[[-318.2,-38],[-229.6,88.4]],u:0},{k:"residential",w:6,p:[[-486.2,26.4],[-311.2,-90.6]],u:0},{k:"residential",w:6,p:[[83.6,-566.5],[67.4,-444.5]],u:0},{k:"residential",w:6,p:[[207.7,-551.5],[203.1,-445.4],[184.9,-388.1]],u:0},{k:"residential",w:6,p:[[315.5,-556.5],[348.2,-322.2]],u:0},{k:"residential",w:6,p:[[45.9,299.8],[65.9,321.5],[87.4,348.7]],u:0},{k:"residential",w:6,p:[[37.2,412.8],[59.4,396.4],[87.4,348.7],[126.6,321]],u:0},{k:"residential",w:6,p:[[35.7,360.6],[65.9,321.5],[108.9,292.7]],u:0},{k:"residential",w:6,p:[[5.7,-124.8],[125.3,-59.1]],u:0},{k:"unclassified",w:6.5,p:[[8.2,-306],[3.3,-202.8],[-2.5,-181.4]],u:0},{k:"residential",w:6,p:[[127.2,-1496.1],[135.3,-1447.6],[148.5,-1406.4]],u:0},{k:"residential",w:6,p:[[159.1,-1412.7],[199.4,-1351.7]],u:0},{k:"living_street",w:5,p:[[-12.5,13.8],[-27,16.9],[-43.7,35.8],[-47.2,52.7]],u:0},{k:"residential",w:6,p:[[-69.4,452.5],[-7.1,390.6]],u:0},{k:"residential",w:6,p:[[800.4,-26.9],[772,2.9],[717.5,113.5],[638.2,169.3],[460,306.4]],u:0},{k:"residential",w:6,p:[[279.3,-101.5],[305.3,-148.5]],u:0},{k:"residential",w:6,p:[[332.4,-298.9],[331.1,-295],[298.2,-262.7],[200.2,-186]],u:0},{k:"residential",w:6,p:[[317.1,-239.7],[310.1,-247.5]],u:0},{k:"residential",w:6,p:[[236,-334.5],[332.4,-298.9],[350.5,-294.4]],u:0},{k:"residential",w:6,p:[[225.8,-291.4],[244.6,-331.6]],u:0},{k:"residential",w:6,p:[[138.1,-604.6],[311.8,-656.6]],u:0},{k:"residential",w:6,p:[[289,-1544.1],[300.9,-1540.2],[313.9,-1540.9],[346.4,-1560.4],[367.1,-1565.7],[419.6,-1558.1],[462,-1561.4]],u:0},{k:"residential",w:6,p:[[-390,-1603.4],[-327.5,-1631.2]],u:0},{k:"residential",w:6,p:[[-420.2,-1506.5],[-439.2,-1499],[-459.9,-1494],[-562,-1485.4],[-605,-1485.1],[-708.5,-1471.2],[-744.5,-1469.4],[-793.4,-1459.2],[-993.2,-1440.9]],u:0},{k:"residential",w:6,p:[[-463.2,-1441.8],[-493.8,-1433.6],[-546.7,-1426.4],[-597.2,-1416.8],[-792.1,-1404.3],[-985.8,-1382.5]],u:0},{k:"residential",w:6,p:[[-1439.9,-1455.2],[-1345,-1462],[-1300.2,-1467.7],[-1283.8,-1474.7],[-1252.6,-1472.2],[-1201.3,-1473.7],[-1176,-1471.8],[-1127.4,-1486.7],[-1096.2,-1491.8],[-1064.8,-1495.3],[-1015.7,-1498.5],[-997.1,-1497.6],[-864.8,-1507.1],[-834.9,-1517],[-778.4,-1526.5],[-568.8,-1545.9],[-456.7,-1548.9]],u:0},{k:"residential",w:6,p:[[-591.5,-1348.9],[-803.5,-1326.8],[-976.5,-1304.6]],u:0},{k:"residential",w:6,p:[[-969.4,-1235.8],[-930.6,-1229.2],[-901.3,-1228.7],[-799.9,-1242.6],[-581,-1262.9]],u:0},{k:"residential",w:6,p:[[-421.1,-1668.9],[-491,-1626.2],[-529.6,-1617.3],[-620.5,-1610.3],[-741,-1592.6],[-761.4,-1581.7],[-781.4,-1575.5]],u:0},{k:"path",w:2,p:[[-585.1,-1613.9],[-573.9,-1637.3],[-551.1,-1659.5],[-533.9,-1684],[-527.9,-1708.9],[-503,-1737.3],[-498.8,-1746.6],[-476.9,-1753.2],[-459.2,-1762.4]],u:0},{k:"track",w:3.2,p:[[-440.7,-1275.2],[-445.6,-1314.1],[-445.8,-1356.3],[-450.3,-1384.2],[-459.3,-1409.2],[-463.2,-1441.8]],u:0},{k:"residential",w:6,p:[[-463.2,-1441.8],[-460.5,-1451.8],[-461.9,-1470.1],[-459.9,-1494]],u:0},{k:"residential",w:6,p:[[-588.2,-129.4],[-572.7,-125.4],[-454.3,-119.6]],u:0},{k:"residential",w:6,p:[[-564.7,-84.9],[-465.4,-87]],u:0},{k:"residential",w:6,p:[[-589.9,-120.8],[-329.2,248.9]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[-117.2,266.2]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[31.1,184.8],[59.6,164.8]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[-24.8,101.7],[-51.8,68.2]],u:0},{k:"residential",w:6,p:[[-226.4,566.7],[-486.9,377.4]],u:0},{k:"pedestrian",w:4,p:[[425.6,-341.5],[425.6,-341.5]],u:0},{k:"residential",w:6,p:[[298.2,-262.7],[227.8,-289.3],[225.8,-291.4]],u:0},{k:"residential",w:6,p:[[193,-248],[184,-231],[183.5,-214.9],[200.2,-186],[219,-163.8]],u:0},{k:"residential",w:6,p:[[219,-163.8],[231.3,-154.2]],u:0},{k:"service",w:4.6,p:[[177.6,-105.1],[173.8,-108.3]],u:0},{k:"service",w:4.6,p:[[318.4,-330.2],[322.9,-364.8]],u:0},{k:"residential",w:6,p:[[456.2,298.3],[536.5,479.6]],u:0},{k:"residential",w:6,p:[[601.7,-453.7],[548.6,-456],[203.1,-445.4],[67.4,-444.5]],u:1},{k:"track",w:3.2,p:[[-581,-1262.9],[-455.1,-1272.5],[-440.7,-1275.2]],u:0},{k:"residential",w:6,p:[[-252.8,-1624.8],[-264.9,-1613.3],[-265.8,-1600.1]],u:1},{k:"residential",w:6,p:[[16.9,-1513.2],[13.4,-1511.2],[-68.6,-1497.9]],u:0},{k:"residential",w:6,p:[[-68.6,-1497.9],[29.4,-1302.2]],u:0},{k:"residential",w:6,p:[[344.7,-1718.7],[322.6,-1647.4]],u:0},{k:"residential",w:6,p:[[329.3,-1639],[414.4,-1795.9],[440.3,-1838.3],[527.8,-2051.1],[559,-2144.3]],u:0},{k:"residential",w:6,p:[[34.3,-1483.6],[55.3,-1482.2],[67.1,-1476.8]],u:0},{k:"residential",w:6,p:[[-85.9,-1502.5],[-81.8,-1498.1],[-68.6,-1497.9]],u:0},{k:"secondary",w:9,p:[[35.2,-1490.5],[17.7,-2022.9],[15.8,-2131.8],[24.7,-2165.2],[44.2,-2193.1],[77.9,-2220.1]],u:0},{k:"track",w:3.2,p:[[-566.3,-170.5],[-542,-124]],u:0},{k:"track",w:3.2,p:[[-579.7,-170.5],[-251.1,-169]],u:0},{k:"residential",w:6,p:[[-146.4,-146.1],[-158.3,-138.4]],u:0},{k:"residential",w:6,p:[[-334.7,-120.4],[-454.3,-119.6]],u:0},{k:"primary_link",w:5.5,p:[[-172.4,194.9],[-169,154.4]],u:1},{k:"residential",w:6,p:[[-166.4,111.7],[-156.7,117.4]],u:1},{k:"residential",w:6,p:[[-542,-124],[-451.2,3]],u:0},{k:"residential",w:6,p:[[453.5,104.8],[458,109.1],[492.1,129.7],[495.5,138.9],[495.3,145.4]],u:1},{k:"residential",w:6,p:[[274.4,507.8],[260.2,485.3]],u:0},{k:"residential",w:6,p:[[189,-8.3],[227.8,-44.7]],u:1},{k:"residential",w:6,p:[[224.7,-47],[184,-11.3]],u:1},{k:"residential",w:6,p:[[153.3,23.1],[189,-8.3]],u:1},{k:"residential",w:6,p:[[184,-11.3],[148.7,19.3]],u:1},{k:"residential",w:6,p:[[-5.3,-1.7],[7,2.2],[32.4,15.2]],u:1},{k:"residential",w:6,p:[[30.1,3],[-4.6,-4.8]],u:1},{k:"residential",w:6,p:[[520,135.2],[492.1,129.7]],u:0},{k:"residential",w:6,p:[[420.9,201.9],[417.5,213.7],[444.8,274.4]],u:0},{k:"residential",w:6,p:[[245.2,531.6],[274.4,507.8],[295.7,494.6]],u:0},{k:"residential",w:6,p:[[420.4,184.9],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[353.1,-124.9],[355.8,-126.2],[371.9,-166.2]],u:0},{k:"unclassified",w:6.5,p:[[19,-431.9],[8.2,-306]],u:0},{k:"residential",w:6,p:[[9.1,-452.5],[-49.3,-483.1]],u:1},{k:"residential",w:6,p:[[524.6,-562.7],[502,-618.6]],u:1},{k:"residential",w:6,p:[[310.1,-247.5],[298.2,-262.7]],u:0},{k:"residential",w:6,p:[[210.7,-375.4],[183.7,-312]],u:0},{k:"residential",w:6,p:[[-459.9,-1494],[-453.2,-1519.1],[-456.7,-1548.9]],u:0},{k:"residential",w:6,p:[[-620.5,-1610.3],[-597.2,-1416.8],[-591.5,-1348.9],[-568.9,-1179.1]],u:0},{k:"residential",w:6,p:[[-278.7,-322.6],[-280.1,-333.7]],u:0},{k:"residential",w:6,p:[[32.4,15.2],[45.4,3.9]],u:1},{k:"residential",w:6,p:[[45.4,3.9],[30.1,3]],u:1},{k:"residential",w:6,p:[[-156.7,117.4],[-158.7,106.8]],u:1},{k:"service",w:4.6,p:[[33.1,-31.1],[54,-44.4],[72.5,-17.4]],u:0},{k:"service",w:4.6,p:[[20.9,-39.3],[33.1,-31.1],[51.5,-.9]],u:0},{k:"service",w:4.6,p:[[-520.8,425.5],[-565.3,455.3],[-556,469.1],[-463.7,407.4]],u:0},{k:"service",w:4.6,p:[[-520.8,425.5],[-479.2,396.7]],u:0},{k:"service",w:4.6,p:[[-533.9,409.8],[-520.8,425.5]],u:0},{k:"service",w:4.6,p:[[-496.7,384.2],[-456,412.7],[-452.8,418.7],[-454.2,429.4],[-483.1,449.8]],u:0},{k:"service",w:4.6,p:[[-5.3,-1.7],[-7.2,-25],[-43.7,-65.8]],u:0},{k:"service",w:4.6,p:[[-43.7,35.8],[-51.2,4.7],[-91.9,-60.8]],u:0},{k:"service",w:4.6,p:[[-90.5,82],[-113.9,37.2],[-89.3,21.5],[-57.4,59.9]],u:0},{k:"service",w:4.6,p:[[-177.4,-1266.3],[-136.4,-1273.9],[-108.4,-1263.5]],u:0},{k:"service",w:4.6,p:[[-39.7,-1107.9],[-41.8,-1161.9]],u:0},{k:"service",w:4.6,p:[[-57,-1105.6],[-55.7,-1135],[-58.5,-1159.8]],u:0},{k:"service",w:4.6,p:[[-70,-1103.9],[-73.5,-1157.9]],u:0},{k:"service",w:4.6,p:[[-87.1,-1101.6],[-89,-1130.9]],u:0},{k:"service",w:4.6,p:[[-153.6,-1123.1],[-89,-1130.9]],u:1},{k:"service",w:4.6,p:[[-89,-1130.9],[-89,-1130.9]],u:0},{k:"service",w:4.6,p:[[-149.1,-1093.4],[-23.1,-1110.1],[-24.2,-1164.1],[-29.6,-1218.9]],u:1},{k:"service",w:4.6,p:[[-75.2,108.4],[-52.1,94.5],[-40.6,111.7]],u:0},{k:"service",w:4.6,p:[[-85.2,93.5],[-63.3,126],[-24.8,101.7]],u:0},{k:"service",w:4.6,p:[[-161.3,149.1],[-137.4,152.7],[-97.4,124.7],[-94,100]],u:0},{k:"service",w:4.6,p:[[-144.8,230.5],[-57,172.3]],u:0},{k:"service",w:4.6,p:[[-154,218.7],[-166.8,229]],u:0},{k:"service",w:4.6,p:[[-166.8,229],[-166.8,229]],u:0},{k:"service",w:4.6,p:[[-417,364.9],[-384.8,402.7]],u:0},{k:"service",w:4.6,p:[[-452.9,353.6],[-432,374.1]],u:0},{k:"service",w:4.6,p:[[-432,374.1],[-432,374.1]],u:0},{k:"service",w:4.6,p:[[-644.3,513.6],[-644.3,513.6]],u:0},{k:"service",w:4.6,p:[[-176.6,-1410.8],[-183.9,-1429.5]],u:0},{k:"service",w:4.6,p:[[-202,-1399.4],[-141.6,-1426.5]],u:0},{k:"service",w:4.6,p:[[-186.9,-1317.1],[-136,-1325.1],[-130.8,-1308.4]],u:0},{k:"service",w:4.6,p:[[-181.1,-1285.4],[-117.2,-1290],[-99.1,-1235.3]],u:0},{k:"residential",w:6,p:[[-21.6,-313.7],[8.2,-306]],u:0},{k:"tertiary",w:8,p:[[364.5,598.9],[396.6,564.6],[479.9,508.5],[497.3,504]],u:0},{k:"service",w:4.6,p:[[-51.2,4.7],[-27,16.9]],u:0},{k:"path",w:2,p:[[276,-1581.4],[284.5,-1672.4]],u:0},{k:"service",w:4.6,p:[[-329.2,248.9],[-371.1,244.8],[-413.6,260.3],[-430.6,274.2],[-448.6,297.3],[-445.2,329.7]],u:0},{k:"tertiary",w:8,p:[[67.4,-444.5],[66.9,-439.6]],u:0},{k:"residential",w:6,p:[[-238,-1626.1],[-252.8,-1624.8]],u:1},{k:"residential",w:6,p:[[-484.2,-1492],[-490.7,-1547.2]],u:0},{k:"footway",w:1.6,p:[[-464.5,562.9],[-464.5,562.9]],u:0},{k:"footway",w:1.6,p:[[-165.7,-1087.1],[-148.5,-1089]],u:0},{k:"service",w:4.6,p:[[58.2,-1147.1],[65.4,-1131.6],[76.4,-1070.1]],u:0},{k:"footway",w:1.6,p:[[-556.1,484.5],[-578,499.6]],u:0},{k:"footway",w:1.6,p:[[-560.5,487.6],[-532.6,513.3],[-509.3,518.7]],u:0},{k:"footway",w:1.6,p:[[-585.2,460],[-578,466.8],[-585.1,474.7],[-573.7,485.1],[-581.9,494],[-578,499.6]],u:0},{k:"footway",w:1.6,p:[[-573.7,485.1],[-565.8,477],[-556.1,484.5]],u:0},{k:"residential",w:6,p:[[423.2,-310.3],[427.9,-376.5],[425.7,-452.5]],u:1},{k:"residential",w:6,p:[[425.7,-452.5],[417.9,-583.7]],u:1},{k:"residential",w:6,p:[[420.6,-238.5],[423.2,-310.3]],u:0},{k:"residential",w:6,p:[[-55.2,-432.2],[-68.3,-431.2]],u:1},{k:"tertiary",w:8,p:[[-55.2,-432.2],[-40.6,-432.4]],u:0},{k:"tertiary",w:8,p:[[-31.7,-442.2],[-40.6,-432.4]],u:1},{k:"tertiary",w:8,p:[[-76.8,-650.3],[-92.5,-648.1]],u:0},{k:"residential",w:6,p:[[-92.5,-648.1],[-102.1,-651]],u:1},{k:"tertiary",w:8,p:[[-167,-1205.3],[-141.8,-1205.2],[-14.7,-1221],[7.1,-1229.8],[22.4,-1242.4],[39.3,-1260.4],[51,-1282.7],[53.1,-1295.2],[55.1,-1321.8],[52.4,-1376.5],[44.8,-1385.7]],u:1},{k:"tertiary",w:8,p:[[9.5,-447.6],[-31.7,-442.2]],u:1},{k:"residential",w:6,p:[[9.5,-447.6],[11.4,-431.2]],u:1},{k:"tertiary",w:8,p:[[11.4,-431.2],[55.2,-438.3]],u:1},{k:"residential",w:6,p:[[40,-613.1],[32.1,-627.9]],u:1},{k:"residential",w:6,p:[[32.1,-627.9],[4.6,-621.6]],u:1},{k:"residential",w:6,p:[[-59.4,-639.7],[4.6,-621.6]],u:0},{k:"residential",w:6,p:[[4.6,-621.6],[40,-613.1]],u:1},{k:"residential",w:6,p:[[-152,125.1],[-156.7,117.4]],u:0},{k:"residential",w:6,p:[[-40.5,-319.3],[-48.2,-323.5],[-118.4,-328.1],[-593.8,-345.7],[-646.6,-347.3],[-730.1,-344.6],[-740.2,-342.1]],u:1},{k:"residential",w:6,p:[[-40.5,-319.3],[-35.6,-319.9]],u:1}],puentes:[{k:"secondary",p:[[-227.5,-1209.9],[-128,-1219.3]]},{k:"secondary",p:[[-128.7,-1226],[-228.3,-1216.5]]},{k:"tertiary",p:[[65.9,456.8],[98.7,475.8]]},{k:"residential",p:[[444.8,274.4],[456.2,298.3]]}],qro:[{id:"189059105",br:0,p:[[-228.3,-1216.5],[-437.8,-1191.3],[-519.8,-1183.9],[-568.9,-1179.1],[-600.3,-1174.6],[-622.7,-1169.4]]},{id:"189059107",br:0,p:[[-128,-1219.3],[-17.2,-1233.2],[2.2,-1241.3],[19.6,-1253.5],[32.5,-1268.2],[40.3,-1284.6],[45.4,-1301.5],[46.4,-1324.1],[44.8,-1385.7],[40.2,-1474.7],[37.6,-1483.2],[35.2,-1490.5]]},{id:"189059109",br:1,p:[[-227.5,-1209.9],[-128,-1219.3]]},{id:"189059111",br:0,p:[[35.2,-1490.5],[34.3,-1483.6],[33.2,-1475],[35.8,-1413],[36.9,-1385.3],[39.7,-1324.1],[38.7,-1302.7],[33.9,-1287],[26.8,-1271.9],[15,-1258.5],[-1.1,-1247.2],[-19,-1239.7],[-128.7,-1226]]},{id:"189059112",br:0,p:[[-622.7,-1169.4],[-597.3,-1168.1],[-577,-1170.1],[-528.2,-1175.2],[-227.5,-1209.9]]},{id:"189059113",br:1,p:[[-128.7,-1226],[-228.3,-1216.5]]}],areas:[{k:"residential",p:[[1659.5,-2426.2],[1659.5,-2426.2]]},{k:"edificio",p:[[370.7,-873.7],[370.7,-873.7]]},{k:"mall",p:[[-133.3,-69.5],[-133.3,-69.5]]},{k:"fuel",p:[[26.5,-28.9],[26.5,-28.9]]},{k:"hotel",p:[[54.8,-875.7],[54.8,-875.7]]},{k:"department_store",p:[[-148.7,-1151.6],[-148.7,-1151.6]]},{k:"parking",p:[[-106.6,-1152.4],[-106.6,-1152.4]]},{k:"mall",p:[[-114.2,-1088.5],[-114.2,-1088.5]]},{k:"cemetery",p:[[112,-308.7],[112,-308.7]]},{k:"churchyard",p:[[276.9,-396.7],[276.9,-396.7]]},{k:"church",p:[[281.1,-390.4],[281.1,-390.4]]},{k:"park",p:[[246.6,-889.3],[246.6,-889.3]]},{k:"edificio",p:[[-388.7,-1307.8],[-388.7,-1307.8]]},{k:"edificio",p:[[-65.5,141.6],[-65.5,141.6]]},{k:"swimming_pool",p:[[253.8,-472.9],[253.8,-472.9]]},{k:"swimming_pool",p:[[345.6,-402.1],[345.6,-402.1]]},{k:"track",p:[[-436.3,556.8],[-436.3,556.8]]},{k:"park",p:[[-216.4,-514.5],[-216.4,-514.5]]},{k:"place_of_worship",p:[[-256.7,-500.5],[-256.7,-500.5]]},{k:"place_of_worship",p:[[-243,-457.2],[-243,-457.2]]},{k:"school",p:[[-236.1,-314.1],[-236.1,-314.1]]},{k:"school",p:[[-566.8,-253.7],[-566.8,-253.7]]},{k:"school",p:[[-236.1,-314.1],[-236.1,-314.1]]},{k:"school",p:[[-297.6,-316.6],[-297.6,-316.6]]},{k:"sports_centre",p:[[-496,-321.9],[-496,-321.9]]},{k:"pitch",p:[[-196.9,339.9],[-196.9,339.9]]},{k:"grandstand",p:[[-221.9,313.3],[-221.9,313.3]]},{k:"sports_centre",p:[[-450.5,410],[-450.5,410]]},{k:"university",p:[[-483.1,337.7],[-483.1,337.7]]},{k:"park",p:[[-153.4,108.5],[-153.4,108.5]]},{k:"commercial",p:[[-353,394.9],[-353,394.9]]}],pois:[{k:"attraction",p:[-216.6,-1293]},{k:"hotel",p:[294.8,-191]},{k:"supermarket",p:[-31.3,-1085.9]},{k:"restaurant",p:[-10.7,-449.3]},{k:"pharmacy",p:[-103.8,-1107.7]},{k:"restaurant",p:[-69.8,4.5]},{k:"bank",p:[-119.3,-1112.1]},{k:"bank",p:[-123.8,-1084.9]},{k:"convenience",p:[368.6,-868.8]},{k:"cheese",p:[448.9,-821.8]},{k:"fountain",p:[318.1,-876]},{k:"hotel",p:[360.7,-798.5]},{k:"childcare",p:[425.2,-808.1]},{k:"childcare",p:[385.9,-821.9]},{k:"mall",p:[440.9,-793.9]},{k:"cheese",p:[395.6,-801.8]},{k:"bus_station",p:[-25.7,133.3]},{k:"fuel",p:[49.5,-28.3]},{k:"clinic",p:[2.8,-424.1]},{k:"hotel",p:[59.8,5.1]},{k:"restaurant",p:[79.9,-9.4]},{k:"restaurant",p:[383.4,-440.6]}],agua:[{k:"canal",p:[[-19041.5,9308.7],[-18927.7,8893.1],[-18811.6,8497.6],[-18793.2,8409.7],[-18793.2,8367.6],[-18807.9,8312.7],[-18852.2,8067.3],[-18850.3,8027],[-18810.2,7965],[-18737.9,7884.2],[-18726.9,7834.8],[-18737.9,7745.1],[-18842.4,6665.7],[-18837.4,6617.2],[-18642.1,5987.4],[-18594.2,5826.3],[-18515,5526.1],[-18418,5234.1],[-18325.2,4905.5],[-18222,4557.7],[-18021,3913.2],[-17919.9,3772.3],[-17910.6,3726.6],[-17888.5,3452],[-17866.4,3137.2],[-17840.6,3102.4],[-17805.8,3074.7],[-17618.1,2948],[-17381.9,2945],[-17160.7,2956.3],[-16971.8,3029.5],[-16912.4,3040],[-16886.2,3029.5],[-16861.6,3009.8],[-16812.6,2946.8],[-16763.9,2895.1],[-16735.1,2886.8],[-16703.4,2887.9],[-16656.2,2906.9],[-16633.8,2932.1],[-16593.3,2955.7],[-16577.3,2982.2],[-16514,3012.7],[-16379.5,3062.1],[-16333.5,3084.1],[-16287.4,3126.2],[-16273.3,3164.3],[-16253.8,3185.6],[-16242.5,3202.2],[-16213.7,3225],[-16184.2,3252.5],[-16086.6,3258],[-16003.7,3267.1],[-15950.2,3292.7],[-15887.6,3307.4],[-15843,3328.2],[-15773,3318.6],[-15758.6,3281.8],[-15739.7,3258.3],[-15683.8,3139.9],[-15662.8,3120.7],[-15548.6,3102.4],[-15489.6,3080.4],[-15465.7,3063.9],[-15408.6,3063.9],[-15012,3093.3],[-14980.2,3091.4],[-14938.7,3040.1],[-14924,3014.5],[-14861.3,3014.5],[-14831.9,3027.3],[-14809.8,3040.1],[-14791.3,3065.8],[-14789.5,3100.5],[-14749,3146.3],[-14723.2,3151.8],[-14699.2,3133.5],[-14686.3,3118.8],[-14684.5,3063.9],[-14666,3051.1],[-14642.1,3049.3],[-14612.6,3063.9],[-14594.2,3085.9],[-14592.3,3151.8],[-14551.8,3188.4],[-14538.9,3219.5],[-14546.3,3245.1],[-14546.3,3263.4],[-14529.7,3292.7],[-14435.7,3366],[-14387.8,3367.8],[-14356.5,3375.1],[-14334.4,3402.6],[-14244.1,3442.8],[-14218.3,3452],[-14198,3474],[-14190.7,3495.9],[-14172.3,3514.2],[-14170.4,3534.4],[-14146.5,3561.8],[-14131.7,3561.8],[-14076.5,3547.2],[-14031.7,3495.3],[-13995.4,3490.4],[-13960.4,3499.6],[-13909.1,3530.8],[-13867,3537.7],[-13766.3,3528.4],[-13579.6,3502.6],[-13510.8,3516.1],[-13455.5,3561.8],[-13422.4,3602.1],[-13356,3671.7],[-13291.5,3717.4],[-13236.3,3733.9],[-13175.5,3743],[-13063.1,3768.7],[-12794.1,3838.2],[-12707.5,3849.2],[-12665.1,3867.5],[-12593.3,3922.4],[-12460.6,4046.9],[-12383.2,4123.8],[-12274.5,4211.7],[-12204.5,4275.7],[-12156.6,4330.7],[-12130.8,4370.9],[-12125.3,4480.8],[-12101.3,4541.2],[-12055.3,4599.8],[-12023.9,4656.5],[-11996.3,4713.2],[-11917.1,4788.3],[-11681.2,4943.9],[-11568.8,5072.1],[-11497,5161.8],[-11395.6,5246],[-11331.2,5291.8],[-11242.7,5346.7],[-11176.4,5407.1],[-11049.3,5515.1],[-10944.2,5619.4],[-10852.1,5700],[-10741.6,5787.9],[-10631,5864.8],[-10526,5912.4],[-10321.5,5991.1],[-10067.2,6066.1],[-9951.1,6102.8],[-9866.4,6100.9],[-9827.7,6093.6],[-9755.8,6051.5],[-9700.6,6036.9],[-9553.2,6003.9],[-9403.9,5958.1],[-9302.6,5938],[-9182.8,5899.6],[-9101.8,5850.1],[-8993.1,5800.7],[-8939.6,5793.4],[-8910.1,5804.3],[-8801.4,5866.6],[-8755.4,5866.6],[-8654,5938],[-8514,6002.1],[-8453.2,6018.6],[-8446.6,6008.4],[-8370.4,5991.2],[-8287,5994.4],[-8201.6,6004.1],[-8094.9,6037.5],[-8085.7,6032.1],[-8054.2,6042.9],[-7987.1,6050.5],[-7929.2,6047.2],[-7784.5,6032.5],[-7590.6,6022.4],[-7548.4,6011.7],[-7471.2,6007.9],[-7427.5,5993.9],[-7393.9,5967.4],[-7332.9,5949.2],[-7304.4,5921.9],[-7282.8,5912.3],[-7227.8,5904.2],[-7179.1,5883.5],[-7157.5,5883.5],[-7124.8,5915.2],[-7095.6,5927.8],[-7076.8,5923.4],[-7083,5920.6],[-7057.9,5888.1],[-7024.5,5867.5],[-6979,5908.9],[-6936.3,5928.3],[-6844.3,5931.1],[-6818.5,5929.5],[-6776.8,5932.4],[-6693.2,5929.5],[-6654.3,5914.7],[-6540.1,5858.6],[-6498.4,5849.8],[-6414.8,5820.2],[-6373.1,5826.1],[-6331.3,5837.9],[-6295.2,5861.6],[-6256.2,5882.2],[-6217.2,5897],[-6119.8,5894],[-6080.8,5888.1],[-6044.6,5876.3],[-5969.4,5837.9],[-5936,5814.3],[-5911,5781.8],[-5869.2,5702.1],[-5869.2,5622.4],[-5855.3,5536.8],[-5860.9,5409.8],[-5852.5,5365.5],[-5824.7,5336],[-5791.3,5312.4],[-5752.3,5309.4],[-5716.1,5324.2],[-5702.2,5336],[-5657.6,5341.9],[-5613.1,5341.9],[-5487.8,5380.3],[-5446.1,5386.2],[-5404.3,5383.3],[-5365.3,5371.4],[-5329.1,5350.8],[-5306.9,5312.4],[-5276.3,5229.7],[-5281.8,5111.6],[-5287.4,5073.2],[-5331.9,5005.3],[-5348.6,4972.9],[-5418.2,4946.3],[-5454.4,4928.6],[-5485,4904.9],[-5521.2,4893.1],[-5560.2,4890.2],[-5585.3,4896.1],[-5649.3,4845.9],[-5671.6,4813.4],[-5685.5,4778],[-5696.6,4736.6],[-5716.1,4615.6],[-5716.1,4574.3],[-5710.5,4532.9],[-5679.9,4456.2],[-5657.6,4420.7],[-5629.8,4388.3],[-5590.8,4379.4],[-5543.5,4361.7],[-5479.5,4352.8],[-5401.5,4329.2],[-5362.5,4329.2],[-5279,4346.9],[-5209.4,4293.8],[-5162.1,4228.8],[-5098.1,4119.6],[-5075.8,4039.9],[-5045.2,3966],[-5022.9,3889.3],[-4950.5,3859.8],[-4911.6,3871.6],[-4878.2,3892.2],[-4825.3,3963.1],[-4805.8,4004.4],[-4780.7,4039.9],[-4764,4084.1],[-4744.5,4122.5],[-4736.2,4163.9],[-4708.3,4196.3],[-4649.9,4217],[-4583.1,4160.9],[-4521.9,4100],[-4527.4,4084.1],[-4502.3,4051.7],[-4471.7,3969],[-4452.2,3933.6],[-4418.8,3895.2],[-4396.5,3862.7],[-4368.7,3833.2],[-4327,3833.2],[-4243.4,3853.8],[-4221.2,3892.2],[-4210,3933.6],[-4204.5,3974.9],[-4179.4,4013.3],[-4143.2,4031],[-4087.5,4051.7],[-4037.4,4060.5],[-3965.6,4055.9],[-3922.9,4058.8],[-3876,4036.9],[-3856.5,4001.5],[-3825.8,3971.9],[-3806.4,3939.5],[-3767.4,3933.6],[-3764.6,3939.5],[-3728.4,3960.1],[-3689.4,3966],[-3650.5,3980.8],[-3614.3,4001.5],[-3589.2,4036.9],[-3553,4051.7],[-3466.7,4063.5],[-3425,4051.7],[-3313.6,3986.7],[-3277.4,3974.9],[-3244,3954.2],[-3216.2,3921.8],[-3199.5,3883.4],[-3191.1,3842],[-3174.4,3800.7],[-3141,3777.1],[-3124.3,3738.7],[-3096.5,3709.2],[-3065.9,3685.6],[-3063.1,3644.2],[-3090.9,3567.4],[-3093.7,3529.1],[-3121.5,3481.8],[-3168.9,3413.9],[-3180,3375.5],[-3174.4,3251.5],[-3166.1,3207.2],[-3146.6,3171.8],[-3113.2,3142.3],[-3071.4,3133.4],[-3035.2,3115.7],[-2968.4,3074.4],[-2960.1,3030.1],[-2932.2,2997.6],[-2935,2956.3],[-2943.4,2914.9],[-2946.2,2832.3],[-2954.5,2790.9],[-2948.9,2752.6],[-2954.5,2714.2],[-2954.5,2675.8],[-2937.8,2637.4],[-2904.4,2619.7],[-2862.6,2625.6],[-2820.9,2640.4],[-2754.1,2711.2],[-2704,2785],[-2662.2,2858.8],[-2651.1,2903.1],[-2637.1,2988.7],[-2623.2,3030.1],[-2562,3109.8],[-2556.4,3151.1],[-2528.6,3183.6],[-2506.3,3222],[-2489.6,3260.4],[-2503.5,3301.7],[-2509.1,3343.1],[-2489.6,3381.4],[-2461.8,3413.9],[-2436.7,3452.3],[-2420,3493.6],[-2408.9,3617.6],[-2414.4,3700.3],[-2403.3,3744.6],[-2372.7,3777.1],[-2317,3847.9],[-2239,3868.6],[-2202.9,3892.2],[-2136,3948.3],[-2097.1,3948.3],[-2060.9,3924.7],[-2038.6,3886.3],[-2033,3847.9],[-2005.2,3768.2],[-1941.2,3712.1],[-1899.4,3647.2],[-1899.4,3567.4],[-1879.9,3487.7],[-1891.1,3408],[-1891.1,3369.6],[-1874.4,3289.9],[-1881.2,3192.7],[-1902.9,3135.8],[-1906.4,3095.1],[-1891.6,3056.4],[-1888.6,3023],[-1901.4,2965.6],[-1902.4,2910.3],[-1894.5,2872.2],[-1886.2,2855.2],[-1853.7,2826],[-1830.1,2833],[-1735.4,2880.2],[-1615.7,2889.1],[-1432,2924.5],[-1167.5,2850.7],[-1078.5,2511.1],[-986.6,1991.5],[-630.2,1719.9],[-262.8,1362.6],[-54,834.1],[-47.1,603.9],[-12.5,566.5],[-12.4,551.6],[-6.5,540.1],[25.3,522.5],[62.6,507.7],[70.1,502.2],[74,480.6],[96.1,438.6],[121.8,422.8],[166.3,404.1],[258.3,359.9],[522.4,251.1],[567.1,199.9],[645.8,149.6],[701.8,104.3],[723.9,48.2],[718,-19.7],[749.6,-120.1],[777.1,-167.6],[815.4,-209.4],[858,-242.9],[936,-277.1],[979.5,-310.6],[1142.8,-518],[1171.6,-633.9],[975.1,-924.6],[820.1,-962],[655.2,-1421.8],[663,-1543],[834.5,-1738.1],[889.6,-1930.8],[984.9,-1994.6],[1059.9,-1991.7],[1425,-1854.7],[1473.9,-1882.8],[1504.9,-1944.3],[1518.6,-2203.1],[1554.5,-2238.9],[1610.5,-2259.1],[1769.1,-2264.3],[2205.1,-2229.4],[2294,-2249.2],[2331.3,-2293.5],[2340.8,-2413.7],[2372.6,-2520.5],[2468.2,-2609.3],[2555.3,-2633.9],[2720.7,-2506.3],[2879.8,-2393.2],[3433.1,-2378.7],[3553.6,-2445.1],[3880.2,-2426.7],[4148.7,-2631.8],[4297.1,-2632.9],[4435.3,-2728.8],[4676.8,-2704.7],[4773.9,-2608.4],[4856.9,-2521.9],[5124.2,-2495.6],[5171.9,-2441],[5224.8,-2482.3],[5243.4,-2588.3],[5362.2,-2676.8],[5452.7,-2755.7],[5541.5,-2846.6],[5585,-2937.2],[5644.4,-2947.4],[5710,-2968.5],[5840.7,-3019.4],[5906.9,-2973.4],[5982.5,-2967.2],[6099.1,-2932],[6205.7,-2909.3],[6329.2,-2920],[6425.9,-2960.6],[6480,-2980.6],[6598.6,-2948.9],[6764.1,-2859.4],[6833.1,-2802.7],[7281.2,-2695.5]]},{k:"stream",p:[[-473.9,376.7],[-213.6,571.6],[-172.4,592.5]]},{k:"stream",p:[[-495,350.7],[-473.9,376.7]]},{k:"stream",p:[[-982.4,-280.3],[-765.6,-23.3],[-771.5,52.9],[-761.9,62.5],[-689.9,76.4],[-577.4,180.5],[-495,350.7]]}],fuente:"\xA9 colaboradores de OpenStreetMap (ODbL 1.0), recorte del 14-dic-2026; sin nombres ni datos de contacto"};var{s0:go,ds:_o,p:Wi}=$n.cl,Sr=Wi.length,Us=go,rh=go+_o*(Sr-1);function $_(i){let t=(Math.min(Math.max(i,Us),rh)-go)/_o,e=Math.min(Sr-2,Math.floor(t));return[e,t-e]}function Xi(i){if(i<Us||i>rh){let r=i<Us?0:Sr-1,a=Wi[r],o=Wi[i<Us?1:Sr-2],c=Math.hypot(a[0]-o[0],a[1]-o[1])||1,l=Math.abs(i-(i<Us?Us:rh));return[a[0]+(a[0]-o[0])/c*l,a[1]+(a[1]-o[1])/c*l]}let[t,e]=$_(i),n=Wi[t],s=Wi[t+1];return[n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e]}function xd(i){let t=_o*1.5,e=Xi(i-t),n=Xi(i+t),s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[s/a,r/a]}function J_(i){let[t,e]=xd(i);return[-e,t]}function Jn(i){let[t,e]=xd(i);return Math.atan2(-t,-e)}function re(i,t){let e=Xi(t),n=J_(t);return[e[0]+i*n[0],e[1]+i*n[1]]}function qi(i,t,e=0){let n=-t,s=re(i,n);return[s[0],s[1],e+Jn(n)]}function Yi(i,t,e){let n=qi(i,e);return[n[0],t,n[1]]}function _i(i,t){let e=1e18,n=0;for(let s=0;s<Sr;s++){let r=(Wi[s][0]-i)**2+(Wi[s][1]-t)**2;r<e&&(e=r,n=s)}return[Math.sqrt(e),go+n*_o]}var jn={semana:{nombre:"Entre semana, hora pico",mult:1,D:.506,C:80,saturado:!1,peorX:.853,qNB:1050,qSB:1025,qLat:250,qLat6:280,off:[0,26,34,79,0,42],cr:[{Gi:6.2,Gm:37.4,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:3,gped:13.9,Xm:.676,Xl:.602,cola:88},{Gi:6.3,Gm:38.5,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.6,gped:17,Xm:.657,Xl:.602,cola:86},{Gi:6.3,Gm:38.5,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.6,gped:17,Xm:.657,Xl:.602,cola:86},{Gi:6.3,Gm:38.3,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.8,gped:18.2,Xm:.66,Xl:.602,cola:87},{Gi:6.3,Gm:38.6,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.5,gped:16.4,Xm:.655,Xl:.602,cola:86},{Gi:6,Gm:29.6,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:.853,Xl:.674,cola:102}],prog:{coord:{NB:{demora:29.8,paradas:1.93,sin_parar:.138},SB:{demora:30.7,paradas:2.26,sin_parar:.125}},azar:{NB:{demora:70.4,paradas:3.24,sin_parar:.009},SB:{demora:71,paradas:3.25,sin_parar:.008}}}},finde:{nombre:"Fin de semana normal",mult:1.3,D:.55,C:85,saturado:!0,peorX:1.108,qNB:1500,qSB:1227,qLat:300,qLat6:364,off:[0,56,47,52,16,16],cr:[{Gi:7,Gm:36.6,y1:4.6,ar1:.6,Gl:25,y2:3,ar2:3,gped:13.9,Xm:1.049,Xl:.614,cola:225},{Gi:7.2,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.019,Xl:.614,cola:184},{Gi:7.2,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.019,Xl:.614,cola:184},{Gi:7.1,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.8,gped:18.2,Xm:1.024,Xl:.614,cola:191},{Gi:7.2,Gm:37.7,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.5,gped:16.4,Xm:1.016,Xl:.614,cola:181},{Gi:6,Gm:34.6,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:1.108,Xl:.931,cola:298}],prog:{coord:{NB:{demora:36.4,paradas:2.41,sin_parar:.076},SB:{demora:33.2,paradas:1.29,sin_parar:.059}},azar:{NB:{demora:80.8,paradas:3.38,sin_parar:.006},SB:{demora:82.8,paradas:3.4,sin_parar:.007}}}},feria:{nombre:"Feria o puente: \xE9xodo del domingo",mult:1.6,D:.65,C:85,saturado:!0,peorX:1.595,qNB:2150,qSB:1158,qLat:400,qLat6:448,off:[0,26,34,54,69,15],cr:[{Gi:7.2,Gm:36.4,y1:4.6,ar1:.6,Gl:25,y2:3,ar2:3,gped:13.9,Xm:1.508,Xl:.818,cola:974},{Gi:7.3,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.465,Xl:.818,cola:930},{Gi:7.3,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.465,Xl:.818,cola:930},{Gi:7.3,Gm:37.3,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.8,gped:18.2,Xm:1.472,Xl:.818,cola:937},{Gi:7.3,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.5,gped:16.4,Xm:1.462,Xl:.818,cola:926},{Gi:6.1,Gm:34.5,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:1.595,Xl:1.145,cola:1054}],prog:{coord:{NB:{demora:15.1,paradas:2.34,sin_parar:.406},SB:{demora:68.6,paradas:3.54,sin_parar:0}},azar:{NB:{demora:81.9,paradas:3.48,sin_parar:.007},SB:{demora:83.1,paradas:3.43,sin_parar:.005}}}}};var Lt=[0,322,439,659,883,1233],oh=["Ni\xF1os H\xE9roes","V. Carranza","Ju\xE1rez Pte.","Lucio Blanco","\xC1. Obreg\xF3n","Entronque QRO 200"],Je=-150,je=1403,wn=[1233-11.5,1233+11.5],hn=100,wr=13.5,Zi=[4.75,8.25],Ae=9,Fe=Lt[1]-12-72,j_=7,Er=15,K_=7,Q_=5,yd={semana:[0,19,26,55,24,28],finde:[0,20,28,59,25,29],feria:[0,20,28,59,25,29]},Qn=[[!1,!0,!0,!0,!0,!0],[!0,!1,!0,!0,!1,!1]],Sn=75,ti=1.75,tx=.14,ex=60,vd=(i,t)=>t===5?wn[i]:Lt[t];function nx(i,t){let e=vd(i,t),n=i===0?1:-1,s=i===0?e-Ae:e+Ae,r=i===0?e+1.75:e-1.75,a=[n*ti,s],o=[n*ti,r],c=[-n*16,r],l=[],h=0;for(let d=0;d<=24;d++){let u=d/24,f=(1-u)*(1-u),m=2*u*(1-u),_=u*u,g=[f*a[0]+m*o[0]+_*c[0],f*a[1]+m*o[1]+_*c[1]];d&&(h+=Math.hypot(g[0]-l[d-1][0],g[1]-l[d-1][1])),l.push([g[0],g[1],h])}return{P0:a,P2:c,pts:l,L:h,s0:s,st:r,sg:n}}var Ke=[{c:0,lado:"E",carriles:1,fase:0,sOff:0,giraDer:!0},{c:1,lado:"W",carriles:1,fase:0,sOff:0},{c:2,lado:"E",carriles:1,fase:0,sOff:0},{c:3,lado:"E",carriles:1,fase:0,sOff:0},{c:4,lado:"E",carriles:1,fase:0,sOff:0},{c:5,lado:"W",carriles:2,fase:0,sOff:-11.5},{c:5,lado:"E",carriles:2,fase:1,sOff:11.5}];function Kn(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ah=class{constructor(t,e){this.sim=t,this.i=e,this.nLat=e===5?2:1,this.estado="MG",this.tIn=0,this.lat=0,this.forceOff=0,this.pedCall=!1,this.pedAct=!1,this.pedDisplay="DW",this.preempt=null,this.latCall=[!1,!1],this.vacio=[0,0],this.servir=[!1,!1],this.salto=0,this.latLanes=[t.latLane(e,0),t.latLane(e,1)],this.izqCall=!1,this.vacioIzq=0,this.izqCallD=[!1,!1],this.vacioIzqD=[0,0],this.aSolo=-1,this.hist=[]}tHastaVerde(){let t=this.plan,e=this.estado;return e==="MG"?0:e[0]==="A"?1e3:e==="MY"?t.y1+t.ar1+1e3:e==="MR"?1e3:e==="LG"?this.glFase()-this.tIn+t.y2+t.ar2:e==="LY"?t.y2-this.tIn+t.ar2:t.ar2-this.tIn}get plan(){return this.sim.plan.cr[this.i]}get tieneBahia(){return Qn[0][this.i]||Qn[1][this.i]}get C(){return this.sim.plan.C}get off(){return this.sim.offsets[this.i]}glFase(){return this.plan.Gl/this.nLat}proximoForceOff(t,e){let n=this.C,s=this.plan.Gm,r=this.off,a=Math.ceil((t+e-s-r)/n);return r+a*n+s}inicializar(t){let e=this.C,n=this.plan,s=this.nLat,r=this.glFase(),a=[["MG",n.Gm],["MY",n.y1],["MR",n.ar1]];for(let l=0;l<s;l++)a.push(["LG",r,l],["LY",n.y2,l],["LR",n.ar2,l]);this.tieneBahia&&n.Gi>0&&a.push(["AG",n.Gi],["AY",n.y1],["AR",n.ar1]);let o=((t-this.off)%e+e)%e,c=0;for(let[l,h,d]of a){if(o<c+h){this.estado=l,this.tIn=o-c,this.lat=d||0;break}c+=h}this.hist.push([t-this.tIn,this.estado==="MG"?1:this.estado==="AG"?2:0]),this.forceOff=this.estado==="MG"?t-this.tIn+n.Gm:this.proximoForceOff(t,0),this.servir=[!0,!0],this.estado==="LG"&&(this.pedAct=this.sim.opts.peaton)}tras(){let t=this.sim.opts;!this.preempt&&this.tieneBahia&&this.plan.Gi>0&&(!t.deteccion||this.izqCall)?(this.aSolo=t.deteccion&&t.anticipado&&this.izqCallD[0]!==this.izqCallD[1]?this.izqCallD[0]?0:1:-1,this.irA("AG")):this.irA("MG")}cabezal(t,e){let n=this.estado;return t==="M"?n==="MG"?"G":n==="MY"?"Y":this.aSolo===e&&(n==="AG"||n==="AY"||n==="AR")?"G":"R":t==="A"?this.aSolo>=0&&this.aSolo!==e?"R":n==="AG"?"G":n==="AY"?"Y":"R":n==="LG"&&this.lat===e?"G":n==="LY"&&this.lat===e?"Y":"R"}llamarPeaton(){return!this.sim.opts.peaton||this.i===5?!1:(this.pedCall||(this.pedCall=!0,this.sim.msg(this.i,this.i,"ped","bot\xF3n peatonal")),!0)}solicitarPreempt(t,e){if(this.preempt){this.preempt.vence=e+6;return}this.preempt={dir:t,desde:e,vence:e+6,ya:!1},this.sim.msg(this.i,this.i,"preempt","ambulancia "+(t>0?"\u2191":"\u2193"))}paso(t,e){let n=this.sim,s=n.opts,r=this.plan;this.tIn+=e;for(let o=0;o<this.nLat;o++){let c=this.latLanes[o],l=!1;for(let h of c)for(let d of h.cars)if(d.u>h.stopU-40&&d.u<h.stopU+3){l=!0;break}this.latCall[o]=l,this.vacio[o]=l?0:this.vacio[o]+e}{let o=!1;for(let c of[0,1]){let l=n.izqLane[c][this.i];if(l){for(let h of l.cars)if(h.u>l.stopU-40&&h.u<l.stopU+3){o=!0;break}}}this.izqCall=o,this.vacioIzq=o?0:this.vacioIzq+e;for(let c of[0,1]){let l=n.izqLane[c][this.i],h=!1;if(l){for(let d of l.cars)if(d.u>l.stopU-40&&d.u<l.stopU+3){h=!0;break}}this.izqCallD[c]=h,this.vacioIzqD[c]=h?0:this.vacioIzqD[c]+e}}if(this.preempt){let o=this.preempt;t>o.vence?(this.preempt=null,this.recuperar(t)):s.preempcion||(this.preempt=null)}let a=this.preempt;switch(this.estado){case"MG":if(a){this.forceOff=Math.max(this.forceOff,t+4);break}if(t>=this.forceOff&&this.tIn>=Er){if(!(s.deteccion?this.latCall[0]||this.latCall[1]||this.pedCall||this.tieneBahia&&this.plan.Gi>0&&this.izqCall:!0)){this.forceOff=this.proximoForceOff(t+1,1),this.salto++;break}this.servir=s.deteccion?[this.latCall[0]||this.nLat===1&&this.pedCall,this.latCall[1]]:[!0,!0],this.irA("MY")}break;case"MY":this.tIn>=r.y1&&this.irA("MR");break;case"MR":if(this.tIn>=r.ar1){if(a){this.irA("MG");break}let o=this.servir[0]?0:this.nLat>1&&this.servir[1]?1:-1;o<0?this.tras():(this.lat=o,this.irA("LG"))}break;case"LG":{let o=this.glFase(),c=this.pedAct?Math.min(r.gped,o):0;this.pedDisplay=this.pedAct?this.tIn<j_?"W":this.tIn<c?"F":"DW":"DW";let l=this.tIn>=o;if(s.deteccion&&!l){let h=Math.max(K_,c);l=this.tIn>=h&&this.vacio[this.lat]>=2.5}a&&this.tIn>=3&&(l=!0),l&&this.irA("LY");break}case"LY":this.tIn>=r.y2&&this.irA("LR");break;case"LR":if(this.tIn>=r.ar2){let o=this.lat+1;!a&&o<this.nLat&&this.servir[o]?(this.lat=o,this.irA("LG")):this.tras()}break;case"AG":{let o=this.tIn>=r.Gi;s.deteccion&&!o&&(o=this.tIn>=Q_&&(this.aSolo>=0?this.vacioIzqD[this.aSolo]:this.vacioIzq)>=2),a&&this.tIn>=2&&(o=!0),o&&this.irA("AY");break}case"AY":this.tIn>=r.y1&&this.irA("AR");break;case"AR":this.tIn>=r.ar1&&this.irA("MG");break}this.estado!=="LG"&&(this.pedDisplay="DW")}irA(t){let e=this.sim.opts;this.estado=t,this.tIn=0,this.hist.push([this.sim.t,t==="MG"?1:t==="AG"?2:0]),this.hist.length>500&&this.hist.shift(),t==="LG"&&(this.pedAct=!!(e.peaton&&this.i!==5&&(this.pedCall||!e.deteccion)),this.pedAct&&(this.pedCall=!1)),t==="MG"&&(this.aSolo=-1,this.forceOff=this.proximoForceOff(this.sim.t,Er),this.servir=[!0,!0])}recuperar(t){this.estado==="MG"&&(this.forceOff=this.proximoForceOff(t,Er)),this.sim.msg(this.i,this.i,"sync","recupera coordinaci\xF3n")}},Tr=class{constructor(t={}){this.opts=Object.assign({escenario:"semana",coordinar:!0,deteccion:!0,preempcion:!0,peaton:!0,puente:!1,anticipado:!0,semilla:20261214,auto:!1},t),this.t=0,this.plan=jn[this.opts.escenario],this.planKey=this.opts.escenario,this.msgs=[],this.bitacora=[],this.rngA=[Kn(this.opts.semilla),Kn(this.opts.semilla+1)],this.seqDir=[0,0],this.trayObj=null,this.tray=null,this.rngV=Kn(this.opts.semilla+7),this.rngL=Ke.map((e,n)=>Kn(this.opts.semilla+100+n)),this.rngP=Kn(this.opts.semilla+500),this.offsets=this.calcOffsets(this.planKey),this.lanes=[],this.armarCarriles(),this.ctrls=[];for(let e=0;e<6;e++)this.ctrls.push(new ah(this,e));for(let e of this.ctrls)e.inicializar(0);this.nextArr=[[0,0],[0,0]],this.pend=[[],[]],this.latNext=Ke.map(()=>0);for(let e=0;e<2;e++)this.nextArr[e]=this.expo(e,this.qDir(e));this.latNext=Ke.map((e,n)=>this.expo(n+2,this.qLat(n))),this.ambs=[],this.peds=[],this.pedNext=[0,0,0,0,0,0],this.pedNext=this.pedNext.map((e,n)=>this.expoPed(n)),this.id=1,this.M={n:0,demora:[],paradas:[],sinParar:[],porDir:[[],[]],amb:[],pedEsperas:[],pedTPuente:[],pedTNivel:[],pedExpuestos:0,pedPuente:0,pedNivel:0,pedRefugio:0,salidas:0,latDemora:[],izq:0},this.conteo=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],this.ventana=[],this.planDesde=0,this.cicloN=-1,this.trazas=[],this.nTraza=0}reaplicar(){this.offsets=this.calcOffsets(this.planKey);for(let t of this.ctrls)t.estado==="MG"&&(t.forceOff=t.proximoForceOff(this.t,Er))}calcOffsets(t){let e=jn[t];return this.opts.coordinar?e.off.slice():(yd[t]||yd.finde).slice()}msg(t,e,n,s){this.msgs.push({de:t,a:e,tipo:n,texto:s,t:this.t}),(n!=="sync"||s)&&(this.bitacora.unshift({t:this.t,de:t,a:e,tipo:n,texto:s}),this.bitacora.length>12&&this.bitacora.pop())}expo(t,e){let n=t<2?this.rngA[t]:this.rngL[t-2];return this.t-Math.log(1-n())/Math.max(e/3600,1e-6)}expoPed(t){let e=this.lamPed(t)/3600;return this.t-Math.log(1-this.rngP())/Math.max(e,1e-6)}lamPed(t){if(t===5)return 0;let e=this.opts.escenario,n=e==="feria"?55:e==="finde"?38:20;return t===1?n*2.2:n}get esc(){return jn[this.opts.escenario]}qDir(t){return t===0?this.esc.qNB:this.esc.qSB}qLat(t){return Ke[t].c===5?this.esc.qLat6:this.esc.qLat}armarCarriles(){this.main=[[],[]];for(let t=0;t<2;t++)for(let e=0;e<2;e++){let n=je-Je,s={tipo:"main",dir:t,k:e,len:n,cars:[],stops:[],pedU:null};for(let r=0;r<6;r++){let a=r===5?wn:[Lt[r]];for(let o of a){let c=t===0?o-Ae:o+Ae;s.stops.push({u:t===0?c-Je:je-c,c:r,cab:"M"+t,s:c})}}s.stops.sort((r,a)=>r.u-a.u),s.bays=[],this.main[t].push(s),this.lanes.push(s)}this.izqLane=[[null,null,null,null,null,null],[null,null,null,null,null,null]];for(let t=0;t<2;t++)for(let e=0;e<6;e++){if(!Qn[t][e])continue;let n=nx(t,e),s=vd(t,e),r=t===0?s-Ae:s+Ae,a={tipo:"izq",dir:t,c:e,k:0,tr:n,cars:[],stopU:Sn,len:Sn+n.L+ex,stops:[{u:Sn,c:e,cab:"A"+t,s:r}]};this.izqLane[t][e]=a,this.lanes.push(a);let o=t===0?r-Sn-Je:je-(r+Sn);this.main[t][0].bays.push({c:e,uStart:o,lane:a})}this.lat=Ke.map((t,e)=>{let n=[];for(let s=0;s<t.carriles;s++){let r={tipo:"lat",idx:e,c:t.c,lado:t.lado,k:s,len:2*hn,cars:[],stopU:hn-wr,stops:[{u:hn-wr,c:t.c,cab:"L"+t.fase}]};if(t.giraDer){let a=Lt[t.c]+t.sOff+1.75+3.5*s,o=wr,c=Zi[1],l=[],h=0;for(let d=0;d<=16;d++){let u=d/16,f=(1-u)*(1-u),m=2*u*(1-u),_=u*u,g=[f*o+m*c+_*c,f*a+m*a+_*(a+(o-c))];d&&(h+=Math.hypot(g[0]-l[d-1][0],g[1]-l[d-1][1])),l.push([g[0],g[1],h])}r.giro={pts:l,L:h},r.len=hn-wr+h+45}n.push(r),this.lanes.push(r)}return n})}latLane(t,e){let n=[];return Ke.forEach((s,r)=>{s.c===t&&s.fase===e&&n.push(...this.lat[r])}),n}pose(t,e){if(t.tipo==="main"){let a=t.dir===0?Je+e:je-e;return[(t.dir===0?1:-1)*Zi[t.k],-a,t.dir===0?0:Math.PI]}if(t.tipo==="izq"){let a=t.tr,o=a.sg;if(e<=Sn)return[o*ti,-(a.s0-o*(Sn-e)),t.dir===0?0:Math.PI];let c=e-Sn;if(c<=a.L){let l=1;for(;l<a.pts.length-1&&a.pts[l][2]<c;)l++;let h=a.pts[l-1],d=a.pts[l],u=(c-h[2])/Math.max(d[2]-h[2],1e-6),f=h[0]+u*(d[0]-h[0]),m=h[1]+u*(d[1]-h[1]);return[f,-m,Math.atan2(-(d[0]-h[0]),d[1]-h[1])]}return[a.P2[0]-o*(c-a.L),-a.st,o>0?Math.PI/2:-Math.PI/2]}if(t.giro){let a=t.giro,o=hn-wr,c=1.75+3.5*t.k,l=Lt[t.c]+Ke[t.idx].sOff+c;if(e<=o)return[hn-e,-l,Math.PI/2];let h=e-o;if(h<=a.L){let u=1;for(;u<a.pts.length-1&&a.pts[u][2]<h;)u++;let f=a.pts[u-1],m=a.pts[u],_=(h-f[2])/Math.max(m[2]-f[2],1e-6);return[f[0]+_*(m[0]-f[0]),-(f[1]+_*(m[1]-f[1])),Math.atan2(-(m[0]-f[0]),m[1]-f[1])]}let d=a.pts[a.pts.length-1];return[d[0],-(d[1]+(h-a.L)),0]}let n=Ke[t.idx],s=Lt[n.c]+n.sOff,r=(n.lado==="E"?1:-1)*(1.75+3.5*t.k);return n.lado==="E"?[hn-e,-(s+r),Math.PI/2]:[-hn+e,-(s+r),-Math.PI/2]}nuevoVehiculo(t){let e=this.rngV,n=t==="amb"?6.2:e()<.05?9:4.5,s=Math.floor(e()*7);return{id:this.id++,u:0,v:0,len:n,v0:t==="amb"?16.7:12.5*(.88+.24*e()),col:s,tipo:t,t0:this.t,paradas:0,parado:!1,desv:0}}spawnMain(){for(let t=0;t<2;t++){for(;this.t>=this.nextArr[t];){let e=this.nuevoVehiculo("car");e.dir=t,e.seq=this.seqDir[t]++;let n=Kn(((this.opts.semilla|0)+1)*2654435761+t*40503+e.seq*2246822519>>>0);e.len=n()<.05?9:4.5,e.col=Math.floor(n()*7),e.v0=12.5*(.88+.24*n()),this.trayObj&&this.trayObj.d===t&&e.seq===this.trayObj.seq&&(e.len=4.5,e.tray=!0,e.noGira=!0,this.tray=e,this.trayObj=null),this.pend[t].push(e),this.nextArr[t]=this.expo(t,this.qDir(t))}for(;this.pend[t].length;){let e=null,n=-1;for(let r of this.main[t]){let a=r.cars[r.cars.length-1],o=a?a.u-a.len:1e9;o>n&&(n=o,e=r)}let s=this.pend[t][0];if(n<9)break;this.pend[t].shift(),s.u=0,s.v=Math.min(s.v0*.9,n>40?99:6),s.lane=e,s.t0=this.t,this.nTraza++%9===0&&(s.traza={dir:t,pts:[]},this.trazas.push(s.traza)),e.cars.push(s)}}Ke.forEach((t,e)=>{for(;this.t>=this.latNext[e];){let n=this.lat[e][Math.floor(this.rngL[e]()*this.lat[e].length)],s=n.cars[n.cars.length-1];if(!s||s.u-s.len>9){let r=this.nuevoVehiculo("car");r.u=0,r.v=6,r.v0=9.5*(.9+.2*this.rngV()),r.lane=n,r.lat=!0,r.t0=this.t,n.cars.push(r)}this.latNext[e]=this.expo(e+2,this.qLat(e))}})}acel(t,e,n){let c=e.v0,l=1e9,h=e.v;n&&(l=n.u-n.len-e.u,h=n.v);for(let m of t.stops){if(m.u<e.u+.01)continue;if(m.u-e.u>140)break;let g=this.ctrls[m.c].cabezal(m.cab[0],m.cab.length>1?+m.cab[1]:0);if(g==="G")continue;let p=m.u-e.u;if(!(g==="Y"&&p<e.v*e.v/(2*3.5))){p<l&&(l=p,h=0);break}}if(t.pedUs)for(let m of t.pedUs)m>e.u&&m-e.u<l&&(l=m-e.u-1.5,h=0);let d=e.v-h,u=2+Math.max(0,e.v*1.4+e.v*d/(2*Math.sqrt(1.5*2.5))),f=1.5*(1-Math.pow(e.v/c,4)-Math.pow(u/Math.max(l,.1),2));return Math.max(f,-9)}moverCarril(t,e){let n=t.cars,s=null;for(let r=0;r<n.length;r++){let a=n[r],o=r>0?n[r-1]:null,c=this.acel(t,a,o);if(a.acc=c,a.v=Math.max(0,a.v+c*e),a.u+=a.v*e,a.v<.5?a.parado||(a.parado=!0,a.paradas++):a.v>2.5&&(a.parado=!1),a.xoff&&(a.xoff*=Math.pow(.5,e/.55),Math.abs(a.xoff)<.01&&(a.xoff=0)),t.bays&&t.bays.length&&a.len<6&&a.tipo==="car"&&!a.noGira)for(let l of t.bays)a.u>=l.uStart&&a.u<l.uStart+12&&!(a.dec&&a.dec[l.c])&&((a.dec=a.dec||{})[l.c]=!0,this.rngV()<tx&&(s=s||[]).push([a,l]))}if(s)for(let[r,a]of s){let o=a.lane.cars[a.lane.cars.length-1];o&&o.u-o.len<9||(n.splice(n.indexOf(r),1),r.xoff=(t.dir===0?1:-1)*(Zi[0]-ti),r.u=Math.max(0,r.u-a.uStart),r.lane=a.lane,r.izq=!0,r.nLeft=1,a.lane.cars.push(r),this.M.izq++)}for(;n.length&&n[0].u>t.len;){let r=n.shift();this.salida(t,r)}}seguirViaje(t,e=2){this.tray=null,this.trayObj={d:t,seq:this.seqDir[t]+e}}salida(t,e){t.tipo==="main"&&(e.fin=this.t);let n=this.t-e.t0;if(t.tipo!=="izq")if(t.tipo==="main"){let s=Math.max(0,n-(t.len-0)/e.v0);this.M.demora.push(s),this.M.paradas.push(e.paradas),this.M.sinParar.push(e.paradas===0?1:0),this.M.porDir[t.dir].push(s),this.M.demora.length>300&&(this.M.demora.shift(),this.M.paradas.shift(),this.M.sinParar.shift()),this.M.porDir[t.dir].length>200&&this.M.porDir[t.dir].shift(),this.M.salidas++}else this.M.latDemora.push(Math.max(0,n-t.len/e.v0)),this.M.latDemora.length>200&&this.M.latDemora.shift()}lanzarAmbulancia(t){let e=this.nuevoVehiculo("amb");return e.dir=t,e.u=0,e.v=14,e.t0=this.t,e.sigue=!0,e.cruzados=[],this.ambs.push(e),this.msg(0,0,"preempt","ambulancia en camino "+(t===0?"\u2191 norte":"\u2193 sur")),e}ambPos(t){return t.dir===0?Je+t.u:je-t.u}pasoAmb(t,e){let n=this.main[t.dir][0],s=this.opts,r=16.7;if(s.preempcion)for(let o of n.stops){let c=o.u-t.u;if(c<-2||c>330)continue;let l=this.ctrls[o.c];if(c/Math.max(t.v,8)<22){if(!l.preempt){let h=t.dir===0?o.c-1:o.c+1;h>=0&&h<=5&&h!==o.c&&this.msg(h,o.c,"preempt","aviso por la red")}l.solicitarPreempt(t.dir===0?1:-1,this.t)}}for(let o of n.stops){if(o.u<t.u-2)continue;let c=o.u-t.u;if(c>130)break;let l=this.ctrls[o.c],h=l.cabezal("M",t.dir);if(h!=="G"&&!(s.preempcion&&l.preempt)){c<40&&(r=Math.min(r,3.2+.18*Math.max(0,c-8)));break}if(h!=="G"&&s.preempcion&&l.preempt){c<25&&(r=Math.min(r,7));break}}let a=r>t.v?2.2:-4;t.v=Math.max(.5,t.v+Math.sign(r-t.v)*Math.min(Math.abs(r-t.v),Math.abs(a)*e)),t.u+=t.v*e;for(let o of n.stops)if(t.u>o.u+3&&!t.cruzados.includes(o.u)){t.cruzados.push(o.u);let c=this.ctrls[o.c];c.preempt&&t.cruzados.length&&(c.preempt.vence=Math.min(c.preempt.vence,this.t+1.5))}t.u>n.len&&(this.M.amb.push({t:this.t-t.t0,dir:t.dir}),this.ultimaAmb={tr:t.tr||[],dir:t.dir,t:this.t},this.ambs.splice(this.ambs.indexOf(t),1))}nuevoPeaton(t,e){let n=this.rngP,s=n()<.5?"W":"E",r=.85+.5*n()+(n()<.12?-.25:0),a=t===1&&this.opts.puente&&n()<ix,o={id:this.id++,c:t,desde:s,v:Math.max(.6,r),x:s==="W"?-13:13,estado:"espera",t0:this.t,puente:a,ruta:null,k:0,y:0,dist:0};if(a){let c=s==="W"?-1:1;o.ruta=[[c*16,Lt[1],0],[c*16,Fe+72,0],[c*16,Fe,6.2],[-c*16,Fe,6.2],[-c*16,Fe+72,0],[-c*16,Lt[1],0]],o.estado="puente",o.x=c*16,o.s=Lt[1],o.seg=0,o.v=Math.min(o.v,1.05),this.M.pedPuente++}else o.s=Lt[t]+(n()<.5?-6:6),this.opts.peaton&&this.ctrls[t].llamarPeaton();return this.peds.push(o),o}pasoPeatones(t){for(let e of[0,1])for(let n of this.main[e])n.pedUs=[];for(let e=0;e<6;e++)this.t>=this.pedNext[e]&&(this.nuevoPeaton(e),this.pedNext[e]=this.expoPed(e));for(let e of this.peds){let n=this.ctrls[e.c];if(e.estado==="puente"){let r=e.ruta[e.seg],a=e.ruta[e.seg+1];if(!a){e.estado="fin",this.M.pedTPuente.push(this.t-e.t0);continue}let o=a[0]-e.x,c=a[1]-e.s,l=a[2]-e.y,h=Math.hypot(o,c),d=e.v*t*(l>.01?.9:1);h<=d?(e.x=a[0],e.s=a[1],e.y=a[2],e.seg++):(e.x+=o/h*d,e.s+=c/h*d,e.y=r[2]+(a[2]-r[2])*(1-Math.hypot(a[0]-e.x,a[1]-e.s)/Math.hypot(a[0]-r[0],a[1]-r[1])));continue}let s=e.desde==="W"?1:-1;if(e.estado==="espera")this.opts.peaton?n.pedDisplay==="W"&&13/e.v+1<=n.tHastaVerde()&&(e.estado="cruza",e.t1=this.t,this.M.pedNivel++):this.t-e.t0>4&&this.huecoPeaton(e)&&(e.estado="cruza",e.t1=this.t,this.M.pedExpuestos++,this.M.pedNivel++);else if(e.estado==="cruza"||e.estado==="refugio"){if(e.estado==="refugio"){n.pedDisplay==="W"&&13/e.v+1<=n.tHastaVerde()?e.estado="cruza":(n.llamarPeaton(),this.bloquear(e));continue}let r=e.x+s*e.v*t,a=e.x*s<0&&r*s>=0;if(this.opts.peaton&&a&&(13/e.v+1>n.tHastaVerde()||n.pedDisplay==="DW"&&n.estado!=="LG"&&n.estado!=="LY"&&n.estado!=="LR")){e.estado="refugio",e.xRef=e.x,this.M.pedRefugio++;continue}e.x=r,this.bloquear(e),e.x*s>13&&(e.estado="fin",this.M.pedEsperas.push(this.t-e.t0),this.M.pedTNivel.push(this.t-e.t0))}}this.peds=this.peds.filter(e=>e.estado!=="fin");for(let e of["pedEsperas","pedTPuente","pedTNivel"])this.M[e].length>120&&this.M[e].splice(0,this.M[e].length-120)}huecoPeaton(t){for(let e of[0,1])for(let n of this.main[e]){let s=t.s,r=e===0?s-Je:je-s;for(let a of n.cars){let o=r-a.u;if(o>-6&&o<a.v*5.5+6)return!1}}return!0}bloquear(t){for(let e of[0,1])for(let n of this.main[e]){let s=(e===0?1:-1)*Zi[n.k],r=e===0?t.s-Je:je-t.s;Math.abs(t.x-s)<2.4&&n.pedUs.push(r)}}fijarEscenario(t,e){this.opts.escenario=t,(e||!this.opts.auto)&&this.cambiarPlan(t)}cambiarPlan(t){if(t!==this.planKey){this.planKey=t,this.plan=jn[t],this.offsets=this.calcOffsets(t);for(let e of this.ctrls)e.estado==="MG"&&(e.forceOff=e.proximoForceOff(this.t,Er));this.planDesde=this.t,this.msg(0,5,"plan","plan \xAB"+this.plan.nombre+"\xBB")}}detectarPlan(){let t=this.ventana.filter(s=>s>this.t-180);if(this.ventana=t,this.t-this.planDesde<150)return;let e=t.length*20,n=this.planKey;this.planKey==="semana"&&e>1300?n=e>1800?"feria":"finde":this.planKey==="finde"?e>1850?n="feria":e<1200&&(n="semana"):this.planKey==="feria"&&e<1700&&(n=e<1200?"semana":"finde"),n!==this.planKey&&this.cambiarPlan(n)}paso(t){this.t+=t,this.spawnMain();let e=Math.floor(this.t/this.plan.C);if(e!==this.cicloN&&(this.cicloN=e,this.opts.coordinar))for(let n=0;n<6;n++)n!==2&&this.msg(2,n,"sync","");for(let n of this.ctrls)n.paso(this.t,t);for(let n of this.lanes)this.moverCarril(n,t);for(let n of this.ambs.slice())this.pasoAmb(n,t);if(this.pasoPeatones(t),Math.abs(this.t*10%10)<1){for(let n of[0,1])for(let s of this.main[n])for(let r of s.cars)r.traza&&r.traza.pts.push([this.t,n===0?Je+r.u:je-r.u]);for(let n of this.ambs)n.tr=n.tr||[],n.tr.push([this.t,n.dir===0?Je+n.u:je-n.u]);for(;this.trazas.length&&this.trazas[0].pts.length&&this.trazas[0].pts[this.trazas[0].pts.length-1][0]<this.t-220;)this.trazas.shift()}for(let n=0;n<2;n++)for(let s of this.main[n])for(let r of s.cars){let a=n===0?Lt[0]-60-Je:je-(Lt[5]+60);!r.contado&&r.u>=a&&(r.contado=!0,this.conteo[0][n]++,n===0&&this.ventana.push(this.t))}this.opts.auto&&Math.floor(this.t*10)%20===0&&this.detectarPlan()}avanzar(t){let e=Math.round(t/.1);for(let n=0;n<e;n++)this.paso(.1)}stats(){let t=n=>n.length?n.reduce((s,r)=>s+r,0)/n.length:0,e=this.M;return{demora:t(e.demora),paradas:t(e.paradas),sinParar:t(e.sinParar),n:e.salidas,demoraNB:t(e.porDir[0]),demoraSB:t(e.porDir[1]),lat:t(e.latDemora),amb:e.amb.slice(),pedEspera:t(e.pedEsperas),tPuente:e.pedTPuente.length?t(e.pedTPuente):null,tNivel:e.pedTNivel.length?t(e.pedTNivel):null,expuestos:e.pedExpuestos,puente:e.pedPuente,nivel:e.pedNivel,refugio:e.pedRefugio,izq:e.izq}}colas(){let t=[];for(let e=0;e<6;e++){let n=[0,0];for(let s=0;s<2;s++){let r=e===5?s===0?wn[0]-Ae:wn[1]+Ae:s===0?Lt[e]-Ae:Lt[e]+Ae,a=s===0?r-Je:je-r,o=0;for(let c of this.main[s])for(let l of c.cars)l.v<2.5&&l.u<a+1&&l.u>a-160&&o++;n[s]=o*7/2}t.push(n)}return t}},ix=.35;var Jt=i=>-i;function sx(i,t){let e=new Bt(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new xe(s,3)),i}var Ln=class{constructor(){this.l=[]}caja(t,e,n,s,r,a,o,c=0,l=0){let h=new Oe(t,e,n);return l&&h.rotateX(l),c&&h.rotateY(c),h.translate(s,r,a),this.geo(h,o)}geo(t,e){return t.index&&(t=t.toNonIndexed()),this.l.push(sx(t,e)),this}malla(t,e=!0){let n=gd(this.l,!1),s=new Zt(n,t);return s.castShadow=e,s.receiveShadow=!0,s}},xo=()=>new Mn({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),rx=()=>new ye({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),ch=3882821,Md=4409165,Ar=12432807,ax=14078148,ox=7311938,bd=9404010,cx=4869458,yo=[15918019,15320170,14711391,16032353,14205861,16775920,10276832,11913626,14263731,13204323,16177312,15261904],Sd=[11818815,10570293,12871754],wd=[14238266,15774761,2981816,3120746,15233866,9329576];function lx(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],a=t[s];r[1]>i[1]!=a[1]>i[1]&&i[0]<(a[0]-r[0])*(i[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}var hx=i=>{let t=0,e=0;for(let n of i)t+=n[0],e+=n[1];return[t/i.length,e/i.length]};function Ed(i){let t=null;for(let h=0;h<i.length-1;h++){let d=i[h],u=i[h+1],f=Math.hypot(u[0]-d[0],u[1]-d[1]);if(f<1)continue;let m=(u[0]-d[0])/f,_=(u[1]-d[1])/f,g=1e9,p=-1e9,b=1e9,M=-1e9;for(let L of i){let A=L[0]*m+L[1]*_,R=-L[0]*_+L[1]*m;g=Math.min(g,A),p=Math.max(p,A),b=Math.min(b,R),M=Math.max(M,R)}let y=(p-g)*(M-b);(!t||y<t.A)&&(t={A:y,ux:m,uz:_,u0:g,u1:p,v0:b,v1:M})}if(!t)return null;let{ux:e,uz:n,u0:s,u1:r,v0:a,v1:o}=t,c=(s+r)/2,l=(a+o)/2;return{x:c*e-l*n,z:c*n+l*e,w:r-s,d:o-a,ry:Math.atan2(-n,e)}}function Td(){let i=new Te,t=Kn(7),e=(C,T)=>C+(T-C)*t(),n=C=>C[Math.floor(t()*C.length)],s=new ln,r=new ln,a=new ln,o=new ln,c=new ln,l=new ln,h=-210,d=1460,u=new Set,f=(C,T)=>Math.round(C/2)*100003+Math.round(T/2),m=(C,T,O)=>{for(let N=-O;N<=O;N+=2)for(let G=-O;G<=O;G+=2)N*N+G*G<=O*O&&u.add(f(C+N,T+G))},_=(C,T,O=0)=>{for(let N=-O;N<=O;N+=2)for(let G=-O;G<=O;G+=2)if(u.has(f(C+N,T+G)))return!1;return!0},g=(C,T=0)=>{let O=1e9,N=-1e9,G=1e9,H=-1e9;for(let v of C)O=Math.min(O,v[0]),N=Math.max(N,v[0]),G=Math.min(G,v[1]),H=Math.max(H,v[1]);for(let v=O-T;v<=N+T;v+=2)for(let x=G-T;x<=H+T;x+=2)u.add(f(v,x))},p=Xi(560);s.poligono([[p[0]-5e3,p[1]-5e3],[p[0]+5e3,p[1]-5e3],[p[0]+5e3,p[1]+5e3],[p[0]-5e3,p[1]+5e3]],-.08,10267498);let b=[9412703,11773034,8165973,12759674,8822883,11051359],M=[];for(let C=0;C<60;C++){let T=e(0,Math.PI*2),O=e(520,1700),N=p[0]+Math.cos(T)*O,G=p[1]+Math.sin(T)*O*.9,H=e(70,240),v=e(60,200),x=e(0,Math.PI),I=b[C%b.length];if(_i(N,G)[0]<380)continue;let V=Math.cos(x),W=Math.sin(x),q=[[-H/2,-v/2],[H/2,-v/2],[H/2,v/2],[-H/2,v/2]].map(it=>[N+it[0]*V+it[1]*W,G-it[0]*W+it[1]*V]);if(s.poligono(q,-.07+C*4e-4,I),M.push({X:N,Zz:G,w:H,d:v,ry:x,col:I}),C%5===0)for(let it=-H/2+3;it<H/2-2;it+=3.2){let st=[it,-v/2+2],ft=[it,v/2-2],Ut=rt=>[N+rt[0]*V+rt[1]*W,G-rt[0]*W+rt[1]*V];c.cinta([Ut(st),Ut(ft)],1.1,-.04,4155956)}}let y=(C,T,O,N,G,H,v,x=4)=>{let I=typeof N=="function"?N:()=>N,V=typeof G=="function"?G:()=>G;for(let W=T;W<O;W+=x){let q=Math.min(W+x,O),it=(W+q)/2,st=re(I(it),W),ft=re(V(it),W),Ut=re(V(it),q),rt=re(I(it),q);C.quad([st[0],H,st[1]],[rt[0],H,rt[1]],[Ut[0],H,Ut[1]],[ft[0],H,ft[1]],v,!0)}},L=(C,T,O,N,G,H,v)=>{let x=re(T,N),I=re(O,N),V=re(O,G),W=re(T,G);C.quad([x[0],H,x[1]],[W[0],H,W[1]],[V[0],H,V[1]],[I[0],H,I[1]],v,!0)},A=[...Lt.slice(0,5),1233],R=C=>{for(let T=0;T<5;T++)if(Math.abs(C-Lt[T])<7.5)return!0;return C>1212&&C<1254},D=[[],[]];for(let C=0;C<2;C++)for(let T=0;T<6;T++)if(Qn[C][T]){let O=T===5?wn[C]:Lt[T],N=C===0?O-Ae:O+Ae;D[C].push(C===0?[N-Sn,N]:[N,N+Sn])}let w=(C,T)=>D[C].some(O=>T>=O[0]-2&&T<=O[1]+2);y(r,h,d,3,10,.07,ch),y(r,h,d,-10,-3,.07,Md);for(let C=h;C<d;C+=4){let T=C+2;if(R(T)){L(r,-3.2,3.2,C,C+4,.07,ch);continue}let O=w(1,T)?-.25:-3.2,N=w(0,T)?.25:3.2;L(r,O,N,C,C+4,.2,ax),N-O>1.2&&L(l,O+.3,N-.3,C,C+4,.215,ox),w(0,T)&&L(r,.25,3,C,C+4,.07,ch),w(1,T)&&L(r,-3,-.25,C,C+4,.07,Md)}y(r,h,d,10,12.6,.12,Ar),y(r,h,d,-12.6,-10,.12,Ar),y(s,h,d,12.6,19.6,.05,8824148),y(s,h,d,-19.6,-12.6,.05,8824148);for(let C of[1,-1]){for(let T=h;T<d;T+=9)!R(T)&&!R(T+3.6)&&L(a,C*6.5-.07,C*6.5+.07,T,T+3.6,.14,15790056);for(let T=h;T<d;T+=4){let O=T+2;if(R(O))continue;let N=C>0?0:1,G=w(N,O);L(a,C*3.1-.07,C*3.1+.07,T,T+4,.14,G?15790056:15254588),L(a,C*9.85-.07,C*9.85+.07,T,T+4,.14,15790056)}}for(let C=0;C<5;C++){for(let T of[-6,6]){for(let N=-9.4;N<=9.4;N+=1.1)Math.abs(N)<3||L(a,N-.275,N+.275,Lt[C]+T-1.5,Lt[C]+T+1.5,.155,16118762);let O=re(0,Lt[C]+T);o.caja(1,.36,3.4,O[0],.07,O[1],13682872,Jn(Lt[C]+T)),L(a,-.4,.4,Lt[C]+T-1.5,Lt[C]+T+1.5,.45,10133670)}L(a,3.2,10,Lt[C]-9.4,Lt[C]-8.95,.155,16118762),L(a,-10,-3.2,Lt[C]+8.95,Lt[C]+9.4,.155,16118762)}for(let C of wn)L(a,3.2,10,C-9.4,C-8.95,.155,16118762),L(a,-10,-3.2,C+8.95,C+9.4,.155,16118762);for(let C=0;C<2;C++)for(let T=0;T<6;T++)if(Qn[C][T]){let O=T===5?wn[C]:Lt[T],N=C===0?O-Ae:O+Ae,G=C===0?1:-1,H=N-G*14,v=H+G*2.4,x=G*ti;L(a,x-.17,x+.17,Math.min(H,v),Math.max(H,v),.15,16118762);let I=re(x-G*1.3,v),V=re(x,v-G*.8),W=re(x,v+G*.8);a.tri([I[0],.15,I[1]],[V[0],.15,V[1]],[W[0],.15,W[1]],16118762,!0)}let S=[],U=(C,T,O,N)=>{let G=T==="E"?1:-1,H=Lt[C]+O,v=re(G*10,H),x=re(G*(10+hn),H);S.push([v,x]),r.cinta([v,x],8.2,.065,bd);for(let I of[5.3,-5.3]){let V=re(G*10,H+I),W=re(G*(10+hn),H+I);r.cinta([V,W],2,.1,Ar)}for(let I=0;I<hn;I+=8)L(a,G*(16+I)-1.5,G*(16+I)+1.5,H-.06,H+.06,.14,15261641);if(N)for(let I=-3;I<=3;I++)L(a,G*14.5,G*15.1,H+I*1.1-.27,H+I*1.1+.27,.15,16118762)};for(let C of Ke)U(C.c,C.lado,C.sOff,!0);for(let[C,T]of[[2,-1],[3,-1],[4,-1],[1,1]])U(C,T>0?"E":"W",0,!1);let j=(C,T)=>{for(let[O,N]of S){let G=N[0]-O[0],H=N[1]-O[1],v=G*G+H*H,x=Math.max(0,Math.min(1,((C-O[0])*G+(T-O[1])*H)/v));if(Math.hypot(C-O[0]-x*G,T-O[1]-x*H)<7)return!0}return!1};function $(C){return C}for(let C=h;C<d;C+=3)for(let T=-23;T<=23;T+=2){let O=re(T,C);u.add(f(O[0],O[1]))}for(let[C,T]of S)for(let O=0;O<=1;O+=.02)m(C[0]+(T[0]-C[0])*O,C[1]+(T[1]-C[1])*O,7);let Q={residential:1,service:1,tertiary:1,unclassified:1,living_street:1,secondary:1,pedestrian:1,track:1,tertiary_link:1,primary_link:1},at=[];for(let C of $n.calles){if(!Q[C.k])continue;let T=[];for(let H=0;H<C.p.length-1;H++){let v=C.p[H],x=C.p[H+1],I=Math.hypot(x[0]-v[0],x[1]-v[1]),V=Math.max(1,Math.ceil(I/5));for(let W=0;W<V;W++)T.push([v[0]+(x[0]-v[0])*W/V,v[1]+(x[1]-v[1])*W/V])}T.push(C.p[C.p.length-1]);let O=C.k==="residential"||C.k==="service"||C.k==="living_street"||C.k==="pedestrian"||C.k==="unclassified"?bd:C.k==="track"?12166526:cx,N=[],G=()=>{if(N.length>=2&&(r.cinta(N,C.w,.05,O),C.k==="residential"||C.k==="tertiary"||C.k==="unclassified")){let H=[],v=[];for(let x=0;x<N.length;x++){let I=N[Math.max(0,x-1)],V=N[Math.min(N.length-1,x+1)],W=V[0]-I[0],q=V[1]-I[1],it=Math.hypot(W,q)||1;W/=it,q/=it;let st=C.w/2+.6;H.push([N[x][0]+q*st,N[x][1]-W*st]),v.push([N[x][0]-q*st,N[x][1]+W*st])}r.cinta(H,1.2,.07,Ar),r.cinta(v,1.2,.07,Ar)}N=[]};for(let H of T){let v=_i(H[0],H[1])[0]<20.5||j(H[0],H[1]);v?G():N.push(H),!v&&C.k!=="primary_link"&&C.k!=="tertiary_link"&&C.k!=="track"&&at.push({p:H,w:C.w})}if(G(),C.k!=="tertiary_link"&&C.k!=="primary_link")for(let H of T)m(H[0],H[1],C.w/2+1)}for(let C of $n.agua){s.cinta(C.p,C.k==="canal"?4:3,-.02,5935029);for(let T of C.p)m(T[0],T[1],5)}let et=[],ct=(C,T,O=1)=>{c.cilindro(.2*O,2.4*O,C,0,T,7031346,5);let N=t()<.1?9134015:n([5212730,6134339,4160058,7514186,6723135]);c.esfera(2.1*O,C,3.6*O,T,N,.85),t()<.5&&c.esfera(1.4*O,C+e(-.9,.9),4.7*O,T+e(-.9,.9),N,.9)},K=(C,T,O)=>{let N=Ed(C);if(!N)return;let G=0,H=0;for(;G<T&&H++<T*20;){let v=e(-N.w/2,N.w/2),x=e(-N.d/2,N.d/2),I=Math.cos(N.ry),V=Math.sin(N.ry),W=[N.x+v*I+x*V,N.z-v*V+x*I];lx(W,C)&&(O(W),G++)}};{let[C,T]=re(-33,Lt[0]-3),O=16,N=[];for(let G=0;G<24;G++){let H=G/24*Math.PI*2;N.push([C+Math.cos(H)*O,T+Math.sin(H)*O])}s.poligono(N,.05,13221800),o.cilindro(3.4,.45,C,.05,T,14275523,14),o.cilindro(2.7,.2,C,.5,T,10467232,14);for(let G=0;G<8;G++){let H=G/8*Math.PI*2+.2;ct(C+Math.cos(H)*11,T+Math.sin(H)*11,1.1),o.caja(1.8,.45,.5,C+Math.cos(H+.2)*7.5,0,T+Math.sin(H+.2)*7.5,8018494,-H)}m(C,T,O+2)}let xt=(C,T,O)=>{o.cilindro(.65,1.25,C,T+.35,O,15921902,8),o.caja(1,.35,1,C,T,O,10132116)},Mt=[];for(let C of $n.areas){let T=C.p.slice(0,-1);if(T.length<3)continue;let O=C.k,N=hx(T),G=Ed(T);switch(_i(N[0],N[1])[0]<22&&O!=="mall"&&g(T,2),O){case"park":s.poligono(T,0,7315530),K(T,14,H=>ct(H[0],H[1],e(.9,1.4))),g(T,2);break;case"cemetery":s.poligono(T,0,10134906),K(T,90,H=>o.caja(.9,e(.5,1.2),2,H[0],0,H[1],n([15789540,13223096,15196105]),G?G.ry:0)),g(T,2);for(let H=0;H<T.length;H++){let v=T[H],x=T[(H+1)%T.length];r.cinta([v,x],.5,.01,15261904)}break;case"churchyard":s.poligono(T,0,13221800),g(T,2);break;case"school":if(s.poligono(T,0,13223352),G){for(let H of[-.28,.28])o.caja(Math.min(G.w*.7,40),4.2,8,G.x+H*G.d*Math.sin(G.ry),0,G.z+H*G.d*Math.cos(G.ry),15984312,G.ry);o.caja(Math.min(G.w*.7,40),.5,8.6,G.x,4.2,G.z,12867644,G.ry)}g(T,3);break;case"swimming_pool":s.poligono(T,.03,4891608),g(T,2);break;case"pitch":s.poligono(T,.02,6266437),g(T,2);break;case"track":s.poligono(T,.02,11887935),g(T,2);break;case"sports_centre":s.poligono(T,.02,10135706),g(T,2);break;case"parking":s.poligono(T,.04,5264731),g(T,2);break;case"fuel":{if(s.poligono(T,.03,11184547),G){let H=G.ry,v=Math.cos(H),x=Math.sin(H),I=(q,it)=>[G.x+q*v+it*x,G.z-q*x+it*v],V=I(0,0);o.caja(14,.5,8,V[0],4.5,V[1],15263970,H),o.caja(14.2,.35,8.2,V[0],4.2,V[1],14236203,H);for(let[q,it]of[[-6,-3],[6,-3],[-6,3],[6,3]]){let st=I(q,it);o.caja(.35,4.5,.35,st[0],0,st[1],14145488)}for(let q of[-3.5,3.5]){let it=I(q,0);o.caja(.8,1.5,.5,it[0],0,it[1],14236203,H)}let W=I(0,-G.d/2+3);o.caja(10,3.6,5,W[0],0,W[1],16052194,H)}g(T,3);break}case"mall":case"department_store":{let H=O==="mall"?8:7;o.prisma(T,0,H,n([15261643,14273972,15124896]),9078656),G&&o.caja(G.w*.5,1.4,.4,G.x,H-2.6,G.z,n(wd),G.ry),g(T,8);break}case"church":{if(o.prisma(T,0,9,15260867,8211002),G){let H=Math.cos(G.ry),v=Math.sin(G.ry),x=[G.x+G.w/2*H,G.z-G.w/2*v];o.caja(4,17,4,x[0],0,x[1],14734260,G.ry),o.piramide(4.6,4,4.6,x[0],17,x[1],10570293,G.ry),o.caja(.3,2.2,.3,x[0],21,x[1],14275523),o.caja(1.4,.3,.3,x[0],22,x[1],14275523)}g(T,4);break}case"place_of_worship":o.prisma(T,0,6,15260867,9263686),g(T,3);break;case"university":o.prisma(T,0,8,15063231,10130570),g(T,4);break;case"hotel":o.prisma(T,0,7.5,15918019,11818815),Mt.push(N),g(T,3);break;case"grandstand":o.prisma(T,0,4,13617856,9210501),g(T,2);break;case"edificio":o.prisma(T,0,e(3.5,5.5),n(yo),13617078),g(T,2);break;default:break}}for(let C of $n.pois){let[T,O]=C.p;if(_i(T,O)[0]<24||j(T,O))continue;let N=C.k,G=Jn(_i(T,O)[1])+Math.round(e(0,3))*Math.PI/2*0,H=(v,x,I,V,W)=>{o.caja(v,I,x,T,0,O,V,G),o.caja(v+.5,.45,x+.5,T,I,O,14209216,G),W&&o.caja(v*.8,.9,.3,T,I-1.3,O,W,G),m(T,O,Math.max(v,x)/2+3)};if(N==="clinic")H(12,16,5,16053486,3837904),o.caja(2.4,2.4,.2,T,2.2,O,16777215,G),o.caja(.7,2,.25,T,2.4,O,14236203,G),o.caja(2,.7,.25,T,3.05,O,14236203,G);else if(N==="hotel")H(14,20,8,15918019,11818815),o.piramide(12,2.4,18,T,8.45,O,n(Sd),G);else if(N==="supermarket")H(26,38,6.5,15262418,14236203);else if(N==="restaurant")H(9,12,4.4,n(yo),15774761);else if(N==="cheese")H(8,10,4.2,16181168,15774761);else if(N==="pharmacy")H(8,11,4.4,16053486,3120746);else if(N==="bank")H(11,14,5,14276303,2973608);else if(N==="convenience")H(7,9,3.8,15261904,14236203);else if(N==="bus_station"){o.caja(14,.3,4,T,3.2,O,13222836,G);for(let v of[-6,6])o.caja(.3,3.2,.3,T+v,0,O,7829367,G);m(T,O,8)}else N==="fountain"?(o.cilindro(2.6,.7,T,0,O,14275523,12),o.cilindro(.5,2,T,.7,O,14275523,8),m(T,O,5)):N==="attraction"?(o.caja(2,6,2,T,0,O,14275523,G),m(T,O,4)):N==="place_of_worship"&&H(8,12,6,15260867,9263686)}let bt=new ln;{let C=Xi(1233),T=$n.puentes.filter(O=>O.p.some(N=>Math.hypot(N[0]-C[0],N[1]-C[1])<160)).slice(0,2);if(T.length===2){let O=T[0].p,N=T[1].p,G=Math.hypot(O[0][0]-N[0][0],O[0][1]-N[0][1])<Math.hypot(O[0][0]-N[N.length-1][0],O[0][1]-N[N.length-1][1])?N:N.slice().reverse(),H=O[0],v=O[O.length-1],x=G[0],I=G[G.length-1],V=[(H[0]+x[0])/2,(H[1]+x[1])/2],W=[(v[0]+I[0])/2,(v[1]+I[1])/2],q=Math.hypot(W[0]-V[0],W[1]-V[1]),it=(W[0]-V[0])/q,st=(W[1]-V[1])/q;i.userData.paso={c:[(V[0]+W[0])/2,(V[1]+W[1])/2],u:[it,st],L:q};let ft=8.2,Ut=1.3,rt=115,yt=14.5,Tt=[];for(let X=-rt;X<=q+rt;X+=5){let Y=X<0?ft*(1+X/rt):X>q?ft*(1-(X-q)/rt):ft;Tt.push([V[0]+it*X,V[1]+st*X,Math.max(0,Y),X<0||X>q])}let Nt=X=>Tt.map(Y=>[Y[0]+st*X,Y[1]-it*X]),ht=Nt(yt/2),Pt=Nt(-yt/2),Vt=11579046,oe=9407878;for(let X=0;X<Tt.length-1;X++){let Y=Tt[X][2],tt=Tt[X+1][2],mt=Tt[X][3]?0:Y-Ut,gt=Tt[X+1][3]?0:tt-Ut;bt.quad([ht[X][0],Y,ht[X][1]],[ht[X+1][0],tt,ht[X+1][1]],[Pt[X+1][0],tt,Pt[X+1][1]],[Pt[X][0],Y,Pt[X][1]],4014150),bt.quad([ht[X][0],mt,ht[X][1]],[ht[X+1][0],gt,ht[X+1][1]],[ht[X+1][0],tt,ht[X+1][1]],[ht[X][0],Y,ht[X][1]],Vt),bt.quad([Pt[X][0],mt,Pt[X][1]],[Pt[X][0],Y,Pt[X][1]],[Pt[X+1][0],tt,Pt[X+1][1]],[Pt[X+1][0],gt,Pt[X+1][1]],Vt),!Tt[X][3]&&!Tt[X+1][3]&&bt.quad([ht[X][0],mt,ht[X][1]],[Pt[X][0],mt,Pt[X][1]],[Pt[X+1][0],gt,Pt[X+1][1]],[ht[X+1][0],gt,ht[X+1][1]],oe);for(let[wt,Kt]of[[ht,1],[Pt,-1]]){let Me=[wt[X][0]-Kt*st*.3,wt[X][1]+Kt*it*.3],$t=[wt[X+1][0]-Kt*st*.3,wt[X+1][1]+Kt*it*.3];bt.quad([wt[X][0],Y,wt[X][1]],[wt[X+1][0],tt,wt[X+1][1]],[wt[X+1][0],tt+.95,wt[X+1][1]],[wt[X][0],Y+.95,wt[X][1]],13618370),bt.quad([wt[X][0],Y+.95,wt[X][1]],[wt[X+1][0],tt+.95,wt[X+1][1]],[$t[0],tt+.95,$t[1]],[Me[0],Y+.95,Me[1]],14736850),bt.quad([Me[0],Y,Me[1]],[$t[0],tt,$t[1]],[$t[0],tt+.95,$t[1]],[Me[0],Y+.95,Me[1]],13618370)}{let wt=[(ht[X][0]+Pt[X][0])/2,(ht[X][1]+Pt[X][1])/2],Kt=[(ht[X+1][0]+Pt[X+1][0])/2,(ht[X+1][1]+Pt[X+1][1])/2];a.quad([wt[0]-st*.08,Y+.06,wt[1]+it*.08],[Kt[0]-st*.08,tt+.06,Kt[1]+it*.08],[Kt[0]+st*.08,tt+.06,Kt[1]-it*.08],[wt[0]+st*.08,Y+.06,wt[1]-it*.08],15254588,!0)}}let F=(C[0]-V[0])*it+(C[1]-V[1])*st;for(let X of[F-24,F+24,F-12,F+12])for(let Y of[-4.5,0,4.5]){let tt=V[0]+it*X+st*Y,mt=V[1]+st*X-it*Y;bt.caja(2.2,ft-Ut,2.2,tt,0,mt,11118495,Math.atan2(-st,it))}for(let X of[F-24,F+24]){let Y=V[0]+it*X,tt=V[1]+st*X;bt.caja(3,1,yt-1,Y,ft-Ut-1,tt,10197654,Math.atan2(-st,it))}for(let X of Tt)m(X[0],X[1],14)}}let Ht=0,ee=4200,nt=(C,T,O,N,G,H,v)=>{if(H){let W=e(4.6,7.2),q=n(yo);if(o.caja(O,W,N,C,0,T,q,G),o.caja(O+.5,.5,N+.5,C,W,T,14209216,G),!v){let it=Math.cos(G),st=Math.sin(G),ft=C-st*(N/2+.2)*0,Ut=T;o.caja(O*.86,1.1,.35,ft+-st*0+0,W-1.4,Ut,n(wd),G)}return W}let x=t()<.22?2:1,I=x*3.1+e(0,.5),V=n(yo);if(o.caja(O,I,N,C,0,T,V,G),t()<.34&&!v)o.dosAguas(O+.6,1.7,N+.8,C,I,T,n(Sd),G+Math.PI/2*0);else if(o.caja(O+.4,.45,N+.4,C,I,T,14472390,G),!v&&t()<.55){let W=Math.cos(G),q=Math.sin(G),it=e(-O/4,O/4),st=e(-N/4,N/4);xt(C+it*W+st*q,I+.45,T-it*q+st*W)}return I},lt=(C,T,O,N,G,H,v)=>{let x=Math.max(O,N)/2;if(!_(C,T,Math.min(x*.6,5)))return!1;if(nt(C,T,O,N,G,H,v),m(C,T,x*.7),Ht++,!v&&t()<.5){let I=[C+e(-x,x),T+e(-x,x)];_(I[0],I[1],0)&&ct(I[0],I[1],e(.8,1.3))}return!0};for(let C of $n.calles)if(["residential","service","tertiary","unclassified","living_street"].includes(C.k))for(let T=0;T<C.p.length-1&&Ht<ee;T++){let O=C.p[T],N=C.p[T+1],G=Math.hypot(N[0]-O[0],N[1]-O[1]);if(G<6)continue;let H=(N[0]-O[0])/G,v=(N[1]-O[1])/G,x=-v,I=H,V=Math.atan2(-v,H);for(let W of[1,-1]){let q=e(2,6);for(;q<G-6&&Ht<ee;){let it=e(7.5,13),st=e(8,13),ft=C.w/2+2.6+st/2,Ut=O[0]+H*(q+it/2)+x*W*ft,rt=O[1]+v*(q+it/2)+I*W*ft,yt=_i(Ut,rt)[0];if(yt>24&&!j(Ut,rt)&&t()<.9){let Tt=yt<150&&t()<.3,Nt=yt>330;lt(Ut,rt,it,st,V,Tt,Nt)}q+=it+e(.8,3.5)}}}for(let C of[1,-1]){let T=h+e(0,20);for(;T<d&&Ht<ee+600;){let x=function(I,V,W){let q=W[0]-V[0],it=W[1]-V[1],st=q*q+it*it,ft=Math.max(0,Math.min(1,((I[0]-V[0])*q+(I[1]-V[1])*it)/st));return Math.hypot(I[0]-V[0]-ft*q,I[1]-V[1]-ft*it)},O=e(11,26),N=e(11,20),G=C*(23.5+N/2),H=re(G,T+O/2),v=!1;for(let[I,V]of S){let W=[(I[0]+V[0])/2,(I[1]+V[1])/2];Math.hypot(W[0]-H[0],W[1]-H[1])<70&&x(H,I,V)<14+O/2&&(v=!0)}!v&&t()<.82&&lt(H[0],H[1],N,O,Jn(T+O/2),t()<.65,!1),T+=O+e(2,9)}}for(let C=h;C<d;C+=e(11,16)){if(C>1205&&C<1262)continue;let T=!0;for(let O of Lt)Math.abs(C-O)<16&&(T=!1);if(T){if(!w(0,C)&&!w(1,C)){let O=re(0,C);ct(O[0],O[1],.75)}for(let O of[1,-1])if(t()<.8){let N=re(O*14.8,C+e(-3,3));j(N[0],N[1])||ct(N[0],N[1],e(.9,1.2))}}}for(let C=0;C<900;C++){let T=e(0,Math.PI*2),O=e(30,900),N=p[0]+Math.cos(T)*O*.9,G=p[1]+Math.sin(T)*O*1.5;_(N,G,3)&&_i(N,G)[0]>26&&(ct(N,G,e(.8,1.5)),m(N,G,3))}let Et=new Te;Et.name="puente";{let C=new Ln,T=6.2,O=7241100,N=14923322;C.caja(33,.35,2.6,0,T,Jt(Fe),O),C.caja(33,1.1,.12,0,T+.7,Jt(Fe)+1.3,N),C.caja(33,1.1,.12,0,T+.7,Jt(Fe)-1.3,N);for(let G of[-11.2,0,11.2])C.caja(.9,T,.9,G,T/2,Jt(Fe),O);for(let G of[1,-1]){let v=Math.hypot(72,T),x=-Math.atan2(T,72),I=Jt(Fe+36),V=new Oe(2.6,.3,v);V.rotateX(x),V.translate(G*16,T/2,I),C.geo(V,O);for(let W of[-1.3,1.3]){let q=new Oe(.12,1.1,v);q.rotateX(x),q.translate(G*16+W,T/2+.7,I),C.geo(q,N)}for(let W=0;W<=8;W++)C.caja(.5,T*(1-W/8)*.95,.5,G*16,T*(1-W/8)/2*.95,Jt(Fe+72*W/8),O);C.caja(2.6,.3,4,G*16,T,Jt(Fe),O)}Et.add(C.malla(xo()))}let pt=new Te,Dt=new Te;{let C=re(0,Fe);pt.position.set(C[0],0,C[1]),pt.rotation.y=Jn(Fe),Dt.position.z=Fe,Dt.add(Et),pt.add(Dt)}i.add(pt);let kt=document.createElement("canvas");kt.width=512,kt.height=128;let Ft=kt.getContext("2d");Ft.fillStyle="#2b5d3a",Ft.fillRect(0,0,512,128),Ft.strokeStyle="#f3efe2",Ft.lineWidth=6,Ft.strokeRect(8,8,496,112),Ft.fillStyle="#f3efe2",Ft.font="700 46px 'Barlow Semi Condensed', Arial Narrow, sans-serif",Ft.textAlign="center",Ft.fillText("TEQUISQUIAPAN",256,62),Ft.font="500 26px 'IBM Plex Sans', Arial, sans-serif",Ft.fillText("Bienvenidos",256,100);let ue=new Fi(kt);ue.colorSpace=We,ue.anisotropy=4;let Yt=new Zt(new gi(16,4),new ye({map:ue}));{let C=re(24,1020);Yt.position.set(C[0],6.2,C[1]),Yt.rotation.y=Jn(1020)-.5;let T=new ln;for(let O of[-7,7]){let N=re(24,1020+O*.8);T.caja(.4,6,.4,N[0],0,N[1],5592405)}i.add(T.malla(xo()))}i.add(Yt);let de=xo(),B=xo();return B.side=He,i.add(s.malla(de,!1),r.malla(de,!1),l.malla(de,!1),a.malla(rx(),!1,!1),o.malla(de),c.malla(de),bt.malla(B)),i.userData.stats={casas:Ht,tris:[s,r,a,o,c,bt].reduce((C,T)=>C+T.tris,0)},i}function Ad(i,t="tarde"){let e=document.createElement("canvas");e.width=8,e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);t==="dia"?(s.addColorStop(0,"#5f98d4"),s.addColorStop(.62,"#b9d8ee"),s.addColorStop(1,"#f1e8d4")):(s.addColorStop(0,"#2d3f75"),s.addColorStop(.35,"#7b82b3"),s.addColorStop(.6,"#e9a98a"),s.addColorStop(.78,"#f6cf93"),s.addColorStop(1,"#f6d9a8")),n.fillStyle=s,n.fillRect(0,0,8,256);let r=new Fi(e);r.colorSpace=We,i.background=r,i.fog=new Ba(t==="dia"?13623273:14924186,55e-5);let a=new ro(t==="dia"?12573183:11844070,9075285,.95);i.add(a);let o=new ao(t==="dia"?16773848:16763274,2.1);o.position.set(-260,210,-380),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let c=o.shadow.camera;c.left=-170,c.right=170,c.top=170,c.bottom=-170,c.near=10,c.far=900,o.shadow.bias=-6e-4,o.shadow.normalBias=.6,i.add(o,o.target);let l=new ln,h=Kn(11),d=Xi(560);for(let f=0;f<20;f++){let m=f/20*Math.PI*2+h()*.2,_=2300+h()*600,g=260+h()*220;l.esfera(g,d[0]+Math.cos(m)*_,-20,d[1]+Math.sin(m)*_,[8359849,9083566,7767914][f%3],.36+h()*.2)}let u=l.malla(new eo({vertexColors:!0,fog:!0}),!1);return u.receiveShadow=!1,i.add(u),o}var vo=[Lt[0],Lt[1],Lt[2],Lt[3],Lt[4],1233],ux=[15921386,12173255,2961462,12072493,3104670,14206880,4156235,14256683],oy=new P;function dx(){let i=new Ln;i.caja(1.85,.62,4.5,0,.62,0,16777215),i.caja(1.62,.56,2.3,0,1.18,.35,16777215),i.caja(1.66,.4,2,0,1.2,.35,1779507),i.caja(1.86,.18,4.52,0,.36,0,4868682);for(let t of[-.92,.92])for(let e of[-1.4,1.4])i.caja(.18,.62,.62,t,.31,e,921102);return i.l.length?bo(i):null}function fx(){let i=new Ln;i.caja(2.5,2.7,9,0,1.75,0,16777215),i.caja(2.52,.9,8.4,0,2.2,0,1779507),i.caja(2.52,.3,9.02,0,.55,0,5592405);for(let t of[-1.2,1.2])for(let e of[-3,3])i.caja(.3,.9,.9,t,.45,e,921102);return bo(i)}function Rd(){let i=new Ln;for(let t of[-.7,.7])i.caja(.34,.16,.08,t,.74,-2.27,16773572),i.caja(.34,.16,.08,t,.74,2.27,12591132);return bo(i)}function px(){let i=new Ln,t=new ki(.2,.24,1.05,6);t.translate(0,.55,0),i.geo(t,16777215);let e=new Ps(.17,6,5);return e.translate(0,1.32,0),i.geo(e,14726282),bo(i)}function bo(i){return i.malla(new ye).geometry}var Mo=new Mn({vertexColors:!0,roughness:.55,metalness:.25}),Cd=new ye({vertexColors:!0}),mx=(()=>{let i=new _r;return i.moveTo(-.17,0),i.lineTo(-.03,.13),i.lineTo(-.03,.055),i.lineTo(.15,.055),i.lineTo(.15,-.055),i.lineTo(-.03,-.055),i.lineTo(-.03,-.13),i.closePath(),new to(i)})();function gx(i,t=!1){return new Zt(t?mx:new mr(.16,14),new ye({color:i,side:He}))}function lh(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new Fi(t),r=new Va(new ur({map:s,color:i,transparent:!0,depthWrite:!1,blending:wa,fog:!1}));return r.scale.set(2.6,2.6,1),r}var Pd=16726574,Id=16761375,Ld=2678890,Dd={R:3804940,Y:3812616,G:797976},Rr=class{constructor(t,e,n){this.escena=t,this.sim=e,this.mundo=n,this.grupo=new Te,t.add(this.grupo),this.autos=new Zn(dx(),Mo,1e3),this.autos.castShadow=!0,this.buses=new Zn(fx(),Mo,120),this.buses.castShadow=!0,this.luces=new Zn(Rd(),Cd,1e3),this.lucesB=new Zn(Rd(),Cd,120),this.peat=new Zn(px(),Mo,160);for(let c of[this.autos,this.buses,this.luces,this.lucesB,this.peat])c.frustumCulled=!1,c.count=0,this.grupo.add(c);this.freno=new Zn(new Oe(1.5,.22,.12),new ye({color:16722460}),700),this.freno.count=0,this.freno.frustumCulled=!1,this.grupo.add(this.freno),this.marca=new Te;let s=new ye({color:16765503,depthTest:!1,transparent:!0,opacity:.95}),r=new Zt(new gr(.9,2,4),s);r.rotation.x=Math.PI,r.position.y=5.6,r.renderOrder=20;let a=new Zt(new ki(.07,.07,9,6),new ye({color:16765503,transparent:!0,opacity:.5}));a.position.y=4.5,this.marca.add(r,a),this.marca.visible=!1,this.marca.frustumCulled=!1,this.grupo.add(this.marca);let o=ux.map(c=>new Bt(c));this.cols=o,this.tmp=new Re,this.c3=new Bt,this.pivotes=vo.map(c=>this.pivote(c,this.grupo)),this.construirSemaforos(),this.construirAmbulancias(),this.construirIngenieria(),this.k={puente:e.opts.puente?1:0}}pivote(t,e){let n=new Te,s=new Te,r=re(0,t);return n.position.set(r[0],0,r[1]),n.rotation.y=Jn(t),s.position.z=t,n.add(s),e.add(n),s}cabezal(t,e,n,s,r){let a=new Te;a.position.set(t,e,n),a.rotation.y=s;let o=r==="P"?2:3,c=new Zt(new Oe(.42,o===3?1.25:.85,.36),new Mn({color:1842979,roughness:.7}));c.castShadow=!0,a.add(c);let l=[],h=[];(r==="P"?["R","G"]:["R","Y","G"]).forEach((f,m)=>{let _=gx(Dd[f],r==="A");_.position.set(0,(o===3?.4:.22)-m*(o===3?.4:.44),.19),a.add(_);let g=lh(f==="R"?Pd:f==="Y"?Id:Ld);g.position.copy(_.position),g.position.z+=.08,g.visible=!1,a.add(g),l.push(_),h.push(g)});let u=new Zt(new Oe(.46,.04,.3),c.material);return u.position.set(0,o===3?.66:.46,.2),a.add(u),a.userData={lamps:l,glows:h,tipo:r},a}construirSemaforos(){this.heads=[];let t=vo.map(()=>new Ln),e=(n,s,r,a)=>{this.pivotes[s].add(n),this.heads.push({g:n,c:s,cab:r,tipo:a})};for(let n=0;n<6;n++){let s=t[n];(n===5?wn:[Lt[n]]).forEach((a,o)=>{let c=a-Ae,l=a+Ae,h=Qn[0][n]&&(n<5||o===0),d=Qn[1][n]&&(n<5||o===1),u=h?12.6:8.4,f=d?12.6:8.4;s.caja(.3,7,.3,11.7,3.5,Jt(c)+1.6,4935509),s.caja(u,.22,.22,11.7-u/2,6.6,Jt(c)+1.6,4935509);for(let m of Zi)e(this.cabezal(m,5.9,Jt(c)+1.55,0,"V"),n,"M0","V");e(this.cabezal(11.4,3.3,Jt(c)+1.2,0,"V"),n,"M0","V"),h&&e(this.cabezal(ti,5.9,Jt(c)+1.55,0,"A"),n,"A0","A"),s.caja(.3,7,.3,-11.7,3.5,Jt(l)-1.6,4935509),s.caja(f,.22,.22,-11.7+f/2,6.6,Jt(l)-1.6,4935509);for(let m of Zi)e(this.cabezal(-m,5.9,Jt(l)-1.55,Math.PI,"V"),n,"M1","V");e(this.cabezal(-11.4,3.3,Jt(l)-1.2,Math.PI,"V"),n,"M1","V"),d&&e(this.cabezal(-ti,5.9,Jt(l)-1.55,Math.PI,"A"),n,"A1","A")})}for(let[n,s]of Ke.entries()){let r=s.lado==="E"?1:-1,a=Lt[s.c]+s.sOff,o=Jt(a)+(r>0?-6.2:6.2);t[s.c].caja(.3,5,.3,r*14.6,2.5,o,4935509),e(this.cabezal(r*14.5,4.4,o,r>0?Math.PI/2:-Math.PI/2,"V"),s.c,"L"+s.fase,"V")}this.botones=[];for(let n=0;n<5;n++)for(let s of[-6,6])for(let r of[1,-1]){let a=Jt(Lt[n]+s)+1.9;t[n].caja(.16,3,.16,r*12.4,1.5,a,5922662),e(this.cabezal(r*12.4,2.7,a,r>0?-Math.PI/2:Math.PI/2,"P"),n,"P","P");let o=new Zt(new Oe(.16,.22,.12),new Mn({color:13617072,emissive:0}));o.position.set(r*12.4,1.15,a+0),this.pivotes[n].add(o),this.botones.push({m:o,c:n})}t.forEach((n,s)=>this.pivotes[s].add(n.malla(new Mn({vertexColors:!0,roughness:.6}))))}actualizarSemaforos(t){let e=this.sim,n=Math.floor(t*2)%2===0;for(let s of this.heads){let r=e.ctrls[s.c],a=s.g.userData,o;if(s.tipo==="P"){let l=r.pedDisplay;o=l==="W"?"G":l==="F"?n?"R":"":"R",e.opts.peaton||(o="R")}else o=r.cabezal(s.cab[0],s.cab.length>1?+s.cab[1]:0);(a.tipo==="P"?["R","G"]:["R","Y","G"]).forEach((l,h)=>{let d=o===l;a.lamps[h].material.color.setHex(d?l==="R"?Pd:l==="Y"?Id:Ld:Dd[l]),a.glows[h].visible=d})}for(let s of this.botones){let r=e.ctrls[s.c];s.m.material.emissive.setHex(r.pedCall&&e.opts.peaton?n?3842303:1067648:0)}}construirAmbulancias(){this.ambM=[];for(let t=0;t<4;t++){let e=new Te,n=new Ln;n.caja(2.3,1.5,6.2,0,1.25,0,16185074),n.caja(2.32,.4,6.22,0,1,0,12988464),n.caja(2,.7,1.6,0,1.75,-2.3,1779507),n.caja(2,.2,6,0,2.1,0,15198176);for(let c of[-1.1,1.1])for(let l of[-1.9,1.9])n.caja(.25,.8,.8,c,.4,l,921102);e.add(n.malla(Mo));let s=new Zt(new Oe(.9,.22,.4),new ye({color:16719904}));s.position.set(-.55,2.3,-1.9);let r=new Zt(new Oe(.9,.22,.4),new ye({color:2777343}));r.position.set(.55,2.3,-1.9);let a=lh(16719904);a.position.copy(s.position),a.scale.set(7,7,1);let o=lh(3830015);o.position.copy(r.position),o.scale.set(7,7,1),e.add(s,r,a,o),e.visible=!1,e.userData={rl:s,al:r,gl1:a,gl2:o},this.grupo.add(e),this.ambM.push(e)}}construirIngenieria(){let t=this.ing=new Te;t.visible=!1,this.grupo.add(t),this.ingP=vo.map(u=>this.pivote(u,t)),this.lazos=[];let e=new gi(1,1);e.rotateX(-Math.PI/2);let n=new ja(e),s=(u,f,m,_=3)=>{let g=new Zt(e,new ye({color:4577023,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6})),[p,b]=this.sim.pose(u,(f+m)/2),[M,y,L]=qi(p,b,0);g.position.set(M,.2,y),g.rotation.y=L,u.tipo==="main"||u.tipo==="izq"?g.scale.set(_,1,m-f):g.scale.set(m-f,1,_),t.add(g),this.lazos.push({m:g,L:u,u0:f,u1:m,ocupado:!1});let A=new Xa(n,new Cs({color:10217983}));A.position.copy(g.position),A.position.y=.22,A.rotation.y=L,A.scale.copy(g.scale),t.add(A)};for(let u of[0,1])for(let f of this.sim.main[u])for(let m of f.stops)s(f,m.u-6.5,m.u-1.5),s(f,m.u-58,m.u-55);for(let u of[0,1])for(let f of this.sim.izqLane[u])f&&s(f,f.stopU-6.5,f.stopU-1.5,2.4);for(let u of this.sim.lat)for(let f of u)s(f,f.stopU-6.5,f.stopU-1.5);this.camaras=[];let r=(u,f,m,_,g,p,b,M,y=4577023)=>{let L=Math.tan(M)*b,A=new gr(L,b,18,1,!0);A.translate(0,-b/2,0);let R=new Zt(A,new ye({color:y,transparent:!0,opacity:.2,side:He,depthWrite:!1}));R.position.set(f,m,_);let D=new P(g*b,-m,p*b*1).normalize();R.quaternion.setFromUnitVectors(new P(0,-1,0),D),this.ingP[u].add(R);let w=new Zt(new Oe(.35,.3,.6),new Mn({color:2371642,emissive:682634}));return w.position.set(f,m,_),w.lookAt(f+g,m-1,_+p),this.ingP[u].add(w),this.camaras.push({m:R,cam:w,base:.2}),R};for(let u=0;u<6;u++){let f=u===5?wn:[Lt[u]];for(let m of f)r(u,11.4,6.8,Jt(m-Ae)+1.6,0,1,42,.3),r(u,-11.4,6.8,Jt(m+Ae)-1.6,0,-1,42,.3)}for(let u of Ke){let f=u.lado==="E"?1:-1,m=Lt[u.c]+u.sOff;r(u.c,f*14.5,5.2,Jt(m)+(f>0?-6.2:6.2),f,0,36,.28,16757575)}this.zonasPeat=[];for(let u=0;u<5;u++)for(let f of[1,-1]){let m=new Zt(new mr(5.5,28),new ye({color:6091418,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));m.rotation.x=-Math.PI/2,m.position.set(f*14.5,.27,Jt(Lt[u]-6)),this.ingP[u].add(m),this.zonasPeat.push({m,c:u})}this.gab=[];for(let u=0;u<6;u++){let f=vo[u],m=new Te;m.position.set(18.5,0,Jt(f)+4);let _=new Zt(new Oe(1.1,1.7,.7),new Mn({color:4938087,roughness:.6}));_.position.y=.85,m.add(_);let g=new Zt(new Ps(.14,10,8),new ye({color:2678890}));g.position.set(0,1.45,-.38),m.add(g);let p=new Zt(new ki(.04,.04,2.2,5),new ye({color:10135475}));p.position.set(.3,2.8,0),m.add(p),this.ingP[u].add(m),this.gab.push({g:m,led:g,pos:new P(...Yi(18.5,3.9,Jt(f)+4)),base:new P(...Yi(14.5,.4,Jt(f)+4)),ring:null})}let a=this.gab.map(u=>u.pos),o=new Se().setFromPoints(a),c=new fr(o,new no({color:4577023,dashSize:4,gapSize:3,transparent:!0,opacity:.8}));c.computeLineDistances(),t.add(c),this.paq=[];for(let u=0;u<40;u++){let f=new Zt(new Ps(1.1,10,8),new ye({color:4577023,transparent:!0,opacity:.95}));f.visible=!1,t.add(f),this.paq.push({m:f,vivo:!1})}this.anillos=[];for(let u=0;u<12;u++){let f=new Zt(new Qa(.9,1,40),new ye({color:16730685,transparent:!0,opacity:.8,side:He,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.visible=!1,t.add(f),this.anillos.push({m:f,vivo:!1})}let l=26,h=new Se,d=[];h.setAttribute("position",new xe(new Float32Array(l*2*3),3));for(let u=0;u<l-1;u++){let f=u*2;d.push(f,f+2,f+1,f+1,f+2,f+3)}h.setIndex(d),this.zonaAmb=new Zt(h,new ye({color:16730685,transparent:!0,opacity:.14,depthWrite:!1,side:He,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),this.zonaAmb.frustumCulled=!1,this.zonaAmb.visible=!1,t.add(this.zonaAmb)}poseTray(){let t=this.sim.tray;if(!t||!t.lane)return null;let[e,n,s]=this.sim.pose(t.lane,t.u),[r,a,o]=qi(e+(t.xoff||0),n,s);return{X:r,Z:a,rot:o}}actualizar(t,e,n){var f;let s=this.sim,r=this.tmp,a=0,o=0,c=0,l=s.ambs;for(let m of s.lanes)for(let _ of m.cars){let[g,p,b]=s.pose(m,_.u),M=g+(_.xoff||0),y=p,L=0;if(m.tipo==="main"&&m.k===0)for(let w of l)w.dir===m.dir&&w.u<_.u+8&&_.u-w.u<90&&(L=1.35);_.sh=(_.sh||0)+(L-(_.sh||0))*Math.min(1,e*3),_.sh>.01&&(M+=(m.dir===0?1:-1)*_.sh);let[A,R,D]=qi(M,y,b);r.position.set(A,.14,R),r.rotation.set(0,D,0),r.updateMatrix(),_.len>6?o<120&&(this.buses.setMatrixAt(o,r.matrix),this.lucesB.setMatrixAt(o,r.matrix),this.buses.setColorAt(o,this.cols[(_.col+3)%8]),o++):a<1e3&&(this.autos.setMatrixAt(a,r.matrix),this.luces.setMatrixAt(a,r.matrix),this.autos.setColorAt(a,this.cols[_.col]),a++,(_.acc<-1&&_.v>.3||_.v<.5&&_.v>=0)&&c<700&&(r.position.set(A,.14,R),r.rotation.set(0,D,0),r.translateY(.75),r.translateZ(2.3),r.updateMatrix(),this.freno.setMatrixAt(c++,r.matrix)))}this.autos.count=this.luces.count=a,this.buses.count=this.lucesB.count=o,this.freno.count=c;let h=this.poseTray();h&&s.tray.fin===void 0?(this.marca.position.set(h.X,0,h.Z),this.marca.rotation.y+=e*2,this.marca.visible=!0):this.marca.visible=!1;for(let m of[this.autos,this.luces,this.buses,this.lucesB,this.freno])m.instanceMatrix.needsUpdate=!0;this.autos.instanceColor&&(this.autos.instanceColor.needsUpdate=!0),this.buses.instanceColor&&(this.buses.instanceColor.needsUpdate=!0);let d=0;for(let m of s.peds){if(d>=160)break;let _=Jt((f=m.s)!=null?f:Lt[m.c]),[g,p,b]=qi(m.x,_,m.estado==="puente"?Math.PI:m.desde==="W"?-Math.PI/2:Math.PI/2);r.position.set(g,(m.y||0)+(m.estado==="cruza"||m.estado==="refugio"?.14:.26),p),r.rotation.set(0,b,0),r.updateMatrix(),this.peat.setMatrixAt(d,r.matrix),this.c3.setHex(m.estado==="cruza"&&!s.opts.peaton?16734780:[15262420,8038102,14058586,9420666,13213916][m.id%5]),this.peat.setColorAt(d,this.c3),d++}this.peat.count=d,this.peat.instanceMatrix.needsUpdate=!0,this.peat.instanceColor&&(this.peat.instanceColor.needsUpdate=!0),this.ambM.forEach((m,_)=>{let g=l[_];if(m.visible=!!g,!g)return;let p=s.main[g.dir][0],[b,M,y]=s.pose(p,g.u),[L,A,R]=qi(b+(g.dir===0?-1.4:1.4),M,y);m.position.set(L,.14,A),m.rotation.y=R;let D=Math.floor(t*5)%2===0;m.userData.rl.visible=D,m.userData.gl1.visible=D,m.userData.al.visible=!D,m.userData.gl2.visible=!D}),this.actualizarSemaforos(t);let u=this.escena.getObjectByName("puente");if(u){let m=s.opts.puente?1:0;this.k.puente+=(m-this.k.puente)*Math.min(1,e*1.6),u.visible=this.k.puente>.02,u.position.y=-(1-this.k.puente)*9,u.scale.y=.2+.8*this.k.puente}this.ing.visible=n,n&&this.actualizarIngenieria(t,e)}actualizarIngenieria(t,e){let n=this.sim;for(let r of this.lazos){let a=!1;for(let o of r.L.cars)if(o.u>r.u0&&o.u-o.len<r.u1){a=!0;break}a!==r.ocupado&&(r.ocupado=a,r.m.material.color.setHex(a?16767050:4577023),r.m.material.opacity=a?.9:.55)}for(let r of this.camaras)r.m.material.opacity=r.base+.03*Math.sin(t*4);this.gab.forEach((r,a)=>{let o=n.ctrls[a],c=o.preempt?16726574:o.estado==="MG"?2678890:o.estado[0]==="L"?16761375:16769898;r.led.material.color.setHex(c)});for(let r of this.zonasPeat)r.m.material.opacity=n.ctrls[r.c].pedCall?.42:.14;for(let r of n.msgs)if(r.de===r.a){let a=this.anillos.find(c=>!c.vivo);if(!a)continue;let o=this.gab[r.de].base;a.vivo=!0,a.t=0,a.m.visible=!0,a.m.position.set(o.x,.4,o.z),a.m.material.color.setHex(r.tipo==="preempt"?16730685:r.tipo==="ped"?6091418:11898111)}else{let a=this.paq.find(o=>!o.vivo);if(!a)continue;a.vivo=!0,a.t=0,a.de=r.de,a.a=r.a,a.m.visible=!0,a.m.material.color.setHex(r.tipo==="preempt"?16730685:r.tipo==="plan"?11898111:4577023),a.dur=1.1+Math.abs(r.de-r.a)*.18}n.msgs.length=0;for(let r of this.paq)if(r.vivo){r.t+=e;let a=Math.min(1,r.t/r.dur);r.m.position.lerpVectors(this.gab[r.de].pos,this.gab[r.a].pos,a),r.m.position.y+=Math.sin(a*Math.PI)*6,a>=1&&(r.vivo=!1,r.m.visible=!1)}for(let r of this.anillos)if(r.vivo){r.t+=e;let a=r.t/1.4;r.m.scale.setScalar(1+a*14),r.m.material.opacity=.9*(1-a),a>=1&&(r.vivo=!1,r.m.visible=!1)}let s=n.ambs[0];if(this.zonaAmb.visible=!!s&&n.opts.preempcion,s){let r=n.main[s.dir][0],a=-n.pose(r,s.u)[1],o=-n.pose(r,s.u+330)[1],[c,l]=s.dir===0?[3,10]:[-10,-3],h=this.zonaAmb.geometry.attributes.position,d=h.count/2;for(let u=0;u<d;u++){let f=a+(o-a)*u/(d-1),m=re(c,f),_=re(l,f);h.setXYZ(u*2,m[0],.3,m[1]),h.setXYZ(u*2+1,_[0],.3,_[1])}h.needsUpdate=!0}}};var St=i=>document.getElementById(i),xi=(i,t=0)=>Number(i).toFixed(t).replace(".",","),Mi=matchMedia("(max-width: 760px)").matches,Ir=St("lienzo");{let i=document.createElement("canvas");if(!(i.getContext("webgl2")||i.getContext("webgl")))throw document.body.innerHTML='<div style="max-width:520px;margin:12vh auto;padding:0 20px;font:16px/1.5 system-ui,sans-serif;color:#e9eef5"><h1 style="font-size:22px">Este navegador no puede mostrar el 3D</h1><p>La maqueta necesita WebGL y aqu\xED no est\xE1 disponible. Prueba con otro navegador, o abre el estudio con los datos y los c\xE1lculos, que no lo necesita.</p><p><a style="color:#45d6ff" href="../estudio/">Abrir el estudio \u2192</a></p><img alt="La curva del primer cruce en la maqueta" style="width:100%;border-radius:10px;margin-top:10px" src="capturas/01-curva-y-escenografia.png"></div>',document.body.style.background="#0b1118",new Error("WebGL no disponible")}var he=new ka({canvas:Ir,antialias:!0,powerPreference:"high-performance"});he.setPixelRatio(Math.min(devicePixelRatio,Mi?1.5:2));he.shadowMap.enabled=!Mi;he.shadowMap.type=Hl;he.toneMapping=Gl;he.toneMappingExposure=1.05;var ve=new Xe(42,1,1.5,7e3),Le=new mo(ve,Ir);Le.enableDamping=!0;Le.dampingFactor=.08;Le.maxPolarAngle=Math.PI*.49;Le.minDistance=8;Le.maxDistance=2600;Le.screenSpacePanning=!1;var Dr=Td();function Bd(){let i=new za,t=Ad(i,"tarde");return i.add(Dr.clone(!0)),{e:i,sol:t}}var _x={coordinar:!1,deteccion:!1,preempcion:!1,peaton:!1,puente:!0,anticipado:!1},xx={coordinar:!0,deteccion:!0,preempcion:!0,peaton:!0,puente:!0,anticipado:!0},Bs=Bd(),zs=Bd(),De=new Tr(Object.assign({escenario:"semana"},_x)),te=new Tr(Object.assign({escenario:"semana"},xx)),zd=new Rr(Bs.e,De,Dr),Hd=new Rr(zs.e,te,Dr),Co=[De,te];De.avanzar(120);te.avanzar(120);var ot={vista:"pro",velocidad:1,ing:!1,etiquetas:!0,auto:!1,esc:"semana",cruceSel:2,pausa:!1,tour:null,seguir:null},fh={general:{p:[-110,120,120],t:[0,0,-380],n:"Vista general",r:!0,v:{p:[-40,150,260],t:[0,0,-420]}},todo:{p:[-120,330,330],t:[0,0,-640],n:"Todo el tramo",r:!0,v:{p:[-30,420,560],t:[0,0,-700]}},enlace:{p:[90,95,-250],t:[0,0,-540],n:"Enlace entre controladores",v:{p:[28,105,-190],t:[0,0,-500]}},c1:{p:[95,34,150],t:[0,2,-10],n:"La curva del primer cruce"},c2:{p:[-95,42,-218],t:[0,3,-300],n:"Cruce 2 y puente"},c3:{p:[75,34,-330],t:[0,2,-440],n:"Centro: cruces 2 y 3",v:{p:[24,28,-250],t:[0,0,-420]}},antesdespues:{p:[75,34,-330],t:[0,2,-440],n:"Antes y despu\xE9s",v:{p:[16,17,-284],t:[2,0,-378]}},c6:{p:[120,55,-1130],t:[0,4,-1233],n:"Entronque QRO 200",v:{p:[58,62,-1075],t:[0,2,-1215]}},puente:{p:[-52,22,-205],t:[0,4,-255],n:"Puente peatonal",v:{p:[4,24,-160],t:[0,3,-282]}},poste:{p:[14,8.5,-420],t:[-4,1,-470],n:"C\xE1mara del poste"},flecha:{p:[7,5.2,-408],t:[1.75,5.2,-430],n:"Flecha de izquierda"},boton:{p:[27,5,-290],t:[12.4,1.6,-314],n:"Bot\xF3n peatonal"},refugio:{p:[-24,8,-296],t:[0,.6,-316],n:"Refugio del camell\xF3n",v:{p:[-18,13,-280],t:[0,0,-318]}},lazos:{p:[26,17,-392],t:[4,1,-432],n:"Lazos y c\xE1maras"},dosCruces:{p:[-85,40,-300],t:[0,2,-382],n:"Carranza y Ju\xE1rez"}},Hs=Yi(0,0,0),Ao=Yi(0,0,-1233),Ud=Math.hypot(Ao[0]-Hs[0],Ao[2]-Hs[2]),So=[(Ao[0]-Hs[0])/Ud,(Ao[2]-Hs[2])/Ud],yx=i=>new P(Hs[0]+So[0]*-i[2]+-So[1]*i[0],i[1],Hs[2]+So[1]*-i[2]+So[0]*i[0]),ei=(i,t=!1)=>t?yx(i):new P(...Yi(i[0],i[1],i[2])),rn=null,Ro=innerHeight;function vx(){let i=innerWidth,t=innerHeight;return i<t&&ot.vista==="cmp"?i/(Ro/2):i<t?i/Ro:i/t}function Ur(i,t=2.4){let e=typeof i=="string"?fh[i]:i,n=vx(),s=innerWidth<innerHeight&&e.v,r=s?Object.assign({},e,e.v):e,a=ei(r.t,e.r),o=ei(r.p,e.r),c=!s&&n<1.3?Math.min(2.4,1.3/n):1;c>1&&o.sub(a).multiplyScalar(c).add(a),rn={t:0,dur:t,p0:ve.position.clone(),t0:Le.target.clone(),p1:o,t1:a},ot.seguir=null}function Mx(i){if(!rn)return;rn.t+=i;let t=Math.min(1,rn.t/rn.dur),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;ve.position.lerpVectors(rn.p0,rn.p1,e),Le.target.lerpVectors(rn.t0,rn.t1,e),t>=1&&(rn=null)}Ir.addEventListener("pointerdown",()=>{rn=null,ot.seguir&&(ot.seguir=null)});ve.position.copy(ei(fh.todo.p,!0));Le.target.copy(ei(fh.todo.t,!0));Le.update();setTimeout(()=>Ur("todo",.01),0);function ni(i,t){for(let e of document.querySelectorAll(`[data-g="${i}"]`))e.classList.toggle("on",e.dataset.v===String(t))}function Qe(i,t){St(i).classList.toggle("on",!!t),St(i).setAttribute("aria-pressed",t?"true":"false")}function Po(i){ot.esc=i;for(let t of Co)t.opts.escenario=i,t===te&&ot.auto||t.cambiarPlan(i);ni("esc",i),ph()}function bi(i,t){let e=t!=null?t:!te.opts[i];if(te.opts[i]=e,i==="coordinar"&&te.reaplicar(),Qe("t-"+i,e),i==="puente"&&(St("t-puente").textContent=e?"Puente peatonal: se queda":"Puente peatonal: se retira"),!te.opts.peaton&&i==="peaton")for(let n of te.ctrls)n.pedCall=!1,n.pedAct=!1}function ks(i=ot.cruceSel-1){if(i===5){Lr("El entronque con la QRO 200 no tiene cruce peatonal en el modelo.");return}let t=bx()==="ref"?De:te;t.opts.peaton||Lr("Sin fase peatonal: el peat\xF3n espera un hueco entre los autos."),t.nuevoPeaton(i)}var bx=()=>ot.vista;function Lr(i,t=3500){let e=St("aviso");e.textContent=i,e.classList.add("v"),clearTimeout(Lr.h),Lr.h=setTimeout(()=>e.classList.remove("v"),t)}function Io(i){for(let e of Co)e.lanzarAmbulancia(i);let t=ot.vista==="ref"?De:te;ot.seguir={dir:i,sim:t},rn=null,Lr("Ambulancia en camino "+(i===0?"hacia el norte":"hacia el sur")+". Arrastra la vista para soltar la c\xE1mara.",5e3)}function Nr(i){ot.vista=i,ni("vista",i),document.body.classList.toggle("comparar",i==="cmp"),xh(),ph()}function ph(){let i=jn[te.planKey];St("plan-info").textContent=`Plan activo: ${i.nombre} \xB7 ciclo ${i.C} s`,St("flujo-info").textContent=`Demanda simulada: ${xi(jn[ot.esc].qNB)} veh/h hacia el norte, ${xi(jn[ot.esc].qSB)} hacia el sur`}for(let i of document.querySelectorAll("[data-g]"))i.addEventListener("click",()=>{let t=i.dataset.g,e=i.dataset.v;t==="esc"&&Po(e),t==="vista"&&Nr(e),t==="vel"&&(ot.velocidad=+e,ni("vel",e)),t==="cam"&&Ur(e),t==="cruce"&&(ot.cruceSel=+e,ni("cruce",e))});St("t-coordinar").onclick=()=>bi("coordinar");St("t-deteccion").onclick=()=>bi("deteccion");St("t-peaton").onclick=()=>bi("peaton");St("t-preempcion").onclick=()=>bi("preempcion");St("t-anticipado").onclick=()=>bi("anticipado");St("t-puente").onclick=()=>bi("puente");St("t-auto").onclick=()=>{ot.auto=!ot.auto,te.opts.auto=ot.auto,Qe("t-auto",ot.auto),ot.auto||te.cambiarPlan(ot.esc)};St("t-ing").onclick=()=>{ot.ing=!ot.ing,Qe("t-ing",ot.ing),document.body.classList.toggle("ing",ot.ing)};St("t-etq").onclick=()=>{ot.etiquetas=!ot.etiquetas,Qe("t-etq",ot.etiquetas)};St("t-sombras").onclick=()=>{he.shadowMap.enabled=!he.shadowMap.enabled,Qe("t-sombras",he.shadowMap.enabled);for(let i of[Bs.e,zs.e])i.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})};St("b-amb-n").onclick=()=>Io(0);St("b-amb-s").onclick=()=>Io(1);St("b-boton").onclick=()=>ks();St("b-info").onclick=()=>St("modal").classList.add("v");St("modal-x").onclick=()=>St("modal").classList.remove("v");St("b-panel").onclick=()=>{ot.tour?Lo():document.body.classList.toggle("panel-cerrado")};St("b-pausa").onclick=()=>{ot.pausa=!ot.pausa,St("b-pausa").textContent=ot.pausa?"\u25B6":"\u275A\u275A"};Qe("t-coordinar",!0);Qe("t-deteccion",!0);Qe("t-peaton",!0);Qe("t-preempcion",!0);Qe("t-anticipado",!0);Qe("t-puente",!0);Qe("t-etq",!0);Qe("t-sombras",he.shadowMap.enabled);St("t-puente").textContent="Puente peatonal: se queda";ni("esc","semana");ni("vista","pro");ni("vel",1);ni("cruce",2);Mi&&document.body.classList.add("panel-cerrado");ph();function Sx(i={}){(i.esc||"semana")!==ot.esc&&Po(i.esc||"semana"),ot.ing=!!i.ing,Tx();let t=i.vista||"pro";ot.vista!==t&&Nr(t);let e=i.puente===void 0?!0:i.puente;te.opts.puente!==e&&bi("puente",e)}var wx=Jt(Lt[1]-6)+1.9,Vd=[{t:"Bienvenido a Tequisquiapan",v:"todo",o:{},d:"Esta maqueta muestra una propuesta ciudadana para los 6 sem\xE1foros de la carretera de acceso norte (MEX-120). La curva, las calles y el paso superior vienen de OpenStreetMap. Las casas y los comercios se generan sobre esa trama: no son los reales. Dura unos 6 minutos; puedes saltarla cuando quieras."},{t:"El tramo: 6 sem\xE1foros en 1,2 km",v:"todo",o:{},d:"De sur a norte: Ni\xF1os H\xE9roes, V. Carranza, Ju\xE1rez Poniente, Lucio Blanco, \xC1. Obreg\xF3n y el entronque con la QRO 200. Carranza y Ju\xE1rez est\xE1n a solo 117 m: sus colas se tocan, por eso deben decidir juntos."},{t:"La curva del primer cruce",v:"c1",o:{},marca:{pos:[0,10,55],txt:"Curva de unos 60\xB0"},d:"Viniendo de San Juan del R\xEDo, la carretera gira antes del primer sem\xE1foro. Est\xE1 dibujada con la geometr\xEDa real del mapa. Este primer cruce es un entronque en T: Ni\xF1os H\xE9roes llega solo por el oriente y del otro lado sigue una plaza, no una calle. Seg\xFAn el mapa, aqu\xED solo hay bah\xEDa de izquierda hacia el sur, y los autos de Ni\xF1os H\xE9roes giran a la derecha, hacia el norte. En los cruces 3 y 4 hay en los dos sentidos y en los dem\xE1s, hacia el norte."},{t:"Cada cruce tiene flecha de izquierda",v:"flecha",o:{},marca:{pos:[1.75,7.4,-430],txt:"Flecha de izquierda"},d:"Por testimonio ciudadano (por confirmar con un cron\xF3metro), el orden hoy es: flecha de izquierda del norte y del sur a la vez, rojo corto, verde de frente en los dos sentidos, todo rojo y, al final, la calle lateral. Las bah\xEDas vienen del mapa."},{t:"Piden la flecha con un lazo",v:"flecha",o:{ing:!0},marca:{pos:[1.75,1.5,-426],txt:"Lazo de la bah\xEDa"},d:"Un lazo en el pavimento detecta que hay autos esperando para girar. Si la bah\xEDa est\xE1 vac\xEDa, el controlador se salta la flecha y devuelve el verde a la carretera. Y si solo un sentido pide la flecha, la recibe junto con su verde de paso: ese sentido no se detiene, la flecha se quita en unos segundos y el otro sentido arranca despu\xE9s."},{t:"Lazos y c\xE1maras",v:"lazos",o:{ing:!0},marca:{pos:[11,9,-431],txt:"C\xE1mara"},d:"Rect\xE1ngulos azules: lazos de presencia y de conteo. Conos: el campo de visi\xF3n de las c\xE1maras de los postes. Ven la fila, cuentan autos y avisan cu\xE1ndo la calle lateral queda vac\xEDa. Es una ilustraci\xF3n del equipo propuesto, no un resultado del c\xE1lculo."},{t:"Los sem\xE1foros se hablan",v:"enlace",o:{ing:!0},marca:{pos:[18.5,6,-Lt[2]+4],txt:"Reloj maestro (cruce 3)"},d:"Cada gabinete est\xE1 enlazado por radio o fibra. El cruce 3 hace de reloj maestro y manda la hora a los dem\xE1s en cada ciclo (esferas azules). As\xED comparten ciclo y desfases. Cuando uno decide algo importante, como una ambulancia, avisa a los dem\xE1s."},{t:"La onda verde",v:"c3",o:{},d:"Los desfases del estudio hacen que un pelot\xF3n que sale con verde encuentre verde en el siguiente cruce. En el diagrama espacio-tiempo, las franjas verdes se desplazan de un cruce al siguiente y las l\xEDneas de los autos las siguen con menos paradas: en el mejor caso, cerca de 1 de cada 8 pasa sin detenerse. El \xE1mbar es la flecha de izquierda.",diag:!0},{t:"Cada cruce decide solo",v:"c3",o:{ing:!0},d:"El controlador sigue el plan del estudio, pero si no hay nadie en la calle lateral salta esa fase y regresa el verde a la carretera. Si la fila lateral se vac\xEDa antes, la termina antes. As\xED nadie espera verde sin autos."},{t:"El puente de hoy",v:"puente",o:{},marca:{pos:[0,10,Jt(Fe)],txt:"Puente peatonal (ubicaci\xF3n aproximada)"},d:"Este puente queda del lado de San Juan del R\xEDo, antes de V. Carranza, y obliga a subir y bajar rampas. Con rampas accesibles, el estudio estima un recorrido de 234 a 379 m: de 4,8 a 7,1 veces el tiempo de cruzar a nivel (con una espera escalonada ideal, que es un supuesto). Seg\xFAn el autor, la parada del cami\xF3n est\xE1 del lado este, y muchos estudiantes cruzan por abajo, entre los autos, y se exponen (testimonio, sin medir). La ubicaci\xF3n es aproximada: falta una foto o medidas."},{t:"Sin puente, con fase peatonal",v:"puente",o:{puente:!1},d:"Se retira el puente y se sustituye por una fase peatonal a nivel, con bot\xF3n y refugio (los dos pasos siguientes). As\xED el cruce vuelve a ser corto y directo. Retirarlo depende de la SICT (la carretera es federal) y de un conteo previo de qui\xE9n lo usa realmente."},{t:"El bot\xF3n peatonal",v:"boton",o:{puente:!1},marca:{pos:[12.4,2.2,wx],txt:"Bot\xF3n peatonal"},f(){ks(1),setTimeout(()=>ks(1),5e3)},d:"Un peat\xF3n pulsa el bot\xF3n: la luz azul indica que la llamada qued\xF3 registrada. El controlador la atiende en el siguiente cruce de fases, sin cortar el verde de golpe: avance peatonal, luego intermitente y despu\xE9s alto."},{t:"Cruzar en dos etapas",v:"refugio",o:{puente:!1},marca:{pos:[0,2.6,-316],txt:"Refugio del camell\xF3n"},f(){ks(1),setTimeout(()=>ks(1),4e3)},d:"El camell\xF3n sirve de refugio: el peat\xF3n cruza media calle, espera ah\xED protegido y termina en la siguiente ventana. Esto evita exponerse entre autos y mantiene corto el avance peatonal. El desfase entre las dos mitades a\xFAn hay que dise\xF1arlo con el controlador."},{t:"Ambulancia: el aviso",v:"general",o:{ing:!0,puente:!1},dur:15,f(){Io(0)},d:"La ambulancia sale con su equipo de aviso. Cada controlador recibe la se\xF1al y se prepara. La c\xE1mara la sigue: arrastra la vista cuando quieras soltarla. Las esferas rojas son el aviso viajando entre cruces."},{t:"Ambulancia: abren el paso",v:null,o:{ing:!0,puente:!1},dur:14,d:"Antes de que llegue, cada controlador termina su fase, da amarillo y todo rojo, y abre el verde de la carretera. Los autos del carril interior se orillan. Pasada la ambulancia, la coordinaci\xF3n se recupera en el siguiente ciclo."},{t:"El entronque con la QRO 200",v:"c6",o:{puente:!1},marca:{pos:"paso",txt:"Paso superior (QRO 200)"},d:"Aqu\xED el paso superior de la QRO 200 cruza por encima de la carretera, con la traza real del mapa. Abajo, el entronque tiene dos cruces a nivel a 23 m uno del otro y, seg\xFAn el mapa, bah\xEDa de izquierda hacia el norte. Es el cruce m\xE1s cargado y el que fija el ciclo del corredor. Un testimonio habla de flechas tambi\xE9n en los conectores; la maqueta no las dibuja."},{t:"Antes y despu\xE9s",v:"antesdespues",o:{vista:"cmp",puente:!1},d:"Misma demanda y mismos autos en ambos lados. Referencia (arriba o izquierda): sem\xE1foros sin coordinar, sin detecci\xF3n ni prioridad; no es el estado actual, que no se ha medido. Propuesta (abajo o derecha): onda verde, lazos y prioridad."},{t:"Fin de semana",v:"general",o:{esc:"finde",puente:!1},d:"Con flecha de izquierda, el fin de semana queda al l\xEDmite. Sin fase peatonal cabe con un ciclo largo, de 115 s (saturaci\xF3n 0,94). Con fase peatonal en dos etapas y un tope de 60 s de espera (un supuesto), se satura: 1,11, y la fila crece. Con un tope de 90 s cabe con el mismo ciclo (0,94). Cu\xE1nta espera se tolera al peat\xF3n decide el resultado."},{t:"D\xEDa de feria o puente",v:"todo",o:{esc:"feria",puente:!1},d:"Con la demanda de una feria o un puente largo la saturaci\xF3n sube a 1,6. Ah\xED los sem\xE1foros no bastan: hace falta gesti\xF3n de tr\xE1nsito, que este estudio no analiza."},{t:"Ahora te toca a ti",v:"general",o:{puente:!1},final:!0,d:"Recorre la carretera en \xABTu trayecto\xBB: un mismo auto con y sin la propuesta. O prueba el bot\xF3n peatonal, manda una ambulancia, cambia la demanda o compara antes y despu\xE9s. Todo vive en el panel. Los n\xFAmeros del estudio y los supuestos est\xE1n en el estudio completo.",dm:"Recorre la carretera en \xABTrayecto\xBB: un mismo auto con y sin la propuesta, en entre semana, fin de semana o feria. Los n\xFAmeros del estudio y sus supuestos est\xE1n en \xABEstudio\xBB."}],Ex=["El puente de hoy","Sin puente, con fase peatonal","El bot\xF3n peatonal","Cruzar en dos etapas","El entronque con la QRO 200","Antes y despu\xE9s"];for(let i of Vd)["La curva del primer cruce","Piden la flecha con un lazo"].includes(i.t)&&(i.sinDespl=!0);var yi=Vd.filter(i=>!(Mi&&Ex.includes(i.t)));function Tx(){Qe("t-ing",ot.ing),document.body.classList.toggle("ing",ot.ing)}var Ax=i=>i.dur||Math.max(10,Math.min(22,i.d.length/16+3));function vi(i){if(i<0||i>=yi.length)return Vs();let t=yi[i];if(ot.tour={n:i,t:0,dur:Ax(t),pausa:ot.tour?ot.tour.pausa:!1},document.body.classList.add("en-tour"),St("tour").classList.add("v"),St("tour-t").textContent=`${i+1}/${yi.length} \xB7 ${t.t}`,St("tour-d").textContent=Mi&&t.dm||t.d,St("tour-sig").textContent=t.final?"Explorar":"Siguiente \u2192",St("tour-pausa").textContent=ot.tour.pausa?"\u25B6":"\u275A\u275A",document.body.classList.toggle("final",!!t.final),document.body.classList.toggle("diag",!!t.diag),ot.seguir=null,Sx(t.o),t.v?Ur(t.v,2.8):ot.seguir,t.f&&t.f(),!t.v){let e=ot.vista==="ref"?De:te;e.ambs.length&&(ot.seguir={dir:e.ambs[0].dir,sim:e})}}function Vs(){ot.tour=null,St("tour").classList.remove("v"),document.body.classList.remove("en-tour","final","diag"),Mi&&document.body.classList.add("panel-cerrado")}function Lo(){Vs(),document.body.classList.remove("panel-cerrado")}St("b-tour").onclick=()=>vi(0);St("tour-sig").onclick=()=>{ot.tour.n>=yi.length-1?Lo():vi(ot.tour.n+1)};St("tour-ant").onclick=()=>vi(Math.max(0,ot.tour.n-1));St("tour-x").onclick=Vs;St("tour-libre").onclick=Lo;St("tour-pausa").onclick=()=>{ot.tour.pausa=!ot.tour.pausa,St("tour-pausa").textContent=ot.tour.pausa?"\u25B6":"\u275A\u275A"};document.addEventListener("keydown",i=>{i.key==="ArrowRight"&&ot.tour&&vi(ot.tour.n+1),i.key==="ArrowLeft"&&ot.tour&&vi(Math.max(0,ot.tour.n-1)),i.key==="Escape"&&(Vs(),Ot.on&&_h(),St("modal").classList.remove("v")),i.key===" "&&(i.preventDefault(),St("b-pausa").click())});var Eo=[];function Or(i,t,e=""){let n=document.createElement("div");return n.className="etq "+e,n.textContent=i,St("etqs").appendChild(n),Eo.push({d:n,pos:ei(t),solo:e}),Eo[Eo.length-1]}oh.forEach((i,t)=>Or(`${t+1} \xB7 ${i}`,[0,15,Jt(Lt[t])],"cruce"));Or("Puente peatonal actual (ubicaci\xF3n aproximada)",[0,10,Jt(Fe)],"puente");Or("Controlador maestro",[18.5,6,Jt(Lt[2])+4],"ing");Or("Lazos y c\xE1maras",[11,9,Jt(Lt[2]-9)],"ing");yi.forEach((i,t)=>{if(!i.marca)return;let e=i.marca.pos,n=Or(i.marca.txt,e==="paso"?[0,0,0]:e,"co");if(n.paso=t,e==="paso"){let s=Dr.userData.paso;s&&n.pos.set(s.c[0],15,s.c[1])}});function Rx(i){let t=Ir.clientWidth,e=Ir.clientHeight,n=ot.vista==="cmp";for(let s of Eo){let r=s.solo==="co"?ot.tour&&ot.tour.n===s.paso:ot.etiquetas&&!(ot.tour&&(Mi||s.solo!=="cruce"))&&(s.solo!=="ing"||ot.ing)&&(s.solo!=="puente"||De.opts.puente&&ot.vista!=="pro"||te.opts.puente||ot.vista==="ref");if(Ns.copy(s.pos).project(ve),s.solo!=="co"&&ve.position.distanceTo(s.pos)>650&&ot.vista!=="ref"){s.d.style.display="none";continue}let a=r&&Ns.z<1&&Ns.z>-1;if(s.d.style.display=a?"":"none",!a)continue;let o=n?t/2:t,c=(Ns.x*.5+.5)*o,l=(-Ns.y*.5+.5)*e;s.d.style.transform=`translate(${c}px, ${l}px) translate(-50%, -100%)`,s.d.style.opacity=Math.max(.15,1-Math.max(0,Ns.z-.985)*60)}}var Ns=new P,Os=St("diag"),qt=Os.getContext("2d");function Gd(i){let t=Math.min(devicePixelRatio,2),e=Os.clientWidth,n=Os.clientHeight;Os.width!==Math.round(e*t)&&(Os.width=Math.round(e*t),Os.height=Math.round(n*t)),qt.setTransform(t,0,0,t,0,0),qt.clearRect(0,0,e,n);let s=160,r=i.t+8,a=r-s,o=28,c=6,l=20,h=14,d=f=>o+(f-a)/s*(e-o-c),u=f=>n-h-(f+20)/1273*(n-l-h);qt.fillStyle="rgba(10,16,24,.0)",qt.fillRect(0,0,e,n),i.ctrls.forEach((f,m)=>{let _=u(m===5?1233:Lt[m]),g=f.hist.slice();g.push([i.t+1,f.estado==="MG"?1:0]);for(let p=0;p<g.length-1;p++){let b=Math.max(g[p][0],a),M=Math.min(g[p+1][0],r);M<=b||(qt.fillStyle=g[p][1]===2?"rgba(255,159,67,.9)":g[p][1]?"rgba(40,224,106,.85)":"rgba(220,60,50,.55)",qt.fillRect(d(b),_-2.5,Math.max(1,d(M)-d(b)),5))}qt.fillStyle="#c8d3e0",qt.font="10px 'IBM Plex Mono', monospace",qt.textAlign="right",qt.fillText(String(m+1),o-6,_+3.5)}),qt.lineWidth=1;for(let f of i.trazas)f.pts.length<2||(qt.strokeStyle=f.dir===0?"rgba(255,255,255,.7)":"rgba(130,190,255,.7)",qt.beginPath(),f.pts.forEach((m,_)=>{let g=d(m[0]),p=u(m[1]);_?qt.lineTo(g,p):qt.moveTo(g,p)}),qt.stroke());for(let f of i.ambs)f.tr&&f.tr.length>1&&(qt.strokeStyle="#ff3a2e",qt.lineWidth=2.4,qt.beginPath(),f.tr.forEach((m,_)=>{let g=d(m[0]),p=u(m[1]);_?qt.lineTo(g,p):qt.moveTo(g,p)}),qt.stroke());if(i.ultimaAmb&&i.t-i.ultimaAmb.t<100){let f=i.ultimaAmb;qt.strokeStyle="rgba(255,58,46,.8)",qt.lineWidth=2.4,qt.beginPath(),f.tr.forEach((m,_)=>{let g=d(m[0]),p=u(m[1]);_?qt.lineTo(g,p):qt.moveTo(g,p)}),qt.stroke()}qt.fillStyle="#9fb0c3",qt.font="10px 'IBM Plex Mono', monospace",qt.textAlign="left",qt.fillText("\u2212160 s",o,n-3),qt.textAlign="right",qt.fillText("ahora",e-c,n-3),qt.strokeStyle="rgba(255,255,255,.35)",qt.beginPath(),qt.moveTo(d(i.t),l),qt.lineTo(d(i.t),n-h),qt.stroke()}var Fs=St("anillo"),ke=Fs.getContext("2d");function Wd(i){let t=ot.cruceSel-1,e=i.ctrls[t],n=e.plan,s=e.C,r=Math.min(devicePixelRatio,2),a=Fs.clientWidth,o=Fs.clientHeight;Fs.width!==Math.round(a*r)&&(Fs.width=Math.round(a*r),Fs.height=Math.round(o*r)),ke.setTransform(r,0,0,r,0,0),ke.clearRect(0,0,a,o);let c=e.nLat,l=n.Gl/c,h=[["Verde carretera",n.Gm,"#28e06a"],["Amarillo",n.y1,"#ffc21f"],["Todo rojo",n.ar1,"#d03a30"]];for(let b=0;b<c;b++)h.push([c>1?`Lateral ${b+1}`:"Verde lateral",l,"#5aa7ff"],["Amar.",n.y2,"#ffc21f"],["Todo rojo",n.ar2,"#d03a30"]);e.tieneBahia&&n.Gi>0&&h.push(["Flecha izq.",n.Gi,"#ff9f43"],["Amar.",n.y1,"#ffc21f"],["Todo rojo",n.ar1,"#d03a30"]);let d=8,u=a-16,f=26,m=0;h.forEach(([b,M,y])=>{ke.fillStyle=y,ke.globalAlpha=.9,ke.fillRect(d+m/s*u,f,Math.max(1,M/s*u-1),22),ke.globalAlpha=1,m+=M});let _=((i.t-e.off)%s+s)%s;ke.fillStyle="#fff",ke.fillRect(d+_/s*u-1,f-8,2.5,38),ke.fillStyle="#9fb0c3",ke.font="10px 'IBM Plex Mono', monospace",ke.textAlign="left",ke.fillText("0 s",d,14),ke.textAlign="right",ke.fillText(`ciclo ${s} s`,d+u,14),t!==5&&(ke.textAlign="left",ke.fillStyle="#9fb0c3",ke.fillText("Peat\xF3n: avance 7 s + intermitente (en el verde lateral)",d,70));let g={MG:"verde carretera",MY:"amarillo carretera",MR:"todo rojo",LG:"verde lateral",LY:"amarillo lateral",LR:"todo rojo",AG:"flecha de izquierda",AY:"amarillo de la flecha",AR:"todo rojo"},p={DW:"ALTO",W:"AVANCE",F:"INTERMITENTE"}[e.pedDisplay];St("ctl-estado").innerHTML=`<b>${oh[t]}</b><br>Estado: ${g[e.estado]} (${xi(e.tIn,1)} s)<br>`+(t===5?"Sin cruce peatonal en el entronque":`Peat\xF3n: ${i.opts.peaton?p:"sin fase"}${e.pedCall?" \xB7 llamada registrada":""}`)+`<br>Laterales saltados: ${e.salto}${e.preempt?'<br><span class="rojo">PREEMPCI\xD3N ACTIVA</span>':""}`}function Xd(){let i=De.stats(),t=te.stats(),e=(r,a,o,c=1,l=!0,h="",d=!1)=>{let u=a!=null&&o!=null&&a>0?(o-a)/a*100:null,f=u==null||d?"":(l?u<-2:u>2)?"bien":(l?u>2:u<-2)?"mal":"";return`<tr><td>${r}</td><td class="num">${a==null?"\u2013":xi(a,c)+h}</td><td class="num">${o==null?"\u2013":xi(o,c)+h}</td><td class="num ${f}">${u==null?"":(u>0?"+":"")+xi(u,0)+" %"}</td></tr>`},n=r=>r.amb.length?r.amb[r.amb.length-1].t:null;St("met").innerHTML="<tr><th></th><th class='num'>Ref.</th><th class='num'>Prop.</th><th class='num'>\u0394</th></tr>"+e("Demora por veh\xEDculo",i.demora,t.demora,0,!0," s")+e("Paradas por veh\xEDculo",i.paradas,t.paradas,1)+e("Pasan sin parar",i.sinParar*100,t.sinParar*100,0,!1," %")+e("\xDAltima ambulancia",n(i),n(t),0,!0," s")+e("Peatones que cruzan entre autos",i.expuestos,t.expuestos,0)+e("Peatones que suben al puente",i.puente,t.puente,0,!1,"",!0)+e("Peat\xF3n por el puente: tiempo total",i.tPuente,t.tPuente,0,!1," s",!0)+e("Peat\xF3n a nivel: espera + cruce",i.tNivel,t.tNivel,0,!1," s",!0);let s=te.colas();St("colas").textContent="Colas (m, sentido norte): "+s.map((r,a)=>`${a+1}: ${xi(r[0],0)}`).join(" \xB7 "),St("bit").innerHTML=te.bitacora.slice(0,6).map(r=>{let a=r.tipo==="sync"?"reloj":r.tipo==="preempt"?"prioridad":r.tipo==="ped"?"bot\xF3n":"plan";return`<li class="${r.tipo}"><span>${xi(r.t,0)} s</span> <b>${a}</b> ${r.tipo==="ped"?"cruce "+(r.de+1)+": ":r.tipo==="preempt"&&r.de!==r.a?"cruce "+(r.de+1)+" \u2192 "+(r.a+1)+": ":r.tipo==="preempt"?"cruce "+(r.de+1)+": ":""}${r.texto}</li>`}).join(""),St("reloj").textContent=`${Math.floor(te.t/60)}:${String(Math.floor(te.t%60)).padStart(2,"0")}`}var Ot={on:!1,fase:"elige",d:0,vel:2,velAntes:1,hist:[],t:0,ref:{pos:new P,tgt:new P,ini:!1},pro:{pos:new P,tgt:new P,ini:!1}},To=i=>(i=Math.max(0,Math.round(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),dh=i=>i+(i===1?" parada":" paradas");function mh(i,t,e){St("tray-t").textContent=i,St("tray-d").textContent=t,St("tray-f").innerHTML=e.map(n=>n.br?'<span class="br"></span>':`<button class="btn ${n.p?"princ ":""}sel" data-tr="${n.a}">${n.t}</button>`).join(""),St("tray").classList.add("v")}function gh(){ot.tour&&Vs(),Ot.on||(Ot.velAntes=ot.velocidad),Ot.on=!0,Ot.fase="elige",document.body.classList.add("trayecto"),document.body.classList.remove("tr-activo"),Yd()}var qd={semana:"Entre semana",finde:"Fin de semana",feria:"Feria o puente"};function Yd(){mh("Tu trayecto","Un auto cruza los 6 sem\xE1foros y lo ves a la vez con sem\xE1foros sin coordinar (izquierda o arriba) y con la propuesta (derecha o abajo): mismo auto, misma llegada. Elige cu\xE1ndo y desde d\xF3nde sales.",[...Object.entries(qd).map(([i,t])=>({a:"e:"+i,t,p:ot.esc===i})),{br:1},{a:"n",t:"\u{1F697} San Juan del R\xEDo \u2192 Tequisquiapan"},{a:"s",t:"\u{1F697} Tequisquiapan \u2192 San Juan del R\xEDo"},{br:1},{a:"x",t:"Salir"}])}function Pr(i){Ot.d=i,Ot.fase="corre",Ot.t=0;for(let t of Co)t.seguirViaje(i,2);Nr("cmp"),Le.enabled=!1,rn=null,ot.seguir=null,ot.pausa=!1,ot.velocidad=Ot.vel,Ot.ref.ini=Ot.pro.ini=!1,document.body.classList.add("tr-activo"),mh("En camino","El cono amarillo marca tu auto. Es el mismo en los dos lados: sale al mismo tiempo y va a la misma velocidad libre.",[{a:"vel",t:"Velocidad \xD7"+Ot.vel},{a:"x",t:"Salir"}])}function _h(){Ot.on=!1,Ot.fase="elige",document.body.classList.remove("trayecto","tr-activo"),St("tray").classList.remove("v"),Le.enabled=!0,ot.velocidad=Ot.velAntes,ni("vel",ot.velocidad);for(let i of Co)i.tray=null,i.trayObj=null;Nr("pro"),Ur("general",1.5),Mi&&document.body.classList.add("panel-cerrado")}function Cx(){let i=De.tray,t=te.tray,e=De.main[Ot.d][0].len/i.v0,n=i.fin-i.t0,s=t.fin-t.t0,r=n-s;Ot.hist.push(r);let a=Ot.hist.reduce((c,l)=>c+l,0)/Ot.hist.length,o=`${qd[ot.esc]}. Sin ning\xFAn sem\xE1foro: ${To(e)}. Referencia: ${To(n)} (${dh(i.paradas)}). Propuesta: ${To(s)} (${dh(t.paradas)}). `+(r>=1?`Con la propuesta llegas ${Math.round(r)} s antes. `:r<=-1?`Esta vez la propuesta tard\xF3 ${Math.round(-r)} s m\xE1s. `:"Esta vez llegan casi juntos. ")+"Un solo auto no es un promedio: cambia con cada llegada."+(Ot.hist.length>1?` Promedio de tus ${Ot.hist.length} trayectos: ${a>=0?"la propuesta llega":"la propuesta tarda"} ${Math.abs(Math.round(a))} s ${a>=0?"antes":"m\xE1s"}.`:"")+(ot.esc==="feria"?" En feria el corredor ya est\xE1 saturado con o sin propuesta: ah\xED los sem\xE1foros solos no bastan.":"")+" La referencia son sem\xE1foros sin coordinar ni detectar, con desfases sorteados (el sorteo m\xE1s cercano al promedio de 24): no es el estado actual de Tequisquiapan.";mh("Llegaste",o,[{a:"otro",t:"Otro trayecto",p:1},{a:"cambia",t:"Cambiar de sentido"},{a:"x",t:"Salir"}])}St("tray-f").onclick=i=>{let t=i.target.closest("[data-tr]");if(!t)return;let e=t.dataset.tr;e.startsWith("e:")?(Po(e.slice(2)),Yd()):e==="n"?Pr(0):e==="s"?Pr(1):e==="otro"?Pr(Ot.d):e==="cambia"?Pr(1-Ot.d):e==="vel"?(Ot.vel=Ot.vel===1?2:Ot.vel===2?4:Ot.vel===4?8:1,ot.velocidad=Ot.vel,t.textContent="Velocidad \xD7"+Ot.vel):e==="x"&&_h()};St("b-tray").onclick=gh;St("tour-tray").onclick=gh;function Nd(i,t){let e=i.tray;if(!e||!e.lane){t.textContent="Esperando que salga\u2026";return}let n=e.fin!==void 0,s=(n?e.fin:i.t)-e.t0;t.innerHTML=`${n?"\u2714":"\u23F1"} ${To(s)} \xB7 ${dh(e.paradas)}${n?"":` <small>${Math.min(99,Math.round(100*e.u/e.lane.len))} %</small>`}`}function Od(i,t,e){let n=t.poseTray(),s=t.sim.tray;if(!n){if(!i.ini){let l=Ot.d===0?[6,11,-Je+36]:[-6,11,-je-36],h=Ot.d===0?[0,1.5,-Je-24]:[0,1.5,-je+24];i.pos.copy(ei(l)),i.tgt.copy(ei(h)),i.ini=!0}return}if(s.fin!==void 0&&i.ini)return;let r=-Math.sin(n.rot),a=-Math.cos(n.rot),o=new P(n.X-r*17,6.5,n.Z-a*17),c=new P(n.X+r*18,1.3,n.Z+a*18);!i.ini||i.pos.distanceTo(o)>120?(i.pos.copy(o),i.tgt.copy(c),i.ini=!0):(i.pos.lerp(o,1-Math.exp(-e*4)),i.tgt.lerp(c,1-Math.exp(-e*7)))}function Px(i){!Ot.on||Ot.fase==="elige"||(Od(Ot.ref,zd,i),Od(Ot.pro,Hd,i),Le.target.copy(Ot.pro.tgt),Ot.t+=i,Ot.t>.2&&(Ot.t=0,Nd(De,St("tr-a")),Nd(te,St("tr-b")),Ot.fase==="corre"&&De.tray&&te.tray&&De.tray.fin!==void 0&&te.tray.fin!==void 0&&(Ot.fase="listo",Cx())))}function xh(){let i=innerWidth,t=innerHeight;he.setSize(i,t,!1),document.body.classList.toggle("vert",i<t)}addEventListener("resize",xh);xh();var Fd=performance.now(),Cr=0,hh=0,uh=0,kd=new P;function Zd(i){if(!ot.pausa){Cr+=i*ot.velocidad;let t=0;for(;Cr>=.1&&t<40;)De.paso(.1),te.paso(.1),Cr-=.1,t++;Cr>1&&(Cr=0)}if(Mx(i),Px(i),ot.seguir){let t=ot.seguir.sim,e=t.ambs[0];if(!e)ot.seguir=null;else{let[n,s]=t.pose(t.main[e.dir][0],e.u),r=e.dir===0?1:-1;kd.copy(ei([n-18,15,s+r*34])),ve.position.lerp(kd,.08),Le.target.lerp(ei([n,1.5,s-r*18]),.12)}}Le.update();for(let t of[Bs,zs])t.sol.position.set(Le.target.x-260,210,Le.target.z-380+380*0),t.sol.target.position.copy(Le.target),t.sol.target.updateMatrixWorld();if(ot.tour){let t=ot.tour,e=yi[t.n].final;!t.pausa&&!ot.pausa&&!e&&(t.t+=i),St("tour-barra").style.width=(e?100:Math.min(100,t.t/t.dur*100))+"%",t.t>t.dur&&!e&&vi(t.n+1)}}var wo=i=>{Ot.on&&Ot.fase!=="elige"&&i.ini&&(ve.position.copy(i.pos),ve.lookAt(i.tgt))};function $d(i){requestAnimationFrame($d);let t=Math.min(.1,(i-Fd)/1e3);Fd=i,Zd(t),zd.actualizar(De.t,t,!1),Hd.actualizar(te.t,t,ot.ing||Ot.on);let e=he.domElement.width,n=he.domElement.height,s=e<n,r=n/innerHeight,a=n,o=ot.tour?St("tour"):Ot.on?St("tray"):null;if(s&&o&&(a=Math.max(n*.3,Math.min(n,o.getBoundingClientRect().top*r-8*r))),Ro=a/r,document.body.style.setProperty("--vis",Ro+"px"),ot.vista==="cmp"){if(he.setScissorTest(!0),ve.clearViewOffset(),e<n){let c=a/2;ve.aspect=e/c,ve.updateProjectionMatrix(),he.setViewport(0,n-c,e,c),he.setScissor(0,n-c,e,c),wo(Ot.ref),he.render(Bs.e,ve),he.setViewport(0,n-2*c,e,c),he.setScissor(0,n-2*c,e,c),wo(Ot.pro),he.render(zs.e,ve)}else he.setViewport(0,0,e/2,n),he.setScissor(0,0,e/2,n),ve.aspect=e/2/n,ve.updateProjectionMatrix(),wo(Ot.ref),he.render(Bs.e,ve),he.setViewport(e/2,0,e/2,n),he.setScissor(e/2,0,e/2,n),wo(Ot.pro),he.render(zs.e,ve);he.setScissorTest(!1)}else he.setViewport(0,0,e,n),ve.aspect=e/n,s&&a<n-2&&!(ot.tour&&yi[ot.tour.n].sinDespl)?ve.setViewOffset(e,n,0,(n-a)/2,e,n):ve.clearViewOffset(),ve.updateProjectionMatrix(),he.render(ot.vista==="ref"?Bs.e:zs.e,ve);Rx(),hh+=t,uh+=t,hh>.5&&(hh=0,Xd(),Wd(ot.vista==="ref"?De:te)),uh>.1&&(uh=0,Gd(ot.vista==="ref"?De:te))}requestAnimationFrame($d);/[?&]libre/.test(location.search)||setTimeout(()=>vi(0),900);function Ix(i,t=.1){for(let e=0;e<i;e+=t)Zd(t)}window.__demo={TR:Ot,trayectoAbrir:gh,trayectoIniciar:Pr,trayectoSalir:_h,correr:Ix,stats:Dr.userData.stats,PASOS:yi,tourLibre:Lo,tourSalir:Vs,simRef:De,simPro:te,est:ot,irA:Ur,ponerVista:Nr,ambulancia:Io,tourIr:vi,fijarEscenario:Po,conmutar:bi,cam:ve,ctl:Le,pulsarBoton:ks,refrescar(){Xd();let i=ot.vista==="ref"?De:te;Wd(i),Gd(i)}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
