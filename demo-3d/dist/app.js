(()=>{var eh="170",$i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Af=0,qh=1,Rf=2;var ad=1,nh=2,Xn=3,xi=0,Qe=1,Xe=2,gi=0,bs=1,La=2,Yh=3,Zh=4,Cf=5,Fi=100,Pf=101,If=102,Lf=103,Df=104,Uf=200,Nf=201,Of=202,kf=203,Pc=204,Ic=205,Ff=206,Bf=207,zf=208,Hf=209,Vf=210,Gf=211,Wf=212,Xf=213,qf=214,Lc=0,Dc=1,Uc=2,As=3,Nc=4,Oc=5,kc=6,Fc=7,ih=0,Yf=1,Zf=2,_i=0,$f=1,Jf=2,jf=3,sh=4,Kf=5,Qf=6,tp=7;var od=300,Rs=301,Cs=302,Bc=303,zc=304,_o=306,Hc=1e3,zi=1001,Vc=1002,on=1003,ep=1004;var Yr=1005;var Ln=1006,$o=1007;var Hi=1008;var $n=1009,cd=1010,ld=1011,gr=1012,rh=1013,Gi=1014,Dn=1015,Ir=1016,ah=1017,oh=1018,Ps=1020,hd=35902,ud=1021,dd=1022,Sn=1023,fd=1024,pd=1025,Ss=1026,Is=1027,ch=1028,lh=1029,md=1030,hh=1031;var uh=1033,Aa=33776,Ra=33777,Ca=33778,Pa=33779,Gc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Zc=37492,$c=37496,Jc=37808,jc=37809,Kc=37810,Qc=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,cl=37820,ll=37821,Ia=36492,hl=36494,ul=36495,gd=36283,dl=36284,fl=36285,pl=36286;var Da=2300,ml=2301,Jo=2302,$h=2400,Jh=2401,jh=2402;var np=3200,ip=3201;var dh=0,sp=1,mi="",$e="srgb",ks="srgb-linear",xo="linear",ce="srgb";var es=7680;var Kh=519,rp=512,ap=513,op=514,_d=515,cp=516,lp=517,hp=518,up=519,gl=35044;var Qh="300 es",Yn=2e3,Ua=2001,Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,ws=Math.PI/180,_r=180/Math.PI;function Un(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function fh(i,t){return(i%t+t)%t}function dp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function fp(i,t,e){return i!==t?(e-i)/(t-i):0}function dr(i,t,e){return(1-e)*i+e*t}function pp(i,t,e,n){return dr(i,t,1-Math.exp(-e*n))}function mp(i,t=1){return t-Math.abs(fh(i,t*2)-t)}function gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function vp(i,t){return i+Math.random()*(t-i)}function yp(i){return i*(.5-Math.random())}function Mp(i){i!==void 0&&(tu=i);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function bp(i){return i*ws}function Sp(i){return i*_r}function wp(i){return(i&i-1)===0&&i!==0}function Ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ap(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xd={DEG2RAD:ws,RAD2DEG:_r,generateUUID:Un,clamp:Oe,euclideanModulo:fh,mapLinear:dp,inverseLerp:fp,lerp:dr,damp:pp,pingpong:mp,smoothstep:gp,smootherstep:_p,randInt:xp,randFloat:vp,randFloatSpread:yp,seededRandom:Mp,degToRad:bp,radToDeg:Sp,isPowerOfTwo:wp,ceilPowerOfTwo:Ep,floorPowerOfTwo:Tp,setQuaternionFromProperEuler:Ap,normalize:ae,denormalize:bn},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],M=s[1],b=s[4],y=s[7],k=s[2],C=s[5],P=s[8];return r[0]=a*x+o*M+c*k,r[3]=a*g+o*b+c*C,r[6]=a*m+o*y+c*P,r[1]=l*x+h*M+d*k,r[4]=l*g+h*b+d*C,r[7]=l*m+h*y+d*P,r[2]=u*x+f*M+p*k,r[5]=u*g+f*b+p*C,r[8]=u*m+f*y+p*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,p=e*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(jo.makeScale(t,e)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new Vt;function vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){let i=Na("canvas");return i.style.display="block",i}var eu={};function hr(i){i in eu||(eu[i]=!0,console.warn(i))}function Cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Pp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ip(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(i.r=Es(i.r),i.g=Es(i.g),i.b=Es(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?xo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nu=[.64,.33,.3,.6,.15,.06],iu=[.2126,.7152,.0722],su=[.3127,.329],ru=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[ks]:{primaries:nu,whitePoint:su,transfer:xo,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:nu,whitePoint:su,transfer:ce,toXYZ:ru,fromXYZ:au,luminanceCoefficients:iu,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});var ns,_l=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=Na("canvas")),ns.width=t.width,ns.height=t.height;let n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Oa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Un(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ko(s[a].image)):r.push(Ko(s[a]))}else r=Ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ko(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Dp=0,tn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=Ln,a=Hi,o=Sn,c=$n,l=i.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Un(),this.name="",this.source=new Oa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hc:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hc:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=od;tn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(f+1)/2,k=(m+1)/2,C=(h+u)/4,P=(d+x)/4,N=(p+g)/4;return b>y&&b>k?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=P/n):y>k?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=N/s):k<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),n=P/r,s=N/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xl=class extends Jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends xl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ka=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==p){let g=1-o,m=c*u+l*f+h*p+d*x,M=m>=0?1:-1,b=1-m*m;if(b>Number.EPSILON){let k=Math.sqrt(b),C=Math.atan2(k,m*M);g=Math.sin(g*C)/k,o=Math.sin(o*C)/k}let y=o*M;if(c=c*g+u*y,l=l*g+f*y,h=h*g+p*y,d=d*g+x*y,g===1-o){let k=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=k,l*=k,h*=k,d*=k}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+c*f-l*u,t[e+1]=c*p+h*u+l*d-o*f,t[e+2]=l*p+h*f+o*u-c*d,t[e+3]=h*p-o*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new I,ou=new wn,Kn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,xn):xn.fromBufferAttribute(r,a),xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(t.matrixWorld),this.union(Zr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),$r.subVectors(this.max,tr),is.subVectors(t.a,tr),ss.subVectors(t.b,tr),rs.subVectors(t.c,tr),li.subVectors(ss,is),hi.subVectors(rs,ss),Ii.subVectors(is,rs);let e=[0,-li.z,li.y,0,-hi.z,hi.y,0,-Ii.z,Ii.y,li.z,0,-li.x,hi.z,0,-hi.x,Ii.z,0,-Ii.x,-li.y,li.x,0,-hi.y,hi.x,0,-Ii.y,Ii.x,0];return!tc(e,is,ss,rs,$r)||(e=[1,0,0,0,1,0,0,0,1],!tc(e,is,ss,rs,$r))?!1:(Jr.crossVectors(li,hi),e=[Jr.x,Jr.y,Jr.z],tc(e,is,ss,rs,$r))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zn=[new I,new I,new I,new I,new I,new I,new I,new I],xn=new I,Zr=new Kn,is=new I,ss=new I,rs=new I,li=new I,hi=new I,Ii=new I,tr=new I,$r=new I,Jr=new I,Li=new I;function tc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Li.fromArray(i,r);let o=s.x*Math.abs(Li.x)+s.y*Math.abs(Li.y)+s.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),h=n.dot(Li);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Up=new Kn,er=new I,ec=new I,vi=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Up.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(ec)),this.expandByPoint(er.copy(t.center).sub(ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Hn=new I,nc=new I,jr=new I,ui=new I,ic=new I,Kr=new I,sc=new I,Ls=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),jr.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(jr),o=ui.dot(this.direction),c=-ui.dot(jr),l=ui.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*c-o,u=a*o-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nc).addScaledVector(jr,u),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){ic.subVectors(e,t),Kr.subVectors(n,t),sc.crossVectors(ic,Kr);let a=this.direction.dot(sc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,t);let c=o*this.direction.dot(Kr.crossVectors(ui,Kr));if(c<0)return null;let l=o*this.direction.dot(ic.cross(ui));if(l<0||c+l>a)return null;let h=-o*ui.dot(sc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,a,o,c,l,h,d,u,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,d,u,f,p,x,g)}set(t,e,n,s,r,a,o,c,l,h,d,u,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/as.setFromMatrixColumn(t,0).length(),r=1/as.setFromMatrixColumn(t,1).length(),a=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+p*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,p=l*h,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=c*h,e[4]=p*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*c,f=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Op)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),di.crossVectors(n,rn),di.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),di.crossVectors(n,rn)),di.normalize(),Qr.crossVectors(rn,di),s[0]=di.x,s[4]=Qr.x,s[8]=rn.x,s[1]=di.y,s[5]=Qr.y,s[9]=rn.y,s[2]=di.z,s[6]=Qr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],M=n[3],b=n[7],y=n[11],k=n[15],C=s[0],P=s[4],N=s[8],E=s[12],S=s[1],O=s[5],J=s[9],q=s[13],K=s[2],ot=s[6],it=s[10],ft=s[14],Q=s[3],vt=s[7],yt=s[11],Rt=s[15];return r[0]=a*C+o*S+c*K+l*Q,r[4]=a*P+o*O+c*ot+l*vt,r[8]=a*N+o*J+c*it+l*yt,r[12]=a*E+o*q+c*ft+l*Rt,r[1]=h*C+d*S+u*K+f*Q,r[5]=h*P+d*O+u*ot+f*vt,r[9]=h*N+d*J+u*it+f*yt,r[13]=h*E+d*q+u*ft+f*Rt,r[2]=p*C+x*S+g*K+m*Q,r[6]=p*P+x*O+g*ot+m*vt,r[10]=p*N+x*J+g*it+m*yt,r[14]=p*E+x*q+g*ft+m*Rt,r[3]=M*C+b*S+y*K+k*Q,r[7]=M*P+b*O+y*ot+k*vt,r[11]=M*N+b*J+y*it+k*yt,r[15]=M*E+b*q+y*ft+k*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*d-s*l*d-r*o*u+n*l*u+s*o*f-n*c*f)+x*(+e*c*f-e*l*u+r*a*u-s*a*f+s*l*h-r*c*h)+g*(+e*l*d-e*o*f-r*a*d+n*a*f+r*o*h-n*l*h)+m*(-s*o*h-e*c*d+e*o*u+s*a*d-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=d*g*l-x*u*l+x*c*f-o*g*f-d*c*m+o*u*m,b=p*u*l-h*g*l-p*c*f+a*g*f+h*c*m-a*u*m,y=h*x*l-p*d*l+p*o*f-a*x*f-h*o*m+a*d*m,k=p*d*c-h*x*c-p*o*u+a*x*u+h*o*g-a*d*g,C=e*M+n*b+s*y+r*k;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=M*P,t[1]=(x*u*r-d*g*r-x*s*f+n*g*f+d*s*m-n*u*m)*P,t[2]=(o*g*r-x*c*r+x*s*l-n*g*l-o*s*m+n*c*m)*P,t[3]=(d*c*r-o*u*r-d*s*l+n*u*l+o*s*f-n*c*f)*P,t[4]=b*P,t[5]=(h*g*r-p*u*r+p*s*f-e*g*f-h*s*m+e*u*m)*P,t[6]=(p*c*r-a*g*r-p*s*l+e*g*l+a*s*m-e*c*m)*P,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*f+e*c*f)*P,t[8]=y*P,t[9]=(p*d*r-h*x*r-p*n*f+e*x*f+h*n*m-e*d*m)*P,t[10]=(a*x*r-p*o*r+p*n*l-e*x*l-a*n*m+e*o*m)*P,t[11]=(h*o*r-a*d*r-h*n*l+e*d*l+a*n*f-e*o*f)*P,t[12]=k*P,t[13]=(h*x*s-p*d*s+p*n*u-e*x*u-h*n*g+e*d*g)*P,t[14]=(p*o*s-a*x*s-p*n*c+e*x*c+a*n*g-e*o*g)*P,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*u+e*o*u)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,p=r*d,x=a*h,g=a*d,m=o*d,M=c*l,b=c*h,y=c*d,k=n.x,C=n.y,P=n.z;return s[0]=(1-(x+m))*k,s[1]=(f+y)*k,s[2]=(p-b)*k,s[3]=0,s[4]=(f-y)*C,s[5]=(1-(u+m))*C,s[6]=(g+M)*C,s[7]=0,s[8]=(p+b)*P,s[9]=(g-M)*P,s[10]=(1-(u+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),o=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);let l=1/r,h=1/a,d=1/o;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,e.setFromRotationMatrix(vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,p;if(o===Yn)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Ua)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*l,f=(n+s)*h,p,x;if(o===Yn)p=(a+r)*d,x=-2*d;else if(o===Ua)p=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},as=new I,vn=new de,Np=new I(0,0,0),Op=new I(1,1,1),di=new I,Qr=new I,rn=new I,cu=new de,lu=new wn,En=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Fa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kp=0,hu=new I,os=new wn,Vn=new de,ta=new I,nr=new I,Fp=new I,Bp=new wn,uu=new I(1,0,0),du=new I(0,1,0),fu=new I(0,0,1),pu={type:"added"},zp={type:"removed"},cs={type:"childadded",child:null},rc={type:"childremoved",child:null},Ce=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new En,n=new wn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Vt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.multiply(os),this}rotateOnWorldAxis(t,e){return os.setFromAxisAngle(t,e),this.quaternion.premultiply(os),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(du,t)}rotateZ(t){return this.rotateOnAxis(fu,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(du,t)}translateZ(t){return this.translateOnAxis(fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(nr,ta,this.up):Vn.lookAt(ta,nr,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Vn),this.quaternion.premultiply(os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),rc.child=t,this.dispatchEvent(rc),rc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Fp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new I(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yn=new I,Gn=new I,ac=new I,Wn=new I,ls=new I,hs=new I,mu=new I,oc=new I,cc=new I,lc=new I,hc=new Se,uc=new Se,dc=new Se,qn=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Gn.subVectors(n,e),ac.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(Gn),c=yn.dot(ac),l=Gn.dot(Gn),h=Gn.dot(ac),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(a,Wn.y),c.addScaledVector(o,Wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return hc.setScalar(0),uc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(t,e),uc.fromBufferAttribute(t,n),dc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(uc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Gn.subVectors(t,e),yn.cross(Gn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),yn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),hs.subVectors(r,n),oc.subVectors(t,n);let c=ls.dot(oc),l=hs.dot(oc);if(c<=0&&l<=0)return e.copy(n);cc.subVectors(t,s);let h=ls.dot(cc),d=hs.dot(cc);if(h>=0&&d<=h)return e.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ls,a);lc.subVectors(t,r);let f=ls.dot(lc),p=hs.dot(lc);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(hs,o);let g=h*p-f*d;if(g<=0&&d-h>=0&&f-p>=0)return mu.subVectors(r,s),o=(d-h)/(d-h+(f-p)),e.copy(s).addScaledVector(mu,o);let m=1/(g+x+u);return a=x*m,o=u*m,e.copy(n).addScaledVector(ls,a).addScaledVector(hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},ea={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=fh(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=fc(a,r,t+1/3),this.g=fc(a,r,t),this.b=fc(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Kt.fromWorkingColorSpace(We.copy(this),t),Math.round(Oe(We.r*255,0,255))*65536+Math.round(Oe(We.g*255,0,255))*256+Math.round(Oe(We.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=$e){Kt.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(ea);let n=dr(fi.h,ea.h,e),s=dr(fi.s,ea.s,e),r=dr(fi.l,ea.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Ft;Ft.NAMES=yd;var Hp=0,Nn=class extends Jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Un(),this.name="",this.blending=bs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ic&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ve=class extends Nn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new I,na=new mt,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gl,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gl&&(t.usage=this.usage),t}};var Ba=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var za=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Vp=0,un=new de,pc=new Ce,us=new I,an=new Kn,ir=new Kn,Ne=new I,be=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vd(t)?za:Ba)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return pc.lookAt(t),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(an.min,ir.min),an.expandByPoint(Ne),Ne.addVectors(an.max,ir.max),an.expandByPoint(Ne)):(an.expandByPoint(ir.min),an.expandByPoint(ir.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ne.fromBufferAttribute(o,l),c&&(us.fromBufferAttribute(t,l),Ne.add(us)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<n.count;N++)o[N]=new I,c[N]=new I;let l=new I,h=new I,d=new I,u=new mt,f=new mt,p=new mt,x=new I,g=new I;function m(N,E,S){l.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,N),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,S),h.sub(l),d.sub(l),f.sub(u),p.sub(u);let O=1/(f.x*p.y-p.x*f.y);isFinite(O)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(O),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(O),o[N].add(x),o[E].add(x),o[S].add(x),c[N].add(g),c[E].add(g),c[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let N=0,E=M.length;N<E;++N){let S=M[N],O=S.start,J=S.count;for(let q=O,K=O+J;q<K;q+=3)m(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new I,y=new I,k=new I,C=new I;function P(N){k.fromBufferAttribute(s,N),C.copy(k);let E=o[N];b.copy(E),b.sub(k.multiplyScalar(k.dot(E))).normalize(),y.crossVectors(C,E);let O=y.dot(c[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,O)}for(let N=0,E=M.length;N<E;++N){let S=M[N],O=S.start,J=S.count;for(let q=O,K=O+J;q<K;q+=3)P(t.getX(q+0)),P(t.getX(q+1)),P(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)u[p++]=l[f++]}return new xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gu=new de,Di=new Ls,ia=new vi,_u=new I,sa=new I,ra=new I,aa=new I,mc=new I,oa=new I,xu=new I,ca=new I,$t=class extends Ce{constructor(t=new be,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(mc.fromBufferAttribute(d,t),a?oa.addScaledVector(mc,h):oa.addScaledVector(mc.sub(e),h))}e.add(oa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(ia.containsPoint(Di.origin)===!1&&(Di.intersectSphere(ia,_u)===null||Di.origin.distanceToSquared(_u)>(t.far-t.near)**2))&&(gu.copy(r).invert(),Di.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,k=b;y<k;y+=3){let C=o.getX(y),P=o.getX(y+1),N=o.getX(y+2);s=la(this,m,t,n,l,h,d,C,P,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=o.getX(g),b=o.getX(g+1),y=o.getX(g+2);s=la(this,a,t,n,l,h,d,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let g=u[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),b=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=M,k=b;y<k;y+=3){let C=y,P=y+1,N=y+2;s=la(this,m,t,n,l,h,d,C,P,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let M=g,b=g+1,y=g+2;s=la(this,a,t,n,l,h,d,M,b,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Gp(i,t,e,n,s,r,a,o){let c;if(t.side===Qe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===xi,o),c===null)return null;ca.copy(o),ca.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ca);return l<e.near||l>e.far?null:{distance:l,point:ca.clone(),object:i}}function la(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,sa),i.getVertexPosition(c,ra),i.getVertexPosition(l,aa);let h=Gp(i,t,e,n,sa,ra,aa,xu);if(h){let d=new I;qn.getBarycoord(xu,sa,ra,aa,d),s&&(h.uv=qn.getInterpolatedAttribute(s,o,c,l,d,new mt)),r&&(h.uv1=qn.getInterpolatedAttribute(r,o,c,l,d,new mt)),a&&(h.normal=qn.getInterpolatedAttribute(a,o,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new I,materialIndex:0};qn.getNormal(sa,ra,aa,u.normal),h.face=u,h.barycoord=d}return h}var ke=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(d,2));function p(x,g,m,M,b,y,k,C,P,N,E){let S=y/P,O=k/N,J=y/2,q=k/2,K=C/2,ot=P+1,it=N+1,ft=0,Q=0,vt=new I;for(let yt=0;yt<it;yt++){let Rt=yt*O-q;for(let Xt=0;Xt<ot;Xt++){let se=Xt*S-J;vt[x]=se*M,vt[g]=Rt*b,vt[m]=K,l.push(vt.x,vt.y,vt.z),vt[x]=0,vt[g]=0,vt[m]=C>0?1:-1,h.push(vt.x,vt.y,vt.z),d.push(Xt/P),d.push(1-yt/N),ft+=1}}for(let yt=0;yt<N;yt++)for(let Rt=0;Rt<P;Rt++){let Xt=u+Rt+ot*yt,se=u+Rt+ot*(yt+1),et=u+(Rt+1)+ot*(yt+1),ht=u+(Rt+1)+ot*yt;c.push(Xt,se,ht),c.push(se,et,ht),Q+=6}o.addGroup(f,Q,E),f+=Q,u+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){let t={};for(let e=0;e<i.length;e++){let n=Ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Wp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Md(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Xp={clone:Ds,merge:Ze},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Nn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ds(t.uniforms),this.uniformsGroups=Wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ha=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new I,vu=new mt,yu=new mt,Je=class extends Ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ws*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(ws*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,vu,yu),e.subVectors(yu,vu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ws*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=-90,fs=1,yl=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(ds,fs,t,e);s.layers=this.layers,this.add(s);let r=new Je(ds,fs,t,e);r.layers=this.layers,this.add(r);let a=new Je(ds,fs,t,e);a.layers=this.layers,this.add(a);let o=new Je(ds,fs,t,e);o.layers=this.layers,this.add(o);let c=new Je(ds,fs,t,e);c.layers=this.layers,this.add(c);let l=new Je(ds,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Va=class extends tn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Rs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ml=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Va(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:gi});r.uniforms.tEquirect.value=e;let a=new $t(s,r),o=e.minFilter;return e.minFilter===Hi&&(e.minFilter=Ln),new yl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gc=new I,Zp=new I,$p=new Vt,Mn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gc.subVectors(n,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ui=new vi,ha=new I,xr=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],M=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,u-l,g-f,y-m).normalize(),n[1].setComponents(c+r,u+l,g+f,y+m).normalize(),n[2].setComponents(c+a,u+h,g+p,y+M).normalize(),n[3].setComponents(c-a,u-h,g-p,y-M).normalize(),n[4].setComponents(c-o,u-d,g-x,y-b).normalize(),e===Yn)n[5].setComponents(c+o,u+d,g+x,y+b).normalize();else if(e===Ua)n[5].setComponents(o,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ha.x=s.normal.x>0?t.max.x:t.min.x,ha.y=s.normal.y>0?t.max.y:t.min.y,ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bd(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var yi=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=t/o,u=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let M=m*u-a;for(let b=0;b<l;b++){let y=b*d-r;p.push(y,-M,0),x.push(0,0,1),g.push(b/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let b=M+l*m,y=M+l*(m+1),k=M+1+l*(m+1),C=M+1+l*m;f.push(b,y,C),f.push(y,k,C)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,i0=`#ifdef USE_AOMAP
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
#endif`,s0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r0=`#ifdef USE_BATCHING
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
#endif`,a0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,l0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h0=`#ifdef USE_IRIDESCENCE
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
#endif`,u0=`#ifdef USE_BUMPMAP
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
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,g0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,y0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,S0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,L0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,F0=`#ifdef USE_GRADIENTMAP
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
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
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
#endif`,$0=`struct PhysicalMaterial {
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
}`,J0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,K0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vm=`#ifdef USE_NORMALMAP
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
#endif`,ym=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,r1=`#define DISTANCE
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,d1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,y1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,S1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,R1=`uniform float rotation;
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
}`,C1=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:jp,alphahash_pars_fragment:Kp,alphamap_fragment:Qp,alphamap_pars_fragment:t0,alphatest_fragment:e0,alphatest_pars_fragment:n0,aomap_fragment:i0,aomap_pars_fragment:s0,batching_pars_vertex:r0,batching_vertex:a0,begin_vertex:o0,beginnormal_vertex:c0,bsdfs:l0,iridescence_fragment:h0,bumpmap_pars_fragment:u0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:f0,clipping_planes_pars_vertex:p0,clipping_planes_vertex:m0,color_fragment:g0,color_pars_fragment:_0,color_pars_vertex:x0,color_vertex:v0,common:y0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:b0,displacementmap_pars_vertex:S0,displacementmap_vertex:w0,emissivemap_fragment:E0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:P0,envmap_pars_fragment:I0,envmap_pars_vertex:L0,envmap_physical_pars_fragment:G0,envmap_vertex:D0,fog_vertex:U0,fog_pars_vertex:N0,fog_fragment:O0,fog_pars_fragment:k0,gradientmap_pars_fragment:F0,lightmap_pars_fragment:B0,lights_lambert_fragment:z0,lights_lambert_pars_fragment:H0,lights_pars_begin:V0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:$0,lights_fragment_begin:J0,lights_fragment_maps:j0,lights_fragment_end:K0,logdepthbuf_fragment:Q0,logdepthbuf_pars_fragment:tm,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:cm,morphinstance_vertex:lm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:_m,normal_vertex:xm,normalmap_pars_fragment:vm,clearcoat_normal_fragment_begin:ym,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:bm,iridescence_pars_fragment:Sm,opaque_fragment:wm,packing:Em,premultiplied_alpha_fragment:Tm,project_vertex:Am,dithering_fragment:Rm,dithering_pars_fragment:Cm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Um,shadowmask_pars_fragment:Nm,skinbase_vertex:Om,skinning_pars_vertex:km,skinning_vertex:Fm,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Gm,transmission_fragment:Wm,transmission_pars_fragment:Xm,uv_pars_fragment:qm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:$m,background_vert:Jm,background_frag:jm,backgroundCube_vert:Km,backgroundCube_frag:Qm,cube_vert:t1,cube_frag:e1,depth_vert:n1,depth_frag:i1,distanceRGBA_vert:s1,distanceRGBA_frag:r1,equirect_vert:a1,equirect_frag:o1,linedashed_vert:c1,linedashed_frag:l1,meshbasic_vert:h1,meshbasic_frag:u1,meshlambert_vert:d1,meshlambert_frag:f1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:_1,meshphong_vert:x1,meshphong_frag:v1,meshphysical_vert:y1,meshphysical_frag:M1,meshtoon_vert:b1,meshtoon_frag:S1,points_vert:w1,points_frag:E1,shadow_vert:T1,shadow_frag:A1,sprite_vert:R1,sprite_frag:C1},_t={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},In={basic:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Ze([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Ze([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Ze([_t.points,_t.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Ze([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Ze([_t.common,_t.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Ze([_t.sprite,_t.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Ze([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Ze([_t.lights,_t.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};In.physical={uniforms:Ze([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var ua={r:0,b:0,g:0},Ni=new En,P1=new de;function I1(i,t,e,n,s,r,a){let o=new Ft(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function p(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function x(M){let b=!1,y=p(M);y===null?m(o,c):y&&y.isColor&&(m(y,1),b=!0);let k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,b){let y=p(b);y&&(y.isCubeTexture||y.mapping===_o)?(h===void 0&&(h=new $t(new ke(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Ds(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ni.copy(b.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(P1.makeRotationFromEuler(Ni)),h.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ce,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $t(new yi(2,2),new On({name:"BackgroundMaterial",uniforms:Ds(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(ua,Md(i)),n.buffers.color.setClear(ua.r,ua.g,ua.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),c=b,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(o,c)},render:x,addToRenderList:g}}function L1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(S,O,J,q,K){let ot=!1,it=d(q,J,O);r!==it&&(r=it,l(r.object)),ot=f(S,q,J,K),ot&&p(S,q,J,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,y(S,O,J,q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,O,J){let q=J.wireframe===!0,K=n[S.id];K===void 0&&(K={},n[S.id]=K);let ot=K[O.id];ot===void 0&&(ot={},K[O.id]=ot);let it=ot[q];return it===void 0&&(it=u(c()),ot[q]=it),it}function u(S){let O=[],J=[],q=[];for(let K=0;K<e;K++)O[K]=0,J[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:J,attributeDivisors:q,object:S,attributes:{},index:null}}function f(S,O,J,q){let K=r.attributes,ot=O.attributes,it=0,ft=J.getAttributes();for(let Q in ft)if(ft[Q].location>=0){let yt=K[Q],Rt=ot[Q];if(Rt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(Rt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(Rt=S.instanceColor)),yt===void 0||yt.attribute!==Rt||Rt&&yt.data!==Rt.data)return!0;it++}return r.attributesNum!==it||r.index!==q}function p(S,O,J,q){let K={},ot=O.attributes,it=0,ft=J.getAttributes();for(let Q in ft)if(ft[Q].location>=0){let yt=ot[Q];yt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor));let Rt={};Rt.attribute=yt,yt&&yt.data&&(Rt.data=yt.data),K[Q]=Rt,it++}r.attributes=K,r.attributesNum=it,r.index=q}function x(){let S=r.newAttributes;for(let O=0,J=S.length;O<J;O++)S[O]=0}function g(S){m(S,0)}function m(S,O){let J=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;J[S]=1,q[S]===0&&(i.enableVertexAttribArray(S),q[S]=1),K[S]!==O&&(i.vertexAttribDivisor(S,O),K[S]=O)}function M(){let S=r.newAttributes,O=r.enabledAttributes;for(let J=0,q=O.length;J<q;J++)O[J]!==S[J]&&(i.disableVertexAttribArray(J),O[J]=0)}function b(S,O,J,q,K,ot,it){it===!0?i.vertexAttribIPointer(S,O,J,K,ot):i.vertexAttribPointer(S,O,J,q,K,ot)}function y(S,O,J,q){x();let K=q.attributes,ot=J.getAttributes(),it=O.defaultAttributeValues;for(let ft in ot){let Q=ot[ft];if(Q.location>=0){let vt=K[ft];if(vt===void 0&&(ft==="instanceMatrix"&&S.instanceMatrix&&(vt=S.instanceMatrix),ft==="instanceColor"&&S.instanceColor&&(vt=S.instanceColor)),vt!==void 0){let yt=vt.normalized,Rt=vt.itemSize,Xt=t.get(vt);if(Xt===void 0)continue;let se=Xt.buffer,et=Xt.type,ht=Xt.bytesPerElement,St=et===i.INT||et===i.UNSIGNED_INT||vt.gpuType===rh;if(vt.isInterleavedBufferAttribute){let xt=vt.data,Ut=xt.stride,kt=vt.offset;if(xt.isInstancedInterleavedBuffer){for(let zt=0;zt<Q.locationSize;zt++)m(Q.location+zt,xt.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let zt=0;zt<Q.locationSize;zt++)g(Q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let zt=0;zt<Q.locationSize;zt++)b(Q.location+zt,Rt/Q.locationSize,et,yt,Ut*ht,(kt+Rt/Q.locationSize*zt)*ht,St)}else{if(vt.isInstancedBufferAttribute){for(let xt=0;xt<Q.locationSize;xt++)m(Q.location+xt,vt.meshPerAttribute);S.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let xt=0;xt<Q.locationSize;xt++)g(Q.location+xt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let xt=0;xt<Q.locationSize;xt++)b(Q.location+xt,Rt/Q.locationSize,et,yt,Rt*ht,Rt/Q.locationSize*xt*ht,St)}}else if(it!==void 0){let yt=it[ft];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(Q.location,yt);break;case 3:i.vertexAttrib3fv(Q.location,yt);break;case 4:i.vertexAttrib4fv(Q.location,yt);break;default:i.vertexAttrib1fv(Q.location,yt)}}}}M()}function k(){N();for(let S in n){let O=n[S];for(let J in O){let q=O[J];for(let K in q)h(q[K].object),delete q[K];delete O[J]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;let O=n[S.id];for(let J in O){let q=O[J];for(let K in q)h(q[K].object),delete q[K];delete O[J]}delete n[S.id]}function P(S){for(let O in n){let J=n[O];if(J[S.id]===void 0)continue;let q=J[S.id];for(let K in q)h(q[K].object),delete q[K];delete J[S.id]}}function N(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:E,dispose:k,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function D1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function o(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let p=0;p<d;p++)f+=h[p];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)a(l[p],h[p],u[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*u[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function U1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Sn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let N=P===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==$n&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Dn&&!N)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),k=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:k,maxSamples:C}}function N1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mn,o=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,b=M*4,y=m.clippingState||null;c.value=y,y=h(p,u,b,f);for(let k=0;k!==b;++k)y[k]=e[k];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function O1(i){let t=new WeakMap;function e(a,o){return o===Bc?a.mapping=Rs:o===zc&&(a.mapping=Cs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bc||o===zc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ml(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ga=class extends Ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ys=4,Mu=[.125,.215,.35,.446,.526,.582],Bi=20,_c=new Ga,bu=new Ft,xc=null,vc=0,yc=0,Mc=!1,ki=(1+Math.sqrt(5))/2,ps=1/ki,Su=[new I(-ki,ps,0),new I(ki,ps,0),new I(-ps,0,ki),new I(ps,0,ki),new I(0,ki,-ps),new I(0,ki,ps),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Wa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){xc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(xc,vc,yc),this._renderer.xr.enabled=Mc,t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rs||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),xc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),Mc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Ir,format:Sn,colorSpace:ks,depthBuffer:!1},s=wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k1(r)),this._blurMaterial=F1(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,_c)}_sceneToCubeUV(t,e,n,s){let o=new Je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(bu),h.toneMapping=_i,h.autoClear=!1;let f=new ve({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),p=new $t(new ke,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(bu),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(o.up.set(0,c[m],0),o.lookAt(l[m],0,0)):M===1?(o.up.set(0,0,c[m]),o.lookAt(0,l[m],0)):(o.up.set(0,c[m],0),o.lookAt(0,0,l[m]));let b=this._cubeSize;da(s,M*b,m>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Rs||t.mapping===Cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Eu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;da(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,_c)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Su[(s-r-1)%Su.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new $t(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Bi;g>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bi}`);let m=[],M=0;for(let P=0;P<Bi;++P){let N=P/x,E=Math.exp(-N*N/2);m.push(E),P===0?M+=E:P<g&&(M+=2*E)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=p,u.mipInt.value=b-n;let y=this._sizeLods[s],k=3*y*(s>b-ys?s-b+ys:0),C=4*(this._cubeSize-y);da(e,k,C,3*y,2*y),c.setRenderTarget(e),c.render(d,_c)}};function k1(i){let t=[],e=[],n=[],s=i,r=i-ys+1+Mu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ys?c=Mu[a-i+ys-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*f),b=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let C=0;C<f;C++){let P=C%3*2/3-1,N=C>2?0:-1,E=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];M.set(E,x*p*C),b.set(u,g*p*C);let S=[C,C,C,C,C,C];y.set(S,m*p*C)}let k=new be;k.setAttribute("position",new xe(M,x)),k.setAttribute("uv",new xe(b,g)),k.setAttribute("faceIndex",new xe(y,m)),t.push(k),s>ys&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wu(i,t,e){let n=new jn(i,t,e);return n.texture.mapping=_o,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function F1(i,t,e){let n=new Float32Array(Bi),s=new I(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ph(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Eu(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Tu(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ph(){return`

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
	`}function B1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Bc||c===zc,h=c===Rs||c===Cs;if(l||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Wa(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Wa(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function z1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&hr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function H1(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let x=u.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let b=0,y=M.length;b<y;b+=3){let k=M[b+0],C=M[b+1],P=M[b+2];u.push(k,C,C,P,P,k)}}else if(p!==void 0){let M=p.array;x=p.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let k=b+0,C=b+1,P=b+2;u.push(k,C,C,P,P,k)}}else return;let g=new(vd(u)?za:Ba)(u,1);g.version=x;let m=r.get(d);m&&t.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function V1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function l(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*a,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function d(u,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)l(u[m]/a,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=f[M]*x[M];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function G1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function W1(i,t,e){let n=new WeakMap,s=new Se;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let E=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,k=1;y>t.maxTextureSize&&(k=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let C=new Float32Array(y*k*4*d),P=new ka(C,y,k,d);P.type=Dn,P.needsUpdate=!0;let N=b*4;for(let S=0;S<d;S++){let O=g[S],J=m[S],q=M[S],K=y*k*4*S;for(let ot=0;ot<O.count;ot++){let it=ot*N;f===!0&&(s.fromBufferAttribute(O,ot),C[K+it+0]=s.x,C[K+it+1]=s.y,C[K+it+2]=s.z,C[K+it+3]=0),p===!0&&(s.fromBufferAttribute(J,ot),C[K+it+4]=s.x,C[K+it+5]=s.y,C[K+it+6]=s.z,C[K+it+7]=0),x===!0&&(s.fromBufferAttribute(q,ot),C[K+it+8]=s.x,C[K+it+9]=s.y,C[K+it+10]=s.z,C[K+it+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:P,size:new mt(y,k)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function X1(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Xa=class extends tn{constructor(t,e,n,s,r,a,o,c,l,h=Ss){if(h!==Ss&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ss&&(n=Gi),n===void 0&&h===Is&&(n=Ps),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=c!==void 0?c:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sd=new tn,Au=new Xa(1,1),wd=new ka,Ed=new vl,Td=new Va,Ru=[],Cu=[],Pu=new Float32Array(16),Iu=new Float32Array(9),Lu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ru[s];if(r===void 0&&(r=new Float32Array(s),Ru[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vo(i,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function q1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Y1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function J1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Lu.set(n),i.uniformMatrix2fv(this.addr,!1,Lu),Ie(e,n)}}function j1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Iu.set(n),i.uniformMatrix3fv(this.addr,!1,Iu),Ie(e,n)}}function K1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;Pu.set(n),i.uniformMatrix4fv(this.addr,!1,Pu),Ie(e,n)}}function Q1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function ig(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function og(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Au.compareFunction=_d,r=Au):r=Sd,e.setTexture2D(t||r,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ed,s)}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Td,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wd,s)}function ug(i){switch(i){case 5126:return q1;case 35664:return Y1;case 35665:return Z1;case 35666:return $1;case 35674:return J1;case 35675:return j1;case 35676:return K1;case 5124:case 35670:return Q1;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return hg}}function dg(i,t){i.uniform1fv(this.addr,t)}function fg(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function pg(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function mg(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function gg(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _g(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function xg(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function yg(i,t){i.uniform2iv(this.addr,t)}function Mg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function Sg(i,t){i.uniform1uiv(this.addr,t)}function wg(i,t){i.uniform2uiv(this.addr,t)}function Eg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function Ag(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Sd,r[a])}function Rg(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ed,r[a])}function Cg(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Td,r[a])}function Pg(i,t,e){let n=this.cache,s=t.length,r=vo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||wd,r[a])}function Ig(i){switch(i){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return xg;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return bg;case 5125:return Sg;case 36294:return wg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}var bl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ug(e.type)}},Sl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ig(e.type)}},wl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Du(i,t){i.seq.push(t),i.map[t.id]=t}function Lg(i,t,e){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Du(e,l===void 0?new bl(o,i,t):new Sl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new wl(o),Du(e,d)),e=d}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Lg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Dg=37297,Ug=0;function Ng(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nu=new Vt;function Og(i){Kt._getMatrix(Nu,Kt.workingColorSpace,i);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case xo:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ou(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ng(i.getShaderSource(t),a)}else return s}function kg(i,t){let e=Og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fg(i,t){let e;switch(t){case $f:e="Linear";break;case Jf:e="Reinhard";break;case jf:e="Cineon";break;case sh:e="ACESFilmic";break;case Qf:e="AgX";break;case tp:e="Neutral";break;case Kf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fa=new I;function Bg(){Kt.getLuminanceCoefficients(fa);let i=fa.x.toFixed(4),t=fa.y.toFixed(4),e=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Hg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Vg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ur(i){return i!==""}function ku(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function El(i){return i.replace(Gg,Xg)}var Wg=new Map;function Xg(i,t){let e=Wt[t];if(e===void 0){let n=Wg.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return El(e)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(i){return i.replace(qg,Yg)}function Yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ad?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function $g(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Cs:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cs:t="ENVMAP_MODE_REFRACTION";break}return t}function jg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ih:t="ENVMAP_BLENDING_MULTIPLY";break;case Yf:t="ENVMAP_BLENDING_MIX";break;case Zf:t="ENVMAP_BLENDING_ADD";break}return t}function Kg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Qg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Zg(e),l=$g(e),h=Jg(e),d=jg(e),u=Kg(e),f=zg(e),p=Hg(r),x=s.createProgram(),g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ur).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ur).join(`
`),m.length>0&&(m+=`
`)):(g=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),m=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Wt.tonemapping_pars_fragment:"",e.toneMapping!==_i?Fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Bg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),a=El(a),a=ku(a,e),a=Fu(a,e),o=El(o),o=ku(o,e),o=Fu(o,e),a=Bu(a),o=Bu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=M+g+a,y=M+m+o,k=Uu(s,s.VERTEX_SHADER,b),C=Uu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,k),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(O){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(x).trim(),q=s.getShaderInfoLog(k).trim(),K=s.getShaderInfoLog(C).trim(),ot=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,k,C);else{let ft=Ou(s,k,"vertex"),Q=Ou(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+J+`
`+ft+`
`+Q)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(q===""||K==="")&&(it=!1);it&&(O.diagnostics={runnable:ot,programLog:J,vertexShader:{log:q,prefix:g},fragmentShader:{log:K,prefix:m}})}s.deleteShader(k),s.deleteShader(C),N=new Ts(s,x),E=Vg(s,x)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Dg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=k,this.fragmentShader=C,this}var t_=0,Tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Al(t),e.set(t,n)),n}},Al=class{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}};function e_(i,t,e,n,s,r,a){let o=new Fa,c=new Tl,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,S,O,J,q){let K=J.fog,ot=q.geometry,it=E.isMeshStandardMaterial?J.environment:null,ft=(E.isMeshStandardMaterial?e:t).get(E.envMap||it),Q=ft&&ft.mapping===_o?ft.image.height:null,vt=p[E.type];E.precision!==null&&(f=s.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let yt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Rt=yt!==void 0?yt.length:0,Xt=0;ot.morphAttributes.position!==void 0&&(Xt=1),ot.morphAttributes.normal!==void 0&&(Xt=2),ot.morphAttributes.color!==void 0&&(Xt=3);let se,et,ht,St;if(vt){let Dt=In[vt];se=Dt.vertexShader,et=Dt.fragmentShader}else se=E.vertexShader,et=E.fragmentShader,c.update(E),ht=c.getVertexShaderID(E),St=c.getFragmentShaderID(E);let xt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),kt=q.isInstancedMesh===!0,zt=q.isBatchedMesh===!0,ue=!!E.map,Yt=!!E.matcap,jt=!!ft,z=!!E.aoMap,He=!!E.lightMap,Gt=!!E.bumpMap,Zt=!!E.normalMap,T=!!E.displacementMap,A=!!E.emissiveMap,L=!!E.metalnessMap,v=!!E.roughnessMap,_=E.anisotropy>0,R=E.clearcoat>0,B=E.dispersion>0,F=E.iridescence>0,D=E.sheen>0,X=E.transmission>0,G=_&&!!E.anisotropyMap,tt=R&&!!E.clearcoatMap,nt=R&&!!E.clearcoatNormalMap,Y=R&&!!E.clearcoatRoughnessMap,st=F&&!!E.iridescenceMap,ut=F&&!!E.iridescenceThicknessMap,at=D&&!!E.sheenColorMap,dt=D&&!!E.sheenRoughnessMap,Pt=!!E.specularMap,Ot=!!E.specularColorMap,Lt=!!E.specularIntensityMap,U=X&&!!E.transmissionMap,gt=X&&!!E.thicknessMap,j=!!E.gradientMap,rt=!!E.alphaMap,W=E.alphaTest>0,lt=!!E.alphaHash,wt=!!E.extensions,re=_i;E.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(re=i.toneMapping);let we={shaderID:vt,shaderType:E.type,shaderName:E.name,vertexShader:se,fragmentShader:et,defines:E.defines,customVertexShaderID:ht,customFragmentShaderID:St,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:zt,batchingColor:zt&&q._colorsTexture!==null,instancing:kt,instancingColor:kt&&q.instanceColor!==null,instancingMorph:kt&&q.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:xt===null?i.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:ks,alphaToCoverage:!!E.alphaToCoverage,map:ue,matcap:Yt,envMap:jt,envMapMode:jt&&ft.mapping,envMapCubeUVHeight:Q,aoMap:z,lightMap:He,bumpMap:Gt,normalMap:Zt,displacementMap:u&&T,emissiveMap:A,normalMapObjectSpace:Zt&&E.normalMapType===sp,normalMapTangentSpace:Zt&&E.normalMapType===dh,metalnessMap:L,roughnessMap:v,anisotropy:_,anisotropyMap:G,clearcoat:R,clearcoatMap:tt,clearcoatNormalMap:nt,clearcoatRoughnessMap:Y,dispersion:B,iridescence:F,iridescenceMap:st,iridescenceThicknessMap:ut,sheen:D,sheenColorMap:at,sheenRoughnessMap:dt,specularMap:Pt,specularColorMap:Ot,specularIntensityMap:Lt,transmission:X,transmissionMap:U,thicknessMap:gt,gradientMap:j,opaque:E.transparent===!1&&E.blending===bs&&E.alphaToCoverage===!1,alphaMap:rt,alphaTest:W,alphaHash:lt,combine:E.combine,mapUv:ue&&x(E.map.channel),aoMapUv:z&&x(E.aoMap.channel),lightMapUv:He&&x(E.lightMap.channel),bumpMapUv:Gt&&x(E.bumpMap.channel),normalMapUv:Zt&&x(E.normalMap.channel),displacementMapUv:T&&x(E.displacementMap.channel),emissiveMapUv:A&&x(E.emissiveMap.channel),metalnessMapUv:L&&x(E.metalnessMap.channel),roughnessMapUv:v&&x(E.roughnessMap.channel),anisotropyMapUv:G&&x(E.anisotropyMap.channel),clearcoatMapUv:tt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:at&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:dt&&x(E.sheenRoughnessMap.channel),specularMapUv:Pt&&x(E.specularMap.channel),specularColorMapUv:Ot&&x(E.specularColorMap.channel),specularIntensityMapUv:Lt&&x(E.specularIntensityMap.channel),transmissionMapUv:U&&x(E.transmissionMap.channel),thicknessMapUv:gt&&x(E.thicknessMap.channel),alphaMapUv:rt&&x(E.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Zt||_),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!ot.attributes.uv&&(ue||rt),fog:!!K,useFog:E.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ut,skinning:q.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:Xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:ue&&E.map.isVideoTexture===!0&&Kt.getTransfer(E.map.colorSpace)===ce,decodeVideoTextureEmissive:A&&E.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(E.emissiveMap.colorSpace)===ce,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Xe,flipSided:E.side===Qe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:wt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&E.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function m(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let O in E.defines)S.push(O),S.push(E.defines[O]);return E.isRawShaderMaterial===!1&&(M(S,E),b(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function M(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function b(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){let S=p[E.type],O;if(S){let J=In[S];O=Xp.clone(J.uniforms)}else O=E.uniforms;return O}function k(E,S){let O;for(let J=0,q=h.length;J<q;J++){let K=h[J];if(K.cacheKey===S){O=K,++O.usedTimes;break}}return O===void 0&&(O=new Qg(i,S,E,r),h.push(O)),O}function C(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function P(E){c.remove(E)}function N(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:k,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:N}}function n_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function i_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Hu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,p,x,g){let m=i[t];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:p,renderOrder:d.renderOrder,z:x,group:g},i[t]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=p,m.renderOrder=d.renderOrder,m.z=x,m.group=g),t++,m}function o(d,u,f,p,x,g){let m=a(d,u,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(d,u,f,p,x,g){let m=a(d,u,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(d,u){e.length>1&&e.sort(d||i_),n.length>1&&n.sort(u||Hu),s.length>1&&s.sort(u||Hu)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function s_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vu,i.set(n,[a])):s>=r.length?(a=new Vu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function r_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ft};break;case"SpotLight":e={position:new I,direction:new I,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function a_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var o_=0;function c_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function l_(i){let t=new r_,e=a_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let s=new I,r=new de,a=new de;function o(l){let h=0,d=0,u=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,M=0,b=0,y=0,k=0,C=0,P=0;l.sort(c_);for(let E=0,S=l.length;E<S;E++){let O=l[E],J=O.color,q=O.intensity,K=O.distance,ot=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=J.r*q,d+=J.g*q,u+=J.b*q;else if(O.isLightProbe){for(let it=0;it<9;it++)n.probe[it].addScaledVector(O.sh.coefficients[it],q);P++}else if(O.isDirectionalLight){let it=t.get(O);if(it.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ft=O.shadow,Q=e.get(O);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,n.directionalShadow[f]=Q,n.directionalShadowMap[f]=ot,n.directionalShadowMatrix[f]=O.shadow.matrix,M++}n.directional[f]=it,f++}else if(O.isSpotLight){let it=t.get(O);it.position.setFromMatrixPosition(O.matrixWorld),it.color.copy(J).multiplyScalar(q),it.distance=K,it.coneCos=Math.cos(O.angle),it.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),it.decay=O.decay,n.spot[x]=it;let ft=O.shadow;if(O.map&&(n.spotLightMap[k]=O.map,k++,ft.updateMatrices(O),O.castShadow&&C++),n.spotLightMatrix[x]=ft.matrix,O.castShadow){let Q=e.get(O);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=ot,y++}x++}else if(O.isRectAreaLight){let it=t.get(O);it.color.copy(J).multiplyScalar(q),it.halfWidth.set(O.width*.5,0,0),it.halfHeight.set(0,O.height*.5,0),n.rectArea[g]=it,g++}else if(O.isPointLight){let it=t.get(O);if(it.color.copy(O.color).multiplyScalar(O.intensity),it.distance=O.distance,it.decay=O.decay,O.castShadow){let ft=O.shadow,Q=e.get(O);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,Q.shadowCameraNear=ft.camera.near,Q.shadowCameraFar=ft.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=ot,n.pointShadowMatrix[p]=O.shadow.matrix,b++}n.point[p]=it,p++}else if(O.isHemisphereLight){let it=t.get(O);it.skyColor.copy(O.color).multiplyScalar(q),it.groundColor.copy(O.groundColor).multiplyScalar(q),n.hemi[m]=it,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let N=n.hash;(N.directionalLength!==f||N.pointLength!==p||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==m||N.numDirectionalShadows!==M||N.numPointShadows!==b||N.numSpotShadows!==y||N.numSpotMaps!==k||N.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+k-C,n.spotLightMap.length=k,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,N.directionalLength=f,N.pointLength=p,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=m,N.numDirectionalShadows=M,N.numPointShadows=b,N.numSpotShadows=y,N.numSpotMaps=k,N.numLightProbes=P,n.version=o_++)}function c(l,h){let d=0,u=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let b=l[m];if(b.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(b.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(b.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:n}}function Gu(i){let t=new l_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function h_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gu(i),t.set(s,[o])):r>=a.length?(o=new Gu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rl=class extends Nn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cl=class extends Nn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},u_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d_=`uniform sampler2D shadow_pass;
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
}`;function f_(i,t,e){let n=new xr,s=new mt,r=new mt,a=new Se,o=new Rl({depthPacking:ip}),c=new Cl,l={},h=e.maxTextureSize,d={[xi]:Qe,[Qe]:xi,[Xe]:Xe},u=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:u_,fragmentShader:d_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new be;p.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new $t(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ad;let m=this.type;this.render=function(C,P,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let E=i.getRenderTarget(),S=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),J=i.state;J.setBlending(gi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let q=m!==Xn&&this.type===Xn,K=m===Xn&&this.type!==Xn;for(let ot=0,it=C.length;ot<it;ot++){let ft=C[ot],Q=ft.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let vt=Q.getFrameExtents();if(s.multiply(vt),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/vt.x),s.x=r.x*vt.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/vt.y),s.y=r.y*vt.y,Q.mapSize.y=r.y)),Q.map===null||q===!0||K===!0){let Rt=this.type!==Xn?{minFilter:on,magFilter:on}:{};Q.map!==null&&Q.map.dispose(),Q.map=new jn(s.x,s.y,Rt),Q.map.texture.name=ft.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let yt=Q.getViewportCount();for(let Rt=0;Rt<yt;Rt++){let Xt=Q.getViewport(Rt);a.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),J.viewport(a),Q.updateMatrices(ft,Rt),n=Q.getFrustum(),y(P,N,Q.camera,ft,this.type)}Q.isPointLightShadow!==!0&&this.type===Xn&&M(Q,N),Q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(E,S,O)};function M(C,P){let N=t.update(x);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new jn(s.x,s.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,N,u,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,N,f,x,null)}function b(C,P,N,E){let S=null,O=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(O!==void 0)S=O;else if(S=N.isPointLight===!0?c:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let J=S.uuid,q=P.uuid,K=l[J];K===void 0&&(K={},l[J]=K);let ot=K[q];ot===void 0&&(ot=S.clone(),K[q]=ot,P.addEventListener("dispose",k)),S=ot}if(S.visible=P.visible,S.wireframe=P.wireframe,E===Xn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:d[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let J=i.properties.get(S);J.light=N}return S}function y(C,P,N,E,S){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Xn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let q=t.update(C),K=C.material;if(Array.isArray(K)){let ot=q.groups;for(let it=0,ft=ot.length;it<ft;it++){let Q=ot[it],vt=K[Q.materialIndex];if(vt&&vt.visible){let yt=b(C,vt,E,S);C.onBeforeShadow(i,C,P,N,q,yt,Q),i.renderBufferDirect(N,null,q,yt,C,Q),C.onAfterShadow(i,C,P,N,q,yt,Q)}}}else if(K.visible){let ot=b(C,K,E,S);C.onBeforeShadow(i,C,P,N,q,ot,null),i.renderBufferDirect(N,null,q,ot,C,null),C.onAfterShadow(i,C,P,N,q,ot,null)}}let J=C.children;for(let q=0,K=J.length;q<K;q++)y(J[q],P,N,E,S)}function k(C){C.target.removeEventListener("dispose",k);for(let N in l){let E=l[N],S=C.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var p_={[Lc]:Dc,[Uc]:kc,[Nc]:Fc,[As]:Oc,[Dc]:Lc,[kc]:Uc,[Fc]:Nc,[Oc]:As};function m_(i,t){function e(){let U=!1,gt=new Se,j=null,rt=new Se(0,0,0,0);return{setMask:function(W){j!==W&&!U&&(i.colorMask(W,W,W,W),j=W)},setLocked:function(W){U=W},setClear:function(W,lt,wt,re,we){we===!0&&(W*=re,lt*=re,wt*=re),gt.set(W,lt,wt,re),rt.equals(gt)===!1&&(i.clearColor(W,lt,wt,re),rt.copy(gt))},reset:function(){U=!1,j=null,rt.set(-1,0,0,0)}}}function n(){let U=!1,gt=!1,j=null,rt=null,W=null;return{setReversed:function(lt){if(gt!==lt){let wt=t.get("EXT_clip_control");gt?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT);let re=W;W=null,this.setClear(re)}gt=lt},getReversed:function(){return gt},setTest:function(lt){lt?xt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(lt){j!==lt&&!U&&(i.depthMask(lt),j=lt)},setFunc:function(lt){if(gt&&(lt=p_[lt]),rt!==lt){switch(lt){case Lc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Nc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case kc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=lt}},setLocked:function(lt){U=lt},setClear:function(lt){W!==lt&&(gt&&(lt=1-lt),i.clearDepth(lt),W=lt)},reset:function(){U=!1,j=null,rt=null,W=null,gt=!1}}}function s(){let U=!1,gt=null,j=null,rt=null,W=null,lt=null,wt=null,re=null,we=null;return{setTest:function(Dt){U||(Dt?xt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Dt){gt!==Dt&&!U&&(i.stencilMask(Dt),gt=Dt)},setFunc:function(Dt,Ee,Ve){(j!==Dt||rt!==Ee||W!==Ve)&&(i.stencilFunc(Dt,Ee,Ve),j=Dt,rt=Ee,W=Ve)},setOp:function(Dt,Ee,Ve){(lt!==Dt||wt!==Ee||re!==Ve)&&(i.stencilOp(Dt,Ee,Ve),lt=Dt,wt=Ee,re=Ve)},setLocked:function(Dt){U=Dt},setClear:function(Dt){we!==Dt&&(i.clearStencil(Dt),we=Dt)},reset:function(){U=!1,gt=null,j=null,rt=null,W=null,lt=null,wt=null,re=null,we=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,b=null,y=null,k=null,C=null,P=new Ft(0,0,0),N=0,E=!1,S=null,O=null,J=null,q=null,K=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,ft=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(Q)[1]),it=ft>=1):Q.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),it=ft>=2);let vt=null,yt={},Rt=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),se=new Se().fromArray(Rt),et=new Se().fromArray(Xt);function ht(U,gt,j,rt){let W=new Uint8Array(4),lt=i.createTexture();i.bindTexture(U,lt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let wt=0;wt<j;wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,W):i.texImage2D(gt+wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,W);return lt}let St={};St[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(i.DEPTH_TEST),a.setFunc(As),Gt(!1),Zt(qh),xt(i.CULL_FACE),z(gi);function xt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ut(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function kt(U,gt){return d[U]!==gt?(i.bindFramebuffer(U,gt),d[U]=gt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=gt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function zt(U,gt){let j=f,rt=!1;if(U){j=u.get(gt),j===void 0&&(j=[],u.set(gt,j));let W=U.textures;if(j.length!==W.length||j[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,wt=W.length;lt<wt;lt++)j[lt]=i.COLOR_ATTACHMENT0+lt;j.length=W.length,rt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,rt=!0);rt&&i.drawBuffers(j)}function ue(U){return p!==U?(i.useProgram(U),p=U,!0):!1}let Yt={[Fi]:i.FUNC_ADD,[Pf]:i.FUNC_SUBTRACT,[If]:i.FUNC_REVERSE_SUBTRACT};Yt[Lf]=i.MIN,Yt[Df]=i.MAX;let jt={[Uf]:i.ZERO,[Nf]:i.ONE,[Of]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[Vf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[kf]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[Hf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Gf]:i.CONSTANT_COLOR,[Wf]:i.ONE_MINUS_CONSTANT_COLOR,[Xf]:i.CONSTANT_ALPHA,[qf]:i.ONE_MINUS_CONSTANT_ALPHA};function z(U,gt,j,rt,W,lt,wt,re,we,Dt){if(U===gi){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(xt(i.BLEND),x=!0),U!==Cf){if(U!==g||Dt!==E){if((m!==Fi||y!==Fi)&&(i.blendEquation(i.FUNC_ADD),m=Fi,y=Fi),Dt)switch(U){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case La:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,b=null,k=null,C=null,P.set(0,0,0),N=0,g=U,E=Dt}return}W=W||gt,lt=lt||j,wt=wt||rt,(gt!==m||W!==y)&&(i.blendEquationSeparate(Yt[gt],Yt[W]),m=gt,y=W),(j!==M||rt!==b||lt!==k||wt!==C)&&(i.blendFuncSeparate(jt[j],jt[rt],jt[lt],jt[wt]),M=j,b=rt,k=lt,C=wt),(re.equals(P)===!1||we!==N)&&(i.blendColor(re.r,re.g,re.b,we),P.copy(re),N=we),g=U,E=!1}function He(U,gt){U.side===Xe?Ut(i.CULL_FACE):xt(i.CULL_FACE);let j=U.side===Qe;gt&&(j=!j),Gt(j),U.blending===bs&&U.transparent===!1?z(gi):z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let rt=U.stencilWrite;o.setTest(rt),rt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),A(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(U){S!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),S=U)}function Zt(U){U!==Af?(xt(i.CULL_FACE),U!==O&&(U===qh?i.cullFace(i.BACK):U===Rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),O=U}function T(U){U!==J&&(it&&i.lineWidth(U),J=U)}function A(U,gt,j){U?(xt(i.POLYGON_OFFSET_FILL),(q!==gt||K!==j)&&(i.polygonOffset(gt,j),q=gt,K=j)):Ut(i.POLYGON_OFFSET_FILL)}function L(U){U?xt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function v(U){U===void 0&&(U=i.TEXTURE0+ot-1),vt!==U&&(i.activeTexture(U),vt=U)}function _(U,gt,j){j===void 0&&(vt===null?j=i.TEXTURE0+ot-1:j=vt);let rt=yt[j];rt===void 0&&(rt={type:void 0,texture:void 0},yt[j]=rt),(rt.type!==U||rt.texture!==gt)&&(vt!==j&&(i.activeTexture(j),vt=j),i.bindTexture(U,gt||St[U]),rt.type=U,rt.texture=gt)}function R(){let U=yt[vt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function B(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function F(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function X(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(U){se.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),se.copy(U))}function dt(U){et.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),et.copy(U))}function Pt(U,gt){let j=l.get(gt);j===void 0&&(j=new WeakMap,l.set(gt,j));let rt=j.get(U);rt===void 0&&(rt=i.getUniformBlockIndex(gt,U.name),j.set(U,rt))}function Ot(U,gt){let rt=l.get(gt).get(U);c.get(gt)!==rt&&(i.uniformBlockBinding(gt,rt,U.__bindingPointIndex),c.set(gt,rt))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},vt=null,yt={},d={},u=new WeakMap,f=[],p=null,x=!1,g=null,m=null,M=null,b=null,y=null,k=null,C=null,P=new Ft(0,0,0),N=0,E=!1,S=null,O=null,J=null,q=null,K=null,se.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ut,bindFramebuffer:kt,drawBuffers:zt,useProgram:ue,setBlending:z,setMaterial:He,setFlipSided:Gt,setCullFace:Zt,setLineWidth:T,setPolygonOffset:A,setScissorTest:L,activeTexture:v,bindTexture:_,unbindTexture:R,compressedTexImage2D:B,compressedTexImage3D:F,texImage2D:st,texImage3D:ut,updateUBOMapping:Pt,uniformBlockBinding:Ot,texStorage2D:nt,texStorage3D:Y,texSubImage2D:D,texSubImage3D:X,compressedTexSubImage2D:G,compressedTexSubImage3D:tt,scissor:at,viewport:dt,reset:Lt}}function Wu(i,t,e,n){let s=g_(n);switch(e){case ud:return i*t;case fd:return i*t;case pd:return i*t*2;case ch:return i*t/s.components*s.byteLength;case lh:return i*t/s.components*s.byteLength;case md:return i*t*2/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case dd:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case uh:return i*t*4/s.components*s.byteLength;case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wc:case qc:return Math.max(i,16)*Math.max(t,8)/4;case Gc:case Xc:return Math.max(i,8)*Math.max(t,8)/2;case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ia:case hl:case ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gd:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function g_(i){switch(i){case $n:case cd:return{byteLength:1,components:1};case gr:case ld:case Ir:return{byteLength:2,components:1};case ah:case oh:return{byteLength:2,components:4};case Gi:case rh:case Dn:return{byteLength:4,components:1};case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function __(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(v,_){return f?new OffscreenCanvas(v,_):Na("canvas")}function x(v,_,R){let B=1,F=L(v);if((F.width>R||F.height>R)&&(B=R/Math.max(F.width,F.height)),B<1)if(typeof HTMLImageElement!="undefined"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&v instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&v instanceof ImageBitmap||typeof VideoFrame!="undefined"&&v instanceof VideoFrame){let D=Math.floor(B*F.width),X=Math.floor(B*F.height);d===void 0&&(d=p(D,X));let G=_?p(D,X):d;return G.width=D,G.height=X,G.getContext("2d").drawImage(v,0,0,D,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+D+"x"+X+")."),G}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),v;return v}function g(v){return v.generateMipmaps}function m(v){i.generateMipmap(v)}function M(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(v,_,R,B,F=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let D=_;if(_===i.RED&&(R===i.FLOAT&&(D=i.R32F),R===i.HALF_FLOAT&&(D=i.R16F),R===i.UNSIGNED_BYTE&&(D=i.R8)),_===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(D=i.R8UI),R===i.UNSIGNED_SHORT&&(D=i.R16UI),R===i.UNSIGNED_INT&&(D=i.R32UI),R===i.BYTE&&(D=i.R8I),R===i.SHORT&&(D=i.R16I),R===i.INT&&(D=i.R32I)),_===i.RG&&(R===i.FLOAT&&(D=i.RG32F),R===i.HALF_FLOAT&&(D=i.RG16F),R===i.UNSIGNED_BYTE&&(D=i.RG8)),_===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(D=i.RG8UI),R===i.UNSIGNED_SHORT&&(D=i.RG16UI),R===i.UNSIGNED_INT&&(D=i.RG32UI),R===i.BYTE&&(D=i.RG8I),R===i.SHORT&&(D=i.RG16I),R===i.INT&&(D=i.RG32I)),_===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(D=i.RGB8UI),R===i.UNSIGNED_SHORT&&(D=i.RGB16UI),R===i.UNSIGNED_INT&&(D=i.RGB32UI),R===i.BYTE&&(D=i.RGB8I),R===i.SHORT&&(D=i.RGB16I),R===i.INT&&(D=i.RGB32I)),_===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),R===i.UNSIGNED_INT&&(D=i.RGBA32UI),R===i.BYTE&&(D=i.RGBA8I),R===i.SHORT&&(D=i.RGBA16I),R===i.INT&&(D=i.RGBA32I)),_===i.RGB&&R===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),_===i.RGBA){let X=F?xo:Kt.getTransfer(B);R===i.FLOAT&&(D=i.RGBA32F),R===i.HALF_FLOAT&&(D=i.RGBA16F),R===i.UNSIGNED_BYTE&&(D=X===ce?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function y(v,_){let R;return v?_===null||_===Gi||_===Ps?R=i.DEPTH24_STENCIL8:_===Dn?R=i.DEPTH32F_STENCIL8:_===gr&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Gi||_===Ps?R=i.DEPTH_COMPONENT24:_===Dn?R=i.DEPTH_COMPONENT32F:_===gr&&(R=i.DEPTH_COMPONENT16),R}function k(v,_){return g(v)===!0||v.isFramebufferTexture&&v.minFilter!==on&&v.minFilter!==Ln?Math.log2(Math.max(_.width,_.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?_.mipmaps.length:1}function C(v){let _=v.target;_.removeEventListener("dispose",C),N(_),_.isVideoTexture&&h.delete(_)}function P(v){let _=v.target;_.removeEventListener("dispose",P),S(_)}function N(v){let _=n.get(v);if(_.__webglInit===void 0)return;let R=v.source,B=u.get(R);if(B){let F=B[_.__cacheKey];F.usedTimes--,F.usedTimes===0&&E(v),Object.keys(B).length===0&&u.delete(R)}n.remove(v)}function E(v){let _=n.get(v);i.deleteTexture(_.__webglTexture);let R=v.source,B=u.get(R);delete B[_.__cacheKey],a.memory.textures--}function S(v){let _=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(_.__webglFramebuffer[B]))for(let F=0;F<_.__webglFramebuffer[B].length;F++)i.deleteFramebuffer(_.__webglFramebuffer[B][F]);else i.deleteFramebuffer(_.__webglFramebuffer[B]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[B])}else{if(Array.isArray(_.__webglFramebuffer))for(let B=0;B<_.__webglFramebuffer.length;B++)i.deleteFramebuffer(_.__webglFramebuffer[B]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let B=0;B<_.__webglColorRenderbuffer.length;B++)_.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[B]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let R=v.textures;for(let B=0,F=R.length;B<F;B++){let D=n.get(R[B]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(R[B])}n.remove(v)}let O=0;function J(){O=0}function q(){let v=O;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),O+=1,v}function K(v){let _=[];return _.push(v.wrapS),_.push(v.wrapT),_.push(v.wrapR||0),_.push(v.magFilter),_.push(v.minFilter),_.push(v.anisotropy),_.push(v.internalFormat),_.push(v.format),_.push(v.type),_.push(v.generateMipmaps),_.push(v.premultiplyAlpha),_.push(v.flipY),_.push(v.unpackAlignment),_.push(v.colorSpace),_.join()}function ot(v,_){let R=n.get(v);if(v.isVideoTexture&&T(v),v.isRenderTargetTexture===!1&&v.version>0&&R.__version!==v.version){let B=v.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(R,v,_);return}}e.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+_)}function it(v,_){let R=n.get(v);if(v.version>0&&R.__version!==v.version){et(R,v,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+_)}function ft(v,_){let R=n.get(v);if(v.version>0&&R.__version!==v.version){et(R,v,_);return}e.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+_)}function Q(v,_){let R=n.get(v);if(v.version>0&&R.__version!==v.version){ht(R,v,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+_)}let vt={[Hc]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},yt={[on]:i.NEAREST,[ep]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[$o]:i.LINEAR_MIPMAP_NEAREST,[Hi]:i.LINEAR_MIPMAP_LINEAR},Rt={[rp]:i.NEVER,[up]:i.ALWAYS,[ap]:i.LESS,[_d]:i.LEQUAL,[op]:i.EQUAL,[hp]:i.GEQUAL,[cp]:i.GREATER,[lp]:i.NOTEQUAL};function Xt(v,_){if(_.type===Dn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ln||_.magFilter===$o||_.magFilter===Yr||_.magFilter===Hi||_.minFilter===Ln||_.minFilter===$o||_.minFilter===Yr||_.minFilter===Hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,vt[_.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,vt[_.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,vt[_.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,yt[_.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,yt[_.minFilter]),_.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Rt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===on||_.minFilter!==Yr&&_.minFilter!==Hi||_.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let R=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function se(v,_){let R=!1;v.__webglInit===void 0&&(v.__webglInit=!0,_.addEventListener("dispose",C));let B=_.source,F=u.get(B);F===void 0&&(F={},u.set(B,F));let D=K(_);if(D!==v.__cacheKey){F[D]===void 0&&(F[D]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,R=!0),F[D].usedTimes++;let X=F[v.__cacheKey];X!==void 0&&(F[v.__cacheKey].usedTimes--,X.usedTimes===0&&E(_)),v.__cacheKey=D,v.__webglTexture=F[D].texture}return R}function et(v,_,R){let B=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(B=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(B=i.TEXTURE_3D);let F=se(v,_),D=_.source;e.bindTexture(B,v.__webglTexture,i.TEXTURE0+R);let X=n.get(D);if(D.version!==X.__version||F===!0){e.activeTexture(i.TEXTURE0+R);let G=Kt.getPrimaries(Kt.workingColorSpace),tt=_.colorSpace===mi?null:Kt.getPrimaries(_.colorSpace),nt=_.colorSpace===mi||G===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let Y=x(_.image,!1,s.maxTextureSize);Y=A(_,Y);let st=r.convert(_.format,_.colorSpace),ut=r.convert(_.type),at=b(_.internalFormat,st,ut,_.colorSpace,_.isVideoTexture);Xt(B,_);let dt,Pt=_.mipmaps,Ot=_.isVideoTexture!==!0,Lt=X.__version===void 0||F===!0,U=D.dataReady,gt=k(_,Y);if(_.isDepthTexture)at=y(_.format===Is,_.type),Lt&&(Ot?e.texStorage2D(i.TEXTURE_2D,1,at,Y.width,Y.height):e.texImage2D(i.TEXTURE_2D,0,at,Y.width,Y.height,0,st,ut,null));else if(_.isDataTexture)if(Pt.length>0){Ot&&Lt&&e.texStorage2D(i.TEXTURE_2D,gt,at,Pt[0].width,Pt[0].height);for(let j=0,rt=Pt.length;j<rt;j++)dt=Pt[j],Ot?U&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,dt.width,dt.height,st,ut,dt.data):e.texImage2D(i.TEXTURE_2D,j,at,dt.width,dt.height,0,st,ut,dt.data);_.generateMipmaps=!1}else Ot?(Lt&&e.texStorage2D(i.TEXTURE_2D,gt,at,Y.width,Y.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Y.width,Y.height,st,ut,Y.data)):e.texImage2D(i.TEXTURE_2D,0,at,Y.width,Y.height,0,st,ut,Y.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ot&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,at,Pt[0].width,Pt[0].height,Y.depth);for(let j=0,rt=Pt.length;j<rt;j++)if(dt=Pt[j],_.format!==Sn)if(st!==null)if(Ot){if(U)if(_.layerUpdates.size>0){let W=Wu(dt.width,dt.height,_.format,_.type);for(let lt of _.layerUpdates){let wt=dt.data.subarray(lt*W/dt.data.BYTES_PER_ELEMENT,(lt+1)*W/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,lt,dt.width,dt.height,1,st,wt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,dt.width,dt.height,Y.depth,st,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,at,dt.width,dt.height,Y.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,dt.width,dt.height,Y.depth,st,ut,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,at,dt.width,dt.height,Y.depth,0,st,ut,dt.data)}else{Ot&&Lt&&e.texStorage2D(i.TEXTURE_2D,gt,at,Pt[0].width,Pt[0].height);for(let j=0,rt=Pt.length;j<rt;j++)dt=Pt[j],_.format!==Sn?st!==null?Ot?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,dt.width,dt.height,st,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,at,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?U&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,dt.width,dt.height,st,ut,dt.data):e.texImage2D(i.TEXTURE_2D,j,at,dt.width,dt.height,0,st,ut,dt.data)}else if(_.isDataArrayTexture)if(Ot){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,at,Y.width,Y.height,Y.depth),U)if(_.layerUpdates.size>0){let j=Wu(Y.width,Y.height,_.format,_.type);for(let rt of _.layerUpdates){let W=Y.data.subarray(rt*j/Y.data.BYTES_PER_ELEMENT,(rt+1)*j/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,Y.width,Y.height,1,st,ut,W)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,st,ut,Y.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,at,Y.width,Y.height,Y.depth,0,st,ut,Y.data);else if(_.isData3DTexture)Ot?(Lt&&e.texStorage3D(i.TEXTURE_3D,gt,at,Y.width,Y.height,Y.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,st,ut,Y.data)):e.texImage3D(i.TEXTURE_3D,0,at,Y.width,Y.height,Y.depth,0,st,ut,Y.data);else if(_.isFramebufferTexture){if(Lt)if(Ot)e.texStorage2D(i.TEXTURE_2D,gt,at,Y.width,Y.height);else{let j=Y.width,rt=Y.height;for(let W=0;W<gt;W++)e.texImage2D(i.TEXTURE_2D,W,at,j,rt,0,st,ut,null),j>>=1,rt>>=1}}else if(Pt.length>0){if(Ot&&Lt){let j=L(Pt[0]);e.texStorage2D(i.TEXTURE_2D,gt,at,j.width,j.height)}for(let j=0,rt=Pt.length;j<rt;j++)dt=Pt[j],Ot?U&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,st,ut,dt):e.texImage2D(i.TEXTURE_2D,j,at,st,ut,dt);_.generateMipmaps=!1}else if(Ot){if(Lt){let j=L(Y);e.texStorage2D(i.TEXTURE_2D,gt,at,j.width,j.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,ut,Y)}else e.texImage2D(i.TEXTURE_2D,0,at,st,ut,Y);g(_)&&m(B),X.__version=D.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function ht(v,_,R){if(_.image.length!==6)return;let B=se(v,_),F=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+R);let D=n.get(F);if(F.version!==D.__version||B===!0){e.activeTexture(i.TEXTURE0+R);let X=Kt.getPrimaries(Kt.workingColorSpace),G=_.colorSpace===mi?null:Kt.getPrimaries(_.colorSpace),tt=_.colorSpace===mi||X===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let nt=_.isCompressedTexture||_.image[0].isCompressedTexture,Y=_.image[0]&&_.image[0].isDataTexture,st=[];for(let rt=0;rt<6;rt++)!nt&&!Y?st[rt]=x(_.image[rt],!0,s.maxCubemapSize):st[rt]=Y?_.image[rt].image:_.image[rt],st[rt]=A(_,st[rt]);let ut=st[0],at=r.convert(_.format,_.colorSpace),dt=r.convert(_.type),Pt=b(_.internalFormat,at,dt,_.colorSpace),Ot=_.isVideoTexture!==!0,Lt=D.__version===void 0||B===!0,U=F.dataReady,gt=k(_,ut);Xt(i.TEXTURE_CUBE_MAP,_);let j;if(nt){Ot&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Pt,ut.width,ut.height);for(let rt=0;rt<6;rt++){j=st[rt].mipmaps;for(let W=0;W<j.length;W++){let lt=j[W];_.format!==Sn?at!==null?Ot?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W,0,0,lt.width,lt.height,at,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W,Pt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W,0,0,lt.width,lt.height,at,dt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W,Pt,lt.width,lt.height,0,at,dt,lt.data)}}}else{if(j=_.mipmaps,Ot&&Lt){j.length>0&&gt++;let rt=L(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Pt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Y){Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,st[rt].width,st[rt].height,at,dt,st[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Pt,st[rt].width,st[rt].height,0,at,dt,st[rt].data);for(let W=0;W<j.length;W++){let wt=j[W].image[rt].image;Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W+1,0,0,wt.width,wt.height,at,dt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W+1,Pt,wt.width,wt.height,0,at,dt,wt.data)}}else{Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,at,dt,st[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Pt,at,dt,st[rt]);for(let W=0;W<j.length;W++){let lt=j[W];Ot?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W+1,0,0,at,dt,lt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,W+1,Pt,at,dt,lt.image[rt])}}}g(_)&&m(i.TEXTURE_CUBE_MAP),D.__version=F.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function St(v,_,R,B,F,D){let X=r.convert(R.format,R.colorSpace),G=r.convert(R.type),tt=b(R.internalFormat,X,G,R.colorSpace),nt=n.get(_),Y=n.get(R);if(Y.__renderTarget=_,!nt.__hasExternalTextures){let st=Math.max(1,_.width>>D),ut=Math.max(1,_.height>>D);F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?e.texImage3D(F,D,tt,st,ut,_.depth,0,X,G,null):e.texImage2D(F,D,tt,st,ut,0,X,G,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,B,F,Y.__webglTexture,0,Gt(_)):(F===i.TEXTURE_2D||F>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,B,F,Y.__webglTexture,D),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(v,_,R){if(i.bindRenderbuffer(i.RENDERBUFFER,v),_.depthBuffer){let B=_.depthTexture,F=B&&B.isDepthTexture?B.type:null,D=y(_.stencilBuffer,F),X=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=Gt(_);Zt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,D,_.width,_.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,D,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,D,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,v)}else{let B=_.textures;for(let F=0;F<B.length;F++){let D=B[F],X=r.convert(D.format,D.colorSpace),G=r.convert(D.type),tt=b(D.internalFormat,X,G,D.colorSpace),nt=Gt(_);R&&Zt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,tt,_.width,_.height):Zt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt,tt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,tt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(v,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let B=n.get(_.depthTexture);B.__renderTarget=_,(!B.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),ot(_.depthTexture,0);let F=B.__webglTexture,D=Gt(_);if(_.depthTexture.format===Ss)Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,F,0);else if(_.depthTexture.format===Is)Zt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,F,0);else throw new Error("Unknown depthTexture format")}function kt(v){let _=n.get(v),R=v.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==v.depthTexture){let B=v.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),B){let F=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,B.removeEventListener("dispose",F)};B.addEventListener("dispose",F),_.__depthDisposeCallback=F}_.__boundDepthTexture=B}if(v.depthTexture&&!_.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");Ut(_.__webglFramebuffer,v)}else if(R){_.__webglDepthbuffer=[];for(let B=0;B<6;B++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[B]),_.__webglDepthbuffer[B]===void 0)_.__webglDepthbuffer[B]=i.createRenderbuffer(),xt(_.__webglDepthbuffer[B],v,!1);else{let F=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=_.__webglDepthbuffer[B];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,D)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),xt(_.__webglDepthbuffer,v,!1);else{let B=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,F)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(v,_,R){let B=n.get(v);_!==void 0&&St(B.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&kt(v)}function ue(v){let _=v.texture,R=n.get(v),B=n.get(_);v.addEventListener("dispose",P);let F=v.textures,D=v.isWebGLCubeRenderTarget===!0,X=F.length>1;if(X||(B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture()),B.__version=_.version,a.memory.textures++),D){R.__webglFramebuffer=[];for(let G=0;G<6;G++)if(_.mipmaps&&_.mipmaps.length>0){R.__webglFramebuffer[G]=[];for(let tt=0;tt<_.mipmaps.length;tt++)R.__webglFramebuffer[G][tt]=i.createFramebuffer()}else R.__webglFramebuffer[G]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){R.__webglFramebuffer=[];for(let G=0;G<_.mipmaps.length;G++)R.__webglFramebuffer[G]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(X)for(let G=0,tt=F.length;G<tt;G++){let nt=n.get(F[G]);nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&Zt(v)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let G=0;G<F.length;G++){let tt=F[G];R.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[G]);let nt=r.convert(tt.format,tt.colorSpace),Y=r.convert(tt.type),st=b(tt.internalFormat,nt,Y,tt.colorSpace,v.isXRRenderTarget===!0),ut=Gt(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,st,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,R.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(R.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture),Xt(i.TEXTURE_CUBE_MAP,_);for(let G=0;G<6;G++)if(_.mipmaps&&_.mipmaps.length>0)for(let tt=0;tt<_.mipmaps.length;tt++)St(R.__webglFramebuffer[G][tt],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,tt);else St(R.__webglFramebuffer[G],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);g(_)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(X){for(let G=0,tt=F.length;G<tt;G++){let nt=F[G],Y=n.get(nt);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture),Xt(i.TEXTURE_2D,nt),St(R.__webglFramebuffer,v,nt,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,0),g(nt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let G=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(G=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,B.__webglTexture),Xt(G,_),_.mipmaps&&_.mipmaps.length>0)for(let tt=0;tt<_.mipmaps.length;tt++)St(R.__webglFramebuffer[tt],v,_,i.COLOR_ATTACHMENT0,G,tt);else St(R.__webglFramebuffer,v,_,i.COLOR_ATTACHMENT0,G,0);g(_)&&m(G),e.unbindTexture()}v.depthBuffer&&kt(v)}function Yt(v){let _=v.textures;for(let R=0,B=_.length;R<B;R++){let F=_[R];if(g(F)){let D=M(v),X=n.get(F).__webglTexture;e.bindTexture(D,X),m(D),e.unbindTexture()}}}let jt=[],z=[];function He(v){if(v.samples>0){if(Zt(v)===!1){let _=v.textures,R=v.width,B=v.height,F=i.COLOR_BUFFER_BIT,D=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(v),G=_.length>1;if(G)for(let tt=0;tt<_.length;tt++)e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let tt=0;tt<_.length;tt++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(F|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(F|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);let nt=n.get(_[tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,nt,0)}i.blitFramebuffer(0,0,R,B,0,0,R,B,F,i.NEAREST),c===!0&&(jt.length=0,z.length=0,jt.push(i.COLOR_ATTACHMENT0+tt),v.depthBuffer&&v.resolveDepthBuffer===!1&&(jt.push(D),z.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let tt=0;tt<_.length;tt++){e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,X.__webglColorRenderbuffer[tt]);let nt=n.get(_[tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.TEXTURE_2D,nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&c){let _=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Gt(v){return Math.min(s.maxSamples,v.samples)}function Zt(v){let _=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function T(v){let _=a.render.frame;h.get(v)!==_&&(h.set(v,_),v.update())}function A(v,_){let R=v.colorSpace,B=v.format,F=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||R!==ks&&R!==mi&&(Kt.getTransfer(R)===ce?(B!==Sn||F!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),_}function L(v){return typeof HTMLImageElement!="undefined"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame!="undefined"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=J,this.setTexture2D=ot,this.setTexture2DArray=it,this.setTexture3D=ft,this.setTextureCube=Q,this.rebindTextures=zt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Zt}function x_(i,t){function e(n,s=mi){let r,a=Kt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cd)return i.BYTE;if(n===ld)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===rh)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Ir)return i.HALF_FLOAT;if(n===ud)return i.ALPHA;if(n===dd)return i.RGB;if(n===Sn)return i.RGBA;if(n===fd)return i.LUMINANCE;if(n===pd)return i.LUMINANCE_ALPHA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===lh)return i.RED_INTEGER;if(n===md)return i.RG;if(n===hh)return i.RG_INTEGER;if(n===uh)return i.RGBA_INTEGER;if(n===Aa||n===Ra||n===Ca||n===Pa)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gc||n===Wc||n===Xc||n===qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yc||n===Zc||n===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yc||n===Zc)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$c)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jc||n===jc||n===Kc||n===Qc||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===cl||n===ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qc)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===hl||n===ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gd||n===dl||n===fl||n===pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pl=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},v_={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`,Il=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new tn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new On({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,x=new Il,g=e.getContextAttributes(),m=null,M=null,b=[],y=[],k=new mt,C=null,P=new Je;P.viewport=new Se;let N=new Je;N.viewport=new Se;let E=[P,N],S=new Pl,O=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ht=b[et];return ht===void 0&&(ht=new fr,b[et]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(et){let ht=b[et];return ht===void 0&&(ht=new fr,b[et]=ht),ht.getGripSpace()},this.getHand=function(et){let ht=b[et];return ht===void 0&&(ht=new fr,b[et]=ht),ht.getHandSpace()};function q(et){let ht=y.indexOf(et.inputSource);if(ht===-1)return;let St=b[ht];St!==void 0&&(St.update(et.inputSource,et.frame,l||a),St.dispatchEvent({type:et.type,data:et.inputSource}))}function K(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ot);for(let et=0;et<b.length;et++){let ht=y[et];ht!==null&&(y[et]=null,b[et].disconnect(ht))}O=null,J=null,x.reset(),t.setRenderTarget(m),f=null,u=null,d=null,s=null,M=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(k.width,k.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ot),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(k),s.renderState.layers===void 0){let ht={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new jn(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ht=null,St=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=g.stencil?Is:Ss,St=g.stencil?Ps:Gi);let Ut={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new jn(u.textureWidth,u.textureHeight,{format:Sn,type:$n,depthTexture:new Xa(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ot(et){for(let ht=0;ht<et.removed.length;ht++){let St=et.removed[ht],xt=y.indexOf(St);xt>=0&&(y[xt]=null,b[xt].disconnect(St))}for(let ht=0;ht<et.added.length;ht++){let St=et.added[ht],xt=y.indexOf(St);if(xt===-1){for(let kt=0;kt<b.length;kt++)if(kt>=y.length){y.push(St),xt=kt;break}else if(y[kt]===null){y[kt]=St,xt=kt;break}if(xt===-1)break}let Ut=b[xt];Ut&&Ut.connect(St)}}let it=new I,ft=new I;function Q(et,ht,St){it.setFromMatrixPosition(ht.matrixWorld),ft.setFromMatrixPosition(St.matrixWorld);let xt=it.distanceTo(ft),Ut=ht.projectionMatrix.elements,kt=St.projectionMatrix.elements,zt=Ut[14]/(Ut[10]-1),ue=Ut[14]/(Ut[10]+1),Yt=(Ut[9]+1)/Ut[5],jt=(Ut[9]-1)/Ut[5],z=(Ut[8]-1)/Ut[0],He=(kt[8]+1)/kt[0],Gt=zt*z,Zt=zt*He,T=xt/(-z+He),A=T*-z;if(ht.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(A),et.translateZ(T),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ut[10]===-1)et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let L=zt+T,v=ue+T,_=Gt-A,R=Zt+(xt-A),B=Yt*ue/v*L,F=jt*ue/v*L;et.projectionMatrix.makePerspective(_,R,B,F,L,v),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function vt(et,ht){ht===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ht.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let ht=et.near,St=et.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(St=x.depthFar)),S.near=N.near=P.near=ht,S.far=N.far=P.far=St,(O!==S.near||J!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),O=S.near,J=S.far),P.layers.mask=et.layers.mask|2,N.layers.mask=et.layers.mask|4,S.layers.mask=P.layers.mask|N.layers.mask;let xt=et.parent,Ut=S.cameras;vt(S,xt);for(let kt=0;kt<Ut.length;kt++)vt(Ut[kt],xt);Ut.length===2?Q(S,P,N):S.projectionMatrix.copy(P.projectionMatrix),yt(et,S,xt)};function yt(et,ht,St){St===null?et.matrix.copy(ht.matrixWorld):(et.matrix.copy(St.matrixWorld),et.matrix.invert(),et.matrix.multiply(ht.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=_r*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(et){c=et,u!==null&&(u.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Rt=null;function Xt(et,ht){if(h=ht.getViewerPose(l||a),p=ht,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let xt=!1;St.length!==S.cameras.length&&(S.cameras.length=0,xt=!0);for(let kt=0;kt<St.length;kt++){let zt=St[kt],ue=null;if(f!==null)ue=f.getViewport(zt);else{let jt=d.getViewSubImage(u,zt);ue=jt.viewport,kt===0&&(t.setRenderTargetTextures(M,jt.colorTexture,u.ignoreDepthValues?void 0:jt.depthStencilTexture),t.setRenderTarget(M))}let Yt=E[kt];Yt===void 0&&(Yt=new Je,Yt.layers.enable(kt),Yt.viewport=new Se,E[kt]=Yt),Yt.matrix.fromArray(zt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(zt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),kt===0&&(S.matrix.copy(Yt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),xt===!0&&S.cameras.push(Yt)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){let kt=d.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let St=0;St<b.length;St++){let xt=y[St],Ut=b[St];xt!==null&&Ut!==void 0&&Ut.update(xt,ht,l||a)}Rt&&Rt(et,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),p=null}let se=new bd;se.setAnimationLoop(Xt),this.setAnimationLoop=function(et){Rt=et},this.dispose=function(){}}},Oi=new En,b_=new de;function S_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Md(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,b,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,M,b):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),b=M.envMap,y=M.envMapRotation;b&&(g.envMap.value=b,Oi.copy(y),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(b_.makeRotationFromEuler(Oi)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w_(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function l(M,b){let y=s[M.id];y===void 0&&(p(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",g));let k=b.program;n.updateUBOMapping(M,k);let C=t.render.frame;r[M.id]!==C&&(u(M),r[M.id]=C)}function h(M){let b=d();M.__bindingPointIndex=b;let y=i.createBuffer(),k=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,k,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let b=s[M.id],y=M.uniforms,k=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,P=y.length;C<P;C++){let N=Array.isArray(y[C])?y[C]:[y[C]];for(let E=0,S=N.length;E<S;E++){let O=N[E];if(f(O,C,E,k)===!0){let J=O.__offset,q=Array.isArray(O.value)?O.value:[O.value],K=0;for(let ot=0;ot<q.length;ot++){let it=q[ot],ft=x(it);typeof it=="number"||typeof it=="boolean"?(O.__data[0]=it,i.bufferSubData(i.UNIFORM_BUFFER,J+K,O.__data)):it.isMatrix3?(O.__data[0]=it.elements[0],O.__data[1]=it.elements[1],O.__data[2]=it.elements[2],O.__data[3]=0,O.__data[4]=it.elements[3],O.__data[5]=it.elements[4],O.__data[6]=it.elements[5],O.__data[7]=0,O.__data[8]=it.elements[6],O.__data[9]=it.elements[7],O.__data[10]=it.elements[8],O.__data[11]=0):(it.toArray(O.__data,K),K+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,y,k){let C=M.value,P=b+"_"+y;if(k[P]===void 0)return typeof C=="number"||typeof C=="boolean"?k[P]=C:k[P]=C.clone(),!0;{let N=k[P];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return k[P]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function p(M){let b=M.uniforms,y=0,k=16;for(let P=0,N=b.length;P<N;P++){let E=Array.isArray(b[P])?b[P]:[b[P]];for(let S=0,O=E.length;S<O;S++){let J=E[S],q=Array.isArray(J.value)?J.value:[J.value];for(let K=0,ot=q.length;K<ot;K++){let it=q[K],ft=x(it),Q=y%k,vt=Q%ft.boundary,yt=Q+vt;y+=vt,yt!==0&&k-yt<ft.storage&&(y+=k-yt),J.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=y,y+=ft.storage}}}let C=y%k;return C>0&&(y+=k-C),M.__size=y,M.__cache={},this}function x(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function g(M){let b=M.target;b.removeEventListener("dispose",g);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var qa=class{constructor(t={}){let{canvas:e=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=_i,this.toneMappingExposure=1;let y=this,k=!1,C=0,P=0,N=null,E=-1,S=null,O=new Se,J=new Se,q=null,K=new Ft(0),ot=0,it=e.width,ft=e.height,Q=1,vt=null,yt=null,Rt=new Se(0,0,it,ft),Xt=new Se(0,0,it,ft),se=!1,et=new xr,ht=!1,St=!1,xt=new de,Ut=new de,kt=new I,zt=new Se,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function jt(){return N===null?Q:1}let z=n;function He(w,H){return e.getContext(w,H)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${eh}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",W,!1),e.addEventListener("webglcontextcreationerror",lt,!1),z===null){let H="webgl2";if(z=He(H,w),z===null)throw He(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Gt,Zt,T,A,L,v,_,R,B,F,D,X,G,tt,nt,Y,st,ut,at,dt,Pt,Ot,Lt,U;function gt(){Gt=new z1(z),Gt.init(),Ot=new x_(z,Gt),Zt=new U1(z,Gt,t,Ot),T=new m_(z,Gt),Zt.reverseDepthBuffer&&u&&T.buffers.depth.setReversed(!0),A=new G1(z),L=new n_,v=new __(z,Gt,T,L,Zt,Ot,A),_=new O1(y),R=new B1(y),B=new Jp(z),Lt=new L1(z,B),F=new H1(z,B,A,Lt),D=new X1(z,F,B,A),at=new W1(z,Zt,v),Y=new N1(L),X=new e_(y,_,R,Gt,Zt,Lt,Y),G=new S_(y,L),tt=new s_,nt=new h_(Gt),ut=new I1(y,_,R,T,D,f,c),st=new f_(y,D,Zt),U=new w_(z,A,Zt,T),dt=new D1(z,Gt,A),Pt=new V1(z,Gt,A),A.programs=X.programs,y.capabilities=Zt,y.extensions=Gt,y.properties=L,y.renderLists=tt,y.shadowMap=st,y.state=T,y.info=A}gt();let j=new Ll(y,z);this.xr=j,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Gt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Gt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(w){w!==void 0&&(Q=w,this.setSize(it,ft,!1))},this.getSize=function(w){return w.set(it,ft)},this.setSize=function(w,H,Z=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=w,ft=H,e.width=Math.floor(w*Q),e.height=Math.floor(H*Q),Z===!0&&(e.style.width=w+"px",e.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(it*Q,ft*Q).floor()},this.setDrawingBufferSize=function(w,H,Z){it=w,ft=H,Q=Z,e.width=Math.floor(w*Z),e.height=Math.floor(H*Z),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(O)},this.getViewport=function(w){return w.copy(Rt)},this.setViewport=function(w,H,Z,$){w.isVector4?Rt.set(w.x,w.y,w.z,w.w):Rt.set(w,H,Z,$),T.viewport(O.copy(Rt).multiplyScalar(Q).round())},this.getScissor=function(w){return w.copy(Xt)},this.setScissor=function(w,H,Z,$){w.isVector4?Xt.set(w.x,w.y,w.z,w.w):Xt.set(w,H,Z,$),T.scissor(J.copy(Xt).multiplyScalar(Q).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){T.setScissorTest(se=w)},this.setOpaqueSort=function(w){vt=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor.apply(ut,arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha.apply(ut,arguments)},this.clear=function(w=!0,H=!0,Z=!0){let $=0;if(w){let V=!1;if(N!==null){let pt=N.texture.format;V=pt===uh||pt===hh||pt===lh}if(V){let pt=N.texture.type,Mt=pt===$n||pt===Gi||pt===gr||pt===Ps||pt===ah||pt===oh,Et=ut.getClearColor(),Tt=ut.getClearAlpha(),Bt=Et.r,Ht=Et.g,At=Et.b;Mt?(p[0]=Bt,p[1]=Ht,p[2]=At,p[3]=Tt,z.clearBufferuiv(z.COLOR,0,p)):(x[0]=Bt,x[1]=Ht,x[2]=At,x[3]=Tt,z.clearBufferiv(z.COLOR,0,x))}else $|=z.COLOR_BUFFER_BIT}H&&($|=z.DEPTH_BUFFER_BIT),Z&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",W,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),tt.dispose(),nt.dispose(),L.dispose(),_.dispose(),R.dispose(),D.dispose(),Lt.dispose(),U.dispose(),X.dispose(),j.dispose(),j.removeEventListener("sessionstart",Fn),j.removeEventListener("sessionend",Bh),Pi.stop()};function rt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;let w=A.autoReset,H=st.enabled,Z=st.autoUpdate,$=st.needsUpdate,V=st.type;gt(),A.autoReset=w,st.enabled=H,st.autoUpdate=Z,st.needsUpdate=$,st.type=V}function lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function wt(w){let H=w.target;H.removeEventListener("dispose",wt),re(H)}function re(w){we(w),L.remove(w)}function we(w){let H=L.get(w).programs;H!==void 0&&(H.forEach(function(Z){X.releaseProgram(Z)}),w.isShaderMaterial&&X.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,Z,$,V,pt){H===null&&(H=ue);let Mt=V.isMesh&&V.matrixWorld.determinant()<0,Et=wf(w,H,Z,$,V);T.setMaterial($,Mt);let Tt=Z.index,Bt=1;if($.wireframe===!0){if(Tt=F.getWireframeAttribute(Z),Tt===void 0)return;Bt=2}let Ht=Z.drawRange,At=Z.attributes.position,Qt=Ht.start*Bt,pe=(Ht.start+Ht.count)*Bt;pt!==null&&(Qt=Math.max(Qt,pt.start*Bt),pe=Math.min(pe,(pt.start+pt.count)*Bt)),Tt!==null?(Qt=Math.max(Qt,0),pe=Math.min(pe,Tt.count)):At!=null&&(Qt=Math.max(Qt,0),pe=Math.min(pe,At.count));let me=pe-Qt;if(me<0||me===1/0)return;Lt.setup(V,$,Et,Z,Tt);let Ke,ne=dt;if(Tt!==null&&(Ke=B.get(Tt),ne=Pt,ne.setIndex(Ke)),V.isMesh)$.wireframe===!0?(T.setLineWidth($.wireframeLinewidth*jt()),ne.setMode(z.LINES)):ne.setMode(z.TRIANGLES);else if(V.isLine){let Ct=$.linewidth;Ct===void 0&&(Ct=1),T.setLineWidth(Ct*jt()),V.isLineSegments?ne.setMode(z.LINES):V.isLineLoop?ne.setMode(z.LINE_LOOP):ne.setMode(z.LINE_STRIP)}else V.isPoints?ne.setMode(z.POINTS):V.isSprite&&ne.setMode(z.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ne.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Gt.get("WEBGL_multi_draw"))ne.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ct=V._multiDrawStarts,Bn=V._multiDrawCounts,ie=V._multiDrawCount,_n=Tt?B.get(Tt).bytesPerElement:1,ts=L.get($).currentProgram.getUniforms();for(let sn=0;sn<ie;sn++)ts.setValue(z,"_gl_DrawID",sn),ne.render(Ct[sn]/_n,Bn[sn])}else if(V.isInstancedMesh)ne.renderInstances(Qt,me,V.count);else if(Z.isInstancedBufferGeometry){let Ct=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Bn=Math.min(Z.instanceCount,Ct);ne.renderInstances(Qt,me,Bn)}else ne.render(Qt,me)};function Dt(w,H,Z){w.transparent===!0&&w.side===Xe&&w.forceSinglePass===!1?(w.side=Qe,w.needsUpdate=!0,qr(w,H,Z),w.side=xi,w.needsUpdate=!0,qr(w,H,Z),w.side=Xe):qr(w,H,Z)}this.compile=function(w,H,Z=null){Z===null&&(Z=w),m=nt.get(Z),m.init(H),b.push(m),Z.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),w!==Z&&w.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let $=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let Et=pt[Mt];Dt(Et,Z,V),$.add(Et)}else Dt(pt,Z,V),$.add(pt)}),b.pop(),m=null,$},this.compileAsync=function(w,H,Z=null){let $=this.compile(w,H,Z);return new Promise(V=>{function pt(){if($.forEach(function(Mt){L.get(Mt).currentProgram.isReady()&&$.delete(Mt)}),$.size===0){V(w);return}setTimeout(pt,10)}Gt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Ee=null;function Ve(w){Ee&&Ee(w)}function Fn(){Pi.stop()}function Bh(){Pi.start()}let Pi=new bd;Pi.setAnimationLoop(Ve),typeof self!="undefined"&&Pi.setContext(self),this.setAnimationLoop=function(w){Ee=w,j.setAnimationLoop(w),w===null?Pi.stop():Pi.start()},j.addEventListener("sessionstart",Fn),j.addEventListener("sessionend",Bh),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(H),H=j.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,H,N),m=nt.get(w,b.length),m.init(H),b.push(m),Ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),et.setFromProjectionMatrix(Ut),St=this.localClippingEnabled,ht=Y.init(this.clippingPlanes,St),g=tt.get(w,M.length),g.init(),M.push(g),j.enabled===!0&&j.isPresenting===!0){let pt=y.xr.getDepthSensingMesh();pt!==null&&Zo(pt,H,-1/0,y.sortObjects)}Zo(w,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(vt,yt),Yt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Yt&&ut.addToRenderList(g,w),this.info.render.frame++,ht===!0&&Y.beginShadows();let Z=m.state.shadowsArray;st.render(Z,w,H),ht===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,V=g.transmissive;if(m.setupLights(),H.isArrayCamera){let pt=H.cameras;if(V.length>0)for(let Mt=0,Et=pt.length;Mt<Et;Mt++){let Tt=pt[Mt];Hh($,V,w,Tt)}Yt&&ut.render(w);for(let Mt=0,Et=pt.length;Mt<Et;Mt++){let Tt=pt[Mt];zh(g,w,Tt,Tt.viewport)}}else V.length>0&&Hh($,V,w,H),Yt&&ut.render(w),zh(g,w,H);N!==null&&(v.updateMultisampleRenderTarget(N),v.updateRenderTargetMipmap(N)),w.isScene===!0&&w.onAfterRender(y,w,H),Lt.resetDefaultState(),E=-1,S=null,b.pop(),b.length>0?(m=b[b.length-1],ht===!0&&Y.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Zo(w,H,Z,$){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||et.intersectsSprite(w)){$&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ut);let Mt=D.update(w),Et=w.material;Et.visible&&g.push(w,Mt,Et,Z,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||et.intersectsObject(w))){let Mt=D.update(w),Et=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),zt.copy(Mt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(Ut)),Array.isArray(Et)){let Tt=Mt.groups;for(let Bt=0,Ht=Tt.length;Bt<Ht;Bt++){let At=Tt[Bt],Qt=Et[At.materialIndex];Qt&&Qt.visible&&g.push(w,Mt,Qt,Z,zt.z,At)}}else Et.visible&&g.push(w,Mt,Et,Z,zt.z,null)}}let pt=w.children;for(let Mt=0,Et=pt.length;Mt<Et;Mt++)Zo(pt[Mt],H,Z,$)}function zh(w,H,Z,$){let V=w.opaque,pt=w.transmissive,Mt=w.transparent;m.setupLightsView(Z),ht===!0&&Y.setGlobalState(y.clippingPlanes,Z),$&&T.viewport(O.copy($)),V.length>0&&Xr(V,H,Z),pt.length>0&&Xr(pt,H,Z),Mt.length>0&&Xr(Mt,H,Z),T.buffers.depth.setTest(!0),T.buffers.depth.setMask(!0),T.buffers.color.setMask(!0),T.setPolygonOffset(!1)}function Hh(w,H,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new jn(1,1,{generateMipmaps:!0,type:Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float")?Ir:$n,minFilter:Hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let pt=m.state.transmissionRenderTarget[$.id],Mt=$.viewport||O;pt.setSize(Mt.z,Mt.w);let Et=y.getRenderTarget();y.setRenderTarget(pt),y.getClearColor(K),ot=y.getClearAlpha(),ot<1&&y.setClearColor(16777215,.5),y.clear(),Yt&&ut.render(Z);let Tt=y.toneMapping;y.toneMapping=_i;let Bt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),ht===!0&&Y.setGlobalState(y.clippingPlanes,$),Xr(w,Z,$),v.updateMultisampleRenderTarget(pt),v.updateRenderTargetMipmap(pt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let At=0,Qt=H.length;At<Qt;At++){let pe=H[At],me=pe.object,Ke=pe.geometry,ne=pe.material,Ct=pe.group;if(ne.side===Xe&&me.layers.test($.layers)){let Bn=ne.side;ne.side=Qe,ne.needsUpdate=!0,Vh(me,Z,$,Ke,ne,Ct),ne.side=Bn,ne.needsUpdate=!0,Ht=!0}}Ht===!0&&(v.updateMultisampleRenderTarget(pt),v.updateRenderTargetMipmap(pt))}y.setRenderTarget(Et),y.setClearColor(K,ot),Bt!==void 0&&($.viewport=Bt),y.toneMapping=Tt}function Xr(w,H,Z){let $=H.isScene===!0?H.overrideMaterial:null;for(let V=0,pt=w.length;V<pt;V++){let Mt=w[V],Et=Mt.object,Tt=Mt.geometry,Bt=$===null?Mt.material:$,Ht=Mt.group;Et.layers.test(Z.layers)&&Vh(Et,H,Z,Tt,Bt,Ht)}}function Vh(w,H,Z,$,V,pt){w.onBeforeRender(y,H,Z,$,V,pt),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(y,H,Z,$,w,pt),V.transparent===!0&&V.side===Xe&&V.forceSinglePass===!1?(V.side=Qe,V.needsUpdate=!0,y.renderBufferDirect(Z,H,$,V,w,pt),V.side=xi,V.needsUpdate=!0,y.renderBufferDirect(Z,H,$,V,w,pt),V.side=Xe):y.renderBufferDirect(Z,H,$,V,w,pt),w.onAfterRender(y,H,Z,$,V,pt)}function qr(w,H,Z){H.isScene!==!0&&(H=ue);let $=L.get(w),V=m.state.lights,pt=m.state.shadowsArray,Mt=V.state.version,Et=X.getParameters(w,V.state,pt,H,Z),Tt=X.getProgramCacheKey(Et),Bt=$.programs;$.environment=w.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(w.isMeshStandardMaterial?R:_).get(w.envMap||$.environment),$.envMapRotation=$.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Bt===void 0&&(w.addEventListener("dispose",wt),Bt=new Map,$.programs=Bt);let Ht=Bt.get(Tt);if(Ht!==void 0){if($.currentProgram===Ht&&$.lightsStateVersion===Mt)return Wh(w,Et),Ht}else Et.uniforms=X.getUniforms(w),w.onBeforeCompile(Et,y),Ht=X.acquireProgram(Et,Tt),Bt.set(Tt,Ht),$.uniforms=Et.uniforms;let At=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(At.clippingPlanes=Y.uniform),Wh(w,Et),$.needsLights=Tf(w),$.lightsStateVersion=Mt,$.needsLights&&(At.ambientLightColor.value=V.state.ambient,At.lightProbe.value=V.state.probe,At.directionalLights.value=V.state.directional,At.directionalLightShadows.value=V.state.directionalShadow,At.spotLights.value=V.state.spot,At.spotLightShadows.value=V.state.spotShadow,At.rectAreaLights.value=V.state.rectArea,At.ltc_1.value=V.state.rectAreaLTC1,At.ltc_2.value=V.state.rectAreaLTC2,At.pointLights.value=V.state.point,At.pointLightShadows.value=V.state.pointShadow,At.hemisphereLights.value=V.state.hemi,At.directionalShadowMap.value=V.state.directionalShadowMap,At.directionalShadowMatrix.value=V.state.directionalShadowMatrix,At.spotShadowMap.value=V.state.spotShadowMap,At.spotLightMatrix.value=V.state.spotLightMatrix,At.spotLightMap.value=V.state.spotLightMap,At.pointShadowMap.value=V.state.pointShadowMap,At.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Ht,$.uniformsList=null,Ht}function Gh(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Ts.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Wh(w,H){let Z=L.get(w);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function wf(w,H,Z,$,V){H.isScene!==!0&&(H=ue),v.resetTextureUnits();let pt=H.fog,Mt=$.isMeshStandardMaterial?H.environment:null,Et=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ks,Tt=($.isMeshStandardMaterial?R:_).get($.envMap||Mt),Bt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ht=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),At=!!Z.morphAttributes.position,Qt=!!Z.morphAttributes.normal,pe=!!Z.morphAttributes.color,me=_i;$.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(me=y.toneMapping);let Ke=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ne=Ke!==void 0?Ke.length:0,Ct=L.get($),Bn=m.state.lights;if(ht===!0&&(St===!0||w!==S)){let hn=w===S&&$.id===E;Y.setState($,w,hn)}let ie=!1;$.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Bn.state.version||Ct.outputColorSpace!==Et||V.isBatchedMesh&&Ct.batching===!1||!V.isBatchedMesh&&Ct.batching===!0||V.isBatchedMesh&&Ct.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ct.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ct.instancing===!1||!V.isInstancedMesh&&Ct.instancing===!0||V.isSkinnedMesh&&Ct.skinning===!1||!V.isSkinnedMesh&&Ct.skinning===!0||V.isInstancedMesh&&Ct.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ct.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ct.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ct.instancingMorph===!1&&V.morphTexture!==null||Ct.envMap!==Tt||$.fog===!0&&Ct.fog!==pt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Y.numPlanes||Ct.numIntersection!==Y.numIntersection)||Ct.vertexAlphas!==Bt||Ct.vertexTangents!==Ht||Ct.morphTargets!==At||Ct.morphNormals!==Qt||Ct.morphColors!==pe||Ct.toneMapping!==me||Ct.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Ct.__version=$.version);let _n=Ct.currentProgram;ie===!0&&(_n=qr($,H,V));let ts=!1,sn=!1,Ks=!1,ge=_n.getUniforms(),Pn=Ct.uniforms;if(T.useProgram(_n.program)&&(ts=!0,sn=!0,Ks=!0),$.id!==E&&(E=$.id,sn=!0),ts||S!==w){T.buffers.depth.getReversed()?(xt.copy(w.projectionMatrix),Pp(xt),Ip(xt),ge.setValue(z,"projectionMatrix",xt)):ge.setValue(z,"projectionMatrix",w.projectionMatrix),ge.setValue(z,"viewMatrix",w.matrixWorldInverse);let oi=ge.map.cameraPosition;oi!==void 0&&oi.setValue(z,kt.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ge.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,sn=!0,Ks=!0)}if(V.isSkinnedMesh){ge.setOptional(z,V,"bindMatrix"),ge.setOptional(z,V,"bindMatrixInverse");let hn=V.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ge.setValue(z,"boneTexture",hn.boneTexture,v))}V.isBatchedMesh&&(ge.setOptional(z,V,"batchingTexture"),ge.setValue(z,"batchingTexture",V._matricesTexture,v),ge.setOptional(z,V,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",V._indirectTexture,v),ge.setOptional(z,V,"batchingColorTexture"),V._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",V._colorsTexture,v));let Qs=Z.morphAttributes;if((Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0)&&at.update(V,Z,_n),(sn||Ct.receiveShadow!==V.receiveShadow)&&(Ct.receiveShadow=V.receiveShadow,ge.setValue(z,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Pn.envMap.value=Tt,Pn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Pn.envMapIntensity.value=H.environmentIntensity),sn&&(ge.setValue(z,"toneMappingExposure",y.toneMappingExposure),Ct.needsLights&&Ef(Pn,Ks),pt&&$.fog===!0&&G.refreshFogUniforms(Pn,pt),G.refreshMaterialUniforms(Pn,$,Q,ft,m.state.transmissionRenderTarget[w.id]),Ts.upload(z,Gh(Ct),Pn,v)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ts.upload(z,Gh(Ct),Pn,v),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ge.setValue(z,"center",V.center),ge.setValue(z,"modelViewMatrix",V.modelViewMatrix),ge.setValue(z,"normalMatrix",V.normalMatrix),ge.setValue(z,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let hn=$.uniformsGroups;for(let oi=0,ci=hn.length;oi<ci;oi++){let Xh=hn[oi];U.update(Xh,_n),U.bind(Xh,_n)}}return _n}function Ef(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function Tf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(w,H,Z){L.get(w.texture).__webglTexture=H,L.get(w.depthTexture).__webglTexture=Z;let $=L.get(w);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Z===void 0,$.__autoAllocateDepthBuffer||Gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,H){let Z=L.get(w);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,Z=0){N=w,C=H,P=Z;let $=!0,V=null,pt=!1,Mt=!1;if(w){let Tt=L.get(w);if(Tt.__useDefaultFramebuffer!==void 0)T.bindFramebuffer(z.FRAMEBUFFER,null),$=!1;else if(Tt.__webglFramebuffer===void 0)v.setupRenderTarget(w);else if(Tt.__hasExternalTextures)v.rebindTextures(w,L.get(w.texture).__webglTexture,L.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let At=w.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&L.has(At)&&(w.width!==At.image.width||w.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(w)}}let Bt=w.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Mt=!0);let Ht=L.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?V=Ht[H][Z]:V=Ht[H],pt=!0):w.samples>0&&v.useMultisampledRTT(w)===!1?V=L.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?V=Ht[Z]:V=Ht,O.copy(w.viewport),J.copy(w.scissor),q=w.scissorTest}else O.copy(Rt).multiplyScalar(Q).floor(),J.copy(Xt).multiplyScalar(Q).floor(),q=se;if(T.bindFramebuffer(z.FRAMEBUFFER,V)&&$&&T.drawBuffers(w,V),T.viewport(O),T.scissor(J),T.setScissorTest(q),pt){let Tt=L.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,Z)}else if(Mt){let Tt=L.get(w.texture),Bt=H||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.__webglTexture,Z||0,Bt)}E=-1},this.readRenderTargetPixels=function(w,H,Z,$,V,pt,Mt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=L.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){T.bindFramebuffer(z.FRAMEBUFFER,Et);try{let Tt=w.texture,Bt=Tt.format,Ht=Tt.type;if(!Zt.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-$&&Z>=0&&Z<=w.height-V&&z.readPixels(H,Z,$,V,Ot.convert(Bt),Ot.convert(Ht),pt)}finally{let Tt=N!==null?L.get(N).__webglFramebuffer:null;T.bindFramebuffer(z.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(w,H,Z,$,V,pt,Mt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=L.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){let Tt=w.texture,Bt=Tt.format,Ht=Tt.type;if(!Zt.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=w.width-$&&Z>=0&&Z<=w.height-V){T.bindFramebuffer(z.FRAMEBUFFER,Et);let At=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,At),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),z.readPixels(H,Z,$,V,Ot.convert(Bt),Ot.convert(Ht),0);let Qt=N!==null?L.get(N).__webglFramebuffer:null;T.bindFramebuffer(z.FRAMEBUFFER,Qt);let pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Cp(z,pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,At),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.deleteBuffer(At),z.deleteSync(pe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,H=null,Z=0){w.isTexture!==!0&&(hr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1]);let $=Math.pow(2,-Z),V=Math.floor(w.image.width*$),pt=Math.floor(w.image.height*$),Mt=H!==null?H.x:0,Et=H!==null?H.y:0;v.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,Mt,Et,V,pt),T.unbindTexture()},this.copyTextureToTexture=function(w,H,Z=null,$=null,V=0){w.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,w=arguments[1],H=arguments[2],V=arguments[3]||0,Z=null);let pt,Mt,Et,Tt,Bt,Ht,At,Qt,pe,me=w.isCompressedTexture?w.mipmaps[V]:w.image;Z!==null?(pt=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,Et=Z.isBox3?Z.max.z-Z.min.z:1,Tt=Z.min.x,Bt=Z.min.y,Ht=Z.isBox3?Z.min.z:0):(pt=me.width,Mt=me.height,Et=me.depth||1,Tt=0,Bt=0,Ht=0),$!==null?(At=$.x,Qt=$.y,pe=$.z):(At=0,Qt=0,pe=0);let Ke=Ot.convert(H.format),ne=Ot.convert(H.type),Ct;H.isData3DTexture?(v.setTexture3D(H,0),Ct=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(v.setTexture2DArray(H,0),Ct=z.TEXTURE_2D_ARRAY):(v.setTexture2D(H,0),Ct=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);let Bn=z.getParameter(z.UNPACK_ROW_LENGTH),ie=z.getParameter(z.UNPACK_IMAGE_HEIGHT),_n=z.getParameter(z.UNPACK_SKIP_PIXELS),ts=z.getParameter(z.UNPACK_SKIP_ROWS),sn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Tt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Bt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Ht);let Ks=w.isDataArrayTexture||w.isData3DTexture,ge=H.isDataArrayTexture||H.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let Pn=L.get(w),Qs=L.get(H),hn=L.get(Pn.__renderTarget),oi=L.get(Qs.__renderTarget);T.bindFramebuffer(z.READ_FRAMEBUFFER,hn.__webglFramebuffer),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ci=0;ci<Et;ci++)Ks&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,L.get(w).__webglTexture,V,Ht+ci),w.isDepthTexture?(ge&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,L.get(H).__webglTexture,V,pe+ci),z.blitFramebuffer(Tt,Bt,pt,Mt,At,Qt,pt,Mt,z.DEPTH_BUFFER_BIT,z.NEAREST)):ge?z.copyTexSubImage3D(Ct,V,At,Qt,pe+ci,Tt,Bt,pt,Mt):z.copyTexSubImage2D(Ct,V,At,Qt,pe+ci,Tt,Bt,pt,Mt);T.bindFramebuffer(z.READ_FRAMEBUFFER,null),T.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ge?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ct,V,At,Qt,pe,pt,Mt,Et,Ke,ne,me.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Ct,V,At,Qt,pe,pt,Mt,Et,Ke,me.data):z.texSubImage3D(Ct,V,At,Qt,pe,pt,Mt,Et,Ke,ne,me):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,V,At,Qt,pt,Mt,Ke,ne,me.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,V,At,Qt,me.width,me.height,Ke,me.data):z.texSubImage2D(z.TEXTURE_2D,V,At,Qt,pt,Mt,Ke,ne,me);z.pixelStorei(z.UNPACK_ROW_LENGTH,Bn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ie),z.pixelStorei(z.UNPACK_SKIP_PIXELS,_n),z.pixelStorei(z.UNPACK_SKIP_ROWS,ts),z.pixelStorei(z.UNPACK_SKIP_IMAGES,sn),V===0&&H.generateMipmaps&&z.generateMipmap(Ct),T.unbindTexture()},this.copyTextureToTexture3D=function(w,H,Z=null,$=null,V=0){return w.isTexture!==!0&&(hr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,$=arguments[1]||null,w=arguments[2],H=arguments[3],V=arguments[4]||0),hr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,H,Z,$,V)},this.initRenderTarget=function(w){L.get(w).__webglFramebuffer===void 0&&v.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?v.setTextureCube(w,0):w.isData3DTexture?v.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?v.setTexture2DArray(w,0):v.setTexture2D(w,0),T.unbindTexture()},this.resetState=function(){C=0,P=0,N=null,T.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}},Ya=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Za=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},$a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gl,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ye=new I,vr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yr=class extends Nn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ms,sr=new I,gs=new I,_s=new I,xs=new mt,rr=new mt,Ad=new de,pa=new I,ar=new I,ma=new I,Xu=new mt,Sc=new mt,qu=new mt,Ja=class extends Ce{constructor(t=new yr){if(super(),this.isSprite=!0,this.type="Sprite",ms===void 0){ms=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $a(e,5);ms.setIndex([0,1,2,0,2,3]),ms.setAttribute("position",new vr(n,3,0,!1)),ms.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=ms,this.material=t,this.center=new mt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),gs.setFromMatrixScale(this.matrixWorld),Ad.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gs.multiplyScalar(-_s.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ga(pa.set(-.5,-.5,0),_s,a,gs,s,r),ga(ar.set(.5,-.5,0),_s,a,gs,s,r),ga(ma.set(.5,.5,0),_s,a,gs,s,r),Xu.set(0,0),Sc.set(1,0),qu.set(1,1);let o=t.ray.intersectTriangle(pa,ar,ma,!1,sr);if(o===null&&(ga(ar.set(-.5,.5,0),_s,a,gs,s,r),Sc.set(0,1),o=t.ray.intersectTriangle(pa,ma,ar,!1,sr),o===null))return;let c=t.ray.origin.distanceTo(sr);c<t.near||c>t.far||e.push({distance:c,point:sr.clone(),uv:qn.getInterpolation(sr,pa,ar,ma,Xu,Sc,qu,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ga(i,t,e,n,s,r){xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(rr.x=r*xs.x-s*xs.y,rr.y=s*xs.x+r*xs.y):rr.copy(xs),i.copy(t),i.x+=rr.x,i.y+=rr.y,i.applyMatrix4(Ad)}var Dl=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=on,h=on,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new de,Yu=new de,_a=[],Zu=new Kn,E_=new de,or=new $t,cr=new vi,Qn=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,E_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),Zu.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),cr.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),t.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,vs),Yu.multiplyMatrices(n,vs),or.matrixWorld=Yu,or.raycast(t,_a);for(let a=0,o=_a.length;a<o;a++){let c=_a[a];c.instanceId=r,c.object=this,e.push(c)}_a.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dl(new Float32Array(s*this.count),s,this.count,ch,Dn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Us=class extends Nn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ja=new I,Ka=new I,$u=new de,lr=new Ls,xa=new vi,wc=new I,Ju=new I,br=class extends Ce{constructor(t=new be,e=new Us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ja.fromBufferAttribute(e,s-1),Ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ja.distanceTo(Ka);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;$u.copy(s).invert(),lr.copy(t.ray).applyMatrix4($u);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),M=h.getX(x+1),b=va(this,t,lr,c,m,M);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=va(this,t,lr,c,x,g);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=va(this,t,lr,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=va(this,t,lr,c,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function va(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(ja.fromBufferAttribute(a,s),Ka.fromBufferAttribute(a,r),e.distanceSqToSegment(ja,Ka,wc,Ju)>n)return;wc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(wc);if(!(c<t.near||c>t.far))return{distance:c,point:Ju.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ju=new I,Ku=new I,Qa=class extends br{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ju.fromBufferAttribute(e,s),Ku.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ju.distanceTo(Ku);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Wi=class extends tn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new mt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,s=[],r=[],a=[],o=new I,c=new de;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sr=class extends dn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ul=class extends Sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ya=new I,Ec=new mh,Tc=new mh,Ac=new mh,Nl=class extends dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),l=ya);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ya),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ec.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,x,g),Tc.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,x,g),Ac.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Tc.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ac.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ec.calc(c),Tc.calc(c),Ac.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function T_(i,t){let e=1-i;return e*e*t}function A_(i,t){return 2*(1-i)*i*t}function R_(i,t){return i*i*t}function pr(i,t,e,n){return T_(i,t)+A_(i,e)+R_(i,n)}function C_(i,t){let e=1-i;return e*e*e*t}function P_(i,t){let e=1-i;return 3*e*e*i*t}function I_(i,t){return 3*(1-i)*i*i*t}function L_(i,t){return i*i*i*t}function mr(i,t,e,n,s){return C_(i,t)+P_(i,e)+I_(i,n)+L_(i,s)}var to=class extends dn{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ol=class extends dn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mr(t,s.x,r.x,a.x,o.x),mr(t,s.y,r.y,a.y,o.y),mr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends dn{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends dn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends dn{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends dn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(pr(t,s.x,r.x,a.x),pr(t,s.y,r.y,a.y),pr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Qu(o,c.x,l.x,h.x,d.x),Qu(o,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},td=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Nl,CubicBezierCurve:to,CubicBezierCurve3:Ol,EllipseCurve:Sr,LineCurve:eo,LineCurve3:kl,QuadraticBezierCurve:no,QuadraticBezierCurve3:Fl,SplineCurve:io}),Bl=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new td[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new td[s.type]().fromJSON(s))}return this}},so=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new eo(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new no(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new to(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Sr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var wr=class i extends be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new I,h=new mt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xi=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],g=n/2,m=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(f,2));function M(){let y=new I,k=new I,C=0,P=(e-t)/n;for(let N=0;N<=r;N++){let E=[],S=N/r,O=S*(e-t)+t;for(let J=0;J<=s;J++){let q=J/s,K=q*c+o,ot=Math.sin(K),it=Math.cos(K);k.x=O*ot,k.y=-S*n+g,k.z=O*it,d.push(k.x,k.y,k.z),y.set(ot,P,it).normalize(),u.push(y.x,y.y,y.z),f.push(q,1-S),E.push(p++)}x.push(E)}for(let N=0;N<s;N++)for(let E=0;E<r;E++){let S=x[E][N],O=x[E+1][N],J=x[E+1][N+1],q=x[E][N+1];(t>0||E!==0)&&(h.push(S,O,q),C+=3),(e>0||E!==r-1)&&(h.push(O,J,q),C+=3)}l.addGroup(m,C,0),m+=C}function b(y){let k=p,C=new mt,P=new I,N=0,E=y===!0?t:e,S=y===!0?1:-1;for(let J=1;J<=s;J++)d.push(0,g*S,0),u.push(0,S,0),f.push(.5,.5),p++;let O=p;for(let J=0;J<=s;J++){let K=J/s*c+o,ot=Math.cos(K),it=Math.sin(K);P.x=E*it,P.y=g*S,P.z=E*ot,d.push(P.x,P.y,P.z),u.push(0,S,0),C.x=ot*.5+.5,C.y=it*.5*S+.5,f.push(C.x,C.y),p++}for(let J=0;J<s;J++){let q=k+J,K=O+J;y===!0?h.push(K,K+1,q):h.push(K+1,K,q),N+=3}l.addGroup(m,N,y===!0?1:2),m+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Er=class i extends Xi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zl=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new I,y=new I,k=new I;for(let C=0;C<e.length;C+=3)f(e[C+0],b),f(e[C+1],y),f(e[C+2],k),c(b,y,k,M)}function c(M,b,y,k){let C=k+1,P=[];for(let N=0;N<=C;N++){P[N]=[];let E=M.clone().lerp(y,N/C),S=b.clone().lerp(y,N/C),O=C-N;for(let J=0;J<=O;J++)J===0&&N===C?P[N][J]=E:P[N][J]=E.clone().lerp(S,J/O)}for(let N=0;N<C;N++)for(let E=0;E<2*(C-N)-1;E++){let S=Math.floor(E/2);E%2===0?(u(P[N][S+1]),u(P[N+1][S]),u(P[N][S])):(u(P[N][S+1]),u(P[N+1][S+1]),u(P[N+1][S]))}}function l(M){let b=new I;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let M=new I;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=g(M)/2/Math.PI+.5,k=m(M)/Math.PI+.5;a.push(y,1-k)}p(),d()}function d(){for(let M=0;M<a.length;M+=6){let b=a[M+0],y=a[M+2],k=a[M+4],C=Math.max(b,y,k),P=Math.min(b,y,k);C>.9&&P<.1&&(b<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),k<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let M=new I,b=new I,y=new I,k=new I,C=new mt,P=new mt,N=new mt;for(let E=0,S=0;E<r.length;E+=9,S+=6){M.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),C.set(a[S+0],a[S+1]),P.set(a[S+2],a[S+3]),N.set(a[S+4],a[S+5]),k.copy(M).add(b).add(y).divideScalar(3);let O=g(k);x(C,S+0,M,O),x(P,S+2,b,O),x(N,S+4,y,O)}}function x(M,b,y,k){k<0&&M.x===1&&(a[b]=M.x-1),y.x===0&&y.z===0&&(a[b]=k/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ma=new I,ba=new I,Rc=new I,Sa=new qn,ro=class extends be{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ws*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let p=0;p<c;p+=3){a?(l[0]=a.getX(p),l[1]=a.getX(p+1),l[2]=a.getX(p+2)):(l[0]=p,l[1]=p+1,l[2]=p+2);let{a:x,b:g,c:m}=Sa;if(x.fromBufferAttribute(o,l[0]),g.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),Sa.getNormal(Rc),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let b=(M+1)%3,y=d[M],k=d[b],C=Sa[h[M]],P=Sa[h[b]],N=`${y}_${k}`,E=`${k}_${y}`;E in u&&u[E]?(Rc.dot(u[E].normal)<=r&&(f.push(C.x,C.y,C.z),f.push(P.x,P.y,P.z)),u[E]=null):N in u||(u[N]={index0:l[M],index1:l[b],normal:Rc.clone()})}}for(let p in u)if(u[p]){let{index0:x,index1:g}=u[p];Ma.fromBufferAttribute(o,x),ba.fromBufferAttribute(o,g),f.push(Ma.x,Ma.y,Ma.z),f.push(ba.x,ba.y,ba.z)}this.setAttribute("position",new ee(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Tr=class extends so{constructor(t){super(t),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new so().fromJSON(s))}return this}},D_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,d,u,f;if(n&&(r=F_(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let p=e;p<s;p+=e)d=i[p],u=i[p+1],d<o&&(o=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Ar(r,a,e,o,c,f,0),a}};function Rd(i,t,e,n,s){let r,a;if(s===$_(i,t,e,n)>0)for(r=t;r<e;r+=n)a=ed(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=ed(r,i[r],i[r+1],a);return a&&yo(a,a.next)&&(Cr(a),a=a.next),a}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(yo(e,e.next)||Me(e.prev,e,e.next)===0)){if(Cr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ar(i,t,e,n,s,r,a){if(!i)return;!a&&r&&G_(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?N_(i,n,s,r):U_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Cr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=O_(qi(i),t,e),Ar(i,t,e,n,s,r,2)):a===2&&k_(i,t,e,n,s,r):Ar(qi(i),t,e,n,s,r,1);break}}}function U_(i){let t=i.prev,e=i,n=i.next;if(Me(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ms(s,o,r,c,a,l,p.x,p.y)&&Me(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function N_(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Me(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=o<c?o<l?o:l:c<l?c:l,p=h<d?h<u?h:u:d<u?d:u,x=o>c?o>l?o:l:c>l?c:l,g=h>d?h>u?h:u:d>u?d:u,m=Hl(f,p,t,e,n),M=Hl(x,g,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=m&&y&&y.z<=M;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Ms(o,h,c,d,l,u,b.x,b.y)&&Me(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ms(o,h,c,d,l,u,y.x,y.y)&&Me(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==a&&Ms(o,h,c,d,l,u,b.x,b.y)&&Me(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Ms(o,h,c,d,l,u,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function O_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!yo(s,r)&&Cd(s,n,n.next,r)&&Rr(s,r)&&Rr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Cr(n),Cr(n.next),n=i=r),n=n.next}while(n!==i);return qi(n)}function k_(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&q_(a,o)){let c=Pd(a,o);a=qi(a,a.next),c=qi(c,c.next),Ar(a,t,e,n,s,r,0),Ar(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function F_(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Rd(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(X_(l));for(s.sort(B_),r=0;r<s.length;r++)e=z_(s[r],e);return e}function B_(i,t){return i.x-t.x}function z_(i,t){let e=H_(i,t);if(!e)return t;let n=Pd(e,i);return qi(n,n.next),qi(e,e.next)}function H_(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ms(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Rr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&V_(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function V_(i,t){return Me(i.prev,i,t.prev)<0&&Me(t.next,i,i.next)<0}function G_(i,t,e,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,W_(s)}function W_(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Hl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function X_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ms(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function q_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Y_(i,t)&&(Rr(i,t)&&Rr(t,i)&&Z_(i,t)&&(Me(i.prev,i,t.prev)||Me(i,t.prev,t))||yo(i,t)&&Me(i.prev,i,i.next)>0&&Me(t.prev,t,t.next)>0)}function Me(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function yo(i,t){return i.x===t.x&&i.y===t.y}function Cd(i,t,e,n){let s=Ea(Me(i,t,e)),r=Ea(Me(i,t,n)),a=Ea(Me(e,n,i)),o=Ea(Me(e,n,t));return!!(s!==r&&a!==o||s===0&&wa(i,e,t)||r===0&&wa(i,n,t)||a===0&&wa(e,i,n)||o===0&&wa(e,t,n))}function wa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ea(i){return i>0?1:i<0?-1:0}function Y_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Rr(i,t){return Me(i.prev,i,i.next)<0?Me(i,t,i.next)>=0&&Me(i,i.prev,t)>=0:Me(i,t,i.prev)<0||Me(i,i.next,t)<0}function Z_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Pd(i,t){let e=new Vl(i.i,i.x,i.y),n=new Vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ed(i,t,e,n){let s=new Vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Cr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $_(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Vi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];nd(t),id(n,t);let a=t.length;e.forEach(nd);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,id(n,e[c]);let o=D_.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function nd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function id(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ao=class i extends zl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var oo=class i extends be{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=t,u=(e-t)/s,f=new I,p=new mt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let M=m+g,b=M,y=M+n+1,k=M+n+2,C=M+1;o.push(b,y,C),o.push(y,k,C)}}this.setIndex(o),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},co=class i extends be{constructor(t=new Tr([new mt(0,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function l(h){let d=s.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;Vi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let M=p[g];Vi.isClockWise(M)===!0&&(p[g]=M.reverse())}let x=Vi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let M=p[g];f=f.concat(M)}for(let g=0,m=f.length;g<m;g++){let M=f[g];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,m=x.length;g<m;g++){let M=x[g],b=M[0]+d,y=M[1]+d,k=M[2]+d;n.push(b,y,k),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return J_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function J_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ns=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new I,u=new I,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let M=[],b=m/n,y=0;m===0&&a===0?y=.5/e:m===n&&c===Math.PI&&(y=-.5/e);for(let k=0;k<=e;k++){let C=k/e;d.x=-t*Math.cos(s+C*r)*Math.sin(a+b*o),d.y=t*Math.cos(a+b*o),d.z=t*Math.sin(s+C*r)*Math.sin(a+b*o),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(C+y,1-b),M.push(l++)}h.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){let b=h[m][M+1],y=h[m][M],k=h[m+1][M],C=h[m+1][M+1];(m!==0||a>0)&&f.push(b,y,C),(m!==n-1||c<Math.PI)&&f.push(y,k,C)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Tn=class extends Nn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var lo=class extends Nn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ho=class extends Us{static get type(){return"LineDashedMaterial"}constructor(t){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function Ta(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function j_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gl=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,o=2*e-n;break;case jh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jh:a=t,c=2*n-e;break;case jh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-u*g+2*u*x-u*p,M=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-f)*g+(1.5+f)*x+.5*p,y=f*g-f*x;for(let k=0;k!==o;++k)r[k]=m*a[h+k]+M*a[l+k]+b*a[c+k]+y*a[d+k];return r}},Wl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},Xl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ta(e,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ta(t.times,Array),values:Ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Gl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case ml:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&j_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=ml;var Yi=class extends An{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Da;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends An{};ql.prototype.ValueTypeName="color";var Yl=class extends An{};Yl.prototype.ValueTypeName="number";var Zl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)wn.slerpFlat(r,0,a,l-o,a,l,c);return r}},uo=class extends An{InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends An{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Da;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends An{};$l.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},K_=new Jl,jl=class{constructor(t){this.manager=t!==void 0?t:K_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},po=class extends fo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cc=new de,sd=new I,rd=new I,Kl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),Cc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ql=class extends Kl{constructor(){super(new Ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ql}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gh="\\[\\]\\.:\\/",Q_=new RegExp("["+gh+"]","g"),_h="[^"+gh+"]",tx="[^"+gh.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",_h),nx=/(WCOD+)?/.source.replace("WCOD",tx),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),rx=new RegExp("^"+ex+nx+ix+sx+"$"),ax=["material","materials","bones","map"],th=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Q_,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ax.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=th;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l2=new Float32Array(1);var Pr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var go=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:eh}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=eh);var Id={type:"change"},vh={type:"start"},Dd={type:"end"},bo=new Ls,Ld=new Mn,ox=Math.cos(70*xd.DEG2RAD),Le=new I,en=2*Math.PI,le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xh=1e-6,So=class extends go{constructor(t,e=null){super(t,e),this.state=le.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new wn,this._lastTargetPosition=new I,this._quat=new wn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Pr,this._sphericalDelta=new Pr,this._scale=1,this._panOffset=new I,this._rotateStart=new mt,this._rotateEnd=new mt,this._rotateDelta=new mt,this._panStart=new mt,this._panEnd=new mt,this._panDelta=new mt,this._dollyStart=new mt,this._dollyEnd=new mt,this._dollyDelta=new mt,this._dollyDirection=new I,this._mouse=new mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=lx.bind(this),this._onPointerDown=cx.bind(this),this._onPointerUp=hx.bind(this),this._onContextMenu=_x.bind(this),this._onMouseWheel=fx.bind(this),this._onKeyDown=px.bind(this),this._onTouchStart=mx.bind(this),this._onTouchMove=gx.bind(this),this._onMouseDown=ux.bind(this),this._onMouseMove=dx.bind(this),this._interceptControlDown=xx.bind(this),this._interceptControlUp=vx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Id),this.update(),this.state=le.NONE}update(t=null){let e=this.object.position;Le.copy(e).sub(this.target),Le.applyQuaternion(this._quat),this._spherical.setFromVector3(Le),this.autoRotate&&this.state===le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=en:n>Math.PI&&(n-=en),s<-Math.PI?s+=en:s>Math.PI&&(s-=en),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Le.setFromSpherical(this._spherical),Le.applyQuaternion(this._quatInverse),e.copy(this.target).add(Le),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Le.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Le.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(bo.origin.copy(this.object.position),bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(bo.direction))<ox?this.object.lookAt(this.target):(Ld.setFromNormalAndCoplanarPoint(this.object.up,this.target),bo.intersectPlane(Ld,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xh||this._lastTargetPosition.distanceToSquared(this.target)>xh?(this.dispatchEvent(Id),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?en/60*this.autoRotateSpeed*t:en/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Le.setFromMatrixColumn(e,0),Le.multiplyScalar(-t),this._panOffset.add(Le)}_panUp(t,e){this.screenSpacePanning===!0?Le.setFromMatrixColumn(e,1):(Le.setFromMatrixColumn(e,0),Le.crossVectors(this.object.up,Le)),Le.multiplyScalar(t),this._panOffset.add(Le)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Le.copy(s).sub(this.target);let r=Le.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(en*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-en*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(en*this._rotateDelta.x/e.clientHeight),this._rotateUp(en*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function cx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function lx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function hx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Dd),this.state=le.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ux(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=le.DOLLY;break;case $i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}break;case $i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=le.PAN}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(vh)}function dx(i){switch(this.state){case le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function fx(i){this.enabled===!1||this.enableZoom===!1||this.state!==le.NONE||(i.preventDefault(),this.dispatchEvent(vh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Dd))}function px(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function mx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=le.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=le.TOUCH_PAN;break;default:this.state=le.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=le.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=le.TOUCH_DOLLY_ROTATE;break;default:this.state=le.NONE}break;default:this.state=le.NONE}this.state!==le.NONE&&this.dispatchEvent(vh)}function gx(i){switch(this._trackPointer(i),this.state){case le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=le.NONE}}function _x(i){this.enabled!==!1&&i.preventDefault()}function xx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Nd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new be,l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Ud(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][u]);let p=Ud(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Ud(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new xe(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<e;p++){let x=h.getComponent(u,p);o.setComponent(u+d,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Od=new Map;function yx(i){let t=Od.get(i);if(!t){let e=new Ft(i);t=[e.r,e.g,e.b],Od.set(i,t)}return t}var Mx=(()=>{let i=new ao(1,0).toNonIndexed(),t=i.attributes.position.array,e=[];for(let n=0;n<t.length;n+=9)e.push([[t[n],t[n+1],t[n+2]],[t[n+3],t[n+4],t[n+5]],[t[n+6],t[n+7],t[n+8]]]);return e})(),fn=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r=!1){let a=e[0]-t[0],o=e[1]-t[1],c=e[2]-t[2],l=n[0]-t[0],h=n[1]-t[1],d=n[2]-t[2],u=o*d-c*h,f=c*l-a*d,p=a*h-o*l;if(r&&f<0){let m=e;e=n,n=m,u=-u,f=-f,p=-p}let x=Math.hypot(u,f,p)||1;u/=x,f/=x,p/=x;let g=yx(s);for(let m of[t,e,n])this.p.push(m[0],m[1],m[2]),this.n.push(u,f,p),this.c.push(g[0],g[1],g[2]);return this}quad(t,e,n,s,r,a=!1){return this.tri(t,e,n,r,a),this.tri(t,n,s,r,a),this}caja(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),d=t/2,u=n/2,f=(x,g,m)=>[s+x*l+m*h,r+g,a-x*h+m*l],p=[f(-d,0,-u),f(d,0,-u),f(d,0,u),f(-d,0,u),f(-d,e,-u),f(d,e,-u),f(d,e,u),f(-d,e,u)];return this.quad(p[4],p[7],p[6],p[5],o),this.quad(p[0],p[1],p[2],p[3],o),this.quad(p[0],p[4],p[5],p[1],o),this.quad(p[1],p[5],p[6],p[2],o),this.quad(p[2],p[6],p[7],p[3],o),this.quad(p[3],p[7],p[4],p[0],o),this}piramide(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),d=t/2,u=n/2,f=(b,y,k)=>[s+b*l+k*h,r+y,a-b*h+k*l],p=f(-d,0,-u),x=f(d,0,-u),g=f(d,0,u),m=f(-d,0,u),M=f(0,e,0);return this.tri(p,M,x,o),this.tri(x,M,g,o),this.tri(g,M,m,o),this.tri(m,M,p,o),this}dosAguas(t,e,n,s,r,a,o,c=0){let l=Math.cos(c),h=Math.sin(c),d=t/2,u=n/2,f=(y,k,C)=>[s+y*l+C*h,r+k,a-y*h+C*l],p=f(-d,0,-u),x=f(d,0,-u),g=f(d,0,u),m=f(-d,0,u),M=f(0,e,-u),b=f(0,e,u);return this.quad(p,m,b,M,o),this.quad(x,M,b,g,o),this.tri(p,M,x,o),this.tri(m,g,b,o),this}cilindro(t,e,n,s,r,a,o=8){for(let c=0;c<o;c++){let l=c/o*Math.PI*2,h=(c+1)/o*Math.PI*2,d=[n+Math.cos(l)*t,s,r+Math.sin(l)*t],u=[n+Math.cos(h)*t,s,r+Math.sin(h)*t],f=[d[0],s+e,d[2]],p=[u[0],s+e,u[2]];this.quad(d,f,p,u,a),this.tri([n,s+e,r],p,f,a)}return this}esfera(t,e,n,s,r,a=1){for(let o of Mx)this.tri(...o.map(c=>[e+c[0]*t,n+c[1]*t*a,s+c[2]*t]),r);return this}poligono(t,e,n){let s=Vi.triangulateShape(t.map(r=>new mt(r[0],r[1])),[]);for(let[r,a,o]of s)this.tri([t[r][0],e,t[r][1]],[t[a][0],e,t[a][1]],[t[o][0],e,t[o][1]],n,!0);return this}prisma(t,e,n,s,r){for(let a=0;a<t.length;a++){let o=t[a],c=t[(a+1)%t.length];this.quad([o[0],e,o[1]],[c[0],e,c[1]],[c[0],n,c[1]],[o[0],n,o[1]],s)}return this.poligono(t,n,r!=null?r:s)}cinta(t,e,n,s,r=0){let a=t.length;if(a<2)return this;let o=[],c=[];for(let l=0;l<a;l++){let h=t[Math.max(0,l-1)],d=t[Math.min(a-1,l+1)],u=d[0]-h[0],f=d[1]-h[1],p=Math.hypot(u,f)||1;u/=p,f/=p;let x=(typeof e=="function"?e(l):e)/2;o.push([t[l][0]+f*x,n,t[l][1]-u*x]),c.push([t[l][0]-f*x,n,t[l][1]+u*x])}for(let l=r;l<a-1;l++)this.quad(o[l],o[l+1],c[l+1],c[l],s,!0);return this}geometria(){let t=new be;return t.setAttribute("position",new xe(new Float32Array(this.p),3)),t.setAttribute("normal",new xe(new Float32Array(this.n),3)),t.setAttribute("color",new xe(new Float32Array(this.c),3)),t}malla(t,e=!0,n=!0){let s=new $t(this.geometria(),t);return s.castShadow=e,s.receiveShadow=n,s.frustumCulled=!1,s}get tris(){return this.p.length/9}};var fe={cl:{s0:-300,ds:4,p:[[-230.1,188.1],[-226.8,185.8],[-223.5,183.5],[-220.3,181.2],[-217,178.9],[-213.7,176.6],[-210.4,174.3],[-207.2,172.1],[-203.9,169.8],[-200.6,167.5],[-197.3,165.2],[-194.1,162.9],[-190.8,160.6],[-187.5,158.3],[-184.2,156],[-180.9,153.8],[-177.6,151.5],[-174.3,149.2],[-171.1,146.9],[-167.8,144.6],[-164.5,142.3],[-161.2,140.1],[-157.9,137.7],[-154.7,135.4],[-151.4,133.1],[-148.1,130.8],[-144.9,128.5],[-141.6,126.2],[-138.4,123.9],[-135.1,121.6],[-131.8,119.2],[-128.6,116.9],[-125.3,114.6],[-122.1,112.3],[-118.8,110],[-115.6,107.6],[-112.3,105.3],[-109.1,103],[-105.8,100.6],[-102.5,98.3],[-99.3,96],[-96,93.7],[-92.8,91.3],[-89.5,89],[-86.3,86.7],[-83,84.4],[-79.8,82],[-76.5,79.7],[-73.3,77.4],[-70,75.1],[-66.7,72.7],[-63.5,70.4],[-60.2,68.1],[-57,65.7],[-53.8,63.3],[-50.6,60.9],[-47.4,58.5],[-44.3,56],[-41.3,53.4],[-38.3,50.8],[-35.2,48.1],[-32.3,45.4],[-29.5,42.5],[-26.8,39.6],[-24,36.8],[-21.2,33.9],[-18.7,30.8],[-16.4,27.5],[-14.1,24.2],[-11.8,21],[-9.5,17.7],[-7.5,14.2],[-5.7,10.7],[-3.9,7.1],[-2,3.5],[-1,-.3],[.1,-4.1],[1.1,-8],[2.1,-11.8],[2.6,-15.7],[3,-19.7],[3.4,-23.6],[3.8,-27.6],[4.2,-31.5],[4.6,-35.5],[5,-39.4],[5.4,-43.4],[5.5,-47.3],[5.4,-51.3],[5.3,-55.3],[5.2,-59.2],[5,-63.2],[4.9,-67.2],[4.8,-71.1],[4.7,-75.1],[4.5,-79.1],[4.4,-83],[4.3,-87],[3.8,-90.9],[3.3,-94.9],[2.8,-98.8],[2.3,-102.7],[1.8,-106.7],[1.4,-110.6],[.9,-114.6],[.4,-118.5],[-.1,-122.4],[-.6,-126.4],[-1.1,-130.3],[-1.7,-134.2],[-2.2,-138.2],[-2.8,-142.1],[-3.3,-146],[-3.9,-150],[-4.4,-153.9],[-5,-157.8],[-5.5,-161.8],[-6.1,-165.7],[-6.6,-169.6],[-7.2,-173.5],[-7.7,-177.5],[-8.3,-181.4],[-8.9,-185.3],[-9.5,-189.3],[-10,-193.2],[-10.6,-197.1],[-11.2,-201],[-11.8,-205],[-12.4,-208.9],[-12.9,-212.8],[-13.5,-216.7],[-14.1,-220.7],[-14.7,-224.6],[-15.3,-228.5],[-15.8,-232.4],[-16.4,-236.4],[-17,-240.3],[-17.6,-244.2],[-18.2,-248.1],[-18.8,-252.1],[-19.4,-256],[-20,-259.9],[-20.6,-263.8],[-21.2,-267.7],[-21.8,-271.7],[-22.4,-275.6],[-23,-279.5],[-23.6,-283.4],[-24.2,-287.4],[-24.8,-291.3],[-25.4,-295.2],[-26,-299.1],[-26.7,-303],[-27.3,-307],[-27.9,-310.9],[-28.5,-314.8],[-29.2,-318.7],[-29.8,-322.7],[-30.4,-326.6],[-31,-330.6],[-31.7,-334.6],[-32.3,-338.5],[-32.9,-342.5],[-33.6,-346.4],[-34.2,-350.4],[-34.8,-354.3],[-35.5,-358.3],[-36.1,-362.2],[-36.8,-366.2],[-37.4,-370.1],[-38.1,-374.1],[-38.7,-378],[-39.4,-382],[-40.1,-385.9],[-40.7,-389.9],[-41.4,-393.8],[-42,-397.8],[-42.7,-401.7],[-43.4,-405.7],[-44,-409.6],[-44.7,-413.6],[-45.4,-417.5],[-46.1,-421.5],[-46.7,-425.4],[-47.4,-429.3],[-48.1,-433.3],[-48.8,-437.3],[-49.4,-441.2],[-50.1,-445.2],[-50.8,-449.2],[-51.4,-453.1],[-52.1,-457.1],[-52.8,-461.1],[-53.4,-465],[-54.1,-469],[-54.8,-473],[-55.4,-477],[-56.1,-480.9],[-56.8,-484.9],[-57.4,-488.9],[-58.1,-492.8],[-58.8,-496.8],[-59.4,-500.8],[-60.1,-504.7],[-60.7,-508.7],[-61.4,-512.7],[-62,-516.7],[-62.7,-520.6],[-63.3,-524.6],[-64,-528.6],[-64.6,-532.6],[-65.3,-536.5],[-65.9,-540.5],[-66.6,-544.5],[-67.2,-548.4],[-67.9,-552.4],[-68.5,-556.4],[-69.2,-560.4],[-69.8,-564.3],[-70.5,-568.3],[-71.2,-572.3],[-71.8,-576.2],[-72.5,-580.2],[-73.1,-584.2],[-73.8,-588.1],[-74.5,-592.1],[-75.1,-596.1],[-75.8,-600.1],[-76.5,-604],[-77.2,-608],[-77.9,-611.9],[-78.6,-615.9],[-79.3,-619.9],[-80.1,-623.8],[-80.8,-627.8],[-81.5,-631.7],[-82.2,-635.7],[-82.9,-639.7],[-83.5,-643.6],[-84.2,-647.6],[-84.9,-651.6],[-85.6,-655.5],[-86.2,-659.4],[-86.9,-663.3],[-87.6,-667.3],[-88.3,-671.2],[-88.9,-675.1],[-89.6,-679],[-90.3,-682.9],[-90.9,-686.9],[-91.5,-690.8],[-92.2,-694.7],[-92.8,-698.6],[-93.5,-702.6],[-94.1,-706.5],[-94.8,-710.4],[-95.4,-714.3],[-96.1,-718.3],[-96.7,-722.2],[-97.4,-726.1],[-98,-730],[-98.7,-734],[-99.3,-737.9],[-99.9,-741.8],[-100.6,-745.7],[-101.2,-749.7],[-101.9,-753.6],[-102.5,-757.5],[-103.2,-761.5],[-103.8,-765.4],[-104.5,-769.3],[-105.1,-773.2],[-105.8,-777.2],[-106.4,-781.1],[-107.1,-785],[-107.7,-788.9],[-108.3,-792.9],[-109,-796.8],[-109.6,-800.7],[-110.3,-804.6],[-110.9,-808.6],[-111.6,-812.5],[-112.2,-816.4],[-112.9,-820.3],[-113.5,-824.3],[-114.2,-828.2],[-114.8,-832.1],[-115.5,-836],[-116.1,-840],[-116.8,-843.9],[-117.4,-847.8],[-118.1,-851.7],[-118.7,-855.7],[-119.4,-859.6],[-120,-863.5],[-120.7,-867.4],[-121.3,-871.4],[-122,-875.3],[-122.6,-879.3],[-123.3,-883.2],[-124,-887.1],[-124.6,-891.1],[-125.3,-895],[-125.9,-899],[-126.6,-902.9],[-127.3,-906.9],[-127.9,-910.8],[-128.6,-914.8],[-129.2,-918.7],[-129.9,-922.7],[-130.6,-926.6],[-131.2,-930.6],[-131.9,-934.5],[-132.5,-938.5],[-133.2,-942.4],[-133.8,-946.3],[-134.5,-950.3],[-135.1,-954.2],[-135.8,-958.2],[-136.5,-962.1],[-137.1,-966.1],[-137.8,-970],[-138.4,-974],[-139.1,-977.9],[-139.7,-981.9],[-140.4,-985.8],[-141,-989.8],[-141.7,-993.7],[-142.3,-997.7],[-143,-1001.6],[-143.7,-1005.6],[-144.3,-1009.5],[-144.9,-1013.5],[-145.6,-1017.4],[-146.2,-1021.3],[-146.9,-1025.3],[-147.5,-1029.2],[-148.2,-1033.2],[-148.8,-1037.1],[-149.5,-1041.1],[-150.1,-1045],[-150.8,-1049],[-151.4,-1052.9],[-152,-1056.9],[-152.7,-1060.8],[-153.3,-1064.8],[-154,-1068.7],[-154.6,-1072.7],[-155.2,-1076.6],[-155.9,-1080.6],[-156.5,-1084.5],[-157.2,-1088.5],[-157.8,-1092.4],[-158.4,-1096.4],[-159.1,-1100.3],[-159.7,-1104.3],[-160.3,-1108.2],[-161,-1112.2],[-161.6,-1116.1],[-162.2,-1120.1],[-162.9,-1124],[-163.5,-1128],[-164.2,-1131.9],[-164.8,-1135.9],[-165.5,-1139.8],[-166.1,-1143.8],[-166.8,-1147.7],[-167.4,-1151.7],[-168.1,-1155.6],[-168.7,-1159.6],[-169.4,-1163.5],[-170,-1167.5],[-170.7,-1171.4],[-171.4,-1175.4],[-172,-1179.3],[-172.7,-1183.2],[-173.4,-1187.2],[-174,-1191.1],[-174.7,-1195.1],[-175.4,-1199],[-176,-1203],[-176.7,-1206.9],[-177.3,-1210.9],[-178,-1214.8],[-178.6,-1218.8],[-179.3,-1222.7],[-180,-1226.7],[-180.6,-1230.6],[-181.2,-1234.6],[-181.8,-1238.5],[-182.4,-1242.5],[-183,-1246.4],[-183.6,-1250.4],[-184.3,-1254.3],[-184.9,-1258.3],[-185.5,-1262.2],[-186.2,-1266.2],[-186.8,-1270.1],[-187.5,-1274.1],[-188.2,-1278],[-188.9,-1281.9],[-189.6,-1285.9],[-190.3,-1289.8],[-190.9,-1293.8],[-191.6,-1297.7],[-192.3,-1301.6],[-193,-1305.6],[-193.6,-1309.5],[-194.3,-1313.5],[-195,-1317.4],[-195.7,-1321.4],[-196.4,-1325.3],[-197,-1329.2],[-197.7,-1333.2],[-198.4,-1337.1],[-199,-1341.1],[-199.7,-1345],[-200.4,-1349],[-201.1,-1352.9],[-201.7,-1356.8],[-202.4,-1360.8],[-203.1,-1364.7],[-203.8,-1368.7],[-204.4,-1372.6],[-205.1,-1376.6],[-205.8,-1380.5],[-206.5,-1384.4],[-207.1,-1388.4],[-207.8,-1392.3],[-208.4,-1396.3],[-209.1,-1400.2],[-209.7,-1404.2],[-210.4,-1408.1],[-211,-1412.1],[-211.7,-1416],[-212.4,-1420],[-213,-1423.9],[-213.7,-1427.8],[-214.3,-1431.8],[-215,-1435.7],[-215.6,-1439.7],[-216.3,-1443.6],[-216.9,-1447.6],[-217.6,-1451.5],[-218.2,-1455.5],[-218.9,-1459.4],[-219.6,-1463.4],[-220.2,-1467.3],[-220.8,-1471.3],[-221.5,-1475.2],[-222.1,-1479.2],[-222.7,-1483.1],[-223.4,-1487.1],[-224,-1491],[-224.6,-1495],[-225.3,-1498.9],[-225.9,-1502.9],[-226.6,-1506.8],[-227.2,-1510.8],[-227.8,-1514.7],[-228.5,-1518.6],[-229.1,-1522.6],[-229.7,-1526.5],[-230.4,-1530.5],[-231,-1534.4],[-231.6,-1538.4]]},lat:{"0E":{in:[[13.1,-.5],[19.8,.9],[28.7,5.4],[32.9,14.1]],out:[[11.6,4.8],[20.6,9.7],[32.9,14.1]],uno:1,w:6,k:"residential",Lin:45,inv:[[[13.1,-.5],[19.8,.9],[28.7,5.4],[32.9,14.1],[-23.8,55.1],[-45.4,63.2]],[[13.1,-.5],[19.8,.9],[28.7,5.4],[32.9,14.1],[59.6,164.8]]],outv:[[[11.6,4.8],[20.6,9.7],[32.9,14.1],[20.9,-39.3],[14.3,-44.6]],[[11.6,4.8],[20.6,9.7],[32.9,14.1],[59.6,164.8]],[[11.6,4.8],[20.6,9.7],[32.9,14.1],[45.4,3.9]]]},"0W":{in:[[-24.9,16.1],[-38.6,23.2],[-46.5,44.5],[-47.2,52.7]],out:[[-24.9,16.1],[-38.6,23.2],[-46.5,44.5],[-47.2,52.7]],uno:0,w:5,k:"living_street",Lin:59},"1E":{in:[[-14.4,-311.8],[8.2,-306]],out:[[-14.4,-311.8],[8.2,-306]],uno:0,w:6,k:"residential",Lin:31,inv:[[[-14.4,-311.8],[8.2,-306],[3.3,-202.8]],[[-14.4,-311.8],[8.2,-306],[19,-431.9]]],outv:[[[-14.4,-311.8],[8.2,-306],[3.3,-202.8]],[[-14.4,-311.8],[8.2,-306],[19,-431.9]]]},"1W":{in:[[-42.9,-319],[-117.2,-322.9],[-278.5,-328.1]],out:[[-42.9,-319],[-117.2,-322.9],[-278.5,-328.1]],uno:0,w:6,k:"residential",Lin:700},"2E":{in:[[-34.6,-434.2],[9.5,-447.6]],out:[[-34.2,-432.3],[11.4,-431.2]],uno:1,w:8,k:"tertiary",Lin:52,inv:[[[-34.6,-434.2],[9.5,-447.6],[67.4,-444.5]],[[-34.6,-434.2],[9.5,-447.6],[.6,-582.9]]],outv:[[[-34.2,-432.3],[11.4,-431.2],[55.2,-438.3]]]},"2W":{in:null,out:[[-61.5,-431.3],[-133.9,-421.2],[-291.2,-395.4]],uno:1,w:6,k:"residential",Lin:0},"3E":{in:[[-71.2,-651.8],[7.7,-673.3],[172.9,-723.8]],out:[[-71.2,-651.8],[7.7,-673.3],[172.9,-723.8]],uno:0,w:8,k:"tertiary",Lin:718},"3W":{in:null,out:[[-98.3,-650.1],[-169.3,-640.1],[-326.1,-614.6]],uno:1,w:6,k:"residential",Lin:0},"4W":{in:null,out:[[-134.5,-868.2],[-360.6,-831.1]],uno:1,w:6,k:"residential",Lin:0}},acc:[{s:-127.1,k:"service",w:4.6,way:"912655176",ent:[[13.5,-126.1],[18.1,-126.2],[22.6,-126.3],[27.2,-126.4],[31.7,-126.5],[36.3,-126.6],[40.8,-126.7],[44.6,-127.1],[44.4,-123.9],[44.6,-119.9],[45,-115.8],[45.1,-111.5],[45.4,-107.3],[45.6,-103.3],[45.9,-99.2],[46.1,-95.2],[46.3,-91.4],[46.6,-87.6],[47,-83.7]],sal:[[13.5,-128.5],[18,-128.6],[22.6,-128.7],[27.1,-128.9],[31.7,-129],[36.2,-129.2],[40.8,-129.3],[46.1,-129.2],[46.7,-124],[46.9,-120.1],[47.3,-115.9],[47.4,-111.6],[47.7,-107.4],[47.9,-103.4],[48.2,-99.3],[48.4,-95.3],[48.6,-91.5],[48.9,-87.8],[49.3,-83.9]]},{s:-81.3,k:"residential",w:6,way:"701093233",ent:[[13.4,-83.5],[17.8,-83.4],[22.1,-83.2],[26.4,-83.1],[30.8,-82.9],[35.1,-82.8],[39.4,-82.6],[43.7,-82.5],[48.1,-82.3],[52.4,-82.6],[56.5,-82.8],[60.7,-83.1],[64.9,-83.4],[69,-83.6],[73.2,-83.9],[77.3,-84.1],[81.5,-84.4],[85.7,-84.6],[89.8,-84.9],[94,-85.1],[98.1,-85.4],[102.3,-85.6],[106.5,-85.9],[110.6,-86.1],[114.8,-86.3],[118.9,-86.5],[123.1,-86.6],[127.3,-86.8],[131.4,-87]],sal:[[13.6,-86.5],[17.9,-86.3],[22.2,-86.2],[26.5,-86.1],[30.9,-85.9],[35.2,-85.8],[39.5,-85.6],[43.8,-85.5],[48.1,-85.3],[52.2,-85.6],[56.4,-85.8],[60.5,-86.1],[64.7,-86.3],[68.8,-86.5],[73,-86.7],[77.2,-86.9],[81.3,-87.1],[85.5,-87.3],[89.6,-87.5],[93.8,-87.7],[98,-87.8],[102.1,-88],[106.3,-88.2],[110.4,-88.4],[114.6,-88.5],[118.8,-88.7],[122.9,-88.9],[127.1,-89],[131.3,-89.2]]},{s:125.6,k:"residential",w:6,way:"498403937",ent:[[14.1,121.6],[17.5,119.1],[20.8,116.7],[24.1,114.4],[27.4,112.1],[30.8,109.6],[34.2,107.2],[37.5,104.7],[40.9,102.1],[44.2,99.6],[47.5,97.1],[50.8,94.7],[54.2,92.8],[57.5,91.2],[60.9,89.7],[64.2,88.2],[67.7,86.8],[71.3,85.3],[74.8,83.8],[78.4,82.3],[81.9,80.4],[85.4,78.3],[88.9,76.2],[92.5,74.1],[96,72.3],[99.6,70.5],[103.1,68.1],[106.7,65.6],[110.2,63.5],[113.7,61.4],[117.3,59.2],[120.8,57.3]],sal:[[12.4,119.1],[15.7,116.7],[19,114.4],[22.4,112],[25.7,109.6],[29.1,107.2],[32.4,104.7],[35.8,102.1],[39.1,99.6],[42.4,97.1],[45.7,94.7],[49.1,92.8],[52.4,91.1],[55.8,89.5],[59.1,88],[62.7,86.5],[66.2,85],[69.7,83.5],[73.3,82],[76.8,79.9],[80.3,77.8],[83.9,75.7],[87.4,73.6],[91,71.9],[94.5,70.1],[98.1,67.5],[101.6,65.1],[105.2,63],[108.7,60.9],[112.2,58.7],[115.7,56.9],[119.3,55.2]]},{s:183.1,k:"unclassified",w:6.5,way:"498952658",ent:[[11.9,201.3],[12.7,205.3],[13.5,209.3],[14.3,213.3],[15.1,217.4],[15.9,221.2],[16.7,225.1],[17.5,229.2],[18.3,233.3],[19,237.3],[19.8,241.1],[20.7,245],[21.5,249.1],[22.3,253],[23.1,257],[23.9,260.9],[24.7,264.9],[25.5,269],[26.4,272.9],[27.2,276.9],[28,280.8],[28.8,284.9],[29.6,288.8],[30.4,292.8],[31.2,296.7],[32.1,300.6]],sal:[[15.1,200.7],[15.9,204.6],[16.7,208.7],[17.5,212.7],[18.3,216.7],[19.1,220.6],[19.9,224.5],[20.7,228.6],[21.5,232.7],[22.2,236.7],[23,240.5],[23.8,244.4],[24.7,248.4],[25.5,252.4],[26.3,256.3],[27.1,260.3],[27.9,264.3],[28.7,268.3],[29.5,272.3],[30.4,276.2],[31.2,280.2],[32,284.2],[32.8,288.2],[33.6,292.1],[34.4,296.1],[35.2,299.9]]},{s:489,k:"residential",w:6,way:"709381073",ent:[[13.4,484.2],[16.8,481.7],[20.1,479.2],[23.3,476.8],[26.6,474.3],[29.9,471.8],[33.2,469.3],[36.5,466.8],[39.8,464.3],[43.1,461.9],[46.4,459.4],[49.7,456.8],[53,454.4],[56.3,451.9],[59.6,449.4]],sal:null},{s:603.5,k:"residential",w:6,way:"319495415",ent:null,sal:[[13.5,601.6],[17.4,600.1],[21.2,598.7],[25,597.2],[28.9,595.7],[32.7,594.3],[36.5,592.8],[40.3,591.3],[44.2,589.9],[48.1,588.5],[51.9,587.2],[55.7,585.9],[59.6,584.3],[63.4,582.6],[67.3,581],[71.1,579.6],[75,578.1],[78.8,576.7],[82.6,575.2],[86.4,573.8],[90.3,572.3],[94.1,570.8],[98,569.4],[101.8,568.2],[105.7,567],[109.5,565.8],[113.3,564],[117.2,562.2],[121,560.9],[124.9,559.8],[128.7,558.6],[132.5,557],[136.4,555],[140.2,553.4],[144.1,552.3],[147.9,551.1],[151.8,550.1]]},{s:1057,k:"residential",w:6,way:"418862626",ent:[[13.5,1058.2],[17.6,1058],[21.6,1057.9],[25.6,1057.7],[29.6,1057.5],[33.7,1057.4],[37.7,1057.2],[41.7,1057.1],[45.7,1056.9],[49.8,1056.8],[53.8,1056.6],[57.8,1056.5],[61.9,1056.3],[65.9,1056.2],[69.9,1056.1],[73.9,1055.9],[78,1055.8],[82,1055.7],[86,1055.5],[90,1055.4],[94.1,1055.3],[98.1,1055.2],[102.1,1055],[106.1,1054.9],[110.2,1054.8],[114.2,1054.7],[118.2,1054.6],[122.2,1054.4],[126.3,1054.3],[130.3,1054.2],[134.3,1054.1],[138.3,1054],[142.4,1053.8],[146.4,1053.6],[150.4,1053.4],[154.4,1053.2],[158.5,1053]],sal:[[13.4,1055.2],[17.5,1055.1],[21.5,1055],[25.5,1054.8],[29.5,1054.7],[33.6,1054.6],[37.6,1054.4],[41.6,1054.3],[45.6,1054.2],[49.7,1054],[53.7,1053.9],[57.7,1053.7],[61.7,1053.6],[65.7,1053.4],[69.8,1053.3],[73.8,1053.1],[77.8,1052.9],[81.8,1052.8],[85.9,1052.6],[89.9,1052.4],[93.9,1052.3],[97.9,1052.1],[102,1051.9],[106,1051.7],[110,1051.5],[114.1,1051.3],[118.1,1051.1],[122.1,1050.9],[126.1,1050.7],[130.2,1050.5],[134.2,1050.3],[138.2,1050.1],[142.2,1049.9],[146.3,1049.8],[150.3,1049.6],[154.3,1049.5],[158.4,1049.4]]},{s:1107.7,k:"service",w:4.6,way:"912655173",ent:null,sal:[[13.5,1107.5],[17.5,1107.3],[21.6,1107.2],[25.7,1107.1],[29.7,1107],[33.8,1106.9],[37.9,1106.8],[41.9,1106.7],[46,1106.6],[50,1106.5],[54.1,1106.4],[58.2,1106.3],[62.2,1106.2],[66.3,1106],[70.3,1105.9],[74.4,1105.8],[78.5,1105.7],[82.5,1105.6],[86.6,1105.5],[90.7,1105.4],[94.7,1105.3],[98.8,1105.2],[102.8,1105],[106.9,1104.9],[111,1104.8],[115,1104.7],[119.1,1104.6]]},{s:1137.4,k:"service",w:4.6,way:"912655171",ent:null,sal:[[13.5,1137.4],[17.5,1137.2],[21.6,1137.1],[25.6,1136.9],[29.6,1136.8],[33.7,1136.6],[37.7,1136.5],[41.7,1136.3],[45.8,1136.2],[49.8,1136],[53.8,1135.8],[57.9,1135.7],[61.9,1135.5],[65.9,1135.4],[70,1135.2],[74,1135.1]]},{s:1282.6,k:"service",w:4.6,way:"912655166",ent:[[13.5,1283.9],[17.6,1284],[21.7,1284.1],[25.8,1284.2],[29.9,1284.3],[34,1284.3],[38.1,1284.4],[42.2,1284.5],[46.3,1284.5],[50.7,1284.6],[54.7,1282.6],[58.3,1280.6],[62.1,1278.5],[65.8,1276.3],[69.5,1274.2],[73.2,1272.2],[76.9,1270.1]],sal:[[13.5,1281.7],[17.6,1281.8],[21.7,1281.9],[25.8,1282],[29.9,1282.1],[34,1282.2],[38.1,1282.3],[42.2,1282.3],[46.3,1282.4],[50.1,1282.5],[53.5,1280.7],[57.2,1278.6],[60.9,1276.4],[64.7,1274.3],[68.4,1272.3],[72.1,1270.2],[75.8,1268]]},{s:1302.1,k:"service",w:4.6,way:"912655189",ent:[[13.6,1302.7],[17.8,1302.2],[22,1301.8],[26.1,1301.4],[30.3,1300.9],[34.5,1300.5],[38.7,1300.1],[42.9,1299.6],[47,1299.2],[51.2,1298.7],[55.4,1298.3],[59.6,1297.9],[63.8,1297.4],[67.9,1297],[72.8,1296.2],[73.7,1291.8],[74.3,1288.1],[75,1284.2],[75.6,1280.5],[76.3,1276.5],[77,1272.4],[77.6,1268.3],[78.3,1264.5],[79,1260.9],[79.6,1256.8],[80.3,1252.8],[81,1248.4],[81.7,1243.5],[82.3,1239.3]],sal:[[13.4,1300.4],[17.5,1300],[21.7,1299.5],[25.9,1299.1],[30.1,1298.6],[34.3,1298.2],[38.4,1297.8],[42.6,1297.3],[46.8,1296.9],[51,1296.4],[55.2,1296],[59.3,1295.5],[63.5,1295.1],[67.7,1294.7],[71.2,1294.5],[71.5,1291.5],[72.1,1287.7],[72.7,1283.9],[73.3,1280.2],[74,1276.1],[74.7,1272.1],[75.3,1268],[76,1264.2],[76.7,1260.5],[77.4,1256.4],[78.1,1252.4],[78.8,1248],[79.4,1243.1],[80,1238.9]]},{s:1334.3,k:"service",w:4.6,way:"912655188",ent:[[13.5,1335.4],[17.7,1335.3],[21.9,1335.2],[26,1335.1],[30.2,1335],[34.4,1334.9],[38.6,1334.9],[42.8,1334.8],[46.9,1334.7],[51.1,1334.6],[55.3,1334.5],[60.2,1334.1],[61.1,1329.6],[61.7,1325.3],[62.3,1320.7],[62.9,1316.3]],sal:[[13.5,1333.1],[17.6,1333],[21.8,1332.9],[26,1332.9],[30.2,1332.8],[34.3,1332.7],[38.5,1332.6],[42.7,1332.6],[46.9,1332.5],[51.1,1332.4],[55.2,1332.4],[58.6,1332.6],[58.8,1329.3],[59.5,1325],[60.1,1320.4],[60.6,1316]]}],calles:[{k:"tertiary",w:8,p:[[36.9,-1385.3],[31.2,-1375.2],[29.4,-1302.2],[24.8,-1286.4],[16.2,-1272.3],[4.9,-1259.4],[-17.4,-1246.8],[-132.3,-1231.5]],u:1},{k:"secondary",w:9,p:[[-228.3,-1216.5],[-437.8,-1191.3],[-568.9,-1179.1],[-622.7,-1169.4]],u:1},{k:"primary_link",w:5.5,p:[[-194,-1260.7],[-204,-1236.5],[-213.6,-1224.4]],u:1},{k:"secondary",w:9,p:[[-128,-1219.3],[-17.2,-1233.2],[2.2,-1241.3],[19.6,-1253.5],[32.5,-1268.2],[40.3,-1284.6],[45.4,-1301.5],[46.4,-1324.1],[40.2,-1474.7],[35.2,-1490.5]],u:1},{k:"primary_link",w:5.5,p:[[-161.1,-1172.6],[-154.9,-1189.8],[-141.8,-1205.2]],u:1},{k:"secondary",w:9,p:[[35.2,-1490.5],[33.2,-1475],[39.7,-1324.1],[38.7,-1302.7],[26.8,-1271.9],[15,-1258.5],[-1.1,-1247.2],[-19,-1239.7],[-128.7,-1226]],u:1},{k:"secondary",w:9,p:[[-622.7,-1169.4],[-597.3,-1168.1],[-577,-1170.1],[-227.5,-1209.9]],u:1},{k:"tertiary",w:8,p:[[-132.3,-1231.5],[-217.5,-1224.2]],u:1},{k:"tertiary",w:8,p:[[-528.2,-1175.2],[-493.7,-1169.3],[-416,-1178.7],[-200.7,-1198.6],[-185.6,-1203.4],[-167,-1205.3]],u:1},{k:"tertiary",w:8,p:[[382.1,-315],[423.2,-310.3],[522.5,-306.9],[587.7,-302],[608.9,-296.2],[624.6,-288.5],[635.6,-271.5],[641.2,-256.9],[643.6,-255.6],[719,-238.6],[766.3,-166.3]],u:1},{k:"tertiary",w:8,p:[[66.9,-439.6],[88.6,-431.9],[210.7,-375.4],[311.2,-332.2],[382.1,-315]],u:1},{k:"secondary",w:9,p:[[-1468.6,-1077.6],[-1442.6,-1078.7],[-1375.2,-1088],[-1135.1,-1114.4],[-942.5,-1132.9],[-622.7,-1169.4]],u:0},{k:"tertiary",w:8,p:[[55.2,-438.3],[66.9,-439.6]],u:1},{k:"tertiary",w:8,p:[[67.4,-444.5],[9.5,-447.6]],u:1},{k:"tertiary",w:8,p:[[-40.6,-432.4],[11.4,-431.2]],u:1},{k:"residential",w:6,p:[[-66.2,-596.9],[83.6,-566.5],[141.6,-557.7],[207.7,-551.5],[280.3,-550.8],[369.6,-567.1],[417.9,-583.7],[538.1,-631.7]],u:1},{k:"residential",w:6,p:[[-45.4,63.2],[-23.8,55.1],[32.9,14.1]],u:1},{k:"residential",w:6,p:[[45.4,3.9],[125.3,-59.1],[231.3,-154.2],[235.3,-163.1],[250.5,-178],[330.6,-250.7],[360.7,-284.3],[382.1,-315]],u:0},{k:"tertiary",w:8,p:[[98.7,475.8],[245.2,531.6],[305.2,557.1],[364.5,598.9]],u:0},{k:"tertiary",w:8,p:[[-194.1,172.1],[-172.4,194.9],[-117.2,266.2],[-7.1,390.6],[65.9,456.8]],u:0},{k:"residential",w:6,p:[[107.1,239.3],[59.6,164.8],[32.9,14.1],[20.9,-39.3],[14.3,-44.6]],u:0},{k:"tertiary",w:8,p:[[-203.2,160],[-194.1,172.1]],u:0},{k:"tertiary_link",w:5.5,p:[[-132.3,-1231.5],[-128.3,-1206.7]],u:1},{k:"residential",w:6,p:[[-113.8,-871.6],[-128.1,-869.2]],u:0},{k:"tertiary_link",w:5.5,p:[[-214.1,-1197.6],[-217.5,-1224.2]],u:1},{k:"tertiary",w:8,p:[[562,-919.2],[535.5,-861],[522.6,-841.1],[504.9,-828.7],[470.6,-813.4],[7.7,-673.3],[-76.8,-650.3]],u:0},{k:"residential",w:6,p:[[-1.9,-619.6],[9.5,-447.6]],u:0},{k:"residential",w:6,p:[[-21.6,-313.7],[-35.6,-319.9]],u:0},{k:"residential",w:6,p:[[-152,125.1],[-144.1,136.6]],u:1},{k:"tertiary",w:8,p:[[-217.5,-1224.2],[-427.9,-1202.3],[-496.1,-1192.9],[-519.8,-1183.9]],u:1},{k:"primary_link",w:5.5,p:[[-200.7,-1198.6],[-188.2,-1189.3],[-181.5,-1179.1]],u:1},{k:"primary_link",w:5.5,p:[[-143.5,-1230.6],[-159.8,-1240.4],[-175.4,-1256.3]],u:1},{k:"residential",w:6,p:[[-120,-904.9],[168.4,-895.9],[241,-898],[349.9,-895.5],[406.8,-886.4]],u:0},{k:"residential",w:6,p:[[-103.2,-904.4],[29.3,-627.2]],u:0},{k:"residential",w:6,p:[[-67.8,-830.7],[97.7,-898.3]],u:0},{k:"residential",w:6,p:[[-28.8,-749.8],[448.7,-899.4]],u:0},{k:"residential",w:6,p:[[142.9,-804.3],[172.9,-723.8]],u:0},{k:"residential",w:6,p:[[309,497.4],[396.6,564.6]],u:0},{k:"residential",w:6,p:[[495.3,145.4],[475.1,174.2],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[336,262.5],[384.9,231.7],[404.3,209.8],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[116,-51.5],[291.1,54],[350.2,75.5],[453.5,104.8]],u:0},{k:"residential",w:6,p:[[495.3,145.4],[500,138.4],[500.1,130.8],[496.2,123.6],[462.3,106.3],[453.5,104.8]],u:1},{k:"residential",w:6,p:[[495.5,138.9],[511.6,138.5],[520,135.2]],u:0},{k:"residential",w:6,p:[[171.5,-99.5],[296.4,-72.1],[352.5,-63.4],[405.9,-57.8],[553.8,-34.4]],u:0},{k:"residential",w:6,p:[[387.8,85.4],[378.8,120.2],[377.5,152.3],[361.4,184.4],[322.1,170.1],[296.4,222.1]],u:0},{k:"residential",w:6,p:[[130.3,215.9],[162.8,213.3],[255,149.6],[273.9,149.2],[332.4,109],[350.2,75.5]],u:0},{k:"residential",w:6,p:[[-143.4,484.9],[107.1,239.3],[291.1,54],[398.3,-58.6]],u:0},{k:"track",w:3.2,p:[[-272,514.4],[-267.1,492.7],[-250.4,465.6],[-218.1,439.2],[-181.4,434.2],[-126.5,468.4]],u:0},{k:"track",w:3.2,p:[[-143.4,484.9],[-131.3,541],[-51.2,560.4]],u:0},{k:"residential",w:6,p:[[93.5,76.3],[93.5,76.3]],u:0},{k:"residential",w:6,p:[[122.3,176.5],[122.3,176.5]],u:0},{k:"residential",w:6,p:[[143.6,37],[143.6,37]],u:0},{k:"residential",w:6,p:[[219.1,9.5],[208.6,35],[171.6,60.3],[159.2,83.4],[144.1,95.7],[122.2,92.3],[97.8,73.3]],u:0},{k:"residential",w:6,p:[[145.7,18.7],[139.7,7.4],[119.3,-1.3],[96.6,19.6],[100.7,42.4],[92.9,60.6]],u:0},{k:"residential",w:6,p:[[84.1,72.6],[93.5,156.6],[108.3,166.4]],u:0},{k:"residential",w:6,p:[[125.4,162.9],[185.5,113.8],[193.8,90.7],[217.9,74.9],[221.8,46.4],[208.6,35]],u:0},{k:"residential",w:6,p:[[217.9,74.9],[233.3,67.8],[235.3,54.2],[221.8,46.4]],u:0},{k:"residential",w:6,p:[[166.3,-57.1],[190,-72.6],[227.8,-44.7],[265.8,-29.2],[294.4,-47.1],[311.4,-50.8]],u:0},{k:"residential",w:6,p:[[222,-68.4],[221.3,-48.6]],u:0},{k:"residential",w:6,p:[[219.1,9.5],[300.4,-23],[352.5,-63.4]],u:0},{k:"residential",w:6,p:[[393.6,86.9],[407.5,-9.5],[405.9,-57.8]],u:0},{k:"residential",w:6,p:[[405.9,-57.8],[413.1,-179.5],[420.6,-238.5]],u:1},{k:"residential",w:6,p:[[231.3,-154.2],[275.1,-104],[279.3,-101.5]],u:0},{k:"residential",w:6,p:[[250.5,-178],[349.6,-124.7],[353.1,-124.9]],u:0},{k:"residential",w:6,p:[[574.1,-219.4],[516.1,-227.8],[420.6,-238.5],[399.5,-238.7],[330.6,-250.7]],u:1},{k:"residential",w:6,p:[[409.6,-131.9],[516.1,-136.1],[553.8,-134.5]],u:0},{k:"residential",w:6,p:[[425.6,-341.5],[460.2,-360.1],[497.9,-384.5],[545,-398],[551.3,-397]],u:0},{k:"residential",w:6,p:[[448.7,-899.4],[560.9,-927.3]],u:0},{k:"residential",w:6,p:[[39.6,-609.2],[114,-604.4],[226.7,-605.3],[269.9,-602.1],[292.8,-608.4],[389.6,-659],[423.7,-682.2],[441.7,-690.8],[487.6,-697.8],[502.7,-705.3]],u:0},{k:"residential",w:6,p:[[538.1,-631.7],[502.7,-705.3],[479.2,-768.1],[470.6,-813.4],[398.7,-1087.6],[363.5,-1246.3],[357.6,-1266.5],[343.2,-1283.8],[312.6,-1327.2],[304.2,-1345],[294,-1379.4],[286.9,-1394.8],[275.9,-1409.5],[267.1,-1429.8],[262.8,-1467.7],[264.5,-1488.3],[272.3,-1510.9],[289,-1544.1],[329.3,-1639]],u:0},{k:"residential",w:6,p:[[-141.6,-1043.3],[7.6,-1062.1],[249.1,-1089.3],[385.6,-1141.9]],u:0},{k:"residential",w:6,p:[[-41.5,-902.7],[-66.2,-1052.8]],u:1},{k:"residential",w:6,p:[[7.6,-1062.1],[30.6,-900.6]],u:0},{k:"residential",w:6,p:[[76.4,-1070.1],[97.7,-898.3]],u:0},{k:"residential",w:6,p:[[148.9,-1078.3],[168.4,-895.9]],u:0},{k:"residential",w:6,p:[[199,-1084],[253.2,-838.6]],u:0},{k:"residential",w:6,p:[[285.3,-1103.2],[357,-870.9]],u:0},{k:"residential",w:6,p:[[293.9,-851.2],[321.4,-767.1]],u:0},{k:"residential",w:6,p:[[29.3,-627.2],[310,-707.4]],u:0},{k:"residential",w:6,p:[[308.5,-763.1],[313.1,-619.2]],u:0},{k:"residential",w:6,p:[[357,-870.9],[384.9,-787.7],[389.6,-659],[408.9,-626.1],[414.2,-611.4],[417.9,-583.7]],u:0},{k:"residential",w:6,p:[[535.5,-861],[561,-799.8],[552.1,-785.7],[498,-720.3]],u:0},{k:"residential",w:6,p:[[51,-1282.7],[69.9,-1274],[199,-1084]],u:0},{k:"residential",w:6,p:[[76.4,-1070.1],[90.1,-1084.8],[234.7,-1178.6],[354.5,-1270.2]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[278.6,-1100.7]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[67.1,-1476.8],[87.2,-1595.1],[116.9,-1718.2],[194,-1875.2]],u:0},{k:"residential",w:6,p:[[28.5,-1693.1],[102.8,-1662.2],[276,-1581.4],[299.2,-1567.2]],u:0},{k:"residential",w:6,p:[[71.8,-1468.7],[160.8,-1512.2],[267.3,-1584.6]],u:0},{k:"residential",w:6,p:[[160.8,-1512.2],[240.8,-1486.8],[251.4,-1480.7],[262.8,-1467.7]],u:0},{k:"residential",w:6,p:[[55.1,-1321.8],[120.4,-1383.6],[148.5,-1406.4],[159.1,-1412.7],[206,-1453.1],[240.8,-1486.8]],u:0},{k:"residential",w:6,p:[[69.9,-1274],[210.7,-1357.9],[222,-1370.2],[234.4,-1406.5],[267.1,-1429.8]],u:0},{k:"residential",w:6,p:[[206,-1453.1],[234.4,-1406.5]],u:0},{k:"residential",w:6,p:[[280.8,-1529],[307.1,-1471.2],[324.3,-1440.5],[329.9,-1436.2],[351.7,-1429.7],[390.9,-1414.3],[406.7,-1403.3],[441.7,-1332.4],[447.8,-1297.4],[452.3,-1210.7],[530,-1070.7],[557.3,-974.5],[560.5,-952.9],[562,-919.2]],u:0},{k:"residential",w:6,p:[[-232.1,-1588.3],[30.6,-1629.8]],u:0},{k:"residential",w:6,p:[[-129.7,-1767.4],[-85.9,-1502.5]],u:0},{k:"residential",w:6,p:[[14.1,-1627.2],[20.5,-1519.5],[16.9,-1513.2]],u:0},{k:"residential",w:6,p:[[16.8,-1593],[87.2,-1595.1]],u:0},{k:"residential",w:6,p:[[-116.2,-1682.2],[-58.8,-1697.1],[28,-1708.1]],u:0},{k:"residential",w:6,p:[[-295.9,-1972],[-278.3,-1947.2],[-270.5,-1930.6],[-268.4,-1919.9],[-240.6,-1750.8],[-249.3,-1699.5]],u:0},{k:"residential",w:6,p:[[284.5,-1672.4],[281.7,-1745.1],[283.6,-1764],[312.2,-1866.9],[340.7,-1953.1],[375.5,-1996],[381.5,-2028.4],[389.2,-2096.3]],u:0},{k:"residential",w:6,p:[[207.3,-1709.1],[244,-1694.8],[261.7,-1683.6],[284.5,-1672.4],[322.6,-1647.4],[329.3,-1639]],u:0},{k:"residential",w:6,p:[[242.1,-1667.5],[261.7,-1683.6]],u:0},{k:"residential",w:6,p:[[-368.2,-1899.2],[-354.1,-1791.5],[-316.8,-1575.5],[-301.2,-1472.6],[-303.2,-1442.2],[-299,-1428.1]],u:0},{k:"residential",w:6,p:[[-299,-1428.1],[-292.5,-1405.8]],u:0},{k:"residential",w:6,p:[[-420.2,-1506.5],[-392,-1535.9],[-366.6,-1551.7],[-250.5,-1607]],u:0},{k:"residential",w:6,p:[[-408.8,-1646.9],[-364.6,-1670.8],[-334.8,-1682.7],[-265,-1695.6]],u:0},{k:"residential",w:6,p:[[-605.4,-2079.4],[-565,-1983.8],[-476.4,-1792.9],[-459.2,-1762.4],[-421.1,-1668.9],[-408.8,-1646.9],[-366.6,-1551.7]],u:0},{k:"residential",w:6,p:[[-405.4,-1764.5],[-390,-1723.7],[-364.6,-1670.8]],u:0},{k:"residential",w:6,p:[[-117.5,-317.8],[-258.7,-1193.5]],u:1},{k:"residential",w:6,p:[[-328.9,-1186.9],[-187.5,-320.1]],u:1},{k:"residential",w:6,p:[[-280.1,-333.7],[-291.2,-395.4],[-416,-1178.7]],u:1},{k:"residential",w:6,p:[[-507.7,-1170.5],[-369.5,-325.1]],u:1},{k:"residential",w:6,p:[[-469.3,-366.1],[-597.3,-1168.1]],u:1},{k:"residential",w:6,p:[[-688.6,-1161.1],[-575.2,-461],[-559,-352.8],[-561.2,-343.9]],u:1},{k:"residential",w:6,p:[[-128.1,-869.2],[-885.8,-745.3]],u:1},{k:"residential",w:6,p:[[-239.4,-1073.9],[-928.8,-962.4]],u:1},{k:"residential",w:6,p:[[-913,-852.2],[-221.8,-964.9]],u:1},{k:"residential",w:6,p:[[-867.3,-640.1],[-110.9,-759.8]],u:1},{k:"residential",w:6,p:[[-93.2,-650.8],[-169.3,-640.1],[-858.4,-528.2]],u:1},{k:"residential",w:6,p:[[-831.9,-420.8],[-668.2,-445.8],[-74.7,-542.9]],u:1},{k:"residential",w:6,p:[[-55.2,-432.2],[-133.9,-421.2],[-559,-352.8],[-593.8,-345.7]],u:1},{k:"residential",w:6,p:[[-561.2,-343.9],[-568.1,-292.5],[-573.8,-214.1],[-579.7,-170.5],[-628.9,76.5]],u:0},{k:"residential",w:6,p:[[-674.7,-293.1],[-568.1,-292.5]],u:0},{k:"residential",w:6,p:[[-682.6,-254.3],[-571,-252.5]],u:0},{k:"residential",w:6,p:[[-690.4,-216.1],[-573.8,-214.1]],u:0},{k:"residential",w:6,p:[[-698.8,-174.8],[-579.7,-170.5]],u:0},{k:"residential",w:6,p:[[-728,-108.1],[-598,-81.8]],u:0},{k:"residential",w:6,p:[[-618.4,18.3],[-749.9,-9.2]],u:0},{k:"residential",w:6,p:[[-626.2,61.2],[-757.6,32.9]],u:0},{k:"residential",w:6,p:[[-258.6,-161.6],[-210.4,-160.6],[-169.3,-164.5],[-87.2,-168.3],[-11.7,-167.9]],u:0},{k:"residential",w:6,p:[[-11.7,-167.9],[-177.6,-51.1],[-247.9,-4.6]],u:0},{k:"residential",w:6,p:[[-258.6,-161.6],[-177.6,-51.1]],u:0},{k:"residential",w:6,p:[[-210.4,-160.6],[-181.8,-125.2],[-144.6,-74.4]],u:0},{k:"residential",w:6,p:[[-87.2,-168.3],[-138.6,-129.3]],u:0},{k:"residential",w:6,p:[[-169.3,-164.5],[-149.6,-143.7],[-122.3,-109.9],[-113.5,-95.8]],u:0},{k:"residential",w:6,p:[[-262.4,-41.7],[-201,-85]],u:0},{k:"residential",w:6,p:[[-158.7,106.8],[-238.6,-9.8],[-318.2,-120.6],[-334.7,-120.4]],u:1},{k:"residential",w:6,p:[[-334.7,-120.4],[-247.9,-4.6],[-166.4,111.7]],u:1},{k:"residential",w:6,p:[[-454.3,-119.6],[-465.4,-87],[-417.3,-19.7]],u:0},{k:"residential",w:6,p:[[-451.2,3],[-362.3,132.1]],u:0},{k:"track",w:3.2,p:[[-566.3,-170.5],[-576,-101]],u:0},{k:"residential",w:6,p:[[-341,232.2],[-158.7,106.8]],u:0},{k:"residential",w:6,p:[[-372.1,188],[-189.6,60.4]],u:0},{k:"residential",w:6,p:[[-395.4,155],[-252.2,56.1]],u:0},{k:"residential",w:6,p:[[-383.9,100.7],[-275.1,23.5]],u:0},{k:"residential",w:6,p:[[-406,68.7],[-296.9,-7.7]],u:0},{k:"residential",w:6,p:[[-427.8,37],[-278.9,-64.9]],u:0},{k:"residential",w:6,p:[[-318.2,-38],[-229.6,88.4]],u:0},{k:"residential",w:6,p:[[-486.2,26.4],[-311.2,-90.6]],u:0},{k:"residential",w:6,p:[[83.6,-566.5],[67.4,-444.5]],u:0},{k:"residential",w:6,p:[[207.7,-551.5],[203.1,-445.4],[184.9,-388.1]],u:0},{k:"residential",w:6,p:[[315.5,-556.5],[348.2,-322.2]],u:0},{k:"residential",w:6,p:[[45.9,299.8],[65.9,321.5],[87.4,348.7]],u:0},{k:"residential",w:6,p:[[37.2,412.8],[59.4,396.4],[87.4,348.7],[126.6,321]],u:0},{k:"residential",w:6,p:[[35.7,360.6],[65.9,321.5],[108.9,292.7]],u:0},{k:"residential",w:6,p:[[5.7,-124.8],[125.3,-59.1]],u:0},{k:"unclassified",w:6.5,p:[[8.2,-306],[3.3,-202.8],[-2.5,-181.4]],u:0},{k:"residential",w:6,p:[[127.2,-1496.1],[135.3,-1447.6],[148.5,-1406.4]],u:0},{k:"residential",w:6,p:[[159.1,-1412.7],[199.4,-1351.7]],u:0},{k:"living_street",w:5,p:[[-12.5,13.8],[-19.6,14.2],[-38.6,23.2],[-46.5,44.5],[-47.2,52.7]],u:0},{k:"residential",w:6,p:[[-69.4,452.5],[-7.1,390.6]],u:0},{k:"residential",w:6,p:[[800.4,-26.9],[772,2.9],[717.5,113.5],[638.2,169.3],[460,306.4]],u:0},{k:"residential",w:6,p:[[279.3,-101.5],[305.3,-148.5]],u:0},{k:"residential",w:6,p:[[332.4,-298.9],[331.1,-295],[298.2,-262.7],[200.2,-186]],u:0},{k:"residential",w:6,p:[[317.1,-239.7],[310.1,-247.5]],u:0},{k:"residential",w:6,p:[[236,-334.5],[332.4,-298.9],[350.5,-294.4]],u:0},{k:"residential",w:6,p:[[225.8,-291.4],[244.6,-331.6]],u:0},{k:"residential",w:6,p:[[138.1,-604.6],[311.8,-656.6]],u:0},{k:"residential",w:6,p:[[289,-1544.1],[300.9,-1540.2],[313.9,-1540.9],[346.4,-1560.4],[367.1,-1565.7],[419.6,-1558.1],[462,-1561.4]],u:0},{k:"residential",w:6,p:[[-390,-1603.4],[-327.5,-1631.2]],u:0},{k:"residential",w:6,p:[[-420.2,-1506.5],[-439.2,-1499],[-459.9,-1494],[-562,-1485.4],[-605,-1485.1],[-708.5,-1471.2],[-744.5,-1469.4],[-793.4,-1459.2],[-993.2,-1440.9]],u:0},{k:"residential",w:6,p:[[-463.2,-1441.8],[-493.8,-1433.6],[-546.7,-1426.4],[-597.2,-1416.8],[-792.1,-1404.3],[-985.8,-1382.5]],u:0},{k:"residential",w:6,p:[[-1439.9,-1455.2],[-1345,-1462],[-1300.2,-1467.7],[-1283.8,-1474.7],[-1252.6,-1472.2],[-1201.3,-1473.7],[-1176,-1471.8],[-1127.4,-1486.7],[-1096.2,-1491.8],[-1064.8,-1495.3],[-1015.7,-1498.5],[-997.1,-1497.6],[-864.8,-1507.1],[-834.9,-1517],[-778.4,-1526.5],[-568.8,-1545.9],[-456.7,-1548.9]],u:0},{k:"residential",w:6,p:[[-591.5,-1348.9],[-803.5,-1326.8],[-976.5,-1304.6]],u:0},{k:"residential",w:6,p:[[-969.4,-1235.8],[-930.6,-1229.2],[-901.3,-1228.7],[-799.9,-1242.6],[-581,-1262.9]],u:0},{k:"residential",w:6,p:[[-421.1,-1668.9],[-491,-1626.2],[-529.6,-1617.3],[-620.5,-1610.3],[-741,-1592.6],[-761.4,-1581.7],[-781.4,-1575.5]],u:0},{k:"path",w:2,p:[[-585.1,-1613.9],[-573.9,-1637.3],[-551.1,-1659.5],[-533.9,-1684],[-527.9,-1708.9],[-503,-1737.3],[-498.8,-1746.6],[-476.9,-1753.2],[-459.2,-1762.4]],u:0},{k:"track",w:3.2,p:[[-440.7,-1275.2],[-445.6,-1314.1],[-445.8,-1356.3],[-450.3,-1384.2],[-459.3,-1409.2],[-463.2,-1441.8]],u:0},{k:"residential",w:6,p:[[-463.2,-1441.8],[-460.5,-1451.8],[-461.9,-1470.1],[-459.9,-1494]],u:0},{k:"residential",w:6,p:[[-588.2,-129.4],[-572.7,-125.4],[-454.3,-119.6]],u:0},{k:"residential",w:6,p:[[-564.7,-84.9],[-465.4,-87]],u:0},{k:"residential",w:6,p:[[-589.9,-120.8],[-329.2,248.9]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[-117.2,266.2]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[31.1,184.8],[59.6,164.8]],u:0},{k:"residential",w:6,p:[[21.1,171.3],[-24.8,101.7],[-51.8,68.2]],u:0},{k:"residential",w:6,p:[[-226.4,566.7],[-486.9,377.4]],u:0},{k:"pedestrian",w:4,p:[[425.6,-341.5],[425.6,-341.5]],u:0},{k:"residential",w:6,p:[[298.2,-262.7],[227.8,-289.3],[225.8,-291.4]],u:0},{k:"residential",w:6,p:[[193,-248],[184,-231],[183.5,-214.9],[200.2,-186],[219,-163.8]],u:0},{k:"residential",w:6,p:[[219,-163.8],[231.3,-154.2]],u:0},{k:"service",w:4.6,p:[[177.6,-105.1],[173.8,-108.3]],u:0},{k:"service",w:4.6,p:[[318.4,-330.2],[322.9,-364.8]],u:0},{k:"residential",w:6,p:[[456.2,298.3],[536.5,479.6]],u:0},{k:"residential",w:6,p:[[601.7,-453.7],[548.6,-456],[203.1,-445.4],[67.4,-444.5]],u:1},{k:"track",w:3.2,p:[[-581,-1262.9],[-455.1,-1272.5],[-440.7,-1275.2]],u:0},{k:"residential",w:6,p:[[-252.8,-1624.8],[-264.9,-1613.3],[-265.8,-1600.1]],u:1},{k:"residential",w:6,p:[[16.9,-1513.2],[13.4,-1511.2],[-68.6,-1497.9]],u:0},{k:"residential",w:6,p:[[-68.6,-1497.9],[29.4,-1302.2]],u:0},{k:"residential",w:6,p:[[344.7,-1718.7],[322.6,-1647.4]],u:0},{k:"residential",w:6,p:[[329.3,-1639],[414.4,-1795.9],[440.3,-1838.3],[527.8,-2051.1],[559,-2144.3]],u:0},{k:"residential",w:6,p:[[34.3,-1483.6],[55.3,-1482.2],[67.1,-1476.8]],u:0},{k:"residential",w:6,p:[[-85.9,-1502.5],[-81.8,-1498.1],[-68.6,-1497.9]],u:0},{k:"secondary",w:9,p:[[35.2,-1490.5],[17.7,-2022.9],[15.8,-2131.8],[24.7,-2165.2],[44.2,-2193.1],[77.9,-2220.1]],u:0},{k:"track",w:3.2,p:[[-566.3,-170.5],[-542,-124]],u:0},{k:"track",w:3.2,p:[[-579.7,-170.5],[-258.6,-161.6]],u:0},{k:"residential",w:6,p:[[-334.7,-120.4],[-454.3,-119.6]],u:0},{k:"primary_link",w:5.5,p:[[-172.4,194.9],[-169,154.4]],u:1},{k:"residential",w:6,p:[[-166.4,111.7],[-156.7,117.4]],u:1},{k:"residential",w:6,p:[[-542,-124],[-451.2,3]],u:0},{k:"residential",w:6,p:[[453.5,104.8],[458,109.1],[492.1,129.7],[495.5,138.9],[495.3,145.4]],u:1},{k:"residential",w:6,p:[[274.4,507.8],[260.2,485.3]],u:0},{k:"residential",w:6,p:[[189,-8.3],[227.8,-44.7]],u:1},{k:"residential",w:6,p:[[224.7,-47],[184,-11.3]],u:1},{k:"residential",w:6,p:[[153.3,23.1],[189,-8.3]],u:1},{k:"residential",w:6,p:[[184,-11.3],[148.7,19.3]],u:1},{k:"residential",w:6,p:[[-5.3,-1.7],[32.9,14.1]],u:1},{k:"residential",w:6,p:[[32.9,14.1],[28.7,5.4],[19.8,.9],[-4.6,-4.8]],u:1},{k:"residential",w:6,p:[[520,135.2],[492.1,129.7]],u:0},{k:"residential",w:6,p:[[420.9,201.9],[417.5,213.7],[444.8,274.4]],u:0},{k:"residential",w:6,p:[[245.2,531.6],[274.4,507.8],[295.7,494.6]],u:0},{k:"residential",w:6,p:[[420.4,184.9],[420.9,201.9]],u:0},{k:"residential",w:6,p:[[353.1,-124.9],[355.8,-126.2],[371.9,-166.2]],u:0},{k:"unclassified",w:6.5,p:[[19,-431.9],[8.2,-306]],u:0},{k:"residential",w:6,p:[[9.1,-452.5],[-49.3,-483.1]],u:1},{k:"residential",w:6,p:[[524.6,-562.7],[502,-618.6]],u:1},{k:"residential",w:6,p:[[310.1,-247.5],[298.2,-262.7]],u:0},{k:"residential",w:6,p:[[210.7,-375.4],[183.7,-312]],u:0},{k:"residential",w:6,p:[[-459.9,-1494],[-453.2,-1519.1],[-456.7,-1548.9]],u:0},{k:"residential",w:6,p:[[-620.5,-1610.3],[-597.2,-1416.8],[-591.5,-1348.9],[-568.9,-1179.1]],u:0},{k:"residential",w:6,p:[[-278.7,-322.6],[-280.1,-333.7]],u:0},{k:"residential",w:6,p:[[1.9,39.4],[45.4,3.9]],u:1},{k:"residential",w:6,p:[[-156.7,117.4],[-158.7,106.8]],u:1},{k:"service",w:4.6,p:[[13.3,-18.5],[54,-44.4],[72.5,-17.4]],u:0},{k:"service",w:4.6,p:[[15.9,-42.6],[33.1,-31.1],[51.5,-.9]],u:0},{k:"service",w:4.6,p:[[-520.8,425.5],[-565.3,455.3],[-556,469.1],[-463.7,407.4]],u:0},{k:"service",w:4.6,p:[[-520.8,425.5],[-479.2,396.7]],u:0},{k:"service",w:4.6,p:[[-533.9,409.8],[-520.8,425.5]],u:0},{k:"service",w:4.6,p:[[-496.7,384.2],[-456,412.7],[-452.8,418.7],[-454.2,429.4],[-483.1,449.8]],u:0},{k:"service",w:4.6,p:[[-5.3,-1.7],[-7.2,-25],[-43.7,-65.8]],u:0},{k:"service",w:4.6,p:[[-33.2,31],[-95.2,-59.7]],u:0},{k:"service",w:4.6,p:[[-90.5,82],[-113.9,37.2],[-89.3,21.5],[-57.4,59.9]],u:0},{k:"service",w:4.6,p:[[-177.4,-1266.3],[-136.4,-1273.9],[-108.4,-1263.5]],u:0},{k:"service",w:4.6,p:[[-39.7,-1107.9],[-41.8,-1161.9]],u:0},{k:"service",w:4.6,p:[[-57,-1105.6],[-55.7,-1135],[-58.5,-1159.8]],u:0},{k:"service",w:4.6,p:[[-70,-1103.9],[-73.5,-1157.9]],u:0},{k:"service",w:4.6,p:[[-87.1,-1101.6],[-89,-1130.9]],u:0},{k:"service",w:4.6,p:[[-153.6,-1123.1],[-89,-1130.9]],u:1},{k:"service",w:4.6,p:[[-89,-1130.9],[-89,-1130.9]],u:0},{k:"service",w:4.6,p:[[-149.1,-1093.4],[-23.1,-1110.1],[-24.2,-1164.1],[-29.6,-1218.9]],u:1},{k:"service",w:4.6,p:[[-75.2,108.4],[-52.1,94.5],[-40.6,111.7]],u:0},{k:"service",w:4.6,p:[[-85.2,93.5],[-63.3,126],[-24.8,101.7]],u:0},{k:"service",w:4.6,p:[[-161.3,149.1],[-137.4,152.7],[-97.4,124.7],[-94,100]],u:0},{k:"service",w:4.6,p:[[-144.8,230.5],[-57,172.3]],u:0},{k:"service",w:4.6,p:[[-154,218.7],[-166.8,229]],u:0},{k:"service",w:4.6,p:[[-166.8,229],[-166.8,229]],u:0},{k:"service",w:4.6,p:[[-417,364.9],[-384.8,402.7]],u:0},{k:"service",w:4.6,p:[[-452.9,353.6],[-432,374.1]],u:0},{k:"service",w:4.6,p:[[-432,374.1],[-432,374.1]],u:0},{k:"service",w:4.6,p:[[-644.3,513.6],[-644.3,513.6]],u:0},{k:"service",w:4.6,p:[[-176.6,-1410.8],[-183.9,-1429.5]],u:0},{k:"service",w:4.6,p:[[-202,-1399.4],[-141.6,-1426.5]],u:0},{k:"service",w:4.6,p:[[-186.9,-1317.1],[-136,-1325.1],[-130.8,-1308.4]],u:0},{k:"service",w:4.6,p:[[-181.1,-1285.4],[-117.2,-1290],[-99.1,-1235.3]],u:0},{k:"residential",w:6,p:[[-21.6,-313.7],[8.2,-306]],u:0},{k:"tertiary",w:8,p:[[364.5,598.9],[396.6,564.6],[479.9,508.5],[497.3,504]],u:0},{k:"path",w:2,p:[[276,-1581.4],[284.5,-1672.4]],u:0},{k:"service",w:4.6,p:[[-329.2,248.9],[-371.1,244.8],[-413.6,260.3],[-430.6,274.2],[-448.6,297.3],[-445.2,329.7]],u:0},{k:"tertiary",w:8,p:[[67.4,-444.5],[66.9,-439.6]],u:0},{k:"residential",w:6,p:[[-238,-1626.1],[-252.8,-1624.8]],u:1},{k:"residential",w:6,p:[[-484.2,-1492],[-490.7,-1547.2]],u:0},{k:"footway",w:1.6,p:[[-464.5,562.9],[-464.5,562.9]],u:0},{k:"footway",w:1.6,p:[[-165.7,-1087.1],[-148.5,-1089]],u:0},{k:"service",w:4.6,p:[[58.2,-1147.1],[65.4,-1131.6],[76.4,-1070.1]],u:0},{k:"footway",w:1.6,p:[[-556.1,484.5],[-578,499.6]],u:0},{k:"footway",w:1.6,p:[[-560.5,487.6],[-532.6,513.3],[-509.3,518.7]],u:0},{k:"footway",w:1.6,p:[[-585.2,460],[-578,466.8],[-585.1,474.7],[-573.7,485.1],[-581.9,494],[-578,499.6]],u:0},{k:"footway",w:1.6,p:[[-573.7,485.1],[-565.8,477],[-556.1,484.5]],u:0},{k:"residential",w:6,p:[[423.2,-310.3],[427.9,-376.5],[425.7,-452.5]],u:1},{k:"residential",w:6,p:[[425.7,-452.5],[417.9,-583.7]],u:1},{k:"residential",w:6,p:[[420.6,-238.5],[423.2,-310.3]],u:0},{k:"tertiary",w:8,p:[[-55.2,-432.2],[-40.6,-432.4]],u:0},{k:"tertiary",w:8,p:[[-76.8,-650.3],[-93.2,-650.8]],u:0},{k:"tertiary",w:8,p:[[-167,-1205.3],[-141.8,-1205.2],[-14.7,-1221],[7.1,-1229.8],[22.4,-1242.4],[39.3,-1260.4],[51,-1282.7],[53.1,-1295.2],[55.1,-1321.8],[52.4,-1376.5],[44.8,-1385.7]],u:1},{k:"tertiary",w:8,p:[[9.5,-447.6],[-40.6,-432.4]],u:1},{k:"residential",w:6,p:[[9.5,-447.6],[11.4,-431.2]],u:1},{k:"tertiary",w:8,p:[[11.4,-431.2],[55.2,-438.3]],u:1},{k:"residential",w:6,p:[[39.6,-609.2],[29.3,-627.2]],u:1},{k:"residential",w:6,p:[[29.3,-627.2],[-1.9,-619.6]],u:1},{k:"residential",w:6,p:[[-75.2,-643.1],[-1.9,-619.6]],u:0},{k:"residential",w:6,p:[[-1.9,-619.6],[39.6,-609.2]],u:1},{k:"residential",w:6,p:[[-152,125.1],[-156.7,117.4]],u:0},{k:"residential",w:6,p:[[-40.5,-319.3],[-35.6,-319.9]],u:1},{k:"residential",w:6,p:[[-739.5,-336.9],[-712.3,-339.9],[-644.6,-341.1],[-40.5,-319.3]],u:0}],puentes:[{k:"secondary",p:[[-227.5,-1209.9],[-128,-1219.3]]},{k:"secondary",p:[[-128.7,-1226],[-228.3,-1216.5]]},{k:"tertiary",p:[[65.9,456.8],[98.7,475.8]]},{k:"residential",p:[[444.8,274.4],[456.2,298.3]]}],qro:[{id:"189059105",br:0,p:[[-228.3,-1216.5],[-437.8,-1191.3],[-519.8,-1183.9],[-568.9,-1179.1],[-600.3,-1174.6],[-622.7,-1169.4]]},{id:"189059107",br:0,p:[[-128,-1219.3],[-17.2,-1233.2],[2.2,-1241.3],[19.6,-1253.5],[32.5,-1268.2],[40.3,-1284.6],[45.4,-1301.5],[46.4,-1324.1],[44.8,-1385.7],[40.2,-1474.7],[37.6,-1483.2],[35.2,-1490.5]]},{id:"189059109",br:1,p:[[-227.5,-1209.9],[-128,-1219.3]]},{id:"189059111",br:0,p:[[35.2,-1490.5],[34.3,-1483.6],[33.2,-1475],[35.8,-1413],[36.9,-1385.3],[39.7,-1324.1],[38.7,-1302.7],[33.9,-1287],[26.8,-1271.9],[15,-1258.5],[-1.1,-1247.2],[-19,-1239.7],[-128.7,-1226]]},{id:"189059112",br:0,p:[[-622.7,-1169.4],[-597.3,-1168.1],[-577,-1170.1],[-528.2,-1175.2],[-227.5,-1209.9]]},{id:"189059113",br:1,p:[[-128.7,-1226],[-228.3,-1216.5]]}],areas:[{k:"residential",p:[[1659.5,-2426.2],[1659.5,-2426.2]]},{k:"edificio",p:[[370.7,-873.7],[370.7,-873.7]]},{k:"mall",p:[[-133.3,-69.5],[-133.3,-69.5]]},{k:"fuel",p:[[26.5,-28.9],[26.5,-28.9]]},{k:"hotel",p:[[54.8,-875.7],[54.8,-875.7]]},{k:"department_store",p:[[-148.7,-1151.6],[-148.7,-1151.6]]},{k:"parking",p:[[-106.6,-1152.4],[-106.6,-1152.4]]},{k:"mall",p:[[-147.8,-1084.8],[-147.8,-1084.8]]},{k:"cemetery",p:[[112,-308.7],[112,-308.7]]},{k:"churchyard",p:[[276.9,-396.7],[276.9,-396.7]]},{k:"church",p:[[281.1,-390.4],[281.1,-390.4]]},{k:"park",p:[[246.6,-889.3],[246.6,-889.3]]},{k:"edificio",p:[[-388.7,-1307.8],[-388.7,-1307.8]]},{k:"edificio",p:[[-65.5,141.6],[-65.5,141.6]]},{k:"swimming_pool",p:[[253.8,-472.9],[253.8,-472.9]]},{k:"swimming_pool",p:[[345.6,-402.1],[345.6,-402.1]]},{k:"track",p:[[-436.3,556.8],[-436.3,556.8]]},{k:"park",p:[[-216.4,-514.5],[-216.4,-514.5]]},{k:"place_of_worship",p:[[-256.7,-500.5],[-256.7,-500.5]]},{k:"place_of_worship",p:[[-243,-457.2],[-243,-457.2]]},{k:"school",p:[[-236.1,-314.1],[-236.1,-314.1]]},{k:"school",p:[[-566.8,-253.7],[-566.8,-253.7]]},{k:"school",p:[[-236.1,-314.1],[-236.1,-314.1]]},{k:"school",p:[[-297.6,-316.6],[-297.6,-316.6]]},{k:"sports_centre",p:[[-496,-321.9],[-496,-321.9]]},{k:"pitch",p:[[-196.9,339.9],[-196.9,339.9]]},{k:"grandstand",p:[[-221.9,313.3],[-221.9,313.3]]},{k:"sports_centre",p:[[-450.5,410],[-450.5,410]]},{k:"university",p:[[-483.1,337.7],[-483.1,337.7]]},{k:"park",p:[[-153.4,108.5],[-153.4,108.5]]},{k:"commercial",p:[[-353,394.9],[-353,394.9]]},{k:"parking",p:[[-89.8,111.9],[-89.8,111.9]]},{k:"bus_station",p:[[-121.9,242],[-121.9,242]]},{k:"doityourself",p:[[-243.5,-1141.1],[-243.5,-1141.1]]},{k:"edificio",p:[[-199.9,-862.2],[-199.9,-862.2]]}],pois:[{k:"attraction",p:[-216.6,-1293]},{k:"hotel",p:[294.8,-191]},{k:"supermarket",p:[-31.3,-1085.9]},{k:"restaurant",p:[-10.7,-449.3]},{k:"pharmacy",p:[-103.8,-1107.7]},{k:"restaurant",p:[-69.8,4.5]},{k:"bank",p:[-119.3,-1112.1]},{k:"bank",p:[-123.8,-1084.9]},{k:"convenience",p:[368.6,-868.8]},{k:"cheese",p:[448.9,-821.8]},{k:"fountain",p:[318.1,-876]},{k:"hotel",p:[360.7,-798.5]},{k:"childcare",p:[425.2,-808.1]},{k:"childcare",p:[385.9,-821.9]},{k:"mall",p:[440.9,-793.9]},{k:"cheese",p:[395.6,-801.8]},{k:"bus_station",p:[-25.7,133.3]},{k:"fuel",p:[49.5,-28.3]},{k:"clinic",p:[2.8,-424.1]},{k:"hotel",p:[59.8,5.1]},{k:"restaurant",p:[79.9,-9.4]},{k:"restaurant",p:[383.4,-440.6]}],agua:[{k:"canal",p:[[-19041.5,9308.7],[-18927.7,8893.1],[-18811.6,8497.6],[-18793.2,8409.7],[-18793.2,8367.6],[-18807.9,8312.7],[-18852.2,8067.3],[-18850.3,8027],[-18810.2,7965],[-18737.9,7884.2],[-18726.9,7834.8],[-18737.9,7745.1],[-18842.4,6665.7],[-18837.4,6617.2],[-18642.1,5987.4],[-18594.2,5826.3],[-18515,5526.1],[-18418,5234.1],[-18325.2,4905.5],[-18222,4557.7],[-18021,3913.2],[-17919.9,3772.3],[-17910.6,3726.6],[-17888.5,3452],[-17866.4,3137.2],[-17840.6,3102.4],[-17805.8,3074.7],[-17618.1,2948],[-17381.9,2945],[-17160.7,2956.3],[-16971.8,3029.5],[-16912.4,3040],[-16886.2,3029.5],[-16861.6,3009.8],[-16812.6,2946.8],[-16763.9,2895.1],[-16735.1,2886.8],[-16703.4,2887.9],[-16656.2,2906.9],[-16633.8,2932.1],[-16593.3,2955.7],[-16577.3,2982.2],[-16514,3012.7],[-16379.5,3062.1],[-16333.5,3084.1],[-16287.4,3126.2],[-16273.3,3164.3],[-16253.8,3185.6],[-16242.5,3202.2],[-16213.7,3225],[-16184.2,3252.5],[-16086.6,3258],[-16003.7,3267.1],[-15950.2,3292.7],[-15887.6,3307.4],[-15843,3328.2],[-15773,3318.6],[-15758.6,3281.8],[-15739.7,3258.3],[-15683.8,3139.9],[-15662.8,3120.7],[-15548.6,3102.4],[-15489.6,3080.4],[-15465.7,3063.9],[-15408.6,3063.9],[-15012,3093.3],[-14980.2,3091.4],[-14938.7,3040.1],[-14924,3014.5],[-14861.3,3014.5],[-14831.9,3027.3],[-14809.8,3040.1],[-14791.3,3065.8],[-14789.5,3100.5],[-14749,3146.3],[-14723.2,3151.8],[-14699.2,3133.5],[-14686.3,3118.8],[-14684.5,3063.9],[-14666,3051.1],[-14642.1,3049.3],[-14612.6,3063.9],[-14594.2,3085.9],[-14592.3,3151.8],[-14551.8,3188.4],[-14538.9,3219.5],[-14546.3,3245.1],[-14546.3,3263.4],[-14529.7,3292.7],[-14435.7,3366],[-14387.8,3367.8],[-14356.5,3375.1],[-14334.4,3402.6],[-14244.1,3442.8],[-14218.3,3452],[-14198,3474],[-14190.7,3495.9],[-14172.3,3514.2],[-14170.4,3534.4],[-14146.5,3561.8],[-14131.7,3561.8],[-14076.5,3547.2],[-14031.7,3495.3],[-13995.4,3490.4],[-13960.4,3499.6],[-13909.1,3530.8],[-13867,3537.7],[-13766.3,3528.4],[-13579.6,3502.6],[-13510.8,3516.1],[-13455.5,3561.8],[-13422.4,3602.1],[-13356,3671.7],[-13291.5,3717.4],[-13236.3,3733.9],[-13175.5,3743],[-13063.1,3768.7],[-12794.1,3838.2],[-12707.5,3849.2],[-12665.1,3867.5],[-12593.3,3922.4],[-12460.6,4046.9],[-12383.2,4123.8],[-12274.5,4211.7],[-12204.5,4275.7],[-12156.6,4330.7],[-12130.8,4370.9],[-12125.3,4480.8],[-12101.3,4541.2],[-12055.3,4599.8],[-12023.9,4656.5],[-11996.3,4713.2],[-11917.1,4788.3],[-11681.2,4943.9],[-11568.8,5072.1],[-11497,5161.8],[-11395.6,5246],[-11331.2,5291.8],[-11242.7,5346.7],[-11176.4,5407.1],[-11049.3,5515.1],[-10944.2,5619.4],[-10852.1,5700],[-10741.6,5787.9],[-10631,5864.8],[-10526,5912.4],[-10321.5,5991.1],[-10067.2,6066.1],[-9951.1,6102.8],[-9866.4,6100.9],[-9827.7,6093.6],[-9755.8,6051.5],[-9700.6,6036.9],[-9553.2,6003.9],[-9403.9,5958.1],[-9302.6,5938],[-9182.8,5899.6],[-9101.8,5850.1],[-8993.1,5800.7],[-8939.6,5793.4],[-8910.1,5804.3],[-8801.4,5866.6],[-8755.4,5866.6],[-8654,5938],[-8514,6002.1],[-8453.2,6018.6],[-8446.6,6008.4],[-8370.4,5991.2],[-8287,5994.4],[-8201.6,6004.1],[-8094.9,6037.5],[-8085.7,6032.1],[-8054.2,6042.9],[-7987.1,6050.5],[-7929.2,6047.2],[-7784.5,6032.5],[-7590.6,6022.4],[-7548.4,6011.7],[-7471.2,6007.9],[-7427.5,5993.9],[-7393.9,5967.4],[-7332.9,5949.2],[-7304.4,5921.9],[-7282.8,5912.3],[-7227.8,5904.2],[-7179.1,5883.5],[-7157.5,5883.5],[-7124.8,5915.2],[-7095.6,5927.8],[-7076.8,5923.4],[-7083,5920.6],[-7057.9,5888.1],[-7024.5,5867.5],[-6979,5908.9],[-6936.3,5928.3],[-6844.3,5931.1],[-6818.5,5929.5],[-6776.8,5932.4],[-6693.2,5929.5],[-6654.3,5914.7],[-6540.1,5858.6],[-6498.4,5849.8],[-6414.8,5820.2],[-6373.1,5826.1],[-6331.3,5837.9],[-6295.2,5861.6],[-6256.2,5882.2],[-6217.2,5897],[-6119.8,5894],[-6080.8,5888.1],[-6044.6,5876.3],[-5969.4,5837.9],[-5936,5814.3],[-5911,5781.8],[-5869.2,5702.1],[-5869.2,5622.4],[-5855.3,5536.8],[-5860.9,5409.8],[-5852.5,5365.5],[-5824.7,5336],[-5791.3,5312.4],[-5752.3,5309.4],[-5716.1,5324.2],[-5702.2,5336],[-5657.6,5341.9],[-5613.1,5341.9],[-5487.8,5380.3],[-5446.1,5386.2],[-5404.3,5383.3],[-5365.3,5371.4],[-5329.1,5350.8],[-5306.9,5312.4],[-5276.3,5229.7],[-5281.8,5111.6],[-5287.4,5073.2],[-5331.9,5005.3],[-5348.6,4972.9],[-5418.2,4946.3],[-5454.4,4928.6],[-5485,4904.9],[-5521.2,4893.1],[-5560.2,4890.2],[-5585.3,4896.1],[-5649.3,4845.9],[-5671.6,4813.4],[-5685.5,4778],[-5696.6,4736.6],[-5716.1,4615.6],[-5716.1,4574.3],[-5710.5,4532.9],[-5679.9,4456.2],[-5657.6,4420.7],[-5629.8,4388.3],[-5590.8,4379.4],[-5543.5,4361.7],[-5479.5,4352.8],[-5401.5,4329.2],[-5362.5,4329.2],[-5279,4346.9],[-5209.4,4293.8],[-5162.1,4228.8],[-5098.1,4119.6],[-5075.8,4039.9],[-5045.2,3966],[-5022.9,3889.3],[-4950.5,3859.8],[-4911.6,3871.6],[-4878.2,3892.2],[-4825.3,3963.1],[-4805.8,4004.4],[-4780.7,4039.9],[-4764,4084.1],[-4744.5,4122.5],[-4736.2,4163.9],[-4708.3,4196.3],[-4649.9,4217],[-4583.1,4160.9],[-4521.9,4100],[-4527.4,4084.1],[-4502.3,4051.7],[-4471.7,3969],[-4452.2,3933.6],[-4418.8,3895.2],[-4396.5,3862.7],[-4368.7,3833.2],[-4327,3833.2],[-4243.4,3853.8],[-4221.2,3892.2],[-4210,3933.6],[-4204.5,3974.9],[-4179.4,4013.3],[-4143.2,4031],[-4087.5,4051.7],[-4037.4,4060.5],[-3965.6,4055.9],[-3922.9,4058.8],[-3876,4036.9],[-3856.5,4001.5],[-3825.8,3971.9],[-3806.4,3939.5],[-3767.4,3933.6],[-3764.6,3939.5],[-3728.4,3960.1],[-3689.4,3966],[-3650.5,3980.8],[-3614.3,4001.5],[-3589.2,4036.9],[-3553,4051.7],[-3466.7,4063.5],[-3425,4051.7],[-3313.6,3986.7],[-3277.4,3974.9],[-3244,3954.2],[-3216.2,3921.8],[-3199.5,3883.4],[-3191.1,3842],[-3174.4,3800.7],[-3141,3777.1],[-3124.3,3738.7],[-3096.5,3709.2],[-3065.9,3685.6],[-3063.1,3644.2],[-3090.9,3567.4],[-3093.7,3529.1],[-3121.5,3481.8],[-3168.9,3413.9],[-3180,3375.5],[-3174.4,3251.5],[-3166.1,3207.2],[-3146.6,3171.8],[-3113.2,3142.3],[-3071.4,3133.4],[-3035.2,3115.7],[-2968.4,3074.4],[-2960.1,3030.1],[-2932.2,2997.6],[-2935,2956.3],[-2943.4,2914.9],[-2946.2,2832.3],[-2954.5,2790.9],[-2948.9,2752.6],[-2954.5,2714.2],[-2954.5,2675.8],[-2937.8,2637.4],[-2904.4,2619.7],[-2862.6,2625.6],[-2820.9,2640.4],[-2754.1,2711.2],[-2704,2785],[-2662.2,2858.8],[-2651.1,2903.1],[-2637.1,2988.7],[-2623.2,3030.1],[-2562,3109.8],[-2556.4,3151.1],[-2528.6,3183.6],[-2506.3,3222],[-2489.6,3260.4],[-2503.5,3301.7],[-2509.1,3343.1],[-2489.6,3381.4],[-2461.8,3413.9],[-2436.7,3452.3],[-2420,3493.6],[-2408.9,3617.6],[-2414.4,3700.3],[-2403.3,3744.6],[-2372.7,3777.1],[-2317,3847.9],[-2239,3868.6],[-2202.9,3892.2],[-2136,3948.3],[-2097.1,3948.3],[-2060.9,3924.7],[-2038.6,3886.3],[-2033,3847.9],[-2005.2,3768.2],[-1941.2,3712.1],[-1899.4,3647.2],[-1899.4,3567.4],[-1879.9,3487.7],[-1891.1,3408],[-1891.1,3369.6],[-1874.4,3289.9],[-1881.2,3192.7],[-1902.9,3135.8],[-1906.4,3095.1],[-1891.6,3056.4],[-1888.6,3023],[-1901.4,2965.6],[-1902.4,2910.3],[-1894.5,2872.2],[-1886.2,2855.2],[-1853.7,2826],[-1830.1,2833],[-1735.4,2880.2],[-1615.7,2889.1],[-1432,2924.5],[-1167.5,2850.7],[-1078.5,2511.1],[-986.6,1991.5],[-630.2,1719.9],[-262.8,1362.6],[-54,834.1],[-47.1,603.9],[-12.5,566.5],[-12.4,551.6],[-6.5,540.1],[25.3,522.5],[62.6,507.7],[70.1,502.2],[74,480.6],[96.1,438.6],[121.8,422.8],[166.3,404.1],[258.3,359.9],[522.4,251.1],[567.1,199.9],[645.8,149.6],[701.8,104.3],[723.9,48.2],[718,-19.7],[749.6,-120.1],[777.1,-167.6],[815.4,-209.4],[858,-242.9],[936,-277.1],[979.5,-310.6],[1142.8,-518],[1171.6,-633.9],[975.1,-924.6],[820.1,-962],[655.2,-1421.8],[663,-1543],[834.5,-1738.1],[889.6,-1930.8],[984.9,-1994.6],[1059.9,-1991.7],[1425,-1854.7],[1473.9,-1882.8],[1504.9,-1944.3],[1518.6,-2203.1],[1554.5,-2238.9],[1610.5,-2259.1],[1769.1,-2264.3],[2205.1,-2229.4],[2294,-2249.2],[2331.3,-2293.5],[2340.8,-2413.7],[2372.6,-2520.5],[2468.2,-2609.3],[2555.3,-2633.9],[2720.7,-2506.3],[2879.8,-2393.2],[3433.1,-2378.7],[3553.6,-2445.1],[3880.2,-2426.7],[4148.7,-2631.8],[4297.1,-2632.9],[4435.3,-2728.8],[4676.8,-2704.7],[4773.9,-2608.4],[4856.9,-2521.9],[5124.2,-2495.6],[5171.9,-2441],[5224.8,-2482.3],[5243.4,-2588.3],[5362.2,-2676.8],[5452.7,-2755.7],[5541.5,-2846.6],[5585,-2937.2],[5644.4,-2947.4],[5710,-2968.5],[5840.7,-3019.4],[5906.9,-2973.4],[5982.5,-2967.2],[6099.1,-2932],[6205.7,-2909.3],[6329.2,-2920],[6425.9,-2960.6],[6480,-2980.6],[6598.6,-2948.9],[6764.1,-2859.4],[6833.1,-2802.7],[7281.2,-2695.5]]},{k:"stream",p:[[-473.9,376.7],[-213.6,571.6],[-172.4,592.5]]},{k:"stream",p:[[-495,350.7],[-473.9,376.7]]},{k:"stream",p:[[-982.4,-280.3],[-765.6,-23.3],[-771.5,52.9],[-761.9,62.5],[-689.9,76.4],[-577.4,180.5],[-495,350.7]]}],fuente:"\xA9 colaboradores de OpenStreetMap (ODbL 1.0), recorte del 15-dic-2026; sin nombres ni datos de contacto"};var{s0:wo,ds:Eo,p:ji}=fe.cl,Lr=ji.length,Bs=wo,yh=wo+Eo*(Lr-1);function bx(i){let t=(Math.min(Math.max(i,Bs),yh)-wo)/Eo,e=Math.min(Lr-2,Math.floor(t));return[e,t-e]}function Ki(i){if(i<Bs||i>yh){let r=i<Bs?0:Lr-1,a=ji[r],o=ji[i<Bs?1:Lr-2],c=Math.hypot(a[0]-o[0],a[1]-o[1])||1,l=Math.abs(i-(i<Bs?Bs:yh));return[a[0]+(a[0]-o[0])/c*l,a[1]+(a[1]-o[1])/c*l]}let[t,e]=bx(i),n=ji[t],s=ji[t+1];return[n[0]+(s[0]-n[0])*e,n[1]+(s[1]-n[1])*e]}function kd(i){let t=Eo*1.5,e=Ki(i-t),n=Ki(i+t),s=n[0]-e[0],r=n[1]-e[1],a=Math.hypot(s,r)||1;return[s/a,r/a]}function Sx(i){let[t,e]=kd(i);return[-e,t]}function ti(i){let[t,e]=kd(i);return Math.atan2(-t,-e)}function oe(i,t){let e=Ki(t),n=Sx(t);return[e[0]+i*n[0],e[1]+i*n[1]]}function pn(i,t,e=0){let n=-t,s=oe(i,n);return[s[0],s[1],e+ti(n)]}function Qi(i,t,e){let n=pn(i,e);return[n[0],t,n[1]]}function mn(i,t){let e=1e18,n=0;for(let s=0;s<Lr;s++){let r=(ji[s][0]-i)**2+(ji[s][1]-t)**2;r<e&&(e=r,n=s)}return[Math.sqrt(e),wo+n*Eo]}var ei=13.5,wx=35,Mh=50,Fd=1.75,To={};function zs(i,t,e,n){let s=fe.lat&&fe.lat[i+t]&&fe.lat[i+t][e==="in"?"inv":"outv"],r=n!=null&&s?Math.min(n,s.length-1):null,a=i+t+e+(r==null?"":"#"+r);if(a in To)return To[a];let o=fe.lat&&fe.lat[i+t],c=o&&(r==null?o[e]:s[r]);if(!c)return To[a]=null;let l=[0];for(let d=1;d<c.length;d++)l.push(l[d-1]+Math.hypot(c[d][0]-c[d-1][0],c[d][1]-c[d-1][1]));let h=l[l.length-1];if(r!=null){let d=o[e];h=0;for(let u=1;u<d.length;u++)h+=Math.hypot(d[u][0]-d[u-1][0],d[u][1]-d[u-1][1])}return To[a]={pts:c,acum:l,L:l[l.length-1],par:!o.uno,w:o.w||6,k:o.k,F:Math.max(6,Math.min(wx,h))}}var Ur=(i,t,e)=>!!zs(i,t,e);var Hd=(i,t)=>{let e=zs(i,t,"in")||zs(i,t,"out");return!!(e&&e.par)};var Vd=(i,t,e)=>{let n=zs(i,t,"in",e);return n?n.L:0},Ao=(i,t,e="in")=>{let n=fe.lat&&fe.lat[i+t]&&fe.lat[i+t][e==="in"?"inv":"outv"];return n?n.length:0},Bd=(i,t)=>{if(!i||!t)return null;let e=i.r2!=null?i.r2:i.seq!=null?(i.seq*2654435761+(i.dir|0)*40503>>>0)/4294967296:0;return Math.min(t-1,Math.floor(e*t))};function bh(i,t){let e=i.pts.length;if(t<=0||t>=i.L){let c=t<=0?0:e-1,l=t<=0?1:e-2,h=i.pts[c],d=i.pts[l],u=(h[0]-d[0])*(t<=0?-1:1),f=(h[1]-d[1])*(t<=0?-1:1),p=Math.hypot(u,f)||1;u/=p,f/=p;let x=t<=0?t:t-i.L;return[h[0]+u*x,h[1]+f*x,u,f]}let n=1;for(;n<e-1&&i.acum[n]<t;)n++;let s=i.pts[n-1],r=i.pts[n],a=Math.max(i.acum[n]-i.acum[n-1],1e-6),o=(t-i.acum[n-1])/a;return[s[0]+(r[0]-s[0])*o,s[1]+(r[1]-s[1])*o,(r[0]-s[0])/a,(r[1]-s[1])/a]}function zd(i,t,e){let n=bh(i,e),s=bh(i,e-3),r=bh(i,e+3),a=r[0]-s[0],o=r[1]-s[1],c=Math.hypot(a,o)||1;if(a/=c,o/=c,!i.par)return[n[0],n[1],a,o];let l=t==="in"?Fd:-Fd;return[n[0]+o*l,n[1]-a*l,a,o]}function Dr(i,t,e,n,s,r=ei,a){let o=zs(i,t,e,a);if(!o)return null;let c=t==="E"?1:-1,l=r-ei,h=Math.abs(n)-ei,d=pn(c*r,s,0),u=zd(o,e,l),f=zd(o,e,h),p=Math.max(0,1-Math.max(0,h-l)/o.F),x=f[0]+(d[0]-u[0])*p,g=f[1]+(d[1]-u[1])*p,m=e==="in"?Math.atan2(f[2],f[3]):Math.atan2(-f[2],-f[3]),b=pn(c*Math.abs(n),s,e==="in"==c>0?Math.PI/2:-Math.PI/2)[2]-m;return b=Math.atan2(Math.sin(b),Math.cos(b)),[x,g,m+p*b]}function Sh(i,t,e,n){if(i.tipo==="lat"){if(Math.abs(t)<=ei+.01||i.c>4)return null;let s=t>0?"E":"W";return s==="E"==(i.lado==="E")?Dr(i.c,s,"in",t,e,ei,n&&n.via):Dr(i.c,s,"out",t,e,ei,Bd(n,Ao(i.c,s,"out")))}if(i.tipo==="izq"&&i.c<=4&&Math.abs(t)>=16){let s=t>0?"E":"W";return Dr(i.c,s,"out",t,e,16,Bd(n,Ao(i.c,s,"out")))}return null}function Ro(i,t,e,n,s=!1,r=3){let a=t==="E"?1:-1,o=zs(i,t,e);if(!o)return null;let c=[pn(a*9,n,0).slice(0,2),pn(a*ei,n,0).slice(0,2)],l=Math.min(Mh,o.L);for(let h=r;h<l+1e-6;h+=r){let d=Dr(i,t,e,a*(ei+h),n);c.push([d[0],d[1]])}if(o.L<Mh-1e-6){let h=Dr(i,t,e,a*(ei+o.L),n);c.push([h[0],h[1]])}return c.termina=o.L<=Mh,c.w=o.w,c.k=o.k,c}var ni={semana:{nombre:"Entre semana, hora pico",mult:1,D:.506,C:80,saturado:!1,peorX:.853,qNB:1050,qSB:1025,qLat:250,qLat6:280,off:[0,26,34,79,0,42],cr:[{Gi:6.2,Gm:37.4,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:3,gped:13.9,Xm:.676,Xl:.602,cola:88},{Gi:6.3,Gm:38.5,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.6,gped:17,Xm:.657,Xl:.602,cola:86},{Gi:6.3,Gm:38.5,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.6,gped:17,Xm:.657,Xl:.602,cola:86},{Gi:6.3,Gm:38.3,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.8,gped:18.2,Xm:.66,Xl:.602,cola:87},{Gi:6.3,Gm:38.6,y1:3.3,ar1:1,Gl:20,y2:3,ar2:3.5,gped:16.4,Xm:.655,Xl:.602,cola:86},{Gi:6,Gm:29.6,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:.853,Xl:.674,cola:102}],prog:{coord:{NB:{demora:29.8,paradas:1.93,sin_parar:.138},SB:{demora:30.7,paradas:2.26,sin_parar:.125}},azar:{NB:{demora:70.4,paradas:3.24,sin_parar:.009},SB:{demora:71,paradas:3.25,sin_parar:.008}}}},finde:{nombre:"Fin de semana normal",mult:1.3,D:.55,C:85,saturado:!0,peorX:1.108,qNB:1500,qSB:1227,qLat:300,qLat6:364,off:[0,56,47,52,16,16],cr:[{Gi:7,Gm:36.6,y1:4.6,ar1:.6,Gl:25,y2:3,ar2:3,gped:13.9,Xm:1.049,Xl:.614,cola:225},{Gi:7.2,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.019,Xl:.614,cola:184},{Gi:7.2,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.019,Xl:.614,cola:184},{Gi:7.1,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.8,gped:18.2,Xm:1.024,Xl:.614,cola:191},{Gi:7.2,Gm:37.7,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.5,gped:16.4,Xm:1.016,Xl:.614,cola:181},{Gi:6,Gm:34.6,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:1.108,Xl:.931,cola:298}],prog:{coord:{NB:{demora:36.4,paradas:2.41,sin_parar:.076},SB:{demora:33.2,paradas:1.29,sin_parar:.059}},azar:{NB:{demora:80.8,paradas:3.38,sin_parar:.006},SB:{demora:82.8,paradas:3.4,sin_parar:.007}}}},feria:{nombre:"Feria o puente: \xE9xodo del domingo",mult:1.6,D:.65,C:85,saturado:!0,peorX:1.595,qNB:2150,qSB:1158,qLat:400,qLat6:448,off:[0,26,34,54,69,15],cr:[{Gi:7.2,Gm:36.4,y1:4.6,ar1:.6,Gl:25,y2:3,ar2:3,gped:13.9,Xm:1.508,Xl:.818,cola:974},{Gi:7.3,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.465,Xl:.818,cola:930},{Gi:7.3,Gm:37.5,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.6,gped:17,Xm:1.465,Xl:.818,cola:930},{Gi:7.3,Gm:37.3,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.8,gped:18.2,Xm:1.472,Xl:.818,cola:937},{Gi:7.3,Gm:37.6,y1:3.3,ar1:1,Gl:25,y2:3,ar2:3.5,gped:16.4,Xm:1.462,Xl:.818,cola:926},{Gi:6.1,Gm:34.5,y1:4.6,ar1:.6,Gl:20,y2:3,ar2:4,gped:0,Xm:1.595,Xl:1.145,cola:1054}],prog:{coord:{NB:{demora:15.1,paradas:2.34,sin_parar:.406},SB:{demora:68.6,paradas:3.54,sin_parar:0}},azar:{NB:{demora:81.9,paradas:3.48,sin_parar:.007},SB:{demora:83.1,paradas:3.43,sin_parar:.005}}}}};var It=[0,322,439,659,883,1233],Th=["Ni\xF1os H\xE9roes","V. Carranza","Ju\xE1rez Pte.","Lucio Blanco","\xC1. Obreg\xF3n","Entronque QRO 200"],Fe=-150,je=1403,Cn=[1233-11.5,1233+11.5],gn=100,Hs=13.5,Si=[4.75,8.25],Re=9,Be=It[1]-12-72,Ex=7,Nr=15,Tx=7,Ax=5,Gd={semana:[0,19,26,55,24,28],finde:[0,20,28,59,25,29],feria:[0,20,28,59,25,29]},ii=[[!1,!0,!0,!0,!0,!0],[!0,!1,!0,!0,!1,!1]],Rn=75,si=1.75,Rx=.14,Cx=60,qd=(i,t)=>t===5?Cn[i]:It[t];function Px(i,t){let e=qd(i,t),n=i===0?1:-1,s=i===0?e-Re:e+Re,r=i===0?e+1.75:e-1.75,a=[n*si,s],o=[n*si,r],c=[-n*16,r],l=[],h=0;for(let d=0;d<=24;d++){let u=d/24,f=(1-u)*(1-u),p=2*u*(1-u),x=u*u,g=[f*a[0]+p*o[0]+x*c[0],f*a[1]+p*o[1]+x*c[1]];d&&(h+=Math.hypot(g[0]-l[d-1][0],g[1]-l[d-1][1])),l.push([g[0],g[1],h])}return{P0:a,P2:c,pts:l,L:h,s0:s,st:r,sg:n}}var qe=[{c:0,lado:"E",carriles:1,fase:0,sOff:0,mov:[["N",1]]},{c:1,lado:"W",carriles:1,fase:0,sOff:0,mov:[["N",.5],["S",.5]]},{c:1,lado:"E",carriles:1,fase:0,sOff:0,mov:[["N",1]],fr:.5},{c:2,lado:"E",carriles:1,fase:0,sOff:0},{c:3,lado:"E",carriles:1,fase:0,sOff:0},{c:4,lado:"E",carriles:1,fase:0,sOff:0},{c:5,lado:"W",carriles:2,fase:0,sOff:-11.5},{c:5,lado:"E",carriles:2,fase:1,sOff:11.5}];function Ix(i,t,e){let n=e==="N"?1:-1,s=(e==="N"?1:-1)*(Math.sign(i)===(e==="N"?1:-1)?Si[1]:Si[0]),r=[i,t],a=[s,t],o=[s,t+n*Math.abs(i-s)],c=[],l=0;for(let h=0;h<=20;h++){let d=h/20,u=(1-d)*(1-d),f=2*d*(1-d),p=d*d,x=[u*r[0]+f*a[0]+p*o[0],u*r[1]+f*a[1]+p*o[1]];h&&(l+=Math.hypot(x[0]-c[h-1][0],x[1]-c[h-1][1])),c.push([x[0],x[1],l])}return{pts:c,L:l,fin:n}}var Lx={service:20,residential:40,unclassified:40,tertiary:60,living_street:20},Mi=8.25;function Wd(i,t,e,n=16){let s=[],r=0;for(let a=0;a<=n;a++){let o=a/n,c=(1-o)*(1-o),l=2*o*(1-o),h=o*o,d=[c*i[0]+l*t[0]+h*e[0],c*i[1]+l*t[1]+h*e[1]];a&&(r+=Math.hypot(d[0]-s[a-1][0],d[1]-s[a-1][1])),s.push([d[0],d[1],r])}return s}function wh(i){let t=0;return i.map((e,n)=>(n&&(t+=Math.hypot(e[0]-i[n-1][0],e[1]-i[n-1][1])),[e[0],e[1],t]))}function Co(i){let t=[i[0]];for(let e of i.slice(1))Math.hypot(e[0]-t[t.length-1][0],e[1]-t[t.length-1][1])>.05&&t.push(e);return t}function Xd(i,t=3){for(let e=0;e<t&&i.length>2;e++){let n=[i[0]];for(let s=0;s<i.length-1;s++){let r=i[s],a=i[s+1];n.push([.75*r[0]+.25*a[0],.75*r[1]+.25*a[1]],[.25*r[0]+.75*a[0],.25*r[1]+.75*a[1]])}n.push(i[i.length-1]),i=n}return i}var bi=(fe.acc||[]).filter(i=>i.s>Fe+25&&i.s<je-25).map((i,t)=>{var c;let e={id:t,s:i.s,k:i.k,w:i.w,q:(c=Lx[i.k])!=null?c:20},n=(l,h)=>{let d=Math.hypot(h[0]-l[0],h[1]-l[1])||1;return[(h[0]-l[0])/d,(h[1]-l[1])/d]},s=i.ent&&i.ent.length>=2?Xd(Co(i.ent.slice().reverse())):null,r=i.sal&&i.sal.length>=2?Xd(Co(i.sal)):null,a=s&&s.length>=2?n(s[s.length-2],s[s.length-1]):null,o=r&&r.length>=2?n(r[0],r[1]):null;if(a&&a[0]<-.25&&a[1]>=-.64){let l=s,h=l[l.length-1],d=a,u=[Mi,h[1]];{let g=(Mi-h[0])/d[0];u=[Mi,h[1]+d[1]*g]}let f=[Mi,u[1]+Math.max(6,Math.hypot(u[0]-h[0],u[1]-h[1]))],p=Wd(h,u,f),x=wh(Co([...l,...p.map(g=>[g[0],g[1]])]));e.ent={path:x,len:x[x.length-1][2],stopU:wh(l)[l.length-1][2],sMerge:f[1],sStop:h[1]}}if(o&&o[0]>.25&&o[1]>=-.64){let l=r,h=l[0],d=o,u=[Mi,h[1]-6];{let g=(Mi-h[0])/d[0];u=[Mi,h[1]+d[1]*g]}let f=[Mi,u[1]-Math.max(6,Math.hypot(h[0]-u[0],h[1]-u[1]))],p=Wd(f,u,h),x=wh(Co([...p.map(g=>[g[0],g[1]]),...l]));e.sal={path:x,len:x[x.length-1][2],sInicio:f[1]}}return e}).filter(i=>i.ent||i.sal);bi.forEach((i,t)=>{i.id=t});function cn(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Eh=class{constructor(t,e){this.sim=t,this.i=e,this.nLat=e===5?2:1,this.estado="MG",this.tIn=0,this.lat=0,this.forceOff=0,this.pedCall=!1,this.pedAct=!1,this.pedDisplay="DW",this.preempt=null,this.latCall=[!1,!1],this.vacio=[0,0],this.servir=[!1,!1],this.salto=0,this.latLanes=[t.latLane(e,0),t.latLane(e,1)],this.izqCall=!1,this.vacioIzq=0,this.izqCallD=[!1,!1],this.vacioIzqD=[0,0],this.aSolo=-1,this.hist=[]}tHastaVerde(){let t=this.plan,e=this.estado;return e==="MG"?0:e[0]==="A"?1e3:e==="MY"?t.y1+t.ar1+1e3:e==="MR"?1e3:e==="LG"?this.glFase()-this.tIn+t.y2+t.ar2:e==="LY"?t.y2-this.tIn+t.ar2:t.ar2-this.tIn}get plan(){return this.sim.plan.cr[this.i]}get tieneBahia(){return ii[0][this.i]||ii[1][this.i]}get C(){return this.sim.plan.C}get off(){return this.sim.offsets[this.i]}glFase(){return this.plan.Gl/this.nLat}proximoForceOff(t,e){let n=this.C,s=this.plan.Gm,r=this.off,a=Math.ceil((t+e-s-r)/n);return r+a*n+s}inicializar(t){let e=this.C,n=this.plan,s=this.nLat,r=this.glFase(),a=[["MG",n.Gm],["MY",n.y1],["MR",n.ar1]];for(let l=0;l<s;l++)a.push(["LG",r,l],["LY",n.y2,l],["LR",n.ar2,l]);this.tieneBahia&&n.Gi>0&&a.push(["AG",n.Gi],["AY",n.y1],["AR",n.ar1]);let o=((t-this.off)%e+e)%e,c=0;for(let[l,h,d]of a){if(o<c+h){this.estado=l,this.tIn=o-c,this.lat=d||0;break}c+=h}this.hist.push([t-this.tIn,this.estado==="MG"?1:this.estado==="AG"?2:0]),this.forceOff=this.estado==="MG"?t-this.tIn+n.Gm:this.proximoForceOff(t,0),this.servir=[!0,!0],this.estado==="LG"&&(this.pedAct=this.sim.opts.peaton)}tras(){let t=this.sim.opts;!this.preempt&&this.tieneBahia&&this.plan.Gi>0&&(!t.deteccion||this.izqCall)?(this.aSolo=t.deteccion&&t.anticipado&&this.izqCallD[0]!==this.izqCallD[1]?this.izqCallD[0]?0:1:-1,this.irA("AG")):this.irA("MG")}cabezal(t,e){let n=this.estado;return t==="M"?n==="MG"?"G":n==="MY"?"Y":this.aSolo===e&&(n==="AG"||n==="AY"||n==="AR")?"G":"R":t==="A"?this.aSolo>=0&&this.aSolo!==e?"R":n==="AG"?"G":n==="AY"?"Y":"R":n==="LG"&&this.lat===e?"G":n==="LY"&&this.lat===e?"Y":"R"}llamarPeaton(){return!this.sim.opts.peaton||this.i===5?!1:(this.pedCall||(this.pedCall=!0,this.sim.msg(this.i,this.i,"ped","bot\xF3n peatonal")),!0)}solicitarPreempt(t,e){if(this.preempt){this.preempt.vence=e+6;return}this.preempt={dir:t,desde:e,vence:e+6,ya:!1},this.sim.msg(this.i,this.i,"preempt","ambulancia "+(t>0?"\u2191":"\u2193"))}paso(t,e){let n=this.sim,s=n.opts,r=this.plan;this.tIn+=e;for(let o=0;o<this.nLat;o++){let c=this.latLanes[o],l=!1;for(let h of c)for(let d of h.cars)if(d.u>h.stopU-40&&d.u<h.stopU+3){l=!0;break}this.latCall[o]=l,this.vacio[o]=l?0:this.vacio[o]+e}{let o=!1;for(let c of[0,1]){let l=n.izqLane[c][this.i];if(l){for(let h of l.cars)if(h.u>l.stopU-40&&h.u<l.stopU+3){o=!0;break}}}this.izqCall=o,this.vacioIzq=o?0:this.vacioIzq+e;for(let c of[0,1]){let l=n.izqLane[c][this.i],h=!1;if(l){for(let d of l.cars)if(d.u>l.stopU-40&&d.u<l.stopU+3){h=!0;break}}this.izqCallD[c]=h,this.vacioIzqD[c]=h?0:this.vacioIzqD[c]+e}}if(this.preempt){let o=this.preempt;t>o.vence?(this.preempt=null,this.recuperar(t)):s.preempcion||(this.preempt=null)}let a=this.preempt;switch(this.estado){case"MG":if(a){this.forceOff=Math.max(this.forceOff,t+4);break}if(t>=this.forceOff&&this.tIn>=Nr){if(!(s.deteccion?this.latCall[0]||this.latCall[1]||this.pedCall||this.tieneBahia&&this.plan.Gi>0&&this.izqCall:!0)){this.forceOff=this.proximoForceOff(t+1,1),this.salto++;break}this.servir=s.deteccion?[this.latCall[0]||this.nLat===1&&this.pedCall,this.latCall[1]]:[!0,!0],this.irA("MY")}break;case"MY":this.tIn>=r.y1&&this.irA("MR");break;case"MR":if(this.tIn>=r.ar1){if(a){this.irA("MG");break}let o=this.servir[0]?0:this.nLat>1&&this.servir[1]?1:-1;o<0?this.tras():(this.lat=o,this.irA("LG"))}break;case"LG":{let o=this.glFase(),c=this.pedAct?Math.min(r.gped,o):0;this.pedDisplay=this.pedAct?this.tIn<Ex?"W":this.tIn<c?"F":"DW":"DW";let l=this.tIn>=o;if(s.deteccion&&!l){let h=Math.max(Tx,c);l=this.tIn>=h&&this.vacio[this.lat]>=2.5}a&&this.tIn>=3&&(l=!0),l&&this.irA("LY");break}case"LY":this.tIn>=r.y2&&this.irA("LR");break;case"LR":if(this.tIn>=r.ar2){let o=this.lat+1;!a&&o<this.nLat&&this.servir[o]?(this.lat=o,this.irA("LG")):this.tras()}break;case"AG":{let o=this.tIn>=r.Gi;s.deteccion&&!o&&(o=this.tIn>=Ax&&(this.aSolo>=0?this.vacioIzqD[this.aSolo]:this.vacioIzq)>=2),a&&this.tIn>=2&&(o=!0),o&&this.irA("AY");break}case"AY":this.tIn>=r.y1&&this.irA("AR");break;case"AR":this.tIn>=r.ar1&&this.irA("MG");break}this.estado!=="LG"&&(this.pedDisplay="DW")}irA(t){let e=this.sim.opts;this.estado=t,this.tIn=0,this.hist.push([this.sim.t,t==="MG"?1:t==="AG"?2:0]),this.hist.length>500&&this.hist.shift(),t==="LG"&&(this.pedAct=!!(e.peaton&&this.i!==5&&(this.pedCall||!e.deteccion)),this.pedAct&&(this.pedCall=!1)),t==="MG"&&(this.aSolo=-1,this.forceOff=this.proximoForceOff(this.sim.t,Nr),this.servir=[!0,!0])}recuperar(t){this.estado==="MG"&&(this.forceOff=this.proximoForceOff(t,Nr)),this.sim.msg(this.i,this.i,"sync","recupera coordinaci\xF3n")}},Or=class{constructor(t={}){this.opts=Object.assign({escenario:"semana",coordinar:!0,deteccion:!0,preempcion:!0,peaton:!0,puente:!1,anticipado:!0,semilla:20261214,auto:!1},t),this.t=0,this.plan=ni[this.opts.escenario],this.planKey=this.opts.escenario,this.msgs=[],this.bitacora=[],this.rngA=[cn(this.opts.semilla),cn(this.opts.semilla+1)],this.seqDir=[0,0],this.trayObj=null,this.tray=null,this.rngV=cn(this.opts.semilla+7),this.rngL=qe.map((e,n)=>cn(this.opts.semilla+100+n)),this.rngP=cn(this.opts.semilla+500),this.offsets=this.calcOffsets(this.planKey),this.lanes=[],this.armarCarriles(),this.ctrls=[];for(let e=0;e<6;e++)this.ctrls.push(new Eh(this,e));for(let e of this.ctrls)e.inicializar(0);this.nextArr=[[0,0],[0,0]],this.pend=[[],[]],this.latNext=qe.map(()=>0),this.latSeq=qe.map(()=>0),this.latPend=qe.map(()=>[]),this.rngAcc=bi.map((e,n)=>cn(this.opts.semilla+700+n)),this.accSeq=bi.map(()=>0),this.accPend=bi.map(()=>[]),this.accNext=bi.map((e,n)=>e.ent?this.expoAcc(n):1/0);for(let e=0;e<2;e++)this.nextArr[e]=this.expo(e,this.qDir(e));this.latNext=qe.map((e,n)=>this.expo(n+2,this.qLat(n))),this.ambs=[],this.peds=[],this.pedNext=[0,0,0,0,0,0],this.pedNext=this.pedNext.map((e,n)=>this.expoPed(n)),this.id=1,this.M={n:0,demora:[],paradas:[],sinParar:[],porDir:[[],[]],amb:[],pedEsperas:[],pedTPuente:[],pedTNivel:[],pedExpuestos:0,pedPuente:0,pedNivel:0,pedRefugio:0,salidas:0,latDemora:[],izq:0},this.conteo=[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0]],this.ventana=[],this.planDesde=0,this.cicloN=-1,this.trazas=[],this.nTraza=0}reaplicar(){this.offsets=this.calcOffsets(this.planKey);for(let t of this.ctrls)t.estado==="MG"&&(t.forceOff=t.proximoForceOff(this.t,Nr))}calcOffsets(t){let e=ni[t];return this.opts.coordinar?e.off.slice():(Gd[t]||Gd.finde).slice()}msg(t,e,n,s){this.msgs.push({de:t,a:e,tipo:n,texto:s,t:this.t}),(n!=="sync"||s)&&(this.bitacora.unshift({t:this.t,de:t,a:e,tipo:n,texto:s}),this.bitacora.length>12&&this.bitacora.pop())}expo(t,e){let n=t<2?this.rngA[t]:this.rngL[t-2];return this.t-Math.log(1-n())/Math.max(e/3600,1e-6)}qAcc(t){return bi[t].q*(this.esc.qLat/250)}expoAcc(t){return this.t-Math.log(1-this.rngAcc[t]())/Math.max(this.qAcc(t)/3600,1e-6)}expoPed(t){let e=this.lamPed(t)/3600;return this.t-Math.log(1-this.rngP())/Math.max(e,1e-6)}lamPed(t){if(t===5)return 0;let e=this.opts.escenario,n=e==="feria"?55:e==="finde"?38:20;return t===1?n*2.2:n}get esc(){return ni[this.opts.escenario]}qDir(t){return t===0?this.esc.qNB:this.esc.qSB}qLat(t){var n;let e=qe[t];return(e.c===5?this.esc.qLat6:this.esc.qLat)*((n=e.fr)!=null?n:1)}iniLateral(t,e){let n=gn-Hs;return Ur(t.c,t.lado,"in")?n-Math.min(n,Math.max(25,Vd(t.c,t.lado,e))):0}pickVia(t,e){let n=Ao(t.c,t.lado);return n?Math.min(n-1,Math.floor(e*n)):null}pickMov(t,e){if(!t.mov)return null;let n=0;for(let[s,r]of t.mov)if(n+=r,e<n)return s;return t.mov[t.mov.length-1][0]}armarCarriles(){this.main=[[],[]];for(let t=0;t<2;t++)for(let e=0;e<2;e++){let n=je-Fe,s={tipo:"main",dir:t,k:e,len:n,cars:[],stops:[],pedU:null};for(let r=0;r<6;r++){let a=r===5?Cn:[It[r]];for(let o of a){let c=t===0?o-Re:o+Re;s.stops.push({u:t===0?c-Fe:je-c,c:r,cab:"M"+t,s:c})}}s.stops.sort((r,a)=>r.u-a.u),s.bays=[],this.main[t].push(s),this.lanes.push(s)}this.izqLane=[[null,null,null,null,null,null],[null,null,null,null,null,null]];for(let t=0;t<2;t++)for(let e=0;e<6;e++){if(!ii[t][e])continue;let n=Px(t,e),s=qd(t,e),r=t===0?s-Re:s+Re,a={tipo:"izq",dir:t,c:e,k:0,tr:n,cars:[],stopU:Rn,len:Rn+n.L+Cx,stops:[{u:Rn,c:e,cab:"A"+t,s:r}]};this.izqLane[t][e]=a,this.lanes.push(a);let o=t===0?r-Rn-Fe:je-(r+Rn);this.main[t][0].bays.push({c:e,uStart:o,lane:a})}this.acc=bi.map(t=>{let e={a:t,ent:null,sal:null};return t.ent&&(e.ent={tipo:"acc",modo:"ent",acc:t.id,k:0,path:t.ent.path,len:t.ent.len,cars:[],stops:[],stopU:t.ent.stopU,uM:t.ent.sMerge-Fe},this.lanes.push(e.ent)),t.sal&&(e.sal={tipo:"acc",modo:"sal",acc:t.id,k:0,path:t.sal.path,len:t.sal.len,cars:[],stops:[],uEx:t.sal.sInicio-Fe},this.lanes.push(e.sal)),e}),this.lat=qe.map((t,e)=>{let n=[];for(let s=0;s<t.carriles;s++){let r={tipo:"lat",idx:e,c:t.c,lado:t.lado,k:s,len:2*gn,cars:[],stopU:gn-Hs,stops:[{u:gn-Hs,c:t.c,cab:"L"+t.fase}]};if(t.mov){let a=t.lado==="E"?1:-1,o=It[t.c]+t.sOff+a*(1.75+3.5*s);r.movs={};let c=0;for(let[l]of t.mov)r.movs[l]=Ix(a*Hs,o,l),c=Math.max(c,r.movs[l].L);r.len=gn-Hs+c+45}n.push(r),this.lanes.push(r)}return n})}latLane(t,e){let n=[];return qe.forEach((s,r)=>{s.c===t&&s.fase===e&&n.push(...this.lat[r])}),n}pose(t,e,n){if(t.tipo==="main"){let o=t.dir===0?Fe+e:je-e;return[(t.dir===0?1:-1)*Si[t.k],-o,t.dir===0?0:Math.PI]}if(t.tipo==="acc"){let o=t.path;if(e<=0){let u=o[0],f=o[1];return[u[0],-u[1],Math.atan2(-(f[0]-u[0]),f[1]-u[1])]}if(e>=t.len){let u=o[o.length-1],f=o[o.length-2];return[u[0],-u[1],Math.atan2(-(u[0]-f[0]),u[1]-f[1])]}let c=1;for(;c<o.length-1&&o[c][2]<e;)c++;let l=o[c-1],h=o[c],d=(e-l[2])/Math.max(h[2]-l[2],1e-6);return[l[0]+d*(h[0]-l[0]),-(l[1]+d*(h[1]-l[1])),Math.atan2(-(h[0]-l[0]),h[1]-l[1])]}if(t.tipo==="izq"){let o=t.tr,c=o.sg;if(e<=Rn)return[c*si,-(o.s0-c*(Rn-e)),t.dir===0?0:Math.PI];let l=e-Rn;if(l<=o.L){let h=1;for(;h<o.pts.length-1&&o.pts[h][2]<l;)h++;let d=o.pts[h-1],u=o.pts[h],f=(l-d[2])/Math.max(u[2]-d[2],1e-6),p=d[0]+f*(u[0]-d[0]),x=d[1]+f*(u[1]-d[1]);return[p,-x,Math.atan2(-(u[0]-d[0]),u[1]-d[1])]}return[o.P2[0]-c*(l-o.L),-o.st,c>0?Math.PI/2:-Math.PI/2]}if(t.movs){let o=qe[t.idx],c=o.lado==="E"?1:-1,l=t.movs[n&&n.mov||Object.keys(t.movs)[0]],h=gn-Hs,d=It[t.c]+o.sOff+c*(1.75+3.5*t.k);if(e<=h)return[c*(gn-e),-d,c>0?Math.PI/2:-Math.PI/2];let u=e-h;if(u<=l.L){let p=1;for(;p<l.pts.length-1&&l.pts[p][2]<u;)p++;let x=l.pts[p-1],g=l.pts[p],m=(u-x[2])/Math.max(g[2]-x[2],1e-6);return[x[0]+m*(g[0]-x[0]),-(x[1]+m*(g[1]-x[1])),Math.atan2(-(g[0]-x[0]),g[1]-x[1])]}let f=l.pts[l.pts.length-1];return[f[0],-(f[1]+l.fin*(u-l.L)),l.fin>0?0:Math.PI]}let s=qe[t.idx],r=It[s.c]+s.sOff,a=(s.lado==="E"?1:-1)*(1.75+3.5*t.k);return s.lado==="E"?[gn-e,-(r+a),Math.PI/2]:[-gn+e,-(r+a),-Math.PI/2]}nuevoVehiculo(t){let e=this.rngV,n=t==="amb"?6.2:e()<.05?9:4.5,s=Math.floor(e()*7);return{id:this.id++,u:0,v:0,len:n,v0:t==="amb"?16.7:12.5*(.88+.24*e()),col:s,tipo:t,t0:this.t,paradas:0,parado:!1,desv:0}}spawnMain(){for(let t=0;t<2;t++){for(;this.t>=this.nextArr[t];){let e=this.nuevoVehiculo("car");e.dir=t,e.seq=this.seqDir[t]++;let n=cn(((this.opts.semilla|0)+1)*2654435761+t*40503+e.seq*2246822519>>>0);e.len=n()<.05?9:4.5,e.col=Math.floor(n()*7),e.v0=12.5*(.88+.24*n()),this.trayObj&&this.trayObj.d===t&&e.seq===this.trayObj.seq&&(e.len=4.5,e.tray=!0,e.noGira=!0,this.tray=e,this.trayObj=null),e.exitAt=t===0&&!e.tray&&e.len<6?this.exitAcc(e.seq):-1,this.pend[t].push(e),this.nextArr[t]=this.expo(t,this.qDir(t))}for(;this.pend[t].length;){let e=null,n=-1;for(let r of this.main[t]){let a=r.cars[r.cars.length-1],o=a?a.u-a.len:1e9;o>n&&(n=o,e=r)}let s=this.pend[t][0];if(t===0&&s.exitAt>=0){let r=this.main[0][1],a=r.cars[r.cars.length-1],o=a?a.u-a.len:1e9;o>=9&&(e=r,n=o)}if(n<9)break;this.pend[t].shift(),s.u=0,s.v=Math.min(s.v0*.9,n>40?99:6),s.lane=e,s.t0=this.t,this.nTraza++%9===0&&(s.traza={dir:t,pts:[]},this.trazas.push(s.traza)),e.cars.push(s)}}qe.forEach((t,e)=>{for(;this.t>=this.latNext[e];){let n=this.latSeq[e]++,s=cn(((this.opts.semilla|0)+1)*2654435761+(e+11)*40503+n*2246822519>>>0),r={L:this.lat[e][Math.floor(s()*this.lat[e].length)],mov:this.pickMov(t,s()),r:s(),len:s()<.05?9:4.5,col:Math.floor(s()*7),v0:9.5*(.9+.2*s()),t:this.t,r2:s()};r.via=this.pickVia(t,r.r),this.latPend[e].length<40&&this.latPend[e].push(r),this.latNext[e]=this.expo(e+2,this.qLat(e))}for(;this.latPend[e].length;){let n=this.latPend[e][0],s=n.L,r=this.iniLateral(t,n.via),a=s.cars[s.cars.length-1];if(a&&a.u-a.len<=r+9)break;this.latPend[e].shift(),s.cars.push({id:this.id++,u:r,u0:r,v:6,len:n.len,v0:n.v0,col:n.col,tipo:"car",t0:n.t,paradas:0,parado:!1,desv:0,mov:n.mov,via:n.via,r2:n.r2,lane:s,lat:!0})}})}spawnAcc(){bi.forEach((t,e)=>{if(!t.ent)return;for(;this.t>=this.accNext[e];){let s=this.accSeq[e]++,r=cn(((this.opts.semilla|0)+1)*2654435761+(e+61)*40503+s*2246822519>>>0),a={len:r()<.04?9:4.5,col:Math.floor(r()*7),v0:8*(.9+.2*r()),vh:12.5*(.88+.24*r()),t:this.t};this.accPend[e].length<8?this.accPend[e].push(a):this.M.accPerdidas=(this.M.accPerdidas||0)+1,this.accNext[e]=this.expoAcc(e)}let n=this.acc[e].ent;for(;this.accPend[e].length;){let s=n.cars[n.cars.length-1];if(s&&s.u-s.len<=10)break;let r=this.accPend[e].shift();n.cars.push({id:this.id++,u:0,v:4,len:r.len,v0:r.v0,col:r.col,tipo:"car",t0:r.t,paradas:0,parado:!1,desv:0,lane:n,dAcc:!0,noGira:!0,pasa:!1,vh:r.vh})}})}huecoAcc(t,e){let n=this.main[0][1],s=t.uM-6,r=null,a=null;for(let h of n.cars)if(h.u>s)r=h;else{a=h;break}let o=(e.espera||0)>12;if((e.espera||0)>30&&(!r||!a||r.u-r.len-a.u>=e.len+3))return!0;let c=r?r.u-r.len-(s+2.3):1e9,l=a?s-2.3-(a.u+(o?a.v*1.5:a.v*4)):1e9;return c>=(o?5:8)&&l>=(o?5+.5*(a?a.v:0):7)}fusionAcc(t,e){let n=this.main[0][1],s=t.uM,r=0;for(;r<n.cars.length&&n.cars[r].u>s;)r++;let a=r>0?n.cars[r-1]:null,o=n.cars[r],c=a?a.u-a.len-.5:1/0,l=o?o.u+e.len+.3:-1/0;for(s=Math.min(s,c),s<l&&l<=c&&(s=l),r=0;r<n.cars.length&&n.cars[r].u>s;)r++;let h=n.cars[r];return h&&h.u>s-e.len-.5&&(h.v=Math.min(h.v,Math.max(e.v,2)*.8)),e.lane=n,e.u=s,e.xoff=0,e.t0=this.t,e.pasa=!0,e.v0=e.vh||12.5,s>It[0]-60-Fe&&(e.contado=!0),n.cars.splice(r,0,e),this.M.accIn=(this.M.accIn||0)+1,!0}exitAcc(t){for(let e of this.acc){if(!e.sal)continue;if(cn(((this.opts.semilla|0)+1)*2654435761+(e.a.id+91)*40503+t*2246822519>>>0)()<this.qAcc(e.a.id)/this.qDir(0))return e.a.id}return-1}acel(t,e,n){let c=e.v0,l=1e9,h=e.v;if(n&&(l=n.u-n.len-e.u,h=n.v),t.tipo==="acc"&&t.modo==="ent"&&!e.pasa){let p=t.stopU-e.u;p>-.5&&p<l&&(l=Math.max(p,.1),h=0)}for(let p of t.stops){if(p.u<e.u+.01)continue;if(p.u-e.u>140)break;let g=this.ctrls[p.c].cabezal(p.cab[0],p.cab.length>1?+p.cab[1]:0);if(g==="G")continue;let m=p.u-e.u;if(!(g==="Y"&&m<e.v*e.v/(2*3.5))){m<l&&(l=m,h=0);break}}if(t.pedUs)for(let p of t.pedUs)p>e.u&&p-e.u<l&&(l=p-e.u-1.5,h=0);let d=e.v-h,u=2+Math.max(0,e.v*1.4+e.v*d/(2*Math.sqrt(1.5*2.5))),f=1.5*(1-Math.pow(e.v/c,4)-Math.pow(u/Math.max(l,.1),2));return Math.max(f,-9)}moverCarril(t,e){let n=t.cars,s=null,r=null;for(let a=0;a<n.length;a++){let o=n[a],c=a>0?n[a-1]:null;t.tipo==="acc"&&t.modo==="ent"&&!o.pasa&&t.stopU-o.u<4&&(o.espera=(o.espera||0)+e,this.huecoAcc(t,o)&&(o.pasa=!0));let l=this.acel(t,o,c);if(o.acc=l,o.v=Math.max(0,o.v+l*e),o.u+=o.v*e,o.v<.5?o.parado||(o.parado=!0,o.paradas++):o.v>2.5&&(o.parado=!1),o.xoff&&(o.xoff*=Math.pow(.5,e/.55),Math.abs(o.xoff)<.01&&(o.xoff=0)),t.tipo==="main"&&t.dir===0&&t.k===1&&o.seq!==void 0&&!o.noGira&&!o.tray&&o.len<6)for(let h of this.acc)h.sal&&o.u>=h.sal.uEx&&o.u<h.sal.uEx+14&&!(o.exDec&&o.exDec[h.a.id])&&((o.exDec=o.exDec||{})[h.a.id]=!0,o.exitAt===h.a.id&&(r=r||[]).push([o,h]));if(t.bays&&t.bays.length&&o.len<6&&o.tipo==="car"&&!o.noGira)for(let h of t.bays)o.u>=h.uStart&&o.u<h.uStart+12&&!(o.dec&&o.dec[h.c])&&((o.dec=o.dec||{})[h.c]=!0,this.rngV()<Rx&&(s=s||[]).push([o,h]))}if(s)for(let[a,o]of s){let c=o.lane.cars[o.lane.cars.length-1];c&&c.u-c.len<9||(n.splice(n.indexOf(a),1),a.xoff=(t.dir===0?1:-1)*(Si[0]-si),a.u=Math.max(0,a.u-o.uStart),a.lane=o.lane,a.izq=!0,a.nLeft=1,o.lane.cars.push(a),this.M.izq++)}if(r)for(let[a,o]of r){n.splice(n.indexOf(a),1),a.u=Math.max(0,a.u-o.sal.uEx),a.lane=o.sal,a.dAcc=!0,a.pasa=!0,a.v0=Math.min(a.v0,9);let c=0;for(;c<o.sal.cars.length&&o.sal.cars[c].u>a.u;)c++;o.sal.cars.splice(c,0,a),this.M.accOut=(this.M.accOut||0)+1}for(;n.length&&n[0].u>t.len;)if(t.tipo==="acc"&&t.modo==="ent"){if(!this.fusionAcc(t,n[0]))break;n.shift()}else this.salida(t,n.shift())}seguirViaje(t,e=2){this.tray=null,this.trayObj={d:t,seq:this.seqDir[t]+e}}salida(t,e){t.tipo==="main"&&(e.fin=this.t);let n=this.t-e.t0;if(!(t.tipo==="izq"||t.tipo==="acc")&&!e.dAcc)if(t.tipo==="main"){let s=Math.max(0,n-(t.len-0)/e.v0);this.M.demora.push(s),this.M.paradas.push(e.paradas),this.M.sinParar.push(e.paradas===0?1:0),this.M.porDir[t.dir].push(s),this.M.demora.length>300&&(this.M.demora.shift(),this.M.paradas.shift(),this.M.sinParar.shift()),this.M.porDir[t.dir].length>200&&this.M.porDir[t.dir].shift(),this.M.salidas++}else this.M.latDemora.push(Math.max(0,n-(t.len-(e.u0||0))/e.v0)),this.M.latDemora.length>200&&this.M.latDemora.shift()}lanzarAmbulancia(t){let e=this.nuevoVehiculo("amb");return e.dir=t,e.u=0,e.v=14,e.t0=this.t,e.sigue=!0,e.cruzados=[],this.ambs.push(e),this.msg(0,0,"preempt","ambulancia en camino "+(t===0?"\u2191 norte":"\u2193 sur")),e}ambPos(t){return t.dir===0?Fe+t.u:je-t.u}pasoAmb(t,e){let n=this.main[t.dir][0],s=this.opts,r=16.7;if(s.preempcion)for(let o of n.stops){let c=o.u-t.u;if(c<-2||c>330)continue;let l=this.ctrls[o.c];if(c/Math.max(t.v,8)<22){if(!l.preempt){let h=t.dir===0?o.c-1:o.c+1;h>=0&&h<=5&&h!==o.c&&this.msg(h,o.c,"preempt","aviso por la red")}l.solicitarPreempt(t.dir===0?1:-1,this.t)}}for(let o of n.stops){if(o.u<t.u-2)continue;let c=o.u-t.u;if(c>130)break;let l=this.ctrls[o.c],h=l.cabezal("M",t.dir);if(h!=="G"&&!(s.preempcion&&l.preempt)){c<40&&(r=Math.min(r,3.2+.18*Math.max(0,c-8)));break}if(h!=="G"&&s.preempcion&&l.preempt){c<25&&(r=Math.min(r,7));break}}let a=r>t.v?2.2:-4;t.v=Math.max(.5,t.v+Math.sign(r-t.v)*Math.min(Math.abs(r-t.v),Math.abs(a)*e)),t.u+=t.v*e;for(let o of n.stops)if(t.u>o.u+3&&!t.cruzados.includes(o.u)){t.cruzados.push(o.u);let c=this.ctrls[o.c];c.preempt&&t.cruzados.length&&(c.preempt.vence=Math.min(c.preempt.vence,this.t+1.5))}t.u>n.len&&(this.M.amb.push({t:this.t-t.t0,dir:t.dir}),this.ultimaAmb={tr:t.tr||[],dir:t.dir,t:this.t},this.ambs.splice(this.ambs.indexOf(t),1))}nuevoPeaton(t,e){let n=this.rngP,s=n()<.5?"W":"E",r=.85+.5*n()+(n()<.12?-.25:0),a=t===1&&this.opts.puente&&n()<Dx,o={id:this.id++,c:t,desde:s,v:Math.max(.6,r),x:s==="W"?-13:13,estado:"espera",t0:this.t,puente:a,ruta:null,k:0,y:0,dist:0};if(a){let c=s==="W"?-1:1;o.ruta=[[c*16,It[1],0],[c*16,Be+72,0],[c*16,Be,6.2],[-c*16,Be,6.2],[-c*16,Be+72,0],[-c*16,It[1],0]],o.estado="puente",o.x=c*16,o.s=It[1],o.seg=0,o.v=Math.min(o.v,1.05),this.M.pedPuente++}else o.s=It[t]+(n()<.5?-6:6),this.opts.peaton&&this.ctrls[t].llamarPeaton();return this.peds.push(o),o}pasoPeatones(t){for(let e of[0,1])for(let n of this.main[e])n.pedUs=[];for(let e=0;e<6;e++)this.t>=this.pedNext[e]&&(this.nuevoPeaton(e),this.pedNext[e]=this.expoPed(e));for(let e of this.peds){let n=this.ctrls[e.c];if(e.estado==="puente"){let r=e.ruta[e.seg],a=e.ruta[e.seg+1];if(!a){e.estado="fin",this.M.pedTPuente.push(this.t-e.t0);continue}let o=a[0]-e.x,c=a[1]-e.s,l=a[2]-e.y,h=Math.hypot(o,c),d=e.v*t*(l>.01?.9:1);h<=d?(e.x=a[0],e.s=a[1],e.y=a[2],e.seg++):(e.x+=o/h*d,e.s+=c/h*d,e.y=r[2]+(a[2]-r[2])*(1-Math.hypot(a[0]-e.x,a[1]-e.s)/Math.hypot(a[0]-r[0],a[1]-r[1])));continue}let s=e.desde==="W"?1:-1;if(e.estado==="espera")this.opts.peaton?n.pedDisplay==="W"&&13/e.v+1<=n.tHastaVerde()&&(e.estado="cruza",e.t1=this.t,this.M.pedNivel++):this.t-e.t0>4&&this.huecoPeaton(e)&&(e.estado="cruza",e.t1=this.t,this.M.pedExpuestos++,this.M.pedNivel++);else if(e.estado==="cruza"||e.estado==="refugio"){if(e.estado==="refugio"){n.pedDisplay==="W"&&13/e.v+1<=n.tHastaVerde()?e.estado="cruza":(n.llamarPeaton(),this.bloquear(e));continue}let r=e.x+s*e.v*t,a=e.x*s<0&&r*s>=0;if(this.opts.peaton&&a&&(13/e.v+1>n.tHastaVerde()||n.pedDisplay==="DW"&&n.estado!=="LG"&&n.estado!=="LY"&&n.estado!=="LR")){e.estado="refugio",e.xRef=e.x,this.M.pedRefugio++;continue}e.x=r,this.bloquear(e),e.x*s>13&&(e.estado="fin",this.M.pedEsperas.push(this.t-e.t0),this.M.pedTNivel.push(this.t-e.t0))}}this.peds=this.peds.filter(e=>e.estado!=="fin");for(let e of["pedEsperas","pedTPuente","pedTNivel"])this.M[e].length>120&&this.M[e].splice(0,this.M[e].length-120)}huecoPeaton(t){for(let e of[0,1])for(let n of this.main[e]){let s=t.s,r=e===0?s-Fe:je-s;for(let a of n.cars){let o=r-a.u;if(o>-6&&o<a.v*5.5+6)return!1}}return!0}bloquear(t){for(let e of[0,1])for(let n of this.main[e]){let s=(e===0?1:-1)*Si[n.k],r=e===0?t.s-Fe:je-t.s;Math.abs(t.x-s)<2.4&&n.pedUs.push(r)}}fijarEscenario(t,e){this.opts.escenario=t,(e||!this.opts.auto)&&this.cambiarPlan(t)}cambiarPlan(t){if(t!==this.planKey){this.planKey=t,this.plan=ni[t],this.offsets=this.calcOffsets(t);for(let e of this.ctrls)e.estado==="MG"&&(e.forceOff=e.proximoForceOff(this.t,Nr));this.planDesde=this.t,this.msg(0,5,"plan","plan \xAB"+this.plan.nombre+"\xBB")}}detectarPlan(){let t=this.ventana.filter(s=>s>this.t-180);if(this.ventana=t,this.t-this.planDesde<150)return;let e=t.length*20,n=this.planKey;this.planKey==="semana"&&e>1300?n=e>1800?"feria":"finde":this.planKey==="finde"?e>1850?n="feria":e<1200&&(n="semana"):this.planKey==="feria"&&e<1700&&(n=e<1200?"semana":"finde"),n!==this.planKey&&this.cambiarPlan(n)}paso(t){this.t+=t,this.spawnMain(),this.spawnAcc();let e=Math.floor(this.t/this.plan.C);if(e!==this.cicloN&&(this.cicloN=e,this.opts.coordinar))for(let n=0;n<6;n++)n!==2&&this.msg(2,n,"sync","");for(let n of this.ctrls)n.paso(this.t,t);for(let n of this.lanes)this.moverCarril(n,t);for(let n of this.ambs.slice())this.pasoAmb(n,t);if(this.pasoPeatones(t),Math.abs(this.t*10%10)<1){for(let n of[0,1])for(let s of this.main[n])for(let r of s.cars)r.traza&&r.traza.pts.push([this.t,n===0?Fe+r.u:je-r.u]);for(let n of this.ambs)n.tr=n.tr||[],n.tr.push([this.t,n.dir===0?Fe+n.u:je-n.u]);for(;this.trazas.length&&this.trazas[0].pts.length&&this.trazas[0].pts[this.trazas[0].pts.length-1][0]<this.t-220;)this.trazas.shift()}for(let n=0;n<2;n++)for(let s of this.main[n])for(let r of s.cars){let a=n===0?It[0]-60-Fe:je-(It[5]+60);!r.contado&&r.u>=a&&(r.contado=!0,this.conteo[0][n]++,n===0&&this.ventana.push(this.t))}this.opts.auto&&Math.floor(this.t*10)%20===0&&this.detectarPlan()}avanzar(t){let e=Math.round(t/.1);for(let n=0;n<e;n++)this.paso(.1)}stats(){let t=n=>n.length?n.reduce((s,r)=>s+r,0)/n.length:0,e=this.M;return{demora:t(e.demora),paradas:t(e.paradas),sinParar:t(e.sinParar),n:e.salidas,demoraNB:t(e.porDir[0]),demoraSB:t(e.porDir[1]),lat:t(e.latDemora),amb:e.amb.slice(),pedEspera:t(e.pedEsperas),tPuente:e.pedTPuente.length?t(e.pedTPuente):null,tNivel:e.pedTNivel.length?t(e.pedTNivel):null,expuestos:e.pedExpuestos,puente:e.pedPuente,nivel:e.pedNivel,refugio:e.pedRefugio,izq:e.izq}}colas(){let t=[];for(let e=0;e<6;e++){let n=[0,0];for(let s=0;s<2;s++){let r=e===5?s===0?Cn[0]-Re:Cn[1]+Re:s===0?It[e]-Re:It[e]+Re,a=s===0?r-Fe:je-r,o=0;for(let c of this.main[s])for(let l of c.cars)l.v<2.5&&l.u<a+1&&l.u>a-160&&o++;n[s]=o*7/2}t.push(n)}return t}},Dx=.35;var Jt=i=>-i;function Ux(i,t){let e=new Ft(t),n=i.attributes.position.count,s=new Float32Array(n*3);for(let r=0;r<n;r++)s[r*3]=e.r,s[r*3+1]=e.g,s[r*3+2]=e.b;return i.setAttribute("color",new xe(s,3)),i}var kn=class{constructor(){this.l=[]}caja(t,e,n,s,r,a,o,c=0,l=0){let h=new ke(t,e,n);return l&&h.rotateX(l),c&&h.rotateY(c),h.translate(s,r,a),this.geo(h,o)}geo(t,e){return t.index&&(t=t.toNonIndexed()),this.l.push(Ux(t,e)),this}malla(t,e=!0){let n=Nd(this.l,!1),s=new $t(n,t);return s.castShadow=e,s.receiveShadow=!0,s}},Po=()=>new Tn({vertexColors:!0,roughness:.92,metalness:0,flatShading:!0}),Nx=()=>new ve({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Ah=3882821,Yd=4409165,Vs=12432807,Ox=14078148,kx=7311938,Rh=9404010,Zd=4869458,Io=[15918019,15320170,14711391,16032353,14205861,16775920,10276832,11913626,14263731,13204323,16177312,15261904],$d=[11818815,10570293,12871754],Jd=[14238266,15774761,2981816,3120746,15233866,9329576];function Fx(i,t){let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){let r=t[n],a=t[s];r[1]>i[1]!=a[1]>i[1]&&i[0]<(a[0]-r[0])*(i[1]-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}var Bx=i=>{let t=0,e=0;for(let n of i)t+=n[0],e+=n[1];return[t/i.length,e/i.length]};function jd(i){let t=null;for(let h=0;h<i.length-1;h++){let d=i[h],u=i[h+1],f=Math.hypot(u[0]-d[0],u[1]-d[1]);if(f<1)continue;let p=(u[0]-d[0])/f,x=(u[1]-d[1])/f,g=1e9,m=-1e9,M=1e9,b=-1e9;for(let k of i){let C=k[0]*p+k[1]*x,P=-k[0]*x+k[1]*p;g=Math.min(g,C),m=Math.max(m,C),M=Math.min(M,P),b=Math.max(b,P)}let y=(m-g)*(b-M);(!t||y<t.A)&&(t={A:y,ux:p,uz:x,u0:g,u1:m,v0:M,v1:b})}if(!t)return null;let{ux:e,uz:n,u0:s,u1:r,v0:a,v1:o}=t,c=(s+r)/2,l=(a+o)/2;return{x:c*e-l*n,z:c*n+l*e,w:r-s,d:o-a,ry:Math.atan2(-n,e)}}function Kd(){let i=new Ae,t=cn(7),e=(T,A)=>T+(A-T)*t(),n=T=>T[Math.floor(t()*T.length)],s=[],r=new fn,a=new fn,o=new fn,c=new fn,l=new fn,h=new fn,d=-210,u=1460,f=new Set,p=(T,A)=>Math.round(T/2)*100003+Math.round(A/2),x=(T,A,L)=>{for(let v=-L;v<=L;v+=2)for(let _=-L;_<=L;_+=2)v*v+_*_<=L*L&&f.add(p(T+v,A+_))},g=(T,A,L=0)=>{for(let v=-L;v<=L;v+=2)for(let _=-L;_<=L;_+=2)if(f.has(p(T+v,A+_)))return!1;return!0},m=(T,A=0)=>{let L=1e9,v=-1e9,_=1e9,R=-1e9;for(let B of T)L=Math.min(L,B[0]),v=Math.max(v,B[0]),_=Math.min(_,B[1]),R=Math.max(R,B[1]);for(let B=L-A;B<=v+A;B+=2)for(let F=_-A;F<=R+A;F+=2)f.add(p(B,F))},M=Ki(560);r.poligono([[M[0]-5e3,M[1]-5e3],[M[0]+5e3,M[1]-5e3],[M[0]+5e3,M[1]+5e3],[M[0]-5e3,M[1]+5e3]],-.08,10267498);let b=[9412703,11773034,8165973,12759674,8822883,11051359],y=[];for(let T=0;T<60;T++){let A=e(0,Math.PI*2),L=e(520,1700),v=M[0]+Math.cos(A)*L,_=M[1]+Math.sin(A)*L*.9,R=e(70,240),B=e(60,200),F=e(0,Math.PI),D=b[T%b.length];if(mn(v,_)[0]<380)continue;let X=Math.cos(F),G=Math.sin(F),tt=[[-R/2,-B/2],[R/2,-B/2],[R/2,B/2],[-R/2,B/2]].map(nt=>[v+nt[0]*X+nt[1]*G,_-nt[0]*G+nt[1]*X]);if(r.poligono(tt,-.07+T*4e-4,D),y.push({X:v,Zz:_,w:R,d:B,ry:F,col:D}),T%5===0)for(let nt=-R/2+3;nt<R/2-2;nt+=3.2){let Y=[nt,-B/2+2],st=[nt,B/2-2],ut=at=>[v+at[0]*X+at[1]*G,_-at[0]*G+at[1]*X];l.cinta([ut(Y),ut(st)],1.1,-.04,4155956)}}let k=(T,A,L,v,_,R,B,F=4)=>{let D=typeof v=="function"?v:()=>v,X=typeof _=="function"?_:()=>_;for(let G=A;G<L;G+=F){let tt=Math.min(G+F,L),nt=(G+tt)/2,Y=oe(D(nt),G),st=oe(X(nt),G),ut=oe(X(nt),tt),at=oe(D(nt),tt);T.quad([Y[0],R,Y[1]],[at[0],R,at[1]],[ut[0],R,ut[1]],[st[0],R,st[1]],B,!0)}},C=(T,A,L,v,_,R,B)=>{let F=oe(A,v),D=oe(L,v),X=oe(L,_),G=oe(A,_);T.quad([F[0],R,F[1]],[G[0],R,G[1]],[X[0],R,X[1]],[D[0],R,D[1]],B,!0)},P=[...It.slice(0,5),1233],N=T=>{for(let A=0;A<5;A++)if(Math.abs(T-It[A])<7.5)return!0;return T>1212&&T<1254},E=[[],[]];for(let T=0;T<2;T++)for(let A=0;A<6;A++)if(ii[T][A]){let L=A===5?Cn[T]:It[A],v=T===0?L-Re:L+Re;E[T].push(T===0?[v-Rn,v]:[v,v+Rn])}let S=(T,A)=>E[T].some(L=>A>=L[0]-2&&A<=L[1]+2);k(a,d,u,3,10,.07,Ah),k(a,d,u,-10,-3,.07,Yd);for(let T=d;T<u;T+=4){let A=T+2;if(N(A)){C(a,-3.2,3.2,T,T+4,.07,Ah);continue}let L=S(1,A)?-.25:-3.2,v=S(0,A)?.25:3.2;C(a,L,v,T,T+4,.2,Ox),v-L>1.2&&C(h,L+.3,v-.3,T,T+4,.215,kx),S(0,A)&&C(a,.25,3,T,T+4,.07,Ah),S(1,A)&&C(a,-3,-.25,T,T+4,.07,Yd)}k(a,d,u,10,12.6,.12,Vs),k(a,d,u,-12.6,-10,.12,Vs),k(r,d,u,12.6,19.6,.05,8824148),k(r,d,u,-19.6,-12.6,.05,8824148);for(let T of[1,-1]){for(let A=d;A<u;A+=9)!N(A)&&!N(A+3.6)&&C(o,T*6.5-.07,T*6.5+.07,A,A+3.6,.14,15790056);for(let A=d;A<u;A+=4){let L=A+2;if(N(L))continue;let v=T>0?0:1,_=S(v,L);C(o,T*3.1-.07,T*3.1+.07,A,A+4,.14,_?15790056:15254588),C(o,T*9.85-.07,T*9.85+.07,A,A+4,.14,15790056)}}for(let T=0;T<5;T++){for(let A of[-6,6]){for(let v=-9.4;v<=9.4;v+=1.1)Math.abs(v)<3||C(o,v-.275,v+.275,It[T]+A-1.5,It[T]+A+1.5,.155,16118762);let L=oe(0,It[T]+A);c.caja(1,.36,3.4,L[0],.07,L[1],13682872,ti(It[T]+A)),C(o,-.4,.4,It[T]+A-1.5,It[T]+A+1.5,.45,10133670)}C(o,3.2,10,It[T]-9.4,It[T]-8.95,.155,16118762),C(o,-10,-3.2,It[T]+8.95,It[T]+9.4,.155,16118762)}for(let T of Cn)C(o,3.2,10,T-9.4,T-8.95,.155,16118762),C(o,-10,-3.2,T+8.95,T+9.4,.155,16118762);for(let T=0;T<2;T++)for(let A=0;A<6;A++)if(ii[T][A]){let L=A===5?Cn[T]:It[A],v=T===0?L-Re:L+Re,_=T===0?1:-1,R=v-_*14,B=R+_*2.4,F=_*si;C(o,F-.17,F+.17,Math.min(R,B),Math.max(R,B),.15,16118762);let D=oe(F-_*1.3,B),X=oe(F,B-_*.8),G=oe(F,B+_*.8);o.tri([D[0],.15,D[1]],[X[0],.15,X[1]],[G[0],.15,G[1]],16118762,!0)}let O=[],J=(T,A)=>T.map((L,v)=>{let _=T[Math.max(0,v-1)],R=T[Math.min(T.length-1,v+1)],B=R[0]-_[0],F=R[1]-_[1],D=Math.hypot(B,F)||1;return[L[0]-F/D*A,L[1]+B/D*A]}),q=(T,A,L,v,_=1)=>{let R=A==="E"?1:-1,B=It[T]+L+(_===2?R*3.5:0),F=R*1.75,D=Ur(T,A,"in"),X=Ur(T,A,"out");if(!D&&!X){let G=nt=>{let Y=[];for(let st=10;st<=10+gn+1e-6;st+=10)Y.push(oe(R*st,B+nt));return Y},tt=G(0);for(let nt=1;nt<tt.length;nt++)O.push([tt[nt-1],tt[nt],5]);a.cinta(tt,8.2,.065,Rh),s.push({k:"lat",id:T+A+"recta",pts:tt.map(nt=>[nt[0],nt[1]]),termina:!1,w:8.2});for(let nt of[5.3,-5.3])a.cinta(G(nt),2,.1,Vs);for(let nt=0;nt<gn;nt+=8)C(o,R*(16+nt)-1.5,R*(16+nt)+1.5,B-.06,B+.06,.14,15261641)}else{let G=st=>st==="residential"||st==="living_street"||st==="pedestrian"||st==="unclassified"?Rh:Zd,tt=(st,ut,at=[1,-1])=>{for(let dt of at)a.cinta(J(st,dt*(ut/2+.6)),1.2,.07,Vs)},nt=(st,ut)=>{for(let at=1;at<st.length-2;at++)O.push([st[at-1],st[at],ut/2+1.6])},Y=(st,ut)=>{let at=Math.floor(st.length/2),dt=st[at],Pt=st[Math.min(st.length-1,at+1)],Ot=[Pt[0]-dt[0],Pt[1]-dt[1]],Lt=[-Ot[1],Ot[0]],U=ut[Math.min(at,ut.length-1)],gt=[U[0]-dt[0],U[1]-dt[1]];return Lt[0]*gt[0]+Lt[1]*gt[1]>0?[-1]:[1]};if(D&&X&&Hd(T,A)){let st=Ro(T,A,"in",-(B+F)),ut=Ro(T,A,"out",-(B-F)),at=st.map((dt,Pt)=>[(dt[0]+ut[Pt][0])/2,(dt[1]+ut[Pt][1])/2]);at.termina=st.termina,at.w=st.w,a.cinta(at,Math.max(at.w,6),.065,G(st.k)),a.cinta(at.slice(0,4),Math.max(at.w,6),.135,G(st.k)),tt(at,Math.max(at.w,6)),nt(at,Math.max(at.w,6)),s.push({k:"lat",id:T+A+"ambos",pts:at.map(dt=>[dt[0],dt[1]]),termina:!!at.termina,w:Math.max(at.w,6)})}else{let st={};for(let ut of["in","out"])(ut==="in"?D:X)&&(st[ut]=Ro(T,A,ut,-(B+(ut==="in"?F:-F))));for(let ut of["in","out"]){let at=st[ut];at&&(a.cinta(at,at.w,.065,G(at.k)),a.cinta(at.slice(0,4),at.w,.135,G(at.k)),tt(at,at.w,st.in&&st.out?Y(at,st[ut==="in"?"out":"in"]):[1,-1]),nt(at,at.w),s.push({k:"lat",id:T+A+ut,pts:at.map(dt=>[dt[0],dt[1]]),termina:!!at.termina,w:at.w}))}}}if(v&&D)for(let G=-1;G<=1;G++)C(o,R*14.5,R*15.1,B+F+G*1.1-.27,B+F+G*1.1+.27,.15,16118762);else if(v)for(let G=-3;G<=3;G++)C(o,R*14.5,R*15.1,B+G*1.1-.27,B+G*1.1+.27,.15,16118762)};for(let T of qe)q(T.c,T.lado,T.sOff,!0,T.carriles);for(let[T,A]of[[2,-1],[3,-1],[4,-1]])q(T,A>0?"E":"W",0,!1);let K=(T,A)=>{for(let[L,v,_]of O){let R=v[0]-L[0],B=v[1]-L[1],F=R*R+B*B,D=Math.max(0,Math.min(1,((T-L[0])*R+(A-L[1])*B)/F));if(Math.hypot(T-L[0]-D*R,A-L[1]-D*B)<_)return!0}return!1};function ot(T){return T}for(let T=d;T<u;T+=3)for(let A=-23;A<=23;A+=2){let L=oe(A,T);f.add(p(L[0],L[1]))}for(let[T,A]of O)for(let L=0;L<=1;L+=.02)x(T[0]+(A[0]-T[0])*L,T[1]+(A[1]-T[1])*L,7);let it={residential:1,service:1,tertiary:1,unclassified:1,living_street:1,secondary:1,pedestrian:1,track:1,tertiary_link:1,primary_link:1},ft=[],Q=new Set;for(let T of fe.calles){if(!it[T.k])continue;let A=[];for(let F=0;F<T.p.length-1;F++){let D=T.p[F],X=T.p[F+1],G=Math.hypot(X[0]-D[0],X[1]-D[1]),tt=Math.min(mn(D[0],D[1])[0],mn(X[0],X[1])[0],mn((D[0]+X[0])/2,(D[1]+X[1])/2)[0])<130,nt=Math.max(1,Math.ceil(G/(tt?1:5)));for(let Y=0;Y<nt;Y++)A.push([D[0]+(X[0]-D[0])*Y/nt,D[1]+(X[1]-D[1])*Y/nt])}A.push(T.p[T.p.length-1]);let L=T.k==="residential"||T.k==="living_street"||T.k==="pedestrian"||T.k==="unclassified"?Rh:T.k==="track"?12166526:Zd,v=[],_=0,R=0,B=()=>{if(v.length>=2&&(a.cinta(v,T.w,.065,L),s.push({k:"osm",id:fe.calles.indexOf(T),kind:T.k,w:T.w,pts:v.map(F=>[F[0],F[1]]),realIni:_===0,realFin:R>=A.length}),T.k==="residential"||T.k==="tertiary"||T.k==="unclassified")){let F=[],D=[];for(let X=0;X<v.length;X++){let G=v[Math.max(0,X-1)],tt=v[Math.min(v.length-1,X+1)],nt=tt[0]-G[0],Y=tt[1]-G[1],st=Math.hypot(nt,Y)||1;nt/=st,Y/=st;let ut=T.w/2+.6;F.push([v[X][0]+Y*ut,v[X][1]-nt*ut]),D.push([v[X][0]-Y*ut,v[X][1]+nt*ut])}a.cinta(F,1.2,.07,Vs),a.cinta(D,1.2,.07,Vs)}v=[]};for(let F of A){let D=mn(F[0],F[1])[0]<12.8||K(F[0],F[1]);D?(B(),_=R+1):v.push(F),R++,!D&&T.k!=="primary_link"&&T.k!=="tertiary_link"&&T.k!=="track"&&T.k!=="service"&&ft.push({p:F,w:T.w})}if(B(),T.k!=="track"&&T.k!=="primary_link"&&T.k!=="tertiary_link")for(let F of[1,-1]){let D=F===1?A:A.slice().reverse(),X=D.map(Y=>mn(Y[0],Y[1])[0]);if(X[0]>15||X[0]<3)continue;let G=0;for(;G<D.length&&X[G]<9.9;)G++;if(G>=D.length)continue;let tt=[D[Math.max(0,G-1)]],nt=G;for(;nt<D.length&&X[nt]<16.5;)tt.push(D[nt++]);nt<D.length&&tt.push(D[nt]),tt.length>=3&&X[Math.min(D.length-1,nt)]>X[G]+2&&(a.cinta(tt,T.w,.135,L),s.push({k:"boca",id:fe.calles.indexOf(T),pts:tt.map(Y=>[Y[0],Y[1]]),w:T.w}))}if(T.k!=="tertiary_link"&&T.k!=="primary_link")for(let F of A){x(F[0],F[1],T.w/2+1);for(let D=-6;D<=6;D+=2)for(let X=-6;X<=6;X+=2)D*D+X*X<=36&&Q.add(p(F[0]+D,F[1]+X))}}for(let T of fe.agua){r.cinta(T.p,T.k==="canal"?4:3,-.02,5935029);for(let A of T.p)x(A[0],A[1],5)}let vt=[],yt=(T,A,L=1)=>{l.cilindro(.2*L,2.4*L,T,0,A,7031346,5);let v=t()<.1?9134015:n([5212730,6134339,4160058,7514186,6723135]);l.esfera(2.1*L,T,3.6*L,A,v,.85),t()<.5&&l.esfera(1.4*L,T+e(-.9,.9),4.7*L,A+e(-.9,.9),v,.9)},Rt=(T,A,L)=>{let v=jd(T);if(!v)return;let _=0,R=0;for(;_<A&&R++<A*20;){let B=e(-v.w/2,v.w/2),F=e(-v.d/2,v.d/2),D=Math.cos(v.ry),X=Math.sin(v.ry),G=[v.x+B*D+F*X,v.z-B*X+F*D];Fx(G,T)&&(L(G),_++)}};{let[T,A]=oe(-33,It[0]-3),L=16,v=[];for(let _=0;_<24;_++){let R=_/24*Math.PI*2;v.push([T+Math.cos(R)*L,A+Math.sin(R)*L])}r.poligono(v,.05,13221800),c.cilindro(3.4,.45,T,.05,A,14275523,14),c.cilindro(2.7,.2,T,.5,A,10467232,14);for(let _=0;_<8;_++){let R=_/8*Math.PI*2+.2;yt(T+Math.cos(R)*11,A+Math.sin(R)*11,1.1),c.caja(1.8,.45,.5,T+Math.cos(R+.2)*7.5,0,A+Math.sin(R+.2)*7.5,8018494,-R)}x(T,A,L+2)}let Xt=(T,A,L)=>{c.cilindro(.65,1.25,T,A+.35,L,15921902,8),c.caja(1,.35,1,T,A,L,10132116)},se=[];for(let T of fe.areas){let A=T.p.slice(0,-1);if(A.length<3)continue;let L=T.k,v=Bx(A),_=jd(A);switch(mn(v[0],v[1])[0]<22&&L!=="mall"&&m(A,2),L){case"park":r.poligono(A,0,7315530),Rt(A,14,R=>yt(R[0],R[1],e(.9,1.4))),m(A,2);break;case"cemetery":r.poligono(A,0,10134906),Rt(A,90,R=>c.caja(.9,e(.5,1.2),2,R[0],0,R[1],n([15789540,13223096,15196105]),_?_.ry:0)),m(A,2);for(let R=0;R<A.length;R++){let B=A[R],F=A[(R+1)%A.length];a.cinta([B,F],.5,.01,15261904)}break;case"churchyard":r.poligono(A,0,13221800),m(A,2);break;case"school":if(r.poligono(A,0,13223352),_){for(let R of[-.28,.28])c.caja(Math.min(_.w*.7,40),4.2,8,_.x+R*_.d*Math.sin(_.ry),0,_.z+R*_.d*Math.cos(_.ry),15984312,_.ry);c.caja(Math.min(_.w*.7,40),.5,8.6,_.x,4.2,_.z,12867644,_.ry)}m(A,3);break;case"swimming_pool":r.poligono(A,.03,4891608),m(A,2);break;case"pitch":r.poligono(A,.02,6266437),m(A,2);break;case"track":r.poligono(A,.02,11887935),m(A,2);break;case"sports_centre":r.poligono(A,.02,10135706),m(A,2);break;case"parking":r.poligono(A,.04,5264731),m(A,2);break;case"fuel":{if(r.poligono(A,.03,11184547),_){let R=_.ry,B=Math.cos(R),F=Math.sin(R),D=(tt,nt)=>[_.x+tt*B+nt*F,_.z-tt*F+nt*B],X=D(0,0);c.caja(14,.5,8,X[0],4.5,X[1],15263970,R),c.caja(14.2,.35,8.2,X[0],4.2,X[1],14236203,R);for(let[tt,nt]of[[-6,-3],[6,-3],[-6,3],[6,3]]){let Y=D(tt,nt);c.caja(.35,4.5,.35,Y[0],0,Y[1],14145488)}for(let tt of[-3.5,3.5]){let nt=D(tt,0);c.caja(.8,1.5,.5,nt[0],0,nt[1],14236203,R)}let G=D(0,-_.d/2+3);c.caja(10,3.6,5,G[0],0,G[1],16052194,R)}m(A,3);break}case"mall":case"department_store":{let R=L==="mall"?8:7;c.prisma(A,0,R,n([15261643,14273972,15124896]),9078656),_&&c.caja(_.w*.5,1.4,.4,_.x,R-2.6,_.z,n(Jd),_.ry),m(A,8);break}case"church":{if(c.prisma(A,0,9,15260867,8211002),_){let R=Math.cos(_.ry),B=Math.sin(_.ry),F=[_.x+_.w/2*R,_.z-_.w/2*B];c.caja(4,17,4,F[0],0,F[1],14734260,_.ry),c.piramide(4.6,4,4.6,F[0],17,F[1],10570293,_.ry),c.caja(.3,2.2,.3,F[0],21,F[1],14275523),c.caja(1.4,.3,.3,F[0],22,F[1],14275523)}m(A,4);break}case"place_of_worship":c.prisma(A,0,6,15260867,9263686),m(A,3);break;case"university":c.prisma(A,0,8,15063231,10130570),m(A,4);break;case"hotel":c.prisma(A,0,7.5,15918019,11818815),se.push(v),m(A,3);break;case"grandstand":c.prisma(A,0,4,13617856,9210501),m(A,2);break;case"edificio":c.prisma(A,0,e(3.5,5.5),n(Io),13617078),m(A,2);break;default:break}}for(let T of fe.pois){let[A,L]=T.p;if(mn(A,L)[0]<24||K(A,L))continue;let v=T.k,_=ti(mn(A,L)[1])+Math.round(e(0,3))*Math.PI/2*0,R=(B,F,D,X,G)=>{c.caja(B,D,F,A,0,L,X,_),c.caja(B+.5,.45,F+.5,A,D,L,14209216,_),G&&c.caja(B*.8,.9,.3,A,D-1.3,L,G,_),x(A,L,Math.max(B,F)/2+3)};if(v==="clinic")R(12,16,5,16053486,3837904),c.caja(2.4,2.4,.2,A,2.2,L,16777215,_),c.caja(.7,2,.25,A,2.4,L,14236203,_),c.caja(2,.7,.25,A,3.05,L,14236203,_);else if(v==="hotel")R(14,20,8,15918019,11818815),c.piramide(12,2.4,18,A,8.45,L,n($d),_);else if(v==="supermarket")R(26,38,6.5,15262418,14236203);else if(v==="restaurant")R(9,12,4.4,n(Io),15774761);else if(v==="cheese")R(8,10,4.2,16181168,15774761);else if(v==="pharmacy")R(8,11,4.4,16053486,3120746);else if(v==="bank")R(11,14,5,14276303,2973608);else if(v==="convenience")R(7,9,3.8,15261904,14236203);else if(v==="bus_station"){c.caja(14,.3,4,A,3.2,L,13222836,_);for(let B of[-6,6])c.caja(.3,3.2,.3,A+B,0,L,7829367,_);x(A,L,8)}else v==="fountain"?(c.cilindro(2.6,.7,A,0,L,14275523,12),c.cilindro(.5,2,A,.7,L,14275523,8),x(A,L,5)):v==="attraction"?(c.caja(2,6,2,A,0,L,14275523,_),x(A,L,4)):v==="place_of_worship"&&R(8,12,6,15260867,9263686)}let et=new fn;{let T=Ki(1233),A=fe.puentes.filter(L=>L.p.some(v=>Math.hypot(v[0]-T[0],v[1]-T[1])<160)).slice(0,2);if(A.length===2){let L=A[0].p,v=A[1].p,_=Math.hypot(L[0][0]-v[0][0],L[0][1]-v[0][1])<Math.hypot(L[0][0]-v[v.length-1][0],L[0][1]-v[v.length-1][1])?v:v.slice().reverse(),R=L[0],B=L[L.length-1],F=_[0],D=_[_.length-1],X=[(R[0]+F[0])/2,(R[1]+F[1])/2],G=[(B[0]+D[0])/2,(B[1]+D[1])/2],tt=Math.hypot(G[0]-X[0],G[1]-X[1]),nt=(G[0]-X[0])/tt,Y=(G[1]-X[1])/tt;i.userData.paso={c:[(X[0]+G[0])/2,(X[1]+G[1])/2],u:[nt,Y],L:tt};let st=8.2,ut=1.3,at=115,dt=14.5,Pt=[];for(let W=-at;W<=tt+at;W+=5){let lt=W<0?st*(1+W/at):W>tt?st*(1-(W-tt)/at):st;Pt.push([X[0]+nt*W,X[1]+Y*W,Math.max(0,lt),W<0||W>tt])}let Ot=W=>Pt.map(lt=>[lt[0]+Y*W,lt[1]-nt*W]),Lt=Ot(dt/2),U=Ot(-dt/2),gt=11579046,j=9407878;for(let W=0;W<Pt.length-1;W++){let lt=Pt[W][2],wt=Pt[W+1][2],re=Pt[W][3]?0:lt-ut,we=Pt[W+1][3]?0:wt-ut;et.quad([Lt[W][0],lt,Lt[W][1]],[Lt[W+1][0],wt,Lt[W+1][1]],[U[W+1][0],wt,U[W+1][1]],[U[W][0],lt,U[W][1]],4014150),et.quad([Lt[W][0],re,Lt[W][1]],[Lt[W+1][0],we,Lt[W+1][1]],[Lt[W+1][0],wt,Lt[W+1][1]],[Lt[W][0],lt,Lt[W][1]],gt),et.quad([U[W][0],re,U[W][1]],[U[W][0],lt,U[W][1]],[U[W+1][0],wt,U[W+1][1]],[U[W+1][0],we,U[W+1][1]],gt),!Pt[W][3]&&!Pt[W+1][3]&&et.quad([Lt[W][0],re,Lt[W][1]],[U[W][0],re,U[W][1]],[U[W+1][0],we,U[W+1][1]],[Lt[W+1][0],we,Lt[W+1][1]],j);for(let[Dt,Ee]of[[Lt,1],[U,-1]]){let Ve=[Dt[W][0]-Ee*Y*.3,Dt[W][1]+Ee*nt*.3],Fn=[Dt[W+1][0]-Ee*Y*.3,Dt[W+1][1]+Ee*nt*.3];et.quad([Dt[W][0],lt,Dt[W][1]],[Dt[W+1][0],wt,Dt[W+1][1]],[Dt[W+1][0],wt+.95,Dt[W+1][1]],[Dt[W][0],lt+.95,Dt[W][1]],13618370),et.quad([Dt[W][0],lt+.95,Dt[W][1]],[Dt[W+1][0],wt+.95,Dt[W+1][1]],[Fn[0],wt+.95,Fn[1]],[Ve[0],lt+.95,Ve[1]],14736850),et.quad([Ve[0],lt,Ve[1]],[Fn[0],wt,Fn[1]],[Fn[0],wt+.95,Fn[1]],[Ve[0],lt+.95,Ve[1]],13618370)}{let Dt=[(Lt[W][0]+U[W][0])/2,(Lt[W][1]+U[W][1])/2],Ee=[(Lt[W+1][0]+U[W+1][0])/2,(Lt[W+1][1]+U[W+1][1])/2];o.quad([Dt[0]-Y*.08,lt+.06,Dt[1]+nt*.08],[Ee[0]-Y*.08,wt+.06,Ee[1]+nt*.08],[Ee[0]+Y*.08,wt+.06,Ee[1]-nt*.08],[Dt[0]+Y*.08,lt+.06,Dt[1]-nt*.08],15254588,!0)}}let rt=(T[0]-X[0])*nt+(T[1]-X[1])*Y;for(let W of[rt-24,rt+24,rt-12,rt+12])for(let lt of[-4.5,0,4.5]){let wt=X[0]+nt*W+Y*lt,re=X[1]+Y*W-nt*lt;et.caja(2.2,st-ut,2.2,wt,0,re,11118495,Math.atan2(-Y,nt))}for(let W of[rt-24,rt+24]){let lt=X[0]+nt*W,wt=X[1]+Y*W;et.caja(3,1,dt-1,lt,st-ut-1,wt,10197654,Math.atan2(-Y,nt))}for(let W of Pt)x(W[0],W[1],14)}}let ht=0,St=4200,xt=(T,A,L,v,_,R,B)=>{if(R){let G=e(4.6,7.2),tt=n(Io);if(c.caja(L,G,v,T,0,A,tt,_),c.caja(L+.5,.5,v+.5,T,G,A,14209216,_),!B){let nt=Math.cos(_),Y=Math.sin(_),st=T-Y*(v/2+.2)*0,ut=A;c.caja(L*.86,1.1,.35,st+-Y*0+0,G-1.4,ut,n(Jd),_)}return G}let F=t()<.22?2:1,D=F*3.1+e(0,.5),X=n(Io);if(c.caja(L,D,v,T,0,A,X,_),t()<.34&&!B)c.dosAguas(L+.6,1.7,v+.8,T,D,A,n($d),_+Math.PI/2*0);else if(c.caja(L+.4,.45,v+.4,T,D,A,14472390,_),!B&&t()<.55){let G=Math.cos(_),tt=Math.sin(_),nt=e(-L/4,L/4),Y=e(-v/4,v/4);Xt(T+nt*G+Y*tt,D+.45,A-nt*tt+Y*G)}return D},Ut=(T,A,L,v,_,R,B)=>{let F=Math.max(L,v)/2;if(!g(T,A,Math.min(F*.6,5)))return!1;if(xt(T,A,L,v,_,R,B),x(T,A,F*.7),ht++,!B&&t()<.5){let D=[T+e(-F,F),A+e(-F,F)];g(D[0],D[1],0)&&yt(D[0],D[1],e(.8,1.3))}return!0};for(let T of fe.calles)if(["residential","tertiary","unclassified","living_street"].includes(T.k))for(let A=0;A<T.p.length-1&&ht<St;A++){let L=T.p[A],v=T.p[A+1],_=Math.hypot(v[0]-L[0],v[1]-L[1]);if(_<6)continue;let R=(v[0]-L[0])/_,B=(v[1]-L[1])/_,F=-B,D=R,X=Math.atan2(-B,R);for(let G of[1,-1]){let tt=e(2,6);for(;tt<_-6&&ht<St;){let nt=e(7.5,13),Y=e(8,13),st=T.w/2+2.6+Y/2,ut=L[0]+R*(tt+nt/2)+F*G*st,at=L[1]+B*(tt+nt/2)+D*G*st,dt=mn(ut,at)[0];if(dt>24&&!K(ut,at)&&t()<.9){let Pt=dt<150&&t()<.3,Ot=dt>330;Ut(ut,at,nt,Y,X,Pt,Ot)}tt+=nt+e(.8,3.5)}}}for(let T of[1,-1]){let A=d+e(0,20);for(;A<u&&ht<St+600;){let F=function(D,X,G){let tt=G[0]-X[0],nt=G[1]-X[1],Y=tt*tt+nt*nt,st=Math.max(0,Math.min(1,((D[0]-X[0])*tt+(D[1]-X[1])*nt)/Y));return Math.hypot(D[0]-X[0]-st*tt,D[1]-X[1]-st*nt)},L=e(11,26),v=e(11,20),_=T*(23.5+v/2),R=oe(_,A+L/2),B=!1;for(let[D,X]of O){let G=[(D[0]+X[0])/2,(D[1]+X[1])/2];Math.hypot(G[0]-R[0],G[1]-R[1])<70&&F(R,D,X)<14+L/2&&(B=!0)}!B&&t()<.82&&Ut(R[0],R[1],v,L,ti(A+L/2),t()<.65,!1),A+=L+e(2,9)}}for(let T=d;T<u;T+=e(11,16)){if(T>1205&&T<1262)continue;let A=!0;for(let L of It)Math.abs(T-L)<16&&(A=!1);if(A){if(!S(0,T)&&!S(1,T)){let L=oe(0,T);yt(L[0],L[1],.75)}for(let L of[1,-1])if(t()<.8){let v=oe(L*14.8,T+e(-3,3));!K(v[0],v[1])&&!Q.has(p(v[0],v[1]))&&yt(v[0],v[1],e(.9,1.2))}}}for(let T=0;T<900;T++){let A=e(0,Math.PI*2),L=e(30,900),v=M[0]+Math.cos(A)*L*.9,_=M[1]+Math.sin(A)*L*1.5;g(v,_,3)&&mn(v,_)[0]>26&&(yt(v,_,e(.8,1.5)),x(v,_,3))}let kt=new Ae;kt.name="puente";{let T=new kn,A=6.2,L=7241100,v=14923322;T.caja(33,.35,2.6,0,A,Jt(Be),L),T.caja(33,1.1,.12,0,A+.7,Jt(Be)+1.3,v),T.caja(33,1.1,.12,0,A+.7,Jt(Be)-1.3,v);for(let _ of[-11.2,0,11.2])T.caja(.9,A,.9,_,A/2,Jt(Be),L);for(let _ of[1,-1]){let B=Math.hypot(72,A),F=-Math.atan2(A,72),D=Jt(Be+36),X=new ke(2.6,.3,B);X.rotateX(F),X.translate(_*16,A/2,D),T.geo(X,L);for(let G of[-1.3,1.3]){let tt=new ke(.12,1.1,B);tt.rotateX(F),tt.translate(_*16+G,A/2+.7,D),T.geo(tt,v)}for(let G=0;G<=8;G++)T.caja(.5,A*(1-G/8)*.95,.5,_*16,A*(1-G/8)/2*.95,Jt(Be+72*G/8),L);T.caja(2.6,.3,4,_*16,A,Jt(Be),L)}kt.add(T.malla(Po()))}let zt=new Ae,ue=new Ae;{let T=oe(0,Be);zt.position.set(T[0],0,T[1]),zt.rotation.y=ti(Be),ue.position.z=Be,ue.add(kt),zt.add(ue)}i.add(zt);let Yt=document.createElement("canvas");Yt.width=512,Yt.height=128;let jt=Yt.getContext("2d");jt.fillStyle="#2b5d3a",jt.fillRect(0,0,512,128),jt.strokeStyle="#f3efe2",jt.lineWidth=6,jt.strokeRect(8,8,496,112),jt.fillStyle="#f3efe2",jt.font="700 46px 'Barlow Semi Condensed', Arial Narrow, sans-serif",jt.textAlign="center",jt.fillText("TEQUISQUIAPAN",256,62),jt.font="500 26px 'IBM Plex Sans', Arial, sans-serif",jt.fillText("Bienvenidos",256,100);let z=new Wi(Yt);z.colorSpace=$e,z.anisotropy=4;let He=new $t(new yi(16,4),new ve({map:z}));{let T=oe(24,1020);He.position.set(T[0],6.2,T[1]),He.rotation.y=ti(1020)-.5;let A=new fn;for(let L of[-7,7]){let v=oe(24,1020+L*.8);A.caja(.4,6,.4,v[0],0,v[1],5592405)}i.add(A.malla(Po()))}i.add(He);let Gt=Po(),Zt=Po();return Zt.side=Xe,i.add(r.malla(Gt,!1),a.malla(Gt,!1),h.malla(Gt,!1),o.malla(Nx(),!1,!1),c.malla(Gt),l.malla(Gt),et.malla(Zt)),i.userData.auditoria=s,i.userData.matPuente=Zt,i.userData.stats={casas:ht,tris:[r,a,o,c,l,et].reduce((T,A)=>T+A.tris,0)},i}function Qd(i,t="tarde"){let e=document.createElement("canvas");e.width=8,e.height=256;let n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,256);t==="dia"?(s.addColorStop(0,"#5f98d4"),s.addColorStop(.62,"#b9d8ee"),s.addColorStop(1,"#f1e8d4")):(s.addColorStop(0,"#2d3f75"),s.addColorStop(.35,"#7b82b3"),s.addColorStop(.6,"#e9a98a"),s.addColorStop(.78,"#f6cf93"),s.addColorStop(1,"#f6d9a8")),n.fillStyle=s,n.fillRect(0,0,8,256);let r=new Wi(e);r.colorSpace=$e,i.background=r,i.fog=new Ya(t==="dia"?13623273:14924186,55e-5);let a=new po(t==="dia"?12573183:11844070,9075285,.95);i.add(a);let o=new mo(t==="dia"?16773848:16763274,2.1);o.position.set(-260,210,-380),o.castShadow=!0,o.shadow.mapSize.set(2048,2048);let c=o.shadow.camera;c.left=-170,c.right=170,c.top=170,c.bottom=-170,c.near=10,c.far=900,o.shadow.bias=-6e-4,o.shadow.normalBias=.6,i.add(o,o.target);let l=new fn,h=cn(11),d=Ki(560);for(let f=0;f<20;f++){let p=f/20*Math.PI*2+h()*.2,x=2300+h()*600,g=260+h()*220;l.esfera(g,d[0]+Math.cos(p)*x,-20,d[1]+Math.sin(p)*x,[8359849,9083566,7767914][f%3],.36+h()*.2)}let u=l.malla(new lo({vertexColors:!0,fog:!0}),!1);return u.receiveShadow=!1,i.add(u),o}var zx=new Set(["residential","tertiary","unclassified","living_street","service","secondary"]),Hx=14.5,Lo=(i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296})(20261215),wi=null;function tf(){if(wi)return wi;let i=fe.cl.p,t=(r,a)=>{let o=1e18;for(let c=0;c<i.length;c+=1){let l=(i[c][0]-r)**2+(i[c][1]-a)**2;l<o&&(o=l)}return Math.sqrt(o)},e=[];for(let r of Object.values(fe.lat||{}))for(let a of["in","out"])if(r[a])for(let o=0;o<r[a].length-1;o++){let c=r[a][o],l=r[a][o+1],h=Math.max(1,Math.ceil(Math.hypot(l[0]-c[0],l[1]-c[1])/4));for(let d=0;d<=h;d++)e.push([c[0]+(l[0]-c[0])*d/h,c[1]+(l[1]-c[1])*d/h])}for(let r of fe.acc||[])for(let a of[r.ent,r.sal])if(a)for(let o=0;o<a.length-1;o++){let c=Math.max(1,Math.ceil(Math.hypot(a[o+1][0]-a[o][0],a[o+1][1]-a[o][1])/3));for(let l=0;l<=c;l++)e.push(oe(a[o][0]+(a[o+1][0]-a[o][0])*l/c,a[o][1]+(a[o+1][1]-a[o][1])*l/c))}let n=(r,a)=>{for(let o of e)if((o[0]-r)**2+(o[1]-a)**2<49)return!0;return!1},s=[];for(let r of fe.calles){if(!zx.has(r.k))continue;let a=[];for(let l=0;l<r.p.length-1;l++){let h=r.p[l],d=r.p[l+1],u=Math.hypot(d[0]-h[0],d[1]-h[1]),f=Math.max(1,Math.ceil(u/3));for(let p=0;p<f;p++)a.push([h[0]+(d[0]-h[0])*p/f,h[1]+(d[1]-h[1])*p/f])}a.push(r.p[r.p.length-1]);let o=[],c=()=>{o.length>=10&&s.push({p:o,k:r.k,u:r.u}),o=[]};for(let l of a){let h=t(l[0],l[1]);h>Hx&&h<450&&!n(l[0],l[1])?o.push(l):c()}c()}wi=[];for(let r of s){let a=[0];for(let d=1;d<r.p.length;d++)a.push(a[d-1]+Math.hypot(r.p[d][0]-r.p[d-1][0],r.p[d][1]-r.p[d-1][1]));let o=a[a.length-1];if(o<30)continue;let c=r.p[Math.floor(r.p.length/2)];if(t(c[0],c[1])>320)continue;let h=Math.max(1,Math.min(3,Math.floor(o/(r.k==="service"?120:70))));for(let d=0;d<h;d++)wi.push({p:r.p,acum:a,L:o,u:r.u,v:3.5+Lo()*4,fase:Lo()*2*o,col:Math.floor(Lo()*8),lado:r.k==="service"?1.7:2})}return wi.sort(()=>Lo()-.5),wi=wi.slice(0,170),wi}function ef(i,t){let e=i.L,n=(i.fase+i.v*t)%(i.u?e:2*e),s=1;!i.u&&n>e&&(n=2*e-n,s=-1);let r=1;for(;r<i.acum.length-1&&i.acum[r]<n;)r++;let a=i.p[r-1],o=i.p[r],c=Math.max(i.acum[r]-i.acum[r-1],1e-6),l=(n-i.acum[r-1])/c,h=(o[0]-a[0])/c*s,d=(o[1]-a[1])/c*s,u=Math.hypot(h,d)||1;h/=u,d/=u;let f=a[0]+(o[0]-a[0])*l+-d*i.lado,p=a[1]+(o[1]-a[1])*l+h*i.lado,x=Math.min(n,e-n),g=Math.max(.001,Math.min(1,x/5));return[f,p,Math.atan2(-h,-d),g]}var Do=[It[0],It[1],It[2],It[3],It[4],1233],Vx=[15921386,12173255,2961462,12072493,3104670,14206880,4156235,14256683],$2=new I;function Gx(){let i=new kn;i.caja(1.85,.62,4.5,0,.62,0,16777215),i.caja(1.62,.56,2.3,0,1.18,.35,16777215),i.caja(1.66,.4,2,0,1.2,.35,1779507),i.caja(1.86,.18,4.52,0,.36,0,4868682);for(let t of[-.92,.92])for(let e of[-1.4,1.4])i.caja(.18,.62,.62,t,.31,e,921102);return i.l.length?No(i):null}function Wx(){let i=new kn;i.caja(2.5,2.7,9,0,1.75,0,16777215),i.caja(2.52,.9,8.4,0,2.2,0,1779507),i.caja(2.52,.3,9.02,0,.55,0,5592405);for(let t of[-1.2,1.2])for(let e of[-3,3])i.caja(.3,.9,.9,t,.45,e,921102);return No(i)}function nf(){let i=new kn;for(let t of[-.7,.7])i.caja(.34,.16,.08,t,.74,-2.27,16773572),i.caja(.34,.16,.08,t,.74,2.27,12591132);return No(i)}function Xx(){let i=new kn,t=new Xi(.2,.24,1.05,6);t.translate(0,.55,0),i.geo(t,16777215);let e=new Ns(.17,6,5);return e.translate(0,1.32,0),i.geo(e,14726282),No(i)}function No(i){return i.malla(new ve).geometry}var Uo=new Tn({vertexColors:!0,roughness:.55,metalness:.25}),sf=new ve({vertexColors:!0}),qx=(()=>{let i=new Tr;return i.moveTo(-.17,0),i.lineTo(-.03,.13),i.lineTo(-.03,.055),i.lineTo(.15,.055),i.lineTo(.15,-.055),i.lineTo(-.03,-.055),i.lineTo(-.03,-.13),i.closePath(),new co(i)})();function Yx(i,t=!1){return new $t(t?qx:new wr(.16,14),new ve({color:i,side:Xe}))}function Ch(i){let t=document.createElement("canvas");t.width=t.height=64;let e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);let s=new Wi(t),r=new Ja(new yr({map:s,color:i,transparent:!0,depthWrite:!1,blending:La,fog:!1}));return r.scale.set(2.6,2.6,1),r}var rf=16726574,af=16761375,of=2678890,cf={R:3804940,Y:3812616,G:797976},kr=class{constructor(t,e,n){this.escena=t,this.sim=e,this.mundo=n,this.grupo=new Ae,t.add(this.grupo),this.autos=new Qn(Gx(),Uo,1e3),this.autos.castShadow=!0,this.buses=new Qn(Wx(),Uo,120),this.buses.castShadow=!0,this.luces=new Qn(nf(),sf,1e3),this.lucesB=new Qn(nf(),sf,120),this.peat=new Qn(Xx(),Uo,160);for(let c of[this.autos,this.buses,this.luces,this.lucesB,this.peat])c.frustumCulled=!1,c.count=0,this.grupo.add(c);this.freno=new Qn(new ke(1.5,.22,.12),new ve({color:16722460}),700),this.freno.count=0,this.freno.frustumCulled=!1,this.grupo.add(this.freno),this.marca=new Ae;let s=new ve({color:16765503,depthTest:!1,transparent:!0,opacity:.95}),r=new $t(new Er(.6,1.4,4),s);r.rotation.x=Math.PI,r.position.y=4.6,r.renderOrder=20;let a=new $t(new Xi(.05,.05,3.6,6),new ve({color:16765503,transparent:!0,opacity:.45,depthTest:!1}));a.position.y=2.4,a.renderOrder=19,this.marca.add(r,a),this.marca.visible=!1,this.marca.frustumCulled=!1,this.grupo.add(this.marca);let o=Vx.map(c=>new Ft(c));this.cols=o,this.tmp=new Ce,this.c3=new Ft,this.pivotes=Do.map(c=>this.pivote(c,this.grupo)),this.construirSemaforos(),this.construirAmbulancias(),this.construirIngenieria(),this.k={puente:e.opts.puente?1:0}}pivote(t,e){let n=new Ae,s=new Ae,r=oe(0,t);return n.position.set(r[0],0,r[1]),n.rotation.y=ti(t),s.position.z=t,n.add(s),e.add(n),s}cabezal(t,e,n,s,r){let a=new Ae;a.position.set(t,e,n),a.rotation.y=s;let o=r==="P"?2:3,c=new $t(new ke(.42,o===3?1.25:.85,.36),new Tn({color:1842979,roughness:.7}));c.castShadow=!0,a.add(c);let l=[],h=[];(r==="P"?["R","G"]:["R","Y","G"]).forEach((f,p)=>{let x=Yx(cf[f],r==="A");x.position.set(0,(o===3?.4:.22)-p*(o===3?.4:.44),.19),a.add(x);let g=Ch(f==="R"?rf:f==="Y"?af:of);g.position.copy(x.position),g.position.z+=.08,g.visible=!1,a.add(g),l.push(x),h.push(g)});let u=new $t(new ke(.46,.04,.3),c.material);return u.position.set(0,o===3?.66:.46,.2),a.add(u),a.userData={lamps:l,glows:h,tipo:r},a}construirSemaforos(){this.heads=[];let t=Do.map(()=>new kn),e=(n,s,r,a)=>{this.pivotes[s].add(n),this.heads.push({g:n,c:s,cab:r,tipo:a})};for(let n=0;n<6;n++){let s=t[n];(n===5?Cn:[It[n]]).forEach((a,o)=>{let c=a-Re,l=a+Re,h=ii[0][n]&&(n<5||o===0),d=ii[1][n]&&(n<5||o===1),u=h?12.6:8.4,f=d?12.6:8.4;s.caja(.3,7,.3,11.7,3.5,Jt(c)+1.6,4935509),s.caja(u,.22,.22,11.7-u/2,6.6,Jt(c)+1.6,4935509);for(let p of Si)e(this.cabezal(p,5.9,Jt(c)+1.55,0,"V"),n,"M0","V");e(this.cabezal(11.4,3.3,Jt(c)+1.2,0,"V"),n,"M0","V"),h&&e(this.cabezal(si,5.9,Jt(c)+1.55,0,"A"),n,"A0","A"),s.caja(.3,7,.3,-11.7,3.5,Jt(l)-1.6,4935509),s.caja(f,.22,.22,-11.7+f/2,6.6,Jt(l)-1.6,4935509);for(let p of Si)e(this.cabezal(-p,5.9,Jt(l)-1.55,Math.PI,"V"),n,"M1","V");e(this.cabezal(-11.4,3.3,Jt(l)-1.2,Math.PI,"V"),n,"M1","V"),d&&e(this.cabezal(-si,5.9,Jt(l)-1.55,Math.PI,"A"),n,"A1","A")})}for(let[n,s]of qe.entries()){let r=s.lado==="E"?1:-1,a=It[s.c]+s.sOff,o=Jt(a)+(r>0?-6.2:6.2);t[s.c].caja(.3,5,.3,r*14.6,2.5,o,4935509),e(this.cabezal(r*14.5,4.4,o,r>0?Math.PI/2:-Math.PI/2,"V"),s.c,"L"+s.fase,"V")}this.botones=[];for(let n=0;n<5;n++)for(let s of[-6,6])for(let r of[1,-1]){let a=Jt(It[n]+s)+1.9;t[n].caja(.16,3,.16,r*12.4,1.5,a,5922662),e(this.cabezal(r*12.4,2.7,a,r>0?-Math.PI/2:Math.PI/2,"P"),n,"P","P");let o=new $t(new ke(.16,.22,.12),new Tn({color:13617072,emissive:0}));o.position.set(r*12.4,1.15,a+0),this.pivotes[n].add(o),this.botones.push({m:o,c:n})}t.forEach((n,s)=>this.pivotes[s].add(n.malla(new Tn({vertexColors:!0,roughness:.6}))))}escalaBrillo(t){for(let e of this.heads)for(let n of e.g.userData.glows)n.scale.set(2.6*t,2.6*t,1)}actualizarSemaforos(t){let e=this.sim,n=Math.floor(t*2)%2===0;for(let s of this.heads){let r=e.ctrls[s.c],a=s.g.userData,o;if(s.tipo==="P"){let l=r.pedDisplay;o=l==="W"?"G":l==="F"?n?"R":"":"R",e.opts.peaton||(o="R")}else o=r.cabezal(s.cab[0],s.cab.length>1?+s.cab[1]:0);(a.tipo==="P"?["R","G"]:["R","Y","G"]).forEach((l,h)=>{let d=o===l;a.lamps[h].material.color.setHex(d?l==="R"?rf:l==="Y"?af:of:cf[l]),a.glows[h].visible=d})}for(let s of this.botones){let r=e.ctrls[s.c];s.m.material.emissive.setHex(r.pedCall&&e.opts.peaton?n?3842303:1067648:0)}}construirAmbulancias(){this.ambM=[];for(let t=0;t<4;t++){let e=new Ae,n=new kn;n.caja(2.3,1.5,6.2,0,1.25,0,16185074),n.caja(2.32,.4,6.22,0,1,0,12988464),n.caja(2,.7,1.6,0,1.75,-2.3,1779507),n.caja(2,.2,6,0,2.1,0,15198176);for(let c of[-1.1,1.1])for(let l of[-1.9,1.9])n.caja(.25,.8,.8,c,.4,l,921102);e.add(n.malla(Uo));let s=new $t(new ke(.9,.22,.4),new ve({color:16719904}));s.position.set(-.55,2.3,-1.9);let r=new $t(new ke(.9,.22,.4),new ve({color:2777343}));r.position.set(.55,2.3,-1.9);let a=Ch(16719904);a.position.copy(s.position),a.scale.set(7,7,1);let o=Ch(3830015);o.position.copy(r.position),o.scale.set(7,7,1),e.add(s,r,a,o),e.visible=!1,e.userData={rl:s,al:r,gl1:a,gl2:o},this.grupo.add(e),this.ambM.push(e)}}construirIngenieria(){let t=this.ing=new Ae;t.visible=!1,this.grupo.add(t),this.ingP=Do.map(u=>this.pivote(u,t)),this.lazos=[];let e=new yi(1,1);e.rotateX(-Math.PI/2);let n=new ro(e),s=(u,f,p,x=3)=>{let g=new $t(e,new ve({color:4577023,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6})),[m,M]=this.sim.pose(u,(f+p)/2),[b,y,k]=pn(m,M,0);g.position.set(b,.2,y),g.rotation.y=k,u.tipo==="main"||u.tipo==="izq"?g.scale.set(x,1,p-f):g.scale.set(p-f,1,x),t.add(g),this.lazos.push({m:g,L:u,u0:f,u1:p,ocupado:!1});let C=new Qa(n,new Us({color:10217983}));C.position.copy(g.position),C.position.y=.22,C.rotation.y=k,C.scale.copy(g.scale),t.add(C)};for(let u of[0,1])for(let f of this.sim.main[u])for(let p of f.stops)s(f,p.u-6.5,p.u-1.5),s(f,p.u-58,p.u-55);for(let u of[0,1])for(let f of this.sim.izqLane[u])f&&s(f,f.stopU-6.5,f.stopU-1.5,2.4);for(let u of this.sim.lat)for(let f of u)s(f,f.stopU-6.5,f.stopU-1.5);this.camaras=[];let r=(u,f,p,x,g,m,M,b,y=4577023)=>{let k=Math.tan(b)*M,C=new Er(k,M,18,1,!0);C.translate(0,-M/2,0);let P=new $t(C,new ve({color:y,transparent:!0,opacity:.2,side:Xe,depthWrite:!1}));P.position.set(f,p,x);let N=new I(g*M,-p,m*M*1).normalize();P.quaternion.setFromUnitVectors(new I(0,-1,0),N),this.ingP[u].add(P);let E=new $t(new ke(.35,.3,.6),new Tn({color:2371642,emissive:682634}));return E.position.set(f,p,x),E.lookAt(f+g,p-1,x+m),this.ingP[u].add(E),this.camaras.push({m:P,cam:E,base:.2}),P};for(let u=0;u<6;u++){let f=u===5?Cn:[It[u]];for(let p of f)r(u,11.4,6.8,Jt(p-Re)+1.6,0,1,42,.3),r(u,-11.4,6.8,Jt(p+Re)-1.6,0,-1,42,.3)}for(let u of qe){let f=u.lado==="E"?1:-1,p=It[u.c]+u.sOff;r(u.c,f*14.5,5.2,Jt(p)+(f>0?-6.2:6.2),f,0,36,.28,16757575)}this.zonasPeat=[];for(let u=0;u<5;u++)for(let f of[1,-1]){let p=new $t(new wr(5.5,28),new ve({color:6091418,transparent:!0,opacity:.18,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));p.rotation.x=-Math.PI/2,p.position.set(f*14.5,.27,Jt(It[u]-6)),this.ingP[u].add(p),this.zonasPeat.push({m:p,c:u})}this.gab=[];for(let u=0;u<6;u++){let f=Do[u],p=new Ae;p.position.set(18.5,0,Jt(f)+4);let x=new $t(new ke(1.1,1.7,.7),new Tn({color:4938087,roughness:.6}));x.position.y=.85,p.add(x);let g=new $t(new Ns(.14,10,8),new ve({color:2678890}));g.position.set(0,1.45,-.38),p.add(g);let m=new $t(new Xi(.04,.04,2.2,5),new ve({color:10135475}));m.position.set(.3,2.8,0),p.add(m),this.ingP[u].add(p),this.gab.push({g:p,led:g,pos:new I(...Qi(18.5,3.9,Jt(f)+4)),base:new I(...Qi(14.5,.4,Jt(f)+4)),ring:null})}let a=this.gab.map(u=>u.pos),o=new be().setFromPoints(a),c=new br(o,new ho({color:4577023,dashSize:4,gapSize:3,transparent:!0,opacity:.8}));c.computeLineDistances(),t.add(c),this.paq=[];for(let u=0;u<40;u++){let f=new $t(new Ns(1.1,10,8),new ve({color:4577023,transparent:!0,opacity:.95}));f.visible=!1,t.add(f),this.paq.push({m:f,vivo:!1})}this.anillos=[];for(let u=0;u<12;u++){let f=new $t(new oo(.9,1,40),new ve({color:16730685,transparent:!0,opacity:.8,side:Xe,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.visible=!1,t.add(f),this.anillos.push({m:f,vivo:!1})}let l=26,h=new be,d=[];h.setAttribute("position",new xe(new Float32Array(l*2*3),3));for(let u=0;u<l-1;u++){let f=u*2;d.push(f,f+2,f+1,f+1,f+2,f+3)}h.setIndex(d),this.zonaAmb=new $t(h,new ve({color:16730685,transparent:!0,opacity:.14,depthWrite:!1,side:Xe,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),this.zonaAmb.frustumCulled=!1,this.zonaAmb.visible=!1,t.add(this.zonaAmb)}poseTray(){let t=this.sim.tray;if(!t||!t.lane)return null;let[e,n,s]=this.sim.pose(t.lane,t.u,t),[r,a,o]=Sh(t.lane,e,n,t)||pn(e+(t.xoff||0),n,s);return{X:r,Z:a,rot:o}}actualizar(t,e,n){var f;let s=this.sim,r=this.tmp,a=0,o=0,c=0,l=s.ambs;for(let p of s.lanes)for(let x of p.cars){let[g,m,M]=s.pose(p,x.u,x),b=g+(x.xoff||0),y=m,k=0;if(p.tipo==="main"&&p.k===0)for(let S of l)S.dir===p.dir&&S.u<x.u+8&&x.u-S.u<90&&(k=1.35);x.sh=(x.sh||0)+(k-(x.sh||0))*Math.min(1,e*3),x.sh>.01&&(b+=(p.dir===0?1:-1)*x.sh);let C=Sh(p,b,y,x),[P,N,E]=C||pn(b,y,M);r.position.set(P,.14,N),r.rotation.set(0,E,0),r.updateMatrix(),x.len>6?o<120&&(this.buses.setMatrixAt(o,r.matrix),this.lucesB.setMatrixAt(o,r.matrix),this.buses.setColorAt(o,this.cols[(x.col+3)%8]),o++):a<1e3&&(this.autos.setMatrixAt(a,r.matrix),this.luces.setMatrixAt(a,r.matrix),this.autos.setColorAt(a,this.cols[x.col]),a++,(x.acc<-1&&x.v>.3||x.v<.5&&x.v>=0)&&c<700&&(r.position.set(P,.14,N),r.rotation.set(0,E,0),r.translateY(.75),r.translateZ(2.3),r.updateMatrix(),this.freno.setMatrixAt(c++,r.matrix)))}for(let p of tf()){if(a>=1e3)break;let[x,g,m,M]=ef(p,t);r.position.set(x,.14,g),r.rotation.set(0,m,0),r.scale.set(M,M,M),r.updateMatrix(),r.scale.set(1,1,1),this.autos.setMatrixAt(a,r.matrix),this.luces.setMatrixAt(a,r.matrix),this.autos.setColorAt(a,this.cols[p.col]),a++}this.autos.count=this.luces.count=a,this.buses.count=this.lucesB.count=o,this.freno.count=c;let h=this.poseTray();h&&s.tray.fin===void 0?(this.marca.position.set(h.X,0,h.Z),this.marca.rotation.y+=e*2,this.marca.visible=!0):this.marca.visible=!1;for(let p of[this.autos,this.luces,this.buses,this.lucesB,this.freno])p.instanceMatrix.needsUpdate=!0;this.autos.instanceColor&&(this.autos.instanceColor.needsUpdate=!0),this.buses.instanceColor&&(this.buses.instanceColor.needsUpdate=!0);let d=0;for(let p of s.peds){if(d>=160)break;let x=Jt((f=p.s)!=null?f:It[p.c]),[g,m,M]=pn(p.x,x,p.estado==="puente"?Math.PI:p.desde==="W"?-Math.PI/2:Math.PI/2);r.position.set(g,(p.y||0)+(p.estado==="cruza"||p.estado==="refugio"?.14:.26),m),r.rotation.set(0,M,0),r.updateMatrix(),this.peat.setMatrixAt(d,r.matrix),this.c3.setHex(p.estado==="cruza"&&!s.opts.peaton?16734780:[15262420,8038102,14058586,9420666,13213916][p.id%5]),this.peat.setColorAt(d,this.c3),d++}this.peat.count=d,this.peat.instanceMatrix.needsUpdate=!0,this.peat.instanceColor&&(this.peat.instanceColor.needsUpdate=!0),this.ambM.forEach((p,x)=>{let g=l[x];if(p.visible=!!g,!g)return;let m=s.main[g.dir][0],[M,b,y]=s.pose(m,g.u),[k,C,P]=pn(M+(g.dir===0?-1.4:1.4),b,y);p.position.set(k,.14,C),p.rotation.y=P;let N=Math.floor(t*5)%2===0;p.userData.rl.visible=N,p.userData.gl1.visible=N,p.userData.al.visible=!N,p.userData.gl2.visible=!N}),this.actualizarSemaforos(t);let u=this.escena.getObjectByName("puente");if(u){let p=s.opts.puente?1:0;this.k.puente+=(p-this.k.puente)*Math.min(1,e*1.6),u.visible=this.k.puente>.02,u.position.y=-(1-this.k.puente)*9,u.scale.y=.2+.8*this.k.puente}this.ing.visible=n,n&&this.actualizarIngenieria(t,e)}actualizarIngenieria(t,e){let n=this.sim;for(let r of this.lazos){let a=!1;for(let o of r.L.cars)if(o.u>r.u0&&o.u-o.len<r.u1){a=!0;break}a!==r.ocupado&&(r.ocupado=a,r.m.material.color.setHex(a?16767050:4577023),r.m.material.opacity=a?.9:.55)}for(let r of this.camaras)r.m.material.opacity=r.base+.03*Math.sin(t*4);this.gab.forEach((r,a)=>{let o=n.ctrls[a],c=o.preempt?16726574:o.estado==="MG"?2678890:o.estado[0]==="L"?16761375:16769898;r.led.material.color.setHex(c)});for(let r of this.zonasPeat)r.m.material.opacity=n.ctrls[r.c].pedCall?.42:.14;for(let r of n.msgs)if(r.de===r.a){let a=this.anillos.find(c=>!c.vivo);if(!a)continue;let o=this.gab[r.de].base;a.vivo=!0,a.t=0,a.m.visible=!0,a.m.position.set(o.x,.4,o.z),a.m.material.color.setHex(r.tipo==="preempt"?16730685:r.tipo==="ped"?6091418:11898111)}else{let a=this.paq.find(o=>!o.vivo);if(!a)continue;a.vivo=!0,a.t=0,a.de=r.de,a.a=r.a,a.m.visible=!0,a.m.material.color.setHex(r.tipo==="preempt"?16730685:r.tipo==="plan"?11898111:4577023),a.dur=1.1+Math.abs(r.de-r.a)*.18}n.msgs.length=0;for(let r of this.paq)if(r.vivo){r.t+=e;let a=Math.min(1,r.t/r.dur);r.m.position.lerpVectors(this.gab[r.de].pos,this.gab[r.a].pos,a),r.m.position.y+=Math.sin(a*Math.PI)*6,a>=1&&(r.vivo=!1,r.m.visible=!1)}for(let r of this.anillos)if(r.vivo){r.t+=e;let a=r.t/1.4;r.m.scale.setScalar(1+a*14),r.m.material.opacity=.9*(1-a),a>=1&&(r.vivo=!1,r.m.visible=!1)}let s=n.ambs[0];if(this.zonaAmb.visible=!!s&&n.opts.preempcion,s){let r=n.main[s.dir][0],a=-n.pose(r,s.u)[1],o=-n.pose(r,s.u+330)[1],[c,l]=s.dir===0?[3,10]:[-10,-3],h=this.zonaAmb.geometry.attributes.position,d=h.count/2;for(let u=0;u<d;u++){let f=a+(o-a)*u/(d-1),p=oe(c,f),x=oe(l,f);h.setXYZ(u*2,p[0],.3,p[1]),h.setXYZ(u*2+1,x[0],.3,x[1])}h.needsUpdate=!0}}};var bt=i=>document.getElementById(i),Ei=(i,t=0)=>Number(i).toFixed(t).replace(".",","),Ri=matchMedia("(max-width: 760px)").matches,zr=bt("lienzo");{let i=document.createElement("canvas");if(!(i.getContext("webgl2")||i.getContext("webgl")))throw document.body.innerHTML='<div style="max-width:520px;margin:12vh auto;padding:0 20px;font:16px/1.5 system-ui,sans-serif;color:#e9eef5"><h1 style="font-size:22px">Este navegador no puede mostrar el 3D</h1><p>La maqueta necesita WebGL y aqu\xED no est\xE1 disponible. Prueba con otro navegador, o abre el estudio con los datos y los c\xE1lculos, que no lo necesita.</p><p><a style="color:#45d6ff" href="../estudio/">Abrir el estudio \u2192</a></p><img alt="La curva del primer cruce en la maqueta" style="width:100%;border-radius:10px;margin-top:10px" src="capturas/01-curva-y-escenografia.png"></div>',document.body.style.background="#0b1118",new Error("WebGL no disponible")}var he=new qa({canvas:zr,antialias:!0,powerPreference:"high-performance"});he.setPixelRatio(Math.min(devicePixelRatio,Ri?1.5:2));he.shadowMap.enabled=!Ri;he.shadowMap.type=nh;he.toneMapping=sh;he.toneMappingExposure=1.05;var ye=new Je(42,1,1.5,7e3),De=new So(ye,zr);De.enableDamping=!0;De.dampingFactor=.08;De.maxPolarAngle=Math.PI*.49;De.minDistance=8;De.maxDistance=2600;De.screenSpacePanning=!1;var Js=Kd();function pf(){let i=new Za,t=Qd(i,"tarde");return i.add(Js.clone(!0)),{e:i,sol:t}}var Zx={coordinar:!1,deteccion:!1,preempcion:!1,peaton:!1,puente:!0,anticipado:!1},$x={coordinar:!0,deteccion:!0,preempcion:!0,peaton:!0,puente:!0,anticipado:!0},Ys=pf(),Zs=pf(),Ue=new Or(Object.assign({escenario:"semana"},Zx)),te=new Or(Object.assign({escenario:"semana"},$x)),Vo=new kr(Ys.e,Ue,Js),Go=new kr(Zs.e,te,Js),Wo=[Ue,te];Ue.avanzar(120);te.avanzar(120);var ct={vista:"pro",velocidad:1,ing:!1,etiquetas:!0,auto:!1,esc:"semana",cruceSel:2,pausa:!1,tour:null,seguir:null},Dh={general:{p:[-110,120,120],t:[0,0,-380],n:"Vista general",r:!0,v:{p:[-40,150,260],t:[0,0,-420]}},todo:{p:[-120,330,330],t:[0,0,-640],n:"Todo el tramo",r:!0,v:{p:[-30,420,560],t:[0,0,-700]}},enlace:{p:[90,95,-250],t:[0,0,-540],n:"Enlace entre controladores",v:{p:[28,105,-190],t:[0,0,-500]}},c1:{p:[95,34,150],t:[0,2,-10],n:"La curva del primer cruce"},c2:{p:[-95,42,-218],t:[0,3,-300],n:"Cruce 2 y puente"},c3:{p:[75,34,-330],t:[0,2,-440],n:"Centro: cruces 2 y 3",v:{p:[24,28,-250],t:[0,0,-420]}},antesdespues:{p:[75,34,-330],t:[0,2,-440],n:"Antes y despu\xE9s",v:{p:[16,17,-284],t:[2,0,-378]}},c6:{p:[120,55,-1130],t:[0,4,-1233],n:"Entronque QRO 200",v:{p:[58,62,-1075],t:[0,2,-1215]}},puente:{p:[-52,22,-205],t:[0,4,-255],n:"Puente peatonal",v:{p:[4,24,-160],t:[0,3,-282]}},poste:{p:[14,8.5,-420],t:[-4,1,-470],n:"C\xE1mara del poste"},flecha:{p:[7,5.2,-408],t:[1.75,5.2,-430],n:"Flecha de izquierda"},boton:{p:[27,5,-290],t:[12.4,1.6,-314],n:"Bot\xF3n peatonal"},refugio:{p:[-24,8,-296],t:[0,.6,-316],n:"Refugio del camell\xF3n",v:{p:[-18,13,-280],t:[0,0,-318]}},lazos:{p:[26,17,-392],t:[4,1,-432],n:"Lazos y c\xE1maras"},dosCruces:{p:[-85,40,-300],t:[0,2,-382],n:"Carranza y Ju\xE1rez"}},$s=Qi(0,0,0),zo=Qi(0,0,-1233),lf=Math.hypot(zo[0]-$s[0],zo[2]-$s[2]),Oo=[(zo[0]-$s[0])/lf,(zo[2]-$s[2])/lf],Jx=i=>new I($s[0]+Oo[0]*-i[2]+-Oo[1]*i[0],i[1],$s[2]+Oo[1]*-i[2]+Oo[0]*i[0]),ri=(i,t=!1)=>t?Jx(i):new I(...Qi(i[0],i[1],i[2])),ln=null,Ho=innerHeight;function jx(){let i=innerWidth,t=innerHeight;return i<t&&ct.vista==="cmp"?i/(Ho/2):i<t?i/Ho:i/t}function Vr(i,t=2.4){let e=typeof i=="string"?Dh[i]:i,n=jx(),s=innerWidth<innerHeight&&e.v,r=s?Object.assign({},e,e.v):e,a=ri(r.t,e.r),o=ri(r.p,e.r),c=!s&&n<1.3?Math.min(2.4,1.3/n):1;c>1&&o.sub(a).multiplyScalar(c).add(a),ln={t:0,dur:t,p0:ye.position.clone(),t0:De.target.clone(),p1:o,t1:a},ct.seguir=null}function Kx(i){if(!ln)return;ln.t+=i;let t=Math.min(1,ln.t/ln.dur),e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;ye.position.lerpVectors(ln.p0,ln.p1,e),De.target.lerpVectors(ln.t0,ln.t1,e),t>=1&&(ln=null)}zr.addEventListener("pointerdown",()=>{ln=null,ct.seguir&&(ct.seguir=null)});ye.position.copy(ri(Dh.todo.p,!0));De.target.copy(ri(Dh.todo.t,!0));De.update();setTimeout(()=>Vr("todo",.01),0);function ai(i,t){for(let e of document.querySelectorAll(`[data-g="${i}"]`))e.classList.toggle("on",e.dataset.v===String(t))}function nn(i,t){bt(i).classList.toggle("on",!!t),bt(i).setAttribute("aria-pressed",t?"true":"false")}function Xo(i){ct.esc=i;for(let t of Wo)t.opts.escenario=i,t===te&&ct.auto||t.cambiarPlan(i);ai("esc",i),Uh()}function Ci(i,t){let e=t!=null?t:!te.opts[i];if(te.opts[i]=e,i==="coordinar"&&te.reaplicar(),nn("t-"+i,e),i==="puente"&&(bt("t-puente").textContent=e?"Puente peatonal: se queda":"Puente peatonal: se retira"),!te.opts.peaton&&i==="peaton")for(let n of te.ctrls)n.pedCall=!1,n.pedAct=!1}function qs(i=ct.cruceSel-1){if(i===5){Hr("El entronque con la QRO 200 no tiene cruce peatonal en el modelo.");return}let t=Qx()==="ref"?Ue:te;t.opts.peaton||Hr("Sin fase peatonal: el peat\xF3n espera un hueco entre los autos."),t.nuevoPeaton(i)}var Qx=()=>ct.vista;function Hr(i,t=3500){let e=bt("aviso");e.textContent=i,e.classList.add("v"),clearTimeout(Hr.h),Hr.h=setTimeout(()=>e.classList.remove("v"),t)}function qo(i){for(let e of Wo)e.lanzarAmbulancia(i);let t=ct.vista==="ref"?Ue:te;ct.seguir={dir:i,sim:t},ln=null,Hr("Ambulancia en camino "+(i===0?"hacia el norte":"hacia el sur")+". Arrastra la vista para soltar la c\xE1mara.",5e3)}function Gr(i){ct.vista=i,ai("vista",i),document.body.classList.toggle("comparar",i==="cmp"),Fh(),Uh()}function Uh(){let i=ni[te.planKey];bt("plan-info").textContent=`Plan activo: ${i.nombre} \xB7 ciclo ${i.C} s`,bt("flujo-info").textContent=`Demanda simulada: ${Ei(ni[ct.esc].qNB)} veh/h hacia el norte, ${Ei(ni[ct.esc].qSB)} hacia el sur`}for(let i of document.querySelectorAll("[data-g]"))i.addEventListener("click",()=>{let t=i.dataset.g,e=i.dataset.v;t==="esc"&&Xo(e),t==="vista"&&Gr(e),t==="vel"&&(ct.velocidad=+e,ai("vel",e)),t==="cam"&&Vr(e),t==="cruce"&&(ct.cruceSel=+e,ai("cruce",e))});bt("t-coordinar").onclick=()=>Ci("coordinar");bt("t-deteccion").onclick=()=>Ci("deteccion");bt("t-peaton").onclick=()=>Ci("peaton");bt("t-preempcion").onclick=()=>Ci("preempcion");bt("t-anticipado").onclick=()=>Ci("anticipado");bt("t-puente").onclick=()=>Ci("puente");bt("t-auto").onclick=()=>{ct.auto=!ct.auto,te.opts.auto=ct.auto,nn("t-auto",ct.auto),ct.auto||te.cambiarPlan(ct.esc)};bt("t-ing").onclick=()=>{ct.ing=!ct.ing,nn("t-ing",ct.ing),document.body.classList.toggle("ing",ct.ing)};bt("t-etq").onclick=()=>{ct.etiquetas=!ct.etiquetas,nn("t-etq",ct.etiquetas)};bt("t-sombras").onclick=()=>{he.shadowMap.enabled=!he.shadowMap.enabled,nn("t-sombras",he.shadowMap.enabled);for(let i of[Ys.e,Zs.e])i.traverse(t=>{t.material&&(t.material.needsUpdate=!0)})};bt("b-amb-n").onclick=()=>qo(0);bt("b-amb-s").onclick=()=>qo(1);bt("b-boton").onclick=()=>qs();bt("b-info").onclick=()=>bt("modal").classList.add("v");bt("modal-x").onclick=()=>bt("modal").classList.remove("v");bt("b-panel").onclick=()=>{ct.tour?Yo():document.body.classList.toggle("panel-cerrado")};bt("b-pausa").onclick=()=>{ct.pausa=!ct.pausa,bt("b-pausa").textContent=ct.pausa?"\u25B6":"\u275A\u275A"};nn("t-coordinar",!0);nn("t-deteccion",!0);nn("t-peaton",!0);nn("t-preempcion",!0);nn("t-anticipado",!0);nn("t-puente",!0);nn("t-etq",!0);nn("t-sombras",he.shadowMap.enabled);bt("t-puente").textContent="Puente peatonal: se queda";ai("esc","semana");ai("vista","pro");ai("vel",1);ai("cruce",2);Ri&&document.body.classList.add("panel-cerrado");Uh();function t2(i={}){(i.esc||"semana")!==ct.esc&&Xo(i.esc||"semana"),ct.ing=!!i.ing,i2();let t=i.vista||"pro";ct.vista!==t&&Gr(t);let e=i.puente===void 0?!0:i.puente;te.opts.puente!==e&&Ci("puente",e)}var e2=Jt(It[1]-6)+1.9,mf=[{t:"Bienvenido a Tequisquiapan",v:"todo",o:{},d:"Esta maqueta muestra una propuesta ciudadana para los 6 sem\xE1foros de la carretera de acceso norte (MEX-120). La curva, las calles y el paso superior vienen de OpenStreetMap. Las casas y los comercios se generan sobre esa trama: no son los reales. Dura unos 6 minutos; puedes saltarla cuando quieras."},{t:"El tramo: 6 sem\xE1foros en 1,2 km",v:"todo",o:{},d:"De sur a norte: Ni\xF1os H\xE9roes, V. Carranza, Ju\xE1rez Poniente, Lucio Blanco, \xC1. Obreg\xF3n y el entronque con la QRO 200. Carranza y Ju\xE1rez est\xE1n a solo 117 m: sus colas se tocan, por eso deben decidir juntos."},{t:"La curva del primer cruce",v:"c1",o:{},marca:{pos:[0,10,55],txt:"Curva de unos 60\xB0"},d:"Viniendo de San Juan del R\xEDo, la carretera gira antes del primer sem\xE1foro. Est\xE1 dibujada con la geometr\xEDa real del mapa. Este primer cruce es un entronque en T: Ni\xF1os H\xE9roes llega solo por el oriente y del otro lado sigue una plaza, no una calle. Seg\xFAn el mapa, aqu\xED solo hay bah\xEDa de izquierda hacia el sur, y los autos de Ni\xF1os H\xE9roes giran a la derecha, hacia el norte. En los cruces 3 y 4 hay en los dos sentidos y en los dem\xE1s, hacia el norte."},{t:"Cada cruce tiene flecha de izquierda",v:"flecha",o:{},marca:{pos:[1.75,7.4,-430],txt:"Flecha de izquierda"},d:"Por testimonio ciudadano (por confirmar con un cron\xF3metro), el orden hoy es: flecha de izquierda del norte y del sur a la vez, rojo corto, verde de frente en los dos sentidos, todo rojo y, al final, la calle lateral. Las bah\xEDas vienen del mapa."},{t:"Piden la flecha con un lazo",v:"flecha",o:{ing:!0},marca:{pos:[1.75,1.5,-426],txt:"Lazo de la bah\xEDa"},d:"Un lazo en el pavimento detecta que hay autos esperando para girar. Si la bah\xEDa est\xE1 vac\xEDa, el controlador se salta la flecha y devuelve el verde a la carretera. Y si solo un sentido pide la flecha, la recibe junto con su verde de paso: ese sentido no se detiene, la flecha se quita en unos segundos y el otro sentido arranca despu\xE9s."},{t:"Lazos y c\xE1maras",v:"lazos",o:{ing:!0},marca:{pos:[11,9,-431],txt:"C\xE1mara"},d:"Rect\xE1ngulos azules: lazos de presencia y de conteo. Conos: el campo de visi\xF3n de las c\xE1maras de los postes. Ven la fila, cuentan autos y avisan cu\xE1ndo la calle lateral queda vac\xEDa. Es una ilustraci\xF3n del equipo propuesto, no un resultado del c\xE1lculo."},{t:"Los sem\xE1foros se hablan",v:"enlace",o:{ing:!0},marca:{pos:[18.5,6,-It[2]+4],txt:"Reloj maestro (cruce 3)"},d:"Cada gabinete est\xE1 enlazado por radio o fibra. El cruce 3 hace de reloj maestro y manda la hora a los dem\xE1s en cada ciclo (esferas azules). As\xED comparten ciclo y desfases. Cuando uno decide algo importante, como una ambulancia, avisa a los dem\xE1s."},{t:"La onda verde",v:"c3",o:{},d:"Los desfases del estudio hacen que un pelot\xF3n que sale con verde encuentre verde en el siguiente cruce. En el diagrama espacio-tiempo, las franjas verdes se desplazan de un cruce al siguiente y las l\xEDneas de los autos las siguen con menos paradas: en el mejor caso, cerca de 1 de cada 8 pasa sin detenerse. El \xE1mbar es la flecha de izquierda.",diag:!0},{t:"Cada cruce decide solo",v:"c3",o:{ing:!0},d:"El controlador sigue el plan del estudio, pero si no hay nadie en la calle lateral salta esa fase y regresa el verde a la carretera. Si la fila lateral se vac\xEDa antes, la termina antes. As\xED nadie espera verde sin autos."},{t:"El puente de hoy",v:"puente",o:{},marca:{pos:[0,10,Jt(Be)],txt:"Puente peatonal (ubicaci\xF3n aproximada)"},d:"Este puente queda del lado de San Juan del R\xEDo, antes de V. Carranza, y obliga a subir y bajar rampas. Con rampas accesibles, el estudio estima un recorrido de 234 a 379 m: de 4,8 a 7,1 veces el tiempo de cruzar a nivel (con una espera escalonada ideal, que es un supuesto). Seg\xFAn el autor, la parada del cami\xF3n est\xE1 del lado este, y muchos estudiantes cruzan por abajo, entre los autos, y se exponen (testimonio, sin medir). La ubicaci\xF3n es aproximada: falta una foto o medidas."},{t:"Sin puente, con fase peatonal",v:"puente",o:{puente:!1},d:"Se retira el puente y se sustituye por una fase peatonal a nivel, con bot\xF3n y refugio (los dos pasos siguientes). As\xED el cruce vuelve a ser corto y directo. Retirarlo depende de la SICT (la carretera es federal) y de un conteo previo de qui\xE9n lo usa realmente."},{t:"El bot\xF3n peatonal",v:"boton",o:{puente:!1},marca:{pos:[12.4,2.2,e2],txt:"Bot\xF3n peatonal"},f(){qs(1),setTimeout(()=>qs(1),5e3)},d:"Un peat\xF3n pulsa el bot\xF3n: la luz azul indica que la llamada qued\xF3 registrada. El controlador la atiende en el siguiente cruce de fases, sin cortar el verde de golpe: avance peatonal, luego intermitente y despu\xE9s alto."},{t:"Cruzar en dos etapas",v:"refugio",o:{puente:!1},marca:{pos:[0,2.6,-316],txt:"Refugio del camell\xF3n"},f(){qs(1),setTimeout(()=>qs(1),4e3)},d:"El camell\xF3n sirve de refugio: el peat\xF3n cruza media calle, espera ah\xED protegido y termina en la siguiente ventana. Esto evita exponerse entre autos y mantiene corto el avance peatonal. El desfase entre las dos mitades a\xFAn hay que dise\xF1arlo con el controlador."},{t:"Ambulancia: el aviso",v:"general",o:{ing:!0,puente:!1},dur:15,f(){qo(0)},d:"La ambulancia sale con su equipo de aviso. Cada controlador recibe la se\xF1al y se prepara. La c\xE1mara la sigue: arrastra la vista cuando quieras soltarla. Las esferas rojas son el aviso viajando entre cruces."},{t:"Ambulancia: abren el paso",v:null,o:{ing:!0,puente:!1},dur:14,d:"Antes de que llegue, cada controlador termina su fase, da amarillo y todo rojo, y abre el verde de la carretera. Los autos del carril interior se orillan. Pasada la ambulancia, la coordinaci\xF3n se recupera en el siguiente ciclo."},{t:"El entronque con la QRO 200",v:"c6",o:{puente:!1},marca:{pos:"paso",txt:"Paso superior (QRO 200)"},d:"Aqu\xED el paso superior de la QRO 200 cruza por encima de la carretera, con la traza real del mapa. Abajo, el entronque tiene dos cruces a nivel a 23 m uno del otro y, seg\xFAn el mapa, bah\xEDa de izquierda hacia el norte. Es el cruce m\xE1s cargado y el que fija el ciclo del corredor. Un testimonio habla de flechas tambi\xE9n en los conectores; la maqueta no las dibuja."},{t:"Antes y despu\xE9s",v:"antesdespues",o:{vista:"cmp",puente:!1},d:"Misma demanda y mismos autos en ambos lados. Referencia (arriba o izquierda): sem\xE1foros sin coordinar, sin detecci\xF3n ni prioridad; no es el estado actual, que no se ha medido. Propuesta (abajo o derecha): onda verde, lazos y prioridad."},{t:"Fin de semana",v:"general",o:{esc:"finde",puente:!1},d:"Con flecha de izquierda, el fin de semana queda al l\xEDmite. Sin fase peatonal cabe con un ciclo largo, de 115 s (saturaci\xF3n 0,94). Con fase peatonal en dos etapas y un tope de 60 s de espera (un supuesto), se satura: 1,11, y la fila crece. Con un tope de 90 s cabe con el mismo ciclo (0,94). Cu\xE1nta espera se tolera al peat\xF3n decide el resultado."},{t:"D\xEDa de feria o puente",v:"todo",o:{esc:"feria",puente:!1},d:"Con la demanda de una feria o un puente largo la saturaci\xF3n sube a 1,6. Ah\xED los sem\xE1foros no bastan: hace falta gesti\xF3n de tr\xE1nsito, que este estudio no analiza."},{t:"Ahora te toca a ti",v:"general",o:{puente:!1},final:!0,d:"Recorre la carretera en \xABTu trayecto\xBB: un mismo auto con y sin la propuesta. O prueba el bot\xF3n peatonal, manda una ambulancia, cambia la demanda o compara antes y despu\xE9s. Todo vive en el panel. Los n\xFAmeros del estudio y los supuestos est\xE1n en el estudio completo.",dm:"Recorre la carretera en \xABTrayecto\xBB: un mismo auto con y sin la propuesta, en entre semana, fin de semana o feria. Los n\xFAmeros del estudio y sus supuestos est\xE1n en \xABEstudio\xBB."}],n2=["El puente de hoy","Sin puente, con fase peatonal","El bot\xF3n peatonal","Cruzar en dos etapas","El entronque con la QRO 200","Antes y despu\xE9s"];for(let i of mf)["La curva del primer cruce","Piden la flecha con un lazo"].includes(i.t)&&(i.sinDespl=!0);var Ti=mf.filter(i=>!(Ri&&n2.includes(i.t)));function i2(){nn("t-ing",ct.ing),document.body.classList.toggle("ing",ct.ing)}var s2=i=>i.dur||Math.max(10,Math.min(22,i.d.length/16+3));function Ai(i){if(i<0||i>=Ti.length)return js();let t=Ti[i];if(ct.tour={n:i,t:0,dur:s2(t),pausa:ct.tour?ct.tour.pausa:!1},document.body.classList.add("en-tour"),bt("tour").classList.add("v"),bt("tour-t").textContent=`${i+1}/${Ti.length} \xB7 ${t.t}`,bt("tour-d").textContent=Ri&&t.dm||t.d,bt("tour-sig").textContent=t.final?"Explorar":"Siguiente \u2192",bt("tour-pausa").textContent=ct.tour.pausa?"\u25B6":"\u275A\u275A",document.body.classList.toggle("final",!!t.final),document.body.classList.toggle("diag",!!t.diag),ct.seguir=null,t2(t.o),t.v?Vr(t.v,2.8):ct.seguir,t.f&&t.f(),!t.v){let e=ct.vista==="ref"?Ue:te;e.ambs.length&&(ct.seguir={dir:e.ambs[0].dir,sim:e})}}function js(){ct.tour=null,bt("tour").classList.remove("v"),document.body.classList.remove("en-tour","final","diag"),Ri&&document.body.classList.add("panel-cerrado")}function Yo(){js(),document.body.classList.remove("panel-cerrado")}bt("b-tour").onclick=()=>Ai(0);bt("tour-sig").onclick=()=>{ct.tour.n>=Ti.length-1?Yo():Ai(ct.tour.n+1)};bt("tour-ant").onclick=()=>Ai(Math.max(0,ct.tour.n-1));bt("tour-x").onclick=js;bt("tour-libre").onclick=Yo;bt("tour-pausa").onclick=()=>{ct.tour.pausa=!ct.tour.pausa,bt("tour-pausa").textContent=ct.tour.pausa?"\u25B6":"\u275A\u275A"};document.addEventListener("keydown",i=>{i.key==="ArrowRight"&&ct.tour&&Ai(ct.tour.n+1),i.key==="ArrowLeft"&&ct.tour&&Ai(Math.max(0,ct.tour.n-1)),i.key==="Escape"&&(js(),Nt.on&&kh(),bt("modal").classList.remove("v")),i.key===" "&&(i.preventDefault(),bt("b-pausa").click())});var Fo=[];function Wr(i,t,e=""){let n=document.createElement("div");return n.className="etq "+e,n.textContent=i,bt("etqs").appendChild(n),Fo.push({d:n,pos:ri(t),solo:e}),Fo[Fo.length-1]}Th.forEach((i,t)=>Wr(`${t+1} \xB7 ${i}`,[0,15,Jt(It[t])],"cruce"));Wr("Puente peatonal actual (ubicaci\xF3n aproximada)",[0,10,Jt(Be)],"puente");Wr("Controlador maestro",[18.5,6,Jt(It[2])+4],"ing");Wr("Lazos y c\xE1maras",[11,9,Jt(It[2]-9)],"ing");Ti.forEach((i,t)=>{if(!i.marca)return;let e=i.marca.pos,n=Wr(i.marca.txt,e==="paso"?[0,0,0]:e,"co");if(n.paso=t,e==="paso"){let s=Js.userData.paso;s&&n.pos.set(s.c[0],15,s.c[1])}});function r2(i){let t=zr.clientWidth,e=zr.clientHeight,n=ct.vista==="cmp";for(let s of Fo){let r=s.solo==="co"?ct.tour&&ct.tour.n===s.paso:ct.etiquetas&&!(ct.tour&&(Ri||s.solo!=="cruce"))&&(s.solo!=="ing"||ct.ing)&&(s.solo!=="puente"||Ue.opts.puente&&ct.vista!=="pro"||te.opts.puente||ct.vista==="ref");if(Gs.copy(s.pos).project(ye),s.solo!=="co"&&ye.position.distanceTo(s.pos)>650&&ct.vista!=="ref"){s.d.style.display="none";continue}let a=r&&Gs.z<1&&Gs.z>-1;if(s.d.style.display=a?"":"none",!a)continue;let o=n?t/2:t,c=(Gs.x*.5+.5)*o,l=(-Gs.y*.5+.5)*e;s.d.style.transform=`translate(${c}px, ${l}px) translate(-50%, -100%)`,s.d.style.opacity=Math.max(.15,1-Math.max(0,Gs.z-.985)*60)}}var Gs=new I,Ws=bt("diag"),qt=Ws.getContext("2d");function gf(i){let t=Math.min(devicePixelRatio,2),e=Ws.clientWidth,n=Ws.clientHeight;Ws.width!==Math.round(e*t)&&(Ws.width=Math.round(e*t),Ws.height=Math.round(n*t)),qt.setTransform(t,0,0,t,0,0),qt.clearRect(0,0,e,n);let s=160,r=i.t+8,a=r-s,o=28,c=6,l=20,h=14,d=f=>o+(f-a)/s*(e-o-c),u=f=>n-h-(f+20)/1273*(n-l-h);qt.fillStyle="rgba(10,16,24,.0)",qt.fillRect(0,0,e,n),i.ctrls.forEach((f,p)=>{let x=u(p===5?1233:It[p]),g=f.hist.slice();g.push([i.t+1,f.estado==="MG"?1:0]);for(let m=0;m<g.length-1;m++){let M=Math.max(g[m][0],a),b=Math.min(g[m+1][0],r);b<=M||(qt.fillStyle=g[m][1]===2?"rgba(255,159,67,.9)":g[m][1]?"rgba(40,224,106,.85)":"rgba(220,60,50,.55)",qt.fillRect(d(M),x-2.5,Math.max(1,d(b)-d(M)),5))}qt.fillStyle="#c8d3e0",qt.font="10px 'IBM Plex Mono', monospace",qt.textAlign="right",qt.fillText(String(p+1),o-6,x+3.5)}),qt.lineWidth=1;for(let f of i.trazas)f.pts.length<2||(qt.strokeStyle=f.dir===0?"rgba(255,255,255,.7)":"rgba(130,190,255,.7)",qt.beginPath(),f.pts.forEach((p,x)=>{let g=d(p[0]),m=u(p[1]);x?qt.lineTo(g,m):qt.moveTo(g,m)}),qt.stroke());for(let f of i.ambs)f.tr&&f.tr.length>1&&(qt.strokeStyle="#ff3a2e",qt.lineWidth=2.4,qt.beginPath(),f.tr.forEach((p,x)=>{let g=d(p[0]),m=u(p[1]);x?qt.lineTo(g,m):qt.moveTo(g,m)}),qt.stroke());if(i.ultimaAmb&&i.t-i.ultimaAmb.t<100){let f=i.ultimaAmb;qt.strokeStyle="rgba(255,58,46,.8)",qt.lineWidth=2.4,qt.beginPath(),f.tr.forEach((p,x)=>{let g=d(p[0]),m=u(p[1]);x?qt.lineTo(g,m):qt.moveTo(g,m)}),qt.stroke()}qt.fillStyle="#9fb0c3",qt.font="10px 'IBM Plex Mono', monospace",qt.textAlign="left",qt.fillText("\u2212160 s",o,n-3),qt.textAlign="right",qt.fillText("ahora",e-c,n-3),qt.strokeStyle="rgba(255,255,255,.35)",qt.beginPath(),qt.moveTo(d(i.t),l),qt.lineTo(d(i.t),n-h),qt.stroke()}var Xs=bt("anillo"),ze=Xs.getContext("2d");function _f(i){let t=ct.cruceSel-1,e=i.ctrls[t],n=e.plan,s=e.C,r=Math.min(devicePixelRatio,2),a=Xs.clientWidth,o=Xs.clientHeight;Xs.width!==Math.round(a*r)&&(Xs.width=Math.round(a*r),Xs.height=Math.round(o*r)),ze.setTransform(r,0,0,r,0,0),ze.clearRect(0,0,a,o);let c=e.nLat,l=n.Gl/c,h=[["Verde carretera",n.Gm,"#28e06a"],["Amarillo",n.y1,"#ffc21f"],["Todo rojo",n.ar1,"#d03a30"]];for(let M=0;M<c;M++)h.push([c>1?`Lateral ${M+1}`:"Verde lateral",l,"#5aa7ff"],["Amar.",n.y2,"#ffc21f"],["Todo rojo",n.ar2,"#d03a30"]);e.tieneBahia&&n.Gi>0&&h.push(["Flecha izq.",n.Gi,"#ff9f43"],["Amar.",n.y1,"#ffc21f"],["Todo rojo",n.ar1,"#d03a30"]);let d=8,u=a-16,f=26,p=0;h.forEach(([M,b,y])=>{ze.fillStyle=y,ze.globalAlpha=.9,ze.fillRect(d+p/s*u,f,Math.max(1,b/s*u-1),22),ze.globalAlpha=1,p+=b});let x=((i.t-e.off)%s+s)%s;ze.fillStyle="#fff",ze.fillRect(d+x/s*u-1,f-8,2.5,38),ze.fillStyle="#9fb0c3",ze.font="10px 'IBM Plex Mono', monospace",ze.textAlign="left",ze.fillText("0 s",d,14),ze.textAlign="right",ze.fillText(`ciclo ${s} s`,d+u,14),t!==5&&(ze.textAlign="left",ze.fillStyle="#9fb0c3",ze.fillText("Peat\xF3n: avance 7 s + intermitente (en el verde lateral)",d,70));let g={MG:"verde carretera",MY:"amarillo carretera",MR:"todo rojo",LG:"verde lateral",LY:"amarillo lateral",LR:"todo rojo",AG:"flecha de izquierda",AY:"amarillo de la flecha",AR:"todo rojo"},m={DW:"ALTO",W:"AVANCE",F:"INTERMITENTE"}[e.pedDisplay];bt("ctl-estado").innerHTML=`<b>${Th[t]}</b><br>Estado: ${g[e.estado]} (${Ei(e.tIn,1)} s)<br>`+(t===5?"Sin cruce peatonal en el entronque":`Peat\xF3n: ${i.opts.peaton?m:"sin fase"}${e.pedCall?" \xB7 llamada registrada":""}`)+`<br>Laterales saltados: ${e.salto}${e.preempt?'<br><span class="rojo">PREEMPCI\xD3N ACTIVA</span>':""}`}function xf(){let i=Ue.stats(),t=te.stats(),e=(r,a,o,c=1,l=!0,h="",d=!1)=>{let u=a!=null&&o!=null&&a>0?(o-a)/a*100:null,f=u==null||d?"":(l?u<-2:u>2)?"bien":(l?u>2:u<-2)?"mal":"";return`<tr><td>${r}</td><td class="num">${a==null?"\u2013":Ei(a,c)+h}</td><td class="num">${o==null?"\u2013":Ei(o,c)+h}</td><td class="num ${f}">${u==null?"":(u>0?"+":"")+Ei(u,0)+" %"}</td></tr>`},n=r=>r.amb.length?r.amb[r.amb.length-1].t:null;bt("met").innerHTML="<tr><th></th><th class='num'>Ref.</th><th class='num'>Prop.</th><th class='num'>\u0394</th></tr>"+e("Demora por veh\xEDculo",i.demora,t.demora,0,!0," s")+e("Paradas por veh\xEDculo",i.paradas,t.paradas,1)+e("Pasan sin parar",i.sinParar*100,t.sinParar*100,0,!1," %")+e("\xDAltima ambulancia",n(i),n(t),0,!0," s")+e("Peatones que cruzan entre autos",i.expuestos,t.expuestos,0)+e("Peatones que suben al puente",i.puente,t.puente,0,!1,"",!0)+e("Peat\xF3n por el puente: tiempo total",i.tPuente,t.tPuente,0,!1," s",!0)+e("Peat\xF3n a nivel: espera + cruce",i.tNivel,t.tNivel,0,!1," s",!0);let s=te.colas();bt("colas").textContent="Colas (m, sentido norte): "+s.map((r,a)=>`${a+1}: ${Ei(r[0],0)}`).join(" \xB7 "),bt("bit").innerHTML=te.bitacora.slice(0,6).map(r=>{let a=r.tipo==="sync"?"reloj":r.tipo==="preempt"?"prioridad":r.tipo==="ped"?"bot\xF3n":"plan";return`<li class="${r.tipo}"><span>${Ei(r.t,0)} s</span> <b>${a}</b> ${r.tipo==="ped"?"cruce "+(r.de+1)+": ":r.tipo==="preempt"&&r.de!==r.a?"cruce "+(r.de+1)+" \u2192 "+(r.a+1)+": ":r.tipo==="preempt"?"cruce "+(r.de+1)+": ":""}${r.texto}</li>`}).join(""),bt("reloj").textContent=`${Math.floor(te.t/60)}:${String(Math.floor(te.t%60)).padStart(2,"0")}`}var Nt={on:!1,fase:"elige",d:0,vel:2,velAntes:1,hist:[],t:0,ref:{pos:new I,tgt:new I,ini:!1},pro:{pos:new I,tgt:new I,ini:!1}},Bo=i=>(i=Math.max(0,Math.round(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),Lh=i=>i+(i===1?" parada":" paradas");function Nh(i,t,e){bt("tray-t").textContent=i,bt("tray-d").textContent=t,bt("tray-f").innerHTML=e.map(n=>n.br?'<span class="br"></span>':`<button class="btn ${n.p?"princ ":""}sel" data-tr="${n.a}">${n.t}</button>`).join(""),bt("tray").classList.add("v")}function Oh(){ct.tour&&js(),Nt.on||(Nt.velAntes=ct.velocidad),Nt.on=!0,Nt.fase="elige",document.body.classList.add("trayecto"),document.body.classList.remove("tr-activo"),yf()}var vf={semana:"Entre semana",finde:"Fin de semana",feria:"Feria o puente"};function yf(){let i=innerWidth<innerHeight;Nh("Tu trayecto",i?"El mismo auto cruza los 6 sem\xE1foros sin coordinar (arriba) y con la propuesta (abajo). Elige cu\xE1ndo y desde d\xF3nde sales.":"Un auto cruza los 6 sem\xE1foros y lo ves a la vez con sem\xE1foros sin coordinar (izquierda) y con la propuesta (derecha): mismo auto, misma llegada. Elige cu\xE1ndo y desde d\xF3nde sales.",[...Object.entries(vf).map(([t,e])=>({a:"e:"+t,t:e,p:ct.esc===t})),{br:1},{a:"n",t:"\u{1F697} San Juan del R\xEDo \u2192 Tequisquiapan"},{a:"s",t:"\u{1F697} Tequisquiapan \u2192 San Juan del R\xEDo"},{br:1},{a:"x",t:"Salir"}])}function Br(i){Nt.d=i,Nt.fase="corre",Nt.t=0,document.body.classList.remove("tr-res");for(let t of Wo)t.seguirViaje(i,2);Gr("cmp"),De.enabled=!1,ln=null,ct.seguir=null,ct.pausa=!1,ct.velocidad=Nt.vel,Nt.ref.ini=Nt.pro.ini=!1,document.body.classList.add("tr-activo");for(let t of[Vo,Go])t.escalaBrillo(.5);Mf(!0),Nh("En camino",innerWidth<innerHeight?"El cono amarillo es tu auto, el mismo en los dos lados.":"El cono amarillo marca tu auto. Es el mismo en los dos lados: sale al mismo tiempo y va a la misma velocidad libre.",[{a:"vel",t:"Velocidad \xD7"+Nt.vel},{a:"x",t:"Salir"}])}function Mf(i){let t=Js.userData.matPuente;t&&(t.transparent=i,t.opacity=i?.22:1,t.depthWrite=!i,t.needsUpdate=!0)}function kh(){Nt.on=!1,Nt.fase="elige",document.body.classList.remove("trayecto","tr-activo","tr-res"),bt("tray").classList.remove("v");for(let i of[Vo,Go])i.escalaBrillo(1);Mf(!1),De.enabled=!0,ct.velocidad=Nt.velAntes,ai("vel",ct.velocidad);for(let i of Wo)i.tray=null,i.trayObj=null;Gr("pro"),Vr("general",1.5),Ri&&document.body.classList.add("panel-cerrado")}function a2(){let i=Ue.tray,t=te.tray,e=Ue.main[Nt.d][0].len/i.v0,n=i.fin-i.t0,s=t.fin-t.t0,r=n-s;Nt.hist.push(r);let a=Nt.hist.reduce((c,l)=>c+l,0)/Nt.hist.length,o=`${vf[ct.esc]}. Sin ning\xFAn sem\xE1foro: ${Bo(e)}. Referencia: ${Bo(n)} (${Lh(i.paradas)}). Propuesta: ${Bo(s)} (${Lh(t.paradas)}). `+(r>=1?`Con la propuesta llegas ${Math.round(r)} s antes. `:r<=-1?`Esta vez la propuesta tard\xF3 ${Math.round(-r)} s m\xE1s. `:"Esta vez llegan casi juntos. ")+"Un solo auto no es un promedio: cambia con cada llegada."+(Nt.hist.length>1?` Promedio de tus ${Nt.hist.length} trayectos: ${a>=0?"la propuesta llega":"la propuesta tarda"} ${Math.abs(Math.round(a))} s ${a>=0?"antes":"m\xE1s"}.`:"")+(ct.esc==="feria"?" En feria el corredor ya est\xE1 saturado con o sin propuesta: ah\xED los sem\xE1foros solos no bastan.":"")+" La referencia son sem\xE1foros sin coordinar ni detectar, con desfases sorteados (el sorteo m\xE1s cercano al promedio de 24): no es el estado actual de Tequisquiapan.";document.body.classList.add("tr-res"),Nh("Llegaste",o,[{a:"otro",t:"Otro trayecto",p:1},{a:"cambia",t:"Cambiar de sentido"},{a:"x",t:"Salir"}])}bt("tray-f").onclick=i=>{let t=i.target.closest("[data-tr]");if(!t)return;let e=t.dataset.tr;e.startsWith("e:")?(Xo(e.slice(2)),yf()):e==="n"?Br(0):e==="s"?Br(1):e==="otro"?Br(Nt.d):e==="cambia"?Br(1-Nt.d):e==="vel"?(Nt.vel=Nt.vel===1?2:Nt.vel===2?4:Nt.vel===4?8:1,ct.velocidad=Nt.vel,t.textContent="Velocidad \xD7"+Nt.vel):e==="x"&&kh()};bt("b-tray").onclick=Oh;bt("tour-tray").onclick=Oh;function hf(i,t){let e=i.tray;if(!e||!e.lane){t.textContent="Esperando que salga\u2026";return}let n=e.fin!==void 0,s=(n?e.fin:i.t)-e.t0;t.innerHTML=`${n?"\u2714":"\u23F1"} ${Bo(s)} \xB7 ${Lh(e.paradas)}${n?"":` <small>${Math.min(99,Math.round(100*e.u/e.lane.len))} %</small>`}`}function uf(i,t,e){let n=t.poseTray(),s=t.sim.tray;if(!n){if(!i.ini){let h=Nt.d===0?[6,11,-Fe+36]:[-6,11,-je-36],d=Nt.d===0?[0,1.5,-Fe-24]:[0,1.5,-je+24];i.pos.copy(ri(h)),i.tgt.copy(ri(d)),i.ini=!0}return}if(s.fin!==void 0&&i.ini)return;let r=-Math.sin(n.rot),a=-Math.cos(n.rot),o=innerWidth<innerHeight?[23,12.5,15]:[19,9,17],c=new I(n.X-r*o[0],o[1],n.Z-a*o[0]),l=new I(n.X+r*o[2],.6,n.Z+a*o[2]);!i.ini||i.pos.distanceTo(c)>120?(i.pos.copy(c),i.tgt.copy(l),i.ini=!0):(i.pos.lerp(c,1-Math.exp(-e*4)),i.tgt.lerp(l,1-Math.exp(-e*7)))}function o2(i){!Nt.on||Nt.fase==="elige"||(uf(Nt.ref,Vo,i),uf(Nt.pro,Go,i),De.target.copy(Nt.pro.tgt),Nt.t+=i,Nt.t>.2&&(Nt.t=0,hf(Ue,bt("tr-a")),hf(te,bt("tr-b")),Nt.fase==="corre"&&Ue.tray&&te.tray&&Ue.tray.fin!==void 0&&te.tray.fin!==void 0&&(Nt.fase="listo",a2())))}function Fh(){let i=innerWidth,t=innerHeight;he.setSize(i,t,!1),document.body.classList.toggle("vert",i<t)}addEventListener("resize",Fh);Fh();var df=performance.now(),Fr=0,Ph=0,Ih=0,ff=new I;function bf(i){if(!ct.pausa){Fr+=i*ct.velocidad;let t=0;for(;Fr>=.1&&t<40;)Ue.paso(.1),te.paso(.1),Fr-=.1,t++;Fr>1&&(Fr=0)}if(Kx(i),o2(i),ct.seguir){let t=ct.seguir.sim,e=t.ambs[0];if(!e)ct.seguir=null;else{let[n,s]=t.pose(t.main[e.dir][0],e.u),r=e.dir===0?1:-1;ff.copy(ri([n-18,15,s+r*34])),ye.position.lerp(ff,.08),De.target.lerp(ri([n,1.5,s-r*18]),.12)}}De.update();for(let t of[Ys,Zs])t.sol.position.set(De.target.x-260,210,De.target.z-380+380*0),t.sol.target.position.copy(De.target),t.sol.target.updateMatrixWorld();if(ct.tour){let t=ct.tour,e=Ti[t.n].final;!t.pausa&&!ct.pausa&&!e&&(t.t+=i),bt("tour-barra").style.width=(e?100:Math.min(100,t.t/t.dur*100))+"%",t.t>t.dur&&!e&&Ai(t.n+1)}}var ko=i=>{Nt.on&&Nt.fase!=="elige"&&i.ini&&(ye.position.copy(i.pos),ye.lookAt(i.tgt))};function Sf(i){requestAnimationFrame(Sf);let t=Math.min(.1,(i-df)/1e3);df=i,bf(t),Vo.actualizar(Ue.t,t,!1),Go.actualizar(te.t,t,ct.ing||Nt.on);let e=he.domElement.width,n=he.domElement.height,s=e<n,r=n/innerHeight,a=n,o=ct.tour?bt("tour"):Nt.on?bt("tray"):null;if(s&&o&&(a=Math.max(n*.3,Math.min(n,o.getBoundingClientRect().top*r-8*r))),Ho=a/r,document.body.style.setProperty("--vis",Ho+"px"),ct.vista==="cmp"){if(he.setScissorTest(!0),ye.clearViewOffset(),e<n){let c=a/2;ye.aspect=e/c,ye.updateProjectionMatrix(),he.setViewport(0,n-c,e,c),he.setScissor(0,n-c,e,c),ko(Nt.ref),he.render(Ys.e,ye),he.setViewport(0,n-2*c,e,c),he.setScissor(0,n-2*c,e,c),ko(Nt.pro),he.render(Zs.e,ye)}else he.setViewport(0,0,e/2,n),he.setScissor(0,0,e/2,n),ye.aspect=e/2/n,ye.updateProjectionMatrix(),ko(Nt.ref),he.render(Ys.e,ye),he.setViewport(e/2,0,e/2,n),he.setScissor(e/2,0,e/2,n),ko(Nt.pro),he.render(Zs.e,ye);he.setScissorTest(!1)}else he.setViewport(0,0,e,n),ye.aspect=e/n,s&&a<n-2&&!(ct.tour&&Ti[ct.tour.n].sinDespl)?ye.setViewOffset(e,n,0,(n-a)/2,e,n):ye.clearViewOffset(),ye.updateProjectionMatrix(),he.render(ct.vista==="ref"?Ys.e:Zs.e,ye);r2(),Ph+=t,Ih+=t,Ph>.5&&(Ph=0,xf(),_f(ct.vista==="ref"?Ue:te)),Ih>.1&&(Ih=0,gf(ct.vista==="ref"?Ue:te))}requestAnimationFrame(Sf);/[?&]libre/.test(location.search)||setTimeout(()=>Ai(0),900);function c2(i,t=.1){for(let e=0;e<i;e+=t)bf(t)}window.__demo={TR:Nt,trayectoAbrir:Oh,trayectoIniciar:Br,trayectoSalir:kh,correr:c2,stats:Js.userData.stats,PASOS:Ti,tourLibre:Yo,tourSalir:js,simRef:Ue,simPro:te,est:ct,irA:Vr,ponerVista:Gr,ambulancia:qo,tourIr:Ai,fijarEscenario:Xo,conmutar:Ci,cam:ye,ctl:De,pulsarBoton:qs,refrescar(){xf();let i=ct.vista==="ref"?Ue:te;_f(i),gf(i)}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
